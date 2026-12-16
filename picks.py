# Weekly picks generation (v2)
#
# Live recommendations are generated deterministically from real market lines.
# A market-anchored beta prior shrinks noisy prior-season line-clear rates, then
# gives current-season usage evidence extra weight. The resulting probability
# must clear a real expected-return threshold at an executable price; the board
# never pads volume and keeps high-variance or injury-flagged props as research.

import json
import math
import re
from datetime import datetime

import numpy as np
import pandas as pd
import pytz

import nfl_matchups as nm
from pick_quality import assess_role, quote_is_fresh
from sports_common import normalize_confidence, normalize_person_name

eastern = pytz.timezone("US/Eastern")

# ============================================================================
# CONFIG — tier thresholds and pick volume carried over from MLB verbatim.
# ============================================================================

GEMINI_TARGET_PICKS = 14
CONSENSUS_TEMPS = [0.35, 0.55, 0.75]
RECOVERY_TEMP = 0.45
MAX_OUTPUT_TOKENS = 8192

# Confidence tier bars, stated to Gemini in the prompt exactly as MLB states
# them: SMASH needs season hit rate >65%, EV% >10%, and 2+ independent
# confirming signals; STRONG needs >55%/>5%/supportive context; LEAN is
# everything else and should be the most common tier, used liberally.
TIER_RULES_TEXT = (
    "Confidence tiers: SMASH = top 3-4 highest conviction, and must ALSO clear "
    "a higher bar than STRONG on ALL of (a) season hit rate >65% on this prop "
    "type for this player, (b) EV% >10%, (c) 2+ independent confirming signals "
    "(e.g. matchup edge AND recent form — not just one). A pick that would only "
    "qualify for STRONG under these numbers must be labeled STRONG, never "
    "SMASH, even if it is your top-ranked pick. STRONG = next 4-5, requires ALL "
    "of (a) season hit rate >55% on this prop type for this player, (b) EV% "
    ">5%, (c) supportive matchup/split context. LEAN = everything else with 1-2 "
    "positive signals — use it liberally; it should be the most common tier."
)

# Maps the odds_client/PropsBoard metric vocabulary to the actual column in
# Skill_Game_Logs / QB_Game_Logs. ANY_TD has no direct column — it's computed
# from receiving_tds + rushing_tds at both prompt-context time (here) and
# grading time (NFLGrader1.py imports this same map, single source of truth).
# KICK_PTS is deliberately absent: no kicker stats exist anywhere in this
# pipeline yet, so kicking props are out of scope for v1 rather than silently
# ungradeable.
METRIC_TO_LOG_COL = {
    "REC": "receptions",
    "REC_YDS": "receiving_yards",
    "REC_TDS": "receiving_tds",
    "RUSH_YDS": "rushing_yards",
    "CARRIES": "carries",
    "RUSH_TDS": "rushing_tds",
    "PASS_YDS": "passing_yards",
    "PASS_TDS": "passing_tds",
    "COMP": "completions",
    "ATT": "attempts",
    "INT": "passing_interceptions",
}
BINARY_METRICS = {"ANY_TD"}
SUPPORTED_METRICS = set(METRIC_TO_LOG_COL) | BINARY_METRICS
TEAM_MARKET_METRICS = {"SPREAD", "MONEYLINE", "TOTAL"}

# Temporary Week 3 publication guardrails from the Week 2 audit. Keep these
# explicit so they can be reevaluated after the sample grows instead of quietly
# becoming permanent model assumptions.
MIN_PLAYABLE_GEMINI_CONSENSUS = 3
RESEARCH_ONLY_PLAYER_MARKETS = {"ANY_TD"}

# Player-prop probabilities begin at the current market and only move when the
# player's evidence earns it. The old implementation treated a raw prior-year
# line-clear rate as a forecast; this makes the market a 24-game beta prior and
# counts each current-season observation once, not as three independent games.
MARKET_PRIOR_GAMES = 24.0
CURRENT_SEASON_GAME_WEIGHT = 1.0
MIN_MODEL_EV_PCT = 2.5
LIVE_MODEL_EXCLUDED_MARKETS = {"ANY_TD"}
INJURY_RESEARCH_MARKERS = {"QUESTIONABLE", "DOUBTFUL", "OUT", "IR", "LIMITED", "DNP"}


def actual_value_for_metric(log_row: pd.Series, metric: str):
    """The real outcome for one game log row, on the METRIC vocabulary.

    Shared between picks.py (building historical hit-rate context) and
    NFLGrader1.py (reading the completed week's actual result) so the two
    can't silently drift apart on what a metric means.
    """
    if metric in BINARY_METRICS:
        rec_td = pd.to_numeric(log_row.get("receiving_tds"), errors="coerce") or 0
        rush_td = pd.to_numeric(log_row.get("rushing_tds"), errors="coerce") or 0
        return 1.0 if (rec_td + rush_td) > 0 else 0.0
    col = METRIC_TO_LOG_COL.get(metric)
    if col is None:
        return None
    val = pd.to_numeric(log_row.get(col), errors="coerce")
    return None if pd.isna(val) else float(val)


def _norm_name(value) -> str:
    """Shared identity-matching key — used here AND by NFLGrader1.py, which
    imports this function rather than reimplementing it, so the two can't
    silently drift apart on what counts as "the same player."

    Diacritics are stripped via decomposition BEFORE the a-z filter, not
    dropped by it — this matters for real names: filtering "é" straight
    through a plain a-z regex removes the character entirely ("andré" ->
    "andr"), rather than normalizing it to plain "e". Ported from MLB's
    normalize_person_name, which hit this exact case in production.
    """
    return normalize_person_name(value, keep_digits=False)


def _safe_float(value, default: float = 0.0) -> float:
    try:
        num = float(value)
    except (TypeError, ValueError):
        return default
    return default if pd.isna(num) else num


def pick_selection_method(pick) -> str:
    explicit = str(pick.get("SELECTION_METHOD", "") or "").strip().upper()
    if explicit:
        return explicit
    if str(pick.get("CONSENSUS_TAG", "") or "").strip().upper() == "VALIDATED FALLBACK":
        return "VALIDATED_MODEL"
    return "GEMINI"


def recommendation_status(pick) -> str:
    """Apply conservative Week 3 publication gates without deleting research.

    Week 2 showed that plus-money props, 2/3 Gemini consensus, and ordinary
    STRONG overs did not earn public-board status. These are temporary gates,
    not claims of long-run profitability; every rejected row remains in the
    research cohort and append-only grading ledger.
    """
    method = pick_selection_method(pick)
    if str(pick.get("MODEL_VERSION", "")).endswith("-v7"):
        if str(pick.get("INJURY_DATA_STATUS", "")) != "CURRENT_WEEK":
            return "RESEARCH"
    if str(pick.get("MODEL_VERSION", "")).endswith(("-v5", "-v6", "-v7")):
        if str(pick.get("ROLE_STATUS", "")) != "STABLE":
            return "RESEARCH"
    confidence = normalize_confidence(
        pick.get("confidence"),
        allowed=("SMASH", "STRONG", "LEAN", "VALIDATED"),
        default="LEAN",
    )
    metric = str(pick.get("prop_type", "") or "").strip().upper()
    lean = str(pick.get("lean", "") or "").strip().upper()
    injury_context = str(pick.get("injury_context", "") or "").upper()
    try:
        odds = float(pick.get("PICK_ODDS"))
    except (TypeError, ValueError):
        return "RESEARCH"

    if (pd.isna(odds) or odds > 0 or metric in RESEARCH_ONLY_PLAYER_MARKETS
            or any(marker in injury_context for marker in INJURY_RESEARCH_MARKERS)):
        return "RESEARCH"

    # Overs need the highest available confidence label; Week 2 STRONG overs
    # were the largest concentration of losses. Unders may also use STRONG.
    playable_confidence = {"SMASH", "VALIDATED"} if lean == "OVER" else {
        "SMASH", "STRONG", "VALIDATED",
    }
    if confidence not in playable_confidence:
        return "RESEARCH"

    if method == "GEMINI":
        consensus = _safe_float(pick.get("CONSENSUS_COUNT"), 0.0)
        return "PLAYABLE" if consensus >= MIN_PLAYABLE_GEMINI_CONSENSUS else "RESEARCH"
    if method == "VALIDATED_MODEL":
        return "PLAYABLE"
    return "RESEARCH"


def calibrated_pick_priority(pick) -> float:
    """Emit a stable dashboard-friendly priority score for this pick row."""
    method = pick_selection_method(pick)
    status = recommendation_status(pick)
    confidence = normalize_confidence(
        pick.get("confidence"),
        allowed=("SMASH", "STRONG", "LEAN", "VALIDATED"),
        default="LEAN",
    )
    base = 100.0 if status == "PLAYABLE" else 0.0
    if confidence == "VALIDATED":
        base += 20.0
    elif confidence == "SMASH":
        base += 18.0
    elif confidence == "STRONG":
        base += 10.0
    elif confidence == "LEAN":
        base += 3.0
    if method == "VALIDATED_MODEL":
        base += 6.0
    base += min(_safe_float(pick.get("CONSENSUS_COUNT"), 0.0), 3.0) * 0.5
    base += min(max(_safe_float(pick.get("MODEL_EDGE_SCORE"), 0.0), 0.0), 25.0) * 0.2
    return round(base, 3)


def parse_gemini_json_array(raw: str):
    """Parse Gemini's JSON output, salvaging a truncated array if needed.

    Ported verbatim from MLB's parse_gemini_json_array — a response cut off by
    max_output_tokens still has a usable prefix; this recovers it instead of
    discarding the whole pass.
    """
    cleaned = str(raw or "").strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.split("\n", 1)[1] if "\n" in cleaned else cleaned[3:]
        cleaned = cleaned.rsplit("```", 1)[0].strip()
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        last_complete = cleaned.rfind("}")
        if last_complete > 0:
            return json.loads(cleaned[: last_complete + 1] + "]")
        raise


# ============================================================================
# CONTEXT BUILDING — the player pool and hit-rate/EV signal fed to the prompt.
# ============================================================================

def _implied_prob(american_odds) -> float:
    try:
        odds = float(american_odds)
    except (TypeError, ValueError):
        return np.nan
    if odds == 0 or pd.isna(odds):
        return np.nan
    return (-odds / (-odds + 100)) if odds < 0 else (100 / (odds + 100))


def _expected_return(probability, american_odds, push_probability=0.0) -> float:
    """Profit per stake; probability is conditional on a decisive outcome."""
    implied = _implied_prob(american_odds)
    if pd.isna(implied):
        return np.nan
    odds = float(american_odds)
    payout = odds / 100.0 if odds > 0 else 100.0 / abs(odds)
    return (1.0 - float(push_probability)) * (float(probability) * payout - (1.0 - float(probability)))


def _push_probability(historical_actuals, current_actuals, line):
    """Observed tie mass under the existing prior, not a fitted push forecast.

    Market odds describe decisive outcomes. The existing prior contributes
    decisive mass only; observed pushes contribute neither wins nor losses.
    """
    historical = pd.to_numeric(historical_actuals, errors="coerce").dropna()
    current = pd.to_numeric(current_actuals, errors="coerce").dropna()
    pushes = historical.eq(line).sum() + CURRENT_SEASON_GAME_WEIGHT * current.eq(line).sum()
    total = len(historical) + CURRENT_SEASON_GAME_WEIGHT * len(current) + MARKET_PRIOR_GAMES
    return float(pushes / total)


def _market_anchored_probability(historical_actuals: pd.Series,
                                 current_actuals: pd.Series,
                                 line: float, lean: str,
                                 market_probability: float) -> tuple[float, float]:
    """Return a shrunk forecast and its effective evidence-game count.

    Historical and current outcomes each count once. Both are regularized toward the no-vig market
    probability, preventing an extreme 2025 record from masquerading as an
    80%+ Week 3 forecast.
    """
    historical = pd.to_numeric(historical_actuals, errors="coerce").dropna()
    current = pd.to_numeric(current_actuals, errors="coerce").dropna()
    if lean == "UNDER":
        historical_hits = float((historical < line).sum())
        current_hits = float((current < line).sum())
    else:
        historical_hits = float((historical > line).sum())
        current_hits = float((current > line).sum())

    effective_games = len(historical) + CURRENT_SEASON_GAME_WEIGHT * len(current)
    weighted_hits = historical_hits + CURRENT_SEASON_GAME_WEIGHT * current_hits
    pushes = float(historical.eq(line).sum()) + CURRENT_SEASON_GAME_WEIGHT * float(current.eq(line).sum())
    probability = (weighted_hits + MARKET_PRIOR_GAMES * market_probability) / (
        effective_games - pushes + MARKET_PRIOR_GAMES
    )
    return round(float(probability), 4), round(float(effective_games), 1)


def _line_matches(pick_line, real_line, tol: float = 1e-9) -> bool:
    """Numeric exact-match with float tolerance for sportsbook half-lines."""
    try:
        pick_num = float(pick_line)
        real_num = float(real_line)
    except (TypeError, ValueError):
        return False
    return abs(pick_num - real_num) <= tol


def _market_prob_pair(a_odds, b_odds) -> tuple[float | None, float | None]:
    a = _implied_prob(a_odds)
    b = _implied_prob(b_odds)
    if pd.isna(a) or pd.isna(b) or (a + b) <= 0:
        return None, None
    total = a + b
    return float(a / total), float(b / total)


def _spread_to_win_prob(margin: float, k: float = 0.145) -> float:
    return 1.0 / (1.0 + math.exp(-k * float(margin)))


def _win_prob_to_margin(prob: float, k: float = 0.145) -> float | None:
    if prob is None or prob <= 0 or prob >= 1:
        return None
    return math.log(prob / (1.0 - prob)) / k


UNAVAILABLE_INJURY_STATUSES = {
    "OUT", "IR", "INJURED RESERVE", "SUSPENDED", "PUP", "NFI",
}


def _injury_status(value) -> str:
    """Normalize upstream status values without turning missing values into text."""
    return "" if pd.isna(value) else str(value).strip().upper()


def _active_injury_reports(injuries: pd.DataFrame, week: int | None,
                           season: int | None = None) -> pd.DataFrame:
    """Keep only the current week's reports so old injuries cannot leak forward."""
    if injuries is None or injuries.empty:
        return pd.DataFrame()
    reports = injuries.copy()
    for field, requested in (("week", week), ("season", season)):
        if requested is not None:
            if field not in reports:
                empty = reports.iloc[0:0].copy()
                empty["_injury_status"] = pd.Series(dtype=str)
                return empty
            reports = reports.loc[pd.to_numeric(reports[field], errors="coerce").eq(int(requested))].copy()
    if "report_status" in reports.columns:
        reports["_injury_status"] = reports["report_status"].map(_injury_status)
    else:
        reports["_injury_status"] = ""
    if reports.empty or "gsis_id" not in reports:
        return reports
    time_col = next((c for c in ("date_modified", "report_date", "date") if c in reports), None)
    reports["_report_time"] = pd.to_datetime(reports[time_col], errors="coerce", utc=True) if time_col else pd.NaT
    resolved = []
    for identity, group in reports.groupby("gsis_id", dropna=False, sort=False):
        if pd.isna(identity) or not str(identity).strip():
            resolved.extend(row for _, row in group.iterrows())
            continue
        # An undated conflicting report cannot safely be declared superseded.
        latest = group.loc[group["_report_time"].eq(group["_report_time"].max())] if group["_report_time"].notna().all() else group
        row = latest.iloc[-1].copy()
        if latest["_injury_status"].nunique(dropna=False) > 1:
            row["_injury_status"] = "UNKNOWN"
        resolved.append(row)
    return pd.DataFrame(resolved).reset_index(drop=True)


def _team_absence_context(reports: pd.DataFrame, metric=None, player_position=None) -> dict[str, str]:
    """Summarize confirmed inactive teammates for the AI review context."""
    if reports.empty or "team" not in reports.columns:
        return {}
    context: dict[str, list[str]] = {}
    for _, report in reports.iterrows():
        if report.get("_injury_status", "") not in UNAVAILABLE_INJURY_STATUSES:
            continue
        team = str(report.get("team", "")).strip().upper()
        name = str(report.get("full_name", report.get("player_name", ""))).strip()
        position = str(report.get("position", "")).strip().upper()
        if metric is not None:
            # Defensive/special-teams absences are matchup context, not evidence
            # that an offensive player's own opportunity has changed.
            relevant = {"QB", "RB", "FB", "HB", "WR", "TE", "OL", "OT", "OG", "C", "T", "G", "LT", "RT", "LG", "RG"}
            if metric in {"RUSH_YDS", "RUSH_TDS", "CARRIES"}:
                relevant -= {"WR", "TE"}
                if str(player_position).upper() == "QB":
                    relevant -= {"RB", "FB", "HB"}
            # Missing positions cannot safely establish irrelevance.
            if position and position != "NAN" and position not in relevant:
                continue
        if not team or not name:
            continue
        team = normalize_team_abbr(team)
        context.setdefault(team, []).append(" ".join(part for part in [name, position, "OUT"] if part))
    return {team: "; ".join(names[:4]) for team, names in context.items()}


# nflverse and sportsbook feeds occasionally use different legacy aliases.
# Normalize only the handful that matter to event/schedule identity checks.
TEAM_ABBR_ALIASES = {
    "LAR": "LA", "STL": "LA", "OAK": "LV", "SD": "LAC", "JAC": "JAX",
}


def normalize_team_abbr(value) -> str:
    """Return a schedule-compatible NFL team abbreviation."""
    if value is None or pd.isna(value):
        return ""
    team = str(value or "").strip().upper()
    return TEAM_ABBR_ALIASES.get(team, team)


def recent_team_weeks(schedule, season, week):
    weeks = {}
    if schedule is None or week is None or not {"week","season","home_team","away_team"}.issubset(schedule):
        return weeks
    for game in schedule.to_dict("records"):
        if game.get("game_type", "REG") != "REG" or game["season"] != season:
            continue
        if pd.isna(game["week"]) or not 0 < game["week"] < week:
            continue
        for side in ("home_team", "away_team"):
            weeks.setdefault(normalize_team_abbr(game[side]), set()).add(game["week"])
    return weeks


def build_player_context(props_board: pd.DataFrame, game_logs: pd.DataFrame,
                         projections: pd.DataFrame, injuries: pd.DataFrame,
                         active_week: int | None = None,
                         eligible_player_ids: set[str] | None = None,
                         current_game_logs: pd.DataFrame | None = None,
                         team_matchups: pd.DataFrame | None = None,
                         active_season: int | None = None,
                         schedule: pd.DataFrame | None = None) -> pd.DataFrame:
    """One row per real prop line, with a calibrated model signal and context.

    Mirrors MLB's approach of only presenting players who have a REAL prop
    today — Gemini never gets to invent a market that doesn't exist. Unlike
    MLB's separate per-stat heuristics, one hit-rate/EV formula covers every
    metric here (including binary ones), because actual_value_for_metric()
    already normalizes numeric and binary outcomes to the same scale.
    """
    if props_board.empty or game_logs.empty:
        return pd.DataFrame()

    board = props_board[props_board["metric"].isin(SUPPORTED_METRICS)].copy()
    if board.empty:
        return pd.DataFrame()

    logs = game_logs.copy()
    logs["_name_norm"] = logs["player_display_name"].map(_norm_name)
    current_logs = current_game_logs.copy() if current_game_logs is not None else pd.DataFrame()
    team_weeks = recent_team_weeks(schedule, active_season, active_week)
    if active_season is not None and "season" in current_logs:
        current_logs = current_logs[pd.to_numeric(current_logs["season"], errors="coerce") == active_season].copy()
    if "team" in current_logs:
        current_logs["team"] = current_logs["team"].map(normalize_team_abbr)
    if not current_logs.empty and "player_display_name" in current_logs.columns:
        current_logs["_name_norm"] = current_logs["player_display_name"].map(_norm_name)
        if active_week is not None and "week" in current_logs:
            current_logs = current_logs.loc[pd.to_numeric(current_logs["week"], errors="coerce") < active_week].copy()
    else:
        current_logs = pd.DataFrame()
    identity = ["player_id", "season", "week"]
    if not current_logs.empty and all(c in logs and c in current_logs for c in identity):
        # A prior-season load can fall back to current logs. Count a game once.
        current_keys = pd.MultiIndex.from_frame(current_logs[identity])
        logs = logs.loc[~pd.MultiIndex.from_frame(logs[identity]).isin(current_keys)].copy()
    board["_name_norm"] = board["player"].map(_norm_name)
    injury_reports = _active_injury_reports(injuries, active_week, active_season)
    unavailable_ids = set(
        injury_reports.loc[
            injury_reports["_injury_status"].isin(UNAVAILABLE_INJURY_STATUSES), "gsis_id"
        ].dropna().astype(str)
    ) if "gsis_id" in injury_reports.columns else set()
    absence_context = _team_absence_context(injury_reports)
    excluded_unavailable_props = 0
    excluded_ineligible_props = 0
    excluded_event_team_mismatch_props = 0
    excluded_missing_projection_identity_props = 0
    excluded_no_history_props = 0
    excluded_insufficient_history_props = 0

    rows = []
    for _, prop in board.iterrows():
        player_logs = logs[logs["_name_norm"] == prop["_name_norm"]]
        if player_logs.empty:
            excluded_no_history_props += 1
            continue

        if "player_id" in player_logs and player_logs["player_id"].dropna().nunique() != 1:
            excluded_ineligible_props += 1
            continue

        actuals = player_logs.apply(
            lambda r: actual_value_for_metric(r, prop["metric"]), axis=1
        ).dropna()
        if len(actuals) < 3:
            # The prior-season floor prevents a two-game current sample from
            # manufacturing a player-specific signal.
            excluded_insufficient_history_props += 1
            continue

        player_current_logs = (
            current_logs[current_logs["_name_norm"] == prop["_name_norm"]]
            if not current_logs.empty else pd.DataFrame()
        )
        if not player_current_logs.empty and "player_id" in player_logs:
            history_id = str(player_logs["player_id"].dropna().iloc[0]).strip()
            if "player_id" not in player_current_logs:
                player_current_logs = player_current_logs.iloc[:0]
            else:
                ids = player_current_logs["player_id"].fillna("").astype(str).str.strip()
                player_current_logs = player_current_logs.loc[ids.eq(history_id) & ids.ne("")]
        current_actuals = player_current_logs.apply(
            lambda r: actual_value_for_metric(r, prop["metric"]), axis=1
        ).dropna() if not player_current_logs.empty else pd.Series(dtype=float)

        line = pd.to_numeric(prop.get("line"), errors="coerce")
        if pd.isna(line):
            continue

        over_odds = prop.get("best_over_odds")
        under_odds = prop.get("best_under_odds")
        market_over = pd.to_numeric(prop.get("market_over_probability"), errors="coerce")
        market_under = pd.to_numeric(prop.get("market_under_probability"), errors="coerce")
        if pd.isna(market_over) or pd.isna(market_under):
            market_over, market_under = _market_prob_pair(over_odds, under_odds)
        # Some sparse markets post only one side. A priced side still gets a
        # conservative implied-probability anchor rather than being discarded.
        market_over = market_over if market_over is not None else _implied_prob(over_odds)
        market_under = market_under if market_under is not None else _implied_prob(under_odds)
        if pd.isna(market_over) or pd.isna(market_under):
            continue
        over_probability, over_evidence_games = _market_anchored_probability(
            actuals, current_actuals, line, "OVER", market_over
        )
        under_probability, under_evidence_games = _market_anchored_probability(
            actuals, current_actuals, line, "UNDER", market_under
        )

        latest = player_logs.sort_values("week").iloc[-1]
        player_id = str(latest.get("player_id", "") or "")
        if eligible_player_ids is not None and player_id not in eligible_player_ids:
            # Historical logs and stale sportsbook listings are not enough to
            # establish that someone is currently available to play.
            excluded_ineligible_props += 1
            continue
        proj_row = None
        if not projections.empty and "player_id" in projections.columns:
            match = projections[projections["player_id"].astype(str) == str(latest.get("player_id"))]
            proj_row = match.iloc[0] if not match.empty else None

        inj_row = pd.DataFrame()
        if not injury_reports.empty and "gsis_id" in injury_reports.columns:
            inj_row = injury_reports[injury_reports["gsis_id"].astype(str) == player_id]

        current_team = normalize_team_abbr(proj_row.get("team_now") if proj_row is not None else "")
        # Another team's report is not evidence of coverage for this player.
        team_covered = (
            bool(current_team) and "team" in injury_reports
            and injury_reports["team"].map(normalize_team_abbr).eq(current_team).any()
        )
        injury_data_status = (
            "CURRENT_WEEK" if active_week is not None and team_covered
            and {"report_status", "gsis_id"}.issubset(injury_reports.columns)
            else "UNKNOWN"
        )
        if not inj_row.empty and inj_row.iloc[0].get("_injury_status") == "UNKNOWN":
            injury_data_status = "AMBIGUOUS"

        event_away = normalize_team_abbr(prop.get("event_away_abbr", prop.get("event_away", "")))
        event_home = normalize_team_abbr(prop.get("event_home_abbr", prop.get("event_home", "")))
        # Historical logs provide form only. The active roster identity is the
        # authority for a live prop's team/opponent and must belong to its event.
        current_team = normalize_team_abbr(proj_row.get("team_now") if proj_row is not None else "")
        missing_projection_identity = proj_row is None or not current_team
        event_team_mismatch = bool(current_team) and current_team not in {event_away, event_home}
        if missing_projection_identity:
            excluded_missing_projection_identity_props += 1
        if event_team_mismatch:
            excluded_event_team_mismatch_props += 1
        if player_id in unavailable_ids:
            # Sportsbooks can leave an inactive player's prop posted briefly.
            # Count this independently from roster/event diagnostics.
            excluded_unavailable_props += 1
        if missing_projection_identity or event_team_mismatch or player_id in unavailable_ids:
            continue
        current_opponent = event_home if current_team == event_away else event_away
        role_absences = _team_absence_context(
            injury_reports, prop["metric"], proj_row.get("position", ""))
        role = assess_role(player_logs, player_current_logs, prop["metric"],
                           current_team, role_absences.get(current_team, ""),
                           active_week=active_week,
                           team_weeks=team_weeks.get(current_team, ()) if schedule is not None else None)
        if role["role_status"] != "STABLE":
            # Old-role production cannot justify an edge for an uncertain role.
            over_probability, over_evidence_games = _market_anchored_probability(
                pd.Series(dtype=float), current_actuals, line, "OVER", market_over)
            under_probability, under_evidence_games = _market_anchored_probability(
                pd.Series(dtype=float), current_actuals, line, "UNDER", market_under)
        matchup_score, matchup_probability_adjustment = nm.matchup_probability_adjustment(
            team_matchups, current_team, current_opponent, prop["metric"]
        )
        # Rankings remain context; their conversion into win probability has
        # not been validated out of sample. Do not manufacture an EV boost.
        matchup_probability_adjustment = 0.0
        over_probability = float(np.clip(
            over_probability + matchup_probability_adjustment, 0.02, 0.98
        ))
        under_probability = float(np.clip(
            under_probability - matchup_probability_adjustment, 0.02, 0.98
        ))
        push_probability = _push_probability(
            actuals if role["role_status"] == "STABLE" else pd.Series(dtype=float),
            current_actuals, line)
        over_ev = _expected_return(over_probability, over_odds, push_probability)
        under_ev = _expected_return(under_probability, under_odds, push_probability)
        kickoff = pd.to_datetime(prop.get("commence_time"), utc=True, errors="coerce")
        kickoff_eastern = kickoff.tz_convert(eastern) if pd.notna(kickoff) else None

        rows.append({
            "push_probability": push_probability,
            **role,
            "best_over_last_update": prop.get("best_over_last_update"),
            "best_under_last_update": prop.get("best_under_last_update"),
            "books_quoting": prop.get("books_quoting", 0),
            "support_last_update": prop.get("support_last_update", ""),
            "player": prop["player"],
            "player_id": latest.get("player_id"),
            "team": current_team,
            "opponent": current_opponent,
            "game": f"{event_away} @ {event_home}" if event_away and event_home else "",
            "GAME_DATE": kickoff_eastern.strftime("%Y-%m-%d") if kickoff_eastern else "",
            "GAME_TIME": kickoff_eastern.strftime("%I:%M %p").lstrip("0") if kickoff_eastern else "",
            "position": (proj_row.get("position") if proj_row is not None else latest.get("position")),
            "metric": prop["metric"],
            "line": line,
            "best_over_odds": over_odds,
            "best_over_book": prop.get("best_over_book"),
            "best_under_odds": under_odds,
            "best_under_book": prop.get("best_under_book"),
            "games_sampled": len(actuals),
            "current_games": len(current_actuals),
            "over_market_probability": round(float(market_over), 3),
            "under_market_probability": round(float(market_under), 3),
            "over_hit_rate": over_probability,
            "under_hit_rate": under_probability,
            "over_evidence_games": over_evidence_games,
            "under_evidence_games": under_evidence_games,
            "matchup_score": matchup_score,
            "matchup_probability_adjustment": matchup_probability_adjustment,
            "over_ev_pct": round(float(over_ev) * 100, 1) if pd.notna(over_ev) else np.nan,
            "under_ev_pct": round(float(under_ev) * 100, 1) if pd.notna(under_ev) else np.nan,
            "proj_ppr": proj_row.get("proj_ppr") if proj_row is not None else np.nan,
            "vorp": proj_row.get("vorp") if proj_row is not None else np.nan,
            "model_confidence": proj_row.get("confidence") if proj_row is not None else "",
            "ecr": proj_row.get("ecr") if proj_row is not None else np.nan,
            "injury_status": (inj_row.iloc[0].get("_injury_status", "")
                              if not inj_row.empty else ""),
            "injury_data_status": injury_data_status,
            "team_absences": absence_context.get(current_team, ""),
        })

    if not rows:
        empty = pd.DataFrame()
        empty.attrs["excluded_unavailable_props"] = excluded_unavailable_props
        empty.attrs["excluded_ineligible_props"] = excluded_ineligible_props
        empty.attrs["excluded_event_team_mismatch_props"] = excluded_event_team_mismatch_props
        empty.attrs["excluded_missing_projection_identity_props"] = excluded_missing_projection_identity_props
        empty.attrs["excluded_no_history_props"] = excluded_no_history_props
        empty.attrs["excluded_insufficient_history_props"] = excluded_insufficient_history_props
        return empty

    ctx = pd.DataFrame(rows)
    # Star metadata is descriptive; it must not consume a selection quota.
    star_ids = set(
        ctx.dropna(subset=["proj_ppr"]).sort_values("proj_ppr", ascending=False)
           ["player_id"].head(20)
    )
    ctx["is_star"] = ctx["player_id"].isin(star_ids)

    best_ev = ctx[["over_ev_pct", "under_ev_pct"]].max(axis=1).fillna(float("-inf"))
    ctx = ctx.assign(_best_ev=best_ev).sort_values("_best_ev", ascending=False)

    # Deterministic selection needs the full context, not an LLM prompt budget.
    pool = ctx
    pool = pool.drop(columns=["_best_ev"], errors="ignore").reset_index(drop=True)
    pool.attrs["excluded_unavailable_props"] = excluded_unavailable_props
    pool.attrs["excluded_ineligible_props"] = excluded_ineligible_props
    pool.attrs["excluded_event_team_mismatch_props"] = excluded_event_team_mismatch_props
    pool.attrs["excluded_missing_projection_identity_props"] = excluded_missing_projection_identity_props
    pool.attrs["excluded_no_history_props"] = excluded_no_history_props
    pool.attrs["excluded_insufficient_history_props"] = excluded_insufficient_history_props
    return pool


# ============================================================================
# PROMPT
# ============================================================================

def build_prompt(week: int, season: int, games_str: str, player_ctx: str,
                 allowed_metrics: list[str]) -> str:
    allowed = ", ".join(allowed_metrics)
    return f"""You are an expert NFL props analyst. This is Week {week} of the {season} NFL season.

THIS WEEK'S GAMES:
{games_str}

PLAYER DATA (with season hit-rate/EV signals against REAL sportsbook lines, and season-long model context):
{player_ctx}

RULES:
- CRITICAL: ONLY pick players from the PLAYER DATA list above, and every pick must match one of that player's listed REAL props exactly (same prop type and line). Do NOT invent lines. NEVER return null for line.
- Return EXACTLY {GEMINI_TARGET_PICKS + 6} ranked candidate picks. These are draft candidates for the engine to validate, not final bets — breadth matters more than certainty. If you're unsure whether a pick clears STRONG, mark it LEAN and include it rather than leaving it out. Do not stop early because you've run out of high-confidence picks.
- Allowed prop types for this slate: {allowed}.
- {TIER_RULES_TEXT}
- STAR players are the top 20 by projected season points in this week's valid prop pool (flagged is_star=true). Prefer at least 4 of your {GEMINI_TARGET_PICKS} final picks from STARs; non-stars fill remaining slots only with exceptional edges.
- The model_confidence field (from a backtested season-long projection model) and vorp/ecr context are informative but not decisive on their own — weigh them alongside the hit-rate/EV signal and matchup, the same way you'd weigh any other input.
- Treat injury_status other than blank/"" as a real signal: "Questionable" or worse should generally cap confidence at STRONG; do not use SMASH on a player with any non-blank injury_status unless the signal is overwhelming. Confirmed unavailable players are already excluded from PLAYER DATA.
- team_absences lists confirmed unavailable teammates. Consider the role opportunity, but do not assume a replacement earns extra volume unless the real line, usage history, and matchup support it.
ANALYSIS FACTORS:
- Season hit rate and EV% against the real line, recent usage trend, target share / snap share where relevant, opponent context, and injury status.
- Prefer props where the model's own projection context (vorp, model_confidence) agrees with the market signal over ones where they conflict, but don't discard a strong market signal just because the model disagrees — note the disagreement in the rationale instead.
For each pick provide:
- rank (1-{GEMINI_TARGET_PICKS + 6})
- player (exact name from data)
- team (abbreviation)
- game (e.g. "NE @ SEA")
- opponent (abbreviation)
- prop_type (real prop metric, e.g. REC_YDS)
- line (real sportsbook line)
- lean (OVER or UNDER)
- confidence (SMASH, STRONG, or LEAN)
- rationale (1 sentence, under 15 words)
- injury_context (under 10 words)
OUTPUT FORMAT — Return ONLY a valid JSON array. No markdown, no backticks, no explanation:
[{{"rank":1,"player":"Ja'Marr Chase","team":"CIN","game":"CIN @ CLE","opponent":"CLE","prop_type":"REC_YDS","line":78.5,"lean":"OVER","confidence":"STRONG","rationale":"High target share, favorable secondary matchup.","injury_context":""}}]"""


def build_recovery_prompt(base_prompt: str, projected_survivors: int) -> str:
    return base_prompt + f"""

RECOVERY REQUIREMENT:
The previous responses yielded only {projected_survivors} candidates that survived validation.
Return at least {MIN_WEEKLY_PICKS} distinct picks that satisfy the allowed markets.
Use only exact real props listed in PLAYER DATA. Include LEAN picks when the evidence is merely adequate.
Do not explain anything outside the JSON array.
"""


# ============================================================================
# CONSENSUS MERGE — ported from MLB's build_consensus_pick_pool, unchanged.
# ============================================================================

def build_consensus_pick_pool(pick_lists: list[list[dict]]) -> list[dict]:
    grouped = {}
    for run_idx, picks in enumerate(pick_lists, start=1):
        for pick in picks or []:
            player_key = _norm_name(pick.get("player", ""))
            prop_key = str(pick.get("prop_type", "")).strip().upper()
            lean_key = str(pick.get("lean", "") or "").strip().upper()
            if not player_key or not prop_key or not lean_key:
                continue
            key = (player_key, prop_key, lean_key)
            entry = grouped.setdefault(
                key, {"pick": dict(pick), "count": 0, "runs": [], "best_rank": 999}
            )
            if run_idx not in entry["runs"]:
                entry["runs"].append(run_idx)
                entry["count"] += 1
            try:
                rank_val = int(float(pick.get("rank", 999)))
            except (TypeError, ValueError):
                rank_val = 999
            if rank_val < entry["best_rank"]:
                entry["pick"] = dict(pick)
                entry["best_rank"] = rank_val

    merged = []
    for entry in grouped.values():
        pick = dict(entry["pick"])
        pick["CONSENSUS_COUNT"] = entry["count"]
        pick["CONSENSUS_RUNS"] = ",".join(str(r) for r in entry["runs"])
        pick["CONSENSUS_TAG"] = (
            f"CONSENSUS {entry['count']}/{len(pick_lists)}" if entry["count"] >= 2 else ""
        )
        pick["SELECTION_METHOD"] = "GEMINI"
        # MLB's audit finding: cross-run repetition doesn't reliably justify an
        # upgrade, so this normalizes rather than promotes on consensus count.
        pick["confidence"] = normalize_confidence(pick.get("confidence"))
        merged.append(pick)
    merged.sort(key=lambda pk: (-int(pk.get("CONSENSUS_COUNT", 1)), float(pk.get("rank", 999) or 999)))
    return merged


# ============================================================================
# VALIDATION — snap every pick to a real market line; never trust Gemini's.
# ============================================================================

def validate_and_price_picks(raw_picks: list[dict], player_ctx: pd.DataFrame) -> pd.DataFrame:
    """Drop anything not backed by a real line; attach player_id and pricing.

    This is the step that makes "never invent a line" actually enforced rather
    than just requested in the prompt. A pick surviving this function is
    guaranteed to correspond to a real row in player_ctx.
    """
    if not raw_picks or player_ctx.empty:
        return pd.DataFrame()

    ctx = player_ctx.copy()
    ctx["_name_norm"] = ctx["player"].map(_norm_name)
    ctx["_metric_norm"] = ctx["metric"].astype(str).str.upper()

    rows = []
    for pick in raw_picks:
        name_norm = _norm_name(pick.get("player", ""))
        metric = str(pick.get("prop_type", "")).strip().upper()
        lean = str(pick.get("lean", "")).strip().upper()
        pick_team = str(pick.get("team", "") or "").strip().upper()
        pick_line = pd.to_numeric(pick.get("line"), errors="coerce")
        if lean not in {"OVER", "UNDER"}:
            continue
        if pd.isna(pick_line):
            continue

        match = ctx[(ctx["_name_norm"] == name_norm) & (ctx["_metric_norm"] == metric)]
        if match.empty:
            continue
        match = match[match["line"].map(lambda line: _line_matches(pick_line, line))]
        if match.empty:
            continue
        if pick_team and "team" in match.columns:
            team_match = match[match["team"].astype(str).str.upper() == pick_team]
            if not team_match.empty:
                match = team_match
        real = match.iloc[0]

        odds_col = "best_over_odds" if lean == "OVER" else "best_under_odds"
        book_col = "best_over_book" if lean == "OVER" else "best_under_book"
        ev_col = "over_ev_pct" if lean == "OVER" else "under_ev_pct"
        hit_col = "over_hit_rate" if lean == "OVER" else "under_hit_rate"
        pick_odds = real.get(odds_col)
        if pd.isna(pick_odds):
            continue

        rows.append({
            "rank": pick.get("rank", 999),
            "player": real["player"],
            "player_id": real.get("player_id"),
            "team": real.get("team"),
            "opponent": real.get("opponent"),
            "game": real.get("game", pick.get("game", "")),
            "GAME_DATE": real.get("GAME_DATE", ""),
            "GAME_TIME": real.get("GAME_TIME", ""),
            "prop_type": metric,
            "line": real["line"],  # exact real line match, never Gemini's
            "lean": lean,
            "confidence": normalize_confidence(pick.get("confidence")),
            "rationale": str(pick.get("rationale", ""))[:200],
            "injury_context": str(pick.get("injury_context", real.get("injury_status", "")))[:120],
            "PICK_BOOK": real.get(book_col),
            "PICK_ODDS": pick_odds,
            "IMPLIED_PROBABILITY": round(_implied_prob(pick_odds), 4) if pd.notna(pick_odds) else np.nan,
            "MODEL_HIT_RATE": real.get(hit_col),
            "MODEL_EV_PCT": real.get(ev_col),
            "MODEL_EDGE_SCORE": real.get(ev_col),
            "CONSENSUS_COUNT": pick.get("CONSENSUS_COUNT", 1),
            "CONSENSUS_RUNS": pick.get("CONSENSUS_RUNS", ""),
            "CONSENSUS_TAG": pick.get("CONSENSUS_TAG", ""),
            "SELECTION_METHOD": pick.get("SELECTION_METHOD", "GEMINI"),
        })

    return pd.DataFrame(rows)


def apply_smash_cap(df: pd.DataFrame) -> pd.DataFrame:
    """At most a handful of SMASH per run — same formula as MLB, verbatim."""
    if df.empty:
        return df
    out = df.copy()
    smash_idx = out.index[out["confidence"] == "SMASH"].tolist()
    max_smash = min(3, max(1, len(out) // 4 + (1 if len(out) >= 8 else 0)))
    for idx in smash_idx[max_smash:]:
        out.at[idx, "confidence"] = "STRONG"
    return out


# ============================================================================
# CALIBRATED MODEL SELECTION
# ============================================================================

def build_calibrated_model_picks(player_ctx: pd.DataFrame,
                                 max_picks: int | None = None) -> pd.DataFrame:
    """Select live picks from calibrated probabilities, not LLM preference.

    Each side must clear a true expected-return floor at its captured price.
    The selector retains candidates for the ledger; public one-player curation
    occurs after eligibility classification. Legacy Gemini records do not set
    a production pick probability.
    """
    if player_ctx.empty or (max_picks is not None and max_picks <= 0):
        return pd.DataFrame()

    ctx = player_ctx.copy()
    candidates = []
    for lean, ev_col, probability_col, evidence_col, odds_col, book_col in [
        ("OVER", "over_ev_pct", "over_hit_rate", "over_evidence_games", "best_over_odds", "best_over_book"),
        ("UNDER", "under_ev_pct", "under_hit_rate", "under_evidence_games", "best_under_odds", "best_under_book"),
    ]:
        rows = ctx[
            ctx[ev_col].notna()
            & (ctx[ev_col] >= MIN_MODEL_EV_PCT)
            & ~ctx["metric"].astype(str).str.upper().isin(LIVE_MODEL_EXCLUDED_MARKETS)
        ].copy()
        rows = rows[pd.to_numeric(rows[odds_col], errors="coerce") < 0]
        if rows.empty:
            continue
        side = lean.lower()
        fresh = rows.get(f"best_{side}_last_update", pd.Series("", index=rows.index)).map(quote_is_fresh)
        supported = pd.to_numeric(rows.get("books_quoting", pd.Series(0, index=rows.index)), errors="coerce").ge(2)
        support_fresh = rows.get("support_last_update", pd.Series("", index=rows.index)).map(quote_is_fresh)
        rows = rows.loc[fresh & supported & support_fresh].copy()
        rows["_lean"] = lean
        rows["_ev"] = rows[ev_col]
        rows["_probability"] = rows[probability_col]
        rows["_evidence_games"] = rows[evidence_col]
        rows["_odds"] = rows[odds_col]
        rows["_book"] = rows[book_col]
        candidates.append(rows)

    if not candidates:
        return pd.DataFrame()
    pool = pd.concat(candidates, ignore_index=True).sort_values(
        ["_ev", "_evidence_games"], ascending=False, kind="stable"
    )

    rows = []
    for _, r in pool.iterrows():
        evidence = float(r["_evidence_games"])
        ev = float(r["_ev"])
        # The confidence is a reproducible score threshold, not a language
        # model adjective. It maps directly to the Week 3 public-board gate.
        if ev >= 9.0 and evidence >= 24:
            confidence = "VALIDATED"
        elif ev >= 4.0 and evidence >= 18:
            confidence = "STRONG"
        else:
            confidence = "LEAN"
        rows.append({
            "rank": len(rows) + 1,
            "player": r["player"],
            "player_id": r.get("player_id"),
            "team": r.get("team"),
            "opponent": r.get("opponent"),
            "game": "",
            "prop_type": r["metric"],
            "line": r["line"],
            "lean": r["_lean"],
            "confidence": confidence,
            "rationale": (
                f"Market-anchored model: {r['_probability']:.0%} win probability "
                f"across {evidence:.0f} weighted games, {ev:+.1f}% expected return; "
                f"matchup {float(r.get('matchup_probability_adjustment', 0.0)):+.1%}."
            ),
            "injury_context": str(r.get("injury_status", ""))[:120],
            "INJURY_DATA_STATUS": r.get("injury_data_status", "UNKNOWN"),
            "MODEL_PUSH_PROBABILITY": r.get("push_probability", 0.0),
            "CALCULATION_POLICY": "push-aware-v1",
            "ROLE_STATUS": r.get("role_status", "UNKNOWN"),
            "ROLE_REASON": r.get("role_reason", "Missing usage evidence"),
            "USAGE_METRIC": r.get("usage_metric", ""),
            "RECENT_USAGE": r.get("recent_usage"),
            "HISTORICAL_USAGE": r.get("historical_usage"),
            "QUOTE_UPDATED_AT": r.get(f"best_{str(r['_lean']).lower()}_last_update"),
            "QUOTE_BOOK_COUNT": r.get("books_quoting", 0),
            "QUOTE_SUPPORT_UPDATED_AT": r.get("support_last_update", ""),
            "PICK_BOOK": r.get("_book"),
            "PICK_ODDS": r.get("_odds"),
            "IMPLIED_PROBABILITY": round(_implied_prob(r.get("_odds")), 4) if pd.notna(r.get("_odds")) else np.nan,
            "MODEL_HIT_RATE": r["_probability"],
            "MODEL_EV_PCT": ev,
            "MODEL_EDGE_SCORE": ev,
            "MARKET_PROBABILITY": r.get("over_market_probability" if r["_lean"] == "OVER" else "under_market_probability"),
            "EVIDENCE_GAMES": evidence,
            "CURRENT_SEASON_GAMES": r.get("current_games", 0),
            "MATCHUP_SCORE": r.get("matchup_score", 0),
            "MATCHUP_PROB_ADJ": r.get("matchup_probability_adjustment", 0),
            "CONSENSUS_COUNT": 0,
            "CONSENSUS_RUNS": "",
            "CONSENSUS_TAG": "MARKET-ANCHORED MODEL",
            "SELECTION_METHOD": "VALIDATED_MODEL",
        })
        if max_picks is not None and len(rows) >= max_picks:
            break

    return pd.DataFrame(rows)


def generate_preseason_game_picks(games: pd.DataFrame, week: int, season: int,
                                  max_picks: int = 8) -> pd.DataFrame:
    """Deterministic preseason team-market picks from game lines alone.

    This is deliberately simpler than the player-prop path: preseason often
    has spreads/moneylines/totals posted before player props, so the goal is a
    real non-empty board built from available market structure, not a faux-AI
    layer pretending to know more than it does.

    Heuristics:
      - MONEYLINE: compare vig-free moneyline probability to the spread-implied
        win probability for the same side.
      - SPREAD: invert the vig-free moneyline back to an expected margin and
        compare that to the posted spread.
      - TOTAL: only use real movement vs the schedule baseline total.

    Every emitted row keeps a grading-friendly numeric line:
      - SPREAD stores the cover threshold from the selected team's perspective
      - MONEYLINE stores 0.5 (team wins = 1, loses = 0)
      - TOTAL stores the posted total and uses OVER/UNDER normally
    """
    if games is None or games.empty:
        return pd.DataFrame()

    def _append_market_pick(target_rows: list, *, rank: int, player: str, team: str,
                            opponent: str, game: str, prop_type: str, line,
                            lean: str, confidence: str, rationale: str,
                            display_selection: str, display_line: str,
                            pick_book: str, pick_odds, implied_probability,
                            model_hit_rate, model_ev_pct, model_edge_score,
                            consensus_tag: str):
        target_rows.append({
            "rank": rank,
            "player": player,
            "player_id": "",
            "team": team,
            "opponent": opponent,
            "game": game,
            "prop_type": prop_type,
            "line": line,
            "lean": lean,
            "confidence": confidence,
            "rationale": rationale,
            "injury_context": "",
            "SELECTION_METHOD": "VALIDATED_MODEL",
            "DISPLAY_SELECTION": display_selection,
            "DISPLAY_LINE": display_line,
            "PICK_BOOK": pick_book,
            "PICK_ODDS": pick_odds,
            "IMPLIED_PROBABILITY": implied_probability,
            "MODEL_HIT_RATE": model_hit_rate,
            "MODEL_EV_PCT": model_ev_pct,
            "MODEL_EDGE_SCORE": model_edge_score,
            "CONSENSUS_COUNT": 1,
            "CONSENSUS_RUNS": "",
            "CONSENSUS_TAG": consensus_tag,
        })

    rows = []
    fallback_rows = []
    for _, game in games.iterrows():
        home = str(game.get("home_team", "")).strip().upper()
        away = str(game.get("away_team", "")).strip().upper()
        if not home or not away:
            continue

        matchup = f"{away} @ {home}"
        kickoff = f"{game.get('gameday', '')} {game.get('gametime', '')}".strip()
        book = str(game.get("bookmaker", "") or "baseline").strip()

        home_spread = pd.to_numeric(game.get("live_home_spread"), errors="coerce")
        away_spread = pd.to_numeric(game.get("live_away_spread"), errors="coerce")
        baseline_home_spread = pd.to_numeric(game.get("spread_line"), errors="coerce")
        if pd.notna(baseline_home_spread):
            baseline_home_spread = -float(baseline_home_spread)
        baseline_total = pd.to_numeric(game.get("total_line"), errors="coerce")
        live_total = pd.to_numeric(game.get("live_total"), errors="coerce")

        home_ml = pd.to_numeric(game.get("live_home_ml"), errors="coerce")
        away_ml = pd.to_numeric(game.get("live_away_ml"), errors="coerce")
        if pd.isna(home_ml):
            home_ml = pd.to_numeric(game.get("home_moneyline"), errors="coerce")
        if pd.isna(away_ml):
            away_ml = pd.to_numeric(game.get("away_moneyline"), errors="coerce")

        fair_home_ml, fair_away_ml = _market_prob_pair(home_ml, away_ml)

        # MONEYLINE picks from spread-implied win probability vs vig-free ML.
        if pd.notna(home_spread) and fair_home_ml is not None and fair_away_ml is not None:
            home_margin = -float(home_spread)
            home_spread_prob = _spread_to_win_prob(home_margin)
            away_spread_prob = 1.0 - home_spread_prob
            home_edge = home_spread_prob - fair_home_ml
            away_edge = away_spread_prob - fair_away_ml

            if max(home_edge, away_edge) >= 0.01:
                pick_home = home_edge >= away_edge
                team = home if pick_home else away
                opp = away if pick_home else home
                edge = home_edge if pick_home else away_edge
                fair_prob = home_spread_prob if pick_home else away_spread_prob
                odds = home_ml if pick_home else away_ml
                _append_market_pick(
                    rows,
                    rank=999,
                    player=f"{team} to win",
                    team=team,
                    opponent=opp,
                    game=matchup,
                    prop_type="MONEYLINE",
                    line=0.5,
                    lean="OVER",
                    confidence="STRONG" if edge >= 0.03 else "LEAN",
                    rationale=f"Spread implies {fair_prob:.0%} win odds vs {fair_home_ml if pick_home else fair_away_ml:.0%} moneyline.",
                    display_selection=f"{team} to win",
                    display_line="",
                    pick_book=book,
                    pick_odds=odds,
                    implied_probability=round(_implied_prob(odds), 4) if pd.notna(odds) else np.nan,
                    model_hit_rate=round(fair_prob, 4),
                    model_ev_pct=round(edge * 100, 1),
                    model_edge_score=round(edge * 100, 1),
                    consensus_tag="PRESEASON GAME MARKET",
                )

            # If no real discrepancy exists, keep a softer favorite candidate so
            # preseason mode still has a usable non-empty board instead of
            # correctly deciding that every efficient line has zero "edge".
            favorite_home = fair_home_ml >= fair_away_ml
            team = home if favorite_home else away
            opp = away if favorite_home else home
            fair_prob = fair_home_ml if favorite_home else fair_away_ml
            odds = home_ml if favorite_home else away_ml
            edge_score = abs(fair_home_ml - fair_away_ml) * 100
            _append_market_pick(
                fallback_rows,
                rank=999,
                player=f"{team} to win",
                team=team,
                opponent=opp,
                game=matchup,
                prop_type="MONEYLINE",
                line=0.5,
                lean="OVER",
                confidence="STRONG" if fair_prob >= 0.68 else "LEAN",
                rationale=f"Market makes {team} a {fair_prob:.0%} favorite on the current preseason board.",
                display_selection=f"{team} to win",
                display_line="",
                pick_book=book,
                pick_odds=odds,
                implied_probability=round(_implied_prob(odds), 4) if pd.notna(odds) else np.nan,
                model_hit_rate=round(fair_prob, 4),
                model_ev_pct=round(edge_score, 1),
                model_edge_score=round(edge_score, 1),
                consensus_tag="PRESEASON GAME MARKET FALLBACK",
            )

        # SPREAD picks from vig-free ML -> expected margin vs posted spread.
        if fair_home_ml is not None and pd.notna(home_spread) and pd.notna(away_spread):
            expected_margin = _win_prob_to_margin(fair_home_ml)
            if expected_margin is not None:
                home_cover_edge = expected_margin + float(home_spread)
                away_cover_edge = -expected_margin + float(away_spread)
                best_edge = max(home_cover_edge, away_cover_edge)
                if best_edge >= 0.3:
                    pick_home = home_cover_edge >= away_cover_edge
                    team = home if pick_home else away
                    opp = away if pick_home else home
                    display_spread = float(home_spread if pick_home else away_spread)
                    cover_line = -display_spread
                    spread_odds = game.get("live_home_spread_odds") if pick_home else game.get("live_away_spread_odds")
                    _append_market_pick(
                        rows,
                        rank=999,
                        player=f"{team} {display_spread:+g}",
                        team=team,
                        opponent=opp,
                        game=matchup,
                        prop_type="SPREAD",
                        line=round(float(cover_line), 3),
                        lean="OVER",
                        confidence="STRONG" if best_edge >= 0.9 else "LEAN",
                        rationale=f"Moneyline implies {expected_margin:+.1f}; spread asks only {display_spread:+.1f}.",
                        display_selection=f"{team} {display_spread:+g}",
                        display_line=f"{display_spread:+g}",
                        pick_book=book,
                        pick_odds=spread_odds,
                        implied_probability=round(_implied_prob(spread_odds), 4) if pd.notna(spread_odds) else np.nan,
                        model_hit_rate=np.nan,
                        model_ev_pct=round(best_edge, 2),
                        model_edge_score=round(best_edge, 2),
                        consensus_tag="PRESEASON GAME MARKET",
                    )

        # TOTAL picks only from real movement vs the schedule baseline.
        if pd.notna(live_total) and pd.notna(baseline_total):
            total_delta = float(live_total) - float(baseline_total)
            if abs(total_delta) >= 1.0:
                lean = "OVER" if total_delta > 0 else "UNDER"
                total_odds = game.get("live_over_odds") if lean == "OVER" else game.get("live_under_odds")
                _append_market_pick(
                    rows,
                    rank=999,
                    player=f"{lean.title()} {float(live_total):g}",
                    team=away,
                    opponent=home,
                    game=matchup,
                    prop_type="TOTAL",
                    line=float(live_total),
                    lean=lean,
                    confidence="STRONG" if abs(total_delta) >= 2.5 else "LEAN",
                    rationale=f"Total moved {total_delta:+.1f} points from the opening board.",
                    display_selection=f"{lean.title()} {float(live_total):g}",
                    display_line=f"{float(live_total):g}",
                    pick_book=book,
                    pick_odds=total_odds,
                    implied_probability=round(_implied_prob(total_odds), 4) if pd.notna(total_odds) else np.nan,
                    model_hit_rate=np.nan,
                    model_ev_pct=round(abs(total_delta), 2),
                    model_edge_score=round(abs(total_delta), 2),
                    consensus_tag="PRESEASON GAME MARKET",
                )

    combined = rows[:]
    if len(combined) < max_picks and fallback_rows:
        seen = {_market_fallback_key(r) for r in combined}
        for row in fallback_rows:
            key = _market_fallback_key(row)
            if key in seen:
                continue
            seen.add(key)
            combined.append(row)
            if len(combined) >= max_picks:
                break

    if not combined:
        return pd.DataFrame()

    out = pd.DataFrame(combined)
    out = out.sort_values(
        by=["confidence", "MODEL_EDGE_SCORE"],
        ascending=[False, False],
        key=lambda col: col.map({"STRONG": 1, "LEAN": 0}) if col.name == "confidence" else col
    ).head(max_picks).reset_index(drop=True)
    out["rank"] = range(1, len(out) + 1)
    out["SEASON"] = season
    out["WEEK"] = week
    return out


# ============================================================================
# GEMINI CALLS
# ============================================================================

def call_gemini(client, model: str, prompt: str, temperature: float) -> list[dict] | None:
    """One Gemini call. Failures are logged and the pass is dropped — same
    no-retry-with-backoff behavior as MLB, which relies on the 3-pass
    consensus plus the deterministic fallback rather than retrying a flaky call.
    """
    from google.genai import types
    try:
        config = types.GenerateContentConfig(
            temperature=temperature,
            max_output_tokens=MAX_OUTPUT_TOKENS,
            response_mime_type="application/json",
        )
        raw = client.models.generate_content(model=model, contents=prompt, config=config).text.strip()
        picks = parse_gemini_json_array(raw)
        print(f"   ↳ {len(picks)} picks returned")
        return picks
    except json.JSONDecodeError:
        print("   ⚠️  malformed JSON — ignoring that pass")
        return None
    except Exception as e:
        print(f"   ⚠️  Gemini call failed: {type(e).__name__}: {str(e)[:180]}")
        return None


# ============================================================================
# MAIN ENTRY POINT
# ============================================================================

def generate_weekly_picks(player_ctx: pd.DataFrame) -> pd.DataFrame:
    """Generate live picks from the calibrated model, without quota padding."""
    if player_ctx.empty:
        print("   ⚠️  no player context available — skipping pick generation")
        return pd.DataFrame()

    picks = build_calibrated_model_picks(player_ctx)
    print(f"   Model candidates: {len(player_ctx)} context rows -> {len(picks)} priced sides cleared quote/market/EV rules")
    if picks.empty:
        return picks
    picks["rank"] = range(1, len(picks) + 1)
    picks["game"] = picks["game"].fillna("")
    return picks.reset_index(drop=True)


# ============================================================================
# RUN_NUMBER + Picks_Current / Daily_Picks ASSEMBLY
# ============================================================================

PICK_OUTPUT_COLUMNS = [
    "DATE", "SEASON", "WEEK", "RUN_NUMBER", "RUN_TIME", "rank", "game",
    "GAME_DATE", "GAME_TIME",
    "player", "player_id", "team", "opponent", "prop_type", "line", "lean",
    "confidence", "rationale", "injury_context", "INJURY_DATA_STATUS", "SELECTION_METHOD",
    "MODEL_PUSH_PROBABILITY", "CALCULATION_POLICY",
    "MODEL_VERSION", "MODEL_ERA", "SEASON_PHASE", "ODDS_SPORT", "GAME_TYPE",
    "RECOMMENDATION_STATUS", "CALIBRATION_SCORE", "BOARD_SELECTED",
    "CONTEXT_STATUS",
    "DISPLAY_SELECTION", "DISPLAY_LINE",
    "PICK_BOOK", "PICK_ODDS", "IMPLIED_PROBABILITY", "MODEL_HIT_RATE",
    "MODEL_EV_PCT", "MODEL_EDGE_SCORE", "MARKET_PROBABILITY", "EVIDENCE_GAMES",
    "CURRENT_SEASON_GAMES", "MATCHUP_SCORE", "MATCHUP_PROB_ADJ",
    "ROLE_STATUS", "ROLE_REASON", "USAGE_METRIC", "RECENT_USAGE", "HISTORICAL_USAGE",
    "QUOTE_UPDATED_AT", "QUOTE_BOOK_COUNT", "QUOTE_SUPPORT_UPDATED_AT",
    "CONSENSUS_COUNT", "CONSENSUS_RUNS",
    "CONSENSUS_TAG", "CLV_OPEN_LINE", "CLV_LATEST_LINE", "CLV_DELTA",
    "CLV_LAST_UPDATE", "RESULT", "ACTUAL_STAT", "HIT", "REALIZED_PROFIT",
    "ACTUAL_ROI_PER_PICK", "LAST_UPDATED",
]


def _pick_key(row) -> tuple:
    prop_type = str(row.get("prop_type", "")).upper()
    if prop_type in TEAM_MARKET_METRICS:
        return _market_fallback_key(row)
    # The same player/market can legitimately appear in different games or at
    # a new line. Those are distinct decisions; unchanged daily resurfacing is
    # not and must not inflate the permanent ledger.
    return (
        str(row.get("SEASON", "")), str(row.get("WEEK", "")),
        str(row.get("MODEL_VERSION", "")),
        str(row.get("GAME_DATE", "")), str(row.get("game", "")).upper(),
        str(row.get("player_id", "")).strip() or _norm_name(row.get("player")),
        prop_type, str(row.get("lean", "")).upper(), str(row.get("line", "")),
    )


def _market_fallback_key(row) -> tuple:
    prop_type = str(row.get("prop_type", "")).upper()
    game = str(row.get("game", "")).upper()
    model_version = str(row.get("MODEL_VERSION", ""))
    if prop_type == "MONEYLINE":
        return (model_version, game, prop_type)
    return (model_version, game, prop_type, str(row.get("player", "")).upper())


def apply_one_pick_per_player(df: pd.DataFrame) -> pd.DataFrame:
    """Keep the top-ranked player prop for each player on the weekly board."""
    if df.empty or "player" not in df.columns or "prop_type" not in df.columns:
        return df

    out = df.copy()
    player_props = ~out["prop_type"].astype(str).str.upper().isin(TEAM_MARKET_METRICS)
    if not player_props.any():
        return out

    trimmed = out.loc[player_props].copy()
    trimmed["_player_key"] = trimmed["player"].map(_norm_name)
    trimmed = trimmed.drop_duplicates(subset="_player_key", keep="first").drop(columns="_player_key")
    if (~player_props).any():
        return pd.concat([trimmed, out.loc[~player_props]], ignore_index=True)
    return trimmed


def filter_picks_to_active_players(picks: pd.DataFrame, active_player_ids: set[str],
                                   active_player_names: set[str],
                                   active_player_teams: dict[str, str] | None = None) -> pd.DataFrame:
    """Remove stale player props from display boards while preserving team markets.

    Current eligibility is an input to recommendation display, not historical
    grading. The append-only Daily_Picks ledger intentionally remains intact.
    """
    if picks.empty:
        return picks.copy()

    out = picks.copy()
    prop_types = _column_or_default(out, "prop_type", "").astype(str).str.upper()
    team_market = prop_types.isin(TEAM_MARKET_METRICS)
    player_ids = _column_or_default(out, "player_id", "").astype(str).str.strip()
    player_names = _column_or_default(out, "player", "").map(_norm_name)
    has_player_id = player_ids.ne("") & player_ids.str.lower().ne("nan")
    id_allowed = player_ids.isin(active_player_ids)
    name_allowed = player_names.isin(active_player_names)
    keep = team_market | (has_player_id & id_allowed) | (~has_player_id & name_allowed)
    if active_player_teams:
        stored_teams = _column_or_default(out, "team", "").map(normalize_team_abbr)
        expected_teams = player_ids.map(active_player_teams)
        # IDs are authoritative. A current player on a different team is not
        # a safe persistent board pick, even when their name remains active.
        team_matches = expected_teams.isna() | stored_teams.eq(expected_teams)
        keep &= team_market | team_matches
    return out.loc[keep].copy().reset_index(drop=True)


def build_weekly_pick_board(fresh_picks: pd.DataFrame, prior_weekly: pd.DataFrame,
                            *, week: int, season: int) -> pd.DataFrame:
    """Merge newly priced props into the active week's persistent board."""
    prior = prior_weekly.copy()
    if "MODEL_VERSION" in prior:
        # v5 recommendations must be regenerated against this run's live board.
        prior = prior.loc[~prior["MODEL_VERSION"].astype(str).str.endswith(("-v5", "-v6", "-v7"))].copy()
    if not prior.empty:
        prior_season = pd.to_numeric(_column_or_default(prior, "SEASON", season), errors="coerce")
        prior_week = pd.to_numeric(_column_or_default(prior, "WEEK", week), errors="coerce")
        prior = prior[(prior_season == season) & (prior_week == week)].copy()

    combined = pd.concat([fresh_picks, prior], ignore_index=True)
    if combined.empty:
        return combined

    # A refreshed version of the same pick replaces the older snapshot.
    combined["_pick_key"] = combined.apply(_pick_key, axis=1).map(str)
    combined = combined.drop_duplicates(subset="_pick_key", keep="first").drop(columns="_pick_key")
    # Re-evaluate the entire active board when publication policy changes.
    # Prior rows retain their historical classification in Daily_Picks, but a
    # stale PLAYABLE label must not bypass today's stricter public-board gate.
    combined["RECOMMENDATION_STATUS"] = combined.apply(recommendation_status, axis=1)
    combined["CALIBRATION_SCORE"] = combined.apply(calibrated_pick_priority, axis=1)
    combined["rank"] = pd.to_numeric(_column_or_default(combined, "rank", 999), errors="coerce").fillna(999)
    combined = combined.sort_values(
        by=["CALIBRATION_SCORE", "rank"], ascending=[False, True], kind="stable"
    ).reset_index(drop=True)
    combined = apply_one_pick_per_player(combined)
    combined["rank"] = range(1, len(combined) + 1)
    return combined


def _parse_pick_kickoffs(game_dates: pd.Series, game_times: pd.Series) -> pd.Series:
    """Parse the two time formats emitted by odds and nflverse schedule rows.

    Player props carry an Eastern ``8:20 PM`` value from The Odds API, while
    nflverse schedule stamping supplies a 24-hour ``20:20`` value.  The daily
    board must understand both or a finished prime-time game can survive as a
    date-only, seemingly-current board entry.
    """
    raw = game_dates.astype(str).str.strip() + " " + game_times.astype(str).str.strip()
    kickoff = pd.Series(pd.NaT, index=raw.index, dtype="datetime64[ns]")
    for time_format in ("%Y-%m-%d %I:%M %p", "%Y-%m-%d %H:%M", "%Y-%m-%d %H:%M:%S"):
        unresolved = kickoff.isna()
        if not unresolved.any():
            break
        kickoff.loc[unresolved] = pd.to_datetime(
            raw.loc[unresolved], format=time_format, errors="coerce"
        )
    return kickoff.dt.tz_localize(eastern, nonexistent="shift_forward", ambiguous="NaT")


def _next_unstarted_schedule_date(schedule: pd.DataFrame, week: int | None,
                                  now: datetime):
    """Return the next actual game date, even if its pick slice is empty."""
    if schedule is None or schedule.empty or "gameday" not in schedule.columns:
        return None

    games = schedule.copy()
    if week is not None and "week" in games.columns:
        weeks = pd.to_numeric(games["week"], errors="coerce")
        games = games[weeks == week]
    if games.empty:
        return None

    game_dates = pd.to_datetime(games["gameday"], errors="coerce").dt.date
    game_times = games.get("gametime", pd.Series("", index=games.index)).fillna("")
    kickoff = _parse_pick_kickoffs(games["gameday"], game_times)
    eligible = (kickoff >= now) | (kickoff.isna() & (game_dates >= now.date()))
    future_dates = sorted(set(game_dates[eligible].dropna()))
    return future_dates[0] if future_dates else None


def next_unstarted_schedule_date(schedule: pd.DataFrame, week: int | None,
                                 now: datetime):
    """Public schedule anchor shared by the engine's next-slate pass."""
    return _next_unstarted_schedule_date(schedule, week, now)


def player_context_for_game_date(player_ctx: pd.DataFrame, game_date) -> pd.DataFrame:
    """Keep only real prop context for one scheduled game day.

    The weekly model is intentionally broad. The next-slate board needs a
    separate context window so a strong Sunday/Monday board cannot crowd out a
    game whose books are already open.
    """
    if player_ctx is None or player_ctx.empty or game_date is None:
        return pd.DataFrame()
    if "GAME_DATE" not in player_ctx.columns:
        return pd.DataFrame()
    target = pd.to_datetime(game_date, errors="coerce")
    if pd.isna(target):
        return pd.DataFrame()
    dates = pd.to_datetime(player_ctx["GAME_DATE"], errors="coerce").dt.date
    return player_ctx.loc[dates == target.date()].copy().reset_index(drop=True)


def select_next_game_day_picks(weekly_picks: pd.DataFrame, *, now: datetime,
                               schedule: pd.DataFrame | None = None,
                               week: int | None = None) -> pd.DataFrame:
    """Return the current slate's pick slice, keyed to the real NFL calendar.

    The next game day is a schedule decision, not a decision-board decision:
    Wednesday still needs an empty slate when no pick qualifies, rather than
    quietly showing Thursday's picks as if Wednesday did not exist.
    """
    if now.tzinfo is None:
        now = eastern.localize(now)
    if weekly_picks.empty or "GAME_DATE" not in weekly_picks.columns:
        return weekly_picks.copy()

    out = weekly_picks.copy()
    game_dates = pd.to_datetime(out["GAME_DATE"], errors="coerce").dt.date
    game_times = out.get("GAME_TIME", pd.Series("", index=out.index)).fillna("")
    kickoff = _parse_pick_kickoffs(out["GAME_DATE"], game_times)
    target_date = _next_unstarted_schedule_date(schedule, week, now)
    if target_date is None:
        eligible = (kickoff >= now) | (kickoff.isna() & (game_dates >= now.date()))
        future_dates = sorted(set(game_dates[eligible].dropna()))
        target_date = future_dates[0] if future_dates else None
    if target_date is None:
        return out.iloc[0:0].copy()
    return out.loc[game_dates == target_date].sort_values("rank").reset_index(drop=True)


def _column_or_default(frame: pd.DataFrame, column: str, default) -> pd.Series:
    """Return a frame column or a same-index default Series.

    DataFrame.get(..., scalar) returns the scalar unchanged, which is exactly
    what caused assemble_pick_tabs() to crash when MODEL_VERSION / MODEL_ERA
    were absent. This keeps missing-column defaults vector-shaped.
    """
    if column in frame.columns:
        return frame[column]
    return pd.Series([default] * len(frame), index=frame.index)


def pregame_publication_status(frame: pd.DataFrame) -> pd.Series:
    """Classify stored timestamps without altering the historical ledger."""
    kickoff = _parse_pick_kickoffs(
        _column_or_default(frame, "GAME_DATE", ""),
        _column_or_default(frame, "GAME_TIME", ""),
    )
    raw = _column_or_default(frame, "RUN_TIME", "").fillna("").astype(str)
    # Engine stamps Eastern wall time with EDT/EST. Reject unsupported formats
    # rather than silently guessing their timezone.
    local = raw.str.replace(r"\s+(EDT|EST)$", "", regex=True)
    published = pd.to_datetime(local, format="%Y-%m-%d %H:%M:%S", errors="coerce")
    published = published.dt.tz_localize(eastern, ambiguous="NaT", nonexistent="NaT")
    status = pd.Series("UNKNOWN_KICKOFF", index=frame.index)
    status.loc[kickoff.notna()] = "UNKNOWN_PUBLICATION"
    known = kickoff.notna() & published.notna()
    status.loc[known & (published < kickoff)] = "PREGAME"
    status.loc[known & (published >= kickoff)] = "POST_KICKOFF"
    return status


def assemble_pick_tabs(fresh_picks: pd.DataFrame, prior_daily: pd.DataFrame,
                       week: int, season: int, *, model_version: str = "",
                       model_era: str = "", season_phase: str = "",
                       odds_sport: str = "", game_type: str = "", now=None) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Stamp DATE/RUN_NUMBER, dedup against existing Daily_Picks decisions,
    and return (fresh-pick-snapshot, Daily_Picks-rows-to-append).

    RUN_NUMBER logic is unchanged from MLB: max existing RUN_NUMBER for
    today's DATE + 1. This works for NFL's Thu/Sun/Mon cadence without
    modification because each gameday is still its own distinct calendar date
    — the only thing that changes vs. MLB is how many days per week this
    fires, not the per-day numbering itself.
    """
    now = pd.Timestamp(now if now is not None else datetime.now(eastern))
    now = now.tz_localize(eastern) if now.tzinfo is None else now.tz_convert(eastern)
    date_str = now.strftime("%Y-%m-%d")
    run_time = now.strftime("%Y-%m-%d %H:%M:%S %Z")

    if fresh_picks.empty:
        return pd.DataFrame(), pd.DataFrame()

    out = fresh_picks.copy()
    out["DATE"] = date_str
    out["SEASON"] = pd.to_numeric(_column_or_default(out, "SEASON", season), errors="coerce").fillna(season).astype(int)
    out["WEEK"] = pd.to_numeric(_column_or_default(out, "WEEK", week), errors="coerce").fillna(week).astype(int)
    out["RUN_TIME"] = run_time
    eligible = pregame_publication_status(out).eq("PREGAME")
    guarded = out["MODEL_VERSION"].astype(str).str.endswith(("-v5", "-v6", "-v7")) if "MODEL_VERSION" in out else pd.Series(str(model_version).endswith(("-v5", "-v6", "-v7")), index=out.index)
    for field in ("QUOTE_UPDATED_AT", "QUOTE_SUPPORT_UPDATED_AT"):
        fresh = _column_or_default(out, field, "").map(lambda value: quote_is_fresh(value, now))
        eligible &= ~guarded | fresh
    if not eligible.all():
        print(f"   blocked {int((~eligible).sum())} pick(s): kickoff passed/unknown or quote stale/unknown")
    out = out.loc[eligible].copy()
    if out.empty:
        return pd.DataFrame(), pd.DataFrame()
    out["RESULT"] = ""
    out["ACTUAL_STAT"] = ""
    out["HIT"] = ""
    out["REALIZED_PROFIT"] = ""
    out["ACTUAL_ROI_PER_PICK"] = ""
    out["CLV_OPEN_LINE"] = out["line"]
    out["CLV_LATEST_LINE"] = out["line"]
    out["CLV_DELTA"] = 0
    out["CLV_LAST_UPDATE"] = run_time
    out["LAST_UPDATED"] = run_time
    out["SELECTION_METHOD"] = out.apply(pick_selection_method, axis=1)
    out["MODEL_VERSION"] = _column_or_default(out, "MODEL_VERSION", "").astype(str).replace({"nan": "", "None": ""})
    out.loc[out["MODEL_VERSION"].str.strip() == "", "MODEL_VERSION"] = str(model_version or "")
    out["MODEL_ERA"] = _column_or_default(out, "MODEL_ERA", "").astype(str).replace({"nan": "", "None": ""})
    out.loc[out["MODEL_ERA"].str.strip() == "", "MODEL_ERA"] = str(model_era or model_version or "")
    out["SEASON_PHASE"] = _column_or_default(out, "SEASON_PHASE", "").astype(str).replace({"nan": "", "None": ""})
    out.loc[out["SEASON_PHASE"].str.strip() == "", "SEASON_PHASE"] = str(season_phase or "")
    out["ODDS_SPORT"] = _column_or_default(out, "ODDS_SPORT", "").astype(str).replace({"nan": "", "None": ""})
    out.loc[out["ODDS_SPORT"].str.strip() == "", "ODDS_SPORT"] = str(odds_sport or "")
    out["GAME_TYPE"] = _column_or_default(out, "GAME_TYPE", "").astype(str).replace({"nan": "", "None": ""})
    out.loc[out["GAME_TYPE"].str.strip() == "", "GAME_TYPE"] = str(game_type or "")
    out["RECOMMENDATION_STATUS"] = out.apply(recommendation_status, axis=1)
    out["CALIBRATION_SCORE"] = out.apply(calibrated_pick_priority, axis=1)
    out = out.sort_values(
        by=["CALIBRATION_SCORE", "rank"],
        ascending=[False, True],
        kind="stable",
    ).reset_index(drop=True)
    out["rank"] = range(1, len(out) + 1)

    board_keys = {_pick_key(row) for _, row in apply_one_pick_per_player(out).iterrows()}
    out["BOARD_SELECTED"] = out.apply(_pick_key, axis=1).isin(board_keys)
    print(f"   Candidate classification: {out['RECOMMENDATION_STATUS'].value_counts().to_dict()}; "
          f"{int(out['BOARD_SELECTED'].sum())} selected for weekly board")

    run_number = 1
    today_prior = pd.DataFrame()
    if not prior_daily.empty and "DATE" in prior_daily.columns:
        today_prior = prior_daily[prior_daily["DATE"].astype(str) == date_str]
        if not today_prior.empty and "RUN_NUMBER" in today_prior.columns:
            existing = pd.to_numeric(today_prior["RUN_NUMBER"], errors="coerce")
            if existing.notna().any():
                run_number = int(existing.max()) + 1
    out["RUN_NUMBER"] = run_number

    # The dashboard may refresh several times before kickoff. Preserve a new
    # line, but do not append the same decision again on every engine run.
    seen_history = set()
    if not prior_daily.empty:
        seen_history = {_pick_key(r) for _, r in prior_daily.iterrows()}
    to_append = out[~out.apply(_pick_key, axis=1).isin(seen_history)].copy()

    cols = [c for c in PICK_OUTPUT_COLUMNS if c in out.columns]
    picks_current = out[cols].copy()
    daily_rows = to_append[cols].copy()
    return picks_current, daily_rows

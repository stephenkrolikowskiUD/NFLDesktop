"""Conservative opportunity and quote checks, not fitted win-probability models."""
import pandas as pd

MAX_QUOTE_AGE_MINUTES = 120


def quote_is_fresh(value, now=None):
    try:
        timestamp = pd.Timestamp(value)
        if pd.isna(timestamp) or timestamp.tzinfo is None:
            return False
        clock = pd.Timestamp(now) if now is not None else pd.Timestamp.now(tz="UTC")
        age = (clock - timestamp).total_seconds() / 60
        return 0 <= age <= MAX_QUOTE_AGE_MINUTES
    except (TypeError, ValueError):
        return False


def assess_role(history, current, metric, team, teammate_absences="", *,
                active_week=None, team_weeks=None):
    opportunity = ("targets" if metric in {"REC", "REC_YDS", "REC_TDS"}
                   else "carries" if metric in {"CARRIES", "RUSH_YDS", "RUSH_TDS"}
                   else "attempts" if metric in {"ATT", "COMP", "PASS_YDS", "PASS_TDS", "INT"}
                   else None)
    result = {"role_status": "UNKNOWN", "role_reason": "Insufficient recent usage",
              "usage_metric": opportunity or "", "recent_usage": None, "historical_usage": None}
    if opportunity is None or opportunity not in current or opportunity not in history:
        return result
    if "week" not in current or "team" not in current or not str(team or "").strip():
        return result
    current = current.copy()
    current["week"] = pd.to_numeric(current["week"], errors="coerce")
    if current["week"].isna().any():
        return result
    game_key = [c for c in ("season", "week") if c in current]
    if current.duplicated(game_key).any():
        result["role_reason"] = "Duplicate game usage requires review"
        return result
    recent = current.sort_values(game_key).tail(3)
    if active_week is not None:
        # Byes do not count as missed games. A player's last three appearances
        # must also be the team's last three games, not just any three logs.
        expected = (sorted(set(team_weeks))[-3:] if team_weeks is not None
                    else list(range(active_week - 3, active_week)))
        if len(expected) != 3 or recent["week"].tolist() != expected or expected[-1] < active_week - 2:
            result.update(role_status="UNCERTAIN", role_reason="Missing recent team games or returning from absence")
            return result
    values = pd.to_numeric(recent[opportunity], errors="coerce").dropna()
    baseline = pd.to_numeric(history[opportunity], errors="coerce").dropna()
    if not values.between(0, float("inf"), inclusive="left").all() or not baseline.between(0, float("inf"), inclusive="left").all():
        return result
    if len(values) < 3 or len(baseline) < 3:
        return result
    old, new = float(baseline.median()), float(values.mean())
    result.update(recent_usage=round(new, 2), historical_usage=round(old, 2))
    reasons = []
    if old <= 0 or (values > 0).sum() < 2:
        reasons.append("Insufficient participation: require positive historical median and usage in two of three recent games")
    if abs(new - old) >= max(2.0, abs(old) * 0.5):
        reasons.append("Recent opportunity differs materially from historical role")
    if "team" in recent and not recent["team"].fillna("").eq(team).all():
        reasons.append("Recent team change or unknown team")
    if teammate_absences:
        reasons.append("Teammate absence creates unresolved workload uncertainty")
    result.update(role_status="UNCERTAIN" if reasons else "STABLE",
                  role_reason="; ".join(reasons) or "Recent opportunity consistent with historical role")
    return result

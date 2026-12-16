"""Final-game evidence for missing weekly skill-player stat rows. Grader only."""
import pandas as pd


FIELDS = {'REC': 'receptions', 'REC_YDS': 'receiving_yards',
          'CARRIES': 'carries', 'RUSH_YDS': 'rushing_yards'}

# Listed as active, but explicitly "Did Not Play" in the final gamebook.
REVIEWED_DNP = {
    ('2026_09_HOU_LAC', 'LAC', '00-0039915'):
        'https://static.clubs.nfl.com/image/upload/chargers/qhds7f5bmc23iuehvuuk',
}


def load(nv, season):
    return (nv.load_weekly_rosters([season]), nv.load_snap_counts([season]),
            nv.load_team_stats([season], summary_level='week'), nv.load_pbp([season]))


def resolve(game, team, opponent, pid, metric, stats, feeds):
    """Return a verified zero/DNP and its audit reason, or None to retry."""
    if game is None or not pid or not feeds or metric not in FIELDS:
        return None
    roster, snaps, totals, plays = feeds
    if any(df.empty for df in (stats, roster, snaps, totals, plays)):
        return None
    season, week = int(game['season']), int(game['week'])
    gid = f"{season}_{week:02d}_{game['away_team']}_{game['home_team']}"
    if (game.get('game_type') != 'REG' or game.get('game_id') != gid
            or {team, opponent} != {game['home_team'], game['away_team']}
            or any(pd.isna(game.get(k)) for k in ('home_score', 'away_score'))):
        return None
    players = stats[stats.game_id == gid]
    if players.empty or players.player_id.eq(pid).any():
        return None
    week_rows = roster[(roster.season == season) & (roster.week == week)]
    person = week_rows[week_rows.gsis_id == pid]
    if len(person) != 1 or person.iloc[0].team != team:
        return None
    pfr = person.iloc[0].pfr_id
    if pd.isna(pfr) or not str(pfr).strip() or week_rows.pfr_id.eq(pfr).sum() != 1:
        return None
    game_snaps = snaps[snaps.game_id == gid]
    offense = pd.to_numeric(game_snaps.offense_snaps, errors='coerce')
    for club in (team, opponent):
        if not ((game_snaps.team == club) & (offense > 0)).any():
            return None
    participation = game_snaps[game_snaps.pfr_player_id == pfr]
    pbp = plays[plays.game_id == gid]
    if not ((pbp.qtr >= 4) & (pbp.game_seconds_remaining == 0)).any():
        return None
    for field in ('receiver_player_id', 'rusher_player_id',
                  'lateral_receiver_player_id', 'lateral_rusher_player_id'):
        if pbp[field].eq(pid).any():
            return None
    status = person.iloc[0].status
    if participation.empty:
        if (gid, team, pid) in REVIEWED_DNP:
            return 'DNP', 'DNP_FINAL_GAMEBOOK'
        if status == 'INA':
            return 'DNP', 'DNP_WEEKLY_INACTIVE'
        return None
    if len(participation) != 1 or status != 'ACT':
        return None
    snap = participation.iloc[0]
    if snap.team != team or snap.opponent != opponent or not float(snap.offense_snaps) > 0:
        return None
    # A stat-less player can be absent from weekly stats. The rest of the
    # team must account for every attempt/catch and yard in this market.
    team_stats = totals[(totals.game_id == gid) & (totals.team == team)]
    lines = players[players.team == team]
    if (len(team_stats) != 1 or team_stats.iloc[0].opponent_team != opponent
            or lines.empty or lines.player_id.duplicated().any()
            or not lines.opponent_team.eq(opponent).all()):
        return None
    fields = ('receptions','receiving_yards') if metric.startswith('REC') else ('carries','rushing_yards')
    for field in fields:
        numbers = pd.to_numeric(lines[field], errors='coerce')
        total = team_stats.iloc[0][field]
        if numbers.isna().any() or pd.isna(total) or numbers.sum() != float(total):
            return None
    team_row = team_stats.iloc[0]
    if float(team_row[fields[0]]) <= 0:
        # A team can actually finish with no completions (ATL at TB, 2026 W8).
        if not (metric.startswith('REC') and team_row.receptions == 0
                and team_row.receiving_yards == 0 and team_row.get('completions') == 0
                and team_row.get('attempts', 0) > 0):
            return None
    return 0.0, 'VERIFIED_ZERO_AFTER_OFFENSIVE_SNAPS'

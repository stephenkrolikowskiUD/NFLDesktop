import unittest
import pandas as pd
from pick_quality import assess_role, quote_is_fresh
from odds_client import best_price_board
from picks import recommendation_status, build_weekly_pick_board, _team_absence_context


class QualityTests(unittest.TestCase):
    def test_clv_uses_team_aliases_and_only_fresh_pregame_matchups(self):
        from unittest.mock import Mock
        from NFLEnginev1 import refresh_clv_daily_picks
        now = pd.Timestamp.now(tz="UTC")
        future = (now + pd.Timedelta(hours=1)).isoformat()
        prop = dict(event_away="Los Angeles Rams", event_home="Seattle Seahawks",
                    event_away_abbr="LA", event_home_abbr="SEA", player="Example",
                    metric="REC", line=5.5, commence_time=future, support_last_update=now.isoformat())
        pick = dict(player="Example", team="LAR", opponent="SEA", prop_type="REC",
                    line="4.5", SEASON="2026", WEEK="15", HIT="", CLV_OPEN_LINE="4.5",
                    CLV_LATEST_LINE="", CLV_DELTA="", CLV_LAST_UPDATE="")
        client = Mock()
        ws = client.open_by_key.return_value.worksheet.return_value
        ws.get_all_values.return_value = [list(pick), list(pick.values())]
        board = pd.DataFrame([dict(prop, line=4.5, event_home_abbr="SF"),
                              dict(prop, line=4.5, commence_time=now.isoformat()),
                              dict(prop, line=4.5, support_last_update=""), prop])
        refresh_clv_daily_picks(client,"test",board,timestamp_label="test",season=2026,week=15)
        self.assertEqual([c["values"][0][0] for c in ws.batch_update.call_args.args[0]],
                         ["4.5","5.5","1","test"])

    def test_returning_player_and_scheduled_bye(self):
        from picks import recent_team_weeks
        games = pd.DataFrame([dict(season=2026, week=w, home_team="SEA", away_team="SF")
                              for w in (11, 12, 14, 15)])
        weeks = recent_team_weeks(games, 2026, 15)
        history = pd.DataFrame({"targets":[5]*10})
        def status(played):
            recent = pd.DataFrame({"team":["SEA"]*3, "week":played, "targets":[5]*3})
            return assess_role(history, recent, "REC", "SEA", active_week=15,
                               team_weeks=weeks["SEA"])["role_status"]
        self.assertEqual(status([11,12,14]), "STABLE")
        self.assertEqual(status([1,2,3]), "UNCERTAIN")
        self.assertEqual(status([10,11,14]), "UNCERTAIN")

    def test_stable_inactivity_is_not_participation(self):
        history = pd.DataFrame({'targets': [0] * 17})
        current = pd.DataFrame({'week': [1, 2, 3], 'team': ['A'] * 3, 'targets': [0, 0, 0]})
        self.assertEqual(assess_role(history, current, 'REC', 'A')['role_status'], 'UNCERTAIN')
        history['targets'] = 2
        current['targets'] = [0, 0, 2]
        self.assertEqual(assess_role(history, current, 'REC', 'A')['role_status'], 'UNCERTAIN')
        current['targets'] = [0, 2, 2]
        self.assertEqual(assess_role(history, current, 'REC', 'A')['role_status'], 'STABLE')

    def test_market_relevant_absences_not_blanket_team_veto(self):
        reports = pd.DataFrame([
            dict(team="LAR", full_name="Defender", position="CB", _injury_status="OUT"),
            dict(team="LAR", full_name="Receiver", position="WR", _injury_status="OUT"),
            dict(team="LAR", full_name="Lineman", position="OT", _injury_status="OUT"),
        ])
        rushing = _team_absence_context(reports, "RUSH_YDS", "QB")["LA"]
        self.assertNotIn("Defender", rushing)
        self.assertNotIn("Receiver", rushing)
        self.assertIn("Lineman", rushing)
        passing = _team_absence_context(reports, "COMP", "QB")["LA"]
        self.assertIn("Receiver", passing)
        self.assertNotIn("Defender", passing)
        self.assertEqual(_team_absence_context(reports.head(1), "REC", "WR"), {})
        unknown = reports.head(1).assign(position="")
        self.assertIn("Defender", _team_absence_context(unknown,"REC","WR")["LA"])

    def test_v6_preserves_role_guard_and_no_carry_forward(self):
        row = dict(MODEL_VERSION="nfl-2026-regular-season-v6", ROLE_STATUS="UNCERTAIN",
                   SELECTION_METHOD="VALIDATED_MODEL", confidence="VALIDATED",
                   PICK_ODDS=-110, prop_type="REC", lean="UNDER")
        self.assertEqual(recommendation_status(row), "RESEARCH")
        self.assertTrue(build_weekly_pick_board(pd.DataFrame(), pd.DataFrame([row]),week=5,season=2026).empty)
    def test_freshness_boundaries(self):
        now = pd.Timestamp("2026-10-08T17:00:00Z")
        for value, expected in [("2026-10-08T15:00:00Z", True),
                                ("2026-10-08T14:59:59Z", False),
                                ("2026-10-08T17:00:01Z", False),
                                ("2026-10-08 16:00:00", False), ("", False)]:
            self.assertEqual(quote_is_fresh(value, now), expected)

    def test_stale_best_book_cannot_win_or_support_consensus(self):
        base = dict(player="Back", metric="REC", line=4.5, event_away="A",
                    event_home="B", commence_time="2026-10-09T00:15:00Z",
                    over_odds=-120, under_odds=-110, fair_over_prob=.49, fair_under_prob=.51)
        rows = pd.DataFrame([
            {**base, "book": "stale", "over_odds": -101, "last_update": "2026-10-08T12:00:00Z"},
            {**base, "book": "fresh", "last_update": "2026-10-08T16:00:00Z"},
            {**base, "book": "different-line", "line": 5.5, "last_update": "2026-10-08T16:00:00Z"}])
        result = best_price_board(rows, now=pd.Timestamp("2026-10-08T17:00:00Z"))
        line = result[result.line.eq(4.5)].iloc[0]
        self.assertEqual(line.best_over_book, "fresh")
        self.assertEqual(line.books_quoting, 1)

    def test_role_changes_and_missing_evidence(self):
        history = pd.DataFrame({"targets": [2]*10})
        current = pd.DataFrame({"week": [3, 1, 2], "targets": [8, 7, 9], "team": ["A"]*3})
        role = assess_role(history, current, "REC_YDS", "A")
        self.assertEqual(role["role_status"], "UNCERTAIN")
        self.assertEqual(role["recent_usage"], 8)
        self.assertEqual(assess_role(history, current.head(2), "REC", "A")["role_status"], "UNKNOWN")
        stable = current.assign(targets=2)
        self.assertEqual(assess_role(history, stable, "REC", "A")["role_status"], "STABLE")
        self.assertEqual(assess_role(history, stable, "REC", "A", "teammate OUT")["role_status"], "UNCERTAIN")

    def test_uncertain_role_cannot_be_promoted_by_high_ev_label(self):
        row = dict(MODEL_VERSION="nfl-2026-regular-season-v5", ROLE_STATUS="UNKNOWN",
                   SELECTION_METHOD="VALIDATED_MODEL", confidence="VALIDATED",
                   PICK_ODDS=-110, prop_type="REC", lean="UNDER")
        self.assertEqual(recommendation_status(row), "RESEARCH")
        self.assertEqual(recommendation_status({**row, "ROLE_STATUS": "STABLE"}), "PLAYABLE")

    def test_role_requires_distinct_games_and_known_team(self):
        history = pd.DataFrame({"targets": [2]*10})
        current = pd.DataFrame({"week": [1, 2, 3], "targets": [2]*3, "team": ["A"]*3})
        for bad in [current.drop(columns="team"), current.assign(week=[1, 1, 2]),
                    current.assign(targets=[2, -1, 2]), current.assign(targets=[2, float("inf"), 2])]:
            self.assertEqual(assess_role(history, bad, "REC", "A")["role_status"], "UNKNOWN")
        self.assertEqual(assess_role(history, current, "REC", "")["role_status"], "UNKNOWN")

    def test_role_sorts_week_numbers_numerically(self):
        history = pd.DataFrame({"targets": [2]*10})
        current = pd.DataFrame({"week": ["2", "3", "9", "10"], "targets": [20, 2, 2, 2], "team": ["A"]*4})
        self.assertEqual(assess_role(history, current, "REC", "A")["role_status"], "STABLE")

    def test_v5_prior_board_is_not_an_unverified_fallback(self):
        prior = pd.DataFrame([{"MODEL_VERSION": "nfl-2026-regular-season-v5"}])
        self.assertTrue(build_weekly_pick_board(pd.DataFrame(), prior, week=5, season=2026).empty)

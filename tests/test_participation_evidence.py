import unittest
import pandas as pd
from participation_evidence import resolve


class ParticipationTests(unittest.TestCase):
    def setUp(self):
        gid = '2026_08_ATL_TB'
        self.game = dict(game_type='REG', game_id=gid, season=2026, week=8,
                         home_team='TB', away_team='ATL', home_score=16, away_score=0)
        self.roster = pd.DataFrame([dict(season=2026, week=8, team='TB', gsis_id='p1',
                                        pfr_id='id1', status='ACT')])
        self.snaps = pd.DataFrame([dict(game_id=gid, team=t, opponent=o, pfr_player_id=i, offense_snaps=12)
                                   for t,o,i in [('TB','ATL','id1'),('TB','ATL','id2'),('ATL','TB','id3')]])
        line = dict(game_id=gid, team='TB', opponent_team='ATL', receptions=2, receiving_yards=16)
        self.stats = pd.DataFrame([dict(line, player_id='p2')])
        self.totals = pd.DataFrame([dict(line, attempts=3, completions=2)])
        self.plays = pd.DataFrame([dict(game_id=gid, qtr=4, game_seconds_remaining=0,
                                       receiver_player_id='p2', rusher_player_id=None,
                                       lateral_receiver_player_id=None, lateral_rusher_player_id=None)])

    def result(self):
        return resolve(self.game, 'TB', 'ATL', 'p1', 'REC', self.stats,
                       (self.roster,self.snaps,self.totals,self.plays))

    def test_zero_needs_positive_work_and_reconciled_stats(self):
        self.assertEqual(self.result()[0], 0)
        self.totals.loc[0,'receiving_yards'] = 20
        self.assertIsNone(self.result())
        self.totals.loc[0,'receiving_yards'] = 16
        self.snaps.loc[0,'offense_snaps'] = 0
        self.assertIsNone(self.result())

    def test_no_completions_requires_real_attempts(self):
        for frame in (self.stats, self.totals):
            frame.loc[0,['receptions','receiving_yards']] = 0
        self.assertIsNone(self.result())
        self.totals.loc[0,'completions'] = 0
        self.assertEqual(self.result()[0], 0)
        self.totals.loc[0,'attempts'] = 0
        self.assertIsNone(self.result())

    def test_inactive_without_snaps_only(self):
        self.roster.loc[0,'status'] = 'INA'
        self.assertIsNone(self.result())
        self.snaps = self.snaps.iloc[1:]
        self.assertEqual(self.result()[0], 'DNP')
        self.roster.loc[0,'status'] = 'ACT'
        self.assertIsNone(self.result())

    def test_unverified_and_conflicting_evidence(self):
        for frame, key, bad in [(self.roster,'team','ATL'),(self.plays,'qtr',3),
                                (self.plays,'lateral_receiver_player_id','p1'),
                                (self.stats,'player_id','p1'),(self.snaps,'opponent','SEA')]:
            value = frame.loc[0,key]
            frame.loc[0,key] = bad
            self.assertIsNone(self.result())
            frame.loc[0,key] = value
        self.game['home_score'] = None
        self.assertIsNone(self.result())

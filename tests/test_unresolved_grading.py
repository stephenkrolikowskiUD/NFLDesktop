import unittest
from unittest.mock import Mock, patch
import pandas as pd
import NFLGrader1 as grader
from NFLGrader1 import unresolved_stat_updates, pick_perf_prepare_df


class UnresolvedGradingTests(unittest.TestCase):
    def test_missing_kickoff_does_not_assume_midnight(self):
        game = dict(season=2026, week=5, home_team='NE', away_team='BUF')
        for fields in ({}, {'gameday':'2026-10-11'}, {'gametime':'13:00'}):
            self.assertEqual(grader.build_kickoff_lookup(pd.DataFrame([{**game, **fields}])), {})

    def test_participation_dnp_uses_no_stake_and_keeps_audit_reason(self):
        row = dict(HIT='', RESULT='UNRESOLVED_DATA', player='Example', player_id='p1',
                   team='NE', opponent='BUF', SEASON='2026', WEEK='5', prop_type='REC',
                   line='2.5', lean='OVER', ACTUAL_STAT='', REALIZED_PROFIT='',
                   ACTUAL_ROI_PER_PICK='', PICK_ODDS='-110', **{c:'' for c in grader.GRADE_AUDIT_COLUMNS})
        book = Mock()
        ws = book.worksheet.return_value
        ws.get_all_values.return_value = [list(row),list(row.values())]
        schedule = pd.DataFrame([dict(season=2026, week=5, home_team='NE', away_team='BUF',
                                      gameday='2026-10-11', gametime='13:00')])
        with patch.object(grader,'open_sheet_with_retry',return_value=book), \
             patch('nflverse_loader.load_schedules',return_value=schedule), \
             patch('nflverse_loader.load_player_stats',return_value=pd.DataFrame()), \
             patch.object(grader,'pick_is_ready',return_value=True), \
             patch('participation_evidence.load'), \
             patch('participation_evidence.resolve',return_value=('DNP','DNP_WEEKLY_INACTIVE')):
            grader.grade_daily_picks(Mock())
        updates = {c['range']:c['values'][0][0] for c in ws.batch_update.call_args.args[0]}
        for field, expected in [('HIT','DNP'), ('RESULT','DNP'), ('REALIZED_PROFIT','0'),
                                ('GRADE_AUDIT_STATUS','DNP_WEEKLY_INACTIVE')]:
            self.assertEqual(updates[grader.col_letter(list(row).index(field))+'2'], expected)

    def test_identity_and_matchup_must_agree(self):
        pick = pd.Series(dict(player='Example', player_id='p1', SEASON=2026, WEEK=5,
                              team='LAR', opponent='NE'))
        log = dict(player_display_name='Example', player_id='p1', season=2026, week=5,
                   team='LA', opponent_team='NE', receptions=3)
        def status(*rows):
            return grader.find_actual(pick, *grader.build_box_lookup(pd.DataFrame(rows))[:3])[1]
        self.assertEqual(status(log), 'ok')
        self.assertEqual(status(dict(log, player_id='p2')), 'not_found')
        self.assertEqual(status(dict(log, team='SEA')), 'matchup_mismatch')
        self.assertEqual(status(dict(log, opponent_team='BUF')), 'matchup_mismatch')
        self.assertEqual(status(log, dict(log, receptions=4)), 'ambiguous')
        pick['player_id'] = ''
        self.assertEqual(status(log), 'ok')
        self.assertEqual(status(log, dict(log, player_id='p2')), 'ambiguous')

    def test_real_grader_missing_log_retries_then_resolves(self):
        row = dict(HIT='', RESULT='', player='Example', player_id='p1', team='NE',
                   SEASON='2026', WEEK='5', prop_type='REC', line='2.5', lean='OVER',
                   ACTUAL_STAT='', REALIZED_PROFIT='', ACTUAL_ROI_PER_PICK='', PICK_ODDS='-110',
                   **{c:'' for c in grader.GRADE_AUDIT_COLUMNS})
        ws=Mock()
        client=Mock()
        sheet=Mock()
        sheet.worksheet.return_value=ws
        with patch.object(grader,'open_sheet_with_retry',return_value=sheet), \
             patch.object(grader,'load_sheet_grid',side_effect=lambda _: (list(row),[list(row.values())])), \
             patch('nflverse_loader.load_schedules',return_value=pd.DataFrame()), \
             patch('nflverse_loader.load_player_stats',return_value=pd.DataFrame()), \
             patch.object(grader,'build_kickoff_lookup',return_value={}), \
             patch.object(grader,'build_schedule_result_lookup',return_value={}), \
             patch.object(grader,'validate_pick_schedule_context',wraps=grader.validate_pick_schedule_context) as validate, \
             patch.object(grader,'pick_is_ready',return_value=True), \
             patch.object(grader,'build_box_lookup',return_value=({}, {}, set(), {('NE',2026.,5.)})), \
             patch.object(grader,'find_actual',return_value=(None,'missing')) as find:
            grader.grade_daily_picks(client)
            cells=ws.batch_update.call_args.args[0]
            def value(field):
                address=f'{grader.col_letter(list(row).index(field))}2'
                return next(c['values'][0][0] for c in cells if c['range']==address)
            self.assertEqual(value('GRADE_AUDIT_STATUS'), 'NO_SCHEDULE_MATCH')
            self.assertEqual(value('HIT'), '')
            find.assert_not_called()
            validate.return_value = (True, '')
            grader.grade_daily_picks(client)
            cells=ws.batch_update.call_args.args[0]
            self.assertEqual(value('RESULT'),'UNRESOLVED_DATA')
            self.assertEqual(value('HIT'),'')
            row['RESULT']='UNRESOLVED_DATA'
            find.return_value=(pd.Series({'receptions':3}), 'ok')
            grader.grade_daily_picks(client)
            cells=ws.batch_update.call_args.args[0]
            self.assertEqual(value('HIT'),'YES')
            self.assertEqual(value('GRADE_AUDIT_STATUS'),'RESOLVED_FROM_GAME_LOG')

    def test_missing_evidence_never_settles_or_invents_profit(self):
        for reason in ('MISSING_PLAYER_LOG_PARTICIPATION_UNVERIFIED',
                       'TEAM_STATS_NOT_AVAILABLE', 'AMBIGUOUS_PLAYER_IDENTITY',
                       'MISSING_STAT_OR_LINE'):
            updates = unresolved_stat_updates(7, reason, '2026-10-13T10:17:00-04:00')
            self.assertTrue(all(row == 7 for row, _, _ in updates))
            row = {key: value for _, key, value in updates}
            self.assertEqual(row['HIT'], '')  # Existing pending selector retries it.
            self.assertEqual(row['RESULT'], 'UNRESOLVED_DATA')
            self.assertEqual(row['ACTUAL_STAT'], '')
            self.assertEqual(row['REALIZED_PROFIT'], '')
            self.assertEqual(row['GRADE_AUDIT_STATUS'], reason)
            self.assertTrue(pick_perf_prepare_df(pd.DataFrame([row])).empty)


if __name__ == '__main__':
    unittest.main()

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');

test('a missing current feed never promotes archived research',()=>{
  const ctx={st:{picksHistory:[{player:'Archive'}]},currentPickSource:{available:false},normalizedCurrentPicks:[]};
  vm.runInNewContext(source.match(/st\.picks=currentPickSource[^;]+;/)[0],ctx);
  assert.equal(ctx.st.picks.length,0);
  assert.equal(ctx.st.picksHistory.length,1);
});

test('bets view and market candidates delegate to engine-backed rankings',()=>{
  const rows=[{name:'Engine candidate',edge:.04}];
  const candidates=loadFunction('getMarketEdges',{getConvictionLegs:()=>rows});
  assert.equal(candidates(),rows);
  const render=loadFunction('renderBetsBoardView',{renderTonightShortlist:()=>'<p>Engine board</p>'});
  assert.equal(render('old convergence scoring'),'<p>Engine board</p>');
});

test('team prices only compete at identical selection and line',()=>{
  const choose=loadFunction('bestIdenticalGameQuotes',{
    rowField:(r,k)=>r[k],gameMarketSelectionText:r=>r.SELECTION,
  });
  const rows=choose([
    {MARKET_TYPE:'SPREAD',SELECTION:'A',LINE:-3,ODDS:-110},
    {MARKET_TYPE:'SPREAD',SELECTION:'A',LINE:-3,ODDS:105},
    {MARKET_TYPE:'SPREAD',SELECTION:'A',LINE:-3.5,ODDS:120},
  ]);
  assert.equal(rows.length,2);
  assert.equal(rows.find(r=>r.LINE===-3).ODDS,105);
});

test('team context discloses missing evidence and escapes team labels',()=>{
  const render=loadFunction('teamDecisionContext',{
    getTeamRanking:()=>null,rowField:(r,k)=>r[k],esc:v=>String(v).replaceAll('<','&lt;'),
  });
  const html=render('<A>','B');
  assert.match(html,/unavailable/);
  assert.match(html,/no team recommendation/);
  assert.match(html,/&lt;A>/);
  assert.doesNotMatch(html,/<A>/);
});

function loadFunction(name, dependencies = {}) {
  const start = source.indexOf(`function ${name}(`);
  assert.ok(start >= 0, `Missing function ${name}`);
  const end = source.indexOf('\nfunction ', start + 1);
  const context = vm.createContext({...dependencies});
  vm.runInContext(source.slice(start, end < 0 ? undefined : end), context);
  return context[name];
}

test('shortlist order follows estimated return even when streak scores disagree', () => {
  const compare = loadFunction('compareModelCandidates');
  const higher = {name: 'Higher EV', edge: .08, total: 20, conviction: 1};
  const streak = {name: 'Long streak', edge: .04, total: 30, conviction: 99};
  assert.deepEqual([streak, higher].sort(compare), [higher, streak]);
});

test('an old pick stays locked even if the player slate has rolled to next week', () => {
  const started = loadFunction('isPickStarted', {
    scheduleRowStartMs: () => null, rowField: (r, k) => r[k],
    entryTodayISO: () => '2026-09-28', getLockInfo: () => ({started: false}),
  });
  assert.equal(started({GAME_DATE: '2026-09-27', player: 'Test'}, false), true);
  assert.equal(started({GAME_DATE: '2026-09-29', player: 'Test'}, false), false);
});

test('adding to tray preserves the captured price and its actual sportsbook', () => {
  const row = {name: 'Test Player', metric: 'REC', dkLine: '3.5', lean: 'UNDER',
    odds: -125, edge: .04, hitRate: .58, team: 'A', opp: 'B', isP: false,
    prop: {PICK_BOOK: 'betmgm'}};
  const state = {};
  const add = loadFunction('toggleShortlistTray', {
    getTonightShortlist: () => [row], normalizePlayerName: x => x,
    normalizePropMetric: x => x, getActiveShortlistTray: () => [],
    shortlistLegKey: x => x.name, currentShortlistSlateKey: () => 'test',
    rowField: (r, k) => r[k], formatBookName: x => x,
    persistShortlistTray: () => {}, render: () => {}, st: state,
  });
  add('Test Player', 'REC', '3.5', 'UNDER');
  assert.equal(state.shortlistTray[0].book, 'betmgm');
  assert.equal(state.shortlistTray[0].odds, -125);
});

test('estimate row distinguishes observations, captured price and model assumptions', () => {
  const renderRow = loadFunction('renderShortlistEstimateRow', {
    rowField: (r, k) => r[k], optionalRowNumber: (r, k) => r[k] ?? null,
    gameStartTimeForTeams: () => '', isInShortlistTray: () => false,
    esc: x => String(x).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;'),
    renderPlayerHeadshot: () => '', playerLink: () => 'Test player',
    formatBookName: x => x, fmtOdds: x => String(x), propTypeLabel: x => x,
    getShortlistMatchupEvidence: () => 'Matchup unavailable',
    quoteAgeLabel: loadFunction('quoteAgeLabel'),
  });
  const html = renderRow({name: 'Test player', metric: 'REC', dkLine: '3.5',
    lean: 'UNDER', odds: -125, edge: .044, hitRate: .58, impliedProb: .5556,
    total: 24, team: 'A', opp: 'B', prop: {PICK_BOOK: 'betmgm', CURRENT_SEASON_GAMES: 2}}, 0);
  assert.match(html, /captured price/);
  assert.match(html, /Kickoff unavailable/);
  assert.match(html, /Price break-even/);
  assert.match(html, /2 current-season games/);
  assert.match(html, /not independent games/);
  assert.doesNotMatch(html, /VALIDATED|SMASH|elite|no-vig/);
});

test('quote age distinguishes unknown, future, fresh and stale timestamps', () => {
  const label = loadFunction('quoteAgeLabel');
  const now = Date.parse('2026-10-10T16:00:00Z');
  assert.equal(label('2026-10-10T14:00:00Z', now).stale, false);
  assert.equal(label('2026-10-10T13:59:59Z', now).stale, true);
  assert.equal(label('2026-10-10T17:00:00Z', now).stale, true);
  assert.equal(label('2026-10-10 15:00:00', now).stale, true);
  assert.equal(label('', now).label, 'Quote time unknown');
});

test('copied research list never invents a combined payout', () => {
  const copy = loadFunction('shortlistTrayCopyText', {
    propTypeLabel: x => x, fmtOdds: x => String(x),
  });
  const text = copy([{name:'Player A',metric:'REC',lean:'OVER',dkLine:3.5,odds:-110,book:'Book A'},
    {name:'Player B',metric:'REC',lean:'UNDER',dkLine:4.5,odds:-120,book:'Book B'}]);
  assert.match(text, /not a sportsbook ticket/);
  assert.match(text, /Book A/);
  assert.match(text, /Book B/);
  assert.doesNotMatch(text, /\$10|Combined [+-]?\d/);
});

test('saved selections show book and shared-risk warnings without payout math', () => {
  const renderTray = loadFunction('renderShortlistTray', {
    getActiveShortlistTray: () => [
      {name:'A',metric:'REC',lean:'OVER',dkLine:3.5,odds:-110,book:'One',team:'SEA',opp:'NE'},
      {name:'B',metric:'REC',lean:'UNDER',dkLine:4.5,odds:-120,book:'Two',team:'NE',opp:'SEA'},
    ],
    window: {}, st: {}, esc: x => String(x), icon: () => '',
    propTypeLabel: x => x, fmtOdds: x => String(x), shortlistLegKey: x => x.name,
  });
  const html = renderTray();
  assert.match(html, /Copy list/);
  assert.match(html, /share risk/);
  assert.match(html, /not one executable ticket/);
  assert.doesNotMatch(html, /\$10|Average edge|Combined odds/);
});

test('research banner follows the current weekly label', () => {
  const banner = loadFunction('renderWeekOneLaunchNote', {
    weeklyPickLabel: () => 'Week 5 Picks', esc: x => x,
  });
  assert.match(banner('picks'), /Week 5 Picks/);
  assert.doesNotMatch(banner('picks'), /Week 1/);
  assert.equal(banner('lookup'), '');
});

test('research candidates remain visible with their exclusion evidence', () => {
  const render = loadFunction('renderResearchCandidates', {
    rowField:(r,k)=>r[k], esc:x=>String(x||'').replaceAll('<','&lt;'), propTypeLabel:x=>x,
  });
  const html=render([{player:'Candidate',prop_type:'REC',lean:'OVER',line:3.5,
    RECOMMENDATION_STATUS:'RESEARCH',ROLE_REASON:'Recent role changed'},
    {player:'Playable',RECOMMENDATION_STATUS:'PLAYABLE'}]);
  assert.match(html,/1 research-only/);
  assert.match(html,/Recent role changed/);
  assert.doesNotMatch(html,/Playable/);
  const unknown=render([{player:'Unknown',RECOMMENDATION_STATUS:'RESEARCH',
    ROLE_STATUS:'STABLE',ROLE_REASON:'Stable role',INJURY_DATA_STATUS:'UNKNOWN'}]);
  assert.match(unknown,/Current-week injury data unavailable/);
  assert.doesNotMatch(unknown,/Stable role/);
});

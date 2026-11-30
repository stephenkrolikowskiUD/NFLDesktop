# NFL DFS Dashboard

## Prediction audit archives

Engine Actions runs now retain input and selection snapshots for 90 days.
See [archive contents and verification](docs/ACCURACY_ARCHIVE.md). This begins
after deployment, does not backfill history, and changes no pick rules.
Archives are separate from publication receipts and contain no credentials.

## Standardized comparison reporting

The grader writes Comparison_Performance and Comparison_Audit under the shared [cross-sport counting policy](docs/COMPARISON_POLICY.md). The dashboard performance page reads these standardized totals from Comparison_Performance: first pregame selections, original captured odds, exact Eastern game-date windows, and explicit publication evidence. Research-feed and public-board results remain labeled separately. Missing reports do not fall back to legacy totals. Push and refresh the page; if the comparison tabs are already populated, no grader or engine rerun is needed.

A personal NFL research dashboard for turning weekly NFL data, usage metrics, live odds, and projections into one mobile-first view.

This repo is the GitHub Pages frontend for the NFL system. The engine writes data to Google Sheets, and the dashboard reads the workbook through public Sheets CSV endpoints.

## Status: In Development

October 12 status: live research beta. The v7 picker adds strict injury-report
scoping and candidate-ledger preservation to role and quote-quality guards.
Predictive profitability is not established. See the dated entries in
`PLAN.md` for current behavior rather than the historical launch checklist.

- ✅ nflverse data layer with direct-parquet fallback
- ✅ Schedule, spreads, totals, moneylines, snap counts, injuries, usage shares
- ✅ Dashboard shell ported from MLBDesktop and wired for NFL views
- ✅ Player props with multi-book best-price routing
- ✅ Season-long projection model, backtested over 7 seasons
- ✅ Best Ball draft board
- ✅ 0.5 PPR / full PPR toggle
- ✅ Queue, drafted, and taken state with persistence
- ✅ Bye-week pressure, team concentration, and QB stack pressure
- ✅ Round-context helper (`best overall`, `take now`, `can wait`)
- ✅ Game Builder foundation with contest-slate filtering
- ✅ Leaders / Picks / Model Performance / Info surfaces online
- ✅ Mobile navigation pass, including Best Ball access on phone
- ✅ Age/decline and depth-chart role adjustment
- ✅ Lookup rebuilt on nflverse-native data (no external API calls)
- 🟠 Weekly picks generation + grading — code-complete (`picks.py`, `NFLGrader1.py`), including preseason team-market fallback when player props are not posted yet. The highest-risk preseason data-corruption bugs have been fixed, but the remaining gap is still a fully proven live player-prop run, a completed grader loop on real results, and one deliberate sportsbook-outage dry run before Week 1. See `PLAN.md`.
- 🟡 Best Ball board layout polish and mobile compaction
- 🟡 Projection explainer layer so disagreements are easier to trust at a glance
- 🟡 Game Builder presentation and entry ergonomics

See [PLAN.md](./PLAN.md) for current priorities and historical launch notes.

## Regression Checks

Run `python -m unittest discover -s tests -p 'test_*.py'`,
`node --check app.js`, and `node --test tests/*.cjs` before publishing changes.
The NFL Regression Tests workflow runs these on pushes and pull requests without
API keys, sportsbook calls, or Google Sheets writes. Passing tests does not
validate forecasts or confirm that the live dashboard has fresh data.

Before game day, confirm a fresh engine run, quote timestamps, the correct week
and matchups, and a clearly explained empty board if nothing qualifies. Saved
shortlist selections are a research list, not a sportsbook ticket or payout quote.

## How It Works

1. `NFLEnginev1.py` pulls nflverse data (via `nflverse_loader.py`) plus live odds, then writes tabs to the Google Sheet.
2. The dashboard (`index.html` + `styles.css` + `app.js`) reads those tabs through Sheets CSV endpoints. No build step — plain HTML/CSS/JS, deployed via GitHub Pages.
3. `app.js` is organized around named per-view renderers with a thin `render()` orchestrator, following the pattern established in MLBDesktop.

## Data Sources

- **nflverse** — schedule, player stats, snap counts, injuries, rosters, play-by-play. Public release assets, **no API key, no rate limit**.
- **FantasyPros API** (optional) — current consensus rankings for the configured scoring format. When `FP_PRO_API_KEY` is absent or the API is unavailable, the draft board falls back to nflverse's FantasyPros best-ball snapshot when that snapshot is available; otherwise it labels the board as model-only rather than pretending consensus data exists.
- **The Odds API** (`americanfootball_nfl` / `americanfootball_nfl_preseason`) — multi-book pricing, featured game markets, and player props when books have opened them.
- **Google Sheets workbook** — `1lcwCUprWZA8JWTfuI8cTGaKXZwvDmQ80E0bH3AVimkY`

Baseline spreads, totals, and moneylines come from nflverse at zero Odds API cost. Odds API credits are spent only on multi-book comparison and props.

### Why nflverse and not a sports-data API

`nfl_data_py` was deprecated and archived in September 2025. Its successor is [`nflreadpy`](https://github.com/nflverse/nflreadpy), which is what `nflverse_loader.py` wraps.

`nflverse_loader.py` exists because nflreadpy 0.1.5 **hardcodes season bounds** — `load_pbp(seasons=[2026])` raises `ValueError: Season must be between 1999 and 2025`, and will keep raising even after 2026 data is published. The repo has had no commits since 2025-11-23. Every loader therefore falls back to reading the parquet release asset directly, which has no such bound. A wrapper outage becomes a no-op instead of a Week 1 blackout.

## Sheet Tabs (written by the engine)

| Tab | Contents |
|---|---|
| `Schedule` | This season's full schedule, with `home_abbr`/`away_abbr` aliases for the dashboard |
| `Slate_Skill` / `Slate_QB` | Season-to-date per-player aggregates, by position group |
| `Skill_Game_Logs` / `QB_Game_Logs` | Per-week game logs — also the grader's box-score source |
| `Team_Rankings` | Season team aggregates for matchup context |
| `Player_Props` | Best price per player/market/line across books (UPPER_SNAKE columns; ported dashboard renderers read these directly) |
| `All_Books_Props` | Every prop quote per book, with no-vig fair probabilities and hold |
| `Game_Markets` | Flattened spreads, moneylines, and totals in plain-English rows so preseason still has a usable market board before player props open |
| `Injuries` | Report and practice status by week |
| `Projections` | Season-long projections with best-ball consensus alongside |
| `Picks_Current` | Latest weekly picks run — full overwrite each run |
| `Daily_Picks` | Append-only pick history; the grader writes results back into this same tab |
| `Pick_Performance` | Aggregated hit-rate/ROI/Wilson-lower-bound stats, rebuilt by the grader |
| `Pick_Performance_Snapshots` | Daily append-only snapshot of the `Pick_Performance` overall row |
| `Games` / `Teams` / `PlayerForm` | Kept for reference / direct inspection |

Tabs are only written when they have rows — an empty frame is skipped so a thin run can't wipe a tab that still holds usable data. `Daily_Picks` and `Pick_Performance_Snapshots` are the exceptions: they're append-only and are never cleared regardless (see "Weekly Picks & Grading" below).

## Player Props & Odds API Cost

Props come from `/v4/sports/{sport}/events/{eventId}/odds` — **one request per event**. There is no bulk props endpoint.

Cost is `markets_returned × regions`, and three details make this far cheaper than it first looks:

- **`/events` is free** (0 credits), so the engine lists events and narrows the window before spending anything.
- **You're billed for markets *returned*, not requested**, and empty responses aren't charged. Over-requesting markets on a game whose books haven't opened costs nothing.
- **`bookmakers=` replaces `regions=`** for costing — 10 books count as 1 region.

Tuning knobs:

| Env var | Default | Purpose |
|---|---|---|
| `NFL_PROPS_WINDOW_DAYS` | `8` | Only pull props for games within N days |
| `NFL_SKIP_PROPS` | unset | Set to `1` to skip props entirely |
| `NFL_ODDS_CREDIT_FLOOR` | `500` | Abort before spending below this many credits |

The engine reads `x-requests-last` after each call, so the log reports **actual** credits spent, not an estimate.

⚠️ **This API key is shared with MLBDesktop**, which runs 4×/day against the same monthly quota. Watch the floor during season overlap.

### Bookmaker key traps

- There is **no `caesars` key** — Caesars is `williamhill_us` (legacy William Hill US). Using `caesars` throws `INVALID_BOOKMAKERS`.
- **`espnbet` is in region `us2`**, not `us`. Querying `regions=us` returns four books and silently omits it — no error. Always pass `bookmakers=`, never `regions=`.
- Market keys always use `yds`, never `yards`. The "longest" markets are inconsistently ordered: `player_pass_longest_completion` but `player_rush_longest`.
- `player_pass_interceptions` is the QB throwing them; `player_defensive_interceptions` is the defender catching them.

## Season-Long Projections & Best Ball

`projections.py` produces per-player season projections for QB/RB/WR/TE, surfaced on the **Best Ball** tab.

**Method:** per-game production rates from last season → shrunk toward a prior by sample size → scaled by projected availability → ranked by **value over replacement**, with FantasyPros best-ball consensus (ECR) shown alongside.

Three design decisions worth knowing:

1. **VORP, not raw points.** Raw projected points aren't comparable across positions — you start one QB but three WRs. Ranking by raw points puts every startable QB above every skill player and makes consensus look wrong about quarterbacks when it isn't.
2. **The prior is consensus, fit per position.** Shrinking a player who missed time toward "average QB including third-stringers" buries him; consensus already knows Burrow is elite despite a short season. The curve is fit **separately per position**, because ECR is an *overall* rank — pick 56 is roughly QB6 (~300 pts) but WR30 (far fewer), and one global curve maps every mid-round QB to a skill player's total.
3. **Model and consensus are never blended into one ranking.** Both are shown with the delta explicit, because the backtest found the model's *ranking* no better than naive (see below). A disagreement is a prompt to look closer, not an edge.

**Not modeled in v1.** Two of these are visibly biting, and the Disagreement sort surfaces them cleanly:

- ~~No age/decline curve~~ — **added**, see below.
- ~~No role-change modeling~~ — **added**, see below. This turned out to be the single most valuable feature in the model.

Also absent: scheme/coaching changes, injury-return curves, explicit team pace/pass-rate context, and rookie production (nflverse carries no college data — players with no prior-season usage are imputed from consensus and flagged `no data`).

### Backtest results

`backtest.py` trains on season N and scores against N+1. Seven folds (2018→2019 … 2024→2025), evaluated on the top 150 by model rank, Underdog scoring:

| | Model | Naive carry-forward |
|---|---|---|
| Rank correlation | **0.662** | 0.616 |
| MAE (points) | **53.8** | 60.9 |
| Mean bias | −1.3 | — |

Scored on the top 200 by *prior-season* points — a **model-independent** set, so every model version is judged on identical players. Beats naive on ranking in **all 7 folds**.

Positional bias is now within ±4.2% everywhere (QB +2.8%, RB +0.8%, TE −4.2%, WR −3.7%), down from a −12.3% tight-end shortfall.

**Methodology correction worth knowing about.** Earlier versions of this table scored the top N *by model rank*, which let each model version pick its own exam — change the model and the scored population changes, so the baseline's number drifts and versions stop being comparable. Under that flawed metric an earlier build appeared to beat naive on ranking; on a fair set it was actually **losing** (0.599 vs 0.612). Use `--eval-set naive` (the default now); `--eval-set model` is retained for the different question of "how good are the players I'd actually draft."

**The depth-chart adjustment is what makes this model work.** Without it, rank correlation is 0.599 against naive's 0.612 — worse than carrying last season forward. With it, 0.656. Everything else (shrinkage, availability, consensus prior, age) is worth about as much as the single fact of whether a player is currently a starter.

Still a modest edge over a trivial baseline, so treat the board as a cross-check on consensus rather than an override.

Confirmed by backtest:

- ~~Over-projects players who changed teams by ~+20 points~~ — **fixed**, now +1. The age adjustment took it to +11 and the depth-chart adjustment closed the rest: players who switch teams often land in a different depth role, and the chart captures that directly.
- ~~Under-projects tight ends by ~12%~~ — **fixed**, now −4.2%. The cause was the *statistic*, not the tight-end cells: depth multipliers were fit as the median ratio, and outcomes are right-skewed enough that the median sits well below the ratio which balances totals (TE1 0.913 vs 0.997). Refit as `sum(actual)/sum(projected)`.
- ~~Availability over-projected by ~1.3 games~~ — **halved to +0.88**. `LEAGUE_AVG_GAMES` was assumed at 15.0; the measured population mean is 13.6. Swept to 14.0, which minimizes point bias.
- **Overall bias now −1.3 points**, down from +11.6 at the start of the session.
- Largest remaining: players who changed teams, +8.8 points.
- ~~Under-projects players who missed time by ~−17 points~~ — **fixed** by raising `AVAILABILITY_PRIOR_WEIGHT` to 10; now +1 point
- Mild overall over-projection, ~+9 points
- Availability rank correlation is only 0.17, but per-player availability still beats a flat league average on MAE (56.2 vs 59.6), so it stays

**Not confirmed:** an earlier draft of this README claimed the model ran ~11 ranks low on WRs and ~17 high on TEs. The backtest does **not** support that — all positions over-project fairly uniformly (QB +3.3%, RB +6.8%, TE +5.8%, WR +6.3%). That pattern was disagreement with the single 2026 consensus snapshot, not a model defect.

**Cannot be validated:** nflverse's `ff_rankings` ships a single scrape date, so no historical expert consensus exists and the consensus-anchored prior is untestable. `--proxy-consensus` substitutes prior-season finish, but that makes partial-season players *worse* (−24.2 vs −17.1) — someone who missed time has a poor prior-season finish, so the proxy reinforces the exact pessimism real expert rankings would correct. The proxy tests the mechanism, not the thing that makes it work.

```bash
python backtest.py --start 2018 --end 2024 --top 150
python backtest.py --start 2018 --end 2024 --top 150 --proxy-consensus
```

### Age adjustment (measured, not assumed)

Derived by regressing `log(actual / projected)` on age across the backtest folds, then refitting with each fold held out to test whether the slope survives:

| Pos | Slope/yr | Leave-one-out range | Applied? |
|---|---|---|---|
| RB | −0.046 | −0.034 … −0.056 | ✅ stable |
| WR | −0.024 | −0.017 … −0.029 | ✅ stable |
| QB | +0.007 | −0.003 … +0.020 | ❌ crosses zero |
| TE | +0.000 | −0.017 … +0.009 | ❌ crosses zero |

**QB and TE get no adjustment** — their slopes flip sign depending on which fold is held out, so applying one would fit noise. That RBs decline steeply while QBs don't is also what football knowledge predicts, which is mild independent support that the RB/WR effects are real.

Applied *relative to* a reference age (the position's mean), so a typical-aged player is unchanged and only the age differential moves. The raw fitted intercepts sat near 0.65, but that reflects the model's overall over-projection rather than aging — anchoring keeps the two corrections separate.

Validated out-of-sample (slopes fit excluding the scored fold): MAE improved in **6 of 7 folds**, mean rank correlation 0.628 → 0.640.

Unexpected side benefit: the **changed-teams bias fell from +19 to +11 points**. Many players who switch teams are older veterans, so age was the underlying confound — and correcting it fixed most of that bias without the accuracy cost that shrinking those players directly had incurred.

These are empirical constants, not laws. Refit periodically.

### Depth-chart (role) adjustment — the model's most valuable feature

Median `actual / projected` by position and depth rank, from each target season's **season-opening** depth chart:

| Rank | QB | RB | WR | TE |
|---|---|---|---|---|
| 1 (starter) | 1.046 | 0.946 | 0.963 | 0.913 |
| 2 | **0.141** | 0.787 | 0.604 | 0.544 |
| 3+ | 0.126 | 0.465 | 0.359 | 0.268 |

This addresses the model's biggest structural blind spot: projections come from last season's usage, so a player who is now a backup still carries a starter's workload forward. A backup quarterback delivers about **14%** of the naive projection.

Every cell has n ≥ 21 and a tight leave-one-out range (all spreads < 0.25), so unlike the age slopes none flip direction depending on which fold is held out.

Fitted on the **full population**, not just top-ranked projections. A top-250 cut left QB2 with n=9, falling back to a pooled 0.649 — wildly wrong for someone who doesn't take snaps. Widening to all players gave QB2 n=107.

**Snapshot timing is load-bearing.** nflverse's 2025+ depth chart feed is a continuous `dt` snapshot stream with no season or week. Reading the *newest* snapshot of a completed season leaks the future and misreads anyone benched late — it measurably degraded a fold (rank correlation 0.606 → 0.569). So `depth_ranks(snapshot=...)` takes `"earliest"` for backtesting finished seasons and `"latest"` for the upcoming one, where newest genuinely means current preseason.

Caveat: pre-2025 depth charts have no preseason rows at all (`game_type` is REG onward), so those folds fall back to week 1. A week-1 depth chart is published at the season start rather than in August — camp reporting makes most of it knowable earlier, but it isn't strictly point-in-time.

### Scoring

Defaults to **Underdog** best ball: 0.5 per reception, 0.04/passing yard, **4-point passing TDs**, −1 per interception, 6-point rushing/receiving TDs, −2 fumble lost, 2 per 2-pt conversion.

Points are computed from components rather than nflverse's `fantasy_points`, which uses generic standard scoring (6-point passing TDs, −2 interceptions) and would put projections on the wrong scale.

| `NFL_SCORING` | Per reception |
|---|---|
| `underdog` (default) | 0.5 |
| `half` | 0.5 |
| `ppr` | 1.0 |
| `standard` | 0.0 |

Replacement levels assume Underdog's 12-team lineup (1 QB / 2 RB / 3 WR / 1 TE / 1 FLEX), with flex spots apportioned to RB and WR. Override via `build_projections(replacement_ranks=...)`.

⚠️ Consensus ECR ordering is PPR-flavored, so in `standard` the point scale self-calibrates but the consensus *ordering* still reflects reception-heavy assumptions.

## Weekly Picks & Grading

`picks.py` (generation) and `NFLGrader1.py` (grading) — ported from MLBDesktop's proven pick pipeline, adapted for a weekly rather than nightly sport. **Code-complete and unit-tested against live data; never yet run end-to-end in production.** See PLAN.md for what "proven" would look like.

### Generation (`picks.py`)

Same mechanics as MLB, kept close to verbatim because they're what make the pipeline reliable rather than just plausible:

- **3-pass Gemini consensus** at temperatures 0.35/0.55/0.75, merged and deduped by (player, prop, lean); a recovery pass at 0.45 fires only if validated survivors fall short.
- **Confidence tiers are Gemini's own labeled output, only ever downgraded, never upgraded** — MLB's own audit found cross-run repetition isn't a reliable upgrade signal, so this doesn't try. Same SMASH/STRONG/LEAN numeric bars as MLB (SMASH: >65% hit rate, >10% EV, 2+ signals; STRONG: >55%/>5%).
- **Every pick is snapped to a real market line** — Gemini's stated line is never trusted; a pick not backed by a real row in the player-context table is dropped.
- **The deterministic fallback is the real guarantee of a non-empty board**, not the AI: built from real market edges alone (no Gemini call), tagged `SELECTION_METHOD=VALIDATED_MODEL` — the same value `app.js`'s `calibratedConfidenceForPick()` already special-cases as the `VALIDATED` tier, so no dashboard change was needed for it to work.

What's genuinely different from MLB, not just renamed:

- **One uniform hit-rate/EV signal, not per-stat heuristics.** MLB computes separate ad-hoc edge scores per stat type because it has no real projection model. NFL already has one (`projections.py`, backtested over 7 seasons), so the signal fed to Gemini is a single formula — recent-game hit rate against the real line, and EV% against the no-vig price — that works identically across every prop type, including binary ones.
- **Binary props (anytime-TD) need no separate path.** `odds_client.BINARY_MARKETS` already gives them an implicit 0.5 line, so scoring "did they get a TD" as 1/0 against line=0.5 reuses the exact same over/under/push logic as a numeric prop, at both generation and grading time.
- **Picks carry `player_id` (gsis_id), not just a name.** MLB only ever has a name to match on, so it detects and skips name/date collisions after the fact. NFL's pipeline is gsis_id-keyed throughout, so identity is resolved at generation time and grading matches on it directly — name matching is only a fallback for legacy rows, with the same ambiguity detection MLB uses.
- **`PICK_BOOK`/`PICK_ODDS` snap to the best price across books**, not a single reference book — `odds_client.best_price_board()` already computes this.

Runs on gamedays only, gated by `NFL_PICKS_DAYS` (default `Thursday,Sunday,Monday`; add `Saturday,Friday` later with no code change). `NFL_SKIP_PICKS=1` disables entirely. Uses the shared `GEMINI_API_KEY` secret (same value as MLBDesktop).

### Grading (`NFLGrader1.py`)

`Pick_Performance`'s schema, dimensions, time windows, and Wilson-lower-bound math are copied from MLB **exactly**, because `app.js`'s SMASH/STRONG confidence-tier calibration UI already expects this shape — no dashboard change needed once real data lands.

What's genuinely different from MLB:

- **Readiness is per-game, not per-date.** MLB skips grading anything dated today because every pick is a same-day game. NFL breaks that assumption: a Thursday pick and a Monday pick can share the same `WEEK` number while being days apart in actual kickoff. Readiness is resolved by joining each pick's team+week back to `Schedule` for a real kickoff timestamp (`GRADE_BUFFER_HOURS = 6` after kickoff), not by looking at `DATE` at all.
- **Identity matching is player_id-first**, with the same name+date/week ambiguity detection MLB uses as a fallback — a pick whose identity can't be confirmed is left ungraded rather than risk grading the wrong person.

Cron mirrors MLB's primary + morning-catchup pattern, applied per NFL gameday (Thu/Fri, Sun/Mon, Mon/Tue) rather than once daily — see `.github/workflows/nfl-grader.yml`. Add Sat/Fri pairs there once those become real gamedays.

## Setup

### Local
```bash
pip install -r requirements.txt
python3 NFLEnginev1.py
```
Prompts for the Odds API key if it isn't in the environment. For the Sheets write, set either:
- `GOOGLE_SERVICE_ACCOUNT_JSON` — the service-account JSON **content**, or
- `GOOGLE_APPLICATION_CREDENTIALS` — a **path** to the key file

If neither env var is set, local runs also check the known desktop service-account
paths used in this workspace before failing.

### GitHub Secrets (for Actions)
- `ODDS_API_KEY`
- `GEMINI_API_KEY`
- `FP_PRO_API_KEY` (optional; current consensus rankings for Best Ball)
- `OPENWEATHER_API_KEY`
- `GOOGLE_SERVICE_ACCOUNT_JSON` (full JSON content)

nflverse needs no secret.

## November 2 Eligibility Repair

Current-week injury coverage is now team-specific, not league-wide. Teams
without report rows remain unknown; this does not prove final inactive status.
Stable-role eligibility requires a positive historical median opportunity and
positive usage in two of the three recent games. These correctness gates may
reduce the board. Performance labels now say model estimate; historical model
identifiers and grades are unchanged. Probability weighting stays frozen pending
point-in-time replay. Deploy frontend and engine, then rerun the engine to apply
the new eligibility checks; no historical regrading is needed for this change.

## Known Data Gotchas

- **Sign conventions differ.** nflverse `spread_line` is *positive* when the home team is favored; book spreads are *negative*. Both describe the same line. Normalize at comparison, never assume.
- **Snap counts have no `gsis_id`** — only `pfr_player_id`. `attach_gsis_id()` routes through the players crosswalk and reports match coverage (~99.8%). Without it, players silently vanish rather than erroring.
- **`load_teams()` returns ~36 rows, not 32** — includes relocated franchises (OAK, SD, STL, LA). Don't assume a clean 32-row join.
- **Depth charts schema broke in 2025.** Pre-2025 has 15 columns keyed by season/week; 2025+ has 12 different columns keyed by a `dt` snapshot timestamp. Loading a span across that boundary silently returns a nulled union.
- **`practice_status` contains a literal whitespace value** upstream; sanitized in `load_injuries()`.
- **A missing Sheets tab returns HTTP 200 with the *first* sheet's data.** Google's gviz CSV endpoint does not 404 on an unknown `sheet=` name — it silently falls back. A misspelled or not-yet-written tab therefore renders another tab's rows as if they were real. `app.js` guards this with a per-tab `requires` fingerprint column; don't remove it. (Caught live: the Props view showed 272 rows of `Games` data.)
- **No red zone columns** in weekly stats. Either aggregate play-by-play (~20 MB/season) or use `load_ff_opportunity()` expected-points, which is more useful for projections anyway.
- **nflverse update crons are manually re-enabled each September**, so early-Week-1 data can be stale even when requests succeed. `dataset_last_updated()` checks freshness cheaply.

## Run Mode

GitHub Actions, twice daily during active slates. Retire the `schedule:` block and keep `workflow_dispatch:` when the season ends, matching the NBA/World Cup pattern.

## Important Notes

- Keep the dashboard entry point named `index.html`; GitHub Pages depends on it.
- No private API keys in this repo, in the HTML/JS, or in git history.
- Public Sheet IDs are identifiers, not secrets — but the dashboard reads the workbook through an unauthenticated endpoint, so the *entire* workbook is world-readable, not just the rendered tabs. Treat "which tabs live in this workbook" as the real access-control boundary.
- Personal research tool, not betting advice.
## Matchup start-time labels

Matchup time displays include the weekday and Eastern timezone, using existing
feed timestamps. This distinguishes games on different days without changing
sorting or model logic. Unavailable times are not invented. Push and refresh the
dashboard; no engine or grader run is required for this display update.

## NBA-aligned research layout

Research uses the NBA reference's actual content hierarchy: player identity and
research line, compact football stat strip, equal-width chart/averages columns,
H2H and Home/Away mini-bar cards below the chart, matchup context aligned across
from the splits, and captured markets below the grid. Four average cards read
Season, L10, L5, Last in one desktop row (Season becomes Loaded history when the
loaded season is mixed or unknown). Opponent/player context is collapsed below.
NFL fonts and colors remain; the chart and averages outer panels are unboxed and
panels stack on mobile. No model, engine, grader, or feed changes are required.

Range (last 5, last 10, all loaded), Opponent, and Venue affect only the chart.
Opponent/venue matching happens before the range limit. Averages, splits, and
the separate game-log table stay independent. Samples count recorded numeric
values; missing values are unavailable, not zero. Unknown venues are excluded
from Home/Away samples. All loaded history is labelled honestly, not assumed to
be the current season. The schedule strip reuses schedule kickoff and logo
helpers, showing up to 16 future games with explicit dates. Research matchup
dates remain visible even for old snapshots; started games say Locked / started,
and unresolved kickoff times say Start unconfirmed rather than Upcoming.

Run `node --check app.js`, `node --test tests/*.cjs`, and
`python -m unittest discover -s tests -p 'test_*.py'` for regressions.
For browser QA, run
`NFL_RESEARCH_PREVIEW=1 node --test tests/test_research_layout.cjs`.
This exports `/tmp/nfl-research-preview.html` from the full-app VM harness with
inline CSS, working chart filters, 12 synthetic logs, and a dated SEA/SF locked
matchup. It is explicitly test data, not a live-data validation. Browser/device
visual review remains a separate check.

### Ranking alignment (November 30)

The bets view now renders the same engine-backed shortlist as the main
shortlist, including its eligibility rules, captured prices, estimated return,
and research caveats. `getMarketEdges` also reads engine candidates instead of
reconstructing predictions from raw historical clear rates. Legacy historical
helpers remain uncalled; production engine policies and H2H are unchanged.
No additional AI or streak bonuses were added to the shortlist ordering.

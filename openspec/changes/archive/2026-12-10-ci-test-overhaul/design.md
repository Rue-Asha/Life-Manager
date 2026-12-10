## Context

Life-Manager's e2e suite: 64 files, ~485 tests, ~12.8k lines, one `webServer` on `workers: 1`, no projects (phone
coverage comes from in-file `test.use({ 375×812, isMobile, hasTouch })` in 8 files and `setViewportSize(375|390)` in ~30
tests). Every test file imports `test` from `./helpers` (a `base.extend` that waits for `html[data-hydrated]` after every
document load). Server state behind the one server: the DB `.e2e/<port>.db`, the test clock (`/__test/clock`, cleared by
`/__test/reset`), the Proton worker config (`/__test/proton`) and the fake Proton dir `.e2e/<port>-proton`, whose path
`e2e/helpers.ts` computes from `PORT` at import time and `reset()` also wipes from the test process. No test depends on
another file's seed and no file runs serial (explore, 2026-12-09). Fixed waits: 8 `waitForTimeout` (sprint-rail ×2,
row-actions, proton-nudge, overlay-scroll-hit-area, editor, dialogs, a11y-floor), 2 `networkidle` (more-hub),
3 `setTimeout` sleeps or timers (runtime ×2, overlay-motion), `performance.now` (overlay-motion). Specs: 774 `proof:` lines (447 e2e, 280 unit, 47 manual) in 17 capabilities;
`scripts/spec-tests.txt` pins 415 spec-named e2e titles by exact match (design-direction › "Spec-named tests survive the
redesign"). Two unit tests time out under load (S14).

This change rolls out the Creative-Archive pilot. Its archive (`openspec/changes/archive/2026-12-09-ci-test-overhaul/` on
Creative-Archive `origin/main`) is the reference; read files there with
`git -C /home/Rue/Repos/RA-Echosystem/Creative-Archive show origin/main:<path>`.

## Goals / Non-Goals

**Goals:** S1–S18 of scope.md for this repo: a diagnosable CI run named `checks / build-and-test`, each test once, in
parallel on its own server, without fixed waits, CSS/geometry/motion e2e cut to a layout and axe smoke, cheap behaviour
moved down a tier where it helps the 400 s target, specs that keep naming their tests, a nightly for the long matrix, the
ruleset swap at merge and a 0.11.1 release that proves the publish path.

**Non-Goals:** proposal → Non-Goals.

## Decisions

All pilot decisions apply by reference: Gate-0 decisions 1–13 and planning decisions P1–P12 of the pilot design, except
pilot decision 14 (no bump, no tag; overridden, see L9) and P10's port numbers (see L10). In particular: P3 `component`
proof tier, P4 tags as title suffixes routed by regex, P5 local `proof:full` runs everything, P6 the gate passes
`--reporter=list,html`, P7 pure worker-server helpers in `scripts/e2e-server.ts`, P8 guards read the real suite, P9 axe
exclusions instead of app fixes, P11 the `workers: 2` CI fallback, P12 the spike fallback (`svelte/server` rendering).

Life-Manager planning decisions:

- **L1 One contract unit owns all of `e2e/` in wave 1.** Tags (S7), the fixture import swap (S4) and the waits (S6) all
  edit every e2e file, and each guard has to land with the migration it guards (flow learning). The pilot ran tags and
  the fixture in two sequential units; here U1 does both, so wave 2 can start on a suite that is already parallel,
  tagged and wait-free. U2 (workflows, release doc) and U3 (component spike, coverage tooling, S14) run beside it on
  disjoint files.
- **L2 One owner per delta file and per spec-tests list, per wave (pilot P2).** The planner writes the `ci-pipeline`,
  `app-runtime`, `release-artifact` and the first `design-direction` deltas now. Every other capability has one owner
  (table "Proof lines" below). A test belongs to the unit that owns its scenario's capability, wherever the file sits:
  in wave 2, U4–U6 leave tests of `motion`, `design-direction` and `navigation` scenarios in place (even inside their own
  files) and list them in their ledger; U7 trims, cuts or rescues them in wave 3, when it may edit any e2e file. A test
  without a scenario belongs to the owner of its file.
- **L3 The spec-named guard follows the tiers (approved at Gate 1).** U1 splits `scripts/spec-tests.txt` into
  `scripts/spec-tests/<capability>.txt` (each title under the capability whose spec names it) and changes
  `scripts/spec-tests.test.ts` to look titles up in `e2e/`, `src/**/*.test.ts` and `scripts/*.test.ts` with the tags
  `@phone|@both|@smoke|@nightly` stripped. A moved test that keeps its "Scenario: <title>" needs no list edit; a
  retired or renamed one is edited by the list's owner in the same commit.
- **L4 Phone posture is a viewport below `POSTURE_SWITCH` (768).** Tagging rules for U1: a file- or describe-level
  `test.use` with a phone viewport or `isMobile`/`hasTouch` → `@phone` on its tests and the `test.use` goes (the `phone`
  project gives 390×844 touch); a test that sets one phone viewport → `@phone`, the `setViewportSize` goes; a test that
  loops over a phone and a desktop width to prove both postures → `@both`, the loop goes; a test that sets a desktop
  width other than 1280×800 (768, 1100, 1440, 1600) keeps it and stays desktop; a loop over four or more sizes stays a
  loop, tagged `@nightly`, on desktop. A request-only test stays untagged. If a test only passes at 375 and not at 390,
  that is a finding for the report, not a reason to keep 375.
- **L5 Pages start calm.** The fixture's `page` calls `calm(page)` (`emulateMedia({ reducedMotion: 'reduce' })`; the
  app honours it in `src/lib/motion.ts` and the fingerprint CSS), so transitions can't make a test flaky. A test that
  exercises motion turns it back on with `page.emulateMedia({ reducedMotion: 'no-preference' })`.
- **L6 Worker state follows the worker's port.** `fake()` and every fake-Proton helper derive the dir from
  `test.info().workerIndex` (`.e2e/<PORT+workerIndex>-proton`); the `FAKE_PROTON_DIR` constant goes. The clock and the
  Proton worker config are per server process already. `runtime.test.ts` starts its own servers on the worker's port
  `+ 1000` (today `PORT + 1000`), so two workers never share one.
- **L7 One matrix stays, as `@nightly`.** a11y-floor keeps "No horizontal page scroll from 320 to 1920" (as in the pilot)
  and "Reduced motion removes movement"; its target-size and focus-geometry tests and every other size matrix or
  screenshot walk are cut (U7). `responsive.test.ts`'s ≥4-width loop is tagged `@nightly` by U1 and deleted by U7.
- **L8 S11 moves are bounded.** Each area unit moves only the candidates its task names (and duplicates it finds), as
  its last task, after cuts and trims. If a unit runs long, the moves left over are recorded in its ledger as split-off
  and the unit finishes; S18 is expected from S2/S4/S7/S10 alone (cuts remove the slowest files: a11y-floor's 120–360 s
  tests, responsive, motion). The orchestrator may split a unit's move task off to a fixer.
- **L9 Release 0.11.1.** `release: tag` overrides pilot decision 14: patch bump in the last unit,
  `scripts/version.test.ts` retitled to 0.11.1 (flow's release rule keeps the version test; it is not throw-away here),
  `release-artifact` delta replaces "Version 0.11.0". `release.yml` stays untouched: `check-tag` finds the push run with
  `--workflow ci.yml`, not by check name (S1 edge answered).
- **L10 Ports.** CI pins `PORT=4500` (workers 4500–4502, runtime servers 5500–5502). Local unit n runs e2e with
  `PORT=5000+10·n` (U1 5010, U3 5030, U4 5040, U5 5050, U6 5060, U7 5070, U8 5080); the orchestrator uses 5000. Every
  local `proof:full` or `coverage:e2e` runs under `flock ~/.cache/flow/proof-full.lock`.
- **L11 overlay-motion goes in U1.** It is the only file with wall-clock timing (`performance.now`), so the timing guard
  can't land green with it; its only behaviour (status menu and todo editor open, Escape closes) is already proven by
  `row-actions` and `editor`. Its two `motion` scenarios go into `ledger/U1.md` for U7.
- **L12 Docs split.** U1 writes the `AGENTS.md` e2e paragraph (it knows the fixture), U2 writes `docs/release.md`, U8 adds
  the tiers, component and coverage lines to `AGENTS.md` and the coverage commands and release-doc link to `README.md`.
- **L13 Gate 1: no `setTimeout` sleeps in e2e** (all four repos, from Cooking-Hub A1). The wait guard of U1 also bans
  `setTimeout(` outside `test.setTimeout(`; U1 replaces the two sites in `runtime.test.ts`, and the third goes with
  `overlay-motion` (L11). `scripts/e2e-server.ts`'s own polling is under `scripts/`, not `e2e/`.

## Contracts

- **Tags** (U1 sets them; later units keep them on tests they touch): `@phone`, `@both`, `@smoke`, `@nightly` as title
  suffixes (`test('Scenario: X @phone', …)`, or on a `test.describe` title for a whole block). Routing: `desktop`
  (1280×800) `grepInvert: /@phone\b/`; `phone` (390×844, `hasTouch`, `isMobile`) `grep: /@phone\b|@both\b/`. Proof lines
  and `scripts/spec-tests/*.txt` name tests without tags.
- **Worker fixture** (U1): `e2e/fixtures.ts` exports `test` and `expect`. `test` has the auto worker fixture
  `server: { port: number; db: string; protonDir: string }` (60 s timeout), overrides `baseURL` to
  `http://localhost:<port>`, keeps `extraHTTPHeaders: { 'x-forwarded-proto': 'http' }` from the config, moves the
  hydration wait (`html[data-hydrated]` after `goto`/`reload`/`goBack`/`goForward`) from `helpers.ts`, calls `calm(page)`
  in its `page` fixture, and with `E2E_COVERAGE=<dir>` records `page.coverage` JS coverage per test into
  `<dir>/<testId>-<project>.json` (pilot contract). `e2e/helpers.ts` no longer exports `test`; it keeps `reset`, `seed`,
  `setClock`, `protonOn`, `protonPass`, `protonStatus`, `fake()` (worker's dir, L6), the locators, and gains `calm(page)`
  and `stays(check: () => Promise<unknown>, windowMs)` (passes only if `check` keeps passing for the whole window, polled).
- **Server helpers** (U1): `scripts/e2e-server.ts` exports `workerPort(base, workerIndex)`, `workerDb(dir, port)`,
  `workerProtonDir(dir, port)`, `removeStale(db, protonDir)` (db, `-wal`, `-shm` removed; proton dir emptied),
  `assertPortFree(port)`, `serverEnv(port, db, protonDir)` (`PORT`, `PROTOCOL_HEADER=x-forwarded-proto`,
  `DATABASE_PATH`, `LM_TEST=1`, `FAKE_PROTON_DIR`), `waitForHealthy(url, opts)` and `startServer(port, env, appDir?)`,
  as in the pilot file.
- **Spec-named lists** (U1): `scripts/spec-tests/<capability>.txt`, one title per line, no tags; owner per capability as
  in "Proof lines" below.
- **Component tests** (U3 creates, U4–U7 use read-only): files `src/**/*.component.test.ts` next to the component,
  Vitest project `component`, the `unit` project excludes that pattern; render helper and `$app/*` mocks in
  `src/lib/testing/component.ts` (pilot contract: `render`, `navigation`, `forms`, `appPage`). A unit needing another
  mock adds it with `vi.mock` in its own test file, never in the shared helper. A component test never opens the app DB;
  data comes in as props (a component that loads an image gets a stubbed `src`). One test file per component, owned by
  the unit whose e2e file is about it; another unit writes `<Component>.<topic>.component.test.ts`.
- **Coverage commands** (U3; used by U4–U7): `npm run coverage -- <vitest filters>` →
  `coverage/coverage-final.json`; `npm run coverage:e2e -- <e2e files>` builds the sourcemapped measurement build outside
  `build/` (`COVERAGE_BUILD=1`), serves it through `E2E_APP_DIR`, sets `E2E_COVERAGE` and writes
  `coverage-e2e/coverage-final.json` mapped to repo-relative `src/` paths; `node scripts/coverage-diff.mjs <e2e.json>
  <unit.json>` prints every `src/` line covered by the first and not the second, exit 1 if any. Baselines are kept
  outside the repo (`~/.cache/flow/Life-Manager/coverage/U<n>/`).
- **Ledger** (every unit that changes a scenario's evidence): `openspec/changes/ci-test-overhaul/ledger/U<n>.md` with
  `| capability | requirement | scenario | old proof | new proof or "removed: <reason>" | test (file › name) |`, a
  `## Handover` list of tests it left in place for another owner (L2), and for U4–U7 a `## Coverage` table
  `| replaced or trimmed e2e file | e2e lines covered | lost after replacement | verdict |` (server-tier moves: the
  scenario mapping instead, pilot R5).
- **Group deltas** (U4–U7): MODIFIED copies the whole requirement from `openspec/specs/<cap>/spec.md`, changes only proof
  lines, drops geometry-only scenarios (reason in the ledger), rewrites a THEN that mixes behaviour and geometry to the
  behaviour (the sideways-scroll part goes to "Core pages do not scroll sideways"), and keeps every other line; a
  requirement left with no scenario goes under REMOVED with Reason and Migration. `openspec validate ci-test-overhaul
  --strict` after every delta edit.
- **App code**: none. A behavioural test that proves the app broken is committed red first (its run in the report),
  then the smallest app fix (S14 edge); anything bigger stops the unit and is reported.

## Test disposition

Owner per wave (L2). "trim" = geometry/CSS/screenshot lines or tests removed, behaviour kept. "→" = where rescued
behaviour goes. U1 touches every file for imports, tags and waits only (plus deleting overlay-motion).

| e2e file(s) | owner | end state |
|---|---|---|
| `overlay-motion` | U1 | deleted (L11); open/Escape → `row-actions`, `editor` (already there) |
| `sprint-views`, `sprint-rail`, `sprint-menus`, `sprint-states`, `sprint-hero` | U4 | trim: board column widths, busy-day growth, week wrap 1024–1279 (→ Manage visible stays as behaviour), today token colour, rail at 1280 geometry, dot/tile colours; move-animation and reduced-motion tests are `motion` → U7 |
| `planning`, `plan-actions`, `plan-ahead`, `plan-states`, `review`, `review-states` | U4 | trim: plan-states "Draft and backlog side by side", start-error bbox, 80-todo overflow (→ layout smoke); review-states 44 px and close-bar bbox; moves: `plan-actions` → unit on the action, empty-draft/phase prompts → component |
| `today`, `today-states`, `today-undo`, `row-actions`, `touch-ritual` | U4 | trim: "Every phase on the fingerprint", "Long titles inside rows", line-through colour; "settles in" (`motion`) and "Toast does not cover the pill bar" (`design-direction`) → U7; `row-actions` 5.5 s wait → `page.clock` or `expect.poll` (U1); moves: today load/phase/overdue → unit (~8), duplicate "overdue listed once" merged |
| `aspects`, `aspects-states`, `aspect-page`, `aspect-order`, `welcome` | U5 | trim: "Single aspect is one row", colour `expectStyle`/`tokenColor`, list bboxes, picker 44 px, Details-card bboxes (Details hidden at 375, shown at 768 stays); `aspect-order` merged into the aspects reorder test; "Stored aspect colours render" (`design-direction`) → U7; moves: delete-dialog copy, picker radio count → component |
| `backlog`, `backlog-states`, `recurring`, `recurring-classes`, `recurring-states` | U5 | trim: Planned-section bbox (order via `todoTitles`), many-aspects overflow (→ layout smoke), "Rules in two columns", long-checklist geometry; duplicate "Class field only Uni" merged; moves: rule form validation → component |
| `todos`, `todo-classes`, `todo-planning`, `todo-projects`, `editor`, `dialogs` | U5 | trim: badge-wrap tests, planned-labels sideways, board label clip, "Long title and notes wrap" (→ its round-trip into "Editor shows every field"); "Dialogs are bottom sheets…" (`design-direction`) and the trap test stay for U7; moves: archived-class POSTs → unit, From/To/length chips → component |
| `uni`, `uni-states`, `uni-journey`, `uni-sprint-todos`, `class-detail` | U6 | trim: one-row/card-fill/beside-main layouts, type-tag letters/glyph/fill and AA contrast, overdue colour, notes and Details bboxes (the `abbr title` check → kept test or component); `uni-states` duplicates of `uni`/`class-detail` merged |
| `projects`, `project-detail`, `project-journey`, `projects-states` | U6 | trim: one-row, IT panel beside, hyphenation leak, line-clamp, Details/disclosure bboxes and overflow; `projects-states` duplicates merged |
| `calendar`, `calendar-states` | U6 | trim: radius, line-through, token colour, cell bboxes, overflow, 44 px, height compares ("More below" stays) |
| `proton-nav`, `proton-nudge`, `proton-page`, `proton-sync`, `sync-banner`, `sync-marker`, `sync-states` | U6 | trim: "Sync page fits a phone" (screenshots), sync-states overflow; `proton-nudge` 1 s wait → `stays` (U1); moves: copy button → component, op-sequence asserts → unit |
| `a11y-floor` | U7 | keep "No horizontal page scroll from 320 to 1920" `@nightly` and "Reduced motion removes movement"; cut target sizes and focus geometry (tab reachability → axe) |
| `motion` | U7 | deleted; disclosure end state (`aria-expanded`, `#uni-arch-panel` inert, "Old thing" after "Implemented (1)") → `projects`/`uni` tests or component |
| `overlay-scroll-hit-area` | U7 | deleted; group toggle's lower edge toggles `aria-expanded` without opening the editor → `backlog`; scroll position kept on overlay open/close and bar focus → kept tests (behaviour) |
| `responsive` | U7 | deleted (screenshots, widths → layout smoke and the nightly matrix); "Close review → /sprint/plan" → a `review` test |
| `chrome-text` | U7 | deleted (computed cursor/user-select); editor opens, "Edit notes" toggles, "Done (1)"/"Archived (1)" expand → `projects`/`uni` tests |
| `pill-bar`, `top-bar`, `more-hub`, `navigation`, `quick-add`, `journey`, `icons`, `error-pages`, `contract-copy`, `smoke`, `runtime` | U7 | trim: pill bar fits 320, content under bar, top bar fits 768 (99+ text → "Counts of 100 or more read 99+"), more-hub bboxes, journey's ~12 screenshots; `error-pages` test 1 duplicate merged; `contract-copy` string half → unit |
| new `layout-smoke` | U7 | "Core pages do not scroll sideways" `@both`, "Core pages have no serious accessibility violations" |
| new `harness` | U1 | "Each worker gets its own server and database", "App is hydrated before tests interact", "Nothing-happens checks watch an explicit window" |

Files gone: 6. Deleted: `overlay-motion`, `motion`, `overlay-scroll-hit-area`, `responsive`, `chrome-text`;
`aspect-order` merged into `aspects`. `a11y-floor` stays, trimmed. About 57 tests are cut; the explore list is a
candidate list, and the owner checks each test against the S10 rule before cutting it.

## Proof lines (S13)

Every `proof:` line in `openspec/specs` (774) is assigned by capability. The owner keeps or migrates each line of its
capability (a unit-tier line whose test is unchanged is kept as is) and owns `scripts/spec-tests/<capability>.txt`.

| capability | e2e / unit / manual | owner |
|---|---|---|
| `ci-pipeline` | 0 / 0 / 17 → delta written at planning | tests: U2 |
| `release-artifact` | 1 / 1 / 11 → delta written at planning | version: U8 |
| `app-runtime` | 7 / 5 / 2 → delta written at planning | harness tests: U1; S14 and spike fallback: U3 |
| `sprint-views`, `sprint-lifecycle`, `today` | 67/4/0, 28/35/0, 28/5/0 | U4 |
| `aspects`, `backlog`, `recurring`, `todos` | 37/12/0, 12/5/0, 11/16/0, 46/26/0 | U5 |
| `uni-hub`, `it-projects`, `calendar`, `proton-sync` | 64/26/0, 40/14/0, 23/12/1, 20/109/1 | U6 |
| `navigation`, `motion`, `design-direction` (extends the planning delta) | 34/1/1, 10/0/2, 19/9/15 | U7 |

## Risks / Trade-offs

- [R1 shared homelab host; 3 workers × server + Chromium] → P11 fallback (`workers: 2`) by a fixer at ship; S18 measured
  per repo, not while all four repos' PRs run.
- [U1 is the heaviest unit: every e2e file, the fixture, waits, tags, guards, the parallel check] → it is mechanical; if it
  runs long the orchestrator splits the waits task (1.4) off to a fixer on U1's branch.
- [Parallelism exposes hidden coupling] → U1 runs the whole suite at `--workers=3 --repeat-each=3` and the seven
  no-`beforeEach`-reset files alone; traces from S2 diagnose failures.
- [Phone tests move from 375×812 to 390×844] → a test that breaks only on the width is reported (L4), not pinned.
- [vitest-browser-svelte / @vitest/browser-playwright against vitest ^5.1.0] → wave-1 spike (U3), fallback P12.
- [Cross-capability tests inside area files] → L2: left in place in wave 2, handled by U7 in wave 3.
- [S16 is live] → exact JSON below, GET before and after, only with Rue's go and a green new check.
- [Client coverage can't see server loads] → server-tier moves judged by scenario mapping (pilot R5).

## Migration Plan

Ship policy `merge`, `release: tag`, track live (S16 only). The PR carries code, archive and spec sync. Rollback: revert
the merge commit and PUT the before-JSON of the ruleset back.

## Post-merge checklist

Not build units; the verifier copies this list into `verification.md`, and `docs/release.md` holds the same steps as
the runbook. Each ⚠ step leaves the machine and runs only with Rue's go (Gate 2 covers the merge and the one tag).

1. ⚠ **S16 ruleset swap, right before the merge.** Precondition: the PR shows `checks / build-and-test` green. Needs `gh`
   logged in as Rue with the classic `repo` scope (present today; a fine-grained token needs "Administration: write").
   GET before (expect `ci / ci`):

       gh api repos/Rue-Asha/Life-Manager/rulesets/24460686 --jq '.rules[] | select(.type=="required_status_checks") | .parameters.required_status_checks'

   Write `ruleset-after.json` outside the repo (scratchpad), then PUT:

   ```json
   {
     "name": "main",
     "target": "branch",
     "enforcement": "active",
     "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
     "bypass_actors": [],
     "rules": [
       { "type": "deletion" },
       { "type": "non_fast_forward" },
       {
         "type": "required_status_checks",
         "parameters": {
           "strict_required_status_checks_policy": true,
           "do_not_enforce_on_create": false,
           "required_status_checks": [
             { "context": "checks / build-and-test", "integration_id": 15368 },
             { "context": "security-baseline / workflow-lint", "integration_id": 15368 },
             { "context": "security-baseline / secret-scan", "integration_id": 15368 },
             { "context": "security-baseline / dependency-review", "integration_id": 15368 }
           ]
         }
       }
     ]
   }
   ```

       gh api -X PUT repos/Rue-Asha/Life-Manager/rulesets/24460686 --input ruleset-after.json

   GET after (same command as before) must list the four contexts above and no `ci / ci`; both GETs go into
   `verification.md`. If the PUT fails or the GET disagrees: do not merge; restore with the same PUT using
   `ruleset-before.json` (identical, with `"context": "ci / ci"` in place of `checks / build-and-test`).
2. ⚠ Merge (`gh pr merge <n> --merge`, no `--delete-branch`); wait for the `ci` push run on the merge commit
   (`ubuntu-24.04`, job `build-and-test`) to finish green.
3. ⚠ **S17** `git fetch && git tag -a v0.11.1 <merge-sha> -m "v0.11.1" && git push origin v0.11.1` (orchestrator or Rue;
   the auto-mode classifier refuses a subagent's tag push), then `gh run list --workflow release.yml --branch v0.11.1` and
   `gh run watch <id> --exit-status`: `check-tag`, `publish`, `bump` green, release holds `life-manager-0.11.1.tgz` and
   `.sha256`. If `check-tag` does not find the push run, that is a fixer finding (S1 edge), not a retag.
4. ⚠ **S9** `gh workflow run nightly.yml --ref main`, then watch it green; its list output shows the `@nightly` tests
   passed ("Nightly ran green once").
5. **S18** (read-only, later): after 5 PR runs on homelab that did not overlap with the other repos' PRs, read the e2e step
   durations with `gh run view <id> --json jobs` and report median (≤ 400 s) and run p90 (≤ 20 min). Above target: next
   lever is the split-off S11 moves, then P11 (`workers: 2`).
6. Re-run or rebase PR #59 and the open dependabot PRs so they report `checks / build-and-test` (not part of this change).

## Open Questions

None blocking.

## S11 spike result

Lockstep resolves; no fallback (P12 not used). Installed with vitest 5.1.0 (package.json `^5.1.0`):
`@vitest/browser-playwright` 5.1.0 (peer-pins vitest exactly), `@vitest/coverage-v8` 5.1.0, `vitest-browser-svelte` 3.1.0.
`npm ls vitest` shows one deduped vitest@5.1.0 under all three. `vite.config.ts` has `test.projects` `unit` (`src/**/*.test.ts`,
`scripts/**/*.test.ts`, minus `src/**/*.component.test.ts`) and `component` (that pattern, Chromium headless via
`playwright()`, `setupFiles: ['src/lib/testing/component.ts']`), as in the pilot; the `$lib` alias carries over to both.
Run time: `component` project alone 1.1 s wall (3 tests, 290/80/251 ms); `npm run test:unit` 7-10 s for all 37 files.
All three probe scenarios pass: Chromium user agent, `$app/*` mocks, `transition:fade` outro ends. Because
`@vitest/browser-playwright` needs a Chromium build that matches the installed Playwright, the CI runner uses the same
browser install step as e2e. Moves of units 4-7 stay as planned.

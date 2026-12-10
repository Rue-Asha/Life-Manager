verified-at: d6cda95

# Verification

## Layer 1: `PORT=5310 VITEST_MAX_WORKERS=4 npm run proof:full`

Exit 0. Unit and component projects: 56 files, 452 tests passed. Playwright: 432 passed (3.1m), 373 desktop and 59 phone runs. The one `@nightly` test ran (desktop): `e2e/a11y-floor.test.ts` "Scenario: No horizontal page scroll from 320 to 1920 @nightly". No flaky or retried test.

```
✓  429 [desktop] › e2e/uni.test.ts:473:1 › Scenario: Deleting a semester asks for confirmation naming counts (805ms)
  ✓  430 [desktop] › e2e/uni.test.ts:505:1 › Scenario: Deleting an empty semester uses a plain confirm (520ms)
  ✓  431 [desktop] › e2e/uni.test.ts:521:1 › Scenario: Grades are shown on the overview (223ms)
  ✓  432 [desktop] › e2e/uni.test.ts:543:1 › Scenario: No grades shows a dash (206ms)

  432 passed (3.5m)
```

## Layer 2: spec coverage

378 scenarios in 17 delta specs. Passed 342 (unit 114, component 12, e2e 216), gap 0, manual 36. The round 1 gap ("Coverage baselines are path-independent") is closed: `scripts/coverage.test.ts` "Scenario: Coverage baselines are path-independent" is listed passed.
Several proof lines name the test in backticks or quotes instead of `Scenario: <title>` (Regression tests, shared smoke tests); each of those names was looked up in the proof output and is listed passed.

No gaps.

Passing rows per capability (all listed passed in the Layer 1 output):

| Capability | passed | gap | manual |
|---|---|---|---|
| app-runtime | 37 | 0 | 12 |
| aspects | 27 | 0 | 0 |
| backlog | 6 | 0 | 0 |
| calendar | 26 | 0 | 1 |
| ci-pipeline | 13 | 0 | 18 |
| design-direction | 16 | 0 | 1 |
| it-projects | 20 | 0 | 0 |
| motion | 6 | 0 | 2 |
| navigation | 14 | 0 | 1 |
| proton-sync (fake server) | 25 | 0 | 0 |
| recurring | 3 | 0 | 0 |
| release-artifact | 1 | 0 | 1 |
| sprint-lifecycle | 12 | 0 | 0 |
| sprint-views | 35 | 0 | 0 |
| today | 26 | 0 | 0 |
| todos | 37 | 0 | 0 |
| uni-hub | 38 | 0 | 0 |

Manual rows:

| Scenario | proof | Evidence |
|---|---|---|
| app-runtime: Dev server serves the app | manual | starting the dev server is the Gate 2 `run` step itself |
| app-runtime: Slow unit tests carry their own timeout | manual | load-dependent timing; the timeouts are read in source and both tests are listed passed in the Gate 2 proof:full output |
| app-runtime: Tests without a reset are safe side by side | manual | one-off suite property: the run is recorded in the contract unit's report and read at Gate 2 |
| app-runtime: Tests that relied on another file's seed seed for themselves | manual | one-off suite property: the per-file runs are recorded in the contract unit's report and read at Gate 2 |
| app-runtime: The component project stays under a minute | manual | timing; read from the proof output at Gate 2 |
| app-runtime: A replaced e2e file is deleted only after its replacement covers it | manual | cross-file evidence; Verify's scenario table and `coverage.md`, read at Gate 2 |
| app-runtime: Journeys stay end to end | manual | suite structure; read from the proof:full list output at Gate 2 |
| app-runtime: Every scenario of the change names a passing test | manual | Verify's Layer 2 table in `verification.md` |
| app-runtime: Unit and component coverage per file | manual | measurement tool; run once at Gate 2 |
| app-runtime: E2E client coverage comes from a sourcemapped measurement build | manual | needs a full build and e2e run; its output is in `coverage.md` |
| app-runtime: Harness declares the e2e paragraph | manual | documentation; checked by reading the file at Gate 2 |
| app-runtime: README documents the coverage commands | manual | documentation; checked by reading the file at Gate 2 |
| calendar: Calendar looks right on phone and desktop | manual | visual judgement on real hardware |
| ci-pipeline: A clean PR | manual | runs on GitHub Actions; the change's own PR checks are the evidence |
| ci-pipeline: Lockfile out of sync | manual | runs on GitHub Actions; proven once by mutation |
| ci-pipeline: Gate builds once | manual | CI log of the change's PR run; `actionlint` on `gate.yml` plus reading the step order for the static part |
| ci-pipeline: Unit tests run after package | manual | static structure of `gate.yml`; `actionlint` clean and step order read |
| ci-pipeline: A red CI run has a downloadable trace | manual | runs on GitHub; read from the first red run after the change, otherwise from the workflow at Gate 2 |
| ci-pipeline: Dependabot PRs re-run on the new check | manual | runs on GitHub after the merge; read from the next dependabot PR |
| ci-pipeline: PR e2e step is under 400 seconds | manual | post-merge measurement over 5 PRs; read-only `gh run view` timings |
| ci-pipeline: Merge with a red check | manual | a GitHub setting |
| ci-pipeline: Ruleset requires the new check | manual | live GitHub setting; GET before and after the swap in verification.md |
| ci-pipeline: No swap before the new check is green | manual | ship-time precondition in docs/release.md; the GET before the swap is recorded |
| ci-pipeline: A failed swap merges nothing | manual | ship-time runbook in docs/release.md |
| ci-pipeline: Superseded PR run is cancelled | manual | runs on GitHub; proven by pushing twice to the change's own PR |
| ci-pipeline: Two PRs do not cancel each other | manual | the concurrency group differs per PR number; read in `ci.yml`, `actionlint` clean |
| ci-pipeline: Push runs on main are not cancelled | manual | the group key is `github.sha` and `cancel-in-progress` is false for push; read in `ci.yml` |
| ci-pipeline: Push to main runs on a GitHub-hosted runner | manual | runs on GitHub after merge; the run's job page shows the runner |
| ci-pipeline: PR runs stay on the homelab runner | manual | runs on GitHub; the change's own PR run shows the runner |
| ci-pipeline: Nightly ran green once | manual | runs on GitHub; `gh workflow run nightly.yml --ref main` after the merge, result in the Actions tab |
| ci-pipeline: Runbook lists the post-merge steps | manual | documentation; checked by reading the file at Gate 2 |
| design-direction: WCAG 2.2 AA review passes | manual | review recorded in verification.md |
| motion: Moves look like they travel | manual | motion quality is a visual judgement, made by Rue at Gate 2 |
| motion: Press feedback feels native on the phone | manual | `:active` timing and feel need real hardware |
| navigation: Pill bar respects the safe area | manual | safe-area insets only exist on real hardware |
| release-artifact: Release v0.11.1 published | manual | runs on GitHub after the ship-time tag push; the release run is watched to green |

## Manual checklist (Gate 2)

- `npm run run` (or the Harness `run:` command): dev server starts and serves the app.
- Read the CI/GitHub-bound rows above after the PR exists: checks / build-and-test green, one `vite build` in the gate log, artifact downloadable, concurrency, runners, ruleset GET before and after, Dependabot, nightly run, release v0.11.1.
- Read `gate.yml` and `ci.yml` for step order, concurrency group and runner choice; `actionlint` clean.
- Look at calendar on phone and desktop, motion (travel, press feedback) and the pill-bar safe area on real hardware.
- Read the WCAG 2.2 AA review, `docs/release.md` runbook, README coverage commands and the Harness e2e paragraph.
- Read `coverage.md` for the per-file replaced-e2e table.

## Diffstat vs origin/main

```
 src/routes/(app)/todos/plan-actions.server.test.ts |   62 +
 src/routes/(app)/uni/classes/[id]/+page.svelte     |    2 +
 vite.config.ts                                     |   49 +-
 169 files changed, 10764 insertions(+), 5406 deletions(-)
```

Round 3 (closing): after the last fix commit d6cda95 the full `PORT=5310 VITEST_MAX_WORKERS=4 npm run proof:full` ran again on that tip: exit 0, 56 files / 453 unit and component tests passed, 432 e2e passed (3.0 min), no flakes. Layer 2 is unchanged from round 2 (378 scenarios, 0 gaps, 36 manual; one more unit test, "Coverage diff ignores dependency files", carries no `Scenario:` title).

## Review

Fresh-context review, two rounds. One real bug in round 1, none in round 2.

Round 1 (diff origin/main...flow/ci-test-overhaul) plus the verifier gap, fixed in 12 commits (5b99cae to bb745b2):
- scripts/coverage-diff.mjs made paths relative to cwd and then kept only `src/`, so a baseline recorded in another worktree was skipped completely and the script printed "no lost lines" (false green). It now maps paths under cwd to their relative form and cuts any other absolute path at its last `/src/`; skips node_modules. New scenario "Coverage baselines are path-independent" with two roots, red first (this was also the verifier's only gap). Notes-Archive, Rues-Arcade and Rues-Cooking-Hub do not have the bug.
- The new 320 px past-viewport scan in the nightly test found a real app overflow: the todo list on the class page reached 330 px. Fixed with two CSS lines in src/routes/(app)/uni/classes/[id]/+page.svelte.
- Weakened or weak tests strengthened, each red-proven: add-to-sprint settles in the sprint list and leaves the rail, reduced-motion group expand checks the transition properties, sync overflow tests with an unbroken 300-character error, axe exclusions match the failing node's own HTML, exact `src/lib/a.ts:2`, line-anchored spec-test titles, job-level PORT guard, CLI flag/value pairs, exactly-one-h2 first-run prompt, both seeded tags checked.
- 29 in-spec `**Reason**` blocks, reworded requirements and WHENs, orphan cron test folded into the nightly scenario, ports wording (replaced workers take 4503 and up), 22 titles added to the spec-tests lists.

Round 2 (scoped to the fix commits), no weakened tests, fixed in d6cda95: 375 px viewport in the sync overflow test, release docs runtime ports, stray-todo check in each sprint phase, node_modules skip test, `all` in the reduced-motion transition regex (reasoned, not red-proven), coverage.md notes.

Open at Gate 2: the class-page CSS change is app code inside a CI-only change (two lines, covered only by the @nightly 320 px scan; the PR-tier layout smoke runs at 390 and 1280 px); 36 manual rows; accepted gaps listed in coverage.md (focus-ring clause, pill bar 44 px, centred dialog from 768 px, toast above the pill bar, two-column rules, board/week widths, calendar cell height and marks, plan side-by-side, the 220 ms group grow, sprint load hiding todos); axe exclusions on `.row` titled buttons and links; three view-transition tests kept in navigation.test.ts; "Chrome text must not select" removed; S10 candidates; release 0.11.1.

# Scope: ci-test-overhaul (rollout)

Triage: feature — rollout of the Creative-Archive pilot (PR #17) to Life-Manager, Notes-Archive, Rues-Arcade and Rues-Cooking-Hub. Each repo has its own openspec change `ci-test-overhaul` with this same scope.md; every S-item applies to all four repos unless it says otherwise. Appetite: 1–2 weeks in total, with the four repo groups running in parallel.

**Pilot reference** (read it, reuse it, don't re-decide it): Creative-Archive `origin/main` (22beba3), `openspec/changes/archive/2026-12-09-ci-test-overhaul/` (proposal, design, specs, tasks, verification, scope). Read it with `git -C /home/Rue/Repos/RA-Echosystem/Creative-Archive show origin/main:<path>`. The follow-up fixes merged after the pilot are in PR #19 (merge 22beba3): `test.slow()` on the 17 MiB uploads, the 60 s component timeout, the CI `PORT` pin, `expect.poll` in a11y-floor, and the nightly report upload. They count as part of the pilot.

## Problem
The e2e suites in the four repos are agent-written from openspec scenarios and were never reviewed. They dominate CI. The PR e2e step medians on the homelab runner are:

| Repo | PR e2e step median | Push on ubuntu-24.04 |
|---|---|---|
| Cooking-Hub | ~2250 s | ~1184 s |
| Arcade | ~1610 s | ~1055 s |
| Life-Manager | ~1435 s | ~582 s |
| Notes-Archive | ~1204 s | ~518 s |

None of the four has retries, a trace or a report artifact. Life-Manager, Notes-Archive and Cooking-Hub run with `workers: 1` on one shared server and DB. Arcade, Notes-Archive and Cooking-Hub run every test in both the phone and the desktop project. All four use fixed waits.

On 2026-12-09 the four `tickets-pointer` PRs ran at the same time on the homelab host. Each was 2–2.5× slower than normal and went red, so Rue can't tell a flake from a break. Main is green in all four.

## Flows
- **PR**: push the branch → `checks / build-and-test` runs on the homelab runner (check, package, unit + component, e2e without `@nightly`, retries 1) → on red, `playwright-report/` and `test-results/` are uploaded → merge. In Life-Manager and Cooking-Hub the ruleset gates the merge on the required check.
- **Push to main**: ci runs on ubuntu-24.04 → `release-tarball` artifact → tag `v*` → release.yml check-tag finds the green push run → publish → bump-pin in Homelab.
- **Nightly**: cron or workflow_dispatch → full e2e including `@nightly` → report and traces uploaded on red.
- **Local**: `proof` / `proof:full` in a worktree. Each Playwright worker starts its own server on its own port and DB.

## Model (pilot, confirmed by Rue: "reuse its decisions")
ci.yml job `checks` → `uses: ./.github/workflows/gate.yml` (job `build-and-test`) → `npm run test:e2e` → playwright.config (projects `desktop` / `phone`, routed by title tags) → `e2e/fixtures.ts`, a worker-scoped server with port `PORT+workerIndex` and DB `.e2e/<port>.db` → tests tagged `@phone` / `@both` / `@smoke` / `@nightly`. nightly.yml calls the same build and runs the full set.

## In scope
- **S1** CI check is named `checks / build-and-test`: ci.yml job `checks` uses the local gate.yml job `build-and-test`. File names, the `release-tarball` artifact and the `security-baseline` job stay unchanged.
  - edges: if release.yml `check-tag` finds the push-ci run by check or job name, adapt it so a tag still publishes. Life-Manager `openspec/specs/ci-pipeline/spec.md` pins "required check name SHALL stay `ci / ci`" and gets a delta. Dependabot PRs open against the old name re-run on the new one.
- **S2** In CI: `retries: 1`, `trace: 'retain-on-failure'`, 3 workers (2 locally). A test that passes on retry shows as flaky, not red.
  - edges: if the homelab runner chokes at 3 workers, the pilot fallback P11 applies (`workers: 2` in CI). A test that is red twice stays red.
- **S3** A red gate or nightly run uploads `playwright-report/` and `test-results/` (`if: failure()`). Gate and nightly pass `--reporter=list,html` themselves, because `test:e2e` already sets `--reporter=list`.
  - edges: green runs upload nothing beyond `release-tarball`.
- **S4** Per-worker isolation as in the pilot: `e2e/fixtures.ts` holds a worker-scoped auto fixture that replaces `webServer` (port `PORT+workerIndex`, DB `.e2e/<port>.db`, stale -wal/-shm removed, `/healthz` polled, `assertPortFree`, `baseURL` overridden). Its helpers are pure and unit-tested in `scripts/e2e-server.ts`. Every e2e file imports `test` from `./fixtures.ts`. The repo's test env moves into the per-worker server:
  - Life-Manager: `LM_TEST`, `FAKE_PROTON_DIR` per port, and the server-side `setClock` per server.
  - Notes-Archive: `NOTES_ARCHIVE_TEST`, `MOCKUP_PHOTOS_DIR`, `BODY_SIZE_LIMIT`.
  - Cooking-Hub: `COOKING_HUB_TEST`, `BODY_SIZE_LIMIT`.
  - All four: `PROTOCOL_HEADER`, `E2E_APP_DIR`.
  - edges: if the port is taken, the run fails loudly naming the port. A `/__test/*` reset only resets its own worker's server. Tests that relied on another file's seed get their own seed. `test.describe.configure({ mode: 'serial' })` is used only where a scenario really is sequential.
- **S5** Ports don't collide.
  - In CI, gate.yml and nightly.yml pin `PORT`: Life-Manager 4500, Notes-Archive 4600, Arcade 4700, Cooking-Hub 4800 (Creative-Archive already uses 4400). The homelab runners share one network namespace and use `4173+index`.
  - Locally, build units of different repos use their own ranges: Life-Manager 5000+10·n, Notes-Archive 5200+10·n, Arcade 5400+10·n, Cooking-Hub 5600+10·n.
  - edges: workerIndex grows when a worker is replaced, so a red local run with many restarts can climb into the next range; `assertPortFree` makes that a loud failure (Gate 1).
- **S6** No `waitForTimeout`, `networkidle`, `setTimeout` sleeps (`new Promise(r => setTimeout(r, n))`), `Date.now` or `performance.now` in e2e. Replace them with auto-waiting assertions, `expect.poll`, response waits and `stays()`. Tests wait for `html[data-hydrated]`, and `calm(page)` turns motion off for non-motion tests. Today's counts of `waitForTimeout` / `networkidle`: Life-Manager 8/2, Notes-Archive 13/1, Arcade 7/0, Cooking-Hub 10/3. A guard test fails if any of them comes back.
  - edges: Arcade's ~37 `page.clock` uses stay; fake-clock tests advance the clock and then poll, with no wall-clock waits.
- **S7** Projects and tags as in the pilot. `desktop` (1280×800) uses `grepInvert: /@phone\b/`. `phone` (390×844, hasTouch, isMobile) uses `grep: /@phone\b|@both\b/`. A test runs desktop-only by default, and the `test.skip(project…)` lines go. Life-Manager gains both projects; its in-file `test.use({ viewport 375x812, isMobile })` files become `@phone`.
  - The tag guard `scripts/e2e-tags.test.ts` runs `playwright test --list --reporter=json` and starts no server. It fails a test that:
    - uses phone posture or the project name without `@phone` / `@both`,
    - carries `@phone` together with `@both`,
    - carries `@smoke` together with `@nightly`,
    - is a size matrix without `@nightly`,
    - is a critical journey without `@smoke`.
  - edges: a `request`-only test runs desktop-only. A test with its own viewport is `@phone` or desktop according to that viewport.
- **S8** Tiers: `@smoke` marks the critical journeys and the tarball test, and `@nightly` marks the long matrices. PR and push runs use `--grep-invert @nightly`. Local `proof:full` runs everything.
  - edges: none (the pilot pattern applies as is).
- **S9** `nightly.yml` runs on a staggered cron plus `workflow_dispatch`: Life-Manager 02:47, Notes-Archive 03:17, Arcade 03:47, Cooking-Hub 04:17 (Creative-Archive runs at 02:17). It runs on `homelab-check` with the repo's `PORT`, builds, runs the full set, and uploads the report on red. It is dispatched once after merge and is green.
  - edges: a red nightly does not block PRs.
- **S10** CSS, geometry, motion, timing and screenshot e2e are cut, along with throw-away tests (redesign-shots, fingerprint, nav-fit, phone-bar, `*-motion`, transitions, a11y-floor size checks, look walks). `e2e/layout-smoke.test.ts` (overflow on phone and desktop) and `@axe-core/playwright` on core pages replace them. Axe violations are excluded per rule and selector with a one-line reason, not fixed in app code (pilot P9).
  - edges: behavioural assertions inside a cut file move to a kept test or a lower tier before the file goes. Each repo's planner lists every cut file.
- **S11** Component tier as in the pilot. vitest-browser-svelte and @vitest/browser-playwright move in lockstep with the repo's vitest (Life-Manager ^5.1.0, Notes-Archive ^5.0.3, Arcade ^5.0.5, Cooking-Hub ^5.0.3). `test.projects` holds `unit` and `component`. `src/lib/testing/component.ts` mocks `$app/*`. Behavioural e2e moves down to component or server-unit tests where that tier can carry it. An e2e file is deleted only after its replacement is green and coverage shows no loss.
  - edges: if lockstep versions don't resolve for the repo's vitest, a wave-1 spike settles it. A component test that would open the app DB gets a stubbed image src (pilot learning).
  - If a repo runs over the appetite, its moves stop once S18 can be met, and the rest are split off.
- **S12** Coverage is evidence, not a gate: `npm run coverage`, `npm run coverage:e2e` and `scripts/coverage-diff.mjs`. The before/after table goes in coverage.md and verification.md. Baselines are path-independent (pilot learning).
  - edges: a drop in coverage names the file and the replacement test, or is accepted with a reason.
- **S13** Specs follow tests. Every `proof:` line in `openspec/specs` is kept or migrated to unit / component / `e2e("name")` / manual. CSS- and geometry-only scenarios are removed with a reason. `openspec/config.yaml` gains the `component` proof tier. Harness and release deltas are added.
  - edges: a spec naming a deleted test points at its replacement. No archived spec copies are edited.
- **S14** Today's reds are fixed or retired. Behaviour gets fixed; CSS, geometry and timing checks are retired.
  - **Life-Manager** unit timeouts: `scripts/proof-guards.test.ts` "Unit tests under scripts run in proof" (a dynamic `import('../vite.config')`) and `src/lib/server/proton/fake.test.ts` "Fake CLI follows the proton-cli contract" get an explicit per-test timeout (pilot HeroSlot pattern) or a cheaper setup.
  - **Arcade** `clocktower-day.test.ts:244` and `clocktower-day-layout.test.ts:115` (timer) are made robust: advance the clock, then poll. `frame.test.ts` transitions and `look.test.ts` 44 px targets are cut per S10.
  - **Cooking-Hub** dialogs, a11y-floor, archive-states and import-states: the behaviour (focus trap and return, deep-list back, 100 recipes usable) is kept with no time budget. The geometry parts (bottom sheet at 844, three-width renders, focus-not-obscured sizes) are cut per S10, or become `@nightly`.
  - **Notes-Archive** phone timeouts (folder-cover, folder-page, image-block, save-status) are made robust under isolation; fingerprint is cut.
  - edges: if a behavioural test proves the app really broken, an app fix is allowed, but only with that test red first.
- **S15** Docs:
  - `docs/release.md` names `checks / build-and-test`, the ruleset JSON (integration_id 15368), the tag → publish path and the runner/port note. Life-Manager, Notes-Archive and Arcade get a new one (Life-Manager's release spec `release-artifact` stays); Cooking-Hub's is updated.
  - `AGENTS.md` `## Harness` gains the pilot's paragraph: tags, per-worker port and DB, workers, retry plus trace, no fixed waits, tiers and nightly, coverage commands.
  - edges: none.
- **S16** ⚠ live, **Life-Manager and Cooking-Hub only**. Right before merge, and only with Rue's go, the `main` ruleset's required context `ci / ci` is swapped for `checks / build-and-test`. The three `security-baseline / …` contexts stay. The swap uses exact `gh api` JSON with no placeholders. A GET before and after is the evidence.
  - Rulesets: Life-Manager 24460686, Cooking-Hub 25563035.
  - edges: if the PR's new check isn't green yet, no switch happens. If the switch fails, nothing is merged.
- **S17** Release, **Life-Manager, Cooking-Hub and Arcade** (`release: tag`): a patch bump in the PR (Life-Manager 0.11.0 → 0.11.1, Cooking-Hub 0.4.0 → 0.4.1, Arcade 0.7.4 → 0.7.5). After merge, `v<ver>` is tagged and the release run is watched to green (check-tag, publish, bump). Rue or the orchestrator pushes the tag. Notes-Archive (`release: none`, `ship: ask`) gets no bump and no tag.
  - edges: if check-tag doesn't find the push run, that is a ship-time fixer finding (S1 edge).
- **S18** Speed, measured after merge per repo: the PR e2e step median is ≤ 400 s over 5 PR runs on the homelab runner, and p90 is ≤ 20 min. It is measured with `gh run view` timings, not while all four repos' PRs run at once. The proof type is manual / post-merge, as in the pilot.
  - edges: if a repo stays above 400 s after S2/S7/S10, its next lever is S11 moves, then P11. Narrowing PR runs to `@smoke` stays a Non-Goal.

## Non-goals
- Rulesets for Creative-Archive, Notes-Archive and Arcade, and the general rulesets follow-up (⚠ live, per-repo go). Only S16's swap for Life-Manager and Cooking-Hub is in.
- The flow-skill chore in `~/.agents` that encodes the pilot's test rules. It is a separate chore.
- Rue-Asha.github.io. It has no e2e and no openspec, and Publish runs only on push. It becomes its own chore: a PR-triggered `checks / build-and-test` plus a release doc.
- Creative-Archive's HeroSlot "Oversize hero file shows an inline error". PR #19 already fixed it (60 s timeout), and main CI and the nightly are green.
- The Homelab runner port scheme (`4173+index` in one namespace). The root fix belongs in Homelab-Managment; S5 only pins ports per repo.
- Homelab-Managment, Design-System and the ci repo (shared workflows). gate and nightly stay local copies per repo.
- From the pilot: splitting `build-and-test` into jobs, visual regression, mutation testing, upgrading Svelte/Vite/Vitest (component deps lockstep only), npm and browser caching, editing archived spec copies, narrowing PR runs to `@smoke`.
- App code changes beyond what a red behavioural test proves broken.
- The open `tickets-pointer` PRs (Life-Manager #59, Cooking-Hub #15) and the dependabot PRs. They are re-run or rebased after this change and are not part of it.

## Codebase touchpoints (explorers, origin/main 2026-12-09)
- All four: `.github/workflows/ci.yml` (job `ci` → `checks`), `gate.yml` (job `ci` → `build-and-test`, PORT, report upload), new `nightly.yml`, `release.yml` (check-tag lookup), `playwright.config.ts` (webServer → fixtures), `e2e/*.test.ts`, `e2e/helpers.ts`, `package.json` scripts (`proof` = check-slop + check-drift + check + build + test:unit; `test:e2e` = `playwright test --reporter=list`), `vite.config.ts`, `openspec/config.yaml`, `openspec/specs/**`, `AGENTS.md`.
- **Life-Manager**: 64 e2e files, ~484 tests, no projects, `workers: 1`. Mobile coverage comes from in-file `test.use` in a11y-floor, journey, plan-states, planning, responsive and overlay-scroll-hit-area. The webServer wipes `.e2e/<port>.db*` and `.e2e/<port>-proton`. `openspec/specs/ci-pipeline/spec.md` pins `ci / ci`, and the release doc is `openspec/specs/release-artifact/spec.md`. The ruleset requires `ci / ci`.
- **Notes-Archive**: 79 e2e files, ~437 tests × 2 projects, `workers: 1`, a shared DB reset via `/__test/*`, and 65 `test.skip`/project lines. Harness says `ship: ask`, `release: none`. There is no docs/release.md and no ruleset.
- **Rues-Arcade**: 50 e2e files, ~550 tests × 2 projects (888 runs). It has no `workers` setting, one shared server, ~37 `page.clock` uses, and geometry lines in 35 of the 50 files. There is no docs/ directory; the release spec is `openspec/specs/release/spec.md`. Its ruleset has no required checks.
- **Rues-Cooking-Hub**: 64 e2e files, ~808 runs (679 passed, 119 skipped), `workers: 1`, a shared DB reset via `/__test/*`, and geometry in 22 of the 64 files. a11y-floor is `testIgnore`d on phone. Specs carry heavy `proof:` use (eating-out 83, archive 45, …). The ruleset requires `ci / ci`.

## Risks
- **R1** The four repos' homelab runners share one host. Concurrent runs went 2–2.5× slower, and 3 workers per repo multiply the load. → accepted: P11 fallback, S18 measured per repo and not concurrently, and PRs ship as each repo is ready.
- **R2** 1–2 weeks for four times the pilot is tight. → accepted by Rue. The cut order is S11 moves first (split off whatever S18 doesn't need).
- **R3** release.yml check-tag may depend on the old check name. → resolved by the planner per repo (S1 edge) and proven by S17's tag.
- **R4** vitest-browser-svelte lockstep with each repo's vitest. → spike in wave 1 per repo (S11 edge).
- **R5** The primary checkouts carry uncommitted work (Cooking-Hub 9 files on main, Life-Manager 1). → accepted: all work happens in worktrees from origin/main, and primary checkouts are never touched. A conflict with Rue's local work is hers to resolve.
- **R6** The local machine is shared by four repos' `proof:full` runs. → resolved: `proof:full` takes `flock ~/.cache/flow/proof-full.lock`, and S5 sets the local port ranges.
- **R7** S16 is live on GitHub. → a ⚠ task run with Rue's go, with the exact JSON, GET before and after, and the gh scope named.

## Decisions
- One openspec change per repo, all named `ci-test-overhaul`, with the same scope.md. Each repo ships its own PR with its own archive and spec sync. — Rue (explore). The pilot's split-off said "each its own change".
- All pilot decisions 1–13 apply unchanged, by reference to the pilot archive. Pilot decision 14 (no bump or tag) is overridden for repos with `release: tag`. — Rue: "reuse its decisions; don't re-litigate"; patch bump + tag chosen to prove the publish path.
- Each repo branch is `flow/ci-test-overhaul`, in its own change worktree `~/.cache/flow/<repo>/ci-test-overhaul` from `origin/main`. Unit worktrees come from `flow-unit start <primary repo path> ci-test-overhaul U<n>`. Each repo has its own port range (S5). — Rue: "own worktree + ports, never touch my primary checkouts".
- For Life-Manager and Cooking-Hub, the `ci / ci` → `checks / build-and-test` swap happens at merge (S16). — Rue: the guard stays on the whole time.
- The 400 s target applies to PR runs on homelab, measured per repo. — Rue.
- Rue-Asha.github.io is out and becomes its own chore. — Rue.
- The CI ports, the nightly stagger and the `docs/release.md` layout are orchestrator defaults that follow the pilot pattern.
- Gate 1 (2026-12-09), Rue: the wait guard also bans `setTimeout` sleeps, in all four repos (Cooking-Hub A1). Life-Manager splits `scripts/spec-tests.txt` per capability with a tag-stripped lookup across tiers (L3). Arcade's seven "Full …" journeys run `@smoke @both`. Arcade gains `html[data-hydrated]` in `+layout.svelte` (red test first), the only app line of the change.

## Done when
For each of the four repos:
- [ ] PRs show `checks / build-and-test`. CI uses `retries: 1`, and a red run carries the `playwright-report` and `test-results` artifacts.
- [ ] Per-worker port and DB isolation is in place. There are no `waitForTimeout` / `networkidle` calls. Every e2e test is tagged or desktop-only, and the guard test is red on an untagged phone test.
- [ ] `nightly.yml` has been dispatched green once on main.
- [ ] The suite is green: S14's tests are fixed or retired, `proof:full` passes locally, and the PR CI run is green.
- [ ] `docs/release.md` names the new check. Life-Manager, Cooking-Hub and Arcade: the `v<patch>` tag published and the release run is green.
- [ ] Life-Manager and Cooking-Hub: the ruleset requires `checks / build-and-test` (GET evidence).
- [ ] After merge, the e2e step median is ≤ 400 s over 5 PRs on homelab (manual, measured per repo).

## Split off
- Rue-Asha.github.io: PR-triggered `checks / build-and-test` plus a release doc (chore).
- Rulesets for Creative-Archive, Notes-Archive and Arcade (existing follow-up, ⚠ live).
- The Homelab runner port scheme (Homelab-Managment).
- Any S11 moves a repo doesn't need for S18, if it runs over the appetite.

## Why

Life-Manager's e2e suite (64 files, ~484 tests, agent-written from openspec scenarios and never reviewed) dominates CI:
the PR e2e step median on the homelab runner is ~1435 s (push on ubuntu-24.04 ~582 s). It runs on `workers: 1` against
one shared server and database, has no retries, no trace and no report artifact, and uses fixed waits. When four repos'
PRs ran at once on 2026-12-09 each went 2–2.5× slower and red, so Rue can't tell a flake from a break.

This is the Life-Manager rollout of the Creative-Archive pilot (PR #17 plus the follow-ups in PR #19). The pilot's
decisions 1–13 apply by reference (Creative-Archive `openspec/changes/archive/2026-12-09-ci-test-overhaul/`); pilot
decision 14 (no bump, no tag) is overridden here because this repo has `release: tag`.

## What Changes

- **Check name (S1).** `ci.yml` job `ci` → `checks`, `gate.yml` job `ci` → `build-and-test`: the check becomes
  `checks / build-and-test`. File names, the `release-tarball` artifact, the `security-baseline` job and `release.yml`
  stay (`check-tag` finds the push run by `--workflow ci.yml`, not by check name). **BREAKING (CI):** the required check
  `ci / ci` disappears; the ruleset swap (S16) happens right before merge.
- **Diagnosis (S2, S3).** In CI Playwright retries a failed test once and keeps its trace; 3 workers in CI, 2 locally.
  A red gate or nightly run uploads `playwright-report/` and `test-results/`; the gate and nightly pass
  `--reporter=list,html`.
- **One server and database per worker (S4, S5).** A worker-scoped fixture in `e2e/fixtures.ts` replaces `webServer`:
  port `PORT + workerIndex`, DB `.e2e/<port>.db`, fake Proton dir `.e2e/<port>-proton`, `LM_TEST=1`, the server-side
  test clock per server. Pure helpers in `scripts/e2e-server.ts`. CI pins `PORT=4500`; local units use `5000 + 10·n`.
- **No fixed waits (S6).** The 8 `waitForTimeout`, 2 `networkidle`, the `setTimeout` sleeps and the `performance.now` timing go; a guard keeps them out (sleeps added at Gate 1).
- **Projects and tags (S7, S8).** Projects `desktop` (default) and `phone` (`@phone`, `@both`); the in-file
  `test.use({ 375×812, isMobile })` files become `@phone`. `@smoke` marks the critical journeys and the tarball runtime
  test, `@nightly` the long width matrices; PR and push runs skip `@nightly`. A tag guard reads the real suite.
- **Nightly (S9).** New `nightly.yml` (cron 02:47, `workflow_dispatch`, `homelab-check`, `PORT=4500`), full suite,
  report on red.
- **CSS, geometry and motion e2e cut (S10).** The files listed in design.md → Test disposition go or are trimmed;
  `e2e/layout-smoke.test.ts` (no sideways scroll on core pages, phone and desktop) and `@axe-core/playwright` on core
  pages replace them. Behaviour inside a cut file moves to a kept test or a lower tier first.
- **Component tier (S11).** `vitest-browser-svelte` + `@vitest/browser-playwright` in lockstep with vitest ^5.1.0
  (wave-1 spike), Vitest projects `unit` and `component`, `src/lib/testing/component.ts` mocking `$app/*`. Behaviour that
  lives in one component moves down where it helps S18; an e2e file is deleted only after its replacement is green and
  coverage shows no loss.
- **Coverage evidence (S12).** `npm run coverage`, `npm run coverage:e2e`, `scripts/coverage-diff.mjs`; before/after in
  `coverage.md` and `verification.md`. Not a gate.
- **Specs follow tests (S13).** Every `proof:` line is kept or migrated; CSS/geometry-only scenarios are removed with a
  reason; `openspec/config.yaml` gains the `component` tier; `scripts/spec-tests.txt` follows the suite.
- **Today's reds (S14).** The two unit-test timeouts (`scripts/proof-guards.test.ts`, `src/lib/server/proton/fake.test.ts`)
  get an explicit per-test timeout or a cheaper setup.
- **Docs (S15).** New `docs/release.md` (check name, ruleset JSON, tag → publish path, runner/port note); `AGENTS.md`
  `## Harness` gains the pilot's e2e paragraph.
- **Ruleset swap (S16, ⚠ live).** Right before merge, with Rue's go, ruleset 24460686 requires `checks / build-and-test`
  instead of `ci / ci`; the three `security-baseline / …` contexts stay.
- **Release (S17).** Version 0.11.0 → 0.11.1 in the change; after merge `v0.11.1` is tagged and the release watched.
- **Speed (S18).** Measured after merge: PR e2e step median ≤ 400 s over 5 homelab PR runs, p90 ≤ 20 min.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `ci-pipeline`: the check is `checks / build-and-test` (the "stays `ci / ci`" pin goes), the gate pins `PORT`, skips
  `@nightly`, uploads the report on failure; the ruleset requires the new check; new nightly workflow; new release
  runbook `docs/release.md`; PR e2e speed target (S1, S3, S5, S8, S9, S15, S16, S18).
- `app-runtime`: harness commands with per-worker servers, projects and tags, failure diagnosis, condition waits,
  component tests, lowest-tier rule, coverage evidence, harness declaration in `AGENTS.md` (S2, S4–S8, S11, S12, S14, S15).
- `release-artifact`: requirement "Version 0.11.0" is replaced by "Version 0.11.1" (S17).
- `design-direction`: "Spec-named tests survive the redesign" now looks titles up across tiers with tags stripped;
  accessibility-floor, look and fingerprint scenarios move to the layout smoke and axe or are removed (S10, S13).
- Written by the area units as their tests move (S10, S11, S13), one owner per capability: `motion`, `navigation`,
  `today`, `sprint-views`, `sprint-lifecycle`, `todos`, `backlog`, `aspects`, `recurring`, `uni-hub`, `it-projects`,
  `calendar`, `proton-sync` (each only if a proof line changes; tasks.md names the owner).

## Impact

- Test infrastructure: `playwright.config.ts`, new `e2e/fixtures.ts`, `e2e/helpers.ts`, every `e2e/*.test.ts`, new
  `e2e/layout-smoke.test.ts`, `vite.config.ts` (projects, coverage), new guards under `scripts/`
  (`e2e-server`, `e2e-tags`, `e2e-config`, `workflows`, `coverage`), `scripts/spec-tests.*`, component tests next to
  components in `src/lib/**` and `src/routes/**`.
- CI: `.github/workflows/ci.yml`, `gate.yml`, new `nightly.yml`; `release.yml` untouched.
- GitHub: ruleset 24460686 (⚠, S16), tag `v0.11.1` and its release run (S17), one nightly dispatch (S9).
- Dependencies (dev only): `vitest-browser-svelte`, `@vitest/browser-playwright`, `@vitest/coverage-v8`,
  `@axe-core/playwright` (plus a V8-to-istanbul converter if the coverage script needs one, as in the pilot).
- Docs: new `docs/release.md`, `AGENTS.md` `## Harness`, `README.md` (coverage commands, e2e ports),
  `openspec/config.yaml` (`component` proof tier).
- App code: none, unless a behavioural test proves the app broken (red first, S14 edge).
- Version: 0.11.0 → 0.11.1 (patch: the tarball's app code is unchanged; the release proves the publish path).

## Non-Goals

- Rulesets for Creative-Archive, Notes-Archive and Arcade and the general rulesets follow-up; only S16's swap is in.
- The flow-skill chore in `~/.agents` that encodes the pilot's test rules.
- Rue-Asha.github.io (its own chore).
- The Homelab runner port scheme (`4173+index` in one namespace); Homelab-Managment, Design-System and the `ci` repo.
- From the pilot: splitting `build-and-test` into jobs, visual regression, mutation testing, upgrading
  Svelte/Vite/Vitest (component deps lockstep only), npm and browser caching, editing archived spec copies, narrowing
  PR runs to `@smoke`.
- App code changes beyond what a red behavioural test proves broken.
- The open `tickets-pointer` PR #59 and the dependabot PRs (re-run or rebased afterwards).
- Fixing axe violations in app code (excluded per rule and selector with a reason, pilot P9).

## Appetite

Life-Manager's share of 1–2 weeks total (four repos in parallel): about four build waves over several sessions.

## Done criteria

- [ ] PRs show `checks / build-and-test`; CI uses `retries: 1`; a red run carries the `playwright-report` artifact
      (`playwright-report/` and `test-results/`).
- [ ] Each Playwright worker has its own port, database and fake Proton dir; `rg 'waitForTimeout|networkidle' e2e` has
      no hits; every e2e test is tagged or desktop-only, and the tag guard is red on an untagged phone test.
- [ ] `nightly.yml` has been dispatched once on `main` and finished green.
- [ ] `proof:full` passes locally (with `scripts/proof-guards.test.ts` and `src/lib/server/proton/fake.test.ts` green),
      and the change's PR run is green.
- [ ] `docs/release.md` names `checks / build-and-test`; `v0.11.1` is tagged and its release run (check-tag, publish,
      bump) is green.
- [ ] `gh api repos/Rue-Asha/Life-Manager/rulesets/24460686` lists `checks / build-and-test` and the three
      `security-baseline / …` contexts, and no `ci / ci` (GET before and after the swap recorded).
- [ ] `openspec validate --strict` is clean, Verify shows 0 scenario gaps, and `coverage.md` lists before/after for every
      replaced e2e file.
- [ ] After merge, the e2e step median is ≤ 400 s over 5 PR runs on homelab and the run p90 ≤ 20 min (manual,
      measured not while all four repos' PRs run at once).

# ci-pipeline Specification

## Purpose
TBD - created by archiving change ci-life-manager. Update Purpose after archive.
## Requirements
### Requirement: CI gate on every change to main
`.github/workflows/ci.yml` (workflow `ci`) SHALL run on `pull_request` targeting `main` and on `push` to `main`, calling `.github/workflows/gate.yml` from its job `checks` on the `["self-hosted","homelab-check"]` runner for pull requests and on `ubuntu-24.04` for pushes to `main`, using the Node major from Homelab's `nodejs_version`. The gate's only job SHALL have id and name `build-and-test`, so the check is `checks / build-and-test` (shown as `ci / checks / build-and-test`); no job SHALL be named `ci`. The gate SHALL set `PORT=4500` for its e2e workers and run, in order: `npm ci`, `npm run check`, `npm run package`, `npm run test:unit`, the checksum check, and the e2e suite with `E2E_APP_DIR` pointing at the unpacked tarball, with `--reporter=list,html --grep-invert @nightly`; when a step fails it SHALL upload `playwright-report/` and `test-results/` as the `playwright-report` artifact, and it SHALL always upload the tarball and checksum as the `release-tarball` workflow artifact. The app SHALL be built exactly once per gate run (by `npm run package`), the gate SHALL NOT call `npm run proof`, and it SHALL define no checks of its own beyond calling these commands. The file names `ci.yml`, `gate.yml`, `release.yml`, the concurrency group prefix `ci-` and the artifact name `release-tarball` SHALL stay, so `release.yml` finds the push run by `--workflow ci.yml` unchanged. Every `uses:` SHALL be pinned to a full commit SHA with the version in a comment, `actions/checkout` SHALL use `persist-credentials: false`, and no step SHALL use a dependency cache. A PR's e2e step SHALL take at most 400 s at the median on the homelab runner.

#### Scenario: A clean PR
- **WHEN** a PR changes only code that passes every check
- **THEN** the `checks / build-and-test` check is green and the run has a downloadable `life-manager-<version>.tgz` artifact
- **proof:** manual (runs on GitHub Actions; the change's own PR checks are the evidence)

#### Scenario: Lockfile out of sync
- **WHEN** a PR changes `package.json` dependencies without updating `package-lock.json`
- **THEN** the `checks / build-and-test` check is red at `npm ci`
- **proof:** manual (runs on GitHub Actions; proven once by mutation)

#### Scenario: Gate builds once
- **WHEN** the gate job runs
- **THEN** its log shows exactly one `vite build` before the e2e step, and `gate.yml` lists `npm run check`, `npm run package`, `npm run test:unit` in that order with no `npm run proof`
- **proof:** manual (CI log of the change's PR run; `actionlint` on `gate.yml` plus reading the step order for the static part)

#### Scenario: Unit tests run after package
- **WHEN** `gate.yml` is inspected
- **THEN** the `npm run test:unit` step comes after the `npm run package` step, so a unit test that reads `build/` finds it
- **proof:** manual (static structure of `gate.yml`; `actionlint` clean and step order read)

#### Scenario: Local proof is unchanged
- **WHEN** `package.json` is read
- **THEN** `proof` still runs `check-slop`, `check-drift`, `check`, `build` and `test:unit` in that order, and `proof:full` is `proof` followed by `test:e2e`
- **proof:** unit

#### Scenario: Workflow actions are pinned to commit SHAs
- **WHEN** every workflow file under `.github/workflows/` is read
- **THEN** the files are `ci.yml`, `gate.yml`, `nightly.yml` and `release.yml`, each `uses:` of a remote action or workflow ends in `@<40 hex chars> # v…`, each `actions/checkout` step sets `persist-credentials: false`, and no step uses a `cache:` input
- **proof:** unit

#### Scenario: The check is named checks / build-and-test
- **WHEN** `ci.yml` and `gate.yml` are read
- **THEN** `ci.yml` is named `ci` and its job `checks` calls `./.github/workflows/gate.yml`, the gate's only job has id and name `build-and-test`, and no job is named `ci`
- **proof:** unit

#### Scenario: Release still finds the push run
- **WHEN** `ci.yml`, `gate.yml` and `release.yml` are read
- **THEN** the concurrency group still starts with `ci-`, the gate's `release-tarball` upload step has no `if:` condition, and `release.yml` still looks the run up with `--workflow ci.yml` and downloads `release-tarball`
- **proof:** unit

#### Scenario: CI pins its e2e port
- **WHEN** `gate.yml` and `nightly.yml` are read
- **THEN** the e2e job of each sets `PORT` to `4500` in its job env, so its workers use 4500 + worker index (4500–4502, and 4503 and up for a worker that CI's one retry replaces) and stay off the runner instances' `4173+index` and the other repos' CI ports
- **proof:** unit

#### Scenario: A failed run uploads the report and traces
- **WHEN** `gate.yml` is read
- **THEN** the e2e step asks Playwright for the `list` and `html` reporters, and after it a pinned `actions/upload-artifact` step with `if: failure()` uploads `playwright-report/` and `test-results/`
- **proof:** unit

#### Scenario: A green run uploads no report
- **WHEN** `gate.yml` is read
- **THEN** the report upload step's only condition is `failure()`, so a green run skips it, and no other step uploads `playwright-report/` or `test-results/`
- **proof:** unit

#### Scenario: PR and push runs skip nightly tests
- **WHEN** `gate.yml` is read
- **THEN** its e2e step runs the suite with `--grep-invert @nightly` and no other filter
- **proof:** unit

#### Scenario: A red CI run has a downloadable trace
- **WHEN** a CI run of this repo goes red in the e2e step
- **THEN** its run page offers the `playwright-report` artifact, and the trace of the failed test opens in the Playwright trace viewer
- **proof:** manual (runs on GitHub; read from the first red run after the change, otherwise from the workflow at Gate 2)

#### Scenario: Dependabot PRs re-run on the new check
- **WHEN** a dependabot PR opened before the merge is rebased or re-run after it
- **THEN** its run reports `checks / build-and-test` and the ruleset accepts it once green
- **proof:** manual (runs on GitHub after the merge; read from the next dependabot PR)

#### Scenario: PR e2e step is under 400 seconds
- **WHEN** the e2e step durations of the first 5 PR runs on the homelab runner after the merge are read, not while all four repos' PRs run at once
- **THEN** their median is at most 400 s and the p90 of the whole run is at most 20 min
- **proof:** manual (post-merge measurement over 5 PRs; read-only `gh run view` timings)

### Requirement: Shared security baseline
CI SHALL call `Rue-Asha/ci/.github/workflows/security-baseline.yml` pinned to a full commit SHA, and the
repo SHALL have a Dependabot config for `github-actions` that proposes bumps of every pinned SHA.

#### Scenario: Baseline runs on a PR
- **WHEN** a PR is opened
- **THEN** the PR shows the baseline's workflow-lint, secret-scan and dependency-review checks
- **proof:** manual (runs on GitHub Actions)

### Requirement: Workflows follow the publishing controls
Every workflow SHALL declare `permissions` with `contents: read` at the top level and widen it only on the job that needs it, SHALL pin third-party actions to full commit SHAs with the release in a trailing comment, and SHALL NOT trigger on `pull_request_target`. In `release.yml`, `check-tag` and `publish` MAY additionally hold `actions: read` to find the push run and download its artifact, and nothing broader than that.

#### Scenario: Release job permissions
- **WHEN** `release.yml` is inspected
- **THEN** only the publishing job holds `contents: write`, `id-token: write` and `attestations: write`
- **proof:** manual (enforced by the baseline's zizmor run; inspection is the evidence)

#### Scenario: Release jobs read runs and nothing more
- **WHEN** `release.yml` is inspected
- **THEN** `check-tag` holds `contents: read` and `actions: read`, and `publish` adds only `actions: read` to its existing grants
- **proof:** manual (inspection of `release.yml`; `actionlint` clean and the baseline's zizmor run on the PR)

### Requirement: CI is a required merge check
`main` SHALL be protected by ruleset 24460686 so a PR cannot merge unless `checks / build-and-test` and the three
`security-baseline / …` checks are green (integration 15368, strict). The required context `ci / ci` SHALL be swapped for
`checks / build-and-test` right before this change merges, only after Rue's go and only once the change's PR shows
`checks / build-and-test` green; a GET of the ruleset before and after the swap is the evidence.

#### Scenario: Merge with a red check
- **WHEN** a PR's `checks / build-and-test` check is red
- **THEN** GitHub refuses the merge
- **proof:** manual (a GitHub setting)

#### Scenario: Ruleset requires the new check
- **WHEN** `gh api repos/Rue-Asha/Life-Manager/rulesets/24460686` is read after the swap
- **THEN** its `required_status_checks` are `checks / build-and-test`, `security-baseline / workflow-lint`, `security-baseline / secret-scan` and `security-baseline / dependency-review`, each with integration 15368, and `ci / ci` is gone
- **proof:** manual (live GitHub setting; GET before and after the swap in verification.md)

#### Scenario: No swap before the new check is green
- **WHEN** the change's PR does not yet show `checks / build-and-test` green
- **THEN** the ruleset is not changed and still requires `ci / ci`
- **proof:** manual (ship-time precondition in docs/release.md; the GET before the swap is recorded)

#### Scenario: A failed swap merges nothing
- **WHEN** the ruleset PUT fails or the GET after it does not show `checks / build-and-test`
- **THEN** the PR is not merged and the before-GET's JSON is restored
- **proof:** manual (ship-time runbook in docs/release.md)

### Requirement: CI cancels superseded PR runs
`ci.yml` SHALL declare a `concurrency` group keyed on the pull request number for `pull_request` events and on `github.sha` for `push` events, with `cancel-in-progress` true only for `pull_request`. A newer push to a PR SHALL cancel that PR's still-running check; runs for different PRs SHALL NOT cancel each other, and push runs on `main` SHALL NOT be cancelled.

#### Scenario: Superseded PR run is cancelled
- **WHEN** a second commit is pushed to a pull request branch while its `ci` run is still running
- **THEN** the earlier run ends as cancelled and the new run starts
- **proof:** manual (runs on GitHub; proven by pushing twice to the change's own PR)

#### Scenario: Two PRs do not cancel each other
- **WHEN** two different pull requests have a `ci` run in progress
- **THEN** neither run is cancelled by the other
- **proof:** manual (the concurrency group differs per PR number; read in `ci.yml`, `actionlint` clean)

#### Scenario: Push runs on main are not cancelled
- **WHEN** two commits land on `main` in quick succession
- **THEN** both push runs complete, each in its own SHA-keyed group
- **proof:** manual (the group key is `github.sha` and `cancel-in-progress` is false for push; read in `ci.yml`)

#### Scenario: Required check name is stable
- **WHEN** `ci.yml` runs
- **THEN** the gate job is reported as `checks / build-and-test`, the context the ruleset requires
- **proof:** unit ("Scenario: The check is named checks / build-and-test")

### Requirement: CI picks its runner by event
`ci.yml` SHALL pass `["ubuntu-24.04"]` as the gate's runner for `push` events and `["self-hosted","homelab-check"]` for `pull_request` events, so pushes to `main` do not queue behind PRs on the homelab runner and the tarball a release publishes is built on a GitHub-hosted runner. The `security-baseline` job SHALL stay unchanged.

#### Scenario: Push to main runs on a GitHub-hosted runner
- **WHEN** a commit is pushed to `main`
- **THEN** the `build-and-test` job of its run reports the `ubuntu-24.04` runner and uploads `release-tarball`
- **proof:** manual (runs on GitHub after merge; the run's job page shows the runner)

#### Scenario: PR runs stay on the homelab runner
- **WHEN** a pull request is opened or updated
- **THEN** the `build-and-test` job runs on the `homelab-check` runner and the `security-baseline` jobs still run
- **proof:** manual (runs on GitHub; the change's own PR run shows the runner)

### Requirement: Nightly e2e workflow
`.github/workflows/nightly.yml` SHALL run on the cron `47 2 * * *` and on `workflow_dispatch` with `permissions: contents: read`,
on `["self-hosted","homelab-check"]` with `PORT=4500`, in one job `nightly-e2e` that runs `npm ci`, installs Playwright
Chromium, builds the app and runs every e2e test including `@nightly` with `--reporter=list,html`, and uploads
`playwright-report/` and `test-results/` when it fails. Its actions SHALL be pinned like the other workflows, with
`persist-credentials: false` and no cache. A red nightly SHALL only show in the Actions tab: it opens no pull request or
issue and blocks no PR.

#### Scenario: Nightly runs every e2e test
- **WHEN** `nightly.yml` is read
- **THEN** it triggers on `schedule` (`47 2 * * *`) and `workflow_dispatch`, its one job `nightly-e2e` runs on `self-hosted` and `homelab-check`, and its e2e step has no `--grep` or `--grep-invert`
- **proof:** unit

#### Scenario: A red nightly uploads its report
- **WHEN** `nightly.yml` is read
- **THEN** after its e2e step a pinned `actions/upload-artifact` step with `if: failure()` uploads `playwright-report/` and `test-results/`
- **proof:** unit

#### Scenario: A red nightly opens nothing
- **WHEN** `nightly.yml` is read
- **THEN** its only permission is `contents: read` and no step calls `gh` or an action that opens a pull request or issue
- **proof:** unit

#### Scenario: Nightly ran green once
- **WHEN** `nightly.yml` is dispatched on `main` after the merge
- **THEN** the run finishes green and its e2e step lists the `@nightly` tests as passed
- **proof:** manual (runs on GitHub; `gh workflow run nightly.yml --ref main` after the merge, result in the Actions tab)

### Requirement: Release runbook
`docs/release.md` SHALL describe how a release is cut (bump the version in the change, merge, wait for the `ci` push
run, tag `v<version>` on the merge commit, `release.yml` `check-tag` → `publish` → `bump`, artifact expiry after 90 days)
and name the check `checks / build-and-test`. It SHALL hold the `main` ruleset JSON (the live ruleset 24460686 with the
context `checks / build-and-test`, integration 15368), the exact `gh api` GET and PUT for the swap with the OAuth scope
they need, and the runner/port note (homelab runner instances share one network namespace on `4173+index`; Life-Manager's
CI pins `PORT=4500`, local units use `5000 + 10·n`). A post-merge checklist SHALL list, in order, each marked ⚠ where it
leaves the machine: the ruleset swap (before merge), the merge, the `v0.11.1` tag and release watch, the nightly
dispatch and the speed measurement. `README.md` SHALL link to it.

#### Scenario: Runbook names the new check
- **WHEN** `docs/release.md` is read
- **THEN** its ruleset JSON requires the context `checks / build-and-test`, its text names `checks / build-and-test`, and `ci / ci` appears only in the swap's before-state
- **proof:** unit

#### Scenario: Runbook lists the post-merge steps
- **WHEN** `docs/release.md` is read
- **THEN** it lists the ruleset swap with its exact GET and PUT, the merge, the tag and release watch, the nightly dispatch and the speed measurement in that order, each outward step marked ⚠
- **proof:** manual (documentation; checked by reading the file at Gate 2)


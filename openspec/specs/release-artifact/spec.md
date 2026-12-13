# release-artifact Specification

## Purpose
TBD - created by archiving change ci-life-manager. Update Purpose after archive.
## Requirements
### Requirement: Release tarball contract
`npm run package` SHALL write `dist/life-manager-<version>.tgz`, where `<version>` is `package.json`
`version`, and next to it `dist/life-manager-<version>.tgz.sha256` in `sha256sum` format. The tarball
SHALL unpack into a single top-level directory `life-manager-<version>/` containing `build/`,
`package.json` and a `node_modules/` holding production dependencies only, so that
`node build` runs from it with no install step and no build toolchain. It SHALL NOT contain `src/`,
`.svelte-kit/`, tests, or development dependencies.

#### Scenario: Artifact runs without an install step
- **WHEN** the tarball is unpacked into an empty directory and `node build` is started there with `PORT` and `DATABASE_PATH` set
- **THEN** `/` answers with status 200
- **proof:** e2e ("Scenario: Built app serves a page in e2e", run with `E2E_APP_DIR`)

#### Scenario: The artifact ships without its production dependencies
- **WHEN** the tarball's `node_modules/` lacks a package listed in `dependencies`
- **THEN** the artifact e2e run fails while `npm run proof:full` from the working tree passes
- **proof:** manual (proven once by mutation: skip the `npm ci --omit=dev` step in `scripts/package.mjs`; adapter-node bundles `devDependencies`, so moving `marked` there does not break the artifact)

#### Scenario: Checksum matches
- **WHEN** `sha256sum -c life-manager-<version>.tgz.sha256` runs next to the tarball
- **THEN** it reports `OK`
- **proof:** manual (runs as a step in the CI and release workflows; its log is the evidence)

### Requirement: Releases are published only from matching tags
A GitHub Release SHALL be published only by `.github/workflows/release.yml`, only for a pushed tag `v<version>` equal to `package.json` `version` whose commit is an ancestor of `origin/main`, and only from a tarball that the same run built and smoke-tested. The job order SHALL be `check-tag`, `build`, `smoke`, `publish`, `bump`. `check-tag` SHALL run `scripts/release/check-tag.sh` and SHALL NOT look for a CI run; no job SHALL need `actions: read`. `publish` SHALL download `release-tarball` from the same run, verify its checksum, attach the tarball, its `.sha256` and a build-provenance attestation, and then push the GHCR image built from the verified tarball. The `bump` job SHALL stay unchanged. The fleet requirements `check-tag gates the release on version and ancestry`, `The release run builds its own tarball on GitHub-hosted` and `publish ships the tarball from the same run` in Homelab-Managment's change `ci-overhaul` (`app-release`) hold the shared text.

#### Scenario: Matching tag publishes a release
- **WHEN** tag `v0.1.0` is pushed on a `main` commit and `package.json` `version` is `0.1.0`
- **THEN** a Release `v0.1.0` exists with `life-manager-0.1.0.tgz` and `life-manager-0.1.0.tgz.sha256` built by that run's `build` job, and the release run contains no gate job
- **AND** `gh attestation verify life-manager-0.1.0.tgz --repo Rue-Asha/Life-Manager` succeeds
- **proof:** manual (needs a real tag push to GitHub; the checksum on the release equals the run's `release-tarball`)

#### Scenario: A tag that doesn't match the version fails
- **WHEN** tag `v9.9.9` is pushed and `package.json` `version` is `0.1.0`
- **THEN** `check-tag.sh` exits non-zero naming both versions, and `build`, `smoke`, `publish` and `bump` do not run
- **proof:** unit ("Scenario: A tag that doesn't match the version fails" in `scripts/release.test.ts`)

#### Scenario: A tag on a feature branch fails
- **WHEN** the tag points at a commit that is not an ancestor of `origin/main`
- **THEN** `check-tag.sh` exits non-zero with `<tag> (<sha>) is not on origin/main` and nothing is built or published
- **proof:** unit ("Scenario: A tag on a feature branch fails" in `scripts/release.test.ts`)

#### Scenario: A matching tag on main passes
- **WHEN** the tag equals `v` + the version and the commit is on `origin/main`
- **THEN** `check-tag.sh` exits 0 and `build` starts
- **proof:** unit ("Scenario: A matching tag on main passes" in `scripts/release.test.ts`)

#### Scenario: Release builds its own tarball
- **WHEN** `release.yml` is read
- **THEN** job `build` needs `check-tag`, runs on `ubuntu-24.04`, runs `npm ci`, `npm run package` and `sha256sum -c`, has no `cache:` and uploads `release-tarball`; `publish` needs `build` and `smoke`, downloads `release-tarball` without `run-id`, and builds the image only after the checksum step; the file has no `gh run list`, no `--workflow ci.yml`, no `run-id:` and no `actions: read`
- **proof:** unit ("Scenario: Release builds its own tarball" in `scripts/workflows.test.ts`)

#### Scenario: Release jobs run on GitHub-hosted only
- **WHEN** any job of `release.yml` is read
- **THEN** its `runs-on` is `ubuntu-24.04` (or it is the `bump` reusable call) and nothing references `needs.pick` or `homelab-check`
- **proof:** unit ("Scenario: Release jobs run on GitHub-hosted only" in `scripts/workflows.test.ts`)

#### Scenario: Every setup-node step disables the package-manager cache
- **WHEN** every workflow file under `.github/workflows/` is read, `release.yml` included
- **THEN** each `actions/setup-node` step sets `package-manager-cache: false`, so no build or smoke job restores or saves a cache that could poison the release
- **proof:** unit ("Scenario: Every setup-node step disables the package-manager cache" in `scripts/workflows.test.ts`)

#### Scenario: A failed smoke publishes nothing
- **WHEN** the `smoke` job fails
- **THEN** `publish` and `bump` do not run and no release, image or bump PR appears
- **proof:** unit ("Scenario: Release builds its own tarball" asserts `publish` needs `build` and `smoke`); manual (GitHub `needs` semantics)

### Requirement: The tarball is smoke-tested before anything is published
`release.yml` SHALL have a job `smoke` (`needs: build`) on `ubuntu-24.04` that downloads `release-tarball` from the same run, verifies its checksum, unpacks it and runs `scripts/release/smoke.sh <unpacked dir>`. The script SHALL start `node build` in that directory with `PORT=3000`, `HOST=127.0.0.1` and `DATABASE_PATH` set to a file in a fresh temp directory, require `GET http://127.0.0.1:3000/healthz` to answer 200 within 60 seconds, stop the server, and on failure exit non-zero after printing the server's log. Life-Manager has no `migrations/` and `/healthz` has no try/catch; a 200 still means the server booted. The fleet requirement `The tarball is smoke-tested before anything is published` (`app-release`) holds the shared text.

#### Scenario: A booting tarball passes the smoke
- **WHEN** `smoke.sh` runs against an unpacked directory whose server answers `/healthz` with 200
- **THEN** it exits 0 and no server process is left running
- **proof:** unit ("Scenario: A booting tarball passes the smoke" in `scripts/release.test.ts`); manual (one local run against the real `npm run package` output on port 5510, recorded in the unit report)

#### Scenario: A server that never comes up fails the smoke
- **WHEN** the server exits early or never answers `/healthz` with 200
- **THEN** `smoke.sh` exits non-zero within the timeout and the output contains the server's log lines
- **proof:** unit ("Scenario: A server that never comes up fails the smoke" in `scripts/release.test.ts`)

#### Scenario: The smoke defaults to port 3000 and a 60 s timeout
- **WHEN** `smoke.sh` runs without `SMOKE_PORT` and `SMOKE_TIMEOUT`
- **THEN** it starts the server with `PORT=3000` and gives up on `/healthz` after 60 seconds (`SMOKE_PORT` and `SMOKE_TIMEOUT` override both, for tests)
- **proof:** unit ("Scenario: The smoke defaults to port 3000 and a 60 s timeout" in `scripts/release.test.ts`)

#### Scenario: The database path is always explicit
- **WHEN** `smoke.sh` starts the server
- **THEN** `DATABASE_PATH` points into a fresh temp directory
- **proof:** unit ("Scenario: The database path is always explicit" in `scripts/release.test.ts`)

### Requirement: Version 0.11.3
`package.json` and `package-lock.json` SHALL carry version 0.11.3 (a patch bump: the tarball's app code is unchanged and
the release proves the tag-built publish path after the local proof:full dropped the @nightly tier). After the change is merged, tag `v0.11.3`
SHALL be pushed so `release.yml` checks the tag, builds the tarball, smoke-tests it and publishes `life-manager-0.11.3.tgz`
with its sha256, and the Homelab bump PR is opened.

#### Scenario: Package and lockfile carry 0.11.3
- **WHEN** `package.json` and `package-lock.json` (root and `packages[""]`) are read
- **THEN** all three versions are "0.11.3"
- **proof:** unit ("Scenario: Package and lockfile carry 0.11.3" in `scripts/version.test.ts`)

#### Scenario: Release v0.11.3 published
- **WHEN** tag `v0.11.3` is pushed on the merged `main`
- **THEN** `check-tag` accepts it, `build` and `smoke` pass, `publish` creates the GitHub release v0.11.3 holding `life-manager-0.11.3.tgz` and its `.sha256`, and `bump` opens the Homelab pin PR
- **proof:** manual (runs on GitHub after the ship-time tag push; the release run is watched to green)


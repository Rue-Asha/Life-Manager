# app-runtime Specification

## Purpose
TBD - created by archiving change build-life-manager. Update Purpose after archive.
## Requirements
### Requirement: Harness commands
The repo SHALL provide `npm run proof` (the fingerprint guards `check-slop` and `check-drift`, typecheck, build, unit and component tests), `npm run proof:full` (proof plus
e2e against the Node build, every tier including `@nightly`), `npm run package` (build and write the release tarball, see
release-artifact), `npm run coverage`, `npm run coverage:e2e` and `npm run dev`. Both proof commands MUST exit non-zero on failure and
print the name of every passed test. Unit tests run from `src/**` and `scripts/**` in the Vitest project `unit`. When `E2E_APP_DIR` is set, every e2e worker SHALL start the Node build
from that directory instead of the working tree, so the same suite can test an unpacked artifact. A unit test that spawns a process or
imports the Vite config SHALL carry its own per-test timeout (or a cheaper setup), so a loaded machine does not turn it red. (S1)

#### Scenario: Unit suite opens node:sqlite
- **WHEN** `npm run proof` runs the unit suite
- **THEN** a test opens an in-memory `node:sqlite` database and reads back a query result
- **AND** the test's name is printed as passed
- **proof:** unit

#### Scenario: Built app serves a page in e2e
- **WHEN** `npm run proof:full` runs the e2e suite
- **THEN** the worker's Node build is started on `$PORT + workerIndex` with a throwaway database and `/` answers with status 200
- **proof:** e2e

#### Scenario: Dev server serves the app
- **WHEN** Rue runs `npm run dev`
- **THEN** the app is reachable at http://localhost:5173
- **proof:** manual (starting the dev server is the Gate 2 `run` step itself)

#### Scenario: e2e runs against an unpacked artifact
- **WHEN** the tarball is unpacked into an empty directory and the e2e suite runs with `E2E_APP_DIR` set to it
- **THEN** every worker's server is started from that directory, not from the repo's `build/`
- **AND** `/` answers with status 200
- **proof:** e2e ("Scenario: Built app serves a page in e2e", run with `E2E_APP_DIR` in CI)

#### Scenario: Unit tests under scripts run in proof
- **WHEN** `npm run proof` runs
- **THEN** the tests in `scripts/*.test.ts` are listed as passed in the `unit` project next to those under `src/`
- **proof:** unit

#### Scenario: Slow unit tests carry their own timeout
- **WHEN** `scripts/proof-guards.test.ts` › "Scenario: Unit tests under scripts run in proof" and `src/lib/server/proton/fake.test.ts` › "Scenario: Fake CLI follows the proton-cli contract" are read
- **THEN** each passes an explicit per-test timeout to its `it(…)` (or no longer imports the Vite config or spawns the fake per call), and both pass in `proof:full` while e2e workers run
- **proof:** manual (load-dependent timing; the timeouts are read in source and both tests are listed passed in the Gate 2 proof:full output)

### Requirement: Environment configuration
`node build` SHALL read the port from `PORT` and the SQLite file from `DATABASE_PATH`, and the Proton sync settings from
`PROTON_CLI` (path to the `proton` binary; unset or empty = sync off) and `PROTON_PROFILE` (default `default`); the
`proton` child process inherits the environment, so its session lives under `XDG_CONFIG_HOME`
(`$XDG_CONFIG_HOME/proton-cli/sessions/<profile>.json`). (S20, proton-calendar-sync S13)

#### Scenario: Port and database path come from the environment
- **WHEN** `node build` starts with `PORT=<p>` and `DATABASE_PATH=<dir>/db.sqlite`
- **THEN** the app listens on port `<p>` and the database file exists at `<dir>/db.sqlite`
- **proof:** e2e

#### Scenario: Missing database directory is created
- **WHEN** `node build` starts with a `DATABASE_PATH` whose directory does not exist
- **THEN** the directory is created and the app starts
- **proof:** e2e

#### Scenario: Proton settings come from the environment
- **WHEN** the sync config is read with `PROTON_CLI` set and `PROTON_PROFILE` unset, then set
- **THEN** sync is on with that binary and the profile "default", then the given profile; without `PROTON_CLI` sync is off
- **proof:** unit ("Scenario: Profile defaults to default", "Scenario: PROTON_CLI unset turns sync off")

### Requirement: Migrations on start
Schema migrations SHALL run on start; a failing migration MUST stop the process with a non-zero exit code. (S20)

#### Scenario: Fresh database is migrated
- **WHEN** `openDb` opens a new, empty database
- **THEN** the tables aspects, todos, checklist_items, sprints and recurring_rules exist and `user_version` equals the latest migration
- **proof:** unit

#### Scenario: Migration failure exits non-zero
- **WHEN** `node build` starts against a database whose existing `aspects` table conflicts with migration 1
- **THEN** the process exits with a non-zero code
- **proof:** e2e

### Requirement: Health check
`GET /healthz` SHALL return 200 when the app is up and the database is open. (S20)

#### Scenario: Health check returns 200
- **WHEN** a client requests `GET /healthz`
- **THEN** the response status is 200
- **proof:** e2e

### Requirement: Persistence across restarts
Data SHALL be stored in the SQLite file and survive a process restart. (S20)

#### Scenario: Data survives a restart
- **WHEN** an aspect is created, the `node build` process is stopped and started again on the same `DATABASE_PATH`
- **THEN** the aspect is still listed
- **proof:** e2e

### Requirement: Node version declared
`package.json` SHALL declare `engines.node` as `>=22.5`, the first Node with `node:sqlite`. (S23)

#### Scenario: Package declares the Node engine
- **WHEN** the unit suite reads `package.json`
- **THEN** `engines.node` is `>=22.5`
- **proof:** unit

### Requirement: Setup README
The repo SHALL have a README covering setup (Node version, `npm install`, Playwright browser), the npm
scripts (`dev`, `build`, `check`, `proof`, `proof:full`), running `node build`, and the env vars
`PORT`, `DATABASE_PATH`, `LM_TEST`, `PROTON_CLI` and `PROTON_PROFILE`, including where the proton-cli session lives
(`XDG_CONFIG_HOME`) and the `proton account login --profile <profile>` command for a first or renewed login. It SHALL also state, as a labelled deployment requirement, that plain-http access without `PROTOCOL_HEADER` (behind a proxy) or `ORIGIN` makes every form post fail with HTTP 403 and leaves the app read-only; the app itself shows no warning for it. (S22,
proton-calendar-sync S13)

#### Scenario: README documents setup, scripts and env vars
- **WHEN** Rue reads `README.md`
- **THEN** it explains setup, every npm script above, how to run `node build`, what `PORT`, `DATABASE_PATH`, `LM_TEST`, `PROTON_CLI` and `PROTON_PROFILE` do and default to, where the proton-cli session lives and how to log in again, and a paragraph labelled as a deployment requirement that explains the 403 and names `PROTOCOL_HEADER` and `ORIGIN` as the fix
- **proof:** manual (documentation, judged by reading it)

### Requirement: E2E projects and isolation
Playwright SHALL run two projects, `desktop` (1280×800) and `phone` (390×844, touch, mobile). A test SHALL run in
`desktop` only unless its title carries `@phone` (phone only) or `@both` (both projects); a test that depends on the
phone layout or on touch (it calls `posture()`, reads `isMobile`, `hasTouch` or the project name, or sets a viewport
narrower than `POSTURE_SWITCH` in its body or through a file- or describe-level `test.use`, outside a `@nightly` size
matrix) SHALL carry one of the two tags, and no test SHALL carry both. Tags are title suffixes (pilot P4). A file SHALL
run in serial mode only where its scenario really is sequential, with the reason in a comment above the call. Each Playwright worker SHALL start its own built adapter-node server (`node build`,
from `$E2E_APP_DIR` when set) through the worker-scoped auto fixture in `e2e/fixtures.ts`, on port `$PORT` (default 4173)
plus its `workerIndex`, with `DATABASE_PATH=.e2e/<port>.db` (that file's `-wal`/`-shm` removed first) and
`FAKE_PROTON_DIR=.e2e/<port>-proton` (emptied first), `LM_TEST=1` and `PROTOCOL_HEADER=x-forwarded-proto`; it SHALL refuse
a port that already has a listener and SHALL poll `/healthz` until its own server answers before the worker's first test.
`baseURL` SHALL point at the worker's server, so `reset`, `seed`, `setClock` and the Proton test hooks reach only it, and
the fake Proton helpers SHALL use the worker's own fake dir. The config SHALL have no `webServer` block and every e2e test
file SHALL import `test` from `./fixtures`. Playwright SHALL use 3 workers in CI and 2 locally. Every e2e page load SHALL
wait for `html[data-hydrated]`, and every page SHALL start with reduced motion unless the test turns motion back on.

#### Scenario: Each worker gets its own server and database
- **WHEN** `npm run proof:full` runs with two workers
- **THEN** each test's server listens on `$PORT + workerIndex`, that server's database is `.e2e/<its port>.db`, its fake Proton dir is `.e2e/<its port>-proton`, the test's `request` reaches that server, and nothing is written under `data/`
- **proof:** e2e

#### Scenario: A replacement worker starts on its own port
- **WHEN** Playwright replaces a crashed worker and the new worker has `workerIndex` 3 while `PORT` is 4500
- **THEN** the fixture starts its server on 4503 with `.e2e/4503.db` and `.e2e/4503-proton`
- **proof:** unit

#### Scenario: A stale worker database is removed
- **WHEN** `.e2e/<port>.db`, `.e2e/<port>.db-wal`, `.e2e/<port>.db-shm` and a non-empty `.e2e/<port>-proton/` exist from an earlier run and the worker for that port starts
- **THEN** the three files are deleted and the fake dir is emptied before the server starts
- **proof:** unit

#### Scenario: Tests wait until the worker's server answers
- **WHEN** the fixture has started the server
- **THEN** it polls `/healthz` until it answers 200 before yielding, and when the server never answers within the timeout the worker fails with the server's output in the error
- **proof:** unit

#### Scenario: A taken port is refused
- **WHEN** a worker's port already has a listener, or the `/healthz` answer comes before the worker's own server has printed its listening line
- **THEN** the fixture fails naming the port and "already taken" in the first case, and in the second keeps waiting and fails with the server's output instead of testing against the foreign server
- **proof:** unit

#### Scenario: CI runs three workers, local runs two
- **WHEN** `playwright.config.ts` is loaded with `CI` set and without it
- **THEN** `workers` is 3 with `CI` set and 2 without
- **proof:** unit

#### Scenario: Every e2e file uses the worker fixture
- **WHEN** `playwright.config.ts` and every `e2e/*.test.ts` are read
- **THEN** the config has no `webServer` block, and every test file imports `test` from `./fixtures` and none imports `test` from `@playwright/test` or `./helpers`
- **proof:** unit

#### Scenario: Tests without a reset are safe side by side
- **WHEN** the whole suite runs with `--workers=3 --repeat-each=3`
- **THEN** every test passes in each round
- **proof:** manual (one-off suite property: the run is recorded in the contract unit's report and read at Gate 2)

#### Scenario: Tests that relied on another file's seed seed for themselves
- **WHEN** each e2e file without a `reset()` in `beforeEach` (`touch-ritual`, `a11y-floor`, `responsive`, `contract-copy`, `journey`, `runtime`, `smoke`) runs alone with `--workers=1`
- **THEN** it passes, because each of its tests resets and seeds what it needs
- **proof:** manual (one-off suite property: the per-file runs are recorded in the contract unit's report and read at Gate 2)

#### Scenario: Serial mode carries its reason
- **WHEN** every file under `e2e/` is read
- **THEN** each `test.describe.configure({ mode: 'serial' })` has a comment on the line above it
- **proof:** unit

#### Scenario: Untagged tests run on desktop only
- **WHEN** `playwright test --list` lists the suite
- **THEN** every test without `@phone` or `@both` in its title is listed under `desktop` and not under `phone`
- **proof:** unit

#### Scenario: Phone tests run on the phone only
- **WHEN** `playwright test --list` lists the suite
- **THEN** every test with `@phone` in its title is listed under `phone` and not under `desktop`
- **proof:** unit

#### Scenario: Tests tagged both run in both projects
- **WHEN** `playwright test --list` lists the suite
- **THEN** every test with `@both` in its title is listed once under `phone` and once under `desktop`
- **proof:** unit

#### Scenario: A phone-dependent test without a tag fails the guard
- **WHEN** the tag guard reads an e2e test that calls `posture()`, reads `isMobile`, `hasTouch` or the project name, or sets a viewport narrower than 768 (in its body or through a file- or describe-level `test.use`) outside a `@nightly` size matrix, and carries neither `@phone` nor `@both`
- **THEN** the guard fails and names the file and the test
- **proof:** unit

#### Scenario: A test tagged phone and both fails the guard
- **WHEN** the tag guard reads an e2e test whose title carries both `@phone` and `@both`
- **THEN** the guard fails and names the file and the test
- **proof:** unit

#### Scenario: A request-only test runs on desktop
- **WHEN** `playwright test --list` lists a test that uses only the `request` fixture
- **THEN** it is listed under `desktop` only
- **proof:** unit ("Scenario: Untagged tests run on desktop only")

#### Scenario: App is hydrated before tests interact
- **WHEN** a page is opened with `page.goto`, `reload`, `goBack` or `goForward`
- **THEN** the call resolves only after `html[data-hydrated]` is present
- **proof:** e2e

### Requirement: E2E failure diagnosis
In CI (`CI` set) Playwright SHALL retry a failed test once and keep its trace (`trace: 'retain-on-failure'`); locally it
SHALL not retry. A test that fails and then passes on its retry SHALL leave the run green and be reported as flaky; a test
that fails twice SHALL leave the run red.

#### Scenario: CI retries a failing e2e test once
- **WHEN** `playwright.config.ts` is loaded with `CI` set
- **THEN** `retries` is 1 and `use.trace` is `retain-on-failure`
- **proof:** unit

#### Scenario: Local e2e runs do not retry
- **WHEN** `playwright.config.ts` is loaded without `CI`
- **THEN** `retries` is 0
- **proof:** unit

#### Scenario: A test that passes on retry is flaky, not red
- **WHEN** a test that fails on its first attempt and passes on its second runs under the repo's CI retry setting
- **THEN** Playwright exits 0 and its JSON report marks the test `flaky`
- **proof:** unit

#### Scenario: A test red twice stays red
- **WHEN** a test that fails on both attempts runs under the repo's CI retry setting
- **THEN** Playwright exits non-zero and its JSON report marks the test `unexpected`
- **proof:** unit

### Requirement: E2E waits on conditions
E2E tests and helpers SHALL NOT use `waitForTimeout`, `networkidle` or a `setTimeout` sleep or timer (`new Promise((r) =>
setTimeout(r, n))`, a `setTimeout` race; `test.setTimeout` is not a wait); they SHALL wait with auto-waiting assertions,
`expect.poll` or a response wait. A check that something does not happen SHALL use the `stays` helper, which polls over an
explicit window. E2E tests SHALL NOT measure time with `Date.now` or `performance.now`. Tests that drive the server clock
SHALL set it with `setClock` after every `reset`, and then poll.

#### Scenario: No fixed waits in e2e
- **WHEN** every file under `e2e/` is read
- **THEN** none contains `waitForTimeout`, `networkidle` or a `setTimeout(` call other than `test.setTimeout(`
- **proof:** unit

#### Scenario: No wall-clock timing in e2e
- **WHEN** every file under `e2e/` is read
- **THEN** none calls `Date.now` or `performance.now`
- **proof:** unit

#### Scenario: Nothing-happens checks watch an explicit window
- **WHEN** a test asserts with `stays` that a locator keeps its state
- **THEN** the helper polls the condition over the window it is given and fails as soon as the state changes
- **proof:** e2e

### Requirement: Test tags and tiers
A test whose title carries `@smoke` SHALL be a critical journey or the tarball runtime test; a test whose title carries
`@nightly` SHALL be a long matrix test (four or more viewport sizes in a loop). No test SHALL carry both. Local
`proof:full` and `nightly.yml` run every test; the gate skips `@nightly`.

#### Scenario: Critical journeys are tagged smoke
- **WHEN** `playwright test --list --grep @smoke` lists the suite
- **THEN** it lists every test in `e2e/journey.test.ts`, `e2e/uni-journey.test.ts` and `e2e/project-journey.test.ts` and "Scenario: Built app serves a page in e2e"
- **proof:** unit

#### Scenario: A test tagged smoke and nightly fails the guard
- **WHEN** the tag guard reads an e2e test whose title carries both `@smoke` and `@nightly`
- **THEN** the guard fails and names the file and the test
- **proof:** unit

#### Scenario: Long matrix tests are tagged nightly
- **WHEN** the tag guard reads the suite and `playwright test --list` lists it with `--grep @nightly` and with `--grep-invert @nightly`
- **THEN** every test that loops over four or more viewport sizes carries `@nightly` and is listed only with `--grep @nightly`, and the overflow smoke is listed only with `--grep-invert @nightly`
- **proof:** unit

### Requirement: Component tests
Vitest SHALL run a second project, `component`, next to the node `unit` project: it SHALL render Svelte components in
Chromium through `vitest-browser-svelte` and `@vitest/browser-playwright` (versions in lockstep with the repo's `vitest`),
pick up `src/**/*.component.test.ts`, mock the `$app/*` modules a component imports (`src/lib/testing/component.ts`), and
run in `npm run test:unit`, so `proof` runs it. A component test SHALL NOT open the app database. The component project
SHALL stay under about one minute.

#### Scenario: Component tests run in Chromium in proof
- **WHEN** `npm run test:unit` runs
- **THEN** the verbose output lists the `component` project's tests as passed, and a component test reports a Chromium user agent and a rendered, clickable component
- **proof:** component

#### Scenario: A component that imports app modules renders with mocks
- **WHEN** a component test renders a component that imports from `$app/navigation` or `$app/state`
- **THEN** it renders with the mocked modules, and a call the component makes to the mocked navigation is recorded
- **proof:** component

#### Scenario: A Svelte transition completes in a component test
- **WHEN** a component test toggles an element that has a Svelte `transition:` off
- **THEN** the element is removed from the DOM once the transition ends, without a fixed wait
- **proof:** component

#### Scenario: The component project stays under a minute
- **WHEN** `npm run test:unit` runs after the last test group has moved
- **THEN** the `component` project's duration in the output is under about 60 s
- **proof:** manual (timing; read from the proof output at Gate 2)

### Requirement: Tests at the lowest tier
A scenario whose behaviour lives in one component SHALL be provable by a component test, one whose behaviour lives in a
server load, form action or pure function by a unit test; e2e SHALL keep journeys across pages, the runtime against the
tarball and behaviour that needs the whole app. An e2e file SHALL be deleted only after every scenario it proved has its
replacement passing in `proof` (or is removed with a reason in its unit's ledger) and the coverage comparison shows no
client line it covered left uncovered (or names the line and its replacement, or accepts it with a reason). Every
scenario's proof line SHALL name the tier that holds its test.

#### Scenario: A replaced e2e file is deleted only after its replacement covers it
- **WHEN** an e2e file listed in design.md → Test disposition has been deleted or trimmed
- **THEN** every scenario it proved names a component or unit test that passes in `proof`, a kept e2e test, or is removed with a reason in the unit's ledger, and `coverage.md` shows no client line of that file's coverage left uncovered without a named replacement or a reason
- **proof:** manual (cross-file evidence; Verify's scenario table and `coverage.md`, read at Gate 2)

#### Scenario: Journeys stay end to end
- **WHEN** `npm run proof:full` runs after the last group has moved
- **THEN** its list output still shows the tests of `journey`, `uni-journey`, `project-journey`, `navigation` and `runtime`
- **proof:** manual (suite structure; read from the proof:full list output at Gate 2)

#### Scenario: Every scenario of the change names a passing test
- **WHEN** Verify collects every scenario of this change's delta specs
- **THEN** each `unit`, `component` or `e2e` proof line finds its test passed in the proof output, and the scenario table shows no gap
- **proof:** manual (Verify's Layer 2 table in `verification.md`)

### Requirement: Coverage evidence
`npm run coverage` SHALL run the `unit` and `component` projects with `@vitest/coverage-v8` and write a per-file report.
`npm run coverage:e2e -- <e2e files>` SHALL build a separate sourcemapped build outside `build/`, run those e2e files
against it with Chromium JS coverage collected per test, and map it to source files; `scripts/coverage-diff.mjs` SHALL
list every `src/` line the first report covers and the second does not, by repo-relative path so baselines taken in
another worktree still compare. None of them SHALL run in CI, and the release build SHALL carry no sourcemaps.
Server-load code is not covered by client coverage; its replacements are judged by scenario mapping.

#### Scenario: Unit and component coverage per file
- **WHEN** `npm run coverage` runs
- **THEN** it writes a per-file report under `coverage/` that lists `.ts` and `.svelte` files under `src/lib/`
- **proof:** manual (measurement tool; run once at Gate 2)

#### Scenario: E2E client coverage comes from a sourcemapped measurement build
- **WHEN** `npm run coverage:e2e` runs for one e2e file
- **THEN** it builds outside `build/` with sourcemaps, runs that file against the measurement build and writes per-source-file client coverage
- **proof:** manual (needs a full build and e2e run; its output is in `coverage.md`)

#### Scenario: Raw Chromium coverage maps to source files
- **WHEN** the converter reads a recorded Chromium JS coverage file of a page served by the measurement build
- **THEN** it reports covered and uncovered lines per original `src/` file, not per bundled chunk
- **proof:** unit

#### Scenario: Coverage diff names lines lost by a replacement
- **WHEN** the diff script compares an e2e file's coverage with its replacement's coverage, and one line was covered only by the e2e file
- **THEN** it prints that source file and line and exits non-zero; with no such line it exits 0
- **proof:** unit

#### Scenario: Coverage baselines are path-independent
- **WHEN** the diff script compares two reports recorded in different worktrees of the repo
- **THEN** it matches files by their path relative to the repo root and reports no line as lost only because the absolute paths differ
- **proof:** unit

#### Scenario: The release build carries no sourcemaps
- **WHEN** `build/` is listed after `npm run build`
- **THEN** it holds no `.map` file
- **proof:** unit

#### Scenario: Coverage is not a CI gate
- **WHEN** every workflow under `.github/workflows/` is read
- **THEN** none runs `npm run coverage` or `npm run coverage:e2e`
- **proof:** unit

### Requirement: Harness declaration
`AGENTS.md` `## Harness` SHALL keep proof, proof-full, run, package, `ship: merge` and `release: tag` and be followed by
the e2e paragraph: the `desktop`/`phone` projects and the `@phone`/`@both` tags, the per-worker server fixture with
`.e2e/<port>.db` and `.e2e/<port>-proton` and the worker counts, CI retries and traces, `LM_TEST` and the per-server test
clock, the proxy header, the `data-hydrated` wait and reduced-motion default, no fixed waits (`stays`), reset-first, the
`@smoke`/`@nightly` tiers and `nightly.yml`, the `component` project and the coverage commands, and the port ranges (CI
4500, local units `5000 + 10·n`, `proof:full` under `flock ~/.cache/flow/proof-full.lock`). `README.md` SHALL list the
coverage commands and say neither runs in CI.

#### Scenario: Harness declares the e2e paragraph
- **WHEN** `AGENTS.md` is read
- **THEN** its `## Harness` section lists `proof`, `proof-full`, `run`, `package`, `ship: merge` and `release: tag`, and the e2e paragraph follows, naming the tags, the per-worker fixture, the worker counts, CI retries and traces, the tiers, the component project, the coverage commands and the ports
- **proof:** manual (documentation; checked by reading the file at Gate 2)

#### Scenario: README documents the coverage commands
- **WHEN** `README.md` is read
- **THEN** it explains `npm run coverage` and `npm run coverage:e2e`, says neither runs in CI, and describes the per-worker e2e ports and databases
- **proof:** manual (documentation; checked by reading the file at Gate 2)


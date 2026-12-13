## Why

Life-Manager's release is the push run in disguise: `ci.yml` runs the gate again on every merge to `main`, uploads the tarball, and `release.yml` waits for that run and publishes its artifact. The fleet change `ci-overhaul` in Homelab-Managment (`openspec/changes/ci-overhaul/`) removes the push run and moves the release build into `release.yml`. This sibling change carries the Life-Manager side; the fleet requirements (`app-release`, `ci-fleet`) live there and are pointed at, not restated.

## What Changes

- `release.yml`: `check-tag` (tag equals `v` + version, tagged commit is an ancestor of `origin/main`) → `build` (GitHub-hosted, own tarball) → `smoke` (boots the tarball, `/healthz` 200) → `publish` (same-run artifact, GitHub Release, GHCR image from the verified tarball) → `bump` unchanged.
- `scripts/release/check-tag.sh` and `scripts/release/smoke.sh`, tested by `scripts/release.test.ts`.
- `ci.yml` runs on `pull_request` only; `gate.yml` stops uploading `release-tarball`.
- `docs/release.md` and the README describe the tag → build → smoke → publish path.
- Specs: `release-artifact` and `ci-pipeline` lose every push-run requirement (deltas in this change). The runner picker, container and version bump are added to this change by the runner unit.

## Non-Goals

- The runner picker, the Playwright container and the version bump (runner unit, same change).
- Rulesets, Dependabot and repo settings (fleet change, Homelab-Managment).
- Changes to `npm run package`, the tarball layout or the app code.
- Any release or tag from this unit.

## Done criteria

- [ ] `openspec validate ci-overhaul --strict` is green in this repo.
- [ ] `release.yml` has no `gh run list`, no `run-id:` and no `actions: read`, and its jobs run on `ubuntu-24.04` only.
- [ ] `check-tag.sh` fails a mismatching tag and a tag off `origin/main`; `smoke.sh` fails a server that never answers `/healthz`.
- [ ] `ci.yml` has no `push` trigger and `gate.yml` uploads no `release-tarball`.
- [ ] `npm run proof` is green.

## Appetite

One session (the release half of the fleet change).

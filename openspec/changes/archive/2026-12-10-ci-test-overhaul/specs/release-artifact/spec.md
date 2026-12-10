## ADDED Requirements

### Requirement: Version 0.11.1
`package.json` and `package-lock.json` SHALL carry version 0.11.1 (a patch bump: the tarball's app code is unchanged and
the release proves the publish path after the check rename). After the change is merged and the `ci` push run on the
merge commit is green, tag `v0.11.1` SHALL be pushed so the release workflow publishes `life-manager-0.11.1.tgz` with its
sha256 and the Homelab bump PR is opened.

#### Scenario: Package and lockfile carry 0.11.1
- **WHEN** `package.json` and `package-lock.json` (root and `packages[""]`) are read
- **THEN** all three versions are "0.11.1"
- **proof:** unit

#### Scenario: Release v0.11.1 published
- **WHEN** tag `v0.11.1` is pushed on the merged `main`
- **THEN** `check-tag` finds the `ci` push run of the merge commit (whose job is now `build-and-test`), `publish` creates the GitHub release v0.11.1 holding `life-manager-0.11.1.tgz` and its `.sha256`, and `bump` opens the Homelab pin PR
- **proof:** manual (runs on GitHub after the ship-time tag push; the release run is watched to green)

## REMOVED Requirements

### Requirement: Version 0.11.0
**Reason**: Superseded by "Version 0.11.1"; the release of this change bumps the patch version.
**Migration**: `scripts/version.test.ts` is retitled to "Scenario: Package and lockfile carry 0.11.1"; `v0.11.0` stays published.

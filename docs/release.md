# Release

## Cutting a release

1. Bump `version` in `package.json` and in `package-lock.json` (root and `packages[""]`) in the change itself:
   feature → minor, fix or tweak → patch.
2. Merge to `main`. No `ci` run starts on the merge commit; the PR's `checks / build-and-test` was the gate.
3. Tag the merge commit and push only that tag:

       git fetch
       git tag -a v<version> <merge-sha> -m "v<version>"
       git push origin v<version>

4. `release.yml` runs, all on `ubuntu-24.04`: `check-tag` (`scripts/release/check-tag.sh`: the tag equals `v` +
   `package.json` version and the tagged commit is an ancestor of `origin/main`), `build` (`npm ci`, `npm run package`,
   checksum, uploads `release-tarball` in the same run), `smoke` (`scripts/release/smoke.sh` boots the unpacked tarball
   with a temp `DATABASE_PATH` and needs `/healthz` 200 within 60 s), `publish` (that tarball and its `.sha256` as a
   GitHub release with provenance attestation, then the GHCR image built from the verified tarball), `bump` (opens
   the pin PR in Homelab-Managment, see its `docs/release-bump.md`).

A failed `check-tag`, `build` or `smoke` publishes nothing. Fix the cause, then delete the tag and push it again
(only after Rue's go); a tag that already has a release fails at `gh release create --verify-tag`.

## CI checks and runners

The required checks on `main` are `checks / build-and-test` (caller job `checks` in `ci.yml`, job `build-and-test` in
`gate.yml`) and the three `security-baseline / …` jobs. `ci` runs on pull requests only; its `pick` job chooses
`["self-hosted","homelab-check"]` when the homelab runner is idle and `ubuntu-24.04` when it is busy, offline or missing; nothing runs on a push to `main`. A red run uploads `playwright-report/` and `test-results/` (traces) as the `playwright-report` artifact.

`nightly.yml` (02:47, or `gh workflow run nightly.yml --ref main`) runs every e2e test including `@nightly` on
the runner its own `pick` job chooses (homelab when idle, else hosted). A red nightly only shows in the Actions tab.

The homelab runner instances share one network namespace and each gets `PORT=4173+index`. Life-Manager's CI pins
`PORT=4500` (workers 4500–4502, a worker replaced after a retry takes 4503 and up; runtime servers 5500–5502, a replaced worker's runtime server 5503 and up), the other repos use 4600, 4700 and 4800. Local units run e2e
with `PORT=5000 + 10·n`, under `flock ~/.cache/flow/proof-full.lock`.

## The `main` ruleset

Ruleset `24460686` of `Rue-Asha/Life-Manager`. `ruleset-after.json` (write it outside the repo):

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

`ruleset-before.json` is identical, with `"context": "ci / ci"` in place of `checks / build-and-test` (the before state).

## Post-merge checklist

Every ⚠ step leaves the machine and runs only on Rue's go, in this order.

1. ⚠ **Ruleset swap, right before the merge.** Precondition: the PR shows `checks / build-and-test` green. `gh` must be
   logged in as Rue with the classic `repo` scope (a fine-grained token needs "Administration: write").
   GET before (expect `ci / ci`):

       gh api repos/Rue-Asha/Life-Manager/rulesets/24460686 --jq '.rules[] | select(.type=="required_status_checks") | .parameters.required_status_checks'

   PUT the JSON above:

       gh api -X PUT repos/Rue-Asha/Life-Manager/rulesets/24460686 --input ruleset-after.json

   GET after (same command as before) must list the four contexts above and no `ci / ci`. If the PUT fails or the GET
   disagrees: do not merge; restore with the same PUT using `ruleset-before.json`.
2. ⚠ Merge: `gh pr merge <n> --merge` (no squash, no `--delete-branch`). The merge starts no `ci` run.
3. ⚠ Tag and release watch:

       git fetch
       git tag -a v0.11.3 <merge-sha> -m "v0.11.3"
       git push origin v0.11.3
       gh run list --workflow release.yml --branch v0.11.3
       gh run watch <run-id> --exit-status

   `check-tag`, `build`, `smoke`, `publish` and `bump` must be green and the release must hold `life-manager-0.11.3.tgz` and its
   `.sha256`. If `check-tag` or `smoke` fails, that is a finding to fix, not a reason to retag.
4. ⚠ Nightly dispatch: `gh workflow run nightly.yml --ref main`, then watch it green; its list output shows the
   `@nightly` tests passed.
5. ⚠ Speed measurement (read-only, later): after 5 PR runs on homelab that did not overlap with the other repos' PRs,
   read the e2e step durations with `gh run view <id> --json jobs` and report the median (target ≤ 400 s) and the run
   p90 (≤ 20 min). Above target: next lever is the split-off moves, then `workers: 2`.
6. Re-run or rebase the open PRs, including dependabot's, so they report `checks / build-and-test`.

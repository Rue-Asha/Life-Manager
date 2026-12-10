# Release

## Cutting a release

1. Bump `version` in `package.json` and in `package-lock.json` (root and `packages[""]`) in the change itself:
   feature → minor, fix or tweak → patch.
2. Merge to `main`. The push run of `ci.yml` runs the gate (`checks / build-and-test`) on `ubuntu-24.04`, builds the
   tarball once and uploads it as the `release-tarball` artifact.
3. Tag the merge commit and push only that tag:

       git fetch
       git tag -a v<version> <merge-sha> -m "v<version>"
       git push origin v<version>

4. `release.yml` runs: `check-tag` (tag equals `v` + `package.json` version, the `ci` push run on that commit passed,
   its artifact has not expired), `publish` (the tested tarball and its `.sha256` as a GitHub release with provenance
   attestation, no rebuild), `bump` (opens the pin PR in Homelab-Managment, see its `docs/release-bump.md`).
   `check-tag` finds the push run with `--workflow ci.yml`, not by check name.

The artifact expires after 90 days. If `check-tag` says it is missing or expired, rerun the `ci` push run
(`gh run rerun <run-id>`) and push the tag again (delete and re-push the tag only after Rue's go).

## CI checks and runners

The required checks on `main` are `checks / build-and-test` (caller job `checks` in `ci.yml`, job `build-and-test` in
`gate.yml`) and the three `security-baseline / …` jobs. PR runs go to `["self-hosted","homelab-check"]`, push runs to
`ubuntu-24.04`. A red run uploads `playwright-report/` and `test-results/` (traces) as the `playwright-report` artifact.

`nightly.yml` (02:47, or `gh workflow run nightly.yml --ref main`) runs every e2e test including `@nightly` on
`homelab-check`. A red nightly only shows in the Actions tab.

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
2. ⚠ Merge: `gh pr merge <n> --merge` (no squash, no `--delete-branch`). Wait for the `ci` push run on the merge commit
   (`ubuntu-24.04`, job `build-and-test`) to finish green.
3. ⚠ Tag and release watch:

       git fetch
       git tag -a v0.11.1 <merge-sha> -m "v0.11.1"
       git push origin v0.11.1
       gh run list --workflow release.yml --branch v0.11.1
       gh run watch <run-id> --exit-status

   `check-tag`, `publish` and `bump` must be green and the release must hold `life-manager-0.11.1.tgz` and its
   `.sha256`. If `check-tag` does not find the push run, that is a finding to fix, not a reason to retag.
4. ⚠ Nightly dispatch: `gh workflow run nightly.yml --ref main`, then watch it green; its list output shows the
   `@nightly` tests passed.
5. ⚠ Speed measurement (read-only, later): after 5 PR runs on homelab that did not overlap with the other repos' PRs,
   read the e2e step durations with `gh run view <id> --json jobs` and report the median (target ≤ 400 s) and the run
   p90 (≤ 20 min). Above target: next lever is the split-off moves, then `workers: 2`.
6. Re-run or rebase the open PRs, including dependabot's, so they report `checks / build-and-test`.

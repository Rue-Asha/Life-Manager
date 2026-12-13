#!/usr/bin/env bash
# Usage: check-tag.sh <tag> <sha>, run from the repo root after `git fetch --no-tags origin main`.
set -euo pipefail

tag=${1:?usage: check-tag.sh <tag> <sha>}
sha=${2:?usage: check-tag.sh <tag> <sha>}

version=$(jq -r .version package.json)
if [ "$tag" != "v$version" ]; then
  echo "check-tag: $tag does not match package.json version $version" >&2
  exit 1
fi

if ! git merge-base --is-ancestor "$sha" origin/main; then
  echo "check-tag: $tag ($sha) is not on origin/main" >&2
  exit 1
fi

echo "check-tag: $tag ($sha) is on origin/main"

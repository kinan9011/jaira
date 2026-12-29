#!/usr/bin/env bash
# Fetches the release tags of the main repository into this clone, for a job
# that needs them: the manifest check compares every release, and goreleaser
# starts its changelog at the one before. A tag that HEAD does not contain yet
# is dropped again, since its files are not in this tree's manifest.
#
# This fork does not hold those tags itself, and they must never be pushed to
# it: a pushed v* tag starts release.yaml. Needs a full clone; run it in CI, or
# expect it to remove local tags that are not merged into HEAD.
set -euo pipefail
git fetch --quiet --no-tags https://github.com/BeMuCa/jaira.git '+refs/tags/v*:refs/upstream-tags/v*'
# A tag of the same name in this fork stays: it names the release built here.
git for-each-ref --format='%(refname:lstrip=2) %(objectname)' refs/upstream-tags | while read -r tag sha; do
	git rev-parse --quiet --verify "refs/tags/$tag" >/dev/null || git update-ref "refs/tags/$tag" "$sha"
done
git tag --list 'v*' --no-merged HEAD | xargs -r git tag -d

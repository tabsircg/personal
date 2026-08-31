#!/usr/bin/env bash
set -uo pipefail

readonly IN_SYNC=0
readonly OUT_OF_SYNC=1

pkg="packages/analytics"
manifest="$pkg/package.json"

base="${1:-}"
head="${2:-HEAD}"

if [ -z "$base" ]; then
  echo "usage: analytics-version-guard.sh <base-sha> [head-sha]" >&2
  exit $OUT_OF_SYNC
fi

cd "$(git rev-parse --show-toplevel)" || exit $OUT_OF_SYNC

version_at() {
  git show "$1:$manifest" 2>/dev/null |
    sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' |
    head -1
}

now="$(version_at "$head")"
if [ -z "$now" ]; then
  echo "analytics guard: cannot read a version from ${head}:${manifest}" >&2
  exit $OUT_OF_SYNC
fi

if git cat-file -e "${base}^{commit}" 2>/dev/null; then
  published=(
    "$pkg"
    ":(exclude)${pkg}/*.md"
    ":(exclude)${pkg}/**/*.test.ts"
  )
  was="$(version_at "$base")"

  if ! git diff --quiet "$base" "$head" -- "${published[@]}"; then
    if [ -n "$was" ] && [ "$was" = "$now" ]; then
      {
        echo "@tabsircg/analytics source changed but version is still ${now}."
        echo
        git diff --stat "$base" "$head" -- "${published[@]}"
        echo
        echo "The portfolio loads this package from unpkg, so an unpublished change never reaches the site."
        echo "Bump ${manifest}, then run: pnpm release:analytics"
      } >&2
      exit $OUT_OF_SYNC
    fi
  fi
fi

lookup="$(npm view "@tabsircg/analytics@${now}" version 2>&1)"

if printf '%s' "$lookup" | grep -q "^${now}$"; then
  exit $IN_SYNC
fi

if printf '%s' "$lookup" | grep -q 'E404'; then
  {
    echo "@tabsircg/analytics@${now} is not on npm."
    echo
    echo "The portfolio loads the published package from unpkg, so this version has to exist"
    echo "before the push means anything. Run:"
    echo
    echo "    pnpm release:analytics"
  } >&2
  exit $OUT_OF_SYNC
fi

echo "analytics guard: could not reach the npm registry, skipping the published-version check" >&2
exit $IN_SYNC

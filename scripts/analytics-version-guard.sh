#!/usr/bin/env bash
set -uo pipefail

readonly IN_SYNC=0
readonly NEEDS_BUMP=1

pkg="packages/analytics"
manifest="$pkg/package.json"

base="${1:-}"
head="${2:-HEAD}"

if [ -z "$base" ]; then
  echo "usage: analytics-version-guard.sh <base-sha> [head-sha]" >&2
  exit $NEEDS_BUMP
fi

cd "$(git rev-parse --show-toplevel)" || exit $NEEDS_BUMP

if ! git cat-file -e "${base}^{commit}" 2>/dev/null; then
  echo "analytics guard: base ${base} is not in this clone, cannot compare" >&2
  echo false
  exit $IN_SYNC
fi

published=(
  "$pkg"
  ":(exclude)${pkg}/*.md"
  ":(exclude)${pkg}/**/*.test.ts"
)

if git diff --quiet "$base" "$head" -- "${published[@]}"; then
  echo false
  exit $IN_SYNC
fi

version_at() {
  git show "$1:$manifest" 2>/dev/null |
    sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' |
    head -1
}

was="$(version_at "$base")"
now="$(version_at "$head")"

if [ -n "$was" ] && [ "$was" = "$now" ]; then
  {
    echo "analytics guard: @tabsircg/analytics source changed but version is still ${now}."
    echo
    git diff --stat "$base" "$head" -- "${published[@]}"
    echo
    echo "The portfolio loads this package from unpkg, so an unpublished change never reaches the site."
    echo "Bump ${manifest} and push again; CI publishes the new version to npm."
  } >&2
  exit $NEEDS_BUMP
fi

echo true
exit $IN_SYNC

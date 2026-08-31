#!/usr/bin/env bash
set -uo pipefail

readonly SKIP_BUILD=0
readonly RUN_BUILD=1

app="${1:-}"
if [ -z "$app" ]; then
  echo "usage: vercel-should-build.sh <admin|portfolio>" >&2
  exit $RUN_BUILD
fi

watch=(
  ./
  ../../packages/schemas
  ../../pnpm-lock.yaml
  ../../pnpm-workspace.yaml
  ../../package.json
)
exclude=(
  ':(exclude)*.md'
  ':(exclude).claude'
  ':(exclude)../../packages/schemas/*.md'
)

if [ "$app" = "admin" ]; then
  watch+=(../../packages/analytics)
  exclude+=(
    ':(exclude)src/test'
    ':(exclude)../../packages/analytics/*.md'
    ':(exclude)../../packages/analytics/**/*.test.ts'
  )
fi

base="${VERCEL_GIT_PREVIOUS_SHA:-}"
[ -n "$base" ] || exit $RUN_BUILD

has_base() { git cat-file -e "${base}^{commit}" 2>/dev/null; }

has_base || git fetch --quiet --deepen=500 origin 2>/dev/null || true
has_base || exit $RUN_BUILD

if git diff --quiet "$base" HEAD -- "${watch[@]}" "${exclude[@]}"; then
  exit $SKIP_BUILD
fi

exit $RUN_BUILD

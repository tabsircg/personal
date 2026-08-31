#!/usr/bin/env bash
set -uo pipefail

readonly SETTLED=0
readonly BLOCKED=1

app="apps/analytics-worker"
name="analytics-backend"

base="${1:-}"
head="${2:-HEAD}"

if [ -z "$base" ]; then
  echo "usage: deploy-worker.sh <base-sha> [head-sha]" >&2
  exit $BLOCKED
fi

cd "$(git rev-parse --show-toplevel)" || exit $BLOCKED

config=(
  "$app/wrangler.toml"
  "$app/package.json"
  "$app/tsconfig.json"
)

has_base() { git cat-file -e "${base}^{commit}" 2>/dev/null; }

locked_deps() {
  git show "$1:pnpm-lock.yaml" 2>/dev/null | awk '
    /^  [^ ]/ { keep = ($0 ~ /^  (apps\/analytics-worker|packages\/schemas):$/) }
    keep { print }
  '
}

deps_changed() {
  [ "$(locked_deps "$base")" != "$(locked_deps "$head")" ]
}

unchanged_under() {
  has_base && git diff --quiet "$base" "$head" -- "$@" && ! deps_changed
}

if unchanged_under "$app" packages/schemas; then
  exit $SETTLED
fi

import_graph() {
  local entry meta status
  entry="$(sed -n 's/^main[[:space:]]*=[[:space:]]*"\([^"]*\)".*/\1/p' "$app/wrangler.toml" | head -1)"
  [ -n "$entry" ] || return 1

  meta="$(mktemp)"
  if ! (cd "$app" && npx --no-install esbuild "$entry" --bundle --format=esm \
    --platform=browser --outfile=/dev/null --metafile="$meta") >/dev/null 2>&1; then
    rm -f "$meta"
    return 1
  fi

  node -e '
    const fs = require("fs");
    const path = require("path");
    const [meta, appDir] = process.argv.slice(1);
    const inputs = Object.keys(JSON.parse(fs.readFileSync(meta, "utf8")).inputs);
    for (const input of inputs) {
      if (input.includes("node_modules")) continue;
      console.log(path.normalize(path.join(appDir, input)));
    }
  ' "$meta" "$app"
  status=$?

  rm -f "$meta"
  return $status
}

watch=("${config[@]}")
graph="$(import_graph)"

if [ -n "$graph" ]; then
  while IFS= read -r file; do
    watch+=("$file")
  done <<<"$graph"

  if unchanged_under "${watch[@]}"; then
    exit $SETTLED
  fi
fi

changed="$(has_base && git diff --name-only "$base" "$head" -- "${watch[@]}")"
[ -n "$graph" ] || changed="${changed}${changed:+$'\n'}  (import graph unresolved, deploying to be safe)"
deps_changed && changed="${changed}${changed:+$'\n'}pnpm-lock.yaml (the worker's locked dependencies)"
[ -n "$changed" ] || changed="(no pushed base to compare against)"

if [ "$(git rev-parse HEAD)" != "$(git rev-parse "$head")" ]; then
  {
    echo "$name is being pushed from a commit that is not checked out."
    echo "wrangler deploys the working tree, so it would ship something other than what you push."
    echo "Check out ${head} and push again."
  } >&2
  exit $BLOCKED
fi

dirty="$(git status --porcelain -- "$app" packages/schemas)"
if [ -n "$dirty" ]; then
  {
    echo "$name needs a deploy but its source has uncommitted changes:"
    echo
    printf '%s\n' "$dirty"
    echo
    echo "wrangler deploys the working tree, so Cloudflare would end up running code that is not"
    echo "in the commit you are pushing. Commit or stash first."
  } >&2
  exit $BLOCKED
fi

if ! npx --no-install wrangler whoami >/dev/null 2>&1; then
  {
    echo "$name needs a deploy but wrangler is not authenticated."
    echo "Run: npx wrangler login"
  } >&2
  exit $BLOCKED
fi

{
  echo "${name}: deploying, because these changed"
  printf '%s\n' "$changed" | sed 's/^/  /'
} >&2

if ! pnpm --filter "$name" tc; then
  echo "$name does not typecheck, refusing to deploy." >&2
  exit $BLOCKED
fi

if ! pnpm --filter "$name" test; then
  echo "$name has failing tests, refusing to deploy." >&2
  exit $BLOCKED
fi

if ! (cd "$app" && npx --no-install wrangler deploy); then
  echo "$name deploy failed, so the push is blocked to keep git and Cloudflare in step." >&2
  exit $BLOCKED
fi

exit $SETTLED

#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

pkg="packages/analytics"
name="@tabsircg/analytics"
version="$(node -p "require('./$pkg/package.json').version")"

if npm view "${name}@${version}" version >/dev/null 2>&1; then
  echo "${name}@${version} is already on npm, nothing to release."
  exit 0
fi

if ! npm whoami >/dev/null 2>&1; then
  {
    echo "npm rejected the stored credentials. The token in ~/.npmrc is missing or expired."
    echo "Replace it with:"
    echo
    echo "    npm config set //registry.npmjs.org/:_authToken <token>"
  } >&2
  exit 1
fi

pnpm --filter "$name" tc
pnpm --filter "$name" test
pnpm --filter "$name" build

staging="$(mktemp -d)"
trap 'rm -rf "$staging"' EXIT
pnpm --filter "$name" pack --pack-destination "$staging"
npm publish "${staging}/tabsircg-analytics-${version}.tgz" --access public \
  ${NPM_OTP:+--otp="$NPM_OTP"}

echo "Waiting for unpkg to serve ${version}"
for _ in $(seq 1 30); do
  resolved="$(curl -sI "https://unpkg.com/@tabsircg/analytics@2/dist/cgd.js" |
    sed -n 's/^[Ll]ocation:[[:space:]]*//p' | tr -d '\r')"
  case "$resolved" in
    */@tabsircg/analytics@"$version"/*)
      echo "unpkg @2 -> ${version}"
      exit 0
      ;;
  esac
  sleep 10
done

echo "Published, but unpkg still serves '${resolved}'. It usually catches up within minutes." >&2
exit 1

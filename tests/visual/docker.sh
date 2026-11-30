#!/usr/bin/env bash
# Runs the visual suite in the official Playwright image pinned to the installed @playwright/test
# version. Baselines are only generated and compared here (design.md D12).
set -euo pipefail

cd "$(dirname "$0")/../.."
VERSION="$(bun -e "console.log(require('./package.json').devDependencies['@playwright/test'])")"
IMAGE="mcr.microsoft.com/playwright:v${VERSION}-noble"

docker run --rm --ipc=host \
  -v "$PWD:/work" -w /work \
  -e CI=1 \
  -e HOST_UID="$(id -u)" \
  -e HOST_GID="$(id -g)" \
  "$IMAGE" \
  bash -c 'apt-get update -qq >/dev/null && apt-get install -y -qq unzip >/dev/null && curl -fsSL https://bun.sh/install | bash >/dev/null 2>&1 && export PATH="$HOME/.bun/bin:$PATH" && bun install --frozen-lockfile && bun run build && bun run build-storybook && bun run test:visual "$@"; status=$?; chown -R "$HOST_UID:$HOST_GID" /work; exit $status' -- "$@"

#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# Keep production dependency manifest and lockfile intact during initial isolated integration.
npm ci
npm install --no-save --package-lock=false storybook@10.6.10 @storybook/react-vite@10.6.10 @storybook/addon-docs@10.6.10
case "${1:-dev}" in
  dev) npx --no-install storybook dev -p 6006 ;;
  build) npx --no-install storybook build -o storybook-static ;;
  *) echo 'Usage: bash scripts/storybook.sh [dev|build]' >&2; exit 2 ;;
esac

#!/usr/bin/env bash
set -euo pipefail

# Load deployment configuration
if [ ! -f ".deploy.config" ]; then
  echo "Error: .deploy.config file not found!"
  echo "Please create .deploy.config with HOST and APP_DIR variables."
  exit 1
fi

source .deploy.config

if [[ "$HOST" != ecore || "$APP_DIR" != /srv/esite ]]; then
  echo "Expected HOST=ecore and APP_DIR=/srv/esite in .deploy.config" >&2
  exit 1
fi

echo "Building locally..."
yarn install --frozen-lockfile
yarn build

echo "Syncing to server..."
rsync -avz --chmod=D755,F644 --delete \
  --exclude='.git' \
  --exclude='.svelte-kit' \
  --exclude='build/client/__MACOSX' \
  --exclude='build/**/*.map' \
  build \
  package.json \
  "$HOST:$APP_DIR/"

echo "Restarting application..."
ssh "$HOST" 'systemctl restart esite && systemctl is-active --quiet esite'

echo "Deployed!"

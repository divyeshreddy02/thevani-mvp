#!/usr/bin/env bash
set -e
if [ -f package.json ]; then
  echo "Installing JS deps..."
  if [ -f yarn.lock ]; then
    yarn install
  else
    npm install
  fi
fi
echo "Done post-create."

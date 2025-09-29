#!/usr/bin/env bash
set -euo pipefail
sudo chown -R "$USER":staff ~/.npm || true
printf "legacy-peer-deps=true\nfund=false\naudit=false\n" > .npmrc
rm -rf node_modules package-lock.json
npm cache clean --force || true
npm i --legacy-peer-deps
npx next --version
echo "OK. Start with: npm run dev"

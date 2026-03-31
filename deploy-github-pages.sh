#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   ./deploy-github-pages.sh <repo-dir> <git-remote-url>
# Example:
#   ./deploy-github-pages.sh . git@github.com:yourname/enshi-travel.git

REPO_DIR="${1:-.}"
REMOTE_URL="${2:-}"

if [[ -z "$REMOTE_URL" ]]; then
  echo "Usage: $0 <repo-dir> <git-remote-url>" >&2
  exit 1
fi

cd "$REPO_DIR"

if [[ ! -d .git ]]; then
  git init
fi

git add .
git commit -m "Deploy Enshi travel H5" || true

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

git branch -M main
git push -u origin main

echo "Done. Enable GitHub Pages in repository settings."

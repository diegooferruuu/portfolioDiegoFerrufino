#!/usr/bin/env bash
# Builds the site on this computer, uploads it to ~/portfolio on the server and
# makes sure its container is running. It never touches the shared Caddy.
#
#   ./deploy/deploy.sh            uses the "oracle" host from ~/.ssh/config
#   ./deploy/deploy.sh user@ip    uses another host
set -euo pipefail

HOST="${1:-oracle}"
BUILD_DIR="dist/portfolio/browser"

cd "$(dirname "$0")/.."

echo "==> Building"
rm -rf dist
npm run build:prod

# Never sync a broken build: --delete would empty the live site.
[ -s "$BUILD_DIR/index.html" ] || { echo "Build failed: $BUILD_DIR/index.html is missing" >&2; exit 1; }

echo "==> Uploading to $HOST:~/portfolio"
ssh "$HOST" 'mkdir -p ~/portfolio/site ~/portfolio/nginx'
rsync -az deploy/server/ "$HOST:portfolio/"
rsync -az --delete --exclude .DS_Store "$BUILD_DIR/" "$HOST:portfolio/site/"

echo "==> Starting"
ssh "$HOST" 'bash -s' <<'REMOTE'
set -euo pipefail
cd ~/portfolio
docker compose up -d
docker compose exec -T portfolio-web nginx -t
docker compose exec -T portfolio-web nginx -s reload
sleep 1
curl -fsS -o /dev/null http://127.0.0.1:18490/
REMOTE

echo "==> Done"

#!/usr/bin/env bash
set -euo pipefail

BACKEND_IMG="job-tracker-backend"
FRONTEND_IMG="job-tracker-frontend"

# 1. Save current images for rollback (if they exist)
HAS_PREV=0
if docker image inspect "${BACKEND_IMG}:latest" >/dev/null 2>&1 && docker image inspect "${FRONTEND_IMG}:latest" >/dev/null 2>&1; then
  docker tag "${BACKEND_IMG}:latest" "${BACKEND_IMG}:rollback"
  docker tag "${FRONTEND_IMG}:latest" "${FRONTEND_IMG}:rollback"
  HAS_PREV=1
fi

rollback() {
  echo "Health check failed — rolling back..."
  if [ "$HAS_PREV" -eq 1 ]; then
    docker tag "${BACKEND_IMG}:rollback" "${BACKEND_IMG}:latest"
    docker tag "${FRONTEND_IMG}:rollback" "${FRONTEND_IMG}:latest"
    docker compose up -d --no-build
  fi
  exit 1
}

# 2. Build & start new containers
docker compose build
docker compose up -d --no-deps backend frontend

# 3. Post-deploy /health check (retries)
OK=0
for i in $(seq 1 12); do
  if curl -fsS "http://127.0.0.1:3000/health" | grep -q '"success":true'; then
    OK=1
    break
  fi
  sleep 5
done

if [ "$OK" -ne 1 ]; then
  rollback
fi

echo "Deploy healthy on /health"
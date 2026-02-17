#!/usr/bin/env bash
set -euo pipefail

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is not installed or not in PATH."
  echo "Install Docker Desktop: https://www.docker.com/products/docker-desktop/"
  exit 1
fi

if ! docker compose version >/dev/null 2>&1; then
  echo "Docker Compose is not available."
  echo "Install/upgrade Docker Desktop (includes Compose): https://www.docker.com/products/docker-desktop/"
  exit 1
fi

if ! command -v bun >/dev/null 2>&1; then
  echo "Bun is not installed or not in PATH."
  echo "Install Bun: https://bun.sh/docs/installation"
  exit 1
fi

echo "Starting PostgreSQL container..."
docker compose up -d database

echo "Generating Prisma client..."
bunx prisma generate

echo "Applying Prisma migrations (deploy)..."
if ! bunx prisma migrate deploy; then
  echo "migrate deploy failed, trying db push..."
  bunx prisma db push
fi

echo "Starting server..."
bun run dev

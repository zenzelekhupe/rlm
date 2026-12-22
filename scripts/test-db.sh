#!/usr/bin/env bash
# Runs the access-control tests against the local Supabase database. Everything is rolled back.
set -euo pipefail
cd "$(dirname "$0")/.."
file=tests/db/security.sql
if command -v psql >/dev/null; then
  psql "${DATABASE_URL:-postgresql://postgres:postgres@127.0.0.1:54322/postgres}" -qAt -v ON_ERROR_STOP=1 -f "$file"
else
  docker exec -i "$(docker ps -qf name=supabase_db)" psql -U postgres -qAt -v ON_ERROR_STOP=1 < "$file"
fi

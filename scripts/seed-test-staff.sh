#!/usr/bin/env bash
# Local development only: one account per role, all with the password in STAFF_PASSWORD.
set -euo pipefail
cd "$(dirname "$0")/.."
grep -q 'NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1' .env.local || { echo "Refusing to run: .env.local does not point to local Supabase" >&2; exit 1; }
export STAFF_PASSWORD="${STAFF_PASSWORD:-LocalTest2026pass}"
create() { node --env-file=.env.local scripts/create-staff.mjs --keep-password --email "$1@rlm.test" --name "$2" --role "$3" ${4:+--department "$4"}; }
create admin "Test Administrator" super_admin
create manager "Test Municipal Manager" municipal_manager
create comms "Test Communications" communications_officer
create hr "Test HR" hr_officer
create scm "Test SCM" scm_officer
create water "Test Technical Manager" department_manager DTIS
create care "Test Care Agent" customer_care_agent

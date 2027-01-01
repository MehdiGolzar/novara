#!/usr/bin/env bash
set -euo pipefail

# Ignore developer settings, overrides and any default Compose project.
unset COMPOSE_FILE COMPOSE_PROJECT_NAME COMPOSE_ENV_FILES COMPOSE_PROFILES
project="novara-ci-$(openssl rand -hex 16)"
export NOVARA_DB_USER=novara_ci NOVARA_DB_NAME=novara_ci NOVARA_DB_PORT=55432
export NOVARA_DB_PASSWORD
NOVARA_DB_PASSWORD=$(openssl rand -hex 32)
compose=(docker compose --env-file /dev/null -f compose.yaml -p "$project")

# Refuse to take ownership of any pre-existing container, network or volume.
label="label=com.docker.compose.project=$project"
containers=$(docker container ls -aq --filter "$label")
networks=$(docker network ls -q --filter "$label")
volumes=$(docker volume ls -q --filter "$label")
named_volume=$(docker volume ls -q --filter "name=${project}_postgres_data")
test -z "$containers$networks$volumes$named_volume"

cleanup() {
  local status=$?
  trap - EXIT
  # The project name is random and its resources were absent before startup.
  "${compose[@]}" down --volumes || exit 1
  exit "$status"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

"${compose[@]}" config --quiet
"${compose[@]}" up -d --wait --wait-timeout 90 postgres
container=$("${compose[@]}" ps -q postgres)
test "$(docker inspect --format '{{.State.Health.Status}}' "$container")" = healthy
echo 'PostgreSQL is healthy'

# TCP exercises host authentication rather than the local Unix socket.
"${compose[@]}" exec -T postgres sh -eu -c '
  query() {
    psql -X -w -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Atqc "SELECT 1"
  }
  export PGPASSWORD="$POSTGRES_PASSWORD"
  value=$(query)
  test "$value" = 1
  echo "Authenticated SELECT 1 passed"
  export PGPASSWORD=invalid-ci-password
  if result=$(query 2>&1); then
    echo "Unexpected authentication success" >&2
    exit 1
  fi
  case "$result" in
    *"password authentication failed"*) echo "Wrong password rejected" ;;
    *) echo "Expected a password authentication error" >&2; exit 1 ;;
  esac
'

#!/usr/bin/env bash
# Usage: smoke.sh <unpacked tarball dir>. Env: SMOKE_PORT (default 3000), SMOKE_TIMEOUT seconds (default 60).
set -uo pipefail

dir=${1:?usage: smoke.sh <dir>}
port=${SMOKE_PORT:-3000}
timeout=${SMOKE_TIMEOUT:-60}

work=$(mktemp -d)
log=$work/server.log
pid=

stop() {
  [ -n "$pid" ] && kill "$pid" 2>/dev/null && wait "$pid" 2>/dev/null
  rm -rf "$work"
}
trap stop EXIT

fail() {
  echo "smoke: $1" >&2
  echo "--- server log ---" >&2
  cat "$log" >&2
  exit 1
}

cd "$dir" || exit 1
PORT=$port HOST=127.0.0.1 DATABASE_PATH=$work/smoke.db node build >"$log" 2>&1 &
pid=$!

while [ "$SECONDS" -lt "$timeout" ]; do
  kill -0 "$pid" 2>/dev/null || fail "server exited before /healthz answered"
  if [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 2 "http://127.0.0.1:$port/healthz")" = 200 ]; then
    echo "smoke: ok, /healthz answered 200 on port $port"
    exit 0
  fi
  sleep 0.5
done
fail "/healthz did not answer 200 within ${timeout}s"

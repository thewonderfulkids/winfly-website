#!/bin/bash
set -Eeuo pipefail
umask 077
BASE="$HOME/winfly-deploy"
APP="$HOME/apps/winfly-preview"
TOKEN_FILE="$HOME/.config/winfly-deploy/github.token"
API="https://api.github.com/repos/thewonderfulkids/winfly-website"
mkdir -p "$BASE/backups"
exec 9>"$BASE/preview.lock"
flock -n 9 || exit 0
WORK=$(mktemp -d "$BASE/deploy.XXXXXX")
trap 'rm -rf "$WORK"' EXIT
api() { curl -fsS --retry 2 --max-time 120 -H "Authorization: Bearer $(cat "$TOKEN_FILE")" -H "Accept: application/vnd.github+json" "$@"; }
api "$API/actions/workflows/preview-build.yml/runs?branch=develop%2Fwebsite-v3&status=success&per_page=1" > "$WORK/runs.json"
RUN=$(python3 -c 'import json,sys; r=json.load(open(sys.argv[1]))["workflow_runs"]; print(r[0]["id"] if r else "")' "$WORK/runs.json")
[[ "$RUN" =~ ^[0-9]+$ ]] || exit 0
[[ "$(cat "$BASE/deployed-run" 2>/dev/null || true)" != "$RUN" ]] || exit 0
api "$API/actions/runs/$RUN/artifacts" > "$WORK/artifacts.json"
ART=$(python3 -c 'import json,sys; print(next((a["id"] for a in json.load(open(sys.argv[1]))["artifacts"] if a["name"]=="winfly-preview" and not a["expired"]), ""))' "$WORK/artifacts.json")
[[ "$ART" =~ ^[0-9]+$ ]] || exit 1
api -L "$API/actions/artifacts/$ART/zip" -o "$WORK/build.zip"
unzip -q "$WORK/build.zip" -d "$WORK"
mkdir "$WORK/release"
tar -xzf "$WORK/preview.tar.gz" -C "$WORK/release"
test -s "$WORK/release/server.js"
test -s "$WORK/release/.next/BUILD_ID"
test -s "$WORK/release/.next/WINFLY_RELEASE"
test -d "$WORK/release/node_modules"
preview_pids() {
  local pid args cwd
  ps -ww -u "$(id -u)" -o pid=,args= | while read -r pid args; do
    case "$args" in
      "lsnode:$APP/"*) printf '%s\n' "$pid" ;;
      next-server*)
        cwd=$(readlink "/proc/$pid/cwd" 2>/dev/null || true)
        if [[ "$cwd" == "$APP" ]]; then printf '%s\n' "$pid"; fi ;;
    esac
  done
}
restart() {
  local pids pid
  pids=$(preview_pids)
  echo "Recycling preview processes: ${pids:-none}"
  if [[ -n "$pids" ]]; then
    kill -TERM $pids || true
    sleep 3
    for pid in $(preview_pids); do
      kill -KILL "$pid" || true
    done
  fi
  mkdir -p "$APP/tmp"
  touch "$APP/tmp/restart.txt"
  sleep 5
}
health() {
  local asset disk expected
  expected=$(cat "$WORK/release/.next/WINFLY_RELEASE")
  for attempt in 1 2 3; do
    if curl -fsS --max-time 45 --resolve preview.winflyindia.in:443:142.132.155.239 -H "Cache-Control: no-cache" -D "$WORK/headers" -o "$WORK/page" "https://preview.winflyindia.in/?deploy=$RUN-$attempt" &&
       grep -qi '^content-type: text/html' "$WORK/headers" &&
       grep -qi '^x-powered-by: Next.js' "$WORK/headers"; then
      asset=$(grep -oE '/_next/static/[^" ]+\.css' "$WORK/page" | head -n1 || true)
      disk="$APP/.next/static/${asset#/_next/static/}"
      echo "Health attempt $attempt: asset=$asset build=$expected"
      if curl -fsS --max-time 30 --resolve preview.winflyindia.in:443:142.132.155.239 "https://preview.winflyindia.in/api/deploy-health" -o "$WORK/health" && [[ "$(cat "$WORK/health")" == "$expected" ]] && [[ -n "$asset" && -f "$disk" ]] && curl -fsS --max-time 30 --resolve preview.winflyindia.in:443:142.132.155.239 "https://preview.winflyindia.in$asset" -o "$WORK/asset" && cmp -s "$WORK/asset" "$disk"; then return 0; fi
    fi
    echo "Health check failed on attempt $attempt"
    cat "$WORK/headers" 2>/dev/null || true
    sleep 5
  done
  return 1
}
BACKUP="$BASE/backups/auto-$(date +%Y%m%d-%H%M%S)-$RUN"
mkdir "$BACKUP"
rsync -a "$APP/" "$BACKUP/"
rollback() {
  echo "Deployment failed; restoring $BACKUP"
  rsync -a --delete --exclude=tmp/ --exclude=stderr.log "$BACKUP/" "$APP/"
  restart || return 1
  curl -fsS --max-time 45 --resolve preview.winflyindia.in:443:142.132.155.239 -o /dev/null -w "Rollback HTTP: %{http_code}\\n" https://preview.winflyindia.in/
}
if rsync -a --delete --exclude=tmp/ --exclude=stderr.log "$WORK/release/" "$APP/" && restart && health; then
  printf '%s\n' "$RUN" > "$BASE/deployed-run"
  echo "SUCCESS: run $RUN"
  find "$BASE/backups" -maxdepth 1 -type d -name 'auto-*' -printf '%f\n' | sort -r | tail -n +4 | while IFS= read -r old; do rm -rf "$BASE/backups/$old"; done
else
  if rollback; then
    rm -rf "$BACKUP"
  fi
  exit 1
fi

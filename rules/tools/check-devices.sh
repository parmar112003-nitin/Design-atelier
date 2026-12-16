#!/bin/bash
# Screenshot a page of the running Atelier app on laptop, iPad and phone.
# Usage: rules/tools/check-devices.sh "<path-or-query>" [name]
#   example: rules/tools/check-devices.sh "/?nosw&ob=1" onboarding-plan
# Env: BASE (default http://localhost:8080), OUT (default ./.device-checks), MOTION=off to freeze animations.
# The page is loaded inside an iframe of the exact device size, so the layout width is exact.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
BASE="${BASE:-http://localhost:8080}"
SRC="${1:-/?nosw}"
NAME="${2:-check}"
OUT="${OUT:-$HERE/../../.device-checks}/$NAME"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
mkdir -p "$OUT"
if [ "$MOTION" = "off" ]; then case "$SRC" in *\?*) SRC="$SRC&still";; *) SRC="$SRC?still";; esac; fi
shot() { # name width height
  local prof; prof="$(mktemp -d)"
  local url="$BASE/rules/tools/devices.html?w=$2&h=$3&src=$(python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1],safe=""))' "$SRC")"
  "$CHROME" --headless=new --disable-gpu --no-sandbox --user-data-dir="$prof" --window-size=$2,$3 --virtual-time-budget=6000 --screenshot="$OUT/$1.png" "$url" >/dev/null 2>&1 || true
  rm -rf "$prof"
}
shot laptop 1440 900
shot ipad 820 1180
shot phone 390 844
shot phone-small 360 640
echo "Screenshots in: $OUT"
ls "$OUT"

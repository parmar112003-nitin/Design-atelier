#!/bin/bash
# Prints the link to open the app on your phone (same Wi-Fi as this Mac), straight from the working folder.
# No commit or push needed: save a file, then reload the page on the phone.
# Usage: rules/tools/mobile-preview.sh [route]     e.g. rules/tools/mobile-preview.sh "#/path"
PORT="${PORT:-8080}"
IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)"
[ -z "$IP" ] && { echo "No Wi-Fi address found. Connect this Mac to Wi-Fi."; exit 1; }
if ! curl -s -o /dev/null "http://localhost:$PORT/"; then echo "Server is not running. Start it from this folder: python3 -m http.server $PORT"; exit 1; fi
URL="http://$IP:$PORT/?theme=${THEME:-dark}&seed=${SEED:-3}${1:+$1}"
echo "Open on your phone: $URL"
command -v qrencode >/dev/null && qrencode -t ANSIUTF8 "$URL"

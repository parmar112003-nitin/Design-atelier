#!/bin/bash
# Double-click to run Design Atelier locally. Shows the address to open on your phone/iPad (same Wi-Fi).
cd "$(dirname "$0")"
IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)
echo "Laptop:        http://localhost:8080"
[ -n "$IP" ] && echo "Phone / iPad:  http://$IP:8080   (same Wi-Fi)"
open http://localhost:8080 2>/dev/null
python3 -m http.server 8080

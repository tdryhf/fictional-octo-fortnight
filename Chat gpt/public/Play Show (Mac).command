#!/bin/bash
# Class 8I Assembly: serves this folder on http://localhost:8123 and opens it. Keep this window open during the show.
cd "$(dirname "$0")"
PORT=8123
( sleep 1.5; open -a "Google Chrome" --args --autoplay-policy=no-user-gesture-required "http://localhost:$PORT/" 2>/dev/null || open "http://localhost:$PORT/" ) &
if command -v python3 >/dev/null 2>&1 && python3 -c 'import sys' 2>/dev/null; then exec python3 -m http.server $PORT --bind 127.0.0.1
elif command -v ruby >/dev/null 2>&1; then exec ruby -run -e httpd . -p $PORT -b 127.0.0.1
else echo "This Mac needs Python 3 to play the show offline. Use the online link instead."; read -r; fi

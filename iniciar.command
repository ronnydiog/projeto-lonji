#!/bin/bash
# Mac: inicia o site em http://localhost:8000
cd "$(dirname "$0")"
(sleep 1; open http://localhost:8000) &
python3 -m http.server 8000 --bind 127.0.0.1

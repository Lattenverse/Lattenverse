#!/bin/bash
# Filmszene rechnen, fertige Bilder werden übersprungen
cd "$(dirname "$0")"
for x in "B 576,1024,10 range(58)" "A 576,1024,10 range(36)" "C 576,1024,10 range(24)" "D 576,1024,10 range(56)"; do set -- $x; echo "== $1 $(date +%H:%M)"; python3 mi_film.py $1 $2 "$3" 2>&1 | grep -a "Error\|line [0-9]"; done; echo "== ENDE $(date +%H:%M)"

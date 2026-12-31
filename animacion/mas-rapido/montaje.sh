#!/bin/bash
# monta los planos segun aparecen los dibujos: 1 proceso mientras se dibuja, 4 al acabar; al final une todo
S=$1; L=$S/largo; PY=$S/venv/bin/python; cd "$(dirname "$0")"
until [ -f $L/lam/vitrina_original.png ] && ! pgrep -f fotos.py >/dev/null; do sleep 5; done
rm -f $L/v/*.lock; $PY render.py video 0 1 > $L/v0.log 2>&1 &
until grep -q "^publico" $L/cadena.log; do sleep 5; done
for i in 1 2 3 4; do $PY render.py video 0 1 > $L/v$i.log 2>&1 & done; wait
echo "planos $(ls $L/v/*.mp4 | wc -l) $(date +%T)"; $PY render.py une $L/completo.mp4 && echo "unido $(date +%T)"

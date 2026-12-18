#!/bin/bash
# Renderiza los 4 planos del corto (2 a la vez)
cd "$(dirname "$0")"
OUT=${OUT:-trabajo/render}
r() { KIT3D_RAPIDO=1 blender -b --python escena_cementerio.py -- $1 $2 $OUT/$1 720 1280 6 > $OUT/log_$1.txt 2>&1; echo "listo $1"; }
mkdir -p $OUT
(r camina 104; r reja 88) &
(r cruces 84; r cruz 66) &
wait
echo TODO_LISTO

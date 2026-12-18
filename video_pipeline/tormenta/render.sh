#!/bin/bash
# Renderiza los 4 planos del corto de la tormenta (2 a la vez)
cd "$(dirname "$0")"
OUT=${OUT:-trabajo/render}
r() { KIT3D_RAPIDO=1 blender -b --python escena_tormenta.py -- $1 $2 $OUT/$1 720 1280 6 > $OUT/log_$1.txt 2>&1; echo "listo $1"; }
mkdir -p $OUT
(r tomas 115; r campo 68) &
(r rodillas 111; r casa 78) &
wait
echo TODO_LISTO

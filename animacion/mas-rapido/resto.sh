#!/bin/bash
# dibuja lo que falte en trozos de 4 gestos (3 procesos) y prepara el publico
S=$1; L=$S/largo; PY=$S/venv/bin/python; cd "$(dirname "$0")"
for v in 1 2; do $PY - > $L/resto.txt <<P
import os
for l in open('$L/tareas.txt'):
    q,c=l.split(); m=[x for x in c.split(',') if not os.path.exists(f"$L/sp/{q}/{x.replace(':','_')}/datos.json")]
    for i in range(0,len(m),4): print(q,','.join(m[i:i+4]))
P
[ -s $L/resto.txt ] && xargs -P 3 -L 1 sh -c "LP_NUM_THREADS=1 $PY ciclos.py \$0 $L/sp \$1 2>&1 | grep --line-buffered -E 'CLIP|Error:|line ' >> $L/sp.log" < $L/resto.txt; done
echo "ciclos $(date +%T)" >> $L/cadena.log
for n in estadio pista_larga pista_atras gradas estadio_meta; do $PY preparar.py publico $n & [ $(jobs -r | wc -l) -ge 2 ] && wait -n; done >> $L/cadena.log 2>&1; wait; $PY preparar.py publico gradas gan >> $L/cadena.log 2>&1; echo "publico $(date +%T)" >> $L/cadena.log

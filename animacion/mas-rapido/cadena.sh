#!/bin/bash
# encadena: fin de la voz -> escenarios -> manifiesto -> ciclos (4 a la vez; primero los del capitulo 1) -> publico
S=$1; L=$S/largo; PY=$S/venv/bin/python; cd "$(dirname "$0")"
cd $S; HF_HUB_OFFLINE=1 vtts/bin/python largo/gen2.py a 21 > $L/gen2.log 2>&1; cd - >/dev/null
echo "voz $(ls $L/voz/*_a.wav | wc -l) $(date +%T)"
$PY laminas.py $L/lam todo >> $L/lam.log 2>&1; echo "laminas $(ls $L/lam/*.json | wc -l) $(date +%T)"
$PY preparar.py manifiesto || exit 1
$PY - <<P
import json
import sys; sys.path.insert(0,'.')
import planos as PL
M=json.load(open('$L/manifiesto.json')); uno={(a['q'],c) for k in ('01_0','01_1','01_2','01_3') for s in PL.P[k] for a in s[4] for c in [a['c']]+[c for _,c in a.get('luego',())]}
pub={('gente%d'%i,c) for i in range(8) for c in ('fiesta:0','aplaude:25','salto:15','quieto:0','triste:0','serio:0')}
T={}
for q,c,e,_ in M: T.setdefault((0 if (q,c) in uno else 1,q),set()).add(c+':'+e)
for q,c in pub: T.setdefault((1,q),set()).add(c+':e')
L=[]
for (p,q),v in sorted(T.items()):
    v=sorted(v)
    for i in range(0,len(v),8): L.append((p,q,','.join(v[i:i+8])))
open('$L/tareas.txt','w').write(''.join(f'{q} {c}\n' for p,q,c in L)); print(len(L),'tareas')
P
xargs -P 4 -L 1 sh -c "LP_NUM_THREADS=1 $PY ciclos.py \$0 $L/sp \$1 2>&1 | grep -E 'CLIP|Error:|line ' >> $L/sp.log" < $L/tareas.txt
xargs -P 2 -L 1 sh -c "LP_NUM_THREADS=2 $PY ciclos.py \$0 $L/sp \$1 2>&1 | grep -E 'CLIP|Error:|line ' >> $L/sp.log" < $L/tareas.txt   # repaso de lo que faltara
echo "ciclos $(date +%T)"
for n in estadio pista_larga pista_atras gradas estadio_meta; do $PY preparar.py publico $n & [ $(jobs -r | wc -l) -ge 3 ] && wait -n; done; wait; $PY preparar.py publico gradas gan; echo "publico $(date +%T)"

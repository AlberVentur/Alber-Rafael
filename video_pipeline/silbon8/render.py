# -*- coding: utf-8 -*-
"""render.py — renderiza todas las tomas (1280x720, 1 de cada 2 frames), 3 a la vez, las más largas primero."""
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

from linea import PASO, planos

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(AQUI, "trabajo", "render")


def uno(p):
    nom, f0, n = p
    d = os.path.join(OUT, nom)
    falta = (n + PASO - 1) // PASO
    if os.path.isdir(d) and len([f for f in os.listdir(d) if f.startswith("f_")]) >= falta:
        return "ya estaba " + nom
    os.makedirs(d, exist_ok=True)
    env = dict(os.environ, KIT3D_RAPIDO="1")
    with open(os.path.join(OUT, "log_%s.txt" % nom), "w") as log:
        subprocess.run(["blender", "-b", "--python", os.path.join(AQUI, "escena_8min.py"), "--", nom, str(n), d,
                        "1280", "720", "6", str(PASO)], stdout=log, stderr=subprocess.STDOUT, env=env, cwd=AQUI)
    return "listo %s %d / %d" % (nom, len(os.listdir(d)), falta)


if __name__ == "__main__":
    quiero = sys.argv[1:]
    ps = sorted([p for p in planos() if not quiero or p[0] in quiero], key=lambda p: -p[2])
    os.makedirs(OUT, exist_ok=True)
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(uno, ps):
            print(r, flush=True)
    print("TODO_LISTO", flush=True)

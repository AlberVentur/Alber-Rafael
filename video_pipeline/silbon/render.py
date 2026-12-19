# -*- coding: utf-8 -*-
"""render.py — renderiza los planos del corto de El Silbón (2 a la vez, los más largos primero)."""
import os
import subprocess
from concurrent.futures import ThreadPoolExecutor

from linea import planos

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(AQUI, "trabajo", "render")


def uno(p):
    nom, f0, n = p
    d = os.path.join(OUT, nom)
    if os.path.isdir(d) and len([f for f in os.listdir(d) if f.startswith("f_")]) >= n:
        return "ya estaba " + nom
    os.makedirs(d, exist_ok=True)
    env = dict(os.environ, KIT3D_RAPIDO="1")
    with open(os.path.join(OUT, "log_%s.txt" % nom), "w") as log:
        subprocess.run(["blender", "-b", "--python", os.path.join(AQUI, "escena_silbon.py"), "--", nom, str(n), d,
                        "720", "1280", "6"], stdout=log, stderr=subprocess.STDOUT, env=env, cwd=AQUI)
    return "listo %s %d / %d" % (nom, len(os.listdir(d)), n)


if __name__ == "__main__":
    ps = sorted(planos(), key=lambda p: -p[2])
    with ThreadPoolExecutor(2) as ex:
        for r in ex.map(uno, ps):
            print(r, flush=True)
    print("TODO_LISTO", flush=True)

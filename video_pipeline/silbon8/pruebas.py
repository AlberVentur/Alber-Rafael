# -*- coding: utf-8 -*-
"""pruebas.py — un fotograma de cada toma (o de las que se pidan) para revisar encuadres."""
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

from linea import planos

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(AQUI, "trabajo", "pruebas")
FR = float(os.environ.get("FRAC", "0.5"))


def uno(p):
    nom, f0, n = p
    os.makedirs(OUT, exist_ok=True)
    r = subprocess.run(["blender", "-b", "--python", os.path.join(AQUI, "escena_8min.py"), "--", nom, str(n), OUT,
                        "640", "360", "4", "2", str(FR)], capture_output=True, text=True,
                       env=dict(os.environ, KIT3D_RAPIDO="1"), cwd=AQUI)
    ok = os.path.exists(os.path.join(OUT, "prueba_%s.png" % nom))
    err = [l for l in (r.stdout + r.stderr).splitlines() if ("Error" in l and "EGL" not in l) or "Traceback" in l]
    return nom, ok, err[-4:]


if __name__ == "__main__":
    quiero = sys.argv[1:]
    ps = [p for p in planos() if not quiero or p[0] in quiero]
    with ThreadPoolExecutor(3) as ex:
        for nom, ok, err in ex.map(uno, ps):
            print(nom, "OK" if ok else "FALLA", *err, flush=True)

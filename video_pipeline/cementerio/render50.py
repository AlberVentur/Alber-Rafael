# -*- coding: utf-8 -*-
"""Renderiza los planos nuevos del corto de 50 s (2 a la vez, los más largos primero)."""
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import linea50 as L  # noqa: E402

OUT = AQUI / "trabajo" / "render"


def una(p):
    nom, f0, n = p
    d = OUT / nom
    if d.exists() and len(list(d.glob("f_*.png"))) >= n:
        return
    env = dict(os.environ, KIT3D_RAPIDO="1")
    with open(OUT / f"log_{nom}.txt", "w") as log:
        subprocess.run(["blender", "-b", "--python", str(AQUI / "escena50.py"), "--", nom, str(n), str(d),
                        "720", "1280", "5"], stdout=log, stderr=subprocess.STDOUT, env=env)
    print("listo", nom, len(list(d.glob("f_*.png"))), "/", n, flush=True)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    nuevos = sorted(L.planos()[4:], key=lambda p: -p[2])
    with ThreadPoolExecutor(2) as ex:
        list(ex.map(una, nuevos))
    print("TODO_LISTO", flush=True)

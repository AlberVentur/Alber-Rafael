# -*- coding: utf-8 -*-
"""linea.py — línea de tiempo del corto de El Silbón (voz desde 0.3 s, un poco acelerada)."""
FPS = 30
DESFASE = 0.3
TEMPO = 1.06
TOTAL_S = 50.6
FUNDIDO = 8


def v(a):
    """segundo del audio original -> segundo del video"""
    return round(DESFASE + a / TEMPO, 2)


CORTES = [("llano", 0.0), ("silueta", v(4.5)), ("joven", v(7.3)), ("pelea", v(11.65)), ("farol", v(14.9)),
          ("arbol", v(17.7)), ("maldicion", v(21.7)), ("vaga", v(26.8)), ("saco", v(31.45)), ("cerca", v(34.35)),
          ("lejos", v(37.05)), ("casa", v(40.25)), ("nadie", v(45.6)), ("final", v(48.55))]
SUSTO = v(39.4)   # «está a tu lado»: aparece detrás


def planos():
    """(nombre, frame de inicio, frames) con FUNDIDO frames de solape con el siguiente."""
    tot = int(round(TOTAL_S * FPS))
    out = []
    for i, (n, t) in enumerate(CORTES):
        f0 = int(round(t * FPS))
        f1 = int(round(CORTES[i + 1][1] * FPS)) + FUNDIDO if i + 1 < len(CORTES) else tot
        out.append((n, f0, f1 - f0))
    return out


if __name__ == "__main__":
    for p in planos():
        print(*p)
    print("susto", SUSTO, "frame local", round((SUSTO - dict(CORTES)["lejos"]) * FPS))

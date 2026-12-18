# -*- coding: utf-8 -*-
"""linea.py — línea de tiempo del corto de Pedro (cortes en segundos, voz desde 0.3 s)."""
FPS = 30
DESFASE = 0.3
TOTAL_S = 49.8
FUNDIDO = 8
CORTES = [("pedro_agua", 0.0), ("multitud", 5.75), ("orilla", 8.2), ("monte", 11.4), ("barca", 13.7),
          ("aparicion", 18.65), ("jesus", 24.05), ("pedro_barca", 28.55), ("camina", 34.55), ("hunde", 37.9),
          ("mano", 42.95), ("final", 46.35)]
RAYOS = {"pedro_agua": (40, 128), "barca": (30, 104), "aparicion": (70,), "pedro_barca": (60,), "hunde": (18, 96)}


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

# -*- coding: utf-8 -*-
"""Línea de tiempo del corto de ~50 s: dónde va cada voz, cada palabra y cada plano."""
import json
from pathlib import Path

AQUI = Path(__file__).resolve().parent
FPS = 30
TEMPO = 1.12                 # la narración nueva un poco más ágil
T_A = 10.4                   # empieza la parte A (después del gancho de 10 s)
CORTE_A = 22.85              # en la parte A, antes de "Tres golpes": hueco para los golpes
T_A2 = 32.0
GOLPES = [30.95, 31.3, 31.65]
T_D = 34.85                  # «Devuélveme mi cruz» (voz ronca)
T_B = 38.3
TOTAL_S = 51.8
FUNDIDO = 8

# voces: (archivo, inicio en la línea, desde, hasta (s del archivo), tempo)
VOCES = [("narracion.mp3", 0.25, 0.0, None, 1.0),
         ("narracion_a.mp3", T_A, 0.0, CORTE_A, TEMPO),
         ("narracion_a.mp3", T_A2, CORTE_A, None, TEMPO),
         ("voz_devuelveme.mp3", T_D, 0.0, None, 1.0),
         ("narracion_b.mp3", T_B, 0.0, None, TEMPO)]

# planos nuevos (los 4 primeros ya están renderizados: gancho)
CORTES = [("reja", 0.0), ("cruces", 2.67), ("camina", 5.2), ("cruz", 8.4),
          ("madre", 10.3), ("olvidada", 15.7), ("arranca", 19.35), ("regalo", 23.0),
          ("casa", 27.4), ("puerta", 30.85), ("amanecer", 38.2), ("regla", 44.35),
          ("final", 48.15)]


def palabras():
    P = json.loads((AQUI / "palabras50.json").read_text(encoding="utf-8"))
    hook = json.loads((AQUI / "palabras.json").read_text(encoding="utf-8"))
    out = [dict(p, start=p["start"] + 0.25, end=p["end"] + 0.25) for p in hook]
    for p in P["a"]:
        if p["start"] < CORTE_A:
            t0 = T_A
            s, e = p["start"] / TEMPO, p["end"] / TEMPO
        else:
            t0 = T_A2
            s, e = (p["start"] - CORTE_A) / TEMPO, (p["end"] - CORTE_A) / TEMPO
        out.append(dict(p, start=t0 + s, end=t0 + e))
    out += [dict(p, start=T_D + p["start"], end=T_D + p["end"]) for p in P["d"]]
    out += [dict(p, start=T_B + p["start"] / TEMPO, end=T_B + p["end"] / TEMPO) for p in P["b"]]
    return out


def planos():
    """[(nombre, f0, n)] con solape de FUNDIDO frames para los fundidos."""
    res = []
    total = round(TOTAL_S * FPS)
    for i, (nom, t) in enumerate(CORTES):
        f0 = round(t * FPS)
        f1 = round(CORTES[i + 1][1] * FPS) + FUNDIDO if i + 1 < len(CORTES) else total
        res.append((nom, f0, f1 - f0))
    return res


if __name__ == "__main__":
    for p in planos():
        print(p)
    print(sum(n for nom, f0, n in planos()[4:]), "frames nuevos")

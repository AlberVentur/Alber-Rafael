# -*- coding: utf-8 -*-
"""Pone los tiempos de whisper (trabajo/whisper.json) sobre las palabras exactas del guion -> palabras.json"""
import difflib
import json
import re
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
texto = (AQUI.parent / "silbon" / "guion_8min.txt").read_text(encoding="utf-8")
texto = texto.replace("—", " ")
guion = [w for w in texto.split() if re.search(r"\w", w)]
W = json.loads((AQUI / "trabajo" / "whisper.json").read_text(encoding="utf-8"))


def norma(w):
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if unicodedata.category(c) != "Mn"))


a = [norma(w) for w in guion]
b = [norma(w[0]) for w in W]
t = [None] * len(guion)
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            t[i1 + k] = (W[j1 + k][1], W[j1 + k][2])
    elif tag == "replace" and j2 > j1:
        # reparte el tramo de whisper entre las palabras del guion
        s0, s1 = W[j1][1], W[j2 - 1][2]
        n = i2 - i1
        for k in range(n):
            t[i1 + k] = (s0 + (s1 - s0) * k / n, s0 + (s1 - s0) * (k + 1) / n)
# huecos que quedan: interpolar entre vecinos
for i in range(len(t)):
    if t[i] is None:
        j = i
        while j < len(t) and t[j] is None:
            j += 1
        s0 = t[i - 1][1] if i else 0.0
        s1 = t[j][0] if j < len(t) else s0 + 0.4 * (j - i)
        n = j - i
        for k in range(n):
            t[i + k] = (s0 + (s1 - s0) * k / n, s0 + (s1 - s0) * (k + 1) / n)
faltan = sum(1 for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag != "equal")
out = [[w, round(s, 3), round(e, 3)] for w, (s, e) in zip(guion, t)]
(AQUI / "palabras.json").write_text(json.dumps(out, ensure_ascii=False))
print(len(guion), "palabras del guion;", len(W), "de whisper; tramos distintos:", faltan)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag != "equal":
        print(tag, guion[i1:i2], [w[0] for w in W[j1:j2]])

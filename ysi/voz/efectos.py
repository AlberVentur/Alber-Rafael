"""Efectos originales sintetizados (sin muestras de terceros), por debajo de la voz. Salida: public/efectos.wav"""
import json
from pathlib import Path
import numpy as np, soundfile as sf
R = Path(__file__).resolve().parent.parent; T = json.loads((R / "src/tiempos.json").read_text(encoding="utf-8"))
SR = 48000; N = int(SR * T["duracion"]); rng = np.random.default_rng(7); pista = np.zeros(N)
w = {p["palabra"].lower().strip(".,…"): p for p in T["palabras"]}
def ruido(d, a, b):
    n = int(d * SR); X = np.fft.rfft(rng.normal(size=n)); f = np.fft.rfftfreq(n, 1 / SR)
    X *= 1 / (1 + (a / np.maximum(f, 1)) ** 6) / (1 + (f / b) ** 6); x = np.fft.irfft(X, n); return x / np.abs(x).max()
def poner(t, x, g):
    i = int(t * SR); x = x[:max(0, N - i)]; pista[i:i + len(x)] += x * g
def env(d, a, c): t = np.arange(int(d * SR)) / SR; return np.minimum(t / a, 1) * np.exp(-t * c)
def golpe(t, g, f=95): d = .22; x = np.arange(int(d * SR)) / SR; poner(t, (np.sin(2 * np.pi * (f * x + 25 * np.exp(-x * 30) / 6)) + .5 * ruido(d, 200, 1800)) * env(d, .002, 28), g)
def crujido(t0, d, g):  # correa: tirones irregulares que excitan resonancias de tela y cuero
    t = t0
    while t < t0 + d:
        k = (t - t0) / d; n = .05; x = np.arange(int(n * SR)) / SR; f = 330 + 260 * k + rng.uniform(-40, 40)
        poner(t, (np.sin(2 * np.pi * f * x) + .6 * np.sin(2 * np.pi * f * 2.63 * x) + .5 * ruido(n, 700, 3500)) * env(n, .002, 90), g * rng.uniform(.5, 1) * np.sin(np.pi * min(1, k + .08)))
        t += rng.uniform(.018, .05) * (1.4 - .7 * k)
def tela(t, d, g, a=500, b=5000): poner(t, ruido(d, a, b) * np.sin(np.pi * np.linspace(0, 1, int(d * SR))) ** 2, g)
amb = ruido(T["duracion"], 90, 500); poner(0, amb, .012)
golpe(.33, .16); tela(.45, .3, .05); golpe(.8, .07, 160)
crujido(1.0, .9, .05); crujido(w["treinta"]["inicio"], w["intentando"]["inicio"] - w["treinta"]["inicio"] + .15, .085); crujido(w["intentando"]["fin"], .7, .06)
c = w["mochila"]["inicio"] + .28; x = np.arange(int(.16 * SR)) / SR; poner(c, np.sin(2 * np.pi * (620 * x + 1500 * x ** 2)) * env(.16, .01, 16), .07)
q = w["quitó"]["inicio"]; tela(q - .32, .22, .06); tela(q - .05, .28, .2, 700, 7000); tela(q + .24, .5, .13, 350, 2600)
s = w["secó"]["inicio"] - .15
for i in range(6): tela(s + i * .15, .13, .06, 900, 4500)
for i, g in enumerate([.1, .07, .05]): tela(w["secó"]["inicio"] - .06 + i * .03, .05, g, 1200, 6000)
f = w["manos"]["fin"] + .06; x = np.arange(int(.3 * SR)) / SR
for d, h in ((0, 523), (.11, 784)): poner(f + d, np.sin(2 * np.pi * h * x) * env(.3, .003, 14) + .3 * np.sin(4 * np.pi * h * x) * env(.3, .003, 22), .08)
pista[-int(.03 * SR):] *= np.linspace(1, 0, int(.03 * SR))
sf.write(R / "public/efectos.wav", np.clip(pista, -.9, .9), SR, subtype="PCM_16")
print("Efectos listos; pico", round(float(np.abs(pista).max()), 3))

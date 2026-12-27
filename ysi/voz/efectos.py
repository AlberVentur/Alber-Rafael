"""Biblioteca de efectos originales, sintetizados sin muestras de terceros. Salida: public/efectos/*.wav"""
from pathlib import Path
import numpy as np, soundfile as sf
D = Path(__file__).resolve().parent.parent / "public/efectos"; D.mkdir(parents=True, exist_ok=True); SR = 48000; rng = np.random.default_rng(7)
def t(d): return np.arange(int(d * SR)) / SR
def ruido(d, a, b):
    n = int(d * SR); X = np.fft.rfft(rng.normal(size=n)); f = np.fft.rfftfreq(n, 1 / SR); X *= 1 / (1 + (a / np.maximum(f, 1)) ** 6) / (1 + (f / b) ** 6); x = np.fft.irfft(X, n); return x / np.abs(x).max()
def env(d, a, c): return np.minimum(t(d) / a, 1) * np.exp(-t(d) * c)
def camp(d): return np.sin(np.pi * np.linspace(0, 1, int(d * SR))) ** 2
def barr(d, f0, f1): return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, int(d * SR))) / SR)
def pon(d, *xs):
    o = np.zeros(int(d * SR))
    for i, x in xs: k = int(i * SR); x = x[:len(o) - k]; o[k:k + len(x)] += x
    return o
def G(n, x):
    x = x / np.abs(x).max() * .8; m = int(.008 * SR); x[-m:] *= np.linspace(1, 0, m); sf.write(D / f"{n}.wav", x, SR, subtype="PCM_16")
paso = lambda: (np.sin(2 * np.pi * 110 * t(.14)) + .6 * ruido(.14, 250, 1800)) * env(.14, .003, 38)
G("paso", paso()); G("golpe", (barr(.4, 130, 45) + .5 * ruido(.4, 120, 1500)) * env(.4, .002, 13)); G("tela", ruido(.3, 500, 5000) * camp(.3)); G("zas", ruido(.35, 700, 6500) * camp(.35) ** 1.5)
G("pop", barr(.12, 420, 900) * env(.12, .004, 30)); G("tin", sum(np.sin(2 * np.pi * f * t(.7)) * env(.7, .003, c) * a for f, c, a in ((1318, 7, 1), (2637, 10, .35), (3951, 14, .15))))
o = [(q, (np.sin(2 * np.pi * (330 + 300 * q) * t(.05)) + .5 * ruido(.05, 700, 3500)) * env(.05, .002, 90) * rng.uniform(.4, 1)) for q in np.cumsum(rng.uniform(.02, .06, 20))]; G("crujido", pon(1.1, *o))
d = 1.6; f = 640 + 60 * np.sin(2 * np.pi * 7 * t(d)) - 120 * t(d); s = np.tanh(3 * np.sin(2 * np.pi * np.cumsum(f) / SR)); G("pato", (s * .7 + .15 * ruido(d, 900, 4000)) * np.minimum(t(d) / .04, 1) * np.minimum((d - t(d)) / .25, 1))
G("pitido", pon(.3, (0, np.sin(2 * np.pi * 1046 * t(.12)) * camp(.12)))); G("splash", (ruido(.6, 300, 3500) * env(.6, .004, 9) + .8 * barr(.6, 200, 70) * env(.6, .002, 14)))
G("choque", (barr(1.4, 95, 30) * env(1.4, .003, 3.5) + ruido(1.4, 90, 2600) * env(1.4, .002, 4.5) + .35 * ruido(1.4, 1800, 8000) * env(1.4, .002, 7)))
G("mordida", pon(.5, *[(i * .05, ruido(.05, 900, 5000) * env(.05, .002, 70)) for i in range(4)])); G("lapiz", pon(1.4, *[(i * .12, ruido(.1, 2200, 7000) * camp(.1) * rng.uniform(.5, 1)) for i in range(11)]))
notas = [(0, 784, .28), (.3, 988, .28), (.6, 1175, .4), (1.1, 988, .25), (1.4, 1318, .7)]; G("silbido", pon(2.3, *[(a, np.sin(2 * np.pi * h * t(q) + 1.2 * np.sin(2 * np.pi * 5.5 * t(q))) * camp(q)) for a, h, q in notas]))
G("cierre", ruido(.5, 1500, 7000) * camp(.5) * (.5 + .5 * np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(50, 130, int(.5 * SR))) / SR)))); G("carrera", pon(1.8, *[(i * .172, paso() * (.8 + .2 * (i % 2))) for i in range(10)]))
G("metal", sum(np.sin(2 * np.pi * f * t(.8)) * env(.8, .002, c) * a for f, c, a in ((523, 6, 1), (1237, 8, .7), (2093, 11, .4), (3170, 14, .25)))); G("grillos", pon(3.4, *[(a + i * .045, np.sin(2 * np.pi * 4300 * t(.035)) * camp(.035)) for a in (.1, .9, 1.7, 2.5) for i in range(6)]))
G("pajaros", pon(3, *[(a, barr(q, f, f * 1.35) * camp(q)) for a, q, f in ((.1, .12, 2600), (.27, .1, 3000), (.9, .16, 2400), (1.12, .1, 3100), (1.9, .12, 2700), (2.05, .14, 2500))]))
G("logo", pon(1.95, *[(a, (np.sin(2 * np.pi * h * t(1)) + .3 * np.sin(4 * np.pi * h * t(1))) * env(1, .004, 4)) for a, h in ((.05, 392), (.25, 523), (.45, 659), (.7, 784), (.7, 1046))])); print("Efectos:", len(list(D.glob("*.wav"))))
# Timbre de teléfono antiguo: dos campanas golpeadas 22 veces por segundo
g = [(k / 22, sum(np.sin(2 * np.pi * f * t(.25)) * a for f, a in (((1180, 1), (2390, .5), (3560, .25)) if k % 2 else ((1410, 1), (2860, .5), (4230, .25)))) * env(.25, .001, 16)) for k in range(20)]; G("timbre", pon(1.25, *g)); G("descuelga", pon(.3, (0, ruido(.05, 700, 4000) * env(.05, .001, 90)), (.09, ruido(.06, 400, 3000) * env(.06, .001, 70) * .6)))

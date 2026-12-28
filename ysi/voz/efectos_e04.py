"""Efectos nuevos de E04, sintetizados aquí: soplido, fuego, ladrido gigante, estornudo, vapor, ronroneo, lluvia, brillo, maullido, alas."""
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
R = Path(__file__).resolve().parent.parent / "public/efectos"; SR = 48000; g = np.random.default_rng(4)
T = lambda d: np.arange(int(d * SR)) / SR
def ban(x, a, b, o=2): return sosfilt(butter(o, [a, b], "band", fs=SR, output="sos"), x)
def env(t, a, d): return np.minimum(1, t / a) * np.exp(-np.maximum(0, t - a) / d)
def baja(x, f): return sosfilt(butter(2, f, "low", fs=SR, output="sos"), x)
def ruido(t): return g.normal(0, 1, len(t))
def tono(f): return np.cumsum(2 * np.pi * f / SR)
def guarda(n, x, p=.85): x = x / np.max(np.abs(x)) * p; m = int(.01 * SR); x[-m:] *= np.linspace(1, 0, m); sf.write(R / f"{n}.wav", x.astype(np.float32), SR, subtype="PCM_16")
def voz(t, f, form):  # fuente de pulsos con formantes que se mueven
    s = sum(np.sin(k * tono(f)) / k for k in range(1, 26)); return sum(w * ban(s, c * .8, c * 1.25) for c, w in form)
t = T(.5); guarda("fuf", ban(ruido(t), 300, 1500) * env(t, .03, .09) + .5 * np.sin(tono(190 * np.exp(-t * 5) + 60)) * env(t, .01, .06), .7)
t = T(2.2); guarda("fuego", baja(ruido(t), 900) * env(t, .12, .7) * 3 + ban(ruido(t), 1500, 6000) * env(t, .08, .45) * .6 * (1 + .5 * np.sin(2 * np.pi * 23 * t)) + np.sin(tono(70 - 14 * t)) * env(t, .05, .6))
t = T(2.6); f = 95 + 70 * np.exp(-((t - .09) / .07) ** 2) - 18 * t; b = voz(t, f, [(330, 1), (680, 1.3), (1150, .7), (2400, .25)]) * env(t, .02, .16) + ban(ruido(t), 300, 2500) * env(t, .01, .08) * .5; e = np.zeros(len(t))
for d, a in ((0, 1), (.19, .45), (.41, .28), (.72, .17), (1.1, .1)): i = int(d * SR); e[i:] += b[:len(b) - i] * a
guarda("guau", np.tanh(e / np.max(np.abs(e)) * 2.2) + .5 * np.sin(tono(52 + 30 * np.exp(-t * 9))) * env(t, .01, .35), .95)
t = T(1.1); i = t < .55; a = voz(t, 260 + 150 * t / .55, [(700, 1), (1200, .7), (2600, .3)]) * i * (t / .55) ** 1.5 * .5; u = np.maximum(0, t - .6); guarda("achis", a + (t >= .6) * (ban(ruido(t), 900, 7000) * env(u, .008, .12) * 1.4 + voz(t, 420 - 260 * u, [(500, 1), (1900, .6)]) * env(u, .01, .12)))
t = T(1.6); guarda("vapor", ban(ruido(t), 2500, 9000) * env(t, .15, .5), .5)
t = T(5.5); guarda("ronroneo", ban(ruido(t), 60, 420) * (.25 + np.maximum(0, np.sin(2 * np.pi * 25 * t)) ** 2) * (.6 + .4 * np.sin(2 * np.pi * .45 * t)) * np.minimum(1, np.minimum(t / .4, (5.5 - t) / .6)), .8)
t = T(6); x = ban(ruido(t), 700, 7000) * .22 + baja(ruido(t), 500) * .5; [x.__setitem__(slice(k, k + 240), x[k:k + 240] + g.uniform(.2, .8) * np.exp(-np.arange(240) / 40) * np.sin(np.arange(240) * g.uniform(.15, .5))) for k in g.integers(0, len(t) - 300, 500)]; guarda("lluvia", x * np.minimum(1, np.minimum(t / .6, (6 - t) / 1.2)), .5)
t = T(2.2); x = np.zeros(len(t))
for k, m in enumerate((72, 76, 79, 84, 88, 91, 96)): d = k * .085; u = np.maximum(0, t - d); x += (t >= d) * np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * u) * np.exp(-u * 3.2) * np.minimum(1, u / .004)
guarda("magia", x, .6)
t = T(.75); f = 480 + 330 * np.sin(np.pi * np.minimum(1, t / .7)) ** 1.3; guarda("miau", voz(t, f, [(900, 1), (1700, .8), (3000, .3)]) * np.minimum(1, t / .06) * np.minimum(1, (.75 - t) / .25), .6)
t = T(1.0); guarda("alas", sum(baja(ruido(t), 420) * env(np.maximum(0, t - d), .05, .07) * (t >= d) for d in (0, .33, .66)), .8)
t = T(2.6); guarda("truenito", baja(ruido(t), 160) * env(t, .06, .8) * (1 + .5 * np.sin(2 * np.pi * 3.3 * t)), .9)
print("efectos listos")

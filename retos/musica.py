"""Música de fondo sintetizada que sigue las marcas del video: pulso tenso que acelera desde "ya"
hasta la pregunta, latidos en la cuenta regresiva y un cierre brillante desde "revela"."""
import numpy as np
SR = 48000

def componer(M, DUR, op=None):
    op = op or {}
    rng = np.random.default_rng(op.get("semilla", 7))
    n = int(DUR * SR); out = np.zeros(n, np.float32)
    raiz = op.get("raiz", 45)                         # nota base (La)
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)

    def nota(f, d, tipo="saw", vol=1.0, ataque=.005, caida=8.0):
        t = np.arange(int(d * SR)) / SR
        rango = range(1, 9, 2) if tipo == "sq" else range(1, 7)
        w = sum(np.sin(2 * np.pi * f * k * t) / k for k in rango) if tipo != "sin" else np.sin(2 * np.pi * f * t)
        return (w * np.minimum(1, t / ataque) * np.exp(-t * caida) * vol).astype(np.float32)

    def poner(x, t):
        i = int(t * SR)
        if i >= n: return
        x = x[: n - i]; out[i:i + len(x)] += x

    ya, fin = M.get("ya", 6), M["pregunta"]
    def bpm(t):
        if t < ya: return 100
        return float(np.interp(t, [ya, (ya + fin) / 2, fin], [112, 132, 158]))
    BAJO = [raiz, raiz, raiz + 3, raiz - 2]
    ARP = [[12, 15, 19, 24], [12, 15, 19, 22], [15, 19, 22, 27], [10, 14, 17, 22]]
    hat = rng.standard_normal(int(.04 * SR)).astype(np.float32)
    hat = np.diff(np.concatenate([[0], hat])) * np.exp(-np.arange(len(hat)) / SR * 90)

    t, paso = .2, 0
    while t < fin + .4:
        dt = 60 / bpm(t) / 4
        ac = (paso // 16) % 4
        inten = 0 if t < ya else np.clip((t - ya) / (fin - ya), 0, 1)
        if paso % 4 == 0:
            tt = np.arange(int(.25 * SR)) / SR
            poner((np.sin(2 * np.pi * (55 + 90 * np.exp(-tt * 35)) * tt) * np.exp(-tt * 14) * .55).astype(np.float32), t)
        if paso % 2 == 0: poner(nota(hz(BAJO[ac]), dt * 1.9, "saw", .10, caida=9), t)
        if t >= ya or paso % 2 == 0: poner(hat * (.10 + .08 * inten) * (1.3 if paso % 4 == 2 else .8), t)
        if paso % 8 == 4 and t >= ya:
            cl = np.diff(np.concatenate([[0], rng.standard_normal(int(.12 * SR))])) * np.exp(-np.arange(int(.12 * SR)) / SR * 30)
            poner(cl.astype(np.float32) * .12, t)
        if t >= ya or paso % 2 == 0: poner(nota(hz(raiz + ARP[ac][paso % 4] + 12), dt * 1.5, "sq", .035 + .02 * inten, caida=14), t)
        t += dt; paso += 1

    tt = np.arange(int(1.6 * SR)) / SR
    sube = np.convolve(rng.standard_normal(len(tt)), np.ones(6) / 6, "same").astype(np.float32)
    poner(sube * (tt / tt[-1]) ** 2 * .10, fin - 1.6)

    t0, t1 = fin + .3, M["revela"]
    tt = np.arange(int(max(.1, t1 - t0) * SR)) / SR
    drone = (np.sin(2 * np.pi * hz(raiz - 12) * tt) + .5 * np.sin(2 * np.pi * hz(raiz) * tt + np.sin(tt * 2))) * .10
    drone *= np.minimum(1, tt / .6) * np.minimum(1, (tt[-1] - tt) / .2 + .01)
    poner(drone.astype(np.float32), t0)
    lat = t0 + .2
    while lat < t1 - .3:
        for d, v in ((0, .5), (.18, .35)):
            k = np.arange(int(.2 * SR)) / SR
            poner((np.sin(2 * np.pi * 50 * k) * np.exp(-k * 25) * v).astype(np.float32), lat + d)
        lat += .8 if lat < M["c3"] else .55

    r = M["revela"]
    for m in (12, 16, 19, 24, 28):
        poner(nota(hz(raiz + m), 3.5, "saw", .045, ataque=.02, caida=.9), r)
    t, paso = r + .5, 0
    while t < DUR - .2:
        dt = 60 / 118 / 2
        ac = [12, 16, 19, 24] if (paso // 8) % 2 == 0 else [17, 21, 24, 29]
        poner(nota(hz(raiz + ac[paso % 4] + 12), dt * 1.4, "sq", .03, caida=10), t)
        if paso % 2 == 0: poner(hat * .07, t)
        if paso % 4 == 0: poner(nota(hz(raiz + ac[0] - 12), dt * 3.6, "saw", .08, caida=4), t)
        t += dt; paso += 1
    return out / (np.abs(out).max() / .9)

# -*- coding: utf-8 -*-
"""
sonido.py — efectos y ambientes sintetizados con numpy (sin descargas):
caja musical de feria, murmullo, viento, dron grave, latido, impacto, whoosh,
apagón (clunk) y crujido de puerta.  Todo devuelve float32 mono a `sr`.
"""
import numpy as np

_rng = np.random.default_rng(11)


def _t(d, sr):
    return np.arange(int(d * sr)) / sr


def _lp(x, fc, sr):
    # versión rápida vía FFT (sin dependencias)
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / sr)
    X *= 1 / np.sqrt(1 + (f / fc) ** 4)
    return np.fft.irfft(X, n).astype(np.float32)


def _bp(x, f0, f1, sr):
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / sr)
    X *= ((f > f0) & (f < f1))
    return np.fft.irfft(X, n).astype(np.float32)


def caja_musical(d, sr, tempo=1.0, desafinar=0.0):
    """Vals en menor de caja musical (feria espeluznante)."""
    notas = [69, 72, 76, 72, 69, 72, 76, 79, 77, 74, 77, 74, 76, 72, 69, 68,
             69, 72, 76, 81, 79, 76, 72, 74, 71, 68, 71, 74, 72, 69, 64, 69]
    paso = 0.27 / tempo
    out = np.zeros(int(d * sr) + sr, np.float32)
    i = 0
    t0 = 0.0
    while t0 < d:
        m = notas[i % len(notas)]
        f = 440 * 2 ** ((m - 69) / 12) * (1 + desafinar * np.sin(t0 * 0.7))
        t = _t(1.2, sr)
        env = np.exp(-t * 4.5)
        tono = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t)
                + 0.12 * np.sin(2 * np.pi * 3.01 * f * t)) * env
        a = int(t0 * sr)
        out[a:a + len(tono)] += tono[: len(out) - a] * 0.22
        if i % 3 == 0:  # bajo del vals
            fb = f / 4
            out[a:a + len(tono)] += (np.sin(2 * np.pi * fb * t) * np.exp(-t * 3) * 0.18)[: len(out) - a]
        t0 += paso
        i += 1
    return out[: int(d * sr)]


def murmullo(d, sr):
    x = _rng.normal(0, 1, int(d * sr)).astype(np.float32)
    x = _bp(x, 250, 1800, sr)
    lfo = 0.6 + 0.4 * np.sin(2 * np.pi * 0.3 * _t(d, sr)) * np.sin(2 * np.pi * 0.13 * _t(d, sr))
    return (x * lfo / (np.abs(x).max() + 1e-6) * 0.25).astype(np.float32)


def viento(d, sr):
    x = np.cumsum(_rng.normal(0, 1, int(d * sr))).astype(np.float32)
    x -= _lp(x, 0.5, sr)
    x = _bp(x, 60, 900, sr)
    t = _t(d, sr)
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * t + 1) * np.sin(2 * np.pi * 0.047 * t)
    x = x * (0.35 + 0.65 * lfo)
    return (x / (np.abs(x).max() + 1e-6) * 0.5).astype(np.float32)


def dron(d, sr, f=48):
    t = _t(d, sr)
    x = (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 1.5 * t + 0.3)
         + 0.4 * np.sin(2 * np.pi * (f * 2.02) * t))
    x *= 0.6 + 0.4 * np.sin(2 * np.pi * 0.09 * t)
    ruido = _lp(_rng.normal(0, 1, len(t)).astype(np.float32), 200, sr)
    x = x / 2 + ruido / (np.abs(ruido).max() + 1e-6) * 0.3
    return (x * 0.45).astype(np.float32)


def latido(d, sr, bpm=70):
    out = np.zeros(int(d * sr), np.float32)
    t = _t(0.35, sr)
    golpe = np.sin(2 * np.pi * 52 * t * (1 - 0.3 * t)) * np.exp(-t * 18)
    per = 60 / bpm
    x = 0.0
    while x < d:
        for off, g in ((0, 1.0), (0.22, 0.7)):
            a = int((x + off) * sr)
            if a < len(out):
                out[a:a + len(golpe)] += (golpe * g)[: len(out) - a]
        x += per
    return out * 0.9


def impacto(sr, d=2.2):
    t = _t(d, sr)
    f = 85 * np.exp(-t * 1.4) + 32
    boom = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 1.8)
    ruido = _lp(_rng.normal(0, 1, len(t)).astype(np.float32), 900, sr) * np.exp(-t * 7)
    x = boom + 0.5 * ruido / (np.abs(ruido).max() + 1e-6)
    return (x / np.abs(x).max() * 0.95).astype(np.float32)


def whoosh(sr, d=0.55):
    t = _t(d, sr)
    x = _rng.normal(0, 1, len(t)).astype(np.float32)
    x = _bp(x, 300, 5000, sr)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    x = x * env
    return (x / (np.abs(x).max() + 1e-6) * 0.55).astype(np.float32)


def clunk(sr):
    """Interruptor que corta la luz: chasquido + golpe grave + zumbido que muere."""
    t = _t(1.2, sr)
    click = _rng.normal(0, 1, len(t)) * np.exp(-t * 300)
    golpe = np.sin(2 * np.pi * 60 * t) * np.exp(-t * 9)
    zumbido = np.sign(np.sin(2 * np.pi * 120 * t)) * 0.15 * np.exp(-t * 6)
    x = click * 0.8 + golpe + zumbido
    return (x / np.abs(x).max() * 0.9).astype(np.float32)


def crujido(sr, d=1.8):
    """Puerta de madera que rechina al abrirse."""
    t = _t(d, sr)
    f = 340 + 160 * np.sin(2 * np.pi * 0.6 * t) + 60 * _lp(_rng.normal(0, 1, len(t)).astype(np.float32), 6, sr) * 8
    fase = np.cumsum(f) / sr
    saw = 2 * (fase % 1) - 1
    # rascado: pulsos irregulares
    puls = (np.sin(2 * np.pi * 38 * t + 3 * np.sin(2 * np.pi * 3 * t)) > 0.6).astype(np.float32)
    x = _bp(saw * (0.4 + puls), 250, 3500, sr)
    env = np.clip(t / 0.08, 0, 1) * np.clip((d - t) / 0.4, 0, 1)
    x *= env
    return (x / (np.abs(x).max() + 1e-6) * 0.6).astype(np.float32)


def poner(pista, x, t, sr, g=1.0):
    a = int(t * sr)
    if a >= len(pista) or a + len(x) <= 0:
        return
    if a < 0:
        x, a = x[-a:], 0
    n = min(len(x), len(pista) - a)
    pista[a:a + n] += x[:n] * g


def fundido(x, sr, ent=0.3, sal=0.3):
    n = len(x)
    e = np.ones(n, np.float32)
    a, b = int(ent * sr), int(sal * sr)
    if a:
        e[:a] = np.linspace(0, 1, a)
    if b:
        e[n - b:] = np.minimum(e[n - b:], np.linspace(1, 0, b))
    return x * e

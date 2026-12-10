"""
Efectos de sonido sintetizados (sin archivos externos).

Para usar efectos grabados en lugar de sintetizados, coloca un WAV en
assets/sfx/<nombre>.wav: `get_sfx` lo cargará con prioridad.
"""
from pathlib import Path

import numpy as np
from scipy.signal import butter, lfilter

from src.music import SR, bell, marimba, mtof

ASSET_DIR = Path(__file__).resolve().parent.parent / "assets" / "sfx"
_rng = np.random.default_rng(3)


def _t(d):
    return np.arange(int(d * SR)) / SR


def _filt(x, lo=None, hi=None, order=2):
    if lo and hi:
        b, a = butter(order, [lo / (SR / 2), hi / (SR / 2)], "band")
    elif lo:
        b, a = butter(order, lo / (SR / 2), "high")
    else:
        b, a = butter(order, hi / (SR / 2), "low")
    return lfilter(b, a, x).astype(np.float32)


def _noise(d):
    return _rng.normal(0, 1, int(d * SR)).astype(np.float32)


def _norm(x, peak=0.9):
    return (x / (np.abs(x).max() + 1e-9) * peak).astype(np.float32)


# ---------------------------------------------------------------- efectos
def phone_alarm():
    """Alarma de móvil: melodía de marimba + zumbido de vibración."""
    out = np.zeros(int(1.7 * SR), np.float32)
    seq = [76, 79, 84, 79, 76, 79, 84, 88]
    for rep in range(2):
        for i, m in enumerate(seq):
            s = marimba(mtof(m), 0.4)
            j = int((rep * 0.85 + i * 0.1) * SR)
            n = min(len(s), len(out) - j)
            out[j:j + n] += s[:n] * 0.6
    t = _t(1.7)
    buzz = np.sign(np.sin(2 * np.pi * 150 * t)) * (np.sin(2 * np.pi * 6 * t) > 0)
    out += _filt(buzz.astype(np.float32), hi=600) * 0.25
    return _norm(out)


def footstep(soft=1.0):
    t = _t(0.12)
    thump = np.sin(2 * np.pi * (90 + _rng.uniform(-10, 10)) * t) * np.exp(-t * 45)
    scuff = _filt(_noise(0.12), lo=300, hi=3000) * np.exp(-t * 60)
    return _norm(thump * 0.8 + scuff * 0.5, 0.9 * soft)


def run_step():
    return footstep(0.7)


def lock_click():
    """Pestillo: deslizamiento metálico + doble clic."""
    out = np.zeros(int(0.35 * SR), np.float32)
    slide = _filt(_noise(0.14), lo=1500, hi=6000) * np.hanning(int(0.14 * SR))
    out[: len(slide)] += slide * 0.35
    for at, f in [(0.14, 2300), (0.2, 1800)]:
        t = _t(0.05)
        c = _filt(_noise(0.05), lo=2000) * np.exp(-t * 300) + \
            np.sin(2 * np.pi * f * t) * np.exp(-t * 120) * 0.6
        j = int(at * SR)
        out[j:j + len(c)] += c
    return _norm(out)


def whoosh():
    d = 0.45
    t = _t(d)
    x = _noise(d)
    lo = _filt(x, lo=200, hi=1200)
    hi_ = _filt(x, lo=1200, hi=5000)
    mix = np.linspace(0, 1, len(t))
    env = np.sin(np.pi * t / d) ** 2
    return _norm((lo * (1 - mix) + hi_ * mix) * env, 0.6)


def tick():
    t = _t(0.03)
    return _norm(np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 250), 0.5)


def ding():
    out = bell(mtof(84), 2.2) + 0.6 * bell(mtof(91), 2.2)
    return _norm(out, 0.8)


def sparkle():
    out = np.zeros(int(0.9 * SR), np.float32)
    for i, m in enumerate([88, 91, 96, 100]):
        s = bell(mtof(m), 0.6)
        j = int(i * 0.06 * SR)
        out[j:j + len(s)] += s[: len(out) - j]
    return _norm(out, 0.7)


def birds():
    """Ambiente de pajaritos para la mañana."""
    out = np.zeros(int(3.0 * SR), np.float32)
    for _ in range(9):
        d = _rng.uniform(0.06, 0.14)
        t = _t(d)
        f0, f1 = _rng.uniform(2800, 3800), _rng.uniform(3800, 5200)
        ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, len(t))) / SR
        c = np.sin(ph) * np.sin(np.pi * t / d)
        j = int(_rng.uniform(0, 2.8) * SR)
        out[j:j + len(c)] += c[: len(out) - j]
    return _norm(out, 0.5)


def pop():
    t = _t(0.08)
    f = np.linspace(500, 1100, len(t))
    return _norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 40), 0.6)


def sizzle():
    """Chisporroteo de sartén (2 s)."""
    d = 2.0
    x = _filt(_noise(d), lo=2500, hi=9000) * 0.3
    crack = np.zeros(int(d * SR), np.float32)
    for _ in range(60):
        j = _rng.integers(0, len(crack) - 400)
        crack[j:j + 400] += _filt(_noise(400 / SR), lo=3000) * np.exp(-np.arange(400) / 60)
    env = np.minimum(1, _t(d) / 0.2) * np.minimum(1, (d - _t(d)) / 0.3)
    return _norm((x + crack) * env, 0.6)


def buzz():
    t = _t(0.8)
    b = np.sign(np.sin(2 * np.pi * 150 * t)) * (np.sin(2 * np.pi * 5 * t) > 0)
    return _norm(_filt(b.astype(np.float32), hi=600), 0.6)


def crickets():
    out = np.zeros(int(4.0 * SR), np.float32)
    for k in range(10):
        j = int(_rng.uniform(0, 3.6) * SR)
        t = _t(0.25)
        c = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 30 * t) > 0) * np.hanning(len(t))
        out[j:j + len(c)] += c[: len(out) - j]
    return _norm(out, 0.4)


SYNTHS = dict(sizzle=sizzle, buzz=buzz, crickets=crickets, alarm=phone_alarm, step=footstep, run_step=run_step,
              lock=lock_click, whoosh=whoosh, tick=tick, ding=ding,
              sparkle=sparkle, birds=birds, pop=pop)

# ganancia relativa de cada efecto en la mezcla
GAINS = dict(sizzle=0.25, buzz=0.4, crickets=0.12, alarm=0.55, step=0.35, run_step=0.22, lock=0.8, whoosh=0.35,
             tick=0.3, ding=0.5, sparkle=0.35, birds=0.18, pop=0.35)

_cache = {}


def get_sfx(name):
    """Devuelve el efecto como float32 mono (WAV en assets/sfx tiene prioridad)."""
    if name not in _cache:
        wav = ASSET_DIR / f"{name}.wav"
        if wav.exists():
            from src.audio_io import load_audio
            _cache[name] = load_audio(wav, SR)
        else:
            _cache[name] = SYNTHS[name]()
    return _cache[name]

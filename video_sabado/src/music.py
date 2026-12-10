"""
Música de fondo sintetizada 100 % por código: marimba juguetona en
arpegios, bajo suave, colchón de acordes y campanillas ocasionales.
Progresión I–vi–IV–V en Do mayor (C, Am, F, G), tono ligero y alegre.
"""
import numpy as np

SR = 44100


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def marimba(freq, dur=0.9, vel=1.0, sr=SR):
    """Marimba: fundamental + parcial ~4x de caída rápida + 'clic' de mazo."""
    t = np.arange(int(dur * sr)) / sr
    env = np.exp(-t * 7.0)
    x = np.sin(2 * np.pi * freq * t) * env
    x += 0.35 * np.sin(2 * np.pi * freq * 3.93 * t) * np.exp(-t * 22)
    x += 0.10 * np.sin(2 * np.pi * freq * 9.2 * t) * np.exp(-t * 60)
    attack = np.minimum(1.0, t / 0.002)
    return (x * attack * vel).astype(np.float32)


def bell(freq, dur=1.6, vel=1.0, sr=SR):
    """Campanilla / celesta: parciales inarmónicos con caída larga."""
    t = np.arange(int(dur * sr)) / sr
    x = (np.sin(2 * np.pi * freq * t) * np.exp(-t * 3)
         + 0.5 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 5)
         + 0.25 * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t * 9))
    return (x * np.minimum(1, t / 0.003) * vel).astype(np.float32)


def soft_bass(freq, dur=0.6, vel=1.0, sr=SR):
    t = np.arange(int(dur * sr)) / sr
    x = np.sin(2 * np.pi * freq * t) + 0.2 * np.sin(4 * np.pi * freq * t)
    return (x * np.exp(-t * 4) * np.minimum(1, t / 0.01) * vel).astype(np.float32)


def pad(freqs, dur, sr=SR, detune=0.003):
    """Colchón suave estéreo (L/R ligeramente desafinados)."""
    t = np.arange(int(dur * sr)) / sr
    env = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.35)
    L = sum(np.sin(2 * np.pi * f * (1 - detune) * t) for f in freqs)
    R = sum(np.sin(2 * np.pi * f * (1 + detune) * t) for f in freqs)
    return np.stack([L * env, R * env], axis=1).astype(np.float32) / len(freqs)


def _add(buf, sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= len(buf):
        return
    if sig.ndim == 1:
        sig = np.stack([sig * (1 - max(0, pan)), sig * (1 + min(0, pan))], axis=1)
    n = min(len(sig), len(buf) - i)
    buf[i:i + n] += sig[:n] * gain


CHORDS = [  # (raíz del bajo, notas del acorde)
    (36, [60, 64, 67]),   # C
    (33, [57, 60, 64]),   # Am
    (29, [53, 57, 60]),   # F
    (31, [55, 59, 62]),   # G
]
# Patrón de arpegio en corcheas (índice en [raíz, 3ª, 5ª, 8ª], None = silencio)
ARP = [0, 2, 1, 3, None, 2, 1, 2]


def generate_music(duration, bpm=96, seed=7):
    """Devuelve un array estéreo (N, 2) float32 normalizado a pico 0.9."""
    rng = np.random.default_rng(seed)
    beat = 60.0 / bpm
    bar = 4 * beat
    buf = np.zeros((int((duration + 2) * SR), 2), np.float32)

    n_bars = int(np.ceil(duration / bar)) + 1
    for b in range(n_bars):
        t0 = b * bar
        root, chord = CHORDS[b % 4]
        tones = [n + 12 for n in chord] + [chord[0] + 24]
        # colchón
        _add(buf, pad([mtof(n) for n in chord], bar + 0.3), t0, gain=0.10)
        # bajo en tiempos 1 y 3
        _add(buf, soft_bass(mtof(root + 12)), t0, gain=0.35)
        _add(buf, soft_bass(mtof(root + 12 + 7), vel=0.7), t0 + 2 * beat, gain=0.3)
        # arpegio de marimba (ligeramente humanizado)
        for k, idx in enumerate(ARP):
            if idx is None:
                continue
            jitter = rng.normal(0, 0.006)
            vel = 0.75 + 0.25 * (k % 2 == 0) + rng.normal(0, 0.04)
            pan = -0.35 if k % 2 else 0.35
            _add(buf, marimba(mtof(tones[idx]), vel=vel), t0 + k * beat / 2 + jitter,
                 gain=0.32, pan=pan)
        # campanillas cada dos compases
        if b % 2 == 1:
            _add(buf, bell(mtof(tones[3] + 12)), t0 + 3.5 * beat, gain=0.10, pan=0.2)
        # "shaker" muy suave en contratiempos
        for k in range(8):
            if k % 2:
                n = rng.normal(0, 1, int(0.04 * SR)).astype(np.float32)
                n = np.diff(n, prepend=0) * np.exp(-np.arange(len(n)) / SR * 90)
                _add(buf, n, t0 + k * beat / 2, gain=0.015)

    buf = buf[: int(duration * SR)]
    # fundidos de entrada y salida
    fade_in, fade_out = int(0.8 * SR), int(2.0 * SR)
    buf[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
    buf[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]
    return (buf / (np.abs(buf).max() + 1e-9) * 0.9).astype(np.float32)

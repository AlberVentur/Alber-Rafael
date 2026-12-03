"""Mezcla de sonido completa (sin música): ambientes + efectos + voces, según timeline.json."""
import json, re, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, lfilter

TL = json.load(open('timeline.json'))
SR = 48000; N = int((TL['total'] + 0.5) * SR)
L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(9)
bp = lambda x, lo, hi: sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
lp = lambda x, f: sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def add(x, at, pan=0.0, g=1.0):
    i = int(at * SR)
    if i >= N or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    x = x[:N - i] * g; L[i:i + len(x)] += x * (1 - pan); R[i:i + len(x)] += x * (1 + pan)
def fade(x, fi=0.05, fo=0.05):
    x = x.copy(); a, b = int(fi * SR), int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b)
    return x
tt = lambda d: np.arange(int(d * SR)) / SR
noise = lambda d: rng.standard_normal(int(d * SR))

# ---------- ambientes (duran toda la toma) ----------
def amb(kind, d):
    t = tt(d)
    if kind == 'day':
        x = bp(noise(d), 150, 1200) * 0.022
        for _ in range(int(d * 1.6)):
            at = rng.random() * (d - 0.3); n = int(.09 * SR); u = np.arange(n) / SR; f0 = 2600 + rng.random() * 1800
            ch = np.sin(2 * np.pi * np.cumsum(f0 + 1400 * np.sin(u * 60)) / SR) * np.sin(np.pi * u / .09) * 0.03
            for r in range(1 + rng.integers(0, 3)):
                i = int((at + r * .13) * SR); x[i:i + n] += ch[:len(x[i:i + n])]
        return x
    if kind == 'dusk':
        x = bp(noise(d), 120, 900) * 0.02
        cr = bp(noise(d), 4200, 5200) * (np.sin(2 * np.pi * 28 * t) > 0.6) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t)) * 0.03
        return x + cr
    if kind == 'night':   # cuarto del papá: grillos lejanos + zumbido
        cr = bp(noise(d), 4300, 5000) * (np.sin(2 * np.pi * 30 * t) > 0.7) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.5 * t)) * 0.012
        return cr + bp(noise(d), 60, 300) * 0.012 + 0.004 * np.sin(2 * np.pi * 50 * t)
    if kind == 'night_in':
        return bp(noise(d), 60, 400) * 0.014 + 0.003 * np.sin(2 * np.pi * 50 * t)
    if kind == 'room_tone':
        return bp(noise(d), 80, 600) * 0.012
    if kind == 'static':
        return bp(noise(d), 2500, 9000) * 0.03 + 0.012 * np.sin(2 * np.pi * 60 * t) + 0.006 * np.sin(2 * np.pi * 180 * t)
    if kind == 'hum':
        return 0.05 * (np.sin(2 * np.pi * 41 * t) + 0.8 * np.sin(2 * np.pi * 41.6 * t)) * np.clip(t / 2, 0, 1)
    if kind == 'clock':
        x = np.zeros(len(t))
        for k in np.arange(0.2, d, 1.0):
            n = int(.02 * SR); i = int(k * SR); x[i:i + n] += bp(rng.standard_normal(n), 2000, 6000)[:len(x[i:i + n])] * np.exp(-np.arange(n) / SR * 200)[:len(x[i:i + n])] * 0.08
        return x
    return None

# ---------- efectos puntuales ----------
def boom(d=1.8, f0=60, f1=26, a=0.7):
    u = tt(d); f = f0 + (f1 - f0) * u / d
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 2.2) + lp(noise(d), 300) * np.exp(-u * 9) * 2) * a
def glitch(d=0.25, a=0.25):
    x = noise(d) * (np.sin(2 * np.pi * 35 * tt(d)) > 0); return bp(x, 800, 6000) * a
def creak(d=1.2, a=0.2, rate=28):
    u = tt(d); s = (np.sin(2 * np.pi * np.cumsum(rate + 18 * np.sin(u * 5) + rng.normal(0, 4, len(u))) / SR) > 0.6).astype(float) - 0.2
    return bp(s, 400, 3000) * np.sin(np.pi * u / d) * a
def step(a=0.3, dark=120):
    n = .09; return bp(noise(n), dark, dark * 6) * np.exp(-tt(n) * 55) * a
def knock(a=0.6):
    u = tt(0.15); return (lp(noise(0.15), 600) * 3 + np.sin(2 * np.pi * 110 * u)) * np.exp(-u * 40) * a
def click(a=0.3):
    u = tt(0.05); return bp(noise(0.05), 1500, 7000) * np.exp(-u * 150) * a
def breath(d=2.5, a=0.12):
    u = tt(d); e = np.clip(np.sin(np.pi * u / (d / 2)) , 0, 1) ** 2
    return bp(noise(d), 300, 2500) * e * a
def sfx(name, d_shot):
    if name == 'boom': return boom()
    if name == 'glitch': return glitch()
    if name == 'creak': return creak(1.4, 0.22)
    if name == 'creak_slow': return creak(4.0, 0.18, 18)
    if name == 'wardrobe_open': return creak(0.8, 0.18, 35)
    if name == 'wardrobe_close': return np.concatenate([creak(0.4, 0.12, 40), knock(0.5)])
    if name == 'switch': return click(0.5)
    if name == 'low': return boom(3.0, 45, 30, 0.35)
    if name == 'breath': return breath()
    if name == 'crayon':
        x = np.zeros(int(4 * SR))
        for k in np.arange(0, 3.8, 0.18): add_into(x, bp(noise(0.12), 1500, 6000) * 0.04 * np.hanning(int(0.12 * SR)), k)
        return x
    if name == 'handle':
        x = np.zeros(int(1.2 * SR))
        for k in (0, .25, .5, .75): add_into(x, np.concatenate([click(0.35), lp(noise(0.08), 900) * 0.2]), k)
        return x
    if name == 'knock':
        x = np.zeros(int(2.0 * SR))
        for k in (0, .22, .44, 1.0, 1.2, 1.4): add_into(x, knock(0.7), k)
        return x
    if name == 'door_bang': return np.concatenate([knock(1.0), creak(0.6, 0.15, 45)])
    return None
def add_into(x, y, at):
    i = int(at * SR); y = y[:max(0, len(x) - i)]; x[i:i + len(y)] += y

def resolve(at, sh):
    if isinstance(at, (int, float)): return at
    m = re.match(r'L(\d+)\+([\d.]+)', at); ln = sh['lines'][int(m.group(1))]
    return ln['e'] + float(m.group(2))

P1, _ = sf.read('../p5/mix5.wav'); CL = json.load(open('recap.json'))
for sh in TL['shots']:
    st, d = sh['start'], sh['dur']
    if sh['mode'] == 'recap':   # audio original de la Parte 1
        add(boom(2.0, 55, 35, 0.3)[:, None].repeat(1, 1)[:, 0], st)
        pos = st + 2.0
        for a, b in CL:
            seg = P1[int(a * SR):int(b * SR)]
            seg = seg * np.r_[np.linspace(0, 1, 2400), np.ones(len(seg) - 4800), np.linspace(1, 0, 2400)][:, None]
            i = int(pos * SR); L[i:i + len(seg)] += seg[:, 0] * 0.9; R[i:i + len(seg)] += seg[:, 1] * 0.9
            pos += b - a
        continue
    for name, at in sh.get('sfx', []):
        a = amb(name, d)
        if a is not None:
            g = {'static': 1.0}.get(name, 1.0)
            add(fade(a, 0.3 if name != 'static' else 0.01, 0.05), st, 0, g); continue
        t0 = resolve(at, sh)
        if name == 'steps_walk':
            for k in np.arange(t0, t0 + 4.7, 0.507): add(step(.3, 120), st + k, -.1)
            for k in np.arange(t0, t0 + 4.9, 0.349): add(step(.17, 260), st + k, .15)
            continue
        if name == 'steps_room':
            for k in np.arange(t0, t0 + 1.6, 0.48): add(step(.25, 100), st + k, .2)
            continue
        if name == 'steps_hall':
            for k in np.arange(t0, d - 1.0, 0.62): add(step(.28, 100), st + k, 0)
            continue
        if name == 'notif':
            u = tt(0.5); x = (np.sin(2*np.pi*1320*u) * (u < .12) + np.sin(2*np.pi*1760*u) * (u > .15) * (u < .35)) * np.exp(-u*6) * 0.2
            add(x, st + t0); continue
        if name == 'run':
            for k in np.arange(t0, t0 + 3.7, 0.29): add(step(.45, 90), st + k, 0)
            continue
        x = sfx(name, d)
        if x is not None: add(x, st + t0, rng.uniform(-.15, .15))
    # cortes de cámara de seguridad: chasquido digital al entrar
    if sh['mode'] == 'cctv': add(glitch(0.08, 0.15), st)
    # voces
    for ln in sh['lines']:
        v, _ = sf.read(ln['file'])
        pan = {'papa': -0.08, 'sofi': 0.08, 'vecino': 0.12}.get(ln['who'], 0)
        g = 0.85 if ln['fx'] not in ('whisper',) else 0.95
        add(v, st + ln['s'], pan, g)

mix = np.stack([L, R], 1)
mix = np.tanh(mix * 1.3) / np.tanh(1.3); mix *= 0.93 / np.abs(mix).max()
sf.write('mix5.wav', mix.astype(np.float32), SR); print('ok', mix.shape[0] / SR)

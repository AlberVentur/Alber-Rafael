import numpy as np, wave
SR = 48000; D = 67.0; N = int(SR * D)
rng = np.random.default_rng(11)
t = np.arange(N) / SR

def conv(x, ir):
    n = len(x) + len(ir) - 1; f = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, f) * np.fft.rfft(ir, f), f)[:len(x)]
def reverb(x, sec=2.2, mix=0.4):
    L = int(SR * sec); ir = rng.standard_normal(L) * np.exp(-np.arange(L) / SR * 6.5 / sec)
    ir = conv(ir, np.ones(16) / 16); wet = conv(x, ir)
    wet *= (np.max(np.abs(x)) + 1e-9) / (np.max(np.abs(wet)) + 1e-9)
    return x * (1 - mix) + wet * mix
def gate(a, b, fi=0.3, fo=0.3): return np.clip((t - a) / fi, 0, 1) * np.clip((b - t) / fo, 0, 1)
def place(buf, sig, at):
    i = int(at * SR); n = min(len(sig), N - i)
    if n > 0: buf[i:i + n] += sig[:n]
def lowpass(x, k): return conv(x, np.ones(k) / k)

# ---------- cuatro (Karplus-Strong) ----------
def pluck(f, dur=1.6, bright=0.5):
    n = int(SR * dur); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p)
    buf = bright * buf + (1 - bright) * np.convolve(buf, np.ones(3) / 3, 'same')
    out = np.empty(n); idx = 0
    for i in range(n):
        out[i] = buf[idx]; nxt = (idx + 1) % p
        buf[idx] = 0.996 * 0.5 * (buf[idx] + buf[nxt]); idx = nxt
    return out * np.exp(-np.arange(n) / SR * 1.5)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
CH = {'D': [62, 66, 69, 74], 'A7': [61, 64, 67, 69], 'G': [62, 67, 71, 74], 'Bm': [62, 66, 71, 74], 'Em': [64, 67, 71, 76]}
cache = {}
def strum(ch, down=True, vol=1.0):
    key = (ch, down)
    if key not in cache:
        notes = CH[ch] if down else CH[ch][::-1]; s = np.zeros(int(SR * 1.8))
        for k, m in enumerate(notes):
            pl = pluck(NOTE(m), 1.7); i = int(k * 0.012 * SR); s[i:i + len(pl)] += pl[:len(s) - i]
        cache[key] = s / 4
    return cache[key] * vol
cuatro = np.zeros(N)
def joropo(start, end, prog, vol):
    beat = 60 / 168; x = start; bar = 0
    while x < end:
        ch = prog[bar % len(prog)]
        for k, (dn, acc) in enumerate([(True, 1.0), (False, 0.55), (True, 0.8)]):
            if x + k * beat < end: place(cuatro, strum(ch, dn, vol * acc), x + k * beat)
        x += 3 * beat; bar += 1
joropo(0.3, 13.2, ['D', 'D', 'A7', 'A7', 'G', 'A7', 'D', 'D'], 0.9)
joropo(55.3, 61.5, ['Bm', 'G', 'D', 'A7', 'Bm', 'G', 'A7', 'D'], 0.55)
cuatro *= np.clip((13.4 - t) / 1.2, 0, 1) * (t < 20) + gate(55.3, 62.0, 0.8, 1.2) * (t > 50)
cuatro = reverb(cuatro, 1.6, 0.3)

# ---------- ambience ----------
wn = rng.standard_normal(N); wind = conv(wn, np.exp(-np.arange(2400) / 300.0)); wind /= np.max(np.abs(wind))
wind *= (0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * t + 1) ** 2) * 0.09 * gate(0, 64.5, 1, 0.5)
crick = np.zeros(N)
for f0, rate, ph, amp in [(4300, 28, 0.0, 0.04), (4700, 33, 0.4, 0.03), (3900, 25, 0.9, 0.025)]:
    crick += amp * np.sin(2 * np.pi * f0 * t) * (np.sin(2 * np.pi * rate * t + ph) > 0.3) * (np.sin(2 * np.pi * 1.3 * t + ph * 3) > -0.2)
crick = lowpass(crick, 30) * (np.clip((18.0 - t) / 0.03, 0, 1) + gate(56, 66, 2, 1) * 0.6)

# ---------- whistle ----------
def whistle(notes, start, dn, amp, glide=0.06):
    f = np.zeros(N); a = np.zeros(N)
    for i, hz in enumerate(notes):
        m = (t >= start + i * dn) & (t < start + (i + 1) * dn); f[m] = hz; a[m] = 1
    k = int(SR * glide); fs = conv(f, np.ones(k) / k); fs[fs < 1] = notes[0]
    ph = 2 * np.pi * np.cumsum(fs * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t))) / SR
    ae = conv(a, np.ones(2000) / 2000)
    return (np.sin(ph) + 0.15 * np.sin(2 * ph) + rng.standard_normal(N) * 0.07) * ae * amp
scale = [1046, 1175, 1318, 1397, 1568, 1760, 1976]
far = whistle(scale, 18.5, 0.4, 0.1) + whistle(scale, 22.6, 0.36, 0.13) + whistle(scale[:4], 62.3, 0.45, 0.05)
far = reverb(lowpass(far, 8), 2.8, 0.7)
close = whistle([1568, 1760, 1976, 1976, 1760], 45.5, 0.32, 0.3, 0.12) * np.clip((52.8 - t) / 0.1, 0, 1)
close = reverb(close, 1.2, 0.3)

# ---------- score ----------
def pad(freqs, amp, env):
    s = np.zeros(N)
    for fq in freqs:
        for det in (-0.25, 0.25):
            ph = 2 * np.pi * (fq + det) * t; s += (np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph))
    return lowpass(s, 20) * amp / len(freqs) * env
tension = pad([73.4, 110, 146.8, 155.6], 0.10, gate(17.5, 42.6, 3, 0.2)) + pad([73.4, 103.8, 146.8], 0.13, gate(43.0, 53.6, 1.5, 0.3))
dr_f = 46 + 12 * np.clip((t - 18) / 24, 0, 1); drone = np.sin(2 * np.pi * np.cumsum(dr_f) / SR) * 0.15 * gate(18, 53.5, 3, 0.2)
warm = pad([146.8, 185, 220, 293.7], 0.07, gate(55.0, 65.0, 1.5, 1.5))
perc = np.zeros(N)
def thump(f=55, dec=14, amp=0.6, noise=0.2):
    n = int(SR * 0.6); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * (f + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * dec) + rng.standard_normal(n) * np.exp(-tt * 40) * noise) * amp
beat = 60 / 150 / 2; x = 31.0; k = 0
while x < 42.5:
    perc_amp = 0.35 + 0.35 * (x - 31) / 11.5
    place(perc, thump(58 if k % 4 == 0 else 90, 16, perc_amp * (1 if k % 2 == 0 else 0.55), 0.25), x); x += beat; k += 1
for bt in np.arange(27.2, 31.0, 0.6):
    place(perc, thump(48, 22, 0.45, 0), bt); place(perc, thump(48, 22, 0.3, 0), bt + 0.16)
place(perc, thump(40, 6, 0.9, 0.4), 42.75)                       # fall
glass = np.zeros(int(SR * 0.5)); gt = np.arange(len(glass)) / SR
for hz in (2900, 4100, 5300): glass += np.sin(2 * np.pi * hz * gt) * np.exp(-gt * 18) * 0.12
place(perc, glass, 43.0)
sting = np.zeros(int(SR * 4)); st = np.arange(len(sting)) / SR
sting += np.sin(2 * np.pi * (60 * np.exp(-st * 1.5) + 30) * st) * np.exp(-st * 1.6) * 0.8
sting += rng.standard_normal(len(sting)) * np.exp(-st * 9) * 0.3
for hz in (1244, 1318, 1864): sting += np.sin(2 * np.pi * hz * st) * np.exp(-st * 2.5) * 0.06
place(perc, reverb(np.pad(sting, (0, SR)), 2.5, 0.35)[:len(sting)], 46.3)
crack = np.zeros(int(SR * 0.4)); ct = np.arange(len(crack)) / SR
crack += rng.standard_normal(len(crack)) * np.exp(-ct * 70) * 1.0; crack = crack - lowpass(crack, 6)
place(perc, reverb(np.pad(crack, (0, SR)), 1.8, 0.4)[:SR], 53.4)
whoosh = rng.standard_normal(int(SR * 2.2)); wt = np.arange(len(whoosh)) / SR
whoosh = lowpass(whoosh, 12) * np.sin(np.pi * wt / 2.2) ** 2 * 0.35
place(perc, reverb(whoosh, 2.5, 0.5), 53.5)
boom = np.zeros(int(SR * 3)); bt2 = np.arange(len(boom)) / SR
boom += np.sin(2 * np.pi * 38 * bt2) * np.exp(-bt2 * 1.4) * 0.5
place(perc, boom, 64.3)

mix = cuatro * 0.55 + wind + crick + far + close + tension + drone + warm + perc
mix *= np.clip(t / 0.4, 0, 1) * np.clip((D - t) / 1.0, 0, 1)
mix /= np.max(np.abs(mix)) * 1.15
st2 = np.stack([mix + 0.015 * np.roll(mix, 300), mix + 0.015 * np.roll(mix, -300)], 1); st2 /= np.max(np.abs(st2)) * 1.1
with wave.open('music60.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st2 * 32767).astype(np.int16).tobytes())
print('ok')

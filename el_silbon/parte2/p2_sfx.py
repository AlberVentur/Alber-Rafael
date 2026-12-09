"""Part 2 soundscape (no music) on the narration timeline (113 s)."""
import numpy as np, wave
SR = 48000; D = 113.0; N = int(SR * D)
rng = np.random.default_rng(7)
t = np.arange(N) / SR
def conv(x, ir):
    n = len(x) + len(ir) - 1; f = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, f) * np.fft.rfft(ir, f), f)[:len(x)]
def reverb(x, sec=2.0, mix=0.4):
    L = int(SR * sec); ir = rng.standard_normal(L) * np.exp(-np.arange(L) / SR * 6.5 / sec)
    ir = conv(ir, np.ones(16) / 16); wet = conv(x, ir)
    wet *= (np.max(np.abs(x)) + 1e-9) / (np.max(np.abs(wet)) + 1e-9)
    return x * (1 - mix) + wet * mix
def lowpass(x, k): return conv(x, np.ones(k) / k)
def gate(a, b, fi=0.3, fo=0.3): return np.clip((t - a) / fi, 0, 1) * np.clip((b - t) / fo, 0, 1)
def place(buf, sig, at):
    i = int(at * SR); n = min(len(sig), N - i)
    if n > 0: buf[i:i + n] += sig[:n]
def burst(sec): return np.arange(int(SR * sec)) / SR
FB = gate(16.3, 31.0, 0.4, 0.4)           # flashback
NOW = 1 - FB
# night wind (stronger when the mist comes in), silent night otherwise
wn = rng.standard_normal(N); wind = conv(wn, np.exp(-np.arange(2400) / 300.0)); wind /= np.max(np.abs(wind))
wind *= (0.55 + 0.45 * np.sin(2 * np.pi * 0.08 * t + 1) ** 2) * (0.07 + 0.08 * gate(7.3, 11.3, 0.8, 1.2)) * NOW
# flashback: stream, birds, crickets
stream = lowpass(rng.standard_normal(N), 6) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t) * np.sin(2 * np.pi * 0.9 * t)); stream = stream / np.max(np.abs(stream)) * 0.05 * gate(16.3, 23.6, 0.4, 0.3)
birds = np.zeros(N)
for x in np.arange(16.6, 30.5, 1.3):
    tt = burst(0.25); f = rng.uniform(2600, 3600) + 900 * np.sin(2 * np.pi * rng.uniform(8, 14) * tt)
    place(birds, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / 0.25) ** 2 * 0.02, x + rng.uniform(0, 0.6))
birds = reverb(birds, 1.0, 0.4) * FB
crick = np.zeros(N)
for f0, rate, ph, amp in [(4300, 28, 0.0, 0.02), (4700, 33, 0.4, 0.016)]:
    crick += amp * np.sin(2 * np.pi * f0 * t) * (np.sin(2 * np.pi * rate * t + ph) > 0.3) * (np.sin(2 * np.pi * (1.1 + ph * 0.2) * t + ph * 3) > -0.2)
crick = lowpass(crick, 30) * FB
sfx = np.zeros(N)
def step(amp, dark=8, dec=60):
    tt = burst(0.12); return (lowpass(rng.standard_normal(len(tt)), dark) * np.exp(-tt * dec) + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 40) * 0.6) * amp
def bones_rattle(amp=0.08, n=6, spread=0.15):
    s = np.zeros(int(SR * (spread + 0.1))); tt = burst(0.04)
    for k in range(n):
        i = int(rng.uniform(0, spread) * SR); s[i:i + len(tt)] += np.sin(2 * np.pi * rng.uniform(900, 1900) * tt) * np.exp(-tt * 110) * amp
    return s
def clink(amp, f0=2400):
    tt = burst(0.5); return sum(np.sin(2 * np.pi * f0 * m * tt) * np.exp(-tt * (12 + 6 * m)) / m for m in (1, 2.76, 5.4)) * amp
def whoosh(at, dur, amp, up=True):
    tt = burst(dur); env = np.sin(np.pi * tt / dur) ** 2; n = lowpass(rng.standard_normal(len(tt)), 3 if up else 6)
    place(sfx, n * env * amp, at)
def thud(at, amp, f=48):
    tt = burst(0.9); place(sfx, (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 6) + lowpass(rng.standard_normal(len(tt)), 14) * np.exp(-tt * 20) * 0.5) * amp, at)
# tranca sliding + door creak
tt = burst(0.9); place(sfx, lowpass(rng.standard_normal(len(tt)), 3) * (0.5 + 0.5 * np.sin(2 * np.pi * 23 * tt)) * np.sin(np.pi * tt / 0.9) * 0.07, 0.1)
tt = burst(2.6); f = 230 + 80 * np.sin(2 * np.pi * 0.7 * tt) + 40 * np.sin(2 * np.pi * 3.3 * tt)
place(sfx, reverb(np.sin(2 * np.pi * np.cumsum(f) / SR) * (np.sin(2 * np.pi * 29 * tt) > 0.2) * np.sin(np.pi * tt / 2.6) * 0.06, 1.5, 0.35), 1.0)
thud(5.05, 0.18)                                                     # the sack
# heartbeat
for a, b in [(11.2, 16.2), (38.9, 49.3), (84.6, 100.6)]:
    for x in np.arange(a, b, 0.78):
        for off, g in [(0, 1.0), (0.17, 0.65)]:
            tt = burst(0.3); place(sfx, np.sin(2 * np.pi * 46 * tt) * np.exp(-tt * 24) * 0.2 * g, x + off)
whoosh(15.9, 0.8, 0.12); whoosh(30.7, 0.7, 0.12, False)            # into / out of the memory
tt = burst(0.5); place(sfx, lowpass(rng.standard_normal(len(tt)), 25) * np.exp(-tt * 9) * 0.12, 22.2)   # mud squelch
place(sfx, bones_rattle(0.05, 2, 0.05), 24.3); place(sfx, clink(0.05), 25.85)                          # bone into tin, lid
tt = burst(1.6); place(sfx, lowpass(rng.standard_normal(len(tt)), 2) * np.sin(np.pi * tt / 1.6) * 0.03, 26.6)  # scrape under the hammock
for x in np.arange(31.3, 33.2, 0.6): place(sfx, step(0.04, 10, 50), x)                                # she turns
place(sfx, clink(0.04, 1900), 42.1); place(sfx, clink(0.05, 2100), 44.65)                              # tin taken out, lid off
for x in [51.45, 51.7, 52.05]:                                                                        # knuckles cracking
    tt = burst(0.05); place(sfx, rng.standard_normal(len(tt)) * np.exp(-tt * 120) * 0.12, x)
# low rumble under the shadow
rum = lowpass(rng.standard_normal(N), 200); rum = rum / np.max(np.abs(rum)) * 0.25 * gate(56.0, 63.6, 1.5, 0.8); sfx += rum
for x in np.arange(68.7, 70.4, 0.5): place(sfx, step(0.05, 10, 50), x)                                # Pedrito's step
tt = burst(1.2); place(sfx, lowpass(rng.standard_normal(len(tt)), 2) * np.sin(np.pi * tt / 1.2) ** 2 * 0.035, 73.6)  # whisper air
thud(87.85, 0.22, 40)                                                                                  # she stops smiling
# whistle
def whistle(notes, start, dn, amp, glide=0.06):
    f = np.zeros(N); a = np.zeros(N)
    for i, hz in enumerate(notes):
        m = (t >= start + i * dn) & (t < start + (i + 1) * dn); f[m] = hz; a[m] = 1
    k = int(SR * glide); fs = conv(f, np.ones(k) / k); fs[fs < 1] = notes[0]
    ph = 2 * np.pi * np.cumsum(fs * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t))) / SR
    ae = conv(a, np.ones(2000) / 2000)
    return (np.sin(ph) + 0.15 * np.sin(2 * ph) + rng.standard_normal(N) * 0.07) * ae * amp
scale = [1046, 1175, 1318, 1397, 1568, 1760, 1976]
far = whistle(scale, 92.7, 0.4, 0.07) + whistle(scale[:3], 110.4, 0.5, 0.05)
far = reverb(lowpass(far, 8), 2.8, 0.7)
close = reverb(whistle([1976], 100.75, 1.1, 0.13, 0.1), 1.2, 0.3)
thud(100.75, 0.3, 44)
place(sfx, bones_rattle(0.1, 10, 0.4), 107.7); place(sfx, bones_rattle(0.08, 8, 0.4), 108.4)        # the sack moves
mix = wind + stream + birds + crick + far + close + sfx
mix *= np.clip(t / 0.2, 0, 1) * np.clip((D - t) / 1.2, 0, 1)
mix /= np.max(np.abs(mix)) * 1.15
st = np.stack([mix + 0.02 * np.roll(mix, 300), mix + 0.02 * np.roll(mix, -300)], 1); st /= np.max(np.abs(st)) * 1.1
with wave.open('p2_sfx.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok')

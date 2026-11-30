"""30 s dialogue short: natural soundscape only (no music)."""
import numpy as np, wave
SR = 48000; D = 34.0; N = int(SR * D)
rng = np.random.default_rng(9)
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
def place(buf, sig, at):
    i = int(at * SR); n = min(len(sig), N - i)
    if n > 0: buf[i:i + n] += sig[:n]
def burst(sec): return np.arange(int(SR * sec)) / SR
wn = rng.standard_normal(N); wind = conv(wn, np.exp(-np.arange(2400) / 300.0)); wind /= np.max(np.abs(wind))
wind *= (0.55 + 0.45 * np.sin(2 * np.pi * 0.1 * t + 1) ** 2) * 0.08
def whistle(notes, start, dn, amp, glide=0.06):
    f = np.zeros(N); a = np.zeros(N)
    for i, hz in enumerate(notes):
        m = (t >= start + i * dn) & (t < start + (i + 1) * dn); f[m] = hz; a[m] = 1
    k = int(SR * glide); fs = conv(f, np.ones(k) / k); fs[fs < 1] = notes[0]
    ph = 2 * np.pi * np.cumsum(fs * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t))) / SR
    ae = conv(a, np.ones(2000) / 2000)
    return (np.sin(ph) + 0.15 * np.sin(2 * ph) + rng.standard_normal(N) * 0.07) * ae * amp
sc = [1046, 1175, 1318, 1397, 1568, 1760, 1976]
far = whistle(sc, 0.2, 0.4, 0.09) + whistle(sc, 13.0, 0.45, 0.06) + whistle(sc[:5], 19.4, 0.45, 0.07)   # stops dead at ~21.65
far *= np.clip((21.65 - t) / 0.03, 0, 1) + (t < 18)
far = reverb(lowpass(far, 8), 2.8, 0.7)
close = reverb(whistle([1976, 1568], 30.4, 0.55, 0.16, 0.12), 1.2, 0.3)
sfx = np.zeros(N)
def step(amp, dark=8, dec=60):
    tt = burst(0.12); return (lowpass(rng.standard_normal(len(tt)), dark) * np.exp(-tt * dec) + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 40) * 0.6) * amp
for x in np.arange(9.4, 13.0, 0.55): place(sfx, step(0.1), x + rng.uniform(-0.05, 0.05))         # father's drunk steps
for x, hz in [(10.6, 2400), (12.1, 2600)]:                                                         # bottle clink
    tt = burst(0.3); place(sfx, np.sin(2 * np.pi * hz * tt) * np.exp(-tt * 20) * 0.05, x)
for x in [12.95, 13.2]:                                                                             # knock knock
    tt = burst(0.2); place(sfx, (np.sin(2 * np.pi * 120 * tt) * np.exp(-tt * 30) + lowpass(rng.standard_normal(len(tt)), 6) * np.exp(-tt * 50)) * 0.25, x)
tt = burst(0.3); place(sfx, lowpass(rng.standard_normal(len(tt)), 6) * np.exp(-tt * 12) * 0.1, 8.9)  # lamp out
for x in np.arange(21.9, 27.5, 0.8):                                                                # heartbeat in the silence
    for off, g in [(0, 1.0), (0.17, 0.6)]:
        tt = burst(0.3); place(sfx, np.sin(2 * np.pi * 46 * tt) * np.exp(-tt * 24) * 0.2 * g, x + off)
def bones(amp=0.08, n=8):
    s = np.zeros(int(SR * 0.5)); tt = burst(0.04)
    for k in range(n):
        i = int(rng.uniform(0, 0.35) * SR); s[i:i + len(tt)] += np.sin(2 * np.pi * rng.uniform(900, 1900) * tt) * np.exp(-tt * 110) * amp
    return s
place(sfx, bones(0.09), 27.3); place(sfx, bones(0.12), 28.5)
tt = burst(1.4); place(sfx, reverb(lowpass(rng.standard_normal(len(tt)), 6) * np.sin(np.pi * tt / 1.4) ** 2 * 0.06, 1.0, 0.3), 28.7)   # breath behind him
mix = wind + far + close + sfx
mix[int(31.7 * SR):] *= np.exp(-(t[int(31.7 * SR):] - 31.7) * 2.5)
mix /= np.max(np.abs(mix)) * 1.15
st = np.stack([mix + 0.02 * np.roll(mix, 300), mix + 0.02 * np.roll(mix, -300)], 1); st /= np.max(np.abs(st)) * 1.1
with wave.open('sfx30.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok')

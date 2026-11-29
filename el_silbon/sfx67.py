"""Natural soundscape only (no music): wind, crickets, the Silbón's whistle, footsteps and effects. Master timeline 67 s."""
import numpy as np, wave
SR = 48000; D = 67.0; N = int(SR * D)
rng = np.random.default_rng(21)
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

# wind (always) — slightly stronger in the empty llano and when the Silbón is near
wn = rng.standard_normal(N); wind = conv(wn, np.exp(-np.arange(2400) / 300.0)); wind /= np.max(np.abs(wind))
wind *= (0.55 + 0.45 * np.sin(2 * np.pi * 0.09 * t + 1) ** 2) * (0.10 + 0.05 * gate(43, 53, 2, 1))
# crickets + a distant frog/toad: alive at first, stop dead at 18 s, slowly return at the end
crick = np.zeros(N)
for f0, rate, ph, amp in [(4300, 28, 0.0, 0.035), (4700, 33, 0.4, 0.028), (3900, 25, 0.9, 0.022), (5100, 37, 1.7, 0.015)]:
    crick += amp * np.sin(2 * np.pi * f0 * t) * (np.sin(2 * np.pi * rate * t + ph) > 0.3) * (np.sin(2 * np.pi * (1.1 + ph * 0.2) * t + ph * 3) > -0.2)
frog = np.zeros(N)
for x in np.arange(0.6, 18, 1.7):
    n = int(SR * 0.18); tt = np.arange(n) / SR
    place(frog, np.sin(2 * np.pi * 180 * tt + 3 * np.sin(2 * np.pi * 30 * tt)) * np.sin(np.pi * tt / 0.18) * 0.03, x + rng.uniform(0, 0.4))
life = np.clip((18.0 - t) / 0.04, 0, 1) + gate(56, 67, 3, 1) * 0.7
crick = lowpass(crick, 30) * life; frog = lowpass(frog, 4) * life

# the whistle (do-re-mi-fa-sol-la-si)
def whistle(notes, start, dn, amp, glide=0.06):
    f = np.zeros(N); a = np.zeros(N)
    for i, hz in enumerate(notes):
        m = (t >= start + i * dn) & (t < start + (i + 1) * dn); f[m] = hz; a[m] = 1
    k = int(SR * glide); fs = conv(f, np.ones(k) / k); fs[fs < 1] = notes[0]
    ph = 2 * np.pi * np.cumsum(fs * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t))) / SR
    ae = conv(a, np.ones(2000) / 2000)
    return (np.sin(ph) + 0.15 * np.sin(2 * ph) + rng.standard_normal(N) * 0.07) * ae * amp
scale = [1046, 1175, 1318, 1397, 1568, 1760, 1976]
far = whistle(scale, 18.5, 0.4, 0.10) + whistle(scale, 22.6, 0.36, 0.13) + whistle(scale[:5], 61.0, 0.42, 0.06)
far = reverb(lowpass(far, 8), 2.8, 0.7)
close = whistle([1568, 1760, 1976, 1976, 1760], 45.6, 0.32, 0.30, 0.12) * np.clip((52.8 - t) / 0.1, 0, 1)
close = close + whistle(scale, 46.2 - 0.0, 0.0001, 0, 0.06) * 0  # placeholder keeps shapes equal
close = reverb(close, 1.2, 0.3)
# end sting whistle (source 46.2–47.7 is reused as the final shot in the edit)

sfx = np.zeros(N)
def step(amp, dark=8, dec=60):
    n = int(SR * 0.12); tt = np.arange(n) / SR
    s = lowpass(rng.standard_normal(n), dark) * np.exp(-tt * dec) + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 40) * 0.6
    return s * amp
# boy walking (13.4–18) and running (31–42.4)
for x in np.arange(13.45, 18.0, 60 / 7 / (2 * 2.2) * 2): place(sfx, step(0.10), x)
for x in np.arange(31.0, 42.4, 0.24): place(sfx, step(0.16, 6, 50) * rng.uniform(0.8, 1.1), x)
# breathing while running
br = np.zeros(N)
for x in np.arange(31.1, 42.3, 0.48):
    n = int(SR * 0.22); tt = np.arange(n) / SR
    place(br, lowpass(rng.standard_normal(n), 3) * np.sin(np.pi * tt / 0.22) * 0.05, x)
sfx += br - lowpass(br, 40)
# the Silbón's heavy slow steps + bones in the sack (35.5–38.3, and 45.5–50)
for x in list(np.arange(35.6, 38.3, 0.62)) + list(np.arange(45.6, 49.8, 0.9)):
    place(sfx, step(0.28, 14, 25), x)
    n = int(SR * 0.25); tt = np.arange(n) / SR; bones = np.zeros(n)
    for k in range(6):
        i = int(rng.uniform(0, 0.15) * SR); m = int(0.03 * SR)
        bones[i:i + m] += np.sin(2 * np.pi * rng.uniform(900, 1800) * tt[:m]) * np.exp(-tt[:m] * 120) * 0.08
    place(sfx, bones, x + 0.05)
# fall: body thud, lantern clank + glass
n = int(SR * 0.6); tt = np.arange(n) / SR
place(sfx, (np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 10) + lowpass(rng.standard_normal(n), 10) * np.exp(-tt * 20)) * 0.5, 42.75)
for hz, at in [(2900, 43.0), (4100, 43.02), (5300, 43.05), (2300, 43.18)]:
    n = int(SR * 0.4); tt = np.arange(n) / SR; place(sfx, np.sin(2 * np.pi * hz * tt) * np.exp(-tt * 16) * 0.09, at)
# lantern flame dying (soft hiss)
n = int(SR * 0.8); tt = np.arange(n) / SR; place(sfx, (rng.standard_normal(n) - lowpass(rng.standard_normal(n), 4)) * np.exp(-tt * 4) * 0.03, 43.1)
# father running in (50.0–50.8)
for x in np.arange(50.0, 50.8, 0.2): place(sfx, step(0.2, 10, 40), x)
# whip crack
n = int(SR * 0.4); tt = np.arange(n) / SR
crack = rng.standard_normal(n) * np.exp(-tt * 70); crack = crack - lowpass(crack, 6)
swish = lowpass(rng.standard_normal(int(SR * 0.35)), 5) * np.sin(np.linspace(0, np.pi, int(SR * 0.35))) * 0.25
place(sfx, swish, 52.9); place(sfx, reverb(np.pad(crack, (0, SR)), 1.8, 0.4)[:SR] * 0.9, 53.4)
# the Silbón dissolves: wind gust swelling and fading (natural, no music)
n = int(SR * 2.2); tt = np.arange(n) / SR
place(sfx, reverb(lowpass(rng.standard_normal(n), 14) * np.sin(np.pi * tt / 2.2) ** 2 * 0.3, 2.5, 0.5), 53.5)
# door creak + footsteps of the family at home (55.0)
n = int(SR * 0.7); tt = np.arange(n) / SR
place(sfx, np.sin(2 * np.pi * (300 + 120 * np.sin(2 * np.pi * 3 * tt)) * tt) * (np.sin(2 * np.pi * 37 * tt) > 0) * np.exp(-tt * 3) * 0.03, 55.1)

mix = wind + crick + frog + far + close + sfx
mix *= np.clip(t / 0.3, 0, 1) * np.clip((D - t) / 1.0, 0, 1)
mix /= np.max(np.abs(mix)) * 1.15
st = np.stack([mix + 0.02 * np.roll(mix, 300), mix + 0.02 * np.roll(mix, -300)], 1); st /= np.max(np.abs(st)) * 1.1
with wave.open('sfx67.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok')

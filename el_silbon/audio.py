import numpy as np, wave
SR = 48000; D = 16.0; N = int(SR * D)
rng = np.random.default_rng(7)
t = np.arange(N) / SR

def lp(x, a):  # one-pole lowpass
    y = np.empty_like(x); acc = 0.0
    # vectorised via cumulative filter using lfilter-like recurrence in chunks
    for i in range(len(x)):
        acc += a * (x[i] - acc); y[i] = acc
    return y

def conv(x, ir):
    n = len(x) + len(ir) - 1; f = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, f) * np.fft.rfft(ir, f), f)[:len(x)]

def reverb(x, sec=2.2, mix=0.5):
    L = int(SR * sec); ir = rng.standard_normal(L) * np.exp(-np.arange(L) / SR * 6.5 / sec)
    ir = conv(ir, np.ones(12) / 12)  # darken
    wet = conv(x, ir); wet /= (np.max(np.abs(wet)) + 1e-9); wet *= np.max(np.abs(x)) + 1e-9
    return x * (1 - mix) + wet * mix

def env(start, end, fade_in=0.05, fade_out=0.3):
    e = np.clip((t - start) / fade_in, 0, 1) * np.clip((end - t) / fade_out, 0, 1)
    return e

# --- wind: filtered noise, slow gusts
wn = rng.standard_normal(N)
wind = conv(wn, np.exp(-np.arange(2400) / 300.0)); wind /= np.max(np.abs(wind))
wind *= 0.5 + 0.5 * np.sin(2 * np.pi * 0.17 * t + 1) ** 2
wind *= 0.10

# --- crickets (stop abruptly at 5.5s)
crick = np.zeros(N)
for f0, rate, ph, amp in [(4300, 28, 0.0, 0.05), (4700, 33, 0.4, 0.035), (3900, 25, 0.9, 0.03)]:
    pulse = (np.sin(2 * np.pi * rate * t + ph) > 0.3).astype(float)
    group = (np.sin(2 * np.pi * 1.3 * t + ph * 3) > -0.2).astype(float)
    crick += amp * np.sin(2 * np.pi * f0 * t) * pulse * group
crick = conv(crick, np.ones(30) / 30) * 1.0
crick *= np.clip((9.0 - t) / 0.03, 0, 1)

# --- whistle synth
def whistle(notes, start, dur_note, amp, glide=0.06):
    out = np.zeros(N); f = np.zeros(N); a = np.zeros(N)
    for i, hz in enumerate(notes):
        s = start + i * dur_note
        m = (t >= s) & (t < s + dur_note)
        f[m] = hz
        a[m] = 1
    # smooth frequency (glides) and amplitude
    k = int(SR * glide)
    fs = conv(f, np.ones(k) / k); fs[fs < 1] = notes[0]
    vib = 1 + 0.012 * np.sin(2 * np.pi * 5.5 * t)
    phase = 2 * np.pi * np.cumsum(fs * vib) / SR
    ae = conv(a, np.ones(int(SR * 0.04)) / int(SR * 0.04))
    breath = rng.standard_normal(N) * 0.08
    out = (np.sin(phase) + 0.15 * np.sin(2 * phase) + breath) * ae * amp
    return out

# famous ascending scale (do re mi fa sol la si), heard far away
scale = [1046, 1175, 1318, 1397, 1568, 1760, 1976]
far = whistle(scale, 6.5, 0.4, 0.12)
far = conv(far, np.ones(8) / 8)  # distance: duller
far = reverb(far, 2.6, 0.7)
# close whistle in shot 3: single long rising-falling note, loud and dry
close = whistle([1568, 1760, 1976, 1976], 13.5, 0.3, 0.32, glide=0.12)
close *= np.clip((14.6 - t) / 0.08, 0, 1)
close = reverb(close, 1.0, 0.25)

# --- drone rising in shot 2-3
drone_f = 55 + 10 * np.clip((t - 9.0) / 5.0, 0, 1)
dph = 2 * np.pi * np.cumsum(drone_f) / SR
drone = (np.sin(dph) + 0.5 * np.sin(1.01 * 2 * dph) + 0.25 * np.sin(3.03 * dph)) * 0.16
drone *= np.clip((t - 8.8) / 1.5, 0, 1) * np.clip((14.6 - t) / 0.05, 0, 1)

# --- heartbeat during close-up
hb = np.zeros(N)
for bt in np.arange(10.0, 13.6, 0.62):
    for off, g in [(0, 1.0), (0.16, 0.7)]:
        m = t >= bt + off; tt = t[m] - (bt + off)
        hb[m] += g * np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 22)
hb *= 0.3

# --- stinger when eyes light up (8.6s) + tail on title
st = np.zeros(N)
m = t >= 13.9; tt = t[m] - 13.9
st[m] += np.sin(2 * np.pi * (60 * np.exp(-tt * 1.5) + 30) * tt) * np.exp(-tt * 2.2) * 0.7
st[m] += rng.standard_normal(m.sum()) * np.exp(-tt * 9) * 0.25
for hz in [1244, 1318, 1864]:
    st[m] += np.sin(2 * np.pi * hz * tt) * np.exp(-tt * 3) * 0.05
st = reverb(st, 2.5, 0.35)
m = t >= 14.75; tt = t[m] - 14.75
st[m] += np.sin(2 * np.pi * 38 * tt) * np.exp(-tt * 1.6) * 0.35  # boom on title

mix = wind * np.clip((14.6 - t) / 0.1, 0, 1) + crick + far + close + drone + hb + st
mix *= np.clip(t / 0.3, 0, 1) * np.clip((D - t) / 0.25, 0, 1)
mix /= np.max(np.abs(mix)) * 1.12
# simple stereo: far whistle slightly right, rest centre
L = mix + 0.02 * np.roll(mix, 300); R = mix + 0.02 * np.roll(mix, -300) + far * 0.05
st2 = np.stack([L, R], 1); st2 /= np.max(np.abs(st2)) * 1.05
with wave.open('audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st2 * 32767).astype(np.int16).tobytes())
print('ok')

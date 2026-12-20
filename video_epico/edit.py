import math, subprocess, wave, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import signal

FPS = 30; VW, VH = 1080, 1920
BPM = 90; BEAT = 60 / BPM          # 0.6667 s
DROP = 12 * BEAT                    # 8.0 s
END = 22 * BEAT                     # 14.667 s
DUR = 16.3
NF = int(DUR * FPS)
rng = np.random.default_rng(11)

# (out_start, out_end, src_start, speed, zoom0, zoom1)
EDL = [
    (0.0, 3 * BEAT, 4.50, 0.80, 1.08, 1.16),          # pants -> shoes pan
    (3 * BEAT, 5 * BEAT, 9.00, 1.00, 1.05, 1.12),     # shirt detail
    (5 * BEAT, 7 * BEAT, 7.00, 1.00, 1.10, 1.18),     # hands + glasses
    (7 * BEAT, 9 * BEAT, 1.60, 1.00, 1.04, 1.10),     # the look
    (9 * BEAT, DROP, 11.40, 0.75, 1.06, 1.16),        # putting the glasses on (slow)
    (DROP, DROP + 3 * BEAT, 12.95, 0.50, 1.18, 1.06), # REVEAL slow-mo
    (DROP + 3 * BEAT, DROP + 5 * BEAT, 13.95, 0.55, 1.06, 1.12),  # turns
    (DROP + 5 * BEAT, END, 14.70, 0.60, 1.04, 1.14),  # walks to camera
    (END, DUR, 16.10, 0.0, 1.14, 1.20),               # freeze frame
]
CUTS = [e[0] for e in EDL]

def ease(t): t = min(1, max(0, t)); return t * t * (3 - 2 * t)

# ---------------------------------------------------------------- source (60 fps interpolated)
SRC = None
def load():
    global SRC
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "src60.mp4", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         capture_output=True, check=True).stdout
    SRC = np.frombuffer(raw, np.uint8).reshape(-1, 1920, 1080, 3)
def src(t): return SRC[min(len(SRC) - 1, max(0, int(round(t * 60))))]

# ---------------------------------------------------------------- cinematic grade (teal & orange)
x = np.arange(256) / 255.0
def curve(v, lift, gain, gamma):
    return np.clip((lift + (gain - lift) * v) ** gamma, 0, 1)
s_curve = 1 / (1 + np.exp(-(x - 0.48) * 7)); s_curve = (s_curve - s_curve[0]) / (s_curve[-1] - s_curve[0])
base = 0.12 * x + 0.88 * s_curve
LUT_R = (curve(base, 0.0, 1.00, 1.0) * 255).astype(np.float32)
LUT_G = (curve(base, 0.008, 0.97, 1.05) * 255).astype(np.float32)
LUT_B = (curve(base, 0.03, 0.92, 1.08) * 255).astype(np.float32)
yy, xx = np.mgrid[0:VH, 0:VW]
VIG = (1 - 0.55 * np.clip(((xx - VW / 2) / (VW * 0.68)) ** 2 + ((yy - VH / 2) / (VH * 0.58)) ** 2 - 0.15, 0, 1))[..., None].astype(np.float32)
BAR = 150  # cinematic bars

def grade(a8):
    a = np.empty(a8.shape, np.float32)
    a[..., 0] = LUT_R[a8[..., 0]]; a[..., 1] = LUT_G[a8[..., 1]]; a[..., 2] = LUT_B[a8[..., 2]]
    lum = (0.3 * a[..., 0] + 0.59 * a[..., 1] + 0.11 * a[..., 2])[..., None]
    # teal shadows / orange highlights
    w = np.clip(lum / 255, 0, 1)
    a += (1 - w) * np.array([-10, 4, 14], np.float32) * 1.2 + w * np.array([14, 5, -12], np.float32)
    # keep skin, mute greens a bit
    sat = 1.12
    a = lum + (a - lum) * sat
    g_dom = np.clip((a[..., 1:2] - np.maximum(a[..., 0:1], a[..., 2:3])) / 40, 0, 1)
    a = a * (1 - 0.45 * g_dom) + lum * 0.45 * g_dom
    return a

def bloom(img_arr):
    small = Image.fromarray(np.clip(img_arr, 0, 255).astype(np.uint8)).resize((VW // 6, VH // 6), Image.BILINEAR)
    hi = np.asarray(small).astype(np.float32); hi = np.clip(hi - 200, 0, None) * 1.4
    b = Image.fromarray(np.clip(hi, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(10)).resize((VW, VH), Image.BILINEAR)
    return img_arr + np.asarray(b).astype(np.float32) * 0.2

def frame_at(t):
    seg = next(e for e in EDL if e[0] <= t < e[1]) if t < EDL[-1][1] else EDL[-1]
    s0, s1, sin, sp, z0, z1 = seg
    k = (t - s0) / (s1 - s0)
    st = sin + (t - s0) * sp
    z = z0 + (z1 - z0) * ease(k)
    # punch-in on the drop
    if DROP <= t < DROP + 0.5: z *= 1 + 0.12 * (1 - (t - DROP) / 0.5) ** 2
    im = Image.fromarray(src(st))
    cw, ch = 1080 / z, 1920 / z
    box = (540 - cw / 2, 960 - ch / 2, 540 + cw / 2, 960 + ch / 2)
    return np.asarray(im.resize((VW, VH), Image.BICUBIC, box=box))

def render():
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{VW}x{VH}",
                           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "17",
                           "-pix_fmt", "yuv420p", "video_only.mp4"], stdin=subprocess.PIPE)
    snaps = {int(s * FPS) for s in [0.5, 2.5, 4.0, 5.3, 7.0, 8.1, 9.0, 10.8, 13.0, 15.0]}
    grain_bank = [rng.normal(0, 7, (VH // 2, VW // 2)).astype(np.float32) for _ in range(6)]
    for fi in range(NF):
        t = fi / FPS
        a = grade(frame_at(t))
        # cross-dissolve-ish whip: brief blur/brightness on cuts (not on drop)
        a = bloom(a) * VIG
        # drop flash + other cut flashes
        for c, inten in [(DROP, 0.9), (END, 0.5)]:
            if 0 <= t - c < 0.35: a = a + (255 - a) * inten * (1 - (t - c) / 0.35) ** 2
        for c in CUTS[1:5] + CUTS[6:8]:
            if 0 <= t - c < 0.1: a = a * (1 + 0.25 * (1 - (t - c) / 0.1))
        # dip to black right before the drop (tension)
        if DROP - 0.25 <= t < DROP: a = a * (1 - 0.85 * (t - (DROP - 0.25)) / 0.25)
        # grain
        g = grain_bank[fi % 6]; g = np.repeat(np.repeat(g, 2, 0), 2, 1)[..., None]
        a = a + g
        # fades
        if t < 0.6: a = a * (t / 0.6)
        if t > DUR - 1.0: a = a * max(0, (DUR - t) / 1.0)
        # bars
        a[:BAR] = 0; a[-BAR:] = 0
        frame = np.clip(a, 0, 255).astype(np.uint8)
        ff.stdin.write(frame.tobytes())
        if fi in snaps: Image.fromarray(frame).resize((270, 480)).save(f"snap_{fi:03d}.jpg", quality=85)
    ff.stdin.close(); ff.wait()

# ---------------------------------------------------------------- epic music (synthesized)
SR = 44100
def tt(d): return np.arange(int(d * SR)) / SR
def nz(n): return rng.standard_normal(n)
def lp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, "high", fs=SR, output="sos"), x)
def bp(x, a, b, o=2): return signal.sosfilt(signal.butter(o, [a, b], "band", fs=SR, output="sos"), x)
def saw(f, t, det=(-0.005, 0, 0.005)):
    return sum(2 * ((f * (1 + d) * t + rng.random()) % 1) - 1 for d in det) / len(det)
def adsr(n, a, r):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e
def note(m): return 440 * 2 ** ((m - 69) / 12)

def pad(freqs, d, cutoff=1500, att=0.8):
    t = tt(d); x = sum(saw(f, t, (-0.007, -0.002, 0.003, 0.008)) for f in freqs) / len(freqs)
    return lp(x, cutoff, 2) * adsr(len(t), att, min(1.0, d * 0.4))
def choir(freqs, d):
    t = tt(d); x = sum(saw(f, t, (-0.01, 0, 0.01)) for f in freqs) / len(freqs)
    vib = 1  # vowel "ah" formants
    y = bp(x, 650, 1100) * 1.0 + bp(x, 1100, 1300) * 0.5 + bp(x, 2400, 2800) * 0.25 + lp(x, 400) * 0.3
    return y * adsr(len(t), 0.5, min(1.2, d * 0.4)) * 1.6
def brass(freqs, d):
    t = tt(d); x = sum(saw(f, t) for f in freqs) / len(freqs)
    env = adsr(len(t), 0.03, min(0.6, d * 0.4))
    cut = 400 + 2600 * np.exp(-t / 0.35)
    # crude time-varying filter: blend two filters
    y = lp(x, 2800) * np.exp(-t / 0.35) + lp(x, 700) * (1 - np.exp(-t / 0.35))
    return np.tanh(y * 2) * env * 0.8
def pluck_str(f, d=0.22):
    t = tt(d); x = saw(f, t)
    return lp(x, 1800) * np.exp(-t / 0.07) * adsr(len(t), 0.004, 0.03)
def taiko(size=1.0):
    d = 1.6; t = tt(d)
    x = np.sin(2 * np.pi * np.cumsum(55 + 70 * np.exp(-t * 18)) / SR) * np.exp(-t / (0.35 * size))
    x += lp(nz(len(t)), 600) * np.exp(-t / 0.06) * 1.5
    x += bp(nz(len(t)), 150, 400) * np.exp(-t / 0.2) * 0.8
    return np.tanh(x * 1.6) * 0.9
def boom():
    d = 4.0; t = tt(d)
    x = np.sin(2 * np.pi * np.cumsum(28 + 70 * np.exp(-t * 4)) / SR) * np.exp(-t / 1.4) * 1.3
    x += lp(nz(len(t)), 150, 4) * np.exp(-t / 0.8) * 6
    x += nz(len(t)) * np.exp(-t / 0.015) * 0.6
    return np.tanh(x)
def cymbal(d=3.0, rev=False):
    t = tt(d); x = hp(nz(len(t)), 4000) * (np.exp(-t / 0.9))
    if rev: x = x[::-1] * 1.2
    return x * 0.35
def snare_roll(d, n0=4, n1=24):
    out = np.zeros(int(d * SR)); tcur = 0.0
    while tcur < d:
        k = tcur / d; rate = n0 + (n1 - n0) * k ** 1.5
        n = int(0.12 * SR); tt_ = np.arange(n) / SR
        h = bp(nz(n), 800, 7000) * np.exp(-tt_ / 0.04) * (0.15 + 0.85 * k)
        st = int(tcur * SR); out[st:st + n] += h[: len(out) - st]
        tcur += 1 / rate
    return out * 0.6
def riser(d):
    t = tt(d); f = 150 * 2 ** (t / d * 3.5)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.2 + hp(nz(len(t)), 2000) * 0.3 * (t / d) ** 2
    return x * (t / d) ** 2
def whoosh(d=0.5):
    t = tt(d); return bp(nz(len(t)), 400, 4000) * np.sin(np.pi * t / d) ** 2 * 0.5

def reverb(x, secs=2.6, wet=0.35):
    n = int(secs * SR); t = np.arange(n) / SR
    ir = rng.standard_normal(n) * np.exp(-t / (secs / 5)); ir = lp(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
    y = signal.fftconvolve(x, ir)[: len(x)]
    return x * (1 - wet) + y * wet * 3

def audio():
    N = int((DUR + 0.5) * SR)
    music = np.zeros(N); drums = np.zeros(N); fx = np.zeros(N)
    def put(buf, t, x, g=1.0):
        st = int(t * SR); x = x[: max(0, N - st)] * g; buf[st:st + len(x)] += x
    D2, F2, A2, Bb1, C2 = 38, 41, 45, 34, 36
    # chords (midi) per 2 beats
    Dm = [50, 53, 57]; Bb = [46, 50, 53]; F = [45, 48, 53]; C = [48, 52, 55]; Am = [45, 48, 52]
    # --- intro: drone + ostinato
    put(music, 0.0, pad([note(38), note(45), note(50)], DROP + 0.3, 900, 1.5), 0.55)
    put(music, 0.0, lp(saw(note(26), tt(DROP)), 200) * adsr(int(DROP * SR), 2.0, 0.3), 0.5)
    ost = [62, 62, 65, 62, 69, 62, 65, 64]
    for i in range(int((DROP - 2 * BEAT) / (BEAT / 2))):
        tb = 2 * BEAT + i * BEAT / 2
        if tb >= DROP - BEAT / 2: break
        put(music, tb, pluck_str(note(ost[i % 8] - 12)), 0.32 + 0.2 * tb / DROP)
    # build: 16th ostinato in last 3 beats + choir swell
    for i in range(12):
        tb = DROP - 3 * BEAT + i * BEAT / 4 - BEAT / 2
        if tb < DROP - BEAT / 2: put(music, tb, pluck_str(note(ost[i % 8])), 0.35)
    put(music, 9 * BEAT - 1.0, choir([note(62), note(65), note(69)], DROP - 9 * BEAT + 1.0), 0.35)
    for b in [0, 3, 6, 8, 9]: put(drums, b * BEAT, taiko(0.9 if b else 1.3), 0.7 if b else 1.0)
    put(drums, 9 * BEAT, snare_roll(DROP - 9 * BEAT - 0.2), 0.9)
    put(fx, DROP - 2.5, riser(2.5), 0.9)
    put(fx, DROP - 2.0, cymbal(2.0, rev=True), 1.0)
    for c in CUTS[1:5]: put(fx, c - 0.25, whoosh(0.45), 0.5)
    # --- drop
    put(drums, DROP, boom(), 1.0)
    put(fx, DROP, cymbal(3.5), 1.0)
    prog = [(Dm, 38), (Dm, 38), (Bb, 34), (Bb, 34), (F, 41), (C, 36), (Dm, 38)]
    for j, (ch, bass) in enumerate(prog):
        t0 = DROP + j * 2 * BEAT * (5 / 7)  # 7 chords across 10 beats
    seq = [(DROP, Dm, 38, 3), (DROP + 3 * BEAT, Bb, 34, 2), (DROP + 5 * BEAT, F, 41, 2), (DROP + 7 * BEAT, C, 36, 3)]
    for (t0, ch, bass, nbeats) in seq:
        d = nbeats * BEAT + 0.05
        put(music, t0, brass([note(m) for m in ch] + [note(ch[0] - 12)], d), 0.55)
        put(music, t0, choir([note(m + 12) for m in ch], d + 0.4), 0.5)
        put(music, t0, pad([note(bass), note(bass + 7)], d, 500, 0.02), 0.6)
        for i in range(nbeats * 4):
            put(music, t0 + i * BEAT / 4, pluck_str(note(ch[i % 3] + 12)), 0.28)
    # epic drum pattern
    pat = [0, 1.5, 2, 3, 3.5]
    for bar in range(3):
        for p in pat:
            tb = DROP + (bar * 4 + p) * BEAT
            if tb < END - 0.01: put(drums, tb, taiko(1.0 if p in (0, 2) else 0.7), 0.85 if p in (0, 2) else 0.6)
    for i in range(8):
        put(drums, END - BEAT + i * BEAT / 8, taiko(0.5), 0.3 + 0.06 * i)
    # --- ending hit
    put(drums, END, boom(), 1.0); put(drums, END, taiko(1.4), 1.0); put(fx, END, cymbal(3.0), 0.9)
    put(music, END, brass([note(m) for m in Dm] + [note(38)], 1.2), 0.7)
    put(music, END, choir([note(m + 12) for m in Dm], DUR - END), 0.55)
    put(music, END, pad([note(26), note(38), note(45)], DUR - END, 400, 0.01), 0.6)
    # mix
    m = reverb(music, 2.8, 0.4) + reverb(drums, 1.8, 0.25) * 1.1 + reverb(fx, 2.0, 0.3)
    t = np.arange(N) / SR
    m *= np.clip(t / 0.3, 0, 1) * np.clip((DUR + 0.2 - t) / 1.5, 0, 1)
    m = np.tanh(m / np.abs(m).max() * 1.8) / np.tanh(1.8) * 0.95
    st = np.stack([m, np.roll(m, 300) * 0.98], 1)[: int(DUR * SR)]
    with wave.open("music.wav", "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
        wf.writeframes((st * 32767).astype(np.int16).tobytes())

if __name__ == "__main__":
    if "audio" in sys.argv: audio(); print("audio ok"); sys.exit()
    audio(); print("audio ok", flush=True)
    load(); render(); print("video ok", flush=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "video_only.mp4", "-i", "music.wav", "-c:v", "copy",
                    "-af", "loudnorm=I=-13:TP=-1.0:LRA=11", "-ar", "44100", "-c:a", "aac", "-b:a", "192k", "-shortest",
                    "-movflags", "+faststart", "video_epico.mp4"], check=True)
    print("done")

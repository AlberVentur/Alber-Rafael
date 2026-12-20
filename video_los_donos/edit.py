import math, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import signal

FPS = 30; VW, VH = 1080, 1920
SW, SH = 720, 1280
DUR = 15.5; NF = int(DUR * FPS)
BPM = 120; BEAT = 60 / BPM
rng = np.random.default_rng(3)

# ---------------------------------------------------------------- source frames
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "in.mp4", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                     capture_output=True, check=True).stdout
SRC = np.frombuffer(raw, np.uint8).reshape(-1, SH, SW, 3)
NSRC = len(SRC)
def src(t):
    return SRC[min(NSRC - 1, max(0, int(round(t * 30))))]

# ---------------------------------------------------------------- edit decision list
# (start, end, src_in, speed, zoom0, zoom1, rot) ; times in output seconds
EDL = [
    (1.00, 2.00, 0.30, 1.0, 1.10, 1.22, 0),     # neon sign
    (2.00, 3.00, 3.10, 1.0, 1.05, 1.20, 0),     # plate, push in
    (3.00, 3.50, 6.20, 2.0, 1.25, 1.10, 0),     # overhead fast
    (3.50, 4.00, 9.40, 2.0, 1.25, 1.10, 0),     # side fast
    (4.00, 6.00, 7.00, 0.5, 1.30, 1.05, 3),     # DROP: overhead slow-mo, rotating
    (6.00, 6.25, 9.60, 1.0, 1.15, 1.15, 0),     # stutter
    (6.25, 6.50, 12.0, 1.0, 1.20, 1.20, 0),
    (6.50, 6.75, 3.60, 1.0, 1.25, 1.25, 0),
    (6.75, 7.00, 6.60, 1.0, 1.30, 1.30, 0),
    (7.00, 7.25, 10.2, 1.0, 1.15, 1.15, 0),
    (7.25, 7.50, 12.4, 1.0, 1.25, 1.25, 0),
    (7.50, 7.75, 4.20, 1.0, 1.35, 1.35, 0),
    (7.75, 8.00, 8.00, 1.0, 1.45, 1.45, 0),
    (8.00, 10.00, 9.40, 0.85, 1.05, 1.28, 0),   # side, slow push
    (10.0, 12.00, 11.80, 0.70, 1.00, 1.18, 0),  # wide
]
CUTS = [s for s, *_ in EDL] + [12.0]

# texts: (start, end, lines, y, size, style)
TEXTS = [
    (2.00, 3.50, ["TODO", "CARNES"], 0.40, 230, "white"),
    (4.00, 5.90, ["PURO", "SABOR"], 0.70, 250, "red"),
    (8.00, 9.95, ["SABOR QUE", "PEGA DURO"], 0.70, 170, "white"),
    (10.0, 11.95, ["VEN A", "PROBARLO"], 0.68, 200, "red"),
]

ANTON = "Anton-Regular.ttf"; BEBAS = "BebasNeue-Regular.ttf"
RED = (196, 30, 40); CREAM = (252, 240, 222); DARK = (40, 8, 10)

def ease_out(t): t = min(1, max(0, t)); return 1 - (1 - t) ** 3
def ease_io(t): t = min(1, max(0, t)); return t * t * (3 - 2 * t)

# ---------------------------------------------------------------- logo
def make_logo(color):
    im = Image.open("logo.jpg").convert("L")
    a = np.asarray(im).astype(np.float32)
    alpha = np.clip((235 - a) / 170, 0, 1)
    rgba = np.zeros(a.shape + (4,), np.uint8); rgba[..., :3] = color; rgba[..., 3] = (alpha * 255).astype(np.uint8)
    img = Image.fromarray(rgba, "RGBA")
    return img.crop(img.getbbox())
LOGO = make_logo(CREAM)

# ---------------------------------------------------------------- text rendering
_tcache = {}
def text_block(lines, size, style):
    key = (tuple(lines), size, style)
    if key in _tcache: return _tcache[key]
    f = ImageFont.truetype(ANTON, size)
    widths = [f.getbbox(l)[2] for l in lines]
    lh = int(size * 1.02)
    W = max(widths) + 80; H = lh * len(lines) + 60
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    # hard drop shadow
    for i, l in enumerate(lines):
        x = (W - widths[i]) / 2; y = 20 + i * lh
        d.text((x + 12, y + 12), l, font=f, fill=(0, 0, 0, 200))
    sh = im.filter(ImageFilter.GaussianBlur(6))
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); im.alpha_composite(sh); d = ImageDraw.Draw(im)
    for i, l in enumerate(lines):
        x = (W - widths[i]) / 2; y = 20 + i * lh
        if style == "red":
            d.text((x, y), l, font=f, fill=RED + (255,), stroke_width=10, stroke_fill=CREAM + (255,))
        else:
            d.text((x, y), l, font=f, fill=CREAM + (255,), stroke_width=10, stroke_fill=(20, 5, 5, 255))
    _tcache[key] = im
    return im

def paste_scaled(dst, im, cx, cy, s, alpha=1.0, ang=0.0):
    if s <= 0.01: return
    w, h = max(1, int(im.width * s)), max(1, int(im.height * s))
    t = im.resize((w, h), Image.BILINEAR)
    if ang: t = t.rotate(ang, expand=True, resample=Image.BICUBIC)
    if alpha < 1: t.putalpha(t.getchannel("A").point(lambda v: int(v * alpha)))
    dst.alpha_composite(t, (int(cx - t.width / 2), int(cy - t.height / 2))) if (cx - t.width / 2 >= 0 and cy - t.height / 2 >= 0 and cx + t.width / 2 <= dst.width and cy + t.height / 2 <= dst.height) \
        else dst.paste(t, (int(cx - t.width / 2), int(cy - t.height / 2)), t)

def slam_scale(dt):
    """text slam: big -> 1 with tiny overshoot"""
    if dt < 0: return 0
    if dt < 0.10: return 1.9 - 0.95 * ease_out(dt / 0.10)
    if dt < 0.22: return 0.95 + 0.05 * ease_io((dt - 0.10) / 0.12)
    return 1.0

# ---------------------------------------------------------------- grading
yy, xx = np.mgrid[0:VH, 0:VW]
VIG = (1 - 0.6 * np.clip(((xx - VW / 2) / (VW * 0.7)) ** 2 + ((yy - VH / 2) / (VH * 0.62)) ** 2 - 0.2, 0, 1))[..., None].astype(np.float32)
LUT = np.clip(255 * (1 / (1 + np.exp(-(np.arange(256) / 255 - 0.5) * 6.2)) - 1 / (1 + math.exp(3.1))) /
              (1 / (1 + math.exp(-3.1)) - 1 / (1 + math.exp(3.1))), 0, 255).astype(np.float32)

def grade(arr):
    a = LUT[arr]  # contrast S-curve
    lum = a.mean(-1, keepdims=True)
    a = lum + (a - lum) * 1.35                  # saturation
    a = a * np.array([1.06, 1.0, 0.92], np.float32)  # warm
    return a

def frame_from_source(img, zoom, rot, dx, dy):
    """img: SW x SH source -> VW x VH with zoom about centre"""
    im = Image.fromarray(img)
    cw, ch = SW / zoom, SH / zoom
    cx, cy = SW / 2 + dx, SH / 2 + dy
    box = (cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)
    if rot:
        im = im.rotate(rot, resample=Image.BILINEAR, center=(cx, cy))
    return im.resize((VW, VH), Image.BICUBIC, box=box)

# ---------------------------------------------------------------- render
def render():
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{VW}x{VH}",
                           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "17",
                           "-pix_fmt", "yuv420p", "video_only.mp4"], stdin=subprocess.PIPE)
    snaps = {int(s * FPS) for s in [0.15, 0.6, 1.5, 2.3, 3.2, 4.3, 5.5, 6.6, 8.6, 10.6, 12.3, 13.5, 15.0]}
    for fi in range(NF):
        t = fi / FPS
        beat_ph = (t % BEAT) / BEAT
        on_beat = t >= 1.0 and t < 14.0
        shake = 0.0
        # last cut / hit
        hits = [c for c in CUTS + [0.0, 14.0] if c <= t]
        last = max(hits) if hits else -9; dth = t - last
        if dth < 0.25: shake = 26 * (1 - dth / 0.25) ** 2
        sx, sy = (rng.random() * 2 - 1) * shake, (rng.random() * 2 - 1) * shake

        if t < 1.0 or t >= 12.0:
            # ---- logo cards
            base = np.zeros((VH, VW, 3), np.float32)
            g = np.exp(-(((xx - VW / 2) ** 2) / (2 * 420 ** 2) + ((yy - VH * 0.45) ** 2) / (2 * 600 ** 2)))[..., None]
            pulse = 1 + 0.35 * math.exp(-beat_ph * 5) if on_beat else 1
            base += g * np.array([150, 18, 24], np.float32) * pulse + np.array([22, 4, 6], np.float32)
            canvas = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert("RGBA")
            dt = t if t < 1.0 else t - 12.0
            s = slam_scale(dt) * 0.92 * (1 + 0.03 * math.exp(-beat_ph * 6) if on_beat else 1)
            paste_scaled(canvas, LOGO, VW / 2 + sx, VH * 0.42 + sy, s * VW * 0.82 / LOGO.width)
            if t >= 12.0:
                f2 = ImageFont.truetype(ANTON, 96)
                if t >= 12.5:
                    tb = text_block(["@LOSDONOSRD"], 110, "white")
                    paste_scaled(canvas, tb, VW / 2 + sx, VH * 0.74 + sy, slam_scale(t - 12.5))
                if t >= 13.0:
                    tb = text_block(["SÍGUENOS"], 80, "red")
                    paste_scaled(canvas, tb, VW / 2, VH * 0.82, slam_scale(t - 13.0) * 0.9)
            arr = np.asarray(canvas.convert("RGB")).astype(np.float32)
        else:
            seg = next(e for e in EDL if e[0] <= t < e[1])
            s0, s1, sin, sp, z0, z1, rot = seg
            k = (t - s0) / (s1 - s0)
            st = sin + (t - s0) * sp
            z = z0 + (z1 - z0) * ease_io(k)
            z *= 1 + 0.06 * math.exp(-beat_ph * 6) if on_beat else 1   # beat punch
            if s1 - s0 <= 0.5 and k < 0.3: z *= 1 + 0.15 * (1 - k / 0.3)  # zoom-in hit on short cuts
            r = rot * (k - 0.5) * 2
            img = frame_from_source(src(st), z, r, sx * 0.6, sy * 0.6)
            arr = grade(np.asarray(img))
            # chromatic split on cuts
            if dth < 0.12:
                off = int(22 * (1 - dth / 0.12))
                arr[..., 0] = np.roll(arr[..., 0], off, axis=1); arr[..., 2] = np.roll(arr[..., 2], -off, axis=1)
            arr = arr * VIG
            canvas = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).convert("RGBA")
            for (a0, a1, lines, ty, size, style) in TEXTS:
                if a0 <= t < a1:
                    tb = text_block(lines, size, style)
                    sc = slam_scale(t - a0) * (1 + 0.04 * math.exp(-beat_ph * 6))
                    out_k = max(0, (t - (a1 - 0.12)) / 0.12)
                    paste_scaled(canvas, tb, VW / 2 + sx, VH * ty + sy, sc * (1 + out_k * 0.6), alpha=1 - out_k, ang=-3 if style == "red" else 0)
            # small logo bug
            paste_scaled(canvas, LOGO, VW - 175, 150, 260 / LOGO.width, alpha=0.9)
            arr = np.asarray(canvas.convert("RGB")).astype(np.float32)

        # white flash on cuts / big hits
        for c, inten in [(0.0, 1.0), (1.0, 0.7), (4.0, 1.0), (8.0, 0.6), (10.0, 0.5), (12.0, 0.9), (14.0, 0.6)]:
            if 0 <= t - c < 0.18: arr = arr + (255 - arr) * inten * (1 - (t - c) / 0.18) ** 2
        # stutter section: hard flicker
        if 6.0 <= t < 8.0 and ((t - 6.0) % 0.25) < 1 / FPS: arr = arr * 0.25 + 190
        # fade out at the end
        if t > 14.8: arr = arr * max(0, 1 - (t - 14.8) / 0.7)
        if t < 0.03: arr = arr * 0 + 255
        frame = np.clip(arr, 0, 255).astype(np.uint8)
        ff.stdin.write(frame.tobytes())
        if fi in snaps: Image.fromarray(frame).resize((360, 640)).save(f"snap_{fi:03d}.jpg", quality=85)
    ff.stdin.close(); ff.wait()

# ---------------------------------------------------------------- music + sfx (all synthesized)
SR = 44100
def tt(d): return np.arange(int(d * SR)) / SR
def nz(d): return rng.standard_normal(int(d * SR))
def lp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, "high", fs=SR, output="sos"), x)
def bp(x, a, b, o=2): return signal.sosfilt(signal.butter(o, [a, b], "band", fs=SR, output="sos"), x)

def kick():
    t = tt(0.45); f = 48 + 140 * np.exp(-t * 32)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.18)
    x += hp(nz(0.45), 2000) * np.exp(-t / 0.004) * 0.4
    return np.tanh(x * 2.2) * 0.9
def snare():
    t = tt(0.3)
    x = bp(nz(0.3), 1200, 9000) * np.exp(-t / 0.06) * 0.8 + np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.05) * 0.6
    return np.tanh(x * 1.5) * 0.75
def rim():
    t = tt(0.12)
    return (bp(nz(0.12), 1800, 5000) * np.exp(-t / 0.012) + np.sin(2 * np.pi * 820 * t) * np.exp(-t / 0.02)) * 0.45
def hat(open_=False):
    d = 0.25 if open_ else 0.06; t = tt(d)
    return hp(nz(d), 7000) * np.exp(-t / (0.08 if open_ else 0.012)) * 0.35
def b808(freq, d):
    t = tt(d)
    f = freq * (1 + 0.5 * np.exp(-t * 40))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.005) * np.exp(-t / (d * 0.9))
    return np.tanh(x * 2.5) * 0.8
def stab(freqs, d=0.22):
    t = tt(d); x = np.zeros_like(t)
    for f in freqs:
        for det in (-0.006, 0, 0.006):
            ph = 2 * np.pi * f * (1 + det) * t
            x += (2 * (ph / (2 * np.pi) % 1) - 1)  # saw
    x = lp(x / (len(freqs) * 3), 2600) * np.exp(-t / 0.09) * np.minimum(1, t / 0.004)
    return x * 0.9
def impact(size=1.0):
    d = 2.5; t = tt(d)
    x = np.sin(2 * np.pi * np.cumsum(35 + 90 * np.exp(-t * 7)) / SR) * np.exp(-t / (0.5 * size)) * 1.2
    x += lp(nz(d), 300, 4) * np.exp(-t / (0.35 * size)) * 4
    x += nz(d) * np.exp(-t / 0.01) * 0.8
    x += hp(nz(d), 3000) * np.exp(-t / 0.25) * 0.12 * size   # crash tail
    return np.tanh(x * 1.3) * 0.95
def whoosh(d=0.35, up=True):
    t = tt(d); env = (t / d) ** 2 if up else (1 - t / d) ** 2
    x = bp(nz(d), 500, 5000) * env
    return x * 0.6
def riser(d):
    t = tt(d)
    f = 200 * 2 ** (t / d * 3)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.15 + hp(nz(d), 1500) * 0.35 * (t / d) ** 2
    return x * (t / d) ** 1.5
def sizzle(d):
    t = tt(d); x = hp(nz(d), 3000) * 0.08
    r = np.random.default_rng(9)
    for _ in range(int(d * 90)):
        st = int(r.uniform(0, d - 0.02) * SR); n = int(0.006 * SR)
        x[st:st + n] += bp(r.standard_normal(n), 2500, 9000) * r.uniform(0.1, 0.5)
    return x * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t))
def scratch():
    d = 0.3; t = tt(d)
    f = 600 + 900 * np.sin(2 * np.pi * 6 * t)
    return bp(nz(d), 300, 3000) * (0.5 + 0.5 * np.sin(2 * np.pi * np.cumsum(f) / SR / 40)) * np.sin(np.pi * t / d) * 0.6

def audio():
    N = int((DUR + 0.5) * SR)
    mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
    def put(buf, t, x, g=1.0, pan=0.0):
        st = int(t * SR); x = x[: max(0, N - st)] * g
        l, r = math.cos((pan + 1) * math.pi / 4) * 1.41, math.sin((pan + 1) * math.pi / 4) * 1.41
        buf[st:st + len(x), 0] += x * l; buf[st:st + len(x), 1] += x * r
    S16 = BEAT / 4
    # E minor: E1 41.2, C2 65.4, D2 73.4, B1 61.7
    bass_prog = [41.2, 41.2, 65.4, 61.7]
    chords = [[164.8, 196.0, 246.9], [164.8, 196.0, 246.9], [130.8, 164.8, 196.0], [123.5, 146.8, 185.0]]
    K, Sn, Rm, Hc, Ho = kick(), snare(), rim(), hat(), hat(True)
    for bar in range(7):
        b0 = 1.0 + bar * 2 * BEAT * 2  # bars of 4 beats = 2s starting at 1.0 -> bars at 1,3,5,...
    # bar grid: 4 beats = 2.0 s. beat section from 1.0 to 14.0
    t0 = 1.0
    nb = int((14.0 - t0) / (4 * BEAT))
    for bar in range(nb + 1):
        bt = t0 + bar * 4 * BEAT
        if bt >= 14.0: break
        full = bt >= 4.0 - 1e-6 and not (5.0 <= bt < 5.0)
        intro = bt < 4.0
        for st in range(16):
            tt_ = bt + st * S16
            if tt_ >= 14.0: break
            if 3.5 <= tt_ < 4.0: continue        # gap before the drop
            if st % 4 == 0: put(mus, tt_, K, 1.0)
            if st in (3, 6, 11, 14): put(mus, tt_, Sn if not intro else Rm, 0.9 if not intro else 1.0, 0.1)
            if st % 2 == 0 and not intro: put(mus, tt_, Hc, 0.7, -0.3)
            if st % 2 == 1 and intro: put(mus, tt_, Hc, 0.5, -0.3)
            if st == 14 and not intro: put(mus, tt_, Ho, 0.6, 0.3)
            if not intro:
                ch = (bar % 4)
                if st in (0, 3, 6, 10):
                    put(mus, tt_, b808(bass_prog[ch], 0.34 if st != 10 else 0.6), 0.95)
                if st in (0, 3, 6, 11, 14):
                    put(mus, tt_, stab(chords[ch]), 0.55, 0.0)
        # stutter section: rolls
        if 6.0 <= bt < 8.0:
            for i in range(8):
                put(mus, 7.5 + i * S16 / 2, Sn, 0.35 + 0.08 * i, 0.1)
    # FX
    put(fx, 0.0, impact(1.3), 1.0)
    put(fx, 0.55, whoosh(0.45), 0.9)
    put(fx, 1.0, impact(0.7), 0.6)
    for c in [2.0, 3.0, 3.5, 8.0, 10.0]: put(fx, c - 0.3, whoosh(0.3), 0.6, 0.2 if c % 1 else -0.2)
    for c in [6.0, 6.5, 7.0]: put(fx, c - 0.15, whoosh(0.15), 0.4)
    put(fx, 3.0, riser(1.0), 0.9)
    put(fx, 4.0, impact(1.5), 1.0)
    put(fx, 4.0, sizzle(2.0), 0.7)
    put(fx, 10.0, sizzle(2.0), 0.45)
    put(fx, 7.75, scratch(), 0.8)
    put(fx, 11.0, riser(1.0), 0.7)
    put(fx, 12.0, impact(1.4), 1.0)
    put(fx, 12.5, rim(), 1.2); put(fx, 13.0, rim(), 1.2)
    put(fx, 14.0, impact(1.8), 1.0)
    # mix: intro filtered
    t = np.arange(N) / SR
    lpm = np.stack([lp(mus[:, c], 600) for c in range(2)], 1)
    w = np.clip((4.0 - t) / 0.02, 0, 1)[:, None] * (t >= 1.0)[:, None]
    m = mus * (1 - w) + lpm * w * 1.6
    # sidechain-ish duck on impacts
    mix = m * 0.8 + fx
    mix *= np.clip((DUR + 0.3 - t) / 1.2, 0, 1)[:, None]
    mix = np.tanh(mix / np.abs(mix).max() * 2.0) / np.tanh(2.0) * 0.95
    mix = mix[: int(DUR * SR)]
    with wave.open("music.wav", "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
        wf.writeframes((mix * 32767).astype(np.int16).tobytes())

if __name__ == "__main__":
    audio(); print("audio ok", flush=True)
    render(); print("video ok", flush=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "video_only.mp4", "-i", "music.wav", "-c:v", "copy",
                    "-af", "loudnorm=I=-12:TP=-1.0:LRA=9", "-ar", "44100", "-c:a", "aac", "-b:a", "192k", "-shortest",
                    "-movflags", "+faststart", "los_donos_editado.mp4"], check=True)
    print("done")

import math, random, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageOps, ImageEnhance
from scipy import signal
from sprites import extract

FPS = 30
DUR = 25.5
NF = int(DUR * FPS)
VW, VH = 1080, 1920
WW, WH = 1200, 2700
OX, OY = 60, 680                      # screen (sx,sy) -> world (sx+OX, sy+OY)
HORIZON = 600                         # screen y
rng = np.random.default_rng(7)
random.seed(7)
PREVIEW = len(sys.argv) > 1 and sys.argv[1] == "preview"

def W(x, y):
    return x + OX, y + OY

def ease(t):
    t = min(1, max(0, t)); return t * t * (3 - 2 * t)

def lerp(a, b, t): return a + (b - a) * t

# ---------------------------------------------------------------- sprites
raw = extract("src.jpg")
def prep(spr, s, warm=True):
    w, h = spr.size
    out = spr.resize((int(w * s), int(h * s)), Image.LANCZOS)
    a = out.getchannel("A")
    rgb = out.convert("RGB").filter(ImageFilter.UnsharpMask(2, 80, 2))
    if warm:
        rgb = Image.merge("RGB", [c.point(lambda v, k=k: min(255, int(v * k))) for c, k in
                                  zip(rgb.split(), (1.06, 1.02, 0.92))])
    rgb.putalpha(a); return out if False else rgb

SL, SM, SR = 1.75, 2.0, 1.75
TIPS = {"L": (32, 4), "R": (41, 4), "M": (30, 70)}
sold = {
    "L": {"spr": prep(raw[0][0], SL), "s": SL, "home": (240, 1500)},
    "M": {"spr": prep(raw[1][0], SM), "s": SM, "home": (560, 1800)},
    "R": {"spr": prep(raw[2][0], SR), "s": SR, "home": (840, 1500)},
}
# enemy: tan recolor of the left soldier, small and far
gray = ImageOps.grayscale(raw[0][0].convert("RGB"))
gray = ImageOps.autocontrast(gray, cutoff=1)
tan = ImageOps.colorize(gray, black=(70, 50, 25), mid=(200, 160, 95), white=(250, 232, 185))
tan.putalpha(raw[0][0].getchannel("A"))
ES = 0.30
enemy_spr = tan.resize((int(tan.width * ES), int(tan.height * ES)), Image.LANCZOS)
enemy_spr_f = enemy_spr.transpose(Image.FLIP_LEFT_RIGHT)

def tip_of(key, fx, fy):
    d = sold[key]; spr = d["spr"]; lx, ly = TIPS[key]
    return fx - spr.width / 2 + lx * d["s"], fy - spr.height + ly * d["s"]

_padcache = {}
def paste_rot(dst, spr, fx, fy, ang=0.0, key=None):
    """paste sprite so its bottom-centre (feet) sits at world (fx,fy), rotated around feet"""
    w, h = spr.size
    if abs(ang) < 0.05:
        dst.paste(spr, (int(fx - w / 2), int(fy - h)), spr); return
    if key not in _padcache:
        S = 2 * max(w, h)
        c = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        c.paste(spr, (S // 2 - w // 2, S // 2 - h)); _padcache[key] = c
    c = _padcache[key].rotate(ang, resample=Image.BICUBIC)
    S = c.width
    dst.paste(c, (int(fx - S / 2), int(fy - S / 2)), c)

def soft(r, color, power=2.0):
    s = 2 * r
    y, x = np.mgrid[0:s, 0:s]
    d = np.sqrt((x - r + .5) ** 2 + (y - r + .5) ** 2) / r
    a = np.clip(1 - d, 0, 1) ** power
    img = np.zeros((s, s, 4), np.uint8); img[..., :3] = color; img[..., 3] = (a * 255).astype(np.uint8)
    return Image.fromarray(img, "RGBA")

def smoke_tex(seed, color):
    r = np.random.default_rng(seed); s = 128
    n = Image.fromarray((r.random((8, 8)) * 255).astype(np.uint8)).resize((s, s), Image.BICUBIC)
    n2 = Image.fromarray((r.random((24, 24)) * 255).astype(np.uint8)).resize((s, s), Image.BICUBIC)
    n = (np.asarray(n) / 255 * 0.6 + np.asarray(n2) / 255 * 0.4)
    y, x = np.mgrid[0:s, 0:s]
    d = np.sqrt((x - 64) ** 2 + (y - 64) ** 2) / 64
    a = np.clip((1 - d) * 1.6 * (0.45 + n), 0, 1) ** 1.4
    shade = (0.75 + 0.5 * n)[..., None] * (1.15 - 0.3 * (y / s))[..., None]
    img = np.zeros((s, s, 4)); img[..., :3] = np.clip(np.array(color) * shade, 0, 255); img[..., 3] = a * 255
    return Image.fromarray(img.astype(np.uint8), "RGBA")

SMOKE_DARK = [smoke_tex(i, (70, 66, 62)) for i in range(5)]
SMOKE_DUST = [smoke_tex(10 + i, (150, 120, 85)) for i in range(5)]
SMOKE_LIGHT = [smoke_tex(20 + i, (175, 170, 165)) for i in range(5)]
FIRE = soft(64, (255, 150, 40), 1.3)
FIRE_CORE = soft(64, (255, 240, 190), 1.8)

def flash_sprite():
    s = 160; im = Image.new("RGBA", (s, s), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    c = s / 2
    for ang, ln, wd in [(-90, 78, 16), (-60, 40, 9), (-120, 40, 9), (-30, 25, 6), (-150, 25, 6), (90, 18, 6)]:
        a = math.radians(ang)
        p = [(c + math.cos(a) * ln, c + math.sin(a) * ln),
             (c + math.cos(a + 1.57) * wd, c + math.sin(a + 1.57) * wd),
             (c + math.cos(a - 1.57) * wd, c + math.sin(a - 1.57) * wd)]
        d.polygon(p, fill=(255, 200, 80, 255))
    d.ellipse((c - 14, c - 14, c + 14, c + 14), fill=(255, 250, 220, 255))
    return im.filter(ImageFilter.GaussianBlur(2.2))
FLASH = flash_sprite()

_cache = {}
def tex_at(tex, size, alpha, tag):
    size = max(4, int(size / 6) * 6); aq = round(alpha * 20) / 20
    k = (tag, size, aq)
    if k not in _cache:
        t = tex.resize((size, size), Image.BILINEAR)
        if aq < 1:
            a = t.getchannel("A").point(lambda v: int(v * aq)); t.putalpha(a)
        if len(_cache) > 6000: _cache.clear()
        _cache[k] = t
    return _cache[k]

# ---------------------------------------------------------------- background
def value_noise(w, h, cells, seed):
    r = np.random.default_rng(seed)
    return np.asarray(Image.fromarray((r.random((cells[1], cells[0])) * 255).astype(np.uint8))
                      .resize((w, h), Image.BICUBIC)) / 255.0

def sandbag_row(d, x0, x1, y, bw, bh, seed, col=(158, 140, 98)):
    r = random.Random(seed)
    x = x0
    while x < x1:
        w = bw * r.uniform(0.9, 1.1); hh = bh * r.uniform(0.9, 1.1)
        for i in range(8):
            k = i / 7
            c = tuple(int(v * (0.55 + 0.5 * k)) for v in col)
            sh = (1 - k) * 0.5
            d.rounded_rectangle((x + w * sh * 0.15, y - hh / 2 + hh * sh * 0.25, x + w - w * sh * 0.15,
                                 y + hh / 2 - hh * sh * 0.05), radius=hh * 0.45, fill=c + (255,))
        d.line((x + w * 0.2, y - hh * 0.05, x + w * 0.8, y - hh * 0.08), fill=tuple(int(v * 0.6) for v in col) + (255,), width=max(1, int(hh / 18)))
        x += w * 0.92

def build_bg():
    img = np.zeros((WH, WW, 3))
    hy = HORIZON + OY
    y = np.arange(WH)[:, None]
    # sky
    stops = [(0, (14, 16, 36)), (700, (48, 36, 70)), (1050, (150, 80, 85)), (hy, (245, 150, 70))]
    sky = np.zeros((WH, 3))
    for (y0, c0), (y1, c1) in zip(stops, stops[1:]):
        m = (np.arange(WH) >= y0) & (np.arange(WH) < y1)
        t = ((np.arange(WH)[m] - y0) / (y1 - y0))[:, None]
        sky[m] = np.array(c0) * (1 - t) + np.array(c1) * t
    img[:hy] = sky[:hy][:, None, :]
    yy, xx = np.mgrid[0:WH, 0:WW]
    sun = np.exp(-(((xx - 830) ** 2 + (yy - (hy - 70)) ** 2) / (2 * 260 ** 2)))
    img += sun[..., None] * np.array([90, 55, 10]) * (yy < hy)[..., None]
    core = np.clip(1 - np.sqrt((xx - 830) ** 2 + (yy - (hy - 70)) ** 2) / 55, 0, 1)
    img = img * (1 - core[..., None]) + core[..., None] * np.array([255, 225, 160])
    # stars
    r = np.random.default_rng(3)
    for _ in range(140):
        sx, sy = r.integers(0, WW), r.integers(0, 820)
        img[sy, sx] = np.maximum(img[sy, sx], 160 + r.integers(0, 90))
    # ground
    g = (y >= hy)
    t = np.clip((y - hy) / (WH - hy), 0, 1)
    far = np.array([190, 135, 90]); near = np.array([105, 76, 50])
    tt = (t ** 0.6)[..., None]
    base = far * (1 - tt) + near * tt
    n1 = value_noise(WW, WH, (40, 90), 1); n2 = value_noise(WW, WH, (160, 400), 2); n3 = value_noise(WW, WH, (12, 30), 4)
    tex = 0.80 + 0.22 * n1 + 0.12 * n2 * t + 0.12 * n3
    gimg = base[..., None, :] * tex[..., None] if base.ndim == 2 else base * tex[..., None]
    img = np.where(g[..., None], gimg, img)
    out = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), "RGB")
    d = ImageDraw.Draw(out, "RGBA")
    # hills
    for layer, (base_y, amp, col) in enumerate([(hy - 40, 40, (120, 70, 75, 255)), (hy - 12, 22, (78, 52, 50, 255))]):
        pts = [(0, hy + 5)]
        for x in range(0, WW + 20, 20):
            yv = base_y - amp * (0.5 + 0.5 * math.sin(x / 170 + layer * 2)) - 15 * math.sin(x / 53 + layer)
            pts.append((x, yv))
        pts.append((WW, hy + 5)); d.polygon(pts, fill=col)
    # distant smoke columns
    for cx, top in [(250, 300), (960, 380), (620, 470)]:
        for i in range(26):
            k = i / 25
            yy_ = hy - 10 - (hy - 10 - (top + OY)) * k
            rr = 18 + 70 * k
            tx = SMOKE_DARK[i % 5].resize((int(rr * 2), int(rr * 2)))
            a = tx.getchannel("A").point(lambda v: int(v * (0.55 - 0.4 * k))); tx.putalpha(a)
            out.paste(tx, (int(cx + 40 * k * k - rr), int(yy_ - rr)), tx)
    d = ImageDraw.Draw(out, "RGBA")
    # craters / stones / grass tufts with perspective
    r = random.Random(5)
    for _ in range(26):
        sy = r.uniform(HORIZON + 20, 1900); sc = 0.25 + 1.4 * (sy - HORIZON) / 1300
        sx = r.uniform(-50, 1130); wx, wy = W(sx, sy)
        rw, rh = 60 * sc * r.uniform(0.7, 1.4), 18 * sc * r.uniform(0.7, 1.3)
        d.ellipse((wx - rw * 1.15, wy - rh * 1.2, wx + rw * 1.15, wy + rh * 1.1), fill=(150, 115, 80, 150))
        d.ellipse((wx - rw, wy - rh, wx + rw, wy + rh), fill=(60, 44, 32, 200))
        d.ellipse((wx - rw * 0.8, wy - rh * 0.5, wx + rw * 0.8, wy + rh * 0.9), fill=(85, 62, 44, 200))
    for _ in range(700):
        sy = r.uniform(HORIZON + 5, 1920); sc = 0.2 + 1.5 * (sy - HORIZON) / 1300
        sx = r.uniform(-60, 1140); wx, wy = W(sx, sy)
        if r.random() < 0.5:
            s = r.uniform(2, 7) * sc
            d.ellipse((wx - s, wy - s * 0.6, wx + s, wy + s * 0.6), fill=(70, 55, 42, 220))
            d.ellipse((wx - s * 0.7, wy - s * 0.6, wx + s * 0.5, wy), fill=(170, 150, 120, 160))
        else:
            for k in range(5):
                a = math.radians(-90 + r.uniform(-40, 40))
                l = r.uniform(8, 20) * sc
                d.line((wx, wy, wx + math.cos(a) * l, wy + math.sin(a) * l), fill=(95, 85, 45, 200), width=max(1, int(sc * 1.5)))
    # barbed wire fence
    fy = 1000
    posts = list(range(-40, 1140, 130))
    for px in posts:
        wx, wy = W(px, fy)
        d.line((wx, wy, wx - 4, wy - 70), fill=(55, 38, 28, 255), width=7)
        d.line((wx - 14, wy - 30, wx + 10, wy - 62), fill=(55, 38, 28, 255), width=5)
    for row in (22, 44, 64):
        pts = []
        for x in range(-40, 1160, 18):
            wx, wy = W(x, fy - row + 6 * math.sin(x * 0.9))
            pts.append((wx, wy))
        d.line(pts, fill=(40, 35, 35, 230), width=2)
    return out

def build_layers():
    mound = Image.new("RGBA", (WW, WH), (0, 0, 0, 0)); d = ImageDraw.Draw(mound)
    sandbag_row(d, W(150, 0)[0], W(960, 0)[0], W(0, 792)[1], 52, 18, 1, (150, 128, 90))
    sandbag_row(d, W(175, 0)[0], W(930, 0)[0], W(0, 776)[1], 52, 18, 2, (162, 140, 100))
    bags = Image.new("RGBA", (WW, WH), (0, 0, 0, 0)); d = ImageDraw.Draw(bags)
    # shadow
    d.ellipse((W(-100, 0)[0], W(0, 1440)[1], W(1180, 0)[0], W(0, 1530)[1]), fill=(30, 20, 15, 120))
    bags = bags.filter(ImageFilter.GaussianBlur(14)); d = ImageDraw.Draw(bags)
    sandbag_row(d, W(-80, 0)[0], W(1160, 0)[0], W(0, 1460)[1], 170, 64, 3)
    sandbag_row(d, W(-20, 0)[0], W(1120, 0)[0], W(0, 1405)[1], 170, 62, 4, (168, 150, 106))
    sandbag_row(d, W(40, 0)[0], W(1060, 0)[0], W(0, 1352)[1], 170, 60, 5, (176, 158, 112))
    return mound, bags

BG = build_bg()
MOUND, BAGS = build_layers()

# ---------------------------------------------------------------- timeline
EVENTS = []  # (t, kind, params) for audio
def ev(t, kind, **kw): EVENTS.append((t, kind, kw))

ENEMIES = [dict(x=230, y=780, flip=False), dict(x=390, y=772, flip=False), dict(x=560, y=768, flip=True),
           dict(x=720, y=772, flip=True), dict(x=880, y=780, flip=True)]
for e in ENEMIES: e.update(state="alive", ang=0.0)

# enemy shots + impacts
ENEMY_SHOTS = []
t = 5.4
while t < 11.0:
    i = int(rng.integers(0, 5)); ENEMY_SHOTS.append((t, i)); ev(t, "eshot", x=ENEMIES[i]["x"])
    t += float(rng.uniform(0.12, 0.45))
IMPACTS = []
for (ts, i) in ENEMY_SHOTS:
    if rng.random() < 0.75:
        ti = ts + 0.12
        x = float(rng.uniform(40, 1040)); y = float(rng.uniform(1150, 1330)) if rng.random() < 0.6 else float(rng.uniform(900, 1150))
        IMPACTS.append((ti, x, y)); ev(ti, "impact", x=x, ricochet=bool(rng.random() < 0.45))

# friendly bursts
BURSTS = {"R": [6.6, 7.7, 9.0, 10.2], "L": [7.15, 8.3, 9.6, 10.7]}
SHOTS = []
for k, ts in BURSTS.items():
    for t0 in ts:
        tgt = int(rng.integers(0, 5))
        for j in range(3):
            SHOTS.append((t0 + j * 0.11, k, tgt)); ev(t0 + j * 0.11, "gun", x=sold[k]["home"][0])
SHOTS.sort()

HOPS = {"L": (2.6, (-220, 1500)), "R": (2.9, (1300, 1500)), "M": (3.35, (560, 2250))}
NHOP, HOPDUR = 4, 0.32
for k, (t0, p0) in HOPS.items():
    for i in range(NHOP): ev(t0 + (i + 1) * HOPDUR, "clack", x=sold[k]["home"][0])
VICTORY = [20.5, 20.85, 21.2]
for t0 in VICTORY:
    for k in "LMR": ev(t0 + 0.3 + 0.01 * "LMR".index(k), "clack", x=sold[k]["home"][0])

ART_T, ART_X, ART_Y = 12.9, 400, 1230
ev(ART_T - 1.5, "whistle", dur=1.5); ev(ART_T, "boom_big", x=ART_X); ev(ART_T, "tinnitus")
WIND_T, PIN_T, THROW_T, LAND_T, GREN_T = 15.4, 15.55, 16.0, 17.2, 17.65
ev(PIN_T, "ting"); ev(THROW_T, "whoosh"); ev(LAND_T, "thud_far"); ev(LAND_T + 0.2, "thud_far2"); ev(GREN_T, "boom_grenade", x=560)
ev(0.6, "far_boom", x=200); ev(1.9, "far_boom", x=900); ev(23.2, "far_boom", x=300); ev(4.6, "far_boom", x=950)
FADE_OUT = 23.8

def soldier_pose(k, t):
    """returns (x, y, angle)"""
    home = sold[k]["home"]; t0, p0 = HOPS[k]
    x, y, ang = home[0], home[1], 0.0
    if t < t0 + NHOP * HOPDUR:
        if t < t0: return p0[0], p0[1], 0.0
        kk = (t - t0) / HOPDUR; i = int(kk); f = kk - i
        x = lerp(p0[0], home[0], (i + f) / NHOP); y = lerp(p0[1], home[1], (i + f) / NHOP) - 70 * 4 * f * (1 - f)
        ang = 7 * math.sin(math.pi * f) * (1 if p0[0] > home[0] else -1)
        return x, y, ang
    # recoil
    if k in "LR":
        for (ts, kk2, _) in SHOTS:
            if kk2 == k and 0 <= t - ts < 0.08: y += 7 * (1 - (t - ts) / 0.08); ang += 1.5 * (1 if k == "L" else -1)
    # artillery knock
    if t >= ART_T:
        dt = t - ART_T
        amp = {"L": -16, "M": 9, "R": 7}[k]
        ang += amp * math.exp(-dt * 1.6) * math.cos(dt * 11)
        if dt < 0.25: y -= {"L": 60, "M": 25, "R": 30}[k] * math.sin(math.pi * dt / 0.25)
    # grenade throw
    if k == "M":
        if WIND_T <= t < THROW_T: ang += 9 * ease((t - WIND_T) / (THROW_T - WIND_T))
        elif THROW_T <= t < THROW_T + 0.6:
            dt = (t - THROW_T) / 0.6
            ang += 9 * (1 - dt) - 14 * math.sin(math.pi * dt) * (1 - dt * 0.5)
    for t0 in VICTORY:
        if t0 <= t < t0 + 0.3:
            f = (t - t0) / 0.3; y -= 55 * 4 * f * (1 - f); ang += 5 * math.sin(math.pi * f) * (1 if k != "L" else -1)
    return x, y, ang

def grenade_pos(t):
    fx, fy = tip_of("M", *sold["M"]["home"])
    tx, ty = 560, 768
    f = (t - THROW_T) / (LAND_T - THROW_T)
    if f < 1:
        x = lerp(fx, tx, f); y = lerp(fy, ty, f) - 560 * 4 * f * (1 - f) * 0.9; sz = lerp(26, 8, f ** 0.7)
        return x, y, sz, f * 900
    f2 = (t - LAND_T) / 0.25
    if f2 < 1: return tx + 10 * f2, ty - 30 * 4 * f2 * (1 - f2), 8, 900 + 200 * f2
    return tx + 14, ty, 8, 1100

# ---------------------------------------------------------------- particles
P = []  # each: dict(kind, x, y, vx, vy, g, life, age, size, grow, tex, layer, alpha)
def add(**kw):
    d = dict(vx=0, vy=0, g=0, age=0, grow=0, alpha=1.0, layer="near", drag=0.0, spin=0, ang=0)
    d.update(kw); P.append(d)

shake = 0.0
crater_done = False
def explosion(x, y, scale, layer):
    global shake
    for i in range(int(14 * scale ** 0.5)):
        a = rng.uniform(0, 2 * math.pi); s = rng.uniform(40, 220) * scale
        add(kind="fire", x=x + math.cos(a) * 10, y=y - 20 * scale, vx=math.cos(a) * s, vy=math.sin(a) * s * 0.6 - 120 * scale,
            life=rng.uniform(0.35, 0.7), size=rng.uniform(60, 120) * scale, grow=260 * scale, layer=layer, drag=3)
    for i in range(int(26 * scale ** 0.5)):
        a = rng.uniform(math.pi * 1.05, math.pi * 1.95); s = rng.uniform(30, 160) * scale
        add(kind="smoke", tex=SMOKE_DARK[i % 5], x=x + rng.uniform(-40, 40) * scale, y=y - rng.uniform(0, 80) * scale,
            vx=math.cos(a) * s, vy=math.sin(a) * s - 40, life=rng.uniform(3, 5.5), size=rng.uniform(80, 170) * scale,
            grow=rng.uniform(40, 90) * scale, layer=layer, drag=1.2, alpha=0.95, g=-8)
    for i in range(int(16 * scale ** 0.5)):
        a = rng.uniform(0, 2 * math.pi); s = rng.uniform(30, 110) * scale
        add(kind="smoke", tex=SMOKE_DUST[i % 5], x=x + math.cos(a) * 60 * scale, y=y, vx=math.cos(a) * s * 1.5, vy=-abs(math.sin(a)) * s * 0.3,
            life=rng.uniform(2.5, 4.5), size=rng.uniform(70, 130) * scale, grow=70 * scale, layer=layer, drag=1.0, alpha=0.85)
    for i in range(int(40 * scale ** 0.5)):
        a = rng.uniform(math.pi * 1.1, math.pi * 1.9); s = rng.uniform(250, 900) * scale ** 0.7
        add(kind="chunk", x=x, y=y - 10, vx=math.cos(a) * s, vy=math.sin(a) * s, g=1500 * scale ** 0.5,
            life=rng.uniform(0.8, 1.6), size=rng.uniform(4, 13) * scale ** 0.8, layer=layer, floor=y + rng.uniform(0, 120) * scale)
    for i in range(int(30 * scale ** 0.5)):
        a = rng.uniform(0, 2 * math.pi); s = rng.uniform(300, 900) * scale ** 0.7
        add(kind="spark", x=x, y=y - 30 * scale, vx=math.cos(a) * s, vy=math.sin(a) * s - 200, g=900,
            life=rng.uniform(0.2, 0.6), size=rng.uniform(2, 4) * scale ** 0.5 + 1, layer=layer)
    add(kind="glow", x=x, y=y - 40 * scale, life=0.9, size=520 * scale, layer=layer)

def impact(x, y):
    sc = 0.3 + 0.9 * (y - HORIZON) / 1300
    for i in range(4):
        add(kind="smoke", tex=SMOKE_DUST[i % 5], x=x, y=y, vx=rng.uniform(-60, 60) * sc, vy=rng.uniform(-160, -60) * sc,
            life=rng.uniform(0.8, 1.4), size=rng.uniform(30, 60) * sc, grow=60 * sc, drag=2.5, alpha=0.9,
            layer="far" if y < 1340 else "near")
    for i in range(8):
        a = rng.uniform(math.pi * 1.2, math.pi * 1.8); s = rng.uniform(150, 420) * sc
        add(kind="chunk", x=x, y=y, vx=math.cos(a) * s, vy=math.sin(a) * s, g=1400, life=0.6, size=rng.uniform(2, 6) * sc,
            floor=y + 8, layer="far" if y < 1340 else "near")

def muzzle(x, y, scale, layer):
    add(kind="flash", x=x, y=y, life=0.07, size=150 * scale, layer=layer, ang=rng.uniform(-12, 12))
    add(kind="glow", x=x, y=y, life=0.09, size=260 * scale, layer=layer)
    for i in range(2):
        add(kind="smoke", tex=SMOKE_LIGHT[i % 5], x=x, y=y - 10 * scale, vx=rng.uniform(-30, 30), vy=rng.uniform(-90, -40),
            life=rng.uniform(0.6, 1.0), size=40 * scale, grow=70 * scale, drag=1.5, alpha=0.55, layer=layer)

def casing(x, y, dirx):
    add(kind="brass", x=x, y=y, vx=dirx * rng.uniform(150, 260), vy=rng.uniform(-420, -300), g=1500, life=0.9, size=5,
        floor=1360 + rng.uniform(0, 60), layer="near", spin=rng.uniform(-900, 900))

TRACERS = []
def step_particles(dt):
    for p in P:
        p["age"] += dt
        if p["drag"]: k = math.exp(-p["drag"] * dt); p["vx"] *= k; p["vy"] *= k
        p["vy"] += p["g"] * dt; p["x"] += p["vx"] * dt; p["y"] += p["vy"] * dt
        p["size"] += p["grow"] * dt; p["ang"] += p["spin"] * dt
        if "floor" in p and p["y"] > p["floor"] and p["vy"] > 0:
            p["y"] = p["floor"]; p["vy"] *= -0.3; p["vx"] *= 0.5
    P[:] = [p for p in P if p["age"] < p["life"]]

GLOWS = []
def draw_particles(fr, layer):
    d = ImageDraw.Draw(fr, "RGBA")
    for p in P:
        if p["layer"] != layer: continue
        f = p["age"] / p["life"]; wx, wy = W(p["x"], p["y"])
        k = p["kind"]
        if k == "smoke":
            a = p["alpha"] * min(1, f * 6) * (1 - f) ** 1.3
            t = tex_at(p["tex"], p["size"], a, id(p["tex"]))
            fr.paste(t, (int(wx - t.width / 2), int(wy - t.height / 2)), t)
        elif k == "fire":
            a = (1 - f) ** 1.2
            t = tex_at(FIRE_CORE if f < 0.25 else FIRE, p["size"], a, "fc" if f < 0.25 else "f")
            fr.paste(t, (int(wx - t.width / 2), int(wy - t.height / 2)), t)
            GLOWS.append((wx, wy, p["size"] * 0.9, 0.5 * (1 - f)))
        elif k == "chunk":
            s = p["size"]; d.ellipse((wx - s, wy - s * 0.8, wx + s, wy + s * 0.8), fill=(52, 38, 26, 255))
        elif k == "spark":
            s = p["size"]; d.line((wx, wy, wx - p["vx"] * 0.02, wy - p["vy"] * 0.02), fill=(255, 220, 120, int(255 * (1 - f))), width=int(s))
        elif k == "brass":
            a = math.radians(p["ang"]); dx, dy = math.cos(a) * 7, math.sin(a) * 7
            d.line((wx - dx, wy - dy, wx + dx, wy + dy), fill=(215, 170, 60, 255), width=5)
        elif k == "flash":
            t = FLASH.resize((int(p["size"]), int(p["size"])), Image.BILINEAR).rotate(p["ang"])
            fr.paste(t, (int(wx - t.width / 2), int(wy - t.height / 2)), t)
        elif k == "glow":
            GLOWS.append((wx, wy, p["size"], 1.0 * (1 - f) ** 2))

GLOW_TEX = soft(128, (255, 170, 70), 2.2)
def apply_glows(fr):
    for (x, y, r, inten) in GLOWS:
        if inten <= 0.02 or r < 4: continue
        s = int(r)
        g = GLOW_TEX.resize((2 * s, 2 * s), Image.BILINEAR)
        x0, y0 = int(x - s), int(y - s)
        bx0, by0 = max(0, x0), max(0, y0); bx1, by1 = min(WW, x0 + 2 * s), min(WH, y0 + 2 * s)
        if bx1 <= bx0 or by1 <= by0: continue
        region = fr.crop((bx0, by0, bx1, by1))
        gg = g.crop((bx0 - x0, by0 - y0, bx1 - x0, by1 - y0))
        arr = np.asarray(gg).astype(np.float32)
        add_ = arr[..., :3] * (arr[..., 3:] / 255.0) * inten
        out = np.clip(np.asarray(region).astype(np.float32) + add_, 0, 255).astype(np.uint8)
        fr.paste(Image.fromarray(out), (bx0, by0))
    GLOWS.clear()

# vignette
yy, xx = np.mgrid[0:VH, 0:VW]
VIG = (1 - 0.55 * np.clip((((xx - VW / 2) / (VW * 0.62)) ** 2 + ((yy - VH / 2) / (VH * 0.6)) ** 2) - 0.25, 0, 1))[..., None].astype(np.float32)

def shadow(fr, x, y, w, alpha):
    sh = soft(64, (20, 14, 10), 1.5).resize((int(w), int(w * 0.22)))
    a = sh.getchannel("A").point(lambda v: int(v * alpha)); sh.putalpha(a)
    wx, wy = W(x, y); fr.paste(sh, (int(wx - sh.width / 2), int(wy - sh.height / 2)), sh)

# ---------------------------------------------------------------- render loop
def render():
    global shake, crater_done
    bg = BG.copy()
    out = "preview.mp4" if PREVIEW else "video_mudo.mp4"
    frames = range(NF) if not PREVIEW else range(0, NF)
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{VW}x{VH}",
                           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", out],
                          stdin=subprocess.PIPE)
    si = 0; ii = 0; ei = 0
    dt = 1 / FPS
    grenade_done = False
    snaps = {int(s * FPS) for s in [1.5, 4.5, 7.8, 11.0, 13.2, 15.8, 16.6, 17.8, 19.0, 21.0, 24.0]}
    for fi in frames:
        t = fi / FPS
        # ---- spawn events
        while ei < len(ENEMY_SHOTS) and ENEMY_SHOTS[ei][0] <= t:
            e = ENEMIES[ENEMY_SHOTS[ei][1]]
            if e["state"] == "alive":
                tx = e["x"] + (-1 if e["flip"] else 1) * (enemy_spr.width / 2 - 32 * ES)
                muzzle(tx, e["y"] - enemy_spr.height + 6, 0.28, "far")
            ei += 1
        while ii < len(IMPACTS) and IMPACTS[ii][0] <= t:
            impact(IMPACTS[ii][1], IMPACTS[ii][2]); ii += 1
        while si < len(SHOTS) and SHOTS[si][0] <= t:
            ts, k, tgt = SHOTS[si]; x, y, _ = soldier_pose(k, t)
            tx, ty = tip_of(k, x, y)
            muzzle(tx, ty - 10, 1.0, "near"); casing(tx + (25 if k == "L" else -25), ty + 90, 1 if k == "L" else -1)
            e = ENEMIES[tgt]
            TRACERS.append(dict(t0=ts, x0=tx, y0=ty - 20, x1=e["x"] + rng.uniform(-60, 60), y1=e["y"] - 40 + rng.uniform(-30, 20)))
            TRACERS[-1]["hit"] = True
            si += 1
        if abs(t - ART_T) < dt / 2:
            explosion(ART_X, ART_Y, 2.2, "far"); shake = 60
        if t >= ART_T + 0.05 and not crater_done:
            crater_done = True
            d = ImageDraw.Draw(bg, "RGBA"); wx, wy = W(ART_X, ART_Y)
            d.ellipse((wx - 210, wy - 55, wx + 210, wy + 50), fill=(140, 100, 70, 200))
            d.ellipse((wx - 175, wy - 42, wx + 175, wy + 38), fill=(42, 30, 22, 255))
            d.ellipse((wx - 140, wy - 24, wx + 140, wy + 32), fill=(62, 45, 32, 255))
        if abs(t - GREN_T) < dt / 2 and not grenade_done:
            grenade_done = True
            explosion(560, 770, 1.15, "far"); shake = 30
            for i, e in enumerate(ENEMIES):
                if i in (1, 2, 3):
                    e.update(state="fly", vx=(i - 2) * 260 + rng.uniform(-80, 80), vy=-rng.uniform(1100, 1400), spin=rng.uniform(-900, 900), y0=e["y"])
                else:
                    e.update(state="flee", t0=t + 0.35 + 0.15 * i, dir=-1 if i == 0 else 1)
        # tracers spawning dust at target
        for tr in TRACERS:
            if not tr.get("done") and t - tr["t0"] > 0.16:
                tr["done"] = True
                add(kind="smoke", tex=SMOKE_DUST[0], x=tr["x1"], y=tr["y1"] + 30, vx=0, vy=-40, life=0.7, size=26, grow=40, alpha=0.8, layer="far")

        step_particles(dt)
        # enemies
        for e in ENEMIES:
            if e["state"] == "fly":
                e["vy"] += 1600 * dt; e["x"] += e["vx"] * dt; e["y"] += e["vy"] * dt; e["ang"] += e["spin"] * dt
                if e["y"] > 1200: e["state"] = "gone"
            elif e["state"] == "flee" and t >= e["t0"]:
                kk = (t - e["t0"]) / 0.22; f = kk - int(kk)
                e["x"] += e["dir"] * 420 * dt; e["hop"] = 22 * 4 * f * (1 - f)
                if (int(kk) != e.get("lastk", -1)) and e["x"] > -100 and e["x"] < 1180:
                    e["lastk"] = int(kk)

        fr = bg.copy()
        # enemies
        for e in ENEMIES:
            if e["state"] == "gone": continue
            spr = enemy_spr_f if e["flip"] else enemy_spr
            wx, wy = W(e["x"], e["y"] - e.get("hop", 0))
            if e["state"] == "fly":
                r = spr.rotate(e["ang"], expand=True, resample=Image.BICUBIC)
                fr.paste(r, (int(wx - r.width / 2), int(wy - spr.height / 2 - r.height / 2)), r)
            else:
                fr.paste(spr, (int(wx - spr.width / 2), int(wy - spr.height)), spr)
        fr.paste(MOUND, (0, 0), MOUND)
        draw_particles(fr, "far")
        # grenade (far part of its flight drawn after mound)
        # tracers
        d = ImageDraw.Draw(fr, "RGBA")
        for tr in TRACERS:
            f = (t - tr["t0"]) / 0.16
            if 0 <= f <= 1:
                x0 = lerp(tr["x0"], tr["x1"], max(0, f - 0.35)); y0 = lerp(tr["y0"], tr["y1"], max(0, f - 0.35))
                x1 = lerp(tr["x0"], tr["x1"], f); y1 = lerp(tr["y0"], tr["y1"], f)
                (a, b), (c, e_) = W(x0, y0), W(x1, y1)
                d.line((a, b, c, e_), fill=(255, 210, 120, 120), width=10)
                d.line((a, b, c, e_), fill=(255, 245, 200, 255), width=4)
        # soldiers L, R
        poses = {k: soldier_pose(k, t) for k in "LMR"}
        for k in "LR":
            x, y, ang = poses[k]
            shadow(fr, x + 30, sold[k]["home"][1] - 8, 300, 0.5)
            paste_rot(fr, sold[k]["spr"], *W(x, y), ang, key=k)
        fr.paste(BAGS, (0, 0), BAGS)
        x, y, ang = poses["M"]
        shadow(fr, x + 40, sold["M"]["home"][1] - 10, 520, 0.55)
        paste_rot(fr, sold["M"]["spr"], *W(x, y), ang, key="M")
        # grenade
        if THROW_T <= t < GREN_T:
            gx, gy, gs, gr = grenade_pos(t)
            wx, wy = W(gx, gy)
            g = Image.new("RGBA", (int(gs * 2 + 4), int(gs * 2.6 + 4)), (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
            gd.ellipse((2, 2, gs * 2 + 2, gs * 2.6 + 2), fill=(52, 70, 45, 255)); gd.ellipse((gs * 0.5, gs * 0.5, gs * 1.1, gs * 1.2), fill=(120, 140, 100, 255))
            g = g.rotate(gr, expand=True)
            fr.paste(g, (int(wx - g.width / 2), int(wy - g.height / 2)), g)
        elif WIND_T + 0.1 <= t < THROW_T:
            pass
        draw_particles(fr, "near")
        apply_glows(fr)

        # ---- camera
        cx, cy = WW / 2, OY + VH / 2
        if t < 3.2:
            cy = lerp(1000, cy, ease(t / 3.2))
        z = 1.0
        if t > 21.5: z = 1 + 0.12 * ease((t - 21.5) / 3.5); cy -= 120 * ease((t - 21.5) / 3.5)
        # grenade follow: subtle push toward enemy line during flight
        if THROW_T < t < GREN_T + 1.5:
            k = math.sin(math.pi * min(1, (t - THROW_T) / (GREN_T + 1.5 - THROW_T)))
            z += 0.08 * k; cy -= 260 * k
        sx = shake * (rng.random() * 2 - 1); sy = shake * (rng.random() * 2 - 1)
        shake *= 0.86
        hw, hh = VW / 2 / z, VH / 2 / z
        box = (cx - hw + sx, cy - hh + sy, cx + hw + sx, cy + hh + sy)
        box = (max(0, box[0]), max(0, box[1]), min(WW, box[2]), min(WH, box[3]))
        view = fr.resize((VW, VH), Image.BILINEAR, box=box)
        arr = np.asarray(view).astype(np.float32) * VIG
        # flashes
        for (tt, inten) in [(ART_T, 0.85), (GREN_T, 0.55)]:
            if 0 <= t - tt < 0.4: arr = arr + (255 - arr) * inten * (1 - (t - tt) / 0.4) ** 2
        # dust haze after artillery
        if ART_T <= t < ART_T + 3: arr = arr * (1 - 0.15 * (1 - (t - ART_T) / 3)) + np.array([150, 120, 90]) * 0.15 * (1 - (t - ART_T) / 3)
        # fades
        fade = min(1, t / 1.0) * (1 - ease((t - FADE_OUT) / (DUR - FADE_OUT)) if t > FADE_OUT else 1)
        arr = arr * fade
        frame = np.clip(arr, 0, 255).astype(np.uint8)
        ff.stdin.write(frame.tobytes())
        if fi in snaps: Image.fromarray(frame).resize((540, 960)).save(f"snap_{fi:03d}.jpg", quality=85)
        if fi % 60 == 0: print("frame", fi, flush=True)
    ff.stdin.close(); ff.wait()
    return out

# ---------------------------------------------------------------- audio
SR = 44100
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d, r=None): return (r or rng).standard_normal(int(d * SR))
def lp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, "high", fs=SR, output="sos"), x)
def bp(x, f1, f2, o=2): return signal.sosfilt(signal.butter(o, [f1, f2], "band", fs=SR, output="sos"), x)

def s_gun():
    t = tt(0.9)
    crack = hp(noise(0.9), 1500) * np.exp(-t / 0.006) * 1.2
    body = lp(noise(0.9), 2200) * np.exp(-t / 0.045) * 1.6
    thump = np.sin(2 * np.pi * 90 * t * np.exp(-t * 3)) * np.exp(-t / 0.06) * 1.2
    tail = lp(noise(0.9), 500) * np.exp(-t / 0.28) * 0.45
    x = crack + body + thump + tail
    x[int(0.11 * SR):] += 0.25 * x[:-int(0.11 * SR)]  # slap echo
    return x
def s_eshot():
    t = tt(0.8)
    x = lp(noise(0.8), 1400) * np.exp(-t / 0.03) + lp(noise(0.8), 350) * np.exp(-t / 0.25) * 0.5
    x[int(0.18 * SR):] += 0.35 * x[:-int(0.18 * SR)]
    return x * 0.35
def s_impact(ric):
    t = tt(0.6)
    x = lp(noise(0.6), 900) * np.exp(-t / 0.04) * 0.6 + bp(noise(0.6), 2000, 6000) * np.exp(-t / 0.015) * 0.4
    if ric:
        f = 3200 * np.exp(-t * 2.2) + 900
        ph = 2 * np.pi * np.cumsum(f) / SR
        x += np.sin(ph) * np.exp(-t / 0.22) * 0.35 * (t > 0.02)
    return x
def s_boom(size, dur=4.0):
    t = tt(dur)
    crack = noise(dur) * np.exp(-t / 0.012) * 1.5
    boom = lp(noise(dur), 180, 4) * np.minimum(1, t / 0.008) * np.exp(-t / (0.5 * size)) * 7
    sub = np.sin(2 * np.pi * np.cumsum(28 + 50 * np.exp(-t * 5)) / SR) * np.exp(-t / (0.6 * size)) * 1.0
    rumble = lp(noise(dur), 90, 4) * np.exp(-t / (1.4 * size)) * 6
    mid = lp(noise(dur), 1200) * np.exp(-t / 0.15) * 1.2
    x = crack + boom + sub + rumble + mid
    # debris patter
    r = np.random.default_rng(int(size * 100))
    for _ in range(int(25 * size)):
        st = int(r.uniform(0.4, 2.2) * SR); n = int(0.03 * SR)
        x[st:st + n] += bp(r.standard_normal(n), 600, 3000) * np.exp(-np.arange(n) / SR / 0.006) * r.uniform(0.05, 0.25)
    return x
def s_far_boom():
    return lp(s_boom(1.3, 4.0), 350) * 0.35
def s_whistle(d):
    t = tt(d + 0.05)
    f = 2300 - 1500 * (t / d) ** 1.3 + 25 * np.sin(2 * np.pi * 7 * t)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.05 + 0.4 * (t / d) ** 2) + bp(noise(d + 0.05), 1000, 3000) * 0.05 * (t / d)
    return x * (t < d)
def s_clack():
    t = tt(0.25)
    x = bp(noise(0.25), 1800, 6500) * np.exp(-t / 0.006) * 1.0
    x += np.sin(2 * np.pi * 1450 * t) * np.exp(-t / 0.025) * 0.35 + np.sin(2 * np.pi * 620 * t) * np.exp(-t / 0.03) * 0.3
    x += lp(noise(0.25), 300) * np.exp(-t / 0.02) * 0.8
    return x * 0.8
def s_ting():
    t = tt(1.2)
    return (np.sin(2 * np.pi * 3100 * t) + 0.5 * np.sin(2 * np.pi * 4850 * t) + 0.3 * np.sin(2 * np.pi * 7400 * t)) * np.exp(-t / 0.25) * 0.25 \
        + hp(noise(1.2), 3000) * np.exp(-t / 0.01) * 0.3
def s_whoosh():
    d = 0.7; t = tt(d)
    env = np.sin(np.pi * t / d) ** 2
    return bp(noise(d), 300, 1800) * env * 0.5
def s_thud():
    t = tt(0.4)
    return lp(noise(0.4), 400) * np.exp(-t / 0.03) * 0.5 + np.sin(2 * np.pi * 1500 * t) * np.exp(-t / 0.01) * 0.05
def s_tinnitus():
    t = tt(3.2)
    return np.sin(2 * np.pi * 3950 * t) * np.minimum(1, t / 0.15) * np.exp(-t / 1.1) * 0.12
def s_casing():
    t = tt(0.5); x = np.zeros_like(t)
    for k, tb in enumerate([0.0, 0.11, 0.19, 0.24]):
        n = len(t) - int(tb * SR); tt_ = t[:n]
        x[int(tb * SR):] += (np.sin(2 * np.pi * 5200 * tt_) + 0.6 * np.sin(2 * np.pi * 7800 * tt_)) * np.exp(-tt_ / 0.03) * (0.16 / (k + 1))
    return x

def audio():
    N = int(DUR * SR) + SR
    main = np.zeros((N, 2)); ring = np.zeros((N, 2))
    def put(buf, t, x, gain=1.0, pan=0.0):
        st = int(t * SR); x = x[: max(0, N - st)] * gain
        l = math.cos((pan + 1) * math.pi / 4); r_ = math.sin((pan + 1) * math.pi / 4)
        buf[st:st + len(x), 0] += x * l * 1.41; buf[st:st + len(x), 1] += x * r_ * 1.41
    pan = lambda x: max(-0.9, min(0.9, (x - 540) / 600))
    for (t, k, p) in EVENTS:
        if k == "gun": put(main, t, s_gun(), 0.55, pan(p["x"]))
        elif k == "eshot": put(main, t, s_eshot(), 0.9, pan(p["x"]) * 0.6)
        elif k == "impact": put(main, t, s_impact(p["ricochet"]), 0.5, pan(p["x"]))
        elif k == "clack": put(main, t, s_clack(), 0.6, pan(p["x"]))
        elif k == "whistle": put(main, t, s_whistle(p["dur"]), 0.8, -0.3)
        elif k == "boom_big": put(main, t, s_boom(1.6), 1.0, pan(p["x"]))
        elif k == "boom_grenade": put(main, t, s_boom(1.1), 0.75, 0.0); put(main, t + 0.05, s_far_boom(), 0.8, 0.2)
        elif k == "far_boom": put(main, t, s_far_boom(), 0.9, pan(p["x"]))
        elif k == "tinnitus": put(ring, t, s_tinnitus(), 1.0, 0)
        elif k == "ting": put(main, t, s_ting(), 0.8, 0.05)
        elif k == "whoosh": put(main, t, s_whoosh(), 0.8, 0.0)
        elif k in ("thud_far", "thud_far2"): put(main, t, s_thud(), 0.5 if k == "thud_far" else 0.25, 0.05)
    for (ts, k, _) in SHOTS:
        put(main, ts + 0.35, s_casing(), 0.7, pan(sold[k]["home"][0]))
    # ambience: wind
    wind = lp(noise(DUR + 1), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * tt(DUR + 1)))[: int((DUR + 1) * SR)] * 0.06
    main[:len(wind), 0] += wind; main[:len(wind), 1] += np.roll(wind, 2000)
    # muffle after artillery (shell shock)
    t = np.arange(N) / SR
    w = np.clip((t - ART_T - 0.05) / 0.05, 0, 1) * np.clip(1 - (t - (ART_T + 1.3)) / 1.6, 0, 1)
    muff = np.stack([lp(main[:, c], 350, 2) for c in range(2)], 1) * 1.3
    mix = main * (1 - w[:, None]) + muff * w[:, None] + ring
    # fades
    mix *= np.clip(t / 0.8, 0, 1)[:, None] * np.clip((DUR - t) / (DUR - FADE_OUT), 0, 1)[:, None]
    mix = np.tanh(mix / np.abs(mix).max() * 1.6) / np.tanh(1.6) * 0.92
    mix = mix[: int(DUR * SR)]
    with wave.open("sfx.wav", "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
        wf.writeframes((mix * 32767).astype(np.int16).tobytes())

if __name__ == "__main__":
    audio(); print("audio ok", flush=True)
    v = render()
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", v, "-i", "sfx.wav", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.0:LRA=14", "-ar", "44100", "-c:a", "aac", "-b:a", "192k",
                    "-shortest", "-movflags", "+faststart", "soldaditos_guerra.mp4"], check=True)
    print("done")

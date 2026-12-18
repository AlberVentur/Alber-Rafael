"""
Avance de 10 s: "Motivación vs Disciplina vs Obsesión: 365 días en una barra".

Uso:
    pip install pillow numpy
    python voz.py       # crea out/voz_prueba.mp3 y out/tiempos.json
    python render.py    # crea out/avance.mp4 (1280x720, horizontal)

Necesita ffmpeg.
"""
import json
import math
import os
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

W, H, S, FPS = 1280, 720, 2, 30          # S = supersampling para bordes suaves
OUT = "out"
VOZ_OFFSET = 0.3                          # la voz empieza a los 0,3 s
FRAMES_DIR = f"{OUT}/frames"

T = json.load(open(f"{OUT}/tiempos.json", encoding="utf-8")) if os.path.exists(f"{OUT}/tiempos.json") else [{"inicio": i, "fin": i + .5} for i in range(7)]
P = [VOZ_OFFSET + f["inicio"] for f in T]  # inicio de cada frase en el vídeo
DUR = round(VOZ_OFFSET + T[-1]["fin"] + 0.45, 2)

COL = {"mot": (80, 170, 255), "dis": (235, 235, 235), "obs": (255, 40, 40)}
NOMBRE = {"mot": "MOTIVACIÓN", "dis": "DISCIPLINA", "obs": "OBSESIÓN"}
XS = {"mot": 340, "dis": 640, "obs": 940}
BAR_Y, GROUND = 250, 640


def font(size):
    for f in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
              "C:/Windows/Fonts/arialbd.ttf", "/Library/Fonts/Arial Bold.ttf",
              "/System/Library/Fonts/Supplemental/Arial Bold.ttf"]:
        if os.path.exists(f):
            return ImageFont.truetype(f, int(size * S))
    return ImageFont.load_default(int(size * S))


def clamp(x): return max(0.0, min(1.0, x))
def ease(x): x = clamp(x); return x * x * (3 - 2 * x)
def ease_out(x): return 1 - (1 - clamp(x)) ** 3
def lerp(a, b, k): return a + (b - a) * k


def back(x):
    x = clamp(x); c = 1.7
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2


class Cam:
    def __init__(self, cx, cy, z, sx=0, sy=0):
        self.cx, self.cy, self.z, self.sx, self.sy = cx, cy, z, sx, sy

    def p(self, x, y):
        return (((x - self.cx) * self.z + W / 2 + self.sx) * S,
                ((y - self.cy) * self.z + H / 2 + self.sy) * S)

    def w(self, v): return max(1, int(v * self.z * S))


def seg(d, cam, a, b, col, w):
    d.line([cam.p(*a), cam.p(*b)], fill=col, width=cam.w(w))
    for q in (a, b):
        x, y = cam.p(*q); r = cam.w(w) / 2
        d.ellipse([x - r, y - r, x + r, y + r], fill=col)


def circle(d, cam, c, r, fill=None, outline=None, w=0):
    x, y = cam.p(*c); rr = r * cam.z * S
    d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=fill, outline=outline, width=cam.w(w) if w else 0)


def elbow(sh, hand, L, out):
    mx, my = (sh[0] + hand[0]) / 2, (sh[1] + hand[1]) / 2
    dx, dy = hand[0] - sh[0], hand[1] - sh[1]
    dd = math.hypot(dx, dy) or 1
    h = math.sqrt(max(0, L * L - (dd / 2) ** 2))
    nx, ny = -dy / dd, dx / dd
    if nx * out < 0: nx, ny = -nx, -ny
    return (mx + nx * h, my + ny * h)


def stickman(d, cam, x, col, mode, p=0.0, t=0.0, look_up=0.0, eyes=0.0, sit=0.0, w=8):
    L = 62
    if mode == "hang":
        sy = BAR_Y + 32 + (1 - p) * 92
        hands = [(x - 40, BAR_Y), (x + 40, BAR_Y)]
        shs = [(x - 20, sy), (x + 20, sy)]
        for sh, hd, o in zip(shs, hands, (-1, 1)):
            e = elbow(sh, hd, L, o)
            seg(d, cam, sh, e, col, w); seg(d, cam, e, hd, col, w)
        head = (x, sy - 40)
        hip = (x, sy + 105)
        sw = math.sin(t * 3) * 6 * (1 - p)
        knee = (x - 16 + sw, hip[1] + 52); foot = (x - 12 + sw, hip[1] + 106)
        knee2 = (x + 16 + sw, hip[1] + 52); foot2 = (x + 12 + sw, hip[1] + 106)
    else:
        hip_y = GROUND - 108 + sit * 60
        hip = (x, hip_y); sy = hip_y - 105
        head = (x, sy - 40)
        if sit:
            knee = (x + 50 * sit, GROUND - 40); foot = (x + 70 * sit, GROUND)
            knee2 = (x + 40 * sit, GROUND - 30); foot2 = (x + 85 * sit, GROUND)
        else:
            knee = (x - 14, GROUND - 54); foot = (x - 22, GROUND)
            knee2 = (x + 14, GROUND - 54); foot2 = (x + 22, GROUND)
        for o in (-1, 1):
            sh = (x + 20 * o, sy)
            e = (x + 30 * o, sy + 55); hd = (x + 34 * o, sy + 108 - sit * 20)
            seg(d, cam, sh, e, col, w); seg(d, cam, e, hd, col, w)
    seg(d, cam, (x, sy - 18), hip, col, w)
    seg(d, cam, hip, knee, col, w); seg(d, cam, knee, foot, col, w)
    seg(d, cam, hip, knee2, col, w); seg(d, cam, knee2, foot2, col, w)
    circle(d, cam, (head[0], head[1] - look_up * 4), 24, fill=col)
    if eyes > 0:
        for o in (-1, 1):
            ex, ey = head[0] + 9 * o, head[1] - 3
            c = (255, int(255 * (1 - eyes) + 20), int(255 * (1 - eyes) + 20))
            seg(d, cam, (ex - 6, ey - 2 * o), (ex + 6, ey + 2 * o), (20, 0, 0), 6)
            seg(d, cam, (ex - 5, ey - 2 * o), (ex + 5, ey + 2 * o), c, 3)


def text_center(d, s, y, size, col, scale=1.0, x=W / 2):
    if scale <= 0.01: return
    f = font(size * scale)
    d.text((x * S, y * S), s, font=f, fill=col, anchor="mm",
           stroke_width=int(4 * S * scale), stroke_fill=(0, 0, 0))


def frame(t):
    # ---------- cámara ----------
    if t < P[3]:
        k = ease((t - P[2]) / 1.5)
        cam = Cam(640, 400, lerp(1.0, 1.06, k))
    elif t < P[4]:
        k = ease((t - P[3]) / .5); cam = Cam(lerp(640, XS["mot"], k), lerp(400, 405, k), lerp(1.06, 1.5, k))
    elif t < P[5]:
        k = ease((t - P[4]) / .5); cam = Cam(lerp(XS["mot"], XS["dis"], k), 405, 1.5 + .05 * k)
    else:
        k = ease((t - P[5]) / .5); z = lerp(1.55, 1.7, k) + (0.15 * ease((t - P[6]) / 1.2) if t > P[6] else 0)
        cam = Cam(lerp(XS["dis"], XS["obs"], k), lerp(405, 395, k), z)
    rage = ease((t - P[6]) / .5) if t > P[6] else 0.0
    if rage:
        cam.sx = math.sin(t * 70) * 7 * rage; cam.sy = math.cos(t * 53) * 6 * rage

    # ---------- fondo ----------
    dark = ease((t - P[5]) / .4) if t > P[5] else 0.0
    y = np.linspace(0, 1, H * S)[:, None]
    top = np.array([18, 18, 26]) * (1 - dark) + np.array([30, 0, 0]) * dark
    bot = np.array([34, 34, 46]) * (1 - dark) + np.array([70, 5, 5]) * dark
    bg = (top + (bot - top) * y[..., None]).astype(np.uint8)
    bg = np.broadcast_to(bg, (H * S, W * S, 3)).copy()
    img = Image.fromarray(bg, "RGB")
    d = ImageDraw.Draw(img)
    # suelo
    gy = min(cam.p(0, GROUND)[1], H * S)
    d.rectangle([0, gy, W * S, H * S], fill=tuple(int(lerp(a, b, dark)) for a, b in zip((12, 12, 16), (25, 0, 0))))
    d.line([0, gy, W * S, gy], fill=(90, 90, 110), width=cam.w(3))

    # ---------- capa de figuras (con brillo) ----------
    fig = Image.new("RGB", img.size, (0, 0, 0))
    fd = ImageDraw.Draw(fig)

    # barra y postes
    bar_k = ease((t - P[1]) / .5)
    if bar_k > 0:
        x0, x1 = 160, lerp(160, 1120, bar_k)
        bend = 10 * rage * (0.5 + 0.5 * math.sin(t * 25))
        pts = [cam.p(xx, BAR_Y + bend * math.sin((xx - 160) / 960 * math.pi) * (xx > 700))
               for xx in np.linspace(x0, x1, 30)]
        fd.line(pts, fill=(200, 200, 210), width=cam.w(9), joint="curve")
        for px in (160, 1120):
            if x1 >= px:
                seg(fd, cam, (px, BAR_Y - 10), (px, GROUND), (120, 120, 135), 12)
        if bar_k < 1:  # brillo que recorre la barra
            circle(fd, cam, (x1, BAR_Y), 14, fill=(255, 255, 255))

    look = ease((t - P[1]) / .4)
    jump = ease((t - (P[3] - .55)) / .35)  # suben a la barra justo antes de "Motivación"
    for i, key in enumerate(("mot", "dis", "obs")):
        x, col = XS[key], COL[key]
        pop = back((t - P[0] - i * .22) / .35)
        if pop <= 0: continue
        c = tuple(int(v * min(1, pop)) for v in col)
        if key == "mot" and t > P[4] - .4:  # Motivación se rinde y se sienta
            sk = ease((t - (P[4] - .4)) / .4)
            stickman(fd, cam, x - 40 * sk, tuple(int(v * (1 - .55 * sk)) for v in c), "stand", sit=sk)
            continue
        if jump <= 0:
            stickman(fd, cam, x, c, "stand", look_up=look)
            continue
        if key == "mot":
            p = 0.5 - 0.5 * math.cos(2 * math.pi * 1.9 * max(0, t - P[3]))
        elif key == "dis":
            p = 0.5 - 0.5 * math.cos(2 * math.pi * 0.85 * max(0, t - P[3] - .3))
        else:
            p = 0.5 - 0.5 * math.cos(2 * math.pi * 2.6 * (t - P[6])) if rage else 0.0
        if jump < 1:  # transición de pie -> colgado
            stickman(fd, cam, x, c, "stand", look_up=1)
            continue
        eyes = ease((t - P[5] - .3) / .4) if key == "obs" and t > P[5] else 0.0
        stickman(fd, cam, x, c, "hang", p=p, t=t, eyes=eyes)

    # chispas de Motivación
    if P[3] < t < P[4] - .4:
        for j in range(10):
            a = j * 2.4 + t * 3; r = 70 + (t * 120 + j * 20) % 60
            circle(fd, cam, (XS["mot"] + math.cos(a) * r, BAR_Y + 60 + math.sin(a) * r), 3, fill=(150, 210, 255))

    # aura roja de Obsesión
    if rage:
        for j in range(14):
            a = j / 14 * 2 * math.pi + t * 2
            r1 = 90 + 20 * math.sin(t * 20 + j); r2 = r1 + 40 * rage
            cy = BAR_Y + 100
            seg(fd, cam, (XS["obs"] + math.cos(a) * r1, cy + math.sin(a) * r1 * 1.4),
                (XS["obs"] + math.cos(a) * r2, cy + math.sin(a) * r2 * 1.4), (255, 30, 20), 4)

    glow_r = 10 + 16 * rage
    glow = fig.filter(ImageFilter.GaussianBlur(glow_r * S / 2))
    glow = Image.eval(glow, lambda v: min(255, int(v * (1.3 + 0.7 * rage))))
    img = ImageChops.add(img, glow)
    img = ImageChops.lighter(img, fig)
    d = ImageDraw.Draw(img)

    # ---------- textos ----------
    for i, key in enumerate(("mot", "dis", "obs")):
        k = ease((t - P[0] - i * .22) / .3) * (1 - ease((t - P[3] + .2) / .3))
        if k > 0:
            x, y = cam.p(XS[key], 680)
            d.text((x, y), NOMBRE[key], font=font(30 * cam.z), fill=tuple(int(v * k) for v in COL[key]),
                   anchor="mm", stroke_width=int(3 * S), stroke_fill=(0, 0, 0))
    # contador de días
    if t > P[2]:
        if t < P[3]:
            n = int(lerp(1, 365, ease((t - P[2] - .3) / 1.2)))
        elif t < P[4]:
            n = int(lerp(1, 6, (t - P[3]) / (P[4] - P[3])))
        elif t < P[5]:
            n = int(lerp(7, 220, (t - P[4]) / (P[5] - P[4])))
        elif t < P[6]:
            n = 221
        else:
            n = int(lerp(221, 365, ease((t - P[6]) / 1.0)))
        big = t < P[3]
        size = 96 if big else 54
        s = back((t - P[2]) / .35) if big else 1.0
        col = (255, 255, 255) if t < P[6] else (255, 60, 50)
        text_center(d, f"DÍA {n}", 52 if not big else 120, size, col, s)
    if t > P[6] + 1.0:
        k = back((t - P[6] - 1.0) / .3)
        text_center(d, "OBSESIÓN", 620, 80, (255, 40, 40), k)

    # viñeta roja
    if dark:
        v = Image.new("L", img.size, 0)
        vd = ImageDraw.Draw(v)
        vd.ellipse([-W * S * .2, -H * S * .2, W * S * 1.2, H * S * 1.2], fill=255)
        v = v.filter(ImageFilter.GaussianBlur(120 * S / 2))
        red = Image.new("RGB", img.size, (60, 0, 0))
        img = Image.composite(img, red, v)

    # destello final
    if t > DUR - .25:
        img = Image.blend(img, Image.new("RGB", img.size, (0, 0, 0)), clamp((t - (DUR - .25)) / .25))
    return img.resize((W, H), Image.LANCZOS)


def main():
    os.makedirs(FRAMES_DIR, exist_ok=True)
    n = int(DUR * FPS)
    for i in range(n):
        frame(i / FPS).save(f"{FRAMES_DIR}/f{i:04d}.png")
        if i % 30 == 0:
            print(f"{i}/{n}")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-framerate", str(FPS),
                    "-i", f"{FRAMES_DIR}/f%04d.png", "-i", f"{OUT}/voz_prueba.mp3",
                    "-filter_complex", f"[1:a]adelay={int(VOZ_OFFSET*1000)}:all=1,apad[a]",
                    "-map", "0:v", "-map", "[a]", "-t", str(DUR),
                    "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
                    f"{OUT}/avance.mp4"], check=True)
    print(f"Listo: {OUT}/avance.mp4 ({DUR} s)")


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:          # python render.py 3.5 7 9.9  -> fotogramas sueltos de prueba
        for a in sys.argv[1:]:
            frame(float(a)).save(f"{OUT}/test_{a}.png")
    else:
        main()

"""
Vídeo completo (~2 min, horizontal):
"Motivación vs Disciplina vs Obsesión: 365 días en una barra".

Uso:
    pip install pillow numpy edge-tts
    python voz.py guion_largo.txt largo   # crea out/voz_largo.mp3 y out/tiempos_largo.json
    python largo.py                       # crea out/video_largo.mp4
    python largo.py 20 45.5 80            # solo fotogramas de prueba en esos segundos

Usa las funciones de dibujo de render.py. Necesita ffmpeg.
"""
import json
import math
import os
import subprocess
import sys
from multiprocessing import Pool

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

import render as R
from render import (BAR_Y, COL, GROUND, H, S, W, XS, Cam, back, circle, ease, font,
                    lerp, seg, stickman, text_center)

OUT = "out"
FPS = 30
OFF = R.VOZ_OFFSET
TL = json.load(open(f"{OUT}/tiempos_largo.json", encoding="utf-8"))
A = [OFF + x["inicio"] for x in TL]          # cuándo empieza cada frase en el vídeo
DUR = round(OFF + TL[-1]["fin"] + 4.0, 2)    # 4 s finales para el cartel

# la intro (frases 0-6) es la misma que el avance de 10 s
R.P = A[:7]
R.DUR = 1e9


def at(i, lead=0.25):
    return A[i] - lead


def dim(c, k): return tuple(int(v * k) for v in c)


# ---------------------------------------------------------------- fondos
_BG = {}
MOODS = {  # arriba, abajo, suelo
    "normal": ((18, 18, 26), (34, 34, 46), (12, 12, 16)),
    "cold": ((14, 24, 40), (30, 50, 72), (12, 16, 24)),
    "night": ((6, 6, 14), (16, 16, 30), (6, 6, 10)),
    "day": ((40, 44, 60), (70, 74, 92), (22, 22, 28)),
    "red": ((30, 0, 0), (70, 5, 5), (25, 0, 0)),
    "grey": ((20, 20, 22), (38, 38, 40), (14, 14, 15)),
}


def background(mood):
    if mood not in _BG:
        top, bot, _ = MOODS[mood]
        y = np.linspace(0, 1, H * S)[:, None, None]
        arr = (np.array(top) + (np.array(bot) - np.array(top)) * y).astype(np.uint8)
        _BG[mood] = Image.fromarray(np.broadcast_to(arr, (H * S, W * S, 3)).copy(), "RGB")
    return _BG[mood].copy()


_VIG = {}


def vignette(img, col, strength=1.0):
    if "m" not in _VIG:
        v = Image.new("L", (W // 4, H // 4), 0)
        ImageDraw.Draw(v).ellipse([-W * .05, -H * .05, W * .3, H * .3], fill=255)
        _VIG["m"] = v.filter(ImageFilter.GaussianBlur(30)).resize(img.size)
    m = _VIG["m"]
    if strength < 1:
        m = Image.eval(m, lambda v: int(255 - (255 - v) * strength))
    return Image.composite(img, Image.new("RGB", img.size, col), m)


# ---------------------------------------------------------------- piezas
def bar(fd, cam, broken=0.0, bend=0.0, t=0.0):
    c = (200, 200, 210)
    for px in (160, 1120):
        seg(fd, cam, (px, BAR_Y - 10), (px, GROUND), (120, 120, 135), 12)
    if broken <= 0:
        pts = [cam.p(x, BAR_Y + bend * math.sin((x - 160) / 960 * math.pi)) for x in np.linspace(160, 1120, 30)]
        fd.line(pts, fill=c, width=cam.w(9), joint="curve")
    else:  # rota por donde estaba Obsesión
        bx = XS["obs"]
        a1 = 0.5 * broken; a2 = 0.9 * broken
        lx = bx - 160; rx = 1120 - bx
        seg(fd, cam, (160, BAR_Y), (160 + lx * math.cos(a1), BAR_Y + lx * math.sin(a1)), c, 9)
        seg(fd, cam, (1120, BAR_Y), (1120 - rx * math.cos(a2), BAR_Y + rx * math.sin(a2)), c, 9)


def couch(fd, cam, x, col=(110, 110, 135)):
    seg(fd, cam, (x - 150, GROUND - 60), (x + 150, GROUND - 60), col, 10)
    seg(fd, cam, (x - 150, GROUND - 60), (x - 150, GROUND - 170), col, 10)
    seg(fd, cam, (x - 150, GROUND - 170), (x + 150, GROUND - 170), col, 10)
    seg(fd, cam, (x + 150, GROUND - 170), (x + 150, GROUND - 60), col, 10)
    seg(fd, cam, (x - 180, GROUND - 110), (x - 180, GROUND), col, 10)
    seg(fd, cam, (x + 180, GROUND - 110), (x + 180, GROUND), col, 10)
    seg(fd, cam, (x - 180, GROUND - 110), (x - 150, GROUND - 110), col, 10)
    seg(fd, cam, (x + 180, GROUND - 110), (x + 150, GROUND - 110), col, 10)


def sitter(fd, cam, x, col, phone=0.0, t=0.0):
    """Motivación sentado en el sofá, con el móvil."""
    hip = (x, GROUND - 70); sh = (x - 10, GROUND - 175); head = (x - 14, GROUND - 215)
    w = 8
    seg(fd, cam, hip, sh, col, w)
    seg(fd, cam, hip, (x + 70, GROUND - 72), col, w); seg(fd, cam, (x + 70, GROUND - 72), (x + 76, GROUND), col, w)
    seg(fd, cam, hip, (x + 62, GROUND - 60), col, w); seg(fd, cam, (x + 62, GROUND - 60), (x + 90, GROUND), col, w)
    hand = (x + 40, GROUND - 150)
    seg(fd, cam, (x - 6, GROUND - 160), (x + 30, GROUND - 120), col, w); seg(fd, cam, (x + 30, GROUND - 120), hand, col, w)
    circle(fd, cam, head, 24, fill=col)
    if phone:
        px, py = cam.p(hand[0] + 8, hand[1] - 14)
        r = cam.w(1) * 12
        fd.rectangle([px - r, py - r * 1.6, px + r, py + r * 1.6], fill=dim((190, 225, 255), phone))


def weather(d, cam, kind, t, k=1.0):
    if kind == "rain":
        for i in range(70):
            x = (i * 97 + t * 900 * (1 + i % 3 * .2)) % 1500 - 100
            y = (i * 53 + t * 1400) % 800 - 60
            a, b = cam.p(x, y), cam.p(x - 8, y + 30)
            d.line([a, b], fill=dim((120, 150, 200), k), width=max(1, cam.w(2)))
    if kind == "snow":
        for i in range(60):
            x = (i * 131 + math.sin(t + i) * 30) % 1400 - 60
            y = (i * 71 + t * 90) % 780 - 40
            circle(d, cam, (x, y), 3.5, fill=dim((230, 235, 255), k))
    if kind == "sun":
        circle(d, cam, (1150, 90), 55, fill=dim((255, 205, 80), k))
    if kind == "moon":
        circle(d, cam, (1150, 90), 50, fill=dim((235, 235, 210), k))
        circle(d, cam, (1170, 78), 44, fill=dim((10, 10, 22), k))
        for i in range(40):
            circle(d, cam, ((i * 197) % 1400 - 60, (i * 83) % 300), 2, fill=dim((200, 200, 230), k))


def hang_head(x, p):
    return (x, BAR_Y + 32 + (1 - p) * 92 - 40)


def smile(fd, cam, head):
    x, y = cam.p(head[0], head[1] + 2)
    r = cam.w(1) * 12
    fd.arc([x - r, y - r, x + r, y + r], 20, 160, fill=(20, 20, 20), width=cam.w(4))


def pull(f, t, t0=0.0):
    return 0.5 - 0.5 * math.cos(2 * math.pi * f * max(0.0, t - t0))


def day_counter(d, n, col=(255, 255, 255), size=54, y=52, s=1.0):
    text_center(d, f"DÍA {n}", y, size, col, s)


def big_label(d, txt, y, col, k, size=64):
    text_center(d, txt, y, size, col, back(k))


# ---------------------------------------------------------------- escenas
# cada escena: (frase en la que empieza, función(t) -> dict)
def sc_dia1(t):
    lt = t - at(7)
    cam = Cam(640, 400, lerp(1.0, 1.06, ease(lt / 3)))

    def figs(fd):
        bar(fd, cam)
        for i, k in enumerate(("mot", "dis", "obs")):
            stickman(fd, cam, XS[k], COL[k], "hang", p=pull(1.0 + .15 * i, t, at(7) + .3 * i), t=t)
            smile(fd, cam, hang_head(XS[k], pull(1.0 + .15 * i, t, at(7) + .3 * i)))

    def top(d):
        day_counter(d, 1, s=back(lt / .35), size=80, y=70)
    return dict(cam=cam, mood="normal", figs=figs, top=top)


def sc_dia7(t):
    lt = t - at(9); quit_t = t - at(11)
    cam = Cam(XS["mot"] + 40, 405, 1.5)

    def figs(fd):
        bar(fd, cam)
        stickman(fd, cam, XS["dis"], COL["dis"], "hang", p=pull(.8, t), t=t)
        if quit_t < 0.3:
            p = 0.3 * pull(.45, t, at(9))
            stickman(fd, cam, XS["mot"], COL["mot"], "hang", p=p, t=t)
        else:  # se suelta y se va
            k = ease((quit_t - .3) / 1.6)
            stickman(fd, cam, XS["mot"] - 420 * k, dim(COL["mot"], 1 - .4 * k), "stand", t=t)

    def base(d):
        weather(d, cam, "snow", t)

    def top(d):
        day_counter(d, 7)
        if 0 < quit_t < 2.2:
            text_center(d, "«Mañana sigo»", 640, 46, (150, 200, 255), back(quit_t / .3))
    return dict(cam=cam, mood="cold", figs=figs, top=top, base=base)


def sc_dia15(t):
    lt = t - at(12)
    cam = Cam(640, 470, lerp(1.6, 1.75, ease(lt / 7)))

    def figs(fd):
        couch(fd, cam, 640)
        sitter(fd, cam, 600, dim(COL["mot"], .8), phone=.8 + .2 * math.sin(t * 7), t=t)

    def top(d):
        day_counter(d, 15)
        if t > at(14):
            text_center(d, "esperando ganas...", 650, 40, (150, 200, 255), back((t - at(14)) / .3))
    return dict(cam=cam, mood="night", figs=figs, top=top)


def sc_disciplina(t):
    lt = t - at(15); dur = at(17) - at(15)
    cam = Cam(XS["dis"], 405, 1.45)
    k = lt / dur
    kind = "rain" if k < .4 else "snow" if k < .7 else "sun"

    def figs(fd):
        bar(fd, cam)
        stickman(fd, cam, XS["dis"], COL["dis"], "hang", p=pull(.8, t), t=t)

    def base(d):
        weather(d, cam, kind, t)

    def top(d):
        day_counter(d, int(lerp(16, 60, ease(k))))
    return dict(cam=cam, mood="cold" if kind != "sun" else "day", figs=figs, top=top, base=base)


def sc_obs_noche(t):
    lt = t - at(17); night = t > at(18) - .1
    cam = Cam(XS["obs"], 405, 1.45)

    def figs(fd):
        bar(fd, cam)
        stickman(fd, cam, XS["obs"], COL["obs"], "hang", p=pull(1.4, t), t=t)

    def base(d):
        weather(d, cam, "moon" if night else "sun", t)

    def top(d):
        day_counter(d, int(lerp(61, 99, ease(lt / (at(19) - at(17))))))
    return dict(cam=cam, mood="night" if night else "day", figs=figs, top=top, base=base, glow=1.2)


def sc_dia100(t):
    lt = t - at(19)
    cam = Cam(XS["dis"] + 80, 400, 1.45)
    reps = min(20, int(max(0, t - at(20)) * 3.2))

    def figs(fd):
        bar(fd, cam)
        p = pull(1.2, t, at(20))
        stickman(fd, cam, XS["dis"], COL["dis"], "hang", p=p, t=t, w=12)

    def top(d):
        day_counter(d, 100, s=back(lt / .35))
        if t > at(20):
            text_center(d, f"x{reps}", 380, 110, (255, 255, 255), 1.0, x=980)
    return dict(cam=cam, mood="normal", figs=figs, top=top)


def sc_obs50(t):
    lt = t - at(21)
    cam = Cam(XS["obs"] - 80, 400, 1.45)
    reps = min(50, int(lt * 18))

    def figs(fd):
        bar(fd, cam)
        stickman(fd, cam, XS["obs"], COL["obs"], "hang", p=pull(2.4, t, at(21)), t=t, w=11,
                 eyes=ease((lt - 2.2) / .4))

    def top(d):
        day_counter(d, 100)
        text_center(d, f"x{reps}", 380, 110, (255, 60, 50), 1.0, x=300)
        if lt > 2.3:
            text_center(d, "no es suficiente", 650, 40, (255, 80, 70), back((lt - 2.3) / .3))
    return dict(cam=cam, mood="red" if lt > 2.2 else "normal", figs=figs, top=top, rage=.3 if lt > 2.2 else 0)


def sc_dia200(t):
    lt = t - at(22)
    fall = t - at(24)
    watching = t < at(23) + 1.6

    if watching:
        cam = Cam(640, 470, 1.6)

        def figs(fd):
            couch(fd, cam, 640)
            sitter(fd, cam, 600, COL["mot"], phone=1.0, t=t)
            # el "vídeo motivador": una llama sobre el móvil
            fx, fy = 660, GROUND - 230
            for i in range(3):
                h = 34 + 10 * math.sin(t * 12 + i)
                circle(fd, cam, (fx + (i - 1) * 12, fy - h / 2), 10 + 4 * (i == 1), fill=(255, 140 + 40 * i, 40))
    else:
        cam = Cam(XS["mot"] + 60, 405, 1.45)

        def figs(fd):
            bar(fd, cam)
            if fall < 0:
                stickman(fd, cam, XS["mot"], COL["mot"], "hang", p=0.6 * pull(.7, t, at(23) + 1.6), t=t)
            else:
                k = ease(fall / .5)
                stickman(fd, cam, XS["mot"], dim(COL["mot"], 1 - .4 * k), "stand", sit=k)

    def top(d):
        day_counter(d, 200 if fall < 0 else 201)
    return dict(cam=cam, mood="normal", figs=figs, top=top)


def sc_dia300(t):
    lt = t - at(25)
    cam = Cam(XS["obs"] - 120, 410, 1.4)
    rage = ease((t - at(27)) / .6) * .45 if t > at(27) else 0.0

    def figs(fd):
        bar(fd, cam)
        stickman(fd, cam, XS["obs"], COL["obs"], "hang", p=pull(1.1, t), t=t, w=11, eyes=1.0)
        for o in (-1, 1):  # gotas de sangre
            for j in range(3):
                y = BAR_Y + 10 + ((t * 160 + j * 70 + o * 30) % 220)
                circle(fd, cam, (XS["obs"] + 40 * o, y), 5, fill=(200, 0, 0))
        # amigos que se van
        for j in range(3):
            k = ease((t - at(26) - 1.8 - j * .3) / 2.5)
            x = 520 - j * 90 - 380 * k
            stickman(fd, cam, x, dim((140, 140, 150), 1 - k), "stand", t=t)

    def top(d):
        day_counter(d, 300, col=(255, 70, 60))
    return dict(cam=cam, mood="red", figs=figs, top=top, rage=rage)


def sc_dia365(t):
    lt = t - at(28)
    cam = Cam(640, 400, 1.0)

    def figs(fd):
        bar(fd, cam)
        couch(fd, cam, 260, col=(80, 80, 100))
        sitter(fd, cam, 230, dim(COL["mot"], .7), phone=.7)
        stickman(fd, cam, XS["dis"], COL["dis"], "hang", p=pull(.8, t), t=t, w=12)
        stickman(fd, cam, XS["obs"], COL["obs"], "hang", p=pull(1.8, t), t=t, w=11, eyes=1)

    def top(d):
        text_center(d, "DÍA 365", 110, 110, (255, 255, 255), back(lt / .4))
    return dict(cam=cam, mood="normal", figs=figs, top=top)


def sc_mot_final(t):
    lt = t - at(29)
    cam = Cam(640, 470, lerp(1.5, 1.7, ease(lt / 3)))

    def figs(fd):
        couch(fd, cam, 640)
        sitter(fd, cam, 600, dim(COL["mot"], .75), phone=.8)

    def top(d):
        day_counter(d, 365)
        text_center(d, "el momento perfecto...", 650, 40, (150, 200, 255), back(lt / .3))
    return dict(cam=cam, mood="night", figs=figs, top=top)


def sc_dis_final(t):
    cam = Cam(XS["dis"], 405, 1.5)

    def figs(fd):
        bar(fd, cam)
        p = pull(.9, t)
        stickman(fd, cam, XS["dis"], COL["dis"], "hang", p=p, t=t, w=13)
        smile(fd, cam, hang_head(XS["dis"], p))

    def base(d):
        weather(d, cam, "sun", t)

    def top(d):
        day_counter(d, 365)
    return dict(cam=cam, mood="day", figs=figs, top=top, base=base)


def sc_rompe(t):
    snap = t - (at(32) + .2)
    rage = ease((t - at(31)) / .6)
    z = 1.4 + .25 * ease((t - at(31)) / 1.5)
    cam = Cam(XS["obs"] - 60, 400, z)
    if snap < .6:
        cam.sx = math.sin(t * 70) * 8 * rage; cam.sy = math.cos(t * 53) * 7 * rage

    def figs(fd):
        br = ease(snap / .35) if snap > 0 else 0.0
        bar(fd, cam, broken=br, bend=10 * rage * (snap < 0))
        if snap < 0:
            stickman(fd, cam, XS["obs"], COL["obs"], "hang", p=pull(2.8, t, at(31)), t=t, w=11, eyes=1)
        else:
            k = ease(snap / .4)
            stickman(fd, cam, XS["obs"], COL["obs"], "stand", t=t, w=11, eyes=1, sit=.4 * k)
            for j in range(16):  # chispas
                a = j * 2.3; r = 40 + snap * 420
                if snap < 1.2:
                    circle(fd, cam, (XS["obs"] + math.cos(a) * r, BAR_Y + math.sin(a) * r * .6 + snap * 120),
                           5, fill=(255, 220, 120))
        for j in range(14):  # aura
            a = j / 14 * 2 * math.pi + t * 2
            r1 = 90 + 20 * math.sin(t * 20 + j); r2 = r1 + 40 * rage
            cy = BAR_Y + 100 if snap < 0 else GROUND - 150
            seg(fd, cam, (XS["obs"] + math.cos(a) * r1, cy + math.sin(a) * r1 * 1.4),
                (XS["obs"] + math.cos(a) * r2, cy + math.sin(a) * r2 * 1.4), (255, 30, 20), 4)

    def top(d):
        day_counter(d, 365, col=(255, 70, 60))
    flash = max(0.0, 1 - snap / .25) if snap > 0 else 0.0
    return dict(cam=cam, mood="red", figs=figs, top=top, rage=rage, flash=flash)


def sc_roto(t):
    lt = t - at(33)
    cam = Cam(XS["obs"] - 40, 470, 1.6)
    fade = ease(lt / 2.5)

    def figs(fd):
        bar(fd, cam, broken=1.0)
        col = tuple(int(lerp(a, b, fade)) for a, b in zip(COL["obs"], (90, 40, 40)))
        stickman(fd, cam, XS["obs"], col, "stand", t=t, w=11, sit=.7)
        for a, b in [((-14, -230), (6, -190)), ((6, -190), (-8, -160)), ((10, -120), (-6, -90))]:
            seg(fd, cam, (XS["obs"] + a[0], GROUND + a[1]), (XS["obs"] + b[0], GROUND + b[1]), (0, 0, 0), 4)

    def top(d):
        day_counter(d, 365, col=(160, 90, 90))
    return dict(cam=cam, mood="grey", figs=figs, top=top, glow=.6)


def sc_leccion(t):
    cam = Cam(640, 470, 1.0)
    end = t - at(37)

    def figs(fd):
        stickman(fd, cam, XS["mot"], COL["mot"], "stand", t=t)
        stickman(fd, cam, XS["dis"], COL["dis"], "stand", t=t, w=12)
        stickman(fd, cam, XS["obs"], COL["obs"], "stand", t=t, w=11, eyes=1)

    def top(d):
        for i, (k, txt) in enumerate((("mot", "EMPEZAR"), ("dis", "LLEGAR"), ("obs", "¿LEJOS O ROTO?"))):
            if t > at(34 + i):
                text_center(d, txt, 600, 40, COL[k], back((t - at(34 + i)) / .3), x=XS[k])
        if end > 0:
            text_center(d, "¿TÚ CUÁL ERES?", 130, 96, (255, 255, 255), back(end / .4))
    return dict(cam=cam, mood="normal", figs=figs, top=top, glow=1.2)


SCENES = [(7, sc_dia1), (9, sc_dia7), (12, sc_dia15), (15, sc_disciplina), (17, sc_obs_noche),
          (19, sc_dia100), (21, sc_obs50), (22, sc_dia200), (25, sc_dia300), (28, sc_dia365),
          (29, sc_mot_final), (30, sc_dis_final), (31, sc_rompe), (33, sc_roto), (34, sc_leccion)]


# ---------------------------------------------------------------- composición
def compose(sc, t):
    cam = sc["cam"]; rage = sc.get("rage", 0.0)
    img = background(sc["mood"])
    d = ImageDraw.Draw(img)
    gy = min(cam.p(0, GROUND)[1], H * S)
    d.rectangle([0, gy, W * S, H * S], fill=MOODS[sc["mood"]][2])
    d.line([0, gy, W * S, gy], fill=(90, 90, 110), width=cam.w(3))
    if "base" in sc: sc["base"](d)
    fig = Image.new("RGB", img.size, (0, 0, 0))
    sc["figs"](ImageDraw.Draw(fig))
    small = fig.resize((W // 4, H // 4), Image.BILINEAR)
    glow = small.filter(ImageFilter.GaussianBlur(3 + 6 * rage)).resize(img.size, Image.BILINEAR)
    g = sc.get("glow", 1.0) * (1.3 + .9 * rage)
    glow = Image.eval(glow, lambda v: min(255, int(v * g)))
    img = ImageChops.lighter(ImageChops.add(img, glow), fig)
    if sc["mood"] == "red":
        img = vignette(img, (60, 0, 0))
    d = ImageDraw.Draw(img)
    if "top" in sc: sc["top"](d)
    if sc.get("flash"):
        img = Image.blend(img, Image.new("RGB", img.size, (255, 255, 255)), sc["flash"] * .8)
    return img


def frame(t):
    if t < at(7):
        img = R.frame(t)
        if t > at(7) - .3:
            img = Image.blend(img, Image.new("RGB", img.size), (t - (at(7) - .3)) / .3)
        return img
    fn = SCENES[0][1]; start = at(SCENES[0][0])
    for line, f in SCENES:
        if t >= at(line):
            fn, start = f, at(line)
    img = compose(fn(t), t).resize((W, H), Image.LANCZOS)
    lt = t - start
    if lt < .15:  # corte con destello
        img = Image.blend(img, Image.new("RGB", img.size, (0, 0, 0)), 1 - lt / .15)
    if t > DUR - .8:
        img = Image.blend(img, Image.new("RGB", img.size), min(1, (t - (DUR - .8)) / .8))
    return img


def render_one(i):
    frame(i / FPS).save(f"{OUT}/frames_largo/f{i:05d}.png")
    return i


def main():
    os.makedirs(f"{OUT}/frames_largo", exist_ok=True)
    n = int(DUR * FPS)
    with Pool() as pool:
        for k, _ in enumerate(pool.imap_unordered(render_one, range(n), chunksize=8)):
            if k % 150 == 0:
                print(f"{k}/{n}", flush=True)
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-framerate", str(FPS),
                    "-i", f"{OUT}/frames_largo/f%05d.png", "-i", f"{OUT}/voz_largo.mp3",
                    "-filter_complex", f"[1:a]adelay={int(OFF * 1000)}:all=1,apad[a]",
                    "-map", "0:v", "-map", "[a]", "-t", str(DUR),
                    "-c:v", "libx264", "-crf", "19", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
                    f"{OUT}/video_largo.mp4"], check=True)
    print(f"Listo: {OUT}/video_largo.mp4 ({DUR} s)")


if __name__ == "__main__":
    if len(sys.argv) > 1:
        for a in sys.argv[1:]:
            frame(float(a)).save(f"{OUT}/test_{a}.png")
    else:
        main()

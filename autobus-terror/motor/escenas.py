"""Renderizador 2.5D ilustrado (contornos negros gruesos) para 1080x1920.

Se dibuja a doble resolución y la "cámara" recorta/reescala (zoom suave + antialias).
Escenas: pasillo, senora, timbre, telefono, pasajeros, negro.
Cualquier bloque puede usar "clip": "mi_video.mp4" como fondo en lugar del dibujo
(y "superponer": "telefono" para dibujar el móvil encima).
"""
import math
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from .subtitulos import fuente

W, H, S = 1080, 1920, 2
K = (12, 10, 14)            # color del contorno
LW = 7                      # grosor del contorno (unidades finales)
VERDE, VERDE_D = (46, 128, 78), (30, 92, 56)
ROJO, ROJO_D = (196, 52, 44), (140, 34, 30)
AMARILLO = (236, 184, 40)
PIEL, PIEL_D = (196, 132, 88), (160, 102, 66)
VX, VY, F = 540, 860, 820   # punto de fuga y focal de la perspectiva


# ----------------------------------------------------------------- utilidades
def P(*v):
    return [x * S for x in v]


def ease(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)


def back(x):
    x = max(0.0, min(1.0, x)); c = 1.7
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2


def proy(x, y, z):
    return VX + x * F / z, VY + y * F / z


def quad(d, pts, fill, lw=LW):
    d.polygon([(a * S, b * S) for a, b in pts], fill=fill, outline=K, width=int(lw * S))


def elipse(d, cx, cy, rx, ry, fill, lw=LW):
    d.ellipse(P(cx - rx, cy - ry, cx + rx, cy + ry), fill=fill, outline=K, width=int(lw * S))


def rrect(d, x0, y0, x1, y1, r, fill, lw=LW):
    d.rounded_rectangle(P(x0, y0, x1, y1), radius=r * S, fill=fill, outline=K, width=int(lw * S))


def hablando(b, t):
    return any(p["inicio"] - .03 <= t <= p["fin"] + .02 for p in b.get("palabras", []))


# ----------------------------------------------------------------- piezas
def luces_ciudad(d, t, lado, z0=2.2, z1=14, y0=-.95, y1=.05):
    """Luces de la ciudad que pasan por las ventanillas (se mueven hacia la cámara)."""
    rng = np.random.default_rng(5 if lado > 0 else 9)
    for i in range(70):
        ly = rng.uniform(y0 + .05, y1 - .05)
        z = z0 + ((rng.uniform(0, 1) * (z1 - z0) - t * 2.6) % (z1 - z0))
        x, y = proy(lado * 2.25, ly, z)
        r = max(1.5, 22 / z)
        col = (255, 220, 120) if i % 3 else (255, 250, 220)
        d.rectangle(P(x - r, y - r * .7, x + r, y + r * .7), fill=col)


def pasajero_espalda(d, x, y, r, pelo=(52, 34, 26)):
    elipse(d, x, y, r, r * 1.05, pelo)


def pasajero_cara(d, x, y, r, pelo=(52, 34, 26), piel=(170, 150, 140)):
    elipse(d, x, y, r, r * 1.05, piel)
    d.chord(P(x - r, y - r * 1.05, x + r, y + r * .2), 180, 360, fill=pelo, outline=K, width=int(4 * S))
    for o in (-1, 1):  # ojos blancos vacíos
        elipse(d, x + o * r * .36, y + r * .12, r * .2, r * .26, (250, 250, 245), lw=3)


def asientos_y_gente(d, t, caras=0.0, z_min=2.4):
    """Filas de asientos a ambos lados con pasajeros. caras: 0 = de espaldas, 1 = mirando a cámara."""
    pelos = [(52, 34, 26), (30, 22, 18), (90, 60, 36), (20, 20, 22), (120, 40, 30)]
    for i, z in enumerate(np.arange(12.0, z_min - .01, -1.15)):
        for lado in (-1, 1):
            xa, xb = lado * .72, lado * 1.95
            top, bot = .05, 1.55
            pts = [proy(xa, top, z), proy(xb, top, z), proy(xb, bot, z), proy(xa, bot, z)]
            hay = (i * 7 + (lado > 0) * 3) % 5 != 0
            if hay:
                hx, hy = proy(lado * 1.3, -.32, z + .35)
                r = .34 * F / (z + .35)
                pelo = pelos[(i + (lado > 0)) % len(pelos)]
                if caras > .5:
                    pasajero_cara(d, hx, hy, r, pelo)
                else:
                    pasajero_espalda(d, hx, hy, r, pelo)
            quad(d, pts, ROJO, lw=max(2, 14 / z))
            # respaldo con borde superior más claro
            a, b = proy(xa, top, z), proy(xb, top, z)
            d.line([(a[0] * S, a[1] * S), (b[0] * S, b[1] * S)], fill=(230, 90, 70), width=int(max(2, 30 / z) * S))


def postes(d, zs=(3.2, 6.4, 9.6)):
    for z in zs:
        for lado in (-1, 1):
            x0, y0 = proy(lado * .66, -1.6, z); x1, y1 = proy(lado * .66, 1.6, z)
            w = max(3, 60 / z)
            d.rectangle(P(x0 - w / 2, y0, x0 + w / 2, y1), fill=AMARILLO, outline=K, width=int(max(2, 10 / z) * S))


def cartel_timbre(d, x, y, sc=1.0, encendido=0.0):
    rrect(d, x - 85 * sc, y - 115 * sc, x + 85 * sc, y + 115 * sc, 14 * sc, (240, 236, 226), lw=6 * sc)
    rojo = tuple(int(c + (255 - c) * encendido * .5) for c in (220, 40, 36))
    elipse(d, x, y - 20 * sc, 52 * sc, 52 * sc, rojo, lw=5 * sc)
    elipse(d, x - 16 * sc, y - 36 * sc, 14 * sc, 10 * sc, (255, 150, 140), lw=0)
    d.text(P(x, y + 75 * sc), "TIMBRE", font=fuente(int(30 * sc * S)), fill=K, anchor="mm")


# ----------------------------------------------------------------- fondos
def bus(t, caras=0.0, oscuro=0.0):
    img = Image.new("RGB", (W * S, H * S), (10, 12, 26))
    d = ImageDraw.Draw(img)
    # techo, suelo y paredes
    c = [proy(-2, -1.6, 1.2), proy(2, -1.6, 1.2), proy(2, -1.6, 14), proy(-2, -1.6, 14)]
    quad(d, c, VERDE)
    for z in np.arange(2.5, 14, 1.6):  # luces del techo
        a, b = proy(-.35, -1.58, z), proy(.35, -1.58, z + .6)
        d.rectangle(P(a[0], a[1], b[0], b[1] + 2), fill=(255, 246, 210) if oscuro < .5 else (60, 60, 50))
    quad(d, [proy(-2, 1.6, 1.2), proy(2, 1.6, 1.2), proy(2, 1.6, 14), proy(-2, 1.6, 14)], (70, 64, 60))
    for lado in (-1, 1):
        quad(d, [proy(lado * 2, -1.6, 1.2), proy(lado * 2, -1.6, 14), proy(lado * 2, 1.6, 14), proy(lado * 2, 1.6, 1.2)], VERDE_D)
        # ventanillas
        quad(d, [proy(lado * 2, -.95, 1.2), proy(lado * 2, -.95, 14), proy(lado * 2, .05, 14), proy(lado * 2, .05, 1.2)], (12, 16, 40))
        luces_ciudad(d, t, lado)
        for z in np.arange(2.0, 14, 1.4):  # marcos
            a, b = proy(lado * 2, -.95, z), proy(lado * 2, .05, z)
            d.line([(a[0] * S, a[1] * S), (b[0] * S, b[1] * S)], fill=K, width=int(max(2, 40 / z) * S))
    quad(d, [proy(-2, -1.6, 14), proy(2, -1.6, 14), proy(2, 1.6, 14), proy(-2, 1.6, 14)], VERDE_D)
    a, b = proy(-1.2, -.9, 14), proy(1.2, .1, 14)
    d.rectangle(P(a[0], a[1], b[0], b[1]), fill=(12, 16, 40), outline=K, width=4 * S)  # parabrisas
    asientos_y_gente(d, t, caras)
    postes(d)
    cartel_timbre(d, 860, 1060, 1.0)
    return img


def senora(img, t, habla, rara=False):
    d = ImageDraw.Draw(img)
    x, y, r = 470, 900, 330
    piel = (176, 168, 160) if rara else PIEL
    # suéter a rayas
    rrect(d, x - 470, y + 260, x + 470, y + 1200, 220, (60, 80, 140))
    for k in range(5):
        d.rectangle(P(x - 460, y + 380 + k * 120, x + 460, y + 420 + k * 120), fill=(220, 220, 225))
    rrect(d, x - 470, y + 260, x + 470, y + 1200, 220, None)
    # moño de pelo canoso
    elipse(d, x + 20, y - r - 60, 150, 110, (205, 205, 210))
    elipse(d, x, y, r, r * 1.04, piel)
    d.chord(P(x - r, y - r * 1.04, x + r, y - r * .2), 180, 360, fill=(205, 205, 210), outline=K, width=int(LW * S))
    for o in (-1, 1):
        ex, ey = x + o * 120, y + 10
        if rara:
            elipse(d, ex, ey, 70, 80, (12, 10, 12))
            elipse(d, ex + 14, ey - 18, 10, 10, (240, 240, 240), lw=0)
        else:
            elipse(d, ex, ey, 86, 96, (252, 252, 248))
            elipse(d, ex + 10, ey + 8, 40, 44, (70, 44, 30), lw=0)
            elipse(d, ex + 10, ey + 8, 20, 22, (10, 10, 10), lw=0)
            elipse(d, ex + 24, ey - 8, 10, 10, (255, 255, 255), lw=0)
        d.line(P(ex - 70, ey - 120 - o * 6, ex + 60, ey - 112 + o * 6), fill=K, width=int(10 * S))
        elipse(d, ex - o * 10, ey + 150, 60, 34, (230, 120, 110), lw=0)  # mejillas
    abre = (0.35 + 0.65 * abs(math.sin(t * 17))) if habla else 0.08
    if rara:
        d.arc(P(x - 150, y + 90, x + 150, y + 260), 10, 170, fill=K, width=int(10 * S))
    else:
        elipse(d, x, y + 205, 70, 18 + 52 * abre, (120, 30, 30))


def mano_dedo(d, x, y):
    rrect(d, x - 60, y, x + 60, y + 900, 50, (40, 60, 120))           # manga
    rrect(d, x - 75, y - 160, x + 75, y + 60, 50, PIEL)                # mano
    rrect(d, x - 22, y - 330, x + 22, y - 120, 22, PIEL)               # dedo índice


def telefono(img, t, b, notif_t):
    """Plano del móvil: notificación + chat de Mamá con nota de voz que se reproduce."""
    d = ImageDraw.Draw(img)
    mov = math.sin(t * 2.1) * 6
    x0, y0, x1, y1 = 250, 330 + mov, 830, 1500 + mov
    rrect(d, 170, 900 + mov, 370, 1980, 80, (40, 60, 120))            # brazo
    rrect(d, x0, y0, x1, y1, 60, (16, 16, 20), lw=9)
    d.rounded_rectangle(P(x0 + 22, y0 + 22, x1 - 22, y1 - 22), radius=44 * S, fill=(26, 52, 46))
    # cabecera del chat
    elipse(d, x0 + 90, y0 + 100, 38, 38, (240, 140, 60), lw=4)
    d.text(P(x0 + 150, y0 + 100), "Mamá", font=fuente(44 * S), fill=(255, 255, 255), anchor="lm")
    d.line(P(x0 + 30, y0 + 160, x1 - 30, y0 + 160), fill=(60, 90, 80), width=2 * S)
    # mensaje enviado
    rrect(d, x0 + 170, y0 + 200, x1 - 40, y0 + 330, 22, (60, 140, 90), lw=4)
    d.text(P(x0 + 190, y0 + 240), "Ya voy, me subí al", font=fuente(28 * S), fill=(255, 255, 255), anchor="lm")
    d.text(P(x0 + 190, y0 + 290), "micro de las 11 ✓✓", font=fuente(28 * S), fill=(255, 255, 255), anchor="lm")
    # nota de voz
    pal = b.get("palabras", [])
    t0 = pal[0]["inicio"] if pal else b["inicio"]; t1 = pal[-1]["fin"] if pal else b["fin"]
    prog = max(0.0, min(1.0, (t - t0) / max(.1, t1 - t0)))
    by = y0 + 400
    rrect(d, x0 + 40, by, x1 - 120, by + 140, 26, (40, 70, 62), lw=4)
    elipse(d, x0 + 110, by + 70, 42, 42, (60, 170, 230), lw=4)
    d.polygon(P(x0 + 98, by + 48, x0 + 98, by + 92, x0 + 132, by + 70), fill=(255, 255, 255))
    rng = np.random.default_rng(2)
    n = 22
    for k in range(n):
        h = rng.uniform(.2, 1) * 46
        bx = x0 + 175 + k * 13
        col = (120, 210, 255) if k / n <= prog else (150, 170, 165)
        d.rectangle(P(bx, by + 70 - h / 2, bx + 7, by + 70 + h / 2), fill=col)
    d.text(P(x1 - 135, by + 115), f"0:0{min(9, int(prog * 6))}", font=fuente(22 * S), fill=(220, 230, 225), anchor="rm")
    elipse(d, x1 - 70, by + 70, 34, 34, (240, 140, 60), lw=3)
    # dedos sujetando el móvil
    for k in range(3):
        rrect(d, x1 - 40, y0 + 620 + k * 110, x1 + 40, y0 + 700 + k * 110, 34, PIEL, lw=6)
    rrect(d, x0 - 60, y0 + 760, x0 + 40, y0 + 980, 46, PIEL, lw=6)
    # notificación que baja desde arriba
    k = back((t - notif_t) / .35) if t >= notif_t else 0
    if k > 0 and t - notif_t < 2.6:
        yy = -140 + 220 * k
        rrect(d, 70, yy, 1010, yy + 150, 34, (245, 245, 245), lw=6)
        elipse(d, 150, yy + 75, 40, 40, (60, 190, 90), lw=4)
        d.text(P(220, yy + 52), "Mamá", font=fuente(38 * S), fill=K, anchor="lm")
        d.text(P(220, yy + 104), "Mensaje de voz (0:06)", font=fuente(30 * S), fill=(90, 90, 90), anchor="lm")


# ----------------------------------------------------------------- clips propios
class Clip:
    """Lee fotogramas de un vídeo propio, recortado a 9:16, en orden."""
    def __init__(self, ruta, desde=0.0):
        self.ruta, self.desde, self.proc, self.n = ruta, desde, None, 0

    def fotograma(self, lt, fps=30):
        idx = int(lt * fps)
        if self.proc is None or idx < self.n:
            if self.proc:
                self.proc.kill()
            self.proc = subprocess.Popen(
                ["ffmpeg", "-nostdin", "-v", "error", "-ss", str(self.desde + lt), "-i", self.ruta,
                 "-vf", f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={fps}",
                 "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
            self.n = idx
        buf = b""
        while self.n <= idx:
            buf = self.proc.stdout.read(W * H * 3); self.n += 1
        if len(buf) < W * H * 3:
            return Image.new("RGB", (W, H))
        return Image.frombytes("RGB", (W, H), buf)


_clips, _cache = {}, {}


def _bus_fijo(caras, oscuro):
    return bus(0, caras, oscuro)


def dibujar(b, t):
    """Devuelve el fotograma 1080x1920 del bloque b en el instante absoluto t."""
    lt, dur = t - b["inicio"], max(.01, b["fin"] - b["inicio"])
    k = ease(lt / dur)
    tipo = b["escena"]
    sx, sy = math.sin(t * 9) * 3, math.sin(t * 13) * 3  # vibración del autobús

    if b.get("clip"):
        clave = (b["clip"], b.get("clip_desde", 0))
        _clips.setdefault(clave, Clip(*clave))
        img = _clips[clave].fotograma(lt)
        if b.get("superponer") == "telefono":
            capa = Image.new("RGB", (W * S, H * S), (0, 0, 0))
            telefono(capa, t, b, b["inicio"] + .1)
            capa = capa.resize((W, H), Image.LANCZOS)
            mask = capa.convert("L").point(lambda v: 255 if v > 3 else 0)
            img.paste(capa, (0, 0), mask)
        return img

    if tipo == "pasillo":
        img = bus(t, 0)
        z, cx, cy = 1.0 + .12 * k, 540, 900
    elif tipo == "pasajeros":  # todos se giran a mirarte
        gira = ease((t - (b["palabras"][0]["inicio"] if b.get("palabras") else b["inicio"])) / .25)
        img = bus(t, gira)
        z, cx, cy = 1.15 + .35 * k, 540, 860
    elif tipo == "senora":
        img = bus(t, 0).filter(ImageFilter.GaussianBlur(10 * S))
        senora(img, t, hablando(b, t), b.get("rara", False))
        z, cx, cy = 1.0 + .1 * k, 520, 1000
    elif tipo == "timbre":
        img = bus(t, 0).filter(ImageFilter.GaussianBlur(8 * S))
        d = ImageDraw.Draw(img)
        d.rectangle(P(560, 0, 660, H), fill=AMARILLO, outline=K, width=LW * S)
        t_pulsa = b["inicio"] + .15
        pulsado = 1.0 if (t - t_pulsa) % .5 < .25 and t > t_pulsa else 0.0
        cartel_timbre(d, 610, 760, 2.6, pulsado)
        dedo = 640 + 260 * (1 - ease((t - b["inicio"]) / .15))
        mano_dedo(d, 640, dedo + 330 + (8 if pulsado else 0))
        z, cx, cy = 1.0 + .08 * k, 600, 960
    elif tipo == "telefono":
        img = bus(t, 0).filter(ImageFilter.GaussianBlur(14 * S))
        img = Image.eval(img, lambda v: int(v * .55))
        telefono(img, t, b, b["inicio"])
        z, cx, cy = 1.0 + .06 * k, 540, 960
    elif tipo == "negro":
        return Image.new("RGB", (W, H), (0, 0, 0))
    else:
        raise ValueError(f"Escena desconocida: {tipo}")

    w, h = W * S / z, H * S / z
    x0 = min(max(cx * S - w / 2 + sx * S, 0), W * S - w)
    y0 = min(max(cy * S - h / 2 + sy * S, 0), H * S - h)
    return img.resize((W, H), Image.LANCZOS, box=(x0, y0, x0 + w, y0 + h))

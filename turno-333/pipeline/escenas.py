"""Escenas 2.5D nocturnas (1080x1920) dibujadas con Pillow.

Cada escena se dibuja a doble resolución (2160x3840): la parte fija una sola vez
(caché) y la parte animada en cada fotograma. La "cámara" recorta y reescala,
lo que da zoom suave y bordes antialias.
"""
import math

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

from .subtitulos import fuente

W, H, S = 1080, 1920, 2
SKIN, SKIN_D = (232, 196, 156), (200, 162, 122)
HAIR, COAT, COAT_D = (214, 214, 214), (128, 128, 136), (96, 96, 104)


# ----------------------------------------------------------------- utilidades
def P(*xy):  # unidades finales -> lienzo x2
    return [v * S for v in xy]


def ease(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)


def back(x):
    x = max(0.0, min(1.0, x)); c = 1.7
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2


def gradiente(top, bot, w=W * S, h=H * S):
    y = np.linspace(0, 1, h)[:, None, None]
    a = (np.array(top) + (np.array(bot) - np.array(top)) * y).astype(np.uint8)
    return Image.fromarray(np.broadcast_to(a, (h, w, 3)).copy(), "RGB")


def luz(img, forma, color, fuerza=1.0, blur=40):
    """Suma luz con forma ('elipse', cx, cy, rx, ry) o ('poligono', [(x,y),...]) en unidades finales."""
    q = 4  # se calcula a 1/4 de resolución por velocidad
    m = Image.new("L", (W * S // q, H * S // q), 0)
    d = ImageDraw.Draw(m)
    k = S / q
    if forma[0] == "elipse":
        _, cx, cy, rx, ry = forma
        d.ellipse([(cx - rx) * k, (cy - ry) * k, (cx + rx) * k, (cy + ry) * k], fill=255)
    else:
        d.polygon([(x * k, y * k) for x, y in forma[1]], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(blur * k)).resize(img.size, Image.BILINEAR)
    capa = Image.new("RGB", img.size, tuple(int(c * fuerza) for c in color))
    return ImageChops.add(img, ImageChops.multiply(capa, m.convert("RGB")))


def sombra_suelo(d, cx, cy, rx, ry, alpha=150):
    d.ellipse(P(cx - rx, cy - ry, cx + rx, cy + ry), fill=(0, 0, 0))


SEG = {"0": "abcfed", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd",
       "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg"}


def digito(d, x, y, h, ch, col, apagado):
    w, t = h * .55, h * .11
    segs = {"a": (x + t, y, x + w - t, y + t), "g": (x + t, y + h / 2 - t / 2, x + w - t, y + h / 2 + t / 2),
            "d": (x + t, y + h - t, x + w - t, y + h), "f": (x, y + t, x + t, y + h / 2 - t / 2),
            "b": (x + w - t, y + t, x + w, y + h / 2 - t / 2), "e": (x, y + h / 2 + t / 2, x + t, y + h - t),
            "c": (x + w - t, y + h / 2 + t / 2, x + w, y + h - t)}
    for k, r in segs.items():
        d.rounded_rectangle(P(*r), radius=t * S / 2, fill=col if k in SEG.get(ch, "") else apagado)


# ----------------------------------------------------------------- personajes
def senor(d, x, yc, sc=1.0, frente=True, parpadeo=False, mirada=0.0, paraguas=True,
          piernas=False, color_abrigo=COAT, sombra=COAT_D, piel=SKIN, pelo=HAIR, bigote=True, pupila=11):
    """El señor del abrigo gris. (x, yc) = centro de la cabeza, en unidades finales."""
    r = 95 * sc
    top = yc + r * .75
    bw, bh = 330 * sc, 620 * sc
    if piernas:
        for o in (-1, 1):
            d.rounded_rectangle(P(x + o * 70 * sc - 45 * sc, top + bh - 60 * sc, x + o * 70 * sc + 45 * sc, top + bh + 260 * sc),
                                radius=20 * sc * S, fill=(40, 40, 46))
    # abrigo
    d.rounded_rectangle(P(x - bw / 2, top, x + bw / 2, top + bh), radius=110 * sc * S, fill=color_abrigo)
    d.rounded_rectangle(P(x - bw / 2, top, x - bw / 2 + 70 * sc, top + bh), radius=60 * sc * S, fill=sombra)
    if frente:
        d.line(P(x - 60 * sc, top + 10 * sc, x, top + 150 * sc, x + 60 * sc, top + 10 * sc), fill=sombra, width=int(10 * sc * S))
        for k in range(3):
            d.ellipse(P(x - 9 * sc, top + 200 * sc + k * 110 * sc, x + 9 * sc, top + 218 * sc + k * 110 * sc), fill=sombra)
    # brazos y manos
    for o in (-1, 1):
        ax = x + o * (bw / 2 + 5 * sc)
        d.rounded_rectangle(P(ax - 48 * sc, top + 40 * sc, ax + 48 * sc, top + 430 * sc), radius=45 * sc * S, fill=sombra if o < 0 else color_abrigo)
        d.ellipse(P(ax - 34 * sc, top + 405 * sc, ax + 34 * sc, top + 470 * sc), fill=piel)
    if paraguas:  # paraguas cerrado en la mano derecha (izquierda de la imagen)
        hx = x - (bw / 2 + 5 * sc)
        d.arc(P(hx - 40 * sc, top + 360 * sc, hx + 10 * sc, top + 420 * sc), 180, 360, fill=(120, 70, 40), width=int(12 * sc * S))
        d.polygon(P(hx - 2 * sc, top + 420 * sc, hx + 22 * sc, top + 520 * sc, hx + 12 * sc, top + 980 * sc,
                    hx - 4 * sc, top + 980 * sc, hx - 24 * sc, top + 520 * sc), fill=(22, 22, 28))
    # cabeza
    for o in (-1, 1):
        d.ellipse(P(x + o * r * .95 - 22 * sc, yc - 25 * sc, x + o * r * .95 + 22 * sc, yc + 30 * sc), fill=SKIN_D)
    d.ellipse(P(x - r, yc - r * 1.05, x + r, yc + r), fill=piel)
    if frente:
        # pelo canoso a los lados y arriba
        for k in range(7):
            a = math.pi * (1.1 + k * .13)
            hx, hy = x + math.cos(a) * r * .92, yc - r * .1 + math.sin(a) * r * .95
            d.ellipse(P(hx - 26 * sc, hy - 18 * sc, hx + 26 * sc, hy + 18 * sc), fill=pelo)
        for o in (-1, 1):
            d.ellipse(P(x + o * r * .82 - 22 * sc, yc - r * .55, x + o * r * .82 + 22 * sc, yc + r * .1), fill=pelo)
        for k in range(3):
            d.arc(P(x - 50 * sc + k * 20 * sc, yc - r * .95, x + 10 * sc + k * 20 * sc, yc - r * .55), 200, 320, fill=(180, 180, 180), width=int(4 * sc * S))
        # ojos
        for o in (-1, 1):
            ex, ey = x + o * 36 * sc, yc - 8 * sc
            if parpadeo:
                d.line(P(ex - 24 * sc, ey, ex + 24 * sc, ey), fill=(30, 30, 30), width=int(5 * sc * S))
            else:
                d.ellipse(P(ex - 26 * sc, ey - 31 * sc, ex + 26 * sc, ey + 31 * sc), fill=(250, 250, 250), outline=(40, 40, 40), width=int(3 * sc * S))
                px = ex + mirada * 9 * sc
                d.ellipse(P(px - pupila * sc, ey - pupila * sc, px + pupila * sc, ey + pupila * sc), fill=(15, 15, 15))
            d.line(P(ex - 24 * sc, ey - 44 * sc, ex + 22 * sc, ey - 40 * sc - o * 4 * sc), fill=(150, 150, 150), width=int(7 * sc * S))
        d.ellipse(P(x - 13 * sc, yc + 18 * sc, x + 13 * sc, yc + 40 * sc), fill=SKIN_D)  # nariz
        if bigote:
            d.ellipse(P(x - 38 * sc, yc + 36 * sc, x + 38 * sc, yc + 58 * sc), fill=(205, 205, 205))  # bigote
        d.line(P(x - 18 * sc, yc + 70 * sc, x + 18 * sc, yc + 70 * sc), fill=(90, 60, 50), width=int(4 * sc * S))
    else:  # de espaldas
        d.chord(P(x - r, yc - r * .7, x + r, yc + r), 10, 170, fill=pelo)


def empleado_manos(d, t):
    """Manos del cajero (mangas rojas) en primer plano."""
    for o, bx in ((-1, 120), (1, 960)):
        mov = math.sin(t * 1.5 + o) * 6
        d.rounded_rectangle(P(bx - 95, 1730 + mov, bx + 95, 2000), radius=70 * S, fill=(190, 28, 32))
        d.ellipse(P(bx - 70, 1665 + mov, bx + 70, 1775 + mov), fill=SKIN)


# ----------------------------------------------------------------- escenarios fijos
def _suelo(d, y0, col=(26, 26, 32), rayas=True):
    d.rectangle(P(0, y0, W, H), fill=col)
    if rayas:
        for k in range(-3, 6):
            x0 = 540 + k * 260
            d.polygon(P(x0 - 6, y0 + 20, x0 + 6, y0 + 20, 540 + (x0 - 540) * 3.2 + 22, H, 540 + (x0 - 540) * 3.2 - 22, H),
                      fill=(150, 150, 150))


def _farola(img, d, x, y_top, y_suelo, encendida=True):
    d.rectangle(P(x - 12, y_top, x + 12, y_suelo), fill=(20, 20, 24))
    d.rounded_rectangle(P(x - 70, y_top - 20, x + 70, y_top + 18), radius=10 * S, fill=(30, 30, 34))
    if encendida:
        img = luz(img, ("poligono", [(x - 60, y_top + 15), (x + 60, y_top + 15), (x + 330, y_suelo), (x - 330, y_suelo)]),
                  (255, 190, 110), .35, blur=30)
        img = luz(img, ("elipse", x, y_suelo + 40, 360, 110), (255, 170, 90), .45, blur=30)
        img = luz(img, ("elipse", x, y_top + 10, 90, 40), (255, 220, 160), 1.0, blur=12)
    return img


def fachada(apagon=False):
    img = gradiente((16, 20, 36), (30, 32, 44))
    d = ImageDraw.Draw(img)
    for k, (x, w, h) in enumerate([(0, 300, 420), (280, 260, 360), (720, 360, 460)]):  # edificios lejanos
        d.rectangle(P(x, 600 - h + 200, x + w, 720), fill=(10, 10, 16))
    _suelo(d, 1180)
    d.rectangle(P(0, 640, W, 1180), fill=(32, 32, 38))
    banda = (95, 18, 18) if apagon else (205, 30, 32)
    d.rectangle(P(0, 660, W, 800), fill=banda)
    d.rectangle(P(0, 800, W, 822), fill=(110, 90, 20) if apagon else (245, 200, 40))
    d.rounded_rectangle(P(330, 678, 750, 782), radius=10 * S, fill=(70, 12, 12) if apagon else (230, 40, 40),
                        outline=(110, 90, 20) if apagon else (245, 200, 40), width=6 * S)
    d.text(P(540, 730), "24 HORAS", font=fuente(70 * S), fill=(120, 110, 100) if apagon else (255, 255, 255), anchor="mm")
    vid = (12, 12, 18) if apagon else (225, 228, 215)
    d.rectangle(P(30, 840, 1050, 1160), fill=vid)
    if not apagon:
        cols = [(220, 60, 60), (60, 110, 200), (240, 200, 60), (60, 170, 90), (200, 80, 160)]
        for fila in range(3):
            for k in range(14):
                d.rectangle(P(60 + k * 34, 870 + fila * 55, 88 + k * 34, 905 + fila * 55), fill=cols[(k + fila) % 5])
        d.rectangle(P(60, 1060, 520, 1160), fill=(205, 30, 32)); d.rectangle(P(60, 1060, 520, 1072), fill=(245, 200, 40))
        d.ellipse(P(330, 990, 375, 1035), fill=(60, 35, 25)); d.rectangle(P(325, 1030, 380, 1062), fill=(205, 30, 32))
    for x in (560, 760, 1050):
        d.rectangle(P(x - 10, 840, x + 10, 1180), fill=(18, 18, 22))
    if not apagon:
        img = luz(img, ("poligono", [(30, 1160), (1050, 1160), (1250, 1600), (-170, 1600)]), (230, 230, 210), .30, blur=40)
        img = luz(img, ("elipse", 540, 760, 640, 260), (255, 60, 50), .18, blur=60)
    img = _farola(img, ImageDraw.Draw(img), 150, 420, 1500, encendida=not apagon)
    return img


def interior_reloj():
    img = gradiente((12, 12, 16), (40, 40, 46))
    d = ImageDraw.Draw(img)
    d.rectangle(P(0, 0, W, 180), fill=(28, 28, 32))
    for x in (120, 620):
        d.rectangle(P(x, 70, x + 340, 110), fill=(235, 240, 245))
    d.rectangle(P(0, 180, W, 760), fill=(185, 26, 30))
    d.rounded_rectangle(P(250, 330, 830, 600), radius=24 * S, fill=(14, 14, 16), outline=(60, 60, 64), width=6 * S)
    # puertas de cristal con el estacionamiento oscuro detrás
    d.rectangle(P(0, 760, W, 1640), fill=(8, 8, 12))
    for x in (0, 360, 720, 1080):
        d.rectangle(P(x - 14, 760, x + 14, 1640), fill=(36, 36, 42))
    for k in range(-2, 4):
        x0 = 540 + k * 300
        d.line(P(x0, 1250, x0 + (x0 - 540) * .6, 1640), fill=(70, 70, 75), width=5 * S)
    d.rectangle(P(0, 1640, W, H), fill=(205, 205, 200))
    img = luz(img, ("elipse", 300, 90, 360, 80), (255, 255, 255), .5, blur=40)
    img = luz(img, ("elipse", 800, 90, 360, 80), (255, 255, 255), .5, blur=40)
    return img


def puerta_noche():
    img = gradiente((26, 28, 40), (40, 42, 52))
    d = ImageDraw.Draw(img)
    _suelo(d, 1250, col=(46, 46, 54), rayas=True)
    d.rounded_rectangle(P(-60, 980, 330, 1260), radius=60 * S, fill=(40, 62, 110))  # coche
    d.rectangle(P(-40, 1010, 300, 1110), fill=(20, 28, 48))
    img = luz(img, ("elipse", 300, 1180, 60, 30), (200, 220, 255), .8, blur=14)
    d = ImageDraw.Draw(img)
    for x in (60, 1020):
        d.rectangle(P(x - 26, 0, x + 26, H), fill=(70, 70, 78))
    d.rectangle(P(0, 0, W, 120), fill=(80, 80, 88))
    img = luz(img, ("elipse", 540, 40, 460, 140), (255, 245, 230), .35, blur=50)
    return img


def calle():
    img = gradiente((16, 20, 36), (30, 32, 44))
    d = ImageDraw.Draw(img)
    for x, w, h in [(-40, 380, 520), (330, 300, 380), (640, 480, 600)]:
        d.rectangle(P(x, 1100 - h, x + w, 1100), fill=(12, 12, 18))
        for k in range(5):
            if (x + k) % 3:
                d.rectangle(P(x + 40 + k * 60, 1100 - h + 80, x + 70 + k * 60, 1100 - h + 120), fill=(40, 36, 30))
    _suelo(d, 1100, col=(30, 30, 36))
    img = _farola(img, d, 760, 520, 1560)
    return img


def mostrador():
    img = gradiente((78, 80, 88), (52, 54, 62))
    d = ImageDraw.Draw(img)
    d.rectangle(P(0, 380, W, 1180), fill=(26, 28, 38))  # cristal con la noche detrás
    for x in (0, 360, 720, 1080):
        d.rectangle(P(x - 14, 380, x + 14, 1180), fill=(95, 95, 102))
    d.rounded_rectangle(P(-60, 860, 300, 1130), radius=50 * S, fill=(36, 56, 100))
    img = luz(img, ("elipse", 260, 1080, 70, 30), (200, 220, 255), .7, blur=14)
    img = luz(img, ("elipse", 540, 120, 520, 160), (255, 245, 230), .35, blur=60)
    return img


def frente_mostrador(d):
    d.polygon(P(0, 1290, W, 1250, W, H, 0, H), fill=(238, 238, 235))
    d.polygon(P(0, 1290, W, 1250, W, 1275, 0, 1315), fill=(200, 200, 198))
    d.rounded_rectangle(P(760, 1080, 1120, 1330), radius=30 * S, fill=(18, 18, 20))  # caja registradora
    d.rectangle(P(800, 1110, 1080, 1180), fill=(40, 60, 50))


def botella(d, x, y, k):
    if k <= 0: return
    h = 330 * k; w = 105 * k
    d.rounded_rectangle(P(x - w / 2, y - h, x + w / 2, y), radius=40 * k * S, fill=(185, 215, 235), outline=(150, 185, 210), width=int(4 * S))
    d.rectangle(P(x - w / 2 + 10 * k, y - h * .62, x + w / 2 - 10 * k, y - h * .4), fill=(150, 195, 225))
    d.rounded_rectangle(P(x - w * .32, y - h - 50 * k, x + w * .32, y - h + 6 * k), radius=12 * k * S, fill=(40, 110, 210))


def encendedor(d, x, y, k):
    if k <= 0: return
    d.rounded_rectangle(P(x - 26 * k, y - 120 * k, x + 26 * k, y), radius=10 * k * S, fill=(215, 25, 30))
    d.rectangle(P(x - 22 * k, y - 150 * k, x + 22 * k, y - 118 * k), fill=(170, 170, 175))


def llama(img, x, y, t, fuerza=1.0):
    fl = 1 + .15 * math.sin(t * 23) + .1 * math.sin(t * 37)
    img = luz(img, ("elipse", x, y, 420 * fl, 380 * fl), (255, 140, 50), .35 * fuerza, blur=70)
    d = ImageDraw.Draw(img)
    h = 70 * fl
    d.ellipse(P(x - 20, y - h, x + 20, y + 14), fill=(255, 170, 60))
    d.ellipse(P(x - 10, y - h * .6, x + 10, y + 8), fill=(255, 245, 200))
    return img


# ----------------------------------------------------------------- escenas
_cache = {}


def _fijo(clave, fn):
    if clave not in _cache:
        _cache[clave] = fn()
    return _cache[clave].copy()


def _tiempo_palabra(esc, raiz, defecto):
    for p in esc["palabras"]:
        if raiz in p["texto"].lower():
            return p["inicio"]
    return defecto


def dibujar(esc, t):
    """Devuelve (lienzo x2, cámara) para la escena esc en el instante absoluto t."""
    lt, dur = t - esc["inicio"], esc["fin"] - esc["inicio"]
    k = ease(lt / max(dur, .01))
    tipo = esc["escena"]
    parp = (t % 3.7) < .13

    if tipo == "exterior":
        apagon = esc.get("apagon", False)
        img = _fijo(("ext", apagon), lambda: fachada(apagon))
        if apagon and lt < .5 and int(lt * 20) % 2 == 0:  # parpadeo al irse la luz
            img = _fijo(("ext", False), lambda: fachada(False))
        d = ImageDraw.Draw(img)
        if not apagon:
            sc = .55 - .12 * k; y = 1080 - 140 * k
            bob = abs(math.sin(lt * 5)) * 8
            sombra_suelo(d, 820, y + 440 * sc / .55, 120 * sc, 22 * sc)
            senor(d, 820 - 60 * k, y - bob, sc, frente=False, piernas=True)
        return img, (1.0 + .18 * k, 560, 1000)

    if tipo == "reloj":
        img = _fijo(("reloj",), interior_reloj)
        hora = esc.get("hora", "3:33")
        d = ImageDraw.Draw(img)
        x = 300
        for ch in hora:
            if ch == ":":
                c = (255, 40, 40) if (lt % 1) < .6 else (60, 10, 10)
                for yy in (420, 500):
                    d.ellipse(P(x + 10, yy, x + 34, yy + 24), fill=c)
                x += 50
            else:
                digito(d, x, 370, 190, ch, (255, 45, 45), (45, 12, 12)); x += 140
        img = luz(img, ("elipse", 540, 465, 300, 130), (255, 30, 30), .55 + .1 * math.sin(lt * 9), blur=40)
        return img, (1.05 + .35 * k, 540, 520)

    if tipo == "cliente":
        img = _fijo(("puerta",), puerta_noche)
        d = ImageDraw.Draw(img)
        cerca, fantasma = esc.get("cerca", False), esc.get("fantasma", False)
        sway = math.sin(lt * 1.3) * (3 if cerca else 10)
        if fantasma:  # el cajero anterior, pálido, con su uniforme rojo
            senor(d, 600, 820, 1.25, parpadeo=False, mirada=0, piernas=True, paraguas=False, bigote=False, pupila=4,
                  color_abrigo=(150, 30, 34), sombra=(110, 20, 24), piel=(200, 208, 204), pelo=(28, 24, 22))
        else:
            senor(d, 600 + sway, 820, 1.25, parpadeo=parp and not cerca, mirada=0 if cerca else math.sin(lt * .7) * .8,
                  piernas=True, pupila=5 if cerca else 11)
        img = luz(img, ("elipse", 600, 700, 460, 340), (255, 240, 220), .22, blur=80)
        if cerca:
            return img, (2.3 + .35 * k, 600, 830)
        return img, (1.0 + .22 * k, 600, 1000)

    if tipo == "telefono":  # primera persona: el cajero con el móvil en la mano
        img = _fijo(("most",), mostrador)
        d = ImageDraw.Draw(img)
        frente_mostrador(d)
        mov = math.sin(lt * 1.7) * 8 + 230  # el móvil queda por debajo de los subtítulos
        d.rounded_rectangle(P(690, 1250 + mov, 900, 1700 + mov), radius=28 * S, fill=(15, 15, 18))
        pantalla = esc.get("pantalla", "JEFA")
        brillo = 1.0 if esc.get("llamada", True) else .35
        d.rounded_rectangle(P(705, 1275 + mov, 885, 1675 + mov), radius=20 * S, fill=tuple(int(c * brillo) for c in (40, 120, 70)))
        d.text(P(795, 1380 + mov), pantalla, font=fuente(44 * S), fill=(255, 255, 255), anchor="mm")
        d.text(P(795, 1440 + mov), f"00:{int(lt) + esc.get('seg', 0):02d}", font=fuente(30 * S), fill=(220, 240, 225), anchor="mm")
        d.rounded_rectangle(P(640, 1450 + mov, 760, 2300), radius=50 * S, fill=(190, 28, 32))  # manga
        d.ellipse(P(650, 1390 + mov, 760, 1560 + mov), fill=SKIN)  # mano
        for k2 in range(3):
            d.rounded_rectangle(P(860, 1400 + k2 * 60 + mov, 925, 1440 + k2 * 60 + mov), radius=18 * S, fill=SKIN)
        img = luz(img, ("elipse", 795, 1475 + mov, 220, 260), (90, 220, 140), .18 * brillo, blur=60)
        return img, (1.05 + .08 * k, 600, 1300)

    if tipo == "calle":
        img = _fijo(("calle",), calle)
        d = ImageDraw.Draw(img)
        for i in range(40):  # polvo en la luz, sin lluvia
            px = 560 + ((i * 97 + lt * 25) % 420)
            py = 600 + ((i * 131 + lt * (12 + i % 5 * 4)) % 900)
            d.ellipse(P(px - 2, py - 2, px + 2, py + 2), fill=(170, 140, 100))
        return img, (1.15 - .1 * k, 760 - 80 * k, 1100)

    if tipo == "mostrador":
        img = _fijo(("most",), mostrador)
        d = ImageDraw.Draw(img)
        if not esc.get("vacio"):
            senor(d, 520, 760, 1.15, parpadeo=parp, mirada=-.6)
        frente_mostrador(d)
        ta = _tiempo_palabra(esc, "agua", esc["inicio"] + 1)
        te = _tiempo_palabra(esc, "encendedor", esc["inicio"] + 2)
        botella(d, 470, 1560, back((t - ta) / .3))
        encendedor(d, 640, 1540, back((t - te) / .3))
        empleado_manos(d, lt)
        return img, (1.05 + .12 * k, 540, 1200)

    if tipo == "llama":
        img = _fijo(("oscuro",), lambda: gradiente((14, 14, 22), (22, 22, 30)))
        d = ImageDraw.Draw(img)
        d.rectangle(P(300, 500, 780, 1600), outline=(18, 18, 24), width=10 * S)  # marco de la puerta
        cerca = esc.get("cerca", False)
        senor(d, 540, 900, 1.2, parpadeo=parp and cerca, mirada=0, paraguas=True,
              color_abrigo=(60, 58, 62), sombra=(44, 42, 46), piel=(110, 88, 72), pelo=(120, 118, 118))
        aparece = ease((t - _tiempo_palabra(esc, "llama", esc["inicio"])) / .3) if not cerca else 1.0
        if aparece > 0:
            img = llama(img, 690, 1285, t, aparece)
        return img, ((1.6 + .2 * k) if cerca else (1.0 + .15 * k), 600, 1050 if not cerca else 950)

    raise ValueError(f"Escena desconocida: {tipo}")


_vig = {}


def viñeta(img):
    if "m" not in _vig:
        m = Image.new("L", (W // 8, H // 8), 0)
        ImageDraw.Draw(m).ellipse([-W * .02, -H * .01, W * .145, H * .135], fill=255)
        _vig["m"] = m.filter(ImageFilter.GaussianBlur(14)).resize((W, H), Image.BILINEAR)
    return Image.blend(img, Image.composite(img, Image.new("RGB", (W, H)), _vig["m"]), .45)


def camara(lienzo, z, cx, cy):
    """Recorta el lienzo x2 según zoom z centrado en (cx, cy) y lo deja en 1080x1920."""
    w, h = W * S / z, H * S / z
    x0 = min(max(cx * S - w / 2, 0), W * S - w)
    y0 = min(max(cy * S - h / 2, 0), H * S - h)
    return lienzo.resize((W, H), Image.LANCZOS, box=(x0, y0, x0 + w, y0 + h))

"""Render 10 s de video de terror estilo cámara de seguridad. Escribe frames RGB a stdout."""
import sys, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS, DUR = 1280, 720, 30, 10.0
NF = int(FPS * DUR)
rng = np.random.default_rng(3)
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FM = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
f_sub = ImageFont.truetype(FB, 34)
f_hud = ImageFont.truetype(FM, 30)
f_small = ImageFont.truetype(FM, 20)
f_end = ImageFont.truetype(FB, 46)

SUBS = [(0.40, 2.90, "Anoche revisé la cámara del cuarto de mi hija."),
        (3.15, 4.15, "Ella dormía..."),
        (4.25, 6.75, "pero había alguien parado al lado de su cama."),
        (7.15, 9.35, "Papi... no le digas que lo viste.")]

# ---------- Habitación vista por cámara de techo (luminancia 0..255) ----------
def room_layer(figure_alpha=0.0, head_tilt=0.0, eyes=0.0):
    im = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im)
    bw = [(380, 140), (980, 140), (980, 430), (380, 430)]
    d.polygon([(0, 0), (W, 0), (980, 140), (380, 140)], fill=38)          # techo
    d.polygon([(0, 0), (380, 140), (380, 430), (0, H)], fill=70)          # pared izq
    d.polygon([(W, 0), (980, 140), (980, 430), (W, H)], fill=58)          # pared der
    d.polygon(bw, fill=82)                                                 # pared fondo
    d.polygon([(380, 430), (980, 430), (W, H), (0, H)], fill=96)          # piso
    for k in range(1, 9):                                                  # tablas del piso
        x0 = 380 + k*600/9; x1 = 0 + k*W/9
        d.line([(x0, 430), (x1, H)], fill=84, width=2)
    # puerta entreabierta (fondo der.)
    d.polygon([(830, 210), (930, 205), (930, 430), (830, 430)], fill=60)
    d.polygon([(905, 206), (930, 205), (930, 430), (905, 430)], fill=8)   # hueco negro
    # ventana con persianas (pared der.)
    win = [(1040, 150), (1210, 95), (1210, 470), (1040, 440)]
    d.polygon(win, fill=120)
    for k in range(18):
        y0 = 150 + k*16.5; y1 = 95 + k*21
        d.line([(1040, y0), (1210, y1)], fill=70, width=6)
    # cuadro en la pared
    d.rectangle([600, 190, 650, 245], fill=60, outline=110, width=3)
    # cama (cabecera en fondo izq.)
    d.polygon([(420, 300), (640, 300), (640, 430), (420, 430)], fill=64)  # cabecera
    d.polygon([(420, 410), (640, 410), (720, 600), (330, 600)], fill=150) # colchón
    d.polygon([(330, 600), (720, 600), (720, 640), (330, 640)], fill=72)  # lateral
    d.ellipse([455, 405, 535, 440], fill=200); d.ellipse([545, 405, 620, 440], fill=195)  # almohadas
    d.ellipse([500, 400, 560, 450], fill=120)                              # cabeza niña
    d.polygon([(445, 445), (620, 445), (690, 590), (360, 590)], fill=175) # frazada
    d.ellipse([470, 450, 600, 560], fill=185)                              # bulto del cuerpo
    # mesa de luz + lámpara
    d.polygon([(660, 400), (740, 400), (750, 470), (650, 470)], fill=110)
    d.ellipse([688, 372, 712, 396], fill=255)
    im = im.filter(ImageFilter.GaussianBlur(1.2))
    if figure_alpha > 0:
        fig = Image.new("L", (W, H), 0); fd = ImageDraw.Draw(fig)
        cx, top, foot = 800, 175, 545
        hx = cx + head_tilt*38; hy = top + abs(head_tilt)*10
        fd.ellipse([hx-27, hy, hx+27, hy+70], fill=255)                     # cabeza alargada
        fd.polygon([(cx-20, top+62), (cx+20, top+62), (cx+42, top+120), (cx+34, foot-150),
                    (cx+22, foot), (cx+8, foot), (cx, foot-160), (cx-8, foot), (cx-22, foot),
                    (cx-34, foot-150), (cx-42, top+120)], fill=255)          # cuerpo flaco
        fd.polygon([(cx-42, top+120), (cx-52, top+135), (cx-62, foot-60), (cx-55, foot-40),
                    (cx-46, top+150)], fill=255)                             # brazo largo izq
        fd.polygon([(cx+42, top+120), (cx+52, top+135), (cx+60, foot-55), (cx+52, foot-38),
                    (cx+46, top+150)], fill=255)                             # brazo largo der
        fig = fig.filter(ImageFilter.GaussianBlur(2.5))
        a = np.asarray(fig, np.float32)/255*figure_alpha
        base = np.asarray(im, np.float32)
        base = base*(1-a) + 6*a                                             # silueta negra
        if eyes > 0:
            yy, xx = np.mgrid[0:H, 0:W]
            for ex in (hx-11, hx+11):
                r2 = (xx-ex)**2 + (yy-(hy+30))**2
                base += eyes*255*np.exp(-r2/14) + eyes*70*np.exp(-r2/220)
        im = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8))
    return im

def ease(x): x = min(max(x, 0), 1); return x*x*(3-2*x)

def night_vision(lum, t, shake=0.0, glitch=0.0):
    a = np.asarray(lum, np.float32)/255
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    ir = 1.25 - 0.9*(((xx-W*0.52)/W)**2 + ((yy-H*0.55)/H)**2)*2.2         # foco IR central
    a = a*ir
    a += rng.normal(0, 0.075, a.shape)                                      # grano
    a *= 0.93 + 0.07*np.sin(yy*1.6)                                          # líneas
    band = (t*180) % (H+200) - 100
    a += 0.08*np.exp(-((yy-band)/22)**2)                                    # interferencia
    a *= 0.96 + 0.04*np.sin(t*53)                                           # parpadeo
    a = np.clip(a, 0, 1.2)
    rgb = np.stack([a*0.38, a*1.0, a*0.42], -1)
    if glitch > 0:                                                          # desplazamiento de filas
        rows = rng.random(H) < glitch*0.25
        shift = (rng.integers(-60, 60, H)*rows).astype(int)
        for y in np.nonzero(rows)[0]:
            rgb[y] = np.roll(rgb[y], shift[y], axis=0)
        rgb[..., 0] = np.roll(rgb[..., 0], int(8*glitch), axis=1)
    return np.clip(rgb*255, 0, 255).astype(np.uint8)

def cam_frame(t):
    # aparición de la figura (glitch a 4.9 s)
    fa = 0.0 if t < 4.85 else (0.35 if t < 4.95 else (0.0 if t < 5.02 else ease((t-5.02)/0.35)))
    tilt = 0.0 if t < 8.55 else ease((t-8.55)/0.15)*0.9                     # cabeza se dobla
    eyes = 0.0 if t < 7.4 else ease((t-7.4)/1.2)
    g = 1.0 if 4.85 < t < 5.05 or 3.1 <= t < 3.2 else 0.0
    g = max(g, 0.0 if t < 8.9 else (t-8.9)/0.5)
    lum = room_layer(fa, tilt, eyes)
    # zoom digital hacia la figura: lento desde 6.6, brusco desde 8.9
    z = 1 + 0.35*ease((t-6.6)/2.3) + 1.6*ease((t-8.9)/0.5)
    if z > 1.001:
        cx, cy = 800, 330
        w, h = W/z, H/z
        x0 = min(max(cx - w/2, 0), W-w); y0 = min(max(cy - h/2, 0), H-h)
        lum = lum.crop((int(x0), int(y0), int(x0+w), int(y0+h))).resize((W, H), Image.BILINEAR)
    sh = 0 if t < 8.9 else 10*(t-8.9)/0.5
    if sh: lum = lum.transform((W, H), Image.AFFINE, (1, 0, rng.uniform(-sh, sh), 0, 1, rng.uniform(-sh, sh)))
    return night_vision(lum, t, glitch=g)

def hud(img, t):
    d = ImageDraw.Draw(img)
    sec = 42 + int(t - 3.1)
    d.text((40, 30), f"CAM 2   03:17:{sec:02d}", font=f_hud, fill=(235, 255, 235))
    d.text((W-200, 30), "REC", font=f_hud, fill=(235, 255, 235))
    if int(t*2) % 2 == 0: d.ellipse([W-110, 34, W-82, 62], fill=(230, 20, 20))
    d.text((40, H-48), "IR  NIGHT MODE", font=f_small, fill=(200, 240, 200))
    d.text((W-260, H-48), "03-12-2026", font=f_small, fill=(200, 240, 200))
    for (x, y, dx, dy) in [(20, 20, 1, 1), (W-20, 20, -1, 1), (20, H-20, 1, -1), (W-20, H-20, -1, -1)]:
        d.line([(x, y), (x+40*dx, y)], fill=(220, 255, 220), width=3)
        d.line([(x, y), (x, y+40*dy)], fill=(220, 255, 220), width=3)

# ---------- Escena 1: cuarto oscuro con monitor CRT ----------
def room_scene(t, cam_img):
    z = 1.0 + 0.12*ease(t/3.1)
    base = np.zeros((H, W, 3), np.float32)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    sx, sy = 640, 300                                                       # centro de pantalla
    glow = np.exp(-(((xx-sx)/420)**2 + ((yy-sy)/300)**2))
    flick = 0.85 + 0.15*np.sin(t*37)*np.sin(t*11)
    base += np.stack([glow*18, glow*55, glow*24], -1)*flick                # luz verde en la pared
    base += np.stack([0*xx+6, 0*xx+7, 0*xx+12], -1)
    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(img)
    d.polygon([(250, 470), (1030, 470), (1180, H), (100, H)], fill=(22, 30, 24))          # escritorio
    d.polygon([(470, 175), (810, 175), (830, 435), (450, 435)], fill=(14, 15, 14))        # carcasa CRT
    d.polygon([(450, 435), (830, 435), (860, 480), (420, 480)], fill=(10, 11, 10))
    scr = Image.fromarray(cam_img).resize((320, 220), Image.BILINEAR)
    img.paste(scr, (480, 195))
    d.rectangle([480, 195, 800, 415], outline=(5, 6, 5), width=6)
    # luz de pantalla sobre el escritorio
    a = np.asarray(img, np.float32)
    desk = np.exp(-(((xx-640)/300)**2 + ((yy-490)/40)**2))[..., None]
    a += desk*np.array([10, 40, 16])*flick
    a += rng.normal(0, 7, a.shape)
    vig = 1 - 0.8*(((xx-W/2)/W)**2 + ((yy-H/2)/H)**2)*3.2
    a *= np.clip(vig, 0, 1)[..., None]
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    w, h = W/z, H/z
    img = img.crop((int(sx-w/2), int(H/2-h/2-30*(z-1)*4), int(sx+w/2), int(H/2+h/2-30*(z-1)*4))).resize((W, H), Image.BICUBIC)
    return img

def subtitle(img, t):
    for a, b, s in SUBS:
        if a <= t < b:
            d = ImageDraw.Draw(img)
            tw = d.textlength(s, font=f_sub)
            d.text(((W-tw)/2, H-120), s, font=f_sub, fill=(255, 255, 255),
                   stroke_width=4, stroke_fill=(0, 0, 0))

out = sys.stdout.buffer
for i in range(NF):
    t = i / FPS
    if t < 3.1:
        cam = night_vision(room_layer(0), t + 0.3)
        img = room_scene(t, cam)
        if t < 0.5: img = Image.fromarray((np.asarray(img)*(t/0.5)).astype(np.uint8))
    elif t < 9.4:
        img = Image.fromarray(cam_frame(t)); hud(img, t)
    else:
        img = Image.new("RGB", (W, H), (0, 0, 0))
        if 9.4 <= t < 9.47:                                                  # destello del susto
            img = Image.fromarray(255 - cam_frame(9.39))
        else:
            d = ImageDraw.Draw(img); s = "CONTINUARÁ..."
            k = ease((t-9.5)/0.3)
            d.text(((W-d.textlength(s, font=f_end))/2, H/2-30), s, font=f_end,
                   fill=(int(200*k), int(20*k), int(20*k)))
    subtitle(img, t)
    out.write(img.tobytes())
    if i % 30 == 0: print(f"frame {i}", file=sys.stderr)

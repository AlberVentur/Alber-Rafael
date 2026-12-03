"""Etapa final: filtro de cámara de seguridad, carteles, dibujo, subtítulos y fundidos. Escribe RGB a stdout."""
import json, sys, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

TL = json.load(open('timeline.json')); FPS = 24; W, H = 1280, 720
NF = int(TL['total'] * FPS)
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; FM = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
f_sub, f_card, f_cardS = ImageFont.truetype(FB, 34), ImageFont.truetype(FB, 52), ImageFont.truetype(FB, 30)
f_hud, f_small = ImageFont.truetype(FM, 30), ImageFont.truetype(FM, 20)
rng = np.random.default_rng(1)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
VIG = np.clip(1 - 0.16 * (((xx - W / 2) / W) ** 2 + ((yy - H / 2) / H) ** 2) * 2.5, 0, 1)[..., None]
IR = (1.2 - 0.85 * (((xx - W * 0.5) / W) ** 2 + ((yy - H * 0.55) / H) ** 2) * 2.2)
SCAN = 0.93 + 0.07 * np.sin(yy * 1.6)
NIGHT = {'hall_choice', 'hall_think', 'hall_reveal2', 'room_rescue', 'hall_escape', 'ext_night', 'secreto', 'new_bed', 'new_realize', 'doorway', 'new_tuck'}

# ---------- el dibujo de Sofi (crayón) ----------
def crayon_line(d, pts, col, w=6, jit=2.5):
    for k in range(3):
        q = [(x + rng.normal(0, jit), y + rng.normal(0, jit)) for x, y in pts]
        d.line(q, fill=col, width=w - k, joint='curve')
def make_drawing():
    im = Image.new('RGB', (W, H), (246, 242, 230)); d = ImageDraw.Draw(im)
    for y in range(40, H, 38): d.line([(0, y), (W, y)], fill=(205, 215, 235), width=2)
    d.line([(110, 0), (110, H)], fill=(235, 170, 170), width=3)
    # sol y piso
    crayon_line(d, [(80, 640), (1220, 650)], (70, 150, 60), 10)
    for a in range(0, 360, 30):
        r = np.radians(a); crayon_line(d, [(1120 + 70 * np.cos(r), 110 + 70 * np.sin(r)), (1120 + 105 * np.cos(r), 110 + 105 * np.sin(r))], (240, 190, 30), 6)
    d.ellipse([1065, 55, 1175, 165], outline=(240, 190, 30), width=8)
    def person(x, top, h, col, label, beard=False, bun=False):
        hr = h * 0.13; cx, cy = x, top + hr
        d.ellipse([cx - hr, cy - hr, cx + hr, cy + hr], outline=(40, 30, 20), width=6)
        d.ellipse([cx - hr * .45, cy - hr * .2, cx - hr * .2, cy + hr * .05], fill=(40, 30, 20)); d.ellipse([cx + hr * .2, cy - hr * .2, cx + hr * .45, cy + hr * .05], fill=(40, 30, 20))
        d.arc([cx - hr * .5, cy, cx + hr * .5, cy + hr * .6], 20, 160, fill=(200, 40, 40), width=5)
        if beard: crayon_line(d, [(cx - hr, cy + hr * .3), (cx, cy + hr * 1.2), (cx + hr, cy + hr * .3)], (60, 40, 25), 7)
        if bun: d.ellipse([cx - hr * .4, cy - hr * 1.6, cx + hr * .4, cy - hr * .85], fill=(110, 60, 25))
        by = cy + hr; d.polygon([(cx - h * .14, by + h * .45), (cx + h * .14, by + h * .45), (cx + h * .08, by), (cx - h * .08, by)], fill=col)
        crayon_line(d, [(cx - h * .06, by + h * .45), (cx - h * .08, top + h)], (40, 30, 20), 7); crayon_line(d, [(cx + h * .06, by + h * .45), (cx + h * .08, top + h)], (40, 30, 20), 7)
        crayon_line(d, [(cx - h * .1, by + h * .1), (cx - h * .3, by + h * .3)], (40, 30, 20), 6); crayon_line(d, [(cx + h * .1, by + h * .1), (cx + h * .3, by + h * .3)], (40, 30, 20), 6)
        d.text((cx - 40, top + h + 12), label, font=ImageFont.truetype(FB, 40), fill=(60, 60, 200))
    person(330, 250, 380, (50, 120, 90), "PAPÁ", beard=True)
    person(560, 400, 230, (235, 185, 40), "YO", bun=True)
    # "él": garabato negro altísimo, brazos largos, ojos blancos
    x, top = 800, 70
    for k in range(60):
        crayon_line(d, [(x + rng.normal(0, 14), top + 90 + rng.random() * 40), (x + rng.normal(0, 18), 560 + rng.random() * 60)], (15, 15, 15), 5, 4)
    d.ellipse([x - 45, top, x + 45, top + 130], fill=(15, 15, 15))
    d.ellipse([x - 25, top + 45, x - 8, top + 65], fill=(255, 255, 255)); d.ellipse([x + 8, top + 45, x + 25, top + 65], fill=(255, 255, 255))
    crayon_line(d, [(x - 20, top + 170), (680, 330), (600, 400)], (15, 15, 15), 8, 3)    # mano sobre la cabeza de Sofi
    crayon_line(d, [(x + 20, top + 170), (930, 420), (960, 600)], (15, 15, 15), 8, 3)
    d.text((x - 20, 660), "ÉL", font=ImageFont.truetype(FB, 40), fill=(30, 30, 30))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(0.6))).astype(np.float32)
DRAW = make_drawing()

def shot_at(t):
    for s in TL['shots']:
        if s['start'] <= t < s['start'] + s['dur']: return s
    return TL['shots'][-1]
import re
def _res(at, s):
    if isinstance(at, (int, float)): return at
    m = re.match(r'L(\d+)\+([\d.]+)', at); return s['lines'][int(m.group(1))]['e'] + float(m.group(2))
GLITCH = [(s['start'] + _res(at, s)) for s in TL['shots'] for (n, at) in s.get('sfx', []) if n == 'glitch']

def wrap(d, text, font, maxw=1100):
    words, lines, cur = text.split(), [], ''
    for w in words:
        if d.textlength((cur + ' ' + w).strip(), font=font) > maxw: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    return lines + [cur]

def cctv(a, t, sh):
    lum = a.mean(-1) / 255.0
    lum = lum * IR + rng.normal(0, 0.07, lum.shape)
    lum *= SCAN
    band = (t * 150) % (H + 200) - 100
    lum += 0.07 * np.exp(-((yy - band) / 22) ** 2)
    lum = np.clip(lum * (0.96 + 0.04 * np.sin(t * 53)), 0, 1.2)
    rgb = np.stack([lum * 0.38, lum, lum * 0.42], -1) * 255
    g = max([1 - abs(t - gt) / 0.25 for gt in GLITCH] + [0])
    if g > 0:
        rows = rng.random(H) < g * 0.3
        for y in np.nonzero(rows)[0]: rgb[y] = np.roll(rgb[y], int(rng.integers(-80, 80)), axis=0)
        if g > 0.7: rgb = 255 - rgb
    return rgb

def hud(img, t, sh):
    d = ImageDraw.Draw(img); lt = t - sh['start']
    hh, mm = sh.get('clock', '03:17').split(':'); sec = int(12 + lt) % 60
    d.text((40, 30), f"{sh.get('cam', 'CAM 1')}   {hh}:{mm}:{sec:02d}", font=f_hud, fill=(235, 255, 235))
    d.text((W - 200, 30), "REC", font=f_hud, fill=(235, 255, 235))
    if int(t * 2) % 2 == 0: d.ellipse([W - 110, 34, W - 82, 62], fill=(230, 20, 20))
    d.text((40, H - 48), "IR  NIGHT MODE", font=f_small, fill=(200, 240, 200))
    for (x, y, dx, dy) in [(20, 20, 1, 1), (W - 20, 20, -1, 1), (20, H - 20, 1, -1), (W - 20, H - 20, -1, -1)]:
        d.line([(x, y), (x + 40 * dx, y)], fill=(220, 255, 220), width=3); d.line([(x, y), (x, y + 40 * dy)], fill=(220, 255, 220), width=3)

out = sys.stdout.buffer
last = None
for i in range(NF):
    t = i / FPS; sh = shot_at(t); lt = t - sh['start']; mode = sh['mode']
    if mode == 'card':
        img = Image.new('RGB', (W, H)); d = ImageDraw.Draw(img)
        k = min(1, lt / 0.5, (sh['dur'] - lt) / 0.5)
        col = (int(235 * k),) * 3 if sh['id'] != 'pregunta' else (int(220 * k), int(30 * k), int(30 * k))
        d.text(((W - d.textlength(sh['text'], font=f_card)) / 2, H / 2 - 40), sh['text'], font=f_card, fill=col)
        if sh.get('sub'): d.text(((W - d.textlength(sh['sub'], font=f_cardS)) / 2, H / 2 + 40), sh['sub'], font=f_cardS, fill=(int(200 * k),) * 3)
    elif mode == 'recap':
        if lt < 2.0:
            img = Image.new('RGB', (W, H)); d = ImageDraw.Draw(img); k = min(1, lt / 0.4, (2.0 - lt) / 0.3)
            d.text(((W - d.textlength('ANTERIORMENTE...', font=f_card)) / 2, H / 2 - 40), 'ANTERIORMENTE...', font=f_card, fill=(int(235 * k),) * 3)
        else:
            j = min(int((lt - 2.0) * FPS), 432)
            a = np.asarray(Image.open(f'recap/{j:05d}.jpg').convert('RGB')).astype(np.float32)
            g = a.mean(-1, keepdims=True); a = (a * 0.45 + g * 0.55) * 0.9          # look de recuerdo (desaturado)
            img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(img)
            d.text((40, 30), 'ANTERIORMENTE', font=f_small, fill=(230, 230, 230))
    elif mode == 'drawing':
        z = 1 + 0.12 * lt / sh['dur']; k = min(1, lt / 0.4, (sh['dur'] - lt) / 0.4)
        im = Image.fromarray(DRAW.astype(np.uint8)); w2, h2 = W / z, H / z
        cx = W * 0.55 + (W * 0.12) * lt / sh['dur']
        im = im.crop((int(cx - w2 / 2), int(H / 2 - h2 / 2), int(cx + w2 / 2), int(H / 2 + h2 / 2))).resize((W, H), Image.BICUBIC)
        img = Image.fromarray((np.asarray(im) * k).astype(np.uint8))
    else:
        try: a = np.asarray(Image.open(f'fr/{i:05d}.jpg').convert('RGB')).astype(np.float32); last = a
        except FileNotFoundError: a = last if last is not None else np.zeros((H, W, 3), np.float32)
        if mode == 'cctv':
            a = cctv(a, t, sh)
        else:
            if sh['id'] in NIGHT: a = a + rng.normal(0, 6, a.shape)
            a = a * VIG
        # fundidos: entrada a cada toma "normal" desde negro corto, y al final del video
        k = 1.0
        if sh['id'] in ('hall_choice', 'fence2', 'new_tuck'): k = min(k, lt / 0.5)
        if sh['id'] in ('doorway',): k = min(k, (sh['dur'] - lt) / 0.15)
        img = Image.fromarray(np.clip(a * k, 0, 255).astype(np.uint8))
        if mode == 'cctv': hud(img, t, sh)
    # subtítulos
    for ln in sh['lines']:
        if ln['s'] - 0.05 <= lt < ln['e'] + 0.25:
            d = ImageDraw.Draw(img); rows = wrap(d, ln['text'], f_sub)
            for r, txt in enumerate(rows):
                y = H - 70 - 44 * (len(rows) - r)
                col = (255, 255, 255) if ln['fx'] not in ('fake', 'fake_monitor') else (255, 215, 215)
                d.text(((W - d.textlength(txt, font=f_sub)) / 2, y), txt, font=f_sub, fill=col, stroke_width=4, stroke_fill=(0, 0, 0))
    if i < 12: img = Image.fromarray((np.asarray(img) * (i / 12)).astype(np.uint8))
    out.write(img.tobytes())
    if i % 480 == 0: print('post', i, file=sys.stderr)

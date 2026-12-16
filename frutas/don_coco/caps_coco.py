import sys, os, re
from PIL import Image, ImageDraw, ImageFont
W, H, FPS, DUR = 576, 1024, 30, 32.7
out = sys.argv[1]; fontp = sys.argv[2]; os.makedirs(out, exist_ok=True)
F = ImageFont.truetype(fontp, 25)
lines = [(2.0, 3.3, '¡Bienvenido, mijo!'), (3.6, 5.1, 'Hoy tengo un sabor nuevo…'), (5.4, 6.5, '…pero está en el frízer.'), (7.1, 7.9, 'Pasa, pasa.'), (11.7417, 12.9417, '¡Oye! ¡Ábreme!'), (15.5417, 16.6417, 'Tranquilo, mijo…'), (17.1417, 18.5417, 'vas a quedar delicioso.'), (20.883300000000002, 22.9833, '¡Mmm, mango especial!'), (27.2833, 27.883300000000002, '¿Te gustó?'), (28.183300000000003, 29.683300000000003, 'Mañana tengo… sabor fresa.')]
def syl(w): return max(1, len(re.findall(r'[aeiouáéíóú]+', w.lower())))
words = []
for a, b, txt in lines:
    ws = txt.split(); tot = sum(syl(w) for w in ws); x = a
    for w in ws: d = (b - a) * syl(w) / tot; words.append([x, x + d, w]); x += d
# chunks of up to 3 words, never across lines
chunks = []; cur = []
for i, w in enumerate(words):
    cur.append(i); end_line = any(abs(w[1] - b) < 1e-6 for _, b, _ in lines)
    if len(cur) == 3 or end_line: chunks.append(cur); cur = []
PURPLE = (92, 56, 222, 255)
for f in range(int(DUR * FPS) + 1):
    t = f / FPS; im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    ch = next((c for c in chunks if words[c[0]][0] - 0.05 <= t < words[c[-1]][1] + 0.35), None)
    if ch:
        sp = 8; ws = [words[i][2] for i in ch]; bw = [d.textlength(w, font=F) for w in ws]; tw = sum(bw) + sp * (len(ws) - 1)
        x = (W - tw) / 2; y = int(H * 0.755)
        for i, w, wd in zip(ch, ws, bw):
            if words[i][0] <= t < words[i][1] + (0.35 if i == ch[-1] else 0):
                d.rounded_rectangle((x - 5, y - 3, x + wd + 5, y + 31), radius=5, fill=PURPLE)
            d.text((x, y), w, font=F, fill='white', stroke_width=1, stroke_fill=(0, 0, 0, 160))
            x += wd + sp
    im.save(f'{out}/c_{f:04d}.png')
print('ok', len(chunks))

"""Final 60 s short: punchy 1–3 word captions, slow push-ins, punch zooms, shakes and flashes."""
import json, re, subprocess, wave
m = json.load(open('edit/meta.json')); s = m['starts']; total = m['total']
B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; SF = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
exec(open('tts_real.py').read().split('ONLY =')[0])           # -> L (texts)
SEG = [tuple(map(float, x)) for x in re.findall(r'\((\d+\.\d+), (\d+\.\d+)\),\s+#', open('edit.py').read())]
LINE_SRC = {'m1': 6.35, 'b1': 10.6, 'b2': 27.4, 'm2': 39.0, 'd1': 50.3, 'd2': 55.6}
KEY = {'SILBÓN', 'CORRE', 'CORRE.', 'FUERA', 'ESPANTO', 'OSCURO', 'ÉL'}

def src_to_edit(x):
    for (a, b), st in zip(SEG[1:], s[1:]):
        if a <= x < b: return st + x - a
    return None

def wav_dur(p):
    w = wave.open(p); return w.getnframes() / w.getframerate()

# ---------- captions: chunks of 1–3 words ----------
caps = []
for k, src in LINE_SRC.items():
    wb = json.load(open(f'v2/{k}_wb.json'))
    toks = L[k][0].replace('...', ',').split()
    t0 = wb[0][0]; span = wb[-1][1] - t0; ratio = wav_dur(f'v2/{k}.wav') / max(span, 0.1) if span > 0 else 1
    words = []
    for i, (a, b, w) in enumerate(wb):
        tok = toks[i] if len(toks) == len(wb) else w
        words.append((src + (a - t0) * ratio, src + (b - t0) * ratio, tok))
    chunk = []
    def flush():
        if chunk: caps.append((chunk[0][0], chunk[-1][1], ' '.join(c[2] for c in chunk).strip(',.¡!¿?').upper()))
    for wd in words:
        chunk.append(wd)
        if len(chunk) == 3 or wd[2].endswith((',', '.')) or sum(len(c[2]) for c in chunk) > 12:
            flush(); chunk = []
    flush()
# timing in edit + hold until next caption
ecaps = []
for a, b, txt in caps:
    ea = src_to_edit(a)
    if ea is None: continue
    ecaps.append([ea, src_to_edit(b) or ea + (b - a), txt])
for i in range(len(ecaps)):
    nxt = ecaps[i + 1][0] if i + 1 < len(ecaps) else 1e9
    ecaps[i][1] = min(max(ecaps[i][1] + 0.12, ecaps[i][0] + 0.35), nxt - 0.02)

filters = []; n = [0]
def txt(text, a, b, size, y, color='white', font=B, border=7, pop=True):
    n[0] += 1; fn = f'edit/c{n[0]}.txt'; open(fn, 'w').write(text)
    fs = f"{size}*(1+0.25*max(0,1-(t-{a})/0.12))" if pop else str(size)   # little pop-in
    filters.append(f"drawtext=fontfile={font}:textfile={fn}:fontsize='{fs}':fontcolor={color}:borderw={border}:bordercolor=black:"
                   f"shadowcolor=black@0.6:shadowx=4:shadowy=4:x=(w-tw)/2:y={y}-th/2:enable='between(t,{a:.3f},{b:.3f})'")
for a, b, t in ecaps:
    words = t.split(); key = any(w.strip(',.') in KEY for w in words)
    txt(t, a, b, 92 if len(t) < 12 else 80, 'h*0.72', color='0xffd60a' if key else 'white')
# hook + end texts (short)
txt("SI LO ESCUCHAS...", 0.05, 1.45, 96, 'h*0.15')
txt("NO MIRES ATRÁS", 1.45, 3.0, 112, 'h*0.15', color='0xff3b2f', border=8)
txt("LOS LLANOS · DE NOCHE", s[1] + 0.3, s[2] - 0.15, 52, 'h*0.10', color='0xe8dcc0', border=4, pop=False)
txt("PERO EL SILBIDO...", s[15] + 0.2, s[15] + 1.9, 86, 'h*0.70')
txt("NUNCA SE FUE", s[15] + 1.9, s[16] - 0.03, 96, 'h*0.70', color='0xffd60a')
e = s[16]
txt("EL SILBÓN", e + 0.08, total, 128, 'h*0.40', color='0xe8dcc0', font=SF, border=7, pop=False)
txt("PARTE 2", e + 0.3, total, 100, 'h*0.50', color='0xff3b2f', border=7)

# ---------- camera moves in the edit (zoompan) ----------
def ev(seg_i, src_t): return s[seg_i] + (src_t - SEG[seg_i][0])
punches = [(0.3, 0.16), (ev(6, 25.6), 0.10), (26.55 if False else None, 0), (ev(12, 46.3), 0.14), (e, 0.18)]
# "...es el Silbón" punch: time of the caption containing SILBÓN
for a, b, t in ecaps:
    if 'SILBÓN' in t: punches.append((a, 0.2))
punches = [p for p in punches if p[0] is not None]
shakes = [(ev(11, 42.75), 26), (ev(13, 53.4), 30), (0.3, 14), (e, 18)]
base = []
for i, st in enumerate(s):
    ln = (SEG[i][1] - SEG[i][0])
    base.append(f"if(between(it,{st:.3f},{st + ln:.3f}),1.0+0.07*(it-{st:.3f})/{ln:.3f},0)")
z = "(" + "+".join(base) + ")" + "".join(f"+{amt}*exp(-max(0,it-{tp:.3f})*5)*gte(it,{tp:.3f})" for tp, amt in punches)
sh = "+".join(f"{amp}*sin(it*83)*exp(-max(0,it-{tp:.3f})*9)*gte(it,{tp:.3f})" for tp, amp in shakes)
shy = "+".join(f"{amp}*cos(it*71)*exp(-max(0,it-{tp:.3f})*9)*gte(it,{tp:.3f})" for tp, amp in shakes)
zp = (f"scale=1296:2304:flags=lanczos,zoompan=z='max(1,{z})':x='iw/2-iw/zoom/2+({sh})':y='ih/2-ih/zoom/2+({shy})':d=1:s=1080x1920:fps=24")
flashes = [ev(13, 53.4), e, s[1]]
fl = ",".join(f"drawbox=x=0:y=0:w=iw:h=ih:color=white@0.55:t=fill:enable='between(t,{f:.3f},{f + 0.06:.3f})'" for f in flashes)
dark = f"eq=brightness=-0.2:contrast=1.3:saturation=1.4:enable='gte(t,{e})'"
vf = f"{zp},{dark},vignette=PI/4.3,noise=alls=2:allf=t,{fl},fade=t=in:st=0:d=0.12:color=white," + ",".join(filters)
open('edit/vf.txt', 'w').write(vf)
print('\n'.join(f"{a:6.2f}-{b:6.2f} {t}" for a, b, t in ecaps))
cmd = ['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', 'edit/f/e_%05d.jpg', '-i', 'edit/audio.wav', '-filter_script:v', 'edit/vf.txt', '-map', '0:v', '-map', '1:a',
       '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-maxrate', '7M', '-bufsize', '14M', '-pix_fmt', 'yuv420p',
       '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', '/home/user/Alber-Rafael/el_silbon_60s_vertical.mp4']
subprocess.run(cmd, check=True); print('done')

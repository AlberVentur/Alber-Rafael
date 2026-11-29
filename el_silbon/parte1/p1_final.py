"""Assemble part 1 (16:9): frames_p1 + p1_mix.wav, short captions, punches, shakes, end card."""
import subprocess, os, shutil
B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; SF = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
TOTAL = 127.0; FRAMES_END = 124.6
PH = [  # narration phrases (start, end, text) — from silence detection of the voice file
 (0.0, 3.5, "Si una noche escuchas un silbido muy cerca de tu casa"), (4.0, 5.64, "tranquilo, está lejos"),
 (6.13, 8.53, "El problema es cuando lo escuchas lejos"),
 (9.17, 16.04, "Esto le pasó a Pedrito, un niño de nueve años que vivía con sus papás en un caserío perdido de los llanos de Apure"),
 (16.58, 18.52, "Su papá era un hombre bueno de día"), (18.88, 23.41, "pero de noche se perdía en las parrandas, y su mamá siempre le decía"),
 (23.92, 26.37, "Un día de estos te va a salir El Silbón"), (27.1, 29.06, "Esa noche, el papá no llegó"),
 (29.6, 36.77, "La mamá apagó la lámpara, se acostó junto a Pedrito en el chinchorro y le dijo que no hiciera ruido, pasara lo que pasara"),
 (37.45, 39.71, "A la medianoche, los grillos se callaron"), (40.18, 41.82, "Los perros dejaron de ladrar"),
 (42.35, 45.99, "Y desde muy lejos, por el camino, se escuchó un silbido"), (46.53, 50.25, "do, re, mi, fa, sol, la, si"),
 (51.0, 53.35, "Pedrito sintió que su mamá le apretaba la mano"), (53.84, 56.01, "Entonces algo cayó frente a la puerta"),
 (56.46, 59.19, "Algo pesado, como un saco lleno de piedras"), (59.67, 64.15, "Y una voz ronca, que no era de este mundo, empezó a contar despacio"),
 (64.82, 65.32, "uno"), (65.85, 66.5, "dos"), (66.99, 67.57, "tres"), (68.22, 69.15, "Eran huesos"),
 (69.58, 72.98, "Los huesos que El Silbón carga desde hace más de cien años"), (73.52, 74.92, "La mamá le susurró al oído"),
 (75.38, 77.23, "Si lo escuchas contar, se va"), (77.66, 80.96, "Pero si se le pierde la cuenta, se lleva a alguien de la casa"),
 (81.57, 85.9, "cuatro, cinco, seis, siete, ocho"), (86.54, 88.39, "Y de repente, la voz se detuvo"),
 (88.89, 90.78, "Pasó un minuto entero en silencio"), (91.3, 92.99, "Pedrito pensó que ya se había ido"),
 (93.38, 97.25, "Pero por debajo de la puerta vio dos puntos rojos que lo estaban mirando"),
 (97.73, 100.86, "Y la voz, ahora muy bajito, dijo su nombre"), (101.49, 102.14, "Pedrito"), (102.63, 103.69, "me falta un hueso"),
 (104.23, 105.75, "y tú sabes dónde está"), (106.39, 107.96, "La mamá se levantó despacio"), (108.45, 109.63, "Caminó hasta la puerta"),
 (110.06, 111.37, "Puso la mano en la tranca"), (111.81, 114.46, "y Pedrito se dio cuenta de algo que lo dejó helado"),
 (115.02, 117.05, "su mamá estaba sonriendo"), (117.81, 119.99, "¿Quieres saber qué había detrás de esa puerta?"),
 (120.45, 122.87, "Escribe PARTE 2 en los comentarios"), (123.35, 124.6, "si te atreves"),
]
KEY = ('SILBÓN', 'LEJOS', 'HUESOS', 'HUESO', 'PUERTA', 'ROJOS', 'SONRIENDO', 'PARTE', 'PEDRITO', 'CERCA', 'MUERE', 'HELADO', 'ATREVES')
caps = []
for a, b, text in PH:
    words = text.replace(',', ' ,').split(); words = [w for w in words if w != ',']
    chunks, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or sum(len(x) for x in cur) > 13: chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    total_chars = sum(sum(len(w) for w in c) + 1 for c in chunks); x = a
    for c in chunks:
        d = (b - a) * (sum(len(w) for w in c) + 1) / total_chars
        caps.append((x, x + d, ' '.join(c).upper().strip('¿?')))
        x += d
for i in range(len(caps) - 1):   # hold each caption up to the next (max +0.4 s)
    a, b, tx = caps[i]; caps[i] = (a, min(caps[i + 1][0] - 0.02, b + 0.4), tx)
filters = []; n = [0]
os.makedirs('p1edit', exist_ok=True)
def txt(text, a, b, size, y, color='white', font=B, border=6, pop=True):
    n[0] += 1; fn = f'p1edit/c{n[0]}.txt'; open(fn, 'w').write(text)
    fs = f"{size}*(1+0.22*max(0,1-(t-{a})/0.12))" if pop else str(size)
    filters.append(f"drawtext=fontfile={font}:textfile={fn}:fontsize='{fs}':fontcolor={color}:borderw={border}:bordercolor=black:"
                   f"shadowcolor=black@0.6:shadowx=4:shadowy=4:x=(w-tw)/2:y={y}-th/2:enable='between(t,{a:.3f},{b:.3f})'")
SHOW_CAPTIONS = False
for a, b, tx in (caps if SHOW_CAPTIONS else []):
    if a >= FRAMES_END: continue
    key = any(k in tx for k in KEY)
    txt(tx, a, min(b, FRAMES_END), 78, 'h*0.84', color='0xffd60a' if key else 'white')
E = FRAMES_END
txt("EL SILBÓN", E + 0.1, TOTAL, 140, 'h*0.36', color='0xe8dcc0', font=SF, border=7, pop=False)
txt("PARTE 2", E + 0.35, TOTAL, 110, 'h*0.53', color='0xff3b2f', border=7)
txt("COMENTA  \"PARTE 2\"", E + 0.6, TOTAL, 54, 'h*0.66', border=4)
# camera punches / shakes / flashes (edit time == narration time)
punches = [(6.1, 0.12), (45.2, 0.08), (54.3, 0.1), (95.5, 0.12), (101.5, 0.1), (115.6, 0.12), (117.8, 0.06)]
shakes = [(54.3, 18), (6.1, 10), (101.5, 8), (120.4, 6)]
z = "1.0+0.02*sin(it*0.37)" + "".join(f"+{amt}*exp(-max(0,it-{tp})*4)*gte(it,{tp})" for tp, amt in punches)
sx = "+".join(f"{amp}*sin(it*83)*exp(-max(0,it-{tp})*8)*gte(it,{tp})" for tp, amp in shakes)
sy = "+".join(f"{amp}*cos(it*71)*exp(-max(0,it-{tp})*8)*gte(it,{tp})" for tp, amp in shakes)
zp = f"scale=2304:1296:flags=lanczos,zoompan=z='max(1,{z})':x='iw/2-iw/zoom/2+({sx})':y='ih/2-ih/zoom/2+({sy})':d=1:s=1920x1080:fps=24"
fl = ",".join(f"drawbox=x=0:y=0:w=iw:h=ih:color=white@0.5:t=fill:enable='between(t,{f},{f + 0.06})'" for f in [6.1, 54.3])
vf = f"tpad=stop_mode=add:stop_duration={TOTAL - FRAMES_END + 0.1}:color=black,{zp},vignette=PI/4.3,noise=alls=2:allf=t,{fl},fade=t=out:st={E - 0.35}:d=0.3," + ",".join(filters)
open('p1edit/vf.txt', 'w').write(vf)
cmd = ['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', 'frames_p1/f_%04d.jpg', '-i', 'p1_mix.wav', '-filter_script:v', 'p1edit/vf.txt',
       '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p',
       '-c:a', 'aac', '-b:a', '192k', '-t', str(TOTAL), '-movflags', '+faststart', '/home/user/Alber-Rafael/el_silbon_parte1_horizontal.mp4']
subprocess.run(cmd, check=True); print('done')

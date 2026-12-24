# Arma la narración final con pausas dramáticas y exporta tiempos globales de cada palabra.
import json, re, unicodedata, numpy as np, soundfile as sf, librosa
VOZ = '/home/user/Alber-Rafael/cuarto_secreto/voz/'
OUT = '/tmp/claude-0/-home-user-Alber-Rafael/799be823-10fc-59c9-b37f-d49b53029bb3/scratchpad/cuarto/'
SR = 44100
INTRO, OUTRO, PART_GAP = 5.0, 6.5, 1.4
SCALE = 0.75
def norm(s): return re.sub(r'[^a-z0-9ñ ]', '', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode().replace('n~', 'ñ'))
W = json.load(open(VOZ + 'words.json'))
words = {int(p): [(norm(w), s, e, w) for w, s, e in v] for p, v in W.items()}
def find(p, phrase, nth=0):
    q = norm(phrase).split(); ws = [w[0] for w in words[p]]; hits = [i for i in range(len(ws)) if ws[i:i + len(q)] == q]
    assert len(hits) > nth, (p, phrase, hits); return hits[nth]
# (parte, frase, segundos extra ANTES de la frase)  — 'END' = al final de la parte
PAUSES = [
 (0, 'una casa normal', 0.4), (0, 'todo empezo un domingo', 1.0), (0, 'y ahi la vi', 1.6), (0, 'no tenia manilla', 0.6),
 (0, 'y entonces hice algo', 0.6), (0, 'toc toc silencio', 1.0), (0, 'END', 2.6),
 (1, 'toc toc', 0.9), (1, 'sali corriendo', 1.2), (1, 'pero no se rio', 0.6), (1, 'mateo', 0.9), (1, 'pero esa misma noche', 0.8),
 (1, 'eran las tres', 1.2), (1, 'debajo de la nevera', 0.8), (1, 'alguien estaba tarareando', 0.6), (1, 'subi corriendo', 2.6), (1, 'END', 1.4),
 (2, 'mi mama cocinaba', 0.5), (2, 'al dia siguiente', 0.8), (2, 'y cada noche', 0.6), (2, 'asi que decidi', 1.0), (2, 'ahi encontre', 0.5),
 (2, 'en todas las fotos', 1.0), (2, 'atras con la letra', 1.2), (2, 'yo nunca tuve', 1.0), (2, 'END', 2.0),
 (3, 'hasta que el reloj', 0.6), (3, 'la nevera empezo', 1.2), (3, 'y por el borde', 1.0), (3, 'baje corriendo', 0.6), (3, 'abajo con letras', 0.6),
 (3, 'ese lunes', 2.0), (3, 'empuje la nevera', 0.6), (3, 'del otro lado habia', 1.2), (3, 'cada escalon', 0.8), (3, 'END', 2.0),
 (4, 'un calendario', 0.4), (4, 'y las paredes', 0.6), (4, 'pero en los dibujos', 1.0), (4, 'y el nino de abajo', 1.2), (4, 'en la mesita', 1.0),
 (4, 'senti un frio', 1.6), (4, 'y entonces escuche', 0.6), (4, 'corri detras', 0.6), (4, 'golpee con todas', 1.2), (4, 'y por el agujero', 0.8), (4, 'END', 1.2),
 (5, 'mateo mi amor', 0.8), (5, 'y el nino con mi cara', 0.6), (5, 'aqui estoy', 1.0), (5, 'han pasado', 3.0), (5, 'y todas las noches', 0.6),
 (5, 'pero hoy encontre', 1.0), (5, 'una segunda puerta', 1.0), (5, 'toc toc', 1.2), (5, 'si quieres saber', 1.6),
]
def cut_point(x, a, b):
    # punto de menor energía entre a y b (segundos)
    i0, i1 = int(a * SR), max(int(a * SR) + 1, int(b * SR)); seg = x[i0:i1]
    if len(seg) < 2048: return (a + b) / 2
    e = np.convolve(seg ** 2, np.ones(1024) / 1024, 'same'); return (i0 + int(np.argmin(e))) / SR
audio = []; gwords = []; segs = []; pos = INTRO
for p in range(6):
    x, _ = librosa.load(VOZ + f't{p}.wav', sr=SR, mono=True)
    cuts = []
    for pp, ph, ex in PAUSES:
        if pp != p: continue
        if ph == 'END': continue
        i = find(p, ph)
        a = words[p][i - 1][2] if i > 0 else 0.0; b = words[p][i][1]
        cuts.append((cut_point(x, a, b) if i > 0 else 0.0, ex, i))
    cuts.sort(); bounds = [0.0] + [c[0] for c in cuts] + [len(x) / SR]; extras = [0.0] + [c[1] for c in cuts]
    for k in range(len(bounds) - 1):
        pos += extras[k] * SCALE; a, b = bounds[k], bounds[k + 1]
        segs.append(dict(part=p, a=a, b=b, g=pos)); audio.append((pos, x[int(a * SR):int(b * SR)]))
        for w in words[p]:
            if a <= (w[1] + w[2]) / 2 < b: gwords.append(dict(p=p, w=w[0], raw=w[3], s=round(w[1] - a + pos, 3), e=round(w[2] - a + pos, 3)))
        pos += b - a
    pos += PART_GAP + SCALE * sum(ex for pp, ph, ex in PAUSES if pp == p and ph == 'END')
total = pos - PART_GAP + OUTRO
buf = np.zeros(int(total * SR) + SR)
for g, seg in audio:
    i = int(g * SR); n = len(seg); f = min(220, n // 4); s = seg.copy(); s[:f] *= np.linspace(0, 1, f); s[-f:] *= np.linspace(1, 0, f); buf[i:i + n] += s
buf = buf[:int(total * SR)]
import os; os.makedirs(OUT, exist_ok=True)
sf.write(OUT + 'narr_full.wav', buf, SR)
json.dump(dict(total=round(total, 3), intro=INTRO, words=gwords, segs=segs), open(OUT + 'timeline.json', 'w'), ensure_ascii=False)
print('total', round(total, 2), 's =', f'{int(total // 60)}:{total % 60:05.2f}', 'words', len(gwords))

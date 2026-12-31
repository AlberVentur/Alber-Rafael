"""Voz de toda la historia.  python voces.py oye      transcribe cada toma (cache) y dice cuales hay que repetir
python voces.py junta    elige la mejor toma de cada frase, les da el tono de cada personaje y escribe narracion.wav, tiempos.json, voz/texto.json, boca.json y golpes.json"""
import os, sys, json, re, glob, subprocess, difflib
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import importlib, un; HI = importlib.import_module(os.environ.get('HISTORIA', 'historia'))
D = os.environ['LARGO']; SR = 48000; nz = lambda s: re.sub(r'[^\w]+', ' ', s.lower()).split(); F = un.frases(); CA = D+'/oido.json'; O = json.load(open(CA)) if os.path.exists(CA) else {}
TONO = dict(n=(0, 1.04), h=(1.2, 1.02), k=(5, 1.02), d=(-3, 1.0), l=(2.6, 1.06), x=(.6, 1.06), m=(4.6, 1.0), p=(-1.6, 1.05), b=(-4, 1.04), t=(1, 1.08), g=(-6.5, .86), G=(-9, .86)); TONO.update(getattr(HI, 'TONO', {})); FIL = getattr(HI, 'FILTRO', {})   # p. ej. voz de telefono
NU = {'1000': 'one thousand', '100': 'one hundred', '300': 'three hundred', '120': 'one hundred and twenty', '10000': 'ten thousand', '10': 'ten', '30': 'thirty', '12': 'twelve', '16': 'sixteen', '8': 'eight', '3': 'three', '2': 'two', '50': 'fifty', '1': 'one', '4': 'four', '5': 'five', '6': 'six', '9': 'nine'}
def nor(s): s = re.sub(r'(\d),(\d)', r'\1\2', s.lower()); s = re.sub(r'\d+', lambda m: ' '+NU.get(m[0], m[0])+' ', s); return nz(s.replace("we're", 'we are').replace('okay', 'ok'))
def nota(i, v):
    a = nor(F[i][3]); b = nor(' '.join(q[0] for q in O[f'{i}_{v}']['w'])); return difflib.SequenceMatcher(None, ''.join(a), ''.join(b)).ratio()
def tomas(i): return [int(q[-5]) for q in sorted(glob.glob(f'{D}/tomas/{i:03d}_?.wav'))]
if sys.argv[1] == 'oye':
    from faster_whisper import WhisperModel
    M = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4)
    for i in range(len(F)):
        for v in tomas(i):
            if f'{i}_{v}' in O: continue
            a, s = sf.read(f'{D}/tomas/{i:03d}_{v}.wav'); a = np.interp(np.arange(0, len(a), s/16000), np.arange(len(a)), a).astype('f4'); q = [(x.word, round(x.start-.3, 3), round(x.end-.3, 3)) for z in M.transcribe(np.concatenate([np.zeros(4800, 'f4'), a, np.zeros(8000, 'f4')]), language=os.environ.get('IDIOMA', 'en'), word_timestamps=True)[0] for x in z.words]; O[f'{i}_{v}'] = dict(w=q, d=len(a)/16000)
        if i % 20 == 0: json.dump(O, open(CA, 'w'))
    json.dump(O, open(CA, 'w')); mal = []
    for i in range(len(F)):
        b = max(tomas(i), key=lambda v: nota(i, v))
        if nota(i, b) < .93: mal.append(i); print(i, round(nota(i, b), 2), F[i][1], F[i][3], '->', ''.join(q[0] for q in O[f'{i}_{b}']['w']))
    n = max(max(tomas(i)) for i in range(len(F)))+1; json.dump([(i, n+k) for i in mal for k in range(3)], open(D+'/otra.json', 'w')); print('repetir', mal); sys.exit()
FIJA = json.load(open(D+'/fija.json')) if os.path.exists(D+'/fija.json') else {}; ESP = float(os.environ.get('PAUSA', 1)); t = 0; W = {}; TX = {}; B = []; X = []; bt = []; k = 0
for i, (par, q, pau, tx) in enumerate(F):
    w = nz(tx); vs = tomas(i); rit = lambda v: O[f'{i}_{v}']['d']/len(w); v = FIJA.get(str(i)) if str(i) in FIJA else max(vs, key=lambda v: round(nota(i, v), 2)*3-.25*abs(rit(v)-min(map(rit, vs))-.02)); to, ve = TONO[q]; ve *= float(os.environ.get('VEL', 1)); r = 2**(to/12); nom = f'{D}/tomas/{i:03d}_{v}.wav'
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', nom, '-af', f'aresample={SR},asetrate={int(SR*r)},aresample={SR},atempo={ve/r:.4f}'+(','+FIL[q] if q in FIL else ''), '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').copy(); on = np.nonzero(np.abs(a) > .02)[0]; i0 = max(0, on[0]-int(.03*SR)); a = a[i0:on[-1]+int(.09*SR)]; n = int(.012*SR); a[:n] *= np.linspace(0, 1, n); a[-n*3:] *= np.linspace(1, 0, n*3); a *= 10**(-17/20)/np.sqrt((a[np.abs(a) > .01]**2).mean())*1.12; a = np.tanh(a*1.05)/1.05; L = len(a)/SR
    # comienzo de cada palabra: las que coinciden mandan, las demas se reparten entre ellas
    oi = [(z, s, e) for p_, s, e in O[f'{i}_{v}']['w'] for z in nz(p_)]; A = [None]*len(w); E = [None]*len(w)
    for b in difflib.SequenceMatcher(None, w, [z for z, _, _ in oi]).get_matching_blocks():
        for j in range(b.size): A[b.a+j] = oi[b.b+j][1]/ve-i0/SR; E[b.a+j] = oi[b.b+j][2]/ve-i0/SR
    kn = [(-1, 0.)]+[(j, min(max(0, x), L-.05)) for j, x in enumerate(A) if x is not None and j > 0]+[(len(w), L)] if len(w) else []; A = np.maximum.accumulate([0. if j == 0 else float(np.interp(j, [z[0] for z in kn], [z[1] for z in kn])) for j in range(len(w))]); t += pau*ESP if pau > .1 else pau
    W.setdefault(par, []).extend(round(t+float(x), 3) for x in A); TX.setdefault(par, []).append(tx); X.append((t, a, q)); B.append((q, round(t, 3), round(t+L, 3)))
    j = 0; bs = []   # golpes (trozos) de la frase
    while k < len(un.T) and (not bs or not un.T[k]['nuevo']): m = len(nz(un.T[k]['t'])); bs.append((j, j+m)); j += m; k += 1
    for a_, b_ in bs: fi = L-.09 if b_ == len(w) else min(float(A[b_]), E[b_-1] if E[b_-1] and E[b_-1] > A[b_-1] else 9e9); bt.append((round(t+float(A[a_]), 3), round(t+fi, 3)))
    t += L
assert len(bt) == len(un.T); tot = round(t+1.6, 2); Y = np.zeros(int(tot*SR)); E = np.zeros(int(tot*30)+2)
for t0, a, q in X:
    i = int(t0*SR); Y[i:i+len(a)] += a[:len(Y)-i]
    if q != 'n':
        for f in range(int(t0*30), int((t0+len(a)/SR)*30)+2): i = int((f/30-t0)*SR); s = a[max(0, i-600):max(0, i+1000)]; E[f] = max(E[f], np.sqrt((s**2).mean()) if len(s) else 0)
E = np.clip((E-.03)/.27, 0, 1)**.8; os.makedirs(D+'/voz', exist_ok=True); g = {p: '%02d_0' % p for p in W}
sf.write(D+'/narracion.wav', Y, SR); json.dump(dict(total=tot, p={g[p]: dict(ini=W[p][0], fin=[b[2] for b, f in zip(B, F) if f[0] == p][-1], w=W[p]) for p in W}), open(D+'/tiempos.json', 'w')); json.dump({g[p]: ' '.join(TX[p]) for p in W}, open(D+'/voz/texto.json', 'w')); json.dump(dict(boca=[round(float(v), 3) for v in E], partes=B), open(D+'/boca.json', 'w')); json.dump(bt, open(D+'/golpes.json', 'w'))
d = [b[0]-a[0] for a, b in zip(bt, bt[1:])]; print('total', tot, 'tomas', len(bt), 'mas corta', min(d), 'mas larga', max(d)); print([(round(x, 2), un.T[i]['t']) for i, x in enumerate(d) if x < .55 or x > 5.5])

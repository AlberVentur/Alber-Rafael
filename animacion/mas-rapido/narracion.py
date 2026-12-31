"""python narracion.py oir a,b   -> transcribe las tomas y las puntua        python narracion.py montar   -> une todo a ~15 min y guarda los tiempos de cada palabra"""
import sys, os, json, re, glob, subprocess, difflib, numpy as np, soundfile as sf
R = os.environ.get('LARGO', '/tmp/claude-0/s/458786104243/scratchpad/largo')+'/'; V = R+'voz/'; T = json.load(open(V+'texto.json')); SR = 48000
NUM = {'14': 'quatorze', '15': 'quinze', '16': 'seize', '17': 'dix sept', '200': 'deux cents', '27': 'vingt sept', '84': 'quatre vingt quatre', '75': 'soixante quinze', '50': 'cinquante', '30': 'trente', '10': 'dix', '40': 'quarante', '12': 'douze', '8': 'huit', '9': 'neuf', '7h58': 'sept heures cinquante huit', '7h59': 'sept heures cinquante neuf', '0': 'zéro', '3': 'trois', '2': 'deux', '1': 'un', '6': 'six', '5': 'cinq', '4': 'quatre', '58': 'cinquante huit', '59': 'cinquante neuf', '7': 'sept'}
if os.environ.get('LENGUA') == 'es': NUM = {'1': 'una', '2': 'dos', '3': 'tres', '5': 'cinco', '10': 'diez', '14': 'catorce', '32': 'treinta y dos', '40': 'cuarenta'}
nz = lambda s: re.sub(r'[^\wàâäéèêëîïôöùûüçœ]+', ' ', s.lower()).split()
def oir(tomas):
    from faster_whisper import WhisperModel
    m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); f = V+'oido.json'; J = json.load(open(f)) if os.path.exists(f) else {}
    for k in T:
        for t in tomas:
            w = V+f'{k}_{t}.wav'
            if not os.path.exists(w) or f'{k}_{t}' in J: continue
            a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', w, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, 'f4').copy(); s, _ = m.transcribe(a, language=os.environ.get('LENGUA', 'fr'), word_timestamps=True, beam_size=2, condition_on_previous_text=False); W = [(x.word.strip(), round(x.start, 2), round(x.end, 2)) for q in s for x in q.words]; h = []
            for p, x, y in W:
                q = nz(p); q = sum([NUM.get(z, z).split() for z in q], []); h += [(z, x+(y-x)*i/len(q), x+(y-x)*(i+1)/len(q)) for i, z in enumerate(q)]
            g = nz(T[k]); sq = difflib.SequenceMatcher(None, g, [z[0] for z in h], autojunk=False); ok = sum(b.size for b in sq.get_matching_blocks())/len(g); J[f'{k}_{t}'] = dict(w=h, ok=round(ok, 3), dur=len(a)/16000, vel=round(len(g)/(len(a)/16000), 2)); print(k, t, round(ok, 2), J[f'{k}_{t}']['vel'], ' '.join(g[b] for b in range(len(g)) if not any(m_.a <= b < m_.a+m_.size for m_ in sq.get_matching_blocks()))[:110], flush=True); json.dump(J, open(f, 'w'))
def montar(meta=898., tempo=.94):
    J = json.load(open(V+'oido.json')); X = []
    for k in T:   # la toma mejor entendida
        c = max((q for q in J if q[:4] == k), key=lambda q: J[q]['ok']); tmp = V+f'x_{k}.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V+c+'.wav', '-af', f'atempo={tempo},highpass=f=70', '-ar', str(SR), '-ac', '1', tmp]); a, _ = sf.read(tmp); a = a/max(1e-6, np.sqrt(np.mean(a[abs(a) > .02]**2)))*.13; h = [(z, x/tempo, y/tempo) for z, x, y in J[c]['w']]
        g = nz(T[k]); sq = difflib.SequenceMatcher(None, g, [z[0] for z in h], autojunk=False); t = [None]*len(g)
        for b in sq.get_matching_blocks():
            for i in range(b.size): t[b.a+i] = h[b.b+i][1:]
        kn = [i for i in range(len(g)) if t[i]]; xs = np.interp(range(len(g)), kn, [t[i][0] for i in kn]); xe = np.interp(range(len(g)), kn, [t[i][1] for i in kn])
        # finales de frase: indice de la primera palabra de la frase siguiente
        cor = []; n = 0
        for fr in re.findall(r'[^.!?…]+[.!?…»  ]*', T[k]):
            n += len(nz(fr)); 
            if 0 < n < len(g) and nz(fr): cor.append((n, .55 if '…' in fr[-4:] else 1.))
        e = np.sqrt(np.convolve(a**2, np.ones(960)/960, 'same')); cc = []
        for n, p in cor:   # punto mas silencioso alrededor del corte
            c0 = int((xe[n-1]-.06)*SR); c1 = int((xs[n]+.10)*SR); c0, c1 = max(0, min(c0, c1)-int(.05*SR)), min(len(a), max(c0, c1)+int(.05*SR)); q = c0+int(np.argmin(e[c0:c1]))
            if e[q] < .022 and (not cc or q-cc[-1][1] > SR*.35): cc.append((n, q, p))
        ac = np.nonzero(e > .012)[0]; X.append((k, a, xs, xe, cc, max(0, ac[0]-int(.04*SR)), min(len(a), ac[-1]+int(.12*SR))))
    voz = sum(x[6]-x[5] for x in X)/SR; caps = sum(X[i][0][:2] != X[i-1][0][:2] for i in range(1, len(X))); par = len(X)-1-caps; nf = sum(p for x in X for _, _, p in x[4]); fijo = 1.2+caps*2.3+par*.85+3.2; pa = min(.70, max(.08, (meta-voz-fijo)/nf)); print('voz', round(voz, 1), 'frases', round(nf, 1), 'pausa extra por frase', round(pa, 2))
    O = []; t = 1.2; S = {}; pre = None; out = np.zeros(int((meta+90)*SR), np.float32)
    for k, a, xs, xe, cc, i0, i1 in X:
        if pre: t += 2.3 if pre != k[:2] else .85
        pre = k[:2]; ini = t; B = [i0]+[q for _, q, _ in cc]+[i1]; ex = [0]+[p*pa for _, _, p in cc]; W = []
        for j in range(len(B)-1):
            t += ex[j]; x = a[B[j]:B[j+1]].copy(); n = int(.012*SR)
            if len(x) > 2*n: x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
            out[int(t*SR):int(t*SR)+len(x)] += x; W += [(i, t+xs[i]-B[j]/SR) for i in range(len(xs)) if (j == 0 or i >= cc[j-1][0]) and (j == len(cc) or i < cc[j][0])]; t += len(x)/SR
        S[k] = dict(ini=round(ini, 3), fin=round(t, 3), w=[round(max(ini, x), 3) for _, x in sorted(W)])
    tot = t+3.2; sf.write(R+'narracion.wav', out[:int(tot*SR)]*.8/abs(out).max(), SR); json.dump(dict(total=round(tot, 2), p=S), open(R+'tiempos.json', 'w')); print('total', round(tot/60, 2), 'min')
if __name__ == '__main__': oir(sys.argv[2].split(',')) if sys.argv[1] == 'oir' else montar(float(os.environ.get('META', 898)), float(os.environ.get('TEMPO', .94)))

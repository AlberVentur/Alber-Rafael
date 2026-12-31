"""Une narracion y voces de personajes (la misma voz con otro tono) y saca los tiempos de cada palabra y la boca de quien habla.
LARGO=salida TOMAS=carpeta python dialogo.py guion.json     guion: [[toma, quien, tono en semitonos, velocidad, pausa antes, texto], ...]"""
import os, sys, json, re, subprocess
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel
D = os.environ['LARGO']; T = os.environ['TOMAS']; SR = 48000; M = WhisperModel('small', device='cpu', compute_type='int8'); nz = lambda s: re.sub(r'[^\w]+', ' ', s.lower()).split(); X = []; W = []; B = []; t = 0; tx = []
for toma, quien, tono, vel, pau, texto in json.load(open(sys.argv[1])):
    k = 2**(tono/12); a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{T}/{toma}.wav', '-af', f'aresample={SR},asetrate={int(SR*k)},aresample={SR},atempo={vel/k:.4f}', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').copy()
    on = np.nonzero(np.abs(a) > .02)[0]; a = a[max(0, on[0]-int(.03*SR)):on[-1]+int(.09*SR)]; n = int(.012*SR); a[:n] *= np.linspace(0, 1, n); a[-n*3:] *= np.linspace(1, 0, n*3); a *= 10**(-17/20)/np.sqrt((a**2).mean()); a = np.tanh(a*1.05)/1.05
    t += pau; w = nz(texto); q = [x for s in M.transcribe(np.concatenate([np.zeros(3200, 'f4'), a[::3], np.zeros(6400, 'f4')]), language=os.environ.get('IDIOMA', 'es'), word_timestamps=True)[0] for x in s.words]; q = [(v, x.start-.2) for x in q for v in nz(x.word)]
    if len(q) != len(w): print('AVISO', toma, w, q); q = [(v, i*len(a)/SR/len(w)) for i, v in enumerate(w)]
    W += [round(t+max(0., float(x[1])), 3) for x in q]; X.append((t, a)); B.append((quien, t, t+len(a)/SR)); tx.append(texto); print(f'{t:5.2f}-{t+len(a)/SR:5.2f}', quien, texto); t += len(a)/SR
tot = round(t+.45, 2); Y = np.zeros(int(tot*SR)); E = np.zeros(int(tot*30)+2); C = E.copy()
for (t0, a), (quien, _, _) in zip(X, B): i = int(t0*SR); Y[i:i+len(a)] += a[:len(Y)-i]
for (t0, a), (quien, _, _) in zip(X, B):
    if quien == 'narrador': continue
    for f in range(len(E)):
        i = int((f/30-t0)*SR); s = a[max(0, i-600):max(0, i+1000)]; E[f] = max(E[f], np.sqrt((s**2).mean()) if len(s) else 0)
E = np.clip((E-.03)/.27, 0, 1)**.8
sf.write(D+'/narracion.wav', Y, SR); json.dump(dict(total=tot, p={'01_0': dict(ini=W[0], fin=round(t, 3), w=W)}), open(D+'/tiempos.json', 'w')); json.dump({'01_0': ' '.join(tx)}, open(D+'/voz/texto.json', 'w')); json.dump(dict(boca=[round(float(v), 3) for v in E], partes=B), open(D+'/boca.json', 'w')); print('total', tot)

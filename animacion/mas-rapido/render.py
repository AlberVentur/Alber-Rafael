"""python render.py lista            tiempos de cada plano (R/planos.json)
   python render.py video i n        renderiza los planos i, i+n, ... a R/v/ID.mp4 (salta los hechos)
   python render.py muestra ID[,ID]  un cuadro de cada plano a R/m/ID.jpg
   python render.py une salida.mp4"""
import sys, json, os, subprocess, re
from motor import *
import planos as PL
def lista():
    T = json.load(open(R+'tiempos.json')); X = json.load(open(R+'voz/texto.json')); nz = lambda s: re.sub(r'[^\wàâäéèêëîïôöùûüçœ]+', ' ', s.lower()).split(); L = []
    for k in sorted(PL.P):
        W = nz(X[k]); pos = -1; p = T['p'][k]
        for j, (a, lam, ta, fo, ac, op) in enumerate(PL.P[k]):
            w = nz(a); q = 0 if not a else next(i for i in range(pos+1, len(W)) if W[i:i+len(w)] == w); pos = q; L.append(dict(op, id=f'{k}_{j}', t=p['w'][q]-.10 if a else p['ini']-(.35 if k[3] != '0' else .9), lam=lam, talla=ta, foco=fo, act=ac))
    L[0]['t'] = 0.; c = [round(d['t']*FPS) for d in L]+[round(T['total']*FPS)]
    for d, a, b in zip(L, c, c[1:]): d['f0'] = a; d['n'] = b-a; d['dur'] = d['n']/FPS; assert d['n'] > 5, (d['id'], d['n'])
    for d, e in zip(L, L[1:]): d['barre1'] = e.get('barre0', 0)
    return L
def saca(d, sem): return Plano(d, sem)
if __name__ == '__main__':
    m = sys.argv[1]; L = lista(); [d.update(sem=i) for i, d in enumerate(L)]
    if m == 'lista': json.dump([{k: d[k] for k in ('id', 'f0', 'n', 'lam')}|dict(fx=list(d.get('fx', ())), vel=d.get('vel', 0), cam=d.get('cam', ''), tc=d.get('tc', 0), barre=d.get('barre0', 0), act=[a['c'].split(':')[0] for a in d['act']], q=[a['q'] for a in d['act']], borra=[a['borra'] for a in d['act'] if 'borra' in a], obj=[(o['n'], o.get('t0', 0), 'xy' in o) for o in d.get('obj', ())]) for d in L], open(R+'planos.json', 'w')); n = [d['dur'] for d in L]; print(len(L), 'planos', 'min', round(min(n), 2), 'max', round(max(n), 2), [(d['id'], round(d['dur'], 1)) for d in L if d['dur'] > 8 or d['dur'] < .5])
    elif m == 'muestra':
        os.makedirs(R+'m', exist_ok=True); Q = sys.argv[2].split(','); u = float(sys.argv[3]) if len(sys.argv) > 3 else .6
        for d in L:
            if d['id'] in Q or (Q[0].startswith('%') and d['sem'] % int(Q[0][1:].split('+')[0]) == int(Q[0].split('+')[1])):
                p = saca(d, d['sem']); f = int(d['n']*u); [p.cuadro(g) for g in range(max(0, f-3), f)] if any('borra' in a for a in d['act']) else 0; cv2.imwrite(R+f"m/{d['id']}.jpg", p.cuadro(f)); print(d['id'], flush=True)
    elif m == 'video':
        i, n = int(sys.argv[2]), int(sys.argv[3]); os.makedirs(R+'v', exist_ok=True); import time
        for d in L[i::n]:
            o = R+f"v/{d['id']}.mp4"
            if os.path.exists(o): continue
            t = time.time(); p = saca(d, d['sem']); ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{AN}x{AL}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-threads', '1', '-f', 'mp4', o+'.tmp'], stdin=subprocess.PIPE)
            for f in range(d['n']): ff.stdin.write(p.cuadro(f).tobytes())
            ff.stdin.close(); assert ff.wait() == 0; os.rename(o+'.tmp', o); print('PLANO', d['id'], d['n'], round((time.time()-t)/d['n'], 2), 's/cuadro', flush=True)
    elif m == 'une':
        with open(R+'v/lista.txt', 'w') as g: [g.write(f"file '{R}v/{d['id']}.mp4'\n") for d in L]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', R+'v/lista.txt', '-i', R+'mezcla.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', sys.argv[2]], check=True)

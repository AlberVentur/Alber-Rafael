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
    elif m == 'video':   # video i n [caps]: monta cada plano en cuanto existan sus dibujos; varios procesos a la vez se reparten con un candado
        import time, glob; os.makedirs(R+'v', exist_ok=True); caps = sys.argv[4].split(',') if len(sys.argv) > 4 else None; PEN = [d for d in L if not caps or d['id'][:2] in caps]
        MAN = {}
        for q, c, e, _ in json.load(open(R+'manifiesto.json')): MAN.setdefault((q, c), set()).add(e)
        HE = set()
        def v3(f):
            if f in HE: return True
            if os.path.exists(f) and json.load(open(f)).get('v') == 3: HE.add(f); return True
            return False
        def listo(d):
            if '+' in d['lam'] and not os.path.exists(R+f"lam/{d['lam']}_5.jpg"): return False
            if any(o['n'] == 'fotofam' for o in d.get('obj', ())) and not os.path.exists(R+'obj/fotofam_ok'): return False
            for a in d['act']:
                for c in [a['c']]+[c for _, c in a.get('luego', ())]:
                    c = ':'.join(c.split(':')[:2])
                    if not all(v3(R+f"sp/{a['q']}/{c.replace(':', '_')}_{e}/datos.json") for e in MAN.get((a['q'], c), 'e')): return False
            return True
        while PEN:
            hubo = False
            for d in list(PEN):
                o = R+f"v/{d['id']}.mp4"
                if os.path.exists(o): PEN.remove(d); continue
                if not listo(d): continue
                try: os.close(os.open(o+'.lock', os.O_CREAT | os.O_EXCL))
                except FileExistsError: continue
                hubo = True; t = time.time(); p = saca(d, d['sem']); ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{AN}x{AL}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-threads', '1', '-f', 'mp4', o+'.tmp'], stdin=subprocess.PIPE)
                for f in range(d['n']): ff.stdin.write(p.cuadro(f).tobytes())
                ff.stdin.close(); assert ff.wait() == 0; os.rename(o+'.tmp', o); os.remove(o+'.lock'); PEN.remove(d); print('PLANO', d['id'], d['n'], round((time.time()-t)/d['n'], 2), 's/cuadro', flush=True)
            if not hubo: time.sleep(8)
        print('FIN', flush=True)
    elif m == 'une':
        caps = sys.argv[3].split(',') if len(sys.argv) > 3 else None; Q = [d for d in L if not caps or d['id'][:2] in caps]; t0 = Q[0]['f0']/FPS; du = sum(d['n'] for d in Q)/FPS
        with open(R+'v/lista.txt', 'w') as g: [g.write(f"file '{R}v/{d['id']}.mp4'\n") for d in Q]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', R+'v/lista.txt', '-ss', str(t0), '-t', str(du), '-i', R+'mezcla.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', sys.argv[2]], check=True)

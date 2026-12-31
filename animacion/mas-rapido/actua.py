"""Actuacion por muelles: cada personaje recibe una lista de intenciones (segundo, pose) y cada parte del cuerpo
persigue la suya a su ritmo. La cabeza sale antes, el tronco la sigue, las manos llegan tarde y se pasan un poco:
el movimiento queda encadenado, sin poses congeladas ni bucles."""
import math, random, os
import numpy as np
from mathutils import Vector, Matrix
RECTO = os.environ.get('ESTILO') == '2'   # brazos en reposo rectos: cuelgan del hombro, siga lo que siga el cuerpo
MU = dict(yaw=(1.75, .82), z=(2.6, .75), x=(2.2, .9), y=(2.2, .9), head=(3.1, .66), chest=(2.4, .62), spine=(2.1, .64), pelr=(2.0, .70), pel=(2.5, .58),
          hL=(2.35, .62), hR=(2.35, .62), mL=(3.4, .8), mR=(3.4, .8), eL=(2.2, .8), eR=(2.2, .8), fL=(3.4, .85), fR=(3.4, .85), k_=(6.5, 1.0), pasoL=(3.4, .85), pasoR=(3.4, .85), roll=(2.4, .7))
RET = dict(head=0, k_=0, yaw=.05, chest=.05, spine=.04, pelr=.03, pel=.02, hL=.07, hR=.05, mL=.13, mR=.10, eL=.07, eR=.05)   # retraso en segundos
CARAS = ('open', 'flat', 'susto', 'frown', 'angry', 'half', 'closed', 'slit', 'pena', 'lagr')
MIN = {'mL', 'mR'}
BOCA = []   # apertura de la boca por cuadro sacada de la voz (boca.json); sin ella la boca se mueve sola
def _mu(d, c): return d.get(c, d.get('k_') if c.startswith('k_') else None)
def fuera_cabeza(d, H):
    """las manos no atraviesan la cabeza: si la muneca o los dedos entran, se empujan hacia fuera."""
    a = math.radians(d['pelr'][0]+.8*d['spine'][0]+.6*d['chest'][0]); b = math.radians(d['pelr'][2]+.8*d['spine'][2]+.6*d['chest'][2]); c = np.array([d['pel'][0]+math.sin(b)*.6, d['pel'][1]-math.sin(a)*.6, d['pel'][2]+H+.13+math.cos(a)*math.cos(b)*.6])
    for S in ('hL', 'hR'):
        h = d[S]; z = h[6:9]/(np.linalg.norm(h[6:9])+1e-9)
        for _ in range(3):
            for u, r in ((.02, .335), (.09, .345), (.15, .315)):
                q = h[:3]+z*u-c; n = np.linalg.norm(q)
                if n < r: h[:3] += q/(n+1e-9)*(r-n)
def _giro(q): return Matrix.Rotation(math.radians(q[1]), 3, 'Z')@Matrix.Rotation(math.radians(q[0]), 3, 'X')@Matrix.Rotation(math.radians(q[2]), 3, 'Y')
def cuelga(p, d, vai, anda):
    """si la mano mira al suelo y esta baja, el brazo cae estirado desde el hombro; al andar se balancea al reves que la pierna."""
    B = p.ar.data.bones; a, b, c = [B[n].head_local for n in ('pelvis', 'spine', 'chest')]; ss = lambda x, u, v: (lambda k: k*k*(3-2*k))(min(1., max(0., (x-u)/(v-u)))); H = p.H
    if d['pel'][2] < -.22: return
    for S, s in (('L', 1), ('R', -1)):
        h = d['h'+S]; z = h[6:9]/(np.linalg.norm(h[6:9])+1e-9); w = ss(-z[2], .30, .80)*(1-ss(h[2], H+.08, H+.20))
        if w < .001: continue
        sh = p.arms[S][0]; q = a+Vector(d['pel'])+_giro(d['pelr'])@(b-a+_giro(d['spine'])@(c-b+_giro(d['chest'])@(Vector(sh)-c)))
        dy = vai[S]+(-1.15*d['f'+S][1] if anda else 0); u = Vector((s*.20, dy/.44-.03, -1)).normalized(); L = (p.arms[S][1]-sh).length+(p.arms[S][2]-p.arms[S][1]).length; g = q+u*L*.998
        h[:3] = h[:3]*(1-w)+np.array(g)*w; h[6:9] = z*(1-w)+np.array(u)*w; h[3:6] = h[3:6]*(1-w)+np.array((-.62, -.78*s, 0))*w; d['e'+S] = d['e'+S]*(1-w)
class Actor:
    def __init__(s, p, t0, t1, guion, sem=1, fps=30, vivo=1.0, parp=(), habla=(), prerrollo=.0, camino=None):
        """guion: [(t, dict(pose))]; t en segundos absolutos. Canales: x, y, yaw, los de Pers.key y las caras k_*.
        habla: [(ta, tb)] tramos en los que mueve la boca. camino: f(t) -> dict que manda sobre los muelles (carreras)."""
        H = p.H; rn = random.Random(sem); s.p = p; s.fps = fps
        L = lambda k: ((k*.235, -.03, H-.02), (-.55, -.85*k, 0), (k*.10, -.05, -1))
        base = dict(x=0., y=0., z=0., yaw=0., pel=(0, 0, 0), pelr=(0, 0, 0), spine=(0, 0, 0), chest=(0, 0, 0), head=(0, 0, 0), fL=(.03, 0, 0), fR=(-.03, 0, 0), hL=L(1), hR=L(-1),
                    mL=(0, .5, 0, 0), mR=(0, .5, 0, 0), eL=(0, 0, 0), eR=(0, 0, 0), pasoL=0., pasoR=0., **{'k_'+c: 0. for c in CARAS})
        pl = lambda v: np.array([w for q in v for w in q], float) if isinstance(v, tuple) and isinstance(v[0], tuple) else np.atleast_1d(np.array(v, float))
        G = {c: [(-1e9, pl(v))] for c, v in base.items()}
        for t, d in sorted(guion, key=lambda q: q[0]):
            for c, v in d.items():
                if c == 'cara': [G['k_'+q].append((t, np.array([float(v.get(q, 0))]))) for q in CARAS]
                else: G[c].append((t+(_mu(RET, c) or 0 if t > t0 else 0), pl(v)))
        X = {c: next(v for t, v in reversed(g) if t <= t0+1e-6).copy() for c, g in G.items()}; V = {c: np.zeros_like(v) for c, v in X.items()}
        n0 = round(t0*fps); n1 = round(t1*fps); sub = 6; dt = 1/fps/sub; s.C = {}; ph = [rn.uniform(0, 6.28) for _ in range(6)]; pr = 0.; tr = np.zeros(2); vt = np.zeros(2); ant = None; s.pos = {}
        for f in range(n0, n1+1):
            t = f/fps
            for k in range(sub if f > n0 else 0):
                u = t-1/fps+(k+1)*dt
                for c, g in G.items():
                    q = next(v for a, v in reversed(g) if a <= u); w, z = _mu(MU, c); w *= 2*math.pi; V[c] += (w*w*(q-X[c])-2*z*w*V[c])*dt; X[c] += V[c]*dt
            d = {c: v.copy() for c, v in X.items()}; cam = camino(t) if camino else {}
            for c, v in cam.items(): d[c] = pl(v)
            r = lambda i, fr: math.sin(2*math.pi*fr*t+ph[i])   # respira y cambia el peso
            if vivo:
                d['pel'] = d['pel']+np.array([.010*r(0, .31), 0, .005*r(1, .62)-.004])*vivo; d['chest'] = d['chest']+np.array([1.4*r(1, .62), 1.2*r(2, .27), .8*r(0, .31)])*vivo
                d['head'] = d['head']+np.array([1.3*r(3, .43), 2.2*r(4, .23), 1.5*r(5, .37)])*vivo; d['hL'][:3] += np.array([.006*r(2, .5), .006*r(3, .41), .010*r(1, .62)])*vivo; d['hR'][:3] += np.array([.006*r(4, .5), .006*r(5, .41), .010*r(1, .62)])*vivo
            if any(a <= t < b for a, b in habla):   # boca y cabeceo de quien habla
                if BOCA:
                    e = BOCA[f] if 0 <= f < len(BOCA) else 0.; d['k_open'] = np.array([e]); d.update({q: d[q]*(1-min(1., e*2.2)) for q in ('k_flat', 'k_frown', 'k_susto', 'k_pena')}); d['head'] = d['head']+np.array([-3.5*e, 0, 1.5*math.sin(t*7)*e]); d['chest'] = d['chest']+np.array([-1.5*e, 0, 0])
                else: d['k_open'] = np.array([max(0, .52+.48*math.sin(t*31+ph[0])*math.sin(t*13.7+ph[1]))]); d['head'] = d['head']+np.array([2.2*math.sin(t*15), 0, 1.6*math.sin(t*9)])
            for b in parp:
                if b <= t < b+.13: d['k_closed'] = np.array([1.]); d['k_half'] = np.array([0.]); d['k_slit'] = np.array([0.])
            # pasitos al girar: los pies se turnan
            giro = 0 if ant is None else (d['yaw'][0]-ant['yaw'][0])*fps; vx = 0 if ant is None else math.hypot(d['x'][0]-ant['x'][0], d['y'][0]-ant['y'][0])*fps
            if 'fL' not in cam:
                am = min(1, abs(giro)/110+(vx/.9 if not camino else 0)); pr += (2.2+min(1.6, vx*1.2)*(not camino))/fps*(am > .06)*2*math.pi
                for S, q in (('L', 0), ('R', math.pi)): d['f'+S] = d['f'+S]+np.array([0, 0, .075*am*max(0, math.sin(pr+q))])
                d['pel'] = d['pel']+np.array([0, 0, -.012*am+.012*am*abs(math.sin(pr))])
            # trenzas: pendulo empujado por el giro de la cabeza y por el cuerpo
            if ant is not None:
                y = math.radians(d['yaw'][0]); gc = (d['head'][1]+d['yaw'][0]-ant['head'][1]-ant['yaw'][0])*fps; mx, my = (d['x'][0]-ant['x'][0])*fps, (d['y'][0]-ant['y'][0])*fps; lx, ly = math.cos(y)*mx+math.sin(y)*my, -math.sin(y)*mx+math.cos(y)*my
                ob = np.clip(np.array([-lx*.35-(d['head'][2]-ant['head'][2])*fps*.004-d['head'][2]*.016, -ly*.35+(d['pel'][2]-ant['pel'][2])*fps*-.3]), -1.3, 1.3); tw = gc*.0032
                for _ in range(4): vt += (170*(ob-tr)-9*vt)/fps/4; tr += vt/fps/4
                d['tr'] = np.array([*np.clip(tr, -1.6, 1.6), max(-1.3, min(1.3, tw))])
            if RECTO: cuelga(p, d, {'L': .022*r(2, .45), 'R': .022*r(4, .41)}, 'fL' in cam)
            fuera_cabeza(d, H); ant = d; s.C[f] = d; s.pos[f] = (float(d['x'][0]), float(d['y'][0]), float(d['yaw'][0]))
        s.n0, s.n1 = n0, n1
    def fija(s):
        """escribe una clave por cuadro."""
        p = s.p
        for f, d in s.C.items():
            ar = p.ar; ar.location = (float(d['x'][0]), float(d['y'][0]), float(d['z'][0])); ar.rotation_euler = (0, 0, math.radians(float(d['yaw'][0]))); ar.keyframe_insert('location', frame=f); ar.keyframe_insert('rotation_euler', frame=f)
            k = {}
            for c, v in d.items():
                if c in ('x', 'y', 'z', 'yaw', 'tr', 'pasoL', 'pasoR'): continue
                if c in ('hL', 'hR'): k[c] = tuple(tuple(float(q) for q in v[i:i+3]) for i in (0, 3, 6))
                elif c.startswith('k_'): k[c] = min(1., max(0., float(v[0])))
                elif c in MIN: k[c] = tuple(min(1.3, max(-1., float(q))) for q in v)
                else: k[c] = tuple(float(q) for q in v)
            p.key(f, **k)
            for S in 'LR':
                b = p.ar.pose.bones['foot_ik.'+S]; b.rotation_euler = (float(d['paso'+S][0]) if 'paso'+S in d else 0, 0, 0); b.keyframe_insert('rotation_euler', frame=f)
            K = p.body.data.shape_keys.key_blocks
            if 'tr_x' in K:
                for n, v in zip(('tr_x', 'tr_y', 'tr_g'), d.get('tr', (0, 0, 0))): K[n].value = float(v); K[n].keyframe_insert('value', frame=f)
def trenzas_vivas(p):
    """claves de forma para que las trenzas se balanceen (x, y) o giren alrededor de la cabeza (g)."""
    me = p.body.data; z0 = p.H+.73-.12; gi = p.body.vertex_groups['head'].index; V = [v for v in me.vertices if v.co.z < z0 and abs(v.co.x) > .20 and any(g.group == gi and g.weight > .9 for g in v.groups)]
    for n in ('tr_x', 'tr_y', 'tr_g'):
        k = p.body.shape_key_add(name=n); k.slider_min, k.slider_max = -2, 2
        for v in V:
            u = min(1.2, (z0-v.co.z)/.38)**1.35; k.data[v.index].co = v.co+{'tr_x': Vector((.12*u, 0, .02*u)), 'tr_y': Vector((0, .13*u, .02*u)), 'tr_g': Vector((0, .13*u*(1 if v.co.x > 0 else -1), 0))}[n]
    return len(V)

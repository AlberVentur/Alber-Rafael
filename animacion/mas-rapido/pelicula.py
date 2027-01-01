"""Pelicula en 3D a partir de una lista de planos escrita en una linea por plano.
python pelicula.py historia bloque salida         construye carpeta/escena.blend del bloque     (historia = carpeta con planos_3d.py, y LARGO = carpeta con tiempos.json y voz/texto.json)
python pelicula.py historia lista                 ensena los bloques
Plano: (frase donde empieza, decorado, 'camara', [actores], {opciones}).
Actor: A(quien, x, y, 'momento gesto cara mira:quien; momento ...', va=[(t, x, y), ...], modo='camina|corre|atras|puntitas', oro=1)."""
import bpy, sys, os, json, re, math, random, zlib
HI = os.path.abspath(sys.argv[1]); LA_ = os.environ['LARGO']+'/'; sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), HI]
def A(q, x, y, h='', **k): return dict(q=q, x=x, y=y, h=h, **k)
from elenco import *
from elenco import E
nz = lambda s: re.sub(r'[^\wàâäéèêëîïôöùûüçœ]+', ' ', s.lower()).split()
from planos_3d import P, PERS, OBJS, CUARTOS
TJ = json.load(open(LA_+'tiempos.json')); TX = json.load(open(LA_+'voz/texto.json')); FPS = 30
def cortes():
    """[(cuadro inicial, parrafo, plano)] en orden, cuadros de toda la pelicula."""
    R = []
    for p in sorted(TX):
        t = TJ['p'][p]['w']; q0 = 0; nz_ = nz if len(nz(TX[p])) == len(t) else (lambda s: re.sub(r'[^\w]+', ' ', s.lower()).split()); w = nz_(TX[p])
        for k, pl in enumerate(P[p]):
            f = nz_(pl[0])
            if not f: a = TJ['p'][p]['ini'] if R else 0
            else:
                h = [q for q in range(q0, len(w)) if w[q:q+len(f)] == f]; assert h, (p, pl[0]); q0 = h[0]+1; a = t[h[0]]
            R.append((max(0, round((a-.10)*FPS)) if R else 0, p, pl))
    for a, b in zip(R, R[1:]): assert b[0]-a[0] >= 9, (a[1], a[2][0], b[2][0], b[0]-a[0])
    return R, round(TJ['total']*FPS)
def bloques():
    R, fin = cortes(); B = []
    for i, (f, p, pl) in enumerate(R):
        g = R[i+1][0] if i+1 < len(R) else fin
        if B and B[-1][0][3][1] == pl[1] and len(B[-1]) < 5 and g-B[-1][0][0] < 400: B[-1].append((f, g, p, pl))
        else: B.append([(f, g, p, pl)])
    return B
if __name__ == '__main__' and sys.argv[2] == 'lista':
    B = bloques(); n = sum(len(b) for b in B); print(len(B), 'bloques', n, 'planos', B[-1][-1][1], 'cuadros'); json.dump([dict(i=i, f0=b[0][0], f1=b[-1][1], set=b[0][3][1], n=len(b), pub=any(a['q'].startswith('*') for x in b for a in x[3][3]), fx=[[x[0], x[1], x[3][4].get('fx', [])] for x in b], p=b[0][2]) for i, b in enumerate(B)], open(LA_+'bloques.json', 'w')); sys.exit()
NB = int(sys.argv[2]); sal = os.path.abspath(sys.argv[3]); BL = bloques()[NB]; F0 = BL[0][0]; TI = dict(t=[(b[0]-F0)/FPS for b in BL]+[(BL[-1][1]-F0)/FPS]); SETN = BL[0][3][1]
import base
def MONTA(SET, EXTRA):
    if SETN == 'feria': DE.decorado(SET, SET)
    elif SETN in CUARTOS: CUARTOS[SETN](SET, LA)
    else: getattr(LA, 's_'+SETN)(SET)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'teatro.py')).read()); E.update(PERS); import objetos as OB
import actua; actua.BOCA = json.load(open(LA_+'boca.json'))['boca'][F0:] if os.path.exists(LA_+'boca.json') else []; rn = random.Random(NB); hs = lambda *a: random.Random(zlib.crc32(repr(a).encode()))
# ------------------------------------------------------------ gestos: nombre -> f(H, rn) = pose, o lista [(dt, pose)]
def d_(**k): return k
def manos(L=None, R=None, mL=None, mR=None, **k):
    if L: k['hL'] = L
    if R: k['hR'] = R
    if mL is not None: k['mL'] = mL
    if mR is not None: k['mR'] = mR
    return k
AB, SU, CU = (0, -.1, .25, 0), (0, .5, 0, 0), (.6, 0, 0, 0)
def habla(H, r):
    G = []; t = 0; s = r.choice((1, -1))
    for i in range(9):
        a, b = ((s*.33, -.27, H+.40+.10*r.random()), (.6*s, -.5, .5), (s*.35, -.35, 1)), ((-s*.24, -.25, H+.22), (1, 0, 0), (-s*.4, -.5, .8)); G.append((t, manos(**({'L': a, 'R': b} if s > 0 else {'R': a, 'L': b}), mL=AB, mR=AB, chest=(2, 7*s, 0), spine=(3 if i % 2 else -2, 0, 2*s)))); t += r.uniform(.34, .62); s = -s
    return G
def saluda(H, r): return [(.17*i, manos(R=((-.36-.05*(i % 2), -.12, H+.66), (1, 0, 0), (-.35 if i % 2 else .25, 0, 1)), mR=AB, chest=(0, -4, -3))) for i in range(12)]
def rie(H, r): return [(.13*i, dict(spine=(9 if i % 2 else 0, 0, 0), chest=(4*(i % 2), 0, 0), pel=(0, 0, -.045*(i % 2)), hL=((.08, -.21, H+.13), (.3, .9, 0), (-1, 0, .1)), mL=(0, .5, 0, 0))) for i in range(14)]
def baila(H, r):
    G = []
    for i in range(12): s = 1 if i % 2 else -1; G.append((.23*i, manos(((.36, -.14, H+(.66 if s > 0 else .16)), (-1, .1, .2), (.3, -.1, 1)), ((-.36, -.14, H+(.16 if s > 0 else .66)), (1, .1, .2), (-.3, -.1, 1)), AB, AB, pel=(.07*s, 0, -.05), pelr=(0, 0, -8*s), spine=(0, 0, 8*s), chest=(0, 13*s, 4*s), fL=(.08, 0, 0 if s > 0 else .07), fR=(-.08, 0, .07 if s > 0 else 0))))
    return G
def salta_(H, r):
    G = []
    for i in range(6): t = .62*i; G += [(t, dict(pel=(0, 0, -.16), pelr=(14, 0, 0), spine=(12, 0, 0), fL=(.05, 0, 0), fR=(-.05, 0, 0), pasoL=0, pasoR=0)), (t+.17, dict(pel=(0, 0, .15), pelr=(-3, 0, 0), spine=(-7, 0, 0), fL=(.06, .05, .17), fR=(-.06, .08, .14), pasoL=.5, pasoR=.5)), (t+.42, dict(pel=(0, 0, -.05), fL=(.05, 0, 0), fR=(-.05, 0, 0), pasoL=0, pasoR=0))]
    return G
def tipi(H, r): return [(.11*i, dict(fL=(.03, 0, .065*(i % 2)), fR=(-.03, 0, .065*((i+1) % 2)), pasoL=.25*(i % 2), pasoR=.25*((i+1) % 2), pel=(.012*(-1)**i, 0, -.02))) for i in range(40)]
def intenta(H, r):   # quiere levantarse y vuelve a caer sentado
    S = SENT(H); return [(0, S), (.35, dict(pel=(0, -.07, .27-H), spine=(28, 0, 0), head=(-10, 0, 0))), (.80, dict(pel=S['pel'], spine=(4, 0, 0), head=(10, 0, -8))), (1.6, dict(pel=(0, -.07, .25-H), spine=(26, 0, 0))), (2.0, dict(pel=S['pel'], spine=(8, 0, 0)))]
def tiembla(H, r): return [(.07*i, dict(pel=(.018*(-1)**i, 0, -.05), head=(4, 3*(-1)**i, 0))) for i in range(30)]
def aplaude(H, r): return [(.15*i, manos(((.05+.13*(i % 2), -.32, H+.36), (0, .2, 1), (-.25, -1, .5)), ((-.05-.13*(i % 2), -.32, H+.36), (0, -.2, 1), (.25, -1, .5)), (0, 0, 0, 0), (0, 0, 0, 0), pel=(0, 0, -.02*(i % 2)))) for i in range(24)]
def busca(H, r): return [(.45*i, manos(((.20+.16*(i % 2), -.30, H-.10), (0, .3, 1), (.2, -.5, -1)), ((-.20-.16*((i+1) % 2), -.30, H-.10), (0, -.3, 1), (-.2, -.5, -1)), AB, AB, spine=(26, 14*(-1)**i, 0), pelr=(16, 0, 0), pel=(0, .06, -.10))) for i in range(8)]
def tira(H, r): return [(.32*i, manos(((.08, -.42+.10*(i % 2), H+.18), (0, 1, 0), (0, -1, .1)), ((-.08, -.42+.10*(i % 2), H+.18), (0, -1, 0), (0, -1, .1)), PU, PU, pel=(0, .10+.06*(i % 2), -.12), pelr=(-10, 0, 0), spine=(-12-6*(i % 2), 0, 0), fL=(.06, -.16, 0), fR=(-.06, -.05, 0))) for i in range(10)]
GES = dict(
 cae=lambda H, r: manos(FL(1, H), FL(-1, H), SU, SU), jarras=lambda H, r: manos(JA(1, H), JA(-1, H), PU, PU, eL=(.3, 0, 0), eR=(-.3, 0, 0)), oferta=lambda H, r: manos(OF(1, H, .10, .12), OF(-1, H, .10, .12), AB, AB), arriba=lambda H, r: manos(AR(1, H, .05), AR(-1, H, .05), AB, AB, spine=(-5, 0, 0)),
 victoria=lambda H, r: manos(AR(1, H, .06, .1), AR(-1, H, .06, .1), PU, PU, spine=(-6, 0, 0), chest=(-4, 0, 0)), mejillas=lambda H, r: manos(CA(1, H), CA(-1, H), (0, 0, 0, 0), (0, 0, 0, 0)), cruza=lambda H, r: manos(((-.07, -.17, H+.21), (.3, .9, 0), (-1, 0, .2)), ((.07, -.20, H+.17), (.3, -.9, 0), (1, 0, .2)), (0, .45, 0, 0), (0, .45, 0, 0), spine=(-3, 0, 0)),
 senala=lambda H, r: manos(L=JA(1, H), R=((-.26, -.48, H+.40), (0, 0, 1), (-.10, -1, .12)), mL=PU, mR=IN, chest=(3, 9, 0)), senalad=lambda H, r: manos(L=((.46, -.24, H+.42), (0, 0, 1), (1, -.45, .1)), R=JA(-1, H), mR=PU, mL=IN), senalai=lambda H, r: manos(R=((-.46, -.24, H+.42), (0, 0, 1), (-1, -.45, .1)), L=JA(1, H), mL=PU, mR=IN), dedo=lambda H, r: manos(R=((-.27, -.20, H+.50), (1, 0, 0), (0, -.1, 1)), L=JA(1, H), mL=PU, mR=IN),
 piensa=lambda H, r: manos(((.03, -.21, H+.17), (.3, .9, 0), (-1, 0, .1)), ((-.07, -.33, H+.36), (.3, -1, 0), (.1, .3, 1)), (0, .45, 0, 0), (.6, 0, 0, 0)), rasca=lambda H, r: [(.16*i, manos(R=((-.30, .02, H+.80+.03*(i % 2)), (1, 0, .3), (.7, 0, .8)), L=JA(1, H), mL=PU, mR=(0, .4, .2, 0))) for i in range(9)], boca=lambda H, r: manos(((.09, -.36, H+.40), (-.4, 1, 0), (-.2, .3, 1)), ((-.09, -.36, H+.40), (-.4, -1, 0), (.2, .3, 1)), (0, .2, 0, 0), (0, .2, 0, 0)),
 telefono=lambda H, r: manos(R=((-.12, -.40, H+.30), (.3, -.6, .7), (-.1, -.5, .9)), mR=(.55, 0, 0, 0), spine=(5, 0, 0), chest=(5, 0, 0), head=(16, -6, 0)), mano=lambda H, r: manos(R=((-.17, -.36, H+.38), (.2, -.5, .8), (-.1, -.7, .8)), mR=(.45, 0, 0, 0)), manoi=lambda H, r: manos(L=((.17, -.36, H+.38), (.2, .5, .8), (.1, -.7, .8)), mL=(.45, 0, 0, 0)), alto=lambda H, r: manos(R=((-.22, -.34, H+.62), (1, -.2, 0), (0, -.1, 1)), mR=CU), da=lambda H, r: manos(R=((-.12, -.50, H+.34), (.2, -.2, 1), (0, -1, .15)), mR=(.3, 0, 0, 0), spine=(6, 0, 0)), dos=lambda H, r: manos(((.13, -.35, H+.30), (.1, .2, 1), (-.25, -1, .2)), ((-.13, -.35, H+.30), (.1, -.2, 1), (.25, -1, .2)), (.2, 0, 0, 0), (.2, 0, 0, 0)),
 carga=lambda H, r: manos(((.12, -.28, H+.16), (.3, .5, 1), (-.6, -1, 0)), ((-.12, -.28, H+.16), (.3, -.5, 1), (.6, -1, 0)), (.4, 0, 0, 0), (.4, 0, 0, 0), spine=(-9, 0, 0), pelr=(-4, 0, 0), pel=(0, .03, -.06)), empuja=lambda H, r: manos(((.14, -.42, H+.36), (0, -.2, -1), (.05, -1, .3)), ((-.14, -.42, H+.36), (0, .2, -1), (-.05, -1, .3)), AB, AB, spine=(14, 0, 0), pelr=(8, 0, 0)), abraza=lambda H, r: manos(((.26, -.40, H+.34), (-.8, .2, 0), (-.7, -.8, .1)), ((-.26, -.40, H+.30), (.8, .2, 0), (.7, -.8, .1)), (0, .2, 0, 0), (0, .2, 0, 0), spine=(9, 0, 0)),
 apoya=lambda H, r: manos(((.24, .02, .12), (0, -1, .1), (.35, -.9, -.1)), ((-.24, .02, .12), (0, 1, .1), (-.35, -.9, -.1)), (0, 0, 0, 0), (0, 0, 0, 0)), gafa=lambda H, r: manos(R=((-.10, -.44, H+.60), (.2, -1, 0), (0, .1, 1)), mR=CU, spine=(10, 0, 0)), equilibrio=lambda H, r: manos(((.44, -.04, H+.40), (-.2, 1, .2), (1, -.2, .3)), ((-.42, .04, H+.34), (-.2, -1, .2), (-1, -.1, .3)), AB, AB), rodillas=lambda H, r: manos(((.13, -.24, H-.06), (0, .4, 1), (-.1, -.7, -.8)), ((-.13, -.24, H-.06), (0, -.4, 1), (.1, -.7, -.8)), (0, .3, 0, 0), (0, .3, 0, 0), spine=(26, 0, 0), pelr=(14, 0, 0), pel=(0, .08, -.10), head=(-18, 0, 0)),
 recto=lambda H, r: dict(pel=(0, 0, 0), pelr=(0, 0, 0), spine=(0, 0, 0), chest=(0, 0, 0), fL=(.03, 0, 0), fR=(-.03, 0, 0), pasoL=0, pasoR=0), inclina=lambda H, r: dict(spine=(15, 0, 0), chest=(6, 0, 0), pelr=(6, 0, 0), pel=(0, .04, -.03)), atras=lambda H, r: dict(spine=(-11, 0, 0), chest=(-6, 0, 0), pelr=(-5, 0, 0), pel=(0, .05, -.02), fR=(-.04, .16, 0)), agacha=lambda H, r: dict(pel=(0, .08, -.20), pelr=(22, 0, 0), spine=(18, 0, 0), chest=(6, 0, 0), fL=(.06, -.06, 0), fR=(-.06, .06, 0)),
 cansado=lambda H, r: dict(pel=(0, .02, -.06), pelr=(8, 0, 0), spine=(17, 0, 3), chest=(9, 0, 0), head=(12, 0, 6), **manos(((.20, -.20, H-.06), (-.55, -.85, 0), (0, -.1, -1)), ((-.20, -.20, H-.06), (-.55, .85, 0), (0, -.1, -1)), SU, SU)), encoge=lambda H, r: dict(pel=(0, 0, -.05), spine=(8, 0, 0), chest=(8, 0, 0), head=(8, 0, 9)), sienta=lambda H, r: SENT(H), intenta=intenta, pie=lambda H, r: dict(pel=(.05, .02, -.04), pelr=(-6, 0, -4), fR=(-.03, -.30, .22), pasoR=-.45, spine=(7, 0, 0), head=(20, -8, 0)), pisa=lambda H, r: dict(pel=(0, -.13, -.01), fR=(-.03, -.32, 0), pasoR=0, head=(22, -8, 0), spine=(8, 0, 0)),
 tumbado=lambda H, r: dict(pel=(0, 0, .17-H), pelr=(-80, 0, 0), spine=(-4, 0, 0), chest=(0, 0, 0), fL=(.06, -H*.92, .06), fR=(-.06, -H*.90, .06), pasoL=-1.3, pasoR=-1.3, head=(-70, 0, 0), **manos(((.24, .02, .22), (0, 1, .4), (0, -1, 0)), ((-.24, .02, .22), (0, -1, .4), (0, -1, 0)), SU, SU)),
 habla=habla, saluda=saluda, rie=rie, baila=baila, salta=salta_, tipi=tipi, tiembla=tiembla, aplaude=aplaude, busca=busca, tira=tira)
if E2:   # brazos largos: o caen rectos o hacen un gesto amplio, nunca encogidos contra el cuerpo
    def saluda(H, r): return [(.17*i, manos(R=((-.36-.07*(i % 2), -.10, H+.74-.03*(i % 2)), (1, 0, 0), (-.42 if i % 2 else .10, 0, 1)), L=FL(1, H), mL=SU, mR=AB, chest=(0, -4, -3))) for i in range(12)]
    def rie(H, r): return [(.13*i, dict(spine=(8 if i % 2 else -2, 0, 0), chest=(4*(i % 2), 0, 0), pel=(0, 0, -.035*(i % 2)), head=(-8+7*(i % 2), 0, 3), hL=FL(1, H), hR=FL(-1, H))) for i in range(14)]
    GES.update(dedo=lambda H, r: manos(R=((-.33, -.20, H+.56), (1, 0, 0), (-.05, -.1, 1)), L=FL(1, H), mL=SU, mR=IN), rasca=lambda H, r: [(.16*i, manos(R=((-.33, .02, H+.84+.03*(i % 2)), (1, 0, .3), (.7, 0, .8)), L=FL(1, H), mL=SU, mR=(0, .4, .2, 0))) for i in range(9)])
    GES.update(saluda=saluda, rie=rie, senala=lambda H, r: manos(L=FL(1, H), R=((-.28, -.44, H+.36), (0, 0, -1), (-.30, -.85, .45)), mL=SU, mR=IN, chest=(3, 9, 0)), senalad=lambda H, r: manos(L=((.55, -.20, H+.38), (0, 0, 1), (1, -.45, .1)), R=FL(-1, H), mR=SU, mL=IN), senalai=lambda H, r: manos(R=((-.55, -.20, H+.38), (0, 0, 1), (-1, -.45, .1)), L=FL(1, H), mL=SU, mR=IN),
        muestra=lambda H, r: manos(L=((.45, -.20, H+.42), (.2, .5, .8), (.05, -.3, 1)), R=FL(-1, H), mR=SU, mL=(.45, 0, 0, 0)),
        mano=lambda H, r: manos(R=((-.33, -.38, H+.30), (.2, -.5, .8), (-.15, -.8, .7)), L=FL(1, H), mL=SU, mR=(.45, 0, 0, 0)), arriba=lambda H, r: [(.16*i, manos(((.41, -.08, H+.75-.03*(i % 2)), (-1, .1, 0), (.42-.20*(i % 2), 0, 1)), ((-.41, -.08, H+.72+.03*(i % 2)), (1, .1, 0), (-.22-.20*(i % 2), 0, 1)), AB, AB, spine=(-3, 0, 0))) for i in range(12)])
CARA = dict(normal={}, sonrie={}, feliz=dict(open=1), risa=dict(open=1, closed=1), susto=dict(susto=1), triste=dict(frown=1), enojo=dict(angry=1, frown=.6), serio=dict(flat=1), sueno=dict(half=1, flat=.6), duerme=dict(closed=1, open=.25), pillo=dict(half=.6), grita=dict(open=1, angry=1), llora=dict(closed=1, frown=1), duda=dict(flat=.8, half=.3))
CARA['habla'] = None; CARA.update(getattr(sys.modules.get('cosas'), 'CARAS_', {}))
def sentado(d, H, k):   # el mismo gesto, hecho desde el suelo: las manos bajan con el cuerpo y las piernas no se tocan
    d = {q: v for q, v in d.items() if q not in ('pel', 'pelr', 'fL', 'fR', 'pasoL', 'pasoR')}
    if k != 'apoya':
        for S in ('hL', 'hR'):
            if S in d: p, y, z = d[S]; d[S] = ((p[0], p[1]-.02, max(.10, p[2]-(H-.135))), y, z)
    return d
# ------------------------------------------------------------ caminar: la fase sigue la distancia, los pies no patinan
MOD = dict(camina=(.17, .09, 2, .15, 6.), corre=(.25, .19, 15, .25, 8.), atras=(.13, .08, -4, .12, 5.), puntitas=(.06, .05, 0, .04, 3.), lento=(.13, .06, 12, .05, 5.), arrastra=(.10, .03, 16, .03, 4.))   # amplitud del pie, altura, inclinacion, brazo, giro
def anda(va, modo, x0, y0, libre, fase=0.):
    amp, al, le, br, gi = MOD[modo]; V = [(0., x0, y0)] if va[0][0] > 0 else []; V += [tuple(map(float, q)) for q in va]; N = 1200; ts = [V[-1][0]*i/N for i in range(N+1)]; tt = [q[0] for q in V]; X_ = np.interp(ts, tt, [q[1] for q in V]); Y_ = np.interp(ts, tt, [q[2] for q in V]); n = max(3, int(.16/max(1e-6, ts[1]-ts[0]))) | 1; ke = np.hanning(n+2)[1:-1]; ke /= ke.sum(); X_, Y_ = [np.convolve(np.pad(q, n//2, 'edge'), ke, 'valid') for q in (X_, Y_)]
    D = np.concatenate([[0], np.cumsum(np.hypot(np.diff(X_), np.diff(Y_)))]); dx = np.gradient(X_); dy = np.gradient(Y_); v_ = np.hypot(dx, dy)/(ts[1]-ts[0]); an = np.unwrap(np.arctan2(dx, -dy)); 
    for i in range(1, N+1):
        if v_[i] < .05: an[i] = an[i-1]
    if v_[0] < .05: k = next((i for i in range(N+1) if v_[i] >= .05), 0); an[:k] = an[k]
    sg = -1 if modo == 'atras' else 1; zan = 4*amp*(1.35 if modo == 'corre' else 1)
    def fn(t):
        if t >= ts[-1] and v_[-3] < .3 or t < 0: q = None
        g = lambda a: float(np.interp(t, ts, a)); v = g(v_); w = min(1, v/.35); s_ = g(D); d = dict(x=g(X_), y=g(Y_))
        if modo == 'corre': ph = 2*pi*max(s_/zan, 0)+fase
        else: ph = 2*pi*s_/zan+fase
        if w < .02: return d
        d['yaw'] = math.degrees(g(an))+(180 if sg < 0 else 0)
        for S, s in (('L', 1), ('R', -1)):
            a = ph+(0 if s > 0 else pi); y_ = sg*amp*math.cos(a); up = max(0, math.sin(a)); d['f'+S] = (-s*.02*w, y_*w, al*up*w); d['paso'+S] = w*(.8*up*max(0, .3+y_/amp) if modo == 'corre' else sg*.45*(up*math.cos(a)))
            if not libre: k = -sg*math.cos(a)*w; d['h'+S] = ((s*(.235-.04*max(0, -k)), -.14+br*k, H_+(.19 if modo == 'corre' else -.02)+(.13 if modo == 'corre' else .03)*abs(k)), (s*.9, .25, .2) if modo == 'corre' else (-.55, -.85*s, 0), (0, -.6, .8) if modo == 'corre' else (s*.1, -.05+.8*br*k*2, -1)); d['m'+S] = PU if modo == 'corre' else SU
        d['pel'] = (0, 0, (-.03+.045*abs(math.sin(ph)))*w); d['pelr'] = (le*.5*w, -gi*math.cos(ph)*w*sg, 0); d['spine'] = (le*.5*w, 0, 2*math.sin(ph)*w); d['chest'] = (0, gi*1.8*math.cos(ph)*w*sg, 0); return d
    fn.pasos = [(float(np.interp((j+.5+fase*0)*zan/2, D, ts)), j % 2) for j in range(int(D[-1]/(zan/2)))]; return fn
H_ = .5
# ------------------------------------------------------------ actores de cada plano
QUE = {}; POS = {}; MIO = []
def persona(q):
    if q not in QUE: ext = q.startswith('*'); n = q.lstrip('*').split('#')[0]; QUE[q] = manos_nuevas(personaje(q.replace('*', 'P '), esp(n), EXTRA if ext else ACT, GB if ext else G, 1)); QUE[q].name == 'lina' or n != 'lina' or trenzas_vivas(QUE[q]); QUE[q].ar.scale = (1.,)*3
    return QUE[q]
AZ = {}   # azimut medio de la camara de cada plano
for i, (f, g, p, pl) in enumerate(BL):
    c = pl[2].split(); o = dict(q.split('=') for q in c if '=' in q); AZ[i] = float(o.get('a', hs(p, pl[0]).choice((-16, -9, 9, 16))))
def rel(a): return (a+180) % 360-180
def pose_en(i, q, t):
    a = POS.get((i, q))
    if not a: return None
    va = a.get('va') or a.get('desliza')
    if va: V = ([(0, a['x'], a['y'])] if va[0][0] > 0 else [])+list(va); return np.interp(t, [v[0] for v in V], [v[1] for v in V]), np.interp(t, [v[0] for v in V], [v[2] for v in V])
    return a['x'], a['y']
for i, (f, g, p, pl) in enumerate(BL):
    for a in pl[3]: POS[i, a['q']] = a
for i, (f, g, p, pl) in enumerate(BL):
    w = W_(i)
    for a in pl[3]:
        P_ = persona(a['q']); Hp = H_ = P_.H; r = hs(p, pl[0], a['q']); G_ = []; yaw0 = None; hab = []; ult = {}; toc = False; sen = False; cur_y = AZ[i]
        for m in [q.strip() for q in (a['h'] or '0 cae').split(';') if q.strip()]:
            tk = m.split(); t = float(tk[0][:-1])/100*w if tk[0].endswith('%') else float(tk[0]) if re.match(r'^[\d.]+%?$', tk[0]) else 0.; tk = tk[1:] if re.match(r'^[\d.]+%?$', tk[0]) else tk; K = {}; seq = []; mira = None; lad = 0
            for k in tk:
                if k.startswith('mira:'): mira = k[5:]
                elif k.startswith('yaw:'): K['yaw'] = float(k[4:])
                elif k.startswith('z:'): K['z'] = float(k[2:])
                elif k in CARA: K['cara'] = CARA[k] if k != 'habla' else {}; k == 'habla' and hab.append((t, None)); k != 'habla' and hab and hab[-1][1] is None and hab.__setitem__(-1, (hab[-1][0], t))
                elif k == 'dice': hab.append((t, None))
                elif k == 'calla': hab[-1] = (hab[-1][0], t)
                elif k in GES:
                    v = GES[k](Hp, r); toc |= k not in ('recto', 'inclina', 'atras', 'cansado', 'encoge')
                    if k in ('sienta', 'intenta'): sen = True
                    elif k in ('recto', 'agacha', 'salta', 'pie', 'pisa', 'baila', 'tumbado'): sen = False
                    elif sen: v = [(u, sentado(z, Hp, k)) for u, z in v] if isinstance(v, list) else sentado(v, Hp, k)
                    if isinstance(v, list): seq += [(t+u*r.uniform(.96, 1.04), z) for u, z in v]
                    else: K.update(v)
                else: raise KeyError(k)
            if mira or t == 0 and 'yaw' not in K:
                mira = mira or 'cam'; x, y = pose_en(i, a['q'], t+.2)
                if mira == 'cam': b = AZ[i]
                elif mira in ('suelo', 'cielo'): b = K.get('yaw', cur_y)
                elif mira in ('izq', 'der'): b = AZ[i]+(-62 if mira == 'izq' else 62)
                elif mira == 'espalda': b = AZ[i]+180
                else: q = next((z for z in (mira, '*'+mira) if (i, z) in POS), None); b = mirar_a((x, y), pose_en(i, q, t+.2)) if q else AZ[i]+50
                if 'yaw' not in K: K['yaw'] = b if mira in ('cam', 'espalda') else cur_y+rel(b-cur_y) if mira in ('suelo', 'cielo') else AZ[i]+rel(b-AZ[i])*.55
                h0 = K.get('head', (0, 0, 0)); dy = max(-52, min(52, rel(b-K['yaw']))); K['head'] = (h0[0]+dict(suelo=22, cielo=-22).get(mira, 0)+r.uniform(-3, 2), dy, h0[2]+r.uniform(-7, 7)); cur_y = K['yaw']
            G_.append((t, K)); G_ += seq
        K0 = {}
        for t, k in sorted(G_, key=lambda q: q[0]):
            if t <= 0: K0.update(k)
        G_ = [q for q in G_ if q[0] > 0]; K0.setdefault('hL', FL(1, Hp)); K0.setdefault('hR', FL(-1, Hp)); K0.setdefault('cara', {}); K0.update(x=a['x'], y=a['y']); hab = [(u, w if v is None else v) for u, v in hab]
        cam_ = anda(a['va'], a.get('modo', 'camina'), a['x'], a['y'], a.get('manos', toc), a['fase'] if 'fase' in a else r.uniform(0, 6)) if a.get('va') else (lambda t, d=a['desliza']: dict(x=float(np.interp(t, [q[0] for q in d], [q[1] for q in d])), y=d[0][2])) if a.get('desliza') else None; parp = [r.uniform(.2, 1.5)+2.3*j for j in range(3)]; parp = a.get('parp', parp)
        def camino(t, c=cam_, t0=T[i], h=Hp): globals().__setitem__('H_', h); return c(t-t0)
        ac = acto(i, P_, [(0, K0)]+G_, sem=r.randint(1, 999), parp=parp, habla=hab, vivo=a.get('vivo', 1.), **(dict(camino=camino) if cam_ else {})); a['actor'] = ac; a['pasos'] = getattr(cam_, 'pasos', [])
PR = {}
for i, (f, g, p, pl) in enumerate(BL):
    for a in pl[3]: PR.setdefault(QUE[a['q']], []).append(i)
ubica(PR)
# ------------------------------------------------------------ objetos
def mano_en(a, S, f, sube=.10):
    ac = a['actor']; d = ac.C[min(max(f, ac.n0), ac.n1)]; y = math.radians(float(d['yaw'][0])); z = Vector(d['h'+S][6:9]).normalized(); v = Vector(d['h'+S][:3])+z*sube+Vector(d['h'+S][3:6]).normalized().cross(z)*-.05; return Vector((float(d['x'][0])+v.x*math.cos(y)-v.y*math.sin(y), float(d['y'][0])+v.x*math.sin(y)+v.y*math.cos(y), v.z+float(d['z'][0])))
def cosa(n, tam):
    """crea el objeto n (de objetos.py, de la historia o un texto 'txt:...') con ancho/alto tam y devuelve un vacio que lo mueve."""
    e = bpy.data.objects.new('Cosa '+n, None); ACT.objects.link(e); antes = set(bpy.data.objects); b = MB(); fn = OBJS.get(n) or getattr(OB, n, None)
    if n.startswith('txt:'):
        q, col = (n[4:].split('|')+['#FFD23C'])[:2]
        for dz, of, ex, c in ((0, .030, .030, col), (.03, .075, .012, OUT)): o = LA.texto(ACT, q, (0, dz, 0), 1.0, c, ex=ex); o.data.offset = of; o.data.font = letra()
    else:
        fn(b, ACT); 
        if b.v: o = b.obj('Cosa', ACT)
        if b.v and not n.startswith('sombra_'): m = o.modifiers.new('Contorno', 'NODES'); m.node_group = GO
    N_ = [o for o in bpy.data.objects if o not in antes]; tr = getattr(sys.modules.get('cosas'), 'SIGN', {}); [setattr(o.data, 'body', tr[o.data.body]) for o in N_ if o.type == 'FONT' and o.data.body in tr]; bpy.context.view_layer.update(); V = [o.matrix_world@Vector(c) for o in N_ for c in o.bound_box]; lo = Vector([min(v[k] for v in V) for k in range(3)]); hi = Vector([max(v[k] for v in V) for k in range(3)]); s = tam/max(hi.x-lo.x, (hi.z-lo.z)); ce = (lo+hi)/2
    for o in N_: M_ = o.matrix_world.copy(); o.parent = e; o.matrix_parent_inverse = Matrix.Identity(4); o.matrix_basis = Matrix.Scale(s, 4)@Matrix.Translation(-ce)@M_
    return e, N_
GO = G.copy(); GO.name = 'Contorno objetos'; GRUPOS.append((GO, PXA)); [GO.links.remove(l_) for l_ in list(GO.links) if l_.from_node.type == 'SET_MATERIAL' and any(k in (l_.from_node.inputs['Material'].default_value.name.lower()) for k in ('sombra', 'suelo'))]
_f = []
def letra():
    if not _f: import glob; c = [q for k in ('Poppins-Bold', 'Nunito-Black', 'DejaVuSans-Bold', 'LiberationSans-Bold') for q in glob.glob('/usr/share/fonts/**/'+k+'.ttf', recursive=True)]; _f.append(bpy.data.fonts.load(c[0]) if c else bpy.data.fonts[0])
    return _f[0]
def muelle(u): return 1-math.exp(-7*u)*math.cos(15*u) if u > 0 else .001
OBJ_CAM = []
for i, (f, g, p, pl) in enumerate(BL):
    for q in pl[4].get('obj', []):
        if q.get('n2'):   # dos formas del mismo objeto (boca cerrada y abierta) que se turnan con la voz
            q2 = dict(q, n=q['n2']); q2.pop('n2'); q1 = dict(q); q1.pop('n2'); fb = {}; b_ = 0
            for f_ in range(INI[i], INI[i+1]): v_ = (abs(math.sin((f_-INI[i])/30*9))*.9 if q.get('mastica') else actua.BOCA[f_] if f_ < len(actua.BOCA) else 0); b_ = v_ > (.16 if b_ else .30); fb[f_] = b_
            for z_, val in ((q1, 0), (q2, 1)):
                e, N_ = cosa(z_['n'], q['tam']); e.location = q['w']; [kv(o, 0, False) or [kv(o, f_, fb[f_] == val) for f_ in fb if f_ == INI[i] or fb[f_] != fb[f_-1]] or kv(o, INI[i+1], False) for o in N_]
            continue
        e, N_ = cosa(q['n'], q.get('tam', .3)); q.get('capa') == 'c' and [(ACT.objects.unlink(o), EXTRA.objects.link(o)) for o in [e]+N_ if o.name in ACT.objects]; ta = T[i]+q.get('t0', 0); tb = min(T[i+1], T[i]+q['t1'] if 't1' in q else 1e9); [kv(o, 0, False) or ta < tb-.02 and (kv(o, round(ta*FPS), True) or kv(o, round(tb*FPS), False)) for o in N_]; az = math.radians(AZ[i])
        if 'cam' in q: OBJ_CAM.append((e, q, i, ta, tb)); continue
        for f_ in range(round(ta*FPS), round(tb*FPS)+1):
            u = f_/FPS-ta
            if 'lomo' in q:   # colgado a la espalda del actor
                ac = POS[i, q['lomo']]['actor']; d = ac.C[min(max(f_, ac.n0), ac.n1)]; y = math.radians(float(d['yaw'][0])); b_ = q.get('atras', .4); e.location = (float(d['x'][0])-b_*math.sin(y), float(d['y'][0])+b_*math.cos(y), float(d['z'][0])+float(d['pel'][2])+q.get('alto', .8)); e.rotation_euler = (0, math.radians(q.get('osc', 0)*math.sin(u*6.6)), y+pi)
            elif 'en' in q: a = POS[i, q['en']]; e.location = mano_en(a, q.get('S', 'R'), f_, q.get('sube', .13))+Vector(q.get('d', (0, 0, 0))); e.rotation_euler = (0, math.radians(q.get('rot', 0)+q.get('osc', 0)*math.sin(u*9)), az)
            else:
                V = q.get('va') or [(0, *q['w'])]; e.location = [float(np.interp(u, [v[0] for v in V], [v[k] for v in V])) for k in (1, 2, 3)]
                if q.get('bota'): e.location.z += abs(math.sin(u*9))*q['bota']*math.exp(-2.5*u)
                e.rotation_euler = (0, math.radians(q.get('rot', 0)+q.get('osc', 0)*math.sin(u*9)+q.get('gira', 0)*u), math.radians(q.get('yaw', 0)) if 'yaw' in q else az)
            s = muelle(u*1.6) if q.get('pop', 1) else 1; e.scale = (s,)*3; [e.keyframe_insert(k, frame=f_) for k in ('location', 'rotation_euler', 'scale')]
    # monedas: una por paso, lluvia o montones
    for t, x, y, s_, n_ in pl[4].get('polvo', []):
        for k_ in range(6): polvo(round((T[i]+t)*FPS), (x+.35*s_*math.cos(k_*1.047), y+.25*s_*math.sin(k_*1.047)), (1.1*s_*math.cos(k_*1.047), 1.1*s_*math.sin(k_*1.047)), s_, max(1, n_//6))
    r = hs(p, pl[0], 'oro'); fin_ = INI[i+1]
    for a in pl[3]:
        if a.get('oro'):
            for t, s in a['pasos'][:46]:
                x, y = pose_en(i, a['q'], t); f_ = round((T[i]+t)*FPS); f_ < fin_-1 and salta(f_, fin_, (x+(.1 if s else -.1), y, .07), (r.uniform(-.7, .7), r.uniform(-.7, .7), r.uniform(2.3, 3.3)), esc=1.1)
    for n, x0, x1, y0, y1 in pl[4].get('suelo', []): [moneda(INI[i], fin_, [(INI[i], (r.uniform(x0, x1), r.uniform(y0, y1), .024+pl[4].get('zs', 0)), (pi/2+r.uniform(-.1, .1), 0, r.uniform(0, 6)))]) for _ in range(n)]
    for n, x, y, R_, al in pl[4].get('monton', []):   # monton conico de monedas
        for j in range(n): u = (j+.5)/n; q_ = R_*math.sqrt(u); th = j*2.4; moneda(INI[i], fin_, [(INI[i], (x+q_*math.cos(th), y+q_*math.sin(th), .03+al*(1-u)+r.uniform(0, .03)), (pi/2+r.uniform(-.5, .5), r.uniform(-.4, .4), r.uniform(0, 6)))], 1.15)
    for n, x, y, z, an_, t0 in pl[4].get('llueve', []): [salta(INI[i]+round((t0+r.uniform(0, min(1.6, W_(i))))*FPS), fin_, (x+r.uniform(-an_, an_), y+r.uniform(-an_, an_)*.6, z+r.uniform(0, .8)), (r.uniform(-.4, .4), r.uniform(-.4, .4), 0)) for _ in range(n)]
    for a in pl[3]:
        if a.get('modo') == 'corre' and not a['q'].startswith('*'):
            for t, s in a['pasos'][::2][:14]: polvo(round((T[i]+t)*FPS), pose_en(i, a['q'], t), (0, .2), 1.1, 3)
# ------------------------------------------------------------ camara
DIST = dict(px=1.02, pp=1.32, pm=2.0, pd=2.75, pe=3.2, pg=5.2, pgg=8.0); ALT = dict(px=.70, pp=.66, pm=.50, pd=.42, pe=.22, pg=.25, pgg=.4)
PAR = {}
def camopt(i):
    if i in PAR: return PAR[i]
    f, g, p, pl = BL[i]; c = pl[2].split(); r = hs(p, pl[0], 'cam'); o = dict(q.split('=') for q in c if '=' in q); res = [q for q in c if '=' not in q]; tam = res[0]; S = res[1].split('+') if len(res) > 1 and res[1] not in MOVS else [a['q'] for a in pl[3] if not a['q'].startswith('*')][:2]; mv = next((q for q in res if q in MOVS), None) or r.choice(('in', 'orb', 'orbi', 'in', 'sube')); PAR[i] = (tam, S, mv, o, r.random(), r.choice((-1, 1))); return PAR[i]
MOVS = ('in', 'out', 'orb', 'orbi', 'sube', 'baja', 'golpe', 'fijo', 'grua', 'suelo', 'ots', 'sigue', 'vuelta')
LIM = dict(dormitorio=(3.0, -3.9, 4.0, 2.85), salon=(3.6, -3.9, 4.4, 2.85), pasillo=(5.3, -3.9, 4.2, 3.05), casier=(5.3, -3.9, 4.2, 3.05), cantina=(5.3, -3.9, 5.2, 3.15), oficina=(3.2, -3.9, 3.8, 2.75), linain=(3.2, -3.9, 4.0, 2.75)); LIM.update(getattr(sys.modules.get('cosas'), 'LIMITES', {}))
def sujeto(i, S, t):
    q = [pose_en(i, s, max(0, t-T[i]-.05)) for s in S if (i, s) in POS]; o = camopt(i)[3]
    if 'x' in o: return Vector((float(o['x']), float(o.get('y', 0)), 0)), 1.
    if not q: return Vector((0, 0, 0)), 1.
    return Vector((sum(a[0] for a in q)/len(q), sum(a[1] for a in q)/len(q), 0)), max([QUE[s].H for s in S if (i, s) in POS])
def mirada(t):
    i = max(k for k in range(NP) if T[k] <= t+1e-6); u = t-T[i]; w = W_(i); k = u/w; ru = BL[i][3][4].get('ruta')
    if ru:   # camara volada a mano: [(t, x, y, z, mira x, y, z, mm, ladeo), ...] con curva suave y pulso de camara en mano
        ts = [q[0] for q in ru]; A_ = np.array([q[1:] for q in ru], float); n = len(ts); m = np.array([(A_[min(j+1, n-1)]-A_[max(j-1, 0)])/max(1e-6, ts[min(j+1, n-1)]-ts[max(j-1, 0)]) for j in range(n)]); m[0] *= .4; m[-1] *= .4   # arranca y frena suave
        j = min(n-2, max(0, sum(u >= q for q in ts)-1)); h = ts[j+1]-ts[j]; q = min(1., max(0., (u-ts[j])/h))
        v = (2*q**3-3*q*q+1)*A_[j]+(q**3-2*q*q+q)*h*m[j]+(3*q*q-2*q**3)*A_[j+1]+(q**3-q*q)*h*m[j+1]; g = BL[i][3][4].get('pulso', 1.); te = Vector((math.sin(t*2.9)*.010+math.sin(t*6.1)*.004, math.sin(t*2.1+1)*.008, math.sin(t*3.6+2)*.009+math.sin(t*7.3)*.003))*g
        for tg, fz in BL[i][3][4].get('golpes', []):
            if u > tg: te += Vector((math.sin(u*70), 0, math.cos(u*83)))*.03*fz*math.exp(-9*(u-tg))
        return Vector(v[:3])+te, Vector(v[3:6])+te*.4, float(v[6]), float(v[7])+math.sin(t*1.7)*.5*g
    tam, S, mv, o, r1, sg = camopt(i); tem = Vector((math.sin(t*3.1+r1*9)*.012, math.sin(t*2.3+1)*.010, math.sin(t*3.7+2)*.010)); C, Hc = sujeto(i, S, t); sen = 0
    if len(S) and (i, S[0]) in POS: ac = POS[i, S[0]]['actor']; d = ac.C[min(max(round(t*FPS), ac.n0), ac.n1)]; sen = float(d['pel'][2])*.8+float(d['z'][0])
    D = DIST[tam]*float(o.get('d', 1))*(1 if Hc < .56 else 1.16); z = Hc+ALT[tam]*(1 if tam not in ('pe', 'pg', 'pgg') else 1)+sen+float(o.get('h', 0)); az = AZ[i]; ro = 3.5*sg; zc = z+.14+.25*(r1-.4); mm = 32; e = sm(k); lin_ = .55*k+.45*e
    if mv == 'in': D *= 1.24-.36*lin_; az += sg*(8-14*lin_); ro *= 1-1.6*lin_
    elif mv == 'out': D *= .80+.55*lin_; az += sg*(12*lin_-4); zc += .25*lin_
    elif mv in ('orb', 'orbi'): s = 1 if mv == 'orb' else -1; az += s*(-24+46*lin_); D *= 1.10-.14*lin_; zc += .22*(1-lin_)-.05
    elif mv == 'sube': zc = z-.55+1.0*lin_; D *= 1.1-.1*lin_; az += sg*10*(lin_-.5); ro *= 1-lin_
    elif mv == 'baja': zc = z+1.05-1.15*lin_; D *= 1.15-.2*lin_; az += sg*12*(lin_-.5)
    elif mv == 'golpe': tc = float(o.get('tc', .35)); q = sm((u-tc)/.16); D *= 1.22-.40*q-.05*k; ro = sg*(2-6*q); ro += 1.2*math.sin(u*55)*math.exp(-9*max(0, u-tc))*(u > tc); az += sg*4*k
    elif mv == 'grua': zc = .5+2.6*lin_; D *= .85+.45*lin_; az += sg*(10-16*lin_); mm = 28; z -= .25*lin_
    elif mv == 'suelo': zc = .15+.10*lin_; z = max(.32, z-.12); D *= .95; az += sg*(14-22*lin_); ro = sg*(-7+5*lin_); mm = 26
    elif mv == 'ots':   # por encima del hombro del segundo hacia el primero
        a, _ = sujeto(i, S[:1], t); b, _ = sujeto(i, S[1:2], t); v = (b-a).normalized(); n_ = Vector((-v.y, v.x, 0))*sg*float(o.get('lado', 1)); Hs = QUE[S[1]].H; Hs2 = QUE[S[0]].H; O = b+v*(.95-.15*lin_)+n_*(.52-.10*lin_)+Vector((0, 0, Hs+.92)); return O+tem, a+n_*-.10+Vector((0, 0, Hs2+.60)), 34, 2*sg*(1-lin_)
    elif mv == 'sigue': az += sg*(16-10*lin_); D *= 1.05; zc = z-.05+.2*math.sin(k*3); tem += Vector((0, 0, .018*math.sin(t*12)))
    elif mv == 'vuelta': az += sg*(-95+190*lin_); D *= 1.05; zc += .15
    else: az += sg*(3-6*k); D *= 1.03-.06*k
    zc = max(.12, float(o['zc']) if 'zc' in o else zc); a = math.radians(az); O = Vector((C.x+D*math.sin(a), C.y-D*math.cos(a), zc))
    if SETN in LIM or SETN in CUARTOS:
        X, y0, y1, zz = LIM.get(SETN, (3.2, -3.9, 4.0, 2.75)); O.x = max(-X+.25, min(X-.25, O.x)); O.y = max(y0, min(y1-.3, O.y)); O.z = min(zz-.15, O.z)
    return O+tem, Vector((C.x, C.y, z)), mm*float(o.get('mm', 1)), ro*float(o.get('ro', 1))
AC = set(k for k in range(NP) if BL[k][3][4].get('barre')); camara(mirada, entra=AC, sale={k-1 for k in AC})
for e, q, i, ta, tb in OBJ_CAM:   # objetos pegados a la camara (planos de detalle)
    for f_ in range(round(ta*FPS), min(NF, round(tb*FPS)+1)):
        c = BARR[f_]; R = Matrix(c['R']); u = f_/FPS-ta; x, y, d = q['cam']; hw = 18/c['mm']; v = R@Vector((x*hw*d, y*hw*d*.5625, -d)); v = v+R@Vector((0, .012*math.sin(u*2.6), 0)); e.location = Vector(c['C'])+v; s = muelle(u*1.4)*(1+.05*u); e.scale = (s,)*3
        e.rotation_euler = (R@Matrix.Rotation(-pi/2, 3, 'X')@Matrix.Rotation(math.radians(q.get('rot', 0)+4*math.sin(u*2.1)+q.get('osc', 0)*math.sin(u*16)), 3, 'Y')@Matrix.Rotation(math.radians(q.get('gira', 0)*max(0, 1-u*1.6)+7*math.sin(u*1.7)), 3, 'Z')).to_euler(); [e.keyframe_insert(k, frame=f_) for k in ('location', 'rotation_euler', 'scale')]
sc.frame_end = NF-1; dibuja()

"""Prueba de 10 s con todo en 3D: personajes que actuan de principio a fin, camara que viaja por el patio, manos que agarran.
python prueba3d.py salida i n [cuadros sueltos a,b,c | a-b/paso]     (reparte los cuadros entre n procesos)"""
import sys, os, json, time
sal, I_, N_ = os.path.abspath(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); A_ = sys.argv[4] if len(sys.argv) > 4 else ''
from elenco import *
from elenco import E
import laminas as LA, decorado as DE
from manos import manos_nuevas
from actua import Actor, trenzas_vivas
FPS = 30; TI = json.load(open(os.environ['TIEMPOS']))   # segundos de cada plano
T = TI['t']; NF = round(T[-1]*FPS); INI = [round(x*FPS) for x in T]
bpy.ops.wm.read_factory_settings(use_empty=True); base.MATS.clear(); sc = bpy.context.scene
def coleccion(n): c = bpy.data.collections.new(n); sc.collection.children.link(c); return c
SET, EXTRA, ACT, CTRL = [coleccion(n) for n in ('Decorado', 'Publico', 'Actores', 'Camara')]
DE.decorado(SET, EXTRA)
PXA, PXB = 7.0, 4.6; G = grupo_contorno(PXA, .017, 'Contorno actores'); GB = grupo_contorno(PXB, .014, 'Contorno publico'); GRUPOS = [(G, PXA), (GB, PXB)]
def esp(q, **k): d = dict(E[q][0]); d.update(k); return d
GH = G.copy(); GH.name = 'Contorno heroe'; GRUPOS.append((GH, PXA))
h = manos_nuevas(personaje('Heroe', esp('heroe'), ACT, GH, 2)); l = manos_nuevas(personaje('Lina', esp('lina'), ACT, G, 2)); print('trenzas', trenzas_vivas(l))
PRES = {h: (0, 1, 2, 3, 4, 5, 6), l: (0, 2, 3, 4, 5)}
sm = lambda t: (lambda q: q*q*(3-2*q))(min(1., max(0., t)))
def cur(t, pts):
    if t <= pts[0][0]: return pts[0][1]
    for (a, x), (b, y) in zip(pts, pts[1:]):
        if t <= b: return x+(y-x)*sm((t-a)/(b-a))
    return pts[-1][1]
# ------------------------------------------------------------ cronometro en la mano derecha de Lina (y numero en la esfera)
def cronometro(p, S, num):
    W = p.arms[S][2]; w = [('hand.'+S, 1.0)]; c = W+Vector((-.062, 0, .086)); b = MB(); gr, bl, ro, ti = tela('Crono gris', '#9A97B8'), plano('Crono blanco', '#FFFFFF'), tela('Crono rojo', '#E8374A'), plano('Crono tinta', '#220A78')
    R = .074; b.ell(c, (.022, R, R), gr, w, seg=28, rings=14); b.ell(c+Vector((-.013, 0, 0)), (.0125, R*.82, R*.82), bl, w, seg=28, rings=12)
    b.tube([c+Vector((0, 0, R*.95)), c+Vector((0, 0, R*1.30))], [.013, .013], gr, w, seg=10); b.tube([c+Vector((0, 0, R*1.33)), c+Vector((0, 0, R*1.55))], [.022, .022], ro, w, seg=14); d = Vector((0, .6, .8)); b.tube([c+d*R*.95, c+d*R*1.22], [.012, .013], ro, w, seg=10)
    for i in range(12):
        a = i*pi/6; u = Vector((0, math.sin(a), math.cos(a))); b.tube([c+Vector((-.0255, 0, 0))+u*R*.62, c+Vector((-.0245, 0, 0))+u*R*.74], [.0022, .0022], ti, w, seg=5)
    seg = {'0': 'abcdef', '3': 'abgcd', ',': 'k'}; P = dict(a=((-1, 2), (1, 2)), b=((1, 2), (1, 0)), c=((1, 0), (1, -2)), d=((-1, -2), (1, -2)), e=((-1, 0), (-1, -2)), f=((-1, 2), (-1, 0)), g=((-1, 0), (1, 0)), k=((0, -2), (-.3, -2.7))); x = -.030; q = .0088
    for ch in num:
        x += .016
        for s_ in seg[ch]: A, B = P[s_]; b.tube([c+Vector((-.0275, -(x+A[0]*q), A[1]*q-.002)), c+Vector((-.0275, -(x+B[0]*q), B[1]*q-.002))], [.0033, .0033], ro, w, seg=6)
        x += .014
    o = b.obj('Cronometro', ACT); g = o.vertex_groups if o.vertex_groups else None; o.parent = p.ar; m = o.modifiers.new('Armature', 'ARMATURE'); m.object = p.ar; k = o.modifiers.new('Contorno', 'NODES'); k.node_group = G; return o
CR = cronometro(l, 'R', '0,3')
def ver(o, i, si):
    for f, v in ((INI[i], si), (INI[i+1], False)): o.hide_render = o.hide_viewport = not v; o.keyframe_insert('hide_render', frame=f); o.keyframe_insert('hide_viewport', frame=f)
# ------------------------------------------------------------ poses
H, HL = h.H, l.H; PU, IN = (1, 0, 0, 0), (0, 0, 0, 1); AG = (.55, 0, 0, 0)
FL = lambda s, H, f=0: ((s*.235, -.03+f, H-.02), (-.55, -.85*s, 0), (s*.10, -.05, -1))
JA = lambda s, H: ((s*.275, -.03, H+.06), (.6, s*.8, 0), (0, -.3, 1))
AR = lambda s, H, dx=0, g=0: ((s*(.29+dx), -.05, H+.70), (-1, .1*s, 0), (s*(.16+g), 0, 1))
CA = lambda s, H: ((s*.285, -.16, H+.50), (-1, 0, 0), (s*.12, 0, 1))
OF = lambda s, H, dx=0, dz=0: ((s*(.235+dx), -.27, H+.25+dz), (1, 0, 0), (s*.40, -.45, .85))
CR0 = lambda H, dz=0: ((-.12, -.27, H+.27+dz), (.85, -.25, .45), (.25, -.15, 1))     # mira el cronometro: esfera hacia su cara
CR1 = lambda H: ((-.17, -.40, H+.40), (-.1, -1, .05), (0, -.1, 1))                       # lo ensena: esfera hacia delante
def corre_en(cam, ciclo, lean=17, amp=.25, brazo=.25, **ca):
    """pose de carrera en el instante t sobre un camino cam(t) -> x, y, yaw"""
    def fn(t):
        x, y, yaw = cam(t); ph = 2*pi*t*FPS/ciclo; d = dict(x=x, y=y, yaw=yaw)
        for S, s in (('L', 1), ('R', -1)):
            a = ph+(0 if s > 0 else pi); y_ = -amp*math.cos(a); up = max(0, math.sin(a)); k = math.cos(a)
            d['f'+S] = (-s*.03, y_+.03, .19*up*(1.15 if y_ > 0 else .8)); d['paso'+S] = .95*up*max(0, .35+y_/amp); d['h'+S] = ((s*(.235-.05*max(0, -k)), -.14+brazo*k, H+.19+.13*max(0, -k)-.02*k), (s*.9, .25, .2), (0, -.6, .8)); d['e'+S] = (s*.15, -.05, -.15); d['m'+S] = PU
        d.update(pel=(0, 0, -.045+.05*abs(math.sin(ph))), pelr=(lean*.5, 6*math.cos(ph), 0), spine=(lean*.5, 0, 0), chest=(0, -13*math.cos(ph), 0), head=(-6+2*math.sin(2*ph), 0, 0)); d.update({'k_'+k: v for k, v in ca.items()}); return d
    return fn
X = []   # (plano, actor)
def acto(i, p, guion, **k): a = Actor(p, INI[i]/FPS, (INI[i+1]-1)/FPS, [(T[i]+t, d) for t, d in guion], **{q: ([(T[i]+u, T[i]+v) for u, v in w] if q == 'habla' else [T[i]+u for u in w] if q == 'parp' else w) for q, w in k.items()}); X.append((i, a)); return a
W_ = lambda i: T[i+1]-T[i]
CC = (0.2, -.2)   # centro de la cancha
# 0 · Lina aprieta el cronometro ----------------------------------------------------------------
LX, LY = -.55, -3.0
acto(0, l, [(0, dict(x=LX, y=LY, yaw=62, head=(4, 14, 0), hR=CR0(HL, -.06), mR=AG, hL=FL(1, HL), cara=dict(open=.5))), (.10, dict(yaw=8, head=(-2, 6, 6), spine=(-3, 0, 0), hR=CR0(HL, .05), hL=OF(1, HL, .02, .06), cara=dict(open=.2))),
             (.62, dict(head=(15, -12, -5), chest=(3, -6, 0), hR=CR0(HL, .02), hL=((.05, -.25, HL+.62), (-.2, .3, -1), (-1, -.1, -.35)), mL=(0, .75, 0, .35), cara=dict(flat=1))),
             (.98, dict(pel=(0, 0, -.035), head=(19, -12, -5), hR=CR0(HL, -.045), hL=((-.03, -.27, HL+.475), (-.2, .3, -1), (-1, -.1, -.55)), cara=dict(closed=1))),
             (1.18, dict(pel=(0, 0, .01), head=(-4, 34, 7), chest=(-3, 8, 0), yaw=30, hR=CR0(HL, .06), hL=AR(1, HL, .05), mL=(0, -.1, .3, 0), cara=dict(open=1)))], sem=2, parp=(.34,))
acto(0, h, [(0, dict(x=1.25, y=-2.35, yaw=66, pel=(0, .03, -.13), pelr=(20, 0, 0), spine=(16, 0, 0), head=(-26, -30, 0), fL=(.02, -.24, 0), fR=(-.02, .26, .03), hL=((.24, .16, H+.10), (.9, .25, .2), (0, -.6, .8)), hR=((-.20, -.34, H+.24), (-.9, .25, .2), (0, -.6, .8)), mL=PU, mR=PU, cara=dict(angry=.6))), (.7, dict(pel=(0, .05, -.17), pelr=(26, 0, 0), head=(-30, -20, 0)))], sem=4)
# 1 · tus pies salen disparados (camara a ras de suelo) ------------------------------------------
t1 = .30; vsal = 9.5
def salida(t):
    u = t-T[1]
    if u < t1: return dict(x=-.55-.05*sm(u/t1), y=-3.3, yaw=90)
    f = corre_en(lambda t: (-.60+vsal*(u-t1)**1.35, -3.3, 90), 8, angry=.8); return f(t)
acto(1, h, [(0, dict(x=-.55, y=-3.3, yaw=90, pel=(0, .03, -.13), pelr=(20, 0, 0), spine=(16, 0, 0), head=(-26, 0, 0), fL=(.02, -.24, 0), fR=(-.02, .26, .03), hL=((.24, .16, H+.10), (.9, .25, .2), (0, -.6, .8)), hR=((-.20, -.34, H+.24), (-.9, .25, .2), (0, -.6, .8)), mL=PU, mR=PU, cara=dict(angry=.8))), (.04, dict(pel=(0, .10, -.20), pelr=(30, 0, 0)))], sem=5, camino=salida, vivo=0)
# 2 · la vuelta al patio ---------------------------------------------------------------------------
RV = 3.35; a0, a1 = -100, 285
def ang(t): u = min(1, max(0, (t-T[2])/W_(2))); return math.radians(a0+(a1-a0)*u)
def vuelta(t): a = ang(t); return (CC[0]+RV*math.cos(a), CC[1]+RV*math.sin(a), math.degrees(a)+180)
def vuelta_(t): d = corre_en(vuelta, 8, angry=.8, open=.3)(t); d['pelr'] = (d['pelr'][0], d['pelr'][1], -17); return d
acto(2, h, [(0, {})], camino=vuelta_, vivo=0)
def lina_gira(t): return dict(yaw=math.degrees(ang(t-.09))+90)
acto(2, l, [(0, dict(x=CC[0], y=CC[1], yaw=-10, head=(-2, 12, 6), chest=(0, 10, 0), hR=CR0(HL), mR=AG, hL=OF(1, HL, .12, .1), pel=(0, 0, -.03), cara=dict(open=.9)))], sem=7, camino=lina_gira)
# 3 · frenas delante de ella ------------------------------------------------------------------------
def frena(t): u = (t-T[3])/.52; return 3.2-3.0*(1-(1-min(1, u))**2.6)
acto(3, h, [(0, dict(x=3.2, y=-3.0, yaw=-90, pel=(0, .10, -.12), pelr=(-20, 0, 0), spine=(-12, 0, 0), head=(16, 0, 0), fL=(.04, -.30, .02), fR=(-.04, -.16, 0), hL=((.42, -.10, H+.42), (-.3, .9, 0), (.9, 0, .5)), hR=((-.42, .02, H+.50), (-.3, -.9, 0), (-.9, 0, .5)), mL=(0, -.2, .3, 0), mR=(0, -.2, -.3, 0), cara=dict(susto=1))),
             (.40, dict(pel=(0, -.02, -.05), pelr=(12, 0, 0), spine=(14, 0, 0), chest=(5, 0, 0), head=(-10, -16, 0), fL=(.05, -.05, 0), fR=(-.05, .02, 0), hL=((.36, -.20, H+.20), (-.3, .9, 0), (.8, -.4, .2)), hR=((-.36, -.16, H+.24), (-.3, -.9, 0), (-.8, -.4, .2)))),
             (.66, dict(yaw=-60, pel=(0, 0, .01), pelr=(0, 0, 0), spine=(-4, 0, 0), chest=(-3, 0, 0), head=(-5, 10, 5), hL=JA(1, H), hR=JA(-1, H), mL=PU, mR=PU, eL=(.3, 0, 0), eR=(-.3, 0, 0), cara=dict()))], sem=8, camino=lambda t: dict(x=frena(t)))
acto(3, l, [(0, dict(x=-1.05, y=-2.85, yaw=80, head=(0, 0, 0), spine=(-3, 0, 0), hR=CR0(HL), mR=AG, hL=OF(1, HL, .05, .1), cara=dict(susto=.6))), (.16, dict(pelr=(-6, 0, 0), spine=(-10, 0, 0), chest=(-6, 0, 0), head=(-4, -6, 8), pel=(0, .06, .0), hL=CA(1, HL), fR=(-.03, .16, 0), cara=dict(susto=1))), (.60, dict(pelr=(0, 0, 0), spine=(2, 0, 0), chest=(0, 0, 0), pel=(0, 0, 0), fR=(-.03, 0, 0), yaw=58, head=(10, -10, -4), hL=OF(1, HL), cara=dict(open=.4)))], sem=9)
# 4 · «zero virgule trois secondes !» ---------------------------------------------------------------
QX, QY = -.10, -2.2   # Lina; tu estas de espaldas en primer termino
acto(4, l, [(0, dict(x=QX, y=QY, yaw=-10, head=(17, -10, -4), spine=(5, 0, 0), hR=CR0(HL, .05), mR=AG, hL=OF(1, HL, -.04, -.02), cara=dict(flat=1))),
             (.10, dict(head=(22, -14, -6), spine=(8, 0, 0), cara=dict(flat=1))), (.32, dict(head=(-9, 0, 0), spine=(-7, 0, 0), chest=(-4, 0, 0), pel=(0, 0, .025), hL=CA(1, HL), mL=(0, -.1, .2, 0), cara=dict(susto=1))),
             (.62, dict(pel=(0, 0, -.06), spine=(9, 0, 0), chest=(3, 10, 0), head=(3, 4, -8), hR=((-.18, -.22, HL+.22), (.2, -.9, .3), (.1, -.3, 1)), hL=OF(1, HL, .10), cara=dict(open=.5))),
             (.80, dict(pel=(0, 0, .03), spine=(3, 0, 0), chest=(2, 18, 0), head=(-6, 4, 7), hR=CR1(HL), mR=(.45, 0, 0, 0), hL=AR(1, HL, .02), mL=(0, -.1, .35, 0), cara=dict(open=1))),
             (1.30, dict(head=(-3, -7, -7), pel=(0, .0, -.02), hL=OF(1, HL, .16, .20), hR=((-.15, -.42, HL+.43), (-.1, -1, .05), (.12, -.1, 1)))),
             (1.72, dict(head=(-8, 6, 9), pel=(0, 0, .03), hL=AR(1, HL, .06, .15), cara=dict(open=1)))], sem=11, habla=[(.42, W_(4)-.12)], parp=(.24, 1.55))
acto(4, h, [(0, dict(x=.62, y=-3.42, yaw=205, hL=JA(1, H), hR=JA(-1, H), mL=PU, mR=PU, eL=(.3, 0, 0), eR=(-.3, 0, 0), head=(0, 0, 0))), (.36, dict(head=(-6, -6, 7), spine=(-4, 0, 0))), (.86, dict(head=(10, -4, 0), spine=(9, 0, 0), chest=(4, 0, 0), pel=(0, -.03, -.03), hL=OF(1, H), hR=OF(-1, H), mL=(0, .1, 0, 0), mR=(0, .1, 0, 0))), (1.45, dict(head=(-9, 0, -6), spine=(-6, 0, 0), chest=(-3, 0, 0), pel=(0, 0, .02), hL=AR(1, H), hR=AR(-1, H), mL=PU, mR=PU))], sem=12)
# 5 · os reis los dos y chocais la mano -----------------------------------------------------------------
w5 = W_(5); ch = .92 if w5 > 1.5 else w5*.55
def risa(t0, n, base, amp=1, H=HL, d=1):   # carcajada: el tronco sube y baja
    G = []
    for i in range(n): a = 1 if i % 2 == 0 else 0; G.append((t0+.115*i, dict(spine=(base+(7 if a else -1)*amp, 0, 0), chest=(4*a, 0, 0), pel=(0, 0, -.045*a*amp), head=((7 if a else -11)*amp, 6*d, (6 if a else 0)*d), cara=dict(closed=1, open=1 if a else .55))))
    return G
acto(5, l, [(0, dict(x=-.52, y=-2.6, yaw=48, hL=((.05, -.19, HL+.10), (.3, .9, 0), (-1, 0, .1)), mL=(0, .5, 0, 0), hR=CR0(HL, -.12), mR=AG))]+risa(0, 7, 3)+[(ch-.26, dict(yaw=62, spine=(-5, 0, 0), head=(-6, 4, 0), pel=(0, 0, -.03), hL=((.30, .06, HL+.62), (0, -.9, .2), (.2, .1, 1)), mL=(0, -.1, .1, 0), cara=dict(open=.9))), (ch-.05, dict(chest=(4, -12, 0), spine=(8, 0, 0), pel=(0, -.04, .03), hL=((.06, -.47, HL+.60), (0, -1, 0), (0, -.1, 1)), cara=dict(open=1))), (ch+.22, dict(chest=(0, 0, 0), spine=(-2, 0, 0), hL=((.25, -.24, HL+.52), (0, -1, 0), (.3, 0, 1)), head=(-8, 0, 8)))], sem=13)
acto(5, h, [(0, dict(x=.52, y=-2.6, yaw=-48, hL=JA(1, H), hR=JA(-1, H), mL=PU, mR=PU, cara=dict()))]+[(t, d) for t, d in risa(.10, 6, 2, .9, H, -1)]+[(ch-.24, dict(yaw=-62, spine=(-5, 0, 0), head=(-6, -4, 0), pel=(0, 0, -.03), hR=((-.30, .06, H+.63), (0, -.9, .2), (-.2, .1, 1)), mR=(0, -.1, -.1, 0), hL=FL(1, H), mL=(0, .5, 0, 0), cara=dict(open=.9))), (ch-.03, dict(chest=(4, 12, 0), spine=(8, 0, 0), pel=(0, -.04, .03), hR=((-.06, -.47, H+.61), (0, -1, 0), (0, -.1, 1)), cara=dict(open=1))), (ch+.24, dict(chest=(0, 0, 0), spine=(-3, 0, 0), hR=((-.25, -.24, H+.52), (0, -1, 0), (-.3, 0, 1)), head=(-8, 0, -7)))], sem=14)
# 6 · y miras tu mano --------------------------------------------------------------------------------------
MA = lambda dz=0, dx=0: ((-.155+dx, -.335, H+.37+dz), (.55, -.62, .15), (-.10, -.12, 1)); w6 = W_(6)
acto(6, h, [(0, dict(x=0, y=-2.6, yaw=-26, head=(-8, 8, -6), spine=(-3, 0, 0), hR=((-.27, -.26, H+.12), (.3, -.9, 0), (-.2, -.4, .9)), hL=JA(1, H), mL=PU, mR=(0, .3, 0, 0), cara=dict(open=.8))), (.18, dict(cara=dict())), (.34, dict(yaw=-8, head=(4, -10, 4), spine=(2, 0, 0), chest=(0, -5, 0), hR=MA(-.04), mR=(0, .15, .1, 0), hL=FL(1, H), mL=(0, .5, 0, 0))),
             (.85, dict(head=(8, -15, 7), hR=MA(.02), mR=(0, .05, .4, 0), cara=dict(flat=1))), (1.25, dict(head=(3, -13, -3), spine=(5, 0, 0), hR=MA(.04), mR=(0, -.1, -.3, 0))), (1.55, dict(head=(-7, -12, 0), spine=(-7, 0, 0), chest=(-3, 0, 0), pel=(0, 0, .02), mR=(0, -.2, .3, 0), hL=OF(1, H, .06, -.05), cara=dict(susto=1))), (2.05, dict(head=(-2, -14, 6), spine=(-3, 0, 0), hR=MA(.05, -.01), hL=CA(1, H))), (2.6, dict(head=(-6, -10, -3), spine=(-6, 0, 0)))], sem=15, parp=(.55, 1.05, 1.22))
for i, a in X:
    a.p.start(a.n0, a.pos[a.n0][:2], a.pos[a.n0][2]); a.fija()
for p, L in PRES.items():
    for i in range(7): p.visible(INI[i], i in L)
for i in range(7): ver(CR, i, i in PRES[l])
# rayo del pecho: ya va con el cuerpo.  -------------------------------------------- publico al fondo, vivo
def heroe_en(f): return next((a.pos[min(max(f, a.n0), a.n1)] for i, a in X if a.p is h and a.n0 <= f <= a.n1), (0, -2, 0))
PUB = [('gente0', -3.6, 3.1, 1.0), ('gente4', -2.7, 4.0, 1.0), ('papa', -5.3, 4.2, 1.0), ('gente3', 2.5, 4.3, .97), ('maman', 3.7, 5.2, 1.0), ('gente6', 5.4, 3.6, 1.0), ('gente1', 6.3, 4.6, .95), ('directeur', .5, 6.3, 1.0), ('gente5', -7.0, 1.6, 1.0), ('gente2', 7.4, 1.2, 1.0), ('gente7', -.9, 5.4, .96)]
rn = random.Random(5); PB = []
for k, (q, x, y, s) in enumerate(PUB):
    p = manos_nuevas(personaje('Publico %02d' % k, esp(q), EXTRA, GB, 1)); p.ar.scale = (s,)*3; Hp = p.H; G_ = []
    mira = lambda t: math.degrees(math.atan2(heroe_en(round(t*FPS))[0]-x, -(heroe_en(round(t*FPS))[1]-y)))
    for t in np.arange(0, T[-1], .3): a = max(-75, min(75, mira(t))); G_.append((t+rn.uniform(0, .12), dict(yaw=a*.55, head=(-2, a*.45, rn.uniform(-3, 3)))))
    t = rn.uniform(0, .8)
    while t < T[-1]:
        m = rn.choice(('jarras', 'cae', 'brazos', 'habla', 'cae')) if not T[2] <= t < T[3]+.4 else rn.choice(('arriba', 'susto', 'arriba'))
        G_.append((t, dict(jarras=dict(hL=JA(1, Hp), hR=JA(-1, Hp), mL=PU, mR=PU, cara={}), cae=dict(hL=FL(1, Hp), hR=FL(-1, Hp), mL=(0, .5, 0, 0), mR=(0, .5, 0, 0), cara={}), brazos=dict(hL=((-.07, -.17, Hp+.21), (.3, .9, 0), (-1, 0, .2)), hR=((.07, -.20, Hp+.17), (.3, -.9, 0), (1, 0, .2)), mL=(0, .45, 0, 0), mR=(0, .45, 0, 0), cara=dict(flat=1)),
            habla=dict(hR=OF(-1, Hp), mR=(0, .1, .2, 0), hL=FL(1, Hp), cara=dict(open=.7)), arriba=dict(hL=AR(1, Hp), hR=AR(-1, Hp), mL=(0, -.1, .2, 0), mR=(0, -.1, -.2, 0), cara=dict(open=1)), susto=dict(hL=CA(1, Hp), hR=CA(-1, Hp), mL=(0, 0, 0, 0), mR=(0, 0, 0, 0), cara=dict(susto=1)))[m])); t += rn.uniform(.9, 1.9)
    b0 = dict(x=x, y=y, yaw=0, hL=JA(1, Hp) if k % 3 == 0 else FL(1, Hp), hR=JA(-1, Hp) if k % 3 == 0 else FL(-1, Hp)); a = Actor(p, 0, T[-1], [(0, b0)]+G_, sem=30+k, parp=[rn.uniform(0, T[-1]) for _ in range(4)]); p.start(0, (x, y), 0); a.fija(); PB.append(p)
# ------------------------------------------------------------ camara
cd = bpy.data.cameras.new('Camara'); cam = bpy.data.objects.new('Camara', cd); CTRL.objects.link(cam); sc.camera = cam; cd.sensor_width = 36; cd.sensor_fit = 'HORIZONTAL'; cd.clip_start = .03; cd.clip_end = 400
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); CTRL.objects.link(sol); sol.rotation_mode = 'QUATERNION'
def mirada(t):
    """ojo, objetivo, focal y ladeo de la camara en el instante t."""
    i = max(k for k in range(7) if T[k] <= t+1e-6); u = t-T[i]; w = W_(i); k = u/w; tem = Vector((math.sin(t*3.1)*.012+math.sin(t*7.3)*.004, math.sin(t*2.3+1)*.010, math.sin(t*3.7+2)*.010)); ob = lambda C, d, g, z: Vector((C[0]+d*math.sin(math.radians(g)), C[1]-d*math.cos(math.radians(g)), z))
    if i == 0: C = (LX+.30*sm(k*1.3), LY, cur(k, [(0, HL+.50), (.55, HL+.45), (1, HL+.60)])); return ob(C, cur(k, [(0, 3.3), (.55, 1.75), (.78, 1.72), (1, 2.5)]), cur(k, [(0, 34), (.6, 4), (1, -16)]), cur(k, [(0, 1.7), (.6, 1.15), (1, .85)]))+tem, Vector(C), 35, cur(k, [(0, 5), (1, -3)])
    if i == 1: x = cur(u, [(0, -.1), (t1, .15), (w, 1.5)]); return Vector((x+.55, -5.0+.25*k, .16))+tem*.5+Vector((0, 0, .03*math.sin(t*70)*(u > t1)*math.exp(-6*(u-t1)))), Vector((x-.35, -3.3, .42)), 27, cur(k, [(0, -7), (1, 4)])
    if i == 2:
        a = ang(t); g = cur(k, [(0, -52), (.5, 25), (1, 96)]); P = Vector((*vuelta(t)[:2], .75)); C = Vector((*CC, .7)).lerp(P, .42); return ob(C, cur(k, [(0, 5.4), (.5, 6.3), (1, 4.6)]), g, cur(k, [(0, .9), (.45, 4.3), (1, 1.7)]))+tem, C, 26, cur(k, [(0, 9), (.5, -6), (1, 6)])
    if i == 3: C = (cur(u, [(0, 1.0), (.5, -.15), (w, -.35)]), -2.95, cur(u, [(0, .72), (.5, .80), (w, .98)])); return ob(C, cur(u, [(0, 2.7), (.42, 3.9), (w, 2.9)]), cur(k, [(0, -34), (1, 10)]), cur(k, [(0, .45), (1, 1.15)]))+tem+Vector((0, 0, .03*math.sin(t*60)*math.exp(-7*max(0, u-.3))*(u > .3))), Vector(C), 30, cur(k, [(0, -8), (1, 2)])
    if i == 4: C = (QX+.02, QY-.10, cur(u, [(0, HL+.62), (.34, HL+.66), (.8, HL+.50), (w, HL+.55)])); z = cur(u, [(0, 2.55), (.30, 2.75), (.46, 1.95), (.80, 1.95), (1.0, 2.25), (w, 1.9)]); return ob(C, z, cur(k, [(0, 24), (1, 9)]), cur(k, [(0, 1.42), (1, 1.12)]))+tem, Vector(C), 34, cur(k, [(0, 3), (1, -4)])
    if i == 5: C = (0, -2.75, cur(k, [(0, .92), (1, 1.0)])); im = .035*math.sin((u-ch)*62)*math.exp(-9*(u-ch)) if u > ch else 0; return ob(C, cur(k, [(0, 3.0), (.5, 2.55), (1, 2.2)]), cur(k, [(0, -30), (1, 22)]), cur(k, [(0, .55), (1, 1.05)]))+tem+Vector((im, 0, im)), Vector(C), 32, cur(k, [(0, 5), (1, -5)])
    C = Vector((cur(u, [(0, .02), (.5, -.10), (w, -.13)]), -2.72, cur(u, [(0, H+.62), (.6, H+.56), (1.5, H+.57), (w, H+.56)]))); return ob(C, cur(u, [(0, 2.3), (.7, 1.75), (1.45, 1.55), (1.62, 1.22), (w, 1.02)]), cur(u, [(0, 26), (.8, -6), (w, -20)]), cur(u, [(0, 1.35), (1.4, 1.0), (w, .92)]))+tem*.8, C, 36, cur(u, [(0, -4), (1.4, 0), (1.62, 5), (w, 7)])
YAWL = {}
for f in range(NF):
    t = f/FPS; C, O, mm, ro = mirada(t); d = O-C; psi = math.atan2(-d.x, d.y); pit = math.atan2(d.z, math.hypot(d.x, d.y)); i = max(k for k in range(7) if INI[k] <= f)
    a, b = f-INI[i], INI[i+1]-1-f; w = 0   # barrido seco al empezar y acabar los planos de accion
    if i in (2, 3) and a < 4: w = -.42*((4-a)/4)**2.2
    if i in (1, 2) and b < 3: w = .36*((3-b)/3)**2.2
    cam.location = C; R = Matrix.Rotation(psi-w, 3, 'Z')@Matrix.Rotation(pi/2+pit, 3, 'X')@Matrix.Rotation(math.radians(ro), 3, 'Z'); cam.rotation_mode = 'QUATERNION'; q = R.to_quaternion(); YAWL.get('q') and q.dot(YAWL['q']) < 0 and q.negate(); YAWL['q'] = q; cam.rotation_quaternion = q; cd.lens = mm
    cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_quaternion', frame=f); cd.keyframe_insert('lens', frame=f)
    if f in INI or f == 0:   # la luz se coloca para cada plano
        m = mirada((INI[i]+INI[i+1])/2/FPS); e = m[1]-m[0]; ps = math.atan2(-e.x, e.y); al = ps+math.radians(-40); sol.rotation_quaternion = Vector((-math.sin(al)*.72, math.cos(al)*.72, -.70)).to_track_quat('-Z', 'Y'); sol.keyframe_insert('rotation_quaternion', frame=f); s = Vector((-math.sin(ps+.95*-1), math.cos(ps+.95*-1)))*.72
        for g, px in GRUPOS:
            v = g.nodes['px_por_distancia'].outputs[0]; v.default_value = px/(mm/36*1920); v.keyframe_insert('default_value', frame=f)
            for n, x in (('sombra_x', s.x), ('sombra_y', s.y)): v = g.nodes[n].outputs[0]; v.default_value = x; v.keyframe_insert('default_value', frame=f)
# ------------------------------------------------------------ efectos: polvo, estela y mano que se deshace
def kv(o, f, on): o.hide_render = o.hide_viewport = not on; o.keyframe_insert('hide_render', frame=f); o.keyframe_insert('hide_viewport', frame=f)
def polvo(f, p, v=(0, 0), s=1, n=3):
    m = plano('Polvo', '#F6E0CF'); m2 = plano('Polvo 2', '#E3BFAA')
    for j in range(n):
        b = MB(); r = rn.uniform(.05, .10)*s; b.ell((0, 0, 0), (r, r, r*.85), m2 if j % 3 == 2 else m, seg=14, rings=9); o = b.obj('Polvo', ACT); f_ = f+rn.randint(0, 1); q = Vector((p[0]+rn.uniform(-.1, .1), p[1]+rn.uniform(-.08, .08), .05)); vi = rn.randint(8, 13); kv(o, 0, False); kv(o, f_, True); kv(o, f_+vi, False); w = Vector((v[0]*rn.uniform(.5, 1.2)+rn.uniform(-.1, .1), v[1]*rn.uniform(.5, 1.2)+rn.uniform(-.1, .1), rn.uniform(.10, .34)*s))
        for u, k in ((0, .4), (.25, 1.15), (1, .02)): o.location = q+w*u**.6; o.scale = (k,)*3; o.keyframe_insert('location', frame=f_+vi*u); o.keyframe_insert('scale', frame=f_+vi*u)
fs = INI[1]+round(t1*FPS)
for j in range(4): polvo(fs+j*2, (-.75+.5*j*j*.4, -3.25), (-.9, 0), 1.5, 6)
for f in range(INI[2], INI[3], 2): p_ = vuelta(f/FPS); a = math.radians(p_[2]); polvo(f, p_, (-.35*math.sin(a), .35*math.cos(a)), 1.25, 3)
for f in range(INI[3], INI[3]+15, 1): polvo(f, (frena(f/FPS)-.28, -3.05), (-.55, 0), 1.3, 2)
def estela(i, camino, dur=.20, alto=((.30, .05, '#2F6BFF'), (.72, .045, '#FFFFFF'), (1.12, .06, '#2F6BFF'), (.95, .02, '#FFD23C'), (.50, .02, '#8FE3FF'))):
    for f in range(INI[i], INI[i+1]):   # cintas que van justo detras, una malla por cuadro
        b = MB(); hay = 0
        for z, r, c in alto:
            P = [camino(max(T[i]+(0 if i != 1 else t1), f/FPS-dur*j/9-.028)) for j in range(10)]; P = [Vector((x, y, z+.03*math.sin(f*.9+j))) for j, (x, y, *_) in enumerate(P)]
            if (P[0]-P[-1]).length < .25: continue
            hay = 1; Q = [P[0]]; [Q.append(q) for q in P[1:] if (q-Q[-1]).length > .02]; b.tube(Q, [r*(1-j/len(Q))**.8+.002 for j in range(len(Q))], plano('Estela '+c, c), seg=8, ref=(0, 0, 1))
        if hay: o = b.obj('Estela', ACT); kv(o, 0, False); kv(o, f, True); kv(o, f+1, False)
estela(1, lambda t: (salida(t)['x'], -3.3)); estela(2, vuelta)
# la mano: centro que sigue a la mano en cada cuadro y radio que crece
hm = next(a for i, a in X if i == 6); td = T[6]+min(1.42, w6-1.1)
def mano_en(f):
    d = hm.C[min(max(f, hm.n0), hm.n1)]; y = math.radians(float(d['yaw'][0])); v = Vector(d['hR'][:3])+Vector(d['hR'][6:9]).normalized()*.13; return Vector((float(d['x'][0])+v.x*math.cos(y)-v.y*math.sin(y), float(d['y'][0])+v.x*math.sin(y)+v.y*math.cos(y), v.z))
ra = lambda f: cur(f/FPS, [(td, -.12), (td+.25, -.045), (T[-1], .085)])
ng = bpy.data.node_groups.new('Borrado', 'ShaderNodeTree'); ng.interface.new_socket('Entra', in_out='INPUT', socket_type='NodeSocketShader'); ng.interface.new_socket('Sale', in_out='OUTPUT', socket_type='NodeSocketShader'); t_ = NT(ng); gi = t_.n('NodeGroupInput'); po = t_.n('ShaderNodeNewGeometry').outputs['Position']; ce = t_.n('ShaderNodeCombineXYZ'); rv = t_.n('ShaderNodeValue')
rel = t_.n('ShaderNodeVectorMath', {0: po, 1: ce.outputs[0]}, operation='SUBTRACT').outputs[0]; dd = t_.n('ShaderNodeVectorMath', {0: rel}, operation='LENGTH').outputs['Value']; nz = t_.n('ShaderNodeTexNoise', {'Vector': rel, 'Scale': 30.0, 'Detail': 1.0}).outputs[0]; e_ = t_.m('SUBTRACT', t_.m('ADD', dd, t_.m('MULTIPLY', t_.m('SUBTRACT', nz, .5), .15)), rv.outputs[0])
gl = t_.n('ShaderNodeEmission', {'Color': lin('#9FEBFF'), 'Strength': 1.25}).outputs[0]; a_ = t_.n('ShaderNodeMixShader', {0: t_.m('LESS_THAN', e_, .010), 1: gi.outputs[0], 2: gl}).outputs[0]; t_.n('NodeGroupOutput', {0: t_.n('ShaderNodeMixShader', {0: t_.m('LESS_THAN', e_, 0.0), 1: a_, 2: t_.n('ShaderNodeBsdfTransparent').outputs[0]}).outputs[0]})
for f in range(NF):
    if f and f < INI[6]: continue
    c = mano_en(f); [setattr(ce.inputs[j], 'default_value', c[j]) or ce.inputs[j].keyframe_insert('default_value', frame=f) for j in range(3)]; rv.outputs[0].default_value = ra(f) if f >= INI[6] else -1; rv.outputs[0].keyframe_insert('default_value', frame=f)
def borrable(m):
    n = m.copy(); n.name = m.name+' / borrable'; nt = n.node_tree; o = next(x for x in nt.nodes if x.type == 'OUTPUT_MATERIAL'); src = o.inputs[0].links[0].from_socket; g = nt.nodes.new('ShaderNodeGroup'); g.node_tree = ng; nt.links.new(src, g.inputs[0]); nt.links.new(g.outputs[0], o.inputs[0]); return n
for s in h.ma.material_slots: s.material = borrable(s.material)
gm = GH.copy(); gm.name = 'Contorno mano'; GH_ = gm
for n in gm.nodes:
    if n.type == 'SET_MATERIAL' and n.inputs['Material'].default_value.name.startswith('Contorno'): n.inputs['Material'].default_value = borrable(n.inputs['Material'].default_value)
h.ma.modifiers['Contorno'].node_group = gm
for f in range(round((td+.22)*FPS), NF):   # cubitos
    for _ in range(4):
        c = mano_en(f); u = Vector((rn.gauss(0, 1), rn.gauss(0, 1), rn.gauss(0, 1))).normalized(); p0 = c+Vector((u.x*.07, u.y*.04, u.z*.09)); b = MB(); s = rn.uniform(.007, .017); b.box((0, 0, 0), (s, s, s), plano(*rn.choice((('Cubo luz', '#A8EEFF'), ('Cubo azul', '#4FA8FF'), ('Cubo piel', '#F6F0FB'), ('Cubo piel', '#F6F0FB'))))); o = b.obj('Cubo', ACT, False); vi = rn.randint(12, 22); kv(o, 0, False); kv(o, f, True); kv(o, min(NF, f+vi), False)
        for k in (0, .4, 1): o.location = p0+Vector((-.16+rn.uniform(-.05, .05), rn.uniform(-.06, .06), .26))*k**1.3; o.scale = (1-.95*k*k,)*3; o.rotation_euler = (k*4, k*5, k*3); [o.keyframe_insert(q, frame=f+vi*k) for q in ('location', 'scale', 'rotation_euler')]
pl_ = lambda f: next((i for i in range(7) if INI[i] <= f+.01 < INI[i+1]), 7)
for ac in bpy.data.actions:
    for la in ac.layers:
        for st in la.strips:
            for cb in st.channelbags:
                for fc in cb.fcurves:
                    k = fc.keyframe_points; dp = fc.data_path; co = 'hide_' in dp or 'sombra' in dp or ac.name.startswith('Sol')
                    for a, b_ in zip(k, list(k[1:])+[k[-1]]): a.interpolation = 'CONSTANT' if co or (not ac.name.startswith(('Polvo', 'Cubo')) and pl_(a.co.x) != pl_(b_.co.x)) else 'LINEAR'
# ------------------------------------------------------------ dibujo: fondo y personajes por separado; se juntan en monta3d.py
rd = sc.render; rd.engine = 'BLENDER_EEVEE'; rd.resolution_x, rd.resolution_y, rd.fps = 1920, 1080, FPS; rd.use_persistent_data = True; sc.view_settings.view_transform = 'Standard'; rd.dither_intensity = 0; rd.image_settings.file_format = 'PNG'; rd.image_settings.compression = 10; rd.use_compositing = False; rd.use_motion_blur = False
for k, v in (('use_raytracing', False), ('use_shadows', True), ('shadow_ray_count', 1), ('shadow_step_count', 4)): hasattr(sc.eevee, k) and setattr(sc.eevee, k, v)
vl = sc.view_layers[0]; LC = vl.layer_collection.children; os.makedirs(sal, exist_ok=True); json.dump(dict(INI=INI, NF=NF, ch=INI[5]+round(ch*FPS), salida=fs, td=td), open(sal+'/datos.json', 'w')) if I_ == 0 else 0
def capa(f, cual, pct):
    o = f'{sal}/{cual}{f:04d}.png'
    if os.path.exists(o) and not A_: return
    pers = cual == 'p'; LC['Actores'].exclude = not pers; LC['Decorado'].exclude = LC['Publico'].exclude = pers; rd.film_transparent = pers; rd.image_settings.color_mode = 'RGBA' if pers else 'RGB'; vl.samples = 1 if pers else 4; rd.resolution_percentage = pct; rd.filepath = o+'.t.png'; bpy.ops.render.render(write_still=True); os.rename(o+'.t.png', o)
if not A_: LISTA = list(range(NF))[I_::N_]
elif '-' in A_: q, pa = (A_.split('/')+['1'])[:2]; a, b = map(int, q.split('-')); LISTA = list(range(a, b, int(pa)))[I_::N_]
else: LISTA = [int(x) for x in A_.split(',')][I_::N_]
print('ESCENA', len(bpy.data.objects), 'cuadros', NF, flush=True)
for c, pct in (('p', 200 if not A_ else 50), ('f', 100 if not A_ else 50)):   # una capa entera y luego la otra: menos recompilar
    for f in LISTA: sc.frame_set(f); t0 = time.time(); capa(f, c, pct); print(c, f, round(time.time()-t0, 1), flush=True)
print('FIN', flush=True)

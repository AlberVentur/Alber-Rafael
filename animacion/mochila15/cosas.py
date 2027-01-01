"""Decorados, personajes y objetos de la historia larga de la mochila de 1000 kilos."""
import os
_f = __file__; __file__ = os.path.join(os.path.dirname(os.path.abspath(_f)), '..', 'mochila', 'cosas.py'); exec(open(__file__).read()); __file__ = _f
_antes = set(globals())
# ------------------------------------------------------------ letreros en ingles
SIGN = {'ÉCOLE': 'SCHOOL', 'ESCUELA': 'SCHOOL', 'CHAMPIONS': 'CHAMPIONS', 'GRANDE\nCOURSE': 'BIG\nRACE', 'JEUDI': 'TODAY', 'VITESSE': 'SPEED', 'FINALE': 'FINAL', 'CHRONO': 'RECORD', 'ARRIVÉE': 'FINISH', 'CHAMBOULE-TOUT': 'KNOCK DOWN', 'CRÊPES': 'PANCAKES', 'BUVETTE': 'DRINKS', 'PÊCHE À LA LIGNE': 'FISHING', 'BOULANGERIE': 'BAKERY', 'MAIRIE': 'TOWN HALL', 'MODE': 'FASHION', 'JOUETS': 'TOYS', 'GLACES': 'ICE CREAM', 'SPORT': 'SPORTS', 'BUS': 'BUS', 'BUS SCOLAIRE': 'SCHOOL BUS', 'MA BANQUE': 'LEO TV'}
if os.environ.get('IDIOMA') == 'es': SIGN = {'ÉCOLE': 'ESCUELA', 'MAIRIE': 'ALCALDÍA', 'BOULANGERIE': 'PANADERÍA', 'JEUDI': 'HOY', 'BUS SCOLAIRE': 'BUS ESCOLAR'}
def _ingles(f):
    def g(col, LA):
        f(col, LA)
        if any(o.name.startswith('Cielo') for o in col.objects): b = MB(); q = 138; c = '#7DB956' if any(o.name.startswith('Lago') for o in col.objects) else '#6FA35A'; b.poly([(-q, -q, -.0105), (q, -q, -.0105), (q, q, -.0105), (-q, q, -.0105)], LA.F(c)); b.obj('Campo', col, False)   # suelo hasta el horizonte
        for o in col.objects:
            if o.type == 'FONT' and o.data.body in SIGN: o.data.body = SIGN[o.data.body]
    return g
def _s(n): return lambda col, LA: getattr(LA, 's_'+n)(col)
def _feria(col, LA): LA.DE.decorado(col, col)
def _noche_lago(col, LA): CUARTOS['lago'](col, LA); _sin_nubes(col); _estrellas(col)
def _piedra(col, LA):   # encima del pecho del gigante, de noche
    LA.DE.cielo(col); _sin_nubes(col); _estrellas(col); F = LA.F; b = MB(); r = random.Random(4); b.ell((0, 2.5, -3.0), (9, 7, 3.0), F('#8E93A8'), seg=48, rings=24); b.box((0, 40, -.5), (240, 190, 1.0), F('#8E93A8'))
    for i in range(34): x, y = r.uniform(-8, 8), r.uniform(1.4, 7); s = r.uniform(.2, .8); b.box((x, y, .02), (s*1.6, s*1.2, s*.5), F('#7B8098' if i % 2 else '#A3A8BC'), rot=Matrix.Rotation(r.uniform(0, 3), 3, 'Z'))
    for i in range(16): x, y = r.uniform(-8, 8), r.uniform(1.6, 6); b.ell((x, y, .02), (r.uniform(.4, 1), r.uniform(.3, .7), .14), F('#5FA84A'), seg=14)
    for s in (1, -1): b.ell((s*11, 9, 1), (4, 4, 4.4), F('#7B8098'), seg=26)
    b.obj('Piedra', col, False)
def _retrato(b, c, x, y, z, an, tipo, w=.95, h=1.15):
    F = L_().F; se = {'dad': '#F3E2BE', 'gra': '#E6CFA2', 'bis': '#D8C49C', 'dib': '#EFE3C4'}[tipo]; b.box((x, y, z), (w+.14, .08, h+.14), F('#8A5A34')); b.box((x, y-.05, z), (w, .03, h), F(se)); yy = y-.075; t = plano('Tinta foto', '#3A2430')
    if tipo == 'dib':
        P_ = [((-.0+.16*math.cos(a), yy, z+.20+.16*math.sin(a))) for a in np.linspace(0, 2*pi, 20)]; b.tube([(x+p[0], p[1], p[2]) for p in P_], [.012]*20, t, seg=6, ref=(0, 1, 0))
        for p, q in (((0, .04), (0, -.26)), ((0, -.05), (-.2, -.16)), ((0, -.05), (.2, -.16)), ((0, -.26), (-.13, -.44)), ((0, -.26), (.13, -.44))): b.tube([(x+p[0], yy, z+p[1]), (x+q[0], yy, z+q[1])], [.012]*2, t, seg=6, ref=(0, 1, 0))
        b.box((x+.17, yy, z-.06), (.20, .012, .28), plano('Tinta roja', '#C8302E'))
    else:
        pelo = {'dad': '#2A1A14', 'gra': '#7A3B1E', 'bis': '#1B1526'}[tipo]; ro = {'dad': '#5AA85A', 'gra': '#5B78C8', 'bis': '#8A5A34'}[tipo]
        b.box((x, yy+.005, z-.14), (.56, .012, .56), plano('Foto mochila', '#C8302E')); b.box((x, yy+.004, z+.17), (.62, .014, .12), plano('Foto rollo', '#2F6FE0')); b.box((x, yy-.008, z-.24), (.26, .014, .32), plano('Foto r '+ro, ro)); [b.box((x+s*.07, yy-.008, z-.46), (.09, .014, .16), t) for s in (1, -1)]
        b.ell((x, yy-.004, z+.13), (.23, .012, .22), plano('Foto pelo '+pelo, pelo), seg=22); b.ell((x, yy-.02, z+.06), (.20, .012, .19), plano('Avatar', '#FFFFFF'), seg=22); [b.ell((x+s*.075, yy-.034, z+.07), (.025, .008, .04), t, seg=10) for s in (1, -1)]; b.tube([(x-.05, yy-.034, z-.045), (x, yy-.034, z-.03), (x+.05, yy-.034, z-.045)], [.010]*3, t, seg=6, ref=(0, 1, 0))
    txt(c, an, (x, y-.07, z-h/2+.10), .10, '#6B3A20')
def _espacio(col, LA):
    LA.DE.cielo(col); _sin_nubes(col); _estrellas(col); b = MB(); b.box((0, 40, 0), (200, .5, 120), plano('Espacio', '#141A4E')); b.poly([(-100, -60, -.005), (100, -60, -.005), (100, 40, -.005), (-100, 40, -.005)], plano('Espacio', '#141A4E')); r = random.Random(8); [b.ell((r.uniform(-36, 36), 39.4, r.uniform(-18, 24)), ((lambda q: (q, .05, q))(r.uniform(.04, .16))), plano('Estrella e', '#FFF6D8'), seg=8) for _ in range(170)]; b.obj('Espacio', col, False)
def _secreto(col, LA):
    F = LA.F; LA.cuarto(col, 6.8, 4.0, 2.9, F('#A98E78', LA.papel('#B59A84', 1.6)), F('#8A5E42', LA.lama('#754D34', 4)), '#5E3E2C'); b = MB()
    for x, an, t in ((-1.15, '1996', 'dad'), (0, '1966', 'gra'), (1.15, '1936', 'bis'), (2.15, '1906', 'dib')): _retrato(b, col, x, 3.92, 1.52, an, t, *((.80, 1.0) if t == 'dib' else ()))
    b.box((-2.5, 3.6, .45), (.9, .6, .9), F('#6B4630')); [b.box((-2.5+.2*i-.2, 3.55, 1.05), (.12, .4, .32), F(k)) for i, k in enumerate(('#C8302E', '#2F6FE0', '#D9A227'))]; b.tube([(0, 2.0, 2.9), (0, 2.0, 2.45)], [.015, .015], F('#33202A'), seg=6); b.ell((0, 2.0, 2.36), (.12, .12, .14), plano('Foco', '#FFE9A8')); b.obj('Secreto', col, False)
CUARTOS_ = dict(CUARTOS); CUARTOS = {k: _ingles(v) for k, v in CUARTOS_.items()}
CUARTOS.update({n: _ingles(_s(n)) for n in ('dormitorio', 'salon', 'pasillo', 'cantina', 'oficina', 'calle', 'lina', 'linain', 'estadio', 'patio', 'recreo')}, feria=_ingles(_feria), lagonoche=_noche_lago, piedra=_piedra, secreto=_secreto, espacio=_espacio)
# ------------------------------------------------------------ reparto
def _de(n, **k): return (dict(PERS[n][0], **k), 1.)
_heroe = PERS['heroe'][0]
_verde = dict(H=.52, shirt=('#2B2024', '#140C10', '#3A2C32'), chaqueta='#8FD400', varsity='#FBE9CB', pants='#2E2429', cargo=1, face='comic', bota='#8FD400', w=(.172, 0), low=.02, blanca=1, hair=['visera', 'visera'], hc='#35272C', gorra='#8FD400', pecas=1, mochila='#6E1F96')   # protagonista: gorra verde con estrella, rizos y chaqueta de beisbol
def _al(i, H=.46): return (dict(PERS[f'alum{i}'][0], H=H), 1.)
_papa = dict(PERS['papa'][0]); _nino = {k: v for k, v in _papa.items()}
PERS.update(h=(_heroe, 1.), c=PERS['cargado'], K=(dict(_heroe, H=.34), 1.), k=(dict(_heroe, H=.34, mochila='#C8302E'), 1.), j=(dict(_heroe, H=.40, mochila='#C8302E'), 1.), d=(_papa, 1.), T=(dict(_papa, H=.48, mochila='#C8302E', shirt='#5AA85A'), 1.), D=(dict(_papa, H=.34, mochila='#C8302E', shirt='#5AA85A'), 1.), U=(dict(_papa, H=.34, mochila='#C8302E', shirt='#5B78C8', hc='#7A3B1E'), 1.),
    u=(dict(_papa, shirt='#5B78C8', hc='#D9D2E4', gafas=1), 1.), l=_al(3), lk=_al(3, .34), x=_al(0), xk=_al(0, .34), a7k=_al(7, .34), a1k=_al(1, .34), **{f'a{i}': _al(i) for i in range(8)},
    m=(dict(H=.60, shirt='#E0607E', pants='#3D5C96', long=1, hair=['largo'], hc='#7A3B1E', face='mujer', sudadera='#FFE3EA', rubor=1), 1.), p=(dict(H=.64, shirt='#5A3B7A', pants='#2C2C48', long=1, hair=['corto'], hc='#9A8FA8', sleeve='long', gafas=1, collar='#FFFFFF', zip=1), 1.), p2=(dict(H=.64, shirt='#5A3B7A', pants='#2C2C48', long=1, sleeve='long', gafas=1, collar='#FFFFFF', zip=1, blanca=1, w=(.185, 0)), 1.),
    b=(dict(H=.60, shirt='#F08A3C', pants='#33405E', long=1, hair=['gorra', 'gorra'], hc='#33405E', sleeve='long'), 1.), t=(dict(H=.60, shirt='#E8475E', pants='#FFFFFF', long=1, hair=['corto', 'copete'], hc='#DDA23A', sleeve='long', gafas=1), 1.), abuela=(dict(H=.50, shirt='#B48AD0', pants='#6A4F8E', skirt=1, hair=['largo', 'mono'], hc='#D9D2E4', face='mujer', sleeve='long', gafas=1, collar='#FFF3D0', rubor=1), 1.),
    fz=(dict(H=.62, shirt='#D9A227', pants='#33304A', long=1, hair=['corto'], hc='#1B1526', banda_torso=None), 1.), **{f'f{i}': (dict(H=.62, shirt='#C8302E', pants='#33304A', long=1, hair=['gorra', 'gorra'], hc='#F2C230', sleeve='long', stripe=[(5, 7, '#FFE27A')]), 1.) for i in range(4)})
PERS['fz'][0].pop('banda_torso'); PERS['as'] = (dict(H=.60, shirt='#FFFFFF', pants='#FFFFFF', long=1, hair=['corto', 'copete'], hc='#DDA23A', sleeve='long', stripe=[(5, 7, '#F08A3C')], collar='#8D93A8'), 1.); PERS['gen'] = (dict(H=.62, shirt='#5E7F52', pants='#4B6640', long=1, hair=['gorra', 'gorra'], hc='#8D8A9C', sleeve='long', collar='#FFCB35', stripe=[(5, 7, '#FFCB35')]), 1.)
from elenco import E as _E
PERS.update({f'g{i}': (dict(_E[f'gente{i}'][0]), 1.) for i in range(8)})
# ------------------------------------------------------------ los gigantes de piedra (alto 2.6, centro en 0)
P1, P2, P3, MU, MU2 = '#8E93A8', '#7B8098', '#A3A8BC', '#5FA84A', '#4B8C3C'
def _roca(b, c, r, col, sem=0): R_ = Matrix.Rotation(.25*math.sin(sem*3.1), 3, 'Y'); _bulto(b, c, r, T(col), seg=22)
def _brazo(b, s, codo, mano, dedo=False):
    h = Vector((s*.70, 0, .22)); C = Vector(codo); M_ = Vector(mano)
    for a, d, r0, r1, k in ((h, C, .20, .19, P2), (C, M_, .19, .23, P1)):
        n = 3
        for i in range(n): p = a.lerp(d, (i+.5)/n); r = r0+(r1-r0)*(i+.5)/n; b.ell(p, (r*1.05, r, r*1.05), T(k if i % 2 else P3), seg=14, rings=8)
    b.ell(M_, (.24, .20, .24), T(P1), seg=18); v = (M_-C).normalized()
    for i in (-1, 0, 1):
        if dedo and i != 0: continue
        l_ = .46 if dedo else .24; w = Vector((v.z, 0, -v.x)); b.tube([M_+v*.12+w*(.13*i), M_+v*(.12+l_)+w*(.17*i)], [.075, .065], T(P3), seg=10)
def _golem(b, c, ojos='normal', boca='recta', bi=((1.02, 0, -.28), (1.04, -.06, -.74)), bd=((-1.02, 0, -.28), (-1.04, -.06, -.74)), mochi=0, barba=0, dedo=0, espalda=0, cuerpo=1, mira=(0, 0)):
    ti = plano('Ojo lapiz', '#210062'); bl = plano('Ojo golem', '#FFF8DC')
    if cuerpo:
        _roca(b, (0, .05, -.28), (.74, .50, .60), P1); _roca(b, (0, -.05, -.62), (.60, .46, .28), P2); _roca(b, (.02, -.12, .02), (.50, .40, .22), P3)
        for s in (1, -1): _roca(b, (s*.36, .02, -1.0), (.27, .30, .26), P2); _roca(b, (s*.38, -.10, -1.20), (.31, .38, .12), P1); b.ell((s*.72, .02, .22), (.27, .27, .25), T(P1), seg=16); b.ell((s*.72, .0, .40), (.25, .25, .10), T(MU), seg=16)
        _brazo(b, 1, *bi); _brazo(b, -1, *bd, dedo=dedo); r = random.Random(2)
        for i in range(7): x, z = r.uniform(-.5, .5), r.uniform(-.62, .0); b.tube([(x, -.50, z), (x+r.uniform(-.09, .09), -.52, z-.08), (x+r.uniform(-.1, .1), -.50, z-.17)], [.012, .016, .004], ti, seg=5, ref=(0, 1, 0)) if not espalda else None
    q = (0, 0, .78); _roca(b, q, (.60, .48, .48), P1); b.ell((0, .02, 1.20), (.60, .48, .15), T(MU), seg=26); [b.ell((.60*math.cos(a), .02+.46*math.sin(a), 1.13-.05*(i % 2)), (.13, .12, .12), T(MU2 if i % 2 else MU), seg=10) for i, a in enumerate(np.linspace(0, 2*pi, 14)[:-1])]
    for x, y, h in ((-.26, .05, .26), (.05, .12, .34), (.30, 0, .22)): b.tube([(x, y, 1.28), (x, y, 1.28+h*.5)], [.022, .018], T('#7A4426'), seg=6); b.tube([(x, y, 1.28+h*.35), (x, y, 1.28+h*1.15)], [.10, .006], T(MU2), seg=8)
    for s in (1, -1): b.ell((s*.61, 0, .74), (.09, .15, .16), T(P2), seg=12)
    if espalda: return
    if mochi:
        for s in (1, -1): b.tube([(s*.36, .10, .34), (s*.40, -.42, .22), (s*.42, -.52, -.12), (s*.46, -.30, -.46)], [(.065, .02)]*4, T('#C8302E'), seg=8, ref=(1, 0, 0))
        b.tube([(-.78, .52, .52), (.78, .52, .52)], [.12, .12], T('#2F6FE0'), seg=14, ref=(0, 1, 0)); _bulto(b, (0, .62, -.05), (.86, .18, .52), T('#C8302E'))
    b.ell((0, -.50, .66), (.11, .10, .09), T(P3), seg=14)
    for s in (1, -1):
        rz = .17 if ojos != 'susto' else .20; b.ell((s*.24, -.455, .86), (.155, .05, rz), bl, seg=24, rings=12)
        if ojos == 'feliz': b.tube([(s*.24-.10, -.515, .84), (s*.24, -.525, .93), (s*.24+.10, -.515, .84)], [.026]*3, ti, seg=8, ref=(0, 1, 0))
        else: b.ell((s*.24+mira[0], -.50, .85+mira[1]), (.075, .025, .10) if ojos != 'susto' else (.05, .025, .06), ti, seg=18); b.ell((s*.24-.025+mira[0], -.528, .89+mira[1]), (.024, .01, .03), bl, seg=10)
        d = dict(enojo=(.10, -.07), triste=(-.06, .09), normal=(.02, .02), susto=(-.02, .07), feliz=(.02, .02))[ojos]; b.tube([(s*.40, -.47, 1.04+d[0]), (s*.09, -.50, 1.04+d[1])], [.05, .045], T(MU2), seg=8, ref=(0, 1, 0))
        if ojos == 'triste': b.ell((s*.30, -.52, .70), (.035, .02, .05), T('#8FD8FF'), seg=10)
    z = .50
    if boca == 'abierta': b.ell((0, -.465, z-.02), (.20, .04, .12), plano('Boca golem', '#4A1030'), seg=24); b.box((-.05, -.505, z+.065), (.09, .02, .05), T('#FFF8DC')); b.box((.07, -.505, z+.06), (.08, .02, .05), T('#FFF8DC'))
    else: k = dict(recta=0, triste=.05, sonrisa=-.07, ruge=0)[boca]; b.tube([(-.20, -.475, z-k), (-.08, -.495, z+k*.6), (.08, -.495, z+k*.6), (.20, -.475, z-k)], [.020]*4, ti, seg=8, ref=(0, 1, 0))
    if barba: [b.ell((.42*math.sin(a), -.36-.06*math.cos(a), .42-.16*math.cos(a)-.05*(i % 2)), (.13, .11, .20), T(MU2 if i % 2 else MU), seg=12) for i, a in enumerate(np.linspace(-1.35, 1.35, 9))]
_UP = dict(bi=((1.16, -.1, .52), (1.00, -.2, 1.12)), bd=((-1.16, -.1, .52), (-1.00, -.2, 1.12)))
def golem(b, c): _golem(b, c, 'enojo')
def golem_up(b, c): _golem(b, c, 'enojo', 'abierta', **_UP)
def golem_nariz(b, c): _golem(b, c, 'normal', 'recta', bd=((-1.12, -.30, .12), (-.52, -.62, .52)), mira=(-.03, -.05))
def golem_susto(b, c): _golem(b, c, 'susto', 'abierta')
def golem_dedo(b, c): _golem(b, c, 'normal', 'recta', bd=((-.95, -.4, .1), (-.55, -.85, .12)), dedo=1)
def golem_cara(b, c): _golem(b, c, 'triste', 'triste')
def golem_cara_a(b, c): _golem(b, c, 'triste', 'abierta')
def golem_triste(b, c): _golem(b, c, 'triste', 'triste')
def golem_mochila(b, c): _golem(b, c, 'feliz', 'sonrisa', mochi=1)
def golem_mochila_a(b, c): _golem(b, c, 'feliz', 'abierta', mochi=1)
def golem_saluda(b, c): _golem(b, c, 'feliz', 'abierta', mochi=1, bd=((-1.16, -.1, .52), (-1.10, -.2, 1.10)))
def golem_papa(b, c): _golem(b, c, 'normal', 'recta', barba=1)
def golem_papa_a(b, c): _golem(b, c, 'normal', 'abierta', barba=1)
def golem_esp(b, c): _golem(b, c, espalda=1); _bulto(b, (0, -.62, -.05), (.62, .30, .56), T('#C8302E')); _bulto(b, (0, -.90, -.22), (.42, .12, .26), T('#8E1F2B')); b.tube([(-.62, -.62, .56), (.62, -.62, .56)], [.13, .13], T('#2F6FE0'), seg=14, ref=(0, 1, 0))
def golem_caido(b, c):   # tumbado de lado a lado
    q = MB(); _golem(q, c, 'susto', 'abierta', cuerpo=1, **_UP); o = len(b.v); R = Matrix.Rotation(-pi/2, 3, 'Y')
    for v in q.v: b.v.append(tuple(R@Vector(v)))
    b.w += q.w; b.uv += q.uv; b.f += [tuple(o+i for i in f) for f in q.f]; b.mi += [b.mat(q.mats[m]) for m in q.mi]
def montana(b, c):
    g = T('#6E8F5E'); r = random.Random(3); b.tube([(0, 0, -1.2), (0, 0, -.2), (.06, 0, .7), (.10, 0, 1.15)], [2.6, 1.7, .72, .20], g, seg=26, ref=(0, 1, 0)); b.tube([(-1.5, .4, -1.2), (-1.4, .4, .1)], [1.5, .15], T('#5E7F52'), seg=20, ref=(0, 1, 0)); b.tube([(1.6, .4, -1.2), (1.5, .4, .3)], [1.6, .15], T('#5E7F52'), seg=20, ref=(0, 1, 0)); b.tube([(.075, -.02, .88), (.10, -.02, 1.19)], [.50, .20], T('#F4F1FA'), seg=20, ref=(0, 1, 0))
# ------------------------------------------------------------ objetos
PL = lambda c: plano('Plano '+c, c)
def _pinta(b, x, z, y=-.2, s=1.): b.ell((x, y, z), (.05*s, .02, .07*s), plano('Ojo lapiz', '#210062'), seg=12); b.ell((x-.015*s, y-.02, z+.025*s), (.016*s, .008, .02*s), plano('Avatar', '#FFFFFF'), seg=8)
def dino(b, c):   # sandwich con forma de dinosaurio
    for y, k, e in ((.12, '#C9803A', 1.12), (.03, '#7CC04A', 1.30), (-.04, '#F0566E', 1.14), (-.14, '#F3CF8E', .92)):
        m = T(k); b.ell((0, y, -.05), (.50*e, .06, .32*e), m, seg=26); b.tube([(-.35, y, .02), (-.58, y, .30), (-.62, y, .52)], [(.17*e, .06), (.13*e, .06), (.11*e, .06)], m, seg=14, ref=(1, 0, 0)); b.ell((-.74, y, .58), (.22*e, .06, .14*e), m, seg=18); b.tube([(.38, y, -.02), (.72, y, -.10), (.98, y, .08)], [(.17*e, .06), (.10*e, .06), (.02, .04)], m, seg=12, ref=(1, 0, 0)); [b.tube([(x, y, -.2), (x, y, -.52)], [(.11*e, .06), (.10*e, .06)], m, seg=10, ref=(1, 0, 0)) for x in (-.24, .24)]
    _pinta(b, -.78, .63, -.19); b.tube([(-.92, -.19, .54), (-.82, -.20, .50), (-.70, -.19, .53)], [.014]*3, plano('Ojo lapiz', '#210062'), seg=6, ref=(0, 1, 0))
def galleta(b, c): disco(b, 0, .5, T('#D9964A'), .10); [b.ell((.30*math.cos(i*2.1)*(.4+.6*(i % 2)), -.09, .30*math.sin(i*2.1)*(.4+.6*(i % 2))), (.07, .04, .06), T('#5A2B1A'), seg=10) for i in range(7)]
def _caracol(b, s):
    m = T('#E9C98F'); b.tube([(-s*.55, 0, -.32), (0, 0, -.34), (s*.45, 0, -.28), (s*.60, 0, .08)], [.07, .14, .14, .13], m, seg=14); b.ell((-s*.08, 0, .06), (.38, .24, .38), T('#C8623A'), seg=26); P_ = [(-s*.08+s*(.04+.030*i)*math.cos(i*.62), -.235+.004*i, .06+(.04+.030*i)*math.sin(i*.62)) for i in range(10)]; b.tube(P_, [.03]*10, T('#8E3F24'), seg=6, ref=(0, 1, 0))
    for q in (.52, .68): b.tube([(s*q, -.04, .12), (s*(q+.03), -.08, .38)], [.025, .02], m, seg=6); _pinta(b, s*(q+.03), .40, -.11, .9)
def caracol(b, c): _caracol(b, 1)
def caracol2(b, c): _caracol(b, -1)
def roca(b, c): _bulto(b, (0, 0, 0), (.5, .42, .38), T('#8E8A9C')); _bulto(b, (-.10, -.12, .14), (.30, .28, .24), T('#A6A2B4'))
def yunque(b, c):
    m = T('#4A4F68'); m2 = T('#5F6582'); b.box((0, 0, -.36), (.85, .5, .16), m); b.tube([(0, 0, -.32), (0, 0, .02)], [(.26, .18), (.30, .2)], m, seg=16, ref=(1, 0, 0)); _bulto(b, (.05, 0, .16), (.50, .26, .19), m2); b.tube([(-.40, 0, .18), (-.85, 0, .24)], [.17, .02], m2, seg=14, ref=(0, 1, 0))
    r = T('#E8475E'); b.box((.05, 0, .16), (.12, .56, .42), r); [b.tube([(.05, -.05, .38), (.05+s*.22, -.05, .52), (.05+s*.24, -.05, .36), (.05, -.05, .38)], [.03, .05, .05, .03], r, seg=8, ref=(0, 1, 0)) for s in (1, -1)]
def silla(b, c): m = T('#D98F4E'); b.box((0, 0, 0), (.62, .60, .07), m); [b.box((x*.26, y*.25, -.30), (.07, .07, .56), T('#A8703E')) for x in (1, -1) for y in (1, -1)]; b.box((0, .28, .42), (.62, .06, .66), m)
def silla_rota(b, c): r = random.Random(1); [b.box((r.uniform(-.6, .6), r.uniform(-.3, .3), .02+.04*(i % 3)), (r.uniform(.3, .6), .08, .07), T('#D98F4E' if i % 2 else '#A8703E'), rot=Matrix.Rotation(r.uniform(-1.4, 1.4), 3, 'Z')@Matrix.Rotation(r.uniform(-.25, .25), 3, 'Y')) for i in range(9)]
astillas = silla_rota
def charco(b, c): b.ell((0, 0, 0), (1, .55, .012), T('#5DB4E4'), seg=40); [b.tube([(q*math.cos(a), .55*q*math.sin(a), .016) for a in np.linspace(0, 2*pi, 40)], [.014]*40, PL('#CDEBFA'), seg=5, ref=(0, 0, 1)) for q in (.55, .85)]
def burbujas(b, c): r = random.Random(6); [b.ell((r.uniform(-.7, .7), 0, r.uniform(-.9, .9)), ((lambda q: (q, q*.5, q))(r.uniform(.04, .13))), PL('#D8F3FF'), seg=14) for i in range(12)]
def pez(b, c): b.ell((0, 0, 0), (.50, .12, .28), T('#F2A03C'), seg=22); b.poly([(.42, 0, 0), (.78, 0, .28), (.68, 0, 0), (.78, 0, -.28)], T('#E8743C')); _pinta(b, -.26, .06, -.12); b.box((-.02, -.10, 0), (.08, .05, .44), T('#FFFFFF'))
def globo(b, c): b.ell((0, 0, .25), (.42, .38, .50), T('#E8475E'), seg=24); b.ell((-.14, -.34, .42), (.09, .03, .13), PL('#FFC9D2'), seg=12); b.tube([(0, 0, -.26), (.05, 0, -.6), (-.04, 0, -1.0)], [.012]*3, PL('#FFFFFF'), seg=5)
def gotas(b, c): r = random.Random(3); [b.tube([(x, 0, z), (x, 0, z+.16)], [.05, .008], T('#8FD8FF'), seg=8) for x, z in ((r.uniform(-.6, .6), r.uniform(-.6, .6)) for _ in range(9))]
def nube(b, c): [b.ell((x, .1*(i % 2), z), (r_, r_*.6, r_*.75), PL('#FFFFFF'), seg=18) for i, (x, z, r_) in enumerate(((-.6, 0, .35), (-.2, .16, .46), (.28, .10, .42), (.68, -.02, .30), (0, -.10, .5)))]
def paloma(b, c): m = T('#A9AEC4'); b.ell((0, 0, -.06), (.42, .24, .26), m, seg=20); b.ell((-.34, -.02, .22), (.18, .16, .18), T('#7F86A6'), seg=18); b.tube([(-.50, -.04, .20), (-.64, -.04, .17)], [.05, .008], T('#F2A03C'), seg=8); _pinta(b, -.38, .27, -.19, 1.1); [b.poly([(.05, s*.16, .06), (.30, s*.42, .52), (.42, s*.38, .10)], T('#8D93B0')) for s in (1, -1)]; b.poly([(.36, 0, -.02), (.72, -.1, .08), (.72, .1, -.06)], T('#7F86A6'))
def salpica(b, c): [b.tube([(q*math.cos(a)*.35, q*math.sin(a)*.2, -.5), (q*math.cos(a)*.7, q*math.sin(a)*.4, .3+.2*(i % 3)), (q*math.cos(a), q*math.sin(a)*.5, .1+.2*(i % 3))], [.09, .07, .02], T('#8FD8FF'), seg=8) for i in range(12) for a, q in [(i*pi/6, .8+.2*(i % 2))]]
def puerta(b, c): b.box((0, 0, 0), (.95, .10, 1.9), T('#C8453A')); [b.box((0, -.06, z), (.62, .03, .62), T('#A8332C')) for z in (.42, -.42)]; b.ell((.34, -.12, -.02), (.06, .06, .06), T('#FFCB35'))
def copa(b, c): b.tube([(0, .1, -1.6), (0, .1, -.3)], [.20, .15], T('#7A4426'), seg=12); [b.ell((x, y, z), (r_, r_*.8, r_*.85), T('#4F9C50' if i % 2 else '#5FB05C'), seg=18) for i, (x, y, z, r_) in enumerate(((-.62, .2, .1, .52), (.62, .2, .08, .54), (0, .45, .5, .66), (-.40, .35, .62, .45), (.45, .35, .60, .46), (0, .1, -.30, .50)))]
def peluca(b, c): m = T('#7A5A3C'); b.ell((0, 0, 0), (.50, .44, .24), m, seg=24); [b.ell((.44*math.cos(a), .38*math.sin(a), -.12), (.15, .14, .12), m, seg=10) for a in np.linspace(0, 2*pi, 10)[:-1]]; b.tube([(-.3, -.36, .06), (0, -.44, .18), (.36, -.32, .10)], [.05, .07, .02], T('#5F442B'), seg=8)
def polvillo(b, c): r = random.Random(2); [b.ell((r.gauss(0, .3), 0, r.gauss(0, .22)), (.035, .03, .035), PL('#F2CF9A' if i % 2 else '#FFCB35'), seg=8) for i in range(34)]
def cuchara(b, c): m = T('#C9CED9'); b.tube([(0, 0, -.6), (0, 0, .2)], [.05, .04], m, seg=10); b.ell((0, 0, .42), (.17, .06, .25), m, seg=18)
def cuchara2(b, c): m = T('#C9CED9'); t_ = np.linspace(0, 5.5, 34); b.tube([(.05*x*math.sin(x*2.1), 0, -.6+.20*x) for x in t_], [.045]*34, m, seg=8, ref=(0, 1, 0)); b.ell((.05*5.5*math.sin(11.5), 0, .68), (.17, .06, .22), m, seg=18)
def _camion(b, z=0): m = T('#D9483F'); b.box((-.25, 0, .30), (2.0, .85, .85), m); b.box((1.0, 0, .18), (.62, .82, .62), T('#C8302E')); b.box((1.12, -.42, .28), (.34, .03, .30), T('#BFE0F0')); b.box((-.25, 0, -.18), (2.9, .8, .14), T('#33304A')); b.tube([(-1.2, -.3, .85), (.6, -.3, .92)], [.05, .05], T('#E9E3F2'), seg=8); txtw = 1
def camion(b, c): _camion(b); [b.ell((x, -.42, -.34), (.24, .09, .24), T('#33304A'), seg=20) or b.ell((x, -.50, -.34), (.10, .04, .10), T('#C9CED9'), seg=14) for x in (-.8, .95)]; txt(c, 'FIRE TRUCK', (-.25, -.47, .30), .24, '#FFFFFF')
def camion_roto(b, c): _camion(b); [b.ell((x, -.75, -.42), (.24, .24, .08), T('#33304A'), seg=20) for x in (-1.3, 1.5)]; txt(c, 'FIRE TRUCK', (-.25, -.47, .30), .24, '#FFFFFF'); [b.ell((1.2+.1*i, 0, .75+.24*i), (.14+.05*i,)*3, PL('#D8D3E2'), seg=12) for i in range(4)]
def mochila_ab(b, c): m = T('#C8302E'); b.tube([(math.cos(a)*.80, math.sin(a)*.5, .30) for a in np.linspace(0, 2*pi, 30)], [.10]*30, m, seg=10, ref=(0, 0, 1)); b.tube([(0, 0, -.5), (0, 0, .28)], [(.72, .44), (.80, .5)], m, seg=30, ref=(1, 0, 0), round_ends=(True, False)); b.ell((0, 0, .27), (.74, .44, .03), PL('#2A0F2E'), seg=30); [b.box((s*.3, -.52, -.1), (.12, .05, .5), T('#6B3A20')) for s in (1, -1)]; [b.ell((x, y, .30), (.16, .12, .12), T('#8E8A9C'), seg=12) for x, y in ((-.35, .1), (.2, .16), (.4, -.1), (-.1, -.18))]
def bolos(b, c): [(b.ell((x, y, z), (.26,)*3, T(k), seg=22), [b.ell((x+dx, y-.245, z+dz), (.03, .02, .03), PL('#1B1540'), seg=8) for dx, dz in ((-.05, .08), (.05, .08), (0, 0))]) for x, y, z, k in ((-.54, 0, 0, '#2F6FE0'), (0, 0, 0, '#8E4FC0'), (.54, 0, 0, '#2F8F5B'), (-.27, .05, .45, '#E8475E'), (.27, .05, .45, '#F2A03C'), (0, .1, .9, '#33304A'))]
def nev_puerta(b, c): m = T('#DDE8F4'); b.box((0, 0, 0), (.8, .08, 1.5), m); b.box((0, -.05, 0), (.70, .03, 1.38), T('#EAF2FA')); b.box((.28, -.10, .05), (.05, .06, .45), T('#8D93A8')); b.box((-.15, -.08, .35), (.16, .02, .16), T('#F2B632')); b.box((-.05, -.08, .10), (.18, .02, .14), T('#E8475E'))
def papelin(b, c): b.box((0, 0, 0), (.8, .03, .95), PL('#FFFDF2')); [b.box((0, -.02, .28-.14*i), (.58, .01, .03), PL('#7A86C8')) for i in range(5)]
def nota_papa(b, c): b.box((0, 0, 0), (1.45, .04, 1.30), PL('#FFFDF2')); [txt(c, s_, (0, -.04, z), q, k) for s_, z, q, k in (('If you are', .44, .16, '#1C3FA8'), ('reading this,', .24, .16, '#1C3FA8'), ('you took it off', -.02, .16, '#1C3FA8'), ('TOO SOON.', -.28, .21, '#D22B3C'), ('- Dad', -.52, .13, '#1C3FA8'))]
def cel_1m(b, c): _cel(b, c, ((.20, '1,000,000', .19, '#E8294B'), (-.08, 'VIEWS', .20, AZ_)))
def cel_50m(b, c): _cel(b, c, ((.20, '50,000,000', .17, '#E8294B'), (-.08, 'VIEWS', .20, AZ_)), fondo='#FFF1A8')
def forzudo(b, c): b.ell((0, 0, 0), (.42, .38, .42), T('#F6F0FB'), seg=24); b.ell((0, .04, .24), (.42, .36, .22), T('#1B1526'), seg=20); [b.tube([(s*.23, -.37, .06), (s*.15, -.39, .0), (s*.07, -.38, .06)], [.02]*3, plano('Ojo lapiz', '#210062'), seg=6, ref=(0, 1, 0)) for s in (1, -1)]; b.ell((0, -.38, -.18), (.10, .03, .07), PL('#4A1030'), seg=14); [b.tube([(s*.17, -.42, -.06), (s*.20, -.40, -.30)], [.035, .05], T('#8FD8FF'), seg=8) for s in (1, -1)]
def crono_9(b, c): OB_().crono(b, c, '9:00')
def OB_(): import objetos; return objetos
def med_1(b, c): OB_().medalla(b, c, '1')
def ajedrez(b, c): b.box((0, 0, 0), (1.0, 1.0, .06), T('#6B3A20')); [b.box((-.42+.12*i, -.42+.12*j, .035), (.12, .12, .01), PL('#FFF3D0' if (i+j) % 2 else '#8A5A34')) for i in range(8) for j in range(8)]; [(b.tube([(x, y, .04), (x, y, .24)], [.055, .03], T(k), seg=10), b.ell((x, y, .28), (.05,)*3, T(k), seg=10)) for x, y, k in ((-.3, -.3, '#FFF6E4'), (0, -.42, '#FFF6E4'), (.3, -.18, '#FFF6E4'), (-.18, .3, '#33202A'), (.18, .42, '#33202A'), (.42, .18, '#33202A'))]
def _estatua(b, c, s_):
    o = T('#E0A92E'); g = T('#A8A3B8'); b.box((0, 0, -1.05), (1.3, 1.0, .75), g); b.box((0, 0, -.64), (1.5, 1.15, .12), g); txt(c, s_, (0, -.54, -1.04), .30, '#4A3FA0'); [b.tube([(q*.12, 0, -.58), (q*.12, 0, -.15)], [.10, .10], o, seg=12) for q in (1, -1)]; b.tube([(0, 0, -.2), (0, 0, .32)], [.25, .22], o, seg=18); b.ell((0, 0, .68), (.36, .34, .36), o, seg=26); [b.tube([(q*.22, 0, .26), (q*.44, 0, .50), (q*.40, 0, .92)], [.08, .075, .09], o, seg=10) for q in (1, -1)]; b.box((0, 0, 1.12), (.55, .4, .36), o); [b.ell((q*.13, -.33, .72), (.04, .02, .07), T('#8A5A18'), seg=10) for q in (1, -1)]; b.poly([(.05, -.26, .28), (-.09, -.26, .06), (.0, -.26, .08), (-.04, -.26, -.12), (.10, -.26, .12), (.01, -.26, .11)], T('#8A5A18'))
def estatua(b, c): _estatua(b, c, 'HERO')
def estatua_t(b, c): _estatua(b, c, 'TURTLE')
def flor(b, c): b.tube([(0, 0, -.7), (.03, 0, 0)], [.03, .03], T('#4F9C50'), seg=8); [b.ell((.03+.20*math.cos(a), 0, .15+.20*math.sin(a)), (.13, .05, .13), T('#FF6FA3'), seg=14) for a in np.linspace(0, 2*pi, 7)[:-1]]; b.ell((.03, -.03, .15), (.12, .06, .12), T('#FFCB35'), seg=14); b.ell((.14, 0, -.35), (.13, .03, .06), T('#4F9C50'), seg=10)
def flor_plana(b, c): b.ell((0, 0, 0), (.55, .30, .015), T('#FF6FA3'), seg=26); b.ell((0, 0, .015), (.18, .12, .015), T('#FFCB35'), seg=16); b.tube([(.4, 0, 0), (.8, 0, -.05)], [(.03, .01)]*2, T('#4F9C50'), seg=6)
def yeso(b, c): m = T('#FFFFFF'); b.tube([(0, 0, -.5), (0, 0, .15)], [.22, .25], m, seg=18); [b.tube([(-.16+.16*i, 0, .15), (-.18+.18*i, 0, .48)], [.09, .08], m, seg=10) for i in range(3)]; [b.box((0, -.23, z), (.42, .03, .02), PL('#D9CFE8')) for z in (-.35, -.2, -.05)]
reloj_8 = lambda b, c: _reloj(b, c, 7, 55)
reloj_10 = lambda b, c: _reloj(b, c, 10, 0)
reloj_3 = lambda b, c: _reloj(b, c, 3, 0)
def muro(b, c): b.box((0, 0, 0), (2.5, .22, 2.4), T('#B9B2C6')); b.box((0, -.13, .45), (1.7, .20, .07), T('#8A5A34')); [b.box((-.6+.4*i, -.16, .62), (.22, .18, .26), T(k)) for i, k in enumerate(('#C8302E', '#2F6FE0', '#D9A227', '#2F8F5B'))]
def pasaje(b, c): b.box((0, .1, 0), (2.4, .02, 2.4), PL('#1B1030')); b.poly([(-.95, .07, 1.0), (.95, .07, 1.0), (.95, .07, -1.18), (-.95, .07, -1.18)], PL('#FFC86B')); b.poly([(-.7, .05, .75), (.7, .05, .75), (.7, .05, -1.18), (-.7, .05, -1.18)], PL('#FFE3A3'))
def casita(b, c): b.box((0, 0, -.2), (1.3, 1.0, 1.0), T('#F6D98A')); b.poly([(-.8, -.6, .3), (.8, -.6, .3), (0, -.6, 1.0)], T('#D9683C')); b.poly([(-.8, -.6, .3), (0, -.6, 1.0), (0, .6, 1.0), (-.8, .6, .3)], T('#D9683C')); b.poly([(.8, -.6, .3), (.8, .6, .3), (0, .6, 1.0), (0, -.6, 1.0)], T('#C0562E')); b.box((0, -.52, -.42), (.3, .04, .55), T('#C8453A')); [b.box((x, -.52, 0), (.26, .04, .3), T('#BFE0F0')) for x in (-.4, .4)]
def techo(b, c): b.poly([(-1, -.5, 0), (1, -.5, 0), (.7, 0, .6), (-.7, 0, .6)], T('#D9683C')); b.poly([(-1, .5, 0), (-.7, 0, .6), (.7, 0, .6), (1, .5, 0)], T('#C0562E')); b.box((.4, 0, .6), (.2, .2, .4), T('#A8433A'))
def estrella(b, c):
    for r_, y, k in ((1.0, .06, '#FF7A2E'), (.74, 0, '#FFD23C'), (.44, -.06, '#FFFFFF')): b.poly([((r_ if i % 2 else r_*.52)*math.cos(i*pi/11), y, (r_ if i % 2 else r_*.52)*math.sin(i*pi/11)) for i in range(22)], PL(k))
def estrellitas(b, c): [b.poly([(x+(.17 if i % 2 else .07)*math.cos(i*pi/5+.3), y, z+(.17 if i % 2 else .07)*math.sin(i*pi/5+.3)) for i in range(10)], PL('#FFD23C')) for x, y, z in ((-.6, 0, 0), (-.2, -.2, -.10), (.25, -.2, -.08), (.62, 0, .04), (0, .2, .12))]
def baguette(b, c): OB_2('pan')(b, c)
def OB_2(n): return OBJS_[n]
def ladrillos(b, c): r = random.Random(7); [b.box((r.uniform(-.9, .9), r.uniform(-.3, .3), r.uniform(-.4, .5)), (.30, .16, .15), T('#C8623A' if i % 3 else '#E0A58A'), rot=Matrix.Rotation(r.uniform(-1.5, 1.5), 3, 'Y')) for i in range(20)]
def _etiq(b, c, doble=0): b.box((0, 0, 0), (1.5, .04, .95), PL('#FFFFFF')); [b.box((0, -.025, z), (1.5, .01, .03), PL('#C8302E')) for z in (.43, -.43)]; [b.ell((x, -.03, z), (.035, .02, .035), T('#8D93A8'), seg=10) for x in (-.68, .68) for z in (.36, -.36) if not (doble and x > 0 and z > 0)]
def etiqueta1(b, c): _etiq(b, c); txt(c, '1000 KG', (0, -.05, 0), .32, '#C8302E')
def etiqueta1b(b, c): _etiq(b, c, 1); txt(c, '1000 KG', (0, -.05, -.05), .30, '#C8302E'); b.poly([(.76, -.04, .10), (.76, -.04, .49), (.30, -.04, .49)], PL('#E9C98F')); b.poly([(.76, -.05, .10), (.30, -.05, .49), (.34, -.10, .14)], PL('#D9D2E4'))
def etiqueta2(b, c): b.box((0, 0, 0), (1.55, .04, 1.05), PL('#EBCF9A')); [b.ell((x, -.022, z), (.08, .006, .06), PL('#D6B57A'), seg=12) for x, z in ((-.6, .3), (.5, -.38), (.62, .2), (-.3, -.42))]; [txt(c, s_, (0, -.04, z), q, k) for s_, z, q, k in (('PROPERTY OF', .30, .15, '#6B3A20'), ('TOBY', .0, .36, '#2F6FE0'), ('FIRST GRADE', -.32, .15, '#6B3A20'))]
def arbolito(b, c): b.tube([(0, 0, -.6), (0, 0, -.2)], [.08, .07], T('#7A4426'), seg=8); [b.tube([(0, 0, z), (0, 0, z+.5)], [r_, .02], T(MU2), seg=12) for z, r_ in ((-.3, .36), (0, .28), (.25, .20))]
def bici_rota(b, c): [b.tube([(x+.28*math.cos(a), -.05, .05+.28*math.sin(a)*q) for a in np.linspace(0, 2*pi, 22)], [.035]*22, T('#33304A'), seg=8, ref=(0, 1, 0)) for x, q in ((-.7, .5), (.75, .8))]; b.tube([(-.4, 0, .05), (.0, 0, .22), (.1, -.1, .02), (.5, 0, .25)], [.04]*4, T('#E8475E'), seg=8); b.box((.1, -.1, .32), (.25, .12, .06), T('#33202A'), rot=Matrix.Rotation(.7, 3, 'Y'))
def mochilon_10(b, c): _mochila(b, c, "10,000 KG", .118)
def b_suscribe(b, c):
    for r, y, k in ((.33, .02, '#FFFFFF'), (.27, -.05, '#E8294B')): b.tube([(-.62, y, 0), (.62, y, 0)], [r, r], T(k), seg=26)
    txt(c, 'SUBSCRIBE', (0, -.335, 0), .25, '#FFFFFF')
def cuaderno(b, c): b.box((0, 0, 0), (.8, .14, 1.0), T('#8A5A34')); b.box((.04, 0, 0), (.78, .10, .94), PL('#FFF6E0')); b.box((0, -.075, .15), (.5, .01, .22), PL('#EBCF9A')); b.box((-.36, 0, 0), (.09, .16, 1.0), T('#6B3A20'))
def cuaderno_ab(b, c):
    b.box((0, .04, 0), (1.9, .05, 1.16), T('#8A5A34')); [b.box((s*.46, 0, 0), (.90, .04, 1.08), PL('#FFF6E0')) for s in (1, -1)]; b.box((0, -.025, 0), (.02, .01, 1.08), PL('#D6B57A'))
    for i, (q, w) in enumerate((('Day 1', '10 kg'), ('Year 1', '80 kg'), ('Year 3', '300 kg'), ('Year 6', '600 kg'), ('Year 10', '1000 kg'))): z = .36-.18*i; txt(c, q, (-.46, -.04, z), .13, '#1C3FA8'); txt(c, w, (.46, -.04, z), .13, '#D22B3C')
def mancuerna(b, c): m = T('#4A4F68'); b.tube([(-.35, 0, 0), (.35, 0, 0)], [.06, .06], T('#C9CED9'), seg=12); [b.tube([(s*.34, 0, 0), (s*.46, 0, 0)], [r_, r_], m, seg=24, round_ends=(False, False)) or b.tube([(s*.47, 0, 0), (s*.57, 0, 0)], [r_*.75, r_*.75], T('#5F6582'), seg=24, round_ends=(False, False)) for s, r_ in ((1, .30), (-1, .30))]
def bascula(b, c): b.box((0, 0, 0), (1.0, .8, .16), T('#E9EDF6')); b.box((0, -.41, 0), (.4, .02, .10), PL('#1B1540')); b.box((0, 0, .09), (.85, .65, .02), T('#8D93A8'))
def bascula_dice(b, c): b.box((0, 0, 0), (1.6, .08, 1.0), T('#E9EDF6')); b.box((0, -.05, 0), (1.42, .03, .82), PL('#16351F')); [txt(c, q, (0, -.08, z), .20, '#7CFF8A') for q, z in (('ONE AT', .24), ('A TIME,', 0), ('PLEASE', -.24))]
def bascula_rota(b, c): b.box((-.32, 0, .05), (.62, .8, .14), T('#E9EDF6'), rot=Matrix.Rotation(.35, 3, 'Y')); b.box((.34, 0, .05), (.62, .8, .14), T('#E9EDF6'), rot=Matrix.Rotation(-.4, 3, 'Y')); t_ = np.linspace(0, 6, 40); b.tube([(.07*math.cos(x*2.5), -.45+.07*math.sin(x*2.5), .05+.07*x) for x in t_], [.018]*40, T('#8D93A8'), seg=6, ref=(0, 1, 0))
def balancin(b, c): b.box((0, 0, 0), (2.9, .34, .09), T('#E8475E')); [b.box((s*1.32, 0, .06), (.40, .40, .06), T('#2F6FE0')) for s in (1, -1)]; [b.tube([(s*.95, 0, .02), (s*.95, 0, .34)], [.03, .03], T('#C9CED9'), seg=8) for s in (1, -1)]; b.tube([(0, 0, -.62), (0, 0, -.05)], [.34, .10], T('#FFCB35'), seg=20)
def tierra(b, c): b.ell((0, 0, 0), (1, .6, 1), T('#3E8FE0'), seg=40, rings=24); [b.ell((x, -.60*math.sqrt(max(.02, 1-x*x-z*z))+.03, z), (rx, .06, rz), T('#5FB05C'), seg=16) for x, z, rx, rz in ((-.4, .35, .30, .24), (-.25, .05, .16, .22), (.35, .2, .26, .30), (.45, -.3, .2, .22), (-.35, -.45, .2, .2))]; [b.ell((x, -.62*math.sqrt(max(.02, 1-x*x-z*z)), z), (.24, .04, .05), PL('#FFFFFF'), seg=12) for x, z in ((0, .62), (.3, -.05), (-.55, -.12), (.05, -.62))]
def _zap(b, corte):
    m = T('#2F6FE0'); b.tube([(-.55, 0, -.22), (.60, 0, -.22)], [(.30, .09), (.30, .09)], T('#FFFFFF'), seg=20, ref=(0, 1, 0))
    if corte: [b.tube([(x, -.30, -.18), (x, 0, .10), (x, .30, -.18)], [.05]*3, m, seg=10, ref=(1, 0, 0)) for x in (-.35, .30)]
    else: _bulto(b, (.18, 0, -.02), (.50, .29, .17), m); _bulto(b, (-.32, 0, .12), (.27, .29, .30), m); b.poly([(-.05, -.31, .10), (.12, -.31, .10), (.0, -.31, -.10), (-.12, -.31, -.10)], PL('#FFCB35')); [b.tube([(.0+.10*i, -.16, .19-.035*i), (.0+.10*i, .16, .19-.035*i)], [.025]*2, PL('#FFFFFF'), seg=6) for i in range(3)]
def zapato(b, c): _zap(b, 0)
def sandalia(b, c): _zap(b, 1)
def isla(b, c): b.ell((0, 0, -.35), (1.5, .7, .42), T('#EBCF9A'), seg=36); b.ell((0, 0, -.12), (1.15, .5, .30), T('#5FA84A'), seg=30); b.tube([(.1, 0, 0), (.22, 0, .6), (.45, 0, 1.15)], [.11, .09, .07], T('#A8703E'), seg=12); [b.tube([(.45, 0, 1.15), (.45+.42*math.cos(a), -.12, 1.28+.12*math.sin(a)), (.45+.78*math.cos(a), -.12, .98+.22*math.sin(a))], [(.09, .04), (.13, .04), (.01, .01)], T('#4F9C50'), seg=8, ref=(0, 1, 0)) for a in (0, .8, 1.6, 2.4, 3.14)]; [b.ell((.40+x, -.10, 1.05), (.08,)*3, T('#7A4426'), seg=12) for x in (0, .13)]; b.box((-.55, 0, .30), (.45, .4, .4), T('#F6D98A')); b.poly([(-.85, -.25, .5), (-.25, -.25, .5), (-.55, -.25, .85)], T('#D9683C'))
def _tan(b, k, k2): b.box((0, 0, 0), (1.5, .8, .30), T(k)); b.tube([(-.72, -.36, -.20), (.72, -.36, -.20)], [.19, .19], T('#33304A'), seg=16); [b.ell((x, -.56, -.20), (.12, .03, .12), T('#8D93A8'), seg=14) for x in (-.6, -.2, .2, .6)]; _bulto(b, (-.05, 0, .32), (.44, .34, .20), T(k2)); b.tube([(.3, 0, .34), (1.05, 0, .42)], [.07, .065], T(k2), seg=12); b.ell((1.05, 0, .42), (.06, .09, .09), T('#33304A'), seg=12); b.ell((-.05, -.05, .54), (.14, .14, .05), T(k), seg=14)
def tanque(b, c): _tan(b, '#5FA84A', '#4B8C3C')
def tanque2(b, c): _tan(b, '#E8A93C', '#C98B2C')
def tanque3(b, c): _tan(b, '#D9604F', '#B8453A')
def golem_a(b, c): _golem(b, c, 'enojo', 'abierta')
if os.environ.get('HISTORIA', '').startswith(('luna', 'clon')): exec(open(next(q+'/luna_cosas.py' for q in __import__('sys').path if os.path.exists(q+'/luna_cosas.py'))).read())
import objetos as _ob
OBJS_ = {n: getattr(_ob, n) for n in dir(_ob) if callable(getattr(_ob, n)) and not n.startswith('_')}; OBJS_.update(OBJS)
_no = {'PL', 'OB_', 'OB_2', 'L_'}
OBJS = dict(OBJS_); OBJS.update({k: v for k, v in list(globals().items()) if k not in _antes and callable(v) and not k.startswith('_') and k not in _no and not isinstance(v, type)})

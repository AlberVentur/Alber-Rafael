"""Objetos de «tu papa te entreno en secreto 10 años con una mochila de 1000 kilos»."""
import os
from mathutils import Matrix
_f = __file__; __file__ = os.path.join(os.path.dirname(os.path.abspath(_f)), '..', 'escuela2', 'x.py'); exec(open(os.path.join(os.path.dirname(__file__), 'cosas.py')).read()); __file__ = _f
def _bulto(b, c, r, m, seg=36):   # caja muy redondeada
    P = []; se = lambda v, e: math.copysign(abs(v)**e, v)
    for i in range(15): t = -pi/2+pi*i/14; t = max(-1.54, min(1.54, t)); P.append([(c[0]+r[0]*se(math.cos(t), .45)*se(math.cos(a), .5), c[1]+r[1]*se(math.cos(t), .45)*se(math.sin(a), .5), c[2]+r[2]*se(math.sin(t), .55)) for a in (2*pi*j/seg for j in range(seg))])
    o = len(b.v); b.grid(P, m); b.cap(o, seg, m, True); b.cap(o+14*seg, seg, m)
def _mochila(b, c, txt_=None, q_=.150):   # el bolsillo mira a -y
    m = T('#C8302E'); m2 = T('#8E1F2B'); cu = T('#6B3A20'); oro = T('#FFCB35'); _bulto(b, (0, 0, 0), (.62, .40, .80), m); _bulto(b, (0, -.36, -.30), (.46, .18, .36), m2); [_bulto(b, (s*.62, -.02, -.34), (.16, .26, .34), m2) for s in (1, -1)]; _bulto(b, (0, -.06, .66), (.58, .42, .22), m2)
    b.tube([(-.66, 0, .92), (0, 0, .96), (.66, 0, .92)], [.17, .19, .17], T('#2F6FE0'), seg=18, ref=(0, 1, 0)); [b.tube([(s*.40, 0, .945), (s*.44, 0, .945)], [.205, .205], cu, seg=18, ref=(0, 1, 0)) for s in (1, -1)]
    for s in (1, -1): b.box((s*.28, -.50, .40), (.11, .04, .52), cu); b.box((s*.28, -.53, .22), (.17, .04, .13), oro)
    if txt_: b.box((0, -.565, -.26), (.70, .03, .36), plano('Avatar', '#FFFFFF')); txt(c, txt_, (0, -.60, -.26), q_, '#C8302E')
def mochilon(b, c): _mochila(b, c)
def mochilon_kg(b, c): _mochila(b, c, '1000 KG')
def crater(b, c):
    r = random.Random(3); b.ell((0, 0, 0), (1.0, .78, .012), plano('Crater a', '#5A2B2A'), seg=40); b.ell((0, 0, .008), (.80, .60, .012), plano('Crater b', '#35143A'), seg=40)
    for i in range(11):
        a = i*2*pi/11+r.uniform(-.12, .12); L = r.uniform(1.5, 2.3); p = [(math.cos(a+w)*q, .8*math.sin(a+w)*q) for q, w in ((.8, 0), (1.15, r.uniform(-.14, .14)), (1.45, r.uniform(-.12, .12)), (L, 0))]; n = (-math.sin(a), math.cos(a)); an = (.085, .055, .035, .002)
        for (x, y), (x2, y2), u, v in zip(p, p[1:], an, an[1:]): b.poly([(x+n[0]*u, y+n[1]*u, .010), (x-n[0]*u, y-n[1]*u, .010), (x2-n[0]*v, y2-n[1]*v, .010), (x2+n[0]*v, y2+n[1]*v, .010)], plano('Crater b', '#35143A'))
    for i in range(15): a = i*2*pi/15; s = r.uniform(.10, .20); q = r.uniform(.92, 1.08); b.box((q*math.cos(a), .80*q*math.sin(a), s*.35), (s*1.5, s*1.2, s), T('#C97A5A' if i % 3 else '#A85B48'), rot=Matrix.Rotation(r.uniform(-.5, .5), 3, 'X')@Matrix.Rotation(r.uniform(0, 3), 3, 'Z'))
def piedra(b, c): b.box((0, 0, 0), (1, .8, .7), T('#C97A5A'), rot=Matrix.Rotation(.5, 3, 'X')@Matrix.Rotation(.4, 3, 'Z'))
OBJS.update(mochilon=mochilon, mochilon_kg=mochilon_kg, crater=crater, piedra=piedra)
_he = PERS['heroe'][0]
PERS['heroe'] = ({k: v for k, v in _he.items() if k != 'ojeras'}, 1.); PERS['cargado'] = (dict(PERS['heroe'][0], mochila='#C8302E'), 1.)
PERS['nino'] = (dict(PERS['heroe'][0], H=.34, mochila='#C8302E'), 1.)
PERS['papa'] = (dict(H=.64, shirt='#3E5C4A', pants='#3B2F3F', long=1, hair=['corto'], hc='#2A1A14', sudadera='#E9DFC8'), 1.)

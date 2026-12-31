"""Mano de dibujo animado: palma pequena y redonda, tres dedos largos en abanico que nacen pegados a la palma y un pulgar que
cruza por delante. Las lineas interiores son arcos de tinta finos. Claves de forma por mano:
cierra (puno), curva (dedos doblados), onda (los dedos se mueven uno tras otro), indice (senalar).
Ejes de la mano: Z = dedos, -X = palma, pulgar hacia s*Y (s = 1 izquierda, -1 derecha)."""
import bpy, bmesh, math
from mathutils import Vector
from base import MB, plano, OUT
EM = 1.16   # tamano general
RB = .0345   # radio de la linea de la muneca
RP, HP, ZP = .0480, .0300, .0230   # palma: radio, medio grosor y altura del centro
RD = (.0215, .0222, .0215); LD = (.066, .076, .073); AB = (27, 1, -25); Y0 = (.032, .000, -.032)   # dedos: radio, largo, abanico y nacimiento (0 = junto al pulgar)
def _camino(b, W, P, R, piel, w, ref=(1, .2, .1)):
    o = len(b.v); b.tube([W+Vector(p) for p in P], R, piel, w, seg=14, ref=ref); b.cap(o, 14, piel, True); b.cap(len(b.v)-14, 14, piel)
def _dedo(b, W, s, k, est, piel, w):
    cu, puno = est; r = RD[k] if not puno else .0186
    if puno: P = [(-.026+.034*math.cos(math.radians(g)), s*(.039-.039*k), ZP+.016+.031*math.sin(math.radians(g))) for g in (0, 36, 72, 108, 144, 180)]+[(-.062, s*(.039-.039*k), ZP-.004)]
    else:
        P = [Vector((0, s*Y0[k]*.72, ZP+.012))]; ab = math.radians(AB[k])*s; th = math.radians(cu); P.append(P[0]+Vector((0, math.sin(ab), math.cos(ab)))*.030); ab *= max(.35, 1-abs(cu)/130)
        for i in range(5): a = th*(i+.6)/4.6; P.append(P[-1]+Vector((-math.sin(a), math.sin(ab)*math.cos(a), math.cos(a)*math.cos(ab)))*LD[k]/5)
    _camino(b, W, P, [r*.90, r*.96, r, r, r, r, r*.97], piel, w)
def _pulgar(b, W, s, est, piel, w):
    cu, puno = est
    if puno: P = [(-.040, s*.050, ZP-.026), (-.064, s*.042, ZP-.018), (-.083, s*.024, ZP-.010), (-.092, s*.004, ZP-.005), (-.093, -s*.014, ZP-.003)]
    else:
        P = [Vector((-.050, s*.022, ZP-.020))]; c = math.radians(cu)
        for i in range(4): a = math.radians(66-7*i); q = c*(i+1)/4; P.append(P[-1]+Vector((-math.sin(q)+.10, s*math.sin(a)*math.cos(q), math.cos(a)*math.cos(q)))*.0172)
    _camino(b, W, P, [.0212, .0222, .0226, .0224, .0212], piel, w)
def _palma(b, W, piel, w):
    """disco grueso de canto redondo"""
    pw = lambda x, e: math.copysign(abs(x)**e, x); G = []; n = 26
    for i in range(13):
        t = min(max(math.pi*i/12, .03), math.pi-.03); r = RP*pw(math.sin(t), .72); x = -HP*pw(math.cos(t), .80); G.append([W+Vector((x, r*math.cos(2*math.pi*j/n), ZP+r*1.02*math.sin(2*math.pi*j/n))) for j in range(n)])
    o = b.grid(G, piel, w); b.cap(o, n, piel, True); b.cap(o+12*n, n, piel)
def _arco(b, W, s, x, a0, a1, r, ti, w):
    b.tube([W+Vector((x, s*RP*.965*math.sin(math.radians(a0+(a1-a0)*i/14)), ZP+RP*.985*math.cos(math.radians(a0+(a1-a0)*i/14)))) for i in range(15)], [r]*15, ti, w, seg=6, ref=(1, 0, 0))
EST = {   # curvatura en grados de (dedo 0, 1, 2, pulgar), y si va en puno
 'base': [(10, 0), (7, 0), (10, 0), (6, 0)], 'cierra': [(0, 1)]*4, 'curva': [(80, 0), (86, 0), (92, 0), (42, 0)],
 'onda': [(-14, 0), (12, 0), (50, 0), (20, 0)], 'indice': [(2, 0), (0, 1), (0, 1), (0, 1)]}
def _malla(arms, est, piel):
    b = MB(); ti = plano('Tinta mano', OUT); N0 = 0
    for S, s in (('L', 1), ('R', -1)):
        W = arms[S][2]; w = [('hand.'+S, 1.0)]; q = est.get(S, 'base'); E = EST[q]; _palma(b, W, piel, w)
        D = (W-arms[S][1]).normalized(); b.ell(W-D*.037, (RB, RB, .0036), ti, [('fore.'+S, 1.0)], rot=D.to_track_quat('Z', 'Y').to_matrix(), seg=20, rings=6)   # linea de la muneca, sigue al brazo
        pu = E[1][1]; r = .0004 if q == 'cierra' else .0040
        for x in (-.0215, .0215): _arco(b, W, s, x*(.3 if q == 'cierra' else 1), (-60 if not pu else 14), 60, r, ti, w)   # donde nacen los dedos, por delante y por detras
        for k in range(3): _dedo(b, W, s, k, E[k], piel, w)
        _pulgar(b, W, s, E[3], piel, w)
        n0 = N0; N0 = len(b.v)
        for i in range(n0, N0):
            if b.w[i] == w: b.v[i] = tuple(W+(Vector(b.v[i])-W)*EM)
    return b
def manos_nuevas(p):
    piel = next(m for m in p.ma.data.materials if m); col = p.ma.users_collection[0]; o = _malla(p.arms, {}, piel).obj('manos', col); me = o.data; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    p.ma.data = me; bpy.data.objects.remove(o); ma = p.ma; ma.shape_key_add(name='Basis')
    for S in 'LR':
        for n in ('cierra', 'curva', 'onda', 'indice'):
            k = ma.shape_key_add(name=f'{n}.{S}'); k.slider_min = -1; k.slider_max = 1.5; v = _malla(p.arms, {S: n}, piel).v; assert len(v) == len(me.vertices)
            for i, c in enumerate(v): k.data[i].co = c
    base_key = p.key
    def key(f, **d):
        m = {S: d.pop('m'+S, None) for S in 'LR'}; base_key(f, **dict(d, abierta=1))
        for S in 'LR':
            c, u, o, i = m[S] or (0, 0, 0, 0)
            if 0 < c < 1: c, u = (0, max(u, c/.6)) if c < .6 else ((c-.6)/.4, (1-c)/.4)   # al cerrar pasa por los dedos doblados: nunca se aplastan
            for n, x in zip(('cierra', 'curva', 'onda', 'indice'), (c, u, o, i)): kb = ma.data.shape_keys.key_blocks[f'{n}.{S}']; kb.value = x; kb.keyframe_insert('value', frame=f)
    p.key = key; return p

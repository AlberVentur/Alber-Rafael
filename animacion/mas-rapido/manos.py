"""Mano de dibujo animado, por piezas: palma redonda, tres dedos cortos y gordos y un pulgar ancho, cada pieza con su propia
linea de tinta (los huecos entre piezas dejan ver un nucleo de tinta). Claves de forma por mano:
cierra (puno), curva (dedos doblados), onda (los dedos se mueven uno tras otro), indice (senalar).
Ejes de la mano: Z = dedos, -X = palma, pulgar hacia s*Y (s = 1 izquierda, -1 derecha)."""
import bpy, bmesh, math
from mathutils import Vector
from base import MB, plano, OUT
RB = .0345   # radio de la linea de la muneca
E_ = 1.06   # tamano general
SEP = .0440; RD = (.0190, .0198, .0186); LD = (.054, .060, .050)   # separacion, radio y largo de los dedos
def _camino(b, W, P, R, piel, w, ref=(1, .2, .1)):
    o = len(b.v); b.tube([W+Vector(p)*E_ for p in P], [r*E_ for r in R], piel, w, seg=14, ref=ref); b.cap(o, 14, piel, True); b.cap(len(b.v)-14, 14, piel)   # con las dos puntas tapadas
def _dedo(b, W, s, k, est, piel, w):
    """k 0..2 (0 = junto al pulgar)"""
    y = s*SEP*(1-k); ab = s*(.13-.13*k); cu, puno = est; r = RD[k]; z0 = .081-(.004 if k != 1 else 0)
    if puno: P = [(-.031+.029*math.cos(math.radians(g)), y, z0-.022+.026*math.sin(math.radians(g))) for g in (12, 52, 92, 134, 176)]+[(-.061, y, z0-.042)]
    else:
        P = [Vector((0, y, z0))]; th = math.radians(cu)
        for i in range(5): a = th*(i+.6)/4.6; P.append(P[-1]+Vector((-math.sin(a), math.sin(ab)*math.cos(a), math.cos(a)*math.cos(ab)))*LD[k]/5)
    _camino(b, W, P, [r*.94, r, r*1.02, r*1.03, r*1.01, r*.97], piel, w)
def _pulgar(b, W, s, est, piel, w):
    cu, puno = est
    if puno: P = [(-.030, s*.062, .006), (-.054, s*.056, .014), (-.076, s*.040, .020), (-.090, s*.018, .024), (-.093, -s*.004, .026)]
    else:
        P = [Vector((-.010, s*.069, .000))]; a0 = math.radians(33); c = math.radians(cu)
        for i in range(4): a = a0-.07*i; q = c*(i+1)/4; P.append(P[-1]+Vector((-math.sin(q), s*math.sin(a)*math.cos(q), math.cos(a)*math.cos(q)))*.0145)
    _camino(b, W, P, [.0190, .0204, .0210, .0208, .0196], piel, w)
EST = {   # curvatura en grados de (dedo 0, 1, 2, pulgar), y si va en puno
 'base': [(14, 0), (12, 0), (14, 0), (8, 0)], 'cierra': [(0, 1)]*4, 'curva': [(78, 0), (84, 0), (90, 0), (40, 0)],
 'onda': [(-14, 0), (12, 0), (50, 0), (20, 0)], 'indice': [(4, 0), (0, 1), (0, 1), (0, 1)]}
def _malla(arms, est, piel):
    b = MB(); ti = plano('Tinta mano', OUT)
    for S, s in (('L', 1), ('R', -1)):
        W = arms[S][2]; w = [('hand.'+S, 1.0)]; E = EST[est.get(S, 'base')]; V = lambda *q: W+Vector(q)*E_
        b.ell(V(-.002, 0, .021), (.0420*E_, .0620*E_, .0520*E_), piel, w, seg=22, rings=14)          # palma
        D = (W-arms[S][1]).normalized(); b.ell(W-D*.037, (RB, RB, .0036), ti, [('fore.'+S, 1.0)], rot=D.to_track_quat('Z', 'Y').to_matrix(), seg=20, rings=6)   # linea de la muneca, sigue al brazo
        pu = E[1][1]; b.ell(V(0, 0, .070 if not pu else .045), (.0060*E_, .0520*E_ if not pu else .03, .0180*E_), ti, w, seg=16, rings=6)              # tinta entre palma y dedos
        b.ell(V(-.004, s*.056, .014), (.0060*E_, .0200*E_, .0180*E_), ti, w, seg=12, rings=6)     # tinta entre palma y pulgar
        for k in range(3): _dedo(b, W, s, k, E[k], piel, w)
        _pulgar(b, W, s, E[3], piel, w)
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
            for n, x in zip(('cierra', 'curva', 'onda', 'indice'), m[S] or (0, 0, 0, 0)): kb = ma.data.shape_keys.key_blocks[f'{n}.{S}']; kb.value = x; kb.keyframe_insert('value', frame=f)
    p.key = key; return p

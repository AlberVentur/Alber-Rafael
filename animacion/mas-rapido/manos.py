"""Mano nueva: palma, tres dedos y pulgar en una sola malla continua, con claves de forma por mano:
cierra (puno), curva (dedos relajados), onda (los dedos se mueven uno tras otro), indice (senalar).
Ejes de la mano: Z = dedos, -X = palma, pulgar hacia s*Y (s = 1 izquierda, -1 derecha)."""
import bpy, bmesh, math
from mathutils import Vector
from base import MB
def _dedo(b, W, s, k, est, piel, w):
    """k 0..2 (0 = junto al pulgar)"""
    y = s*(.0315-.0315*k); ab = s*(.20-.20*k); l = (.100, .108, .094)[k]; cu, puno = est
    if puno:
        P = [(.004, y, .030), (.000, y*.98, .058), (-.030, y*.96, .066), (-.053, y*.94, .042), (-.054, y*.92, .010), (-.036, y*.92, -.006)]; R_ = [.0180, .0185, .0180, .0175, .0168, .0150]
    else:
        P = [Vector((.002, y*.86, .024))]; R_ = [.0180, .0178, .0174, .0168, .0160, .0146]; th = math.radians(cu)
        for i in range(5):
            a = th*(i+.35)/4.6; P.append(P[-1]+Vector((-math.sin(a), math.sin(ab)*math.cos(a), math.cos(a)*math.cos(ab)))*(l+.018)/5)
    b.tube([W+Vector(p) for p in P], R_, piel, w, seg=10, ref=(1, .2, .1))
def _pulgar(b, W, s, est, piel, w):
    cu, puno = est
    if puno: P = [(-.004, s*.034, -.004), (-.028, s*.046, .006), (-.056, s*.040, .014), (-.073, s*.018, .018), (-.075, -s*.004, .019)]
    else:
        P = [Vector((.0, s*.022, .000))]; a0 = math.radians(66); c = math.radians(cu)
        for i in range(4): a = a0-.16*i; P.append(P[-1]+Vector((-math.sin(c*(i+1)/4), s*math.sin(a)*math.cos(c*(i+1)/4), math.cos(a)))*.0235)
    b.tube([W+Vector(p) for p in P], [.0195, .0190, .0182, .0172, .0150], piel, w, seg=10, ref=(1, .2, .1))
EST = {   # curvatura en grados de (dedo 0, 1, 2, pulgar), y si va en puno
 'base': [(16, 0), (12, 0), (16, 0), (10, 0)], 'cierra': [(0, 1)]*4, 'curva': [(92, 0), (98, 0), (104, 0), (48, 0)],
 'onda': [(-22, 0), (12, 0), (62, 0), (24, 0)], 'indice': [(4, 0), (0, 1), (0, 1), (0, 1)]}
def _malla(arms, est, piel):
    b = MB()
    for S, s in (('L', 1), ('R', -1)):
        W = arms[S][2]; w = [('hand.'+S, 1.0)]; E = EST[est.get(S, 'base')]; pu = E[1][1] or E[0][1]
        b.ell(W+Vector((-.004 if not pu else -.008, 0, .018)), (.030 if not pu else .037, .0475, .047), piel, w, seg=14, rings=10)
        for k in range(3): _dedo(b, W, s, k, E[k], piel, w)
        _pulgar(b, W, s, E[3], piel, w)
    return b
def manos_nuevas(p):
    piel = p.ma.data.materials[0]; col = p.ma.users_collection[0]; o = _malla(p.arms, {}, piel).obj('manos', col); me = o.data; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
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

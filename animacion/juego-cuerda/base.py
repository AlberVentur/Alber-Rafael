"""Utilidades: mallas, materiales de acabado 2D, contorno y personajes articulados."""
import bpy, math, random
import numpy as np
from mathutils import Vector, Matrix, Quaternion
pi = math.pi
OUT = '#1E0A55'

def lin(h, a=1.0):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c)+(a,)

def mixh(a, b, t):
    a, b = a.lstrip('#'), b.lstrip('#')
    return '#'+''.join('%02X' % round(int(a[i:i+2], 16)*(1-t)+int(b[i:i+2], 16)*t) for i in (0, 2, 4))

# ------------------------------------------------------------ materiales
MATS = {}
class NT:
    def __init__(s, tree): s.t = tree; s.t.nodes.clear()
    def n(s, typ, ins={}, **kw):
        n = s.t.nodes.new(typ)
        for k, v in kw.items(): setattr(n, k, v)
        for k, v in ins.items():
            if hasattr(v, 'is_output'): s.t.links.new(v, n.inputs[k])
            else: n.inputs[k].default_value = v
        return n
    def m(s, op, a, b=0.0, c=None):
        i = {0: a, 1: b}
        if c is not None: i[2] = c
        return s.n('ShaderNodeMath', i, operation=op).outputs[0]
    def mix(s, f, a, b, bt='MIX'):
        n = s.t.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; n.blend_type = bt
        for k, v in ((0, f), (6, a), (7, b)):
            if hasattr(v, 'is_output'): s.t.links.new(v, n.inputs[k])
            else: n.inputs[k].default_value = v
        return n.outputs[2]
    def ss(s, x, lo, hi):
        return s.n('ShaderNodeMapRange', {0: x, 1: lo, 2: hi}, interpolation_type='SMOOTHSTEP').outputs[0]
    def sep(s, v): return s.n('ShaderNodeSeparateXYZ', {0: v}).outputs
    def emit(s, c):
        e = s.n('ShaderNodeEmission', {'Color': c, 'Strength': 1.0})
        s.n('ShaderNodeOutputMaterial', {0: e.outputs[0]})
    def toon(s):
        d = s.n('ShaderNodeBsdfDiffuse', {'Color': (1, 1, 1, 1)})
        c = s.n('ShaderNodeShaderToRGB', {0: d.outputs[0]})
        return s.n('ShaderNodeRGBToBW', {0: c.outputs[0]}).outputs[0]

def newmat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; MATS[name] = m
    return m, NT(m.node_tree)

def tela(name, base, shade=None, light=None, stripe=None, uvn=True):
    """Diffuse -> Shader to RGB -> ColorRamp (0,25 / 0,55 / 0,85) -> Emission. 'stripe' = franja UV."""
    if name in MATS: return MATS[name]
    m, t = newmat(name)
    shade = shade or mixh(base, '#2A1470', .30); light = light or mixh(base, '#FFFFFF', .07)
    r = t.n('ShaderNodeValToRGB', {0: t.toon()}); e = r.color_ramp.elements
    e[0].position = .25; e[0].color = lin(shade); e[1].position = .85; e[1].color = lin(light)
    x = e.new(.55); x.color = lin(base); c = r.outputs[0]
    uv = t.n('ShaderNodeUVMap', uv_map='UV').outputs[0]
    if stripe:
        U = t.sep(uv); w = None
        for u0, hw, v0, v1 in stripe[1]:
            k = t.m('MULTIPLY', t.m('LESS_THAN', t.m('ABSOLUTE', t.m('SUBTRACT', U[0], u0)), hw),
                    t.m('MULTIPLY', t.m('GREATER_THAN', U[1], v0), t.m('LESS_THAN', U[1], v1)))
            w = k if w is None else t.m('MAXIMUM', w, k)
        c = t.mix(w, c, lin(stripe[0]))
    if uvn:
        nz = t.n('ShaderNodeTexNoise', {'Vector': uv, 'Scale': 90.0}).outputs[0]
        g = t.m('ADD', .99, t.m('MULTIPLY', nz, .02))
        c = t.mix(1.0, c, t.n('ShaderNodeCombineColor', {0: g, 1: g, 2: g}).outputs[0], 'MULTIPLY')
    t.emit(c); return m

def plano(name, col):
    if name in MATS: return MATS[name]
    m, t = newmat(name); t.emit(lin(col)); return m

def rostro(name, hi='#FFFDFF', lo='#FAE2F0', cres='#D8C6EC'):
    if name in MATS: return MATS[name]
    m, t = newmat(name)
    g = t.n('ShaderNodeNewGeometry')
    v = t.n('ShaderNodeVectorTransform', {0: g.outputs['Normal']}, vector_type='NORMAL', convert_from='WORLD', convert_to='CAMERA')
    s = t.sep(v.outputs[0]); r = t.m('SQRT', t.m('ADD', t.m('MULTIPLY', s[0], s[0]), t.m('MULTIPLY', s[1], s[1])))
    c = t.mix(t.ss(r, .55, 1.0), lin(hi), lin(lo))
    # media luna lila en el borde superior izquierdo, con filo claro
    d = t.m('ADD', t.m('MULTIPLY', s[0], -.86), t.m('MULTIPLY', s[1], .50))
    c = t.mix(t.m('MULTIPLY', t.ss(d, .83, .86), .95), c, lin(cres))
    c = t.mix(t.m('MULTIPLY', t.ss(d, .945, .965), .8), c, lin('#F3E8FA'))
    c = t.mix(t.m('MULTIPLY', t.ss(s[1], -.72, -.98), .55), c, lin(mixh(cres, lo, .3)))
    t.emit(c); return m

def fondo(name, base, amb='#4A3A66', warm='#FFF1D6', tex=None):
    """Material suave para el decorado: luz calida, sombra malva."""
    if name in MATS: return MATS[name]
    m, t = newmat(name); L = t.ss(t.toon(), .0, .50); c = lin(base)
    if tex: c = tex(t, c)
    sh = t.mix(.42, c, lin(amb), 'MULTIPLY'); sh = t.mix(.08, sh, lin(amb))
    li = t.mix(1.0, c, lin(warm), 'MULTIPLY')
    t.emit(t.mix(L, sh, li)); return m

def contorno_mat():
    if 'Contorno' in MATS: return MATS['Contorno']
    m, t = newmat('Contorno'); t.emit(lin(OUT)); m.use_backface_culling = True; m.use_backface_culling_shadow = True; return m

import os
FINA = os.environ.get('ESTILO') == '2'
# ------------------------------------------------------------ contorno por nodos (px constantes)
def grupo_contorno(px=6.0, cap=.0125, name='Contorno violeta', sombra=True):
    g = bpy.data.node_groups.new(name, 'GeometryNodeTree')
    g.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry')
    g.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
    N = g.nodes; L = g.links
    def n(t, **k):
        x = N.new(t); [setattr(x, a, b) for a, b in k.items()]; return x
    def ma(op, a, b):
        x = n('ShaderNodeMath', operation=op)
        for i, v in enumerate((a, b)):
            if hasattr(v, 'is_output'): L.new(v, x.inputs[i])
            else: x.inputs[i].default_value = v
        return x.outputs[0]
    gi = n('NodeGroupInput'); go = n('NodeGroupOutput')
    cam = n('GeometryNodeInputActiveCamera'); oi = n('GeometryNodeObjectInfo', transform_space='RELATIVE'); L.new(cam.outputs[0], oi.inputs[0])
    pos = n('GeometryNodeInputPosition'); nor = n('GeometryNodeInputNormal')
    dist = n('ShaderNodeVectorMath', operation='DISTANCE'); L.new(pos.outputs[0], dist.inputs[0]); L.new(oi.outputs['Location'], dist.inputs[1])
    k = n('ShaderNodeValue'); k.name = k.label = 'px_por_distancia'; k.outputs[0].default_value = px/3467
    th = ma('MINIMUM', ma('MULTIPLY', dist.outputs['Value'], k.outputs[0]), cap)
    sc = n('ShaderNodeVectorMath', operation='SCALE'); L.new(nor.outputs[0], sc.inputs[0]); L.new(th, sc.inputs['Scale'])
    sp = n('GeometryNodeSetPosition'); pi_ = gi.outputs[0]
    if FINA:   # las lineas dibujadas (costuras, tinta) no llevan contorno propio
        na = n('GeometryNodeInputNamedAttribute', data_type='BOOLEAN'); na.inputs['Name'].default_value = 'tinta'; de = n('GeometryNodeDeleteGeometry', domain='FACE'); L.new(pi_, de.inputs['Geometry']); L.new(na.outputs['Attribute'], de.inputs['Selection']); pi_ = de.outputs[0]
    L.new(pi_, sp.inputs[0]); L.new(sc.outputs[0], sp.inputs['Offset'])
    fl = n('GeometryNodeFlipFaces'); L.new(sp.outputs[0], fl.inputs[0])
    sm = n('GeometryNodeSetMaterial'); L.new(fl.outputs[0], sm.inputs[0]); sm.inputs['Material'].default_value = contorno_mat()
    j = n('GeometryNodeJoinGeometry')
    if sombra:  # sombra proyectada sobre el suelo
        so = n('GeometryNodeObjectInfo'); me = n('GeometryNodeSelfObject'); L.new(me.outputs[0], so.inputs[0])
        dx = n('ShaderNodeValue'); dx.name = dx.label = 'sombra_x'; dy = n('ShaderNodeValue'); dy.name = dy.label = 'sombra_y'
        cv = n('ShaderNodeCombineXYZ'); L.new(dx.outputs[0], cv.inputs[0]); L.new(dy.outputs[0], cv.inputs[1])
        inv = n('FunctionNodeInvertRotation'); L.new(so.outputs['Rotation'], inv.inputs[0])
        rv = n('FunctionNodeRotateVector'); L.new(cv.outputs[0], rv.inputs[0]); L.new(inv.outputs[0], rv.inputs[1])
        s = n('ShaderNodeSeparateXYZ'); L.new(pos.outputs[0], s.inputs[0])
        s2 = n('ShaderNodeVectorMath', operation='SCALE'); L.new(rv.outputs[0], s2.inputs[0]); lo = n('ShaderNodeSeparateXYZ'); L.new(so.outputs['Location'], lo.inputs[0]); mx = n('ShaderNodeMath', operation='MAXIMUM'); L.new(lo.outputs[2], mx.inputs[0]); mx.inputs[1].default_value = 0   # si el personaje salta, la sombra se queda en el suelo
        su = n('ShaderNodeMath', operation='ADD'); L.new(s.outputs[2], su.inputs[0]); L.new(mx.outputs[0], su.inputs[1]); L.new(su.outputs[0], s2.inputs['Scale']); zs = n('ShaderNodeMath', operation='SUBTRACT'); zs.inputs[0].default_value = .008; L.new(mx.outputs[0], zs.inputs[1])
        c0 = n('ShaderNodeCombineXYZ'); L.new(s.outputs[0], c0.inputs[0]); L.new(s.outputs[1], c0.inputs[1]); L.new(zs.outputs[0], c0.inputs[2])
        ad = n('ShaderNodeVectorMath', operation='ADD'); L.new(c0.outputs[0], ad.inputs[0]); L.new(s2.outputs[0], ad.inputs[1])
        p2 = n('GeometryNodeSetPosition'); L.new(gi.outputs[0], p2.inputs[0]); L.new(ad.outputs[0], p2.inputs['Position'])
        m2 = n('GeometryNodeSetMaterial'); L.new(p2.outputs[0], m2.inputs[0]); m2.inputs['Material'].default_value = plano('Sombra suelo', '#75606A')
        L.new(m2.outputs[0], j.inputs[0])
    L.new(sm.outputs[0], j.inputs[0]); L.new(gi.outputs[0], j.inputs[0]); L.new(j.outputs[0], go.inputs[0])
    return g

# ------------------------------------------------------------ constructor de mallas
class MB:
    def __init__(s): s.v = []; s.f = []; s.mi = []; s.uv = []; s.w = []; s.mats = []
    def mat(s, m):
        if m not in s.mats: s.mats.append(m)
        return s.mats.index(m)
    def grid(s, P, m, w=None, closed=True, UV=None):
        """P[i][j] anillos; m material o funcion(i)."""
        o = len(s.v); a = len(P); b = len(P[0])
        for i in range(a):
            for j in range(b): s.v.append(tuple(P[i][j])); s.w.append(w(i, P[i][j]) if callable(w) else (w or []))
        for i in range(a-1):
            mm = s.mat(m(i) if callable(m) else m)
            for j in range(b if closed else b-1):
                k = (j+1) % b
                s.f.append((o+i*b+j, o+i*b+k, o+(i+1)*b+k, o+(i+1)*b+j)); s.mi.append(mm)
                u0, u1, v0, v1 = j/b, (j+1)/b, i/(a-1), (i+1)/(a-1); s.uv.append(((u0, v0), (u1, v0), (u1, v1), (u0, v1)))
        return o
    def cap(s, o, b, m, flip=False):
        f = tuple(o+j for j in range(b)); s.f.append(f if not flip else f[::-1]); s.mi.append(s.mat(m)); s.uv.append(((0, 0),)*b)
    def ell(s, c, r, m, w=None, rot=None, seg=12, rings=8, uvs=None):
        c = Vector(c); R = rot or Matrix.Identity(3); P = []
        for i in range(rings+1):
            t = pi*i/rings; t = min(max(t, .02), pi-.02)
            P.append([c+R@Vector((r[0]*math.sin(t)*math.cos(2*pi*j/seg), r[1]*math.sin(t)*math.sin(2*pi*j/seg), -r[2]*math.cos(t))) for j in range(seg)])
        o = s.grid(P, m, w); s.cap(o, seg, m, True); s.cap(o+rings*seg, seg, m)
    def tube(s, pts, rad, m, w=None, seg=12, ref=(0, -1, 0), round_ends=(True, True)):
        """tubo sobre pts con radios (a,b); extremos redondeados."""
        pts = [Vector(p) for p in pts]; P = []; n = len(pts); idx = []
        rad = [(r, r) if not isinstance(r, tuple) else r for r in rad]
        def ring(c, d, a, b):
            x = Vector(ref); x = (x-d*x.dot(d)).normalized(); y = d.cross(x)
            return [c+x*a*math.cos(2*pi*j/seg)+y*b*math.sin(2*pi*j/seg) for j in range(seg)]
        for i, p in enumerate(pts):
            d = ((pts[min(i+1, n-1)]-p).normalized()+(p-pts[max(i-1, 0)]).normalized()).normalized(); a, b = rad[i]
            if i == 0:
                for q in ((.98, .15), (.65, .78)) if round_ends[0] else ((0, .02), (0, .97)): P.append(ring(p-d*a*q[0]*.8, d, a*q[1], b*q[1])); idx.append(0)
            P.append(ring(p, d, a, b)); idx.append(i)
            if i == n-1:
                for q in ((.65, .78), (.98, .15)) if round_ends[1] else ((0, .97), (0, .02)): P.append(ring(p+d*a*q[0]*.8, d, a*q[1], b*q[1])); idx.append(n-1)
        P = [r[::-1] for r in P]
        s.grid(P, (lambda i: m(idx[i])) if callable(m) else m, (lambda i, p: w(idx[i], p)) if callable(w) else w)
    def box(s, c, d, m, rot=None, w=None):
        c = Vector(c); R = rot or Matrix.Identity(3); o = len(s.v); x, y, z = d[0]/2, d[1]/2, d[2]/2
        for a in ((-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)): s.v.append(tuple(c+R@Vector(a))); s.w.append(w or [])
        for f in ((3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
            s.f.append(tuple(o+i for i in f)); s.mi.append(s.mat(m)); s.uv.append(((0, 0), (1, 0), (1, 1), (0, 1)))
    def poly(s, P, m, w=None):
        o = len(s.v); s.v += [tuple(p) for p in P]; s.w += [w or []]*len(P)
        s.f.append(tuple(range(o, o+len(P)))); s.mi.append(s.mat(m)); s.uv.append(((0, 0),)*len(P))
    def obj(s, name, col, smooth=True, mats=None):
        me = bpy.data.meshes.new(name); me.from_pydata(s.v, [], s.f)
        for m in s.mats: me.materials.append(m)
        me.polygons.foreach_set('material_index', s.mi); me.polygons.foreach_set('use_smooth', [smooth]*len(s.f))
        ul = me.uv_layers.new(name='UV'); ul.data.foreach_set('uv', [c for f in s.uv for q in f for c in q])
        if FINA:
            tt = [m.name.startswith(('Contorno plano', 'Pespunte', 'Tinta')) for m in s.mats]
            if any(tt): me.attributes.new('tinta', 'BOOLEAN', 'FACE').data.foreach_set('value', [tt[i] for i in s.mi])
        me.validate(); me.update()
        ob = bpy.data.objects.new(name, me); col.objects.link(ob)
        vg = {}
        for i, w in enumerate(s.w):
            for b, x in w:
                if x > 0: vg.setdefault((b, round(x, 3)), []).append(i)
        for (b, x), ids in vg.items(): (ob.vertex_groups.get(b) or ob.vertex_groups.new(name=b)).add(ids, x, 'REPLACE')
        return ob

# ------------------------------------------------------------ rasgos de la cara (tiras proyectadas sobre la esfera)
M_, K_ = 45, 5
def s_ell(cx, cy, rx, ry, rot=0):
    o = []
    for i in range(M_):
        t = pi*(1-i/(M_-1)); x, y = rx*math.cos(t), ry*math.sin(t)
        o.append([(cx+x*math.cos(rot)-yy*math.sin(rot), cy+x*math.sin(rot)+yy*math.cos(rot)) for yy in (y, -y)])
    return np.array(o)
def s_str(p, w):
    p = np.array(p, float); n = len(p); t = np.linspace(0, n-1, M_)
    if n == 3:  # bezier cuadratica que pasa por el punto medio
        c = 2*p[1]-(p[0]+p[2])/2; u = np.linspace(0, 1, M_)[:, None]; q = (1-u)**2*p[0]+2*u*(1-u)*c+u*u*p[2]
    elif n == 2: q = np.stack([np.interp(t, range(n), p[:, k]) for k in (0, 1)], 1)
    else:  # Catmull-Rom: trazo suave por todos los puntos
        e_ = np.vstack([2*p[0]-p[1], p, 2*p[-1]-p[-2]]); i = np.minimum(t.astype(int), n-2); u = (t-i)[:, None]; a, b, c, d_ = e_[i], e_[i+1], e_[i+2], e_[i+3]
        q = .5*(2*b+(c-a)*u+(2*a-5*b+4*c-d_)*u*u+(3*b-a-3*c+d_)*u**3)
    d = np.gradient(q, axis=0); d /= np.linalg.norm(d, axis=1)[:, None]+1e-9; nn = np.stack([-d[:, 1], d[:, 0]], 1)
    e = np.minimum(np.arange(M_), np.arange(M_)[::-1])*14/(M_-1); tp = np.sqrt(np.clip((e+.25)/2.2, 0, 1))[:, None]
    return np.stack([q+nn*w/2*tp, q-nn*w/2*tp], 1)
def s_mou(cx, cy, a, top, dep):
    x = np.linspace(-1, 1, M_); return np.array([[(cx+a*t, cy+top*t*t), (cx+a*t*.98, cy+top*t*t-dep*math.sqrt(max(0, 1-t*t))-.004)] for t in x])
def s_nil(c): return np.tile(np.array(c, float), (M_, 2, 1))

def cara(name, col, feats, keys, C, R, mats):
    """feats: lista (forma, material, altura, {clave: forma})."""
    b = MB(); idx = []; allk = {k: [] for k in keys}
    def pr(S, h):
        P = []
        for i in range(M_):
            for k in range(K_):
                u, v = S[i][0]*(1-k/(K_-1))+S[i][1]*k/(K_-1); r = R*(1+h)
                P.append((C[0]+r*math.sin(u)*math.cos(v), C[1]-r*math.cos(u)*math.cos(v), C[2]+r*math.sin(v)))
        return P
    for S, m, h, ks in feats:
        P = pr(S, h); G = [P[i*K_:(i+1)*K_] for i in range(M_)]
        b.grid(G, mats[m], [('head', 1.0)], closed=False)
        for k in keys: allk[k] += pr(ks[k], h) if k in ks else P
    ob = b.obj(name, col); ob.shape_key_add(name='Basis')
    for k in keys:
        sk = ob.shape_key_add(name=k); sk.data.foreach_set('co', np.array(allk[k], 'f').ravel())
    return ob

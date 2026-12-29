"""El juego de la cuerda - prueba de 10 s (300 cuadros, 30 fps).
Uso:  blender -b -P escena.py -- --blend salida.blend            (genera el .blend)
      blender -b salida.blend -o //frames/#### -a                (renderiza)
Tambien funciona con el paquete 'bpy':  python escena.py --blend salida.blend --render dir --ini 0 --fin 299 --paso 1 --pct 100
"""
import sys, os, argparse
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
from base import *
from personajes import personaje, Pers
from decorado import decorado
A = argparse.ArgumentParser(); A.add_argument('--blend'); A.add_argument('--render'); A.add_argument('--ini', type=int, default=0); A.add_argument('--fin', type=int, default=299); A.add_argument('--paso', type=int, default=1); A.add_argument('--pct', type=int, default=100); A.add_argument('--lista'); A.add_argument('--muestras', type=int, default=8)
a_ = A.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else ([] if 'blender' in os.path.basename(sys.argv[0]).lower() else sys.argv[1:]))
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.name = 'Juego de la cuerda'
def coleccion(n): c = bpy.data.collections.new(n); sc.collection.children.link(c); return c
SET, EXTRA, ACT, CTRL = coleccion('Decorado'), coleccion('Publico'), coleccion('Actores'), coleccion('Camara y controles')
W, H_ = 908, 512  # escala de medida (la de las capturas)
sm = lambda t: t*t*(3-2*t)
decorado(SET, EXTRA)
G = grupo_contorno(6.0, .0125, 'Contorno actores'); GB = grupo_contorno(2.4, .010, 'Contorno publico', True)
# ================================================================= reparto
azul = personaje('Chico azul', dict(H=.42, shirt=('#0A39CD', '#062DA5', '#0D41DA'), hi='#3274FE', pants='#1B1F55', long=1, collar='#3ECCD0', face='azul', shoe='#1D5FC4', zapa=1, w=(.185, 0), low=.02, hood=0), ACT, G)
chica = personaje('Chica trenzas', dict(H=.44, shirt=('#7DCFB0', '#4FA68E', '#8FDDBE'), hi='#D6F5E6', pants='#2A2150', long=1, sleeve='long', zip=1, low=.10, hair=['chica', 'trenzas'], hc='#8A431C', face='chica', stripe=[(6, 7, '#C9EEDC')], w=(.19, 0), collar='#63BB9D'), ACT, G)
R = {}
def rival(i, **k): k.setdefault('dim', 1); R[i] = personaje('Rival %02d' % i, k, ACT, G, 1 if i < 12 else 0)
rival(0, dim=0, shirt='#B02A1C', pants='#6B6A34', hair=['puas', 'puas', 'cola'], hc='#1B1526', face='rojo', stripe=[(5, 7, '#F2CF9A')], w=(.20, 0), collar='#8E1F16')
rival(1, shirt='#D9A227', pants='#2C2C48', hair=['lateral', 'cola'], hc='#4A2E1E', sun=1)
rival(2, shirt='#2F9A4C', pants='#42281C', hair=['corto', 'copete'], hc='#E2521A', stripe=[(7, 8, '#D8F0D8')], pecas=1)
rival(3, shirt='#C75C95', pants='#8F86AC', hair=['largo'], hc='#1B1526')
rival(4, shirt='#CF3A28', pants='#2B2B52', hair=['corto', 'rizos'], hc='#6B3420', sleevecol='#EED9BC')
rival(5, shirt='#7B58B8', pants='#3D5C96', hair=['lateral'], hc='#D29A34', stripe=[(3, 4, '#F1EAFA'), (5, 6, '#F1EAFA'), (7, 8, '#F1EAFA')])
rival(6, shirt='#D9772A', pants='#4A2A1C', hair=['gorra', 'gorra'], hc='#1F1830')
rival(7, shirt='#4F7DB4', pants='#2F5088', long=1, hair=['lateral', 'trenza'], hc='#6E371D', stripe=[(6, 7, '#E8874A'), (7, 8, '#F1E4D4')])
rival(8, shirt='#D8425C', pants='#2E2C44', hair=['corto'], hc='#1B1526', stripe=[(3, 4, '#F4E9F2'), (5, 6, '#F4E9F2'), (7, 8, '#F4E9F2')])
rival(9, shirt='#A9BC3A', pants='#26263E', hair=['corto', 'copete'], hc='#DDA23A')
rival(10, shirt='#8C3A62', pants='#4E3050', hair=['lateral', 'copete'], hc='#D85A24')
rival(11, shirt='#A05A2C', pants='#2F3D70', hair=['corto', 'afro'], hc='#33202A')
est = [(['corto'], '#4A2E1E'), (['largo'], '#1B1526'), (['corto', 'copete'], '#E2521A'), (['corto', 'rizos'], '#D29A34'), (['lateral'], '#6E371D'), (['corto', 'afro'], '#33202A'), (['gorra', 'gorra'], '#1F1830'), (['corto', 'copete'], '#DDA23A')]
for i in range(12, 22):
    h, c = est[i % 8]; rival(i, shirt=['#4FA0C8', '#D9A227', '#C0392B', '#5AA85A', '#8E63C0', '#D8748F', '#E08A3C', '#3F7FB0'][(i*3) % 8], pants=['#2C2C48', '#4A3326', '#6B6A34'][i % 3], hair=h, hc=c, stripe=[(6, 7, '#F2E6DC')] if i % 2 else None)
V = {'red': MATS['Tela #C0392B'] if 'Tela #C0392B' in MATS else None}
# silbato y cinta
def silbato():
    b = MB(); r = tela('Silbato', '#E3171F', '#A80E2A', '#FF4A3E', uvn=False); C = chica.H+.73; w = [('head', 1.0)]
    b.tube([(-.055, -.262, C-.125), (.02, -.30, C-.13)], [(.020, .016), (.022, .018)], r, w, seg=10); b.ell((.045, -.315, C-.135), (.046, .036, .046), r, w); b.ell((.045, -.353, C-.135), (.020, .008, .020), plano('Silbato hueco', '#7A0A1E'), w); b.box((-.01, -.31, C-.108), (.018, .02, .012), plano('Silbato hueco', '#7A0A1E'), w=w)
    o = b.obj('Silbato', ACT); o.parent = chica.ar; m = o.modifiers.new('Armature', 'ARMATURE'); m.object = chica.ar; g = o.modifiers.new('Contorno', 'NODES'); g.node_group = G; return o
SILB = silbato()
def kv(o, f, on): o.hide_render = o.hide_viewport = not on; o.keyframe_insert('hide_render', frame=f); o.keyframe_insert('hide_viewport', frame=f)
# ---- publico (dentro de la capa de fondo)
def extra(n, x, y, rz, s=1.3, pose='caderas', **k):
    p = personaje(n, dict(dim=1, **k), EXTRA, GB, 0); p.start(0, (x, y), rz); p.ar.scale = (s,)*3; H = p.H
    c = {'caderas': dict(hL=((.225, -.06, H+.06), (0, 1, 0), (0, 0, 1)), hR=((-.225, -.06, H+.06), (0, 1, 0), (0, 0, 1)), eL=(.45, -.45, 0), eR=(-.45, -.45, 0)), 'parado': {}, 'cruzados': dict(hL=((-.05, -.17, H+.26), (1, 0, 0), (0, 0, 1)), hR=((.05, -.19, H+.20), (1, 0, 0), (0, 0, 1)), eL=(.3, -.2, 0), eR=(-.3, -.2, 0))}[pose]; p.key(0, **c); return p
extra('Senora de verde', -5.2, 9.2, 25, H=.55, shirt='#5C9A48', pants='#5C9A48', skirt=1, hair=['lateral', 'mono'], hc='#D9A03A', face='mujer')
extra('Senor de morado', 2.0, 9.0, 0, 1.35, 'parado', shirt='#7A55A8', sleeve='long', pants='#4C5230', long=1, hair=['corto', 'rizos'], hc='#33202A')
extra('Senor barba', -3.2, 10.4, -10, 1.35, 'cruzados', shirt='#A8405C', pants='#A98C68', long=1, orejas=1, stripe=[(4, 5, '#E8C8CC'), (6, 7, '#E8C8CC')])
extra('Senora de rojo', 6.9, 9.4, -15, 1.25, 'caderas', H=.55, shirt='#D43A34', pants='#D43A34', skirt=1, hair=['largo'], hc='#1B1526', face='mujer')
extra('Senor de beige', 1.6, 9.6, 5, 1.3, 'parado', shirt='#D9B98A', pants='#4A4A78', long=1, hair=['corto'], hc='#6E371D')
extra('Senor mostaza', 11.6, 8.8, -10, 1.3, 'parado', shirt='#D08A1E', sleeve='long', pants='#2C2C58', long=1, hair=['corto', 'afro'], hc='#33202A')
for n, x, y, c, h in (('Vendedor crepes', 5.0, 11.4, '#6B7A3C', '#6E371D'), ('Vendedora latas', -5.6, 11.9, '#7A55A8', '#B9AFC4'), ('Vendedor pesca', -11.2, 14.5, '#C0392B', '#33202A')): extra(n, x, y, 0 if x > 0 else 22, 1.15, 'parado', shirt=c, pants='#333333', hair=['corto', 'rizos'] if 'latas' in n else ['corto'], hc=h, gafas=1 if 'crepes' in n else 0)
# ================================================================= camara
cd = bpy.data.cameras.new('Camara'); cam = bpy.data.objects.new('Camara', cd); CTRL.objects.link(cam); sc.camera = cam; cd.sensor_width = 36; cd.clip_end = 400
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); CTRL.objects.link(sol)
wd = bpy.data.worlds.new('Mundo'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1) if 'Background' in wd.node_tree.nodes else None
BL = {}
class Plano:
    """Camara nivelada con lens shift. C posicion, yaw grados, mm, hz horizonte en px (escala 908x512)."""
    def __init__(s, ini, fin, C, yaw, mm, hz, luz=-38): s.i, s.f = ini, fin; s.C = Vector(C); s.psi = math.radians(yaw); s.yaw = yaw; s.mm = mm; s.F = mm/36*W; s.hz = hz; s.fw = Vector((-math.sin(s.psi), math.cos(s.psi), 0)); s.r = Vector((math.cos(s.psi), math.sin(s.psi), 0)); s.luz = luz
    def P(s, u, v, D): return s.C+s.r*((u-W/2)*D/s.F)+s.fw*D+Vector((0, 0, (s.hz-v)*D/s.F))
    def suelo(s, u, D): p = s.P(u, 0, D); return (p.x, p.y)
    def D(s, diam): return s.F*.5/diam
    def clave(s, f, C, hz, cx=W/2, mm=None):
        cam.location = C; cam.rotation_euler = (pi/2, 0, s.psi); cd.lens = mm or s.mm; cd.shift_y = (hz-H_/2)/W; cd.shift_x = -(cx-W/2)/W
        cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_euler', frame=f)
        for p in ('lens', 'shift_x', 'shift_y'): cd.keyframe_insert(p, frame=f)
        for g, px in ((G, 6.0), (GB, 2.6)): v = g.nodes['px_por_distancia'].outputs[0]; v.default_value = px/(cd.lens/36*1920); v.keyframe_insert('default_value', frame=f)
        a = s.psi+math.radians(s.luz); d = Vector((-math.sin(a)*.72, math.cos(a)*.72, -.70))   # luz desde atras-izquierda de camara
        sol.rotation_mode = 'QUATERNION'; sol.rotation_quaternion = d.to_track_quat('-Z', 'Y'); sol.keyframe_insert('rotation_quaternion', frame=f)
        sh = Vector((-math.sin(s.psi+.9), math.cos(s.psi+.9)))*.75
        for g in (G, GB):
            for n, x in (('sombra_x', sh.x), ('sombra_y', sh.y)): v = g.nodes[n].outputs[0]; v.default_value = x; v.keyframe_insert('default_value', frame=f)
    def mover(s, D, Db, sb, scar, dx, dy, us, vs, ue=None, ve=None, prog=None, pcar=None):
        """Resuelve travelling + desplazamiento para que el fondo (a Db) acabe a escala sb con el centro movido (dx,dy) px de 1920
        y el actor (a D) a escala scar, de (us,vs) a (ue,ve)."""
        dx, dy = dx*W/1920, dy*W/1920
        if ue is None: ue = W/2+dx+(us-W/2)*scar; ve = H_/2+dy+(vs-H_/2)*scar
        n = s.f-s.i; X0 = (us-W/2)*D/s.F; Z0 = s.C.z+(s.hz-vs)*D/s.F; Zb = s.C.z+(s.hz-H_/2)*Db/s.F
        for f in range(s.i, s.f+1):
            t = (f-s.i)/n; p = prog(t) if prog else sm(t); q = pcar(t) if pcar else p
            A_, B_ = 1+(scar-1)*q, 1+(sb-1)*p       # escala actor / fondo
            # A=k D/(D-d); B=k Db/(Db-d)
            r = A_/B_; d = D*Db*(r-1)/(r*Db-D); k = A_*(D-d)/D; F = s.F*k; k1, k2 = F/(D-d), F/(Db-d)
            u, v = us+(ue-us)*q, vs+(ve-vs)*q; ub, vb = W/2+dx*p, H_/2+dy*p
            # u = cx+k1(X0-tx), ub = cx+k2(0-tx)
            tx = ((ub-u)+k1*X0)/(k1-k2); cx = ub+k2*tx; zc = ((v-vb)+k1*Z0-k2*Zb)/(k1-k2); hz = v+k1*(Z0-zc)
            if f in (s.i, s.f) or (f-s.i) % 3 == 0: s.clave(f, s.C+s.r*tx+s.fw*d+Vector((0, 0, zc-s.C.z)), hz, cx, s.mm*k)
# ================================================================= cuerda: curva Bezier con ganchos a los agarres
mc, tt = newmat('Cuerda'); uv = tt.sep(tt.n('ShaderNodeUVMap', uv_map='UVMap').outputs[0]); L_ = tt.toon()
tw = tt.m('FRACT', tt.m('ADD', tt.m('MULTIPLY', tt.n('ShaderNodeAttribute', attribute_name='largo').outputs['Fac'], 1.0), 0)); 
cc_ = tt.mix(tt.ss(L_, .15, .75), lin('#B87A22'), lin('#EFB03F'))
LARGO = tt.n('ShaderNodeValue'); LARGO.outputs[0].default_value = 60
fr = tt.m('FRACT', tt.m('ADD', tt.m('MULTIPLY', uv[0], LARGO.outputs[0]), uv[1])); cc_ = tt.mix(tt.m('MULTIPLY', tt.m('LESS_THAN', fr, .16), .45), cc_, lin('#9A6420')); tt.emit(cc_)
CU = []
def ancla(n): e = bpy.data.objects.new(n, None); e.empty_display_size = .05; CTRL.objects.link(e); return e
def cuerda(P, nombre, puntos, r=.019):
    """puntos: (vector mundo) o ('m', pers, 'L'|'R')  -> ancla con Copy Location al control de agarre."""
    cu = bpy.data.curves.new(nombre, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 3; cu.resolution_u = 14; cu.materials.append(mc)
    o = bpy.data.objects.new(nombre, cu); ACT.objects.link(o); s = cu.splines.new('BEZIER'); s.bezier_points.add(len(puntos)-1); E_ = []; Q = []
    for i, p in enumerate(puntos):
        e = ancla('%s ancla %02d' % (nombre, i))
        if isinstance(p, tuple) and p[0] == 'm':
            _, pe, S = p; q = pe.M@Vector(pe.st['h'+S][0]); c = e.constraints.new('COPY_LOCATION'); c.target = pe.ar; c.subtarget = 'hand_ik.'+S
        else: q = Vector(p); e.location = q
        Q.append(q); E_.append(e)
    for i, b in enumerate(s.bezier_points):
        a, c = Q[max(i-1, 0)], Q[min(i+1, len(Q)-1)]; d = (c-a).normalized(); b.handle_left_type = b.handle_right_type = 'FREE'; b.co = Q[i]; b.handle_left = Q[i]-d*(Q[i]-a).length*.33; b.handle_right = Q[i]+d*(c-Q[i]).length*.33
    bpy.context.view_layer.objects.active = o
    for i, e in enumerate(E_):
        h = o.modifiers.new('Gancho %02d' % i, 'HOOK'); h.object = e; h.vertex_indices_set([i*3, i*3+1, i*3+2]); h.matrix_inverse = Matrix.Translation(Q[i]).inverted(); h.center = Q[i]
    g = o.modifiers.new('Contorno', 'NODES'); g.node_group = G; CU.append((o, P.i, P.f)); return o, E_, Q
def cinta(P, padre, off, luego=None):
    b = MB(); r = tela('Cinta', '#E0161E', '#A50E28', '#F2352E', uvn=False); b.tube([(-.022, 0, 0), (.022, 0, 0)], [.031, .031], r, seg=10)
    for s, l in ((-1, .16), (1, .13)): b.tube([(s*.008, -.02, -.015), (s*.012, -.032, -.06), (s*.022-.01, -.032, -l)], [(.016, .008), (.024, .008), (.034, .007)], r, seg=8, ref=(1, 0, 0))
    import bmesh; o = b.obj('Cinta roja', ACT); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    g = o.modifiers.new('Contorno', 'NODES'); g.node_group = G; o.rotation_euler = (0, 0, P.psi); c = o.constraints.new('COPY_LOCATION'); c.target = padre; c.use_offset = True; o.location = off; o.scale = (.8,)*3; CU.append((o, P.i, P.f)); return o
def mueve(e, f, p): e.location = p; e.keyframe_insert('location', frame=f)

todos = [azul, chica]+list(R.values())
def presentes(P, lista):
    for p in todos:
        if p not in lista: p.visible(P.i, False)
def agarra(P, p, L, R_, eje, arriba=(0, 0, 1)):
    e = p.dir(eje); z = p.dir(arriba); return dict(hL=(p.loc(L), e, z), hR=(p.loc(R_), e, z))
def cadera(p, S): s = 1 if S == 'L' else -1; return ((s*(.262 if p is chica else .235), -.05, p.H+.07), (.9, s*.5, 0), (0, 0, 1))
CODO = dict(eL=(.5, -.35, .1), eR=(-.5, -.35, .1))
SK = lambda p: p.H+.73
fila_rn = random.Random(11)
def fila(P, ids, f0, sitios, giro, pose=True):
    for i, (x, y) in zip(ids, sitios):
        p = R[i]; j = fila_rn.uniform(-16, 16); p.start(f0, (x, y), giro+j); d = {}
        if i % 5 == 2: d = dict(hL=((-.07, -.215, p.H+.25), (1, 0, .2), (0, 0, 1)), hR=((.10, -.235, p.H+.17), (1, 0, .2), (0, 0, 1)), eL=(.6, -.62, -.2), eR=(-.6, -.62, -.2))
        elif i % 5 == 4: d = dict(hR=cadera(p, 'R'), eR=CODO['eR'])
        p.key(f0, head=(0, fila_rn.uniform(-8, 8), fila_rn.uniform(-4, 4)), k_angry=(.9 if i % 3 == 2 else 0), k_flat=(1 if i % 3 != 1 else 0), **d)

# ================================================================= 000-005 La fila
P = Plano(0, 5, (-2.5, -6.4, .97), -46, 40, 287); P.clave(0, P.C, P.hz); P.clave(5, P.C+P.fw*.05, P.hz)
def en_eje(P, a, b, t):  # interpola en px/profundidad entre dos posiciones de la fila
    p, q = Vector(P.suelo(*a)), Vector(P.suelo(*b)); return tuple(p+(q-p)*t)
S = [(0, 85, 6.9), (1, 172, 7.6), (2, 262, 7.7), (3, 312, 8.9), (4, 388, 8.4), (5, 420, 9.4), (6, 490, 9.5), (8, 566, 10.0), (7, 610, 11.4), (9, 640, 10.7), (11, 690, 11.6), (12, 736, 12.2), (13, 775, 12.8), (14, 812, 13.3), (15, 845, 14.0), (16, 868, 14.6), (17, 890, 15.2), (18, 905, 16.0)]
presentes(P, [R[i] for i, _, _ in S]); fila(P, [s[0] for s in S], 0, [P.suelo(u, d) for _, u, d in S], P.yaw-68)
R[0].key(0, head=(0, 0, 0)); 
q = [Vector((*P.suelo(u, d), .02)) for u, d in ((-160, 5.9), (30, 6.7), (200, 7.8), (420, 9.6), (640, 12.0), (930, 17.5))]; cuerda(P, 'Cuerda 000', q)
# ================================================================= 006-060 El desafio
P = Plano(6, 60, (-4.1, .05, 1.225), -87.7, 50, 218); P.mover(4.74, 22, 1.04, 1.045, 2, 9, 272, 182)
S = [(1, 127, 5.6), (2, 374, 6.2), (3, 342, 7.4), (4, 405, 7.5), (8, 430, 8.5), (6, 442, 9.5), (7, 456, 10.6), (9, 462, 11.7), (11, 472, 12.8), (12, 476, 14.0), (13, 482, 15.2), (14, 486, 16.4), (15, 490, 17.6), (16, 494, 18.6)]
fila(P, [s[0] for s in S], 6, [P.suelo(u, d) for _, u, d in S], P.yaw); presentes(P, [chica, R[0]]+[R[s[0]] for s in S])
R[1].key(6, head=(0, 6, 0), k_flat=0, k_angry=.7); R[2].key(6, head=(0, -4, 0), k_angry=1, k_flat=1)
r = R[0]; r.start(6, P.suelo(272, 4.74), P.yaw); c = dict(hL=cadera(r, 'L'), hR=cadera(r, 'R'), **CODO)
r.key(6, head=(0, 5, 3), k_angry=.8, **c); r.key(14, head=(2, 8, 4)); r.key(20, head=(-3, 6, 5)); r.key(26, head=(0, 4, 2), **c)
br = dict(hL=((.20, -.30, r.H+.24), (-.3, 1, .1), (0, 0, 1)), eL=(.25, -.1, -.1)); r.key(34, head=(-3, 7, 4), chest=(0, 4, 0), **br); r.key(46, head=(1, 6, 1), hL=((.21, -.31, r.H+.22), (-.3, 1, .1), (0, 0, 1))); r.key(56, head=(0, 7, 3), chest=(0, 0, 0), **c); r.key(60)
for f, v in ((6, 0), (9, 0), (11, .7), (14, .2), (17, .9), (21, 1), (24, .4), (27, 0), (31, .5), (35, .9), (39, .3), (42, .9), (46, .5), (49, 0), (60, 0)): r.cara(f, open=v)
g_ = chica; g_.start(6, P.suelo(682, 2.42), P.yaw+180); c = dict(hR=cadera(g_, 'R'), eR=CODO['eR'], hL=((.24, .0, .50), (0, 1, 0), (0, 0, 1)))
g_.key(6, head=(0, 0, 0), **c); g_.key(24, head=(0, 0, 0)); g_.key(36, head=(0, 22, 0), chest=(0, 8, 0), hL=(g_.loc(P.P(520, 415, 2.34)), g_.dir(P.r), (0, 0, 1)), eL=(0, .3, .2)); g_.key(43, hL=(g_.loc(P.P(498, 412, 2.36)), g_.dir(P.r), (0, 0, 1))); g_.key(49, head=(1, 26, 0), hL=(g_.loc(P.P(500, 405, 2.36)), g_.dir(P.r), (0, 0, 1))); g_.key(56, head=(0, 27, 0), chest=(0, 3, 0), hL=((.24, .0, .50), (0, 1, 0), (0, 0, 1)), eL=(0, 0, 0)); g_.key(60)
cuerda(P, 'Cuerda 006', [Vector((*P.suelo(u, d), .02)) for u, d in ((180, 3.4), (225, 4.4), (330, 6.2), (420, 9.0), (480, 16.0))])
# ================================================================= 061-088 La respuesta
P = Plano(61, 88, (1.3, -2.0, 1.17), 88, 65, 240); P.clave(61, P.C, P.hz); P.clave(88, P.C, P.hz-.4, W/2-.9)
g_.start(61, P.suelo(440, 2.72), P.yaw); presentes(P, [g_]); c = dict(hR=cadera(g_, 'R'), eR=(-.6, -.45, 0), hL=((.285, -.02, .47), (.9, .5, 0), (0, 0, 1)), eL=(.3, -.2, 0))
g_.key(61, head=(0, -3, 0), k_open=1, **c); g_.key(66, head=(-2, -4, -2)); g_.key(73, head=(0, 0, 2)); 
g_.key(78, abierta=1, hR=((-.21, -.22, .60), (1, 0, 0), (0, -.2, 1)), eR=(-.4, -.1, -.1)); g_.key(82, head=(0, 6, -2)); g_.key(88, head=(0, 2, 0), hR=((-.27, -.20, .74), (1, 0, 0), (0, 0, 1)), hL=((.31, -.20, .74), (1, 0, 0), (0, 0, 1)), eL=(.4, -.1, -.2))
for f, v in ((61, .75), (64, 1), (67, .9), (70, .3), (73, 0), (77, 0), (80, .85), (83, .5), (86, 0), (88, 0)): g_.cara(f, open=v)
# ================================================================= 089-132 Las manos arriba
P = Plano(89, 132, (2.44, -3.7, 1.245), 48, 50, 190); P.mover(5.04, 16, 1.072, 1.10, 13, 26, 570, 213, 604, 224)
b_ = azul; b_.start(89, P.suelo(570, 5.04), P.yaw+22); hy = P.r; pl = dict(fL=(.09, -.16, 0), fR=(-.07, .12, 0))
gr = agarra(P, b_, P.P(653, 341, 4.72), P.P(626, 338, 4.80), P.r-P.fw*.3-Vector((0, 0, .1))); b_.key(89, pel=(0, .0, -.03), spine=(-3, 0, 0), chest=(0, 10, 0), head=(-1, -26, 0), **pl, **gr); b_.key(132, chest=(1, 9, 0), head=(-1, -28, 0))
for f, k in ((116, {}), (117, dict(half=1)), (118, dict(half=0, closed=1)), (120, dict(half=0, closed=1)), (121, dict(closed=0, slit=1)), (122, dict(slit=1)), (123, dict(slit=0)), (132, {})): b_.cara(f, **{**dict(half=0, closed=0, slit=0), **k})
g_.start(89, P.suelo(300, 3.07), P.yaw+22); ab = lambda u, v, D, s=0: (g_.loc(P.P(u, v, D)), g_.dir(P.r-P.fw*.25*s), g_.dir(Vector((0, 0, 1))+P.r*.12*s))
cod = dict(eL=(.35, -.05, -.35), eR=(-.35, -.05, -.35))
mano = lambda a, b: dict(hR=ab(a[0]-42, a[1]+16, 2.74, -1), hL=ab(*b, 2.80, 1))
g_.key(89, abierta=1, head=(4, 12, 0), k_closed=1, **mano((262, 288), (446, 318)), **cod)
for f, a, b, h in ((97, (266, 286), (446, 316), (3, 14, 3)), (104, (252, 240), (456, 358), (-2, 20, -3)), (111, (240, 262), (440, 318), (1, 22, 2)), (119, (262, 316), (424, 286), (2, 20, 3)), (126, (244, 268), (434, 306), (0, 18, 0)), (132, (246, 266), (436, 304), (0, 18, 1))): g_.key(f, k_closed=0 if f > 97 else 1, head=h, **mano(a, b))
for f, v in ((89, 1), (97, 1), (98, 0), (132, 0)): g_.cara(f, closed=v)
for f, v in ((89, 0), (93, .8), (96, .3), (99, .9), (103, .6), (107, .1), (111, .8), (115, .5), (119, .15), (123, 0), (132, 0)): g_.cara(f, open=v)
presentes(P, [b_, g_]); q = [Vector((*P.suelo(520, 6.6), .02)), Vector((*P.suelo(576, 5.7), .06)), ('m', b_, 'R'), ('m', b_, 'L'), P.P(690, 380, 4.42), P.P(738, 438, 4.10), P.P(845, 545, 3.6)]
q = [Vector((*P.suelo(455, 7.6), .02))]+q; _, E_, _ = cuerda(P, 'Cuerda 089', q); cinta(P, E_[6], (0, 0, 0))
# ================================================================= 133-173 El rival se prepara
P = Plano(133, 173, (-1.75, -5.0, .78), -41, 45, 271); P.mover(4.05, 15, 1.034, 1.05, 9, 12, 420, 130)
S = [(3, 520, 5.35), (2, 610, 5.15), (4, 708, 6.0), (6, 768, 6.9), (8, 815, 7.7), (5, 690, 7.6), (9, 852, 8.8), (7, 800, 9.8), (11, 880, 10.4), (12, 905, 11.4), (1, 392, 5.2)]
fila(P, [s[0] for s in S], 133, [P.suelo(u, d) for _, u, d in S], P.yaw-12); presentes(P, [R[0]]+[R[s[0]] for s in S]); r = R[0]
o_ = R[2]; o_.key(133, head=(0, -4, 0), k_angry=1, k_flat=1); o_.key(173, head=(0, -10, 2))
r.start(133, P.suelo(420, 4.05), P.yaw-32); H = r.H
cr = dict(hL=((-.10, -.215, H+.27), (-1, 0, .1), (0, 0, 1)), hR=((.11, -.235, H+.19), (1, 0, .1), (0, 0, 1)), eL=(.6, -.62, -.2), eR=(-.6, -.62, -.2))
r.key(133, head=(4, 14, 0), k_flat=1, k_angry=1, **cr); r.key(143, head=(3, 13, 0)); r.key(148, head=(0, 0, 0), pel=(0, 0, -.02))
up = dict(hL=((.33, -.10, H+.62), (0, 1, 0), (0, 0, 1)), hR=((-.36, -.12, H+.60), (0, 1, 0), (0, 0, 1)), eL=(.6, -.6, .2), eR=(-.6, -.6, .2)); r.key(155, chest=(-4, 0, 0), pel=(0, 0, 0), head=(-2, 4, 0), **up)
r.key(157); r.key(160, abierta=1, hL=((.30, -.13, H+.60), (1, .2, 0), (0, 0, 1)), hR=((-.36, -.14, H+.57), (1, -.2, 0), (0, 0, 1))); r.key(164, head=(-2, 2, 2))
r.key(171, pel=(0, .13, -.115), pelr=(16, 0, 0), spine=(14, 0, 0), chest=(10, 0, 0), head=(18, 6, 0), hL=((.10, -.30, .52), (1, .1, 0), (0, -.5, -1)), hR=((-.09, -.31, .50), (1, -.1, 0), (0, -.5, -1)), eL=(.2, -.05, 0), eR=(-.2, -.05, 0)); r.key(173, pel=(0, .14, -.13), head=(16, 6, 0))
for f, k in ((133, 0), (165, 0), (167, 1), (171, 1), (173, 0)): r.cara(f, closed=k)
for f, k in ((133, 0), (171, 0), (172, 1), (173, 1)): r.cara(f, slit=k)
q = [P.P(-170, 330, 3.1), P.P(0, 402, 3.3), P.P(120, 452, 3.7), Vector((*P.suelo(270, 3.95), .02)), Vector((*P.suelo(420, 4.55), .02)), Vector((*P.suelo(610, 6.0), .02)), Vector((*P.suelo(900, 11.8), .02))]; _, E_, _ = cuerda(P, 'Cuerda 133', q); cinta(P, E_[1], (0, 0, 0))
# ================================================================= 174-196 El silbato
P = Plano(174, 196, (0, -7.5, .37), 0, 50, 391); P.mover(5.34, 18, 1.02, 1.05, -3, 13, 422, 215)
def rivales_tiran(P, f0, S, zc, eje, th, fr=0, f1=None, giro=0, w0=0.0, w1=1.0):
    """th = giro mundo; tiran hacia atras. w0->w1 intensidad del tiron entre f0 y f1, escalonado."""
    e = Vector(eje).normalized()
    for n, (i, x, y) in enumerate(S):
        p = R[i]; p.start(f0, (x, y), th+giro); rn = random.Random(i*7+3); side = 1 if n % 2 else -1
        def pose(w):
            j = rn.uniform(-3, 3); hold = lambda d: Vector((x, y, 0))-e*(.18-.33*w+d)+Vector((0, 0, zc)); g = agarra(P, p, hold(-.10), hold(.10), e); 
            # la cuerda pasa por el eje comun: proyectamos y sobre la linea
            return dict(pel=(0, .10+.22*w, -.04-.17*w), pelr=(-6-10*w, 0, 0), spine=(-4-8*w, 0, 0), chest=(2-6*w, 0, 0), head=(4+2*w+j, side*(10+j*2), side*(4+4*w)), fL=(.02, -.07-.10*w, 0), fR=(-.02, .06-.04*w, 0), eL=(.3, 0, -.3), eR=(-.3, 0, -.3), k_angry=1, k_frown=(1 if i % 2 else .0), k_flat=(0 if i % 2 else 1), **g)
        p.key(f0, **pose(w0))
        if f1:
            d = (n % 3); p.key(f0+3+d, **pose(w0)); p.key(f0+13+d, **pose(w1)); p.key(f0+17+d, **pose(w1*.86)); p.key(min(f1, f0+21+d), **pose(w1)); p.key(f1, **pose(w1*.97))
yR = .42; S = [(0, .42, yR), (1, .98, yR+.12), (2, 1.52, yR-.05), (3, 1.98, yR+.16), (4, 2.55, yR), (5, 3.0, yR+.15), (6, 3.5, yR)]
rivales_tiran(P, 174, S, .88, (1, 0, 0), -90, giro=8, w0=.05)
for i, *_ in S: R[i].key(196, spine=(-9, 0, 0), pel=(0, .16, -.05))
b_.start(174, P.suelo(260, 7.0), 68); gr = agarra(P, b_, P.P(338, 344, 6.80), P.P(306, 344, 6.80), P.r)
b_.key(174, pel=(0, .05, -.05), spine=(-6, 0, 0), chest=(0, -4, 0), head=(0, 6, 0), fL=(.06, -.20, 0), fR=(-.05, .18, 0), eL=(.2, 0, -.2), eR=(-.2, 0, -.2), k_angry=.5, **gr); b_.key(196, spine=(-8, 0, 0))
g_.start(174, P.suelo(422, 5.34), 0); al = dict(hL=((.285, .06, 1.33), (1, 0, 0), (0, 0, 1)), eL=(.5, -.3, .3), abierta=0)
g_.key(174, head=(0, 0, 0), hR=((.02, -.17, .72), (1, 0, .2), (0, 0, 1)), eR=(-.4, -.1, 0), k_flat=1, **al); g_.key(180, head=(-1, 0, 1), chest=(0, 2, 0)); g_.key(188, hR=cadera(g_, 'R'), eR=CODO['eR'], chest=(0, 0, 0)); g_.key(196, head=(0, 0, 0))
kv(SILB, 0, False); kv(SILB, 174, True); kv(SILB, 221, False); presentes(P, [b_, g_]+[R[i] for i, *_ in S])
X = lambda x, z=.88: Vector((x, yR-.02, z)); hb_ = b_.M@Vector(b_.st['hL'][0])
q = [Vector((*P.suelo(-120, 6.6), .02)), Vector((*P.suelo(70, 6.8), .02)), P.P(210, 402, 6.8), ('m', b_, 'R'), ('m', b_, 'L')]+[('m', R[i], s) for i, *_ in S for s in 'RL']+[X(4.6)]
def orden(q):  # ordena los agarres segun el eje x del mundo
    w = lambda p: (p[1].M@Vector(p[1].st['h'+p[2]][0])).x if isinstance(p, tuple) else p.x
    return sorted(q, key=w)
cuerda(P, 'Cuerda 174', orden(q))
# ================================================================= 197-220 Plano abierto
P = Plano(197, 220, (-2.6, -9.8, .40), -30, 40, 352); P.mover(5.6, 17, 1.015, 1.02, -14, 1, 412, 250)
yR = -.05; x0 = P.suelo(412, 7.5); S = []
e = Vector((1, 0, 0)); xr, yr = x0
for n, i in enumerate((0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12)): S.append((i, xr+.62*n, yr+(.10 if n % 2 else 0)))
rivales_tiran(P, 197, S, .88, e, -90, f1=220, giro=6, w0=.1)
b_.start(197, P.suelo(120, 6.1), 72); gr = agarra(P, b_, Vector((*P.suelo(196, 5.95), .66)), Vector((*P.suelo(172, 5.95), .66)), P.r)
b_.key(197, pel=(0, .05, -.05), spine=(-6, 0, 0), head=(0, 4, 0), fL=(.06, -.20, 0), fR=(-.05, .18, 0), eL=(.2, 0, -.2), eR=(-.2, 0, -.2), k_angry=.5, **gr); b_.key(206); b_.key(214, spine=(-12, 0, 0), pel=(0, .09, -.07)); b_.key(220, spine=(-11, 0, 0))
g_.start(197, P.suelo(255, 4.5), P.yaw+4); g_.key(197, hR=cadera(g_, 'R'), eR=CODO['eR'], hL=((.30, -.04, .46), (.9, .5, 0), (0, 0, 1)), eL=(.4, -.3, 0), k_flat=1); g_.key(213, head=(0, 0, 0)); g_.key(217, head=(0, 62, 0), chest=(0, 40, 0), hR=((-.22, -.10, .52), (0, 1, 0), (0, 0, 1))); g_.key(220, head=(0, 68, 0), chest=(0, 45, 0))
presentes(P, [b_, g_]+[R[i] for i, *_ in S])
A0 = Vector((*P.suelo(250, 6.2), .55)); A1 = Vector((*P.suelo(320, 6.8), .50)); q = [Vector((*P.suelo(-160, 5.2), .02)), Vector((*P.suelo(-10, 5.6), .10)), Vector((*P.suelo(95, 5.95), .42)), ('m', b_, 'R'), ('m', b_, 'L'), A0, A1]+[('m', R[i], s) for i, *_ in S for s in 'RL']+[Vector((S[-1][1]+1.6, yr, .88))]
_, E_, Q = cuerda(P, 'Cuerda 197', orden(q)); hv = Vector((*P.suelo(196, 5.95), .66)); hr = Vector((xr-.35, yr, .88))
for e_, A_ in ((E_[5], A0), (E_[6], A1)):
    t = (A_.x-hv.x)/(hr.x-hv.x); T_ = hv+(hr-hv)*t; mueve(e_, 197, A_+Vector((0, 0, -.12))); mueve(e_, 201, A_+Vector((0, 0, -.10))); mueve(e_, 210, T_+Vector((0, 0, .02))); mueve(e_, 213, T_-Vector((0, 0, .01))); mueve(e_, 220, T_)
# ================================================================= 221-237 Perfil del rival
P = Plano(221, 237, (.2, -3.4, 1.084), -1, 65, 229); P.mover(3.09, 16, 1.051, 1.06, -11, 28, 606, 168)
r = R[0]; r.start(221, P.suelo(478, 3.12), P.yaw-90+16); ez = P.r+Vector((0, 0, .06)); gr = agarra(P, r, P.P(340, 383, 2.96), P.P(462, 388, 2.86), ez); H = r.H
c = dict(pelr=(-12, 0, 0), spine=(-10, 0, 0), chest=(-6, 0, 0), fL=(0, -.25, 0), fR=(0, -.1, 0), eL=(.05, 0, -.5), eR=(-.3, 0, -.5), k_angry=1, k_frown=1)
r.key(221, pel=(0, -.02, -.09), head=(-8, 10, -8), **c, **gr)
def tiron(f, dx, dz, h): g2 = agarra(P, r, P.P(340+dx, 383+dz, 2.96), P.P(462+dx, 388+dz, 2.86), ez); r.key(f, head=h, **g2)
tiron(226, 8, 0, (-6, 10, -5)); r.key(226, spine=(-15, 0, 0)); tiron(230, 3, 3, (-10, 9, -10)); r.key(230, spine=(-12, 0, 0)); tiron(234, 9, 4, (-7, 10, -6)); tiron(237, 5, 5, (-9, 9, -8)); r.key(237, spine=(-14, 0, 0))
presentes(P, [r]); cuerda(P, 'Cuerda 221', [P.P(-180, 455, 2.95), P.P(20, 432, 2.93), P.P(180, 408, 2.92), ('m', r, 'L'), ('m', r, 'R'), P.P(620, 389, 2.84), P.P(780, 389, 2.84), P.P(1080, 391, 2.84)], .021)
# ================================================================= 238-257 Tira todo el equipo
P = Plano(238, 257, (6.6, -4.30, .95), 0, 50, 253); S = []
for n, i in enumerate((4, 5, 6, 7, 8, 9, 10, 12, 11, 13)): S.append((i, 4.75+.70*n+(.12 if n > 4 else 0), 0+(.14 if n % 2 else 0)))
rivales_tiran(P, 238, S, .86, (1, 0, 0), -90, giro=10, w0=1.0)
for n, (i, *_) in enumerate(S):
    p = R[i]
    for k, f in enumerate((243, 248, 253, 257)): p.key(f+(n % 2) if f < 257 else f, spine=(-12+(3 if (k+n) % 2 else -3), 0, 0), pel=(0, .32+(.02 if (k+n) % 2 else 0), -.21))
for f in range(238, 258): t = (f-238)/19; P.clave(f, P.C+P.r*(1.95*(t+.10*math.sin(pi*t)))+P.fw*(.12*t), P.hz)
presentes(P, [R[i] for i, *_ in S]); cuerda(P, 'Cuerda 238', orden([Vector((2.0, 0, .86)), Vector((3.6, 0, .86))]+[('m', R[i], s) for i, *_ in S for s in 'RL']+[Vector((13.6, 0, .86)), Vector((15.5, 0, .86))]))
# ================================================================= 258-299 El chico sigue sonriendo
P = Plano(258, 299, (1.93, -3.56, 1.02), 37, 65, 225); an = [89, 90, 91, 94, 96, 98]; fx = [0, 8, 16, 24, 32, 41]; ease = lambda t: float(np.interp(t*41, [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 41], [0, .02, .10, .22, .34, .48, .63, .76, .88, .96, 1]))
D0 = P.F*.5/172.5; P.mover(D0, 15.5, 1.055, 98/89, 25, 12, 380, 178, 383, 181, prog=ease, pcar=ease)
b_.start(258, P.suelo(388, D0+.02), P.yaw+30); gr = agarra(P, b_, P.P(498, 377, 4.52), P.P(461, 378, 4.52), P.r)
b_.key(258, pel=(0, 0, 0), spine=(-2, 0, 0), chest=(0, 6, 0), head=(0, -4, 0), fL=(.05, -.14, 0), fR=(-.05, .12, 0), eL=(.2, 0, -.25), eR=(-.35, 0, -.25), **gr); b_.key(272, head=(0, -5, 0), k_angry=.0); b_.key(286, head=(0, -27, 0), k_angry=1); b_.key(299, head=(0, -29, 0), chest=(0, 5, 0))
presentes(P, [b_]); q = [Vector((*P.suelo(15, 6.6), .02)), Vector((*P.suelo(170, 5.6), .02)), Vector((*P.suelo(330, 4.7), .03)), P.P(415, 448, 4.42), ('m', b_, 'R'), ('m', b_, 'L'), P.P(556, 376, 4.50), P.P(740, 373, 4.46), P.P(1050, 370, 4.42)]
_, E_, _ = cuerda(P, 'Cuerda 258', q, .0205); cinta(P, E_[6], (0, 0, 0))
LN = bpy.data.objects['Lineas de la cancha']; kv(LN, 0, False); kv(LN, 61, True)
# ---- visibilidad de cuerdas
for o, i, f in CU:
    if i > 0: kv(o, 0, False)
    kv(o, i, True)
    if f < 299: kv(o, f+1, False)
# ---- interpolacion: constante al saltar de plano, suave dentro
INI = [0, 6, 61, 89, 133, 174, 197, 221, 238, 258, 300]; pl_ = lambda f: next(i for i in range(10) if INI[i] <= f+.01 < INI[i+1])
for ac in bpy.data.actions:
    for la in ac.layers:
        for st in la.strips:
            for cb in st.channelbags:
                for fc in cb.fcurves:
                    k = fc.keyframe_points
                    lin_ = 'px_por' in fc.data_path or ac.name.startswith(('Camara',)) or 'key_blocks' in fc.data_path
                    for a, b in zip(k, list(k[1:])+[k[-1]]):
                        a.interpolation = 'CONSTANT' if pl_(a.co.x) != pl_(b.co.x) or 'hide_' in fc.data_path else ('LINEAR' if lin_ else 'BEZIER'); a.handle_left_type = a.handle_right_type = 'AUTO_CLAMPED'
                    fc.update()
# ================================================================= render y composicion
rd = sc.render; rd.engine = 'BLENDER_EEVEE'; rd.resolution_x, rd.resolution_y, rd.fps = 1920, 1080, 30; sc.frame_start, sc.frame_end = 0, 299; rd.film_transparent = True; rd.use_persistent_data = True
sc.eevee.taa_render_samples = a_.muestras; sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0; sc.view_settings.gamma = 1; rd.dither_intensity = 0
for k, v in (('use_raytracing', False), ('use_shadows', True), ('shadow_ray_count', 1), ('shadow_step_count', 4)):
    if hasattr(sc.eevee, k): setattr(sc.eevee, k, v)
vf = sc.view_layers[0]; vf.name = 'Fondo'; vp = sc.view_layers.new('Personajes'); vf.samples = max(2, a_.muestras//2); vp.samples = a_.muestras
vf.layer_collection.children['Actores'].exclude = True
for n in ('Decorado', 'Publico'): vp.layer_collection.children[n].exclude = True
ng = bpy.data.node_groups.new('Composicion', 'CompositorNodeTree'); sc.compositing_node_group = ng; ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
rf = ng.nodes.new('CompositorNodeRLayers'); rf.layer = 'Fondo'; rp = ng.nodes.new('CompositorNodeRLayers'); rp.layer = 'Personajes'; bl = ng.nodes.new('CompositorNodeBlur'); ao = ng.nodes.new('CompositorNodeAlphaOver'); go = ng.nodes.new('NodeGroupOutput')
print('BLUR', [(s.name, s.type) for s in bl.inputs], 'OVER', [(s.name, s.type) for s in ao.inputs])
ng.links.new(rf.outputs['Image'], bl.inputs[0]); 
for s in bl.inputs:
    if s.name == 'Size': BS = s
for f, px in ((0, 1), (6, 2), (61, 4), (89, 3), (133, 2), (174, 1.5), (197, 1), (221, 3.5), (238, 3), (258, 3)):
    BS.default_value = (px, px); BS.keyframe_insert('default_value', frame=f)
for fc in ng.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
    for k in fc.keyframe_points: k.interpolation = 'CONSTANT'
ng.links.new(bl.outputs[0], ao.inputs['Background']); ng.links.new(rp.outputs['Image'], ao.inputs['Foreground']); ng.links.new(ao.outputs[0], go.inputs[0]); rd.use_compositing = True
rd.image_settings.file_format = 'PNG'; rd.image_settings.color_mode = 'RGB'; rd.filepath = '//frames/'
CTRL.hide_render = False
if a_.blend:
    bpy.ops.file.pack_all(); sc.frame_set(258); bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a_.blend), compress=True)
if a_.render:
    import time
    rd.resolution_percentage = a_.pct; os.makedirs(a_.render, exist_ok=True)
    for f in ([int(x) for x in a_.lista.split(',')] if a_.lista else range(a_.ini, a_.fin+1, a_.paso)):
        t = time.time(); sc.frame_set(f); print('EVAL', round(time.time()-t, 2)); rd.filepath = os.path.join(os.path.abspath(a_.render), '%04d.png' % f); bpy.ops.render.render(write_still=True); print('CUADRO', f, round(time.time()-t, 1), flush=True)

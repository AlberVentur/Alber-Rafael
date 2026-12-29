"""«¿Y si fueras el más rápido del mundo… pero cada ganador desaparece?» - prueba de 10 s (300 cuadros, 30 fps).
Uso: python carrera.py --blend carrera.blend"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import base; base.OUT = '#220A78'
from base import *
import personajes; personajes.OUT = base.OUT
from personajes import personaje
from decorado import decorado
sal = os.path.abspath(sys.argv[sys.argv.index('--blend')+1]); rn = random.Random(11)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
def coleccion(n): c = bpy.data.collections.new(n); sc.collection.children.link(c); return c
SET, EXTRA, ACT, CTRL = coleccion('Decorado'), coleccion('Publico'), coleccion('Actores'), coleccion('Camara')
decorado(SET, EXTRA); bpy.data.objects['Lineas de la cancha'].hide_render = True
INI = [0, 60, 117, 145, 181, 217, 300]; FIN = [i-1 for i in INI[1:]]
PXA, PXB = 8.0, 4.5
G = grupo_contorno(PXA, .017, 'Contorno actores'); GB = grupo_contorno(PXB, .014, 'Contorno publico'); GRUPOS = [(G, PXA), (GB, PXB)]
def kv(o, f, on):
    o.hide_render = o.hide_viewport = not on; o.keyframe_insert('hide_render', frame=f); o.keyframe_insert('hide_viewport', frame=f)
def solo(o, *planos):
    for i, a in enumerate(INI[:-1]): kv(o, a, i in planos)
# ============================================================ borrarse en particulas
def disolver(objs, nombre, centros, claves, grupo, sombra_f, solo_mat=None):
    """Material: recorta lo que queda a menos de r(f) de los centros, con filo luminoso celeste."""
    ng = bpy.data.node_groups.new('Borrado '+nombre, 'ShaderNodeTree'); ng.interface.new_socket('Entra', in_out='INPUT', socket_type='NodeSocketShader'); ng.interface.new_socket('Sale', in_out='OUTPUT', socket_type='NodeSocketShader')
    t = NT(ng); gi = t.n('NodeGroupInput'); p = t.n('ShaderNodeNewGeometry').outputs['Position']; d = None
    for c in centros:
        q = t.n('ShaderNodeVectorMath', {0: p, 1: c}, operation='DISTANCE').outputs['Value']; d = q if d is None else t.m('MINIMUM', d, q)
    R = t.n('ShaderNodeValue'); nz = t.n('ShaderNodeTexNoise', {'Vector': p, 'Scale': 26.0, 'Detail': 1.0}).outputs[0]
    e = t.m('SUBTRACT', t.m('ADD', d, t.m('MULTIPLY', t.m('SUBTRACT', nz, .5), .16)), R.outputs[0])
    glow = t.n('ShaderNodeEmission', {'Color': lin('#9FEBFF'), 'Strength': 1.25}).outputs[0]
    a = t.n('ShaderNodeMixShader', {0: t.m('LESS_THAN', e, .016), 1: gi.outputs[0], 2: glow}).outputs[0]
    b = t.n('ShaderNodeMixShader', {0: t.m('LESS_THAN', e, 0.0), 1: a, 2: t.n('ShaderNodeBsdfTransparent').outputs[0]}).outputs[0]
    t.n('NodeGroupOutput', {0: b})
    for f, r in claves: R.outputs[0].default_value = r; R.outputs[0].keyframe_insert('default_value', frame=f)
    hechos = {}
    def copia(m):
        if m.name in hechos: return hechos[m.name]
        n = m.copy(); n.name = m.name+' / '+nombre; hechos[m.name] = n; nt = n.node_tree; o = next(x for x in nt.nodes if x.type == 'OUTPUT_MATERIAL'); l = o.inputs[0].links[0]; src = l.from_socket
        g = nt.nodes.new('ShaderNodeGroup'); g.node_tree = ng; nt.links.new(src, g.inputs[0]); nt.links.new(g.outputs[0], o.inputs[0]); return n
    for o in objs:
        for s in o.material_slots:
            if not solo_mat or s.material.name.startswith(solo_mat): s.material = copia(s.material)
    for n in grupo.nodes:
        if n.type == 'SET_MATERIAL':
            m = n.inputs['Material'].default_value
            if m.name.startswith('Contorno'): n.inputs['Material'].default_value = copia(m)
            else:   # la sombra del suelo se va con ruido
                k = m.copy(); nt = k.node_tree; tt = NT.__new__(NT); tt.t = nt; o = next(x for x in nt.nodes if x.type == 'OUTPUT_MATERIAL'); src = o.inputs[0].links[0].from_socket; v = tt.n('ShaderNodeValue')
                ns = tt.n('ShaderNodeTexNoise', {'Vector': tt.n('ShaderNodeNewGeometry').outputs['Position'], 'Scale': 14.0}).outputs[0]
                mx = tt.n('ShaderNodeMixShader', {0: tt.m('LESS_THAN', ns, v.outputs[0]), 1: src, 2: tt.n('ShaderNodeBsdfTransparent').outputs[0]}); nt.links.new(mx.outputs[0], o.inputs[0]); n.inputs['Material'].default_value = k
                for f, x in sombra_f: v.outputs[0].default_value = x; v.outputs[0].keyframe_insert('default_value', frame=f)
def particulas(objs, centros, claves, f0, n, plano_i, viento, tam):
    """cubitos que nacen donde se borra la malla (posicion real del cuerpo en el cuadro f0)."""
    sc.frame_set(f0); dg = bpy.context.evaluated_depsgraph_get(); P = []
    for o in objs:
        ev = o.evaluated_get(dg); me = ev.to_mesh(); k = len(o.data.vertices)
        for q in o.data.polygons:
            c = sum((me.vertices[i].co for i in q.vertices), Vector())/len(q.vertices) if len(me.vertices) == k else None
            m = o.data.materials[q.material_index]; P.append((o.matrix_world@(c if c is not None else q.center), m, q.area))
        ev.to_mesh_clear()
    fs, rs = zip(*claves); fr = np.linspace(fs[0], fs[-1], 400); rr = np.interp(fr, fs, rs); S = []
    amax = np.percentile([x[2] for x in P], 85)
    for p, m, ar_ in P:
        d = min((p-Vector(c)).length for c in centros)
        if d < rr[-1] and rn.random() < ar_/amax: S.append((p, m, float(fr[np.argmax(rr >= d)])))
    rn.shuffle(S)
    for p, m, f in S[:n]:
        e = [x for x in m.node_tree.nodes if x.type == 'VALTORGB']; c = e[0].color_ramp.elements[1].color[:3] if e else lin('#F6F0FB')[:3]
        nm = 'Particula %02d%02d%02d' % tuple(int(x*20) for x in c); mt = MATS.get(nm)
        if rn.random() < .25: mt = plano('Particula luz', '#A8EEFF')
        elif not mt: mt, t = newmat(nm); t.emit((*c, 1))
        b = MB(); s = tam*rn.uniform(.5, 1.25); b.box((0, 0, 0), (s, s, s), mt); o = b.obj('Particula', ACT, False); vida = rn.uniform(12, 24); fi = max(INI[plano_i], f+rn.uniform(-1, 2))
        kv(o, INI[plano_i], False); kv(o, round(fi), True); kv(o, INI[plano_i+1], False)
        for u in (0, .35, 1):
            o.location = p+Vector(viento)*(u**1.3)*rn.uniform(.8, 1.2)+Vector((rn.uniform(-1, 1), rn.uniform(-1, 1), rn.uniform(-.6, 1)))*.10*u; o.scale = (1-.95*u*u,)*3; o.rotation_euler = (u*5*rn.random(), u*6*rn.random(), u*4)
            for q in ('location', 'scale', 'rotation_euler'): o.keyframe_insert(q, frame=fi+vida*u)
# ============================================================ pista, meta, podio
b = MB(); pis = plano('Pista', '#D2694C'); pis2 = plano('Pista borde', '#C25A40'); li = plano('Linea pista', '#FBF3EE')
b.poly([(-40, -4.0, .006), (40, -4.0, .006), (40, -.5, .006), (-40, -.5, .006)], pis)
for i in range(5): y = -4.0+.875*i; b.poly([(-40, y-.03, .009), (40, y-.03, .009), (40, y+.03, .009), (-40, y+.03, .009)], li)
for i in range(4):
    for j in range(16): x, y = 12+.22*i, -4.0+3.5*j/16; b.poly([(x, y, .011), (x+.22, y, .011), (x+.22, y+3.5/16, .011), (x, y+3.5/16, .011)], li if (i+j) % 2 else plano('Cuadro negro', '#2A2440'))
b.obj('Pista de carreras', SET, False)
b = MB(); rojo, blan, azu = fondo('Poste rojo', '#E2553A'), fondo('Toldo blanco', '#FFF6E4'), fondo('Arco azul', '#1C55D8'); XM = 12.4
for y in (-4.35, -.15):
    for i in range(12): b.box((XM, y, .11+.22*i), (.16, .16, .22), rojo if i % 2 else blan)
b.box((XM, -2.25, 2.40), (.16, 4.6, .74), azu)
for z in (1.98, 2.82):
    for i in range(28): b.box((XM, -4.47+.164*i, z), (.18, .164, .12), blan if i % 2 else fondo('Negro arco', '#2A2440'))
b.obj('Arco de meta', SET, False)
for rz, x in ((pi/2, XM+.10), (-pi/2, XM-.10)):
    c = bpy.data.curves.new('Texto META', 'FONT'); c.body = 'ARRIVÉE'; c.size = .66; c.align_x = c.align_y = 'CENTER'; c.extrude = .02; c.offset = .018; o = bpy.data.objects.new('Texto META', c); SET.objects.link(o); o.location = (x, -2.25, 2.39); o.rotation_euler = (pi/2, 0, rz); o.data.materials.append(plano('Amarillo meta', '#FFD23C'))
b = MB(); va = fondo('Valla', '#F4EFE6')
for i in range(16): b.box((5.2+.6*i, .28, .36), (.06, .06, .72), va)
for z in (.40, .68): b.box((9.7, .28, z), (9.2, .05, .09), va)
VA = b.obj('Valla del publico', SET, False)
PX, PY = 3.6, 1.7; b = MB(); oro = fondo('Podio', '#F3C33B'); oro2 = fondo('Podio borde', '#FFF1C9')
for dx, h in ((0, .52), (-.95, .34), (.95, .24)): b.box((PX+dx, PY, h/2), (.93, .8, h), oro); b.box((PX+dx, PY, h-.03), (.96, .84, .06), oro2)
POD = [b.obj('Podio', SET, False)]
for dx, z, s in ((0, .25, '1'), (-.95, .15, '2'), (.95, .10, '3')):
    c = bpy.data.curves.new('Texto podio '+s, 'FONT'); c.body = s; c.size = .34 if s == '1' else .22; c.align_x = c.align_y = 'CENTER'; c.offset = .012; o = bpy.data.objects.new('Texto podio '+s, c); SET.objects.link(o); o.location = (PX+dx, PY-.41, z); o.rotation_euler = (pi/2, 0, 0); o.data.materials.append(plano('Numero podio', '#B4531E')); POD.append(o)
for o in POD: solo(o, 1)
# ============================================================ reparto
def grupo_propio(n): g = G.copy(); g.name = n; GRUPOS.append((g, PXA)); return g
GH, GC = grupo_propio('Contorno heroe'), grupo_propio('Contorno campeon')
h = personaje('Heroe', dict(H=.46, shirt=('#0A39CD', '#062DA5', '#0D41DA'), pants='#1B1F55', long=1, face='azul', shoe='#1D5FC4', zapa=1, w=(.185, 0), low=.02, blanca=1, rayo=1), ACT, GH)
camp = personaje('Campeon', dict(shirt='#2F9A4C', pants='#42281C', hair=['corto', 'copete'], hc='#E2521A', stripe=[(5, 7, '#D8F0D8')], pecas=1), ACT, GC)
r1 = personaje('Corredor rojo', dict(shirt='#CF3A28', pants='#2B2B52', hair=['puas', 'puas'], hc='#1B1526', stripe=[(5, 7, '#F2CF9A')], face='rojo'), ACT, G)
r2 = personaje('Corredor morado', dict(shirt='#7B58B8', pants='#3D5C96', hair=['corto', 'rizos'], hc='#6B3420', stripe=[(4, 5, '#F1EAFA'), (6, 7, '#F1EAFA')]), ACT, G)
r3 = personaje('Corredora amarilla', dict(shirt='#D9A227', pants='#2C2C48', hair=['lateral', 'cola'], hc='#6E371D', face='mujer'), ACT, G)
TODOS = [h, camp, r1, r2, r3]
def presentes(i, L):
    for p in TODOS: p.visible(INI[i], p in L)
# mano abierta/cerrada se respeta con key()
def corre(p, f0, f1, x0, v, y, rz, ciclo, fase=0, lean=17, amp=.25, cab=(0, 0, 0), brazos=True, **cara):
    """ciclo de carrera completo, una clave por cuadro (v en m por cuadro)."""
    p.start(f0, (x0, y), rz); H = p.H; pb = p.ar.pose.bones
    for f in range(f0, f1+1):
        ph = 2*pi*((f-f0)/ciclo+fase); d = {}
        for S, s in (('L', 1), ('R', -1)):
            a = ph+(0 if s > 0 else pi); y_ = -amp*math.cos(a); up = max(0, math.sin(a)); d['f'+S] = (-s*.03, y_+.03, .19*up*(1.15 if y_ > 0 else .8))
            pb['foot_ik.'+S].rotation_euler = (.95*up*max(0, .35+y_/amp), 0, 0); pb['foot_ik.'+S].keyframe_insert('rotation_euler', frame=f)
            if brazos:
                k = math.cos(a)   # brazo contrario a la pierna
                d['h'+S] = ((s*(.235-.05*max(0, -k)), -.05+.25*k-.09, H+.19+.13*max(0, -k)-.02*k), (s*.9, .25, .2), (0, -.6, .8)); d['e'+S] = (s*.15, -.05, -.15)
        p.key(f, pel=(0, 0, -.045+.05*abs(math.sin(ph))), pelr=(lean*.5, 6*math.cos(ph), 0), spine=(lean*.5, 0, 0), chest=(0, -13*math.cos(ph), 0), head=(cab[0]+2*math.sin(2*ph), cab[1], cab[2]), **d, **cara)
    for f, x in ((f0, x0), (f1, x0+v*(f1-f0))): p.ar.location = (x, y, 0); p.ar.keyframe_insert('location', frame=f)
# publico
CR = []; col_ = ['#4FA0C8', '#D9A227', '#C0392B', '#5AA85A', '#8E63C0', '#D8748F', '#E08A3C', '#3F7FB0', '#A9BC3A', '#CF3A28', '#7A55A8', '#2F9A9C']
pel_ = [(['corto'], '#4A2E1E'), (['largo'], '#1B1526'), (['corto', 'copete'], '#DDA23A'), (['corto', 'rizos'], '#D29A34'), (['lateral', 'cola'], '#6E371D'), (['corto', 'afro'], '#33202A'), (['gorra', 'gorra'], '#1F1830'), (['largo'], '#C0561E')]
for i in range(13):
    fila = i % 2; hh, hc = pel_[(i*3) % 8]
    p = personaje('Publico %02d' % i, dict(shirt=col_[(i*5) % 12], pants=['#2C2C48', '#4A3326', '#3D5C96'][i % 3], hair=hh, hc=hc, face='mujer' if hh[0] in ('largo', 'lateral') else 'boy', stripe=[(5, 7, '#F2E6DC')] if i % 3 == 0 else None), EXTRA, GB, 1)
    x = 6.55+.50*i; p.start(0, (x, .62+.62*fila), rn.uniform(-12, 12)); H = p.H; s = 1.0+.12*fila; p.ar.scale = (s,)*3; per = rn.choice((9, 10, 11)); ph0 = rn.random()
    for k, f in enumerate(range(0, 300, 5) if False else list(range(0, 60, 5))+list(range(145, 300, 3))):
        j = abs(math.sin(pi*(f/per+ph0))); q = math.sin(2*pi*(f/per+ph0))
        p.ar.location = (x, .62+.62*fila, .17*j); p.ar.keyframe_insert('location', frame=f)
        p.key(f, hL=((.25+.06*q, -.06, H+.74+.05*j), (1, .1, 0), (.1*q, 0, 1)), hR=((-.25+.06*q, -.06, H+.74+.05*j), (1, -.1, 0), (.1*q, 0, 1)), fL=(0, 0, -.03*j), head=(-6, 6*q, 5*q), k_open=.75+.25*j, abierta=i % 3 != 0)
# ============================================================ camara
cd = bpy.data.cameras.new('Camara'); cam = bpy.data.objects.new('Camara', cd); CTRL.objects.link(cam); sc.camera = cam; cd.sensor_width = 36; cd.clip_end = 400; cam.rotation_mode = 'XYZ'
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); CTRL.objects.link(sol); sol.rotation_mode = 'QUATERNION'
wd = bpy.data.worlds.new('Mundo'); sc.world = wd; wd.use_nodes = True
for n in wd.node_tree.nodes:
    if n.type == 'BACKGROUND': n.inputs[0].default_value = (0, 0, 0, 1)
def camara(f, C, yaw, mm, pitch=0, roll=0, sh=0, luz=-38):
    psi = math.radians(yaw); cam.location = C; cam.rotation_euler = (pi/2+math.radians(pitch), math.radians(roll), psi); cd.lens = mm; cd.shift_y = sh
    cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_euler', frame=f); cd.keyframe_insert('lens', frame=f); cd.keyframe_insert('shift_y', frame=f)
    for g, px in GRUPOS: v = g.nodes['px_por_distancia'].outputs[0]; v.default_value = px/(mm/36*1920); v.keyframe_insert('default_value', frame=f)
    if f in INI:
        a = psi+math.radians(luz); sol.rotation_quaternion = Vector((-math.sin(a)*.72, math.cos(a)*.72, -.70)).to_track_quat('-Z', 'Y'); sol.keyframe_insert('rotation_quaternion', frame=f); s = Vector((-math.sin(psi+.9), math.cos(psi+.9)))*.75
        for g, _ in GRUPOS:
            for n, x in (('sombra_x', s.x), ('sombra_y', s.y)): v = g.nodes[n].outputs[0]; v.default_value = x; v.keyframe_insert('default_value', frame=f)
sm = lambda t: t*t*(3-2*t)
def cur(f, pts):   # curva suave por tramos (cuadro, valor)
    for (a, x), (b, y) in zip(pts, pts[1:]):
        if f <= b: return x+(y-x)*sm(min(1, max(0, (f-a)/(b-a))))
    return pts[-1][1]
BAR = {}
def orbita(f, obj, dist, giro, alto, mm, roll=0, luz=-38, tem=0):
    """camara que mira a 'obj' desde 'giro' grados (0 = de frente al sur) a 'dist' m y altura 'alto'; barrido rapido junto a los cortes."""
    i = next(k for k in range(6) if INI[k] <= f < INI[k+1]); a, b = f-INI[i], FIN[i]-f; w = 0
    if i > 0 and a < 5: w = -26*((5-a)/5)**2.2
    if i < 5 and b < 4: w = 24*((4-b)/4)**2.2
    psi = math.radians(giro); fw = Vector((-math.sin(psi), math.cos(psi), 0)); C = Vector(obj)-fw*dist; C.z = alto; C += tembl(f, tem); pit = math.degrees(math.atan2(obj[2]-alto, dist)); BAR[f] = abs(w)
    camara(f, C, giro-w, mm, pit, roll, 0, luz)
def tembl(f, a): return Vector((math.sin(f*2.1)*a, 0, math.sin(f*2.9+1)*a))
# ============================================================ efectos
def estelas(plano_i, n, padre, caja, largo, paso=2, cols=('#FFFFFF', '#8FE3FF', '#FFD23C'), r=.008):
    f0, f1 = INI[plano_i], FIN[plano_i]; (xa, xb), (ya, yb), (za, zb) = caja
    for i in range(n):
        L = rn.uniform(*largo); b = MB(); b.tube([(-L/2, 0, 0), (-L/6, 0, 0), (L/4, 0, 0), (L/2, 0, 0)], [r*.15, r*.8, r, r*.2], plano('Estela '+cols[i % len(cols)], cols[i % len(cols)]), seg=6); o = b.obj('Estela', ACT); o.parent = padre; o.matrix_parent_inverse = Matrix.Identity(4)
        x = rn.uniform(xa, xb); y, z = rn.uniform(ya, yb), rn.uniform(za, zb); vel = (xb-xa)/rn.uniform(5, 9)
        for f in range(f0, f1+1):
            y_ = y if plano_i != 2 or z > 1.75 else math.copysign(max(abs(y), .62), y)   # que no tapen la cara
            o.location = (x, y_, z); o.keyframe_insert('location', frame=f); x -= vel
            if x < xa: x += xb-xa; y, z = rn.uniform(ya, yb), rn.uniform(za, zb)
        solo(o, plano_i)
def salta(o):   # nada de interpolar al reaparecer delante
    pass
def polvo(plano_i, pts):
    m = plano('Polvo', '#F3D9C6')
    for f, p in pts:
        for _ in range(3):
            b = MB(); s = rn.uniform(.05, .10); b.ell((0, 0, 0), (s, s, s*.8), m, seg=10, rings=7); o = b.obj('Polvo', ACT); f_ = f+rn.uniform(0, 1.5); q = Vector(p)+Vector((rn.uniform(-.1, .1), rn.uniform(-.08, .08), .05)); kv(o, INI[plano_i], False); kv(o, round(f_), True); kv(o, min(round(f_+11), INI[plano_i+1]), False)
            for u, k in ((0, .5), (.35, 1.2), (1, .02)): o.location = q+Vector((-.25*u, 0, .16*u+.05*rn.random())); o.scale = (k,)*3; o.keyframe_insert('location', frame=f_+10*u); o.keyframe_insert('scale', frame=f_+10*u)
def confeti(plano_i, n, caja, f0, cae=.030):
    cc = ['#FF4D6D', '#FFD23C', '#38C6F4', '#7BD84F', '#B06AF0', '#FFFFFF', '#FF8A3C']; (xa, xb), (ya, yb), (za, zb) = caja; f1 = FIN[plano_i]
    for i in range(n):
        c = cc[i % 7]; b = MB(); s = rn.uniform(.018, .032); b.box((0, 0, 0), (s, .003, s*1.7), plano('Confeti '+c, c)); o = b.obj('Confeti', ACT, False); p = Vector((rn.uniform(xa, xb), rn.uniform(ya, yb), rn.uniform(za, zb))); a = [rn.uniform(-6, 6) for _ in range(3)]
        INI[plano_i] and kv(o, 0, False); kv(o, INI[plano_i], f0 <= INI[plano_i]); f0 > INI[plano_i] and kv(o, f0, True); kv(o, INI[plano_i+1], False)
        for f, k in ((f0, 0), (f1, 1)): o.location = p+Vector((rn.uniform(-.3, .3)*k, rn.uniform(-.2, .2)*k, -cae*(f1-f0)*rn.uniform(.75, 1.2)*k)); o.rotation_euler = [x+x*k*(f1-f0)*.05 for x in a]; o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_euler', frame=f)
# ============================================================ 1. Adelanta a todos (0-59)
V = .215; X0 = -6.6
corre(h, 0, 59, X0, V, -2.7, 90-22, 8, cab=(-6, -34, 0), k_angry=.5)
for p, x, v, y, c, fa in ((r1, -5.3, .105, -1.75, 13, .2), (r2, -3.9, .10, -1.1, 14, .6), (r3, -2.2, .11, -1.75, 13, .9)): corre(p, 0, 59, x, v, y, 90-16, c, fa, lean=10, amp=.19, cab=(-2, -30, 0), k_angry=1, k_open=.6)
presentes(0, [h, r1, r2, r3])
for f in range(0, 60, 1):
    x = X0+V*f; orbita(f, (x+cur(f, [(0, .1), (59, .35)]), -2.6, cur(f, [(0, .80), (28, .72), (59, .98)])), cur(f, [(0, 3.1), (26, 4.7), (59, 2.9)]), cur(f, [(0, 50), (30, 8), (59, -14)]), cur(f, [(0, .30), (28, .75), (59, 1.25)]), 36, cur(f, [(0, -5), (28, 1), (59, 3)]), tem=.012)
estelas(0, 26, h.ar, ((0, 0), (0, 0), (0, 0)) if False else ((-1.9, 1.6), (-.55, .75), (.08, 1.45)), (.35, .95)) if False else None
EJ = {}
def guia(n, claves):
    e = bpy.data.objects.new(n, None); CTRL.objects.link(e)
    for f, x, y in claves: e.location = (x, y, 0); e.keyframe_insert('location', frame=f)
    return e
estelas(0, 30, guia('Guia 1', ((0, X0, -2.7), (59, X0+V*59, -2.7))), ((-2.9, 2.4), (-.7, .9), (.06, 1.75)), (.35, 1.1))
polvo(0, [(f, (X0+V*f-.12, -2.72, 0)) for f in range(1, 58, 4)])
# ============================================================ 2. El campeon anterior se borra (60-116)
Hc = camp.H; Z1 = .52
def en_podio(p, dx, z, rz):
    p.start(60, (PX+dx, PY), rz); p.ar.location.z = z; p.ar.keyframe_insert('location', frame=60)
en_podio(camp, 0, Z1, 4); en_podio(r1, -.95, .34, 8); en_podio(r3, .95, .24, -8)
arr = lambda s, dz=0, dx=0: ((s*(.29+dx), -.05, Hc+.75+dz), (1, .1*s, 0), (.1*s, 0, 1))
for f, dz, y in ((60, -.06, 6), (66, .02, -5), (72, -.04, 6), (78, .02, -4), (84, 0, 0)): camp.key(f, hL=arr(1, dz), hR=arr(-1, dz), pel=(0, 0, dz*.4-.01), head=(-5, y, y*.6), k_open=1)
camp.key(90, head=(4, -24, 0), k_open=.1, k_angry=0, k_flat=1); camp.key(95, head=(4, -26, 0), k_open=0, k_susto=1, k_flat=0, hL=arr(1, -.06, .02), hR=arr(-1, -.10, .02)); camp.key(116, head=(-4, -20, 4), hR=arr(-1, -.14, .02))
baja = dict(hL=((.10, -.20, Hc+.24), (1, .3, 0), (0, 0, 1)), hR=((-.10, -.20, Hc+.24), (1, -.3, 0), (0, 0, 1)), eL=(.25, -.2, 0), eR=(-.25, -.2, 0))
for p, s in ((r1, 1), (r3, -1)):
    for f in range(60, 90, 4): k = .055 if (f//4) % 2 else 0; q = dict(baja); q['hL'] = ((.035+k, -.23, p.H+.26), (0, 1, 0), (0, 0, 1)); q['hR'] = ((-.035-k, -.23, p.H+.26), (0, 1, 0), (0, 0, 1)); p.key(f, **q, head=(0, s*22, 0), abierta=1)
    p.key(92, head=(-4, s*48, 0)); p.key(98, head=(-6, s*56, 0), chest=(0, s*18, 0), spine=(-6, 0, 0), k_susto=1, k_angry=0, hL=((.30, -.16, p.H+.52), (1, 0, 0), (0, 0, 1)), hR=((-.30, -.16, p.H+.52), (1, 0, 0), (0, 0, 1))); p.key(116, spine=(-9, 0, 0))
presentes(1, [camp, r1, r3])
for f in range(60, 117): orbita(f, (PX, PY, cur(f, [(60, 1.35), (84, 1.42), (90, 1.55), (116, 1.18)])), cur(f, [(60, 5.3), (82, 4.2), (89, 3.45), (116, 4.1)]), cur(f, [(60, -26), (86, 4), (116, 22)]), cur(f, [(60, .55), (86, 1.25), (116, 1.75)]), 37, cur(f, [(60, 3), (86, 0), (92, -3), (116, 0)]), tem=.010 if f > 87 else 0)
c0 = [(PX-.33, PY-.05, Z1+Hc+.82), (PX+.33, PY-.05, Z1+Hc+.82)]; cl = [(60, -1), (87, -.05), (88, 0), (100, .52), (112, 1.35), (116, 1.7)]
disolver([camp.body, camp.pu, camp.ma, camp.fc], 'campeon', c0, cl, GC, ((60, 0), (100, .3), (113, 1)))
# medalla
b = MB(); cin = plano('Cinta medalla', '#E0304A'); om = tela('Medalla', '#FFC928', '#D9930C', '#FFE680', uvn=False)
b.ell((0, 0, 0), (.062, .014, .062), om, seg=20, rings=12); b.ell((0, -.009, 0), (.045, .010, .045), tela('Medalla centro', '#FFE27A', '#F0B52A', '#FFF3B8', uvn=False), seg=16, rings=10)
for s in (1, -1): b.tube([(0, .0, .055), (s*.05, .012, .13), (s*.075, .04, .19)], [(.016, .004)]*3, cin, seg=8, ref=(1, 0, 0))
MED = b.obj('Medalla', ACT); g_ = MED.modifiers.new('Contorno', 'NODES'); g_.node_group = G; solo(MED, 1); zc = Z1+Hc+.23
for f, z, y, rx, rz in ((60, zc, -.150, 0, 0), (100, zc, -.150, 0, 0), (107, Z1+.03, -.30, -1.3, .5), (110, Z1+.15, -.33, -.6, 1.2), (113, Z1+.03, -.35, -1.45, 1.6), (115, Z1+.05, -.35, -1.3, 1.7), (116, Z1+.03, -.35, -1.45, 1.7)): MED.location = (PX, PY+y, z); MED.rotation_euler = (rx, 0, rz); MED.keyframe_insert('location', frame=f); MED.keyframe_insert('rotation_euler', frame=f)
particulas([camp.body, camp.pu], c0, cl[2:], 90, 230, 1, (.75, .1, .75), .040)
confeti(1, 26, ((PX-1.8, PX+1.8), (PY-.8, PY+.5), (.9, 2.6)), 60, .016)
# ============================================================ 3. Corres (117-144)
X3 = -5.0; V3 = .23; corre(h, 117, 144, X3, V3, -2.25, 90-8, 8, .3, cab=(-9, -4, 0), lean=20, k_angry=1, k_flat=1); presentes(2, [h])
for f in range(117, 145): x = X3+V3*(f-117); orbita(f, (x, -2.25, cur(f, [(117, .55), (144, .98)])), cur(f, [(117, 2.7), (131, 2.0), (144, 1.55)]), cur(f, [(117, 108), (144, 66)]), cur(f, [(117, .22), (144, .85)]), 32, cur(f, [(117, 7), (131, -4), (144, 4)]), -30, .016)
estelas(2, 46, guia('Guia 3', ((117, X3, -2.25), (144, X3+V3*27, -2.25))), ((-5.0, 2.0), (-1.7, 1.7), (.05, 2.1)), (.5, 1.4), r=.010)
polvo(2, [(f, (X3+V3*(f-117)-.1, -2.25, 0)) for f in range(118, 143, 4)])
# ============================================================ 4. Cruza la meta (145-180)
FC = 164; V4 = .19; X4 = 12.05-V4*(FC-145)
corre(h, 145, 180, X4, V4, -2.35, 90-26, 8, 0, cab=(-6, -14, 0), lean=14, k_angry=.6)
for f in range(FC-3, 181):   # brazos arriba al romper la cinta
    k = sm(min(1, (f-FC+3)/7)); q = math.sin(f*.8); H = h.H
    h.key(f, **{'h'+S: ((s*(.24+.05*k), -.06-.10*(1-k), H+.22+.52*k+.02*q), (1, .1*s, 0), (.1*s, 0, 1)) for S, s in (('L', 1), ('R', -1))}, eL=(.1, 0, 0), eR=(-.1, 0, 0), pel=(0, 0, .02*abs(q)), k_open=k, k_angry=.6*(1-k), head=(-9*k-3, -20, 0))
for f, x in ((145, X4), (FC+4, X4+V4*(FC+4-145)), (180, X4+V4*(FC+4-145)+.115*12)): h.ar.location = (x, -2.35, 0); h.ar.keyframe_insert('location', frame=f)
presentes(3, [h])
for f in range(145, 181): x4 = float(np.interp(f, [145, FC+4, 180], [X4, X4+V4*(FC+4-145), X4+V4*(FC+4-145)+1.38])); orbita(f, (cur(f, [(145, 11.6), (160, 12.2), (180, x4)]), -2.35, cur(f, [(145, 1.55), (162, 1.35), (180, 1.02)])), cur(f, [(145, 5.4), (161, 4.5), (168, 3.3), (180, 2.7)]), cur(f, [(145, 84), (162, 70), (180, 44)]), cur(f, [(145, .40), (164, .55), (180, 1.05)]), 31, cur(f, [(145, -4), (164, 0), (169, 4), (180, 0)]), -30, .022 if FC <= f < FC+8 else .004)
# cinta
N = 40; mc = tela('Cinta meta', '#F0283C', '#B8102E', '#FF5560', uvn=False); ys = np.linspace(-1.95, 1.95, N); base_ = [(0, y, .72+dz) for y in ys for dz in (.05, -.05)]
me = bpy.data.meshes.new('Cinta'); me.from_pydata(base_, [], [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(N-1)]); me.materials.append(mc); CI = bpy.data.objects.new('Cinta de meta', me); ACT.objects.link(CI); CI.shape_key_add(name='Basis')
def forma(n, fn):
    k = CI.shape_key_add(name=n)
    for i, y in enumerate(ys):
        for j, dz in enumerate((.05, -.05)): k.data[2*i+j].co = fn(y, dz)
    return k
def cola(fa):
    def fn(y, dz):
        a = abs(y); s = 1 if y > 0 else -1
        if a < .2: return (.16-.9*a*a, y, .70+dz)
        L = a-.2; return (.12-L*.92, s*(.21+.10*L)+.10*math.sin(5*L+fa)*L, .70+dz*(1-.1*L)-.10*L+.12*math.sin(4.5*L+fa*1.3)*L)
    return fn
forma('empuje', lambda y, dz: (.42*math.exp(-(y/.42)**2), y, .72+dz)); forma('ola1', cola(0)); forma('ola2', cola(2.4)); sk = CI.data.shape_keys.key_blocks
def cl_(f, x, **d):
    CI.location = (x, -2.35, 0); CI.keyframe_insert('location', frame=f)
    for n in ('empuje', 'ola1', 'ola2'): sk[n].value = d.get(n, 0); sk[n].keyframe_insert('value', frame=f)
cl_(145, 12.15); cl_(FC-1, 12.15); cl_(FC+1, 12.18, empuje=1)
for n, f in enumerate(range(FC+3, 181, 2)): h_x = float(np.interp(f, [145, FC+4, 180], [X4, X4+V4*(FC+4-145), X4+V4*(FC+4-145)+1.38])); cl_(f, h_x+.02, **{'ola1': .5+.5*math.cos(n*1.3), 'ola2': .5-.5*math.cos(n*1.3)})
so = CI.modifiers.new('Grosor', 'SOLIDIFY'); so.thickness = .012; g_ = CI.modifiers.new('Contorno', 'NODES'); g_.node_group = G; solo(CI, 3)
estelas(3, 16, guia('Guia 4', ((145, X4, -2.35), (180, X4+V4*35, -2.35))), ((-3.2, .4), (-.6, .6), (.1, 1.5)), (.4, 1.0))
polvo(3, [(f, (X4+V4*(f-145)-.1, -2.35, 0)) for f in range(146, 172, 4)])
confeti(3, 110, ((12.2, 15.6), (-3.9, -.9), (1.2, 3.4)), FC, .034)
# ============================================================ 5. Todos gritan (181-216)
presentes(4, [])
for f in range(181, 217): orbita(f, (cur(f, [(181, 7.7), (216, 10.6)]), .75, cur(f, [(181, 1.05), (216, 1.22)])), cur(f, [(181, 3.9), (198, 3.0), (216, 3.6)]), cur(f, [(181, -24), (216, 20)]), cur(f, [(181, .55), (200, 1.1), (216, 1.95)]), 33, cur(f, [(181, -5), (199, 4), (216, -2)]), tem=.014)
confeti(4, 90, ((7.2, 12.2), (-1.4, .3), (.9, 3.2)), 181, .030)
# ============================================================ 6. Sus manos se borran (217-299)
HX, HY, Y6 = 14.6, -2.3, 40; h.start(217, (HX, HY), Y6+4); H = h.H
for S in 'LR': pb = h.ar.pose.bones['foot_ik.'+S]; pb.rotation_euler = (0, 0, 0); pb.keyframe_insert('rotation_euler', frame=217)
arh = lambda s, dz: ((s*.29, -.06, H+.74+dz), (1, .1*s, 0), (.1*s, 0, 1)); mano = lambda s, dz=0, dx=0: ((s*(.235+dx), -.31, H+.255+dz), (1, 0, 0), (s*.10, -.05, 1))
co = dict(eL=(.16, -.1, -.25), eR=(-.16, -.1, -.25))
for f, dz in ((217, .02), (222, -.05), (227, .02), (232, -.04)): h.key(f, hL=arh(1, dz), hR=arh(-1, dz), pel=(0, 0, dz*.5-.01), head=(-5, -4, 4*math.sin(f)), k_open=1, k_angry=0, k_susto=0, abierta=1, fL=(.03, 0, 0), fR=(-.03, 0, 0), spine=(0, 0, 0), chest=(0, 0, 0), pelr=(0, 0, 0), eL=(0, 0, 0), eR=(0, 0, 0))
h.key(240, hL=arh(1, -.06), hR=arh(-1, -.06), head=(0, -2, 0), k_open=.2); h.key(249, hL=mano(1), hR=mano(-1), head=(9, 14, 0), k_open=0, k_flat=1, spine=(3, 0, 0), **co)
h.key(256, head=(10, 16, 0)); h.key(262, head=(10, -15, 0)); h.key(268, head=(7, -13, 0), k_flat=.5, k_susto=.5); h.key(274, head=(0, 0, 0), k_flat=0, k_susto=1, spine=(-2, 0, 0))
for f in range(277, 300, 2): a = .004*(-1)**(f//2); h.key(f, head=(-2, 1.2*(-1)**(f//2), 0), hL=mano(1, a), hR=mano(-1, -a))
presentes(5, [h])
psi = math.radians(Y6); fw = Vector((-math.sin(psi), math.cos(psi), 0)); P6 = Vector((HX, HY, 0))
for f in range(217, 300): orbita(f, (HX, HY, cur(f, [(217, .98), (246, .95), (268, .93), (276, 1.10), (299, 1.06)])), cur(f, [(217, 4.3), (240, 2.9), (266, 2.35), (275, 1.95), (299, 2.25)]), cur(f, [(217, Y6+46), (244, Y6+6), (268, Y6-14), (299, Y6+10)]), cur(f, [(217, 1.9), (244, 1.0), (268, 1.20), (278, .95), (299, .90)]), 42, cur(f, [(217, 5), (244, 0), (268, -3), (299, 3)]), tem=.007 if f > 268 else 0)
M6 = h.M; c6 = [tuple(M6@(Vector(mano(s)[0])+Vector((0, 0, .10)))) for s in (1, -1)]; cl6 = [(217, -1), (256, -.08), (260, -.02), (272, .09), (288, .17), (299, .235)]
disolver([h.body, h.pu, h.ma], 'heroe', c6, cl6, GH, ((0, 0), (299, 0)), ('Mano', 'Piel blanca', 'Manga', 'Linea dedos'))
particulas([h.ma, h.body], c6, cl6[2:], 270, 170, 5, (.28, -.05, .62), .020)
confeti(5, 60, ((HX-2.6, HX+.8), (HY-1.0, HY+2.2), (1.2, 2.9)), 217, .024)
# ============================================================ interpolacion
pl_ = lambda f: next((i for i in range(6) if INI[i] <= f+.01 < INI[i+1]), 6)
for ac in bpy.data.actions:
    for la in ac.layers:
        for st in la.strips:
            for cb in st.channelbags:
                for fc in cb.fcurves:
                    k = fc.keyframe_points; w = 'Estela' in ac.name; dp = fc.data_path; li_ = w or 'default_value' in dp or 'key_blocks' in dp or ac.name.startswith(('Camara', 'Guia', 'Confeti', 'Corredor')) or (dp == 'location')
                    for a, b_ in zip(k, list(k[1:])+[k[-1]]):
                        salto = w and dp == 'location' and abs(b_.co.y-a.co.y) > .9
                        a.interpolation = 'CONSTANT' if pl_(a.co.x) != pl_(b_.co.x) or 'hide_' in dp or salto or 'sombra' in dp or (ac.name.startswith('Sol')) else ('LINEAR' if li_ else 'BEZIER'); a.handle_left_type = a.handle_right_type = 'AUTO_CLAMPED'
                    fc.update()
# ============================================================ render y composicion
rd = sc.render; rd.engine = 'BLENDER_EEVEE'; rd.resolution_x, rd.resolution_y, rd.fps = 1920, 1080, 30; sc.frame_start, sc.frame_end = 0, 299; rd.film_transparent = True; rd.use_persistent_data = False
rd.use_motion_blur = True; rd.motion_blur_shutter = .55; sc.eevee.motion_blur_steps = 1; sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; rd.dither_intensity = 0
for k, v in (('use_raytracing', False), ('use_shadows', True), ('shadow_ray_count', 1), ('shadow_step_count', 4)):
    if hasattr(sc.eevee, k): setattr(sc.eevee, k, v)
vf = sc.view_layers[0]; vf.name = 'Fondo'; vp = sc.view_layers.new('Personajes'); vf.samples = 8; vp.samples = 16; vf.use_motion_blur = False   # el fondo se barre en composicion
vf.layer_collection.children['Actores'].exclude = True
for n in ('Decorado', 'Publico'): vp.layer_collection.children[n].exclude = True
ng = bpy.data.node_groups.new('Composicion', 'CompositorNodeTree'); sc.compositing_node_group = ng; ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor'); N_ = ng.nodes; Lk = ng.links.new
rf = N_.new('CompositorNodeRLayers'); rf.layer = 'Fondo'; rp = N_.new('CompositorNodeRLayers'); rp.layer = 'Personajes'; bl = N_.new('CompositorNodeBlur'); Lk(rf.outputs['Image'], bl.inputs[0])
BB = [(30, 1.5), (4, 4), (11, 11), (2.5, 2.5), (0, 0), (5, 5)]
for f in range(300):
    i = next(k for k in range(6) if INI[k] <= f < INI[k+1]); w = BAR.get(f, 0); px = (BB[i][0]+w*4.5, BB[i][1]); bl.inputs['Size'].default_value = px; bl.inputs['Size'].keyframe_insert('default_value', frame=f)
for fc in ng.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
    for k in fc.keyframe_points: k.interpolation = 'CONSTANT'
# halo azul: silueta de los personajes desenfocada y tenida, debajo de ellos
ha = N_.new('CompositorNodeBlur'); ha.inputs['Size'].default_value = (13, 13); Lk(rp.outputs['Alpha'], ha.inputs[0])
sa = N_.new('CompositorNodeSetAlpha'); sa.inputs['Image'].default_value = lin('#2B3BFF'); fm = N_.new('ShaderNodeMath'); fm.operation = 'MULTIPLY'; fm.inputs[1].default_value = .62; Lk(ha.outputs[0], fm.inputs[0]); Lk(fm.outputs[0], sa.inputs['Alpha'])
a1 = N_.new('CompositorNodeAlphaOver'); Lk(bl.outputs[0], a1.inputs['Background']); Lk(sa.outputs[0], a1.inputs['Foreground']); a2 = N_.new('CompositorNodeAlphaOver'); Lk(a1.outputs[0], a2.inputs['Background']); Lk(rp.outputs['Image'], a2.inputs['Foreground'])
go = N_.new('NodeGroupOutput'); Lk(a2.outputs[0], go.inputs[0]); rd.use_compositing = True
rd.image_settings.file_format = 'PNG'; rd.image_settings.color_mode = 'RGB'; rd.filepath = '//frames/'
bpy.ops.file.pack_all(); sc.frame_set(0); bpy.ops.wm.save_as_mainfile(filepath=sal, compress=True); print('PARTICULAS', sum(o.name.startswith('Particula') for o in bpy.data.objects)); print('LISTO', len(bpy.data.objects))

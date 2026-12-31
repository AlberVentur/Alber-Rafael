"""Teatro 3D: motor comun de las escenas donde los personajes actuan. Lo cargan los guiones de planos con exec."""
import sys, os, json, time
if 'TI' not in globals(): sal = os.path.abspath(sys.argv[1]); TI = json.load(open(os.environ['TIEMPOS']))   # segundos de cada plano
from elenco import *
from elenco import E, E2
import laminas as LA, decorado as DE
from manos import manos_nuevas
from actua import Actor, trenzas_vivas
FPS = 30
T = TI['t']; NF = round(T[-1]*FPS); INI = [round(x*FPS) for x in T]
bpy.ops.wm.read_factory_settings(use_empty=True); base.MATS.clear(); sc = bpy.context.scene
def coleccion(n): c = bpy.data.collections.new(n); sc.collection.children.link(c); return c
SET, EXTRA, ACT, CTRL = [coleccion(n) for n in ('Decorado', 'Publico', 'Actores', 'Camara')]
MONTA(SET, EXTRA) if 'MONTA' in globals() else DE.decorado(SET, EXTRA)
PXA, PXB = (6.4, 5.0) if E2 else (7.0, 4.6); G = grupo_contorno(PXA, .017, 'Contorno actores'); GB = grupo_contorno(PXB, .014, 'Contorno publico'); GRUPOS = [(G, PXA), (GB, PXB)]
def esp(q, **k): d = dict(E[q][0]); d.update(k); return d
if 'MONTA' not in globals(): h = manos_nuevas(personaje('Heroe', esp('heroe'), ACT, G, 2)); l = manos_nuevas(personaje('Lina', esp('lina'), ACT, G, 2)); print('trenzas', trenzas_vivas(l))
NP = len(T)-1
sm = lambda t: (lambda q: q*q*(3-2*q))(min(1., max(0., t)))
def cur(t, pts):
    if t <= pts[0][0]: return pts[0][1]
    for (a, x), (b, y) in zip(pts, pts[1:]):
        if t <= b: return x+(y-x)*sm((t-a)/(b-a))
    return pts[-1][1]
# ------------------------------------------------------------ poses
if 'MONTA' not in globals(): H, HL = h.H, l.H
PU, IN = (1, 0, 0, 0), (0, 0, 0, 1); AG = (.55, 0, 0, 0)
FL = lambda s, H, f=0: ((s*.235, -.03+f, H-.02), (-.55, -.85*s, 0), (s*.10, -.05, -1))
JA = lambda s, H: ((s*.275, -.03, H+.06), (.6, s*.8, 0), (0, -.3, 1))
AR = lambda s, H, dx=0, g=0: ((s*(.29+dx), -.05, H+.70), (-1, .1*s, 0), (s*(.16+g), 0, 1))
CA = lambda s, H: ((s*.285, -.16, H+.50), (-1, 0, 0), (s*.12, 0, 1))
OF = lambda s, H, dx=0, dz=0: ((s*(.235+dx), -.27, H+.25+dz), (1, 0, 0), (s*.40, -.45, .85))
#CR0 = lambda H, dz=0: ((-.12, -.27, H+.27+dz), (.85, -.25, .45), (.25, -.15, 1))     # mira el cronometro: esfera hacia su cara
#CR1 = lambda H: ((-.17, -.40, H+.40), (-.1, -1, .05), (0, -.1, 1))                       # lo ensena: esfera hacia delante
def corre_en(cam, ciclo, lean=17, amp=.25, brazo=.25, **ca):
    """pose de carrera en el instante t sobre un camino cam(t) -> x, y, yaw"""
    def fn(t):
        x, y, yaw = cam(t); ph = 2*pi*t*FPS/ciclo; d = dict(x=x, y=y, yaw=yaw)
        for S, s in (('L', 1), ('R', -1)):
            a = ph+(0 if s > 0 else pi); y_ = amp*math.cos(a); up = max(0, math.sin(a)); k = -math.cos(a)   # en el aire el pie va de atras hacia delante
            d['f'+S] = (-s*.03, y_+.03, .19*up*(1.15 if y_ > 0 else .8)); d['paso'+S] = .95*up*max(0, .35+y_/amp); d['h'+S] = ((s*(.235-.05*max(0, -k)), -.14+brazo*k, H+.19+.13*max(0, -k)-.02*k), (s*.9, .25, .2), (0, -.6, .8)); d['e'+S] = (s*.15, -.05, -.15); d['m'+S] = PU
        d.update(pel=(0, 0, -.045+.05*abs(math.sin(ph))), pelr=(lean*.5, -6*math.cos(ph), 0), spine=(lean*.5, 0, 0), chest=(0, 13*math.cos(ph), 0), head=(-6+2*math.sin(2*ph), 0, 0)); d.update({'k_'+k: v for k, v in ca.items()}); return d
    return fn
SENT = lambda H, s=1: dict(pel=(0, 0, .135-H), pelr=(-8, 0, 0), spine=(10, 0, 0), chest=(4, 0, 0), fL=(.06, -H*.86, .055), fR=(-.05, -H*.80, .055), pasoL=-1.15, pasoR=-1.15, hL=((.30, -.02, .075), (0, -1, .1), (.35, -.9, -.12)), hR=((-.30, -.02, .075), (0, 1, .1), (-.35, -.9, -.12)), mL=(0, 0, 0, 0), mR=(0, 0, 0, 0))   # sentado en el suelo con las piernas estiradas
CC = (0.2, -.2)   # centro de la cancha
X = []   # (plano, actor)
def acto(i, p, guion, **k): a = Actor(p, INI[i]/FPS, (INI[i+1]-1)/FPS, [(T[i]+t, d) for t, d in guion], **{q: ([(T[i]+u, T[i]+v) for u, v in w] if q == 'habla' else [T[i]+u for u in w] if q == 'parp' else w) for q, w in k.items()}); X.append((i, a)); return a
W_ = lambda i: T[i+1]-T[i]
def ubica(pres):
    """escribe las actuaciones; pres = {personaje: planos donde se ve}"""
    for i, a in X: a.p.start(a.n0, a.pos[a.n0][:2], a.pos[a.n0][2]); a.fija()
    for p, L in pres.items():
        for i in range(NP): p.visible(INI[i], i in L)
rn = random.Random(5)
# ------------------------------------------------------------ camara y luz
cd = bpy.data.cameras.new('Camara'); cam = bpy.data.objects.new('Camara', cd); CTRL.objects.link(cam); sc.camera = cam; cd.sensor_width = 36; cd.sensor_fit = 'HORIZONTAL'; cd.clip_start = .03; cd.clip_end = 400
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); CTRL.objects.link(sol); sol.rotation_mode = 'QUATERNION'
mirar_a = lambda p, q: math.degrees(math.atan2(q[0]-p[0], -(q[1]-p[1])))
BARR = []   # giro de camara por cuadro (el montaje lo usa para el desenfoque del barrido)
def camara(mirada, entra=(), sale=()):
    YAWL = {}
    for f in range(NF):
        t = f/FPS; C, O, mm, ro = mirada(t); d = O-C; psi = math.atan2(-d.x, d.y); pit = math.atan2(d.z, math.hypot(d.x, d.y)); i = max(k for k in range(NP) if INI[k] <= f)
        a, b = f-INI[i], INI[i+1]-1-f; w = 0   # barrido seco al empezar y acabar los planos de accion
        if i in entra and a < 4: w = -.42*((4-a)/4)**2.2
        if i in sale and b < 3: w = .36*((3-b)/3)**2.2
        cam.location = C; R = Matrix.Rotation(psi-w, 3, 'Z')@Matrix.Rotation(pi/2+pit, 3, 'X')@Matrix.Rotation(math.radians(ro), 3, 'Z'); cam.rotation_mode = 'QUATERNION'; q = R.to_quaternion(); YAWL.get('q') and q.dot(YAWL['q']) < 0 and q.negate(); YAWL['q'] = q; cam.rotation_quaternion = q; cd.lens = mm
        cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_quaternion', frame=f); cd.keyframe_insert('lens', frame=f)
        if f in INI or f == 0:   # la luz se coloca para cada plano
            m = mirada((INI[i]+INI[i+1])/2/FPS); e = m[1]-m[0]; ps = math.atan2(-e.x, e.y); al = ps+math.radians(-40); sol.rotation_quaternion = Vector((-math.sin(al)*.72, math.cos(al)*.72, -.70)).to_track_quat('-Z', 'Y'); sol.keyframe_insert('rotation_quaternion', frame=f); s = Vector((-math.sin(ps+.95*-1), math.cos(ps+.95*-1)))*.72
            for g, px in GRUPOS:
                v = g.nodes['px_por_distancia'].outputs[0]; v.default_value = px/(mm/36*1920); v.keyframe_insert('default_value', frame=f)
                for n, x in (('sombra_x', s.x), ('sombra_y', s.y)): v = g.nodes[n].outputs[0]; v.default_value = x; v.keyframe_insert('default_value', frame=f)
        BARR.append(dict(yaw=psi-w, pit=pit, mm=mm, C=list(C), R=[list(x) for x in R]))
# ------------------------------------------------------------ efectos
def kv(o, f, on): o.hide_render = o.hide_viewport = not on; o.keyframe_insert('hide_render', frame=f); o.keyframe_insert('hide_viewport', frame=f)
def polvo(f, p, v=(0, 0), s=1, n=3):
    m = plano('Polvo', '#F6E0CF'); m2 = plano('Polvo 2', '#E3BFAA')
    for j in range(n):
        b = MB(); r = rn.uniform(.05, .10)*s; b.ell((0, 0, 0), (r, r, r*.85), m2 if j % 3 == 2 else m, seg=14, rings=9); o = b.obj('Polvo', ACT); f_ = f+rn.randint(0, 1); q = Vector((p[0]+rn.uniform(-.1, .1), p[1]+rn.uniform(-.08, .08), .05)); vi = rn.randint(8, 13); kv(o, 0, False); kv(o, f_, True); kv(o, f_+vi, False); w = Vector((v[0]*rn.uniform(.5, 1.2)+rn.uniform(-.1, .1), v[1]*rn.uniform(.5, 1.2)+rn.uniform(-.1, .1), rn.uniform(.10, .34)*s))
        for u, k in ((0, .4), (.25, 1.15), (1, .02)): o.location = q+w*u**.6; o.scale = (k,)*3; o.keyframe_insert('location', frame=f_+vi*u); o.keyframe_insert('scale', frame=f_+vi*u)
def estela(i, camino, dur=.20, ret=0, alto=((.30, .05, '#2F6BFF'), (.72, .045, '#FFFFFF'), (1.12, .06, '#2F6BFF'), (.95, .02, '#FFD23C'), (.50, .02, '#8FE3FF'))):
    for f in range(INI[i], INI[i+1]):   # cintas que van justo detras, una malla por cuadro
        b = MB(); hay = 0
        for z, r, c in alto:
            P = [camino(max(T[i]+ret, f/FPS-dur*j/9-.028)) for j in range(10)]; P = [Vector((x, y, z+.03*math.sin(f*.9+j))) for j, (x, y, *_) in enumerate(P)]
            if (P[0]-P[-1]).length < .25: continue
            hay = 1; Q = [P[0]]; [Q.append(q) for q in P[1:] if (q-Q[-1]).length > .02]; b.tube(Q, [r*(1-j/len(Q))**.8+.002 for j in range(len(Q))], plano('Estela '+c, c), seg=8, ref=(0, 0, 1))
        if hay: o = b.obj('Estela', ACT); kv(o, 0, False); kv(o, f, True); kv(o, f+1, False)
def _moneda():
    """moneda de un dolar: disco dorado con borde y signo en las dos caras (malla compartida)."""
    b = MB(); or_, bo, si = plano('Moneda oro', '#FFCB35'), plano('Moneda borde', '#EE9F1C'), plano('Moneda signo', '#A85A0C'); R = .088
    b.ell((0, 0, 0), (R, .017, R), bo, seg=30, rings=12)
    for s in (1, -1):
        b.ell((0, s*.008, 0), (R*.80, .013, R*.80), or_, seg=26, rings=10); P = [Vector((.036*math.cos(a)*s, s*.0215, .022+.022*math.sin(a))) for a in np.linspace(.5, 4.6, 8)]; P += [Vector((-p.x, p.y, -p.z)) for p in reversed(P)]; b.tube(P, [.0072]*len(P), si, seg=6, ref=(0, 1, 0)); b.tube([Vector((0, s*.0215, .064)), Vector((0, s*.0215, -.064))], [.006, .006], si, seg=6, ref=(0, 1, 0))
    o = b.obj('Moneda', ACT); me = o.data; bpy.data.objects.remove(o); return me
MON = _moneda()
def moneda(f0, f1, claves, esc=1.):
    """claves: [(cuadro, (x, y, z), (rx, ry, rz))]; se ve de f0 a f1."""
    o = bpy.data.objects.new('Moneda', MON); ACT.objects.link(o); m = o.modifiers.new('Contorno', 'NODES'); m.node_group = G; kv(o, 0, False); kv(o, f0, True); kv(o, f1, False); o.scale = (esc,)*3
    for f, p, r in claves: o.location = p; o.rotation_euler = r; o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_euler', frame=f)
    return o
def salta(f0, f1, p, v, g=9., dur=1.4, giro=16., esc=1.):
    """moneda que brota de p con velocidad v, da vueltas, bota dos veces y queda tumbada."""
    x, y, z = p; vx, vy, vz = v; K = []; a = rn.uniform(0, 6); b = 0; rz = rn.uniform(0, 6); suelo = .024
    for f in range(f0, min(f1, f0+round(dur*FPS*1.6))+1):
        K.append((f, (x, y, z), (a, 0, rz))); vz -= g/FPS; x += vx/FPS; y += vy/FPS; z += vz/FPS; a += giro/FPS
        if z < suelo+.05*(b < 2) and vz < 0: b += 1; vz = -vz*.42; vx *= .55; vy *= .55; giro *= .7; z = suelo+.05*(b < 2)
        if b >= 3: K.append((f+1, (x, y, suelo), (pi/2, 0, rz))); break
    return moneda(f0, f1, K, esc)

def claves():
    """cuadros en los que se dibuja el decorado; entre medias se reproyecta con su profundidad."""
    K = []
    for i in range(NP):
        u = None
        for f in range(INI[i], INI[i+1]):
            c = BARR[f]
            if u is None or f == INI[i+1]-1 or (Vector(c['C'])-Vector(u['C'])).length > .42 or abs(c['yaw']-u['yaw'])*c['mm']/36 > .17 or abs(c['pit']-u['pit'])*c['mm']/20 > .17: K.append(f); u = c
    return K
def dibuja():
    pl_ = lambda f: next((i for i in range(NP) if INI[i] <= f+.01 < INI[i+1]), NP)
    for ac in bpy.data.actions:
        for la in ac.layers:
            for st in la.strips:
                for cb in st.channelbags:
                    for fc in cb.fcurves:
                        k = fc.keyframe_points; dp = fc.data_path; co = 'hide_' in dp or 'sombra' in dp or ac.name.startswith('Sol')
                        for a, b_ in zip(k, list(k[1:])+[k[-1]]): a.interpolation = 'CONSTANT' if co or (not ac.name.startswith(('Polvo', 'Moneda')) and pl_(a.co.x) != pl_(b_.co.x)) else 'LINEAR'
    # ------------------------------------------------------------ dibujo: fondo y personajes por separado; se juntan en monta3d.py
    rd = sc.render; rd.engine = 'BLENDER_EEVEE'; rd.resolution_x, rd.resolution_y, rd.fps = 1920, 1080, FPS; rd.use_persistent_data = True; sc.view_settings.view_transform = 'Standard'; rd.dither_intensity = 0; rd.image_settings.file_format = 'PNG'; rd.image_settings.compression = 10; rd.use_compositing = False; rd.use_motion_blur = False
    for k, v in (('use_raytracing', False), ('use_shadows', True), ('shadow_ray_count', 1), ('shadow_step_count', 4)): hasattr(sc.eevee, k) and setattr(sc.eevee, k, v)
    os.makedirs(sal, exist_ok=True); json.dump(dict(INI=INI, NF=NF, cam=BARR, claves=claves()), open(sal+'/datos.json', 'w')); bpy.ops.wm.save_as_mainfile(filepath=sal+'/escena.blend', compress=False); print('ESCENA', len(bpy.data.objects), 'cuadros', NF, flush=True)

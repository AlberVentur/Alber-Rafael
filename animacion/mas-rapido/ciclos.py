"""Renderiza ciclos sueltos (RGBA) de un personaje.  python ciclos.py personaje salida clip[,clip...] [escala]
clip = accion:giro:encuadre   giro: 0 de frente, + mira a la derecha de la pantalla.   encuadre: e = entero, b = busto
Cada ciclo: carpeta personaje/accion_giro_enc/NN.png + datos.json (manos, cabeza y pecho en px)."""
import sys, os, json, time
from elenco import *
from manos import manos_nuevas
import cv2, numpy as np
from interp import completa, _pre
cv2.setNumThreads(1)
quien, sal, clips = sys.argv[1], sys.argv[2], sys.argv[3].split(','); K = float(sys.argv[4]) if len(sys.argv) > 4 else 1
sc, col = escena_vacia(); G = grupo_contorno(6, .017, 'C', sombra=False); spec = dict(E[quien][0]); p = manos_nuevas(personaje(quien, spec, col, G)); H = p.H; A = H/.6 if H > .6 else 1
s2 = lambda t: math.sin(2*pi*t); c2 = lambda t: math.cos(2*pi*t)
FL = lambda s, d=0, up=0: ((s*(.235+d), -.03, H-.02+up), (-.55, -.85*s, 0), (s*.10, -.05, -1))      # brazo caido, dedos hacia abajo
JA = lambda s: ((s*.275, -.03, H+.06), (.6, s*.8, 0), (0, -.3, 1))                          # en jarras
AR = lambda s, dz=0, dx=0, g=0: ((s*(.29+dx), -.05, H+.72+dz), (-1, .1*s, 0), (s*(.16+g), 0, 1))      # arriba
PE = lambda s, dz=0, dx=0: ((s*(.20+dx), -.27, H+.28+dz), (1, 0, 0), (s*.10, -.05, 1))     # delante del pecho
CA = lambda s, dz=0: ((s*.285, -.16, H+.50+dz), (-1, 0, 0), (s*.12, 0, 1))                       # susto: manos a la cara
PU = (1, 0, 0, 0); IN = (0, 0, 0, 1)   # puno, indice
CJ = dict(eL=(.16, -.1, -.25), eR=(-.16, -.1, -.25)); C0 = dict(eL=(0, 0, 0), eR=(0, 0, 0))
OF = lambda s, dz=0, dx=0, g=0: ((s*(.215+dx), -.27, H+.25+dz), (1, 0, 0), (s*(.38+g), -.45, .85))   # palma ofrecida, al hablar
CARA = dict(k_open=0, k_flat=0, k_susto=0, k_frown=0, k_angry=0, k_half=0, k_closed=0, k_slit=0, k_pena=0, k_lagr=0)
HAB = [.9, .35, .8, .1, .95, .5, .15, .85, .3, .9, .2, .7, .0, .8, .45, .9]
def pose(acc, i, n):
    """pose completa del cuadro i de n (ciclo cerrado)."""
    t = i/n; b = s2(t); d = dict(CARA); d.update(pel=(0, 0, .006*b-.006), pelr=(0, 0, 0), spine=(0, 0, 0), chest=(1.2*b, 0, 0), head=(-1.5*b, 0, 1.2*b), fL=(.02, 0, 0), fR=(-.02, 0, 0), hL=FL(1, 0, .006*b), hR=FL(-1, 0, .006*b), mL=(0, .62+.14*b, .22*c2(t), 0), mR=(0, .62-.14*b, .22*s2(t+.1), 0), **C0)
    par = i in (n-2, n-1) and n > 10
    if par and acc in ('quieto', 'habla', 'piensa', 'jarras', 'serio', 'cruza', 'triste'): d['k_closed'] = 1
    h = HAB[int(i*16/n) % 16]
    if acc == 'quieto': pass
    elif acc == 'serio': d.update(k_flat=1, k_angry=.4, head=(3-b, 0, 0))
    elif acc == 'habla': d.update(k_open=h, hR=OF(-1, .05+.05*b, .05*c2(t), .20*c2(t)), mR=(0, .18+.16*s2(t+.12), .42*s2(t+.3), 0), head=(-2+2*c2(2*t), 5*b, 3*b), eR=(-.16, -.1, -.25))
    elif acc == 'hablados': d.update(k_open=h, hR=OF(-1, .03+.06*b, .06+.04*c2(t), .2*c2(t)), hL=OF(1, .03-.06*b, .06+.04*c2(t), .2*c2(t)), mL=(0, .18+.16*s2(t+.6), .42*s2(t+.8), 0), mR=(0, .18+.16*s2(t+.1), .42*s2(t+.3), 0), head=(-2+2*c2(2*t), -6*b, 2*b), **CJ)
    elif acc == 'enojo': d.update(k_open=h*.8, k_angry=1, hR=JA(-1), mR=PU, mL=(0, .06+.10*s2(2*t), .18*s2(2*t+.2), 0), hL=((.21, -.30, H+.33+.04*c2(2*t)), (-1, 0, 0), (.18+.16*s2(2*t+.1), -.3, 1)), eR=(-.3, 0, 0), eL=(.16, -.1, -.25), head=(4+3*c2(2*t), 0, 3*b), spine=(5, 0, 0))
    elif acc == 'jarras': d.update(mL=PU, mR=PU, hL=JA(1), hR=JA(-1), eL=(.3, 0, 0), eR=(-.3, 0, 0), k_angry=.5, head=(-3-b, 4*b, 0))
    elif acc == 'cruza': d.update(mL=(0, .45, .1*b, 0), mR=(0, .45, -.1*b, 0), hL=((-.07, -.17, H+.21), (.3, .9, 0), (-1, 0, .2)), hR=((.07, -.20, H+.17), (.3, -.9, 0), (1, 0, .2)), k_flat=1, k_angry=.6, head=(0, 0, 4), eL=(.2, -.1, -.1), eR=(-.2, -.1, -.1))
    elif acc == 'piensa': d.update(mR=(0, .85, .12*b, 0), mL=(0, .5, .15*b, 0), hR=((-.09, -.27, H+.385+.006*b), (1, .2, 0), (.35, 0, 1)), hL=((-.03, -.17, H+.16), (.3, .9, 0), (-1, 0, .1)), eR=(-.1, -.2, -.2), eL=(.2, -.1, -.1), k_flat=1, k_half=.0, head=(-5, 10+3*b, 6))
    elif acc == 'susto': d.update(mL=(0, -.05, .10*(-1)**i, 0), mR=(0, -.05, -.10*(-1)**i, 0), k_susto=1, hL=CA(1, .012*(-1)**i), hR=CA(-1, -.012*(-1)**i), spine=(-6, 0, 0), head=(-5, 1.5*(-1)**i, 0), pel=(0, 0, 0))
    elif acc == 'salto': a = abs(math.sin(pi*t)); d.update(mL=(0, .1-.1*a, .15*a, 0), mR=(0, .1-.1*a, .15*a, 0), pel=(0, 0, .16*a-.03), fL=(.04, 0, .16*a), fR=(-.04, 0, .16*a), k_susto=1, hL=AR(1, -.10+.05*a, .10), hR=AR(-1, -.10+.05*a, .10), head=(-8, 0, 0))
    elif acc == 'fiesta': a = abs(math.sin(2*pi*t)); d.update(mL=(0, .12*(1-a), .22*s2(t), 0), mR=(0, .12*(1-a), -.22*s2(t), 0), pel=(0, 0, .13*a-.03), fL=(.03, 0, .13*a), fR=(-.03, 0, .13*a), k_open=.6+.4*a, hL=AR(1, .02*a, 0, .28*s2(t+.05)), hR=AR(-1, .02*a, 0, -.28*s2(t+.05)), head=(-7, 5*b, 5*b))
    elif acc == 'risa': a = abs(math.sin(4*pi*t)); d.update(mL=(0, .5, .2*b, 0), mR=(0, .5, -.2*b, 0), k_open=.6+.4*a, k_closed=1, spine=(-4+4*a, 0, 0), head=(-10+7*a, 0, 2*b), hL=((.05, -.19, H+.10), (.3, .9, 0), (-1, 0, .1)), hR=((-.05, -.21, H+.12), (.3, -.9, 0), (1, 0, .1)), eL=(.2, -.1, -.1), eR=(-.2, -.1, -.1))
    elif acc == 'aplaude': k = .055*(1-math.cos(4*pi*t))/2*1.6; d.update(mL=(0, .02+.8*k, 0, 0), mR=(0, .02+.8*k, 0, 0), hL=((.035+k, -.25, H+.30), (0, 1, 0), (0, 0, 1)), hR=((-.035-k, -.25, H+.30), (0, -1, 0), (0, 0, 1)), k_open=.7, head=(-4, 4*b, 3*b), eL=(.25, -.2, 0), eR=(-.25, -.2, 0))
    elif acc == 'triste': d.update(k_frown=1, k_susto=0, head=(15, 4*b, 3), spine=(7, 0, 0), chest=(4, 0, 0), hL=FL(1, -.03), hR=FL(-1, -.03), k_half=.55 if not par else 0)
    elif acc == 'manos': d.update(mL=(0, .16+.14*b, .35*s2(t+.2), 0), mR=(0, .16+.14*c2(t), .35*s2(t+.7), 0), hL=PE(1, .010*b), hR=PE(-1, -.010*b), head=(14, 9*b, 0), k_flat=1, spine=(3, 0, 0), **CJ)
    elif acc == 'manosusto': q = .006*(-1)**i; d.update(mL=(0, -.02, .10*(-1)**i, 0), mR=(0, -.02, -.10*(-1)**i, 0), hL=PE(1, q, .02), hR=PE(-1, -q, .02), head=(6, 1.5*(-1)**i, 0), k_susto=1, spine=(-2, 0, 0), **CJ)
    elif acc == 'senala': d.update(mR=IN, mL=PU, hR=((-.40, -.20, H+.42+.012*b), (0, 0, -1), (-1, -.4, .15)), hL=JA(1), eL=(.3, 0, 0), k_open=h, head=(-2, -16, 2*b))
    elif acc == 'mira': d.update(head=(-3, 38*s2(t), 0), k_flat=1)
    elif acc == 'posa': d.update(k_open=.35, hL=((.40, -.10, H+.30), (-.3, -.9, 0), (.75, -.1, -.6)), mL=(0, .55, 0, 0), eL=(.25, 0, .1), head=(0, -8, 0))   # brazo sobre unos hombros que ya no estan
    elif acc == 'arriba': d.update(head=(-20, 5*b, 4), k_flat=.6)
    elif acc == 'sostiene': d.update(mL=PU, mR=PU, hL=PE(1, -.02+.004*b, -.09), hR=PE(-1, -.02+.004*b, -.09), head=(14, 2*b, 0), k_flat=1, **CJ)
    elif acc == 'muestra': d.update(mR=PU, hR=((-.24, -.34, H+.42+.008*b), (1, 0, 0), (0, -.2, 1)), eR=(-.2, -.1, -.3), k_open=h*.7, head=(-3, 4*b, 3))
    elif acc == 'duerme': d.update(k_closed=1, k_open=.25+.25*b, head=(10+3*b, 0, 12), spine=(4+2*b, 0, 0))
    elif acc == 'bosteza': a = max(0, b); d.update(mR=(0, .15, .1*b, 0), mL=(1-a, 0, 0, 0), k_closed=1, k_open=a, hR=((-.10, -.27, H+.40+.10*a), (1, .2, 0), (.2, 0, 1)), hL=AR(1, -.1+.08*a), head=(-10*a, 0, 6))
    elif acc == 'abraza': d.update(mL=(0, .55, .1*b, 0), mR=(0, .55, -.1*b, 0), hL=((.13, -.34, H+.30), (0, 1, 0), (-.6, -.3, .6)), hR=((-.13, -.34, H+.24), (0, -1, 0), (.6, -.3, .6)), k_closed=1, head=(2, 0, 12+2*b), spine=(4, 0, 0))
    elif acc in ('corre', 'trota', 'camina', 'lento', 'duermecorre', 'correh', 'corresusto', 'correfeliz', 'comecorre'):
        am, le, al, bz = dict(corre=(.25, 17, .19, .25), corresusto=(.25, 13, .19, .25), correfeliz=(.24, 10, .19, .25), correh=(.22, 10, .17, .2), comecorre=(.22, 8, .17, 0), duermecorre=(.2, 6, .15, .2), trota=(.14, 6, .13, .16), camina=(.15, 2, .07, .14), lento=(.17, -4, .10, .20))[acc]
        for S, s in (('L', 1), ('R', -1)):
            a = 2*pi*t+(0 if s > 0 else pi); y = -am*math.cos(a); up = max(0, math.sin(a)); d['f'+S] = (-s*.03, y+.02, al*up*(1.15 if y > 0 else .8)); d['_r'+S] = .95*up*max(0, .35+y/am)*(1 if le > 5 else .3); k = math.cos(a)
            if acc in ('camina', 'lento'): d['h'+S] = ((s*.235, -.03+bz*k, H+.0+.05*max(0, -k)), (-.4, -.9*s, 0), (s*.08, .45*k-.1, -1)); d['m'+S] = (0, .62+.22*k, .15*math.sin(a), 0)
            elif acc == 'comecorre': d['h'+S] = ((s*.09, -.26, H+.36), (1, 0, 0), (0, 0, 1))
            else: d['h'+S] = ((s*(.235-.05*max(0, -k)), -.14+bz*k, H+.19+.13*max(0, -k)-.02*k), (s*.9, .25, .2), (0, -.6, .8))
            if acc not in ('camina', 'lento'): d['m'+S] = PU
            d['e'+S] = (s*.15, -.05, -.15)
        ph = 2*pi*t; d.update(pel=(0, 0, (-.045 if le > 5 else -.02)+.05*abs(math.sin(ph))*(1 if le > 5 else .5)), pelr=(le*.5, 6*math.cos(ph), 0), spine=(le*.5, 0, 0), chest=(0, -(13 if le > 5 else 7)*math.cos(ph), 0), head=(-6+2*math.sin(2*ph), 0, 0))
        d.update({'corre': dict(k_angry=.8), 'corresusto': dict(k_susto=1), 'correfeliz': dict(k_open=.8), 'correh': dict(k_open=h), 'comecorre': dict(k_open=h, head=(4, 0, 3)), 'duermecorre': dict(k_closed=1, k_open=.4, head=(12, 0, 14)), 'trota': dict(k_flat=.3), 'camina': {}, 'lento': dict(k_half=1, k_flat=1)}[acc])
    else: raise SystemExit('accion desconocida '+acc)
    return d
VIVAS = ('corre', 'corresusto', 'correfeliz', 'correh', 'comecorre', 'duermecorre', 'trota', 'camina', 'lento', 'salto', 'aplaude')   # 30 cuadros reales por segundo; el resto se completa con cuadros intermedios
LENTAS = ('posa', 'quieto', 'triste', 'serio', 'piensa', 'sostiene', 'jarras', 'abraza', 'cruza', 'arriba', 'manos', 'mira', 'duerme')   # gestos suaves: una imagen cada dos
NF = dict(corre=8, corresusto=8, correfeliz=8, correh=16, comecorre=16, duermecorre=12, trota=10, camina=14, lento=20, salto=8, susto=4, manosusto=4, fiesta=12, aplaude=8, risa=14, mira=24)
cd = bpy.data.cameras.new('Camara'); cam = bpy.data.objects.new('Camara', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36
sl = bpy.data.lights.new('Sol', 'SUN'); sl.energy = pi; sl.angle = .02; sol = bpy.data.objects.new('Sol', sl); sc.collection.objects.link(sol); a = math.radians(-38); sol.rotation_mode = 'QUATERNION'; sol.rotation_quaternion = Vector((-math.sin(a)*.72, math.cos(a)*.72, -.70)).to_track_quat('-Z', 'Y')
rd = sc.render; rd.engine = 'BLENDER_EEVEE'; rd.film_transparent = True; rd.use_persistent_data = True; sc.view_settings.view_transform = 'Standard'; rd.dither_intensity = 0; sc.view_layers[0].samples = 1; rd.resolution_percentage = 200   # 1 muestra a doble tamano = 4 por pixel, mitad de tiempo; rd.use_compositing = False
for k, v in (('use_raytracing', False), ('use_shadows', True), ('shadow_ray_count', 1), ('shadow_step_count', 4)): hasattr(sc.eevee, k) and setattr(sc.eevee, k, v)
rd.image_settings.file_format = 'PNG'; rd.image_settings.color_mode = 'RGBA'; rd.image_settings.compression = 0
def guarda(f):
    if os.path.exists(f): return
    tm = f[:-4]+'_x.png'; rd.filepath = tm; bpy.ops.render.render(write_still=True); x = cv2.imread(tm, -1).astype('f4'); x[..., :3] *= x[..., 3:]/255; x = cv2.resize(x, (rd.resolution_x, rd.resolution_y), interpolation=cv2.INTER_AREA); x[..., :3] /= np.maximum(x[..., 3:]/255, 1e-4)
    cv2.imwrite(tm, np.clip(x+.5, 0, 255).astype('u1'), [cv2.IMWRITE_PNG_COMPRESSION, 2]); os.rename(tm, f)
TOP = H+.98; f0 = 1
from bpy_extras.object_utils import world_to_camera_view as wv
for cl in clips:
    acc, giro, enc = cl.split(':'); giro = int(giro); N0 = NF.get(acc, 16)*(2 if acc in VIVAS else 1); ps = 2 if acc in LENTAS else 1; n = N0//ps; D = os.path.join(sal, quien, f'{acc}_{giro}_{enc}')
    if os.path.exists(D+'/datos.json'): continue
    if os.path.isdir(D): [os.remove(f'{D}/{f}') for f in os.listdir(D) if f.endswith('.png')]   # restos a medias de otra cadencia
    os.makedirs(D, exist_ok=True); an, al = (1.56, TOP+.42) if enc == 'e' else (1.36, 1.12); ppu = (600 if enc == 'e' else 1120)*K; cz = al/2-.12 if enc == 'e' else H+.55
    rd.resolution_x, rd.resolution_y = int(an*ppu), int(al*ppu); dist = 7; cd.lens = 36*dist/an; cam.location = (0, -dist, cz); cam.rotation_euler = (pi/2, 0, 0)
    G.nodes['px_por_distancia'].outputs[0].default_value = (.0085 if enc == 'e' else .0068)/dist
    if p.ar.animation_data: p.ar.animation_data_clear()
    p.start(f0, (0, 0), giro)
    for i in range(n+1):
        d = pose(acc, (i % n)*ps, N0); ro = {S: d.pop('_r'+S, 0) for S in 'LR'}; p.key(f0+i, **d)
        for S in 'LR': b_ = p.ar.pose.bones['foot_ik.'+S]; b_.rotation_euler = (ro[S], 0, 0); b_.keyframe_insert('rotation_euler', frame=f0+i)
    dat = []; t0 = time.time()
    for i in range(n):
        sc.frame_set(f0+i); guarda(f'{D}/{i:02d}.png'); q = {}
        for nm, bo in (('mL', 'hand_ik.L'), ('mR', 'hand_ik.R'), ('cab', 'head'), ('pecho', 'chest')):
            b_ = p.ar.pose.bones[bo]; w = p.ar.matrix_world@(b_.head if nm != 'cab' else (b_.head+b_.tail)/2); u = wv(sc, cam, w); q[nm] = [round(u.x*rd.resolution_x, 1), round((1-u.y)*rd.resolution_y, 1), round(u.z, 2)]
        dat.append(q)
    m = 1 if acc in VIVAS else 4 if ps == 2 else 2   # todo acaba a 30 por segundo
    if m > 1:
        X = [_pre(cv2.imread(f'{D}/{i:02d}.png', -1)) for i in range(n)]
        for f, y in completa(X, [q['cab'] for q in dat], ppu, acc, m): y = y.copy(); y[..., :3] /= np.maximum(y[..., 3:]/255, 1e-4); cv2.imwrite(f'{D}/{f:02d}.png', np.clip(y+.5, 0, 255).astype('u1'), [cv2.IMWRITE_PNG_COMPRESSION, 2])
        dn = [{q: [round(u+(v-u)*k/m, 2) for u, v in zip(dat[i][q], dat[(i+1) % n][q])] for q in dat[i]} for i in range(n) for k in range(m)]
        dat = dn
    json.dump(dict(v=3, n=n*m, fps=30, w=rd.resolution_x, h=rd.resolution_y, ppu=ppu, suelo=(al/2+cz)*ppu, alto=TOP*ppu, esc=E[quien][1], q=dat), open(D+'/datos.json', 'w')); print('CLIP', quien, cl, n, round((time.time()-t0)/n, 2), 's/cuadro', flush=True)
    f0 += 40

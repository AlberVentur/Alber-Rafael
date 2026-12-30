"""Objetos sueltos con contorno (RGBA) y el gato.  python objetos.py salida [nombre,...]"""
from elenco import *
import json, time, bmesh, cv2
def borde(f, r=8):   # contorno exterior completo sobre la silueta
    x = cv2.imread(f, -1).astype(np.float32); a = x[..., 3]/255; d = cv2.GaussianBlur(cv2.dilate(a, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2*r+1,)*2)), (0, 0), .8); A = a+d*(1-a); c = np.array([0x78, 0x0A, 0x22], np.float32)
    x[..., :3] = (x[..., :3]*a[..., None]+c*(d*(1-a))[..., None])/np.maximum(A, 1e-4)[..., None]; x[..., 3] = A*255; cv2.imwrite(f, x.round().clip(0, 255).astype(np.uint8))
sal = sys.argv[1]; solo = sys.argv[2].split(',') if len(sys.argv) > 2 else None; os.makedirs(sal, exist_ok=True)
T = lambda c: tela('O '+c, c); PL = lambda c: plano('P '+c, c)
def txt(col, s, p, size, c, rz=0):
    q = bpy.data.curves.new('T', 'FONT'); q.body = s; q.size = size; q.align_x = q.align_y = 'CENTER'; q.offset = size*.015; o = bpy.data.objects.new('T', q); col.objects.link(o); o.location = p; o.rotation_euler = (pi/2, rz, 0); o.data.materials.append(PL(c))
RY = lambda a: Matrix.Rotation(math.radians(a), 3, 'Y')
def crono(b, c, s='0,3'):
    b.ell((0, 0, 0), (.42, .10, .42), T('#8D93A8'), seg=36, rings=16); b.ell((0, -.06, 0), (.35, .07, .35), T('#FFFFFF'), seg=36, rings=16); b.box((0, 0, .47), (.12, .1, .12), T('#E8475E')); b.box((.31, 0, .33), (.10, .08, .10), T('#E8475E'), RY(45))
    for i in range(12): a = i*pi/6; b.box((.285*math.sin(a), -.125, .285*math.cos(a)), (.018, .01, .05), PL('#33205A'), Matrix.Rotation(a, 3, 'Y'))
    txt(c, s, (0, -.145, -.10), .20, '#E8303E') if s else None; b.box((.05, -.14, .10), (.02, .01, .24), PL('#33205A'), RY(25))
def crono3(b, c): crono(b, c, '0,3')
def crono2(b, c): crono(b, c, '0,2')
def cronov(b, c): crono(b, c, None)
def medalla(b, c, s='1'):
    for q in (1, -1): b.tube([(0, .03, .30), (q*.12, .03, .62), (q*.2, .03, .95)], [(.075, .012)]*3, T('#E0304A'), seg=8, ref=(1, 0, 0))
    b.ell((0, 0, 0), (.36, .07, .36), T('#FFC928'), seg=36, rings=14); b.ell((0, -.035, 0), (.28, .05, .28), T('#FFE27A'), seg=36, rings=14); txt(c, s, (0, -.10, 0), .34 if len(s) < 2 else .17, '#B4731E')
def medteo(b, c): medalla(b, c, 'THÉO')
def medthe(b, c): medalla(b, c, 'THÉ')
def mednada(b, c): medalla(b, c, ' ')
def llave(b, c): b.tube([(.18*math.cos(a), 0, .3+.18*math.sin(a)) for a in np.linspace(-pi/2+.01, 1.5*pi-.01, 20)], [.045]*20, T('#FFC928'), seg=8, ref=(0, 1, 0)); b.tube([(0, 0, .12), (0, 0, -.45)], [.05, .05], T('#FFC928')); [b.box((.1, 0, z), (.16, .07, .07), T('#FFC928')) for z in (-.40, -.26)]
def hoja(b, c, t, ex=()):
    b.box((0, .03, 0), (1.25, .07, 1.55), T('#2F9A4C')); b.box((.02, -.02, 0), (1.16, .05, 1.46), T('#FFFDF4')); [b.box((.02, -.05, .5-.17*i), (1.0, .005, .008), PL('#BFD3F0')) for i in range(7)]; b.box((-.40, -.05, 0), (.008, .005, 1.44), PL('#F09AA8')); [b.ell((-.52, -.06, .55-.22*i), (.035, .02, .035), PL('#4A3A66')) for i in range(6)]
    for y, s, k, co in t: txt(c, s, (.10, -.06, y), k, co)
def cuad1(b, c): hoja(b, c, ((.42, "Aujourd'hui,", .16, '#1C3FA8'), (.20, "j'ai gagné", .19, '#1C3FA8'), (-.03, 'la course !', .19, '#1C3FA8'), (-.45, 'Théo', .22, '#E0304A')))
def cuad2(b, c): hoja(b, c, ((.42, "Maman m'a", .16, '#1C3FA8'), (.20, 'appelé par', .16, '#1C3FA8'), (-.02, 'le prénom de', .15, '#1C3FA8'), (-.24, 'mon frère.', .16, '#1C3FA8')))
def cuad3(b, c): hoja(b, c, ((.40, 'Mon chien', .18, '#4A63B8'), (.16, "m'a grogné", .17, '#4A63B8'), (-.08, 'dessus.', .18, '#4A63B8')))
def cuad4(b, c): hoja(b, c, ((.42, "Si quelqu'un", .16, '#9FB0E0'), (.20, 'lit ça, surtout,', .14, '#A9B9E6'), (-.06, 'NE GAGNEZ', .19, '#8FA2DC'), (-.32, 'P…', .26, '#B4C2EA')))
def cuad5(b, c): hoja(b, c, ())
def basket(b, c, k='#3FC45A'): b.box((0, 0, -.18), (1.0, .4, .12), T('#FFFFFF')); b.ell((.08, 0, -.05), (.46, .2, .17), T(k), seg=20); b.ell((-.22, 0, .10), (.25, .2, .25), T(k), seg=20); b.ell((-.24, 0, .27), (.17, .15, .06), T('#33205A'), seg=16); b.ell((.42, 0, -.08), (.16, .19, .11), T('#FFFFFF'), seg=14); [b.box((.06+.09*i, -.13, .14-.035*i), (.03, .14, .10), T('#FFFFFF'), RY(-25)) for i in range(3)]
def banana(b, c):
    b.ell((0, 0, .16), (.08, .08, .12), T('#C99A1E'))
    for a in (-100, -35, 35, 100): r = math.radians(a); b.tube([(0, 0, .10), (.25*math.sin(r), -.12*math.cos(r), .02), (.55*math.sin(r), -.22*math.cos(r), -.13), (.72*math.sin(r), -.25*math.cos(r), -.16)], [(.09, .04), (.12, .04), (.10, .03), (.03, .02)], T('#FFD93C'), seg=10, ref=(0, 1, .2))
def taza(b, c): b.ell((0, 0, -.22), (.52, .4, .04), T('#FFFFFF'), seg=30); b.tube([(0, 0, -.2), (0, 0, -.05), (0, 0, .2)], [.17, .28, .32], T('#FFFFFF'), seg=26, round_ends=(True, False)); b.tube([(0, 0, .02), (0, 0, .07)], [.305, .312], T('#E0607E'), seg=26, round_ends=(False, False)); b.ell((0, 0, .19), (.30, .30, .02), PL('#B5702E'), seg=26); b.tube([(.29, 0, .12), (.48, 0, .10), (.46, 0, -.06), (.26, 0, -.08)], [.035]*4, T('#FFFFFF'), seg=8, ref=(0, 1, 0)); b.tube([(-.1, 0, .16), (-.30, 0, .48)], [.02, .035], T('#C9CED9'), seg=8)
def sandwich(b, c): b.box((0, 0, -.1), (.9, .5, .14), T('#E9BE78')); b.box((0, 0, 0), (.95, .55, .06), T('#7CC04A')); b.box((0, 0, .06), (.92, .52, .07), T('#F09AA8')); b.box((0, 0, .17), (.9, .5, .15), T('#E9BE78'))
def tartine(b, c): b.box((0, 0, 0), (.55, .1, .7), T('#D9964A')); b.box((0, -.05, 0), (.46, .05, .6), T('#FFF0C9')); b.ell((0, -.08, 0), (.18, .03, .22), T('#C8303E'))
def despertador(b, c):
    b.ell((0, 0, 0), (.42, .16, .42), T('#E8475E'), seg=32, rings=14); b.ell((0, -.09, 0), (.33, .1, .33), T('#FFFFFF'), seg=32, rings=14); txt(c, '7:58', (0, -.2, -.02), .22, '#33205A')
    for q in (1, -1): b.ell((q*.27, 0, .42), (.16, .1, .12), T('#FFC928'), rot=RY(q*35)); b.tube([(q*.22, 0, -.35), (q*.32, 0, -.52)], [.05, .04], T('#33405E'))
def cartel(b, c): b.box((0, 0, 0), (1.3, .06, 1.7), T('#FFD23C')); txt(c, 'GRANDE', (0, -.05, .58), .24, '#C8302E'); txt(c, 'COURSE', (0, -.05, .33), .24, '#C8302E'); txt(c, 'JEUDI', (0, -.05, -.02), .34, '#1C55D8'); txt(c, 'finale au stade !', (0, -.05, -.36), .13, '#33205A'); b.box((0, -.04, -.62), (1.0, .02, .10), PL('#D2694C'))
def plato(b, c): b.ell((0, 0, 0), (.6, .42, .05), T('#FFFFFF'), seg=32); b.ell((0, 0, .05), (.42, .30, .12), T('#F6C84A'), seg=24); [b.tube([(.3*math.cos(i*1.3), .2*math.sin(i*1.3), .12), (.1*math.cos(i*1.9), -.1, .2), (-.28*math.cos(i*1.1), .1, .11)], [.03]*3, T('#FFDF7A'), seg=6) for i in range(7)]; b.ell((0, -.02, .2), (.17, .13, .06), T('#D9402E'))
def purin(b, c):
    rn = random.Random(3); m = T('#FFE08A'); b.ell((0, 0, 0), (.5, .06, .42), m, seg=20)
    for i in range(13): a = i*2.4; r = rn.uniform(.45, .85); b.ell((r*math.cos(a), 0, r*math.sin(a)*.8), (rn.uniform(.05, .16),)*3, m)
    for x in (-.25, .05, .3): b.tube([(x, 0, -.2), (x, 0, -.55-rn.random()*.4)], [.06, .075], m)
def bus(b, c):
    am = T('#FFC21E'); b.box((0, 0, .1), (5.2, 1.6, 1.75), am); b.box((0, 0, -.45), (5.24, 1.64, .16), T('#33405E')); b.box((0, 0, 1.02), (5.0, 1.5, .16), T('#FFE9A8'))
    for i in range(5): b.box((-2.0+.86*i, -.8, .45), (.72, .05, .66), T('#9CD3FA')); b.box((-2.13+.86*i, -.83, .45), (.10, .01, .6), PL('#D9F0FF'))
    b.box((2.2, -.8, .15), (.62, .05, 1.45), T('#9CD3FA')); b.box((2.2, -.83, .15), (.04, .02, 1.45), T('#33405E')); [b.ell((x, -.72, -.85), (.42, .2, .42), T('#33304A'), seg=24) or b.ell((x, -.88, -.85), (.2, .1, .2), T('#D9D3E6'), seg=18) for x in (-1.6, 1.5)]; txt(c, 'BUS SCOLAIRE', (-.4, -.84, -.12), .32, '#33205A'); b.ell((2.6, -.5, -.25), (.08, .15, .12), T('#FFF6D8'))
def cuerda(b, c): b.tube([(-1.5, 0, 0), (-.5, 0, -.12), (.5, 0, -.12), (1.5, 0, 0)], [.05]*4, T('#D9A03C'), seg=10)
def bici(b, c):
    for x in (-.62, .62): b.tube([(x+.38*math.cos(a), 0, .38*math.sin(a)) for a in np.linspace(0, 2*pi, 28)], [.04]*28, T('#33304A'), seg=8, ref=(0, 1, 0)); [b.tube([(x-.36*math.cos(a), 0, -.36*math.sin(a)), (x+.36*math.cos(a), 0, .36*math.sin(a))], [.01, .01], T('#C9CED9'), seg=5) for a in np.linspace(0, pi, 6)[:-1]]
    r = T('#E0607E'); [b.tube([p, q], [.04, .04], r) for p, q in (((-.62, 0, 0), (-.2, 0, .55)), ((-.62, 0, 0), (0, 0, 0)), ((0, 0, 0), (-.2, 0, .55)), ((-.2, 0, .5), (.45, 0, .55)), ((0, 0, 0), (.45, 0, .55)), ((.62, 0, 0), (.42, 0, .75)))]; b.ell((-.24, 0, .62), (.2, .1, .05), T('#33304A')); b.tube([(.42, 0, .75), (.30, -.1, .85), (.2, -.12, .82)], [.035]*3, T('#33304A'))
def feutre(b, c): b.tube([(0, 0, -.5), (0, 0, .25)], [.10, .10], T('#FFFFFF'), round_ends=(False, False)); b.tube([(0, 0, .25), (0, 0, .55)], [.11, .10], T('#1C55D8')); b.tube([(0, 0, -.5), (0, 0, -.66)], [.07, .03], T('#1C55D8'))
def palma(b, c, L=('THÉO',)):   # mano de Lina con nombres
    m = tela('Mano', '#F1E8F8'); b.ell((0, 0, 0), (.46, .16, .46), m, seg=26, rings=16); [b.ell((x, 0, .62+h), (.105, .105, .30), m, rot=RY(a)) for x, h, a in ((-.33, -.06, -12), (-.11, .06, -4), (.12, .06, 4), (.34, -.05, 12))]; b.ell((-.52, 0, .05), (.11, .11, .28), m, rot=RY(-48)); b.tube([(0, 0, -.35), (0, 0, -1.0)], [.23, .22], m)
    [txt(c, s, (.02, -.175, (.0 if len(L) < 2 else .13)-.24*i), .24, '#1C3FC8', -.06) for i, s in enumerate(L)]
def palma2(b, c): palma(b, c, ('THÉO', 'TOI !'))
def ficha(b, c): b.box((0, .02, 0), (1.0, .06, 1.35), T('#C98B52')); b.box((0, -.03, -.04), (.88, .04, 1.18), T('#FFFFFF')); b.box((0, -.05, .62), (.34, .08, .12), T('#C9CED9'))
def fotofam(b, c, quien=False):
    b.box((0, .02, 0), (1.9, .08, 1.35), T('#C98B52')); b.box((0, -.03, 0), (1.7, .04, 1.15), T('#CFE9FA')); b.box((0, -.05, -.42), (1.7, .01, .32), T('#8CC765'))
    def mono(x, co, pelo, h, br=0): b.tube([(x, -.07, -.45), (x, -.07, -.10+h)], [(.15, .03), (.11, .03)], T(co)); b.ell((x, -.09, .12+h), (.17, .04, .17), T('#F6EDFA'), seg=20); b.ell((x, -.075, .19+h), (.18, .04, .13), T(pelo), seg=20); [b.ell((x+s*.06, -.13, .11+h), (.018, .01, .03), PL('#210062')) for s in (1, -1)]; b.box((x, -.135, .035+h), (.06, .01, .014), PL('#210062'))
    mono(-.48, '#E0607E', '#7A3B1E', .06); mono(.10, '#3F8F8A', '#2A1A14', .12); b.tube([(.18, -.10, .06), (.38, -.11, .08), (.60, -.11, .0)], [.035]*3, T('#3F8F8A'))
def orteil(b, c):   # pie de Max: cuatro dedos y uno que se borra
    m = tela('Mano', '#F1E8F8'); b.ell((0, 0, -.1), (.42, .2, .42), m, seg=24); b.tube([(0, .05, -.1), (0, .1, -.8)], [.28, .24], m); [b.ell((-.30+.17*i, -.04, .34-.045*abs(i-1)), (.085, .10, .13), m) for i in range(4)]
def saucisse(b, c): [b.tube([(-.45, 0, z), (-.15, 0, z+.05), (.15, 0, z+.05), (.45, 0, z)], [.09]*4, T('#C4502E')) for z in (-.2, .05, .3)]; b.tube([(-.75, .05, .05), (.75, .05, .05)], [.025, .025], T('#A8703E'))
def micro(b, c): b.tube([(0, 0, -.55), (0, 0, .1)], [.07, .10], T('#33304A')); b.ell((0, 0, .26), (.2, .2, .22), T('#8D93A8'), seg=18)
def lupa(b, c): b.tube([(.36*math.cos(a), 0, .2+.36*math.sin(a)) for a in np.linspace(0, 2*pi, 28)], [.055]*28, T('#C98B52'), seg=8, ref=(0, 1, 0)); b.tube([(0, 0, -.2), (0, 0, -.85)], [.06, .08], T('#8A5A34'))
def cepillo(b, c): b.tube([(0, 0, -.6), (0, 0, .5)], [.05, .06], T('#38C6F4')); b.box((0, -.09, .38), (.09, .12, .28), T('#FFFFFF')); b.ell((0, -.17, .42), (.07, .05, .13), T('#7BE0D0'))
def cinta(b, c): b.box((0, 0, 0), (3.2, .03, .17), T('#F0283C'))
def gota(b, c): b.tube([(0, 0, -.12), (0, 0, .05), (0, 0, .28)], [.15, .11, .02], T('#8FD8FF'), seg=16)
def gato(b, c, ab=1, tr=0):
    g = T('#F2943A'); w = T('#FFF3E0'); d = PL('#C4651E'); b.ell((0, 0, -.25), (.30, .24, .42), g, seg=20); b.ell((0, -.13, -.25), (.17, .14, .30), w, seg=16); b.ell((0, -.05, .42), (.40, .33, .34), g, seg=26, rings=16)
    for q in (1, -1): b.tube([(q*.25, 0, .62), (q*.33, 0, .92)], [.14, .02], g, seg=10); b.ell((q*.13, -.18, -.62), (.12, .17, .08), w); b.ell((q*.155, -.345, .45), (.075, .03, .105 if ab else .02), PL('#210062'), seg=16); (b.ell((q*.155-.02, -.375, .49), (.025, .012, .035), PL('#FFFFFF')) if ab else 0); [b.tube([(q*.2, -.33, .32+.04*k), (q*.52, -.30, .30+.08*k)], [.006, .004], PL('#33205A'), seg=5) for k in (0, 1)]; b.box((q*.12, -.30, .70), (.03, .06, .12), d, RY(q*12))
    b.box((0, -.31, .70), (.035, .06, .15), d); b.ell((0, -.36, .35), (.035, .02, .025), PL('#E0607E')); b.tube([(-.07, -.355, .27+(-.03 if tr else 0)), (0, -.365, .29), (.07, -.355, .27+(-.03 if tr else 0))], [.011]*3, PL('#210062'), seg=6); b.tube([(.2, .1, -.55), (.5, .12, -.5), (.62, .12, -.2), (.52, .12, .05)], [.07, .075, .07, .05], g, seg=10)
def gato2(b, c): gato(b, c, 0)
def gato3(b, c): gato(b, c, 1, 1)
def banda(b, c): b.box((0, 0, 0), (1.9, .05, 1.35), T('#FFFFFF'))
O = ['crono3', 'crono2', 'cronov', 'medalla', 'medteo', 'medthe', 'mednada', 'llave', 'cuad1', 'cuad2', 'cuad3', 'cuad4', 'cuad5', 'basket', 'banana', 'taza', 'sandwich', 'tartine', 'despertador', 'cartel', 'plato', 'purin', 'bus', 'cuerda', 'bici', 'feutre', 'palma', 'palma2', 'ficha', 'fotofam', 'orteil', 'saucisse', 'micro', 'lupa', 'cepillo', 'cinta', 'gota', 'gato', 'gato2', 'gato3']
for n in O:
    if (solo and n not in solo) or os.path.exists(f'{sal}/{n}.png'): continue
    t = time.time(); sc, col = escena_vacia(); G = grupo_contorno(6, .05, 'C', sombra=False); b = MB(); globals()[n](b, col); o = b.obj(n, col, True); 
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    m = o.modifiers.new('E', 'EDGE_SPLIT'); m.split_angle = math.radians(50)
    if n in ('crono3',): pass
    P = np.array([v.co for v in o.data.vertices]); x0, x1, z0, z1 = P[:, 0].min()-.12, P[:, 0].max()+.12, P[:, 2].min()-.12, P[:, 2].max()+.12; an, al = x1-x0, z1-z0; ppu = 900/max(an, al)
    # contorno: copia invertida (cascara) para que las cajas no se abran en las aristas
    G2 = o.modifiers.new('Contorno', 'SOLIDIFY'); o.modifiers.remove(m); o.data.materials.append(contorno_mat()); G2.thickness = -.0; G2.use_flip_normals = True; G2.material_offset = 50; G2.thickness = 7.5/ppu*-1; G2.offset = -1; G2.use_rim = False
    cd = bpy.data.cameras.new('C'); cam = bpy.data.objects.new('C', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.type = 'ORTHO'; cd.ortho_scale = max(an, al); cam.location = ((x0+x1)/2, -10, (z0+z1)/2+1.2); cam.rotation_euler = (pi/2-math.atan2(1.2, 10), 0, 0)
    sl = bpy.data.lights.new('S', 'SUN'); sl.energy = pi; s = bpy.data.objects.new('S', sl); sc.collection.objects.link(s); s.rotation_mode = 'QUATERNION'; s.rotation_quaternion = Vector((.45, .72, -.70)).to_track_quat('-Z', 'Y')
    rd = sc.render; rd.engine = 'BLENDER_EEVEE'; rd.film_transparent = True; rd.resolution_x, rd.resolution_y = int(an*ppu), int(al*ppu); sc.view_settings.view_transform = 'Standard'; sc.view_layers[0].samples = 8; rd.image_settings.file_format = 'PNG'; rd.image_settings.color_mode = 'RGBA'; rd.filepath = f'{sal}/{n}.png'; bpy.ops.render.render(write_still=True); borde(f'{sal}/{n}.png'); json.dump(dict(w=float(an), h=float(al)), open(f'{sal}/{n}.json', 'w')); print('OBJ', n, round(time.time()-t, 1), flush=True)

"""Patio de la escuela: fachada, casetas, arboles, muro, mesas, banderines y cielo."""
from base import *
from mathutils import noise

def hojas(t, c):
    v = t.n('ShaderNodeTexVoronoi', {'Vector': t.n('ShaderNodeNewGeometry').outputs['Position'], 'Scale': 13.0})
    k = t.sep(v.outputs['Color'])[0]
    c2 = t.mix(t.ss(k, .55, .95), c, lin('#6FAE36')); return t.mix(t.ss(k, .40, .10), c2, lin('#2F7426'))
def tablas(col2, n):
    def f(t, c):
        u = t.sep(t.n('ShaderNodeUVMap', uv_map='UV').outputs[0])[0]
        return t.mix(t.m('LESS_THAN', t.m('FRACT', t.m('MULTIPLY', u, n)), .10), c, lin(col2))
    return f
def piedra(t, c):
    z = t.n('ShaderNodeTexNoise', {'Vector': t.n('ShaderNodeNewGeometry').outputs['Position'], 'Scale': 1.1}).outputs[0]
    return t.mix(t.ss(z, .35, .75), c, lin('#E3A884'))

def suelo(col):
    m, t = newmat('Suelo'); p = t.n('ShaderNodeNewGeometry').outputs['Position']; s = t.sep(p)
    big = t.n('ShaderNodeTexNoise', {'Vector': p, 'Scale': .22}).outputs[0]
    mid = t.n('ShaderNodeTexNoise', {'Vector': t.n('ShaderNodeVectorMath', {0: p, 1: (1.0, 2.3, 1)}, operation='MULTIPLY').outputs[0], 'Scale': 1.7, 'Detail': 3.0}).outputs[0]
    c = t.mix(t.ss(big, .3, .7), lin('#D9A793'), lin('#C79384')); c = t.mix(t.ss(mid, .55, .75), c, lin('#E0B29C'))
    # mancha de sombra de los arboles a la izquierda del patio, con huecos de sol en el borde
    dx = t.m('MULTIPLY', t.m('ADD', s[0], 4.5), .18); dy = t.m('MULTIPLY', t.m('SUBTRACT', s[1], 1.6), .24)
    r = t.m('SQRT', t.m('ADD', t.m('MULTIPLY', dx, dx), t.m('MULTIPLY', dy, dy)))
    edge = t.m('ADD', r, t.m('MULTIPLY', t.m('SUBTRACT', mid, .5), 1.7))
    fino = t.n('ShaderNodeTexNoise', {'Vector': t.n('ShaderNodeVectorMath', {0: p, 1: (1.3, 2.6, 1)}, operation='MULTIPLY').outputs[0], 'Scale': 2.3, 'Detail': 2.0}).outputs[0]
    a = t.m('MULTIPLY', t.m('SUBTRACT', 1.0, t.ss(edge, .93, 1.03)), t.m('SUBTRACT', 1.0, t.ss(t.m('ADD', fino, t.m('MULTIPLY', t.m('SUBTRACT', big, .5), .35)), .605, .635)))
    # sombras sueltas
    b = t.m('MULTIPLY', t.ss(t.m('ADD', t.m('MULTIPLY', big, .55), t.m('MULTIPLY', mid, .5)), .625, .65), t.ss(s[0], 13.0, 3.0))
    c = t.mix(t.m('MAXIMUM', a, t.m('MULTIPLY', b, .9)), c, lin('#6B5661'))
    g = t.n('ShaderNodeTexNoise', {'Vector': p, 'Scale': 60.0}).outputs[0]; k = t.m('ADD', .97, t.m('MULTIPLY', g, .06))
    t.emit(t.mix(1.0, c, t.n('ShaderNodeCombineColor', {0: k, 1: k, 2: k}).outputs[0], 'MULTIPLY'))
    b = MB(); b.poly([(-80, -80, 0), (80, -80, 0), (80, 80, 0), (-80, 80, 0)], m); b.obj('Suelo', col, False)
    li = plano('Linea blanca', '#F4ECEC'); b = MB(); b.poly([(.10, -9, .004), (.27, -9, .004), (.27, 4.5, .004), (.10, 4.5, .004)], li)
    ce = (0.2, -.2); 
    for i in range(64):
        a, c_ = 2*pi*i/64, 2*pi*(i+1)/64; q = lambda a, r: (ce[0]+r*math.cos(a), ce[1]+r*math.sin(a), .0045); b.poly([q(a, 2.75), q(a, 2.87), q(c_, 2.87), q(c_, 2.75)], li)
    b.obj('Lineas de la cancha', col, False)
    b = MB(); rn = random.Random(3); gr = plano('Grieta', '#A9786F')
    for _ in range(9):
        x, y = rn.uniform(-1, 9), rn.uniform(-5, -1); a = rn.uniform(0, 6)
        for _ in range(6):
            a += rn.uniform(-.8, .8); l = rn.uniform(.08, .22); x2, y2 = x+l*math.cos(a), y+l*math.sin(a); n = (-.006*math.sin(a), .006*math.cos(a)); b.poly([(x-n[0], y-n[1], .003), (x2-n[0], y2-n[1], .003), (x2+n[0], y2+n[1], .003), (x+n[0], y+n[1], .003)], gr); x, y = x2, y2
    b.obj('Grietas', col, False)

def cielo(col):
    m, t = newmat('Cielo'); g = t.n('ShaderNodeNewGeometry'); z = t.sep(t.n('ShaderNodeVectorMath', {0: g.outputs['Position']}, operation='NORMALIZE').outputs[0])[2]
    t.emit(t.mix(t.ss(z, .0, .45), lin('#8CC3F2'), lin('#2A6FDD')))
    b = MB(); b.ell((0, 0, 0), (140, 140, 140), m, seg=48, rings=24); b.obj('Cielo', col).visible_shadow = False
    mn = fondo('Nube', '#FFFFFF', '#8FA6D8', '#FFFFFF'); rn = random.Random(7); b = MB()
    for az, el, sz in ((-49, 11.6, 1.0), (-24, 15, .8), (-5, 17, .7), (8, 19, .7), (40, 16, .8), (62, 20, .6), (-75, 21, .5), (-62, 12.6, .95), (24, 20, .8)):
        a = math.radians(az); d = 95; e = math.radians(el); c = Vector((d*math.sin(-a), d*math.cos(a), d*math.tan(e))); r = Vector((math.cos(a), math.sin(a), 0))
        for i in range(17):
            u = rn.uniform(-1, 1); h = (1-abs(u))*rn.uniform(0, 5.5); q = sz*(3.0*(1-abs(u)*.72)+rn.uniform(0, .7)); b.ell(c+r*u*11*sz+Vector((0, 0, h*sz)), (q, q, q*.9), mn, seg=16, rings=10)
    b.obj('Nubes', col).visible_shadow = False

def arbol_mesh(seed, col, m):
    rn = random.Random(seed); b = MB()
    for i in range(20):
        z = rn.uniform(-.7, 1); a = i*2.4; r = math.sqrt(max(0, 1-(z*.85)**2))*.72; q = rn.uniform(.42, .62); b.ell((r*math.cos(a), r*math.sin(a), z*.85), (q, q, q*.92), m, seg=28, rings=18)
    o = b.obj('Copa %d' % seed, col); 
    for v in o.data.vertices:
        n = v.co.normalized(); v.co += n*(noise.noise(v.co*5.5)*.10+noise.noise(v.co*14)*.055)
    return o.data

def decorado(SET, EXTRA):
    suelo(SET); cielo(SET)
    pared = fondo('Pared', '#F0B78F', tex=piedra); ped = fondo('Piedra clara', '#E8C79C'); teja = fondo('Pizarra', '#6A7391', tex=lambda t, c: t.mix(t.ss(t.n('ShaderNodeTexNoise', {'Vector': t.n('ShaderNodeVectorMath', {0: t.n('ShaderNodeNewGeometry').outputs['Position'], 1: (2, 5, 12)}, operation='MULTIPLY').outputs[0], 'Scale': 1.0}).outputs[0], .4, .6), c, lin('#525B78')))
    vd = fondo('Postigo', '#6FCBA5', tex=tablas('#3F9C80', 1)); mar = fondo('Marco', '#1F6E78'); vid = fondo('Cristal', '#D9D8C4', tex=lambda t, c: t.mix(t.ss(t.sep(t.n('ShaderNodeUVMap', uv_map='UV').outputs[0])[1], .1, 1.0), lin('#9CB3AE'), lin('#EFE8D2')))
    lad = fondo('Ladrillo', '#D3512F'); mac = fondo('Macetero', '#E0602F'); hoj = fondo('Hojas', '#3F8F2C', '#22466A', '#FFFFD8', tex=hojas); cre = fondo('Crema', '#FBEBBE'); luz = plano('Luz calida', '#FFF6D8')
    # ---- colegio
    Y = 12.5; x0, x1 = -7.6, 15.0; b = MB()
    b.box(((x0+x1)/2, Y+3, 2.95), (x1-x0, 6, 5.9), pared); b.box(((x0+x1)/2, Y-.06, .35), (x1-x0+.1, .2, .7), ped); b.box(((x0+x1)/2, Y-.05, 3.05), (x1-x0+.1, .14, .16), ped); b.box(((x0+x1)/2, Y-.14, 5.85), (x1-x0+.5, .5, .22), ped)
    for i in range(12):
        for x in (x0, x1): b.box((x, Y-.03, .5+.48*i), (.5 if i % 2 else .34, .12, .40), ped)
    b.poly([(x0-.3, Y-.45, 5.95), (x1+.3, Y-.45, 5.95), (x1-1.6, Y+3, 8.6), (x0+1.6, Y+3, 8.6)], teja); b.poly([(x0-.3, Y-.45, 5.95), (x0+1.6, Y+3, 8.6), (x0-.3, Y+6.4, 5.95)], teja); b.poly([(x1+.3, Y-.45, 5.95), (x1+.3, Y+6.4, 5.95), (x1-1.6, Y+3, 8.6)], teja)
    for x in (-3.4, 3.0, 9.4):
        b.box((x, Y+.9, 7.0), (.95, 1.3, 1.0), pared); b.box((x, Y+.22, 7.0), (.62, .06, .72), mar); b.box((x, Y+.18, 7.0), (.48, .05, .58), vid); b.poly([(x-.65, Y+.05, 7.5), (x+.65, Y+.05, 7.5), (x, Y+.05, 8.05)], ped); b.poly([(x-.65, Y+.0, 7.5), (x, Y+.0, 8.1), (x, Y+2, 8.1), (x-.65, Y+2, 7.5)], teja); b.poly([(x+.65, Y+.0, 7.5), (x, Y+.0, 8.1), (x, Y+2, 8.1), (x+.65, Y+2, 7.5)], teja)
    for x in (-6.0, .4, 6.6, 12.4): b.box((x, Y+2.4, 8.7), (.75, .75, 1.7), lad); b.box((x, Y+2.4, 9.55), (.9, .9, .14), ped)
    # torre
    b.box((x1+1.6, Y+2.2, 3.3), (3.2, 4.4, 6.6), pared); b.box((x1+1.6, Y+2.2, 6.7), (3.6, 4.8, .22), ped); b.box((x1+1.6, Y-.03, 5.0), (1.9, .1, 2.0), mar); b.box((x1+1.6, Y-.09, 5.0), (1.7, .06, 1.8), vid)
    rn = random.Random(2); fl = [plano('Flor %d' % i, c) for i, c in enumerate(('#E0457F', '#FFC83A', '#FFFFFF', '#B06AD8'))]
    for i in range(9):
        x = -6.2+2.5*i
        for z, h in ((1.62, 1.75), (4.45, 1.5)):
            b.box((x, Y-.02, z), (1.30, .12, h+.24), ped); b.box((x, Y-.07, z), (1.12, .10, h), mar)
            for s in (1, -1): b.box((x+s*.26, Y-.13, z), (.44, .04, h-.14), vid)
            for k in (.18, -.16): b.box((x, Y-.155, z+k*h), (1.0, .03, .035), mar)
            b.box((x, Y-.165, z), (.06, .03, h), mar)
            for s in (1, -1): b.box((x+s*.86, Y-.10, z), (.46, .07, h+.04), vd); [b.box((x+s*.86, Y-.145, z+k), (.42, .03, .05), vd) for k in np.linspace(-h/2+.1, h/2-.1, 14)]
            b.ell((x+.2, Y-.17, z+h*.28), (.10, .02, .11), luz, seg=10, rings=6)
            if z < 2: b.box((x-.05, Y-.16, z-.32), (.72, .02, .55), fondo('Pizarron', '#3A6455')); 
            b.box((x, Y-.28, z-h/2-.10), (1.25, .24, .18), mac)
            for _ in range(11): b.ell((x+rn.uniform(-.55, .55), Y-.28+rn.uniform(-.08, .06), z-h/2+.05+rn.uniform(-.03, .05)), (.10, .09, .09), hoj, seg=8, rings=6); 
            for _ in range(8): b.ell((x+rn.uniform(-.55, .55), Y-.36, z-h/2+.09+rn.uniform(-.05, .05)), (.032,)*3, rn.choice(fl), seg=6, rings=4)
    for i in range(80):
        x = -7+.27*i; b.ell((x, Y-.45+rn.uniform(-.1, .1), .16), (.21, .2, .22+rn.uniform(0, .08)), hoj, seg=10, rings=7)
        if i % 2: b.ell((x, Y-.66, .30+rn.uniform(-.1, .06)), (.035,)*3, rn.choice(fl), seg=6, rings=4)
    b.obj('Colegio', SET, False)
    def texto(s, p, size, col, rz=0, mt=None):
        c = bpy.data.curves.new('Texto '+s, 'FONT'); c.body = s; c.size = size; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = .012; c.offset = size*.018
        o = bpy.data.objects.new('Texto '+s, c); SET.objects.link(o); o.location = p; o.rotation_euler = (pi/2, 0, rz); o.data.materials.append(mt or plano('Texto '+col, col)); return o
    texto('ÉCOLE', (-1.45, Y-.14, 3.32), .42, '#2E2A4A')
    # ---- casetas
    def caseta(x, y, rz, a, a2, label, w=3.4):
        b = MB(); R = Matrix.Rotation(rz, 3, 'Z'); O = Vector((x, y, 0)); P = lambda p: O+R@Vector((p[0], p[1], p[2]*.86 if p[2] > 1 else p[2]*.92))
        ma, mw, mp = fondo('Caseta '+a, a, tex=tablas(a2, 1)), fondo('Toldo blanco', '#FFF6E4'), fondo('Toldo '+a, a); es = fondo('Estante', '#D9A867')
        n = 18
        for i in range(n): b.box(P((-w/2+w*(i+.5)/n, 0, .48)), (w/n, .10, .92), ma, R)
        b.box(P((0, .16, .97)), (w+.1, .55, .07), es, R); b.box(P((0, 1.5, 1.35)), (w, .08, 2.6), cre, R)
        for s in (1, -1): b.box(P((s*w/2, .8, .5)), (.06, 1.5, 1.0), ma, R)
        for z in (1.35, 1.8, 2.2): b.box(P((0, 1.32, z)), (w-.1, .28, .05), es, R)
        cc = ('#E8603C', '#F2B632', '#4FB3BF', '#8E6BC4', '#79B84A', '#FFF1D2', '#D9577B'); rr = random.Random(label)
        for z in (1.35, 1.8, 2.2, .98):
            for i in range(15):
                k = rr.random(); q = rr.uniform(.07, .12); c = rr.choice(cc); p = P((-w/2+.2+(w-.4)*(i+k*.6)/15, 1.28 if z > 1 else .1, z+.03+q))
                b.ell(p, (q*.8, q*.8, q), fondo('Bote '+c, c), seg=10, rings=6)
        for s in (1, -1):
            for i in range(14): b.box(P((s*w/2, -.12, .1+.195*i)), (.085, .085, .195), fondo('Poste rojo', '#E2553A') if i % 2 else mw, R)
        m_ = 12
        for i in range(m_):
            u0, u1 = -w/2-.12+(w+.24)*i/m_, -w/2-.12+(w+.24)*(i+1)/m_; mm = mp if i % 2 else mw; b.poly([P((u0, -.42, 2.42)), P((u1, -.42, 2.42)), P((u1, 1.5, 2.95)), P((u0, 1.5, 2.95))], mm)
            um, r = (u0+u1)/2, (u1-u0)/2; b.poly([P((um+r*math.cos(t), -.43, 2.42+min(0, -r*1.25*math.sin(t)))) for t in np.linspace(0, pi, 9)], mm)
        b.box(P((0, -.2, 3.42)), (2.15, .10, .56), fondo('Marco letrero', '#D98A3A'), R); b.box(P((0, -.26, 3.42)), (2.0, .06, .43), mp, R)
        for s in (.8, -.8): b.box(P((s, .1, 3.05)), (.06, .06, .5), es, R)
        for s in (1.18, -1.18):
            for k in range(6): b.ell(P((s+.10*math.cos(k*pi/3), -.3, 3.42+.10*math.sin(k*pi/3))), (.065, .03, .065), plano('Petalo', '#FFD98A'), seg=8, rings=6)
            b.ell(P((s, -.34, 3.42)), (.06, .04, .06), plano('Centro flor', '#E8762E'), seg=8, rings=6)
        b.obj('Caseta '+label, SET, False); texto(label, P((0, -.31, 3.41)), min(.29, 2.55/len(label)), '#FFFFFF', rz)
        g = MB()
        for i, (dx, dz, c) in enumerate(((0, 0, '#3E97C4'), (.32, .16, '#8A58B8'), (-.28, .22, '#E8502F'), (.05, .42, '#9A5CC0'), (.36, .5, '#D9476B'), (-.2, .56, '#2F9E8C'))):
            g.ell(P((w/2+.25+dx, -.35-.08*(i % 2), 3.0+dz)), (.21, .21, .25), fondo('Globo '+c, c, '#9A78B0'), seg=16, rings=12)
        g.tube([P((w/2+.25, -.3, 2.8)), P((w/2+.05, -.15, 2.1))], [.008, .008], mw, seg=5); g.obj('Globos '+label, SET)
    caseta(-6.2, 11.0, .15, '#E0502E', '#A83420', 'CHAMBOULE-TOUT'); caseta(4.3, 10.6, 0, '#F6BE1C', '#D09010', 'CRÊPES'); caseta(9.6, 10.7, 0, '#7CC04A', '#4E9430', 'BUVETTE'); caseta(-11.6, 13.6, .55, '#35AECB', '#1F86A6', 'PÊCHE À LA LIGNE')
    # ---- preau
    b = MB(); ro = fondo('Viga roja', '#B5402E'); te = fondo('Techo preau', '#9A5548'); X = 20.0
    b.box((X+1.6, 3, 3.62), (5.4, 15, .16), te); b.box((X-1.1, 3, 3.50), (.16, 15, .30), ro)
    for i in range(6): b.box((X-.8, -4+2.8*i, 1.75), (.20, .20, 3.5), cre)
    for i in range(16): b.box((X+1, -4.3+i, 3.45), (3.8, .08, .12), ro)
    b.box((X+3.4, 3, 1.75), (.12, 15, 3.5), fondo('Fondo preau', '#EBCFA6')); b.box((X+3.3, 3, .55), (.12, 15, 1.1), fondo('Zocalo verde', '#4FA585'))
    for i in range(7): 
        y = -3+2*i; b.box((X+3.25, y, 2.2), (.06, .85, .65), fondo('Marco letrero', '#D98A3A')); b.box((X+3.2, y, 2.2), (.06, .75, .55), cre); b.ell((X+3.16, y, 2.2), (.03, .2, .15), rn.choice(fl), seg=10, rings=6)
    for y in (-5.5, 9.0): b.box((X-3, y, .45), (.5, 1.8, .07), fondo('Estante', '#D9A867')); b.box((X-2.75, y, .8), (.06, 1.8, .4), fondo('Estante', '#D9A867')); [b.box((X-3, y+s, .22), (.4, .08, .44), mar) for s in (.7, -.7)]
    b.obj('Preau', SET, False)
    # ---- muro oeste con mural, casas
    b = MB(); mu = fondo('Muro', '#E3BE9C', tex=lambda t, c: t.mix(t.ss(t.n('ShaderNodeTexNoise', {'Vector': t.n('ShaderNodeNewGeometry').outputs['Position'], 'Scale': 1.3}).outputs[0], .52, .60), c, lin('#A9C3A0')))
    b.box((-20, 1, .85), (.3, 34, 1.7), mu); b.box((-20, 1, 1.75), (.5, 34, .16), ped); b.box((-14.2, 17.5, .85), (12, .3, 1.7), mu); b.box((-14.2, 17.5, 1.75), (12, .5, .16), ped)
    for i in range(110):
        y = -15+.29*i; b.ell((-19.55, y, .16), (.24, .22, .22), hoj, seg=8, rings=6)
        if i % 2: b.ell((-19.3, y, .28+rn.uniform(-.1, .08)), (.05,)*3, rn.choice(fl), seg=6, rings=4)
    for x, y, w, rz in ((-34, -14, 9, .3), (-36, 2, 9, 0), (-30, 24, 9, -.5), (-34, -26, 9, .5)):
        R = Matrix.Rotation(rz, 3, 'Z'); O = Vector((x, y, 0)); b.box(O+Vector((0, 0, 2)), (7, w, 4), pared, R); q = [O+R@Vector(p) for p in ((3.8, -w/2-.4, 3.9), (3.8, w/2+.4, 3.9), (0, w/2+.4, 7), (0, -w/2-.4, 7), (-3.8, -w/2-.4, 3.9), (-3.8, w/2+.4, 3.9))]
        nr = fondo('Teja naranja', '#D9683C'); b.poly(q[:4], nr); b.poly([q[3], q[2], q[5], q[4]], nr); b.poly([q[0], q[3], q[4]], pared); b.poly([q[1], q[5], q[2]], pared)
        for k in (-2.6, 0, 2.6): b.box(O+R@Vector((3.55, k, 2.2)), (.1, 1.0, 1.4), mar, R); b.box(O+R@Vector((3.62, k, 2.2)), (.06, .8, 1.2), vid, R)
    b.obj('Muro y casas', SET, False)
    # ---- arboles
    ms = [arbol_mesh(i, SET, hoj) for i in range(3)]
    for o in [o for o in SET.objects if o.name.startswith('Copa')]: bpy.data.objects.remove(o)
    tr = fondo('Tronco', '#7A4B34'); k = 0; tb = MB()
    pos = [(-22.5, y, .72+.20*((i*7) % 3)) for i, y in enumerate((-21, -16, -10.5, -5, 0, 5.5, 11, 16))]+[(-22, 20, .95), (-16.5, 21, .70), (-11.5, 20.5, 1.0)]+[(28, y, .85+.17*((i*5) % 3)) for i, y in enumerate((-13, -7, -1, 5.5, 12, 18))]+[(20, 17, 1.2), (24, 21, 1.4), (19, 24, 1.5)]+[(x, -24, 1.3) for x in range(-22, 24, 5)]+[(-9.2, 16.5, .6)]
    for x, y, s in pos:
        o = bpy.data.objects.new('Arbol', ms[k % 3]); SET.objects.link(o); s *= 1.75; o.scale = (s, s, s*1.05); hz = 2.2*s*.62+1.0 if s > 1.2 else 1.7; o.location = (x, y, hz); o.rotation_euler = (0, 0, k*1.3); tb.tube([(x, y, 0), (x, y, hz)], [.16*s, .12*s], tr, seg=8); k += 1
    # arbol grande cercano (plano de la chica)
    gx, gy = -9.9, -1.5; tb.tube([(gx, gy, 0), (gx, gy, .5), (gx, gy, 2.6), (gx+.1, gy-.2, 4.2)], [.62, .46, .42, .62], tr, seg=12); tb.tube([(gx, gy, 2.4), (gx+.1, gy+1.3, 4.6)], [.3, .28], tr, seg=8); tb.tube([(gx, gy, 2.3), (gx, gy-1.4, 4.4)], [.3, .28], tr, seg=8)
    tb.obj('Troncos', SET)
    for d in ((0, 0, 7.2), (.2, 2.6, 6.4), (0, -2.7, 6.4)): o = bpy.data.objects.new('Arbol grande', ms[0]); SET.objects.link(o); o.scale = (2.3,)*3; o.location = (gx+d[0], gy+d[1], d[2]); o.rotation_euler = (0, 0, d[1])
    b = MB()
    for i in range(60): b.ell((25.0, -20+.8*i, .9), (.9, .75, 1.1), hoj, seg=12, rings=8)
    for i in range(18): b.ell((16.5+.75*i, 14.8+.1*i, .9), (.9, .75, 1.3), hoj, seg=12, rings=8)
    b.obj('Setos', SET)
    # ---- mesas, sombrillas, farolas
    b = MB(); ma = fondo('Madera mesa', '#C98B52'); f2 = fondo('Farola', '#24504E')
    def mesa(x, y, c1, rz=0):
        O = Vector((x, y, 0)); R = Matrix.Rotation(rz, 3, 'Z'); mm = (fondo('Sombrilla '+c1, c1), fondo('Toldo blanco', '#FFF6E4'))
        b.box(O+Vector((0, 0, .72)), (.8, 1.7, .07), ma, R)
        for s in (.62, -.62): b.box(O+R@Vector((s, 0, .42)), (.28, 1.7, .06), ma, R); [b.box(O+R@Vector((s*.5, k, .36)), (.07, .07, .85), f2, Matrix.Rotation(rz, 3, 'Z')@Matrix.Rotation(-s*.8, 3, 'Y')) for k in (.6, -.6)]
        b.tube([O+Vector((0, 0, 0)), O+Vector((0, 0, 2.35))], [.03, .03], fondo('Toldo blanco', '#FFF6E4'), seg=6)
        for i in range(12): a, c = 2*pi*i/12, 2*pi*(i+1)/12; b.poly([O+Vector((0, 0, 2.45)), O+Vector((1.15*math.cos(a), 1.15*math.sin(a), 1.95)), O+Vector((1.15*math.cos(c), 1.15*math.sin(c), 1.95))], mm[i % 2]); b.poly([O+Vector((1.15*math.cos(a), 1.15*math.sin(a), 1.95)), O+Vector((1.15*math.cos(c), 1.15*math.sin(c), 1.95)), O+Vector((1.15*math.cos(c), 1.15*math.sin(c), 1.82)), O+Vector((1.15*math.cos(a), 1.15*math.sin(a), 1.82))], mm[i % 2])
    mesa(-13.6, 5.0, '#35AECB', .5); mesa(-15.8, 1.0, '#F2B632', .2); mesa(-12.7, 2.3, '#35AECB', .3); mesa(-13.6, .3, '#F2B632', .1); mesa(-11.6, 6.9, '#E0502E', .4)
    for x, y in ((-14.5, 9.4), (-14.5, -5.0)): b.tube([(x, y, 0), (x, y, .3), (x, y, .32), (x, y, 3.0)], [.12, .10, .05, .045], f2, seg=8); b.ell((x, y, 3.2), (.16, .16, .24), plano('Luz calida', '#FFF6D8'), seg=8, rings=6); b.box((x, y, 3.46), (.32, .32, .06), f2)
    b.obj('Mesas y farolas', SET, False)
    # ---- banderines
    cc = [fondo('Bandera '+c, c, '#B8A8D8', '#FFFFFF') for c in ('#7C5AA8', '#E8E2DC', '#5DA0C8', '#E07A3C', '#4F8F5A', '#F2C230', '#D9577B', '#8FC84A')]; b = MB(); cu = plano('Cordel', '#EADFD8')
    def cuerda_b(A, B, sag, n, s, k0=0):
        A, B = Vector(A), Vector(B); p = lambda t: A+(B-A)*t+Vector((0, 0, -sag*4*t*(1-t))); d = (B-A).normalized()
        b.tube([p(i/14) for i in range(15)], [.012]*15, cu, seg=5)
        for i in range(n): q = p((i+.5)/n); b.poly([q-d*s*.42, q+d*s*.42, q+Vector((0, 0, -s))], cc[(i+k0) % 8])
    cuerda_b((-13, 9.8, 3.6), (.4, 7.6, 3.4), .55, 34, .34); cuerda_b((.4, 7.6, 3.4), (16, 7.6, 3.6), .5, 38, .34, 3); cuerda_b((-13, 9.8, 3.6), (-19, -8, 3.4), .5, 40, .36, 2); cuerda_b((-2.2, 4.2, 3.75), (-15, 10.8, 3.5), .55, 30, .42, 5); cuerda_b((17.5, -7, 4.3), (17.5, 9, 4.0), .6, 34, .36, 1)
    for x, y, h in ((-13, 9.8, 3.8), (16, 7.6, 3.8), (17.5, 9, 4.4), (17.5, -7, 4.6)):
        for i in range(int(h/.25)): b.box((x, y, .125+.25*i), (.10, .10, .25), fondo('Poste rojo', '#E2553A') if i % 2 else fondo('Toldo blanco', '#FFF6E4'))
    b.obj('Banderines', SET, False)

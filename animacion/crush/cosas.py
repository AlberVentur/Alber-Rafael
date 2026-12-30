"""Decorados y objetos de «si tu crush te manda un mensaje a las 3 de la madrugada». Parte de los de la historia del dolar."""
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'un-dollar', 'cosas.py')).read())
_nuevos = set(globals())
# ------------------------------------------------------------ decorados
def _de_noche():   # las ventanas dan a la noche y el sol del suelo pasa a ser luz de luna
    for n, c in (('Cielo vent', '#16205C'), ('Arbol vent', '#1D3B52'), ('Arbol vent2', '#17304A'), ('Sol suelo', '#C9D3F5')): plano(n, c)
def cuarto3(col, LA): _de_noche(); LA.s_dormitorio(col)
def sala3(col, LA): _de_noche(); LA.s_salon(col)
def lina3(col, LA): _de_noche(); LA.s_linain(col)
def escuela(col, LA):
    LA.s_recreo(col)
    for o in col.objects:
        if o.type == 'FONT' and o.data.body == 'ÉCOLE': o.data.body = 'ESCUELA'
def _estrellas(col):
    b = MB(); m = plano('Estrella', '#FFF6CF'); r = random.Random(4)
    for i in range(150): az = r.uniform(-1.25, 1.25); el = r.uniform(.07, 1.1); s = r.choice((.16, .22, .30))*r.uniform(.7, 1.3); b.ell((70*math.sin(az)*math.cos(el), 70*math.cos(az)*math.cos(el), 70*math.sin(el)), (s, s, s), m, seg=8, rings=5)
    b.ell((-26, 58, 33), (4.4, 1, 4.4), plano('Luna', '#FFF3C4'), seg=40); [b.ell((-26+x, 56.9, 33+z), (q, .2, q), plano('Crater', '#F0DC9C'), seg=18) for x, z, q in ((-1.4, 1.2, .8), (1.2, -.8, 1.0), (1.4, 1.9, .5), (-1.2, -1.9, .6))]; b.obj('Estrellas', col, False)
def _cielo_noche(col):
    m, t = base.newmat('Cielo noche'); z = t.sep(t.n('ShaderNodeVectorMath', {0: t.n('ShaderNodeNewGeometry').outputs['Position']}, operation='NORMALIZE').outputs[0])[2]; t.emit(t.mix(t.ss(z, .0, .75), lin('#4A4FB8'), lin('#141A5E')))
    for o in col.objects:
        if o.name.startswith('Cielo'): o.data.materials.clear(); o.data.materials.append(m)
def _sin_nubes(col):
    _cielo_noche(col); [bpy.data.objects.remove(o) for o in list(col.objects) if o.name.startswith(('Nube', 'Lineas', 'Grietas'))]
import bpy
def cielo3(col, LA): LA.s_calle(col); _sin_nubes(col); _estrellas(col)
def _mirador(col, LA, pared, corti, marco):
    F = LA.F; DE.suelo(col); DE.cielo(col); _sin_nubes(col); _estrellas(col); b = MB(); w = F(pared); X, z0, z1 = 1.05, .42, 2.05
    b.box((-X-2.5, 1.1, 2), (5, .2, 4), w); b.box((X+2.5, 1.1, 2), (5, .2, 4), w); b.box((0, 1.1, z0/2), (2*X, .2, z0), w); b.box((0, 1.1, (z1+4)/2), (2*X, .2, 4-z1), w)
    mm = F(marco)
    for s in (1, -1): b.box((s*X, .98, (z0+z1)/2), (.13, .14, z1-z0+.13), mm); [b.tube([(s*(X-.04-.10*i), 1.28, z1), (s*(X+.02-.07*i), 1.28, z0-.1)], [.075, .085], F(corti), seg=8) for i in range(4)]
    b.box((0, .98, z1), (2*X+.13, .14, .13), mm); b.box((0, .93, z0), (2*X+.4, .32, .10), mm); b.box((0, 3.6, 1.6), (5, .1, 3.4), plano('Luz cuarto', '#FFD08A')); LA.cuadro(b, .75, 3.5, 1.75, .8, .6, '#FF8A8A'); LA.cuadro(b, -.8, 3.5, 1.6, .55, .75, '#6FC0E8'); b.box((0, 2.3, .0), (5, 2.6, .05), F('#C98B52'))
    for i in range(7): b.ell((-.85+.283*i, .86, z0-.10), (.16, .13, .13), F('#4FA03A'), seg=10); b.ell((-.85+.283*i, .75, z0-.05), (.05,)*3, F('#FF5B8A'), seg=6)
    b.obj('Mirador', col, False)
def mirador(col, LA): _mirador(col, LA, '#46609E', '#F2B632', '#DDE3F8')
def mirador2(col, LA): _mirador(col, LA, '#86609A', '#8E63C0', '#DDE3F8')
def cine(col, LA):
    F = LA.F; LA.cuarto(col, 8, 4.6, 3.6, F('#7A2740', LA.papel('#8B3049', 1.4)), F('#4A2436'), '#C98B52'); b = MB()
    for f, y in ((0, 1.1), (1, 2.3), (2, 3.5)):
        for i in range(6): x = -2.75+1.1*i; b.box((x, y+.28, .50+.18*f), (.82, .20, .95), F('#C8302E')); b.box((x, y, .16+.18*f), (.82, .62, .22), F('#D9483F')); [b.box((x+s*.46, y+.02, .34+.18*f), (.10, .62, .12), F('#33202A')) for s in (1, -1)]
        b.box((0, y+.3, .09*f), (7.6, 1.3, .18*f+.01), F('#3A1C2C'))
    [b.tube([(s*2.6, 4.5, 2.6), (s*2.6, 4.3, 2.6)], [.22, .16], plano('Foco', '#FFE9A8'), seg=18) for s in (1, -1)]; b.obj('Cine', col, False)
CUARTOS.update(cuarto3=cuarto3, sala3=sala3, lina3=lina3, escuela=escuela, cielo3=cielo3, mirador=mirador, mirador2=mirador2, cine=cine)
LIMITES = dict(cuarto3=(3.0, -3.9, 4.0, 2.85), sala3=(3.6, -3.9, 4.4, 2.85), escuela=(40, -40, 40, 40), cielo3=(40, -40, 40, 40), mirador=(4, -6, 1, 4), mirador2=(4, -6, 1, 4), cine=(3.8, -3.9, 4.2, 3.4), lago=(40, -40, 40, 40))
_sets = {'cuarto3', 'sala3', 'lina3', 'escuela', 'cielo3', 'mirador', 'mirador2', 'cine', 'bpy'}
# ------------------------------------------------------------ el celular con mensajes
ROSA, VERDE, TINTA = '#FF6FA3', '#BFF2C4', '#1C2C6B'
def _palomas(b, x, z, col, n=2):
    for i in range(n): q = x+.055*i; b.tube([(q-.035, -.088, z), (q-.010, -.088, z-.028), (q+.045, -.088, z+.036)], [.009]*3, plano('Paloma '+col, col), seg=6, ref=(0, 1, 0))
def _globo(b, c, z, lineas, mio=0, col=None, q=.128):
    q = min(q, .74/(.60*max(len(l) for l in lineas))); w = min(.88, .60*q*max(len(l) for l in lineas)+.13); pa = q*1.32; h = .07+pa*len(lineas); x = (.42-w/2) if mio else (-.42+w/2); m = plano('Globo '+(col or (VERDE if mio else '#FFFFFF')), col or (VERDE if mio else '#FFFFFF')); r = .06; P = []
    for cx, cz, a0 in ((x+w/2-r, z+h/2-r, 0), (x-w/2+r, z+h/2-r, pi/2), (x-w/2+r, z-h/2+r, pi), (x+w/2-r, z-h/2+r, 1.5*pi)):
        if a0 == pi and not mio: P += [(x-w/2, -.066, z-h/2+.09), (x-w/2-.03, -.066, z-h/2-.05), (x-w/2+.12, -.066, z-h/2)]; continue
        if a0 == 1.5*pi and mio: P += [(x+w/2-.12, -.066, z-h/2), (x+w/2+.03, -.066, z-h/2-.05), (x+w/2, -.066, z-h/2+.09)]; continue
        P += [(cx+r*math.cos(a0+k*pi/10), -.066, cz+r*math.sin(a0+k*pi/10)) for k in range(6)]
    b.poly(P, m)
    for i, l in enumerate(lineas): txt(c, l, (x, -.078, z+pa*((len(lineas)-1)/2-i)), q, TINTA)
    return x+w/2, z-h/2
def _chat(b, c, globos=(), quien='Lina', cab=ROSA, hora='3:00', fondo='#EFE6FA', escribe=None, mano=True):
    _cel(b, c, (), mano=mano, fondo=fondo); b.box((0, -.060, .70), (.92, .008, .34), plano('Cabecera '+cab, cab)); b.ell((-.33, -.066, .665), (.085, .006, .085), plano('Avatar', '#FFFFFF')); txt(c, quien[0], (-.33, -.076, .665), .11, cab)
    txt(c, quien, (.05, -.070, .665), .125 if len(quien) < 9 else .085, '#FFFFFF'); txt(c, hora, (.33, -.072, .83), .065, '#FFFFFF')
    L = escribe or (); n_ = max(1, len(L)); b.poly([(x_, -.062, z_) for x_, z_ in ((-.43, -.85), (.28, -.85), (.28, -.67+.15*(n_-1)), (-.43, -.67+.15*(n_-1)))], plano('Escribir', '#FFFFFF')); b.ell((.37, -.062, -.76), (.075, .008, .075), plano('Enviar '+cab, cab)); b.poly([(.345, -.074, -.715), (.345, -.074, -.805), (.415, -.074, -.76)], plano('Avatar', '#FFFFFF'))
    for i, l in enumerate(L): txt(c, l, (-.075, -.072, -.76+.15*(n_-1-i)), min(.13, .66/(.6*len(l))), TINTA)
    for g in globos: g(b, c)
def _ella(z, *l, **k): return lambda b, c: _globo(b, c, z, l, **k)
def _yo(z, *l, vis=2, **k):
    def f(b, c): x, zz = _globo(b, c, z, l, mio=1, **k); vis and _palomas(b, .27, zz-.055, '#2B8CFF' if vis == 3 else '#8D93A8', min(vis, 2))
    return f
def _pts(z):
    def f(b, c): _globo(b, c, z, ('      ',)); [b.ell((-.27+.10*i, -.080, z+(.02 if i == 1 else 0)), (.036, .01, .036), plano('Punto', '#8E63C0'), seg=14) for i in range(3)]
    return f
Q1 = _ella(.30, '¿Estás', 'despierto?')
def chat_lina(b, c): _chat(b, c, (Q1,))
def chat_vibra(b, c): _chat(b, c, (_ella(.22, '1 mensaje', 'nuevo', q=.15),), mano=False)
def chat_vibra2(b, c): _chat(b, c, (_ella(.22, '1 mensaje', 'nuevo', q=.15),), quien='Desconocido', cab='#5B4A9C', mano=False)
def chat_si(b, c): _chat(b, c, (Q1,), escribe=('Sí',))
def chat_siii(b, c): _chat(b, c, (Q1,), escribe=('Siiiiiií',))
def chat_estimada(b, c): _chat(b, c, (Q1,), escribe=('Buenas noches,', 'estimada Lina'))
def chat_escribe_hola(b, c): _chat(b, c, (Q1,), escribe=('Hola',), hora='3:10')
def chat_hola1(b, c): _chat(b, c, (Q1, _yo(-.10, 'Hola', vis=1)), hora='3:10')
def chat_hola2(b, c): _chat(b, c, (Q1, _yo(-.10, 'Hola', vis=2)), hora='3:10')
def chat_hola3(b, c): _chat(b, c, (Q1, _yo(-.10, 'Hola', vis=3)), hora='3:10')
def chat_puntos(b, c): _chat(b, c, (Q1, _yo(-.10, 'Hola', vis=3), _pts(-.42)), hora='3:11')
def chat_sinpuntos(b, c): _chat(b, c, (Q1, _yo(-.10, 'Hola', vis=3)), hora='3:13')
H_ = _yo(.40, 'Hola', vis=3)
P1 = _ella(-.08, 'Perdón, me', 'equivoqué de', 'persona'); P2 = _ella(-.42, 'Es broma.', 'Asómate a la', 'ventana')
def chat_perdon(b, c): _chat(b, c, (H_, P1), hora='3:24')
def chat_broma(b, c): _chat(b, c, (_ella(.28, 'Perdón, me', 'equivoqué de', 'persona'), _ella(-.28, 'Es broma.', 'Asómate a la', 'ventana')), hora='3:26')
def chat_arriba(b, c): _chat(b, c, (_ella(.28, 'Es broma.', 'Asómate a la', 'ventana'), _ella(-.25, 'No, tonto.', 'Mira arriba')), hora='3:27')
def chat_sola(b, c): _chat(b, c, (_ella(.05, 'No quería', 'verlo sola'),), hora='3:31')
def chat_gustas(b, c): _chat(b, c, (_ella(.33, 'No quería', 'verlo sola'),), escribe=('Me gustas desde', 'lo del lápiz'), hora='3:33')
G_ = _yo(.22, 'Me gustas', 'desde lo del', 'lápiz', vis=3)
def chat_grupo(b, c): _chat(b, c, (G_,), quien='CLASE 6.º B', cab='#2F7BF0', hora='3:33')
def chat_grupo2(b, c): _chat(b, c, (_yo(.32, 'Me gustas', 'desde lo del', 'lápiz', vis=3), _ella(-.12, 'JAJAJA'), _ella(-.40, '¿¿QUÉ??')), quien='CLASE 6.º B', cab='#2F7BF0', hora='3:34')
def chat_roberto(b, c): _chat(b, c, (_ella(.10, 'Hola,', 'soy Roberto'),), quien='Desconocido', cab='#5B4A9C', hora='3:00')
def bateria(b, c):
    _cel(b, c, (), fondo='#E8294B'); w = plano('Avatar', '#FFFFFF'); b.box((-.02, -.064, .22), (.62, .01, .32), w); b.box((.32, -.064, .22), (.06, .01, .14), w); b.box((-.02, -.070, .22), (.56, .01, .26), plano('Pila', '#E8294B')); b.box((-.27, -.076, .22), (.05, .01, .22), w); txt(c, '1 %', (0, -.072, -.24), .36, '#FFFFFF')
def carga(b, c): _cel(b, c, (), fondo='#1E9E57'); w = plano('Avatar', '#FFFFFF'); b.poly([(.06, -.07, .62), (-.24, -.07, .14), (-.02, -.07, .14)], w); b.poly([(-.06, -.071, -.30), (.24, -.071, .22), (.02, -.071, .22)], w); txt(c, '2 %', (0, -.072, -.55), .26, '#FFFFFF')
# ------------------------------------------------------------ objetos
def _lapiz(b, c, col, mord=0, cara=0, pies=0):
    k = T(col); b.tube([(0, 0, -.55), (0, 0, .48)], [.13, .13], k, seg=6, ref=(0, 1, 0), round_ends=(False, False)); b.tube([(0, 0, -.55), (0, 0, -.83)], [.13, .045], T('#F2CF9A'), seg=6, ref=(0, 1, 0), round_ends=(False, False)); b.tube([(0, 0, -.82), (0, 0, -.93)], [.045, .008], T('#33205A'), seg=8, ref=(0, 1, 0))
    b.tube([(0, 0, .48), (0, 0, .62)], [.137, .137], T('#C9CED9'), seg=16, ref=(0, 1, 0), round_ends=(False, False)); b.tube([(0, 0, .62), (0, 0, .80)], [.125, .115], T('#FF8FB8'), seg=16, ref=(0, 1, 0)); 
    if mord: [b.ell((.11*s, -.07, z), (.05, .05, .035), T('#F2CF9A'), seg=10) for s, z in ((1, .30), (-1, .16), (1, .05), (-1, .38), (1, -.12))]
    if cara:
        for s in (1, -1): b.ell((s*.062, -.125, .22), (.045, .02, .062), plano('Ojo lapiz', '#210062'), seg=14); b.ell((s*.062-.012, -.144, .245), (.015, .008, .02), plano('Avatar', '#FFFFFF'), seg=8)
        b.tube([(-.05, -.128, .10), (0, -.135, .075), (.05, -.128, .10)], [.011]*3, plano('Ojo lapiz', '#210062'), seg=6)
    if pies: [b.tube([(s*.07, 0, -.60), (s*.12, -.02, -.98), (s*.18, -.10, -1.0)], [.028]*3, T('#33205A'), seg=8) for s in (1, -1)]; [b.tube([(s*.12, 0, -.05), (s*.34, -.03, .10+.12*s)], [.026]*2, T('#33205A'), seg=8) for s in (1, -1)]
def reloj0310(b, c): _reloj(b, c, 3, 10)
def lapiz(b, c): _lapiz(b, c, '#FFCB35')
def lapiz_viejo(b, c): _lapiz(b, c, '#3F8FE0', mord=1)
def lapiz_vivo(b, c): _lapiz(b, c, '#FFCB35', cara=1, pies=1)
def oso(b, c):
    m = T('#8A5A34'); k = T('#D9A56C'); n = plano('Ojo lapiz', '#210062'); b.ell((0, 0, -.30), (.52, .44, .58), m, seg=26); b.ell((0, -.30, -.32), (.34, .20, .42), k, seg=22); b.ell((0, -.06, .48), (.42, .36, .36), m, seg=26); [b.ell((s*.32, 0, .78), (.14, .08, .14), m) for s in (1, -1)]; b.ell((0, -.36, .40), (.20, .14, .14), k, seg=18); b.ell((0, -.50, .46), (.07, .04, .05), n)
    for s in (1, -1): b.ell((s*.17, -.37, .60), (.05, .03, .07), n, seg=12); b.tube([(s*.46, -.10, .0), (s*.72, -.34, .40)], [.17, .14], m, seg=14); b.tube([(s*.26, 0, -.70), (s*.28, -.10, -.98)], [.19, .17], m, seg=14); b.tube([(s*.25, -.40, .74), (s*.09, -.42, .68)], [.02, .02], n, seg=6)
def libro(b, c): b.box((0, .04, 0), (1.5, .22, 1.06), T('#8E63C0')); b.box((.03, .02, 0), (1.44, .19, .98), T('#FFF6E4')); b.box((0, -.10, 0), (1.5, .04, 1.06), T('#8E63C0')); txt(c, 'MI RESPUESTA', (0, -.13, .20), .16, '#FFD23C'); txt(c, 'Tomo 1', (0, -.13, -.12), .15, '#FFFFFF')
def maletin(b, c): m = T('#6B3A20'); b.box((0, 0, 0), (1.2, .30, .80), m); b.tube([(-.2, 0, .42), (-.18, 0, .58), (.18, 0, .58), (.2, 0, .42)], [.04]*4, m, seg=8); [b.box((s*.32, -.16, .20), (.12, .03, .16), T('#FFCB35')) for s in (1, -1)]; b.box((0, -.155, .16), (1.2, .01, .02), T('#4A2414'))
def palomitas(b, c): [b.box((-.24+.12*i, 0, -.20), (.12, .44, .70), T('#E8294B' if i % 2 else '#FFFFFF')) for i in range(5)]; [b.ell((.22*math.cos(i*2.4)*(i % 3)/2, .18*math.sin(i*2.4)*(i % 3)/2, .20+.04*(i % 4)), (.11, .11, .10), T('#FFF3C4'), seg=10) for i in range(14)]
def sombrilla(b, c):
    b.tube([(0, 0, -1), (0, 0, .75)], [.035, .035], T('#FFF6E4'), seg=10)
    for i in range(8): a, d = i*pi/4, (i+1)*pi/4; m = T('#E8475E' if i % 2 else '#FFFFFF'); b.poly([(0, 0, .85), (.85*math.cos(a), .85*math.sin(a), .42), (.85*math.cos(d), .85*math.sin(d), .42)], m); b.poly([(0, 0, .84), (.85*math.cos(d), .85*math.sin(d), .41), (.85*math.cos(a), .85*math.sin(a), .41)], m)
def pelota(b, c): b.ell((0, 0, 0), (.5, .5, .5), T('#FFFFFF'), seg=24); b.ell((0, -.02, 0), (.20, .505, .505), T('#2F7BF0'), seg=24); b.ell((0, -.02, 0), (.505, .505, .16), T('#FFD23C'), seg=24)
def perro(b, c):
    m = T('#E9D2A6'); o = T('#A8703E'); n = plano('Ojo lapiz', '#210062'); b.ell((0, .05, -.28), (.30, .26, .40), m, seg=22); b.ell((0, -.06, .36), (.36, .32, .32), m, seg=24); b.ell((0, -.34, .24), (.17, .14, .12), T('#FFF6E4'), seg=16); b.ell((0, -.46, .30), (.06, .04, .045), n)
    for s in (1, -1): b.ell((s*.36, 0, .34), (.11, .14, .27), o, seg=14); b.ell((s*.14, -.34, .44), (.05, .03, .07), n, seg=12); b.ell((s*.15, -.22, -.64), (.11, .18, .08), m)
    b.box((0, -.41, .10), (.09, .03, .13), T('#FF6FA3')); b.tube([(0, .28, -.45), (.18, .42, -.15), (.14, .44, .10)], [.07, .06, .04], o, seg=8); b.tube([(.21*math.cos(a), .02+.20*math.sin(a), .05) for a in np.linspace(0, 2*pi, 20)], [.035]*20, T('#E8294B'), seg=6, ref=(0, 0, 1)); b.ell((0, -.22, -.02), (.06, .03, .06), T('#FFCB35'))
def fantasma(b, c): m = T('#F1EAFA'); b.tube([(0, 0, -.62), (0, 0, -.1), (0, 0, .42)], [.46, .42, .36], m, seg=24, ref=(0, 1, 0), round_ends=(False, True)); [b.ell((.36*math.cos(i*pi/4), .36*math.sin(i*pi/4), -.64), (.17, .17, .13), m, seg=10) for i in range(8)]; [b.ell((s*.14, -.37, .30), (.07, .04, .11), plano('Ojo lapiz', '#210062'), seg=12) for s in (1, -1)]; b.ell((0, -.41, .05), (.07, .03, .10), plano('Ojo lapiz', '#210062'), seg=12)
def ojos(b, c): [(b.ell((s*.24, 0, 0), (.17, .05, .13), plano('Ojo brillo', '#FFE14D'), seg=20), b.ell((s*.24, -.05, 0), (.035, .02, .12), plano('Ojo lapiz', '#210062'), seg=10)) for s in (1, -1)]
def bloque(b, c): m = T('#E8294B'); b.box((0, 0, 0), (1.0, .55, .34), m); [b.tube([(-.36+.24*i, y, .16), (-.36+.24*i, y, .27)], [.085, .085], m, seg=16, round_ends=(False, False)) for i in range(4) for y in (-.13, .13)]
def cargador(b, c): w = T('#FFFFFF'); b.box((-.50, 0, .18), (.42, .30, .46), w); [b.box((-.50+s*.09, 0, .48), (.05, .10, .16), T('#C9CED9')) for s in (1, -1)]; t_ = np.linspace(0, 1, 28); C_ = [(float(np.interp(u, [0, .2, .45, .7, 1], [-.50, -.42, .02, .34, .56])), 0, float(-.06-.52*math.sin(pi*u)**1.2+.42*u)) for u in t_]; b.tube(C_, [.032]*28, w, seg=8, ref=(0, 1, 0)); b.box((.56, 0, .44), (.12, .08, .20), w)
def pantufla(b, c): m = T('#D9577B'); b.ell((0, 0, -.14), (.55, .21, .07), T('#8E3454'), seg=24); b.ell((-.17, 0, .0), (.38, .25, .22), m, seg=24); b.ell((.02, -.02, .04), (.13, .20, .15), T('#8E3454'), seg=16); b.ell((-.46, 0, .12), (.11, .10, .10), T('#FFFFFF'), seg=12)
def planta_falsa(b, c):
    b.tube([(0, 0, -.62), (0, 0, -.18)], [.24, .33], T('#E0602F'), seg=18, round_ends=(False, False))
    for i in range(9): a = i*2.4; b.tube([(0, 0, -.2), (.18*math.cos(a), .18*math.sin(a), .22), (.46*math.cos(a), .46*math.sin(a), .40+.05*(i % 4))], [.03, .10, .02], T('#4FA03A'), seg=8)
    b.box((0, -.32, -.40), (.62, .03, .20), plano('Avatar', '#FFFFFF')); txt(c, '100 % PLÁSTICO', (0, -.35, -.40), .070, '#C8302E')
def fugaz(b, c): m = plano('Fugaz', '#FFFFFF'); t = plano('Cola fugaz', '#FFE680'); b.tube([(-1.9, 0, 0), (-.8, 0, 0), (0, 0, 0)], [.004, .05, .10], t, seg=10, ref=(0, 0, 1)); b.ell((0, -.02, 0), (.15, .12, .15), m, seg=16); [b.tube([(.26*math.cos(a), -.03, .26*math.sin(a)), (0, -.03, 0), (-.26*math.cos(a), -.03, -.26*math.sin(a))], [.004, .035, .004], m, seg=6, ref=(0, 1, 0)) for a in (0, pi/4, pi/2, 3*pi/4)]
def cobija(b, c): m = T('#2F6FE0'); b.ell((0, 0, -.1), (.62, .78, .36), m, seg=36); b.ell((0, .34, .12), (.34, .32, .32), m, seg=26); [b.ell((s*.17, .10, -.42), (.10, .16, .07), T('#F6F0FB'), seg=12) for s in ()]
OBJS.update({k: v for k, v in list(globals().items()) if k not in _nuevos and callable(v) and not k.startswith('_') and k not in _sets and not isinstance(v, type)})

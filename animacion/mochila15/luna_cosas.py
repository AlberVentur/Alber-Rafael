# Decorado, personajes y objetos de "¿Y si detuvieras el tiempo y tu crush siguiera moviendose?" (se ejecuta dentro de cosas.py)
def _aula(col, LA):
    F = LA.F; LA.cuarto(col, 9.6, 4.8, 3.3, F('#FFE9B8', LA.papel('#FFE2A4', 1.4)), F('#D9A56C', LA.lama('#B98350', 4)), '#5FA8A0', luces=(-3.3,)); b = MB(); LA.ventana(b, -3.35, 4.8, 1.85, 1.9, 1.6, '#F2B632')
    b.box((.25, 4.74, 1.80), (3.9, .10, 1.75), F('#A8703E')); b.box((.25, 4.68, 1.80), (3.7, .06, 1.55), F('#2F6B5C')); b.box((.25, 4.60, .93), (3.7, .18, .06), F('#A8703E')); [b.box((-.9+.4*k, 4.58, .98), (.16, .05, .05), F(c)) for k, c in enumerate(('#FFFFFF', '#FFD23C', '#FF9DBB'))]
    for s, x, z, t in (('2 + 2 = 4', -.75, 2.25, .30), ('x² + 5x = 24', .05, 1.72, .32), ('π = 3.1416', 1.15, 2.28, .24), ('EXAMEN: VIERNES', .25, 1.26, .17)): LA.texto(col, s, (x, 4.63, z), t, '#F4FBF4', ex=.003)
    b.ell((1.65, 4.63, 1.66), (.26, .01, .26), F('#F4FBF4'), seg=30); b.ell((1.65, 4.62, 1.66), (.235, .01, .235), F('#2F6B5C'), seg=30)
    b.box((3.55, 4.45, .95), (1.5, .55, 1.9), F('#A8703E')); [b.box((3.55, 4.16, .38+.60*k), (1.36, .05, .48), F('#6B4630')) for k in range(3)]
    for k in range(3):
        for i, c in enumerate(('#E8475E', '#2F6FE0', '#FFD23C', '#5FA84A', '#8E63C0', '#F08A3C', '#4FB7C9')): b.box((3.02+.155*i, 4.10, .36+.60*k-.02*(i % 3)), (.12, .10, .40-.04*(i % 3)), F(c))
    b.tube([(3.55, 4.4, 1.9), (3.55, 4.4, 2.05)], [.16, .04], F('#FFD23C'), seg=16); b.ell((3.55, 4.4, 2.36), (.30, .30, .30), F('#4FA7E8'), seg=30, rings=18); [b.ell((3.55+x, 4.12, 2.36+z), (r, .05, r*.8), F('#6CC05A'), seg=12) for x, z, r in ((-.10, .08, .11), (.10, -.08, .09), (.04, .17, .06))]
    b.box((-1.75, 3.6, .42), (1.7, .75, .84), F('#B87F4C')); b.box((-1.75, 3.6, .87), (1.85, .85, .07), F('#D98F4E')); [b.box((-2.2, 3.55, .94+.07*k), (.42, .32, .06), F(c)) for k, c in enumerate(('#E8475E', '#2F6FE0', '#FFD23C'))]; b.ell((-1.35, 3.5, 1.0), (.10, .10, .10), F('#E8303E'), seg=16)
    LA.planta(b, -4.3, 4.2, 1.2); [LA.lampara(b, x, 2.4, 2.55) for x in (-2.2, 2.2)]; b.obj('Aula', col, False)
CUARTOS['aula'] = _aula
PERS['h'] = (_verde, 1.); PERS['L'] = ({k: v for k, v in dict(_heroe, H=.50, shirt='#FFFFFF', chaqueta='#F0328A', pants='#35408F', shoe='#FF7DB8', hair=['coleta', 'coleta'], hc='#5A3020', liga='#FF3D9A', aros=1, pestanas=1, rubor=1, face='comic', mira=-.08).items() if k != 'rayo'}, 1.)
PERS['P'] = (dict(H=.62, shirt='#8A6A4A', pants='#4A4460', long=1, hair=['corto', 'rizos'], hc='#B9B0C4', sleeve='long', gafas=1, collar='#FFFFFF', zip=1), 1.)
# ------------------------------------------------------------ objetos
def _cronom(b, c1, c2):   # cronometro dorado con el simbolo de pausa
    oro, osc = T('#F5B52A'), T('#C98514'); b.ell((0, 0, 0), (.50, .13, .50), osc, seg=48, rings=18); b.tube([(.455*math.cos(a), -.07, .455*math.sin(a)) for a in np.linspace(0, 2*pi, 49)], [.062]*49, oro, seg=14, ref=(0, 1, 0)); b.ell((0, -.10, 0), (.415, .05, .415), PL(c1), seg=48, rings=12); b.ell((0, -.118, 0), (.345, .045, .345), PL(c2), seg=48, rings=12)
    for i in range(12): a = i*pi/6; b.box((.365*math.sin(a), -.150, .365*math.cos(a)), (.018, .012, .055 if i % 3 else .085), PL('#FFFFFF'), Matrix.Rotation(a, 3, 'Y'))
    [b.box((x, -.172, 0), (.105, .03, .36), PL('#FFFFFF')) for x in (-.095, .095)]; b.tube([(0, 0, .50), (0, 0, .62)], [.075, .075], osc, seg=16); b.tube([(0, 0, .61), (0, 0, .74)], [.125, .125], oro, seg=20); q = Vector((math.sin(.75), 0, math.cos(.75))); b.tube([q*.50, q*.63], [.045, .045], osc, seg=12); b.tube([q*.62, q*.72], [.075, .075], oro, seg=14)
def crono_azul(b, c): _cronom(b, '#0E93B8', '#22CFE6')
def crono_rosa(b, c): _cronom(b, '#C21573', '#FF46A8')
def _avion(b, c1, c2):
    P = dict(n=(-.62, 0, .02), a=(.45, -.34, .20), b=(.45, .30, .22), k=(.42, 0, .10), q=(.40, -.02, -.20)); b.poly([P['n'], P['a'], P['k']], PL(c1)); b.poly([P['n'], P['k'], P['b']], PL(c1)); b.poly([P['n'], P['k'], P['q']], PL(c2)); b.poly([P['n'], (.42, -.05, .08), (.44, -.12, .13)], PL(c2)); [b.tube([p, q], [.012, .012], PL('#1C0850'), seg=6) for p, q in ((P['n'], P['a']), (P['n'], P['b']), (P['n'], P['q']), (P['n'], P['k']), (P['a'], P['k']), (P['k'], P['b']), (P['k'], P['q']))]
def avion(b, c): _avion(b, '#FFFFFF', '#D5CDEA')
def avion_azul(b, c): _avion(b, '#EAF9FF', '#8CC8F2')
def _hoja(b, papel, raya):
    G = [[((i/8-.5)*.72, .10*math.sin(i/8*pi*1.3+.4), (j/2-.5)*.98+.03*math.sin(i)) for i in range(9)] for j in range(3)]
    for j in range(2):
        for i in range(8): b.poly([G[j][i], G[j][i+1], G[j+1][i+1], G[j+1][i]], PL(papel))
    for k in range(6): b.tube([((i/8-.5)*.56, .10*math.sin((.11+.78*i/8)*pi*1.3+.4)-.012, .34-.13*k) for i in range(9 if k % 3 else 6)], [.0085]*(9 if k % 3 else 6), PL(raya), seg=5)
def hoja(b, c): _hoja(b, '#FFFFFF', '#8E9BD0')
def hoja_azul(b, c): _hoja(b, '#EAF8FF', '#5FA6E4')
def _lapi(b, c1, c2, c3): b.tube([(-.40, 0, 0), (.30, 0, 0)], [.055, .055], PL(c1), seg=8, round_ends=(False, False)); b.tube([(.30, 0, 0), (.44, 0, 0)], [.055, .008], PL(c2), seg=8, round_ends=(False, False)); b.tube([(-.50, 0, 0), (-.40, 0, 0)], [.055, .057], PL(c3), seg=8)
def lapi(b, c): _lapi(b, '#FFC52E', '#FFE6C2', '#FF7D9C')
def lapi_azul(b, c): _lapi(b, '#A9DBFA', '#EAF8FF', '#6FB4EC')
def gotas(b, c):   # salpicaduras del estornudo, paradas en el aire
    r = random.Random(3)
    for i in range(24): a = r.uniform(-.38, .38); d = r.uniform(.15, 1.); q = Vector((math.cos(a), 0, math.sin(a))); l = r.uniform(.03, .10); b.tube([q*d, q*(d+l*.5), q*(d+l)], [.006, .017, .024], PL('#DDF5FF' if i % 3 else '#FFFFFF'), seg=10)
def tiza_azul(b, c): b.tube([(-.3, 0, 0), (.3, 0, 0)], [.075, .075], PL('#E6F7FF'), seg=14)
def pupitre(b, c):
    b.box((0, 0, 0), (1.5, .62, .075), T('#F0A350')); b.box((0, -.02, -.055), (1.42, .56, .05), T('#C9793A')); b.box((0, -.24, -.24), (1.30, .05, .34), T('#5D86C9')); [b.tube([(x, y, -.06), (x*1.04, y, -.66)], [.028, .028], T('#6C7390'), seg=10) for x in (-.64, .64) for y in (-.22, .22)]
def cuaderno(b, c): b.box((0, 0, 0), (.5, .34, .035), T('#FFFFFF')); b.box((0, 0, -.02), (.53, .37, .02), T('#E8475E'))
exec(open(next(q+'/luna_mundo.py' for q in __import__('sys').path if os.path.exists(q+'/luna_mundo.py'))).read())

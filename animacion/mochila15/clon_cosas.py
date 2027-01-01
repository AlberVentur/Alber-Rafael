# Personajes y objetos de "¿Y si crearas un CLON para ir a la escuela... pero tu CRUSH se enamorara de el?" (se ejecuta dentro de cosas.py, al final de luna_mundo.py)
AZC = '#2C9DFF'   # el unico defecto de la maquina: una prenda sale azul
PERS['q'] = (dict(PERS['h'][0], gorra=AZC, gorra_s='#0E3E9E'), 1.); PERS['M'] = (dict(PERS['L'][0], liga=AZC), 1.)
PERS['e'] = (dict(_so, H=.48, shirt='#F08A3C', pants='#35408F', shoe='#FFFFFF', hair=['corto', 'rizos'], hc='#2A1A14', gafas=1, zip=1, face='comic'), 1.)
PERS['m'] = ({k: v for k, v in dict(PERS['L'][0], H=.60, shirt='#F0608A', sleeve='long', pants='#3D5C96', shoe='#8A4A2A', hair=['largo', 'mono'], hc='#8A4522', aros=1, mira=.06).items() if k not in ('chaqueta', 'liga')}, 1.); PERS['mb'] = (dict(PERS['m'][0], shirt=AZC), 1.)
_LI = lambda b, P, r, m: b.tube(P, [r]*len(P), m, seg=10, round_ends=(True, True))
def _maquina(luz, tapa_=1):
    def f(b, c):
        g, o, d = T('#8E63C0'), T('#F5B52A'), T('#4A3A7A'); b.box((0, 0, -.98), (1.5, 1.1, .20), d); b.box((0, 0, -.82), (1.36, 1.0, .14), g); b.box((0, 0, .86), (1.40, 1.04, .26), g); b.box((0, 0, 1.02), (1.1, .8, .10), d)
        [b.box((s*.60, .38, .02), (.14, .20, 1.56), g) for s in (1, -1)]; b.box((0, .46, .02), (1.16, .08, 1.56), PL(luz)); [b.tube([(-.52, .40, z), (.52, .40, z)], [.022, .022], PL('#FFFFFF'), seg=8) for z in (-.5, -.15, .2, .55)]
        [b.tube([(s*.60, -.40, -.74), (s*.60, -.40, .74)], [.05, .05], o, seg=12) for s in (1, -1)]; b.box((0, -.53, .87), (1.22, .03, .20), PL('#2A1F55')); txt(c, 'CLONADORA 3000', (0, -.555, .87), .145, '#FFE27A')
        b.tube([(-.38, 0, 1.05), (-.38, 0, 1.28)], [.03, .03], d, seg=8); b.ell((-.38, 0, 1.33), (.09, .09, .09), PL('#FF4F6E')); b.tube([(.38, 0, 1.05), (.38, 0, 1.22)], [.03, .03], d, seg=8); b.ell((.38, 0, 1.27), (.09, .09, .09), PL('#4BE08A'))
        b.box((.92, -.25, -.28), (.34, .40, 1.2), d); b.box((.92, -.46, .05), (.28, .03, .30), PL('#9CF0FF')); b.ell((.92, -.48, -.28), (.10, .05, .10), PL('#FF3B54'), seg=20); [b.ell((.82+.10*i, -.47, -.52), (.035, .03, .035), PL(k), seg=12) for i, k in enumerate(('#FFD23C', '#4BE08A', '#FF9DBB'))]
    return f
clonadora = _maquina('#5B46B0'); clonadora_on = _maquina('#8FF3FF')
def caja_cl(b, c): m = T('#D9A566'); b.box((0, 0, 0), (1.3, .9, 1.0), m); b.box((0, 0, .505), (.22, .92, .02), T('#F0D9A8')); b.box((0, -.455, .28), (.22, .02, .46), T('#F0D9A8')); b.box((0, -.46, -.12), (1.1, .02, .46), PL('#FFFDF2')); txt(c, 'CLONADORA 3000', (0, -.48, -.02), .125, '#7A3FC8'); txt(c, 'frágil (creo)', (0, -.48, -.22), .10, '#C8302E')
def _tel(b, pant='#F2F0FF'): b.box((0, 0, 0), (1.16, .08, 1.74), T('#33304A')); b.box((0, -.045, 0), (1.04, .01, 1.58), PL(pant))
def anuncio(b, c):
    _tel(b, '#FFE27A'); b.box((0, -.052, .58), (1.04, .006, .42), PL('#7A3FC8')); txt(c, 'CLONADORA 3000', (0, -.065, .66), .115, '#FFFFFF'); txt(c, '¡Falta a clases sin faltar!', (0, -.065, .48), .068, '#FFE27A'); _pon(b, _mini, (0, -.10, -.02), .30)
    b.box((0, -.052, -.60), (.84, .006, .24), PL('#FF3B54')); txt(c, 'SOLO $19.99', (0, -.065, -.60), .115, '#FFFFFF')
def _mini(b): g, d = T('#8E63C0'), T('#4A3A7A'); b.box((0, 0, -.9), (1.4, .3, .3), d); b.box((0, 0, .9), (1.4, .3, .3), g); b.box((0, .1, 0), (1.1, .1, 1.6), PL('#8FF3FF')); [b.box((s*.6, 0, 0), (.16, .3, 1.6), g) for s in (1, -1)]; b.ell((0, -.1, .15), (.26, .1, .26), PL('#FFFFFF')); b.ell((0, -.12, .32), (.28, .1, .15), PL('#8FD400')); b.box((0, -.1, -.35), (.36, .1, .6), PL('#33304A'))
def _hojam(*L, tit=None, pie=None):
    def f(b, c):
        b.box((0, 0, 0), (1.5, .04, 1.15), PL('#FFFDF2')); b.box((0, -.025, .47), (1.5, .01, .20), PL('#7A3FC8')); tit and txt(c, tit, (0, -.04, .47), .115, '#FFFFFF')
        n = len(L); [txt(c, s, (0, -.035, .20-.19*i-(0 if n > 2 else .08)), t, k) for i, (s, t, k) in enumerate(L)]; pie and txt(c, pie, (0, -.035, -.50), .035, '#8A84A8')
    return f
_N = '#33205A'; _R = '#D8203E'
manual = _hojam(('MANUAL DE', .15, _N), ('INSTRUCCIONES', .15, _N), ('(nadie lo lee)', .09, '#8A84A8'), tit='CLONADORA 3000')
regla1 = _hojam(('Tu clon dura', .14, _N), ('7 DÍAS', .26, _R), tit='REGLA 1')
regla2 = _hojam(('Hace todo lo que', .13, _N), ('tú NO te atreves', .15, _R), ('a hacer.', .13, _N), tit='REGLA 2')
regla3 = _hojam((' ', .05, _N), (' ', .05, _N), tit='REGLA 3', pie='(letra pequeña) al séptimo día solo puede quedar uno de los dos')
regla3g = _hojam(('Al séptimo día', .14, _N), ('SOLO PUEDE', .18, _R), ('QUEDAR UNO', .18, _R), tit='REGLA 3')
regla3h = _hojam(('Se queda el que', .13, _N), ('MÁS GENTE', .18, _R), ('RECUERDE.', .18, _R), tit='REGLA 3, página 2')
regla3d = _hojam(('Solo puede quedar', .12, _N), ('uno...', .12, _N), ('EN CADA CIUDAD.', .145, _R), tit='REGLA 3, página 3')
def _chat(*ms, nom='Estrella_77'):
    def f(b, c):
        _tel(b); b.box((0, -.052, .67), (1.04, .006, .24), PL('#7A3FC8')); b.ell((-.38, -.058, .67), (.08, .01, .08), PL('#FFD23C'), seg=20); txt(c, nom, (.08, -.065, .67), .095, '#FFFFFF'); z = .50
        for yo, *ls in ms:
            h = .145*len(ls)+.08; w = min(1.0, .066*max(map(len, ls))+.12); x = (.51-w/2)*(1 if yo else -1); b.box((x, -.056, z-h/2), (w, .008, h), PL('#8FD400' if yo else '#FFFFFF')); [txt(c, s, (x, -.066, z-.11-.145*i), .104, '#1C0850') for i, s in enumerate(ls)]; z -= h+.05
    return f
chat1 = _chat((0, '¿Tú no deberías', 'estar en clase?'), (1, '¿Y tú?'))
chat2 = _chat((0, '¿Tú no deberías', 'estar en clase?'), (1, '¿Y tú?'), (0, 'Es complicado.'), (1, 'Lo mío también.'))
chat3 = _chat((1, 'Alguien me está', 'quitando mi vida.'), (0, '¿Quién?'), (1, 'Yo.'))
chat4 = _chat((1, 'Yo.'), (0, 'Ah. A mí me pasa', 'lo mismo.'))
chat5 = _chat((0, 'Deja de mandar', 'a otro a decir', 'lo que sientes.'), (0, 'Dilo tú.'))
chat6 = _chat((0, 'Hoy voy a salir', 'de mi casa.'), (0, 'Deséame suerte.'), (1, '¡Suerte!'))
chat7 = _chat((0, 'Estoy aquí.'), (0, 'Mira hacia', 'atrás.'))
chat_luna = _chat((0, '¿Vienes conmigo', 'al festival?'), (1, 'Claro que sí.'), nom='Luna')
def cel_cara(b, c): _tel(b, '#2A1F55'); b.tube([(.26*math.cos(a), -.06, .22+.30*math.sin(a)) for a in np.linspace(0, 6.4, 30)], [.016]*30, PL('#FF4F6E'), seg=6, ref=(0, 1, 0)); [b.box((0, -.065, .22), (.34, .01, .05), PL('#FF4F6E'), RY_(s*45)) for s in (1, -1)]; txt(c, 'ROSTRO', (0, -.065, -.28), .15, '#FFFFFF'); txt(c, 'NO RECONOCIDO', (0, -.065, -.46), .11, '#FF8FA0')
def _cuenta(a, k='#FF3B54', s2=None):
    def f(b, c): b.box((0, .03, 0), (1.7, .12, .84), T('#4A3A7A')); b.box((0, -.035, 0), (1.54, .03, .68), PL('#160A2E')); txt(c, a, (0, -.06, .05 if s2 else 0), .34 if len(a) < 7 else .27, k); s2 and txt(c, s2, (0, -.06, -.23), .10, '#FFFFFF')
    return f
cta7 = _cuenta('7 DÍAS', '#4BE08A'); cta3 = _cuenta('4 DÍAS', '#FFD23C'); cta2 = _cuenta('2 DÍAS', '#FF8A3C'); cta1 = _cuenta('1 DÍA'); ctah = _cuenta('1:00:00'); ctam = _cuenta('05:00'); ctas = _cuenta('00:10'); cta0 = _cuenta('00:01'); cta_ok = _cuenta('TODO OK', '#4BE08A'); cta100 = _cuenta('100%', '#4BE08A', 'CLON CREADO')
def libreta(b, c): b.box((0, 0, 0), (1.0, .12, 1.3), T('#2F6FE0')); b.box((.02, -.065, 0), (.94, .01, 1.24), PL('#3F86F5')); b.box((0, -.075, .18), (.72, .01, .42), PL('#FFFDF2')); txt(c, 'NO ABRIR', (0, -.09, .25), .12, _R); txt(c, '(en serio)', (0, -.09, .08), .085, _N); [b.tube([(-.50, -.08, z), (-.56, 0, z), (-.50, .08, z)], [.018]*3, T('#C9CED9'), seg=8) for z in np.linspace(-.55, .55, 9)]
def poema(b, c): b.box((0, 0, 0), (1.5, .04, 1.2), PL('#FFFDF2')); [b.box((0, -.022, .40-.17*i), (1.5, .004, .008), PL('#A9C4F5')) for i in range(6)]; [txt(c, s, (0, -.04, z), .112, '#1C3FC8') for s, z in (('Cuando te ríes,', .34), ('se me olvida', .13), ('que es lunes.', -.08))]; _pon(b, lambda q: corazon_(q), (0, -.05, -.38), .13)
def examen4(b, c): b.box((0, 0, 0), (1.0, .03, 1.3), PL('#FFFFFF')); [b.box((-.08, -.02, .30-.15*i), (.66 if i % 3 else .5, .01, .035), PL('#9AA6DC')) for i in range(6)]; txt(c, 'EXAMEN', (-.12, -.03, .50), .14, '#3A2C8C'); txt(c, '4', (.27, -.04, -.40), .36, '#E8303E')
def cebolla(b, c): m = T('#D98BC0'); b.ell((0, 0, 0), (.42, .40, .38), m, seg=24, rings=16); b.tube([(0, 0, .30), (0, 0, .50), (.05, 0, .66)], [.16, .06, .03], T('#B9D98A'), seg=12); [b.tube([(x, -.36, -.18), (x*1.2, -.41, .0), (x*.7, -.34, .22)], [.012]*3, PL('#A85A92'), seg=6) for x in (-.18, 0, .18)]
def boton_cl(b, c): b.ell((0, 0, 0), (.62, .16, .62), T('#4A3A7A'), seg=40); b.ell((0, -.10, 0), (.50, .14, .50), T('#FF3B54'), seg=40); txt(c, 'CLONAR', (0, -.27, 0), .20, '#FFFFFF')
def timbre_ok(b, c): b.ell((0, 0, 0), (.62, .14, .62), T('#2FAE5E'), seg=40); b.tube([(-.28, -.16, .0), (-.08, -.16, -.22), (.32, -.16, .26)], [.07]*3, PL('#FFFFFF'), seg=10)
def _rost(b, x, y, z, s, go='#8FD400', luna=0, liga='#FF3D9A'):   # cabecita para fotos, con el color de gorra o de liga que toque
    n = len(b.v); k = len(b.f) if hasattr(b, 'f') else 0; _cara(b, x, y, z, s, luna=luna); e = lambda p, r, c, g=18: b.ell((x+p[0]*s, y-p[1]*.03, z+p[2]*s), (r[0]*s, .012, r[1]*s), PL(c), seg=g)
    if luna: e((.55, 3.6, 1.05), (.33, .23), liga)
    else: e((.15, 2.6, .62), (.95, .50), go, 24); b.box((x+1.25*s, y-.08, z+.42*s), (.82*s, .01, .20*s), PL(go)); e((.45, 4.4, .75), (.17, .17), '#FFC91F', 4)
def postal(b, c):
    b.box((0, 0, 0), (1.9, .04, 1.3), PL('#FFFFFF')); b.box((0, -.025, .10), (1.76, .01, .96), PL('#8FDCFF')); b.box((0, -.032, -.10), (1.76, .008, .26), PL('#2F9BE0')); b.box((0, -.036, -.28), (1.76, .008, .20), PL('#FFE2A0')); b.ell((.62, -.034, .40), (.14, .01, .14), PL('#FFD23C'), seg=24)
    _rost(b, -.34, -.06, .02, .22, go=AZC); _rost(b, .26, -.06, .0, .21, luna=1, liga=AZC); txt(c, 'Saludos desde Puerto Lejos', (0, -.05, -.50), .105, '#1C3FC8')
def foto_dos(b, c): b.box((0, 0, 0), (1.55, .04, 1.45), PL('#FFFFFF')); b.box((0, -.025, .10), (1.37, .01, 1.05), PL('#FFE2A4')); _rost(b, -.33, -.05, .06, .25); _rost(b, .28, -.05, .04, .24, luna=1); txt(c, 'tú y yo (los de verdad)', (0, -.04, -.57), .10, '#5A4060')
def liga_az(b, c): b.tube([(.36*math.cos(a), 0, .30*math.sin(a)) for a in np.linspace(0, 6.4, 34)], [.13]*34, T(AZC), seg=14, ref=(0, 1, 0))
def liga_ro(b, c): b.tube([(.36*math.cos(a), 0, .30*math.sin(a)) for a in np.linspace(0, 6.4, 34)], [.13]*34, T('#FF3D9A'), seg=14, ref=(0, 1, 0))
def _gorr(k): return lambda b, c: (b.ell((0, 0, 0), (.50, .46, .36), T(k), seg=30, rings=16), b.ell((.52, -.05, -.16), (.40, .34, .05), T(k), seg=26), b.poly([(-.05+(.17 if i % 2 == 0 else .07)*math.sin(i*pi/4), -.475, .04+(.17 if i % 2 == 0 else .07)*math.cos(i*pi/4)) for i in range(8)], PL('#FFC91F')))
gorra_v = _gorr('#8FD400'); gorra_a = _gorr(AZC)
def signo(b, c): txt(c, '?', (0, 0, 0), 1.1, '#FFD23C')
def chispas(b, c):
    r = random.Random(8)
    for i in range(16): a = r.uniform(0, 6.28); d = r.uniform(.45, .8); x, z = d*math.cos(a), d*math.sin(a); b.poly([(x+(.10 if k % 2 == 0 else .035)*math.sin(k*pi/4), 0, z+(.10 if k % 2 == 0 else .035)*math.cos(k*pi/4)) for k in range(8)], PL('#FFF2A0' if i % 2 else '#8FF3FF'))
examen5 = lambda b, c: (b.box((0, 0, 0), (1.0, .03, 1.3), PL('#FFFFFF')), [b.box((-.08, -.02, .30-.15*i), (.66 if i % 3 else .5, .01, .035), PL('#9AA6DC')) for i in range(6)], txt(c, 'EXAMEN', (-.12, -.03, .50), .14, '#3A2C8C'), txt(c, '5', (.27, -.04, -.40), .36, '#E8303E'))
reloj_730 = lambda b, c: _reloj(b, c, 7, 30)
reloj_52b = lambda b, c: _reloj(b, c, 7, 52)
ctad = _cuenta('10:00'); ctat = _cuenta('03:00')
chat_ma = _chat((0, '¿Qué haces?'), (1, 'Escondido en un', 'casillero. ¿Y tú?'), (0, 'Debajo de mi cama.'))
chat8 = _chat((0, '¿A ti también te', 'olvidan?'), (1, 'Mi mamá puso', 'un solo plato.'), (0, 'La mía también.'))
def se_busca(b, c): b.box((0, 0, 0), (1.2, .04, 1.55), PL('#FFF3D0')); txt(c, 'SE BUSCA', (0, -.04, .60), .19, _R); b.box((0, -.025, .08), (.86, .01, .76), PL('#9CD3FA')); _rost(b, -.04, -.05, -.02, .28); txt(c, 'A MÍ', (0, -.04, -.44), .19, _N); txt(c, 'Recompensa: un abrazo', (0, -.04, -.65), .075, _N)
def cel_vistas(b, c): _tel(b, '#2A1F55'); _rost(b, -.05, -.06, .28, .26); txt(c, 'RECUÉRDENME', (0, -.065, -.22), .115, '#FFE27A'); txt(c, '3 vistas', (0, -.065, -.44), .16, '#FFFFFF'); txt(c, '(2 son mías)', (0, -.065, -.63), .09, '#B9B0E0')
def cepillo_d(b, c): _pon(b, lambda q: OB_().cepillo(q, c), (0, 0, 0), 1.)
def dibujo_ma(b, c): b.box((0, 0, 0), (1.5, .04, 1.2), PL('#FFFFFF')); _rost(b, -.32, -.05, .05, .24); _rost(b, .36, -.05, .05, .24, go=AZC); txt(c, 'TÚ', (-.32, -.05, -.42), .15, '#4E9A00'); txt(c, 'TÚ (MEJOR)', (.36, -.05, -.42), .115, '#1C6FC8')
def trofeo(b, c): o, d = T('#F5B52A'), T('#8A4A2A'); b.box((0, 0, -.52), (.62, .46, .22), d); b.tube([(0, 0, -.42), (0, 0, -.30), (0, 0, -.12)], [.24, .08, .10], o, seg=24); b.tube([(0, 0, -.14), (0, 0, .05), (0, 0, .30), (0, 0, .52)], [.14, .32, .40, .44], o, seg=30, round_ends=(True, False)); [b.tube([(s*.38, 0, .42), (s*.64, 0, .36), (s*.60, 0, .08), (s*.32, 0, .02)], [.045]*4, o, seg=10, ref=(0, 1, 0)) for s in (1, -1)]; b.poly([((.17 if i % 2 == 0 else .07)*math.sin(i*pi/5), -.45, .26+(.17 if i % 2 == 0 else .07)*math.cos(i*pi/5)) for i in range(10)], PL('#FFFFFF'))
def sandias(b, c):
    b.box((0, 0, -.35), (1.7, .7, .10), T('#C98B52')); [b.box((s*.7, 0, -.62), (.10, .5, .50), T('#A8703E')) for s in (1, -1)]
    for x, z in ((-.55, -.06), (0, -.06), (.55, -.06), (-.28, .36), (.28, .36)): b.ell((x, 0, z), (.30, .28, .27), T('#3E9A4A'), seg=22, rings=14); [b.tube([(x+q, -.20, z+.17), (x+q*1.35, -.285, z), (x+q, -.20, z-.17)], [.018]*3, PL('#1F6B34'), seg=6) for q in (-.14, 0, .14)]
    b.ell((0, -.40, -.08), (.30, .04, .26), T('#3E9A4A'), seg=26); b.ell((0, -.44, -.08), (.25, .02, .21), PL('#FF5468'), seg=26); [b.ell((x, -.465, z), (.018, .01, .03), PL('#160A12'), seg=8) for x, z in ((-.1, -.02), (.08, .0), (0, -.14), (.13, -.13), (-.14, -.16))]
def desp(b, c):   # despertador a las 6:30
    b.ell((0, 0, 0), (.42, .16, .42), T('#E8475E'), seg=40, rings=14); b.ell((0, -.09, 0), (.33, .1, .33), T('#FFFFFF'), seg=40, rings=14); txt(c, '6:30', (0, -.2, -.02), .22, '#33205A')
    for q in (1, -1): b.ell((q*.27, 0, .42), (.16, .1, .12), T('#FFC928'), rot=RY_(q*35)); b.tube([(q*.22, 0, -.35), (q*.32, 0, -.52)], [.05, .04], T('#33405E'))
def estre(b, c): b.poly([((.5 if i % 2 == 0 else .21)*math.sin(i*pi/5), -.05, (.5 if i % 2 == 0 else .21)*math.cos(i*pi/5)) for i in range(10)], PL('#FFD23C')); b.poly([((.5 if i % 2 == 0 else .21)*math.sin(i*pi/5), .05, (.5 if i % 2 == 0 else .21)*math.cos(i*pi/5)) for i in range(10)], PL('#F5A52A'))
def examen_b(b, c): b.box((0, 0, 0), (1.0, .03, 1.3), PL('#FFFFFF')); txt(c, 'EXAMEN', (0, -.03, .46), .17, '#C8302E'); txt(c, '¡HOY!', (0, -.03, .24), .17, '#C8302E'); [b.box((-.08, -.02, .02-.14*i), (.66 if i % 3 else .5, .01, .035), PL('#9AA6DC')) for i in range(4)]
def jugo(b, c): [b.ell((q*math.cos(a), -.1-.05*(i % 3), q*math.sin(a)), (.045+.02*(i % 3), .04, .07+.02*(i % 2)), T('#F5506A' if i % 4 else '#4FAE4A'), seg=14, rot=RY_(90-math.degrees(a))) for i in range(18) for a, q in [(i*pi/9, .45+.30*((i*7 % 5)/4))]]
def plato_l(b, c): b.ell((0, 0, 0), (.62, .05, .62), T('#FFFFFF'), seg=44); b.ell((0, -.045, 0), (.42, .02, .42), T('#DCE8F6'), seg=40); [b.poly([(x+.13*q*math.sin(k*pi/4), -.12, z+.13*q*math.cos(k*pi/4)) for k in range(8) for q in [1 if k % 2 == 0 else .3]], PL('#8FD8FF')) for x, z in ((.38, .42), (-.40, .30))]
def mando(b, c):   # mando de videojuegos
    b.ell((0, 0, 0), (.42, .12, .22), T('#4A3A8C'), seg=30)
    for q in (1, -1): b.ell((q*.32, 0, -.14), (.15, .12, .24), T('#4A3A8C'), rot=RY_(-q*18), seg=24)
    b.box((-.22, -.13, .03), (.15, .03, .045), PL('#FFFFFF')); b.box((-.22, -.13, .03), (.045, .03, .15), PL('#FFFFFF'))
    for x, z, k in ((.22, .10, '#FFC928'), (.22, -.04, '#4FC45A'), (.15, .03, '#3FA0F0'), (.29, .03, '#F0506A')): b.ell((x, -.12, z), (.035, .03, .035), PL(k), seg=14)

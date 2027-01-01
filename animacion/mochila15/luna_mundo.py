# Decorados, objetos y reparto del video completo de Luna (se ejecuta dentro de cosas.py, despues de luna_cosas.py)
NADA_ = lambda: plano('Vacio cielo', '#FF00FF')   # el montaje lo pinta de blanco con resplandor
ROOM_ = dict(aula=4.8, ventanal=4.8, escalera=3.9, rellano=3.0, teatro=4.6, pasillo_b=5.3, pasillo_c=5.3)
RY_ = lambda g: Matrix.Rotation(math.radians(g), 3, 'Y')
def _pon(b, f, p=(0, 0, 0), s=1., rot=None):   # dibuja f dentro de b, movido y a escala
    n = len(b.v); f(b); R = rot or Matrix.Identity(3); b.v[n:] = [tuple(R@Vector(v)*s+Vector(p)) for v in b.v[n:]]
def _ladrillo(t, c):
    s = t.sep(t.n('ShaderNodeNewGeometry').outputs['Position']); z = t.m('MULTIPLY', s[2], 4.6); f = t.m('FLOOR', z); d = t.m('MULTIPLY', t.m('MODULO', f, 2.0), .5); x = t.m('FRACT', t.m('ADD', t.m('MULTIPLY', s[0], 1.9), d))
    return t.mix(t.m('MAXIMUM', t.m('LESS_THAN', x, .05), t.m('LESS_THAN', t.m('FRACT', z), .10)), c, lin('#E9B9A2'))
_ladrillo.__name__ = 'ladrillo'
def _casas(b, F, y, z, x0=-26, n=9, k=1.):
    cs = [('#F0B78F', '#6A7391'), ('#F6D98A', '#D9683C'), ('#B9D9C4', '#6A7391'), ('#F2A9A0', '#D9683C'), ('#CFC0E8', '#6A7391')]
    for i in range(n):
        a, r = cs[i % 5]; x = x0+6.4*i*k; h = (3.6+.9*(i % 3))*k; b.box((x, y, z+h/2), (5.2*k, 3, h), F(a)); b.poly([(x-3*k, y-1.7, z+h), (x+3*k, y-1.7, z+h), (x, y-1.7, z+h+2.1*k)], F(r)); b.poly([(x-3*k, y-1.7, z+h), (x, y-1.7, z+h+2.1*k), (x, y+1.7, z+h+2.1*k), (x-3*k, y+1.7, z+h)], F(r)); [b.box((x+q*k, y-1.53, z+h*.55), (.9*k, .06, 1.1*k), F('#CFEBFF')) for q in (-1.4, 1.4)]; b.box((x, y-1.53, z+.8*k), (.9*k, .06, 1.6*k), F('#C8433C'))
def _torre(col, LA, h, m):
    F = LA.F; b = MB(); x, y = 4.2, 3.9; b.box((x, y, 1.9), (1.7, 1.2, 3.8), F('#D98A6A', _ladrillo)); b.box((x, y, 3.86), (1.95, 1.4, .16), F('#FFF3DF')); [b.box((x+s*.72, y, 4.6), (.22, 1.0, 1.5), F('#FFF3DF')) for s in (1, -1)]; b.poly([(x-1.15, y-.7, 5.35), (x+1.15, y-.7, 5.35), (x, y-.7, 6.3)], F('#4A5E9E')); b.box((x, y, 5.33), (2.2, 1.4, .12), F('#FFF3DF'))
    b.ell((x, y-.61, 2.95), (.66, .05, .66), F('#C98B52'), seg=36); b.ell((x, y-.65, 2.95), (.58, .04, .58), F('#FFFDF4'), seg=36)
    for i in range(12): a = i*pi/6; b.box((x+.48*math.sin(a), y-.70, 2.95+.48*math.cos(a)), (.035, .02, .10 if i % 3 else .15), F('#33205A'), Matrix.Rotation(a, 3, 'Y'))
    for a, l, w in (((h % 12+m/60)*pi/6, .27, .055), (m*pi/30, .42, .038)): b.tube([(x, y-.73, 2.95), (x+l*math.sin(a), y-.73, 2.95+l*math.cos(a))], [w*.6, w*.45], F('#33205A'), seg=8)
    b.ell((x, y-.74, 2.95), (.05, .03, .05), F('#E8303E'), seg=12); b.obj('Torre', col, False)
def _azotea(fase, h, m):
    def f(col, LA):
        F = LA.F; LA.DE.cielo(col); b = MB(); b.box((0, .2, -.05), (13, 9.6, .1), F('#C4B6C6', LA.loseta('#B4A5B9', 1.1)))
        b.box((-2.9, 3.2, 1.4), (7.0, .3, 2.8), F('#C96F58', _ladrillo)); b.box((-2.9, 3.15, 2.86), (7.2, .5, .14), F('#FFF3DF')); b.box((-3.7, 3.03, 1.08), (1.25, .08, 2.16), F('#FFF3DF')); b.box((-3.7, 2.98, 1.04), (1.05, .08, 2.0), F('#2F8F7B')); b.box((-3.32, 2.92, 1.0), (.10, .08, .22), F('#F5B52A')); b.box((-3.7, 2.92, 1.62), (.6, .03, .26), F('#CFEBFF'))
        for x, y, w, d in ((3.5, 4.4, 5.8, .24), (6.4, .3, .24, 8.4), (-6.4, .3, .24, 8.4)): b.box((x, y, .32), (w, d, .64), F('#C96F58', _ladrillo)); b.box((x, y, .68), (w+.1, d+.12, .09), F('#FFF3DF'))
        for z in (.42, .56): b.box((-.8, 1.42 if z < .5 else 1.70, z if z < .5 else .82), (1.9, .46 if z < .5 else .07, .07 if z < .5 else .34), F('#B87443'))
        [b.box((-.8+s*.78, 1.45, .2), (.08, .42, .40), F('#5A4A6A')) for s in (1, -1)]; b.box((-5.2, 2.5, .45), (.9, .8, .9), F('#A9B4C8')); b.tube([(-1.2, 3.0, 2.95), (-1.2, 3.0, 3.6)], [.05, .05], F('#8D93A8')); LA.planta(b, 1.0, 3.6, .9); b.obj('Azotea', col, False); _torre(col, LA, h, m); b = MB()
        P = lambda x, y: (x, y, .02+(y-4.5)*.085)
        if fase in 'ad':
            b.poly([P(-70, 4.6), P(70, 4.6), P(70, 60), P(-70, 60)], F('#7DB956')); q = F('#6DAA49'); [b.poly([P(-6+5*i, 10), P(-3.5+5*i, 10), P(-3.5+5*i, 34), P(-6+5*i, 34)], q) for i in range(7)]; w = F('#FFFFFF')
            for x0, y0, x1, y1 in ((-7, 10, 29, 10.4), (-7, 33.6, 29, 34), (-7, 10, -6.6, 34), (28.6, 10, 29, 34), (10.8, 10, 11.2, 34)): z = .03; b.poly([(x, y, k+z) for x, y, k in (P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1))], w)
            _casas(b, F, 46, 3.2); r = random.Random(3); [b.ell((r.uniform(-40, 40), 41, 4.6), (2.0, 1.4, 1.9), F('#4FA03A'), seg=14) for _ in range(12)]
        if fase == 'b': v = NADA_(); b.poly([P(-90, 8.), P(90, 8.), P(90, 60), P(-90, 60)], v); b.box((0, 60, 3.6), (240, 1, 8.4), v); b.poly([P(-70, 4.6), P(70, 4.6), P(70, 8.), P(-70, 8.)], F('#7DB956'))
        if fase == 'c': v = NADA_(); b.box((0, 9, 20), (160, 1, 60), v); [b.box((s*18, 0, 20), (1, 40, 60), v) for s in (1, -1)]; b.poly([(-40, 4.6, .01), (40, 4.6, .01), (40, 9, .01), (-40, 9, .01)], v)
        if fase != 'c':
            z0 = {'b': 1.6}.get(fase, 0)
            for x, y in ((3.2, 15), (13.5, 19)): c = P(x, y)[2]+z0; g = F('#FFFFFF' if fase != 'b' else '#8D93C8'); b.tube([(x, y, c), (x, y, c+2.4), (x+5, y, c+2.4), (x+5, y, c)], [.10]*4, g, seg=8); [b.tube([(x+q, y+.8, c), (x+q, y, c+2.4)], [.03, .03], g, seg=6) for q in (1, 2, 3, 4)]
        b.obj('Paisaje', col, False)
    return f
CUARTOS['azotea_a'] = _azotea('a', 9, 20); CUARTOS['azotea_b'] = _azotea('b', 11, 57); CUARTOS['azotea_c'] = _azotea('c', 12, 0); CUARTOS['azotea_d'] = _azotea('d', 12, 1)
def _escalera(col, LA):
    F = LA.F; LA.cuarto(col, 7.8, 4.6, 3.6, F('#BFE3D6', LA.papel('#B2DACB', 1.3)), F('#C9A98C', LA.loseta('#BB987A', 1.3)), '#4C9A86'); b = MB(); LA.ventana(b, -2.2, 4.6, 2.35, 1.5, 1.4)
    for i in range(9): b.box((-2.3+.5*i, 3.4, .10+.10*i), (.52, 1.5, .20+.20*i), F('#E9D9C6')); b.box((-2.3+.5*i, 3.38, .20+.20*i), (.56, 1.54, .05), F('#C7845A'))
    b.box((3.1, 3.4, .95), (1.9, 1.5, 1.9), F('#E9D9C6')); b.box((3.1, 3.38, 1.91), (1.9, 1.54, .05), F('#C7845A')); b.tube([(-2.4, 2.70, .95), (1.9, 2.70, 2.72), (3.8, 2.70, 2.72)], [.05]*3, F('#4C6FB8'), seg=10)
    for i in range(6): b.tube([(-2.3+.8*i, 2.70, .1+.32*i), (-2.3+.8*i, 2.70, .98+.33*i)], [.03, .03], F('#4C6FB8'), seg=8)
    b.box((1.2, 4.55, 2.95), (1.7, .05, .42), F('#2F6FE0')); LA.texto(col, 'AZOTEA', (1.2, 4.50, 2.95), .27, '#FFFFFF'); LA.planta(b, -3.4, 1.4, 1.); b.obj('Escalera', col, False)
def _rellano(col, LA):
    F = LA.F; LA.cuarto(col, 6.4, 2.4, 3.0, F('#BFE3D6', LA.papel('#B2DACB', 1.3)), F('#C9A98C', LA.loseta('#BB987A', 1.3)), '#4C9A86'); b = MB(); b.box((0, 2.36, 1.12), (1.5, .08, 2.24), F('#FFF3DF')); b.box((0, 2.30, 1.08), (1.28, .08, 2.10), F('#2F8F7B')); b.box((0, 2.24, 1.60), (.8, .03, .34), F('#CFEBFF')); b.box((.48, 2.22, 1.0), (.14, .06, .30), F('#F5B52A')); b.ell((.48, 2.17, .96), (.028, .02, .045), F('#33205A'), seg=10)
    b.box((0, 2.33, 2.55), (1.5, .05, .36), F('#2F6FE0')); LA.texto(col, 'AZOTEA', (0, 2.28, 2.55), .24, '#FFFFFF'); b.box((1.55, 2.33, 1.5), (.6, .04, .75), F('#FFD23C')); LA.texto(col, 'NO\nPASAR', (1.55, 2.29, 1.52), .16, '#C8302E'); LA.lampara(b, -1.9, 1.2, 2.2); b.obj('Rellano', col, False)
def _teatro(col, LA):
    F = LA.F; LA.cuarto(col, 9.2, 4.4, 4.2, F('#5B1C4A'), F('#C98A50', LA.lama('#B0703A', 3)), '#8A3A2E'); b = MB()
    for i in range(38): x = -4.5+.245*i; b.tube([(x, 4.05+.07*(i % 2), 0), (x, 4.05+.07*(i % 2), 4.1)], [.15, .15], F('#C8283C' if i % 2 else '#B01E34'), seg=10)
    for s in (1, -1):
        for i in range(5): b.tube([(s*(4.4-.22*i), 2.2, 4.1), (s*(4.4-.16*i), 2.2, 1.9), (s*(4.5-.05*i), 2.2, 0)], [.17, .14, .16], F('#E0374C' if i % 2 else '#C8283C'), seg=10)
    for i in range(12): x = -4.1+.75*i; b.ell((x, 2.1, 4.02), (.46, .14, .50), F('#E0374C' if i % 2 else '#C8283C'), seg=16)
    b.box((0, 3.80, 2.95), (5.4, .06, .74), F('#FFD23C')); b.box((0, 3.76, 2.95), (5.2, .04, .60), F('#3A2C8C')); LA.texto(col, 'FESTIVAL DE TALENTOS', (0, 3.72, 2.95), .34, '#FFFFFF')
    for x, z, k in ((-3.1, 2.2, '#FFD23C'), (3.1, 2.3, '#FF9DBB'), (-2.2, 1.6, '#8FE3FF'), (2.3, 1.5, '#FFD23C')): b.poly([(x+(.24 if i % 2 == 0 else .10)*math.sin(i*pi/5), 3.85, z+(.24 if i % 2 == 0 else .10)*math.cos(i*pi/5)) for i in range(10)], plano('Estrella '+k, k))
    b.ell((0, .6, .008), (2.0, 1.3, .008), plano('Foco suelo', '#FFE7A8'), seg=44); b.obj('Teatro', col, False)
def _ventanal(col, LA):   # la ventana de la clase: casas y, de golpe, una linea blanca recta
    F = LA.F; LA.cuarto(col, 9.6, 4.8, 3.3, F('#FFE9B8', LA.papel('#FFE2A4', 1.4)), F('#D9A56C', LA.lama('#B98350', 4)), '#5FA8A0'); b = MB(); W_, H_ = 6.2, 2.0; b.box((0, 4.76, 1.85), (W_+.3, .12, H_+.3), F('#FFFFFF')); b.box((0, 4.68, 1.85), (W_, .02, H_), plano('Cielo vent', '#9CD3FA')); b.box((0, 4.665, 1.02), (W_, .01, .36), F('#7DB956')); b.ell((-1.9, 4.66, 2.55), (.45, .01, .13), F('#FFFFFF'), seg=20)
    for i, (a, r) in enumerate((('#F0B78F', '#6A7391'), ('#F6D98A', '#D9683C'), ('#B9D9C4', '#6A7391'), ('#F2A9A0', '#D9683C'))): x = -2.7+.86*i; b.box((x, 4.65, 1.50), (.70, .01, .70), F(a)); b.poly([(x-.42, 4.64, 1.85), (x+.42, 4.64, 1.85), (x, 4.64, 2.22)], F(r)); b.box((x, 4.64, 1.30), (.16, .01, .30), F('#C8433C')); [b.box((x+q, 4.64, 1.62), (.15, .01, .18), F('#CFEBFF')) for q in (-.2, .2)]
    b.box((1.68, 4.63, 1.85), (2.84, .02, H_), NADA_()); [b.box((x, 4.60, 1.85), (.07, .04, H_), F('#FFFFFF')) for x in (-1.03, 1.03)]; b.box((0, 4.60, 1.85), (W_, .04, .06), F('#FFFFFF')); b.box((0, 4.5, .78), (W_+.5, .34, .08), F('#FFFFFF')); LA.planta(b, -3.9, 4.2, 1.1); b.obj('Ventanal', col, False)
def _pasillo(x0):
    def f(col, LA): LA.s_pasillo(col); b = MB(); v = NADA_(); b.box((x0+5, 0, 2.6), (10, 16, 6), v); b.obj('Blanco', col, False)
    return f
CUARTOS.update(escalera=_escalera, rellano=_rellano, teatro=_teatro, ventanal=_ventanal, pasillo_b=_pasillo(3.0), pasillo_c=_pasillo(1.7))
# ------------------------------------------------------------ reparto
_so = {k: v for k, v in _heroe.items() if k not in ('rayo', 'chaqueta')}
PERS['P'] = (dict(PERS['P'][0], face='comic', pestanas=0), 1.); PERS['x'] = (dict(_so, H=.50, shirt='#F7C93A', pants='#3A4270', shoe='#FFFFFF', hair=['corto', 'copete'], hc='#C8641E', zip=1, face='comic'), 1.)
PERS['t'] = ({k: v for k, v in dict(_so, H=.34, shirt='#FFFFFF', chaqueta='#3D2C8C', pants='#2A2250', shoe='#33205A', hair=['corto', 'rizos'], hc='#5A3020', rubor=1, face='comic').items()}, 1.)
PERS['s'] = ({k: v for k, v in dict(PERS['m'][0], shirt='#F2A03C', hc='#7A2E1E', hair=['largo', 'mono'], face='comic', pestanas=1, rubor=1).items()}, 1.); PERS['Lq'] = (dict(PERS['L'][0], hair=['puas', 'puas']), 1.)
for _k in range(8): PERS[f'b{_k}'] = (dict(PERS[f'a{_k}'][0], face='comic', mira=(.08, -.08)[_k % 2]), 1.)
# ------------------------------------------------------------ objetos
_TI = '#1C0850'
def _cara(b, x, y, z, s, llora=0, luna=0):   # cabecita dibujada para fotos
    e = lambda p, r, c, g=18: b.ell((x+p[0]*s, y-p[1]*.03, z+p[2]*s), (r[0]*s, .012, r[1]*s), PL(c), seg=g); e((0, 0, 0), (1.06, 1.06), _TI, 26); e((0, 1, 0), (1, 1), '#FFFFFF', 26)
    if luna: [e((q, 2, .72-.25*abs(q)), (.34, .30), '#5A3020') for q in (-.6, -.2, .2, .6)]; [e((1.0+.12*i, 2, .9-.45*i), (.34, .34), '#5A3020') for i in range(4)]; e((.55, 3, 1.05), (.3, .2), '#FF3D9A')
    else: e((.15, 2, .62), (.95, .50), '#8FD400', 24); b.box((x+1.25*s, y-.05, z+.42*s), (.8*s, .01, .18*s), PL('#6DAA10')); [e((-.85-.10*(i % 2), 3, .62-.34*i), (.36, .30), '#35272C') for i in range(4)]; e((.45, 4, .75), (.17, .17), '#FFC91F', 4)
    for q in (-.36, .36):
        if llora: b.tube([(x+(q-.18)*s, y-.10, z-.05*s), (x+q*s, y-.10, z+.08*s), (x+(q+.18)*s, y-.10, z-.05*s)], [.06*s]*3, PL('#160A12'), seg=6); e((q, 4, -.38), (.09, .26), '#56B8F5')
        else: e((q, 3, 0), (.27, .29), '#160A12'); e((q, 4, 0), (.21, .23), '#FFFFFF'); e((q+.05, 5, 0), (.08, .11), '#160A12')
    b.tube([(x-.24*s, y-.12, z-(.62 if llora else .50)*s), (x, y-.12, z-(.50 if llora else .62)*s), (x+.24*s, y-.12, z-(.62 if llora else .48)*s)], [.05*s]*3, PL('#160A12'), seg=6)
def _corona(b, tipo, p=(0, 0, 0), s=1.):
    x, y, z = p
    if tipo == 'vaq': b.ell((x, y, z), (.34*s, .22*s, .04*s), PL('#A8683C'), seg=20); b.ell((x, y, z+.10*s), (.17*s, .13*s, .14*s), PL('#A8683C'), seg=16); b.ell((x, y-.02, z+.05*s), (.18*s, .14*s, .03*s), PL('#E8303E'), seg=16); return
    c = {'papel': '#FFFFFF', 'oro': '#FFCB35', 'alu': '#C6D2E4'}[tipo]; k = 14; A_ = [(math.sin(2*pi*i/k), math.cos(2*pi*i/k)) for i in range(k+1)]
    for i in range(k): (a, d), (e, f) = A_[i], A_[i+1]; b.poly([(x+.17*s*a, y+.15*s*d, z), (x+.17*s*e, y+.15*s*f, z), (x+.20*s*e, y+.18*s*f, z+(.24 if (i+1) % 2 else .10)*s), (x+.20*s*a, y+.18*s*d, z+(.24 if i % 2 else .10)*s)], PL(c))
def _palom(tipo):
    def f(b, c=None): OBJS_P(b, c); _corona(b, tipo, (-.36, -.02, .36), 1.05)
    return f
OBJS_P = paloma; paloma_c = _palom('papel'); paloma_a = _palom('alu'); paloma_v = _palom('vaq')
def _foto(tipo, t):
    def f(b, c):
        b.box((0, 0, 0), (1.25, .04, 1.45), PL('#FFFFFF')); b.box((0, -.025, .10), (1.07, .01, 1.05), PL('#9CD3FA')); b.box((0, -.033, -.32), (1.07, .008, .21), PL('#C9B6A4')); _cara(b, -.22, -.05, .12, .24); n = len(b.v); _pon(b, _palom(tipo), (0, 0, 0)); b.v[n:] = [(x*.42+.26, y*.05-.10, z*.42-.10) for x, y, z in b.v[n:]]; txt(c, t, (0, -.04, -.56), .15, '#5A4060')
    return f
foto1 = _foto('papel', 'jueves'); foto2 = _foto('alu', 'jueves'); foto3 = _foto('vaq', 'jueves'); foto4 = _foto('oro', 'jueves')
def foto_llora(b, c): b.box((0, 0, 0), (1.55, .04, 1.45), PL('#FFFFFF')); b.box((0, -.025, .10), (1.37, .01, 1.05), PL('#F2A48A')); [b.box((-.55+.275*(i % 5)-.07*(i//5 % 2)+.03, -.031, .5-.17*(i//5)), (.22, .004, .13), PL('#D97C62')) for i in range(20)]; _cara(b, -.33, -.05, .06, .27, llora=1); _cara(b, .28, -.05, .04, .25, luna=1); txt(c, 'azotea', (0, -.04, -.57), .15, '#5A4060')
def contador(b, c): b.ell((0, 0, -.05), (.46, .22, .46), T('#C9CED9'), seg=36, rings=16); b.box((0, -.20, .02), (.66, .06, .30), T('#33304A')); b.box((0, -.235, .02), (.60, .02, .24), PL('#FFFDF2')); txt(c, '3652', (0, -.255, .02), .22, '#C8302E'); b.tube([(.12, 0, .38), (.12, 0, .56)], [.09, .09], T('#8D93A8'), seg=14); b.tube([(-.50, 0, .0), (-.72, 0, .1), (-.72, 0, -.2), (-.50, 0, -.1)], [.035]*4, T('#8D93A8'), seg=8)
def entrada(b, c): b.box((0, 0, 0), (1.7, .03, .95), PL('#FFD23C')); b.box((0, -.02, 0), (1.56, .01, .81), PL('#FFE27A')); [b.ell((s*.85, -.01, z), (.05, .03, .05), PL('#C98514'), seg=10) for s in (1, -1) for z in (-.32, -.1, .12, .34)]; txt(c, 'FESTIVAL DE TALENTOS', (0, -.035, .25), .125, '#C8302E'); txt(c, 'VIERNES 6:00 PM', (0, -.035, .02), .165, '#3A2C8C'); txt(c, 'PRIMERA FILA', (0, -.035, -.22), .15, '#C8302E')
def palma_msg(b, c): OB_().palma(b, c, ()); [txt(c, s, (.0, -.185, z), .128, '#1C3FC8') for s, z in (('NO DEJES', .17), ('QUE VUELVA', .0), ('A PULSARLO', -.17))]
def palma_si(b, c): OB_().palma(b, c, ()); txt(c, 'DI SÍ', (.0, -.185, .02), .30, '#F0328A')
def letrero_(b, c): b.box((0, .02, 0), (1.8, .06, .95), T('#B87443')); b.box((0, -.02, 0), (1.66, .02, .81), PL('#FFFDF2')); txt(c, 'Pausa un instante.', (0, -.045, .17), .18, '#0E7FA8'); txt(c, 'Devuélvanlo juntos.', (0, -.045, -.15), .18, '#D81B78')
def mesa_rel(b, c):
    b.box((0, 0, 0), (2.6, .9, .10), T('#F6EFE4')); b.box((0, -.44, -.26), (2.6, .05, .50), T('#5D86C9')); [b.box((s*1.15, 0, -.45), (.12, .7, .8), T('#C9793A')) for s in (1, -1)]; _pon(b, lambda q: crono_azul(q, c), (-.42, -.1, .33), .38); _pon(b, lambda q: crono_rosa(q, c), (.42, -.1, .33), .38); b.box((0, .30, .72), (1.7, .05, .62), PL('#FFFDF2')); txt(c, 'Pausa un instante.', (0, .26, .83), .16, '#0E7FA8'); txt(c, 'Devuélvanlo juntos.', (0, .26, .62), .16, '#D81B78')
def unidos(b, c): _pon(b, lambda q: crono_azul(q, c), (-.44, 0, 0), .92, Matrix.Rotation(.0, 3, 'Y')); _pon(b, lambda q: crono_rosa(q, c), (.44, .02, 0), .92); [b.poly([(s*.02, -.20, z+.10), (s*.02, -.20, z-.10), (s*.02+s*.16, -.20, z)], PL('#FFFFFF')) for s, z in ((1, .24), (-1, -.24))]
def flechas(b, c):   # detalle: las flechitas de los bordes se apuntan
    for s, k, d in ((-1, '#22CFE6', '#0E93B8'), (1, '#FF46A8', '#C21573')): b.ell((s*.92, 0, 0), (.86, .12, .86), T('#F5B52A'), seg=48); b.ell((s*.92, -.08, 0), (.70, .08, .70), PL(d), seg=48); b.ell((s*.92, -.11, 0), (.60, .07, .60), PL(k), seg=48); b.poly([(s*.30, -.18, .14), (s*.30, -.18, -.14), (s*.07, -.18, 0)], PL('#FFFFFF')); [b.box((s*.92+q, -.20, 0), (.15, .02, .52), PL('#FFFFFF')) for q in (-.14, .14)]
def tapa(b, c):
    b.ell((0, 0, 0), (.62, .08, .62), T('#F5B52A'), seg=44); b.ell((0, -.05, 0), (.53, .05, .53), PL('#F6D98A'), seg=44); r = random.Random(2)
    for i in range(90):
        a, d = r.uniform(0, 6.28), .50*math.sqrt(r.random()); x, z = d*math.cos(a), d*math.sin(a)
        if abs(x) < .47 and math.hypot(x-.08, z+.05) > .20: b.box((x, -.105, z), (.012, .01, .07), PL('#A8701E'), Matrix.Rotation(r.uniform(-.25, .25), 3, 'Y'))
    [b.tube([(.08, -.115, -.05), (.08+.16*math.sin(i*2*pi/5), -.115, -.05+.16*math.cos(i*2*pi/5))], [.018, .014], PL('#D81B78'), seg=6) for i in range(5)]
def tapa6(b, c): tapa(b, c); b.tube([(.08, -.115, -.05), (.08+.20*math.sin(.63), -.115, -.05+.20*math.cos(.63))], [.022, .016], PL('#0E93B8'), seg=6)
def jugo(b, c): b.box((0, 0, 0), (.52, .40, .85), T('#FF9A2E')); b.box((0, -.21, 0), (.44, .02, .46), PL('#FFFFFF')); b.ell((0, -.225, 0), (.16, .02, .16), PL('#FF9A2E'), seg=20); b.poly([(-.26, -.2, .42), (.26, -.2, .42), (.26, 0, .66), (-.26, 0, .66)], T('#FFB45E')); b.tube([(-.14, -.10, .55), (-.26, -.16, .66)], [.08, .08], T('#FFFFFF'), seg=14)
def vaso(b, c): b.tube([(0, 0, -.35), (0, 0, .02)], [.19, .23], T('#FFB03A'), seg=20, round_ends=(False, False)); b.tube([(0, 0, .02), (0, 0, .38)], [.23, .26], T('#DDF1FB'), seg=20, round_ends=(False, False))
def gota_n(b, c): b.ell((0, 0, 0), (.26, .26, .28), T('#FF9A2E'), seg=18); b.tube([(0, 0, .12), (0, 0, .62)], [.21, .02], T('#FF9A2E'), seg=16); b.ell((-.09, -.22, .04), (.05, .03, .08), PL('#FFFFFF'), seg=10)
def panqueques(b, c): b.ell((0, 0, -.24), (.72, .55, .05), T('#FFFFFF'), seg=30); [b.ell((.02*(-1)**i, 0, -.16+.12*i), (.50, .40, .085), T('#E0A050'), seg=28) for i in range(4)]; b.ell((0, -.02, .30), (.36, .30, .035), T('#9A4E1C'), seg=22); [b.ell((x, -.36, z), (.06, .05, .13), T('#9A4E1C'), seg=10) for x, z in ((-.2, .16), (.05, .10), (.25, .18))]; b.box((.02, -.02, .37), (.18, .16, .10), T('#FFE27A'))
def plato_v(b, c): b.ell((0, 0, 0), (.72, .55, .05), T('#FFFFFF'), seg=30); b.ell((0, 0, .03), (.48, .36, .02), T('#E4ECF6'), seg=26); [b.ell((x, y, .06), (.03, .03, .02), T('#E0A050'), seg=8) for x, y in ((-.2, 0), (.1, -.1), (.25, .1))]
def ketchup(b, c): b.tube([(0, 0, -.42), (0, 0, .20), (0, 0, .34)], [.20, .20, .10], T('#E0262E'), seg=20); b.tube([(0, 0, .34), (0, 0, .56)], [.07, .02], T('#FFFFFF'), seg=12); b.box((0, -.20, -.10), (.26, .02, .30), PL('#FFFFFF')); b.ell((0, -.215, -.10), (.09, .02, .09), PL('#E0262E'), seg=14)
def chorro(b, c): b.tube([(-.6, 0, .0), (-.2, 0, .12), (.2, 0, .10), (.6, 0, -.08)], [.03, .05, .06, .09], T('#E0262E'), seg=12); [b.ell((x, 0, z), (r, r, r), T('#E0262E'), seg=10) for x, z, r in ((.45, .14, .05), (.72, .06, .06), (.10, .24, .035), (.66, -.22, .05))]
def corbata_k(b, c): m = T('#E0262E'); b.poly([(-.12, 0, .5), (.12, 0, .5), (.08, 0, .32), (-.08, 0, .32)], m); b.poly([(-.08, 0, .32), (.08, 0, .32), (.17, 0, -.35), (0, 0, -.56), (-.17, 0, -.35)], m); [b.ell((x, -.01, z), (r, .03, r), m, seg=10) for x, z, r in ((.15, -.1, .06), (-.14, .05, .05), (-.18, -.38, .06), (.10, -.52, .05), (-.05, -.68, .04))]
def examen(b, c): b.box((0, 0, 0), (1.0, .03, 1.3), PL('#FFFFFF')); [b.box((-.08, -.02, .30-.15*i), (.66 if i % 3 else .5, .01, .035), PL('#9AA6DC')) for i in range(6)]; txt(c, 'EXAMEN', (-.12, -.03, .50), .14, '#3A2C8C'); txt(c, '10', (.27, -.04, -.40), .34, '#E8303E'); b.tube([(.27+.24*math.cos(a), -.035, -.40+.19*math.sin(a)) for a in np.linspace(0, 6.6, 26)], [.013]*26, PL('#E8303E'), seg=6, ref=(0, 1, 0))
def chistera(b, c): m = T('#33284F'); b.tube([(0, 0, -.35), (0, 0, .38)], [.36, .42], m, seg=26, round_ends=(False, False)); b.ell((0, 0, .38), (.62, .52, .05), m, seg=30); b.ell((0, 0, .42), (.38, .33, .04), PL('#160A2E'), seg=24); b.tube([(0, 0, -.02), (0, 0, .12)], [.405, .42], T('#E8303E'), seg=26, round_ends=(False, False))
def conejo(b, c):
    m = T('#FFFFFF'); p = T('#FFB3CC'); b.ell((0, 0, -.30), (.32, .28, .36), m, seg=20); b.ell((0, -.05, .18), (.30, .27, .27), m, seg=22); [b.ell((s*.13, 0, .62), (.085, .06, .30), m, seg=14, rot=RY_(s*9)) or b.ell((s*.13, -.05, .62), (.045, .03, .22), p, seg=12, rot=RY_(s*9)) for s in (1, -1)]; [b.ell((s*.12, -.29, .22), (.045, .03, .065), PL('#160A12'), seg=12) or b.ell((s*.12-.015, -.32, .245), (.014, .01, .02), PL('#FFFFFF'), seg=8) for s in (1, -1)]; b.ell((0, -.32, .11), (.035, .02, .025), p, seg=10); b.box((0, -.315, .03), (.06, .02, .06), PL('#FFFFFF')); [b.ell((s*.17, -.16, -.58), (.12, .19, .08), m, seg=14) or b.ell((s*.15, -.26, -.18), (.07, .09, .12), m, seg=12) for s in (1, -1)]; b.ell((.30, .15, -.42), (.12, .12, .12), m, seg=12)
def _telefono(b, pant): m = T('#33304A'); b.box((0, 0, 0), (.86, .08, 1.66), m); b.box((0, -.045, 0), (.76, .01, 1.50), PL(pant))
def cel_viernes(b, c): _telefono(b, '#FFD9EA'); txt(c, '7:05', (0, -.06, .48), .26, '#3A2C8C'); txt(c, 'VIERNES', (0, -.06, .08), .155, '#3A2C8C'); b.tube([(.36*math.cos(a), -.062, .08+.17*math.sin(a)) for a in np.linspace(0, 6.7, 34)], [.022]*34, PL('#F0328A'), seg=6, ref=(0, 1, 0)); _pon(b, lambda q: corazon_(q), (0, -.07, -.42), .20)
def corazon_(b, c=None): [b.ell((s*.40, 0, .22), (.50, .12, .48), PL('#F0328A'), seg=20) for s in (1, -1)]; b.poly([(-.84, -.03, .06), (.84, -.03, .06), (0, -.03, -.92)], PL('#F0328A'))
def cel_roto(b, c): _telefono(b, '#8FD0F2'); b.poly([(-.13, -.06, .16), (-.13, -.06, -.16), (.17, -.06, 0)], PL('#FFFFFF')); [b.tube([(x0, -.06, z0), (x1, -.06, z1), (x2, -.06, z2)], [.010]*3, PL('#33304A'), seg=5) for x0, z0, x1, z1, x2, z2 in ((.38, .72, .10, .42, -.38, .30), (.10, .42, .22, .10, .38, .02), (.10, .42, -.10, .62, -.20, .75), (-.38, -.40, -.05, -.52, .10, -.75))]
def reflejo(b, c): _telefono(b, '#2A2F55'); _pon(b, lambda q: unidos(q, c), (0, -.09, .05), .40); b.poly([(-.38, -.06, .75), (-.10, -.06, .75), (-.38, -.06, .25)], PL('#5A63A0')); b.tube([(.38, -.06, .55), (.05, -.06, .45), (-.38, -.06, .60)], [.009]*3, PL('#C9D3FF'), seg=5)
def llave_az(b, c): _pon(b, lambda q: OB_().llave(q, c), (0, 0, -.25), .8); b.tube([(0, 0, .15), (-.32, .02, .55), (-.10, .03, .95), (.25, .02, .72), (.02, 0, .18)], [.030]*5, T('#1F6FE8'), seg=8, ref=(0, 1, 0))
def lonchera(b, c): m = T('#E8475E'); b.box((0, 0, -.05), (1.3, .55, .75), m); b.box((0, 0, .10), (1.34, .58, .05), T('#C9CED9')); b.tube([(-.28, 0, .33), (-.24, 0, .52), (.24, 0, .52), (.28, 0, .33)], [.045]*4, T('#33304A'), seg=10); [b.box((s*.40, -.29, .10), (.14, .05, .22), T('#F5B52A')) for s in (1, -1)]; b.poly([((.22 if i % 2 == 0 else .10)*math.sin(i*pi/5), -.285, -.18+(.22 if i % 2 == 0 else .10)*math.cos(i*pi/5)) for i in range(10)], PL('#FFD23C'))
def lonchera_ab(b, c): m = T('#E8475E'); b.box((0, 0, -.2), (1.3, .55, .45), m); b.box((0, 0, .03), (1.16, .42, .02), PL('#5A2030')); b.box((0, .34, .35), (1.3, .08, .62), m); _pon(b, lambda q: cel_roto(q, c), (.0, -.02, .28), .52, RY_(8))
def lapi_m(b, c): b.tube([(-.40, 0, 0), (.02, 0, 0)], [.055, .055], PL('#FFC52E'), seg=8, round_ends=(False, False)); b.tube([(.02, 0, 0), (.14, 0, 0)], [.055, .05], PL('#FFFFFF'), seg=8, round_ends=(False, False)); b.tube([(-.50, 0, 0), (-.40, 0, 0)], [.055, .057], PL('#FF7D9C'), seg=8)
def campana_t(b, c): m = T('#F5B52A'); b.tube([(0, 0, .38), (0, 0, .30), (0, 0, .0), (0, 0, -.28), (0, 0, -.38)], [.10, .26, .32, .42, .50], m, seg=28, round_ends=(True, False)); b.ell((0, 0, -.44), (.11, .11, .11), T('#8A5A14'), seg=14); b.tube([(0, 0, .42), (0, 0, .58)], [.05, .05], T('#5A4A6A'), seg=10)
CARAS_ = dict(triste=dict(slit=1, pena=1), llora=dict(slit=1, pena=1, lagr=1))
def _silueta(b, k, luna=0):   # sombra en el suelo, de pie, con la cabeza hacia el fondo
    m = plano('Sombra suelo '+k, k); E = lambda x, y, r, s, z=0: b.poly([(x+r*math.cos(a), y+s*math.sin(a), z) for a in np.linspace(0, 2*pi, 33)[:-1]], m); Q = lambda *q, z=0: b.poly([(*p, z) for p in q], m); w = .14
    for s in (1, -1): Q((s*.03, .08), (s*.26, .08), (s*.24, .72), (s*.02, .72)); E(s*.18, .07, .17, .085)
    Q((-.27, .66), (.27, .66), (.31, 1.22), (.22, 1.38), (-.22, 1.38), (-.31, 1.22)); Q((-.08, 1.3), (.08, 1.3), (.08, 1.5), (-.08, 1.5)); E(0, 1.86, .43, .43); Q((.24, 1.34), (.31, 1.22), (.50, .72), (.40, .68), (.22, 1.10)); E(.46, .64, .085, .10)
    if luna: Q((-.22, 1.36), (-.24, 1.16), (-.98, 1.02), (-1.0, 1.14)); E(-1.02, 1.08, .10, .095); Q((-1.05, 1.115), (-1.30, 1.075), (-1.30, 1.045), (-1.05, 1.04)); [E(x, y, r, r*1.05) for x, y, r in ((.40, 2.18, .22), (.62, 2.06, .24), (.72, 1.80, .24), (.70, 1.52, .20), (.62, 1.30, .15), (-.38, 1.62, .13), (-.40, 1.46, .10))]
    else: Q((-.24, 1.36), (-.31, 1.22), (-.50, .72), (-.40, .68), (-.22, 1.10)); E(-.46, .64, .085, .10); E(0, 2.02, .47, .33); Q((.30, 1.92), (.86, 1.90), (.88, 2.02), (.35, 2.14)); [E(x, y, .13, .13) for x, y in ((-.42, 1.78), (-.45, 1.96), (-.38, 1.62))]
def sombra_h(b, c): _silueta(b, '#5E5480')
def sombra_l(b, c): _silueta(b, '#C8358A', 1)
def micro_pie(b, c): b.tube([(0, 0, -.9), (0, 0, .5)], [.025, .025], T('#4A4F68'), seg=8); b.ell((0, 0, -.9), (.28, .28, .04), T('#4A4F68'), seg=20); b.tube([(0, 0, .5), (0, -.05, .72)], [.05, .05], T('#33304A'), seg=12); b.ell((0, -.07, .80), (.11, .11, .13), T('#8D93A8'), seg=16)
reloj_52 = lambda b, c: _reloj(b, c, 11, 52)
reloj_59 = lambda b, c: _reloj(b, c, 11, 59)
reloj_12m = lambda b, c: _reloj(b, c, 12, 0)
reloj_830 = lambda b, c: _reloj(b, c, 8, 30)
reloj_7 = lambda b, c: _reloj(b, c, 7, 0)
def volcan(b, c): b.tube([(0, 0, -.45), (0, 0, .35)], [.62, .18], T('#A8683C'), seg=20, round_ends=(False, False)); [b.ell((.12*math.cos(i*2.1), -.1, .40+.12*i), (.13, .12, .13), T('#FF5A2E'), seg=12) for i in range(3)]; [b.tube([(x, -.18, .33), (x*2.6, -.50, -.25)], [.06, .05], T('#FF7A2E'), seg=8) for x in (-.10, .05, .16)]
def tijeras(b, c): [b.poly([(s*.03, 0, 0), (s*.10, 0, .05), (s*.30, 0, .85)], T('#C9CED9')) or b.tube([(s*(-.18)+.13*math.cos(a), 0, -.38+.16*math.sin(a)) for a in np.linspace(0, 2*pi, 18)], [.045]*18, T('#F0328A'), seg=8, ref=(0, 1, 0)) or b.tube([(0, 0, 0), (-s*.13, 0, -.24)], [.045, .045], T('#F0328A'), seg=8) for s in (1, -1)]
exec(open(next(q+'/clon_cosas.py' for q in __import__('sys').path if os.path.exists(q+'/clon_cosas.py'))).read())

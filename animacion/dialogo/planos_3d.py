"""Prueba: el narrador cuenta y, con la misma voz en otro tono, hablan los personajes (la boca sigue a la voz)."""
import os, sys, math
_f = __file__; __file__ = os.path.join(os.path.dirname(os.path.abspath(_f)), '..', 'escuela2', 'x.py'); s2 = open(os.path.join(os.path.dirname(__file__), 'planos_3d.py')).read(); exec(s2[:s2.index("P['01_0'] = [")]); __file__ = _f
AM = 3   # el amigo
FO = lambda cara, lad=0: [al(i, x, y, f'0 cae {cara}') for i, (x, y) in zip((0, 1, 2, 5, 7, 4), [(-2.3, 1.3), (-1.5, 1.9), (1.55, 1.7), (2.4, 1.2), (.4, 2.4), (-.6, 2.7)])]
P['01_0'] = [
 ('', E_, 'pd heroe fijo a=0', [H(0, 1.2, '0 cansado sueno mira:suelo', va=[(0, 0, 1.2), (2.4, 0, -1.0)]), al(0, -1.0, -3.0, '0 cae mira:heroe'), al(1, .95, -4.0, '0 cae mira:heroe'), al(2, -1.35, -.9, '0 cae mira:heroe'), al(4, 1.5, -.7, '0 saluda mira:heroe'), al(5, 1.9, -4.9, '0 cae mira:heroe'), *gente([(-3.2, 1.8), (-2.3, 2.6), (2.7, 1.9), (3.4, 2.8), (-1.3, 3.4), (1.2, 3.2)], '0 cae mira:izq')],
    R((0, 1.4, -7.9, 3.2, .05, .8, .8, 28, 0), (.9, .55, -4.9, 1.75, .05, .1, .86, 31, 0), (1.55, .20, -3.75, 1.16, .02, -.4, .92, 33, 0), fx=['aper'])),
 ('Tu amigo te mira', E_, 'pd heroe fijo a=0', [H(-.42, -1.2, '0 cae sueno yaw:62'), al(AM, .42, -1.05, '0 cae pillo mira:heroe; .35 inclina duda mira:heroe'), *FO('normal mira:der')],
    R((0, .10, -3.85, 1.14, .02, -1.1, .97, 34, 0), (.85, .08, -3.62, 1.15, .02, -1.1, .99, 34, 0))),
 ('Uy', E_, 'pp alum3 fijo a=0', [al(AM, .12, -.9, '0 oferta duda dice yaw:-14; .75 inclina oferta duda dice yaw:-10'), H(-.62, -2.15, '0 cae yaw:158'), *FO('normal mira:izq')],
    R((0, .02, -3.55, 1.18, -.02, -.9, 1.04, 36, 0), (1.7, .05, -3.18, 1.18, .02, -.9, 1.06, 36, 0), fx=['cerca'])),
 ('Y tú muy', E_, 'pp heroe fijo a=0', [H(.05, -1.3, '0 cae sueno mira:cam; .55 cae pillo mira:cam'), al(AM, 1.05, .1, '0 cae duda mira:heroe'), *FO('normal mira:heroe')],
    R((0, .02, -3.55, 1.15, .10, -1.3, 1.04, 35, 0), (1.4, .03, -3.22, 1.16, .09, -1.3, 1.06, 35, 0), fx=['cerca'])),
 ('Nada', E_, 'pp heroe fijo a=0', [H(-.05, -1.3, '0 recto cae sueno dice mira:cam; .75 oferta sueno dice mira:cam'), al(AM, .72, -.45, '0 cae duda mira:heroe; 1.1 cae serio mira:cam'), *FO('normal mira:heroe')],
    R((0, .16, -3.35, 1.02, .06, -1.3, 1.02, 34, 0), (2.2, .13, -2.92, 1.06, .04, -1.3, 1.05, 34, 0), fx=['cerca'])),
 ('Mentira', E_, 'pp heroe fijo a=0', [H(0, -1.3, '0 cae normal mira:cam')],
    R((0, 0, -2.75, 1.24, 0, -1.3, 1.20, 38, 0), (.28, 0, -2.24, 1.23, 0, -1.3, 1.20, 38, 0), (.9, 0, -2.18, 1.23, 0, -1.3, 1.20, 38, 0), fx=['cerca'], golpes=[(.24, .35)])),
 ('Te escribió', E_, 'pd alum3 fijo a=0', [al(AM, .35, -1.2, '0 arriba sonrie dice mira:cam'), H(-.45, -1.0, '0 cae susto mira:alum3'), *FO('susto mira:alum3')],
    R((0, .10, -3.50, .72, .05, -1.1, 1.02, 31, 0), (1.15, .10, -3.12, .74, .05, -1.1, 1.06, 31, 0))),
 ('Shhh', E_, 'pd heroe fijo a=0', [H(-.40, -1.25, '0 empuja enojo dice yaw:44; .5 empuja enojo dice yaw:34'), al(AM, .40, -1.1, '0 atras susto mira:heroe'), *FO('risa mira:heroe')],
    R((0, .02, -3.70, 1.14, 0, -1.15, 1.00, 34, 0), (1.6, .0, -3.28, 1.15, 0, -1.15, 1.03, 34, 0)))]

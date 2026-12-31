"""Prueba de 10 segundos con el segundo acabado (ESTILO=2): sudaderas, camara volada, polvo y luz calida."""
import os, sys, math
_a = os.path.dirname(os.path.abspath(__file__)); s_ = open(os.path.join(_a, '..', 'crush', 'planos_3d.py')).read(); exec(s_[:s_.index('P = {}; C, S_')].replace('__file__', "os.path.join(_a, '..', 'crush', 'x')"))
E_ = 'escuela'; P = {}
K = [(-1.35, -.55), (-.72, .05), (-.08, .35), (.62, .10), (1.30, -.50), (2.0, .1), (-2.1, 0.)]
al = lambda i, x, y, h, **k: A(f'alum{i}', x, y, h, **k)
# camara como la del ejemplo: un solo movimiento por toma, arranca y frena suave, avance de ~10 % por segundo, horizonte recto, sin temblor
R = lambda *k, **o: O(ruta=list(k), pulso=0, **o)
FILA = [(-1.30, -.10), (-.66, .25), (-.02, .10), (.62, .30), (1.26, -.05), (1.9, .3), (-1.95, .3)]
P['01_0'] = [
 ('', E_, 'pd heroe fijo a=0', [H(.05, 1.3, '0 cansado sueno mira:suelo; 1.35 recto cae duda mira:cam', va=[(0, .05, 1.3), (2.1, .05, -.75)]),
    al(5, .85, -.15, '0 cae mira:heroe; 1.2 cae pillo mira:heroe'), al(0, -1.0, -3.3, '0 cae mira:heroe'), al(1, .95, -4.4, '0 cae mira:heroe'), al(2, -1.25, -1.4, '0 cae mira:heroe'), al(3, -1.7, -.4, '0 saluda mira:heroe'), al(4, 1.75, -.9, '0 cae mira:heroe'), al(6, 1.9, -5.3, '0 cae mira:heroe'), al(7, -.65, -5.9, '0 cae mira:heroe'),
    *gente([(-3.2, 1.8), (-2.3, 2.6), (2.7, 1.9), (3.4, 2.8), (-4.4, 2.6), (4.6, 1.8), (-1.3, 3.6), (1.2, 3.4)], '0 cae habla mira:izq')],
    R((0, 1.5, -8.6, 3.5, .1, .9, .8, 28, 0), (.75, .75, -6.0, 2.25, .1, .3, .85, 30, 0), (1.55, .28, -3.75, 1.28, .22, -.5, .92, 33, 0), (2.25, .24, -3.30, 1.12, .24, -.7, .93, 34, 0), fx=['aper'])),
 ('ojeras hasta', E_, 'pp heroe fijo a=0', [H(.30, -1.4, '0 recto cae sueno mira:cam; .75 cae triste mira:suelo; 1.35 cae duda mira:cam'), al(1, -.60, -2.35, '0 cae mira:heroe'), al(5, 1.35, .3, '0 cae mira:heroe'), al(4, -1.5, .5, '0 cae mira:heroe')],
    R((0, -.05, -3.75, 1.20, .02, -1.4, 1.08, 37, 0), (1.8, .02, -3.35, 1.19, .08, -1.4, 1.10, 37, 0), fx=['cerca'])),
 ('Todos te miran', E_, 'pd heroe fijo a=0', [H(.42, -2.1, '0 cae mira:espalda'), *[al(i, x, y, h) for i, ((x, y), h) in enumerate(zip(FILA, ['0 cae serio mira:heroe', '0 cae duda mira:heroe', '0 cae susto mira:heroe', '0 cae duda mira:heroe', '0 cae pillo mira:heroe', '0 cae serio mira:heroe', '0 cae pillo mira:heroe']))]],
    R((0, .20, -4.10, 1.24, -.02, -.4, .98, 33, 0), (1.17, -.12, -3.92, 1.22, -.10, -.4, .98, 33, 0))),
 ('Todos se ríen', E_, 'pd alum2 fijo a=0', [al(i, x, y, h) for i, ((x, y), h) in enumerate(zip([(-1.0, -.3), (-.36, .1), (.30, -.25), (.95, .1), (1.6, -.3)], ['0 rie risa mira:cam', '0 senala risa mira:cam', '0 rie risa mira:cam', '0 rie risa mira:cam', '0 rie risa mira:cam']))],
    R((0, .28, -2.95, .86, .28, 0, .96, 30, 0), (.77, .28, -2.62, .88, .28, 0, .99, 30, 0))),
 ('Y todos llevan', E_, 'pd alum0 fijo a=0', [al(i, x, -.75, '0 mano pillo mira:cam') for i, x in enumerate((-1.70, -.95, -.20, .55, 1.30))],
    R((0, -.95, -2.75, 1.08, -.95, -.75, .92, 31, 0), (1.03, -.42, -2.68, 1.07, -.42, -.75, .92, 31, 0), obj=[M('lapiz', en=f'alum{i}', tam=.38, sube=.14, osc=5, pop=0) for i in range(5)])),
 ('lápiz en', E_, 'pd heroe fijo a=0', [H(0, -.6, '0 recto cae susto mira:izq; .65 cae susto mira:der'), *[al(i, 1.22*math.sin(a), -.6-1.22*math.cos(a), '0 mano pillo mira:heroe') for i, a in enumerate(math.radians(q) for q in (75, 125, 180, 235, 285, 335))]],
    R((0, 1.25, -4.05, 3.05, .02, -.62, .55, 31, 0), (1.2, 1.05, -4.30, 3.25, .02, -.62, .55, 31, -1.6), obj=[M('lapiz', en=f'alum{i}', tam=.38, sube=.14, osc=5, pop=0) for i in range(6)])),
 ('Solo quieres', E_, 'pp heroe fijo a=0', [H(0, -1.4, '0 cae triste mira:cam; .45 cae llora mira:cam'), *[al(i, x, y, '0 rie risa mira:heroe') for i, (x, y) in enumerate([(-1.25, -.3), (-.68, .2), (.72, .2), (1.3, -.25)])]],
    R((0, .10, -3.10, 1.16, .0, -1.4, 1.12, 36, 0), (.65, .08, -2.92, 1.17, .0, -1.4, 1.13, 36, 0), fx=['cerca'])),
 ('te trague', E_, 'pd heroe fijo a=0', [H(0, -1.4, '0 arriba susto mira:cam; .30 z:-.30 arriba susto mira:cam; .62 z:-1.80 arriba susto'), *[al(i, x, y, '0 cae susto mira:heroe') for i, (x, y) in enumerate([(-1.25, -.3), (-.68, .2), (.72, .2), (1.3, -.25)])]],
    R((0, .35, -4.35, 2.05, .0, -1.2, .72, 33, 0), (1.47, .30, -4.02, 2.12, .0, -1.25, .52, 33, 0), obj=[dict(n='hoyo', w=(0, -1.4, .012), tam=.86, t0=.08, yaw=0)]))]

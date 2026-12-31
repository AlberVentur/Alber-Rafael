"""Prueba de 10 segundos con el segundo acabado (ESTILO=2): sudaderas, camara volada, polvo y luz calida."""
import os, sys
_a = os.path.dirname(os.path.abspath(__file__)); s_ = open(os.path.join(_a, '..', 'crush', 'planos_3d.py')).read(); exec(s_[:s_.index('P = {}; C, S_')].replace('__file__', "os.path.join(_a, '..', 'crush', 'x')"))
E_ = 'escuela'; P = {}
K = [(-1.35, -.55), (-.72, .05), (-.08, .35), (.62, .10), (1.30, -.50), (2.0, .1), (-2.1, 0.)]
al = lambda i, x, y, h, **k: A(f'alum{i}', x, y, h, **k)
P['01_0'] = [
 ('', E_, 'pd heroe fijo a=0', [H(0, 1.7, '0 cansado sueno mira:suelo; 2.3 recto encoge sueno mira:cam', va=[(0, 0, 1.7), (2.9, 0, -1.35)], modo='arrastra', manos=0),
    al(0, -.95, -3.5, '0 cae mira:heroe'), al(1, 1.0, -4.1, '0 cae mira:heroe; .8 boca'), al(2, -1.5, -1.5, '0 oferta habla mira:alum3; 1.6 cae susto mira:heroe'), al(3, -2.1, -.7, '0 rie risa mira:alum2; 1.8 cae pillo mira:heroe'), al(4, 1.45, -1.2, '0 telefono; 1.5 cae susto mira:heroe'), al(5, 1.9, .3, '0 cae mira:heroe'), al(6, .75, -5.2, '0 saluda mira:heroe'), al(7, -1.0, -5.6, '0 cae mira:heroe'),
    *gente([(-3.2, 1.8), (-2.3, 2.6), (2.7, 1.9), (3.4, 2.8), (-4.4, 2.6), (4.6, 1.8), (-1.3, 3.6), (1.2, 3.4)], '0 oferta habla mira:izq')],
    O(fx=['aper'], ruta=[(0, 1.9, -8.6, 3.7, 0, .8, .7, 26, -7), (1.1, .95, -6.1, 2.35, 0, .3, .75, 28, -4), (2.3, .30, -3.9, 1.30, 0, -.7, .92, 32, 1), (3.6, .14, -3.05, 1.02, 0, -1.35, .98, 35, 2.5)])),
 ('Todos te miran', E_, 'pd heroe fijo a=0', [H(.42, -2.05, '0 encoge mira:espalda'), *[al(i, x, y, h) for i, ((x, y), h) in enumerate(zip(K, ['0 cruza serio mira:heroe', '0 cae duda mira:heroe', '0 inclina susto mira:heroe', '0 piensa duda mira:heroe', '0 cruza pillo mira:heroe', '0 cae serio mira:heroe', '0 cae pillo mira:heroe']))]],
    O(fx=['flash'], ruta=[(0, -.42, -3.45, 1.42, -.05, -.4, .92, 31, 4), (1.0, -.14, -3.10, 1.30, -.10, -.4, .95, 34, 1)])),
 ('Todos se ríen', E_, 'pd alum2 fijo a=0', [al(i, x, y, h) for i, ((x, y), h) in enumerate(zip([(-1.1, -.5), (-.42, .1), (.30, -.35), (1.05, .05), (1.7, -.5)], ['0 rie risa mira:cam', '0 senala risa mira:cam', '0 rie risa mira:cam', '0 boca risa mira:cam', '0 rie risa mira:cam']))],
    O(ruta=[(0, .5, -3.6, .42, .25, 0, .98, 26, -9), (.30, .30, -2.25, .55, .22, 0, 1.02, 27, -5), (1.0, .10, -2.02, .62, .2, 0, 1.02, 28, -2)], golpes=[(.28, .8)])),
 ('Y todos llevan', E_, 'pd alum0 fijo a=0', [*[al(i, x, -.75, '0 mano pillo mira:cam; 1.0 mano pillo mira:heroe') for i, x in enumerate((-1.75, -1.05, -.35, .35))], H(1.28, -1.05, '0 cae serio mira:izq; .75 atras susto mira:izq; 1.35 mejillas susto mira:cam')],
    O(obj=[M('lapiz', en=f'alum{i}', tam=.40, sube=.14, osc=5, pop=0) for i in range(4)], ruta=[(0, -1.95, -2.15, 1.05, -1.62, -.75, .93, 33, 6), (.8, -.60, -2.35, 1.05, -.40, -.75, .93, 31, 0), (1.5, .95, -2.55, 1.05, 1.02, -.95, .90, 33, -4), (2.1, 1.12, -2.40, 1.05, 1.18, -.98, .95, 36, -5)])),
 ('Solo quieres', E_, 'pp heroe fijo a=0', [H(0, -1.4, '0 mejillas triste mira:cam; .95 z:-.10 mejillas llora mira:cam; 1.25 z:-.45 mejillas susto; 1.75 z:-1.32 arriba susto'), *[al(i, x, y, '0 rie risa mira:heroe; 1.4 inclina susto mira:heroe') for i, (x, y) in enumerate([(-1.45, -.45), (-.75, .1), (.8, .1), (1.5, -.4)])]],
    O(obj=[dict(n='hoyo', w=(0, -1.4, .012), tam=.86, t0=.85, yaw=0)], fx=['cerca'], ruta=[(0, .30, -2.75, 1.12, 0, -1.4, 1.10, 33, 5), (.9, .10, -2.60, 1.20, 0, -1.4, 1.05, 34, 0), (1.7, -.10, -2.85, 1.75, 0, -1.35, .55, 31, -4), (2.9, -.15, -2.95, 2.25, 0, -1.40, .12, 31, -6)], golpes=[(1.15, .7)]))]

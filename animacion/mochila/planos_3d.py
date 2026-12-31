"""Muestra del principio: la mochila de 1000 kilos."""
import os, sys, math
_f = __file__; __file__ = os.path.join(os.path.dirname(os.path.abspath(_f)), '..', 'escuela2', 'x.py'); s2 = open(os.path.join(os.path.dirname(__file__), 'planos_3d.py')).read(); s2 = s2[:s2.index("P['01_0'] = [")]
sys.path.insert(0, os.path.dirname(os.path.abspath(_f))); exec(s2); __file__ = _f
import cosas; PERS, OBJS, CUARTOS = cosas.PERS, cosas.OBJS, cosas.CUARTOS
AM = 3; BO = 1.56   # BO: segundo del golpe dentro de su toma
LOMO = lambda q, tam=1.15, alto=.86, atras=.52, **k: dict(n='mochilon', lomo=q, tam=tam, alto=alto, atras=atras, pop=0, osc=2.5, **k)
PASO = [.47*k for k in (1, 2, 3)]
vuela = lambda i, x, y, h=.5, m='heroe': al(i, x, y, f'0 cae duda mira:{m}; {BO:.2f} arriba susto mira:{m}; {BO+.16:.2f} z:{h} arriba susto; {BO+.34:.2f} z:{h*.8:.2f} arriba susto; {BO+.56:.2f} z:0 agacha susto; {BO+.80:.2f} recto cae susto')
P['01_0'] = [
 ('', E_, 'pd cargado fijo a=0', [A('cargado', 0, .55, '0 inclina serio mira:cam', va=[(0, 0, .55), (2.6, 0, -.88)], modo='lento', fase=0.), al(0, -1.7, .2, '0 cae susto mira:cargado'), al(2, 1.75, .3, '0 cae susto mira:cargado'), al(5, 2.4, 1.2, '0 cae duda mira:cargado'), al(4, -2.5, 1.3, '0 cae duda mira:cargado')],
    R((0, .75, -3.5, .30, 0, .5, .72, 27, 0), (1.5, .38, -2.75, .34, 0, -.2, .78, 27, 0), fx=['aper'], golpes=[(t, .8) for t in PASO], polvo=[(t, (.1 if k % 2 else -.1), .55-.55*t, .9, 12) for k, t in enumerate(PASO)], obj=[LOMO('cargado')])),
 ('tu papá te hizo', 'salon', 'pd nino fijo a=0', [A('nino', -.35, -.6, '0 inclina susto yaw:22; .85 encoge triste yaw:12', parp=[]), A('papa', .75, -.1, '0 cae serio mira:nino; .85 cae pillo mira:cam')],
    R((0, -.55, -4.3, 1.02, .12, -.3, .84, 30, 0), (1.6, -.20, -3.85, .98, .12, -.3, .88, 30, 0), obj=[LOMO('nino', alto=.74, atras=.50)])),
 ('Nunca', 'salon', 'pp papa fijo a=0', [A('papa', 0, -.4, '0 dedo serio dice mira:cam', parp=[])],
    R((0, .10, -3.0, 1.22, .02, -.4, 1.36, 33, 0), (1.5, .04, -2.45, 1.28, .02, -.4, 1.40, 34, 0), fx=['cerca'])),
 ('Hoy', E_, 'pd heroe fijo a=0', [H(-.55, -.5, f'0 arriba pillo yaw:8; .96 senalad pillo yaw:20; {BO:.2f} atras susto yaw:40; {BO+.35:.2f} cae susto yaw:40'), vuela(0, -1.75, .2, .55), vuela(AM, 1.75, .25, .75), vuela(2, .15, 1.25, .5), vuela(5, -1.0, 1.35, .45), vuela(4, 1.15, 1.45, .6)],
    R((0, .20, -5.3, 1.05, -.15, -.2, 1.42, 30, 0), (BO-.1, .30, -4.75, .98, .10, -.2, 1.02, 30, 0), (BO+.5, .30, -4.75, 1.12, .12, -.2, .86, 30, 0), (2.5, .28, -4.60, 1.15, .12, -.2, .82, 30, 0), golpes=[(BO, 5.5)], polvo=[(BO, .55, -.55, 2.2, 42), (BO+.07, .55, -.55, 1.5, 24)],
      obj=[dict(n='mochilon', tam=1.25, pop=0, yaw=8, va=[(0, -.55, -.5, 2.10), (.18, -.55, -.5, 2.04), (.36, -.55, -.5, 2.12), (0.84, -.55, -.5, 2.08), (0.96, -.40, -.5, 2.22), (1.10, -.10, -.52, 2.32), (1.22, .16, -.53, 2.22), (1.36, .38, -.54, 1.88), (1.47, .50, -.55, 1.12), (BO, .55, -.55, .42)], rot=6), dict(n='crater', w=(.55, -.55, .03), tam=2.6, t0=BO, yaw=0)]+[dict(n='piedra', tam=.09+.02*(k % 3), t0=BO, t1=BO+.8, pop=0, gira=400, yaw=0, va=[(0, .55, -.6, .2), (.2, .55+.5*math.cos(k*.9), -.6+.4*math.sin(k*.9), 1.0+.2*(k % 3)), (.4, .55+math.cos(k*.9), -.6+.8*math.sin(k*.9), 1.25+.25*(k % 3)), (.6, .55+1.5*math.cos(k*.9), -.6+1.2*math.sin(k*.9), .9), (.8, .55+2*math.cos(k*.9), -.6+1.6*math.sin(k*.9), .05)]) for k in range(7)])),
 ('Bro', E_, 'pp alum3 fijo a=0', [al(AM, .10, -.9, '0 oferta susto dice yaw:-12; .75 inclina oferta susto dice yaw:-8'), H(-.66, -2.15, '0 cae yaw:158'), al(0, -1.2, 1.2, '0 mejillas susto mira:cam'), al(2, 1.4, 1.0, '0 mejillas susto mira:cam'), al(5, .75, 1.7, '0 cae susto mira:cam')],
    R((0, .02, -3.55, 1.18, -.02, -.9, 1.04, 36, 0), (1.6, .05, -3.10, 1.18, .02, -.9, 1.07, 36, 0), fx=['cerca'])),
 ('Mil', E_, 'pd alum0 fijo a=0', [al(0, -1.5, .7, '0 cae susto mira:suelo'), al(2, 1.5, .8, '0 cae susto mira:suelo'), al(5, .2, 1.5, '0 cae susto mira:suelo')],
    R((0, .15, -3.9, 1.35, 0, -.4, .52, 32, 0), (.45, .05, -2.75, .78, 0, -.5, .44, 36, 0), (1.6, .02, -2.45, .70, 0, -.5, .42, 37, 0), golpes=[(.45, 1.6)], obj=[dict(n='mochilon_kg', tam=1.25, pop=0, yaw=0, rot=5, w=(0, -.3, .50)), dict(n='crater', w=(0, -.3, .03), tam=2.6, pop=0, yaw=0)])),
 ('Papá', E_, 'pp heroe fijo a=0', [H(-.12, -1.4, '0 recto cae serio mira:cam; .07 cae susto; .26 cae serio; .36 cae susto', parp=[]), A('papa', .85, 1.0, '0 cae pillo mira:cam; .75 saluda feliz mira:cam', parp=[])],
    R((0, .06, -4.0, 1.18, .10, -1.2, 1.10, 34, 0), (.34, .03, -3.25, 1.20, .06, -1.3, 1.12, 36, 0), (1.5, .03, -3.08, 1.20, .07, -1.3, 1.13, 36, 0), golpes=[(.30, 1.2)], fx=[]))]

"""Prueba del principio de "¿Y si detuvieras el tiempo... pero tu crush siguiera moviéndose?" (guion: El secreto de Luna).   HISTORIA=luna_prueba IDIOMA=es CAMARA=2"""
from un import *
HAB = dict(L='L', p=('*P',)); TONO = dict(L=(4.4, .98), p=(-1.5, 1.28))
Q_ = 'quieto '; FILA = '*a0 -1.75 1.0 {0} | *a2 1.95 .9 {1} | *a5 .55 1.7 {2}'
PU = lambda x, y, c=None, z=.56, t=1.25: W('pupitre', x, y, z-.30, t, pop=0, yaw=0, **(dict(capa='c') if c else {}))
MES = [PU(-1.75, .55, 1), PU(1.95, .45, 1), PU(.55, 1.25, 1)]
ESC('aula')
CA_ = dict(sube=.27, pop=0, d=(0, -.09, 0)); AZ_ = M('crono_azul', 'h', .40, **CA_); RO_ = M('crono_rosa', 'L', .38, S='L', **CA_); PA = lambda *f, **k: dict(fx=['pausa', 'nitido', *f], **k)
PI = lambda x, y, z, t=.5: W('avion_azul', x, y, z, t, pop=0, yaw=0, rot=-14)
def AIRE(x, y, sem=0, n=8, ancho=1.9, z=(1.15, 2.35)):   # hojas y lapices parados en el aire alrededor de (x, y), sin tapar la cara
    import random; r = random.Random(sem); R = []
    for k in range(n): s = -1 if k % 2 else 1; R.append(W('lapi_azul' if k % 3 == 2 else 'hoja_azul', round(x+s*r.uniform(.80, ancho), 2), round(y+r.uniform(-.55, 1.5), 2), round(r.uniform(*z), 2), .26 if k % 3 == 2 else round(r.uniform(.24, .36), 2), pop=0, yaw=r.randint(-50, 50), rot=r.randint(-70, 70)))
    return R
def VUELA(n=9):   # el estornudo las levanta
    import random; r = random.Random(5); R = []
    for k in range(n): a = r.uniform(-1.6, 1.8); R.append(W('lapi' if k % 3 == 2 else 'hoja', 0, 0, 0, .26 if k % 3 == 2 else .32, pop=0, yaw=r.randint(-50, 50), rot=r.randint(-60, 60), gira=r.choice((-1, 1))*r.randint(60, 170), t0=.36, va=[(0, .10+a*.25, 1.75, 1.15), (.22, .10+a*.8, 1.55, round(r.uniform(1.4, 1.9), 2)), (1.2, .10+a*1.25, 1.35, round(r.uniform(1.7, 2.5), 2))]))
    return R
B('p', "¡Aaah...", 'at .10,1.5,1.22,4.6,31,1.3 in', '*P .10 2.2 mejillas susto yaw:10; .30 atras mejillas risa yaw:14 | *a0 -1.75 1.0 cae duda m:*P | *a2 1.95 .9 mejillas susto m:*P', [*MES[:2], W('avion', -1.6, .2, 1.7, .45, pop=0, yaw=0, osc=2, va=[(0, 1.9, -.2, 1.5), (1.4, -1.1, -.3, 2.0)])], s='gente 0', p=.30)
B('p', "aaah... aaaah...!", 'at .10,2.2,1.50,2.5,35,1.42 crash', '*P .10 2.2 mejillas atras risa yaw:12; .36 arriba inclina risa yaw:10', VUELA(), dict(fx=['nitido'], az=-10, golpes=[(.38, 2.2)]), s='fru .28;achis .36;papel .40;sube .05')
B('n', "Detienes", 'at -.34,-1.15,1.42,1.75,36,1.40 crash', 'h 0 -.9 dedo pillo m:cam nd | *a0 -1.75 1.0 cae duda quieto', [PU(0, -1.30), MES[0], AZ_], dict(fx=['crono']), s='tic .1', p=.12)
B('n', "el tiempo", 'at 0,-.9,1.16,3.2,33,1.2 out', 'h 0 -.9 dedo pillo m:cam nd | '+FILA.format('cae duda quieto', 'cae normal quieto', 'mejillas susto quieto'), [PU(0, -1.30), *MES, AZ_, *AIRE(0, .1, 3, 10)], dict(fx=['onda:.12', 'crono'], golpes=[(.12, 4.5)]), s='pausa .10;boom .12')
B('n', "|en plena clase", 'at 0,.1,1.05,4.6,29,1.30 orb', 'h 0 -.7 dedo feliz m:cam | *P .35 2.4 inclina risa m:der quieto | '+FILA.format('cae duda m:*P quieto', 'cae normal m:*P quieto', 'mejillas susto m:*P quieto'), [PU(0, -1.10), *MES, AZ_, PI(-.95, -.9, 1.75), *AIRE(0, .3, 7, 12, 2.4)], PA('crono'), p=.62)
B('n', "de matemáticas.", 'at -.20,-1.0,1.35,2.5,33,1.15 der', 'h .42 -.6 cae pillo m:izq | *a0 -1.75 1.0 cae duda m:*P quieto | *a5 1.5 1.7 mejillas susto quieto', [PU(.42, -1.02), MES[0], PI(-.55, -1.05, 1.42, .62), *AIRE(-.1, .4, 9, 7)], PA(az=8), s='fru .02')
B('n', "|El profesor se queda", 'at .45,2.2,1.42,3.3,33,1.45 orb', '*P .20 2.4 oferta inclina risa yaw:32 quieto | *a5 1.70 2.5 mejillas susto m:*P quieto', [W('gotas', .92, 1.95, 1.24, .72, pop=0, yaw=0, rot=4), W('tiza_azul', -.45, 1.9, 1.62, .30, pop=0, yaw=0, rot=35), *AIRE(.5, 2.0, 4, 8, 1.7, (1.6, 2.4))], PA(lat=1), s='fru 0', p=.16)
B('n', "a medio estornudo.", 'at .42,2.2,1.36,2.35,36,1.36 crash', '*P .20 2.4 oferta inclina risa yaw:32 quieto | *a5 1.70 2.5 mejillas susto m:*P quieto', [W('gotas', .92, 1.95, 1.24, .72, pop=0, yaw=0, rot=4), W('tiza_azul', -.45, 1.9, 1.62, .30, pop=0, yaw=0, rot=35), *AIRE(.5, 2.0, 4, 8, 1.7, (1.6, 2.4))], PA(az=14), s='latido .85;latido 1.45')
B('L', "Por fin...", 'at .22,-.8,1.16,2.95,35,1.2 in', 'h -.30 -1.0 cae pillo yaw:-8; .25 cae susto yaw:4 | L 1.45 -.35 cae pillo m:h vu:.4,.62 | *a0 -1.75 1.0 cae duda quieto | *a2 1.95 1.2 cae normal quieto', [PU(-.30, -1.42), MES[0], *AIRE(.1, .7, 11, 6, 1.9, (1.5, 2.3))], PA(), s='fru .05', p=1.05)
B('L', "esta vez sí", 'at .22,-.8,1.22,2.9,34,1.25 izq', 'L .05 -.8 muestra pillo m:cam | *a0 -1.75 1.0 cae duda quieto | *a5 1.35 1.6 mejillas susto quieto', [PU(.05, -1.20), MES[0], RO_, *AIRE(.1, .7, 12, 6)], PA('crono'), s='brillo .1')
B('L', "me recuerdas.", 'at .10,-.8,1.24,2.45,35,1.24 crash', 'L .05 -.8 cae feliz m:cam | *a0 -1.75 1.0 cae duda quieto | *a2 1.7 1.4 cae normal quieto', [MES[0], *AIRE(.1, .8, 13, 5)], PA(az=-12))
B('n', "Es Luna.", 'at .10,-.7,1.20,4.75,33,1.3 gol', 'h -.56 -1.15 dedo susto yaw:14; .5 dedo susto | L .72 -.55 muestra pillo yaw:-10; .9 muestra feliz yaw:-6 | *a0 -1.95 1.0 cae susto quieto | *a2 2.1 .9 cae normal quieto | *P .1 2.6 inclina risa m:der quieto', [PU(-.56, -1.55, t=1.15), PU(.78, -.95, t=1.15), MES[0], AZ_, RO_, PI(.05, 1.2, 2.0), *AIRE(.1, .9, 15, 10, 2.5, (1.5, 2.5))], PA('crono', golpes=[(.28, 2.0)]), s='boom .24;brillo .35', p=.30)

"""Efectos de «si tu crush te manda un mensaje a las 3 de la madrugada», sin musica.   LARGO=carpeta python sonidos.py"""
import os
A0 = os.path.dirname(os.path.abspath(__file__)); s = open(A0+'/../un-dollar/sonidos.py').read(); __file__ = os.path.join(A0, '..', 'un-dollar', 'sonidos.py')
exec(s[:s.index('n = 0\nfor p, ws')]); n = 0
i_ = s.index('def a(p, frase'); exec(s[i_:s.index('puerta = lambda')]); exec(s[s.index('puerta = lambda'):].split('\n')[0])
def grillo(d):   # grillos lejanos de fondo en las escenas de noche
    t = T(d); return no(np.sin(2*np.pi*4300*t)*np.maximum(0, np.sin(2*np.pi*27*t))**2*(np.sin(2*np.pi*.9*t) > .1))*np.minimum(1, t/.5)*np.minimum(1, (d-t)/.5)
def crujido(d=.5): t = T(d); return no(bp(ru(d), 180, 900)[:len(t)]*(np.sin(2*np.pi*np.cumsum(38+60*t/d)/sr) > .55)*np.hanning(len(t)))
def tecla(m, cada=.09): x = np.zeros(int((m*cada+.3)*sr)); [x.__setitem__(slice(q, q+len(k)), x[q:q+len(k)]+k) for k, q in ((tic()*R.uniform(.6, 1), int(i*cada*sr)) for i in range(m))]; return x
def fugaz(d=1.1): return barrido(d, 5200, 900, pico=.25)*.6+0*T(d)[:1]
def vibra(p, f, k=0, dt=.05): a(p, f, zumbido(.42), .15, dt, k); a(p, f, zumbido(.42), .15, dt+.55, k); a(p, f, aviso(), .12, dt+.02, k)
for p0, p1 in (('01_0', '01_0'), ('01_2', '03_3'), ('04_0', '04_1'), ('05_0', '06_2'), ('08_1', '08_1')): q0, q1 = TI[p0]['ini'], TI[p1]['fin']; pon(grillo(q1-q0), q0, .010)
[a('01_0', 'tres de la', tic(), .20, .4*i) for i in range(4)]; vibra('01_0', 'vibra'); a('01_0', 'corazón', latido(), .34, .1); a('01_0', 'es ella', brillo(.9, 18), .11); a('01_1', 'un lápiz', pop(), .15); a('01_1', 'nombre', brillo(.8, 16), .10); a('01_2', 'despierto', pop(), .15); a('01_2', 'dormir', latido(), .3, .1)
a('02_0', 'pánico', golpe(.6), .22); a('02_0', 'oso', golpe(.5), .22); pasos('02_0', 'la persigue', 8, .17, .13); pasos('02_0', 'das una', 12, .30, .13)
a('02_1', 'escribes', tecla(3), .22, 0, 0); a('02_1', 'escribes', tecla(9, .06), .20, 0, 1); a('02_1', 'escribes', tecla(14, .08), .22, 0, 2); [a('02_1', 'lo borras', fru(.35), .15, 0, k) for k in (0, 1, 2)]; a('02_1', 'muy loco', boing(), .14); a('02_1', 'abogado', ruido_sordo(), .24)
a('02_2', 'cuarenta', tecla(16, .06), .18); a('02_2', 'cero', ruido_sordo(), .22); a('02_2', 'perfecto', brillo(.9, 18), .10); a('02_2', 'hola', tecla(4), .22, -.2); a('02_2', 'y lo mandas', fru(.5), .20, .3)
a('03_0', 'una palomita', tic(), .30); a('03_0', 'dos palomitas', tic(), .30); a('03_0', 'dos palomitas', tic(), .30, .15); a('03_0', 'azules', brillo(.7, 16), .12); a('03_0', 'puntitos', pop(), .14); a('03_0', 'puntitos', pop(), .12, .16); a('03_0', 'puntitos', pop(), .10, .32); a('03_0', 'está escribiendo', tecla(8), .16)
[a('03_1', 'un minuto', tic(), .20, .3*i) for i in range(4)]; a('03_1', 'un libro', ruido_sordo(), .28, .1); a('03_1', 'desaparecen', pop(), .15); a('03_1', 'vuelven', pop(), .15); a('03_1', 'dejas', latido(), .3); a('03_2', 'en el cine', fru(), .15); a('03_2', 'vacaciones', splash(), .14); a('03_2', 'vacaciones', boing(), .10, .3); a('03_2', 'el perro también', boing(), .12)
a('03_3', 'roja', campana(420), .10); a('03_3', 'uno por ciento', alarma(), .06, .1, 0); a('03_3', 'uno por ciento', golpe(.6), .20, 0, 1)
pasos('04_0', 'sales de', 7, .32, .07); a('04_0', 'cruje', crujido(.5), .22, .1); a('04_0', 'más fuerte', crujido(.8), .32, .05); a('04_0', 'más fuerte', golpe(.4), .12, .1)
a('04_1', 'brillan', campana(260), .07); a('04_1', 'fantasma', barrido(.8, 300, 1400), .15); a('04_1', 'el gato', miau(), .09, .1); a('04_1', 'pisas', tic(), .3); a('04_1', 'pisas', golpe(.5), .28, .35); a('04_1', 'por dentro', latido(), .3); a('04_1', 'los ojos', boing(), .10); a('04_1', 'las orejas', boing(), .12)
a('04_2', 'el cargador', brillo(.8, 16), .10); a('04_2', 'lo conectas', tic(), .32); a('04_2', 'vivo', aviso(), .15); a('04_2', 'la luz', tic(), .4); a('04_2', 'la luz', golpe(.5), .20, .05); a('04_2', 'escondes', fru(), .18); a('04_2', 'plástico', pop(), .18, .1); pasos('04_2', 'se va', 5, .42, .13)
a('05_0', 'corazón', latido(), .32); pasos('05_0', 'vuelves', 6, .17, .11); vibra('05_0', 'vibra'); a('05_0', 'perdón', ruido_sordo(), .3); a('05_1', 'silencio', golpe(1.2), .22, .1); a('05_1', 'el gato', miau(), .06, .5); [a('05_1', 'adiós', fru(), .12, 0, k) for k in (0, 1, 2)]; a('05_1', 'te metes', tela(), .17, .2)
vibra('05_2', 'vibra'); vibra('05_2', 'vibra', 1); a('05_2', 'es broma', pop(), .16); a('05_2', 'te levantas', tela(), .13); pasos('05_2', 'te levantas', 4, .33, .13, dt=.2); a('05_2', 'no tonto', pop(), .15)
a('06_0', 'una luz', fugaz(1.3), .16); [a('06_0', w_, fugaz(.9), .12, 0, 0, pn) for w_, pn in (('y luego otra', -.4), ('y otra más', .4))]; [a('06_0', 'llueven estrellas', fugaz(.9), .10, .3*i, 0, (-1)**i*.5) for i in range(5)]; a('06_0', 'llueven estrellas', brillo(2.4, 40), .08); a('06_1', 'no quería', pop(), .15); a('06_1', 'el mismo', brillo(1.8, 24), .07)
a('06_2', 'me gustas', tecla(16, .08), .17, -.1); a('06_2', 'lo mandas', fru(.5), .20, .1); a('06_2', 'ay', golpe(.8), .28); a('06_2', 'no', latido(), .34)
a('07_0', 'al grupo', golpe(.7), .25); [a('07_0', 'visto por', pop(), .16, 0, k) for k in (0, 1, 2)]; [a('07_0', 'por qué están', aviso(), .07, .16*i, 0, (-1)**i*.4) for i in range(6)]; a('07_0', 'un corazón', brillo(.8, 16), .10)
pasos('07_1', 'a la mañana', 8, .48, .12); a('07_1', 'todos se ríen', gente(1.8, 26), .12); a('07_1', 'un lápiz', tic(), .2); a('07_1', 'tierra', ruido_sordo(), .25); pasos('07_2', 'llega', 5, .38, .13); a('07_2', 'silencio', latido(), .3); a('07_2', 'su bolsillo', tela(), .15); a('07_2', 'viejo', brillo(.9, 18), .11); a('07_2', 'propósito', golpe(.6), .2, .05)
a('07_3', 'sin palabras', latido(), .3); a('07_3', 'el sábado', brillo(1., 20), .10); a('07_3', 'hola', pop(), .20, .1); a('07_3', 'hola', gente(1.8, 22), .11, .3); a('07_3', 'hola', brillo(1.4, 30), .10, .3)
a('08_0', 'respira', tela(), .07); a('08_0', 'a quién', pop(), .16); [a('08_1', 'las tres', tic(), .20, .4*i) for i in range(3)]; vibra('08_1', 'vibra'); a('08_1', 'soy roberto', golpe(.8), .25); a('08_1', 'ya no', golpe(1.4), .30, .1)
exec(s[s.index('x = M[:N]'):])

"""Efectos de la prueba con dialogo.   LARGO=salida python sonidos.py"""
import os, json
A0 = os.path.dirname(os.path.abspath(__file__)); s = open(A0+'/../un-dollar/sonidos.py').read(); __file__ = os.path.join(A0, '..', 'un-dollar', 'sonidos.py')
D_ = os.environ['LARGO']; B_ = [q[1:] for q in json.load(open(D_+'/boca.json'))['partes']]
exec(s[:s.index('n = 0\nfor p, ws')]); n = 0
def w(x, t, g, pan=0.): pon(x, max(0, t), g, pan)
w(barrido(1.6, 260, 2400, pico=.35), 0, .28); w(brillo(1.2, 16), .05, .07); w(gente(4.0, 22), .1, .045); w(gente(6.0, 22), 4.0, .04)
[w(barrido(.28, 600, 3200, pico=.6), B_[i][0]-.14, .09) for i in (1, 2, 3)]; w(pop(), B_[1][0]+.02, .12); w(golpe(.8), B_[4][0]+.22, .26); w(barrido(.3, 500, 4200, pico=.7), B_[4][0]-.02, .20); w(barrido(.3, 600, 3800, pico=.6), B_[5][0]-.12, .16); w(golpe(.5), B_[5][0], .16); w(gente(1.6, 34), B_[6][0]+.1, .07); w(barrido(.25, 900, 300, pico=.5), B_[6][0]+.05, .16); w(golpe(.5), B_[6][0]+.45, .18)
exec(s[s.index('x = M[:N]'):])

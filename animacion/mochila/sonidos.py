"""Efectos de la muestra de la mochila.   LARGO=salida python sonidos.py"""
import os, json
A0 = os.path.dirname(os.path.abspath(__file__)); s = open(A0+'/../un-dollar/sonidos.py').read(); __file__ = os.path.join(A0, '..', 'un-dollar', 'sonidos.py')
D_ = os.environ['LARGO']; B_ = [q[1:] for q in json.load(open(D_+'/boca.json'))['partes']]
exec(s[:s.index('n = 0\nfor p, ws')]); n = 0
def w(x, t, g, pan=0.): pon(x, max(0, t), g, pan)
def trueno(d=1.8): t = T(d); k = no(np.cumsum(ru(d))[:len(t)]-np.convolve(np.cumsum(ru(d))[:len(t)], np.ones(2400)/2400, 'same')); return no(k*np.exp(-2.4*t)+.9*np.sin(2*np.pi*np.cumsum(75*np.exp(-2.2*t)+28)/sr)*np.exp(-2.6*t))
BO = B_[2][0]-.10+1.56; w(barrido(1.0, 260, 2000, pico=.35), 0, .16); w(gente(1.4, 14), .1, .03)
[w(golpe(.7), .47*k, .24) or w(trueno(.5), .47*k, .13) for k in (1, 2, 3)]
w(barrido(.25, 600, 3200, pico=.6), B_[1][0]-.14, .12); w(golpe(.6), B_[1][0], .16); w(barrido(.55, 1900, 260, pico=.75), BO-.55, .20); w(trueno(2.2), BO, .62); w(golpe(1.2), BO, .50); w(trueno(1.0), BO+.12, .30); [w(golpe(.25), BO+.55+.11*k, .10, (-1)**k*.5) for k in range(6)]; w(gente(1.2, 30), BO+.15, .10)
w(barrido(.25, 600, 3600, pico=.6), B_[3][0]-.13, .12); w(barrido(.4, 400, 3600, pico=.8), B_[4][0]-.08, .20); w(golpe(1.0), B_[4][0]+.35, .24); w(golpe(.9), B_[5][0]+.02, .26); w(golpe(1.4), B_[5][2-1]+.12, .24)
exec(s[s.index('x = M[:N]'):])

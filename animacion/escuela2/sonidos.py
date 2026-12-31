"""Sonido de la prueba: el tramo de la escuela del video del crush mas los efectos de la camara nueva.   ORIGEN=carpeta del crush LARGO=salida python sonidos.py"""
import os, json
A0 = os.path.dirname(os.path.abspath(__file__)); s = open(A0+'/../un-dollar/sonidos.py').read(); __file__ = os.path.join(A0, '..', 'un-dollar', 'sonidos.py')
O_ = os.environ['ORIGEN']; D_ = os.environ['LARGO']; import soundfile as sf, numpy as np
a, sr_ = sf.read(O_+'/mezcla0.wav'); t0 = json.load(open(O_+'/tiempos.json'))['p']['07_1']; i0 = int((t0['ini']-.35)*sr_); a = a[i0:i0+int(10.4*sr_)].copy(); g = np.ones(len(a)); g[int((t0['fin']-t0['ini']+.35+.12)*sr_):] = 0; g = np.convolve(g, np.ones(2400)/2400, 'same'); sf.write(D_+'/narracion.wav', (a*g[:, None])[:, 0], sr_)
exec(s[:s.index('n = 0\nfor p, ws')]); n = 0
def w(x, t, g, pan=0.): pon(x, max(0, t), g, pan)
w(barrido(1.5, 300, 2600, pico=.35), .0, .30); w(brillo(1.2, 16), .05, .07); w(gente(3.2, 22), .1, .05); w(barrido(.35, 600, 3800, pico=.6), 3.62, .24); w(golpe(.5), 3.88, .22); w(barrido(.35, 600, 4200, pico=.7), 4.58, .28); w(golpe(.6), 5.10, .26); w(gente(2.0, 34), 5.0, .10); w(barrido(1.0, 400, 2400, pico=.5), 5.7, .17)
w(pop(), 6.6, .14); w(golpe(.8), 8.75, .30); t = T(1.1); w(no(np.sin(2*np.pi*np.cumsum(760*np.exp(-1.5*t)+30*np.sin(2*np.pi*7*t))/sr))*np.minimum(1, t/.03)*np.minimum(1, (1.1-t)/.15), 8.85, .13); w(pop(), 9.85, .22)
exec(s[s.index('x = M[:N]'):])

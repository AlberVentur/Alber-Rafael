"""Sonido de la prueba: el tramo de la escuela del video del crush mas los efectos de la camara nueva.   ORIGEN=carpeta del crush LARGO=salida python sonidos.py"""
import os, json
A0 = os.path.dirname(os.path.abspath(__file__)); s = open(A0+'/../un-dollar/sonidos.py').read(); __file__ = os.path.join(A0, '..', 'un-dollar', 'sonidos.py')
O_ = os.environ['ORIGEN']; D_ = os.environ['LARGO']; import soundfile as sf, numpy as np
v_, sr0 = sf.read(D_+'/voz_nueva.wav'); T_ = json.load(open(D_+'/tiempos.json')); sr_ = 48000; q_ = np.interp(np.arange(0, len(v_), sr0/sr_), np.arange(len(v_)), v_); a = np.zeros(int(T_['total']*sr_)); i0 = int(T_['p']['01_0']['ini']*sr_); a[i0:i0+len(q_)] = q_[:len(a)-i0]*.9; sf.write(D_+'/narracion.wav', a, sr_)
exec(s[:s.index('n = 0\nfor p, ws')]); n = 0
def w(x, t, g, pan=0.): pon(x, max(0, t), g, pan)
w(barrido(1.9, 260, 2400, pico=.35), .0, .30); w(brillo(1.2, 16), .05, .07); w(gente(4.0, 22), .1, .05)
w(barrido(.30, 600, 3200, pico=.6), 2.28, .10); w(barrido(.30, 600, 3600, pico=.6), 4.12, .14); w(golpe(.5), 4.28, .18); w(gente(1.9, 34), 5.40, .10); w(golpe(.5), 5.43, .18); w(barrido(.5, 500, 2600, pico=.5), 6.10, .16)
[w(pop(), 6.24+.16*i, .07, -.5+.25*i) for i in range(5)]; w(barrido(.45, 1800, 400, pico=.5), 7.0, .14); w(golpe(.5), 8.39, .16); w(golpe(.9), 9.06, .30); t = T(.9); w(no(np.sin(2*np.pi*np.cumsum(820*np.exp(-1.7*t)+30*np.sin(2*np.pi*7*t))/sr))*np.minimum(1, t/.03)*np.minimum(1, (.9-t)/.15), 9.25, .12); w(pop(), 10.12, .20)
exec(s[s.index('x = M[:N]'):])

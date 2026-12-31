"""Voz + efectos de la apertura.   LARGO=carpeta python apertura_sonido.py salida.wav"""
import os, sys; A = os.path.dirname(os.path.abspath(__file__)); G_ = open(A+'/sonidos.py').read(); exec(G_[:G_.index('TI = json')].replace('os.path.abspath(__file__)', "A+'/x'")); exec('\n'.join(l for l in G_.split('\n') if l.startswith(('def ', 'clng', 'gnl')) and not l.startswith(('def en', 'def a(', 'def pasos'))))
T0 = 1.12; TF = 12.0; v = v if v.ndim == 1 else v[:, 0]; v = v[int(T0*sr):int((T0+TF)*sr)].copy(); v[-int(.25*sr):] *= np.linspace(1, 0, int(.25*sr)); N = len(v); M = np.zeros((N, 2), np.float32); T_ = json.load(open(A+'/t.json'))['t']
pon(barrido(.5, 400, 1600), .0, .10); pon(tela(), .15, .10); pon(tela(), 1.36, .12); pon(barrido(.35, 400, 1500), 1.42, .12)
t = T_[1]; pon(paso(.8), t+.33, .42); pon(moneda(), t+.45, .26); pon(barrido(.5, 900, 2600), t+.45, .06); pon(moneda(1.05), t+1.36, .15); pon(pop(), t+1.36, .08)
t = T_[2]; pon(barrido(.4, 500, 3800, pico=.6), t-.18, .30); d = T_[3]-t; x = bp(ru(d), 300, 2000); pon(no(x)*np.sin(np.pi*np.arange(len(x))/len(x))**.5, t, .09)
for i in range(int(d/.133)): pon(paso(R.uniform(.9, 1.2)), t+i*.133, .20, .5*np.sin(i)); pon(moneda(R.uniform(.92, 1.12)), t+.04+i*.133, .11, .6*np.sin(i*.8))
t = T_[3]; pon(barrido(.4, 3200, 500, pico=.25), t-.05, .30); pon(no(bp(ru(.35), 700, 3000)*np.linspace(1, 0, int(.35*sr))**1.5), t+.05, .10)
for i in range(4): pon(paso(1.), t+.52+.21*i, .16); pon(moneda(R.uniform(.9, 1.1)), t+.58+.18*i, .09, R.uniform(-.4, .4))
t = T_[4]; pon(barrido(.35, 600, 3000, pico=.7), t-.02, .20); pon(lluvia_monedas(1.1, 26), t+.12, .15)
t = T_[5]; pon(barrido(.55, 1800, 400, pico=.4), t+.78, .22); pon(latido(), t+.42, .26)
t = T_[6]; pon(golpe(1.3), t, .30); [pon(ruido_sordo(), t+q, .16, p) for q, p in ((.75, -.4), (1.12, .3), (1.5, -.2), (1.9, .5))]; pon(lp(gente(2.4, 9), 1500), t+.1, .05)
e = np.sqrt(np.convolve(v**2, np.ones(4800)/4800, 'same')); y = np.stack([v, v], 1)+M*1.5*(1-.30*np.clip(e/.12, 0, 1))[:, None]; sf.write(sys.argv[1], y*min(1, .89/abs(y).max()), sr); print(len(y)/sr, abs(y).max())

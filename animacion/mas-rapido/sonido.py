"""Banda sonora completa sintetizada: musica por escena, ambiente y sonido de cada objeto o gesto, bajo la voz."""
import numpy as np, json, os, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
R_ = os.environ.get('LARGO', '/tmp/claude-0/s/458786104243/scratchpad/largo')+'/'; sr = 48000; R = np.random.default_rng(5); P = json.load(open(R_+'planos.json')); v, _ = sf.read(R_+'narracion.wav'); N = len(v); M = np.zeros((N, 2), np.float32); MU = np.zeros((N, 2), np.float32)
T = lambda d: np.arange(int(d*sr))/sr
def pon(x, t, g=1, pan=0, B=None):
    B = M if B is None else B; i = int(t*sr)
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, N-i)]; B[i:i+len(x), 0] += x*g*np.sqrt((1-pan)/2)*1.41; B[i:i+len(x), 1] += x*g*np.sqrt((1+pan)/2)*1.41
fl = lambda x, a, t, o=2: sosfilt(butter(o, a, t, fs=sr, output='sos'), x)
bp = lambda x, a, b, o=2: fl(x, [a, b], 'band', o); lp = lambda x, a: fl(x, a, 'low'); ru = lambda d: R.standard_normal(int(d*sr)); no = lambda x: x/(abs(x).max()+1e-9)
def barrido(d, f0, f1, q=.35, pico=.5):
    x = ru(d); y = np.zeros_like(x); n = 512; w = np.hanning(2*n)
    for i in range(0, len(x)-2*n, n): k = i/len(x); f = f0*(f1/f0)**k; X = np.fft.rfft(x[i:i+2*n]*w); F = np.fft.rfftfreq(2*n, 1/sr); y[i:i+2*n] += np.fft.irfft(X*np.exp(-(np.log((F+1)/f)/q)**2))
    k = np.linspace(0, 1, len(y)); return no(y*np.where(k < pico, (k/pico)**2, ((1-k)/(1-pico))**1.6))
def paso(p): t = T(.11); return no(np.sin(2*np.pi*(95*p*t-180*t*t))*np.exp(-t*42)+.55*bp(ru(.11), 900, 3800)*np.exp(-t*75))
def golpe(d=.9): t = T(d); return no(np.sin(2*np.pi*(48*t+26*(1-np.exp(-t*14))/14*2))*np.exp(-t*5)+.25*lp(ru(d), 500)*np.exp(-t*22))
def metal(f, d=1.1): t = T(d); return no(sum(a*np.sin(2*np.pi*f*r*t+i)*np.exp(-t*k) for i, (r, a, k) in enumerate(((1, 1, 6), (2.76, .7, 9), (5.4, .45, 14), (8.9, .3, 22)))))
def brillo(d, n, al=(1800, 6500)):
    x = np.zeros(int(d*sr))
    for _ in range(n): t0 = R.uniform(0, d*.8); t = T(min(.35, d-t0)); y = np.sin(2*np.pi*R.uniform(*al)*t)*np.exp(-t*R.uniform(12, 28))*R.uniform(.3, 1); i = int(t0*sr); x[i:i+len(y)] += y[:len(x)-i]
    a = bp(ru(d), 3000, 9000)*np.linspace(0, 1, len(x))**.6*np.linspace(1, 0, len(x))**.7; return no(no(x)+.5*no(a))
def grito(f0, d, V): t = T(d); f = f0*(1+.22*np.sin(np.pi*np.minimum(1, t/d*1.15)))*(1+.012*np.sin(2*np.pi*6*t+R.uniform(0, 6))); s = 2*((np.cumsum(f)/sr) % 1)-1+.25*R.standard_normal(len(t)); return no(sum(g*bp(s, c*.86, c*1.14, 1) for c, g in V)*np.minimum(1, t/.07)*np.minimum(1, (d-t)/.35))
def gente(d, n):
    x = np.zeros(int(d*sr)); V = [((560, 1), (1850, .6), (2600, .3)), ((720, 1), (1250, .7), (2600, .3)), ((430, 1), (2100, .6), (2900, .3))]
    for i in range(n): q = R.uniform(.7, 1.3); t0 = R.uniform(0, max(.05, d-q)); y = grito(R.choice([R.uniform(190, 260), R.uniform(270, 400)]), min(q, d-t0), V[i % 3]); k = int(t0*sr); x[k:k+len(y)] += y[:len(x)-k]*R.uniform(.4, 1)
    for i in range(int(d*n*1.6)): y = bp(ru(.05), 900, 2800)*np.exp(-T(.05)*110); k = int(R.uniform(0, d-.06)*sr); x[k:k+len(y)] += no(y)*R.uniform(.25, .7)
    return no(x+.05*fftconvolve(x, ru(.5)*np.exp(-T(.5)*11))[:len(x)])
def pop(): t = T(.12); return np.sin(2*np.pi*(420*t+2600*t*t))*np.exp(-t*32)
def boing(): t = T(.55); return np.sin(2*np.pi*(190*t+22*np.sin(2*np.pi*11*t)/11*2))*np.exp(-t*7)
def papel(): t = T(.28); return no(bp(ru(.28), 2200, 9000)*np.exp(-((t-.09)/.05)**2)+.6*bp(ru(.28), 1500, 6000)*np.exp(-((t-.19)/.03)**2))
def tic(): t = T(.05); return no(np.sin(2*np.pi*3100*t)*np.exp(-t*130)+.5*bp(ru(.05), 2500, 8000)*np.exp(-t*160))
def splash(): t = T(.45); return no(bp(ru(.45), 250, 1800)*np.exp(-t*13)+.5*np.sin(2*np.pi*(260*t-190*t*t))*np.exp(-t*12))
def alarma(): t = T(1.1); return no((np.sign(np.sin(2*np.pi*13*t))*.5+.5)*(np.sin(2*np.pi*2100*t)+.7*np.sin(2*np.pi*2730*t))*np.minimum(1, (1.1-t)/.05))
def motor(d): t = T(d); s = 2*((52*t+.6*np.sin(2*np.pi*.4*t)) % 1)-1; return no(lp(s+.35*ru(d)[:len(t)], 420)*np.sin(np.pi*t/d)**.7)
def bocina(): t = T(.5); return no(sum(np.sign(np.sin(2*np.pi*f*t)) for f in (392, 494)))*np.minimum(1, t/.02)*np.minimum(1, (.5-t)/.08)
def miau(): t = T(.75); f = 520+330*np.sin(np.pi*t/.75)**1.5; s = 2*((np.cumsum(f)/sr) % 1)-1; return no((bp(s, 700, 1500)+.5*bp(s, 2200, 3300))*np.sin(np.pi*t/.75))
def silbato(): t = T(.55); return no(np.sin(2*np.pi*(2350*t+60*np.sin(2*np.pi*26*t)/26))+.25*bp(ru(.55), 1800, 4000))*np.minimum(1, t/.02)*np.minimum(1, (.55-t)/.06)
def disparo(): t = T(.8); return no(ru(.8)*np.exp(-t*30)+.8*lp(ru(.8), 900)*np.exp(-t*8))
def tela(): t = T(.22); r = bp(ru(.22), 1500, 9000)*np.exp(-t*24)*(1+.8*np.sign(np.sin(2*np.pi*70*t))); return no(r)
def latido(): t = T(.4); return no(np.sin(2*np.pi*(62*t-40*t*t))*np.exp(-t*20)+np.roll(np.sin(2*np.pi*(58*t-40*t*t))*np.exp(-t*20), int(.17*sr))*.7*(t > .17))
OBJ = dict(despertador=(alarma, .16), llave=(lambda: metal(2600, .7), .30), crono3=(tic, .7), crono2=(tic, .7), cronov=(tic, .5), cuad1=(papel, .5), cuad2=(papel, .5), cuad3=(papel, .5), cuad4=(papel, .5), cuad5=(papel, .35), purin=(splash, .55), banana=(boing, .40), medalla=(lambda: metal(2300), .24), medteo=(lambda: metal(1900, 1.6), .28), medthe=(lambda: metal(1700, 1.4), .26), mednada=(lambda: metal(1500, 1.4), .22), taza=(lambda: metal(3300, .6), .22), gato=(miau, .22), gato2=(miau, .14), gato3=(miau, .24), basket=(golpe, .32), sandwich=(boing, .22), palma=(papel, .2), palma2=(golpe, .25), feutre=(lambda: no(bp(ru(.7), 3000, 7000)*(1+np.sin(2*np.pi*7*T(.7)))), .14), saucisse=(lambda: no(bp(ru(.9), 2500, 9000)*(R.random(int(.9*sr)) > .55)), .10), cartel=(papel, .45), gota=(lambda: np.sin(2*np.pi*(900*T(.12)+4000*T(.12)**2))*np.exp(-T(.12)*30), .16), orteil=(latido, .5), ficha=(papel, .35), lupa=(pop, .3), micro=(lambda: no(bp(ru(.12), 300, 2500)), .10), cinta=(tela, .5))
PIE = dict(corre=4, corresusto=4, correfeliz=4, correh=8, comecorre=8, trota=5, camina=7, duermecorre=6, lento=10)
SP = [gente(4.0, 34) for _ in range(3)]; ult = -9
for d in P:
    t0 = d['f0']/30; du = d['n']/30; g = d['fx']; cap = int(d['id'][:2])
    if d['barre']: pon(barrido(.42, 500, 3800, pico=.62), t0-.26, .42, R.uniform(-.3, .3))
    if d['cam'] == 'golpe': pon(golpe(.6), t0+d['tc'], .30); pon(barrido(.3, 900, 3000, pico=.8), t0+d['tc']-.22, .18)
    if d['vel'] and abs(d['vel']) >= 3: x = bp(ru(du), 250, 1300+80*min(12, abs(d['vel']))); pon(no(x*np.minimum(1, T(du)[:len(x)]/.1)*np.minimum(1, (du-T(du)[:len(x)])/.12)), t0, .07+.010*min(12, abs(d['vel'])))
    for a in d['act'][:2]:
        if a in PIE:
            for i, s in enumerate(np.arange(.05, du, PIE[a]/15)): pon(paso(R.uniform(.85, 1.15)), t0+s, .26 if a != 'camina' else .15, .1*(-1)**i)
        if a in ('susto', 'manosusto') and a == d['act'][0]: pon(latido(), t0+.1, .34); pon(latido(), t0+.95, .26) if du > 1.6 else 0
        if a == 'aplaude' and 'fiesta' not in d['act']:
            for s in np.arange(0, du, .27): pon(no(bp(ru(.05), 900, 2800)*np.exp(-T(.05)*110)), t0+s, .12)
        if a == 'salto': pon(boing(), t0, .3)
    n = d['act'].count('fiesta')
    if n >= 3 or '+pub' in d['lam']:   # publico
        x = SP[d['f0'] % 3]; k = int(min(du+.25, 4)*sr); y = x[:k]*np.minimum(1, np.arange(k)/sr/.12)*np.minimum(1, (k-np.arange(k))/sr/.35); pon(y if '+pub' not in d['lam'] or n >= 3 else lp(y, 2200), t0-.05, .17 if '+pub' not in d['lam'] else .11)
    for q in d['borra']: pon(brillo(min(1.6, max(.5, q[3])), 46), t0+max(0, q[0]), .22, .1)
    vistos = set()
    for o, a, _ in d['obj']:
        if o in OBJ and (o, round(a, 1)) not in vistos: vistos.add((o, round(a, 1))); f_, k = OBJ[o]; pon(f_(), t0+a+.03, k)
        elif o == 'bus': pon(motor(min(du, 4)), t0, .26); pon(bocina(), t0+.3, .07)
        elif _ and o not in vistos: vistos.add(o); pon(pop(), t0+a, .3)
    for f in g:
        nm, *w = f.split(':'); a = float(w[0]) if w else 0
        if nm == 'flash': pon(barrido(.25, 5000, 900, pico=.1), t0+a, .24)
        elif nm == 'gris' and du > .4: t = T(du); x = (np.sin(2*np.pi*110*t)+.6*np.sin(2*np.pi*165.4*t)+.4*np.sin(2*np.pi*220.8*t))*np.minimum(1, t/.2)*np.minimum(1, (du-t)/.2); pon(x/2, t0, .045)
        elif nm == 'lluvia': [pon(OBJ['gota'][0](), t0+s, .10, R.uniform(-.6, .6)) for s in R.uniform(0, du, 4)]
        elif nm == 'luz': pon(brillo(min(2.2, du), 40, (900, 3600)), t0, .16)
    if d['id'] == '06_2_0': pon(silbato(), t0-.35, .28)
    if d['id'] == '14_0_0': pon(disparo(), t0-.05, .6)
    if d['id'] == '14_2_3': pon(tela(), t0+.5, .55)
# ---------------- musica: pequena orquesta sintetica, un caracter por capitulo
nota = lambda n: 440*2**((n-69)/12)
def cuerda(n, d=.5): t = T(d); f = nota(n); return sum(np.sin(2*np.pi*f*k*t)*a*np.exp(-t*(7+3*k)) for k, a in ((1, 1), (2, .45), (3, .22), (4, .1)))*np.minimum(1, t/.004)
def marimba(n, d=.5): t = T(d); f = nota(n); return (np.sin(2*np.pi*f*t)*np.exp(-t*9)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*26))*np.minimum(1, t/.002)
def colchon(ns, d): t = T(d); e = np.minimum(1, t/.6)*np.minimum(1, (d-t)/.7); return sum(np.sin(2*np.pi*nota(n)*t*(1+.0015*k)+.3*np.sin(2*np.pi*4.5*t+k)) for n in ns for k in (-1, 1))/len(ns)/2*e
def bajo(n, d=.45): t = T(d); return np.sin(2*np.pi*nota(n)*t)*np.exp(-t*4)*np.minimum(1, t/.006)
def bombo(): t = T(.25); return np.sin(2*np.pi*(50*t+3*(1-np.exp(-t*40))))*np.exp(-t*14)
def plato(): return bp(ru(.06), 6000, 12000)*np.exp(-T(.06)*70)
MAY = [(48, (60, 64, 67)), (45, (57, 60, 64)), (41, (57, 60, 65)), (43, (59, 62, 67))]; MEN = [(45, (57, 60, 64)), (41, (57, 60, 65)), (38, (57, 62, 65)), (40, (56, 59, 64))]; TRI = [(45, (57, 60, 64)), (48, (55, 60, 64)), (41, (53, 57, 60)), (43, (55, 59, 62))]
EST = {1: ('comico', MAY, 126), 2: ('comico', MAY, 118), 3: ('misterio', MEN, 96), 4: ('misterio', MEN, 92), 5: ('comico', MAY, 108), 6: ('accion', MEN, 144), 7: ('triste', TRI, 76), 8: ('misterio', MEN, 112), 9: ('comico', MAY, 138), 10: ('misterio', MEN, 88), 11: ('accion', MEN, 128), 12: ('triste', TRI, 80), 13: ('comico', MAY, 124), 14: ('accion', TRI, 148), 15: ('feliz', MAY, 104)}
ini = {}
for d in P: ini.setdefault(int(d['id'][:2]), d['f0']/30)
C = sorted(ini); fin = {c: (ini[C[i+1]] if i+1 < len(C) else N/sr) for i, c in enumerate(C)}
for c in C:
    m, A, bpm = EST[c]; q = 60/bpm; t = ini[c]+.05; i = 0; rn = np.random.default_rng(c); BU = np.zeros((N, 2), np.float32)
    while t < fin[c]-.2:
        b, ac = A[(i//8) % 4]; e = i % 8
        if m in ('comico', 'feliz'):
            if e % 2 == 0: pon(cuerda(b-(0 if e % 4 == 0 else 5) if e % 4 == 0 else b+7-12*(b > 45)), t, .5, -.2, BU)
            else: [pon(cuerda(n, .3), t, .16, .2, BU) for n in ac]
            if rn.random() < .55: pon(marimba(ac[rn.integers(3)]+12*rn.integers(1, 3)), t, .22, .35, BU)
            if e in (2, 6): pon(plato(), t, .10, .1, BU)
            if m == 'feliz' and e == 0: pon(colchon(ac, q*4.2), t, .20, 0, BU)
        elif m == 'accion':
            pon(bajo(b-12 if b > 43 else b, .3), t, .50, 0, BU); pon(cuerda(ac[i % 3]+(12 if e > 3 else 0), .25), t, .22, .25, BU)
            if e % 4 == 0: pon(bombo(), t, .7, 0, BU)
            if e % 2: pon(plato(), t, .16, -.2, BU)
            if e == 0: pon(colchon([n-12 for n in ac], q*4.1), t, .22, 0, BU)
        elif m == 'misterio':
            if e == 0: pon(colchon([b]+list(ac), q*4.3), t, .28, 0, BU); pon(bajo(b, 1.2), t, .45, 0, BU)
            if e in (1, 4, 6) and rn.random() < .75: pon(marimba(ac[(i//2) % 3]+12), t, .24, .3*(-1)**e, BU)
        else:
            if e == 0: pon(colchon([b]+list(ac), q*4.4), t, .34, 0, BU)
            pon(cuerda(([b+12]+list(ac)+[ac[1]+12, ac[2], ac[1], ac[0]])[e], 1.0), t, .24, .15*(-1)**e, BU)
        t += q/2; i += 1
    a, z = int(ini[c]*sr), int(min(N/sr, fin[c]+.3)*sr); x = BU[a:z]; x = x/(np.sqrt((x**2).mean())+1e-9)*.055; k = min(len(x)//3, int(.8*sr)); x[:int(.03*sr)] *= np.linspace(0, 1, int(.03*sr))[:, None]; x[-k:] *= np.linspace(1, 0, k)[:, None]; MU[a:z] += x
# silencio dramatico en la meta y al cruzar el tiempo
for d in P:
    if d['id'] in ('11_2_3', '11_2_4', '14_3_0', '08_0_2', '06_4_1', '15_4_6'): a = int(d['f0']/30*sr); b = a+int(d['n']/30*sr); MU[a:b] *= .15
ir = ru(1.1)*np.exp(-T(1.1)*6); MU = MU+.10*np.stack([fftconvolve(MU[:, c], ir)[:N] for c in (0, 1)], 1)/np.sqrt((ir**2).sum())
e = np.sqrt(lp(v**2, 5).clip(0)); e = np.minimum(1, e/.05)
O = np.tanh(M*.9)*(1-.45*e)[:, None]*.72+MU*(1-.48*e)[:, None]*.85+v[:, None]*.95; O = np.tanh(O*1.05)*.93; k = int(.6*sr); O[-k:] *= np.linspace(1, 0, k)[:, None]; sf.write(R_+'mezcla0.wav', O, sr)
os.system(f'ffmpeg -v error -y -i {R_}mezcla0.wav -af loudnorm=I=-15:TP=-1.2:LRA=11 -ar 48000 {R_}mezcla.wav'); f = O-v[:, None]*.95; q = e > .8; print('voz sobre efectos dB', round(20*np.log10(np.sqrt((v[q]**2).mean())*.95/np.sqrt((f[q]**2).mean())), 1), 'dur', round(N/sr, 1))

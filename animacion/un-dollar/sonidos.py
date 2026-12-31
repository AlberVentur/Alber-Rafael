"""Efectos del video del dolar, colocados sobre las palabras de la narracion (sin musica).   LARGO=carpeta python sonidos.py"""
import os, re, json, numpy as np, soundfile as sf
A = os.path.dirname(os.path.abspath(__file__)); D = os.environ['LARGO']+'/'; sr = 48000
F = open(A+'/../mas-rapido/sonido.py').read(); v, _ = sf.read(D+'narracion.wav'); N = len(v); M = np.zeros((N, 2), np.float32)
i = F.index('R_ = '); j = F.index('T = lambda d'); k = F.index('OBJ = dict'); R = np.random.default_rng(5); exec(F[:i].split('"""')[2]+F[j:k])   # solo los sintetizadores
TI = json.load(open(D+'tiempos.json'))['p']; TX = json.load(open(D+'voz/texto.json')); nz = lambda s: re.sub(r'[^\wàâäéèêëîïôöùûüçœ]+', ' ', s.lower()).split()
W = {p: list(zip(nz(TX[p]), TI[p]['w'])) for p in TX}; malos = []
for p in W: assert len(nz(TX[p])) == len(TI[p]['w']), p
def en(p, frase, n=0):
    """segundo en que empieza la aparicion n de la frase dentro del parrafo p."""
    f = nz(frase); w = [x for x, _ in W[p]]; h = [q for q in range(len(w)) if w[q:q+len(f)] == f]
    if len(h) <= n: malos.append((p, frase, n)); return None
    return W[p][h[n]][1]
def moneda(k=1.): t = T(.55); return no(sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*d) for f, a, d in ((2637, .5, 30), (3520, 1, 8), (7040, .3, 14), (9400, .15, 20))))
def lluvia_monedas(d, n): x = np.zeros(int(d*sr)+sr); [x.__setitem__(slice(q, q+int(.55*sr)), x[q:q+int(.55*sr)]+moneda(R.uniform(.8, 1.25))[:int(.55*sr)]*R.uniform(.2, 1)) for q in (R.uniform(0, d, n)*sr).astype(int)]; return no(x)
def lluvia(d): t = T(d); x = bp(ru(d), 1200, 8000)[:len(t)]; return no(x)*np.minimum(1, t/.8)*np.minimum(1, (d-t)/1.2)
def ruido_sordo(d=.3): t = T(d); return no(np.sin(2*np.pi*(90*t-70*t*t))*np.exp(-t*16)+.4*lp(ru(d), 700)*np.exp(-t*30))
def campana(f=520): t = T(2.4); return no(sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*q) for r, a, q in ((.5, .7, 1.2), (1, 1, 1.6), (1.19, .6, 2), (1.56, .4, 2.6), (2, .5, 3), (2.7, .25, 4.5))))
def chirrido(d): t = T(d); return no(np.sin(2*np.pi*np.cumsum(1500+500*np.sin(2*np.pi*1.7*t))/sr)*np.maximum(0, np.sin(2*np.pi*1.7*t))**2)
clng = lambda: moneda(R.uniform(.97, 1.03)); gnl = lambda: moneda(1.)[::-1]*.9
def aviso():   # notificacion del celular: dos notas limpias
    t = T(.7); return no(sum(np.where(t > d, np.sin(2*np.pi*f*(t-d))*np.exp(-(t-d)*9), 0)+.3*np.where(t > d, np.sin(4*np.pi*f*(t-d))*np.exp(-(t-d)*14), 0) for f, d in ((1175, 0), (1760, .11))))
def zumbido(d=.45): t = T(d); return no(np.sign(np.sin(2*np.pi*155*t))*.4+np.sin(2*np.pi*155*t))*np.minimum(1, t/.02)*np.minimum(1, (d-t)/.04)*(.75+.25*np.sin(2*np.pi*24*t))
def alarma(): return np.concatenate([np.concatenate([no(np.sin(2*np.pi*2093*T(.075))*np.hanning(len(T(.075)))), np.zeros(int(.045*sr))]) for _ in range(9)])
n = 0
for p, ws in W.items():   # cada cling y cada gnilc que dice el narrador; el sonido entra justo despues de la palabra
    for q, t in ws:
        if q in ('cling', 'clings'): pon(clng(), t+.20, .16, R.uniform(-.3, .3)); n += 1
        if q == 'ding': pon(aviso(), t+.16, .17); pon(zumbido(.32), t+.18, .05)
        if q == 'gnilc': pon(gnl(), t-.20, .16, R.uniform(-.3, .3)); n += 1
def a(p, frase, x, g, dt=0, k=0, pan=0):
    t = en(p, frase, k)
    if t is not None: pon(x, t+dt, g, pan)
def pasos(p, frase, m, cada, g=.15, con=None, dt=0):
    t = en(p, frase)
    if t is not None:
        for i in range(m): pon(paso(R.uniform(.88, 1.12)), t+dt+i*cada, g, .1*(-1)**i); con and pon(con(), t+dt+i*cada+.04, .07, R.uniform(-.4, .4))
puerta = lambda: ruido_sordo(.35); fru = lambda d=.4: barrido(d, 500, 3500)
pasos('01_0', 'mille pas', 14, .10, .14, clng); a('01_0', 'riche', lluvia_monedas(1.0, 30), .12, .1); a('01_0', 'retournes', fru(), .2); a('01_0', 'assise', gente(1.6, 10), .05)
a('01_1', 'réveil', alarma(), .13, .25); a('01_1', 'au pied', pop(), .15); a('01_3', 'lèves', tela(), .15); pasos('01_3', 'premier pas', 1, .3, .22, dt=.35); a('01_3', 'téléphone', zumbido(.5), .12, .1); a('01_3', 'reçu un dollar', aviso(), .10, .1); pasos('01_3', 'deuxième pas', 1, .3, .22, dt=.3); pasos('01_4', 'le tour', 6, .33, .16); pasos('01_4', 'repars', 5, .30, .16, aviso); pasos('01_5', 'salle de bains', 9, .27, .15, aviso); a('01_5', 'vibre', zumbido(1.6), .13); a('01_5', 'des mains', ruido_sordo(.25), .2, .35); a('01_5', 'noir', pop(), .15); a('01_5', 'la rue', puerta(), .28); a('01_2', 'orteil', pop(), .15); a('01_2', 'enfiles', tela(), .15); pasos('02_0', 'trois cent douze', 8, .22, .12, clng)
a('02_1', 'poney', ruido_sordo(), .3); a('02_1', 'la mord', tic(), .2); a('02_2', 'bouton', tic(), .2); a('02_3', 'cahier', papel(), .16); a('02_3', 'million', brillo(.9, 25), .12)
a('03_0', 'sauter', boing(), .14); a('03_0', 'le directeur', ruido_sordo(), .3); pasos('03_2', 'tu marches', 8, .26, .11, clng); a('03_2', 'jackpot', lluvia_monedas(1., 26), .11)
a('03_3', 'vides', lluvia_monedas(1.3, 40), .12); a('03_3', 'fait crac', golpe(.5), .28, .15)
a('04_0', 'le chauffeur', motor(1.8), .10, -.9); a('04_0', 'la vitre', bocina(), .06); a('04_1', 'vélo', metal(1900, .7), .12); a('04_1', 'fontaine', splash(), .16); a('04_2', 'vomir', splash(), .2); pasos('04_2', 'marchant', 10, .28, .10, clng); a('04_3', 'garage', lluvia_monedas(1.2, 30), .09); a('04_3', 'chaussure', ruido_sordo(), .18)
a('05_0', 'farine', splash(), .10); a('05_0', 'les voitures', bocina(), .09); a('05_1', 'cahier', papel(), .16); a('05_2', 'partez', silbato(), .10); a('05_2', 's assied', ruido_sordo(), .25); a('05_3', 'trembler', latido(), .3); a('05_3', 'max crie', golpe(.6), .25)
a('06_0', 'loupe', brillo(.5, 10), .10); a('06_1', 'autre pièce', clng(), .12); a('06_2', 'lina pâlit', latido(), .32); a('06_2', 'pas volé', golpe(.8), .22); a('06_3', 'très très lourd', golpe(.9), .28)
a('07_0', 'le portail vient', metal(300, 1.1), .24); a('07_1', 'savon', splash(), .13); a('07_1', 'le chat', miau(), .07, .2); a('07_2', 'roulant', ruido_sordo(), .2); a('07_2', 'les fesses', boing(), .12); a('07_2', 'qui couine', chirrido(1.4), .06); a('07_3', 'debout', latido(), .3); a('07_3', 'frigo', motor(1.2), .10)
pasos('08_0', 'fois', 10, .16, .13, clng); a('08_0', 'au pied', silbato(), .06); a('08_0', 'rivière', lluvia_monedas(1.6, 45), .11); a('08_1', 'un chat', miau(), .07, .2); a('08_2', 'la fenêtre', puerta(), .16); a('08_2', 's assied', ruido_sordo(), .22); a('08_3', 'il ne reste', latido(), .28)
t0, t1 = en('09_1', 'pleuvoir'), TI['10_3']['fin']; pon(lluvia(t1-t0), t0-.4, .028); a('09_1', 'glissent', tela(), .13); a('09_2', 'flaque', splash(), .22); a('09_3', 'silence', golpe(1.4), .22)
a('10_0', 'tomber', ruido_sordo(), .25); a('10_1', 'orteil', pop(), .14); a('10_2', 'horloge', campana(), .10); a('10_3', 'cent mille', golpe(.8), .2)
a('11_0', 'une poubelle', metal(420, .8), .24); a('11_0', 'autre poubelle', metal(360, .9), .24); a('11_0', 'fontaine', splash(), .24); a('11_1', 'minuit', campana(), .13); a('11_1', 'parapluie', ruido_sordo(), .28, .3); a('11_2', 'tu tombes', ruido_sordo(), .3); a('11_2', 'tu retombes', ruido_sordo(), .3); pasos('11_3', 'cinq cents', 16, .13, .09)
a('12_0', 'lina compte', lluvia_monedas(.9, 14), .08); a('12_0', 'les crêpes', golpe(.5), .18); a('12_1', 'sa caisse', metal(1500, .7), .13); a('12_1', 'chocolat', splash(), .12); a('12_1', 'main en main', lluvia_monedas(1.4, 26), .10); a('12_2', 'le chat', miau(), .07, .2); a('12_2', 'poubelles', metal(400, .7), .15); pasos('12_3', 'elle marche', 6, .5, .12)
a('13_0', 'onze heures', campana(), .08); a('13_1', 'vides', tela(), .14)
for p, f, k in (('13_1', 'trente secondes', 0), ('13_2', 'vingt secondes', 0), ('13_2', 'quinze secondes', 0), ('13_4', 'dix secondes', 0)): [a(p, f, tic(), .22, .35*i) for i in range(6)]
a('13_4', 'saute', pop(), .2); a('13_4', 'nez', boing(), .13); a('13_4', 'la pièce vole', fru(), .22); a('13_4', 'un tu fermes', latido(), .34)
a('14_0', 'midi', campana(), .22); a('14_0', 'sprotch', splash(), .22); pasos('14_1', 'mille personnes', 40, .09, .08); a('14_1', 'mille personnes', gente(3.4, 40), .11, .3); a('14_1', 'flaques', splash(), .16); a('14_1', 'lacets', tela(), .15); pasos('14_2', 'papa marche', 9, .42, .10)
a('15_0', 'dans la boîte', ruido_sordo(), .2); a('15_0', 'un dentier', tic(), .25, 0, 1); a('15_1', 'papier', papel(), .16); pasos('15_2', 'à pied', 9, .40, .11); a('15_3', 'ouvre', puerta(), .2); pasos('15_3', 'tout doucement', 7, .55, .09)
x = M[:N]; x = np.tanh(x*1.5); pre = np.repeat((v if v.ndim == 1 else v[:, 0])[:, None], 2, 1); print('clings', n, 'no encontrados', malos)
e = np.sqrt(np.convolve(pre[:, 0]**2, np.ones(4800)/4800, 'same')); x = x*(1-.35*np.clip(e/.12, 0, 1))[:, None]   # baja un poco bajo la voz
sf.write(D+'efectos.wav', x, sr); y = pre+x; print('pico', abs(y).max().round(2), 'nivel efectos/voz dB', round(20*np.log10(x.std()/pre.std()), 1)); sf.write(D+'mezcla0.wav', y*min(1, .89/abs(y).max()), sr)

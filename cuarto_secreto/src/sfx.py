# Efectos y musica procedurales (numpy) sincronizados con timeline.json
import json, sys, unicodedata, re, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 44100
D = json.load(open(sys.argv[1])); OUT = sys.argv[2]
TOTAL = D['total']; W = D['words']
N = int(TOTAL * SR) + SR
L = np.zeros(N); R = np.zeros(N)   # sfx bus
ML = np.zeros(N); MR = np.zeros(N) # music bus
rng = np.random.default_rng(7)
def norm(s): return re.sub(r'[^a-z0-9 ]', '', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode())
WN = [norm(w['w']) for w in W]
def find(ph, nth=0, after=0.0):
    p = norm(ph).split(); k = 0
    for i in range(len(WN) - len(p) + 1):
        if W[i]['s'] < after: continue
        if WN[i:i + len(p)] == p:
            if k == nth: return i, i + len(p) - 1
            k += 1
    raise KeyError(ph)
def A(ph, nth=0, after=0.0): return W[find(ph, nth, after)[0]]['s']
def E(ph, nth=0, after=0.0): return W[find(ph, nth, after)[1]]['e']
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
def env(n, a, d):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d); return e
def put(x, t, g=1.0, pan=0.0, bus='s'):
    i = int(t * SR); x = x[:max(0, N - i)]
    if i < 0 or len(x) == 0: return
    gl, gr = g * np.sqrt((1 - pan) / 2) * 1.414, g * np.sqrt((1 + pan) / 2) * 1.414
    if bus == 's': L[i:i + len(x)] += x * gl; R[i:i + len(x)] += x * gr
    else: ML[i:i + len(x)] += x * gl; MR[i:i + len(x)] += x * gr
def noise(d): return rng.standard_normal(int(d * SR))
T = lambda d: np.arange(int(d * SR)) / SR
# ---------- sonidos ----------
def knock(hard=1.0):
    d = 0.35; t = T(d)
    body = (np.sin(2 * np.pi * 95 * t) * 0.9 + np.sin(2 * np.pi * 210 * t) * 0.5 + np.sin(2 * np.pi * 410 * t) * 0.2) * env(len(t), 0.002, 0.06)
    click = bp(noise(d), 800, 3500) * env(len(t), 0.0005, 0.008) * 0.6
    return np.tanh((body + click) * 1.6 * hard) * 0.8
def toctoc(t0, g=1.0, pan=0.0):
    put(knock(), t0, g, pan); put(knock(0.9), t0 + 0.32, g * 0.9, pan)
def click(d=0.06, f=(2000, 6000)):
    return bp(noise(d), *f) * env(int(d * SR), 0.0005, 0.01)
def lock():
    x = np.zeros(int(0.35 * SR)); a = click(0.05, (1500, 5000)); b = click(0.08, (900, 4000)) * 1.3
    x[:len(a)] += a; j = int(0.12 * SR); x[j:j + len(b)] += b; return x
def scrape(d, rough=1.0):
    t = T(d); n = noise(d)
    mod = 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * (3 + 2 * rough) * t + 2 * np.sin(2 * np.pi * 0.7 * t)))
    x = bp(n, 120, 900) * mod + bp(n, 1500, 3000) * 0.15 * mod
    fade = np.minimum(1, t / 0.12) * np.minimum(1, (d - t) / 0.2)
    rumble = np.sin(2 * np.pi * 48 * t) * 0.3 * mod
    return (x * 0.5 + rumble) * fade
def creak(d=0.9, f0=180):
    t = T(d); f = f0 * (1 + 0.25 * np.sin(2 * np.pi * 1.3 * t) + 0.1 * rng.standard_normal() )
    ph = 2 * np.cumsum(np.pi * f / SR)
    saw = ((ph / np.pi) % 2) - 1
    pulses = (np.sin(ph * 0.5) > 0.6).astype(float)
    x = bp(saw * (0.4 + 0.6 * pulses), 300, 2500) * np.sin(np.pi * t / d) ** 0.6
    return x * 0.5
def slam():
    d = 1.4; t = T(d)
    boom = np.sin(2 * np.pi * (60 + 40 * np.exp(-t * 20)) * t) * env(len(t), 0.002, 0.25)
    crack = bp(noise(d), 300, 4000) * env(len(t), 0.001, 0.04)
    rattle = bp(noise(d), 2000, 6000) * env(len(t), 0.05, 0.15) * 0.15
    return np.tanh((boom * 1.4 + crack * 0.8 + rattle) * 1.5) * 0.9
def step(soft=1.0):
    d = 0.18; t = T(d)
    return (lp(noise(d), 600) * 1.2 + np.sin(2 * np.pi * 70 * t)) * env(len(t), 0.003, 0.035) * 0.6 * soft
def steps(t0, n, gap, g=0.5, pan=0.0, wood=False):
    for k in range(n):
        put(step(), t0 + k * gap + rng.uniform(-0.02, 0.02), g * rng.uniform(0.8, 1.1), pan)
        if wood and k % 2 == 0: put(creak(0.4, rng.uniform(150, 260)), t0 + k * gap + 0.05, g * 0.5, pan)
def foil(d=1.2):
    x = np.zeros(int(d * SR))
    for _ in range(int(60 * d)):
        i = rng.integers(0, len(x) - 2000); c = hp(noise(0.03), 2500) * env(int(0.03 * SR), 0.0005, 0.006)
        x[i:i + len(c)] += c * rng.uniform(0.2, 1)
    return x * 0.5
def whoosh(d=1.5, up=True):
    t = T(d); n = noise(d); e = (t / d) ** 2 if up else (1 - t / d) ** 2
    return bp(n, 200, 2500) * e * 0.4
def hit(g=1.0):
    d = 3.0; t = T(d)
    sub = np.sin(2 * np.pi * (42 + 30 * np.exp(-t * 6)) * t) * env(len(t), 0.004, 0.9)
    metal = sum(np.sin(2 * np.pi * f * t) * a for f, a in [(220, .3), (331, .2), (467, .15), (623, .1)]) * env(len(t), 0.002, 0.6)
    air = bp(noise(d), 400, 6000) * env(len(t), 0.002, 0.3) * 0.25
    return np.tanh((sub * 1.2 + metal * 0.5 + air) * g) * 0.9
def stinger(t0, g=0.6):  # whoosh hacia el golpe
    w = whoosh(1.0); put(w, t0 - 1.0, g * 0.7); put(hit(), t0, g)
def beep(): t = T(0.12); return np.sin(2 * np.pi * 1800 * t) * env(len(t), 0.002, 0.05) * 0.4
def tick(): return click(0.03, (2500, 7000)) * 0.6
def wind(d):
    t = T(d); n = noise(d)
    m = 0.5 + 0.5 * np.sin(2 * np.pi * 0.35 * t + np.sin(2 * np.pi * 0.11 * t) * 2)
    return bp(n, 250, 900) * m * np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.8) * 0.35
def paper(): return bp(noise(0.25), 1500, 6000) * env(int(0.25 * SR), 0.02, 0.06) * 0.5
def thud(): t = T(0.4); return (np.sin(2 * np.pi * 85 * t) + lp(noise(0.4), 400) * 0.5) * env(len(t), 0.003, 0.07) * 0.8
def door_open(): x = creak(1.1, 140); put_ = x.copy(); return put_
def bangs(t0, n, gap=0.42, g=0.7):
    for k in range(n): put(thud() * 1.4, t0 + k * gap, g); put(knock(1.3) * 0.5, t0 + k * gap + rng.uniform(-.03, .03), g)
# ---------- musica ----------
def mbox_note(f, d=1.6):
    t = T(d); x = sum(np.sin(2 * np.pi * f * h * t) * a * np.exp(-t * (2.5 + h)) for h, a in [(1, 1), (2.01, .35), (3.98, .18), (5.9, .08)])
    return x * np.minimum(1, t / 0.003) * 0.35
# melodia original de cuna (3/4), notas en Hz
MEL = [(392, 1), (440, .5), (392, .5), (330, 1), (294, 1), (330, 1), (392, 2), (0, 1), (392, 1), (440, .5), (494, .5), (523, 1), (494, 1), (440, 1), (392, 2), (0, 1)]
def lullaby(t0, t1, g=0.25, tempo=0.42, detune=1.0):
    t = t0; k = 0
    while t < t1:
        f, b = MEL[k % len(MEL)]
        if f: put(mbox_note(f * detune * (1 + 0.004 * np.sin(t * 3))), t, g, 0.2, 'm')
        t += b * tempo * (1 + 0.04 * np.sin(t)); k += 1
def drone(t0, t1, g=0.2, base=55, dark=1.0):
    d = t1 - t0; t = T(d)
    x = sum(np.sin(2 * np.pi * base * m * t + 0.3 * np.sin(2 * np.pi * 0.07 * m * t)) * a for m, a in [(1, 1), (1.5, .35), (2.003, .3), (2.997, .12)])
    x += lp(noise(d), 300 / dark) * 0.6
    x *= 0.7 + 0.3 * np.sin(2 * np.pi * 0.05 * t)
    fade = np.minimum(1, t / 3) * np.minimum(1, (d - t) / 2)
    put(x * fade * 0.25, t0, g, 0, 'm')
def pulse(t0, t1, g=0.25, bpm=60):
    b = 60 / bpm; t = t0
    while t < t1:
        for o, a in [(0, 1), (0.28, .6)]:
            tt = T(0.3); put(np.sin(2 * np.pi * 52 * tt) * env(len(tt), 0.005, 0.08), t + o, g * a, 0, 'm')
        t += b
def heartbeat(t0, t1, g=0.4, bpm=80): pulse(t0, t1, g, bpm)
# ---------- linea de tiempo ----------
I = D['intro']
# INTRO: toques secos sobre el titulo
drone(0, I + 1, 0.25, 49)
toctoc(1.5, 0.9); toctoc(3.2, 0.7, 0.2)
stinger(E('por dentro'), 0.55)
# Partes con cama de drone (cambia de clave por secciones)
secs = [(I, A('todo empezo')), (A('todo empezo'), A('y ahi la vi')), (A('y ahi la vi'), A('sali corriendo')),
        (A('sali corriendo'), A('eran las tres')), (A('eran las tres'), A('los dias siguientes')),
        (A('los dias siguientes'), A('ya casi me toca')), (A('ya casi me toca'), A('cada escalon')),
        (A('cada escalon'), A('senti un frio')), (A('senti un frio'), A('han pasado tres dias')),
        (A('han pasado tres dias'), A('si quieres saber')), (A('si quieres saber'), TOTAL)]
bases = [55, 55, 46, 52, 44, 49, 46, 41, 39, 44, 46]
gains = [0.18, 0.14, 0.24, 0.18, 0.26, 0.2, 0.24, 0.24, 0.3, 0.22, 0.2]
for (a, b), bs, g in zip(secs, bases, gains): drone(a - 1, b + 1.5, g, bs)
# PARTE 1
t = A('reboto en la pared'); put(thud() * 0.6, t + 0.3, 0.6); put(thud() * 0.4, E('reboto en la pared') + 0.2, 0.5); put(thud() * 0.3, A('detras de la nevera', 1) + 0.3, 0.4)
put(scrape(1.0, 2), A('palo de escoba') + 0.2, 0.35, -0.2)
put(scrape(1.6), A('empuje la nevera') + 0.5, 0.6); put(scrape(2.4, 0.6), A('poquito a poco'), 0.7)
stinger(A('y ahi la vi') + 0.1, 0.6)
put(wind(5), A('aire frio') - 0.3, 0.6, 0.3)
toctoc(A('toc'), 1.0)
heartbeat(E('silencio') - 0.5, A('ya me estaba') + 0.3, 0.25, 70)
toctoc(A('toc', 2), 1.0, 0.1); put(hit(0.8), A('toc', 2), 0.3)
steps(A('sali corriendo'), 8, 0.17, 0.5, -0.4)
put(door_open(), A('cuando mi mama llego') + 0.3, 0.3, 0.4)
# PARTE 2
put(hit(0.8), A('se puso palida'), 0.4)
steps(A('fue a la cocina'), 4, 0.35, 0.4)
put(scrape(2.0), A('empujo la nevera de vuelta'), 0.55)
put(hit(1.1), A('nunca', 1), 0.55)
put(whoosh(2.0, True), A('esa misma noche') - 1.0, 0.4)
for k in range(6): put(tick(), A('eran las tres') - 1.5 + k * 0.5, 0.5)
steps(A('baje a la cocina'), 6, 0.42, 0.3, 0.0)
put(click(0.04, (300, 2000)) * 0.5, A('debajo de la nevera', 0) + 0.2, 0.3)
lullaby(A('tarareando') - 0.5, E('no dormi nada'), 0.22, 0.44, 0.985)
steps(A('subi corriendo'), 8, 0.16, 0.5, 0.4)
put(bp(noise(1.2), 200, 3000) * env(int(1.2 * SR), 0.15, 0.4) * 0.5, A('me tape hasta'), 0.5)
# PARTE 3
put(foil(1.4), A('papel aluminio'), 0.45, -0.2)
put(click(0.1, (500, 3000)) * 0.6, A('el plato estaba limpio'), 0.3)
put(hit(0.6), A('3 y 17') + 0.1, 0.3)
put(scrape(1.2, 1.5), A('la nevera hacia un ruido') + 0.4, 0.5)
put(door_open(), A('en el closet') , 0.3)
put(thud(), A('caja de zapatos') + 0.3, 0.5)
put(paper(), A('adentro habia fotos'), 0.5)
stinger(A('2 bebes', 0), 0.55)
put(paper(), A('voltee una foto') + 0.2, 0.6)
stinger(A('samuel', 0) + 0.15, 0.45)
put(beep(), A('grabando') + 0.2, 0.5); put(beep(), A('grabando') + 0.45, 0.5)
# PARTE 4
put(beep(), A('revise el video'), 0.4)
put(bp(noise(2.0), 4000, 9000) * 0.06, A('durante horas'), 0.5)
for k in range(5): put(tick(), A('marco las 3') + k * 0.5, 0.4)
put(scrape(4.5, 0.4), A('empezo a moverse'), 0.6)
stinger(A('aparecio una mano') + 0.4, 0.6)
put(paper(), A('dejo algo en el piso'), 0.5); put(scrape(1.8), A('volvio a su lugar') - 0.5, 0.5)
steps(A('baje corriendo a ver'), 8, 0.16, 0.5)
put(paper(), A('era un dibujo'), 0.5)
lullaby(A('ya casi me toca') - 0.2, A('ya casi me toca') + 4.5, 0.18, 0.44, 0.94)
stinger(A('ya casi me toca') + 0.05, 0.6)
put(door_open(), A('se fue temprano'), 0.3, -0.5)
put(scrape(2.6), A('empuje la nevera otra vez'), 0.65)
put(creak(2.0, 120), A('entreabierta') - 0.2, 0.55)
put(click(0.05, (1500, 6000)), A('prendi la linterna') + 0.5, 0.6)
steps(A('y baje'), 5, 0.55, 0.35, 0, True)
# PARTE 5
for k in range(6): put(creak(0.5, rng.uniform(160, 260)), A('cada escalon') + k * 0.6, 0.5, rng.uniform(-.3, .3)); put(step(), A('cada escalon') + k * 0.6, 0.35)
lullaby(A('un cuarto de nino') - 0.3, A('pero en los dibujos'), 0.12, 0.5, 1.0)
put(paper(), A('lo abri en'), 0.5)
stinger(A('tenia mi ropa'), 0.5)
stinger(A('hoy me toca a mi'), 0.7)
heartbeat(A('senti un frio'), A('corri detras'), 0.35, 96)
put(creak(1.2, 200), A('un ruido arriba') + 0.3, 0.5, 0.3)
steps(A('alguien estaba subiendo'), 6, 0.33, 0.45, 0, True)
steps(A('corri detras'), 4, 0.2, 0.6, 0, True)
put(slam(), A('de golpe') + 0.05, 1.0); put(hit(1.2), A('de golpe') + 0.05, 0.5)
put(lock(), A('pasaba el seguro') + 0.3, 0.9)
bangs(A('golpee con todas'), 6, 0.4, 0.6)
put(scrape(2.2) * 0.6, A('empujando la nevera de vuelta'), 0.4)
put(door_open(), A('entrando por la puerta') + 0.2, 0.4, 0.5)
stinger(A('aqui estoy mama') + 0.1, 0.8)
# PARTE 6
put(whoosh(2.5, True), A('han pasado tres dias') - 2.0, 0.5)
lullaby(A('escucho a mi mama reir') - 0.3, A('y todas las noches'), 0.1, 0.46, 1.0)
for k in range(4): put(tick(), A('y 17 alguien') - 1.0 + k * 0.5, 0.4)
put(foil(1.4), A('papel aluminio', 1), 0.45)
put(creak(1.0, 130), A('una segunda puerta') - 0.6, 0.4)
stinger(A('una segunda puerta') + 0.1, 0.7)
heartbeat(A('y del otro lado', 0) - 0.3, A('toc', 4), 0.35, 110)
toctoc(A('toc', 4), 1.15, 0.0); put(hit(1.3), A('toc', 4), 0.4)
put(hit(1.0), E('parte 2') + 0.2, 0.5)
# ---------- salida ----------
sfx = np.stack([L, R], 1); mus = np.stack([ML, MR], 1)
def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
sf.write(OUT + '_sfx.wav', np.clip(sfx * 0.5, -1, 1), SR); sf.write(OUT + '_mus.wav', np.clip(mus * 0.5, -1, 1), SR)
print('sfx peak', np.abs(sfx).max(), 'mus peak', np.abs(mus).max(), 'mus rms', rms(mus))

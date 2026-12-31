"""Apertura del video (12 s): un paso, un dolar... y toda la ciudad sentada.   TIEMPOS=t.json python apertura.py salida i n [cuadros]"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mas-rapido')); exec(open(os.path.join(sys.path[0], 'teatro.py')).read())
mirar_a = lambda p, q: math.degrees(math.atan2(q[0]-p[0], -(q[1]-p[1])))
# 0 · «Et si tu gagnais un dollar a chaque pas ?»: se encoge de hombros, mira su pie y lo levanta ----------------
HX, HY = 0., -3.0
acto(0, h, [(0, dict(x=HX, y=HY, yaw=-22, head=(2, -10, 4), hL=OF(1, H, .02, .0), hR=OF(-1, H, .02, .0), cara=dict(open=.5))), (.10, dict(yaw=4, head=(-6, 4, 9), spine=(-3, 0, 0), chest=(-2, 0, 0), pel=(-.02, 0, .01), hL=OF(1, H, .10, .10), hR=OF(-1, H, .10, .10), mL=(0, -.1, .3, 0), mR=(0, -.1, .3, 0), cara=dict(open=.6))),
             (.62, dict(head=(-3, -6, -9), hL=OF(1, H, .12, .20), hR=OF(-1, H, .12, .20), pel=(.02, 0, -.03), cara=dict(open=.3))), (1.02, dict(yaw=-6, head=(25, -14, -3), spine=(9, 0, 0), chest=(4, 0, 0), hL=((.38, -.02, H+.24), (-.2, 1, .2), (1, -.2, .1)), hR=((-.36, .02, H+.20), (-.2, -1, .2), (-1, -.2, .1)), mL=(0, -.1, .2, 0), mR=(0, -.1, -.2, 0), cara=dict(flat=1))),
             (1.36, dict(pel=(.05, .03, -.03), pelr=(-6, 0, -4), fR=(-.03, -.26, .24), pasoR=-.45, spine=(4, 0, 0), head=(20, -10, 5), hL=((.42, -.04, H+.38), (-.2, 1, .2), (1, -.2, .3)), hR=((-.40, .06, H+.32), (-.2, -1, .2), (-1, -.1, .3)))),
             (1.80, dict(pel=(.05, .00, -.05), fR=(-.03, -.32, .16), pasoR=-.35, head=(22, -9, 1)))], sem=2, parp=(.5,), habla=())
# 1 · «Un pas, cling, un dollar»: camara en el suelo; pisa, brota la moneda y la atrapa --------------------------
PY_ = -3.0; tp = .34
acto(1, h, [(0, dict(x=0, y=PY_, yaw=-22, pel=(.05, .00, -.05), pelr=(-6, 0, -4), fR=(-.03, -.32, .16), pasoR=-.45, spine=(5, 0, 0), head=(18, -4, 0), hL=((.42, -.04, H+.38), (-.2, 1, .2), (1, -.2, .3)), hR=((-.40, .06, H+.32), (-.2, -1, .2), (-1, -.1, .3)), mL=(0, -.1, .2, 0), mR=(0, -.1, -.2, 0), cara=dict(flat=1))),
             (tp-.10, dict(fR=(-.03, -.34, 0), pasoR=0, pel=(0, -.14, -.05), pelr=(4, 0, 0))), (tp+.10, dict(pel=(0, -.14, .0), head=(24, -12, 0))),
             (.72, dict(head=(4, -12, 0), spine=(-6, 0, 0), chest=(-4, 0, 0), pel=(0, -.08, .02), hL=((.36, -.14, H+.40), (-.6, .6, .2), (.6, -.2, 1)), hR=((-.34, -.22, H+.30), (.6, -.5, .2), (-.4, -.4, 1)), cara=dict(susto=1))),
             (1.12, dict(head=(-9, -14, 4), hR=((-.23, -.36, H+.36), (.2, -.3, 1), (-.1, -1, .25)), mR=(0, .1, 0, 0))), (1.42, dict(pel=(0, -.08, -.03), hR=((-.20, -.34, H+.30), (.2, -.3, 1), (-.1, -1, .30)), mR=(.55, 0, 0, 0), head=(14, -16, 5), spine=(2, 0, 0), cara=dict(open=1))),
             (1.75, dict(pel=(0, -.08, .02), hR=((-.17, -.34, H+.42), (.3, -.7, .5), (-.1, -.6, 1)), hL=AR(1, H, .05), head=(3, -12, 8)))], sem=3, vivo=.5)
# 2 · «Mille pas, mille dollars !»: vuelta al patio con las monedas saltando -------------------------------------
RV = 3.3; a0, a1 = -104, 250
def ang(t): return math.radians(a0+(a1-a0)*min(1, max(0, (t-T[2])/W_(2))))
def vuelta(t): a = ang(t); return (CC[0]+RV*math.cos(a), CC[1]+RV*math.sin(a), math.degrees(a)+180)
def vuelta_(t): d = corre_en(vuelta, 8, open=1.)(t); d['pelr'] = (d['pelr'][0], d['pelr'][1], -16); return d
acto(2, h, [(0, {})], camino=vuelta_, vivo=0)
acto(2, l, [(0, dict(x=CC[0], y=CC[1], yaw=-10, head=(-2, 12, 6), chest=(0, 10, 0), hR=AR(-1, HL), hL=AR(1, HL), mL=(0, -.1, .2, 0), mR=(0, -.1, -.2, 0), pel=(0, 0, -.03), cara=dict(open=1)))]+[(.2*i, dict(pel=(0, 0, .07 if i % 2 else -.05), hL=AR(1, HL, .06*(i % 2)), hR=AR(-1, HL, .06*((i+1) % 2)))) for i in range(1, 9)], sem=7, camino=lambda t: dict(yaw=math.degrees(ang(t-.09))+90))
# 3 · «Tu cours, tu danses»: frena y bailan los dos ----------------------------------------------------------------
def frena(t): return 3.0-2.45*(1-(1-min(1, (t-T[3])/.40))**2.4)
BA, BB = .52, W_(3); B3 = []; L3 = []
for i in range(9):   # baile: cadera a un lado y brazos cambiados
    s = 1 if i % 2 else -1; t = BA+.21*i
    B3.append((t, dict(yaw=-14+14*s, pel=(.075*s, 0, -.055), pelr=(0, 0, -9*s), spine=(0, 0, 8*s), chest=(0, 14*s, 5*s), head=(-4, -10*s, 11*s), fL=(.08, 0, 0 if s > 0 else .07), fR=(-.08, 0, .07 if s > 0 else 0), hL=((.36, -.14, H+(.68 if s > 0 else .16)), (-1, .1, .2), (.3, -.1, 1)), hR=((-.36, -.14, H+(.16 if s > 0 else .68)), (1, .1, .2), (-.3, -.1, 1)), mL=(0, -.1, .3, 0), mR=(0, -.1, .3, 0), cara=dict(open=1, closed=1 if i in (2, 3) else 0))))
    s = -s; L3.append((max(.02, t-.04-.5), dict(yaw=22+12*s, pel=(.06*s, 0, -.05), pelr=(0, 0, -8*s), spine=(0, 0, 7*s), chest=(0, 12*s, 5*s), head=(-3, -8*s, 12*s), fL=(.07, 0, 0 if s > 0 else .06), fR=(-.07, 0, .06 if s > 0 else 0), hL=((.34, -.16, HL+(.64 if s > 0 else .18)), (-1, .1, .2), (.3, -.1, 1)), hR=((-.34, -.16, HL+(.18 if s > 0 else .64)), (1, .1, .2), (-.3, -.1, 1)), mL=(0, -.1, .3, 0), mR=(0, -.1, .3, 0), cara=dict(open=1, closed=1 if i % 4 < 2 else 0))))
acto(3, h, [(0, dict(x=3., y=-2.8, yaw=-90, pel=(0, .10, -.12), pelr=(-20, 0, 0), spine=(-12, 0, 0), head=(14, 0, 0), fL=(.04, -.30, .02), fR=(-.04, -.16, 0), hL=((.42, -.10, H+.42), (-.3, .9, 0), (.9, 0, .5)), hR=((-.42, .02, H+.50), (-.3, -.9, 0), (-.9, 0, .5)), mL=(0, -.2, .3, 0), mR=(0, -.2, -.3, 0), cara=dict(open=1)))]+B3, sem=8, camino=lambda t: dict(x=frena(t)))
acto(3, l, [(0, dict(x=-.62, y=-2.75, yaw=40, hL=AR(1, HL), hR=AR(-1, HL), cara=dict(open=1)))]+L3, sem=9)
# 4 · «tu es riche !»: lanza monedas al aire -------------------------------------------------------------------------
UP = lambda s, H: ((s*.40, -.10, H+.86), (-1, .1*s, .1), (s*.45, 0, 1))
acto(4, h, [(0, dict(x=.30, y=-2.7, yaw=-10, pel=(0, .02, -.17), pelr=(16, 0, 0), spine=(14, 0, 0), head=(-6, 4, 0), hL=((.10, -.34, H+.10), (0, .4, 1), (-.4, -1, .1)), hR=((-.10, -.34, H+.10), (0, -.4, 1), (.4, -1, .1)), mL=(.2, 0, 0, 0), mR=(.2, 0, 0, 0), cara=dict(open=.4))),
             (.13, dict(pel=(0, 0, .13), pelr=(-4, 0, 0), spine=(-9, 0, 0), chest=(-6, 0, 0), head=(-14, 0, 5), fL=(.05, .04, .15), fR=(-.05, .08, .12), pasoL=.5, pasoR=.5, hL=UP(1, H), hR=UP(-1, H), mL=(0, -.2, .3, 0), mR=(0, -.2, .3, 0), cara=dict(open=1, closed=1))),
             (.50, dict(pel=(0, 0, -.07), fL=(.07, 0, 0), fR=(-.07, 0, 0), pasoL=0, pasoR=0, spine=(-2, 0, 0), cara=dict(open=1))), (.74, dict(pel=(0, 0, .02), head=(-12, -10, -8), hL=UP(1, H), hR=((-.36, -.16, H+.60), (-.4, -.3, 1), (-.7, -.6, .4))))], sem=10)
acto(4, l, [(0, dict(x=-.62, y=-2.45, yaw=28, pel=(0, 0, -.08), hL=CA(1, HL), hR=CA(-1, HL), mL=(0, -.1, 0, 0), mR=(0, -.1, 0, 0), head=(-4, -6, -4), cara=dict(susto=1))), (.28, dict(pel=(0, 0, .05), head=(-14, 6, 7), spine=(-6, 0, 0), hL=((.34, -.22, HL+.54), (.3, .3, 1), (.7, -.6, .4)), hR=((-.34, -.22, HL+.54), (.3, -.3, 1), (-.7, -.6, .4)), cara=dict(open=1)))], sem=11)
# 5 · «Et puis, tu te retournes»: se le borra la sonrisa y gira ------------------------------------------------------
acto(5, h, [(0, dict(x=0, y=-2.9, yaw=-6, head=(-5, 4, 6), hL=((.13, -.30, H+.33), (-.6, .8, .2), (-.3, -.1, 1)), hR=((-.13, -.30, H+.33), (-.6, -.8, .2), (.3, -.1, 1)), mL=(.55, 0, 0, 0), mR=(.55, 0, 0, 0), cara=dict(open=1, closed=1))), (.20, dict(head=(-3, -4, -6), cara=dict(open=.7))),
             (.44, dict(head=(2, 16, 3), pel=(0, 0, -.02), cara=dict(flat=1))), (.66, dict(head=(0, 44, 4), chest=(0, 12, 0), hL=OF(1, H, -.02), hR=OF(-1, H, -.02), mL=(0, .1, 0, 0), mR=(0, .1, 0, 0), cara=dict(flat=1))), (.92, dict(yaw=150, head=(-4, 26, 0), chest=(0, 8, 0), hL=FL(1, H), hR=FL(-1, H), mL=(0, .4, 0, 0), mR=(0, .4, 0, 0), cara=dict(susto=1)))], sem=12)
# 6 · «Derriere toi, toute la ville est assise par terre» ------------------------------------------------------------
acto(6, h, [(0, dict(x=0, y=-2.9, yaw=160, head=(-2, 10, 0), hL=FL(1, H), hR=FL(-1, H), cara=dict(susto=1))), (.05, dict(yaw=180, head=(0, 0, 0))), (.45, dict(head=(2, -24, 0), spine=(-3, 0, 0), pel=(0, .05, -.02), hL=((.36, -.06, H+.12), (-.2, 1, .1), (.8, -.2, -.3)), hR=((-.36, -.06, H+.12), (-.2, -1, .1), (-.8, -.2, -.3)), mL=(0, -.1, .2, 0), mR=(0, -.1, .2, 0))),
             (1.05, dict(head=(2, 26, 0), chest=(0, 6, 0))), (1.65, dict(head=(8, 0, 0), spine=(7, 0, 0), chest=(6, 0, 0), pel=(0, 0, -.05), hL=CA(1, H), hR=CA(-1, H), mL=(0, 0, 0, 0), mR=(0, 0, 0, 0)))], sem=13)
SL = SENT(HL); acto(6, l, [(0, dict(x=.95, y=-1.35, yaw=mirar_a((.95, -1.35), (0, -2.9)), **SL, cara=dict(frown=1))), (.3, dict(head=(-12, 0, 6), cara=dict(susto=1))), (.8, dict(pel=(0, -.04, .22-HL), spine=(22, 0, 0), head=(-6, 0, -4), cara=dict(closed=1, frown=1))), (1.15, dict(pel=SL['pel'], spine=(8, 0, 0), head=(10, 0, -8), cara=dict(frown=1))), (1.6, dict(head=(-12, -4, 8), hR=((-.26, -.30, HL+.02), (1, 0, .2), (-.3, -.8, .5)), cara=dict(open=.6, frown=.0)))], sem=14, parp=(1.5,))
ubica({h: range(7), l: (2, 3, 4, 6)})
# publico: de pie y vivo en los planos 0-4; sentado por todo el patio en el 6 -------------------------------------------
def heroe_en(f): return next((a.pos[min(max(f, a.n0), a.n1)] for i, a in X if a.p is h and a.n0 <= f <= a.n1), (0, -2, 0))
PUB = [('gente0', -3.6, 3.1, -1.7, -1.2), ('gente4', -2.7, 4.0, -3.0, .9), ('papa', -5.3, 4.2, 2.3, .5), ('gente3', 2.5, 4.3, .1, .9), ('maman', 3.7, 5.2, -1.3, 1.6), ('gente6', 5.4, 3.6, 3.7, -.5), ('gente1', 6.3, 4.6, 1.3, 2.7), ('directeur', .5, 6.3, -.5, 3.6), ('gente5', -7.0, 1.6, -4.4, -.6), ('gente2', 7.4, 1.2, 4.2, 2.2), ('gente7', -.9, 5.4, -3.4, 3.4), ('gardien', 9., 3., 2.7, 4.6), ('rose', -9, 3., -5.4, 2.2)]
for k, (q, x, y, xs, ys) in enumerate(PUB):
    p = manos_nuevas(personaje('Publico %02d' % k, esp(q), EXTRA, GB, 1)); Hp = p.H; G_ = []
    for t in np.arange(0, T[5], .3): a = max(-75, min(75, mirar_a((x, y), heroe_en(round(t*FPS))))); G_.append((t+rn.uniform(0, .12), dict(yaw=a*.55, head=(-2, a*.45, rn.uniform(-3, 3)))))
    t = rn.uniform(0, .8)
    while t < T[5]:
        m = rn.choice(('jarras', 'cae', 'habla', 'cae')) if not T[2] <= t < T[5] else rn.choice(('arriba', 'susto', 'arriba'))
        G_.append((t, dict(jarras=dict(hL=JA(1, Hp), hR=JA(-1, Hp), mL=PU, mR=PU, cara={}), cae=dict(hL=FL(1, Hp), hR=FL(-1, Hp), mL=(0, .5, 0, 0), mR=(0, .5, 0, 0), cara={}), habla=dict(hR=OF(-1, Hp), mR=(0, .1, .2, 0), hL=FL(1, Hp), cara=dict(open=.7)),
            arriba=dict(hL=AR(1, Hp), hR=AR(-1, Hp), mL=(0, -.1, .2, 0), mR=(0, -.1, -.2, 0), cara=dict(open=1)), susto=dict(hL=CA(1, Hp), hR=CA(-1, Hp), mL=(0, 0, 0, 0), mR=(0, 0, 0, 0), cara=dict(susto=1)))[m])); t += rn.uniform(.9, 1.9)
    a = Actor(p, 0, T[5], [(0, dict(x=x, y=y, yaw=0, hL=FL(1, Hp), hR=FL(-1, Hp)))]+G_, sem=30+k, parp=[rn.uniform(0, T[5]) for _ in range(3)]); p.start(0, (x, y), 0); a.fija()
    S_ = SENT(Hp); g = T[6]; ya = mirar_a((xs, ys), (0, -2.9))+rn.uniform(-28, 28); z = rn.uniform(.1, 1.2); GG = [(g, dict(x=xs, y=ys, yaw=ya, **S_, head=(-4, 0, 0), cara=dict(frown=1))), (g+rn.uniform(0, .5), dict(head=(-8, mirar_a((xs, ys), (0, -2.9))-ya, rn.uniform(-6, 6))))]
    if k % 2: GG += [(g+z, dict(pel=(0, -.05, .24-Hp), spine=(24, 0, 0), cara=dict(closed=1, frown=1))), (g+z+.38, dict(pel=S_['pel'], spine=(6, 0, 0), head=(12, 0, -7), cara=dict(frown=1)))]   # intenta levantarse y cae
    else: GG += [(g+z, dict(hR=((-.34, -.12, Hp+.30), (0, -1, .1), (-.2, -.2, 1)), mR=(0, -.1, .2, 0), cara=dict(open=.8))), (g+z+.5, dict(hR=((-.24, -.22, Hp-.10), (1, 0, 0), (-.2, -.8, .5)), cara=dict(frown=1)))]
    a = Actor(p, g, T[7], GG, sem=60+k); p.start(a.n0, (xs, ys), ya); a.fija()
    for i in range(NP): p.visible(INI[i], i != 5)
# monedas ------------------------------------------------------------------------------------------------------------
def mano(i, p, f, S='R'):
    a = next(a for j, a in X if j == i and a.p is p); d = a.C[min(max(f, a.n0), a.n1)]; y = math.radians(float(d['yaw'][0])); z = Vector(d['h'+S][6:9]).normalized(); v = Vector(d['h'+S][:3])+z*.10+Vector(d['h'+S][3:6]).normalized().cross(z)*-.05
    return Vector((float(d['x'][0])+v.x*math.cos(y)-v.y*math.sin(y), float(d['y'][0])+v.x*math.sin(y)+v.y*math.cos(y), v.z))
f0 = INI[1]+round((tp+.10)*FPS); fa = INI[1]+round(1.36*FPS); y1 = math.radians(-22); p0 = Vector((-.12*math.cos(y1)+.34*math.sin(y1), PY_-.12*math.sin(y1)-.34*math.cos(y1)-.12, .05)); K = []
for f in range(f0, INI[2]+1):
    u = min(1, (f-f0)/(fa-f0)); m = mano(1, h, max(f, fa)); q = p0.lerp(m, u); q.z = p0.z+(m.z-p0.z)*u+4*.62*u*(1-u); K.append((f, q, (max(0, 1-u)*13+.2, 0, .35)))
moneda(f0, INI[2], K, 1.05)
for j in range(14): t = T[2]+.10*j+.02; p_ = vuelta(t); a = math.radians(p_[2]); t < T[3]-.05 and salta(round(t*FPS), INI[3], (p_[0], p_[1], .08), (-.5*math.sin(a)+rn.uniform(-.5, .5), .5*math.cos(a)+rn.uniform(-.5, .5), rn.uniform(2.6, 3.6)), esc=1.25)
for j in range(34): moneda(INI[3], INI[6]+0, [(INI[3], (rn.uniform(-3, 3.2), rn.uniform(-3.9, -1.4), .024), (pi/2, 0, rn.uniform(0, 6)))])
for j in range(6): t = T[3]+.5+.18*j; t < T[4]-.1 and salta(round(t*FPS), INI[4], ((.55 if j % 2 else -.6)+rn.uniform(-.1, .1), -2.95, .08), (rn.uniform(-.7, .7), rn.uniform(-.9, -.2), rn.uniform(2.6, 3.4)))
for j in range(30):
    if j < 14: f = INI[4]+4+j//5; b_ = Vector((.30+rn.uniform(-.25, .25), -2.95, 1.0)); salta(f, INI[5], b_, (rn.uniform(-1.8, 1.8), rn.uniform(.3, 1.4), rn.uniform(3.2, 5.0)))
    else: salta(INI[4]+rn.randint(0, 8), INI[5], (rn.uniform(-2, 2), rn.uniform(-3.7, -1.2), rn.uniform(1.9, 3.4)), (0, 0, -rn.uniform(0, 1)))
for j in range(26): moneda(INI[6], INI[7], [(INI[6], (rn.uniform(-2.2, 2.2), rn.uniform(-3.9, -2.2), .024), (pi/2, 0, rn.uniform(0, 6)))])
# polvo y estela
polvo(INI[1]+round(tp*FPS), (p0.x, p0.y+.1), (0, -.3), .8, 5)
for f in range(INI[2], INI[3], 2): p_ = vuelta(f/FPS); a = math.radians(p_[2]); polvo(f, p_, (-.35*math.sin(a), .35*math.cos(a)), 1.25, 3)
for f in range(INI[3], INI[3]+12): polvo(f, (frena(f/FPS)-.28, -2.85), (-.55, 0), 1.3, 2)
estela(2, vuelta)
# camara --------------------------------------------------------------------------------------------------------------
def mirada(t):
    i = max(k for k in range(NP) if T[k] <= t+1e-6); u = t-T[i]; w = W_(i); k = u/w; tem = Vector((math.sin(t*3.1)*.012+math.sin(t*7.3)*.004, math.sin(t*2.3+1)*.010, math.sin(t*3.7+2)*.010)); ob = lambda C, d, g, z: Vector((C[0]+d*math.sin(math.radians(g)), C[1]-d*math.cos(math.radians(g)), z)); V = lambda *q: Vector(q)
    if i == 0: C = (HX, HY-.05, cur(k, [(0, H+.55), (.5, H+.50), (1, .62)])); return ob(C, cur(k, [(0, 3.6), (.45, 2.3), (1, 2.75)]), cur(k, [(0, -38), (.6, 2), (1, 20)]), cur(k, [(0, 1.8), (.5, 1.2), (1, .55)]))+tem, V(*C), 33, cur(k, [(0, 6), (1, -4)])
    if i == 1: C = (-.05, PY_-.25, cur(u, [(0, .34), (tp+.05, .36), (.85, .82), (w, .92)])); im = .02*math.sin((u-tp)*70)*math.exp(-9*(u-tp)) if u > tp else 0; return ob(C, cur(u, [(0, 1.75), (tp, 1.55), (.9, 2.35), (w, 1.95)]), cur(k, [(0, 30), (1, -18)]), cur(k, [(0, .13), (.5, .30), (1, .80)]))+tem*.6+V(0, 0, im), V(*C), 28, cur(k, [(0, -8), (1, 4)])
    if i == 2: g = cur(k, [(0, -48), (.5, 20), (1, 80)]); C = V(*CC, .75).lerp(V(*vuelta(t)[:2], .75), .45); return ob(C, cur(k, [(0, 5.0), (.5, 6.0), (1, 4.5)]), g, cur(k, [(0, .8), (.45, 4.0), (1, 1.5)]))+tem, C, 26, cur(k, [(0, 9), (.5, -6), (1, 6)])
    if i == 3: C = (cur(u, [(0, .9), (.42, .05), (w, -.03)]), -2.8, .84); return ob(C, cur(u, [(0, 2.9), (.42, 3.5), (w, 2.85)]), cur(k, [(0, -32), (1, 18)]), cur(k, [(0, .5), (1, 1.15)]))+tem, V(*C), 30, cur(k, [(0, -7), (.5, 4), (1, -3)])
    if i == 4: C = (-.08, -2.6, cur(k, [(0, .80), (.35, 1.18), (1, 1.02)])); return ob(C, cur(k, [(0, 2.5), (.4, 3.1), (1, 2.6)]), cur(k, [(0, 16), (1, -14)]), cur(k, [(0, .35), (1, .55)]))+tem, V(*C), 28, cur(k, [(0, -8), (1, 5)])
    if i == 5: C = (0, -2.95, H+cur(k, [(0, .58), (1, .66)])); return ob(C, cur(k, [(0, 1.9), (.4, 1.35), (1, 1.65)]), cur(k, [(0, 14), (.5, -4), (1, -26)]), cur(k, [(0, 1.0), (1, 1.12)]))+tem*.8, V(*C), 36, cur(k, [(0, -4), (.5, 0), (1, 6)])
    C = V(cur(k, [(0, .05), (1, 0)]), cur(k, [(0, -1.8), (1, -.7)]), cur(k, [(0, .95), (1, .50)])); return V(cur(k, [(0, .55), (1, -.25)]), cur(k, [(0, -4.45), (1, -5.7)]), cur(k, [(0, 1.15), (.35, 1.45), (1, 3.1)]))+tem, C, 26, cur(k, [(0, 5), (1, 0)])
camara(mirada, entra=(2, 3), sale=(2,))
sc.frame_end = NF-1; dibuja()

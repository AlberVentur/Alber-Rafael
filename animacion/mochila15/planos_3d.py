"""De la historia corta (historia.py) a los planos del motor: camara, actores, objetos y sonidos."""
import os, sys, json, re, math
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]+[os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', q) for q in ('mas-rapido', 'juego-cuerda')]
import cosas; PERS, OBJS, CUARTOS = cosas.PERS, cosas.OBJS, cosas.CUARTOS
import importlib, un; HI = importlib.import_module(os.environ.get('HISTORIA', 'historia'))
_D = os.environ['LARGO']; GO = json.load(open(_D+'/golpes.json')); TOT = json.load(open(_D+'/tiempos.json'))['total']; P = {}; SON = []
HAB = dict(h='hc', k='kKj', d='dD', l=('l', 'lk'), x=('x', 'xk'), p=('p2', 'p'), m='m', b='b', t=('t', 'as')); HAB.update(getattr(HI, 'HAB', {})); LOM = dict(c=(.86, .52, 1.15), T=(.88, .52, 1.15), j=(.80, .51, 1.15), k=(.74, .50, 1.15), D=(.74, .50, 1.15), U=(.74, .50, 1.15))
CAMS = dict(px=(1.45, 36, .66), cu=(2.30, 36, .60), ms=(3.4, 33, .42), fs=(3.95, 31, .24), ws=(5.6, 29, .28)); ROOM = {k: v for k, v in dict(dormitorio=3.0, salon=3.6, pasillo=5.3, cantina=5.3, oficina=3.2, linain=3.2, cuarto3=3.0, sala3=3.6, cine=3.8, garaje=3.2, tienda=3.2, bano=3.2, secreto=3.4, centro=5, **getattr(cosas, 'ROOM_', {})).items()}
_PE = PERS; PERS = type('Reparto', (dict,), dict(__missing__=lambda s, k: s[k.lstrip('*')]))(_PE)
MASA = dict(GEN='g0 -1.9 .7 cae feliz m:h; .3 aplaude feliz | g3 1.9 .8 cae feliz m:h; .4 aplaude feliz | g1 -1.0 1.5 cae feliz m:h; .2 aplaude feliz | g4 1.0 1.6 cae feliz m:h; .5 aplaude feliz', GEN2='g0 -2.0 .7 arriba grita m:cam | g3 1.9 .6 arriba grita m:cam | g1 -1.0 1.4 arriba grita m:cam | g4 .9 1.3 arriba grita m:cam')
def tt(x, fi):   # 'F+.2' -> segundos dentro de la toma
    return round(max(0., eval(x.replace('F', repr(fi)))), 3) if isinstance(x, str) else x
def actor(s, fi, habla, n):
    tk = s.split(';'); c = tk[0].split(); q, x, y = c[0], float(c[1]), float(c[2]); k = {}; M = []; z0 = 0.; baja = 0.
    for i, m in enumerate([' '.join(c[3:])]+tk[1:]):
        w = m.split(); t = 0. if i == 0 else tt(w.pop(0), fi); o = []; cara = None
        for a in w:
            if a.startswith('va:'): v = a[3:].split(','); k['va'] = [(0, x, y)]+([(t, x, y)] if i else [])+[(tt(v[0], fi), float(v[1]), float(v[2]))]
            elif a.startswith('vu:'): v = a[3:].split(','); k['desliza'] = [(0, x, y), (tt(v[0], fi), float(v[1]), y)]
            elif a.startswith('mo:'): k['modo'] = a[3:]
            elif a.startswith('m:'): o.append('mira:'+a[2:])
            elif a == 'quieto': k['vivo'] = 0.; k['parp'] = []
            elif a in ('nd', 'corre'): pass
            else: o.append(a)
            if i == 0 and a.startswith('z:'): z0 = float(a[2:])
            if i == 0 and a in ('sienta', 'tumbado', 'intenta'): baja = -.26 if a == 'sienta' else -.55
        if habla and 'nd' not in w and t < fi+.05: o.append('dice')
        M.append((t, ' '.join(o)))
    if k.get('modo') == 'lento': k['fase'] = 0.
    if k.get('va'): k['manos'] = True if k.get('modo') == 'corre' and re.search(r'arriba|equilibrio', s) else None; k['manos'] is None and k.pop('manos')
    r = dict(q=q, x=x, y=y, h='; '.join(f'{t:g} {o}' for t, o in sorted(M, key=lambda z: z[0])), **k); r['_z'] = z0+baja; return r
VIVA = os.environ.get('CAMARA') == '2'   # camara con mucho mas zoom y recorrido
def viva(b, tam, mv, A, B, D, mm, zc, w, n):
    """cada toma: un recorrido grande y suave (acercarse + rodear al personaje) y, si dura, un golpe de zoom hacia la cara."""
    s = 1 if n % 2 else -1; fu = min(1., .55+.25*w); at = tam == 'at'; ZC = zc if zc is not None else A[2]+.07*D
    def P(t, c, d, az, dz=0., m=1., ro=0.):   # d: distancia, az: grados alrededor, m: lente
        a = math.radians(az+b['op'].get('az', 0)); return [t, c[0]+d*math.sin(a), c[1]-d*math.cos(a), ZC+(c[2]-A[2] if zc is None else 0)+dz, *c, mm*m, ro]
    az = 17*fu*s; up = lambda c, q: (c[0], c[1], c[2]+q)
    if mv == 'orb': k = [P(0, A, D*1.12, 40*fu*s, .10, 1, -2*s), P(w, B, D*.84, -32*fu*s, 0, 1.03, 1.5*s)]   # vuelta alrededor de lo que esta parado
    elif mv == 'crash': tc = min(w*.42, w-.22); k = [P(0, A, D*1.42, az*.7, .05, 1, 0), P(tc, A, D*1.32, az*.4, .04, 1, 1*s), P(tc+.17, B, D*.80, 0, 0, 1.02, -2*s), P(w, B, D*.70, -az*.3, 0, 1.04, -1*s)]   # zoom de golpe
    elif mv == 'in':
        if w > 2.3: k = [P(0, A, D*(1+.34*fu), az, .10*D/4, 1, -2.5*s), P(w*.52, A, D*1.06, az*.25, .02), P(w*.52+.34, B, D*.80, -az*.15, 0, 1.03, 1.2*s), P(w, B, D*.70, -az*.6, 0, 1.05, .4*s)]
        else: k = [P(0, A, D*(1+.34*fu), az, .10*D/4, 1, -2.5*s), P(w, B, D*(1-.27*fu), -az*.45, 0, 1.03, .6*s)]
    elif mv == 'out': k = [P(0, A, D*(1-.42*fu), -az*.6, 0, 1.04, 2*s), P(w, B, D*(1+.26*fu), az, .14*D/4, 1, 0)]
    elif mv in ('izq', 'der'):
        q = 1 if mv == 'der' else -1; l = min(1.25, .5*w+.2)*D/4.4; k = [P(0, (A[0]-q*l*.30, *A[1:]), D*1.16, -q*26*fu, .08, 1, -2*q), P(w, (B[0]+q*l*.22, *B[1:]), D*.84, q*18*fu, 0, 1.03, 1*q)]
    elif mv in ('up', 'dn'):
        q = 1 if mv == 'up' else -1; u = min(.75, .30*w+.1)*min(3, D/3.2); k = [P(0, up(A, -q*u*.34), D*1.16, az*.8, -q*u*.55, 1, 2*s), P(w, B, D*.84, -az*.5, q*u*.30, 1.02, 0)]
    else: k = [P(0, A, D*1.55, az*.5, .06, 1, -4*s), P(min(.28, w*.45), A, D*.92, 0, 0, 1, 1.5*s), P(w, B, D*(.92-.22*fu), -az*.55, 0, 1.04, 0)]
    if b['op'].get('lat'):   # entra con un barrido lateral
        q0 = k[0]; q1 = [min(.20, w*.3)]+q0[1:]; k = [q0[:4]+[q0[4]-2.6*s*D/4]+q0[5:], q1]+[q for q in k[1:] if q[0] > q1[0]+.08]
    R = []
    for q in k:
        q[3] = max(.16, q[3])
        if b['set'] in ROOM: X = ROOM[b['set']]-.3; q[1] = max(-X, min(X, q[1])); q[2] = max(-4.7, q[2]); q[3] = min(2.6, q[3])
        R.append(tuple(round(v, 3) for v in q))
    return R
def camara(b, acts, w, n):
    c = b['cam'].split(); tam = c[0]; mv = c[-1] if c[-1] in ('in', 'out', 'izq', 'der', 'up', 'dn', 'gol', 'orb', 'crash') and len(c) > 1 else 'in'; por = {a['q']: a for a in acts}; ini = lambda a: (a['x'], a['y']); fi = lambda a: tuple(a['va'][-1][1:]) if a.get('va') and a['va'][-1][0] <= w+.01 else ini(a) if not a.get('va') else tuple(a[k]+(a['va'][-1][1+j]-a[k])*min(1, w/a['va'][-1][0]) for j, k in enumerate('xy'))
    zc = None
    if tam == 'at': x, y, z, D, mm, zc = map(float, c[1].split(',')); A = B = (x, y, z)
    elif tam == 'hi': x, y = map(float, c[1].split(',')); return ('hi', x, y)
    else:
        D, mm, al = CAMS[tam]
        if ',' in (c[1] if len(c) > 1 else ''): x, y = map(float, c[1].split(',')); hs = [PERS[a['q']][0].get('H', .5)+a['_z'] for a in acts] or [.5]; A = B = (x, y, max(.55, sum(hs)/len(hs)+al)); S = []
        else:
            S = [por[q] for q in c[1].split('+')]; H = max(PERS[a['q']][0].get('H', .5)+max(-.2, min(a['_z'], 2.5)) for a in S); m = lambda f: tuple(sum(f(a)[k] for a in S)/len(S) for k in (0, 1)); z = H+al; a0, a1 = m(ini), m(fi); f_ = .75 if any(a.get('va') for a in S) else 1; me = tuple((p+q)/2 for p, q in zip(a0, a1)); A = tuple(q+(p-q)*f_ for p, q in zip(a0, me))+(z,); B = tuple(q+(p-q)*f_ for p, q in zip(a1, me))+(z,)
            if len(S) > 1: sp = max(abs(p['x']-q['x']) for p in S for q in S); D = max(D*.92, (sp/2+.62)*mm/18*1.06)
    if VIVA: return viva(b, tam, mv, A, B, D, mm, zc, w, n)
    zo = min(.30, .085*w+.05); la = min(.9, .30*w)*D/4.4; s = 1 if n % 2 else -1; X0 = s*.05*D; X1 = -s*.03*D; ZC = zc if zc is not None else A[2]+.16*D*.45; K = lambda A_, D_, dx, dz: (A_[0]+dx, A_[1]-D_, ZC+(A_[2]-A[2] if zc is None else 0)+dz)
    if mv == 'in': k = [(0, A, D*(1+zo*.5), X0, .05), (w, B, D*(1-zo*.5), X1, 0)]
    elif mv == 'out': k = [(0, A, D*(1-zo*.55), X0, 0), (w, B, D*(1+zo*.6), X1, .10*min(1.5, D/4))]
    elif mv in ('izq', 'der'): q = 1 if mv == 'der' else -1; k = [(0, (A[0]-q*la*.25,)+tuple(A[1:]), D*1.03, -q*la*.65, .03), (w, (B[0]+q*la*.25,)+tuple(B[1:]), D*(.97-zo*.2), q*la*.65, 0)]
    elif mv in ('up', 'dn'): q = 1 if mv == 'up' else -1; u = min(.5, .16*w)*min(3, D/3.2); k = [(0, (A[0], A[1], A[2]-q*u*.30), D*(1+zo*.3), X0, -q*u*.45), (w, B, D*(1-zo*.4), X1, q*u*.25)]
    else: k = [(0, A, D*1.20, X0*.5, .04), (min(.30, w*.5), A, D*.97, 0, 0), (w, B, D*(.97-zo*.3), X1*.3, 0)]
    R = []
    for t, a, d, dx, dz in k:
        O = K(a, d, dx, dz); O = (O[0], O[1], max(.16, O[2]))
        if b['set'] in ROOM and tam != 'at': O = (max(-ROOM[b['set']]+.3, min(ROOM[b['set']]-.3, O[0])), max(-4.7, O[1]), min(2.6, O[2]))
        R.append((round(t, 3), *[round(v, 3) for v in O], *[round(v, 3) for v in a], mm, round((-s if mv != 'hi' else 0)*(1.2 if t == 0 else 0), 2)))
    return R
n = 0
for ip, par in enumerate(un.PAR):
    L = P['%02d_0' % ip] = []
    for b in par:
        a0 = 0 if n == 0 else round((GO[n][0]-.10)*30)/30; a1 = round((GO[n+1][0]-.10)*30)/30 if n+1 < len(GO) else TOT; w = a1-a0; fi = GO[n][1]-a0; b['t0'], b['w'], b['fi'] = a0, w, fi; hb = HAB.get(b['q'], ()); txt = b['act']
        for k, v in MASA.items(): txt = re.sub(r'\b'+k+r'\b', v, txt)
        ls = [s.strip() for s in txt.split('|') if s.strip()]; ls2 = []
        for s in ls:
            if s.startswith('V'):   # companero que salta con el golpe
                xyz, q = s[1:].split(); x, y, h = map(float, xyz.split(',')); s = f'{q} {x} {y} cae duda m:h; F+.22 arriba susto m:h; F+.38 z:{h} arriba susto; F+.56 z:{h*.8:.2f} arriba susto; F+.78 z:0 agacha susto; F+1.02 recto cae susto'
            ls2.append(s)
        ks = [s.split()[0] for s in ls2]; ha = next((q for q in hb if q in ks), None); A = [actor(s, fi, q == ha, n) for s, q in zip(ls2, ks)]
        if ha: next(a for a in A if a['q'] == ha)['parp'] = []
        ob = [dict(o) for o in b['obj']]; op = dict(b['op']); fx = list(op.pop('fx', []))+([b['luz']] if b['luz'] else []); sin = op.pop('sinlomo', 0)
        for o in ob:
            for k in ('t0', 't1'):
                if k in o: o[k] = tt(o[k], fi)
            if 'va' in o: o['va'] = [(tt(v[0], fi), *v[1:]) for v in o['va']]
        if not sin: ob += [dict(n='mochilon', lomo=q, tam=LOM[q][2], alto=LOM[q][0], atras=LOM[q][1], pop=0, osc=2.5) for q in ks if q in LOM and 'tumbado' not in ls2[ks.index(q)]]
        for k in ('golpes', 'polvo'):
            if k in op: op[k] = [(tt(v[0], fi), *v[1:]) for v in op[k]]
        c = camara(b, A, w, n)
        if c[0] == 'hi': _, x, y = c; s = 1 if n % 2 else -1; zt = 2.55 if b['set'] in ROOM else 4.3; dy = 1.6 if b['set'] in ROOM else 2.7; c = [(0, x+.1*s, y-dy*1.08, zt*1.05, x, y, .25, 27 if b['set'] in ROOM else 32, 5*s), (round(w, 3), x-.1*s, y-dy*.92, zt*.92, x, y, .28, 27 if b['set'] in ROOM else 32, -4*s)]; c = [(0, x+.5*s, y-dy*1.2, min(2.6 if b['set'] in ROOM else 9, zt*1.18), *c[0][4:8], 16*s), (*c[1][:3], zt*.78, *c[1][4:8], -9*s)] if VIVA else c
        if b['cam'][:2] in ('px', 'cu') and 'cerca' not in fx: fx.append('cerca')
        for a in A: a.pop('_z')
        for e in b['s'].split(';'):
            if e.strip(): f, t = e.split(); SON.append((f, a0+tt(t if 'F' in t else float(t), fi), b['q'], n))
        L.append((b['t'], b['set'], 'pd fijo a=0', A, dict(op, fx=fx, obj=ob, ruta=c, pulso=.55 if VIVA else 0, a0=a0))); n += 1

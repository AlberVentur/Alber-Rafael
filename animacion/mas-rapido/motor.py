"""Montaje 2.5D a 1080p/30: laminas + ciclos + objetos, con sombra de silueta, halo azul, camara y efectos."""
import cv2, numpy as np, json, os, math, random, functools
cv2.setNumThreads(1)
R = os.environ.get('LARGO', '/tmp/claude-0/s/458786104243/scratchpad/largo')+'/'
AN, AL, FPS = 1920, 1080, 30
ESC = dict(maman=1.14, papa=1.16, gardien=1.13, directeur=1.16, chauffeur=1.13, speaker=1.13, rose=1.02, frere=.86, max=1.04, lina=.98)
ALTO = dict(heroe=1.44, maman=1.60*1.14, papa=1.62*1.16, gardien=1.58*1.13, directeur=1.62*1.16, chauffeur=1.58*1.13, speaker=1.58*1.13, rose=1.48*1.02, frere=1.40*.86, max=1.58*1.04, lina=1.58*.98)
alto = lambda q: ALTO.get(q, 1.58)
sm = lambda t: (lambda u: u*u*(3-2*u))(min(1., max(0., t)))
rebote = lambda t: 1 if t >= 1 else 0 if t <= 0 else 1-math.exp(-6*t)*math.cos(9*t)
def lee(f): return cv2.imread(f, -1)
@functools.lru_cache(90)
def sprite(d, i, mip):
    x = lee(f'{d}/{i:02d}.png')
    for _ in range(mip): x = cv2.pyrDown(x) if False else cv2.resize(x, (x.shape[1]//2, x.shape[0]//2), interpolation=cv2.INTER_AREA)
    a = x[..., 3:].astype(np.float32)/255; return np.dstack([x[..., :3]*a+.5, x[..., 3:]]).astype(np.uint8)   # premultiplicado, 8 bits
@functools.lru_cache(400)
def datos(d): return json.load(open(d+'/datos.json'))
@functools.lru_cache(16)
def objeto(n, mip):
    x = lee(R+f'obj/{n}.png')
    for _ in range(mip): x = cv2.resize(x, (max(1, x.shape[1]//2), max(1, x.shape[0]//2)), interpolation=cv2.INTER_AREA)
    a = x[..., 3:].astype(np.float32)/255; return np.dstack([x[..., :3]*a+.5, x[..., 3:]]).astype(np.uint8)
@functools.lru_cache(7)
def lamina(n, k=0):
    base = n.split('+')[0]; j = json.load(open(R+f'lam/{base}.json')); f = R+(f'lam/{n}_{k}.jpg' if '+' in n else f'lam/{n}.png'); x = cv2.imread(f)
    return cv2.GaussianBlur(x, (0, 0), j['bl']*1.25) if j['bl'] > .35 else x, j
def pega(F, S, M, alfa=1., recorte=None):
    """compone el sprite premultiplicado S con la matriz afin M (2x3) sobre F (float32), solo en su recuadro."""
    h, w = S.shape[:2]; c = np.array([[0, 0, 1], [w, 0, 1], [w, h, 1], [0, h, 1]], np.float32)@M.T; x0, y0 = np.floor(c.min(0)).astype(int)-1; x1, y1 = np.ceil(c.max(0)).astype(int)+2
    x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, F.shape[1]), min(y1, F.shape[0])
    if x1 <= x0 or y1 <= y0: return None
    m = M.copy(); m[0, 2] -= x0; m[1, 2] -= y0; q = cv2.warpAffine(S, m, (x1-x0, y1-y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0).astype(np.float32)
    if q.ndim == 2 or q.shape[2] == 1: q /= 255
    else: q[..., 3] /= 255
    return q, (x0, y0, x1, y1)
def funde(F, q, r, alfa=1.):
    x0, y0, x1, y1 = r; a = q[..., 3:]*alfa; F[y0:y1, x0:x1] = F[y0:y1, x0:x1]*(1-a)+q[..., :3]*alfa
SOM = np.array([99, 93, 102], np.float32)/np.array([169, 190, 229], np.float32)   # BGR: #665D63 sobre #E5BEA9
HALO = np.array([255, 74, 58], np.float32)
def halo(F, a, r, s, fuerza=.60):
    """resplandor azul alrededor de la silueta."""
    x0, y0, x1, y1 = r; g = int(26*s)+4; X0, Y0, X1, Y1 = max(0, x0-g), max(0, y0-g), min(AN, x1+g), min(AL, y1+g)
    if X1-X0 < 8 or Y1-Y0 < 8: return
    A = np.zeros((Y1-Y0, X1-X0), np.float32); A[y0-Y0:y1-Y0, x0-X0:x1-X0] = a; p = cv2.resize(A, ((X1-X0)//4+1, (Y1-Y0)//4+1), interpolation=cv2.INTER_AREA); p = cv2.GaussianBlur(p, (0, 0), max(1.2, 3.4*s)); A = cv2.resize(p, (X1-X0, Y1-Y0), interpolation=cv2.INTER_LINEAR)[..., None]*fuerza
    F[Y0:Y1, X0:X1] = F[Y0:Y1, X0:X1]*(1-A)+HALO*A
_r = np.random.default_rng(3); RUIDO = cv2.GaussianBlur(_r.random((512, 512)).astype(np.float32), (0, 0), 5); RUIDO = (RUIDO-RUIDO.min())/(RUIDO.max()-RUIDO.min())
def borra(q, M, D, ppu, rad, s):
    """deshace manos y brazos: recorta por distancia con ruido y filo celeste; devuelve puntos del filo para las particulas."""
    h, w = q.shape[:2]; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); d = np.full((h, w), 1e9, np.float32)
    for (px, py) in D: d = np.minimum(d, np.hypot(xx-px, yy-py))
    n = cv2.resize(RUIDO, (w, h), interpolation=cv2.INTER_LINEAR) if False else RUIDO[(yy*.9/s).astype(int) % 512, (xx*.9/s).astype(int) % 512]; e = d/ppu-(rad+(n-.5)*.16); k = np.clip(e/.006, 0, 1); f = np.clip(1-np.abs(e-.012)/.016, 0, 1)*(q[..., 3] > .5); q *= k[..., None]
    lu = np.array([255, 240, 150], np.float32); q[..., :3] = q[..., :3]*(1-f[..., None])+lu*f[..., None]*(q[..., 3:] > .01); ys, xs = np.nonzero(f > .5); return xs, ys
def lineas(F, t, sem, modo='h', n=26, alfa=.75):
    """lineas de velocidad dibujadas (h = horizontales, r = radiales)."""
    rn = random.Random(sem*1000+int(t*FPS)//1); L = np.zeros((AL, AN, 4), np.uint8); cc = [(255, 255, 255), (255, 227, 143), (60, 210, 255)]
    for i in range(n):
        c = cc[i % 3 if i % 5 == 0 else 0]; g = rn.choice((2, 3, 4, 6))
        if modo == 'h': y = rn.randrange(AL); x = rn.randrange(-300, AN); l = rn.randrange(180, 720); p = (x, y), (x+l, y)
        else: a = rn.uniform(0, 2*math.pi); r0 = rn.uniform(560, 760); r1 = r0+rn.uniform(160, 460); p = tuple((int(AN/2+r*math.cos(a)), int(AL/2+r*math.sin(a)*.72)) for r in (r0, r1))
        cv2.line(L, *p, (*c, 255), g, cv2.LINE_AA)
    a = L[..., 3:].astype(np.float32)/255*alfa; F[:] = F*(1-a)+L[..., :3]*a
CONF = [(109, 77, 255), (60, 210, 255), (244, 198, 56), (79, 216, 123), (240, 106, 176), (255, 255, 255), (60, 138, 255)]
def confeti(F, t, sem, n=90, z=1.):
    rn = random.Random(sem)
    for i in range(n):
        x = rn.uniform(-.05, 1.05); v = rn.uniform(.16, .36); y0 = rn.uniform(-.9, 1); s = rn.uniform(7, 16)*z; a0 = rn.uniform(0, 6); w = rn.uniform(-7, 7); y = (y0+v*t+.9) % 1.95-.45; X = (x+.02*math.sin(3*t+a0))*AN; Y = y*AL; k = abs(math.cos(a0+w*t))*.8+.2; c, q = math.cos(a0+w*t*.6), math.sin(a0+w*t*.6)
        P = np.array([[-s, -s*.6*k], [s, -s*.6*k], [s, s*.6*k], [-s, s*.6*k]])@np.array([[c, q], [-q, c]])+(X, Y)
        cv2.fillConvexPoly(F, np.int32(P*16), CONF[i % 7], cv2.LINE_AA, 4)
class Plano:
    """d: lamina, foco, talla, cam, actores, objs, fx, dur"""
    def __init__(s, d, sem): sprite.cache_clear(); s.d = d; s.sem = sem; s.J = lamina(d['lam'])[1]; s.dur = d['dur']; s.part = []; s.prep()
    def prep(s):
        d = s.d; J = s.J; s.s0 = AN/J['w']*1.10; s.fp = J['f']*s.s0; s.hy = (J['hz']-J['h']/2)*s.s0; A = d.get('act', [])
        def enc(foco, talla):
            """zoom y punto de mira (px desde el centro, a zoom 1)"""
            if talla == 'pg' or foco is None or not A: return 1.0*d.get('z', 1), (0., 0.)
            L = [A[i] for i in (foco if isinstance(foco, (list, tuple)) else [foco])]; z = sum(a['z'] for a in L)/len(L); x = sum(a['x']/a['z'] for a in L)*s.fp/len(L); h = max(alto(a['q']) for a in L); top = max(alto(a['q'])+a.get('y', 0) for a in L)
            vis, cen = dict(pe=(h*1.34+.12, h*.50), pm=(1.28, top-.46), pp=(.92, top-.30), pd=(1.75, top-.56), px=(.70, top-.27))[talla]; Z = max(1., AL/vis/(s.fp/z)); return Z*d.get('z', 1), (x+d.get('ox', 0)*AN/Z, s.hy+(J['hc']-cen)*s.fp/z+d.get('oy', 0)*AL/Z)
        t0 = d.get('talla', 'pg'); t1 = d.get('talla2', t0); s.c0 = enc(d.get('foco', 0), t0); s.c1 = enc(d.get('foco2', d.get('foco', 0)), t1)
    def camara(s, t):
        d = s.d; m = d.get('cam', 'in'); u = t/s.dur; e = sm(u); Z0, p0 = s.c0; Z1, p1 = s.c1; roll = 0; tx = 0
        k = {'in': (1.0, 1.13), 'out': (1.15, 1.0), 'fijo': (1.03, 1.06), 'golpe': (1.0, 1.0), 'corre': (1.0, 1.05), 'gira': (1.04, 1.12), 'lado': (1.10, 1.10), 'lado-': (1.10, 1.10)}[m]
        if d.get('talla2') or d.get('foco2') is not None: q = sm((t-d.get('tc', s.dur*.35))/.45); Z = Z0*(Z1/Z0)**q; p = [a+(b-a)*q for a, b in zip(p0, p1)]
        else: Z, p = Z0, list(p0)
        Z *= k[0]+(k[1]-k[0])*e; sg = 1 if s.sem % 2 else -1
        if m == 'golpe': Z *= 1+.26*rebote((t-d.get('tc', .25))/.5)
        if m == 'gira': roll = sg*(2.6-5.2*e); tx = sg*(.28-.56*e)
        elif m == 'lado': tx = -.42+.84*e
        elif m == 'lado-': tx = .42-.84*e
        else: tx = sg*(.13-.26*e); roll = sg*(.7-1.4*e)
        sh = d.get('tiembla', 0)
        if sh: h = sh*(math.exp(-3*max(0, t-d.get('tt', 0))) if d.get('tt') is not None else 1)*(t >= (d.get('tt') or 0)); p[0] += h*math.sin(t*61)/Z; p[1] += h*math.sin(t*47+1)/Z; roll += h*.03*math.sin(t*39)
        w = 0; b = s.dur-t   # barrido en los cortes marcados
        if d.get('barre0') and t < .17: w = -((.17-t)/.17)**2.2*900
        if d.get('barre1') and b < .14: w = ((.14-b)/.14)**2.2*900
        return Z, p, roll, tx, w
    def cuadro(s, i):
        d = s.d; t = i/FPS; Z, p, roll, tx, w = s.camara(t); J = s.J; S = s.s0*Z; A = d.get('act', []); lam = d['lam']; k = (i//3) % 6 if '+' in lam else 0; B, _ = lamina(lam, k); H, W = B.shape[:2]
        c, q = math.cos(math.radians(roll)), math.sin(math.radians(roll)); D = 9.; ox = -p[0]*Z-w*.55; oy = -p[1]*Z; v = d.get('vel', 0)
        # fondo: cubre siempre el cuadro
        bx = ox-s.fp*Z*tx/D; mg = 1.0; mx = max(0, (W*S-AN)/2-14*Z); my = max(0, (H*S-AL)/2-10*Z); cx = min(max(bx, -mx), mx) if not (v or w) else bx; cy = min(max(oy, -my), my); dx, dy = cx-bx, cy-oy
        ne = 0   # los bustos no deben ensenar su corte inferior
        for a_ in A:
            if not a_.get('t0', 0) <= t < a_.get('t1', 1e9) or 'ruta' in a_ or a_.get('vuela'): continue
            pz = s.fp*Z/max(.4, a_['z']+a_.get('vz', 0)*(t-a_.get('t0', 0))); pe_ = pz*ESC.get(a_['q'], 1); cl = a_['c']
            for tq, c2 in a_.get('luego', ()): cl = c2 if t >= tq else cl
            dr = s.carpeta(a_['q'], cl, pe_)
            if dr[-2:] == '_b': j_ = datos(dr); ne = max(ne, AL+24+abs(roll)*9-(AL/2+oy+dy+s.hy*Z+pz*(J['hc']-a_.get('y', 0))-(j_['suelo']-j_['h'])/j_['ppu']*pe_))
        s.falta = max(0, ne-.34*AL)
        if ne > 0: ne = min(ne, .34*AL); viejo = oy+dy+ne; oy = viejo; o2 = min(max(oy, -my), my); cy, dy = o2, o2-oy; dy += max(0, oy-o2); cy = o2; s.falta = max(s.falta, viejo-oy-dy)
        M = np.float32([[S*c, -S*q, 0], [S*q, S*c, 0]]); M[:, 2] = (AN/2+cx, AL/2+cy)-M[:, :2]@np.float32([W/2, H/2])
        if v:   # fondo que corre (cinta infinita en espejo)
            M[0, 2] -= v*t*s.fp*Z/D % (2*W*S)
        F = cv2.warpAffine(B, M, (AN, AL), flags=cv2.INTER_AREA if S < .7 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT_101)
        bl = int(abs(v)*5.2*Z+abs(w)*.16)
        if bl > 2: F = cv2.blur(F, (min(bl, 190)|1, 1))
        F = F.astype(np.float32); g = d.get('fx', ())
        if 'gris' in g: y = F@np.float32([.2, .55, .25]); F = F*.22+(y[..., None]*.70+np.float32([88, 62, 52]))*.78
        if 'acuarela' in g: hs = np.sin(np.arange(AL)/70+t*6)*26*sm(t/s.dur*1.4); mpx = np.tile(np.arange(AN, dtype=np.float32), (AL, 1))+hs[:, None].astype(np.float32); mpy = np.tile(np.arange(AL, dtype=np.float32)[:, None], (1, AN))-np.float32(np.abs(np.sin(np.arange(AN)/34.))*150*sm(t/s.dur)); F = cv2.remap(F, mpx, mpy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        rec = {}
        orden = sorted(range(len(A)), key=lambda n: -A[n]['z'])
        def coloca(a):
            tt = t-a.get('t0', 0); x = a['x']+a.get('vx', 0)*tt; z = a['z']+a.get('vz', 0)*tt; y = a.get('y', 0)
            if 'ruta' in a: x, z = [np.interp(t, [r[0] for r in a['ruta']], [r[j] for r in a['ruta']]) for j in (1, 2)]
            if a.get('salta'): y += a['salta']*abs(math.sin(math.pi*max(0, t-a.get('ts', 0))/.5))*(t >= a.get('ts', 0))
            if a.get('vuela'): u = (t-a.get('ts', 0)); y += max(0, 5.2*u-4.2*u*u) if u > 0 else 0
            P = s.fp*Z/max(.4, z); X = AN/2+ox+dx+P*(x-tx); Y = AL/2+oy+dy+s.hy*Z+P*(J['hc']-y); Yg = AL/2+oy+dy+s.hy*Z+P*J['hc']
            if roll: ex, ey = X-AN/2-cx, Y-AL/2-cy; X, Y = AN/2+cx+c*ex-q*ey, AL/2+cy+q*ex+c*ey; Yg += Y-(AL/2+cy+ey) 
            return X, Y, Yg, P
        def vis(a): return a.get('t0', 0) <= t < a.get('t1', 1e9)
        prep = {}
        for n in orden:
            a = A[n]
            if not vis(a): continue
            X, Y, Yg, P = coloca(a); P *= ESC.get(a['q'], 1); cl = a['c']
            for tq, c2 in a.get('luego', ()): cl = c2 if t >= tq else cl
            dr = s.carpeta(a['q'], cl, P); J2 = datos(dr); ppu = J2['ppu']; r = P/ppu; mip = 0
            while r < .5 and mip < 4: r *= 2; mip += 1
            nf = int(t*30*a.get('rit', 1)+a.get('fase', n*5)*2+1e-4) % J2['n']; Sx = sprite(dr, nf, mip); e = P/ppu*2**mip; hh, ww = Sx.shape[:2]; pie = J2['suelo']/2**mip; rot = math.radians(roll+a.get('rot', 0)+a.get('vrot', 0)*max(0, t-a.get('ts', 0))); fl = -1 if a.get('esp') else 1
            m = np.float32([[e*math.cos(rot)*fl, -e*math.sin(rot), 0], [e*math.sin(rot)*fl, e*math.cos(rot), 0]]); an = np.float32([ww/2, pie if not a.get('rot') and not a.get('vrot') else pie*.6]); dsp = 0 if not a.get('rot') and not a.get('vrot') else -(pie*.4)*e; m[:, 2] = (X, Y+dsp)-m[:, :2]@an
            prep[n] = (a, Sx, m, e, X, Y, Yg, P, J2['q'][nf], mip, dr, ppu)
        # sombras de silueta en el suelo, primero todas
        if not d.get('sinsombra'):
            K = None
            for n in orden:
                if n not in prep or A[n].get('sinsombra'): continue
                a, Sx, m, e, X, Y, Yg, P, qd, mip, dr, ppu = prep[n]
                if Yg > AL+260 or '_b' == dr[-2:]: continue
                hh, ww = Sx.shape[:2]; pie = datos(dr)['suelo']/2**mip; al = max(0, 1-(Yg-Y)/P*.55); av = a.get('alfa', 1)
                if 'alfa2' in a: av += (a['alfa2']-av)*sm((t-a.get('ta', 0))/a.get('da', .8))   # la sombra se va con su dueno
                if 'borra' in a and a['borra'][2] > 1: av *= 1-sm((t-a['borra'][0])/a['borra'][3])
                ms = np.float32([[e*.98, -e*.60, 0], [e*.10, e*.30, 0]]); ms[:, 2] = (X+(Yg-Y)*.5, Yg)-ms[:, :2]@np.float32([ww/2, pie-.03*P/e]); r_ = pega(F, Sx[..., 3:4].copy(), ms)
                if r_ is None: continue
                qs, r = r_; qs = qs if qs.ndim == 2 else qs[..., 0]
                if K is None: K = np.zeros((AL, AN), np.float32)
                x0, y0, x1, y1 = r; K[y0:y1, x0:x1] = np.maximum(K[y0:y1, x0:x1], qs*al*av)
            if K is not None: K = cv2.GaussianBlur(K, (0, 0), 1.6)[..., None]*.86; F *= 1-K*(1-SOM)
        for n in orden:
            if n not in prep: 
                continue
            a, Sx, m, e, X, Y, Yg, P, qd, mip, dr, ppu = prep[n]; al = a.get('alfa', 1)
            if 'alfa2' in a: al = al+(a['alfa2']-al)*sm((t-a.get('ta', 0))/a.get('da', .8))
            if a.get('parpadea'): al *= .55+.45*(math.sin(t*17+n) > -.2)
            for o in d.get('obj', ()):
                if o.get('tras') == n: s.pon(F, o, t, prep, roll, Z, (AN/2+ox+dx, AL/2+oy+dy+s.hy*Z, s.fp*Z, tx))
            r_ = pega(F, Sx, m)
            if r_ is None: continue
            qq, r = r_
            if 'borra' in a:
                ta, r0, r1, du = a['borra']; ra = r0+(r1-r0)*min(1, max(0, (t-ta)/du))
                if t >= ta or r0 > 0:
                    pt = [((np.float32([*(np.float32(qd[u][:2])/2**mip), 1])@m.T)-r[:2]) for u in a.get('donde', ('mL', 'mR'))]; xs, ys = borra(qq, m, pt, P, ra, max(.5, e))
                    if len(xs):
                        rr = random.Random(i*31+n)
                        for _ in range(5 if r1 > r0 or a.get('chispa') else 2): j = rr.randrange(len(xs)); s.part.append([xs[j]+r[0], ys[j]+r[1], rr.uniform(-60, 190), rr.uniform(-330, -110), t, rr.uniform(.35, .8), rr.uniform(.012, .027)*P, qq[ys[j], xs[j], :3].copy()])
            if g and 'gris' in g and a.get('gris'): y = qq[..., :3]@np.float32([.2, .55, .25]); qq[..., :3] = qq[..., :3]*.3+(y[..., None]*.75+qq[..., 3:]*np.float32([75, 52, 44]))*.7
            if a.get('estela'):   # rastro de velocidad
                x0, y0, x1, y1 = r; b_ = cv2.blur(qq, (int(P*.55)|1, 1)); ds = int(P*.30)*(-1 if a['estela'] > 0 else 1); m2 = m.copy(); m2[0, 2] += ds; r2 = pega(F, Sx, m2)
                if r2: q2 = cv2.blur(r2[0], (int(P*.6)|1, 1)); funde(F, q2, r2[1], .55*al)
            halo(F, qq[..., 3]*al, r, min(1.4, P/900+.25)); funde(F, qq, r, al)
            for o in d.get('obj', ()):
                if o.get('en') and o['en'][0] == n: s.pon(F, o, t, prep, roll, Z)
        for o in d.get('obj', ()):
            if not o.get('en') and o.get('tras') is None: s.pon(F, o, t, prep, roll, Z, (AN/2+ox+dx, AL/2+oy+dy+s.hy*Z, s.fp*Z, tx))
        s.efectos(F, t, g); 
        if s.part:
            viv = []
            for q_ in s.part:
                u = (t-q_[4])/q_[5]
                if u >= 1: continue
                viv.append(q_); x = q_[0]+q_[2]*(t-q_[4]); y = q_[1]+q_[3]*(t-q_[4]); l = q_[6]*(1-u*u); an = u*5+q_[2]; c_, s_ = math.cos(an)*l, math.sin(an)*l; co = q_[7] if int(q_[2]) % 4 else np.float32([255, 238, 168]); cv2.fillConvexPoly(F, np.int32([[x+c_, y+s_], [x-s_, y+c_], [x-c_, y-s_], [x+s_, y-c_]]), [float(v_) for v_ in np.maximum(co, 40)], cv2.LINE_AA)
            s.part = viv
        if abs(w) > 60: F = cv2.blur(F, (int(abs(w)*.11)|1, 1))
        F *= VIN
        return np.clip(F, 0, 255).astype(np.uint8)
    def carpeta(s, quien, cl, P):
        acc, gi = cl.split(':')[:2]; enc = 'b' if P > 700 and cl.count(':') < 2 else 'e' if cl.count(':') < 2 else cl.split(':')[2]; dr = R+f'sp/{quien}/{acc}_{gi}_{enc}'
        if not os.path.exists(dr+'/datos.json'):
            o = dr[:-1]+('e' if enc == 'b' else 'b')
            if os.path.exists(o+'/datos.json'): return o
            raise FileNotFoundError(dr)
        return dr
    def pon(s, F, o, t, prep, roll, Z, cam=None):
        """objeto: en=(actor,'mL') | xy=(fraccion pantalla) | w=(x,z,y) en el mundo; tam = alto en m (o fraccion de pantalla con xy)"""
        t0, t1 = o.get('t0', 0), o.get('t1', 1e9)
        if not t0 <= t < t1: return
        n = o['n']
        for tq, n2 in o.get('luego', ()): n = n2 if t >= tq else n
        J = json.load(open(R+f'obj/{n}.json')); pop = rebote((t-t0)/.35) if o.get('pop', 1) and t0 > 0 or o.get('pop') == 2 else 1; ob = objeto(n, 0); k0 = max(J['w'], J['h'])
        if o.get('en'):
            i, u = o['en']
            if i not in prep: return
            a, Sx, m, e, X, Y, Yg, P, qd, mip, dr, ppu = prep[i]; c = np.float32([*(np.float32(qd[u][:2])/2**mip), 1])@m.T; ox, oy = o.get('d', (0, 0)); x, y = c[0]+ox*P, c[1]-oy*P; h = o['tam']*P
        elif 'xy' in o:
            x, y = o['xy'][0]*AN, o['xy'][1]*AL; h = o['tam']*AL*(1+.05*math.sin(t*1.3) if not o.get('quieto') else 1)
            if 'xy2' in o: u = sm((t-t0)/o.get('dt', .6)); x += (o['xy2'][0]-o['xy'][0])*AN*u; y += (o['xy2'][1]-o['xy'][1])*AL*u
        else:
            wx, wz, wy = o['w']; tt = t-t0; wx += o.get('vx', 0)*tt; P = cam[2]/wz; x = cam[0]+P*(wx-cam[3]); y = cam[1]+P*(s.J['hc']-wy-o['tam']/2)
            if o.get('cae'): y0 = o['cae']; y -= P*max(0, y0-4.9*tt*tt)
            if o.get('sube'): y -= P*(5*tt-4.9*tt*tt)
            h = o['tam']*P
            if o.get('sombra', 1): cv2.ellipse(F, (int(x), int(cam[1]+P*(s.J['hc']-(wy if wy > .3 else 0)))), (int(h*J['w']/J['h']*.52)+1, int(h*.08)+2), 0, 0, 360, [float(v) for v in F[min(AL-1, max(0, int(cam[1]+P*s.J['hc'])))][min(AN-1, max(0, int(x)))]*SOM], -1, cv2.LINE_AA) if h < 1500 else None
        h *= pop
        if h < 3: return
        mip = 0; r = h/ob.shape[0]
        while r < .5 and mip < 5: r *= 2; mip += 1
        Sx = objeto(n, mip); e = h/Sx.shape[0]; ro = math.radians(o.get('rot', 0)+roll+o.get('osc', 0)*math.sin(t*4.5)+o.get('vrot', 0)*(t-t0)); m = np.float32([[e*math.cos(ro)*(o.get('esp') and -1 or 1), -e*math.sin(ro), 0], [e*math.sin(ro)*(o.get('esp') and -1 or 1), e*math.cos(ro), 0]]); an = np.float32([Sx.shape[1]/2, Sx.shape[0]*(0 if o.get('osc') and o.get('cuelga') else .5)]); m[:, 2] = (x, y)-m[:, :2]@an; r_ = pega(F, Sx, m)
        if r_ is None: return
        al = o.get('alfa', 1)
        if 'xy' in o and o.get('som', 1):   # sombra blanda detras de los objetos grandes
            q0, r0 = r_; x0, y0, x1, y1 = r0; g = int(h*.03)+3; X1, Y1 = min(AN, x1+g), min(AL, y1+g)
            if X1-g > x0 and Y1-g > y0: K = cv2.GaussianBlur(q0[:Y1-g-y0, :X1-g-x0, 3], (0, 0), max(1, g*.35))[..., None]*.5*al; F[y0+g:Y1, x0+g:X1] *= 1-K*(1-SOM)
        halo(F, r_[0][..., 3]*al, r_[1], min(1.2, h/700+.25), .5); funde(F, *r_, al)
    def efectos(s, F, t, g):
        for f in g:
            n, *v = f.split(':'); a = float(v[0]) if v else 0; b = float(v[1]) if len(v) > 1 else 1e9
            if not a <= t < b: continue
            if n == 'vel': lineas(F, t, s.sem, 'h', 22)
            elif n == 'rad': lineas(F, t, s.sem, 'r', 34)
            elif n == 'confeti': confeti(F, t-a, s.sem)
            elif n == 'flash': u = (t-a)/.35; F += (255-F)*max(0, 1-u)*.9
            elif n == 'negro': F *= 1-sm((t-a)/.5)
            elif n == 'abre': F *= sm((t-a)/.5)
            elif n == 'viento': lineas(F, t, s.sem, 'h', 9, .5)
            elif n == 'luz': u = .5+.5*math.sin((t-a)*5); F += (255-F)*sm((t-a)/1.2)*.42*np.float32([1, .96, .86])
            elif n == 'noche': F *= np.float32([.78, .50, .42])
            elif n == 'alba': F[:] = F*np.float32([.80, .84, 1.0])+np.float32([12, 14, 26])
            elif n == 'lluvia':
                rn = random.Random(5); 
                for _ in range(60): x, y, l = rn.randrange(AN), rn.randrange(AL), rn.randrange(9, 20); cv2.ellipse(F, (x, y), (l//3+1, l), 0, 0, 360, (255, 226, 190), -1, cv2.LINE_AA); cv2.circle(F, (x-l//8, y+l//3), max(1, l//6), (255, 255, 255), -1, cv2.LINE_AA)
y_, x_ = np.mgrid[-1:1:AL*1j, -1:1:AN*1j]; VIN = (1.02-.13*np.clip(np.hypot(x_*.9, y_*.9)-.62, 0, 1)**1.4*2)[..., None].astype(np.float32); del y_, x_

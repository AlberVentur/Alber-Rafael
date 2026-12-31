"""python monta3d.py carpeta i n [cuadros]   junta decorado reproyectado + publico + protagonistas, con halo azul, desenfoque de fondo y barridos -> carpeta/m/NNNN.jpg|png"""
import os, sys, json, numpy as np, cv2, OpenEXR
cv2.setNumThreads(2); sal, I_, N_ = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); J = json.load(open(sal+'/datos.json')); K, CAM, INI = J['claves'], J['cam'], J['INI']; W, H = 1920, 1080; HALO = np.array([255, 70, 45], np.float32); mem = {}
def clave(f):
    if f not in mem:
        for k in sorted(mem)[:-5]: del mem[k]
        n = f'{sal}/c/z{f:04d}.npy'
        if os.path.exists(n): z = np.load(n).astype(np.float32)
        else: z = OpenEXR.File(n[:-3]+'exr').channels(); z = next(iter(z.values())).pixels.astype(np.float32); z = (z[..., 0] if z.ndim == 3 else z).copy()
        z[(z < .01) | (z > 200)] = 200; mem[f] = (cv2.imread(f'{sal}/c/f{f:04d}.png').astype(np.float32), z)
    return mem[f]
yy, xx = np.mgrid[0:H//2, 0:W//2].astype(np.float32); xx = xx*2+.5; yy = yy*2+.5
def lleva(f, k):
    """imagen del decorado de la clave k vista desde la camara del cuadro f, y mascara de fiabilidad."""
    I, Z = clave(k)
    if f == k: return I, np.ones((H//2, W//2), np.float32)
    a, b = CAM[f], CAM[k]; Ra, Rb = np.array(a['R'], np.float32), np.array(b['R'], np.float32); fa, fb = a['mm']/36*W, b['mm']/36*W; M = Rb.T@Ra; t = Rb.T@(np.array(a['C'], np.float32)-np.array(b['C'], np.float32))
    X = (xx-W/2)/fa; Y = -(yy-H/2)/fa; D = [M[i, 0]*X+M[i, 1]*Y-M[i, 2] for i in range(3)]   # rayo del cuadro f en ejes de k, por unidad de profundidad
    d = cv2.remap(Z, *[c for c in _p(D, np.full_like(X, 12.), t, fb)[:2]], cv2.INTER_NEAREST, borderMode=cv2.BORDER_REPLICATE)
    for _ in range(7):   # punto fijo: la profundidad que se ve en k debe coincidir con la del rayo
        u, v, z = _p(D, d, t, fb); zk = cv2.remap(Z, u, v, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REPLICATE); d = np.clip(d*np.clip(zk/np.maximum(z, .05), .5, 2.), .1, 400)
    u, v, z = _p(D, d, t, fb); zk = cv2.remap(Z, u, v, cv2.INTER_NEAREST, borderMode=cv2.BORDER_CONSTANT, borderValue=0); ok = (np.abs(zk-z) < .02*z+.03).astype(np.float32)
    u, v = [cv2.resize(q, (W, H), interpolation=cv2.INTER_LINEAR)*2 for q in (u, v)]
    return cv2.remap(I, u+.5, v+.5, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), ok
def _p(D, d, t, fb):
    q = [D[i]*d+t[i] for i in range(3)]; z = np.maximum(-q[2], .03); return (q[0]/z*fb+W/2)/2-.5, (-q[1]/z*fb+H/2)/2-.5, z
def decorado(f):
    a = max(k for k in K if k <= f); 
    if a == f: return clave(f)[0].copy()
    b = min(k for k in K if k > f); A, ma = lleva(f, a); B, mb = lleva(f, b); w = (f-a)/(b-a); ma = cv2.GaussianBlur(ma, (0, 0), 1.2); mb = cv2.GaussianBlur(mb, (0, 0), 1.2); pa = (1-w)*(ma+.02); pb = w*(mb+.02); p = cv2.resize(pb/(pa+pb), (W, H))[..., None]; p = np.clip((p-.5)*2.5+.5, 0, 1); return A*(1-p)+B*p
def capa(c, f):
    n = f'{sal}/c/{c}{f:04d}.png'
    if not os.path.exists(n): return None
    q = cv2.imread(n, cv2.IMREAD_UNCHANGED).astype(np.float32); q[..., :3] *= q[..., 3:]/255; q[..., 3] /= 255
    return q if q.shape[1] == W else cv2.resize(q, (W, H), interpolation=cv2.INTER_AREA)
sobre = lambda F, q: F*(1-q[..., 3:])+q[..., :3]
def halo(F, a, s, fu):
    p = cv2.resize(np.clip((a-.75)*4, 0, 1), (W//4, H//4), interpolation=cv2.INTER_AREA); p = cv2.GaussianBlur(p, (0, 0), s/4); p = np.clip(cv2.resize(p, (W, H))[..., None]*1.15, 0, 1)*fu; return F*(1-p)+HALO*p
def barrido(F, n, dy=0):
    n = int(abs(n))
    if n < 5: return F
    k = np.hanning(n+2)[1:-1].astype(np.float32); return cv2.sepFilter2D(F, -1, k/k.sum(), np.ones(1, np.float32), borderType=cv2.BORDER_REPLICATE)
yy2, xx2 = np.mgrid[0:H, 0:W].astype(np.float32); VI = (1-.16*np.clip(np.hypot((xx2-W/2)/(W/2), (yy2-H/2)/(H/2))-.55, 0, 1)**1.5)[..., None]
# ---------------- luz y efectos por plano (LARGO/bloques.json)
FX = {}
try:
    n_ = int(os.path.basename(os.path.normpath(sal))[1:]); b_ = [b for b in json.load(open(os.environ['LARGO']+'/bloques.json')) if b['i'] == n_][0]; FX = {q[0]-b_['f0']: q[2] for q in b_['fx']}
except (KeyError, ValueError, IndexError, FileNotFoundError): pass
TON = dict(luna=((.90, .64, .53), (1.0, .89, .82)), lampara=((.80, .92, 1.02), (.91, .97, 1.01)), noche=((.80, .50, .40), (.97, .80, .72)), lluvia=((.80, .70, .64), (.95, .90, .87)), tarde=((.70, .90, 1.08), (.86, .97, 1.05)), alba=((.92, .95, 1.04), (.97, .98, 1.02)), agua=((1.75, .88, .22), (1.18, 1.0, .70)))   # BGR: fondo, personajes
def tono(F, fx, k):
    for n in fx:
        if n in TON: F = F*np.array(TON[n][k], np.float32)
    return F
def lineas(F, f, vel):
    r = np.random.default_rng(f//2*7+vel); M = np.zeros((H, W), np.uint8)
    for _ in range(46 if vel else 64):
        if vel: y = int(r.uniform(0, H)); x = int(r.uniform(-300, W)); cv2.line(M, (x, y), (x+int(r.uniform(200, 700)), y), 255, int(r.uniform(2, 7)), cv2.LINE_AA)
        else: a = r.uniform(0, 6.283); q = r.uniform(.70, .95); p = lambda R, d: (int(W/2+R*W*.62*np.cos(a+d)), int(H/2+R*H*.72*np.sin(a+d))); cv2.fillPoly(M, [np.array([p(q, 0), p(1.7, .012), p(1.7, -.012)])], 255, cv2.LINE_AA)
    m = cv2.GaussianBlur(M, (0, 0), 1).astype(np.float32)[..., None]/255*(.45 if vel else .75); return F*(1-m)+255*m
def lluvia(F, f, capa_):
    r = np.random.default_rng(5+capa_); n = (260, 90)[capa_]; x = r.uniform(-200, W+200, n); y = r.uniform(0, H, n); v = r.uniform(.85, 1.15, n)*(46, 82)[capa_]; l = (42, 95)[capa_]; M = np.zeros((H, W), np.uint8)
    for a, b, c in zip(x, y, v): q = (b+c*f) % (H+200)-100; p = (a-.16*(b+c*f)) % (W+200)-100; cv2.line(M, (int(p), int(q)), (int(p-.16*l), int(q+l)), 255, (2, 3)[capa_], cv2.LINE_AA)
    m = M.astype(np.float32)[..., None]/255*(.34, .42)[capa_]; return F*(1-m)+np.array([255, 236, 214], np.float32)*m
CO = np.array([[60, 90, 240], [60, 210, 255], [230, 170, 60], [120, 200, 90], [210, 110, 200]], np.float32)
def confeti(F, f):
    r = np.random.default_rng(9); F = F.copy()
    for i in range(110): x = r.uniform(0, W); y = r.uniform(0, H+100); v = r.uniform(5, 11); g = r.uniform(0, 6); s = r.uniform(8, 17); y = (y+v*f) % (H+60)-30; x = (x+40*np.sin(f*.07+g)) % W; a = f*.11+g; k = abs(np.sin(f*.16+g))*.8+.2; b = np.array([[np.cos(a)*s, np.sin(a)*s], [-np.sin(a)*s*.55*k, np.cos(a)*s*.55*k]]); p = np.array([[x, y]]); cv2.fillPoly(F, [np.int32(np.concatenate([p-b[0]-b[1], p+b[0]-b[1], p+b[0]+b[1], p-b[0]+b[1]]))], CO[i % 5].tolist(), cv2.LINE_AA)
    return F
def cuadro(f):
    F = decorado(f); F = cv2.GaussianBlur(F, (0, 0), 1.7); fx = FX.get(max((k for k in FX if k <= f), default=-1), []); F = tono(F, fx, 0); F = lluvia(F, f, 0) if 'lluvia' in fx else F; c = capa('c', f); p = capa('p', f); i = max(k for k in INI if k <= f); j = min(k for k in INI if k > f); g = f+1 if f+1 < j else f-1
    if c is not None: c[..., :3] = tono(c[..., :3], fx, 1); F = halo(F, c[..., 3], 7, .42); F = sobre(F, cv2.GaussianBlur(c, (0, 0), .7))
    v = abs(CAM[g]['yaw']-CAM[f]['yaw'])*CAM[f]['mm']/36*W; giro = v*.55 if v > 60 else 0; F = barrido(F, giro)
    if 'rad' in fx: F = lineas(F, f, 0)
    if 'vel' in fx: F = lineas(F, f, 1)
    if p is not None: p[..., :3] = tono(p[..., :3], fx, 1); F = halo(F, p[..., 3], 13, .62); F = sobre(F, barrido(p, giro*.45))
    if 'lluvia' in fx: F = lluvia(F, f, 1)
    if 'confeti' in fx: F = confeti(F, f)
    if 'flash' in fx and f-i < 6: q = (1-(f-i)/6)*.9; F = F*(1-q)+255*q
    return np.clip(F*VI, 0, 255).astype(np.uint8)
# ---------------- segundo acabado (ESTILO=2): luz calida con contraste, polvo en el aire, barrido segun la camara y destello
_r = np.random.default_rng(3); PO = _r.uniform((-6, -7, 0), (6, 6, 3.6), (1500, 3)); PR = _r.uniform(.005, .017, 1500); PV = _r.uniform(-.05, .05, (1500, 3)); PA = _r.uniform(.30, .80, 1500)
def ve(P, f): c = CAM[f]; q = (P-np.array(c['C']))@np.array(c['R']); z = -q[:, 2]; fo = c['mm']/36*W; zz = np.maximum(z, .05); return q[:, 0]/zz*fo+W/2, -q[:, 1]/zz*fo+H/2, z, fo
def curva(F, k=.34):
    x = np.clip(F, 0, 255); x *= np.float32(1/255); y = x*np.float32(-2*k); y += np.float32(3*k); y *= x; y += np.float32(1-k); y *= x; y *= np.float32(255); return y
def polvo(F, f):
    x, y, z, fo = ve(PO+PV*f/30, f); M = np.zeros((H, W), np.float32)
    for lo, hi, sg in ((.35, 1.2, 5.), (1.2, 7, 1.3)):
        m = np.zeros((H, W), np.uint8)
        for i in np.nonzero((z > lo) & (z <= hi) & (x > -40) & (x < W+40) & (y > -40) & (y < H+40))[0]: cv2.circle(m, (int(x[i]*8), int(y[i]*8)), int(min(34, max(1.6, PR[i]*fo/z[i]))*8), int(255*PA[i]*(.45 if lo < 1 else 1)), -1, cv2.LINE_AA, 3)
        M = np.maximum(M, cv2.GaussianBlur(m, (0, 0), sg).astype(np.float32)/255)
    m = M[..., None]; return F*(1-m*.75)+np.array([176, 226, 255], np.float32)*m*.75
def muevete(F, dx, dy):
    n = int(math.hypot(dx, dy))
    if n < 4: return F
    n = min(n, 90); s = 2 if n > 16 else 1; k = np.zeros((n//s+3,)*2, np.float32); c = k.shape[0]/2; a = math.atan2(dy, dx); l = n/s/2; cv2.line(k, (int((c-l*math.cos(a))*16), int((c-l*math.sin(a))*16)), (int((c+l*math.cos(a))*16), int((c+l*math.sin(a))*16)), 1., 1, cv2.LINE_AA, 4)
    if k.sum() == 0: return F
    k /= k.sum(); G = F if s == 1 else cv2.resize(F, (W//2, H//2), interpolation=cv2.INTER_AREA); G = cv2.filter2D(G, -1, k, borderType=cv2.BORDER_REPLICATE); return G if s == 1 else cv2.resize(G, (W, H), interpolation=cv2.INTER_LINEAR)
import math
RAY = cv2.GaussianBlur((np.abs(((xx2+yy2*.75)/W*2.1) % 1-.35) < .13).astype(np.float32), (0, 0), 60)*np.clip(1.15-yy2/H, 0, 1)*.16
VI2 = (1-.50*np.clip(np.hypot((xx2-W/2)/(W/2), (yy2-H/2)/(H/2))-.42, 0, 1)**1.4)[..., None]
_AX = np.array([0, .22, .5, .78, 1.]); _AZ = np.array([[92, 34, 10], [168, 84, 22], [232, 158, 66], [255, 216, 150], [255, 248, 226]], np.float32)   # del negro al blanco, en azules (BGR)
_LA = np.stack([np.interp(np.linspace(0, 1, 8192), _AX, _AZ[:, k]) for k in range(3)], -1).astype(np.float32)   # tabla
def azul(F): l = cv2.transform(F, np.array([[.114, .587, .299]], np.float32)*(1.12/255*8191)); return _LA[np.clip(l, 0, 8191).astype(np.uint16)]
def pausa(F, fx, u):
    """el mundo parado, en azul; 'onda:s' = se vuelve azul en un circulo que crece desde el segundo s de la toma."""
    if 'pausa' in fx: return azul(F)
    o = next((q for q in fx if q.startswith(('onda:', 'vuelta:', 'renace:'))), None)
    if o is None: return F
    k = u-float(o.split(':')[1])*30; ti = o[0]; fu_ = azul if ti != 'r' else (lambda A: A*.10+np.array([252, 250, 246], np.float32)*.90)   # onda: se para (azul); vuelta: vuelve a correr; renace: del blanco al color
    if k < 0: return F if ti == 'o' else fu_(F)
    r = 40+k*78+k*k*1.6; cx, cy = W*.40, H*.50; dx, dy = xx2-cx, yy2-cy; d = np.hypot(dx, dy)+1e-3; q = np.exp(-((d-r)/95)**2)*62*math.exp(-k*.035); F = cv2.remap(F.astype(np.float32), xx2-dx/d*q, yy2-dy/d*q, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)   # la onda deforma lo que toca
    m = np.clip((r-d)/60+.5, 0, 1)[..., None]; a = np.clip(1-np.abs(d-r)/85, 0, 1)[..., None]**1.6; m = m if ti == 'o' else 1-m; F = F*(1-m)+fu_(F)*m+np.array([255, 240, 165], np.float32)*a*1.05
    an = np.arctan2(dy, dx); ra = (np.clip(np.sin(an*17+1.3)*np.sin(an*7+.4), 0, 1)**2*np.clip(1-d/(r+700), 0, 1)*max(0, 1-k/16))[..., None]; F = F+np.array([255, 235, 170], np.float32)*ra*.75; fl = max(0, 1-k/5)**1.5*.55; return F*(1-fl)+255*fl
def resplandor(F, p, u):
    """la esfera de los cronometros (celeste o rosa) ilumina lo que tiene alrededor."""
    c = cv2.resize(p, (W//4, H//4), interpolation=cv2.INTER_AREA); G = np.zeros((H//4, W//4, 3), np.float32)
    for co in ((230, 207, 34), (168, 70, 255)): m = np.clip(1-np.abs(c[..., :3]-np.array(co, np.float32)).max(-1)/58, 0, 1)*(c[..., 3] > .9); G += np.array(co, np.float32)*(cv2.GaussianBlur(m, (0, 0), 7)*.55+cv2.GaussianBlur(m, (0, 0), 30)*1.25)[..., None]
    return F+cv2.resize(G, (W, H))*(.95+.15*math.sin(u*.35))
def separa(F, n): return F if n < 1 else np.stack([np.roll(F[..., 0], n, 1), F[..., 1], np.roll(F[..., 2], -n, 1)], -1)
def nada(F):
    """donde el decorado es magenta puro no hay nada: es la linea blanca que se come el mundo."""
    if ((F[..., 2] > 185) & (F[..., 1] < 70) & (F[..., 0] > 185)).mean() < .0004: return None
    m = np.clip((np.minimum(F[..., 0], F[..., 2])-F[..., 1]-26)/150, 0, 1).astype(np.float32); q = m[..., None]; F[:] = np.where(q < .92, np.clip((F-q*np.array([255, 0, 255], np.float32))/np.maximum(1-q, .08), 0, 255), 255); return cv2.GaussianBlur(cv2.dilate(m, np.ones((5, 5), np.uint8)), (0, 0), 1.6)
def blanco(F, m, f):
    g = cv2.resize(m, (W//8, H//8), interpolation=cv2.INTER_AREA); g = cv2.resize(cv2.GaussianBlur(g, (0, 0), 5)*.40+cv2.GaussianBlur(g, (0, 0), 17)*.50, (W, H))*(1+.10*math.sin(f*.21)); m = m[..., None]; F = F*(1-m)+255*m; return F+np.array([255, 244, 232], np.float32)*(g[..., None]*(1-m))*.75
_LE = {}
def letrero(t, tam, col, x, y):
    k = (t, tam, col, x, y)
    if k not in _LE:
        from PIL import Image, ImageDraw, ImageFont; import glob
        A = Image.new('L', (W, H)); fu = [q for n in ('Poppins-Bold', 'DejaVuSansMono-Bold', 'DejaVuSans-Bold', 'LiberationSans-Bold') for q in glob.glob('/usr/share/fonts/**/'+n+'.ttf', recursive=True)][0]; ImageDraw.Draw(A).text((x, y), t, 255, ImageFont.truetype(fu, tam)); q = np.asarray(A, np.float32)/255; so = cv2.GaussianBlur(np.roll(q, (3, 3), (0, 1)), (0, 0), 2)
        if len(_LE) > 12: _LE.clear()
        _LE[k] = (q[..., None], so[..., None])
    return _LE[k]
def pinta(F, *a): q, so = letrero(*a); F = F*(1-so*.6); return F*(1-q)+np.array(a[2], np.float32)*q
def seguridad(F, f):   # camara de vigilancia vieja
    l = F@np.array([.114, .587, .299], np.float32); F = F*.38+l[..., None]*np.array([.62, .70, .58], np.float32); F = separa(F, 3); F = F*(1-.13*((yy2//3) % 2))[..., None]; y = (f*9) % (H+300)-150; F = F*(1+.16*np.exp(-((yy2-y)/60)**2))[..., None]; r = np.random.default_rng(f); F = F+cv2.resize(r.normal(0, 9, (H//3, W//3)).astype(np.float32), (W, H))[..., None]
    F = pinta(F, 'CAM 03', 46, (235, 255, 235), 70, 52); F = pinta(F, f'JUEVES  11:59:{(f//30) % 60:02d}', 46, (235, 255, 235), 70, H-118)
    if f//15 % 2 == 0: F = pinta(F, 'REC', 46, (60, 60, 255), W-190, 52); cv2.circle(F := np.ascontiguousarray(F, np.float32), (W-222, 82), 17, (50, 50, 245), -1, cv2.LINE_AA)
    return F
_GRI = None
def grabado(F, f):   # video de un telefono con la pantalla rota
    global _GRI
    if _GRI is None:
        M = np.zeros((H, W), np.uint8); r = np.random.default_rng(4); L = lambda P, g: cv2.polylines(M, [np.int32(P)], False, 255, g, cv2.LINE_AA)
        for a in (.35, .95, 1.45, 2.1, 2.75, 3.6): p = np.array([W-250., 190.]); P = [p.copy()]; [P.append(P[-1]+np.array([math.cos(a+r.uniform(-.35, .35)), math.sin(a+r.uniform(-.35, .35))])*r.uniform(70, 170)) for _ in range(4)]; L(P, 3); L([P[2], P[2]+r.uniform(-90, 90, 2)], 2)
        for x, y, sx, sy in ((60, 60, 1, 1), (W-60, 60, -1, 1), (60, H-60, 1, -1), (W-60, H-60, -1, -1)): L([(x+90*sx, y), (x, y), (x, y+90*sy)], 6)
        _GRI = cv2.GaussianBlur(M, (0, 0), .8).astype(np.float32)[..., None]/255*.80
    F = F*np.array([1.06, 1.0, .95], np.float32)*(1-.05*((yy2//4) % 2))[..., None]; F = F*(1-_GRI)+255*_GRI; F = pinta(F, f'00:{(f//30) % 60:02d}', 44, (255, 255, 255), W//2-60, H-116)
    if f//15 % 2 == 0: cv2.circle(F := np.ascontiguousarray(F, np.float32), (112, 118), 19, (50, 50, 245), -1, cv2.LINE_AA)
    return pinta(F, 'REC', 44, (255, 255, 255), 144, 88)
def cuadro2(f):
    fx = FX.get(max((k for k in FX if k <= f), default=-1), []); i = max(k for k in INI if k <= f); j = min(k for k in INI if k > f); g = f+1 if f+1 < j else f-1; F = decorado(f); nd = nada(F); F = cv2.GaussianBlur(F, (0, 0), 6.5 if 'cerca' in fx else 2.6)
    F = curva(F*np.array([.68, .79, .88], np.float32), .55); F = tono(F, fx, 0); c = capa('c', f); p = capa('p', f); tp = np.array([.985, 1.0, 1.035], np.float32)
    def m_(z0): x, y, z, _ = ve(np.array([np.array(CAM[f]['C'])-np.array(CAM[f]['R'])[:, 2]*z0]), g); return (x[0]-W/2)*.45, (y[0]-H/2)*.45
    F = muevete(F, *m_(7.)); F = blanco(F, nd, f) if nd is not None else F; fa_ = next((q for q in fx if q.startswith('fan:')), None)
    if fa_ and c is not None: a_, b_ = map(float, fa_[4:].split(',')); u_ = (f-i)/max(1, j-i-1); c = c*np.float32(a_+(b_-a_)*u_*u_*(3-2*u_))   # se vuelve transparente
    if c is not None: c = muevete(c, *m_(4.5)); c = cv2.GaussianBlur(c, (0, 0), 3.2 if 'cerca' in fx else 1.) if 'nitido' not in fx else c; c[..., :3] = tono(c[..., :3]*tp*np.array([.88, .93, .97], np.float32), fx, 1); F = sobre(F, c)
    F = F+np.array([120, 200, 255], np.float32)*RAY[..., None]*(.15 if {'luna', 'noche', 'agua', 'lampara'} & set(fx) else 1)
    F = pausa(F, fx, f-i)
    if p is not None:
        p0_ = p.copy() if 'crono' in fx else None
        if 'pausa' in fx: h_ = cv2.GaussianBlur(cv2.resize(np.clip((p[..., 3]-.75)*4, 0, 1), (W//4, H//4), interpolation=cv2.INTER_AREA), (0, 0), 3.2); h_ = np.clip(cv2.resize(h_, (W, H))[..., None]*1.3, 0, 1)*.55; F = F*(1-h_)+np.array([255, 246, 214], np.float32)*h_   # filo de luz de los que siguen en movimiento
        al = p[..., 3]; so = cv2.GaussianBlur(cv2.resize(al, (W//4, H//4), interpolation=cv2.INTER_AREA), (0, 0), 7); so = cv2.resize(np.roll(so, (3, 5), (0, 1)), (W, H))[..., None]*.42; F = F*(1-so)+np.array([48, 18, 26], np.float32)*so   # sombra suave detras del personaje
        d = m_(3.); q = math.hypot(*d); p = muevete(p, d[0]*.35, d[1]*.35) if q > 14 else p; 
        ys = np.nonzero(p[..., 3].max(1) > 0)[0]; xs = np.nonzero(p[..., 3].max(0) > 0)[0]
        if len(ys): z_ = np.s_[ys[0]:ys[-1]+1, xs[0]:xs[-1]+1]; q_ = p[z_]; F[z_] = F[z_]*(1-q_[..., 3:])+tono(curva(q_[..., :3]/np.maximum(q_[..., 3:], 1e-3)*tp, .22), fx, 1)*q_[..., 3:]   # solo donde hay personaje
        F = resplandor(F, p0_, f-i) if 'crono' in fx else F
        o_ = next((q for q in fx if q.startswith('onda:')), None); F = separa(F, int(13*math.exp(-(f-i-float(o_[5:])*30)*.22))) if o_ and f-i >= float(o_[5:])*30 else F
    if 'vel' in fx: F = lineas(F, f, 1)
    if 'confeti' in fx: F = confeti(np.ascontiguousarray(F, np.float32), f)
    F = polvo(F, f) if os.environ.get('POLVO') else F; F = F*VI2   # sin motas en el aire, salvo que se pidan
    if 'aper' in fx: q = max(0., 1-(f-i)/22)**1.7; b_ = cv2.resize(cv2.GaussianBlur(cv2.resize(F, (W//8, H//8), interpolation=cv2.INTER_AREA), (0, 0), 14), (W, H)); F = F+b_*q*.8+255*q*np.clip(1.25-yy2/H*.75, 0, 1)[..., None]*.70
    if 'seg' in fx: F = seguridad(F, f)
    if 'grab' in fx: F = grabado(F, f)
    if 'flash' in fx and f-i < 5: q = (1-(f-i)/5)*.8; F = F*(1-q)+np.array([215, 240, 255], np.float32)*q
    return np.clip(F, 0, 255).astype(np.uint8)
if os.environ.get('ESTILO') == '2': cuadro = cuadro2
if __name__ == '__main__':
    os.makedirs(sal+'/m', exist_ok=True); L = [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else range(J['NF'])
    for f in list(L)[I_::N_]:
        o = f'{sal}/m/{f:04d}.jpg'
        if len(sys.argv) > 4 or not os.path.exists(o): cv2.imwrite(o, cuadro(f), [cv2.IMWRITE_JPEG_QUALITY, 97])

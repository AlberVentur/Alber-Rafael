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
TON = dict(luna=((.90, .64, .53), (1.0, .89, .82)), lampara=((.80, .92, 1.02), (.91, .97, 1.01)), noche=((.80, .50, .40), (.97, .80, .72)), lluvia=((.80, .70, .64), (.95, .90, .87)), tarde=((.70, .90, 1.08), (.86, .97, 1.05)), alba=((.92, .95, 1.04), (.97, .98, 1.02)))   # BGR: fondo, personajes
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
if __name__ == '__main__':
    os.makedirs(sal+'/m', exist_ok=True); L = [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else range(J['NF'])
    for f in list(L)[I_::N_]:
        o = f'{sal}/m/{f:04d}.jpg'
        if len(sys.argv) > 4 or not os.path.exists(o): cv2.imwrite(o, cuadro(f), [cv2.IMWRITE_JPEG_QUALITY, 97])

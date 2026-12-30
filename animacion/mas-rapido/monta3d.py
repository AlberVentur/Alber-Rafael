"""python monta3d.py carpeta i n [cuadros]   junta decorado reproyectado + publico + protagonistas, con halo azul, desenfoque de fondo y barridos -> carpeta/m/NNNN.jpg|png"""
import os, sys, json, numpy as np, cv2, OpenEXR
cv2.setNumThreads(2); sal, I_, N_ = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); J = json.load(open(sal+'/datos.json')); K, CAM, INI = J['claves'], J['cam'], J['INI']; W, H = 1920, 1080; HALO = np.array([255, 70, 45], np.float32); mem = {}
def clave(f):
    if f not in mem:
        for k in sorted(mem)[:-5]: del mem[k]
        z = OpenEXR.File(f'{sal}/c/z{f:04d}.exr').channels(); z = next(iter(z.values())).pixels.astype(np.float32); z = (z[..., 0] if z.ndim == 3 else z).copy(); z[(z < .01) | (z > 200)] = 200; mem[f] = (cv2.imread(f'{sal}/c/f{f:04d}.png').astype(np.float32), z)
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
def cuadro(f):
    F = decorado(f); F = cv2.GaussianBlur(F, (0, 0), 1.7); c = capa('c', f); p = capa('p', f); i = max(k for k in INI if k <= f); j = min(k for k in INI if k > f); g = f+1 if f+1 < j else f-1
    if c is not None: F = halo(F, c[..., 3], 7, .42); F = sobre(F, cv2.GaussianBlur(c, (0, 0), .7))
    v = abs(CAM[g]['yaw']-CAM[f]['yaw'])*CAM[f]['mm']/36*W; giro = v*.55 if v > 60 else 0; F = barrido(F, giro)
    if p is not None: F = halo(F, p[..., 3], 13, .62); F = sobre(F, barrido(p, giro*.45))
    return np.clip(F*VI, 0, 255).astype(np.uint8)
if __name__ == '__main__':
    os.makedirs(sal+'/m', exist_ok=True); L = [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else range(J['NF'])
    for f in list(L)[I_::N_]:
        o = f'{sal}/m/{f:04d}.jpg'
        if len(sys.argv) > 4 or not os.path.exists(o): cv2.imwrite(o, cuadro(f), [cv2.IMWRITE_JPEG_QUALITY, 97])

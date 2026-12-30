"""Cuadros intermedios por flujo optico entre dibujos vecinos de un ciclo (mano, brazo y cabeza se mueven sin saltos)."""
import cv2, numpy as np
_D = None
def _pre(x): x = x.astype(np.float32); x[..., :3] *= x[..., 3:]/255; return x
def _gris(p): return np.clip((p[..., :3]@np.float32([.2, .5, .3]))*.7+p[..., 3]*.0+(255-p[..., 3])*.45, 0, 255).astype(np.uint8)
def flujo(a, b):
    global _D
    if _D is None: _D = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); _D.setFinestScale(1)
    return _D.calc(_gris(a), _gris(b), None)
def medios(a, b, us):
    """a, b premultiplicados float32; devuelve los cuadros en las fracciones us."""
    h, w = a.shape[:2]; f, g = flujo(a, b), flujo(b, a); X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32)); R = []
    for u in us:
        A = cv2.remap(a, X-u*f[..., 0], Y-u*f[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); B = cv2.remap(b, X-(1-u)*g[..., 0], Y-(1-u)*g[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); R.append(A*(1-u)+B*u)
    return R
PARPADEAN = ('quieto', 'habla', 'piensa', 'jarras', 'serio', 'cruza', 'triste')
def completa(X, cab, ppu, acc, m):
    """todos los cuadros de un ciclo: X[i] dibujos reales (premultiplicados), m-1 intermedios entre cada par.
    Cuando los ojos se abren o cierran, la zona de los ojos sale entera del dibujo mas cercano, movida con la cabeza."""
    n = len(X); paso = 16//n; cer = [acc in PARPADEAN and i*paso >= 14 for i in range(n)]
    for i in range(n):
        j = (i+1) % n; us = [k/m for k in range(1, m)]; Q = medios(X[i], X[j], us)
        if cer[i] != cer[j]:
            h, w = X[i].shape[:2]
            for u, q in zip(us, Q):
                ci, cj = np.float32(cab[i][:2]), np.float32(cab[j][:2]); c = ci+(cj-ci)*u; s, cs = (X[i], ci) if u <= .5 else (X[j], cj); d = c-cs
                T = cv2.warpAffine(s, np.float32([[1, 0, d[0]], [0, 1, d[1]]]), (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
                y, x = np.mgrid[0:h, 0:w].astype(np.float32); e = np.hypot((x-c[0])/(.235*ppu), (y-c[1]-.0*ppu)/(.165*ppu)); k = np.clip((1.12-e)/.12, 0, 1)[..., None]; q[:] = q*(1-k)+T*k
        yield i*m, X[i]
        for k, q in enumerate(Q): yield i*m+k+1, q

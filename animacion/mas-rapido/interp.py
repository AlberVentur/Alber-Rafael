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

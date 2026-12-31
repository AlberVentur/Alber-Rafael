"""python entre.py carpeta capa(p|c) mide|haz   cuadros impares interpolados por flujo optico donde sale limpio.
mide -> escribe carpeta/falta_<capa>.txt con los impares que hay que dibujar de verdad;  haz -> crea carpeta/c/{capa}NNNN.png de los demas"""
import sys, os, json, numpy as np, cv2
cv2.setNumThreads(1); sal, cp, modo = sys.argv[1:4]; J = json.load(open(sal+'/datos.json')); INI, NF = J['INI'], J['NF']; D = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); n = lambda f: f'{sal}/c/{cp}{f:04d}.png'
def lee(f): a = cv2.imread(n(f), -1).astype(np.float32); a[..., :3] *= a[..., 3:]/255; return a
def gris(a, w): b = cv2.resize(a, (w, w*9//16), interpolation=cv2.INTER_AREA); return cv2.cvtColor(np.clip(b[..., :3]+90*(1-b[..., 3:]/255), 0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY)
def pares(a, b, W):   # a y b llevados al instante medio, al ancho W
    H = W*9//16; ga, gb = gris(a, 960), gris(b, 960); f1, f2 = [cv2.resize(D.calc(p, q, None), (W, H))*(W/960) for p, q in ((ga, gb), (gb, ga))]; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); A, B = [x if x.shape[1] == W else cv2.resize(x, (W, H), interpolation=cv2.INTER_AREA) for x in (a, b)]
    return cv2.remap(A, xx-.5*f1[..., 0], yy-.5*f1[..., 1], 1), cv2.remap(B, xx-.5*f2[..., 0], yy-.5*f2[..., 1], 1)
def limpio(a, b):   # desacuerdo entre las dos predicciones, en zonas (no en bordes finos)
    A, B = pares(a, b, 960); e = np.abs(A-B).max(2); e = cv2.erode(e, np.ones((3, 3))); return float((e > 45).sum())
if __name__ == '__main__':
    F = []
    for f in range(1, NF, 2):
        if f+1 >= NF or f in INI or f+1 in INI: F.append(f); continue
        if os.path.exists(n(f)): continue
        a, b = lee(f-1), lee(f+1)
        if modo == 'mide':
            if limpio(a, b) > 40: F.append(f)
        else: A, B = pares(a, b, a.shape[1]); m = (A+B)/2; m[..., :3] /= np.maximum(m[..., 3:]/255, 1e-3); cv2.imwrite(n(f), np.clip(m, 0, 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 1])
    if modo == 'mide': open(f'{sal}/falta_{cp}.txt', 'w').write(','.join(map(str, [f for f in F if not os.path.exists(n(f))]))); print('faltan', len(F), 'de', NF//2)

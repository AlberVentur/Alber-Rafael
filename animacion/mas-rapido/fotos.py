"""Pone fotos de campeones de verdad (los mismos personajes) dentro de los marcos de la vitrina."""
import os, shutil, random
from motor import *
def marcos(x, izq=0):   # izq: a su izquierda esta el cartel de la carrera, que no se toca
    h = cv2.cvtColor(x, cv2.COLOR_BGR2HSV); m = cv2.inRange(h, (18, 150, 190), (28, 255, 255)); c, H = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE); B = []
    for i, k in enumerate(c):
        if H[0][i][3] < 0:
            b = cv2.boundingRect(k)
            if b[0]+b[2] >= x.shape[1]-2 and b[3] > 120: b = (b[0], b[1], int(b[3]*.83), b[3])   # marco cortado por el borde
            if b[2]*b[3] > 15000 and .7 < b[2]/b[3] < .92 and b[0] > izq: B.append(b)
    B = [b for b in B if not any(o != b and o[0] <= b[0] and o[1] <= b[1] and o[1]+o[3] >= b[1]+b[3] and o[0]+o[2] >= b[0]+b[2]*.5 for o in B)]
    return sorted(B, key=lambda b: (b[1]//60, b[0]))
def foto(k, w, h):
    rn = random.Random(k*7+1); F = np.zeros((h, w, 3), np.float32); y = np.linspace(0, 1, h)[:, None, None]; F[:] = np.float32([236, 190, 120])*(1-y)+np.float32([250, 232, 205])*y
    F[int(h*.60):] = np.float32([84, 170, 104]); F[int(h*.72):] = np.float32([74, 104, 208])
    for q in (.80, .92): cv2.line(F, (0, int(h*q)), (w, int(h*q)), (235, 240, 246), max(1, h//150), cv2.LINE_AA)
    a, b = rn.sample(range(8), 2)
    for q, xx, e in ((a, .29, .92), (b, .70, 1.0)):
        dr = R+f'sp/gente{q}/fiesta_0_e'; J = datos(dr); P = h*.62*e; r = P/J['ppu']; mip = 0
        while r < .5 and mip < 4: r *= 2; mip += 1
        S = sprite(dr, rn.randrange(J['n']), mip); m = np.float32([[r, 0, 0], [0, r, 0]]); m[:, 2] = (w*xx, h*1.10)-m[:, :2]@np.float32([S.shape[1]/2, J['suelo']/2**mip])
        c = np.array([[0, 0, 1], [S.shape[1], S.shape[0], 1]], np.float32)@m.T; x0, y0 = np.maximum(np.floor(c[0]).astype(int)-1, 0); x1, y1 = min(w, int(c[1][0])+2), min(h, int(c[1][1])+2); m2 = m.copy(); m2[0, 2] -= x0; m2[1, 2] -= y0
        s = cv2.warpAffine(S, m2, (x1-x0, y1-y0), flags=cv2.INTER_LINEAR).astype(np.float32); s[..., 3] /= 255; funde(F, s, (x0, y0, x1, y1))
    return F
for n in ('vitrina', 'pasillo', 'affiche'):
    f = R+f'lam/{n}.png'; o = R+f'lam/{n}_original.png'
    if not os.path.exists(o): shutil.copy(f, o)
    x = cv2.imread(o); F = x.astype(np.float32); B = marcos(x, {'affiche': 1900, 'pasillo': 480}.get(n, 0)); print(n, len(B))
    for k, (bx, by, bw, bh) in enumerate(B):
        x0, y0, x1, y1 = [int(round(v)) for v in (bx+.073*bw, by+.065*bh, bx+.905*bw, by+.93*bh)]; x1 = min(x1, x.shape[1]); f_ = foto(k, int(round(.832*bw)), int(round(.865*bh))); y1 = min(y1, y0+f_.shape[0], x.shape[0]); x1 = min(x1, x0+f_.shape[1]); f_ = f_[:y1-y0, :x1-x0]
        F[y0:y1, x0:x1] = f_*.94+8; g = max(1, bw//80); cv2.rectangle(F, (x0, y0), (x1-1, y1-1), (120, 40, 34), g, cv2.LINE_AA)
    cv2.imwrite(f, np.clip(F, 0, 255).astype(np.uint8))

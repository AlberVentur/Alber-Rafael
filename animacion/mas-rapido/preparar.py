"""python preparar.py manifiesto | publico   (usa LARGO). El manifiesto dice que ciclos y a que tamano hacen falta."""
import sys, json, os, math, random
from motor import *
import planos as PL
def todos(tiempos=None):
    L = []; n = 0
    for k in sorted(PL.P):
        for j, (a, lam, ta, fo, ac, op) in enumerate(PL.P[k]): L.append(dict(op, id=f'{k}.{j}', clave=k, ini=a, lam=lam, talla=ta, foco=fo, act=ac, dur=op.get('dur', 3.))); n += 1
    return L
def manifiesto():
    need = {}
    for d in todos():
        J = json.load(open(R+f"lam/{d['lam'].split('+')[0]}.json")); p = Plano.__new__(Plano); p.d = d; p.J = J; p.sem = 0; p.dur = 3; p.part = []; p.prep(); Z = max(p.c0[0], p.c1[0])*(1.26 if d.get('cam') == 'golpe' else 1.13)
        for a in d['act']:
            P = p.fp*max(p.c0[0], p.c1[0])/min([a['z']]+[r[2] for r in a.get('ruta', ())])*ESC.get(a['q'], 1)*1.02
            for c in [a['c']]+[c for _, c in a.get('luego', ())]: k = (a['q'], c, 'b' if P > 700 and d['talla'] not in ('pe',) else 'e'); need[k] = max(need.get(k, 0), P*Z/max(p.c0[0], p.c1[0]))
    return need
# publico real en las gradas -------------------------------------------------
def tine(S, dh):   # otra camiseta: gira el tono de lo que no es piel ni contorno
    S = S.astype(np.float32); S[..., 3] /= 255; a = np.maximum(S[..., 3:], 1e-4); c = np.clip(S[..., :3]/a, 0, 255).astype(np.uint8); h = cv2.cvtColor(c, cv2.COLOR_BGR2HSV); y = np.arange(S.shape[0])[:, None]/S.shape[0]; m = (h[..., 1] > 90) & (h[..., 2] > 95) & (y > .52); h[..., 0] = np.where(m, (h[..., 0].astype(int)+dh) % 180, h[..., 0]).astype(np.uint8); r = S.copy(); r[..., :3] = cv2.cvtColor(h, cv2.COLOR_HSV2BGR).astype(np.float32)*S[..., 3:]; r[..., 3] *= 255; return np.clip(r+.5, 0, 255).astype(np.uint8)
def publico(nm, gan=False):
    base = cv2.imread(R+f'lam/{nm}.png').astype(np.float32); J = json.load(open(R+f'lam/{nm}.json')); H, W = base.shape[:2]; f, psi = J['f'], math.radians(J['giro']); fw = np.array([-math.sin(psi), math.cos(psi)]); rt = np.array([math.cos(psi), math.sin(psi)]); rn = random.Random(4); L = []
    for r in range(9):
        y, z = 7.6+1.05*r-.2, .9+.62*r
        for i in range(150):
            x = -44+.62*i+.31*(r % 2)+rn.uniform(-.05, .05); q = np.array([x-J['x'], y-J['y']]); d = q@fw; u = rn.random(), rn.random(), rn.random()
            if d < 1.5 or (gan and u[0] > .22) or (not gan and u[0] > .95): continue
            px, py = W/2+f*(q@rt)/d, J['hz']+f*(J['hc']-z)/d
            if -200 < px < W+200: L.append((d, px, py, f/d, u, x*3+r*7))
    L.sort(key=lambda a: -a[0]); print(nm, len(L), 'personas', flush=True); AC = ['fiesta:0', 'fiesta:0', 'aplaude:25', 'salto:15'] if not gan else ['quieto:0', 'triste:0', 'serio:0']
    cache = {}
    for k in range(1 if gan else 6):
        F = base.copy()
        for d, px, py, P, u, se in L:
            q = f'gente{int(u[1]*8) % 8}'; ac = AC[int(u[2]*len(AC)) % len(AC)]; dr = R+f'sp/{q}/{ac.replace(":", "_")}_e'
            if not os.path.exists(dr+'/datos.json'): ac = 'fiesta:0' if not gan else 'quieto:0'; dr = R+f'sp/{q}/{ac.replace(":", "_")}_e'
            J2 = datos(dr); r = P/J2['ppu']; mip = 0
            while r < .5 and mip < 5: r *= 2; mip += 1
            fr = int((k/6+u[0])*J2['n']) % J2['n']; dh = [0, 0, 24, 55, 90, 125, 150][int(se) % 7]; ck = (dr, fr, mip, dh)
            if ck not in cache: S = sprite(dr, fr, mip); cache[ck] = tine(S, dh) if dh else S
            S = cache[ck]; m = np.float32([[r, 0, 0], [0, r, 0]]); m[:, 2] = (px, py)-m[:, :2]@np.float32([S.shape[1]/2, J2['suelo']/2**mip]); h = max(0, .5-.3); r_ = pega(F, S, m)
            if r_: 
                qq, rr = r_
                if gan: y_ = qq[..., :3].mean(2, keepdims=True); 
                x0, y0, x1, y1 = rr; ds = int(P*.05)+1; a = qq[..., 3:]; F[y0:y1, x0+ds:min(W, x1+ds)] *= 1-(a[:, :max(0, min(W, x1+ds)-x0-ds)]*.42*(1-SOM)); funde(F, qq, rr)
        # la valla azul y la pista vuelven a quedar delante del publico
        yb = lambda X, Z, Y: None
        M = np.zeros((H, W), np.uint8); pts = []
        for X in np.linspace(-45, 45, 400):
            q = np.array([X-J['x'], 6.05-J['y']]); d = q@fw
            if d > .3: pts.append((W/2+f*(q@rt)/d, J['hz']+f*(J['hc']-1.1)/d))
        if pts: pts = sorted(pts); P_ = np.array([(pts[0][0]-1e4, pts[0][1])]+pts+[(pts[-1][0]+1e4, pts[-1][1]), (pts[-1][0]+1e4, 4*H), (pts[0][0]-1e4, 4*H)]); cv2.fillPoly(M, [np.int32(np.clip(P_, -30000, 30000))], 255, cv2.LINE_AA)
        a = M[..., None].astype(np.float32)/255; F = F*(1-a)+base*a
        if os.path.exists(R+f'lam/{nm}_arco.png'): q = lee(R+f'lam/{nm}_arco.png').astype(np.float32); a = q[..., 3:]/255; F = F*(1-a)+q[..., :3]*a
        cv2.imwrite(R+f"lam/{nm}+{'gan' if gan else 'pub'}_{k}.jpg", np.clip(F, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 94])
        if gan: [cv2.imwrite(R+f'lam/{nm}+gan_{j}.jpg', np.clip(F, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 94]) for j in range(1, 6)]
if __name__ == '__main__':
    if sys.argv[1] == 'manifiesto': N = manifiesto(); print(len(N), 'ciclos'); json.dump([list(k)+[v] for k, v in N.items()], open(R+'manifiesto.json', 'w'))
    elif os.path.exists(R+f"lam/{sys.argv[2]}+{'gan' if len(sys.argv) > 3 else 'pub'}_5.jpg"): print(sys.argv[2], 'ya hecho')
    else: publico(sys.argv[2], len(sys.argv) > 3)

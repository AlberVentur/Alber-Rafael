"""Foto de familia: mama, y papa con el brazo sobre unos hombros que ya no estan. Reutiliza el marco dibujado en objetos.py."""
import shutil, os
from motor import *
o = R+'obj/fotofam_original.png'; f = R+'obj/fotofam.png'
if not os.path.exists(o): shutil.copy(f, o)
x = lee(o); H, W = x.shape[:2]; c = cv2.inRange(x[..., :3], (225, 205, 165), (255, 245, 215)); ys, xs = np.nonzero(c); x0, x1, y0 = int(np.percentile(xs, .3)), int(np.percentile(xs, 99.7)), int(np.percentile(ys, .3)); g = cv2.inRange(cv2.cvtColor(x[..., :3], cv2.COLOR_BGR2HSV), (38, 70, 90), (75, 255, 255)); y1 = int(np.percentile(np.nonzero(g)[0], 99.7)); print(W, H, (x0, y0, x1, y1))
w, h = x1-x0, y1-y0; F = np.zeros((h, w, 3), np.float32); y = np.linspace(0, 1, h)[:, None, None]; F[:] = np.float32([240, 196, 130])*(1-y)+np.float32([252, 236, 214])*y
F[int(h*.74):] = np.float32([84, 172, 112]); cv2.circle(F, (int(w*.13), int(h*.20)), int(h*.09), (120, 220, 255), -1, cv2.LINE_AA)
for a, b, r in ((.55, .20, .06), (.60, .17, .08), (.66, .20, .06)): cv2.circle(F, (int(w*a), int(h*b)), int(h*r), (255, 255, 255), -1, cv2.LINE_AA)
for q, cl, xx in (('maman', 'quieto_25_e', .20), ('papa', 'posa_0_e', .52)):
    dr = R+f'sp/{q}/{cl}'; J = datos(dr); P = h*.80/1.75*ESC[q]; r = P/J['ppu']; S = lee(dr+'/00.png'); a = S[..., 3:].astype(np.float32)/255; S = np.dstack([S[..., :3]*a, S[..., 3:]]).astype(np.uint8); mip = 0
    while r < .5: S = cv2.resize(S, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); r *= 2; mip += 1
    m = np.float32([[r, 0, w*xx], [0, r, h*.97]]); m[:, 2] -= m[:, :2]@np.float32([S.shape[1]/2, J['suelo']/2**mip]); s = cv2.warpAffine(S, m, (w, h), flags=cv2.INTER_LINEAR).astype(np.float32); k = s[..., 3:]/255; cv2.ellipse(F, (int(w*(xx+.05)), int(h*.97)), (int(w*.09), int(h*.02)), 0, 0, 360, (60, 120, 84), -1, cv2.LINE_AA); F = F*(1-k)+s[..., :3]
x[y0:y1, x0:x1, :3] = np.clip(F, 0, 255); x[y0:y1, x0:x1, 3] = 255; cv2.rectangle(x, (x0, y0), (x1, y1), (120, 40, 34, 255), 4, cv2.LINE_AA); cv2.imwrite(f, x); open(R+'obj/fotofam_ok', 'w').write('1')

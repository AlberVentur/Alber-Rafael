#!/usr/bin/env python3
"""Face-tracked vertical crop of a landscape clip -> 1080x1920 enhanced mp4 (no audio)."""
import cv2, numpy as np, subprocess, sys, json
src, dst = sys.argv[1], sys.argv[2]
cap = cv2.VideoCapture(src); fps = cap.get(cv2.CAP_PROP_FPS) or 30
frames = []
while True:
    ok, f = cap.read()
    if not ok: break
    frames.append(f)
H, W = frames[0].shape[:2]; cw = int(round(H * 9 / 16)) // 2 * 2
cas = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
xs = np.full(len(frames), np.nan); ys = np.full(len(frames), np.nan)
for i in range(0, len(frames), 2):
    g = cv2.cvtColor(frames[i], cv2.COLOR_BGR2GRAY)
    fs = cas.detectMultiScale(g, 1.15, 5, minSize=(80, 80))
    if len(fs):
        x, y, w, h = max(fs, key=lambda r: r[2] * r[3]); xs[i] = x + w / 2; ys[i] = y + h / 2
idx = np.arange(len(frames)); ok = ~np.isnan(xs)
print('detections', ok.sum(), '/', len(frames) // 2)
cx = np.interp(idx, idx[ok], xs[ok])
# heavy smoothing: no jitter, slow camera-like follow
k = int(fps * 1.2) | 1; ker = np.ones(k) / k
cx = np.convolve(np.pad(cx, (k // 2, k // 2), mode='edge'), ker, mode='valid')
x0 = np.clip(cx - cw / 2, 0, W - cw).astype(int)
json.dump({'w': W, 'h': H, 'cw': cw, 'fps': fps, 'n': len(frames)}, open(dst + '.json', 'w'))
vf = ('hqdn3d=3:3:4:4,scale=1080:1920:flags=lanczos,unsharp=5:5:0.7:5:5:0.0,'
      'eq=contrast=1.06:saturation=1.08:gamma=1.03,colorbalance=rs=0.02:bs=-0.02:rm=0.01')
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{cw}x{H}', '-r', str(fps), '-i', '-',
                      '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', dst], stdin=subprocess.PIPE)
for f, a in zip(frames, x0): p.stdin.write(np.ascontiguousarray(f[:, a:a + cw]).tobytes())
p.stdin.close(); p.wait(); print('ok', dst)

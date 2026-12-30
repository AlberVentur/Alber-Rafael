"""rehace los cuadros intermedios de los ciclos hechos con una version anterior; sigue vigilando mientras se dibuja. python reinterp.py i n"""
import sys, os, json, glob, re, time, subprocess, zlib
from interp import *; from interp import _pre
src = open('ciclos.py').read(); lista = lambda v: re.findall(r"'(\w+)'", re.search(rf'^{v} = .*$', src, re.M).group(0)); VL, VV = lista('LENTAS'), lista('VIVAS'); R = '/tmp/claude-0/s/458786104243/scratchpad/largo/'
I, N_ = int(sys.argv[1]), int(sys.argv[2])
while True:
    fin = '\nciclos ' in open(R+'cadena.log', errors='ignore').read() or not subprocess.run(['pgrep', '-f', 'cadena.sh'], capture_output=True).stdout; hubo = 0
    for d in sorted(glob.glob(R+'sp/*/*/datos.json')):
        if zlib.crc32(d.encode()) % N_ != I: continue
        J = json.load(open(d)); a = d.split('/')[-2].split('_')[0]
        if J.get('v') == 3: continue
        if a not in VV:
            m = 4 if a in VL else 2; D = d[:-11]; X = [_pre(cv2.imread(f'{D}/{i:02d}.png', -1)) for i in range(0, J['n'], m)]
            for f, y in completa(X, [J['q'][i*m]['cab'] for i in range(len(X))], J['ppu'], a, m):
                if f % m: y[..., :3] /= np.maximum(y[..., 3:]/255, 1e-4); cv2.imwrite(f'{D}/{f:02d}.png', np.clip(y+.5, 0, 255).astype('u1'), [cv2.IMWRITE_PNG_COMPRESSION, 2])
        J['v'] = 3; json.dump(J, open(d+'.t', 'w')); os.rename(d+'.t', d); hubo += 1
    print(time.strftime('%T'), hubo, flush=True)
    if fin and not hubo: break
    if not hubo: time.sleep(15)
print('hecho')

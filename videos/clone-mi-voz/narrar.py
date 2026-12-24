# Uso: narrar.py MODELO REF.wav SALIDA PARTE TOTAL [idx,idx.. semilla]
import sys,os,re,time,torch,soundfile as sf
torch.set_num_threads(2)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as M
mod,ref,out,k,n=sys.argv[1:6]; k,n=int(k),int(n)
solo=[int(x) for x in sys.argv[6].split(',')] if len(sys.argv)>6 else None
sem=int(sys.argv[7]) if len(sys.argv)>7 else 7
L=[]
for l in open((os.environ.get('GUION') or os.path.dirname(os.path.abspath(__file__))+'/guion.txt')):
    l=l.strip()
    if not l or l[0]=='#': continue
    if l.startswith('@PAUSA'): continue
    if l[0]=='@':
        l=l.split(' ',1)[1] if ' ' in l else None
        if not l: continue
    L.append(l)
def dicho(t):
    for a,b in [('Claude Code','Claude Coud'),('Chatterbox','Cháterbox'),('YouTube','Yutub'),('dice Code.','dice Coud.'),('GitHub','Guit Jab'),('Three.js','Tri punto jota ese'),('3D','tres de'),('...',',')]: t=t.replace(a,b)
    return t
m=M.from_local(mod,'cpu'); m.prepare_conditionals(ref,exaggeration=.55); t0=time.time()
for i,t in enumerate(L):
    if (solo is None and i%n!=k) or (solo is not None and i not in solo): continue
    f=f'{out}/{i:03}.wav'
    if solo is None and os.path.exists(f): continue
    torch.manual_seed(sem+i); w=m.generate(dicho(t),language_id='es',exaggeration=.55,cfg_weight=.4,temperature=.7)
    sf.write(f,w.squeeze().numpy(),m.sr); print(i,round(w.shape[-1]/m.sr,2),round(time.time()-t0),flush=True)
print('FIN')

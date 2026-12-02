import numpy as np, wave, json, subprocess
from cues8 import shots
sh,T=shots(); N=int(T*24)+2
dur={l.split()[0]:float(l.split()[1]) for l in open('v8_dur.txt')}
def load(k):
    a=subprocess.run(['ffmpeg','-v','error','-i',f'v8/{k}.wav','-ac','1','-ar','48000','-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(a,np.int16).astype(float)/32768
L={}
for s in sh:
    for off,k,lk in s['C']:
        end=s['t0']+off+dur[k]
        if end>s['t0']+s['d']+0.01: print('OVER',k,round(end-(s['t0']+s['d']),2))
        if lk=='-': continue
        x=load(k); hop=2000; env=np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x),hop)])
        env=np.clip(env/ (np.percentile(env,95)+1e-9),0,1); arr=L.setdefault(lk,[0.0]*N); st=int(round((s['t0']+off)*24))
        for i,v in enumerate(env):
            if st+i<N: arr[st+i]=round(float(v),2)
json.dump(L,open('lip8.json','w')); print({k:sum(1 for v in a if v>0.1) for k,a in L.items()})

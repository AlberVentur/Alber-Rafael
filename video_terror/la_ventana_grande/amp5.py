import json, numpy as np, soundfile as sf
TL=json.load(open('timeline.json')); FPS=24; N=int(TL['total']*FPS)+2
out={}
for sh in TL['shots']:
    for l in sh['lines']:
        if not l['lip']: continue
        a,sr=sf.read(l['file']); arr=out.setdefault(l['lip'],np.zeros(N))
        t0=sh['start']+l['s']
        for i in range(int(t0*FPS), min(N, int((t0+len(a)/sr)*FPS)+1)):
            s=int((i/FPS-t0)*sr)
            if 0<=s<len(a): arr[i]=max(arr[i], np.sqrt(np.mean(a[s:s+int(sr/FPS)]**2)))
for k,v in out.items(): out[k]=np.clip(v/(np.percentile(v[v>0],95)+1e-9),0,1).round(3).tolist()
json.dump(out,open('amp.json','w')); print({k:len(v) for k,v in out.items()})

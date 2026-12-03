import json, numpy as np, soundfile as sf
SR=48000; N=300
def track(items):
    out=np.zeros(N)
    for f,at in items:
        a,_=sf.read(f)
        for i in range(N):
            s=int((i/30-at)*SR); 
            if 0<=s<len(a): out[i]=max(out[i], np.sqrt(np.mean(a[s:s+1600]**2)))
    out=out/ (out.max()+1e-9); return np.clip(out*1.4,0,1).round(3).tolist()
json.dump({"dad":track([("dad1_fx.wav",1.7)]),"kid":track([("kid1_fx.wav",4.65),("kid2_fx.wav",6.1)])},open("amp.json","w"))

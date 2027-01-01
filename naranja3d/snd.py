import numpy as np, wave, scene
sr=48000; rng=np.random.default_rng(2); out=np.zeros(sr*5)
V=[1]+[(b-a)/24*28/2/16.33 for a,b in zip(scene.IMP,scene.IMP[1:])]
print(V)
for i,(im,v) in enumerate(zip(scene.IMP,V)):
    n=int(.35*sr); t=np.arange(n)/sr; j=1+.03*rng.standard_normal()
    f=(95+85*np.exp(-t/.022))*j                          # soft round thud
    x=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t/.065)
    for fr,am,dc in((287,.30,.04),(521,.20,.026),(884,.10,.016)): x+=am*np.sin(2*np.pi*fr*j*t)*np.exp(-t/dc)   # wood
    k=rng.standard_normal(n); k=np.convolve(k,np.hanning(24)/12,'same'); x+=.35*k*np.exp(-t/.006)
    x*=np.minimum(1,t/.0012); s=int((im-1)/24*sr); m=min(n,len(out)-s); out[s:s+m]+=(x*v**1.0*(.85))[:m]
# faint rolling rumble
t=np.arange(len(out))/sr; a=(scene.IMP[-1]-1)/24; b=(scene.ROLL_END-1)/24
e=np.clip((t-a)/.1,0,1)*np.clip((b-t)/(b-a),0,1)*(t>a)
nz=np.fft.rfft(rng.standard_normal(len(out))); fq=np.fft.rfftfreq(len(out),1/sr)
nz=np.fft.irfft(nz*np.exp(-((fq-170)/120)**2)); nz/=nz.std(); out+=nz*e**1.3*.022
# small room
ir=np.zeros(int(.25*sr)); ti=np.arange(len(ir))/sr; ir[:]=rng.standard_normal(len(ir))*np.exp(-ti/.05)*.010; ir[0]=1
out=np.fft.irfft(np.fft.rfft(out,2**19)*np.fft.rfft(ir,2**19))[:len(out)]; out*=.75/abs(out).max()
w=wave.open('s.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype('<i2').tobytes())
env=np.abs(out[:sr*5]).reshape(120,-1).max(1); print([round(float(x),2) for x in env])

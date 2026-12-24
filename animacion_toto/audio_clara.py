import numpy as np, wave, subprocess
SR=44100; D=20.0; N=int(SR*D)
rng=np.random.default_rng(3)
out=np.zeros(N)
def add(sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig)); out[i:j]+=sig[:j-i]*g
def env(n,a,r):
    e=np.ones(n); a=int(a*SR); r=int(r*SR)
    if a: e[:a]=np.linspace(0,1,a)
    if r: e[-r:]*=np.linspace(1,0,r)
    return e
def lp(x,a):  # one-pole lowpass, a in (0,1)
    y=np.zeros_like(x); s=0
    for i in range(len(x)): s+= a*(x[i]-s); y[i]=s
    return y
def lpf(x,cut):
    a=1-np.exp(-2*np.pi*cut/SR); 
    from itertools import accumulate
    return lp(x,a)
def read(f):
    w=wave.open(f); d=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.0; return d
def tone(f,d,typ='sine'):
    t=np.arange(int(d*SR))/SR
    if typ=='sine': return np.sin(2*np.pi*f*t)
    if typ=='tri': return 2*np.abs(2*((f*t)%1)-1)-1
    if typ=='saw': return 2*((f*t)%1)-1

def whoosh(d,f0,f1,g=1):
    n=int(d*SR); x=rng.normal(0,1,n); e=np.sin(np.linspace(0,np.pi,n))**2
    cut=np.linspace(f0,f1,n); s=0; s2=0; y=np.zeros(n)
    for i in range(n):
        a=1-np.exp(-2*np.pi*cut[i]/SR); s+=a*(x[i]-s); s2+=a*(s-s2); y[i]=s-s2
    return (x*0.15+y*3)*e*g
def pluck(f,d=0.25):
    t=np.arange(int(d*SR))/SR
    return (np.sin(2*np.pi*f*t)+0.4*np.sin(4*np.pi*f*t)+0.15*np.sin(6*np.pi*f*t))*np.exp(-t*16)

def music_seg(t0,t1,g,bass,mel,step):
    k=0; t=t0
    while t<t1:
        i=int(t*SR)
        for f,gg,d in [(bass[k%len(bass)],0.5,0.3),(mel[k%len(mel)],0.25,0.22)]:
            if f:
                s=pluck(f,d); j=min(N,i+len(s), int(t1*SR)); out[i:j]+=s[:j-i]*gg*g
        t+=step; k+=1
music_seg(0,3.68,0.5,[98,0,147,0,123.5,0,147,0],[392,0,440,494,0,440,392,0,330,0,392,0,440,0,0,0],0.25)
music_seg(10.1,13.3,0.35,[73.4,0,0,0,82.4,0,0,0],[0,0,293.7,0,0,311.1,0,0],0.3)   # sneaky night
music_seg(16.2,20,0.45,[98,0,147,0,123.5,0,147,0],[523.3,0,587.3,659.3,0,587.3,523.3,0],0.22)
n=int(0.25*SR); tt=np.arange(n)/SR; fr=900*np.exp(-tt*8)+120; ph=np.cumsum(2*np.pi*fr/SR)
add(lpf((np.sign(np.sin(ph))*0.5+rng.normal(0,0.3,n))*env(n,0.005,0.1),3000),3.62,0.3)
for t0,g in [(0.15,0.4),(3.7,0.5),(4.9,0.5),(7.85,0.4),(9.45,0.3),(10.05,0.35),(13.35,0.3),(14.8,0.5),(16.2,0.35)]: add(whoosh(0.3,600,4000),t0,g)
for ft in np.arange(1.65,2.3,0.18):
    m=int(0.05*SR); add(lpf(rng.normal(0,1,m),1500)*np.exp(-np.arange(m)/SR*70),ft,0.35)
for ft in np.arange(10.2,11.8,0.27):
    m=int(0.05*SR); add(lpf(rng.normal(0,1,m),1200)*np.exp(-np.arange(m)/SR*70),ft,0.2)
add(lpf(rng.normal(0,1,int(0.4*SR)),4000)*env(int(0.4*SR),0.02,0.2),2.35,0.3)
for t0,t1 in [(2.4,3.68),(13.5,14.78)]:
    n=int((t1-t0)*SR); tt=np.arange(n)/SR
    add(lpf(rng.normal(0,1,n),300)*(0.5+0.5*np.sin(2*np.pi*22*tt))*np.linspace(0.2,1,n)*env(n,0.05,0.05),t0,0.5)
n=int(0.18*SR); tt=np.arange(n)/SR; add(np.sin(2*np.pi*(1800+1200*tt/0.18)*tt)*env(n,0.01,0.05),3.7,0.12)
def thud(t0,g):
    n=int(0.8*SR); tt=np.arange(n)/SR
    add(np.sin(2*np.pi*(70*np.exp(-tt*4)+40)*tt)*np.exp(-tt*6)+lpf(rng.normal(0,1,n),700)*np.exp(-tt*20)*2,t0,g)
thud(4.0,0.9); thud(15.15,0.9)
for tw in [4.15,4.3,4.45,15.3,15.45]:
    n=int(0.12*SR); tt=np.arange(n)/SR; add(np.sin(2*np.pi*(2600+900*np.sin(2*np.pi*14*tt))*tt)*env(n,0.01,0.05),tw,0.07)
n=int(0.75*SR); tt=np.arange(n)/SR
add((np.sin(2*np.pi*220*tt)+0.5*np.sin(2*np.pi*440*tt+np.sin(2*np.pi*6*tt)))*env(n,0.05,0.1),5.1,0.08)
for b in [5.15,5.35,5.55,5.75]: add(tone(1760,0.06)*env(int(0.06*SR),0.005,0.03),b,0.08)
def clunk(t0,g):
    n=int(0.35*SR); tt=np.arange(n)/SR; add((np.sin(2*np.pi*160*tt)+0.6*np.sin(2*np.pi*413*tt))*np.exp(-tt*12)+lpf(rng.normal(0,1,n),2500)*np.exp(-tt*40),t0,g)
clunk(6.45,0.45); clunk(6.6,0.45); clunk(12.2,0.55); clunk(12.6,0.55)
n=int(0.8*SR); tt=np.arange(n)/SR; add((np.sin(2*np.pi*1318.5*tt)+0.5*np.sin(2*np.pi*2637*tt))*np.exp(-tt*5),6.75,0.18)
for i,f in enumerate([233.1,220,207.7,196]):
    d=0.18 if i<3 else 0.5; s=tone(f,d,'saw')*(1+0.15*np.sin(2*np.pi*6*np.arange(int(d*SR))/SR)); s=lpf(s*env(len(s),0.02,0.06),1200); add(s,6.9+i*0.18,0.25)
n=int(0.6*SR); tt=np.arange(n)/SR; add(np.sin(2*np.pi*(55*np.exp(-tt*2)+35)*tt)*np.exp(-tt*4),9.45,0.5)
out/=max(1e-6,np.abs(out).max())*1.05
w=wave.open('sfx_clara.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')

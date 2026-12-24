import numpy as np, wave, subprocess
SR=44100; D=10.0; N=int(SR*D)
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
# ---- sneaky pizzicato music 0..5.85 (bpm 132)
bpm=132; beat=60/bpm
def pluck(f,d=0.25,g=1):
    t=np.arange(int(d*SR))/SR
    s=(np.sin(2*np.pi*f*t)+0.4*np.sin(4*np.pi*f*t)+0.15*np.sin(6*np.pi*f*t))*np.exp(-t*18)
    return s*g
bass=[55,0,82.4,0,73.4,0,82.4,0, 55,0,82.4,0,92.5,0,82.4,0]
mel=[220,0,261.6,0,0,293.7,0,311.1, 293.7,0,261.6,0,220,0,0,0]
music=np.zeros(N)
t=0.0; k=0
while t<5.85:
    i=int(t*SR)
    b=bass[k%16]; m=mel[k%16]
    def put(s,g):
        j=min(N,i+len(s)); music[i:j]+=s[:j-i]*g
    if b: put(pluck(b*2,0.35),0.5)
    if m: put(pluck(m*2,0.25),0.28)
    if k%2==0: put(rng.normal(0,1,int(0.03*SR))*np.exp(-np.arange(int(0.03*SR))/SR*150),0.05)
    t+=beat/2; k+=1
music[int(5.85*SR):]=0
# record scratch at 5.8
n=int(0.28*SR); tt=np.arange(n)/SR
fr=900*np.exp(-tt*8)+120; ph=np.cumsum(2*np.pi*fr/SR)
scr=(np.sign(np.sin(ph))*0.5+rng.normal(0,0.3,n))*env(n,0.005,0.1)
add(lpf(scr,3000),5.72,0.35)
out+=music*0.55
# ---- whooshes
def whoosh(d,f0,f1,g=1):
    n=int(d*SR); x=rng.normal(0,1,n); e=np.sin(np.linspace(0,np.pi,n))**2
    cut=np.linspace(f0,f1,n); y=np.zeros(n); s=0; s2=0
    for i in range(n):
        a=1-np.exp(-2*np.pi*cut[i]/SR); s+=a*(x[i]-s); s2+=a*(s-s2)
    return (x*0.15+ (s-s2)*3)*e*g
add(whoosh(0.35,500,3500),3.05,0.5)
add(whoosh(0.25,800,4000),3.95,0.25)   # snap zoom on reaction
add(whoosh(0.3,600,4000),5.95,0.4)     # mom zoom
add(whoosh(0.4,300,3000),8.85,0.6)     # dash
# ---- fridge: suction pop 3.5, hum + heavenly chord 3.72..4.7
n=int(0.12*SR); add(lpf(rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*40),900),3.52,0.6)
hum=(np.sin(2*np.pi*60*np.arange(int(2.2*SR))/SR)*0.5+np.sin(2*np.pi*120*np.arange(int(2.2*SR))/SR)*0.3)*env(int(2.2*SR),0.1,0.3)
add(hum,3.6,0.06)
ch=sum(tone(f,1.1,'sine')+0.3*tone(f*2.003,1.1) for f in [523.25,659.25,783.99,1046.5])
ch*=env(len(ch),0.08,0.6)*(1+0.2*np.sin(2*np.pi*5*np.arange(len(ch))/SR))
add(ch,3.74,0.05)
# sparkle on stars
for i,f in enumerate([1568,2093,2637,3136]):
    s=tone(f,0.25)*np.exp(-np.arange(int(0.25*SR))/SR*14); add(s,3.86+i*0.05,0.08)
# ---- POV: cloth rustle + squish
add(lpf(rng.normal(0,1,int(0.5*SR)),1800)*env(int(0.5*SR),0.1,0.3),4.75,0.25)
n=int(0.22*SR); tt=np.arange(n)/SR
sq=np.sin(2*np.pi*(300-500*tt)*tt*3)*np.exp(-tt*14)+lpf(rng.normal(0,1,n),1200)*np.exp(-tt*18)*1.5
add(sq,5.33,0.45)
# ---- dramatic sting at mom: low boom + brass stab
n=int(1.4*SR); tt=np.arange(n)/SR
boom=np.sin(2*np.pi*(55*np.exp(-tt*1.5)+30)*tt)*np.exp(-tt*2.5)
add(boom,5.86,0.9)
stab=sum(tone(f,0.9,'saw') for f in [146.8,174.6,207.7])
stab=lpf(stab*env(len(stab),0.01,0.5),1400)
add(stab,6.0,0.22)
# ---- tension S5: high tremolo strings + heartbeat + riser
n=int(1.6*SR); tt=np.arange(n)/SR
trem=(tone(1174.7,1.6,'saw')+tone(1244.5,1.6,'saw'))*(0.5+0.5*np.sin(2*np.pi*14*tt))
trem=lpf(trem,3500)*np.linspace(0.3,1,n)*env(n,0.05,0.1)
add(trem,7.0,0.045)
for hb in [7.05,7.6,8.15]:
    for o,g in [(0,1),(0.16,0.7)]:
        m=int(0.15*SR); s=np.sin(2*np.pi*50*np.arange(m)/SR)*np.exp(-np.arange(m)/SR*25); add(s,hb+o,0.8*g)
# gulp 8.45
n=int(0.15*SR); tt=np.arange(n)/SR
add(np.sin(2*np.pi*(180+600*tt)*tt*4)*np.exp(-((tt-0.05)/0.04)**2),8.42,0.35)
# ---- boing anticipation 8.6
n=int(0.45*SR); tt=np.arange(n)/SR
add(np.sin(2*np.pi*(220+90*np.sin(2*np.pi*12*tt))*tt)*np.exp(-tt*6),8.62,0.25)
# fast feet patter
for i in range(6):
    m=int(0.04*SR); add(lpf(rng.normal(0,1,m),2500)*np.exp(-np.arange(m)/SR*80),8.92+i*0.06,0.3)
# ---- door slam 9.87
n=int(0.9*SR); tt=np.arange(n)/SR
slam=lpf(rng.normal(0,1,n),900)*np.exp(-tt*12)*3+np.sin(2*np.pi*70*tt)*np.exp(-tt*9)
add(slam,9.86,0.8)
# ---- voices
for f,t0,g in [('t1.wav',0.3,1.0),('t2.wav',3.88,1.0),('m1.wav',6.2,1.0),('t3.wav',7.45,1.0)]:
    add(read(f),t0,g*1.6)
out/=max(1e-6,np.abs(out).max())*1.05
wave_out=wave.open('mix.wav','w'); wave_out.setnchannels(1); wave_out.setsampwidth(2); wave_out.setframerate(SR)
wave_out.writeframes((out*32767).astype(np.int16).tobytes()); wave_out.close()
print('ok')

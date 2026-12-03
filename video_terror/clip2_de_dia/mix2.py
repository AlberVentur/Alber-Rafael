import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; N=SR*10; t=np.arange(N)/SR; rng=np.random.default_rng(5)
L=np.zeros(N); R=np.zeros(N)
bp=lambda x,lo,hi: sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def env(a,b,fi=.05,fo=.05):
    e=np.zeros(N); i0,i1=int(a*SR),min(int(b*SR),N); s=np.ones(i1-i0)
    s[:int(fi*SR)]*=np.linspace(0,1,int(fi*SR)); s[len(s)-int(fo*SR):]*=np.linspace(1,0,int(fo*SR)); e[i0:i1]=s; return e
def add(x,pan=0,at=0):
    i=int(at*SR); x=x[:N-i]; L[i:i+len(x)]+=x*(1-pan); R[i:i+len(x)]+=x*(1+pan)
EXT=(1.2,5.8)
# viento + pájaros
add(bp(rng.standard_normal(N),150,1200)*0.025*env(*EXT,.6,.02))
for k in range(14):
    at=1.4+rng.random()*4.2; n=int(.09*SR); tt=np.arange(n)/SR; f0=2600+rng.random()*1800
    ch=np.sin(2*np.pi*np.cumsum(f0+1400*np.sin(tt*60))/SR)*np.sin(np.pi*tt/.09)
    for r in range(1+rng.integers(0,3)): add(ch*0.035, rng.uniform(-.8,.8), at+r*.13)
# pasos
def step(amp,dark):
    n=int(.09*SR); tt=np.arange(n)/SR; return bp(rng.standard_normal(n),dark,dark*6)*np.exp(-tt*55)*amp
for st in np.arange(1.15,3.6,0.507): add(step(.32,120),-.1,st)
for st in np.arange(1.1,3.8,0.349): add(step(.18,260),.15,st)
# música suave (pad + notas tipo piano) hasta 8.8
def note(f,d,a):
    n=int(d*SR); tt=np.arange(n)/SR; return (np.sin(2*np.pi*f*tt)+.35*np.sin(4*np.pi*f*tt)+.12*np.sin(6*np.pi*f*tt))*np.exp(-tt*1.6)*a
mel=[(1.3,440),(1.9,523.25),(2.5,659.25),(3.4,587.33),(4.0,523.25),(4.6,493.88),(5.8,440),(6.4,523.25),(7.0,659.25),(7.6,698.46),(8.2,659.25)]
for at,f in mel: add(note(f,2.0,.05), .2, at); add(note(f/2,2.4,.05), -.2, at)
for at,f in [(1.3,220),(4.0,174.6),(5.8,220),(7.6,174.6)]:
    add(sum(np.sin(2*np.pi*f*m*t) for m in (1,1.5,2))*0.012*env(at,at+2.2,.5,.6))
# interior: tono de cuarto
add(bp(rng.standard_normal(N),80,600)*0.012*env(5.8,10,.05,.3))
# ropero: crujido + drone grave
n=int(1.0*SR); tt=np.arange(n)/SR
creak=sosfilt(butter(2,[400,3000],'band',fs=SR,output='sos'),(np.sin(2*np.pi*np.cumsum(28+18*np.sin(tt*5)+rng.normal(0,4,n))/SR)>0.6).astype(float)-0.2)
add(creak*np.sin(np.pi*tt/1.0)*0.22, .5, 8.85)
add((np.sin(2*np.pi*43*t)+.8*np.sin(2*np.pi*43.7*t))*0.12*env(8.7,10,.8,.05))
n=int(.8*SR); tt=np.arange(n)/SR; add(np.sin(2*np.pi*np.cumsum(70-40*tt)/SR)*np.exp(-tt*4)*.5, 0, 9.55)
# voces
def V(f): return sf.read(f)[0]
add(V('dad1_fx.wav')*0.8,-.08,1.7)
add(V('kid1_fx.wav')*0.8,.12,4.65)
k2=V('kid2_fx.wav'); rv=np.zeros(len(k2)+SR//2)
for d,g in ((.031,.28),(.057,.2),(.089,.13),(.14,.08)): i=int(d*SR); rv[i:i+len(k2)]+=k2*g
add(k2*0.8,0,6.1); add(rv*0.6,0,6.1)
m=np.stack([L,R],1); m=np.tanh(m*1.3)/np.tanh(1.3); m*=.93/np.abs(m).max(); sf.write('mix2.wav',m.astype(np.float32),SR); print('ok')

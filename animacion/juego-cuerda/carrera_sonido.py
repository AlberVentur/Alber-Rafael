"""Efectos de sonido sintetizados (sin muestras de terceros) + voz."""
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
import sys
sr=48000;N=10*sr;R=np.random.default_rng(5);D=sys.argv[1]+'/'   # carpeta con voz/fr10.wav
M=np.zeros((N,2))
def pon(x,t,g=1,pan=0):
    i=int(t*sr); x=x[:max(0,N-i)]; M[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.41; M[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.41
T=lambda d:np.arange(int(d*sr))/sr
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x)
def lp(x,a): return sosfilt(butter(2,a,fs=sr,output='sos'),x)
def ruido(d): return R.standard_normal(int(d*sr))
def barrido(d,f0,f1,q=.35,pico=.5):   # silbido de aire con filtro movil
    x=ruido(d);y=np.zeros_like(x);n=512;w=np.hanning(2*n)
    for i in range(0,len(x)-2*n,n):
        k=i/len(x);f=f0*(f1/f0)**k;X=np.fft.rfft(x[i:i+2*n]*w);F=np.fft.rfftfreq(2*n,1/sr);y[i:i+2*n]+=np.fft.irfft(X*np.exp(-(np.log((F+1)/f)/q)**2))
    k=np.linspace(0,1,len(y));e=np.where(k<pico,(k/pico)**2,((1-k)/(1-pico))**1.6);y*=e;return y/abs(y).max()
def paso(p): # zapatilla en pista
    t=T(.11);x=np.sin(2*np.pi*(95*p*t-180*t*t))*np.exp(-t*42)+.55*bp(ruido(.11),900,3800)*np.exp(-t*75);return x/abs(x).max()
def golpe(d=.9): t=T(d);x=np.sin(2*np.pi*(48*t+26*(1-np.exp(-t*14))/14*2))*np.exp(-t*5)+.25*lp(ruido(d),500)*np.exp(-t*22);return x/abs(x).max()
def metal(f,d=1.1): t=T(d);x=sum(a*np.sin(2*np.pi*f*r*t+i)*np.exp(-t*k) for i,(r,a,k) in enumerate(((1,1,6),(2.76,.7,9),(5.4,.45,14),(8.9,.3,22))));return x/abs(x).max()
def brillo(d,n,alto=(1800,6500)): # campanitas al deshacerse
    x=np.zeros(int(d*sr))
    for _ in range(n):
        t0=R.uniform(0,d*.8);t=T(min(.35,d-t0));f=R.uniform(*alto);y=np.sin(2*np.pi*f*t)*np.exp(-t*R.uniform(12,28))*R.uniform(.3,1);i=int(t0*sr);x[i:i+len(y)]+=y[:len(x)-i]
    a=bp(ruido(d),3000,9000);a*=np.linspace(0,1,len(a))**.6*np.linspace(1,0,len(a))**.7;x=x/abs(x).max()+.5*a/abs(a).max();return x/abs(x).max()
def grito(f0,d,voc): # una persona gritando "eeeh"
    t=T(d);f=f0*(1+.22*np.sin(np.pi*np.minimum(1,t/d*1.15)))*(1+.012*np.sin(2*np.pi*6*t+R.uniform(0,6)));ph=np.cumsum(f)/sr;s=2*(ph%1)-1+.25*R.standard_normal(len(t))
    y=sum(g*bp(s,c*.86,c*1.14,1) for c,g in voc);e=np.minimum(1,t/.07)*np.minimum(1,(d-t)/.35);return y*e/abs(y).max()
def gente(d,n):
    x=np.zeros(int(d*sr));V=[((560,1),(1850,.6),(2600,.3)),((720,1),(1250,.7),(2600,.3)),((430,1),(2100,.6),(2900,.3))]
    for i in range(n):
        q=R.uniform(.7,1.3);t0=R.uniform(0,max(.05,d-q));y=grito(R.choice([R.uniform(190,260),R.uniform(270,400)]),min(q,d-t0),V[i%3]);k=int(t0*sr);x[k:k+len(y)]+=y[:len(x)-k]*R.uniform(.4,1)
    for i in range(int(d*n*1.6)): # palmas
        t=T(.05);y=bp(ruido(.05),900,2800)*np.exp(-t*110);k=int(R.uniform(0,d-.06)*sr);x[k:k+len(y)]+=y/abs(y).max()*R.uniform(.25,.7)
    ir=ruido(.5)*np.exp(-T(.5)*11);x=x+.05*fftconvolve(x,ir)[:len(x)];return x/abs(x).max()
f=lambda c:c/30
# 1 carrera
pon(barrido(.7,300,2600,pico=.35),0,.55,-.3)
for i,c in enumerate(np.arange(1,59,4)): pon(paso(R.uniform(.9,1.15)),f(c),.42,.12*(-1)**i)
for c,p in ((9,-.4),(23,.4),(41,-.3)): pon(barrido(.42,2200,500,pico=.4),f(c),.42,p)     # adelanta a cada corredor
v=bp(ruido(2.0),250,1100)*np.minimum(1,T(2.0)/.15)*np.minimum(1,(2-T(2.0))/.1);pon(v/abs(v).max(),0,.16)
# 2 podio
pon(barrido(.35,700,4500,pico=.75),f(60)-.22,.45,.2);pon(gente(1.15,12),2.0,.20);pon(golpe(),f(88),.42);pon(brillo(1.0,48),f(88),.34,.15)
for c,g in ((107,.42),(113,.22),(116,.12)): pon(metal(R.uniform(2300,2500),.8),f(c),g,-.05)
# 3 corre
pon(barrido(.35,500,3800,pico=.7),f(117)-.2,.5)
for i,c in enumerate(np.arange(118,144,4)): pon(paso(R.uniform(.85,1.05)),f(c),.55,.1*(-1)**i)
v=bp(ruido(.95),300,1700)*np.sin(np.pi*T(.95)/.95);pon(v/abs(v).max(),f(117),.26)
# 4 meta
pon(barrido(.3,600,3500,pico=.7),f(145)-.17,.38,-.2)
for i,c in enumerate(np.arange(146,180,4)): pon(paso(R.uniform(.9,1.1)),f(c),.38,.1*(-1)**i)
t=T(.22);r=bp(ruido(.22),1500,9000)*np.exp(-t*24)*(1+.8*np.sign(np.sin(2*np.pi*70*t)));pon(r/abs(r).max(),f(164),.62);pon(golpe(.6),f(164),.38)
for k in range(2):
    x=ruido(.35)*np.exp(-T(.35)*28);pon(lp(x,2500)/abs(x).max(),f(164)+.03+.09*k,.5,(-1)**k*.5) # canones de confeti
g=gente(2.1,46);g*=np.interp(T(2.1),[0,.2,1.7,2.1],[.4,1,.9,0]);pon(g,f(164),.50)
# 5-6 publico, silencio y borrado
g=gente(2.6,18);g=lp(g,1400)*np.interp(T(2.6),[0,.1,.9,2.6],[1,1,.35,0]);pon(g/abs(g).max(),f(217)-.05,.20)
t=T(2.5);d=(np.sin(2*np.pi*55*t)+.7*np.sin(2*np.pi*58.3*t)+.35*np.sin(2*np.pi*82.5*t))*np.minimum(1,t/1.4)*np.minimum(1,(2.5-t)/.12);pon(d/abs(d).max(),7.45,.24)
for c in (240,259,277,293): # latido
    for k,a in ((0,1),(.17,.7)): t=T(.2);pon(np.sin(2*np.pi*(62*t-60*t*t))*np.exp(-t*20),f(c)+k,.5*a)
pon(brillo(1.4,64,(1500,5200)),f(257),.30,.1);x=barrido(.75,250,5200,pico=.93);pon(x,9.22,.34)
# voz por delante: baja los efectos mientras habla
v,s=sf.read(D+'voz/fr10.wav');v=resample_poly(v,sr,s)[:N];v=np.pad(v,(0,N-len(v)));v*=.80/abs(v).max()
e=np.sqrt(lp(v**2,6).clip(0));e=np.minimum(1,e/.06);M*=(1-.50*e)[:,None]*.80;O=M+v[:,None]*1.0
O=np.tanh(O*1.05)*.93;O[-int(.05*sr):]*=np.linspace(1,0,int(.05*sr))[:,None];sf.write(D+'mezcla.wav',O,sr)
rv=np.sqrt((v**2)[abs(v)>.02].mean());act=e>.8;print('pico',abs(O).max(),'voz sobre efectos dB',round(20*np.log10(rv/np.sqrt((M[act]**2).mean())),1),'efectos sin voz rms',round(np.sqrt((M[~act]**2).mean()),3))

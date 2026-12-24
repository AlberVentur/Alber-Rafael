# Banda sonora original (numpy): python sonido.py CARPETA(tiempos+voz.wav) -> mezcla.wav
import sys,json,wave,numpy as np
D=sys.argv[1];T=json.load(open(D+'/t.json'));C=T['cortes'];TOT=T['total'];SR=48000;N=int(TOT*SR);R=np.random.RandomState(2);t=np.arange(N)/SR
def filt(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/hi)**4)*((f/max(lo,1))**2/(1+(f/max(lo,1))**2)),len(x))
def ru(d,lo,hi):x=filt(R.randn(int(d*SR)),lo,hi);return x/np.abs(x).max()
fx=np.zeros((N,2));mu=np.zeros((N,2))
def put(b,a,x,g=1,p=0):
    i=int(a*SR);
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2);b[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)
def golpe(d=1.6,f0=95,f1=34):
    u=np.arange(int(d*SR))/SR;f=f1+(f0-f1)*np.exp(-u*14);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u*3.2)+ru(d,30,500)*np.exp(-u*9)*.6
def metal(f):
    u=np.arange(int(.35*SR))/SR;return sum(np.sin(2*np.pi*f*k*u+k)*np.exp(-u*(16+9*k))/k for k in(1,1.47,2.09,2.76,3.6))*.3
def cello(f,d,a=.35,v=5.2):
    u=np.arange(int(d*SR))/SR;ph=2*np.pi*np.cumsum(f*(1+.0045*np.sin(2*np.pi*v*u)*np.minimum(1,u)))/SR;x=sum(np.sin(k*ph+k*k)/k**1.25 for k in range(1,15));x*=np.minimum(1,u/a)*np.minimum(1,(d-u)/.5);return filt(x,50,1900)*.3
# música: Re menor, tensión -> golpe
for a,d,ns in((0,3.6,(73.4,110,146.8)),(3.3,3.3,(58.3,116.5,174.6)),(5.6,1.95,(55,110,164.8,220)),(C[5],2.5,(36.7,73.4,146.8,174.6,220))):
    for i,f in enumerate(ns):
        for dt in(-.003,.003):put(mu,a,cello(f*(1+dt),d),.30/(1+.25*i),(-.5+i/len(ns))+dt*60)
def voz_coro(f,d):
    u=np.arange(int(d*SR))/SR;ph=2*np.pi*np.cumsum(f*(1+.006*np.sin(2*np.pi*4.8*u)))/SR;x=sum(np.sin(k*ph)*np.exp(-((k*f-650)/330)**2)+.5*np.sin(k*ph)*np.exp(-((k*f-1080)/260)**2) for k in range(1,14));return x*np.minimum(1,u/.6)*np.minimum(1,(d-u)/.6)*.3
for f,a,d in((293.7,1.65,1.9),(349.2,2.3,1.3),(440,C[5]-.15,2.6),(349.2,C[5]-.15,2.6),(587.3,C[5],2.4)):put(mu,a,voz_coro(f,d),.22,R.rand()-.5)
k=4.42
while k<C[5]:put(mu,k,golpe(.5,110,52),.35+.35*(k-4.4)/3.1);k+=.51 if k<6.4 else .255
sb=np.arange(int(1.05*SR))/SR;put(mu,C[4],np.sin(2*np.pi*(120*sb+230*sb**2))*sb**2*.22+ru(1.05,300,5000)*(sb/1.05)**3*.35,1)
# efectos
fire=ru(TOT,200,3500)*.05*(1+.5*np.sin(2*np.pi*.7*t));cr=np.zeros(N);cr[R.randint(0,N,90)]=R.rand(90)
fire+=np.convolve(cr,np.exp(-np.arange(500)/70.)*R.randn(500),'same')*.12;fx+=fire[:,None]
for i in range(20):put(fx,R.uniform(.05,3.4),metal(R.uniform(900,2300)),R.uniform(.05,.17),R.rand()-.5)
for i in range(7):put(fx,C[3]+R.uniform(0,.35),metal(R.uniform(800,2000)),.22,R.rand()-.5)
for q,p in((T['toca'],-.6),(T['toca']+.03,.6)):put(fx,q,golpe(.5,160,70),.5,p)
for c in(C[1],C[2],C[3]):w=ru(.45,300,2600);u=np.linspace(0,1,len(w));put(fx,c-.25,w*np.sin(np.pi*u)**2,.16)
d=C[5]-C[4]+.3;u=np.linspace(0,1,int(d*SR));put(fx,C[4],ru(d,25,160)*u**.6,.55)          # piedra cediendo
for i in range(16):put(fx,C[4]+1.05*(i/16)**.7,ru(.09,900,6000)*np.exp(-np.linspace(0,7,int(.09*SR))),.25+.02*i,R.rand()-.5)
put(fx,C[5],golpe(2.2,120,28),1.15)
d=TOT-C[5];u=np.arange(int(d*SR))/SR;put(fx,C[5],(ru(d,28,320)*.9+ru(d,300,2400)*.35)*np.minimum(1,u/.25)*np.exp(-np.maximum(0,u-1.5)*1.0),.95)
for i in range(26):a=C[5]+.3+R.rand()*1.7;put(fx,a,golpe(.6,R.uniform(90,220),R.uniform(40,80)),R.uniform(.18,.5),R.rand()*1.6-.8)
def eco(x,s,m):
    n=int(s*SR);o=np.zeros_like(x)
    for c in(0,1):
        ir=filt(R.randn(n),150,4200)*np.exp(-np.arange(n)/SR*4.2/s);ir/=np.sqrt((ir**2).sum());o[:,c]=np.fft.irfft(np.fft.rfft(x[:,c],N+n)*np.fft.rfft(ir,N+n),N+n)[:N]
    return x+o*m
w=wave.open(D+'/voz_pro.wav');v=np.frombuffer(w.readframes(10**9),'<i2').astype(float)/32768;v=np.pad(v,(0,max(0,N-len(v))))[:N]
env=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=1-.55*np.minimum(1,env/.05);duck=np.convolve(duck,np.ones(7200)/7200,'same')
V=eco(np.stack([v,v],1),1.4,.16);M=eco(mu,1.8,.35);F=eco(fx,1.3,.22)
M*=.17/np.sqrt((M**2).mean())*.42;F*=.37
o=V*1.0+(M+F)*duck[:,None];f=np.minimum(1,(TOT-t)/.35);o*=f[:,None];o=np.tanh(o*1.1);o*=.95/np.abs(o).max()
w=wave.open(D+'/mezcla.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype('<i2').tobytes())
rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print('voz',rm(V),'mus',rm(M*duck[:,None]),'fx',rm(F*duck[:,None]))

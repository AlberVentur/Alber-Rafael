"""Every sound of the sneeze story, made from scratch.   python sonidos.py VOICE.wav(48k mono) OUT.wav"""
import numpy as np,wave,sys
from anima import CUT,ORD
SR=48000; T=CUT[-1]; M=np.zeros((int(SR*T)+SR,2)); rng=np.random.default_rng(3)
C=lambda n:CUT[ORD.index(n)]; t_=lambda d:np.arange(int(SR*d))/SR
def put(x,at,g=1,pan=0):
    i=int(at*SR); n=min(len(x),len(M)-i)
    if n>0: M[i:i+n,0]+=x[:n]*g*np.sqrt((1-pan)/2)*1.414; M[i:i+n,1]+=x[:n]*g*np.sqrt((1+pan)/2)*1.414
def band(x,a,b): F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(F*np.exp(-np.maximum(0,(a-f)/(a*.3+1))**2)*np.exp(-np.maximum(0,(f-b)/(b*.3))**2),len(x))
def noise(d,a,b): x=band(rng.normal(0,1,int(SR*d)),a,b); return x/np.abs(x).max()
def env(d,a,r): t=t_(d); return np.minimum(1,t/a)*np.exp(-np.maximum(0,t-a)/r)
def tone(f0,f1,d,h=(1,.3,.1)): t=t_(d); f=f0*(f1/f0)**(t/d); p=2*np.pi*np.cumsum(f)/SR; return sum(a*np.sin(p*(i+1)) for i,a in enumerate(h))
def pluck(f,d=.5): return tone(f,f,d,(1,.5,.25,.1))*env(d,.003,.12)
def bell(f,d=1.1): t=t_(d); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*q) for k,a,q in((1,1,4),(2.76,.4,7),(5.4,.2,12)))
def whoosh(d,a=300,b=3000): x=noise(d,a,b); t=t_(d)/d; return x*np.sin(np.pi*t**.7)**2
def boom(d=1.2,f=90): return tone(f,32,d,(1,.3))*env(d,.004,d*.3)+.5*noise(d,40,900)*env(d,.003,d*.15)
def crash(d=.9): return noise(d,150,5000)*env(d,.002,.16)+.6*boom(d,120)
def sneeze(f=1,d=.42): x=noise(d,900*f,7500)*env(d,.012,.10); v=tone(330*f,170*f,d,(1,.7,.5,.35,.2))*env(d,.02,.07); return x+.55*v
def inhale(d=.45,f=1): t=t_(d)/d; return noise(d,700*f,3500*f)*t**2*(1-np.maximum(0,(t-.92)/.08))
# little plucked tune that stops dead when something moves behind you
B=.25; seq=[0,7,12,7,3,7,12,7,-4,3,8,3,-2,5,10,5]
for i in range(int(12.05/B)):
    if C(6)<=i*B<C(13): continue
    put(pluck(196*2**(seq[i%16]/12)),i*B,.055,.25*(-1)**i); 
    if i%4==0: put(pluck(98*2**(seq[i%16]/12),.7),i*B,.10)
a=C(8); put(bell(1900,.5),a+.05,.03); put(tone(900,620,.5,(1,.2))*env(.5,.1,.3),a+.15,.035); put(inhale(.5),a+.75,.16)
a=C(1); put(inhale(.33),a,.20); put(sneeze(),a+.33,.50); put(boom(.7),a+.34,.35)
for i in range(6): put(tone(500+120*i,900+150*i,.07)*env(.07,.005,.04),a+.38+.045*i,.10,.8*(-1)**i)
a=C(9); put(whoosh(.30),a+.05,.22); put(bell(420,.35)+.5*noise(.35,1000,6000)*env(.35,.002,.02),a+.32,.12); t=t_(.45); put(tone(140,260,.45,(1,.8,.6,.5,.4))*(np.sin(2*np.pi*27*t)>0)*(t/.45),a+.45,.07)
a=C(2); put(crash(.8),a,.42); put(bell(310,.9),a,.14)
for i,q in enumerate((.42,.55,.66,.80,.98)): put(tone(620-60*i,300,.09)*env(.09,.002,.03),a+q,.16,.5)
put(bell(1250,.5),a+.58,.07,.5)
a=C(10)
for i in range(5): put(boom(.16,190),a+.03+.115*i,.30); put(noise(.1,400,3000)*env(.1,.002,.02),a+.03+.115*i,.08)
put(whoosh(.5,400,4000),a+.05,.16)
a=C(3); put(crash(1.1),a,.62); put(boom(1.2),a,.5)
for i in range(12): put(noise(.12,300,2600)*env(.12,.002,.025),a+.25+.07*i+rng.uniform(0,.04),.12*rng.uniform(.5,1),rng.uniform(-.7,.7))
a=C(11); d=C(12)-a; x=noise(d,30,240); t=t_(d)/d; put(x*np.minimum(1,t*6)*(1-t**6),a,.42); put(crash(.7),a+.05,.25); put(whoosh(1.0,200,2200),C(4),.24); put(tone(180,520,.9,(1,.2))*env(.9,.3,.5),C(4),.05)
a=C(12)
for i,k in enumerate((0,4,7,12,16)): put(bell(880*2**(k/12),.9),a+.07+.055*i,.045,-.5+.25*i)
for q in(.35,.95,1.15):
    for k in range(3): put(tone(2900+300*k,3900,.06,(1,))*env(.06,.01,.04),a+q+.08*k,.035,.6)
a=C(5); put(tone(700,420,.45,(1,.3))*env(.45,.02,.25),a+.05,.05)
a=C(6); put(noise(.12,300,3500)*env(.12,.002,.02),a+.20,.30); d=1.35; t=t_(d); put(tone(170,620,d,(1,.5,.3,.2))*(t/d)**1.5*(.75+.25*np.sin(2*np.pi*19*t)),a+.42,.085)
a=C(13); put(whoosh(.35,500,3000)[::-1],a,.12)
for i,k in enumerate((0,4,7,12)): put(pluck(392*2**(k/12),.9),a+.06+.08*i,.10); put(bell(784*2**(k/12),.8),a+.06+.08*i,.03)
a=C(14); put(tone(110,104,1.1,(1,.5,.3))*env(1.1,.03,.5),a+.32,.17); put(inhale(.5,1.9),a+.72,.08,.5)
a=C(7); put(inhale(.45,2),a+.35,.10,.4); put(sneeze(2.5,.22),a+.84,.42,.3); put(boom(1.3,110),a+1.10,.95); put(crash(1.0),a+1.10,.42); put(whoosh(1.0,300,4000),a+1.10,.35,-.3); t=t_(.95); put(tone(1500,260,.95,(1,.2))*env(.95,.05,.6),a+1.16,.07,-.6)
v=np.frombuffer(wave.open(sys.argv[1]).readframes(10**9),'<i2')/32768; v=v/np.abs(v).max()*.86; n=len(v)
k=np.convolve(np.abs(v),np.ones(4800)/4800,'same'); duck=np.ones(len(M)); duck[:n]=1-.50*np.minimum(1,k/.06); M*=duck[:,None]; M[:n]+=v[:,None]*.92
L=int(SR*T); M=M[:L]; M[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]; M=np.tanh(M*1.05)*.93
w=wave.open(sys.argv[2],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((M*32767).astype('<i2').tobytes()); print('SOUND',T,round(float(np.abs(M).max()),2))

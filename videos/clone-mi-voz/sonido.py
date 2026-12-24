# Música y efectos sintetizados + mezcla.  sonido.py CARPETA (timeline.json, voz.wav) -> mezcla.wav
import sys,json,wave,numpy as np
D=sys.argv[1];T=json.load(open(D+'/timeline.json'));SR=48000;N=int(T['total']*SR);R=np.random.default_rng(4)
def filt(x,lo=0,hi=1e9):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);F*=1/(1+(f/hi)**4)*(1 if lo==0 else (f/lo)**4/(1+(f/lo)**4));return np.fft.irfft(F,len(x))
t=lambda d:np.arange(int(d*SR))/SR
def whoosh(d=.7,b=1):
    x=t(d);n=R.standard_normal(len(x));e=np.sin(np.pi*x/d)**2;a=filt(n,200,900);h=filt(n,1500,6000);m=x/d;return b*e*(a*(1-m)+h*m)*1.1
def popf(f=500):x=t(.12);return np.sin(2*np.pi*(f*x+f*2.2*x*x*4))*np.exp(-x*38)*.6
def ding(f=1318):x=t(1.3);return sum(np.sin(2*np.pi*f*m*x)*np.exp(-x*(4+3*m))*g for m,g in((1,.5),(2,.22),(3.01,.12),(1.5,.25)))
def golpe():x=t(1.1);return np.sin(2*np.pi*(45*x+14*(1-np.exp(-x*18))))*np.exp(-x*5)*1.2+filt(R.standard_normal(len(x)),0,1200)*np.exp(-x*22)*.7
def error():x=t(.42);return (np.sign(np.sin(2*np.pi*155*x))+np.sign(np.sin(2*np.pi*164*x)))*.16*((x%.21)<.15)
def tecla():x=t(.035);return R.standard_normal(len(x))*np.exp(-x*160)*.35
def riser(d=2.2):x=t(d);return filt(R.standard_normal(len(x)),800,7000)*(x/d)**3*.7+np.sin(2*np.pi*(200*x+160*x*x))*(x/d)**3*.12
fx=np.zeros((N+SR*4,2),'f4')
def put(a,s,g=1,pan=0):
    i=int(max(0,a)*SR);s=s*g;fx[i:i+len(s),0]+=s*(1-max(0,pan));fx[i:i+len(s),1]+=s*(1+min(0,pan))
S={s['name']:s for s in T['scenes']};L=T['lines'];st=lambda n,i,o=0:L[S[n]['lines'][i]]['start']+o
for s in T['scenes'][1:]: put(s['start']-.5,whoosh(.95),.62);put(s['start']-.03,golpe(),.36)
for i,s in enumerate(T['scenes']):
    for j,l in enumerate(s['lines'][1:]): put(L[l]['start']-.2,whoosh(.38,.6),.3,.4*(-1)**j);put(L[l]['start']+.05,popf(420+70*(j%4)),.22)
put(st('gancho',0,2.1),golpe(),.8);put(st('gancho',0,2.1),error(),.35)
put(st('gancho',2,1.55),ding(),.35);put(S['titulo']['start']-2,riser(),.35);put(S['titulo']['start']+.2,ding(1046),.35)
for n in ('paso1','paso2','paso3','paso4'): put(S[n]['start']+.35,ding(880),.3)
for i in (1,4,7): put(st('errores',i),error(),.55)
for i in range(4): put(st('necesitas',5,.2+1.2*i) if i<3 else 0,ding(1568),.18 if i<3 else 0)
a=st('paso2',3);d=L[S['paso2']['lines'][3]]['end']-a
for k in range(int(d*11)): put(a+k/11+R.random()*.03,tecla(),.35,R.random()*.6-.3)
for o in (.9,2.4,3.7): put(st('paso2',5,o),ding(1568),.2)
put(st('paso3',4,1.6),ding(),.35);put(st('gancho',5,1),error(),.3);put(st('reglas',2,1.3),error(),.5)
for i in (4,5,6): put(st('reglas',i),ding(988),.22)
put(st('compara',0)-2,riser(),.35);put(st('final',2,2.2),popf(700),.7);put(st('final',2,2.25),ding(1760),.35);put(st('final',4),ding(1046),.3)
# música: 92 bpm, acordes suaves con pulso
B=60/92;mus=np.zeros(N+SR*4,'f4');pad=[(57,60,64,67),(53,57,60,64),(48,55,60,64),(55,59,62,67)];f=lambda m:440*2**((m-69)/12)
serio=(S['reglas']['start'],S['reglas']['end']);pm=np.zeros_like(mus)
def nota(fr,d,at,dec,ar=1):x=t(d);return sum(np.sin(2*np.pi*fr*h*x)*g for h,g in((1,1),(2,.35),(3,.12)))*np.minimum(1,x/at)*np.exp(-x*dec)
cache={}
def cn(k,*a):
    if k not in cache: cache[k]=nota(*a)
    return cache[k]
kick=lambda:np.sin(2*np.pi*(48*t(.3)+7*(1-np.exp(-t(.3)*30))))*np.exp(-t(.3)*11);KI=kick();HH=filt(R.standard_normal(int(.06*SR)),6000)*np.exp(-t(.06)*70)
for b in range(int(T['total']/B)+1):
    tt=b*B;ch=pad[(b//4)%4];i=int(tt*SR);oscuro=serio[0]<=tt<serio[1]
    if b%4==0:
        x=t(4*B+.6);e=np.minimum(1,x/.5)*np.minimum(1,(x[-1]-x)/.6)
        for m in ch: k=('p',m);cache.setdefault(k,(np.sin(2*np.pi*f(m)*x)+.5*np.sin(2*np.pi*f(m)*1.004*x)+.2*np.sin(4*np.pi*f(m)*x))*e);q=cache[k];mus[i:i+len(q)]+=q*.05
        q=cn(('b',ch[0]),f(ch[0]-12),1.8,.01,1.2);mus[i:i+len(q)]+=q*.13
    if not oscuro:
        for h in range(2):
            m=ch[[0,2,1,3,2,3,1,2][(b*2+h)%8]]+12;q=cn(('a',m),f(m),.6,.004,7);j=i+int(h*B/2*SR);mus[j:j+len(q)]+=q*.055
        if tt>S['titulo']['start']:
            if b%2==0: mus[i:i+len(KI)]+=KI*.2
            j=i+int(B/2*SR);mus[j:j+len(HH)]+=HH*.09
mus=filt(mus,40,7500)[:N].astype('f4')
w=wave.open(D+'/voz_pro.wav');v=np.frombuffer(w.readframes(10**9),'<i2').astype('f4')/32768;assert w.getframerate()==SR and w.getnchannels()==1
v=np.pad(v,(0,max(0,N-len(v))))[:N]
h=2400;e=np.sqrt(np.add.reduceat(v**2,np.arange(0,N,h))/h);e=np.convolve(np.minimum(1,e/.05),np.ones(9)/9,'same');duck=np.interp(np.arange(N),np.arange(len(e))*h,1-.5*e)
real=np.ones(N)
for l in S['compara']['lines']:
    if L[l]['key']=='R' or L[l]['text'].startswith('Oye, tienes'): real[int((L[l]['start']-.2)*SR):int((L[l]['end']+.1)*SR)]=.12
real=np.convolve(real[::480],np.ones(25)/25,'same');real=np.interp(np.arange(N),np.arange(len(real))*480,real)
fade=np.minimum(1,np.arange(N)/SR/1.5)*np.minimum(1,(N-np.arange(N))/SR/2.5)
M=mus*duck*real*fade*.48; out=np.stack([v+M,v+M],1)+fx[:N]*.42*(.5+.5*duck[:,None])
out/=max(1,np.abs(out).max()/.98)
w=wave.open(D+'/mezcla.wav','w');w.setparams((2,2,SR,0,'NONE',''));w.writeframes((out*32767).astype('<i2').tobytes());w.close()
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print('voz',db(v),'musica',db(M),'fx',db(fx[:N]*.42),'pico',np.abs(out).max())

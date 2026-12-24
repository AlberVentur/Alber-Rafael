# Efectos de caricatura + música.  sonido.py CARPETA
import re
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
S={s['name']:s for s in T['scenes']};L=T['lines'];ln=lambda n,i:L[S[n]['lines'][i]];st=lambda n,i,o=0:ln(n,i)['start']+o
nm=lambda q:re.sub(r'[^\wáéíóúñü.]','',q.lower()).rstrip('.')
def pal(n,i,p,o=0):return next(w['s'] for w in ln(n,i)['words'] if nm(w['w'])==nm(p))+o
def cae(d=.9):x=t(d);return np.sin(2*np.pi*(1500*x-560*x*x/d))*np.minimum(1,x/.05)*np.minimum(1,(d-x)/.05)*.3
def sube(d=.35):x=t(d);return np.sin(2*np.pi*(350*x+900*x*x))*np.sin(np.pi*x/d)*.4
def boing(d=.5):x=t(d);return np.sin(2*np.pi*(230*x+9*np.sin(2*np.pi*13*x)*np.exp(-x*4)))*np.exp(-x*6)*.7
def quej(d=.3,f=190):x=t(d);return filt(np.sign(np.sin(2*np.pi*(f*x+40*x*x)))*np.sin(np.pi*x/d),200,1500)*.3
def paso_():x=t(.09);return filt(R.standard_normal(len(x)),200,1400)*np.exp(-x*50)*1.2
def crac():
    x=t(1.3);y=golpe();z=filt(R.standard_normal(len(x)),500,7000)*np.exp(-x*7)*.8
    for i in range(9): k=int(R.random()*.8*SR);q=filt(R.standard_normal(1500),900,8000)*np.exp(-np.arange(1500)/260);z[k:k+1500]+=q[:len(z)-k][:1500]*.7
    z[:len(y)]+=y*1.3;return z
def risa_ladrido():
    x=t(.16);f=420-900*x;return filt((np.sin(2*np.pi*np.cumsum(f)/SR)+.6*np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))+.4*R.standard_normal(len(x)))*np.sin(np.pi*x/.16)**.6,300,2600)*.7
nx=[]
for i,s in enumerate(T['scenes'][1:]): put(s['start']-.5,whoosh(.95),.55);put(s['start']-.03,golpe(),.3)
for s in T['scenes']:
    for j,l in enumerate(s['lines'][1:]):
        if L[l]['text']: put(L[l]['start']-.2,whoosh(.35,.6),.28,.4*(-1)**j);put(L[l]['start']+.05,popf(420+70*(j%4)),.22)
def pluma(a,g=1): put(a+.35,cae(1.0),.5*g);put(a+1.35,crac(),.75*g);put(a+1.42,quej(.25,330),.5*g)
pluma(st('gancho',0,-.17)+.0)
for i in range(4): put(st('gancho',1,.0)+i*.3,paso_(),.5)
for i in range(3): put(pal('gancho',1,'vas',.1)+i*.3,paso_(),.5)
put(pal('gancho',1,'taza',.05),popf(300),.6);put(pal('gancho',1,'taza',.5),quej(.5),.8);put(pal('gancho',1,'ni',0),quej(.6,160),.8);put(pal('gancho',1,'ni',.7),quej(.5,210),.8)
for i in range(4): put(st('gancho',2)+i*.25,tecla(),.9)
put(pal('gancho',2,'perdiste',-.25),boing(),.7);put(pal('gancho',2,'perdiste',.0),paso_(),.9)
put(pal('gancho',3,'taza',.15),sube(),.6)
for i in range(2): put(pal('gancho',3,'taza',.7+.12*i),golpe(),.4)
put(pal('gancho',3,'cuarenta'),golpe(),.8);put(pal('gancho',3,'cuarenta',.5),ding(),.35)
a=st('gancho',4)
for i in range(4): put(a+.12+i*.55,golpe(),.55+.12*i)
put(pal('gancho',4,'perro',.1),risa_ladrido(),.7);put(pal('gancho',4,'perro',.35),risa_ladrido(),.7);put(pal('gancho',4,'viene'),sube(.6),.8);put(pal('gancho',4,'viene',.3),quej(.35,360),.7)
put(st('gancho',5,-.1),error(),.5);put(pal('gancho',5,'nadie'),popf(300),.8)
a=pal('gancho',5,'Lo')
for i in range(26): put(a+.3+i*.07,tecla(),.35,R.random()*.6-.3)
for i in range(6): put(st('gancho',6,.55+i*.22),popf(420+60*i),.45)
put(pal('gancho',7,'mensaje'),ding(880),.35);put(S['titulo']['start']-1.6,riser(1.6),.35);put(S['titulo']['start']+.35,ding(1046),.4)
for j in range(3): put(S['titulo']['start']+.35+j*.4,golpe(),.3)
put(pal('secreto',0,'imposible',-.65),cae(.4),.4);put(pal('secreto',0,'imposible',.3),crac(),.6)
for i in range(5): put(pal('secreto',0,'cambiar',.1+i*.5),whoosh(.3),.35)
put(pal('entrar',0,'Code'),popf(700),.8);put(pal('entrar',0,'Code',.05),ding(1318),.3)
for i in range(3): put(pal('entrar',1,'planes',.15+.15*i),popf(420+80*i),.5)
put(pal('entrar',2,'conectar'),popf(500),.7);put(pal('entrar',2,'sin'),popf(640),.7);put(pal('entrar',3,'cajita'),boing(.4),.6);put(pal('entrar',3,'cajita',.1),ding(1046),.3)
def chat(n,i,ini,np):
    a=st(n,i,-.12);d=ln(n,i)['end']-ln(n,i)['start'];ini=d*.42 if ini is None else ini;fin=max(ini+1,d*.74)
    for q in np_.arange(ini,fin,.085): put(a+q,tecla(),.4,R.random()*.6-.3)
    put(a+fin,popf(800),.7);put(a+fin+.35,whoosh(.3),.5)
    for q in range(np): put(a+fin+.7+q*.32,ding(1318+260*q),.16)
np_=np
for q in (('p1',1,1.1,1),('p2',1,1,2),('p3',2,1,2),('p4',1,1,2),('p5',1,1,3),('p6',1,None,2),('p6',6,1.3,1)): chat(*q)
put(st('p6',1,.2),popf(500),.6);put(pal('p6',7,'descargar',-.2),popf(700),.8);put(pal('p6',7,'descargar',-.1),ding(1046),.45)
for n in range(1,7): put(S[f'p{n}']['start']+.7,ding(880),.3);put(S[f'p{n}']['start']+.75,boing(.35),.35)
put(pal('p1',2,'Escoge'),ding(1568),.3)
for i in range(3): put(pal('p1',2,'dile',-.05+i*.3),popf(450+90*i),.5)
put(pal('p2',3,'hazle'),popf(500),.6);put(pal('p2',3,'grandes',.1),sube(),.6);put(pal('p2',3,'grandes',.3),ding(1318),.35)
for i,w in enumerate(('cabeza','ojos','suéter','pantalones','tenis')): put(pal('p2',2,w),popf(380+80*i),.8)
put(pal('p2',2,'tenis',.6),ding(1046),.35)
for i in range(3): put(pal('p2',4,'caminar',i*.33),paso_(),.6)
put(pal('p2',4,'saltar'),boing(),.6);put(pal('p2',4,'asustarse'),quej(.3,360),.6)
for i in range(5): put(st('p2',5,.2+.2*i),popf(420+60*i),.4)
put(pal('p2',5,'copies'),error(),.6)
put(pal('p3',1,'película',-.3),ding(1046),.35)
for i in range(7): put(pal('p3',3,'muebles',-.3+.15*i),popf(350+50*i),.5)
put(pal('p3',3,'luz',-.2),sube(.9),.4);put(pal('p3',3,'luz',.6),ding(1568),.35);put(pal('p3',4,'sol',-.2),whoosh(.9),.5);put(pal('p3',4,'sol',.7),ding(1318),.35)
for i in range(7): put(pal('p4',2,'calcula',.09*i),popf(400+60*i),.4)
for i in range(3): put(st('p4',4,.05)+i*1.0,boing(.45),.5)
put(pal('p4',4,'cámara',-.4),whoosh(1.2),.4)
put(st('p5',2,.3),quej(.5),.6);put(pal('p5',2,'cerca',-.6),whoosh(.35),.5);put(pal('p5',3,'corte'),sube(),.6);put(pal('p5',3,'números'),golpe(),.8)
a=st('p6',5,-.12); muda=(st('p6',3)-.35,ln('p6',3)['end'])
put(a,ding(1046),.0);pluma(a+.05,1.35);put(a+2.0,quej(.4,340),.7)
for i in range(6): put(a+2.05+i*.13,paso_(),.9)
for i in (1,2,3): put(st('errores',i),error(),.5)
for i in range(5): put(pal('errores',1,'Ve',1+.22*i),ding(1568),.16)
put(pal('errores',2,'dile'),popf(600),.6)
put(pal('mensaje',0,'Este'),ding(1046),.4)
for i in range(8): put(pal('mensaje',0,'Este',.4+.18*i),popf(420+50*i),.4)
a=st('final',1,-.12);put(a,sube(.7),.7);put(a+.75,crac(),1.25);put(a+.85,golpe(),1);put(a+1.9,popf(300),.8);put(a+2.15,risa_ladrido(),.6);put(a+2.4,risa_ladrido(),.6)
put(st('final',2,1.4),cae(.75),.5);put(st('final',2,2.1),boing(.4),.7);put(st('final',2,2.1),ding(1568),.3)
for i in range(3): put(st('final',3,.5+.4*i),popf(450+80*i),.5)
put(st('final',4,.8),popf(700),.8);put(st('final',4,.85),ding(1760),.4)
# música: 92 bpm, acordes suaves con pulso
B=60/112;mus=np.zeros(N+SR*4,'f4');pad=[(57,60,64,67),(53,57,60,64),(48,55,60,64),(55,59,62,67)];f=lambda m:440*2**((m-69)/12)
serio=(-1,-1);pm=np.zeros_like(mus)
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
def baja(a,b,g): real[int(max(0,a)*SR):int(b*SR)]=g
baja(muda[0],muda[1],0);baja(st('gancho',5,-.1),pal('gancho',5,'nadie'),.1);baja(st('final',0,-.1),st('final',1,1.2),.35)
real=np.convolve(real[::480],np.ones(13)/13,'same');real=np.interp(np.arange(N),np.arange(len(real))*480,real)
fx[int((muda[0]+.1)*SR):int((muda[1]-.05)*SR)]=0
fade=np.minimum(1,np.arange(N)/SR/1.5)*np.minimum(1,(N-np.arange(N))/SR/2.5)
M=mus*duck*real*fade*.5; out=np.stack([v+M,v+M],1)+fx[:N]*.5*(.5+.5*duck[:,None])
out/=max(1,np.abs(out).max()/.98)
w=wave.open(D+'/mezcla.wav','w');w.setparams((2,2,SR,0,'NONE',''));w.writeframes((out*32767).astype('<i2').tobytes());w.close()
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print('voz',db(v),'musica',db(M),'fx',db(fx[:N]*.5),'pico',np.abs(out).max())

import numpy as np, wave, subprocess
from cues8 import shots
sh,T=shots(); SR=48000; N=int(SR*(T+0.5)); t=np.arange(N)/SR; rng=np.random.default_rng(88)
def conv(x,ir):
    n=len(x)+len(ir)-1; f=1<<(n-1).bit_length(); return np.fft.irfft(np.fft.rfft(x,f)*np.fft.rfft(ir,f),f)[:len(x)]
def lp(x,k): return conv(x,np.ones(k)/k)
def bt(sec): return np.arange(int(SR*sec))/SR
def put(b,s,at,g=1.0):
    i=int(at*SR); n=min(len(s),N-i)
    if n>0 and i>=0: b[i:i+n]+=s[:n]*g
def noise(sec,k=4): return lp(rng.standard_normal(int(SR*sec)),k)
def load(k):
    a=subprocess.run(['ffmpeg','-v','error','-i',f'v8/{k}.wav','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(a,np.int16).astype(float)/32768
sfx=np.zeros(N); amb=np.zeros(N); vox=np.zeros(N)
# ---- ambience per part/location
def seg(a,b): i,j=int(a*SR),int(b*SR); return slice(i,min(j,N))
base=lp(rng.standard_normal(N),40); base/=np.abs(base).max()
wind=lp(rng.standard_normal(N),300); wind/=np.abs(wind).max(); wind*=0.6+0.4*np.sin(2*np.pi*0.13*t)
hum=np.sin(2*np.pi*60*t)*0.5+np.sin(2*np.pi*120*t)*0.25
eng=(np.sin(2*np.pi*38*t)+0.5*np.sin(2*np.pi*76*t+0.3)+0.3*np.sign(np.sin(2*np.pi*19*t)))/1.8
mur=np.zeros(N)
for k in range(10): mur+=lp(rng.standard_normal(N),12)*(0.5+0.5*np.sin(2*np.pi*rng.uniform(1.5,4)*t+rng.uniform(0,6)))**2
mur=lp(mur,30); mur/=np.abs(mur).max()
for s in sh:
    a,b,p=s['t0'],s['t0']+s['d'],s['part']
    if s['title']: continue
    sl=seg(a,b)
    if p in (2,3): amb[sl]+=base[sl]*0.03
    elif p==4: amb[sl]+=wind[sl]*0.06
    elif p==5: amb[sl]+=hum[sl]*0.012+base[sl]*0.015
    elif p==6: amb[sl]+=eng[sl]*0.05+wind[sl]*0.03
    else: amb[sl]+=mur[sl]*0.05+base[sl]*0.01
# ---- event sounds
def step(g=0.25): x=bt(0.09); return (lp(rng.standard_normal(len(x)),6)*np.exp(-x*55)+np.sin(2*np.pi*90*x)*np.exp(-x*40)*0.5)*g
def knock(): x=bt(0.2); return (np.sin(2*np.pi*110*x)*np.exp(-x*30)+lp(rng.standard_normal(len(x)),6)*np.exp(-x*50))*0.35
def sting():
    x=bt(2.5); s1=np.sin(2*np.pi*(55-15*x)*x)*np.exp(-x*1.5)*0.5
    s2=lp(rng.standard_normal(len(x)),2)*np.exp(-x*6)*0.25; s3=np.sin(2*np.pi*740*x)*np.sin(2*np.pi*777*x)*np.exp(-x*2.5)*0.06; return s1+s2+s3
def heart(dur=4):
    o=np.zeros(int(SR*dur))
    for x0 in np.arange(0,dur-0.3,0.75):
        for off,g in [(0,1),(0.16,0.6)]:
            x=bt(0.3); s=np.sin(2*np.pi*48*x)*np.exp(-x*24)*0.3*g; i=int((x0+off)*SR); n=min(len(s),len(o)-i); o[i:i+n]+=s[:n]
    return o
def alert():
    o=np.zeros(int(SR*1.6)); x=bt(0.25)
    for at in [0,0.35]: put2(o,np.sin(2*np.pi*160*x)*(np.sin(2*np.pi*30*x)>0)*0.14,at)
    for at,f in [(0.7,880),(0.85,1175),(1.0,880),(1.15,1175)]: x2=bt(0.13); put2(o,np.sin(2*np.pi*f*x2)*np.exp(-x2*8)*0.1,at)
    return o
def put2(o,s,at): i=int(at*SR); n=min(len(s),len(o)-i); o[i:i+n]+=s[:n]
def ring():
    o=np.zeros(int(SR*1.8)); x=bt(0.9); put2(o,(np.sin(2*np.pi*440*x)+np.sin(2*np.pi*480*x))*(np.sin(2*np.pi*20*x)>0)*0.05,0); return o
def door_slam(): x=bt(0.6); return (np.sin(2*np.pi*70*x)*np.exp(-x*12)+lp(rng.standard_normal(len(x)),3)*np.exp(-x*20))*0.5
def lock(): x=bt(0.12); o=np.zeros(int(SR*0.3)); put2(o,np.sin(2*np.pi*2400*x)*np.exp(-x*80)*0.12,0); put2(o,np.sin(2*np.pi*1800*x)*np.exp(-x*80)*0.12,0.12); return o
def creak(sec=1.2): x=bt(sec); return np.sin(2*np.pi*(220+80*np.sin(2*np.pi*2*x))*x)*(np.sin(2*np.pi*35*x)>0.2)*np.sin(np.pi*x/sec)*0.04
def rattle(): o=np.zeros(int(SR*1.1)); [put2(o,np.sin(2*np.pi*1300*bt(0.04))*np.exp(-bt(0.04)*90)*0.1+lp(rng.standard_normal(int(SR*0.04)),2)*0.05,a) for a in np.arange(0,1.0,0.07)]; return o
def breath(): x=bt(4.8); return lp(rng.standard_normal(len(x)),5)*np.abs(np.sin(np.pi*x/1.2))**3*0.035
def shuffle(): o=np.zeros(int(SR*1.4)); [put2(o,step(0.08*rng.uniform(.5,1.2)),a) for a in rng.uniform(0,1.2,14)]; return lp(o,3)
def can():
    o=np.zeros(int(SR*1.2)); x=bt(0.4)
    for a,g in [(0,1),(0.25,0.5),(0.45,0.3),(0.6,0.2)]: put2(o,(np.sin(2*np.pi*1900*x)+np.sin(2*np.pi*2730*x))*np.exp(-x*14)*0.12*g,a)
    return o
def cat(): x=bt(0.9); f=700+300*np.sin(np.pi*x/0.9); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x/0.9)*0.08*(1+0.5*np.sin(2*np.pi*30*x))
def glass(): x=bt(0.5); return (np.sin(2*np.pi*520*x)*np.exp(-x*12)+lp(rng.standard_normal(len(x)),2)*np.exp(-x*30)*0.5)*0.25
def whoosh(): x=bt(1.3); return lp(rng.standard_normal(len(x)),8)*np.sin(np.pi*x/1.3)**3*0.2
def engine_start(): x=bt(2.5); f=30+25*np.clip(x/1.5,0,1); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.clip(x/0.4,0,1)*0.12+lp(rng.standard_normal(len(x)),20)*np.exp(-x*4)*0.1
def engine_rev(): x=bt(3); f=40+40*np.sin(np.pi*x/3); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x/3)*0.14
def engine_stop(): x=bt(1.5); f=38*(1-x/1.6); return np.sin(2*np.pi*np.cumsum(f)/SR)*(1-x/1.5)*0.1
def door_car(): x=bt(0.4); return np.sin(2*np.pi*90*x)*np.exp(-x*20)*0.35+lp(rng.standard_normal(len(x)),3)*np.exp(-x*30)*0.15
def keys(): o=np.zeros(int(SR*0.6)); [put2(o,np.sin(2*np.pi*rng.uniform(3000,5000)*bt(0.06))*np.exp(-bt(0.06)*60)*0.06,a) for a in rng.uniform(0,0.4,9)]; return o
def pour(): x=bt(1.6); return lp(rng.standard_normal(len(x)),2)*np.sin(np.pi*x/1.6)*0.04
def flicker(): o=np.zeros(int(SR*1.6)); [put2(o,lp(rng.standard_normal(int(SR*0.05)),1)*0.15,a) for a in [0,0.25,0.45,0.6,0.9,1.1,1.3]]; return o
def clunk(): x=bt(0.8); return (np.sin(2*np.pi*55*x)*np.exp(-x*8)+lp(rng.standard_normal(len(x)),4)*np.exp(-x*25))*0.45
def gasp(): x=bt(0.7); return lp(rng.standard_normal(len(x)),4)*np.sin(np.pi*x/0.7)**2*0.12
def scuffle(): o=np.zeros(int(SR*1.4)); [put2(o,step(0.2),a) for a in rng.uniform(0,1.2,10)]; return o
def drone(): x=bt(5.2); return (np.sin(2*np.pi*41*x)+0.6*np.sin(2*np.pi*61.5*x))*np.sin(np.pi*x/5.2)*0.06
def run(sec=4.5, g=0.3): o=np.zeros(int(SR*sec)); [put2(o,step(g),a) for a in np.arange(0,sec-0.1,0.28)]; return o
def steps(sec,iv,g): o=np.zeros(int(SR*sec)); [put2(o,step(g),a) for a in np.arange(0,sec-0.1,iv)]; return o
LIB=dict(sting=sting, heart=lambda: heart(4), alert=alert, alert_many=lambda: sum_alerts(), ring=ring, door_slam=door_slam, lock=lock, creak=creak, rattle=rattle,
 breath=breath, shuffle=shuffle, can=can, cat=cat, glass=glass, whoosh=whoosh, engine_start=engine_start, engine_rev=engine_rev, engine_stop=engine_stop, door_car=door_car,
 keys=keys, pour=pour, flicker=flicker, clunk=clunk, gasp=gasp, scuffle=scuffle, drone=drone, run=lambda: run(4.4,0.3), run_light=lambda: run(1.6,0.15),
 steps_slow=lambda: steps(4.0,0.6,0.18), steps_soft=lambda: steps(5.5,0.55,0.08), knock3=lambda: knock3(),
 door_open=lambda: creak(0.9), wind=lambda: np.zeros(10), fridge=lambda: np.zeros(10), engine=lambda: np.zeros(10), engine_low=lambda: np.zeros(10),
 murmur=lambda: np.zeros(10), murmur_out=lambda: np.zeros(10), murmur_low=lambda: np.zeros(10), murmur_up=lambda: mur[:SR*4]*0.06)
def knock3():
    o=np.zeros(int(SR*1.0))
    for a in [0,0.35,0.7]: put2(o,knock(),a)
    return o
def sum_alerts():
    o=np.zeros(int(SR*2.6))
    for a in [0,0.15,0.3,0.5,0.7]: put2(o,alert()*0.6,a)
    return o
for s in sh:
    for off,name in s['S']:
        put(sfx,LIB[name](),s['t0']+off)
    if s['title']: put(sfx,whoosh(),s['t0']+0.1,0.7); put(sfx,clunk(),s['t0']+0.3,0.6)
dur={}
for s in sh:
    for off,k,lk in s['C']:
        v=load(k)
        if k=='p2_x1': v=lp(v,6)*1.6   # behind the door
        put(vox,v,s['t0']+off)
# duck ambience/sfx a bit under voices
env=np.abs(vox); env=lp(env,4800); env/=env.max()+1e-9; duck=1-0.45*np.clip(env*4,0,1)
mix=vox*1.0+(amb+sfx*0.8)*duck
mix/=np.abs(mix).max()*1.05
with wave.open('mix8.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.stack([mix,mix],1)*32767).astype(np.int16).tobytes())
print('ok',T)

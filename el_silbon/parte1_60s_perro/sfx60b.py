import numpy as np, wave
SR=48000; D=61.0; N=int(SR*D); rng=np.random.default_rng(12); t=np.arange(N)/SR
def conv(x,ir):
    n=len(x)+len(ir)-1; f=1<<(n-1).bit_length(); return np.fft.irfft(np.fft.rfft(x,f)*np.fft.rfft(ir,f),f)[:len(x)]
def lowpass(x,k): return conv(x,np.ones(k)/k)
def reverb(x,sec=2,mix=0.4):
    L=int(SR*sec); ir=rng.standard_normal(L)*np.exp(-np.arange(L)/SR*6.5/sec); ir=conv(ir,np.ones(16)/16); w=conv(x,ir); w*=(np.abs(x).max()+1e-9)/(np.abs(w).max()+1e-9); return x*(1-mix)+w*mix
def place(b,s,at):
    i=int(at*SR); n=min(len(s),N-i)
    if n>0: b[i:i+n]+=s[:n]
def g(a,b,fi=0.2,fo=0.2): return np.clip((t-a)/fi,0,1)*np.clip((b-t)/fo,0,1)
def burst(sec): return np.arange(int(SR*sec))/SR
# fire
fire=lowpass(rng.standard_normal(N),40)*0.06
for x in rng.uniform(0,38.6,320):
    tt=burst(0.02); place(fire,(rng.standard_normal(len(tt))-lowpass(rng.standard_normal(len(tt)),3))*np.exp(-tt*300)*rng.uniform(0.05,0.18),x)
fire*=np.clip((38.7-t)/0.3,0,1)
tt=burst(1.3); hiss=(rng.standard_normal(len(tt))-lowpass(rng.standard_normal(len(tt)),4))*np.exp(-tt*2.2)*0.16; place(fire,hiss,38.6)
tt=burst(0.5); place(fire,lowpass(rng.standard_normal(len(tt)),10)*np.exp(-tt*8)*0.25,38.55)   # dirt thrown
# crickets: on, stop at 7.6, back at 9.5, stop dead at 31.4
cr=np.zeros(N)
for f0,rate,ph,a in [(4300,28,0,0.03),(4700,33,0.4,0.024),(3900,25,0.9,0.02)]:
    cr+=a*np.sin(2*np.pi*f0*t)*(np.sin(2*np.pi*rate*t+ph)>0.3)*(np.sin(2*np.pi*1.2*t+ph*3)>-0.2)
cr=lowpass(cr,30)*(np.clip((7.6-t)/0.04,0,1)+g(9.5,31.4,1.5,0.04))
# wind
w=conv(rng.standard_normal(N),np.exp(-np.arange(2400)/300.0)); w/=np.abs(w).max(); w*=0.06*(0.6+0.4*np.sin(2*np.pi*0.09*t)**2)*(1+1.2*(t>39))
# dog
def growl(a,b,amp,base=95):
    m=(t>=a)&(t<b); ph=2*np.pi*np.cumsum(np.where(m,base+15*np.sin(2*np.pi*3.1*(t-a)),0))/SR
    s=(np.sign(np.sin(ph))*0.5+np.sin(ph))*(0.6+0.4*np.sin(2*np.pi*9*(t-a)))*m; s=lowpass(s,8)+lowpass(rng.standard_normal(N),6)*m*0.3
    return s*np.clip((t-a)/0.3,0,1)*np.clip((b-t)/0.3,0,1)*amp
def bark():
    tt=burst(0.22); f=600*np.exp(-tt*3); s=(np.sin(2*np.pi*np.cumsum(f)/SR)+0.5*np.sin(4*np.pi*np.cumsum(f)/SR))*np.exp(-tt*12)*(1-np.exp(-tt*200)); return s+lowpass(rng.standard_normal(len(tt)),3)*np.exp(-tt*20)*0.4
dog=growl(0.8,3.2,0.12)+growl(39.8,47.5,0.13)+growl(52.0,56.0,0.07,80)
for x in [24.75,25.05,25.4,25.95,26.25]: place(dog,bark()*0.22,x)
tt=burst(2.0); place(dog,np.sin(2*np.pi*np.cumsum(900-300*np.sin(np.pi*tt/2.0))/SR)*np.sin(np.pi*tt/2.0)*(0.5+0.5*np.sin(2*np.pi*4*tt))*0.05,48.4)   # whimper
tt=burst(0.35); place(dog,np.sin(2*np.pi*np.cumsum(1300-700*tt/0.35)/SR)*np.exp(-tt*6)*0.12,56.25)   # yelp
dog=reverb(dog,1.2,0.25)
# footsteps
def step(amp,dark=8,dec=60):
    tt=burst(0.12); return (lowpass(rng.standard_normal(len(tt)),dark)*np.exp(-tt*dec)+np.sin(2*np.pi*70*tt)*np.exp(-tt*40)*0.6)*amp
sfx=np.zeros(N)
for x in np.arange(9.0,12.6,0.5): place(sfx,step(0.11)*rng.uniform(0.7,1.1),x+rng.uniform(-0.06,0.06))
for i,x in enumerate(np.arange(21.8,27,0.5)): place(sfx,step(0.11*max(0.15,1-i/10)),x)
for i,x in enumerate(np.arange(41.4,45.5,0.95)): place(sfx,step(0.06+0.03*i,12,30),x)      # slow, heavier, closer
for x,hz in [(10.6,2400),(19.9,2600)]:
    tt=burst(0.3); place(sfx,np.sin(2*np.pi*hz*tt)*np.exp(-tt*20)*0.05,x)
tt=burst(0.5); place(sfx,reverb(np.pad(sum(np.sin(2*np.pi*f*tt)*np.exp(-tt*14) for f in (2100,3300,4700))*0.03,(0,SR)),2,0.6)[:SR],31.6)   # far bottle breaking
tt=burst(0.6); place(sfx,np.sin(2*np.pi*(180+60*np.sin(2*np.pi*4*tt))*tt)*(np.sin(2*np.pi*31*tt)>0)*np.exp(-tt*4)*0.03,34.25)   # log creak
for x in np.arange(45.6,56.0,0.78):                                                                       # heartbeat
    for off,gg in [(0,1),(0.17,0.6)]:
        tt=burst(0.3); place(sfx,np.sin(2*np.pi*46*tt)*np.exp(-tt*24)*0.2*gg,x+off)
tt=burst(0.9); place(sfx,lowpass(rng.standard_normal(len(tt)),5)*np.sin(np.pi*tt/0.9)**2*0.1,55.9)   # sharp inhale
# far whistle when the lantern dies (do-re-mi-fa-sol-la-si) and a faint one at the end
def whistle(notes,start,dn,amp):
    f=np.zeros(N); a=np.zeros(N)
    for i,hz in enumerate(notes):
        m=(t>=start+i*dn)&(t<start+(i+1)*dn); f[m]=hz; a[m]=1
    k=int(SR*0.06); fs=conv(f,np.ones(k)/k); fs[fs<1]=notes[0]
    ph=2*np.pi*np.cumsum(fs*(1+0.012*np.sin(2*np.pi*5.5*t)))/SR; ae=conv(a,np.ones(2000)/2000)
    return (np.sin(ph)+0.15*np.sin(2*ph)+rng.standard_normal(N)*0.07)*ae*amp
sc=[1046,1175,1318,1397,1568,1760,1976]
far=reverb(lowpass(whistle(sc,32.7,0.38,0.08)+whistle(sc[:4],58.2,0.45,0.05),8),2.8,0.7)
mix=fire+cr+w+dog+sfx+far
mix[int(57.2*SR):int(58.1*SR)]*=0.2
mix*=np.clip(t/0.2,0,1)*np.clip((D-t)/0.8,0,1); mix/=np.abs(mix).max()*1.15
st=np.stack([mix,mix],1)
with wave.open('sfx60b.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st*32767).astype(np.int16).tobytes())
print('ok')

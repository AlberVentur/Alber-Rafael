import numpy as np, wave
SR=48000; D=11.0; N=int(SR*D); rng=np.random.default_rng(3); t=np.arange(N)/SR
def conv(x,ir):
    n=len(x)+len(ir)-1; f=1<<(n-1).bit_length(); return np.fft.irfft(np.fft.rfft(x,f)*np.fft.rfft(ir,f),f)[:len(x)]
def lowpass(x,k): return conv(x,np.ones(k)/k)
def reverb(x,sec=2,mix=0.4):
    L=int(SR*sec); ir=rng.standard_normal(L)*np.exp(-np.arange(L)/SR*6.5/sec); ir=conv(ir,np.ones(16)/16); w=conv(x,ir); w*=(np.abs(x).max()+1e-9)/(np.abs(w).max()+1e-9); return x*(1-mix)+w*mix
def place(b,s,at):
    i=int(at*SR); n=min(len(s),N-i)
    if n>0: b[i:i+n]+=s[:n]
def burst(sec): return np.arange(int(SR*sec))/SR
amb=conv(rng.standard_normal(N),np.exp(-np.arange(2400)/300.0)); amb/=np.abs(amb).max(); amb*=0.05
cr=sum(a*np.sin(2*np.pi*f0*t)*(np.sin(2*np.pi*r*t+p)>0.3)*(np.sin(2*np.pi*1.1*t+p*3)>-0.2) for f0,r,p,a in [(4300,28,0,0.012),(4700,33,0.4,0.01)])
cr=lowpass(cr,30)*np.clip((6.4-t)/0.05,0,1)
sfx=np.zeros(N)
def step(a):
    tt=burst(0.1); return (lowpass(rng.standard_normal(len(tt)),5)*np.exp(-tt*70)+np.sin(2*np.pi*90*tt)*np.exp(-tt*50)*0.4)*a
for x in np.arange(0.05,6.35,0.45): place(sfx,step(0.09),x)
# phone: vibration + alert tone
tt=burst(0.25)
for x in [1.0,1.35]: place(sfx,np.sin(2*np.pi*160*tt)*(np.sin(2*np.pi*30*tt)>0)*0.12,x)
for x,f in [(1.7,880),(1.85,1175),(2.0,880),(2.15,1175)]:
    tt=burst(0.13); place(sfx,np.sin(2*np.pi*f*tt)*np.exp(-tt*8)*0.09,x)
# whistle behind him: rises and comes closer, cut at 6.4
def whistle(notes,start,dn,amp):
    f=np.zeros(N); a=np.zeros(N)
    for i,hz in enumerate(notes):
        m=(t>=start+i*dn)&(t<start+(i+1)*dn); f[m]=hz; a[m]=1
    k=int(SR*0.06); fs=conv(f,np.ones(k)/k); fs[fs<1]=notes[0]
    ph=2*np.pi*np.cumsum(fs*(1+0.012*np.sin(2*np.pi*5.5*t)))/SR; ae=conv(a,np.ones(2000)/2000)
    return (np.sin(ph)+0.15*np.sin(2*ph)+rng.standard_normal(N)*0.06)*ae*amp
wh=whistle([1046,1175,1318,1397,1568,1760],4.4,0.33,1.0)*np.linspace(0.04,0.16,N)*np.clip((6.4-t)/0.04,0,1)
wh=reverb(wh,1.8,0.5)
# heartbeat after he freezes
for x in np.arange(6.6,10.6,0.68):
    for off,g in [(0,1),(0.16,0.6)]:
        tt=burst(0.3); place(sfx,np.sin(2*np.pi*48*tt)*np.exp(-tt*24)*0.22*g,x+off)
tt=burst(0.8); place(sfx,lowpass(rng.standard_normal(len(tt)),4)*np.sin(np.pi*tt/0.8)**2*0.08,8.55)   # gasp
mix=amb+cr+sfx+wh; mix[int(6.4*SR):]*=1.0
mix*=np.clip(t/0.2,0,1)*np.clip((D-t)/0.5,0,1); mix/=np.abs(mix).max()*1.15
with wave.open('sfx_toon.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.stack([mix,mix],1)*32767).astype(np.int16).tobytes())
print('ok')

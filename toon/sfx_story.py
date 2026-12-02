import numpy as np, wave
SR=48000; D=60.0; N=int(SR*D); rng=np.random.default_rng(8); t=np.arange(N)/SR
def conv(x,ir):
    n=len(x)+len(ir)-1; f=1<<(n-1).bit_length(); return np.fft.irfft(np.fft.rfft(x,f)*np.fft.rfft(ir,f),f)[:len(x)]
def lowpass(x,k): return conv(x,np.ones(k)/k)
def reverb(x,sec=2,mix=0.4):
    L=int(SR*sec); ir=rng.standard_normal(L)*np.exp(-np.arange(L)/SR*6.5/sec); ir=conv(ir,np.ones(16)/16); w=conv(x,ir); w*=(np.abs(x).max()+1e-9)/(np.abs(w).max()+1e-9); return x*(1-mix)+w*mix
def place(b,s,at):
    i=int(at*SR); n=min(len(s),N-i)
    if n>0: b[i:i+n]+=s[:n]
def burst(sec): return np.arange(int(SR*sec))/SR
amb=conv(rng.standard_normal(N),np.exp(-np.arange(2400)/300.0)); amb/=np.abs(amb).max(); amb*=0.035
sfx=np.zeros(N)
for x in np.arange(0.3,56.8,1.0):                                   # clock
    tt=burst(0.03); place(sfx,np.sin(2*np.pi*3200*tt)*np.exp(-tt*200)*0.025,x)
def phone(at):
    tt=burst(0.25)
    for x in [at,at+0.35]: place(sfx,np.sin(2*np.pi*160*tt)*(np.sin(2*np.pi*30*tt)>0)*0.12,x)
    for x,f in [(at+0.7,880),(at+0.85,1175),(at+1.0,880),(at+1.15,1175)]:
        tt2=burst(0.13); place(sfx,np.sin(2*np.pi*f*tt2)*np.exp(-tt2*8)*0.09,x)
phone(1.4); phone(42.2)
# the whole town walking outside, closer and closer, then stops dead when the curtain opens
crowd=np.zeros(N)
for x in np.arange(8.5,26.0,0.08):
    tt=burst(0.09); a=0.012+0.05*((x-8.5)/17.5); place(crowd,lowpass(rng.standard_normal(len(tt)),6)*np.exp(-tt*60)*a*rng.uniform(0.5,1.2),x+rng.uniform(-0.03,0.03))
crowd=lowpass(crowd,3)*np.clip((26.0-t)/0.03,0,1)
tt=burst(1.2); place(sfx,np.sin(2*np.pi*(220+80*np.sin(2*np.pi*2*tt))*tt)*(np.sin(2*np.pi*35*tt)>0.2)*np.sin(np.pi*tt/1.2)*0.03,16.0)   # door creak
tt=burst(0.6); place(sfx,lowpass(rng.standard_normal(len(tt)),3)*np.sin(np.pi*tt/0.6)*0.08,25.4)   # curtain
for x in [34.2,34.6,35.0]:                                          # knock knock knock
    tt=burst(0.2); place(sfx,(np.sin(2*np.pi*110*tt)*np.exp(-tt*30)+lowpass(rng.standard_normal(len(tt)),6)*np.exp(-tt*50))*0.3,x)
for x in np.arange(42.6,56.6,0.72):
    for off,g in [(0,1),(0.16,0.6)]:
        tt=burst(0.3); place(sfx,np.sin(2*np.pi*48*tt)*np.exp(-tt*24)*0.22*g,x+off)
tt=burst(0.7); place(sfx,lowpass(rng.standard_normal(len(tt)),4)*np.sin(np.pi*tt/0.7)**2*0.09,52.0)   # gasp
mix=amb+sfx+crowd
mix[int(56.8*SR):]*=0.15
mix*=np.clip(t/0.2,0,1)*np.clip((D-t)/0.5,0,1); mix/=np.abs(mix).max()*1.15
with wave.open('sfx_story.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.stack([mix,mix],1)*32767).astype(np.int16).tobytes())
print('ok')

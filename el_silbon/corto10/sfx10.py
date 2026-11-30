import numpy as np, wave
SR=48000; D=11.2; N=int(SR*D); rng=np.random.default_rng(4); t=np.arange(N)/SR
def conv(x,ir):
    n=len(x)+len(ir)-1; f=1<<(n-1).bit_length(); return np.fft.irfft(np.fft.rfft(x,f)*np.fft.rfft(ir,f),f)[:len(x)]
def lowpass(x,k): return conv(x,np.ones(k)/k)
def reverb(x,sec=2,mix=0.4):
    L=int(SR*sec); ir=rng.standard_normal(L)*np.exp(-np.arange(L)/SR*6.5/sec); ir=conv(ir,np.ones(16)/16); w=conv(x,ir); w*=(np.abs(x).max()+1e-9)/(np.abs(w).max()+1e-9); return x*(1-mix)+w*mix
def place(b,s,at):
    i=int(at*SR); n=min(len(s),N-i)
    if n>0: b[i:i+n]+=s[:n]
# fire: rumble + crackles
fire=lowpass(rng.standard_normal(N),40)*0.06
for x in rng.uniform(0,D,90):
    n=int(SR*0.02); tt=np.arange(n)/SR; place(fire,(rng.standard_normal(n)-lowpass(rng.standard_normal(n),3))*np.exp(-tt*300)*rng.uniform(0.05,0.18),x)
fire*= 1-0.5*((t>8.4)&(t<11.2))
# crickets stop at 7.6
cr=np.zeros(N)
for f0,rate,ph,a in [(4300,28,0,0.03),(4700,33,0.4,0.024),(3900,25,0.9,0.02)]:
    cr+=a*np.sin(2*np.pi*f0*t)*(np.sin(2*np.pi*rate*t+ph)>0.3)*(np.sin(2*np.pi*1.2*t+ph*3)>-0.2)
cr=lowpass(cr,30)*np.clip((7.6-t)/0.04,0,1)
# wind
w=conv(rng.standard_normal(N),np.exp(-np.arange(2400)/300.0)); w/=np.abs(w).max(); w*=0.07*(0.6+0.4*np.sin(2*np.pi*0.1*t)**2)*(1+1.5*((t>8.3)&(t<10)))
# dog growl: low rough buzz with pulsing, 0.8-3.2 and 8.4-9.6; whimper at 9.7
def growl(a,b,amp):
    m=(t>=a)&(t<b); s=np.zeros(N); tt=t[m]-a; f=95+15*np.sin(2*np.pi*3.1*tt)
    ph=2*np.pi*np.cumsum(np.where(m,95+15*np.sin(2*np.pi*3.1*(t-a)),0))/SR
    s=(np.sign(np.sin(ph))*0.5+np.sin(ph))*(0.6+0.4*np.sin(2*np.pi*9*(t-a)))*m
    s=lowpass(s,8)+lowpass(rng.standard_normal(N),6)*m*0.3
    env=np.clip((t-a)/0.3,0,1)*np.clip((b-t)/0.3,0,1); return s*env*amp
dog=growl(0.8,3.2,0.12)+growl(8.4,9.6,0.16)
n=int(SR*0.6); tt=np.arange(n)/SR; wh=np.sin(2*np.pi*np.cumsum(900-400*tt/0.6)/SR)*np.sin(np.pi*tt/0.6)*0.05; place(dog,wh,9.75)
# one far whistle note when the figure appears
n=int(SR*1.1); tt=np.arange(n)/SR; fw=(np.sin(2*np.pi*1568*tt*(1+0.01*np.sin(2*np.pi*5.5*tt)))+rng.standard_normal(n)*0.06)*np.sin(np.pi*tt/1.1)**2*0.06
far=np.zeros(N); place(far,fw,8.5); far=reverb(lowpass(far,8),2.8,0.7)
mix=fire+cr+w+dog+far; mix*=np.clip(t/0.2,0,1)*np.clip((D-t)/0.6,0,1); mix/=np.abs(mix).max()*1.15
st=np.stack([mix,mix],1)
with wave.open('sfx10.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st*32767).astype(np.int16).tobytes())
print('ok')

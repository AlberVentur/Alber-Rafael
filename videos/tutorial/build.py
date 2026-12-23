import json, numpy as np, wave, subprocess, math
W=json.load(open('words_l.json'))
fix={'chiste':'chin'}
for w in W:
    k=w['w'].strip(',.').lower()
    if k in fix: w['w']=w['w'].lower().replace(k,fix[k])
# segments to keep (source times)
keep=[(0.0,7.45),(8.95,15.25),(17.55,28.85),(29.85,32.2)]
def remap(t):
    acc=0
    for a,b in keep:
        if t<a: return acc
        if t<=b: return acc+(t-a)
        acc+=b-a
    return acc
cuts=[]; acc=0
for a,b in keep[:-1]: acc+=b-a; cuts.append(acc)
D=sum(b-a for a,b in keep)
for w in W: w['s']=remap(w['s']); w['e']=remap(w['e'])
for i,w in enumerate(W):
    nxt=W[i+1]['s'] if i+1<len(W) else D
    w['e']=max(w['e'],w['s']+0.25); w['e']=min(max(w['e'],w['s']+0.2),nxt) if nxt>w['s'] else w['e']
json.dump({'keep':keep,'cuts':cuts,'D':D,'words':W},open('plan.json','w'),ensure_ascii=False,indent=1)

# ---- ASS captions: groups of up to 3 words, break on punctuation ----
groups=[];cur=[]
for w in W:
    cur.append(w)
    if len(cur)==3 or w['w'][-1] in ',.!?' : groups.append(cur);cur=[]
if cur: groups.append(cur)
def ts(t):
    t=max(0,t);h=int(t//3600);m=int(t%3600//60);s=t%60
    return f"{h}:{m:02d}:{s:05.2f}"
def clean(x): return x.strip(',.').upper()
emph={'CAGAR','PANTALÓN','PAPEL','HUEVO','WOW','SIENTA','TUTORIAL','LIMPIO','ESQUINITA'}
ev=[]
for gi,g in enumerate(groups):
    gs=g[0]['s']; ge=g[-1]['e']+0.12
    if gi+1<len(groups): ge=min(ge,groups[gi+1][0]['s'])
    else: ge=min(ge,D-1.6)
    for i,w in enumerate(g):
        s=w['s']; e=g[i+1]['s'] if i+1<len(g) else ge
        parts=[]
        for j,x in enumerate(g):
            txt=clean(x['w'])
            if j==i:
                col='&H0000E5FF&' if txt not in emph else '&H003C3CFF&'
                parts.append(r"{\c"+col+r"\fscx112\fscy112}"+txt+r"{\c&H00FFFFFF&\fscx100\fscy100}")
            else: parts.append(txt)
        pop=r"{\fscx85\fscy85\t(0,90,\fscx100\fscy100)}" if i==0 else ""
        ev.append(f"Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{pop}"+" \\h".join(parts))
# title card
title=[
 r"Dialogue: 1,0:00:00.00,0:00:02.40,Title,,0,0,0,,{\fad(0,250)\fscx60\fscy60\t(0,180,\fscx105\fscy105)\t(180,260,\fscx100\fscy100)}TUTORIAL",
 r"Dialogue: 1,0:00:00.15,0:00:02.40,Sub,,0,0,0,,{\fad(150,250)}de cómo...",
 f"Dialogue: 1,{ts(D-1.6)},{ts(D)},Title,,0,0,0,,{{\\fad(200,0)\\fscx60\\fscy60\\t(0,200,\\fscx100\\fscy100)}}SÍGUEME",
 f"Dialogue: 1,{ts(D-1.5)},{ts(D)},Sub,,0,0,0,,{{\\fad(200,0)}}para más tutoriales",
]
hdr="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Inter Display Black,104,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,-1,0,0,0,100,100,0,0,1,7,4,2,70,70,560,1
Style: Title,Inter Display Black,150,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,-1,0,0,0,100,100,2,-3,1,9,6,8,40,40,250,1
Style: Sub,Inter Display ExtraBold,72,&H0000E5FF,&H00FFFFFF,&H00000000,&H96000000,-1,0,0,0,100,100,0,0,1,6,3,8,40,40,430,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open('subs.ass','w').write(hdr+"\n".join(ev+title)+"\n")

# ---- zoom curve: punch-ins on emphasis words + after cuts ----
pz=[]
for w in W:
    if clean(w['w']) in emph: pz.append(w['s'])
pz+= [c for c in cuts]
def zexpr():
    # sum of decaying bumps: 0.10*exp(-(t-p)*4) for t>=p
    terms=[f"0.09*between(t,{p:.2f},{p+1.2:.2f})*exp(-(t-{p:.2f})*3.5)" for p in pz]
    return "1.04+0.012*t/{:.1f}+".format(D)+"+".join(terms)
open('zoom.txt','w').write(zexpr())

# ---- audio: SFX + music bed ----
sr=48000; N=int(D*sr)+sr
def env(n,a=0.005,d=0.2):
    t=np.arange(n)/sr; return np.minimum(1,t/a)*np.exp(-t/d)
sfx=np.zeros(N)
rng=np.random.default_rng(1)
def add(x,t,g=1):
    i=int(t*sr); x=x[:max(0,N-i)]; sfx[i:i+len(x)]+=g*x
def whoosh(dur=0.45):
    n=int(dur*sr); noise=rng.standard_normal(n)
    from numpy.fft import rfft,irfft
    t=np.arange(n)/sr; e=np.sin(np.pi*t/dur)**2
    # sweep via simple 1-pole lowpass with moving cutoff
    y=np.zeros(n);prev=0
    for i in range(n):
        fc=300+3500*(t[i]/dur); a=1-math.exp(-2*math.pi*fc/sr); prev+=a*(noise[i]-prev); y[i]=prev
    return y*e*0.9
def pop():
    n=int(0.12*sr);t=np.arange(n)/sr; f=900*np.exp(-t*25)+300
    return np.sin(2*np.pi*np.cumsum(f)/sr)*env(n,0.001,0.04)
def boom():
    n=int(0.6*sr);t=np.arange(n)/sr; f=110*np.exp(-t*6)+40
    return np.sin(2*np.pi*np.cumsum(f)/sr)*env(n,0.002,0.18)
def ding():
    n=int(0.8*sr);t=np.arange(n)/sr
    return (np.sin(2*np.pi*1320*t)+0.5*np.sin(2*np.pi*2640*t))*env(n,0.002,0.25)*0.5
W_=whoosh()
for c in cuts: add(W_,c-0.22,0.5)
add(ding(),0.02,0.35); add(boom(),0.0,0.8)
for w in W:
    k=clean(w['w'])
    if k=='CAGAR': add(boom(),w['s'],0.9)
    elif k in emph: add(pop(),w['s'],0.35)
add(ding(),D-1.6,0.35); add(W_,D-1.8,0.5)
# music: bouncy pizzicato bassline + plucks, 105 bpm
bpm=105;beat=60/bpm
mus=np.zeros(N)
def pluck(f,dur=0.25,g=1):
    n=int(dur*sr);t=np.arange(n)/sr
    return g*(np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*2*f*t)+0.1*np.sin(2*np.pi*3*f*t))*env(n,0.003,0.09)
prog=[(130.81,[261.6,329.6,392.0]),(98.0,[246.9,293.7,392.0]),(110.0,[261.6,329.6,440.0]),(87.31,[261.6,349.2,440.0])]
nb=int(D/beat)+2
for b in range(nb):
    root,ch=prog[(b//4)%4]; t=b*beat
    i=int(t*sr); x=pluck(root if b%2==0 else root*1.5,0.3,0.9); x=x[:max(0,N-i)]; mus[i:i+len(x)]+=x
    for k,off in enumerate([0.5]):
        j=int((t+off*beat)*sr); y=pluck(ch[(b+k)%3],0.2,0.45); y=y[:max(0,N-j)]; mus[j:j+len(y)]+=y
    # shaker
    j=int((t+0.5*beat)*sr); n=int(0.05*sr); s=rng.standard_normal(n)*env(n,0.001,0.015)*0.15; s=s[:max(0,N-j)]; mus[j:j+len(s)]+=s
mus=mus/np.abs(mus).max()*0.11
fade=np.ones(N); fe=int((D-0.8)*sr); fade[fe:]=np.linspace(1,0,N-fe).clip(0)
mix=(sfx/ max(1,np.abs(sfx).max())*0.6+mus)*fade
mix=np.stack([mix,mix],1)
wv=wave.open('fx.wav','w');wv.setnchannels(2);wv.setsampwidth(2);wv.setframerate(sr)
wv.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());wv.close()
print("D",D,"cuts",cuts,"zooms",len(pz))

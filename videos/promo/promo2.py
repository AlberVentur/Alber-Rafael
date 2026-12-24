import json, numpy as np, wave, math, subprocess
S0=1.0; S1=30.85; D=S1-S0
W=json.load(open('vid.wav.json'))
for w in W: w['s']-=S0; w['e']-=S0
# segments: (end_vid, zoom) ; 'C' = card
segs=[(3.25,1.0),(4.15,1.35),(5.75,'C'),(7.05,1.15),(8.40,1.45),(9.75,1.0),(11.45,1.3),(13.05,1.12),(14.35,1.4),
      (16.0,1.05),(18.75,1.25),(20.25,1.0),(21.35,1.45),(22.5,1.1),(24.05,1.3),(26.15,1.0),(27.15,1.35),(27.95,'C'),(29.3,1.15),(S1,1.0)]
bounds=[];a=0
for e,z in segs: bounds.append((a,e-S0,z)); a=e-S0
cards=[(a,b) for a,b,z in bounds if z=='C']
# zoom expr: per segment z*(1+0.045*(t-a)/(b-a)) * (1+0.07*exp(-(t-a)*18))  (punch-in settle)
expr="1"
for a,b,z in reversed(bounds):
    zz=1.0 if z=='C' else z
    e=f"{zz}*(1+0.045*(t-{a:.3f})/{b-a:.3f})*(1+0.07*exp(-(t-{a:.3f})*16))"
    expr=f"if(lt(t,{b:.3f}),{e},{expr})"
cuts=[a for a,b,z in bounds[1:]]
flash="+".join([f"0.5*between(t,{p:.3f},{p+0.25:.3f})*exp(-(t-{p:.3f})*14)" for c in cards for p in c]+
               [f"0.12*between(t,{p:.3f},{p+0.15:.3f})*exp(-(t-{p:.3f})*20)" for p in cuts])
open('zoom.txt','w').write(expr); open('flash.txt','w').write(flash)

# ---------- ASS ----------
def ts(t):
    t=max(0,t); return f"0:{int(t//60):02d}:{t%60:05.2f}"
emph={'épico','compañía','personas','negocios','publicitarios','interesa','comenten','publicidad','calidad','nosotros','creado','mejores','gráficos','chao'}
def key(w): return w.strip(',.¡!¿?').lower()
incard=lambda t:any(a-0.01<=t<b for a,b in cards)
huge_ranges=[(6.05,7.40),(8.75,10.45),(13.35,15.0),(19.25,20.35),(23.05,25.15)]
inhuge=lambda t:any(a<=t<b for a,b in huge_ranges)
ev=[]
# group words by segment boundaries (max 4 words)
groups=[];cur=[]
bset=[b for a,b,z in bounds]
def segidx(t):
    for i,(a,b,z) in enumerate(bounds):
        if t<b: return i
    return len(bounds)-1
for w in W:
    if incard(w['s']) or inhuge(w['s']): 
        if cur: groups.append(cur);cur=[]
        continue
    if cur and (segidx(w['s'])!=segidx(cur[0]['s']) or len(cur)>=4 or key(cur[-1]['w']) in emph):
        groups.append(cur);cur=[]
    cur.append(w)
if cur: groups.append(cur)
for gi,g in enumerate(groups):
    gend=bounds[segidx(g[0]['s'])][1]
    if gi+1<len(groups): gend=min(gend,groups[gi+1][0]['s'])
    gend=min(gend,g[-1]['e']+0.6)
    plain=[x for x in g if key(x['w']) not in emph]; em=[x for x in g if key(x['w']) in emph]
    # plain words: appear progressively, white sans
    for i,x in enumerate(plain):
        st=x['s']
        txt=" ".join(("{\\alpha&HFF&}" if j>i else "")+y['w'].strip(',.') for j,y in enumerate(plain[:i+1]))
        txt=" ".join(y['w'].strip(',.').lower() for y in plain[:i+1])
        en=plain[i+1]['s'] if i+1<len(plain) else gend
        pos="1360" if em else "1420"
        anim=r"{\fad(60,0)\blur0.6}" if i>0 else r"{\fad(120,0)\fscx80\fscy80\t(0,140,\fscx100\fscy100)}"
        ev.append(f"Dialogue: 0,{ts(st)},{ts(en)},Small,,0,0,0,,{{\\pos(540,{pos})}}{anim}{txt}")
    for x in em:
        word=x['w'].strip(',.¡!').lower()
        if key(word)=='chao': word='¡chao!'
        ev.append(f"Dialogue: 1,{ts(x['s'])},{ts(gend)},Script,,0,0,0,,{{\\pos(540,1510)\\fad(80,120)\\fscx60\\fscy60\\frz-6\\t(0,160,\\fscx108\\fscy108\\frz-3)\\t(160,260,\\fscx100\\fscy100)}}{word}")
# cards
full=r"{\an7\pos(0,0)\p1}m 0 0 l 1080 0 l 1080 1920 l 0 1920{\p0}"
glow=r"{\an7\pos(90,560)\blur120\alpha&H40&\p1}m 450 0 b 700 0 900 200 900 450 b 900 700 700 900 450 900 b 200 900 0 700 0 450 b 0 200 200 0 450 0{\p0}"
for (a,b) in cards:
    ev.append(f"Dialogue: 5,{ts(a)},{ts(b)},Card,,0,0,0,,{full}")
    ev.append(f"Dialogue: 6,{ts(a)},{ts(b)},Glow,,0,0,0,,{glow}")
c1,c2=cards
t_neg=[w['s'] for w in W if key(w['w'])=='negocio'][0]; t_muy=[w['s'] for w in W if key(w['w'])=='muy'][0]; t_ep=[w['s'] for w in W if key(w['w'])=='épico'][0]
ev+=[f"Dialogue: 7,{ts(c1[0])},{ts(c1[1])},CardSm,,0,0,0,,{{\\pos(540,700)\\fad(80,0)}}un",
     f"Dialogue: 7,{ts(t_neg)},{ts(c1[1])},CardBig,,0,0,0,,{{\\pos(540,880)\\fscx130\\fscy130\\t(0,150,\\fscx100\\fscy100)}}NEGOCIO",
     f"Dialogue: 7,{ts(t_muy)},{ts(c1[1])},CardSm,,0,0,0,,{{\\pos(540,1040)\\fad(80,0)}}muy",
     f"Dialogue: 7,{ts(t_ep)},{ts(c1[1])},CardScript,,0,0,0,,{{\\pos(540,1200)\\frz-5\\fscx50\\fscy50\\t(0,180,\\fscx110\\fscy110)\\t(180,260,\\fscx100\\fscy100)}}épico",
     f"Dialogue: 7,{ts(c2[0])},{ts(c2[1])},CardBig,,0,0,0,,{{\\pos(540,900)\\fsp-4\\fscx100\\fscy100\\t(0,150,\\fscx72\\fscy72)\\t(150,800,\\fscx78\\fscy78)}}CONTÁCTENOS",
     f"Dialogue: 7,{ts(c2[0]+0.15)},{ts(c2[1])},CardScript,,0,0,0,,{{\\pos(540,1080)\\frz-4\\fad(100,0)}}ya mismo"]
# end overlay
ev.append(f"Dialogue: 3,{ts(D-1.45)},{ts(D)},CardBig,,0,0,0,,{{\\pos(540,560)\\fad(150,0)\\fscx70\\fscy70\\t(0,200,\\fscx100\\fscy100)}}COMENTA")
ev.append(f"Dialogue: 3,{ts(D-1.3)},{ts(D)},CardScript,,0,0,0,,{{\\pos(540,760)\\frz-4\\fscx75\\fscy75\\fad(150,0)}}y contáctanos")
hdr="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Small,Inter Display Bold,86,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,-1,0,0,0,100,100,1,0,1,3,4,5,40,40,0,1
Style: Script,Liberation Serif,160,&H003A3AFF,&H00FFFFFF,&H00100010,&H90000000,-1,-1,0,0,100,100,0,0,1,4,6,5,30,30,0,1
Style: Huge,Inter Display Black,250,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,-4,0,1,0,8,5,0,0,0,1
Style: HugeR,Liberation Serif,240,&H003A3AFF,&H00FFFFFF,&H00100010,&H80000000,-1,-1,0,0,100,100,0,0,1,5,8,5,0,0,0,1
Style: Card,Arial,10,&H00100C0A,&H00100C0A,&H00100C0A,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Glow,Arial,10,&H001A1A8A,&H001A1A8A,&H001A1A8A,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: CardSm,Inter Display SemiBold,80,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,2,0,1,0,0,5,0,0,0,1
Style: CardBig,Inter Display Black,190,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,-2,0,1,0,6,5,0,0,0,1
Style: CardScript,Liberation Serif,190,&H003A3AFF,&H00FFFFFF,&H00000000,&H80000000,-1,-1,0,0,100,100,0,0,1,0,6,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open('promo.ass','w').write(hdr+"\n".join(ev)+"\n")
def huge(txt,size=300):
    return min(100,int(1040/(0.62*size*len(txt))*100))
bev=[]
def tw(k): return [w['s'] for w in W if key(w['w'])==k][0]
spec=[ # (range, bg colour BGR, glow colour, [(text,style,y,start)], front [(text,style,y,start)])
 (huge_ranges[0],'&H00141050&','&H002020C0&',[('DISEÑOS','BH',660,6.05)],[('gráficos','FS',1450,tw('gráficos'))]),
 (huge_ranges[1],'&H00100C0A&','&H001818A0&',[('MI','BS',440,8.75),('COMPAÑÍA','BR',660,tw('compañía'))],[('que he creado','FW',1450,tw('que') if False else 9.58)]),
 (huge_ranges[2],'&H00C8D8E6&','&H00FFFFFF&',[('NEGOCIOS','BK',660,13.35)],[('le ayuda a los','FW',1450,13.4),('negocios','FS',1580,tw('negocios'))]),
 (huge_ranges[3],'&H00050505&','&H00606060&',[('COMENTEN','BR',660,19.25)],[('ahí','FS',1480,tw('ahí'))]),
 (huge_ranges[4],'&H001C1CA8&','&H004040FF&',[('CALIDAD','BH',660,tw('calidad')-1.0)],[('publicidad','FS',1420,23.1),('con mejor calidad','FW',1560,tw('con'))]),
]
fev=[]
for (a,b),bg,gl,back,front in spec:
    bev.append(f"Dialogue: 0,{ts(a)},{ts(b)},Card,,0,0,0,,{{\\an7\\pos(0,0)\\1c{bg}\\p1}}m 0 0 l 1080 0 l 1080 1920 l 0 1920{{\\p0}}")
    bev.append(f"Dialogue: 1,{ts(a)},{ts(b)},Card,,0,0,0,,{{\\an7\\pos(90,300)\\blur130\\alpha&H50&\\1c{gl}\\p1}}m 450 0 b 700 0 900 200 900 450 b 900 700 700 900 450 900 b 200 900 0 700 0 450 b 0 200 200 0 450 0{{\\p0}}")
    for txt,st,y,t0 in back:
        t0=max(a,t0); fx=huge(txt) if st!='BS' else 100
        dur=int((b-t0)*1000)
        bev.append(f"Dialogue: 2,{ts(t0)},{ts(b)},{st},,0,0,0,,{{\\pos(540,{y})\\fscx{int(fx*1.25)}\\fscy125\\alpha&H80&\\t(0,200,\\fscx{fx}\\fscy100\\alpha&H00&)\\t(200,{dur},\\fscx{int(fx*1.06)}\\fscy106)}}{txt}")
    for txt,st,y,t0 in front:
        t0=max(a,t0)
        fev.append(f"Dialogue: 4,{ts(t0)},{ts(b)},{st},,0,0,0,,{{\\pos(540,{y})\\fad(80,0)\\fscx60\\fscy60\\t(0,160,\\fscx106\\fscy106)\\t(160,250,\\fscx100\\fscy100)}}{txt}")
bh=hdr.replace("[Events]","Style: BH,Inter Display Black,300,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,-6,0,1,0,0,5,0,0,0,1\nStyle: BR,Inter Display Black,300,&H003A3AFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,-6,0,1,0,0,5,0,0,0,1\nStyle: BK,Inter Display Black,300,&H00101010,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,-6,0,1,0,0,5,0,0,0,1\nStyle: BS,Inter Display Black,120,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,4,0,1,0,0,5,0,0,0,1\n\n[Events]")
open('behind.ass','w').write(bh+"\n".join(bev)+"\n")
fh=hdr.replace("[Events]","Style: FS,Liberation Serif,170,&H003A3AFF,&H00FFFFFF,&H00100010,&H90000000,-1,-1,0,0,100,100,0,0,1,4,6,5,0,0,0,1\nStyle: FW,Inter Display Bold,86,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,-1,0,0,0,100,100,1,0,1,3,4,5,0,0,0,1\n\n[Events]")
open('promo.ass','w').write(fh+"\n".join(ev+fev)+"\n")

# ---------- SFX ----------
sr=48000;N=int((D+1)*sr);sfx=np.zeros(N);rng=np.random.default_rng(3)
def env(n,a,d): t=np.arange(n)/sr; return np.minimum(1,t/a)*np.exp(-t/d)
def add(x,t,g):
    i=max(0,int(t*sr)); x=x[:N-i]; sfx[i:i+len(x)]+=g*x
def whoosh(dur=0.35):
    n=int(dur*sr);no=rng.standard_normal(n);t=np.arange(n)/sr;y=np.zeros(n);p=0
    for i in range(n):
        fc=400+5000*(t[i]/dur);al=1-math.exp(-2*math.pi*fc/sr);p+=al*(no[i]-p);y[i]=p
    return y*np.sin(np.pi*t/dur)**2
def hit():
    n=int(0.9*sr);t=np.arange(n)/sr;f=70*np.exp(-t*4)+35
    return np.sin(2*np.pi*np.cumsum(f)/sr)*env(n,0.002,0.3)+0.3*rng.standard_normal(n)*env(n,0.001,0.03)
wh=whoosh()
def pop():
    n=int(0.09*sr);t=np.arange(n)/sr;f=1400*np.exp(-t*40)+500
    return np.sin(2*np.pi*np.cumsum(f)/sr)*env(n,0.001,0.025)
for p in cuts: add(wh,p-0.17,0.25)
for a,b in cards: add(hit(),a,0.8); add(wh,b-0.17,0.4)
for a_,b_ in huge_ranges: add(hit(),a_,0.55); add(wh,a_-0.17,0.35)
for w in W:
    if key(w['w']) in emph: add(pop(),w['s'],0.18)
s=np.stack([sfx,sfx],1)/max(1,np.abs(sfx).max())*0.7
wv=wave.open('sfx.wav','w');wv.setnchannels(2);wv.setsampwidth(2);wv.setframerate(sr);wv.writeframes((s*32767).astype(np.int16).tobytes());wv.close()

# ---------- render ----------
REC="/root/.claude/uploads/ca36680a-8257-5e1a-a884-f67c6ce779f9/23ffe564-ScreenRecording_12-23-2026_20-18-54_1.mp4"
off=1.69
fc=[f"[0:v]trim={S0}:{S1},setpts=PTS-STARTPTS,scale=w='2*trunc(540*({expr}))':h=-2:eval=frame:flags=bicubic,crop=1080:1920:x='(iw-1080)*0.47':y='(ih-1920)*0.40',setsar=1,split=2[fg][fg2]",
    f"[4:v]trim={S0}:{S1},setpts=PTS-STARTPTS,scale=1080:1920,scale=w='2*trunc(540*({expr}))':h=-2:eval=frame:flags=bicubic,crop=1080:1920:x='(iw-1080)*0.47':y='(ih-1920)*0.40',setsar=1,format=gray,gblur=sigma=1.2[mk]",
    f"[fg2][mk]alphamerge[cut]",
    f"color=c=black:s=1080x1920:r=30:d={D:.2f},format=yuv420p,ass=behind.ass[bgl]",
    f"[bgl][cut]overlay=format=auto[comp]",
    f"[fg][comp]overlay=enable='between(t,6.050,7.400)+between(t,8.750,10.450)+between(t,13.350,15.000)+between(t,19.250,20.350)+between(t,23.050,25.150)',eq=brightness='{flash}':eval=frame,noise=alls=6:allf=t,ass=promo.ass,fade=t=in:st=0:d=0.3,fade=t=out:st={D-0.35:.2f}:d=0.35,format=yuv420p[v]",
    f"[1:a]atrim={S0+off}:{S1+off+0.3},asetpts=PTS-STARTPTS,highpass=f=85,afftdn=nf=-30,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1.2:g=3,acompressor=threshold=-22dB:ratio=3.5:attack=8:release=120:makeup=4,loudnorm=I=-14:TP=-1.5:LRA=8,aresample=48000,asplit=2[vo][sc]",
    f"[2:a]atrim=0:{D+0.3},volume=0.32,afade=t=out:st={D-1.0:.2f}:d=1.2,aresample=48000[mu]",
    f"[mu][sc]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=350[mud]",
    f"[vo][mud][3:a]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.95[a]"]
cmd=["ffmpeg","-v","error","-y","-i","base.mp4","-i",REC,"-i","music.mp3","-i","sfx.wav","-i","mask.mp4","-filter_complex",";".join(fc),
     "-map","[v]","-map","[a]","-c:v","libx264","-crf","18","-preset","medium","-profile:v","high","-movflags","+faststart","-c:a","aac","-b:a","192k","-t",f"{D:.2f}","promo2.mp4"]
r=subprocess.run(cmd,capture_output=True,text=True);print(r.stderr[-1500:]);print("D",D,"cards",cards)

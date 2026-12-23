import subprocess
b=60/140; D1=6.85-4.5; D2=D1+40*b; END=D2+15*b; TOT=32.04-4.5
segs=[('c3',0.4,1.2,1),('c5',0.2,D1-1.2,1)]
d1=[('c1',0.5),('c4',8),('c2',2.6),('c1',3.2),('c4',10),('c3',2.2),('c1',6),('c4',12),('c2',4.4),('c1',1.8),('c4',14),('c2',1.0),('c1',8.3),('c4',16.5),('c6',0.3),('c1',4.6),('c4',18.2),('c2',5.4),('c1',9.6),('c4',7.2)]
for c,s in d1: segs.append((c,s,2*b,1))
d2=[('c4',18.8),('c1',1.5),('c2',1.2),('c4',9.5),('c1',9.4),('c4',12.6),('c1',2.5),('c2',3.2),('c4',15.3),('c1',7.2),('c3',1.0),('c4',11.2),('c1',5.1),('c2',2.0),('c4',8.6)]
durs=[b]*14+[END-D2-14*b]
for (c,s),d in zip(d2,durs): segs.append((c,s,d,1))
segs.append(('c6',0.4,TOT-END,1))
starts=[];t=0
for sg in segs: starts.append(t); t+=sg[2]
print("total",t)
fc=[];ins={}
names=['c1','c2','c3','c4','c5','c6']
for i,(c,s,d,sp) in enumerate(segs):
    src=d*sp
    fc.append(f"[{names.index(c)}:v]trim={s}:{s+src:.3f},setpts=(PTS-STARTPTS)/{sp},fps=30,trim=0:{d:.3f},setpts=PTS-STARTPTS[s{i}]")
fc.append("".join(f"[s{i}]" for i in range(len(segs)))+f"concat=n={len(segs)}:v=1:a=0[cv]")
# zoom pulses on beats after drop (stronger on 4-beat), big on drops; slow push in intro
beats=[D1+k*b for k in range(int((END-D1)/b)+1)]
terms=[]
for k,p in enumerate(beats):
    amp=0.10 if (k%4==0) else 0.035
    if p>=D2-0.01: amp=0.12 if k%2==0 else 0.05
    terms.append(f"{amp}*between(t,{p:.3f},{p+0.35:.3f})*exp(-(t-{p:.3f})*9)")
cutpts=starts[1:2]
Z="1.04+0.06*between(t,0,%.2f)*t/%.2f+"%(D1,D1)+"+".join(terms)+"".join(f"+0.08*between(t,{p:.2f},{p+0.4:.2f})*exp(-(t-{p:.2f})*7)" for p in cutpts)
shake="(("+"+".join(f"0.45*between(t,{p:.3f},{p+0.3:.3f})*exp(-(t-{p:.3f})*10)" for p in beats[::4])+")+"+f"(between(t,{D1},{D1+0.5})*exp(-(t-{D1})*6)+between(t,{D2},{D2+0.5})*exp(-(t-{D2})*6)))"
flash="+".join([f"0.55*between(t,{p:.2f},{p+0.4:.2f})*exp(-(t-{p:.2f})*10)" for p in [0.0,D1,D2]]+[f"0.18*between(t,{p:.2f},{p+0.2:.2f})*exp(-(t-{p:.2f})*14)" for p in starts[3:] ])
fc.append(f"[cv]scale=w='2*trunc(540*({Z}))':h=-2:eval=frame:flags=bicubic,"
  f"crop=1080:1920:x='(iw-1080)/2+28*{shake}*sin(t*90)':y='(ih-1920)/2+28*{shake}*cos(t*77)',"
  f"eq=brightness='{flash}':eval=frame,noise=alls=7:allf=t,"
  f"fade=t=in:st=0:d=0.25,fade=t=out:st={TOT-0.6:.2f}:d=0.6,format=yuv420p[vout]")
fc.append(f"[6:a]atrim=start=4.5,asetpts=PTS-STARTPTS,afade=t=out:st={TOT-0.5:.2f}:d=0.5[aout]")
inputs=[]
for n in names: inputs+=["-i",n+".mp4"]
cmd=["ffmpeg","-v","error","-y"]+inputs+["-i","music.mp3","-filter_complex",";".join(fc),"-map","[vout]","-map","[aout]",
 "-c:v","libx264","-crf","18","-preset","medium","-profile:v","high","-movflags","+faststart","-c:a","aac","-b:a","256k","-t",str(TOT),"gym_epico_v2.mp4"]
# ASS texts
def ts(x): return f"0:{int(x//60):02d}:{x%60:05.2f}"
pop=r"{\fscx40\fscy40\t(0,120,\fscx112\fscy112)\t(120,200,\fscx100\fscy100)\fad(0,120)}"
T=[(0.25,2.55,'Big','SIN'),(0.9,2.55,'Big2','EXCUSAS'),
   (2.65,4.45,'Mid','HOY SE ENTRENA'),(4.6,D1-0.05,'Mid','¿LISTO?'),
   (D1,D1+1.6,'Huge','VAMOS'),
   (D1+8*b,D1+12*b,'Mid','DISCIPLINA'),(D1+20*b,D1+24*b,'Mid','FUERZA'),(D1+32*b,D1+36*b,'Mid','CONSTANCIA'),
   (D2,D2+2*b,'Huge','NO PAIN'),(D2+2*b,D2+4*b,'Huge','NO GAIN'),
   (END+0.1,TOT,'Big','ENTRENA'),(END+0.35,TOT,'Big2','DURO'),(END+0.7,TOT,'Sub','SÍGUEME PARA MÁS')]
hdr="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Big,Inter Display Black,190,&H00FFFFFF,&H00FFFFFF,&H00000000,&HA0000000,-1,0,0,0,100,100,4,0,1,8,8,5,30,30,0,1
Style: Big2,Inter Display Black,190,&H003C3CFF,&H00FFFFFF,&H00000000,&HA0000000,-1,0,0,0,100,100,4,0,1,8,8,5,30,30,0,1
Style: Mid,Inter Display Black,130,&H00FFFFFF,&H00FFFFFF,&H00000000,&HA0000000,-1,0,0,0,100,100,6,0,1,7,7,2,30,30,330,1
Style: Huge,Inter Display Black,230,&H0000E5FF,&H00FFFFFF,&H00000000,&HA0000000,-1,0,0,0,100,100,6,0,1,10,10,5,20,20,0,1
Style: Sub,Inter Display ExtraBold,64,&H0000E5FF,&H00FFFFFF,&H00000000,&HA0000000,-1,0,0,0,100,100,6,0,1,5,4,2,30,30,520,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ev=[]
for s,e,st,tx in T:
    pos={'Big':r"{\pos(540,840)}",'Big2':r"{\pos(540,1030)}"}.get(st,"")
    ev.append(f"Dialogue: 0,{ts(s)},{ts(e)},{st},,0,0,0,,{pos}{pop}{tx}")
open('gym.ass','w').write(hdr+"\n".join(ev)+"\n")
r=subprocess.run(cmd,capture_output=True,text=True);print(r.stderr[-1500:])

import json,subprocess
p=json.load(open('plan.json'));Z=open('zoom.txt').read();D=p['D']
F="/root/.claude/uploads/ca36680a-8257-5e1a-a884-f67c6ce779f9/8f947f3c-IMG_6814.mp4"
fc=[];n=len(p['keep'])
for i,(a,b) in enumerate(p['keep']):
    fc.append(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}]")
    fc.append(f"[1:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b-a-0.04:.3f}:d=0.04[a{i}]")
fc.append("".join(f"[v{i}][a{i}]" for i in range(n))+f"concat=n={n}:v=1:a=1[vc][ac]")
fc.append(f"[vc]scale=w='2*trunc(540*({Z}))':h=-2:eval=frame:flags=bicubic,crop=1080:1920,setsar=1,"
          f"drawbox=x=0:y=ih-14:w=iw:h=14:color=black@0.35:t=fill,"
          f"drawbox=x=0:y=ih-14:w='iw*t/{D:.2f}':h=14:color=0xFFE500@0.95:t=fill,"
          f"ass=subs.ass,format=yuv420p[vout]")
fc.append("[ac]highpass=f=80,afftdn=nf=-28,equalizer=f=3000:t=q:w=1.2:g=3,acompressor=threshold=-20dB:ratio=3:attack=10:release=150:makeup=3,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000[vo]")
fc.append("[vo][2:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[aout]")
cmd=["ffmpeg","-v","error","-y","-i","base.mp4","-i",F,"-i","fx.wav","-filter_complex",";".join(fc),
     "-map","[vout]","-map","[aout]","-c:v","libx264","-crf","18","-preset","medium","-profile:v","high","-movflags","+faststart",
     "-c:a","aac","-b:a","192k","-t",f"{D:.2f}","final.mp4"]
r=subprocess.run(cmd,capture_output=True,text=True);print(r.stderr[-2000:])

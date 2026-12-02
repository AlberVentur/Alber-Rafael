import subprocess, os
from cues8 import shots
sh,T=shots()
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
os.makedirs('ov8',exist_ok=True); n=[0]
def tf(txt): n[0]+=1; p=f'ov8/t{n[0]}.txt'; open(p,'w').write(txt); return p
def dt(txt,size,col,x,y,a,b,extra=''): return f"drawtext=fontfile={F}:textfile={tf(txt)}:fontsize={size}:fontcolor={col}:x={x}:y={y}:enable='between(t,{a:.2f},{b:.2f})'{extra}"
ov=[]; punches=[]
for s in sh:
    a,b=s['t0'],s['t0']+s['d']
    if s['title']:
        ov.append(f"drawbox=x=0:y=0:w=iw:h=ih:color=black:t=fill:enable='between(t,{a:.2f},{b:.2f})'")
        ov.append(dt(f"PARTE {s['part']}",130,'0xff3030','(w-tw)/2',360,a+0.15,b,':borderw=8:bordercolor=0x220000'))
        ov.append(dt(s['title'],76,'white','(w-tw)/2',540,a+0.5,b,':borderw=5:bordercolor=black'))
    for off,name in s['S']:
        if name=='sting': punches.append(a+off)
    for off,k,lk in s['C']:
        if k=='p2_x1': ov.append(dt("…LUIS, ÁBREME. SOY YO…",54,'black','w-760',120,a+off,a+off+3.2,':box=1:boxcolor=white:boxborderw=26'))
        if k=='p6_b1': ov.append(dt("¡MÍRALE LOS PIES!",96,'0xff3030','(w-tw)/2',820,a+off+0.4,b+3.2,':borderw=8:bordercolor=black'))
        if k=='p8_s1': ov.append(dt("UNA CICATRIZ EN LA MANO",64,'0xffd21f','(w-tw)/2',900,a+off+0.6,b+3.5,':borderw=6:bordercolor=black'))
    if s['S'] and s['S'][0][1]=='alert_many': ov.append(dt("TODOS LOS TELÉFONOS SONARON A LA VEZ",52,'white','(w-tw)/2',70,a+0.3,a+s['d']+4.0,':borderw=5:bordercolor=black'))
Z="1.0+0.012*sin(it*0.35)"+"".join(f"+0.10*exp(-max(0,it-{p:.2f})*3)*gte(it,{p:.2f})" for p in punches)
vf=",".join([f"scale=2304:1296:flags=lanczos,zoompan=z='{Z}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=1920x1080:fps=24","vignette=PI/5"]+ov)
open('vf8.txt','w').write(vf)
subprocess.run(['ffmpeg','-v','error','-y','-framerate','24','-i','frames8/f_%04d.jpg','-i','mix8.wav','-filter_script:v','vf8.txt','-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-shortest','parts28.mp4'],check=True)
print('done', len(punches))

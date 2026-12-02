import subprocess
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
T={1:"POV",2:'Llegó una alerta: "NO MIRES POR LA VENTANA"',3:"…LUIS, ÁBREME…",4:"¿QUIÉN ES SOFI?",5:"PARTE 2",6:"Sígueme si te gustó este video",7:"NO MIRES"}
for k,v in T.items(): open(f'ov_{k}.txt','w').write(v)
def dt(k,size,col,x,y,a,b,extra=''): return f"drawtext=fontfile={B}:textfile=ov_{k}.txt:fontsize={size}:fontcolor={col}:x={x}:y={y}:enable='between(t,{a},{b})'{extra}"
Z="1.0+0.015*sin(it*0.4)+0.12*exp(-max(0,it-26.3)*3)*gte(it,26.3)+0.08*exp(-max(0,it-34.2)*5)*gte(it,34.2)+0.15*exp(-max(0,it-53.8)*3)*gte(it,53.8)"
vf=",".join([f"tpad=stop_mode=add:stop_duration=3.1:color=black,scale=2304:1296:flags=lanczos,zoompan=z='max(1,{Z})':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=1920x1080:fps=24",
 "drawbox=x=0:y=0:w=iw:h=ih:color=white@0.35:t=fill:enable='between(t,26.3,26.36)'",
 dt(1,46,'black',70,58,0,8,':box=1:boxcolor=0xffd21f:boxborderw=18'),
 dt(2,50,'white',250,58,0,8,':borderw=5:bordercolor=black'),
 dt(7,120,'0xff3030',70,140,26.3,31.5,':borderw=9:bordercolor=black'),
 dt(3,56,'black','w-620',110,36.0,40.6,':box=1:boxcolor=white:boxborderw=26'),
 dt(4,110,'white','(w-tw)/2',330,57.0,60,':borderw=8:bordercolor=black'),
 dt(5,120,'0xff3030','(w-tw)/2',500,57.5,60,':borderw=9:bordercolor=black'),
 dt(6,56,'0xffd21f','(w-tw)/2',720,58.2,60,':borderw=5:bordercolor=black')])
open('vf_story.txt','w').write(vf)
subprocess.run(['ffmpeg','-v','error','-y','-framerate','24','-i','frames_story/f_%04d.jpg','-i','mix_story.wav','-filter_script:v','vf_story.txt','-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t','60','-movflags','+faststart','/home/user/Alber-Rafael/no_mires_por_la_ventana_60s.mp4'],check=True)
print('done')

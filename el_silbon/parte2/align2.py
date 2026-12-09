import re,subprocess,json
txt=open('/home/user/Alber-Rafael/el_silbon/historia_parte2.txt').read()
units=[u.strip() for u in re.findall(r'[^.,…:?!]+[.,…:?!"]*',txt.replace('\n',' ')) if u.strip(' "')]
out=subprocess.run("ffmpeg -hide_banner -i p2_voice.mp3 -af silencedetect=noise=-38dB:d=0.35 -f null - 2>&1",shell=True,capture_output=True,text=True).stdout
ss=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',out)]
se=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',out)]
segs=[]; st=0.0
for a,b in zip(ss,se): segs.append((st,a)); st=b
segs.append((st,110.1))
L=[len(re.sub(r'[^\wáéíóúñ]','',u)) for u in units]
tot=sum(L); dur=sum(b-a for a,b in segs); rate=tot/dur
N,M=len(units),len(segs)
INF=1e18; import functools
dp=[[INF]*(M+1) for _ in range(N+1)]; bk=[[0]*(M+1) for _ in range(N+1)]
dp[0][0]=0
for j in range(1,M+1):
  d=segs[j-1][1]-segs[j-1][0]
  for i in range(1,N+1):
    c=0
    for k in range(i-1,-1,-1):
      c+=L[k]
      if dp[k][j-1]<INF:
        v=dp[k][j-1]+((c/rate-d)**2)
        if v<dp[i][j]: dp[i][j]=v; bk[i][j]=k
      if c/rate>d*3: break
i=N; res=[]
for j in range(M,0,-1):
  k=bk[i][j]; res.append((segs[j-1],' '.join(units[k:i]))); i=k
res.reverse()
for (a,b),t in res: print(f"{a:6.2f} {b:6.2f}  {t}")
json.dump([[a,b,t] for (a,b),t in res],open('p2_align.json','w'),ensure_ascii=False)

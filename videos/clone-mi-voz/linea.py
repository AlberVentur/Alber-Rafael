# Junta las frases, alinea palabras y crea timeline.json + voz.wav.  linea.py CARPETA_VOZ REAL.wav SALIDA [--falso]
import sys,os,re,json,numpy as np,wave,unicodedata,difflib
V,REAL,OUT=sys.argv[1:4]; falso='--falso' in sys.argv; SR=24000
def leer(f):
    w=wave.open(f); return np.frombuffer(w.readframes(10**9),'<i2').astype('f4')/32768
def trim(a):
    n=240; e=np.array([np.sqrt((a[i:i+n]**2).mean()) for i in range(0,len(a)-n,n)]); k=np.where(e>.012)[0]
    return a[max(0,k[0]*n-960):min(len(a),(k[-1]+1)*n+2400)] if len(k) else a
norm=lambda s:re.sub(r'\W','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
al=json.load(open(OUT+'/palabras.json')) if os.path.exists(OUT+'/palabras.json') else {}
scenes=[];lines=[];pos=.35;idx=0;clon=None;chunks=[]
for l in open((os.environ.get('GUION') or os.path.dirname(os.path.abspath(__file__))+'/guion.txt')):
    l=l.strip()
    if not l: continue
    if l[0]=='#':
        if scenes: pos+=.75; scenes[-1]['end']=pos
        scenes.append(dict(name=l[2:],start=pos if len(scenes) else 0,lines=[])); 
        pos+= .75 if len(scenes)>1 else 0
        if l[2:]=='titulo': pos+=2.6
        continue
    if l.startswith('@PAUSA'):
        d=float(l.split()[1]); lines.append(dict(start=pos,end=pos+d,text='',key=l.split()[2],words=[])); scenes[-1]['lines'].append(len(lines)-1); pos+=d+.2; continue
    real=l=='@REAL'; rep=l=='@CLON'; t=l[6:] if l.startswith('@CLON ') else l; key=None
    if real: t='Oye, tienes que ver esto. Hoy te voy a enseñar algo que me dejó con la boca abierta.'; a=leer(REAL); key='R'
    elif rep: t,key=clon; a=leer(f'{V}/{key}.wav') if os.path.exists(f'{V}/{key}.wav') else np.zeros(int(SR*4.4),'f4')
    else:
        key=f'{idx:03}'; idx+=1
        if l[0]=='@': clon=(t,key)
        a=leer(f'{V}/{key}.wav') if os.path.exists(f'{V}/{key}.wav') else np.zeros(int(SR*(len(t.split())/2.45+.3)),'f4')
    raw=a; a=trim(a) if np.abs(a).max()>.02 else a
    off=0
    if len(a)<len(raw): off=np.argmax(np.lib.stride_tricks.sliding_window_view(raw,400)[:len(raw)-len(a)+1].__eq__(a[:400]).all(1))/SR
    a=a*(.1/max(1e-4,np.sqrt((a[np.abs(a)>.01]**2).mean()) if (np.abs(a)>.01).any() else 1)); d=len(a)/SR
    ws=t.split(); n=len(ws); st=[None]*n; hyp=al.get(key,[])
    if hyp:
        for m in difflib.SequenceMatcher(None,[norm(w) for w in ws],[norm(h[0]) for h in hyp],autojunk=False).get_matching_blocks():
            for j in range(m.size): st[m.a+j]=max(0,hyp[m.b+j][1]-off)
    cum=np.cumsum([0]+[len(w)+1.5 for w in ws]); f=cum/cum[-1]*d; P=[(-1,0)]+[(i,s) for i,s in enumerate(st) if s is not None]+[(n,d)]
    for (i0,s0),(i1,s1) in zip(P,P[1:]):
        for i in range(i0+1,i1): b0=f[max(i0,0)]; st[i]=s0+(s1-s0)*(f[i]-b0)/max(1e-6,f[i1]-b0)
    st=np.maximum.accumulate(st)
    lines.append(dict(start=pos,end=pos+d,text=t,key=key,words=[dict(w=w,s=round(float(pos+s),3)) for w,s in zip(ws,st)]))
    scenes[-1]['lines'].append(len(lines)-1); chunks.append((pos,a)); pos+=d+(.42 if not t.endswith('...') else .55)
pos+=2.2; scenes[-1]['end']=pos
x=np.zeros(int(pos*SR)+SR,'f4')
for p,a in chunks: i=int(p*SR); x[i:i+len(a)]+=a
h=SR//30; env=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,int(pos*SR),h)]); env=np.convolve(env,[.25,.5,.25],'same')
if falso: env=.1+.1*np.abs(np.sin(np.arange(len(env))*.5))
env=np.clip(env/.2,0,1)
json.dump(dict(total=round(pos,3),scenes=scenes,lines=lines,env=[round(float(e),3) for e in env]),open(OUT+'/timeline.json','w'),ensure_ascii=False)
w=wave.open(OUT+'/voz.wav','w'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes()); w.close()
print('total',round(pos,1),'frases',idx,'faltan',[l['key'] for l in lines if l['key']!='R' and l['text'] and not os.path.exists(f"{V}/{l['key']}.wav")][:5])

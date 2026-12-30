"""narracion por parrafos; guarda cada uno y retoma donde quedo. args: toma semilla [ids]"""
import sys,os,re,json,time,torch,soundfile as sf
D=os.environ.get('VOZ','/tmp/claude-0/s/458786104243/scratchpad/largo/voz/'); toma,sem=sys.argv[1],int(sys.argv[2]); solo=sys.argv[3].split(',') if len(sys.argv)>3 else None
P={}
for c in open(os.environ.get('GUION','/home/user/Alber-Rafael/animacion/mas-rapido/guion_fr.md')).read().split('\n## ')[1:]:
    cab,cu=c.split('\n',1); n=int(cab.split('.')[0])
    for i,p in enumerate([x.strip() for x in cu.strip().split('\n\n') if x.strip()]): P[f'{n:02d}_{i}']=p
json.dump(P,open(D+'texto.json','w'),ensure_ascii=False,indent=1)
def limpio(t): return t.replace('« ','').replace(' »','').replace('Ne gagnez p…','Ne gagnez peu…').replace('ne gagnez p…','ne gagnez peu…')
falta=[k for k in P if not os.path.exists(D+f'{k}_{toma}.wav') and (not solo or k in solo)]
falta.sort(key=lambda k:len(P[k])); print(len(P),'parrafos, faltan',len(falta),flush=True)
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); m=Qwen3TTSModel.from_pretrained('/root/.cache/huggingface/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-Base/snapshots/fd4b254389122332181a7c3db7f27e918eec64e3',device_map='cpu',dtype=torch.bfloat16)
R='Imagina que un día despiertas y todo el mundo olvidó tu nombre. Tu mamá, tus amigos… ¡hasta tu perro te mira raro! Pero encima de tu mesa hay una nota que dice: no confíes en nadie. Y lo peor es que está escrita con tu propia letra.'
import numpy as np
ES=os.environ.get('IDIOMA','French')=='Spanish'; os.makedirs(D+'pr',exist_ok=True)
if ES: RF=R; os.system(f"ffmpeg -v error -y -i '{os.environ['REF']}' -ac 1 -ar 24000 {D}pr/ref.wav")   # la grabacion original en espanol, con su texto
else:
    A,q=sf.read(D+'pr/x0_0.wav'); B,_=sf.read(D+'pr/x1_0.wav'); sf.write(D+'pr/ref.wav',np.concatenate([A,np.zeros(int(.3*q)),B]),q)
    RF="Maman a préparé des pâtes. Des pâtes pour mon champion ! Deuxième, maman. Demain, je finis deuxième. Le chat, lui, ne rit pas. Tu passes devant quarante personnes. Personne ne t'a vu. Mais tout le monde a les cheveux en arrière."
p=m.create_voice_clone_prompt(ref_audio=D+'pr/ref.wav',ref_text=RF); e=m.create_voice_clone_prompt(ref_audio='/tmp/claude-0/s/458786104243/scratchpad/rapido/voz/v2/t9_9.wav',x_vector_only_mode=True)
g=lambda x:x[0].ref_spk_embedding.float().flatten(); print('parecido con la voz original',round(float(torch.nn.functional.cosine_similarity(g(p),g(e),dim=0)),3),flush=True)
if not ES: p[0].ref_spk_embedding=e[0].ref_spk_embedding
torch.manual_seed(sem); t=time.time()
U=[]
for k in falta:   # mitades por final de frase
    fr=re.findall(r'[^.!?…]+[.!?…»  ]*',P[k]); n=len(P[k]); c=0; j=min(range(1,len(fr)),key=lambda q:abs(len(''.join(fr[:q]))-n/2)) if len(fr)>1 else len(fr)
    U+=[(k,0,''.join(fr[:j]).strip()),(k,1,''.join(fr[j:]).strip())]
U=[u for u in U if u[2]]; U.sort(key=lambda u:len(u[2])); H={}; os.makedirs(D+'mit',exist_ok=True)
for k,h,_ in U:
    f=D+f'mit/{k}_{h}_{toma}.wav'
    if os.path.exists(f): H[k,h]=sf.read(f)[0]
def junta(k):
    if all((k,g) in H for kk,g,_ in U if kk==k): sf.write(D+f'{k}_{toma}.wav',np.concatenate([H[k,0],np.zeros(int(.12*24000))]+([H[k,1]] if (k,1) in H else [])),24000); print(k,'ok',flush=True)
PE=[u for u in U if u[:2] not in H]
for a in range(0,len(PE),8):
    K=PE[a:a+8]; mx=int(max(len(u[2]) for u in K)/14*12.5*1.35)+25
    o,s=m.generate_voice_clone(text=[limpio(u[2]) for u in K],language=['Spanish' if ES else 'French']*len(K),voice_clone_prompt=p,max_new_tokens=mx,temperature=.8,subtalker_temperature=.8)
    for (k,h,_),w in zip(K,o):
        H[k,h]=w; print('mitad',k,h,round(len(w)/s,1),'tope',round(mx/12.5,1),round(time.time()-t),flush=True)
        assert s==24000; sf.write(D+f'mit/{k}_{h}_{toma}.wav',w,s); junta(k)

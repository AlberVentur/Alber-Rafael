# Transcribe cada frase para revisar y sincronizar. oir.py CARPETA_VOZ REAL.wav SALIDA
import sys,glob,os,json,re,unicodedata,difflib,wave,subprocess,numpy as np
from faster_whisper import WhisperModel
V,REAL,OUT=sys.argv[1:4];P=OUT+'/palabras.json';al=json.load(open(P)) if os.path.exists(P) else {}
m=WhisperModel('small',compute_type='int8',cpu_threads=4)
G=[(l[6:] if l.startswith('@CLON ') else l) for l in map(str.strip,open((os.environ.get('GUION') or os.path.dirname(os.path.abspath(__file__))+'/guion.txt'))) if l and l[0]!='#' and not l.startswith('@PAUSA') and l not in('@REAL','@CLON')]
nm=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
for f in sorted(glob.glob(V+'/*.wav'))+([REAL] if REAL!='-' else []):
    k='R' if f==REAL else os.path.basename(f)[:-4]
    if k in al and os.path.getmtime(f)<os.path.getmtime(P): continue
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,'<i2').astype('f4')/32768
    al[k]=[(w.word.strip(),round(w.start,3),round(w.end,3)) for s in m.transcribe(a,language='es',word_timestamps=True,beam_size=3)[0] for w in s.words]
    if k!='R':
        t=G[int(k)];h=' '.join(w[0] for w in al[k]);r=difflib.SequenceMatcher(None,nm(t),nm(h),autojunk=False).ratio();d=len(a)/16000;v=len(t)/d
        if r<.93 or v<10.5 or v>21: print(k,round(r,2),'car/s',round(v,1),round(d,1),'|',t,'|',h,flush=True)
json.dump(al,open(P,'w'),ensure_ascii=False)

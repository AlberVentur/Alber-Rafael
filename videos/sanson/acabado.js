// CANVAS=… node acabado.js CARPETA SALIDA.mp4 [cuadros,para,ver]
const {createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS),fs=require('fs'),{spawn}=require('child_process');
const [,,D,OUT,VER]=process.argv,T=JSON.parse(fs.readFileSync(D+'/t.json')),W=1080,H=1920,FPS=24,C=T.cortes;
GlobalFonts.registerFromPath(D+'/fu/package/files/poppins-latin-700-normal.woff2','Pop7');GlobalFonts.registerFromPath(D+'/fu/package/files/poppins-latin-500-normal.woff2','Pop5');
const P=JSON.parse(fs.readFileSync(D+'/palabras.json'));const cv=createCanvas(W,H),c=cv.getContext('2d'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rnd=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)};
function subs(t){const gi=P.findLastIndex(g=>t>=g[0].s-.05);if(gi<0)return;const g=P[gi],fin=g[g.length-1].e+.35;if(t>fin&&!(P[gi+1]&&t>=P[gi+1][0].s-.05)&&gi<P.length-1&&t>fin)return;
  const Z=68;const F=w=>`${Z}px ${w.k?'Pop7':'Pop5'}`;let L=[[]],x=0;for(const w of g){c.font=F(w);w.w=c.measureText(w.t).width+(w.k?30:0);if(x+w.w>900&&x){L.push([]);x=0}w.x=x;x+=w.w+20;L[L.length-1].push(w)}
  L.forEach((l,li)=>{const tot=l[l.length-1].x+l[l.length-1].w,y=330+li*104;for(const w of l){const p=cl((t-w.s+.05)/.16);if(p<=0)continue;const px=(W-tot)/2+w.x;c.save();c.globalAlpha=p;c.translate(0,(1-p)*18);
    if(w.k){const q=w.k==2?'#e8433f':'#f2b134',a=px,b=px+w.w*cl((t-w.s+.05)/.22);c.fillStyle='rgba(20,8,6,.62)';c.fillRect(a,y-50,b-a,100);c.strokeStyle=q;c.lineWidth=4;c.strokeRect(a,y-50,b-a,100);c.fillStyle=q;for(const[X,Y]of[[a,y-50],[b,y+50]]){c.beginPath();c.arc(X,Y,8,0,7);c.fill()}}
    c.font=F(w);c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=16;c.shadowOffsetY=4;c.fillStyle=w.k?'#fff':'#f3ece6';c.fillText(w.t,px+(w.k?15:0),y+5);c.restore()}})}
async function cuadro(f){const t=f/FPS,im=await loadImage(`${D}/fin/${String(f).padStart(4,'0')}.png`),n=C.findLastIndex(q=>t>=q-1e-6),e=t-C[n];c.reset();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.filter='contrast(1.08) saturate(1.04)';c.drawImage(im,0,0,W,H);c.filter='none';
  // brillo suave
  c.globalCompositeOperation='screen';c.globalAlpha=.20;c.filter='blur(26px) brightness(.8)';c.drawImage(im,0,0,W,H);c.filter='none';c.globalAlpha=1;
  // rayo de luz cuando reza
  if(n==1||n==2){const a=n==1?cl((e-.15)/.7):1-.4*cl(e);for(let i=0;i<5;i++){const x0=W*.60+i*46-90,x1=W*(n==1?.44:.5)+(i-2)*(n==1?190:80),w0=14+10*rnd(i),w1=(n==1?95:42)+40*rnd(i+3),y1=n==1?H*.95:H*.72;const g=c.createLinearGradient(0,0,0,y1);const A=a*(.15+.05*Math.sin(t*2+i*2));g.addColorStop(0,`rgba(190,210,255,${A})`);g.addColorStop(.55,`rgba(190,205,255,${A*.6})`);g.addColorStop(1,'rgba(180,200,255,0)');c.fillStyle=g;c.filter='blur(14px)';c.beginPath();c.moveTo(x0-w0,-20);c.lineTo(x0+w0,-20);c.lineTo(x1+w1,y1);c.lineTo(x1-w1,y1);c.fill();c.filter='none'}}
  // chispas
  for(let i=0;i<46;i++){const z=.4+rnd(i)*1.3,y=(rnd(i+9)*H-t*95*z+H*4)%H,x=(rnd(i+40)*W+Math.sin(t*1.7*z+i)*46+W)%W;c.fillStyle=`rgba(255,${140+60*rnd(i+2)|0},70,${(.25+.6*Math.abs(Math.sin(t*3+i)))*.75})`;c.beginPath();c.arc(x,y,1.5+2.6*z,0,7);c.fill()}
  c.globalCompositeOperation='source-over';
  const v=c.createRadialGradient(W/2,H*.52,H*.26,W/2,H*.52,H*.66);v.addColorStop(0,'rgba(10,2,8,0)');v.addColorStop(1,'rgba(10,2,8,.72)');c.fillStyle=v;c.fillRect(0,0,W,H);const u=c.createLinearGradient(0,0,0,620);u.addColorStop(0,'rgba(8,2,8,.62)');u.addColorStop(1,'rgba(8,2,8,0)');c.fillStyle=u;c.fillRect(0,0,W,620);
  if(n==5&&e<.13){c.fillStyle=`rgba(255,225,180,${.6*(1-e/.13)})`;c.fillRect(0,0,W,H)}
  subs(t);const q=T.total-t;if(q<.3){c.fillStyle=`rgba(0,0,0,${1-q/.3})`;c.fillRect(0,0,W,H)}}
(async()=>{if(VER){for(const f of VER.split(',')){await cuadro(+f);fs.writeFileSync(`${OUT}/a${f.padStart(4,'0')}.jpg`,cv.toBuffer('image/jpeg',88))}return}
  const ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-i',D+'/final.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart',OUT],{stdio:['pipe','inherit','inherit']});
  for(let f=0;f<T.total*FPS;f++){await cuadro(f);if(!ff.stdin.write(Buffer.from(cv.data())))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();ff.on('close',q=>console.log('FIN',q))})();

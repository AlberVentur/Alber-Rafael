// node render.js timeline.json salida.mp4 frameIni frameFin   |   node render.js timeline.json carpeta/ still t1,t2,...
const DIR=process.env.VIDEO?require('path').resolve(process.env.VIDEO):__dirname;const L=require('./lib.js');const {W,H,cv,c,K,cl,mix,eo,eio,rnd,E,rgba,txt,rr,font}=L;const S=require(DIR+'/escenas.js');
const fs=require('fs'),{spawn}=require('child_process');const [,,TL,OUT,A,B]=process.argv;const T=JSON.parse(fs.readFileSync(TL));const FPS=30;
const caps=T.scenes.filter(s=>S[s.name].cap);
function bg(t,col,ts){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0b1130');g.addColorStop(1,'#070a1a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<3;i++){const x=W*(.5+.45*Math.sin(t*.13+i*2.1)),y=H*(.5+.45*Math.cos(t*.11+i*1.7)),r=760;const q=c.createRadialGradient(x,y,0,x,y,r);const k=[col,K.V,col][i];q.addColorStop(0,rgba(k,i==1?.13:.2+.06*E.env));q.addColorStop(1,rgba(k,0));c.fillStyle=q;c.fillRect(0,0,W,H)}
  c.strokeStyle='rgba(140,165,255,.055)';c.lineWidth=2;const o=(t*18)%80;c.beginPath();for(let x=-80+o;x<W;x+=80){c.moveTo(x,0);c.lineTo(x,H)}for(let y=-80+o;y<H;y+=80){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();
  for(let i=0;i<44;i++){const z=.4+rnd(i)*1.4,y=(rnd(i+9)*H-t*22*z)%H,x=rnd(i+77)*W+Math.sin(t*.6+i)*30;c.fillStyle=rgba(i%3?col:K.W,.12+.25*rnd(i+5)*Math.abs(Math.sin(t+i)));c.beginPath();c.arc(x,y<0?y+H:y,2+3*z,0,7);c.fill()}}
function subs(t){const l=T.lines.find(l=>t>=l.start-.05&&t<l.end+.2);if(!l||!l.words||!l.words.length)return;const w=l.words;let gi=0,G=[],g=[];const tot0=l.text.length,n=Math.ceil(tot0/36),tg=tot0/n;
  let ac=0;w.forEach((q,i)=>{g.push(q);ac+=q.w.length+1;const lim=tg*(G.length+1),nx=w[i+1]?w[i+1].w.length:0;const cut=/[,.:?!]$/.test(q.w)?ac>=lim-9:ac+nx/2>=lim;if(i==w.length-1||(cut&&G.length<n-1)){G.push(g);g=[]}});
  G.forEach((q,i)=>{if(t>=q[0].s-.05)gi=i});g=G[gi];const p=eo((t-g[0].s+.05)/.16);c.save();c.font=font(54,800);const sp=16,ws=g.map(q=>c.measureText(q.w).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1);c.translate(W/2,962);c.scale(.92+.08*p,.92+.08*p);c.globalAlpha=p;rr(-tot/2-36,-46,tot+72,92,28);c.fillStyle='rgba(4,7,20,.8)';c.fill();let x=-tot/2;const now=g.reduce((a,q,i)=>t>=q.s-.03?i:a,0);
  g.forEach((q,i)=>{const on=i==now;if(on){rr(x-10,-37,ws[i]+20,74,18);c.fillStyle=K.Y;c.fill()}txt(q.w,x+ws[i]/2,3,54,{c:on?K.D:K.W});x+=ws[i]+sp});c.restore()}
function frame(t){E.t=t;E.env=T.env[Math.min(T.env.length-1,Math.floor(t*30))]||0;const si=Math.max(0,T.scenes.findLastIndex(s=>t>=s.start)),s=T.scenes[si],D=S[s.name];
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;bg(t,D.col);
  const ls=s.lines,st=n=>n<ls.length?T.lines[ls[n]].start-.12:s.end;
  const v=c.createRadialGradient(W/2,H/2,500,W/2,H/2,1150);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=v;c.fillRect(0,0,W,H);
  for(const [a,b,tr,fn] of D.b){const t0=a==0?s.start:st(a),t1=b+1<Math.max(1,ls.length)?st(b+1):s.end;if(t<t0||t>=t1)continue;
    const p=eo((t-t0)/.42),q=si==T.scenes.length-1&&t1==s.end?0:Math.pow(cl(1-(t1-t)/.22),2);c.save();c.globalAlpha=Math.min(cl((t-t0)/.2),1-q);c.translate(W/2,H/2);
    const z=1+.03*(1-Math.exp(-(t-t0)/6));c.scale(z,z);if(tr=='left')c.translate((1-p)*420-q*420,0);if(tr=='up')c.translate(0,(1-p)*260-q*260);if(tr=='zoom'){const m=mix(.72,1,p)+q*.35;c.scale(m,m)}c.translate(Math.sin(t*.7)*5,Math.cos(t*.9)*4);c.translate(-W/2,-H/2);
    const k=n=>ls.length?t-(a+n==0?s.start+.3:st(a+n))-.05:t-s.start;k.w=(n,p)=>{const l=T.lines[ls[n]],z=q=>q.toLowerCase().replace(/[^\wáéíóúñü.]/g,'').replace(/\.+$/,'');const f=l.words.find(q=>z(q.w)==z(p));if(!f)throw Error('palabra '+p+' en '+l.text);return t-l.start-(f.s-l.start)};try{fn(k)}finally{c.restore()}}
  if(D.cap){const q=eo((t-s.start-.3)/.5);c.save();c.font=font(32,700);const w=c.measureText(D.cap).width+84;c.translate(mix(-w,40,q),36);rr(0,0,w,62,31);c.fillStyle='rgba(8,12,32,.8)';c.fill();c.lineWidth=2.5;c.strokeStyle=D.col;c.stroke();c.beginPath();c.arc(34,31,9,0,7);c.fillStyle=D.col;c.fill();txt(D.cap,58,33,32,{al:'left',w:700});c.restore()}
  subs(t);
  let gap=6;T.scenes.forEach(q=>{const x=q.start/T.total*W,w=(q.end-q.start)/T.total*W-gap;c.fillStyle='rgba(255,255,255,.14)';c.fillRect(x,H-12,w,12);c.fillStyle=S[q.name].col;c.fillRect(x,H-12,w*cl((t-q.start)/(q.end-q.start)),12)});
  for(const q of T.scenes){if(!q.start)continue;const d=t-q.start;if(Math.abs(d)<.5){for(let i=0;i<3;i++){const p=(d+.5-i*.07)/.86;const x=mix(-W*1.9,W*1.25,eio(p));c.fillStyle=[K.W,S[q.name].col,K.D][i];c.beginPath();c.moveTo(x+300,0);c.lineTo(x+W*1.6,0);c.lineTo(x+W*1.6-300,H);c.lineTo(x,H);c.fill()}}}
  if(t<.25){c.fillStyle=`rgba(255,255,255,${1-t*4})`;c.fillRect(0,0,W,H)}const f=T.total-t;if(f<.8){c.fillStyle=`rgba(0,0,0,${1-f/.8})`;c.fillRect(0,0,W,H)}}
(async()=>{if(S.carga)await S.carga();if(A=='still'){B.split(',').forEach(t=>{try{frame(+t)}catch(e){console.log(t,e.message,(e.stack.split('\n')[1]||'').slice(-60));c.reset()}fs.writeFileSync(`${OUT}/${(+t).toFixed(2).padStart(7,'0')}.jpg`,cv.toBuffer('image/jpeg',80))});return}
 const ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-threads','1','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',OUT],{stdio:['pipe','inherit','inherit']});
 for(let f=+A;f<+B;f++){frame(f/FPS);if(!ff.stdin.write(Buffer.from(cv.data())))await new Promise(r=>ff.stdin.once('drain',r));if((f-A)%300==0)console.log(f-A,'/',B-A)}ff.stdin.end();ff.on('close',q=>{console.log('FIN',q);process.exit(q)})})();

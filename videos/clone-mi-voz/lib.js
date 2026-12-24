// Herramientas de dibujo y animación
const {createCanvas,GlobalFonts}=require(process.env.CANVAS||'@napi-rs/canvas');
const fs=require('fs');for(const d of ['/usr/share/fonts/opentype/inter','/usr/share/fonts/truetype/noto','/usr/share/fonts/truetype'])if(fs.existsSync(d))GlobalFonts.loadFontsFromDir(d);
const W=1920,H=1080,cv=createCanvas(W,H),c=cv.getContext('2d');
const K={R:'#ff5d47',C:'#35e0ff',Y:'#ffd23f',G:'#3ddc84',V:'#9b7bff',W:'#ffffff',M:'#9fb0d0',P:'#141c38',D:'#0a0f24'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=cl(x);const q=1.9;return 1+(q+1)*Math.pow(x-1,3)+q*Math.pow(x-1,2)};
const rnd=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const font=(s,w=800)=>`${w} ${s}px "Inter Display","Inter","Noto Color Emoji"`;
const E={env:0,t:0};
function rgba(h,a){const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function txt(s,x,y,z,o={}){c.save();c.globalAlpha*=o.a??1;c.font=font(z,o.w||800);c.textAlign=o.al||'center';c.textBaseline='middle';
  if(o.max){const m=c.measureText(s).width;if(m>o.max){z*=o.max/m;c.font=font(z,o.w||800)}}
  if(o.glow){c.shadowColor=o.glow;c.shadowBlur=o.gb||35}c.fillStyle=o.c||K.W;c.fillText(s,x,y);c.restore()}
// texto que "salta" al aparecer; t = segundos desde que aparece
function pop(s,x,y,z,t,o={}){if(t<0)return;const p=back(t/.4);c.save();c.translate(x,y);c.scale(p,p);c.rotate((o.rot||0)+(1-p)*.08);txt(s,0,0,z,{...o,a:cl(t/.15)});c.restore()}
// texto palabra por palabra
function kin(s,x,y,z,t,o={}){c.save();c.font=font(z,o.w||900);const ws=s.split(' '),sp=c.measureText(' ').width;let tot=ws.reduce((q,w)=>q+c.measureText(w.replace(/\*/g,'')).width,0)+sp*(ws.length-1);
  if(o.max&&tot>o.max){const r=o.max/tot;c.restore();return kin(s,x,y,z*r,t,{...o,max:0})}
  let cx=x-tot/2;ws.forEach((w,i)=>{const hi=w.includes('*');w=w.replace(/\*/g,'');const m=c.measureText(w).width,q=t-i*(o.st||.09);if(q>0){const e=eo(q/.35);txt(w,cx+m/2,y+(1-e)*60,z,{w:o.w||900,a:e,c:hi?(o.hi||K.Y):(o.c||K.W),glow:hi?rgba(o.hi||K.Y,.6):null})}cx+=m+sp});c.restore()}
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function card(x,y,w,h,o={}){c.save();c.shadowColor=o.glow||'rgba(0,0,0,.5)';c.shadowBlur=o.glow?45:40;c.shadowOffsetY=o.glow?0:16;rr(x,y,w,h,o.r??34);c.fillStyle=o.f||K.P;c.fill();c.restore();if(o.s){rr(x,y,w,h,o.r??34);c.lineWidth=o.lw||4;c.strokeStyle=o.s;c.stroke()}}
// grupo que salta alrededor de (x,y)
function gp(x,y,t,fn,o={}){if(t<0)return;const p=back(t/.45);c.save();c.globalAlpha*=cl(t/.15);c.translate(x,y+(o.fl?Math.sin(E.t*2+x)*o.fl:0));c.scale(p,p);if(o.rot)c.rotate(o.rot);fn();c.restore()}
function wave(x,y,w,h,col,o={}){const n=o.n||48,g=w/n;c.save();c.fillStyle=col;if(o.glow!==0){c.shadowColor=col;c.shadowBlur=18}
  for(let i=0;i<n;i++){const v=Math.sin(i/(n-1)*Math.PI);const a=(o.amp??(.12+E.env*.95));const q=.35+.65*Math.abs(Math.sin(i*.9+E.t*(o.sp||7)+(o.seed||0))*Math.cos(i*.37-E.t*3.1));const hh=Math.max(8,h*v*a*q);rr(x+i*g+g*.2,y-hh/2,g*.6,hh,g*.3);c.fill()}c.restore()}
function phone(h,fn){const w=h*.5;card(-w/2,-h/2,w,h,{r:h*.075,f:'#05070f',s:'#5b6b96',lw:7});c.save();rr(-w/2+14,-h/2+14,w-28,h-28,h*.06);c.clip();c.fillStyle='#101833';c.fillRect(-w/2,-h/2,w,h);fn(w-28,h-28);c.restore();rr(-w*.13,-h/2+28,w*.26,20,10);c.fillStyle='#05070f';c.fill()}
function mic(s,col=K.R){c.save();c.lineWidth=s*.07;c.strokeStyle=K.W;c.lineCap='round';c.fillStyle=col;c.shadowColor=col;c.shadowBlur=40;rr(-s*.17,-s*.5,s*.34,s*.58,s*.17);c.fill();c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<3;i++)c.fillRect(-s*.09,-s*.36+i*s*.11,s*.18,s*.03);c.beginPath();c.arc(0,-s*.08,s*.29,.1,Math.PI-.1);c.stroke();c.beginPath();c.moveTo(0,s*.21);c.lineTo(0,s*.42);c.moveTo(-s*.17,s*.42);c.lineTo(s*.17,s*.42);c.stroke();c.restore()}
function check(s,t,col=K.G){c.save();c.beginPath();c.arc(0,0,s,0,7);c.fillStyle=col;c.shadowColor=col;c.shadowBlur=30;c.fill();c.shadowBlur=0;c.strokeStyle='#fff';c.lineWidth=s*.22;c.lineCap=c.lineJoin='round';const p=cl(t/.35);c.setLineDash([s*2*p,s*9]);c.beginPath();c.moveTo(-s*.42,0);c.lineTo(-s*.1,s*.34);c.lineTo(s*.45,-s*.34);c.stroke();c.restore()}
function cross(s,t,col=K.R){c.save();c.strokeStyle=col;c.lineWidth=s*.26;c.lineCap='round';c.shadowColor=col;c.shadowBlur=30;const p=eo(t/.18),q=eo((t-.12)/.18);c.beginPath();c.moveTo(-s,-s);c.lineTo(mix(-s,s,p),mix(-s,s,p));if(q>0){c.moveTo(s,-s);c.lineTo(mix(s,-s,q),mix(-s,s,q))}c.stroke();c.restore()}
function ring(r,p,col,lw=30){c.save();c.lineWidth=lw;c.lineCap='round';c.strokeStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.strokeStyle=col;c.shadowColor=col;c.shadowBlur=30;c.beginPath();c.arc(0,0,r,-Math.PI/2,-Math.PI/2+Math.PI*2*cl(p));c.stroke();c.restore()}
function face(s,col,o={}){c.save();c.fillStyle=col;c.shadowColor=col;c.shadowBlur=o.g??35;c.beginPath();c.arc(0,0,s,0,7);c.fill();c.shadowBlur=0;const bl=(E.t%3.4)<.12?.12:1;c.fillStyle='#0a0f24';for(const q of [-1,1]){c.beginPath();c.ellipse(q*s*.33,-s*.16,s*.1,s*.15*bl,0,0,7);c.fill()}c.lineWidth=s*.09;c.lineCap='round';c.strokeStyle='#0a0f24';c.beginPath();
  if(o.talk){c.ellipse(0,s*.33,s*.24,s*(.05+.3*E.env),0,0,7);c.fill()}else if(o.sad){c.arc(0,s*.62,s*.3,Math.PI*1.2,Math.PI*1.8);c.stroke()}else if(o.flat){c.moveTo(-s*.25,s*.35);c.lineTo(s*.25,s*.35);c.stroke()}else{c.arc(0,s*.12,s*.38,.35,Math.PI-.35);c.stroke()}c.restore()}
function robot(s,col=K.C){c.save();c.strokeStyle=col;c.lineWidth=s*.06;c.beginPath();c.moveTo(0,-s*.7);c.lineTo(0,-s);c.stroke();c.fillStyle=K.Y;c.beginPath();c.arc(0,-s*1.05,s*.11,0,7);c.fill();c.fillStyle=col;c.shadowColor=col;c.shadowBlur=35;rr(-s,-s*.7,s*2,s*1.45,s*.35);c.fill();c.shadowBlur=0;c.fillStyle='#0a0f24';rr(-s*.78,-s*.48,s*1.56,s*1.0,s*.22);c.fill();c.fillStyle=col;const b=(E.t%2.9)<.12?.1:1;for(const q of [-1,1]){c.beginPath();c.ellipse(q*s*.36,-s*.1,s*.14,s*.16*b,0,0,7);c.fill()}for(let i=0;i<7;i++){const h=s*(.05+.3*E.env*Math.abs(Math.sin(i*2+E.t*13)));c.fillRect(-s*.33+i*s*.1,s*.28-h/2,s*.06,h)}c.restore()}
function arrow(x1,y1,x2,y2,t,col=K.Y){if(t<0)return;const p=eo(t/.4),x=mix(x1,x2,p),y=mix(y1,y2,p),a=Math.atan2(y2-y1,x2-x1);c.save();c.strokeStyle=col;c.lineWidth=12;c.lineCap=c.lineJoin='round';c.shadowColor=col;c.shadowBlur=20;c.beginPath();c.moveTo(x1,y1);c.lineTo(x,y);c.moveTo(x-30*Math.cos(a-.6),y-30*Math.sin(a-.6));c.lineTo(x,y);c.lineTo(x-30*Math.cos(a+.6),y-30*Math.sin(a+.6));c.stroke();c.restore()}
function burst(x,y,t,cols=[K.R,K.Y,K.C,K.G,K.V],n=46){if(t<0||t>1.8)return;c.save();for(let i=0;i<n;i++){const a=rnd(i)*6.28,v=350+rnd(i+50)*900,q=1-Math.exp(-t*2.4);c.globalAlpha=cl(1.8-t);c.fillStyle=cols[i%cols.length];c.save();c.translate(x+Math.cos(a)*v*q*.55,y+Math.sin(a)*v*q*.5+280*t*t);c.rotate(a+t*7);c.fillRect(-9,-5,18,10);c.restore()}c.restore()}
function wrap(s,x,y,z,mx,lh,o={},n=1e9){c.save();c.font=font(z,o.w||600);let l='',k=0,yy=y;const out=[];for(const w of s.split(' ')){if(c.measureText(l+w).width>mx){out.push(l);l=''}l+=w+' '}out.push(l);c.restore();for(const q of out){const v=q.slice(0,Math.max(0,n-k));if(v)txt(v,x,yy,z,{al:'left',w:600,...o});k+=q.length;yy+=lh}return out.length}
module.exports={W,H,cv,c,K,cl,mix,eo,eio,back,rnd,font,E,rgba,txt,pop,kin,rr,card,gp,wave,phone,mic,check,cross,ring,face,robot,arrow,burst,wrap};

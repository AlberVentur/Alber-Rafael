// Personaje blanco "Nico" hecho con piezas + utilería y fondos de caricatura
const L=require('../clone-mi-voz/lib.js');const {c,K,cl,mix,eo,eio,back,rnd,E,rgba,txt,rr,font}=L;const W=1920,H=1080,INK='#1d1440';
const ln=(w=8,col=INK)=>{c.lineWidth=w;c.strokeStyle=col;c.lineCap=c.lineJoin='round'};
const at=(x,y,s,fn,r=0)=>{c.save();c.translate(x,y);c.rotate(r);if(Array.isArray(s))c.scale(...s);else c.scale(s,s);fn();c.restore()};
const fs=(f,w=8)=>{c.fillStyle=f;c.fill();if(w){ln(w);c.stroke()}};
const el=(x,y,a,b,f,w=8,r=0)=>{c.beginPath();c.ellipse(x,y,a,b??a,r,0,7);fs(f,w)};
const poly=(p,f,w=8)=>{c.beginPath();p.forEach(q=>c.lineTo(q[0],q[1]));c.closePath();fs(f,w)};
const box=(x,y,w,h,r,f,k=8)=>{rr(x,y,w,h,r);fs(f,k)};
function limb(p,w,col,sh){const path=()=>{c.beginPath();c.moveTo(...p[0]);c.quadraticCurveTo(p[1][0]*1.0,p[1][1],(p[1][0]+p[2][0])/2,(p[1][1]+p[2][1])/2);c.lineTo(...p[2])};path();ln(w+14);c.stroke();path();ln(w,col);c.stroke();if(sh){c.save();c.translate(-w*.2,2);path();ln(w*.32,sh);c.stroke();c.restore()}}
const P={
 stand:()=>({aL:[-.25,.15],aR:[.25,.15],lL:[-.1,0],lR:[.12,0]}),
 walk:(p,a=.5)=>({aL:[Math.sin(p)*a,.35],aR:[-Math.sin(p)*a,.35],lL:[-Math.sin(p)*a,Math.max(0,-Math.cos(p))*.8],lR:[Math.sin(p)*a,Math.max(0,Math.cos(p))*.8],bob:Math.abs(Math.cos(p))*6}),
 run:(p)=>({lean:.24,aL:[Math.sin(p)*1.2,1.5],aR:[-Math.sin(p)*1.2,1.5],lL:[.25-Math.sin(p)*1.05,.35+Math.max(0,-Math.cos(p))*1.5],lR:[.25+Math.sin(p)*1.05,.35+Math.max(0,Math.cos(p))*1.5],air:18+Math.abs(Math.cos(p))*26}),
 up:()=>({aL:[-2.15,-.35],aR:[2.15,.35],lL:[-.25,0],lR:[.25,0]}),
 tira:()=>({aL:[1.25,.25],aR:[1.35,.1],lL:[.75,.25],lR:[1.0,.5],lean:-.42}),
 lift:()=>({aL:[-2.2,-.5],aR:[2.2,.5],lL:[-.45,.5],lR:[.6,.5]}),
 snap:()=>({aL:[-.35,-.3],aR:[1.5,1.05],lL:[-.15,0],lR:[.2,0]}),
 point:()=>({aL:[-.5,-.9],aR:[1.45,.1],lL:[-.15,0],lR:[.18,0]}),
 scared:()=>({aL:[-1.9,-.9],aR:[1.9,.9],lL:[-.2,.1],lR:[.2,.1]}),
 sad:()=>({aL:[-.05,.1],aR:[.05,.1],lL:[-.06,0],lR:[.06,0],lean:.05}),
 jump:()=>({aL:[-2.2,-.3],aR:[2.2,.3],lL:[-.5,1.2],lR:[.7,1.1],air:0}),
 fly:()=>({lean:1.25,aL:[-.4,-.1],aR:[1.9,.1],lL:[-.15,.2],lR:[.1,.15]}),
};
const lerpP=(a,b,p)=>{const o={};for(const k of['aL','aR','lL','lR'])o[k]=[mix(a[k][0],b[k][0],p),mix(a[k][1],b[k][1],p)];for(const k of['lean','air','bob'])o[k]=mix(a[k]||0,b[k]||0,p);return o};
// cara: f = feliz|normal|dormido|susto|enojo|triste|picaro|habla
function cara(f,o={}){const r=82,look=o.look??.18,X=look*r;const bl=(E.t+(o.sd||0))%3.1<.11;const ojo=(q)=>{const x=X+q*30,y=-6;
   if(f=='dormido'||f=='gusto'||(bl&&f!='susto')){c.beginPath();if(f=='gusto')c.arc(x,y+8,15,Math.PI*1.1,Math.PI*1.9);else c.arc(x,y-6,15,.25,Math.PI-.25);ln(8);c.stroke();return}
   if(f=='susto'){el(x,y,23,31,'#fff',7);c.beginPath();c.arc(x+3,y+2,6.5,0,7);c.fillStyle=INK;c.fill();return}
   const px=look*6;c.beginPath();c.ellipse(x+px,y,17,f=='triste'?22:26,0,0,7);const gg=c.createLinearGradient(0,y-26,0,y+26);gg.addColorStop(0,INK);gg.addColorStop(1,'#4a2f8f');c.fillStyle=gg;c.fill();c.beginPath();c.ellipse(x+px-5,y-10,6.5,8,0,0,7);c.fillStyle='#fff';c.fill();c.beginPath();c.arc(x+px+6,y+11,3.2,0,7);c.fill();
   if(f=='picaro'){c.fillStyle=o.piel||'#fff';c.fillRect(x-26,y-30,52,22);c.beginPath();c.moveTo(x-18,y-8);c.lineTo(x+20,y-8);ln(7);c.stroke()}};
  ojo(-1);ojo(1);ln(8);const ce=(a,b)=>{for(const q of[-1,1]){c.beginPath();c.moveTo(X+q*46,-48+a);c.lineTo(X+q*15,-48+b);c.stroke()}};
  if(f=='enojo')ce(-6,10);if(f=='triste')ce(4,-10);if(f=='susto')ce(-12,-18);if(f=='picaro'){c.beginPath();c.moveTo(X-46,-34);c.lineTo(X-14,-32);c.moveTo(X+14,-46);c.quadraticCurveTo(X+30,-58,X+48,-44);c.stroke()}if(f=='feliz'||f=='gusto'||f=='habla'||f=='normal'){for(const q of[-1,1]){c.beginPath();c.arc(X+q*30,-28,20,Math.PI*1.25,Math.PI*1.75);ln(6);c.stroke()}}
  const m=X+2,y=38;c.beginPath();ln(8);
  if(f=='feliz'){c.moveTo(m-28,y-10);c.quadraticCurveTo(m,y-4,m+28,y-10);c.quadraticCurveTo(m+20,y+26,m,y+26);c.quadraticCurveTo(m-20,y+26,m-28,y-10);fs('#7a1526',7);c.beginPath();c.ellipse(m,y+16,12,7,0,0,7);c.fillStyle='#ff6f7d';c.fill()}
  else if(f=='habla'){c.ellipse(m,y+2,17,4+22*E.env,0,0,7);fs('#7a1526',7)}
  else if(f=='susto'){c.ellipse(m,y+8,20,26,0,0,7);fs('#7a1526',7);c.beginPath();c.ellipse(m,y+22,11,8,0,0,7);c.fillStyle='#ff6f7d';c.fill()}
  else if(f=='dormido'){c.ellipse(m+4,y+2,9,10+4*Math.sin(E.t*2.5),0,0,7);fs('#7a1526',6)}
  else if(f=='enojo'){rr(m-24,y-8,48,24,8);fs('#fff',7);c.beginPath();c.moveTo(m-24,y+4);c.lineTo(m+24,y+4);c.moveTo(m,y-8);c.lineTo(m,y+16);ln(4);c.stroke()}
  else if(f=='triste'){c.arc(m,y+22,20,Math.PI*1.2,Math.PI*1.8);c.stroke()}
  else if(f=='picaro'){c.moveTo(m-20,y+2);c.quadraticCurveTo(m+8,y+16,m+32,y-10);c.stroke()}
  else{c.arc(m,y-14,22,.45,Math.PI-.45);c.stroke()}}
const osc=(h,q)=>{const n=parseInt(h.slice(1),16);return `rgb(${(n>>16)*q|0},${(n>>8&255)*q|0},${(n&255)*q|0})`};
const pantufla=(x,y,s,rr=0)=>at(x,y,s,()=>{for(const q of[-4,10]){c.beginPath();c.ellipse(q,-44,8,24,-.35,0,7);fs('#ff8fb8',6)}c.beginPath();c.moveTo(-32,0);c.quadraticCurveTo(-36,-24,-10,-34);c.quadraticCurveTo(38,-40,46,-4);c.lineTo(46,0);c.closePath();fs('#ff8fb8',7);c.beginPath();c.arc(20,-18,3.5,0,7);c.arc(34,-16,3.5,0,7);c.fillStyle=INK;c.fill();el(42,-9,5,4,'#fff',3)},rr);
// (x,y) = suelo. o: s,flip,pose,f,ropa,pant,piel,pelo,show{},expl(0-1),viejo,mano(fn),rot
function nico(x,y,o={}){const p=o.pose||P.stand(),s=o.s||1,R=o.ropa||'#ff6a2b',PT=o.pant||'#27305e',PI=o.piel||'#ffffff',sh=o.show||{},v=k=>sh.all===undefined&&!o.show?1:back(cl(sh[k]??0)),ex=o.expl||0;
  const T=46,A=47,pt=(a,b,l,m)=>{const k=[Math.sin(a)*l,Math.cos(a)*l];return[k,[k[0]+Math.sin(b)*m,k[1]+Math.cos(b)*m]]};
  const pl=['lL','lR'].map(k=>pt(p[k][0],p[k][0]-p[k][1],T,T));const hip=-Math.max(pl[0][1][1],pl[1][1][1])-24-(p.air||0)-(p.bob||0);
  c.save();c.translate(x,y);c.scale(o.flip?-s:s,s);if(o.rot)c.rotate(o.rot);
  if(o.sombra!==0&&!o.rot){c.save();c.globalAlpha*=.28;c.beginPath();c.ellipse(0,4,78-(p.air||0)*.4,13,0,0,7);c.fillStyle='#000';c.fill();c.restore()}
  c.translate(0,hip);
  const leg=(i,dx)=>{const q=v('piernas');if(q<=0)return;c.save();c.translate(dx+ex*dx*4,ex*130);c.scale(q,q);const [k,f]=pl[i];limb([[0,-6],k,f],34,i?PT:osc(PT,.75),i?null:null);
    const w=v('tenis');if(w>0){c.save();c.translate(f[0],f[1]+4+ex*70);c.rotate(-(p[i?'lR':'lL'][0]-p[i?'lR':'lL'][1])*.55);c.scale(w,w);if(o.pies=='descalzo'){c.beginPath();c.moveTo(-15,-18);c.lineTo(10,-18);c.quadraticCurveTo(34,-6,36,8);c.quadraticCurveTo(34,16,20,16);c.lineTo(-16,16);c.quadraticCurveTo(-24,0,-15,-18);fs(PI,7);for(let q=0;q<3;q++)el(38-q*2,12-q*9-Math.sin(E.t*7+q)*2,7-q,6-q*.7,PI,5)}else if(o.pies=='pantufla'){pantufla(6,16,1)}else{c.beginPath();c.moveTo(-22,-16);c.lineTo(14,-16);c.quadraticCurveTo(44,-8,46,14);c.lineTo(-24,14);c.closePath();fs(o.zap||'#ffffff',7);c.fillStyle=R;c.fillRect(-19,-3,30,8);c.beginPath();c.moveTo(-26,16);c.lineTo(48,16);ln(9);c.stroke()}c.restore()}c.restore()};
  const tor=()=>{c.rotate(p.lean||0)};
  const arm=(k,dx)=>{const q=v('sueter');if(q<=0)return;const [a,b]=pt(p[k][0],p[k][0]+p[k][1],A,A);c.save();c.translate(dx+ex*dx*4.2,-82);c.scale(q,q);limb([[0,0],a,b],30,k=='aR'?R:osc(R,.78));c.translate(b[0]*1.18,b[1]*1.18);el(0,0,19,19,PI,7);if(k=='aR'&&o.mano){c.rotate(0);o.mano()}if(k=='aL'&&o.manoL)o.manoL();c.restore()};
  c.save();tor();arm('aL',-30);c.restore();leg(0,-19);leg(1,19);
  c.save();tor();const q=v('sueter');if(q>0){c.save();c.scale(q,q);
    if(o.capa)o.capa();
    c.beginPath();c.moveTo(-42,-100);c.quadraticCurveTo(-58,-40,-52,8);c.quadraticCurveTo(0,22,52,8);c.quadraticCurveTo(58,-40,42,-100);c.closePath();fs(R,8);c.save();c.clip();c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(-66,-30,42,100,.1,0,7);c.fill();c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.ellipse(44,-66,14,34,.2,0,7);c.fill();c.restore();
    c.beginPath();c.moveTo(-26,-6);c.lineTo(-18,-34);c.lineTo(32,-34);c.lineTo(40,-6);ln(5);c.stroke();c.beginPath();c.moveTo(0,-92);c.lineTo(-3,-62);c.moveTo(20,-92);c.lineTo(23,-62);ln(5,'#fff');c.stroke();
    c.beginPath();c.ellipse(4,-100,50,17,0,0,7);fs(osc(R,.82),7);c.restore()}
  arm('aR',32);
  const h=v('cabeza');if(h>0){c.save();c.translate(4,-172-ex*110);c.rotate((o.cab||0)+Math.sin(E.t*2+(o.sd||0))*.02);c.scale(h,h*(1+(o.estira||0)));
    if(o.pelo=='largo'){c.beginPath();c.ellipse(-8,22,98,98,0,0,7);fs(o.cpelo||'#5a3220',8)}
    el(0,0,82,82,PI,9);c.save();c.beginPath();c.arc(0,0,78,0,7);c.clip();c.fillStyle='rgba(60,80,170,.17)';c.beginPath();c.arc(0,0,130,0,7);c.arc(24,-22,88,0,7,true);c.fill();c.restore();
    if(o.pelo){const g=o.cpelo||'#5a3220';c.beginPath();if(o.pelo=='corto'||o.pelo=='largo'){c.arc(0,0,86,Math.PI*1.03,Math.PI*1.97);c.quadraticCurveTo(40,-54,14,-40);c.quadraticCurveTo(-20,-58,-84,-8)}else{for(let i=0;i<7;i++){const a=Math.PI*(1.05+i*.15);c.moveTo(Math.cos(a)*78+30,Math.sin(a)*78);c.arc(Math.cos(a)*78,Math.sin(a)*78,30,0,7)}}fs(g,7)}
    if(v('ojos')>0){c.save();const z=v('ojos')*(o.ojo||1);c.translate((o.look??.18)*82*(1-(o.ojo||1)),0);c.scale(z,z);cara(o.f||'normal',{look:o.look,sd:o.sd,piel:PI});c.restore()}
    if(o.viejo){c.save();c.globalAlpha*=cl(o.viejo*2);const b=o.viejo;c.beginPath();c.moveTo(-62,34);c.quadraticCurveTo(10,20,78,34);c.quadraticCurveTo(66,80+b*70,14,70+b*130);c.quadraticCurveTo(-50,80+b*70,-62,34);fs('#dfe3ee',7);c.beginPath();c.arc(17,44,13,0,Math.PI);ln(6);c.stroke();c.restore()}
    if(o.gorro)o.gorro();c.restore()}
  c.restore();c.restore()}
// ---------- utilería
const zzz=(x,y,t)=>{for(let i=0;i<4;i++){const q=(t*.5+i*.25)%1;c.save();c.globalAlpha=Math.sin(q*Math.PI);at(x+q*190,y-q*170,1,()=>comic('Z',0,0,50+q*70,K.Y),.2);c.restore()}};
function comic(s,x,y,z,col='#ffd23f',o={}){c.save();c.translate(x,y);c.rotate(o.rot||0);c.font=font(z,900);c.textAlign='center';c.textBaseline='middle';if(o.max){const m=c.measureText(s).width;if(m>o.max)c.scale(o.max/m,o.max/m)}c.lineJoin='round';c.lineWidth=z*.24;c.strokeStyle=o.b||INK;c.strokeText(s,0,z*.05);c.fillStyle=col;c.fillText(s,0,0);c.restore()}
const cpop=(s,x,y,z,t,col,o={})=>{if(t<0)return;const p=back(t/.35);at(x,y,p,()=>comic(s,0,0,z,col,{...o,rot:0}),(o.rot||0)+(1-p)*.1)};
function reloj(x,y,r,h,o={}){at(x,y,1,()=>{if(o.cab){el(-r*.55,-r*.95,r*.36,r*.3,'#ffd23f',8,-.5);el(r*.55,-r*.95,r*.36,r*.3,'#ffd23f',8,.5);poly([[-r*.6,r*.7],[-r*.85,r*1.15],[-r*.4,r*.9]],INK,6);poly([[r*.6,r*.7],[r*.85,r*1.15],[r*.4,r*.9]],INK,6)}el(0,0,r,r,o.col||'#e63b4a',9);el(0,0,r*.8,r*.8,'#fffdf2',6);for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6);c.fillStyle=INK;c.fillRect(-r*.02,-r*.72,r*.05,r*(i%3?.08:.15));c.restore()}for(const[a,l,w]of[[h/12,.42,.08],[h,.6,.055]]){c.save();c.rotate(a);c.beginPath();c.moveTo(0,r*.08);c.lineTo(0,-r*l);ln(r*w);c.stroke();c.restore()}el(0,0,r*.07,r*.07,'#e63b4a',0)},o.rot||0)}
const pizza=(x,y,s,r=0,m=0)=>at(x,y,s,()=>{poly([[0,60],[-46,-38],[46,-38]],'#ffce4a',7);c.beginPath();c.moveTo(-52,-34);c.quadraticCurveTo(0,-66,52,-34);ln(22);c.stroke();ln(12,'#d98a3c');c.stroke();el(-12,-10,11,11,'#d8352f',4);el(16,-6,10,10,'#d8352f',4);el(0,22,9,9,'#d8352f',4);if(m){c.globalCompositeOperation='source-over'}},r);
const nube=(x,y,s,f='#fff')=>at(x,y,s,()=>{c.beginPath();for(const[a,b,r]of[[-80,10,46],[-30,-22,58],[36,-14,52],[86,14,40]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.rect(-90,10,180,44);c.fillStyle=f;c.fill()});
const arbol=(x,y,s,f='#38b75c')=>at(x,y,s,()=>{poly([[-16,0],[-11,-120],[11,-120],[16,0]],'#8a5530',7);c.beginPath();for(const[a,b,r]of[[-46,-140,52],[0,-196,64],[50,-144,54],[0,-130,54]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}ln(16);c.stroke();c.fillStyle=f;c.fill();c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(16,-214,30,18,-.3,0,7);c.fill()});
const carro=(x,y,s,col,fl=0,w=0)=>at(x,y,[fl?-s:s,s],()=>{c.save();c.globalAlpha*=.3;el(0,4,190,16,'#000',0);c.restore();c.beginPath();c.moveTo(-185,-30);c.lineTo(-180,-92);c.lineTo(-112,-102);c.lineTo(-66,-168);c.lineTo(62,-168);c.lineTo(116,-100);c.lineTo(182,-82);c.lineTo(188,-30);c.closePath();fs(col,9);poly([[-90,-104],[-54,-152],[-6,-152],[-6,-104]],'#bfe9ff',6);poly([[10,-104],[10,-152],[52,-152],[88,-104]],'#bfe9ff',6);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-180,-52,364,20);el(174,-66,12,14,'#fff27a',5);for(const q of[-108,110])at(q,-28,1,()=>{el(0,0,36,36,'#2b2b3f',8);el(0,0,16,16,'#d5dbea',5);c.rotate(w);c.fillStyle=INK;c.fillRect(-2,-15,4,30)})});
const perro=(x,y,s,o={})=>at(x,y,[o.flip?-s:s,s],()=>{const w=o.quieto?0:Math.sin(E.t*16)*.5,b='#c98645',jy=o.salta?Math.abs(Math.sin(E.t*7))*34:0;c.translate(0,-jy);c.save();c.translate(-72,-74);c.rotate(-.7+w);box(-11,-52,22,58,11,b,7);c.restore();for(const q of[-52,-28,34,56])box(q-10,-40,20,42,8,q%8?b:osc(b,.8),7);box(-78,-98,152,68,34,b,8);at(78,-112,1,()=>{el(0,0,46,44,b,8);el(34,14,28,20,'#f0cfa4',7);el(56,6,9,8,INK,0);el(8,-10,o.quieto?7:7,9,INK,0);el(11,-13,2.5,3,'#fff',0);el(-26,2,16,32,osc(b,.65),7,.3);if(!o.quieto){c.beginPath();c.ellipse(36,36,8,13,0,0,7);fs('#ff7384',5)}});box(40,-100,14,46,6,'#e63b4a',5)});
const rayos=(x,y,a,b,n=14,v=.25)=>{c.save();c.translate(x,y);c.rotate(E.t*v);for(let i=0;i<n;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,2000,i*2*Math.PI/n,(i+.5)*2*Math.PI/n);c.fillStyle=a;c.fill()}c.restore()};
const cieloG=(a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-700,-500,W+1400,H+1000)};
const lineasV=(n,al=.8)=>{for(let i=0;i<n;i++){const y=rnd(i)*H,v=2600+rnd(i+3)*2200,x=W+300-((E.t*v+rnd(i+9)*3000)%(W+1100));c.fillStyle=`rgba(255,255,255,${al*(.4+.6*rnd(i+1))})`;rr(x,y,260+rnd(i)*340,5+rnd(i+2)*7,5);c.fill()}};
// capas: 0 cielo, 1 edificios lejos, 2 cerca, 3 calle
function ciudad(d,o={}){const cp=o.capas??4,al=o.al||[1,1,1,1];const lay=(i,fn)=>{if(al[i]>0){c.save();c.globalAlpha*=al[i];fn();c.restore()}};
  lay(0,()=>{cieloG(o.noche?'#1a2150':'#2fa4ff',o.noche?'#4a4f8a':'#c9f0ff');if(!o.noche){el(1560,190,86,86,'#ffe14d',0);c.save();c.globalAlpha*=.25;el(1560,190,130,130,'#ffe14d',0);c.restore()}for(let i=0;i<6;i++)nube(((i*430-d*.06)%2500+2500)%2500-250,120+rnd(i)*190,.8+rnd(i+4)*.6,o.noche?'#5a62a0':'#fff')});
  lay(1,()=>{for(let i=0;i<13;i++){const x=((i*200-d*.2)%2600+2600)%2600-350,h=260+rnd(i+2)*260;c.fillStyle=o.noche?'#2b3266':['#7cc4ef','#8fb8f2','#6fb3e6'][i%3];c.fillRect(x,800-h,180,h);c.fillStyle='rgba(255,255,255,.35)';for(let a=0;a<4;a++)for(let b=0;b<h/60-1;b++)c.fillRect(x+20+a*38,820-h+b*56,20,28)}});
  lay(2,()=>{for(let i=0;i<9;i++){const x=((i*330-d*.6)%2970+2970)%2970-450,h=300+rnd(i+21)*170,k=['#ff9d5c','#ffd166','#ef6f8a','#7ed6a5','#b592ff'][i%5];box(x,820-h,270,h+20,4,o.noche?osc(k,.5):k,8);for(let a=0;a<3;a++)for(let b=0;b<2;b++)box(x+32+a*76,850-h+b*90,48,58,4,o.noche&&rnd(i*7+a+b*3)>.5?'#ffe58a':'#d8f3ff',6);poly([[x-6,730],[x+276,730],[x+258,694],[x+12,694]],i%2?'#fff':'#e63b4a',7);box(x+100,746,70,90,4,'#7a4a2c',7);if(i%2)arbol(x+300,832,.9)}});
  lay(3,()=>{c.fillStyle='#d9d3c8';c.fillRect(-700,820,3400,60);c.fillStyle=INK;c.fillRect(-700,818,3400,7);c.fillStyle='#5b6078';c.fillRect(-700,880,3400,900);c.fillStyle=INK;c.fillRect(-700,877,3400,7);c.fillStyle='#ffe066';for(let i=0;i<14;i++){const x=((i*230-d)%3220+3220)%3220-500;rr(x,975,130,16,6);c.fill()}})}
function cuarto(o={}){cieloG('#4d63c9','#6f86ea');c.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<16;i++)c.fillRect(-300+i*170,-300,85,1100);c.fillStyle='#b9764a';c.fillRect(-700,790,3400,900);c.fillStyle=INK;c.fillRect(-700,786,3400,9);c.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<4;i++)c.fillRect(-700,850+i*70,3400,6);
  box(1240,130,390,360,14,'#fff',9);box(1262,152,346,316,6,o.noche?'#1d2658':'#8fdcff',7);if(!o.noche){el(1520,235,44,44,'#ffe14d',0);nube(1360,330,.7)}c.fillStyle=INK;c.fillRect(1431,152,8,316);c.fillRect(1262,306,346,8);box(170,190,230,290,8,'#ffd23f',8);txt('★',285,335,150,{c:'#e63b4a'})}
function cama(x,y,s,o={}){at(x,y,s,()=>{box(-390,-260,46,270,14,'#8a4f2b',9);box(350,-150,40,160,12,'#8a4f2b',9);box(-360,-100,720,86,14,'#a9653a',9);box(-350,-160,710,76,30,'#fff',9);box(-335,-206,190,74,34,'#ffe58a',8);if(o.quien)o.quien();c.beginPath();c.moveTo(-120,-84);c.quadraticCurveTo(-120,-232,30,-222+Math.sin(E.t*2)*6);c.quadraticCurveTo(300,-222,356,-160);c.lineTo(356,-50);c.quadraticCurveTo(120,-30,-120,-50);c.closePath();fs('#3ec9c0',9);c.fillStyle='rgba(255,255,255,.35)';for(const[a,b]of[[0,-150],[120,-110],[220,-165],[60,-85],[290,-95]]){c.beginPath();c.arc(a,b,15,0,7);c.fill()}})}
function parque(o={}){cieloG('#38b0ff','#d3f6ff');nube(300,190,1.2);nube(1400,150,1);c.fillStyle='#7ed172';c.beginPath();c.ellipse(500,900,1100,300,0,0,7);c.fill();c.fillStyle='#69c763';c.beginPath();c.ellipse(1600,930,1000,280,0,0,7);c.fill();for(const[x,s]of[[180,1.5],[620,1.1],[1380,1.2],[1760,1.7]])arbol(x,800,s);c.fillStyle='#4fb554';c.fillRect(-700,790,3400,1000);c.fillStyle=INK;c.fillRect(-700,787,3400,7);for(let i=0;i<34;i++){const x=rnd(i)*2000,y=830+rnd(i+8)*200;c.beginPath();c.moveTo(x,y);c.lineTo(x+6,y-20);c.lineTo(x+13,y);c.fillStyle='#398f45';c.fill()}}
function mar(){cieloG('#17b2e8','#0a3f96');c.save();c.globalAlpha=.18;for(let i=0;i<6;i++){poly([[200+i*300+Math.sin(E.t+i)*30,-100],[320+i*300,-100],[120+i*340,1200],[-120+i*340,1200]],'#fff',0)}c.restore();c.fillStyle='#f0cf86';c.beginPath();c.moveTo(-700,1500);c.lineTo(-700,850);for(let x=-700;x<=2700;x+=60)c.lineTo(x,860+Math.sin(x*.006)*30);c.lineTo(2700,1500);c.fill();for(let i=0;i<9;i++){const x=80+i*225,k=['#ff5f8f','#ff9b3d','#b36bff'][i%3];for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(x,890);c.quadraticCurveTo(x+j*14,820,x+j*34+Math.sin(E.t*2+i+j)*8,750-rnd(i+j+9)*60);ln(26);c.stroke();ln(14,k);c.stroke()}}for(let i=0;i<26;i++){const y=1000-((E.t*90*(0.5+rnd(i))+rnd(i+4)*1100)%1150),x=rnd(i+30)*W+Math.sin(E.t*2+i)*14;c.beginPath();c.arc(x,y,6+rnd(i+2)*18,0,7);c.fillStyle='rgba(255,255,255,.22)';c.fill();ln(3,'rgba(255,255,255,.8)');c.stroke()}}
const pez=(x,y,s,k)=>at(x,y,s,()=>{poly([[-40,0],[-80,-32],[-80,32]],k,7);el(0,0,52,34,k,7);el(24,-8,9,10,'#fff',4);el(27,-8,4,5,INK,0)});
// congelar: quita color a lo ya dibujado y pone tinte frío
function congela(a=1){c.save();c.globalCompositeOperation='saturation';c.globalAlpha=a*.9;c.fillStyle='#808080';c.fillRect(-700,-500,3400,2200);c.globalCompositeOperation='source-over';c.globalAlpha=a*.3;c.fillStyle='#4b8dff';c.fillRect(-700,-500,3400,2200);c.restore()}
const onda=(x,y,t,k='#fff')=>{if(t<0||t>.9)return;c.save();c.globalAlpha*=1-t/.9;c.beginPath();c.arc(x,y,eo(t/.9)*1500,0,7);ln(50*(1-t),k);c.stroke();c.restore()};
const flash=(t,k='255,255,255')=>{if(t>=0&&t<.3){c.fillStyle=`rgba(${k},${1-t/.3})`;c.fillRect(-700,-500,3400,2200)}};
// taza 2D; o:{asa,corte,kg}
const taza=(x,y,s,o={})=>at(x,y,s,()=>{if(o.sombra!==0){c.beginPath();c.ellipse(6,2,62,10,0,0,7);c.fillStyle='rgba(40,10,40,.35)';c.fill()}c.beginPath();c.ellipse(56,-52,28,30,0,0,7);ln(26);c.stroke();ln(13,'#ffc93c');c.stroke();c.beginPath();c.moveTo(-54,-100);c.lineTo(-48,-10);c.quadraticCurveTo(0,8,48,-10);c.lineTo(54,-100);c.closePath();fs('#ffc93c',8);c.save();c.clip();c.fillStyle='rgba(120,40,60,.22)';c.fillRect(-60,-110,32,120);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(26,-100,10,100);c.restore();el(0,-100,54,14,'#fff3c4',7);el(0,-98,43,9,'#6b3a1e',0);el(-14,-48,6,9,INK,0);el(16,-48,6,9,INK,0);c.beginPath();if(o.risa)c.arc(1,-36,11,.1,Math.PI-.1);else{c.moveTo(-8,-26);c.lineTo(10,-26)}ln(5);c.stroke();if(o.humo!==0)for(const q of[-16,14]){c.beginPath();for(let i=0;i<=10;i++)c.lineTo(q+Math.sin(E.t*3+i*.7+q)*7,-116-i*7);ln(6,'rgba(255,255,255,.6)');c.stroke()}},o.rot||0);
const pluma=(x,y,s,r)=>at(x,y,s,()=>{c.beginPath();c.moveTo(-70,0);c.quadraticCurveTo(-20,-44,74,-8);c.quadraticCurveTo(0,40,-70,0);fs('#fff',7);c.beginPath();c.moveTo(-96,6);c.quadraticCurveTo(0,-10,64,-8);ln(5);c.stroke()},r);
const gota=(x,y,s)=>at(x,y,s,()=>{c.beginPath();c.moveTo(0,-20);c.quadraticCurveTo(16,4,0,12);c.quadraticCurveTo(-16,4,0,-20);fs('#6fd3ff',5)});
const hoyo=(x,y,s)=>at(x,y,s,()=>{c.beginPath();for(let i=0;i<18;i++){const a=i/18*6.283,r=i%2?1:.8+rnd(i)*.12;c.lineTo(Math.cos(a)*150*r,Math.sin(a)*42*r)}c.closePath();fs('#2a1420',8);c.save();c.clip();el(0,14,120,26,'#120812',0);c.restore();for(let i=0;i<9;i++){const a=i*.7+.2;c.beginPath();c.moveTo(Math.cos(a)*145,Math.sin(a)*40);c.lineTo(Math.cos(a+.08)*(200+rnd(i)*50),Math.sin(a+.08)*(58+rnd(i)*16));ln(6);c.stroke()}});
const polvo=(x,y,t,s=1)=>{if(t<0||t>1.1)return;c.save();c.globalAlpha*=t>.75?cl((1.1-t)/.35):1;for(const w of[8,0])for(let i=0;i<14;i++){const a=i*.46,q=eo(t/1);el(x+Math.cos(a)*(60+260*q)*s,y-Math.abs(Math.sin(a))*(20+130*q)*s*rnd(i+3),(26+44*q)*(1-t*.5)*s*(.6+rnd(i)*.6)+w,undefined,w?INK:'#ffe9cf',0)}c.restore()};
const caraSola=f=>{if(f=='gusto2'){cara('gusto',{look:0})}else cara(f,{look:0,sd:1})};
module.exports={...L,caraSola,taza,pluma,gota,hoyo,polvo,pantufla,INK,ln,at,fs,el,poly,box,limb,P,lerpP,nico,zzz,comic,cpop,reloj,pizza,nube,arbol,carro,perro,rayos,cieloG,lineasV,ciudad,cuarto,cama,parque,mar,pez,congela,onda,flash,osc};

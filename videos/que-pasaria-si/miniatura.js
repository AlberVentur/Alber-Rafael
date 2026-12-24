// FOTOS=carpeta CANVAS=... node miniatura.js salida.jpg
const T=require('./toon.js'),S=require('./escenas.js');const {c,P,at,box,comic,taza,perro,hoyo,gota,polvo,ln,E,cv}=T;
(async()=>{await S.carga();const {I,corte,luz,N}=S._;E.t=1.3;
const panel=(x0,x1,sk,fn)=>{c.save();c.beginPath();c.moveTo(x0+(x0>0?sk:0),0);c.lineTo(x1+(x1<1920?sk:0),0);c.lineTo(x1-(x1<1920?sk:0),1080);c.lineTo(x0-(x0>0?sk:0),1080);c.closePath();c.clip();fn();c.restore()};
panel(0,650,40,()=>{c.save();c.translate(-650,-330);c.scale(1.4,1.4);c.drawImage(I.ancha,0,0,1920,1080);taza(560,676,1.15);N(790,935,1.35,{flip:1,pose:P.tira(),f:'enojo',cab:-.1});luz(.8);c.restore();gota(330,400,2.6);gota(280,470,2)});
panel(650,1270,40,()=>{c.drawImage(I.mesa_b,0,0,1920,1080);at(-10,60,.95,()=>corte(9));luz(.5);comic('40 KG',950,940,165,'#ffd23f',{rot:-.04})});
panel(1270,1920,40,()=>{c.save();c.translate(1060,-80);c.scale(1.08,1.08);c.drawImage(I.puerta,0,0,1920,1080);c.restore();perro(1640,640,2.5,{flip:1,quieto:0});N(1500,1200,1.75,{f:'susto',pose:P.scared()});comic('1000 KG',1600,975,128,'#ff5a4a',{rot:.05})});
for(const x of[650,1270]){c.beginPath();c.moveTo(x+40,0);c.lineTo(x-40,1080);ln(34);c.stroke();ln(16,'#fff');c.stroke()}
const g=c.createLinearGradient(0,0,0,330);g.addColorStop(0,'rgba(29,20,64,.95)');g.addColorStop(.6,'rgba(29,20,64,.75)');g.addColorStop(1,'rgba(29,20,64,0)');c.fillStyle=g;c.fillRect(0,0,1920,330);
comic('ASÍ SE HACEN CON CLAUDE',960,130,170,'#fff',{max:1800});
c.drawImage(cv,0,0,1920,1080);const {createCanvas}=require(process.env.CANVAS||'@napi-rs/canvas');const o=createCanvas(1280,720);o.getContext('2d').drawImage(cv,0,0,1280,720);require('fs').writeFileSync(process.argv[2],o.toBuffer('image/jpeg',92))})();

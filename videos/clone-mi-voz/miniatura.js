const {W,H,cv,c,K,E,rgba,txt,card,face,rnd,rr}=require('./lib.js');E.t=1.3;E.env=.75;
// fondo partido
c.fillStyle='#062a4a';c.fillRect(0,0,W,H);c.fillStyle='#6d0f12';c.beginPath();c.moveTo(1040,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(880,H);c.fill();
for(const [x,k] of [[400,K.C],[1530,K.R]]){const g=c.createRadialGradient(x,640,0,x,640,820);g.addColorStop(0,rgba(k,.6));g.addColorStop(1,rgba(k,0));c.fillStyle=g;c.save();c.beginPath();if(x<900){c.moveTo(0,0);c.lineTo(1040,0);c.lineTo(880,H);c.lineTo(0,H)}else{c.moveTo(1040,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(880,H)}c.clip();c.fillRect(0,0,W,H);c.restore()}
c.strokeStyle='#fff';c.lineWidth=14;c.beginPath();c.moveTo(1040,0);c.lineTo(880,H);c.stroke();
const onda=(x0,x1,k)=>{for(let x=x0;x<x1;x+=42){const h=60+rnd(x)*330;c.fillStyle=rgba(k,.75);rr(x,700-h/2,24,h,12);c.fill()}};onda(30,860,K.C);onda(985,1900,K.R);
const cara=(x,k,o)=>{c.save();c.translate(x,700);c.beginPath();c.arc(0,0,262,0,7);c.fillStyle='#fff';c.fill();face(245,k,{...o,g:0});c.restore()};cara(440,K.C,{});cara(1480,K.R,{talk:1});
const T=(s,x,y,z,col,rot=0,ln=34)=>{c.save();c.translate(x,y);c.rotate(rot);c.font=`900 ${z}px "Inter Display"`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=ln;c.strokeStyle='#05070f';c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=30;c.shadowOffsetY=12;c.strokeText(s,0,0);c.shadowColor='transparent';c.fillStyle=col;c.fillText(s,0,0);c.restore()};
T('CLONÉ MI VOZ',960,205,248,K.Y,-.02,44);
T('YO',440,1000,130,'#fff');T('IA',1480,1000,130,'#fff');
c.save();c.translate(960,690);c.rotate(-.07);card(-255,-100,510,200,{f:K.G,s:'#05070f',lw:14,r:40});txt('GRATIS',0,6,116,{c:'#05070f',w:900});c.restore();
const {createCanvas}=require(process.env.CANVAS||'@napi-rs/canvas');const o=createCanvas(1280,720);o.getContext('2d').drawImage(cv,0,0,1280,720);require('fs').writeFileSync(process.argv[2],o.toBuffer('image/jpeg',93));

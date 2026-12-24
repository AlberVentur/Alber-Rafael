const T=require('./toon.js');const {nico,P,ciudad,at,E,cv,c,comic}=T;E.t=1.2;E.env=.6;
ciudad(300);const F=['normal','feliz','picaro','susto','enojo','triste','dormido','habla'];const Q=[P.stand(),P.up(),P.snap(),P.scared(),P.point(),P.sad(),P.walk(1),P.run(1.4)];
F.forEach((f,i)=>nico(150+i*235,1020-(i%2)*430,{s:1.15,pose:Q[i],f,pies:['','pantufla','descalzo','descalzo'][i%4],...(i==5?{viejo:.7}:{}),...(i==4?{pelo:'corto',piel:'#e0a878',ropa:'#3a9bff'}:{}),...(i==6?{pelo:'rizo',piel:'#8a5a3a',ropa:'#b36bff'}:{})}));
T.taza(480,1040,1.3);T.pluma(1500,120,1);T.hoyo(1650,1040,.8);T.perro(700,600,1);T.pizza(1000,150,1);T.reloj(1300,180,80,2,{cab:1});comic('1000 LB',500,150,100);
require('fs').writeFileSync(process.argv[2],cv.toBuffer('image/jpeg',88));

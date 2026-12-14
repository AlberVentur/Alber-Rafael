var __srv=1;function __sr(){__srv=(__srv*16807)%2147483647;return __srv/2147483647}function __noRaf(){return 0}function __noCaf(){}
(()=>{var d0="170";var Qf=0,lh=1,jf=2;var vd=1,f0=2,vi=3,Wi=0,ln=1,Te=2,ai=0,Vi=1,Tn=2,ch=3,hh=4,tu=5,hs=100,eu=101,nu=102,iu=103,su=104,ou=200,ru=201,au=202,lu=203,kl=204,Gl=205,cu=206,hu=207,du=208,fu=209,uu=210,pu=211,mu=212,gu=213,Eu=214,Vl=0,Wl=1,Xl=2,oo=3,ql=4,Yl=5,Zl=6,Jl=7,Td=0,yu=1,Au=2,li=0,vu=1,Tu=2,Mu=3,Su=4,_u=5,bu=6,wu=7;var Md=300,ro=301,ao=302,$l=303,Kl=304,Ra=306,Ye=1e3,fs=1001,Ql=1002,Bn=1003,Ru=1004;var mr=1005;var oi=1006,ol=1007;var us=1008;var bi=1009,Sd=1010,_d=1011,Yo=1012,u0=1013,wi=1014,ri=1015,wn=1016,p0=1017,m0=1018,lo=1020,bd=35902,wd=1021,Rd=1022,Qn=1023,Cd=1024,Fd=1025,no=1026,co=1027,g0=1028,E0=1029,Pd=1030,y0=1031;var A0=1033,qr=33776,Yr=33777,Zr=33778,Jr=33779,jl=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,oc=37496,rc=37808,ac=37809,lc=37810,cc=37811,hc=37812,dc=37813,fc=37814,uc=37815,pc=37816,mc=37817,gc=37818,Ec=37819,yc=37820,Ac=37821,$r=36492,vc=36494,Tc=36495,Id=36283,Mc=36284,Sc=36285,_c=36286;var Kr=2300,bc=2301,rl=2302,dh=2400,fh=2401,uh=2402;var Cu=3200,yo=3201;var Dd=0,Fu=1,ki="",Ne="srgb",$i="srgb-linear",Ca="linear",Fe="srgb";var Hs=7680;var ph=519,Pu=512,Iu=513,Du=514,Ld=515,Lu=516,xu=517,Hu=518,Bu=519,wc=35044;var mh="300 es",Mi=2e3,Qr=2001,Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var al=Math.PI/180,jr=180/Math.PI;function Si(){let n=__sr()*4294967295|0,t=__sr()*4294967295|0,e=__sr()*4294967295|0,i=__sr()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function En(n,t,e){return Math.max(t,Math.min(e,n))}function Uu(n,t){return(n%t+t)%t}function ll(n,t,e){return(1-e)*n+e*t}function si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var at=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=__sr(),this.y=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ee=class n{constructor(t,e,i,s,o,r,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],g=i[8],E=s[0],m=s[3],u=s[6],A=s[1],v=s[4],y=s[7],I=s[2],C=s[5],R=s[8];return o[0]=r*E+a*A+l*I,o[3]=r*m+a*v+l*C,o[6]=r*u+a*y+l*R,o[1]=c*E+h*A+d*I,o[4]=c*m+h*v+d*C,o[7]=c*u+h*y+d*R,o[2]=f*E+p*A+g*I,o[5]=f*m+p*v+g*C,o[8]=f*u+p*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,f=a*l-h*o,p=c*o-r*l,g=e*d+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return t[0]=d*E,t[1]=(s*c-h*i)*E,t[2]=(a*i-s*r)*E,t[3]=f*E,t[4]=(h*e-s*l)*E,t[5]=(s*o-a*e)*E,t[6]=p*E,t[7]=(i*l-c*e)*E,t[8]=(r*e-i*o)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new ee;function xd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ou(){let n=ta("canvas");return n.style.display="block",n}var gh={};function ko(n){n in gh||(gh[n]=!0,console.warn(n))}function Nu(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function zu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ku(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ee={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Fe&&(n.r=_i(n.r),n.g=_i(n.g),n.b=_i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Fe&&(n.r=io(n.r),n.g=io(n.g),n.b=io(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ki?Ca:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Eh=[.64,.33,.3,.6,.15,.06],yh=[.2126,.7152,.0722],Ah=[.3127,.329],vh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[$i]:{primaries:Eh,whitePoint:Ah,transfer:Ca,toXYZ:vh,fromXYZ:Th,luminanceCoefficients:yh,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Eh,whitePoint:Ah,transfer:Fe,toXYZ:vh,fromXYZ:Th,luminanceCoefficients:yh,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});var Bs,Rc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bs===void 0&&(Bs=ta("canvas")),Bs.width=t.width,Bs.height=t.height;let i=Bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=_i(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gu=0,ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(hl(s[r].image)):o.push(hl(s[r]))}else o=hl(s);i.url=o}return e||(t.images[this.uuid]=i),i}};function hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vu=0,bn=class n extends Xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fs,s=fs,o=oi,r=us,a=Qn,l=bi,c=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Si(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ye:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case Ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ye:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case Ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Md;bn.DEFAULT_ANISOTROPY=1;var Ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],E=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-E)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+E)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(p+1)/2,I=(u+1)/2,C=(h+f)/4,R=(d+E)/4,P=(g+m)/4;return v>y&&v>I?v<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(v),s=C/i,o=R/i):y>I?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=C/s,o=P/s):I<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),i=R/o,s=P/o),this.set(i,s,o,e),this}let A=Math.sqrt((m-g)*(m-g)+(d-E)*(d-E)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-E)/A,this.z=(f-h)/A,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this.w=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Xi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Cc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},na=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=o[r+0],p=o[r+1],g=o[r+2],E=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=E;return}if(d!==E||l!==f||c!==p||h!==g){let m=1-a,u=l*f+c*p+h*g+d*E,A=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let I=Math.sqrt(v),C=Math.atan2(I,u*A);m=Math.sin(m*C)/I,a=Math.sin(a*C)/I}let y=a*A;if(l=l*m+f*y,c=c*m+p*y,h=h*m+g*y,d=d*m+E*y,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=o[r],f=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*p-c*f,t[e+1]=l*g+h*f+c*d-a*p,t[e+2]=c*g+h*p+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(o/2),f=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*__sr(),e=2*Math.PI*__sr(),i=__sr(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),h=2*(a*e-o*s),d=2*(o*i-r*e);return this.x=e+l*c+r*d-a*h,this.y=i+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this}randomDirection(){let t=__sr()*Math.PI*2,e=__sr()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new D,Mh=new qi,Ri=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Jn):Jn.fromBufferAttribute(o,r),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gr.copy(i.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}let s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),Er.subVectors(this.max,Io),Us.subVectors(t.a,Io),Os.subVectors(t.b,Io),Ns.subVectors(t.c,Io),Hi.subVectors(Os,Us),Bi.subVectors(Ns,Os),is.subVectors(Us,Ns);let e=[0,-Hi.z,Hi.y,0,-Bi.z,Bi.y,0,-is.z,is.y,Hi.z,0,-Hi.x,Bi.z,0,-Bi.x,is.z,0,-is.x,-Hi.y,Hi.x,0,-Bi.y,Bi.x,0,-is.y,is.x,0];return!fl(e,Us,Os,Ns,Er)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,Us,Os,Ns,Er))?!1:(yr.crossVectors(Hi,Bi),e=[yr.x,yr.y,yr.z],fl(e,Us,Os,Ns,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mi=[new D,new D,new D,new D,new D,new D,new D,new D],Jn=new D,gr=new Ri,Us=new D,Os=new D,Ns=new D,Hi=new D,Bi=new D,is=new D,Io=new D,Er=new D,yr=new D,ss=new D;function fl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ss.fromArray(n,o);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wu=new Ri,Do=new D,ul=new D,Yi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wu.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Do,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(ul)),this.expandByPoint(Do.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new D,pl=new D,Ar=new D,Ui=new D,ml=new D,vr=new D,gl=new D,ia=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pl.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(pl);let o=t.distanceTo(e)*.5,r=-this.direction.dot(Ar),a=Ui.dot(this.direction),l=-Ui.dot(Ar),c=Ui.lengthSq(),h=Math.abs(1-r*r),d,f,p,g;if(h>0)if(d=r*l-a,f=r*a-l,g=o*h,d>=0)if(f>=-g)if(f<=g){let E=1/h;d*=E,f*=E,p=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+a)),p=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-o,-l),o),p=f*(f+2*l)+c):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pl).addScaledVector(Ar,f),p}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,o=t.radius*t.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,o){ml.subVectors(e,t),vr.subVectors(i,t),gl.crossVectors(ml,vr);let r=this.direction.dot(gl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ui.subVectors(this.origin,t);let l=a*this.direction.dot(vr.crossVectors(Ui,vr));if(l<0)return null;let c=a*this.direction.dot(ml.cross(Ui));if(c<0||l+c>r)return null;let h=-a*Ui.dot(gl);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class n{constructor(t,e,i,s,o,r,a,l,c,h,d,f,p,g,E,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,h,d,f,p,g,E,m)}set(t,e,i,s,o,r,a,l,c,h,d,f,p,g,E,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=o,u[5]=r,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=E,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),o=1/zs.setFromMatrixColumn(t,1).length(),r=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let f=r*h,p=r*d,g=a*h,E=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=f-E*c,e[9]=-a*l,e[2]=E-f*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,g=c*h,E=c*d;e[0]=f+E*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=p*a-g,e[6]=E+f*a,e[10]=r*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,g=c*h,E=c*d;e[0]=f-E*a,e[4]=-r*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*h,e[9]=E-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let f=r*h,p=r*d,g=a*h,E=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+E,e[1]=l*d,e[5]=E*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let f=r*l,p=r*c,g=a*l,E=a*c;e[0]=l*h,e[4]=E-f*d,e[8]=g*d+p,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=f-E*d}else if(t.order==="XZY"){let f=r*l,p=r*c,g=a*l,E=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+E,e[5]=r*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=E*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xu,t,qu)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Oi.crossVectors(i,xn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Oi.crossVectors(i,xn)),Oi.normalize(),Tr.crossVectors(xn,Oi),s[0]=Oi.x,s[4]=Tr.x,s[8]=xn.x,s[1]=Oi.y,s[5]=Tr.y,s[9]=xn.y,s[2]=Oi.z,s[6]=Tr.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],g=i[2],E=i[6],m=i[10],u=i[14],A=i[3],v=i[7],y=i[11],I=i[15],C=s[0],R=s[4],P=s[8],b=s[12],M=s[1],L=s[5],z=s[9],k=s[13],X=s[2],j=s[6],Z=s[10],ft=s[14],Y=s[3],Tt=s[7],Ft=s[11],Nt=s[15];return o[0]=r*C+a*M+l*X+c*Y,o[4]=r*R+a*L+l*j+c*Tt,o[8]=r*P+a*z+l*Z+c*Ft,o[12]=r*b+a*k+l*ft+c*Nt,o[1]=h*C+d*M+f*X+p*Y,o[5]=h*R+d*L+f*j+p*Tt,o[9]=h*P+d*z+f*Z+p*Ft,o[13]=h*b+d*k+f*ft+p*Nt,o[2]=g*C+E*M+m*X+u*Y,o[6]=g*R+E*L+m*j+u*Tt,o[10]=g*P+E*z+m*Z+u*Ft,o[14]=g*b+E*k+m*ft+u*Nt,o[3]=A*C+v*M+y*X+I*Y,o[7]=A*R+v*L+y*j+I*Tt,o[11]=A*P+v*z+y*Z+I*Ft,o[15]=A*b+v*k+y*ft+I*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],E=t[7],m=t[11],u=t[15];return g*(+o*l*d-s*c*d-o*a*f+i*c*f+s*a*p-i*l*p)+E*(+e*l*p-e*c*f+o*r*f-s*r*p+s*c*h-o*l*h)+m*(+e*c*d-e*a*p-o*r*d+i*r*p+o*a*h-i*c*h)+u*(-s*a*h-e*l*d+e*a*f+s*r*d-i*r*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],E=t[13],m=t[14],u=t[15],A=d*m*c-E*f*c+E*l*p-a*m*p-d*l*u+a*f*u,v=g*f*c-h*m*c-g*l*p+r*m*p+h*l*u-r*f*u,y=h*E*c-g*d*c+g*a*p-r*E*p-h*a*u+r*d*u,I=g*d*l-h*E*l-g*a*f+r*E*f+h*a*m-r*d*m,C=e*A+i*v+s*y+o*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=A*R,t[1]=(E*f*o-d*m*o-E*s*p+i*m*p+d*s*u-i*f*u)*R,t[2]=(a*m*o-E*l*o+E*s*c-i*m*c-a*s*u+i*l*u)*R,t[3]=(d*l*o-a*f*o-d*s*c+i*f*c+a*s*p-i*l*p)*R,t[4]=v*R,t[5]=(h*m*o-g*f*o+g*s*p-e*m*p-h*s*u+e*f*u)*R,t[6]=(g*l*o-r*m*o-g*s*c+e*m*c+r*s*u-e*l*u)*R,t[7]=(r*f*o-h*l*o+h*s*c-e*f*c-r*s*p+e*l*p)*R,t[8]=y*R,t[9]=(g*d*o-h*E*o-g*i*p+e*E*p+h*i*u-e*d*u)*R,t[10]=(r*E*o-g*a*o+g*i*c-e*E*c-r*i*u+e*a*u)*R,t[11]=(h*a*o-r*d*o-h*i*c+e*d*c+r*i*p-e*a*p)*R,t[12]=I*R,t[13]=(h*E*s-g*d*s+g*i*f-e*E*f-h*i*m+e*d*m)*R,t[14]=(g*a*s-r*E*s-g*i*l+e*E*l+r*i*m-e*a*m)*R,t[15]=(r*d*s-h*a*s+h*i*l-e*d*l-r*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,f=o*c,p=o*h,g=o*d,E=r*h,m=r*d,u=a*d,A=l*c,v=l*h,y=l*d,I=i.x,C=i.y,R=i.z;return s[0]=(1-(E+u))*I,s[1]=(p+y)*I,s[2]=(g-v)*I,s[3]=0,s[4]=(p-y)*C,s[5]=(1-(f+u))*C,s[6]=(m+A)*C,s[7]=0,s[8]=(g+v)*R,s[9]=(m-A)*R,s[10]=(1-(f+E))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,o=zs.set(s[0],s[1],s[2]).length(),r=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let c=1/o,h=1/r,d=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,e.setFromRotationMatrix($n),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=Mi){let l=this.elements,c=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(a===Mi)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Qr)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Mi){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(r-o),f=(e+t)*c,p=(i+s)*h,g,E;if(a===Mi)g=(r+o)*d,E=-2*d;else if(a===Qr)g=o*d,E=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=E,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new D,$n=new De,Xu=new D(0,0,0),qu=new D(1,1,1),Oi=new D,Tr=new D,xn=new D,Sh=new De,_h=new qi,ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(En(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-En(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(En(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-En(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _h.setFromEuler(this),this.setFromQuaternion(_h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yu=0,bh=new D,ks=new qi,Ei=new De,Mr=new D,Lo=new D,Zu=new D,Ju=new qi,wh=new D(1,0,0),Rh=new D(0,1,0),Ch=new D(0,0,1),Fh={type:"added"},$u={type:"removed"},Gs={type:"childadded",child:null},El={type:"childremoved",child:null},Je=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ci,i=new qi,s=new D(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ee}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mr.copy(t):Mr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Lo,Mr,this.up):Ei.lookAt(Mr,Lo,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ei),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($u),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,Ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Je.DEFAULT_UP=new D(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new D,yi=new D,yl=new D,Ai=new D,Vs=new D,Ws=new D,Ph=new D,Al=new D,vl=new D,Tl=new D,Ml=new Ie,Sl=new Ie,_l=new Ie,Gi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Kn.subVectors(s,e),yi.subVectors(i,e),yl.subVectors(t,e);let r=Kn.dot(Kn),a=Kn.dot(yi),l=Kn.dot(yl),c=yi.dot(yi),h=yi.dot(yl),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,g=(r*h-a*l)*f;return o.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Ml.setScalar(0),Sl.setScalar(0),_l.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,i),_l.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ml,o.x),r.addScaledVector(Sl,o.y),r.addScaledVector(_l,o.z),r}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),yi.subVectors(t,e),Kn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Kn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,r,a;Vs.subVectors(s,i),Ws.subVectors(o,i),Al.subVectors(t,i);let l=Vs.dot(Al),c=Ws.dot(Al);if(l<=0&&c<=0)return e.copy(i);vl.subVectors(t,s);let h=Vs.dot(vl),d=Ws.dot(vl);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(Vs,r);Tl.subVectors(t,o);let p=Vs.dot(Tl),g=Ws.dot(Tl);if(g>=0&&p<=g)return e.copy(o);let E=p*c-l*g;if(E<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ws,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Ph.subVectors(o,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Ph,a);let u=1/(m+E+f);return r=E*u,a=f*u,e.copy(i).addScaledVector(Vs,r).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Uu(t,1),e=En(e,0,1),i=En(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=bl(r,o,t+1/3),this.g=bl(r,o,t),this.b=bl(r,o,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=Hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Ee.fromWorkingColorSpace(gn.copy(this),t),Math.round(En(gn.r*255,0,255))*65536+Math.round(En(gn.g*255,0,255))*256+Math.round(En(gn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,o=gn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Ne){Ee.fromWorkingColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Sr);let i=ll(Ni.h,Sr.h,e),s=ll(Ni.s,Sr.s,e),o=ll(Ni.l,Sr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new et;et.NAMES=Hd;var Ku=0,Ci=class extends Xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Si(),this.name="",this.blending=Vi,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Gl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(e){let o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new D,_r=new at,tn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array),o=Pe(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wc&&(t.usage=this.usage),t}};var oa=class extends tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ra=class extends tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qu=0,Gn=new De,wl=new Je,Xs=new D,Hn=new Ri,xo=new Ri,an=new D,We=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?ra:oa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ee().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,i){return Gn.makeTranslation(t,e,i),this.applyMatrix4(Gn),this}scale(t,e,i){return Gn.makeScale(t,e,i),this.applyMatrix4(Gn),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(i,3))}else{for(let i=0,s=e.count;i<s;i++){let o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Hn.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Hn.min,xo.min),Hn.expandByPoint(an),an.addVectors(Hn.max,xo.max),Hn.expandByPoint(an)):(Hn.expandByPoint(xo.min),Hn.expandByPoint(xo.max))}Hn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)an.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(an));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),an.add(Xs)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;let c=new D,h=new D,d=new D,f=new at,p=new at,g=new at,E=new D,m=new D;function u(P,b,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,M),f.fromBufferAttribute(o,P),p.fromBufferAttribute(o,b),g.fromBufferAttribute(o,M),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(E.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(E),a[b].add(E),a[M].add(E),l[P].add(m),l[b].add(m),l[M].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,b=A.length;P<b;++P){let M=A[P],L=M.start,z=M.count;for(let k=L,X=L+z;k<X;k+=3)u(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new D,y=new D,I=new D,C=new D;function R(P){I.fromBufferAttribute(s,P),C.copy(I);let b=a[P];v.copy(b),v.sub(I.multiplyScalar(I.dot(b))).normalize(),y.crossVectors(C,b);let L=y.dot(l[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,b=A.length;P<b;++P){let M=A[P],L=M.start,z=M.count;for(let k=L,X=L+z;k<X;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new D,o=new D,r=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),E=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,E),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let E=0,m=l.length;E<m;E++){a.isInterleavedBufferAttribute?p=l[E]*a.data.stride+a.offset:p=l[E]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new tn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let o=t.morphAttributes;for(let c in o){let h=[],d=o[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new De,os=new ia,br=new Yi,Dh=new D,wr=new D,Rr=new D,Cr=new D,Rl=new D,Fr=new D,Lh=new D,Pr=new D,x=class extends Je{constructor(t=new We,e=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){Fr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],d=o[l];h!==0&&(Rl.fromBufferAttribute(d,t),r?Fr.addScaledVector(Rl,h):Fr.addScaledVector(Rl.sub(e),h))}e.add(Fr)}return e}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(o),os.copy(t.ray).recast(t.near),!(br.containsPoint(os.origin)===!1&&(os.intersectSphere(br,Dh)===null||os.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Ih.copy(o).invert(),os.copy(t.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,E=f.length;g<E;g++){let m=f[g],u=r[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,I=v;y<I;y+=3){let C=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Ir(this,u,t,i,c,h,d,C,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(a.count,p.start+p.count);for(let m=g,u=E;m<u;m+=3){let A=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Ir(this,r,t,i,c,h,d,A,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,E=f.length;g<E;g++){let m=f[g],u=r[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,I=v;y<I;y+=3){let C=y,R=y+1,P=y+2;s=Ir(this,u,t,i,c,h,d,C,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(l.count,p.start+p.count);for(let m=g,u=E;m<u;m+=3){let A=m,v=m+1,y=m+2;s=Ir(this,r,t,i,c,h,d,A,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ju(n,t,e,i,s,o,r,a){let l;if(t.side===ln?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Wi,a),l===null)return null;Pr.copy(a),Pr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:n}}function Ir(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,wr),n.getVertexPosition(l,Rr),n.getVertexPosition(c,Cr);let h=ju(n,t,e,i,wr,Rr,Cr,Lh);if(h){let d=new D;Gi.getBarycoord(Lh,wr,Rr,Cr,d),s&&(h.uv=Gi.getInterpolatedAttribute(s,a,l,c,d,new at)),o&&(h.uv1=Gi.getInterpolatedAttribute(o,a,l,c,d,new at)),r&&(h.normal=Gi.getInterpolatedAttribute(r,a,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Gi.getNormal(wr,Rr,Cr,f.normal),h.face=f,h.barycoord=d}return h}var Mn=class n extends We{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(E,m,u,A,v,y,I,C,R,P,b){let M=y/R,L=I/P,z=y/2,k=I/2,X=C/2,j=R+1,Z=P+1,ft=0,Y=0,Tt=new D;for(let Ft=0;Ft<Z;Ft++){let Nt=Ft*L-k;for(let se=0;se<j;se++){let Le=se*M-z;Tt[E]=Le*A,Tt[m]=Nt*v,Tt[u]=X,c.push(Tt.x,Tt.y,Tt.z),Tt[E]=0,Tt[m]=0,Tt[u]=C>0?1:-1,h.push(Tt.x,Tt.y,Tt.z),d.push(se/R),d.push(1-Ft/P),ft+=1}}for(let Ft=0;Ft<P;Ft++)for(let Nt=0;Nt<R;Nt++){let se=f+Nt+j*Ft,Le=f+Nt+j*(Ft+1),$=f+(Nt+1)+j*(Ft+1),ut=f+(Nt+1)+j*Ft;l.push(se,Le,ut),l.push(Le,$,ut),Y+=6}a.addGroup(p,Y,b),p+=Y,f+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ho(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=ho(n[e]);for(let s in i)t[s]=i[s]}return t}function tp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var Ao={clone:ho,merge:vn},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},aa=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new D,xh=new at,Hh=new at,fn=class extends aa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,xh,Hh),e.subVectors(Hh,xh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(al*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,Pc=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(qs,Ys,t,e);s.layers=this.layers,this.add(s);let o=new fn(qs,Ys,t,e);o.layers=this.layers,this.add(o);let r=new fn(qs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new fn(qs,Ys,t,e);a.layers=this.layers,this.add(a);let l=new fn(qs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new fn(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=E,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},la=class extends bn{constructor(t,e,i,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ro,super(t,e,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ic=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mn(5,5,5),o=new hn({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:ai});o.uniforms.tEquirect.value=e;let r=new x(s,o),a=e.minFilter;return e.minFilter===us&&(e.minFilter=oi),new Pc(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}},Cl=new D,ip=new D,sp=new ee,Ti=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Cl.subVectors(i,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sp.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Yi,Dr=new D,Zo=class{constructor(t=new Ti,e=new Ti,i=new Ti,s=new Ti,o=new Ti,r=new Ti){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi){let i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],E=s[10],m=s[11],u=s[12],A=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-o,f-c,m-p,y-u).normalize(),i[1].setComponents(l+o,f+c,m+p,y+u).normalize(),i[2].setComponents(l+r,f+h,m+g,y+A).normalize(),i[3].setComponents(l-r,f-h,m-g,y-A).normalize(),i[4].setComponents(l-a,f-d,m-E,y-v).normalize(),e===Mi)i[5].setComponents(l+a,f+d,m+E,y+v).normalize();else if(e===Qr)i[5].setComponents(a,d,E,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ud(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.__noRaf(s)}return{start:function(){t!==!0&&e!==null&&(i=n.__noRaf(s),t=!0)},stop:function(){n.__noCaf(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function op(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],E=d[p];E.start<=g.start+g.count+1?g.count=Math.max(g.count,E.start+E.count-g.start):(++f,d[f]=E)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let E=d[p];n.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var ot=class n extends We{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,p=[],g=[],E=[],m=[];for(let u=0;u<h;u++){let A=u*f-r;for(let v=0;v<c;v++){let y=v*d-o;g.push(y,-A,0),E.push(0,0,1),m.push(v/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let A=0;A<a;A++){let v=A+c*u,y=A+c*(u+1),I=A+1+c*(u+1),C=A+1+c*u;p.push(v,y,C),p.push(y,I,C)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(E,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Fp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ip=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,s1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,o1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,m1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,V1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,W1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,j1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,s2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,f2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,u2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,p2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,m2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,v2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,P2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,x2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,H2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,U2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:up,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:Ep,bsdfs:yp,iridescence_fragment:Ap,bumpmap_pars_fragment:vp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:_p,color_fragment:bp,color_pars_fragment:wp,color_pars_vertex:Rp,color_vertex:Cp,common:Fp,cube_uv_reflection_fragment:Pp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Dp,displacementmap_vertex:Lp,emissivemap_fragment:xp,emissivemap_pars_fragment:Hp,colorspace_fragment:Bp,colorspace_pars_fragment:Up,envmap_fragment:Op,envmap_common_pars_fragment:Np,envmap_pars_fragment:zp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Qp,envmap_vertex:Gp,fog_vertex:Vp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:Zp,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:$p,lights_pars_begin:Kp,lights_toon_fragment:jp,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:o1,lights_fragment_maps:r1,lights_fragment_end:a1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:d1,map_fragment:f1,map_pars_fragment:u1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:E1,morphinstance_vertex:y1,morphcolor_vertex:A1,morphnormal_vertex:v1,morphtarget_pars_vertex:T1,morphtarget_vertex:M1,normal_fragment_begin:S1,normal_fragment_maps:_1,normal_pars_fragment:b1,normal_pars_vertex:w1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:D1,opaque_fragment:L1,packing:x1,premultiplied_alpha_fragment:H1,project_vertex:B1,dithering_fragment:U1,dithering_pars_fragment:O1,roughnessmap_fragment:N1,roughnessmap_pars_fragment:z1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:G1,shadowmap_vertex:V1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:$1,tonemapping_fragment:K1,tonemapping_pars_fragment:Q1,transmission_fragment:j1,transmission_pars_fragment:t2,uv_pars_fragment:e2,uv_pars_vertex:n2,uv_vertex:i2,worldpos_vertex:s2,background_vert:o2,background_frag:r2,backgroundCube_vert:a2,backgroundCube_frag:l2,cube_vert:c2,cube_frag:h2,depth_vert:d2,depth_frag:f2,distanceRGBA_vert:u2,distanceRGBA_frag:p2,equirect_vert:m2,equirect_frag:g2,linedashed_vert:E2,linedashed_frag:y2,meshbasic_vert:A2,meshbasic_frag:v2,meshlambert_vert:T2,meshlambert_frag:M2,meshmatcap_vert:S2,meshmatcap_frag:_2,meshnormal_vert:b2,meshnormal_frag:w2,meshphong_vert:R2,meshphong_frag:C2,meshphysical_vert:F2,meshphysical_frag:P2,meshtoon_vert:I2,meshtoon_frag:D2,points_vert:L2,points_frag:x2,shadow_vert:H2,shadow_frag:B2,sprite_vert:U2,sprite_frag:O2},Et={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ii={basic:{uniforms:vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new et(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:vn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:vn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new et(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:vn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:vn([Et.points,Et.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:vn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:vn([Et.common,Et.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:vn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:vn([Et.sprite,Et.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:vn([Et.common,Et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:vn([Et.lights,Et.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ii.physical={uniforms:vn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Lr={r:0,b:0,g:0},as=new ci,N2=new De;function z2(n,t,e,i,s,o,r){let a=new et(0),l=o===!0?0:1,c,h,d=null,f=0,p=null;function g(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?e:t).get(v)),v}function E(A){let v=!1,y=g(A);y===null?u(a,l):y&&y.isColor&&(u(y,1),v=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Ra)?(h===void 0&&(h=new x(new Mn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:ho(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(v.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N2.makeRotationFromEuler(as)),h.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Fe,(d!==y||f!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new x(new ot(2,2),new hn({name:"BackgroundMaterial",uniforms:ho(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function u(A,v){A.getRGB(Lr,Bd(n)),i.buffers.color.setClear(Lr.r,Lr.g,Lr.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),l=v,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,u(a,l)},render:E,addToRenderList:m}}function k2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),o=s,r=!1;function a(M,L,z,k,X){let j=!1,Z=d(k,z,L);o!==Z&&(o=Z,c(o.object)),j=p(M,k,z,X),j&&g(M,k,z,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(M,L,z,k),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function d(M,L,z){let k=z.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let j=X[L.id];j===void 0&&(j={},X[L.id]=j);let Z=j[k];return Z===void 0&&(Z=f(l()),j[k]=Z),Z}function f(M){let L=[],z=[],k=[];for(let X=0;X<e;X++)L[X]=0,z[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,L,z,k){let X=o.attributes,j=L.attributes,Z=0,ft=z.getAttributes();for(let Y in ft)if(ft[Y].location>=0){let Ft=X[Y],Nt=j[Y];if(Nt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Nt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Nt=M.instanceColor)),Ft===void 0||Ft.attribute!==Nt||Nt&&Ft.data!==Nt.data)return!0;Z++}return o.attributesNum!==Z||o.index!==k}function g(M,L,z,k){let X={},j=L.attributes,Z=0,ft=z.getAttributes();for(let Y in ft)if(ft[Y].location>=0){let Ft=j[Y];Ft===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Ft=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Ft=M.instanceColor));let Nt={};Nt.attribute=Ft,Ft&&Ft.data&&(Nt.data=Ft.data),X[Y]=Nt,Z++}o.attributes=X,o.attributesNum=Z,o.index=k}function E(){let M=o.newAttributes;for(let L=0,z=M.length;L<z;L++)M[L]=0}function m(M){u(M,0)}function u(M,L){let z=o.newAttributes,k=o.enabledAttributes,X=o.attributeDivisors;z[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),X[M]!==L&&(n.vertexAttribDivisor(M,L),X[M]=L)}function A(){let M=o.newAttributes,L=o.enabledAttributes;for(let z=0,k=L.length;z<k;z++)L[z]!==M[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function v(M,L,z,k,X,j,Z){Z===!0?n.vertexAttribIPointer(M,L,z,X,j):n.vertexAttribPointer(M,L,z,k,X,j)}function y(M,L,z,k){E();let X=k.attributes,j=z.getAttributes(),Z=L.defaultAttributeValues;for(let ft in j){let Y=j[ft];if(Y.location>=0){let Tt=X[ft];if(Tt===void 0&&(ft==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),ft==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),Tt!==void 0){let Ft=Tt.normalized,Nt=Tt.itemSize,se=t.get(Tt);if(se===void 0)continue;let Le=se.buffer,$=se.type,ut=se.bytesPerElement,Bt=$===n.INT||$===n.UNSIGNED_INT||Tt.gpuType===u0;if(Tt.isInterleavedBufferAttribute){let Mt=Tt.data,Yt=Mt.stride,Kt=Tt.offset;if(Mt.isInstancedInterleavedBuffer){for(let oe=0;oe<Y.locationSize;oe++)u(Y.location+oe,Mt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let oe=0;oe<Y.locationSize;oe++)m(Y.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let oe=0;oe<Y.locationSize;oe++)v(Y.location+oe,Nt/Y.locationSize,$,Ft,Yt*ut,(Kt+Nt/Y.locationSize*oe)*ut,Bt)}else{if(Tt.isInstancedBufferAttribute){for(let Mt=0;Mt<Y.locationSize;Mt++)u(Y.location+Mt,Tt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)m(Y.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let Mt=0;Mt<Y.locationSize;Mt++)v(Y.location+Mt,Nt/Y.locationSize,$,Ft,Nt*ut,Nt/Y.locationSize*Mt*ut,Bt)}}else if(Z!==void 0){let Ft=Z[ft];if(Ft!==void 0)switch(Ft.length){case 2:n.vertexAttrib2fv(Y.location,Ft);break;case 3:n.vertexAttrib3fv(Y.location,Ft);break;case 4:n.vertexAttrib4fv(Y.location,Ft);break;default:n.vertexAttrib1fv(Y.location,Ft)}}}}A()}function I(){P();for(let M in i){let L=i[M];for(let z in L){let k=L[z];for(let X in k)h(k[X].object),delete k[X];delete L[z]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let z in L){let k=L[z];for(let X in k)h(k[X].object),delete k[X];delete L[z]}delete i[M.id]}function R(M){for(let L in i){let z=i[L];if(z[M.id]===void 0)continue;let k=z[M.id];for(let X in k)h(k[X].object),delete k[X];delete z[M.id]}}function P(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:E,enableAttribute:m,disableUnusedAttributes:A}}function G2(n,t,e){let i;function s(c){i=c}function o(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,i,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let g=0;for(let E=0;E<d;E++)g+=h[E]*f[E];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function V2(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==Qn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==bi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ri&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:E,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:I,maxSamples:C}}function W2(n){let t=this,e=null,i=0,s=!1,o=!1,r=new Ti,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,E=d.clipIntersection,m=d.clipShadows,u=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{let A=o?0:i,v=A*4,y=u.clippingState||null;l.value=y,y=h(g,f,v,p);for(let I=0;I!==v;++I)y[I]=e[I];u.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,g){let E=d!==null?d.length:0,m=null;if(E!==0){if(m=l.value,g!==!0||m===null){let u=p+E*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,y=p;v!==E;++v,y+=4)r.copy(d[v]).applyMatrix4(A,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,m}}function X2(n){let t=new WeakMap;function e(r,a){return a===$l?r.mapping=ro:a===Kl&&(r.mapping=ao),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===$l||a===Kl)if(t.has(r)){let l=t.get(r).texture;return e(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Ic(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var fo=class extends aa{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},to=4,Bh=[.125,.215,.35,.446,.526,.582],ds=20,Fl=new fo,Uh=new et,Pl=null,Il=0,Dl=0,Ll=!1,cs=(1+Math.sqrt(5))/2,Zs=1/cs,Oh=[new D(-cs,Zs,0),new D(cs,Zs,0),new D(-Zs,0,cs),new D(Zs,0,cs),new D(0,cs,-Zs),new D(0,cs,Zs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ca=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Pl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pl,Il,Dl),this._renderer.xr.enabled=Ll,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ro||t.mapping===ao?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:wn,format:Qn,colorSpace:$i,depthBuffer:!1},s=Nh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(t,e,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q2(o)),this._blurMaterial=Y2(o,t,e)}return s}_compileMaterial(t){let e=new x(this._lodPlanes[0],t);this._renderer.compile(e,Fl)}_sceneToCubeUV(t,e,i,s){let a=new fn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Uh),h.toneMapping=li,h.autoClear=!1;let p=new Gt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new x(new Mn,p),E=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,E=!0):(p.color.copy(Uh),E=!0);for(let u=0;u<6;u++){let A=u%3;A===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):A===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let v=this._cubeSize;xr(s,A*v,u>2?v:0,v,v),h.setRenderTarget(s),E&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ro||t.mapping===ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new x(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;let l=this._cubeSize;xr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Fl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Oh[(s-o-1)%Oh.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new x(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*ds-1),E=o/g,m=isFinite(o)?1+Math.floor(h*E):ds;m>ds&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);let u=[],A=0;for(let R=0;R<ds;++R){let P=R/E,b=Math.exp(-P*P/2);u.push(b),R===0?A+=b:R<m&&(A+=2*b)}for(let R=0;R<u.length;R++)u[R]=u[R]/A;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[s],I=3*y*(s>v-to?s-v+to:0),C=4*(this._cubeSize-y);xr(e,I,C,3*y,2*y),l.setRenderTarget(e),l.render(d,Fl)}};function q2(n){let t=[],e=[],i=[],s=n,o=n-to+1+Bh.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);e.push(a);let l=1/a;r>n-to?l=Bh[r-n+to-1]:r===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,E=3,m=2,u=1,A=new Float32Array(E*g*p),v=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,P=C>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];A.set(b,E*g*C),v.set(f,m*g*C);let M=[C,C,C,C,C,C];y.set(M,u*g*C)}let I=new We;I.setAttribute("position",new tn(A,E)),I.setAttribute("uv",new tn(v,m)),I.setAttribute("faceIndex",new tn(y,u)),t.push(I),s>to&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nh(n,t,e){let i=new cn(n,t,e);return i.texture.mapping=Ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Y2(n,t,e){let i=new Float32Array(ds),s=new D(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:v0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function zh(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:v0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function kh(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:v0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function v0(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Z2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===$l||l===Kl,h=l===ro||l===ao;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ca(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ca(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function J2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ko("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $2(n,t,e,i){let s={},o=new WeakMap;function r(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let E=f.morphAttributes[g];for(let m=0,u=E.length;m<u;m++)t.remove(E[m])}f.removeEventListener("dispose",r),delete s[f.id];let p=o.get(f);p&&(t.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let E=p[g];for(let m=0,u=E.length;m<u;m++)t.update(E[m],n.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,g=d.attributes.position,E=0;if(p!==null){let A=p.array;E=p.version;for(let v=0,y=A.length;v<y;v+=3){let I=A[v+0],C=A[v+1],R=A[v+2];f.push(I,C,C,R,R,I)}}else if(g!==void 0){let A=g.array;E=g.version;for(let v=0,y=A.length/3-1;v<y;v+=3){let I=v+0,C=v+1,R=v+2;f.push(I,C,C,R,R,I)}}else return;let m=new(xd(f)?ra:oa)(f,1);m.version=E;let u=o.get(d);u&&t.remove(u),o.set(d,m)}function h(d){let f=o.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function K2(n,t,e){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,p){n.drawElements(i,p,o,f*r),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,f*r,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,i,1)}function d(f,p,g,E){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],E[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,E,0,g);let u=0;for(let A=0;A<g;A++)u+=p[A]*E[A];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Q2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j2(n,t,e){let i=new WeakMap,s=new Ie;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),E===!0&&(v=3);let y=a.attributes.position.count*v,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let C=new Float32Array(y*I*4*d),R=new na(C,y,I,d);R.type=ri,R.needsUpdate=!0;let P=v*4;for(let M=0;M<d;M++){let L=m[M],z=u[M],k=A[M],X=y*I*4*M;for(let j=0;j<L.count;j++){let Z=j*P;p===!0&&(s.fromBufferAttribute(L,j),C[X+Z+0]=s.x,C[X+Z+1]=s.y,C[X+Z+2]=s.z,C[X+Z+3]=0),g===!0&&(s.fromBufferAttribute(z,j),C[X+Z+4]=s.x,C[X+Z+5]=s.y,C[X+Z+6]=s.z,C[X+Z+7]=0),E===!0&&(s.fromBufferAttribute(k,j),C[X+Z+8]=s.x,C[X+Z+9]=s.y,C[X+Z+10]=s.z,C[X+Z+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new at(y,I)},i.set(a,f),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let E=0;E<c.length;E++)p+=c[E];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function tm(n,t,e,i){let s=new WeakMap;function o(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}var uo=class extends bn{constructor(t,e,i,s,o,r,a,l,c,h=no){if(h!==no&&h!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===no&&(i=wi),i===void 0&&h===co&&(i=lo),super(null,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Od=new bn,Gh=new uo(1,1),Nd=new na,zd=new Fc,kd=new la,Vh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function vo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=Vh[s];if(o===void 0&&(o=new Float32Array(s),Vh[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fa(n,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function em(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function om(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Yh.set(i),n.uniformMatrix2fv(this.addr,!1,Yh),nn(e,i)}}function rm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;qh.set(i),n.uniformMatrix3fv(this.addr,!1,qh),nn(e,i)}}function am(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Xh.set(i),n.uniformMatrix4fv(this.addr,!1,Xh),nn(e,i)}}function lm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function fm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function gm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Gh.compareFunction=Ld,o=Gh):o=Od,e.setTexture2D(t||o,s)}function Em(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zd,s)}function ym(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||kd,s)}function Am(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nd,s)}function vm(n){switch(n){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return om;case 35675:return rm;case 35676:return am;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return um;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Am}}function Tm(n,t){n.uniform1fv(this.addr,t)}function Mm(n,t){let e=vo(t,this.size,2);n.uniform2fv(this.addr,e)}function Sm(n,t){let e=vo(t,this.size,3);n.uniform3fv(this.addr,e)}function _m(n,t){let e=vo(t,this.size,4);n.uniform4fv(this.addr,e)}function bm(n,t){let e=vo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wm(n,t){let e=vo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rm(n,t){let e=vo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cm(n,t){n.uniform1iv(this.addr,t)}function Fm(n,t){n.uniform2iv(this.addr,t)}function Pm(n,t){n.uniform3iv(this.addr,t)}function Im(n,t){n.uniform4iv(this.addr,t)}function Dm(n,t){n.uniform1uiv(this.addr,t)}function Lm(n,t){n.uniform2uiv(this.addr,t)}function xm(n,t){n.uniform3uiv(this.addr,t)}function Hm(n,t){n.uniform4uiv(this.addr,t)}function Bm(n,t,e){let i=this.cache,s=t.length,o=Fa(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Od,o[r])}function Um(n,t,e){let i=this.cache,s=t.length,o=Fa(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||zd,o[r])}function Om(n,t,e){let i=this.cache,s=t.length,o=Fa(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||kd,o[r])}function Nm(n,t,e){let i=this.cache,s=t.length,o=Fa(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Nd,o[r])}function zm(n){switch(n){case 5126:return Tm;case 35664:return Mm;case 35665:return Sm;case 35666:return _m;case 35674:return bm;case 35675:return wm;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Fm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Dm;case 36294:return Lm;case 36295:return xm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Nm}}var Dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}},Lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zm(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(t,e[a.id],i)}}},xl=/(\w+)(\])?(\[|\.)?/g;function Zh(n,t){n.seq.push(t),n.map[t.id]=t}function km(n,t,e){let i=n.name,s=i.length;for(xl.lastIndex=0;;){let o=xl.exec(i),r=xl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Zh(e,c===void 0?new Dc(a,n,t):new Lc(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new xc(a),Zh(e,d)),e=d}}}var so=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);km(o,r,this)}}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){let a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let r=t[s];r.id in e&&i.push(r)}return i}};function Jh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gm=37297,Vm=0;function Wm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}var $h=new ee;function Xm(n){Ee._getMatrix($h,Ee.workingColorSpace,n);let t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Ca:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Wm(n.getShaderSource(t),r)}else return s}function qm(n,t){let e=Xm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ym(n,t){let e;switch(t){case vu:e="Linear";break;case Tu:e="Reinhard";break;case Mu:e="Cineon";break;case Su:e="ACESFilmic";break;case bu:e="AgX";break;case wu:e="Neutral";break;case _u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hr=new D;function Zm(){Ee.getLuminanceCoefficients(Hr);let n=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function $m(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Km(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Go(n){return n!==""}function Qh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(Qm,tg)}var jm=new Map;function tg(n,t){let e=ie[t];if(e===void 0){let i=jm.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(eg,ng)}function ng(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ed(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ig(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===f0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function sg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ro:case ao:t="ENVMAP_TYPE_CUBE";break;case Ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ao:t="ENVMAP_MODE_REFRACTION";break}return t}function rg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Td:t="ENVMAP_BLENDING_MULTIPLY";break;case yu:t="ENVMAP_BLENDING_MIX";break;case Au:t="ENVMAP_BLENDING_ADD";break}return t}function ag(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function lg(n,t,e,i){let s=n.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,l=ig(e),c=sg(e),h=og(e),d=rg(e),f=ag(e),p=Jm(e),g=$m(o),E=s.createProgram(),m,u,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Go).join(`
`),u.length>0&&(u+=`
`)):(m=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),u=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ie.tonemapping_pars_fragment:"",e.toneMapping!==li?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),Zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),r=Hc(r),r=Qh(r,e),r=jh(r,e),a=Hc(a),a=Qh(a,e),a=jh(a,e),r=td(r),a=td(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let v=A+m+r,y=A+u+a,I=Jh(s,s.VERTEX_SHADER,v),C=Jh(s,s.FRAGMENT_SHADER,y);s.attachShader(E,I),s.attachShader(E,C),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function R(L){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(E).trim(),k=s.getShaderInfoLog(I).trim(),X=s.getShaderInfoLog(C).trim(),j=!0,Z=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,I,C);else{let ft=Kh(s,I,"vertex"),Y=Kh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+ft+`
`+Y)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||X==="")&&(Z=!1);Z&&(L.diagnostics={runnable:j,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:X,prefix:u}})}s.deleteShader(I),s.deleteShader(C),P=new so(s,E),b=Km(s,E)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(E,Gm)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vm++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=C,this}var cg=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uc(t),e.set(t,i)),i}},Uc=class{constructor(t){this.id=cg++,this.code=t,this.usedTimes=0}};function hg(n,t,e,i,s,o,r){let a=new sa,l=new Bc,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,z,k){let X=z.fog,j=k.geometry,Z=b.isMeshStandardMaterial?z.environment:null,ft=(b.isMeshStandardMaterial?e:t).get(b.envMap||Z),Y=ft&&ft.mapping===Ra?ft.image.height:null,Tt=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Nt=Ft!==void 0?Ft.length:0,se=0;j.morphAttributes.position!==void 0&&(se=1),j.morphAttributes.normal!==void 0&&(se=2),j.morphAttributes.color!==void 0&&(se=3);let Le,$,ut,Bt;if(Tt){let Ce=ii[Tt];Le=Ce.vertexShader,$=Ce.fragmentShader}else Le=b.vertexShader,$=b.fragmentShader,l.update(b),ut=l.getVertexShaderID(b),Bt=l.getFragmentShaderID(b);let Mt=n.getRenderTarget(),Yt=n.state.buffers.depth.getReversed(),Kt=k.isInstancedMesh===!0,oe=k.isBatchedMesh===!0,Ge=!!b.map,me=!!b.matcap,Ze=!!ft,N=!!b.aoMap,zn=!!b.lightMap,de=!!b.bumpMap,fe=!!b.normalMap,Xt=!!b.displacementMap,Be=!!b.emissiveMap,kt=!!b.metalnessMap,F=!!b.roughnessMap,S=b.anisotropy>0,G=b.clearcoat>0,K=b.dispersion>0,tt=b.iridescence>0,J=b.sheen>0,Ut=b.transmission>0,St=S&&!!b.anisotropyMap,Pt=G&&!!b.clearcoatMap,ge=G&&!!b.clearcoatNormalMap,lt=G&&!!b.clearcoatRoughnessMap,It=tt&&!!b.iridescenceMap,qt=tt&&!!b.iridescenceThicknessMap,Zt=J&&!!b.sheenColorMap,Dt=J&&!!b.sheenRoughnessMap,ue=!!b.specularMap,ne=!!b.specularColorMap,xe=!!b.specularIntensityMap,H=Ut&&!!b.transmissionMap,vt=Ut&&!!b.thicknessMap,q=!!b.gradientMap,Q=!!b.alphaMap,Rt=b.alphaTest>0,bt=!!b.alphaHash,jt=!!b.extensions,qe=li;b.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(qe=n.toneMapping);let pn={shaderID:Tt,shaderType:b.type,shaderName:b.name,vertexShader:Le,fragmentShader:$,defines:b.defines,customVertexShaderID:ut,customFragmentShaderID:Bt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:oe,batchingColor:oe&&k._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&k.instanceColor!==null,instancingMorph:Kt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:$i,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:me,envMap:Ze,envMapMode:Ze&&ft.mapping,envMapCubeUVHeight:Y,aoMap:N,lightMap:zn,bumpMap:de,normalMap:fe,displacementMap:f&&Xt,emissiveMap:Be,normalMapObjectSpace:fe&&b.normalMapType===Fu,normalMapTangentSpace:fe&&b.normalMapType===Dd,metalnessMap:kt,roughnessMap:F,anisotropy:S,anisotropyMap:St,clearcoat:G,clearcoatMap:Pt,clearcoatNormalMap:ge,clearcoatRoughnessMap:lt,dispersion:K,iridescence:tt,iridescenceMap:It,iridescenceThicknessMap:qt,sheen:J,sheenColorMap:Zt,sheenRoughnessMap:Dt,specularMap:ue,specularColorMap:ne,specularIntensityMap:xe,transmission:Ut,transmissionMap:H,thicknessMap:vt,gradientMap:q,opaque:b.transparent===!1&&b.blending===Vi&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:Rt,alphaHash:bt,combine:b.combine,mapUv:Ge&&E(b.map.channel),aoMapUv:N&&E(b.aoMap.channel),lightMapUv:zn&&E(b.lightMap.channel),bumpMapUv:de&&E(b.bumpMap.channel),normalMapUv:fe&&E(b.normalMap.channel),displacementMapUv:Xt&&E(b.displacementMap.channel),emissiveMapUv:Be&&E(b.emissiveMap.channel),metalnessMapUv:kt&&E(b.metalnessMap.channel),roughnessMapUv:F&&E(b.roughnessMap.channel),anisotropyMapUv:St&&E(b.anisotropyMap.channel),clearcoatMapUv:Pt&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&E(b.sheenRoughnessMap.channel),specularMapUv:ue&&E(b.specularMap.channel),specularColorMapUv:ne&&E(b.specularColorMap.channel),specularIntensityMapUv:xe&&E(b.specularIntensityMap.channel),transmissionMapUv:H&&E(b.transmissionMap.channel),thicknessMapUv:vt&&E(b.thicknessMap.channel),alphaMapUv:Q&&E(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(fe||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!j.attributes.uv&&(Ge||Q),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Yt,skinning:k.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&Ee.getTransfer(b.map.colorSpace)===Fe,decodeVideoTextureEmissive:Be&&b.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(b.emissiveMap.colorSpace)===Fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Te,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:jt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&b.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pn.vertexUv1s=c.has(1),pn.vertexUv2s=c.has(2),pn.vertexUv3s=c.has(3),c.clear(),pn}function u(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(A(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function A(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],L;if(M){let z=ii[M];L=Ao.clone(z.uniforms)}else L=b.uniforms;return L}function I(b,M){let L;for(let z=0,k=h.length;z<k;z++){let X=h[z];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new lg(n,M,b,o),h.push(L)),L}function C(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:I,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:P}}function dg(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function fg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function id(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d,f,p,g,E,m){let u=n[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:E,group:m},n[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=E,u.group=m),t++,u}function a(d,f,p,g,E,m){let u=r(d,f,p,g,E,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(d,f,p,g,E,m){let u=r(d,f,p,g,E,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||fg),i.length>1&&i.sort(f||nd),s.length>1&&s.sort(f||nd)}function h(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function ug(){let n=new WeakMap;function t(i,s){let o=n.get(i),r;return o===void 0?(r=new id,n.set(i,[r])):s>=o.length?(r=new id,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function pg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new et};break;case"SpotLight":e={position:new D,direction:new D,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new et,groundColor:new et};break;case"RectAreaLight":e={color:new et,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function mg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gg=0;function Eg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function yg(n){let t=new pg,e=mg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,o=new De,r=new De;function a(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,E=0,m=0,u=0,A=0,v=0,y=0,I=0,C=0,R=0;c.sort(Eg);for(let b=0,M=c.length;b<M;b++){let L=c[b],z=L.color,k=L.intensity,X=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*k,d+=z.g*k,f+=z.b*k;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(L.sh.coefficients[Z],k);R++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ft=L.shadow,Y=e.get(L);Y.shadowIntensity=ft.intensity,Y.shadowBias=ft.bias,Y.shadowNormalBias=ft.normalBias,Y.shadowRadius=ft.radius,Y.shadowMapSize=ft.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=L.shadow.matrix,A++}i.directional[p]=Z,p++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(z).multiplyScalar(k),Z.distance=X,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[E]=Z;let ft=L.shadow;if(L.map&&(i.spotLightMap[I]=L.map,I++,ft.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[E]=ft.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=ft.intensity,Y.shadowBias=ft.bias,Y.shadowNormalBias=ft.normalBias,Y.shadowRadius=ft.radius,Y.shadowMapSize=ft.mapSize,i.spotShadow[E]=Y,i.spotShadowMap[E]=j,y++}E++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(z).multiplyScalar(k),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=Z,m++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let ft=L.shadow,Y=e.get(L);Y.shadowIntensity=ft.intensity,Y.shadowBias=ft.bias,Y.shadowNormalBias=ft.normalBias,Y.shadowRadius=ft.radius,Y.shadowMapSize=ft.mapSize,Y.shadowCameraNear=ft.camera.near,Y.shadowCameraFar=ft.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(k),Z.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[u]=Z,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==E||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==A||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==I||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=E,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=E,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=A,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=I,P.numLightProbes=R,i.version=gg++)}function l(c,h){let d=0,f=0,p=0,g=0,E=0,m=h.matrixWorldInverse;for(let u=0,A=c.length;u<A;u++){let v=c[u];if(v.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=i.hemi[E];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),E++}}}return{setup:a,setupView:l,state:i}}function sd(n){let t=new yg(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Ag(n){let t=new WeakMap;function e(s,o=0){let r=t.get(s),a;return r===void 0?(a=new sd(n),t.set(s,[a])):o>=r.length?(a=new sd(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zi=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oc=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Mg(n,t,e){let i=new Zo,s=new at,o=new at,r=new Ie,a=new Zi({depthPacking:yo}),l=new Oc,c={},h=e.maxTextureSize,d={[Wi]:ln,[ln]:Wi,[Te]:Te},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:vg,fragmentShader:Tg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new We;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new x(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vd;let u=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(ai),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=u!==vi&&this.type===vi,X=u===vi&&this.type!==vi;for(let j=0,Z=C.length;j<Z;j++){let ft=C[j],Y=ft.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let Tt=Y.getFrameExtents();if(s.multiply(Tt),o.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Tt.x),s.x=o.x*Tt.x,Y.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Tt.y),s.y=o.y*Tt.y,Y.mapSize.y=o.y)),Y.map===null||k===!0||X===!0){let Nt=this.type!==vi?{minFilter:Bn,magFilter:Bn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new cn(s.x,s.y,Nt),Y.map.texture.name=ft.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let Ft=Y.getViewportCount();for(let Nt=0;Nt<Ft;Nt++){let se=Y.getViewport(Nt);r.set(o.x*se.x,o.y*se.y,o.x*se.z,o.y*se.w),z.viewport(r),Y.updateMatrices(ft,Nt),i=Y.getFrustum(),y(R,P,Y.camera,ft,this.type)}Y.isPointLightShadow!==!0&&this.type===vi&&A(Y,P),Y.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,L)};function A(C,R){let P=t.update(E);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new cn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,P,f,E,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,P,p,E,null)}function v(C,R,P,b){let M=null,L=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=M.uuid,k=R.uuid,X=c[z];X===void 0&&(X={},c[z]=X);let j=X[k];j===void 0&&(j=M.clone(),X[k]=j,R.addEventListener("dispose",I)),M=j}if(M.visible=R.visible,M.wireframe=R.wireframe,b===vi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=P}return M}function y(C,R,P,b,M){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===vi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let k=t.update(C),X=C.material;if(Array.isArray(X)){let j=k.groups;for(let Z=0,ft=j.length;Z<ft;Z++){let Y=j[Z],Tt=X[Y.materialIndex];if(Tt&&Tt.visible){let Ft=v(C,Tt,b,M);C.onBeforeShadow(n,C,R,P,k,Ft,Y),n.renderBufferDirect(P,null,k,Ft,C,Y),C.onAfterShadow(n,C,R,P,k,Ft,Y)}}}else if(X.visible){let j=v(C,X,b,M);C.onBeforeShadow(n,C,R,P,k,j,null),n.renderBufferDirect(P,null,k,j,C,null),C.onAfterShadow(n,C,R,P,k,j,null)}}let z=C.children;for(let k=0,X=z.length;k<X;k++)y(z[k],R,P,b,M)}function I(C){C.target.removeEventListener("dispose",I);for(let P in c){let b=c[P],M=C.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Sg={[Vl]:Wl,[Xl]:Zl,[ql]:Jl,[oo]:Yl,[Wl]:Vl,[Zl]:Xl,[Jl]:ql,[Yl]:oo};function _g(n,t){function e(){let H=!1,vt=new Ie,q=null,Q=new Ie(0,0,0,0);return{setMask:function(Rt){q!==Rt&&!H&&(n.colorMask(Rt,Rt,Rt,Rt),q=Rt)},setLocked:function(Rt){H=Rt},setClear:function(Rt,bt,jt,qe,pn){pn===!0&&(Rt*=qe,bt*=qe,jt*=qe),vt.set(Rt,bt,jt,qe),Q.equals(vt)===!1&&(n.clearColor(Rt,bt,jt,qe),Q.copy(vt))},reset:function(){H=!1,q=null,Q.set(-1,0,0,0)}}}function i(){let H=!1,vt=!1,q=null,Q=null,Rt=null;return{setReversed:function(bt){if(vt!==bt){let jt=t.get("EXT_clip_control");vt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let qe=Rt;Rt=null,this.setClear(qe)}vt=bt},getReversed:function(){return vt},setTest:function(bt){bt?Mt(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(bt){q!==bt&&!H&&(n.depthMask(bt),q=bt)},setFunc:function(bt){if(vt&&(bt=Sg[bt]),Q!==bt){switch(bt){case Vl:n.depthFunc(n.NEVER);break;case Wl:n.depthFunc(n.ALWAYS);break;case Xl:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case ql:n.depthFunc(n.EQUAL);break;case Yl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=bt}},setLocked:function(bt){H=bt},setClear:function(bt){Rt!==bt&&(vt&&(bt=1-bt),n.clearDepth(bt),Rt=bt)},reset:function(){H=!1,q=null,Q=null,Rt=null,vt=!1}}}function s(){let H=!1,vt=null,q=null,Q=null,Rt=null,bt=null,jt=null,qe=null,pn=null;return{setTest:function(Ce){H||(Ce?Mt(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Ce){vt!==Ce&&!H&&(n.stencilMask(Ce),vt=Ce)},setFunc:function(Ce,Yn,ui){(q!==Ce||Q!==Yn||Rt!==ui)&&(n.stencilFunc(Ce,Yn,ui),q=Ce,Q=Yn,Rt=ui)},setOp:function(Ce,Yn,ui){(bt!==Ce||jt!==Yn||qe!==ui)&&(n.stencilOp(Ce,Yn,ui),bt=Ce,jt=Yn,qe=ui)},setLocked:function(Ce){H=Ce},setClear:function(Ce){pn!==Ce&&(n.clearStencil(Ce),pn=Ce)},reset:function(){H=!1,vt=null,q=null,Q=null,Rt=null,bt=null,jt=null,qe=null,pn=null}}}let o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,E=!1,m=null,u=null,A=null,v=null,y=null,I=null,C=null,R=new et(0,0,0),P=0,b=!1,M=null,L=null,z=null,k=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ft=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=ft>=1):Y.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=ft>=2);let Tt=null,Ft={},Nt=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),Le=new Ie().fromArray(Nt),$=new Ie().fromArray(se);function ut(H,vt,q,Q){let Rt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(H,bt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<q;jt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(vt+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return bt}let Bt={};Bt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Mt(n.DEPTH_TEST),r.setFunc(oo),de(!1),fe(lh),Mt(n.CULL_FACE),N(ai);function Mt(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Yt(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Kt(H,vt){return d[H]!==vt?(n.bindFramebuffer(H,vt),d[H]=vt,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=vt),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function oe(H,vt){let q=p,Q=!1;if(H){q=f.get(vt),q===void 0&&(q=[],f.set(vt,q));let Rt=H.textures;if(q.length!==Rt.length||q[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,jt=Rt.length;bt<jt;bt++)q[bt]=n.COLOR_ATTACHMENT0+bt;q.length=Rt.length,Q=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,Q=!0);Q&&n.drawBuffers(q)}function Ge(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let me={[hs]:n.FUNC_ADD,[eu]:n.FUNC_SUBTRACT,[nu]:n.FUNC_REVERSE_SUBTRACT};me[iu]=n.MIN,me[su]=n.MAX;let Ze={[ou]:n.ZERO,[ru]:n.ONE,[au]:n.SRC_COLOR,[kl]:n.SRC_ALPHA,[uu]:n.SRC_ALPHA_SATURATE,[du]:n.DST_COLOR,[cu]:n.DST_ALPHA,[lu]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[fu]:n.ONE_MINUS_DST_COLOR,[hu]:n.ONE_MINUS_DST_ALPHA,[pu]:n.CONSTANT_COLOR,[mu]:n.ONE_MINUS_CONSTANT_COLOR,[gu]:n.CONSTANT_ALPHA,[Eu]:n.ONE_MINUS_CONSTANT_ALPHA};function N(H,vt,q,Q,Rt,bt,jt,qe,pn,Ce){if(H===ai){E===!0&&(Yt(n.BLEND),E=!1);return}if(E===!1&&(Mt(n.BLEND),E=!0),H!==tu){if(H!==m||Ce!==b){if((u!==hs||y!==hs)&&(n.blendEquation(n.FUNC_ADD),u=hs,y=hs),Ce)switch(H){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tn:n.blendFunc(n.ONE,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,v=null,I=null,C=null,R.set(0,0,0),P=0,m=H,b=Ce}return}Rt=Rt||vt,bt=bt||q,jt=jt||Q,(vt!==u||Rt!==y)&&(n.blendEquationSeparate(me[vt],me[Rt]),u=vt,y=Rt),(q!==A||Q!==v||bt!==I||jt!==C)&&(n.blendFuncSeparate(Ze[q],Ze[Q],Ze[bt],Ze[jt]),A=q,v=Q,I=bt,C=jt),(qe.equals(R)===!1||pn!==P)&&(n.blendColor(qe.r,qe.g,qe.b,pn),R.copy(qe),P=pn),m=H,b=!1}function zn(H,vt){H.side===Te?Yt(n.CULL_FACE):Mt(n.CULL_FACE);let q=H.side===ln;vt&&(q=!q),de(q),H.blending===Vi&&H.transparent===!1?N(ai):N(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);let Q=H.stencilWrite;a.setTest(Q),Q&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(H){M!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),M=H)}function fe(H){H!==Qf?(Mt(n.CULL_FACE),H!==L&&(H===lh?n.cullFace(n.BACK):H===jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),L=H}function Xt(H){H!==z&&(Z&&n.lineWidth(H),z=H)}function Be(H,vt,q){H?(Mt(n.POLYGON_OFFSET_FILL),(k!==vt||X!==q)&&(n.polygonOffset(vt,q),k=vt,X=q)):Yt(n.POLYGON_OFFSET_FILL)}function kt(H){H?Mt(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function F(H){H===void 0&&(H=n.TEXTURE0+j-1),Tt!==H&&(n.activeTexture(H),Tt=H)}function S(H,vt,q){q===void 0&&(Tt===null?q=n.TEXTURE0+j-1:q=Tt);let Q=Ft[q];Q===void 0&&(Q={type:void 0,texture:void 0},Ft[q]=Q),(Q.type!==H||Q.texture!==vt)&&(Tt!==q&&(n.activeTexture(q),Tt=q),n.bindTexture(H,vt||Bt[H]),Q.type=H,Q.texture=vt)}function G(){let H=Ft[Tt];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Zt(H){Le.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Le.copy(H))}function Dt(H){$.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),$.copy(H))}function ue(H,vt){let q=c.get(vt);q===void 0&&(q=new WeakMap,c.set(vt,q));let Q=q.get(H);Q===void 0&&(Q=n.getUniformBlockIndex(vt,H.name),q.set(H,Q))}function ne(H,vt){let Q=c.get(vt).get(H);l.get(vt)!==Q&&(n.uniformBlockBinding(vt,Q,H.__bindingPointIndex),l.set(vt,Q))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Tt=null,Ft={},d={},f=new WeakMap,p=[],g=null,E=!1,m=null,u=null,A=null,v=null,y=null,I=null,C=null,R=new et(0,0,0),P=0,b=!1,M=null,L=null,z=null,k=null,X=null,Le.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Mt,disable:Yt,bindFramebuffer:Kt,drawBuffers:oe,useProgram:Ge,setBlending:N,setMaterial:zn,setFlipSided:de,setCullFace:fe,setLineWidth:Xt,setPolygonOffset:Be,setScissorTest:kt,activeTexture:F,bindTexture:S,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:It,texImage3D:qt,updateUBOMapping:ue,uniformBlockBinding:ne,texStorage2D:ge,texStorage3D:lt,texSubImage2D:J,texSubImage3D:Ut,compressedTexSubImage2D:St,compressedTexSubImage3D:Pt,scissor:Zt,viewport:Dt,reset:xe}}function od(n,t,e,i){let s=bg(i);switch(e){case wd:return n*t;case Cd:return n*t;case Fd:return n*t*2;case g0:return n*t/s.components*s.byteLength;case E0:return n*t/s.components*s.byteLength;case Pd:return n*t*2/s.components*s.byteLength;case y0:return n*t*2/s.components*s.byteLength;case Rd:return n*t*3/s.components*s.byteLength;case Qn:return n*t*4/s.components*s.byteLength;case A0:return n*t*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(n,16)*Math.max(t,8)/4;case jl:case ec:return Math.max(n,8)*Math.max(t,8)/2;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $r:case vc:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Id:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(n){switch(n){case bi:case Sd:return{byteLength:1,components:1};case Yo:case _d:case wn:return{byteLength:2,components:1};case p0:case m0:return{byteLength:2,components:4};case wi:case u0:case ri:return{byteLength:4,components:1};case bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function wg(n,t,e,i,s,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,S){return p?new OffscreenCanvas(F,S):ta("canvas")}function E(F,S,G){let K=1,tt=kt(F);if((tt.width>G||tt.height>G)&&(K=G/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let J=Math.floor(K*tt.width),Ut=Math.floor(K*tt.height);d===void 0&&(d=g(J,Ut));let St=S?g(J,Ut):d;return St.width=J,St.height=Ut,St.getContext("2d").drawImage(F,0,0,J,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+Ut+")."),St}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),F;return F}function m(F){return F.generateMipmaps}function u(F){n.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,S,G,K,tt=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let J=S;if(S===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),S===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),S===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),S===n.RGBA){let Ut=tt?Ca:Ee.getTransfer(K);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Ut===Fe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(F,S){let G;return F?S===null||S===wi||S===lo?G=n.DEPTH24_STENCIL8:S===ri?G=n.DEPTH32F_STENCIL8:S===Yo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wi||S===lo?G=n.DEPTH_COMPONENT24:S===ri?G=n.DEPTH_COMPONENT32F:S===Yo&&(G=n.DEPTH_COMPONENT16),G}function I(F,S){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Bn&&F.minFilter!==oi?Math.log2(Math.max(S.width,S.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?S.mipmaps.length:1}function C(F){let S=F.target;S.removeEventListener("dispose",C),P(S),S.isVideoTexture&&h.delete(S)}function R(F){let S=F.target;S.removeEventListener("dispose",R),M(S)}function P(F){let S=i.get(F);if(S.__webglInit===void 0)return;let G=F.source,K=f.get(G);if(K){let tt=K[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(F),Object.keys(K).length===0&&f.delete(G)}i.remove(F)}function b(F){let S=i.get(F);n.deleteTexture(S.__webglTexture);let G=F.source,K=f.get(G);delete K[S.__cacheKey],r.memory.textures--}function M(F){let S=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let tt=0;tt<S.__webglFramebuffer[K].length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[K][tt]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=F.textures;for(let K=0,tt=G.length;K<tt;K++){let J=i.get(G[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),r.memory.textures--),i.remove(G[K])}i.remove(F)}let L=0;function z(){L=0}function k(){let F=L;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),L+=1,F}function X(F){let S=[];return S.push(F.wrapS),S.push(F.wrapT),S.push(F.wrapR||0),S.push(F.magFilter),S.push(F.minFilter),S.push(F.anisotropy),S.push(F.internalFormat),S.push(F.format),S.push(F.type),S.push(F.generateMipmaps),S.push(F.premultiplyAlpha),S.push(F.flipY),S.push(F.unpackAlignment),S.push(F.colorSpace),S.join()}function j(F,S){let G=i.get(F);if(F.isVideoTexture&&Xt(F),F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){let K=F.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,F,S);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function Z(F,S){let G=i.get(F);if(F.version>0&&G.__version!==F.version){$(G,F,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function ft(F,S){let G=i.get(F);if(F.version>0&&G.__version!==F.version){$(G,F,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function Y(F,S){let G=i.get(F);if(F.version>0&&G.__version!==F.version){ut(G,F,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let Tt={[Ye]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[Ql]:n.MIRRORED_REPEAT},Ft={[Bn]:n.NEAREST,[Ru]:n.NEAREST_MIPMAP_NEAREST,[mr]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},Nt={[Pu]:n.NEVER,[Bu]:n.ALWAYS,[Iu]:n.LESS,[Ld]:n.LEQUAL,[Du]:n.EQUAL,[Hu]:n.GEQUAL,[Lu]:n.GREATER,[xu]:n.NOTEQUAL};function se(F,S){if(S.type===ri&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===oi||S.magFilter===ol||S.magFilter===mr||S.magFilter===us||S.minFilter===oi||S.minFilter===ol||S.minFilter===mr||S.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Tt[S.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Tt[S.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Tt[S.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Ft[S.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Ft[S.minFilter]),S.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bn||S.minFilter!==mr&&S.minFilter!==us||S.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Le(F,S){let G=!1;F.__webglInit===void 0&&(F.__webglInit=!0,S.addEventListener("dispose",C));let K=S.source,tt=f.get(K);tt===void 0&&(tt={},f.set(K,tt));let J=X(S);if(J!==F.__cacheKey){tt[J]===void 0&&(tt[J]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,G=!0),tt[J].usedTimes++;let Ut=tt[F.__cacheKey];Ut!==void 0&&(tt[F.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(S)),F.__cacheKey=J,F.__webglTexture=tt[J].texture}return G}function $(F,S,G){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let tt=Le(F,S),J=S.source;e.bindTexture(K,F.__webglTexture,n.TEXTURE0+G);let Ut=i.get(J);if(J.version!==Ut.__version||tt===!0){e.activeTexture(n.TEXTURE0+G);let St=Ee.getPrimaries(Ee.workingColorSpace),Pt=S.colorSpace===ki?null:Ee.getPrimaries(S.colorSpace),ge=S.colorSpace===ki||St===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let lt=E(S.image,!1,s.maxTextureSize);lt=Be(S,lt);let It=o.convert(S.format,S.colorSpace),qt=o.convert(S.type),Zt=v(S.internalFormat,It,qt,S.colorSpace,S.isVideoTexture);se(K,S);let Dt,ue=S.mipmaps,ne=S.isVideoTexture!==!0,xe=Ut.__version===void 0||tt===!0,H=J.dataReady,vt=I(S,lt);if(S.isDepthTexture)Zt=y(S.format===co,S.type),xe&&(ne?e.texStorage2D(n.TEXTURE_2D,1,Zt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Zt,lt.width,lt.height,0,It,qt,null));else if(S.isDataTexture)if(ue.length>0){ne&&xe&&e.texStorage2D(n.TEXTURE_2D,vt,Zt,ue[0].width,ue[0].height);for(let q=0,Q=ue.length;q<Q;q++)Dt=ue[q],ne?H&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Dt.width,Dt.height,It,qt,Dt.data):e.texImage2D(n.TEXTURE_2D,q,Zt,Dt.width,Dt.height,0,It,qt,Dt.data);S.generateMipmaps=!1}else ne?(xe&&e.texStorage2D(n.TEXTURE_2D,vt,Zt,lt.width,lt.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,It,qt,lt.data)):e.texImage2D(n.TEXTURE_2D,0,Zt,lt.width,lt.height,0,It,qt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ne&&xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Zt,ue[0].width,ue[0].height,lt.depth);for(let q=0,Q=ue.length;q<Q;q++)if(Dt=ue[q],S.format!==Qn)if(It!==null)if(ne){if(H)if(S.layerUpdates.size>0){let Rt=od(Dt.width,Dt.height,S.format,S.type);for(let bt of S.layerUpdates){let jt=Dt.data.subarray(bt*Rt/Dt.data.BYTES_PER_ELEMENT,(bt+1)*Rt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,bt,Dt.width,Dt.height,1,It,jt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Dt.width,Dt.height,lt.depth,It,Dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Zt,Dt.width,Dt.height,lt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Dt.width,Dt.height,lt.depth,It,qt,Dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,Zt,Dt.width,Dt.height,lt.depth,0,It,qt,Dt.data)}else{ne&&xe&&e.texStorage2D(n.TEXTURE_2D,vt,Zt,ue[0].width,ue[0].height);for(let q=0,Q=ue.length;q<Q;q++)Dt=ue[q],S.format!==Qn?It!==null?ne?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Dt.width,Dt.height,It,Dt.data):e.compressedTexImage2D(n.TEXTURE_2D,q,Zt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?H&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Dt.width,Dt.height,It,qt,Dt.data):e.texImage2D(n.TEXTURE_2D,q,Zt,Dt.width,Dt.height,0,It,qt,Dt.data)}else if(S.isDataArrayTexture)if(ne){if(xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Zt,lt.width,lt.height,lt.depth),H)if(S.layerUpdates.size>0){let q=od(lt.width,lt.height,S.format,S.type);for(let Q of S.layerUpdates){let Rt=lt.data.subarray(Q*q/lt.data.BYTES_PER_ELEMENT,(Q+1)*q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,lt.width,lt.height,1,It,qt,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,It,qt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Zt,lt.width,lt.height,lt.depth,0,It,qt,lt.data);else if(S.isData3DTexture)ne?(xe&&e.texStorage3D(n.TEXTURE_3D,vt,Zt,lt.width,lt.height,lt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,It,qt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Zt,lt.width,lt.height,lt.depth,0,It,qt,lt.data);else if(S.isFramebufferTexture){if(xe)if(ne)e.texStorage2D(n.TEXTURE_2D,vt,Zt,lt.width,lt.height);else{let q=lt.width,Q=lt.height;for(let Rt=0;Rt<vt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Zt,q,Q,0,It,qt,null),q>>=1,Q>>=1}}else if(ue.length>0){if(ne&&xe){let q=kt(ue[0]);e.texStorage2D(n.TEXTURE_2D,vt,Zt,q.width,q.height)}for(let q=0,Q=ue.length;q<Q;q++)Dt=ue[q],ne?H&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,It,qt,Dt):e.texImage2D(n.TEXTURE_2D,q,Zt,It,qt,Dt);S.generateMipmaps=!1}else if(ne){if(xe){let q=kt(lt);e.texStorage2D(n.TEXTURE_2D,vt,Zt,q.width,q.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,qt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Zt,It,qt,lt);m(S)&&u(K),Ut.__version=J.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function ut(F,S,G){if(S.image.length!==6)return;let K=Le(F,S),tt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+G);let J=i.get(tt);if(tt.version!==J.__version||K===!0){e.activeTexture(n.TEXTURE0+G);let Ut=Ee.getPrimaries(Ee.workingColorSpace),St=S.colorSpace===ki?null:Ee.getPrimaries(S.colorSpace),Pt=S.colorSpace===ki||Ut===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ge=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,It=[];for(let Q=0;Q<6;Q++)!ge&&!lt?It[Q]=E(S.image[Q],!0,s.maxCubemapSize):It[Q]=lt?S.image[Q].image:S.image[Q],It[Q]=Be(S,It[Q]);let qt=It[0],Zt=o.convert(S.format,S.colorSpace),Dt=o.convert(S.type),ue=v(S.internalFormat,Zt,Dt,S.colorSpace),ne=S.isVideoTexture!==!0,xe=J.__version===void 0||K===!0,H=tt.dataReady,vt=I(S,qt);se(n.TEXTURE_CUBE_MAP,S);let q;if(ge){ne&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,ue,qt.width,qt.height);for(let Q=0;Q<6;Q++){q=It[Q].mipmaps;for(let Rt=0;Rt<q.length;Rt++){let bt=q[Rt];S.format!==Qn?Zt!==null?ne?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt,0,0,bt.width,bt.height,Zt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt,ue,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt,0,0,bt.width,bt.height,Zt,Dt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt,ue,bt.width,bt.height,0,Zt,Dt,bt.data)}}}else{if(q=S.mipmaps,ne&&xe){q.length>0&&vt++;let Q=kt(It[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,ue,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(lt){ne?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It[Q].width,It[Q].height,Zt,Dt,It[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ue,It[Q].width,It[Q].height,0,Zt,Dt,It[Q].data);for(let Rt=0;Rt<q.length;Rt++){let jt=q[Rt].image[Q].image;ne?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt+1,0,0,jt.width,jt.height,Zt,Dt,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt+1,ue,jt.width,jt.height,0,Zt,Dt,jt.data)}}else{ne?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Zt,Dt,It[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ue,Zt,Dt,It[Q]);for(let Rt=0;Rt<q.length;Rt++){let bt=q[Rt];ne?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt+1,0,0,Zt,Dt,bt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt+1,ue,Zt,Dt,bt.image[Q])}}}m(S)&&u(n.TEXTURE_CUBE_MAP),J.__version=tt.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function Bt(F,S,G,K,tt,J){let Ut=o.convert(G.format,G.colorSpace),St=o.convert(G.type),Pt=v(G.internalFormat,Ut,St,G.colorSpace),ge=i.get(S),lt=i.get(G);if(lt.__renderTarget=S,!ge.__hasExternalTextures){let It=Math.max(1,S.width>>J),qt=Math.max(1,S.height>>J);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,Pt,It,qt,S.depth,0,Ut,St,null):e.texImage2D(tt,J,Pt,It,qt,0,Ut,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),fe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,tt,lt.__webglTexture,0,de(S)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,tt,lt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(F,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,F),S.depthBuffer){let K=S.depthTexture,tt=K&&K.isDepthTexture?K.type:null,J=y(S.stencilBuffer,tt),Ut=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=de(S);fe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,J,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,F)}else{let K=S.textures;for(let tt=0;tt<K.length;tt++){let J=K[tt],Ut=o.convert(J.format,J.colorSpace),St=o.convert(J.type),Pt=v(J.internalFormat,Ut,St,J.colorSpace),ge=de(S);G&&fe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Pt,S.width,S.height):fe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,Pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(F,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let tt=K.__webglTexture,J=de(S);if(S.depthTexture.format===no)fe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(S.depthTexture.format===co)fe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Kt(F){let S=i.get(F),G=F.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==F.depthTexture){let K=F.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=K}if(F.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Yt(S.__webglFramebuffer,F)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),Mt(S.__webglDepthbuffer[K],F,!1);else{let tt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Mt(S.__webglDepthbuffer,F,!1);else{let K=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(F,S,G){let K=i.get(F);S!==void 0&&Bt(K.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Kt(F)}function Ge(F){let S=F.texture,G=i.get(F),K=i.get(S);F.addEventListener("dispose",R);let tt=F.textures,J=F.isWebGLCubeRenderTarget===!0,Ut=tt.length>1;if(Ut||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,r.memory.textures++),J){G.__webglFramebuffer=[];for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[St]=[];for(let Pt=0;Pt<S.mipmaps.length;Pt++)G.__webglFramebuffer[St][Pt]=n.createFramebuffer()}else G.__webglFramebuffer[St]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let St=0;St<S.mipmaps.length;St++)G.__webglFramebuffer[St]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let St=0,Pt=tt.length;St<Pt;St++){let ge=i.get(tt[St]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),r.memory.textures++)}if(F.samples>0&&fe(F)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let St=0;St<tt.length;St++){let Pt=tt[St];G.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[St]);let ge=o.convert(Pt.format,Pt.colorSpace),lt=o.convert(Pt.type),It=v(Pt.internalFormat,ge,lt,Pt.colorSpace,F.isXRRenderTarget===!0),qt=de(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,It,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,G.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(G.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),se(n.TEXTURE_CUBE_MAP,S);for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)Bt(G.__webglFramebuffer[St][Pt],F,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt);else Bt(G.__webglFramebuffer[St],F,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(S)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let St=0,Pt=tt.length;St<Pt;St++){let ge=tt[St],lt=i.get(ge);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),se(n.TEXTURE_2D,ge),Bt(G.__webglFramebuffer,F,ge,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),m(ge)&&u(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(St=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,K.__webglTexture),se(St,S),S.mipmaps&&S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)Bt(G.__webglFramebuffer[Pt],F,S,n.COLOR_ATTACHMENT0,St,Pt);else Bt(G.__webglFramebuffer,F,S,n.COLOR_ATTACHMENT0,St,0);m(S)&&u(St),e.unbindTexture()}F.depthBuffer&&Kt(F)}function me(F){let S=F.textures;for(let G=0,K=S.length;G<K;G++){let tt=S[G];if(m(tt)){let J=A(F),Ut=i.get(tt).__webglTexture;e.bindTexture(J,Ut),u(J),e.unbindTexture()}}}let Ze=[],N=[];function zn(F){if(F.samples>0){if(fe(F)===!1){let S=F.textures,G=F.width,K=F.height,tt=n.COLOR_BUFFER_BIT,J=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(F),St=S.length>1;if(St)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);let ge=i.get(S[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,tt,n.NEAREST),l===!0&&(Ze.length=0,N.length=0,Ze.push(n.COLOR_ATTACHMENT0+Pt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Ze.push(J),N.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);let ge=i.get(S[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,ge,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let S=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function de(F){return Math.min(s.maxSamples,F.samples)}function fe(F){let S=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xt(F){let S=r.render.frame;h.get(F)!==S&&(h.set(F,S),F.update())}function Be(F,S){let G=F.colorSpace,K=F.format,tt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||G!==$i&&G!==ki&&(Ee.getTransfer(G)===Fe?(K!==Qn||tt!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function kt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=ft,this.setTextureCube=Y,this.rebindTextures=oe,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=zn,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=fe}function Rg(n,t){function e(i,s=ki){let o,r=Ee.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===p0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===m0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return n.BYTE;if(i===_d)return n.SHORT;if(i===Yo)return n.UNSIGNED_SHORT;if(i===u0)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===wn)return n.HALF_FLOAT;if(i===wd)return n.ALPHA;if(i===Rd)return n.RGB;if(i===Qn)return n.RGBA;if(i===Cd)return n.LUMINANCE;if(i===Fd)return n.LUMINANCE_ALPHA;if(i===no)return n.DEPTH_COMPONENT;if(i===co)return n.DEPTH_STENCIL;if(i===g0)return n.RED;if(i===E0)return n.RED_INTEGER;if(i===Pd)return n.RG;if(i===y0)return n.RG_INTEGER;if(i===A0)return n.RGBA_INTEGER;if(i===qr||i===Yr||i===Zr||i===Jr)if(r===Fe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===qr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===qr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===tc||i===ec||i===nc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===jl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===oc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ic||i===sc)return r===Fe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===oc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===ac||i===lc||i===cc||i===hc||i===dc||i===fc||i===uc||i===pc||i===mc||i===gc||i===Ec||i===yc||i===Ac)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===rc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yc)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return r===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$r||i===vc||i===Tc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===$r)return r===Fe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Id||i===Mc||i===Sc||i===_c)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===$r)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Nc=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},st=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let E of t.hand.values()){let m=e.getJointPose(E,i),u=this._getHandJoint(c,E);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new st;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new bn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new hn({vertexShader:Fg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new x(new ot(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends Xi{constructor(t,e){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,E=new zc,m=e.getContextAttributes(),u=null,A=null,v=[],y=[],I=new at,C=null,R=new fn;R.viewport=new Ie;let P=new fn;P.viewport=new Ie;let b=[R,P],M=new Nc,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=v[$];return ut===void 0&&(ut=new Vo,v[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=v[$];return ut===void 0&&(ut=new Vo,v[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=v[$];return ut===void 0&&(ut=new Vo,v[$]=ut),ut.getHandSpace()};function k($){let ut=y.indexOf($.inputSource);if(ut===-1)return;let Bt=v[ut];Bt!==void 0&&(Bt.update($.inputSource,$.frame,c||r),Bt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let $=0;$<v.length;$++){let ut=y[$];ut!==null&&(y[$]=null,v[$].disconnect(ut))}L=null,z=null,E.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,A=null,Le.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new cn(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,Bt=null,Mt=null;m.depth&&(Mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?co:no,Bt=m.stencil?lo:wi);let Yt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new cn(f.textureWidth,f.textureHeight,{format:Qn,type:bi,depthTexture:new uo(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function j($){for(let ut=0;ut<$.removed.length;ut++){let Bt=$.removed[ut],Mt=y.indexOf(Bt);Mt>=0&&(y[Mt]=null,v[Mt].disconnect(Bt))}for(let ut=0;ut<$.added.length;ut++){let Bt=$.added[ut],Mt=y.indexOf(Bt);if(Mt===-1){for(let Kt=0;Kt<v.length;Kt++)if(Kt>=y.length){y.push(Bt),Mt=Kt;break}else if(y[Kt]===null){y[Kt]=Bt,Mt=Kt;break}if(Mt===-1)break}let Yt=v[Mt];Yt&&Yt.connect(Bt)}}let Z=new D,ft=new D;function Y($,ut,Bt){Z.setFromMatrixPosition(ut.matrixWorld),ft.setFromMatrixPosition(Bt.matrixWorld);let Mt=Z.distanceTo(ft),Yt=ut.projectionMatrix.elements,Kt=Bt.projectionMatrix.elements,oe=Yt[14]/(Yt[10]-1),Ge=Yt[14]/(Yt[10]+1),me=(Yt[9]+1)/Yt[5],Ze=(Yt[9]-1)/Yt[5],N=(Yt[8]-1)/Yt[0],zn=(Kt[8]+1)/Kt[0],de=oe*N,fe=oe*zn,Xt=Mt/(-N+zn),Be=Xt*-N;if(ut.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Be),$.translateZ(Xt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Yt[10]===-1)$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let kt=oe+Xt,F=Ge+Xt,S=de-Be,G=fe+(Mt-Be),K=me*Ge/F*kt,tt=Ze*Ge/F*kt;$.projectionMatrix.makePerspective(S,G,K,tt,kt,F),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Tt($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ut=$.near,Bt=$.far;E.texture!==null&&(E.depthNear>0&&(ut=E.depthNear),E.depthFar>0&&(Bt=E.depthFar)),M.near=P.near=R.near=ut,M.far=P.far=R.far=Bt,(L!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,z=M.far),R.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,M.layers.mask=R.layers.mask|P.layers.mask;let Mt=$.parent,Yt=M.cameras;Tt(M,Mt);for(let Kt=0;Kt<Yt.length;Kt++)Tt(Yt[Kt],Mt);Yt.length===2?Y(M,R,P):M.projectionMatrix.copy(R.projectionMatrix),Ft($,M,Mt)};function Ft($,ut,Bt){Bt===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(Bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=jr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(M)};let Nt=null;function se($,ut){if(h=ut.getViewerPose(c||r),g=ut,h!==null){let Bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let Mt=!1;Bt.length!==M.cameras.length&&(M.cameras.length=0,Mt=!0);for(let Kt=0;Kt<Bt.length;Kt++){let oe=Bt[Kt],Ge=null;if(p!==null)Ge=p.getViewport(oe);else{let Ze=d.getViewSubImage(f,oe);Ge=Ze.viewport,Kt===0&&(t.setRenderTargetTextures(A,Ze.colorTexture,f.ignoreDepthValues?void 0:Ze.depthStencilTexture),t.setRenderTarget(A))}let me=b[Kt];me===void 0&&(me=new fn,me.layers.enable(Kt),me.viewport=new Ie,b[Kt]=me),me.matrix.fromArray(oe.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(oe.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Kt===0&&(M.matrix.copy(me.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Mt===!0&&M.cameras.push(me)}let Yt=s.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){let Kt=d.getDepthInformation(Bt[0]);Kt&&Kt.isValid&&Kt.texture&&E.init(t,Kt,s.renderState)}}for(let Bt=0;Bt<v.length;Bt++){let Mt=y[Bt],Yt=v[Bt];Mt!==null&&Yt!==void 0&&Yt.update(Mt,ut,c||r)}Nt&&Nt($,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),g=null}let Le=new Ud;Le.setAnimationLoop(se),this.setAnimationLoop=function($){Nt=$},this.dispose=function(){}}},ls=new ci,Ig=new De;function Dg(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Bd(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,A,v,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(m,u):u.isMeshToonMaterial?(o(m,u),d(m,u)):u.isMeshPhongMaterial?(o(m,u),h(m,u)):u.isMeshStandardMaterial?(o(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(o(m,u),g(m,u)):u.isMeshDepthMaterial?o(m,u):u.isMeshDistanceMaterial?(o(m,u),E(m,u)):u.isMeshNormalMaterial?o(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,A,v):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===ln&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===ln&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let A=t.get(u),v=A.envMap,y=A.envMapRotation;v&&(m.envMap.value=v,ls.copy(y),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(ls)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,A,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*A,m.scale.value=v*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,A){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ln&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function E(m,u){let A=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lg(n,t,e,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,v){let y=v.program;i.uniformBlockBinding(A,y)}function c(A,v){let y=s[A.id];y===void 0&&(g(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",m));let I=v.program;i.updateUBOMapping(A,I);let C=t.render.frame;o[A.id]!==C&&(f(A),o[A.id]=C)}function h(A){let v=d();A.__bindingPointIndex=v;let y=n.createBuffer(),I=A.__size,C=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function d(){for(let A=0;A<a;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let v=s[A.id],y=A.uniforms,I=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,R=y.length;C<R;C++){let P=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,M=P.length;b<M;b++){let L=P[b];if(p(L,C,b,I)===!0){let z=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],X=0;for(let j=0;j<k.length;j++){let Z=k[j],ft=E(Z);typeof Z=="number"||typeof Z=="boolean"?(L.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,z+X,L.__data)):Z.isMatrix3?(L.__data[0]=Z.elements[0],L.__data[1]=Z.elements[1],L.__data[2]=Z.elements[2],L.__data[3]=0,L.__data[4]=Z.elements[3],L.__data[5]=Z.elements[4],L.__data[6]=Z.elements[5],L.__data[7]=0,L.__data[8]=Z.elements[6],L.__data[9]=Z.elements[7],L.__data[10]=Z.elements[8],L.__data[11]=0):(Z.toArray(L.__data,X),X+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,v,y,I){let C=A.value,R=v+"_"+y;if(I[R]===void 0)return typeof C=="number"||typeof C=="boolean"?I[R]=C:I[R]=C.clone(),!0;{let P=I[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return I[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(A){let v=A.uniforms,y=0,I=16;for(let R=0,P=v.length;R<P;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,L=b.length;M<L;M++){let z=b[M],k=Array.isArray(z.value)?z.value:[z.value];for(let X=0,j=k.length;X<j;X++){let Z=k[X],ft=E(Z),Y=y%I,Tt=Y%ft.boundary,Ft=Y+Tt;y+=Tt,Ft!==0&&I-Ft<ft.storage&&(y+=I-Ft),z.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=ft.storage}}}let C=y%I;return C>0&&(y+=I-C),A.__size=y,A.__cache={},this}function E(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function m(A){let v=A.target;v.removeEventListener("dispose",m);let y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function u(){for(let A in s)n.deleteBuffer(s[A]);r=[],s={},o={}}return{bind:l,update:c,dispose:u}}var ha=class{constructor(t={}){let{canvas:e=Ou(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),E=new Int32Array(4),m=null,u=null,A=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=li,this.toneMappingExposure=1;let y=this,I=!1,C=0,R=0,P=null,b=-1,M=null,L=new Ie,z=new Ie,k=null,X=new et(0),j=0,Z=e.width,ft=e.height,Y=1,Tt=null,Ft=null,Nt=new Ie(0,0,Z,ft),se=new Ie(0,0,Z,ft),Le=!1,$=new Zo,ut=!1,Bt=!1,Mt=new De,Yt=new De,Kt=new D,oe=new Ie,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Ze(){return P===null?Y:1}let N=i;function zn(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${d0}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){let B="webgl2";if(N=zn(B,w),N===null)throw zn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let de,fe,Xt,Be,kt,F,S,G,K,tt,J,Ut,St,Pt,ge,lt,It,qt,Zt,Dt,ue,ne,xe,H;function vt(){de=new J2(N),de.init(),ne=new Rg(N,de),fe=new V2(N,de,t,ne),Xt=new _g(N,de),fe.reverseDepthBuffer&&f&&Xt.buffers.depth.setReversed(!0),Be=new Q2(N),kt=new dg,F=new wg(N,de,Xt,kt,fe,ne,Be),S=new X2(y),G=new Z2(y),K=new op(N),xe=new k2(N,K),tt=new $2(N,K,Be,xe),J=new tm(N,tt,K,Be),Zt=new j2(N,fe,F),lt=new W2(kt),Ut=new hg(y,S,G,de,fe,xe,lt),St=new Dg(y,kt),Pt=new ug,ge=new Ag(de),qt=new z2(y,S,G,Xt,J,p,l),It=new Mg(y,J,fe),H=new Lg(N,Be,fe,Xt),Dt=new G2(N,de,Be),ue=new K2(N,de,Be),Be.programs=Ut.programs,y.capabilities=fe,y.extensions=de,y.properties=kt,y.renderLists=Pt,y.shadowMap=It,y.state=Xt,y.info=Be}vt();let q=new kc(y,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=de.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=de.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(Z,ft,!1))},this.getSize=function(w){return w.set(Z,ft)},this.setSize=function(w,B,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=w,ft=B,e.width=Math.floor(w*Y),e.height=Math.floor(B*Y),V===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Z*Y,ft*Y).floor()},this.setDrawingBufferSize=function(w,B,V){Z=w,ft=B,Y=V,e.width=Math.floor(w*V),e.height=Math.floor(B*V),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Nt)},this.setViewport=function(w,B,V,W){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,B,V,W),Xt.viewport(L.copy(Nt).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(se)},this.setScissor=function(w,B,V,W){w.isVector4?se.set(w.x,w.y,w.z,w.w):se.set(w,B,V,W),Xt.scissor(z.copy(se).multiplyScalar(Y).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(w){Xt.setScissorTest(Le=w)},this.setOpaqueSort=function(w){Tt=w},this.setTransparentSort=function(w){Ft=w},this.getClearColor=function(w){return w.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(w=!0,B=!0,V=!0){let W=0;if(w){let U=!1;if(P!==null){let ct=P.texture.format;U=ct===A0||ct===y0||ct===E0}if(U){let ct=P.texture.type,wt=ct===bi||ct===wi||ct===Yo||ct===lo||ct===p0||ct===m0,Lt=qt.getClearColor(),xt=qt.getClearAlpha(),Jt=Lt.r,te=Lt.g,Ht=Lt.b;wt?(g[0]=Jt,g[1]=te,g[2]=Ht,g[3]=xt,N.clearBufferuiv(N.COLOR,0,g)):(E[0]=Jt,E[1]=te,E[2]=Ht,E[3]=xt,N.clearBufferiv(N.COLOR,0,E))}else W|=N.COLOR_BUFFER_BIT}B&&(W|=N.DEPTH_BUFFER_BIT),V&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Pt.dispose(),ge.dispose(),kt.dispose(),S.dispose(),G.dispose(),J.dispose(),xe.dispose(),H.dispose(),Ut.dispose(),q.dispose(),q.removeEventListener("sessionstart",th),q.removeEventListener("sessionend",eh),ns.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Be.autoReset,B=It.enabled,V=It.autoUpdate,W=It.needsUpdate,U=It.type;vt(),Be.autoReset=w,It.enabled=B,It.autoUpdate=V,It.needsUpdate=W,It.type=U}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function jt(w){let B=w.target;B.removeEventListener("dispose",jt),qe(B)}function qe(w){pn(w),kt.remove(w)}function pn(w){let B=kt.get(w).programs;B!==void 0&&(B.forEach(function(V){Ut.releaseProgram(V)}),w.isShaderMaterial&&Ut.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,V,W,U,ct){B===null&&(B=Ge);let wt=U.isMesh&&U.matrixWorld.determinant()<0,Lt=Jf(w,B,V,W,U);Xt.setMaterial(W,wt);let xt=V.index,Jt=1;if(W.wireframe===!0){if(xt=tt.getWireframeAttribute(V),xt===void 0)return;Jt=2}let te=V.drawRange,Ht=V.attributes.position,Ae=te.start*Jt,He=(te.start+te.count)*Jt;ct!==null&&(Ae=Math.max(Ae,ct.start*Jt),He=Math.min(He,(ct.start+ct.count)*Jt)),xt!==null?(Ae=Math.max(Ae,0),He=Math.min(He,xt.count)):Ht!=null&&(Ae=Math.max(Ae,0),He=Math.min(He,Ht.count));let Ue=He-Ae;if(Ue<0||Ue===1/0)return;xe.setup(U,W,Lt,V,xt);let _n,be=Dt;if(xt!==null&&(_n=K.get(xt),be=ue,be.setIndex(_n)),U.isMesh)W.wireframe===!0?(Xt.setLineWidth(W.wireframeLinewidth*Ze()),be.setMode(N.LINES)):be.setMode(N.TRIANGLES);else if(U.isLine){let Ot=W.linewidth;Ot===void 0&&(Ot=1),Xt.setLineWidth(Ot*Ze()),U.isLineSegments?be.setMode(N.LINES):U.isLineLoop?be.setMode(N.LINE_LOOP):be.setMode(N.LINE_STRIP)}else U.isPoints?be.setMode(N.POINTS):U.isSprite&&be.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)be.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))be.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ot=U._multiDrawStarts,pi=U._multiDrawCounts,we=U._multiDrawCount,Zn=xt?K.get(xt).bytesPerElement:1,xs=kt.get(W).currentProgram.getUniforms();for(let Ln=0;Ln<we;Ln++)xs.setValue(N,"_gl_DrawID",Ln),be.render(Ot[Ln]/Zn,pi[Ln])}else if(U.isInstancedMesh)be.renderInstances(Ae,Ue,U.count);else if(V.isInstancedBufferGeometry){let Ot=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,pi=Math.min(V.instanceCount,Ot);be.renderInstances(Ae,Ue,pi)}else be.render(Ae,Ue)};function Ce(w,B,V){w.transparent===!0&&w.side===Te&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,pr(w,B,V),w.side=Wi,w.needsUpdate=!0,pr(w,B,V),w.side=Te):pr(w,B,V)}this.compile=function(w,B,V=null){V===null&&(V=w),u=ge.get(V),u.init(B),v.push(u),V.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),w!==V&&w.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();let W=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ct=U.material;if(ct)if(Array.isArray(ct))for(let wt=0;wt<ct.length;wt++){let Lt=ct[wt];Ce(Lt,V,U),W.add(Lt)}else Ce(ct,V,U),W.add(ct)}),v.pop(),u=null,W},this.compileAsync=function(w,B,V=null){let W=this.compile(w,B,V);return new Promise(U=>{function ct(){if(W.forEach(function(wt){kt.get(wt).currentProgram.isReady()&&W.delete(wt)}),W.size===0){U(w);return}setTimeout(ct,10)}de.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Yn=null;function ui(w){Yn&&Yn(w)}function th(){ns.stop()}function eh(){ns.start()}let ns=new Ud;ns.setAnimationLoop(ui),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(w){Yn=w,q.setAnimationLoop(w),w===null?ns.stop():ns.start()},q.addEventListener("sessionstart",th),q.addEventListener("sessionend",eh),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,P),u=ge.get(w,v.length),u.init(B),v.push(u),Yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(Yt),Bt=this.localClippingEnabled,ut=lt.init(this.clippingPlanes,Bt),m=Pt.get(w,A.length),m.init(),A.push(m),q.enabled===!0&&q.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&sl(ct,B,-1/0,y.sortObjects)}sl(w,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Tt,Ft),me=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,me&&qt.addToRenderList(m,w),this.info.render.frame++,ut===!0&&lt.beginShadows();let V=u.state.shadowsArray;It.render(V,w,B),ut===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,U=m.transmissive;if(u.setupLights(),B.isArrayCamera){let ct=B.cameras;if(U.length>0)for(let wt=0,Lt=ct.length;wt<Lt;wt++){let xt=ct[wt];ih(W,U,w,xt)}me&&qt.render(w);for(let wt=0,Lt=ct.length;wt<Lt;wt++){let xt=ct[wt];nh(m,w,xt,xt.viewport)}}else U.length>0&&ih(W,U,w,B),me&&qt.render(w),nh(m,w,B);P!==null&&(F.updateMultisampleRenderTarget(P),F.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,B),xe.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(u=v[v.length-1],ut===!0&&lt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function sl(w,B,V,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){W&&oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Yt);let wt=J.update(w),Lt=w.material;Lt.visible&&m.push(w,wt,Lt,V,oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let wt=J.update(w),Lt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),oe.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),oe.copy(wt.boundingSphere.center)),oe.applyMatrix4(w.matrixWorld).applyMatrix4(Yt)),Array.isArray(Lt)){let xt=wt.groups;for(let Jt=0,te=xt.length;Jt<te;Jt++){let Ht=xt[Jt],Ae=Lt[Ht.materialIndex];Ae&&Ae.visible&&m.push(w,wt,Ae,V,oe.z,Ht)}}else Lt.visible&&m.push(w,wt,Lt,V,oe.z,null)}}let ct=w.children;for(let wt=0,Lt=ct.length;wt<Lt;wt++)sl(ct[wt],B,V,W)}function nh(w,B,V,W){let U=w.opaque,ct=w.transmissive,wt=w.transparent;u.setupLightsView(V),ut===!0&&lt.setGlobalState(y.clippingPlanes,V),W&&Xt.viewport(L.copy(W)),U.length>0&&ur(U,B,V),ct.length>0&&ur(ct,B,V),wt.length>0&&ur(wt,B,V),Xt.buffers.depth.setTest(!0),Xt.buffers.depth.setMask(!0),Xt.buffers.color.setMask(!0),Xt.setPolygonOffset(!1)}function ih(w,B,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?wn:bi,minFilter:us,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let ct=u.state.transmissionRenderTarget[W.id],wt=W.viewport||L;ct.setSize(wt.z,wt.w);let Lt=y.getRenderTarget();y.setRenderTarget(ct),y.getClearColor(X),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),me&&qt.render(V);let xt=y.toneMapping;y.toneMapping=li;let Jt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),ut===!0&&lt.setGlobalState(y.clippingPlanes,W),ur(w,V,W),F.updateMultisampleRenderTarget(ct),F.updateRenderTargetMipmap(ct),de.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ht=0,Ae=B.length;Ht<Ae;Ht++){let He=B[Ht],Ue=He.object,_n=He.geometry,be=He.material,Ot=He.group;if(be.side===Te&&Ue.layers.test(W.layers)){let pi=be.side;be.side=ln,be.needsUpdate=!0,sh(Ue,V,W,_n,be,Ot),be.side=pi,be.needsUpdate=!0,te=!0}}te===!0&&(F.updateMultisampleRenderTarget(ct),F.updateRenderTargetMipmap(ct))}y.setRenderTarget(Lt),y.setClearColor(X,j),Jt!==void 0&&(W.viewport=Jt),y.toneMapping=xt}function ur(w,B,V){let W=B.isScene===!0?B.overrideMaterial:null;for(let U=0,ct=w.length;U<ct;U++){let wt=w[U],Lt=wt.object,xt=wt.geometry,Jt=W===null?wt.material:W,te=wt.group;Lt.layers.test(V.layers)&&sh(Lt,B,V,xt,Jt,te)}}function sh(w,B,V,W,U,ct){w.onBeforeRender(y,B,V,W,U,ct),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(y,B,V,W,w,ct),U.transparent===!0&&U.side===Te&&U.forceSinglePass===!1?(U.side=ln,U.needsUpdate=!0,y.renderBufferDirect(V,B,W,U,w,ct),U.side=Wi,U.needsUpdate=!0,y.renderBufferDirect(V,B,W,U,w,ct),U.side=Te):y.renderBufferDirect(V,B,W,U,w,ct),w.onAfterRender(y,B,V,W,U,ct)}function pr(w,B,V){B.isScene!==!0&&(B=Ge);let W=kt.get(w),U=u.state.lights,ct=u.state.shadowsArray,wt=U.state.version,Lt=Ut.getParameters(w,U.state,ct,B,V),xt=Ut.getProgramCacheKey(Lt),Jt=W.programs;W.environment=w.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(w.isMeshStandardMaterial?G:S).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Jt===void 0&&(w.addEventListener("dispose",jt),Jt=new Map,W.programs=Jt);let te=Jt.get(xt);if(te!==void 0){if(W.currentProgram===te&&W.lightsStateVersion===wt)return rh(w,Lt),te}else Lt.uniforms=Ut.getUniforms(w),w.onBeforeCompile(Lt,y),te=Ut.acquireProgram(Lt,xt),Jt.set(xt,te),W.uniforms=Lt.uniforms;let Ht=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=lt.uniform),rh(w,Lt),W.needsLights=Kf(w),W.lightsStateVersion=wt,W.needsLights&&(Ht.ambientLightColor.value=U.state.ambient,Ht.lightProbe.value=U.state.probe,Ht.directionalLights.value=U.state.directional,Ht.directionalLightShadows.value=U.state.directionalShadow,Ht.spotLights.value=U.state.spot,Ht.spotLightShadows.value=U.state.spotShadow,Ht.rectAreaLights.value=U.state.rectArea,Ht.ltc_1.value=U.state.rectAreaLTC1,Ht.ltc_2.value=U.state.rectAreaLTC2,Ht.pointLights.value=U.state.point,Ht.pointLightShadows.value=U.state.pointShadow,Ht.hemisphereLights.value=U.state.hemi,Ht.directionalShadowMap.value=U.state.directionalShadowMap,Ht.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ht.spotShadowMap.value=U.state.spotShadowMap,Ht.spotLightMatrix.value=U.state.spotLightMatrix,Ht.spotLightMap.value=U.state.spotLightMap,Ht.pointShadowMap.value=U.state.pointShadowMap,Ht.pointShadowMatrix.value=U.state.pointShadowMatrix),W.currentProgram=te,W.uniformsList=null,te}function oh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=so.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function rh(w,B){let V=kt.get(w);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function Jf(w,B,V,W,U){B.isScene!==!0&&(B=Ge),F.resetTextureUnits();let ct=B.fog,wt=W.isMeshStandardMaterial?B.environment:null,Lt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$i,xt=(W.isMeshStandardMaterial?G:S).get(W.envMap||wt),Jt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,te=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ht=!!V.morphAttributes.position,Ae=!!V.morphAttributes.normal,He=!!V.morphAttributes.color,Ue=li;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ue=y.toneMapping);let _n=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,be=_n!==void 0?_n.length:0,Ot=kt.get(W),pi=u.state.lights;if(ut===!0&&(Bt===!0||w!==M)){let kn=w===M&&W.id===b;lt.setState(W,w,kn)}let we=!1;W.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==pi.state.version||Ot.outputColorSpace!==Lt||U.isBatchedMesh&&Ot.batching===!1||!U.isBatchedMesh&&Ot.batching===!0||U.isBatchedMesh&&Ot.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ot.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ot.instancing===!1||!U.isInstancedMesh&&Ot.instancing===!0||U.isSkinnedMesh&&Ot.skinning===!1||!U.isSkinnedMesh&&Ot.skinning===!0||U.isInstancedMesh&&Ot.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ot.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ot.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ot.instancingMorph===!1&&U.morphTexture!==null||Ot.envMap!==xt||W.fog===!0&&Ot.fog!==ct||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==lt.numPlanes||Ot.numIntersection!==lt.numIntersection)||Ot.vertexAlphas!==Jt||Ot.vertexTangents!==te||Ot.morphTargets!==Ht||Ot.morphNormals!==Ae||Ot.morphColors!==He||Ot.toneMapping!==Ue||Ot.morphTargetsCount!==be)&&(we=!0):(we=!0,Ot.__version=W.version);let Zn=Ot.currentProgram;we===!0&&(Zn=pr(W,B,U));let xs=!1,Ln=!1,Fo=!1,Oe=Zn.getUniforms(),ni=Ot.uniforms;if(Xt.useProgram(Zn.program)&&(xs=!0,Ln=!0,Fo=!0),W.id!==b&&(b=W.id,Ln=!0),xs||M!==w){Xt.buffers.depth.getReversed()?(Mt.copy(w.projectionMatrix),zu(Mt),ku(Mt),Oe.setValue(N,"projectionMatrix",Mt)):Oe.setValue(N,"projectionMatrix",w.projectionMatrix),Oe.setValue(N,"viewMatrix",w.matrixWorldInverse);let Li=Oe.map.cameraPosition;Li!==void 0&&Li.setValue(N,Kt.setFromMatrixPosition(w.matrixWorld)),fe.logarithmicDepthBuffer&&Oe.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Oe.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Ln=!0,Fo=!0)}if(U.isSkinnedMesh){Oe.setOptional(N,U,"bindMatrix"),Oe.setOptional(N,U,"bindMatrixInverse");let kn=U.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Oe.setValue(N,"boneTexture",kn.boneTexture,F))}U.isBatchedMesh&&(Oe.setOptional(N,U,"batchingTexture"),Oe.setValue(N,"batchingTexture",U._matricesTexture,F),Oe.setOptional(N,U,"batchingIdTexture"),Oe.setValue(N,"batchingIdTexture",U._indirectTexture,F),Oe.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&Oe.setValue(N,"batchingColorTexture",U._colorsTexture,F));let Po=V.morphAttributes;if((Po.position!==void 0||Po.normal!==void 0||Po.color!==void 0)&&Zt.update(U,V,Zn),(Ln||Ot.receiveShadow!==U.receiveShadow)&&(Ot.receiveShadow=U.receiveShadow,Oe.setValue(N,"receiveShadow",U.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ni.envMap.value=xt,ni.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(ni.envMapIntensity.value=B.environmentIntensity),Ln&&(Oe.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&$f(ni,Fo),ct&&W.fog===!0&&St.refreshFogUniforms(ni,ct),St.refreshMaterialUniforms(ni,W,Y,ft,u.state.transmissionRenderTarget[w.id]),so.upload(N,oh(Ot),ni,F)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(so.upload(N,oh(Ot),ni,F),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Oe.setValue(N,"center",U.center),Oe.setValue(N,"modelViewMatrix",U.modelViewMatrix),Oe.setValue(N,"normalMatrix",U.normalMatrix),Oe.setValue(N,"modelMatrix",U.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let kn=W.uniformsGroups;for(let Li=0,xi=kn.length;Li<xi;Li++){let ah=kn[Li];H.update(ah,Zn),H.bind(ah,Zn)}}return Zn}function $f(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Kf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,V){kt.get(w.texture).__webglTexture=B,kt.get(w.depthTexture).__webglTexture=V;let W=kt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let V=kt.get(w);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,V=0){P=w,C=B,R=V;let W=!0,U=null,ct=!1,wt=!1;if(w){let xt=kt.get(w);if(xt.__useDefaultFramebuffer!==void 0)Xt.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(xt.__webglFramebuffer===void 0)F.setupRenderTarget(w);else if(xt.__hasExternalTextures)F.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(xt.__boundDepthTexture!==Ht){if(Ht!==null&&kt.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(w)}}let Jt=w.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(wt=!0);let te=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(te[B])?U=te[B][V]:U=te[B],ct=!0):w.samples>0&&F.useMultisampledRTT(w)===!1?U=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(te)?U=te[V]:U=te,L.copy(w.viewport),z.copy(w.scissor),k=w.scissorTest}else L.copy(Nt).multiplyScalar(Y).floor(),z.copy(se).multiplyScalar(Y).floor(),k=Le;if(Xt.bindFramebuffer(N.FRAMEBUFFER,U)&&W&&Xt.drawBuffers(w,U),Xt.viewport(L),Xt.scissor(z),Xt.setScissorTest(k),ct){let xt=kt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,xt.__webglTexture,V)}else if(wt){let xt=kt.get(w.texture),Jt=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,V||0,Jt)}b=-1},this.readRenderTargetPixels=function(w,B,V,W,U,ct,wt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){Xt.bindFramebuffer(N.FRAMEBUFFER,Lt);try{let xt=w.texture,Jt=xt.format,te=xt.type;if(!fe.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&V>=0&&V<=w.height-U&&N.readPixels(B,V,W,U,ne.convert(Jt),ne.convert(te),ct)}finally{let xt=P!==null?kt.get(P).__webglFramebuffer:null;Xt.bindFramebuffer(N.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(w,B,V,W,U,ct,wt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){let xt=w.texture,Jt=xt.format,te=xt.type;if(!fe.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-W&&V>=0&&V<=w.height-U){Xt.bindFramebuffer(N.FRAMEBUFFER,Lt);let Ht=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ht),N.bufferData(N.PIXEL_PACK_BUFFER,ct.byteLength,N.STREAM_READ),N.readPixels(B,V,W,U,ne.convert(Jt),ne.convert(te),0);let Ae=P!==null?kt.get(P).__webglFramebuffer:null;Xt.bindFramebuffer(N.FRAMEBUFFER,Ae);let He=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Nu(N,He,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ht),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ct),N.deleteBuffer(Ht),N.deleteSync(He),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,V=0){w.isTexture!==!0&&(ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let W=Math.pow(2,-V),U=Math.floor(w.image.width*W),ct=Math.floor(w.image.height*W),wt=B!==null?B.x:0,Lt=B!==null?B.y:0;F.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,wt,Lt,U,ct),Xt.unbindTexture()},this.copyTextureToTexture=function(w,B,V=null,W=null,U=0){w.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],B=arguments[2],U=arguments[3]||0,V=null);let ct,wt,Lt,xt,Jt,te,Ht,Ae,He,Ue=w.isCompressedTexture?w.mipmaps[U]:w.image;V!==null?(ct=V.max.x-V.min.x,wt=V.max.y-V.min.y,Lt=V.isBox3?V.max.z-V.min.z:1,xt=V.min.x,Jt=V.min.y,te=V.isBox3?V.min.z:0):(ct=Ue.width,wt=Ue.height,Lt=Ue.depth||1,xt=0,Jt=0,te=0),W!==null?(Ht=W.x,Ae=W.y,He=W.z):(Ht=0,Ae=0,He=0);let _n=ne.convert(B.format),be=ne.convert(B.type),Ot;B.isData3DTexture?(F.setTexture3D(B,0),Ot=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(F.setTexture2DArray(B,0),Ot=N.TEXTURE_2D_ARRAY):(F.setTexture2D(B,0),Ot=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let pi=N.getParameter(N.UNPACK_ROW_LENGTH),we=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Zn=N.getParameter(N.UNPACK_SKIP_PIXELS),xs=N.getParameter(N.UNPACK_SKIP_ROWS),Ln=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ue.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ue.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,te);let Fo=w.isDataArrayTexture||w.isData3DTexture,Oe=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ni=kt.get(w),Po=kt.get(B),kn=kt.get(ni.__renderTarget),Li=kt.get(Po.__renderTarget);Xt.bindFramebuffer(N.READ_FRAMEBUFFER,kn.__webglFramebuffer),Xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let xi=0;xi<Lt;xi++)Fo&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,U,te+xi),w.isDepthTexture?(Oe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(B).__webglTexture,U,He+xi),N.blitFramebuffer(xt,Jt,ct,wt,Ht,Ae,ct,wt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Oe?N.copyTexSubImage3D(Ot,U,Ht,Ae,He+xi,xt,Jt,ct,wt):N.copyTexSubImage2D(Ot,U,Ht,Ae,He+xi,xt,Jt,ct,wt);Xt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Oe?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ot,U,Ht,Ae,He,ct,wt,Lt,_n,be,Ue.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ot,U,Ht,Ae,He,ct,wt,Lt,_n,Ue.data):N.texSubImage3D(Ot,U,Ht,Ae,He,ct,wt,Lt,_n,be,Ue):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,Ht,Ae,ct,wt,_n,be,Ue.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,Ht,Ae,Ue.width,Ue.height,_n,Ue.data):N.texSubImage2D(N.TEXTURE_2D,U,Ht,Ae,ct,wt,_n,be,Ue);N.pixelStorei(N.UNPACK_ROW_LENGTH,pi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Zn),N.pixelStorei(N.UNPACK_SKIP_ROWS,xs),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ln),U===0&&B.generateMipmaps&&N.generateMipmap(Ot),Xt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,V=null,W=null,U=0){return w.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],B=arguments[3],U=arguments[4]||0),ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,V,W,U)},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&F.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?F.setTextureCube(w,0):w.isData3DTexture?F.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?F.setTexture2DArray(w,0):F.setTexture2D(w,0),Xt.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,Xt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}},yt=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var da=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new D,fa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array),o=Pe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ps=class extends Ci{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Js,Ho=new D,$s=new D,Ks=new D,Qs=new at,Bo=new at,Gd=new De,Br=new D,Uo=new D,Ur=new D,rd=new at,Hl=new at,ad=new at,po=class extends Je{constructor(t=new ps){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gc(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new fa(i,3,0,!1)),Js.setAttribute("uv",new fa(i,2,3,!1))}this.geometry=Js,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Gd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ks.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;Or(Br.set(-.5,-.5,0),Ks,r,$s,s,o),Or(Uo.set(.5,-.5,0),Ks,r,$s,s,o),Or(Ur.set(.5,.5,0),Ks,r,$s,s,o),rd.set(0,0),Hl.set(1,0),ad.set(1,1);let a=t.ray.intersectTriangle(Br,Uo,Ur,!1,Ho);if(a===null&&(Or(Uo.set(-.5,.5,0),Ks,r,$s,s,o),Hl.set(0,1),a=t.ray.intersectTriangle(Br,Ur,Uo,!1,Ho),a===null))return;let l=t.ray.origin.distanceTo(Ho);l<t.near||l>t.far||e.push({distance:l,point:Ho.clone(),uv:Gi.getInterpolation(Ho,Br,Uo,Ur,rd,Hl,ad,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Or(n,t,e,i,s,o){Qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Bo.x=o*Qs.x-s*Qs.y,Bo.y=s*Qs.x+o*Qs.y):Bo.copy(Qs),n.copy(t),n.x+=Bo.x,n.y+=Bo.y,n.applyMatrix4(Gd)}var Vc=class extends bn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Bn,h=Bn,d,f){super(null,r,a,l,c,h,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends tn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new De,ld=new De,Nr=[],cd=new Ri,xg=new De,Oo=new x,No=new Yi,pa=class extends x{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),cd.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),No.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(No)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),t.ray.intersectsSphere(No)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,js),ld.multiplyMatrices(i,js),Oo.matrixWorld=ld,Oo.raycast(t,Nr);for(let r=0,a=Nr.length;r<a;r++){let l=Nr[r];l.instanceId=o,l.object=this,e.push(l)}Nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vc(new Float32Array(s*this.count),s,this.count,g0,ri));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var mo=class extends Ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hd=new De,Wc=new ia,zr=new Yi,kr=new D,Jo=class extends Je{constructor(t=new We,e=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(s),zr.radius+=o,t.ray.intersectsSphere(zr)===!1)return;hd.copy(s).invert(),Wc.copy(t.ray).applyMatrix4(hd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=f,E=p;g<E;g++){let m=c.getX(g);kr.fromBufferAttribute(d,m),dd(kr,m,l,s,t,e,this)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=f,E=p;g<E;g++)kr.fromBufferAttribute(d,g),dd(kr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function dd(n,t,e,i,s,o,r){let a=Wc.distanceSqToPoint(n);if(a<e){let l=new D;Wc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var Un=class extends bn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,o=i.length,r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);let h=i[s],f=i[s+1]-h,p=(r-h)/f;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new at:new D);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],o=[],r=[],a=new D,l=new De;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new D)}o[0]=new D,r[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(En(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(En(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},$o=class extends Vn{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let i=e,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xc=class extends $o{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function T0(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+d)+(l-a)/d;f*=h,p*=h,s(r,a,f,p)},calc:function(o){let r=o*o,a=r*o;return n+t*o+e*r+i*a}}}var Gr=new D,Bl=new T0,Ul=new T0,Ol=new T0,Fi=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Gr.subVectors(s[0],s[1]).add(s[0]),c=Gr);let d=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Gr.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),E=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);E<1e-4&&(E=1),g<1e-4&&(g=E),m<1e-4&&(m=E),Bl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,E,m),Ul.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,E,m),Ol.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,E,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ul.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ol.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Bl.calc(l),Ul.calc(l),Ol.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fd(n,t,e,i,s){let o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function Hg(n,t){let e=1-n;return e*e*t}function Bg(n,t){return 2*(1-n)*n*t}function Ug(n,t){return n*n*t}function Wo(n,t,e,i){return Hg(n,t)+Bg(n,e)+Ug(n,i)}function Og(n,t){let e=1-n;return e*e*e*t}function Ng(n,t){let e=1-n;return 3*e*e*n*t}function zg(n,t){return 3*(1-n)*n*n*t}function kg(n,t){return n*n*n*t}function Xo(n,t,e,i,s){return Og(n,t)+Ng(n,e)+zg(n,i)+kg(n,s)}var ma=class extends Vn{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){let i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Xo(t,s.x,o.x,r.x,a.x),Xo(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qc=class extends Vn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Xo(t,s.x,o.x,r.x,a.x),Xo(t,s.y,o.y,r.y,a.y),Xo(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends Vn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends Vn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Vn{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Wo(t,s.x,o.x,r.x),Wo(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Vn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Wo(t,s.x,o.x,r.x),Wo(t,s.y,o.y,r.y),Wo(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(fd(a,l.x,c.x,h.x,d.x),fd(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:Fi,CubicBezierCurve:ma,CubicBezierCurve3:qc,EllipseCurve:$o,LineCurve:ga,LineCurve3:Yc,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:ya,SplineCurve:Aa}),Jc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Zc[s.type]().fromJSON(s))}return this}},va=class extends Jc{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ga(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let o=new Ea(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){let a=new ma(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){let c=new $o(t,e,i,s,o,r,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var sn=class n extends We{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let o=[],r=[],a=[],l=[],c=new D,h=new at;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=i+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$t=class n extends We{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],d=[],f=[],p=[],g=0,E=[],m=i/2,u=0;A(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function A(){let y=new D,I=new D,C=0,R=(e-t)/i;for(let P=0;P<=o;P++){let b=[],M=P/o,L=M*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,X=k*l+a,j=Math.sin(X),Z=Math.cos(X);I.x=L*j,I.y=-M*i+m,I.z=L*Z,d.push(I.x,I.y,I.z),y.set(j,R,Z).normalize(),f.push(y.x,y.y,y.z),p.push(k,1-M),b.push(g++)}E.push(b)}for(let P=0;P<s;P++)for(let b=0;b<o;b++){let M=E[b][P],L=E[b+1][P],z=E[b+1][P+1],k=E[b][P+1];(t>0||b!==0)&&(h.push(M,L,k),C+=3),(e>0||b!==o-1)&&(h.push(L,z,k),C+=3)}c.addGroup(u,C,0),u+=C}function v(y){let I=g,C=new at,R=new D,P=0,b=y===!0?t:e,M=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let L=g;for(let z=0;z<=s;z++){let X=z/s*l+a,j=Math.cos(X),Z=Math.sin(X);R.x=b*Z,R.y=m*M,R.z=b*j,d.push(R.x,R.y,R.z),f.push(0,M,0),C.x=j*.5+.5,C.y=Z*.5*M+.5,p.push(C.x,C.y),g++}for(let z=0;z<s;z++){let k=I+z,X=L+z;y===!0?h.push(X,X+1,k):h.push(X+1,X,k),P+=3}c.addGroup(u,P,y===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ke=class n extends $t{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class n extends We{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let o=[],r=[];a(s),c(i),h(),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(o.slice(),3)),this.setAttribute("uv",new re(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let v=new D,y=new D,I=new D;for(let C=0;C<e.length;C+=3)p(e[C+0],v),p(e[C+1],y),p(e[C+2],I),l(v,y,I,A)}function l(A,v,y,I){let C=I+1,R=[];for(let P=0;P<=C;P++){R[P]=[];let b=A.clone().lerp(y,P/C),M=v.clone().lerp(y,P/C),L=C-P;for(let z=0;z<=L;z++)z===0&&P===C?R[P][z]=b:R[P][z]=b.clone().lerp(M,z/L)}for(let P=0;P<C;P++)for(let b=0;b<2*(C-P)-1;b++){let M=Math.floor(b/2);b%2===0?(f(R[P][M+1]),f(R[P+1][M]),f(R[P][M])):(f(R[P][M+1]),f(R[P+1][M+1]),f(R[P+1][M]))}}function c(A){let v=new D;for(let y=0;y<o.length;y+=3)v.x=o[y+0],v.y=o[y+1],v.z=o[y+2],v.normalize().multiplyScalar(A),o[y+0]=v.x,o[y+1]=v.y,o[y+2]=v.z}function h(){let A=new D;for(let v=0;v<o.length;v+=3){A.x=o[v+0],A.y=o[v+1],A.z=o[v+2];let y=m(A)/2/Math.PI+.5,I=u(A)/Math.PI+.5;r.push(y,1-I)}g(),d()}function d(){for(let A=0;A<r.length;A+=6){let v=r[A+0],y=r[A+2],I=r[A+4],C=Math.max(v,y,I),R=Math.min(v,y,I);C>.9&&R<.1&&(v<.2&&(r[A+0]+=1),y<.2&&(r[A+2]+=1),I<.2&&(r[A+4]+=1))}}function f(A){o.push(A.x,A.y,A.z)}function p(A,v){let y=A*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let A=new D,v=new D,y=new D,I=new D,C=new at,R=new at,P=new at;for(let b=0,M=0;b<o.length;b+=9,M+=6){A.set(o[b+0],o[b+1],o[b+2]),v.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),C.set(r[M+0],r[M+1]),R.set(r[M+2],r[M+3]),P.set(r[M+4],r[M+5]),I.copy(A).add(v).add(y).divideScalar(3);let L=m(I);E(C,M+0,A,L),E(R,M+2,v,L),E(P,M+4,y,L)}}function E(A,v,y,I){I<0&&A.x===1&&(r[v]=A.x-1),y.x===0&&y.z===0&&(r[v]=I/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function u(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},On=class n extends Ta{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ko=class extends va{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new va().fromJSON(s))}return this}},Gg={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=Vd(n,0,s,e,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,f,p;if(i&&(o=Yg(n,t,o,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)d=n[g],f=n[g+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Qo(o,r,e,a,l,p,0),r}};function Vd(n,t,e,i,s){let o,r;if(s===sE(n,t,e,i)>0)for(o=t;o<e;o+=i)r=ud(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=ud(o,n[o],n[o+1],r);return r&&Pa(r,r.next)&&(tr(r),r=r.next),r}function ms(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Pa(e,e.next)||Ve(e.prev,e,e.next)===0)){if(tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qo(n,t,e,i,s,o,r){if(!n)return;!r&&o&&Qg(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?Wg(n,i,s,o):Vg(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),tr(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=Xg(ms(n),t,e),Qo(n,t,e,i,s,o,2)):r===2&&qg(n,t,e,i,s,o):Qo(ms(n),t,e,i,s,o,1);break}}}function Vg(n){let t=n.prev,e=n,i=n.next;if(Ve(t,e,i)>=0)return!1;let s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,f=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&eo(s,a,o,l,r,c,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wg(n,t,e,i){let s=n.prev,o=n,r=n.next;if(Ve(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,d=o.y,f=r.y,p=a<l?a<c?a:c:l<c?l:c,g=h<d?h<f?h:f:d<f?d:f,E=a>l?a>c?a:c:l>c?l:c,m=h>d?h>f?h:f:d>f?d:f,u=$c(p,g,t,e,i),A=$c(E,m,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=u&&y&&y.z<=A;){if(v.x>=p&&v.x<=E&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&eo(a,h,l,d,c,f,v.x,v.y)&&Ve(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&eo(a,h,l,d,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=u;){if(v.x>=p&&v.x<=E&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&eo(a,h,l,d,c,f,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=A;){if(y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&eo(a,h,l,d,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xg(n,t,e){let i=n;do{let s=i.prev,o=i.next.next;!Pa(s,o)&&Wd(s,i,i.next,o)&&jo(s,o)&&jo(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),tr(i),tr(i.next),i=n=o),i=i.next}while(i!==n);return ms(i)}function qg(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&eE(r,a)){let l=Xd(r,a);r=ms(r,r.next),l=ms(l,l.next),Qo(r,t,e,i,s,o,0),Qo(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Yg(n,t,e,i){let s=[],o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=Vd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(tE(c));for(s.sort(Zg),o=0;o<s.length;o++)e=Jg(s[o],e);return e}function Zg(n,t){return n.x-t.x}function Jg(n,t){let e=$g(n,t);if(!e)return t;let i=Xd(e,n);return ms(i,i.next),ms(e,e.next)}function $g(n,t){let e=t,i=-1/0,s,o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&eo(r<c?o:i,r,l,c,r<c?i:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),jo(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Kg(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Kg(n,t){return Ve(n.prev,n,t.prev)<0&&Ve(t.next,n,n.next)<0}function Qg(n,t,e,i){let s=n;do s.z===0&&(s.z=$c(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,jg(s)}function jg(n){let t,e,i,s,o,r,a,l,c=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(r>1);return n}function $c(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tE(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function eo(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function eE(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!nE(n,t)&&(jo(n,t)&&jo(t,n)&&iE(n,t)&&(Ve(n.prev,n,t.prev)||Ve(n,t.prev,t))||Pa(n,t)&&Ve(n.prev,n,n.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Pa(n,t){return n.x===t.x&&n.y===t.y}function Wd(n,t,e,i){let s=Wr(Ve(n,t,e)),o=Wr(Ve(n,t,i)),r=Wr(Ve(e,i,n)),a=Wr(Ve(e,i,t));return!!(s!==o&&r!==a||s===0&&Vr(n,e,t)||o===0&&Vr(n,i,t)||r===0&&Vr(e,n,i)||a===0&&Vr(e,t,i))}function Vr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wr(n){return n>0?1:n<0?-1:0}function nE(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function jo(n,t){return Ve(n.prev,n,n.next)<0?Ve(n,t,n.next)>=0&&Ve(n,n.prev,t)>=0:Ve(n,t,n.prev)<0||Ve(n,n.next,t)<0}function iE(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xd(n,t){let e=new Kc(n.i,n.x,n.y),i=new Kc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function ud(n,t,e,i){let s=new Kc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sE(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var qo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];pd(t),md(i,t);let r=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,md(i,e[l]);let a=Gg.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ma=class n extends Ta{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Sa=class n extends We{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,p=new D,g=new at;for(let E=0;E<=s;E++){for(let m=0;m<=i;m++){let u=o+m/i*r;p.x=d*Math.cos(u),p.y=d*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let E=0;E<s;E++){let m=E*(i+1);for(let u=0;u<i;u++){let A=u+m,v=A,y=A+i+1,I=A+i+2,C=A+1;a.push(v,y,C),a.push(y,I,C)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_a=class n extends We{constructor(t=new Ko([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],o=[],r=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(r,2));function c(h){let d=s.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;qo.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,u=g.length;m<u;m++){let A=g[m];qo.isClockWise(A)===!0&&(g[m]=A.reverse())}let E=qo.triangulateShape(p,g);for(let m=0,u=g.length;m<u;m++){let A=g[m];p=p.concat(A)}for(let m=0,u=p.length;m<u;m++){let A=p[m];s.push(A.x,A.y,0),o.push(0,0,1),r.push(A.x,A.y)}for(let m=0,u=E.length;m<u;m++){let A=E[m],v=A[0]+d,y=A[1]+d,I=A[2]+d;i.push(v,y,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return oE(e,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let r=e[t.shapes[s]];i.push(r)}return new n(i,t.curveSegments)}};function oE(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var le=class n extends We{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,h=[],d=new D,f=new D,p=[],g=[],E=[],m=[];for(let u=0;u<=i;u++){let A=[],v=u/i,y=0;u===0&&r===0?y=.5/e:u===i&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let C=I/e;d.x=-t*Math.cos(s+C*o)*Math.sin(r+v*a),d.y=t*Math.cos(r+v*a),d.z=t*Math.sin(s+C*o)*Math.sin(r+v*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),E.push(f.x,f.y,f.z),m.push(C+y,1-v),A.push(c++)}h.push(A)}for(let u=0;u<i;u++)for(let A=0;A<e;A++){let v=h[u][A+1],y=h[u][A],I=h[u+1][A],C=h[u+1][A+1];(u!==0||r>0)&&p.push(v,y,C),(u!==i-1||l<Math.PI)&&p.push(y,I,C)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(E,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qe=class n extends We{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],l=[],c=[],h=new D,d=new D,f=new D;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let E=g/s*o,m=p/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(E),d.y=(t+e*Math.cos(m))*Math.sin(E),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(E),h.y=t*Math.sin(E),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let E=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,A=(s+1)*p+g;r.push(E,m,A),r.push(m,u,A)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ji=class n extends We{constructor(t=new ya(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};let r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new D,l=new D,c=new at,h=new D,d=[],f=[],p=[],g=[];E(),this.setIndex(g),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function E(){for(let v=0;v<e;v++)m(v);m(o===!1?e:0),A(),u()}function m(v){h=t.getPointAt(v/e,h);let y=r.normals[v],I=r.binormals[v];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,P=Math.sin(R),b=-Math.cos(R);l.x=b*y.x+P*I.x,l.y=b*y.y+P*I.y,l.z=b*y.z+P*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function u(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let I=(s+1)*(v-1)+(y-1),C=(s+1)*v+(y-1),R=(s+1)*v+y,P=(s+1)*(v-1)+y;g.push(I,C,P),g.push(C,R,P)}}function A(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Zc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var At=class extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dd,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var go=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let r;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=e[++i],t<s)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=e[--i-1],t>=o)break t}r=i,i=0;break e}break n}for(;i<r;){let a=i+r>>>1;t<e[a]?r=a:i=a+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=i[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qc=class extends go{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,r=t+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case fh:o=t,a=2*e-i;break;case uh:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:r=t,l=2*i-e;break;case uh:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),E=g*g,m=E*g,u=-f*m+2*f*E-f*g,A=(1+f)*m+(-1.5-2*f)*E+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*E+.5*g,y=p*m-p*E;for(let I=0;I!==a;++I)o[I]=u*r[h+I]+A*r[c+I]+v*r[l+I]+y*r[d+I];return o}},jc=class extends go{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)o[f]=r[c+f]*d+r[l+f]*h;return o}},t0=class extends go{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new t0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case bc:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return bc;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<t;)++o;for(;r!==-1&&i[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(s!==void 0&&rE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){let E=e[d+g];if(E!==e[f+g]||E!==e[p+g]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let d=a*i,f=r*i;for(let p=0;p!==i;++p)e[f+p]=e[d+p]}++r}}if(o>0){t[r]=t[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=bc;var gs=class extends jn{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Kr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var e0=class extends jn{};e0.prototype.ValueTypeName="color";var n0=class extends jn{};n0.prototype.ValueTypeName="number";var i0=class extends go{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qi.slerpFlat(o,0,r,c-a,r,c,l);return o}},ba=class extends jn{InterpolantFactoryMethodLinear(t){return new i0(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends jn{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Kr;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var s0=class extends jn{};s0.prototype.ValueTypeName="vector";var o0=class{constructor(t,e,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},aE=new o0,r0=class{constructor(t){this.manager=t!==void 0?t:aE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};r0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},mt=class extends Eo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nl=new De,gd=new D,Ed=new D,er=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},a0=class extends er{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=jr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},yn=class extends Eo{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new a0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},yd=new De,zo=new D,zl=new D,l0=class extends er{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),zo.setFromMatrixPosition(t.matrixWorld),i.position.copy(zo),zl.copy(i.position),zl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(zl),i.updateMatrixWorld(),s.makeTranslation(-zo.x,-zo.y,-zo.z),yd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd)}},Vt=class extends Eo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new l0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},c0=class extends er{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends Eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new c0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ad(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ad();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ad(){return 0}var M0="\\[\\]\\.:\\/",lE=new RegExp("["+M0+"]","g"),S0="[^"+M0+"]",cE="[^"+M0.replace("\\.","")+"]",hE=/((?:WC+[\/:])*)/.source.replace("WC",S0),dE=/(WCOD+)?/.source.replace("WCOD",cE),fE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",S0),uE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",S0),pE=new RegExp("^"+hE+dE+fE+uE+"$"),mE=["material","materials","bones","map"],h0=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lE,"")}static parseTrackName(t){let e=pE.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);mE.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=h0;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ly=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:d0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=d0);var Ia={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gE=new fo(-1,1,1,-1,0,1),_0=class extends We{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},EE=new _0,To=class{constructor(t){this._mesh=new x(EE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ys=class extends Pi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof hn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ao.clone(t.uniforms),this.material=new hn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new To(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var nr=class extends Pi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Da=class extends Pi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var La=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new at);this._width=i.width,this._height=i.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ys(Ia),this.copyPass.material.blending=ai,this.clock=new wa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}nr!==void 0&&(r instanceof nr?i=!0:r instanceof Da&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var qd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Mo=class n extends Pi{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(o,r,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new cn(o,r,{type:wn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new cn(o,r,{type:wn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}let a=qd;this.highPassUniforms=Ao.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new at(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ia;this.copyUniforms=Ao.clone(h.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Tn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new et,this.oldClearAlpha=1,this.basic=new Gt,this.fsQuad=new To(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new at(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new hn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new hn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Mo.BlurDirectionX=new at(1,0);Mo.BlurDirectionY=new at(0,1);var As=1280,vs=720;function gt(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var b0=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),So=(n,t,e)=>n+(t-n)*e,Rn=(n,t,e)=>{let i=b0((e-n)/(t-n));return i*i*(3-2*i)};var yE=n=>(n=b0(n),n*n*(3-2*n));function Ha(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let i=yE((t-n[e-1][0])/(n[e][0]-n[e-1][0])),s=n[e-1][1],o=n[e][1];return Array.isArray(s)?s.map((r,a)=>So(r,o[a],i)):So(s,o,i)}return n[n.length-1][1]}var AE={uniforms:{tColor:{value:null},tDepth:{value:null},near:{value:.1},far:{value:400},focus:{value:6},range:{value:3},maxBlur:{value:22},res:{value:new at(As,vs)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tColor,tDepth;uniform float near,far,focus,range,maxBlur;uniform vec2 res;
  float lin(float z){float n=z*2.-1.;return 2.*near*far/(far+near-n*(far-near));}
  float coc(vec2 uv){float d=lin(texture2D(tDepth,uv).r);return clamp((d-focus)/(d<focus?range*.6:range),-1.,1.);}
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
  void main(){float c0=coc(vUv);float r0=abs(c0)*maxBlur;vec3 sum=texture2D(tColor,vUv).rgb;float w=1.;float rot=hash(vUv*res)*6.283;
    const float G=2.39996;for(int i=1;i<72;i++){float fi=float(i);float r=sqrt(fi/72.)*maxBlur;float an=fi*G+rot;vec2 uv=vUv+vec2(cos(an),sin(an))*r/res;float c=coc(uv);float rs=abs(c)*maxBlur;
      float k=c<c0?smoothstep(r-1.5,r+1.5,rs):smoothstep(r-1.5,r+1.5,r0);sum+=texture2D(tColor,uv).rgb*k;w+=k;}
    gl_FragColor=vec4(sum/w,1.);}`},vE={uniforms:{tDiffuse:{value:null},vig:{value:.42},exposure:{value:1},grain:{value:.016},frame:{value:0},tint:{value:new et(1,1,1)},sat:{value:1},flash:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float vig,exposure,grain,frame,sat,flash;uniform vec3 tint;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+frame)*43758.5453);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb*exposure*tint;c=aces(c*.88);
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
    vec2 q=(vUv-.5)*vec2(.86,1.);float v=smoothstep(.32,.86,length(q));c*=1.-vig*v;
    c=pow(c,vec3(1./2.2));c+=(rnd(vUv*vec2(1280.,720.))-.5)*grain;c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`},xa=class{constructor(t){let e=this.r=new ha({canvas:t,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.setPixelRatio(1),e.setSize(As,vs,!1),e.shadowMap.enabled=!0,e.shadowMap.type=f0,e.toneMapping=li,e.outputColorSpace=$i;let i=new uo(As,vs);i.type=wi,this.rt=new cn(As,vs,{type:wn,samples:2,depthTexture:i}),this.composer=new La(e,new cn(As,vs,{type:wn})),this.dof=new ys(AE,"tDummy"),this.dof.uniforms.tColor.value=this.rt.texture,this.dof.uniforms.tDepth.value=i,this.bloom=new Mo(new at(As/2,vs/2),.45,.75,.82),this.grade=new ys(vE),this.composer.addPass(this.dof),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.shots=[]}add(t){this.shots.push(t)}render(t){let e=this.shots.find(r=>t>=r.t0&&t<r.t1)||this.shots[this.shots.length-1];e.update(t,t-e.t0,this);let i=e.update(t,t-e.t0,this)||{},s=this.dof.uniforms,o=this.grade.uniforms;s.near.value=e.camera.near,s.far.value=e.camera.far,s.focus.value=i.focus??6,s.range.value=i.range??3,s.maxBlur.value=i.blur??20,this.bloom.strength=i.bloom??.45,this.bloom.threshold=i.bloomT??.82,this.bloom.radius=i.bloomR??.75,o.vig.value=i.vig??.42,o.exposure.value=i.exposure??1,o.sat.value=i.sat??1,o.flash.value=i.flash??0,o.frame.value=Math.floor(t*30)%97,o.tint.value.set(i.tint??"#ffffff"),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(e.scene,e.camera),this.r.setRenderTarget(null),this.composer.render()}};function Yd(n,t,e,i=40){let s=new da;s.background=new et(e);let o=new fn(i,As/vs,.08,400);return{t0:n,t1:t,scene:s,camera:o,update(){return{}}}}function Zd(n,t,e,i=0){n.position.set(t[0],t[1],t[2]),n.up.set(Math.sin(i),Math.cos(i),0),n.lookAt(e[0],e[1],e[2])}var Fn=1/420,w0=new Map;function Pn(n,t,e,i){if(w0.has(n))return w0.get(n);let s=document.createElement("canvas");s.width=t*2,s.height=e*2;let o=s.getContext("2d");o.scale(2,2),o.lineJoin="round",o.lineCap="round",i(o,t,e);let r=new Un(s);return r.colorSpace=Ne,r.anisotropy=8,r.generateMipmaps=!0,r.premultiplyAlpha=!1,w0.set(n,r),r}var Me=n=>new Path2D(n);function dn(n,t,e){n.save(),n.fillStyle=e,n.fill(t),n.restore()}function ti(n,t,e,i,s,...o){let r=n.createLinearGradient(t,e,i,s);return o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),r}var TE={hero:{a:"#43C4B4",b:"#27998C",c:"#1F7C72",s:"#6FDCCB",kind:"hoodie",cuff:"#2A9F93"},jaleco:{a:"#F6F4EE",b:"#D9D6CE",c:"#B9B6AE",s:"#FFFFFF",kind:"coat",cuff:"#E9E6DE",pants:"#2E3648"},terno2:{a:"#3C4C72",b:"#2A3756",c:"#1E2842",s:"#6D80A8",kind:"suit",cuff:"#F2EFE8"},terno3:{a:"#6A3A44",b:"#4C2830",c:"#381D23",s:"#8F5A66",kind:"suit",cuff:"#F2EFE8"},avental:{a:"#D2483A",b:"#AE3429",c:"#8A261D",s:"#EF7E70",kind:"hoodie",cuff:"#8A261D"},terno:{a:"#2E3442",b:"#1C2029",c:"#14171e",s:"#566072",kind:"suit",cuff:"#F2EFE8"},rosa:{a:"#F08AA0",b:"#D66A86",c:"#B44F6C",s:"#F9B6C4",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF3DA"},amarelo:{a:"#F7CC58",b:"#E3A92F",c:"#C78F22",s:"#FFE596",kind:"blouse",cuff:"#111",pants:"#59607a"},verde:{a:"#8EAE86",b:"#6F9068",c:"#58744f",s:"#B6CFAE",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF8E6"},azul:{a:"#6F97C4",b:"#4C729F",c:"#3A5A82",s:"#A3C2E0",kind:"blouse",cuff:"#111",pants:"#3a3f55"},laranja:{a:"#F2A766",b:"#DD8A45",c:"#BC6F2E",s:"#FBCB9B",kind:"hoodie",cuff:"#BC6F2E"},roxo:{a:"#A98AD0",b:"#8667B0",c:"#6D5093",s:"#CDB6E6",kind:"dress",cuff:"#111",belt:"#F2F0E6",flora:"#F6E4FF"}};function ME(n,t){return Pn("torso_"+t,300,320,e=>{if(e.translate(150,20),n.kind==="hoodie"){let i=Me("M-92 34 Q-60 2 0 -2 Q60 2 92 34 Q106 130 104 262 L-104 262 Q-106 130 -92 34Z");dn(e,i,ti(e,-100,0,100,260,n.a,n.b)),e.fillStyle=n.c,e.globalAlpha=.3,e.fill(Me("M60 20 Q100 40 104 262 L52 262 Q70 150 60 20Z")),e.globalAlpha=1,e.fillStyle=n.b,e.fill(Me("M-70 26 Q0 92 70 26 Q84 44 72 70 Q0 118 -72 70 Q-84 44 -70 26Z")),e.fillStyle=n.c,e.fill(Me("M-44 22 Q0 -4 44 22 Q30 62 0 66 Q-30 62 -44 22Z")),e.strokeStyle="#F4F4EE",e.lineWidth=5,e.beginPath(),e.moveTo(-18,66),e.lineTo(-20,126),e.moveTo(18,66),e.lineTo(20,126),e.stroke(),e.fillStyle="#F4F4EE",e.beginPath(),e.arc(-20,130,4.5,0,7),e.arc(20,130,4.5,0,7),e.fill(),e.fillStyle=n.b,e.strokeStyle=n.c,e.lineWidth=3.5;let s=Me("M-62 164 L62 164 L78 240 L-78 240Z");e.fill(s),e.stroke(s),e.fillStyle=n.c,e.fillRect(-104,240,208,24),e.strokeStyle=n.b,e.lineWidth=2.5;for(let o=-100;o<104;o+=10)e.beginPath(),e.moveTo(o,242),e.lineTo(o,263),e.stroke()}else if(n.kind==="suit"){dn(e,Me("M-92 26 Q-46 4 0 4 Q46 4 92 26 Q104 130 100 280 L-100 280 Q-104 130 -92 26Z"),ti(e,-100,0,100,280,n.a,n.b)),e.strokeStyle="#ffffff10",e.lineWidth=2;for(let i=-92;i<96;i+=13)e.beginPath(),e.moveTo(i,30),e.lineTo(i,280),e.stroke();e.fillStyle="#F4F2EA",e.fill(Me("M-34 6 L34 6 L10 138 L-10 138Z")),e.fillStyle="#39AE9F",e.fill(Me("M-13 16 L13 16 L8 30 L18 116 L0 138 L-18 116 L-8 30Z")),e.strokeStyle="#8FDCCF",e.lineWidth=2;for(let i=0;i<4;i++)e.beginPath(),e.moveTo(-10,52+i*20),e.lineTo(10,44+i*20),e.stroke();e.fillStyle=n.c,e.fill(Me("M-34 6 L-58 22 L-46 66 L-8 146 L-12 150 L-34 6Z")),e.fill(Me("M34 6 L58 22 L46 66 L8 146 L12 150 L34 6Z")),e.fillStyle="#39AE9F",e.fill(Me("M-70 86 L-34 86 L-46 70 L-58 70Z")),e.fillStyle="#0d0f14",e.beginPath(),e.arc(0,176,7,0,7),e.arc(0,216,7,0,7),e.fill()}else if(n.kind==="coat")dn(e,Me("M-88 26 Q-44 4 0 4 Q44 4 88 26 Q100 150 104 292 L-104 292 Q-100 150 -88 26Z"),ti(e,-100,0,100,290,n.a,n.b)),e.fillStyle="#39AE9F",e.fill(Me("M-30 6 L30 6 L12 118 L-12 118Z")),e.fillStyle="#20273a",e.fillRect(-13,16,26,100),e.fillStyle=n.c,e.fill(Me("M-30 6 L-54 24 L-30 78 L-6 128 L-12 134Z")),e.fill(Me("M30 6 L54 24 L30 78 L6 128 L12 134Z")),e.strokeStyle=n.c,e.lineWidth=3,e.beginPath(),e.moveTo(0,130),e.lineTo(0,292),e.stroke(),e.strokeRect(-76,188,54,46),e.strokeRect(22,188,54,46),e.fillStyle="#3F6FB0",e.fillRect(44,182,5,26),e.fillStyle="#C9361F",e.fillRect(56,182,5,22);else if(n.kind==="dress"){dn(e,Me("M-62 14 Q-30 26 0 26 Q30 26 62 14 Q78 40 58 96 L54 118 L-54 118 L-58 96 Q-78 40 -62 14Z"),ti(e,-60,0,60,120,n.a,n.b)),dn(e,Me("M-52 118 L52 118 Q90 190 116 292 Q0 312 -116 292 Q-90 190 -52 118Z"),ti(e,-100,120,100,300,n.a,n.b)),e.fillStyle=n.belt,e.fillRect(-58,104,116,20);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;e.fillStyle=n.flora;for(let o=0;o<34;o++){let r=34+s()*250,a=r<118?52:52+(r-118)*.36,l=(s()*2-1)*a;if(!(r>100&&r<128))for(let c=0;c<5;c++)e.beginPath(),e.arc(l+Math.cos(c*1.256)*5,r+Math.sin(c*1.256)*5,3.2,0,7),e.fill()}}else dn(e,Me("M-74 18 Q-30 30 0 30 Q30 30 74 18 Q88 110 74 196 L-74 196 Q-88 110 -74 18Z"),ti(e,-70,0,70,200,n.a,n.b)),e.fillStyle="#0a0a12",e.fill(Me("M-22 26 L22 26 L0 64Z")),dn(e,Me("M-68 196 L68 196 L74 276 L-74 276Z"),n.pants||"#555",null),e.fillStyle=n.belt||n.c,e.fillRect(-70,192,140,12)})}function Jd(n,t,e){return Pn("sl_"+t+e,90,170,i=>{if(i.translate(45,10),n.kind==="dress"||n.kind==="blouse"){e==="u"?(dn(i,Me("M-26 -2 Q0 -16 26 -2 Q32 34 22 54 Q0 62 -22 54 Q-32 34 -26 -2Z"),ti(i,-26,0,26,50,n.a,n.b)),i.fillStyle="#17161e",i.fillRect(-7,48,14,100)):(dn(i,Me("M-8 -4 L8 -4 L8 136 L-8 136Z"),"#17161e",n.kind?"#FFE9C8":null,3),i.fillStyle="#3a3a48",i.fillRect(-2,0,3,130));return}let s=134,o=e==="u"?27:23,r=e==="u"?23:18;dn(i,Me(`M${-o} 4 Q0 -22 ${o} 4 L${r} ${s} Q0 ${s+16} ${-r} ${s}Z`),ti(i,-o,0,o,0,n.a,n.b)),i.fillStyle=n.s,i.globalAlpha=.5,i.fill(Me(`M${-o+8} 10 L${-o+16} 6 L${-r+13} ${s-6} L${-r+6} ${s-4}Z`)),i.globalAlpha=1,e==="f"&&(i.fillStyle=n.cuff,i.fill(Me(`M-20 ${s-14} Q0 ${s-4} 20 ${s-14} L19 ${s+6} Q0 ${s+16} -19 ${s+6}Z`)))})}function SE(){return Pn("hand",90,100,n=>{n.translate(45,14);let t=Me("M-20 0 Q-30 22 -26 44 L-22 72 Q-16 80 -11 70 L-10 50 L-6 78 Q0 86 5 76 L5 50 L12 72 Q18 78 22 68 L18 40 L32 44 Q40 38 32 28 L18 8 Q2 -6 -20 0Z");dn(n,t,ti(n,-20,0,20,70,"#34343F","#1C1C25"),"#FFE9C8",4),n.strokeStyle="#4a4a58",n.lineWidth=2,n.beginPath(),n.moveTo(-12,18),n.quadraticCurveTo(0,8,12,16),n.stroke()})}function $d(n){return Pn("leg"+n,50,160,t=>{t.translate(25,6),t.fillStyle="#191922",t.beginPath(),t.roundRect(-9,-6,18,158,9),t.fill(),t.fillStyle="#46465a",t.fillRect(-2.5,2,3,140)})}function _E(){return Pn("foot",80,40,n=>{n.translate(26,6),dn(n,Me("M-13 -2 L13 -2 Q40 6 42 22 L-14 22Z"),"#20202A","#FFE9C8",3),n.fillStyle="#E8E4DA",n.fillRect(-14,19,56,5)})}function bE(n="round"){return Pn("head"+n,300,300,t=>{t.translate(150,150);let e=new Path2D;e.arc(0,0,118,0,7);let i=t.createRadialGradient(10,-46,2,0,0,122);i.addColorStop(0,"#2C2E44"),i.addColorStop(.42,"#14141F"),i.addColorStop(1,"#08080E"),t.fillStyle=i,t.fill(e),t.save(),t.clip(e),t.globalAlpha=.1,t.fillStyle="#9fa4d8",t.beginPath(),t.ellipse(-4,-98,70,16,0,0,7),t.fill(),t.restore()})}var jd={open(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,18,27,t*.06,0,7),n.fill()},look(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(11,0,18,26,0,0,7),n.fill()},lookl(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(-11,0,18,26,0,0,7),n.fill()},down(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,16,18,22,0,0,7),n.fill()},wide(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,-2,23,33,0,0,7),n.fill()},small(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,10,14,0,0,7),n.fill()},happy(n,t){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,8),n.quadraticCurveTo(0,-24,22,8),n.stroke()},shut(n,t){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,-6),n.quadraticCurveTo(0,18,22,-6),n.stroke()},flat(n,t){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,2),n.lineTo(22,2),n.stroke()},smug(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-22,-6),n.lineTo(22,-6),n.quadraticCurveTo(20,24,0,24),n.quadraticCurveTo(-20,24,-22,-6),n.fill()},sad(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,t>0?-14:2),n.lineTo(19,t>0?2:-14),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,t>0?-14:2),n.fill()},angry(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,t>0?6:-14),n.lineTo(19,t>0?-14:6),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,t>0?6:-14),n.fill()},heart(n,t){n.fillStyle="#F0728C",n.beginPath(),n.moveTo(0,22),n.bezierCurveTo(-34,-2,-18,-30,0,-10),n.bezierCurveTo(18,-30,34,-2,0,22),n.fill()}};function wE(n,t){return Pn("eye_"+n+(t?"L":""),300,300,e=>{e.translate(150,150),[-1,1].forEach(i=>{e.save(),e.translate(i*42,0),jd[n](e,i),t&&(e.strokeStyle="#F6EFE6",e.lineWidth=3.5,[0,1,2].forEach(s=>{e.beginPath(),e.moveTo(i*(8+s*6),-22+s*3),e.quadraticCurveTo(i*(16+s*7),-34+s*2,i*(26+s*6),-36+s*5),e.stroke()})),e.restore()}),t&&(e.fillStyle="#E8667F55",[-1,1].forEach(i=>{e.beginPath(),e.ellipse(i*48,40,26,13,0,0,7),e.fill()}))})}function RE(n,t,e){return Pn("hair_"+n+t,420,500,i=>{if(i.translate(210,170),n==="long"){let s=Me("M-130 -24 Q-136 -146 0 -152 Q136 -146 130 -24 Q150 120 128 250 Q0 276 -128 250 Q-150 120 -130 -24Z");dn(i,s,ti(i,-120,-150,120,250,t,e||t)),i.strokeStyle="#ffffff30",i.lineWidth=7,[[-90,-100,-118,180],[-60,-128,-70,40],[86,-100,112,200],[54,-130,70,60],[10,-146,20,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.25,(r+l)/2,a,l),i.stroke()})}if(n==="bun"){let s=new Path2D;s.arc(0,-152,46,0,7),dn(i,s,t);let o=Me("M-126 -24 Q-128 -128 0 -132 Q128 -128 126 -24 Q124 14 114 34 Q90 -40 0 -60 Q-90 -40 -114 34 Q-124 14 -126 -24Z");dn(i,o,t),i.strokeStyle="#ffffff33",i.lineWidth=6,i.beginPath(),i.moveTo(-60,-112),i.quadraticCurveTo(-10,-128,40,-112),i.stroke()}if(n==="afro"){let s=(o,r,a)=>{let l=new Path2D;l.arc(o,r,a,0,7),dn(i,l,t)};[[-118,-20,52],[-104,-82,56],[-58,-130,58],[0,-148,60],[58,-130,58],[104,-82,56],[118,-20,52],[-118,40,44],[118,40,44]].forEach(o=>s(...o)),i.strokeStyle="#ffffff22",i.lineWidth=4,[[-70,-120],[-10,-140],[60,-118],[100,-70],[-100,-66]].forEach(([o,r])=>{i.beginPath(),i.arc(o,r,26,3.6,5.4),i.stroke()})}if(n==="bob"){let s=Me("M-128 -20 Q-132 -146 0 -150 Q132 -146 128 -20 Q130 74 104 104 L-104 104 Q-130 74 -128 -20Z");dn(i,s,ti(i,0,-150,0,100,t,e||t)),i.strokeStyle="#ffffff30",i.lineWidth=6,[[-80,-110,-112,70],[78,-112,110,70],[0,-142,4,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.22,(r+l)/2,a,l),i.stroke()})}n==="old"&&[[-1],[1]].forEach(([s])=>{[[118,-30,40],[132,18,44],[112,62,34],[92,-66,30]].forEach(([o,r,a])=>{let l=new Path2D;l.arc(s*o,r,a,0,7),dn(i,l,"#E9E9EF")})})})}var Kd=(n,t={})=>new Gt({map:n,alphaTest:.5,alphaToCoverage:!0,side:Te,...t}),Qd=new Map,R0=new Map,CE=[];function FE(n){if(R0.has(n))return R0.get(n);let t=n.image,e=document.createElement("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d"),s=7;for(let r=0;r<16;r++){let a=r/16*6.283;i.drawImage(t,Math.cos(a)*s,Math.sin(a)*s)}i.globalCompositeOperation="source-in",i.fillStyle="#FFFFFF",i.fillRect(0,0,e.width,e.height);let o=new Un(e);return o.colorSpace=Ne,o.anisotropy=8,R0.set(n,o),o}function Cn(n,t,e,i,s,o=0,r,a=!1){let l=new ot(t*Fn,e*Fn);l.translate((t/2-i)*Fn,(s-e/2)*Fn,0);let c=Kd(n);r.push(c);let h=new x(l,c);if(h.position.z=o,h.castShadow=!0,!a){let f=Kd(FE(n),{color:"#FFE9C8"});CE.push(f);let p=new x(l,f);p.position.z=-.045-o,h.add(p)}let d=Qd.get(n);return d||(d=new Zi({depthPacking:yo,map:n,alphaTest:.5,side:Te}),Qd.set(n,d)),h.customDepthMaterial=d,h}function PE(){return Pn("blob",128,128,n=>{let t=n.createRadialGradient(64,64,2,64,64,62);t.addColorStop(0,"#000000AA"),t.addColorStop(.55,"#00000055"),t.addColorStop(1,"#00000000"),n.fillStyle=t,n.fillRect(0,0,128,128)})}function IE(){return Pn("halo",256,512,n=>{let t=n.createRadialGradient(128,256,10,128,256,128);t.addColorStop(0,"#FFE6C0"),t.addColorStop(.62,"#FFE6C066"),t.addColorStop(1,"#FFE6C000"),n.save(),n.translate(0,0),n.scale(1,2),n.translate(0,-128),n.fillStyle=t,n.fillRect(0,0,256,512),n.restore()})}function C0(n={}){let t=TE[n.outfit||"hero"],e=n.outfit||"hero",i=new st,s=[],o=new st;i.add(o);let r=316,a=r+262,l={},c={};for(let[m,u,A]of[["L",-1,-.012],["R",1,-.01]]){let v=new st;v.position.set(u*34*Fn,r*Fn,A);let y=new st;y.position.y=-142*Fn,v.add(Cn($d(1),50,160,25,6,0,s)),y.add(Cn($d(1),50,160,25,6,0,s));let I=Cn(_E(),80,40,26,6,.001,s);I.position.y=-142*Fn,u<0&&(I.scale.x=-1),y.add(I),v.add(y),o.add(v),l[m]={th:v,shin:y}}let h=Cn(ME(t,e),300,320,150,20,0,s);h.position.y=(a+4)*Fn,o.add(h);for(let[m,u,A]of[["L",-1,-.006],["R",1,.006]]){let v=new st;v.position.set(u*(t.kind==="dress"?66:84)*Fn,(a-24)*Fn,A);let y=new st;y.position.y=-124*Fn,v.add(Cn(Jd(t,e,"u"),90,170,45,10,0,s)),y.add(Cn(Jd(t,e,"f"),90,170,45,10,.001,s));let I=Cn(SE(),90,100,45,14,.002,s);I.position.y=-128*Fn,I.scale.set(u>0?-.8:.8,.8,1),y.add(I),v.add(y),o.add(v),c[m]={u:v,f:y,hand:I}}let d=new st;if(d.position.set(0,(a+104)*Fn,.02),o.add(d),n.hair){let m=Cn(RE(n.hair,n.hairc||"#4a2c1a",n.hairhi),420,500,210,170,-.03,s);d.add(m)}if(d.add(Cn(bE(),300,300,150,150,0,s)),n.hair&&n.hair!=="old"&&n.hair!=="afro"){let m=Cn(Pn("fringe_"+n.hair+(n.hairc||""),300,300,u=>{u.translate(150,150);let A=n.hairc||"#4a2c1a";u.fillStyle=A,u.fill(Me(n.hair==="bun"?"M-122 -18 Q-120 -122 0 -124 Q120 -122 122 -18 Q70 -78 0 -84 Q-70 -78 -122 -18Z":"M-124 12 Q-126 -124 0 -126 Q126 -124 124 12 Q106 -44 44 -66 Q0 -76 -44 -66 Q-106 -44 -124 12Z")),u.strokeStyle="#ffffff2c",u.lineWidth=5,u.beginPath(),u.moveTo(-70,-92),u.quadraticCurveTo(-10,-114,54,-96),u.stroke()}),300,300,150,150,.003,s,!0);d.add(m)}if(n.lash){let m=Cn(Pn("earring",300,300,u=>{u.translate(150,150),[-1,1].forEach(A=>{u.strokeStyle="#F2C94C",u.lineWidth=6,u.beginPath(),u.arc(A*124,58,15,0,7),u.stroke()})}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}let f={};for(let m of Object.keys(jd)){let u=Cn(wE(m,n.lash),300,300,150,150,.002,s,!0);u.castShadow=!1,u.visible=m==="open",d.add(u),f[m]=u}if(n.glasses){let m=Cn(Pn("glasses",300,300,u=>{u.translate(150,150),u.strokeStyle="#E4E6EC",u.lineWidth=7,u.beginPath(),u.arc(-42,0,36,0,7),u.stroke(),u.beginPath(),u.arc(42,0,36,0,7),u.stroke(),u.beginPath(),u.moveTo(-6,0),u.lineTo(6,0),u.stroke()}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}if(n.hat){let m=Cn(n.hat(Pn),300,300,150,150,.006,s);d.add(m)}let p=new x(new ot(1,.4),new Gt({map:PE(),transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.012,i.add(p);let g=null;n.glow&&(g=new x(new ot(2.1,3),new Gt({map:IE(),transparent:!0,depthWrite:!1,opacity:n.glow,blending:Tn,side:Te})),g.position.set(0,.95,-.09),o.add(g));let E={root:i,body:o,head:d,arms:c,legs:l,eyes:f,mats:s,torso:h,tint(m){s.forEach(u=>u.color.set(m))},eye(m){for(let u in f)f[u].visible=u===m},cheer(m,u=0,A=1){let v=m*6+u,y=Math.sin(v);E.pose({armL:[150+y*16*A,18+y*10],armR:[150-y*16*A,18-y*10],bob:Math.abs(Math.sin(v*.5))*.07*A,head:y*3,legL:[2,0],legR:[2,0]})},opacity(m){s.forEach(u=>{u.transparent=m<1,u.opacity=m,u.alphaTest=m<1?.02:.5,u.alphaToCoverage=m>=1,u.depthWrite=m>=1}),p.material.opacity=m,g&&(g.material.opacity=(n.glow||0)*m)},pose(m={}){let u=Math.PI/180,A=m.armL||[6,4],v=m.armR||[6,4],y=m.legL||[0,0],I=m.legR||[0,0];c.L.u.rotation.z=-A[0]*u,c.L.f.rotation.z=-A[1]*u,c.R.u.rotation.z=v[0]*u,c.R.f.rotation.z=v[1]*u,l.L.th.rotation.z=-y[0]*u,l.L.shin.rotation.z=-y[1]*u,l.R.th.rotation.z=I[0]*u,l.R.shin.rotation.z=I[1]*u,d.rotation.z=(m.head||0)*u,o.rotation.z=(m.lean||0)*u,o.position.y=m.bob||0;let C=m.squash||0;o.scale.set(1-C*.5,1+C,1)},walk(m,u=1,A=1){let v=m*6.4*u,y=Math.sin(v),I=Math.cos(v);E.pose({legL:[y*15*A,Math.max(0,-y)*26*A],legR:[-y*15*A,Math.max(0,y)*26*A],armL:[8-y*12*A,6],armR:[8+y*12*A,6],bob:Math.abs(I)*.03*A,head:y*2})},place(m,u,A=0,v=1){i.position.set(m,A,u),i.scale.setScalar(v)},face(m){let u=m.position;i.rotation.y=Math.atan2(u.x-i.position.x,u.z-i.position.z),p.rotation.z=-i.rotation.y}};return E.pose(),E}function ht(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");e(s,n,t);let o=new Un(i);return o.colorSpace=Ne,o.anisotropy=8,o}var Ts=(n,t={})=>new At({color:n,roughness:.88,metalness:0,...t});function _(n,t,e,i,s=0,o=0,r=0,a=!0){let l=new x(new Mn(n,t,e),typeof i=="string"?Ts(i):i);return l.position.set(s,o,r),l.castShadow=a,l.receiveShadow=!0,l}function Wt(n,t,e=1){let i=ht(128,128,o=>{let r=o.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.25,"#ffffff66"),r.addColorStop(1,"#ffffff00"),o.fillStyle=r,o.fillRect(0,0,128,128)}),s=new po(new ps({map:i,color:n,transparent:!0,depthWrite:!1,opacity:e,blending:Tn}));return s.scale.set(t,t,1),s}var tf=["#8C4A3C","#6E4152","#4F5A70","#9A6A48","#59685E","#7B3B3B"];function DE(n,t,e,i,s,o=.42){let r=gt(n),a=256*t,l=300*e,c,h=ht(a,l,f=>{f.fillStyle=i,f.fillRect(0,0,a,l);for(let p=0;p<l;p+=12)for(let g=p/12%2*-14;g<a;g+=30)f.fillStyle=`rgba(${r()<.5?"255,235,215":"20,8,8"},${.03+r()*.07})`,f.fillRect(g,p,28,10);for(let p=0;p<e;p++)f.fillStyle="rgba(255,240,220,.14)",f.fillRect(0,p*300+292,a,8)}),d=ht(a,l,f=>{f.fillStyle="#000",f.fillRect(0,0,a,l);let p=h.image.getContext("2d");for(let g=0;g<e;g++)for(let E=0;E<t;E++){let m=E*256+56,u=g*300+60,A=144,v=196,y=r()<o,I=r();if(p.fillStyle="#E8E0CE",p.fillRect(m-9,u-9,A+18,v+18),p.fillStyle="rgba(0,0,0,.35)",p.fillRect(m-18,u+v+9,A+36,12),p.fillStyle="rgba(245,235,215,.8)",p.fillRect(m-18,u+v+6,A+36,8),p.fillStyle=s?y?"#F7C97F":"#1C2238":r()<.5?"#7E93A8":"#94A9B6",p.fillRect(m,u,A,v),y||!s){let C=y?I<.5?"#D69A6A":"#E7AC8C":"#D9D2BE";p.fillStyle=C,p.fillRect(m,u,26,v),p.fillRect(m+A-26,u,26,v)}s||(p.fillStyle="#ffffff30",p.beginPath(),p.moveTo(m+20,u+v),p.lineTo(m+90,u),p.lineTo(m+124,u),p.lineTo(m+54,u+v),p.fill()),p.fillStyle="#E8E0CE",p.fillRect(m+A/2-3,u,6,v),p.fillRect(m,u+v*.45,A,6),y&&s&&(f.fillStyle=I<.5?"#FFC47A":"#FFD79C",f.fillRect(m,u,A,v),f.fillStyle="#000",f.fillRect(m+A/2-3,u,6,v),f.fillRect(m,u+v*.45,A,6))}h.needsUpdate=!0});return d.colorSpace=Ne,{map:h,emissiveMap:d}}function Ki(n,t){let{x:e,z:i,w:s,d:o,floors:r=5,side:a=1,night:l=!0,col:c,shop:h}=t,d=gt(n),f=new st,p=r*2.9+3.6,g=c||tf[Math.floor(d()*tf.length)],E=Math.max(2,Math.round(o/2.1)),m=DE(n,E,r,g,l,t.lit??.42),u=new At({map:m.map,emissiveMap:m.emissiveMap,emissive:new et(l?.62:0,l?.56:0,l?.48:0),roughness:.95}),A=Ts(g),v=[a>0?u:A,a>0?A:u,Ts("#2c2730"),A,A,A],y=new x(new Mn(s,r*2.9,o),v);y.position.set(e,3.6+r*1.45,i),y.castShadow=y.receiveShadow=!0,f.add(y),f.add(_(s+.5,.5,o+.5,"#3d3540",e,p+.25,i)),f.add(_(s+.3,.35,o+.3,g,e,3.6,i));let I=e+a*(s/2+.01);if(h){let C=ht(1024,180,L=>{L.fillStyle=h.bg,L.fillRect(0,0,1024,180),L.fillStyle="#ffffff22",L.fillRect(0,0,1024,8),L.font=`900 ${h.size||104}px ${h.font||"Fraunces"}`,L.textAlign="center",L.textBaseline="middle",L.fillStyle=h.fg||"#FFF4DC",L.shadowColor=h.fg||"#FFF4DC",L.shadowBlur=l?26:0,L.fillText(h.name,512,96)}),R=new x(new Mn(.18,1.05,o-.3),[new At({map:C,emissiveMap:C,emissive:new et(l?.85:0,l?.85:0,l?.85:0)}),new At({map:C,emissiveMap:C,emissive:new et(l?.85:0,l?.85:0,l?.85:0)}),Ts("#222"),Ts("#222"),Ts("#222"),Ts("#222")]);R.position.set(I+a*.1,3.25,i),a>0&&(R.scale.z=-1),R.castShadow=!0,f.add(R);let P=ht(512,256,L=>{let z=L.createLinearGradient(0,0,0,256);z.addColorStop(0,h.win||"#F4C783"),z.addColorStop(1,"#D59A5C"),L.fillStyle=z,L.fillRect(0,0,512,256);let k=gt(n+9);for(let X=0;X<26;X++)L.fillStyle=["#C64236","#36AEA2","#EABA42","#D2728A","#4A86C7","#F6EFE6"][Math.floor(k()*6)],L.fillRect(k()*490,30+Math.floor(k()*3)*76,12+k()*26,52);for(let X of[84,160,236])L.fillStyle="#6b4530",L.fillRect(0,X,512,7)}),b=new At({map:P,emissiveMap:P,emissive:new et(l?.62:.1,l?.62:.1,l?.62:.1),roughness:.25});f.add(_(.3,2.8,o-.1,"#3a2a24",I-a*.1,1.4,i));let M=new x(new ot(o-.9,2.1),b);M.rotation.y=a*Math.PI/2,M.position.set(I+a*.07,1.5,i),f.add(M);for(let L=-1;L<=1;L++)f.add(_(.08,2.3,.09,"#2a1d18",I+a*.1,1.5,i+L*(o-.9)/2));if(h.awning){let L=ht(512,128,k=>{for(let X=0;X<12;X++)k.fillStyle=X%2?h.awning:"#F4EEDF",k.fillRect(X*512/12,0,42.666666666666664,128)}),z=new x(new ot(o-.3,1.3),new At({map:L,side:Te,roughness:.9}));z.rotation.y=a*Math.PI/2,z.rotation.order="YXZ",z.rotation.x=-1,z.position.set(I+a*.55,2.56,i),z.castShadow=!0,f.add(z)}if(l){let L=new Vt(h.light||"#FFC88A",3.2,7,1.8);L.position.set(I+a*1.7,2.1,i),f.add(L)}}return f}function ef(n,t,e){let i=new x(new ot(n,t),e);return i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i}function LE(n="#A99D90"){let t=ht(512,512,e=>{e.fillStyle=n,e.fillRect(0,0,512,512);let i=gt(4);for(let s=0;s<2400;s++)e.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},.035)`,e.fillRect(i()*512,i()*512,2,2);e.strokeStyle="rgba(30,20,20,.42)",e.lineWidth=4,e.strokeRect(0,0,512,512)});return t.wrapS=t.wrapT=Ye,t}function Ba(n,t){let e=ht(1024,1024,s=>{s.fillStyle=t?"#1E1E26":"#4b4a52",s.fillRect(0,0,1024,1024);let o=gt(5);for(let r=0;r<7e3;r++)s.fillStyle=`rgba(255,255,255,${o()*.05})`,s.fillRect(o()*1024,o()*1024,2,2);s.fillStyle="#D9D2BD";for(let r=40;r<1024;r+=256)s.fillRect(504,r,14,130)});e.wrapS=e.wrapT=Ye,e.repeat.set(1,12);let i=ef(9,240,new At({map:e,roughness:.78,metalness:.05}));i.position.set(0,0,-100),n.add(i);for(let s of[-1,1]){let o=LE(t?"#8E8378":"#B8AC9D");o.repeat.set(2,100);let r=ef(4.4,240,new At({map:o,roughness:.92}));r.position.set(s*6.7,.14,-100),n.add(r),n.add(_(.22,.16,240,t?"#B8AFA2":"#D0C6B6",s*4.55,.07,-100,!1))}}function Ua(n,t,e,i,s=!0,o=5.5){let r=new st;r.add(_(.09,3.7,.09,"#15151b",t,1.85,e)),r.add(_(.26,.3,.26,"#15151b",t,.15,e));let a=_(.26,.4,.26,new At({color:"#FFE2AC",emissive:"#FFD089",emissiveIntensity:s?2.2:0}),t,3.85,e,!1);if(r.add(a),r.add(_(.34,.06,.34,"#15151b",t,4.08,e,!1)),s){let l=Wt("#FFB870",1.8,.4);l.position.set(t,3.85,e),r.add(l);let c=new Vt("#FFC688",o,11,1.6);c.position.set(t,3.5,e),r.add(c)}return n.add(r),r}var nf={};function pe(n,t,e,i=1,s=["#2E4F2C","#3B6636","#55813F","#A9B65A"],o=1){let r=new st;r.add(_(.18*i,2.6*i,.18*i,"#2b1e18",t,1.3*i,e));let a=s.join()+o%3,l=nf[a]||(nf[a]=ht(512,512,c=>{let h=gt(o%3+3),d=(f,p,g,E)=>{c.fillStyle=E,c.beginPath();for(let m=0;m<=26;m++){let u=m/26*6.283,A=g*(.86+.14*Math.sin(u*5+f)+h()*.05);c.lineTo(f+Math.cos(u)*A,p+Math.sin(u)*A)}c.fill()};for(let[f,p,g]of[[256,170,130],[150,240,118],[362,240,118],[256,300,128],[188,150,92],[324,150,92]])d(f,p,g,s[0]);for(let[f,p,g]of[[256,150,92],[160,226,80],[350,226,80],[256,270,92]])d(f,p,g,s[1]);for(let[f,p,g]of[[226,122,52],[320,196,46],[160,200,40],[262,240,46]])d(f,p,g,s[2]);c.fillStyle=s[3];for(let f=0;f<70;f++){let p=90+h()*330,g=70+h()*300;c.save(),c.translate(p,g),c.rotate(h()*3),c.beginPath(),c.ellipse(0,0,8,3.6,0,0,7),c.fill(),c.restore()}}));for(let c=0;c<3;c++){let h=new x(new ot(3.6*i,3.6*i),new At({map:l,alphaTest:.5,side:Te,roughness:1}));h.position.set(t,3.5*i,e),h.rotation.y=c*1.05+o,h.castShadow=!0,h.customDepthMaterial=new Zi({depthPacking:yo,map:l,alphaTest:.5,side:Te}),r.add(h)}return n.add(r),r}function ei(n,t,e,i,s,o,r=3,a=0){let l=ht(1600,900,h=>{h.clearRect(0,0,1600,900);let d=gt(r);for(let f=0;f<3;f++)for(let p=-40;p<1620;){let g=50+d()*110,E=180+d()*(f===0?660:400);if(h.fillStyle=s[f],h.fillRect(p,900-E,g,E),d()<.2&&h.fillRect(p+g/2-4,900-E-60,8,60),o)for(let m=900-E+12;m<890;m+=18)for(let u=p+8;u<p+g-8;u+=14)d()<.34&&(h.fillStyle=f===2?"#FFD999":f===1?"#E9C28C":"#A98BA0",h.fillRect(u,m,7,10));p+=g*.92}}),c=new x(new ot(e,i),new Gt({map:l,transparent:!0,fog:!1,depthWrite:!1}));return c.position.set(0,a+i/2,t),n.add(c),c}function Qt(n,t,e,i,s){let o=ht(8,512,a=>{let l=a.createLinearGradient(0,0,0,512);s.forEach(([c,h])=>l.addColorStop(c,h)),a.fillStyle=l,a.fillRect(0,0,8,512)}),r=new x(new ot(e,i),new Gt({map:o,fog:!1,depthWrite:!1}));return r.position.set(0,i*.32,t),n.add(r),r}var T=(n,t={})=>new At({color:n,roughness:.85,...t});function Ct(n,t,e,i={}){let s=new x(new ot(t,e),new Gt({map:n,alphaTest:i.blend?0:.5,transparent:!!i.blend,depthWrite:!i.blend,side:Te,color:i.color||"#fff",blending:i.add?Tn:Vi,fog:i.fog??!0}));return i.shadow&&(s.castShadow=!0,s.customDepthMaterial=new Zi({depthPacking:yo,map:n,alphaTest:.5,side:Te})),s}function _o(n,t){n.rotation.y=Math.atan2(t.position.x-n.position.x,t.position.z-n.position.z)}var F0={value:0};function Oa(n="#8E3D30",t=4,e=3){let i=ht(1024,1024,s=>{s.fillStyle="#4b2a24",s.fillRect(0,0,1024,1024);let o=gt(7);for(let r=0,a=0;a<1024;a+=34,r++)for(let l=r%2*-44;l<1024;l+=88){let c=o();s.fillStyle=n,s.globalAlpha=.78+c*.22,s.fillRect(l+2,a+2,84,30),s.globalAlpha=1,s.fillStyle=`rgba(255,${200+c*40},${180+c*30},${c*.1})`,s.fillRect(l+2,a+2,84,6),c>.84&&(s.fillStyle="rgba(30,8,4,.2)",s.fillRect(l+2,a+2,84,30))}});return i.wrapS=i.wrapT=Ye,i.repeat.set(t,e),i}function sf(n="#A59383",t=12,e=12){let i=ht(1024,1024,s=>{s.fillStyle="#5e5248",s.fillRect(0,0,1024,1024);let o=gt(3);for(let r=0;r<16;r++)for(let a=-1;a<17;a++){let l=o();s.fillStyle=n,s.globalAlpha=.7+l*.3,s.beginPath(),s.roundRect(a*64+r%2*32+3,r*64+3,58,58,12),s.fill(),s.globalAlpha=1}});return i.wrapS=i.wrapT=Ye,i.repeat.set(t,e),i}var of=[["#36AEA2","#1F7C72","#1A1A22",null],["#F08AA0","#C75C78","#3a2418","long"],["#F7CC58","#D39E2C","#2a1b18","afro"],["#6F97C4","#4C729F","#D9B65A","bob"],["#F2A766","#CC7E3C","#1d1412","bun"],["#A98AD0","#7E5FA8","#6b3d20","long"],["#8EAE86","#688A60","#111",null],["#E9E5DA","#C8C3B5","#8a4a26","bob"]];function HE(n,t){let[e,i,s,o]=of[n];return ht(192,384,r=>{r.translate(96,0),r.lineCap="round",r.strokeStyle="#17161e",r.lineWidth=11,r.beginPath(),r.moveTo(-20,270),r.lineTo(-22,378),r.moveTo(20,270),r.lineTo(22,378),r.stroke(),r.strokeStyle=e,r.lineWidth=22,r.beginPath(),t?(r.moveTo(-44,148),r.lineTo(-72,58),r.moveTo(44,148),r.lineTo(72,58)):(r.moveTo(-46,148),r.lineTo(-64,240),r.moveTo(46,148),r.lineTo(64,240)),r.stroke(),r.fillStyle=e,r.beginPath(),r.roundRect(-52,128,104,150,24),r.fill(),r.fillStyle=i,r.fillRect(-52,250,104,26),r.fillStyle="#1C1C25",r.beginPath(),t?(r.arc(-74,50,13,0,7),r.arc(74,50,13,0,7)):(r.arc(-66,246,12,0,7),r.arc(66,246,12,0,7)),r.fill(),(o==="long"||o==="bob")&&(r.fillStyle=s,r.beginPath(),r.roundRect(-64,22,128,o==="long"?160:110,54),r.fill()),o==="afro"&&(r.fillStyle=s,[[-52,58],[-36,28],[0,18],[36,28],[52,58]].forEach(([l,c])=>{r.beginPath(),r.arc(l,c,34,0,7),r.fill()})),o==="bun"&&(r.fillStyle=s,r.beginPath(),r.arc(0,14,22,0,7),r.fill());let a=r.createRadialGradient(4,56,2,0,76,58);a.addColorStop(0,"#2A2C40"),a.addColorStop(1,"#0A0A12"),r.fillStyle=a,r.beginPath(),r.arc(0,76,54,0,7),r.fill(),r.fillStyle="#F6EFE6",r.beginPath(),r.ellipse(-20,76,8,12,0,0,7),r.ellipse(20,76,8,12,0,0,7),r.fill(),o&&(r.fillStyle=s,r.beginPath(),r.moveTo(-54,70),r.quadraticCurveTo(-52,22,0,22),r.quadraticCurveTo(52,22,54,70),r.quadraticCurveTo(26,40,0,40),r.quadraticCurveTo(-26,40,-54,70),r.fill())})}function Ms(n,t,e={}){let{h:i=1.75,jump:s=.1,tint:o="#ffffff",seed:r=2}=e,a=gt(r),l={};for(let c of t){let h=Math.floor(a()*of.length)+(a()<(e.raised??.5)?100:0);(l[h]=l[h]||[]).push(c)}for(let c in l){let h=c>=100,d=c%100,f=HE(d,h),p=new Gt({map:f,alphaTest:.5,side:Te,color:o});p.onBeforeCompile=m=>{m.uniforms.uT=F0,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float ph = ip.x*3.1 + ip.z*2.3; transformed.y += abs(sin(uT*${(5+d%3).toFixed(1)} + ph))*${s.toFixed(3)}/${i.toFixed(2)};`)};let g=new pa(new ot(i*.5,i),p,l[c].length),E=new Je;l[c].forEach((m,u)=>{E.position.set(m[0],(m[2]||0)+i/2,m[1]),E.rotation.y=m[3]||0;let A=.92+a()*.16;E.scale.set(A,A,1),E.updateMatrix(),g.setMatrixAt(u,E.matrix)}),g.frustumCulled=!1,n.add(g)}}function on(n,t=2600,e=300,i=1){let s=gt(i),o=new Float32Array(t*3),r=new Float32Array(t*3);for(let d=0;d<t;d++){let f=s()*2-1,p=s()*6.283,g=Math.sqrt(1-f*f);o[d*3]=g*Math.cos(p)*e,o[d*3+1]=f*e,o[d*3+2]=g*Math.sin(p)*e;let E=.55+s()*.45,m=s();r[d*3]=E*(m>.8?1:.9),r[d*3+1]=E*.94,r[d*3+2]=E*(m<.2?.8:1)}let a=new We;a.setAttribute("position",new tn(o,3)),a.setAttribute("color",new tn(r,3));let l=ht(32,32,d=>{let f=d.createRadialGradient(16,16,0,16,16,16);f.addColorStop(0,"#fff"),f.addColorStop(.35,"#ffffffaa"),f.addColorStop(1,"#ffffff00"),d.fillStyle=f,d.fillRect(0,0,32,32)}),c=new mo({map:l,size:3.2,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!1,fog:!1}),h=new Jo(a,c);return h.frustumCulled=!1,n.add(h),h}function Sn(n,t,e="#6D4A33"){let i=ht(1024,1024,o=>{o.fillStyle=e,o.fillRect(0,0,1024,1024);let r=gt(8);for(let a=0;a<11;a++){let l=a*94;o.fillStyle=`rgba(${r()<.5?"255,220,180":"20,10,5"},${r()*.13})`,o.fillRect(l,0,94,1024),o.fillStyle="#21140D",o.fillRect(l,0,4,1024);let c=r()*300;for(;c<1024;)o.fillRect(l,c,94,3),c+=340+r()*300}});i.wrapS=i.wrapT=Ye,i.repeat.set(n/5,t/5);let s=new x(new ot(n,t),new At({map:i,roughness:.55}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}function In(n,t,e="#D6D3C9",i="#C8C5BA",s=8){let o=ht(256,256,a=>{a.fillStyle=e,a.fillRect(0,0,256,256),a.fillStyle=i,a.fillRect(0,0,128,128),a.fillRect(128,128,128,128)});o.wrapS=o.wrapT=Ye,o.repeat.set(n/s*4,t/s*4);let r=new x(new ot(n,t),new At({map:o,roughness:.3,metalness:.05}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function Ii(n,t,e="#FFD9A0",i=.22){let s=ht(64,256,r=>{let a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,e+"FF"),a.addColorStop(1,e+"00"),r.fillStyle=a,r.fillRect(0,0,64,256);let l=r.createLinearGradient(0,0,64,0);l.addColorStop(0,"#000000"),l.addColorStop(.25,"#00000000"),l.addColorStop(.75,"#00000000"),l.addColorStop(1,"#000000"),r.globalCompositeOperation="destination-out",r.fillStyle=l,r.fillRect(0,0,64,256)});return new x(new ot(n,t),new Gt({map:s,transparent:!0,opacity:i,depthWrite:!1,blending:Tn,side:Te,fog:!1}))}function P0(n,t,e,i=1,s="#C76B4A",o="#3E8A52"){let r=new st,a=new x(new $t(.3,.22,.5,20),T(s));a.position.y=.25,a.castShadow=!0,r.add(a);let l=ht(256,256,h=>{h.clearRect(0,0,256,256);for(let d=0;d<9;d++)h.save(),h.translate(128,250),h.rotate((d-4)*.3),h.fillStyle=d%2?o:"#5BA868",h.beginPath(),h.ellipse(0,-110,20,110,0,0,7),h.fill(),h.restore()}),c=Ct(l,1.5,1.5,{shadow:!0});return c.position.y=1.15,r.add(c),r.leaf=c,r.position.set(n,t,e),r.scale.setScalar(i),r}function I0(n,t,e,i="#2A1E18"){let s=new st;s.add(_(n+.08,t+.08,.04,i,0,0,0));let o=ht(Math.round(n*400),Math.round(t*400),e),r=new x(new ot(n,t),new At({map:o,roughness:.8}));return r.position.z=.025,s.add(r),s}function ye(n,t,e,i=1.2){return new x(new ot(n,t),new At({color:"#000",emissive:e,emissiveIntensity:i}))}function zt(n,t,e,i=10,s=60){let o=new hi(n,t);return o.position.set(...e),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-i,right:i,top:i,bottom:-i,far:s}),o.shadow.bias=-6e-4,o.shadow.radius=4,o}function ir(n,t={}){let{wall:e="#9A4632",night:i=!1,floor:s="#7A5236",win:o=!0}=t;n.fog=new yt(i?"#2A1E2E":"#E9B48C",i?.02:.008),o&&(Qt(n,-60,220,120,i?[[0,"#0E1030"],[.6,"#2A2252"],[1,"#6B3A62"]]:[[0,"#7FA6D8"],[.55,"#F2C4A0"],[1,"#FFD9A8"]]),ei(n,-50,220,30,i?["#2F2748","#3B2F54","#4A3A5E"]:["#C48A86","#B07A80","#9C6E7A"],i,4));let r=Oa(e,2,2),a=()=>new At({map:r,roughness:.95});if(o){[[-5.4,2.6,7,5.2],[5.4,2.6,7,5.2],[0,.5,3.8,1],[0,4.7,3.8,.8]].forEach(([p,g,E,m])=>n.add(_(E,m,.3,a(),p,g,-3)));for(let[p,g,E,m]of[[-1.9,2.6,.12,3.4],[1.9,2.6,.12,3.4],[0,2.6,.07,3.3],[0,4.3,3.9,.12],[0,1.05,4,.16]])n.add(_(E,m,.2,"#EDE7DA",p,g,-2.95))}else n.add(_(18,5.2,.3,a(),0,2.6,-3));n.add(Sn(18,12,s));let l=I0(.9,1.2,p=>{p.fillStyle="#F2E6CC",p.fillRect(0,0,360,480),p.fillStyle="#E8667F",p.beginPath(),p.arc(180,200,110,0,7),p.fill(),p.fillStyle="#36AEA2",p.fillRect(0,330,360,150)});l.position.set(-3.6,2.8,-2.83),n.add(l),n.add(P0(4.4,0,-2.4,1.1)),n.add(P0(-5,0,-2.4,.9,"#36AEA2")),n.add(new mt(i?"#6E74C0":"#B9C8F0","#6A4430",i?.7:.9));let c=zt(i?"#9FB0FF":"#FFD6A0",i?.9:2.4,[3,7,-10],9,40);c.target.position.set(-1,0,0),n.add(c,c.target);let h=new Vt("#FFB56E",i?10:4,8,1.6);h.position.set(3.4,2.2,-1.2),n.add(h);let d=new x(new $t(.18,.3,.34,24),new At({color:"#F6DDA4",emissive:"#FFB866",emissiveIntensity:1.2}));d.position.set(3.6,1.9,-1.9),n.add(d),n.add(_(.04,1.7,.04,"#222",3.6,.85,-1.9));let f=Wt("#FFC07A",1.2,.35);f.position.copy(d.position),n.add(f)}var rf=[{name:"PANADER\xCDA",bg:"#6C4A2C",fg:"#FFE7B8",awning:"#3E7A5C"},{name:"FARMACIA",bg:"#2F6E5A",fg:"#F0FFF4"},{name:"LUNA CAF\xC9",bg:"#A85A36",fg:"#FFE3C8",awning:"#D94F58",font:"Caveat",size:120},{name:"LIBROS",bg:"#3A4F7A",fg:"#FFF0C8"},{name:"FLORES",bg:"#B04463",fg:"#FFF2E2",awning:"#EFEDE0"}];function sr(n,t={}){let{night:e=!1,seed:i=0,lit:s=.25,dusk:o=!1}=t;n.fog=new yt(e?"#2A2240":o?"#C88A7A":"#F7CFA4",e?.012:.009),Qt(n,-170,500,240,e?[[0,"#0E1030"],[.5,"#2A2252"],[.8,"#5B3460"],[1,"#8A4A6A"]]:o?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.5,"#CFD8DC"],[.8,"#FBD7A6"],[1,"#FFE7BE"]]),ei(n,-150,420,90,e?["#2F2748","#3B2F54","#4A3A5E"]:["#B89AA0","#A98E9A","#9A8592"],e||o,21),Ba(n,e||o);let r=6,a=0;for(;r>-90;){let l=7+a*37%5;n.add(Ki(100+a+i,{x:13,z:r-l/2,w:8,d:l,floors:4+a%3,side:-1,night:e||o,lit:s,shop:rf[(a+i)%5]})),n.add(Ki(200+a+i,{x:-13,z:r-l/2,w:8,d:l,floors:5+a%3,side:1,night:e||o,lit:s,shop:rf[(a+2+i)%5]})),r-=l,a++}for(let l=0;l<6;l++)pe(n,5.2,-6-l*11,1.2,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],l),Ua(n,-5,-3-l*12,1,e||o);n.add(new mt(e?"#8E86C8":"#E9EEFF","#6A5A4A",e?.8:1.05)),n.add(zt(e?"#B9B0F0":o?"#FFB080":"#FFD29A",e?1:2.8,[-20,16,10],30,90))}var nt=(n,t,e,i,s,o,r=0)=>{n.fillStyle=o,n.beginPath(),n.ellipse(t,e,i,s,r,0,7),n.fill()},ae=(n,t,e,i,s,o,r)=>{n.fillStyle=r,n.beginPath(),n.roundRect(t,e,i,s,o),n.fill()},Se=(n,t,e)=>{n.fillStyle=e,n.beginPath(),n.moveTo(...t[0]);for(let i of t.slice(1))n.lineTo(...i);n.closePath(),n.fill()},bo={perro:[520,440,n=>{nt(n,250,300,150,90,"#C98E5E"),nt(n,250,330,100,50,"#E9C49A"),ae(n,120,330,34,100,14,"#B5784A"),ae(n,340,330,34,100,14,"#B5784A"),ae(n,180,340,34,90,14,"#C98E5E"),ae(n,300,340,34,90,14,"#C98E5E"),n.strokeStyle="#B5784A",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.moveTo(390,260),n.quadraticCurveTo(470,200,450,150),n.stroke(),nt(n,180,170,110,100,"#C98E5E"),nt(n,100,140,40,80,"#8A5A34",-.3),nt(n,262,140,40,80,"#8A5A34",.3),nt(n,180,220,54,40,"#E9C49A"),nt(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],viejo:[520,440,n=>{nt(n,250,300,150,90,"#C9A07E"),nt(n,250,330,100,50,"#EEDCC4"),ae(n,120,330,34,100,14,"#B5906A"),ae(n,340,330,34,100,14,"#B5906A"),ae(n,180,340,34,90,14,"#C9A07E"),ae(n,300,340,34,90,14,"#C9A07E"),nt(n,180,170,110,100,"#C9A07E"),nt(n,100,140,40,80,"#9A7A5A",-.3),nt(n,262,140,40,80,"#9A7A5A",.3),nt(n,180,220,60,46,"#F4F0E8"),nt(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],gato:[420,440,n=>{nt(n,220,320,110,90,"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=24,n.lineCap="round",n.beginPath(),n.moveTo(320,340),n.quadraticCurveTo(400,280,370,180),n.stroke(),nt(n,180,170,100,92,"#E9853A"),Se(n,[[96,120],[110,30],[160,100]],"#E9853A"),Se(n,[[264,120],[250,30],[200,100]],"#E9853A"),n.strokeStyle="#C96A22",n.lineWidth=9;for(let t=0;t<3;t++)n.beginPath(),n.moveTo(150+t*30,90),n.lineTo(160+t*30,120),n.stroke();nt(n,180,215,16,11,"#E8667F"),n.strokeStyle="#FFFFFF",n.lineWidth=4;for(let t of[-1,1])for(let e=0;e<3;e++)n.beginPath(),n.moveTo(180+t*30,220+e*8),n.lineTo(180+t*110,205+e*18),n.stroke()},[.43,.34],20,.8],loro:[300,440,n=>{nt(n,150,260,80,130,"#3FA34D"),nt(n,150,140,80,80,"#3FA34D"),Se(n,[[150,380],[110,440],[190,440]],"#2F6E9A"),nt(n,150,300,56,70,"#F2C14E"),Se(n,[[200,150],[250,180],[205,200]],"#2A2A34"),nt(n,120,90,26,18,"#C9361F")},[.48,.3],18,.5],paloma:[360,300,n=>{nt(n,170,190,130,80,"#8D94A8"),nt(n,90,110,56,52,"#7A8296"),nt(n,120,150,40,26,"#5FA898",.3),Se(n,[[40,110],[0,122],[40,128]],"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=8,n.beginPath(),n.moveTo(160,260),n.lineTo(150,296),n.moveTo(200,260),n.lineTo(210,296),n.stroke(),nt(n,280,170,70,30,"#6A7084",-.3)},[.25,.34],14,.5],mosquito:[300,240,n=>{nt(n,150,130,70,22,"#3A3040"),nt(n,90,120,34,30,"#3A3040"),n.strokeStyle="#3A3040",n.lineWidth=5,n.beginPath(),n.moveTo(60,120),n.lineTo(0,130),n.stroke();for(let t=0;t<3;t++)n.beginPath(),n.moveTo(130+t*30,145),n.lineTo(110+t*34,230),n.stroke();nt(n,150,70,60,26,"rgba(220,240,255,.8)",-.4),nt(n,190,76,50,22,"rgba(220,240,255,.7)",.3)},[.28,.48],12,.25],pradera:[300,380,n=>{nt(n,150,260,90,120,"#C9A06A"),nt(n,150,290,56,80,"#EBD3A8"),nt(n,150,120,74,70,"#C9A06A"),nt(n,100,70,18,14,"#A87A44"),nt(n,200,70,18,14,"#A87A44"),nt(n,150,156,14,10,"#1A1A24"),ae(n,92,200,26,70,12,"#A87A44"),ae(n,182,200,26,70,12,"#A87A44")},[.5,.28],14,.45],abeja:[300,240,n=>{nt(n,160,140,100,64,"#F2C14E"),n.fillStyle="#1A1A24";for(let t=0;t<3;t++)n.fillRect(120+t*40,80,20,120);nt(n,64,130,46,44,"#1A1A24"),nt(n,140,60,60,34,"rgba(230,246,255,.85)",-.4),nt(n,200,64,54,30,"rgba(230,246,255,.8)",.3),Se(n,[[258,140],[296,134],[258,150]],"#1A1A24")},[.2,.5],13,.35],delfin:[600,300,n=>{nt(n,300,160,250,80,"#6F9FC4"),nt(n,300,200,200,40,"#D8E8F4"),Se(n,[[60,150],[0,168],[62,178]],"#6F9FC4"),Se(n,[[300,90],[360,20],[370,100]],"#5A88AC"),Se(n,[[530,150],[600,90],[590,160],[600,230],[530,175]],"#5A88AC"),Se(n,[[260,220],[230,290],[300,230]],"#5A88AC")},[.2,.45],16,2],elefante:[600,520,n=>{nt(n,320,280,220,150,"#9A9AA8");for(let t of[170,240,390,460])ae(n,t,360,70,160,20,"#8A8A98");nt(n,170,200,120,110,"#9A9AA8"),nt(n,270,190,100,130,"#8A8A9A",.2),n.strokeStyle="#9A9AA8",n.lineWidth=46,n.lineCap="round",n.beginPath(),n.moveTo(110,260),n.quadraticCurveTo(60,380,110,460),n.stroke(),Se(n,[[130,280],[110,330],[150,300]],"#F4F0E4")},[.24,.34],20,3],cachalote:[900,320,n=>{ae(n,20,60,560,220,110,"#4A5A6E"),nt(n,600,180,220,90,"#4A5A6E"),Se(n,[[780,170],[900,90],[870,180],[900,270],[780,200]],"#3E4C60"),ae(n,80,250,380,20,10,"#6A7A8E")},[.12,.45],20,8],pollo:[320,360,n=>{nt(n,170,230,120,100,"#FBF7EC"),nt(n,120,120,66,64,"#FBF7EC"),Se(n,[[100,50],[120,20],[140,52],[160,24],[170,62]],"#E2483A"),Se(n,[[60,120],[20,132],[60,144]],"#F2C14E"),nt(n,74,160,12,20,"#E2483A"),n.strokeStyle="#F2C14E",n.lineWidth=9,n.beginPath(),n.moveTo(150,320),n.lineTo(140,360),n.moveTo(200,320),n.lineTo(210,360),n.stroke(),nt(n,270,200,40,70,"#EDE6D4",.4)},[.36,.32],14,.5],vaca:[620,460,n=>{nt(n,340,220,230,130,"#FBF7EC");for(let[t,e,i]of[[300,180,50],[420,250,40],[240,260,34]])nt(n,t,e,i,i*.8,"#2A2A34");for(let t of[190,260,410,480])ae(n,t,300,50,150,16,"#EDE6D4");nt(n,140,160,100,92,"#FBF7EC"),nt(n,120,220,70,46,"#F2B4C0"),Se(n,[[80,80],[60,40],[104,72]],"#C9A06A"),Se(n,[[200,80],[220,40],[176,72]],"#C9A06A")},[.2,.28],18,2.2],cerdo:[480,360,n=>{nt(n,250,200,200,120,"#F2A8B8");for(let t of[110,170,300,360])ae(n,t,260,44,90,14,"#E890A4");nt(n,120,170,34,24,"#E06A84"),Se(n,[[160,70],[150,30],[196,70]],"#E890A4"),Se(n,[[250,70],[270,30],[226,70]],"#E890A4"),n.fillStyle="#B04A64",n.beginPath(),n.arc(110,170,6,0,7),n.arc(130,170,6,0,7),n.fill()},[.3,.34],16,1.4],gorila:[460,520,n=>{nt(n,230,320,170,170,"#2E2E38"),nt(n,230,160,110,104,"#2E2E38"),nt(n,230,190,70,56,"#5A5A68"),ae(n,40,260,70,240,30,"#2E2E38"),ae(n,350,260,70,240,30,"#2E2E38")},[.5,.28],16,1.6],jirafa:[400,900,n=>{ae(n,160,120,70,560,30,"#F2C14E"),nt(n,230,700,150,110,"#F2C14E");for(let t of[120,180,290,340])ae(n,t,760,30,140,12,"#E2A83A");nt(n,190,110,80,60,"#F2C14E"),ae(n,160,20,12,50,6,"#8A5A2A"),ae(n,210,20,12,50,6,"#8A5A2A"),n.fillStyle="#B5784A";for(let t=0;t<18;t++)n.beginPath(),n.ellipse(170+t%3*25,200+t*30,12,16,0,0,7),n.fill()},[.47,.1],14,1.8],lobo:[560,420,n=>{nt(n,300,260,190,100,"#8A8E9A"),nt(n,300,300,120,50,"#C8CCD4");for(let t of[160,220,360,420])ae(n,t,320,36,100,14,"#7A7E8A");nt(n,140,170,96,90,"#8A8E9A"),Se(n,[[80,120],[90,40],[130,100]],"#7A7E8A"),Se(n,[[200,120],[190,40],[150,100]],"#7A7E8A"),Se(n,[[60,190],[10,210],[70,230]],"#8A8E9A"),n.strokeStyle="#8A8E9A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(480,250),n.quadraticCurveTo(540,300,530,370),n.stroke()},[.26,.38],18,1.4],leon:[600,460,n=>{nt(n,340,280,200,110,"#E2A83A");for(let t of[200,260,400,460])ae(n,t,330,44,120,16,"#D29A30");nt(n,170,200,150,150,"#A8642A"),nt(n,170,210,96,92,"#E2A83A"),nt(n,170,260,30,20,"#7A4A2A"),n.strokeStyle="#E2A83A",n.lineWidth=16,n.beginPath(),n.moveTo(530,250),n.quadraticCurveTo(600,300,580,380),n.stroke()},[.28,.4],18,2],pulpo:[420,420,n=>{nt(n,210,150,130,120,"#E8667F"),n.strokeStyle="#E8667F",n.lineWidth=26,n.lineCap="round";for(let t=0;t<8;t++)n.beginPath(),n.moveTo(110+t*28,240),n.quadraticCurveTo(80+t*36+Math.sin(t)*40,340,60+t*44,400),n.stroke()},[.5,.34],18,1],hormiga:[300,300,n=>{nt(n,230,190,60,46,"#3A2A2A"),nt(n,150,180,40,34,"#3A2A2A"),nt(n,80,150,50,46,"#3A2A2A"),n.strokeStyle="#3A2A2A",n.lineWidth=7;for(let t=0;t<3;t++)n.beginPath(),n.moveTo(140+t*20,200),n.lineTo(110+t*40,280),n.stroke();n.beginPath(),n.moveTo(70,110),n.lineTo(40,40),n.moveTo(90,108),n.lineTo(110,40),n.stroke()},[.27,.5],13,.35],ciervo:[520,520,n=>{nt(n,300,300,170,80,"#B5784A"),nt(n,300,330,110,40,"#E9C49A");for(let t of[170,220,360,410])ae(n,t,330,26,180,12,"#9A6238");ae(n,120,120,60,200,26,"#B5784A"),nt(n,130,110,70,56,"#B5784A"),nt(n,80,130,30,22,"#3A2A22"),Se(n,[[150,70],[200,30],[170,90]],"#9A6238"),n.strokeStyle="#7A5230",n.lineWidth=12,n.lineCap="round",n.beginPath(),n.moveTo(120,60),n.lineTo(90,10),n.moveTo(105,35),n.lineTo(60,25),n.moveTo(150,60),n.lineTo(180,8),n.moveTo(165,32),n.lineTo(210,22),n.stroke(),nt(n,470,270,26,20,"#F4F0E4")},[.25,.2],18,1.4],alce:[600,560,n=>{nt(n,340,300,200,110,"#5A3E2A");for(let t of[190,250,400,460])ae(n,t,360,34,190,14,"#4A3222");ae(n,110,150,90,200,36,"#5A3E2A"),nt(n,110,160,80,66,"#5A3E2A"),nt(n,60,200,54,46,"#6A4A34"),nt(n,40,200,12,10,"#2A1A12"),n.fillStyle="#C8AE84",n.beginPath(),n.ellipse(70,70,70,30,-.3,0,7),n.ellipse(170,70,70,30,.3,0,7),n.fill()},[.2,.28],16,2],jabali:[480,340,n=>{nt(n,250,190,190,110,"#5E4A3E"),n.fillStyle="#4A3A30";for(let t=0;t<9;t++)Se(n,[[150+t*22,90],[160+t*22,60],[172+t*22,92]],"#4A3A30");for(let t of[110,170,300,360])ae(n,t,250,40,90,14,"#4A3A30");nt(n,90,200,70,60,"#5E4A3E"),nt(n,30,220,34,28,"#7A6050"),Se(n,[[50,240],[30,200],[62,236]],"#F4F0E4"),Se(n,[[100,130],[90,100],[126,136]],"#4A3A30")},[.18,.5],14,1.2],caballo:[620,560,n=>{nt(n,330,280,200,100,"#8A5A3A");for(let t of[190,240,400,450])ae(n,t,320,34,230,14,"#7A4A2E");ae(n,120,100,80,220,36,"#8A5A3A"),n.save(),n.translate(110,110),n.rotate(-.5),ae(n,-50,-40,160,66,30,"#8A5A3A"),n.restore(),n.fillStyle="#2A1A12",n.fillRect(170,70,30,200),Se(n,[[110,60],[120,20],[140,64]],"#7A4A2E"),n.strokeStyle="#2A1A12",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],16,2.2]},Na={perro:[[.35,.39],.3],viejo:[[.35,.39],.3],gato:[[.43,.39],.34],loro:[[.5,.32],.4],paloma:[[.25,.37],.24],mosquito:[[.3,.5],.2],pradera:[[.5,.3],.36],abeja:[[.21,.54],.24],delfin:[[.2,.5],.12],elefante:[[.28,.38],.2],cachalote:[[.12,.45],.06],pollo:[[.37,.33],.32],vaca:[[.22,.33],.2],cerdo:[[.3,.4],.18],gorila:[[.5,.29],.3],jirafa:[[.47,.12],.3],lobo:[[.25,.4],.22],leon:[[.28,.44],.22],pulpo:[[.5,.34],.4],hormiga:[[.27,.48],.26]};Object.assign(Na,{ciervo:[[.24,.2],.14],alce:[[.18,.3],.12],jabali:[[.17,.55],.14],caballo:[[.22,.2],.1]});for(let n in Na)bo[n][3]=Na[n][0],bo[n][4]=Na[n][1];bo.pato=[380,400,n=>{nt(n,210,280,150,100,"#F6D44A"),nt(n,290,250,70,50,"#E8BC30",-.4),nt(n,130,140,86,82,"#F6D44A"),nt(n,40,160,56,22,"#F2913A"),nt(n,46,172,46,14,"#E07A2A"),n.strokeStyle="#F2913A",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(180,370),n.lineTo(170,398),n.moveTo(240,370),n.lineTo(250,398),n.stroke(),Se(n,[[340,250],[380,220],[360,280]],"#F6D44A")},[.36,.3],.3,1];bo.dragon=[480,440,n=>{nt(n,250,300,140,110,"#7BC86A"),nt(n,250,330,90,70,"#D8F0B8");for(let t=0;t<4;t++)Se(n,[[170+t*50,200],[190+t*50,150],[210+t*50,200]],"#F2913A");nt(n,380,210,80,50,"#9AD884",-.6),nt(n,130,160,100,92,"#7BC86A"),nt(n,70,190,46,34,"#9AD884"),Se(n,[[100,80],[90,30],[130,74]],"#F2913A"),Se(n,[[160,76],[170,26],[190,80]],"#F2913A"),ae(n,160,380,40,56,18,"#6AB05A"),ae(n,290,380,40,56,18,"#6AB05A"),n.strokeStyle="#7BC86A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(380,330),n.quadraticCurveTo(470,360,450,280),n.stroke(),n.strokeStyle="rgba(0,0,0,.25)",n.lineWidth=4,n.setLineDash([10,8]),n.beginPath(),n.moveTo(250,200),n.lineTo(250,400),n.stroke()},[.28,.34],.3,1.6];bo.caballoB=[620,560,n=>{nt(n,330,280,200,100,"#F4F0E8");for(let t of[190,240,400,450])ae(n,t,320,34,230,14,"#E4DED2");ae(n,120,100,80,220,36,"#F4F0E8"),n.save(),n.translate(110,110),n.rotate(-.5),ae(n,-50,-40,160,66,30,"#F4F0E8"),n.restore(),n.fillStyle="#E8D8A8",n.fillRect(170,70,30,200),Se(n,[[110,60],[120,20],[140,64]],"#E4DED2"),n.strokeStyle="#E8D8A8",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],.1,2.2];var za={},af=n=>za["e"+n]||(za["e"+n]=ht(128,64,t=>{t.clearRect(0,0,128,64),t.fillStyle="#FBF7EC",t.strokeStyle="#FBF7EC",t.lineWidth=9,t.lineCap="round";for(let e of[32,96])if(n==="happy")t.beginPath(),t.arc(e,40,16,Math.PI*1.1,Math.PI*1.9),t.stroke();else if(n==="flat"||n==="shut")t.beginPath(),t.moveTo(e-16,34),t.lineTo(e+16,34),t.stroke();else if(n==="sad")t.beginPath(),t.ellipse(e,36,13,16,0,0,7),t.fill(),t.fillStyle="#1A1A24",t.fillRect(e-16,18,32,10),t.fillStyle="#FBF7EC";else{let i=n==="wide"?17:13;t.beginPath(),t.ellipse(e,32,i,i*1.25,0,0,7),t.fill(),n==="look"&&(t.fillStyle="#1A1A24",t.beginPath(),t.arc(e+5,34,5,0,7),t.fill(),t.fillStyle="#FBF7EC")}}));function lf(n,t={}){let[e,i,s,o,r,a]=bo[n],l=za[n]||(za[n]=ht(e,i,s)),c=a*i/e,h=new st,d=new st;h.add(d);let f=Ct(l,a,c,{shadow:!0});f.position.y=c/2,d.add(f);let p=new x(new ot(r*a,r*a*.5),new Gt({map:af("open"),transparent:!0,depthWrite:!1}));p.position.set(-a/2+o[0]*a,c-o[1]*c,.01),d.add(p);let g=new x(new sn(a*.45,24),new Gt({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.y=.35,g.position.y=.01,h.add(g),t.flip&&(d.scale.x=-1);let E={root:h,card:d,kind:n,h:c,w:a,eye(m){p.material.map=af(m)},face(m){let u=new D;h.getWorldPosition(u),d.rotation.y=Math.atan2(m.position.x-u.x,m.position.z-u.z)},talk(m,u=!0){f.position.y=c/2+(u?Math.abs(Math.sin(m*14))*c*.015:0),d.scale.y=u?1+Math.sin(m*14)*.012:1},place(m,u,A=0,v=1){return h.position.set(m,A,u),h.scale.setScalar(v),E}};return E}var Qi=(n,t,e=200,i=200,s)=>{let o=new x(new ot(e,i),s?new At({map:s,roughness:.95}):T(t,{roughness:1}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},D0=(n,t=1)=>{n.add(new mt("#E9EEFF","#B08A6A",1.05*t)),n.add(zt("#FFD29A",3*t,[-14,16,10],20,70))},rt={sala:(n,t)=>ir(n,{wall:t.wall||"#2F6E68",night:t.night,win:t.win??!0}),quarto:(n,t)=>{ir(n,{wall:"#9A4632",night:t.night}),n.add(_(2.4,.45,3.2,T("#6B4A33"),-1.7,.25,-1.4)),n.add(_(2.3,.3,3,T("#F3EEE4"),-1.7,.6,-1.4)),n.add(_(2.38,.22,2,T("#4A86C7",{roughness:.9}),-1.7,.8,-.7)),n.add(_(.8,.22,.5,T("#FFFFFF"),-1.7,.82,-2.5))},rua:(n,t)=>sr(n,{seed:t.seed||0,night:t.night,dusk:t.dusk}),parque:(n,t)=>{n.fog=new yt(t.dusk?"#E8A880":"#F2D8B8",.02),Qt(n,-100,500,200,t.dusk?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFD8DC"],[1,"#FFE7BE"]]),ei(n,-80,400,40,["#B89AA0","#A98E9A","#9A8592"],!!t.dusk,5),Qi(n,"#7A9A50");for(let e=0;e<12;e++)pe(n,-12+e*2.3,-7-e%3*2.5,1.4,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],e);n.add(_(2.4,.1,.5,T("#8E6242"),-3.4,.5,-2.2)),n.add(_(2.4,.5,.08,T("#8E6242"),-3.4,.8,-2.45));for(let e=0;e<3;e++)Ua(n,-6+e*6,-4,1,!!t.dusk);n.add(new mt("#E9EEFF","#B08A6A",1)),n.add(zt(t.dusk?"#FFB080":"#FFD29A",t.dusk?2.2:3,[-10,12,8],14,50))},plaza:(n,t)=>{sr(n,{seed:t.seed||2}),Qi(n,"",60,60,sf("#B49F8C",24,24)).position.set(0,.01,-10)},granja:(n,t)=>{n.fog=new yt("#F2D8B8",.012),Qt(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),Qi(n,"#8AAA58");let e=new st;e.add(_(6,4,5,T("#B5402E"),0,2,0));let i=new x(new $t(.01,4.4,2.2,4),T("#5A3A2A"));i.rotation.y=Math.PI/4,i.scale.z=.8,i.position.y=5.1,e.add(i),e.add(_(2,2.6,.1,T("#F4F0E4"),0,1.3,2.51)),e.position.set(-4,0,-12),n.add(e);for(let s=0;s<16;s++)n.add(_(.1,1,.1,T("#C9A06A"),-10+s*1.3,.5,-4));n.add(_(20,.08,.06,T("#C9A06A"),0,.9,-4)),n.add(_(20,.08,.06,T("#C9A06A"),0,.5,-4));for(let s=0;s<6;s++)pe(n,6+s*3,-16-s%2*3,1.6,void 0,s);D0(n)},sabana:(n,t)=>{n.fog=new yt("#F2C890",.01),Qt(n,-300,900,300,[[0,"#E89A5A"],[.6,"#F6C888"],[1,"#FFE8B8"]]);let e=Wt("#FFF0C0",40,.9);e.position.set(-30,20,-200),e.material.fog=!1,n.add(e),Qi(n,"#C8A858");for(let i=0;i<6;i++){let s=new st;s.add(_(.3,3,.3,T("#5A3A22"),0,1.5,0));let o=new x(new $t(2.6,2.2,.6,12),T("#6E8A40"));o.position.y=3.2,s.add(o),s.position.set(-20+i*9,0,-14-i%3*8),n.add(s)}n.add(new mt("#FFE8C8","#8A6A3A",1)),n.add(zt("#FFD8A0",3,[-20,14,-10],30,90))},pradera:(n,t)=>{n.fog=new yt("#F2E2C0",.012),Qt(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#F6E8C8"]]),Qi(n,"#B8B070");for(let e=0;e<14;e++){let i=new x(new le(.55,16,10,0,Math.PI*2,0,Math.PI/2),T("#A88A5A"));i.scale.y=.4,i.position.set(-8+e%7*2.6,0,-1-Math.floor(e/7)*4-e%3),n.add(i)}D0(n)},mar:(n,t)=>{BE(n,t.deep?"#04182E":"#0A3A5A"),n.fog=new yt(t.deep?"#06223E":"#0E4A6A",t.deep?.04:.06);let e=Qi(n,"#C8B48A");if(e.position.y=-3,!t.deep){let s=gt(5);for(let o=0;o<30;o++){let r=new x(new Ke(.2+s()*.3,.8+s()*1.4,7),T(["#E8667F","#F2A766","#B47AFF","#36AEA2"][o%4]));r.position.set((s()-.5)*14,-2.6,-2-s()*12),n.add(r)}}for(let s=0;s<7;s++){let o=Ii(1.6,16,"#BFEFFF",t.deep?.05:.12);o.position.set(-6+s*2,5,-6),o.rotation.set(0,0,.25),n.add(o)}let i=[];for(let s=0;s<60;s++){let o=Wt("#DFF8FF",.08,.7);n.add(o),i.push(o)}n.userData.bub=i,n.add(new mt("#9FE0FF","#2A4A5A",t.deep?.5:1)),n.add(zt("#BFEFFF",t.deep?.6:1.4,[0,20,4],14,40))},lab:(n,t)=>{n.fog=new yt("#162238",.04),n.add(In(16,20,"#2A3348","#232B3E",6)),n.add(_(16,6,.3,T("#2E3A52"),0,3,-3.2));for(let o=0;o<4;o++){let r=ye(.6,3,"#9FC8FF",1.4);r.rotation.x=Math.PI/2,r.position.set(-3+o*2,4.2,-1),n.add(r)}let e=ye(2.6,1.4,"#7FD08A",.5);e.position.set(0,2.8,-3.03),n.add(e);let i=ht(520,280,o=>{o.fillStyle="#0A1A12",o.fillRect(0,0,520,280),o.strokeStyle="#7FD08A",o.lineWidth=4,o.beginPath();for(let r=0;r<520;r++)o.lineTo(r,140+Math.sin(r*.08)*40*Math.sin(r*.013));o.stroke()}),s=new x(new ot(2.5,1.3),new Gt({map:i}));s.position.set(0,2.8,-3.02),n.add(s),n.add(new mt("#6E86C8","#101420",.8)),n.add(zt("#BFD4FF",1.4,[3,6,5],8,30))},hall:(n,t)=>{n.fog=new yt("#1E2236",.02),Qi(n,"#2F4A7A"),n.add(_(30,10,.3,T("#E8E2D2"),0,5,-8));let e=ht(512,512,o=>{o.clearRect(0,0,512,512),o.strokeStyle="#4A86C7",o.lineWidth=16,o.beginPath(),o.arc(256,256,200,0,7),o.stroke();for(let r=1;r<4;r++)o.beginPath(),o.arc(256,256,r*55,0,7),o.stroke();o.beginPath(),o.moveTo(56,256),o.lineTo(456,256),o.moveTo(256,56),o.lineTo(256,456),o.stroke()}),i=Ct(e,4,4);i.position.set(0,6,-7.8),n.add(i);let s=new x(new Qe(4,.35,10,48),T("#8E6242"));s.rotation.x=Math.PI/2,s.position.set(0,.8,-1),n.add(s);for(let o=0;o<8;o++){let r=new Vt("#FFE8C0",5,10,1.6);r.position.set(-6+o*1.8,6,0),n.add(r)}n.add(new mt("#E8E8FF","#3A3A50",.9)),n.add(zt("#FFF0D8",1.6,[4,10,8],12,40))},super:(n,t)=>{n.fog=new yt("#E6E2D6",.03),n.add(In(9,40));for(let i of[-1,1]){n.add(_(.7,4.2,30,T("#8F96A3"),i*3.6,2.1,-10));for(let s=0;s<4;s++)n.add(_(1.2,.05,30,T("#DDE0E4"),i*3,.5+s*.9,-10))}let e=gt(3);for(let i=0;i<160;i++){let s=i%2?1:-1;e()<.55||n.add(_(.3,.3,.4,T(["#3F8A52","#6E9A50","#E8843E","#C64236","#F2C14E"][i%5]),s*3,.7+Math.floor(e()*4)*.9,-i*.18))}for(let i=0;i<6;i++){let s=ye(1,2.6,"#FFF6DE",1.6);s.rotation.x=Math.PI/2,s.position.set(0,4.6,2-i*5),n.add(s)}n.add(new mt("#FFFFFF","#B9B3A6",1)),n.add(zt("#FFF6E0",.8,[1,8,6],10,30))},zoo:(n,t)=>{rt.parque(n,{});for(let e=0;e<12;e++)n.add(_(.08,1.4,.08,T("#3A3A40",{metalness:.5}),-4+e*.7,.7,1.2));n.add(_(8,.08,.08,T("#3A3A40"),0,1.35,1.2))},noite:(n,t)=>{ir(n,{night:!0,wall:"#3A3050"})},ruina:(n,t)=>{n.fog=new yt("#8A8070",.03),Qt(n,-100,400,160,[[0,"#7A8A9A"],[1,"#C8C0B0"]]),Qi(n,"#8A8070");let e=gt(8);for(let i=0;i<40;i++){let s=_(.4+e()*1.6,.3+e()*1,.4+e()*1.4,T(["#9A9088","#8A8078","#B0A898"][i%3]),(e()-.5)*10,.3,-1-e()*8);s.rotation.set(e(),e()*3,e()*.4),n.add(s)}D0(n,.8)}};function BE(n,t){n.background=new et(t)}function UE(n,t={}){let e=C0({outfit:t.outfit||"hero",hair:t.hair,hairc:t.hairc,lash:!!t.lash,glasses:t.glasses,glow:t.glow??.14});return e.place(t.x||0,t.z||0,t.y||0,t.s||1),e.tint(t.tint||"#FFF0DC"),n.add(e.root),e}var OE=(n,t,e)=>{if(!n)return e;let i=e;for(let[s,o]of n)t>=s&&(i=o);return i};function cf(n,t,e){let i=Yd(n,t,e.bg||"#F1C39A",e.fov||32),s=i.scene;(rt[e.amb]||(()=>{}))(s,e.ambo||{});let o=(e.atores||[]).map(a=>{let l=a.tipo==="humano"?UE(s,a):(()=>{let c=lf(a.tipo,a);return c.place(a.x||0,a.z||0,a.y||0,a.s||1),s.add(c.root),c})();return{a,k:l}}),r=e.extra?e.extra(s,i,o.map(a=>a.k)):null;return i.update=(a,l)=>{F0.value=a;let c=i.camera,h=s.userData.bub;h&&h.forEach((g,E)=>g.position.set(-4+E%12*.7,-2.5+(l*.5+E*.13)%7,-2-E%5*1.5));let d=Ha(e.cam.map(([g,E])=>[g,E]),l),f=Ha(e.cam.map(([g,,E])=>[g,E]),l);Zd(c,d,f,0);for(let{a:g,k:E}of o){if(g.move){let u=g.move(l);E.root.position.set(u[0],u[1],u[2])}E.face(c),E.eye(OE(g.eyes,l,g.tipo==="humano"?"look":"open"));let m=(g.talk||[]).some(([u,A])=>l>=u&&l<A);g.tipo==="humano"?g.pose?g.pose(E,l):E.pose({armL:[12,8],armR:[m?50+Math.sin(l*8)*15:12,m?30:8],bob:m?Math.abs(Math.sin(l*8))*.015:0}):(E.talk(l,m),g.pose&&g.pose(E,l))}return s.userData.tick&&s.userData.tick(l,a,c),r&&r.update&&r.update(l,a,c),{focus:e.f?Ha(e.f,l):5,range:e.range??2.4,blur:e.blur??12,bloom:.3,bloomT:.92,vig:.45,exposure:1.02,...e.look||{},...e.lookFn?e.lookFn(l):{}}},i}function hf(n,t,e,i="#E8667F"){n.add(_(2.2,.45,3,T("#6B4A33"),t,.25,e)),n.add(_(2.1,.3,2.8,T("#F3EEE4"),t,.6,e)),n.add(_(2.18,.2,1.9,T(i,{roughness:.9}),t,.8,e+.5)),n.add(_(2.2,1.3,.16,T("#5A3C28"),t,.9,e-1.55)),n.add(_(.8,.2,.45,T("#FFFFFF"),t-.5,.82,e-1.1)),n.add(_(.8,.2,.45,T("#F6E6C8"),t+.5,.82,e-1.1))}function df(n,t=Math.PI/2){n.root.rotation.z=t}function ff(n,t={}){let{w:e=640,h:i=400,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64,font:a="800",tail:l="left"}=t;return ht(e,i,c=>{c.clearRect(0,0,e,i),c.fillStyle=s,c.strokeStyle="#2A2A34",c.lineWidth=8,c.beginPath(),c.ellipse(e/2,i*.42,e*.46,i*.37,0,0,7),c.fill(),c.stroke();let h=l==="left"?e*.3:e*.7;for(let[f,p,g]of[[h,i*.86,20],[h+(l==="left"?-40:40),i*.96,11]])c.beginPath(),c.arc(f,p,g,0,7),c.fill(),c.stroke();c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.font=`${a} ${r}px Inter`;let d=Array.isArray(n)?n:[n];d.forEach((f,p)=>c.fillText(f,e/2,i*.42+(p-(d.length-1)/2)*r*1.15))})}function uf(n,t={}){let{w:e=640,h:i=300,size:s=66}=t;return ht(e,i,o=>{o.clearRect(0,0,e,i),o.fillStyle="#FFFFFF",o.strokeStyle="#2A2A34",o.lineWidth=8,o.beginPath(),o.roundRect(10,10,e-20,i*.72,40),o.fill(),o.stroke(),o.beginPath(),o.moveTo(e*.3,i*.72+6),o.lineTo(e*.26,i*.98),o.lineTo(e*.42,i*.72+6),o.fill(),o.stroke(),o.fillStyle="#2A2A34",o.font=`800 ${s}px Inter`,o.textAlign="center",o.textBaseline="middle";let r=Array.isArray(n)?n:[n];r.forEach((a,l)=>o.fillText(a,e/2,i*.38+(l-(r.length-1)/2)*s*1.15))})}function L0(n,t="#F2C14E",e=140,i=256,s=200){return ht(i,s,o=>{o.clearRect(0,0,i,s),o.font=`900 ${e}px Fraunces`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=12,o.strokeStyle="#2A2A34",o.strokeText(n,i/2,s/2),o.fillStyle=t,o.fillText(n,i/2,s/2)})}function NE(n,t={}){let{w:e=512,h:i=256,bg:s="#10141E",fg:o="#FFFFFF",size:r=80,font:a="Inter",weight:l=800}=t;return ht(e,i,c=>{c.fillStyle=s,c.fillRect(0,0,e,i),c.fillStyle=o,c.font=`${l} ${r}px ${a}`,c.textAlign="center",c.textBaseline="middle";let h=Array.isArray(n)?n:[n];h.forEach((d,f)=>c.fillText(d,e/2,i/2+(f-(h.length-1)/2)*r*1.15))})}function pf(n,t,e,i,s={}){let o=NE(t,s),r=new x(new ot(e,i),new Gt({map:o,toneMapped:!1}));return n.add(r),r}var ka=[0,5.7,11.36,13.68,15.42,23.88,27.32,30.68,36.64,40.78,43.78,51.82,57.6,62.34,69.26,72.78,75.98,78.72,89.48,92.3,101.22,110.04,114.08,117.12,126.14,131.16,137.36,146.86,151.1,160.3,166.94,172.9,180.22,188.62,196.34,204.46,209.58,214.54,217.18,223.86,228.48,234.58,242.96,250.48,253.1,262.28,269.4,278.48,283.68,291.18,304.78,308.18,311.5,315.14,322.92,328.68,331.08,341.08,348.08,362.68,376.58,383.74,388.82,397.32,406.46,409.5,418.2,427.78,434.38,444.4,449.28,459.44,462.82,470.64,476.52,481.06,486.12,492.64,500.5,506.98,517.02,521.4,530.22,541.92,548.7],zE=[["que",0],["pasaria",.12],["si",.56],["tu",.8],["crush",.98],["te",1.3],["llamara",1.54],["por",1.88],["videollamada",2.12],["a",2.9],["las",3.64],["dos",3.84],["de",4.1],["la",4.3],["madrugada",4.4],["no",5.82],["un",6.08],["mensaje",6.22],["no",7.14],["un",7.44],["audio",7.62],["una",8.42],["videollamada",8.72],["con",10.1],["camara",10.4],["y",11.48],["tu",11.56],["en",12.3],["pijama",12.44],["son",13.8],["las",14.06],["dos",14.28],["y",14.5],["trece",14.68],["estas",15.54],["en",15.84],["la",15.98],["cama",16.1],["con",16.68],["la",16.78],["luz",16.92],["apagada",17.1],["viendo",17.94],["videos",18.16],["de",18.54],["gente",18.74],["que",19.06],["limpia",19.26],["alfombras",19.62],["no",20.72],["sabes",20.92],["por",21.16],["que",21.38],["llevas",22.08],["una",22.36],["hora",22.72],["asi",23.06],["y",24],["de",24.14],["repente",24.24],["el",25.06],["movil",25.16],["empieza",25.4],["a",25.88],["vibrar",26.02],["en",26.32],["tu",26.5],["mano",26.62],["en",27.44],["la",27.68],["pantalla",27.78],["aparece",28.14],["su",28.62],["foto",28.86],["tu",29.74],["crush",29.84],["la",30.8],["chica",30.98],["de",31.28],["la",31.44],["sudadera",31.54],["amarilla",32.04],["la",32.94],["de",33.12],["la",33.22],["clase",33.32],["de",33.56],["historia",33.7],["la",34.44],["que",34.64],["se",34.78],["rie",34.9],["tapandose",35.22],["la",35.76],["boca",35.88],["y",36.76],["debajo",36.94],["de",37.22],["su",37.38],["foto",37.52],["pone",37.78],["videollamada",38.86],["entrante",39.44],["capitulo",40.9],["uno",41.48],["la",42.3],["llamada",42.54],["tienes",43.9],["unos",44.38],["treinta",44.66],["segundos",44.94],["antes",45.44],["de",45.96],["que",46.18],["se",46.28],["corte",46.42],["treinta",47.32],["segundos",47.68],["para",48.16],["tomar",48.66],["la",48.84],["decision",48.98],["mas",49.5],["importante",49.82],["de",50.52],["tu",50.78],["vida",50.88],["miras",51.94],["a",52.42],["tu",52.52],["alrededor",52.6],["llevas",53.8],["una",53.98],["camiseta",54.2],["de",54.72],["un",54.88],["campamento",55],["de",55.6],["cuando",55.8],["tenias",55.96],["doce",56.36],["anos",56.76],["tienes",57.72],["el",58.06],["pelo",58.22],["aplastado",58.38],["de",58.98],["un",59.1],["lado",59.22],["como",59.48],["si",59.88],["te",60.06],["hubiera",60.18],["pasado",60.38],["un",60.72],["camion",60.94],["por",61.3],["encima",61.5],["y",62.46],["detras",62.62],["de",62.94],["ti",63.1],["en",63.56],["la",63.64],["pared",63.76],["hay",64.46],["un",64.62],["poster",64.76],["de",65.1],["un",65.3],["dinosaurio",65.42],["que",66],["pusiste",66.14],["hace",66.58],["seis",66.82],["anos",67.2],["y",67.54],["nunca",67.86],["quitaste",68.18],["no",69.38],["hay",69.58],["tiempo",69.7],["para",70.1],["nada",70.34],["enciendes",71.36],["la",71.8],["lampara",72.04],["te",72.9],["pasas",73],["la",73.3],["mano",73.46],["por",73.64],["el",73.84],["pelo",74],["lo",74.58],["que",74.74],["lo",74.86],["deja",75],["peor",75.22],["le",76.1],["das",76.26],["la",76.42],["vuelta",76.6],["al",76.8],["dinosaurio",77.04],["y",78.08],["contestas",78.24],["y",78.84],["lo",79.66],["primero",79.78],["que",80.1],["ve",80.3],["tu",80.44],["crush",80.58],["es",80.92],["tu",81.32],["barbilla",81.94],["desde",82.9],["abajo",83.2],["en",84.12],["primer",84.22],["plano",84.54],["con",85.36],["la",85.48],["luz",85.6],["de",85.8],["la",85.92],["lampara",86.02],["dandote",86.38],["en",86.88],["la",87.02],["nariz",87.14],["como",87.46],["en",87.7],["una",87.84],["pelicula",88],["de",88.42],["miedo",88.64],["ella",89.6],["se",89.86],["rie",90.1],["te",91],["he",91.16],["despertado",91.26],["tu",92.42],["dices",92.66],["no",93.56],["no",94.22],["que",94.78],["va",94.88],["estaba",95.44],["pensando",95.88],["pensando",97.78],["en",98.32],["alfombras",98.42],["pero",99.32],["eso",99.54],["no",99.8],["se",100.04],["lo",100.2],["dices",100.3],["ella",101.34],["tambien",101.56],["esta",101.94],["en",102.22],["la",102.34],["cama",102.42],["tiene",103.2],["el",103.34],["pelo",103.52],["recogido",103.7],["en",104.26],["un",104.4],["mono",104.5],["desastroso",104.78],["y",105.7],["lleva",105.9],["puesta",106.08],["la",106.62],["sudadera",106.64],["amarilla",107.16],["y",108.22],["esta",108.4],["preciosa",108.7],["tu",110.16],["en",110.7],["cambio",110.82],["pareces",111.6],["un",111.94],["testigo",112.14],["protegido",112.66],["capitulo",114.2],["dos",114.91],["el",115.62],["espejo",115.76],["la",117.24],["conversacion",117.44],["empieza",118.04],["ella",119.08],["te",119.3],["cuenta",119.48],["que",119.76],["no",120],["puede",120.16],["dormir",120.46],["que",121.3],["manana",121.4],["tiene",121.64],["un",121.98],["examen",122.14],["y",122.7],["que",122.84],["ha",122.96],["estudiado",123.04],["tanto",123.46],["que",123.8],["ya",124.06],["no",124.22],["sabe",124.34],["ni",124.6],["como",124.8],["se",125.1],["llama",125.32],["y",126.26],["tu",126.38],["intentas",126.54],["escucharla",127.04],["de",128.12],["verdad",128.24],["que",128.48],["lo",128.68],["intentas",128.78],["pero",129.72],["hay",129.96],["un",130.16],["problema",130.28],["en",131.28],["la",131.44],["esquina",131.54],["de",131.84],["la",131.98],["pantalla",132.08],["hay",132.52],["un",132.9],["cuadradito",133.08],["pequeno",133.68],["y",134.6],["en",134.84],["ese",134.94],["cuadradito",135.1],["estas",135.84],["tu",136.58],["y",137.48],["no",137.68],["puedes",137.8],["dejar",138.26],["de",138.6],["mirarte",138.74],["de",139.88],["verdad",140.1],["tengo",140.4],["la",140.76],["nariz",140.9],["asi",141.22],["siempre",142.06],["parpadeo",142.5],["tanto",143.1],["por",144.02],["que",144.2],["mi",144.36],["ceja",144.48],["izquierda",144.76],["tiene",145.26],["vida",145.54],["propia",145.78],["y",146.98],["aqui",147.26],["viene",147.5],["lo",147.82],["curioso",147.98],["no",149.04],["eres",149.18],["el",149.44],["unico",149.68],["al",149.92],["que",150.1],["le",150.2],["pasa",150.32],["en",151.22],["dos",151.57],["mil",151.93],["veintiuno",152.28],["jeremy",152.64],["bailenson",152.88],["un",153.78],["investigador",153.94],["de",154.52],["la",154.7],["universidad",154.8],["de",155.38],["stanford",155.52],["publico",156.36],["un",156.72],["articulo",156.84],["sobre",157.24],["por",157.58],["que",157.84],["las",158.1],["videollamadas",158.55],["cansan",159],["tanto",159.52],["propuso",160.42],["cuatro",160.92],["causas",161.36],["y",162.26],["una",162.42],["de",162.6],["ellas",162.74],["es",163],["justo",163.32],["esta",163.64],["verte",164.56],["a",164.86],["ti",165.1],["mismo",165.2],["todo",165.58],["el",165.92],["rato",166.14],["segun",167.06],["bailenson",167.46],["en",168.42],["la",168.48],["vida",168.58],["real",168.74],["nadie",169.22],["va",169.52],["por",169.74],["ahi",169.92],["con",170.14],["un",170.32],["espejo",170.44],["delante",170.82],["mientras",171.26],["habla",171.54],["con",172],["otra",172.22],["persona",172.42],["y",173.02],["hay",173.12],["estudios",173.28],["que",173.78],["dicen",173.98],["que",174.22],["cuando",174.86],["vemos",175.02],["nuestro",175.36],["propio",175.78],["reflejo",176.16],["nos",177.12],["volvemos",177.2],["mas",177.74],["criticos",178.06],["con",178.6],["nosotros",178.84],["mismos",179.16],["hay",180.34],["otra",180.56],["causa",180.78],["que",181.12],["tambien",181.34],["te",181.68],["afecta",181.86],["ahora",182.26],["mismo",182.48],["en",183.34],["una",183.5],["videollamada",184.1],["la",184.7],["cara",184.84],["de",185.06],["la",185.22],["otra",185.32],["persona",185.54],["aparece",186.08],["muy",186.42],["grande",186.88],["y",187.28],["muy",187.62],["cerca",187.92],["tan",188.74],["cerca",188.94],["como",189.32],["solo",189.62],["estaria",189.92],["alguien",190.4],["con",190.7],["quien",191],["tienes",191.18],["mucha",191.62],["confianza",192.1],["tu",193.26],["cerebro",193.38],["lo",193.8],["nota",193.98],["y",194.24],["se",194.8],["pone",194.98],["nervioso",195.24],["bailenson",196.46],["aclara",196.9],["que",197.34],["son",197.56],["ideas",197.74],["que",198.04],["todavia",198.28],["hay",198.68],["que",198.94],["comprobar",199.04],["bien",199.56],["pero",200.16],["tiene",200.42],["un",200.7],["consejo",200.86],["sencillo",201.32],["ocultar",202.3],["tu",202.9],["propia",203.12],["imagen",203.5],["asi",204.58],["que",204.8],["buscas",205],["el",205.4],["boton",205.56],["lo",206.32],["encuentras",206.44],["y",207.02],["desapareces",207.54],["del",208.28],["cuadradito",208.52],["de",209.7],["repente",209.86],["solo",210.18],["esta",210.66],["ella",210.98],["y",211.3],["por",211.84],["fin",212.02],["la",212.34],["escuchas",212.74],["de",213.3],["verdad",213.44],["capitulo",214.66],["tres",215.49],["la",216.32],["voz",216.38],["hablais",217.3],["del",217.68],["examen",217.9],["luego",218.66],["de",218.96],["un",219.22],["profesor",219.34],["que",219.84],["siempre",220],["dice",220.32],["a",220.77],["ver",221.22],["a",221.68],["ver",222.13],["antes",222.58],["de",222.9],["cada",223.08],["frase",223.22],["luego",223.98],["de",224.3],["nada",224.56],["en",224.9],["concreto",225.1],["y",226.04],["el",226.12],["tiempo",226.26],["pasa",226.56],["sin",226.96],["que",227.22],["te",227.4],["des",227.52],["cuenta",227.7],["y",228.6],["en",228.76],["un",228.86],["momento",228.96],["tu",229.7],["le",229.8],["preguntas",229.92],["oye",231.1],["y",231.7],["por",231.72],["que",232],["me",232.12],["has",232.26],["llamado",232.36],["podias",233.08],["haberme",233.34],["escrito",233.72],["ella",234.7],["se",234.92],["queda",235.14],["callada",235.38],["un",235.8],["segundo",235.98],["mira",236.88],["hacia",237.18],["un",237.42],["lado",237.56],["y",237.8],["te",238.34],["dice",238.46],["porque",239.03],["escribir",239.6],["es",240.02],["muy",240.3],["frio",240.56],["queria",241.42],["oir",241.78],["tu",242.06],["voz",242.22],["tu",243.08],["no",243.22],["sabes",243.36],["que",243.64],["decir",243.86],["asi",244.58],["que",244.78],["dices",244.96],["ah",245.82],["vale",246.42],["guay",247.1],["tres",248.02],["palabras",248.3],["ninguna",249.24],["ayuda",249.8],["pero",250.6],["ella",250.82],["tiene",251.08],["mas",251.38],["razon",251.74],["de",252.1],["la",252.28],["que",252.36],["cree",252.5],["en",253.22],["dos",253.59],["mil",253.95],["veintiuno",254.31],["amit",254.68],["kumar",254.94],["de",255.54],["la",255.64],["universidad",255.74],["de",256.3],["texas",256.44],["y",256.72],["nicholas",257.19],["epley",257.65],["de",258.12],["la",258.16],["universidad",258.26],["de",258.8],["chicago",258.96],["publicaron",259.7],["varios",260.16],["experimentos",260.48],["sobre",261.38],["esto",261.62],["le",262.4],["pidieron",262.58],["a",262.94],["la",263.1],["gente",263.14],["que",263.44],["hablara",263.7],["con",264.02],["un",264.2],["viejo",264.36],["amigo",264.66],["o",264.96],["con",265.3],["un",265.46],["desconocido",265.58],["unos",266.7],["por",266.98],["escrito",267.16],["y",267.48],["otros",268.02],["con",268.24],["la",268.58],["voz",268.76],["antes",269.52],["de",269.8],["empezar",270],["la",270.66],["gente",270.88],["creia",271.1],["que",271.56],["hablar",271.74],["en",271.96],["voz",272.16],["seria",272.34],["mas",272.74],["incomodo",273.08],["se",274.02],["equivocaban",274.24],["las",275.28],["conversaciones",275.48],["con",276.1],["voz",276.38],["no",276.7],["fueron",277.04],["mas",277.36],["incomodas",277.66],["y",278.6],["la",278.76],["gente",278.86],["se",279.14],["sintio",279.38],["bastante",279.78],["mas",280.24],["unida",280.6],["a",280.98],["la",281.12],["otra",281.18],["persona",281.38],["que",281.88],["cuando",282.1],["solo",282.42],["escribia",282.76],["lo",283.8],["mas",284],["curioso",284.16],["es",284.72],["que",285],["anadir",285.14],["el",285.5],["video",285.64],["no",285.92],["cambio",286.24],["mucho",286.62],["lo",287.36],["que",287.58],["de",287.7],["verdad",287.84],["acercaba",288.14],["a",288.78],["las",288.9],["personas",289.04],["era",289.5],["oir",289.98],["la",290.4],["voz",290.58],["asi",291.3],["que",291.56],["tu",291.76],["barbilla",291.94],["tu",292.76],["pelo",292.82],["aplastado",293.02],["y",293.66],["tu",293.84],["ceja",293.98],["rebelde",294.28],["dan",294.84],["igual",295.24],["lo",296.06],["importante",296.16],["es",296.7],["la",297.32],["voz",297.5],["y",298.22],["la",298.36],["suya",298.48],["a",299.2],["las",299.24],["tres",299.36],["menos",299.64],["cuarto",299.84],["de",300.24],["la",300.46],["madrugada",300.56],["es",301.48],["lo",301.66],["mas",301.88],["bonito",302.26],["que",302.66],["has",303],["oido",303.22],["nunca",303.52],["capitulo",304.9],["cuatro",305.5],["las",306.54],["preguntas",306.8],["ya",308.3],["son",308.66],["casi",308.86],["las",309.16],["tres",309.38],["ella",310.24],["bosteza",310.46],["tu",311.62],["bostezas",311.74],["pero",313.08],["ninguno",313.32],["de",313.78],["los",313.92],["dos",314.06],["cuelga",314.26],["y",315.26],["entonces",315.44],["ella",315.82],["dice",316.24],["oye",317.2],["jugamos",317.84],["a",318.24],["algo",318.42],["hay",319.14],["una",319.32],["lista",319.46],["de",319.7],["preguntas",319.88],["que",320.24],["dicen",320.58],["que",320.82],["hacen",321.04],["que",321.24],["la",321.44],["gente",321.56],["se",321.84],["enamore",322.08],["y",323.04],["se",323.26],["rie",323.38],["tu",324.2],["tambien",324.36],["te",324.74],["ries",324.96],["muy",325.8],["fuerte",326.06],["demasiado",327.22],["fuerte",327.74],["tu",328.8],["madre",328.9],["da",329.16],["un",329.42],["golpe",329.6],["en",329.9],["la",330.06],["pared",330.18],["esa",331.2],["lista",331.64],["existe",331.92],["en",333.1],["mil",333.46],["novecientos",333.81],["noventa",334.17],["y",334.53],["siete",334.88],["el",335.24],["psicologo",335.28],["arthur",335.76],["aron",336.19],["y",336.62],["su",336.86],["equipo",336.98],["en",337.54],["estados",337.64],["unidos",337.86],["juntaron",338.78],["a",339.22],["parejas",339.34],["de",339.7],["desconocidos",339.88],["les",341.2],["dieron",341.38],["treinta",341.59],["y",341.8],["seis",342.01],["preguntas",342.22],["para",342.82],["hacerse",343.26],["el",343.74],["uno",343.88],["al",344],["otro",344.16],["por",344.4],["turnos",344.78],["durante",345.52],["unos",345.76],["cuarenta",346],["y",346.25],["cinco",346.5],["minutos",346.74],["las",348.2],["preguntas",348.44],["empiezan",348.78],["faciles",349.46],["con",350.62],["quien",350.72],["te",350.92],["gustaria",351.1],["cenar",351.52],["si",351.88],["pudieras",352.08],["elegir",352.54],["a",352.92],["cualquier",353.02],["persona",353.34],["del",354.06],["mundo",354.26],["y",355.22],["poco",355.38],["a",355.58],["poco",355.74],["se",355.96],["vuelven",356.26],["mas",356.6],["personales",356.96],["cual",358.26],["es",358.48],["tu",358.64],["recuerdo",358.72],["mas",359.16],["bonito",359.5],["que",360.58],["es",360.72],["lo",360.9],["que",361.06],["mas",361.18],["te",361.42],["averguenza",361.6],["al",362.8],["final",363.04],["esas",363.74],["parejas",363.9],["se",364.36],["sentian",364.54],["mucho",364.92],["mas",365.34],["cercanas",365.58],["que",366.04],["las",366.32],["que",366.48],["solo",366.62],["habian",366.92],["charlado",367.22],["de",367.7],["cosas",367.88],["superficiales",368.14],["la",369.56],["clave",369.8],["segun",370.34],["aron",370.79],["es",371.24],["que",371.36],["los",371.48],["dos",371.62],["se",371.84],["van",372.06],["abriendo",372.2],["poco",372.64],["a",372.98],["poco",373.2],["primero",373.38],["uno",374.3],["luego",374.92],["el",375.36],["otro",375.78],["asi",376.7],["que",377.02],["empezais",377.22],["ella",378.42],["te",378.58],["pregunta",378.76],["cual",379.14],["seria",379.52],["tu",379.92],["dia",380.14],["perfecto",380.38],["tu",381.42],["le",381.56],["dices",381.68],["que",382],["uno",382.22],["sin",382.44],["despertador",382.66],["ella",383.86],["te",384.06],["dice",384.22],["que",384.46],["el",384.64],["suyo",384.78],["seria",385.1],["en",385.38],["la",385.6],["playa",385.72],["en",386.36],["invierno",386.52],["cuando",387.28],["no",387.48],["hay",387.8],["nadie",387.92],["luego",388.94],["ella",389.48],["te",389.72],["pregunta",389.88],["de",390.24],["que",390.52],["tienes",390.7],["miedo",391.1],["y",391.88],["tu",392.06],["sin",392.56],["pensarlo",392.64],["mucho",393.14],["le",393.76],["dices",393.86],["la",394.16],["verdad",394.34],["de",395.16],["decir",395.4],["algo",395.66],["raro",395.88],["y",396.26],["que",396.44],["dejes",396.58],["de",396.88],["hablarme",397.04],["ella",397.44],["te",398.36],["mira",398.56],["a",398.82],["traves",398.98],["de",399.28],["la",399.44],["pantalla",399.54],["y",399.98],["te",400.6],["dice",400.72],["bajito",400.96],["llevas",402.08],["dos",402.38],["horas",402.64],["diciendo",403],["cosas",403.36],["raras",403.84],["y",404.9],["aqui",404.98],["sigo",405.2],["capitulo",406.58],["cinco",407.37],["la",408.16],["luz",408.36],["son",409.62],["las",409.96],["cuatro",410.24],["y",410.52],["diez",410.97],["tienes",411.42],["los",411.82],["ojos",411.96],["rojos",412.26],["la",413.26],["bateria",413.36],["del",413.72],["movil",413.9],["esta",414.2],["al",414.54],["once",414.74],["por",414.93],["ciento",415.12],["y",415.32],["no",416.1],["tienes",416.24],["ni",416.6],["gota",416.94],["de",417.28],["sueno",417.4],["eso",418.32],["tambien",418.7],["tiene",419.16],["explicacion",419.42],["en",420.7],["dos",421],["mil",421.31],["quince",421.62],["un",421.92],["equipo",422],["de",422.22],["la",426.34],["universidad",426.45],["de",426.56],["harvard",426.67],["con",426.79],["anne",426.9],["marie",427.01],["chang",427.12],["hizo",427.23],["un",427.34],["experimento",427.45],["con",427.57],["doce",427.68],["adultos",427.79],["durante",427.9],["varias",427.9],["noches",428.3],["unos",429.08],["leyeron",429.26],["en",429.8],["una",429.9],["tablet",430.06],["antes",430.38],["de",430.82],["dormir",431],["otras",431.74],["noches",432.12],["leyeron",432.52],["un",433.08],["libro",433.22],["de",433.44],["papel",433.62],["con",434.5],["la",434.66],["tablet",434.8],["su",435.46],["cuerpo",435.56],["produjo",435.8],["mucha",436.28],["menos",436.68],["melatonina",436.96],["que",438.06],["es",438.16],["la",438.3],["sustancia",438.42],["que",438.92],["le",439.12],["dice",439.24],["a",439.46],["tu",439.58],["cuerpo",439.66],["que",440],["es",440.26],["hora",440.46],["de",440.64],["dormir",440.78],["mas",441.68],["o",441.96],["menos",442.1],["la",442.26],["mitad",442.5],["que",442.76],["con",443],["el",443.2],["libro",443.32],["de",443.54],["papel",443.7],["tardaron",444.52],["mas",445.04],["en",445.3],["dormirse",445.5],["y",446.02],["a",446.48],["la",446.58],["manana",446.64],["siguiente",446.9],["estaban",447.26],["mas",447.9],["cansados",448.26],["asi",449.4],["que",449.72],["la",450.28],["pantalla",450.32],["de",450.72],["tu",450.94],["movil",451.06],["brillando",451.68],["a",452.08],["cinco",452.29],["centimetros",452.5],["de",453.16],["tu",453.38],["cara",453.5],["le",454.14],["esta",454.24],["diciendo",454.46],["a",454.76],["tu",455.02],["cerebro",455.12],["que",455.48],["es",455.72],["de",455.9],["dia",456.04],["y",456.28],["tu",456.84],["cerebro",456.96],["se",457.42],["lo",457.66],["esta",457.78],["creyendo",458.02],["capitulo",459.56],["seis",460.39],["el",461.22],["silencio",461.34],["poco",462.94],["a",463.26],["poco",463.4],["ella",463.96],["empieza",464.24],["a",464.62],["hablar",464.82],["mas",465],["despacio",465.4],["cierra",466.68],["los",466.88],["ojos",467.12],["los",468.08],["abre",468.18],["los",469.1],["vuelve",469.22],["a",469.62],["cerrar",469.74],["no",470.76],["cuelgues",470.88],["todavia",471.38],["te",472.38],["dice",472.56],["y",472.88],["se",473.54],["queda",473.7],["dormida",473.92],["con",474.88],["el",475.08],["movil",475.2],["apoyado",475.52],["en",476.02],["la",476.16],["almohada",476.26],["y",476.64],["tu",477.34],["te",477.52],["quedas",477.94],["mirando",478.26],["la",478.68],["pantalla",478.84],["escuchando",479.64],["como",480.24],["respira",480.6],["al",481.18],["rato",481.92],["con",482.58],["mucho",482.76],["cuidado",483.12],["para",483.84],["no",484.04],["despertarla",484.2],["cuelgas",485.4],["te",486.24],["quedas",486.38],["tumbado",486.68],["con",487.16],["una",487.72],["sonrisa",487.94],["enorme",488.6],["el",489.56],["dinosaurio",489.68],["te",490.26],["mira",490.44],["desde",490.64],["la",490.86],["pared",491.1],["al",491.76],["reves",491.94],["y",492.76],["el",492.92],["movil",493.06],["al",493.74],["cuatro",494],["por",494.25],["ciento",494.5],["vibra",494.76],["una",495.52],["ultima",495.76],["vez",496.22],["es",497.04],["un",497.24],["mensaje",497.38],["de",497.82],["ella",498],["lo",498.68],["ha",498.84],["escrito",498.92],["medio",499.22],["dormida",499.6],["dice",500.62],["manana",501.56],["despues",502.36],["del",502.58],["examen",502.88],["un",503.4],["cafe",504.04],["en",504.82],["persona",505],["sin",505.82],["camara",506.08],["y",507.1],["tu",507.16],["escribes",507.3],["si",508.12],["lo",508.96],["borras",509.1],["escribes",509.86],["claro",510.8],["lo",511.68],["borras",511.86],["y",512.72],["al",512.76],["final",512.88],["mandas",513.1],["si",513.98],["sin",514.72],["camara",514.92],["y",515.28],["sin",515.78],["dinosaurio",516.06],["ella",517.14],["responde",517.32],["con",517.96],["una",518.12],["carita",518.32],["riendose",518.7],["y",519.66],["el",519.88],["movil",520.02],["se",520.36],["apaga",520.58],["a",521.52],["veces",521.68],["pensamos",521.88],["que",522.44],["hablar",522.68],["en",522.88],["serio",523.12],["da",523.42],["miedo",523.66],["que",524.4],["la",524.56],["voz",524.68],["es",525],["mas",525.18],["arriesgada",525.36],["que",526],["un",526.2],["mensaje",526.34],["que",527.16],["la",527.28],["otra",527.4],["persona",527.58],["se",528.14],["va",528.34],["a",528.48],["fijar",528.6],["en",528.92],["todo",529.08],["lo",529.36],["que",529.58],["hacemos",529.7],["mal",529.98],["pero",530.34],["casi",530.9],["nunca",531.2],["es",531.52],["asi",531.86],["la",532.52],["otra",532.66],["persona",532.82],["no",533.34],["esta",533.56],["mirando",533.78],["tu",534.18],["pelo",534.34],["ni",534.96],["tu",535.14],["barbilla",535.26],["ni",536.1],["tu",536.16],["ceja",536.3],["esta",537.04],["escuchando",537.38],["tu",538.12],["voz",538.34],["y",539.08],["probablemente",539.12],["esta",539.9],["tan",540.2],["nerviosa",540.54],["como",541.16],["tu",541.4],["asi",542.04],["que",542.28],["la",542.84],["proxima",543.04],["vez",543.32],["que",543.74],["quieras",543.94],["hablar",544.32],["con",544.54],["alguien",544.8],["llamalo",545.76],["aunque",546.7],["sea",546.92],["con",547.22],["la",547.44],["camara",547.58],["apagada",547.84],["eso",548.82],["si",549.06],["mejor",549.64],["antes",550],["de",550.32],["las",550.54],["dos",550.72],["de",550.9],["la",551.08],["madrugada",551.16],["y",552.18],["quita",552.26],["el",552.54],["poster",552.66],["del",553.06],["dinosaurio",553.28]];var mf=(n,t=0)=>{for(let[e,i]of zE)if(i>=t&&e===n)return i;return t};var Ga=(n,t,e=200,i=200)=>{let s=new x(new ot(e,i),T(t,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},ve=(n,t={})=>{let{w:e=512,h:i=200,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64}=t;return ht(e,i,a=>{a.clearRect(0,0,e,i),a.fillStyle=s,a.beginPath(),a.roundRect(6,6,e-12,i-12,26),a.fill(),a.fillStyle=o,a.font=`900 ${r}px Fraunces`,a.textAlign="center",a.textBaseline="middle",n.forEach((l,c)=>a.fillText(l,e/2,i/2+(c-(n.length-1)/2)*r*1.1))})};function x0(n="#E9B44C"){let t=new st;t.add(_(2.4,2.4,9,T(n,{roughness:.5}),0,1.5,0));for(let i=0;i<6;i++)for(let s of[-1,1])t.add(_(.02,.8,1.1,T("#1A2233",{roughness:.1,metalness:.5}),s*1.21,2,-3.6+i*1.4));t.add(_(2.2,1,.02,T("#1A2233",{roughness:.1}),0,2,4.51));let e=_(.02,1.8,1,T("#2A2A34"),1.22,1.2,2.8);t.add(e);for(let i of[-3,3])for(let s of[-1,1]){let o=new x(new $t(.45,.45,.3,20),T("#1A1A20"));o.rotation.z=Math.PI/2,o.position.set(s*1.1,.45,i),t.add(o)}return t}function kE(n,t=.5){let e=new st,i=ht(1024,256,o=>{o.clearRect(0,0,1024,256);let r=gt(77);for(let a=0;a<70;a++){let l=o.createRadialGradient(r()*1024,128+(r()-.5)*90,0,0,0,0)}for(let a=0;a<40;a++){let l=r()*1024,c=128+(r()-.5)*70,h=40+r()*80,d=o.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,["rgba(200,180,255,.22)","rgba(255,220,200,.2)","rgba(170,200,255,.2)"][a%3]),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(0,0,1024,256)}o.fillStyle="rgba(20,10,30,.35)";for(let a=0;a<18;a++)o.beginPath(),o.ellipse(r()*1024,128+(r()-.5)*30,40+r()*60,6+r()*8,(r()-.5)*.3,0,7),o.fill();for(let a=0;a<2600;a++){let l=128+(r()+r()+r()-1.5)*70;o.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;let c=r()<.03?2.4:1.2;o.fillRect(r()*1024,l,c,c)}}),s=new x(new ot(400,100),new Gt({map:i,transparent:!0,depthWrite:!1,fog:!1,blending:Tn}));return s.position.set(0,60,-150),s.rotation.z=t,e.add(s),n.add(e),e}function GE(n,t=0,e=-1){for(let i=0;i<4;i++){let s=_(5,.22,.6,T("#5A3E2A",{roughness:1}),t,.1,e-i*1.1);s.receiveShadow=!0,n.add(s);for(let o=0;o<7;o++){let r=new x(new Ke(.16,.35,6),T(["#4F7A44","#6E9A50"][o%2]));r.position.set(t-2.1+o*.7,.38,e-i*1.1),n.add(r)}}}function H0(n,t=40,e=3,i=[-12,12,-40,4]){let s=gt(e),o=ht(256,512,r=>{r.clearRect(0,0,256,512),r.strokeStyle="#3E6A34",r.lineWidth=6,r.beginPath(),r.moveTo(128,512);for(let a=512;a>0;a-=20)r.lineTo(128+Math.sin(a*.05)*40,a);r.stroke();for(let a=0;a<60;a++){r.fillStyle=["#4F8A44","#6EA850","#3E6A34"][a%3],r.beginPath();let l=s()*512;r.ellipse(128+Math.sin(l*.05)*40+(s()-.5)*60,l,16,10,s()*3,0,7),r.fill()}});for(let r=0;r<t;r++){let a=1.5+s()*4,l=Ct(o,a*.5,a),c=s()<.5?-1:1;l.position.set(c*(8.8+s()*.4),a/2,i[2]+s()*(i[3]-i[2])),l.rotation.y=c*-Math.PI/2,n.add(l)}}function gf(n,t=200,e=5,i=10,s=30,o=2){let r=gt(e),a=ht(64,64,l=>{l.clearRect(0,0,64,64),l.fillStyle="#6E9A50";for(let c=0;c<7;c++)l.beginPath(),l.moveTo(10+c*7,64),l.lineTo(14+c*7+(c-3)*3,10+c%3*8),l.lineTo(18+c*7,64),l.fill()});for(let l=0;l<t;l++){let c=Ct(a,.5,.5);c.position.set((r()-.5)*i,.25,o-r()*s),c.rotation.y=r()*3,n.add(c)}}rt.pasteleria=n=>{n.fog=new yt("#F3D2C0",.02),n.add(In(16,14,"#F2E6DA","#E2CFC0",8)),n.add(_(16,5,.3,T("#E89AA8"),0,2.5,-3.2));for(let i=0;i<6;i++)n.add(_(.12,5,.05,T("#F6C2CC"),-6+i*2.4,2.5,-3.02));n.add(_(5.4,1,.9,T("#8A5A3C"),0,.5,-1.2)),n.add(_(5.5,.08,1,T("#F4EEE6"),0,1.04,-1.2)),n.add(_(3.6,.1,.5,T("#F4EEE6"),0,2.1,-3)),n.add(_(3.6,.1,.5,T("#F4EEE6"),0,2.9,-3));let t=Ct(ve(["PASTELER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);t.position.set(0,3.9,-3),n.add(t),n.add(new mt("#FFF0F0","#A07060",1));let e=zt("#FFE6C8",1.8,[3,8,6],8,30);n.add(e);for(let i=0;i<3;i++){let s=new Vt("#FFD8A8",5,7,1.6);s.position.set(-2+i*2,3.4,-.5),n.add(s)}};rt.espacio=n=>{n.background=new et("#05060E"),on(n,2600,200,3),n.add(new mt("#8FA8FF","#101020",.5));let t=new hi("#FFF4E0",3.2);t.position.set(-10,6,8),n.add(t)};rt.aula=n=>{n.fog=new yt("#E8DCC8",.02),n.add(In(16,16,"#C9B89A","#BBA98A",10)),n.add(_(16,5,.3,T("#E8DCC0"),0,2.5,-3.6)),n.add(_(4.4,1.8,.06,T("#2F5A48"),0,2.3,-3.42)),n.add(_(4.6,.1,.2,T("#8E6242"),0,1.36,-3.35));let t=Ct(ht(512,200,e=>{e.clearRect(0,0,512,200),e.fillStyle="#F4F0E4",e.font="700 60px Caveat",e.fillText("EXAMEN  \u2014  2 + 2 = ?",30,90),e.fillText("x\xB2 \u2212 9 = 0",60,170)}),3.4,1.3);t.position.set(0,2.35,-3.38),n.add(t),n.add(new mt("#FFFFFF","#9A8A70",1)),n.add(zt("#FFE8C8",2.2,[-6,8,6],10,40))};rt.ruaV=(n,t)=>{sr(n,{seed:t.seed||0,night:t.night,dusk:t.dusk}),t.selva&&(H0(n,60,4),gf(n,260,6,9,40))};rt.apagon=(n,t)=>{n.fog=new yt("#0A0C18",.03),Qt(n,-170,500,240,[[0,"#04050C"],[.6,"#0C1028"],[1,"#1A1A34"]]),on(n,1800,200,4),Ba(n,!0);let e=6,i=0;for(;e>-60;){let s=7+i*37%5;n.add(Ki(300+i,{x:13,z:e-s/2,w:8,d:s,floors:5,side:-1,night:!0,lit:0})),n.add(Ki(400+i,{x:-13,z:e-s/2,w:8,d:s,floors:6,side:1,night:!0,lit:0})),e-=s,i++}n.add(new mt("#5A64A8","#141420",.5)),n.add(zt("#8A9AE0",.7,[-10,20,10],30,90))};rt.azotea=(n,t)=>{n.background=new et("#03040A"),n.fog=new yt("#060814",.008),on(n,4200,200,9),kE(n,t.ang??.45),ei(n,-60,300,30,["#0E1020","#121428","#161830"],!1,7);let e=_(16,.3,12,T("#3A3A44",{roughness:1}),0,-.15,-2);e.receiveShadow=!0,n.add(e),n.add(_(16,.5,.2,T("#4A4A54"),0,.25,-8)),n.add(_(1.4,1.2,1.4,T("#4A4A54"),4.5,.6,-5)),n.add(new mt("#6A78C8","#141420",.55)),n.add(zt("#9AAAF0",.6,[-6,10,6],12,40))};rt.panaderia=n=>{rt.pasteleria(n);let t=Ct(ve(["PANADER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);t.position.set(0,3.9,-2.98),n.add(t)};rt.metro=n=>{n.background=new et("#0A0C10"),n.fog=new yt("#0C1014",.07);let t=T("#4A4E54",{roughness:.9,side:ln}),e=new x(new $t(3.2,3.2,60,32,1,!0,0,Math.PI),t);e.rotation.set(Math.PI/2,0,Math.PI/2),e.rotation.order="YXZ";let i=new st,s=new x(new $t(3.2,3.2,60,32,1,!0),t);s.rotation.x=Math.PI/2,s.position.set(0,1.2,-20),i.add(s),n.add(i);let o=_(6.4,.1,60,T("#2A2C30"),0,-.05,-20);n.add(o);for(let r of[-.75,.75])n.add(_(.08,.12,60,T("#8A8E98",{metalness:.8,roughness:.3}),r,.1,-20));for(let r=0;r<40;r++)n.add(_(2.2,.08,.2,T("#3A2E26"),0,.03,5-r*1.5));for(let r=0;r<6;r++){let a=new Vt("#FFE0A0",4,8,1.8);a.position.set(2.2,3,2-r*8),n.add(a);let l=Wt("#FFE0A0",.5,.9);l.position.copy(a.position),n.add(l)}n.add(new mt("#8A90A0","#202024",1.1))};rt.bosque=(n,t)=>{n.fog=new yt(t.nieve?"#E8EEF4":"#C8D0B8",.025),Qt(n,-100,500,200,t.nieve?[[0,"#9AB0C8"],[1,"#EEF2F6"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),Ga(n,t.nieve?"#F2F4F8":"#6E8A48");let e=gt(14);for(let i=0;i<26;i++)pe(n,(e()-.5)*30,-4-e()*22,1.2+e()*.8,t.nieve?["#4A6A5A","#5A7A6A","#E8EEF4","#FFFFFF"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],i);if(t.ruina){let i=Ki(55,{x:6,z:-14,w:10,d:8,floors:5,side:-1,night:!1,lit:0,col:"#A8A49A"});n.add(i),H0(n,0)}n.add(new mt("#E9EEFF","#5A6A4A",.95)),n.add(zt("#FFE8C0",2.4,[-10,14,8],18,60))};rt.rio=(n,t)=>{rt.parque(n,t);let e=new x(new ot(60,3.4),new At({color:"#4A8AB0",roughness:.08,metalness:.3}));e.rotation.x=-Math.PI/2,e.position.set(0,.02,-3.6),n.add(e)};rt.playa=(n,t)=>{let e=!!t.dusk;n.fog=new yt(e?"#F2A880":"#CFE8F0",.006),Qt(n,-200,900,300,e?[[0,"#3A3A78"],[.45,"#C86A88"],[.75,"#F6A060"],[1,"#FFD890"]]:[[0,"#4F9AD8"],[.6,"#9FD0E8"],[1,"#E8F4F0"]]);let i=Wt(e?"#FFC070":"#FFFFF0",e?30:16,.9);i.position.set(0,e?6:40,-220),i.material.fog=!1,n.add(i);let s=Ga(n,"#E8D4A0"),o=new x(new ot(800,400),new At({color:e?"#5A6AA0":"#3A9AC0",roughness:.12,metalness:.4}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-206),n.add(o);let r=_(800,.02,.6,T("#F4F8FA"),0,.04,-6.2);if(n.add(r),n.userData.foam=r,t.roca){let a=new x(new On(1.1,0),T("#7A6A60"));a.scale.set(1.4,.55,1),a.position.set(0,.25,-1),a.castShadow=a.receiveShadow=!0,n.add(a)}n.add(new mt(e?"#FFC8A8":"#E9F4FF","#C8A878",1)),n.add(zt(e?"#FFB070":"#FFF0D0",e?2.2:3,[0,e?5:16,-14],16,60))};rt.svalbard=n=>{n.fog=new yt("#C8D8E8",.02),Qt(n,-200,700,260,[[0,"#4A5A8A"],[.6,"#A8B8D8"],[1,"#E8EEF8"]]),Ga(n,"#F4F6FA");let t=gt(19);for(let l=0;l<8;l++){let c=new x(new Ke(10+t()*12,10+t()*10,7),T("#E8EEF4",{roughness:1}));c.position.set(-40+l*12,4,-40-t()*30),n.add(c)}let e=new x(new le(14,32,16,0,Math.PI*2,0,Math.PI/2),T("#EEF2F6",{roughness:1}));e.scale.y=.5,e.position.set(0,0,-20),n.add(e);let i=_(3,4.4,6,T("#9A9EA4",{roughness:.8}),0,1.6,-6.5);i.rotation.x=-.18,n.add(i);let s=_(1.4,2.2,.1,T("#4A4E56",{metalness:.5}),0,1.1,-3.45);n.add(s);let o=ye(2.6,1,"#7FE8FF",1.3);o.position.set(0,3.1,-3.3),o.rotation.x=-.18,n.add(o);let r=Wt("#7FE8FF",4,.35);r.position.set(0,3.1,-3),n.add(r);let a=[];for(let l=0;l<300;l++){let c=Wt("#FFFFFF",.05,.9);n.add(c),a.push([c,t()*20-10,t()*8,t()*12-8,t()])}n.userData.snow=a,n.add(new mt("#D8E8FF","#8A9AB0",1.1)),n.add(zt("#F0F4FF",1.6,[-8,10,8],16,50))};rt.huerto=(n,t)=>{rt.parque(n,t),GE(n,0,-1.4)};rt.biblio=n=>{n.fog=new yt("#4A3A2A",.03),n.add(Sn(18,14,"#6D4A33")),n.add(_(18,6,.3,T("#5A3E2A"),0,3,-3.4));let t=gt(8);for(let s=0;s<5;s++){n.add(_(14,.06,.4,T("#3E2A1C"),0,.5+s*.9,-3.05));for(let o=0;o<60;o++){let r=.1+t()*.1,a=.5+t()*.3;n.add(_(r,a,.3,T(["#8A3A2A","#2F5A48","#3A4F7A","#C9A06A","#6A3A5A"][o%5]),-6.8+o*.23,.5+s*.9+a/2+.03,-3.05))}}n.add(new mt("#FFE8C8","#3A2A1C",.7));let e=new Vt("#FFC880",10,8,1.6);e.position.set(0,2.6,.5),n.add(e);let i=Wt("#FFC880",1,.4);i.position.copy(e.position),n.add(i)};rt.hotel=n=>{n.fog=new yt("#E8D8C0",.02),n.add(Sn(18,14,"#8A5A3A")),n.add(_(18,6,.3,T("#C8B898"),0,3,-3.4));for(let i of[-3,3]){n.add(_(2.4,2.6,.05,T("#9FC8E8",{roughness:.05,metalness:.3,transparent:!0,opacity:.35}),i,2.4,-3.22));let s=Ct(ht(256,256,o=>{o.clearRect(0,0,256,256),o.strokeStyle="#FFFFFF",o.lineWidth=3;for(let r=0;r<9;r++)o.beginPath(),o.moveTo(128,128),o.lineTo(128+Math.cos(r*.7)*140,128+Math.sin(r*.7)*140),o.stroke()}),2.4,2.4);s.position.set(i,2.4,-3.18),n.add(s)}let t=_(3.2,.6,2.4,T("#F4F0E4"),0,.3,-1.6);n.add(t),n.add(_(3.3,1.4,.2,T("#6A3A2A"),0,.7,-2.8)),H0(n,0);let e=Ct(ht(256,256,i=>{i.clearRect(0,0,256,256);for(let s=0;s<90;s++)i.fillStyle=["#4F8A44","#6EA850"][s%2],i.beginPath(),i.ellipse(__sr()*256,__sr()*120,12,8,1,0,7),i.fill()}),3,3);e.position.set(3,3.6,-3.15),n.add(e),n.add(new mt("#FFF0E0","#8A6A4A",1)),n.add(zt("#FFE0B0",2,[-4,8,6],10,30))};rt.selva=n=>{n.fog=new yt("#7AA870",.05),Qt(n,-100,400,200,[[0,"#4A7A5A"],[1,"#B8D8A0"]]),Ga(n,"#3E5A2A");let t=gt(23);for(let e=0;e<40;e++)pe(n,(t()-.5)*26,-2-t()*18,1.6+t(),["#1E4A24","#2E6A34","#4A8A3E","#7AB048"],e);gf(n,160,9,12,12,3),n.add(new mt("#D8F0C8","#2A3A1A",.9)),n.add(zt("#FFF0C0",2.2,[-6,14,4],14,50))};rt.desierto=n=>{rt.sabana(n,{})};var U0=(n,t,e=200,i=200)=>{let s=new x(new ot(e,i),T(t,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s};var VE=(n,t={})=>{let{w:e=512,h:i=360,size:s=92,col:o="#1E2A55"}=t,r=Array.isArray(n)?n:[n];return ht(e,i,a=>{a.fillStyle="#FBF8EE",a.fillRect(0,0,e,i),a.strokeStyle="#D8D0BC",a.lineWidth=4,a.strokeRect(6,6,e-12,i-12),a.fillStyle=o,a.font=`700 ${s}px Caveat`,a.textAlign="center",a.textBaseline="middle",r.forEach((l,c)=>a.fillText(l,e/2,i/2+(c-(r.length-1)/2)*s*1.05))})};function rr(n,t=.9,e={}){let i=VE(n,e),s=new x(new ot(t,t*(e.h||360)/(e.w||512)),new At({map:i,roughness:.9,emissive:"#FFFFFF",emissiveMap:i,emissiveIntensity:e.glow??.25}));return s.renderOrder=3,s}function Va(n={}){let{w:t=10,h:e=7,col:i="#E8C8A0",win:s=[0,2.6,2,1.8],night:o=!1,inner:r="#F2D49A",lit:a=o,brick:l=!1,sill:c=.9}=n,h=new st,[d,f,p,g]=s,E=()=>l?new At({map:Oa(i,3,3),roughness:.95}):T(i,{roughness:.9}),m=d-p/2+t/2,u=t/2-(d+p/2),A=f-g/2,v=e-(f+g/2);h.add(_(m,e,.3,E(),-t/2+m/2,e/2,0)),h.add(_(u,e,.3,E(),t/2-u/2,e/2,0)),h.add(_(p,A,.3,E(),d,A/2,0)),h.add(_(p,v,.3,E(),d,e-v/2,0));let y=T("#F4F0E4");for(let[z,k,X,j]of[[d-p/2,f,.1,g+.1],[d+p/2,f,.1,g+.1],[d,f+g/2,p+.2,.1],[d,f,.05,g]])h.add(_(X,j,.36,y,z,k,0));h.add(_(p+.4,.1,.5,y,d,f-g/2-.03,.12));let I=3.2,C=T(r,{roughness:.9});h.add(_(p+3,e,.2,C,d,e/2,-I)),h.add(_(.2,e,I,C,d-p/2-1.4,e/2,-I/2)),h.add(_(.2,e,I,C,d+p/2+1.4,e/2,-I/2)),h.add(_(p+3,.2,I,T("#8A6A4A"),d,A-c,-I/2)),h.add(_(p+3,.2,I,C,d,f+g/2+.5,-I/2));let R=new Vt("#FFC880",a?9:2.5,7,1.4);R.position.set(d,f+.6,-1.2),h.add(R);let P=ye(p+2.6,e*.6,"#FFD9A0",a?.35:.08);P.position.set(d,f,-I+.12),h.add(P);let b=_(p-.04,g,.06,T("#E8E2D2",{roughness:.8}),d,f,.1);b.castShadow=!1,h.add(b);let M=[];for(let z=0;z<10;z++){let k=_(p-.04,.015,.07,"#B8B0A0",d,0,.11,!1);h.add(k),M.push([k,z])}let L=z=>{let k=Math.max(.001,g*z);b.scale.y=k/g,b.position.y=f+g/2-k/2,b.visible=z>.01,M.forEach(([X,j])=>{let Z=f+g/2-(j+.5)*g/10;X.visible=z>.01&&Z>f+g/2-k,X.position.y=Z})};return L(0),h.userData={persiana:L,luz:z=>{R.intensity=z?9:2.5,P.material.emissiveIntensity=z?.35:.08},win:s,lamp:R},h.children.forEach(z=>{z.castShadow=z.castShadow??!0,z.receiveShadow=!0}),h}function or(n={}){let{col:t="#E8C8A0",roof:e="#A8442E",w:i=7,h:s=5.6,d:o=7,door:r="#3E6A5A",night:a=!1}=n,l=new st;l.add(_(i,s,o,T(t,{roughness:.9}),0,s/2,-o/2));let c=new x(new $t(.01,i*.62,2.4,4,1),T(e,{roughness:.8}));c.rotation.y=Math.PI/4,c.scale.set(1,1,o/i),c.position.set(0,s+1.2,-o/2),c.castShadow=!0,l.add(c),l.add(_(1.1,2.1,.1,T(r),0,1.05,.02)),l.add(_(.08,.08,.08,"#E9B44C",.38,1,.1));let h=()=>new At({color:"#1A2233",emissive:a?"#FFC880":"#000",emissiveIntensity:a?.7:0,roughness:.1,metalness:.3});for(let[d,f]of[[-2.2,1.6],[2.2,1.6],[-2.2,4.1],[2.2,4.1]])l.add(_(1.3,1.2,.06,h(),d,f,.03)),l.add(_(1.5,.1,.2,"#F4F0E4",d,f-.65,.08));return l.add(_(2,.2,1.2,T("#B8AC9D"),0,.1,.6)),l.children.forEach(d=>{d.castShadow=!0,d.receiveShadow=!0}),l}function B0(n=4){let t=new st,e=gt(n*7);for(let i=0;i<n*3;i++){let s=new x(new le(.42+e()*.12,12,10),T(["#3E6A34","#4F7A44","#5A8A48"][i%3],{roughness:1}));s.position.set(-n/2+i/3+.15,.5+e()*.25,(e()-.5)*.2),s.castShadow=!0,t.add(s)}return t}function Ef(n=8,t="#E8E2D2"){let e=new st;for(let i=0;i<=n*4;i++)e.add(_(.1,1.3,.05,T(t),-n/2+i*.25,.65,0));for(let i of[.35,1.05])e.add(_(n,.08,.06,T(t),0,i,-.04));return e.children.forEach(i=>i.castShadow=!0),e}function Wa(){let n=new st,t=gt(4);for(let e=0;e<7;e++){let i=new x(new le(.35,12,10),T("#3E6A34",{roughness:1}));i.position.set((t()-.5)*1.4,.35+t()*.3,(t()-.5)*.5),n.add(i)}for(let e=0;e<16;e++){let i=new x(new le(.08,10,8),T(["#D8344A","#E8667F"][e%2],{roughness:.5}));i.position.set((t()-.5)*1.5,.55+t()*.4,(t()-.5)*.6+.2),n.add(i)}return n.children.forEach(e=>e.castShadow=!0),n}function WE(){let n=new st;n.add(_(2.2,2,1.8,T("#8A6A4A",{roughness:.9}),0,1,0));let t=_(2.6,.12,2.3,T("#5A3E2A"),0,2.12,0);return n.add(t),n.add(_(.8,1.5,.05,T("#5A3E2A"),0,.75,.92)),n.children.forEach(e=>{e.castShadow=!0,e.receiveShadow=!0}),n}function yf(n=.6){let t=_(n,n*.8,n,T("#C9A06A",{roughness:.9}),0,n*.4,0);return t.add(_(n*1.01,.06,.15,T("#E8D8A8"),0,n*.4,0)),t}function Af(){let n=new st;n.add(_(.04,1.4,.04,T("#E8667F"),0,.7,0));let t=new x(new le(.28,16,12),new At({color:"#FF8AA8",emissive:"#FF6A90",emissiveIntensity:.5}));t.scale.set(1.3,.8,.8),t.position.y=1.5,n.add(t);let e=new x(new Qe(.18,.04,8,16,Math.PI*1.2),T("#FF8AA8"));e.position.set(.25,1.75,0),n.add(e);let i=Wt("#FF9AB8",1.2,.4);return i.position.y=1.5,n.add(i),n}function vf(n=.9,t=1.2){let e=ht(360,480,o=>{o.fillStyle="#BFE0F2",o.fillRect(0,0,360,480),o.fillStyle="#FFFFFF",o.beginPath(),o.ellipse(180,270,95,55,0,0,7),o.fill(),o.beginPath(),o.ellipse(270,200,30,50,.5,0,7),o.fill();for(let r of[120,150,210,240])o.fillRect(r,300,16,100);o.fillStyle="#F2C1E0",o.beginPath(),o.moveTo(170,240),o.quadraticCurveTo(80,90,40,140),o.quadraticCurveTo(100,180,170,260),o.fill(),o.fillStyle="#E9B44C",o.beginPath(),o.moveTo(280,160),o.lineTo(300,100),o.lineTo(295,165),o.fill(),o.fillStyle="#7F6BC4",o.font="700 46px Caveat",o.textAlign="center",o.fillText("\xA1VUELA ALTO!",180,455)}),i=new st;i.add(_(n+.08,t+.08,.04,"#2A1E18",0,0,0));let s=new x(new ot(n,t),T("#fff"));return s.material.map=e,s.position.z=.025,i.add(s),i}function Tf(n=.9,t=1.2){let e=ht(360,480,o=>{o.fillStyle="#1E1A30",o.fillRect(0,0,360,480),o.fillStyle="#E8667F",o.beginPath(),o.arc(180,210,120,0,7),o.fill(),o.fillStyle="#1E1A30",o.beginPath(),o.arc(180,210,40,0,7),o.fill(),o.fillStyle="#F2C14E",o.font="900 60px Fraunces",o.textAlign="center",o.fillText("LOS GRILLOS",180,420)}),i=new st;i.add(_(n+.08,t+.08,.04,"#111",0,0,0));let s=new x(new ot(n,t),T("#fff"));return s.material.map=e,s.position.z=.025,i.add(s),i}function Mf(n="#3A4F7A",t="FILOSOF\xCDA"){let e=new st;e.add(_(.5,.64,.06,T(n),0,0,0));let i=ht(256,128,o=>{o.fillStyle=n,o.fillRect(0,0,256,128),o.fillStyle="#F2C14E",o.font="900 40px Fraunces",o.textAlign="center",o.fillText(t,128,76)}),s=new x(new ot(.46,.23),T("#fff"));return s.material.map=i,s.position.z=.032,e.add(s),e.userData.label=s,e}var XE=(n,t)=>{rt.quarto(n,t);let e=vf();e.position.set(-3,2.8,-2.8),n.add(e)};rt.cuartoYo=(n,t)=>{XE(n,t);let e=Va({w:18,h:9,col:t.night?"#7A6A88":"#E8C8A0",win:[1,2.2,1.7,1.6],night:!!t.night,lit:t.lit??!!t.night,inner:"#F2C8D0"});e.position.set(0,-.2,-6.2),n.add(e),n.userData.her=e;let i=Af();i.position.set(-.4,.4,-8.6),i.scale.setScalar(.9),n.add(i);let s=Tf(.7,.9);s.position.set(1.9,2.6,-9.2),n.add(s),t.night&&on(n,600,120,2)};rt.cuartoElla=(n,t)=>{rt.sala(n,{wall:"#6E5A9A",night:t.night}),n.add(_(2.4,.45,3.2,T("#6B4A33"),1.7,.25,-1.4)),n.add(_(2.3,.3,3,T("#F3EEE4"),1.7,.6,-1.4)),n.add(_(2.38,.22,2,T("#E8667F",{roughness:.9}),1.7,.8,-.7));let e=Af();e.position.set(-3.2,0,-2.2),n.add(e);let i=Tf();i.position.set(-3.6,2.8,-2.8),n.add(i);let s=Va({w:18,h:9,col:t.night?"#6A5A50":"#D8B890",win:[-1,2.2,1.7,1.6],night:!!t.night,lit:t.lit??!!t.night,inner:"#C8D8E8"});s.position.set(0,-.2,-6.2),n.add(s),n.userData.me=s;let o=vf(.6,.8);o.position.set(-2.2,2.6,-9.2),n.add(o),t.night&&on(n,600,120,2)};rt.entreCasas=(n,t)=>{let e=!!t.night;n.background=new et(e?"#0A0C1E":"#9FC8E8"),n.fog=new yt(e?"#0E1028":"#CFE0EE",.02),Qt(n,-60,300,140,e?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),e&&on(n,1600,120,5),U0(n,e?"#24301E":"#6E9A50");let i=Va({w:9,h:8,col:e?"#6A5A50":"#D8B890",win:[0,4.2,1.7,1.8],night:e,lit:e,inner:"#C8D8E8"});i.position.set(-2.3,0,-1),i.rotation.y=.62,n.add(i);let s=Va({w:9,h:8,col:e?"#7A6A88":"#E8C8A0",win:[0,4.2,1.7,1.8],night:e,lit:e,inner:"#F2C8D0"});s.position.set(2.3,0,-1),s.rotation.y=-.62,n.add(s),n.userData.me=i,n.userData.her=s;let o=Ef(10);o.rotation.y=Math.PI/2,o.position.set(0,0,2),n.add(o),n.add(new mt(e?"#6E74C0":"#E9EEFF",e?"#1A1A24":"#6A5A4A",e?.55:1)),n.add(zt(e?"#9FB0FF":"#FFD29A",e?.5:2.6,[6,14,10],14,40))};rt.barrio=(n,t)=>{let e=!!t.night,i=!!t.dusk;n.fog=new yt(e?"#1A1A30":i?"#E8A880":"#F2E2C8",.012),Qt(n,-120,500,200,e?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:i?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),U0(n,e?"#24301E":"#6E9A50");let s=_(200,.02,6,T(e?"#2A2A30":"#55545C",{roughness:.9}),0,.01,4);s.receiveShadow=!0,n.add(s);let o=_(200,.1,2,T("#B8AC9D"),0,.05,.2);o.receiveShadow=!0,n.add(o);let r=[[-13.5,"#C8D8B0","#5A6E8A"],[-4.5,"#D8B890","#A8442E"],[4.5,"#E8C8A0","#7A4A8A"],[13.5,"#B8D0E0","#A8442E"],[22.5,"#E8D8A8","#5A6E8A"],[-22.5,"#E0B8B0","#3E6A5A"]];for(let[h,d,f]of r){let p=or({col:d,roof:f,night:e});p.position.set(h,0,-3),n.add(p)}let a=B0(3);a.position.set(-7.6,0,-1.4),n.add(a);let l=B0(3);l.position.set(-1.4,0,-1.4),n.add(l);let c=B0(3);c.position.set(7.6,0,-1.4),n.add(c);for(let h of[-9,0,9,18])pe(n,h,-11,1.4,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(h));ei(n,-60,300,16,["#B8C8D8","#A8B8C8","#98A8B8"],e,9),n.add(new mt(e?"#6E74C0":"#E9EEFF","#6A5A4A",e?.6:1.05)),n.add(zt(e?"#9FB0FF":i?"#FFB080":"#FFD29A",e?.6:2.8,[-14,16,12],24,70))};rt.jardin=(n,t)=>{let e=!!t.dusk;n.fog=new yt(e?"#E8A880":"#F2E2C8",.015),Qt(n,-100,400,200,e?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),U0(n,"#6E9A50");let i=Ef(16);i.rotation.y=Math.PI/2,i.position.set(0,0,-2),n.add(i);let s=Wa();s.position.set(1.6,0,-1.2),n.add(s);let o=Wa();o.position.set(2.8,0,-2.6),n.add(o);let r=WE();r.position.set(-2.4,0,-3.2),n.add(r);let a=or({col:"#D8B890",roof:"#A8442E"});a.position.set(-5,0,-9),a.rotation.y=0,n.add(a);let l=or({col:"#E8C8A0",roof:"#7A4A8A"});l.position.set(5,0,-9),n.add(l);for(let c of[-12,12])pe(n,c,-8,1.3,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(c));n.add(new mt("#E9EEFF","#6A5A4A",1.05)),n.add(zt(e?"#FFB080":"#FFD29A",2.8,[-10,14,10],14,50)),n.userData.caseta=r};rt.esquina=(n,t)=>{rt.barrio(n,t)};rt.concurso=n=>{n.background=new et("#140C24"),n.fog=new yt("#1A1030",.03);let t=_(20,.2,12,T("#2A1E48",{metalness:.3,roughness:.4}),0,-.1,-2);t.receiveShadow=!0,n.add(t);for(let o=0;o<9;o++){let r=Wt(["#FF5A9A","#5AC8FF","#F2C14E"][o%3],1,.9);r.position.set(-6+o*1.5,5,-6),n.add(r)}let e=Ct(ve(["\xBFQUI\xC9N SABE M\xC1S?"],{bg:"#3A1E6A",fg:"#F2C14E",size:90,w:1024,h:180}),6,1.05);e.position.set(0,4,-5.8),n.add(e);let i=_(1.2,1.1,.7,T("#C9361F",{metalness:.3}),0,.55,-.6);n.add(i),n.add(_(1.3,.1,.8,T("#F2C14E"),0,1.12,-.6)),n.add(new mt("#B8A8FF","#2A1A3A",.9));let s=new yn("#FFF2D8",60,20,.5,.5,1.2);s.position.set(0,8,4),s.target.position.set(0,1,-.6),s.castShadow=!0,n.add(s,s.target)};rt.residencia=n=>{n.fog=new yt("#E8DCC8",.02),n.add(Sn(20,14,"#8A6A4A")),n.add(_(20,4,.3,T("#E8DCC0"),0,2,-3.4));for(let t=0;t<8;t++){n.add(_(1,2.2,.08,T("#6B4A33"),-7+t*2,1.1,-3.2));let e=Ct(ve([String(t+1)],{bg:"#F2C14E",fg:"#2A2A34",size:90,w:160,h:140}),.4,.35);e.position.set(-7+t*2,2.5,-3.15),n.add(e)}n.add(new mt("#FFFFFF","#9A8A70",1)),n.add(zt("#FFE8C8",2,[-6,8,6],12,40))};var qa=(n,t,e=200,i=200)=>{let s=new x(new ot(e,i),T(t,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},Xa=["#2E4F2C","#3B6636","#55813F","#A9B65A"],Sf=["#0E1A16","#13221C","#1A2C22","#22382A"],Ya=(n,t=-60,e="#7A8AA8",i="#F4F6FA",s=4,o=9)=>{let r=gt(s);for(let a=0;a<o;a++){let l=14+r()*16,c=12+r()*10,h=new x(new Ke(c,l,7),T(e,{roughness:1}));if(h.position.set(-70+a*17+r()*6,l/2-1,t-r()*25),n.add(h),i){let d=new x(new Ke(c*.34,l*.34,7),T(i,{roughness:1}));d.position.set(h.position.x,l-l*.17-1,h.position.z),n.add(d)}}},O0=(n,t,e,i,s,o="#4A8AB0",r=!1)=>{let a=new x(new sn(1,48),new At({color:o,roughness:.08,metalness:.35,emissive:r?"#0A1A30":"#000",emissiveIntensity:r?.6:0}));return a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.position.set(t,.02,e),a.receiveShadow=!0,n.add(a),a};rt.albergue=(n,t)=>{let e=!!t.dusk;n.fog=new yt(e?"#E8B090":"#D8E4E8",.012),Qt(n,-200,700,260,e?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),Ya(n,-70,e?"#6A5A88":"#7A8EAE"),qa(n,"#6E9A48");let i=or({col:"#9A6A44",roof:"#5A3A2A",w:9,h:4.2,d:6,door:"#4A2E1E"});i.position.set(-3.5,0,-7),n.add(i);let s=Ct(ve(["ALBERGUE LOS PINOS"],{bg:"#4A2E1E",fg:"#F2C14E",size:70,w:900,h:150}),3.2,.54);s.position.set(-3.5,3.4,-6.9),n.add(s),O0(n,6,-9,6,3.2);let o=gt(31);for(let r=0;r<22;r++){let a=(o()-.5)*40;Math.abs(a+3.5)<6&&r<14||pe(n,a,-10-o()*16,1.3+o()*.7,Xa,r)}for(let[r,a]of[[-9,-3],[9,-4],[-11,-6]])pe(n,r,a,1.4,Xa,r|0);n.add(new mt("#E9EEFF","#5A6A4A",1)),n.add(zt(e?"#FFB080":"#FFE2B0",e?2.2:2.8,[-10,16,10],16,70))};rt.gymkana=(n,t)=>{n.fog=new yt("#D8E4E8",.012),Qt(n,-200,700,260,[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),Ya(n,-70),qa(n,"#7AA850"),O0(n,0,-9,9,3.4);let e=gt(7);for(let s=0;s<18;s++)pe(n,(e()-.5)*44,-14-e()*14,1.3+e()*.6,Xa,s);let i=new x(new sn(1,32),T("#6A4A2E",{roughness:.4}));i.rotation.x=-Math.PI/2,i.scale.set(1.6,1,1),i.position.set(1.2,.015,-1.2),n.add(i);for(let s of[-3,3]){let o=new x(new Ke(.18,.45,12),T("#F2A766"));o.position.set(s,.22,.8),n.add(o)}n.add(new mt("#E9EEFF","#5A6A4A",1)),n.add(zt("#FFE2B0",2.8,[-10,16,10],16,70))};rt.lagoNoche=(n,t)=>{n.background=new et("#05071A"),n.fog=new yt("#0A0E24",.02),on(n,4200,200,11),Qt(n,-150,600,220,[[0,"#03040E"],[.6,"#0E1434"],[1,"#22284A"]]),Ya(n,-80,"#141A30","#3A4460",6),qa(n,"#1E2A20"),O0(n,0,-8,12,4,"#1A2A48",!0);let e=gt(17);for(let o=0;o<24;o++){let r=(e()-.5)*40;pe(n,r,-14-e()*14,1.3+e()*.6,Sf,o)}for(let[o,r]of[[-6,-2],[6.5,-3],[-8,-5]])pe(n,o,r,1.3,Sf,o*3|0);let i=Wt("#F4F0D8",5,.9);i.position.set(14,22,-90),i.material.fog=!1,n.add(i),n.add(new mt("#6A78C8","#10141E",.55));let s=new hi("#9AA8E8",.6);s.position.set(8,12,-6),n.add(s)};rt.cima=(n,t)=>{n.fog=new yt("#E4EEF4",.006),Qt(n,-200,900,300,[[0,"#2F6AB8"],[.55,"#8EC0E8"],[1,"#F4F8FA"]]);let e=new x(new ot(800,800),T("#F6F8FA",{roughness:1}));e.rotation.x=-Math.PI/2,e.position.y=-14,n.add(e);let i=gt(9);for(let l=0;l<40;l++){let c=Wt("#FFFFFF",18+i()*14,.55);c.position.set((i()-.5)*300,-12+i()*3,-40-i()*200),n.add(c)}for(let l=0;l<6;l++){let c=10+i()*8,h=new x(new Ke(8+i()*6,c,6),T("#8A8EA0"));h.position.set(-60+l*24,-14+c/2,-90-i()*40),n.add(h);let d=new x(new Ke(3,c*.3,6),T("#F4F6FA"));d.position.set(h.position.x,-14+c*.85,h.position.z),n.add(d)}let s=new x(new $t(4.5,9,14,9),T("#8A8070",{roughness:1}));s.position.set(0,-7,-1),n.add(s);let o=new x(new sn(4.6,9),T("#9A9070",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,-1),n.add(o);for(let l=0;l<10;l++){let c=new x(new On(.3+i()*.4),T("#7A7262")),h=i()*6.28;c.position.set(Math.cos(h)*(3+i()),.1,-1+Math.sin(h)*(2.5+i())),!(c.position.z>1.2)&&n.add(c)}n.add(_(.5,1,.5,T("#C8C0A8"),-2.6,.5,-2.6));let r=_(.06,.9,.06,T("#3A3A40"),-2.6,1.45,-2.6);n.add(r),n.add(_(.5,.06,.06,T("#3A3A40"),-2.6,1.6,-2.6));let a=Ct(ve(["PICO \xB7 2.130 m"],{bg:"#FBF7EC",fg:"#2A2A34",size:70,w:600,h:150}),1,.25);a.position.set(-2.6,.75,-2.34),n.add(a),n.add(new mt("#EEF4FF","#8A8070",1.05)),n.add(zt("#FFF0D0",3,[-8,18,10],12,60))};rt.sendero=(n,t)=>{n.fog=new yt("#C8D8C8",.02),Qt(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),Ya(n,-60,"#7A8EAE"),qa(n,"#6E8A48");let e=new x(new ot(2.2,60),T("#B49A72",{roughness:1}));e.rotation.x=-Math.PI/2,e.position.set(0,.012,-20),n.add(e);let i=gt(23);for(let s=0;s<30;s++){let o=i()<.5?-1:1;pe(n,o*(2.6+i()*12),2-i()*30,1.2+i()*.7,Xa,s)}for(let s=0;s<8;s++){let o=new x(new On(.2+i()*.3),T("#8A8070"));o.position.set((i()<.5?-1:1)*(1.3+i()),.1,-i()*10),n.add(o)}n.add(new mt("#E9EEFF","#5A6A4A",1)),n.add(zt("#FFE2B0",2.6,[-10,16,10],16,70))};rt.comedor=(n,t)=>{n.background=new et("#0E0A1E"),n.fog=new yt("#140E2A",.03),n.add(Sn(20,14,"#6A4A30")),n.add(_(20,5,.3,T("#5A3A2A"),0,2.5,-4.2));for(let a of[-1,1])n.add(_(.3,5,14,T("#5A3A2A"),a*8,2.5,0));for(let a=0;a<9;a++)n.add(_(.12,5,.1,T("#3A2418"),-8+a*2,2.5,-4));let e=Ct(ve(["FIESTA FIN DE CURSO"],{bg:"#E8447A",fg:"#FFFFFF",size:80,w:1100,h:170}),4,.62);e.position.set(0,3.6,-4),n.add(e);for(let a of[-5.2,5.2]){n.add(_(1,.08,4,T("#8E6242"),a,.78,-1.2));for(let[l,c]of[[-1,-2.8],[1,-2.8],[-1,.4],[1,.4]])n.add(_(.06,.78,.06,T("#3A2418"),a+l*.4,.39,c))}let i=[];for(let a=0;a<26;a++){let l=-7+a*.56,c=Wt(["#FF6A9A","#6AD8FF","#FFD84A","#9AFF8A"][a%4],.35,.9);c.position.set(l,3-Math.sin(a/25*Math.PI)*.5,-3.8),n.add(c),i.push(c)}let s=new x(new sn(2.8,48),new At({color:"#2A2240",roughness:.2,metalness:.4,emissive:"#4A2A7A",emissiveIntensity:.35}));s.rotation.x=-Math.PI/2,s.position.set(0,.015,-.8),n.add(s);let o=[];for(let[a,l]of[["#FF3A8A",-3],["#3AB8FF",0],["#FFD83A",3]]){let c=new Vt(a,10,9,1.4);c.position.set(l,3.2,0),n.add(c),o.push(c)}n.add(new mt("#8A7AC8","#20142A",.55));let r=new yn("#FFE8F0",30,14,.6,.6,1.2);r.position.set(0,6,3),r.target.position.set(0,0,-.8),r.castShadow=!0,n.add(r,r.target),n.userData.disco=a=>{o.forEach((l,c)=>{l.position.x=Math.sin(a*.9+c*2.1)*3.5,l.intensity=8+Math.sin(a*5+c)*3}),i.forEach((l,c)=>l.material.opacity=.55+.45*Math.sin(a*4+c))}};rt.salida=(n,t)=>{let e=!!t.dusk,i=!!t.manana;rt.barrio(n,{dusk:e});let s=x0("#F2C14E");s.rotation.y=Math.PI/2,s.position.set(1,0,-3.4),n.add(s);let o=Ct(ve(["VIAJE FIN DE CURSO"],{bg:"#2F5A9A",fg:"#FFFFFF",size:70,w:900,h:140}),2.6,.4);if(o.position.set(1,2.3,-2.18),n.add(o),i){let r=new hi("#FFD0A0",.8);r.position.set(10,3,6),n.add(r)}};var lr=(n,t,e=200,i=200,s={})=>{let o=new x(new ot(e,i),T(t,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},ar=(n,t=1.6)=>new At({color:n,emissive:n,emissiveIntensity:t});function qE(n="#FFB25A"){let t=new st,e=new x(new $t(.16,.12,.34,12),ar(n,1.8));t.add(e);let i=Wt(n,1,.55);return t.add(i),t}var YE=(n,t,e,i=3)=>{let s=gt(i),o=["#F2A8C8","#FBF7EC","#F2C14E","#B48AE8","#E8667F"];for(let r=0;r<t;r++){let a=new x(new le(.07+s()*.06,10,8),ar(o[r%5],.4));a.position.set((s()-.5)*e[0],.06,e[2]-s()*e[1]),n.add(a);let l=_(.02,.12,.02,T("#3E8A52"),a.position.x,.02,a.position.z,!1);n.add(l)}};rt.desvan=(n,t)=>{let e=!!t.night;n.background=new et("#1A120C"),n.fog=new yt("#2A1C12",.05),n.add(Sn(16,14,"#6A4630"));for(let h of[-1,1]){let d=_(16,.15,7.5,T("#5A3A26",{roughness:.9}),0,0,0);d.position.set(0,3.3,-1.2+h*2.3),d.rotation.x=h*-.62,d.position.y=3.2,d.position.z=h>0?2.4:-4.4,d.rotation.x=h>0?.62:-.62,h<0&&n.add(d)}n.add(_(16,6,.2,T("#4E3422",{roughness:1}),0,2.5,-4.6));for(let h=0;h<6;h++){let d=_(.22,.22,9,T("#3A2618"),-6+h*2.4,4.4,-1);n.add(d)}let i=gt(6);for(let h=0;h<9;h++){let d=yf(.5+i()*.5);d.position.set(-5+i()*10,0,-3.6+i()*1.2),d.rotation.y=i(),Math.abs(d.position.x)>1.4&&n.add(d)}let s=_(1.4,.8,.7,T("#6A3A22",{roughness:.7}),-3.2,.4,-2.2);n.add(s),n.add(_(1.44,.1,.74,T("#C9A06A",{metalness:.4}),-3.2,.55,-2.2));let o=ye(.9,.9,e?"#5A6AA8":"#FFE2A8",e?.6:1.6);o.position.set(2.6,2.9,-4.48),n.add(o);let r=Ii(1.4,7,e?"#9FB0FF":"#FFD9A0",e?.08:.2);r.position.set(1.6,1.7,-2.6),r.rotation.set(-.2,0,-.75),n.add(r);let a=new x(new le(.09,12,10),ar("#FFD089",2));a.position.set(0,3.1,-1.2),n.add(a),n.add(_(.01,1.2,.01,"#111",0,3.75,-1.2,!1));let l=new Vt("#FFB66E",9,9,1.4);l.position.set(0,3,-1),l.castShadow=!0,n.add(l),n.add(new mt("#FFD8A8","#3A2418",.55));let c=[];for(let h=0;h<40;h++){let d=Wt("#FFE8C0",.05,.6);d.position.set(.5+i()*2.4,.6+i()*2.6,-3+i()*2.6),n.add(d),c.push(d)}n.userData.dust=c};rt.pasillo=(n,t)=>{n.background=new et("#1A1036"),n.fog=new yt("#2A1850",.045),on(n,1600,120,7),lr(n,"#C8A8E8",8,120,{roughness:.9}).position.z=-40;let e=gt(11),i=["#E8667F","#36AEA2","#F2C14E","#4A86C7","#7F6BC4","#F2913A","#5FB04A"];for(let f=0;f<26;f++)for(let p of[-1,1]){let g=-2-f*2.2,E=i[(f*2+(p>0?1:0))%i.length],m=_(.12,2.6,1.3,T("#F4ECD6"),p*2.4,1.3,g);n.add(m);let u=_(.08,2.3,1.05,T(E,{roughness:.6}),p*2.35,1.15,g);n.add(u);let A=new x(new le(.05,8,6),ar("#F2C14E",.6));A.position.set(p*2.29,1.1,g+.35),n.add(A)}let s=new st,o=new st;o.position.set(0,0,.55),s.add(o);let r=_(.08,2.3,1.05,T("#F2A8C8",{roughness:.5}),0,1.15,-.525);o.add(r);let a=new x(new le(.05,8,6),ar("#F2C14E",.8));a.position.set(-.06,1.1,-.9),o.add(a);let l=Ct(ve(["SARA"],{bg:"#FBF7EC",fg:"#C9361F",size:110,w:400,h:160}),.6,.24);l.position.set(-.06,1.85,-.525),l.rotation.y=-Math.PI/2,o.add(l);let c=ye(.04,2.3,"#FFF0C8",2.2);c.rotation.y=-Math.PI/2,c.position.set(.05,1.15,-.525),s.add(c),s.position.set(2.35,0,-8.6),n.add(s),n.userData.door=o,n.userData.doorPos=[2.35,0,-8.6];for(let f=0;f<14;f++){let p=Wt(["#FFB2E0","#B2D8FF","#FFF2B0"][f%3],.25+e()*.3,.7);p.position.set((e()-.5)*4,.5+e()*3,-1-e()*30),n.add(p)}n.add(new mt("#D8C8FF","#4A3070",1));let h=new Vt("#FFE0F0",14,14,1.4);h.position.set(0,3,-4),n.add(h);let d=new Vt("#B8C8FF",10,14,1.4);d.position.set(0,3,-12),n.add(d)};rt.playaSueno=(n,t)=>{n.fog=new yt("#E8B8E0",.018),Qt(n,-120,600,240,[[0,"#6A4AB8"],[.45,"#C88AD8"],[.75,"#F6B8C8"],[1,"#FFE2D0"]]);let e=Wt("#FFF6E0",16,.9);e.position.set(10,22,-110),e.material.fog=!1,n.add(e);let i=new x(new sn(4,40),new Gt({color:"#FFF6E8",fog:!1}));i.position.set(10,22,-112),n.add(i);let s=lr(n,"#F8EEF2",200,200),o=new x(new ot(400,200),new At({color:"#B48AE8",roughness:.12,metalness:.35,emissive:"#6A3AA8",emissiveIntensity:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-104),n.add(o),n.userData.sea=o;let r=_(400,.02,.3,T("#FFFFFF",{roughness:.5}),0,.04,-4.1,!1);n.add(r),n.userData.foam=r;let a=gt(4);for(let l=0;l<70;l++){let c=Wt("#FFFFFF",.08+a()*.1,.8);c.position.set((a()-.5)*16,.05,2-a()*6),n.add(c)}for(let l=0;l<4;l++){let c=new st;c.add(_(.18,2.8,.18,T("#E8A0C0"),0,1.4,0));let h=Wt(["#7FD08A","#F2C14E","#5AC8FF","#FF8AC8"][l],1.6,.8);h.position.y=3,c.add(h),c.position.set([-6,-3.6,4.5,7][l],0,[-2.6,-3.4,-3,-2][l]),n.add(c)}n.add(new mt("#FFE0F6","#B88AC8",1.15)),n.add(zt("#FFD8E8",2,[8,14,-6],14,60))};rt.baile=(n,t)=>{n.background=new et("#0E0A28"),n.fog=new yt("#1A1240",.03),on(n,2400,160,3),Qt(n,-100,500,200,[[0,"#0A0820"],[.6,"#2A1A58"],[1,"#6A3A78"]]),lr(n,"#3A2A5A");let e=new x(new sn(3.2,48),new At({color:"#F4E8F8",roughness:.25,metalness:.2,emissive:"#8A6AB8",emissiveIntensity:.25}));e.rotation.x=-Math.PI/2,e.position.set(0,.02,-1),e.receiveShadow=!0,n.add(e),YE(n,260,[16,12,3]);for(let[a,l]of[[-4.2,-2.4],[4.2,-2.4],[-5.2,-5],[5.2,-5],[0,-6]]){let c=Wa();c.position.set(a,0,l),n.add(c)}let i=gt(9),s=[];for(let a=0;a<22;a++){let l=qE(["#FFB25A","#FF8A6A","#FFD27A"][a%3]);l.position.set((i()-.5)*12,2.6+i()*4,-1-i()*9),l.userData.y0=l.position.y,l.userData.ph=i()*6,n.add(l),s.push(l)}n.userData.farol=s,n.add(new mt("#B8A8FF","#2A1A3A",.7));let o=new yn("#FFE2C8",50,20,.6,.6,1.2);o.position.set(0,8,3),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target);let r=new Vt("#FFB25A",8,12,1.5);r.position.set(0,3.5,-2),n.add(r)};rt.estadio=(n,t)=>{n.background=new et("#0A1020"),n.fog=new yt("#18203A",.02),on(n,800,160,5);let e=ht(512,512,h=>{for(let d=0;d<8;d++)h.fillStyle=d%2?"#3E8A3E":"#4A9A46",h.fillRect(0,d*64,512,64);h.strokeStyle="#F4F4F4",h.lineWidth=6,h.strokeRect(20,20,472,472),h.beginPath(),h.moveTo(20,256),h.lineTo(492,256),h.stroke(),h.beginPath(),h.arc(256,256,60,0,7),h.stroke()}),i=new x(new ot(40,40),new At({map:e,roughness:.9}));i.rotation.x=-Math.PI/2,i.position.z=-14,i.receiveShadow=!0,n.add(i);let s=new st,o=T("#FFFFFF",{roughness:.4});s.add(_(.12,2.4,.12,o,-3.6,1.2,0),_(.12,2.4,.12,o,3.6,1.2,0),_(7.3,.12,.12,o,0,2.4,0));let r=new x(new ot(7.2,2.4),new Gt({color:"#FFFFFF",transparent:!0,opacity:.18,side:Te}));r.position.set(0,1.2,-1),s.add(r),s.position.set(0,0,-7),n.add(s);for(let h=0;h<4;h++)n.add(_(60,1,2,T(["#2A3A6A","#3A2A5A","#2A3A6A","#3A2A5A"][h]),0,.5+h*1.1,-14-h*2));let a=[],l=gt(2);for(let h=0;h<4;h++)for(let d=0;d<48;d++)a.push([-24+d+l()*.4,1+h*1.1,-14-h*2]);Ms(n,a,{h:1.3,tint:"#C8C8E8",raised:.7});for(let h of[-1,1]){let d=Wt("#FFFFFF",6,.9);d.position.set(h*16,14,-20),n.add(d)}n.add(new mt("#D8E0FF","#2A3A2A",1));let c=zt("#FFFFFF",2.6,[6,16,8],14,60);n.add(c)};rt.concierto=(n,t)=>{n.background=new et("#0C0820"),n.fog=new yt("#140C2C",.025);let e=_(14,.6,6,T("#2A1E48",{metalness:.3,roughness:.4}),0,.3,-2.5);e.receiveShadow=!0,n.add(e),lr(n,"#140E26").position.y=-.01;let i=ye(14,6,"#3A1E6A",.5);i.position.set(0,3.6,-5.5),n.add(i);let s=gt(4);for(let l=0;l<9;l++){let c=Wt(["#FF5A9A","#5AC8FF","#F2C14E"][l%3],1.2,.9);c.position.set(-6+l*1.5,6,-5),n.add(c);let h=Ii(1.2,8,["#FF5A9A","#5AC8FF","#F2C14E"][l%3],.1);h.position.set(-6+l*1.5,3,-4.5),h.rotation.z=(l-4)*.08,n.add(h)}let o=new st;o.add(_(.03,1.4,.03,T("#2A2A30",{metalness:.6}),0,.7+.6,0));let r=new x(new le(.06,12,10),T("#888",{metalness:.8}));r.position.y=2.05,o.add(r),o.position.set(.5,0,-.6),n.add(o);for(let l=0;l<40;l++){let c=Wt(["#FFF2C0","#B8E0FF","#FFB2E0"][l%3],.18,.8);c.position.set(-7+s()*14,1.2+s()*1.2,2.5+s()*3),n.add(c)}n.add(new mt("#B8A8FF","#2A1A3A",.8));let a=new yn("#FFF2D8",70,22,.45,.5,1.2);a.position.set(0,9,4),a.target.position.set(0,.6,-.6),a.castShadow=!0,n.add(a,a.target)};rt.gris=(n,t)=>{n.background=new et("#1C1E24"),n.fog=new yt("#262830",.06),lr(n,"#4A4C54"),n.add(_(14,7,.2,T("#5A5C64",{roughness:1}),0,3.5,-4)),n.add(_(.2,7,12,T("#52545C",{roughness:1}),-4.2,3.5,0)),n.add(_(.2,7,12,T("#52545C",{roughness:1}),4.2,3.5,0));let e=ye(1.2,1.4,"#8A94A8",.35);e.position.set(1.8,2.8,-3.88),n.add(e);for(let o of[1.8])n.add(_(.06,1.4,.05,"#3A3C44",o,2.8,-3.86)),n.add(_(1.2,.06,.05,"#3A3C44",o,2.8,-3.86));n.add(new mt("#A8B0C8","#2A2A30",.6));let i=new yn("#C8D0E8",28,14,.5,.7,1.3);i.position.set(-1.4,6,1),i.target.position.set(-2.6,0,-2.8),i.castShadow=!0,n.add(i,i.target);let s=new Vt("#FFD8A0",0,10,1.2);s.position.set(-2,2.4,-1.4),n.add(s),n.userData.warm=s};rt.labSueno=(n,t)=>{rt.lab(n,t),hf(n,-1.4,-1.6,"#4A86C7");let e=new st;e.add(_(.12,1.4,.12,T("#3A3A44"),0,.7,0)),e.add(_(1,.7,.1,T("#20242E"),0,1.7,0));let i=ye(.9,.6,"#7FD08A",.6);i.position.set(0,1.7,.06),e.add(i),e.position.set(1,0,-2.4),e.rotation.y=-.4,n.add(e),n.userData.mon=i};var Za=(n,t,e=200,i=200,s={})=>{let o=new x(new ot(e,i),T(t,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},_f=(n,t=1.6)=>new At({color:n,emissive:n,emissiveIntensity:t}),ZE=(n="#8C8A84",t=3)=>{let e=ht(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let s=gt(t);for(let o=0;o<900;o++)i.fillStyle=`rgba(${s()<.5?"255,255,255":"0,0,0"},${s()*.07})`,i.fillRect(s()*512,s()*512,2+s()*6,2+s()*6);i.strokeStyle="rgba(0,0,0,.18)",i.lineWidth=3;for(let o=128;o<512;o+=128)i.beginPath(),i.moveTo(0,o),i.lineTo(512,o),i.stroke();for(let o=0;o<5;o++){i.strokeStyle="rgba(40,30,20,.12)",i.lineWidth=8,i.beginPath();let r=s()*512;i.moveTo(r,0),i.lineTo(r+(s()-.5)*30,140+s()*300),i.stroke()}});return e.wrapS=e.wrapT=Ye,e},Ss=(n,t,e,i,s,o,r,a=3)=>{let l=ZE(r);l.repeat.set(Math.max(1,Math.max(n,e)/a),Math.max(1,t/a));let c=new x(new Mn(n,t,e),new At({map:l,roughness:.95}));return c.position.set(i,s,o),c.receiveShadow=!0,c.castShadow=!0,c};function JE(n="#B8B4A8"){let t=new st,e=new x(new $t(.09,.09,.22,18),T(n,{metalness:.6,roughness:.35}));e.position.y=.11,e.castShadow=!0,t.add(e);let i=new x(new $t(.092,.092,.12,18,1,!0),new At({map:ht(256,64,s=>{s.fillStyle="#7A8A3A",s.fillRect(0,0,256,64),s.fillStyle="#F4E8C8",s.font="800 30px Inter",s.textAlign="center",s.fillText("JUD\xCDAS \xB7 1987",128,44)}),roughness:.7}));return i.position.y=.11,t.add(i),t}function $E(){let n=new st;n.add(_(1,.8,.6,T("#4A6A4A",{roughness:.6,metalness:.3}),0,.4,0)),n.add(_(.3,.3,.02,T("#222"),-.25,.5,.31));let t=new x(new le(.04,10,8),_f("#5AE05A",2.5));t.position.set(.3,.62,.31),n.add(t);for(let e=0;e<5;e++)n.add(_(.02,.4,.02,T("#2A3A2A"),.05+e*.06,.4,.31));return n.userData.led=t,n}function KE(){let n=new st;n.add(_(.36,.5,.08,T("#3A3C3A",{metalness:.5}),0,0,0));let t=new st;t.position.set(0,0,.06),n.add(t);let e=_(.05,.4,.05,T("#9A9A9A",{metalness:.8,roughness:.3}),0,.2,0);t.add(e);let i=new x(new le(.07,14,10),T("#D8251A",{roughness:.3}));return i.position.y=.42,t.add(i),t.rotation.x=-.5,n.userData.piv=t,n.userData.knob=i,n}function bf(){let n=new st;n.add(_(8,2.4,2.5,T("#F2B830",{roughness:.5}),0,1.6,0)),n.add(_(8.02,.25,2.52,T("#2A2A2A"),0,.9,0));for(let e=0;e<7;e++)for(let i of[-1,1])n.add(_(.85,.7,.02,T("#9AC8E8",{metalness:.4,roughness:.15}),-3.3+e*1.05,2.1,i*1.26));for(let e of[-2.6,2.6])for(let i of[-1,1]){let s=new x(new $t(.45,.45,.3,16),T("#1A1A1A"));s.rotation.x=Math.PI/2,s.position.set(e,.45,i*1.2),n.add(s)}let t=Wt("#FFF2C0",.5,.9);return t.position.set(4.02,1.1,.8),n.add(t),n}function wf(n,t,e={}){let i=ve(n,{bg:"#3A4A2A",fg:"#F4E8C8",size:90,w:1100,h:260,...e});return Ct(i,t,t*(e.h||260)/(e.w||1100))}rt.bunker=(n,t)=>{let e=!!t.dark,i=!!t.open;n.background=new et("#0E0F10"),n.fog=new yt(e?"#050608":"#2A2A28",e?.08:.045);let s=Ss(12,.2,10,0,-.1,-.5,"#6E6C66",2.5);n.add(s),n.add(Ss(12,4,.3,0,2,-3.55,"#8C8A84")),n.add(Ss(.3,4,10,-4.2,2,-.5,"#84827C")),n.add(Ss(.3,4,10,4.2,2,-.5,"#84827C")),n.add(Ss(12,.3,10,0,3.6,-.5,"#7A7872"));for(let R of[-2.4,0,2.4])n.add(_(.25,.3,10,T("#6A6862"),R,3.35,-.5));let o=new st;o.add(_(2,.2,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),0,2.5,0),_(.2,2.6,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),-.95,1.25,0),_(.2,2.6,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),.95,1.25,0)),o.position.set(0,0,-3.36),n.add(o);let r=new st;r.position.set(-.85,0,-3.3),n.add(r);let a=T("#6E7670",{metalness:.7,roughness:.35}),l=_(1.7,2.4,.16,a,.85,1.2,0);r.add(l);for(let R of[.5,1.9])r.add(_(1.6,.08,.04,T("#5A605C",{metalness:.7}),.85,R,.1));let c=new x(new Qe(.26,.035,8,28),T("#B8241A",{metalness:.4,roughness:.4}));c.position.set(.85,1.25,.14),r.add(c);for(let R=0;R<3;R++){let P=_(.5,.03,.03,T("#B8241A"),.85,1.25,.14);P.rotation.z=R*Math.PI/3,r.add(P)}r.rotation.y=i?-1.45:0,n.userData.door=r,n.userData.wheel=c;let h=KE();h.position.set(1.55,1.45,-3.36),n.add(h),n.userData.lever=h.userData.piv,n.userData.leverKnob=h.userData.knob;let d=Ct(ve(["\xA1NO TOCAR!"],{bg:"#F2C14E",fg:"#2A2A34",size:80,w:500,h:130}),.5,.13);d.position.set(1.55,1.82,-3.38),n.add(d);let f=R=>{let P=new st,b=T("#4A5450",{metalness:.6,roughness:.4});for(let M of[-.45,.45])for(let L of[-1,1])P.add(_(.06,2.3,.06,b,M,1.15,L));for(let M of[.45,1.6])P.add(_(.96,.06,2.1,b,0,M,0)),P.add(_(.86,.14,1.96,T("#7A8A6A",{roughness:1}),0,M+.1,0)),P.add(_(.5,.1,.3,T("#D8D2C0"),0,M+.21,-.8));return P.position.set(R,0,-1.1),P};n.add(f(-3.3)),n.add(f(3.3));let p=new st;for(let R of[.9,1.5])p.add(_(1.4,.05,.35,T("#5A4A3A"),0,R,0));for(let R of[-.7,.7])p.add(_(.05,1.6,.35,T("#5A4A3A"),R,.8,0));p.position.set(-2,0,-3.2),n.add(p);let g=[];for(let R=0;R<6;R++){let P=JE();P.position.set(-2.5+R%3*.26,R<3?.93:1.53,-3.2),p.parent.add(P),g.push(P)}n.userData.cans=g;let E=$E();E.position.set(2.6,0,-3),n.add(E),n.userData.gen=E.userData.led;let m=new st;m.add(_(.06,.7,.9,T("#3A3C3A",{metalness:.5}),0,0,0));for(let R=0;R<6;R++)m.add(_(.08,.04,.8,T("#5A5C5A",{metalness:.6}),.02,-.28+R*.11,0));if(m.position.set(-4.02,2.75,-1.1),n.add(m),t.mesa!==!1){n.add(_(1.4,.06,.8,T("#5A4632"),0,.75,.3));for(let R of[-.6,.6])for(let P of[-.32,.32])n.add(_(.05,.75,.05,T("#3A2E22"),R,.375,.3+P))}if(t.museo){let R=wf(["MUSEO DE LA GUERRA FR\xCDA"],2.4,{size:80});R.position.set(-2,2.6,-3.38),n.add(R)}let u=Ct(ht(360,480,R=>{R.fillStyle="#E8D8A0",R.fillRect(0,0,360,480),R.fillStyle="#7A2A1A",R.font="900 46px Fraunces",R.textAlign="center",R.fillText("REFUGIO",180,70),R.fillStyle="#3A3A2A",R.fillRect(80,140,200,140),R.fillStyle="#E8D8A0",R.beginPath(),R.moveTo(60,150),R.lineTo(180,90),R.lineTo(300,150),R.fill(),R.fillStyle="#7A2A1A",R.font="700 30px Inter",R.fillText("1962",180,340)}),.5,.66);u.position.set(2.6,2.3,-3.38),n.add(u);let A=[];for(let R of[-1.6,1.6]){let P=new x(new le(.09,12,10),_f("#FFD089",e?0:2.2));P.position.set(R,3.1,-.6),n.add(P),A.push(P),n.add(_(.22,.02,.22,T("#333"),R,3.2,-.6,!1))}let v=[];if(!e)for(let R of[-1.6,1.6]){let P=new Vt("#FFC27A",11,10,1.4);P.position.set(R,2.9,-.4),P.castShadow=R<0,n.add(P),v.push(P)}let y=new mt(e?"#3A4A6A":"#E8DCC8",e?"#0A0A0E":"#3A3430",e?.12:.55);if(n.add(y),n.userData.lights=v,n.userData.bulbs=A,n.userData.hemi=y,i){let R=ye(1.7,2.4,"#FFF4D8",3.2);R.position.set(0,1.2,-3.5),n.add(R);let P=Ii(2.2,8,"#FFE8B8",.3);P.position.set(0,1.4,-.6),P.rotation.set(-1.25,0,0),n.add(P);let b=new yn("#FFF0D0",60,14,.6,.6,1.2);b.position.set(0,2.2,-3.6),b.target.position.set(0,0,1.5),b.castShadow=!0,n.add(b,b.target),n.userData.sunObjs=[R,P,b]}let I=gt(5),C=[];for(let R=0;R<26;R++){let P=Wt("#FFE8C0",.04,e?.2:.5);P.position.set((I()-.5)*6,.5+I()*2.6,-3+I()*4),n.add(P),C.push(P)}n.userData.dust=C};rt.bosqueBunker=(n,t)=>{let e=!!t.storm;n.fog=new yt(e?"#1A1E28":"#C8D0B8",e?.045:.022),Qt(n,-100,500,200,e?[[0,"#05070C"],[.6,"#1A2030"],[1,"#2A3040"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),Za(n,e?"#2A3A24":"#6E8A48");let i=gt(14);for(let a=0;a<30;a++){let l=(i()-.5)*34,c=-3-i()*24;Math.abs(l)<4&&c>-9||pe(n,l,c,1.2+i()*.8,e?["#1E2E1E","#24381F","#2E4628","#3A4A2A"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],a)}let s=new x(new le(3.2,24,12,0,Math.PI*2,0,Math.PI/2),T(e?"#3A4A30":"#6E8A50",{roughness:1}));s.scale.set(1.3,.7,1),s.position.set(0,0,-6.5),n.add(s),n.add(Ss(3.2,2.6,.8,0,1.3,-4,"#8C8A84")),n.add(_(1.5,2,.1,T("#5E6660",{metalness:.6,roughness:.4}),0,1,-3.56));let o=wf(["MUSEO DE LA GUERRA FR\xCDA"],3,{size:84});o.position.set(0,2.95,-3.55),n.add(o);let r=bf();if(r.position.set(t.busX??6.5,0,-1.4),r.rotation.y=Math.PI,n.add(r),n.userData.bus=r,e){n.add(new mt("#6A7A9A","#1A1E1A",.75));let a=new mt("#DDE6FF","#5A6070",0);n.add(a),n.userData.flash=a;let l=zt("#7A8AB8",.5,[-8,14,8],14,60);n.add(l);let c=[],h=new Gt({color:"#AFC4E8",transparent:!0,opacity:.45});for(let d=0;d<260;d++){let f=new x(new Mn(.012,.45,.012),h);f.userData.p=[(i()-.5)*16,i()*8,4-i()*14,i()],n.add(f),c.push(f)}n.userData.rain=d=>c.forEach(f=>{let[p,g,E,m]=f.userData.p;f.position.set(p+(d*1.2+m)%1*-.3,7-(g+d*14)%8,E),f.rotation.z=.12})}else n.add(new mt("#E9EEFF","#5A6A4A",.95)),n.add(zt("#FFD29A",2.6,[-12,16,10],16,70))};rt.puente=(n,t)=>{let e=!!t.normal;n.fog=new yt("#C8D8E0",e?.02:.012),Qt(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),n.add(new mt("#E9EEFF","#5A6A4A",1)),n.add(zt("#FFE2B0",2.6,[-10,18,12],16,80));let i=gt(21),s=["#2E4F2C","#3B6636","#55813F","#A9B65A"];if(e){Za(n,"#6E8A48");let l=new x(new ot(3.4,60),T("#5A8AB0",{roughness:.15,metalness:.3}));l.rotation.x=-Math.PI/2,l.position.set(0,.02,-10),n.add(l),n.add(_(1.4,.14,5,T("#8E6242"),0,.35,0));for(let c of[-1,1]){n.add(_(.08,.5,5,T("#6A4630"),c*.66,.65,0));for(let h=0;h<5;h++)n.add(_(.1,.6,.1,T("#6A4630"),c*.66,.3,-2+h))}for(let c=0;c<16;c++)pe(n,(i()<.5?-1:1)*(4+i()*10),-2-i()*20,1.2+i()*.6,s,c);n.userData.y=.42;return}for(let l of[-1,1]){let c=Ss(20,40,30,l*16,-20,-6,"#8A7A62",6);n.add(c),Za(n,"#6E8A48",20,30).position.set(l*16,.01,-6);for(let d=0;d<8;d++)pe(n,l*(8+i()*10),-4-i()*18,1.2+i()*.6,s,d+(l>0?9:0))}let o=new x(new ot(14,200),new At({color:"#4A8AB0",roughness:.2,metalness:.3,emissive:"#1A3A50",emissiveIntensity:.3}));o.rotation.x=-Math.PI/2,o.position.set(0,-38,-40),n.add(o);for(let l=0;l<8;l++){let c=new x(new On(1.5+i()*2),T("#7A6A52"));c.position.set((i()-.5)*10,-38,-10-i()*60),n.add(c)}let r=l=>-.55*(1-(l/6)**2);n.userData.sag=r;let a=T("#9A7448",{roughness:.9});for(let l=0;l<=40;l++){let c=-6+l*.3,h=_(.22,.05,1.1,a,c,r(c),0);h.rotation.z=Math.atan(.55*2*c/36),n.add(h)}for(let l of[-1,1]){let c=[];for(let d=0;d<=24;d++){let f=-6+d*.5;c.push(new D(f,r(f)+1,l*.55))}let h=new x(new Ji(new Fi(c),60,.025,6),T("#C8B088"));n.add(h);for(let d=0;d<=24;d+=2){let f=-6+d*.5;n.add(_(.015,1,.015,T("#C8B088"),f,r(f)+.5,l*.55))}for(let d of[-6.1,6.1])n.add(_(.18,1.6,.18,T("#6A4630"),d,.8,l*.55))}n.userData.y=0};rt.marte=(n,t)=>{n.background=new et("#10141A"),n.fog=new yt("#1A2028",.05);let e=new x(new $t(2.4,2.4,30,28,1,!0),new At({color:"#C8CCD0",side:ln,roughness:.6,metalness:.2}));e.rotation.x=Math.PI/2,e.position.set(0,1.9,-10),n.add(e),n.add(_(3.6,.1,30,T("#6A707A",{metalness:.4}),0,0,-10));for(let o=0;o<10;o++){let r=new x(new Qe(2.38,.05,6,28),T("#8A9098",{metalness:.6}));r.position.set(0,1.9,2-o*3),n.add(r);let a=ye(1,.2,"#DDEEFF",1.6);a.rotation.x=Math.PI/2,a.position.set(0,4.2,1-o*3),n.add(a)}for(let o of[-1,1])for(let r=0;r<4;r++){n.add(_(.6,.5,1.8,T("#7A8A9A"),o*1.5,.45,-1-r*3)),n.add(_(.05,.6,.5,T("#2A3A4A"),o*1.75,1.6,-r*3));let a=ye(.5,.32,["#7FD08A","#5AC8FF"][r%2],.6);a.rotation.y=-o*Math.PI/2,a.position.set(o*1.72,1.6,-r*3),n.add(a)}let i=Ct(ve(["MARS-500 \xB7 MOSC\xDA"],{bg:"#2A3A6A",fg:"#FFFFFF",size:80,w:900,h:150}),2,.33);i.position.set(0,3,-6),n.add(i),n.add(new mt("#E8F0FF","#4A505A",.9));let s=new Vt("#E8F0FF",12,12,1.4);s.position.set(0,3,0),n.add(s)};rt.biosfera=(n,t)=>{n.fog=new yt("#F2D8B0",.012),Qt(n,-200,700,260,[[0,"#5F96C8"],[.6,"#F0C890"],[1,"#FFE2B8"]]),Za(n,"#D8B07A");let e=gt(31);for(let l=0;l<8;l++){let c=new x(new Ke(8+e()*8,6+e()*6,6),T("#C88A5A",{roughness:1}));c.position.set(-60+l*18,0,-70-e()*30),n.add(c)}for(let l=0;l<9;l++){let c=new st;c.add(_(.3,1.6+e(),.3,T("#4A8A4A"),0,.8,0)),c.position.set((e()-.5)*20,0,1-e()*6),Math.abs(c.position.x)>3&&n.add(c)}let i=new At({color:"#CFE8F0",transparent:!0,opacity:.32,roughness:.05,metalness:.5,side:Te}),s=new Gt({color:"#F4F4F0",wireframe:!0}),o=(l,c,h)=>{let d=new Ke(l,l*1.1,4,4);for(let f of[i,s]){let p=new x(d,f);p.rotation.y=Math.PI/4,p.position.set(c,l*.55,h),n.add(p)}};o(5,-3,-12),o(3.4,5,-10);let r=new le(3.6,20,10,0,Math.PI*2,0,Math.PI/2);for(let l of[i,s]){let c=new x(r,l);c.position.set(11,0,-14),n.add(c)}for(let l=0;l<10;l++)pe(n,-6+e()*6,-10-e()*4,.7+e()*.5,["#2E5F2C","#3B7636","#55913F","#A9C65A"],50+l);let a=Ct(ve(["BIOSFERA 2 \xB7 ARIZONA"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:1e3,h:150}),2.4,.36);a.position.set(-1,4.6,-6),n.add(a),n.userData.tag=a,n.add(new mt("#FFF0DC","#B08A6A",1.05)),n.add(zt("#FFD29A",3,[-14,16,10],20,70))};rt.noria=(n,t)=>{rt.parque(n,{dusk:!0});let e=new st,i=T("#E8E2D2",{metalness:.4,roughness:.4}),s=new x(new Qe(5,.08,8,60),i);e.add(s);let o=s.clone();o.scale.setScalar(.7),e.add(o);for(let a=0;a<12;a++){let l=_(10,.06,.06,i,0,0,0);l.rotation.z=a*Math.PI/12,e.add(l)}let r=[];for(let a=0;a<12;a++){let l=a*Math.PI/6,c=new st;c.add(_(.7,.6,.6,T(["#E8667F","#F2C14E","#4A86C7","#36AEA2"][a%4]),0,-.35,0)),c.position.set(Math.cos(l)*5,Math.sin(l)*5,0),e.add(c),r.push(c);let h=Wt("#FFE2A8",.6,.8);h.position.set(Math.cos(l)*5,Math.sin(l)*5,.1),e.add(h)}e.position.set(2.5,6.2,-9),n.add(e);for(let a of[-1,1]){let l=_(.2,7.5,.2,i,2.5+a*1.8,3.2,-9);l.rotation.z=a*.25,n.add(l)}n.userData.wheel=e,n.userData.cabs=r};var cr=(n,t=1.6)=>new At({color:n,emissive:n,emissiveIntensity:t}),Wn=(n="#A8ACB0")=>T(n,{metalness:.75,roughness:.32}),Ja=(n="#9EA2A6")=>{let t=ht(256,256,e=>{e.fillStyle=n,e.fillRect(0,0,256,256);let i=gt(7);for(let s=0;s<500;s++)e.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},${i()*.06})`,e.fillRect(0,i()*256,256,1+i()*2)});return new At({map:t,metalness:.7,roughness:.35})},Rf=(n,t,e,i="#1A1C20",s="#FF5A3A",o=150)=>Ct(ve([n],{bg:i,fg:s,size:o,w:300,h:200}),t,e);function Cf(n=7){let t=document.createElement("canvas");t.width=256,t.height=160;let e=t.getContext("2d"),i=new Un(t);i.colorSpace=Ne;let s=(r,a="")=>{e.fillStyle="#0C0D10",e.fillRect(0,0,256,160),e.fillStyle="#FF6A3A",e.font="700 110px 'IBM Plex Mono'",e.textAlign="center",e.fillText(String(r),150,122),a&&(e.font="700 70px Inter",e.fillText(a,50,110)),i.needsUpdate=!0};s(n);let o=new x(new ot(.5,.31),new Gt({map:i,toneMapped:!1}));return o.userData.set=s,o}function QE(){let n=new st;n.add(_(.36,.9,.03,Wn("#8E9296"),0,0,0));let t=[];["12","11","10","9","8","7","6","5","4","3","2","1","0","\u25C0\u25B6"].forEach((r,a)=>{let l=new x(new $t(.04,.04,.02,16),cr("#F4E8C8",.15));l.rotation.x=Math.PI/2;let c=a%2,h=Math.floor(a/2);l.position.set(-.07+c*.14,.3-h*.085,.025),n.add(l);let d=Ct(ve([r],{bg:"rgba(0,0,0,0)",fg:"#1A1A1A",size:120,w:200,h:160}),.055,.044);d.position.set(-.07+c*.14,.3-h*.085,.037),n.add(d),t.push(l)});let i=new x(new $t(.05,.05,.025,16),cr("#F2C14E",.3));i.rotation.x=Math.PI/2,i.position.set(0,-.33,.025),n.add(i);let s=Ct(ve(["\u{1F514}"],{bg:"rgba(0,0,0,0)",fg:"#2A2A34",size:120,w:200,h:160}),.06,.048);s.position.set(0,-.33,.04),n.add(s);let o=new st;for(let r=0;r<5;r++)o.add(_(.16,.012,.01,T("#2A2A2A"),0,-.03*r,.02));return o.position.set(0,-.18,0),n.add(o),n.userData.btns=t,n.userData.alarm=i,n}rt.ascensor=(n,t)=>{n.background=new et("#08090C"),n.fog=new yt("#08090C",.03);let e=1.2,i=-1.6,s=2.8,o=Ja("#A4A8AC"),r=_(2.6,.1,2.4,T("#3A3634",{roughness:.8}),0,-.05,-.4);r.receiveShadow=!0,n.add(r);let a=new x(new ot(2.4,2),new At({map:(()=>{let C=ht(256,256,R=>{R.fillStyle="#4A4440",R.fillRect(0,0,256,256),R.strokeStyle="#3A3430",R.lineWidth=3;for(let P=0;P<256;P+=32)R.beginPath(),R.moveTo(P,0),R.lineTo(P,256),R.stroke(),R.beginPath(),R.moveTo(0,P),R.lineTo(256,P),R.stroke()});return C.wrapS=C.wrapT=Ye,C.repeat.set(3,3),C})(),roughness:.7}));a.rotation.x=-Math.PI/2,a.position.set(0,.005,-.6),a.receiveShadow=!0,n.add(a),n.add(_(.08,s,2.4,o,-e-.04,s/2,-.4)),n.add(_(.08,s,2.4,o,e+.04,s/2,-.4)),n.add(_(2.6,.08,2.4,T("#5A5E62",{metalness:.4,roughness:.5}),0,s+.04,-.4)),n.add(_(.65,s,.08,o,-e+.325-.02,s/2,i)),n.add(_(.65,s,.08,o,e-.325+.02,s/2,i)),n.add(_(1.2,s-2.2,.08,o,0,2.2+(s-2.2)/2,i));let l=Wn("#B4B8BC"),c=_(.56,2.2,.04,l,-.28,1.1,i+.03),h=_(.56,2.2,.04,l,.28,1.1,i+.03);n.add(c,h),n.add(_(.01,2.2,.045,T("#555"),0,1.1,i+.04));let d=_(1.1,2.2,.02,T("#050505"),0,1.1,i-.02);n.add(d),n.userData.doors=C=>{c.position.x=-.28-.55*C,h.position.x=.28+.55*C};let f=Cf(t.piso??7);f.position.set(0,2.5,i+.05),n.add(f),n.userData.display=f;let p=QE();p.position.set(.85,1.25,i+.05),n.add(p),n.userData.botonera=p;for(let C of[-1,1])n.add(_(.04,.04,1.8,Wn("#C8CCD0"),C*(e-.06),.95,-.5));let g=new x(new ot(1.5,1.5),new At({color:"#C8D4DC",metalness:.9,roughness:.08,emissive:"#22303A",emissiveIntensity:.35}));g.rotation.y=Math.PI/2,g.position.set(-e+.005,1.55,-.6),n.add(g),n.userData.mirror=g,n.add(_(.02,1.56,1.56,T("#6A6E72",{metalness:.6}),-e+.001,1.55,-.6));let E=Ct(ve(["M\xC1X. 6 PERSONAS \xB7 450 KG"],{bg:"#2A2C30",fg:"#D8DCE0",size:44,w:600,h:90}),.5,.075);E.position.set(.85,1.82,i+.05),n.add(E);let m=ye(1.6,.9,"#FFF6E8",1.6);m.rotation.x=Math.PI/2,m.position.set(0,s-.01,-.5),n.add(m);let u=new Vt("#FFF4E4",10,7,1.4);u.position.set(0,s-.3,-.3),u.castShadow=!0,n.add(u);let A=new x(new Mn(.3,.06,.14),cr("#FFB040",0));A.position.set(-.7,s-.05,-1.3),n.add(A);let v=new Vt("#FFA840",0,6,1.4);v.position.set(-.6,s-.4,-1),n.add(v);let y=new mt("#E8ECF0","#3A3634",.5);n.add(y);let I=new Vt("#FFE8C8",0,8,1.6);I.position.set(0,1.8,2.4),n.add(I),n.userData.luz=(C,R=0)=>{let P=Math.max(0,Math.min(1,C))*(1-R);m.material.emissiveIntensity=1.6*P,u.intensity=10*P,A.material.emissiveIntensity=2.4*(1-P),v.intensity=9*(1-P),y.intensity=.14+.36*P,y.color.set(P>.5?"#E8ECF0":"#FFC890"),I.intensity=3.2*(1-P)},n.userData.luz(t.luz??1)};rt.rellano=(n,t)=>{let e=!!t.night;n.background=new et("#14120F"),n.fog=new yt("#2A2620",.035),n.add(In(14,10,t.portal?"#D8D0C0":"#B8A890",t.portal?"#C8C0B0":"#A89880",8));let i=t.portal?"#E8E0D0":"#D8C8A8";n.add(_(6.38,3.4,.3,T(i),-3.81,1.7,-3.2)),n.add(_(6.38,3.4,.3,T(i),3.81,1.7,-3.2)),n.add(_(1.24,1.2,.3,T(i),0,2.8,-3.2)),n.add(_(.3,3.4,10,T(i),-5,1.7,0)),n.add(_(.3,3.4,10,T(i),5,1.7,0)),n.add(_(14,.2,10,T("#F0EAE0"),0,3.4,0));for(let E of[-1,1])n.add(_(6.3,.9,.02,T(t.portal?"#8A6A4A":"#9A7A5A"),E*3.85,.45,-3.04));n.add(_(1.5,.12,.1,Wn("#9EA2A6"),0,2.26,-3.02));for(let E of[-1,1])n.add(_(.12,2.3,.1,Wn("#9EA2A6"),E*.69,1.13,-3.02));let s=new st;s.add(_(1.3,.05,1.6,T("#4A4440"),0,0,-.8)),s.add(_(1.3,2.2,.05,Ja(),0,1.1,-1.6));for(let E of[-1,1])s.add(_(.05,2.2,1.6,Ja(),E*.65,1.1,-.8));let o=ye(1.1,1.2,"#FFF6E8",1.8);o.rotation.x=Math.PI/2,o.position.set(0,2.18,-.8),s.add(o),s.position.set(0,0,-3.05),n.add(s);let r=new Vt("#FFF4E4",0,5,1.4);r.position.set(0,1.8,-3.6),n.add(r);let a=Wn("#B4B8BC"),l=_(.62,2.2,.05,a,-.31,1.1,-3),c=_(.62,2.2,.05,a,.31,1.1,-3);n.add(l,c),n.userData.doors=E=>{l.position.x=-.31-.6*E,c.position.x=.31+.6*E,r.intensity=8*E},n.userData.doors(t.open||0);let h=Cf(t.piso??8);h.scale.setScalar(.8),h.position.set(0,2.55,-3.02),n.add(h),n.userData.display=h;let d=_(.1,.2,.03,Wn(),.95,1.2,-3.03);n.add(d);let f=new x(new le(.03,10,8),cr("#FFB040",1));f.position.set(.95,1.2,-3),n.add(f);let p=Rf(String(t.piso??8),.45,.3,"#2A2A34","#F2C14E");if(p.position.set(1.5,2.2,-3.03),n.add(p),t.portal){let E=new st;for(let u=0;u<12;u++)E.add(_(.36,.26,.04,T("#8E6242"),-.6+u%4*.4,-Math.floor(u/4)*.3,0)),E.add(_(.2,.02,.02,T("#2A2A2A"),-.6+u%4*.4,-Math.floor(u/4)*.3+.05,.03));E.position.set(-3,1.9,-3.03),n.add(E),n.add(_(.04,2.6,2,T("#9FC8E8",{transparent:!0,opacity:.35,metalness:.3,roughness:.1}),4.84,1.3,.5));let m=Ct(ve(["PORTAL"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:400,h:120}),.8,.24);m.position.set(-3,2.6,-3.03),n.add(m)}else for(let[E,m]of[[-3.2,"A"],[3.2,"B"]]){n.add(_(1,2.2,.06,T("#6B4A33"),E,1.1,-3.02));let u=Ct(ve([String(t.piso??8)+"\xBA"+m],{bg:"#C8A858",fg:"#2A2A34",size:70,w:240,h:110}),.3,.14);u.position.set(E,1.85,-2.98),n.add(u);let A=new x(new le(.04,10,8),Wn("#D8B860"));A.position.set(E+.38,1.05,-2.96),n.add(A)}let g=[];for(let E of[-2.5,2.5]){let m=new x(new le(.16,14,10),cr("#FFE8C0",e?1.4:2));m.position.set(E,3.15,-1),n.add(m),g.push(m);let u=new Vt("#FFE0B0",e?6:9,9,1.4);u.position.set(E,2.9,-.8),u.castShadow=E<0,n.add(u)}n.add(new mt("#F4ECE0","#4A4034",e?.35:.6))};var ji=3;rt.hueco=(n,t)=>{n.background=new et("#05060C"),n.fog=new yt("#0A0C18",.02),Qt(n,-120,500,260,[[0,"#04050C"],[.6,"#0E1230"],[1,"#2A2450"]]),on(n,1600,220,3),ei(n,-60,300,50,["#0C0E1E","#12142A","#181A34"],!0,6);let e=13*ji,i=T("#3A3A42",{roughness:.95});n.add(_(4.4,e+2,.3,i,0,e/2,-2.2));for(let g of[-1,1])n.add(_(.3,e+2,3.2,i,g*2.2,e/2,-.8));for(let g=0;g<=13;g++){let E=g*ji;if(n.add(_(4.1,.14,.1,T("#6A6A74"),0,E-.07,-2.02)),g===0&&n.add(_(4.1,.25,3.2,T("#5A5A64"),0,-.12,-.8)),g<=12){let m=Ct(ve([g===0?"BAJO":"PISO "+g],{bg:"#F2C14E",fg:"#2A2A34",size:70,w:420,h:110}),.9,.24);m.position.set(-1.55,E+2.5,-2.03),n.add(m)}}for(let g of[-1,1])n.add(_(.08,e,.08,Wn("#7A7E84"),g*1.75,e/2,-1.6));let s=new st,o=Ja("#A4A8AC");s.add(_(2.6,.12,2.2,T("#3A3634"),0,0,0)),s.add(_(2.6,.1,2.2,T("#5A5E62",{metalness:.4}),0,2.85,0));for(let g of[-1,1])s.add(_(.08,2.8,2.2,o,g*1.3,1.4,0));s.add(_(2.6,2.8,.08,o,0,1.4,-1.1));let r=ye(1.6,1,"#FFF6E8",1.6);r.rotation.x=Math.PI/2,r.position.set(0,2.79,0),s.add(r);let a=new Vt("#FFF4E4",8,5,1.4);a.position.set(0,2.4,.3),s.add(a);let l=new Vt("#FFA840",0,5,1.4);l.position.set(0,2.4,.3),s.add(l),s.add(_(.4,.3,.4,T("#2A2A2E",{metalness:.6}),0,3.05,0));for(let g of[-1,1]){let E=_(.18,.3,.18,T("#C9361F",{metalness:.4}),g*1.6,.25,-.5);s.add(E)}s.position.set(0,0,-.6),n.add(s),n.userData.cab=s,n.userData.cabLuz=g=>{r.material.emissiveIntensity=1.6*g,a.intensity=8*g,l.intensity=7*(1-g)};let c=new x(new $t(.6,.6,.3,24),Wn("#6A6E74"));c.rotation.x=Math.PI/2,c.position.set(.6,e+.3,-1.4),n.add(c);let h=[];for(let g=0;g<4;g++){let E=new x(new $t(.018,.018,1,6),Wn("#2A2C30"));n.add(E),h.push([E,-.09+g*.06])}let d=_(.7,1.6,.3,T("#4A4C52",{metalness:.5}),1.25,0,-1.8);n.add(d);let f=new x(new $t(.03,.03,1,6),Wn("#2A2C30"));n.add(f),n.userData.setCab=(g,E=0)=>{s.position.y=g;let m=g+3.2;h.forEach(([v,y])=>{let I=Math.max(.01,(e-m)*(1-E));v.scale.y=I,v.position.set(y,e-I/2,-.6)});let u=e-4-g*.9%(e-6);d.position.y=Math.max(1,e-2-g);let A=e-d.position.y-.8;f.scale.y=Math.max(.01,A),f.position.set(1.25,e-A/2,-1.8)},n.userData.setCab(t.y??7.5*ji);for(let g=0;g<=12;g+=2){let E=new Vt("#8A9ACA",2.2,8,1.6);E.position.set(-1.5,g*ji+2.2,.4),n.add(E)}n.add(new mt("#6A78A8","#101018",.5));let p=gt(12);for(let g=0;g<13;g++)for(let E of[-1,1])for(let m=0;m<2;m++){let u=p()<.55,A=ye(.8,1,u?"#FFD890":"#1A1C2A",u?1.2:.2);A.position.set(E*(3.2+m*1.6),g*ji+1.6,-.6),n.add(A),n.add(_(1.4,ji,.2,T("#2A2A34"),E*(3.2+m*1.6),g*ji+ji/2,-.75))}t.fuegos&&(n.userData.fuegos=!0)};rt.feria=(n,t)=>{n.background=new et("#2A2018"),n.fog=new yt("#6A5A44",.03),n.add(In(40,30,"#8A7258","#7E6850",14));for(let l=-3;l<=3;l++){n.add(_(.25,12,.25,T("#4A4A4E",{metalness:.5}),l*4,6,-9));let c=new x(new Qe(2,.1,6,24,Math.PI),T("#4A4A4E",{metalness:.5}));c.position.set(l*4+2,12,-9),n.add(c)}for(let l=0;l<8;l++){let c=ye(3.6,4,"#FFF0D0",.55);c.position.set(-14+l*4,7,-9.15),n.add(c)}let e=["#C9361F","#F4F0E4","#2A4A8A"];for(let l=0;l<9;l++)n.add(_(.6,.4,.02,T(e[l%3]),-8+l*2,9.5,-6));let i=T("#6A4A30",{roughness:.8});for(let l of[-1,1])n.add(_(.25,9,.25,i,l*1.4,4.5,-3));n.add(_(3.2,.3,.4,i,0,9,-3));for(let l=1;l<9;l+=1.5)for(let c of[-1,1]){let h=_(.08,2.1,.08,i,c*1.4,l,-3.2);h.rotation.z=c*.7,n.add(h)}let s=new x(new $t(.4,.4,.15,18),T("#3A3A3E",{metalness:.6}));s.rotation.x=Math.PI/2,s.position.set(0,9.3,-3),n.add(s);let o=new st;o.add(_(2.4,.15,1.8,T("#8A6A44"),0,0,0));for(let l of[-1,1])o.add(_(.08,1,.08,i,l*1.1,.5,.8));o.add(_(2.3,.06,.06,i,0,1,.8));for(let l of[-1,1]){let c=_(.16,.2,.16,T("#3A3A3E",{metalness:.6}),l*1.3,.05,0);o.add(c)}o.position.set(0,5,-3),n.add(o),n.userData.plat=o;let r=new x(new $t(.03,.03,1,6),T("#C8A870"));n.add(r),n.userData.rope=r,n.userData.setPlat=(l,c=0)=>{o.position.y=l;let h=(9.2-(l+.1))*(1-c);r.visible=h>.02,r.scale.y=Math.max(.01,h),r.position.set(0,9.2-h/2,-3)},n.userData.setPlat(t.y??5);let a=Ct(ve(["NUEVA YORK \xB7 1854"],{bg:"#3A2A1A",fg:"#F4E0B0",size:80,w:900,h:140}),4,.62);a.position.set(0,10.6,-8.8),n.add(a),n.add(new mt("#FFE8C8","#5A4A38",.9)),n.add(zt("#FFD8A0",2.2,[-6,14,8],14,50))};var jE=n=>Math.max(0,Math.min(2.6,2.6-(n+3)/.32*.18));rt.escalera=(n,t)=>{n.background=new et("#1E1A16"),n.fog=new yt("#2A2620",.04),n.add(In(14,10,"#C8B898","#B8A888",8)),n.add(_(16,7,.3,T("#E0D4BC"),0,3.5,-2.4));for(let r=0;r<15;r++){let a=_(.34,.18*(15-r),1.6,T("#B8A890",{roughness:.8}),-3+r*.32+.16,.09*(15-r),-1.3);a.receiveShadow=!0,n.add(a),n.add(_(.34,.03,1.62,T("#8A7A60"),-3+r*.32+.16,.18*(15-r)+.01,-1.3))}n.add(_(2.6,2.6,1.6,T("#B8A890"),-4.3,1.3,-1.3));let i=new x(new $t(.03,.03,5.7,8),T("#5A3A22"));i.position.set(-.6,2.4,-.45),i.rotation.z=Math.atan2(2.7,4.8)+Math.PI/2,n.add(i);for(let r=0;r<14;r+=2)n.add(_(.025,.9,.025,T("#2A2A2E"),-2.9+r*.32,jE(-2.9+r*.32)+.45,-.5));let s=Rf(String(t.piso??9),.5,.34,"#2A2A34","#F2C14E");s.position.set(-4.2,3.6,-2.23),n.add(s);let o=ye(1.1,1.4,t.night?"#2A3A6A":"#FFF4D8",t.night?.5:1.6);o.position.set(1.5,3.4,-2.23),n.add(o);for(let r of[-3.5,2]){let a=new Vt("#FFE0B0",8,9,1.4);a.position.set(r,4.4,.5),a.castShadow=r<0,n.add(a)}n.add(new mt("#F4ECE0","#4A4034",.6))};var $a=(n,t,e=300,i=300,s=0)=>{let o=new x(new ot(e,i),T(t,{roughness:1}));return o.rotation.x=-Math.PI/2,o.position.y=s,o.receiveShadow=!0,n.add(o),o},Di=(n,t)=>{let e=n.userData.tick;n.userData.tick=e?(i,s,o)=>{e(i,s,o),t(i,s,o)}:t},Dn={},t4=(n="#3E7A38",t="#5EA048")=>Dn["hp"+n]||(Dn["hp"+n]=ht(512,160,e=>{e.clearRect(0,0,512,160),e.strokeStyle="#4A5A2A",e.lineWidth=6,e.beginPath(),e.moveTo(0,80),e.quadraticCurveTo(256,60,510,90),e.stroke();for(let i=0;i<34;i++){let s=i/34,o=10+s*490,r=80-Math.sin(s*Math.PI)*18+s*10,a=70*Math.sin(Math.PI*(.12+s*.88))+10;for(let l of[-1,1])e.fillStyle=(i+(l>0?1:0))%2?n:t,e.beginPath(),e.moveTo(o,r),e.quadraticCurveTo(o+12,r+l*a*.6,o+22,r+l*a),e.lineTo(o+14,r+l*a*.9),e.quadraticCurveTo(o+2,r+l*a*.5,o-4,r),e.fill()}})),e4=(n="#2E6A30")=>Dn["he"+n]||(Dn["he"+n]=ht(256,256,t=>{t.clearRect(0,0,256,256);for(let e=0;e<9;e++){t.save(),t.translate(128,252),t.rotate((e-4)*.26),t.fillStyle=e%2?n:"#4A8A3A";for(let i=0;i<14;i++)t.beginPath(),t.ellipse(0,-20-i*15,26-i*1.5,7,0,0,7),t.fill();t.restore()}})),n4=(n="#2F6E34")=>Dn["hg"+n]||(Dn["hg"+n]=ht(256,384,t=>{t.clearRect(0,0,256,384),t.fillStyle=n,t.beginPath(),t.moveTo(128,380),t.bezierCurveTo(-20,260,10,40,128,6),t.bezierCurveTo(246,40,276,260,128,380),t.fill(),t.strokeStyle="#5E9A4A",t.lineWidth=6,t.beginPath(),t.moveTo(128,380),t.lineTo(128,20),t.stroke(),t.lineWidth=3;for(let e=0;e<8;e++){let i=330-e*40;t.beginPath(),t.moveTo(128,i),t.lineTo(40,i-50),t.moveTo(128,i),t.lineTo(216,i-50),t.stroke()}})),i4=()=>Dn.esp||(Dn.esp=ht(1024,64,n=>{n.clearRect(0,0,1024,64);let t=gt(5);for(let e=0;e<160;e++)n.fillStyle=`rgba(255,255,255,${.4+t()*.5})`,n.beginPath(),n.ellipse(t()*1024,20+t()*28,10+t()*40,3+t()*6,0,0,7),n.fill()})),s4=()=>Dn.ll||(Dn.ll=ht(256,512,n=>{n.clearRect(0,0,256,512);let t=gt(9);n.strokeStyle="rgba(210,225,255,.55)",n.lineWidth=2;for(let e=0;e<90;e++){let i=t()*256,s=t()*512;n.beginPath(),n.moveTo(i,s),n.lineTo(i-6,s+40+t()*30),n.stroke()}})),o4=()=>Dn.cas||(Dn.cas=(()=>{let n=ht(128,512,t=>{t.fillStyle="#BFE6F2",t.fillRect(0,0,128,512);let e=gt(4);for(let i=0;i<70;i++)t.fillStyle=`rgba(255,255,255,${.3+e()*.6})`,t.fillRect(e()*128,e()*512,3+e()*8,30+e()*90)});return n.wrapS=n.wrapT=Ye,n})()),r4=n=>Dn["ar"+n]||(Dn["ar"+n]=(()=>{let t=ht(512,512,e=>{e.fillStyle=n,e.fillRect(0,0,512,512);let i=gt(3);for(let s=0;s<2600;s++)e.fillStyle=i()<.5?"rgba(255,255,255,.12)":"rgba(90,60,20,.10)",e.fillRect(i()*512,i()*512,2,2);for(let s=0;s<14;s++){e.strokeStyle="rgba(120,90,50,.10)",e.lineWidth=3,e.beginPath();let o=i()*512;e.moveTo(0,o);for(let r=0;r<=512;r+=32)e.lineTo(r,o+Math.sin(r*.03+s)*8);e.stroke()}});return t.wrapS=t.wrapT=Ye,t.repeat.set(30,30),t})());function a4(n=1,t="#5E8A2E"){let e=new x(new le(.13*n,16,12),T(t,{roughness:.6}));return e.scale.set(1,.9,1.1),e.castShadow=!0,e}function N0(n,t,e,i=6,s=.25,o=1,r={}){let a=new st,l=gt(o),c=10,h=l()*Math.PI*2,d=0,f=0,p=0,g=T(r.night?"#2A2018":"#7A5A3A",{roughness:1});for(let u=0;u<c;u++){let A=u/c,v=i/c,y=s*Math.pow(A,1.6)*i*.12,I=new x(new $t(.13-A*.04,.16-A*.04,v*1.05,9),g);d+=Math.cos(h)*y*.5,p+=Math.sin(h)*y*.5,I.position.set(d,f+v/2,p),I.rotation.z=-Math.cos(h)*s*A*.9,I.rotation.x=Math.sin(h)*s*A*.9,I.castShadow=!0,a.add(I);let C=new x(new Qe(.15-A*.04,.02,5,12),T("#5A4028"));C.rotation.x=Math.PI/2,C.position.set(d,f+v,p),a.add(C),f+=v}let E=new D(d,f,p),m=t4(r.night?"#16301C":"#3E7A38",r.night?"#1E3A22":"#5EA048");for(let u=0;u<9;u++){let A=u/9*Math.PI*2+l()*.3,v=2.6+l()*.8,y=new st;y.position.copy(E),y.rotation.y=A;let I=Ct(m,v,v*160/512,{shadow:!0});I.position.set(v/2,0,0),I.rotation.x=-Math.PI/2+(u%2?.25:-.25),y.add(I),y.rotation.z=-(.25+l()*.45),a.add(y)}for(let u=0;u<(r.cocos??4);u++){let A=a4(1.1);A.position.set(E.x+Math.cos(u*1.6)*.16,E.y-.15,E.z+Math.sin(u*1.6)*.16),a.add(A)}return a.position.set(t,0,e),n.add(a),a}function Ff(n,t,e,i=1,s="#7A7268",o=1){let r=new x(new On(i,0),T(s,{roughness:.95,flatShading:!0})),a=gt(o);return r.scale.set(1+a()*.5,.55+a()*.3,.9+a()*.4),r.rotation.set(a(),a()*3,a()*.3),r.position.set(t,i*.25,e),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function Pf(n,t,e,i=1,s){let o=Ct(e4(s),1.4*i,1.4*i,{shadow:!0});o.position.set(t,.7*i,e),n.add(o);let r=o.clone();return r.rotation.y=1.4,n.add(r),o}function l4(n,t,e,i,s=1,o=0,r){let a=Ct(n4(r),1*s,1.5*s,{shadow:!0});return a.position.set(t,e,i),a.rotation.z=o,n.add(a),a}function If(n,t=26,e=[],i=4){let s=[],o=s4();for(let a=0;a<t;a++){let l=new x(new ot(3,6),new Gt({map:o,transparent:!0,depthWrite:!1,opacity:.28,fog:!1}));l.renderOrder=7,n.add(l),s.push(l)}let r=new mt("#DDE6FF","#556",0);n.add(r),Di(n,(a,l,c)=>{s.forEach((d,f)=>{let p=f*2.4,g=3+f%5*1.6;d.position.set(c.position.x+Math.cos(p)*g,c.position.y+1-(a*9+f*.7)%6,c.position.z-Math.abs(Math.sin(p))*g-1),d.quaternion.copy(c.quaternion)});let h=0;for(let d of e){let f=a-d;f>0&&f<.5&&(h=Math.max(h,f<.08?1:f<.16?.2:f<.24?.8:Math.max(0,1-(f-.24)*4)))}r.intensity=h*i,n.userData.flash=h})}var c4=(n,t,e,i=-4,s=!0)=>{let o=new x(new ot(600,300,1,1),new At({color:t,roughness:.12,metalness:.45,emissive:e?"#04102A":"#062A3A",emissiveIntensity:e?.5:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,i-150),o.receiveShadow=!0,n.add(o);let r=new x(new ot(600,3),new At({color:e?"#2A4A5A":"#6FC8C8",roughness:.2,transparent:!0,opacity:.7}));if(r.rotation.x=-Math.PI/2,r.position.set(0,.035,i+.5),n.add(r),s){let a=[];for(let l=0;l<3;l++){let c=new x(new ot(80,1.2),new Gt({map:i4(),transparent:!0,depthWrite:!1,opacity:e?.35:.8}));c.rotation.x=-Math.PI/2,n.add(c),a.push(c)}Di(n,l=>a.forEach((c,h)=>{let d=(l*.16+h/3)%1;c.position.set(0,.05,i-6+d*7),c.material.opacity=(e?.35:.85)*Math.sin(d*Math.PI)}))}return o},wo={amanecer:[[0,"#5A78B8"],[.55,"#F2B0A0"],[.8,"#FFD0A0"],[1,"#FFF0D0"]],dia:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]],tarde:[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]],tormenta:[[0,"#1A1E2A"],[.6,"#3A4252"],[1,"#5A6270"]],noche:[[0,"#02030C"],[.6,"#0A1030"],[1,"#1A2048"]]};rt.playa=(n,t={})=>{let e=t.mode||"dia",i=e==="noche",s=e==="tormenta";if(n.background=new et(wo[e][0][1]),n.fog=new yt({amanecer:"#F6D2B8",dia:"#CFE8F2",tarde:"#E8A888",tormenta:"#3A4250",noche:"#0A1028"}[e],s?.028:i?.018:.008),Qt(n,-220,900,300,wo[e]),i){on(n,4200,200,7);let h=Wt("#F4F0D8",6,.95);h.position.set(-24,26,-110),h.material.fog=!1,n.add(h)}if(e!=="tormenta"&&!i){let h=Wt(e==="dia"?"#FFFBE8":"#FFD8A0",e==="dia"?18:34,.9);h.position.set(e==="amanecer"?30:e==="tarde"?-40:20,e==="dia"?60:9,-200),h.material.fog=!1,n.add(h)}let o=$a(n,"#E6CF9A");o.material.map=r4(i?"#4A4438":s?"#9A8A6A":"#E6CF9A"),o.material.color.set("#FFFFFF"),o.position.z=140,o.geometry=new ot(400,290),c4(n,i?"#0A1A3A":s?"#2A3E4A":e==="tarde"?"#3A6A8A":"#1E8AA8",i,-4);let r=new x(new le(12,16,8,0,Math.PI*2,0,Math.PI/2),T(i?"#0E1A16":"#3E6A44",{roughness:1}));r.scale.y=.25,r.position.set(60,0,-140),n.add(r);let a=t.flip?-1:1,l=gt(t.seed||21);for(let[h,d,f,p]of[[-3.4,-2.6,6.2,.5],[-5.2,-1.2,5.4,.35],[-8,-2.5,7,.3],[3.9,-2.2,6.6,.45],[6.4,-3,5.8,.3],[9,1,7.2,.4],[-10,2,6,.5],[-14,-2,6.5,.3],[13,-2,6.8,.35]])N0(n,h*a,d,f,p,h*7|0,{night:i});for(let h=0;h<9;h++)Ff(n,a*(6+l()*10)*(h%2?1:-1),3+l()*6,.3+l()*.6,i?"#3A3A44":"#8A8278",h);for(let h=0;h<10;h++)Pf(n,a*((h%2?1:-1)*(8+l()*8)),4+l()*6,.9+l()*.5,i?"#143018":void 0);let c={amanecer:2.4,dia:3.2,tarde:2.4,tormenta:.7,noche:.35}[e];n.add(new mt(i?"#5A6AB8":s?"#8A94A8":"#EAF4FF",i?"#141420":"#B8986A",i?.5:s?.7:1)),n.add(zt({amanecer:"#FFC8A0",dia:"#FFF0D0",tarde:"#FFA870",tormenta:"#BFC8D8",noche:"#8A9AE8"}[e],c,e==="tarde"?[-14,8,-8]:e==="amanecer"?[14,9,-6]:[-8,18,8],16,80)),s&&(If(n,26,t.flashes||[],4),Di(n,h=>{n.children.forEach(d=>{d.userData.palm&&(d.rotation.z=Math.sin(h*3+d.position.x)*.06)})}))};rt.selva=(n,t={})=>{let e=!!t.night,i=!!t.dark;n.background=new et(e?"#04080A":"#2A4A32"),n.fog=new yt(e?"#06100C":i?"#2A3A2E":"#5A7A58",e?.05:.035);let s=$a(n,e?"#141E14":"#3A4A2A"),o=gt(t.seed||41),r=e?["#0A160E","#0E1C12","#122416","#16301C"]:["#1E3E22","#2A5A2C","#3A7A38","#7AA84A"];for(let l=0;l<40;l++){let c=(o()-.5)*30,h=-3-o()*22;pe(n,c,h,1.2+o()*1.1,r,l)}for(let[l,c]of[[-4.5,-1.5],[4.8,-2],[-6.5,1],[6.8,.5]])pe(n,l,c,1.6,r,l*5|0);for(let l=0;l<4;l++)N0(n,(l%2?1:-1)*(5+o()*4),-5-o()*6,5.5+o()*2,.2,l+9,{night:e,cocos:2});for(let l=0;l<26;l++)Pf(n,(l%2?1:-1)*(1.8+o()*6),-1.2-o()*8,.7+o()*.7,e?"#0E2412":["#2E6A30","#3A7A34","#25582A"][l%3]);for(let l=0;l<10;l++){let c=.8+o()*.9;l4(n,(l%2?1:-1)*(2.6+o()*2.4),c*.6,1.2+o()*2.2,c,(l%2?-1:1)*(.2+o()*.5),e?"#0E2412":void 0)}let a=ht(64,512,l=>{l.clearRect(0,0,64,512),l.strokeStyle=e?"#0E1C12":"#3A5A2A",l.lineWidth=7,l.beginPath(),l.moveTo(32,0);for(let c=0;c<512;c+=16)l.lineTo(32+Math.sin(c*.04)*14,c);l.stroke(),l.fillStyle=e?"#132A18":"#4A8A3A";for(let c=30;c<512;c+=40)l.beginPath(),l.ellipse(32+Math.sin(c*.04)*14+10,c,12,6,.6,0,7),l.fill()});for(let l=0;l<12;l++){let c=Ct(a,.3,4+o()*3);c.position.set((o()-.5)*10,4.5,-1-o()*7),n.add(c)}if(!e)for(let l=0;l<6;l++){let c=Ii(1.4,14,"#FFF0C0",.16);c.position.set(-5+l*2.2,4.5,-4-l%3*2),c.rotation.set(0,0,.35),n.add(c)}if(e)on(n,600,200,3);else{let l=[];for(let c=0;c<18;c++){let h=Wt("#F4F8C0",.06,.7);n.add(h),l.push(h)}Di(n,c=>l.forEach((h,d)=>h.position.set(Math.sin(c*.6+d)*3+(d-9)*.4,1+Math.sin(c*.9+d*2)*.6+d%4*.4,-1-d%5)))}n.add(new mt(e?"#3A4A6A":"#D8F0C8",e?"#0A0A10":"#2A3A20",e?.35:.9)),n.add(zt(e?"#8A9AE8":"#FFE8B0",e?.3:2.2,[-6,16,4],14,50))};rt.poza=(n,t={})=>{rt.selva(n,{seed:52,...t});let e=T("#5A5A50",{roughness:.9,flatShading:!0}),i=new x(new On(3.2,1),e);i.scale.set(1.6,1.3,.8),i.position.set(0,1.6,-5.2),i.castShadow=i.receiveShadow=!0,n.add(i);let s=o4(),o=new x(new ot(.9,3.8),new At({map:s,transparent:!0,opacity:.9,roughness:.2,emissive:"#6AA8C0",emissiveIntensity:.35}));o.position.set(0,1.9,-2.6),n.add(o);let r=new x(new sn(1,40),new At({color:"#2E7A8A",roughness:.05,metalness:.4,emissive:"#0A3A44",emissiveIntensity:.4}));r.rotation.x=-Math.PI/2,r.scale.set(2.4,1.3,1),r.position.set(0,.03,-1.6),n.add(r);for(let l=0;l<9;l++)Ff(n,Math.cos(l/9*Math.PI*2)*2.6,-1.6+Math.sin(l/9*Math.PI*2)*1.5,.3+l%3*.12,"#6A6A60",l+3);let a=[];for(let l=0;l<10;l++){let c=Wt("#FFFFFF",.35,.5);n.add(c),a.push(c)}Di(n,l=>{s.offset.y=-l*1.2,a.forEach((c,h)=>{let d=(l*.8+h/10)%1;c.position.set((h-5)*.12,.1+d*.5,-2.4+d*.2),c.material.opacity=(1-d)*.55})})};rt.barco=(n,t={})=>{let e=!!t.storm;if(n.background=new et(e?"#1A1E2A":"#7AB8E8"),n.fog=new yt(e?"#2A3240":"#BFE0F0",e?.03:.01),Qt(n,-220,900,300,e?wo.tormenta:wo.dia),!e){let E=Wt("#FFFBE8",18,.9);E.position.set(30,50,-200),E.material.fog=!1,n.add(E)}let i=new x(new ot(800,800,60,60),new At({color:e?"#1E2E3A":"#1E8AA8",roughness:.15,metalness:.4,flatShading:!0}));i.rotation.x=-Math.PI/2,i.position.y=-1.6,n.add(i);let s=i.geometry.attributes.position,o=s.array.slice(),r=new st;n.add(r);let a=T("#B08A5A",{roughness:.8}),l=_(9,.2,7,a,0,-.1,-.5);l.receiveShadow=!0,r.add(l);for(let E=0;E<18;E++)r.add(_(.02,.01,7,T("#7A5A3A"),-4.4+E*.5,.005,-.5,!1));let c=_(9.2,1.4,7.2,T("#F4F0E8",{roughness:.5}),0,-.9,-.5);r.add(c),r.add(_(9.25,.2,7.25,T("#2E6AA8"),0,-.5,-.5));for(let E of[2.9]){for(let m=0;m<19;m++)r.add(_(.04,.9,.04,T("#E8ECF0",{metalness:.6,roughness:.3}),-4.5+m*.5,.45,E));r.add(_(9,.06,.06,T("#E8ECF0",{metalness:.6,roughness:.3}),0,.92,E)),r.add(_(9,.04,.04,T("#E8ECF0",{metalness:.6}),0,.5,E))}let h=_(4,2.4,2.6,T("#F4F0E8",{roughness:.5}),-1.5,1.2,-3.2);r.add(h);for(let E=0;E<4;E++)r.add(_(.7,.5,.02,T("#3A5A7A",{metalness:.5,roughness:.1}),-3+E*1,1.6,-1.89));let d=Ct(ht(800,140,E=>{E.fillStyle="#2E6AA8",E.fillRect(0,0,800,140),E.fillStyle="#FFF",E.font="900 84px Fraunces",E.textAlign="center",E.fillText("ESTRELLA DEL MAR",400,104)}),2.6,.45);d.position.set(-1.5,2.15,-1.88),r.add(d);let f=_(.12,6,.12,T("#E8ECF0",{metalness:.5}),2.4,3,-3);r.add(f);for(let E=0;E<6;E++){let m=_(.5,.3,.02,T(["#E8462A","#F2C14E","#2E6AD8","#5AB04A","#E8667F","#FFF"][E]),2.4+(E-2.5)*.7,5-Math.abs(E-2.5)*.5,-3,!1);r.add(m)}let p=T("#F2742A",{roughness:.5});for(let E=0;E<3;E++){let m=new x(new Qe(.32,.1,10,22),p);m.position.set(3.6,.9,-1.89+.01),r.add(m),m.position.x=3.6-E*.02,m.visible=E===0}n.add(new mt(e?"#8A94A8":"#EAF4FF",e?"#2A2A30":"#6A8AA0",e?.7:1)),n.add(zt(e?"#BFC8D8":"#FFF0D0",e?.9:3,[-8,18,10],12,60));let g=e?.9:.15;Di(n,E=>{for(let u=0;u<s.count;u++){let A=o[u*3],v=o[u*3+1];s.array[u*3+2]=Math.sin(A*.08+E*(e?2.2:1))*g+Math.cos(v*.11+E*1.3)*g*.7}s.needsUpdate=!0,i.geometry.computeVertexNormals();let m=e?Math.sin(E*1.7)*.07:Math.sin(E*.8)*.01;n.userData.roll=m,r.rotation.z=m,r.position.y=e?Math.sin(E*1.3)*.15:0}),e&&If(n,26,t.flashes||[],4)};rt.puente=(n,t={})=>{let e=t.tipo!=="bajo";n.background=new et("#8AB8D8"),n.fog=new yt("#C8DCE4",e?.02:.025),Qt(n,-200,700,260,wo.dia);let i=gt(61),s=["#1E3A2A","#2A4E32","#3A6A3E","#6E9A50"];if(e){let o=T("#8A8272",{roughness:.95,flatShading:!0}),r=T("#5E7A42",{roughness:1});n.add(_(5.2,1,22,o,0,-.5,12)),n.add(_(5.2,.02,22,r,0,.01,12));for(let g of[-1,1]){let E=_(20,60,60,o,g*12.5,-30,-10);E.receiveShadow=!0,n.add(E);let m=_(20,.04,60,r,g*12.5,.01,-10);m.receiveShadow=!0,n.add(m);for(let u=0;u<14;u++)pe(n,g*(5+i()*12),-1-i()*30,1.4+i()*.8,s,u)}let a=new x(new ot(5,200),new At({color:"#4A9AA8",roughness:.1,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,-45,-40),n.add(a);let l=$a(n,"#3A4A3A",30,300,-45.2);l.position.z=-40;for(let g=0;g<20;g++)pe(n,(i()-.5)*4-0,-10-g*5,1.5,s,g+40).position.y=-45;let c=T("#8A6A44",{roughness:.9}),h=T("#3A3A40",{metalness:.6,roughness:.4}),d=40,f=5,p=[];for(let g=0;g<d;g++){let E=g/(d-1),m=1-E*30,u=-Math.sin(E*Math.PI)*1.6,A=_(1.5,.05,.22,c,0,u,m);A.castShadow=!0,n.add(A),p.push(A);for(let v of[-1,1]){let y=_(.02,1,.02,h,v*.78,u+.5,m,!1);n.add(y)}}for(let g of[-1,1])for(let E of[1,.5]){let m=[];for(let A=0;A<=40;A++){let v=A/40;m.push(new D(g*.78,-Math.sin(v*Math.PI)*1.6+E,1-v*30))}let u=new x(new Ji(new Fi(m),60,.025,6),h);n.add(u)}Di(n,g=>p.forEach((E,m)=>{E.rotation.z=Math.sin(g*2+m*.2)*.04*Math.sin(m/(d-1)*Math.PI)}))}else{$a(n,"#6E9A48");let o=new x(new ot(3,200),new At({color:"#4A8AB0",roughness:.1,metalness:.3}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.PI/2,o.position.set(0,.02,-3),n.add(o);let r=T("#9A9A94",{roughness:.8});n.add(_(2.2,.4,6,r,0,.3,-3));for(let a of[-1,1])n.add(_(.12,.9,6,r,a*1.05,.9,-3));for(let a=0;a<16;a++)pe(n,(i()-.5)*30,-8-i()*14,1.3+i()*.6,s,a)}n.add(new mt("#EAF4FF","#5A6A4A",1)),n.add(zt("#FFF0D0",2.8,[-8,18,8],16,80))};rt.ata=(n,t={})=>{n.background=new et("#6FA8D8"),n.fog=new yt("#CFE4EE",.006),Qt(n,-260,1e3,320,wo.dia);let e=new x(new ot(900,900,50,50),new At({color:"#1E7AA0",roughness:.15,metalness:.4,flatShading:!0}));e.rotation.x=-Math.PI/2,n.add(e);let i=e.geometry.attributes.position,s=i.array.slice(),o=new st,r=T("#5A5048",{roughness:.95,flatShading:!0}),a=new x(new $t(22,30,30,14,3),r);a.position.y=8,o.add(a);let l=new x(new le(24,18,10,0,Math.PI*2,0,Math.PI/2),T("#4E7A3E",{roughness:1,flatShading:!0}));l.scale.y=.45,l.position.y=23,o.add(l);let c=gt(5);for(let h=0;h<9;h++){let d=Ct(ht(256,128,p=>{p.clearRect(0,0,256,128),p.fillStyle="rgba(40,24,14,.85)",p.beginPath(),p.ellipse(128,64,120,50,0,0,7),p.fill()}),6+c()*4,3),f=-.9+h*.22;d.position.set(Math.sin(f)*23.6,14+c()*10,Math.cos(f)*23.6),d.rotation.y=f,o.add(d)}for(let h=0;h<16;h++){let d=c()*6.28,f=c()*18;N0(o,Math.cos(d)*f,Math.sin(d)*f,7+c()*3,.3,h,{cocos:0}).position.y=26}if(t.humo){let h=[];for(let d=0;d<8;d++){let f=Wt("#D8D2C8",6,.35);o.add(f),h.push(f)}Di(n,d=>h.forEach((f,p)=>{let g=(d*.12+p/8)%1;f.position.set(-6+g*5,28+g*16,8),f.scale.setScalar(5+g*10),f.material.opacity=Math.sin(g*Math.PI)*.45}))}o.position.set(t.x??0,-2,t.z??-110),n.add(o),n.add(new mt("#EAF4FF","#6A8AA0",1)),n.add(zt("#FFF0D0",3,[-30,40,20],40,300)),Di(n,h=>{for(let d=0;d<i.count;d++){let f=s[d*3],p=s[d*3+1];i.array[d*3+2]=Math.sin(f*.07+h)*.25+Math.cos(p*.09+h*1.2)*.2}i.needsUpdate=!0,e.geometry.computeVertexNormals()})};var hr=[],h4=999,d4=555.5,f4=n=>n+1<ka.length?ka[n+1]:h4,z0=(n,t,e)=>n.map((i,s)=>t[s]+(i-t[s])*e),u4=(n,t)=>{let e=n.k??1.35;if(n.c&&e!==1){let[i,s,o,r]=n.c;n.c=[z0(i,s,e),s,z0(o,r,e),r]}else n.cam&&e!==1&&(n.cam=n.cam.map(([i,s,o])=>[i,z0(s,o,e),o]),n.f&&(n.f=n.f.map(([i,s])=>[i,s*e])));if(n.c){let[i,s,o,r]=n.c;n.cam=[[0,i,s],[t,o,r]];let a=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]);n.f=[[0,a(i,s)],[t,a(o,r)]]}return n},p4=(n,t)=>{let e=ka[n],i=f4(n),s=Math.min(i,d4)-e;hr.push([(o,r)=>cf(o,r,u4(t(s,e),s)),e,i])};var bs=n=>({tipo:"humano",...n}),m4=(n={})=>bs({glow:.1,...n}),g4=()=>ht(256,256,n=>{n.clearRect(0,0,256,256),n.fillStyle="#5FB04A",n.beginPath(),n.ellipse(120,150,70,45,0,0,7),n.fill(),n.beginPath(),n.ellipse(190,90,34,28,0,0,7),n.fill(),n.fillRect(160,95,30,60),n.fillRect(80,180,18,40),n.fillRect(140,180,18,40),n.beginPath(),n.moveTo(55,150),n.lineTo(5,175),n.lineTo(60,172),n.fill(),n.fillStyle="#F2C14E";for(let t=0;t<5;t++)n.beginPath(),n.moveTo(70+t*22,112-t%2*4),n.lineTo(81+t*22,88),n.lineTo(92+t*22,112),n.fill();n.fillStyle="#111",n.beginPath(),n.arc(198,84,5,0,7),n.fill()});var E4=(n={})=>bs({outfit:"amarelo",hair:"long",hairc:"#4A2A1A",lash:!0,...n});var dr=(n={})=>bs({outfit:"jaleco",glasses:!0,glow:0,tint:"#E8E2D8",...n});var O=(n,t,e=0)=>mf(t,n+e)-n,_s=(n,t,e,i,s={})=>{let o=Array.isArray(t)?t:[t],r=s.size||72,a={w:Math.max(720,Math.max(...o.map(c=>c.length))*r*.66+90),...s},l=Ct(ve(Array.isArray(t)?t:[t],{bg:"#2A2A34",fg:"#F2C14E",size:72,w:720,h:150,...a}),e,e*(a.h||150)/(a.w||720));return l.position.set(...i),l.renderOrder=4,n.add(l),l},y4=(n,t,e,i,s={})=>_s(n,t,e,i,{bg:"#FBF7EC",fg:"#2A2A34",...s}),ja=(n,t,e,i,s={})=>_s(n,t,e,i,{bg:"#6A3AB8",fg:"#FFFFFF",...s});var Nn=new D,Df=new D,Lf=new D,A4=(n,t)=>{let e=n.userData;e.fOff&&e.fLast&&n.position.equals(e.fLast)&&n.position.sub(e.fOff),e.fOff=null;let i=n.geometry&&n.geometry.parameters;if(!n.visible||!i||!i.width||!t.isPerspectiveCamera)return;t.updateMatrixWorld(),n.updateMatrixWorld(),n.getWorldPosition(Nn);let s=Nn.distanceTo(t.position);if(Nn.project(t),Nn.z>1||Nn.z<-1)return;let o=Math.tan(t.fov*Math.PI/360)*s,r=o*t.aspect,a=n.scale.x,l=i.width*a/2/r,c=i.height*a/2/o,h=.95,d=0,f=0;if(l<h&&(Nn.x+l>h?d=h-(Nn.x+l):Nn.x-l<-h&&(d=-h-(Nn.x-l))),c<h&&(Nn.y+c>h?f=h-(Nn.y+c):Nn.y-c<-h&&(f=-h-(Nn.y-c))),!d&&!f)return;Df.setFromMatrixColumn(t.matrixWorld,0),Lf.setFromMatrixColumn(t.matrixWorld,1);let p=new D;n.getWorldPosition(p);let g=p.clone().addScaledVector(Df,d*r).addScaledVector(Lf,f*o),E=n.parent?n.parent.worldToLocal(g).sub(n.parent.worldToLocal(p.clone())):g.sub(p);n.position.add(E),e.fOff=E,e.fLast=n.position.clone()},ts=(n,t,e,i=1e9,s)=>{n.material&&n.material.fog&&(n.material.fog=!1,n.material.needsUpdate=!0);let o=Rn(e,e+.2,t)*(1-Rn(i,i+.2,t));n.visible=o>.01,n.scale.setScalar(Math.max(.001,.5+.5*o)),s&&(_o(n,s),A4(n,s))};var v4=(n,t)=>n.pose({head:Math.sin(t*7)*6,bob:Math.abs(Math.sin(t*7))*.02}),ws=(n,t)=>n.pose({armL:[12,8],armR:[50+Math.sin(t*8)*15,30],bob:Math.abs(Math.sin(t*8))*.015}),fr=n=>n.pose({armL:[12,8],armR:[95,0]});var T4=n=>{for(let t of Object.values(n.legs))t.th.visible=!1,t.shin&&(t.shin.visible=!1)},ze=n=>{n.pose({armL:[8,6],armR:[8,6]}),T4(n)};var q0=n=>{let t=new D;return n.arms.R.hand.getWorldPosition(t),t};var M4=(n,t={})=>n({eyes:[[0,"shut"]],...t,pose:(e,i)=>{e.pose({armL:[10,6],armR:[10,6]}),df(e),t.p2&&t.p2(e,i)}});var S4=[0,1,5,6,7,10,11,13,15,16,18,20,22,23,24,26,27,29,33,35,39,42,43,45,48,51,53,57,59,60,62,63,64,66,69,71,74,76,78,80,82,85,89,95,96,97,99,102,103,105,108,110,112,114,116,120,121,123,124,129,133,136,137,139,142,144,148,150,152,154,156,158,160,164,167,169,170,172,175,179,186,188,191,195,197],dt=n=>{let t=S4.indexOf(n);if(t<0)throw new Error("frase "+n);return t};var _4=(n,t,e,i,s=60)=>{let o=Array.isArray(t)?t:[t],r=Math.max(640,Math.max(...o.map(c=>c.length))*s*.62+80),a=Math.round(s*1.25*o.length/.72+60),l=Ct(uf(o,{w:r,h:a,size:s}),e,e*a/r);return l.position.set(...i),l.renderOrder=6,n.add(l),l};var b4=(n,t,e)=>{t<=0||(n.position.x+=Math.sin(e*63)*t,n.position.y+=Math.cos(e*51)*t)},w4=(n,t,e=5,i=7)=>{let s=new Vt("#FFD8A0",e,i,1.6);return s.position.set(...t),n.add(s),s};var xf=[["rosa","long","#6B3A22"],["amarelo","afro","#2a1b18"],["azul","bob","#D9B65A"],["verde","long","#3a2418"],["roxo","bun","#3a2030"],["rosa","bob","#22161a"],["amarelo","bun","#8a4a26"],["laranja","long","#1E120C"]],di=(n,t={})=>{let[e,i,s]=xf[n%xf.length];return bs({outfit:e,hair:i,hairc:s,lash:!0,glow:0,...t})};var zf={bg:"#C9361F",fg:"#fff"},R4={bg:"#2F5A9A",fg:"#fff"};var tl=(n,t,e,i=.9,s=2,o=1,r="#C8A27A")=>{n.add(_(s,.08,o,T(r),t,i,e));for(let[a,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(_(.07,i,.07,T("#5C3C28"),t+a*(s/2-.1),i/2,e+l*(o/2-.1)))};var C4=(n,t=.35,e="#E8667F")=>{let i=Ct(L0("\u2665",e,170),t,t*.8);return i.renderOrder=6,n.add(i),i},F4=(n,t=120)=>{let e=n*t/60%1;return 1+.18*Math.exp(-e*9)+.1*Math.exp(-Math.max(0,e-.22)*12)*(e>.22?1:0)};var W0=(n,t,e)=>{let i=t.split(" "),s=[],o="";for(let r of i){let a=o?o+" "+r:r;n.measureText(a).width>e&&o?(s.push(o),o=r):o=a}return o&&s.push(o),s},P4=(n,t,e,i)=>{n.fillStyle="#F2C14E",n.beginPath(),n.arc(t,e,i,0,7),n.fill(),n.fillStyle="#2A2A34",n.beginPath(),n.arc(t-i*.35,e-i*.2,i*.12,0,7),n.arc(t+i*.35,e-i*.2,i*.12,0,7),n.fill(),n.strokeStyle="#2A2A34",n.lineWidth=i*.12,n.beginPath(),n.arc(t,e+i*.05,i*.5,.3,Math.PI-.3),n.stroke()},I4=(n,t,e,i,s="#E8445A")=>{n.fillStyle=s,n.beginPath(),n.moveTo(t,e+i*.9),n.bezierCurveTo(t-i*1.6,e-i*.2,t-i*.6,e-i*1.3,t,e-i*.45),n.bezierCurveTo(t+i*.6,e-i*1.3,t+i*1.6,e-i*.2,t,e+i*.9),n.fill()},D4=(n,t,e)=>{n.fillStyle="#10131F",n.fillRect(0,0,540,1e3),n.fillStyle="#1E2336",n.fillRect(0,0,540,150),n.fillStyle="#E8667F",n.beginPath(),n.arc(70,92,34,0,7),n.fill(),n.fillStyle="#4A2A1A",n.beginPath(),n.arc(70,92,26,Math.PI,0),n.fill(),n.fillStyle="#fff",n.textAlign="left",n.font="800 34px Inter",n.fillText(e.name||"MI CRUSH \u2665",120,88),n.font="600 24px Inter",n.fillStyle=e.off?"#8A90A0":"#5FD08A",n.fillText(e.off?"desconectada":e.typing?"escribiendo\u2026":"en l\xEDnea",120,122),n.fillStyle="#C8CCD8",n.font="700 26px Inter",n.textAlign="right",n.fillText(e.hora||"00:00",515,40);let i=190;n.font="700 36px Inter";for(let[s,o]of t){if(o==="@smile"||o==="@heart"){let h=s==="r"?440:100;o==="@smile"?P4(n,h,i+50,46):I4(n,h,i+50,44),i+=120;continue}if(s==="s"){n.font="900 40px Inter";let h=W0(n,o,420),d=h.length*50+34;n.fillStyle="#C9361F",n.beginPath(),n.roundRect(40,i,460,d,20),n.fill(),n.fillStyle="#fff",n.textAlign="center",h.forEach((f,p)=>n.fillText(f,270,i+52+p*50)),i+=d+24,n.font="700 36px Inter";continue}let r=W0(n,o,330),a=Math.max(...r.map(h=>n.measureText(h).width))+44,l=r.length*46+30,c=s==="r"?500-a:40;n.fillStyle=s==="r"?"#2E7D6A":"#EDEFF5",n.beginPath(),n.roundRect(c,i,a,l,26),n.fill(),n.fillStyle=s==="r"?"#fff":"#1A1C24",n.textAlign="left",r.forEach((h,d)=>n.fillText(h,c+22,i+46+d*46)),e.strike&&e.strike.includes(o)&&(n.strokeStyle="#FF5A5A",n.lineWidth=6,n.beginPath(),n.moveTo(c+10,i+l/2),n.lineTo(c+a-10,i+l/2),n.stroke()),i+=l+20}},L4=(n,t,e,i,s={})=>{let o=new st;o.add(_(e*1.08,e*1.95,.06,T("#1A1A24",{metalness:.4}),0,0,0,!1));let r=document.createElement("canvas");r.width=540,r.height=1e3;let a=r.getContext("2d"),l=new Un(r);l.colorSpace=Ne;let c=new x(new ot(e,e*1.852),new Gt({map:l,toneMapped:!1}));c.position.z=.032,o.add(c),o.position.set(...t),n.add(o);let h=new Vt("#9FC0FF",1.5,3,1.6);h.position.set(t[0],t[1],t[2]+.8),n.add(h);let d="";return o.userData.upd=(f,p={})=>{let g=i.filter(u=>f>=u[2]).map(u=>[u[0],u[1]]),E={...s,...p},m=JSON.stringify([g,E]);m!==d&&(d=m,D4(a,g.slice(-(E.max||7)),E),l.needsUpdate=!0)},o.userData.upd(0),o};var Hf=n=>ht(512,400,t=>{t.clearRect(0,0,512,400),t.fillStyle="#F2A6B4";for(let[e,i,s]of[[170,170,110],[300,150,120],[380,210,90],[230,250,100],[130,250,70]])t.beginPath(),t.arc(e,i,s,0,7),t.fill();t.fillStyle="#E08A9A",t.fillRect(250,300,50,80),t.strokeStyle="#D0788A",t.lineWidth=9;for(let e=0;e<9;e++)t.beginPath(),t.arc(150+e%3*100,130+Math.floor(e/3)*70,34,e,e+2.4),t.stroke();if(n){let e=t.createRadialGradient(270,230,5,270,230,120);e.addColorStop(0,"rgba(255,240,120,1)"),e.addColorStop(1,"rgba(255,200,60,0)"),t.fillStyle=e,t.beginPath(),t.arc(270,230,120,0,7),t.fill()}}),x4=(n,t,e=1.6)=>{let i=Ct(Hf(!1),e,e*.78),s=Ct(Hf(!0),e,e*.78);for(let o of[i,s])o.position.set(...t),o.renderOrder=4,n.add(o);return s.position.z+=.01,s.visible=!1,o=>{s.visible=o}},H4=(n,t={})=>ht(900,520,e=>{e.fillStyle=t.bg||"#FBF7EC",e.beginPath(),e.roundRect(0,0,900,520,30),e.fill(),e.fillStyle="#2A2A34",e.font="900 46px Inter",e.textAlign="center",e.fillText(t.title||"",450,64);let i=n.length,s=760/i;n.forEach(([o,r,a],l)=>{let c=70+s*l+s/2,h=r*300;e.fillStyle=a,e.beginPath(),e.roundRect(c-s*.3,420-h,s*.6,h,12),e.fill(),e.fillStyle="#2A2A34",e.font="800 30px Inter",o.split(`
`).forEach((d,f)=>e.fillText(d,c,462+f*34))})}),B4=(n,t,e,i,s)=>{let o=Ct(H4(t,s),e,e*520/900);return o.position.set(...i),o.renderOrder=5,n.add(o),o},U4=(n,t=64)=>ht(700,520,e=>{e.fillStyle="#FFF6C8",e.fillRect(0,0,700,520),e.strokeStyle="#9EC0E8",e.lineWidth=3;for(let i=90;i<520;i+=70)e.beginPath(),e.moveTo(0,i),e.lineTo(700,i),e.stroke();e.fillStyle="#2A3A8A",e.font=`700 ${t}px Caveat`,e.textAlign="center",n.forEach((i,s)=>e.fillText(i,350,260-(n.length-1)*t*.55+s*t*1.1))}),O4=(n,t,e,i,s)=>{let o=new x(new ot(e,e*520/700),new At({map:U4(t,s),roughness:.9}));return o.position.set(...i),o.renderOrder=4,n.add(o),o},N4=n=>ht(256,200,t=>{t.clearRect(0,0,256,200),t.fillStyle=n;for(let e of[-1,1])t.beginPath(),t.ellipse(128+e*55,70,55,50,e*.4,0,7),t.fill(),t.beginPath(),t.ellipse(128+e*40,140,35,38,-e*.3,0,7),t.fill();t.fillStyle="#2A2A34",t.fillRect(122,40,12,130)}),z4=(n,t=10)=>{let e=[],i=["#F29AB0","#F2C14E","#8AC8F2","#B89AF2"];for(let s=0;s<t;s++){let o=Ct(N4(i[s%4]),.26,.2);o.renderOrder=5,n.add(o),e.push(o)}return(s,o,r,a=1)=>e.forEach((l,c)=>{let h=s*(.8+c*.07)+c*1.9;l.visible=a>0,l.position.set(o[0]+Math.cos(h)*(.4+c%3*.2),o[1]+Math.sin(h*1.3)*.35+c%4*.1,o[2]+Math.sin(h)*.3),_o(l,r),l.scale.set(Math.max(.15,Math.abs(Math.sin(s*14+c)))*a,a,1)})};var k4=(n,t,e)=>{n.add(_(1.2,1.7,.06,T("#8E6242"),t,1.6,e));let i=new x(new ot(1.05,1.55),new Gt({color:"#A8C4D8"}));i.position.set(t,1.6,e+.035),n.add(i)};var el=(n,t)=>{let e=pf(n,t,4.2,1.6,{bg:"#2F5A48",fg:"#F4F0E4",size:64,font:"Caveat",w:1024,h:390});return e.position.set(0,2.3,-3.38),e};var G4={bloom:.45,bloomT:.85,vig:.55},V4=(n,t,e,i,s={})=>{let o=Array.isArray(t)?t:[t],r=s.size||60,a=Math.round(Math.max(640,Math.max(...o.map(d=>d.length))*r*.6+220)),l=Math.round(r*1.2*o.length+230),c=ff(o,{w:a,h:l,size:r,bg:s.bg||"#EFE6FF",fg:s.fg||"#4A2A8A",tail:s.tail||"left"}),h=Ct(c,e,e*l/a);return h.position.set(...i),h.renderOrder=6,n.add(h),h},W4=(n,t,e,i={})=>{let s=e.map(([r,,a,l=1.6,c={}])=>V4(n,r,l,a,{...i,...c})),o=e.map(([,r])=>typeof r=="number"?r:O(t,r));return(r,a)=>s.forEach((l,c)=>ts(l,r,o[c],i.keep?1e9:c+1<o.length?o[c+1]-.1:1e9,a))};var X4=(n,t,e,i,s={})=>{let o=s.w||900,r=s.h||220,a=document.createElement("canvas");a.width=o,a.height=r;let l=a.getContext("2d"),c=new Un(a);c.colorSpace=Ne;let h=new x(new ot(e,e*r/o),new Gt({map:c,transparent:!0,toneMapped:!1}));h.position.set(...t),h.renderOrder=6,n.add(h);let d="";return h.userData.upd=f=>{let p=i(f);p!==d&&(d=p,l.clearRect(0,0,o,r),l.fillStyle=s.bg||"#1E2230",l.beginPath(),l.roundRect(0,0,o,r,30),l.fill(),l.fillStyle=s.fg||"#F2C14E",l.font=`900 ${s.size||110}px Inter`,l.textAlign="center",l.textBaseline="middle",l.fillText(p,o/2,r/2+6),c.needsUpdate=!0)},h.userData.upd(0),h};var Bf=["#E8667F","#F2C14E","#43C4B4","#9A6AE8","#FF8A3A","#4A86C7","#7BC86A"];var q4=(n={})=>ht(256,256,t=>{if(t.clearRect(0,0,256,256),t.strokeStyle="#1A1A24",t.fillStyle="#1A1A24",t.lineWidth=11,t.lineCap="round",n.gafas&&(t.lineWidth=8,t.beginPath(),t.arc(88,108,32,0,7),t.stroke(),t.beginPath(),t.arc(168,108,32,0,7),t.stroke(),t.beginPath(),t.moveTo(120,108),t.lineTo(136,108),t.stroke(),t.lineWidth=11),t.beginPath(),t.arc(88,108,11,0,7),t.fill(),t.beginPath(),t.arc(168,108,11,0,7),t.fill(),n.enfado?(t.beginPath(),t.moveTo(52,58),t.lineTo(118,80),t.stroke(),t.beginPath(),t.moveTo(204,58),t.lineTo(138,80),t.stroke(),t.beginPath(),t.arc(128,215,40,Math.PI*1.2,Math.PI*1.8),t.stroke()):(t.beginPath(),t.arc(128,150,50,.15*Math.PI,.85*Math.PI),t.stroke()),n.pelo){t.lineWidth=8;for(let e=0;e<5;e++)t.beginPath(),t.moveTo(90+e*19,40),t.quadraticCurveTo(80+e*19,15,100+e*19,4),t.stroke()}if(n.pest){t.lineWidth=6;for(let e of[88,168])for(let i of[-14,0,14])t.beginPath(),t.moveTo(e+i,92),t.lineTo(e+i*1.4,76),t.stroke()}}),Uf={},Y4=(n,t,e={})=>{let i=new st,s=new x(new le(.3,24,18),new At({color:t,roughness:.25,metalness:.05,emissive:t,emissiveIntensity:.12}));s.scale.set(1,1.18,1),s.castShadow=!0,i.add(s);let o=new x(new Ke(.05,.08,10),T(t));o.position.y=-.38,o.rotation.x=Math.PI,i.add(o),e.hilo!==!1&&i.add(_(.008,.9,.008,T("#EDE7DA"),0,-.85,0,!1));let r=JSON.stringify(e),a=Ct(Uf[r]||(Uf[r]=q4(e)),.42,.42);if(a.position.set(0,.02,.3),a.renderOrder=3,a.castShadow=!1,i.add(a),a.visible=!!e.cara,i.userData.cara=a,e.gorro){let l=new x(new Ke(.13,.32,16),new At({map:Z4(e.gorro),roughness:.6}));l.position.set(.05,.48,0),l.rotation.z=-.15,i.add(l);let c=new x(new le(.04,10,8),T("#F2C14E"));c.position.set(.09,.65,0),i.add(c)}return n.add(i),i},Z4=n=>ht(128,128,t=>{t.fillStyle=n,t.fillRect(0,0,128,128),t.fillStyle="#FBF7EC";for(let e=0;e<6;e++)t.fillRect(0,e*24,128,10)});var J4=(n,t,e=0,i=2.2,s=.06)=>{n.position.y=i+Math.sin(t*1.6+e*1.7)*s,n.rotation.z=Math.sin(t*1.1+e)*.08},Ka=(n,t,e,i=5,s=2.3,o=1)=>{let r=gt(o),a=[];for(let l=0;l<i;l++){let c=Y4(n,Bf[(l+o)%Bf.length]);c.position.set(t+(r()-.5)*.9,s+r()*.5,e+(r()-.5)*.4),a.push([c,c.position.y])}return l=>a.forEach(([c,h],d)=>J4(c,l,d+o,h,.05))};var cv=(()=>{let n=[];for(let t of[-1,1])for(let e of[0,1])for(let i=0;i<5;i++)n.push([t*(2.9+e*.75),-2+i*.8,t*-Math.PI/2]);return n})();var kf=(n,t,e,i=2)=>{n.add(_(i,.08,.5,T("#A87A52"),t,.5,e)),n.add(_(i,.5,.08,T("#A87A52"),t,.8,e-.24));for(let s of[-1,1])n.add(_(.08,.5,.45,T("#3A3A44"),t+s*(i/2-.15),.25,e))};var $4=-.28;var Qa=(n,t,e)=>{n.add(_(.12,3,.12,T("#4A4A54",{metalness:.5}),t,1.5,e)),n.add(_(1.3,.9,.06,T("#F4F0E4"),t,3.05,e+.1)),n.add(_(.5,.36,.07,T("#C9361F"),t,2.85,e+.11));let i=new x(new Qe(.23,.02,8,24),T("#E0602A"));i.rotation.x=Math.PI/2,i.position.set(t,2.68,e+.38),n.add(i)};var Y0=[[0,1.5,4.6],[0,1.5,-.5],[0,1.5,4.1],[0,1.5,-.5]];rt.tiendaIn=(n,t)=>{n.background=new et("#07060E");let e=t.col||"#C8602E",i=new x(new ot(3.4,4.4),T("#3A3448",{roughness:1}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);let s=T(e,{roughness:.9,side:Te,emissive:e,emissiveIntensity:t.glow??.12});s.depthWrite=!1;for(let l of[-1,1]){let c=_(.03,2.58,4.4,s,l*.82,1,0);c.rotation.z=l*.675,n.add(c)}let o=new Ko;o.moveTo(-1.65,0),o.lineTo(1.65,0),o.lineTo(0,2.05),o.lineTo(-1.65,0);let r=new x(new _a(o),s);r.position.z=-2.2,n.add(r);let a=_(.02,1.9,.01,T("#3A2A22"),0,.95,-2.18);n.add(a),n.add(new mt("#FFC890","#2A2440",t.dim?.25:.55))};var Xn=(n,t,e,i={})=>{let s=i.pose;return n({x:t,z:e,y:$4,...i,pose:(o,r)=>{ze(o),s&&s(o,r)}})};var Gf=(n,t,e=1)=>n.pose({armL:[14+Math.sin(t*40)*4*e,8],armR:[14+Math.cos(t*38)*4*e,8],legL:[Math.sin(t*45)*5*e,0],legR:[Math.cos(t*43)*5*e,0]});var Vf=(n,t)=>n.pose({armL:[40,60],armR:[40,60],bob:Math.abs(Math.sin(t*12))*.04,head:Math.sin(t*12)*5});var K4=(n,t,e)=>{let i=e.map(([o,,r,a=1.6,,l=60])=>_4(n,o,a,r,l)),s=e.map(([,o])=>typeof o=="number"?o:O(t,o));return(o,r)=>i.forEach((a,l)=>ts(a,o,s[l],e[l][4]??(l+1<s.length?s[l+1]-.1:1e9),r))};var nl=(n={})=>({amb:"aula",fov:32,...n});var Wf=n=>{let t=C4(n,.28,"#E8447A");return(e,i,s=1)=>{t.position.set(i[0],i[1],i[2]);let o=F4(e,140);t.scale.setScalar(s>.01?o:.001),t.visible=s>.01}};var Q4=[[-1.6,1.2],[0,1.2],[1.6,1.2],[-1.6,-.2],[1.6,-.2]],j4=(n,t)=>Q4.map(([e,i],s)=>Xn(o=>s%2?di(s+1,o):bs({outfit:["laranja","azul","hero"][s%3],glow:0,...o}),e,i,{eyes:t?t(s):[[0,n||"look"]]}));var Rs={amanecer:{exposure:1.02,bloom:.38,vig:.5},dia:{exposure:1,bloom:.32,vig:.45},tarde:{exposure:1,bloom:.45,vig:.55},tormenta:{exposure:.95,bloom:.35,vig:.65},noche:{exposure:1.05,bloom:.55,vig:.62}},ty={W:[[0,1.8,8.5],[0,1.25,0],[0,1.7,7.6],[0,1.2,0]],M:[[0,1.4,5],[0,1.1,0],[0,1.4,4.5],[0,1.1,0]],C:[[0,1.45,3.3],[0,1.25,0],[0,1.45,2.9],[0,1.28,0]]};var ey=n=>n.ambo&&n.ambo.mode||(n.amb==="barco"&&n.ambo&&n.ambo.storm?"tormenta":n.ambo&&n.ambo.night?"noche":"dia"),Xf=(n,t,e,i,s=2.2)=>{let o={y:_s,w:y4,p:ja,r:(l,c,h,d)=>_s(l,c,h,d,zf),b:(l,c,h,d)=>_s(l,c,h,d,R4)},r=e.map(([l,,c="y",h=i,d=s])=>o[c](n,l,d,h)),a=e.map(([,l])=>typeof l=="number"?l:O(t,l));return(l,c)=>r.forEach((h,d)=>{let f=e[d][5],p=typeof f=="number"&&f!==1?f:f||d+1>=a.length?99:a[d+1]-.15;ts(h,l,a[d],p,c)})},ny=n=>n.traverse(t=>{t.isMesh&&t.renderOrder>=4&&t.material&&t.material.isMeshBasicMaterial&&t.material.map&&!t.userData.noDim&&t.material.color.set("#CFC9BE")}),iy=(n,t,e)=>({amb:n.amb||"playa",ambo:n.ambo||{},fov:n.fov||32,atores:n.A||[],look:{...Rs[ey(n)],...n.look||{}},lookFn:n.lookFn,extra:(i,s,o)=>{let r=n.L?Xf(i,t,n.L,n.lp||[0,2.25,0],n.lw||1.6):null,a=n.H?K4(i,t,n.H):null,l=n.P?W4(i,t,n.P):null,c=n.x?n.x(i,o,s):null;return ny(i),{update:(h,d,f)=>{n.shake&&b4(f,n.shake(h),h),r&&r(h,f),a&&a(h,f),l&&l(h,f),c&&c(h,f,d)}}},c:n.cam||n.c||ty.M,k:n.k??1,range:n.range,blur:n.blur}),pt=(n,t)=>p4(n,(e,i)=>iy(t(e,i),i,e));var es=(n,t={})=>bs({outfit:["laranja","azul","verde","hero","terno","rosa"][n%6],hair:["afro",null,"bob",null,"afro",null][n%6],hairc:"#1A1410",glow:0,tint:"#E8D2B8",s:.9,...t});var sy=n=>n.pose({armL:[38,55],armR:[38,55],head:7});var qf=(n,t,e,i={})=>{let s=i.pose;return n({x:t,z:e,y:-.55,...i,pose:(o,r)=>{ze(o),s&&s(o,r)}})};var oy=(n,t,e,i=3.2,s=1.7)=>{let o=_s(n,["CAP\xCDTULO "+t],1.3,[0,s+.45,i],{bg:"#2A2A34",fg:"#F2C14E"}),r=ja(n,[e],Math.max(2.2,e.length*.11),[0,s,i],{size:76});return(a,l)=>{ts(o,a,.05,1e9,l),ts(r,a,.35,1e9,l)}},Ro=(n,t,e,i,s={},o,r)=>pt(n,()=>({amb:i,ambo:s,cam:o||[[-1.4,2,9.5],[0,1.6,3.4],[1.4,1.9,8.8],[0,1.6,3.4]],blur:10,look:{vig:.72},x:(a,l,c)=>{let h=oy(a,t,e,3.4),d=r?r(a):null;return(f,p,g)=>{h(f,p),d&&d(f,p)}}}));var Cs=(n,t,e=.5)=>{let i=Wt("#FFF2B0",e,0);i.position.set(...t),i.material.fog=!1,n.add(i);let s=new Vt("#FFE8A0",0,6,1.6);return s.position.set(...t),n.add(s),o=>{i.material.opacity=o,s.intensity=o*3}};var _t=-1.7,it=-.3;var rn=(n=0,t=4,e=1.45)=>[[_t+.35+n,e+.15,it+t],[_t+n,e,it],[_t+.2+n,e+.12,it+t-.35],[_t+n,e,it]];var X0=n=>n.pose({armL:[12,8],armR:[80,70]}),je=n=>{ze(n),n.pose({armL:[8,6],armR:[80,70]})},ry=(n,t)=>n.pose({armL:[70+Math.sin(t*16)*5,75],armR:[70+Math.cos(t*15)*5,75],head:6});var Yf=(n,t)=>n.pose({armL:[160+Math.sin(t*9)*10,40],armR:[160+Math.cos(t*9)*10,40],bob:Math.abs(Math.sin(t*9))*.02});var _e=(n,t,e={})=>{let i=new st;i.add(_(.1,.18,.015,T("#1A1A24",{metalness:.4}),0,0,0,!1));let s=new x(new ot(.085,.16),new Gt({color:e.col||"#CFE2FF",toneMapped:!1}));s.position.z=.009,i.add(s),n.add(i);let o=new Vt("#9FC0FF",1.6,2.4,1.6);return n.add(o),(r,a=0,l=1)=>{let c=q0(t);i.visible=l>.5,i.position.set(c.x+Math.sin(r*70)*a*.012,c.y+.07,c.z+.07),i.rotation.x=-.35,o.intensity=1.6*l,o.position.set(c.x,c.y+.2,c.z+.4)}},Zf=(n,t,e=-Math.PI/2)=>{let i=new st;i.add(_(.12,.22,.02,T("#1A1A24",{metalness:.4}),0,0,0,!1));let s=new x(new ot(.1,.2),new Gt({color:"#CFE2FF",toneMapped:!1}));s.position.z=.011,i.add(s),i.position.set(...t),i.rotation.x=e,n.add(i);let o=new Vt("#9FC0FF",0,2.6,1.6);return o.position.set(t[0],t[1]+.35,t[2]),n.add(o),{g:i,s,l:o,set:(r,a,l=0)=>{s.visible=a>.5,o.intensity=2.2*a,i.position.x=t[0]+Math.sin(r*80)*.015*l,i.rotation.z=Math.sin(r*70)*.08*l}}};var ay=()=>ht(256,256,n=>{n.clearRect(0,0,256,256),n.fillStyle="#FFE24A",n.beginPath(),n.moveTo(150,10),n.lineTo(60,140),n.lineTo(120,140),n.lineTo(90,246),n.lineTo(200,100),n.lineTo(140,100),n.closePath(),n.fill()}),ly=(n,t=.4)=>{let e=Ct(ay(),t,t);return e.renderOrder=6,n.add(e),e};rt.gim=(n,t={})=>{n.background=new et("#0C0A1E"),n.fog=new yt("#140E2C",.03);let e=Sn(30,30,"#A8743E");n.add(e);let i=new x(new Sa(1.75,1.83,48),new Gt({color:"#F4F0E4",transparent:!0,opacity:.55}));i.rotation.x=-Math.PI/2,i.position.set(0,.012,0),n.add(i);let s=_(.08,.005,30,new Gt({color:"#F4F0E4",transparent:!0,opacity:.45}),0,.012,0,!1);s.rotation.y=Math.PI/2,n.add(s);let o=T("#2E3A6A",{roughness:.9});n.add(_(30,8,.3,o,0,4,-6.2));for(let g of[-1,1])n.add(_(.3,8,30,o,g*9.5,4,0));n.add(_(30,1.1,.32,T("#C9361F"),0,.55,-6.05));for(let g of[-1,1])Qa(n,g*5.6,-6);ja(n,["FIESTA DE FIN DE CURSO"],5.4,[0,4.6,-6]),t.globos!==!1&&(Ka(n,-3.6,-5.4,6,2.9,1),Ka(n,3.6,-5.4,6,2.9,3),Ka(n,-7.5,-3.5,5,2.6,5),Ka(n,7.5,-3.5,5,2.6,2));let r=new st;r.add(_(1.8,.95,.7,T("#1A1A24",{metalness:.3}),0,.47,0)),r.add(_(1.8,.04,.7,T("#3A3A48"),0,.96,0));let a=ye(1.6,.18,"#5AC8FF",1.4);a.position.set(0,.7,.36),r.add(a);for(let g of[-1,1])r.add(_(.55,1.3,.5,T("#14141A"),g*1.3,.65,0));r.position.set(3.4,0,-2.6),n.add(r);let l=new At({color:"#E8ECF4",metalness:.95,roughness:.18,emissive:"#5A5A7A",emissiveIntensity:.35,flatShading:!0}),c=new x(new Ma(.42,2),l);c.position.set(0,4.6,-.6),n.add(c),n.add(_(.02,2.5,.02,T("#888"),0,6.1,-.6,!1)),n.userData.bola=c;let h=gt(5),d=[],f=["#FF5A9A","#5AC8FF","#F2C14E","#B48AE8","#FFFFFF"];for(let g=0;g<46;g++){let E=Wt(f[g%5],.16+h()*.14,.8),m=h();m<.55?E.position.set((h()-.5)*17,.8+h()*6,-6):E.position.set((m<.78?-1:1)*9.3,.8+h()*6,-5+h()*8),E.userData.p=h()*6,n.add(E),d.push(E)}if(n.userData.dots=d,t.gente!==!1){let g=[],E=gt(12);for(let m=0;m<3;m++)for(let u=0;u<18;u++){let A=-7.5+u*.88+m%2*.4+(E()-.5)*.2;Math.abs(A-3.4)<1.6&&m===0||g.push([A,-3.4-m*.8,0])}for(let m of[-1,1])for(let u=0;u<2;u++)for(let A=0;A<6;A++)g.push([m*(4.6+u*.9+A%2*.3),-2.2+A*1,0]);Ms(n,g,{h:1.55,tint:t.oscuro?"#2A2A40":"#C8C0E8",raised:t.raised??.25,jump:t.salta??.05})}if(t.oscuro){n.add(new mt("#2A3060","#0A0A14",.22)),l.emissiveIntensity=.05;return}n.add(new mt("#9A8AE8","#2A1A3A",.75));for(let[g,E]of[[-5,"#FF5A9A"],[5,"#5AC8FF"],[0,"#B48AE8"]]){let m=new Vt(E,10,14,1.4);m.position.set(g,4.5,-2.5),n.add(m)}let p=new yn("#FFE8D0",t.foco?18:40,22,.9,.6,1.2);if(p.position.set(0,9,5),p.target.position.set(0,0,-1),p.castShadow=!0,n.add(p,p.target),t.foco){let g=t.focoX??0,E=t.focoZ??.2,m=new yn("#FFF6E0",90,14,.22,.4,1.1);m.position.set(g,8,E+3),m.target.position.set(g,0,E),m.castShadow=!0,n.add(m,m.target);let u=new x(new sn(1.25,40),new Gt({color:"#FFF6E0",transparent:!0,opacity:.28,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(g,.015,E),n.add(u),n.userData.foco=[m,u]}};rt.bano=(n,t={})=>{n.background=new et("#C8D8DC"),n.fog=new yt("#C8D8DC",.04),n.add(In(14,14,"#DDE6EA","#C8D2D8",12));let e=ht(512,512,a=>{a.fillStyle="#CFE6E4",a.fillRect(0,0,512,512),a.strokeStyle="#A8C4C2",a.lineWidth=4;for(let l=0;l<=8;l++)a.beginPath(),a.moveTo(l*64,0),a.lineTo(l*64,512),a.moveTo(0,l*64),a.lineTo(512,l*64),a.stroke()});e.wrapS=e.wrapT=Ye,e.repeat.set(4,1.5);let i=new x(new ot(14,5),new At({map:e,roughness:.5}));i.position.set(0,2.5,-1.4),i.receiveShadow=!0,n.add(i),n.add(_(1.4,1.95,.06,T("#8A9098",{metalness:.6}),0,1.72,-1.36));let s=new x(new ot(1.28,1.82),new At({color:"#B8D2E0",metalness:.9,roughness:.08,emissive:"#5A7A8A",emissiveIntensity:.35}));s.position.set(0,1.72,-1.32),n.add(s),n.add(_(1.1,.16,.55,T("#F4F6F8",{roughness:.3}),0,.86,-1.1)),n.add(_(.3,.78,.3,T("#E8ECEE"),0,.39,-1.2));let o=_(.05,.2,.05,T("#B8BCC4",{metalness:.8}),0,1.02,-1.28);n.add(o);for(let a of[-1,1])for(let l=0;l<2;l++)n.add(_(.06,2.1,1.2,T("#6AA8C8"),a*(2+l*1.3),1.05,-.7));let r=ye(2.4,.14,"#F4FAFF",1.6);r.position.set(0,3.2,-1.3),n.add(r),n.add(new mt("#F4FAFF","#8A9AA0",1.1)),n.add(zt("#F4FAFF",1.6,[2,6,5],8,30))};rt.pasilloI=(n,t={})=>{n.background=new et("#2A2438"),n.fog=new yt("#3A3048",.05),n.add(In(8,60,"#B8B0A0","#A89F8E",30));let e=T("#D8CFB8",{roughness:.9});for(let c of[-1,1])n.add(_(.3,4,60,e,c*2.6,2,-20));n.add(_(6,.3,60,T("#C8C0AA"),0,4,-20));let i=["#4A86C7","#36AEA2","#E8667F","#F2C14E","#7F6BC4"];for(let c=0;c<26;c++)for(let h of[-1,1]){let d=2-c*.62,f=i[(c+(h>0?2:0))%5];n.add(_(.42,1.9,.58,T(f,{roughness:.5,metalness:.2}),h*2.22,.95,d));for(let p=0;p<3;p++)n.add(_(.01,.02,.3,T("#1A1A24"),h*2,1.55+p*.06,d,!1))}for(let c=0;c<7;c++){let h=ye(1,.6,"#FFF0D8",1.3);h.rotation.x=Math.PI/2,h.position.set(0,3.84,1-c*4),n.add(h)}let s=new st;s.add(_(2.4,2.8,.2,T("#6A3AB8"),0,1.4,0));let o=ye(2,2.4,"#FFB2E0",1.6);o.position.set(0,1.35,.12),s.add(o);let r=rr(["GIMNASIO"],1.6,{bg:"#F2C14E",fg:"#2A2A34"});r.position.set(0,3.2,.12),s.add(r),s.position.set(0,0,-16),n.add(s);let a=new Vt("#FF8AD0",6,10,1.4);a.position.set(0,2,-15),n.add(a),n.add(new mt("#FFF0D8","#6A5A48",.9));let l=new Vt("#FFF0D8",9,12,1.4);l.position.set(0,3.5,1),n.add(l)};rt.estudio=(n,t={})=>{n.background=new et("#E8E4DC"),n.fog=new yt("#E8E4DC",.035),n.add(Sn(20,20,"#C89A62")),n.add(_(20,5,.3,T("#F4F0E8"),0,2.5,-3.6));let e=new x(new ot(9,2.2),new At({color:"#C8DCE8",metalness:.85,roughness:.1,emissive:"#7A8A9A",emissiveIntensity:.3}));e.position.set(0,1.5,-3.44),n.add(e),n.add(_(9,.05,.05,T("#B8BCC4",{metalness:.8}),0,1.05,-3.2));let i=rr(["UNIVERSIDAD DE OXFORD \xB7 2015"],3.6,{bg:"#2F5A9A",fg:"#FFFFFF"});i.position.set(0,3.25,-3.4),n.add(i),n.add(new mt("#FFFFFF","#B8A890",1.05)),n.add(zt("#FFF4E0",2,[-5,8,6],10,40))};var cy=(n,t,e,i="14")=>{let s=new st,o=T("#4A5060",{metalness:.6,roughness:.4}),r=new At({color:"#BFE0F0",transparent:!0,opacity:.28,roughness:.05,metalness:.3});s.add(_(2.8,.08,1.2,o,0,2.35,-.1));for(let f of[-1,1])s.add(_(.08,2.35,.08,o,f*1.35,1.17,-.6));let a=new x(new ot(2.6,1.9),r);a.position.set(0,1.25,-.62),s.add(a);let l=new x(new ot(1,1.9),r);l.rotation.y=Math.PI/2,l.position.set(-1.35,1.25,-.15),s.add(l),s.add(_(1.8,.06,.4,T("#8E6242"),.2,.5,-.4));for(let f of[-1,1])s.add(_(.06,.5,.3,o,.2+f*.8,.25,-.4));let c=ye(.9,1.4,"#F2A8C8",.9);c.position.set(.9,1.3,-.6),s.add(c);let h=_(.06,2.8,.06,o,1.6,1.4,.3);s.add(h);let d=Ct(ve(["BUS "+i],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:420,h:150}),.55,.2);return d.position.set(1.6,2.6,.34),s.add(d),s.position.set(t,0,e),n.add(s),s},hy=(n,t,e)=>{let i=new st;i.add(_(1.7,2.1,1.2,T("#2E7D6A",{roughness:.6}),0,1.05,0)),i.add(_(1.9,.1,1.5,T("#C9361F"),0,2.2,.15));let s=ye(1.2,.7,"#FFE9B8",1.2);s.position.set(0,1.35,.61),i.add(s);let o=gt(3);for(let a=0;a<8;a++)i.add(_(.22,.3,.02,T(["#F2C14E","#E8667F","#4A86C7","#5FB04A"][a%4]),-.7+a%4*.46,.55+Math.floor(a/4)*.36,.62,!1));let r=Ct(ve(["QUIOSCO"],{bg:"#FBF7EC",fg:"#2E7D6A",size:90,w:520,h:150}),.9,.26);return r.position.set(0,2.42,.75),i.add(r),i.position.set(t,0,e),n.add(i),i};rt.parada=(n,t={})=>{rt.barrio(n,{dusk:!t.dia,...t}),cy(n,t.enfrente?.4:-1,-.85,t.enfrente?"27":"14"),t.enfrente||hy(n,3.6,-.9);let e=rr(["INSTITUTO"],2.4,{bg:"#2F5A9A",fg:"#FFFFFF"});e.position.set(-4.5,3.6,-2.2),n.add(e);for(let s of[-6,6]){let o=new st;o.add(_(.08,3.6,.08,T("#3A3E48",{metalness:.6}),0,1.8,0));let r=Wt("#FFE2A8",.7,.9);r.position.y=3.6,o.add(r),o.position.set(s,0,.9),n.add(o)}let i=new Vt("#FFD9A0",6,8,1.4);i.position.set(-1,2.6,.4),n.add(i)};rt.patio=(n,t={})=>{n.background=new et("#9FC8E8"),n.fog=new yt("#CFE0EE",.02),Qt(n,-100,400,200,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),n.add(In(40,40,"#C8BCA8","#B8AC98",20)),n.add(_(30,6,.4,T("#E8D2B0"),0,3,-5.5));for(let i=0;i<9;i++)for(let s=0;s<2;s++){let o=ye(1.2,.9,"#BFE0F0",.4);o.position.set(-8+i*2,2.2+s*2,-5.28),n.add(o)}let e=rr(["INSTITUTO"],2.6,{bg:"#2F5A9A",fg:"#FFFFFF"});e.position.set(0,5.3,-5.25),n.add(e),Qa(n,-5.5,-5.1),Qa(n,5.5,-5.1);for(let i of[-8,8])pe(n,i,-3.5,1.2,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(i));n.add(new mt("#E9EEFF","#6A5A4A",1.05)),n.add(zt("#FFF0D8",2.6,[-10,14,10],14,50))};var dy=(n,t,e,i=1)=>{let s=new st;s.add(_(.3*i,.3*i,.3*i,T("#C9361F"),0,.15*i,0)),s.add(_(.08*i,.3*i,.08*i,T("#6A4224"),0,.4*i,0)),[[.55,.6,.55],[.45,.55,.95],[.32,.45,1.3]].forEach(([l,c,h])=>{let d=new x(new Ke(l*i,c*i,14),T("#2E7D4A",{roughness:.8}));d.position.y=h*i,d.castShadow=!0,s.add(d)});let o=Ct(L0("\u2605","#F2C14E",160),.3*i,.24*i);o.position.y=1.62*i,s.add(o);let r=[],a=gt(3);for(let l=0;l<16;l++){let c=a()*6.28,h=.45+a()*1,d=(1.4-h)*.42,f=Wt(["#FF5A5A","#F2C14E","#5AC8FF","#FFFFFF"][l%4],.12*i,.9);f.position.set(Math.cos(c)*d*i,h*i,Math.sin(c)*d*i+.05),s.add(f),r.push(f)}return s.position.set(t,0,e),n.add(s),s.userData.L=r,s},k0=(n,t,e,i,s,o="#F2C14E",r=.18)=>{for(let l=0;l<=26;l++){let c=l/26,h=Wt(l%2?o:"#E8344A",.14,.85);h.position.set(t+(e-t)*c,i-Math.sin(c*Math.PI)*r,s),n.add(h)}},fy=()=>ht(256,256,n=>{n.clearRect(0,0,256,256),n.strokeStyle="#FFFFFF",n.lineWidth=14,n.lineCap="round";for(let t=0;t<6;t++)n.save(),n.translate(128,128),n.rotate(t*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-100),n.moveTo(0,-60),n.lineTo(-25,-85),n.moveTo(0,-60),n.lineTo(25,-85),n.stroke(),n.restore()});rt.aulaN=(n,t={})=>{rt.aula(n,t),k0(n,-2.2,2.2,3.25,-3.3),k0(n,-6,-2.4,3.5,-3.3,"#5FB04A"),k0(n,2.4,6,3.5,-3.3,"#5FB04A"),dy(n,-3,-2.6,1.1);let e=fy();for(let[s,o]of[[3.2,2.8],[3.9,2.2],[4.5,2.9],[-4.2,2.4],[-4.8,1.9]]){let r=Ct(e,.5,.5);r.position.set(s,o,-3.4),r.castShadow=!1,n.add(r)}let i=Ct(ve(["\xA1FELICES FIESTAS!"],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:900,h:150}),2.4,.4);i.position.set(0,3.7,-3.35),n.add(i),w4(n,[0,2.6,1],4,8)};rt.patioN=(n,t={})=>{if(rt.patio(n,t),t.otono){let e=gt(7);for(let i=0;i<60;i++){let s=_(.12,.01,.08,T(["#E8843E","#C9361F","#F2C14E"][i%3]),(e()-.5)*12,.012,(e()-.5)*6,!1);s.rotation.y=e()*3,n.add(s)}kf(n,.3,-.6,2)}if(t.nieve){let e=_(40,.03,40,T("#F4F6FA",{roughness:.9}),0,.015,0);e.receiveShadow=!0,n.add(e),n.background=new et("#B8C8DC"),n.fog=new yt("#D8E2EE",.05)}};var uy=(n,t,e,i)=>X4(n,t,e,i,{w:600,h:220,size:130});var hv=Math.PI/180;var py=(n,t,e)=>{[-1,1].forEach(s=>n.add(_(.08,2,.08,T("#E8E2D2"),t+s*1.1,1,e)));let i=Ct(ve(["META"],{bg:"#E8447A",fg:"#FFFFFF",size:90,w:700,h:150}),2.2,.47);i.position.set(t,2,e),n.add(i)};rt.pista=(n,t={})=>{n.background=new et("#8FC0E8"),n.fog=new yt(t.tarde?"#F2C8A0":"#D8E6EE",.014),Qt(n,-200,700,260,t.tarde?[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]]:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]]);let e=gt(t.seed||9),i=["#2E4F2C","#3B6636","#55813F","#A9B65A"],s=new x(new ot(300,300),T("#5E9A48",{roughness:1}));if(s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),t.parque){let o=new x(new ot(200,4.2),T("#C8AA7A",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,.4),o.receiveShadow=!0,n.add(o);for(let r=0;r<70;r++){let a=-60+r*1.9+e()*1.2;pe(n,a,-3.2-e()*7,1.2+e()*.7,i,r),r%2&&pe(n,a+.8,4.2+e()*5,1.1+e()*.6,i,r+90)}for(let r=0;r<12;r++)kf(n,-40+r*7,-2.4,1.6)}else{let o=ht(1024,256,l=>{l.fillStyle="#C8553A",l.fillRect(0,0,1024,256);let c=gt(2);for(let h=0;h<3e3;h++)l.fillStyle=`rgba(80,20,10,${c()*.18})`,l.fillRect(c()*1024,c()*256,2,2);l.fillStyle="#F4F0E8";for(let h=0;h<=5;h++)l.fillRect(0,8+h*48,1024,4)});o.wrapS=Ye,o.repeat.set(30,1);let r=new x(new ot(200,6),new At({map:o,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(0,.01,.3),r.receiveShadow=!0,n.add(r);for(let l=0;l<5;l++){let c=_(80,.45,.9,T(["#2F5A9A","#3A6AB0"][l%2],{roughness:.7}),0,.22+l*.45,-5.2-l*.9);c.receiveShadow=!0,n.add(c)}let a=[];for(let l=0;l<5;l++)for(let c=0;c<70;c++)e()<(t.lleno?.85:.5)&&a.push([-34+c+e()*.4,-5.2-l*.9,.45+l*.45]);Ms(n,a,{h:1.3,seed:3,raised:.45});for(let l=0;l<18;l++)pe(n,-60+l*7+e()*2,-12-e()*6,1.6+e()*.8,i,l);if(t.meta!==void 0){let l=ht(64,512,h=>{for(let d=0;d<32;d++)for(let f=0;f<4;f++)h.fillStyle=(d+f)%2?"#111":"#FFF",h.fillRect(f*16,d*16,16,16)}),c=new x(new ot(.5,6),new At({map:l,roughness:.8}));c.rotation.x=-Math.PI/2,c.position.set(t.meta,.015,.3),n.add(c),py(n,t.meta,-2.9)}}n.add(new mt("#EAF4FF","#5A6A4A",1)),n.add(zt(t.tarde?"#FFC890":"#FFF0D0",2.8,[-8,18,8],16,80))};rt.polid=(n,t={})=>{n.background=new et("#1A1E2C"),n.fog=new yt("#2A2E40",.03),n.add(Sn(30,30,"#C8904E"));let e=T("#D8D2C2",{roughness:.9});n.add(_(30,9,.3,e,0,4.5,-8.2));for(let r of[-1,1])n.add(_(.3,9,30,e,r*9.5,4.5,0));n.add(_(30,1.2,.32,T("#2F5A9A"),0,.6,-8.05));for(let r of[-1,1])Qa(n,r*6.6,-7.9);for(let r=0;r<4;r++){let a=_(18,.45,.8,T(["#C9361F","#B02A18"][r%2],{roughness:.7}),0,.22+r*.45,-4.6-r*.8);a.receiveShadow=!0,n.add(a)}let i=gt(t.seed||21),s=[];for(let r=0;r<4;r++)for(let a=0;a<22;a++)i()<(t.vacio?.15:.9)&&s.push([-8.4+a*.8+i()*.2,-4.6-r*.8,.45+r*.45]);Ms(n,s,{h:1.35,seed:5,raised:t.raised??.6}),ja(n,["OLIMPIADAS DEL INSTITUTO \u{1F3C6}"],4.6,[0,5,-8],{bg:"#2F5A9A"});for(let r=0;r<4;r++)for(let a of[-1,1]){let l=Wt("#FFF6E0",1.2,.8);l.position.set(a*(2+r*2.2),7.4,-3),n.add(l)}n.add(new mt("#FFF6E8","#6A5040",1.15));let o=new yn("#FFF2DC",60,26,.9,.6,1.1);o.position.set(1,10,5),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target)};var Co=(n,t,e,i)=>{let s=uy(n,t,e,i);return o=>s.userData.upd(o)};var my=(n,t)=>n.pose({armL:[125,150],armR:[125,150],lean:5+Math.sin(t*14)*3,bob:Math.abs(Math.sin(t*14))*.02});var gy=n=>n.pose({armL:[12,8],armR:[72,95],head:8});var Ey=(n={})=>E4({outfit:"amarelo",...n});var yy={amb:"barrio",ambo:{night:!0},look:{exposure:.98,bloom:.55,vig:.66}};var Z0={amb:"sala",ambo:{wall:"#22223E",night:!0},look:{exposure:.9,bloom:.55,vig:.75}};var ce={amb:"cuartoYo",ambo:{night:!0},look:{exposure:1,bloom:.35,vig:.66}},Fs={amb:"cuartoElla",ambo:{night:!0},look:{exposure:1,bloom:.35,vig:.66}},J0={amb:"sala",ambo:{wall:"#1C1C34",night:!0},look:{exposure:.95,bloom:.4,vig:.74}},Ps={amb:"lab",look:{exposure:1.05}},Is={amb:"gris",look:G4},Ay=()=>ht(256,256,n=>{n.clearRect(0,0,256,256),n.fillStyle="#FBF7EC",n.beginPath(),n.arc(128,128,110,0,7),n.fill(),n.fillStyle="#2E8A4A",n.beginPath(),n.moveTo(128,40),n.lineTo(200,160),n.lineTo(56,160),n.fill(),n.fillStyle="#C9361F",n.font="900 44px Inter",n.textAlign="center",n.fillText("CAMP",128,205),n.font="800 30px Inter",n.fillText("2013",128,236)}),vy=n=>{if(n.camp)return;let t=Ct(Ay(),.3,.3);t.position.set(0,-.36,.012),t.castShadow=!1,n.torso.add(t),n.camp=t},$0=(n={})=>{let t=n.pose;return m4({outfit:"laranja",...n,pose:(e,i)=>{vy(e),t?t(e,i):e.pose()}})},Xe=(n={})=>qf($0,_t,it,{y:.2,eyes:[[0,"look"]],...n}),fi=(n={})=>$0({x:0,z:.2,eyes:[[0,"look"]],...n}),K0=(n={})=>M4($0,{x:-1,z:-1,y:.82,...n}),Re=1.7,il=(n={})=>Ey({hair:"bun",hairc:"#4A2A1A",...n}),Ds=(n={})=>qf(il,Re,it,{y:.2,eyes:[[0,"look"]],...n}),Ls=(n=0,t=4,e=1.45)=>[[Re-.35+n,e+.15,it+t],[Re+n,e,it],[Re-.2+n,e+.12,it+t-.35],[Re+n,e,it]];var Ty=()=>ht(360,480,n=>{n.fillStyle="#F4E3B0",n.fillRect(0,0,360,480),n.fillStyle="#2E8A4A",n.font="900 64px Fraunces",n.textAlign="center",n.fillText("RAWR!",180,80),n.drawImage(g4().image,20,100,320,320),n.fillStyle="#C9361F",n.font="700 40px Caveat",n.fillText("T-REX CLUB",180,455)}),My=(n,t=[-1,2.45,-2.9],e=.8)=>{let i=new st;i.add(_(e+.06,e*1.33+.06,.03,T("#3A2A1A"),0,0,0,!1));let s=new x(new ot(e,e*1.33),T("#fff",{roughness:.8}));return s.material.map=Ty(),s.position.z=.02,i.add(s),i.position.set(...t),n.add(i),i},Sy=(n,t=[-3.1,0,-1.9])=>{let e=new st;e.add(_(.6,.6,.5,T("#6B4A33"),0,.3,0));let i=new x(new $t(.04,.07,.4,12),T("#C8B89A",{metalness:.3}));i.position.y=.8,e.add(i);let s=new x(new $t(.16,.26,.3,20,1,!0),T("#F2E2B8",{side:Te,roughness:.9}));s.position.y=1.1,e.add(s);let o=Wt("#FFD890",.9,0);o.position.y=1.05,e.add(o);let r=new Vt("#FFC870",0,6,1.5);return r.position.set(.3,1.1,.4),e.add(r),e.position.set(...t),n.add(e),a=>{o.material.opacity=.9*a,r.intensity=7*a,s.material.emissive=new et("#FFB050"),s.material.emissiveIntensity=.8*a}},he=(n,t={})=>{let e=My(n,t.dp);t.flip&&(e.rotation.z=Math.PI);let i=Sy(n);return i(t.lamp??1),{d:e,l:i}},G0={},_y=(n,t)=>{let s=(a,l,c,h,d,f)=>{if(n.fillStyle=h?"#F2C14E":"#E8823A",n.beginPath(),n.roundRect(a-c*1.55,l+c*.9,c*3.1,c*2.2,c*.6),n.fill(),h||(n.fillStyle="#FBF7EC",n.beginPath(),n.arc(a,l+c*1.6,c*.32,0,7),n.fill()),h&&(n.fillStyle="#4A2A1A",n.beginPath(),n.arc(a,l-c*1.05,c*.45,0,7),n.fill()),n.fillStyle="#111",n.beginPath(),n.arc(a,l,c,0,7),n.fill(),h&&(n.fillStyle="#4A2A1A",n.beginPath(),n.arc(a,l,c*1.02,Math.PI*1.05,Math.PI*1.95),n.lineTo(a+c*.6,l-c*.55),n.quadraticCurveTo(a,l-c*.35,a-c*.6,l-c*.55),n.fill()),f){let m=n.createRadialGradient(a,l+c,10,a,l+c,c*2);m.addColorStop(0,"rgba(255,200,110,.55)"),m.addColorStop(1,"rgba(255,200,110,0)"),n.fillStyle=m,n.fillRect(a-c*2,l-c,c*4,c*3)}let p=c*.36,g=l+c*.05,E=c*.17;n.fillStyle="#fff",n.strokeStyle="#fff",n.lineWidth=c*.09,n.lineCap="round";for(let m of[-1,1]){let u=a+m*p;n.beginPath(),d==="shut"?(n.moveTo(u-E,g),n.quadraticCurveTo(u,g+E*.8,u+E,g),n.stroke()):d==="happy"?(n.moveTo(u-E,g+E*.3),n.quadraticCurveTo(u,g-E*1.1,u+E,g+E*.3),n.stroke()):d==="heart"?(n.fillStyle="#E8447A",n.font=`${c*.5}px Inter`,n.textAlign="center",n.fillText("\u2665",u,g+E),n.fillStyle="#fff"):d==="side"?(n.ellipse(u,g,E*.8,E*1.25,0,0,7),n.fill(),n.fillStyle="#111",n.beginPath(),n.arc(u+E*.45,g,E*.45,0,7),n.fill(),n.fillStyle="#fff"):(n.ellipse(u,g,E*.8,E*1.25,0,0,7),n.fill())}},o=()=>{let a=n.createLinearGradient(0,0,0,1e3);a.addColorStop(0,"#4A3478"),a.addColorStop(1,"#1E1636"),n.fillStyle=a,n.fillRect(0,0,540,1e3);let l=gt(4);for(let c=0;c<18;c++){let h=30+c*27,d=150+Math.sin(c*.7)*30;n.fillStyle=["#FFD860","#FF8AB0","#8AD8FF"][c%3],n.beginPath(),n.arc(h,d,7+l()*3,0,7),n.fill()}n.fillStyle="#E8667F",n.fillRect(0,860,540,140)},r=()=>{let a=n.createLinearGradient(0,0,0,1e3);a.addColorStop(0,"#2A1A10"),a.addColorStop(1,"#5A3A1A"),n.fillStyle=a,n.fillRect(0,0,540,1e3)};if(t.k==="off"){n.fillStyle="#050508",n.fillRect(0,0,540,1e3);return}if(t.k==="entrante"){let a=n.createLinearGradient(0,0,0,1e3);a.addColorStop(0,"#2A1E48"),a.addColorStop(1,"#10131F"),n.fillStyle=a,n.fillRect(0,0,540,1e3),n.fillStyle="#F2C14E",n.beginPath(),n.arc(270,330,140,0,7),n.fill(),n.save(),n.beginPath(),n.arc(270,330,128,0,7),n.clip(),o(),s(270,330,62,!0,"happy"),n.restore(),n.fillStyle="#fff",n.textAlign="center",n.font="800 58px Inter",n.fillText("ELLA \u{1F49B}",270,560),n.font="600 36px Inter",n.fillStyle="#C8CCD8",n.fillText("\u{1F4F9} Videollamada entrante\u2026",270,620);for(let[l,c,h]of[[140,"#E8443A","\u2715"],[400,"#2EBA5A","\u{1F4F9}"]])n.fillStyle=c,n.beginPath(),n.arc(l,840,64,0,7),n.fill(),n.fillStyle="#fff",n.font="700 54px Inter",n.fillText(h,l,860);return}if(t.k==="barbilla"){r(),n.fillStyle="#111",n.beginPath(),n.ellipse(270,330,330,420,0,0,7),n.fill(),n.fillStyle="#E8823A",n.fillRect(0,760,540,240),n.fillStyle="#111",n.beginPath(),n.roundRect(170,640,200,200,30),n.fill();let a=n.createRadialGradient(270,980,20,270,900,520);a.addColorStop(0,"rgba(255,200,90,.65)"),a.addColorStop(1,"rgba(255,200,90,0)"),n.fillStyle=a,n.fillRect(0,0,540,1e3),n.fillStyle="#2A2A2A";for(let l of[-1,1])n.beginPath(),n.ellipse(270+l*34,560,16,10,0,0,7),n.fill()}else if(t.k==="yo")r(),s(270,470,150,!1,t.eyes||"look",!0);else{o();let a=t.big?210:150;s(270,t.big?520:480,a,!0,t.eyes||"look"),t.zzz&&(n.fillStyle="#B8C8FF",n.font="900 70px Inter",n.textAlign="center",n.fillText("z",420,300),n.font="900 50px Inter",n.fillText("z",460,250))}if(n.fillStyle="rgba(0,0,0,.35)",n.fillRect(0,0,540,90),n.fillStyle="#fff",n.textAlign="left",n.font="800 36px Inter",n.fillText(t.k==="yo"||t.k==="barbilla"?"T\xDA":"ELLA \u{1F49B}",30,58),n.textAlign="right",n.font="600 32px IBM Plex Mono",n.fillText(t.t||"00:03",510,58),t.self){let a=t.selfBig?220:130,l=a*1.4,c=540-a-24,h=110;n.save(),n.beginPath(),n.roundRect(c,h,a,l,18),n.clip(),n.fillStyle="#4A3018",n.fillRect(c,h,a,l),s(c+a/2,h+l*.45,a*.26,!1,"wide",!0),n.restore(),n.strokeStyle=t.selfHi?"#F2C14E":"#fff",n.lineWidth=t.selfHi?8:4,n.beginPath(),n.roundRect(c,h,a,l,18),n.stroke()}for(let[a,l,c]of[[150,"#3A3A48","\u{1F3A4}"],[270,t.hideBtn?"#F2C14E":"#3A3A48","\u{1F464}"],[390,"#E8443A","\u2715"]])n.fillStyle=l,n.beginPath(),n.arc(a,920,46,0,7),n.fill(),n.fillStyle="#fff",n.textAlign="center",n.font="600 40px Inter",n.fillText(c,a,935)},Of=n=>{let t=JSON.stringify(n);if(G0[t])return G0[t];let e=ht(540,1e3,i=>_y(i,n));return G0[t]=e,e},by=(n,t,e,i)=>{let s=new st;s.add(_(e*1.08,e*1.95,.06,T("#1A1A24",{metalness:.4}),0,0,0,!1));let o=new x(new ot(e,e*1.852),new Gt({map:Of(i(0)),toneMapped:!1}));o.userData.noDim=!0,o.position.z=.032,s.add(o),s.position.set(...t),n.add(s);let r=new Vt("#C8B8FF",1.4,3,1.6);r.position.set(t[0],t[1],t[2]+.8),n.add(r);let a="";return s.userData.upd=l=>{let c=i(l),h=JSON.stringify(c);h!==a&&(a=h,o.material.map=Of(c))},s},wy=[[0,1.55,3.7],[0,1.5,-.3],[0,1.55,3.3],[0,1.5,-.3]],qn=(n,t={})=>({...J0,A:[],cam:wy,range:4,...t,x:(e,i,s)=>{let o=by(e,[0,1.5,-.3],.95,n),r=t.x2?t.x2(e,i,s):null;return(a,l)=>{o.userData.upd(a),r&&r(a,l)}}}),Ry=(n,t,e,i)=>Co(n,t,e,i),Cy=(n,t)=>String(n).padStart(2,"0")+":"+String(t).padStart(2,"0"),Nf=(n,t)=>ht(900,160,e=>{e.clearRect(0,0,900,160),e.fillStyle="#FBF7EC",e.beginPath(),e.roundRect(10,20,880,120,60),e.fill(),e.fillStyle="#2A2A34",e.font="700 58px Inter",e.textAlign="left",e.fillText(n+(t?"|":""),60,100)}),Fy=(n,t,e,i)=>{let s={},o=Ct(Nf("",!0),e,e*160/900);o.position.set(...t),o.renderOrder=6,n.add(o);let r=null;return(a,l)=>{let c=i(a);c!==r&&(r=c,s[c]=s[c]||Nf(c,!0),o.material.map=s[c]),_o(o,l)}},Q0=(n,t,e)=>L4(n,[0,1.5,-.3],.95,t,{hora:e,name:"ELLA \u{1F49B}"}),Py=n=>ht(512,320,t=>{t.fillStyle="#FBF7EC",t.fillRect(0,0,512,320),t.strokeStyle="#E8667F",t.lineWidth=12,t.strokeRect(12,12,488,296),t.fillStyle="#2A2A34",t.textAlign="center",t.font="800 44px Inter",W0(t,n,430).forEach((e,i,s)=>t.fillText(e,256,175-(s.length-1)*28+i*56))}),V0=(n,t,e,i)=>{let s=Ct(Py(t),e,e*320/512);return s.position.set(...i),s.renderOrder=5,n.add(s),s},j0=(n,t)=>n.pose({armL:[12,8],armR:[130+Math.sin(t*2)*6,150],head:-10}),Iy=(n,t)=>n.pose({armL:[12,8],armR:[165,120+Math.sin(t*9)*25],head:6});pt(dt(0),(n,t)=>{let e=O(t,"crush"),i=O(t,"videollamada"),s=O(t,"madrugada");return{...ce,A:[Xe({eyes:[[0,"look"],[i,"wide"]],pose:(o,r)=>{ze(o),r>i?Gf(o,r,.5):o.pose({armL:[8,6],armR:[80,70]})}})],cam:[[_t+1.4,1.9,it+4.6],[_t+.2,1.3,it],[_t+.6,1.6,it+3.2],[_t+.1,1.35,it]],range:2.8,L:[[["\u{1F49B} TU CRUSH"],e-.1,"y",[_t,2.3,it],1.2,i-.15],[["\u{1F4F9} VIDEOLLAMADA"],i-.1,"p",[_t,2.3,it],1.5,s-.15],[["\u{1F319} DE MADRUGADA"],s-.1,"w",[_t,2.3,it],1.5,1]],x:(o,r)=>{he(o,{lamp:0});let a=_e(o,r[0]);return l=>a(l,l>i?1:0)}}});pt(dt(1),(n,t)=>{let e=O(t,"audio"),i=O(t,"videollamada"),s=O(t,"camara");return{...Is,A:[],cam:[[0,1.6,4.6],[0,1.6,-.5],[0,1.6,4.1],[0,1.6,-.5]],range:4,L:[[["\u{1F4AC} MENSAJE \u274C"],.1,"w",[-1.2,2.3,-.4],1.4,1],[["\u{1F3A4} AUDIO \u274C"],e-.1,"w",[1.2,2.3,-.4],1.3,1],[["\u{1F4F9} VIDEOLLAMADA \u2705"],i-.1,"p",[0,1.55,-.4],2.1,1],[["\u{1F4F7} CON C\xC1MARA"],s-.1,"r",[0,.85,-.4],1.6,1]]}});pt(dt(5),(n,t)=>({...ce,A:[fi({eyes:[[0,"wide"]],pose:sy})],cam:[[0,1.3,4.2],[0,1.1,.2],[0,1.3,3.6],[0,1.15,.2]],range:2.4,L:[[["\u{1F633} Y T\xDA, EN PIJAMA"],.15,"y",[0,2.3,.2],1.7,1]],x:e=>(he(e,{lamp:0}),()=>{})}));pt(dt(6),(n,t)=>({...ce,A:[],cam:[[.4,1.9,3.2],[-.6,2,-2.9],[.1,1.9,2.8],[-.6,2,-2.9]],range:3,x:e=>{he(e,{lamp:0});let i=Ry(e,[0,1.9,0],1.5,()=>"\u{1F319} 02:13");return s=>i(s)}}));pt(dt(7),(n,t)=>{let e=O(t,"apagada"),i=O(t,"alfombras"),s=O(t,"sabes"),o=O(t,"hora");return{...ce,A:[K0({eyes:[[0,"flat"]]})],cam:[[-.7,1.55,1],[-2,.95,-1],[-.9,1.5,.7],[-2,.95,-1]],range:2,lookFn:()=>({exposure:.85}),L:[[["\u{1F4A1} LUZ APAGADA"],e-.1,"w",[-1.5,1.6,-.8],1.1,i-.15],[["\u{1F9FD} V\xCDDEOS DE ALFOMBRAS"],i-.1,"y",[-1.5,1.6,-.8],1.7,s-.15],[["\u{1F937} \xBFPOR QU\xC9?"],s-.1,"w",[-1.5,1.6,-.8],1,o-.15],[["\u23F0 1 HORA AS\xCD"],o-.15,"r",[-1.5,1.6,-.8],1.1,1]],x:r=>{he(r,{lamp:0});let a=Zf(r,[-1.6,1.2,-.7],-.4);return a.l&&(a.l.intensity=2),()=>{}}}});pt(dt(10),(n,t)=>{let e=O(t,"vibrar");return{...ce,A:[Xe({eyes:[[0,"flat"],[e,"wide"]],pose:je})],cam:rn(0-.45,2.6,1.4),range:1.8,shake:i=>i>e?.006:0,L:[[["\u{1F4F3} BZZZ BZZZ"],e-.1,"r",[_t+.5,2,it],1.1,1]],x:(i,s)=>{he(i,{lamp:0});let o=_e(i,s[0]);return r=>o(r,r>e?1:0)}}});pt(dt(11),(n,t)=>{let e=O(t,"crush");return qn(()=>({k:"entrante"}),{L:[[["\u{1F49B} TU CRUSH"],e-.1,"y",[0,2.65,-.2],1.2,1]]})});pt(dt(13),(n,t)=>{let e=O(t,"historia"),i=O(t,"rie");return{...nl(),A:[Xn(il,.3,1.3,{eyes:[[0,"look"],[i,"happy"]],pose:(s,o)=>o>i?my(s,o):s.pose()}),...j4("look").filter((s,o)=>o!==2)],cam:[[.7,1.5,4.4],[.3,1.1,1.3],[.4,1.4,3.9],[.3,1.15,1.3]],look:Rs.dia,range:2.4,L:[[["\u{1F7E1} SUDADERA AMARILLA"],.1,"y",[.3,2,1.3],1.7,e-.15],[["\u{1F4DC} CLASE DE HISTORIA"],e-.1,"w",[.3,2,1.3],1.7,i-.15],[["\u{1F92D} SE R\xCDE AS\xCD"],i-.1,"p",[.3,2,1.3],1.2,1]],x:s=>(el(s,["HISTORIA","TEMA 7"]),()=>{})}});pt(dt(15),(n,t)=>{let e=O(t,"videollamada");return qn(()=>({k:"entrante"}),{cam:[[0,1.2,2.6],[0,1.15,-.3],[0,1.2,2.2],[0,1.15,-.3]],L:[[["\u{1F4F9} VIDEOLLAMADA ENTRANTE"],e-.1,"p",[0,2.35,-.2],2.2,1]],x2:i=>{let s=Wt("#2EBA5A",.5,.8);return s.position.set(.2,1.11,-.2),i.add(s),o=>{s.material.opacity=.5+.4*Math.abs(Math.sin(o*5))}}})});Ro(dt(16),"UNO","LA LLAMADA \u{1F4F1}","cuartoYo",{night:!0});pt(dt(18),(n,t)=>{let e=O(t,"decision");return{...ce,A:[Xe({eyes:[[0,"wide"]],pose:(i,s)=>{ze(i),s>e?Yf(i,s):je(i)}})],cam:rn(.2-.45,3.4),range:2.4,L:[[["\u{1F92F} LA DECISI\xD3N M\xC1S IMPORTANTE"],e-.1,"r",[_t-.95,2.05,it+.2],2.3,1]],x:(i,s)=>{he(i,{lamp:0});let o=_e(i,s[0]),r=Co(i,[_t-1,1.5,it+.2],.8,a=>"\u23F3 "+Math.max(0,30-Math.floor(a*1.4))+" s");return a=>{o(a,1),r(a)}}}});pt(dt(20),(n,t)=>{let e=O(t,"campamento"),i=O(t,"doce");return{...ce,A:[fi({eyes:[[0,"look"],[e,"down"]],pose:(s,o)=>o<e?s.pose({head:Math.sin(o*2.5)*14}):s.pose({armL:[12,8],armR:[40,70],head:12})})],cam:[[.3,1.35,3.4],[0,1.2,.2],[.15,1.3,2.9],[0,1.15,.2]],range:1.8,L:[[["\u{1F3D5}\uFE0F CAMPAMENTO 2013"],e-.1,"y",[.55,1.55,.5],1.4,i-.15],[["\u{1F455} TALLA: 12 A\xD1OS"],i-.1,"w",[.55,1.55,.5],1.3,1]],x:s=>(he(s,{lamp:0}),()=>{})}});pt(dt(22),(n,t)=>{let e=O(t,"camion");return{...ce,A:[fi({eyes:[[0,"flat"]],pose:i=>i.pose({head:-14})})],cam:[[.2,1.75,2.2],[0,1.65,.2],[.1,1.72,1.8],[0,1.65,.2]],range:1.4,L:[[["\u{1F635} PELO APLASTADO"],.1,"w",[0,2.25,.3],1.2,e-.15],[["\u{1F69B} \xBFUN CAMI\xD3N?"],e-.1,"r",[0,2.25,.3],1.1,1]],x:i=>(he(i,{lamp:0}),()=>{})}});pt(dt(23),(n,t)=>{let e=O(t,"poster"),i=O(t,"seis");return{...ce,A:[Xe({eyes:[[0,"wide"]],pose:je})],cam:[[_t+.3,1.6,it+3.2],[_t+.2,1.5,it],[.2,2.3,.4],[-1,2.45,-2.9]],range:2,L:[[["\u{1F996} EL P\xD3STER"],e-.1,"y",[-.1,3.25,-2.6],1,i-.15],[["\u{1F4C5} DESDE HACE 6 A\xD1OS"],i-.1,"w",[-.1,3.25,-2.6],1.5,1]],x:s=>(he(s,{lamp:0}),()=>{})}});pt(dt(24),(n,t)=>{let e=O(t,"lampara");return{...ce,A:[Xe({eyes:[[0,"wide"]],pose:(i,s)=>{ze(i),s>e-.4?i.pose({armL:[100,60],armR:[12,8]}):Yf(i,s)}})],cam:[[_t-.2,1.6,it+3.4],[_t-.7,1.2,it-.8],[_t-.5,1.5,it+3],[_t-.8,1.2,it-.8]],range:2.2,lookFn:i=>({exposure:.85+.2*Rn(e,e+.3,i)}),L:[[["\u23F3 \xA1NO HAY TIEMPO!"],.1,"r",[_t,2.3,it],1.4,e-.2],[["\u{1F4A1} CLIC"],e,"y",[-3.1,1.75,-1.6],.7,1]],x:i=>{let{l:s}=he(i,{lamp:0});return o=>s(Rn(e,e+.15,o))}}});pt(dt(26),(n,t)=>{let e=O(t,"peor");return{...ce,A:[Xe({eyes:[[0,"flat"],[e,"wide"]],pose:(i,s)=>{ze(i),Iy(i,s)}})],cam:rn(0-.45,2.6,1.5),range:1.6,L:[[["\u270B ARREGLO R\xC1PIDO"],.1,"w",[_t-.95,2.05,it+.2],1.4,e-.15],[["\u{1F62C} PEOR"],e-.1,"r",[_t-.95,2.05,it+.2],.8,1]],x:i=>(he(i),()=>{})}});pt(dt(27),(n,t)=>{let e=O(t,"vuelta"),i=O(t,"contestas");return{...ce,A:[],cam:[[-.6,2.3,-.4],[-1,2.45,-2.9],[-.8,2.4,-1],[-1,2.45,-2.9]],range:1.6,L:[[["\u{1F643} \xA1ESCONDIDO!"],e+.6,"y",[-1,3.2,-2.7],1,i-.15],[["\u{1F4F9} \xA1CONTESTAS!"],i-.1,"p",[-1,3.2,-2.7],1.2,1]],x:s=>{let{d:o}=he(s);return r=>{o.rotation.z=Math.PI*Rn(e,e+.5,r)}}}});pt(dt(29),(n,t)=>{let e=O(t,"barbilla"),i=O(t,"abajo"),s=O(t,"primer"),o=O(t,"luz"),r=O(t,"miedo");return qn(a=>({k:"barbilla",t:"00:0"+Math.min(9,Math.floor(a/2+1))}),{L:[[["\u{1F636} TU BARBILLA"],e-.1,"y",[-1.05,2.2,-.2],1.1,i-.15],[["\u2B07\uFE0F DESDE ABAJO"],i-.1,"w",[-1.05,2.2,-.2],1.1,s-.15],[["\u{1F50D} PRIMER PLANO"],s-.1,"w",[-1.05,2.2,-.2],1.1,o-.15],[["\u{1F4A1} LUZ EN LA NARIZ"],o-.1,"y",[-1.05,2.2,-.2],1.2,r-.15],[["\u{1F3AC} PEL\xCDCULA DE MIEDO"],r-.1,"r",[-1.05,2.2,-.2],1.3,1]]})});pt(dt(33),(n,t)=>{let e=O(t,"despertado");return qn(i=>({k:"ella",eyes:i<e-.6?"happy":"look",self:!0,t:"00:12"}),{H:[[["\xBFTE HE DESPERTADO? \u{1F604}"],e-.5,[-1.1,2.15,-.2],1.4,99,54]]})});pt(dt(35),(n,t)=>{let e=O(t,"va"),i=O(t,"pensando"),s=O(t,"alfombras");return{...ce,A:[Xe({eyes:[[0,"wide"],[i,"smug"]],talk:[[.1,s-.3]],pose:(o,r)=>{ze(o),ws(o,r)}})],cam:rn(0-.45,3),range:1.8,H:[[["NO, NO. QU\xC9 VA."],.1,[_t-1,2.05,it+.2],1.1,i-.2,54],[["ESTABA\u2026 PENSANDO \u{1F914}"],i-.2,[_t-1,2.05,it+.2],1.3,s-.2,54]],P:[[["\u{1F9FD} (EN ALFOMBRAS)"],s-.1,[_t-1,2.1,it+.2],1.2]],x:(o,r)=>{he(o);let a=_e(o,r[0]);return l=>a(l)}}});pt(dt(39),(n,t)=>{let e=O(t,"mono"),i=O(t,"sudadera"),s=O(t,"preciosa");return{...Fs,A:[Ds({eyes:[[0,"look"],[s,"happy"]],pose:je})],cam:Ls(0-.45,3.4),range:2.2,L:[[["\u{1F6CF}\uFE0F ELLA, EN SU CAMA"],.1,"w",[Re-.95,2.05,it+.2],1.5,e-.15],[["\u{1F369} MO\xD1O DESASTROSO"],e-.1,"y",[Re-.95,2.05,it+.2],1.5,i-.15],[["\u{1F7E1} LA SUDADERA AMARILLA"],i-.1,"y",[Re-.95,2.05,it+.2],1.8,s-.15],[["\u2728 PRECIOSA"],s-.1,"p",[Re-.95,2.05,it+.2],1.1,1]],x:(o,r)=>{let a=_e(o,r[0]),l=Cs(o,[Re+1,2.6,-2.8],.7);return c=>{a(c),l(.8)}}}});pt(dt(42),(n,t)=>qn(()=>({k:"yo",eyes:"wide",t:"00:31"}),{L:[[["\u{1F576}\uFE0F TESTIGO PROTEGIDO"],.3,"r",[-1.05,2.2,-.2],1.3,1]]}));Ro(dt(43),"DOS","EL ESPEJO \u{1FA9E}","cuartoElla",{night:!0});pt(dt(45),(n,t)=>{let e=O(t,"dormir"),i=O(t,"examen"),s=O(t,"llama");return{...Fs,A:[Ds({eyes:[[0,"look"],[s,"wide"]],talk:[[.1,n]],pose:(o,r)=>{ze(o),ws(o,r)}})],cam:Ls(0-.45,3.2),range:2,P:[[["\u{1F635}\u200D\u{1F4AB} NO PUEDO DORMIR"],e-.2,[Re-1.05,2.1,it+.2],1.3],[["\u{1F4DA} EXAMEN MA\xD1ANA"],i-.1,[Re-1.05,2.1,it+.2],1.3],[["\xBFC\xD3MO ME LLAMABA? \u{1F92F}"],s-.4,[Re-1.05,2.1,it+.2],1.5]],x:(o,r)=>{let a=_e(o,r[0]),l=Cs(o,[Re+1,2.6,-2.8],.7);return c=>{a(c),l(.8)}}}});pt(dt(48),(n,t)=>{let e=O(t,"problema");return{...ce,A:[Xe({eyes:[[0,"look"],[e,"wide"]],pose:(i,s)=>{ze(i),s<e?v4(i,s):je(i)}})],cam:rn(0-.45,3),range:1.8,L:[[["\u{1F442} ESCUCHANDO\u2026"],.1,"w",[_t-.95,2.05,it+.2],1.3,e-.15],[["\u26A0\uFE0F UN PROBLEMA"],e-.1,"r",[_t-.95,2.05,it+.2],1.3,1]],x:(i,s)=>{he(i);let o=_e(i,s[0]);return r=>o(r)}}});pt(dt(51),(n,t)=>{let e=O(t,"cuadradito"),i=O(t,"tu",O(t,"ese"));return qn(s=>({k:"ella",eyes:"look",self:!0,selfHi:s>e,t:"00:58"}),{cam:[[.2,1.8,2.8],[.3,2,-.3],[.3,2.05,1.6],[.32,2.15,-.3]],L:[[["\u2B1C EL CUADRADITO"],e-.1,"y",[-.2,2.75,-.2],1.2,i-.15],[["\u2026ERES T\xDA \u{1F633}"],i-.1,"r",[-.2,2.75,-.2],1,1]]})});pt(dt(53),(n,t)=>{let e=O(t,"nariz"),i=O(t,"parpadeo"),s=O(t,"ceja");return{...ce,A:[Xe({eyes:[[0,"down"],[i,"shut"],[i+.25,"down"],[i+.5,"shut"],[i+.7,"down"],[s,"angry"]],pose:o=>{ze(o),o.pose({armL:[60,80],armR:[60,80],head:10})}})],cam:rn(0-.45,2.4,1.5),range:1.6,P:[[["\xBFMI NARIZ ES AS\xCD? \u{1F443}"],e-.3,[_t-1,2.1,it+.2],1.3],[["\xBFTANTO PARPADEO? \u{1F441}\uFE0F"],i-.3,[_t-1,2.1,it+.2],1.3],[["\xBFY ESTA CEJA? \u{1F928}"],s-.3,[_t-1,2.1,it+.2],1.2]],x:(o,r)=>{he(o);let a=_e(o,r[0]);return l=>a(l)}}});pt(dt(57),(n,t)=>{let e=O(t,"unico");return{...J0,A:[0,1,2,3,4].map(i=>i%2?di(i,{x:-2.4+i*1.2,z:-.3-i%2*.4,eyes:[[0,"down"]],pose:X0}):es(i===2?3:i===4?4:0,{x:-2.4+i*1.2,z:-.3,eyes:[[0,"down"]],pose:X0})),cam:[[0,1.8,6],[0,1.2,-.4],[0,1.7,5.2],[0,1.2,-.4]],range:3.5,L:[[["\u{1F913} LO CURIOSO"],.1,"w",[0,2.6,0],1.2,e-.15],[["NO ERES EL \xDANICO \u{1F64B}"],e-.1,"p",[0,2.6,0],1.7,1]],x:(i,s)=>{let o=s.map(r=>_e(i,r));return r=>o.forEach(a=>a(r))}}});pt(dt(59),(n,t)=>{let e=O(t,"bailenson"),i=O(t,"stanford"),s=O(t,"cansan");return{...nl(),A:[dr({x:-1.2,z:-.5,eyes:[[0,"look"],[s,"smug"]],pose:fr})],cam:[[.4,1.7,5],[-.4,1.6,-1.6],[-.3,1.65,4.4],[-.4,1.6,-1.6]],look:Rs.dia,range:3,L:[[["\u{1F468}\u200D\u{1F52C} JEREMY BAILENSON"],e-.1,"w",[-1.2,2.45,-.5],1.8,i-.15],[["\u{1F3DB}\uFE0F STANFORD \xB7 2021"],i-.1,"y",[.5,2.5,-.5],1.6,s-.15],[["\u{1F4F9}\u{1F62E}\u200D\u{1F4A8} \xBFPOR QU\xC9 CANSAN?"],s-.1,"p",[.5,2.5,-.5],1.8,1]],x:o=>(el(o,["STANFORD \xB7 2021","VIDEOLLAMADAS"]),()=>{})}});pt(dt(60),(n,t)=>{let e=O(t,"verte");return{...Is,A:[],cam:[[0,1.5,4.6],[0,1.5,-.5],[0,1.5,4.1],[0,1.5,-.5]],range:4,x:i=>{let s=O4(i,["4 CAUSAS \u{1F4CB}"],2.6,[0,1.55,-.6],70),o=Xf(i,t,[[["1. \u{1F440} CARAS MUY DE CERCA"],.2,"w",[0,2.05,-.4],2,1],[["2. \u{1F9E0} M\xC1S ESFUERZO"],.6,"w",[0,1.65,-.4],1.6,1],[["3. \u{1FA9E} VERTE A TI MISMO"],e-.1,"r",[0,1.25,-.4],2,1],[["4. \u{1FA91} NO PODER MOVERTE"],1,"w",[0,.85,-.4],2,1]]);return(r,a)=>o(r,a)}}});pt(dt(62),(n,t)=>{let e=O(t,"espejo");return{...yy,A:[fi({x:-.6,z:.2,eyes:[[0,"down"]],pose:i=>i.pose({armL:[80,40],armR:[80,40]})}),il({x:.8,z:.1,eyes:[[0,"look"],[e+.5,"flat"]],talk:[[.2,n]],pose:ws})],cam:[[0,1.5,4.4],[0,1.3,.1],[0,1.45,3.8],[0,1.3,.1]],range:2.4,L:[[["\u{1FA9E} \xBFUN ESPEJO DELANTE?"],e-.1,"r",[0,2.45,.2],1.8,1],[["\u{1F645} EN LA VIDA REAL, NO"],e+1.2,"w",[0,2.05,.2],1.7,1]],x:(i,s)=>{let o=new st;o.add(_(.5,.6,.03,T("#8E6242"),0,0,0));let r=new x(new ot(.44,.54),new Gt({color:"#A8C4D8"}));return r.position.z=.02,o.add(r),i.add(o),()=>{let a=new D;s[0].head.getWorldPosition(a),o.position.set(a.x-.42,a.y-.05,a.z+.3),o.rotation.y=-1}}}});pt(dt(63),(n,t)=>{let e=O(t,"reflejo"),i=O(t,"criticos");return{...ce,A:[fi({x:.5,z:.3,eyes:[[0,"look"],[i,"angry"]],pose:s=>s.pose({armL:[22,42],armR:[22,42],head:-4})})],cam:[[1.6,1.6,3.2],[-.4,1.4,-1],[1.2,1.5,2.6],[-.4,1.4,-1]],range:2.2,L:[[["\u{1FA9E} TU REFLEJO"],e-.1,"w",[-.6,2.65,-1.4],1.1,i-.15],[["\u{1F624} M\xC1S CR\xCDTICO CONTIGO"],i-.1,"r",[-.6,2.65,-1.4],1.7,1]],x:s=>(he(s),k4(s,-.6,-1.6),()=>{})}});pt(dt(64),(n,t)=>{let e=O(t,"grande");return qn(i=>({k:"ella",big:i>e-.2,eyes:"look",self:!0,t:"01:40"}),{cam:[[0,1.55,3.7],[0,1.5,-.3],[0,1.5,2.1],[0,1.5,-.3]],L:[[["\u{1F50D} MUY GRANDE \xB7 MUY CERCA"],e-.1,"y",[0,2.7,-.1],2.1,1]]})});pt(dt(66),(n,t)=>{let e=O(t,"cerebro"),i=O(t,"nervioso");return{...Is,A:[],cam:[[0,1.6,4.4],[0,1.55,-.5],[0,1.6,3.9],[0,1.55,-.5]],range:4,L:[[["\u{1F4CF} DISTANCIA DE MUCHA CONFIANZA"],.2,"p",[0,2.75,-.3],2.5,e-.15],[["\u{1F9E0} TU CEREBRO LO NOTA"],e-.1,"w",[0,2.75,-.3],1.8,i-.15],[["\u{1F630} \xA1NERVIOS!"],i-.1,"r",[0,2.75,-.3],1.2,1]],x:s=>{let o=x4(s,[0,1.5,-.5],1.8),r=ly(s,.5);return(a,l)=>{o(a>i),r.position.set(.9+Math.sin(a*20)*.03,2,-.3),r.visible=a>i,_o(r,l)}}}});pt(dt(69),(n,t)=>{let e=O(t,"comprobar"),i=O(t,"ocultar");return{...nl(),A:[dr({x:-.8,z:-.3,eyes:[[0,"look"],[i,"happy"]],talk:[[.1,n]],pose:(s,o)=>o>i?fr(s,o):ws(s,o)})],cam:[[.3,1.6,4.4],[-.3,1.5,-.6],[-.2,1.55,3.8],[-.3,1.5,-.6]],look:Rs.dia,range:2.6,L:[[["\u26A0\uFE0F IDEAS POR COMPROBAR"],e-.3,"w",[.6,2.45,-.4],1.8,i-.15],[["\u{1F4A1} OCULTA TU IMAGEN"],i-.1,"y",[.6,2.45,-.4],1.6,1]],x:s=>(el(s,["CONSEJO:","\u{1F464} \u274C"]),()=>{})}});pt(dt(71),(n,t)=>{let e=O(t,"encuentras"),i=O(t,"desapareces");return qn(s=>({k:"ella",eyes:"look",self:s<i+.2,hideBtn:s>e-.2,t:"02:03"}),{cam:[[0,1.3,2.9],[0,1.25,-.3],[0,1.35,2.5],[0,1.3,-.3]],L:[[["\u{1F50D} EL BOT\xD3N\u2026"],.1,"w",[-1,1.9,-.2],1.1,e-.15],[["\u{1F464} \xA1AH\xCD EST\xC1!"],e-.1,"y",[-1,1.9,-.2],1.1,i-.15],[["\u2728 \xA1PUF!"],i-.1,"p",[-1,1.9,-.2],.8,1]]})});pt(dt(74),(n,t)=>{let e=O(t,"verdad");return{...ce,A:[Xe({eyes:[[0,"look"],[e-.3,"heart"]],pose:je})],cam:rn(0-.45,3.2),range:2,L:[[["\u{1F49B} SOLO ELLA"],.2,"y",[_t-.95,2.05,it+.2],1.1,e-.15],[["\u{1F442} ESCUCHAR DE VERDAD"],e-.1,"p",[_t-.95,2.05,it+.2],1.7,1]],x:(i,s)=>{he(i);let o=_e(i,s[0]);return r=>o(r)}}});Ro(dt(76),"TRES","LA VOZ \u{1F3A4}","cuartoYo",{night:!0});pt(dt(78),(n,t)=>{let e=O(t,"profesor"),i=O(t,"ver");return{...nl(),A:[dr({x:-.5,z:-.3,eyes:[[0,"flat"]],talk:[[i-.2,n]],pose:ws})],cam:[[.2,1.6,4],[-.4,1.5,-.5],[-.1,1.55,3.4],[-.4,1.5,-.5]],look:Rs.dia,range:2.4,L:[[["\u{1F4DA} EL EXAMEN"],.1,"w",[.7,2.45,-.4],1.1,e-.15],[["\u{1F468}\u200D\u{1F3EB} EL PROFE DE SIEMPRE"],e-.1,"y",[.7,2.45,-.4],1.6,1]],H:[[['"A VER, A VER\u2026"'],i-.3,[-.1,2.25,-.3],1.2,99,54]],x:s=>(el(s,["A VER, A VER\u2026",""]),()=>{})}});pt(dt(80),(n,t)=>{let e=O(t,"tiempo");return{...ce,A:[K0({eyes:[[0,"happy"]],pose:()=>{}})],cam:[[-.7,1.55,1],[-2,.95,-1],[-.9,1.5,.7],[-2,.95,-1]],range:2,x:i=>{he(i);let s=Zf(i,[-1.6,1.2,-.7],-.4),o=Co(i,[-1.4,1.55,-.6],.7,r=>{let a=Math.min(44,15+Math.floor(Math.max(0,r-e)*6));return"\u{1F551} "+Cy(2,a)});return r=>o(r)}}});pt(dt(82),(n,t)=>{let e=O(t,"por"),i=O(t,"escrito");return{...ce,A:[Xe({eyes:[[0,"look"]],talk:[[e-.3,i]],pose:je})],cam:rn(0-.45,3),range:1.8,H:[[["OYE\u2026 \xBFPOR QU\xC9 ME HAS LLAMADO?"],e-.3,[_t-1,2.05,it+.2],1.7,i-.4,52],[["POD\xCDAS HABERME ESCRITO \u270D\uFE0F"],i-.5,[_t-1,2.05,it+.2],1.6,99,52]],x:(s,o)=>{he(s);let r=_e(s,o[0]);return a=>r(a)}}});pt(dt(85),(n,t)=>{let e=O(t,"lado"),i=O(t,"frio"),s=O(t,"queria");return{...Fs,A:[Ds({eyes:[[0,"look"],[e,"lookl"],[i-.3,"look"],[s+.8,"happy"]],talk:[[i-.8,n]],pose:je})],cam:Ls(0-.45,2.8,1.45),range:1.8,L:[[["\u{1F910} \u2026"],.1,"w",[Re-.95,2.05,it+.2],.6,e-.15]],H:[[["ESCRIBIR ES MUY FR\xCDO \u{1F9CA}"],i-.9,[Re-1.05,2.05,it+.2],1.5,s-.2,52],[["QUER\xCDA O\xCDR TU VOZ \u{1F49B}"],s-.1,[Re-1.05,2.05,it+.2],1.4,99,52]],x:(o,r)=>{let a=_e(o,r[0]),l=Cs(o,[Re+1,2.6,-2.8],.7);return c=>{a(c),l(.8)}}}});pt(dt(89),(n,t)=>{let e=O(t,"ah"),i=O(t,"guay"),s=O(t,"tres"),o=O(t,"ninguna");return{...ce,A:[Xe({eyes:[[0,"wide"],[e,"flat"]],talk:[[e-.1,i+.4]],pose:je})],cam:rn(0-.45,2.8),range:1.8,H:[[["AH."],e-.1,[_t-1,2.1,it+.2],.5,99,60],[["VALE."],e+.5,[_t-1,1.85,it+.2],.6,99,60],[["GUAY. \u{1F610}"],i-.1,[_t-1,1.6,it+.2],.8,99,60]],L:[[["3 PALABRAS"],s-.1,"w",[_t-1,1.2,it+.2],1.1,1],[["0 AYUDA \u274C"],o-.1,"r",[_t-1,.95,it+.2],1,1]],x:(r,a)=>{he(r);let l=_e(r,a[0]);return c=>l(c)}}});pt(dt(95),(n,t)=>({...Fs,A:[Ds({eyes:[[0,"happy"]],pose:je})],cam:Ls(0-.45,3.2),range:2,L:[[["\u{1F3AF} TIENE RAZ\xD3N"],.3,"y",[Re-.95,2.05,it+.2],1.3,1]],x:(e,i)=>{let s=_e(e,i[0]),o=Cs(e,[Re+1,2.6,-2.8],.7);return r=>{s(r),o(.8)}}}));pt(dt(96),(n,t)=>{let e=O(t,"kumar"),i=O(t,"epley"),s=O(t,"experimentos");return{...Ps,A:[dr({x:-.9,z:0,eyes:[[0,"look"]],pose:fr}),bs({outfit:"jaleco",glasses:!0,glow:0,x:.9,z:0,eyes:[[0,"happy"]],pose:ws})],cam:[[0,1.6,4.6],[0,1.4,0],[0,1.55,4],[0,1.4,0]],range:2.6,L:[[["\u{1F468}\u200D\u{1F52C} AMIT KUMAR \xB7 TEXAS"],e-.1,"w",[-.9,2.4,0],1.7,1],[["\u{1F468}\u200D\u{1F52C} NICHOLAS EPLEY \xB7 CHICAGO"],i-.1,"y",[.9,2.05,0],2,1],[["\u{1F9EA} 2021 \xB7 VARIOS EXPERIMENTOS"],s-.1,"p",[0,.55,.3],2.2,1]]}});pt(dt(97),(n,t)=>{let e=O(t,"viejo"),i=O(t,"desconocido"),s=O(t,"escrito"),o=O(t,"voz");return{...Ps,A:[Xn(r=>es(4,r),-1.1,0,{eyes:[[0,"down"]],pose:(r,a)=>{ze(r),ry(r,a)}}),Xn(r=>di(1,r),1.1,0,{eyes:[[0,"happy"]],talk:[[o-.2,n]],pose:r=>{ze(r),r.pose({armL:[8,6],armR:[120,150]})}})],cam:[[0,1.5,4.4],[0,1.1,0],[0,1.45,3.9],[0,1.1,0]],range:2.6,L:[[["\u{1F474} UN VIEJO AMIGO"],e-.1,"w",[0,2.5,-.3],1.4,i-.15],[["\u{1F9D1} O UN DESCONOCIDO"],i-.1,"w",[0,2.5,-.3],1.5,s-.15],[["\u270D\uFE0F POR ESCRITO"],s-.1,"w",[-1.1,1.95,0],1.2,1],[["\u{1F3A4} CON LA VOZ"],o-.1,"y",[1.1,1.95,0],1.1,1]],x:(r,a)=>{tl(r,0,-.3,.8,3.6,.7,"#F4F0E4");let l=_e(r,a[0]),c=_e(r,a[1]);return h=>{l(h),c(h)}}}});pt(dt(99),(n,t)=>{let e=O(t,"incomodo"),i=O(t,"equivocaban"),s=O(t,"fueron");return{...Is,A:[fi({x:1,eyes:[[0,"wide"],[i,"happy"]],pose:(o,r)=>r<i?o.pose({armL:[30,60],armR:[30,60],head:8}):o.pose({armL:[150,20],armR:[150,20]})})],cam:[[0,1.5,4.6],[0,1.4,-.3],[0,1.5,4.1],[0,1.4,-.3]],range:3,L:[[["\u{1F914} CRE\xCDAN: \xABLA VOZ SER\xC1 INC\xD3MODA\xBB \u{1F62C}"],e-.3,"w",[-.2,2.55,-.4],2.8,1],[["\u274C SE EQUIVOCABAN"],i-.1,"r",[-.9,1.75,-.4],1.6,1],[["\u{1F3A4} NO FUE M\xC1S INC\xD3MODO"],s-.1,"y",[-.9,1.05,-.4],2,1]]}});pt(dt(102),(n,t)=>{let e=O(t,"unida");return{...Ps,A:[Xn(i=>es(4,i),-.7,0,{eyes:[[0,"happy"]],pose:i=>{ze(i),i.pose({armL:[8,6],armR:[120,150]})}}),Xn(i=>di(1,i),.7,0,{eyes:[[0,"happy"]],pose:i=>{ze(i),i.pose({armL:[120,150],armR:[8,6]})}})],cam:[[0,1.5,3.8],[0,1.15,0],[0,1.45,3.3],[0,1.15,0]],range:2.2,L:[[["\u{1F91D} M\xC1S UNIDOS CON LA VOZ"],e-.2,"p",[0,2.3,0],2,1]],x:i=>{let s=Wf(i);return o=>s(o,[0,1.75,.2],Rn(e,e+.3,o))}}});pt(dt(103),(n,t)=>{let e=O(t,"video"),i=O(t,"oir");return{...Is,A:[fi({x:1,eyes:[[0,"look"],[i,"heart"]],talk:[[i,n]],pose:s=>s.pose({armL:[12,8],armR:[120,150]})})],cam:[[0,1.5,4.6],[0,1.4,-.3],[0,1.5,4.1],[0,1.4,-.3]],range:3,L:[[["\u{1F4F9} + V\xCDDEO \u2192 CASI IGUAL"],e-.1,"w",[-.9,2.2,-.4],2.1,1],[["\u{1F3A4} LO QUE ACERCA: LA VOZ \u{1F49B}"],i-.2,"y",[-.9,1.4,-.4],2.4,1]]}});pt(dt(105),(n,t)=>{let e=O(t,"igual"),i=O(t,"importante"),s=O(t,"bonito");return{...ce,A:[Xe({eyes:[[0,"look"],[s-.3,"heart"]],pose:je})],cam:rn(0-.45,3.4),range:2,L:[[["\u{1F636} \u{1F300} \u{1F928} \u2192 DA IGUAL"],e-.3,"w",[_t-.95,2.05,it+.2],1.6,i-.15],[["\u{1F3A4} LO IMPORTANTE: LA VOZ"],i-.1,"y",[_t-.95,2.05,it+.2],1.8,s-.6],[["\u{1F55D} 02:45 \xB7 LO M\xC1S BONITO \u{1F49B}"],s-.5,"p",[_t-.95,2.05,it+.2],2,1]],x:(o,r)=>{he(o);let a=_e(o,r[0]),l=z4(o,6);return(c,h)=>{a(c),l(c,[_t,1.8,it+.2],h,Rn(s,s+.5,c))}}}});Ro(dt(108),"CUATRO","LAS PREGUNTAS \u2753","cuartoElla",{night:!0});pt(dt(110),(n,t)=>{let e=O(t,"bosteza");return{...Fs,A:[Ds({eyes:[[0,"look"],[e,"shut"]],pose:(i,s)=>{ze(i),s>e?j0(i,s):je(i)}})],cam:Ls(0-.45,3),range:1.8,x:(i,s)=>{let o=_e(i,s[0]),r=Cs(i,[Re+1,2.6,-2.8],.7),a=Co(i,[Re-1,1.9,it+.2],.8,()=>"\u{1F552} 02:58");return l=>{o(l),r(.8),a(l)}}}});pt(dt(112),(n,t)=>{let e=O(t,"cuelga");return{...ce,A:[Xe({eyes:[[0,"shut"],[e-.4,"look"]],pose:(i,s)=>{ze(i),s<e-.4?j0(i,s):je(i)}})],cam:rn(0-.45,3),range:1.8,L:[[["\u{1F4F5} NADIE CUELGA"],e-.1,"p",[_t-.95,2.05,it+.2],1.3,1]],x:(i,s)=>{he(i);let o=_e(i,s[0]);return r=>o(r)}}});pt(dt(114),(n,t)=>{let e=O(t,"jugamos"),i=O(t,"lista"),s=O(t,"enamore");return{...Fs,A:[Ds({eyes:[[0,"look"],[s,"smug"]],talk:[[e-.3,n]],pose:(o,r)=>{ze(o),ws(o,r)}})],cam:Ls(0-.45,3),range:1.8,H:[[["OYE, \xBFJUGAMOS A ALGO? \u{1F3B2}"],e-.3,[Re-1.05,2.05,it+.2],1.5,i-.2,52],[["PREGUNTAS PARA ENAMORARSE \u{1F498}"],i-.1,[Re-1.05,2.05,it+.2],1.7,99,52]],x:(o,r)=>{let a=_e(o,r[0]),l=Cs(o,[Re+1,2.6,-2.8],.7);return c=>{a(c),l(.8)}}}});pt(dt(116),(n,t)=>{let e=O(t,"tambien"),i=O(t,"muy"),s=O(t,"demasiado");return{...ce,A:[Xe({eyes:[[0,"happy"]],pose:(o,r)=>{ze(o),Vf(o,r*(r>s?1.6:1))}})],cam:rn(0-.45,3),range:1.8,shake:o=>o>s?.01:0,L:[[["\u{1F602} JAJAJA"],e-.1,"y",[_t-.95,2.05,it+.2],1,i-.15],[["\u{1F50A} MUY FUERTE"],i-.1,"w",[_t-.95,2.05,it+.2],1.1,s-.15],[["\u{1F50A}\u{1F50A} DEMASIADO FUERTE"],s-.1,"r",[_t-.95,2.05,it+.2],1.6,1]],x:(o,r)=>{he(o);let a=_e(o,r[0]);return l=>a(l)}}});pt(dt(120),(n,t)=>{let e=O(t,"golpe");return{...ce,A:[Xe({eyes:[[0,"happy"],[e,"wide"]],pose:(i,s)=>{ze(i),s<e?Vf(i,s):i.pose({armL:[125,150],armR:[125,150]})}})],cam:[[_t+1.2,1.7,it+3.6],[_t-.4,1.6,it-1.2],[_t+1,1.65,it+3.2],[_t-.4,1.6,it-1.2]],range:2.4,shake:i=>i>e&&i<e+.5?.04:0,L:[[["\u{1F44A} \xA1PUM! (TU MADRE)"],e-.05,"r",[-3,2.4,-1.6],1.6,1]],x:i=>(he(i),()=>{})}});pt(dt(121),(n,t)=>{let e=O(t,"existe"),i=O(t,"aron"),s=O(t,"parejas");return{...Ps,A:[dr({x:-1.6,z:-.4,eyes:[[0,"look"]],pose:fr}),Xn(o=>es(4,o),.2,0,{eyes:[[0,"small"]]}),Xn(o=>di(2,o),1.4,0,{eyes:[[0,"small"]]})],cam:[[0,1.6,4.8],[0,1.3,-.2],[0,1.55,4.2],[0,1.3,-.2]],range:2.8,L:[[["\u2705 ESA LISTA EXISTE"],e-.1,"y",[0,2.5,-.2],1.6,i-.15],[["\u{1F468}\u200D\u{1F52C} ARTHUR ARON \xB7 1997"],i-.1,"w",[-1.6,2.4,-.4],1.7,1],[["\u{1F465} PAREJAS DE DESCONOCIDOS"],s-.1,"p",[.8,1.95,0],2,1]],x:o=>(tl(o,.8,-.3,.8,2,.7,"#F4F0E4"),()=>{})}});pt(dt(123),(n,t)=>{let e=O(t,"treinta"),i=O(t,"turnos"),s=O(t,"cuarenta");return{...Ps,A:[Xn(o=>es(4,o),-.7,0,{eyes:[[0,"look"]],talk:[[i,i+1]],pose:o=>{ze(o),o.pose({armL:[8,6],armR:[60,80]})}}),Xn(o=>di(2,o),.7,0,{eyes:[[0,"look"]],talk:[[i+1,s]],pose:o=>{ze(o),o.pose({armL:[60,80],armR:[8,6]})}})],cam:[[0,1.5,3.8],[0,1.2,0],[0,1.45,3.4],[0,1.2,0]],range:2.2,L:[[["\u2753 36 PREGUNTAS"],e-.1,"y",[0,2.35,-.1],1.3,i-.15],[["\u{1F501} POR TURNOS"],i-.1,"w",[0,2.35,-.1],1.1,s-.15],[["\u23F1\uFE0F UNOS 45 MINUTOS"],s-.1,"p",[0,2.35,-.1],1.5,1]],x:o=>(tl(o,0,-.3,.8,2.4,.7,"#F4F0E4"),()=>{})}});pt(dt(124),(n,t)=>{let e=O(t,"cenar"),i=O(t,"personales"),s=O(t,"recuerdo"),o=O(t,"averguenza");return{...Is,A:[],cam:[[0,1.6,4.6],[0,1.6,-.5],[0,1.6,4.1],[0,1.6,-.5]],range:4,L:[[["\u{1F60A} F\xC1CIL"],.1,"w",[-1.3,2.65,-.3],.9,1],[["\u{1F525} M\xC1S PERSONAL"],i-.1,"r",[1.3,2.65,-.3],1.3,1]],x:r=>{let a=[V0(r,"\xBFCon qui\xE9n te gustar\xEDa cenar?",1.3,[-1.3,1.6,-.4]),V0(r,"\xBFTu recuerdo m\xE1s bonito?",1.3,[1.3,1.9,-.4]),V0(r,"\xBFQu\xE9 es lo que m\xE1s te averg\xFCenza?",1.3,[1.3,1,-.4])],l=[e-.6,s-.3,o-.3];return(c,h)=>a.forEach((d,f)=>ts(d,c,l[f],1e9,h))}}});pt(dt(129),(n,t)=>{let e=O(t,"cercanas"),i=O(t,"clave"),s=O(t,"primero"),o=O(t,"otro");return{...Ps,A:[Xn(r=>es(4,r),-.55,0,{eyes:[[0,"happy"]],talk:[[s,o-.2]]}),Xn(r=>di(2,r),.55,0,{eyes:[[0,"happy"]],talk:[[o,n]]})],cam:[[0,1.4,3.4],[0,1.2,0],[0,1.4,3],[0,1.2,0]],range:2,L:[[["\u{1F91D} M\xC1S CERCANOS"],e-.2,"p",[0,2.3,0],1.4,i-.15],[["\u{1F511} ABRIRSE POCO A POCO"],i-.1,"y",[0,2.3,0],1.8,s-.15],[["1\uFE0F\u20E3 PRIMERO UNO"],s-.1,"w",[-.55,2.05,0],1.1,1],[["2\uFE0F\u20E3 LUEGO EL OTRO"],o-.1,"w",[.55,1.7,0],1.2,1]],x:r=>{tl(r,0,-.3,.8,2,.7,"#F4F0E4");let a=Wf(r);return l=>a(l,[0,1.6,.1],Rn(e,e+.3,l)*(1-Rn(i-.2,i,l)))}}});pt(dt(133),(n,t)=>{let e=O(t,"perfecto"),i=O(t,"despertador");return{...ce,A:[Xe({eyes:[[0,"look"],[i,"happy"]],talk:[[i-1,i+.6]],pose:je})],cam:rn(0-.45,3),range:1.8,L:[[["\u2600\uFE0F \xBFTU D\xCDA PERFECTO?"],e-.3,"y",[_t-.95,2.05,it+.2],1.5,i-.5]],P:[[["\u23F0\u274C SIN DESPERTADOR"],i-.5,[_t-.5,2.3,it],1.4]],x:(s,o)=>{he(s);let r=_e(s,o[0]);return a=>r(a)}}});pt(dt(136),(n,t)=>{let e=O(t,"playa"),i=O(t,"invierno"),s=O(t,"nadie");return{amb:"playa",ambo:{mode:"amanecer"},look:{exposure:.95,bloom:.35,vig:.6},A:[il({x:0,z:.4,eyes:[[0,"happy"]],pose:(o,r)=>o.walk(r*1.2),move:o=>[So(-1.2,1.2,o/n),0,.4]})],cam:[[0,1.5,5.2],[0,1.1,0],[0,1.45,4.6],[0,1.1,0]],range:3,L:[[["\u{1F3D6}\uFE0F LA PLAYA"],e-.1,"y",[0,2.4,.2],1.1,i-.15],[["\u2744\uFE0F EN INVIERNO"],i-.1,"w",[0,2.4,.2],1.2,s-.15],[["\u{1F30A} SIN NADIE"],s-.1,"p",[0,2.4,.2],1.1,1]]}});pt(dt(137),(n,t)=>{let e=O(t,"miedo"),i=O(t,"decir",O(t,"verdad"));return{...ce,A:[Xe({eyes:[[0,"look"],[i,"sad"]],talk:[[i-.1,n]],pose:je})],cam:rn(0-.45,2.8,1.45),range:1.8,L:[[["\u{1F628} \xBFDE QU\xC9 TIENES MIEDO?"],e-.3,"w",[_t-.95,2.05,it+.2],1.8,i-.2]],H:[[["DE DECIR ALGO RARO\u2026","Y QUE DEJES DE HABLARME \u{1F614}"],i-.1,[_t-1,2.05,it+.2],1.5,99,46]],x:(s,o)=>{he(s);let r=_e(s,o[0]);return a=>r(a)}}});pt(dt(139),(n,t)=>{let e=O(t,"bajito"),i=O(t,"sigo");return qn(s=>({k:"ella",eyes:s>i-.2?"happy":"look",t:"03:31"}),{cam:[[0,1.55,3.4],[0,1.5,-.3],[0,1.52,2.4],[0,1.5,-.3]],H:[[["LLEVAS DOS HORAS","DICIENDO COSAS RARAS\u2026"],e+.2,[-1.15,2.2,-.1],1.4,i-.5,48],[["\u2026Y AQU\xCD SIGO \u{1F49B}"],i-.5,[-1.15,2.2,-.1],1.2,99,54]]})});Ro(dt(142),"CINCO","LA LUZ \u{1F4A1}","cuartoYo",{night:!0});pt(dt(144),(n,t)=>{let e=O(t,"rojos"),i=O(t,"bateria"),s=O(t,"sueno");return{...ce,A:[Xe({eyes:[[0,"wide"]],pose:je})],cam:rn(0-.45,3.2),range:2,L:[[["\u{1F534}\u{1F534} OJOS ROJOS"],e-.1,"r",[_t-.95,2.05,it+.2],1.3,i-.15],[["\u{1F50B} 11 %"],i-.1,"y",[_t-.95,2.05,it+.2],.9,s-.15],[["\u{1F633} CERO SUE\xD1O"],s-.1,"w",[_t-.95,2.05,it+.2],1.2,1]],x:(o,r)=>{he(o);let a=_e(o,r[0]),l=Co(o,[_t-1,1.55,it+.2],.8,()=>"\u{1F553} 04:10");return c=>{a(c),l(c)}}}});pt(dt(148),(n,t)=>{let e=O(t,"harvard"),i=O(t,"chang"),s=O(t,"doce");return{...Ps,A:[di(4,{x:-1.8,z:-.3,eyes:[[0,"look"]],pose:fr}),...[0,1,2,3,4,5].map(o=>o%2?di(o,{x:-.4+o*.5,z:.3+o%2*.2,s:.8,eyes:[[0,"look"]]}):es(o===2?3:o===4?4:0,{x:-.4+o*.5,z:.3,s:.8,eyes:[[0,"look"]]}))],cam:[[0,1.6,5],[0,1.2,0],[0,1.55,4.4],[0,1.2,0]],range:3,L:[[["\u{1F4A1} TIENE EXPLICACI\xD3N"],.1,"w",[0,2.5,0],1.5,e-.15],[["\u{1F3DB}\uFE0F HARVARD \xB7 2015"],e-.1,"y",[0,2.5,0],1.4,i-.15],[["\u{1F469}\u200D\u{1F52C} ANNE-MARIE CHANG"],i-.1,"w",[-1.8,2.4,-.3],1.7,1],[["\u{1F465} 12 ADULTOS"],s-.1,"p",[.9,1.95,.3],1.2,1]]}});pt(dt(150),(n,t)=>{let e=O(t,"tablet"),i=O(t,"libro");return{...J0,A:[es(4,{x:-.9,z:.2,eyes:[[0,"down"]],pose:X0}),di(1,{x:.9,z:.2,eyes:[[0,"down"]],pose:s=>s.pose({armL:[70,75],armR:[70,75],head:8})})],cam:[[0,1.5,4.4],[0,1.25,.2],[0,1.45,3.9],[0,1.25,.2]],range:2.6,L:[[["\u{1F4F1} TABLET"],e-.1,"p",[-.9,2.3,.2],1,1],[["\u{1F4D6} LIBRO DE PAPEL"],i-.1,"y",[.9,2.3,.2],1.4,1]],x:(s,o)=>{let r=_e(s,o[0]),a=Mf("#3A4F7A","NOVELA");a.scale.setScalar(.45),s.add(a);let l=Co(s,[0,2.75,-.6],.9,()=>"\u{1F319} 23:00");return c=>{r(c);let h=q0(o[1]);a.position.set(h.x-.12,h.y+.05,h.z+.12),a.rotation.x=-.5,l(c)}}}});pt(dt(152),(n,t)=>{let e=O(t,"melatonina"),i=O(t,"hora"),s=O(t,"mitad");return{...Is,A:[],cam:[[0,1.6,4.4],[0,1.6,-.5],[0,1.6,3.9],[0,1.6,-.5]],range:4,L:[[["\u{1F319} MELATONINA"],e-.1,"p",[0,2.75,-.3],1.3,1],[["= \xABHORA DE DORMIR\xBB \u{1F634}"],i-.3,"w",[0,.45,-.3],1.8,1]],x:o=>{let r=B4(o,[["LIBRO",1,"#43C4B4"],["TABLET",.45,"#E8667F"]],2.4,[0,1.55,-.5],{title:"MELATONINA POR LA NOCHE",bg:"#E6E0D0"});r.material.toneMapped=!1,r.material.color.set("#D0D0D0");let a=_s(o,["\u2248 LA MITAD"],1,[1.25,1.95,-.3],zf);return(l,c)=>{ts(r,l,e,1e9,c),ts(a,l,s-.1,1e9,c)}}}});pt(dt(154),(n,t)=>{let e=O(t,"manana");return{...ce,A:[Xe({eyes:[[0,"wide"],[e,"flat"]],pose:(i,s)=>{ze(i),s>e?j0(i,s):je(i)}})],cam:rn(0-.45,3),range:1.8,lookFn:i=>({exposure:1+.15*Rn(e,e+.5,i)}),L:[[["\u23F3 TARDAN M\xC1S EN DORMIRSE"],.1,"w",[_t-.95,2.05,it+.2],1.9,e-.15],[["\u{1F971} M\xC1S CANSADOS AL D\xCDA SIGUIENTE"],e-.1,"r",[_t-.95,2.05,it+.2],2.3,1]],x:(i,s)=>{he(i);let o=_e(i,s[0]);return r=>o(r)}}});pt(dt(156),(n,t)=>{let e=O(t,"centimetros"),i=O(t,"dia"),s=O(t,"creyendo");return{...ce,A:[Xe({eyes:[[0,"wide"]],pose:o=>{ze(o),o.pose({armL:[8,6],armR:[120,150]})}})],cam:rn(0-.45,2.6,1.55),range:1.6,L:[[["\u{1F4CF} A 5 CM DE TU CARA"],e-.2,"w",[_t-.95,2.05,it+.2],1.5,i-.15],[["\u2600\uFE0F \xAB\xA1ES DE D\xCDA!\xBB"],i-.2,"y",[_t-.95,2.05,it+.2],1.3,s-.15],[["\u{1F9E0} \xABVALE\xBB \u{1F937}"],s-.2,"p",[_t-.95,2.05,it+.2],1,1]],x:(o,r)=>{he(o);let a=_e(o,r[0]),l=Wt("#FFF2B0",1.2,0);return o.add(l),c=>{a(c);let h=q0(r[0]);l.position.set(h.x,h.y+.1,h.z+.2),l.material.opacity=.25+.25*Rn(i,i+.5,c)}}}});Ro(dt(158),"SEIS","EL SILENCIO \u{1F92B}","cuartoElla",{night:!0});pt(dt(160),(n,t)=>{let e=O(t,"cierra"),i=O(t,"abre"),s=O(t,"vuelve");return qn(o=>({k:"ella",eyes:o>s+.3?"shut":o>i?"look":o>e?"shut":"look",t:"04:22"}),{L:[[["\u{1F422} M\xC1S DESPACIO\u2026"],.2,"w",[-1.05,2.2,-.2],1.2,1]]})});pt(dt(164),(n,t)=>{let e=O(t,"dormida"),i=O(t,"almohada");return qn(s=>({k:"ella",eyes:s>e?"shut":"happy",zzz:s>e+.3,t:"04:27"}),{H:[[["NO CUELGUES TODAV\xCDA\u2026 \u{1F4A4}"],.1,[-1.1,2.15,-.1],1.3,e-.2,50]],L:[[["\u{1F634} DORMIDA"],e-.1,"p",[-1.05,2.2,-.2],1,i-.15],[["\u{1F4F1} EN LA ALMOHADA"],i-.1,"w",[-1.05,2.2,-.2],1.2,1]]})});pt(dt(167),(n,t)=>{let e=O(t,"respira");return{...ce,A:[Xe({eyes:[[0,"down"],[e,"heart"]],pose:je})],cam:rn(-.45,3),range:1.8,lookFn:()=>({exposure:.9}),L:[[["\u{1F440} MIRANDO LA PANTALLA"],.2,"w",[_t-.95,2.05,it+.2],1.3,e-.15],[["\u{1F442} RESPIRA\u2026 \u{1F4A4}"],e-.1,"p",[_t-.95,2.05,it+.2],1.1,1]],x:(i,s)=>{he(i,{lamp:.6});let o=_e(i,s[0]);return r=>o(r)}}});pt(dt(169),(n,t)=>{let e=O(t,"cuelgas");return qn(i=>i>e+.2?{k:"off"}:{k:"ella",eyes:"shut",zzz:!0,t:"04:37"},{L:[[["\u{1F92B} CON CUIDADO\u2026"],.2,"w",[-1.05,2.2,-.2],1.1,e-.15],[["\u{1F4F5} COLGADO"],e+.1,"p",[-1.05,2.2,-.2],1,1]]})});pt(dt(170),(n,t)=>{let e=O(t,"sonrisa"),i=O(t,"dinosaurio"),s=O(t,"reves");return{...ce,A:[K0({eyes:[[0,"happy"]],pose:()=>{}})],cam:[[-.6,2,1.9],[-2,1.2,-1.4],[-.5,2.05,1.6],[-1.9,1.3,-1.5]],range:3,L:[[["\u{1F60A} SONRISA ENORME"],.2,"y",[-1,1.5,-.6],1.3,i-.15],[["\u{1F996}\u{1F643} AL REV\xC9S"],s-.3,"w",[-.2,2.3,-2.6],1,1]],x:o=>(he(o,{flip:!0}),()=>{})}});pt(dt(172),(n,t)=>{let e=O(t,"cuatro"),i=O(t,"vibra"),s=O(t,"mensaje"),o=O(t,"dormida");return{...ce,A:[Xe({eyes:[[0,"look"],[i,"wide"]],pose:je})],cam:rn(0-.45,2.8),range:1.8,shake:r=>r>i&&r<i+.8?.006:0,L:[[["\u{1FAAB} 4 %"],e-.1,"r",[_t-.95,2.05,it+.2],.8,s-.15],[["\u{1F48C} UN MENSAJE"],s-.1,"p",[_t-.95,2.05,it+.2],1.2,o-.15],[["\u{1F634} MEDIO DORMIDA"],o-.1,"w",[_t-.95,2.05,it+.2],1.3,1]],x:(r,a)=>{he(r,{flip:!0});let l=_e(r,a[0]);return c=>l(c,c>i&&c<i+.8?1:0)}}});pt(dt(175),(n,t)=>{let e=O(t,"cafe"),i=O(t,"persona");return{...Z0,cam:Y0,range:4,x:s=>{let o=Q0(s,[["l","ma\xF1ana, despu\xE9s del examen\u2026",.2],["l","\xBFun caf\xE9? \u2615",e-.2],["l","en persona. sin c\xE1mara \u{1F49B}",i-.2]],"04:41");return r=>o.userData.upd(r)}}});pt(dt(179),(n,t)=>{let e=O(t,"borras"),i=O(t,"claro"),s=O(t,"borras",i),o=O(t,"mandas"),r=O(t,"dinosaurio");return{...Z0,cam:Y0,range:4,x:a=>{let l=Q0(a,[["l","\xBFun caf\xE9? \u2615",-1],["l","en persona. sin c\xE1mara \u{1F49B}",-1],["r","S\xED. Sin c\xE1mara. Y sin dinosaurio \u{1F996}",r+.3]],"04:42"),c=Fy(a,[0,.55,.1],1.1,h=>h<e?"s\xED":h<i?"":h<s?"claro":h<o?"":h<r+.3?"S\xED. Sin c\xE1mara\u2026":"");return(h,d)=>{l.userData.upd(h),c(h,d)}}}});pt(dt(186),(n,t)=>{let e=O(t,"apaga");return{...Z0,cam:Y0,range:4,x:i=>{let s=Q0(i,[["r","S\xED. Sin c\xE1mara. Y sin dinosaurio \u{1F996}",-1],["l","\u{1F602}",.4]],"04:43"),o=new x(new ot(.96,1.78),new Gt({color:"#000"}));return o.position.set(0,1.5,-.26),o.renderOrder=7,i.add(o),r=>{s.userData.upd(r),o.visible=r>e}}}});pt(dt(188),(n,t)=>{let e=O(t,"voz"),i=O(t,"fijar");return{...ce,A:[fi({x:.3,z:.4,eyes:[[0,"look"]],pose:s=>s.pose({armL:[12,8],armR:[12,8],head:-4})})],cam:[[1.2,1.6,4],[.2,1.5,.3],[.8,1.55,3.4],[.2,1.5,.3]],range:3.5,lookFn:s=>({exposure:1}),L:[[["\u{1F628} HABLAR EN SERIO DA MIEDO"],.2,"w",[.2,2.5,.3],2,e-.15],[["\u{1F3A4} LA VOZ = M\xC1S RIESGO"],e-.3,"w",[.2,2.5,.3],1.8,i-.15],[["\u{1F50D} SE FIJAR\xC1 EN TODO"],i-.2,"r",[.2,2.5,.3],1.6,1]],x:s=>(he(s,{flip:!0,lamp:.4}),()=>{})}});pt(dt(191),(n,t)=>{let e=O(t,"pelo"),i=O(t,"escuchando"),s=O(t,"nerviosa");return{...Fs,A:[Ds({eyes:[[0,"look"],[i,"happy"],[s,"wide"]],pose:(o,r)=>{ze(o),r>s?Gf(o,r,.4):je(o)}})],cam:Ls(0-.45,3.2),range:2,L:[[["\u2705 CASI NUNCA ES AS\xCD"],.2,"y",[Re-.95,2.05,it+.2],1.5,e-.15],[["\u{1F6AB} PELO \xB7 BARBILLA \xB7 CEJA"],e-.1,"w",[Re-.95,2.05,it+.2],1.9,i-.15],[["\u{1F442} ESCUCHA TU VOZ"],i-.1,"p",[Re-.95,2.05,it+.2],1.4,s-.15],[["\u{1F62C} TAN NERVIOSA COMO T\xDA"],s-.1,"r",[Re-.95,2.05,it+.2],1.8,1]],x:(o,r)=>{let a=_e(o,r[0]),l=Cs(o,[Re+1,2.6,-2.8],.7);return c=>{a(c),l(.8)}}}});pt(dt(195),(n,t)=>{let e=O(t,"llamalo"),i=O(t,"apagada");return{...ce,ambo:{night:!1},look:Rs.amanecer,A:[fi({eyes:[[0,"happy"]],pose:gy})],cam:[[0,1.5,3.6],[0,1.35,.2],[0,1.45,3.1],[0,1.4,.2]],range:2,L:[[["\u{1F4DE} LL\xC1MALO"],e-.1,"y",[0,2.3,.2],1.1,i-.15],[["\u{1F4F7}\u274C AUNQUE SEA SIN C\xC1MARA"],i-.4,"w",[0,2.3,.2],2,1]],x:(s,o)=>{he(s,{flip:!0,lamp:0});let r=_e(s,o[0]);return a=>r(a)}}});pt(dt(197),(n,t)=>{let e=O(t,"madrugada"),i=O(t,"quita");return{...ce,ambo:{night:!1},look:Rs.amanecer,A:[fi({x:-.6,z:-1.8,eyes:[[0,"look"],[i,"happy"]],pose:(s,o)=>o>i?s.pose({armL:[150,30],armR:[150,30]}):s.pose()})],cam:[[.6,1.9,3.6],[-.7,1.8,-2.4],[.3,1.85,3],[-.8,1.9,-2.5]],range:2.4,L:[[["\u{1F550} MEJOR ANTES DE LAS 2:00"],e-.3,"w",[-.3,3.25,-2.4],2,i-.15],[["\u{1F996} ADI\xD3S, P\xD3STER"],i-.1,"y",[-.3,3.25,-2.4],1.4,1]],x:s=>{let{d:o}=he(s,{flip:!0,lamp:0});return r=>{let a=Rn(i+.5,i+1.4,r);o.position.set(-1+a*.4,2.45-a*.3,-2.9+a*.7),o.rotation.z=Math.PI*(1-a)}}}});function Dy(n){n.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;(Array.isArray(e)?e:e?[e]:[]).forEach(i=>{for(let s in i){let o=i[s];o&&o.isTexture&&o.dispose()}i.dispose()}),t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.film=(async()=>{await Promise.all(["900 40px Fraunces","700 40px Caveat","700 40px Inter","800 40px Inter","600 40px Inter","700 40px 'IBM Plex Mono'","600 40px 'IBM Plex Mono'"].map(o=>document.fonts.load(o))).catch(()=>{});let n=new xa(document.getElementById("film3d")),t=-1,e=null,i=o=>{let r=hr.findIndex(([,a,l])=>o>=a&&o<l);return r<0&&(r=hr.length-1),r},s=n.render.bind(n);n.render=o=>{let r=i(o);if(r!==t){e&&(Dy(e.scene),n.r.renderLists.dispose()),window.__srv=1+r*7919;let[a,l,c]=hr[r];e=a(l,c),n.shots=[e],t=r}s(o)},window.addEventListener("hf-seek",o=>n.render(o.detail.time)),n.render(0)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

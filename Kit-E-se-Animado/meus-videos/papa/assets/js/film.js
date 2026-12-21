var __srv=1;function __sr(){__srv=(__srv*16807)%2147483647;return __srv/2147483647}function __noRaf(){return 0}function __noCaf(){}
(()=>{var v0="170";var _u=0,Td=1,bu=2;var Dh=1,M0=2,Mi=3,$i=0,an=1,yt=2,li=0,Zi=1,bn=2,vd=3,Md=4,wu=5,ys=100,Ru=101,Cu=102,Fu=103,Pu=104,Iu=200,Du=201,Lu=202,xu=203,Kl=204,Ql=205,Hu=206,Bu=207,Uu=208,Nu=209,Ou=210,zu=211,ku=212,Gu=213,Vu=214,jl=0,ec=1,tc=2,ho=3,nc=4,ic=5,sc=6,oc=7,Lh=0,Wu=1,Xu=2,ci=0,qu=1,Yu=2,Zu=3,$u=4,Ju=5,Ku=6,Qu=7;var xh=300,fo=301,uo=302,rc=303,ac=304,Ha=306,zt=1e3,Ts=1001,lc=1002,On=1003,ju=1004;var Sr=1005;var ri=1006,ml=1007;var vs=1008;var Ri=1009,Hh=1010,Bh=1011,Qo=1012,S0=1013,Ci=1014,ai=1015,Fn=1016,_0=1017,b0=1018,po=1020,Uh=35902,Nh=1021,Oh=1022,ei=1023,zh=1024,kh=1025,ao=1026,mo=1027,w0=1028,R0=1029,Gh=1030,C0=1031;var F0=1033,ea=33776,ta=33777,na=33778,ia=33779,cc=35840,dc=35841,hc=35842,fc=35843,uc=36196,pc=37492,mc=37496,gc=37808,Ec=37809,yc=37810,Ac=37811,Tc=37812,vc=37813,Mc=37814,Sc=37815,_c=37816,bc=37817,wc=37818,Rc=37819,Cc=37820,Fc=37821,sa=36492,Pc=36494,Ic=36495,Vh=36283,Dc=36284,Lc=36285,xc=36286;var oa=2300,Hc=2301,gl=2302,Sd=2400,_d=2401,bd=2402;var ep=3200,So=3201;var Wh=0,tp=1,qi="",Ot="srgb",ts="srgb-linear",Ba="linear",Rt="srgb";var zs=7680;var wd=519,np=512,ip=513,sp=514,Xh=515,op=516,rp=517,ap=518,lp=519,Bc=35044;var Rd="300 es",_i=2e3,ra=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,aa=180/Math.PI;function bi(){let n=__sr()*4294967295|0,e=__sr()*4294967295|0,t=__sr()*4294967295|0,i=__sr()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function Tn(n,e,t){return Math.max(e,Math.min(t,n))}function cp(n,e){return(n%e+e)%e}function yl(n,e,t){return(1-t)*n+t*e}function oi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=__sr(),this.y=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,s,o,r,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c)}set(e,t,i,s,o,r,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],p=i[5],g=i[8],E=s[0],m=s[3],u=s[6],T=s[1],M=s[4],y=s[7],D=s[2],C=s[5],R=s[8];return o[0]=r*E+a*T+l*D,o[3]=r*m+a*M+l*C,o[6]=r*u+a*y+l*R,o[1]=c*E+d*T+h*D,o[4]=c*m+d*M+h*C,o[7]=c*u+d*y+h*R,o[2]=f*E+p*T+g*D,o[5]=f*m+p*M+g*C,o[8]=f*u+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*r-a*c,f=a*l-d*o,p=c*o-r*l,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return e[0]=h*E,e[1]=(s*c-d*i)*E,e[2]=(a*i-s*r)*E,e[3]=f*E,e[4]=(d*t-s*l)*E,e[5]=(s*o-a*t)*E,e[6]=p*E,e[7]=(i*l-c*t)*E,e[8]=(r*t-i*o)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Al.makeScale(e,t)),this}rotate(e){return this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Al=new Qe;function qh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function la(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dp(){let n=la("canvas");return n.style.display="block",n}var Cd={};function qo(n){n in Cd||(Cd[n]=!0,console.warn(n))}function hp(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function fp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function up(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Et={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Rt&&(n.r=wi(n.r),n.g=wi(n.g),n.b=wi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Rt&&(n.r=lo(n.r),n.g=lo(n.g),n.b=lo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===qi?Ba:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fd=[.64,.33,.3,.6,.15,.06],Pd=[.2126,.7152,.0722],Id=[.3127,.329],Dd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[ts]:{primaries:Fd,whitePoint:Id,transfer:Ba,toXYZ:Dd,fromXYZ:Ld,luminanceCoefficients:Pd,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:Fd,whitePoint:Id,transfer:Rt,toXYZ:Dd,fromXYZ:Ld,luminanceCoefficients:Pd,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});var ks,Uc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ks===void 0&&(ks=la("canvas")),ks.width=e.width,ks.height=e.height;let i=ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=wi(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wi(t[i]/255)*255):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Tl(s[r].image)):o.push(Tl(s[r]))}else o=Tl(s);i.url=o}return t||(e.images[this.uuid]=i),i}};function Tl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mp=0,Cn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ts,s=Ts,o=ri,r=vs,a=ei,l=Ri,c=n.DEFAULT_ANISOTROPY,d=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=bi(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zt:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zt:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=xh;Cn.DEFAULT_ANISOTROPY=1;var Ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],g=l[9],E=l[2],m=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-E)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+E)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(p+1)/2,D=(u+1)/2,C=(d+f)/4,R=(h+E)/4,P=(g+m)/4;return M>y&&M>D?M<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(M),s=C/i,o=R/i):y>D?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=C/s,o=P/s):D<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),i=R/o,s=P/o),this.set(i,s,o,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-E)*(h-E)+(f-d)*(f-d));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-E)/T,this.z=(f-d)/T,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this.w=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends Ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Nc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},da=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],f=o[r+0],p=o[r+1],g=o[r+2],E=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=E;return}if(h!==E||l!==f||c!==p||d!==g){let m=1-a,u=l*f+c*p+d*g+h*E,T=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let D=Math.sqrt(M),C=Math.atan2(D,u*T);m=Math.sin(m*C)/D,a=Math.sin(a*C)/D}let y=a*T;if(l=l*m+f*y,c=c*m+p*y,d=d*m+g*y,h=h*m+E*y,m===1-a){let D=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=D,c*=D,d*=D,h*=D}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],f=o[r+1],p=o[r+2],g=o[r+3];return e[t]=a*g+d*h+l*p-c*f,e[t+1]=l*g+d*f+c*h-a*p,e[t+2]=c*g+d*p+a*f-l*h,e[t+3]=d*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),f=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"YZX":this._x=f*d*h+c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h-f*p*g;break;case"XZY":this._x=f*d*h-c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+i*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=r*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=o*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*__sr(),t=2*Math.PI*__sr(),i=__sr(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*i),d=2*(a*t-o*s),h=2*(o*i-r*t);return this.x=t+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this}randomDirection(){let e=__sr()*Math.PI*2,t=__sr()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new I,xd=new Ki,Fi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Kn):Kn.fromBufferAttribute(o,r),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_r.copy(i.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),br.subVectors(this.max,Bo),Gs.subVectors(e.a,Bo),Vs.subVectors(e.b,Bo),Ws.subVectors(e.c,Bo),zi.subVectors(Vs,Gs),ki.subVectors(Ws,Vs),hs.subVectors(Gs,Ws);let t=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-hs.z,hs.y,zi.z,0,-zi.x,ki.z,0,-ki.x,hs.z,0,-hs.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-hs.y,hs.x,0];return!Ml(t,Gs,Vs,Ws,br)||(t=[1,0,0,0,1,0,0,0,1],!Ml(t,Gs,Vs,Ws,br))?!1:(wr.crossVectors(zi,ki),t=[wr.x,wr.y,wr.z],Ml(t,Gs,Vs,Ws,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ei=[new I,new I,new I,new I,new I,new I,new I,new I],Kn=new I,_r=new Fi,Gs=new I,Vs=new I,Ws=new I,zi=new I,ki=new I,hs=new I,Bo=new I,br=new I,wr=new I,fs=new I;function Ml(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){fs.fromArray(n,o);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),d=i.dot(fs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var gp=new Fi,Uo=new I,Sl=new I,Qi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gp.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Uo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Sl)),this.expandByPoint(Uo.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new I,_l=new I,Rr=new I,Gi=new I,bl=new I,Cr=new I,wl=new I,ha=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_l.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(_l);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Rr),a=Gi.dot(this.direction),l=-Gi.dot(Rr),c=Gi.lengthSq(),d=Math.abs(1-r*r),h,f,p,g;if(d>0)if(h=r*l-a,f=r*a-l,g=o*d,h>=0)if(f>=-g)if(f<=g){let E=1/d;h*=E,f*=E,p=h*(h+r*f+2*a)+f*(r*h+f+2*l)+c}else f=o,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f=-o,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-r*o+a)),f=h>0?-o:Math.min(Math.max(-o,-l),o),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-o,-l),o),p=f*(f+2*l)+c):(h=Math.max(0,-(r*o+a)),f=h>0?o:Math.min(Math.max(-o,-l),o),p=-h*h+f*(f+2*l)+c);else f=r>0?-o:o,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(_l).addScaledVector(Rr,f),p}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(o=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(o=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,s,o){bl.subVectors(t,e),Cr.subVectors(i,e),wl.crossVectors(bl,Cr);let r=this.direction.dot(wl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Gi.subVectors(this.origin,e);let l=a*this.direction.dot(Cr.crossVectors(Gi,Cr));if(l<0)return null;let c=a*this.direction.dot(bl.cross(Gi));if(c<0||l+c>r)return null;let d=-a*Gi.dot(wl);return d<0?null:this.at(d/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class n{constructor(e,t,i,s,o,r,a,l,c,d,h,f,p,g,E,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c,d,h,f,p,g,E,m)}set(e,t,i,s,o,r,a,l,c,d,h,f,p,g,E,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=o,u[5]=r,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=p,u[7]=g,u[11]=E,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),o=1/Xs.setFromMatrixColumn(e,1).length(),r=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){let f=r*d,p=r*h,g=a*d,E=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-E*c,t[9]=-a*l,t[2]=E-f*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*d,p=l*h,g=c*d,E=c*h;t[0]=f+E*a,t[4]=g*a-p,t[8]=r*c,t[1]=r*h,t[5]=r*d,t[9]=-a,t[2]=p*a-g,t[6]=E+f*a,t[10]=r*l}else if(e.order==="ZXY"){let f=l*d,p=l*h,g=c*d,E=c*h;t[0]=f-E*a,t[4]=-r*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=r*d,t[9]=E-f*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let f=r*d,p=r*h,g=a*d,E=a*h;t[0]=l*d,t[4]=g*c-p,t[8]=f*c+E,t[1]=l*h,t[5]=E*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,p=r*c,g=a*l,E=a*c;t[0]=l*d,t[4]=E-f*h,t[8]=g*h+p,t[1]=h,t[5]=r*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*h+g,t[10]=f-E*h}else if(e.order==="XZY"){let f=r*l,p=r*c,g=a*l,E=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=f*h+E,t[5]=r*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*d,t[10]=E*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ep,e,yp)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Vi.crossVectors(i,Un),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Vi.crossVectors(i,Un)),Vi.normalize(),Fr.crossVectors(Un,Vi),s[0]=Vi.x,s[4]=Fr.x,s[8]=Un.x,s[1]=Vi.y,s[5]=Fr.y,s[9]=Un.y,s[2]=Vi.z,s[6]=Fr.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],p=i[13],g=i[2],E=i[6],m=i[10],u=i[14],T=i[3],M=i[7],y=i[11],D=i[15],C=s[0],R=s[4],P=s[8],b=s[12],S=s[1],L=s[5],O=s[9],z=s[13],W=s[2],Q=s[6],Y=s[10],ce=s[14],q=s[3],Ae=s[7],be=s[11],Ue=s[15];return o[0]=r*C+a*S+l*W+c*q,o[4]=r*R+a*L+l*Q+c*Ae,o[8]=r*P+a*O+l*Y+c*be,o[12]=r*b+a*z+l*ce+c*Ue,o[1]=d*C+h*S+f*W+p*q,o[5]=d*R+h*L+f*Q+p*Ae,o[9]=d*P+h*O+f*Y+p*be,o[13]=d*b+h*z+f*ce+p*Ue,o[2]=g*C+E*S+m*W+u*q,o[6]=g*R+E*L+m*Q+u*Ae,o[10]=g*P+E*O+m*Y+u*be,o[14]=g*b+E*z+m*ce+u*Ue,o[3]=T*C+M*S+y*W+D*q,o[7]=T*R+M*L+y*Q+D*Ae,o[11]=T*P+M*O+y*Y+D*be,o[15]=T*b+M*z+y*ce+D*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],p=e[14],g=e[3],E=e[7],m=e[11],u=e[15];return g*(+o*l*h-s*c*h-o*a*f+i*c*f+s*a*p-i*l*p)+E*(+t*l*p-t*c*f+o*r*f-s*r*p+s*c*d-o*l*d)+m*(+t*c*h-t*a*p-o*r*h+i*r*p+o*a*d-i*c*d)+u*(-s*a*d-t*l*h+t*a*f+s*r*h-i*r*f+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],p=e[11],g=e[12],E=e[13],m=e[14],u=e[15],T=h*m*c-E*f*c+E*l*p-a*m*p-h*l*u+a*f*u,M=g*f*c-d*m*c-g*l*p+r*m*p+d*l*u-r*f*u,y=d*E*c-g*h*c+g*a*p-r*E*p-d*a*u+r*h*u,D=g*h*l-d*E*l-g*a*f+r*E*f+d*a*m-r*h*m,C=t*T+i*M+s*y+o*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=T*R,e[1]=(E*f*o-h*m*o-E*s*p+i*m*p+h*s*u-i*f*u)*R,e[2]=(a*m*o-E*l*o+E*s*c-i*m*c-a*s*u+i*l*u)*R,e[3]=(h*l*o-a*f*o-h*s*c+i*f*c+a*s*p-i*l*p)*R,e[4]=M*R,e[5]=(d*m*o-g*f*o+g*s*p-t*m*p-d*s*u+t*f*u)*R,e[6]=(g*l*o-r*m*o-g*s*c+t*m*c+r*s*u-t*l*u)*R,e[7]=(r*f*o-d*l*o+d*s*c-t*f*c-r*s*p+t*l*p)*R,e[8]=y*R,e[9]=(g*h*o-d*E*o-g*i*p+t*E*p+d*i*u-t*h*u)*R,e[10]=(r*E*o-g*a*o+g*i*c-t*E*c-r*i*u+t*a*u)*R,e[11]=(d*a*o-r*h*o-d*i*c+t*h*c+r*i*p-t*a*p)*R,e[12]=D*R,e[13]=(d*E*s-g*h*s+g*i*f-t*E*f-d*i*m+t*h*m)*R,e[14]=(g*a*s-r*E*s-g*i*l+t*E*l+r*i*m-t*a*m)*R,e[15]=(r*h*s-d*a*s+d*i*l-t*h*l-r*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,d=r+r,h=a+a,f=o*c,p=o*d,g=o*h,E=r*d,m=r*h,u=a*h,T=l*c,M=l*d,y=l*h,D=i.x,C=i.y,R=i.z;return s[0]=(1-(E+u))*D,s[1]=(p+y)*D,s[2]=(g-M)*D,s[3]=0,s[4]=(p-y)*C,s[5]=(1-(f+u))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(g+M)*R,s[9]=(m-T)*R,s[10]=(1-(f+E))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,o=Xs.set(s[0],s[1],s[2]).length(),r=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let c=1/o,d=1/r,h=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=d,Qn.elements[5]*=d,Qn.elements[6]*=d,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=o,i.y=r,i.z=a,this}makePerspective(e,t,i,s,o,r,a=_i){let l=this.elements,c=2*o/(t-e),d=2*o/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,g;if(a===_i)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===ra)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=_i){let l=this.elements,c=1/(t-e),d=1/(i-s),h=1/(r-o),f=(t+e)*c,p=(i+s)*d,g,E;if(a===_i)g=(r+o)*h,E=-2*h;else if(a===ra)g=o*h,E=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=E,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Xs=new I,Qn=new Pt,Ep=new I(0,0,0),yp=new I(1,1,1),Vi=new I,Fr=new I,Un=new I,Hd=new Pt,Bd=new Ki,di=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Tn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,Ud=new I,qs=new Ki,Ai=new Pt,Pr=new I,No=new I,Tp=new I,vp=new Ki,Nd=new I(1,0,0),Od=new I(0,1,0),zd=new I(0,0,1),kd={type:"added"},Mp={type:"removed"},Ys={type:"childadded",child:null},Rl={type:"childremoved",child:null},Jt=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new di,i=new Ki,s=new I(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Qe}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(zd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pr.copy(e):Pr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(No,Pr,this.up):Ai.lookAt(Pr,No,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Ai),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mp),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),h=r(e.shapes),f=r(e.skeletons),p=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new I(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new I,Ti=new I,Cl=new I,vi=new I,Zs=new I,$s=new I,Gd=new I,Fl=new I,Pl=new I,Il=new I,Dl=new Ft,Ll=new Ft,xl=new Ft,Yi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){jn.subVectors(s,t),Ti.subVectors(i,t),Cl.subVectors(e,t);let r=jn.dot(jn),a=jn.dot(Ti),l=jn.dot(Cl),c=Ti.dot(Ti),d=Ti.dot(Cl),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;let f=1/h,p=(c*l-a*d)*f,g=(r*d-a*l)*f;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,vi.x),l.addScaledVector(r,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return Dl.setScalar(0),Ll.setScalar(0),xl.setScalar(0),Dl.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,i),xl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Dl,o.x),r.addScaledVector(Ll,o.y),r.addScaledVector(xl,o.z),r}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Ti.subVectors(e,t),jn.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),jn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;Zs.subVectors(s,i),$s.subVectors(o,i),Fl.subVectors(e,i);let l=Zs.dot(Fl),c=$s.dot(Fl);if(l<=0&&c<=0)return t.copy(i);Pl.subVectors(e,s);let d=Zs.dot(Pl),h=$s.dot(Pl);if(d>=0&&h<=d)return t.copy(s);let f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),t.copy(i).addScaledVector(Zs,r);Il.subVectors(e,o);let p=Zs.dot(Il),g=$s.dot(Il);if(g>=0&&p<=g)return t.copy(o);let E=p*c-l*g;if(E<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector($s,a);let m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return Gd.subVectors(o,s),a=(h-d)/(h-d+(p-g)),t.copy(s).addScaledVector(Gd,a);let u=1/(m+E+f);return r=E*u,a=f*u,t.copy(i).addScaledVector(Zs,r).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Hl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var j=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=cp(e,1),t=Tn(t,0,1),i=Tn(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=Hl(r,o,e+1/3),this.g=Hl(r,o,e),this.b=Hl(r,o,e-1/3)}return Et.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=Yh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Et.fromWorkingColorSpace(An.copy(this),e),Math.round(Tn(An.r*255,0,255))*65536+Math.round(Tn(An.g*255,0,255))*256+Math.round(Tn(An.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(An.copy(this),t);let i=An.r,s=An.g,o=An.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,d=(a+r)/2;if(a===r)l=0,c=0;else{let h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Ot){Et.fromWorkingColorSpace(An.copy(this),e);let t=An.r,i=An.g,s=An.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Ir);let i=yl(Wi.h,Ir.h,t),s=yl(Wi.s,Ir.s,t),o=yl(Wi.l,Ir.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new j;j.NAMES=Yh;var Sp=0,Pi=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=bi(),this.name="",this.blending=Zi,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Ql,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ql&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xe=class extends Pi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new I,Dr=new oe,en=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array),o=Ct(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bc&&(e.usage=this.usage),e}};var ua=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var pa=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}},_p=0,Xn=new Pt,Bl=new Jt,Js=new I,Nn=new Fi,Oo=new Fi,rn=new I,Wt=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?pa:ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Qe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new lt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Nn.min,Oo.min),Nn.expandByPoint(rn),rn.addVectors(Nn.max,Oo.max),Nn.expandByPoint(rn)):(Nn.expandByPoint(Oo.min),Nn.expandByPoint(Oo.max))}Nn.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)rn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)rn.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),rn.add(Js)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new I,l[P]=new I;let c=new I,d=new I,h=new I,f=new oe,p=new oe,g=new oe,E=new I,m=new I;function u(P,b,S){c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),f.fromBufferAttribute(o,P),p.fromBufferAttribute(o,b),g.fromBufferAttribute(o,S),d.sub(c),h.sub(c),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(E.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(L),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(L),a[P].add(E),a[b].add(E),a[S].add(E),l[P].add(m),l[b].add(m),l[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,b=T.length;P<b;++P){let S=T[P],L=S.start,O=S.count;for(let z=L,W=L+O;z<W;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new I,y=new I,D=new I,C=new I;function R(P){D.fromBufferAttribute(s,P),C.copy(D);let b=a[P];M.copy(b),M.sub(D.multiplyScalar(D.dot(b))).normalize(),y.crossVectors(C,b);let L=y.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,b=T.length;P<b;++P){let S=T[P],L=S.start,O=S.count;for(let z=L,W=L+O;z<W;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new I,o=new I,r=new I,a=new I,l=new I,c=new I,d=new I,h=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),E=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,E),r.fromBufferAttribute(t,m),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,m),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d),p=0,g=0;for(let E=0,m=l.length;E<m;E++){a.isInterleavedBufferAttribute?p=l[E]*a.data.stride+a.offset:p=l[E]*d;for(let u=0;u<d;u++)f[g++]=c[p++]}return new en(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){let f=c[d],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let o=e.morphAttributes;for(let c in o){let d=[],h=o[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,d=r.length;c<d;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Pt,us=new ha,Lr=new Qi,Wd=new I,xr=new I,Hr=new I,Br=new I,Ul=new I,Ur=new I,Xd=new I,Nr=new I,x=class extends Jt{constructor(e=new Wt,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){Ur.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let d=a[l],h=o[l];d!==0&&(Ul.fromBufferAttribute(h,e),r?Ur.addScaledVector(Ul,d):Ur.addScaledVector(Ul.sub(t),d))}t.add(Ur)}return t}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(o),us.copy(e.ray).recast(e.near),!(Lr.containsPoint(us.origin)===!1&&(us.intersectSphere(Lr,Wd)===null||us.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Vd.copy(o).invert(),us.copy(e.ray).applyMatrix4(Vd),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,E=f.length;g<E;g++){let m=f[g],u=r[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,D=M;y<D;y+=3){let C=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Or(this,u,e,i,c,d,h,C,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(a.count,p.start+p.count);for(let m=g,u=E;m<u;m+=3){let T=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Or(this,r,e,i,c,d,h,T,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,E=f.length;g<E;g++){let m=f[g],u=r[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,D=M;y<D;y+=3){let C=y,R=y+1,P=y+2;s=Or(this,u,e,i,c,d,h,C,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(l.count,p.start+p.count);for(let m=g,u=E;m<u;m+=3){let T=m,M=m+1,y=m+2;s=Or(this,r,e,i,c,d,h,T,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bp(n,e,t,i,s,o,r,a){let l;if(e.side===an?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===$i,a),l===null)return null;Nr.copy(a),Nr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:n}}function Or(n,e,t,i,s,o,r,a,l,c){n.getVertexPosition(a,xr),n.getVertexPosition(l,Hr),n.getVertexPosition(c,Br);let d=bp(n,e,t,i,xr,Hr,Br,Xd);if(d){let h=new I;Yi.getBarycoord(Xd,xr,Hr,Br,h),s&&(d.uv=Yi.getInterpolatedAttribute(s,a,l,c,h,new oe)),o&&(d.uv1=Yi.getInterpolatedAttribute(o,a,l,c,h,new oe)),r&&(d.normal=Yi.getInterpolatedAttribute(r,a,l,c,h,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};Yi.getNormal(xr,Hr,Br,f.normal),d.face=f,d.barycoord=h}return d}var wn=class n extends Wt{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],d=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(h,2));function g(E,m,u,T,M,y,D,C,R,P,b){let S=y/R,L=D/P,O=y/2,z=D/2,W=C/2,Q=R+1,Y=P+1,ce=0,q=0,Ae=new I;for(let be=0;be<Y;be++){let Ue=be*L-z;for(let ot=0;ot<Q;ot++){let It=ot*S-O;Ae[E]=It*T,Ae[m]=Ue*M,Ae[u]=W,c.push(Ae.x,Ae.y,Ae.z),Ae[E]=0,Ae[m]=0,Ae[u]=C>0?1:-1,d.push(Ae.x,Ae.y,Ae.z),h.push(ot/R),h.push(1-be/P),ce+=1}}for(let be=0;be<P;be++)for(let Ue=0;Ue<R;Ue++){let ot=f+Ue+Q*be,It=f+Ue+Q*(be+1),$=f+(Ue+1)+Q*(be+1),de=f+(Ue+1)+Q*be;l.push(ot,It,de),l.push(It,$,de),q+=6}a.addGroup(p,q,b),p+=q,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function go(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=go(n[t]);for(let s in i)e[s]=i[s]}return e}function wp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var _o={clone:go,merge:_n},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Pi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ma=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new I,qd=new oe,Yd=new oe,mn=class extends ma{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Yd),t.subVectors(Yd,qd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(El*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,Qs=1,zc=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ks,Qs,e,t);s.layers=this.layers,this.add(s);let o=new mn(Ks,Qs,e,t);o.layers=this.layers,this.add(o);let r=new mn(Ks,Qs,e,t);r.layers=this.layers,this.add(r);let a=new mn(Ks,Qs,e,t);a.layers=this.layers,this.add(a);let l=new mn(Ks,Qs,e,t);l.layers=this.layers,this.add(l);let c=new mn(Ks,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ga=class extends Cn{constructor(e,t,i,s,o,r,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:fo,super(e,t,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kc=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ga(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),o=new cn({name:"CubemapFromEquirect",uniforms:go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:li});o.uniforms.tEquirect.value=t;let r=new x(s,o),a=t.minFilter;return t.minFilter===vs&&(t.minFilter=ri),new zc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},Nl=new I,Fp=new I,Pp=new Qe,Si=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nl.subVectors(i,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pp.getNormalMatrix(e),s=this.coplanarPoint(Nl).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Qi,zr=new I,jo=class{constructor(e=new Si,t=new Si,i=new Si,s=new Si,o=new Si,r=new Si){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i){let i=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],f=s[7],p=s[8],g=s[9],E=s[10],m=s[11],u=s[12],T=s[13],M=s[14],y=s[15];if(i[0].setComponents(l-o,f-c,m-p,y-u).normalize(),i[1].setComponents(l+o,f+c,m+p,y+u).normalize(),i[2].setComponents(l+r,f+d,m+g,y+T).normalize(),i[3].setComponents(l-r,f-d,m-g,y-T).normalize(),i[4].setComponents(l-a,f-h,m-E,y-M).normalize(),t===_i)i[5].setComponents(l+a,f+h,m+E,y+M).normalize();else if(t===ra)i[5].setComponents(a,h,E,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zr.x=s.normal.x>0?e.max.x:e.min.x,zr.y=s.normal.y>0?e.max.y:e.min.y,zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $h(){let n=null,e=!1,t=null,i=null;function s(o,r){t(o,r),i=n.__noRaf(s)}return{start:function(){e!==!0&&t!==null&&(i=n.__noRaf(s),e=!0)},stop:function(){n.__noCaf(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Ip(n){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],E=h[p];E.start<=g.start+g.count+1?g.count=Math.max(g.count,E.start+E.count-g.start):(++f,h[f]=E)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let E=h[p];n.bufferSubData(c,E.start*d.BYTES_PER_ELEMENT,d,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var ne=class n extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=e/a,f=t/l,p=[],g=[],E=[],m=[];for(let u=0;u<d;u++){let T=u*f-r;for(let M=0;M<c;M++){let y=M*h-o;g.push(y,-T,0),E.push(0,0,1),m.push(M/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<a;T++){let M=T+c*u,y=T+c*(u+1),D=T+1+c*(u+1),C=T+1+c*u;p.push(M,y,C),p.push(y,D,C)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(E,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t1=`#define PI 3.141592653589793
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
} // validated`,n1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i1=`vec3 transformedNormal = objectNormal;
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
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l1="gl_FragColor = linearToOutputTexel( gl_FragColor );",c1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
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
}`,T1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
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
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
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
#endif`,P1=`struct PhysicalMaterial {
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
}`,I1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k1=`#if defined( USE_POINTS_UV )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e2=`#ifdef USE_NORMALMAP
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
#endif`,t2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g2=`float getShadowMask() {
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
}`,E2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y2=`#ifdef USE_SKINNING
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
#endif`,A2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T2=`#ifdef USE_SKINNING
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
#endif`,v2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D2=`uniform sampler2D t2D;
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`#include <common>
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
}`,N2=`#if DEPTH_PACKING == 3200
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
}`,O2=`#define DISTANCE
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
}`,z2=`#define DISTANCE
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#define LAMBERT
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
}`,Z2=`#define LAMBERT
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
}`,$2=`#define MATCAP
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
}`,J2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,Q2=`#define NORMAL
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
}`,j2=`#define PHONG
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
}`,em=`#define PHONG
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
}`,tm=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,om=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Dp,alphahash_pars_fragment:Lp,alphamap_fragment:xp,alphamap_pars_fragment:Hp,alphatest_fragment:Bp,alphatest_pars_fragment:Up,aomap_fragment:Np,aomap_pars_fragment:Op,batching_pars_vertex:zp,batching_vertex:kp,begin_vertex:Gp,beginnormal_vertex:Vp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Jp,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:jp,color_vertex:e1,common:t1,cube_uv_reflection_fragment:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:s1,displacementmap_vertex:o1,emissivemap_fragment:r1,emissivemap_pars_fragment:a1,colorspace_fragment:l1,colorspace_pars_fragment:c1,envmap_fragment:d1,envmap_common_pars_fragment:h1,envmap_pars_fragment:f1,envmap_pars_vertex:u1,envmap_physical_pars_fragment:_1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:E1,fog_pars_fragment:y1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:T1,lights_lambert_fragment:v1,lights_lambert_pars_fragment:M1,lights_pars_begin:S1,lights_toon_fragment:b1,lights_toon_pars_fragment:w1,lights_phong_fragment:R1,lights_phong_pars_fragment:C1,lights_physical_fragment:F1,lights_physical_pars_fragment:P1,lights_fragment_begin:I1,lights_fragment_maps:D1,lights_fragment_end:L1,logdepthbuf_fragment:x1,logdepthbuf_pars_fragment:H1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:U1,map_fragment:N1,map_pars_fragment:O1,map_particle_fragment:z1,map_particle_pars_fragment:k1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:V1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:q1,morphtarget_pars_vertex:Y1,morphtarget_vertex:Z1,normal_fragment_begin:$1,normal_fragment_maps:J1,normal_pars_fragment:K1,normal_pars_vertex:Q1,normal_vertex:j1,normalmap_pars_fragment:e2,clearcoat_normal_fragment_begin:t2,clearcoat_normal_fragment_maps:n2,clearcoat_pars_fragment:i2,iridescence_pars_fragment:s2,opaque_fragment:o2,packing:r2,premultiplied_alpha_fragment:a2,project_vertex:l2,dithering_fragment:c2,dithering_pars_fragment:d2,roughnessmap_fragment:h2,roughnessmap_pars_fragment:f2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:p2,shadowmap_vertex:m2,shadowmask_pars_fragment:g2,skinbase_vertex:E2,skinning_pars_vertex:y2,skinning_vertex:A2,skinnormal_vertex:T2,specularmap_fragment:v2,specularmap_pars_fragment:M2,tonemapping_fragment:S2,tonemapping_pars_fragment:_2,transmission_fragment:b2,transmission_pars_fragment:w2,uv_pars_fragment:R2,uv_pars_vertex:C2,uv_vertex:F2,worldpos_vertex:P2,background_vert:I2,background_frag:D2,backgroundCube_vert:L2,backgroundCube_frag:x2,cube_vert:H2,cube_frag:B2,depth_vert:U2,depth_frag:N2,distanceRGBA_vert:O2,distanceRGBA_frag:z2,equirect_vert:k2,equirect_frag:G2,linedashed_vert:V2,linedashed_frag:W2,meshbasic_vert:X2,meshbasic_frag:q2,meshlambert_vert:Y2,meshlambert_frag:Z2,meshmatcap_vert:$2,meshmatcap_frag:J2,meshnormal_vert:K2,meshnormal_frag:Q2,meshphong_vert:j2,meshphong_frag:em,meshphysical_vert:tm,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:om,points_frag:rm,shadow_vert:am,shadow_frag:lm,sprite_vert:cm,sprite_frag:dm},ge={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},si={basic:{uniforms:_n([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:_n([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new j(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:_n([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:_n([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:_n([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new j(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:_n([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:_n([ge.points,ge.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:_n([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:_n([ge.common,ge.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:_n([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:_n([ge.sprite,ge.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:_n([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:_n([ge.lights,ge.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};si.physical={uniforms:_n([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var kr={r:0,b:0,g:0},ms=new di,hm=new Pt;function fm(n,e,t,i,s,o,r){let a=new j(0),l=o===!0?0:1,c,d,h=null,f=0,p=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function E(T){let M=!1,y=g(T);y===null?u(a,l):y&&y.isColor&&(u(y,1),M=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===Ha)?(d===void 0&&(d=new x(new wn(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:go(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(D,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ms.copy(M.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(ms)),d.material.toneMapped=Et.getTransfer(y.colorSpace)!==Rt,(h!==y||f!==y.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,h=y,f=y.version,p=n.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new x(new ne(2,2),new cn({name:"BackgroundMaterial",uniforms:go(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Et.getTransfer(y.colorSpace)!==Rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,M){T.getRGB(kr,Zh(n)),i.buffers.color.setClear(kr.r,kr.g,kr.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(a,l)},render:E,addToRenderList:m}}function um(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),o=s,r=!1;function a(S,L,O,z,W){let Q=!1,Y=h(z,O,L);o!==Y&&(o=Y,c(o.object)),Q=p(S,z,O,W),Q&&g(S,z,O,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,y(S,L,O,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function d(S){return n.deleteVertexArray(S)}function h(S,L,O){let z=O.wireframe===!0,W=i[S.id];W===void 0&&(W={},i[S.id]=W);let Q=W[L.id];Q===void 0&&(Q={},W[L.id]=Q);let Y=Q[z];return Y===void 0&&(Y=f(l()),Q[z]=Y),Y}function f(S){let L=[],O=[],z=[];for(let W=0;W<t;W++)L[W]=0,O[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:S,attributes:{},index:null}}function p(S,L,O,z){let W=o.attributes,Q=L.attributes,Y=0,ce=O.getAttributes();for(let q in ce)if(ce[q].location>=0){let be=W[q],Ue=Q[q];if(Ue===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Ue=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Ue=S.instanceColor)),be===void 0||be.attribute!==Ue||Ue&&be.data!==Ue.data)return!0;Y++}return o.attributesNum!==Y||o.index!==z}function g(S,L,O,z){let W={},Q=L.attributes,Y=0,ce=O.getAttributes();for(let q in ce)if(ce[q].location>=0){let be=Q[q];be===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(be=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(be=S.instanceColor));let Ue={};Ue.attribute=be,be&&be.data&&(Ue.data=be.data),W[q]=Ue,Y++}o.attributes=W,o.attributesNum=Y,o.index=z}function E(){let S=o.newAttributes;for(let L=0,O=S.length;L<O;L++)S[L]=0}function m(S){u(S,0)}function u(S,L){let O=o.newAttributes,z=o.enabledAttributes,W=o.attributeDivisors;O[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),W[S]!==L&&(n.vertexAttribDivisor(S,L),W[S]=L)}function T(){let S=o.newAttributes,L=o.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==S[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function M(S,L,O,z,W,Q,Y){Y===!0?n.vertexAttribIPointer(S,L,O,W,Q):n.vertexAttribPointer(S,L,O,z,W,Q)}function y(S,L,O,z){E();let W=z.attributes,Q=O.getAttributes(),Y=L.defaultAttributeValues;for(let ce in Q){let q=Q[ce];if(q.location>=0){let Ae=W[ce];if(Ae===void 0&&(ce==="instanceMatrix"&&S.instanceMatrix&&(Ae=S.instanceMatrix),ce==="instanceColor"&&S.instanceColor&&(Ae=S.instanceColor)),Ae!==void 0){let be=Ae.normalized,Ue=Ae.itemSize,ot=e.get(Ae);if(ot===void 0)continue;let It=ot.buffer,$=ot.type,de=ot.bytesPerElement,De=$===n.INT||$===n.UNSIGNED_INT||Ae.gpuType===S0;if(Ae.isInterleavedBufferAttribute){let Te=Ae.data,We=Te.stride,$e=Ae.offset;if(Te.isInstancedInterleavedBuffer){for(let rt=0;rt<q.locationSize;rt++)u(q.location+rt,Te.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let rt=0;rt<q.locationSize;rt++)m(q.location+rt);n.bindBuffer(n.ARRAY_BUFFER,It);for(let rt=0;rt<q.locationSize;rt++)M(q.location+rt,Ue/q.locationSize,$,be,We*de,($e+Ue/q.locationSize*rt)*de,De)}else{if(Ae.isInstancedBufferAttribute){for(let Te=0;Te<q.locationSize;Te++)u(q.location+Te,Ae.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Te=0;Te<q.locationSize;Te++)m(q.location+Te);n.bindBuffer(n.ARRAY_BUFFER,It);for(let Te=0;Te<q.locationSize;Te++)M(q.location+Te,Ue/q.locationSize,$,be,Ue*de,Ue/q.locationSize*Te*de,De)}}else if(Y!==void 0){let be=Y[ce];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(q.location,be);break;case 3:n.vertexAttrib3fv(q.location,be);break;case 4:n.vertexAttrib4fv(q.location,be);break;default:n.vertexAttrib1fv(q.location,be)}}}}T()}function D(){P();for(let S in i){let L=i[S];for(let O in L){let z=L[O];for(let W in z)d(z[W].object),delete z[W];delete L[O]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let O in L){let z=L[O];for(let W in z)d(z[W].object),delete z[W];delete L[O]}delete i[S.id]}function R(S){for(let L in i){let O=i[L];if(O[S.id]===void 0)continue;let z=O[S.id];for(let W in z)d(z[W].object),delete z[W];delete O[S.id]}}function P(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:E,enableAttribute:m,disableUnusedAttributes:T}}function pm(n,e,t){let i;function s(c){i=c}function o(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),t.update(d,i,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];t.update(p,i,1)}function l(c,d,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let g=0;for(let E=0;E<h;E++)g+=d[E]*f[E];t.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mm(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ai&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:E,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:D,maxSamples:C}}function gm(n){let e=this,t=null,i=0,s=!1,o=!1,r=new Si,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,E=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!s||g===null||g.length===0||o&&!m)o?d(null):c();else{let T=o?0:i,M=T*4,y=u.clippingState||null;l.value=y,y=d(g,f,M,p);for(let D=0;D!==M;++D)y[D]=t[D];u.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,p,g){let E=h!==null?h.length:0,m=null;if(E!==0){if(m=l.value,g!==!0||m===null){let u=p+E*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,y=p;M!==E;++M,y+=4)r.copy(h[M]).applyMatrix4(T,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}function Em(n){let e=new WeakMap;function t(r,a){return a===rc?r.mapping=fo:a===ac&&(r.mapping=uo),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===rc||a===ac)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new kc(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var Eo=class extends ma{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oo=4,Zd=[.125,.215,.35,.446,.526,.582],As=20,Ol=new Eo,$d=new j,zl=null,kl=0,Gl=0,Vl=!1,Es=(1+Math.sqrt(5))/2,js=1/Es,Jd=[new I(-Es,js,0),new I(Es,js,0),new I(-js,0,Es),new I(js,0,Es),new I(0,Es,-js),new I(0,Es,js),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,kl,Gl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,Gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fo||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Fn,format:ei,colorSpace:ts,depthBuffer:!1},s=Kd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ym(o)),this._blurMaterial=Am(o,e,t)}return s}_compileMaterial(e){let t=new x(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,i,s){let a=new mn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor($d),d.toneMapping=ci,d.autoClear=!1;let p=new Xe({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new x(new wn,p),E=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,E=!0):(p.color.copy($d),E=!0);for(let u=0;u<6;u++){let T=u%3;T===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):T===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let M=this._cubeSize;Gr(s,T*M,u>2?M:0,M,M),d.setRenderTarget(s),E&&d.render(g,a),d.render(e,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fo||e.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qd());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new x(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Gr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Ol)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Jd[(s-o-1)%Jd.length];this._blur(e,o-1,o,r,a)}t.autoClear=i}_blur(e,t,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",o),this._halfBlur(r,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new x(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*As-1),E=o/g,m=isFinite(o)?1+Math.floor(d*E):As;m>As&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let u=[],T=0;for(let R=0;R<As;++R){let P=R/E,b=Math.exp(-P*P/2);u.push(b),R===0?T+=b:R<m&&(T+=2*b)}for(let R=0;R<u.length;R++)u[R]=u[R]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let y=this._sizeLods[s],D=3*y*(s>M-oo?s-M+oo:0),C=4*(this._cubeSize-y);Gr(t,D,C,3*y,2*y),l.setRenderTarget(t),l.render(h,Ol)}};function ym(n){let e=[],t=[],i=[],s=n,o=n-oo+1+Zd.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let l=1/a;r>n-oo?l=Zd[r-n+oo-1]:r===0&&(l=0),i.push(l);let c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,E=3,m=2,u=1,T=new Float32Array(E*g*p),M=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,P=C>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];T.set(b,E*g*C),M.set(f,m*g*C);let S=[C,C,C,C,C,C];y.set(S,u*g*C)}let D=new Wt;D.setAttribute("position",new en(T,E)),D.setAttribute("uv",new en(M,m)),D.setAttribute("faceIndex",new en(y,u)),e.push(D),s>oo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Kd(n,e,t){let i=new ln(n,e,t);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Am(n,e,t){let i=new Float32Array(As),s=new I(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:P0(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Qd(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:P0(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function jd(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:P0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function P0(){return`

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
	`}function Tm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===rc||l===ac,d=l===fo||l===uo;if(c||d){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ea(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new Ea(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function vm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mm(n,e,t,i){let s={},o=new WeakMap;function r(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let E=f.morphAttributes[g];for(let m=0,u=E.length;m<u;m++)e.remove(E[m])}f.removeEventListener("dispose",r),delete s[f.id];let p=o.get(f);p&&(e.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let E=p[g];for(let m=0,u=E.length;m<u;m++)e.update(E[m],n.ARRAY_BUFFER)}}function c(h){let f=[],p=h.index,g=h.attributes.position,E=0;if(p!==null){let T=p.array;E=p.version;for(let M=0,y=T.length;M<y;M+=3){let D=T[M+0],C=T[M+1],R=T[M+2];f.push(D,C,C,R,R,D)}}else if(g!==void 0){let T=g.array;E=g.version;for(let M=0,y=T.length/3-1;M<y;M+=3){let D=M+0,C=M+1,R=M+2;f.push(D,C,C,R,R,D)}}else return;let m=new(qh(f)?pa:ua)(f,1);m.version=E;let u=o.get(h);u&&e.remove(u),o.set(h,m)}function d(h){let f=o.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Sm(n,e,t){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,p){n.drawElements(i,p,o,f*r),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,f*r,g),t.update(p,i,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,i,1)}function h(f,p,g,E){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],E[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,E,0,g);let u=0;for(let T=0;T<g;T++)u+=p[T]*E[T];t.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function _m(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function bm(n,e,t){let i=new WeakMap,s=new Ft;function o(r,a,l){let c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),E===!0&&(M=3);let y=a.attributes.position.count*M,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*D*4*h),R=new da(C,y,D,h);R.type=ai,R.needsUpdate=!0;let P=M*4;for(let S=0;S<h;S++){let L=m[S],O=u[S],z=T[S],W=y*D*4*S;for(let Q=0;Q<L.count;Q++){let Y=Q*P;p===!0&&(s.fromBufferAttribute(L,Q),C[W+Y+0]=s.x,C[W+Y+1]=s.y,C[W+Y+2]=s.z,C[W+Y+3]=0),g===!0&&(s.fromBufferAttribute(O,Q),C[W+Y+4]=s.x,C[W+Y+5]=s.y,C[W+Y+6]=s.z,C[W+Y+7]=0),E===!0&&(s.fromBufferAttribute(z,Q),C[W+Y+8]=s.x,C[W+Y+9]=s.y,C[W+Y+10]=s.z,C[W+Y+11]=z.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new oe(y,D)},i.set(a,f),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let E=0;E<c.length;E++)p+=c[E];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function wm(n,e,t,i){let s=new WeakMap;function o(l){let c=i.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var yo=class extends Cn{constructor(e,t,i,s,o,r,a,l,c,d=ao){if(d!==ao&&d!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===ao&&(i=Ci),i===void 0&&d===mo&&(i=po),super(null,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jh=new Cn,eh=new yo(1,1),Kh=new da,Qh=new Oc,jh=new ga,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),oh=new Float32Array(4);function bo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=th[s];if(o===void 0&&(o=new Float32Array(s),th[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ua(n,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Rm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Fm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Pm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Im(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;oh.set(i),n.uniformMatrix2fv(this.addr,!1,oh),nn(t,i)}}function Dm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;sh.set(i),n.uniformMatrix3fv(this.addr,!1,sh),nn(t,i)}}function Lm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;ih.set(i),n.uniformMatrix4fv(this.addr,!1,ih),nn(t,i)}}function xm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function Bm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function Um(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function Nm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Om(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function zm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function Gm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(eh.compareFunction=Xh,o=eh):o=Jh,t.setTexture2D(e||o,s)}function Vm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Qh,s)}function Wm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||jh,s)}function Xm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kh,s)}function qm(n){switch(n){case 5126:return Rm;case 35664:return Cm;case 35665:return Fm;case 35666:return Pm;case 35674:return Im;case 35675:return Dm;case 35676:return Lm;case 5124:case 35670:return xm;case 35667:case 35671:return Hm;case 35668:case 35672:return Bm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Om;case 36295:return zm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}function Ym(n,e){n.uniform1fv(this.addr,e)}function Zm(n,e){let t=bo(e,this.size,2);n.uniform2fv(this.addr,t)}function $m(n,e){let t=bo(e,this.size,3);n.uniform3fv(this.addr,t)}function Jm(n,e){let t=bo(e,this.size,4);n.uniform4fv(this.addr,t)}function Km(n,e){let t=bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qm(n,e){let t=bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jm(n,e){let t=bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function eg(n,e){n.uniform1iv(this.addr,e)}function tg(n,e){n.uniform2iv(this.addr,e)}function ng(n,e){n.uniform3iv(this.addr,e)}function ig(n,e){n.uniform4iv(this.addr,e)}function sg(n,e){n.uniform1uiv(this.addr,e)}function og(n,e){n.uniform2uiv(this.addr,e)}function rg(n,e){n.uniform3uiv(this.addr,e)}function ag(n,e){n.uniform4uiv(this.addr,e)}function lg(n,e,t){let i=this.cache,s=e.length,o=Ua(t,s);tn(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Jh,o[r])}function cg(n,e,t){let i=this.cache,s=e.length,o=Ua(t,s);tn(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Qh,o[r])}function dg(n,e,t){let i=this.cache,s=e.length,o=Ua(t,s);tn(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||jh,o[r])}function hg(n,e,t){let i=this.cache,s=e.length,o=Ua(t,s);tn(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Kh,o[r])}function fg(n){switch(n){case 5126:return Ym;case 35664:return Zm;case 35665:return $m;case 35666:return Jm;case 35674:return Km;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return og;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return hg}}var Gc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qm(t.type)}},Vc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fg(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function rh(n,e){n.seq.push(e),n.map[e.id]=e}function ug(n,e,t){let i=n.name,s=i.length;for(Wl.lastIndex=0;;){let o=Wl.exec(i),r=Wl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){rh(t,c===void 0?new Gc(a,n,e):new Vc(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Wc(a),rh(t,h)),t=h}}}var co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);ug(o,r,this)}}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function ah(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var pg=37297,mg=0;function gg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}var lh=new Qe;function Eg(n){Et._getMatrix(lh,Et.workingColorSpace,n);let e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case Ba:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ch(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+gg(n.getShaderSource(e),r)}else return s}function yg(n,e){let t=Eg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ag(n,e){let t;switch(e){case qu:t="Linear";break;case Yu:t="Reinhard";break;case Zu:t="Cineon";break;case $u:t="ACESFilmic";break;case Ku:t="AgX";break;case Qu:t="Neutral";break;case Ju:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vr=new I;function Tg(){Et.getLuminanceCoefficients(Vr);let n=Vr.x.toFixed(4),e=Vr.y.toFixed(4),t=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function Mg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Yo(n){return n!==""}function dh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(n){return n.replace(_g,wg)}var bg=new Map;function wg(n,e){let t=et[e];if(t===void 0){let i=bg.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xc(t)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(n){return n.replace(Rg,Cg)}function Cg(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function uh(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===M0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Pg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fo:case uo:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ig(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function Dg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lh:e="ENVMAP_BLENDING_MULTIPLY";break;case Wu:e="ENVMAP_BLENDING_MIX";break;case Xu:e="ENVMAP_BLENDING_ADD";break}return e}function Lg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function xg(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=Fg(t),c=Pg(t),d=Ig(t),h=Dg(t),f=Lg(t),p=vg(t),g=Mg(o),E=s.createProgram(),m,u,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),u.length>0&&(u+=`
`)):(m=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),u=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?et.tonemapping_pars_fragment:"",t.toneMapping!==ci?Ag("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,yg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),r=Xc(r),r=dh(r,t),r=hh(r,t),a=Xc(a),a=dh(a,t),a=hh(a,t),r=fh(r),a=fh(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=T+m+r,y=T+u+a,D=ah(s,s.VERTEX_SHADER,M),C=ah(s,s.FRAGMENT_SHADER,y);s.attachShader(E,D),s.attachShader(E,C),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function R(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(E).trim(),z=s.getShaderInfoLog(D).trim(),W=s.getShaderInfoLog(C).trim(),Q=!0,Y=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,D,C);else{let ce=ch(s,D,"vertex"),q=ch(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+ce+`
`+q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||W==="")&&(Y=!1);Y&&(L.diagnostics={runnable:Q,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:u}})}s.deleteShader(D),s.deleteShader(C),P=new co(s,E),b=Sg(s,E)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(E,pg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mg++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=C,this}var Hg=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yc(e),t.set(e,i)),i}},Yc=class{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}};function Bg(n,e,t,i,s,o,r){let a=new fa,l=new qc,c=new Set,d=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,O,z){let W=O.fog,Q=z.geometry,Y=b.isMeshStandardMaterial?O.environment:null,ce=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),q=ce&&ce.mapping===Ha?ce.image.height:null,Ae=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let be=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ue=be!==void 0?be.length:0,ot=0;Q.morphAttributes.position!==void 0&&(ot=1),Q.morphAttributes.normal!==void 0&&(ot=2),Q.morphAttributes.color!==void 0&&(ot=3);let It,$,de,De;if(Ae){let wt=si[Ae];It=wt.vertexShader,$=wt.fragmentShader}else It=b.vertexShader,$=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),De=l.getFragmentShaderID(b);let Te=n.getRenderTarget(),We=n.state.buffers.depth.getReversed(),$e=z.isInstancedMesh===!0,rt=z.isBatchedMesh===!0,Gt=!!b.map,mt=!!b.matcap,$t=!!ce,N=!!b.aoMap,Vn=!!b.lightMap,ht=!!b.bumpMap,ft=!!b.normalMap,ke=!!b.displacementMap,Ht=!!b.emissiveMap,Oe=!!b.metalnessMap,F=!!b.roughnessMap,_=b.anisotropy>0,k=b.clearcoat>0,J=b.dispersion>0,ee=b.iridescence>0,Z=b.sheen>0,Le=b.transmission>0,ve=_&&!!b.anisotropyMap,we=k&&!!b.clearcoatMap,gt=k&&!!b.clearcoatNormalMap,re=k&&!!b.clearcoatRoughnessMap,Re=ee&&!!b.iridescenceMap,Ge=ee&&!!b.iridescenceThicknessMap,qe=Z&&!!b.sheenColorMap,Ce=Z&&!!b.sheenRoughnessMap,ut=!!b.specularMap,je=!!b.specularColorMap,Dt=!!b.specularIntensityMap,H=Le&&!!b.transmissionMap,Ee=Le&&!!b.thicknessMap,X=!!b.gradientMap,K=!!b.alphaMap,_e=b.alphaTest>0,Me=!!b.alphaHash,Je=!!b.extensions,Xt=ci;b.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let En={shaderID:Ae,shaderType:b.type,shaderName:b.name,vertexShader:It,fragmentShader:$,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:De,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:rt,batchingColor:rt&&z._colorsTexture!==null,instancing:$e,instancingColor:$e&&z.instanceColor!==null,instancingMorph:$e&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:ts,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:mt,envMap:$t,envMapMode:$t&&ce.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:Vn,bumpMap:ht,normalMap:ft,displacementMap:f&&ke,emissiveMap:Ht,normalMapObjectSpace:ft&&b.normalMapType===tp,normalMapTangentSpace:ft&&b.normalMapType===Wh,metalnessMap:Oe,roughnessMap:F,anisotropy:_,anisotropyMap:ve,clearcoat:k,clearcoatMap:we,clearcoatNormalMap:gt,clearcoatRoughnessMap:re,dispersion:J,iridescence:ee,iridescenceMap:Re,iridescenceThicknessMap:Ge,sheen:Z,sheenColorMap:qe,sheenRoughnessMap:Ce,specularMap:ut,specularColorMap:je,specularIntensityMap:Dt,transmission:Le,transmissionMap:H,thicknessMap:Ee,gradientMap:X,opaque:b.transparent===!1&&b.blending===Zi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:_e,alphaHash:Me,combine:b.combine,mapUv:Gt&&E(b.map.channel),aoMapUv:N&&E(b.aoMap.channel),lightMapUv:Vn&&E(b.lightMap.channel),bumpMapUv:ht&&E(b.bumpMap.channel),normalMapUv:ft&&E(b.normalMap.channel),displacementMapUv:ke&&E(b.displacementMap.channel),emissiveMapUv:Ht&&E(b.emissiveMap.channel),metalnessMapUv:Oe&&E(b.metalnessMap.channel),roughnessMapUv:F&&E(b.roughnessMap.channel),anisotropyMapUv:ve&&E(b.anisotropyMap.channel),clearcoatMapUv:we&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&E(b.sheenRoughnessMap.channel),specularMapUv:ut&&E(b.specularMap.channel),specularColorMapUv:je&&E(b.specularColorMap.channel),specularIntensityMapUv:Dt&&E(b.specularIntensityMap.channel),transmissionMapUv:H&&E(b.transmissionMap.channel),thicknessMapUv:Ee&&E(b.thicknessMap.channel),alphaMapUv:K&&E(b.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(ft||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Q.attributes.uv&&(Gt||K),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:We,skinning:z.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&Et.getTransfer(b.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ht&&b.emissiveMap.isVideoTexture===!0&&Et.getTransfer(b.emissiveMap.colorSpace)===Rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yt,flipSided:b.side===an,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return En.vertexUv1s=c.has(1),En.vertexUv2s=c.has(2),En.vertexUv3s=c.has(3),c.clear(),En}function u(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(T(S,b),M(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function T(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=g[b.type],L;if(S){let O=si[S];L=_o.clone(O.uniforms)}else L=b.uniforms;return L}function D(b,S){let L;for(let O=0,z=d.length;O<z;O++){let W=d[O];if(W.cacheKey===S){L=W,++L.usedTimes;break}}return L===void 0&&(L=new xg(n,S,b,o),d.push(L)),L}function C(b){if(--b.usedTimes===0){let S=d.indexOf(b);d[S]=d[d.length-1],d.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:D,releaseProgram:C,releaseShaderCache:R,programs:d,dispose:P}}function Ug(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Ng(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ph(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mh(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(h,f,p,g,E,m){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:E,group:m},n[e]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=E,u.group=m),e++,u}function a(h,f,p,g,E,m){let u=r(h,f,p,g,E,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(h,f,p,g,E,m){let u=r(h,f,p,g,E,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(h,f){t.length>1&&t.sort(h||Ng),i.length>1&&i.sort(f||ph),s.length>1&&s.sort(f||ph)}function d(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:d,sort:c}}function Og(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new mh,n.set(i,[r])):s>=o.length?(r=new mh,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function zg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new j};break;case"SpotLight":t={position:new I,direction:new I,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new j,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new j,groundColor:new j};break;case"RectAreaLight":t={color:new j,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function kg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Gg=0;function Vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wg(n){let e=new zg,t=kg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,o=new Pt,r=new Pt;function a(c){let d=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,E=0,m=0,u=0,T=0,M=0,y=0,D=0,C=0,R=0;c.sort(Vg);for(let b=0,S=c.length;b<S;b++){let L=c[b],O=L.color,z=L.intensity,W=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=O.r*z,h+=O.g*z,f+=O.b*z;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],z);R++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ce=L.shadow,q=t.get(L);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=L.shadow.matrix,T++}i.directional[p]=Y,p++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(O).multiplyScalar(z),Y.distance=W,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[E]=Y;let ce=L.shadow;if(L.map&&(i.spotLightMap[D]=L.map,D++,ce.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[E]=ce.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,i.spotShadow[E]=q,i.spotShadowMap[E]=Q,y++}E++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(O).multiplyScalar(z),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=Y,m++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let ce=L.shadow,q=t.get(L);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,q.shadowCameraNear=ce.camera.near,q.shadowCameraFar=ce.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(z),Y.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[u]=Y,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==E||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==T||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==D||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=E,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+D-C,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=E,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=T,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=D,P.numLightProbes=R,i.version=Gg++)}function l(c,d){let h=0,f=0,p=0,g=0,E=0,m=d.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){let M=c[u];if(M.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(M.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=i.hemi[E];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),E++}}}return{setup:a,setupView:l,state:i}}function gh(n){let e=new Wg(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function o(d){t.push(d)}function r(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Xg(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new gh(n),e.set(s,[a])):o>=r.length?(a=new gh(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ji=class extends Pi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function Zg(n,e,t){let i=new jo,s=new oe,o=new oe,r=new Ft,a=new ji({depthPacking:So}),l=new Zc,c={},d=t.maxTextureSize,h={[$i]:an,[an]:$i,[yt]:yt},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:qg,fragmentShader:Yg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new x(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dh;let u=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(li),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=u!==Mi&&this.type===Mi,W=u===Mi&&this.type!==Mi;for(let Q=0,Y=C.length;Q<Y;Q++){let ce=C[Q],q=ce.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let Ae=q.getFrameExtents();if(s.multiply(Ae),o.copy(q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/Ae.x),s.x=o.x*Ae.x,q.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/Ae.y),s.y=o.y*Ae.y,q.mapSize.y=o.y)),q.map===null||z===!0||W===!0){let Ue=this.type!==Mi?{minFilter:On,magFilter:On}:{};q.map!==null&&q.map.dispose(),q.map=new ln(s.x,s.y,Ue),q.map.texture.name=ce.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let be=q.getViewportCount();for(let Ue=0;Ue<be;Ue++){let ot=q.getViewport(Ue);r.set(o.x*ot.x,o.y*ot.y,o.x*ot.z,o.y*ot.w),O.viewport(r),q.updateMatrices(ce,Ue),i=q.getFrustum(),y(R,P,q.camera,ce,this.type)}q.isPointLightShadow!==!0&&this.type===Mi&&T(q,P),q.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,L)};function T(C,R){let P=e.update(E);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ln(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,P,f,E,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,P,p,E,null)}function M(C,R,P,b){let S=null,L=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=S.uuid,z=R.uuid,W=c[O];W===void 0&&(W={},c[O]=W);let Q=W[z];Q===void 0&&(Q=S.clone(),W[z]=Q,R.addEventListener("dispose",D)),S=Q}if(S.visible=R.visible,S.wireframe=R.wireframe,b===Mi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=n.properties.get(S);O.light=P}return S}function y(C,R,P,b,S){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Mi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let z=e.update(C),W=C.material;if(Array.isArray(W)){let Q=z.groups;for(let Y=0,ce=Q.length;Y<ce;Y++){let q=Q[Y],Ae=W[q.materialIndex];if(Ae&&Ae.visible){let be=M(C,Ae,b,S);C.onBeforeShadow(n,C,R,P,z,be,q),n.renderBufferDirect(P,null,z,be,C,q),C.onAfterShadow(n,C,R,P,z,be,q)}}}else if(W.visible){let Q=M(C,W,b,S);C.onBeforeShadow(n,C,R,P,z,Q,null),n.renderBufferDirect(P,null,z,Q,C,null),C.onAfterShadow(n,C,R,P,z,Q,null)}}let O=C.children;for(let z=0,W=O.length;z<W;z++)y(O[z],R,P,b,S)}function D(C){C.target.removeEventListener("dispose",D);for(let P in c){let b=c[P],S=C.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var $g={[jl]:ec,[tc]:sc,[nc]:oc,[ho]:ic,[ec]:jl,[sc]:tc,[oc]:nc,[ic]:ho};function Jg(n,e){function t(){let H=!1,Ee=new Ft,X=null,K=new Ft(0,0,0,0);return{setMask:function(_e){X!==_e&&!H&&(n.colorMask(_e,_e,_e,_e),X=_e)},setLocked:function(_e){H=_e},setClear:function(_e,Me,Je,Xt,En){En===!0&&(_e*=Xt,Me*=Xt,Je*=Xt),Ee.set(_e,Me,Je,Xt),K.equals(Ee)===!1&&(n.clearColor(_e,Me,Je,Xt),K.copy(Ee))},reset:function(){H=!1,X=null,K.set(-1,0,0,0)}}}function i(){let H=!1,Ee=!1,X=null,K=null,_e=null;return{setReversed:function(Me){if(Ee!==Me){let Je=e.get("EXT_clip_control");Ee?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let Xt=_e;_e=null,this.setClear(Xt)}Ee=Me},getReversed:function(){return Ee},setTest:function(Me){Me?Te(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(Me){X!==Me&&!H&&(n.depthMask(Me),X=Me)},setFunc:function(Me){if(Ee&&(Me=$g[Me]),K!==Me){switch(Me){case jl:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case ho:n.depthFunc(n.LEQUAL);break;case nc:n.depthFunc(n.EQUAL);break;case ic:n.depthFunc(n.GEQUAL);break;case sc:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=Me}},setLocked:function(Me){H=Me},setClear:function(Me){_e!==Me&&(Ee&&(Me=1-Me),n.clearDepth(Me),_e=Me)},reset:function(){H=!1,X=null,K=null,_e=null,Ee=!1}}}function s(){let H=!1,Ee=null,X=null,K=null,_e=null,Me=null,Je=null,Xt=null,En=null;return{setTest:function(wt){H||(wt?Te(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(wt){Ee!==wt&&!H&&(n.stencilMask(wt),Ee=wt)},setFunc:function(wt,$n,mi){(X!==wt||K!==$n||_e!==mi)&&(n.stencilFunc(wt,$n,mi),X=wt,K=$n,_e=mi)},setOp:function(wt,$n,mi){(Me!==wt||Je!==$n||Xt!==mi)&&(n.stencilOp(wt,$n,mi),Me=wt,Je=$n,Xt=mi)},setLocked:function(wt){H=wt},setClear:function(wt){En!==wt&&(n.clearStencil(wt),En=wt)},reset:function(){H=!1,Ee=null,X=null,K=null,_e=null,Me=null,Je=null,Xt=null,En=null}}}let o=new t,r=new i,a=new s,l=new WeakMap,c=new WeakMap,d={},h={},f=new WeakMap,p=[],g=null,E=!1,m=null,u=null,T=null,M=null,y=null,D=null,C=null,R=new j(0,0,0),P=0,b=!1,S=null,L=null,O=null,z=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ce=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=ce>=1):q.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=ce>=2);let Ae=null,be={},Ue=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),It=new Ft().fromArray(Ue),$=new Ft().fromArray(ot);function de(H,Ee,X,K){let _e=new Uint8Array(4),Me=n.createTexture();n.bindTexture(H,Me),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<X;Je++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Ee,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(Ee+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Me}let De={};De[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Te(n.DEPTH_TEST),r.setFunc(ho),ht(!1),ft(Td),Te(n.CULL_FACE),N(li);function Te(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function We(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function $e(H,Ee){return h[H]!==Ee?(n.bindFramebuffer(H,Ee),h[H]=Ee,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ee),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ee),!0):!1}function rt(H,Ee){let X=p,K=!1;if(H){X=f.get(Ee),X===void 0&&(X=[],f.set(Ee,X));let _e=H.textures;if(X.length!==_e.length||X[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Je=_e.length;Me<Je;Me++)X[Me]=n.COLOR_ATTACHMENT0+Me;X.length=_e.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function Gt(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let mt={[ys]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Cu]:n.FUNC_REVERSE_SUBTRACT};mt[Fu]=n.MIN,mt[Pu]=n.MAX;let $t={[Iu]:n.ZERO,[Du]:n.ONE,[Lu]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[Ou]:n.SRC_ALPHA_SATURATE,[Uu]:n.DST_COLOR,[Hu]:n.DST_ALPHA,[xu]:n.ONE_MINUS_SRC_COLOR,[Ql]:n.ONE_MINUS_SRC_ALPHA,[Nu]:n.ONE_MINUS_DST_COLOR,[Bu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[ku]:n.ONE_MINUS_CONSTANT_COLOR,[Gu]:n.CONSTANT_ALPHA,[Vu]:n.ONE_MINUS_CONSTANT_ALPHA};function N(H,Ee,X,K,_e,Me,Je,Xt,En,wt){if(H===li){E===!0&&(We(n.BLEND),E=!1);return}if(E===!1&&(Te(n.BLEND),E=!0),H!==wu){if(H!==m||wt!==b){if((u!==ys||y!==ys)&&(n.blendEquation(n.FUNC_ADD),u=ys,y=ys),wt)switch(H){case Zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bn:n.blendFunc(n.ONE,n.ONE);break;case vd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Md:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Md:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,M=null,D=null,C=null,R.set(0,0,0),P=0,m=H,b=wt}return}_e=_e||Ee,Me=Me||X,Je=Je||K,(Ee!==u||_e!==y)&&(n.blendEquationSeparate(mt[Ee],mt[_e]),u=Ee,y=_e),(X!==T||K!==M||Me!==D||Je!==C)&&(n.blendFuncSeparate($t[X],$t[K],$t[Me],$t[Je]),T=X,M=K,D=Me,C=Je),(Xt.equals(R)===!1||En!==P)&&(n.blendColor(Xt.r,Xt.g,Xt.b,En),R.copy(Xt),P=En),m=H,b=!1}function Vn(H,Ee){H.side===yt?We(n.CULL_FACE):Te(n.CULL_FACE);let X=H.side===an;Ee&&(X=!X),ht(X),H.blending===Zi&&H.transparent===!1?N(li):N(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);let K=H.stencilWrite;a.setTest(K),K&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(H){S!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),S=H)}function ft(H){H!==_u?(Te(n.CULL_FACE),H!==L&&(H===Td?n.cullFace(n.BACK):H===bu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),L=H}function ke(H){H!==O&&(Y&&n.lineWidth(H),O=H)}function Ht(H,Ee,X){H?(Te(n.POLYGON_OFFSET_FILL),(z!==Ee||W!==X)&&(n.polygonOffset(Ee,X),z=Ee,W=X)):We(n.POLYGON_OFFSET_FILL)}function Oe(H){H?Te(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function F(H){H===void 0&&(H=n.TEXTURE0+Q-1),Ae!==H&&(n.activeTexture(H),Ae=H)}function _(H,Ee,X){X===void 0&&(Ae===null?X=n.TEXTURE0+Q-1:X=Ae);let K=be[X];K===void 0&&(K={type:void 0,texture:void 0},be[X]=K),(K.type!==H||K.texture!==Ee)&&(Ae!==X&&(n.activeTexture(X),Ae=X),n.bindTexture(H,Ee||De[H]),K.type=H,K.texture=Ee)}function k(){let H=be[Ae];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(H){It.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),It.copy(H))}function Ce(H){$.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),$.copy(H))}function ut(H,Ee){let X=c.get(Ee);X===void 0&&(X=new WeakMap,c.set(Ee,X));let K=X.get(H);K===void 0&&(K=n.getUniformBlockIndex(Ee,H.name),X.set(H,K))}function je(H,Ee){let K=c.get(Ee).get(H);l.get(Ee)!==K&&(n.uniformBlockBinding(Ee,K,H.__bindingPointIndex),l.set(Ee,K))}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Ae=null,be={},h={},f=new WeakMap,p=[],g=null,E=!1,m=null,u=null,T=null,M=null,y=null,D=null,C=null,R=new j(0,0,0),P=0,b=!1,S=null,L=null,O=null,z=null,W=null,It.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Te,disable:We,bindFramebuffer:$e,drawBuffers:rt,useProgram:Gt,setBlending:N,setMaterial:Vn,setFlipSided:ht,setCullFace:ft,setLineWidth:ke,setPolygonOffset:Ht,setScissorTest:Oe,activeTexture:F,bindTexture:_,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:Re,texImage3D:Ge,updateUBOMapping:ut,uniformBlockBinding:je,texStorage2D:gt,texStorage3D:re,texSubImage2D:Z,texSubImage3D:Le,compressedTexSubImage2D:ve,compressedTexSubImage3D:we,scissor:qe,viewport:Ce,reset:Dt}}function Eh(n,e,t,i){let s=Kg(i);switch(t){case Nh:return n*e;case zh:return n*e;case kh:return n*e*2;case w0:return n*e/s.components*s.byteLength;case R0:return n*e/s.components*s.byteLength;case Gh:return n*e*2/s.components*s.byteLength;case C0:return n*e*2/s.components*s.byteLength;case Oh:return n*e*3/s.components*s.byteLength;case ei:return n*e*4/s.components*s.byteLength;case F0:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case fc:return Math.max(n,16)*Math.max(e,8)/4;case cc:case hc:return Math.max(n,8)*Math.max(e,8)/2;case uc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sa:case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vh:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kg(n){switch(n){case Ri:case Hh:return{byteLength:1,components:1};case Qo:case Bh:case Fn:return{byteLength:2,components:1};case _0:case b0:return{byteLength:2,components:4};case Ci:case S0:case ai:return{byteLength:4,components:1};case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Qg(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,d=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,_){return p?new OffscreenCanvas(F,_):la("canvas")}function E(F,_,k){let J=1,ee=Oe(F);if((ee.width>k||ee.height>k)&&(J=k/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Z=Math.floor(J*ee.width),Le=Math.floor(J*ee.height);h===void 0&&(h=g(Z,Le));let ve=_?g(Z,Le):h;return ve.width=Z,ve.height=Le,ve.getContext("2d").drawImage(F,0,0,Z,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Le+")."),ve}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),F;return F}function m(F){return F.generateMipmaps}function u(F){n.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(F,_,k,J,ee=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Z=_;if(_===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),_===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),_===n.RGBA){let Le=ee?Ba:Et.getTransfer(J);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=Le===Rt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(F,_){let k;return F?_===null||_===Ci||_===po?k=n.DEPTH24_STENCIL8:_===ai?k=n.DEPTH32F_STENCIL8:_===Qo&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ci||_===po?k=n.DEPTH_COMPONENT24:_===ai?k=n.DEPTH_COMPONENT32F:_===Qo&&(k=n.DEPTH_COMPONENT16),k}function D(F,_){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==On&&F.minFilter!==ri?Math.log2(Math.max(_.width,_.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?_.mipmaps.length:1}function C(F){let _=F.target;_.removeEventListener("dispose",C),P(_),_.isVideoTexture&&d.delete(_)}function R(F){let _=F.target;_.removeEventListener("dispose",R),S(_)}function P(F){let _=i.get(F);if(_.__webglInit===void 0)return;let k=F.source,J=f.get(k);if(J){let ee=J[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(F),Object.keys(J).length===0&&f.delete(k)}i.remove(F)}function b(F){let _=i.get(F);n.deleteTexture(_.__webglTexture);let k=F.source,J=f.get(k);delete J[_.__cacheKey],r.memory.textures--}function S(F){let _=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ee=0;ee<_.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(_.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)n.deleteFramebuffer(_.__webglFramebuffer[J]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=F.textures;for(let J=0,ee=k.length;J<ee;J++){let Z=i.get(k[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(k[J])}i.remove(F)}let L=0;function O(){L=0}function z(){let F=L;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),L+=1,F}function W(F){let _=[];return _.push(F.wrapS),_.push(F.wrapT),_.push(F.wrapR||0),_.push(F.magFilter),_.push(F.minFilter),_.push(F.anisotropy),_.push(F.internalFormat),_.push(F.format),_.push(F.type),_.push(F.generateMipmaps),_.push(F.premultiplyAlpha),_.push(F.flipY),_.push(F.unpackAlignment),_.push(F.colorSpace),_.join()}function Q(F,_){let k=i.get(F);if(F.isVideoTexture&&ke(F),F.isRenderTargetTexture===!1&&F.version>0&&k.__version!==F.version){let J=F.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,F,_);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function Y(F,_){let k=i.get(F);if(F.version>0&&k.__version!==F.version){$(k,F,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function ce(F,_){let k=i.get(F);if(F.version>0&&k.__version!==F.version){$(k,F,_);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function q(F,_){let k=i.get(F);if(F.version>0&&k.__version!==F.version){de(k,F,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let Ae={[zt]:n.REPEAT,[Ts]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},be={[On]:n.NEAREST,[ju]:n.NEAREST_MIPMAP_NEAREST,[Sr]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[ml]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},Ue={[np]:n.NEVER,[lp]:n.ALWAYS,[ip]:n.LESS,[Xh]:n.LEQUAL,[sp]:n.EQUAL,[ap]:n.GEQUAL,[op]:n.GREATER,[rp]:n.NOTEQUAL};function ot(F,_){if(_.type===ai&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===ri||_.magFilter===ml||_.magFilter===Sr||_.magFilter===vs||_.minFilter===ri||_.minFilter===ml||_.minFilter===Sr||_.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Ae[_.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Ae[_.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Ae[_.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,be[_.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,be[_.minFilter]),_.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===On||_.minFilter!==Sr&&_.minFilter!==vs||_.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function It(F,_){let k=!1;F.__webglInit===void 0&&(F.__webglInit=!0,_.addEventListener("dispose",C));let J=_.source,ee=f.get(J);ee===void 0&&(ee={},f.set(J,ee));let Z=W(_);if(Z!==F.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,k=!0),ee[Z].usedTimes++;let Le=ee[F.__cacheKey];Le!==void 0&&(ee[F.__cacheKey].usedTimes--,Le.usedTimes===0&&b(_)),F.__cacheKey=Z,F.__webglTexture=ee[Z].texture}return k}function $(F,_,k){let J=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=n.TEXTURE_3D);let ee=It(F,_),Z=_.source;t.bindTexture(J,F.__webglTexture,n.TEXTURE0+k);let Le=i.get(Z);if(Z.version!==Le.__version||ee===!0){t.activeTexture(n.TEXTURE0+k);let ve=Et.getPrimaries(Et.workingColorSpace),we=_.colorSpace===qi?null:Et.getPrimaries(_.colorSpace),gt=_.colorSpace===qi||ve===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let re=E(_.image,!1,s.maxTextureSize);re=Ht(_,re);let Re=o.convert(_.format,_.colorSpace),Ge=o.convert(_.type),qe=M(_.internalFormat,Re,Ge,_.colorSpace,_.isVideoTexture);ot(J,_);let Ce,ut=_.mipmaps,je=_.isVideoTexture!==!0,Dt=Le.__version===void 0||ee===!0,H=Z.dataReady,Ee=D(_,re);if(_.isDepthTexture)qe=y(_.format===mo,_.type),Dt&&(je?t.texStorage2D(n.TEXTURE_2D,1,qe,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,qe,re.width,re.height,0,Re,Ge,null));else if(_.isDataTexture)if(ut.length>0){je&&Dt&&t.texStorage2D(n.TEXTURE_2D,Ee,qe,ut[0].width,ut[0].height);for(let X=0,K=ut.length;X<K;X++)Ce=ut[X],je?H&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ce.width,Ce.height,Re,Ge,Ce.data):t.texImage2D(n.TEXTURE_2D,X,qe,Ce.width,Ce.height,0,Re,Ge,Ce.data);_.generateMipmaps=!1}else je?(Dt&&t.texStorage2D(n.TEXTURE_2D,Ee,qe,re.width,re.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Re,Ge,re.data)):t.texImage2D(n.TEXTURE_2D,0,qe,re.width,re.height,0,Re,Ge,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){je&&Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,qe,ut[0].width,ut[0].height,re.depth);for(let X=0,K=ut.length;X<K;X++)if(Ce=ut[X],_.format!==ei)if(Re!==null)if(je){if(H)if(_.layerUpdates.size>0){let _e=Eh(Ce.width,Ce.height,_.format,_.type);for(let Me of _.layerUpdates){let Je=Ce.data.subarray(Me*_e/Ce.data.BYTES_PER_ELEMENT,(Me+1)*_e/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Me,Ce.width,Ce.height,1,Re,Je)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Ce.width,Ce.height,re.depth,Re,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,qe,Ce.width,Ce.height,re.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Ce.width,Ce.height,re.depth,Re,Ge,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,qe,Ce.width,Ce.height,re.depth,0,Re,Ge,Ce.data)}else{je&&Dt&&t.texStorage2D(n.TEXTURE_2D,Ee,qe,ut[0].width,ut[0].height);for(let X=0,K=ut.length;X<K;X++)Ce=ut[X],_.format!==ei?Re!==null?je?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,X,qe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?H&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ce.width,Ce.height,Re,Ge,Ce.data):t.texImage2D(n.TEXTURE_2D,X,qe,Ce.width,Ce.height,0,Re,Ge,Ce.data)}else if(_.isDataArrayTexture)if(je){if(Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,qe,re.width,re.height,re.depth),H)if(_.layerUpdates.size>0){let X=Eh(re.width,re.height,_.format,_.type);for(let K of _.layerUpdates){let _e=re.data.subarray(K*X/re.data.BYTES_PER_ELEMENT,(K+1)*X/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,re.width,re.height,1,Re,Ge,_e)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Re,Ge,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,qe,re.width,re.height,re.depth,0,Re,Ge,re.data);else if(_.isData3DTexture)je?(Dt&&t.texStorage3D(n.TEXTURE_3D,Ee,qe,re.width,re.height,re.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Re,Ge,re.data)):t.texImage3D(n.TEXTURE_3D,0,qe,re.width,re.height,re.depth,0,Re,Ge,re.data);else if(_.isFramebufferTexture){if(Dt)if(je)t.texStorage2D(n.TEXTURE_2D,Ee,qe,re.width,re.height);else{let X=re.width,K=re.height;for(let _e=0;_e<Ee;_e++)t.texImage2D(n.TEXTURE_2D,_e,qe,X,K,0,Re,Ge,null),X>>=1,K>>=1}}else if(ut.length>0){if(je&&Dt){let X=Oe(ut[0]);t.texStorage2D(n.TEXTURE_2D,Ee,qe,X.width,X.height)}for(let X=0,K=ut.length;X<K;X++)Ce=ut[X],je?H&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Re,Ge,Ce):t.texImage2D(n.TEXTURE_2D,X,qe,Re,Ge,Ce);_.generateMipmaps=!1}else if(je){if(Dt){let X=Oe(re);t.texStorage2D(n.TEXTURE_2D,Ee,qe,X.width,X.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Ge,re)}else t.texImage2D(n.TEXTURE_2D,0,qe,Re,Ge,re);m(_)&&u(J),Le.__version=Z.version,_.onUpdate&&_.onUpdate(_)}F.__version=_.version}function de(F,_,k){if(_.image.length!==6)return;let J=It(F,_),ee=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+k);let Z=i.get(ee);if(ee.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+k);let Le=Et.getPrimaries(Et.workingColorSpace),ve=_.colorSpace===qi?null:Et.getPrimaries(_.colorSpace),we=_.colorSpace===qi||Le===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let gt=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,Re=[];for(let K=0;K<6;K++)!gt&&!re?Re[K]=E(_.image[K],!0,s.maxCubemapSize):Re[K]=re?_.image[K].image:_.image[K],Re[K]=Ht(_,Re[K]);let Ge=Re[0],qe=o.convert(_.format,_.colorSpace),Ce=o.convert(_.type),ut=M(_.internalFormat,qe,Ce,_.colorSpace),je=_.isVideoTexture!==!0,Dt=Z.__version===void 0||J===!0,H=ee.dataReady,Ee=D(_,Ge);ot(n.TEXTURE_CUBE_MAP,_);let X;if(gt){je&&Dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,ut,Ge.width,Ge.height);for(let K=0;K<6;K++){X=Re[K].mipmaps;for(let _e=0;_e<X.length;_e++){let Me=X[_e];_.format!==ei?qe!==null?je?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e,0,0,Me.width,Me.height,qe,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e,ut,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e,0,0,Me.width,Me.height,qe,Ce,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e,ut,Me.width,Me.height,0,qe,Ce,Me.data)}}}else{if(X=_.mipmaps,je&&Dt){X.length>0&&Ee++;let K=Oe(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,ut,K.width,K.height)}for(let K=0;K<6;K++)if(re){je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Re[K].width,Re[K].height,qe,Ce,Re[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ut,Re[K].width,Re[K].height,0,qe,Ce,Re[K].data);for(let _e=0;_e<X.length;_e++){let Je=X[_e].image[K].image;je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e+1,0,0,Je.width,Je.height,qe,Ce,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e+1,ut,Je.width,Je.height,0,qe,Ce,Je.data)}}else{je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,qe,Ce,Re[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ut,qe,Ce,Re[K]);for(let _e=0;_e<X.length;_e++){let Me=X[_e];je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e+1,0,0,qe,Ce,Me.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e+1,ut,qe,Ce,Me.image[K])}}}m(_)&&u(n.TEXTURE_CUBE_MAP),Z.__version=ee.version,_.onUpdate&&_.onUpdate(_)}F.__version=_.version}function De(F,_,k,J,ee,Z){let Le=o.convert(k.format,k.colorSpace),ve=o.convert(k.type),we=M(k.internalFormat,Le,ve,k.colorSpace),gt=i.get(_),re=i.get(k);if(re.__renderTarget=_,!gt.__hasExternalTextures){let Re=Math.max(1,_.width>>Z),Ge=Math.max(1,_.height>>Z);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,we,Re,Ge,_.depth,0,Le,ve,null):t.texImage2D(ee,Z,we,Re,Ge,0,Le,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ft(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ee,re.__webglTexture,0,ht(_)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ee,re.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(F,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,F),_.depthBuffer){let J=_.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Z=y(_.stencilBuffer,ee),Le=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=ht(_);ft(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,Z,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,F)}else{let J=_.textures;for(let ee=0;ee<J.length;ee++){let Z=J[ee],Le=o.convert(Z.format,Z.colorSpace),ve=o.convert(Z.type),we=M(Z.internalFormat,Le,ve,Z.colorSpace),gt=ht(_);k&&ft(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,we,_.width,_.height):ft(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,we,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,we,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(F,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Q(_.depthTexture,0);let ee=J.__webglTexture,Z=ht(_);if(_.depthTexture.format===ao)ft(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(_.depthTexture.format===mo)ft(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function $e(F){let _=i.get(F),k=F.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==F.depthTexture){let J=F.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=J}if(F.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");We(_.__webglFramebuffer,F)}else if(k){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=n.createRenderbuffer(),Te(_.__webglDepthbuffer[J],F,!1);else{let ee=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Te(_.__webglDepthbuffer,F,!1);else{let J=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(F,_,k){let J=i.get(F);_!==void 0&&De(J.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&$e(F)}function Gt(F){let _=F.texture,k=i.get(F),J=i.get(_);F.addEventListener("dispose",R);let ee=F.textures,Z=F.isWebGLCubeRenderTarget===!0,Le=ee.length>1;if(Le||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=_.version,r.memory.textures++),Z){k.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ve]=[];for(let we=0;we<_.mipmaps.length;we++)k.__webglFramebuffer[ve][we]=n.createFramebuffer()}else k.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ve=0;ve<_.mipmaps.length;ve++)k.__webglFramebuffer[ve]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ve=0,we=ee.length;ve<we;ve++){let gt=i.get(ee[ve]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),r.memory.textures++)}if(F.samples>0&&ft(F)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ve=0;ve<ee.length;ve++){let we=ee[ve];k.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ve]);let gt=o.convert(we.format,we.colorSpace),re=o.convert(we.type),Re=M(we.internalFormat,gt,re,we.colorSpace,F.isXRRenderTarget===!0),Ge=ht(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Re,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,k.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Te(k.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ot(n.TEXTURE_CUBE_MAP,_);for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)De(k.__webglFramebuffer[ve][we],F,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we);else De(k.__webglFramebuffer[ve],F,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(_)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ve=0,we=ee.length;ve<we;ve++){let gt=ee[ve],re=i.get(gt);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),ot(n.TEXTURE_2D,gt),De(k.__webglFramebuffer,F,gt,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),m(gt)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ve=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,J.__webglTexture),ot(ve,_),_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)De(k.__webglFramebuffer[we],F,_,n.COLOR_ATTACHMENT0,ve,we);else De(k.__webglFramebuffer,F,_,n.COLOR_ATTACHMENT0,ve,0);m(_)&&u(ve),t.unbindTexture()}F.depthBuffer&&$e(F)}function mt(F){let _=F.textures;for(let k=0,J=_.length;k<J;k++){let ee=_[k];if(m(ee)){let Z=T(F),Le=i.get(ee).__webglTexture;t.bindTexture(Z,Le),u(Z),t.unbindTexture()}}}let $t=[],N=[];function Vn(F){if(F.samples>0){if(ft(F)===!1){let _=F.textures,k=F.width,J=F.height,ee=n.COLOR_BUFFER_BIT,Z=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(F),ve=_.length>1;if(ve)for(let we=0;we<_.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let we=0;we<_.length;we++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[we]);let gt=i.get(_[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,ee,n.NEAREST),l===!0&&($t.length=0,N.length=0,$t.push(n.COLOR_ATTACHMENT0+we),F.depthBuffer&&F.resolveDepthBuffer===!1&&($t.push(Z),N.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let we=0;we<_.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Le.__webglColorRenderbuffer[we]);let gt=i.get(_[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,gt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let _=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ht(F){return Math.min(s.maxSamples,F.samples)}function ft(F){let _=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ke(F){let _=r.render.frame;d.get(F)!==_&&(d.set(F,_),F.update())}function Ht(F,_){let k=F.colorSpace,J=F.format,ee=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||k!==ts&&k!==qi&&(Et.getTransfer(k)===Rt?(J!==ei||ee!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Oe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=Q,this.setTexture2DArray=Y,this.setTexture3D=ce,this.setTextureCube=q,this.rebindTextures=rt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Vn,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=De,this.useMultisampledRTT=ft}function jg(n,e){function t(i,s=qi){let o,r=Et.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===_0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===b0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===Qo)return n.UNSIGNED_SHORT;if(i===S0)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Nh)return n.ALPHA;if(i===Oh)return n.RGB;if(i===ei)return n.RGBA;if(i===zh)return n.LUMINANCE;if(i===kh)return n.LUMINANCE_ALPHA;if(i===ao)return n.DEPTH_COMPONENT;if(i===mo)return n.DEPTH_STENCIL;if(i===w0)return n.RED;if(i===R0)return n.RED_INTEGER;if(i===Gh)return n.RG;if(i===C0)return n.RG_INTEGER;if(i===F0)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(r===Rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ea)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ea)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===dc||i===hc||i===fc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===cc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===pc||i===mc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===uc||i===pc)return r===Rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===mc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===Ec||i===yc||i===Ac||i===Tc||i===vc||i===Mc||i===Sc||i===_c||i===bc||i===wc||i===Rc||i===Cc||i===Fc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===gc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sa||i===Pc||i===Ic)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===sa)return r===Rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===Dc||i===Lc||i===xc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===sa)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $c=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ie=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},eE={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let E of e.hand.values()){let m=t.getJointPose(E,i),u=this._getHandJoint(c,E);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eE)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nE=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Cn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new cn({vertexShader:tE,fragmentShader:nE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new x(new ne(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends Ji{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,g=null,E=new Jc,m=t.getContextAttributes(),u=null,T=null,M=[],y=[],D=new oe,C=null,R=new mn;R.viewport=new Ft;let P=new mn;P.viewport=new Ft;let b=[R,P],S=new $c,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let de=M[$];return de===void 0&&(de=new Zo,M[$]=de),de.getTargetRaySpace()},this.getControllerGrip=function($){let de=M[$];return de===void 0&&(de=new Zo,M[$]=de),de.getGripSpace()},this.getHand=function($){let de=M[$];return de===void 0&&(de=new Zo,M[$]=de),de.getHandSpace()};function z($){let de=y.indexOf($.inputSource);if(de===-1)return;let De=M[de];De!==void 0&&(De.update($.inputSource,$.frame,c||r),De.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<M.length;$++){let de=y[$];de!==null&&(y[$]=null,M[$].disconnect(de))}L=null,O=null,E.reset(),e.setRenderTarget(u),p=null,f=null,h=null,s=null,T=null,It.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new ln(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,De=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?mo:ao,De=m.stencil?po:Ci);let We={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:o};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new ln(f.textureWidth,f.textureHeight,{format:ei,type:Ri,depthTexture:new yo(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function Q($){for(let de=0;de<$.removed.length;de++){let De=$.removed[de],Te=y.indexOf(De);Te>=0&&(y[Te]=null,M[Te].disconnect(De))}for(let de=0;de<$.added.length;de++){let De=$.added[de],Te=y.indexOf(De);if(Te===-1){for(let $e=0;$e<M.length;$e++)if($e>=y.length){y.push(De),Te=$e;break}else if(y[$e]===null){y[$e]=De,Te=$e;break}if(Te===-1)break}let We=M[Te];We&&We.connect(De)}}let Y=new I,ce=new I;function q($,de,De){Y.setFromMatrixPosition(de.matrixWorld),ce.setFromMatrixPosition(De.matrixWorld);let Te=Y.distanceTo(ce),We=de.projectionMatrix.elements,$e=De.projectionMatrix.elements,rt=We[14]/(We[10]-1),Gt=We[14]/(We[10]+1),mt=(We[9]+1)/We[5],$t=(We[9]-1)/We[5],N=(We[8]-1)/We[0],Vn=($e[8]+1)/$e[0],ht=rt*N,ft=rt*Vn,ke=Te/(-N+Vn),Ht=ke*-N;if(de.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ht),$.translateZ(ke),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),We[10]===-1)$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Oe=rt+ke,F=Gt+ke,_=ht-Ht,k=ft+(Te-Ht),J=mt*Gt/F*Oe,ee=$t*Gt/F*Oe;$.projectionMatrix.makePerspective(_,k,J,ee,Oe,F),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ae($,de){de===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(de.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let de=$.near,De=$.far;E.texture!==null&&(E.depthNear>0&&(de=E.depthNear),E.depthFar>0&&(De=E.depthFar)),S.near=P.near=R.near=de,S.far=P.far=R.far=De,(L!==S.near||O!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,O=S.far),R.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,S.layers.mask=R.layers.mask|P.layers.mask;let Te=$.parent,We=S.cameras;Ae(S,Te);for(let $e=0;$e<We.length;$e++)Ae(We[$e],Te);We.length===2?q(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),be($,S,Te)};function be($,de,De){De===null?$.matrix.copy(de.matrixWorld):($.matrix.copy(De.matrixWorld),$.matrix.invert(),$.matrix.multiply(de.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=aa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(S)};let Ue=null;function ot($,de){if(d=de.getViewerPose(c||r),g=de,d!==null){let De=d.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Te=!1;De.length!==S.cameras.length&&(S.cameras.length=0,Te=!0);for(let $e=0;$e<De.length;$e++){let rt=De[$e],Gt=null;if(p!==null)Gt=p.getViewport(rt);else{let $t=h.getViewSubImage(f,rt);Gt=$t.viewport,$e===0&&(e.setRenderTargetTextures(T,$t.colorTexture,f.ignoreDepthValues?void 0:$t.depthStencilTexture),e.setRenderTarget(T))}let mt=b[$e];mt===void 0&&(mt=new mn,mt.layers.enable($e),mt.viewport=new Ft,b[$e]=mt),mt.matrix.fromArray(rt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(rt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),$e===0&&(S.matrix.copy(mt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Te===!0&&S.cameras.push(mt)}let We=s.enabledFeatures;if(We&&We.includes("depth-sensing")){let $e=h.getDepthInformation(De[0]);$e&&$e.isValid&&$e.texture&&E.init(e,$e,s.renderState)}}for(let De=0;De<M.length;De++){let Te=y[De],We=M[De];Te!==null&&We!==void 0&&We.update(Te,de,c||r)}Ue&&Ue($,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}let It=new $h;It.setAnimationLoop(ot),this.setAnimationLoop=function($){Ue=$},this.dispose=function(){}}},gs=new di,iE=new Pt;function sE(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Zh(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(m,u):u.isMeshToonMaterial?(o(m,u),h(m,u)):u.isMeshPhongMaterial?(o(m,u),d(m,u)):u.isMeshStandardMaterial?(o(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(o(m,u),g(m,u)):u.isMeshDepthMaterial?o(m,u):u.isMeshDistanceMaterial?(o(m,u),E(m,u)):u.isMeshNormalMaterial?o(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,T,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===an&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===an&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=e.get(u),M=T.envMap,y=T.envMapRotation;M&&(m.envMap.value=M,gs.copy(y),gs.x*=-1,gs.y*=-1,gs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(iE.makeRotationFromEuler(gs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=M*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===an&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function E(m,u){let T=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function oE(n,e,t,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){let y=M.program;i.uniformBlockBinding(T,y)}function c(T,M){let y=s[T.id];y===void 0&&(g(T),y=d(T),s[T.id]=y,T.addEventListener("dispose",m));let D=M.program;i.updateUBOMapping(T,D);let C=e.render.frame;o[T.id]!==C&&(f(T),o[T.id]=C)}function d(T){let M=h();T.__bindingPointIndex=M;let y=n.createBuffer(),D=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,D,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function h(){for(let T=0;T<a;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let M=s[T.id],y=T.uniforms,D=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,R=y.length;C<R;C++){let P=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,S=P.length;b<S;b++){let L=P[b];if(p(L,C,b,D)===!0){let O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],W=0;for(let Q=0;Q<z.length;Q++){let Y=z[Q],ce=E(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,O+W,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,W),W+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,M,y,D){let C=T.value,R=M+"_"+y;if(D[R]===void 0)return typeof C=="number"||typeof C=="boolean"?D[R]=C:D[R]=C.clone(),!0;{let P=D[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return D[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(T){let M=T.uniforms,y=0,D=16;for(let R=0,P=M.length;R<P;R++){let b=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,L=b.length;S<L;S++){let O=b[S],z=Array.isArray(O.value)?O.value:[O.value];for(let W=0,Q=z.length;W<Q;W++){let Y=z[W],ce=E(Y),q=y%D,Ae=q%ce.boundary,be=q+Ae;y+=Ae,be!==0&&D-be<ce.storage&&(y+=D-be),O.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=ce.storage}}}let C=y%D;return C>0&&(y+=D-C),T.__size=y,T.__cache={},this}function E(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){let M=T.target;M.removeEventListener("dispose",m);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function u(){for(let T in s)n.deleteBuffer(s[T]);r=[],s={},o={}}return{bind:l,update:c,dispose:u}}var ya=class{constructor(e={}){let{canvas:t=dp(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),E=new Int32Array(4),m=null,u=null,T=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=ci,this.toneMappingExposure=1;let y=this,D=!1,C=0,R=0,P=null,b=-1,S=null,L=new Ft,O=new Ft,z=null,W=new j(0),Q=0,Y=t.width,ce=t.height,q=1,Ae=null,be=null,Ue=new Ft(0,0,Y,ce),ot=new Ft(0,0,Y,ce),It=!1,$=new jo,de=!1,De=!1,Te=new Pt,We=new Pt,$e=new I,rt=new Ft,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function $t(){return P===null?q:1}let N=i;function Vn(w,B){return t.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${v0}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){let B="webgl2";if(N=Vn(B,w),N===null)throw Vn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ht,ft,ke,Ht,Oe,F,_,k,J,ee,Z,Le,ve,we,gt,re,Re,Ge,qe,Ce,ut,je,Dt,H;function Ee(){ht=new vm(N),ht.init(),je=new jg(N,ht),ft=new mm(N,ht,e,je),ke=new Jg(N,ht),ft.reverseDepthBuffer&&f&&ke.buffers.depth.setReversed(!0),Ht=new _m(N),Oe=new Ug,F=new Qg(N,ht,ke,Oe,ft,je,Ht),_=new Em(y),k=new Tm(y),J=new Ip(N),Dt=new um(N,J),ee=new Mm(N,J,Ht,Dt),Z=new wm(N,ee,J,Ht),qe=new bm(N,ft,F),re=new gm(Oe),Le=new Bg(y,_,k,ht,ft,Dt,re),ve=new sE(y,Oe),we=new Og,gt=new Xg(ht),Ge=new fm(y,_,k,ke,Z,p,l),Re=new Zg(y,Z,ft),H=new oE(N,Ht,ft,ke),Ce=new pm(N,ht,Ht),ut=new Sm(N,ht,Ht),Ht.programs=Le.programs,y.capabilities=ft,y.extensions=ht,y.properties=Oe,y.renderLists=we,y.shadowMap=Re,y.state=ke,y.info=Ht}Ee();let X=new Kc(y,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(Y,ce,!1))},this.getSize=function(w){return w.set(Y,ce)},this.setSize=function(w,B,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,ce=B,t.width=Math.floor(w*q),t.height=Math.floor(B*q),G===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Y*q,ce*q).floor()},this.setDrawingBufferSize=function(w,B,G){Y=w,ce=B,q=G,t.width=Math.floor(w*G),t.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Ue)},this.setViewport=function(w,B,G,V){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,B,G,V),ke.viewport(L.copy(Ue).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(ot)},this.setScissor=function(w,B,G,V){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,B,G,V),ke.scissor(O.copy(ot).multiplyScalar(q).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(w){ke.setScissorTest(It=w)},this.setOpaqueSort=function(w){Ae=w},this.setTransparentSort=function(w){be=w},this.getClearColor=function(w){return w.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(w=!0,B=!0,G=!0){let V=0;if(w){let U=!1;if(P!==null){let ae=P.texture.format;U=ae===F0||ae===C0||ae===R0}if(U){let ae=P.texture.type,Se=ae===Ri||ae===Ci||ae===Qo||ae===po||ae===_0||ae===b0,Fe=Ge.getClearColor(),Pe=Ge.getClearAlpha(),Ye=Fe.r,Ke=Fe.g,Ie=Fe.b;Se?(g[0]=Ye,g[1]=Ke,g[2]=Ie,g[3]=Pe,N.clearBufferuiv(N.COLOR,0,g)):(E[0]=Ye,E[1]=Ke,E[2]=Ie,E[3]=Pe,N.clearBufferiv(N.COLOR,0,E))}else V|=N.COLOR_BUFFER_BIT}B&&(V|=N.DEPTH_BUFFER_BIT),G&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),we.dispose(),gt.dispose(),Oe.dispose(),_.dispose(),k.dispose(),Z.dispose(),Dt.dispose(),H.dispose(),Le.dispose(),X.dispose(),X.removeEventListener("sessionstart",fd),X.removeEventListener("sessionend",ud),ds.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let w=Ht.autoReset,B=Re.enabled,G=Re.autoUpdate,V=Re.needsUpdate,U=Re.type;Ee(),Ht.autoReset=w,Re.enabled=B,Re.autoUpdate=G,Re.needsUpdate=V,Re.type=U}function Me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Je(w){let B=w.target;B.removeEventListener("dispose",Je),Xt(B)}function Xt(w){En(w),Oe.remove(w)}function En(w){let B=Oe.get(w).programs;B!==void 0&&(B.forEach(function(G){Le.releaseProgram(G)}),w.isShaderMaterial&&Le.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,V,U,ae){B===null&&(B=Gt);let Se=U.isMesh&&U.matrixWorld.determinant()<0,Fe=vu(w,B,G,V,U);ke.setMaterial(V,Se);let Pe=G.index,Ye=1;if(V.wireframe===!0){if(Pe=ee.getWireframeAttribute(G),Pe===void 0)return;Ye=2}let Ke=G.drawRange,Ie=G.attributes.position,Tt=Ke.start*Ye,Lt=(Ke.start+Ke.count)*Ye;ae!==null&&(Tt=Math.max(Tt,ae.start*Ye),Lt=Math.min(Lt,(ae.start+ae.count)*Ye)),Pe!==null?(Tt=Math.max(Tt,0),Lt=Math.min(Lt,Pe.count)):Ie!=null&&(Tt=Math.max(Tt,0),Lt=Math.min(Lt,Ie.count));let Bt=Lt-Tt;if(Bt<0||Bt===1/0)return;Dt.setup(U,V,Fe,G,Pe);let Rn,_t=Ce;if(Pe!==null&&(Rn=J.get(Pe),_t=ut,_t.setIndex(Rn)),U.isMesh)V.wireframe===!0?(ke.setLineWidth(V.wireframeLinewidth*$t()),_t.setMode(N.LINES)):_t.setMode(N.TRIANGLES);else if(U.isLine){let xe=V.linewidth;xe===void 0&&(xe=1),ke.setLineWidth(xe*$t()),U.isLineSegments?_t.setMode(N.LINES):U.isLineLoop?_t.setMode(N.LINE_LOOP):_t.setMode(N.LINE_STRIP)}else U.isPoints?_t.setMode(N.POINTS):U.isSprite&&_t.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)_t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))_t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let xe=U._multiDrawStarts,gi=U._multiDrawCounts,bt=U._multiDrawCount,Jn=Pe?J.get(Pe).bytesPerElement:1,Os=Oe.get(V).currentProgram.getUniforms();for(let Bn=0;Bn<bt;Bn++)Os.setValue(N,"_gl_DrawID",Bn),_t.render(xe[Bn]/Jn,gi[Bn])}else if(U.isInstancedMesh)_t.renderInstances(Tt,Bt,U.count);else if(G.isInstancedBufferGeometry){let xe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,gi=Math.min(G.instanceCount,xe);_t.renderInstances(Tt,Bt,gi)}else _t.render(Tt,Bt)};function wt(w,B,G){w.transparent===!0&&w.side===yt&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,Mr(w,B,G),w.side=$i,w.needsUpdate=!0,Mr(w,B,G),w.side=yt):Mr(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),u=gt.get(G),u.init(B),M.push(u),G.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),w!==G&&w.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();let V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ae=U.material;if(ae)if(Array.isArray(ae))for(let Se=0;Se<ae.length;Se++){let Fe=ae[Se];wt(Fe,G,U),V.add(Fe)}else wt(ae,G,U),V.add(ae)}),M.pop(),u=null,V},this.compileAsync=function(w,B,G=null){let V=this.compile(w,B,G);return new Promise(U=>{function ae(){if(V.forEach(function(Se){Oe.get(Se).currentProgram.isReady()&&V.delete(Se)}),V.size===0){U(w);return}setTimeout(ae,10)}ht.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let $n=null;function mi(w){$n&&$n(w)}function fd(){ds.stop()}function ud(){ds.start()}let ds=new $h;ds.setAnimationLoop(mi),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(w){$n=w,X.setAnimationLoop(w),w===null?ds.stop():ds.start()},X.addEventListener("sessionstart",fd),X.addEventListener("sessionend",ud),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,P),u=gt.get(w,M.length),u.init(B),M.push(u),We.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(We),De=this.localClippingEnabled,de=re.init(this.clippingPlanes,De),m=we.get(w,T.length),m.init(),T.push(m),X.enabled===!0&&X.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&pl(ae,B,-1/0,y.sortObjects)}pl(w,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Ae,be),mt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,mt&&Ge.addToRenderList(m,w),this.info.render.frame++,de===!0&&re.beginShadows();let G=u.state.shadowsArray;Re.render(G,w,B),de===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,U=m.transmissive;if(u.setupLights(),B.isArrayCamera){let ae=B.cameras;if(U.length>0)for(let Se=0,Fe=ae.length;Se<Fe;Se++){let Pe=ae[Se];md(V,U,w,Pe)}mt&&Ge.render(w);for(let Se=0,Fe=ae.length;Se<Fe;Se++){let Pe=ae[Se];pd(m,w,Pe,Pe.viewport)}}else U.length>0&&md(V,U,w,B),mt&&Ge.render(w),pd(m,w,B);P!==null&&(F.updateMultisampleRenderTarget(P),F.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,B),Dt.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(u=M[M.length-1],de===!0&&re.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function pl(w,B,G,V){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){V&&rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(We);let Se=Z.update(w),Fe=w.material;Fe.visible&&m.push(w,Se,Fe,G,rt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let Se=Z.update(w),Fe=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),rt.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),rt.copy(Se.boundingSphere.center)),rt.applyMatrix4(w.matrixWorld).applyMatrix4(We)),Array.isArray(Fe)){let Pe=Se.groups;for(let Ye=0,Ke=Pe.length;Ye<Ke;Ye++){let Ie=Pe[Ye],Tt=Fe[Ie.materialIndex];Tt&&Tt.visible&&m.push(w,Se,Tt,G,rt.z,Ie)}}else Fe.visible&&m.push(w,Se,Fe,G,rt.z,null)}}let ae=w.children;for(let Se=0,Fe=ae.length;Se<Fe;Se++)pl(ae[Se],B,G,V)}function pd(w,B,G,V){let U=w.opaque,ae=w.transmissive,Se=w.transparent;u.setupLightsView(G),de===!0&&re.setGlobalState(y.clippingPlanes,G),V&&ke.viewport(L.copy(V)),U.length>0&&vr(U,B,G),ae.length>0&&vr(ae,B,G),Se.length>0&&vr(Se,B,G),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function md(w,B,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new ln(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Fn:Ri,minFilter:vs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));let ae=u.state.transmissionRenderTarget[V.id],Se=V.viewport||L;ae.setSize(Se.z,Se.w);let Fe=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor(W),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),mt&&Ge.render(G);let Pe=y.toneMapping;y.toneMapping=ci;let Ye=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),de===!0&&re.setGlobalState(y.clippingPlanes,V),vr(w,G,V),F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Ie=0,Tt=B.length;Ie<Tt;Ie++){let Lt=B[Ie],Bt=Lt.object,Rn=Lt.geometry,_t=Lt.material,xe=Lt.group;if(_t.side===yt&&Bt.layers.test(V.layers)){let gi=_t.side;_t.side=an,_t.needsUpdate=!0,gd(Bt,G,V,Rn,_t,xe),_t.side=gi,_t.needsUpdate=!0,Ke=!0}}Ke===!0&&(F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae))}y.setRenderTarget(Fe),y.setClearColor(W,Q),Ye!==void 0&&(V.viewport=Ye),y.toneMapping=Pe}function vr(w,B,G){let V=B.isScene===!0?B.overrideMaterial:null;for(let U=0,ae=w.length;U<ae;U++){let Se=w[U],Fe=Se.object,Pe=Se.geometry,Ye=V===null?Se.material:V,Ke=Se.group;Fe.layers.test(G.layers)&&gd(Fe,B,G,Pe,Ye,Ke)}}function gd(w,B,G,V,U,ae){w.onBeforeRender(y,B,G,V,U,ae),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(y,B,G,V,w,ae),U.transparent===!0&&U.side===yt&&U.forceSinglePass===!1?(U.side=an,U.needsUpdate=!0,y.renderBufferDirect(G,B,V,U,w,ae),U.side=$i,U.needsUpdate=!0,y.renderBufferDirect(G,B,V,U,w,ae),U.side=yt):y.renderBufferDirect(G,B,V,U,w,ae),w.onAfterRender(y,B,G,V,U,ae)}function Mr(w,B,G){B.isScene!==!0&&(B=Gt);let V=Oe.get(w),U=u.state.lights,ae=u.state.shadowsArray,Se=U.state.version,Fe=Le.getParameters(w,U.state,ae,B,G),Pe=Le.getProgramCacheKey(Fe),Ye=V.programs;V.environment=w.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(w.isMeshStandardMaterial?k:_).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ye===void 0&&(w.addEventListener("dispose",Je),Ye=new Map,V.programs=Ye);let Ke=Ye.get(Pe);if(Ke!==void 0){if(V.currentProgram===Ke&&V.lightsStateVersion===Se)return yd(w,Fe),Ke}else Fe.uniforms=Le.getUniforms(w),w.onBeforeCompile(Fe,y),Ke=Le.acquireProgram(Fe,Pe),Ye.set(Pe,Ke),V.uniforms=Fe.uniforms;let Ie=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=re.uniform),yd(w,Fe),V.needsLights=Su(w),V.lightsStateVersion=Se,V.needsLights&&(Ie.ambientLightColor.value=U.state.ambient,Ie.lightProbe.value=U.state.probe,Ie.directionalLights.value=U.state.directional,Ie.directionalLightShadows.value=U.state.directionalShadow,Ie.spotLights.value=U.state.spot,Ie.spotLightShadows.value=U.state.spotShadow,Ie.rectAreaLights.value=U.state.rectArea,Ie.ltc_1.value=U.state.rectAreaLTC1,Ie.ltc_2.value=U.state.rectAreaLTC2,Ie.pointLights.value=U.state.point,Ie.pointLightShadows.value=U.state.pointShadow,Ie.hemisphereLights.value=U.state.hemi,Ie.directionalShadowMap.value=U.state.directionalShadowMap,Ie.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ie.spotShadowMap.value=U.state.spotShadowMap,Ie.spotLightMatrix.value=U.state.spotLightMatrix,Ie.spotLightMap.value=U.state.spotLightMap,Ie.pointShadowMap.value=U.state.pointShadowMap,Ie.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Ke,V.uniformsList=null,Ke}function Ed(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=co.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function yd(w,B){let G=Oe.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function vu(w,B,G,V,U){B.isScene!==!0&&(B=Gt),F.resetTextureUnits();let ae=B.fog,Se=V.isMeshStandardMaterial?B.environment:null,Fe=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ts,Pe=(V.isMeshStandardMaterial?k:_).get(V.envMap||Se),Ye=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ke=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!G.morphAttributes.position,Tt=!!G.morphAttributes.normal,Lt=!!G.morphAttributes.color,Bt=ci;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Bt=y.toneMapping);let Rn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=Rn!==void 0?Rn.length:0,xe=Oe.get(V),gi=u.state.lights;if(de===!0&&(De===!0||w!==S)){let Wn=w===S&&V.id===b;re.setState(V,w,Wn)}let bt=!1;V.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==gi.state.version||xe.outputColorSpace!==Fe||U.isBatchedMesh&&xe.batching===!1||!U.isBatchedMesh&&xe.batching===!0||U.isBatchedMesh&&xe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&xe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&xe.instancing===!1||!U.isInstancedMesh&&xe.instancing===!0||U.isSkinnedMesh&&xe.skinning===!1||!U.isSkinnedMesh&&xe.skinning===!0||U.isInstancedMesh&&xe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&xe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&xe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&xe.instancingMorph===!1&&U.morphTexture!==null||xe.envMap!==Pe||V.fog===!0&&xe.fog!==ae||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==re.numPlanes||xe.numIntersection!==re.numIntersection)||xe.vertexAlphas!==Ye||xe.vertexTangents!==Ke||xe.morphTargets!==Ie||xe.morphNormals!==Tt||xe.morphColors!==Lt||xe.toneMapping!==Bt||xe.morphTargetsCount!==_t)&&(bt=!0):(bt=!0,xe.__version=V.version);let Jn=xe.currentProgram;bt===!0&&(Jn=Mr(V,B,U));let Os=!1,Bn=!1,xo=!1,Ut=Jn.getUniforms(),ii=xe.uniforms;if(ke.useProgram(Jn.program)&&(Os=!0,Bn=!0,xo=!0),V.id!==b&&(b=V.id,Bn=!0),Os||S!==w){ke.buffers.depth.getReversed()?(Te.copy(w.projectionMatrix),fp(Te),up(Te),Ut.setValue(N,"projectionMatrix",Te)):Ut.setValue(N,"projectionMatrix",w.projectionMatrix),Ut.setValue(N,"viewMatrix",w.matrixWorldInverse);let Ni=Ut.map.cameraPosition;Ni!==void 0&&Ni.setValue(N,$e.setFromMatrixPosition(w.matrixWorld)),ft.logarithmicDepthBuffer&&Ut.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ut.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Bn=!0,xo=!0)}if(U.isSkinnedMesh){Ut.setOptional(N,U,"bindMatrix"),Ut.setOptional(N,U,"bindMatrixInverse");let Wn=U.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Ut.setValue(N,"boneTexture",Wn.boneTexture,F))}U.isBatchedMesh&&(Ut.setOptional(N,U,"batchingTexture"),Ut.setValue(N,"batchingTexture",U._matricesTexture,F),Ut.setOptional(N,U,"batchingIdTexture"),Ut.setValue(N,"batchingIdTexture",U._indirectTexture,F),Ut.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&Ut.setValue(N,"batchingColorTexture",U._colorsTexture,F));let Ho=G.morphAttributes;if((Ho.position!==void 0||Ho.normal!==void 0||Ho.color!==void 0)&&qe.update(U,G,Jn),(Bn||xe.receiveShadow!==U.receiveShadow)&&(xe.receiveShadow=U.receiveShadow,Ut.setValue(N,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ii.envMap.value=Pe,ii.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(ii.envMapIntensity.value=B.environmentIntensity),Bn&&(Ut.setValue(N,"toneMappingExposure",y.toneMappingExposure),xe.needsLights&&Mu(ii,xo),ae&&V.fog===!0&&ve.refreshFogUniforms(ii,ae),ve.refreshMaterialUniforms(ii,V,q,ce,u.state.transmissionRenderTarget[w.id]),co.upload(N,Ed(xe),ii,F)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(co.upload(N,Ed(xe),ii,F),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ut.setValue(N,"center",U.center),Ut.setValue(N,"modelViewMatrix",U.modelViewMatrix),Ut.setValue(N,"normalMatrix",U.normalMatrix),Ut.setValue(N,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Wn=V.uniformsGroups;for(let Ni=0,Oi=Wn.length;Ni<Oi;Ni++){let Ad=Wn[Ni];H.update(Ad,Jn),H.bind(Ad,Jn)}}return Jn}function Mu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Su(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,G){Oe.get(w.texture).__webglTexture=B,Oe.get(w.depthTexture).__webglTexture=G;let V=Oe.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let G=Oe.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,G=0){P=w,C=B,R=G;let V=!0,U=null,ae=!1,Se=!1;if(w){let Pe=Oe.get(w);if(Pe.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(Pe.__webglFramebuffer===void 0)F.setupRenderTarget(w);else if(Pe.__hasExternalTextures)F.rebindTextures(w,Oe.get(w.texture).__webglTexture,Oe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ie=w.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&Oe.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(w)}}let Ye=w.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Se=!0);let Ke=Oe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?U=Ke[B][G]:U=Ke[B],ae=!0):w.samples>0&&F.useMultisampledRTT(w)===!1?U=Oe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?U=Ke[G]:U=Ke,L.copy(w.viewport),O.copy(w.scissor),z=w.scissorTest}else L.copy(Ue).multiplyScalar(q).floor(),O.copy(ot).multiplyScalar(q).floor(),z=It;if(ke.bindFramebuffer(N.FRAMEBUFFER,U)&&V&&ke.drawBuffers(w,U),ke.viewport(L),ke.scissor(O),ke.setScissorTest(z),ae){let Pe=Oe.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pe.__webglTexture,G)}else if(Se){let Pe=Oe.get(w.texture),Ye=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.__webglTexture,G||0,Ye)}b=-1},this.readRenderTargetPixels=function(w,B,G,V,U,ae,Se){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Fe=Fe[Se]),Fe){ke.bindFramebuffer(N.FRAMEBUFFER,Fe);try{let Pe=w.texture,Ye=Pe.format,Ke=Pe.type;if(!ft.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-V&&G>=0&&G<=w.height-U&&N.readPixels(B,G,V,U,je.convert(Ye),je.convert(Ke),ae)}finally{let Pe=P!==null?Oe.get(P).__webglFramebuffer:null;ke.bindFramebuffer(N.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,V,U,ae,Se){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Fe=Fe[Se]),Fe){let Pe=w.texture,Ye=Pe.format,Ke=Pe.type;if(!ft.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-V&&G>=0&&G<=w.height-U){ke.bindFramebuffer(N.FRAMEBUFFER,Fe);let Ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.bufferData(N.PIXEL_PACK_BUFFER,ae.byteLength,N.STREAM_READ),N.readPixels(B,G,V,U,je.convert(Ye),je.convert(Ke),0);let Tt=P!==null?Oe.get(P).__webglFramebuffer:null;ke.bindFramebuffer(N.FRAMEBUFFER,Tt);let Lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await hp(N,Lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ae),N.deleteBuffer(Ie),N.deleteSync(Lt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,G=0){w.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-G),U=Math.floor(w.image.width*V),ae=Math.floor(w.image.height*V),Se=B!==null?B.x:0,Fe=B!==null?B.y:0;F.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,Se,Fe,U,ae),ke.unbindTexture()},this.copyTextureToTexture=function(w,B,G=null,V=null,U=0){w.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],B=arguments[2],U=arguments[3]||0,G=null);let ae,Se,Fe,Pe,Ye,Ke,Ie,Tt,Lt,Bt=w.isCompressedTexture?w.mipmaps[U]:w.image;G!==null?(ae=G.max.x-G.min.x,Se=G.max.y-G.min.y,Fe=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,Ye=G.min.y,Ke=G.isBox3?G.min.z:0):(ae=Bt.width,Se=Bt.height,Fe=Bt.depth||1,Pe=0,Ye=0,Ke=0),V!==null?(Ie=V.x,Tt=V.y,Lt=V.z):(Ie=0,Tt=0,Lt=0);let Rn=je.convert(B.format),_t=je.convert(B.type),xe;B.isData3DTexture?(F.setTexture3D(B,0),xe=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(F.setTexture2DArray(B,0),xe=N.TEXTURE_2D_ARRAY):(F.setTexture2D(B,0),xe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let gi=N.getParameter(N.UNPACK_ROW_LENGTH),bt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Jn=N.getParameter(N.UNPACK_SKIP_PIXELS),Os=N.getParameter(N.UNPACK_SKIP_ROWS),Bn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Bt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Bt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ke);let xo=w.isDataArrayTexture||w.isData3DTexture,Ut=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ii=Oe.get(w),Ho=Oe.get(B),Wn=Oe.get(ii.__renderTarget),Ni=Oe.get(Ho.__renderTarget);ke.bindFramebuffer(N.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Oi=0;Oi<Fe;Oi++)xo&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(w).__webglTexture,U,Ke+Oi),w.isDepthTexture?(Ut&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(B).__webglTexture,U,Lt+Oi),N.blitFramebuffer(Pe,Ye,ae,Se,Ie,Tt,ae,Se,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ut?N.copyTexSubImage3D(xe,U,Ie,Tt,Lt+Oi,Pe,Ye,ae,Se):N.copyTexSubImage2D(xe,U,Ie,Tt,Lt+Oi,Pe,Ye,ae,Se);ke.bindFramebuffer(N.READ_FRAMEBUFFER,null),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ut?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(xe,U,Ie,Tt,Lt,ae,Se,Fe,Rn,_t,Bt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(xe,U,Ie,Tt,Lt,ae,Se,Fe,Rn,Bt.data):N.texSubImage3D(xe,U,Ie,Tt,Lt,ae,Se,Fe,Rn,_t,Bt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,Ie,Tt,ae,Se,Rn,_t,Bt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,Ie,Tt,Bt.width,Bt.height,Rn,Bt.data):N.texSubImage2D(N.TEXTURE_2D,U,Ie,Tt,ae,Se,Rn,_t,Bt);N.pixelStorei(N.UNPACK_ROW_LENGTH,gi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Jn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Os),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bn),U===0&&B.generateMipmaps&&N.generateMipmap(xe),ke.unbindTexture()},this.copyTextureToTexture3D=function(w,B,G=null,V=null,U=0){return w.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,w=arguments[2],B=arguments[3],U=arguments[4]||0),qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,G,V,U)},this.initRenderTarget=function(w){Oe.get(w).__webglFramebuffer===void 0&&F.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?F.setTextureCube(w,0):w.isData3DTexture?F.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?F.setTexture2DArray(w,0):F.setTexture2D(w,0),ke.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,ke.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}},fe=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new j(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Aa=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new I,Ta=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array),o=Ct(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ms=class extends Pi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new j(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eo,zo=new I,to=new I,no=new I,io=new oe,ko=new oe,ef=new Pt,Wr=new I,Go=new I,Xr=new I,yh=new oe,Xl=new oe,Ah=new oe,Ao=class extends Jt{constructor(e=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Qc(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Ta(i,3,0,!1)),eo.setAttribute("uv",new Ta(i,2,3,!1))}this.geometry=eo,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),ef.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;qr(Wr.set(-.5,-.5,0),no,r,to,s,o),qr(Go.set(.5,-.5,0),no,r,to,s,o),qr(Xr.set(.5,.5,0),no,r,to,s,o),yh.set(0,0),Xl.set(1,0),Ah.set(1,1);let a=e.ray.intersectTriangle(Wr,Go,Xr,!1,zo);if(a===null&&(qr(Go.set(-.5,.5,0),no,r,to,s,o),Xl.set(0,1),a=e.ray.intersectTriangle(Wr,Xr,Go,!1,zo),a===null))return;let l=e.ray.origin.distanceTo(zo);l<e.near||l>e.far||t.push({distance:l,point:zo.clone(),uv:Yi.getInterpolation(zo,Wr,Go,Xr,yh,Xl,Ah,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qr(n,e,t,i,s,o){io.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ko.x=o*io.x-s*io.y,ko.y=s*io.x+o*io.y):ko.copy(io),n.copy(e),n.x+=ko.x,n.y+=ko.y,n.applyMatrix4(ef)}var jc=class extends Cn{constructor(e=null,t=1,i=1,s,o,r,a,l,c=On,d=On,h,f){super(null,r,a,l,c,d,s,o,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends en{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new Pt,Th=new Pt,Yr=[],vh=new Fi,rE=new Pt,Vo=new x,Wo=new Qi,Ma=class extends x{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),vh.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(vh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),Wo.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(i),e.ray.intersectsSphere(Wo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,so),Th.multiplyMatrices(i,so),Vo.matrixWorld=Th,Vo.raycast(e,Yr);for(let r=0,a=Yr.length;r<a;r++){let l=Yr[r];l.instanceId=o,l.object=this,t.push(l)}Yr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jc(new Float32Array(s*this.count),s,this.count,w0,ai));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var To=class extends Pi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new j(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mh=new Pt,e0=new ha,Zr=new Qi,$r=new I,er=class extends Jt{constructor(e=new Wt,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=o,e.ray.intersectsSphere(Zr)===!1)return;Mh.copy(s).invert(),e0.copy(e.ray).applyMatrix4(Mh);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=f,E=p;g<E;g++){let m=c.getX(g);$r.fromBufferAttribute(h,m),Sh($r,m,l,s,e,t,this)}}else{let f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=f,E=p;g<E;g++)$r.fromBufferAttribute(h,g),Sh($r,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Sh(n,e,t,i,s,o,r){let a=e0.distanceSqToPoint(n);if(a<t){let l=new I;e0.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var qn=class extends Cn{constructor(e,t,i,s,o,r,a,l,c){super(e,t,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);let d=i[s],f=i[s+1]-d,p=(r-d)/f;return(s+p)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new oe:new I);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],o=[],r=[],a=new I,l=new Pt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new I)}o[0]=new I,r[0]=new I;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Tn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(t===!0){let p=Math.acos(Tn(o[0].dot(o[e]),-1,1));p/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},tr=class extends Yn{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*h+this.aX,c=f*h+p*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t0=class extends tr{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function I0(){let n=0,e=0,t=0,i=0;function s(o,r,a,l){n=o,e=a,t=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,d,h){let f=(r-o)/c-(a-o)/(c+d)+(a-r)/d,p=(a-r)/d-(l-r)/(d+h)+(l-a)/h;f*=d,p*=d,s(r,a,f,p)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}var Jr=new I,ql=new I0,Yl=new I0,Zl=new I0,Ii=class extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%o]:(Jr.subVectors(s[0],s[1]).add(s[0]),c=Jr);let h=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Jr.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),E=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);E<1e-4&&(E=1),g<1e-4&&(g=E),m<1e-4&&(m=E),ql.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,g,E,m),Yl.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,g,E,m),Zl.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,g,E,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),Yl.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),Zl.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return i.set(ql.calc(l),Yl.calc(l),Zl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _h(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+r)*l+(-3*t+3*i-2*o-r)*a+o*n+t}function aE(n,e){let t=1-n;return t*t*e}function lE(n,e){return 2*(1-n)*n*e}function cE(n,e){return n*n*e}function $o(n,e,t,i){return aE(n,e)+lE(n,t)+cE(n,i)}function dE(n,e){let t=1-n;return t*t*t*e}function hE(n,e){let t=1-n;return 3*t*t*n*e}function fE(n,e){return 3*(1-n)*n*n*e}function uE(n,e){return n*n*n*e}function Jo(n,e,t,i,s){return dE(n,e)+hE(n,t)+fE(n,i)+uE(n,s)}var Sa=class extends Yn{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Jo(e,s.x,o.x,r.x,a.x),Jo(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},n0=class extends Yn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Jo(e,s.x,o.x,r.x,a.x),Jo(e,s.y,o.y,r.y,a.y),Jo(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Yn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},i0=class extends Yn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Yn{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set($o(e,s.x,o.x,r.x),$o(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Yn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set($o(e,s.x,o.x,r.x),$o(e,s.y,o.y,r.y),$o(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(_h(a,l.x,c.x,d.x,h.x),_h(a,l.y,c.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},s0=Object.freeze({__proto__:null,ArcCurve:t0,CatmullRomCurve3:Ii,CubicBezierCurve:Sa,CubicBezierCurve3:n0,EllipseCurve:tr,LineCurve:_a,LineCurve3:i0,QuadraticBezierCurve:ba,QuadraticBezierCurve3:wa,SplineCurve:Ra}),o0=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new s0[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new s0[s.type]().fromJSON(s))}return this}},Ca=class extends o0{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new _a(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new ba(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new Sa(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ra(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,o,r,a,l),this}absellipse(e,t,i,s,o,r,a,l){let c=new tr(e,t,i,s,o,r,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var qt=class n extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],l=[],c=new I,d=new oe;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=i+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[f]/e+1)/2,d.y=(r[f+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ve=class n extends Wt{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let d=[],h=[],f=[],p=[],g=0,E=[],m=i/2,u=0;T(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function T(){let y=new I,D=new I,C=0,R=(t-e)/i;for(let P=0;P<=o;P++){let b=[],S=P/o,L=S*(t-e)+e;for(let O=0;O<=s;O++){let z=O/s,W=z*l+a,Q=Math.sin(W),Y=Math.cos(W);D.x=L*Q,D.y=-S*i+m,D.z=L*Y,h.push(D.x,D.y,D.z),y.set(Q,R,Y).normalize(),f.push(y.x,y.y,y.z),p.push(z,1-S),b.push(g++)}E.push(b)}for(let P=0;P<s;P++)for(let b=0;b<o;b++){let S=E[b][P],L=E[b+1][P],O=E[b+1][P+1],z=E[b][P+1];(e>0||b!==0)&&(d.push(S,L,z),C+=3),(t>0||b!==o-1)&&(d.push(L,O,z),C+=3)}c.addGroup(u,C,0),u+=C}function M(y){let D=g,C=new oe,R=new I,P=0,b=y===!0?e:t,S=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let W=O/s*l+a,Q=Math.cos(W),Y=Math.sin(W);R.x=b*Y,R.y=m*S,R.z=b*Q,h.push(R.x,R.y,R.z),f.push(0,S,0),C.x=Q*.5+.5,C.y=Y*.5*S+.5,p.push(C.x,C.y),g++}for(let O=0;O<s;O++){let z=D+O,W=L+O;y===!0?d.push(W,W+1,z):d.push(W+1,W,z),P+=3}c.addGroup(u,P,y===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yt=class n extends Ve{constructor(e=1,t=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nr=class n extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let o=[],r=[];a(s),c(i),d(),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(o.slice(),3)),this.setAttribute("uv",new lt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let M=new I,y=new I,D=new I;for(let C=0;C<t.length;C+=3)p(t[C+0],M),p(t[C+1],y),p(t[C+2],D),l(M,y,D,T)}function l(T,M,y,D){let C=D+1,R=[];for(let P=0;P<=C;P++){R[P]=[];let b=T.clone().lerp(y,P/C),S=M.clone().lerp(y,P/C),L=C-P;for(let O=0;O<=L;O++)O===0&&P===C?R[P][O]=b:R[P][O]=b.clone().lerp(S,O/L)}for(let P=0;P<C;P++)for(let b=0;b<2*(C-P)-1;b++){let S=Math.floor(b/2);b%2===0?(f(R[P][S+1]),f(R[P+1][S]),f(R[P][S])):(f(R[P][S+1]),f(R[P+1][S+1]),f(R[P+1][S]))}}function c(T){let M=new I;for(let y=0;y<o.length;y+=3)M.x=o[y+0],M.y=o[y+1],M.z=o[y+2],M.normalize().multiplyScalar(T),o[y+0]=M.x,o[y+1]=M.y,o[y+2]=M.z}function d(){let T=new I;for(let M=0;M<o.length;M+=3){T.x=o[M+0],T.y=o[M+1],T.z=o[M+2];let y=m(T)/2/Math.PI+.5,D=u(T)/Math.PI+.5;r.push(y,1-D)}g(),h()}function h(){for(let T=0;T<r.length;T+=6){let M=r[T+0],y=r[T+2],D=r[T+4],C=Math.max(M,y,D),R=Math.min(M,y,D);C>.9&&R<.1&&(M<.2&&(r[T+0]+=1),y<.2&&(r[T+2]+=1),D<.2&&(r[T+4]+=1))}}function f(T){o.push(T.x,T.y,T.z)}function p(T,M){let y=T*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let T=new I,M=new I,y=new I,D=new I,C=new oe,R=new oe,P=new oe;for(let b=0,S=0;b<o.length;b+=9,S+=6){T.set(o[b+0],o[b+1],o[b+2]),M.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),C.set(r[S+0],r[S+1]),R.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),D.copy(T).add(M).add(y).divideScalar(3);let L=m(D);E(C,S+0,T,L),E(R,S+2,M,L),E(P,S+4,y,L)}}function E(T,M,y,D){D<0&&T.x===1&&(r[M]=T.x-1),y.x===0&&y.z===0&&(r[M]=D/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function u(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},zn=class n extends nr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ir=class extends Ca{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ca().fromJSON(s))}return this}},pE={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,o=tf(n,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,d,h,f,p;if(i&&(o=AE(n,e,o,t)),n.length>80*t){a=c=n[0],l=d=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>d&&(d=f);p=Math.max(c-a,d-l),p=p!==0?32767/p:0}return sr(o,r,t,a,l,p,0),r}};function tf(n,e,t,i,s){let o,r;if(s===PE(n,e,t,i)>0)for(o=e;o<t;o+=i)r=bh(o,n[o],n[o+1],r);else for(o=t-i;o>=e;o-=i)r=bh(o,n[o],n[o+1],r);return r&&Na(r,r.next)&&(rr(r),r=r.next),r}function Ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Na(t,t.next)||Vt(t.prev,t,t.next)===0)){if(rr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sr(n,e,t,i,s,o,r){if(!n)return;!r&&o&&_E(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?gE(n,i,s,o):mE(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),rr(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=EE(Ss(n),e,t),sr(n,e,t,i,s,o,2)):r===2&&yE(n,e,t,i,s,o):sr(Ss(n),e,t,i,s,o,1);break}}}function mE(n){let e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,l=t.y,c=i.y,d=s<o?s<r?s:r:o<r?o:r,h=a<l?a<c?a:c:l<c?l:c,f=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=h&&g.y<=p&&ro(s,a,o,l,r,c,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gE(n,e,t,i){let s=n.prev,o=n,r=n.next;if(Vt(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,d=s.y,h=o.y,f=r.y,p=a<l?a<c?a:c:l<c?l:c,g=d<h?d<f?d:f:h<f?h:f,E=a>l?a>c?a:c:l>c?l:c,m=d>h?d>f?d:f:h>f?h:f,u=r0(p,g,e,t,i),T=r0(E,m,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=u&&y&&y.z<=T;){if(M.x>=p&&M.x<=E&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&ro(a,d,l,h,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&ro(a,d,l,h,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=u;){if(M.x>=p&&M.x<=E&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&ro(a,d,l,h,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=T;){if(y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&ro(a,d,l,h,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function EE(n,e,t){let i=n;do{let s=i.prev,o=i.next.next;!Na(s,o)&&nf(s,i,i.next,o)&&or(s,o)&&or(o,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),rr(i),rr(i.next),i=n=o),i=i.next}while(i!==n);return Ss(i)}function yE(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&RE(r,a)){let l=sf(r,a);r=Ss(r,r.next),l=Ss(l,l.next),sr(r,e,t,i,s,o,0),sr(l,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function AE(n,e,t,i){let s=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*i,l=o<r-1?e[o+1]*i:n.length,c=tf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(wE(c));for(s.sort(TE),o=0;o<s.length;o++)t=vE(s[o],t);return t}function TE(n,e){return n.x-e.x}function vE(n,e){let t=ME(n,e);if(!t)return e;let i=sf(t,n);return Ss(i,i.next),Ss(t,t.next)}function ME(n,e){let t=e,i=-1/0,s,o=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=o&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,d=1/0,h;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&ro(r<c?o:i,r,l,c,r<c?i:o,r,t.x,t.y)&&(h=Math.abs(r-t.y)/(o-t.x),or(t,n)&&(h<d||h===d&&(t.x>s.x||t.x===s.x&&SE(s,t)))&&(s=t,d=h)),t=t.next;while(t!==a);return s}function SE(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function _E(n,e,t,i){let s=n;do s.z===0&&(s.z=r0(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bE(s)}function bE(n){let e,t,i,s,o,r,a,l,c=1;do{for(t=n,n=null,o=null,r=0;t;){for(r++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;t=i}o.nextZ=null,c*=2}while(r>1);return n}function r0(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function wE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ro(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function RE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!CE(n,e)&&(or(n,e)&&or(e,n)&&FE(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||Na(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Na(n,e){return n.x===e.x&&n.y===e.y}function nf(n,e,t,i){let s=Qr(Vt(n,e,t)),o=Qr(Vt(n,e,i)),r=Qr(Vt(t,i,n)),a=Qr(Vt(t,i,e));return!!(s!==o&&r!==a||s===0&&Kr(n,t,e)||o===0&&Kr(n,i,e)||r===0&&Kr(t,n,i)||a===0&&Kr(t,e,i))}function Kr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qr(n){return n>0?1:n<0?-1:0}function CE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&nf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function or(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function FE(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sf(n,e){let t=new a0(n.i,n.x,n.y),i=new a0(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function bh(n,e,t,i){let s=new a0(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function a0(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function PE(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var Ko=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];wh(e),Rh(i,e);let r=e.length;t.forEach(wh);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Rh(i,t[l]);let a=pE.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function wh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Rh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Fa=class n extends nr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Pa=class n extends Wt{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],d=[],h=e,f=(t-e)/s,p=new I,g=new oe;for(let E=0;E<=s;E++){for(let m=0;m<=i;m++){let u=o+m/i*r;p.x=h*Math.cos(u),p.y=h*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}h+=f}for(let E=0;E<s;E++){let m=E*(i+1);for(let u=0;u<i;u++){let T=u+m,M=T,y=T+i+1,D=T+i+2,C=T+1;a.push(M,y,C),a.push(y,D,C)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ia=class n extends Wt{constructor(e=new ir([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],o=[],r=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(r,2));function c(d){let h=s.length/3,f=d.extractPoints(t),p=f.shape,g=f.holes;Ko.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,u=g.length;m<u;m++){let T=g[m];Ko.isClockWise(T)===!0&&(g[m]=T.reverse())}let E=Ko.triangulateShape(p,g);for(let m=0,u=g.length;m<u;m++){let T=g[m];p=p.concat(T)}for(let m=0,u=p.length;m<u;m++){let T=p[m];s.push(T.x,T.y,0),o.push(0,0,1),r.push(T.x,T.y)}for(let m=0,u=E.length;m<u;m++){let T=E[m],M=T[0]+h,y=T[1]+h,D=T[2]+h;i.push(M,y,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return IE(t,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};function IE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var at=class n extends Wt{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,d=[],h=new I,f=new I,p=[],g=[],E=[],m=[];for(let u=0;u<=i;u++){let T=[],M=u/i,y=0;u===0&&r===0?y=.5/t:u===i&&l===Math.PI&&(y=-.5/t);for(let D=0;D<=t;D++){let C=D/t;h.x=-e*Math.cos(s+C*o)*Math.sin(r+M*a),h.y=e*Math.cos(r+M*a),h.z=e*Math.sin(s+C*o)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),E.push(f.x,f.y,f.z),m.push(C+y,1-M),T.push(c++)}d.push(T)}for(let u=0;u<i;u++)for(let T=0;T<t;T++){let M=d[u][T+1],y=d[u][T],D=d[u+1][T],C=d[u+1][T+1];(u!==0||r>0)&&p.push(M,y,C),(u!==i-1||l<Math.PI)&&p.push(y,D,C)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(E,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Da=class n extends nr{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},jt=class n extends Wt{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],l=[],c=[],d=new I,h=new I,f=new I;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let E=g/s*o,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(E),h.y=(e+t*Math.cos(m))*Math.sin(E),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let E=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,T=(s+1)*p+g;r.push(E,m,T),r.push(m,u,T)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var es=class n extends Wt{constructor(e=new wa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new I,l=new I,c=new oe,d=new I,h=[],f=[],p=[],g=[];E(),this.setIndex(g),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function E(){for(let M=0;M<t;M++)m(M);m(o===!1?t:0),T(),u()}function m(M){d=e.getPointAt(M/t,d);let y=r.normals[M],D=r.binormals[M];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,P=Math.sin(R),b=-Math.cos(R);l.x=b*y.x+P*D.x,l.y=b*y.y+P*D.y,l.z=b*y.z+P*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+i*l.x,a.y=d.y+i*l.y,a.z=d.z+i*l.z,h.push(a.x,a.y,a.z)}}function u(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let D=(s+1)*(M-1)+(y-1),C=(s+1)*M+(y-1),R=(s+1)*M+y,P=(s+1)*(M-1)+y;g.push(D,C,P),g.push(C,R,P)}}function T(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new s0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ue=class extends Pi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function jr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function DE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},l0=class extends vo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sd,endingEnd:Sd}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case _d:o=e,a=2*t-i;break;case bd:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _d:r=e,l=2*i-t;break;case bd:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),E=g*g,m=E*g,u=-f*m+2*f*E-f*g,T=(1+f)*m+(-1.5-2*f)*E+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*E+.5*g,y=p*m-p*E;for(let D=0;D!==a;++D)o[D]=u*r[d+D]+T*r[c+D]+M*r[l+D]+y*r[h+D];return o}},c0=class extends vo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(i-t)/(s-t),h=1-d;for(let f=0;f!==a;++f)o[f]=r[c+f]*h+r[l+f]*d;return o}},d0=class extends vo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new d0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new c0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new l0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case Hc:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&DE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let E=t[h+g];if(E!==t[f+g]||E!==t[p+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let h=a*i,f=r*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Hc;var _s=class extends ti{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=oa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var h0=class extends ti{};h0.prototype.ValueTypeName="color";var f0=class extends ti{};f0.prototype.ValueTypeName="number";var u0=class extends vo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)Ki.slerpFlat(o,0,r,c-a,r,c,l);return o}},La=class extends ti{InterpolantFactoryMethodLinear(e){return new u0(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ti{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=oa;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var p0=class extends ti{};p0.prototype.ValueTypeName="vector";var m0=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}},LE=new m0,g0=class{constructor(e){this.manager=e!==void 0?e:LE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};g0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new j(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},he=class extends Mo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$l=new Pt,Ch=new I,Fh=new I,ar=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},E0=class extends ar{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=aa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vn=class extends Mo{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new E0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ph=new Pt,Xo=new I,Jl=new I,y0=class extends ar{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Xo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Xo),Jl.copy(i.position),Jl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Jl),i.updateMatrixWorld(),s.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Ph.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph)}},He=class extends Mo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new y0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},A0=class extends ar{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new A0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ih(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ih();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ih(){return 0}var D0="\\[\\]\\.:\\/",xE=new RegExp("["+D0+"]","g"),L0="[^"+D0+"]",HE="[^"+D0.replace("\\.","")+"]",BE=/((?:WC+[\/:])*)/.source.replace("WC",L0),UE=/(WCOD+)?/.source.replace("WCOD",HE),NE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",L0),OE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",L0),zE=new RegExp("^"+BE+UE+NE+OE+"$"),kE=["material","materials","bones","map"],T0=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xE,"")}static parseTrackName(e){let t=zE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);kE.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=T0;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:v0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=v0);var Oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},GE=new Eo(-1,1,1,-1,0,1),x0=class extends Wt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},VE=new x0,wo=class{constructor(e){this._mesh=new x(VE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,GE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ws=class extends Di{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_o.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new wo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var lr=class extends Di{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},za=class extends Di{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ka=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ws(Oa),this.copyPass.material.blending=li,this.clock=new xa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}lr!==void 0&&(r instanceof lr?i=!0:r instanceof za&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var of={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ro=class n extends Di{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new j(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(o,r,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new ln(o,r,{type:Fn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new ln(o,r,{type:Fn});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}let a=of;this.highPassUniforms=_o.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new oe(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let d=Oa;this.copyUniforms=_o.clone(d.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new j,this.oldClearAlpha=1,this.basic=new Xe,this.fsQuad=new wo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new cn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ro.BlurDirectionX=new oe(1,0);Ro.BlurDirectionY=new oe(0,1);var Rs=1280,Cs=720;function pe(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var H0=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Fs=(n,e,t)=>n+(e-n)*t,Zt=(n,e,t)=>{let i=H0((t-n)/(e-n));return i*i*(3-2*i)};var WE=n=>(n=H0(n),n*n*(3-2*n));function Va(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=WE((e-n[t-1][0])/(n[t][0]-n[t-1][0])),s=n[t-1][1],o=n[t][1];return Array.isArray(s)?s.map((r,a)=>Fs(r,o[a],i)):Fs(s,o,i)}return n[n.length-1][1]}var XE={uniforms:{tColor:{value:null},tDepth:{value:null},near:{value:.1},far:{value:400},focus:{value:6},range:{value:3},maxBlur:{value:22},res:{value:new oe(Rs,Cs)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tColor,tDepth;uniform float near,far,focus,range,maxBlur;uniform vec2 res;
  float lin(float z){float n=z*2.-1.;return 2.*near*far/(far+near-n*(far-near));}
  float coc(vec2 uv){float d=lin(texture2D(tDepth,uv).r);return clamp((d-focus)/(d<focus?range*.6:range),-1.,1.);}
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
  void main(){float c0=coc(vUv);float r0=abs(c0)*maxBlur;vec3 sum=texture2D(tColor,vUv).rgb;float w=1.;float rot=hash(vUv*res)*6.283;
    const float G=2.39996;for(int i=1;i<72;i++){float fi=float(i);float r=sqrt(fi/72.)*maxBlur;float an=fi*G+rot;vec2 uv=vUv+vec2(cos(an),sin(an))*r/res;float c=coc(uv);float rs=abs(c)*maxBlur;
      float k=c<c0?smoothstep(r-1.5,r+1.5,rs):smoothstep(r-1.5,r+1.5,r0);sum+=texture2D(tColor,uv).rgb*k;w+=k;}
    gl_FragColor=vec4(sum/w,1.);}`},qE={uniforms:{tDiffuse:{value:null},vig:{value:.42},exposure:{value:1},grain:{value:.016},frame:{value:0},tint:{value:new j(1,1,1)},sat:{value:1},flash:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float vig,exposure,grain,frame,sat,flash;uniform vec3 tint;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+frame)*43758.5453);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb*exposure*tint;c=aces(c*.88);
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
    vec2 q=(vUv-.5)*vec2(.86,1.);float v=smoothstep(.32,.86,length(q));c*=1.-vig*v;
    c=pow(c,vec3(1./2.2));c+=(rnd(vUv*vec2(1280.,720.))-.5)*grain;c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`},Ga=class{constructor(e){let t=this.r=new ya({canvas:e,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.setPixelRatio(1),t.setSize(Rs,Cs,!1),t.shadowMap.enabled=!0,t.shadowMap.type=M0,t.toneMapping=ci,t.outputColorSpace=ts;let i=new yo(Rs,Cs);i.type=Ci,this.rt=new ln(Rs,Cs,{type:Fn,samples:2,depthTexture:i}),this.composer=new ka(t,new ln(Rs,Cs,{type:Fn})),this.dof=new ws(XE,"tDummy"),this.dof.uniforms.tColor.value=this.rt.texture,this.dof.uniforms.tDepth.value=i,this.bloom=new Ro(new oe(Rs/2,Cs/2),.45,.75,.82),this.grade=new ws(qE),this.composer.addPass(this.dof),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.shots=[]}add(e){this.shots.push(e)}render(e){let t=this.shots.find(r=>e>=r.t0&&e<r.t1)||this.shots[this.shots.length-1];t.update(e,e-t.t0,this);let i=t.update(e,e-t.t0,this)||{},s=this.dof.uniforms,o=this.grade.uniforms;s.near.value=t.camera.near,s.far.value=t.camera.far,s.focus.value=i.focus??6,s.range.value=i.range??3,s.maxBlur.value=i.blur??20,this.bloom.strength=i.bloom??.45,this.bloom.threshold=i.bloomT??.82,this.bloom.radius=i.bloomR??.75,o.vig.value=i.vig??.42,o.exposure.value=i.exposure??1,o.sat.value=i.sat??1,o.flash.value=i.flash??0,o.frame.value=Math.floor(e*30)%97,o.tint.value.set(i.tint??"#ffffff"),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(t.scene,t.camera),this.r.setRenderTarget(null),this.composer.render()}};function rf(n,e,t,i=40){let s=new Aa;s.background=new j(t);let o=new mn(i,Rs/Cs,.08,400);return{t0:n,t1:e,scene:s,camera:o,update(){return{}}}}function af(n,e,t,i=0){n.position.set(e[0],e[1],e[2]),n.up.set(Math.sin(i),Math.cos(i),0),n.lookAt(t[0],t[1],t[2])}var In=1/420,B0=new Map;function Dn(n,e,t,i){if(B0.has(n))return B0.get(n);let s=document.createElement("canvas");s.width=e*2,s.height=t*2;let o=s.getContext("2d");o.scale(2,2),o.lineJoin="round",o.lineCap="round",i(o,e,t);let r=new qn(s);return r.colorSpace=Ot,r.anisotropy=8,r.generateMipmaps=!0,r.premultiplyAlpha=!1,B0.set(n,r),r}var Mt=n=>new Path2D(n);function hn(n,e,t){n.save(),n.fillStyle=t,n.fill(e),n.restore()}function ni(n,e,t,i,s,...o){let r=n.createLinearGradient(e,t,i,s);return o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),r}var Wa={hero:{a:"#43C4B4",b:"#27998C",c:"#1F7C72",s:"#6FDCCB",kind:"hoodie",cuff:"#2A9F93"},jaleco:{a:"#F6F4EE",b:"#D9D6CE",c:"#B9B6AE",s:"#FFFFFF",kind:"coat",cuff:"#E9E6DE",pants:"#2E3648"},terno2:{a:"#3C4C72",b:"#2A3756",c:"#1E2842",s:"#6D80A8",kind:"suit",cuff:"#F2EFE8"},terno3:{a:"#6A3A44",b:"#4C2830",c:"#381D23",s:"#8F5A66",kind:"suit",cuff:"#F2EFE8"},avental:{a:"#D2483A",b:"#AE3429",c:"#8A261D",s:"#EF7E70",kind:"hoodie",cuff:"#8A261D"},terno:{a:"#2E3442",b:"#1C2029",c:"#14171e",s:"#566072",kind:"suit",cuff:"#F2EFE8"},rosa:{a:"#F08AA0",b:"#D66A86",c:"#B44F6C",s:"#F9B6C4",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF3DA"},amarelo:{a:"#F7CC58",b:"#E3A92F",c:"#C78F22",s:"#FFE596",kind:"blouse",cuff:"#111",pants:"#59607a"},verde:{a:"#8EAE86",b:"#6F9068",c:"#58744f",s:"#B6CFAE",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF8E6"},azul:{a:"#6F97C4",b:"#4C729F",c:"#3A5A82",s:"#A3C2E0",kind:"blouse",cuff:"#111",pants:"#3a3f55"},laranja:{a:"#F2A766",b:"#DD8A45",c:"#BC6F2E",s:"#FBCB9B",kind:"hoodie",cuff:"#BC6F2E"},roxo:{a:"#A98AD0",b:"#8667B0",c:"#6D5093",s:"#CDB6E6",kind:"dress",cuff:"#111",belt:"#F2F0E6",flora:"#F6E4FF"}};function YE(n,e){return Dn("torso_"+e,300,320,t=>{if(t.translate(150,20),n.kind==="hoodie"){let i=Mt("M-92 34 Q-60 2 0 -2 Q60 2 92 34 Q106 130 104 262 L-104 262 Q-106 130 -92 34Z");hn(t,i,ni(t,-100,0,100,260,n.a,n.b)),t.fillStyle=n.c,t.globalAlpha=.3,t.fill(Mt("M60 20 Q100 40 104 262 L52 262 Q70 150 60 20Z")),t.globalAlpha=1,t.fillStyle=n.b,t.fill(Mt("M-70 26 Q0 92 70 26 Q84 44 72 70 Q0 118 -72 70 Q-84 44 -70 26Z")),t.fillStyle=n.c,t.fill(Mt("M-44 22 Q0 -4 44 22 Q30 62 0 66 Q-30 62 -44 22Z")),t.strokeStyle="#F4F4EE",t.lineWidth=5,t.beginPath(),t.moveTo(-18,66),t.lineTo(-20,126),t.moveTo(18,66),t.lineTo(20,126),t.stroke(),t.fillStyle="#F4F4EE",t.beginPath(),t.arc(-20,130,4.5,0,7),t.arc(20,130,4.5,0,7),t.fill(),t.fillStyle=n.b,t.strokeStyle=n.c,t.lineWidth=3.5;let s=Mt("M-62 164 L62 164 L78 240 L-78 240Z");t.fill(s),t.stroke(s),t.fillStyle=n.c,t.fillRect(-104,240,208,24),t.strokeStyle=n.b,t.lineWidth=2.5;for(let o=-100;o<104;o+=10)t.beginPath(),t.moveTo(o,242),t.lineTo(o,263),t.stroke()}else if(n.kind==="suit"){hn(t,Mt("M-92 26 Q-46 4 0 4 Q46 4 92 26 Q104 130 100 280 L-100 280 Q-104 130 -92 26Z"),ni(t,-100,0,100,280,n.a,n.b)),t.strokeStyle="#ffffff10",t.lineWidth=2;for(let i=-92;i<96;i+=13)t.beginPath(),t.moveTo(i,30),t.lineTo(i,280),t.stroke();t.fillStyle="#F4F2EA",t.fill(Mt("M-34 6 L34 6 L10 138 L-10 138Z")),t.fillStyle="#39AE9F",t.fill(Mt("M-13 16 L13 16 L8 30 L18 116 L0 138 L-18 116 L-8 30Z")),t.strokeStyle="#8FDCCF",t.lineWidth=2;for(let i=0;i<4;i++)t.beginPath(),t.moveTo(-10,52+i*20),t.lineTo(10,44+i*20),t.stroke();t.fillStyle=n.c,t.fill(Mt("M-34 6 L-58 22 L-46 66 L-8 146 L-12 150 L-34 6Z")),t.fill(Mt("M34 6 L58 22 L46 66 L8 146 L12 150 L34 6Z")),t.fillStyle="#39AE9F",t.fill(Mt("M-70 86 L-34 86 L-46 70 L-58 70Z")),t.fillStyle="#0d0f14",t.beginPath(),t.arc(0,176,7,0,7),t.arc(0,216,7,0,7),t.fill()}else if(n.kind==="coat")hn(t,Mt("M-88 26 Q-44 4 0 4 Q44 4 88 26 Q100 150 104 292 L-104 292 Q-100 150 -88 26Z"),ni(t,-100,0,100,290,n.a,n.b)),t.fillStyle="#39AE9F",t.fill(Mt("M-30 6 L30 6 L12 118 L-12 118Z")),t.fillStyle="#20273a",t.fillRect(-13,16,26,100),t.fillStyle=n.c,t.fill(Mt("M-30 6 L-54 24 L-30 78 L-6 128 L-12 134Z")),t.fill(Mt("M30 6 L54 24 L30 78 L6 128 L12 134Z")),t.strokeStyle=n.c,t.lineWidth=3,t.beginPath(),t.moveTo(0,130),t.lineTo(0,292),t.stroke(),t.strokeRect(-76,188,54,46),t.strokeRect(22,188,54,46),t.fillStyle="#3F6FB0",t.fillRect(44,182,5,26),t.fillStyle="#C9361F",t.fillRect(56,182,5,22);else if(n.kind==="dress"){hn(t,Mt("M-62 14 Q-30 26 0 26 Q30 26 62 14 Q78 40 58 96 L54 118 L-54 118 L-58 96 Q-78 40 -62 14Z"),ni(t,-60,0,60,120,n.a,n.b)),hn(t,Mt("M-52 118 L52 118 Q90 190 116 292 Q0 312 -116 292 Q-90 190 -52 118Z"),ni(t,-100,120,100,300,n.a,n.b)),t.fillStyle=n.belt,t.fillRect(-58,104,116,20);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;t.fillStyle=n.flora;for(let o=0;o<34;o++){let r=34+s()*250,a=r<118?52:52+(r-118)*.36,l=(s()*2-1)*a;if(!(r>100&&r<128))for(let c=0;c<5;c++)t.beginPath(),t.arc(l+Math.cos(c*1.256)*5,r+Math.sin(c*1.256)*5,3.2,0,7),t.fill()}}else hn(t,Mt("M-74 18 Q-30 30 0 30 Q30 30 74 18 Q88 110 74 196 L-74 196 Q-88 110 -74 18Z"),ni(t,-70,0,70,200,n.a,n.b)),t.fillStyle="#0a0a12",t.fill(Mt("M-22 26 L22 26 L0 64Z")),hn(t,Mt("M-68 196 L68 196 L74 276 L-74 276Z"),n.pants||"#555",null),t.fillStyle=n.belt||n.c,t.fillRect(-70,192,140,12)})}function lf(n,e,t){return Dn("sl_"+e+t,90,170,i=>{if(i.translate(45,10),n.kind==="dress"||n.kind==="blouse"){t==="u"?(hn(i,Mt("M-26 -2 Q0 -16 26 -2 Q32 34 22 54 Q0 62 -22 54 Q-32 34 -26 -2Z"),ni(i,-26,0,26,50,n.a,n.b)),i.fillStyle="#17161e",i.fillRect(-7,48,14,100)):(hn(i,Mt("M-8 -4 L8 -4 L8 136 L-8 136Z"),"#17161e",n.kind?"#FFE9C8":null,3),i.fillStyle="#3a3a48",i.fillRect(-2,0,3,130));return}let s=134,o=t==="u"?27:23,r=t==="u"?23:18;hn(i,Mt(`M${-o} 4 Q0 -22 ${o} 4 L${r} ${s} Q0 ${s+16} ${-r} ${s}Z`),ni(i,-o,0,o,0,n.a,n.b)),i.fillStyle=n.s,i.globalAlpha=.5,i.fill(Mt(`M${-o+8} 10 L${-o+16} 6 L${-r+13} ${s-6} L${-r+6} ${s-4}Z`)),i.globalAlpha=1,t==="f"&&(i.fillStyle=n.cuff,i.fill(Mt(`M-20 ${s-14} Q0 ${s-4} 20 ${s-14} L19 ${s+6} Q0 ${s+16} -19 ${s+6}Z`)))})}function ZE(){return Dn("hand",90,100,n=>{n.translate(45,14);let e=Mt("M-20 0 Q-30 22 -26 44 L-22 72 Q-16 80 -11 70 L-10 50 L-6 78 Q0 86 5 76 L5 50 L12 72 Q18 78 22 68 L18 40 L32 44 Q40 38 32 28 L18 8 Q2 -6 -20 0Z");hn(n,e,ni(n,-20,0,20,70,"#34343F","#1C1C25"),"#FFE9C8",4),n.strokeStyle="#4a4a58",n.lineWidth=2,n.beginPath(),n.moveTo(-12,18),n.quadraticCurveTo(0,8,12,16),n.stroke()})}function cf(n){return Dn("leg"+n,50,160,e=>{e.translate(25,6),e.fillStyle="#191922",e.beginPath(),e.roundRect(-9,-6,18,158,9),e.fill(),e.fillStyle="#46465a",e.fillRect(-2.5,2,3,140)})}function $E(){return Dn("foot",80,40,n=>{n.translate(26,6),hn(n,Mt("M-13 -2 L13 -2 Q40 6 42 22 L-14 22Z"),"#20202A","#FFE9C8",3),n.fillStyle="#E8E4DA",n.fillRect(-14,19,56,5)})}function JE(n="round"){return Dn("head"+n,300,300,e=>{e.translate(150,150);let t=new Path2D;t.arc(0,0,118,0,7);let i=e.createRadialGradient(10,-46,2,0,0,122);i.addColorStop(0,"#2C2E44"),i.addColorStop(.42,"#14141F"),i.addColorStop(1,"#08080E"),e.fillStyle=i,e.fill(t),e.save(),e.clip(t),e.globalAlpha=.1,e.fillStyle="#9fa4d8",e.beginPath(),e.ellipse(-4,-98,70,16,0,0,7),e.fill(),e.restore()})}var ff={open(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,18,27,e*.06,0,7),n.fill()},look(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(11,0,18,26,0,0,7),n.fill()},lookl(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(-11,0,18,26,0,0,7),n.fill()},down(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,16,18,22,0,0,7),n.fill()},wide(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,-2,23,33,0,0,7),n.fill()},small(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,10,14,0,0,7),n.fill()},happy(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,8),n.quadraticCurveTo(0,-24,22,8),n.stroke()},shut(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,-6),n.quadraticCurveTo(0,18,22,-6),n.stroke()},flat(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,2),n.lineTo(22,2),n.stroke()},smug(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-22,-6),n.lineTo(22,-6),n.quadraticCurveTo(20,24,0,24),n.quadraticCurveTo(-20,24,-22,-6),n.fill()},sad(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,e>0?-14:2),n.lineTo(19,e>0?2:-14),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,e>0?-14:2),n.fill()},angry(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,e>0?6:-14),n.lineTo(19,e>0?-14:6),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,e>0?6:-14),n.fill()},heart(n,e){n.fillStyle="#F0728C",n.beginPath(),n.moveTo(0,22),n.bezierCurveTo(-34,-2,-18,-30,0,-10),n.bezierCurveTo(18,-30,34,-2,0,22),n.fill()}};function KE(n,e){return Dn("eye_"+n+(e?"L":""),300,300,t=>{t.translate(150,150),[-1,1].forEach(i=>{t.save(),t.translate(i*42,0),ff[n](t,i),e&&(t.strokeStyle="#F6EFE6",t.lineWidth=3.5,[0,1,2].forEach(s=>{t.beginPath(),t.moveTo(i*(8+s*6),-22+s*3),t.quadraticCurveTo(i*(16+s*7),-34+s*2,i*(26+s*6),-36+s*5),t.stroke()})),t.restore()}),e&&(t.fillStyle="#E8667F55",[-1,1].forEach(i=>{t.beginPath(),t.ellipse(i*48,40,26,13,0,0,7),t.fill()}))})}function QE(n,e,t){return Dn("hair_"+n+e,420,500,i=>{if(i.translate(210,170),n==="long"){let s=Mt("M-130 -24 Q-136 -146 0 -152 Q136 -146 130 -24 Q150 120 128 250 Q0 276 -128 250 Q-150 120 -130 -24Z");hn(i,s,ni(i,-120,-150,120,250,e,t||e)),i.strokeStyle="#ffffff30",i.lineWidth=7,[[-90,-100,-118,180],[-60,-128,-70,40],[86,-100,112,200],[54,-130,70,60],[10,-146,20,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.25,(r+l)/2,a,l),i.stroke()})}if(n==="bun"){let s=new Path2D;s.arc(0,-152,46,0,7),hn(i,s,e);let o=Mt("M-126 -24 Q-128 -128 0 -132 Q128 -128 126 -24 Q124 14 114 34 Q90 -40 0 -60 Q-90 -40 -114 34 Q-124 14 -126 -24Z");hn(i,o,e),i.strokeStyle="#ffffff33",i.lineWidth=6,i.beginPath(),i.moveTo(-60,-112),i.quadraticCurveTo(-10,-128,40,-112),i.stroke()}if(n==="afro"){let s=(o,r,a)=>{let l=new Path2D;l.arc(o,r,a,0,7),hn(i,l,e)};[[-118,-20,52],[-104,-82,56],[-58,-130,58],[0,-148,60],[58,-130,58],[104,-82,56],[118,-20,52],[-118,40,44],[118,40,44]].forEach(o=>s(...o)),i.strokeStyle="#ffffff22",i.lineWidth=4,[[-70,-120],[-10,-140],[60,-118],[100,-70],[-100,-66]].forEach(([o,r])=>{i.beginPath(),i.arc(o,r,26,3.6,5.4),i.stroke()})}if(n==="bob"){let s=Mt("M-128 -20 Q-132 -146 0 -150 Q132 -146 128 -20 Q130 74 104 104 L-104 104 Q-130 74 -128 -20Z");hn(i,s,ni(i,0,-150,0,100,e,t||e)),i.strokeStyle="#ffffff30",i.lineWidth=6,[[-80,-110,-112,70],[78,-112,110,70],[0,-142,4,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.22,(r+l)/2,a,l),i.stroke()})}n==="old"&&[[-1],[1]].forEach(([s])=>{[[118,-30,40],[132,18,44],[112,62,34],[92,-66,30]].forEach(([o,r,a])=>{let l=new Path2D;l.arc(s*o,r,a,0,7),hn(i,l,"#E9E9EF")})})})}var df=(n,e={})=>new Xe({map:n,alphaTest:.5,alphaToCoverage:!0,side:yt,...e}),hf=new Map,U0=new Map,jE=[];function e4(n){if(U0.has(n))return U0.get(n);let e=n.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d"),s=7;for(let r=0;r<16;r++){let a=r/16*6.283;i.drawImage(e,Math.cos(a)*s,Math.sin(a)*s)}i.globalCompositeOperation="source-in",i.fillStyle="#FFFFFF",i.fillRect(0,0,t.width,t.height);let o=new qn(t);return o.colorSpace=Ot,o.anisotropy=8,U0.set(n,o),o}function Pn(n,e,t,i,s,o=0,r,a=!1){let l=new ne(e*In,t*In);l.translate((e/2-i)*In,(s-t/2)*In,0);let c=df(n);r.push(c);let d=new x(l,c);if(d.position.z=o,d.castShadow=!0,!a){let f=df(e4(n),{color:"#FFE9C8"});jE.push(f);let p=new x(l,f);p.position.z=-.045-o,d.add(p)}let h=hf.get(n);return h||(h=new ji({depthPacking:So,map:n,alphaTest:.5,side:yt}),hf.set(n,h)),d.customDepthMaterial=h,d}function t4(){return Dn("blob",128,128,n=>{let e=n.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"#000000AA"),e.addColorStop(.55,"#00000055"),e.addColorStop(1,"#00000000"),n.fillStyle=e,n.fillRect(0,0,128,128)})}function n4(){return Dn("halo",256,512,n=>{let e=n.createRadialGradient(128,256,10,128,256,128);e.addColorStop(0,"#FFE6C0"),e.addColorStop(.62,"#FFE6C066"),e.addColorStop(1,"#FFE6C000"),n.save(),n.translate(0,0),n.scale(1,2),n.translate(0,-128),n.fillStyle=e,n.fillRect(0,0,256,512),n.restore()})}function N0(n={}){let e=Wa[n.outfit||"hero"],t=n.outfit||"hero",i=new ie,s=[],o=new ie;i.add(o);let r=316,a=r+262,l={},c={};for(let[m,u,T]of[["L",-1,-.012],["R",1,-.01]]){let M=new ie;M.position.set(u*34*In,r*In,T);let y=new ie;y.position.y=-142*In,M.add(Pn(cf(1),50,160,25,6,0,s)),y.add(Pn(cf(1),50,160,25,6,0,s));let D=Pn($E(),80,40,26,6,.001,s);D.position.y=-142*In,u<0&&(D.scale.x=-1),y.add(D),M.add(y),o.add(M),l[m]={th:M,shin:y}}let d=Pn(YE(e,t),300,320,150,20,0,s);d.position.y=(a+4)*In,o.add(d);for(let[m,u,T]of[["L",-1,-.006],["R",1,.006]]){let M=new ie;M.position.set(u*(e.kind==="dress"?66:84)*In,(a-24)*In,T);let y=new ie;y.position.y=-124*In,M.add(Pn(lf(e,t,"u"),90,170,45,10,0,s)),y.add(Pn(lf(e,t,"f"),90,170,45,10,.001,s));let D=Pn(ZE(),90,100,45,14,.002,s);D.position.y=-128*In,D.scale.set(u>0?-.8:.8,.8,1),y.add(D),M.add(y),o.add(M),c[m]={u:M,f:y,hand:D}}let h=new ie;if(h.position.set(0,(a+104)*In,.02),o.add(h),n.hair){let m=Pn(QE(n.hair,n.hairc||"#4a2c1a",n.hairhi),420,500,210,170,-.03,s);h.add(m)}if(h.add(Pn(JE(),300,300,150,150,0,s)),n.hair&&n.hair!=="old"&&n.hair!=="afro"){let m=Pn(Dn("fringe_"+n.hair+(n.hairc||""),300,300,u=>{u.translate(150,150);let T=n.hairc||"#4a2c1a";u.fillStyle=T,u.fill(Mt(n.hair==="bun"?"M-122 -18 Q-120 -122 0 -124 Q120 -122 122 -18 Q70 -78 0 -84 Q-70 -78 -122 -18Z":"M-124 12 Q-126 -124 0 -126 Q126 -124 124 12 Q106 -44 44 -66 Q0 -76 -44 -66 Q-106 -44 -124 12Z")),u.strokeStyle="#ffffff2c",u.lineWidth=5,u.beginPath(),u.moveTo(-70,-92),u.quadraticCurveTo(-10,-114,54,-96),u.stroke()}),300,300,150,150,.003,s,!0);h.add(m)}if(n.lash){let m=Pn(Dn("earring",300,300,u=>{u.translate(150,150),[-1,1].forEach(T=>{u.strokeStyle="#F2C94C",u.lineWidth=6,u.beginPath(),u.arc(T*124,58,15,0,7),u.stroke()})}),300,300,150,150,.004,s,!0);m.castShadow=!1,h.add(m)}let f={};for(let m of Object.keys(ff)){let u=Pn(KE(m,n.lash),300,300,150,150,.002,s,!0);u.castShadow=!1,u.visible=m==="open",h.add(u),f[m]=u}if(n.glasses){let m=Pn(Dn("glasses",300,300,u=>{u.translate(150,150),u.strokeStyle="#E4E6EC",u.lineWidth=7,u.beginPath(),u.arc(-42,0,36,0,7),u.stroke(),u.beginPath(),u.arc(42,0,36,0,7),u.stroke(),u.beginPath(),u.moveTo(-6,0),u.lineTo(6,0),u.stroke()}),300,300,150,150,.004,s,!0);m.castShadow=!1,h.add(m)}if(n.hat){let m=Pn(n.hat(Dn),300,300,150,150,.006,s);h.add(m)}let p=new x(new ne(1,.4),new Xe({map:t4(),transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.012,i.add(p);let g=null;n.glow&&(g=new x(new ne(2.1,3),new Xe({map:n4(),transparent:!0,depthWrite:!1,opacity:n.glow,blending:bn,side:yt})),g.position.set(0,.95,-.09),o.add(g));let E={root:i,body:o,head:h,arms:c,legs:l,eyes:f,mats:s,torso:d,tint(m){s.forEach(u=>u.color.set(m))},eye(m){for(let u in f)f[u].visible=u===m},cheer(m,u=0,T=1){let M=m*6+u,y=Math.sin(M);E.pose({armL:[150+y*16*T,18+y*10],armR:[150-y*16*T,18-y*10],bob:Math.abs(Math.sin(M*.5))*.07*T,head:y*3,legL:[2,0],legR:[2,0]})},opacity(m){s.forEach(u=>{u.transparent=m<1,u.opacity=m,u.alphaTest=m<1?.02:.5,u.alphaToCoverage=m>=1,u.depthWrite=m>=1}),p.material.opacity=m,g&&(g.material.opacity=(n.glow||0)*m)},pose(m={}){let u=Math.PI/180,T=m.armL||[6,4],M=m.armR||[6,4],y=m.legL||[0,0],D=m.legR||[0,0];c.L.u.rotation.z=-T[0]*u,c.L.f.rotation.z=-T[1]*u,c.R.u.rotation.z=M[0]*u,c.R.f.rotation.z=M[1]*u,l.L.th.rotation.z=-y[0]*u,l.L.shin.rotation.z=-y[1]*u,l.R.th.rotation.z=D[0]*u,l.R.shin.rotation.z=D[1]*u,h.rotation.z=(m.head||0)*u,o.rotation.z=(m.lean||0)*u,o.position.y=m.bob||0;let C=m.squash||0;o.scale.set(1-C*.5,1+C,1)},walk(m,u=1,T=1){let M=m*6.4*u,y=Math.sin(M),D=Math.cos(M);E.pose({legL:[y*15*T,Math.max(0,-y)*26*T],legR:[-y*15*T,Math.max(0,y)*26*T],armL:[8-y*12*T,6],armR:[8+y*12*T,6],bob:Math.abs(D)*.03*T,head:y*2})},place(m,u,T=0,M=1){i.position.set(m,T,u),i.scale.setScalar(M)},face(m){let u=m.position;i.rotation.y=Math.atan2(u.x-i.position.x,u.z-i.position.z),p.rotation.z=-i.rotation.y}};return E.pose(),E}function le(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let o=new qn(i);return o.colorSpace=Ot,o.anisotropy=8,o}var Ps=(n,e={})=>new ue({color:n,roughness:.88,metalness:0,...e});function A(n,e,t,i,s=0,o=0,r=0,a=!0){let l=new x(new wn(n,e,t),typeof i=="string"?Ps(i):i);return l.position.set(s,o,r),l.castShadow=a,l.receiveShadow=!0,l}function Ne(n,e,t=1){let i=le(128,128,o=>{let r=o.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.25,"#ffffff66"),r.addColorStop(1,"#ffffff00"),o.fillStyle=r,o.fillRect(0,0,128,128)}),s=new Ao(new Ms({map:i,color:n,transparent:!0,depthWrite:!1,opacity:t,blending:bn}));return s.scale.set(e,e,1),s}var uf=["#8C4A3C","#6E4152","#4F5A70","#9A6A48","#59685E","#7B3B3B"];function i4(n,e,t,i,s,o=.42){let r=pe(n),a=256*e,l=300*t,c,d=le(a,l,f=>{f.fillStyle=i,f.fillRect(0,0,a,l);for(let p=0;p<l;p+=12)for(let g=p/12%2*-14;g<a;g+=30)f.fillStyle=`rgba(${r()<.5?"255,235,215":"20,8,8"},${.03+r()*.07})`,f.fillRect(g,p,28,10);for(let p=0;p<t;p++)f.fillStyle="rgba(255,240,220,.14)",f.fillRect(0,p*300+292,a,8)}),h=le(a,l,f=>{f.fillStyle="#000",f.fillRect(0,0,a,l);let p=d.image.getContext("2d");for(let g=0;g<t;g++)for(let E=0;E<e;E++){let m=E*256+56,u=g*300+60,T=144,M=196,y=r()<o,D=r();if(p.fillStyle="#E8E0CE",p.fillRect(m-9,u-9,T+18,M+18),p.fillStyle="rgba(0,0,0,.35)",p.fillRect(m-18,u+M+9,T+36,12),p.fillStyle="rgba(245,235,215,.8)",p.fillRect(m-18,u+M+6,T+36,8),p.fillStyle=s?y?"#F7C97F":"#1C2238":r()<.5?"#7E93A8":"#94A9B6",p.fillRect(m,u,T,M),y||!s){let C=y?D<.5?"#D69A6A":"#E7AC8C":"#D9D2BE";p.fillStyle=C,p.fillRect(m,u,26,M),p.fillRect(m+T-26,u,26,M)}s||(p.fillStyle="#ffffff30",p.beginPath(),p.moveTo(m+20,u+M),p.lineTo(m+90,u),p.lineTo(m+124,u),p.lineTo(m+54,u+M),p.fill()),p.fillStyle="#E8E0CE",p.fillRect(m+T/2-3,u,6,M),p.fillRect(m,u+M*.45,T,6),y&&s&&(f.fillStyle=D<.5?"#FFC47A":"#FFD79C",f.fillRect(m,u,T,M),f.fillStyle="#000",f.fillRect(m+T/2-3,u,6,M),f.fillRect(m,u+M*.45,T,6))}d.needsUpdate=!0});return h.colorSpace=Ot,{map:d,emissiveMap:h}}function ns(n,e){let{x:t,z:i,w:s,d:o,floors:r=5,side:a=1,night:l=!0,col:c,shop:d}=e,h=pe(n),f=new ie,p=r*2.9+3.6,g=c||uf[Math.floor(h()*uf.length)],E=Math.max(2,Math.round(o/2.1)),m=i4(n,E,r,g,l,e.lit??.42),u=new ue({map:m.map,emissiveMap:m.emissiveMap,emissive:new j(l?.62:0,l?.56:0,l?.48:0),roughness:.95}),T=Ps(g),M=[a>0?u:T,a>0?T:u,Ps("#2c2730"),T,T,T],y=new x(new wn(s,r*2.9,o),M);y.position.set(t,3.6+r*1.45,i),y.castShadow=y.receiveShadow=!0,f.add(y),f.add(A(s+.5,.5,o+.5,"#3d3540",t,p+.25,i)),f.add(A(s+.3,.35,o+.3,g,t,3.6,i));let D=t+a*(s/2+.01);if(d){let C=le(1024,180,L=>{L.fillStyle=d.bg,L.fillRect(0,0,1024,180),L.fillStyle="#ffffff22",L.fillRect(0,0,1024,8),L.font=`900 ${d.size||104}px ${d.font||"Fraunces"}`,L.textAlign="center",L.textBaseline="middle",L.fillStyle=d.fg||"#FFF4DC",L.shadowColor=d.fg||"#FFF4DC",L.shadowBlur=l?26:0,L.fillText(d.name,512,96)}),R=new x(new wn(.18,1.05,o-.3),[new ue({map:C,emissiveMap:C,emissive:new j(l?.85:0,l?.85:0,l?.85:0)}),new ue({map:C,emissiveMap:C,emissive:new j(l?.85:0,l?.85:0,l?.85:0)}),Ps("#222"),Ps("#222"),Ps("#222"),Ps("#222")]);R.position.set(D+a*.1,3.25,i),a>0&&(R.scale.z=-1),R.castShadow=!0,f.add(R);let P=le(512,256,L=>{let O=L.createLinearGradient(0,0,0,256);O.addColorStop(0,d.win||"#F4C783"),O.addColorStop(1,"#D59A5C"),L.fillStyle=O,L.fillRect(0,0,512,256);let z=pe(n+9);for(let W=0;W<26;W++)L.fillStyle=["#C64236","#36AEA2","#EABA42","#D2728A","#4A86C7","#F6EFE6"][Math.floor(z()*6)],L.fillRect(z()*490,30+Math.floor(z()*3)*76,12+z()*26,52);for(let W of[84,160,236])L.fillStyle="#6b4530",L.fillRect(0,W,512,7)}),b=new ue({map:P,emissiveMap:P,emissive:new j(l?.62:.1,l?.62:.1,l?.62:.1),roughness:.25});f.add(A(.3,2.8,o-.1,"#3a2a24",D-a*.1,1.4,i));let S=new x(new ne(o-.9,2.1),b);S.rotation.y=a*Math.PI/2,S.position.set(D+a*.07,1.5,i),f.add(S);for(let L=-1;L<=1;L++)f.add(A(.08,2.3,.09,"#2a1d18",D+a*.1,1.5,i+L*(o-.9)/2));if(d.awning){let L=le(512,128,z=>{for(let W=0;W<12;W++)z.fillStyle=W%2?d.awning:"#F4EEDF",z.fillRect(W*512/12,0,42.666666666666664,128)}),O=new x(new ne(o-.3,1.3),new ue({map:L,side:yt,roughness:.9}));O.rotation.y=a*Math.PI/2,O.rotation.order="YXZ",O.rotation.x=-1,O.position.set(D+a*.55,2.56,i),O.castShadow=!0,f.add(O)}if(l){let L=new He(d.light||"#FFC88A",3.2,7,1.8);L.position.set(D+a*1.7,2.1,i),f.add(L)}}return f}function pf(n,e,t){let i=new x(new ne(n,e),t);return i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i}function s4(n="#A99D90"){let e=le(512,512,t=>{t.fillStyle=n,t.fillRect(0,0,512,512);let i=pe(4);for(let s=0;s<2400;s++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},.035)`,t.fillRect(i()*512,i()*512,2,2);t.strokeStyle="rgba(30,20,20,.42)",t.lineWidth=4,t.strokeRect(0,0,512,512)});return e.wrapS=e.wrapT=zt,e}function Xa(n,e){let t=le(1024,1024,s=>{s.fillStyle=e?"#1E1E26":"#4b4a52",s.fillRect(0,0,1024,1024);let o=pe(5);for(let r=0;r<7e3;r++)s.fillStyle=`rgba(255,255,255,${o()*.05})`,s.fillRect(o()*1024,o()*1024,2,2);s.fillStyle="#D9D2BD";for(let r=40;r<1024;r+=256)s.fillRect(504,r,14,130)});t.wrapS=t.wrapT=zt,t.repeat.set(1,12);let i=pf(9,240,new ue({map:t,roughness:.78,metalness:.05}));i.position.set(0,0,-100),n.add(i);for(let s of[-1,1]){let o=s4(e?"#8E8378":"#B8AC9D");o.repeat.set(2,100);let r=pf(4.4,240,new ue({map:o,roughness:.92}));r.position.set(s*6.7,.14,-100),n.add(r),n.add(A(.22,.16,240,e?"#B8AFA2":"#D0C6B6",s*4.55,.07,-100,!1))}}function qa(n,e,t,i,s=!0,o=5.5){let r=new ie;r.add(A(.09,3.7,.09,"#15151b",e,1.85,t)),r.add(A(.26,.3,.26,"#15151b",e,.15,t));let a=A(.26,.4,.26,new ue({color:"#FFE2AC",emissive:"#FFD089",emissiveIntensity:s?2.2:0}),e,3.85,t,!1);if(r.add(a),r.add(A(.34,.06,.34,"#15151b",e,4.08,t,!1)),s){let l=Ne("#FFB870",1.8,.4);l.position.set(e,3.85,t),r.add(l);let c=new He("#FFC688",o,11,1.6);c.position.set(e,3.5,t),r.add(c)}return n.add(r),r}var mf={};function pt(n,e,t,i=1,s=["#2E4F2C","#3B6636","#55813F","#A9B65A"],o=1){let r=new ie;r.add(A(.18*i,2.6*i,.18*i,"#2b1e18",e,1.3*i,t));let a=s.join()+o%3,l=mf[a]||(mf[a]=le(512,512,c=>{let d=pe(o%3+3),h=(f,p,g,E)=>{c.fillStyle=E,c.beginPath();for(let m=0;m<=26;m++){let u=m/26*6.283,T=g*(.86+.14*Math.sin(u*5+f)+d()*.05);c.lineTo(f+Math.cos(u)*T,p+Math.sin(u)*T)}c.fill()};for(let[f,p,g]of[[256,170,130],[150,240,118],[362,240,118],[256,300,128],[188,150,92],[324,150,92]])h(f,p,g,s[0]);for(let[f,p,g]of[[256,150,92],[160,226,80],[350,226,80],[256,270,92]])h(f,p,g,s[1]);for(let[f,p,g]of[[226,122,52],[320,196,46],[160,200,40],[262,240,46]])h(f,p,g,s[2]);c.fillStyle=s[3];for(let f=0;f<70;f++){let p=90+d()*330,g=70+d()*300;c.save(),c.translate(p,g),c.rotate(d()*3),c.beginPath(),c.ellipse(0,0,8,3.6,0,0,7),c.fill(),c.restore()}}));for(let c=0;c<3;c++){let d=new x(new ne(3.6*i,3.6*i),new ue({map:l,alphaTest:.5,side:yt,roughness:1}));d.position.set(e,3.5*i,t),d.rotation.y=c*1.05+o,d.castShadow=!0,d.customDepthMaterial=new ji({depthPacking:So,map:l,alphaTest:.5,side:yt}),r.add(d)}return n.add(r),r}function kn(n,e,t,i,s,o,r=3,a=0){let l=le(1600,900,d=>{d.clearRect(0,0,1600,900);let h=pe(r);for(let f=0;f<3;f++)for(let p=-40;p<1620;){let g=50+h()*110,E=180+h()*(f===0?660:400);if(d.fillStyle=s[f],d.fillRect(p,900-E,g,E),h()<.2&&d.fillRect(p+g/2-4,900-E-60,8,60),o)for(let m=900-E+12;m<890;m+=18)for(let u=p+8;u<p+g-8;u+=14)h()<.34&&(d.fillStyle=f===2?"#FFD999":f===1?"#E9C28C":"#A98BA0",d.fillRect(u,m,7,10));p+=g*.92}}),c=new x(new ne(t,i),new Xe({map:l,transparent:!0,fog:!1,depthWrite:!1}));return c.position.set(0,a+i/2,e),n.add(c),c}function Ze(n,e,t,i,s){let o=le(8,512,a=>{let l=a.createLinearGradient(0,0,0,512);s.forEach(([c,d])=>l.addColorStop(c,d)),a.fillStyle=l,a.fillRect(0,0,8,512)}),r=new x(new ne(t,i),new Xe({map:o,fog:!1,depthWrite:!1}));return r.position.set(0,i*.32,e),n.add(r),r}var v=(n,e={})=>new ue({color:n,roughness:.85,...e});function ye(n,e,t,i={}){let s=new x(new ne(e,t),new Xe({map:n,alphaTest:i.blend?0:.5,transparent:!!i.blend,depthWrite:!i.blend,side:yt,color:i.color||"#fff",blending:i.add?bn:Zi,fog:i.fog??!0}));return i.shadow&&(s.castShadow=!0,s.customDepthMaterial=new ji({depthPacking:So,map:n,alphaTest:.5,side:yt})),s}function Is(n,e){n.rotation.y=Math.atan2(e.position.x-n.position.x,e.position.z-n.position.z)}var O0={value:0};function Ya(n="#8E3D30",e=4,t=3){let i=le(1024,1024,s=>{s.fillStyle="#4b2a24",s.fillRect(0,0,1024,1024);let o=pe(7);for(let r=0,a=0;a<1024;a+=34,r++)for(let l=r%2*-44;l<1024;l+=88){let c=o();s.fillStyle=n,s.globalAlpha=.78+c*.22,s.fillRect(l+2,a+2,84,30),s.globalAlpha=1,s.fillStyle=`rgba(255,${200+c*40},${180+c*30},${c*.1})`,s.fillRect(l+2,a+2,84,6),c>.84&&(s.fillStyle="rgba(30,8,4,.2)",s.fillRect(l+2,a+2,84,30))}});return i.wrapS=i.wrapT=zt,i.repeat.set(e,t),i}function gf(n="#A59383",e=12,t=12){let i=le(1024,1024,s=>{s.fillStyle="#5e5248",s.fillRect(0,0,1024,1024);let o=pe(3);for(let r=0;r<16;r++)for(let a=-1;a<17;a++){let l=o();s.fillStyle=n,s.globalAlpha=.7+l*.3,s.beginPath(),s.roundRect(a*64+r%2*32+3,r*64+3,58,58,12),s.fill(),s.globalAlpha=1}});return i.wrapS=i.wrapT=zt,i.repeat.set(e,t),i}var Ef=[["#36AEA2","#1F7C72","#1A1A22",null],["#F08AA0","#C75C78","#3a2418","long"],["#F7CC58","#D39E2C","#2a1b18","afro"],["#6F97C4","#4C729F","#D9B65A","bob"],["#F2A766","#CC7E3C","#1d1412","bun"],["#A98AD0","#7E5FA8","#6b3d20","long"],["#8EAE86","#688A60","#111",null],["#E9E5DA","#C8C3B5","#8a4a26","bob"]];function r4(n,e){let[t,i,s,o]=Ef[n];return le(192,384,r=>{r.translate(96,0),r.lineCap="round",r.strokeStyle="#17161e",r.lineWidth=11,r.beginPath(),r.moveTo(-20,270),r.lineTo(-22,378),r.moveTo(20,270),r.lineTo(22,378),r.stroke(),r.strokeStyle=t,r.lineWidth=22,r.beginPath(),e?(r.moveTo(-44,148),r.lineTo(-72,58),r.moveTo(44,148),r.lineTo(72,58)):(r.moveTo(-46,148),r.lineTo(-64,240),r.moveTo(46,148),r.lineTo(64,240)),r.stroke(),r.fillStyle=t,r.beginPath(),r.roundRect(-52,128,104,150,24),r.fill(),r.fillStyle=i,r.fillRect(-52,250,104,26),r.fillStyle="#1C1C25",r.beginPath(),e?(r.arc(-74,50,13,0,7),r.arc(74,50,13,0,7)):(r.arc(-66,246,12,0,7),r.arc(66,246,12,0,7)),r.fill(),(o==="long"||o==="bob")&&(r.fillStyle=s,r.beginPath(),r.roundRect(-64,22,128,o==="long"?160:110,54),r.fill()),o==="afro"&&(r.fillStyle=s,[[-52,58],[-36,28],[0,18],[36,28],[52,58]].forEach(([l,c])=>{r.beginPath(),r.arc(l,c,34,0,7),r.fill()})),o==="bun"&&(r.fillStyle=s,r.beginPath(),r.arc(0,14,22,0,7),r.fill());let a=r.createRadialGradient(4,56,2,0,76,58);a.addColorStop(0,"#2A2C40"),a.addColorStop(1,"#0A0A12"),r.fillStyle=a,r.beginPath(),r.arc(0,76,54,0,7),r.fill(),r.fillStyle="#F6EFE6",r.beginPath(),r.ellipse(-20,76,8,12,0,0,7),r.ellipse(20,76,8,12,0,0,7),r.fill(),o&&(r.fillStyle=s,r.beginPath(),r.moveTo(-54,70),r.quadraticCurveTo(-52,22,0,22),r.quadraticCurveTo(52,22,54,70),r.quadraticCurveTo(26,40,0,40),r.quadraticCurveTo(-26,40,-54,70),r.fill())})}function Ds(n,e,t={}){let{h:i=1.75,jump:s=.1,tint:o="#ffffff",seed:r=2}=t,a=pe(r),l={};for(let c of e){let d=Math.floor(a()*Ef.length)+(a()<(t.raised??.5)?100:0);(l[d]=l[d]||[]).push(c)}for(let c in l){let d=c>=100,h=c%100,f=r4(h,d),p=new Xe({map:f,alphaTest:.5,side:yt,color:o});p.onBeforeCompile=m=>{m.uniforms.uT=O0,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float ph = ip.x*3.1 + ip.z*2.3; transformed.y += abs(sin(uT*${(5+h%3).toFixed(1)} + ph))*${s.toFixed(3)}/${i.toFixed(2)};`)};let g=new Ma(new ne(i*.5,i),p,l[c].length),E=new Jt;l[c].forEach((m,u)=>{E.position.set(m[0],(m[2]||0)+i/2,m[1]),E.rotation.y=m[3]||0;let T=.92+a()*.16;E.scale.set(T,T,1),E.updateMatrix(),g.setMatrixAt(u,E.matrix)}),g.frustumCulled=!1,n.add(g)}}function sn(n,e=2600,t=300,i=1){let s=pe(i),o=new Float32Array(e*3),r=new Float32Array(e*3);for(let h=0;h<e;h++){let f=s()*2-1,p=s()*6.283,g=Math.sqrt(1-f*f);o[h*3]=g*Math.cos(p)*t,o[h*3+1]=f*t,o[h*3+2]=g*Math.sin(p)*t;let E=.55+s()*.45,m=s();r[h*3]=E*(m>.8?1:.9),r[h*3+1]=E*.94,r[h*3+2]=E*(m<.2?.8:1)}let a=new Wt;a.setAttribute("position",new en(o,3)),a.setAttribute("color",new en(r,3));let l=le(32,32,h=>{let f=h.createRadialGradient(16,16,0,16,16,16);f.addColorStop(0,"#fff"),f.addColorStop(.35,"#ffffffaa"),f.addColorStop(1,"#ffffff00"),h.fillStyle=f,h.fillRect(0,0,32,32)}),c=new To({map:l,size:3.2,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!1,fog:!1}),d=new er(a,c);return d.frustumCulled=!1,n.add(d),d}function fn(n,e,t="#6D4A33"){let i=le(1024,1024,o=>{o.fillStyle=t,o.fillRect(0,0,1024,1024);let r=pe(8);for(let a=0;a<11;a++){let l=a*94;o.fillStyle=`rgba(${r()<.5?"255,220,180":"20,10,5"},${r()*.13})`,o.fillRect(l,0,94,1024),o.fillStyle="#21140D",o.fillRect(l,0,4,1024);let c=r()*300;for(;c<1024;)o.fillRect(l,c,94,3),c+=340+r()*300}});i.wrapS=i.wrapT=zt,i.repeat.set(n/5,e/5);let s=new x(new ne(n,e),new ue({map:i,roughness:.55}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}function un(n,e,t="#D6D3C9",i="#C8C5BA",s=8){let o=le(256,256,a=>{a.fillStyle=t,a.fillRect(0,0,256,256),a.fillStyle=i,a.fillRect(0,0,128,128),a.fillRect(128,128,128,128)});o.wrapS=o.wrapT=zt,o.repeat.set(n/s*4,e/s*4);let r=new x(new ne(n,e),new ue({map:o,roughness:.3,metalness:.05}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function Li(n,e,t="#FFD9A0",i=.22){let s=le(64,256,r=>{let a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,t+"FF"),a.addColorStop(1,t+"00"),r.fillStyle=a,r.fillRect(0,0,64,256);let l=r.createLinearGradient(0,0,64,0);l.addColorStop(0,"#000000"),l.addColorStop(.25,"#00000000"),l.addColorStop(.75,"#00000000"),l.addColorStop(1,"#000000"),r.globalCompositeOperation="destination-out",r.fillStyle=l,r.fillRect(0,0,64,256)});return new x(new ne(n,e),new Xe({map:s,transparent:!0,opacity:i,depthWrite:!1,blending:bn,side:yt,fog:!1}))}function Ls(n,e,t,i=1,s="#C76B4A",o="#3E8A52"){let r=new ie,a=new x(new Ve(.3,.22,.5,20),v(s));a.position.y=.25,a.castShadow=!0,r.add(a);let l=le(256,256,d=>{d.clearRect(0,0,256,256);for(let h=0;h<9;h++)d.save(),d.translate(128,250),d.rotate((h-4)*.3),d.fillStyle=h%2?o:"#5BA868",d.beginPath(),d.ellipse(0,-110,20,110,0,0,7),d.fill(),d.restore()}),c=ye(l,1.5,1.5,{shadow:!0});return c.position.y=1.15,r.add(c),r.leaf=c,r.position.set(n,e,t),r.scale.setScalar(i),r}function Co(n,e,t,i="#2A1E18"){let s=new ie;s.add(A(n+.08,e+.08,.04,i,0,0,0));let o=le(Math.round(n*400),Math.round(e*400),t),r=new x(new ne(n,e),new ue({map:o,roughness:.8}));return r.position.z=.025,s.add(r),s}function ct(n,e,t,i=1.2){return new x(new ne(n,e),new ue({color:"#000",emissive:t,emissiveIntensity:i}))}function Be(n,e,t,i=10,s=60){let o=new hi(n,e);return o.position.set(...t),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-i,right:i,top:i,bottom:-i,far:s}),o.shadow.bias=-6e-4,o.shadow.radius=4,o}function cr(n,e={}){let{wall:t="#9A4632",night:i=!1,floor:s="#7A5236",win:o=!0}=e;n.fog=new fe(i?"#2A1E2E":"#E9B48C",i?.02:.008),o&&(Ze(n,-60,220,120,i?[[0,"#0E1030"],[.6,"#2A2252"],[1,"#6B3A62"]]:[[0,"#7FA6D8"],[.55,"#F2C4A0"],[1,"#FFD9A8"]]),kn(n,-50,220,30,i?["#2F2748","#3B2F54","#4A3A5E"]:["#C48A86","#B07A80","#9C6E7A"],i,4));let r=Ya(t,2,2),a=()=>new ue({map:r,roughness:.95});if(o){[[-5.4,2.6,7,5.2],[5.4,2.6,7,5.2],[0,.5,3.8,1],[0,4.7,3.8,.8]].forEach(([p,g,E,m])=>n.add(A(E,m,.3,a(),p,g,-3)));for(let[p,g,E,m]of[[-1.9,2.6,.12,3.4],[1.9,2.6,.12,3.4],[0,2.6,.07,3.3],[0,4.3,3.9,.12],[0,1.05,4,.16]])n.add(A(E,m,.2,"#EDE7DA",p,g,-2.95))}else n.add(A(18,5.2,.3,a(),0,2.6,-3));n.add(fn(18,12,s));let l=Co(.9,1.2,p=>{p.fillStyle="#F2E6CC",p.fillRect(0,0,360,480),p.fillStyle="#E8667F",p.beginPath(),p.arc(180,200,110,0,7),p.fill(),p.fillStyle="#36AEA2",p.fillRect(0,330,360,150)});l.position.set(-3.6,2.8,-2.83),n.add(l),n.add(Ls(4.4,0,-2.4,1.1)),n.add(Ls(-5,0,-2.4,.9,"#36AEA2")),n.add(new he(i?"#6E74C0":"#B9C8F0","#6A4430",i?.7:.9));let c=Be(i?"#9FB0FF":"#FFD6A0",i?.9:2.4,[3,7,-10],9,40);c.target.position.set(-1,0,0),n.add(c,c.target);let d=new He("#FFB56E",i?10:4,8,1.6);d.position.set(3.4,2.2,-1.2),n.add(d);let h=new x(new Ve(.18,.3,.34,24),new ue({color:"#F6DDA4",emissive:"#FFB866",emissiveIntensity:1.2}));h.position.set(3.6,1.9,-1.9),n.add(h),n.add(A(.04,1.7,.04,"#222",3.6,.85,-1.9));let f=Ne("#FFC07A",1.2,.35);f.position.copy(h.position),n.add(f)}var yf=[{name:"PANADER\xCDA",bg:"#6C4A2C",fg:"#FFE7B8",awning:"#3E7A5C"},{name:"FARMACIA",bg:"#2F6E5A",fg:"#F0FFF4"},{name:"LUNA CAF\xC9",bg:"#A85A36",fg:"#FFE3C8",awning:"#D94F58",font:"Caveat",size:120},{name:"LIBROS",bg:"#3A4F7A",fg:"#FFF0C8"},{name:"FLORES",bg:"#B04463",fg:"#FFF2E2",awning:"#EFEDE0"}];function dr(n,e={}){let{night:t=!1,seed:i=0,lit:s=.25,dusk:o=!1}=e;n.fog=new fe(t?"#2A2240":o?"#C88A7A":"#F7CFA4",t?.012:.009),Ze(n,-170,500,240,t?[[0,"#0E1030"],[.5,"#2A2252"],[.8,"#5B3460"],[1,"#8A4A6A"]]:o?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.5,"#CFD8DC"],[.8,"#FBD7A6"],[1,"#FFE7BE"]]),kn(n,-150,420,90,t?["#2F2748","#3B2F54","#4A3A5E"]:["#B89AA0","#A98E9A","#9A8592"],t||o,21),Xa(n,t||o);let r=6,a=0;for(;r>-90;){let l=7+a*37%5;n.add(ns(100+a+i,{x:13,z:r-l/2,w:8,d:l,floors:4+a%3,side:-1,night:t||o,lit:s,shop:yf[(a+i)%5]})),n.add(ns(200+a+i,{x:-13,z:r-l/2,w:8,d:l,floors:5+a%3,side:1,night:t||o,lit:s,shop:yf[(a+2+i)%5]})),r-=l,a++}for(let l=0;l<6;l++)pt(n,5.2,-6-l*11,1.2,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],l),qa(n,-5,-3-l*12,1,t||o);n.add(new he(t?"#8E86C8":"#E9EEFF","#6A5A4A",t?.8:1.05)),n.add(Be(t?"#B9B0F0":o?"#FFB080":"#FFD29A",t?1:2.8,[-20,16,10],30,90))}var se=(n,e,t,i,s,o,r=0)=>{n.fillStyle=o,n.beginPath(),n.ellipse(e,t,i,s,r,0,7),n.fill()},dt=(n,e,t,i,s,o,r)=>{n.fillStyle=r,n.beginPath(),n.roundRect(e,t,i,s,o),n.fill()},St=(n,e,t)=>{n.fillStyle=t,n.beginPath(),n.moveTo(...e[0]);for(let i of e.slice(1))n.lineTo(...i);n.closePath(),n.fill()},Fo={perro:[520,440,n=>{se(n,250,300,150,90,"#C98E5E"),se(n,250,330,100,50,"#E9C49A"),dt(n,120,330,34,100,14,"#B5784A"),dt(n,340,330,34,100,14,"#B5784A"),dt(n,180,340,34,90,14,"#C98E5E"),dt(n,300,340,34,90,14,"#C98E5E"),n.strokeStyle="#B5784A",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.moveTo(390,260),n.quadraticCurveTo(470,200,450,150),n.stroke(),se(n,180,170,110,100,"#C98E5E"),se(n,100,140,40,80,"#8A5A34",-.3),se(n,262,140,40,80,"#8A5A34",.3),se(n,180,220,54,40,"#E9C49A"),se(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],viejo:[520,440,n=>{se(n,250,300,150,90,"#C9A07E"),se(n,250,330,100,50,"#EEDCC4"),dt(n,120,330,34,100,14,"#B5906A"),dt(n,340,330,34,100,14,"#B5906A"),dt(n,180,340,34,90,14,"#C9A07E"),dt(n,300,340,34,90,14,"#C9A07E"),se(n,180,170,110,100,"#C9A07E"),se(n,100,140,40,80,"#9A7A5A",-.3),se(n,262,140,40,80,"#9A7A5A",.3),se(n,180,220,60,46,"#F4F0E8"),se(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],gato:[420,440,n=>{se(n,220,320,110,90,"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=24,n.lineCap="round",n.beginPath(),n.moveTo(320,340),n.quadraticCurveTo(400,280,370,180),n.stroke(),se(n,180,170,100,92,"#E9853A"),St(n,[[96,120],[110,30],[160,100]],"#E9853A"),St(n,[[264,120],[250,30],[200,100]],"#E9853A"),n.strokeStyle="#C96A22",n.lineWidth=9;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(150+e*30,90),n.lineTo(160+e*30,120),n.stroke();se(n,180,215,16,11,"#E8667F"),n.strokeStyle="#FFFFFF",n.lineWidth=4;for(let e of[-1,1])for(let t=0;t<3;t++)n.beginPath(),n.moveTo(180+e*30,220+t*8),n.lineTo(180+e*110,205+t*18),n.stroke()},[.43,.34],20,.8],loro:[300,440,n=>{se(n,150,260,80,130,"#3FA34D"),se(n,150,140,80,80,"#3FA34D"),St(n,[[150,380],[110,440],[190,440]],"#2F6E9A"),se(n,150,300,56,70,"#F2C14E"),St(n,[[200,150],[250,180],[205,200]],"#2A2A34"),se(n,120,90,26,18,"#C9361F")},[.48,.3],18,.5],paloma:[360,300,n=>{se(n,170,190,130,80,"#8D94A8"),se(n,90,110,56,52,"#7A8296"),se(n,120,150,40,26,"#5FA898",.3),St(n,[[40,110],[0,122],[40,128]],"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=8,n.beginPath(),n.moveTo(160,260),n.lineTo(150,296),n.moveTo(200,260),n.lineTo(210,296),n.stroke(),se(n,280,170,70,30,"#6A7084",-.3)},[.25,.34],14,.5],mosquito:[300,240,n=>{se(n,150,130,70,22,"#3A3040"),se(n,90,120,34,30,"#3A3040"),n.strokeStyle="#3A3040",n.lineWidth=5,n.beginPath(),n.moveTo(60,120),n.lineTo(0,130),n.stroke();for(let e=0;e<3;e++)n.beginPath(),n.moveTo(130+e*30,145),n.lineTo(110+e*34,230),n.stroke();se(n,150,70,60,26,"rgba(220,240,255,.8)",-.4),se(n,190,76,50,22,"rgba(220,240,255,.7)",.3)},[.28,.48],12,.25],pradera:[300,380,n=>{se(n,150,260,90,120,"#C9A06A"),se(n,150,290,56,80,"#EBD3A8"),se(n,150,120,74,70,"#C9A06A"),se(n,100,70,18,14,"#A87A44"),se(n,200,70,18,14,"#A87A44"),se(n,150,156,14,10,"#1A1A24"),dt(n,92,200,26,70,12,"#A87A44"),dt(n,182,200,26,70,12,"#A87A44")},[.5,.28],14,.45],abeja:[300,240,n=>{se(n,160,140,100,64,"#F2C14E"),n.fillStyle="#1A1A24";for(let e=0;e<3;e++)n.fillRect(120+e*40,80,20,120);se(n,64,130,46,44,"#1A1A24"),se(n,140,60,60,34,"rgba(230,246,255,.85)",-.4),se(n,200,64,54,30,"rgba(230,246,255,.8)",.3),St(n,[[258,140],[296,134],[258,150]],"#1A1A24")},[.2,.5],13,.35],delfin:[600,300,n=>{se(n,300,160,250,80,"#6F9FC4"),se(n,300,200,200,40,"#D8E8F4"),St(n,[[60,150],[0,168],[62,178]],"#6F9FC4"),St(n,[[300,90],[360,20],[370,100]],"#5A88AC"),St(n,[[530,150],[600,90],[590,160],[600,230],[530,175]],"#5A88AC"),St(n,[[260,220],[230,290],[300,230]],"#5A88AC")},[.2,.45],16,2],elefante:[600,520,n=>{se(n,320,280,220,150,"#9A9AA8");for(let e of[170,240,390,460])dt(n,e,360,70,160,20,"#8A8A98");se(n,170,200,120,110,"#9A9AA8"),se(n,270,190,100,130,"#8A8A9A",.2),n.strokeStyle="#9A9AA8",n.lineWidth=46,n.lineCap="round",n.beginPath(),n.moveTo(110,260),n.quadraticCurveTo(60,380,110,460),n.stroke(),St(n,[[130,280],[110,330],[150,300]],"#F4F0E4")},[.24,.34],20,3],cachalote:[900,320,n=>{dt(n,20,60,560,220,110,"#4A5A6E"),se(n,600,180,220,90,"#4A5A6E"),St(n,[[780,170],[900,90],[870,180],[900,270],[780,200]],"#3E4C60"),dt(n,80,250,380,20,10,"#6A7A8E")},[.12,.45],20,8],pollo:[320,360,n=>{se(n,170,230,120,100,"#FBF7EC"),se(n,120,120,66,64,"#FBF7EC"),St(n,[[100,50],[120,20],[140,52],[160,24],[170,62]],"#E2483A"),St(n,[[60,120],[20,132],[60,144]],"#F2C14E"),se(n,74,160,12,20,"#E2483A"),n.strokeStyle="#F2C14E",n.lineWidth=9,n.beginPath(),n.moveTo(150,320),n.lineTo(140,360),n.moveTo(200,320),n.lineTo(210,360),n.stroke(),se(n,270,200,40,70,"#EDE6D4",.4)},[.36,.32],14,.5],vaca:[620,460,n=>{se(n,340,220,230,130,"#FBF7EC");for(let[e,t,i]of[[300,180,50],[420,250,40],[240,260,34]])se(n,e,t,i,i*.8,"#2A2A34");for(let e of[190,260,410,480])dt(n,e,300,50,150,16,"#EDE6D4");se(n,140,160,100,92,"#FBF7EC"),se(n,120,220,70,46,"#F2B4C0"),St(n,[[80,80],[60,40],[104,72]],"#C9A06A"),St(n,[[200,80],[220,40],[176,72]],"#C9A06A")},[.2,.28],18,2.2],cerdo:[480,360,n=>{se(n,250,200,200,120,"#F2A8B8");for(let e of[110,170,300,360])dt(n,e,260,44,90,14,"#E890A4");se(n,120,170,34,24,"#E06A84"),St(n,[[160,70],[150,30],[196,70]],"#E890A4"),St(n,[[250,70],[270,30],[226,70]],"#E890A4"),n.fillStyle="#B04A64",n.beginPath(),n.arc(110,170,6,0,7),n.arc(130,170,6,0,7),n.fill()},[.3,.34],16,1.4],gorila:[460,520,n=>{se(n,230,320,170,170,"#2E2E38"),se(n,230,160,110,104,"#2E2E38"),se(n,230,190,70,56,"#5A5A68"),dt(n,40,260,70,240,30,"#2E2E38"),dt(n,350,260,70,240,30,"#2E2E38")},[.5,.28],16,1.6],jirafa:[400,900,n=>{dt(n,160,120,70,560,30,"#F2C14E"),se(n,230,700,150,110,"#F2C14E");for(let e of[120,180,290,340])dt(n,e,760,30,140,12,"#E2A83A");se(n,190,110,80,60,"#F2C14E"),dt(n,160,20,12,50,6,"#8A5A2A"),dt(n,210,20,12,50,6,"#8A5A2A"),n.fillStyle="#B5784A";for(let e=0;e<18;e++)n.beginPath(),n.ellipse(170+e%3*25,200+e*30,12,16,0,0,7),n.fill()},[.47,.1],14,1.8],lobo:[560,420,n=>{se(n,300,260,190,100,"#8A8E9A"),se(n,300,300,120,50,"#C8CCD4");for(let e of[160,220,360,420])dt(n,e,320,36,100,14,"#7A7E8A");se(n,140,170,96,90,"#8A8E9A"),St(n,[[80,120],[90,40],[130,100]],"#7A7E8A"),St(n,[[200,120],[190,40],[150,100]],"#7A7E8A"),St(n,[[60,190],[10,210],[70,230]],"#8A8E9A"),n.strokeStyle="#8A8E9A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(480,250),n.quadraticCurveTo(540,300,530,370),n.stroke()},[.26,.38],18,1.4],leon:[600,460,n=>{se(n,340,280,200,110,"#E2A83A");for(let e of[200,260,400,460])dt(n,e,330,44,120,16,"#D29A30");se(n,170,200,150,150,"#A8642A"),se(n,170,210,96,92,"#E2A83A"),se(n,170,260,30,20,"#7A4A2A"),n.strokeStyle="#E2A83A",n.lineWidth=16,n.beginPath(),n.moveTo(530,250),n.quadraticCurveTo(600,300,580,380),n.stroke()},[.28,.4],18,2],pulpo:[420,420,n=>{se(n,210,150,130,120,"#E8667F"),n.strokeStyle="#E8667F",n.lineWidth=26,n.lineCap="round";for(let e=0;e<8;e++)n.beginPath(),n.moveTo(110+e*28,240),n.quadraticCurveTo(80+e*36+Math.sin(e)*40,340,60+e*44,400),n.stroke()},[.5,.34],18,1],hormiga:[300,300,n=>{se(n,230,190,60,46,"#3A2A2A"),se(n,150,180,40,34,"#3A2A2A"),se(n,80,150,50,46,"#3A2A2A"),n.strokeStyle="#3A2A2A",n.lineWidth=7;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(140+e*20,200),n.lineTo(110+e*40,280),n.stroke();n.beginPath(),n.moveTo(70,110),n.lineTo(40,40),n.moveTo(90,108),n.lineTo(110,40),n.stroke()},[.27,.5],13,.35],ciervo:[520,520,n=>{se(n,300,300,170,80,"#B5784A"),se(n,300,330,110,40,"#E9C49A");for(let e of[170,220,360,410])dt(n,e,330,26,180,12,"#9A6238");dt(n,120,120,60,200,26,"#B5784A"),se(n,130,110,70,56,"#B5784A"),se(n,80,130,30,22,"#3A2A22"),St(n,[[150,70],[200,30],[170,90]],"#9A6238"),n.strokeStyle="#7A5230",n.lineWidth=12,n.lineCap="round",n.beginPath(),n.moveTo(120,60),n.lineTo(90,10),n.moveTo(105,35),n.lineTo(60,25),n.moveTo(150,60),n.lineTo(180,8),n.moveTo(165,32),n.lineTo(210,22),n.stroke(),se(n,470,270,26,20,"#F4F0E4")},[.25,.2],18,1.4],alce:[600,560,n=>{se(n,340,300,200,110,"#5A3E2A");for(let e of[190,250,400,460])dt(n,e,360,34,190,14,"#4A3222");dt(n,110,150,90,200,36,"#5A3E2A"),se(n,110,160,80,66,"#5A3E2A"),se(n,60,200,54,46,"#6A4A34"),se(n,40,200,12,10,"#2A1A12"),n.fillStyle="#C8AE84",n.beginPath(),n.ellipse(70,70,70,30,-.3,0,7),n.ellipse(170,70,70,30,.3,0,7),n.fill()},[.2,.28],16,2],jabali:[480,340,n=>{se(n,250,190,190,110,"#5E4A3E"),n.fillStyle="#4A3A30";for(let e=0;e<9;e++)St(n,[[150+e*22,90],[160+e*22,60],[172+e*22,92]],"#4A3A30");for(let e of[110,170,300,360])dt(n,e,250,40,90,14,"#4A3A30");se(n,90,200,70,60,"#5E4A3E"),se(n,30,220,34,28,"#7A6050"),St(n,[[50,240],[30,200],[62,236]],"#F4F0E4"),St(n,[[100,130],[90,100],[126,136]],"#4A3A30")},[.18,.5],14,1.2],caballo:[620,560,n=>{se(n,330,280,200,100,"#8A5A3A");for(let e of[190,240,400,450])dt(n,e,320,34,230,14,"#7A4A2E");dt(n,120,100,80,220,36,"#8A5A3A"),n.save(),n.translate(110,110),n.rotate(-.5),dt(n,-50,-40,160,66,30,"#8A5A3A"),n.restore(),n.fillStyle="#2A1A12",n.fillRect(170,70,30,200),St(n,[[110,60],[120,20],[140,64]],"#7A4A2E"),n.strokeStyle="#2A1A12",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],16,2.2]},Za={perro:[[.35,.39],.3],viejo:[[.35,.39],.3],gato:[[.43,.39],.34],loro:[[.5,.32],.4],paloma:[[.25,.37],.24],mosquito:[[.3,.5],.2],pradera:[[.5,.3],.36],abeja:[[.21,.54],.24],delfin:[[.2,.5],.12],elefante:[[.28,.38],.2],cachalote:[[.12,.45],.06],pollo:[[.37,.33],.32],vaca:[[.22,.33],.2],cerdo:[[.3,.4],.18],gorila:[[.5,.29],.3],jirafa:[[.47,.12],.3],lobo:[[.25,.4],.22],leon:[[.28,.44],.22],pulpo:[[.5,.34],.4],hormiga:[[.27,.48],.26]};Object.assign(Za,{ciervo:[[.24,.2],.14],alce:[[.18,.3],.12],jabali:[[.17,.55],.14],caballo:[[.22,.2],.1]});for(let n in Za)Fo[n][3]=Za[n][0],Fo[n][4]=Za[n][1];Fo.pato=[380,400,n=>{se(n,210,280,150,100,"#F6D44A"),se(n,290,250,70,50,"#E8BC30",-.4),se(n,130,140,86,82,"#F6D44A"),se(n,40,160,56,22,"#F2913A"),se(n,46,172,46,14,"#E07A2A"),n.strokeStyle="#F2913A",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(180,370),n.lineTo(170,398),n.moveTo(240,370),n.lineTo(250,398),n.stroke(),St(n,[[340,250],[380,220],[360,280]],"#F6D44A")},[.36,.3],.3,1];Fo.dragon=[480,440,n=>{se(n,250,300,140,110,"#7BC86A"),se(n,250,330,90,70,"#D8F0B8");for(let e=0;e<4;e++)St(n,[[170+e*50,200],[190+e*50,150],[210+e*50,200]],"#F2913A");se(n,380,210,80,50,"#9AD884",-.6),se(n,130,160,100,92,"#7BC86A"),se(n,70,190,46,34,"#9AD884"),St(n,[[100,80],[90,30],[130,74]],"#F2913A"),St(n,[[160,76],[170,26],[190,80]],"#F2913A"),dt(n,160,380,40,56,18,"#6AB05A"),dt(n,290,380,40,56,18,"#6AB05A"),n.strokeStyle="#7BC86A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(380,330),n.quadraticCurveTo(470,360,450,280),n.stroke(),n.strokeStyle="rgba(0,0,0,.25)",n.lineWidth=4,n.setLineDash([10,8]),n.beginPath(),n.moveTo(250,200),n.lineTo(250,400),n.stroke()},[.28,.34],.3,1.6];Fo.caballoB=[620,560,n=>{se(n,330,280,200,100,"#F4F0E8");for(let e of[190,240,400,450])dt(n,e,320,34,230,14,"#E4DED2");dt(n,120,100,80,220,36,"#F4F0E8"),n.save(),n.translate(110,110),n.rotate(-.5),dt(n,-50,-40,160,66,30,"#F4F0E8"),n.restore(),n.fillStyle="#E8D8A8",n.fillRect(170,70,30,200),St(n,[[110,60],[120,20],[140,64]],"#E4DED2"),n.strokeStyle="#E8D8A8",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],.1,2.2];var $a={},Af=n=>$a["e"+n]||($a["e"+n]=le(128,64,e=>{e.clearRect(0,0,128,64),e.fillStyle="#FBF7EC",e.strokeStyle="#FBF7EC",e.lineWidth=9,e.lineCap="round";for(let t of[32,96])if(n==="happy")e.beginPath(),e.arc(t,40,16,Math.PI*1.1,Math.PI*1.9),e.stroke();else if(n==="flat"||n==="shut")e.beginPath(),e.moveTo(t-16,34),e.lineTo(t+16,34),e.stroke();else if(n==="sad")e.beginPath(),e.ellipse(t,36,13,16,0,0,7),e.fill(),e.fillStyle="#1A1A24",e.fillRect(t-16,18,32,10),e.fillStyle="#FBF7EC";else{let i=n==="wide"?17:13;e.beginPath(),e.ellipse(t,32,i,i*1.25,0,0,7),e.fill(),n==="look"&&(e.fillStyle="#1A1A24",e.beginPath(),e.arc(t+5,34,5,0,7),e.fill(),e.fillStyle="#FBF7EC")}}));function Tf(n,e={}){let[t,i,s,o,r,a]=Fo[n],l=$a[n]||($a[n]=le(t,i,s)),c=a*i/t,d=new ie,h=new ie;d.add(h);let f=ye(l,a,c,{shadow:!0});f.position.y=c/2,h.add(f);let p=new x(new ne(r*a,r*a*.5),new Xe({map:Af("open"),transparent:!0,depthWrite:!1}));p.position.set(-a/2+o[0]*a,c-o[1]*c,.01),h.add(p);let g=new x(new qt(a*.45,24),new Xe({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.y=.35,g.position.y=.01,d.add(g),e.flip&&(h.scale.x=-1);let E={root:d,card:h,kind:n,h:c,w:a,eye(m){p.material.map=Af(m)},face(m){let u=new I;d.getWorldPosition(u),h.rotation.y=Math.atan2(m.position.x-u.x,m.position.z-u.z)},talk(m,u=!0){f.position.y=c/2+(u?Math.abs(Math.sin(m*14))*c*.015:0),h.scale.y=u?1+Math.sin(m*14)*.012:1},place(m,u,T=0,M=1){return d.position.set(m,T,u),d.scale.setScalar(M),E}};return E}var is=(n,e,t=200,i=200,s)=>{let o=new x(new ne(t,i),s?new ue({map:s,roughness:.95}):v(e,{roughness:1}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},z0=(n,e=1)=>{n.add(new he("#E9EEFF","#B08A6A",1.05*e)),n.add(Be("#FFD29A",3*e,[-14,16,10],20,70))},te={sala:(n,e)=>cr(n,{wall:e.wall||"#2F6E68",night:e.night,win:e.win??!0}),quarto:(n,e)=>{cr(n,{wall:"#9A4632",night:e.night}),n.add(A(2.4,.45,3.2,v("#6B4A33"),-1.7,.25,-1.4)),n.add(A(2.3,.3,3,v("#F3EEE4"),-1.7,.6,-1.4)),n.add(A(2.38,.22,2,v("#4A86C7",{roughness:.9}),-1.7,.8,-.7)),n.add(A(.8,.22,.5,v("#FFFFFF"),-1.7,.82,-2.5))},rua:(n,e)=>dr(n,{seed:e.seed||0,night:e.night,dusk:e.dusk}),parque:(n,e)=>{n.fog=new fe(e.dusk?"#E8A880":"#F2D8B8",.02),Ze(n,-100,500,200,e.dusk?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFD8DC"],[1,"#FFE7BE"]]),kn(n,-80,400,40,["#B89AA0","#A98E9A","#9A8592"],!!e.dusk,5),is(n,"#7A9A50");for(let t=0;t<12;t++)pt(n,-12+t*2.3,-7-t%3*2.5,1.4,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],t);n.add(A(2.4,.1,.5,v("#8E6242"),-3.4,.5,-2.2)),n.add(A(2.4,.5,.08,v("#8E6242"),-3.4,.8,-2.45));for(let t=0;t<3;t++)qa(n,-6+t*6,-4,1,!!e.dusk);n.add(new he("#E9EEFF","#B08A6A",1)),n.add(Be(e.dusk?"#FFB080":"#FFD29A",e.dusk?2.2:3,[-10,12,8],14,50))},plaza:(n,e)=>{dr(n,{seed:e.seed||2}),is(n,"",60,60,gf("#B49F8C",24,24)).position.set(0,.01,-10)},granja:(n,e)=>{n.fog=new fe("#F2D8B8",.012),Ze(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),is(n,"#8AAA58");let t=new ie;t.add(A(6,4,5,v("#B5402E"),0,2,0));let i=new x(new Ve(.01,4.4,2.2,4),v("#5A3A2A"));i.rotation.y=Math.PI/4,i.scale.z=.8,i.position.y=5.1,t.add(i),t.add(A(2,2.6,.1,v("#F4F0E4"),0,1.3,2.51)),t.position.set(-4,0,-12),n.add(t);for(let s=0;s<16;s++)n.add(A(.1,1,.1,v("#C9A06A"),-10+s*1.3,.5,-4));n.add(A(20,.08,.06,v("#C9A06A"),0,.9,-4)),n.add(A(20,.08,.06,v("#C9A06A"),0,.5,-4));for(let s=0;s<6;s++)pt(n,6+s*3,-16-s%2*3,1.6,void 0,s);z0(n)},sabana:(n,e)=>{n.fog=new fe("#F2C890",.01),Ze(n,-300,900,300,[[0,"#E89A5A"],[.6,"#F6C888"],[1,"#FFE8B8"]]);let t=Ne("#FFF0C0",40,.9);t.position.set(-30,20,-200),t.material.fog=!1,n.add(t),is(n,"#C8A858");for(let i=0;i<6;i++){let s=new ie;s.add(A(.3,3,.3,v("#5A3A22"),0,1.5,0));let o=new x(new Ve(2.6,2.2,.6,12),v("#6E8A40"));o.position.y=3.2,s.add(o),s.position.set(-20+i*9,0,-14-i%3*8),n.add(s)}n.add(new he("#FFE8C8","#8A6A3A",1)),n.add(Be("#FFD8A0",3,[-20,14,-10],30,90))},pradera:(n,e)=>{n.fog=new fe("#F2E2C0",.012),Ze(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#F6E8C8"]]),is(n,"#B8B070");for(let t=0;t<14;t++){let i=new x(new at(.55,16,10,0,Math.PI*2,0,Math.PI/2),v("#A88A5A"));i.scale.y=.4,i.position.set(-8+t%7*2.6,0,-1-Math.floor(t/7)*4-t%3),n.add(i)}z0(n)},mar:(n,e)=>{a4(n,e.deep?"#04182E":"#0A3A5A"),n.fog=new fe(e.deep?"#06223E":"#0E4A6A",e.deep?.04:.06);let t=is(n,"#C8B48A");if(t.position.y=-3,!e.deep){let s=pe(5);for(let o=0;o<30;o++){let r=new x(new Yt(.2+s()*.3,.8+s()*1.4,7),v(["#E8667F","#F2A766","#B47AFF","#36AEA2"][o%4]));r.position.set((s()-.5)*14,-2.6,-2-s()*12),n.add(r)}}for(let s=0;s<7;s++){let o=Li(1.6,16,"#BFEFFF",e.deep?.05:.12);o.position.set(-6+s*2,5,-6),o.rotation.set(0,0,.25),n.add(o)}let i=[];for(let s=0;s<60;s++){let o=Ne("#DFF8FF",.08,.7);n.add(o),i.push(o)}n.userData.bub=i,n.add(new he("#9FE0FF","#2A4A5A",e.deep?.5:1)),n.add(Be("#BFEFFF",e.deep?.6:1.4,[0,20,4],14,40))},lab:(n,e)=>{n.fog=new fe("#162238",.04),n.add(un(16,20,"#2A3348","#232B3E",6)),n.add(A(16,6,.3,v("#2E3A52"),0,3,-3.2));for(let o=0;o<4;o++){let r=ct(.6,3,"#9FC8FF",1.4);r.rotation.x=Math.PI/2,r.position.set(-3+o*2,4.2,-1),n.add(r)}let t=ct(2.6,1.4,"#7FD08A",.5);t.position.set(0,2.8,-3.03),n.add(t);let i=le(520,280,o=>{o.fillStyle="#0A1A12",o.fillRect(0,0,520,280),o.strokeStyle="#7FD08A",o.lineWidth=4,o.beginPath();for(let r=0;r<520;r++)o.lineTo(r,140+Math.sin(r*.08)*40*Math.sin(r*.013));o.stroke()}),s=new x(new ne(2.5,1.3),new Xe({map:i}));s.position.set(0,2.8,-3.02),n.add(s),n.add(new he("#6E86C8","#101420",.8)),n.add(Be("#BFD4FF",1.4,[3,6,5],8,30))},hall:(n,e)=>{n.fog=new fe("#1E2236",.02),is(n,"#2F4A7A"),n.add(A(30,10,.3,v("#E8E2D2"),0,5,-8));let t=le(512,512,o=>{o.clearRect(0,0,512,512),o.strokeStyle="#4A86C7",o.lineWidth=16,o.beginPath(),o.arc(256,256,200,0,7),o.stroke();for(let r=1;r<4;r++)o.beginPath(),o.arc(256,256,r*55,0,7),o.stroke();o.beginPath(),o.moveTo(56,256),o.lineTo(456,256),o.moveTo(256,56),o.lineTo(256,456),o.stroke()}),i=ye(t,4,4);i.position.set(0,6,-7.8),n.add(i);let s=new x(new jt(4,.35,10,48),v("#8E6242"));s.rotation.x=Math.PI/2,s.position.set(0,.8,-1),n.add(s);for(let o=0;o<8;o++){let r=new He("#FFE8C0",5,10,1.6);r.position.set(-6+o*1.8,6,0),n.add(r)}n.add(new he("#E8E8FF","#3A3A50",.9)),n.add(Be("#FFF0D8",1.6,[4,10,8],12,40))},super:(n,e)=>{n.fog=new fe("#E6E2D6",.03),n.add(un(9,40));for(let i of[-1,1]){n.add(A(.7,4.2,30,v("#8F96A3"),i*3.6,2.1,-10));for(let s=0;s<4;s++)n.add(A(1.2,.05,30,v("#DDE0E4"),i*3,.5+s*.9,-10))}let t=pe(3);for(let i=0;i<160;i++){let s=i%2?1:-1;t()<.55||n.add(A(.3,.3,.4,v(["#3F8A52","#6E9A50","#E8843E","#C64236","#F2C14E"][i%5]),s*3,.7+Math.floor(t()*4)*.9,-i*.18))}for(let i=0;i<6;i++){let s=ct(1,2.6,"#FFF6DE",1.6);s.rotation.x=Math.PI/2,s.position.set(0,4.6,2-i*5),n.add(s)}n.add(new he("#FFFFFF","#B9B3A6",1)),n.add(Be("#FFF6E0",.8,[1,8,6],10,30))},zoo:(n,e)=>{te.parque(n,{});for(let t=0;t<12;t++)n.add(A(.08,1.4,.08,v("#3A3A40",{metalness:.5}),-4+t*.7,.7,1.2));n.add(A(8,.08,.08,v("#3A3A40"),0,1.35,1.2))},noite:(n,e)=>{cr(n,{night:!0,wall:"#3A3050"})},ruina:(n,e)=>{n.fog=new fe("#8A8070",.03),Ze(n,-100,400,160,[[0,"#7A8A9A"],[1,"#C8C0B0"]]),is(n,"#8A8070");let t=pe(8);for(let i=0;i<40;i++){let s=A(.4+t()*1.6,.3+t()*1,.4+t()*1.4,v(["#9A9088","#8A8078","#B0A898"][i%3]),(t()-.5)*10,.3,-1-t()*8);s.rotation.set(t(),t()*3,t()*.4),n.add(s)}z0(n,.8)}};function a4(n,e){n.background=new j(e)}function l4(n,e={}){let t=N0({outfit:e.outfit||"hero",hair:e.hair,hairc:e.hairc,lash:!!e.lash,glasses:e.glasses,glow:e.glow??.14});return t.place(e.x||0,e.z||0,e.y||0,e.s||1),t.tint(e.tint||"#FFF0DC"),n.add(t.root),t}var c4=(n,e,t)=>{if(!n)return t;let i=t;for(let[s,o]of n)e>=s&&(i=o);return i};function k0(n,e,t){let i=rf(n,e,t.bg||"#F1C39A",t.fov||32),s=i.scene;(te[t.amb]||(()=>{}))(s,t.ambo||{});let o=(t.atores||[]).map(a=>{let l=a.tipo==="humano"?l4(s,a):(()=>{let c=Tf(a.tipo,a);return c.place(a.x||0,a.z||0,a.y||0,a.s||1),s.add(c.root),c})();return{a,k:l}}),r=t.extra?t.extra(s,i,o.map(a=>a.k)):null;return i.update=(a,l)=>{O0.value=a;let c=i.camera,d=s.userData.bub;d&&d.forEach((g,E)=>g.position.set(-4+E%12*.7,-2.5+(l*.5+E*.13)%7,-2-E%5*1.5));let h=Va(t.cam.map(([g,E])=>[g,E]),l),f=Va(t.cam.map(([g,,E])=>[g,E]),l);af(c,h,f,0);for(let{a:g,k:E}of o){if(g.move){let u=g.move(l);E.root.position.set(u[0],u[1],u[2])}E.face(c),E.eye(c4(g.eyes,l,g.tipo==="humano"?"look":"open"));let m=(g.talk||[]).some(([u,T])=>l>=u&&l<T);g.tipo==="humano"?g.pose?g.pose(E,l):E.pose({armL:[12,8],armR:[m?50+Math.sin(l*8)*15:12,m?30:8],bob:m?Math.abs(Math.sin(l*8))*.015:0}):(E.talk(l,m),g.pose&&g.pose(E,l))}return s.userData.tick&&s.userData.tick(l,a,c),r&&r.update&&r.update(l,a,c),{focus:t.f?Va(t.f,l):5,range:t.range??2.4,blur:t.blur??12,bloom:.3,bloomT:.92,vig:.45,exposure:1.02,...t.look||{},...t.lookFn?t.lookFn(l):{}}},i}function vf(n,e,t,i="#E8667F"){n.add(A(2.2,.45,3,v("#6B4A33"),e,.25,t)),n.add(A(2.1,.3,2.8,v("#F3EEE4"),e,.6,t)),n.add(A(2.18,.2,1.9,v(i,{roughness:.9}),e,.8,t+.5)),n.add(A(2.2,1.3,.16,v("#5A3C28"),e,.9,t-1.55)),n.add(A(.8,.2,.45,v("#FFFFFF"),e-.5,.82,t-1.1)),n.add(A(.8,.2,.45,v("#F6E6C8"),e+.5,.82,t-1.1))}function Mf(n,e=Math.PI/2){n.root.rotation.z=e}function Sf(n,e={}){let{w:t=640,h:i=400,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64,font:a="800",tail:l="left"}=e;return le(t,i,c=>{c.clearRect(0,0,t,i),c.fillStyle=s,c.strokeStyle="#2A2A34",c.lineWidth=8,c.beginPath(),c.ellipse(t/2,i*.42,t*.46,i*.37,0,0,7),c.fill(),c.stroke();let d=l==="left"?t*.3:t*.7;for(let[f,p,g]of[[d,i*.86,20],[d+(l==="left"?-40:40),i*.96,11]])c.beginPath(),c.arc(f,p,g,0,7),c.fill(),c.stroke();c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.font=`${a} ${r}px Inter`;let h=Array.isArray(n)?n:[n];h.forEach((f,p)=>c.fillText(f,t/2,i*.42+(p-(h.length-1)/2)*r*1.15))})}function _f(n,e={}){let{w:t=640,h:i=300,size:s=66}=e;return le(t,i,o=>{o.clearRect(0,0,t,i),o.fillStyle="#FFFFFF",o.strokeStyle="#2A2A34",o.lineWidth=8,o.beginPath(),o.roundRect(10,10,t-20,i*.72,40),o.fill(),o.stroke(),o.beginPath(),o.moveTo(t*.3,i*.72+6),o.lineTo(t*.26,i*.98),o.lineTo(t*.42,i*.72+6),o.fill(),o.stroke(),o.fillStyle="#2A2A34",o.font=`800 ${s}px Inter`,o.textAlign="center",o.textBaseline="middle";let r=Array.isArray(n)?n:[n];r.forEach((a,l)=>o.fillText(a,t/2,i*.38+(l-(r.length-1)/2)*s*1.15))})}function xs(n,e="#F2C14E",t=140,i=256,s=200){return le(i,s,o=>{o.clearRect(0,0,i,s),o.font=`900 ${t}px Fraunces`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=12,o.strokeStyle="#2A2A34",o.strokeText(n,i/2,s/2),o.fillStyle=e,o.fillText(n,i/2,s/2)})}function d4(n,e={}){let{w:t=512,h:i=256,bg:s="#10141E",fg:o="#FFFFFF",size:r=80,font:a="Inter",weight:l=800}=e;return le(t,i,c=>{c.fillStyle=s,c.fillRect(0,0,t,i),c.fillStyle=o,c.font=`${l} ${r}px ${a}`,c.textAlign="center",c.textBaseline="middle";let d=Array.isArray(n)?n:[n];d.forEach((h,f)=>c.fillText(h,t/2,i/2+(f-(d.length-1)/2)*r*1.15))})}function bf(n,e,t,i,s={}){let o=d4(e,s),r=new x(new ne(t,i),new Xe({map:o,toneMapped:!1}));return n.add(r),r}var hr=[0,2.3,11.38,12.88,17.74,28.08,37.38,38.68,41.28,47.4,54.94,61.22,62.68,75.6,78.42,80.1,85.34,88.2,99.06,102.06,111.94,116.66,129.62,137.12,138.74,142.7,146.28,158.5,161.7,172.94,177.62,189.24,190.8,213.84,222.38,225.22,230.22,244.64,246.1,252.94,257.14,265.32,272.1,280.9,284.36,291.8,300.38,304.14,311.5,316.22,319.66,341.3,343.42,347.42,364.19,366.2,380.08,385.14,387.14,395.88,399,400.46,401.22,405.74,412.26,415.3,420.5,430.6,434.48,439.32,442.04,443.88,444.8,458.84,490.08,494.52,500.94],h4=[["te",0],["despiertas",.12],["y",.86],["algo",1.22],["va",1.5],["mal",1.68],["la",2.42],["cama",2.68],["es",2.94],["mas",3.1],["grande",3.26],["las",4.2],["manos",4.34],["son",4.58],["enormes",4.92],["con",5.8],["nudillos",6],["duros",6.4],["y",6.94],["una",7.1],["alianza",7.26],["en",7.7],["el",7.82],["dedo",7.92],["y",8.78],["en",8.92],["el",9.02],["espejo",9.12],["del",9.48],["bano",9.62],["no",9.94],["estas",10.42],["tu",10.64],["esta",11.5],["tu",11.74],["padre",11.94],["y",13],["al",13.08],["otro",13.18],["lado",13.34],["del",13.56],["pasillo",13.76],["en",14.6],["tu",14.66],["habitacion",14.78],["alguien",15.74],["grita",16.12],["con",16.56],["tu",16.76],["voz",16.9],["hoy",17.86],["vas",18.02],["a",18.26],["vivir",18.38],["un",18.52],["dia",18.8],["dentro",19],["del",19.3],["cuerpo",19.58],["de",19.88],["la",20.1],["persona",20.2],["que",20.6],["mas",20.84],["miedo",21.16],["te",21.54],["da",21.76],["y",22.56],["el",22.68],["va",22.88],["a",23.22],["vivir",23.34],["un",23.46],["dia",23.76],["dentro",23.96],["del",24.28],["tuyo",24.52],["y",25.28],["ninguno",25.52],["de",25.92],["los",26.06],["dos",26.22],["va",26.44],["a",26.7],["ser",26.82],["el",26.92],["mismo",27.1],["cuando",27.44],["termine",27.66],["antes",28.2],["de",29.12],["empezar",29.38],["suscribete",30.08],["y",30.6],["activa",30.78],["la",31.12],["campanita",31.22],["y",32.26],["quedate",32.34],["hasta",32.64],["el",32.9],["final",33.02],["porque",33.7],["el",33.92],["final",34.06],["de",34.3],["esta",34.48],["historia",34.66],["es",35.06],["lo",35.36],["mas",35.54],["importante",35.82],["del",36.38],["video",36.66],["vamos",37.5],["alla",37.78],["capitulo",38.8],["uno",39.48],["el",40.16],["espejo",40.26],["corres",41.4],["a",41.74],["tu",41.88],["habitacion",41.96],["bueno",42.96],["corres",43.56],["con",43.88],["las",44.06],["piernas",44.22],["de",44.56],["tu",44.72],["padre",44.82],["que",45.36],["pesan",45.42],["como",45.82],["sacos",46.04],["de",46.54],["arena",46.66],["y",47.52],["ahi",47.64],["esta",47.78],["tu",48.68],["cuerpo",48.8],["sentado",49.7],["en",50.26],["tu",50.4],["cama",50.54],["mirandote",51.32],["con",51.82],["tus",52.04],["propios",52.28],["ojos",52.76],["pero",53.74],["con",53.96],["su",54.18],["cara",54.34],["de",54.56],["enfado",54.72],["que",55.06],["has",55.84],["hecho",56.08],["te",56.74],["grita",57.02],["con",57.92],["tu",58.02],["voz",58.2],["que",58.94],["suena",59],["rarisima",59.3],["cuando",60.06],["grita",60.26],["yo",61.34],["no",61.46],["he",61.6],["hecho",61.72],["nada",61.9],["y",62.8],["entonces",63.04],["pasa",63.38],["algo",63.9],["curioso",64.24],["el",65.4],["levanta",65.52],["la",65.98],["mano",66.06],["para",66.28],["senalarte",66.5],["como",67.42],["hace",67.58],["siempre",67.82],["y",68.76],["tu",68.88],["cuerpo",69],["el",69.66],["que",69.86],["el",70],["lleva",70.18],["puesto",70.4],["ahora",70.72],["da",71.54],["un",71.66],["salto",71.82],["hacia",72.24],["atras",72.4],["solo",73.28],["sin",74.06],["que",74.3],["el",74.48],["lo",74.64],["decida",74.78],["se",75.72],["queda",75.96],["quieto",76.18],["mirandose",77.04],["la",77.56],["mano",77.72],["por",78.54],["que",78.72],["ha",78.96],["hecho",79.08],["eso",79.32],["tu",80.22],["lo",80.44],["sabes",80.58],["perfectamente",80.88],["pero",82.5],["no",82.76],["se",82.92],["lo",83.08],["dices",83.18],["todavia",84.1],["no",84.5],["capitulo",85.46],["dos",86.16],["el",86.86],["desayuno",86.98],["tu",88.32],["madre",88.34],["esta",88.6],["en",88.88],["la",89],["cocina",89.12],["cuando",90],["entras",90.22],["con",90.6],["el",90.8],["cuerpo",90.92],["de",91.18],["tu",91.38],["padre",91.5],["ella",92.14],["deja",92.32],["de",92.64],["hablar",92.82],["baja",93.68],["la",93.88],["mirada",94.02],["y",94.36],["pone",95.02],["el",95.24],["cafe",95.42],["en",95.64],["la",95.8],["mesa",95.9],["con",96.18],["mucho",96.48],["cuidado",96.9],["sin",97.78],["hacer",97.98],["ruido",98.24],["nunca",99.18],["te",99.54],["habias",99.68],["fijado",99.88],["en",100.32],["eso",100.44],["desde",100.66],["este",100.88],["lado",101.2],["el",102.18],["entra",102.36],["detras",102.66],["de",103],["ti",103.16],["con",103.64],["tu",103.8],["mochila",103.94],["y",104.36],["tu",104.74],["cara",104.84],["y",105.72],["tu",105.8],["madre",105.9],["en",106.44],["cuanto",106.58],["lo",106.72],["ve",107],["le",107.58],["sonrie",107.68],["le",108],["acaricia",108.78],["el",109.2],["pelo",109.34],["has",110.18],["dormido",110.34],["bien",110.74],["carino",111.1],["a",112.06],["tu",112.2],["padre",112.32],["se",112.56],["le",112.76],["cambia",112.88],["la",113.22],["cara",113.32],["nadie",114.2],["le",114.56],["habia",114.68],["hablado",114.9],["asi",115.32],["en",115.54],["anos",115.76],["y",116.78],["tu",116.86],["con",117.48],["su",117.56],["cuerpo",117.74],["notas",118.58],["algo",118.9],["raro",119.12],["en",119.5],["el",119.64],["pecho",119.76],["un",120.7],["nudo",120.88],["una",121.76],["especie",121.92],["de",122.22],["prisa",122.46],["por",122.86],["dentro",123.08],["como",123.9],["si",124.18],["todo",124.36],["te",124.58],["molestara",124.76],["un",125.24],["poco",125.4],["el",126.28],["ruido",126.42],["de",126.68],["la",126.8],["cuchara",126.9],["la",127.78],["radio",127.9],["todo",128.78],["ahi",129.74],["entiendes",129.98],["la",130.6],["primera",130.72],["cosa",131.06],["el",132.04],["cuerpo",132.16],["de",132.46],["tu",132.66],["padre",132.78],["esta",133.02],["siempre",133.38],["en",133.96],["tension",134.16],["siempre",135.1],["a",135.58],["punto",135.78],["de",136],["saltar",136.26],["pero",137.24],["eso",137.48],["no",137.76],["fue",138.16],["lo",138.38],["peor",138.5],["capitulo",138.86],["tres",139.87],["un",140.88],["dia",141.1],["en",141.38],["tu",141.54],["mochila",141.66],["el",142.82],["tiene",143],["que",143.24],["ir",143.4],["a",143.58],["tu",143.66],["instituto",143.76],["tu",144.68],["a",144.86],["su",145.24],["trabajo",145.38],["en",146.4],["el",146.54],["trabajo",146.66],["descubres",146.98],["muchas",147.56],["cosas",147.96],["que",148.92],["tiene",149.06],["un",149.3],["jefe",149.44],["que",149.66],["le",149.8],["grita",149.92],["que",150.7],["debe",150.74],["dinero",150.94],["que",151.82],["tiene",151.88],["tres",152.12],["llamadas",152.4],["perdidas",152.84],["del",153.32],["banco",153.58],["y",153.9],["que",154.46],["cuando",154.56],["alguien",154.74],["le",155.16],["levanta",155.3],["la",155.72],["voz",155.82],["sus",156.48],["manos",156.6],["se",156.9],["cierran",157.2],["solas",157.58],["y",158.62],["piensas",158.78],["vale",159.78],["su",160.5],["vida",160.66],["es",160.88],["dificil",161],["pero",161.82],["hay",162.04],["millones",162.18],["de",162.64],["personas",162.94],["con",163.36],["vidas",163.66],["dificiles",163.98],["que",164.6],["no",164.74],["gritan",164.98],["a",165.36],["sus",165.5],["hijos",165.66],["la",166.64],["presion",166.84],["explica",167.16],["como",167.7],["se",168.06],["siente",168.24],["no",169.12],["explica",169.34],["lo",169.8],["que",169.94],["hace",170.06],["y",170.84],["desde",170.92],["luego",171.08],["no",171.44],["lo",172.02],["justifica",172.16],["mientras",173.06],["tanto",173.4],["en",174.12],["tu",174.26],["instituto",174.38],["tu",175.28],["padre",175.38],["esta",175.62],["descubriendo",175.96],["tu",176.64],["vida",176.78],["un",177.74],["profesor",177.9],["da",178.4],["un",178.56],["golpe",178.72],["con",178.96],["la",179.18],["carpeta",179.32],["en",179.78],["la",179.88],["mesa",179.98],["para",180.28],["que",180.54],["la",180.7],["clase",180.82],["se",181.14],["calle",181.34],["y",182.16],["tu",182.28],["cuerpo",182.4],["el",183.08],["que",183.3],["el",183.44],["lleva",183.64],["se",184.32],["encoge",184.44],["entero",184.94],["el",185.94],["corazon",186.06],["se",186.44],["le",186.68],["dispara",186.76],["las",187.72],["manos",187.88],["le",188.22],["sudan",188.46],["por",189.36],["un",189.62],["golpe",189.78],["de",190.12],["carpeta",190.3],["esto",190.92],["tiene",191.86],["explicacion",192.2],["los",193.4],["cientificos",193.56],["han",194.24],["estudiado",194.42],["a",194.92],["ninos",195.1],["que",195.28],["viven",195.58],["con",195.88],["violencia",196.02],["en",196.58],["casa",196.72],["y",197.52],["han",197.64],["visto",197.78],["que",198.02],["su",198.24],["cerebro",198.38],["aprende",198.8],["a",199.32],["detectar",199.36],["el",199.88],["enfado",199.98],["antes",200.38],["que",200.78],["nadie",201.02],["en",201.82],["un",202],["experimento",202.12],["de",202.82],["la",202.92],["universidad",203.02],["de",203.58],["wisconsin",203.72],["ninos",204.76],["que",204.94],["habian",205.16],["sufrido",205.42],["maltrato",205.86],["reconocian",206.44],["una",207.12],["cara",207.36],["enfadada",207.58],["con",208.1],["mucha",208.4],["menos",208.74],["informacion",208.98],["que",209.54],["otros",209.92],["ninos",210.2],["es",211.16],["como",211.36],["una",211.59],["alarma",211.82],["que",212.3],["nunca",212.48],["se",212.78],["apaga",213.1],["tu",213.96],["padre",214.1],["se",214.38],["pasa",214.64],["el",214.84],["dia",215.08],["entero",215.3],["con",215.72],["esa",215.98],["alarma",216.22],["sonando",216.68],["y",217.7],["por",217.8],["primera",217.96],["vez",218.28],["entiende",218.66],["que",219.46],["esa",219.7],["alarma",219.94],["la",220.54],["instalo",220.82],["el",221.38],["capitulo",222.5],["cuatro",222.95],["la",223.4],["cena",224.28],["por",225.34],["la",225.92],["tarde",226.08],["volveis",226.3],["a",226.88],["casa",226.98],["y",227.92],["ocurre",228],["lo",228.44],["que",228.6],["siempre",228.74],["ocurre",229.2],["se",230.34],["cae",230.5],["un",230.78],["vaso",230.92],["se",231.82],["rompe",231.94],["y",233.16],["tu",233.24],["con",233.86],["el",233.94],["cuerpo",234.08],["de",234.38],["tu",234.58],["padre",234.68],["sientes",235.58],["la",235.9],["ola",236.24],["esa",237.2],["ola",237.52],["caliente",237.66],["que",238.22],["sube",238.46],["desde",238.82],["el",238.98],["estomago",239.24],["hasta",239.74],["la",240],["cara",240.14],["la",240.92],["que",241.14],["el",241.28],["siente",241.46],["siempre",241.82],["las",242.96],["ganas",243.1],["de",243.44],["gritar",243.56],["abres",244.76],["la",245.08],["boca",245.26],["y",246.22],["ves",246.26],["a",246.38],["tu",246.54],["padre",246.66],["en",247.34],["tu",247.44],["cuerpo",247.58],["pegado",248.4],["a",248.78],["la",248.88],["pared",248.94],["con",249.84],["los",249.98],["hombros",250.14],["encogidos",250.48],["esperando",251.7],["y",253.06],["te",253.2],["ves",253.34],["a",253.48],["ti",253.66],["mismo",253.7],["asi",254.64],["te",254.84],["ves",255.04],["tu",255.22],["cada",255.82],["vez",256.04],["cierras",257.26],["la",257.58],["boca",257.76],["respiras",258.6],["cuentas",259.7],["hasta",260.12],["diez",260.66],["y",261.2],["dices",261.3],["no",262.26],["pasa",262.48],["nada",262.72],["es",263.52],["solo",263.72],["un",263.92],["vaso",264.08],["el",265.44],["silencio",265.64],["que",266.12],["viene",266.28],["despues",266.5],["es",266.92],["el",267.42],["mas",267.6],["raro",267.88],["de",268.34],["tu",268.5],["vida",268.62],["tu",269.6],["madre",269.78],["te",269.98],["mira",270.22],["como",270.46],["si",270.76],["no",270.94],["te",271.1],["conociera",271.22],["y",272.22],["entonces",272.46],["entiendes",272.86],["la",273.66],["segunda",273.78],["cosa",274.18],["la",275.3],["ola",275.54],["es",275.8],["real",276.26],["pero",277.26],["lo",277.46],["que",277.62],["haces",277.76],["con",278.02],["la",278.26],["ola",278.44],["lo",278.74],["eliges",279.24],["tu",279.6],["capitulo",281.02],["cinco",281.47],["la",281.92],["caja",282.74],["del",283.06],["armario",283.26],["esa",284.48],["noche",285.08],["buscando",285.68],["una",285.94],["manta",286.3],["encuentras",287.06],["una",287.5],["caja",287.7],["en",288.06],["el",288.2],["armario",288.3],["de",288.68],["tus",288.84],["padres",289.02],["dentro",290.02],["hay",290.44],["fotos",290.64],["viejas",290.86],["un",291.92],["nino",292.12],["pequeno",292.34],["con",293.22],["la",293.36],["misma",293.5],["cara",293.8],["que",294.14],["tu",294.28],["padre",294.44],["y",295.22],["al",295.44],["lado",295.56],["un",295.8],["hombre",296.3],["enorme",296.62],["con",297.12],["el",297.56],["ceno",297.72],["fruncido",298.04],["tu",299.16],["abuelo",299.32],["en",300.5],["una",300.7],["de",300.84],["las",300.96],["fotos",301.1],["el",301.8],["nino",301.92],["tiene",302.14],["un",302.46],["moraton",302.62],["en",303.08],["el",303.2],["brazo",303.32],["tu",304.26],["padre",304.4],["entra",304.64],["en",304.98],["la",305.14],["habitacion",305.24],["y",305.72],["la",306.04],["ve",306.16],["en",306.3],["tus",306.4],["manos",306.54],["bueno",307.48],["en",308.06],["sus",308.22],["manos",308.46],["bueno",309.48],["ya",310.16],["me",310.42],["entiendes",310.52],["se",311.62],["sienta",311.94],["en",312.3],["la",312.4],["cama",312.52],["y",313.2],["con",313.28],["tu",313.48],["voz",313.62],["muy",314.18],["bajito",314.46],["dice",315.32],["yo",316.34],["me",316.56],["prometi",316.7],["que",317.22],["nunca",317.44],["seria",317.76],["como",318.24],["el",318.54],["esto",319.78],["tambien",320.18],["tiene",320.64],["nombre",320.9],["los",321.78],["expertos",321.92],["lo",322.48],["llaman",322.64],["el",322.92],["ciclo",323.32],["de",323.76],["la",323.88],["violencia",323.98],["muchas",324.52],["personas",325.28],["que",325.86],["crecieron",326.1],["con",326.54],["golpes",326.72],["y",327.2],["gritos",327.36],["repiten",327.68],["lo",328.32],["mismo",328.54],["con",328.82],["sus",329.06],["hijos",329.24],["porque",329.78],["es",330.12],["lo",330.3],["unico",330.48],["que",330.78],["aprendieron",330.98],["no",332.08],["pasa",332.36],["siempre",332.54],["muchisimas",333.46],["personas",334.04],["rompen",334.56],["ese",335.18],["ciclo",335.4],["pero",336.3],["romperlo",336.5],["casi",337.14],["nunca",337.48],["se",337.9],["hace",338.24],["solo",338.46],["hace",339.36],["falta",339.56],["ayuda",339.86],["capitulo",341.42],["seis",341.82],["las",342.22],["cifras",343.06],["y",343.54],["antes",344.76],["de",344.96],["seguir",345.14],["quiero",345.82],["que",345.94],["sepas",346.1],["una",346.42],["cosa",346.62],["si",347.54],["tu",347.68],["vives",347.86],["algo",348.1],["parecido",348.38],["no",349.34],["eres",349.48],["el",349.74],["unico",349.98],["segun",350.24],["unicef",351.17],["en",352.1],["el",352.16],["mundo",352.28],["hay",352.54],["casi",352.72],["400",352.94],["millones",353.34],["de",354.14],["ninos",354.52],["menores",354.8],["de",355.34],["cinco",355.61],["anos",355.88],["que",356.24],["sufren",356.56],["de",356.9],["forma",357.06],["habitual",357.28],["gritos",357.78],["amenazas",358.74],["o",359.26],["castigos",359.54],["fisicos",360.02],["en",360.54],["casa",360.74],["seis",361.35],["de",361.96],["cada",362.18],["diez",362.43],["ninos",362.68],["de",363.2],["esa",363.46],["edad",363.74],["seis",364.31],["de",364.88],["cada",365.16],["diez",365.74],["y",366.32],["en",366.54],["la",366.62],["mayoria",366.72],["de",367.04],["esas",367.26],["casas",367.44],["el",368.32],["nino",368.38],["piensa",368.6],["lo",369.04],["mismo",369.22],["que",369.46],["pensabas",369.68],["tu",370.22],["que",370.9],["es",371.08],["culpa",371.32],["suya",371.54],["que",372.54],["si",372.64],["fuera",372.76],["mejor",373],["si",373.76],["sacara",373.88],["mejores",374.22],["notas",374.52],["si",375.36],["no",375.48],["hiciera",375.6],["ruido",375.86],["si",376.62],["no",376.72],["rompiera",376.84],["el",377.24],["vaso",377.38],["su",377.74],["padre",378.32],["no",378.64],["gritaria",378.96],["no",380.2],["es",380.48],["asi",380.7],["nunca",381.44],["es",381.96],["culpa",382.2],["del",382.38],["nino",382.7],["nunca",383.52],["capitulo",385.26],["siete",385.68],["volver",386.1],["a",387.26],["medianoche",388.3],["los",389.34],["dos",389.48],["estais",389.72],["en",390.16],["la",390.26],["cocina",390.38],["sin",391.08],["dormir",391.34],["tu",392.38],["padre",392.48],["con",393.06],["tu",393.16],["cuerpo",393.32],["abraza",394.12],["sus",394.5],["rodillas",394.72],["siempre",396],["te",396.42],["sientes",396.6],["asi",396.88],["te",397.8],["pregunta",397.88],["casi",399.12],["siempre",399.36],["desde",400.58],["cuando",400.86],["y",401.34],["tu",402.36],["le",402.52],["dices",402.68],["la",402.94],["verdad",403.14],["desde",403.84],["que",404.16],["te",404.42],["acuerdas",404.54],["el",405.86],["no",406.06],["dice",406.22],["nada",406.42],["solo",407.16],["llora",407.44],["con",408.26],["tus",408.38],["ojos",408.56],["y",409.56],["tu",409.62],["con",410.2],["los",410.26],["suyos",410.4],["tambien",411.22],["os",412.38],["quedais",412.54],["dormidos",412.82],["ahi",413.26],["en",414.02],["la",414.12],["mesa",414.24],["de",414.48],["la",414.62],["cocina",414.74],["y",415.42],["por",415.48],["la",415.66],["manana",415.76],["cuando",416.58],["abres",416.64],["los",417.04],["ojos",417.22],["tus",418.04],["manos",418.14],["vuelven",418.44],["a",418.98],["ser",419.12],["tus",419.32],["manos",419.52],["corres",420.62],["al",420.94],["pasillo",421.1],["tu",422.08],["padre",422.18],["esta",422.42],["ahi",422.76],["con",423.44],["su",423.54],["cuerpo",423.7],["de",424.02],["siempre",424.24],["te",425.24],["mira",425.38],["y",425.6],["tu",426.36],["das",426.56],["un",426.96],["paso",427.16],["atras",427.42],["sin",428.36],["querer",428.58],["la",429.5],["alarma",429.7],["el",430.72],["lo",430.88],["ve",431.06],["se",431.66],["agacha",431.86],["despacio",432.16],["hasta",432.84],["quedar",433.1],["a",433.42],["tu",433.54],["altura",433.64],["lo",434.6],["siento",434.82],["lo",435.74],["que",435.88],["he",436.04],["hecho",436.2],["no",436.46],["esta",436.78],["bien",437.02],["y",437.66],["no",437.86],["es",438.02],["culpa",438.28],["tuya",438.46],["y",439.44],["luego",439.52],["dice",439.76],["algo",440.08],["que",440.42],["no",440.64],["esperabas",440.86],["voy",442.16],["a",442.48],["pedir",442.62],["ayuda",442.8],["fin",444],["esta",444.92],["historia",445.16],["es",445.56],["inventada",445.82],["nadie",446.92],["cambia",447.2],["de",447.58],["cuerpo",447.72],["de",447.98],["verdad",448.22],["y",448.86],["en",449.06],["la",449.16],["vida",449.26],["real",449.42],["la",450.16],["mayoria",450.22],["de",450.52],["los",450.76],["padres",450.88],["violentos",451.12],["no",451.86],["cambian",452.08],["en",452.5],["una",452.66],["noche",452.84],["a",453.45],["veces",453.76],["no",454.06],["cambian",454.58],["nunca",454.98],["por",455.92],["eso",456.12],["no",456.34],["tienes",456.56],["que",456.88],["esperar",457.08],["a",457.42],["que",457.6],["pase",457.7],["un",457.94],["milagro",458.12],["si",458.96],["en",459.14],["tu",459.26],["casa",459.36],["hay",459.56],["gritos",459.78],["que",460.08],["te",460.28],["dan",460.4],["miedo",460.54],["golpes",461.28],["o",461.88],["te",462.24],["sientes",462.38],["en",462.68],["peligro",462.92],["cuentaselo",463.78],["a",464.28],["un",464.4],["adulto",464.52],["de",464.88],["confianza",464.98],["un",466.02],["profesor",466.16],["un",467.08],["familiar",467.16],["el",468.1],["orientador",468.2],["del",468.66],["instituto",468.86],["y",469.84],["si",469.98],["estas",470.1],["en",470.34],["espana",470.5],["puedes",471.3],["llamar",471.42],["gratis",471.8],["y",472.32],["sin",472.46],["que",472.6],["nadie",472.8],["lo",473.02],["sepa",473.24],["a",473.56],["la",473.8],["fundacion",473.86],["anar",474.4],["nueve",474.92],["cero",475.43],["cero",475.95],["veinte",476.47],["veinte",476.99],["diez",477.5],["atienden",478.02],["a",478.94],["ninos",479.02],["y",479.26],["adolescentes",479.46],["las",480.18],["veinticuatro",480.56],["horas",480.94],["en",481.94],["otros",482.1],["paises",482.28],["busca",483.2],["el",483.38],["telefono",483.56],["de",483.94],["ayuda",484.1],["a",484.32],["la",484.5],["infancia",484.58],["de",484.98],["tu",485.16],["pais",485.28],["si",486.08],["hay",486.3],["peligro",486.46],["ahora",486.88],["mismo",487.06],["llama",487.9],["al",488.1],["uno",488.62],["uno",489.15],["dos",489.68],["pedir",490.2],["ayuda",490.42],["no",490.78],["es",491.08],["traicionar",491.32],["a",491.9],["tu",491.96],["familia",492.08],["es",493.06],["protegerla",493.2],["si",494.64],["este",494.82],["video",495.08],["te",495.34],["ha",495.58],["hecho",495.66],["pensar",495.82],["compartelo",496.62],["puede",497.62],["que",497.84],["alguien",498.02],["que",498.22],["conoces",498.44],["lo",498.92],["necesite",499.12],["mas",499.6],["de",499.94],["lo",500.08],["que",500.16],["crees",500.3],["y",501.06],["si",501.22],["quieres",501.3],["mas",501.6],["historias",501.84],["de",502.4],["y",503.12],["si",503.24],["suscribete",503.92],["nos",505.14],["vemos",505.34],["en",505.6],["el",505.82],["proximo",505.92]];var G0=(n,e=0)=>{for(let[t,i]of h4)if(i>=e&&t===n)return i;return e};var Ja=(n,e,t=200,i=200)=>{let s=new x(new ne(t,i),v(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},vt=(n,e={})=>{let{w:t=512,h:i=200,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64}=e;return le(t,i,a=>{a.clearRect(0,0,t,i),a.fillStyle=s,a.beginPath(),a.roundRect(6,6,t-12,i-12,26),a.fill(),a.fillStyle=o,a.font=`900 ${r}px Fraunces`,a.textAlign="center",a.textBaseline="middle",n.forEach((l,c)=>a.fillText(l,t/2,i/2+(c-(n.length-1)/2)*r*1.1))})};function V0(n="#E9B44C"){let e=new ie;e.add(A(2.4,2.4,9,v(n,{roughness:.5}),0,1.5,0));for(let i=0;i<6;i++)for(let s of[-1,1])e.add(A(.02,.8,1.1,v("#1A2233",{roughness:.1,metalness:.5}),s*1.21,2,-3.6+i*1.4));e.add(A(2.2,1,.02,v("#1A2233",{roughness:.1}),0,2,4.51));let t=A(.02,1.8,1,v("#2A2A34"),1.22,1.2,2.8);e.add(t);for(let i of[-3,3])for(let s of[-1,1]){let o=new x(new Ve(.45,.45,.3,20),v("#1A1A20"));o.rotation.z=Math.PI/2,o.position.set(s*1.1,.45,i),e.add(o)}return e}function f4(n,e=.5){let t=new ie,i=le(1024,256,o=>{o.clearRect(0,0,1024,256);let r=pe(77);for(let a=0;a<70;a++){let l=o.createRadialGradient(r()*1024,128+(r()-.5)*90,0,0,0,0)}for(let a=0;a<40;a++){let l=r()*1024,c=128+(r()-.5)*70,d=40+r()*80,h=o.createRadialGradient(l,c,0,l,c,d);h.addColorStop(0,["rgba(200,180,255,.22)","rgba(255,220,200,.2)","rgba(170,200,255,.2)"][a%3]),h.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=h,o.fillRect(0,0,1024,256)}o.fillStyle="rgba(20,10,30,.35)";for(let a=0;a<18;a++)o.beginPath(),o.ellipse(r()*1024,128+(r()-.5)*30,40+r()*60,6+r()*8,(r()-.5)*.3,0,7),o.fill();for(let a=0;a<2600;a++){let l=128+(r()+r()+r()-1.5)*70;o.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;let c=r()<.03?2.4:1.2;o.fillRect(r()*1024,l,c,c)}}),s=new x(new ne(400,100),new Xe({map:i,transparent:!0,depthWrite:!1,fog:!1,blending:bn}));return s.position.set(0,60,-150),s.rotation.z=e,t.add(s),n.add(t),t}function u4(n,e=0,t=-1){for(let i=0;i<4;i++){let s=A(5,.22,.6,v("#5A3E2A",{roughness:1}),e,.1,t-i*1.1);s.receiveShadow=!0,n.add(s);for(let o=0;o<7;o++){let r=new x(new Yt(.16,.35,6),v(["#4F7A44","#6E9A50"][o%2]));r.position.set(e-2.1+o*.7,.38,t-i*1.1),n.add(r)}}}function W0(n,e=40,t=3,i=[-12,12,-40,4]){let s=pe(t),o=le(256,512,r=>{r.clearRect(0,0,256,512),r.strokeStyle="#3E6A34",r.lineWidth=6,r.beginPath(),r.moveTo(128,512);for(let a=512;a>0;a-=20)r.lineTo(128+Math.sin(a*.05)*40,a);r.stroke();for(let a=0;a<60;a++){r.fillStyle=["#4F8A44","#6EA850","#3E6A34"][a%3],r.beginPath();let l=s()*512;r.ellipse(128+Math.sin(l*.05)*40+(s()-.5)*60,l,16,10,s()*3,0,7),r.fill()}});for(let r=0;r<e;r++){let a=1.5+s()*4,l=ye(o,a*.5,a),c=s()<.5?-1:1;l.position.set(c*(8.8+s()*.4),a/2,i[2]+s()*(i[3]-i[2])),l.rotation.y=c*-Math.PI/2,n.add(l)}}function wf(n,e=200,t=5,i=10,s=30,o=2){let r=pe(t),a=le(64,64,l=>{l.clearRect(0,0,64,64),l.fillStyle="#6E9A50";for(let c=0;c<7;c++)l.beginPath(),l.moveTo(10+c*7,64),l.lineTo(14+c*7+(c-3)*3,10+c%3*8),l.lineTo(18+c*7,64),l.fill()});for(let l=0;l<e;l++){let c=ye(a,.5,.5);c.position.set((r()-.5)*i,.25,o-r()*s),c.rotation.y=r()*3,n.add(c)}}te.pasteleria=n=>{n.fog=new fe("#F3D2C0",.02),n.add(un(16,14,"#F2E6DA","#E2CFC0",8)),n.add(A(16,5,.3,v("#E89AA8"),0,2.5,-3.2));for(let i=0;i<6;i++)n.add(A(.12,5,.05,v("#F6C2CC"),-6+i*2.4,2.5,-3.02));n.add(A(5.4,1,.9,v("#8A5A3C"),0,.5,-1.2)),n.add(A(5.5,.08,1,v("#F4EEE6"),0,1.04,-1.2)),n.add(A(3.6,.1,.5,v("#F4EEE6"),0,2.1,-3)),n.add(A(3.6,.1,.5,v("#F4EEE6"),0,2.9,-3));let e=ye(vt(["PASTELER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);e.position.set(0,3.9,-3),n.add(e),n.add(new he("#FFF0F0","#A07060",1));let t=Be("#FFE6C8",1.8,[3,8,6],8,30);n.add(t);for(let i=0;i<3;i++){let s=new He("#FFD8A8",5,7,1.6);s.position.set(-2+i*2,3.4,-.5),n.add(s)}};te.espacio=n=>{n.background=new j("#05060E"),sn(n,2600,200,3),n.add(new he("#8FA8FF","#101020",.5));let e=new hi("#FFF4E0",3.2);e.position.set(-10,6,8),n.add(e)};te.aula=n=>{n.fog=new fe("#E8DCC8",.02),n.add(un(16,16,"#C9B89A","#BBA98A",10)),n.add(A(16,5,.3,v("#E8DCC0"),0,2.5,-3.6)),n.add(A(4.4,1.8,.06,v("#2F5A48"),0,2.3,-3.42)),n.add(A(4.6,.1,.2,v("#8E6242"),0,1.36,-3.35));let e=ye(le(512,200,t=>{t.clearRect(0,0,512,200),t.fillStyle="#F4F0E4",t.font="700 60px Caveat",t.fillText("EXAMEN  \u2014  2 + 2 = ?",30,90),t.fillText("x\xB2 \u2212 9 = 0",60,170)}),3.4,1.3);e.position.set(0,2.35,-3.38),n.add(e),n.add(new he("#FFFFFF","#9A8A70",1)),n.add(Be("#FFE8C8",2.2,[-6,8,6],10,40))};te.ruaV=(n,e)=>{dr(n,{seed:e.seed||0,night:e.night,dusk:e.dusk}),e.selva&&(W0(n,60,4),wf(n,260,6,9,40))};te.apagon=(n,e)=>{n.fog=new fe("#0A0C18",.03),Ze(n,-170,500,240,[[0,"#04050C"],[.6,"#0C1028"],[1,"#1A1A34"]]),sn(n,1800,200,4),Xa(n,!0);let t=6,i=0;for(;t>-60;){let s=7+i*37%5;n.add(ns(300+i,{x:13,z:t-s/2,w:8,d:s,floors:5,side:-1,night:!0,lit:0})),n.add(ns(400+i,{x:-13,z:t-s/2,w:8,d:s,floors:6,side:1,night:!0,lit:0})),t-=s,i++}n.add(new he("#5A64A8","#141420",.5)),n.add(Be("#8A9AE0",.7,[-10,20,10],30,90))};te.azotea=(n,e)=>{n.background=new j("#03040A"),n.fog=new fe("#060814",.008),sn(n,4200,200,9),f4(n,e.ang??.45),kn(n,-60,300,30,["#0E1020","#121428","#161830"],!1,7);let t=A(16,.3,12,v("#3A3A44",{roughness:1}),0,-.15,-2);t.receiveShadow=!0,n.add(t),n.add(A(16,.5,.2,v("#4A4A54"),0,.25,-8)),n.add(A(1.4,1.2,1.4,v("#4A4A54"),4.5,.6,-5)),n.add(new he("#6A78C8","#141420",.55)),n.add(Be("#9AAAF0",.6,[-6,10,6],12,40))};te.panaderia=n=>{te.pasteleria(n);let e=ye(vt(["PANADER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);e.position.set(0,3.9,-2.98),n.add(e)};te.metro=n=>{n.background=new j("#0A0C10"),n.fog=new fe("#0C1014",.07);let e=v("#4A4E54",{roughness:.9,side:an}),t=new x(new Ve(3.2,3.2,60,32,1,!0,0,Math.PI),e);t.rotation.set(Math.PI/2,0,Math.PI/2),t.rotation.order="YXZ";let i=new ie,s=new x(new Ve(3.2,3.2,60,32,1,!0),e);s.rotation.x=Math.PI/2,s.position.set(0,1.2,-20),i.add(s),n.add(i);let o=A(6.4,.1,60,v("#2A2C30"),0,-.05,-20);n.add(o);for(let r of[-.75,.75])n.add(A(.08,.12,60,v("#8A8E98",{metalness:.8,roughness:.3}),r,.1,-20));for(let r=0;r<40;r++)n.add(A(2.2,.08,.2,v("#3A2E26"),0,.03,5-r*1.5));for(let r=0;r<6;r++){let a=new He("#FFE0A0",4,8,1.8);a.position.set(2.2,3,2-r*8),n.add(a);let l=Ne("#FFE0A0",.5,.9);l.position.copy(a.position),n.add(l)}n.add(new he("#8A90A0","#202024",1.1))};te.bosque=(n,e)=>{n.fog=new fe(e.nieve?"#E8EEF4":"#C8D0B8",.025),Ze(n,-100,500,200,e.nieve?[[0,"#9AB0C8"],[1,"#EEF2F6"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),Ja(n,e.nieve?"#F2F4F8":"#6E8A48");let t=pe(14);for(let i=0;i<26;i++)pt(n,(t()-.5)*30,-4-t()*22,1.2+t()*.8,e.nieve?["#4A6A5A","#5A7A6A","#E8EEF4","#FFFFFF"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],i);if(e.ruina){let i=ns(55,{x:6,z:-14,w:10,d:8,floors:5,side:-1,night:!1,lit:0,col:"#A8A49A"});n.add(i),W0(n,0)}n.add(new he("#E9EEFF","#5A6A4A",.95)),n.add(Be("#FFE8C0",2.4,[-10,14,8],18,60))};te.rio=(n,e)=>{te.parque(n,e);let t=new x(new ne(60,3.4),new ue({color:"#4A8AB0",roughness:.08,metalness:.3}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,-3.6),n.add(t)};te.playa=(n,e)=>{let t=!!e.dusk;n.fog=new fe(t?"#F2A880":"#CFE8F0",.006),Ze(n,-200,900,300,t?[[0,"#3A3A78"],[.45,"#C86A88"],[.75,"#F6A060"],[1,"#FFD890"]]:[[0,"#4F9AD8"],[.6,"#9FD0E8"],[1,"#E8F4F0"]]);let i=Ne(t?"#FFC070":"#FFFFF0",t?30:16,.9);i.position.set(0,t?6:40,-220),i.material.fog=!1,n.add(i);let s=Ja(n,"#E8D4A0"),o=new x(new ne(800,400),new ue({color:t?"#5A6AA0":"#3A9AC0",roughness:.12,metalness:.4}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-206),n.add(o);let r=A(800,.02,.6,v("#F4F8FA"),0,.04,-6.2);if(n.add(r),n.userData.foam=r,e.roca){let a=new x(new zn(1.1,0),v("#7A6A60"));a.scale.set(1.4,.55,1),a.position.set(0,.25,-1),a.castShadow=a.receiveShadow=!0,n.add(a)}n.add(new he(t?"#FFC8A8":"#E9F4FF","#C8A878",1)),n.add(Be(t?"#FFB070":"#FFF0D0",t?2.2:3,[0,t?5:16,-14],16,60))};te.svalbard=n=>{n.fog=new fe("#C8D8E8",.02),Ze(n,-200,700,260,[[0,"#4A5A8A"],[.6,"#A8B8D8"],[1,"#E8EEF8"]]),Ja(n,"#F4F6FA");let e=pe(19);for(let l=0;l<8;l++){let c=new x(new Yt(10+e()*12,10+e()*10,7),v("#E8EEF4",{roughness:1}));c.position.set(-40+l*12,4,-40-e()*30),n.add(c)}let t=new x(new at(14,32,16,0,Math.PI*2,0,Math.PI/2),v("#EEF2F6",{roughness:1}));t.scale.y=.5,t.position.set(0,0,-20),n.add(t);let i=A(3,4.4,6,v("#9A9EA4",{roughness:.8}),0,1.6,-6.5);i.rotation.x=-.18,n.add(i);let s=A(1.4,2.2,.1,v("#4A4E56",{metalness:.5}),0,1.1,-3.45);n.add(s);let o=ct(2.6,1,"#7FE8FF",1.3);o.position.set(0,3.1,-3.3),o.rotation.x=-.18,n.add(o);let r=Ne("#7FE8FF",4,.35);r.position.set(0,3.1,-3),n.add(r);let a=[];for(let l=0;l<300;l++){let c=Ne("#FFFFFF",.05,.9);n.add(c),a.push([c,e()*20-10,e()*8,e()*12-8,e()])}n.userData.snow=a,n.add(new he("#D8E8FF","#8A9AB0",1.1)),n.add(Be("#F0F4FF",1.6,[-8,10,8],16,50))};te.huerto=(n,e)=>{te.parque(n,e),u4(n,0,-1.4)};te.biblio=n=>{n.fog=new fe("#4A3A2A",.03),n.add(fn(18,14,"#6D4A33")),n.add(A(18,6,.3,v("#5A3E2A"),0,3,-3.4));let e=pe(8);for(let s=0;s<5;s++){n.add(A(14,.06,.4,v("#3E2A1C"),0,.5+s*.9,-3.05));for(let o=0;o<60;o++){let r=.1+e()*.1,a=.5+e()*.3;n.add(A(r,a,.3,v(["#8A3A2A","#2F5A48","#3A4F7A","#C9A06A","#6A3A5A"][o%5]),-6.8+o*.23,.5+s*.9+a/2+.03,-3.05))}}n.add(new he("#FFE8C8","#3A2A1C",.7));let t=new He("#FFC880",10,8,1.6);t.position.set(0,2.6,.5),n.add(t);let i=Ne("#FFC880",1,.4);i.position.copy(t.position),n.add(i)};te.hotel=n=>{n.fog=new fe("#E8D8C0",.02),n.add(fn(18,14,"#8A5A3A")),n.add(A(18,6,.3,v("#C8B898"),0,3,-3.4));for(let i of[-3,3]){n.add(A(2.4,2.6,.05,v("#9FC8E8",{roughness:.05,metalness:.3,transparent:!0,opacity:.35}),i,2.4,-3.22));let s=ye(le(256,256,o=>{o.clearRect(0,0,256,256),o.strokeStyle="#FFFFFF",o.lineWidth=3;for(let r=0;r<9;r++)o.beginPath(),o.moveTo(128,128),o.lineTo(128+Math.cos(r*.7)*140,128+Math.sin(r*.7)*140),o.stroke()}),2.4,2.4);s.position.set(i,2.4,-3.18),n.add(s)}let e=A(3.2,.6,2.4,v("#F4F0E4"),0,.3,-1.6);n.add(e),n.add(A(3.3,1.4,.2,v("#6A3A2A"),0,.7,-2.8)),W0(n,0);let t=ye(le(256,256,i=>{i.clearRect(0,0,256,256);for(let s=0;s<90;s++)i.fillStyle=["#4F8A44","#6EA850"][s%2],i.beginPath(),i.ellipse(__sr()*256,__sr()*120,12,8,1,0,7),i.fill()}),3,3);t.position.set(3,3.6,-3.15),n.add(t),n.add(new he("#FFF0E0","#8A6A4A",1)),n.add(Be("#FFE0B0",2,[-4,8,6],10,30))};te.selva=n=>{n.fog=new fe("#7AA870",.05),Ze(n,-100,400,200,[[0,"#4A7A5A"],[1,"#B8D8A0"]]),Ja(n,"#3E5A2A");let e=pe(23);for(let t=0;t<40;t++)pt(n,(e()-.5)*26,-2-e()*18,1.6+e(),["#1E4A24","#2E6A34","#4A8A3E","#7AB048"],t);wf(n,160,9,12,12,3),n.add(new he("#D8F0C8","#2A3A1A",.9)),n.add(Be("#FFF0C0",2.2,[-6,14,4],14,50))};te.desierto=n=>{te.sabana(n,{})};var q0=(n,e,t=200,i=200)=>{let s=new x(new ne(t,i),v(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s};var p4=(n,e={})=>{let{w:t=512,h:i=360,size:s=92,col:o="#1E2A55"}=e,r=Array.isArray(n)?n:[n];return le(t,i,a=>{a.fillStyle="#FBF8EE",a.fillRect(0,0,t,i),a.strokeStyle="#D8D0BC",a.lineWidth=4,a.strokeRect(6,6,t-12,i-12),a.fillStyle=o,a.font=`700 ${s}px Caveat`,a.textAlign="center",a.textBaseline="middle",r.forEach((l,c)=>a.fillText(l,t/2,i/2+(c-(r.length-1)/2)*s*1.05))})};function ur(n,e=.9,t={}){let i=p4(n,t),s=new x(new ne(e,e*(t.h||360)/(t.w||512)),new ue({map:i,roughness:.9,emissive:"#FFFFFF",emissiveMap:i,emissiveIntensity:t.glow??.25}));return s.renderOrder=3,s}function Ka(n={}){let{w:e=10,h:t=7,col:i="#E8C8A0",win:s=[0,2.6,2,1.8],night:o=!1,inner:r="#F2D49A",lit:a=o,brick:l=!1,sill:c=.9}=n,d=new ie,[h,f,p,g]=s,E=()=>l?new ue({map:Ya(i,3,3),roughness:.95}):v(i,{roughness:.9}),m=h-p/2+e/2,u=e/2-(h+p/2),T=f-g/2,M=t-(f+g/2);d.add(A(m,t,.3,E(),-e/2+m/2,t/2,0)),d.add(A(u,t,.3,E(),e/2-u/2,t/2,0)),d.add(A(p,T,.3,E(),h,T/2,0)),d.add(A(p,M,.3,E(),h,t-M/2,0));let y=v("#F4F0E4");for(let[O,z,W,Q]of[[h-p/2,f,.1,g+.1],[h+p/2,f,.1,g+.1],[h,f+g/2,p+.2,.1],[h,f,.05,g]])d.add(A(W,Q,.36,y,O,z,0));d.add(A(p+.4,.1,.5,y,h,f-g/2-.03,.12));let D=3.2,C=v(r,{roughness:.9});d.add(A(p+3,t,.2,C,h,t/2,-D)),d.add(A(.2,t,D,C,h-p/2-1.4,t/2,-D/2)),d.add(A(.2,t,D,C,h+p/2+1.4,t/2,-D/2)),d.add(A(p+3,.2,D,v("#8A6A4A"),h,T-c,-D/2)),d.add(A(p+3,.2,D,C,h,f+g/2+.5,-D/2));let R=new He("#FFC880",a?9:2.5,7,1.4);R.position.set(h,f+.6,-1.2),d.add(R);let P=ct(p+2.6,t*.6,"#FFD9A0",a?.35:.08);P.position.set(h,f,-D+.12),d.add(P);let b=A(p-.04,g,.06,v("#E8E2D2",{roughness:.8}),h,f,.1);b.castShadow=!1,d.add(b);let S=[];for(let O=0;O<10;O++){let z=A(p-.04,.015,.07,"#B8B0A0",h,0,.11,!1);d.add(z),S.push([z,O])}let L=O=>{let z=Math.max(.001,g*O);b.scale.y=z/g,b.position.y=f+g/2-z/2,b.visible=O>.01,S.forEach(([W,Q])=>{let Y=f+g/2-(Q+.5)*g/10;W.visible=O>.01&&Y>f+g/2-z,W.position.y=Y})};return L(0),d.userData={persiana:L,luz:O=>{R.intensity=O?9:2.5,P.material.emissiveIntensity=O?.35:.08},win:s,lamp:R},d.children.forEach(O=>{O.castShadow=O.castShadow??!0,O.receiveShadow=!0}),d}function fr(n={}){let{col:e="#E8C8A0",roof:t="#A8442E",w:i=7,h:s=5.6,d:o=7,door:r="#3E6A5A",night:a=!1}=n,l=new ie;l.add(A(i,s,o,v(e,{roughness:.9}),0,s/2,-o/2));let c=new x(new Ve(.01,i*.62,2.4,4,1),v(t,{roughness:.8}));c.rotation.y=Math.PI/4,c.scale.set(1,1,o/i),c.position.set(0,s+1.2,-o/2),c.castShadow=!0,l.add(c),l.add(A(1.1,2.1,.1,v(r),0,1.05,.02)),l.add(A(.08,.08,.08,"#E9B44C",.38,1,.1));let d=()=>new ue({color:"#1A2233",emissive:a?"#FFC880":"#000",emissiveIntensity:a?.7:0,roughness:.1,metalness:.3});for(let[h,f]of[[-2.2,1.6],[2.2,1.6],[-2.2,4.1],[2.2,4.1]])l.add(A(1.3,1.2,.06,d(),h,f,.03)),l.add(A(1.5,.1,.2,"#F4F0E4",h,f-.65,.08));return l.add(A(2,.2,1.2,v("#B8AC9D"),0,.1,.6)),l.children.forEach(h=>{h.castShadow=!0,h.receiveShadow=!0}),l}function X0(n=4){let e=new ie,t=pe(n*7);for(let i=0;i<n*3;i++){let s=new x(new at(.42+t()*.12,12,10),v(["#3E6A34","#4F7A44","#5A8A48"][i%3],{roughness:1}));s.position.set(-n/2+i/3+.15,.5+t()*.25,(t()-.5)*.2),s.castShadow=!0,e.add(s)}return e}function Rf(n=8,e="#E8E2D2"){let t=new ie;for(let i=0;i<=n*4;i++)t.add(A(.1,1.3,.05,v(e),-n/2+i*.25,.65,0));for(let i of[.35,1.05])t.add(A(n,.08,.06,v(e),0,i,-.04));return t.children.forEach(i=>i.castShadow=!0),t}function Qa(){let n=new ie,e=pe(4);for(let t=0;t<7;t++){let i=new x(new at(.35,12,10),v("#3E6A34",{roughness:1}));i.position.set((e()-.5)*1.4,.35+e()*.3,(e()-.5)*.5),n.add(i)}for(let t=0;t<16;t++){let i=new x(new at(.08,10,8),v(["#D8344A","#E8667F"][t%2],{roughness:.5}));i.position.set((e()-.5)*1.5,.55+e()*.4,(e()-.5)*.6+.2),n.add(i)}return n.children.forEach(t=>t.castShadow=!0),n}function m4(){let n=new ie;n.add(A(2.2,2,1.8,v("#8A6A4A",{roughness:.9}),0,1,0));let e=A(2.6,.12,2.3,v("#5A3E2A"),0,2.12,0);return n.add(e),n.add(A(.8,1.5,.05,v("#5A3E2A"),0,.75,.92)),n.children.forEach(t=>{t.castShadow=!0,t.receiveShadow=!0}),n}function Cf(n=.6){let e=A(n,n*.8,n,v("#C9A06A",{roughness:.9}),0,n*.4,0);return e.add(A(n*1.01,.06,.15,v("#E8D8A8"),0,n*.4,0)),e}function Ff(){let n=new ie;n.add(A(.04,1.4,.04,v("#E8667F"),0,.7,0));let e=new x(new at(.28,16,12),new ue({color:"#FF8AA8",emissive:"#FF6A90",emissiveIntensity:.5}));e.scale.set(1.3,.8,.8),e.position.y=1.5,n.add(e);let t=new x(new jt(.18,.04,8,16,Math.PI*1.2),v("#FF8AA8"));t.position.set(.25,1.75,0),n.add(t);let i=Ne("#FF9AB8",1.2,.4);return i.position.y=1.5,n.add(i),n}function Pf(n=.9,e=1.2){let t=le(360,480,o=>{o.fillStyle="#BFE0F2",o.fillRect(0,0,360,480),o.fillStyle="#FFFFFF",o.beginPath(),o.ellipse(180,270,95,55,0,0,7),o.fill(),o.beginPath(),o.ellipse(270,200,30,50,.5,0,7),o.fill();for(let r of[120,150,210,240])o.fillRect(r,300,16,100);o.fillStyle="#F2C1E0",o.beginPath(),o.moveTo(170,240),o.quadraticCurveTo(80,90,40,140),o.quadraticCurveTo(100,180,170,260),o.fill(),o.fillStyle="#E9B44C",o.beginPath(),o.moveTo(280,160),o.lineTo(300,100),o.lineTo(295,165),o.fill(),o.fillStyle="#7F6BC4",o.font="700 46px Caveat",o.textAlign="center",o.fillText("\xA1VUELA ALTO!",180,455)}),i=new ie;i.add(A(n+.08,e+.08,.04,"#2A1E18",0,0,0));let s=new x(new ne(n,e),v("#fff"));return s.material.map=t,s.position.z=.025,i.add(s),i}function If(n=.9,e=1.2){let t=le(360,480,o=>{o.fillStyle="#1E1A30",o.fillRect(0,0,360,480),o.fillStyle="#E8667F",o.beginPath(),o.arc(180,210,120,0,7),o.fill(),o.fillStyle="#1E1A30",o.beginPath(),o.arc(180,210,40,0,7),o.fill(),o.fillStyle="#F2C14E",o.font="900 60px Fraunces",o.textAlign="center",o.fillText("LOS GRILLOS",180,420)}),i=new ie;i.add(A(n+.08,e+.08,.04,"#111",0,0,0));let s=new x(new ne(n,e),v("#fff"));return s.material.map=t,s.position.z=.025,i.add(s),i}var g4=(n,e)=>{te.quarto(n,e);let t=Pf();t.position.set(-3,2.8,-2.8),n.add(t)};te.cuartoYo=(n,e)=>{g4(n,e);let t=Ka({w:18,h:9,col:e.night?"#7A6A88":"#E8C8A0",win:[1,2.2,1.7,1.6],night:!!e.night,lit:e.lit??!!e.night,inner:"#F2C8D0"});t.position.set(0,-.2,-6.2),n.add(t),n.userData.her=t;let i=Ff();i.position.set(-.4,.4,-8.6),i.scale.setScalar(.9),n.add(i);let s=If(.7,.9);s.position.set(1.9,2.6,-9.2),n.add(s),e.night&&sn(n,600,120,2)};te.cuartoElla=(n,e)=>{te.sala(n,{wall:"#6E5A9A",night:e.night}),n.add(A(2.4,.45,3.2,v("#6B4A33"),1.7,.25,-1.4)),n.add(A(2.3,.3,3,v("#F3EEE4"),1.7,.6,-1.4)),n.add(A(2.38,.22,2,v("#E8667F",{roughness:.9}),1.7,.8,-.7));let t=Ff();t.position.set(-3.2,0,-2.2),n.add(t);let i=If();i.position.set(-3.6,2.8,-2.8),n.add(i);let s=Ka({w:18,h:9,col:e.night?"#6A5A50":"#D8B890",win:[-1,2.2,1.7,1.6],night:!!e.night,lit:e.lit??!!e.night,inner:"#C8D8E8"});s.position.set(0,-.2,-6.2),n.add(s),n.userData.me=s;let o=Pf(.6,.8);o.position.set(-2.2,2.6,-9.2),n.add(o),e.night&&sn(n,600,120,2)};te.entreCasas=(n,e)=>{let t=!!e.night;n.background=new j(t?"#0A0C1E":"#9FC8E8"),n.fog=new fe(t?"#0E1028":"#CFE0EE",.02),Ze(n,-60,300,140,t?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),t&&sn(n,1600,120,5),q0(n,t?"#24301E":"#6E9A50");let i=Ka({w:9,h:8,col:t?"#6A5A50":"#D8B890",win:[0,4.2,1.7,1.8],night:t,lit:t,inner:"#C8D8E8"});i.position.set(-2.3,0,-1),i.rotation.y=.62,n.add(i);let s=Ka({w:9,h:8,col:t?"#7A6A88":"#E8C8A0",win:[0,4.2,1.7,1.8],night:t,lit:t,inner:"#F2C8D0"});s.position.set(2.3,0,-1),s.rotation.y=-.62,n.add(s),n.userData.me=i,n.userData.her=s;let o=Rf(10);o.rotation.y=Math.PI/2,o.position.set(0,0,2),n.add(o),n.add(new he(t?"#6E74C0":"#E9EEFF",t?"#1A1A24":"#6A5A4A",t?.55:1)),n.add(Be(t?"#9FB0FF":"#FFD29A",t?.5:2.6,[6,14,10],14,40))};te.barrio=(n,e)=>{let t=!!e.night,i=!!e.dusk;n.fog=new fe(t?"#1A1A30":i?"#E8A880":"#F2E2C8",.012),Ze(n,-120,500,200,t?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:i?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),q0(n,t?"#24301E":"#6E9A50");let s=A(200,.02,6,v(t?"#2A2A30":"#55545C",{roughness:.9}),0,.01,4);s.receiveShadow=!0,n.add(s);let o=A(200,.1,2,v("#B8AC9D"),0,.05,.2);o.receiveShadow=!0,n.add(o);let r=[[-13.5,"#C8D8B0","#5A6E8A"],[-4.5,"#D8B890","#A8442E"],[4.5,"#E8C8A0","#7A4A8A"],[13.5,"#B8D0E0","#A8442E"],[22.5,"#E8D8A8","#5A6E8A"],[-22.5,"#E0B8B0","#3E6A5A"]];for(let[d,h,f]of r){let p=fr({col:h,roof:f,night:t});p.position.set(d,0,-3),n.add(p)}let a=X0(3);a.position.set(-7.6,0,-1.4),n.add(a);let l=X0(3);l.position.set(-1.4,0,-1.4),n.add(l);let c=X0(3);c.position.set(7.6,0,-1.4),n.add(c);for(let d of[-9,0,9,18])pt(n,d,-11,1.4,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(d));kn(n,-60,300,16,["#B8C8D8","#A8B8C8","#98A8B8"],t,9),n.add(new he(t?"#6E74C0":"#E9EEFF","#6A5A4A",t?.6:1.05)),n.add(Be(t?"#9FB0FF":i?"#FFB080":"#FFD29A",t?.6:2.8,[-14,16,12],24,70))};te.jardin=(n,e)=>{let t=!!e.dusk;n.fog=new fe(t?"#E8A880":"#F2E2C8",.015),Ze(n,-100,400,200,t?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),q0(n,"#6E9A50");let i=Rf(16);i.rotation.y=Math.PI/2,i.position.set(0,0,-2),n.add(i);let s=Qa();s.position.set(1.6,0,-1.2),n.add(s);let o=Qa();o.position.set(2.8,0,-2.6),n.add(o);let r=m4();r.position.set(-2.4,0,-3.2),n.add(r);let a=fr({col:"#D8B890",roof:"#A8442E"});a.position.set(-5,0,-9),a.rotation.y=0,n.add(a);let l=fr({col:"#E8C8A0",roof:"#7A4A8A"});l.position.set(5,0,-9),n.add(l);for(let c of[-12,12])pt(n,c,-8,1.3,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(c));n.add(new he("#E9EEFF","#6A5A4A",1.05)),n.add(Be(t?"#FFB080":"#FFD29A",2.8,[-10,14,10],14,50)),n.userData.caseta=r};te.esquina=(n,e)=>{te.barrio(n,e)};te.concurso=n=>{n.background=new j("#140C24"),n.fog=new fe("#1A1030",.03);let e=A(20,.2,12,v("#2A1E48",{metalness:.3,roughness:.4}),0,-.1,-2);e.receiveShadow=!0,n.add(e);for(let o=0;o<9;o++){let r=Ne(["#FF5A9A","#5AC8FF","#F2C14E"][o%3],1,.9);r.position.set(-6+o*1.5,5,-6),n.add(r)}let t=ye(vt(["\xBFQUI\xC9N SABE M\xC1S?"],{bg:"#3A1E6A",fg:"#F2C14E",size:90,w:1024,h:180}),6,1.05);t.position.set(0,4,-5.8),n.add(t);let i=A(1.2,1.1,.7,v("#C9361F",{metalness:.3}),0,.55,-.6);n.add(i),n.add(A(1.3,.1,.8,v("#F2C14E"),0,1.12,-.6)),n.add(new he("#B8A8FF","#2A1A3A",.9));let s=new vn("#FFF2D8",60,20,.5,.5,1.2);s.position.set(0,8,4),s.target.position.set(0,1,-.6),s.castShadow=!0,n.add(s,s.target)};te.residencia=n=>{n.fog=new fe("#E8DCC8",.02),n.add(fn(20,14,"#8A6A4A")),n.add(A(20,4,.3,v("#E8DCC0"),0,2,-3.4));for(let e=0;e<8;e++){n.add(A(1,2.2,.08,v("#6B4A33"),-7+e*2,1.1,-3.2));let t=ye(vt([String(e+1)],{bg:"#F2C14E",fg:"#2A2A34",size:90,w:160,h:140}),.4,.35);t.position.set(-7+e*2,2.5,-3.15),n.add(t)}n.add(new he("#FFFFFF","#9A8A70",1)),n.add(Be("#FFE8C8",2,[-6,8,6],12,40))};var el=(n,e,t=200,i=200)=>{let s=new x(new ne(t,i),v(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},ja=["#2E4F2C","#3B6636","#55813F","#A9B65A"],Df=["#0E1A16","#13221C","#1A2C22","#22382A"],tl=(n,e=-60,t="#7A8AA8",i="#F4F6FA",s=4,o=9)=>{let r=pe(s);for(let a=0;a<o;a++){let l=14+r()*16,c=12+r()*10,d=new x(new Yt(c,l,7),v(t,{roughness:1}));if(d.position.set(-70+a*17+r()*6,l/2-1,e-r()*25),n.add(d),i){let h=new x(new Yt(c*.34,l*.34,7),v(i,{roughness:1}));h.position.set(d.position.x,l-l*.17-1,d.position.z),n.add(h)}}},Y0=(n,e,t,i,s,o="#4A8AB0",r=!1)=>{let a=new x(new qt(1,48),new ue({color:o,roughness:.08,metalness:.35,emissive:r?"#0A1A30":"#000",emissiveIntensity:r?.6:0}));return a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.position.set(e,.02,t),a.receiveShadow=!0,n.add(a),a};te.albergue=(n,e)=>{let t=!!e.dusk;n.fog=new fe(t?"#E8B090":"#D8E4E8",.012),Ze(n,-200,700,260,t?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),tl(n,-70,t?"#6A5A88":"#7A8EAE"),el(n,"#6E9A48");let i=fr({col:"#9A6A44",roof:"#5A3A2A",w:9,h:4.2,d:6,door:"#4A2E1E"});i.position.set(-3.5,0,-7),n.add(i);let s=ye(vt(["ALBERGUE LOS PINOS"],{bg:"#4A2E1E",fg:"#F2C14E",size:70,w:900,h:150}),3.2,.54);s.position.set(-3.5,3.4,-6.9),n.add(s),Y0(n,6,-9,6,3.2);let o=pe(31);for(let r=0;r<22;r++){let a=(o()-.5)*40;Math.abs(a+3.5)<6&&r<14||pt(n,a,-10-o()*16,1.3+o()*.7,ja,r)}for(let[r,a]of[[-9,-3],[9,-4],[-11,-6]])pt(n,r,a,1.4,ja,r|0);n.add(new he("#E9EEFF","#5A6A4A",1)),n.add(Be(t?"#FFB080":"#FFE2B0",t?2.2:2.8,[-10,16,10],16,70))};te.gymkana=(n,e)=>{n.fog=new fe("#D8E4E8",.012),Ze(n,-200,700,260,[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),tl(n,-70),el(n,"#7AA850"),Y0(n,0,-9,9,3.4);let t=pe(7);for(let s=0;s<18;s++)pt(n,(t()-.5)*44,-14-t()*14,1.3+t()*.6,ja,s);let i=new x(new qt(1,32),v("#6A4A2E",{roughness:.4}));i.rotation.x=-Math.PI/2,i.scale.set(1.6,1,1),i.position.set(1.2,.015,-1.2),n.add(i);for(let s of[-3,3]){let o=new x(new Yt(.18,.45,12),v("#F2A766"));o.position.set(s,.22,.8),n.add(o)}n.add(new he("#E9EEFF","#5A6A4A",1)),n.add(Be("#FFE2B0",2.8,[-10,16,10],16,70))};te.lagoNoche=(n,e)=>{n.background=new j("#05071A"),n.fog=new fe("#0A0E24",.02),sn(n,4200,200,11),Ze(n,-150,600,220,[[0,"#03040E"],[.6,"#0E1434"],[1,"#22284A"]]),tl(n,-80,"#141A30","#3A4460",6),el(n,"#1E2A20"),Y0(n,0,-8,12,4,"#1A2A48",!0);let t=pe(17);for(let o=0;o<24;o++){let r=(t()-.5)*40;pt(n,r,-14-t()*14,1.3+t()*.6,Df,o)}for(let[o,r]of[[-6,-2],[6.5,-3],[-8,-5]])pt(n,o,r,1.3,Df,o*3|0);let i=Ne("#F4F0D8",5,.9);i.position.set(14,22,-90),i.material.fog=!1,n.add(i),n.add(new he("#6A78C8","#10141E",.55));let s=new hi("#9AA8E8",.6);s.position.set(8,12,-6),n.add(s)};te.cima=(n,e)=>{n.fog=new fe("#E4EEF4",.006),Ze(n,-200,900,300,[[0,"#2F6AB8"],[.55,"#8EC0E8"],[1,"#F4F8FA"]]);let t=new x(new ne(800,800),v("#F6F8FA",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.y=-14,n.add(t);let i=pe(9);for(let l=0;l<40;l++){let c=Ne("#FFFFFF",18+i()*14,.55);c.position.set((i()-.5)*300,-12+i()*3,-40-i()*200),n.add(c)}for(let l=0;l<6;l++){let c=10+i()*8,d=new x(new Yt(8+i()*6,c,6),v("#8A8EA0"));d.position.set(-60+l*24,-14+c/2,-90-i()*40),n.add(d);let h=new x(new Yt(3,c*.3,6),v("#F4F6FA"));h.position.set(d.position.x,-14+c*.85,d.position.z),n.add(h)}let s=new x(new Ve(4.5,9,14,9),v("#8A8070",{roughness:1}));s.position.set(0,-7,-1),n.add(s);let o=new x(new qt(4.6,9),v("#9A9070",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,-1),n.add(o);for(let l=0;l<10;l++){let c=new x(new zn(.3+i()*.4),v("#7A7262")),d=i()*6.28;c.position.set(Math.cos(d)*(3+i()),.1,-1+Math.sin(d)*(2.5+i())),!(c.position.z>1.2)&&n.add(c)}n.add(A(.5,1,.5,v("#C8C0A8"),-2.6,.5,-2.6));let r=A(.06,.9,.06,v("#3A3A40"),-2.6,1.45,-2.6);n.add(r),n.add(A(.5,.06,.06,v("#3A3A40"),-2.6,1.6,-2.6));let a=ye(vt(["PICO \xB7 2.130 m"],{bg:"#FBF7EC",fg:"#2A2A34",size:70,w:600,h:150}),1,.25);a.position.set(-2.6,.75,-2.34),n.add(a),n.add(new he("#EEF4FF","#8A8070",1.05)),n.add(Be("#FFF0D0",3,[-8,18,10],12,60))};te.sendero=(n,e)=>{n.fog=new fe("#C8D8C8",.02),Ze(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),tl(n,-60,"#7A8EAE"),el(n,"#6E8A48");let t=new x(new ne(2.2,60),v("#B49A72",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.set(0,.012,-20),n.add(t);let i=pe(23);for(let s=0;s<30;s++){let o=i()<.5?-1:1;pt(n,o*(2.6+i()*12),2-i()*30,1.2+i()*.7,ja,s)}for(let s=0;s<8;s++){let o=new x(new zn(.2+i()*.3),v("#8A8070"));o.position.set((i()<.5?-1:1)*(1.3+i()),.1,-i()*10),n.add(o)}n.add(new he("#E9EEFF","#5A6A4A",1)),n.add(Be("#FFE2B0",2.6,[-10,16,10],16,70))};te.comedor=(n,e)=>{n.background=new j("#0E0A1E"),n.fog=new fe("#140E2A",.03),n.add(fn(20,14,"#6A4A30")),n.add(A(20,5,.3,v("#5A3A2A"),0,2.5,-4.2));for(let a of[-1,1])n.add(A(.3,5,14,v("#5A3A2A"),a*8,2.5,0));for(let a=0;a<9;a++)n.add(A(.12,5,.1,v("#3A2418"),-8+a*2,2.5,-4));let t=ye(vt(["FIESTA FIN DE CURSO"],{bg:"#E8447A",fg:"#FFFFFF",size:80,w:1100,h:170}),4,.62);t.position.set(0,3.6,-4),n.add(t);for(let a of[-5.2,5.2]){n.add(A(1,.08,4,v("#8E6242"),a,.78,-1.2));for(let[l,c]of[[-1,-2.8],[1,-2.8],[-1,.4],[1,.4]])n.add(A(.06,.78,.06,v("#3A2418"),a+l*.4,.39,c))}let i=[];for(let a=0;a<26;a++){let l=-7+a*.56,c=Ne(["#FF6A9A","#6AD8FF","#FFD84A","#9AFF8A"][a%4],.35,.9);c.position.set(l,3-Math.sin(a/25*Math.PI)*.5,-3.8),n.add(c),i.push(c)}let s=new x(new qt(2.8,48),new ue({color:"#2A2240",roughness:.2,metalness:.4,emissive:"#4A2A7A",emissiveIntensity:.35}));s.rotation.x=-Math.PI/2,s.position.set(0,.015,-.8),n.add(s);let o=[];for(let[a,l]of[["#FF3A8A",-3],["#3AB8FF",0],["#FFD83A",3]]){let c=new He(a,10,9,1.4);c.position.set(l,3.2,0),n.add(c),o.push(c)}n.add(new he("#8A7AC8","#20142A",.55));let r=new vn("#FFE8F0",30,14,.6,.6,1.2);r.position.set(0,6,3),r.target.position.set(0,0,-.8),r.castShadow=!0,n.add(r,r.target),n.userData.disco=a=>{o.forEach((l,c)=>{l.position.x=Math.sin(a*.9+c*2.1)*3.5,l.intensity=8+Math.sin(a*5+c)*3}),i.forEach((l,c)=>l.material.opacity=.55+.45*Math.sin(a*4+c))}};te.salida=(n,e)=>{let t=!!e.dusk,i=!!e.manana;te.barrio(n,{dusk:t});let s=V0("#F2C14E");s.rotation.y=Math.PI/2,s.position.set(1,0,-3.4),n.add(s);let o=ye(vt(["VIAJE FIN DE CURSO"],{bg:"#2F5A9A",fg:"#FFFFFF",size:70,w:900,h:140}),2.6,.4);if(o.position.set(1,2.3,-2.18),n.add(o),i){let r=new hi("#FFD0A0",.8);r.position.set(10,3,6),n.add(r)}};var mr=(n,e,t=200,i=200,s={})=>{let o=new x(new ne(t,i),v(e,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},pr=(n,e=1.6)=>new ue({color:n,emissive:n,emissiveIntensity:e});function Z0(n=2.6){let e=new ie,t=le(1024,300,s=>{s.clearRect(0,0,1024,300),s.fillStyle="#E2231A",s.beginPath(),s.roundRect(10,30,780,240,60),s.fill(),s.fillStyle="#fff",s.font="900 112px Inter",s.textAlign="center",s.textBaseline="middle",s.fillText("SUSCR\xCDBETE",400,156),s.fillStyle="#F2C14E",s.beginPath(),s.arc(910,150,100,0,7),s.fill(),s.fillStyle="#2A2A34",s.beginPath(),s.moveTo(860,190),s.quadraticCurveTo(870,80,910,78),s.quadraticCurveTo(950,80,960,190),s.closePath(),s.fill(),s.fillRect(850,186,120,16),s.beginPath(),s.arc(910,214,14,0,7),s.fill(),s.beginPath(),s.arc(910,70,10,0,7),s.fill()}),i=ye(t,n,n*300/1024,{blend:!0});return i.renderOrder=6,e.add(i),e.userData.m=i,e}function E4(n="#FFB25A"){let e=new ie,t=new x(new Ve(.16,.12,.34,12),pr(n,1.8));e.add(t);let i=Ne(n,1,.55);return e.add(i),e}var y4=(n,e,t,i=3)=>{let s=pe(i),o=["#F2A8C8","#FBF7EC","#F2C14E","#B48AE8","#E8667F"];for(let r=0;r<e;r++){let a=new x(new at(.07+s()*.06,10,8),pr(o[r%5],.4));a.position.set((s()-.5)*t[0],.06,t[2]-s()*t[1]),n.add(a);let l=A(.02,.12,.02,v("#3E8A52"),a.position.x,.02,a.position.z,!1);n.add(l)}};te.desvan=(n,e)=>{let t=!!e.night;n.background=new j("#1A120C"),n.fog=new fe("#2A1C12",.05),n.add(fn(16,14,"#6A4630"));for(let d of[-1,1]){let h=A(16,.15,7.5,v("#5A3A26",{roughness:.9}),0,0,0);h.position.set(0,3.3,-1.2+d*2.3),h.rotation.x=d*-.62,h.position.y=3.2,h.position.z=d>0?2.4:-4.4,h.rotation.x=d>0?.62:-.62,d<0&&n.add(h)}n.add(A(16,6,.2,v("#4E3422",{roughness:1}),0,2.5,-4.6));for(let d=0;d<6;d++){let h=A(.22,.22,9,v("#3A2618"),-6+d*2.4,4.4,-1);n.add(h)}let i=pe(6);for(let d=0;d<9;d++){let h=Cf(.5+i()*.5);h.position.set(-5+i()*10,0,-3.6+i()*1.2),h.rotation.y=i(),Math.abs(h.position.x)>1.4&&n.add(h)}let s=A(1.4,.8,.7,v("#6A3A22",{roughness:.7}),-3.2,.4,-2.2);n.add(s),n.add(A(1.44,.1,.74,v("#C9A06A",{metalness:.4}),-3.2,.55,-2.2));let o=ct(.9,.9,t?"#5A6AA8":"#FFE2A8",t?.6:1.6);o.position.set(2.6,2.9,-4.48),n.add(o);let r=Li(1.4,7,t?"#9FB0FF":"#FFD9A0",t?.08:.2);r.position.set(1.6,1.7,-2.6),r.rotation.set(-.2,0,-.75),n.add(r);let a=new x(new at(.09,12,10),pr("#FFD089",2));a.position.set(0,3.1,-1.2),n.add(a),n.add(A(.01,1.2,.01,"#111",0,3.75,-1.2,!1));let l=new He("#FFB66E",9,9,1.4);l.position.set(0,3,-1),l.castShadow=!0,n.add(l),n.add(new he("#FFD8A8","#3A2418",.55));let c=[];for(let d=0;d<40;d++){let h=Ne("#FFE8C0",.05,.6);h.position.set(.5+i()*2.4,.6+i()*2.6,-3+i()*2.6),n.add(h),c.push(h)}n.userData.dust=c};te.pasillo=(n,e)=>{n.background=new j("#1A1036"),n.fog=new fe("#2A1850",.045),sn(n,1600,120,7),mr(n,"#C8A8E8",8,120,{roughness:.9}).position.z=-40;let t=pe(11),i=["#E8667F","#36AEA2","#F2C14E","#4A86C7","#7F6BC4","#F2913A","#5FB04A"];for(let f=0;f<26;f++)for(let p of[-1,1]){let g=-2-f*2.2,E=i[(f*2+(p>0?1:0))%i.length],m=A(.12,2.6,1.3,v("#F4ECD6"),p*2.4,1.3,g);n.add(m);let u=A(.08,2.3,1.05,v(E,{roughness:.6}),p*2.35,1.15,g);n.add(u);let T=new x(new at(.05,8,6),pr("#F2C14E",.6));T.position.set(p*2.29,1.1,g+.35),n.add(T)}let s=new ie,o=new ie;o.position.set(0,0,.55),s.add(o);let r=A(.08,2.3,1.05,v("#F2A8C8",{roughness:.5}),0,1.15,-.525);o.add(r);let a=new x(new at(.05,8,6),pr("#F2C14E",.8));a.position.set(-.06,1.1,-.9),o.add(a);let l=ye(vt(["SARA"],{bg:"#FBF7EC",fg:"#C9361F",size:110,w:400,h:160}),.6,.24);l.position.set(-.06,1.85,-.525),l.rotation.y=-Math.PI/2,o.add(l);let c=ct(.04,2.3,"#FFF0C8",2.2);c.rotation.y=-Math.PI/2,c.position.set(.05,1.15,-.525),s.add(c),s.position.set(2.35,0,-8.6),n.add(s),n.userData.door=o,n.userData.doorPos=[2.35,0,-8.6];for(let f=0;f<14;f++){let p=Ne(["#FFB2E0","#B2D8FF","#FFF2B0"][f%3],.25+t()*.3,.7);p.position.set((t()-.5)*4,.5+t()*3,-1-t()*30),n.add(p)}n.add(new he("#D8C8FF","#4A3070",1));let d=new He("#FFE0F0",14,14,1.4);d.position.set(0,3,-4),n.add(d);let h=new He("#B8C8FF",10,14,1.4);h.position.set(0,3,-12),n.add(h)};te.playaSueno=(n,e)=>{n.fog=new fe("#E8B8E0",.018),Ze(n,-120,600,240,[[0,"#6A4AB8"],[.45,"#C88AD8"],[.75,"#F6B8C8"],[1,"#FFE2D0"]]);let t=Ne("#FFF6E0",16,.9);t.position.set(10,22,-110),t.material.fog=!1,n.add(t);let i=new x(new qt(4,40),new Xe({color:"#FFF6E8",fog:!1}));i.position.set(10,22,-112),n.add(i);let s=mr(n,"#F8EEF2",200,200),o=new x(new ne(400,200),new ue({color:"#B48AE8",roughness:.12,metalness:.35,emissive:"#6A3AA8",emissiveIntensity:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-104),n.add(o),n.userData.sea=o;let r=A(400,.02,.3,v("#FFFFFF",{roughness:.5}),0,.04,-4.1,!1);n.add(r),n.userData.foam=r;let a=pe(4);for(let l=0;l<70;l++){let c=Ne("#FFFFFF",.08+a()*.1,.8);c.position.set((a()-.5)*16,.05,2-a()*6),n.add(c)}for(let l=0;l<4;l++){let c=new ie;c.add(A(.18,2.8,.18,v("#E8A0C0"),0,1.4,0));let d=Ne(["#7FD08A","#F2C14E","#5AC8FF","#FF8AC8"][l],1.6,.8);d.position.y=3,c.add(d),c.position.set([-6,-3.6,4.5,7][l],0,[-2.6,-3.4,-3,-2][l]),n.add(c)}n.add(new he("#FFE0F6","#B88AC8",1.15)),n.add(Be("#FFD8E8",2,[8,14,-6],14,60))};te.baile=(n,e)=>{n.background=new j("#0E0A28"),n.fog=new fe("#1A1240",.03),sn(n,2400,160,3),Ze(n,-100,500,200,[[0,"#0A0820"],[.6,"#2A1A58"],[1,"#6A3A78"]]),mr(n,"#3A2A5A");let t=new x(new qt(3.2,48),new ue({color:"#F4E8F8",roughness:.25,metalness:.2,emissive:"#8A6AB8",emissiveIntensity:.25}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,-1),t.receiveShadow=!0,n.add(t),y4(n,260,[16,12,3]);for(let[a,l]of[[-4.2,-2.4],[4.2,-2.4],[-5.2,-5],[5.2,-5],[0,-6]]){let c=Qa();c.position.set(a,0,l),n.add(c)}let i=pe(9),s=[];for(let a=0;a<22;a++){let l=E4(["#FFB25A","#FF8A6A","#FFD27A"][a%3]);l.position.set((i()-.5)*12,2.6+i()*4,-1-i()*9),l.userData.y0=l.position.y,l.userData.ph=i()*6,n.add(l),s.push(l)}n.userData.farol=s,n.add(new he("#B8A8FF","#2A1A3A",.7));let o=new vn("#FFE2C8",50,20,.6,.6,1.2);o.position.set(0,8,3),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target);let r=new He("#FFB25A",8,12,1.5);r.position.set(0,3.5,-2),n.add(r)};te.estadio=(n,e)=>{n.background=new j("#0A1020"),n.fog=new fe("#18203A",.02),sn(n,800,160,5);let t=le(512,512,d=>{for(let h=0;h<8;h++)d.fillStyle=h%2?"#3E8A3E":"#4A9A46",d.fillRect(0,h*64,512,64);d.strokeStyle="#F4F4F4",d.lineWidth=6,d.strokeRect(20,20,472,472),d.beginPath(),d.moveTo(20,256),d.lineTo(492,256),d.stroke(),d.beginPath(),d.arc(256,256,60,0,7),d.stroke()}),i=new x(new ne(40,40),new ue({map:t,roughness:.9}));i.rotation.x=-Math.PI/2,i.position.z=-14,i.receiveShadow=!0,n.add(i);let s=new ie,o=v("#FFFFFF",{roughness:.4});s.add(A(.12,2.4,.12,o,-3.6,1.2,0),A(.12,2.4,.12,o,3.6,1.2,0),A(7.3,.12,.12,o,0,2.4,0));let r=new x(new ne(7.2,2.4),new Xe({color:"#FFFFFF",transparent:!0,opacity:.18,side:yt}));r.position.set(0,1.2,-1),s.add(r),s.position.set(0,0,-7),n.add(s);for(let d=0;d<4;d++)n.add(A(60,1,2,v(["#2A3A6A","#3A2A5A","#2A3A6A","#3A2A5A"][d]),0,.5+d*1.1,-14-d*2));let a=[],l=pe(2);for(let d=0;d<4;d++)for(let h=0;h<48;h++)a.push([-24+h+l()*.4,1+d*1.1,-14-d*2]);Ds(n,a,{h:1.3,tint:"#C8C8E8",raised:.7});for(let d of[-1,1]){let h=Ne("#FFFFFF",6,.9);h.position.set(d*16,14,-20),n.add(h)}n.add(new he("#D8E0FF","#2A3A2A",1));let c=Be("#FFFFFF",2.6,[6,16,8],14,60);n.add(c)};te.concierto=(n,e)=>{n.background=new j("#0C0820"),n.fog=new fe("#140C2C",.025);let t=A(14,.6,6,v("#2A1E48",{metalness:.3,roughness:.4}),0,.3,-2.5);t.receiveShadow=!0,n.add(t),mr(n,"#140E26").position.y=-.01;let i=ct(14,6,"#3A1E6A",.5);i.position.set(0,3.6,-5.5),n.add(i);let s=pe(4);for(let l=0;l<9;l++){let c=Ne(["#FF5A9A","#5AC8FF","#F2C14E"][l%3],1.2,.9);c.position.set(-6+l*1.5,6,-5),n.add(c);let d=Li(1.2,8,["#FF5A9A","#5AC8FF","#F2C14E"][l%3],.1);d.position.set(-6+l*1.5,3,-4.5),d.rotation.z=(l-4)*.08,n.add(d)}let o=new ie;o.add(A(.03,1.4,.03,v("#2A2A30",{metalness:.6}),0,.7+.6,0));let r=new x(new at(.06,12,10),v("#888",{metalness:.8}));r.position.y=2.05,o.add(r),o.position.set(.5,0,-.6),n.add(o);for(let l=0;l<40;l++){let c=Ne(["#FFF2C0","#B8E0FF","#FFB2E0"][l%3],.18,.8);c.position.set(-7+s()*14,1.2+s()*1.2,2.5+s()*3),n.add(c)}n.add(new he("#B8A8FF","#2A1A3A",.8));let a=new vn("#FFF2D8",70,22,.45,.5,1.2);a.position.set(0,9,4),a.target.position.set(0,.6,-.6),a.castShadow=!0,n.add(a,a.target)};te.gris=(n,e)=>{n.background=new j("#1C1E24"),n.fog=new fe("#262830",.06),mr(n,"#4A4C54"),n.add(A(14,7,.2,v("#5A5C64",{roughness:1}),0,3.5,-4)),n.add(A(.2,7,12,v("#52545C",{roughness:1}),-4.2,3.5,0)),n.add(A(.2,7,12,v("#52545C",{roughness:1}),4.2,3.5,0));let t=ct(1.2,1.4,"#8A94A8",.35);t.position.set(1.8,2.8,-3.88),n.add(t);for(let o of[1.8])n.add(A(.06,1.4,.05,"#3A3C44",o,2.8,-3.86)),n.add(A(1.2,.06,.05,"#3A3C44",o,2.8,-3.86));n.add(new he("#A8B0C8","#2A2A30",.6));let i=new vn("#C8D0E8",28,14,.5,.7,1.3);i.position.set(-1.4,6,1),i.target.position.set(-2.6,0,-2.8),i.castShadow=!0,n.add(i,i.target);let s=new He("#FFD8A0",0,10,1.2);s.position.set(-2,2.4,-1.4),n.add(s),n.userData.warm=s};te.labSueno=(n,e)=>{te.lab(n,e),vf(n,-1.4,-1.6,"#4A86C7");let t=new ie;t.add(A(.12,1.4,.12,v("#3A3A44"),0,.7,0)),t.add(A(1,.7,.1,v("#20242E"),0,1.7,0));let i=ct(.9,.6,"#7FD08A",.6);i.position.set(0,1.7,.06),t.add(i),t.position.set(1,0,-2.4),t.rotation.y=-.4,n.add(t),n.userData.mon=i};var nl=(n,e,t=200,i=200,s={})=>{let o=new x(new ne(t,i),v(e,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},Lf=(n,e=1.6)=>new ue({color:n,emissive:n,emissiveIntensity:e}),A4=(n="#8C8A84",e=3)=>{let t=le(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let s=pe(e);for(let o=0;o<900;o++)i.fillStyle=`rgba(${s()<.5?"255,255,255":"0,0,0"},${s()*.07})`,i.fillRect(s()*512,s()*512,2+s()*6,2+s()*6);i.strokeStyle="rgba(0,0,0,.18)",i.lineWidth=3;for(let o=128;o<512;o+=128)i.beginPath(),i.moveTo(0,o),i.lineTo(512,o),i.stroke();for(let o=0;o<5;o++){i.strokeStyle="rgba(40,30,20,.12)",i.lineWidth=8,i.beginPath();let r=s()*512;i.moveTo(r,0),i.lineTo(r+(s()-.5)*30,140+s()*300),i.stroke()}});return t.wrapS=t.wrapT=zt,t},Hs=(n,e,t,i,s,o,r,a=3)=>{let l=A4(r);l.repeat.set(Math.max(1,Math.max(n,t)/a),Math.max(1,e/a));let c=new x(new wn(n,e,t),new ue({map:l,roughness:.95}));return c.position.set(i,s,o),c.receiveShadow=!0,c.castShadow=!0,c};function T4(n="#B8B4A8"){let e=new ie,t=new x(new Ve(.09,.09,.22,18),v(n,{metalness:.6,roughness:.35}));t.position.y=.11,t.castShadow=!0,e.add(t);let i=new x(new Ve(.092,.092,.12,18,1,!0),new ue({map:le(256,64,s=>{s.fillStyle="#7A8A3A",s.fillRect(0,0,256,64),s.fillStyle="#F4E8C8",s.font="800 30px Inter",s.textAlign="center",s.fillText("JUD\xCDAS \xB7 1987",128,44)}),roughness:.7}));return i.position.y=.11,e.add(i),e}function v4(){let n=new ie;n.add(A(1,.8,.6,v("#4A6A4A",{roughness:.6,metalness:.3}),0,.4,0)),n.add(A(.3,.3,.02,v("#222"),-.25,.5,.31));let e=new x(new at(.04,10,8),Lf("#5AE05A",2.5));e.position.set(.3,.62,.31),n.add(e);for(let t=0;t<5;t++)n.add(A(.02,.4,.02,v("#2A3A2A"),.05+t*.06,.4,.31));return n.userData.led=e,n}function M4(){let n=new ie;n.add(A(.36,.5,.08,v("#3A3C3A",{metalness:.5}),0,0,0));let e=new ie;e.position.set(0,0,.06),n.add(e);let t=A(.05,.4,.05,v("#9A9A9A",{metalness:.8,roughness:.3}),0,.2,0);e.add(t);let i=new x(new at(.07,14,10),v("#D8251A",{roughness:.3}));return i.position.y=.42,e.add(i),e.rotation.x=-.5,n.userData.piv=e,n.userData.knob=i,n}function xf(){let n=new ie;n.add(A(8,2.4,2.5,v("#F2B830",{roughness:.5}),0,1.6,0)),n.add(A(8.02,.25,2.52,v("#2A2A2A"),0,.9,0));for(let t=0;t<7;t++)for(let i of[-1,1])n.add(A(.85,.7,.02,v("#9AC8E8",{metalness:.4,roughness:.15}),-3.3+t*1.05,2.1,i*1.26));for(let t of[-2.6,2.6])for(let i of[-1,1]){let s=new x(new Ve(.45,.45,.3,16),v("#1A1A1A"));s.rotation.x=Math.PI/2,s.position.set(t,.45,i*1.2),n.add(s)}let e=Ne("#FFF2C0",.5,.9);return e.position.set(4.02,1.1,.8),n.add(e),n}function Hf(n,e,t={}){let i=vt(n,{bg:"#3A4A2A",fg:"#F4E8C8",size:90,w:1100,h:260,...t});return ye(i,e,e*(t.h||260)/(t.w||1100))}te.bunker=(n,e)=>{let t=!!e.dark,i=!!e.open;n.background=new j("#0E0F10"),n.fog=new fe(t?"#050608":"#2A2A28",t?.08:.045);let s=Hs(12,.2,10,0,-.1,-.5,"#6E6C66",2.5);n.add(s),n.add(Hs(12,4,.3,0,2,-3.55,"#8C8A84")),n.add(Hs(.3,4,10,-4.2,2,-.5,"#84827C")),n.add(Hs(.3,4,10,4.2,2,-.5,"#84827C")),n.add(Hs(12,.3,10,0,3.6,-.5,"#7A7872"));for(let R of[-2.4,0,2.4])n.add(A(.25,.3,10,v("#6A6862"),R,3.35,-.5));let o=new ie;o.add(A(2,.2,.3,v("#5A5E5A",{metalness:.6,roughness:.4}),0,2.5,0),A(.2,2.6,.3,v("#5A5E5A",{metalness:.6,roughness:.4}),-.95,1.25,0),A(.2,2.6,.3,v("#5A5E5A",{metalness:.6,roughness:.4}),.95,1.25,0)),o.position.set(0,0,-3.36),n.add(o);let r=new ie;r.position.set(-.85,0,-3.3),n.add(r);let a=v("#6E7670",{metalness:.7,roughness:.35}),l=A(1.7,2.4,.16,a,.85,1.2,0);r.add(l);for(let R of[.5,1.9])r.add(A(1.6,.08,.04,v("#5A605C",{metalness:.7}),.85,R,.1));let c=new x(new jt(.26,.035,8,28),v("#B8241A",{metalness:.4,roughness:.4}));c.position.set(.85,1.25,.14),r.add(c);for(let R=0;R<3;R++){let P=A(.5,.03,.03,v("#B8241A"),.85,1.25,.14);P.rotation.z=R*Math.PI/3,r.add(P)}r.rotation.y=i?-1.45:0,n.userData.door=r,n.userData.wheel=c;let d=M4();d.position.set(1.55,1.45,-3.36),n.add(d),n.userData.lever=d.userData.piv,n.userData.leverKnob=d.userData.knob;let h=ye(vt(["\xA1NO TOCAR!"],{bg:"#F2C14E",fg:"#2A2A34",size:80,w:500,h:130}),.5,.13);h.position.set(1.55,1.82,-3.38),n.add(h);let f=R=>{let P=new ie,b=v("#4A5450",{metalness:.6,roughness:.4});for(let S of[-.45,.45])for(let L of[-1,1])P.add(A(.06,2.3,.06,b,S,1.15,L));for(let S of[.45,1.6])P.add(A(.96,.06,2.1,b,0,S,0)),P.add(A(.86,.14,1.96,v("#7A8A6A",{roughness:1}),0,S+.1,0)),P.add(A(.5,.1,.3,v("#D8D2C0"),0,S+.21,-.8));return P.position.set(R,0,-1.1),P};n.add(f(-3.3)),n.add(f(3.3));let p=new ie;for(let R of[.9,1.5])p.add(A(1.4,.05,.35,v("#5A4A3A"),0,R,0));for(let R of[-.7,.7])p.add(A(.05,1.6,.35,v("#5A4A3A"),R,.8,0));p.position.set(-2,0,-3.2),n.add(p);let g=[];for(let R=0;R<6;R++){let P=T4();P.position.set(-2.5+R%3*.26,R<3?.93:1.53,-3.2),p.parent.add(P),g.push(P)}n.userData.cans=g;let E=v4();E.position.set(2.6,0,-3),n.add(E),n.userData.gen=E.userData.led;let m=new ie;m.add(A(.06,.7,.9,v("#3A3C3A",{metalness:.5}),0,0,0));for(let R=0;R<6;R++)m.add(A(.08,.04,.8,v("#5A5C5A",{metalness:.6}),.02,-.28+R*.11,0));if(m.position.set(-4.02,2.75,-1.1),n.add(m),e.mesa!==!1){n.add(A(1.4,.06,.8,v("#5A4632"),0,.75,.3));for(let R of[-.6,.6])for(let P of[-.32,.32])n.add(A(.05,.75,.05,v("#3A2E22"),R,.375,.3+P))}if(e.museo){let R=Hf(["MUSEO DE LA GUERRA FR\xCDA"],2.4,{size:80});R.position.set(-2,2.6,-3.38),n.add(R)}let u=ye(le(360,480,R=>{R.fillStyle="#E8D8A0",R.fillRect(0,0,360,480),R.fillStyle="#7A2A1A",R.font="900 46px Fraunces",R.textAlign="center",R.fillText("REFUGIO",180,70),R.fillStyle="#3A3A2A",R.fillRect(80,140,200,140),R.fillStyle="#E8D8A0",R.beginPath(),R.moveTo(60,150),R.lineTo(180,90),R.lineTo(300,150),R.fill(),R.fillStyle="#7A2A1A",R.font="700 30px Inter",R.fillText("1962",180,340)}),.5,.66);u.position.set(2.6,2.3,-3.38),n.add(u);let T=[];for(let R of[-1.6,1.6]){let P=new x(new at(.09,12,10),Lf("#FFD089",t?0:2.2));P.position.set(R,3.1,-.6),n.add(P),T.push(P),n.add(A(.22,.02,.22,v("#333"),R,3.2,-.6,!1))}let M=[];if(!t)for(let R of[-1.6,1.6]){let P=new He("#FFC27A",11,10,1.4);P.position.set(R,2.9,-.4),P.castShadow=R<0,n.add(P),M.push(P)}let y=new he(t?"#3A4A6A":"#E8DCC8",t?"#0A0A0E":"#3A3430",t?.12:.55);if(n.add(y),n.userData.lights=M,n.userData.bulbs=T,n.userData.hemi=y,i){let R=ct(1.7,2.4,"#FFF4D8",3.2);R.position.set(0,1.2,-3.5),n.add(R);let P=Li(2.2,8,"#FFE8B8",.3);P.position.set(0,1.4,-.6),P.rotation.set(-1.25,0,0),n.add(P);let b=new vn("#FFF0D0",60,14,.6,.6,1.2);b.position.set(0,2.2,-3.6),b.target.position.set(0,0,1.5),b.castShadow=!0,n.add(b,b.target),n.userData.sunObjs=[R,P,b]}let D=pe(5),C=[];for(let R=0;R<26;R++){let P=Ne("#FFE8C0",.04,t?.2:.5);P.position.set((D()-.5)*6,.5+D()*2.6,-3+D()*4),n.add(P),C.push(P)}n.userData.dust=C};te.bosqueBunker=(n,e)=>{let t=!!e.storm;n.fog=new fe(t?"#1A1E28":"#C8D0B8",t?.045:.022),Ze(n,-100,500,200,t?[[0,"#05070C"],[.6,"#1A2030"],[1,"#2A3040"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),nl(n,t?"#2A3A24":"#6E8A48");let i=pe(14);for(let a=0;a<30;a++){let l=(i()-.5)*34,c=-3-i()*24;Math.abs(l)<4&&c>-9||pt(n,l,c,1.2+i()*.8,t?["#1E2E1E","#24381F","#2E4628","#3A4A2A"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],a)}let s=new x(new at(3.2,24,12,0,Math.PI*2,0,Math.PI/2),v(t?"#3A4A30":"#6E8A50",{roughness:1}));s.scale.set(1.3,.7,1),s.position.set(0,0,-6.5),n.add(s),n.add(Hs(3.2,2.6,.8,0,1.3,-4,"#8C8A84")),n.add(A(1.5,2,.1,v("#5E6660",{metalness:.6,roughness:.4}),0,1,-3.56));let o=Hf(["MUSEO DE LA GUERRA FR\xCDA"],3,{size:84});o.position.set(0,2.95,-3.55),n.add(o);let r=xf();if(r.position.set(e.busX??6.5,0,-1.4),r.rotation.y=Math.PI,n.add(r),n.userData.bus=r,t){n.add(new he("#6A7A9A","#1A1E1A",.75));let a=new he("#DDE6FF","#5A6070",0);n.add(a),n.userData.flash=a;let l=Be("#7A8AB8",.5,[-8,14,8],14,60);n.add(l);let c=[],d=new Xe({color:"#AFC4E8",transparent:!0,opacity:.45});for(let h=0;h<260;h++){let f=new x(new wn(.012,.45,.012),d);f.userData.p=[(i()-.5)*16,i()*8,4-i()*14,i()],n.add(f),c.push(f)}n.userData.rain=h=>c.forEach(f=>{let[p,g,E,m]=f.userData.p;f.position.set(p+(h*1.2+m)%1*-.3,7-(g+h*14)%8,E),f.rotation.z=.12})}else n.add(new he("#E9EEFF","#5A6A4A",.95)),n.add(Be("#FFD29A",2.6,[-12,16,10],16,70))};te.puente=(n,e)=>{let t=!!e.normal;n.fog=new fe("#C8D8E0",t?.02:.012),Ze(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),n.add(new he("#E9EEFF","#5A6A4A",1)),n.add(Be("#FFE2B0",2.6,[-10,18,12],16,80));let i=pe(21),s=["#2E4F2C","#3B6636","#55813F","#A9B65A"];if(t){nl(n,"#6E8A48");let l=new x(new ne(3.4,60),v("#5A8AB0",{roughness:.15,metalness:.3}));l.rotation.x=-Math.PI/2,l.position.set(0,.02,-10),n.add(l),n.add(A(1.4,.14,5,v("#8E6242"),0,.35,0));for(let c of[-1,1]){n.add(A(.08,.5,5,v("#6A4630"),c*.66,.65,0));for(let d=0;d<5;d++)n.add(A(.1,.6,.1,v("#6A4630"),c*.66,.3,-2+d))}for(let c=0;c<16;c++)pt(n,(i()<.5?-1:1)*(4+i()*10),-2-i()*20,1.2+i()*.6,s,c);n.userData.y=.42;return}for(let l of[-1,1]){let c=Hs(20,40,30,l*16,-20,-6,"#8A7A62",6);n.add(c),nl(n,"#6E8A48",20,30).position.set(l*16,.01,-6);for(let h=0;h<8;h++)pt(n,l*(8+i()*10),-4-i()*18,1.2+i()*.6,s,h+(l>0?9:0))}let o=new x(new ne(14,200),new ue({color:"#4A8AB0",roughness:.2,metalness:.3,emissive:"#1A3A50",emissiveIntensity:.3}));o.rotation.x=-Math.PI/2,o.position.set(0,-38,-40),n.add(o);for(let l=0;l<8;l++){let c=new x(new zn(1.5+i()*2),v("#7A6A52"));c.position.set((i()-.5)*10,-38,-10-i()*60),n.add(c)}let r=l=>-.55*(1-(l/6)**2);n.userData.sag=r;let a=v("#9A7448",{roughness:.9});for(let l=0;l<=40;l++){let c=-6+l*.3,d=A(.22,.05,1.1,a,c,r(c),0);d.rotation.z=Math.atan(.55*2*c/36),n.add(d)}for(let l of[-1,1]){let c=[];for(let h=0;h<=24;h++){let f=-6+h*.5;c.push(new I(f,r(f)+1,l*.55))}let d=new x(new es(new Ii(c),60,.025,6),v("#C8B088"));n.add(d);for(let h=0;h<=24;h+=2){let f=-6+h*.5;n.add(A(.015,1,.015,v("#C8B088"),f,r(f)+.5,l*.55))}for(let h of[-6.1,6.1])n.add(A(.18,1.6,.18,v("#6A4630"),h,.8,l*.55))}n.userData.y=0};te.marte=(n,e)=>{n.background=new j("#10141A"),n.fog=new fe("#1A2028",.05);let t=new x(new Ve(2.4,2.4,30,28,1,!0),new ue({color:"#C8CCD0",side:an,roughness:.6,metalness:.2}));t.rotation.x=Math.PI/2,t.position.set(0,1.9,-10),n.add(t),n.add(A(3.6,.1,30,v("#6A707A",{metalness:.4}),0,0,-10));for(let o=0;o<10;o++){let r=new x(new jt(2.38,.05,6,28),v("#8A9098",{metalness:.6}));r.position.set(0,1.9,2-o*3),n.add(r);let a=ct(1,.2,"#DDEEFF",1.6);a.rotation.x=Math.PI/2,a.position.set(0,4.2,1-o*3),n.add(a)}for(let o of[-1,1])for(let r=0;r<4;r++){n.add(A(.6,.5,1.8,v("#7A8A9A"),o*1.5,.45,-1-r*3)),n.add(A(.05,.6,.5,v("#2A3A4A"),o*1.75,1.6,-r*3));let a=ct(.5,.32,["#7FD08A","#5AC8FF"][r%2],.6);a.rotation.y=-o*Math.PI/2,a.position.set(o*1.72,1.6,-r*3),n.add(a)}let i=ye(vt(["MARS-500 \xB7 MOSC\xDA"],{bg:"#2A3A6A",fg:"#FFFFFF",size:80,w:900,h:150}),2,.33);i.position.set(0,3,-6),n.add(i),n.add(new he("#E8F0FF","#4A505A",.9));let s=new He("#E8F0FF",12,12,1.4);s.position.set(0,3,0),n.add(s)};te.biosfera=(n,e)=>{n.fog=new fe("#F2D8B0",.012),Ze(n,-200,700,260,[[0,"#5F96C8"],[.6,"#F0C890"],[1,"#FFE2B8"]]),nl(n,"#D8B07A");let t=pe(31);for(let l=0;l<8;l++){let c=new x(new Yt(8+t()*8,6+t()*6,6),v("#C88A5A",{roughness:1}));c.position.set(-60+l*18,0,-70-t()*30),n.add(c)}for(let l=0;l<9;l++){let c=new ie;c.add(A(.3,1.6+t(),.3,v("#4A8A4A"),0,.8,0)),c.position.set((t()-.5)*20,0,1-t()*6),Math.abs(c.position.x)>3&&n.add(c)}let i=new ue({color:"#CFE8F0",transparent:!0,opacity:.32,roughness:.05,metalness:.5,side:yt}),s=new Xe({color:"#F4F4F0",wireframe:!0}),o=(l,c,d)=>{let h=new Yt(l,l*1.1,4,4);for(let f of[i,s]){let p=new x(h,f);p.rotation.y=Math.PI/4,p.position.set(c,l*.55,d),n.add(p)}};o(5,-3,-12),o(3.4,5,-10);let r=new at(3.6,20,10,0,Math.PI*2,0,Math.PI/2);for(let l of[i,s]){let c=new x(r,l);c.position.set(11,0,-14),n.add(c)}for(let l=0;l<10;l++)pt(n,-6+t()*6,-10-t()*4,.7+t()*.5,["#2E5F2C","#3B7636","#55913F","#A9C65A"],50+l);let a=ye(vt(["BIOSFERA 2 \xB7 ARIZONA"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:1e3,h:150}),2.4,.36);a.position.set(-1,4.6,-6),n.add(a),n.userData.tag=a,n.add(new he("#FFF0DC","#B08A6A",1.05)),n.add(Be("#FFD29A",3,[-14,16,10],20,70))};te.noria=(n,e)=>{te.parque(n,{dusk:!0});let t=new ie,i=v("#E8E2D2",{metalness:.4,roughness:.4}),s=new x(new jt(5,.08,8,60),i);t.add(s);let o=s.clone();o.scale.setScalar(.7),t.add(o);for(let a=0;a<12;a++){let l=A(10,.06,.06,i,0,0,0);l.rotation.z=a*Math.PI/12,t.add(l)}let r=[];for(let a=0;a<12;a++){let l=a*Math.PI/6,c=new ie;c.add(A(.7,.6,.6,v(["#E8667F","#F2C14E","#4A86C7","#36AEA2"][a%4]),0,-.35,0)),c.position.set(Math.cos(l)*5,Math.sin(l)*5,0),t.add(c),r.push(c);let d=Ne("#FFE2A8",.6,.8);d.position.set(Math.cos(l)*5,Math.sin(l)*5,.1),t.add(d)}t.position.set(2.5,6.2,-9),n.add(t);for(let a of[-1,1]){let l=A(.2,7.5,.2,i,2.5+a*1.8,3.2,-9);l.rotation.z=a*.25,n.add(l)}n.userData.wheel=t,n.userData.cabs=r};var gr=(n,e=1.6)=>new ue({color:n,emissive:n,emissiveIntensity:e}),Zn=(n="#A8ACB0")=>v(n,{metalness:.75,roughness:.32}),il=(n="#9EA2A6")=>{let e=le(256,256,t=>{t.fillStyle=n,t.fillRect(0,0,256,256);let i=pe(7);for(let s=0;s<500;s++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},${i()*.06})`,t.fillRect(0,i()*256,256,1+i()*2)});return new ue({map:e,metalness:.7,roughness:.35})},Bf=(n,e,t,i="#1A1C20",s="#FF5A3A",o=150)=>ye(vt([n],{bg:i,fg:s,size:o,w:300,h:200}),e,t);function Uf(n=7){let e=document.createElement("canvas");e.width=256,e.height=160;let t=e.getContext("2d"),i=new qn(e);i.colorSpace=Ot;let s=(r,a="")=>{t.fillStyle="#0C0D10",t.fillRect(0,0,256,160),t.fillStyle="#FF6A3A",t.font="700 110px 'IBM Plex Mono'",t.textAlign="center",t.fillText(String(r),150,122),a&&(t.font="700 70px Inter",t.fillText(a,50,110)),i.needsUpdate=!0};s(n);let o=new x(new ne(.5,.31),new Xe({map:i,toneMapped:!1}));return o.userData.set=s,o}function S4(){let n=new ie;n.add(A(.36,.9,.03,Zn("#8E9296"),0,0,0));let e=[];["12","11","10","9","8","7","6","5","4","3","2","1","0","\u25C0\u25B6"].forEach((r,a)=>{let l=new x(new Ve(.04,.04,.02,16),gr("#F4E8C8",.15));l.rotation.x=Math.PI/2;let c=a%2,d=Math.floor(a/2);l.position.set(-.07+c*.14,.3-d*.085,.025),n.add(l);let h=ye(vt([r],{bg:"rgba(0,0,0,0)",fg:"#1A1A1A",size:120,w:200,h:160}),.055,.044);h.position.set(-.07+c*.14,.3-d*.085,.037),n.add(h),e.push(l)});let i=new x(new Ve(.05,.05,.025,16),gr("#F2C14E",.3));i.rotation.x=Math.PI/2,i.position.set(0,-.33,.025),n.add(i);let s=ye(vt(["\u{1F514}"],{bg:"rgba(0,0,0,0)",fg:"#2A2A34",size:120,w:200,h:160}),.06,.048);s.position.set(0,-.33,.04),n.add(s);let o=new ie;for(let r=0;r<5;r++)o.add(A(.16,.012,.01,v("#2A2A2A"),0,-.03*r,.02));return o.position.set(0,-.18,0),n.add(o),n.userData.btns=e,n.userData.alarm=i,n}te.ascensor=(n,e)=>{n.background=new j("#08090C"),n.fog=new fe("#08090C",.03);let t=1.2,i=-1.6,s=2.8,o=il("#A4A8AC"),r=A(2.6,.1,2.4,v("#3A3634",{roughness:.8}),0,-.05,-.4);r.receiveShadow=!0,n.add(r);let a=new x(new ne(2.4,2),new ue({map:(()=>{let C=le(256,256,R=>{R.fillStyle="#4A4440",R.fillRect(0,0,256,256),R.strokeStyle="#3A3430",R.lineWidth=3;for(let P=0;P<256;P+=32)R.beginPath(),R.moveTo(P,0),R.lineTo(P,256),R.stroke(),R.beginPath(),R.moveTo(0,P),R.lineTo(256,P),R.stroke()});return C.wrapS=C.wrapT=zt,C.repeat.set(3,3),C})(),roughness:.7}));a.rotation.x=-Math.PI/2,a.position.set(0,.005,-.6),a.receiveShadow=!0,n.add(a),n.add(A(.08,s,2.4,o,-t-.04,s/2,-.4)),n.add(A(.08,s,2.4,o,t+.04,s/2,-.4)),n.add(A(2.6,.08,2.4,v("#5A5E62",{metalness:.4,roughness:.5}),0,s+.04,-.4)),n.add(A(.65,s,.08,o,-t+.325-.02,s/2,i)),n.add(A(.65,s,.08,o,t-.325+.02,s/2,i)),n.add(A(1.2,s-2.2,.08,o,0,2.2+(s-2.2)/2,i));let l=Zn("#B4B8BC"),c=A(.56,2.2,.04,l,-.28,1.1,i+.03),d=A(.56,2.2,.04,l,.28,1.1,i+.03);n.add(c,d),n.add(A(.01,2.2,.045,v("#555"),0,1.1,i+.04));let h=A(1.1,2.2,.02,v("#050505"),0,1.1,i-.02);n.add(h),n.userData.doors=C=>{c.position.x=-.28-.55*C,d.position.x=.28+.55*C};let f=Uf(e.piso??7);f.position.set(0,2.5,i+.05),n.add(f),n.userData.display=f;let p=S4();p.position.set(.85,1.25,i+.05),n.add(p),n.userData.botonera=p;for(let C of[-1,1])n.add(A(.04,.04,1.8,Zn("#C8CCD0"),C*(t-.06),.95,-.5));let g=new x(new ne(1.5,1.5),new ue({color:"#C8D4DC",metalness:.9,roughness:.08,emissive:"#22303A",emissiveIntensity:.35}));g.rotation.y=Math.PI/2,g.position.set(-t+.005,1.55,-.6),n.add(g),n.userData.mirror=g,n.add(A(.02,1.56,1.56,v("#6A6E72",{metalness:.6}),-t+.001,1.55,-.6));let E=ye(vt(["M\xC1X. 6 PERSONAS \xB7 450 KG"],{bg:"#2A2C30",fg:"#D8DCE0",size:44,w:600,h:90}),.5,.075);E.position.set(.85,1.82,i+.05),n.add(E);let m=ct(1.6,.9,"#FFF6E8",1.6);m.rotation.x=Math.PI/2,m.position.set(0,s-.01,-.5),n.add(m);let u=new He("#FFF4E4",10,7,1.4);u.position.set(0,s-.3,-.3),u.castShadow=!0,n.add(u);let T=new x(new wn(.3,.06,.14),gr("#FFB040",0));T.position.set(-.7,s-.05,-1.3),n.add(T);let M=new He("#FFA840",0,6,1.4);M.position.set(-.6,s-.4,-1),n.add(M);let y=new he("#E8ECF0","#3A3634",.5);n.add(y);let D=new He("#FFE8C8",0,8,1.6);D.position.set(0,1.8,2.4),n.add(D),n.userData.luz=(C,R=0)=>{let P=Math.max(0,Math.min(1,C))*(1-R);m.material.emissiveIntensity=1.6*P,u.intensity=10*P,T.material.emissiveIntensity=2.4*(1-P),M.intensity=9*(1-P),y.intensity=.14+.36*P,y.color.set(P>.5?"#E8ECF0":"#FFC890"),D.intensity=3.2*(1-P)},n.userData.luz(e.luz??1)};te.rellano=(n,e)=>{let t=!!e.night;n.background=new j("#14120F"),n.fog=new fe("#2A2620",.035),n.add(un(14,10,e.portal?"#D8D0C0":"#B8A890",e.portal?"#C8C0B0":"#A89880",8));let i=e.portal?"#E8E0D0":"#D8C8A8";n.add(A(6.38,3.4,.3,v(i),-3.81,1.7,-3.2)),n.add(A(6.38,3.4,.3,v(i),3.81,1.7,-3.2)),n.add(A(1.24,1.2,.3,v(i),0,2.8,-3.2)),n.add(A(.3,3.4,10,v(i),-5,1.7,0)),n.add(A(.3,3.4,10,v(i),5,1.7,0)),n.add(A(14,.2,10,v("#F0EAE0"),0,3.4,0));for(let E of[-1,1])n.add(A(6.3,.9,.02,v(e.portal?"#8A6A4A":"#9A7A5A"),E*3.85,.45,-3.04));n.add(A(1.5,.12,.1,Zn("#9EA2A6"),0,2.26,-3.02));for(let E of[-1,1])n.add(A(.12,2.3,.1,Zn("#9EA2A6"),E*.69,1.13,-3.02));let s=new ie;s.add(A(1.3,.05,1.6,v("#4A4440"),0,0,-.8)),s.add(A(1.3,2.2,.05,il(),0,1.1,-1.6));for(let E of[-1,1])s.add(A(.05,2.2,1.6,il(),E*.65,1.1,-.8));let o=ct(1.1,1.2,"#FFF6E8",1.8);o.rotation.x=Math.PI/2,o.position.set(0,2.18,-.8),s.add(o),s.position.set(0,0,-3.05),n.add(s);let r=new He("#FFF4E4",0,5,1.4);r.position.set(0,1.8,-3.6),n.add(r);let a=Zn("#B4B8BC"),l=A(.62,2.2,.05,a,-.31,1.1,-3),c=A(.62,2.2,.05,a,.31,1.1,-3);n.add(l,c),n.userData.doors=E=>{l.position.x=-.31-.6*E,c.position.x=.31+.6*E,r.intensity=8*E},n.userData.doors(e.open||0);let d=Uf(e.piso??8);d.scale.setScalar(.8),d.position.set(0,2.55,-3.02),n.add(d),n.userData.display=d;let h=A(.1,.2,.03,Zn(),.95,1.2,-3.03);n.add(h);let f=new x(new at(.03,10,8),gr("#FFB040",1));f.position.set(.95,1.2,-3),n.add(f);let p=Bf(String(e.piso??8),.45,.3,"#2A2A34","#F2C14E");if(p.position.set(1.5,2.2,-3.03),n.add(p),e.portal){let E=new ie;for(let u=0;u<12;u++)E.add(A(.36,.26,.04,v("#8E6242"),-.6+u%4*.4,-Math.floor(u/4)*.3,0)),E.add(A(.2,.02,.02,v("#2A2A2A"),-.6+u%4*.4,-Math.floor(u/4)*.3+.05,.03));E.position.set(-3,1.9,-3.03),n.add(E),n.add(A(.04,2.6,2,v("#9FC8E8",{transparent:!0,opacity:.35,metalness:.3,roughness:.1}),4.84,1.3,.5));let m=ye(vt(["PORTAL"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:400,h:120}),.8,.24);m.position.set(-3,2.6,-3.03),n.add(m)}else for(let[E,m]of[[-3.2,"A"],[3.2,"B"]]){n.add(A(1,2.2,.06,v("#6B4A33"),E,1.1,-3.02));let u=ye(vt([String(e.piso??8)+"\xBA"+m],{bg:"#C8A858",fg:"#2A2A34",size:70,w:240,h:110}),.3,.14);u.position.set(E,1.85,-2.98),n.add(u);let T=new x(new at(.04,10,8),Zn("#D8B860"));T.position.set(E+.38,1.05,-2.96),n.add(T)}let g=[];for(let E of[-2.5,2.5]){let m=new x(new at(.16,14,10),gr("#FFE8C0",t?1.4:2));m.position.set(E,3.15,-1),n.add(m),g.push(m);let u=new He("#FFE0B0",t?6:9,9,1.4);u.position.set(E,2.9,-.8),u.castShadow=E<0,n.add(u)}n.add(new he("#F4ECE0","#4A4034",t?.35:.6))};var ss=3;te.hueco=(n,e)=>{n.background=new j("#05060C"),n.fog=new fe("#0A0C18",.02),Ze(n,-120,500,260,[[0,"#04050C"],[.6,"#0E1230"],[1,"#2A2450"]]),sn(n,1600,220,3),kn(n,-60,300,50,["#0C0E1E","#12142A","#181A34"],!0,6);let t=13*ss,i=v("#3A3A42",{roughness:.95});n.add(A(4.4,t+2,.3,i,0,t/2,-2.2));for(let g of[-1,1])n.add(A(.3,t+2,3.2,i,g*2.2,t/2,-.8));for(let g=0;g<=13;g++){let E=g*ss;if(n.add(A(4.1,.14,.1,v("#6A6A74"),0,E-.07,-2.02)),g===0&&n.add(A(4.1,.25,3.2,v("#5A5A64"),0,-.12,-.8)),g<=12){let m=ye(vt([g===0?"BAJO":"PISO "+g],{bg:"#F2C14E",fg:"#2A2A34",size:70,w:420,h:110}),.9,.24);m.position.set(-1.55,E+2.5,-2.03),n.add(m)}}for(let g of[-1,1])n.add(A(.08,t,.08,Zn("#7A7E84"),g*1.75,t/2,-1.6));let s=new ie,o=il("#A4A8AC");s.add(A(2.6,.12,2.2,v("#3A3634"),0,0,0)),s.add(A(2.6,.1,2.2,v("#5A5E62",{metalness:.4}),0,2.85,0));for(let g of[-1,1])s.add(A(.08,2.8,2.2,o,g*1.3,1.4,0));s.add(A(2.6,2.8,.08,o,0,1.4,-1.1));let r=ct(1.6,1,"#FFF6E8",1.6);r.rotation.x=Math.PI/2,r.position.set(0,2.79,0),s.add(r);let a=new He("#FFF4E4",8,5,1.4);a.position.set(0,2.4,.3),s.add(a);let l=new He("#FFA840",0,5,1.4);l.position.set(0,2.4,.3),s.add(l),s.add(A(.4,.3,.4,v("#2A2A2E",{metalness:.6}),0,3.05,0));for(let g of[-1,1]){let E=A(.18,.3,.18,v("#C9361F",{metalness:.4}),g*1.6,.25,-.5);s.add(E)}s.position.set(0,0,-.6),n.add(s),n.userData.cab=s,n.userData.cabLuz=g=>{r.material.emissiveIntensity=1.6*g,a.intensity=8*g,l.intensity=7*(1-g)};let c=new x(new Ve(.6,.6,.3,24),Zn("#6A6E74"));c.rotation.x=Math.PI/2,c.position.set(.6,t+.3,-1.4),n.add(c);let d=[];for(let g=0;g<4;g++){let E=new x(new Ve(.018,.018,1,6),Zn("#2A2C30"));n.add(E),d.push([E,-.09+g*.06])}let h=A(.7,1.6,.3,v("#4A4C52",{metalness:.5}),1.25,0,-1.8);n.add(h);let f=new x(new Ve(.03,.03,1,6),Zn("#2A2C30"));n.add(f),n.userData.setCab=(g,E=0)=>{s.position.y=g;let m=g+3.2;d.forEach(([M,y])=>{let D=Math.max(.01,(t-m)*(1-E));M.scale.y=D,M.position.set(y,t-D/2,-.6)});let u=t-4-g*.9%(t-6);h.position.y=Math.max(1,t-2-g);let T=t-h.position.y-.8;f.scale.y=Math.max(.01,T),f.position.set(1.25,t-T/2,-1.8)},n.userData.setCab(e.y??7.5*ss);for(let g=0;g<=12;g+=2){let E=new He("#8A9ACA",2.2,8,1.6);E.position.set(-1.5,g*ss+2.2,.4),n.add(E)}n.add(new he("#6A78A8","#101018",.5));let p=pe(12);for(let g=0;g<13;g++)for(let E of[-1,1])for(let m=0;m<2;m++){let u=p()<.55,T=ct(.8,1,u?"#FFD890":"#1A1C2A",u?1.2:.2);T.position.set(E*(3.2+m*1.6),g*ss+1.6,-.6),n.add(T),n.add(A(1.4,ss,.2,v("#2A2A34"),E*(3.2+m*1.6),g*ss+ss/2,-.75))}e.fuegos&&(n.userData.fuegos=!0)};te.feria=(n,e)=>{n.background=new j("#2A2018"),n.fog=new fe("#6A5A44",.03),n.add(un(40,30,"#8A7258","#7E6850",14));for(let l=-3;l<=3;l++){n.add(A(.25,12,.25,v("#4A4A4E",{metalness:.5}),l*4,6,-9));let c=new x(new jt(2,.1,6,24,Math.PI),v("#4A4A4E",{metalness:.5}));c.position.set(l*4+2,12,-9),n.add(c)}for(let l=0;l<8;l++){let c=ct(3.6,4,"#FFF0D0",.55);c.position.set(-14+l*4,7,-9.15),n.add(c)}let t=["#C9361F","#F4F0E4","#2A4A8A"];for(let l=0;l<9;l++)n.add(A(.6,.4,.02,v(t[l%3]),-8+l*2,9.5,-6));let i=v("#6A4A30",{roughness:.8});for(let l of[-1,1])n.add(A(.25,9,.25,i,l*1.4,4.5,-3));n.add(A(3.2,.3,.4,i,0,9,-3));for(let l=1;l<9;l+=1.5)for(let c of[-1,1]){let d=A(.08,2.1,.08,i,c*1.4,l,-3.2);d.rotation.z=c*.7,n.add(d)}let s=new x(new Ve(.4,.4,.15,18),v("#3A3A3E",{metalness:.6}));s.rotation.x=Math.PI/2,s.position.set(0,9.3,-3),n.add(s);let o=new ie;o.add(A(2.4,.15,1.8,v("#8A6A44"),0,0,0));for(let l of[-1,1])o.add(A(.08,1,.08,i,l*1.1,.5,.8));o.add(A(2.3,.06,.06,i,0,1,.8));for(let l of[-1,1]){let c=A(.16,.2,.16,v("#3A3A3E",{metalness:.6}),l*1.3,.05,0);o.add(c)}o.position.set(0,5,-3),n.add(o),n.userData.plat=o;let r=new x(new Ve(.03,.03,1,6),v("#C8A870"));n.add(r),n.userData.rope=r,n.userData.setPlat=(l,c=0)=>{o.position.y=l;let d=(9.2-(l+.1))*(1-c);r.visible=d>.02,r.scale.y=Math.max(.01,d),r.position.set(0,9.2-d/2,-3)},n.userData.setPlat(e.y??5);let a=ye(vt(["NUEVA YORK \xB7 1854"],{bg:"#3A2A1A",fg:"#F4E0B0",size:80,w:900,h:140}),4,.62);a.position.set(0,10.6,-8.8),n.add(a),n.add(new he("#FFE8C8","#5A4A38",.9)),n.add(Be("#FFD8A0",2.2,[-6,14,8],14,50))};var _4=n=>Math.max(0,Math.min(2.6,2.6-(n+3)/.32*.18));te.escalera=(n,e)=>{n.background=new j("#1E1A16"),n.fog=new fe("#2A2620",.04),n.add(un(14,10,"#C8B898","#B8A888",8)),n.add(A(16,7,.3,v("#E0D4BC"),0,3.5,-2.4));for(let r=0;r<15;r++){let a=A(.34,.18*(15-r),1.6,v("#B8A890",{roughness:.8}),-3+r*.32+.16,.09*(15-r),-1.3);a.receiveShadow=!0,n.add(a),n.add(A(.34,.03,1.62,v("#8A7A60"),-3+r*.32+.16,.18*(15-r)+.01,-1.3))}n.add(A(2.6,2.6,1.6,v("#B8A890"),-4.3,1.3,-1.3));let i=new x(new Ve(.03,.03,5.7,8),v("#5A3A22"));i.position.set(-.6,2.4,-.45),i.rotation.z=Math.atan2(2.7,4.8)+Math.PI/2,n.add(i);for(let r=0;r<14;r+=2)n.add(A(.025,.9,.025,v("#2A2A2E"),-2.9+r*.32,_4(-2.9+r*.32)+.45,-.5));let s=Bf(String(e.piso??9),.5,.34,"#2A2A34","#F2C14E");s.position.set(-4.2,3.6,-2.23),n.add(s);let o=ct(1.1,1.4,e.night?"#2A3A6A":"#FFF4D8",e.night?.5:1.6);o.position.set(1.5,3.4,-2.23),n.add(o);for(let r of[-3.5,2]){let a=new He("#FFE0B0",8,9,1.4);a.position.set(r,4.4,.5),a.castShadow=r<0,n.add(a)}n.add(new he("#F4ECE0","#4A4034",.6))};var sl=(n,e,t=300,i=300,s=0)=>{let o=new x(new ne(t,i),v(e,{roughness:1}));return o.rotation.x=-Math.PI/2,o.position.y=s,o.receiveShadow=!0,n.add(o),o},xi=(n,e)=>{let t=n.userData.tick;n.userData.tick=t?(i,s,o)=>{t(i,s,o),e(i,s,o)}:e},Ln={},b4=(n="#3E7A38",e="#5EA048")=>Ln["hp"+n]||(Ln["hp"+n]=le(512,160,t=>{t.clearRect(0,0,512,160),t.strokeStyle="#4A5A2A",t.lineWidth=6,t.beginPath(),t.moveTo(0,80),t.quadraticCurveTo(256,60,510,90),t.stroke();for(let i=0;i<34;i++){let s=i/34,o=10+s*490,r=80-Math.sin(s*Math.PI)*18+s*10,a=70*Math.sin(Math.PI*(.12+s*.88))+10;for(let l of[-1,1])t.fillStyle=(i+(l>0?1:0))%2?n:e,t.beginPath(),t.moveTo(o,r),t.quadraticCurveTo(o+12,r+l*a*.6,o+22,r+l*a),t.lineTo(o+14,r+l*a*.9),t.quadraticCurveTo(o+2,r+l*a*.5,o-4,r),t.fill()}})),w4=(n="#2E6A30")=>Ln["he"+n]||(Ln["he"+n]=le(256,256,e=>{e.clearRect(0,0,256,256);for(let t=0;t<9;t++){e.save(),e.translate(128,252),e.rotate((t-4)*.26),e.fillStyle=t%2?n:"#4A8A3A";for(let i=0;i<14;i++)e.beginPath(),e.ellipse(0,-20-i*15,26-i*1.5,7,0,0,7),e.fill();e.restore()}})),R4=(n="#2F6E34")=>Ln["hg"+n]||(Ln["hg"+n]=le(256,384,e=>{e.clearRect(0,0,256,384),e.fillStyle=n,e.beginPath(),e.moveTo(128,380),e.bezierCurveTo(-20,260,10,40,128,6),e.bezierCurveTo(246,40,276,260,128,380),e.fill(),e.strokeStyle="#5E9A4A",e.lineWidth=6,e.beginPath(),e.moveTo(128,380),e.lineTo(128,20),e.stroke(),e.lineWidth=3;for(let t=0;t<8;t++){let i=330-t*40;e.beginPath(),e.moveTo(128,i),e.lineTo(40,i-50),e.moveTo(128,i),e.lineTo(216,i-50),e.stroke()}})),C4=()=>Ln.esp||(Ln.esp=le(1024,64,n=>{n.clearRect(0,0,1024,64);let e=pe(5);for(let t=0;t<160;t++)n.fillStyle=`rgba(255,255,255,${.4+e()*.5})`,n.beginPath(),n.ellipse(e()*1024,20+e()*28,10+e()*40,3+e()*6,0,0,7),n.fill()})),F4=()=>Ln.ll||(Ln.ll=le(256,512,n=>{n.clearRect(0,0,256,512);let e=pe(9);n.strokeStyle="rgba(210,225,255,.55)",n.lineWidth=2;for(let t=0;t<90;t++){let i=e()*256,s=e()*512;n.beginPath(),n.moveTo(i,s),n.lineTo(i-6,s+40+e()*30),n.stroke()}})),P4=()=>Ln.cas||(Ln.cas=(()=>{let n=le(128,512,e=>{e.fillStyle="#BFE6F2",e.fillRect(0,0,128,512);let t=pe(4);for(let i=0;i<70;i++)e.fillStyle=`rgba(255,255,255,${.3+t()*.6})`,e.fillRect(t()*128,t()*512,3+t()*8,30+t()*90)});return n.wrapS=n.wrapT=zt,n})()),I4=n=>Ln["ar"+n]||(Ln["ar"+n]=(()=>{let e=le(512,512,t=>{t.fillStyle=n,t.fillRect(0,0,512,512);let i=pe(3);for(let s=0;s<2600;s++)t.fillStyle=i()<.5?"rgba(255,255,255,.12)":"rgba(90,60,20,.10)",t.fillRect(i()*512,i()*512,2,2);for(let s=0;s<14;s++){t.strokeStyle="rgba(120,90,50,.10)",t.lineWidth=3,t.beginPath();let o=i()*512;t.moveTo(0,o);for(let r=0;r<=512;r+=32)t.lineTo(r,o+Math.sin(r*.03+s)*8);t.stroke()}});return e.wrapS=e.wrapT=zt,e.repeat.set(30,30),e})());function D4(n=1,e="#5E8A2E"){let t=new x(new at(.13*n,16,12),v(e,{roughness:.6}));return t.scale.set(1,.9,1.1),t.castShadow=!0,t}function $0(n,e,t,i=6,s=.25,o=1,r={}){let a=new ie,l=pe(o),c=10,d=l()*Math.PI*2,h=0,f=0,p=0,g=v(r.night?"#2A2018":"#7A5A3A",{roughness:1});for(let u=0;u<c;u++){let T=u/c,M=i/c,y=s*Math.pow(T,1.6)*i*.12,D=new x(new Ve(.13-T*.04,.16-T*.04,M*1.05,9),g);h+=Math.cos(d)*y*.5,p+=Math.sin(d)*y*.5,D.position.set(h,f+M/2,p),D.rotation.z=-Math.cos(d)*s*T*.9,D.rotation.x=Math.sin(d)*s*T*.9,D.castShadow=!0,a.add(D);let C=new x(new jt(.15-T*.04,.02,5,12),v("#5A4028"));C.rotation.x=Math.PI/2,C.position.set(h,f+M,p),a.add(C),f+=M}let E=new I(h,f,p),m=b4(r.night?"#16301C":"#3E7A38",r.night?"#1E3A22":"#5EA048");for(let u=0;u<9;u++){let T=u/9*Math.PI*2+l()*.3,M=2.6+l()*.8,y=new ie;y.position.copy(E),y.rotation.y=T;let D=ye(m,M,M*160/512,{shadow:!0});D.position.set(M/2,0,0),D.rotation.x=-Math.PI/2+(u%2?.25:-.25),y.add(D),y.rotation.z=-(.25+l()*.45),a.add(y)}for(let u=0;u<(r.cocos??4);u++){let T=D4(1.1);T.position.set(E.x+Math.cos(u*1.6)*.16,E.y-.15,E.z+Math.sin(u*1.6)*.16),a.add(T)}return a.position.set(e,0,t),n.add(a),a}function Nf(n,e,t,i=1,s="#7A7268",o=1){let r=new x(new zn(i,0),v(s,{roughness:.95,flatShading:!0})),a=pe(o);return r.scale.set(1+a()*.5,.55+a()*.3,.9+a()*.4),r.rotation.set(a(),a()*3,a()*.3),r.position.set(e,i*.25,t),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function Of(n,e,t,i=1,s){let o=ye(w4(s),1.4*i,1.4*i,{shadow:!0});o.position.set(e,.7*i,t),n.add(o);let r=o.clone();return r.rotation.y=1.4,n.add(r),o}function L4(n,e,t,i,s=1,o=0,r){let a=ye(R4(r),1*s,1.5*s,{shadow:!0});return a.position.set(e,t,i),a.rotation.z=o,n.add(a),a}function zf(n,e=26,t=[],i=4){let s=[],o=F4();for(let a=0;a<e;a++){let l=new x(new ne(3,6),new Xe({map:o,transparent:!0,depthWrite:!1,opacity:.28,fog:!1}));l.renderOrder=7,n.add(l),s.push(l)}let r=new he("#DDE6FF","#556",0);n.add(r),xi(n,(a,l,c)=>{s.forEach((h,f)=>{let p=f*2.4,g=3+f%5*1.6;h.position.set(c.position.x+Math.cos(p)*g,c.position.y+1-(a*9+f*.7)%6,c.position.z-Math.abs(Math.sin(p))*g-1),h.quaternion.copy(c.quaternion)});let d=0;for(let h of t){let f=a-h;f>0&&f<.5&&(d=Math.max(d,f<.08?1:f<.16?.2:f<.24?.8:Math.max(0,1-(f-.24)*4)))}r.intensity=d*i,n.userData.flash=d})}var x4=(n,e,t,i=-4,s=!0)=>{let o=new x(new ne(600,300,1,1),new ue({color:e,roughness:.12,metalness:.45,emissive:t?"#04102A":"#062A3A",emissiveIntensity:t?.5:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,i-150),o.receiveShadow=!0,n.add(o);let r=new x(new ne(600,3),new ue({color:t?"#2A4A5A":"#6FC8C8",roughness:.2,transparent:!0,opacity:.7}));if(r.rotation.x=-Math.PI/2,r.position.set(0,.035,i+.5),n.add(r),s){let a=[];for(let l=0;l<3;l++){let c=new x(new ne(80,1.2),new Xe({map:C4(),transparent:!0,depthWrite:!1,opacity:t?.35:.8}));c.rotation.x=-Math.PI/2,n.add(c),a.push(c)}xi(n,l=>a.forEach((c,d)=>{let h=(l*.16+d/3)%1;c.position.set(0,.05,i-6+h*7),c.material.opacity=(t?.35:.85)*Math.sin(h*Math.PI)}))}return o},Po={amanecer:[[0,"#5A78B8"],[.55,"#F2B0A0"],[.8,"#FFD0A0"],[1,"#FFF0D0"]],dia:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]],tarde:[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]],tormenta:[[0,"#1A1E2A"],[.6,"#3A4252"],[1,"#5A6270"]],noche:[[0,"#02030C"],[.6,"#0A1030"],[1,"#1A2048"]]};te.playa=(n,e={})=>{let t=e.mode||"dia",i=t==="noche",s=t==="tormenta";if(n.background=new j(Po[t][0][1]),n.fog=new fe({amanecer:"#F6D2B8",dia:"#CFE8F2",tarde:"#E8A888",tormenta:"#3A4250",noche:"#0A1028"}[t],s?.028:i?.018:.008),Ze(n,-220,900,300,Po[t]),i){sn(n,4200,200,7);let d=Ne("#F4F0D8",6,.95);d.position.set(-24,26,-110),d.material.fog=!1,n.add(d)}if(t!=="tormenta"&&!i){let d=Ne(t==="dia"?"#FFFBE8":"#FFD8A0",t==="dia"?18:34,.9);d.position.set(t==="amanecer"?30:t==="tarde"?-40:20,t==="dia"?60:9,-200),d.material.fog=!1,n.add(d)}let o=sl(n,"#E6CF9A");o.material.map=I4(i?"#4A4438":s?"#9A8A6A":"#E6CF9A"),o.material.color.set("#FFFFFF"),o.position.z=140,o.geometry=new ne(400,290),x4(n,i?"#0A1A3A":s?"#2A3E4A":t==="tarde"?"#3A6A8A":"#1E8AA8",i,-4);let r=new x(new at(12,16,8,0,Math.PI*2,0,Math.PI/2),v(i?"#0E1A16":"#3E6A44",{roughness:1}));r.scale.y=.25,r.position.set(60,0,-140),n.add(r);let a=e.flip?-1:1,l=pe(e.seed||21);for(let[d,h,f,p]of[[-3.4,-2.6,6.2,.5],[-5.2,-1.2,5.4,.35],[-8,-2.5,7,.3],[3.9,-2.2,6.6,.45],[6.4,-3,5.8,.3],[9,1,7.2,.4],[-10,2,6,.5],[-14,-2,6.5,.3],[13,-2,6.8,.35]])$0(n,d*a,h,f,p,d*7|0,{night:i});for(let d=0;d<9;d++)Nf(n,a*(6+l()*10)*(d%2?1:-1),3+l()*6,.3+l()*.6,i?"#3A3A44":"#8A8278",d);for(let d=0;d<10;d++)Of(n,a*((d%2?1:-1)*(8+l()*8)),4+l()*6,.9+l()*.5,i?"#143018":void 0);let c={amanecer:2.4,dia:3.2,tarde:2.4,tormenta:.7,noche:.35}[t];n.add(new he(i?"#5A6AB8":s?"#8A94A8":"#EAF4FF",i?"#141420":"#B8986A",i?.5:s?.7:1)),n.add(Be({amanecer:"#FFC8A0",dia:"#FFF0D0",tarde:"#FFA870",tormenta:"#BFC8D8",noche:"#8A9AE8"}[t],c,t==="tarde"?[-14,8,-8]:t==="amanecer"?[14,9,-6]:[-8,18,8],16,80)),s&&(zf(n,26,e.flashes||[],4),xi(n,d=>{n.children.forEach(h=>{h.userData.palm&&(h.rotation.z=Math.sin(d*3+h.position.x)*.06)})}))};te.selva=(n,e={})=>{let t=!!e.night,i=!!e.dark;n.background=new j(t?"#04080A":"#2A4A32"),n.fog=new fe(t?"#06100C":i?"#2A3A2E":"#5A7A58",t?.05:.035);let s=sl(n,t?"#141E14":"#3A4A2A"),o=pe(e.seed||41),r=t?["#0A160E","#0E1C12","#122416","#16301C"]:["#1E3E22","#2A5A2C","#3A7A38","#7AA84A"];for(let l=0;l<40;l++){let c=(o()-.5)*30,d=-3-o()*22;pt(n,c,d,1.2+o()*1.1,r,l)}for(let[l,c]of[[-4.5,-1.5],[4.8,-2],[-6.5,1],[6.8,.5]])pt(n,l,c,1.6,r,l*5|0);for(let l=0;l<4;l++)$0(n,(l%2?1:-1)*(5+o()*4),-5-o()*6,5.5+o()*2,.2,l+9,{night:t,cocos:2});for(let l=0;l<26;l++)Of(n,(l%2?1:-1)*(1.8+o()*6),-1.2-o()*8,.7+o()*.7,t?"#0E2412":["#2E6A30","#3A7A34","#25582A"][l%3]);for(let l=0;l<10;l++){let c=.8+o()*.9;L4(n,(l%2?1:-1)*(2.6+o()*2.4),c*.6,1.2+o()*2.2,c,(l%2?-1:1)*(.2+o()*.5),t?"#0E2412":void 0)}let a=le(64,512,l=>{l.clearRect(0,0,64,512),l.strokeStyle=t?"#0E1C12":"#3A5A2A",l.lineWidth=7,l.beginPath(),l.moveTo(32,0);for(let c=0;c<512;c+=16)l.lineTo(32+Math.sin(c*.04)*14,c);l.stroke(),l.fillStyle=t?"#132A18":"#4A8A3A";for(let c=30;c<512;c+=40)l.beginPath(),l.ellipse(32+Math.sin(c*.04)*14+10,c,12,6,.6,0,7),l.fill()});for(let l=0;l<12;l++){let c=ye(a,.3,4+o()*3);c.position.set((o()-.5)*10,4.5,-1-o()*7),n.add(c)}if(!t)for(let l=0;l<6;l++){let c=Li(1.4,14,"#FFF0C0",.16);c.position.set(-5+l*2.2,4.5,-4-l%3*2),c.rotation.set(0,0,.35),n.add(c)}if(t)sn(n,600,200,3);else{let l=[];for(let c=0;c<18;c++){let d=Ne("#F4F8C0",.06,.7);n.add(d),l.push(d)}xi(n,c=>l.forEach((d,h)=>d.position.set(Math.sin(c*.6+h)*3+(h-9)*.4,1+Math.sin(c*.9+h*2)*.6+h%4*.4,-1-h%5)))}n.add(new he(t?"#3A4A6A":"#D8F0C8",t?"#0A0A10":"#2A3A20",t?.35:.9)),n.add(Be(t?"#8A9AE8":"#FFE8B0",t?.3:2.2,[-6,16,4],14,50))};te.poza=(n,e={})=>{te.selva(n,{seed:52,...e});let t=v("#5A5A50",{roughness:.9,flatShading:!0}),i=new x(new zn(3.2,1),t);i.scale.set(1.6,1.3,.8),i.position.set(0,1.6,-5.2),i.castShadow=i.receiveShadow=!0,n.add(i);let s=P4(),o=new x(new ne(.9,3.8),new ue({map:s,transparent:!0,opacity:.9,roughness:.2,emissive:"#6AA8C0",emissiveIntensity:.35}));o.position.set(0,1.9,-2.6),n.add(o);let r=new x(new qt(1,40),new ue({color:"#2E7A8A",roughness:.05,metalness:.4,emissive:"#0A3A44",emissiveIntensity:.4}));r.rotation.x=-Math.PI/2,r.scale.set(2.4,1.3,1),r.position.set(0,.03,-1.6),n.add(r);for(let l=0;l<9;l++)Nf(n,Math.cos(l/9*Math.PI*2)*2.6,-1.6+Math.sin(l/9*Math.PI*2)*1.5,.3+l%3*.12,"#6A6A60",l+3);let a=[];for(let l=0;l<10;l++){let c=Ne("#FFFFFF",.35,.5);n.add(c),a.push(c)}xi(n,l=>{s.offset.y=-l*1.2,a.forEach((c,d)=>{let h=(l*.8+d/10)%1;c.position.set((d-5)*.12,.1+h*.5,-2.4+h*.2),c.material.opacity=(1-h)*.55})})};te.barco=(n,e={})=>{let t=!!e.storm;if(n.background=new j(t?"#1A1E2A":"#7AB8E8"),n.fog=new fe(t?"#2A3240":"#BFE0F0",t?.03:.01),Ze(n,-220,900,300,t?Po.tormenta:Po.dia),!t){let E=Ne("#FFFBE8",18,.9);E.position.set(30,50,-200),E.material.fog=!1,n.add(E)}let i=new x(new ne(800,800,60,60),new ue({color:t?"#1E2E3A":"#1E8AA8",roughness:.15,metalness:.4,flatShading:!0}));i.rotation.x=-Math.PI/2,i.position.y=-1.6,n.add(i);let s=i.geometry.attributes.position,o=s.array.slice(),r=new ie;n.add(r);let a=v("#B08A5A",{roughness:.8}),l=A(9,.2,7,a,0,-.1,-.5);l.receiveShadow=!0,r.add(l);for(let E=0;E<18;E++)r.add(A(.02,.01,7,v("#7A5A3A"),-4.4+E*.5,.005,-.5,!1));let c=A(9.2,1.4,7.2,v("#F4F0E8",{roughness:.5}),0,-.9,-.5);r.add(c),r.add(A(9.25,.2,7.25,v("#2E6AA8"),0,-.5,-.5));for(let E of[2.9]){for(let m=0;m<19;m++)r.add(A(.04,.9,.04,v("#E8ECF0",{metalness:.6,roughness:.3}),-4.5+m*.5,.45,E));r.add(A(9,.06,.06,v("#E8ECF0",{metalness:.6,roughness:.3}),0,.92,E)),r.add(A(9,.04,.04,v("#E8ECF0",{metalness:.6}),0,.5,E))}let d=A(4,2.4,2.6,v("#F4F0E8",{roughness:.5}),-1.5,1.2,-3.2);r.add(d);for(let E=0;E<4;E++)r.add(A(.7,.5,.02,v("#3A5A7A",{metalness:.5,roughness:.1}),-3+E*1,1.6,-1.89));let h=ye(le(800,140,E=>{E.fillStyle="#2E6AA8",E.fillRect(0,0,800,140),E.fillStyle="#FFF",E.font="900 84px Fraunces",E.textAlign="center",E.fillText("ESTRELLA DEL MAR",400,104)}),2.6,.45);h.position.set(-1.5,2.15,-1.88),r.add(h);let f=A(.12,6,.12,v("#E8ECF0",{metalness:.5}),2.4,3,-3);r.add(f);for(let E=0;E<6;E++){let m=A(.5,.3,.02,v(["#E8462A","#F2C14E","#2E6AD8","#5AB04A","#E8667F","#FFF"][E]),2.4+(E-2.5)*.7,5-Math.abs(E-2.5)*.5,-3,!1);r.add(m)}let p=v("#F2742A",{roughness:.5});for(let E=0;E<3;E++){let m=new x(new jt(.32,.1,10,22),p);m.position.set(3.6,.9,-1.89+.01),r.add(m),m.position.x=3.6-E*.02,m.visible=E===0}n.add(new he(t?"#8A94A8":"#EAF4FF",t?"#2A2A30":"#6A8AA0",t?.7:1)),n.add(Be(t?"#BFC8D8":"#FFF0D0",t?.9:3,[-8,18,10],12,60));let g=t?.9:.15;xi(n,E=>{for(let u=0;u<s.count;u++){let T=o[u*3],M=o[u*3+1];s.array[u*3+2]=Math.sin(T*.08+E*(t?2.2:1))*g+Math.cos(M*.11+E*1.3)*g*.7}s.needsUpdate=!0,i.geometry.computeVertexNormals();let m=t?Math.sin(E*1.7)*.07:Math.sin(E*.8)*.01;n.userData.roll=m,r.rotation.z=m,r.position.y=t?Math.sin(E*1.3)*.15:0}),t&&zf(n,26,e.flashes||[],4)};te.puente=(n,e={})=>{let t=e.tipo!=="bajo";n.background=new j("#8AB8D8"),n.fog=new fe("#C8DCE4",t?.02:.025),Ze(n,-200,700,260,Po.dia);let i=pe(61),s=["#1E3A2A","#2A4E32","#3A6A3E","#6E9A50"];if(t){let o=v("#8A8272",{roughness:.95,flatShading:!0}),r=v("#5E7A42",{roughness:1});n.add(A(5.2,1,22,o,0,-.5,12)),n.add(A(5.2,.02,22,r,0,.01,12));for(let g of[-1,1]){let E=A(20,60,60,o,g*12.5,-30,-10);E.receiveShadow=!0,n.add(E);let m=A(20,.04,60,r,g*12.5,.01,-10);m.receiveShadow=!0,n.add(m);for(let u=0;u<14;u++)pt(n,g*(5+i()*12),-1-i()*30,1.4+i()*.8,s,u)}let a=new x(new ne(5,200),new ue({color:"#4A9AA8",roughness:.1,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,-45,-40),n.add(a);let l=sl(n,"#3A4A3A",30,300,-45.2);l.position.z=-40;for(let g=0;g<20;g++)pt(n,(i()-.5)*4-0,-10-g*5,1.5,s,g+40).position.y=-45;let c=v("#8A6A44",{roughness:.9}),d=v("#3A3A40",{metalness:.6,roughness:.4}),h=40,f=5,p=[];for(let g=0;g<h;g++){let E=g/(h-1),m=1-E*30,u=-Math.sin(E*Math.PI)*1.6,T=A(1.5,.05,.22,c,0,u,m);T.castShadow=!0,n.add(T),p.push(T);for(let M of[-1,1]){let y=A(.02,1,.02,d,M*.78,u+.5,m,!1);n.add(y)}}for(let g of[-1,1])for(let E of[1,.5]){let m=[];for(let T=0;T<=40;T++){let M=T/40;m.push(new I(g*.78,-Math.sin(M*Math.PI)*1.6+E,1-M*30))}let u=new x(new es(new Ii(m),60,.025,6),d);n.add(u)}xi(n,g=>p.forEach((E,m)=>{E.rotation.z=Math.sin(g*2+m*.2)*.04*Math.sin(m/(h-1)*Math.PI)}))}else{sl(n,"#6E9A48");let o=new x(new ne(3,200),new ue({color:"#4A8AB0",roughness:.1,metalness:.3}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.PI/2,o.position.set(0,.02,-3),n.add(o);let r=v("#9A9A94",{roughness:.8});n.add(A(2.2,.4,6,r,0,.3,-3));for(let a of[-1,1])n.add(A(.12,.9,6,r,a*1.05,.9,-3));for(let a=0;a<16;a++)pt(n,(i()-.5)*30,-8-i()*14,1.3+i()*.6,s,a)}n.add(new he("#EAF4FF","#5A6A4A",1)),n.add(Be("#FFF0D0",2.8,[-8,18,8],16,80))};te.ata=(n,e={})=>{n.background=new j("#6FA8D8"),n.fog=new fe("#CFE4EE",.006),Ze(n,-260,1e3,320,Po.dia);let t=new x(new ne(900,900,50,50),new ue({color:"#1E7AA0",roughness:.15,metalness:.4,flatShading:!0}));t.rotation.x=-Math.PI/2,n.add(t);let i=t.geometry.attributes.position,s=i.array.slice(),o=new ie,r=v("#5A5048",{roughness:.95,flatShading:!0}),a=new x(new Ve(22,30,30,14,3),r);a.position.y=8,o.add(a);let l=new x(new at(24,18,10,0,Math.PI*2,0,Math.PI/2),v("#4E7A3E",{roughness:1,flatShading:!0}));l.scale.y=.45,l.position.y=23,o.add(l);let c=pe(5);for(let d=0;d<9;d++){let h=ye(le(256,128,p=>{p.clearRect(0,0,256,128),p.fillStyle="rgba(40,24,14,.85)",p.beginPath(),p.ellipse(128,64,120,50,0,0,7),p.fill()}),6+c()*4,3),f=-.9+d*.22;h.position.set(Math.sin(f)*23.6,14+c()*10,Math.cos(f)*23.6),h.rotation.y=f,o.add(h)}for(let d=0;d<16;d++){let h=c()*6.28,f=c()*18;$0(o,Math.cos(h)*f,Math.sin(h)*f,7+c()*3,.3,d,{cocos:0}).position.y=26}if(e.humo){let d=[];for(let h=0;h<8;h++){let f=Ne("#D8D2C8",6,.35);o.add(f),d.push(f)}xi(n,h=>d.forEach((f,p)=>{let g=(h*.12+p/8)%1;f.position.set(-6+g*5,28+g*16,8),f.scale.setScalar(5+g*10),f.material.opacity=Math.sin(g*Math.PI)*.45}))}o.position.set(e.x??0,-2,e.z??-110),n.add(o),n.add(new he("#EAF4FF","#6A8AA0",1)),n.add(Be("#FFF0D0",3,[-30,40,20],40,300)),xi(n,d=>{for(let h=0;h<i.count;h++){let f=s[h*3],p=s[h*3+1];i.array[h*3+2]=Math.sin(f*.07+d)*.25+Math.cos(p*.09+d*1.2)*.2}i.needsUpdate=!0,t.geometry.computeVertexNormals()})};Wa.papa={a:"#5E5A52",b:"#4A463F",c:"#36332E",s:"#7E786C",kind:"hoodie",cuff:"#2A2824"};Wa.papaT={a:"#5A6470",b:"#444C58",c:"#323842",s:"#7A8490",kind:"suit",cuff:"#F2EFE8"};var H4=n=>le(256,256,e=>{let t=e.createLinearGradient(0,0,0,256);n?(t.addColorStop(0,"#0A1030"),t.addColorStop(1,"#2A2A5A")):(t.addColorStop(0,"#8FC0E8"),t.addColorStop(1,"#F6DDB8")),e.fillStyle=t,e.fillRect(0,0,256,256),e.fillStyle=n?"#1A1A34":"#B8A0A8";for(let i=0;i<6;i++)e.fillRect(i*44,170-i%3*26,40,100);if(n){e.fillStyle="#FFE8A0";for(let i=0;i<9;i++)e.fillRect(8+i*29%240,190-i%3*22,6,8);e.fillStyle="#F4F0E0",e.beginPath(),e.arc(200,50,16,0,7),e.fill()}}),kf=(n,e,t,i,s,o,r,a=0)=>{let l=new ie,c=new x(new ne(s,o),new Xe({map:H4(r),toneMapped:!0}));l.add(c);let d=v("#F2EEE4");return l.add(A(s+.14,.08,.14,d,0,o/2,.02)),l.add(A(s+.14,.1,.22,d,0,-o/2,.05)),l.add(A(.08,o,.14,d,-s/2,0,.02)),l.add(A(.08,o,.14,d,s/2,0,.02)),l.add(A(.05,o,.08,d,0,0,.02)),l.position.set(e,t,i),l.rotation.y=a,n.add(l),l},B4=(n,e,t=-3,i=18,s=5.2)=>{let o=new x(new ne(i,s),v(e,{roughness:.95}));return o.position.set(0,s/2,t),o.receiveShadow=!0,n.add(o),o},J0=(n,e,t,i,s,o,r,a=18,l=5.2,c)=>{let d=c||v(e,{roughness:.95}),h=(f,p,g,E)=>{let m=new x(new ne(f,p),d);m.position.set(g,E,t),m.receiveShadow=!0,n.add(m)};h(i+a/2,l,(-a/2+i)/2,l/2),h(a/2-s,l,(s+a/2)/2,l/2),h(s-i,o,(i+s)/2,o/2),h(s-i,l-r,(i+s)/2,(r+l)/2)},Gf=(n,e=-2.97,t="#F2EEE4")=>n.add(A(18,.14,.04,v(t),0,.07,e)),K0=(n,e,t={})=>{n.add(new he(e?"#5A64A0":"#DDE4F4",e?"#2A1E1A":"#6A5040",e?.45:.95));let i=Be(e?"#8E9EE8":"#FFE0B4",e?.5:2.2,t.sun||[4,6,6],9,40);i.target.position.set(0,0,-1),n.add(i,i.target)},Vf=(n,e,t,i,s,o=1)=>{let r=new x(new Yt(.36,.3,24,1,!0),v("#E8E0CC",{side:yt,emissive:"#FFC27A",emissiveIntensity:s?.9:.3}));r.position.set(e,t,i),n.add(r),n.add(A(.02,5.2-t,.02,"#222",e,t+(5.2-t)/2,i,!1));let a=Ne("#FFC07A",.9,s?.5:.2);a.position.set(e,t-.1,i),n.add(a);let l=new He("#FFC88A",(s?9:3)*o,7,1.5);return l.position.set(e,t-.25,i),l.castShadow=!!s,s&&l.shadow.mapSize.set(512,512),n.add(l),l},Wf=(n="#F2F0EA",e="#D8D4CA")=>{let t=le(256,256,i=>{i.fillStyle=e,i.fillRect(0,0,256,256),i.fillStyle=n;for(let s=0;s<4;s++)for(let o=0;o<4;o++)i.fillRect(s*64+3,o*64+3,58,58)});return t.wrapS=t.wrapT=zt,t};te.cocina=(n,e={})=>{let t=!!e.night;n.background=new j(t?"#0E1020":"#E8D8C0"),n.fog=new fe(t?"#141226":"#EAD6BC",t?.03:.012),J0(n,t?"#7A6E62":"#E6D2B0",-3,-2.3,-.7,2,3.2),kf(n,-1.5,2.6,-3.02,1.6,1.2,t);let s=Wf();s.repeat.set(16,1.6);let o=new x(new ne(14,.95),new ue({map:s,roughness:.35}));o.position.set(-.2,1.45,-2.98),n.add(o),n.add(un(18,12,t?"#8A8478":"#D9D2C2",t?"#6E685E":"#B8AE9A",10));let r=v(t?"#4A6A62":"#5E8A7E",{roughness:.6}),a=v("#E8E2D6",{roughness:.3});for(let E=-5.2;E<=2.6;E+=.8)n.add(A(.78,.86,.6,r,E,.43,-2.68)),n.add(A(.05,.05,.02,"#C8CCD4",E+.25,.75,-2.37,!1));n.add(A(8.6,.06,.66,a,-1.3,.89,-2.66));for(let E of[-5.2,-4.4,-3.6,.1,.9,1.7,2.5])n.add(A(.78,.7,.4,r,E,2.75,-2.78));n.add(A(.9,.04,.5,v("#B8BCC4",{metalness:.7,roughness:.25}),-1.5,.92,-2.62)),n.add(A(.04,.3,.04,v("#C8CCD4",{metalness:.8,roughness:.2}),-1.5,1.07,-2.82)),n.add(A(.76,.03,.56,v("#22242A",{roughness:.3}),1.3,.93,-2.62));let l=new x(new Ve(.16,.14,.16,20),v("#C8402A",{roughness:.4}));l.position.set(1.2,1.03,-2.62),l.castShadow=!0,n.add(l),n.add(A(1,2.2,.75,v("#EDEDEA",{roughness:.35}),3.6,1.1,-2.6)),n.add(A(.04,.5,.04,"#B8BCC4",3.2,1.5,-2.21)),n.add(A(.96,.02,.02,"#C8C8C0",3.6,1.45,-2.22,!1));let c=(E,m,u)=>n.add(A(.08,.08,.02,E,m,u,-2.21,!1));c("#E8667F",3.8,1.8),c("#F2C14E",3.5,1.95),c("#43C4B4",3.9,1.65);let d=Co(.42,.32,E=>{E.fillStyle="#FFFFFF",E.fillRect(0,0,168,128),E.strokeStyle="#2E6AD8",E.lineWidth=5,E.beginPath(),E.arc(50,50,18,0,7),E.moveTo(50,68),E.lineTo(50,105),E.stroke(),E.strokeStyle="#E8667F",E.beginPath(),E.arc(110,56,14,0,7),E.moveTo(110,70),E.lineTo(110,105),E.stroke(),E.fillStyle="#F2C14E",E.beginPath(),E.arc(145,20,14,0,7),E.fill()},"#FFFFFF");d.position.set(3.75,1.75,-2.2),n.add(d);let h=v("#A87A52",{roughness:.7});n.add(A(2.2,.07,1.1,h,-.3,.78,-.1));for(let[E,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(A(.07,.76,.07,h,-.3+E*1,.38,-.1+m*.45));let f=new x(new ne(1.4,1.14),v("#E8EEF4",{roughness:.9}));if(f.rotation.x=-Math.PI/2,f.position.set(-.3,.82,-.1),n.add(f),!e.vacia){let E=new x(new Ve(.06,.05,.11,16),v("#F4F0E8"));E.position.set(-.7,.88,-.2),n.add(E);let m=new x(new Ve(.17,.14,.03,24),v("#F4F2EC"));m.position.set(.2,.84,-.15),n.add(m)}for(let E of[-1.1,.5]){let m=new ie,u=v("#7A5236");m.add(A(.46,.05,.46,u,0,.48,0)),m.add(A(.46,.6,.05,u,0,.8,-.2));for(let[T,M]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.add(A(.04,.48,.04,u,T*.19,.24,M*.19));m.position.set(E,0,-.95),n.add(m)}let p=new x(new qt(.28,32),v("#F4F0E8"));p.position.set(-4,3.6,-2.98),n.add(p),n.add(A(.02,.2,.01,"#222",-4,3.66,-2.96,!1)),n.add(A(.14,.02,.01,"#222",-3.94,3.6,-2.96,!1)),n.add(Ls(-6,0,-2.4,.9)),n.add(A(.42,.24,.18,v("#C8402A",{roughness:.5}),-3.6,1.04,-2.62));let g=new x(new qt(.08,18),v("#2A2A2A"));if(g.position.set(-3.7,1.04,-2.52),n.add(g),K0(n,t,{sun:[-3,5,-6]}),Vf(n,-.3,2.9,-.1,t,t?1:.6),t){let E=new He("#6A7AC8",1.2,9,1.4);E.position.set(-1.5,2.4,-2.2),n.add(E)}else{let E=new He("#FFE8C8",2.5,9,1.4);E.position.set(0,3,3),n.add(E)}};te.banoC=(n,e={})=>{n.background=new j("#1A1E22"),n.fog=new fe("#C8D4D8",.01);let t=Wf("#CFE2E4","#A8C0C4");t.repeat.set(36,10);let i=new ue({map:t,roughness:.3});J0(n,"#CFE2E4",-3,-.75,.75,1.05,2.75,18,5.2,i);let s=v("#E8E4DA",{roughness:.4});n.add(A(1.66,.08,.1,s,0,2.79,-2.98)),n.add(A(1.66,.08,.1,s,0,1.01,-2.98)),n.add(A(.08,1.86,.1,s,-.79,1.9,-2.98)),n.add(A(.08,1.86,.1,s,.79,1.9,-2.98));let o=new x(new ne(1.5,1.7),new ue({color:"#BFE0F0",transparent:!0,opacity:.12,roughness:.05,metalness:.6,depthWrite:!1}));o.position.set(0,1.9,-2.99),o.renderOrder=3,n.add(o);let r=new ie,a=new x(new ne(6,5.2),i);a.position.set(0,2.6,-6.2),r.add(a);for(let m of[-1,1]){let u=new x(new ne(3.2,5.2),i);u.position.set(m*2.2,2.6,-4.6),u.rotation.y=-m*Math.PI/2,r.add(u)}let l=un(6,3.3,"#E8E8E2","#C8CCCA",6);l.position.set(0,0,-4.6),r.add(l);let c=A(.5,.9,.05,v("#E8667F"),1.5,1.6,-6.15);r.add(c),n.add(r);let d=new He("#F4F0E4",5,6,1.4);d.position.set(0,2.8,-4),n.add(d),n.add(A(1.4,.82,.55,v("#F2F0EA",{roughness:.4}),0,.41,-2.7));let h=new x(new Ve(.3,.24,.12,28),v("#FFFFFF",{roughness:.2}));h.position.set(0,.88,-2.65),n.add(h),n.add(A(.04,.22,.04,v("#C8CCD4",{metalness:.8,roughness:.2}),0,1,-2.85)),n.add(A(.06,.16,.06,v("#43C4B4"),.5,.92,-2.7)),n.add(A(.05,.2,.05,v("#F2C14E"),.62,.94,-2.72)),n.add(un(18,12,"#E8E8E2","#C8CCCA",8));let f=A(.6,1,.06,v("#4A86C7"),-2.2,1.6,-2.95);n.add(f),n.add(new he("#E8F0F4","#6A7070",.9));let p=new He("#F8F4EA",6,9,1.4);p.position.set(0,3.4,1.5),p.castShadow=!0,n.add(p);let g=new He("#FFF0D8",3,6,1.4);g.position.set(0,3,-2.2),n.add(g);let E=ct(1.6,.1,"#FFF4E0",2);E.position.set(0,2.95,-2.94),n.add(E)};te.pasilloC=(n,e={})=>{let t=!!e.night;n.background=new j("#1A1612"),n.fog=new fe(t?"#1A1626":"#D8C4A8",t?.03:.014),B4(n,t?"#6E6458":"#D8C6A4"),Gf(n),n.add(fn(18,12,"#7A5236"));let i=new x(new ne(8,1.2),v("#8A3A3A",{roughness:1}));i.rotation.x=-Math.PI/2,i.position.set(0,.005,.2),i.receiveShadow=!0,n.add(i);let s=(r,a)=>{n.add(A(1.14,2.26,.06,v("#F2EEE4"),r,1.13,-2.97)),n.add(A(1,2.16,.06,v(a,{roughness:.6}),r,1.08,-2.93));let l=new x(new at(.045,12,10),v("#C8B068",{metalness:.8,roughness:.3}));l.position.set(r+.38,1.05,-2.88),n.add(l)};s(-3.4,"#B88A5A"),s(0,"#B88A5A"),s(3.4,"#B88A5A");let o=(r,a,l)=>{let c=Co(.7,.5,l);c.position.set(r,a,-2.95),n.add(c)};if(o(-1.7,2.1,r=>{r.fillStyle="#8FB8D8",r.fillRect(0,0,280,200),r.fillStyle="#5A8A5A",r.beginPath(),r.moveTo(0,200),r.lineTo(90,80),r.lineTo(180,200),r.fill(),r.fillStyle="#F2C14E",r.beginPath(),r.arc(220,50,22,0,7),r.fill()}),o(1.7,2.1,r=>{r.fillStyle="#F2E6CC",r.fillRect(0,0,280,200),r.fillStyle="#2A2A34";for(let[a,l]of[[90,1],[150,.8],[200,.6]])r.beginPath(),r.arc(a,90,22*l,0,7),r.fill(),r.fillRect(a-14*l,112,28*l,60*l)}),K0(n,t,{sun:[2,6,6]}),Vf(n,0,3.6,-.6,t,t?.9:.5),!t){let r=new He("#FFE8C8",2.2,9,1.4);r.position.set(0,3,3),n.add(r)}};te.cuartoP=(n,e={})=>{let t=!!e.night;n.background=new j("#10121C"),n.fog=new fe(t?"#151428":"#D4C8B8",t?.028:.012),J0(n,t?"#4A5468":"#8A9AB0",-3,2.4,4,1.4,3),kf(n,3.2,2.2,-3.02,1.6,1.6,t),Gf(n),n.add(fn(18,12,"#6A4A32")),n.add(A(2.4,1.1,.12,v("#5A3A26"),.6,.8,-2.9)),n.add(A(2.4,.4,2.3,v("#5A3A26"),.6,.2,-1.8)),n.add(A(2.3,.26,2.2,v("#F4F0E8"),.6,.53,-1.8)),n.add(A(2.34,.14,1.5,v("#7A8AB0",{roughness:.95}),.6,.7,-1.45));for(let l of[-1,1])n.add(A(.8,.16,.4,v("#FFFFFF"),.6+l*.55,.74,-2.6));for(let l of[-1,1]){n.add(A(.5,.55,.45,v("#6A4A32"),.6+l*1.55,.28,-2.7));let c=new x(new Ve(.1,.15,.2,16),v("#F4E4C4",{emissive:"#FFC27A",emissiveIntensity:t?1:.2}));c.position.set(.6+l*1.55,.78,-2.7),n.add(c)}let i=new He("#FFC88A",t?4:1,4,1.6);i.position.set(2.15,1.1,-2.4),n.add(i);let s=v("#7A5638",{roughness:.7});n.add(A(1.8,2.6,.7,v("#3A2A1E"),-3,1.3,-2.6)),n.add(A(1.6,.04,.6,s,-3,2,-2.55)),n.add(A(1.6,.04,.6,s,-3,1,-2.55));let o=new ie;o.add(A(.86,2.5,.05,s,.43,0,0)),o.position.set(-2.1,1.3,-2.25),o.rotation.y=-1.25,n.add(o);let r=new ie;r.add(A(.86,2.5,.05,s,-.43,0,0)),r.position.set(-3.9,1.3,-2.25),r.rotation.y=1.25,n.add(r);for(let l=0;l<5;l++)n.add(A(.14,.6,.4,v(["#4A86C7","#E8667F","#5E5A52","#F2C14E","#43C4B4"][l]),-3.6+l*.3,1.4,-2.55));if(n.add(A(.9,.5,.02,v("#D8D2C4"),-3,2.3,-2.25,!1)),!e.sinCaja){let l=A(.7,.36,.5,v("#B8925A",{roughness:.9}),-3,2.2,-2.55);n.add(l)}K0(n,t,{sun:[6,5,-6]});let a=new He(t?"#FFC88A":"#FFE8C8",t?3:2,8,1.4);a.position.set(-1,3,2),n.add(a)};te.oficina=(n,e={})=>{n.background=new j("#2A3040"),n.fog=new fe("#B8C4D0",.016),Ze(n,-40,160,80,[[0,"#7FA6D8"],[.6,"#C8D4E0"],[1,"#E8E0D0"]]),kn(n,-30,160,26,["#8A98AC","#7A8AA0","#9AA6B8"],!1,7);for(let a=-6;a<=6;a+=2)n.add(A(.1,5.2,.1,v("#3A4250",{metalness:.5}),a,2.6,-3));n.add(A(18,.5,.2,v("#C8CCD4"),0,.25,-3)),n.add(A(18,.12,.12,v("#3A4250"),0,4.2,-3));let t=new x(new ne(18,5.2),new ue({color:"#CFE4F4",transparent:!0,opacity:.12,roughness:.05,metalness:.5,depthWrite:!1}));t.position.set(0,2.6,-2.98),n.add(t);let i=new x(new ne(18,12),v("#5A6272",{roughness:1}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);let s=(a,l)=>{n.add(A(1.8,.05,.8,v("#E8E4DC",{roughness:.4}),a,.75,l));for(let d of[-1,1])n.add(A(.05,.74,.7,v("#8A8E98",{metalness:.5}),a+d*.85,.37,l));n.add(A(.7,.42,.04,v("#1A1C22",{roughness:.3}),a,1.05,l-.2));let c=new x(new ne(.64,.36),new Xe({color:"#8AB4E8",toneMapped:!1}));c.position.set(a,1.05,l-.177),n.add(c),n.add(A(.06,.2,.06,"#2A2C34",a,.84,l-.22)),n.add(A(.5,.02,.16,"#2A2C34",a,.78,l+.1))};s(-3.6,-1.6),s(3.6,-1.6),s(-1.2,-1.9);for(let[a,l]of[[-3.6,-.9],[3.6,-.9]]){let c=new ie;c.add(A(.5,.08,.5,v("#2A2C34"),0,.5,0)),c.add(A(.5,.6,.08,v("#2A2C34"),0,.85,.22)),c.add(A(.06,.46,.06,"#888",0,.25,0)),c.position.set(a,0,l),n.add(c)}n.add(A(.06,2.6,2.4,v("#CFE4F4",{transparent:!0,opacity:.25,roughness:.05}),5.4,1.3,-1.6)),n.add(A(.1,.1,2.4,v("#3A4250"),5.4,2.6,-1.6)),n.add(Ls(-5.4,0,-2.4,1.1)),n.add(Ls(5,0,-.3,.8)),n.add(new he("#E4ECF8","#5A6070",1));let o=Be("#FFF0D8",2,[-4,8,-10],10,40);o.target.position.set(0,0,0),n.add(o,o.target);for(let a of[-3,0,3]){let l=ct(1.6,.5,"#F4F8FF",1.6);l.rotation.x=Math.PI/2,l.position.set(a,4,-.5),n.add(l)}let r=new He("#F4F8FF",3,10,1.4);r.position.set(0,3.6,2),n.add(r)};var Xf=()=>{let n=new x(new Ve(.06,.05,.15,18),new ue({color:"#D8ECF4",transparent:!0,opacity:.55,roughness:.05,metalness:.1}));return n.castShadow=!0,n},qf=(n,e,t,i=9)=>{let s=pe(9),o=[];for(let r=0;r<i;r++){let a=new x(new Da(.03+s()*.04),new ue({color:"#E4F4FA",transparent:!0,opacity:.7,roughness:.05}));a.position.set(e+(s()-.5)*.7,.02,t+(s()-.5)*.5),a.rotation.set(s()*3,s()*3,s()*3),n.add(a),o.push(a)}return o},Q0=(n=!1)=>{let e=new ie,t=v("#B8925A",{roughness:.9});if(e.add(A(.7,.34,.5,t,0,.17,0)),!n)e.add(A(.74,.06,.54,v("#A8824A"),0,.37,0));else{let i=A(.74,.04,.54,v("#A8824A"),0,0,0);i.position.set(0,.4,-.32),i.rotation.x=-1.2,e.add(i);for(let s=0;s<4;s++){let o=A(.26,.02,.2,v(["#F4ECD8","#E8DCC0","#F0E4CC","#DCD0B4"][s]),-.15+s*.1,.3+s*.012,s%2*.06,!1);o.rotation.y=s*.3,e.add(o)}}return e},U4=n=>le(400,480,e=>{e.fillStyle="#F4ECD8",e.fillRect(0,0,400,480),e.fillStyle="#B8A888",e.fillRect(24,24,352,352);let t=e.createLinearGradient(0,24,0,376);t.addColorStop(0,"#C8B898"),t.addColorStop(1,"#8A7A5E"),e.fillStyle=t,e.fillRect(28,28,344,344);let i=(s,o,r,a)=>(e.fillStyle="#3A3026",e.beginPath(),e.roundRect(s-50*r,o-150*r,100*r,150*r,24*r),e.fill(),e.fillStyle="#1A1612",e.beginPath(),e.arc(s,o-190*r,50*r,0,7),e.fill(),e.fillStyle="#E8E0D0",e.beginPath(),e.ellipse(s-17*r,o-192*r,8*r,12*r,0,0,7),e.ellipse(s+17*r,o-192*r,8*r,12*r,0,0,7),e.fill(),a&&(e.strokeStyle="#E8E0D0",e.lineWidth=5*r,e.beginPath(),e.moveTo(s-30*r,o-214*r),e.lineTo(s-6*r,o-204*r),e.moveTo(s+30*r,o-214*r),e.lineTo(s+6*r,o-204*r),e.stroke()),s);if(n==="abuelo")i(140,372,1.45,!0),i(285,372,.7);else{let s=i(200,372,n==="moraton"?1:.85);n==="moraton"&&(e.fillStyle="#5A3A6A",e.globalAlpha=.9,e.beginPath(),e.ellipse(s-58,300,16,22,0,0,7),e.fill(),e.globalAlpha=1,e.fillStyle="#3A3026",e.fillRect(s-74,240,22,110),e.fillStyle="#6A4A7A",e.beginPath(),e.ellipse(s-63,290,11,15,0,0,7),e.fill())}e.fillStyle="rgba(120,90,40,.18)",e.fillRect(0,0,400,480),e.fillStyle="#6A5A44",e.font="700 34px Caveat",e.textAlign="center",e.fillText(n==="abuelo"?"con pap\xE1":n==="moraton"?"1989":"yo, 7 a\xF1os",200,435)}),Io=(n,e=.5)=>{let t=U4(n),i=new x(new ne(e,e*1.2),new ue({map:t,roughness:.8,emissive:"#FFFFFF",emissiveMap:t,emissiveIntensity:.35,side:yt}));return i.castShadow=!0,i},j0=()=>{let n=new ie;return n.add(A(.42,.5,.2,v("#2E6AD8",{roughness:.8}),0,0,0)),n.add(A(.32,.22,.06,v("#2456B8"),0,-.08,.12)),n},ed=()=>A(.4,.04,.3,v("#C8402A",{roughness:.6}),0,0,0);var Lo=[],N4=999,su=573,ou=n=>n+1<hr.length?hr[n+1]:N4,td=(n,e,t)=>n.map((i,s)=>e[s]+(i-e[s])*t),ru=(n,e)=>{let t=n.k??1.35;if(n.c&&t!==1){let[i,s,o,r]=n.c;n.c=[td(i,s,t),s,td(o,r,t),r]}else n.cam&&t!==1&&(n.cam=n.cam.map(([i,s,o])=>[i,td(s,o,t),o]),n.f&&(n.f=n.f.map(([i,s])=>[i,s*t])));if(n.c){let[i,s,o,r]=n.c;n.cam=[[0,i,s],[e,o,r]];let a=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]);n.f=[[0,a(i,s)],[e,a(o,r)]]}return n},O4=(n,e)=>{let t=hr[n],i=ou(n),s=Math.min(i,su)-t;Lo.push([(o,r)=>k0(o,r,ru(e(s,t),s)),t,i])},z4=(n,e,t)=>{let i=Math.min(e,su)-n;Lo.push([(s,o)=>k0(s,o,ru(t(i,n),i)),n,e])},k4=(n,e,t)=>{let i=hr[n],s=ou(n),o=[i],r=i;for(let a of e){let[l,c]=Array.isArray(a)?a:[a,1];for(let d=0;d<c;d++)r=G0(l,r+.01);o.push(r)}o.push(s),t.forEach((a,l)=>z4(o[l],o[l+1],a))},Bs=n=>({tipo:"humano",...n}),au=(n={})=>Bs({glow:.1,...n});var lu=(n={})=>Bs({outfit:"jaleco",glasses:!0,glow:0,tint:"#E8E2D8",...n});var nt=(n,e,t=0)=>G0(e,n+t)-n,Hi=(n,e,t,i,s={})=>{let o=Array.isArray(e)?e:[e],r=s.size||72,a={w:Math.max(720,Math.max(...o.map(c=>c.length))*r*.66+90),...s},l=ye(vt(Array.isArray(e)?e:[e],{bg:"#2A2A34",fg:"#F2C14E",size:72,w:720,h:150,...a}),t,t*(a.h||150)/(a.w||720));return l.position.set(...i),l.renderOrder=4,n.add(l),l},G4=(n,e,t,i,s={})=>Hi(n,e,t,i,{bg:"#FBF7EC",fg:"#2A2A34",...s}),fl=(n,e,t,i,s={})=>Hi(n,e,t,i,{bg:"#6A3AB8",fg:"#FFFFFF",...s});var Gn=new I,Yf=new I,Zf=new I,V4=(n,e)=>{let t=n.userData;t.fOff&&t.fLast&&n.position.equals(t.fLast)&&n.position.sub(t.fOff),t.fOff=null;let i=n.geometry&&n.geometry.parameters;if(!n.visible||!i||!i.width||!e.isPerspectiveCamera)return;e.updateMatrixWorld(),n.updateMatrixWorld(),n.getWorldPosition(Gn);let s=Gn.distanceTo(e.position);if(Gn.project(e),Gn.z>1||Gn.z<-1)return;let o=Math.tan(e.fov*Math.PI/360)*s,r=o*e.aspect,a=n.scale.x,l=i.width*a/2/r,c=i.height*a/2/o,d=.95,h=0,f=0;if(l<d&&(Gn.x+l>d?h=d-(Gn.x+l):Gn.x-l<-d&&(h=-d-(Gn.x-l))),c<d&&(Gn.y+c>d?f=d-(Gn.y+c):Gn.y-c<-d&&(f=-d-(Gn.y-c))),!h&&!f)return;Yf.setFromMatrixColumn(e.matrixWorld,0),Zf.setFromMatrixColumn(e.matrixWorld,1);let p=new I;n.getWorldPosition(p);let g=p.clone().addScaledVector(Yf,h*r).addScaledVector(Zf,f*o),E=n.parent?n.parent.worldToLocal(g).sub(n.parent.worldToLocal(p.clone())):g.sub(p);n.position.add(E),t.fOff=E,t.fLast=n.position.clone()},on=(n,e,t,i=1e9,s)=>{n.material&&n.material.fog&&(n.material.fog=!1,n.material.needsUpdate=!0);let o=Zt(t,t+.2,e)*(1-Zt(i,i+.2,e));n.visible=o>.01,n.scale.setScalar(Math.max(.001,.5+.5*o)),s&&(Is(n,s),V4(n,s))};var cu=(n,e)=>n.pose({armL:[12,8],armR:[50+Math.sin(e*8)*15,30],bob:Math.abs(Math.sin(e*8))*.015}),W4=n=>n.pose({armL:[12,8],armR:[95,0]});var X4=n=>{for(let e of Object.values(n.legs))e.th.visible=!1,e.shin&&(e.shin.visible=!1)},pi=n=>{n.pose({armL:[8,6],armR:[8,6]}),X4(n)};var du=n=>{let e=new I;return n.arms.R.hand.getWorldPosition(e),e};var q4=(n,e=6)=>{let t=[];for(let i=0;i<e;i++){let s=ye(xs(i%2?"\u266A":"\u266B","#F2C14E",150),.35,.28);s.renderOrder=5,n.add(s),t.push(s)}return(i,s,o,r=!0)=>t.forEach((a,l)=>{let c=(i*.5+l/e)%1;a.visible=r,a.position.set(s.x+.4+Math.sin(l*2+i)*.3+c*.4,s.y+c*1.2,s.z),a.material.opacity=Math.sin(c*Math.PI),Is(a,o)})};var $f=n=>{let e=[0,1,2].map(()=>{let t=ye(xs("Z","#B8C8FF",150),.3,.24);return t.renderOrder=5,n.add(t),t});return(t,i,s,o=!0)=>e.forEach((r,a)=>{let l=(t*.35+a/3)%1;r.visible=o,r.position.set(i[0]+l*.6,i[1]+l*.9,i[2]),r.material.opacity=Math.sin(l*Math.PI),r.scale.setScalar(.6+l*.6),Is(r,s)})};var Y4=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76],me=n=>{let e=Y4.indexOf(n);if(e<0)throw new Error("frase "+n);return e};var Z4=(n,e,t,i,s=60)=>{let o=Array.isArray(e)?e:[e],r=Math.max(640,Math.max(...o.map(c=>c.length))*s*.62+80),a=Math.round(s*1.25*o.length/.72+60),l=ye(_f(o,{w:r,h:a,size:s}),t,t*a/r);return l.position.set(...i),l.renderOrder=6,n.add(l),l};var hu=(n,e,t)=>{e<=0||(n.position.x+=Math.sin(t*63)*e,n.position.y+=Math.cos(t*51)*e)},$4=(n,e,t=5,i=7)=>{let s=new He("#FFD8A0",t,i,1.6);return s.position.set(...e),n.add(s),s};var Jf=[["rosa","long","#6B3A22"],["amarelo","afro","#2a1b18"],["azul","bob","#D9B65A"],["verde","long","#3a2418"],["roxo","bun","#3a2030"],["rosa","bob","#22161a"],["amarelo","bun","#8a4a26"],["laranja","long","#1E120C"]],rd=(n,e={})=>{let[t,i,s]=Jf[n%Jf.length];return Bs({outfit:t,hair:i,hairc:s,lash:!0,glow:0,...e})},id=(n=0,e={})=>rd(n,{outfit:"jaleco",glasses:!0,...e}),J4={bg:"#C9361F",fg:"#fff"},K4={bg:"#2F5A9A",fg:"#fff"};var Q4=(n,e=.35,t="#E8667F")=>{let i=ye(xs("\u2665",t,170),e,e*.8);return i.renderOrder=6,n.add(i),i},fu=(n,e=120)=>{let t=n*e/60%1;return 1+.18*Math.exp(-t*9)+.1*Math.exp(-Math.max(0,t-.22)*12)*(t>.22?1:0)};var Kf=n=>le(512,400,e=>{e.clearRect(0,0,512,400),e.fillStyle="#F2A6B4";for(let[t,i,s]of[[170,170,110],[300,150,120],[380,210,90],[230,250,100],[130,250,70]])e.beginPath(),e.arc(t,i,s,0,7),e.fill();e.fillStyle="#E08A9A",e.fillRect(250,300,50,80),e.strokeStyle="#D0788A",e.lineWidth=9;for(let t=0;t<9;t++)e.beginPath(),e.arc(150+t%3*100,130+Math.floor(t/3)*70,34,t,t+2.4),e.stroke();if(n){let t=e.createRadialGradient(270,230,5,270,230,120);t.addColorStop(0,"rgba(255,240,120,1)"),t.addColorStop(1,"rgba(255,200,60,0)"),e.fillStyle=t,e.beginPath(),e.arc(270,230,120,0,7),e.fill()}}),j4=(n,e,t=1.6)=>{let i=ye(Kf(!1),t,t*.78),s=ye(Kf(!0),t,t*.78);for(let o of[i,s])o.position.set(...e),o.renderOrder=4,n.add(o);return s.position.z+=.01,s.visible=!1,o=>{s.visible=o}};var ey=(n,e)=>{let t=bf(n,e,4.2,1.6,{bg:"#2F5A48",fg:"#F4F0E4",size:64,font:"Caveat",w:1024,h:390});return t.position.set(0,2.3,-3.38),t},Bi=(n,e,t=-.1)=>{for(let i of e){n.add(A(1,.06,.6,v("#C8A27A"),i,.75,t));for(let[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(A(.05,.75,.05,v("#6A6E78"),i+s*.44,.37,t+o*.25))}};var uu=n=>ey(n,["x\xB2 + 3x = 10","x = ?"]);var Qf=n=>(e,t)=>e.pose({armL:[35,45],armR:[35,45],lean:n*-5});var ty=(n,e,t,i,s={})=>{let o=Array.isArray(e)?e:[e],r=s.size||60,a=Math.round(Math.max(640,Math.max(...o.map(h=>h.length))*r*.6+220)),l=Math.round(r*1.2*o.length+230),c=Sf(o,{w:a,h:l,size:r,bg:s.bg||"#EFE6FF",fg:s.fg||"#4A2A8A",tail:s.tail||"left"}),d=ye(c,t,t*l/a);return d.position.set(...i),d.renderOrder=6,n.add(d),d},ny=(n,e,t,i={})=>{let s=t.map(([r,,a,l=1.6,c={}])=>ty(n,r,l,a,{...i,...c})),o=t.map(([,r])=>typeof r=="number"?r:nt(e,r));return(r,a)=>s.forEach((l,c)=>on(l,r,o[c],i.keep?1e9:c+1<o.length?o[c+1]-.1:1e9,a))};var iy=(n,e,t,i,s={})=>{let o=s.w||900,r=s.h||220,a=document.createElement("canvas");a.width=o,a.height=r;let l=a.getContext("2d"),c=new qn(a);c.colorSpace=Ot;let d=new x(new ne(t,t*r/o),new Xe({map:c,transparent:!0,toneMapped:!1}));d.position.set(...e),d.renderOrder=6,n.add(d);let h="";return d.userData.upd=f=>{let p=i(f);p!==h&&(h=p,l.clearRect(0,0,o,r),l.fillStyle=s.bg||"#1E2230",l.beginPath(),l.roundRect(0,0,o,r,30),l.fill(),l.fillStyle=s.fg||"#F2C14E",l.font=`900 ${s.size||110}px Inter`,l.textAlign="center",l.textBaseline="middle",l.fillText(p,o/2,r/2+6),c.needsUpdate=!0)},d.userData.upd(0),d};var jf=["#E8667F","#F2C14E","#43C4B4","#9A6AE8","#FF8A3A","#4A86C7","#7BC86A"];var sy=(n={})=>le(256,256,e=>{if(e.clearRect(0,0,256,256),e.strokeStyle="#1A1A24",e.fillStyle="#1A1A24",e.lineWidth=11,e.lineCap="round",n.gafas&&(e.lineWidth=8,e.beginPath(),e.arc(88,108,32,0,7),e.stroke(),e.beginPath(),e.arc(168,108,32,0,7),e.stroke(),e.beginPath(),e.moveTo(120,108),e.lineTo(136,108),e.stroke(),e.lineWidth=11),e.beginPath(),e.arc(88,108,11,0,7),e.fill(),e.beginPath(),e.arc(168,108,11,0,7),e.fill(),n.enfado?(e.beginPath(),e.moveTo(52,58),e.lineTo(118,80),e.stroke(),e.beginPath(),e.moveTo(204,58),e.lineTo(138,80),e.stroke(),e.beginPath(),e.arc(128,215,40,Math.PI*1.2,Math.PI*1.8),e.stroke()):(e.beginPath(),e.arc(128,150,50,.15*Math.PI,.85*Math.PI),e.stroke()),n.pelo){e.lineWidth=8;for(let t=0;t<5;t++)e.beginPath(),e.moveTo(90+t*19,40),e.quadraticCurveTo(80+t*19,15,100+t*19,4),e.stroke()}if(n.pest){e.lineWidth=6;for(let t of[88,168])for(let i of[-14,0,14])e.beginPath(),e.moveTo(t+i,92),e.lineTo(t+i*1.4,76),e.stroke()}}),eu={},oy=(n,e,t={})=>{let i=new ie,s=new x(new at(.3,24,18),new ue({color:e,roughness:.25,metalness:.05,emissive:e,emissiveIntensity:.12}));s.scale.set(1,1.18,1),s.castShadow=!0,i.add(s);let o=new x(new Yt(.05,.08,10),v(e));o.position.y=-.38,o.rotation.x=Math.PI,i.add(o),t.hilo!==!1&&i.add(A(.008,.9,.008,v("#EDE7DA"),0,-.85,0,!1));let r=JSON.stringify(t),a=ye(eu[r]||(eu[r]=sy(t)),.42,.42);if(a.position.set(0,.02,.3),a.renderOrder=3,a.castShadow=!1,i.add(a),a.visible=!!t.cara,i.userData.cara=a,t.gorro){let l=new x(new Yt(.13,.32,16),new ue({map:ry(t.gorro),roughness:.6}));l.position.set(.05,.48,0),l.rotation.z=-.15,i.add(l);let c=new x(new at(.04,10,8),v("#F2C14E"));c.position.set(.09,.65,0),i.add(c)}return n.add(i),i},ry=n=>le(128,128,e=>{e.fillStyle=n,e.fillRect(0,0,128,128),e.fillStyle="#FBF7EC";for(let t=0;t<6;t++)e.fillRect(0,t*24,128,10)});var ay=(n,e,t=0,i=2.2,s=.06)=>{n.position.y=i+Math.sin(e*1.6+t*1.7)*s,n.rotation.z=Math.sin(e*1.1+t)*.08},ol=(n,e,t,i=5,s=2.3,o=1)=>{let r=pe(o),a=[];for(let l=0;l<i;l++){let c=oy(n,jf[(l+o)%jf.length]);c.position.set(e+(r()-.5)*.9,s+r()*.5,t+(r()-.5)*.4),a.push([c,c.position.y])}return l=>a.forEach(([c,d],h)=>ay(c,l,h+o,d,.05))};var pT=(()=>{let n=[];for(let e of[-1,1])for(let t of[0,1])for(let i=0;i<5;i++)n.push([e*(2.9+t*.75),-2+i*.8,e*-Math.PI/2]);return n})();var pu=(n,e,t,i=2)=>{n.add(A(i,.08,.5,v("#A87A52"),e,.5,t)),n.add(A(i,.5,.08,v("#A87A52"),e,.8,t-.24));for(let s of[-1,1])n.add(A(.08,.5,.45,v("#3A3A44"),e+s*(i/2-.15),.25,t))};var ly=(n,e,t,i,s="#F2C14E",o=150)=>{let r=ye(xs(e,s,o),t,t*.8);return r.position.set(...i),r.renderOrder=6,n.add(r),r};var cy=-.28;var ll=(n,e,t)=>{n.add(A(.12,3,.12,v("#4A4A54",{metalness:.5}),e,1.5,t)),n.add(A(1.3,.9,.06,v("#F4F0E4"),e,3.05,t+.1)),n.add(A(.5,.36,.07,v("#C9361F"),e,2.85,t+.11));let i=new x(new jt(.23,.02,8,24),v("#E0602A"));i.rotation.x=Math.PI/2,i.position.set(e,2.68,t+.38),n.add(i)};te.tiendaIn=(n,e)=>{n.background=new j("#07060E");let t=e.col||"#C8602E",i=new x(new ne(3.4,4.4),v("#3A3448",{roughness:1}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);let s=v(t,{roughness:.9,side:yt,emissive:t,emissiveIntensity:e.glow??.12});s.depthWrite=!1;for(let l of[-1,1]){let c=A(.03,2.58,4.4,s,l*.82,1,0);c.rotation.z=l*.675,n.add(c)}let o=new ir;o.moveTo(-1.65,0),o.lineTo(1.65,0),o.lineTo(0,2.05),o.lineTo(-1.65,0);let r=new x(new Ia(o),s);r.position.z=-2.2,n.add(r);let a=A(.02,1.9,.01,v("#3A2A22"),0,.95,-2.18);n.add(a),n.add(new he("#FFC890","#2A2440",e.dim?.25:.55))};var kt=(n,e,t,i={})=>{let s=i.pose;return n({x:e,z:t,y:cy,...i,pose:(o,r)=>{pi(o),s&&s(o,r)}})};var dy=(n,e,t)=>{let i=t.map(([o,,r,a=1.6,,l=60])=>Z4(n,o,a,r,l)),s=t.map(([,o])=>typeof o=="number"?o:nt(e,o));return(o,r)=>i.forEach((a,l)=>on(a,o,s[l],t[l][4]??(l+1<s.length?s[l+1]-.1:1e9),r))};var hy=[[-1.6,1.2],[0,1.2],[1.6,1.2],[-1.6,-.2],[1.6,-.2]],ad=(n,e)=>hy.map(([t,i],s)=>kt(o=>s%2?rd(s+1,o):Bs({outfit:["laranja","azul","hero"][s%3],glow:0,...o}),t,i,{eyes:e?e(s):[[0,n||"look"]]}));var fy={amanecer:{exposure:1.02,bloom:.38,vig:.5},dia:{exposure:1,bloom:.32,vig:.45},tarde:{exposure:1,bloom:.45,vig:.55},tormenta:{exposure:.95,bloom:.35,vig:.65},noche:{exposure:1.05,bloom:.55,vig:.62}},ld={W:[[0,1.8,8.5],[0,1.25,0],[0,1.7,7.6],[0,1.2,0]],M:[[0,1.4,5],[0,1.1,0],[0,1.4,4.5],[0,1.1,0]],C:[[0,1.45,3.3],[0,1.25,0],[0,1.45,2.9],[0,1.28,0]]};var uy=n=>n.ambo&&n.ambo.mode||(n.amb==="barco"&&n.ambo&&n.ambo.storm?"tormenta":n.ambo&&n.ambo.night?"noche":"dia"),py=(n,e,t,i,s=2.2)=>{let o={y:Hi,w:G4,p:fl,r:(l,c,d,h)=>Hi(l,c,d,h,J4),b:(l,c,d,h)=>Hi(l,c,d,h,K4)},r=t.map(([l,,c="y",d=i,h=s])=>o[c](n,l,h,d)),a=t.map(([,l])=>typeof l=="number"?l:nt(e,l));return(l,c)=>r.forEach((d,h)=>{let f=t[h][5],p=typeof f=="number"&&f!==1?f:f||h+1>=a.length?99:a[h+1]-.15;on(d,l,a[h],p,c)})},my=n=>n.traverse(e=>{e.isMesh&&e.renderOrder>=4&&e.material&&e.material.isMeshBasicMaterial&&e.material.map&&!e.userData.noDim&&e.material.color.set("#CFC9BE")}),mu=(n,e,t)=>({amb:n.amb||"playa",ambo:n.ambo||{},fov:n.fov||32,atores:n.A||[],look:{...fy[uy(n)],...n.look||{}},lookFn:n.lookFn,extra:(i,s,o)=>{let r=n.L?py(i,e,n.L,n.lp||[0,2.25,0],n.lw||1.6):null,a=n.H?dy(i,e,n.H):null,l=n.P?ny(i,e,n.P):null,c=n.x?n.x(i,o,s):null;return my(i),{update:(d,h,f)=>{n.shake&&hu(f,n.shake(d),d),r&&r(d,f),a&&a(d,f),l&&l(d,f),c&&c(d,f,h)}}},c:n.cam||n.c||ld.M,k:n.k??1,range:n.range,blur:n.blur}),ze=(n,e)=>O4(n,(t,i)=>mu(e(t,i),i,t));var Kt=(n,e,t)=>k4(n,e,t.map(i=>(s,o)=>mu(i(s,o),o,s)));var gy=(n,e)=>n.pose({armL:[12,8],armR:[70+Math.abs(Math.sin(e*7))*70,40],lean:Math.sin(e*7)*3});var cd=(n,e)=>n.pose({armL:[12,8],armR:[135,155],bob:Math.abs(Math.sin(e*10))*.02});var ul=(n,e,t,i={})=>{let s=i.pose;return n({x:e,z:t,y:-.55,...i,pose:(o,r)=>{pi(o),s&&s(o,r)}})};var rs=(n,e,t=0,i=t,s=0,o=3)=>({move:r=>[Fs(n,e,Zt(s,o,r)),0,Fs(t,i,Zt(s,o,r))],pose:(r,a)=>a>s&&a<o?r.walk(a*1.4):r.pose()}),Ey=(n,e,t,i=3.2,s=1.7)=>{let o=Hi(n,["CAP\xCDTULO "+e],1.3,[0,s+.45,i],{bg:"#2A2A34",fg:"#F2C14E"}),r=fl(n,[t],Math.max(2.2,t.length*.11),[0,s,i],{size:76});return(a,l)=>{on(o,a,.05,1e9,l),on(r,a,.35,1e9,l)}},Us=(n,e,t,i,s={},o,r)=>ze(n,()=>({amb:i,ambo:s,cam:o||[[-1.4,2,9.5],[0,1.6,3.4],[1.4,1.9,8.8],[0,1.6,3.4]],blur:10,look:{vig:.72},x:(a,l,c)=>{let d=Ey(a,e,t,3.4),h=r?r(a):null;return(f,p,g)=>{d(f,p),h&&h(f,p)}}}));var gn=-1.7,Mn=-.3;var dd=(n=0,e=4,t=1.45)=>[[gn+.35+n,t+.15,Mn+e],[gn+n,t,Mn],[gn+.2+n,t+.12,Mn+e-.35],[gn+n,t,Mn]];var yy=(n,e)=>n.pose({armL:[70+Math.sin(e*16)*5,75],armR:[70+Math.cos(e*15)*5,75],head:6});te.gim=(n,e={})=>{n.background=new j("#0C0A1E"),n.fog=new fe("#140E2C",.03);let t=fn(30,30,"#A8743E");n.add(t);let i=new x(new Pa(1.75,1.83,48),new Xe({color:"#F4F0E4",transparent:!0,opacity:.55}));i.rotation.x=-Math.PI/2,i.position.set(0,.012,0),n.add(i);let s=A(.08,.005,30,new Xe({color:"#F4F0E4",transparent:!0,opacity:.45}),0,.012,0,!1);s.rotation.y=Math.PI/2,n.add(s);let o=v("#2E3A6A",{roughness:.9});n.add(A(30,8,.3,o,0,4,-6.2));for(let g of[-1,1])n.add(A(.3,8,30,o,g*9.5,4,0));n.add(A(30,1.1,.32,v("#C9361F"),0,.55,-6.05));for(let g of[-1,1])ll(n,g*5.6,-6);fl(n,["FIESTA DE FIN DE CURSO"],5.4,[0,4.6,-6]),e.globos!==!1&&(ol(n,-3.6,-5.4,6,2.9,1),ol(n,3.6,-5.4,6,2.9,3),ol(n,-7.5,-3.5,5,2.6,5),ol(n,7.5,-3.5,5,2.6,2));let r=new ie;r.add(A(1.8,.95,.7,v("#1A1A24",{metalness:.3}),0,.47,0)),r.add(A(1.8,.04,.7,v("#3A3A48"),0,.96,0));let a=ct(1.6,.18,"#5AC8FF",1.4);a.position.set(0,.7,.36),r.add(a);for(let g of[-1,1])r.add(A(.55,1.3,.5,v("#14141A"),g*1.3,.65,0));r.position.set(3.4,0,-2.6),n.add(r);let l=new ue({color:"#E8ECF4",metalness:.95,roughness:.18,emissive:"#5A5A7A",emissiveIntensity:.35,flatShading:!0}),c=new x(new Fa(.42,2),l);c.position.set(0,4.6,-.6),n.add(c),n.add(A(.02,2.5,.02,v("#888"),0,6.1,-.6,!1)),n.userData.bola=c;let d=pe(5),h=[],f=["#FF5A9A","#5AC8FF","#F2C14E","#B48AE8","#FFFFFF"];for(let g=0;g<46;g++){let E=Ne(f[g%5],.16+d()*.14,.8),m=d();m<.55?E.position.set((d()-.5)*17,.8+d()*6,-6):E.position.set((m<.78?-1:1)*9.3,.8+d()*6,-5+d()*8),E.userData.p=d()*6,n.add(E),h.push(E)}if(n.userData.dots=h,e.gente!==!1){let g=[],E=pe(12);for(let m=0;m<3;m++)for(let u=0;u<18;u++){let T=-7.5+u*.88+m%2*.4+(E()-.5)*.2;Math.abs(T-3.4)<1.6&&m===0||g.push([T,-3.4-m*.8,0])}for(let m of[-1,1])for(let u=0;u<2;u++)for(let T=0;T<6;T++)g.push([m*(4.6+u*.9+T%2*.3),-2.2+T*1,0]);Ds(n,g,{h:1.55,tint:e.oscuro?"#2A2A40":"#C8C0E8",raised:e.raised??.25,jump:e.salta??.05})}if(e.oscuro){n.add(new he("#2A3060","#0A0A14",.22)),l.emissiveIntensity=.05;return}n.add(new he("#9A8AE8","#2A1A3A",.75));for(let[g,E]of[[-5,"#FF5A9A"],[5,"#5AC8FF"],[0,"#B48AE8"]]){let m=new He(E,10,14,1.4);m.position.set(g,4.5,-2.5),n.add(m)}let p=new vn("#FFE8D0",e.foco?18:40,22,.9,.6,1.2);if(p.position.set(0,9,5),p.target.position.set(0,0,-1),p.castShadow=!0,n.add(p,p.target),e.foco){let g=e.focoX??0,E=e.focoZ??.2,m=new vn("#FFF6E0",90,14,.22,.4,1.1);m.position.set(g,8,E+3),m.target.position.set(g,0,E),m.castShadow=!0,n.add(m,m.target);let u=new x(new qt(1.25,40),new Xe({color:"#FFF6E0",transparent:!0,opacity:.28,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(g,.015,E),n.add(u),n.userData.foco=[m,u]}};te.bano=(n,e={})=>{n.background=new j("#C8D8DC"),n.fog=new fe("#C8D8DC",.04),n.add(un(14,14,"#DDE6EA","#C8D2D8",12));let t=le(512,512,a=>{a.fillStyle="#CFE6E4",a.fillRect(0,0,512,512),a.strokeStyle="#A8C4C2",a.lineWidth=4;for(let l=0;l<=8;l++)a.beginPath(),a.moveTo(l*64,0),a.lineTo(l*64,512),a.moveTo(0,l*64),a.lineTo(512,l*64),a.stroke()});t.wrapS=t.wrapT=zt,t.repeat.set(4,1.5);let i=new x(new ne(14,5),new ue({map:t,roughness:.5}));i.position.set(0,2.5,-1.4),i.receiveShadow=!0,n.add(i),n.add(A(1.4,1.95,.06,v("#8A9098",{metalness:.6}),0,1.72,-1.36));let s=new x(new ne(1.28,1.82),new ue({color:"#B8D2E0",metalness:.9,roughness:.08,emissive:"#5A7A8A",emissiveIntensity:.35}));s.position.set(0,1.72,-1.32),n.add(s),n.add(A(1.1,.16,.55,v("#F4F6F8",{roughness:.3}),0,.86,-1.1)),n.add(A(.3,.78,.3,v("#E8ECEE"),0,.39,-1.2));let o=A(.05,.2,.05,v("#B8BCC4",{metalness:.8}),0,1.02,-1.28);n.add(o);for(let a of[-1,1])for(let l=0;l<2;l++)n.add(A(.06,2.1,1.2,v("#6AA8C8"),a*(2+l*1.3),1.05,-.7));let r=ct(2.4,.14,"#F4FAFF",1.6);r.position.set(0,3.2,-1.3),n.add(r),n.add(new he("#F4FAFF","#8A9AA0",1.1)),n.add(Be("#F4FAFF",1.6,[2,6,5],8,30))};te.pasilloI=(n,e={})=>{n.background=new j("#2A2438"),n.fog=new fe("#3A3048",.05),n.add(un(8,60,"#B8B0A0","#A89F8E",30));let t=v("#D8CFB8",{roughness:.9});for(let c of[-1,1])n.add(A(.3,4,60,t,c*2.6,2,-20));n.add(A(6,.3,60,v("#C8C0AA"),0,4,-20));let i=["#4A86C7","#36AEA2","#E8667F","#F2C14E","#7F6BC4"];for(let c=0;c<26;c++)for(let d of[-1,1]){let h=2-c*.62,f=i[(c+(d>0?2:0))%5];n.add(A(.42,1.9,.58,v(f,{roughness:.5,metalness:.2}),d*2.22,.95,h));for(let p=0;p<3;p++)n.add(A(.01,.02,.3,v("#1A1A24"),d*2,1.55+p*.06,h,!1))}for(let c=0;c<7;c++){let d=ct(1,.6,"#FFF0D8",1.3);d.rotation.x=Math.PI/2,d.position.set(0,3.84,1-c*4),n.add(d)}let s=new ie;s.add(A(2.4,2.8,.2,v("#6A3AB8"),0,1.4,0));let o=ct(2,2.4,"#FFB2E0",1.6);o.position.set(0,1.35,.12),s.add(o);let r=ur(["GIMNASIO"],1.6,{bg:"#F2C14E",fg:"#2A2A34"});r.position.set(0,3.2,.12),s.add(r),s.position.set(0,0,-16),n.add(s);let a=new He("#FF8AD0",6,10,1.4);a.position.set(0,2,-15),n.add(a),n.add(new he("#FFF0D8","#6A5A48",.9));let l=new He("#FFF0D8",9,12,1.4);l.position.set(0,3.5,1),n.add(l)};te.estudio=(n,e={})=>{n.background=new j("#E8E4DC"),n.fog=new fe("#E8E4DC",.035),n.add(fn(20,20,"#C89A62")),n.add(A(20,5,.3,v("#F4F0E8"),0,2.5,-3.6));let t=new x(new ne(9,2.2),new ue({color:"#C8DCE8",metalness:.85,roughness:.1,emissive:"#7A8A9A",emissiveIntensity:.3}));t.position.set(0,1.5,-3.44),n.add(t),n.add(A(9,.05,.05,v("#B8BCC4",{metalness:.8}),0,1.05,-3.2));let i=ur(["UNIVERSIDAD DE OXFORD \xB7 2015"],3.6,{bg:"#2F5A9A",fg:"#FFFFFF"});i.position.set(0,3.25,-3.4),n.add(i),n.add(new he("#FFFFFF","#B8A890",1.05)),n.add(Be("#FFF4E0",2,[-5,8,6],10,40))};var Ay=(n,e,t,i="14")=>{let s=new ie,o=v("#4A5060",{metalness:.6,roughness:.4}),r=new ue({color:"#BFE0F0",transparent:!0,opacity:.28,roughness:.05,metalness:.3});s.add(A(2.8,.08,1.2,o,0,2.35,-.1));for(let f of[-1,1])s.add(A(.08,2.35,.08,o,f*1.35,1.17,-.6));let a=new x(new ne(2.6,1.9),r);a.position.set(0,1.25,-.62),s.add(a);let l=new x(new ne(1,1.9),r);l.rotation.y=Math.PI/2,l.position.set(-1.35,1.25,-.15),s.add(l),s.add(A(1.8,.06,.4,v("#8E6242"),.2,.5,-.4));for(let f of[-1,1])s.add(A(.06,.5,.3,o,.2+f*.8,.25,-.4));let c=ct(.9,1.4,"#F2A8C8",.9);c.position.set(.9,1.3,-.6),s.add(c);let d=A(.06,2.8,.06,o,1.6,1.4,.3);s.add(d);let h=ye(vt(["BUS "+i],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:420,h:150}),.55,.2);return h.position.set(1.6,2.6,.34),s.add(h),s.position.set(e,0,t),n.add(s),s},Ty=(n,e,t)=>{let i=new ie;i.add(A(1.7,2.1,1.2,v("#2E7D6A",{roughness:.6}),0,1.05,0)),i.add(A(1.9,.1,1.5,v("#C9361F"),0,2.2,.15));let s=ct(1.2,.7,"#FFE9B8",1.2);s.position.set(0,1.35,.61),i.add(s);let o=pe(3);for(let a=0;a<8;a++)i.add(A(.22,.3,.02,v(["#F2C14E","#E8667F","#4A86C7","#5FB04A"][a%4]),-.7+a%4*.46,.55+Math.floor(a/4)*.36,.62,!1));let r=ye(vt(["QUIOSCO"],{bg:"#FBF7EC",fg:"#2E7D6A",size:90,w:520,h:150}),.9,.26);return r.position.set(0,2.42,.75),i.add(r),i.position.set(e,0,t),n.add(i),i};te.parada=(n,e={})=>{te.barrio(n,{dusk:!e.dia,...e}),Ay(n,e.enfrente?.4:-1,-.85,e.enfrente?"27":"14"),e.enfrente||Ty(n,3.6,-.9);let t=ur(["INSTITUTO"],2.4,{bg:"#2F5A9A",fg:"#FFFFFF"});t.position.set(-4.5,3.6,-2.2),n.add(t);for(let s of[-6,6]){let o=new ie;o.add(A(.08,3.6,.08,v("#3A3E48",{metalness:.6}),0,1.8,0));let r=Ne("#FFE2A8",.7,.9);r.position.y=3.6,o.add(r),o.position.set(s,0,.9),n.add(o)}let i=new He("#FFD9A0",6,8,1.4);i.position.set(-1,2.6,.4),n.add(i)};te.patio=(n,e={})=>{n.background=new j("#9FC8E8"),n.fog=new fe("#CFE0EE",.02),Ze(n,-100,400,200,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),n.add(un(40,40,"#C8BCA8","#B8AC98",20)),n.add(A(30,6,.4,v("#E8D2B0"),0,3,-5.5));for(let i=0;i<9;i++)for(let s=0;s<2;s++){let o=ct(1.2,.9,"#BFE0F0",.4);o.position.set(-8+i*2,2.2+s*2,-5.28),n.add(o)}let t=ur(["INSTITUTO"],2.6,{bg:"#2F5A9A",fg:"#FFFFFF"});t.position.set(0,5.3,-5.25),n.add(t),ll(n,-5.5,-5.1),ll(n,5.5,-5.1);for(let i of[-8,8])pt(n,i,-3.5,1.2,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(i));n.add(new he("#E9EEFF","#6A5A4A",1.05)),n.add(Be("#FFF0D8",2.6,[-10,14,10],14,50))};var vy=(n,e,t,i=1)=>{let s=new ie;s.add(A(.3*i,.3*i,.3*i,v("#C9361F"),0,.15*i,0)),s.add(A(.08*i,.3*i,.08*i,v("#6A4224"),0,.4*i,0)),[[.55,.6,.55],[.45,.55,.95],[.32,.45,1.3]].forEach(([l,c,d])=>{let h=new x(new Yt(l*i,c*i,14),v("#2E7D4A",{roughness:.8}));h.position.y=d*i,h.castShadow=!0,s.add(h)});let o=ye(xs("\u2605","#F2C14E",160),.3*i,.24*i);o.position.y=1.62*i,s.add(o);let r=[],a=pe(3);for(let l=0;l<16;l++){let c=a()*6.28,d=.45+a()*1,h=(1.4-d)*.42,f=Ne(["#FF5A5A","#F2C14E","#5AC8FF","#FFFFFF"][l%4],.12*i,.9);f.position.set(Math.cos(c)*h*i,d*i,Math.sin(c)*h*i+.05),s.add(f),r.push(f)}return s.position.set(e,0,t),n.add(s),s.userData.L=r,s},nd=(n,e,t,i,s,o="#F2C14E",r=.18)=>{for(let l=0;l<=26;l++){let c=l/26,d=Ne(l%2?o:"#E8344A",.14,.85);d.position.set(e+(t-e)*c,i-Math.sin(c*Math.PI)*r,s),n.add(d)}},My=()=>le(256,256,n=>{n.clearRect(0,0,256,256),n.strokeStyle="#FFFFFF",n.lineWidth=14,n.lineCap="round";for(let e=0;e<6;e++)n.save(),n.translate(128,128),n.rotate(e*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-100),n.moveTo(0,-60),n.lineTo(-25,-85),n.moveTo(0,-60),n.lineTo(25,-85),n.stroke(),n.restore()});te.aulaN=(n,e={})=>{te.aula(n,e),nd(n,-2.2,2.2,3.25,-3.3),nd(n,-6,-2.4,3.5,-3.3,"#5FB04A"),nd(n,2.4,6,3.5,-3.3,"#5FB04A"),vy(n,-3,-2.6,1.1);let t=My();for(let[s,o]of[[3.2,2.8],[3.9,2.2],[4.5,2.9],[-4.2,2.4],[-4.8,1.9]]){let r=ye(t,.5,.5);r.position.set(s,o,-3.4),r.castShadow=!1,n.add(r)}let i=ye(vt(["\xA1FELICES FIESTAS!"],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:900,h:150}),2.4,.4);i.position.set(0,3.7,-3.35),n.add(i),$4(n,[0,2.6,1],4,8)};te.patioN=(n,e={})=>{if(te.patio(n,e),e.otono){let t=pe(7);for(let i=0;i<60;i++){let s=A(.12,.01,.08,v(["#E8843E","#C9361F","#F2C14E"][i%3]),(t()-.5)*12,.012,(t()-.5)*6,!1);s.rotation.y=t()*3,n.add(s)}pu(n,.3,-.6,2)}if(e.nieve){let t=A(40,.03,40,v("#F4F6FA",{roughness:.9}),0,.015,0);t.receiveShadow=!0,n.add(t),n.background=new j("#B8C8DC"),n.fog=new fe("#D8E2EE",.05)}};var mT=Math.PI/180;var Sy=(n,e,t)=>{[-1,1].forEach(s=>n.add(A(.08,2,.08,v("#E8E2D2"),e+s*1.1,1,t)));let i=ye(vt(["META"],{bg:"#E8447A",fg:"#FFFFFF",size:90,w:700,h:150}),2.2,.47);i.position.set(e,2,t),n.add(i)};te.pista=(n,e={})=>{n.background=new j("#8FC0E8"),n.fog=new fe(e.tarde?"#F2C8A0":"#D8E6EE",.014),Ze(n,-200,700,260,e.tarde?[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]]:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]]);let t=pe(e.seed||9),i=["#2E4F2C","#3B6636","#55813F","#A9B65A"],s=new x(new ne(300,300),v("#5E9A48",{roughness:1}));if(s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),e.parque){let o=new x(new ne(200,4.2),v("#C8AA7A",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,.4),o.receiveShadow=!0,n.add(o);for(let r=0;r<70;r++){let a=-60+r*1.9+t()*1.2;pt(n,a,-3.2-t()*7,1.2+t()*.7,i,r),r%2&&pt(n,a+.8,4.2+t()*5,1.1+t()*.6,i,r+90)}for(let r=0;r<12;r++)pu(n,-40+r*7,-2.4,1.6)}else{let o=le(1024,256,l=>{l.fillStyle="#C8553A",l.fillRect(0,0,1024,256);let c=pe(2);for(let d=0;d<3e3;d++)l.fillStyle=`rgba(80,20,10,${c()*.18})`,l.fillRect(c()*1024,c()*256,2,2);l.fillStyle="#F4F0E8";for(let d=0;d<=5;d++)l.fillRect(0,8+d*48,1024,4)});o.wrapS=zt,o.repeat.set(30,1);let r=new x(new ne(200,6),new ue({map:o,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(0,.01,.3),r.receiveShadow=!0,n.add(r);for(let l=0;l<5;l++){let c=A(80,.45,.9,v(["#2F5A9A","#3A6AB0"][l%2],{roughness:.7}),0,.22+l*.45,-5.2-l*.9);c.receiveShadow=!0,n.add(c)}let a=[];for(let l=0;l<5;l++)for(let c=0;c<70;c++)t()<(e.lleno?.85:.5)&&a.push([-34+c+t()*.4,-5.2-l*.9,.45+l*.45]);Ds(n,a,{h:1.3,seed:3,raised:.45});for(let l=0;l<18;l++)pt(n,-60+l*7+t()*2,-12-t()*6,1.6+t()*.8,i,l);if(e.meta!==void 0){let l=le(64,512,d=>{for(let h=0;h<32;h++)for(let f=0;f<4;f++)d.fillStyle=(h+f)%2?"#111":"#FFF",d.fillRect(f*16,h*16,16,16)}),c=new x(new ne(.5,6),new ue({map:l,roughness:.8}));c.rotation.x=-Math.PI/2,c.position.set(e.meta,.015,.3),n.add(c),Sy(n,e.meta,-2.9)}}n.add(new he("#EAF4FF","#5A6A4A",1)),n.add(Be(e.tarde?"#FFC890":"#FFF0D0",2.8,[-8,18,8],16,80))};te.polid=(n,e={})=>{n.background=new j("#1A1E2C"),n.fog=new fe("#2A2E40",.03),n.add(fn(30,30,"#C8904E"));let t=v("#D8D2C2",{roughness:.9});n.add(A(30,9,.3,t,0,4.5,-8.2));for(let r of[-1,1])n.add(A(.3,9,30,t,r*9.5,4.5,0));n.add(A(30,1.2,.32,v("#2F5A9A"),0,.6,-8.05));for(let r of[-1,1])ll(n,r*6.6,-7.9);for(let r=0;r<4;r++){let a=A(18,.45,.8,v(["#C9361F","#B02A18"][r%2],{roughness:.7}),0,.22+r*.45,-4.6-r*.8);a.receiveShadow=!0,n.add(a)}let i=pe(e.seed||21),s=[];for(let r=0;r<4;r++)for(let a=0;a<22;a++)i()<(e.vacio?.15:.9)&&s.push([-8.4+a*.8+i()*.2,-4.6-r*.8,.45+r*.45]);Ds(n,s,{h:1.35,seed:5,raised:e.raised??.6}),fl(n,["OLIMPIADAS DEL INSTITUTO \u{1F3C6}"],4.6,[0,5,-8],{bg:"#2F5A9A"});for(let r=0;r<4;r++)for(let a of[-1,1]){let l=Ne("#FFF6E0",1.2,.8);l.position.set(a*(2+r*2.2),7.4,-3),n.add(l)}n.add(new he("#FFF6E8","#6A5040",1.15));let o=new vn("#FFF2DC",60,26,.9,.6,1.1);o.position.set(1,10,5),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target)};var Tr={exposure:1,bloom:.28,vig:.55},Ns={exposure:1,bloom:.4,vig:.68},xn={amb:"cocina",look:Tr},pn={amb:"cocina",ambo:{night:!0},look:Ns},gu={amb:"banoC",look:{exposure:1,bloom:.25,vig:.6}},as={amb:"pasilloC",look:Tr},ui={amb:"cuartoYo",look:Tr},hd={amb:"cuartoYo",ambo:{night:!0},look:Ns},cl={amb:"cuartoP",look:Tr},ls={amb:"cuartoP",ambo:{night:!0},look:Ns},Do={amb:"oficina",look:{exposure:1,bloom:.3,vig:.5}},Ui={amb:"aula",look:{exposure:1,bloom:.25,vig:.5}},xt={amb:"gris",look:{exposure:1.05,bloom:.35,vig:.6}},tu={amb:"lab",look:{exposure:1.08,bloom:.35}},cs=(n={})=>Bs({outfit:"papa",s:1.15,glow:0,tint:"#EADCCB",...n}),it=(n={})=>cs({glow:.12,...n}),Er=(n={})=>it({outfit:"papaT",...n}),st=(n={})=>au({s:.8,glow:0,...n}),Hn=(n={})=>au({s:.8,...n}),fi=(n={})=>Bs({outfit:"verde",hair:"long",hairc:"#3a2418",lash:!0,glow:0,...n}),_y=(n={})=>Bs({outfit:"terno",glasses:!0,glow:0,s:1.05,...n}),yr=n=>n.pose({armL:[14,4],armR:[14,4],lean:3}),Eu=n=>n.pose({armL:[12,8],armR:[85,75],head:10});var Ar=n=>n.pose({armL:[12,8],armR:[10,6],head:10}),yu=(n,e)=>n.pose({armL:[12,8],armR:[12,8],bob:Math.sin(e*1.6)*.02,head:-3}),by=n=>n.pose({armL:[12,8],armR:[120,40]});var sd=(n,e)=>n.pose({armL:[12,8],armR:[10,6],head:20,lean:16,bob:Math.sin(e*1.5)*.006}),At=(n,e,t=0,i=2.2)=>[[n+.1,e+.08,t+i],[n,e,t],[n,e+.05,t+i-.3],[n,e,t]],tt=(n=0,e=1.5,t=0,i=5.2,s=1.2)=>[[n-.4,e,t+i],[n,s,t],[n+.4,e,t+i-.4],[n,s,t]],rl=(n,e)=>{let t=[0,1,2,3].map(()=>{let s=Ne("#8AC8FF",.06,0);return n.add(s),s}),i=new I;return(s,o=1)=>{e.head.getWorldPosition(i),t.forEach((r,a)=>{let l=(s*.6+a/4)%1,c=a%2?1:-1;r.position.set(i.x+c*.1*e.root.scale.x,i.y-.05-l*.3,i.z+.2),r.material.opacity=o*Math.sin(l*Math.PI)*.9})}},dl=(n,e,t=.55)=>{let i=Ne("#FF3A2A",.8,0);i.material.fog=!1,n.add(i);let s=ly(n,"\u{1F6A8}",.32,[0,0,0]),o=new I;return(r,a,l=1)=>{e.head.getWorldPosition(o);let c=.5+.5*Math.sin(r*9);i.position.set(o.x,o.y+t*e.root.scale.y,o.z+.1),i.material.opacity=l*(.25+.5*c),i.scale.setScalar(.6+c*.4),s.position.set(o.x,o.y+t*e.root.scale.y,o.z+.15),s.visible=l>.5,Is(s,a)}},od=(n,e)=>{let t=[0,1,2,3,4].map(()=>{let s=Ne("#FF5A2A",.5,0);return s.material.fog=!1,n.add(s),s}),i=new I;return(s,o)=>{e.torso.getWorldPosition(i);let r=e.root.scale.y;t.forEach((a,l)=>{let c=Math.min(1,Math.max(0,o*1.2-l*.08));a.position.set(i.x+Math.sin(s*7+l)*.05,i.y-.55*r+c*.75*r,i.z+.2),a.material.opacity=o>0?.45*Math.min(1,o*3):0,a.scale.setScalar(.35+.2*Math.sin(s*5+l))})}},al=(n,e)=>{let t=Ne("#FF7A4A",.5,0);t.material.fog=!1,n.add(t);let i=new I;return(s,o=1)=>{e.torso.getWorldPosition(i),t.position.set(i.x,i.y-.38*e.root.scale.y,i.z+.2);let r=fu(s,100);t.scale.setScalar(.35*r),t.material.opacity=o*.75}},nu=(n,e)=>le(1100,300,t=>{t.clearRect(0,0,1100,300);for(let i=0;i<10;i++){let s=60+i*109;t.fillStyle=i<n&&e?"#E8463A":"#5A5E6A",t.beginPath(),t.arc(s,90,38,0,7),t.fill(),t.beginPath(),t.roundRect(s-36,140,72,120,24),t.fill()}}),Au=(n,e,t,i)=>{let s=ye(nu(e,!1),t,t*300/1100),o=ye(nu(e,!0),t,t*300/1100);for(let r of[s,o])r.position.set(...i),r.renderOrder=5,r.castShadow=!1,n.add(r);return o.position.z+=.01,r=>{o.visible=r>.5}},iu=()=>le(1200,520,n=>{n.clearRect(0,0,1200,520);let e=(t,i,s,o)=>{n.fillStyle=o,n.beginPath(),n.roundRect(t-55*i,330-160*i,110*i,160*i,26*i),n.fill(),n.fillStyle="#111",n.beginPath(),n.arc(t,330-205*i,52*i,0,7),n.fill(),n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(t-18*i,330-207*i,8*i,12*i,0,0,7),n.ellipse(t+18*i,330-207*i,8*i,12*i,0,0,7),n.fill(),n.fillStyle="#FBF7EC",n.font="900 40px Inter",n.textAlign="center",n.fillText(s,t,400)};e(180,1.3,"ABUELO","#6A5A4A"),e(600,1.15,"PADRE","#5E5A52"),e(1020,.8,"HIJO","#43C4B4"),n.strokeStyle="#E8463A",n.fillStyle="#E8463A",n.lineWidth=14;for(let[t,i]of[[300,480],[720,900]])n.beginPath(),n.moveTo(t,220),n.lineTo(i-20,220),n.stroke(),n.beginPath(),n.moveTo(i,220),n.lineTo(i-40,195),n.lineTo(i-40,245),n.fill();n.beginPath(),n.moveTo(1020,450),n.quadraticCurveTo(600,560,180,450),n.stroke(),n.beginPath(),n.moveTo(180,450),n.lineTo(222,440),n.lineTo(206,480),n.fill()}),wy=()=>le(300,300,n=>{n.clearRect(0,0,300,300),n.strokeStyle="#F2C14E",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(60,60),n.lineTo(240,240),n.moveTo(240,60),n.lineTo(60,240),n.stroke()}),Ry=n=>le(300,300,e=>{e.fillStyle="#FBF7EC",e.beginPath(),e.roundRect(0,0,300,300,26),e.fill(),e.filter=`blur(${Math.round((1-n)*18)}px)`,e.fillStyle="#1A1A24",e.beginPath(),e.arc(150,150,100,0,7),e.fill(),e.fillStyle="#F6EFE6",e.beginPath(),e.ellipse(115,140,14,20,0,0,7),e.ellipse(185,140,14,20,0,0,7),e.fill(),e.strokeStyle="#F6EFE6",e.lineWidth=10,e.beginPath(),e.moveTo(90,105),e.lineTo(135,122),e.moveTo(210,105),e.lineTo(165,122),e.stroke(),e.beginPath(),e.arc(150,215,30,Math.PI+.3,-.3),e.stroke(),e.filter="none"}),Cy=()=>le(540,1e3,n=>{n.fillStyle="#141830",n.fillRect(0,0,540,1e3),n.fillStyle="#fff",n.textAlign="center",n.font="700 70px Inter",n.fillText("11:42",270,130);for(let e=0;e<3;e++){let t=300+e*170;n.fillStyle="#23283F",n.beginPath(),n.roundRect(30,t,480,140,26),n.fill(),n.fillStyle="#FF5A5A",n.font="900 44px Inter",n.textAlign="left",n.fillText("\u{1F4DE} BANCO",60,t+62),n.fillStyle="#B8BCD0",n.font="700 32px Inter",n.fillText("Llamada perdida",60,t+110)}}),Fy=(n,e,t)=>{let i=new ie;i.add(A(e*1.08,e*1.95,.05,v("#1A1A24",{metalness:.4}),0,0,0,!1));let s=new x(new ne(e,e*1.852),new Xe({map:Cy(),toneMapped:!1}));return s.position.z=.03,i.add(s),i.position.set(...t),n.add(i),i},Py=(n,e,t,i,s,o)=>iy(n,e,t,r=>{let a=Math.max(1,Math.min(10,1+Math.floor((r-s)/Math.max(.1,o-s)*10)));return String(a)},{w:400,h:300,size:220});var Tu=(n={})=>cs({x:0,z:-4.3,eyes:[[0,"wide"]],...n});ze(me(0),(n,e)=>({...cl,A:[it({x:1.9,z:-1.5,y:.7,eyes:[[0,"shut"],[.8,"open"],[1.4,"wide"]],pose:t=>{t.pose({armL:[10,6],armR:[10,6]}),Mf(t)}})],c:[[.6,2.1,2.4],[.7,1,-1.5],[.6,1.9,2],[.7,1,-1.5]]}));Kt(me(1),["manos","espejo"],[(n,e)=>({...cl,A:[it({x:.6,z:-.7,eyes:[[0,"wide"]],pose:t=>t.pose({armL:[30,30],armR:[30,30]})})],c:tt(.6,1.9,-1.2,6.2,1.1),L:[[["\u{1F6CF}\uFE0F M\xC1S GRANDE"],"grande","y",[.6,2.6,-.6],1.3]]}),(n,e)=>({...cl,A:[it({x:.6,z:-.4,eyes:[[0,"wide"]],pose:t=>t.pose({armL:[12,8],armR:[95,80],head:8})})],c:At(.75,1.7,-.4,2.4),L:[[["\u270A NUDILLOS DUROS"],"nudillos","w",[.2,2.35,-.2],1.1],[["\u{1F48D} UNA ALIANZA"],"alianza","y",[.2,2.35,-.2],1,1]]}),(n,e)=>({...gu,A:[Tu({eyes:[[0,"look"]]})],c:[[0,1.95,1.6],[0,1.9,-3],[0,1.95,.6],[0,1.9,-3]],L:[[["\u274C NO EST\xC1S T\xDA"],"tu","r",[0,2.6,-2.6],1.1]]})]);ze(me(2),(n,e)=>({...gu,A:[Tu()],c:[[0,1.98,.2],[0,1.95,-4.3],[0,1.98,-.3],[0,1.95,-4.3]],L:[[["TU PADRE"],.15,"r",[0,2.55,-2.7],.9]]}));Kt(me(3),["habitacion"],[(n,e)=>({...as,A:[it({x:-1.6,z:.2,eyes:[[0,"look"]],pose:t=>t.pose({head:-8})})],c:tt(0,1.8,0,5.6,1.3),H:[[["\xA1\xA1AAAAAH!!"],.25,[1.9,2.3,-2.3],1,99,64]]}),(n,e)=>({...ui,A:[st({x:.2,z:0,eyes:[[0,"wide"]],pose:cd})],c:At(.2,1.2,0,2.8),H:[[["\xA1\xA1AAAAAH!!"],.1,[.9,1.75,.2],.9,99,64]]})]);Kt(me(4),["el","ninguno"],[(n,e)=>({...xt,A:[it({x:0,eyes:[[0,"look"]]})],c:tt(0,1.7,0,4.6,1.3),L:[[["UN D\xCDA EN SU CUERPO"],"dia","y",[0,2.6,.2],1.6],[["\u{1F628} QUIEN M\xC1S MIEDO TE DA"],"miedo","r",[0,2.6,.2],1.9,1]]}),(n,e)=>({...xt,A:[st({x:0,eyes:[[0,"angry"]]})],c:tt(0,1.4,0,3.8,1),L:[[["Y \xC9L, EN EL TUYO"],.2,"w",[0,2.05,.2],1.4]]}),(n,e)=>({...xt,A:[it({x:-.8,eyes:[[0,"look"]]}),st({x:.8,eyes:[[0,"angry"]]})],c:tt(0,1.6,0,5,1.2),L:[[["\u21C4 CUERPOS CAMBIADOS"],.2,"y",[0,2.55,.2],2]]})]);ze(me(5),(n,e)=>({...xt,A:[],c:ld.M,blur:1,x:t=>{let i=Z0(1.3);t.add(i),i.position.set(0,1.45,.3);let s=Hi(t,["\u23F3 QU\xC9DATE HASTA EL FINAL"],2.2,[0,.85,.3],{bg:"#F2C14E",fg:"#2A2A34"});return(o,r)=>{on(i,o,.1,nt(e,"quedate")-.2,r),on(s,o,nt(e,"quedate")-.1,1e9,r)}}}));ze(me(6),(n,e)=>({...cl,A:[it({...rs(1.6,.6,-.6,-.2,0,1.2),eyes:[[0,"look"]]})],c:tt(.6,1.8,-.4,4.4,1.3)}));Us(me(7),1,"EL ESPEJO","banoC");ze(me(8),(n,e)=>({...as,A:[it({...rs(-3.6,3.2,.2,.2,0,n-.3),eyes:[[0,"wide"]],pose:(t,i)=>t.walk(i*1)})],c:[[-2.4,1.8,4.6],[-1.6,1.3,0],[2.2,1.8,4.4],[2,1.3,0]],L:[[["\u{1F3CB}\uFE0F SACOS DE ARENA"],"sacos","y",[0,2.7,.2],1.5]]}));ze(me(9),(n,e)=>({...ui,A:[ul(st,gn,Mn,{y:.2,eyes:[[0,"look"],[nt(e,"cara"),"angry"]]}),it({x:1.6,z:.4,eyes:[[0,"wide"]]})],c:[[0,1.6,4.4],[-.6,1.1,-.2],[gn+.4,1.4,2],[gn,1.15,Mn]],L:[[["ES TU CUERPO"],"cuerpo","w",[gn,1.95,Mn+.2],1.1],[["\u{1F620} SU CARA DE ENFADO"],"cara","r",[gn,1.95,Mn+.2],1.5,1]]}));ze(me(10),(n,e)=>({...ui,A:[st({x:-.9,z:0,eyes:[[0,"angry"]],pose:cd}),it({x:.9,z:.1,eyes:[[0,"wide"]]})],c:tt(0,1.6,0,4.4,1.25),H:[[["\xBFQU\xC9 HAS HECHO?"],.05,[-.9,1.85,.3],1.2,99,56]],L:[[["\u{1F50A} RAR\xCDSIMA"],"rarisima","y",[0,2.55,.2],1.1]]}));ze(me(11),(n,e)=>({...ui,A:[st({x:-.9,z:0,eyes:[[0,"angry"]]}),it({x:.9,z:.1,eyes:[[0,"wide"]],pose:t=>t.pose({armL:[130,60],armR:[130,60]})})],c:At(.9,1.8,.1,3),H:[[["\xA1YO NO HE HECHO NADA!"],.02,[.9,2.35,.4],1.3,99,54]]}));Kt(me(12),["levanta","salto"],[(n,e)=>({...ui,A:[st({x:-.9,z:0,eyes:[[0,"angry"]]}),it({x:.9,z:.1,eyes:[[0,"look"]]})],c:tt(0,1.7,0,5.4,1.2)}),(n,e)=>({...ui,A:[st({x:-.9,z:0,eyes:[[0,"angry"]],pose:(t,i)=>t.pose({armL:[12,8],armR:[40+Zt(0,.8,i)*55,0]})}),it({x:.9,z:.1,eyes:[[0,"look"]]})],c:At(-.6,1.25,0,3),L:[[["\u261D\uFE0F COMO HACE SIEMPRE"],"siempre","w",[-.6,1.95,.2],1.4]]}),(n,e)=>({...ui,A:[st({x:-.9,eyes:[[0,"wide"]],move:t=>[-.9-Zt(0,.35,t)*.5,Math.sin(Math.min(1,t/.35)*Math.PI)*.25,-Zt(0,.35,t)*.5],pose:t=>t.pose({armL:[40,50],armR:[40,50],lean:-8})}),it({x:.9,z:.1,eyes:[[0,"wide"]]})],c:tt(-.2,1.6,0,4.6,1.15),L:[[["\u26A1 SOLO"],"solo","y",[-1.2,2.1,-.2],.8]]})]);ze(me(13),(n,e)=>({...ui,A:[st({x:-1.4,z:-.5,eyes:[[0,"down"]],pose:Eu})],c:At(-1.3,1.25,-.5,2.4)}));ze(me(14),(n,e)=>({...ui,A:[st({x:-1.4,z:-.5,eyes:[[0,"look"]],pose:Eu})],c:At(-1.3,1.25,-.5,2.1),H:[[["\xBFPOR QU\xC9 HA HECHO ESO?"],.02,[-1.3,1.72,-.3],1,99,50]]}));ze(me(15),(n,e)=>({...ui,A:[it({x:.9,z:.1,eyes:[[0,"look"],[nt(e,"pero"),"sad"]]})],c:At(.9,1.85,.1,2.4),L:[[["\u{1F910} TODAV\xCDA NO"],"todavia","y",[.9,2.38,.3],1]]}));Us(me(16),2,"EL DESAYUNO","cocina");Kt(me(17),["cuando","baja","pone"],[(n,e)=>({...xn,A:[fi({x:1.4,z:-1.9,eyes:[[0,"happy"]],pose:cu})],c:tt(.8,1.7,-1.6,4.6,1.2),x:t=>{let i=q4(t,4);return(s,o)=>i(s,new I(1.4,1.7,-1.7),o)}}),(n,e)=>({...xn,A:[fi({x:1.4,z:-1.9,eyes:[[0,"happy"],[nt(e,"deja"),"look"]]}),it({...rs(4.6,2.9,.4,.4,0,1.6),eyes:[[0,"look"]]})],c:tt(1.8,1.8,-.6,5.4,1.2),L:[[["\u{1F507} DEJA DE HABLAR"],"deja","w",[1.4,2.4,-1.6],1.3]]}),(n,e)=>({...xn,A:[fi({x:1.4,z:-1.9,eyes:[[0,"down"]],pose:t=>t.pose({head:12,armL:[20,20],armR:[20,20]})})],c:At(1.4,1.5,-1.9,2.4)}),(n,e)=>({...xn,A:[fi({x:.2,z:-.75,eyes:[[0,"down"]],pose:t=>t.pose({armL:[12,8],armR:[60,70],head:12,lean:6})})],c:[[.9,1.7,3],[0,1.25,-.5],[.7,1.6,2.6],[-.1,1.2,-.5]],L:[[["\u{1F92B} SIN HACER RUIDO"],"ruido","y",[-.5,2.4,-.2],1.3]]})]);ze(me(18),(n,e)=>({...xn,A:[it({x:2.4,z:.4,eyes:[[0,"sad"]]}),fi({x:.9,z:-1.9,eyes:[[0,"down"]],pose:t=>t.pose({head:12})})],c:At(2.4,1.85,.4,2.5),blur:3}));Kt(me(19),["sonrie","has"],[(n,e)=>({...xn,A:[st({...rs(4.6,1.8,.6,.6,0,2),eyes:[[0,"angry"]]}),it({x:2.9,z:-.3,eyes:[[0,"look"]]})],c:tt(2.4,1.6,0,5,1.1),x:(t,i)=>{let s=j0();return t.add(s),()=>{let o=new I;i[0].torso.getWorldPosition(o),s.position.set(o.x+.05,o.y,o.z-.14)}}}),(n,e)=>({...xn,A:[st({x:1.8,z:.6,eyes:[[0,"wide"]]}),fi({x:1,z:.3,eyes:[[0,"happy"]],pose:(t,i)=>t.pose({armL:[12,8],armR:[115+Math.sin(i*4)*8,60]})})],c:At(1.4,1.35,.5,2.8)}),(n,e)=>({...xn,A:[st({x:1.8,z:.6,eyes:[[0,"wide"]]}),fi({x:1,z:.3,eyes:[[0,"happy"]],pose:by})],c:At(1.4,1.4,.5,2.9),H:[[["\xBFHAS DORMIDO BIEN,","CARI\xD1O?"],.02,[1,2.15,.6],1.3,99,50]]})]);ze(me(20),(n,e)=>({...xn,A:[st({x:1.8,z:.6,eyes:[[0,"wide"],[nt(e,"nadie"),"sad"]]})],c:At(1.8,1.3,.6,1.9),L:[[["EN A\xD1OS"],"anos","w",[1.8,1.72,.8],.7]]}));Kt(me(21),["como","ruido"],[(n,e)=>({...xn,A:[it({x:-.3,z:.5,eyes:[[0,"look"],[nt(e,"nudo"),"small"]],pose:t=>t.pose({armL:[12,8],armR:[60,80]})})],c:At(-.3,1.6,.5,2.6),L:[[["\u{1FAA2} UN NUDO"],"nudo","y",[-.9,2.2,.6],.9],[["\u23E9 PRISA POR DENTRO"],"prisa","w",[-.9,2.2,.6],1.4,1]],x:(t,i)=>{let s=al(t,i[0]);return o=>s(o,Zt(nt(e,"nudo")-.3,nt(e,"nudo"),o))}}),(n,e)=>({...xn,A:[it({x:-.3,z:.5,eyes:[[0,"flat"]],pose:yr})],c:tt(-.3,1.8,.5,4.6,1.3),x:(t,i)=>{let s=al(t,i[0]);return o=>s(o)}}),(n,e)=>({...xn,A:[it({x:-.3,z:.5,eyes:[[0,"angry"]],pose:yr}),fi({x:1.4,z:-1.9,eyes:[[0,"down"]]})],c:tt(.4,1.7,0,4.6,1.2),shake:t=>.006,L:[[["\u{1F944} CLINK"],"cuchara","w",[-1.3,2.3,.2],.8],[["\u{1F4FB} RADIO"],"radio","w",[1.2,2.3,.2],.8],[["TODO"],"todo","r",[-.3,2.65,.4],.7]],x:(t,i)=>{let s=al(t,i[0]);return o=>s(o)}})]);ze(me(22),(n,e)=>({...xt,A:[it({x:0,eyes:[[0,"flat"]],pose:(t,i)=>t.pose({armL:[14,4],armR:[14,4],bob:Math.sin(i*30)*.004})})],c:tt(0,1.7,0,4.2,1.3),L:[[["1\uFE0F\u20E3 SIEMPRE EN TENSI\xD3N"],"tension","y",[0,2.65,.2],1.7],[["\u26A1 A PUNTO DE SALTAR"],"saltar","r",[0,2.65,.2],1.6,1]],x:(t,i)=>{let s=al(t,i[0]);return o=>s(o)}}));ze(me(23),(n,e)=>({...xt,A:[it({x:0,eyes:[[0,"wide"]]})],c:At(0,1.85,0,2.2),look:{exposure:.85,vig:.8}}));Us(me(24),3,"UN D\xCDA EN TU MOCHILA","aula");Kt(me(25),[["tu",2]],[(n,e)=>({...Ui,A:[st({...rs(-2.4,-.4,.8,.8,0,1.6),eyes:[[0,"flat"]]})],c:tt(-.8,1.6,.8,4.6,1.1),x:(t,i)=>{Bi(t,[-1.6,0,1.6]);let s=j0();return t.add(s),()=>{let o=new I;i[0].torso.getWorldPosition(o),s.position.set(o.x+.05,o.y,o.z-.14)}}}),(n,e)=>({...Do,A:[Er({...rs(-5,-3.2,-.2,-.2,0,1.4),eyes:[[0,"look"]]})],c:tt(-3.2,1.8,-.4,4.8,1.3)})]);Kt(me(26),["jefe","debe","cuando"],[(n,e)=>({...Do,A:[kt(Er,-3.6,-.9,{eyes:[[0,"look"]],pose:yy})],c:tt(-3.4,1.7,-1.2,4.4,1.1)}),(n,e)=>({...Do,A:[kt(Er,-3.6,-.9,{eyes:[[0,"small"]]}),_y({x:-2.2,z:-.2,eyes:[[0,"angry"]],pose:cd})],c:tt(-2.9,1.8,-.6,4.4,1.3),H:[[["\xA1\xA1ESTO ERA PARA AYER!!"],.1,[-2.2,2.45,0],1.4,99,52]]}),(n,e)=>({...Do,A:[],c:[[0,1.4,2.4],[0,1.4,0],[0,1.4,2.1],[0,1.4,0]],blur:4,L:[[["\u{1F4B8} DEBE DINERO"],"dinero","r",[-.95,1.9,.1],1.3]],x:t=>{let i=Fy(t,.55,[.6,1.35,0]),s=nt(e,"tres");return o=>{i.visible=o>s-.15,i.position.y=1.35+Math.sin(o*40)*.004*(o>s?1:0)}}}),(n,e)=>({...Do,A:[Er({x:-3,z:-.4,eyes:[[0,"angry"]],pose:(t,i)=>t.pose({armL:[14+Zt(0,1,i)*10,4],armR:[14+Zt(0,1,i)*10,4],lean:3})})],c:[[-2.8,1.6,2.6],[-3,1.35,-.4],[-2.8,1.5,2.1],[-3,1.25,-.4]],L:[[["\u270A SE CIERRAN SOLAS"],"solas","y",[-2.2,2.3,-.2],1.2]]})]);ze(me(27),(n,e)=>({...Do,A:[kt(Er,-3.6,-.9,{eyes:[[0,"sad"]]})],c:At(-3.6,1.55,-.9,2.6),P:[[["VALE. SU VIDA","ES DIF\xCDCIL."],"vale",[-2.9,2.05,-.6],1.2]]}));Kt(me(28),["presion"],[(n,e)=>({...xt,A:[0,1,2,3].flatMap(t=>[rd(t,{x:-2.7+t*1.8,z:-.4-t%2*.5,eyes:[[0,"happy"]],pose:i=>i.pose({armL:t%2?[12,8]:[40,30],armR:[40,30]})}),(t%2?Hn:st)({x:-2.2+t*1.8,z:-.2-t%2*.5,glow:0,eyes:[[0,"happy"]]})]),c:tt(0,1.8,-.4,6.4,1.2),L:[[["MILLONES DE VIDAS DIF\xCDCILES"],"millones","w",[0,2.7,.2],2.4],[["NO GRITAN A SUS HIJOS"],"gritan","y",[0,2.7,.2],2,1]]}),(n,e)=>({...xt,A:[it({x:0,z:-.6,eyes:[[0,"flat"]]})],c:tt(0,1.7,-.6,4.6,1.3),L:[[["LA PRESI\xD3N EXPLICA","C\xD3MO SE SIENTE"],"explica","w",[0,2.65,0],1.8],[["NO EXPLICA LO QUE HACE"],"hace","y",[0,2.65,0],2],[["\u{1F6AB} NO LO JUSTIFICA"],"justifica","r",[0,2.65,0],1.8,1]]})]);ze(me(29),(n,e)=>({...Ui,A:[...ad("look").filter((t,i)=>i!==1),kt(st,0,1.2,{eyes:[[0,"look"]]})],c:[[0,2,6.4],[0,1.1,1],[0,1.6,4.4],[0,1,1.2]],x:t=>{Bi(t,[-1.6,0,1.6],1.5),Bi(t,[-1.6,1.6],.1),uu(t)}}));Kt(me(30),["tu","corazon"],[(n,e)=>({...Ui,A:[lu({x:1.4,z:-1.6,eyes:[[0,"angry"]],pose:gy}),...ad("look").filter((t,i)=>i!==1),kt(st,0,1.2,{eyes:[[0,"look"],[nt(e,"golpe"),"wide"]]})],c:tt(.6,1.9,-.2,6,1.2),x:t=>{Bi(t,[-1.6,0,1.6],1.5),Bi(t,[-1.6,1.6],.1),uu(t),t.add(A(1.2,.06,.6,v("#8E6242"),1.4,.8,-1.1));let i=ed();t.add(i);let s=nt(e,"golpe"),o=os(t,"\xA1PAM!",.9,[1.5,1.5,-.9],"#E8463A");return(r,a)=>{let l=Zt(s-.25,s,r);i.position.set(1.4,1.4-l*.55,-1.1),on(o,r,s,s+1.2,a),r>s&&r<s+.25&&hu(a,.03,r)}}}),(n,e)=>({...Ui,A:[kt(st,0,1.2,{eyes:[[0,"wide"]],pose:(t,i)=>{pi(t),t.pose({armL:[12,8],armR:[10,6],head:8}),t.root.scale.setScalar(.8*(1-Zt(0,.6,i)*.12))}})],c:[[0,1.5,3.4],[0,1,1.2],[0,1.45,3.1],[0,1,1.2]]}),(n,e)=>({...Ui,A:[kt(st,0,1.2,{eyes:[[0,"wide"]],pose:t=>t.pose({armL:[12,8],armR:[10,6],head:8})})],c:At(0,1,1.2,2),L:[[["\u{1F493} SE DISPARA"],"dispara","r",[-.55,1.45,1.4],.9],[["\u{1F4A7} LE SUDAN"],"sudan","w",[.55,1.45,1.4],.8]],x:(t,i)=>{Bi(t,[0],1.5);let s=Q4(t,.22),o=new I;return(r,a)=>{i[0].torso.getWorldPosition(o),s.position.set(o.x,o.y-.3,o.z+.25),s.scale.setScalar(fu(r,160)),Is(s,a)}}})]);ze(me(31),(n,e)=>({...Ui,A:[],c:[[0,1.3,1.1],[0,.85,0],[0,1.25,.9],[0,.85,0]],x:t=>{t.add(A(1.4,.06,.7,v("#8E6242"),0,.8,0));let i=ed();i.position.set(0,.85,0),i.rotation.y=.2,t.add(i);let s=Hi(t,["\u{1F4C1} UN GOLPE DE CARPETA"],1,[0,1.15,.1]);return(o,r)=>on(s,o,.1,1e9,r)}}));Kt(me(32),["cientificos","cerebro","experimento","alarma"],[(n,e)=>({...xt,A:[st({x:0,eyes:[[0,"wide"]]})],c:At(0,1.25,0,2.6),L:[[["\u{1F9E0} TIENE EXPLICACI\xD3N"],.1,"y",[0,1.75,.2],1.3]]}),(n,e)=>({...tu,A:[id(0,{x:-1.6,z:.2,eyes:[[0,"look"]],pose:W4}),id(2,{x:1.8,z:-.2,eyes:[[0,"look"]]})],c:tt(0,1.8,0,5.4,1.3),L:[[["NI\xD1OS QUE VIVEN","CON VIOLENCIA EN CASA"],"violencia","w",[0,2.55,.2],2]]}),(n,e)=>({...xt,A:[],c:[[0,1.6,3],[0,1.6,0],[0,1.6,2.6],[0,1.6,0]],L:[[["DETECTA EL ENFADO","ANTES QUE NADIE"],"detectar","y",[0,2.6,.3],1.7]],x:t=>{let i=j4(t,[0,1.5,0],1.6),s=nt(e,"detectar");return o=>i(o>s)}}),(n,e)=>({...tu,A:[kt(st,-.7,.7,{eyes:[[0,"look"]]})],c:[[-.2,1.7,4.4],[.4,1.5,-.4],[.2,1.7,3.8],[.6,1.5,-.4]],L:[[["MUCHA MENOS INFORMACI\xD3N"],"informacion","y",[.6,2.6,0],2.6,1]],x:t=>{let i=[0,.2,.4,.6].map(r=>Ry(r)),s=ye(i[0],1.1,1.1);s.position.set(.6,1.55,-.4),s.renderOrder=5,t.add(s);let o=nt(e,"reconocian");return r=>{let a=Math.max(0,Math.min(3,Math.floor((r-o+1.5)/1.2)));s.material.map=i[a]}}}),(n,e)=>({...xt,A:[st({x:0,eyes:[[0,"wide"]]})],c:At(0,1.35,0,2.8),L:[[["\u{1F6A8} NUNCA SE APAGA"],"apaga","r",[0,1.95,.2],1.3]],x:(t,i)=>{let s=dl(t,i[0]);return(o,r)=>s(o,r)}})]);Kt(me(33),["por"],[(n,e)=>({...Ui,A:[...ad("look").filter((t,i)=>i!==1),kt(st,0,1.2,{eyes:[[0,"small"]],pose:t=>t.pose({armL:[12,8],armR:[10,6]})})],c:tt(0,1.7,1.2,4.4,1),x:(t,i)=>{Bi(t,[-1.6,0,1.6],1.5),Bi(t,[-1.6,1.6],.1);let s=dl(t,i[i.length-1]);return(o,r)=>s(o,r)}}),(n,e)=>({...Ui,A:[kt(st,0,1.2,{eyes:[[0,"sad"]]})],c:At(0,1.05,1.2,2),L:[[["LA INSTAL\xD3 \xC9L"],"instalo","r",[0,1.5,1.4],1]],x:(t,i)=>{Bi(t,[0],1.5);let s=dl(t,i[0]);return(o,r)=>s(o,r,.6)}})]);Us(me(34),4,"LA CENA","cocina",{night:!0});var hl=(n={})=>[kt(it,-1.1,-.95,{eyes:[[0,"look"]],...n.p||{}}),kt(st,.5,-.95,{eyes:[[0,"look"]],...n.h||{}}),fi({x:1.9,z:-.6,eyes:[[0,"look"]],...n.m||{}})];ze(me(35),(n,e)=>({...pn,A:hl(),c:tt(-.2,1.8,-.5,5.2,1.1)}));Kt(me(36),["rompe","ola","ganas"],[(n,e)=>({...pn,A:hl({h:{eyes:[[0,"wide"]]}}),c:[[.9,1.5,2.6],[.5,.75,0],[.9,1.3,2.2],[.6,.45,.2]],x:t=>{let i=Xf();return t.add(i),s=>{let o=Zt(.1,.9,s);i.position.set(.4+o*.3,.9-o*o*.82,.3+o*.2),i.rotation.z=-o*2.4}}}),(n,e)=>({...pn,A:hl({h:{eyes:[[0,"wide"]]},m:{eyes:[[0,"wide"]]}}),c:[[.6,.9,1.6],[.7,.1,.5],[.6,.85,1.4],[.7,.1,.5]],x:t=>{qf(t,.7,.5,12)}}),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"look"],[1.2,"angry"]],pose:yr})],c:At(-1.1,1.35,-.95,2.6),L:[[["\u{1F30A} LA OLA"],.05,"r",[-1.8,1.9,-.7],.9]],x:(t,i)=>{let s=od(t,i[0]);return o=>s(o,Zt(.3,n-.3,o))}}),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"angry"]],pose:yr})],c:At(-1.1,1.45,-.95,2.2),shake:()=>.008,L:[[["LAS GANAS DE GRITAR"],.05,"r",[-1.1,2,-.7],1.3]],x:(t,i)=>{let s=od(t,i[0]);return o=>s(o,1)}})]);ze(me(37),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"angry"]],talk:[[0,99]],pose:yr})],c:At(-1.1,1.5,-.95,1.7),x:(t,i)=>{let s=od(t,i[0]);return o=>s(o,1)}}));ze(me(38),(n,e)=>({...pn,A:[st({x:2,z:-2.1,eyes:[[0,"wide"]],pose:t=>t.pose({armL:[12,8],armR:[10,6],head:6})})],c:[[1.2,1.5,2.6],[2,1.05,-2.1],[1.6,1.35,1],[2,1,-2.1]],L:[[["ESPERANDO"],"esperando","w",[2,1.8,-1.9],.9]]}));ze(me(39),(n,e)=>({...pn,A:[st({x:2,z:-2.1,eyes:[[0,"wide"]],pose:t=>t.pose({armL:[12,8],armR:[10,6],head:6})})],c:At(2,1,-2.1,1.9),look:{...Ns,vig:.85},L:[[["AS\xCD TE VES T\xDA"],"asi","w",[2,1.62,-1.9],.8],[["CADA VEZ"],"cada","r",[2,1.62,-1.9],.6,1]]}));ze(me(40),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"shut"],[nt(e,"dices")-.2,"look"]],pose:yu})],c:At(-1.1,1.45,-.95,2.6),H:[[["NO PASA NADA.","ES SOLO UN VASO."],"no",[-1.1,2.15,-.6],1.3,99,52]],x:t=>{let i=nt(e,"cuentas"),s=nt(e,"dices")-.2,o=Py(t,[-.45,2.05,-.6],.35,e,i,s);return(r,a)=>{o.visible=r>i-.1&&r<s+.2,o.userData&&o.userData.upd&&o.userData.upd(r)}}}));ze(me(41),(n,e)=>({...pn,A:hl({p:{eyes:[[0,"look"]]},h:{eyes:[[0,"wide"]]},m:{eyes:[[0,"look"],[nt(e,"madre"),"wide"]]}}),c:tt(.2,1.7,-.6,5.4,1.1),look:{...Ns,vig:.75}}));ze(me(42),(n,e)=>({...xt,A:[it({x:0,eyes:[[0,"look"]],pose:yu})],c:tt(0,1.7,0,4.4,1.3),L:[[["2\uFE0F\u20E3 LA OLA ES REAL"],"real","w",[0,2.65,.2],1.6],[["LO QUE HACES CON ELLA","LO ELIGES T\xDA"],"haces","y",[0,2.65,.2],2,1]]}));Us(me(43),5,"LA CAJA DEL ARMARIO","cuartoP",{night:!0});Kt(me(44),["dentro"],[(n,e)=>({...ls,ambo:{night:!0,sinCaja:!0},A:[it({x:-3,z:-1.3,eyes:[[0,"look"]],pose:(t,i)=>t.pose({armL:[150,20],armR:[150,20]})})],c:[[-1.6,1.9,2.4],[-2.8,1.9,-1.4],[-1.8,1.9,2],[-2.8,1.9,-1.4]],x:t=>{let i=Q0();t.add(i);let s=nt(e,"caja");return o=>{let r=Zt(s-.3,s+.8,o);i.position.set(-3,2.2+r*.05,-2.55+r*1.35)}}}),(n,e)=>({...ls,ambo:{night:!0,sinCaja:!0},A:[],c:[[-.2,1.5,1],[-.2,.55,-.5],[-.2,1.4,.8],[-.2,.55,-.5]],x:t=>{let i=Q0(!0);i.position.set(-.2,.2,-.6),t.add(i),t.add(A(1.4,.2,1,v("#6A4A32"),-.2,.1,-.6))}})]);Kt(me(45),["al"],[(n,e)=>({...ls,A:[],c:[[0,1.5,1.3],[0,1.5,0],[0,1.5,1.1],[0,1.5,0]],blur:3,L:[[["LA MISMA CARA"],"cara","w",[0,1.92,.1],.8]],x:t=>{let i=Io("nino",.55);i.position.set(0,1.45,0),i.rotation.z=.05,t.add(i)}}),(n,e)=>({...ls,A:[],c:[[0,1.5,1.4],[0,1.5,0],[0,1.5,1.15],[0,1.5,0]],blur:3,L:[[["TU ABUELO"],"abuelo","r",[0,1.93,.1],.7]],x:t=>{let i=Io("abuelo",.6);i.position.set(0,1.45,0),i.rotation.z=-.04,t.add(i)}})]);ze(me(46),(n,e)=>({...ls,A:[],c:[[0,1.45,1.2],[0,1.45,0],[-.08,1.42,.75],[-.08,1.42,0]],blur:3,look:{...Ns,vig:.8},x:t=>{let i=Io("moraton",.55);i.position.set(0,1.45,0),t.add(i)}}));ze(me(47),(n,e)=>({...ls,A:[it({x:-.4,z:.1,eyes:[[0,"sad"]],pose:t=>t.pose({armL:[12,8],armR:[70,70]})}),st({...rs(3.4,1.4,.5,.5,0,1.6),eyes:[[0,"look"],[2,"wide"]]})],c:tt(.4,1.8,.2,5,1.2),L:[[["\u{1F643} BUENO\u2026 YA ME ENTIENDES"],"entiendes","w",[.4,2.75,.3],1.9]],x:(t,i)=>{let s=Io("moraton",.22);return t.add(s),()=>{let o=du(i[0]);s.position.set(o.x-.05,o.y+.08,o.z+.1)}}}));ze(me(48),(n,e)=>({...ls,A:[st({x:.1,z:-.6,y:.35,eyes:[[0,"sad"]],pose:t=>{pi(t),t.pose({armL:[12,8],armR:[10,6],head:10})}})],c:At(.1,1.3,-.6,2.6),x:(t,i)=>{let s=Io("abuelo",.2);return t.add(s),()=>{let o=du(i[0]);s.position.set(o.x-.12,o.y+.1,o.z+.12)}}}));ze(me(49),(n,e)=>({...ls,A:[st({x:.1,z:-.6,y:.35,eyes:[[0,"sad"]],pose:t=>{pi(t),t.pose({armL:[12,8],armR:[10,6],head:10})}})],c:At(.1,1.3,-.6,2.1),H:[[["YO ME PROMET\xCD QUE","NUNCA SER\xCDA COMO \xC9L."],.02,[.1,1.82,-.4],1.2,99,48]],x:(t,i)=>{let s=rl(t,i[0]);return o=>s(o)}}));Kt(me(50),["no","pero"],[(n,e)=>({...xt,A:[],c:[[0,1.7,4],[0,1.6,0],[0,1.7,3.6],[0,1.6,0]],L:[[["\u{1F501} EL CICLO DE LA VIOLENCIA"],"ciclo","y",[0,2.75,.2],2.2],[["LO \xDANICO QUE APRENDIERON"],"aprendieron","w",[0,2.75,.2],2.1,1]],x:t=>{let i=ye(iu(),3.4,1.4733333333333334);i.position.set(0,1.5,0),i.renderOrder=5,t.add(i)}}),(n,e)=>({...xt,A:[],c:[[0,1.7,4],[0,1.6,0],[0,1.7,3.6],[0,1.6,0]],L:[[["NO PASA SIEMPRE"],.1,"w",[0,2.75,.2],1.6],[["\u2702\uFE0F MUCH\xCDSIMAS PERSONAS LO ROMPEN"],"rompen","y",[0,2.75,.2],2.6,1]],x:t=>{let i=ye(iu(),3.4,1.4733333333333334);i.position.set(0,1.5,0),i.renderOrder=5,t.add(i);let s=ye(wy(),.5,.5);s.position.set(.9,1.75,.05),s.renderOrder=6,t.add(s);let o=nt(e,"rompen");return(r,a)=>on(s,r,o,1e9,a)}}),(n,e)=>({...xt,A:[cs({x:-.7,eyes:[[0,"sad"]]}),id(1,{x:.8,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[70,20],armR:[12,8]})})],c:tt(0,1.7,0,4.8,1.3),L:[[["\u{1F91D} HACE FALTA AYUDA"],"ayuda","y",[0,2.65,.2],1.6]]})]);Us(me(51),6,"LAS CIFRAS","gris");ze(me(52),(n,e)=>({...hd,A:[ul(Hn,gn,Mn,{y:.2,eyes:[[0,"look"]]})],c:dd(0,3.2)}));Kt(me(53),["segun","seis"],[(n,e)=>({...hd,A:[ul(Hn,gn,Mn,{y:.2,eyes:[[0,"sad"],[nt(e,"unico")-.5,"look"]]})],c:dd(0,2.5),L:[[["NO ERES EL \xDANICO"],"unico","y",[gn,1.95,Mn+.3],1.2]]}),(n,e)=>({...xt,A:[],c:[[0,1.6,3.4],[0,1.55,0],[0,1.6,3],[0,1.55,0]],L:[[["\u{1F30D} EN EL MUNDO"],"mundo","b",[0,2.45,.2],1.2],[["GRITOS \xB7 AMENAZAS \xB7 CASTIGOS"],"gritos","w",[0,.75,.3],2.2]],x:t=>{let i=os(t,"~400 MILLONES",2.6,[0,1.75,0],"#F2C14E"),s=os(t,"MENORES DE 5 A\xD1OS",2,[0,1.25,0],"#FBF7EC",110);return(o,r)=>{on(i,o,nt(e,"millones")-.3,1e9,r),on(s,o,nt(e,"menores")-.1,1e9,r)}}}),(n,e)=>({...xt,A:[],c:[[0,1.6,3.4],[0,1.6,0],[0,1.6,3.1],[0,1.6,0]],x:t=>{let i=Au(t,6,3,[0,1.5,0]),s=os(t,"6 DE CADA 10",1.8,[0,2.3,0],"#E8463A");return(o,r)=>{i(o>.3),on(s,o,.2,1e9,r)}}})]);ze(me(54),(n,e)=>({...xt,A:[],c:[[0,1.6,2.6],[0,1.6,0],[0,1.6,2.3],[0,1.6,0]],x:t=>{Au(t,6,3,[0,1.5,0])(1);let s=os(t,"6 DE CADA 10",1.8,[0,2.3,0],"#E8463A");return(o,r)=>on(s,o,0,1e9,r)}}));ze(me(55),(n,e)=>({...hd,A:[ul(Hn,gn,Mn,{y:.2,eyes:[[0,"sad"]],pose:t=>t.pose({armL:[12,8],armR:[10,6],head:10})})],c:dd(.3,3.4),P:[[["\xBFES CULPA M\xCDA?"],"culpa",[gn+.9,2.05,Mn+.2],1.2],[["SI SACARA","MEJORES NOTAS\u2026"],"sacara",[gn+.9,2.05,Mn+.2],1.2],[["SI NO HICIERA","RUIDO\u2026"],"hiciera",[gn+.9,2.05,Mn+.2],1.2],[["SI NO ROMPIERA","EL VASO\u2026"],"rompiera",[gn+.9,2.05,Mn+.2],1.2]]}));ze(me(56),(n,e)=>({...xt,A:[Hn({x:0,eyes:[[0,"look"]]})],c:tt(0,1.5,0,3.6,1.15),L:[[["NUNCA ES CULPA DEL NI\xD1O"],"nunca","r",[0,2.15,.2],2]]}));Us(me(57),7,"VOLVER","cocina",{night:!0});ze(me(58),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"look"]]}),st({x:1.9,z:.4,y:-.42,eyes:[[0,"sad"]],pose:t=>{pi(t),Ar(t)}})],c:tt(.3,1.6,-.2,5,1),L:[[["\u{1F55B} MEDIANOCHE"],.1,"b",[-1.1,2.4,-.6],1.1]]}));ze(me(59),(n,e)=>({...pn,A:[st({x:1.9,z:.4,y:-.42,eyes:[[0,"sad"]],pose:t=>{pi(t),Ar(t)}})],c:At(1.9,.85,.4,2.2),H:[[["\xBFSIEMPRE TE","SIENTES AS\xCD?"],.02,[1.9,1.35,.6],.9,99,50]]}));ze(me(60),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"sad"]]})],c:At(-1.1,1.35,-.95,2.4),H:[[["CASI SIEMPRE."],.02,[-1.1,1.85,-.7],.9,99,52]]}));ze(me(61),(n,e)=>({...pn,A:[st({x:1.9,z:.4,y:-.42,eyes:[[0,"look"]],pose:t=>{pi(t),Ar(t)}})],c:At(1.9,.85,.4,2),H:[[["\xBFDESDE CU\xC1NDO?"],.02,[1.9,1.3,.6],.8,99,50]]}));ze(me(62),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"sad"]],talk:[[0,99]]})],c:At(-1.1,1.35,-.95,2.4),H:[[["DESDE QUE","ME ACUERDO."],"desde",[-1.1,1.85,-.7],.9,99,52]]}));Kt(me(63),["y"],[(n,e)=>({...pn,A:[st({x:1.9,z:.4,y:-.42,eyes:[[0,"sad"]],pose:t=>{pi(t),Ar(t)}})],c:At(1.9,.85,.4,1.9),x:(t,i)=>{let s=rl(t,i[0]);return o=>s(o,Zt(nt(e,"llora")-.3,nt(e,"llora")+.3,o))}}),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"sad"]]}),st({x:1,z:.3,y:-.42,eyes:[[0,"sad"]],pose:t=>{pi(t),Ar(t)}})],c:tt(0,1.5,-.3,3.8,1),x:(t,i)=>{let s=rl(t,i[0]),o=rl(t,i[1]);return r=>{s(r),o(r)}}})]);ze(me(64),(n,e)=>({...pn,A:[kt(it,-1.1,-.95,{eyes:[[0,"shut"]],pose:sd}),kt(st,.5,-.95,{eyes:[[0,"shut"]],pose:sd})],c:tt(-.3,1.7,-.6,4.4,1),look:{...Ns,exposure:.9},x:t=>{let i=$f(t),s=$f(t);return(o,r)=>{i(o,[-.9,1.7,-.7],r),s(o+1,[.7,1.4,-.7],r)}}}));ze(me(65),(n,e)=>({...xn,A:[kt(Hn,.5,-.95,{eyes:[[0,"shut"],[nt(e,"abres"),"wide"]],pose:(t,i)=>i<nt(e,"manos")-.3?sd(t,i):t.pose({armL:[12,8],armR:[85,75],head:8})})],c:[[.6,1.85,1],[.5,1.15,-.95],[.6,1.8,.8],[.5,1.15,-.95]],L:[[["\u270B TUS MANOS"],"manos","y",[.5,1.95,-.9],.8]]}));Kt(me(66),["paso"],[(n,e)=>({...as,A:[Hn({...rs(-3.6,-1,.4,.4,0,1.6),eyes:[[0,"look"]]}),cs({x:1.2,z:.1,eyes:[[0,"look"]]})],c:tt(0,1.7,.2,5.4,1.2)}),(n,e)=>({...as,A:[Hn({eyes:[[0,"wide"]],move:t=>[-1-Zt(0,.5,t)*.5,0,.4-Zt(0,.5,t)*.2],pose:t=>t.pose({armL:[12,8],armR:[10,6],head:6})}),cs({x:1.2,z:.1,eyes:[[0,"look"],[nt(e,"alarma"),"sad"]]})],c:tt(0,1.6,.2,4.6,1.15),L:[[["SIN QUERER"],"sin","w",[-1.4,1.95,.5],.9],[["\u{1F6A8} LA ALARMA"],"alarma","r",[-1.4,1.95,.5],.9,1]],x:(t,i)=>{let s=dl(t,i[0]),o=nt(e,"paso");return(r,a)=>s(r,a,r>0?1:0)}})]);ze(me(67),(n,e)=>({...as,A:[Hn({x:-1.5,z:.2,eyes:[[0,"look"]]}),cs({x:.2,z:.1,eyes:[[0,"sad"]],move:t=>[.2,-Zt(.6,3.2,t)*.55,.1],pose:(t,i)=>t.pose({armL:[20,20],armR:[20,20],lean:Zt(.6,3.2,i)*10})})],c:tt(-.6,1.4,.2,4,1.1)}));ze(me(68),(n,e)=>({...as,A:[Hn({x:-1.5,z:.2,eyes:[[0,"look"],[nt(e,"culpa"),"wide"]]}),cs({x:.2,z:.1,y:-.55,eyes:[[0,"sad"]],pose:t=>t.pose({armL:[20,20],armR:[45,30],lean:10})})],c:tt(-.6,1.3,.2,3.6,1.05),H:[[["LO SIENTO. LO QUE HE","HECHO NO EST\xC1 BIEN."],.02,[.2,2,.4],1.3,nt(e,"y")-.1,48],[["Y NO ES CULPA TUYA."],"y",[.2,2,.4],1.2,99,52]]}));ze(me(69),(n,e)=>({...as,A:[Hn({x:-1.5,z:.2,eyes:[[0,"wide"]]})],c:At(-1.5,1.25,.2,2)}));ze(me(70),(n,e)=>({...as,A:[Hn({x:-1.5,z:.2,eyes:[[0,"look"]]}),cs({x:.2,z:.1,y:-.55,eyes:[[0,"sad"]],pose:t=>t.pose({armL:[20,20],armR:[45,30],lean:10})})],c:At(-.2,1.35,.2,3),look:{...Tr,bloom:.45},H:[[["VOY A PEDIR AYUDA."],.02,[.2,1.95,.4],1.2,99,54]]}));ze(me(71),(n,e)=>({...xt,A:[],c:[[0,1.6,2.6],[0,1.6,0],[0,1.6,2.4],[0,1.6,0]],look:{exposure:.9,vig:.8},x:t=>{let i=os(t,"FIN",1,[0,1.6,0],"#FBF7EC",160);return(s,o)=>on(i,s,0,1e9,o)}}));ze(me(72),(n,e)=>({...xt,A:[],c:[[0,1.6,3.4],[0,1.6,0],[0,1.6,3],[0,1.6,0]],L:[[["\u{1F4D6} ESTA HISTORIA ES INVENTADA"],.1,"w",[0,1.6,0],2.6],[["EN LA VIDA REAL, LA MAYOR\xCDA","NO CAMBIA EN UNA NOCHE"],"vida","y",[0,1.6,0],2.6],[["NO TIENES QUE ESPERAR","UN MILAGRO"],"esperar","r",[0,1.6,0],2.4,1]]}));Kt(me(73),["espana","otros","peligro"],[(n,e)=>({...Ui,A:[Hn({x:-.7,z:.3,eyes:[[0,"look"]],pose:cu}),lu({x:.8,z:.1,eyes:[[0,"look"]]})],c:tt(0,1.7,.2,4.8,1.25),L:[[["\u{1F5E3}\uFE0F CU\xC9NTASELO A UN","ADULTO DE CONFIANZA"],"cuentaselo","y",[0,2.6,.3],2],[["PROFESOR \xB7 FAMILIAR \xB7 ORIENTADOR"],"profesor","w",[0,2.6,.3],2.4,1]]}),(n,e)=>({...xt,A:[],c:[[0,1.6,3.2],[0,1.6,0],[0,1.6,2.9],[0,1.6,0]],L:[[["\u{1F1EA}\u{1F1F8} FUNDACI\xD3N ANAR"],.1,"b",[0,2.45,.2],1.6],[["GRATIS \xB7 24 HORAS \xB7 SIN QUE NADIE LO SEPA"],"atienden","w",[0,.85,.3],2.6]],x:t=>{let i=os(t,"900 20 20 10",2.4,[0,1.65,0],"#F2C14E");return(s,o)=>on(i,s,nt(e,"nueve")-.2,1e9,o)}}),(n,e)=>({...xt,A:[],c:[[0,1.6,3.2],[0,1.6,0],[0,1.6,2.9],[0,1.6,0]],L:[[["\u{1F30D} EN OTROS PA\xCDSES:","TEL\xC9FONO DE AYUDA A LA INFANCIA"],.1,"w",[0,1.6,.2],2.6]]}),(n,e)=>({...xt,A:[],c:[[0,1.6,3.2],[0,1.6,0],[0,1.6,2.9],[0,1.6,0]],L:[[["\u{1F6A8} PELIGRO AHORA MISMO"],.1,"r",[0,2.4,.2],2]],x:t=>{let i=os(t,"112",1.3,[0,1.55,0],"#F2C14E",170);return(s,o)=>on(i,s,nt(e,"uno")-.2,1e9,o)}})]);ze(me(74),(n,e)=>({...xn,A:[fi({x:-.4,z:.2,eyes:[[0,"happy"]],pose:Qf(1)}),Hn({x:.3,z:.3,eyes:[[0,"happy"]],pose:Qf(-1)})],c:tt(0,1.6,.2,4,1.2),L:[[["PEDIR AYUDA NO ES TRAICIONAR"],.2,"w",[0,2.5,.4],2.3],[["\u{1F49B} ES PROTEGER"],"protegerla","y",[0,2.5,.4],1.4,1]]}));ze(me(75),(n,e)=>({...xt,A:[],c:[[0,1.7,3.2],[0,1.7,0],[0,1.7,2.9],[0,1.7,0]],L:[[["\u2197\uFE0F COMP\xC1RTELO"],"compartelo","y",[0,1.9,.2],1.4],[["ALGUIEN PUEDE NECESITARLO"],"alguien","w",[0,1.35,.2],2]]}));ze(me(76),(n,e)=>({...xt,A:[],c:ld.M,blur:1,x:t=>{let i=Z0(1.3);t.add(i),i.position.set(0,1.45,.3);let s=Hi(t,["NOS VEMOS EN EL PR\xD3XIMO"],2.2,[0,.85,.3],{bg:"#F2C14E",fg:"#2A2A34"});return(o,r)=>{on(i,o,nt(e,"suscribete")-.1,1e9,r),on(s,o,nt(e,"nos")-.1,1e9,r)}}}));var os=(n,e,t,i,s="#F2C14E",o=150)=>{let r=Math.max(256,Math.ceil(e.length*o*.66)+60),a=ye(xs(e,s,o,r,200),t,t*200/r);return a.position.set(...i),a.renderOrder=6,n.add(a),a};function Iy(n){n.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;(Array.isArray(t)?t:t?[t]:[]).forEach(i=>{for(let s in i){let o=i[s];o&&o.isTexture&&o.dispose()}i.dispose()}),e.shadow&&e.shadow.map&&e.shadow.map.dispose()})}window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.film=(async()=>{await Promise.all(["900 40px Fraunces","700 40px Caveat","700 40px Inter","800 40px Inter","600 40px Inter","700 40px 'IBM Plex Mono'","600 40px 'IBM Plex Mono'"].map(o=>document.fonts.load(o))).catch(()=>{});let n=new Ga(document.getElementById("film3d")),e=-1,t=null,i=o=>{let r=Lo.findIndex(([,a,l])=>o>=a&&o<l);return r<0&&(r=Lo.length-1),r},s=n.render.bind(n);n.render=o=>{let r=i(o);if(r!==e){t&&(Iy(t.scene),n.r.renderLists.dispose()),window.__srv=1+r*7919;let[a,l,c]=Lo[r];t=a(l,c),n.shots=[t],e=r}s(o)},window.addEventListener("hf-seek",o=>n.render(o.detail.time)),n.render(0)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

var __srv=1;function __sr(){__srv=(__srv*16807)%2147483647;return __srv/2147483647}function __noRaf(){return 0}function __noCaf(){}
(()=>{var u0="170";var uf=0,hh=1,ff=2;var Md=1,f0=2,Ei=3,Vi=0,tn=1,St=2,si=0,Gi=1,dn=2,dh=3,uh=4,pf=5,ds=100,mf=101,gf=102,Ef=103,yf=104,Af=200,vf=201,Tf=202,Mf=203,Gl=204,Vl=205,Sf=206,_f=207,bf=208,wf=209,Rf=210,Cf=211,Ff=212,Pf=213,If=214,Wl=0,Xl=1,ql=2,oo=3,Yl=4,Zl=5,$l=6,Jl=7,Sd=0,xf=1,Df=2,oi=0,Lf=1,Hf=2,Bf=3,Uf=4,Nf=5,Of=6,zf=7;var _d=300,ro=301,ao=302,Kl=303,Ql=304,Fa=306,Gt=1e3,fs=1001,jl=1002,Dn=1003,kf=1004;var Er=1005;var ni=1006,rl=1007;var ps=1008;var Mi=1009,bd=1010,wd=1011,qo=1012,p0=1013,Si=1014,ii=1015,Sn=1016,m0=1017,g0=1018,lo=1020,Rd=35902,Cd=1021,Fd=1022,qn=1023,Pd=1024,Id=1025,no=1026,co=1027,E0=1028,y0=1029,xd=1030,A0=1031;var v0=1033,Zr=33776,$r=33777,Jr=33778,Kr=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,oc=37492,rc=37496,ac=37808,lc=37809,cc=37810,hc=37811,dc=37812,uc=37813,fc=37814,pc=37815,mc=37816,gc=37817,Ec=37818,yc=37819,Ac=37820,vc=37821,Qr=36492,Tc=36494,Mc=36495,Dd=36283,Sc=36284,_c=36285,bc=36286;var jr=2300,wc=2301,al=2302,fh=2400,ph=2401,mh=2402;var Gf=3200,Eo=3201;var Ld=0,Vf=1,zi="",Bt="srgb",Ji="srgb-linear",Pa="linear",_t="srgb";var Hs=7680;var gh=519,Wf=512,Xf=513,qf=514,Hd=515,Yf=516,Zf=517,$f=518,Jf=519,Rc=35044;var Eh="300 es",Ai=2e3,ea=2001,Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ll=Math.PI/180,ta=180/Math.PI;function vi(){let n=__sr()*4294967295|0,e=__sr()*4294967295|0,t=__sr()*4294967295|0,i=__sr()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function hn(n,e,t){return Math.max(e,Math.min(t,n))}function Kf(n,e){return(n%e+e)%e}function cl(n,e,t){return(1-t)*n+t*e}function ti(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=__sr(),this.y=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class n{constructor(e,t,i,s,o,r,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c)}set(e,t,i,s,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],E=s[0],m=s[3],f=s[6],A=s[1],v=s[4],y=s[7],I=s[2],C=s[5],R=s[8];return o[0]=r*E+a*A+l*I,o[3]=r*m+a*v+l*C,o[6]=r*f+a*y+l*R,o[1]=c*E+h*A+d*I,o[4]=c*m+h*v+d*C,o[7]=c*f+h*y+d*R,o[2]=u*E+p*A+g*I,o[5]=u*m+p*v+g*C,o[8]=u*f+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*r-a*c,u=a*l-h*o,p=c*o-r*l,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return e[0]=d*E,e[1]=(s*c-h*i)*E,e[2]=(a*i-s*r)*E,e[3]=u*E,e[4]=(h*t-s*l)*E,e[5]=(s*o-a*t)*E,e[6]=p*E,e[7]=(i*l-c*t)*E,e[8]=(r*t-i*o)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new je;function Bd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qf(){let n=na("canvas");return n.style.display="block",n}var yh={};function zo(n){n in yh||(yh[n]=!0,console.warn(n))}function jf(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function ep(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var mt={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=Ti(n.r),n.g=Ti(n.g),n.b=Ti(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=io(n.r),n.g=io(n.g),n.b=io(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===zi?Pa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ah=[.64,.33,.3,.6,.15,.06],vh=[.2126,.7152,.0722],Th=[.3127,.329],Mh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[Ji]:{primaries:Ah,whitePoint:Th,transfer:Pa,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:vh,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:Ah,whitePoint:Th,transfer:_t,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:vh,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});var Bs,Cc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=na("canvas")),Bs.width=e.width,Bs.height=e.height;let i=Bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ti(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},np=0,ia=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(dl(s[r].image)):o.push(dl(s[r]))}else o=dl(s);i.url=o}return t||(e.images[this.uuid]=i),i}};function dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ip=0,Tn=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fs,s=fs,o=ni,r=ps,a=qn,l=Mi,c=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=vi(),this.name="",this.source=new ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gt:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gt:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=_d;Tn.DEFAULT_ANISOTROPY=1;var wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],E=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-E)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+E)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(p+1)/2,I=(f+1)/2,C=(h+u)/4,R=(d+E)/4,P=(g+m)/4;return v>y&&v>I?v<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(v),s=C/i,o=R/i):y>I?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=C/s,o=P/s):I<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),i=R/o,s=P/o),this.set(i,s,o,t),this}let A=Math.sqrt((m-g)*(m-g)+(d-E)*(d-E)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-E)/A,this.z=(u-h)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this.w=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends Wi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new Tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ia(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Fc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},sa=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pc=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=o[r+0],p=o[r+1],g=o[r+2],E=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=E;return}if(d!==E||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*E,A=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let I=Math.sqrt(v),C=Math.atan2(I,f*A);m=Math.sin(m*C)/I,a=Math.sin(a*C)/I}let y=a*A;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,d=d*m+E*y,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=o[r],u=o[r+1],p=o[r+2],g=o[r+3];return e[t]=a*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-a*p,e[t+2]=c*g+h*p+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(o/2),u=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+i*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*__sr(),t=2*Math.PI*__sr(),i=__sr(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*i),h=2*(a*t-o*s),d=2*(o*i-r*t);return this.x=t+l*c+r*d-a*h,this.y=i+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this}randomDirection(){let e=__sr()*Math.PI*2,t=__sr()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new D,_h=new Xi,_i=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Vn):Vn.fromBufferAttribute(o,r),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yr.copy(i.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),Ar.subVectors(this.max,Po),Us.subVectors(e.a,Po),Ns.subVectors(e.b,Po),Os.subVectors(e.c,Po),Li.subVectors(Ns,Us),Hi.subVectors(Os,Ns),ss.subVectors(Us,Os);let t=[0,-Li.z,Li.y,0,-Hi.z,Hi.y,0,-ss.z,ss.y,Li.z,0,-Li.x,Hi.z,0,-Hi.x,ss.z,0,-ss.x,-Li.y,Li.x,0,-Hi.y,Hi.x,0,-ss.y,ss.x,0];return!fl(t,Us,Ns,Os,Ar)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,Us,Ns,Os,Ar))?!1:(vr.crossVectors(Li,Hi),t=[vr.x,vr.y,vr.z],fl(t,Us,Ns,Os,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ui=[new D,new D,new D,new D,new D,new D,new D,new D],Vn=new D,yr=new _i,Us=new D,Ns=new D,Os=new D,Li=new D,Hi=new D,ss=new D,Po=new D,Ar=new D,vr=new D,os=new D;function fl(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){os.fromArray(n,o);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sp=new _i,Io=new D,pl=new D,qi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sp.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(pl)),this.expandByPoint(Io.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new D,ml=new D,Tr=new D,Bi=new D,gl=new D,Mr=new D,El=new D,oa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ml.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(ml);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Tr),a=Bi.dot(this.direction),l=-Bi.dot(Tr),c=Bi.lengthSq(),h=Math.abs(1-r*r),d,u,p,g;if(h>0)if(d=r*l-a,u=r*a-l,g=o*h,d>=0)if(u>=-g)if(u<=g){let E=1/h;d*=E,u*=E,p=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ml).addScaledVector(Tr,u),p}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,s,o){gl.subVectors(t,e),Mr.subVectors(i,e),El.crossVectors(gl,Mr);let r=this.direction.dot(El),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(Mr.crossVectors(Bi,Mr));if(l<0)return null;let c=a*this.direction.dot(gl.cross(Bi));if(c<0||l+c>r)return null;let h=-a*Bi.dot(El);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m)}set(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=E,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),o=1/zs.setFromMatrixColumn(e,1).length(),r=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let u=r*h,p=r*d,g=a*h,E=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-E*c,t[9]=-a*l,t[2]=E-u*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,E=c*d;t[0]=u+E*a,t[4]=g*a-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-a,t[2]=p*a-g,t[6]=E+u*a,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,E=c*d;t[0]=u-E*a,t[4]=-r*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=r*h,t[9]=E-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,p=r*d,g=a*h,E=a*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+E,t[1]=l*d,t[5]=E*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,p=r*c,g=a*l,E=a*c;t[0]=l*h,t[4]=E-u*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-E*d}else if(e.order==="XZY"){let u=r*l,p=r*c,g=a*l,E=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+E,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=E*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,rp)}lookAt(e,t,i){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ui.crossVectors(i,In),Ui.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ui.crossVectors(i,In)),Ui.normalize(),Sr.crossVectors(In,Ui),s[0]=Ui.x,s[4]=Sr.x,s[8]=In.x,s[1]=Ui.y,s[5]=Sr.y,s[9]=In.y,s[2]=Ui.z,s[6]=Sr.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],E=i[6],m=i[10],f=i[14],A=i[3],v=i[7],y=i[11],I=i[15],C=s[0],R=s[4],P=s[8],b=s[12],S=s[1],x=s[5],z=s[9],k=s[13],X=s[2],j=s[6],Z=s[10],he=s[14],Y=s[3],ve=s[7],Re=s[11],Ne=s[15];return o[0]=r*C+a*S+l*X+c*Y,o[4]=r*R+a*x+l*j+c*ve,o[8]=r*P+a*z+l*Z+c*Re,o[12]=r*b+a*k+l*he+c*Ne,o[1]=h*C+d*S+u*X+p*Y,o[5]=h*R+d*x+u*j+p*ve,o[9]=h*P+d*z+u*Z+p*Re,o[13]=h*b+d*k+u*he+p*Ne,o[2]=g*C+E*S+m*X+f*Y,o[6]=g*R+E*x+m*j+f*ve,o[10]=g*P+E*z+m*Z+f*Re,o[14]=g*b+E*k+m*he+f*Ne,o[3]=A*C+v*S+y*X+I*Y,o[7]=A*R+v*x+y*j+I*ve,o[11]=A*P+v*z+y*Z+I*Re,o[15]=A*b+v*k+y*he+I*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],E=e[7],m=e[11],f=e[15];return g*(+o*l*d-s*c*d-o*a*u+i*c*u+s*a*p-i*l*p)+E*(+t*l*p-t*c*u+o*r*u-s*r*p+s*c*h-o*l*h)+m*(+t*c*d-t*a*p-o*r*d+i*r*p+o*a*h-i*c*h)+f*(-s*a*h-t*l*d+t*a*u+s*r*d-i*r*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],E=e[13],m=e[14],f=e[15],A=d*m*c-E*u*c+E*l*p-a*m*p-d*l*f+a*u*f,v=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,y=h*E*c-g*d*c+g*a*p-r*E*p-h*a*f+r*d*f,I=g*d*l-h*E*l-g*a*u+r*E*u+h*a*m-r*d*m,C=t*A+i*v+s*y+o*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=A*R,e[1]=(E*u*o-d*m*o-E*s*p+i*m*p+d*s*f-i*u*f)*R,e[2]=(a*m*o-E*l*o+E*s*c-i*m*c-a*s*f+i*l*f)*R,e[3]=(d*l*o-a*u*o-d*s*c+i*u*c+a*s*p-i*l*p)*R,e[4]=v*R,e[5]=(h*m*o-g*u*o+g*s*p-t*m*p-h*s*f+t*u*f)*R,e[6]=(g*l*o-r*m*o-g*s*c+t*m*c+r*s*f-t*l*f)*R,e[7]=(r*u*o-h*l*o+h*s*c-t*u*c-r*s*p+t*l*p)*R,e[8]=y*R,e[9]=(g*d*o-h*E*o-g*i*p+t*E*p+h*i*f-t*d*f)*R,e[10]=(r*E*o-g*a*o+g*i*c-t*E*c-r*i*f+t*a*f)*R,e[11]=(h*a*o-r*d*o-h*i*c+t*d*c+r*i*p-t*a*p)*R,e[12]=I*R,e[13]=(h*E*s-g*d*s+g*i*u-t*E*u-h*i*m+t*d*m)*R,e[14]=(g*a*s-r*E*s-g*i*l+t*E*l+r*i*m-t*a*m)*R,e[15]=(r*d*s-h*a*s+h*i*l-t*d*l-r*i*u+t*a*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,d=a+a,u=o*c,p=o*h,g=o*d,E=r*h,m=r*d,f=a*d,A=l*c,v=l*h,y=l*d,I=i.x,C=i.y,R=i.z;return s[0]=(1-(E+f))*I,s[1]=(p+y)*I,s[2]=(g-v)*I,s[3]=0,s[4]=(p-y)*C,s[5]=(1-(u+f))*C,s[6]=(m+A)*C,s[7]=0,s[8]=(g+v)*R,s[9]=(m-A)*R,s[10]=(1-(u+E))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,o=zs.set(s[0],s[1],s[2]).length(),r=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let c=1/o,h=1/r,d=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),i.x=o,i.y=r,i.z=a,this}makePerspective(e,t,i,s,o,r,a=Ai){let l=this.elements,c=2*o/(t-e),h=2*o/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),p,g;if(a===Ai)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===ea)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Ai){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(r-o),u=(t+e)*c,p=(i+s)*h,g,E;if(a===Ai)g=(r+o)*d,E=-2*d;else if(a===ea)g=o*d,E=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=E,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zs=new D,Wn=new Rt,op=new D(0,0,0),rp=new D(1,1,1),Ui=new D,Sr=new D,In=new D,bh=new Rt,wh=new Xi,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-hn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ap=0,Rh=new D,ks=new Xi,pi=new Rt,_r=new D,xo=new D,lp=new D,cp=new Xi,Ch=new D(1,0,0),Fh=new D(0,1,0),Ph=new D(0,0,1),Ih={type:"added"},hp={type:"removed"},Gs={type:"childadded",child:null},yl={type:"childremoved",child:null},Wt=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ri,i=new Xi,s=new D(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new je}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_r.copy(e):_r.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(xo,_r,this.up):pi.lookAt(_r,xo,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(pi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ih),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hp),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ih),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new D(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new D,mi=new D,Al=new D,gi=new D,Vs=new D,Ws=new D,xh=new D,vl=new D,Tl=new D,Ml=new D,Sl=new wt,_l=new wt,bl=new wt,ki=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Xn.subVectors(s,t),mi.subVectors(i,t),Al.subVectors(e,t);let r=Xn.dot(Xn),a=Xn.dot(mi),l=Xn.dot(Al),c=mi.dot(mi),h=mi.dot(Al),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,gi.x),l.addScaledVector(r,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return Sl.setScalar(0),_l.setScalar(0),bl.setScalar(0),Sl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,i),bl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Sl,o.x),r.addScaledVector(_l,o.y),r.addScaledVector(bl,o.z),r}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),mi.subVectors(e,t),Xn.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;Vs.subVectors(s,i),Ws.subVectors(o,i),vl.subVectors(e,i);let l=Vs.dot(vl),c=Ws.dot(vl);if(l<=0&&c<=0)return t.copy(i);Tl.subVectors(e,s);let h=Vs.dot(Tl),d=Ws.dot(Tl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector(Vs,r);Ml.subVectors(e,o);let p=Vs.dot(Ml),g=Ws.dot(Ml);if(g>=0&&p<=g)return t.copy(o);let E=p*c-l*g;if(E<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ws,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return xh.subVectors(o,s),a=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(xh,a);let f=1/(m+E+u);return r=E*f,a=u*f,t.copy(i).addScaledVector(Vs,r).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},br={h:0,s:0,l:0};function wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=Kf(e,1),t=hn(t,0,1),i=hn(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=wl(r,o,e+1/3),this.g=wl(r,o,e),this.b=wl(r,o,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=Ud[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return mt.fromWorkingColorSpace(cn.copy(this),e),Math.round(hn(cn.r*255,0,255))*65536+Math.round(hn(cn.g*255,0,255))*256+Math.round(hn(cn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(cn.copy(this),t);let i=cn.r,s=cn.g,o=cn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Bt){mt.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,s=cn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(br);let i=cl(Ni.h,br.h,t),s=cl(Ni.s,br.s,t),o=cl(Ni.l,br.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new te;te.NAMES=Ud;var dp=0,bi=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=vi(),this.name="",this.blending=Gi,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gl&&(i.blendSrc=this.blendSrc),this.blendDst!==Vl&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xe=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new D,wr=new oe,$t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ti(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),o=bt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var aa=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},up=0,Un=new Rt,Rl=new Wt,Xs=new D,xn=new _i,Do=new _i,en=new D,Ot=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bd(e)?la:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new je().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(i,3))}else{for(let i=0,s=t.count;i<s;i++){let o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(xn.min,Do.min),xn.expandByPoint(en),en.addVectors(xn.max,Do.max),xn.expandByPoint(en)):(xn.expandByPoint(Do.min),xn.expandByPoint(Do.max))}xn.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)en.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(en));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(e,c),en.add(Xs)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;let c=new D,h=new D,d=new D,u=new oe,p=new oe,g=new oe,E=new D,m=new D;function f(P,b,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),u.fromBufferAttribute(o,P),p.fromBufferAttribute(o,b),g.fromBufferAttribute(o,S),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let x=1/(p.x*g.y-g.x*p.y);isFinite(x)&&(E.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(x),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(x),a[P].add(E),a[b].add(E),a[S].add(E),l[P].add(m),l[b].add(m),l[S].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,b=A.length;P<b;++P){let S=A[P],x=S.start,z=S.count;for(let k=x,X=x+z;k<X;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new D,y=new D,I=new D,C=new D;function R(P){I.fromBufferAttribute(s,P),C.copy(I);let b=a[P];v.copy(b),v.sub(I.multiplyScalar(I.dot(b))).normalize(),y.crossVectors(C,b);let x=y.dot(l[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,x)}for(let P=0,b=A.length;P<b;++P){let S=A[P],x=S.start,z=S.count;for(let k=x,X=x+z;k<X;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new D,o=new D,r=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),E=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,E),r.fromBufferAttribute(t,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let E=0,m=l.length;E<m;E++){a.isInterleavedBufferAttribute?p=l[E]*a.data.stride+a.offset:p=l[E]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new $t(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],d=o[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dh=new Rt,rs=new oa,Rr=new qi,Lh=new D,Cr=new D,Fr=new D,Pr=new D,Cl=new D,Ir=new D,Hh=new D,xr=new D,H=class extends Wt{constructor(e=new Ot,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){Ir.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],d=o[l];h!==0&&(Cl.fromBufferAttribute(d,e),r?Ir.addScaledVector(Cl,h):Ir.addScaledVector(Cl.sub(t),h))}t.add(Ir)}return t}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(o),rs.copy(e.ray).recast(e.near),!(Rr.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Rr,Lh)===null||rs.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Dh.copy(o).invert(),rs.copy(e.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,E=u.length;g<E;g++){let m=u[g],f=r[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,I=v;y<I;y+=3){let C=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Dr(this,f,e,i,c,h,d,C,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(a.count,p.start+p.count);for(let m=g,f=E;m<f;m+=3){let A=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Dr(this,r,e,i,c,h,d,A,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,E=u.length;g<E;g++){let m=u[g],f=r[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,I=v;y<I;y+=3){let C=y,R=y+1,P=y+2;s=Dr(this,f,e,i,c,h,d,C,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(l.count,p.start+p.count);for(let m=g,f=E;m<f;m+=3){let A=m,v=m+1,y=m+2;s=Dr(this,r,e,i,c,h,d,A,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fp(n,e,t,i,s,o,r,a){let l;if(e.side===tn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Vi,a),l===null)return null;xr.copy(a),xr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xr);return c<t.near||c>t.far?null:{distance:c,point:xr.clone(),object:n}}function Dr(n,e,t,i,s,o,r,a,l,c){n.getVertexPosition(a,Cr),n.getVertexPosition(l,Fr),n.getVertexPosition(c,Pr);let h=fp(n,e,t,i,Cr,Fr,Pr,Hh);if(h){let d=new D;ki.getBarycoord(Hh,Cr,Fr,Pr,d),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,d,new oe)),o&&(h.uv1=ki.getInterpolatedAttribute(o,a,l,c,d,new oe)),r&&(h.normal=ki.getInterpolatedAttribute(r,a,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};ki.getNormal(Cr,Fr,Pr,u.normal),h.face=u,h.barycoord=d}return h}var En=class n extends Ot{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function g(E,m,f,A,v,y,I,C,R,P,b){let S=y/R,x=I/P,z=y/2,k=I/2,X=C/2,j=R+1,Z=P+1,he=0,Y=0,ve=new D;for(let Re=0;Re<Z;Re++){let Ne=Re*x-k;for(let nt=0;nt<j;nt++){let Ft=nt*S-z;ve[E]=Ft*A,ve[m]=Ne*v,ve[f]=X,c.push(ve.x,ve.y,ve.z),ve[E]=0,ve[m]=0,ve[f]=C>0?1:-1,h.push(ve.x,ve.y,ve.z),d.push(nt/R),d.push(1-Re/P),he+=1}}for(let Re=0;Re<P;Re++)for(let Ne=0;Ne<R;Ne++){let nt=u+Ne+j*Re,Ft=u+Ne+j*(Re+1),J=u+(Ne+1)+j*(Re+1),de=u+(Ne+1)+j*Re;l.push(nt,Ft,de),l.push(Ft,J,de),Y+=6}a.addGroup(p,Y,b),p+=Y,u+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ho(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=ho(n[t]);for(let s in i)e[s]=i[s]}return e}function pp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var yo={clone:ho,merge:gn},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ca=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new D,Bh=new oe,Uh=new oe,rn=class extends ca{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Bh,Uh),t.subVectors(Uh,Bh)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,Ic=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(qs,Ys,e,t);s.layers=this.layers,this.add(s);let o=new rn(qs,Ys,e,t);o.layers=this.layers,this.add(o);let r=new rn(qs,Ys,e,t);r.layers=this.layers,this.add(r);let a=new rn(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new rn(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new rn(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ha=class extends Tn{constructor(e,t,i,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ro,super(e,t,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ha(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),o=new sn({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:si});o.uniforms.tEquirect.value=t;let r=new H(s,o),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=ni),new Ic(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},Fl=new D,Ep=new D,yp=new je,yi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fl.subVectors(i,t).cross(Ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yp.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new qi,Lr=new D,Yo=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,o=new yi,r=new yi){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai){let i=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],E=s[10],m=s[11],f=s[12],A=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-o,u-c,m-p,y-f).normalize(),i[1].setComponents(l+o,u+c,m+p,y+f).normalize(),i[2].setComponents(l+r,u+h,m+g,y+A).normalize(),i[3].setComponents(l-r,u-h,m-g,y-A).normalize(),i[4].setComponents(l-a,u-d,m-E,y-v).normalize(),t===Ai)i[5].setComponents(l+a,u+d,m+E,y+v).normalize();else if(t===ea)i[5].setComponents(a,d,E,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Od(){let n=null,e=!1,t=null,i=null;function s(o,r){t(o,r),i=n.__noRaf(s)}return{start:function(){e!==!0&&t!==null&&(i=n.__noRaf(s),e=!0)},stop:function(){n.__noCaf(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Ap(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],E=d[p];E.start<=g.start+g.count+1?g.count=Math.max(g.count,E.start+E.count-g.start):(++u,d[u]=E)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let E=d[p];n.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var ce=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,p=[],g=[],E=[],m=[];for(let f=0;f<h;f++){let A=f*u-r;for(let v=0;v<c;v++){let y=v*d-o;g.push(y,-A,0),E.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<a;A++){let v=A+c*f,y=A+c*(f+1),I=A+1+c*(f+1),C=A+1+c*f;p.push(v,y,C),p.push(y,I,C)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(E,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E1=`PhysicalMaterial material;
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
#endif`,y1=`struct PhysicalMaterial {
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
}`,A1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s2=`float getShadowMask() {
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
}`,o2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r2=`#ifdef USE_SKINNING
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
#endif`,a2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l2=`#ifdef USE_SKINNING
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
#endif`,c2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f2=`#ifdef USE_TRANSMISSION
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
#endif`,p2=`#ifdef USE_TRANSMISSION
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
#endif`,m2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v2=`uniform sampler2D t2D;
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
}`,T2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b2=`#include <common>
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
}`,w2=`#if DEPTH_PACKING == 3200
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
}`,R2=`#define DISTANCE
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
}`,C2=`#define DISTANCE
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
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`uniform float scale;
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
}`,x2=`uniform vec3 diffuse;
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
}`,D2=`#include <common>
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
}`,L2=`uniform vec3 diffuse;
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
}`,H2=`#define LAMBERT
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
}`,B2=`#define LAMBERT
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
}`,U2=`#define MATCAP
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
}`,N2=`#define MATCAP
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
}`,O2=`#define NORMAL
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
}`,z2=`#define NORMAL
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
}`,k2=`#define PHONG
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
}`,G2=`#define PHONG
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
}`,V2=`#define STANDARD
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
}`,W2=`#define STANDARD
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
}`,X2=`#define TOON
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
}`,q2=`#define TOON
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
}`,Y2=`uniform float size;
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
}`,Z2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,J2=`uniform vec3 color;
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
}`,K2=`uniform float rotation;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:vp,alphahash_pars_fragment:Tp,alphamap_fragment:Mp,alphamap_pars_fragment:Sp,alphatest_fragment:_p,alphatest_pars_fragment:bp,aomap_fragment:wp,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Fp,begin_vertex:Pp,beginnormal_vertex:Ip,bsdfs:xp,iridescence_fragment:Dp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Np,color_fragment:Op,color_pars_fragment:zp,color_pars_vertex:kp,color_vertex:Gp,common:Vp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:qp,displacementmap_vertex:Yp,emissivemap_fragment:Zp,emissivemap_pars_fragment:$p,colorspace_fragment:Jp,colorspace_pars_fragment:Kp,envmap_fragment:Qp,envmap_common_pars_fragment:jp,envmap_pars_fragment:e1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:u1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:o1,fog_pars_fragment:r1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:h1,lights_pars_begin:d1,lights_toon_fragment:f1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:E1,lights_physical_pars_fragment:y1,lights_fragment_begin:A1,lights_fragment_maps:v1,lights_fragment_end:T1,logdepthbuf_fragment:M1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:b1,map_fragment:w1,map_pars_fragment:R1,map_particle_fragment:C1,map_particle_pars_fragment:F1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:I1,morphinstance_vertex:x1,morphcolor_vertex:D1,morphnormal_vertex:L1,morphtarget_pars_vertex:H1,morphtarget_vertex:B1,normal_fragment_begin:U1,normal_fragment_maps:N1,normal_pars_fragment:O1,normal_pars_vertex:z1,normal_vertex:k1,normalmap_pars_fragment:G1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:Z1,premultiplied_alpha_fragment:$1,project_vertex:J1,dithering_fragment:K1,dithering_pars_fragment:Q1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:e2,shadowmap_pars_fragment:t2,shadowmap_pars_vertex:n2,shadowmap_vertex:i2,shadowmask_pars_fragment:s2,skinbase_vertex:o2,skinning_pars_vertex:r2,skinning_vertex:a2,skinnormal_vertex:l2,specularmap_fragment:c2,specularmap_pars_fragment:h2,tonemapping_fragment:d2,tonemapping_pars_fragment:u2,transmission_fragment:f2,transmission_pars_fragment:p2,uv_pars_fragment:m2,uv_pars_vertex:g2,uv_vertex:E2,worldpos_vertex:y2,background_vert:A2,background_frag:v2,backgroundCube_vert:T2,backgroundCube_frag:M2,cube_vert:S2,cube_frag:_2,depth_vert:b2,depth_frag:w2,distanceRGBA_vert:R2,distanceRGBA_frag:C2,equirect_vert:F2,equirect_frag:P2,linedashed_vert:I2,linedashed_frag:x2,meshbasic_vert:D2,meshbasic_frag:L2,meshlambert_vert:H2,meshlambert_frag:B2,meshmatcap_vert:U2,meshmatcap_frag:N2,meshnormal_vert:O2,meshnormal_frag:z2,meshphong_vert:k2,meshphong_frag:G2,meshphysical_vert:V2,meshphysical_frag:W2,meshtoon_vert:X2,meshtoon_frag:q2,points_vert:Y2,points_frag:Z2,shadow_vert:$2,shadow_frag:J2,sprite_vert:K2,sprite_frag:Q2},ge={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ei={basic:{uniforms:gn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:gn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new te(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:gn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:gn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:gn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new te(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:gn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:gn([ge.points,ge.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:gn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:gn([ge.common,ge.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:gn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:gn([ge.sprite,ge.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:gn([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:gn([ge.lights,ge.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ei.physical={uniforms:gn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Hr={r:0,b:0,g:0},ls=new ri,j2=new Rt;function em(n,e,t,i,s,o,r){let a=new te(0),l=o===!0?0:1,c,h,d=null,u=0,p=null;function g(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function E(A){let v=!1,y=g(A);y===null?f(a,l):y&&y.isColor&&(f(y,1),v=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Fa)?(h===void 0&&(h=new H(new En(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ho(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(v.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j2.makeRotationFromEuler(ls)),h.material.toneMapped=mt.getTransfer(y.colorSpace)!==_t,(d!==y||u!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new H(new ce(2,2),new sn({name:"BackgroundMaterial",uniforms:ho(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=mt.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,v){A.getRGB(Hr,Nd(n)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,f(a,l)},render:E,addToRenderList:m}}function tm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),o=s,r=!1;function a(S,x,z,k,X){let j=!1,Z=d(k,z,x);o!==Z&&(o=Z,c(o.object)),j=p(S,k,z,X),j&&g(S,k,z,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(S,x,z,k),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,x,z){let k=z.wireframe===!0,X=i[S.id];X===void 0&&(X={},i[S.id]=X);let j=X[x.id];j===void 0&&(j={},X[x.id]=j);let Z=j[k];return Z===void 0&&(Z=u(l()),j[k]=Z),Z}function u(S){let x=[],z=[],k=[];for(let X=0;X<t;X++)x[X]=0,z[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:z,attributeDivisors:k,object:S,attributes:{},index:null}}function p(S,x,z,k){let X=o.attributes,j=x.attributes,Z=0,he=z.getAttributes();for(let Y in he)if(he[Y].location>=0){let Re=X[Y],Ne=j[Y];if(Ne===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Ne=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Ne=S.instanceColor)),Re===void 0||Re.attribute!==Ne||Ne&&Re.data!==Ne.data)return!0;Z++}return o.attributesNum!==Z||o.index!==k}function g(S,x,z,k){let X={},j=x.attributes,Z=0,he=z.getAttributes();for(let Y in he)if(he[Y].location>=0){let Re=j[Y];Re===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Re=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Re=S.instanceColor));let Ne={};Ne.attribute=Re,Re&&Re.data&&(Ne.data=Re.data),X[Y]=Ne,Z++}o.attributes=X,o.attributesNum=Z,o.index=k}function E(){let S=o.newAttributes;for(let x=0,z=S.length;x<z;x++)S[x]=0}function m(S){f(S,0)}function f(S,x){let z=o.newAttributes,k=o.enabledAttributes,X=o.attributeDivisors;z[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),X[S]!==x&&(n.vertexAttribDivisor(S,x),X[S]=x)}function A(){let S=o.newAttributes,x=o.enabledAttributes;for(let z=0,k=x.length;z<k;z++)x[z]!==S[z]&&(n.disableVertexAttribArray(z),x[z]=0)}function v(S,x,z,k,X,j,Z){Z===!0?n.vertexAttribIPointer(S,x,z,X,j):n.vertexAttribPointer(S,x,z,k,X,j)}function y(S,x,z,k){E();let X=k.attributes,j=z.getAttributes(),Z=x.defaultAttributeValues;for(let he in j){let Y=j[he];if(Y.location>=0){let ve=X[he];if(ve===void 0&&(he==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),he==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor)),ve!==void 0){let Re=ve.normalized,Ne=ve.itemSize,nt=e.get(ve);if(nt===void 0)continue;let Ft=nt.buffer,J=nt.type,de=nt.bytesPerElement,Le=J===n.INT||J===n.UNSIGNED_INT||ve.gpuType===p0;if(ve.isInterleavedBufferAttribute){let Te=ve.data,We=Te.stride,$e=ve.offset;if(Te.isInstancedInterleavedBuffer){for(let it=0;it<Y.locationSize;it++)f(Y.location+it,Te.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let it=0;it<Y.locationSize;it++)m(Y.location+it);n.bindBuffer(n.ARRAY_BUFFER,Ft);for(let it=0;it<Y.locationSize;it++)v(Y.location+it,Ne/Y.locationSize,J,Re,We*de,($e+Ne/Y.locationSize*it)*de,Le)}else{if(ve.isInstancedBufferAttribute){for(let Te=0;Te<Y.locationSize;Te++)f(Y.location+Te,ve.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Te=0;Te<Y.locationSize;Te++)m(Y.location+Te);n.bindBuffer(n.ARRAY_BUFFER,Ft);for(let Te=0;Te<Y.locationSize;Te++)v(Y.location+Te,Ne/Y.locationSize,J,Re,Ne*de,Ne/Y.locationSize*Te*de,Le)}}else if(Z!==void 0){let Re=Z[he];if(Re!==void 0)switch(Re.length){case 2:n.vertexAttrib2fv(Y.location,Re);break;case 3:n.vertexAttrib3fv(Y.location,Re);break;case 4:n.vertexAttrib4fv(Y.location,Re);break;default:n.vertexAttrib1fv(Y.location,Re)}}}}A()}function I(){P();for(let S in i){let x=i[S];for(let z in x){let k=x[z];for(let X in k)h(k[X].object),delete k[X];delete x[z]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let x=i[S.id];for(let z in x){let k=x[z];for(let X in k)h(k[X].object),delete k[X];delete x[z]}delete i[S.id]}function R(S){for(let x in i){let z=i[x];if(z[S.id]===void 0)continue;let k=z[S.id];for(let X in k)h(k[X].object),delete k[X];delete z[S.id]}}function P(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:E,enableAttribute:m,disableUnusedAttributes:A}}function nm(n,e,t){let i;function s(c){i=c}function o(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,i,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let E=0;E<d;E++)g+=h[E]*u[E];t.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function im(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==qn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Mi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ii&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:E,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:I,maxSamples:C}}function sm(n){let e=this,t=null,i=0,s=!1,o=!1,r=new yi,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,E=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{let A=o?0:i,v=A*4,y=f.clippingState||null;l.value=y,y=h(g,u,v,p);for(let I=0;I!==v;++I)y[I]=t[I];f.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,g){let E=d!==null?d.length:0,m=null;if(E!==0){if(m=l.value,g!==!0||m===null){let f=p+E*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,y=p;v!==E;++v,y+=4)r.copy(d[v]).applyMatrix4(A,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}function om(n){let e=new WeakMap;function t(r,a){return a===Kl?r.mapping=ro:a===Ql&&(r.mapping=ao),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===Kl||a===Ql)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new xc(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var uo=class extends ca{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eo=4,Nh=[.125,.215,.35,.446,.526,.582],us=20,Pl=new uo,Oh=new te,Il=null,xl=0,Dl=0,Ll=!1,hs=(1+Math.sqrt(5))/2,Zs=1/hs,zh=[new D(-hs,Zs,0),new D(hs,Zs,0),new D(-Zs,0,hs),new D(Zs,0,hs),new D(0,hs,-Zs),new D(0,hs,Zs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Il=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Il,xl,Dl),this._renderer.xr.enabled=Ll,e.scissorTest=!1,Br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ro||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Il=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Sn,format:qn,colorSpace:Ji,depthBuffer:!1},s=kh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(o)),this._blurMaterial=am(o,e,t)}return s}_compileMaterial(e){let t=new H(this._lodPlanes[0],e);this._renderer.compile(t,Pl)}_sceneToCubeUV(e,t,i,s){let a=new rn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Oh),h.toneMapping=oi,h.autoClear=!1;let p=new Xe({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new H(new En,p),E=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,E=!0):(p.color.copy(Oh),E=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):A===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let v=this._cubeSize;Br(s,A*v,f>2?v:0,v,v),h.setRenderTarget(s),E&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ro||e.mapping===ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new H(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Br(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Pl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=zh[(s-o-1)%zh.length];this._blur(e,o-1,o,r,a)}t.autoClear=i}_blur(e,t,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",o),this._halfBlur(r,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new H(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*us-1),E=o/g,m=isFinite(o)?1+Math.floor(h*E):us;m>us&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let f=[],A=0;for(let R=0;R<us;++R){let P=R/E,b=Math.exp(-P*P/2);f.push(b),R===0?A+=b:R<m&&(A+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/A;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let y=this._sizeLods[s],I=3*y*(s>v-eo?s-v+eo:0),C=4*(this._cubeSize-y);Br(t,I,C,3*y,2*y),l.setRenderTarget(t),l.render(d,Pl)}};function rm(n){let e=[],t=[],i=[],s=n,o=n-eo+1+Nh.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let l=1/a;r>n-eo?l=Nh[r-n+eo-1]:r===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,E=3,m=2,f=1,A=new Float32Array(E*g*p),v=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,P=C>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];A.set(b,E*g*C),v.set(u,m*g*C);let S=[C,C,C,C,C,C];y.set(S,f*g*C)}let I=new Ot;I.setAttribute("position",new $t(A,E)),I.setAttribute("uv",new $t(v,m)),I.setAttribute("faceIndex",new $t(y,f)),e.push(I),s>eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kh(n,e,t){let i=new nn(n,e,t);return i.texture.mapping=Fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Br(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function am(n,e,t){let i=new Float32Array(us),s=new D(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:T0(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Gh(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:T0(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Vh(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:T0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function T0(){return`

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
	`}function lm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Kl||l===Ql,h=l===ro||l===ao;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new da(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new da(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function cm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hm(n,e,t,i){let s={},o=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let E=u.morphAttributes[g];for(let m=0,f=E.length;m<f;m++)e.remove(E[m])}u.removeEventListener("dispose",r),delete s[u.id];let p=o.get(u);p&&(e.remove(p),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let E=p[g];for(let m=0,f=E.length;m<f;m++)e.update(E[m],n.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,E=0;if(p!==null){let A=p.array;E=p.version;for(let v=0,y=A.length;v<y;v+=3){let I=A[v+0],C=A[v+1],R=A[v+2];u.push(I,C,C,R,R,I)}}else if(g!==void 0){let A=g.array;E=g.version;for(let v=0,y=A.length/3-1;v<y;v+=3){let I=v+0,C=v+1,R=v+2;u.push(I,C,C,R,R,I)}}else return;let m=new(Bd(u)?la:aa)(u,1);m.version=E;let f=o.get(d);f&&e.remove(f),o.set(d,m)}function h(d){let u=o.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function dm(n,e,t){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,p){n.drawElements(i,p,o,u*r),t.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,u*r,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(u,p,g,E){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],E[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,u,0,E,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*E[A];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function um(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fm(n,e,t){let i=new WeakMap,s=new wt;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),E===!0&&(v=3);let y=a.attributes.position.count*v,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*I*4*d),R=new sa(C,y,I,d);R.type=ii,R.needsUpdate=!0;let P=v*4;for(let S=0;S<d;S++){let x=m[S],z=f[S],k=A[S],X=y*I*4*S;for(let j=0;j<x.count;j++){let Z=j*P;p===!0&&(s.fromBufferAttribute(x,j),C[X+Z+0]=s.x,C[X+Z+1]=s.y,C[X+Z+2]=s.z,C[X+Z+3]=0),g===!0&&(s.fromBufferAttribute(z,j),C[X+Z+4]=s.x,C[X+Z+5]=s.y,C[X+Z+6]=s.z,C[X+Z+7]=0),E===!0&&(s.fromBufferAttribute(k,j),C[X+Z+8]=s.x,C[X+Z+9]=s.y,C[X+Z+10]=s.z,C[X+Z+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new oe(y,I)},i.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let E=0;E<c.length;E++)p+=c[E];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function pm(n,e,t,i){let s=new WeakMap;function o(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var fo=class extends Tn{constructor(e,t,i,s,o,r,a,l,c,h=no){if(h!==no&&h!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===no&&(i=Si),i===void 0&&h===co&&(i=lo),super(null,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zd=new Tn,Wh=new fo(1,1),kd=new sa,Gd=new Pc,Vd=new ha,Xh=[],qh=[],Yh=new Float32Array(16),Zh=new Float32Array(9),$h=new Float32Array(4);function Ao(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=Xh[s];if(o===void 0&&(o=new Float32Array(s),Xh[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ia(n,e){let t=qh[e];t===void 0&&(t=new Int32Array(e),qh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function Em(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function ym(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Am(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;$h.set(i),n.uniformMatrix2fv(this.addr,!1,$h),Kt(t,i)}}function vm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;Zh.set(i),n.uniformMatrix3fv(this.addr,!1,Zh),Kt(t,i)}}function Tm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;Yh.set(i),n.uniformMatrix4fv(this.addr,!1,Yh),Kt(t,i)}}function Mm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function _m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function bm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function wm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Cm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Fm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function Pm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Wh.compareFunction=Hd,o=Wh):o=zd,t.setTexture2D(e||o,s)}function Im(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gd,s)}function xm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Vd,s)}function Dm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kd,s)}function Lm(n){switch(n){case 5126:return mm;case 35664:return gm;case 35665:return Em;case 35666:return ym;case 35674:return Am;case 35675:return vm;case 35676:return Tm;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return _m;case 35669:case 35673:return bm;case 5125:return wm;case 36294:return Rm;case 36295:return Cm;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Hm(n,e){n.uniform1fv(this.addr,e)}function Bm(n,e){let t=Ao(e,this.size,2);n.uniform2fv(this.addr,t)}function Um(n,e){let t=Ao(e,this.size,3);n.uniform3fv(this.addr,t)}function Nm(n,e){let t=Ao(e,this.size,4);n.uniform4fv(this.addr,t)}function Om(n,e){let t=Ao(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zm(n,e){let t=Ao(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function km(n,e){let t=Ao(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Gm(n,e){n.uniform1iv(this.addr,e)}function Vm(n,e){n.uniform2iv(this.addr,e)}function Wm(n,e){n.uniform3iv(this.addr,e)}function Xm(n,e){n.uniform4iv(this.addr,e)}function qm(n,e){n.uniform1uiv(this.addr,e)}function Ym(n,e){n.uniform2uiv(this.addr,e)}function Zm(n,e){n.uniform3uiv(this.addr,e)}function $m(n,e){n.uniform4uiv(this.addr,e)}function Jm(n,e,t){let i=this.cache,s=e.length,o=Ia(t,s);Jt(i,o)||(n.uniform1iv(this.addr,o),Kt(i,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||zd,o[r])}function Km(n,e,t){let i=this.cache,s=e.length,o=Ia(t,s);Jt(i,o)||(n.uniform1iv(this.addr,o),Kt(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Gd,o[r])}function Qm(n,e,t){let i=this.cache,s=e.length,o=Ia(t,s);Jt(i,o)||(n.uniform1iv(this.addr,o),Kt(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Vd,o[r])}function jm(n,e,t){let i=this.cache,s=e.length,o=Ia(t,s);Jt(i,o)||(n.uniform1iv(this.addr,o),Kt(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||kd,o[r])}function eg(n){switch(n){case 5126:return Hm;case 35664:return Bm;case 35665:return Um;case 35666:return Nm;case 35674:return Om;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Gm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return Zm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return jm}}var Dc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Lm(t.type)}},Lc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eg(t.type)}},Hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function Jh(n,e){n.seq.push(e),n.map[e.id]=e}function tg(n,e,t){let i=n.name,s=i.length;for(Hl.lastIndex=0;;){let o=Hl.exec(i),r=Hl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Jh(t,c===void 0?new Dc(a,n,e):new Lc(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Hc(a),Jh(t,d)),t=d}}}var so=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);tg(o,r,this)}}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Kh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ng=37297,ig=0;function sg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}var Qh=new je;function og(n){mt._getMatrix(Qh,mt.workingColorSpace,n);let e=`mat3( ${Qh.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+sg(n.getShaderSource(e),r)}else return s}function rg(n,e){let t=og(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ag(n,e){let t;switch(e){case Lf:t="Linear";break;case Hf:t="Reinhard";break;case Bf:t="Cineon";break;case Uf:t="ACESFilmic";break;case Of:t="AgX";break;case zf:t="Neutral";break;case Nf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ur=new D;function lg(){mt.getLuminanceCoefficients(Ur);let n=Ur.x.toFixed(4),e=Ur.y.toFixed(4),t=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function hg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function ko(n){return n!==""}function ed(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(n){return n.replace(ug,pg)}var fg=new Map;function pg(n,e){let t=tt[e];if(t===void 0){let i=fg.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bc(t)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(n){return n.replace(mg,gg)}function gg(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function id(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Eg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Md?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===f0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function yg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ro:case ao:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ag(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ao:e="ENVMAP_MODE_REFRACTION";break}return e}function vg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sd:e="ENVMAP_BLENDING_MULTIPLY";break;case xf:e="ENVMAP_BLENDING_MIX";break;case Df:e="ENVMAP_BLENDING_ADD";break}return e}function Tg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Mg(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=Eg(t),c=yg(t),h=Ag(t),d=vg(t),u=Tg(t),p=cg(t),g=hg(o),E=s.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),f.length>0&&(f+=`
`)):(m=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),f=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?tt.tonemapping_pars_fragment:"",t.toneMapping!==oi?ag("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,rg("linearToOutputTexel",t.outputColorSpace),lg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),r=Bc(r),r=ed(r,t),r=td(r,t),a=Bc(a),a=ed(a,t),a=td(a,t),r=nd(r),a=nd(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=A+m+r,y=A+f+a,I=Kh(s,s.VERTEX_SHADER,v),C=Kh(s,s.FRAGMENT_SHADER,y);s.attachShader(E,I),s.attachShader(E,C),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function R(x){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(E).trim(),k=s.getShaderInfoLog(I).trim(),X=s.getShaderInfoLog(C).trim(),j=!0,Z=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,I,C);else{let he=jh(s,I,"vertex"),Y=jh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+z+`
`+he+`
`+Y)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||X==="")&&(Z=!1);Z&&(x.diagnostics={runnable:j,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:X,prefix:f}})}s.deleteShader(I),s.deleteShader(C),P=new so(s,E),b=dg(s,E)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(E,ng)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ig++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=C,this}var Sg=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nc(e),t.set(e,i)),i}},Nc=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function _g(n,e,t,i,s,o,r){let a=new ra,l=new Uc,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,x,z,k){let X=z.fog,j=k.geometry,Z=b.isMeshStandardMaterial?z.environment:null,he=(b.isMeshStandardMaterial?t:e).get(b.envMap||Z),Y=he&&he.mapping===Fa?he.image.height:null,ve=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ne=Re!==void 0?Re.length:0,nt=0;j.morphAttributes.position!==void 0&&(nt=1),j.morphAttributes.normal!==void 0&&(nt=2),j.morphAttributes.color!==void 0&&(nt=3);let Ft,J,de,Le;if(ve){let Mt=ei[ve];Ft=Mt.vertexShader,J=Mt.fragmentShader}else Ft=b.vertexShader,J=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),Le=l.getFragmentShaderID(b);let Te=n.getRenderTarget(),We=n.state.buffers.depth.getReversed(),$e=k.isInstancedMesh===!0,it=k.isBatchedMesh===!0,Ut=!!b.map,ft=!!b.matcap,Vt=!!he,O=!!b.aoMap,Hn=!!b.lightMap,lt=!!b.bumpMap,ct=!!b.normalMap,Ge=!!b.displacementMap,xt=!!b.emissiveMap,ke=!!b.metalnessMap,F=!!b.roughnessMap,_=b.anisotropy>0,G=b.clearcoat>0,K=b.dispersion>0,ee=b.iridescence>0,$=b.sheen>0,He=b.transmission>0,Me=_&&!!b.anisotropyMap,Ce=G&&!!b.clearcoatMap,pt=G&&!!b.clearcoatNormalMap,re=G&&!!b.clearcoatRoughnessMap,Fe=ee&&!!b.iridescenceMap,Ve=ee&&!!b.iridescenceThicknessMap,qe=$&&!!b.sheenColorMap,Pe=$&&!!b.sheenRoughnessMap,ht=!!b.specularMap,et=!!b.specularColorMap,Pt=!!b.specularIntensityMap,B=He&&!!b.transmissionMap,Ae=He&&!!b.thicknessMap,q=!!b.gradientMap,Q=!!b.alphaMap,be=b.alphaTest>0,Se=!!b.alphaHash,Ke=!!b.extensions,kt=oi;b.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(kt=n.toneMapping);let an={shaderID:ve,shaderType:b.type,shaderName:b.name,vertexShader:Ft,fragmentShader:J,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:it,batchingColor:it&&k._colorsTexture!==null,instancing:$e,instancingColor:$e&&k.instanceColor!==null,instancingMorph:$e&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ji,alphaToCoverage:!!b.alphaToCoverage,map:Ut,matcap:ft,envMap:Vt,envMapMode:Vt&&he.mapping,envMapCubeUVHeight:Y,aoMap:O,lightMap:Hn,bumpMap:lt,normalMap:ct,displacementMap:u&&Ge,emissiveMap:xt,normalMapObjectSpace:ct&&b.normalMapType===Vf,normalMapTangentSpace:ct&&b.normalMapType===Ld,metalnessMap:ke,roughnessMap:F,anisotropy:_,anisotropyMap:Me,clearcoat:G,clearcoatMap:Ce,clearcoatNormalMap:pt,clearcoatRoughnessMap:re,dispersion:K,iridescence:ee,iridescenceMap:Fe,iridescenceThicknessMap:Ve,sheen:$,sheenColorMap:qe,sheenRoughnessMap:Pe,specularMap:ht,specularColorMap:et,specularIntensityMap:Pt,transmission:He,transmissionMap:B,thicknessMap:Ae,gradientMap:q,opaque:b.transparent===!1&&b.blending===Gi&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:be,alphaHash:Se,combine:b.combine,mapUv:Ut&&E(b.map.channel),aoMapUv:O&&E(b.aoMap.channel),lightMapUv:Hn&&E(b.lightMap.channel),bumpMapUv:lt&&E(b.bumpMap.channel),normalMapUv:ct&&E(b.normalMap.channel),displacementMapUv:Ge&&E(b.displacementMap.channel),emissiveMapUv:xt&&E(b.emissiveMap.channel),metalnessMapUv:ke&&E(b.metalnessMap.channel),roughnessMapUv:F&&E(b.roughnessMap.channel),anisotropyMapUv:Me&&E(b.anisotropyMap.channel),clearcoatMapUv:Ce&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:pt&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&E(b.sheenRoughnessMap.channel),specularMapUv:ht&&E(b.specularMap.channel),specularColorMapUv:et&&E(b.specularColorMap.channel),specularIntensityMapUv:Pt&&E(b.specularIntensityMap.channel),transmissionMapUv:B&&E(b.transmissionMap.channel),thicknessMapUv:Ae&&E(b.thicknessMap.channel),alphaMapUv:Q&&E(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ct||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!j.attributes.uv&&(Ut||Q),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:We,skinning:k.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:Ut&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===St,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ke&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&b.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return an.vertexUv1s=c.has(1),an.vertexUv2s=c.has(2),an.vertexUv3s=c.has(3),c.clear(),an}function f(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let x in b.defines)S.push(x),S.push(b.defines[x]);return b.isRawShaderMaterial===!1&&(A(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function A(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=g[b.type],x;if(S){let z=ei[S];x=yo.clone(z.uniforms)}else x=b.uniforms;return x}function I(b,S){let x;for(let z=0,k=h.length;z<k;z++){let X=h[z];if(X.cacheKey===S){x=X,++x.usedTimes;break}}return x===void 0&&(x=new Mg(n,S,b,o),h.push(x)),x}function C(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:I,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:P}}function bg(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function wg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function od(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d,u,p,g,E,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:E,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=E,f.group=m),e++,f}function a(d,u,p,g,E,m){let f=r(d,u,p,g,E,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,u,p,g,E,m){let f=r(d,u,p,g,E,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||wg),i.length>1&&i.sort(u||sd),s.length>1&&s.sort(u||sd)}function h(){for(let d=e,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function Rg(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new od,n.set(i,[r])):s>=o.length?(r=new od,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new te};break;case"SpotLight":t={position:new D,direction:new D,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new te,groundColor:new te};break;case"RectAreaLight":t={color:new te,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Fg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Pg=0;function Ig(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xg(n){let e=new Cg,t=Fg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,o=new Rt,r=new Rt;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,E=0,m=0,f=0,A=0,v=0,y=0,I=0,C=0,R=0;c.sort(Ig);for(let b=0,S=c.length;b<S;b++){let x=c[b],z=x.color,k=x.intensity,X=x.distance,j=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=z.r*k,d+=z.g*k,u+=z.b*k;else if(x.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(x.sh.coefficients[Z],k);R++}else if(x.isDirectionalLight){let Z=e.get(x);if(Z.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let he=x.shadow,Y=t.get(x);Y.shadowIntensity=he.intensity,Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=x.shadow.matrix,A++}i.directional[p]=Z,p++}else if(x.isSpotLight){let Z=e.get(x);Z.position.setFromMatrixPosition(x.matrixWorld),Z.color.copy(z).multiplyScalar(k),Z.distance=X,Z.coneCos=Math.cos(x.angle),Z.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),Z.decay=x.decay,i.spot[E]=Z;let he=x.shadow;if(x.map&&(i.spotLightMap[I]=x.map,I++,he.updateMatrices(x),x.castShadow&&C++),i.spotLightMatrix[E]=he.matrix,x.castShadow){let Y=t.get(x);Y.shadowIntensity=he.intensity,Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,i.spotShadow[E]=Y,i.spotShadowMap[E]=j,y++}E++}else if(x.isRectAreaLight){let Z=e.get(x);Z.color.copy(z).multiplyScalar(k),Z.halfWidth.set(x.width*.5,0,0),Z.halfHeight.set(0,x.height*.5,0),i.rectArea[m]=Z,m++}else if(x.isPointLight){let Z=e.get(x);if(Z.color.copy(x.color).multiplyScalar(x.intensity),Z.distance=x.distance,Z.decay=x.decay,x.castShadow){let he=x.shadow,Y=t.get(x);Y.shadowIntensity=he.intensity,Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,Y.shadowCameraNear=he.camera.near,Y.shadowCameraFar=he.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=x.shadow.matrix,v++}i.point[g]=Z,g++}else if(x.isHemisphereLight){let Z=e.get(x);Z.skyColor.copy(x.color).multiplyScalar(k),Z.groundColor.copy(x.groundColor).multiplyScalar(k),i.hemi[f]=Z,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==E||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==A||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==I||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=E,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=E,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=A,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=I,P.numLightProbes=R,i.version=Pg++)}function l(c,h){let d=0,u=0,p=0,g=0,E=0,m=h.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let v=c[f];if(v.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=i.hemi[E];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),E++}}}return{setup:a,setupView:l,state:i}}function rd(n){let e=new xg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function r(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Dg(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new rd(n),e.set(s,[a])):o>=r.length?(a=new rd(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Yi=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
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
}`;function Bg(n,e,t){let i=new Yo,s=new oe,o=new oe,r=new wt,a=new Yi({depthPacking:Eo}),l=new Oc,c={},h=t.maxTextureSize,d={[Vi]:tn,[tn]:Vi,[St]:St},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Lg,fragmentShader:Hg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new H(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let f=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),x=n.getActiveMipmapLevel(),z=n.state;z.setBlending(si),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=f!==Ei&&this.type===Ei,X=f===Ei&&this.type!==Ei;for(let j=0,Z=C.length;j<Z;j++){let he=C[j],Y=he.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ve=Y.getFrameExtents();if(s.multiply(ve),o.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/ve.x),s.x=o.x*ve.x,Y.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/ve.y),s.y=o.y*ve.y,Y.mapSize.y=o.y)),Y.map===null||k===!0||X===!0){let Ne=this.type!==Ei?{minFilter:Dn,magFilter:Dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new nn(s.x,s.y,Ne),Y.map.texture.name=he.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let Re=Y.getViewportCount();for(let Ne=0;Ne<Re;Ne++){let nt=Y.getViewport(Ne);r.set(o.x*nt.x,o.y*nt.y,o.x*nt.z,o.y*nt.w),z.viewport(r),Y.updateMatrices(he,Ne),i=Y.getFrustum(),y(R,P,Y.camera,he,this.type)}Y.isPointLightShadow!==!0&&this.type===Ei&&A(Y,P),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,x)};function A(C,R){let P=e.update(E);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new nn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,P,u,E,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,P,p,E,null)}function v(C,R,P,b){let S=null,x=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(x!==void 0)S=x;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=S.uuid,k=R.uuid,X=c[z];X===void 0&&(X={},c[z]=X);let j=X[k];j===void 0&&(j=S.clone(),X[k]=j,R.addEventListener("dispose",I)),S=j}if(S.visible=R.visible,S.wireframe=R.wireframe,b===Ei?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=n.properties.get(S);z.light=P}return S}function y(C,R,P,b,S){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Ei)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let k=e.update(C),X=C.material;if(Array.isArray(X)){let j=k.groups;for(let Z=0,he=j.length;Z<he;Z++){let Y=j[Z],ve=X[Y.materialIndex];if(ve&&ve.visible){let Re=v(C,ve,b,S);C.onBeforeShadow(n,C,R,P,k,Re,Y),n.renderBufferDirect(P,null,k,Re,C,Y),C.onAfterShadow(n,C,R,P,k,Re,Y)}}}else if(X.visible){let j=v(C,X,b,S);C.onBeforeShadow(n,C,R,P,k,j,null),n.renderBufferDirect(P,null,k,j,C,null),C.onAfterShadow(n,C,R,P,k,j,null)}}let z=C.children;for(let k=0,X=z.length;k<X;k++)y(z[k],R,P,b,S)}function I(C){C.target.removeEventListener("dispose",I);for(let P in c){let b=c[P],S=C.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var Ug={[Wl]:Xl,[ql]:$l,[Yl]:Jl,[oo]:Zl,[Xl]:Wl,[$l]:ql,[Jl]:Yl,[Zl]:oo};function Ng(n,e){function t(){let B=!1,Ae=new wt,q=null,Q=new wt(0,0,0,0);return{setMask:function(be){q!==be&&!B&&(n.colorMask(be,be,be,be),q=be)},setLocked:function(be){B=be},setClear:function(be,Se,Ke,kt,an){an===!0&&(be*=kt,Se*=kt,Ke*=kt),Ae.set(be,Se,Ke,kt),Q.equals(Ae)===!1&&(n.clearColor(be,Se,Ke,kt),Q.copy(Ae))},reset:function(){B=!1,q=null,Q.set(-1,0,0,0)}}}function i(){let B=!1,Ae=!1,q=null,Q=null,be=null;return{setReversed:function(Se){if(Ae!==Se){let Ke=e.get("EXT_clip_control");Ae?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let kt=be;be=null,this.setClear(kt)}Ae=Se},getReversed:function(){return Ae},setTest:function(Se){Se?Te(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(Se){q!==Se&&!B&&(n.depthMask(Se),q=Se)},setFunc:function(Se){if(Ae&&(Se=Ug[Se]),Q!==Se){switch(Se){case Wl:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case ql:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case Yl:n.depthFunc(n.EQUAL);break;case Zl:n.depthFunc(n.GEQUAL);break;case $l:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=Se}},setLocked:function(Se){B=Se},setClear:function(Se){be!==Se&&(Ae&&(Se=1-Se),n.clearDepth(Se),be=Se)},reset:function(){B=!1,q=null,Q=null,be=null,Ae=!1}}}function s(){let B=!1,Ae=null,q=null,Q=null,be=null,Se=null,Ke=null,kt=null,an=null;return{setTest:function(Mt){B||(Mt?Te(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Mt){Ae!==Mt&&!B&&(n.stencilMask(Mt),Ae=Mt)},setFunc:function(Mt,kn,hi){(q!==Mt||Q!==kn||be!==hi)&&(n.stencilFunc(Mt,kn,hi),q=Mt,Q=kn,be=hi)},setOp:function(Mt,kn,hi){(Se!==Mt||Ke!==kn||kt!==hi)&&(n.stencilOp(Mt,kn,hi),Se=Mt,Ke=kn,kt=hi)},setLocked:function(Mt){B=Mt},setClear:function(Mt){an!==Mt&&(n.clearStencil(Mt),an=Mt)},reset:function(){B=!1,Ae=null,q=null,Q=null,be=null,Se=null,Ke=null,kt=null,an=null}}}let o=new t,r=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,E=!1,m=null,f=null,A=null,v=null,y=null,I=null,C=null,R=new te(0,0,0),P=0,b=!1,S=null,x=null,z=null,k=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,he=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=he>=1):Y.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=he>=2);let ve=null,Re={},Ne=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),Ft=new wt().fromArray(Ne),J=new wt().fromArray(nt);function de(B,Ae,q,Q){let be=new Uint8Array(4),Se=n.createTexture();n.bindTexture(B,Se),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<q;Ke++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(Ae+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Se}let Le={};Le[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Te(n.DEPTH_TEST),r.setFunc(oo),lt(!1),ct(hh),Te(n.CULL_FACE),O(si);function Te(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function We(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function $e(B,Ae){return d[B]!==Ae?(n.bindFramebuffer(B,Ae),d[B]=Ae,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ae),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function it(B,Ae){let q=p,Q=!1;if(B){q=u.get(Ae),q===void 0&&(q=[],u.set(Ae,q));let be=B.textures;if(q.length!==be.length||q[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ke=be.length;Se<Ke;Se++)q[Se]=n.COLOR_ATTACHMENT0+Se;q.length=be.length,Q=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,Q=!0);Q&&n.drawBuffers(q)}function Ut(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let ft={[ds]:n.FUNC_ADD,[mf]:n.FUNC_SUBTRACT,[gf]:n.FUNC_REVERSE_SUBTRACT};ft[Ef]=n.MIN,ft[yf]=n.MAX;let Vt={[Af]:n.ZERO,[vf]:n.ONE,[Tf]:n.SRC_COLOR,[Gl]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[bf]:n.DST_COLOR,[Sf]:n.DST_ALPHA,[Mf]:n.ONE_MINUS_SRC_COLOR,[Vl]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[_f]:n.ONE_MINUS_DST_ALPHA,[Cf]:n.CONSTANT_COLOR,[Ff]:n.ONE_MINUS_CONSTANT_COLOR,[Pf]:n.CONSTANT_ALPHA,[If]:n.ONE_MINUS_CONSTANT_ALPHA};function O(B,Ae,q,Q,be,Se,Ke,kt,an,Mt){if(B===si){E===!0&&(We(n.BLEND),E=!1);return}if(E===!1&&(Te(n.BLEND),E=!0),B!==pf){if(B!==m||Mt!==b){if((f!==ds||y!==ds)&&(n.blendEquation(n.FUNC_ADD),f=ds,y=ds),Mt)switch(B){case Gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFunc(n.ONE,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}A=null,v=null,I=null,C=null,R.set(0,0,0),P=0,m=B,b=Mt}return}be=be||Ae,Se=Se||q,Ke=Ke||Q,(Ae!==f||be!==y)&&(n.blendEquationSeparate(ft[Ae],ft[be]),f=Ae,y=be),(q!==A||Q!==v||Se!==I||Ke!==C)&&(n.blendFuncSeparate(Vt[q],Vt[Q],Vt[Se],Vt[Ke]),A=q,v=Q,I=Se,C=Ke),(kt.equals(R)===!1||an!==P)&&(n.blendColor(kt.r,kt.g,kt.b,an),R.copy(kt),P=an),m=B,b=!1}function Hn(B,Ae){B.side===St?We(n.CULL_FACE):Te(n.CULL_FACE);let q=B.side===tn;Ae&&(q=!q),lt(q),B.blending===Gi&&B.transparent===!1?O(si):O(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);let Q=B.stencilWrite;a.setTest(Q),Q&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function ct(B){B!==uf?(Te(n.CULL_FACE),B!==x&&(B===hh?n.cullFace(n.BACK):B===ff?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),x=B}function Ge(B){B!==z&&(Z&&n.lineWidth(B),z=B)}function xt(B,Ae,q){B?(Te(n.POLYGON_OFFSET_FILL),(k!==Ae||X!==q)&&(n.polygonOffset(Ae,q),k=Ae,X=q)):We(n.POLYGON_OFFSET_FILL)}function ke(B){B?Te(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function F(B){B===void 0&&(B=n.TEXTURE0+j-1),ve!==B&&(n.activeTexture(B),ve=B)}function _(B,Ae,q){q===void 0&&(ve===null?q=n.TEXTURE0+j-1:q=ve);let Q=Re[q];Q===void 0&&(Q={type:void 0,texture:void 0},Re[q]=Q),(Q.type!==B||Q.texture!==Ae)&&(ve!==q&&(n.activeTexture(q),ve=q),n.bindTexture(B,Ae||Le[B]),Q.type=B,Q.texture=Ae)}function G(){let B=Re[ve];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qe(B){Ft.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ft.copy(B))}function Pe(B){J.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function ht(B,Ae){let q=c.get(Ae);q===void 0&&(q=new WeakMap,c.set(Ae,q));let Q=q.get(B);Q===void 0&&(Q=n.getUniformBlockIndex(Ae,B.name),q.set(B,Q))}function et(B,Ae){let Q=c.get(Ae).get(B);l.get(Ae)!==Q&&(n.uniformBlockBinding(Ae,Q,B.__bindingPointIndex),l.set(Ae,Q))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ve=null,Re={},d={},u=new WeakMap,p=[],g=null,E=!1,m=null,f=null,A=null,v=null,y=null,I=null,C=null,R=new te(0,0,0),P=0,b=!1,S=null,x=null,z=null,k=null,X=null,Ft.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Te,disable:We,bindFramebuffer:$e,drawBuffers:it,useProgram:Ut,setBlending:O,setMaterial:Hn,setFlipSided:lt,setCullFace:ct,setLineWidth:Ge,setPolygonOffset:xt,setScissorTest:ke,activeTexture:F,bindTexture:_,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:Fe,texImage3D:Ve,updateUBOMapping:ht,uniformBlockBinding:et,texStorage2D:pt,texStorage3D:re,texSubImage2D:$,texSubImage3D:He,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ce,scissor:qe,viewport:Pe,reset:Pt}}function ad(n,e,t,i){let s=Og(i);switch(t){case Cd:return n*e;case Pd:return n*e;case Id:return n*e*2;case E0:return n*e/s.components*s.byteLength;case y0:return n*e/s.components*s.byteLength;case xd:return n*e*2/s.components*s.byteLength;case A0:return n*e*2/s.components*s.byteLength;case Fd:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case v0:return n*e*4/s.components*s.byteLength;case Zr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(n,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(n,8)*Math.max(e,8)/2;case sc:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qr:case Tc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dd:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Og(n){switch(n){case Mi:case bd:return{byteLength:1,components:1};case qo:case wd:case Sn:return{byteLength:2,components:1};case m0:case g0:return{byteLength:2,components:4};case Si:case p0:case ii:return{byteLength:4,components:1};case Rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function zg(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,_){return p?new OffscreenCanvas(F,_):na("canvas")}function E(F,_,G){let K=1,ee=ke(F);if((ee.width>G||ee.height>G)&&(K=G/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let $=Math.floor(K*ee.width),He=Math.floor(K*ee.height);d===void 0&&(d=g($,He));let Me=_?g($,He):d;return Me.width=$,Me.height=He,Me.getContext("2d").drawImage(F,0,0,$,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+He+")."),Me}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),F;return F}function m(F){return F.generateMipmaps}function f(F){n.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,_,G,K,ee=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let $=_;if(_===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8)),_===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),_===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8)),_===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),_===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),_===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),_===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),_===n.RGBA){let He=ee?Pa:mt.getTransfer(K);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=He===_t?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(F,_){let G;return F?_===null||_===Si||_===lo?G=n.DEPTH24_STENCIL8:_===ii?G=n.DEPTH32F_STENCIL8:_===qo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Si||_===lo?G=n.DEPTH_COMPONENT24:_===ii?G=n.DEPTH_COMPONENT32F:_===qo&&(G=n.DEPTH_COMPONENT16),G}function I(F,_){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Dn&&F.minFilter!==ni?Math.log2(Math.max(_.width,_.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?_.mipmaps.length:1}function C(F){let _=F.target;_.removeEventListener("dispose",C),P(_),_.isVideoTexture&&h.delete(_)}function R(F){let _=F.target;_.removeEventListener("dispose",R),S(_)}function P(F){let _=i.get(F);if(_.__webglInit===void 0)return;let G=F.source,K=u.get(G);if(K){let ee=K[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(F),Object.keys(K).length===0&&u.delete(G)}i.remove(F)}function b(F){let _=i.get(F);n.deleteTexture(_.__webglTexture);let G=F.source,K=u.get(G);delete K[_.__cacheKey],r.memory.textures--}function S(F){let _=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let ee=0;ee<_.__webglFramebuffer[K].length;ee++)n.deleteFramebuffer(_.__webglFramebuffer[K][ee]);else n.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)n.deleteFramebuffer(_.__webglFramebuffer[K]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=F.textures;for(let K=0,ee=G.length;K<ee;K++){let $=i.get(G[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(G[K])}i.remove(F)}let x=0;function z(){x=0}function k(){let F=x;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),x+=1,F}function X(F){let _=[];return _.push(F.wrapS),_.push(F.wrapT),_.push(F.wrapR||0),_.push(F.magFilter),_.push(F.minFilter),_.push(F.anisotropy),_.push(F.internalFormat),_.push(F.format),_.push(F.type),_.push(F.generateMipmaps),_.push(F.premultiplyAlpha),_.push(F.flipY),_.push(F.unpackAlignment),_.push(F.colorSpace),_.join()}function j(F,_){let G=i.get(F);if(F.isVideoTexture&&Ge(F),F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){let K=F.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,F,_);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+_)}function Z(F,_){let G=i.get(F);if(F.version>0&&G.__version!==F.version){J(G,F,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+_)}function he(F,_){let G=i.get(F);if(F.version>0&&G.__version!==F.version){J(G,F,_);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+_)}function Y(F,_){let G=i.get(F);if(F.version>0&&G.__version!==F.version){de(G,F,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+_)}let ve={[Gt]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},Re={[Dn]:n.NEAREST,[kf]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[rl]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},Ne={[Wf]:n.NEVER,[Jf]:n.ALWAYS,[Xf]:n.LESS,[Hd]:n.LEQUAL,[qf]:n.EQUAL,[$f]:n.GEQUAL,[Yf]:n.GREATER,[Zf]:n.NOTEQUAL};function nt(F,_){if(_.type===ii&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===ni||_.magFilter===rl||_.magFilter===Er||_.magFilter===ps||_.minFilter===ni||_.minFilter===rl||_.minFilter===Er||_.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,ve[_.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,ve[_.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,ve[_.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Re[_.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Re[_.minFilter]),_.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Ne[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Dn||_.minFilter!==Er&&_.minFilter!==ps||_.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ft(F,_){let G=!1;F.__webglInit===void 0&&(F.__webglInit=!0,_.addEventListener("dispose",C));let K=_.source,ee=u.get(K);ee===void 0&&(ee={},u.set(K,ee));let $=X(_);if($!==F.__cacheKey){ee[$]===void 0&&(ee[$]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ee[$].usedTimes++;let He=ee[F.__cacheKey];He!==void 0&&(ee[F.__cacheKey].usedTimes--,He.usedTimes===0&&b(_)),F.__cacheKey=$,F.__webglTexture=ee[$].texture}return G}function J(F,_,G){let K=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=n.TEXTURE_3D);let ee=Ft(F,_),$=_.source;t.bindTexture(K,F.__webglTexture,n.TEXTURE0+G);let He=i.get($);if($.version!==He.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let Me=mt.getPrimaries(mt.workingColorSpace),Ce=_.colorSpace===zi?null:mt.getPrimaries(_.colorSpace),pt=_.colorSpace===zi||Me===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let re=E(_.image,!1,s.maxTextureSize);re=xt(_,re);let Fe=o.convert(_.format,_.colorSpace),Ve=o.convert(_.type),qe=v(_.internalFormat,Fe,Ve,_.colorSpace,_.isVideoTexture);nt(K,_);let Pe,ht=_.mipmaps,et=_.isVideoTexture!==!0,Pt=He.__version===void 0||ee===!0,B=$.dataReady,Ae=I(_,re);if(_.isDepthTexture)qe=y(_.format===co,_.type),Pt&&(et?t.texStorage2D(n.TEXTURE_2D,1,qe,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,qe,re.width,re.height,0,Fe,Ve,null));else if(_.isDataTexture)if(ht.length>0){et&&Pt&&t.texStorage2D(n.TEXTURE_2D,Ae,qe,ht[0].width,ht[0].height);for(let q=0,Q=ht.length;q<Q;q++)Pe=ht[q],et?B&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Pe.width,Pe.height,Fe,Ve,Pe.data):t.texImage2D(n.TEXTURE_2D,q,qe,Pe.width,Pe.height,0,Fe,Ve,Pe.data);_.generateMipmaps=!1}else et?(Pt&&t.texStorage2D(n.TEXTURE_2D,Ae,qe,re.width,re.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Fe,Ve,re.data)):t.texImage2D(n.TEXTURE_2D,0,qe,re.width,re.height,0,Fe,Ve,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){et&&Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,qe,ht[0].width,ht[0].height,re.depth);for(let q=0,Q=ht.length;q<Q;q++)if(Pe=ht[q],_.format!==qn)if(Fe!==null)if(et){if(B)if(_.layerUpdates.size>0){let be=ad(Pe.width,Pe.height,_.format,_.type);for(let Se of _.layerUpdates){let Ke=Pe.data.subarray(Se*be/Pe.data.BYTES_PER_ELEMENT,(Se+1)*be/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Se,Pe.width,Pe.height,1,Fe,Ke)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Pe.width,Pe.height,re.depth,Fe,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,qe,Pe.width,Pe.height,re.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Pe.width,Pe.height,re.depth,Fe,Ve,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,qe,Pe.width,Pe.height,re.depth,0,Fe,Ve,Pe.data)}else{et&&Pt&&t.texStorage2D(n.TEXTURE_2D,Ae,qe,ht[0].width,ht[0].height);for(let q=0,Q=ht.length;q<Q;q++)Pe=ht[q],_.format!==qn?Fe!==null?et?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Pe.width,Pe.height,Fe,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,q,qe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?B&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Pe.width,Pe.height,Fe,Ve,Pe.data):t.texImage2D(n.TEXTURE_2D,q,qe,Pe.width,Pe.height,0,Fe,Ve,Pe.data)}else if(_.isDataArrayTexture)if(et){if(Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,qe,re.width,re.height,re.depth),B)if(_.layerUpdates.size>0){let q=ad(re.width,re.height,_.format,_.type);for(let Q of _.layerUpdates){let be=re.data.subarray(Q*q/re.data.BYTES_PER_ELEMENT,(Q+1)*q/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,Fe,Ve,be)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Fe,Ve,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,qe,re.width,re.height,re.depth,0,Fe,Ve,re.data);else if(_.isData3DTexture)et?(Pt&&t.texStorage3D(n.TEXTURE_3D,Ae,qe,re.width,re.height,re.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Fe,Ve,re.data)):t.texImage3D(n.TEXTURE_3D,0,qe,re.width,re.height,re.depth,0,Fe,Ve,re.data);else if(_.isFramebufferTexture){if(Pt)if(et)t.texStorage2D(n.TEXTURE_2D,Ae,qe,re.width,re.height);else{let q=re.width,Q=re.height;for(let be=0;be<Ae;be++)t.texImage2D(n.TEXTURE_2D,be,qe,q,Q,0,Fe,Ve,null),q>>=1,Q>>=1}}else if(ht.length>0){if(et&&Pt){let q=ke(ht[0]);t.texStorage2D(n.TEXTURE_2D,Ae,qe,q.width,q.height)}for(let q=0,Q=ht.length;q<Q;q++)Pe=ht[q],et?B&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Fe,Ve,Pe):t.texImage2D(n.TEXTURE_2D,q,qe,Fe,Ve,Pe);_.generateMipmaps=!1}else if(et){if(Pt){let q=ke(re);t.texStorage2D(n.TEXTURE_2D,Ae,qe,q.width,q.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,Ve,re)}else t.texImage2D(n.TEXTURE_2D,0,qe,Fe,Ve,re);m(_)&&f(K),He.__version=$.version,_.onUpdate&&_.onUpdate(_)}F.__version=_.version}function de(F,_,G){if(_.image.length!==6)return;let K=Ft(F,_),ee=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+G);let $=i.get(ee);if(ee.version!==$.__version||K===!0){t.activeTexture(n.TEXTURE0+G);let He=mt.getPrimaries(mt.workingColorSpace),Me=_.colorSpace===zi?null:mt.getPrimaries(_.colorSpace),Ce=_.colorSpace===zi||He===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let pt=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,Fe=[];for(let Q=0;Q<6;Q++)!pt&&!re?Fe[Q]=E(_.image[Q],!0,s.maxCubemapSize):Fe[Q]=re?_.image[Q].image:_.image[Q],Fe[Q]=xt(_,Fe[Q]);let Ve=Fe[0],qe=o.convert(_.format,_.colorSpace),Pe=o.convert(_.type),ht=v(_.internalFormat,qe,Pe,_.colorSpace),et=_.isVideoTexture!==!0,Pt=$.__version===void 0||K===!0,B=ee.dataReady,Ae=I(_,Ve);nt(n.TEXTURE_CUBE_MAP,_);let q;if(pt){et&&Pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ht,Ve.width,Ve.height);for(let Q=0;Q<6;Q++){q=Fe[Q].mipmaps;for(let be=0;be<q.length;be++){let Se=q[be];_.format!==qn?qe!==null?et?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,Se.width,Se.height,qe,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,ht,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,Se.width,Se.height,qe,Pe,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,ht,Se.width,Se.height,0,qe,Pe,Se.data)}}}else{if(q=_.mipmaps,et&&Pt){q.length>0&&Ae++;let Q=ke(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ht,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){et?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Fe[Q].width,Fe[Q].height,qe,Pe,Fe[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ht,Fe[Q].width,Fe[Q].height,0,qe,Pe,Fe[Q].data);for(let be=0;be<q.length;be++){let Ke=q[be].image[Q].image;et?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,Ke.width,Ke.height,qe,Pe,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,ht,Ke.width,Ke.height,0,qe,Pe,Ke.data)}}else{et?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,qe,Pe,Fe[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ht,qe,Pe,Fe[Q]);for(let be=0;be<q.length;be++){let Se=q[be];et?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,qe,Pe,Se.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,ht,qe,Pe,Se.image[Q])}}}m(_)&&f(n.TEXTURE_CUBE_MAP),$.__version=ee.version,_.onUpdate&&_.onUpdate(_)}F.__version=_.version}function Le(F,_,G,K,ee,$){let He=o.convert(G.format,G.colorSpace),Me=o.convert(G.type),Ce=v(G.internalFormat,He,Me,G.colorSpace),pt=i.get(_),re=i.get(G);if(re.__renderTarget=_,!pt.__hasExternalTextures){let Fe=Math.max(1,_.width>>$),Ve=Math.max(1,_.height>>$);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,Ce,Fe,Ve,_.depth,0,He,Me,null):t.texImage2D(ee,$,Ce,Fe,Ve,0,He,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ct(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ee,re.__webglTexture,0,lt(_)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ee,re.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(F,_,G){if(n.bindRenderbuffer(n.RENDERBUFFER,F),_.depthBuffer){let K=_.depthTexture,ee=K&&K.isDepthTexture?K.type:null,$=y(_.stencilBuffer,ee),He=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=lt(_);ct(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,$,_.width,_.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,$,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,$,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,F)}else{let K=_.textures;for(let ee=0;ee<K.length;ee++){let $=K[ee],He=o.convert($.format,$.colorSpace),Me=o.convert($.type),Ce=v($.internalFormat,He,Me,$.colorSpace),pt=lt(_);G&&ct(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Ce,_.width,_.height):ct(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Ce,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(F,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);let ee=K.__webglTexture,$=lt(_);if(_.depthTexture.format===no)ct(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(_.depthTexture.format===co)ct(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function $e(F){let _=i.get(F),G=F.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==F.depthTexture){let K=F.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=K}if(F.depthTexture&&!_.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");We(_.__webglFramebuffer,F)}else if(G){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=n.createRenderbuffer(),Te(_.__webglDepthbuffer[K],F,!1);else{let ee=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Te(_.__webglDepthbuffer,F,!1);else{let K=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(F,_,G){let K=i.get(F);_!==void 0&&Le(K.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&$e(F)}function Ut(F){let _=F.texture,G=i.get(F),K=i.get(_);F.addEventListener("dispose",R);let ee=F.textures,$=F.isWebGLCubeRenderTarget===!0,He=ee.length>1;if(He||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=_.version,r.memory.textures++),$){G.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[Me]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)G.__webglFramebuffer[Me][Ce]=n.createFramebuffer()}else G.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let Me=0;Me<_.mipmaps.length;Me++)G.__webglFramebuffer[Me]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(He)for(let Me=0,Ce=ee.length;Me<Ce;Me++){let pt=i.get(ee[Me]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),r.memory.textures++)}if(F.samples>0&&ct(F)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Me=0;Me<ee.length;Me++){let Ce=ee[Me];G.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Me]);let pt=o.convert(Ce.format,Ce.colorSpace),re=o.convert(Ce.type),Fe=v(Ce.internalFormat,pt,re,Ce.colorSpace,F.isXRRenderTarget===!0),Ve=lt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Fe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,G.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Te(G.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),nt(n.TEXTURE_CUBE_MAP,_);for(let Me=0;Me<6;Me++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)Le(G.__webglFramebuffer[Me][Ce],F,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ce);else Le(G.__webglFramebuffer[Me],F,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(_)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Me=0,Ce=ee.length;Me<Ce;Me++){let pt=ee[Me],re=i.get(pt);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),nt(n.TEXTURE_2D,pt),Le(G.__webglFramebuffer,F,pt,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),m(pt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Me=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,K.__webglTexture),nt(Me,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)Le(G.__webglFramebuffer[Ce],F,_,n.COLOR_ATTACHMENT0,Me,Ce);else Le(G.__webglFramebuffer,F,_,n.COLOR_ATTACHMENT0,Me,0);m(_)&&f(Me),t.unbindTexture()}F.depthBuffer&&$e(F)}function ft(F){let _=F.textures;for(let G=0,K=_.length;G<K;G++){let ee=_[G];if(m(ee)){let $=A(F),He=i.get(ee).__webglTexture;t.bindTexture($,He),f($),t.unbindTexture()}}}let Vt=[],O=[];function Hn(F){if(F.samples>0){if(ct(F)===!1){let _=F.textures,G=F.width,K=F.height,ee=n.COLOR_BUFFER_BIT,$=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=i.get(F),Me=_.length>1;if(Me)for(let Ce=0;Ce<_.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ce=0;Ce<_.length;Ce++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[Ce]);let pt=i.get(_[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,ee,n.NEAREST),l===!0&&(Vt.length=0,O.length=0,Vt.push(n.COLOR_ATTACHMENT0+Ce),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Vt.push($),O.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Ce=0;Ce<_.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,He.__webglColorRenderbuffer[Ce]);let pt=i.get(_[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,pt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let _=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function lt(F){return Math.min(s.maxSamples,F.samples)}function ct(F){let _=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ge(F){let _=r.render.frame;h.get(F)!==_&&(h.set(F,_),F.update())}function xt(F,_){let G=F.colorSpace,K=F.format,ee=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||G!==Ji&&G!==zi&&(mt.getTransfer(G)===_t?(K!==qn||ee!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),_}function ke(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=he,this.setTextureCube=Y,this.rebindTextures=it,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Hn,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ct}function kg(n,e){function t(i,s=zi){let o,r=mt.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===m0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===g0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bd)return n.BYTE;if(i===wd)return n.SHORT;if(i===qo)return n.UNSIGNED_SHORT;if(i===p0)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===Cd)return n.ALPHA;if(i===Fd)return n.RGB;if(i===qn)return n.RGBA;if(i===Pd)return n.LUMINANCE;if(i===Id)return n.LUMINANCE_ALPHA;if(i===no)return n.DEPTH_COMPONENT;if(i===co)return n.DEPTH_STENCIL;if(i===E0)return n.RED;if(i===y0)return n.RED_INTEGER;if(i===xd)return n.RG;if(i===A0)return n.RG_INTEGER;if(i===v0)return n.RGBA_INTEGER;if(i===Zr||i===$r||i===Jr||i===Kr)if(r===_t)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Zr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Zr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ec||i===tc||i===nc||i===ic)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ec)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===oc||i===rc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===sc||i===oc)return r===_t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===rc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ac||i===lc||i===cc||i===hc||i===dc||i===uc||i===fc||i===pc||i===mc||i===gc||i===Ec||i===yc||i===Ac||i===vc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ac)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qr||i===Tc||i===Mc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Qr)return r===_t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dd||i===Sc||i===_c||i===bc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Qr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zc=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ie=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gg={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let E of e.hand.values()){let m=t.getJointPose(E,i),f=this._getHandJoint(c,E);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Tn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new sn({vertexShader:Vg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new ce(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends Wi{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,E=new kc,m=t.getContextAttributes(),f=null,A=null,v=[],y=[],I=new oe,C=null,R=new rn;R.viewport=new wt;let P=new rn;P.viewport=new wt;let b=[R,P],S=new zc,x=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=v[J];return de===void 0&&(de=new Go,v[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=v[J];return de===void 0&&(de=new Go,v[J]=de),de.getGripSpace()},this.getHand=function(J){let de=v[J];return de===void 0&&(de=new Go,v[J]=de),de.getHandSpace()};function k(J){let de=y.indexOf(J.inputSource);if(de===-1)return;let Le=v[de];Le!==void 0&&(Le.update(J.inputSource,J.frame,c||r),Le.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let J=0;J<v.length;J++){let de=y[J];de!==null&&(y[J]=null,v[J].disconnect(de))}x=null,z=null,E.reset(),e.setRenderTarget(f),p=null,u=null,d=null,s=null,A=null,Ft.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new nn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,Le=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?co:no,Le=m.stencil?lo:Si);let We={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:o};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(We),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new nn(u.textureWidth,u.textureHeight,{format:qn,type:Mi,depthTexture:new fo(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function j(J){for(let de=0;de<J.removed.length;de++){let Le=J.removed[de],Te=y.indexOf(Le);Te>=0&&(y[Te]=null,v[Te].disconnect(Le))}for(let de=0;de<J.added.length;de++){let Le=J.added[de],Te=y.indexOf(Le);if(Te===-1){for(let $e=0;$e<v.length;$e++)if($e>=y.length){y.push(Le),Te=$e;break}else if(y[$e]===null){y[$e]=Le,Te=$e;break}if(Te===-1)break}let We=v[Te];We&&We.connect(Le)}}let Z=new D,he=new D;function Y(J,de,Le){Z.setFromMatrixPosition(de.matrixWorld),he.setFromMatrixPosition(Le.matrixWorld);let Te=Z.distanceTo(he),We=de.projectionMatrix.elements,$e=Le.projectionMatrix.elements,it=We[14]/(We[10]-1),Ut=We[14]/(We[10]+1),ft=(We[9]+1)/We[5],Vt=(We[9]-1)/We[5],O=(We[8]-1)/We[0],Hn=($e[8]+1)/$e[0],lt=it*O,ct=it*Hn,Ge=Te/(-O+Hn),xt=Ge*-O;if(de.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(xt),J.translateZ(Ge),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),We[10]===-1)J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let ke=it+Ge,F=Ut+Ge,_=lt-xt,G=ct+(Te-xt),K=ft*Ut/F*ke,ee=Vt*Ut/F*ke;J.projectionMatrix.makePerspective(_,G,K,ee,ke,F),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ve(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let de=J.near,Le=J.far;E.texture!==null&&(E.depthNear>0&&(de=E.depthNear),E.depthFar>0&&(Le=E.depthFar)),S.near=P.near=R.near=de,S.far=P.far=R.far=Le,(x!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),x=S.near,z=S.far),R.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,S.layers.mask=R.layers.mask|P.layers.mask;let Te=J.parent,We=S.cameras;ve(S,Te);for(let $e=0;$e<We.length;$e++)ve(We[$e],Te);We.length===2?Y(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),Re(J,S,Te)};function Re(J,de,Le){Le===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(Le.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ta*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(S)};let Ne=null;function nt(J,de){if(h=de.getViewerPose(c||r),g=de,h!==null){let Le=h.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let Te=!1;Le.length!==S.cameras.length&&(S.cameras.length=0,Te=!0);for(let $e=0;$e<Le.length;$e++){let it=Le[$e],Ut=null;if(p!==null)Ut=p.getViewport(it);else{let Vt=d.getViewSubImage(u,it);Ut=Vt.viewport,$e===0&&(e.setRenderTargetTextures(A,Vt.colorTexture,u.ignoreDepthValues?void 0:Vt.depthStencilTexture),e.setRenderTarget(A))}let ft=b[$e];ft===void 0&&(ft=new rn,ft.layers.enable($e),ft.viewport=new wt,b[$e]=ft),ft.matrix.fromArray(it.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(it.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),$e===0&&(S.matrix.copy(ft.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Te===!0&&S.cameras.push(ft)}let We=s.enabledFeatures;if(We&&We.includes("depth-sensing")){let $e=d.getDepthInformation(Le[0]);$e&&$e.isValid&&$e.texture&&E.init(e,$e,s.renderState)}}for(let Le=0;Le<v.length;Le++){let Te=y[Le],We=v[Le];Te!==null&&We!==void 0&&We.update(Te,de,c||r)}Ne&&Ne(J,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}let Ft=new Od;Ft.setAnimationLoop(nt),this.setAnimationLoop=function(J){Ne=J},this.dispose=function(){}}},cs=new ri,Xg=new Rt;function qg(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Nd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,A,v,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),E(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,A,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),v=A.envMap,y=A.envMapRotation;v&&(m.envMap.value=v,cs.copy(y),cs.x*=-1,cs.y*=-1,cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(cs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function E(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yg(n,e,t,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,v){let y=v.program;i.uniformBlockBinding(A,y)}function c(A,v){let y=s[A.id];y===void 0&&(g(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",m));let I=v.program;i.updateUBOMapping(A,I);let C=e.render.frame;o[A.id]!==C&&(u(A),o[A.id]=C)}function h(A){let v=d();A.__bindingPointIndex=v;let y=n.createBuffer(),I=A.__size,C=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function d(){for(let A=0;A<a;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let v=s[A.id],y=A.uniforms,I=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,R=y.length;C<R;C++){let P=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,S=P.length;b<S;b++){let x=P[b];if(p(x,C,b,I)===!0){let z=x.__offset,k=Array.isArray(x.value)?x.value:[x.value],X=0;for(let j=0;j<k.length;j++){let Z=k[j],he=E(Z);typeof Z=="number"||typeof Z=="boolean"?(x.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,z+X,x.__data)):Z.isMatrix3?(x.__data[0]=Z.elements[0],x.__data[1]=Z.elements[1],x.__data[2]=Z.elements[2],x.__data[3]=0,x.__data[4]=Z.elements[3],x.__data[5]=Z.elements[4],x.__data[6]=Z.elements[5],x.__data[7]=0,x.__data[8]=Z.elements[6],x.__data[9]=Z.elements[7],x.__data[10]=Z.elements[8],x.__data[11]=0):(Z.toArray(x.__data,X),X+=he.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,x.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,v,y,I){let C=A.value,R=v+"_"+y;if(I[R]===void 0)return typeof C=="number"||typeof C=="boolean"?I[R]=C:I[R]=C.clone(),!0;{let P=I[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return I[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(A){let v=A.uniforms,y=0,I=16;for(let R=0,P=v.length;R<P;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,x=b.length;S<x;S++){let z=b[S],k=Array.isArray(z.value)?z.value:[z.value];for(let X=0,j=k.length;X<j;X++){let Z=k[X],he=E(Z),Y=y%I,ve=Y%he.boundary,Re=Y+ve;y+=ve,Re!==0&&I-Re<he.storage&&(y+=I-Re),z.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=he.storage}}}let C=y%I;return C>0&&(y+=I-C),A.__size=y,A.__cache={},this}function E(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function m(A){let v=A.target;v.removeEventListener("dispose",m);let y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function f(){for(let A in s)n.deleteBuffer(s[A]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}var ua=class{constructor(e={}){let{canvas:t=Qf(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),E=new Int32Array(4),m=null,f=null,A=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=oi,this.toneMappingExposure=1;let y=this,I=!1,C=0,R=0,P=null,b=-1,S=null,x=new wt,z=new wt,k=null,X=new te(0),j=0,Z=t.width,he=t.height,Y=1,ve=null,Re=null,Ne=new wt(0,0,Z,he),nt=new wt(0,0,Z,he),Ft=!1,J=new Yo,de=!1,Le=!1,Te=new Rt,We=new Rt,$e=new D,it=new wt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Vt(){return P===null?Y:1}let O=i;function Hn(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${u0}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Se,!1),O===null){let U="webgl2";if(O=Hn(U,w),O===null)throw Hn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let lt,ct,Ge,xt,ke,F,_,G,K,ee,$,He,Me,Ce,pt,re,Fe,Ve,qe,Pe,ht,et,Pt,B;function Ae(){lt=new cm(O),lt.init(),et=new kg(O,lt),ct=new im(O,lt,e,et),Ge=new Ng(O,lt),ct.reverseDepthBuffer&&u&&Ge.buffers.depth.setReversed(!0),xt=new um(O),ke=new bg,F=new zg(O,lt,Ge,ke,ct,et,xt),_=new om(y),G=new lm(y),K=new Ap(O),Pt=new tm(O,K),ee=new hm(O,K,xt,Pt),$=new pm(O,ee,K,xt),qe=new fm(O,ct,F),re=new sm(ke),He=new _g(y,_,G,lt,ct,Pt,re),Me=new qg(y,ke),Ce=new Rg,pt=new Dg(lt),Ve=new em(y,_,G,Ge,$,p,l),Fe=new Bg(y,$,ct),B=new Yg(O,xt,ct,Ge),Pe=new nm(O,lt,xt),ht=new dm(O,lt,xt),xt.programs=He.programs,y.capabilities=ct,y.extensions=lt,y.properties=ke,y.renderLists=Ce,y.shadowMap=Fe,y.state=Ge,y.info=xt}Ae();let q=new Gc(y,O);this.xr=q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(Z,he,!1))},this.getSize=function(w){return w.set(Z,he)},this.setSize=function(w,U,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=w,he=U,t.width=Math.floor(w*Y),t.height=Math.floor(U*Y),V===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Z*Y,he*Y).floor()},this.setDrawingBufferSize=function(w,U,V){Z=w,he=U,Y=V,t.width=Math.floor(w*V),t.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(x)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,U,V,W){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,U,V,W),Ge.viewport(x.copy(Ne).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(nt)},this.setScissor=function(w,U,V,W){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,U,V,W),Ge.scissor(z.copy(nt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(w){Ge.setScissorTest(Ft=w)},this.setOpaqueSort=function(w){ve=w},this.setTransparentSort=function(w){Re=w},this.getClearColor=function(w){return w.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(w=!0,U=!0,V=!0){let W=0;if(w){let N=!1;if(P!==null){let ae=P.texture.format;N=ae===v0||ae===A0||ae===y0}if(N){let ae=P.texture.type,_e=ae===Mi||ae===Si||ae===qo||ae===lo||ae===m0||ae===g0,Ie=Ve.getClearColor(),xe=Ve.getClearAlpha(),Ze=Ie.r,Qe=Ie.g,De=Ie.b;_e?(g[0]=Ze,g[1]=Qe,g[2]=De,g[3]=xe,O.clearBufferuiv(O.COLOR,0,g)):(E[0]=Ze,E[1]=Qe,E[2]=De,E[3]=xe,O.clearBufferiv(O.COLOR,0,E))}else W|=O.COLOR_BUFFER_BIT}U&&(W|=O.DEPTH_BUFFER_BIT),V&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ce.dispose(),pt.dispose(),ke.dispose(),_.dispose(),G.dispose(),$.dispose(),Pt.dispose(),B.dispose(),He.dispose(),q.dispose(),q.removeEventListener("sessionstart",nh),q.removeEventListener("sessionend",ih),is.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=xt.autoReset,U=Fe.enabled,V=Fe.autoUpdate,W=Fe.needsUpdate,N=Fe.type;Ae(),xt.autoReset=w,Fe.enabled=U,Fe.autoUpdate=V,Fe.needsUpdate=W,Fe.type=N}function Se(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ke(w){let U=w.target;U.removeEventListener("dispose",Ke),kt(U)}function kt(w){an(w),ke.remove(w)}function an(w){let U=ke.get(w).programs;U!==void 0&&(U.forEach(function(V){He.releaseProgram(V)}),w.isShaderMaterial&&He.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,W,N,ae){U===null&&(U=Ut);let _e=N.isMesh&&N.matrixWorld.determinant()<0,Ie=cf(w,U,V,W,N);Ge.setMaterial(W,_e);let xe=V.index,Ze=1;if(W.wireframe===!0){if(xe=ee.getWireframeAttribute(V),xe===void 0)return;Ze=2}let Qe=V.drawRange,De=V.attributes.position,Et=Qe.start*Ze,It=(Qe.start+Qe.count)*Ze;ae!==null&&(Et=Math.max(Et,ae.start*Ze),It=Math.min(It,(ae.start+ae.count)*Ze)),xe!==null?(Et=Math.max(Et,0),It=Math.min(It,xe.count)):De!=null&&(Et=Math.max(Et,0),It=Math.min(It,De.count));let Dt=It-Et;if(Dt<0||Dt===1/0)return;Pt.setup(N,W,Ie,V,xe);let vn,vt=Pe;if(xe!==null&&(vn=K.get(xe),vt=ht,vt.setIndex(vn)),N.isMesh)W.wireframe===!0?(Ge.setLineWidth(W.wireframeLinewidth*Vt()),vt.setMode(O.LINES)):vt.setMode(O.TRIANGLES);else if(N.isLine){let Be=W.linewidth;Be===void 0&&(Be=1),Ge.setLineWidth(Be*Vt()),N.isLineSegments?vt.setMode(O.LINES):N.isLineLoop?vt.setMode(O.LINE_LOOP):vt.setMode(O.LINE_STRIP)}else N.isPoints?vt.setMode(O.POINTS):N.isSprite&&vt.setMode(O.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)vt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))vt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Be=N._multiDrawStarts,di=N._multiDrawCounts,Tt=N._multiDrawCount,Gn=xe?K.get(xe).bytesPerElement:1,Ls=ke.get(W).currentProgram.getUniforms();for(let Pn=0;Pn<Tt;Pn++)Ls.setValue(O,"_gl_DrawID",Pn),vt.render(Be[Pn]/Gn,di[Pn])}else if(N.isInstancedMesh)vt.renderInstances(Et,Dt,N.count);else if(V.isInstancedBufferGeometry){let Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,di=Math.min(V.instanceCount,Be);vt.renderInstances(Et,Dt,di)}else vt.render(Et,Dt)};function Mt(w,U,V){w.transparent===!0&&w.side===St&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,gr(w,U,V),w.side=Vi,w.needsUpdate=!0,gr(w,U,V),w.side=St):gr(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),f=pt.get(V),f.init(U),v.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),w!==V&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let W=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ae=N.material;if(ae)if(Array.isArray(ae))for(let _e=0;_e<ae.length;_e++){let Ie=ae[_e];Mt(Ie,V,N),W.add(Ie)}else Mt(ae,V,N),W.add(ae)}),v.pop(),f=null,W},this.compileAsync=function(w,U,V=null){let W=this.compile(w,U,V);return new Promise(N=>{function ae(){if(W.forEach(function(_e){ke.get(_e).currentProgram.isReady()&&W.delete(_e)}),W.size===0){N(w);return}setTimeout(ae,10)}lt.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let kn=null;function hi(w){kn&&kn(w)}function nh(){is.stop()}function ih(){is.start()}let is=new Od;is.setAnimationLoop(hi),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(w){kn=w,q.setAnimationLoop(w),w===null?is.stop():is.start()},q.addEventListener("sessionstart",nh),q.addEventListener("sessionend",ih),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,P),f=pt.get(w,v.length),f.init(U),v.push(f),We.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(We),Le=this.localClippingEnabled,de=re.init(this.clippingPlanes,Le),m=Ce.get(w,A.length),m.init(),A.push(m),q.enabled===!0&&q.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&ol(ae,U,-1/0,y.sortObjects)}ol(w,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ve,Re),ft=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ft&&Ve.addToRenderList(m,w),this.info.render.frame++,de===!0&&re.beginShadows();let V=f.state.shadowsArray;Fe.render(V,w,U),de===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){let ae=U.cameras;if(N.length>0)for(let _e=0,Ie=ae.length;_e<Ie;_e++){let xe=ae[_e];oh(W,N,w,xe)}ft&&Ve.render(w);for(let _e=0,Ie=ae.length;_e<Ie;_e++){let xe=ae[_e];sh(m,w,xe,xe.viewport)}}else N.length>0&&oh(W,N,w,U),ft&&Ve.render(w),sh(m,w,U);P!==null&&(F.updateMultisampleRenderTarget(P),F.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,U),Pt.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],de===!0&&re.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function ol(w,U,V,W){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){W&&it.setFromMatrixPosition(w.matrixWorld).applyMatrix4(We);let _e=$.update(w),Ie=w.material;Ie.visible&&m.push(w,_e,Ie,V,it.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let _e=$.update(w),Ie=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),it.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),it.copy(_e.boundingSphere.center)),it.applyMatrix4(w.matrixWorld).applyMatrix4(We)),Array.isArray(Ie)){let xe=_e.groups;for(let Ze=0,Qe=xe.length;Ze<Qe;Ze++){let De=xe[Ze],Et=Ie[De.materialIndex];Et&&Et.visible&&m.push(w,_e,Et,V,it.z,De)}}else Ie.visible&&m.push(w,_e,Ie,V,it.z,null)}}let ae=w.children;for(let _e=0,Ie=ae.length;_e<Ie;_e++)ol(ae[_e],U,V,W)}function sh(w,U,V,W){let N=w.opaque,ae=w.transmissive,_e=w.transparent;f.setupLightsView(V),de===!0&&re.setGlobalState(y.clippingPlanes,V),W&&Ge.viewport(x.copy(W)),N.length>0&&mr(N,U,V),ae.length>0&&mr(ae,U,V),_e.length>0&&mr(_e,U,V),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function oh(w,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new nn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Sn:Mi,minFilter:ps,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let ae=f.state.transmissionRenderTarget[W.id],_e=W.viewport||x;ae.setSize(_e.z,_e.w);let Ie=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor(X),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),ft&&Ve.render(V);let xe=y.toneMapping;y.toneMapping=oi;let Ze=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),de===!0&&re.setGlobalState(y.clippingPlanes,W),mr(w,V,W),F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let De=0,Et=U.length;De<Et;De++){let It=U[De],Dt=It.object,vn=It.geometry,vt=It.material,Be=It.group;if(vt.side===St&&Dt.layers.test(W.layers)){let di=vt.side;vt.side=tn,vt.needsUpdate=!0,rh(Dt,V,W,vn,vt,Be),vt.side=di,vt.needsUpdate=!0,Qe=!0}}Qe===!0&&(F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae))}y.setRenderTarget(Ie),y.setClearColor(X,j),Ze!==void 0&&(W.viewport=Ze),y.toneMapping=xe}function mr(w,U,V){let W=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ae=w.length;N<ae;N++){let _e=w[N],Ie=_e.object,xe=_e.geometry,Ze=W===null?_e.material:W,Qe=_e.group;Ie.layers.test(V.layers)&&rh(Ie,U,V,xe,Ze,Qe)}}function rh(w,U,V,W,N,ae){w.onBeforeRender(y,U,V,W,N,ae),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(y,U,V,W,w,ae),N.transparent===!0&&N.side===St&&N.forceSinglePass===!1?(N.side=tn,N.needsUpdate=!0,y.renderBufferDirect(V,U,W,N,w,ae),N.side=Vi,N.needsUpdate=!0,y.renderBufferDirect(V,U,W,N,w,ae),N.side=St):y.renderBufferDirect(V,U,W,N,w,ae),w.onAfterRender(y,U,V,W,N,ae)}function gr(w,U,V){U.isScene!==!0&&(U=Ut);let W=ke.get(w),N=f.state.lights,ae=f.state.shadowsArray,_e=N.state.version,Ie=He.getParameters(w,N.state,ae,U,V),xe=He.getProgramCacheKey(Ie),Ze=W.programs;W.environment=w.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(w.isMeshStandardMaterial?G:_).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ze===void 0&&(w.addEventListener("dispose",Ke),Ze=new Map,W.programs=Ze);let Qe=Ze.get(xe);if(Qe!==void 0){if(W.currentProgram===Qe&&W.lightsStateVersion===_e)return lh(w,Ie),Qe}else Ie.uniforms=He.getUniforms(w),w.onBeforeCompile(Ie,y),Qe=He.acquireProgram(Ie,xe),Ze.set(xe,Qe),W.uniforms=Ie.uniforms;let De=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=re.uniform),lh(w,Ie),W.needsLights=df(w),W.lightsStateVersion=_e,W.needsLights&&(De.ambientLightColor.value=N.state.ambient,De.lightProbe.value=N.state.probe,De.directionalLights.value=N.state.directional,De.directionalLightShadows.value=N.state.directionalShadow,De.spotLights.value=N.state.spot,De.spotLightShadows.value=N.state.spotShadow,De.rectAreaLights.value=N.state.rectArea,De.ltc_1.value=N.state.rectAreaLTC1,De.ltc_2.value=N.state.rectAreaLTC2,De.pointLights.value=N.state.point,De.pointLightShadows.value=N.state.pointShadow,De.hemisphereLights.value=N.state.hemi,De.directionalShadowMap.value=N.state.directionalShadowMap,De.directionalShadowMatrix.value=N.state.directionalShadowMatrix,De.spotShadowMap.value=N.state.spotShadowMap,De.spotLightMatrix.value=N.state.spotLightMatrix,De.spotLightMap.value=N.state.spotLightMap,De.pointShadowMap.value=N.state.pointShadowMap,De.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Qe,W.uniformsList=null,Qe}function ah(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=so.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function lh(w,U){let V=ke.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function cf(w,U,V,W,N){U.isScene!==!0&&(U=Ut),F.resetTextureUnits();let ae=U.fog,_e=W.isMeshStandardMaterial?U.environment:null,Ie=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ji,xe=(W.isMeshStandardMaterial?G:_).get(W.envMap||_e),Ze=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Qe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!V.morphAttributes.position,Et=!!V.morphAttributes.normal,It=!!V.morphAttributes.color,Dt=oi;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Dt=y.toneMapping);let vn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,vt=vn!==void 0?vn.length:0,Be=ke.get(W),di=f.state.lights;if(de===!0&&(Le===!0||w!==S)){let Bn=w===S&&W.id===b;re.setState(W,w,Bn)}let Tt=!1;W.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==di.state.version||Be.outputColorSpace!==Ie||N.isBatchedMesh&&Be.batching===!1||!N.isBatchedMesh&&Be.batching===!0||N.isBatchedMesh&&Be.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Be.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Be.instancing===!1||!N.isInstancedMesh&&Be.instancing===!0||N.isSkinnedMesh&&Be.skinning===!1||!N.isSkinnedMesh&&Be.skinning===!0||N.isInstancedMesh&&Be.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Be.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Be.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Be.instancingMorph===!1&&N.morphTexture!==null||Be.envMap!==xe||W.fog===!0&&Be.fog!==ae||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==re.numPlanes||Be.numIntersection!==re.numIntersection)||Be.vertexAlphas!==Ze||Be.vertexTangents!==Qe||Be.morphTargets!==De||Be.morphNormals!==Et||Be.morphColors!==It||Be.toneMapping!==Dt||Be.morphTargetsCount!==vt)&&(Tt=!0):(Tt=!0,Be.__version=W.version);let Gn=Be.currentProgram;Tt===!0&&(Gn=gr(W,U,N));let Ls=!1,Pn=!1,Co=!1,Lt=Gn.getUniforms(),jn=Be.uniforms;if(Ge.useProgram(Gn.program)&&(Ls=!0,Pn=!0,Co=!0),W.id!==b&&(b=W.id,Pn=!0),Ls||S!==w){Ge.buffers.depth.getReversed()?(Te.copy(w.projectionMatrix),ep(Te),tp(Te),Lt.setValue(O,"projectionMatrix",Te)):Lt.setValue(O,"projectionMatrix",w.projectionMatrix),Lt.setValue(O,"viewMatrix",w.matrixWorldInverse);let xi=Lt.map.cameraPosition;xi!==void 0&&xi.setValue(O,$e.setFromMatrixPosition(w.matrixWorld)),ct.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Pn=!0,Co=!0)}if(N.isSkinnedMesh){Lt.setOptional(O,N,"bindMatrix"),Lt.setOptional(O,N,"bindMatrixInverse");let Bn=N.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Lt.setValue(O,"boneTexture",Bn.boneTexture,F))}N.isBatchedMesh&&(Lt.setOptional(O,N,"batchingTexture"),Lt.setValue(O,"batchingTexture",N._matricesTexture,F),Lt.setOptional(O,N,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",N._indirectTexture,F),Lt.setOptional(O,N,"batchingColorTexture"),N._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",N._colorsTexture,F));let Fo=V.morphAttributes;if((Fo.position!==void 0||Fo.normal!==void 0||Fo.color!==void 0)&&qe.update(N,V,Gn),(Pn||Be.receiveShadow!==N.receiveShadow)&&(Be.receiveShadow=N.receiveShadow,Lt.setValue(O,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(jn.envMap.value=xe,jn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(jn.envMapIntensity.value=U.environmentIntensity),Pn&&(Lt.setValue(O,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&hf(jn,Co),ae&&W.fog===!0&&Me.refreshFogUniforms(jn,ae),Me.refreshMaterialUniforms(jn,W,Y,he,f.state.transmissionRenderTarget[w.id]),so.upload(O,ah(Be),jn,F)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(so.upload(O,ah(Be),jn,F),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Lt.setValue(O,"center",N.center),Lt.setValue(O,"modelViewMatrix",N.modelViewMatrix),Lt.setValue(O,"normalMatrix",N.normalMatrix),Lt.setValue(O,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Bn=W.uniformsGroups;for(let xi=0,Di=Bn.length;xi<Di;xi++){let ch=Bn[xi];B.update(ch,Gn),B.bind(ch,Gn)}}return Gn}function hf(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function df(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,U,V){ke.get(w.texture).__webglTexture=U,ke.get(w.depthTexture).__webglTexture=V;let W=ke.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let V=ke.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,V=0){P=w,C=U,R=V;let W=!0,N=null,ae=!1,_e=!1;if(w){let xe=ke.get(w);if(xe.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(xe.__webglFramebuffer===void 0)F.setupRenderTarget(w);else if(xe.__hasExternalTextures)F.rebindTextures(w,ke.get(w.texture).__webglTexture,ke.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(xe.__boundDepthTexture!==De){if(De!==null&&ke.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(w)}}let Ze=w.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(_e=!0);let Qe=ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qe[U])?N=Qe[U][V]:N=Qe[U],ae=!0):w.samples>0&&F.useMultisampledRTT(w)===!1?N=ke.get(w).__webglMultisampledFramebuffer:Array.isArray(Qe)?N=Qe[V]:N=Qe,x.copy(w.viewport),z.copy(w.scissor),k=w.scissorTest}else x.copy(Ne).multiplyScalar(Y).floor(),z.copy(nt).multiplyScalar(Y).floor(),k=Ft;if(Ge.bindFramebuffer(O.FRAMEBUFFER,N)&&W&&Ge.drawBuffers(w,N),Ge.viewport(x),Ge.scissor(z),Ge.setScissorTest(k),ae){let xe=ke.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,V)}else if(_e){let xe=ke.get(w.texture),Ze=U||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,V||0,Ze)}b=-1},this.readRenderTargetPixels=function(w,U,V,W,N,ae,_e){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Ie=Ie[_e]),Ie){Ge.bindFramebuffer(O.FRAMEBUFFER,Ie);try{let xe=w.texture,Ze=xe.format,Qe=xe.type;if(!ct.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-W&&V>=0&&V<=w.height-N&&O.readPixels(U,V,W,N,et.convert(Ze),et.convert(Qe),ae)}finally{let xe=P!==null?ke.get(P).__webglFramebuffer:null;Ge.bindFramebuffer(O.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,W,N,ae,_e){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Ie=Ie[_e]),Ie){let xe=w.texture,Ze=xe.format,Qe=xe.type;if(!ct.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-W&&V>=0&&V<=w.height-N){Ge.bindFramebuffer(O.FRAMEBUFFER,Ie);let De=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,De),O.bufferData(O.PIXEL_PACK_BUFFER,ae.byteLength,O.STREAM_READ),O.readPixels(U,V,W,N,et.convert(Ze),et.convert(Qe),0);let Et=P!==null?ke.get(P).__webglFramebuffer:null;Ge.bindFramebuffer(O.FRAMEBUFFER,Et);let It=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await jf(O,It,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,De),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ae),O.deleteBuffer(De),O.deleteSync(It),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,V=0){w.isTexture!==!0&&(zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let W=Math.pow(2,-V),N=Math.floor(w.image.width*W),ae=Math.floor(w.image.height*W),_e=U!==null?U.x:0,Ie=U!==null?U.y:0;F.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,_e,Ie,N,ae),Ge.unbindTexture()},this.copyTextureToTexture=function(w,U,V=null,W=null,N=0){w.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let ae,_e,Ie,xe,Ze,Qe,De,Et,It,Dt=w.isCompressedTexture?w.mipmaps[N]:w.image;V!==null?(ae=V.max.x-V.min.x,_e=V.max.y-V.min.y,Ie=V.isBox3?V.max.z-V.min.z:1,xe=V.min.x,Ze=V.min.y,Qe=V.isBox3?V.min.z:0):(ae=Dt.width,_e=Dt.height,Ie=Dt.depth||1,xe=0,Ze=0,Qe=0),W!==null?(De=W.x,Et=W.y,It=W.z):(De=0,Et=0,It=0);let vn=et.convert(U.format),vt=et.convert(U.type),Be;U.isData3DTexture?(F.setTexture3D(U,0),Be=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(F.setTexture2DArray(U,0),Be=O.TEXTURE_2D_ARRAY):(F.setTexture2D(U,0),Be=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let di=O.getParameter(O.UNPACK_ROW_LENGTH),Tt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Gn=O.getParameter(O.UNPACK_SKIP_PIXELS),Ls=O.getParameter(O.UNPACK_SKIP_ROWS),Pn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,xe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe);let Co=w.isDataArrayTexture||w.isData3DTexture,Lt=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let jn=ke.get(w),Fo=ke.get(U),Bn=ke.get(jn.__renderTarget),xi=ke.get(Fo.__renderTarget);Ge.bindFramebuffer(O.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let Di=0;Di<Ie;Di++)Co&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(w).__webglTexture,N,Qe+Di),w.isDepthTexture?(Lt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(U).__webglTexture,N,It+Di),O.blitFramebuffer(xe,Ze,ae,_e,De,Et,ae,_e,O.DEPTH_BUFFER_BIT,O.NEAREST)):Lt?O.copyTexSubImage3D(Be,N,De,Et,It+Di,xe,Ze,ae,_e):O.copyTexSubImage2D(Be,N,De,Et,It+Di,xe,Ze,ae,_e);Ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Lt?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Be,N,De,Et,It,ae,_e,Ie,vn,vt,Dt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Be,N,De,Et,It,ae,_e,Ie,vn,Dt.data):O.texSubImage3D(Be,N,De,Et,It,ae,_e,Ie,vn,vt,Dt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,N,De,Et,ae,_e,vn,vt,Dt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,N,De,Et,Dt.width,Dt.height,vn,Dt.data):O.texSubImage2D(O.TEXTURE_2D,N,De,Et,ae,_e,vn,vt,Dt);O.pixelStorei(O.UNPACK_ROW_LENGTH,di),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Gn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ls),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Pn),N===0&&U.generateMipmaps&&O.generateMipmap(Be),Ge.unbindTexture()},this.copyTextureToTexture3D=function(w,U,V=null,W=null,N=0){return w.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,V,W,N)},this.initRenderTarget=function(w){ke.get(w).__webglFramebuffer===void 0&&F.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?F.setTextureCube(w,0):w.isData3DTexture?F.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?F.setTexture2DArray(w,0):F.setTexture2D(w,0),Ge.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,Ge.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}},Ee=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fa=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new D,pa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ti(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),o=bt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zi=class extends bi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$s,Lo=new D,Js=new D,Ks=new D,Qs=new oe,Ho=new oe,Wd=new Rt,Nr=new D,Bo=new D,Or=new D,ld=new oe,Bl=new oe,cd=new oe,ms=class extends Wt{constructor(e=new Zi){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vc(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new pa(i,3,0,!1)),$s.setAttribute("uv",new pa(i,2,3,!1))}this.geometry=$s,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;zr(Nr.set(-.5,-.5,0),Ks,r,Js,s,o),zr(Bo.set(.5,-.5,0),Ks,r,Js,s,o),zr(Or.set(.5,.5,0),Ks,r,Js,s,o),ld.set(0,0),Bl.set(1,0),cd.set(1,1);let a=e.ray.intersectTriangle(Nr,Bo,Or,!1,Lo);if(a===null&&(zr(Bo.set(-.5,.5,0),Ks,r,Js,s,o),Bl.set(0,1),a=e.ray.intersectTriangle(Nr,Or,Bo,!1,Lo),a===null))return;let l=e.ray.origin.distanceTo(Lo);l<e.near||l>e.far||t.push({distance:l,point:Lo.clone(),uv:ki.getInterpolation(Lo,Nr,Bo,Or,ld,Bl,cd,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function zr(n,e,t,i,s,o){Qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ho.x=o*Qs.x-s*Qs.y,Ho.y=s*Qs.x+o*Qs.y):Ho.copy(Qs),n.copy(e),n.x+=Ho.x,n.y+=Ho.y,n.applyMatrix4(Wd)}var Wc=class extends Tn{constructor(e=null,t=1,i=1,s,o,r,a,l,c=Dn,h=Dn,d,u){super(null,r,a,l,c,h,s,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ma=class extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new Rt,hd=new Rt,kr=[],dd=new _i,Zg=new Rt,Uo=new H,No=new qi,ga=class extends H{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),dd.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),No.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),e.ray.intersectsSphere(No)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,js),hd.multiplyMatrices(i,js),Uo.matrixWorld=hd,Uo.raycast(e,kr);for(let r=0,a=kr.length;r<a;r++){let l=kr[r];l.instanceId=o,l.object=this,t.push(l)}kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wc(new Float32Array(s*this.count),s,this.count,E0,ii));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var po=class extends bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ud=new Rt,Xc=new oa,Gr=new qi,Vr=new D,Zo=class extends Wt{constructor(e=new Ot,t=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=o,e.ray.intersectsSphere(Gr)===!1)return;ud.copy(s).invert(),Xc.copy(e.ray).applyMatrix4(ud);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,E=p;g<E;g++){let m=c.getX(g);Vr.fromBufferAttribute(d,m),fd(Vr,m,l,s,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,E=p;g<E;g++)Vr.fromBufferAttribute(d,g),fd(Vr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function fd(n,e,t,i,s,o,r){let a=Xc.distanceSqToPoint(n);if(a<t){let l=new D;Xc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Nn=class extends Tn{constructor(e,t,i,s,o,r,a,l,c){super(e,t,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);let h=i[s],u=i[s+1]-h,p=(r-h)/u;return(s+p)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new oe:new D);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,s=[],o=[],r=[],a=new D,l=new Rt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}o[0]=new D,r[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(hn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(t===!0){let p=Math.acos(hn(o[0].dot(o[e]),-1,1));p/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$o=class extends On{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qc=class extends $o{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function M0(){let n=0,e=0,t=0,i=0;function s(o,r,a,l){n=o,e=a,t=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,p*=h,s(r,a,u,p)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}var Wr=new D,Ul=new M0,Nl=new M0,Ol=new M0,wi=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Wr.subVectors(s[0],s[1]).add(s[0]),c=Wr);let d=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Wr.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),E=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);E<1e-4&&(E=1),g<1e-4&&(g=E),m<1e-4&&(m=E),Ul.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,E,m),Nl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,E,m),Ol.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,E,m)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Nl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ol.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Ul.calc(l),Nl.calc(l),Ol.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pd(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+r)*l+(-3*t+3*i-2*o-r)*a+o*n+t}function $g(n,e){let t=1-n;return t*t*e}function Jg(n,e){return 2*(1-n)*n*e}function Kg(n,e){return n*n*e}function Vo(n,e,t,i){return $g(n,e)+Jg(n,t)+Kg(n,i)}function Qg(n,e){let t=1-n;return t*t*t*e}function jg(n,e){let t=1-n;return 3*t*t*n*e}function eE(n,e){return 3*(1-n)*n*n*e}function tE(n,e){return n*n*n*e}function Wo(n,e,t,i,s){return Qg(n,e)+jg(n,t)+eE(n,i)+tE(n,s)}var Ea=class extends On{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Wo(e,s.x,o.x,r.x,a.x),Wo(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends On{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Wo(e,s.x,o.x,r.x,a.x),Wo(e,s.y,o.y,r.y,a.y),Wo(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends On{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends On{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends On{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Vo(e,s.x,o.x,r.x),Vo(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends On{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Vo(e,s.x,o.x,r.x),Vo(e,s.y,o.y,r.y),Vo(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(pd(a,l.x,c.x,h.x,d.x),pd(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:wi,CubicBezierCurve:Ea,CubicBezierCurve3:Yc,EllipseCurve:$o,LineCurve:ya,LineCurve3:Zc,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:va,SplineCurve:Ta}),Jc=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new $c[s.type]().fromJSON(s))}return this}},Ma=class extends Jc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ya(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new Aa(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new Ea(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ta(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,o,r,a,l),this}absellipse(e,t,i,s,o,r,a,l){let c=new $o(e,t,i,s,o,r,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Qt=class n extends Ot{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],l=[],c=new D,h=new oe;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ye=class n extends Ot{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],d=[],u=[],p=[],g=0,E=[],m=i/2,f=0;A(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(p,2));function A(){let y=new D,I=new D,C=0,R=(t-e)/i;for(let P=0;P<=o;P++){let b=[],S=P/o,x=S*(t-e)+e;for(let z=0;z<=s;z++){let k=z/s,X=k*l+a,j=Math.sin(X),Z=Math.cos(X);I.x=x*j,I.y=-S*i+m,I.z=x*Z,d.push(I.x,I.y,I.z),y.set(j,R,Z).normalize(),u.push(y.x,y.y,y.z),p.push(k,1-S),b.push(g++)}E.push(b)}for(let P=0;P<s;P++)for(let b=0;b<o;b++){let S=E[b][P],x=E[b+1][P],z=E[b+1][P+1],k=E[b][P+1];(e>0||b!==0)&&(h.push(S,x,k),C+=3),(t>0||b!==o-1)&&(h.push(x,z,k),C+=3)}c.addGroup(f,C,0),f+=C}function v(y){let I=g,C=new oe,R=new D,P=0,b=y===!0?e:t,S=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),g++;let x=g;for(let z=0;z<=s;z++){let X=z/s*l+a,j=Math.cos(X),Z=Math.sin(X);R.x=b*Z,R.y=m*S,R.z=b*j,d.push(R.x,R.y,R.z),u.push(0,S,0),C.x=j*.5+.5,C.y=Z*.5*S+.5,p.push(C.x,C.y),g++}for(let z=0;z<s;z++){let k=I+z,X=x+z;y===!0?h.push(X,X+1,k):h.push(X+1,X,k),P+=3}c.addGroup(f,P,y===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qt=class n extends Ye{constructor(e=1,t=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class n extends Ot{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let o=[],r=[];a(s),c(i),h(),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(o.slice(),3)),this.setAttribute("uv",new st(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let v=new D,y=new D,I=new D;for(let C=0;C<t.length;C+=3)p(t[C+0],v),p(t[C+1],y),p(t[C+2],I),l(v,y,I,A)}function l(A,v,y,I){let C=I+1,R=[];for(let P=0;P<=C;P++){R[P]=[];let b=A.clone().lerp(y,P/C),S=v.clone().lerp(y,P/C),x=C-P;for(let z=0;z<=x;z++)z===0&&P===C?R[P][z]=b:R[P][z]=b.clone().lerp(S,z/x)}for(let P=0;P<C;P++)for(let b=0;b<2*(C-P)-1;b++){let S=Math.floor(b/2);b%2===0?(u(R[P][S+1]),u(R[P+1][S]),u(R[P][S])):(u(R[P][S+1]),u(R[P+1][S+1]),u(R[P+1][S]))}}function c(A){let v=new D;for(let y=0;y<o.length;y+=3)v.x=o[y+0],v.y=o[y+1],v.z=o[y+2],v.normalize().multiplyScalar(A),o[y+0]=v.x,o[y+1]=v.y,o[y+2]=v.z}function h(){let A=new D;for(let v=0;v<o.length;v+=3){A.x=o[v+0],A.y=o[v+1],A.z=o[v+2];let y=m(A)/2/Math.PI+.5,I=f(A)/Math.PI+.5;r.push(y,1-I)}g(),d()}function d(){for(let A=0;A<r.length;A+=6){let v=r[A+0],y=r[A+2],I=r[A+4],C=Math.max(v,y,I),R=Math.min(v,y,I);C>.9&&R<.1&&(v<.2&&(r[A+0]+=1),y<.2&&(r[A+2]+=1),I<.2&&(r[A+4]+=1))}}function u(A){o.push(A.x,A.y,A.z)}function p(A,v){let y=A*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let A=new D,v=new D,y=new D,I=new D,C=new oe,R=new oe,P=new oe;for(let b=0,S=0;b<o.length;b+=9,S+=6){A.set(o[b+0],o[b+1],o[b+2]),v.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),C.set(r[S+0],r[S+1]),R.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),I.copy(A).add(v).add(y).divideScalar(3);let x=m(I);E(C,S+0,A,x),E(R,S+2,v,x),E(P,S+4,y,x)}}function E(A,v,y,I){I<0&&A.x===1&&(r[v]=A.x-1),y.x===0&&y.z===0&&(r[v]=I/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function f(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Mn=class n extends Sa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Jo=class extends Ma{constructor(e){super(e),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ma().fromJSON(s))}return this}},nE={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,o=Xd(n,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,u,p;if(i&&(o=aE(n,e,o,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ko(o,r,t,a,l,p,0),r}};function Xd(n,e,t,i,s){let o,r;if(s===yE(n,e,t,i)>0)for(o=e;o<t;o+=i)r=md(o,n[o],n[o+1],r);else for(o=t-i;o>=e;o-=i)r=md(o,n[o],n[o+1],r);return r&&xa(r,r.next)&&(jo(r),r=r.next),r}function gs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(xa(t,t.next)||Nt(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ko(n,e,t,i,s,o,r){if(!n)return;!r&&o&&uE(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?sE(n,i,s,o):iE(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),jo(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=oE(gs(n),e,t),Ko(n,e,t,i,s,o,2)):r===2&&rE(n,e,t,i,s,o):Ko(gs(n),e,t,i,s,o,1);break}}}function iE(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,l=t.y,c=i.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&to(s,a,o,l,r,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sE(n,e,t,i){let s=n.prev,o=n,r=n.next;if(Nt(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,d=o.y,u=r.y,p=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,E=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,f=Kc(p,g,e,t,i),A=Kc(E,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=f&&y&&y.z<=A;){if(v.x>=p&&v.x<=E&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&to(a,h,l,d,c,u,v.x,v.y)&&Nt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&to(a,h,l,d,c,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=E&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&to(a,h,l,d,c,u,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=A;){if(y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&to(a,h,l,d,c,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function oE(n,e,t){let i=n;do{let s=i.prev,o=i.next.next;!xa(s,o)&&qd(s,i,i.next,o)&&Qo(s,o)&&Qo(o,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),jo(i),jo(i.next),i=n=o),i=i.next}while(i!==n);return gs(i)}function rE(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&mE(r,a)){let l=Yd(r,a);r=gs(r,r.next),l=gs(l,l.next),Ko(r,e,t,i,s,o,0),Ko(l,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function aE(n,e,t,i){let s=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*i,l=o<r-1?e[o+1]*i:n.length,c=Xd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(pE(c));for(s.sort(lE),o=0;o<s.length;o++)t=cE(s[o],t);return t}function lE(n,e){return n.x-e.x}function cE(n,e){let t=hE(n,e);if(!t)return e;let i=Yd(t,n);return gs(i,i.next),gs(t,t.next)}function hE(n,e){let t=e,i=-1/0,s,o=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&to(r<c?o:i,r,l,c,r<c?i:o,r,t.x,t.y)&&(d=Math.abs(r-t.y)/(o-t.x),Qo(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&dE(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function dE(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function uE(n,e,t,i){let s=n;do s.z===0&&(s.z=Kc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fE(s)}function fE(n){let e,t,i,s,o,r,a,l,c=1;do{for(t=n,n=null,o=null,r=0;t;){for(r++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;t=i}o.nextZ=null,c*=2}while(r>1);return n}function Kc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function pE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function to(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function mE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!gE(n,e)&&(Qo(n,e)&&Qo(e,n)&&EE(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||xa(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function xa(n,e){return n.x===e.x&&n.y===e.y}function qd(n,e,t,i){let s=qr(Nt(n,e,t)),o=qr(Nt(n,e,i)),r=qr(Nt(t,i,n)),a=qr(Nt(t,i,e));return!!(s!==o&&r!==a||s===0&&Xr(n,t,e)||o===0&&Xr(n,i,e)||r===0&&Xr(t,n,i)||a===0&&Xr(t,e,i))}function Xr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qr(n){return n>0?1:n<0?-1:0}function gE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&qd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Qo(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function EE(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Yd(n,e){let t=new Qc(n.i,n.x,n.y),i=new Qc(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function md(n,e,t,i){let s=new Qc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yE(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var Xo=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];gd(e),Ed(i,e);let r=e.length;t.forEach(gd);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Ed(i,t[l]);let a=nE.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function gd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ed(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _a=class n extends Sa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ba=class n extends Ot{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new D,g=new oe;for(let E=0;E<=s;E++){for(let m=0;m<=i;m++){let f=o+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let E=0;E<s;E++){let m=E*(i+1);for(let f=0;f<i;f++){let A=f+m,v=A,y=A+i+1,I=A+i+2,C=A+1;a.push(v,y,C),a.push(y,I,C)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wa=class n extends Ot{constructor(e=new Jo([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],o=[],r=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(r,2));function c(h){let d=s.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;Xo.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let A=g[m];Xo.isClockWise(A)===!0&&(g[m]=A.reverse())}let E=Xo.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let A=g[m];p=p.concat(A)}for(let m=0,f=p.length;m<f;m++){let A=p[m];s.push(A.x,A.y,0),o.push(0,0,1),r.push(A.x,A.y)}for(let m=0,f=E.length;m<f;m++){let A=E[m],v=A[0]+d,y=A[1]+d,I=A[2]+d;i.push(v,y,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return AE(t,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};function AE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ot=class n extends Ot{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,h=[],d=new D,u=new D,p=[],g=[],E=[],m=[];for(let f=0;f<=i;f++){let A=[],v=f/i,y=0;f===0&&r===0?y=.5/t:f===i&&l===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){let C=I/t;d.x=-e*Math.cos(s+C*o)*Math.sin(r+v*a),d.y=e*Math.cos(r+v*a),d.z=e*Math.sin(s+C*o)*Math.sin(r+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),E.push(u.x,u.y,u.z),m.push(C+y,1-v),A.push(c++)}h.push(A)}for(let f=0;f<i;f++)for(let A=0;A<t;A++){let v=h[f][A+1],y=h[f][A],I=h[f+1][A],C=h[f+1][A+1];(f!==0||r>0)&&p.push(v,y,C),(f!==i-1||l<Math.PI)&&p.push(y,I,C)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(E,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class n extends Ot{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],l=[],c=[],h=new D,d=new D,u=new D;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let E=g/s*o,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(E),d.y=(e+t*Math.cos(m))*Math.sin(E),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let E=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,A=(s+1)*p+g;r.push(E,m,A),r.push(m,f,A)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $i=class n extends Ot{constructor(e=new va(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new D,l=new D,c=new oe,h=new D,d=[],u=[],p=[],g=[];E(),this.setIndex(g),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(p,2));function E(){for(let v=0;v<t;v++)m(v);m(o===!1?t:0),A(),f()}function m(v){h=e.getPointAt(v/t,h);let y=r.normals[v],I=r.binormals[v];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,P=Math.sin(R),b=-Math.cos(R);l.x=b*y.x+P*I.x,l.y=b*y.y+P*I.y,l.z=b*y.z+P*I.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let I=(s+1)*(v-1)+(y-1),C=(s+1)*v+(y-1),R=(s+1)*v+y,P=(s+1)*(v-1)+y;g.push(I,C,P),g.push(C,R,P)}}function A(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new $c[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ye=class extends bi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ld,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Yr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function vE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var mo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends mo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case ph:o=e,a=2*t-i;break;case mh:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:r=e,l=2*i-t;break;case mh:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),E=g*g,m=E*g,f=-u*m+2*u*E-u*g,A=(1+u)*m+(-1.5-2*u)*E+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*E+.5*g,y=p*m-p*E;for(let I=0;I!==a;++I)o[I]=f*r[h+I]+A*r[c+I]+v*r[l+I]+y*r[d+I];return o}},e0=class extends mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*d+r[l+u]*h;return o}},t0=class extends mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new t0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new e0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case wc:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return wc;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&vE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===al,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let E=t[d+g];if(E!==t[u+g]||E!==t[p+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let d=a*i,u=r*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=wc;var Es=class extends Yn{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=jr;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var n0=class extends Yn{};n0.prototype.ValueTypeName="color";var i0=class extends Yn{};i0.prototype.ValueTypeName="number";var s0=class extends mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xi.slerpFlat(o,0,r,c-a,r,c,l);return o}},Ra=class extends Yn{InterpolantFactoryMethodLinear(e){return new s0(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Yn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=jr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var o0=class extends Yn{};o0.prototype.ValueTypeName="vector";var r0=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},TE=new r0,a0=class{constructor(e){this.manager=e!==void 0?e:TE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};a0.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pe=class extends go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zl=new Rt,yd=new D,Ad=new D,er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},l0=class extends er{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=ta*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},un=class extends go{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new l0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vd=new Rt,Oo=new D,kl=new D,c0=class extends er{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Oo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Oo),kl.copy(i.position),kl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kl),i.updateMatrixWorld(),s.makeTranslation(-Oo.x,-Oo.y,-Oo.z),vd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd)}},Oe=class extends go{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new c0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},h0=class extends er{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ai=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new h0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ca=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Td(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Td();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Td(){return 0}var S0="\\[\\]\\.:\\/",ME=new RegExp("["+S0+"]","g"),_0="[^"+S0+"]",SE="[^"+S0.replace("\\.","")+"]",_E=/((?:WC+[\/:])*)/.source.replace("WC",_0),bE=/(WCOD+)?/.source.replace("WCOD",SE),wE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_0),RE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_0),CE=new RegExp("^"+_E+bE+wE+RE+"$"),FE=["material","materials","bones","map"],d0=class{constructor(e,t,i){let s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ME,"")}static parseTrackName(e){let t=CE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);FE.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=d0;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:u0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=u0);var Da={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},PE=new uo(-1,1,1,-1,0,1),b0=class extends Ot{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},IE=new b0,vo=class{constructor(e){this._mesh=new H(IE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var As=class extends Ri{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yo.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var tr=class extends Ri{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},La=class extends Ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ha=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new As(Da),this.copyPass.material.blending=si,this.clock=new Ca}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}tr!==void 0&&(r instanceof tr?i=!0:r instanceof La&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var To=class n extends Ri{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(o,r,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new nn(o,r,{type:Sn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new nn(o,r,{type:Sn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}let a=Zd;this.highPassUniforms=yo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new oe(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Da;this.copyUniforms=yo.clone(h.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new te,this.oldClearAlpha=1,this.basic=new Xe,this.fsQuad=new vo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new sn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};To.BlurDirectionX=new oe(1,0);To.BlurDirectionY=new oe(0,1);var vs=1280,Ts=720;function ue(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var w0=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),pn=(n,e,t)=>n+(e-n)*t,zt=(n,e,t)=>{let i=w0((t-n)/(e-n));return i*i*(3-2*i)};var xE=n=>(n=w0(n),n*n*(3-2*n));function Ua(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=xE((e-n[t-1][0])/(n[t][0]-n[t-1][0])),s=n[t-1][1],o=n[t][1];return Array.isArray(s)?s.map((r,a)=>pn(r,o[a],i)):pn(s,o,i)}return n[n.length-1][1]}var DE={uniforms:{tColor:{value:null},tDepth:{value:null},near:{value:.1},far:{value:400},focus:{value:6},range:{value:3},maxBlur:{value:22},res:{value:new oe(vs,Ts)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tColor,tDepth;uniform float near,far,focus,range,maxBlur;uniform vec2 res;
  float lin(float z){float n=z*2.-1.;return 2.*near*far/(far+near-n*(far-near));}
  float coc(vec2 uv){float d=lin(texture2D(tDepth,uv).r);return clamp((d-focus)/(d<focus?range*.6:range),-1.,1.);}
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
  void main(){float c0=coc(vUv);float r0=abs(c0)*maxBlur;vec3 sum=texture2D(tColor,vUv).rgb;float w=1.;float rot=hash(vUv*res)*6.283;
    const float G=2.39996;for(int i=1;i<72;i++){float fi=float(i);float r=sqrt(fi/72.)*maxBlur;float an=fi*G+rot;vec2 uv=vUv+vec2(cos(an),sin(an))*r/res;float c=coc(uv);float rs=abs(c)*maxBlur;
      float k=c<c0?smoothstep(r-1.5,r+1.5,rs):smoothstep(r-1.5,r+1.5,r0);sum+=texture2D(tColor,uv).rgb*k;w+=k;}
    gl_FragColor=vec4(sum/w,1.);}`},LE={uniforms:{tDiffuse:{value:null},vig:{value:.42},exposure:{value:1},grain:{value:.016},frame:{value:0},tint:{value:new te(1,1,1)},sat:{value:1},flash:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float vig,exposure,grain,frame,sat,flash;uniform vec3 tint;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+frame)*43758.5453);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb*exposure*tint;c=aces(c*.88);
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
    vec2 q=(vUv-.5)*vec2(.86,1.);float v=smoothstep(.32,.86,length(q));c*=1.-vig*v;
    c=pow(c,vec3(1./2.2));c+=(rnd(vUv*vec2(1280.,720.))-.5)*grain;c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`},Ba=class{constructor(e){let t=this.r=new ua({canvas:e,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.setPixelRatio(1),t.setSize(vs,Ts,!1),t.shadowMap.enabled=!0,t.shadowMap.type=f0,t.toneMapping=oi,t.outputColorSpace=Ji;let i=new fo(vs,Ts);i.type=Si,this.rt=new nn(vs,Ts,{type:Sn,samples:2,depthTexture:i}),this.composer=new Ha(t,new nn(vs,Ts,{type:Sn})),this.dof=new As(DE,"tDummy"),this.dof.uniforms.tColor.value=this.rt.texture,this.dof.uniforms.tDepth.value=i,this.bloom=new To(new oe(vs/2,Ts/2),.45,.75,.82),this.grade=new As(LE),this.composer.addPass(this.dof),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.shots=[]}add(e){this.shots.push(e)}render(e){let t=this.shots.find(r=>e>=r.t0&&e<r.t1)||this.shots[this.shots.length-1];t.update(e,e-t.t0,this);let i=t.update(e,e-t.t0,this)||{},s=this.dof.uniforms,o=this.grade.uniforms;s.near.value=t.camera.near,s.far.value=t.camera.far,s.focus.value=i.focus??6,s.range.value=i.range??3,s.maxBlur.value=i.blur??20,this.bloom.strength=i.bloom??.45,this.bloom.threshold=i.bloomT??.82,this.bloom.radius=i.bloomR??.75,o.vig.value=i.vig??.42,o.exposure.value=i.exposure??1,o.sat.value=i.sat??1,o.flash.value=i.flash??0,o.frame.value=Math.floor(e*30)%97,o.tint.value.set(i.tint??"#ffffff"),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(t.scene,t.camera),this.r.setRenderTarget(null),this.composer.render()}};function $d(n,e,t,i=40){let s=new fa;s.background=new te(t);let o=new rn(i,vs/Ts,.08,400);return{t0:n,t1:e,scene:s,camera:o,update(){return{}}}}function Jd(n,e,t,i=0){n.position.set(e[0],e[1],e[2]),n.up.set(Math.sin(i),Math.cos(i),0),n.lookAt(t[0],t[1],t[2])}var bn=1/420,R0=new Map;function wn(n,e,t,i){if(R0.has(n))return R0.get(n);let s=document.createElement("canvas");s.width=e*2,s.height=t*2;let o=s.getContext("2d");o.scale(2,2),o.lineJoin="round",o.lineCap="round",i(o,e,t);let r=new Nn(s);return r.colorSpace=Bt,r.anisotropy=8,r.generateMipmaps=!0,r.premultiplyAlpha=!1,R0.set(n,r),r}var yt=n=>new Path2D(n);function on(n,e,t){n.save(),n.fillStyle=t,n.fill(e),n.restore()}function Zn(n,e,t,i,s,...o){let r=n.createLinearGradient(e,t,i,s);return o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),r}var HE={hero:{a:"#43C4B4",b:"#27998C",c:"#1F7C72",s:"#6FDCCB",kind:"hoodie",cuff:"#2A9F93"},jaleco:{a:"#F6F4EE",b:"#D9D6CE",c:"#B9B6AE",s:"#FFFFFF",kind:"coat",cuff:"#E9E6DE",pants:"#2E3648"},terno2:{a:"#3C4C72",b:"#2A3756",c:"#1E2842",s:"#6D80A8",kind:"suit",cuff:"#F2EFE8"},terno3:{a:"#6A3A44",b:"#4C2830",c:"#381D23",s:"#8F5A66",kind:"suit",cuff:"#F2EFE8"},avental:{a:"#D2483A",b:"#AE3429",c:"#8A261D",s:"#EF7E70",kind:"hoodie",cuff:"#8A261D"},terno:{a:"#2E3442",b:"#1C2029",c:"#14171e",s:"#566072",kind:"suit",cuff:"#F2EFE8"},rosa:{a:"#F08AA0",b:"#D66A86",c:"#B44F6C",s:"#F9B6C4",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF3DA"},amarelo:{a:"#F7CC58",b:"#E3A92F",c:"#C78F22",s:"#FFE596",kind:"blouse",cuff:"#111",pants:"#59607a"},verde:{a:"#8EAE86",b:"#6F9068",c:"#58744f",s:"#B6CFAE",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF8E6"},azul:{a:"#6F97C4",b:"#4C729F",c:"#3A5A82",s:"#A3C2E0",kind:"blouse",cuff:"#111",pants:"#3a3f55"},laranja:{a:"#F2A766",b:"#DD8A45",c:"#BC6F2E",s:"#FBCB9B",kind:"hoodie",cuff:"#BC6F2E"},roxo:{a:"#A98AD0",b:"#8667B0",c:"#6D5093",s:"#CDB6E6",kind:"dress",cuff:"#111",belt:"#F2F0E6",flora:"#F6E4FF"}};function BE(n,e){return wn("torso_"+e,300,320,t=>{if(t.translate(150,20),n.kind==="hoodie"){let i=yt("M-92 34 Q-60 2 0 -2 Q60 2 92 34 Q106 130 104 262 L-104 262 Q-106 130 -92 34Z");on(t,i,Zn(t,-100,0,100,260,n.a,n.b)),t.fillStyle=n.c,t.globalAlpha=.3,t.fill(yt("M60 20 Q100 40 104 262 L52 262 Q70 150 60 20Z")),t.globalAlpha=1,t.fillStyle=n.b,t.fill(yt("M-70 26 Q0 92 70 26 Q84 44 72 70 Q0 118 -72 70 Q-84 44 -70 26Z")),t.fillStyle=n.c,t.fill(yt("M-44 22 Q0 -4 44 22 Q30 62 0 66 Q-30 62 -44 22Z")),t.strokeStyle="#F4F4EE",t.lineWidth=5,t.beginPath(),t.moveTo(-18,66),t.lineTo(-20,126),t.moveTo(18,66),t.lineTo(20,126),t.stroke(),t.fillStyle="#F4F4EE",t.beginPath(),t.arc(-20,130,4.5,0,7),t.arc(20,130,4.5,0,7),t.fill(),t.fillStyle=n.b,t.strokeStyle=n.c,t.lineWidth=3.5;let s=yt("M-62 164 L62 164 L78 240 L-78 240Z");t.fill(s),t.stroke(s),t.fillStyle=n.c,t.fillRect(-104,240,208,24),t.strokeStyle=n.b,t.lineWidth=2.5;for(let o=-100;o<104;o+=10)t.beginPath(),t.moveTo(o,242),t.lineTo(o,263),t.stroke()}else if(n.kind==="suit"){on(t,yt("M-92 26 Q-46 4 0 4 Q46 4 92 26 Q104 130 100 280 L-100 280 Q-104 130 -92 26Z"),Zn(t,-100,0,100,280,n.a,n.b)),t.strokeStyle="#ffffff10",t.lineWidth=2;for(let i=-92;i<96;i+=13)t.beginPath(),t.moveTo(i,30),t.lineTo(i,280),t.stroke();t.fillStyle="#F4F2EA",t.fill(yt("M-34 6 L34 6 L10 138 L-10 138Z")),t.fillStyle="#39AE9F",t.fill(yt("M-13 16 L13 16 L8 30 L18 116 L0 138 L-18 116 L-8 30Z")),t.strokeStyle="#8FDCCF",t.lineWidth=2;for(let i=0;i<4;i++)t.beginPath(),t.moveTo(-10,52+i*20),t.lineTo(10,44+i*20),t.stroke();t.fillStyle=n.c,t.fill(yt("M-34 6 L-58 22 L-46 66 L-8 146 L-12 150 L-34 6Z")),t.fill(yt("M34 6 L58 22 L46 66 L8 146 L12 150 L34 6Z")),t.fillStyle="#39AE9F",t.fill(yt("M-70 86 L-34 86 L-46 70 L-58 70Z")),t.fillStyle="#0d0f14",t.beginPath(),t.arc(0,176,7,0,7),t.arc(0,216,7,0,7),t.fill()}else if(n.kind==="coat")on(t,yt("M-88 26 Q-44 4 0 4 Q44 4 88 26 Q100 150 104 292 L-104 292 Q-100 150 -88 26Z"),Zn(t,-100,0,100,290,n.a,n.b)),t.fillStyle="#39AE9F",t.fill(yt("M-30 6 L30 6 L12 118 L-12 118Z")),t.fillStyle="#20273a",t.fillRect(-13,16,26,100),t.fillStyle=n.c,t.fill(yt("M-30 6 L-54 24 L-30 78 L-6 128 L-12 134Z")),t.fill(yt("M30 6 L54 24 L30 78 L6 128 L12 134Z")),t.strokeStyle=n.c,t.lineWidth=3,t.beginPath(),t.moveTo(0,130),t.lineTo(0,292),t.stroke(),t.strokeRect(-76,188,54,46),t.strokeRect(22,188,54,46),t.fillStyle="#3F6FB0",t.fillRect(44,182,5,26),t.fillStyle="#C9361F",t.fillRect(56,182,5,22);else if(n.kind==="dress"){on(t,yt("M-62 14 Q-30 26 0 26 Q30 26 62 14 Q78 40 58 96 L54 118 L-54 118 L-58 96 Q-78 40 -62 14Z"),Zn(t,-60,0,60,120,n.a,n.b)),on(t,yt("M-52 118 L52 118 Q90 190 116 292 Q0 312 -116 292 Q-90 190 -52 118Z"),Zn(t,-100,120,100,300,n.a,n.b)),t.fillStyle=n.belt,t.fillRect(-58,104,116,20);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;t.fillStyle=n.flora;for(let o=0;o<34;o++){let r=34+s()*250,a=r<118?52:52+(r-118)*.36,l=(s()*2-1)*a;if(!(r>100&&r<128))for(let c=0;c<5;c++)t.beginPath(),t.arc(l+Math.cos(c*1.256)*5,r+Math.sin(c*1.256)*5,3.2,0,7),t.fill()}}else on(t,yt("M-74 18 Q-30 30 0 30 Q30 30 74 18 Q88 110 74 196 L-74 196 Q-88 110 -74 18Z"),Zn(t,-70,0,70,200,n.a,n.b)),t.fillStyle="#0a0a12",t.fill(yt("M-22 26 L22 26 L0 64Z")),on(t,yt("M-68 196 L68 196 L74 276 L-74 276Z"),n.pants||"#555",null),t.fillStyle=n.belt||n.c,t.fillRect(-70,192,140,12)})}function Kd(n,e,t){return wn("sl_"+e+t,90,170,i=>{if(i.translate(45,10),n.kind==="dress"||n.kind==="blouse"){t==="u"?(on(i,yt("M-26 -2 Q0 -16 26 -2 Q32 34 22 54 Q0 62 -22 54 Q-32 34 -26 -2Z"),Zn(i,-26,0,26,50,n.a,n.b)),i.fillStyle="#17161e",i.fillRect(-7,48,14,100)):(on(i,yt("M-8 -4 L8 -4 L8 136 L-8 136Z"),"#17161e",n.kind?"#FFE9C8":null,3),i.fillStyle="#3a3a48",i.fillRect(-2,0,3,130));return}let s=134,o=t==="u"?27:23,r=t==="u"?23:18;on(i,yt(`M${-o} 4 Q0 -22 ${o} 4 L${r} ${s} Q0 ${s+16} ${-r} ${s}Z`),Zn(i,-o,0,o,0,n.a,n.b)),i.fillStyle=n.s,i.globalAlpha=.5,i.fill(yt(`M${-o+8} 10 L${-o+16} 6 L${-r+13} ${s-6} L${-r+6} ${s-4}Z`)),i.globalAlpha=1,t==="f"&&(i.fillStyle=n.cuff,i.fill(yt(`M-20 ${s-14} Q0 ${s-4} 20 ${s-14} L19 ${s+6} Q0 ${s+16} -19 ${s+6}Z`)))})}function UE(){return wn("hand",90,100,n=>{n.translate(45,14);let e=yt("M-20 0 Q-30 22 -26 44 L-22 72 Q-16 80 -11 70 L-10 50 L-6 78 Q0 86 5 76 L5 50 L12 72 Q18 78 22 68 L18 40 L32 44 Q40 38 32 28 L18 8 Q2 -6 -20 0Z");on(n,e,Zn(n,-20,0,20,70,"#34343F","#1C1C25"),"#FFE9C8",4),n.strokeStyle="#4a4a58",n.lineWidth=2,n.beginPath(),n.moveTo(-12,18),n.quadraticCurveTo(0,8,12,16),n.stroke()})}function Qd(n){return wn("leg"+n,50,160,e=>{e.translate(25,6),e.fillStyle="#191922",e.beginPath(),e.roundRect(-9,-6,18,158,9),e.fill(),e.fillStyle="#46465a",e.fillRect(-2.5,2,3,140)})}function NE(){return wn("foot",80,40,n=>{n.translate(26,6),on(n,yt("M-13 -2 L13 -2 Q40 6 42 22 L-14 22Z"),"#20202A","#FFE9C8",3),n.fillStyle="#E8E4DA",n.fillRect(-14,19,56,5)})}function OE(n="round"){return wn("head"+n,300,300,e=>{e.translate(150,150);let t=new Path2D;t.arc(0,0,118,0,7);let i=e.createRadialGradient(10,-46,2,0,0,122);i.addColorStop(0,"#2C2E44"),i.addColorStop(.42,"#14141F"),i.addColorStop(1,"#08080E"),e.fillStyle=i,e.fill(t),e.save(),e.clip(t),e.globalAlpha=.1,e.fillStyle="#9fa4d8",e.beginPath(),e.ellipse(-4,-98,70,16,0,0,7),e.fill(),e.restore()})}var tu={open(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,18,27,e*.06,0,7),n.fill()},look(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(11,0,18,26,0,0,7),n.fill()},lookl(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(-11,0,18,26,0,0,7),n.fill()},down(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,16,18,22,0,0,7),n.fill()},wide(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,-2,23,33,0,0,7),n.fill()},small(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,10,14,0,0,7),n.fill()},happy(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,8),n.quadraticCurveTo(0,-24,22,8),n.stroke()},shut(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,-6),n.quadraticCurveTo(0,18,22,-6),n.stroke()},flat(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,2),n.lineTo(22,2),n.stroke()},smug(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-22,-6),n.lineTo(22,-6),n.quadraticCurveTo(20,24,0,24),n.quadraticCurveTo(-20,24,-22,-6),n.fill()},sad(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,e>0?-14:2),n.lineTo(19,e>0?2:-14),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,e>0?-14:2),n.fill()},angry(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,e>0?6:-14),n.lineTo(19,e>0?-14:6),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,e>0?6:-14),n.fill()},heart(n,e){n.fillStyle="#F0728C",n.beginPath(),n.moveTo(0,22),n.bezierCurveTo(-34,-2,-18,-30,0,-10),n.bezierCurveTo(18,-30,34,-2,0,22),n.fill()}};function zE(n,e){return wn("eye_"+n+(e?"L":""),300,300,t=>{t.translate(150,150),[-1,1].forEach(i=>{t.save(),t.translate(i*42,0),tu[n](t,i),e&&(t.strokeStyle="#F6EFE6",t.lineWidth=3.5,[0,1,2].forEach(s=>{t.beginPath(),t.moveTo(i*(8+s*6),-22+s*3),t.quadraticCurveTo(i*(16+s*7),-34+s*2,i*(26+s*6),-36+s*5),t.stroke()})),t.restore()}),e&&(t.fillStyle="#E8667F55",[-1,1].forEach(i=>{t.beginPath(),t.ellipse(i*48,40,26,13,0,0,7),t.fill()}))})}function kE(n,e,t){return wn("hair_"+n+e,420,500,i=>{if(i.translate(210,170),n==="long"){let s=yt("M-130 -24 Q-136 -146 0 -152 Q136 -146 130 -24 Q150 120 128 250 Q0 276 -128 250 Q-150 120 -130 -24Z");on(i,s,Zn(i,-120,-150,120,250,e,t||e)),i.strokeStyle="#ffffff30",i.lineWidth=7,[[-90,-100,-118,180],[-60,-128,-70,40],[86,-100,112,200],[54,-130,70,60],[10,-146,20,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.25,(r+l)/2,a,l),i.stroke()})}if(n==="bun"){let s=new Path2D;s.arc(0,-152,46,0,7),on(i,s,e);let o=yt("M-126 -24 Q-128 -128 0 -132 Q128 -128 126 -24 Q124 14 114 34 Q90 -40 0 -60 Q-90 -40 -114 34 Q-124 14 -126 -24Z");on(i,o,e),i.strokeStyle="#ffffff33",i.lineWidth=6,i.beginPath(),i.moveTo(-60,-112),i.quadraticCurveTo(-10,-128,40,-112),i.stroke()}if(n==="afro"){let s=(o,r,a)=>{let l=new Path2D;l.arc(o,r,a,0,7),on(i,l,e)};[[-118,-20,52],[-104,-82,56],[-58,-130,58],[0,-148,60],[58,-130,58],[104,-82,56],[118,-20,52],[-118,40,44],[118,40,44]].forEach(o=>s(...o)),i.strokeStyle="#ffffff22",i.lineWidth=4,[[-70,-120],[-10,-140],[60,-118],[100,-70],[-100,-66]].forEach(([o,r])=>{i.beginPath(),i.arc(o,r,26,3.6,5.4),i.stroke()})}if(n==="bob"){let s=yt("M-128 -20 Q-132 -146 0 -150 Q132 -146 128 -20 Q130 74 104 104 L-104 104 Q-130 74 -128 -20Z");on(i,s,Zn(i,0,-150,0,100,e,t||e)),i.strokeStyle="#ffffff30",i.lineWidth=6,[[-80,-110,-112,70],[78,-112,110,70],[0,-142,4,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.22,(r+l)/2,a,l),i.stroke()})}n==="old"&&[[-1],[1]].forEach(([s])=>{[[118,-30,40],[132,18,44],[112,62,34],[92,-66,30]].forEach(([o,r,a])=>{let l=new Path2D;l.arc(s*o,r,a,0,7),on(i,l,"#E9E9EF")})})})}var jd=(n,e={})=>new Xe({map:n,alphaTest:.5,alphaToCoverage:!0,side:St,...e}),eu=new Map,C0=new Map,GE=[];function VE(n){if(C0.has(n))return C0.get(n);let e=n.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d"),s=7;for(let r=0;r<16;r++){let a=r/16*6.283;i.drawImage(e,Math.cos(a)*s,Math.sin(a)*s)}i.globalCompositeOperation="source-in",i.fillStyle="#FFFFFF",i.fillRect(0,0,t.width,t.height);let o=new Nn(t);return o.colorSpace=Bt,o.anisotropy=8,C0.set(n,o),o}function _n(n,e,t,i,s,o=0,r,a=!1){let l=new ce(e*bn,t*bn);l.translate((e/2-i)*bn,(s-t/2)*bn,0);let c=jd(n);r.push(c);let h=new H(l,c);if(h.position.z=o,h.castShadow=!0,!a){let u=jd(VE(n),{color:"#FFE9C8"});GE.push(u);let p=new H(l,u);p.position.z=-.045-o,h.add(p)}let d=eu.get(n);return d||(d=new Yi({depthPacking:Eo,map:n,alphaTest:.5,side:St}),eu.set(n,d)),h.customDepthMaterial=d,h}function WE(){return wn("blob",128,128,n=>{let e=n.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"#000000AA"),e.addColorStop(.55,"#00000055"),e.addColorStop(1,"#00000000"),n.fillStyle=e,n.fillRect(0,0,128,128)})}function XE(){return wn("halo",256,512,n=>{let e=n.createRadialGradient(128,256,10,128,256,128);e.addColorStop(0,"#FFE6C0"),e.addColorStop(.62,"#FFE6C066"),e.addColorStop(1,"#FFE6C000"),n.save(),n.translate(0,0),n.scale(1,2),n.translate(0,-128),n.fillStyle=e,n.fillRect(0,0,256,512),n.restore()})}function F0(n={}){let e=HE[n.outfit||"hero"],t=n.outfit||"hero",i=new ie,s=[],o=new ie;i.add(o);let r=316,a=r+262,l={},c={};for(let[m,f,A]of[["L",-1,-.012],["R",1,-.01]]){let v=new ie;v.position.set(f*34*bn,r*bn,A);let y=new ie;y.position.y=-142*bn,v.add(_n(Qd(1),50,160,25,6,0,s)),y.add(_n(Qd(1),50,160,25,6,0,s));let I=_n(NE(),80,40,26,6,.001,s);I.position.y=-142*bn,f<0&&(I.scale.x=-1),y.add(I),v.add(y),o.add(v),l[m]={th:v,shin:y}}let h=_n(BE(e,t),300,320,150,20,0,s);h.position.y=(a+4)*bn,o.add(h);for(let[m,f,A]of[["L",-1,-.006],["R",1,.006]]){let v=new ie;v.position.set(f*(e.kind==="dress"?66:84)*bn,(a-24)*bn,A);let y=new ie;y.position.y=-124*bn,v.add(_n(Kd(e,t,"u"),90,170,45,10,0,s)),y.add(_n(Kd(e,t,"f"),90,170,45,10,.001,s));let I=_n(UE(),90,100,45,14,.002,s);I.position.y=-128*bn,I.scale.set(f>0?-.8:.8,.8,1),y.add(I),v.add(y),o.add(v),c[m]={u:v,f:y,hand:I}}let d=new ie;if(d.position.set(0,(a+104)*bn,.02),o.add(d),n.hair){let m=_n(kE(n.hair,n.hairc||"#4a2c1a",n.hairhi),420,500,210,170,-.03,s);d.add(m)}if(d.add(_n(OE(),300,300,150,150,0,s)),n.hair&&n.hair!=="old"&&n.hair!=="afro"){let m=_n(wn("fringe_"+n.hair+(n.hairc||""),300,300,f=>{f.translate(150,150);let A=n.hairc||"#4a2c1a";f.fillStyle=A,f.fill(yt(n.hair==="bun"?"M-122 -18 Q-120 -122 0 -124 Q120 -122 122 -18 Q70 -78 0 -84 Q-70 -78 -122 -18Z":"M-124 12 Q-126 -124 0 -126 Q126 -124 124 12 Q106 -44 44 -66 Q0 -76 -44 -66 Q-106 -44 -124 12Z")),f.strokeStyle="#ffffff2c",f.lineWidth=5,f.beginPath(),f.moveTo(-70,-92),f.quadraticCurveTo(-10,-114,54,-96),f.stroke()}),300,300,150,150,.003,s,!0);d.add(m)}if(n.lash){let m=_n(wn("earring",300,300,f=>{f.translate(150,150),[-1,1].forEach(A=>{f.strokeStyle="#F2C94C",f.lineWidth=6,f.beginPath(),f.arc(A*124,58,15,0,7),f.stroke()})}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}let u={};for(let m of Object.keys(tu)){let f=_n(zE(m,n.lash),300,300,150,150,.002,s,!0);f.castShadow=!1,f.visible=m==="open",d.add(f),u[m]=f}if(n.glasses){let m=_n(wn("glasses",300,300,f=>{f.translate(150,150),f.strokeStyle="#E4E6EC",f.lineWidth=7,f.beginPath(),f.arc(-42,0,36,0,7),f.stroke(),f.beginPath(),f.arc(42,0,36,0,7),f.stroke(),f.beginPath(),f.moveTo(-6,0),f.lineTo(6,0),f.stroke()}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}if(n.hat){let m=_n(n.hat(wn),300,300,150,150,.006,s);d.add(m)}let p=new H(new ce(1,.4),new Xe({map:WE(),transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.012,i.add(p);let g=null;n.glow&&(g=new H(new ce(2.1,3),new Xe({map:XE(),transparent:!0,depthWrite:!1,opacity:n.glow,blending:dn,side:St})),g.position.set(0,.95,-.09),o.add(g));let E={root:i,body:o,head:d,arms:c,legs:l,eyes:u,mats:s,torso:h,tint(m){s.forEach(f=>f.color.set(m))},eye(m){for(let f in u)u[f].visible=f===m},cheer(m,f=0,A=1){let v=m*6+f,y=Math.sin(v);E.pose({armL:[150+y*16*A,18+y*10],armR:[150-y*16*A,18-y*10],bob:Math.abs(Math.sin(v*.5))*.07*A,head:y*3,legL:[2,0],legR:[2,0]})},opacity(m){s.forEach(f=>{f.transparent=m<1,f.opacity=m,f.alphaTest=m<1?.02:.5,f.alphaToCoverage=m>=1,f.depthWrite=m>=1}),p.material.opacity=m,g&&(g.material.opacity=(n.glow||0)*m)},pose(m={}){let f=Math.PI/180,A=m.armL||[6,4],v=m.armR||[6,4],y=m.legL||[0,0],I=m.legR||[0,0];c.L.u.rotation.z=-A[0]*f,c.L.f.rotation.z=-A[1]*f,c.R.u.rotation.z=v[0]*f,c.R.f.rotation.z=v[1]*f,l.L.th.rotation.z=-y[0]*f,l.L.shin.rotation.z=-y[1]*f,l.R.th.rotation.z=I[0]*f,l.R.shin.rotation.z=I[1]*f,d.rotation.z=(m.head||0)*f,o.rotation.z=(m.lean||0)*f,o.position.y=m.bob||0;let C=m.squash||0;o.scale.set(1-C*.5,1+C,1)},walk(m,f=1,A=1){let v=m*6.4*f,y=Math.sin(v),I=Math.cos(v);E.pose({legL:[y*15*A,Math.max(0,-y)*26*A],legR:[-y*15*A,Math.max(0,y)*26*A],armL:[8-y*12*A,6],armR:[8+y*12*A,6],bob:Math.abs(I)*.03*A,head:y*2})},place(m,f,A=0,v=1){i.position.set(m,A,f),i.scale.setScalar(v)},face(m){let f=m.position;i.rotation.y=Math.atan2(f.x-i.position.x,f.z-i.position.z),p.rotation.z=-i.rotation.y}};return E.pose(),E}function fe(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let o=new Nn(i);return o.colorSpace=Bt,o.anisotropy=8,o}var Ms=(n,e={})=>new ye({color:n,roughness:.88,metalness:0,...e});function M(n,e,t,i,s=0,o=0,r=0,a=!0){let l=new H(new En(n,e,t),typeof i=="string"?Ms(i):i);return l.position.set(s,o,r),l.castShadow=a,l.receiveShadow=!0,l}function Ue(n,e,t=1){let i=fe(128,128,o=>{let r=o.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.25,"#ffffff66"),r.addColorStop(1,"#ffffff00"),o.fillStyle=r,o.fillRect(0,0,128,128)}),s=new ms(new Zi({map:i,color:n,transparent:!0,depthWrite:!1,opacity:t,blending:dn}));return s.scale.set(e,e,1),s}var nu=["#8C4A3C","#6E4152","#4F5A70","#9A6A48","#59685E","#7B3B3B"];function qE(n,e,t,i,s,o=.42){let r=ue(n),a=256*e,l=300*t,c,h=fe(a,l,u=>{u.fillStyle=i,u.fillRect(0,0,a,l);for(let p=0;p<l;p+=12)for(let g=p/12%2*-14;g<a;g+=30)u.fillStyle=`rgba(${r()<.5?"255,235,215":"20,8,8"},${.03+r()*.07})`,u.fillRect(g,p,28,10);for(let p=0;p<t;p++)u.fillStyle="rgba(255,240,220,.14)",u.fillRect(0,p*300+292,a,8)}),d=fe(a,l,u=>{u.fillStyle="#000",u.fillRect(0,0,a,l);let p=h.image.getContext("2d");for(let g=0;g<t;g++)for(let E=0;E<e;E++){let m=E*256+56,f=g*300+60,A=144,v=196,y=r()<o,I=r();if(p.fillStyle="#E8E0CE",p.fillRect(m-9,f-9,A+18,v+18),p.fillStyle="rgba(0,0,0,.35)",p.fillRect(m-18,f+v+9,A+36,12),p.fillStyle="rgba(245,235,215,.8)",p.fillRect(m-18,f+v+6,A+36,8),p.fillStyle=s?y?"#F7C97F":"#1C2238":r()<.5?"#7E93A8":"#94A9B6",p.fillRect(m,f,A,v),y||!s){let C=y?I<.5?"#D69A6A":"#E7AC8C":"#D9D2BE";p.fillStyle=C,p.fillRect(m,f,26,v),p.fillRect(m+A-26,f,26,v)}s||(p.fillStyle="#ffffff30",p.beginPath(),p.moveTo(m+20,f+v),p.lineTo(m+90,f),p.lineTo(m+124,f),p.lineTo(m+54,f+v),p.fill()),p.fillStyle="#E8E0CE",p.fillRect(m+A/2-3,f,6,v),p.fillRect(m,f+v*.45,A,6),y&&s&&(u.fillStyle=I<.5?"#FFC47A":"#FFD79C",u.fillRect(m,f,A,v),u.fillStyle="#000",u.fillRect(m+A/2-3,f,6,v),u.fillRect(m,f+v*.45,A,6))}h.needsUpdate=!0});return d.colorSpace=Bt,{map:h,emissiveMap:d}}function Ki(n,e){let{x:t,z:i,w:s,d:o,floors:r=5,side:a=1,night:l=!0,col:c,shop:h}=e,d=ue(n),u=new ie,p=r*2.9+3.6,g=c||nu[Math.floor(d()*nu.length)],E=Math.max(2,Math.round(o/2.1)),m=qE(n,E,r,g,l,e.lit??.42),f=new ye({map:m.map,emissiveMap:m.emissiveMap,emissive:new te(l?.62:0,l?.56:0,l?.48:0),roughness:.95}),A=Ms(g),v=[a>0?f:A,a>0?A:f,Ms("#2c2730"),A,A,A],y=new H(new En(s,r*2.9,o),v);y.position.set(t,3.6+r*1.45,i),y.castShadow=y.receiveShadow=!0,u.add(y),u.add(M(s+.5,.5,o+.5,"#3d3540",t,p+.25,i)),u.add(M(s+.3,.35,o+.3,g,t,3.6,i));let I=t+a*(s/2+.01);if(h){let C=fe(1024,180,x=>{x.fillStyle=h.bg,x.fillRect(0,0,1024,180),x.fillStyle="#ffffff22",x.fillRect(0,0,1024,8),x.font=`900 ${h.size||104}px ${h.font||"Fraunces"}`,x.textAlign="center",x.textBaseline="middle",x.fillStyle=h.fg||"#FFF4DC",x.shadowColor=h.fg||"#FFF4DC",x.shadowBlur=l?26:0,x.fillText(h.name,512,96)}),R=new H(new En(.18,1.05,o-.3),[new ye({map:C,emissiveMap:C,emissive:new te(l?.85:0,l?.85:0,l?.85:0)}),new ye({map:C,emissiveMap:C,emissive:new te(l?.85:0,l?.85:0,l?.85:0)}),Ms("#222"),Ms("#222"),Ms("#222"),Ms("#222")]);R.position.set(I+a*.1,3.25,i),a>0&&(R.scale.z=-1),R.castShadow=!0,u.add(R);let P=fe(512,256,x=>{let z=x.createLinearGradient(0,0,0,256);z.addColorStop(0,h.win||"#F4C783"),z.addColorStop(1,"#D59A5C"),x.fillStyle=z,x.fillRect(0,0,512,256);let k=ue(n+9);for(let X=0;X<26;X++)x.fillStyle=["#C64236","#36AEA2","#EABA42","#D2728A","#4A86C7","#F6EFE6"][Math.floor(k()*6)],x.fillRect(k()*490,30+Math.floor(k()*3)*76,12+k()*26,52);for(let X of[84,160,236])x.fillStyle="#6b4530",x.fillRect(0,X,512,7)}),b=new ye({map:P,emissiveMap:P,emissive:new te(l?.62:.1,l?.62:.1,l?.62:.1),roughness:.25});u.add(M(.3,2.8,o-.1,"#3a2a24",I-a*.1,1.4,i));let S=new H(new ce(o-.9,2.1),b);S.rotation.y=a*Math.PI/2,S.position.set(I+a*.07,1.5,i),u.add(S);for(let x=-1;x<=1;x++)u.add(M(.08,2.3,.09,"#2a1d18",I+a*.1,1.5,i+x*(o-.9)/2));if(h.awning){let x=fe(512,128,k=>{for(let X=0;X<12;X++)k.fillStyle=X%2?h.awning:"#F4EEDF",k.fillRect(X*512/12,0,42.666666666666664,128)}),z=new H(new ce(o-.3,1.3),new ye({map:x,side:St,roughness:.9}));z.rotation.y=a*Math.PI/2,z.rotation.order="YXZ",z.rotation.x=-1,z.position.set(I+a*.55,2.56,i),z.castShadow=!0,u.add(z)}if(l){let x=new Oe(h.light||"#FFC88A",3.2,7,1.8);x.position.set(I+a*1.7,2.1,i),u.add(x)}}return u}function iu(n,e,t){let i=new H(new ce(n,e),t);return i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i}function YE(n="#A99D90"){let e=fe(512,512,t=>{t.fillStyle=n,t.fillRect(0,0,512,512);let i=ue(4);for(let s=0;s<2400;s++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},.035)`,t.fillRect(i()*512,i()*512,2,2);t.strokeStyle="rgba(30,20,20,.42)",t.lineWidth=4,t.strokeRect(0,0,512,512)});return e.wrapS=e.wrapT=Gt,e}function Na(n,e){let t=fe(1024,1024,s=>{s.fillStyle=e?"#1E1E26":"#4b4a52",s.fillRect(0,0,1024,1024);let o=ue(5);for(let r=0;r<7e3;r++)s.fillStyle=`rgba(255,255,255,${o()*.05})`,s.fillRect(o()*1024,o()*1024,2,2);s.fillStyle="#D9D2BD";for(let r=40;r<1024;r+=256)s.fillRect(504,r,14,130)});t.wrapS=t.wrapT=Gt,t.repeat.set(1,12);let i=iu(9,240,new ye({map:t,roughness:.78,metalness:.05}));i.position.set(0,0,-100),n.add(i);for(let s of[-1,1]){let o=YE(e?"#8E8378":"#B8AC9D");o.repeat.set(2,100);let r=iu(4.4,240,new ye({map:o,roughness:.92}));r.position.set(s*6.7,.14,-100),n.add(r),n.add(M(.22,.16,240,e?"#B8AFA2":"#D0C6B6",s*4.55,.07,-100,!1))}}function Oa(n,e,t,i,s=!0,o=5.5){let r=new ie;r.add(M(.09,3.7,.09,"#15151b",e,1.85,t)),r.add(M(.26,.3,.26,"#15151b",e,.15,t));let a=M(.26,.4,.26,new ye({color:"#FFE2AC",emissive:"#FFD089",emissiveIntensity:s?2.2:0}),e,3.85,t,!1);if(r.add(a),r.add(M(.34,.06,.34,"#15151b",e,4.08,t,!1)),s){let l=Ue("#FFB870",1.8,.4);l.position.set(e,3.85,t),r.add(l);let c=new Oe("#FFC688",o,11,1.6);c.position.set(e,3.5,t),r.add(c)}return n.add(r),r}var su={};function dt(n,e,t,i=1,s=["#2E4F2C","#3B6636","#55813F","#A9B65A"],o=1){let r=new ie;r.add(M(.18*i,2.6*i,.18*i,"#2b1e18",e,1.3*i,t));let a=s.join()+o%3,l=su[a]||(su[a]=fe(512,512,c=>{let h=ue(o%3+3),d=(u,p,g,E)=>{c.fillStyle=E,c.beginPath();for(let m=0;m<=26;m++){let f=m/26*6.283,A=g*(.86+.14*Math.sin(f*5+u)+h()*.05);c.lineTo(u+Math.cos(f)*A,p+Math.sin(f)*A)}c.fill()};for(let[u,p,g]of[[256,170,130],[150,240,118],[362,240,118],[256,300,128],[188,150,92],[324,150,92]])d(u,p,g,s[0]);for(let[u,p,g]of[[256,150,92],[160,226,80],[350,226,80],[256,270,92]])d(u,p,g,s[1]);for(let[u,p,g]of[[226,122,52],[320,196,46],[160,200,40],[262,240,46]])d(u,p,g,s[2]);c.fillStyle=s[3];for(let u=0;u<70;u++){let p=90+h()*330,g=70+h()*300;c.save(),c.translate(p,g),c.rotate(h()*3),c.beginPath(),c.ellipse(0,0,8,3.6,0,0,7),c.fill(),c.restore()}}));for(let c=0;c<3;c++){let h=new H(new ce(3.6*i,3.6*i),new ye({map:l,alphaTest:.5,side:St,roughness:1}));h.position.set(e,3.5*i,t),h.rotation.y=c*1.05+o,h.castShadow=!0,h.customDepthMaterial=new Yi({depthPacking:Eo,map:l,alphaTest:.5,side:St}),r.add(h)}return n.add(r),r}function $n(n,e,t,i,s,o,r=3,a=0){let l=fe(1600,900,h=>{h.clearRect(0,0,1600,900);let d=ue(r);for(let u=0;u<3;u++)for(let p=-40;p<1620;){let g=50+d()*110,E=180+d()*(u===0?660:400);if(h.fillStyle=s[u],h.fillRect(p,900-E,g,E),d()<.2&&h.fillRect(p+g/2-4,900-E-60,8,60),o)for(let m=900-E+12;m<890;m+=18)for(let f=p+8;f<p+g-8;f+=14)d()<.34&&(h.fillStyle=u===2?"#FFD999":u===1?"#E9C28C":"#A98BA0",h.fillRect(f,m,7,10));p+=g*.92}}),c=new H(new ce(t,i),new Xe({map:l,transparent:!0,fog:!1,depthWrite:!1}));return c.position.set(0,a+i/2,e),n.add(c),c}function Je(n,e,t,i,s){let o=fe(8,512,a=>{let l=a.createLinearGradient(0,0,0,512);s.forEach(([c,h])=>l.addColorStop(c,h)),a.fillStyle=l,a.fillRect(0,0,8,512)}),r=new H(new ce(t,i),new Xe({map:o,fog:!1,depthWrite:!1}));return r.position.set(0,i*.32,e),n.add(r),r}var T=(n,e={})=>new ye({color:n,roughness:.85,...e});function we(n,e,t,i={}){let s=new H(new ce(e,t),new Xe({map:n,alphaTest:i.blend?0:.5,transparent:!!i.blend,depthWrite:!i.blend,side:St,color:i.color||"#fff",blending:i.add?dn:Gi,fog:i.fog??!0}));return i.shadow&&(s.castShadow=!0,s.customDepthMaterial=new Yi({depthPacking:Eo,map:n,alphaTest:.5,side:St})),s}function Ss(n,e){n.rotation.y=Math.atan2(e.position.x-n.position.x,e.position.z-n.position.z)}var P0={value:0};function za(n="#8E3D30",e=4,t=3){let i=fe(1024,1024,s=>{s.fillStyle="#4b2a24",s.fillRect(0,0,1024,1024);let o=ue(7);for(let r=0,a=0;a<1024;a+=34,r++)for(let l=r%2*-44;l<1024;l+=88){let c=o();s.fillStyle=n,s.globalAlpha=.78+c*.22,s.fillRect(l+2,a+2,84,30),s.globalAlpha=1,s.fillStyle=`rgba(255,${200+c*40},${180+c*30},${c*.1})`,s.fillRect(l+2,a+2,84,6),c>.84&&(s.fillStyle="rgba(30,8,4,.2)",s.fillRect(l+2,a+2,84,30))}});return i.wrapS=i.wrapT=Gt,i.repeat.set(e,t),i}function ou(n="#A59383",e=12,t=12){let i=fe(1024,1024,s=>{s.fillStyle="#5e5248",s.fillRect(0,0,1024,1024);let o=ue(3);for(let r=0;r<16;r++)for(let a=-1;a<17;a++){let l=o();s.fillStyle=n,s.globalAlpha=.7+l*.3,s.beginPath(),s.roundRect(a*64+r%2*32+3,r*64+3,58,58,12),s.fill(),s.globalAlpha=1}});return i.wrapS=i.wrapT=Gt,i.repeat.set(e,t),i}var ru=[["#36AEA2","#1F7C72","#1A1A22",null],["#F08AA0","#C75C78","#3a2418","long"],["#F7CC58","#D39E2C","#2a1b18","afro"],["#6F97C4","#4C729F","#D9B65A","bob"],["#F2A766","#CC7E3C","#1d1412","bun"],["#A98AD0","#7E5FA8","#6b3d20","long"],["#8EAE86","#688A60","#111",null],["#E9E5DA","#C8C3B5","#8a4a26","bob"]];function $E(n,e){let[t,i,s,o]=ru[n];return fe(192,384,r=>{r.translate(96,0),r.lineCap="round",r.strokeStyle="#17161e",r.lineWidth=11,r.beginPath(),r.moveTo(-20,270),r.lineTo(-22,378),r.moveTo(20,270),r.lineTo(22,378),r.stroke(),r.strokeStyle=t,r.lineWidth=22,r.beginPath(),e?(r.moveTo(-44,148),r.lineTo(-72,58),r.moveTo(44,148),r.lineTo(72,58)):(r.moveTo(-46,148),r.lineTo(-64,240),r.moveTo(46,148),r.lineTo(64,240)),r.stroke(),r.fillStyle=t,r.beginPath(),r.roundRect(-52,128,104,150,24),r.fill(),r.fillStyle=i,r.fillRect(-52,250,104,26),r.fillStyle="#1C1C25",r.beginPath(),e?(r.arc(-74,50,13,0,7),r.arc(74,50,13,0,7)):(r.arc(-66,246,12,0,7),r.arc(66,246,12,0,7)),r.fill(),(o==="long"||o==="bob")&&(r.fillStyle=s,r.beginPath(),r.roundRect(-64,22,128,o==="long"?160:110,54),r.fill()),o==="afro"&&(r.fillStyle=s,[[-52,58],[-36,28],[0,18],[36,28],[52,58]].forEach(([l,c])=>{r.beginPath(),r.arc(l,c,34,0,7),r.fill()})),o==="bun"&&(r.fillStyle=s,r.beginPath(),r.arc(0,14,22,0,7),r.fill());let a=r.createRadialGradient(4,56,2,0,76,58);a.addColorStop(0,"#2A2C40"),a.addColorStop(1,"#0A0A12"),r.fillStyle=a,r.beginPath(),r.arc(0,76,54,0,7),r.fill(),r.fillStyle="#F6EFE6",r.beginPath(),r.ellipse(-20,76,8,12,0,0,7),r.ellipse(20,76,8,12,0,0,7),r.fill(),o&&(r.fillStyle=s,r.beginPath(),r.moveTo(-54,70),r.quadraticCurveTo(-52,22,0,22),r.quadraticCurveTo(52,22,54,70),r.quadraticCurveTo(26,40,0,40),r.quadraticCurveTo(-26,40,-54,70),r.fill())})}function _s(n,e,t={}){let{h:i=1.75,jump:s=.1,tint:o="#ffffff",seed:r=2}=t,a=ue(r),l={};for(let c of e){let h=Math.floor(a()*ru.length)+(a()<(t.raised??.5)?100:0);(l[h]=l[h]||[]).push(c)}for(let c in l){let h=c>=100,d=c%100,u=$E(d,h),p=new Xe({map:u,alphaTest:.5,side:St,color:o});p.onBeforeCompile=m=>{m.uniforms.uT=P0,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float ph = ip.x*3.1 + ip.z*2.3; transformed.y += abs(sin(uT*${(5+d%3).toFixed(1)} + ph))*${s.toFixed(3)}/${i.toFixed(2)};`)};let g=new ga(new ce(i*.5,i),p,l[c].length),E=new Wt;l[c].forEach((m,f)=>{E.position.set(m[0],(m[2]||0)+i/2,m[1]),E.rotation.y=m[3]||0;let A=.92+a()*.16;E.scale.set(A,A,1),E.updateMatrix(),g.setMatrixAt(f,E.matrix)}),g.frustumCulled=!1,n.add(g)}}function jt(n,e=2600,t=300,i=1){let s=ue(i),o=new Float32Array(e*3),r=new Float32Array(e*3);for(let d=0;d<e;d++){let u=s()*2-1,p=s()*6.283,g=Math.sqrt(1-u*u);o[d*3]=g*Math.cos(p)*t,o[d*3+1]=u*t,o[d*3+2]=g*Math.sin(p)*t;let E=.55+s()*.45,m=s();r[d*3]=E*(m>.8?1:.9),r[d*3+1]=E*.94,r[d*3+2]=E*(m<.2?.8:1)}let a=new Ot;a.setAttribute("position",new $t(o,3)),a.setAttribute("color",new $t(r,3));let l=fe(32,32,d=>{let u=d.createRadialGradient(16,16,0,16,16,16);u.addColorStop(0,"#fff"),u.addColorStop(.35,"#ffffffaa"),u.addColorStop(1,"#ffffff00"),d.fillStyle=u,d.fillRect(0,0,32,32)}),c=new po({map:l,size:3.2,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!1,fog:!1}),h=new Zo(a,c);return h.frustumCulled=!1,n.add(h),h}function yn(n,e,t="#6D4A33"){let i=fe(1024,1024,o=>{o.fillStyle=t,o.fillRect(0,0,1024,1024);let r=ue(8);for(let a=0;a<11;a++){let l=a*94;o.fillStyle=`rgba(${r()<.5?"255,220,180":"20,10,5"},${r()*.13})`,o.fillRect(l,0,94,1024),o.fillStyle="#21140D",o.fillRect(l,0,4,1024);let c=r()*300;for(;c<1024;)o.fillRect(l,c,94,3),c+=340+r()*300}});i.wrapS=i.wrapT=Gt,i.repeat.set(n/5,e/5);let s=new H(new ce(n,e),new ye({map:i,roughness:.55}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}function Rn(n,e,t="#D6D3C9",i="#C8C5BA",s=8){let o=fe(256,256,a=>{a.fillStyle=t,a.fillRect(0,0,256,256),a.fillStyle=i,a.fillRect(0,0,128,128),a.fillRect(128,128,128,128)});o.wrapS=o.wrapT=Gt,o.repeat.set(n/s*4,e/s*4);let r=new H(new ce(n,e),new ye({map:o,roughness:.3,metalness:.05}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function Ci(n,e,t="#FFD9A0",i=.22){let s=fe(64,256,r=>{let a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,t+"FF"),a.addColorStop(1,t+"00"),r.fillStyle=a,r.fillRect(0,0,64,256);let l=r.createLinearGradient(0,0,64,0);l.addColorStop(0,"#000000"),l.addColorStop(.25,"#00000000"),l.addColorStop(.75,"#00000000"),l.addColorStop(1,"#000000"),r.globalCompositeOperation="destination-out",r.fillStyle=l,r.fillRect(0,0,64,256)});return new H(new ce(n,e),new Xe({map:s,transparent:!0,opacity:i,depthWrite:!1,blending:dn,side:St,fog:!1}))}function I0(n,e,t,i=1,s="#C76B4A",o="#3E8A52"){let r=new ie,a=new H(new Ye(.3,.22,.5,20),T(s));a.position.y=.25,a.castShadow=!0,r.add(a);let l=fe(256,256,h=>{h.clearRect(0,0,256,256);for(let d=0;d<9;d++)h.save(),h.translate(128,250),h.rotate((d-4)*.3),h.fillStyle=d%2?o:"#5BA868",h.beginPath(),h.ellipse(0,-110,20,110,0,0,7),h.fill(),h.restore()}),c=we(l,1.5,1.5,{shadow:!0});return c.position.y=1.15,r.add(c),r.leaf=c,r.position.set(n,e,t),r.scale.setScalar(i),r}function x0(n,e,t,i="#2A1E18"){let s=new ie;s.add(M(n+.08,e+.08,.04,i,0,0,0));let o=fe(Math.round(n*400),Math.round(e*400),t),r=new H(new ce(n,e),new ye({map:o,roughness:.8}));return r.position.z=.025,s.add(r),s}function ut(n,e,t,i=1.2){return new H(new ce(n,e),new ye({color:"#000",emissive:t,emissiveIntensity:i}))}function ze(n,e,t,i=10,s=60){let o=new ai(n,e);return o.position.set(...t),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-i,right:i,top:i,bottom:-i,far:s}),o.shadow.bias=-6e-4,o.shadow.radius=4,o}function nr(n,e={}){let{wall:t="#9A4632",night:i=!1,floor:s="#7A5236",win:o=!0}=e;n.fog=new Ee(i?"#2A1E2E":"#E9B48C",i?.02:.008),o&&(Je(n,-60,220,120,i?[[0,"#0E1030"],[.6,"#2A2252"],[1,"#6B3A62"]]:[[0,"#7FA6D8"],[.55,"#F2C4A0"],[1,"#FFD9A8"]]),$n(n,-50,220,30,i?["#2F2748","#3B2F54","#4A3A5E"]:["#C48A86","#B07A80","#9C6E7A"],i,4));let r=za(t,2,2),a=()=>new ye({map:r,roughness:.95});if(o){[[-5.4,2.6,7,5.2],[5.4,2.6,7,5.2],[0,.5,3.8,1],[0,4.7,3.8,.8]].forEach(([p,g,E,m])=>n.add(M(E,m,.3,a(),p,g,-3)));for(let[p,g,E,m]of[[-1.9,2.6,.12,3.4],[1.9,2.6,.12,3.4],[0,2.6,.07,3.3],[0,4.3,3.9,.12],[0,1.05,4,.16]])n.add(M(E,m,.2,"#EDE7DA",p,g,-2.95))}else n.add(M(18,5.2,.3,a(),0,2.6,-3));n.add(yn(18,12,s));let l=x0(.9,1.2,p=>{p.fillStyle="#F2E6CC",p.fillRect(0,0,360,480),p.fillStyle="#E8667F",p.beginPath(),p.arc(180,200,110,0,7),p.fill(),p.fillStyle="#36AEA2",p.fillRect(0,330,360,150)});l.position.set(-3.6,2.8,-2.83),n.add(l),n.add(I0(4.4,0,-2.4,1.1)),n.add(I0(-5,0,-2.4,.9,"#36AEA2")),n.add(new pe(i?"#6E74C0":"#B9C8F0","#6A4430",i?.7:.9));let c=ze(i?"#9FB0FF":"#FFD6A0",i?.9:2.4,[3,7,-10],9,40);c.target.position.set(-1,0,0),n.add(c,c.target);let h=new Oe("#FFB56E",i?10:4,8,1.6);h.position.set(3.4,2.2,-1.2),n.add(h);let d=new H(new Ye(.18,.3,.34,24),new ye({color:"#F6DDA4",emissive:"#FFB866",emissiveIntensity:1.2}));d.position.set(3.6,1.9,-1.9),n.add(d),n.add(M(.04,1.7,.04,"#222",3.6,.85,-1.9));let u=Ue("#FFC07A",1.2,.35);u.position.copy(d.position),n.add(u)}var au=[{name:"PANADER\xCDA",bg:"#6C4A2C",fg:"#FFE7B8",awning:"#3E7A5C"},{name:"FARMACIA",bg:"#2F6E5A",fg:"#F0FFF4"},{name:"LUNA CAF\xC9",bg:"#A85A36",fg:"#FFE3C8",awning:"#D94F58",font:"Caveat",size:120},{name:"LIBROS",bg:"#3A4F7A",fg:"#FFF0C8"},{name:"FLORES",bg:"#B04463",fg:"#FFF2E2",awning:"#EFEDE0"}];function ir(n,e={}){let{night:t=!1,seed:i=0,lit:s=.25,dusk:o=!1}=e;n.fog=new Ee(t?"#2A2240":o?"#C88A7A":"#F7CFA4",t?.012:.009),Je(n,-170,500,240,t?[[0,"#0E1030"],[.5,"#2A2252"],[.8,"#5B3460"],[1,"#8A4A6A"]]:o?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.5,"#CFD8DC"],[.8,"#FBD7A6"],[1,"#FFE7BE"]]),$n(n,-150,420,90,t?["#2F2748","#3B2F54","#4A3A5E"]:["#B89AA0","#A98E9A","#9A8592"],t||o,21),Na(n,t||o);let r=6,a=0;for(;r>-90;){let l=7+a*37%5;n.add(Ki(100+a+i,{x:13,z:r-l/2,w:8,d:l,floors:4+a%3,side:-1,night:t||o,lit:s,shop:au[(a+i)%5]})),n.add(Ki(200+a+i,{x:-13,z:r-l/2,w:8,d:l,floors:5+a%3,side:1,night:t||o,lit:s,shop:au[(a+2+i)%5]})),r-=l,a++}for(let l=0;l<6;l++)dt(n,5.2,-6-l*11,1.2,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],l),Oa(n,-5,-3-l*12,1,t||o);n.add(new pe(t?"#8E86C8":"#E9EEFF","#6A5A4A",t?.8:1.05)),n.add(ze(t?"#B9B0F0":o?"#FFB080":"#FFD29A",t?1:2.8,[-20,16,10],30,90))}var ne=(n,e,t,i,s,o,r=0)=>{n.fillStyle=o,n.beginPath(),n.ellipse(e,t,i,s,r,0,7),n.fill()},rt=(n,e,t,i,s,o,r)=>{n.fillStyle=r,n.beginPath(),n.roundRect(e,t,i,s,o),n.fill()},At=(n,e,t)=>{n.fillStyle=t,n.beginPath(),n.moveTo(...e[0]);for(let i of e.slice(1))n.lineTo(...i);n.closePath(),n.fill()},Mo={perro:[520,440,n=>{ne(n,250,300,150,90,"#C98E5E"),ne(n,250,330,100,50,"#E9C49A"),rt(n,120,330,34,100,14,"#B5784A"),rt(n,340,330,34,100,14,"#B5784A"),rt(n,180,340,34,90,14,"#C98E5E"),rt(n,300,340,34,90,14,"#C98E5E"),n.strokeStyle="#B5784A",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.moveTo(390,260),n.quadraticCurveTo(470,200,450,150),n.stroke(),ne(n,180,170,110,100,"#C98E5E"),ne(n,100,140,40,80,"#8A5A34",-.3),ne(n,262,140,40,80,"#8A5A34",.3),ne(n,180,220,54,40,"#E9C49A"),ne(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],viejo:[520,440,n=>{ne(n,250,300,150,90,"#C9A07E"),ne(n,250,330,100,50,"#EEDCC4"),rt(n,120,330,34,100,14,"#B5906A"),rt(n,340,330,34,100,14,"#B5906A"),rt(n,180,340,34,90,14,"#C9A07E"),rt(n,300,340,34,90,14,"#C9A07E"),ne(n,180,170,110,100,"#C9A07E"),ne(n,100,140,40,80,"#9A7A5A",-.3),ne(n,262,140,40,80,"#9A7A5A",.3),ne(n,180,220,60,46,"#F4F0E8"),ne(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],gato:[420,440,n=>{ne(n,220,320,110,90,"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=24,n.lineCap="round",n.beginPath(),n.moveTo(320,340),n.quadraticCurveTo(400,280,370,180),n.stroke(),ne(n,180,170,100,92,"#E9853A"),At(n,[[96,120],[110,30],[160,100]],"#E9853A"),At(n,[[264,120],[250,30],[200,100]],"#E9853A"),n.strokeStyle="#C96A22",n.lineWidth=9;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(150+e*30,90),n.lineTo(160+e*30,120),n.stroke();ne(n,180,215,16,11,"#E8667F"),n.strokeStyle="#FFFFFF",n.lineWidth=4;for(let e of[-1,1])for(let t=0;t<3;t++)n.beginPath(),n.moveTo(180+e*30,220+t*8),n.lineTo(180+e*110,205+t*18),n.stroke()},[.43,.34],20,.8],loro:[300,440,n=>{ne(n,150,260,80,130,"#3FA34D"),ne(n,150,140,80,80,"#3FA34D"),At(n,[[150,380],[110,440],[190,440]],"#2F6E9A"),ne(n,150,300,56,70,"#F2C14E"),At(n,[[200,150],[250,180],[205,200]],"#2A2A34"),ne(n,120,90,26,18,"#C9361F")},[.48,.3],18,.5],paloma:[360,300,n=>{ne(n,170,190,130,80,"#8D94A8"),ne(n,90,110,56,52,"#7A8296"),ne(n,120,150,40,26,"#5FA898",.3),At(n,[[40,110],[0,122],[40,128]],"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=8,n.beginPath(),n.moveTo(160,260),n.lineTo(150,296),n.moveTo(200,260),n.lineTo(210,296),n.stroke(),ne(n,280,170,70,30,"#6A7084",-.3)},[.25,.34],14,.5],mosquito:[300,240,n=>{ne(n,150,130,70,22,"#3A3040"),ne(n,90,120,34,30,"#3A3040"),n.strokeStyle="#3A3040",n.lineWidth=5,n.beginPath(),n.moveTo(60,120),n.lineTo(0,130),n.stroke();for(let e=0;e<3;e++)n.beginPath(),n.moveTo(130+e*30,145),n.lineTo(110+e*34,230),n.stroke();ne(n,150,70,60,26,"rgba(220,240,255,.8)",-.4),ne(n,190,76,50,22,"rgba(220,240,255,.7)",.3)},[.28,.48],12,.25],pradera:[300,380,n=>{ne(n,150,260,90,120,"#C9A06A"),ne(n,150,290,56,80,"#EBD3A8"),ne(n,150,120,74,70,"#C9A06A"),ne(n,100,70,18,14,"#A87A44"),ne(n,200,70,18,14,"#A87A44"),ne(n,150,156,14,10,"#1A1A24"),rt(n,92,200,26,70,12,"#A87A44"),rt(n,182,200,26,70,12,"#A87A44")},[.5,.28],14,.45],abeja:[300,240,n=>{ne(n,160,140,100,64,"#F2C14E"),n.fillStyle="#1A1A24";for(let e=0;e<3;e++)n.fillRect(120+e*40,80,20,120);ne(n,64,130,46,44,"#1A1A24"),ne(n,140,60,60,34,"rgba(230,246,255,.85)",-.4),ne(n,200,64,54,30,"rgba(230,246,255,.8)",.3),At(n,[[258,140],[296,134],[258,150]],"#1A1A24")},[.2,.5],13,.35],delfin:[600,300,n=>{ne(n,300,160,250,80,"#6F9FC4"),ne(n,300,200,200,40,"#D8E8F4"),At(n,[[60,150],[0,168],[62,178]],"#6F9FC4"),At(n,[[300,90],[360,20],[370,100]],"#5A88AC"),At(n,[[530,150],[600,90],[590,160],[600,230],[530,175]],"#5A88AC"),At(n,[[260,220],[230,290],[300,230]],"#5A88AC")},[.2,.45],16,2],elefante:[600,520,n=>{ne(n,320,280,220,150,"#9A9AA8");for(let e of[170,240,390,460])rt(n,e,360,70,160,20,"#8A8A98");ne(n,170,200,120,110,"#9A9AA8"),ne(n,270,190,100,130,"#8A8A9A",.2),n.strokeStyle="#9A9AA8",n.lineWidth=46,n.lineCap="round",n.beginPath(),n.moveTo(110,260),n.quadraticCurveTo(60,380,110,460),n.stroke(),At(n,[[130,280],[110,330],[150,300]],"#F4F0E4")},[.24,.34],20,3],cachalote:[900,320,n=>{rt(n,20,60,560,220,110,"#4A5A6E"),ne(n,600,180,220,90,"#4A5A6E"),At(n,[[780,170],[900,90],[870,180],[900,270],[780,200]],"#3E4C60"),rt(n,80,250,380,20,10,"#6A7A8E")},[.12,.45],20,8],pollo:[320,360,n=>{ne(n,170,230,120,100,"#FBF7EC"),ne(n,120,120,66,64,"#FBF7EC"),At(n,[[100,50],[120,20],[140,52],[160,24],[170,62]],"#E2483A"),At(n,[[60,120],[20,132],[60,144]],"#F2C14E"),ne(n,74,160,12,20,"#E2483A"),n.strokeStyle="#F2C14E",n.lineWidth=9,n.beginPath(),n.moveTo(150,320),n.lineTo(140,360),n.moveTo(200,320),n.lineTo(210,360),n.stroke(),ne(n,270,200,40,70,"#EDE6D4",.4)},[.36,.32],14,.5],vaca:[620,460,n=>{ne(n,340,220,230,130,"#FBF7EC");for(let[e,t,i]of[[300,180,50],[420,250,40],[240,260,34]])ne(n,e,t,i,i*.8,"#2A2A34");for(let e of[190,260,410,480])rt(n,e,300,50,150,16,"#EDE6D4");ne(n,140,160,100,92,"#FBF7EC"),ne(n,120,220,70,46,"#F2B4C0"),At(n,[[80,80],[60,40],[104,72]],"#C9A06A"),At(n,[[200,80],[220,40],[176,72]],"#C9A06A")},[.2,.28],18,2.2],cerdo:[480,360,n=>{ne(n,250,200,200,120,"#F2A8B8");for(let e of[110,170,300,360])rt(n,e,260,44,90,14,"#E890A4");ne(n,120,170,34,24,"#E06A84"),At(n,[[160,70],[150,30],[196,70]],"#E890A4"),At(n,[[250,70],[270,30],[226,70]],"#E890A4"),n.fillStyle="#B04A64",n.beginPath(),n.arc(110,170,6,0,7),n.arc(130,170,6,0,7),n.fill()},[.3,.34],16,1.4],gorila:[460,520,n=>{ne(n,230,320,170,170,"#2E2E38"),ne(n,230,160,110,104,"#2E2E38"),ne(n,230,190,70,56,"#5A5A68"),rt(n,40,260,70,240,30,"#2E2E38"),rt(n,350,260,70,240,30,"#2E2E38")},[.5,.28],16,1.6],jirafa:[400,900,n=>{rt(n,160,120,70,560,30,"#F2C14E"),ne(n,230,700,150,110,"#F2C14E");for(let e of[120,180,290,340])rt(n,e,760,30,140,12,"#E2A83A");ne(n,190,110,80,60,"#F2C14E"),rt(n,160,20,12,50,6,"#8A5A2A"),rt(n,210,20,12,50,6,"#8A5A2A"),n.fillStyle="#B5784A";for(let e=0;e<18;e++)n.beginPath(),n.ellipse(170+e%3*25,200+e*30,12,16,0,0,7),n.fill()},[.47,.1],14,1.8],lobo:[560,420,n=>{ne(n,300,260,190,100,"#8A8E9A"),ne(n,300,300,120,50,"#C8CCD4");for(let e of[160,220,360,420])rt(n,e,320,36,100,14,"#7A7E8A");ne(n,140,170,96,90,"#8A8E9A"),At(n,[[80,120],[90,40],[130,100]],"#7A7E8A"),At(n,[[200,120],[190,40],[150,100]],"#7A7E8A"),At(n,[[60,190],[10,210],[70,230]],"#8A8E9A"),n.strokeStyle="#8A8E9A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(480,250),n.quadraticCurveTo(540,300,530,370),n.stroke()},[.26,.38],18,1.4],leon:[600,460,n=>{ne(n,340,280,200,110,"#E2A83A");for(let e of[200,260,400,460])rt(n,e,330,44,120,16,"#D29A30");ne(n,170,200,150,150,"#A8642A"),ne(n,170,210,96,92,"#E2A83A"),ne(n,170,260,30,20,"#7A4A2A"),n.strokeStyle="#E2A83A",n.lineWidth=16,n.beginPath(),n.moveTo(530,250),n.quadraticCurveTo(600,300,580,380),n.stroke()},[.28,.4],18,2],pulpo:[420,420,n=>{ne(n,210,150,130,120,"#E8667F"),n.strokeStyle="#E8667F",n.lineWidth=26,n.lineCap="round";for(let e=0;e<8;e++)n.beginPath(),n.moveTo(110+e*28,240),n.quadraticCurveTo(80+e*36+Math.sin(e)*40,340,60+e*44,400),n.stroke()},[.5,.34],18,1],hormiga:[300,300,n=>{ne(n,230,190,60,46,"#3A2A2A"),ne(n,150,180,40,34,"#3A2A2A"),ne(n,80,150,50,46,"#3A2A2A"),n.strokeStyle="#3A2A2A",n.lineWidth=7;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(140+e*20,200),n.lineTo(110+e*40,280),n.stroke();n.beginPath(),n.moveTo(70,110),n.lineTo(40,40),n.moveTo(90,108),n.lineTo(110,40),n.stroke()},[.27,.5],13,.35],ciervo:[520,520,n=>{ne(n,300,300,170,80,"#B5784A"),ne(n,300,330,110,40,"#E9C49A");for(let e of[170,220,360,410])rt(n,e,330,26,180,12,"#9A6238");rt(n,120,120,60,200,26,"#B5784A"),ne(n,130,110,70,56,"#B5784A"),ne(n,80,130,30,22,"#3A2A22"),At(n,[[150,70],[200,30],[170,90]],"#9A6238"),n.strokeStyle="#7A5230",n.lineWidth=12,n.lineCap="round",n.beginPath(),n.moveTo(120,60),n.lineTo(90,10),n.moveTo(105,35),n.lineTo(60,25),n.moveTo(150,60),n.lineTo(180,8),n.moveTo(165,32),n.lineTo(210,22),n.stroke(),ne(n,470,270,26,20,"#F4F0E4")},[.25,.2],18,1.4],alce:[600,560,n=>{ne(n,340,300,200,110,"#5A3E2A");for(let e of[190,250,400,460])rt(n,e,360,34,190,14,"#4A3222");rt(n,110,150,90,200,36,"#5A3E2A"),ne(n,110,160,80,66,"#5A3E2A"),ne(n,60,200,54,46,"#6A4A34"),ne(n,40,200,12,10,"#2A1A12"),n.fillStyle="#C8AE84",n.beginPath(),n.ellipse(70,70,70,30,-.3,0,7),n.ellipse(170,70,70,30,.3,0,7),n.fill()},[.2,.28],16,2],jabali:[480,340,n=>{ne(n,250,190,190,110,"#5E4A3E"),n.fillStyle="#4A3A30";for(let e=0;e<9;e++)At(n,[[150+e*22,90],[160+e*22,60],[172+e*22,92]],"#4A3A30");for(let e of[110,170,300,360])rt(n,e,250,40,90,14,"#4A3A30");ne(n,90,200,70,60,"#5E4A3E"),ne(n,30,220,34,28,"#7A6050"),At(n,[[50,240],[30,200],[62,236]],"#F4F0E4"),At(n,[[100,130],[90,100],[126,136]],"#4A3A30")},[.18,.5],14,1.2],caballo:[620,560,n=>{ne(n,330,280,200,100,"#8A5A3A");for(let e of[190,240,400,450])rt(n,e,320,34,230,14,"#7A4A2E");rt(n,120,100,80,220,36,"#8A5A3A"),n.save(),n.translate(110,110),n.rotate(-.5),rt(n,-50,-40,160,66,30,"#8A5A3A"),n.restore(),n.fillStyle="#2A1A12",n.fillRect(170,70,30,200),At(n,[[110,60],[120,20],[140,64]],"#7A4A2E"),n.strokeStyle="#2A1A12",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],16,2.2]},ka={perro:[[.35,.39],.3],viejo:[[.35,.39],.3],gato:[[.43,.39],.34],loro:[[.5,.32],.4],paloma:[[.25,.37],.24],mosquito:[[.3,.5],.2],pradera:[[.5,.3],.36],abeja:[[.21,.54],.24],delfin:[[.2,.5],.12],elefante:[[.28,.38],.2],cachalote:[[.12,.45],.06],pollo:[[.37,.33],.32],vaca:[[.22,.33],.2],cerdo:[[.3,.4],.18],gorila:[[.5,.29],.3],jirafa:[[.47,.12],.3],lobo:[[.25,.4],.22],leon:[[.28,.44],.22],pulpo:[[.5,.34],.4],hormiga:[[.27,.48],.26]};Object.assign(ka,{ciervo:[[.24,.2],.14],alce:[[.18,.3],.12],jabali:[[.17,.55],.14],caballo:[[.22,.2],.1]});for(let n in ka)Mo[n][3]=ka[n][0],Mo[n][4]=ka[n][1];Mo.pato=[380,400,n=>{ne(n,210,280,150,100,"#F6D44A"),ne(n,290,250,70,50,"#E8BC30",-.4),ne(n,130,140,86,82,"#F6D44A"),ne(n,40,160,56,22,"#F2913A"),ne(n,46,172,46,14,"#E07A2A"),n.strokeStyle="#F2913A",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(180,370),n.lineTo(170,398),n.moveTo(240,370),n.lineTo(250,398),n.stroke(),At(n,[[340,250],[380,220],[360,280]],"#F6D44A")},[.36,.3],.3,1];Mo.dragon=[480,440,n=>{ne(n,250,300,140,110,"#7BC86A"),ne(n,250,330,90,70,"#D8F0B8");for(let e=0;e<4;e++)At(n,[[170+e*50,200],[190+e*50,150],[210+e*50,200]],"#F2913A");ne(n,380,210,80,50,"#9AD884",-.6),ne(n,130,160,100,92,"#7BC86A"),ne(n,70,190,46,34,"#9AD884"),At(n,[[100,80],[90,30],[130,74]],"#F2913A"),At(n,[[160,76],[170,26],[190,80]],"#F2913A"),rt(n,160,380,40,56,18,"#6AB05A"),rt(n,290,380,40,56,18,"#6AB05A"),n.strokeStyle="#7BC86A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(380,330),n.quadraticCurveTo(470,360,450,280),n.stroke(),n.strokeStyle="rgba(0,0,0,.25)",n.lineWidth=4,n.setLineDash([10,8]),n.beginPath(),n.moveTo(250,200),n.lineTo(250,400),n.stroke()},[.28,.34],.3,1.6];Mo.caballoB=[620,560,n=>{ne(n,330,280,200,100,"#F4F0E8");for(let e of[190,240,400,450])rt(n,e,320,34,230,14,"#E4DED2");rt(n,120,100,80,220,36,"#F4F0E8"),n.save(),n.translate(110,110),n.rotate(-.5),rt(n,-50,-40,160,66,30,"#F4F0E8"),n.restore(),n.fillStyle="#E8D8A8",n.fillRect(170,70,30,200),At(n,[[110,60],[120,20],[140,64]],"#E4DED2"),n.strokeStyle="#E8D8A8",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],.1,2.2];var Ga={},lu=n=>Ga["e"+n]||(Ga["e"+n]=fe(128,64,e=>{e.clearRect(0,0,128,64),e.fillStyle="#FBF7EC",e.strokeStyle="#FBF7EC",e.lineWidth=9,e.lineCap="round";for(let t of[32,96])if(n==="happy")e.beginPath(),e.arc(t,40,16,Math.PI*1.1,Math.PI*1.9),e.stroke();else if(n==="flat"||n==="shut")e.beginPath(),e.moveTo(t-16,34),e.lineTo(t+16,34),e.stroke();else if(n==="sad")e.beginPath(),e.ellipse(t,36,13,16,0,0,7),e.fill(),e.fillStyle="#1A1A24",e.fillRect(t-16,18,32,10),e.fillStyle="#FBF7EC";else{let i=n==="wide"?17:13;e.beginPath(),e.ellipse(t,32,i,i*1.25,0,0,7),e.fill(),n==="look"&&(e.fillStyle="#1A1A24",e.beginPath(),e.arc(t+5,34,5,0,7),e.fill(),e.fillStyle="#FBF7EC")}}));function cu(n,e={}){let[t,i,s,o,r,a]=Mo[n],l=Ga[n]||(Ga[n]=fe(t,i,s)),c=a*i/t,h=new ie,d=new ie;h.add(d);let u=we(l,a,c,{shadow:!0});u.position.y=c/2,d.add(u);let p=new H(new ce(r*a,r*a*.5),new Xe({map:lu("open"),transparent:!0,depthWrite:!1}));p.position.set(-a/2+o[0]*a,c-o[1]*c,.01),d.add(p);let g=new H(new Qt(a*.45,24),new Xe({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.y=.35,g.position.y=.01,h.add(g),e.flip&&(d.scale.x=-1);let E={root:h,card:d,kind:n,h:c,w:a,eye(m){p.material.map=lu(m)},face(m){let f=new D;h.getWorldPosition(f),d.rotation.y=Math.atan2(m.position.x-f.x,m.position.z-f.z)},talk(m,f=!0){u.position.y=c/2+(f?Math.abs(Math.sin(m*14))*c*.015:0),d.scale.y=f?1+Math.sin(m*14)*.012:1},place(m,f,A=0,v=1){return h.position.set(m,A,f),h.scale.setScalar(v),E}};return E}var Qi=(n,e,t=200,i=200,s)=>{let o=new H(new ce(t,i),s?new ye({map:s,roughness:.95}):T(e,{roughness:1}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},D0=(n,e=1)=>{n.add(new pe("#E9EEFF","#B08A6A",1.05*e)),n.add(ze("#FFD29A",3*e,[-14,16,10],20,70))},se={sala:(n,e)=>nr(n,{wall:e.wall||"#2F6E68",night:e.night,win:e.win??!0}),quarto:(n,e)=>{nr(n,{wall:"#9A4632",night:e.night}),n.add(M(2.4,.45,3.2,T("#6B4A33"),-1.7,.25,-1.4)),n.add(M(2.3,.3,3,T("#F3EEE4"),-1.7,.6,-1.4)),n.add(M(2.38,.22,2,T("#4A86C7",{roughness:.9}),-1.7,.8,-.7)),n.add(M(.8,.22,.5,T("#FFFFFF"),-1.7,.82,-2.5))},rua:(n,e)=>ir(n,{seed:e.seed||0,night:e.night,dusk:e.dusk}),parque:(n,e)=>{n.fog=new Ee(e.dusk?"#E8A880":"#F2D8B8",.02),Je(n,-100,500,200,e.dusk?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFD8DC"],[1,"#FFE7BE"]]),$n(n,-80,400,40,["#B89AA0","#A98E9A","#9A8592"],!!e.dusk,5),Qi(n,"#7A9A50");for(let t=0;t<12;t++)dt(n,-12+t*2.3,-7-t%3*2.5,1.4,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],t);n.add(M(2.4,.1,.5,T("#8E6242"),-3.4,.5,-2.2)),n.add(M(2.4,.5,.08,T("#8E6242"),-3.4,.8,-2.45));for(let t=0;t<3;t++)Oa(n,-6+t*6,-4,1,!!e.dusk);n.add(new pe("#E9EEFF","#B08A6A",1)),n.add(ze(e.dusk?"#FFB080":"#FFD29A",e.dusk?2.2:3,[-10,12,8],14,50))},plaza:(n,e)=>{ir(n,{seed:e.seed||2}),Qi(n,"",60,60,ou("#B49F8C",24,24)).position.set(0,.01,-10)},granja:(n,e)=>{n.fog=new Ee("#F2D8B8",.012),Je(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),Qi(n,"#8AAA58");let t=new ie;t.add(M(6,4,5,T("#B5402E"),0,2,0));let i=new H(new Ye(.01,4.4,2.2,4),T("#5A3A2A"));i.rotation.y=Math.PI/4,i.scale.z=.8,i.position.y=5.1,t.add(i),t.add(M(2,2.6,.1,T("#F4F0E4"),0,1.3,2.51)),t.position.set(-4,0,-12),n.add(t);for(let s=0;s<16;s++)n.add(M(.1,1,.1,T("#C9A06A"),-10+s*1.3,.5,-4));n.add(M(20,.08,.06,T("#C9A06A"),0,.9,-4)),n.add(M(20,.08,.06,T("#C9A06A"),0,.5,-4));for(let s=0;s<6;s++)dt(n,6+s*3,-16-s%2*3,1.6,void 0,s);D0(n)},sabana:(n,e)=>{n.fog=new Ee("#F2C890",.01),Je(n,-300,900,300,[[0,"#E89A5A"],[.6,"#F6C888"],[1,"#FFE8B8"]]);let t=Ue("#FFF0C0",40,.9);t.position.set(-30,20,-200),t.material.fog=!1,n.add(t),Qi(n,"#C8A858");for(let i=0;i<6;i++){let s=new ie;s.add(M(.3,3,.3,T("#5A3A22"),0,1.5,0));let o=new H(new Ye(2.6,2.2,.6,12),T("#6E8A40"));o.position.y=3.2,s.add(o),s.position.set(-20+i*9,0,-14-i%3*8),n.add(s)}n.add(new pe("#FFE8C8","#8A6A3A",1)),n.add(ze("#FFD8A0",3,[-20,14,-10],30,90))},pradera:(n,e)=>{n.fog=new Ee("#F2E2C0",.012),Je(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#F6E8C8"]]),Qi(n,"#B8B070");for(let t=0;t<14;t++){let i=new H(new ot(.55,16,10,0,Math.PI*2,0,Math.PI/2),T("#A88A5A"));i.scale.y=.4,i.position.set(-8+t%7*2.6,0,-1-Math.floor(t/7)*4-t%3),n.add(i)}D0(n)},mar:(n,e)=>{JE(n,e.deep?"#04182E":"#0A3A5A"),n.fog=new Ee(e.deep?"#06223E":"#0E4A6A",e.deep?.04:.06);let t=Qi(n,"#C8B48A");if(t.position.y=-3,!e.deep){let s=ue(5);for(let o=0;o<30;o++){let r=new H(new qt(.2+s()*.3,.8+s()*1.4,7),T(["#E8667F","#F2A766","#B47AFF","#36AEA2"][o%4]));r.position.set((s()-.5)*14,-2.6,-2-s()*12),n.add(r)}}for(let s=0;s<7;s++){let o=Ci(1.6,16,"#BFEFFF",e.deep?.05:.12);o.position.set(-6+s*2,5,-6),o.rotation.set(0,0,.25),n.add(o)}let i=[];for(let s=0;s<60;s++){let o=Ue("#DFF8FF",.08,.7);n.add(o),i.push(o)}n.userData.bub=i,n.add(new pe("#9FE0FF","#2A4A5A",e.deep?.5:1)),n.add(ze("#BFEFFF",e.deep?.6:1.4,[0,20,4],14,40))},lab:(n,e)=>{n.fog=new Ee("#162238",.04),n.add(Rn(16,20,"#2A3348","#232B3E",6)),n.add(M(16,6,.3,T("#2E3A52"),0,3,-3.2));for(let o=0;o<4;o++){let r=ut(.6,3,"#9FC8FF",1.4);r.rotation.x=Math.PI/2,r.position.set(-3+o*2,4.2,-1),n.add(r)}let t=ut(2.6,1.4,"#7FD08A",.5);t.position.set(0,2.8,-3.03),n.add(t);let i=fe(520,280,o=>{o.fillStyle="#0A1A12",o.fillRect(0,0,520,280),o.strokeStyle="#7FD08A",o.lineWidth=4,o.beginPath();for(let r=0;r<520;r++)o.lineTo(r,140+Math.sin(r*.08)*40*Math.sin(r*.013));o.stroke()}),s=new H(new ce(2.5,1.3),new Xe({map:i}));s.position.set(0,2.8,-3.02),n.add(s),n.add(new pe("#6E86C8","#101420",.8)),n.add(ze("#BFD4FF",1.4,[3,6,5],8,30))},hall:(n,e)=>{n.fog=new Ee("#1E2236",.02),Qi(n,"#2F4A7A"),n.add(M(30,10,.3,T("#E8E2D2"),0,5,-8));let t=fe(512,512,o=>{o.clearRect(0,0,512,512),o.strokeStyle="#4A86C7",o.lineWidth=16,o.beginPath(),o.arc(256,256,200,0,7),o.stroke();for(let r=1;r<4;r++)o.beginPath(),o.arc(256,256,r*55,0,7),o.stroke();o.beginPath(),o.moveTo(56,256),o.lineTo(456,256),o.moveTo(256,56),o.lineTo(256,456),o.stroke()}),i=we(t,4,4);i.position.set(0,6,-7.8),n.add(i);let s=new H(new Yt(4,.35,10,48),T("#8E6242"));s.rotation.x=Math.PI/2,s.position.set(0,.8,-1),n.add(s);for(let o=0;o<8;o++){let r=new Oe("#FFE8C0",5,10,1.6);r.position.set(-6+o*1.8,6,0),n.add(r)}n.add(new pe("#E8E8FF","#3A3A50",.9)),n.add(ze("#FFF0D8",1.6,[4,10,8],12,40))},super:(n,e)=>{n.fog=new Ee("#E6E2D6",.03),n.add(Rn(9,40));for(let i of[-1,1]){n.add(M(.7,4.2,30,T("#8F96A3"),i*3.6,2.1,-10));for(let s=0;s<4;s++)n.add(M(1.2,.05,30,T("#DDE0E4"),i*3,.5+s*.9,-10))}let t=ue(3);for(let i=0;i<160;i++){let s=i%2?1:-1;t()<.55||n.add(M(.3,.3,.4,T(["#3F8A52","#6E9A50","#E8843E","#C64236","#F2C14E"][i%5]),s*3,.7+Math.floor(t()*4)*.9,-i*.18))}for(let i=0;i<6;i++){let s=ut(1,2.6,"#FFF6DE",1.6);s.rotation.x=Math.PI/2,s.position.set(0,4.6,2-i*5),n.add(s)}n.add(new pe("#FFFFFF","#B9B3A6",1)),n.add(ze("#FFF6E0",.8,[1,8,6],10,30))},zoo:(n,e)=>{se.parque(n,{});for(let t=0;t<12;t++)n.add(M(.08,1.4,.08,T("#3A3A40",{metalness:.5}),-4+t*.7,.7,1.2));n.add(M(8,.08,.08,T("#3A3A40"),0,1.35,1.2))},noite:(n,e)=>{nr(n,{night:!0,wall:"#3A3050"})},ruina:(n,e)=>{n.fog=new Ee("#8A8070",.03),Je(n,-100,400,160,[[0,"#7A8A9A"],[1,"#C8C0B0"]]),Qi(n,"#8A8070");let t=ue(8);for(let i=0;i<40;i++){let s=M(.4+t()*1.6,.3+t()*1,.4+t()*1.4,T(["#9A9088","#8A8078","#B0A898"][i%3]),(t()-.5)*10,.3,-1-t()*8);s.rotation.set(t(),t()*3,t()*.4),n.add(s)}D0(n,.8)}};function JE(n,e){n.background=new te(e)}function KE(n,e={}){let t=F0({outfit:e.outfit||"hero",hair:e.hair,hairc:e.hairc,lash:!!e.lash,glasses:e.glasses,glow:e.glow??.14});return t.place(e.x||0,e.z||0,e.y||0,e.s||1),t.tint(e.tint||"#FFF0DC"),n.add(t.root),t}var QE=(n,e,t)=>{if(!n)return t;let i=t;for(let[s,o]of n)e>=s&&(i=o);return i};function hu(n,e,t){let i=$d(n,e,t.bg||"#F1C39A",t.fov||32),s=i.scene;(se[t.amb]||(()=>{}))(s,t.ambo||{});let o=(t.atores||[]).map(a=>{let l=a.tipo==="humano"?KE(s,a):(()=>{let c=cu(a.tipo,a);return c.place(a.x||0,a.z||0,a.y||0,a.s||1),s.add(c.root),c})();return{a,k:l}}),r=t.extra?t.extra(s,i,o.map(a=>a.k)):null;return i.update=(a,l)=>{P0.value=a;let c=i.camera,h=s.userData.bub;h&&h.forEach((g,E)=>g.position.set(-4+E%12*.7,-2.5+(l*.5+E*.13)%7,-2-E%5*1.5));let d=Ua(t.cam.map(([g,E])=>[g,E]),l),u=Ua(t.cam.map(([g,,E])=>[g,E]),l);Jd(c,d,u,0);for(let{a:g,k:E}of o){if(g.move){let f=g.move(l);E.root.position.set(f[0],f[1],f[2])}E.face(c),E.eye(QE(g.eyes,l,g.tipo==="humano"?"look":"open"));let m=(g.talk||[]).some(([f,A])=>l>=f&&l<A);g.tipo==="humano"?g.pose?g.pose(E,l):E.pose({armL:[12,8],armR:[m?50+Math.sin(l*8)*15:12,m?30:8],bob:m?Math.abs(Math.sin(l*8))*.015:0}):(E.talk(l,m),g.pose&&g.pose(E,l))}return s.userData.tick&&s.userData.tick(l,a,c),r&&r.update&&r.update(l,a,c),{focus:t.f?Ua(t.f,l):5,range:t.range??2.4,blur:t.blur??12,bloom:.3,bloomT:.92,vig:.45,exposure:1.02,...t.look||{},...t.lookFn?t.lookFn(l):{}}},i}function du(n,e,t,i="#E8667F"){n.add(M(2.2,.45,3,T("#6B4A33"),e,.25,t)),n.add(M(2.1,.3,2.8,T("#F3EEE4"),e,.6,t)),n.add(M(2.18,.2,1.9,T(i,{roughness:.9}),e,.8,t+.5)),n.add(M(2.2,1.3,.16,T("#5A3C28"),e,.9,t-1.55)),n.add(M(.8,.2,.45,T("#FFFFFF"),e-.5,.82,t-1.1)),n.add(M(.8,.2,.45,T("#F6E6C8"),e+.5,.82,t-1.1))}function uu(n,e=Math.PI/2){n.root.rotation.z=e}function fu(n,e={}){let{w:t=640,h:i=400,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64,font:a="800",tail:l="left"}=e;return fe(t,i,c=>{c.clearRect(0,0,t,i),c.fillStyle=s,c.strokeStyle="#2A2A34",c.lineWidth=8,c.beginPath(),c.ellipse(t/2,i*.42,t*.46,i*.37,0,0,7),c.fill(),c.stroke();let h=l==="left"?t*.3:t*.7;for(let[u,p,g]of[[h,i*.86,20],[h+(l==="left"?-40:40),i*.96,11]])c.beginPath(),c.arc(u,p,g,0,7),c.fill(),c.stroke();c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.font=`${a} ${r}px Inter`;let d=Array.isArray(n)?n:[n];d.forEach((u,p)=>c.fillText(u,t/2,i*.42+(p-(d.length-1)/2)*r*1.15))})}function pu(n,e={}){let{w:t=640,h:i=300,size:s=66}=e;return fe(t,i,o=>{o.clearRect(0,0,t,i),o.fillStyle="#FFFFFF",o.strokeStyle="#2A2A34",o.lineWidth=8,o.beginPath(),o.roundRect(10,10,t-20,i*.72,40),o.fill(),o.stroke(),o.beginPath(),o.moveTo(t*.3,i*.72+6),o.lineTo(t*.26,i*.98),o.lineTo(t*.42,i*.72+6),o.fill(),o.stroke(),o.fillStyle="#2A2A34",o.font=`800 ${s}px Inter`,o.textAlign="center",o.textBaseline="middle";let r=Array.isArray(n)?n:[n];r.forEach((a,l)=>o.fillText(a,t/2,i*.38+(l-(r.length-1)/2)*s*1.15))})}function Va(n,e="#F2C14E",t=140,i=256,s=200){return fe(i,s,o=>{o.clearRect(0,0,i,s),o.font=`900 ${t}px Fraunces`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=12,o.strokeStyle="#2A2A34",o.strokeText(n,i/2,s/2),o.fillStyle=e,o.fillText(n,i/2,s/2)})}var Wa=[0,5.57,9.71,20.87,24.53,38.65,41.83,47.27,57.61,63.53,73.53,76.21,80.15,87.75,97.03,104.25,111.65,120.45,133.29,137.83,144.81,148.09,152.41,163.25,172.39,176.25,189.45,196.23,205.71,217.65,221.29,230.23,241.59,251.87,255.01,261.77,265.67,271.01,283.15,292.31,297.85,303.27,312.73,320.75,328.13,331.09,341.97,351.81,359.27,372.83,376.53,384.31,395.15,404.19,409.95,415.49,420.01,430.35,438.91,443.07,446.57,458.49,467.89,478.35,484.71,496.63,502.73,511.47,522.57,527.45,532.45,541.57,548.09,550.89,559.55,566.45,573.57,582.85,589.73,596.15,601.25,611.39,619.27,632.07,640.53],jE=[["que",0],["pasaria",.1],["si",.56],["tu",.72],["crush",.86],["te",1.16],["escribiera",1.32],["a",1.74],["las",1.86],["tres",2],["de",2.2],["la",2.32],["madrugada",2.4],["y",3.42],["no",3.52],["para",3.66],["decirte",3.82],["hola",4.36],["para",5.72],["decirte",5.72],["ven",6.78],["a",6.92],["mi",7.06],["casa",7.16],["ahora",8],["son",9.86],["las",10.12],["dos",10.28],["y",10.48],["cuarenta",10.68],["y",11],["siete",11.06],["tu",11.86],["estas",11.9],["despierto",12.14],["mirando",13.2],["el",13.62],["techo",13.78],["como",14.62],["siempre",14.86],["pensando",16.7],["en",17.26],["una",17.38],["conversacion",17.5],["de",18.08],["hace",18.24],["tres",18.4],["anos",18.68],["en",19.02],["la",19.24],["que",19.3],["dijiste",19.38],["algo",19.72],["raro",19.96],["y",21.02],["de",21.48],["repente",22.08],["el",22.9],["movil",23],["vibra",23.36],["es",24.68],["ella",24.98],["tu",25.24],["crush",25.94],["la",27.32],["chica",27.42],["de",27.7],["la",27.84],["clase",27.94],["de",28.2],["estadistica",28.42],["la",31.44],["que",32.04],["se",34.54],["sienta",34.66],["dos",34.96],["filas",35.14],["delante",35.42],["y",35.84],["siempre",36.34],["lleva",36.64],["una",36.94],["sudadera",37.1],["amarilla",37.58],["el",38.8],["mensaje",38.98],["dice",39.34],["estas",40.42],["despierto",40.7],["tu",41.98],["miras",42.18],["la",42.46],["pantalla",42.58],["tu",43.5],["corazon",43.56],["hace",43.84],["cosas",44.1],["que",44.36],["no",44.64],["deberia",44.78],["hacer",45.12],["un",45.32],["corazon",45.48],["sano",45.74],["escribes",47.42],["si",48.02],["lo",49.5],["borras",49.72],["escribes",51.2],["hola",52.42],["lo",52.84],["borras",52.94],["escribes",53.98],["si",54.78],["que",55.44],["pasa",55.5],["lo",56.32],["borras",56.42],["tambien",56.7],["al",57.76],["final",57.9],["mandas",58.18],["un",58.72],["simple",58.88],["si",59.61],["y",59.94],["te",60.66],["quedas",60.8],["mirando",61.12],["los",61.56],["tres",61.78],["puntitos",61.96],["llega",63.68],["otro",64.48],["mensaje",64.74],["ven",65.96],["a",66.58],["mi",66.7],["casa",66.78],["ahora",67.6],["trae",69.66],["una",70.46],["manta",70.66],["y",71.92],["no",72.2],["preguntes",72.32],["capitulo",73.68],["uno",74.1],["el",75.06],["mensaje",75.14],["te",76.36],["sientas",76.48],["en",76.78],["la",76.88],["cama",76.98],["una",77.7],["manta",77.86],["para",78.72],["que",78.88],["quiere",79.04],["una",79.26],["manta",79.42],["le",80.3],["ha",80.42],["pasado",80.52],["algo",80.74],["se",81.84],["le",82.04],["ha",82.16],["roto",82.24],["la",82.48],["calefaccion",82.64],["es",84.06],["una",84.54],["broma",84.68],["le",85.46],["han",85.6],["robado",85.76],["el",86.12],["movil",86.26],["le",87.9],["escribes",88.16],["estas",89.1],["bien",89.4],["y",90.3],["ella",90.48],["contesta",90.7],["si",91.7],["pero",92.42],["tienes",92.6],["que",92.86],["venir",93.04],["antes",93.22],["de",93.56],["las",93.7],["tres",93.86],["y",94],["media",94.16],["si",95.26],["no",95.6],["te",95.84],["lo",95.9],["pierdes",96.02],["perderte",97.18],["que",97.6],["ella",98.36],["ya",98.6],["no",99.3],["contesta",99.42],["solo",100.36],["te",100.6],["manda",100.8],["su",101.06],["ubicacion",101.26],["doce",102.4],["minutos",102.66],["andando",102.98],["y",104.4],["aqui",104.56],["viene",104.78],["lo",105.1],["curioso",105.3],["a",106.5],["las",106.78],["tres",107.42],["de",107.62],["la",107.76],["madrugada",107.84],["tu",108.74],["cerebro",108.8],["no",109.22],["funciona",109.4],["igual",109.82],["que",110.18],["a",110.42],["mediodia",110.54],["en",111.8],["dos",112.27],["mil",112.53],["veintidos",112.8],["un",113.06],["grupo",113.22],["de",113.36],["investigadores",113.54],["de",114.12],["estados",114.28],["unidos",114.5],["con",115.28],["andrew",115.38],["tubbs",115.64],["y",116.1],["elizabeth",116.26],["klerman",116.52],["publico",117.38],["una",117.76],["idea",117.88],["llamada",118.08],["la",118.5],["mente",118.64],["despues",118.88],["de",119.48],["medianoche",119.64],["segun",120.6],["esa",120.98],["idea",121.16],["cuando",121.82],["estamos",121.96],["despiertos",122.26],["de",122.82],["madrugada",122.94],["la",123.72],["parte",123.82],["del",124.06],["cerebro",124.28],["que",124.68],["frena",124.84],["los",125.12],["impulsos",125.26],["trabaja",125.76],["peor",126.22],["lo",126.94],["vemos",127.1],["todo",127.3],["mas",127.7],["intenso",128.02],["mas",129],["dramatico",129.3],["y",130.22],["tomamos",130.4],["decisiones",130.72],["que",131.42],["a",131.54],["la",131.6],["luz",131.64],["del",131.84],["dia",131.96],["no",132.16],["tomariamos",132.32],["ellos",133.44],["mismos",133.96],["dicen",134.22],["que",134.94],["todavia",135.16],["es",135.56],["una",136],["hipotesis",136.14],["que",136.68],["hay",136.9],["que",137.04],["comprobar",137.16],["pero",137.98],["tu",138.26],["ahora",138.84],["mismo",139.04],["eres",139.72],["la",139.9],["prueba",140.08],["viviente",140.28],["porque",141.2],["en",141.42],["vez",141.62],["de",141.72],["dormirte",141.88],["te",142.74],["estas",142.82],["poniendo",143.04],["los",143.44],["zapatos",143.62],["capitulo",144.96],["dos",146.07],["el",146.72],["camino",146.8],["sales",148.24],["de",148.56],["casa",148.76],["como",148.96],["un",149.28],["ladron",149.44],["abres",150.28],["la",150.56],["puerta",150.72],["despacito",151.42],["tu",152.56],["perro",152.64],["te",152.96],["mira",153.08],["desde",153.24],["el",153.42],["sofa",153.62],["con",153.92],["cara",154.14],["de",154.34],["a",154.54],["donde",155.02],["vas",155.14],["a",155.4],["estas",155.52],["horas",155.66],["le",156.48],["pones",156.6],["un",156.84],["dedo",157.06],["en",157.32],["los",157.38],["labios",157.5],["el",158.5],["bosteza",159.74],["no",160.36],["va",160.62],["a",160.78],["decir",160.9],["nada",161.12],["es",161.98],["un",162.1],["buen",162.22],["perro",162.34],["la",163.4],["calle",164.02],["esta",164.32],["vacia",164.56],["completamente",165.52],["vacia",166.14],["las",168.26],["farolas",168.88],["hacen",169.22],["un",169.54],["zumbido",169.7],["que",170.1],["de",170.39],["dia",170.49],["nunca",170.6],["oyes",170.84],["un",172.54],["gato",172.78],["te",172.98],["mira",173.16],["desde",173.32],["un",173.5],["contenedor",173.72],["como",174.28],["si",174.52],["fueras",174.72],["tu",175.04],["el",175.22],["raro",175.34],["pasas",176.4],["por",176.68],["delante",176.82],["de",177.2],["la",177.32],["panaderia",177.42],["ya",178.52],["hay",179.14],["luz",179.36],["dentro",179.52],["el",180.42],["panadero",180.54],["te",181.02],["ve",181.26],["con",181.4],["tu",181.84],["manta",182.04],["debajo",182.36],["del",182.8],["brazo",183],["y",183.46],["levanta",183.78],["una",184.28],["ceja",184.44],["tu",185.32],["le",185.4],["saludas",185.52],["con",185.9],["la",186.04],["mano",186.16],["como",186.42],["si",186.64],["fuera",186.78],["lo",186.98],["mas",187.12],["normal",187.28],["del",187.54],["mundo",187.74],["tu",189.6],["corazon",189.82],["va",190.14],["a",190.4],["mil",190.52],["y",191.74],["no",191.96],["sabes",192.14],["si",192.52],["es",192.82],["por",193],["el",193.14],["frio",193.26],["por",194],["la",194.08],["oscuridad",194.22],["o",194.78],["por",195.2],["ella",195.4],["y",196.38],["eso",196.56],["tambien",196.86],["tiene",197.4],["ciencia",197.74],["en",199.14],["mil",199.57],["novecientos",199.85],["setenta",200.14],["y",200.43],["cuatro",200.71],["los",201],["psicologos",201.14],["donald",201.66],["dutton",201.94],["y",202.42],["arthur",202.72],["aron",203.04],["hicieron",203.46],["un",203.94],["experimento",204.12],["en",204.82],["canada",204.98],["pusieron",205.86],["a",206.22],["una",206.4],["chica",206.52],["en",206.86],["medio",207],["de",207.18],["un",207.36],["puente",207.44],["colgante",207.64],["muy",208.46],["alto",208.66],["que",209.3],["se",209.38],["movia",209.52],["con",209.8],["el",209.96],["viento",210.08],["la",210.88],["chica",211.02],["paraba",211.24],["a",211.62],["los",211.74],["hombres",211.86],["que",212.08],["cruzaban",212.28],["les",213.1],["hacia",213.22],["una",213.48],["encuesta",213.64],["y",214.02],["al",214.5],["final",214.6],["les",214.8],["daba",215.04],["su",215.22],["numero",215.44],["de",215.7],["telefono",215.86],["luego",217.8],["hicieron",218.1],["lo",218.54],["mismo",218.68],["en",218.92],["un",219.12],["puente",219.24],["de",219.46],["madera",219.6],["bajito",219.9],["y",220.32],["firme",220.44],["el",221.44],["resultado",221.68],["de",222.64],["los",222.84],["que",222.96],["cruzaron",223.1],["el",223.5],["puente",223.7],["que",224],["daba",224.14],["miedo",224.32],["la",225.02],["llamaron",225.22],["la",225.68],["mitad",226.1],["del",226.88],["puente",227.14],["seguro",227.65],["solo",227.88],["uno",228.16],["de",228.4],["cada",228.56],["ocho",228.74],["dutton",230.38],["y",230.9],["aron",231],["pensaron",231.26],["que",232.02],["los",232.18],["hombres",232.34],["confundian",232.56],["los",233.16],["nervios",233.3],["del",233.64],["puente",233.8],["con",234.08],["atraccion",234.28],["el",235.3],["corazon",235.42],["acelerado",235.72],["las",236.82],["manos",236.96],["sudadas",237.2],["y",238.26],["el",238.48],["cerebro",238.62],["dice",238.94],["debe",239.86],["de",240.06],["ser",240.28],["por",240.56],["ella",240.78],["asi",241.74],["que",242.08],["tu",242.26],["caminando",242.86],["a",243.28],["las",243.36],["tres",243.54],["de",243.72],["la",243.88],["madrugada",243.98],["por",244.46],["una",244.68],["calle",244.84],["vacia",245.06],["eres",245.7],["como",245.92],["un",246.24],["hombre",246.46],["en",246.72],["un",246.9],["puente",247],["colgante",247.26],["solo",248.26],["que",248.56],["tu",248.76],["puente",248.88],["es",249.16],["una",249.34],["calle",249.48],["oscura",249.7],["con",250.1],["un",250.28],["gato",250.4],["juzgandote",250.62],["capitulo",252.02],["tres",253.05],["la",253.58],["puerta",253.66],["llegas",255.16],["a",255.62],["su",255.74],["edificio",255.86],["tres",256.97],["y",257.5],["diecinueve",258.46],["le",258.98],["escribes",259.18],["estoy",260.14],["abajo",260.42],["la",261.92],["puerta",262.16],["del",262.4],["portal",262.64],["se",262.94],["abre",263.18],["sola",263.38],["con",264.22],["un",264.44],["zumbido",264.58],["subes",265.82],["las",266.18],["escaleras",266.34],["tercer",267.5],["piso",267.82],["la",268.86],["puerta",269],["de",269.28],["su",269.44],["casa",269.56],["esta",269.82],["entreabierta",270.12],["y",271.16],["ahi",271.34],["esta",271.52],["ella",271.82],["en",272.6],["pijama",272.8],["con",273.98],["calcetines",274.68],["de",275.32],["colores",275.56],["diferentes",275.92],["con",276.96],["una",277.28],["linterna",277.48],["en",278.06],["la",278.2],["frente",278.3],["y",278.6],["con",279.26],["la",279.44],["sudadera",279.56],["amarilla",280.14],["puesta",280.7],["encima",281.38],["del",281.86],["pijama",282.08],["te",283.3],["mira",283.54],["sonrie",284.48],["y",285.02],["te",285.5],["dice",285.71],["en",285.81],["voz",285.9],["muy",286.12],["bajita",286.36],["no",287.26],["hagas",287.36],["ruido",287.58],["mi",288.32],["abuela",288.54],["duerme",288.78],["y",289.18],["tiene",289.88],["el",290.22],["oido",290.4],["de",290.66],["un",290.86],["murcielago",291],["tu",292.46],["asientes",292.62],["no",293.98],["sabes",294.62],["que",294.9],["esta",295.06],["pasando",295.2],["pero",296.16],["asientes",296.86],["te",298],["coge",298.44],["de",298.76],["la",298.84],["mano",298.96],["su",299.58],["mano",299.82],["esta",300.04],["fria",300.22],["la",300.98],["tuya",301.1],["esta",301.44],["sudando",301.62],["te",303.42],["lleva",303.58],["por",303.76],["un",303.98],["pasillo",304.08],["a",304.52],["oscuras",304.68],["pasais",305.92],["por",306.82],["delante",306.98],["de",307.34],["una",307.52],["puerta",307.66],["cerrada",307.86],["desde",309.16],["dentro",309.72],["se",310.1],["oye",310.36],["a",310.56],["la",310.68],["abuela",310.74],["roncar",310.9],["como",311.28],["un",311.56],["tractor",311.76],["llegais",312.88],["a",313.24],["la",313.38],["cocina",313.46],["ella",314.46],["abre",315.02],["la",315.36],["ventana",315.48],["fuera",316.42],["hay",316.66],["una",316.78],["escalera",316.9],["de",317.26],["metal",317.4],["y",318.42],["ella",318.7],["te",318.94],["dice",319.1],["sube",319.86],["tu",320.9],["miras",321.04],["la",321.32],["escalera",321.44],["miras",322.54],["la",323.1],["oscuridad",323.22],["la",324.24],["miras",324.38],["a",324.74],["ella",324.86],["y",325.52],["piensas",325.68],["otro",326.16],["puente",326.68],["colgante",327.08],["capitulo",328.28],["cuatro",329.34],["la",329.88],["azotea",330.12],["subes",331.24],["arriba",333.42],["en",333.88],["la",334.04],["azotea",334.18],["hay",334.98],["dos",335.16],["cojines",335.34],["un",336.1],["termo",336.24],["y",336.6],["un",336.74],["paquete",336.86],["de",337.2],["galletas",337.34],["y",338.28],["un",338.52],["cielo",338.7],["enorme",338.96],["negro",339.76],["lleno",340.5],["de",340.72],["estrellas",340.82],["ella",342.12],["extiende",342.3],["tu",342.7],["manta",342.99],["en",343.08],["el",343.24],["suelo",343.34],["se",344.14],["tumba",344.3],["da",345.28],["dos",345.42],["golpecitos",345.64],["al",346.2],["lado",346.38],["tu",347.2],["te",347.74],["tumbas",347.92],["a",348.26],["su",348.46],["lado",348.5],["hace",349.34],["un",349.52],["frio",349.72],["que",349.98],["te",350.14],["muerde",350.26],["las",350.64],["orejas",350.8],["y",351.96],["por",352.22],["fin",352.4],["le",352.7],["preguntas",352.86],["que",353.84],["hacemos",354.4],["aqui",354.76],["ella",355.84],["senala",356.08],["el",356.5],["cielo",356.66],["y",356.86],["dice",357.16],["espera",358.08],["y",359.42],["justo",359.7],["en",360],["ese",360.2],["momento",360.34],["una",361.14],["raya",361.36],["de",361.68],["luz",361.82],["cruza",362],["el",362.44],["cielo",362.62],["rapida",363.4],["brillante",364.28],["y",366.36],["desaparece",366.74],["luego",368.84],["otra",369.6],["y",370.74],["otra",370.78],["capitulo",372.98],["cinco",374.45],["las",375.14],["geminidas",375.26],["son",376.68],["las",377.46],["geminidas",377.62],["te",378.76],["explica",378.94],["ella",379.36],["la",380.2],["mejor",380.32],["lluvia",380.66],["de",381.14],["estrellas",381.26],["del",381.76],["ano",381.9],["pasa",382.16],["cada",382.94],["diciembre",383.26],["y",384.46],["te",384.8],["cuenta",384.9],["que",385.12],["casi",385.38],["todas",385.58],["las",385.88],["lluvias",386.16],["de",386.52],["estrellas",386.68],["vienen",387.22],["de",387.6],["cometas",387.82],["pero",388.62],["las",388.9],["geminidas",389.12],["no",389.56],["vienen",390.82],["de",391.36],["un",391.56],["asteroide",391.66],["se",392.9],["llama",393.28],["faeton",393.66],["faeton",395.3],["va",395.86],["dejando",396.06],["un",396.48],["rastro",396.66],["de",397.1],["polvo",397.2],["por",397.52],["el",397.7],["espacio",397.82],["y",398.74],["cada",398.92],["diciembre",399.16],["la",400.06],["tierra",400.3],["pasa",400.56],["por",400.98],["ese",401.22],["polvo",401.4],["y",401.8],["el",402.16],["polvo",402.3],["se",402.58],["quema",402.78],["en",403.06],["el",403.24],["cielo",403.4],["segun",404.34],["la",404.7],["sociedad",404.82],["americana",405.06],["de",405.64],["meteoros",405.8],["en",406.78],["un",406.9],["cielo",407.02],["oscuro",407.16],["se",407.6],["pueden",407.76],["ver",408],["hasta",408.2],["ciento",408.55],["cincuenta",408.71],["por",408.86],["hora",409.42],["y",410.1],["segun",410.24],["la",410.44],["nasa",410.62],["la",411.32],["mejor",411.4],["hora",411.68],["para",411.84],["verlas",412.04],["es",412.46],["alrededor",412.84],["de",413.18],["las",413.48],["tres",413.66],["de",413.86],["la",414.02],["madrugada",414.1],["por",415.64],["eso",416.1],["a",416.3],["las",416.42],["tres",416.56],["por",417.28],["eso",417.44],["una",417.64],["manta",417.78],["por",418.54],["eso",418.7],["no",418.84],["preguntes",418.94],["y",420.16],["entonces",420.3],["le",421.04],["preguntas",421.18],["lo",421.54],["que",421.8],["de",421.9],["verdad",422.02],["quieres",422.3],["saber",422.58],["y",423.54],["por",423.62],["que",423.78],["me",423.9],["has",424.02],["llamado",424.08],["a",424.26],["mi",424.46],["ella",425.34],["se",425.58],["queda",425.8],["callada",426.04],["un",426.48],["momento",426.68],["mira",429.28],["el",429.56],["cielo",429.74],["y",430.5],["dice",430.5],["porque",431.88],["en",432.18],["clase",432.34],["de",432.5],["estadistica",432.66],["dijiste",433.18],["que",433.58],["nunca",433.76],["habias",433.98],["visto",434.38],["una",434.62],["estrella",434.78],["fugaz",435.06],["y",435.48],["me",436.06],["parecio",436.16],["lo",436.6],["mas",436.78],["triste",437.04],["que",437.28],["habia",437.54],["oido",437.76],["en",438.02],["mi",438.14],["vida",438.22],["tu",439.06],["no",439.32],["recuerdas",439.44],["haber",439.9],["dicho",440.08],["eso",440.38],["pero",441.14],["ella",441.34],["si",441.58],["lo",441.82],["recuerda",441.94],["capitulo",443.22],["seis",443.66],["las",444.54],["preguntas",444.8],["pasais",446.72],["la",447.32],["siguiente",447.46],["hora",447.7],["contando",448.12],["estrellas",448.58],["fugaces",449],["ella",450.52],["cuenta",450.74],["treinta",452.03],["y",452.38],["siete",452.73],["tu",453.08],["cuentas",453.22],["treinta",453.89],["y",454.23],["dos",454.56],["ella",454.9],["dice",455.24],["que",455.5],["tu",455.66],["parpadeas",455.84],["demasiado",456.32],["compartis",458.64],["galletas",459.22],["compartis",460.44],["el",461.02],["termo",461.16],["es",462.32],["chocolate",462.9],["caliente",463.28],["con",464.44],["un",464.66],["poco",464.8],["de",465.04],["canela",465.26],["y",468.04],["luego",468.28],["ella",468.98],["saca",469.24],["el",469.6],["movil",469.72],["y",469.98],["dice",470.1],["vamos",470.86],["a",471.12],["jugar",471.3],["a",471.48],["una",471.64],["cosa",471.76],["son",472.54],["preguntas",472.78],["las",474.44],["invento",474.66],["un",475.14],["psicologo",475.28],["y",476.48],["tiene",476.68],["razon",476.9],["en",478.5],["mil",478.96],["novecientos",479.22],["noventa",479.48],["y",479.74],["siete",480],["arthur",480.26],["aron",480.68],["el",481.46],["mismo",481.54],["del",481.76],["puente",481.94],["colgante",482.18],["publico",482.96],["un",483.36],["estudio",483.46],["con",483.74],["su",483.98],["equipo",484.1],["ponian",484.86],["a",485.18],["dos",485.34],["desconocidos",485.44],["a",486],["hacerse",486],["treinta",486.63],["y",486.76],["seis",486.89],["preguntas",487.02],["cada",488.08],["vez",488.28],["mas",488.48],["personales",488.68],["y",489.64],["las",489.86],["parejas",490.02],["que",490.38],["se",490.56],["hacian",490.7],["esas",490.96],["preguntas",491.16],["terminaban",491.56],["sintiendose",492.24],["mucho",492.86],["mas",493.16],["cercanas",493.38],["que",493.78],["las",493.98],["que",494.12],["solo",494.24],["hablaban",494.46],["de",494.84],["cosas",495],["superficiales",495.24],["aron",496.78],["dijo",497.08],["despues",497.28],["que",497.7],["las",497.88],["preguntas",498.04],["no",498.4],["eran",498.78],["para",498.98],["enamorarse",499.22],["eran",500.78],["para",501.36],["crear",501.54],["cercania",501.84],["pero",502.88],["bueno",503.16],["a",504.62],["las",505],["cuatro",505.23],["de",505.34],["la",505.54],["madrugada",505.6],["en",506.08],["una",506.6],["azotea",506.78],["bajo",507.68],["una",507.92],["lluvia",508.12],["de",508.5],["estrellas",508.64],["la",509.74],["linea",509.92],["es",510.16],["muy",510.44],["fina",510.6],["ella",511.62],["te",511.86],["pregunta",512.04],["como",513.02],["seria",513.16],["tu",513.46],["dia",513.6],["perfecto",513.78],["tu",515.02],["piensas",515.18],["un",515.62],["momento",515.78],["y",517.12],["casi",517.18],["dices",517.96],["este",518.68],["pero",519.72],["en",519.92],["vez",520.06],["de",520.16],["eso",520.28],["dices",520.46],["uno",521.18],["con",521.4],["galletas",521.64],["y",522.72],["ella",522.94],["se",523.16],["rie",523.32],["tan",523.56],["fuerte",523.72],["que",523.98],["tiene",524.26],["que",524.54],["taparse",524.68],["la",525.12],["boca",525.28],["para",525.52],["no",525.82],["despertar",525.96],["a",526.44],["la",526.56],["abuela",526.64],["luego",527.6],["te",527.92],["toca",528.14],["a",528.36],["ti",528.56],["y",528.66],["le",529.24],["preguntas",529.32],["que",530.36],["es",530.52],["lo",530.74],["que",530.88],["mas",530.98],["te",531.2],["da",531.36],["miedo",531.48],["ella",532.6],["tarda",532.86],["en",533.16],["contestar",533.28],["y",534.26],["al",534.42],["final",534.96],["dice",535.14],["que",535.46],["la",536.12],["gente",536.22],["se",536.44],["vaya",536.62],["por",537.24],["eso",537.48],["cuento",537.74],["estrellas",538.22],["porque",539.24],["siempre",539.54],["vuelven",539.88],["cada",540.24],["diciembre",540.5],["y",541.72],["tu",541.88],["no",542.06],["sabes",542.2],["que",542.5],["decir",542.72],["asi",544.16],["que",544.38],["no",544.58],["dices",544.7],["nada",544.94],["solo",545.76],["le",545.94],["das",546.12],["tu",546.3],["mitad",546.52],["de",546.84],["la",547.02],["manta",547.14],["capitulo",548.24],["siete",549.15],["el",549.6],["amanecer",549.72],["sin",551.04],["daros",551.22],["cuenta",551.52],["el",552.24],["cielo",552.38],["empieza",552.6],["a",552.98],["ponerse",553.16],["azul",553.62],["luego",554.4],["naranja",554.7],["las",555.72],["estrellas",555.84],["se",556.3],["apagan",556.42],["una",556.72],["por",556.94],["una",557.12],["son",557.82],["casi",558.08],["las",558.4],["siete",559.14],["y",559.7],["entonces",559.96],["se",560.32],["oye",560.66],["un",560.84],["ruido",560.94],["la",562.58],["ventana",562.78],["de",563.18],["la",563.32],["cocina",563.42],["alguien",564.34],["esta",564.68],["subiendo",564.94],["la",565.34],["escalera",565.5],["es",566.6],["la",566.9],["abuela",567.04],["en",567.73],["bata",568.05],["con",568.36],["rulos",569.02],["y",570.1],["con",570.6],["una",570.78],["bandeja",570.92],["de",571.36],["churros",571.48],["recien",571.96],["hechos",572.54],["os",573.72],["mira",573.86],["a",574.08],["los",574.22],["dos",574.32],["tumbados",574.92],["en",575.28],["la",575.48],["manta",575.56],["mira",576.36],["las",576.62],["galletas",576.86],["mira",577.94],["el",578.1],["termo",578.26],["y",579.92],["te",580.18],["mira",580.3],["a",580.5],["ti",580.7],["de",581.2],["arriba",581.42],["abajo",581.68],["tu",583],["te",583.08],["levantas",583.2],["tan",583.58],["rapido",583.74],["que",584.1],["casi",584.36],["te",584.58],["caes",584.74],["de",584.94],["la",585.04],["azotea",585.16],["senora",586.7],["le",587.2],["juro",587.7],["que",587.94],["solo",588.08],["estabamos",588.26],["viendo",588.66],["estrellas",588.94],["y",589.88],["la",590.32],["abuela",590.44],["suelta",590.64],["una",591.08],["carcajada",591.3],["ya",592.84],["lo",593.32],["se",593.46],["hijo",593.76],["yo",594.48],["le",594.6],["dije",594.72],["que",594.94],["te",595.1],["llamara",595.24],["tu",596.3],["te",596.48],["quedas",596.64],["congelado",596.88],["tu",598.5],["crush",598.72],["se",598.98],["tapa",599.14],["la",599.26],["cara",599.44],["con",599.64],["la",599.82],["sudadera",599.92],["amarilla",600.32],["y",601.4],["la",601.64],["abuela",601.76],["sigue",601.98],["lleva",602.7],["todo",602.98],["el",603.22],["mes",603.42],["hablando",603.58],["del",603.88],["chico",604.16],["de",604.44],["estadistica",604.56],["que",605.14],["nunca",605.3],["ha",605.52],["visto",605.72],["una",605.96],["estrella",606.22],["fugaz",606.54],["le",607.36],["dije",607.5],["o",608.46],["lo",608.6],["invitas",608.72],["este",609.16],["ano",609.42],["o",609.76],["lo",610.1],["invito",610.22],["yo",610.58],["y",611.54],["te",611.7],["da",611.84],["un",611.98],["churro",612.08],["toma",613.44],["te",614.68],["lo",614.78],["has",614.9],["ganado",615.02],["has",616.74],["aguantado",616.92],["el",617.46],["frio",617.6],["ahora",619.42],["dime",619.68],["tu",619.86],["si",620.64],["tu",620.74],["crush",620.88],["te",621.2],["escribiera",621.44],["a",621.88],["las",622.04],["tres",622.18],["de",622.38],["la",622.5],["madrugada",622.6],["y",623.06],["te",623.24],["dijera",623.36],["ven",624.26],["ahora",624.38],["y",624.72],["no",625.14],["preguntes",625.3],["irias",626.44],["o",627.38],["te",627.54],["quedarias",627.7],["en",628.1],["la",628.26],["cama",628.36],["mirando",628.56],["el",628.96],["techo",629.12],["cuentamelo",629.96],["en",630.4],["los",630.58],["comentarios",630.7],["llegas",632.22],["a",632.58],["casa",632.76],["a",632.94],["las",633.2],["ocho",633.28],["de",633.6],["la",633.68],["manana",633.8],["tu",635.08],["perro",635.1],["te",635.34],["mira",635.46],["con",635.66],["cara",635.86],["de",636.08],["lo",636.22],["se",636.32],["todo",636.48],["te",637.22],["tumbas",637.36],["en",637.68],["la",637.84],["cama",637.94],["sin",638.16],["quitarte",638.36],["los",638.82],["zapatos",638.98],["y",640.68],["el",641.26],["movil",641.4],["vibra",641.64],["otra",643.4],["vez",643.7],["es",644.72],["ella",644.98],["te",646.38],["manda",646.58],["una",646.92],["foto",647.1],["del",647.36],["cielo",647.56],["con",647.88],["una",648.12],["raya",648.3],["de",648.6],["luz",648.74],["y",649.42],["debajo",649.58],["escribe",649.86],["treinta",650.75],["y",651.21],["ocho",651.66],["te",652.12],["gane",652.3],["el",653.6],["ano",653.76],["que",653.9],["viene",654.04],["otra",654.28],["vez",654.54]],mu=(n,e=0)=>{for(let[t,i]of jE)if(i>=e&&t===n)return i;return e};var Xa=(n,e,t=200,i=200)=>{let s=new H(new ce(t,i),T(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},at=(n,e={})=>{let{w:t=512,h:i=200,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64}=e;return fe(t,i,a=>{a.clearRect(0,0,t,i),a.fillStyle=s,a.beginPath(),a.roundRect(6,6,t-12,i-12,26),a.fill(),a.fillStyle=o,a.font=`900 ${r}px Fraunces`,a.textAlign="center",a.textBaseline="middle",n.forEach((l,c)=>a.fillText(l,t/2,i/2+(c-(n.length-1)/2)*r*1.1))})};function L0(n="#E9B44C"){let e=new ie;e.add(M(2.4,2.4,9,T(n,{roughness:.5}),0,1.5,0));for(let i=0;i<6;i++)for(let s of[-1,1])e.add(M(.02,.8,1.1,T("#1A2233",{roughness:.1,metalness:.5}),s*1.21,2,-3.6+i*1.4));e.add(M(2.2,1,.02,T("#1A2233",{roughness:.1}),0,2,4.51));let t=M(.02,1.8,1,T("#2A2A34"),1.22,1.2,2.8);e.add(t);for(let i of[-3,3])for(let s of[-1,1]){let o=new H(new Ye(.45,.45,.3,20),T("#1A1A20"));o.rotation.z=Math.PI/2,o.position.set(s*1.1,.45,i),e.add(o)}return e}function e4(n,e=.5){let t=new ie,i=fe(1024,256,o=>{o.clearRect(0,0,1024,256);let r=ue(77);for(let a=0;a<70;a++){let l=o.createRadialGradient(r()*1024,128+(r()-.5)*90,0,0,0,0)}for(let a=0;a<40;a++){let l=r()*1024,c=128+(r()-.5)*70,h=40+r()*80,d=o.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,["rgba(200,180,255,.22)","rgba(255,220,200,.2)","rgba(170,200,255,.2)"][a%3]),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(0,0,1024,256)}o.fillStyle="rgba(20,10,30,.35)";for(let a=0;a<18;a++)o.beginPath(),o.ellipse(r()*1024,128+(r()-.5)*30,40+r()*60,6+r()*8,(r()-.5)*.3,0,7),o.fill();for(let a=0;a<2600;a++){let l=128+(r()+r()+r()-1.5)*70;o.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;let c=r()<.03?2.4:1.2;o.fillRect(r()*1024,l,c,c)}}),s=new H(new ce(400,100),new Xe({map:i,transparent:!0,depthWrite:!1,fog:!1,blending:dn}));return s.position.set(0,60,-150),s.rotation.z=e,t.add(s),n.add(t),t}function t4(n,e=0,t=-1){for(let i=0;i<4;i++){let s=M(5,.22,.6,T("#5A3E2A",{roughness:1}),e,.1,t-i*1.1);s.receiveShadow=!0,n.add(s);for(let o=0;o<7;o++){let r=new H(new qt(.16,.35,6),T(["#4F7A44","#6E9A50"][o%2]));r.position.set(e-2.1+o*.7,.38,t-i*1.1),n.add(r)}}}function H0(n,e=40,t=3,i=[-12,12,-40,4]){let s=ue(t),o=fe(256,512,r=>{r.clearRect(0,0,256,512),r.strokeStyle="#3E6A34",r.lineWidth=6,r.beginPath(),r.moveTo(128,512);for(let a=512;a>0;a-=20)r.lineTo(128+Math.sin(a*.05)*40,a);r.stroke();for(let a=0;a<60;a++){r.fillStyle=["#4F8A44","#6EA850","#3E6A34"][a%3],r.beginPath();let l=s()*512;r.ellipse(128+Math.sin(l*.05)*40+(s()-.5)*60,l,16,10,s()*3,0,7),r.fill()}});for(let r=0;r<e;r++){let a=1.5+s()*4,l=we(o,a*.5,a),c=s()<.5?-1:1;l.position.set(c*(8.8+s()*.4),a/2,i[2]+s()*(i[3]-i[2])),l.rotation.y=c*-Math.PI/2,n.add(l)}}function gu(n,e=200,t=5,i=10,s=30,o=2){let r=ue(t),a=fe(64,64,l=>{l.clearRect(0,0,64,64),l.fillStyle="#6E9A50";for(let c=0;c<7;c++)l.beginPath(),l.moveTo(10+c*7,64),l.lineTo(14+c*7+(c-3)*3,10+c%3*8),l.lineTo(18+c*7,64),l.fill()});for(let l=0;l<e;l++){let c=we(a,.5,.5);c.position.set((r()-.5)*i,.25,o-r()*s),c.rotation.y=r()*3,n.add(c)}}se.pasteleria=n=>{n.fog=new Ee("#F3D2C0",.02),n.add(Rn(16,14,"#F2E6DA","#E2CFC0",8)),n.add(M(16,5,.3,T("#E89AA8"),0,2.5,-3.2));for(let i=0;i<6;i++)n.add(M(.12,5,.05,T("#F6C2CC"),-6+i*2.4,2.5,-3.02));n.add(M(5.4,1,.9,T("#8A5A3C"),0,.5,-1.2)),n.add(M(5.5,.08,1,T("#F4EEE6"),0,1.04,-1.2)),n.add(M(3.6,.1,.5,T("#F4EEE6"),0,2.1,-3)),n.add(M(3.6,.1,.5,T("#F4EEE6"),0,2.9,-3));let e=we(at(["PASTELER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);e.position.set(0,3.9,-3),n.add(e),n.add(new pe("#FFF0F0","#A07060",1));let t=ze("#FFE6C8",1.8,[3,8,6],8,30);n.add(t);for(let i=0;i<3;i++){let s=new Oe("#FFD8A8",5,7,1.6);s.position.set(-2+i*2,3.4,-.5),n.add(s)}};se.espacio=n=>{n.background=new te("#05060E"),jt(n,2600,200,3),n.add(new pe("#8FA8FF","#101020",.5));let e=new ai("#FFF4E0",3.2);e.position.set(-10,6,8),n.add(e)};se.aula=n=>{n.fog=new Ee("#E8DCC8",.02),n.add(Rn(16,16,"#C9B89A","#BBA98A",10)),n.add(M(16,5,.3,T("#E8DCC0"),0,2.5,-3.6)),n.add(M(4.4,1.8,.06,T("#2F5A48"),0,2.3,-3.42)),n.add(M(4.6,.1,.2,T("#8E6242"),0,1.36,-3.35));let e=we(fe(512,200,t=>{t.clearRect(0,0,512,200),t.fillStyle="#F4F0E4",t.font="700 60px Caveat",t.fillText("EXAMEN  \u2014  2 + 2 = ?",30,90),t.fillText("x\xB2 \u2212 9 = 0",60,170)}),3.4,1.3);e.position.set(0,2.35,-3.38),n.add(e),n.add(new pe("#FFFFFF","#9A8A70",1)),n.add(ze("#FFE8C8",2.2,[-6,8,6],10,40))};se.ruaV=(n,e)=>{ir(n,{seed:e.seed||0,night:e.night,dusk:e.dusk}),e.selva&&(H0(n,60,4),gu(n,260,6,9,40))};se.apagon=(n,e)=>{n.fog=new Ee("#0A0C18",.03),Je(n,-170,500,240,[[0,"#04050C"],[.6,"#0C1028"],[1,"#1A1A34"]]),jt(n,1800,200,4),Na(n,!0);let t=6,i=0;for(;t>-60;){let s=7+i*37%5;n.add(Ki(300+i,{x:13,z:t-s/2,w:8,d:s,floors:5,side:-1,night:!0,lit:0})),n.add(Ki(400+i,{x:-13,z:t-s/2,w:8,d:s,floors:6,side:1,night:!0,lit:0})),t-=s,i++}n.add(new pe("#5A64A8","#141420",.5)),n.add(ze("#8A9AE0",.7,[-10,20,10],30,90))};se.azotea=(n,e)=>{n.background=new te("#03040A"),n.fog=new Ee("#060814",.008),jt(n,4200,200,9),e4(n,e.ang??.45),$n(n,-60,300,30,["#0E1020","#121428","#161830"],!1,7);let t=M(16,.3,12,T("#3A3A44",{roughness:1}),0,-.15,-2);t.receiveShadow=!0,n.add(t),n.add(M(16,.5,.2,T("#4A4A54"),0,.25,-8)),n.add(M(1.4,1.2,1.4,T("#4A4A54"),4.5,.6,-5)),n.add(new pe("#6A78C8","#141420",.55)),n.add(ze("#9AAAF0",.6,[-6,10,6],12,40))};se.panaderia=n=>{se.pasteleria(n);let e=we(at(["PANADER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);e.position.set(0,3.9,-2.98),n.add(e)};se.metro=n=>{n.background=new te("#0A0C10"),n.fog=new Ee("#0C1014",.07);let e=T("#4A4E54",{roughness:.9,side:tn}),t=new H(new Ye(3.2,3.2,60,32,1,!0,0,Math.PI),e);t.rotation.set(Math.PI/2,0,Math.PI/2),t.rotation.order="YXZ";let i=new ie,s=new H(new Ye(3.2,3.2,60,32,1,!0),e);s.rotation.x=Math.PI/2,s.position.set(0,1.2,-20),i.add(s),n.add(i);let o=M(6.4,.1,60,T("#2A2C30"),0,-.05,-20);n.add(o);for(let r of[-.75,.75])n.add(M(.08,.12,60,T("#8A8E98",{metalness:.8,roughness:.3}),r,.1,-20));for(let r=0;r<40;r++)n.add(M(2.2,.08,.2,T("#3A2E26"),0,.03,5-r*1.5));for(let r=0;r<6;r++){let a=new Oe("#FFE0A0",4,8,1.8);a.position.set(2.2,3,2-r*8),n.add(a);let l=Ue("#FFE0A0",.5,.9);l.position.copy(a.position),n.add(l)}n.add(new pe("#8A90A0","#202024",1.1))};se.bosque=(n,e)=>{n.fog=new Ee(e.nieve?"#E8EEF4":"#C8D0B8",.025),Je(n,-100,500,200,e.nieve?[[0,"#9AB0C8"],[1,"#EEF2F6"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),Xa(n,e.nieve?"#F2F4F8":"#6E8A48");let t=ue(14);for(let i=0;i<26;i++)dt(n,(t()-.5)*30,-4-t()*22,1.2+t()*.8,e.nieve?["#4A6A5A","#5A7A6A","#E8EEF4","#FFFFFF"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],i);if(e.ruina){let i=Ki(55,{x:6,z:-14,w:10,d:8,floors:5,side:-1,night:!1,lit:0,col:"#A8A49A"});n.add(i),H0(n,0)}n.add(new pe("#E9EEFF","#5A6A4A",.95)),n.add(ze("#FFE8C0",2.4,[-10,14,8],18,60))};se.rio=(n,e)=>{se.parque(n,e);let t=new H(new ce(60,3.4),new ye({color:"#4A8AB0",roughness:.08,metalness:.3}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,-3.6),n.add(t)};se.playa=(n,e)=>{let t=!!e.dusk;n.fog=new Ee(t?"#F2A880":"#CFE8F0",.006),Je(n,-200,900,300,t?[[0,"#3A3A78"],[.45,"#C86A88"],[.75,"#F6A060"],[1,"#FFD890"]]:[[0,"#4F9AD8"],[.6,"#9FD0E8"],[1,"#E8F4F0"]]);let i=Ue(t?"#FFC070":"#FFFFF0",t?30:16,.9);i.position.set(0,t?6:40,-220),i.material.fog=!1,n.add(i);let s=Xa(n,"#E8D4A0"),o=new H(new ce(800,400),new ye({color:t?"#5A6AA0":"#3A9AC0",roughness:.12,metalness:.4}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-206),n.add(o);let r=M(800,.02,.6,T("#F4F8FA"),0,.04,-6.2);if(n.add(r),n.userData.foam=r,e.roca){let a=new H(new Mn(1.1,0),T("#7A6A60"));a.scale.set(1.4,.55,1),a.position.set(0,.25,-1),a.castShadow=a.receiveShadow=!0,n.add(a)}n.add(new pe(t?"#FFC8A8":"#E9F4FF","#C8A878",1)),n.add(ze(t?"#FFB070":"#FFF0D0",t?2.2:3,[0,t?5:16,-14],16,60))};se.svalbard=n=>{n.fog=new Ee("#C8D8E8",.02),Je(n,-200,700,260,[[0,"#4A5A8A"],[.6,"#A8B8D8"],[1,"#E8EEF8"]]),Xa(n,"#F4F6FA");let e=ue(19);for(let l=0;l<8;l++){let c=new H(new qt(10+e()*12,10+e()*10,7),T("#E8EEF4",{roughness:1}));c.position.set(-40+l*12,4,-40-e()*30),n.add(c)}let t=new H(new ot(14,32,16,0,Math.PI*2,0,Math.PI/2),T("#EEF2F6",{roughness:1}));t.scale.y=.5,t.position.set(0,0,-20),n.add(t);let i=M(3,4.4,6,T("#9A9EA4",{roughness:.8}),0,1.6,-6.5);i.rotation.x=-.18,n.add(i);let s=M(1.4,2.2,.1,T("#4A4E56",{metalness:.5}),0,1.1,-3.45);n.add(s);let o=ut(2.6,1,"#7FE8FF",1.3);o.position.set(0,3.1,-3.3),o.rotation.x=-.18,n.add(o);let r=Ue("#7FE8FF",4,.35);r.position.set(0,3.1,-3),n.add(r);let a=[];for(let l=0;l<300;l++){let c=Ue("#FFFFFF",.05,.9);n.add(c),a.push([c,e()*20-10,e()*8,e()*12-8,e()])}n.userData.snow=a,n.add(new pe("#D8E8FF","#8A9AB0",1.1)),n.add(ze("#F0F4FF",1.6,[-8,10,8],16,50))};se.huerto=(n,e)=>{se.parque(n,e),t4(n,0,-1.4)};se.biblio=n=>{n.fog=new Ee("#4A3A2A",.03),n.add(yn(18,14,"#6D4A33")),n.add(M(18,6,.3,T("#5A3E2A"),0,3,-3.4));let e=ue(8);for(let s=0;s<5;s++){n.add(M(14,.06,.4,T("#3E2A1C"),0,.5+s*.9,-3.05));for(let o=0;o<60;o++){let r=.1+e()*.1,a=.5+e()*.3;n.add(M(r,a,.3,T(["#8A3A2A","#2F5A48","#3A4F7A","#C9A06A","#6A3A5A"][o%5]),-6.8+o*.23,.5+s*.9+a/2+.03,-3.05))}}n.add(new pe("#FFE8C8","#3A2A1C",.7));let t=new Oe("#FFC880",10,8,1.6);t.position.set(0,2.6,.5),n.add(t);let i=Ue("#FFC880",1,.4);i.position.copy(t.position),n.add(i)};se.hotel=n=>{n.fog=new Ee("#E8D8C0",.02),n.add(yn(18,14,"#8A5A3A")),n.add(M(18,6,.3,T("#C8B898"),0,3,-3.4));for(let i of[-3,3]){n.add(M(2.4,2.6,.05,T("#9FC8E8",{roughness:.05,metalness:.3,transparent:!0,opacity:.35}),i,2.4,-3.22));let s=we(fe(256,256,o=>{o.clearRect(0,0,256,256),o.strokeStyle="#FFFFFF",o.lineWidth=3;for(let r=0;r<9;r++)o.beginPath(),o.moveTo(128,128),o.lineTo(128+Math.cos(r*.7)*140,128+Math.sin(r*.7)*140),o.stroke()}),2.4,2.4);s.position.set(i,2.4,-3.18),n.add(s)}let e=M(3.2,.6,2.4,T("#F4F0E4"),0,.3,-1.6);n.add(e),n.add(M(3.3,1.4,.2,T("#6A3A2A"),0,.7,-2.8)),H0(n,0);let t=we(fe(256,256,i=>{i.clearRect(0,0,256,256);for(let s=0;s<90;s++)i.fillStyle=["#4F8A44","#6EA850"][s%2],i.beginPath(),i.ellipse(__sr()*256,__sr()*120,12,8,1,0,7),i.fill()}),3,3);t.position.set(3,3.6,-3.15),n.add(t),n.add(new pe("#FFF0E0","#8A6A4A",1)),n.add(ze("#FFE0B0",2,[-4,8,6],10,30))};se.selva=n=>{n.fog=new Ee("#7AA870",.05),Je(n,-100,400,200,[[0,"#4A7A5A"],[1,"#B8D8A0"]]),Xa(n,"#3E5A2A");let e=ue(23);for(let t=0;t<40;t++)dt(n,(e()-.5)*26,-2-e()*18,1.6+e(),["#1E4A24","#2E6A34","#4A8A3E","#7AB048"],t);gu(n,160,9,12,12,3),n.add(new pe("#D8F0C8","#2A3A1A",.9)),n.add(ze("#FFF0C0",2.2,[-6,14,4],14,50))};se.desierto=n=>{se.sabana(n,{})};var U0=(n,e,t=200,i=200)=>{let s=new H(new ce(t,i),T(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s};var n4=(n,e={})=>{let{w:t=512,h:i=360,size:s=92,col:o="#1E2A55"}=e,r=Array.isArray(n)?n:[n];return fe(t,i,a=>{a.fillStyle="#FBF8EE",a.fillRect(0,0,t,i),a.strokeStyle="#D8D0BC",a.lineWidth=4,a.strokeRect(6,6,t-12,i-12),a.fillStyle=o,a.font=`700 ${s}px Caveat`,a.textAlign="center",a.textBaseline="middle",r.forEach((l,c)=>a.fillText(l,t/2,i/2+(c-(r.length-1)/2)*s*1.05))})};function or(n,e=.9,t={}){let i=n4(n,t),s=new H(new ce(e,e*(t.h||360)/(t.w||512)),new ye({map:i,roughness:.9,emissive:"#FFFFFF",emissiveMap:i,emissiveIntensity:t.glow??.25}));return s.renderOrder=3,s}function qa(n={}){let{w:e=10,h:t=7,col:i="#E8C8A0",win:s=[0,2.6,2,1.8],night:o=!1,inner:r="#F2D49A",lit:a=o,brick:l=!1,sill:c=.9}=n,h=new ie,[d,u,p,g]=s,E=()=>l?new ye({map:za(i,3,3),roughness:.95}):T(i,{roughness:.9}),m=d-p/2+e/2,f=e/2-(d+p/2),A=u-g/2,v=t-(u+g/2);h.add(M(m,t,.3,E(),-e/2+m/2,t/2,0)),h.add(M(f,t,.3,E(),e/2-f/2,t/2,0)),h.add(M(p,A,.3,E(),d,A/2,0)),h.add(M(p,v,.3,E(),d,t-v/2,0));let y=T("#F4F0E4");for(let[z,k,X,j]of[[d-p/2,u,.1,g+.1],[d+p/2,u,.1,g+.1],[d,u+g/2,p+.2,.1],[d,u,.05,g]])h.add(M(X,j,.36,y,z,k,0));h.add(M(p+.4,.1,.5,y,d,u-g/2-.03,.12));let I=3.2,C=T(r,{roughness:.9});h.add(M(p+3,t,.2,C,d,t/2,-I)),h.add(M(.2,t,I,C,d-p/2-1.4,t/2,-I/2)),h.add(M(.2,t,I,C,d+p/2+1.4,t/2,-I/2)),h.add(M(p+3,.2,I,T("#8A6A4A"),d,A-c,-I/2)),h.add(M(p+3,.2,I,C,d,u+g/2+.5,-I/2));let R=new Oe("#FFC880",a?9:2.5,7,1.4);R.position.set(d,u+.6,-1.2),h.add(R);let P=ut(p+2.6,t*.6,"#FFD9A0",a?.35:.08);P.position.set(d,u,-I+.12),h.add(P);let b=M(p-.04,g,.06,T("#E8E2D2",{roughness:.8}),d,u,.1);b.castShadow=!1,h.add(b);let S=[];for(let z=0;z<10;z++){let k=M(p-.04,.015,.07,"#B8B0A0",d,0,.11,!1);h.add(k),S.push([k,z])}let x=z=>{let k=Math.max(.001,g*z);b.scale.y=k/g,b.position.y=u+g/2-k/2,b.visible=z>.01,S.forEach(([X,j])=>{let Z=u+g/2-(j+.5)*g/10;X.visible=z>.01&&Z>u+g/2-k,X.position.y=Z})};return x(0),h.userData={persiana:x,luz:z=>{R.intensity=z?9:2.5,P.material.emissiveIntensity=z?.35:.08},win:s,lamp:R},h.children.forEach(z=>{z.castShadow=z.castShadow??!0,z.receiveShadow=!0}),h}function sr(n={}){let{col:e="#E8C8A0",roof:t="#A8442E",w:i=7,h:s=5.6,d:o=7,door:r="#3E6A5A",night:a=!1}=n,l=new ie;l.add(M(i,s,o,T(e,{roughness:.9}),0,s/2,-o/2));let c=new H(new Ye(.01,i*.62,2.4,4,1),T(t,{roughness:.8}));c.rotation.y=Math.PI/4,c.scale.set(1,1,o/i),c.position.set(0,s+1.2,-o/2),c.castShadow=!0,l.add(c),l.add(M(1.1,2.1,.1,T(r),0,1.05,.02)),l.add(M(.08,.08,.08,"#E9B44C",.38,1,.1));let h=()=>new ye({color:"#1A2233",emissive:a?"#FFC880":"#000",emissiveIntensity:a?.7:0,roughness:.1,metalness:.3});for(let[d,u]of[[-2.2,1.6],[2.2,1.6],[-2.2,4.1],[2.2,4.1]])l.add(M(1.3,1.2,.06,h(),d,u,.03)),l.add(M(1.5,.1,.2,"#F4F0E4",d,u-.65,.08));return l.add(M(2,.2,1.2,T("#B8AC9D"),0,.1,.6)),l.children.forEach(d=>{d.castShadow=!0,d.receiveShadow=!0}),l}function B0(n=4){let e=new ie,t=ue(n*7);for(let i=0;i<n*3;i++){let s=new H(new ot(.42+t()*.12,12,10),T(["#3E6A34","#4F7A44","#5A8A48"][i%3],{roughness:1}));s.position.set(-n/2+i/3+.15,.5+t()*.25,(t()-.5)*.2),s.castShadow=!0,e.add(s)}return e}function Eu(n=8,e="#E8E2D2"){let t=new ie;for(let i=0;i<=n*4;i++)t.add(M(.1,1.3,.05,T(e),-n/2+i*.25,.65,0));for(let i of[.35,1.05])t.add(M(n,.08,.06,T(e),0,i,-.04));return t.children.forEach(i=>i.castShadow=!0),t}function Ya(){let n=new ie,e=ue(4);for(let t=0;t<7;t++){let i=new H(new ot(.35,12,10),T("#3E6A34",{roughness:1}));i.position.set((e()-.5)*1.4,.35+e()*.3,(e()-.5)*.5),n.add(i)}for(let t=0;t<16;t++){let i=new H(new ot(.08,10,8),T(["#D8344A","#E8667F"][t%2],{roughness:.5}));i.position.set((e()-.5)*1.5,.55+e()*.4,(e()-.5)*.6+.2),n.add(i)}return n.children.forEach(t=>t.castShadow=!0),n}function i4(){let n=new ie;n.add(M(2.2,2,1.8,T("#8A6A4A",{roughness:.9}),0,1,0));let e=M(2.6,.12,2.3,T("#5A3E2A"),0,2.12,0);return n.add(e),n.add(M(.8,1.5,.05,T("#5A3E2A"),0,.75,.92)),n.children.forEach(t=>{t.castShadow=!0,t.receiveShadow=!0}),n}function yu(n=.6){let e=M(n,n*.8,n,T("#C9A06A",{roughness:.9}),0,n*.4,0);return e.add(M(n*1.01,.06,.15,T("#E8D8A8"),0,n*.4,0)),e}function Au(n="#C9361F"){let e=new ie;e.add(M(2,.45,.9,T(n),0,.4,0)),e.add(M(2,.7,.2,T(n),0,.8,-.4));for(let t of[-1,1])e.add(M(.2,.55,.9,T(n),t*.95,.55,0));return e.children.forEach(t=>t.castShadow=!0),e}function vu(){let n=new ie;n.add(M(.04,1.4,.04,T("#E8667F"),0,.7,0));let e=new H(new ot(.28,16,12),new ye({color:"#FF8AA8",emissive:"#FF6A90",emissiveIntensity:.5}));e.scale.set(1.3,.8,.8),e.position.y=1.5,n.add(e);let t=new H(new Yt(.18,.04,8,16,Math.PI*1.2),T("#FF8AA8"));t.position.set(.25,1.75,0),n.add(t);let i=Ue("#FF9AB8",1.2,.4);return i.position.y=1.5,n.add(i),n}function Tu(n=.9,e=1.2){let t=fe(360,480,o=>{o.fillStyle="#BFE0F2",o.fillRect(0,0,360,480),o.fillStyle="#FFFFFF",o.beginPath(),o.ellipse(180,270,95,55,0,0,7),o.fill(),o.beginPath(),o.ellipse(270,200,30,50,.5,0,7),o.fill();for(let r of[120,150,210,240])o.fillRect(r,300,16,100);o.fillStyle="#F2C1E0",o.beginPath(),o.moveTo(170,240),o.quadraticCurveTo(80,90,40,140),o.quadraticCurveTo(100,180,170,260),o.fill(),o.fillStyle="#E9B44C",o.beginPath(),o.moveTo(280,160),o.lineTo(300,100),o.lineTo(295,165),o.fill(),o.fillStyle="#7F6BC4",o.font="700 46px Caveat",o.textAlign="center",o.fillText("\xA1VUELA ALTO!",180,455)}),i=new ie;i.add(M(n+.08,e+.08,.04,"#2A1E18",0,0,0));let s=new H(new ce(n,e),T("#fff"));return s.material.map=t,s.position.z=.025,i.add(s),i}function Mu(n=.9,e=1.2){let t=fe(360,480,o=>{o.fillStyle="#1E1A30",o.fillRect(0,0,360,480),o.fillStyle="#E8667F",o.beginPath(),o.arc(180,210,120,0,7),o.fill(),o.fillStyle="#1E1A30",o.beginPath(),o.arc(180,210,40,0,7),o.fill(),o.fillStyle="#F2C14E",o.font="900 60px Fraunces",o.textAlign="center",o.fillText("LOS GRILLOS",180,420)}),i=new ie;i.add(M(n+.08,e+.08,.04,"#111",0,0,0));let s=new H(new ce(n,e),T("#fff"));return s.material.map=t,s.position.z=.025,i.add(s),i}var s4=(n,e)=>{se.quarto(n,e);let t=Tu();t.position.set(-3,2.8,-2.8),n.add(t)};se.cuartoYo=(n,e)=>{s4(n,e);let t=qa({w:18,h:9,col:e.night?"#7A6A88":"#E8C8A0",win:[1,2.2,1.7,1.6],night:!!e.night,lit:e.lit??!!e.night,inner:"#F2C8D0"});t.position.set(0,-.2,-6.2),n.add(t),n.userData.her=t;let i=vu();i.position.set(-.4,.4,-8.6),i.scale.setScalar(.9),n.add(i);let s=Mu(.7,.9);s.position.set(1.9,2.6,-9.2),n.add(s),e.night&&jt(n,600,120,2)};se.cuartoElla=(n,e)=>{se.sala(n,{wall:"#6E5A9A",night:e.night}),n.add(M(2.4,.45,3.2,T("#6B4A33"),1.7,.25,-1.4)),n.add(M(2.3,.3,3,T("#F3EEE4"),1.7,.6,-1.4)),n.add(M(2.38,.22,2,T("#E8667F",{roughness:.9}),1.7,.8,-.7));let t=vu();t.position.set(-3.2,0,-2.2),n.add(t);let i=Mu();i.position.set(-3.6,2.8,-2.8),n.add(i);let s=qa({w:18,h:9,col:e.night?"#6A5A50":"#D8B890",win:[-1,2.2,1.7,1.6],night:!!e.night,lit:e.lit??!!e.night,inner:"#C8D8E8"});s.position.set(0,-.2,-6.2),n.add(s),n.userData.me=s;let o=Tu(.6,.8);o.position.set(-2.2,2.6,-9.2),n.add(o),e.night&&jt(n,600,120,2)};se.entreCasas=(n,e)=>{let t=!!e.night;n.background=new te(t?"#0A0C1E":"#9FC8E8"),n.fog=new Ee(t?"#0E1028":"#CFE0EE",.02),Je(n,-60,300,140,t?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),t&&jt(n,1600,120,5),U0(n,t?"#24301E":"#6E9A50");let i=qa({w:9,h:8,col:t?"#6A5A50":"#D8B890",win:[0,4.2,1.7,1.8],night:t,lit:t,inner:"#C8D8E8"});i.position.set(-2.3,0,-1),i.rotation.y=.62,n.add(i);let s=qa({w:9,h:8,col:t?"#7A6A88":"#E8C8A0",win:[0,4.2,1.7,1.8],night:t,lit:t,inner:"#F2C8D0"});s.position.set(2.3,0,-1),s.rotation.y=-.62,n.add(s),n.userData.me=i,n.userData.her=s;let o=Eu(10);o.rotation.y=Math.PI/2,o.position.set(0,0,2),n.add(o),n.add(new pe(t?"#6E74C0":"#E9EEFF",t?"#1A1A24":"#6A5A4A",t?.55:1)),n.add(ze(t?"#9FB0FF":"#FFD29A",t?.5:2.6,[6,14,10],14,40))};se.barrio=(n,e)=>{let t=!!e.night,i=!!e.dusk;n.fog=new Ee(t?"#1A1A30":i?"#E8A880":"#F2E2C8",.012),Je(n,-120,500,200,t?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:i?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),U0(n,t?"#24301E":"#6E9A50");let s=M(200,.02,6,T(t?"#2A2A30":"#55545C",{roughness:.9}),0,.01,4);s.receiveShadow=!0,n.add(s);let o=M(200,.1,2,T("#B8AC9D"),0,.05,.2);o.receiveShadow=!0,n.add(o);let r=[[-13.5,"#C8D8B0","#5A6E8A"],[-4.5,"#D8B890","#A8442E"],[4.5,"#E8C8A0","#7A4A8A"],[13.5,"#B8D0E0","#A8442E"],[22.5,"#E8D8A8","#5A6E8A"],[-22.5,"#E0B8B0","#3E6A5A"]];for(let[h,d,u]of r){let p=sr({col:d,roof:u,night:t});p.position.set(h,0,-3),n.add(p)}let a=B0(3);a.position.set(-7.6,0,-1.4),n.add(a);let l=B0(3);l.position.set(-1.4,0,-1.4),n.add(l);let c=B0(3);c.position.set(7.6,0,-1.4),n.add(c);for(let h of[-9,0,9,18])dt(n,h,-11,1.4,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(h));$n(n,-60,300,16,["#B8C8D8","#A8B8C8","#98A8B8"],t,9),n.add(new pe(t?"#6E74C0":"#E9EEFF","#6A5A4A",t?.6:1.05)),n.add(ze(t?"#9FB0FF":i?"#FFB080":"#FFD29A",t?.6:2.8,[-14,16,12],24,70))};se.jardin=(n,e)=>{let t=!!e.dusk;n.fog=new Ee(t?"#E8A880":"#F2E2C8",.015),Je(n,-100,400,200,t?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),U0(n,"#6E9A50");let i=Eu(16);i.rotation.y=Math.PI/2,i.position.set(0,0,-2),n.add(i);let s=Ya();s.position.set(1.6,0,-1.2),n.add(s);let o=Ya();o.position.set(2.8,0,-2.6),n.add(o);let r=i4();r.position.set(-2.4,0,-3.2),n.add(r);let a=sr({col:"#D8B890",roof:"#A8442E"});a.position.set(-5,0,-9),a.rotation.y=0,n.add(a);let l=sr({col:"#E8C8A0",roof:"#7A4A8A"});l.position.set(5,0,-9),n.add(l);for(let c of[-12,12])dt(n,c,-8,1.3,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(c));n.add(new pe("#E9EEFF","#6A5A4A",1.05)),n.add(ze(t?"#FFB080":"#FFD29A",2.8,[-10,14,10],14,50)),n.userData.caseta=r};se.esquina=(n,e)=>{se.barrio(n,e)};se.concurso=n=>{n.background=new te("#140C24"),n.fog=new Ee("#1A1030",.03);let e=M(20,.2,12,T("#2A1E48",{metalness:.3,roughness:.4}),0,-.1,-2);e.receiveShadow=!0,n.add(e);for(let o=0;o<9;o++){let r=Ue(["#FF5A9A","#5AC8FF","#F2C14E"][o%3],1,.9);r.position.set(-6+o*1.5,5,-6),n.add(r)}let t=we(at(["\xBFQUI\xC9N SABE M\xC1S?"],{bg:"#3A1E6A",fg:"#F2C14E",size:90,w:1024,h:180}),6,1.05);t.position.set(0,4,-5.8),n.add(t);let i=M(1.2,1.1,.7,T("#C9361F",{metalness:.3}),0,.55,-.6);n.add(i),n.add(M(1.3,.1,.8,T("#F2C14E"),0,1.12,-.6)),n.add(new pe("#B8A8FF","#2A1A3A",.9));let s=new un("#FFF2D8",60,20,.5,.5,1.2);s.position.set(0,8,4),s.target.position.set(0,1,-.6),s.castShadow=!0,n.add(s,s.target)};se.residencia=n=>{n.fog=new Ee("#E8DCC8",.02),n.add(yn(20,14,"#8A6A4A")),n.add(M(20,4,.3,T("#E8DCC0"),0,2,-3.4));for(let e=0;e<8;e++){n.add(M(1,2.2,.08,T("#6B4A33"),-7+e*2,1.1,-3.2));let t=we(at([String(e+1)],{bg:"#F2C14E",fg:"#2A2A34",size:90,w:160,h:140}),.4,.35);t.position.set(-7+e*2,2.5,-3.15),n.add(t)}n.add(new pe("#FFFFFF","#9A8A70",1)),n.add(ze("#FFE8C8",2,[-6,8,6],12,40))};var $a=(n,e,t=200,i=200)=>{let s=new H(new ce(t,i),T(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},Za=["#2E4F2C","#3B6636","#55813F","#A9B65A"],Su=["#0E1A16","#13221C","#1A2C22","#22382A"],Ja=(n,e=-60,t="#7A8AA8",i="#F4F6FA",s=4,o=9)=>{let r=ue(s);for(let a=0;a<o;a++){let l=14+r()*16,c=12+r()*10,h=new H(new qt(c,l,7),T(t,{roughness:1}));if(h.position.set(-70+a*17+r()*6,l/2-1,e-r()*25),n.add(h),i){let d=new H(new qt(c*.34,l*.34,7),T(i,{roughness:1}));d.position.set(h.position.x,l-l*.17-1,h.position.z),n.add(d)}}},N0=(n,e,t,i,s,o="#4A8AB0",r=!1)=>{let a=new H(new Qt(1,48),new ye({color:o,roughness:.08,metalness:.35,emissive:r?"#0A1A30":"#000",emissiveIntensity:r?.6:0}));return a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.position.set(e,.02,t),a.receiveShadow=!0,n.add(a),a};se.albergue=(n,e)=>{let t=!!e.dusk;n.fog=new Ee(t?"#E8B090":"#D8E4E8",.012),Je(n,-200,700,260,t?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),Ja(n,-70,t?"#6A5A88":"#7A8EAE"),$a(n,"#6E9A48");let i=sr({col:"#9A6A44",roof:"#5A3A2A",w:9,h:4.2,d:6,door:"#4A2E1E"});i.position.set(-3.5,0,-7),n.add(i);let s=we(at(["ALBERGUE LOS PINOS"],{bg:"#4A2E1E",fg:"#F2C14E",size:70,w:900,h:150}),3.2,.54);s.position.set(-3.5,3.4,-6.9),n.add(s),N0(n,6,-9,6,3.2);let o=ue(31);for(let r=0;r<22;r++){let a=(o()-.5)*40;Math.abs(a+3.5)<6&&r<14||dt(n,a,-10-o()*16,1.3+o()*.7,Za,r)}for(let[r,a]of[[-9,-3],[9,-4],[-11,-6]])dt(n,r,a,1.4,Za,r|0);n.add(new pe("#E9EEFF","#5A6A4A",1)),n.add(ze(t?"#FFB080":"#FFE2B0",t?2.2:2.8,[-10,16,10],16,70))};se.gymkana=(n,e)=>{n.fog=new Ee("#D8E4E8",.012),Je(n,-200,700,260,[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),Ja(n,-70),$a(n,"#7AA850"),N0(n,0,-9,9,3.4);let t=ue(7);for(let s=0;s<18;s++)dt(n,(t()-.5)*44,-14-t()*14,1.3+t()*.6,Za,s);let i=new H(new Qt(1,32),T("#6A4A2E",{roughness:.4}));i.rotation.x=-Math.PI/2,i.scale.set(1.6,1,1),i.position.set(1.2,.015,-1.2),n.add(i);for(let s of[-3,3]){let o=new H(new qt(.18,.45,12),T("#F2A766"));o.position.set(s,.22,.8),n.add(o)}n.add(new pe("#E9EEFF","#5A6A4A",1)),n.add(ze("#FFE2B0",2.8,[-10,16,10],16,70))};se.lagoNoche=(n,e)=>{n.background=new te("#05071A"),n.fog=new Ee("#0A0E24",.02),jt(n,4200,200,11),Je(n,-150,600,220,[[0,"#03040E"],[.6,"#0E1434"],[1,"#22284A"]]),Ja(n,-80,"#141A30","#3A4460",6),$a(n,"#1E2A20"),N0(n,0,-8,12,4,"#1A2A48",!0);let t=ue(17);for(let o=0;o<24;o++){let r=(t()-.5)*40;dt(n,r,-14-t()*14,1.3+t()*.6,Su,o)}for(let[o,r]of[[-6,-2],[6.5,-3],[-8,-5]])dt(n,o,r,1.3,Su,o*3|0);let i=Ue("#F4F0D8",5,.9);i.position.set(14,22,-90),i.material.fog=!1,n.add(i),n.add(new pe("#6A78C8","#10141E",.55));let s=new ai("#9AA8E8",.6);s.position.set(8,12,-6),n.add(s)};se.cima=(n,e)=>{n.fog=new Ee("#E4EEF4",.006),Je(n,-200,900,300,[[0,"#2F6AB8"],[.55,"#8EC0E8"],[1,"#F4F8FA"]]);let t=new H(new ce(800,800),T("#F6F8FA",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.y=-14,n.add(t);let i=ue(9);for(let l=0;l<40;l++){let c=Ue("#FFFFFF",18+i()*14,.55);c.position.set((i()-.5)*300,-12+i()*3,-40-i()*200),n.add(c)}for(let l=0;l<6;l++){let c=10+i()*8,h=new H(new qt(8+i()*6,c,6),T("#8A8EA0"));h.position.set(-60+l*24,-14+c/2,-90-i()*40),n.add(h);let d=new H(new qt(3,c*.3,6),T("#F4F6FA"));d.position.set(h.position.x,-14+c*.85,h.position.z),n.add(d)}let s=new H(new Ye(4.5,9,14,9),T("#8A8070",{roughness:1}));s.position.set(0,-7,-1),n.add(s);let o=new H(new Qt(4.6,9),T("#9A9070",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,-1),n.add(o);for(let l=0;l<10;l++){let c=new H(new Mn(.3+i()*.4),T("#7A7262")),h=i()*6.28;c.position.set(Math.cos(h)*(3+i()),.1,-1+Math.sin(h)*(2.5+i())),!(c.position.z>1.2)&&n.add(c)}n.add(M(.5,1,.5,T("#C8C0A8"),-2.6,.5,-2.6));let r=M(.06,.9,.06,T("#3A3A40"),-2.6,1.45,-2.6);n.add(r),n.add(M(.5,.06,.06,T("#3A3A40"),-2.6,1.6,-2.6));let a=we(at(["PICO \xB7 2.130 m"],{bg:"#FBF7EC",fg:"#2A2A34",size:70,w:600,h:150}),1,.25);a.position.set(-2.6,.75,-2.34),n.add(a),n.add(new pe("#EEF4FF","#8A8070",1.05)),n.add(ze("#FFF0D0",3,[-8,18,10],12,60))};se.sendero=(n,e)=>{n.fog=new Ee("#C8D8C8",.02),Je(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),Ja(n,-60,"#7A8EAE"),$a(n,"#6E8A48");let t=new H(new ce(2.2,60),T("#B49A72",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.set(0,.012,-20),n.add(t);let i=ue(23);for(let s=0;s<30;s++){let o=i()<.5?-1:1;dt(n,o*(2.6+i()*12),2-i()*30,1.2+i()*.7,Za,s)}for(let s=0;s<8;s++){let o=new H(new Mn(.2+i()*.3),T("#8A8070"));o.position.set((i()<.5?-1:1)*(1.3+i()),.1,-i()*10),n.add(o)}n.add(new pe("#E9EEFF","#5A6A4A",1)),n.add(ze("#FFE2B0",2.6,[-10,16,10],16,70))};se.comedor=(n,e)=>{n.background=new te("#0E0A1E"),n.fog=new Ee("#140E2A",.03),n.add(yn(20,14,"#6A4A30")),n.add(M(20,5,.3,T("#5A3A2A"),0,2.5,-4.2));for(let a of[-1,1])n.add(M(.3,5,14,T("#5A3A2A"),a*8,2.5,0));for(let a=0;a<9;a++)n.add(M(.12,5,.1,T("#3A2418"),-8+a*2,2.5,-4));let t=we(at(["FIESTA FIN DE CURSO"],{bg:"#E8447A",fg:"#FFFFFF",size:80,w:1100,h:170}),4,.62);t.position.set(0,3.6,-4),n.add(t);for(let a of[-5.2,5.2]){n.add(M(1,.08,4,T("#8E6242"),a,.78,-1.2));for(let[l,c]of[[-1,-2.8],[1,-2.8],[-1,.4],[1,.4]])n.add(M(.06,.78,.06,T("#3A2418"),a+l*.4,.39,c))}let i=[];for(let a=0;a<26;a++){let l=-7+a*.56,c=Ue(["#FF6A9A","#6AD8FF","#FFD84A","#9AFF8A"][a%4],.35,.9);c.position.set(l,3-Math.sin(a/25*Math.PI)*.5,-3.8),n.add(c),i.push(c)}let s=new H(new Qt(2.8,48),new ye({color:"#2A2240",roughness:.2,metalness:.4,emissive:"#4A2A7A",emissiveIntensity:.35}));s.rotation.x=-Math.PI/2,s.position.set(0,.015,-.8),n.add(s);let o=[];for(let[a,l]of[["#FF3A8A",-3],["#3AB8FF",0],["#FFD83A",3]]){let c=new Oe(a,10,9,1.4);c.position.set(l,3.2,0),n.add(c),o.push(c)}n.add(new pe("#8A7AC8","#20142A",.55));let r=new un("#FFE8F0",30,14,.6,.6,1.2);r.position.set(0,6,3),r.target.position.set(0,0,-.8),r.castShadow=!0,n.add(r,r.target),n.userData.disco=a=>{o.forEach((l,c)=>{l.position.x=Math.sin(a*.9+c*2.1)*3.5,l.intensity=8+Math.sin(a*5+c)*3}),i.forEach((l,c)=>l.material.opacity=.55+.45*Math.sin(a*4+c))}};se.salida=(n,e)=>{let t=!!e.dusk,i=!!e.manana;se.barrio(n,{dusk:t});let s=L0("#F2C14E");s.rotation.y=Math.PI/2,s.position.set(1,0,-3.4),n.add(s);let o=we(at(["VIAJE FIN DE CURSO"],{bg:"#2F5A9A",fg:"#FFFFFF",size:70,w:900,h:140}),2.6,.4);if(o.position.set(1,2.3,-2.18),n.add(o),i){let r=new ai("#FFD0A0",.8);r.position.set(10,3,6),n.add(r)}};var ar=(n,e,t=200,i=200,s={})=>{let o=new H(new ce(t,i),T(e,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},rr=(n,e=1.6)=>new ye({color:n,emissive:n,emissiveIntensity:e});function o4(n="#FFB25A"){let e=new ie,t=new H(new Ye(.16,.12,.34,12),rr(n,1.8));e.add(t);let i=Ue(n,1,.55);return e.add(i),e}var r4=(n,e,t,i=3)=>{let s=ue(i),o=["#F2A8C8","#FBF7EC","#F2C14E","#B48AE8","#E8667F"];for(let r=0;r<e;r++){let a=new H(new ot(.07+s()*.06,10,8),rr(o[r%5],.4));a.position.set((s()-.5)*t[0],.06,t[2]-s()*t[1]),n.add(a);let l=M(.02,.12,.02,T("#3E8A52"),a.position.x,.02,a.position.z,!1);n.add(l)}};se.desvan=(n,e)=>{let t=!!e.night;n.background=new te("#1A120C"),n.fog=new Ee("#2A1C12",.05),n.add(yn(16,14,"#6A4630"));for(let h of[-1,1]){let d=M(16,.15,7.5,T("#5A3A26",{roughness:.9}),0,0,0);d.position.set(0,3.3,-1.2+h*2.3),d.rotation.x=h*-.62,d.position.y=3.2,d.position.z=h>0?2.4:-4.4,d.rotation.x=h>0?.62:-.62,h<0&&n.add(d)}n.add(M(16,6,.2,T("#4E3422",{roughness:1}),0,2.5,-4.6));for(let h=0;h<6;h++){let d=M(.22,.22,9,T("#3A2618"),-6+h*2.4,4.4,-1);n.add(d)}let i=ue(6);for(let h=0;h<9;h++){let d=yu(.5+i()*.5);d.position.set(-5+i()*10,0,-3.6+i()*1.2),d.rotation.y=i(),Math.abs(d.position.x)>1.4&&n.add(d)}let s=M(1.4,.8,.7,T("#6A3A22",{roughness:.7}),-3.2,.4,-2.2);n.add(s),n.add(M(1.44,.1,.74,T("#C9A06A",{metalness:.4}),-3.2,.55,-2.2));let o=ut(.9,.9,t?"#5A6AA8":"#FFE2A8",t?.6:1.6);o.position.set(2.6,2.9,-4.48),n.add(o);let r=Ci(1.4,7,t?"#9FB0FF":"#FFD9A0",t?.08:.2);r.position.set(1.6,1.7,-2.6),r.rotation.set(-.2,0,-.75),n.add(r);let a=new H(new ot(.09,12,10),rr("#FFD089",2));a.position.set(0,3.1,-1.2),n.add(a),n.add(M(.01,1.2,.01,"#111",0,3.75,-1.2,!1));let l=new Oe("#FFB66E",9,9,1.4);l.position.set(0,3,-1),l.castShadow=!0,n.add(l),n.add(new pe("#FFD8A8","#3A2418",.55));let c=[];for(let h=0;h<40;h++){let d=Ue("#FFE8C0",.05,.6);d.position.set(.5+i()*2.4,.6+i()*2.6,-3+i()*2.6),n.add(d),c.push(d)}n.userData.dust=c};se.pasillo=(n,e)=>{n.background=new te("#1A1036"),n.fog=new Ee("#2A1850",.045),jt(n,1600,120,7),ar(n,"#C8A8E8",8,120,{roughness:.9}).position.z=-40;let t=ue(11),i=["#E8667F","#36AEA2","#F2C14E","#4A86C7","#7F6BC4","#F2913A","#5FB04A"];for(let u=0;u<26;u++)for(let p of[-1,1]){let g=-2-u*2.2,E=i[(u*2+(p>0?1:0))%i.length],m=M(.12,2.6,1.3,T("#F4ECD6"),p*2.4,1.3,g);n.add(m);let f=M(.08,2.3,1.05,T(E,{roughness:.6}),p*2.35,1.15,g);n.add(f);let A=new H(new ot(.05,8,6),rr("#F2C14E",.6));A.position.set(p*2.29,1.1,g+.35),n.add(A)}let s=new ie,o=new ie;o.position.set(0,0,.55),s.add(o);let r=M(.08,2.3,1.05,T("#F2A8C8",{roughness:.5}),0,1.15,-.525);o.add(r);let a=new H(new ot(.05,8,6),rr("#F2C14E",.8));a.position.set(-.06,1.1,-.9),o.add(a);let l=we(at(["SARA"],{bg:"#FBF7EC",fg:"#C9361F",size:110,w:400,h:160}),.6,.24);l.position.set(-.06,1.85,-.525),l.rotation.y=-Math.PI/2,o.add(l);let c=ut(.04,2.3,"#FFF0C8",2.2);c.rotation.y=-Math.PI/2,c.position.set(.05,1.15,-.525),s.add(c),s.position.set(2.35,0,-8.6),n.add(s),n.userData.door=o,n.userData.doorPos=[2.35,0,-8.6];for(let u=0;u<14;u++){let p=Ue(["#FFB2E0","#B2D8FF","#FFF2B0"][u%3],.25+t()*.3,.7);p.position.set((t()-.5)*4,.5+t()*3,-1-t()*30),n.add(p)}n.add(new pe("#D8C8FF","#4A3070",1));let h=new Oe("#FFE0F0",14,14,1.4);h.position.set(0,3,-4),n.add(h);let d=new Oe("#B8C8FF",10,14,1.4);d.position.set(0,3,-12),n.add(d)};se.playaSueno=(n,e)=>{n.fog=new Ee("#E8B8E0",.018),Je(n,-120,600,240,[[0,"#6A4AB8"],[.45,"#C88AD8"],[.75,"#F6B8C8"],[1,"#FFE2D0"]]);let t=Ue("#FFF6E0",16,.9);t.position.set(10,22,-110),t.material.fog=!1,n.add(t);let i=new H(new Qt(4,40),new Xe({color:"#FFF6E8",fog:!1}));i.position.set(10,22,-112),n.add(i);let s=ar(n,"#F8EEF2",200,200),o=new H(new ce(400,200),new ye({color:"#B48AE8",roughness:.12,metalness:.35,emissive:"#6A3AA8",emissiveIntensity:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-104),n.add(o),n.userData.sea=o;let r=M(400,.02,.3,T("#FFFFFF",{roughness:.5}),0,.04,-4.1,!1);n.add(r),n.userData.foam=r;let a=ue(4);for(let l=0;l<70;l++){let c=Ue("#FFFFFF",.08+a()*.1,.8);c.position.set((a()-.5)*16,.05,2-a()*6),n.add(c)}for(let l=0;l<4;l++){let c=new ie;c.add(M(.18,2.8,.18,T("#E8A0C0"),0,1.4,0));let h=Ue(["#7FD08A","#F2C14E","#5AC8FF","#FF8AC8"][l],1.6,.8);h.position.y=3,c.add(h),c.position.set([-6,-3.6,4.5,7][l],0,[-2.6,-3.4,-3,-2][l]),n.add(c)}n.add(new pe("#FFE0F6","#B88AC8",1.15)),n.add(ze("#FFD8E8",2,[8,14,-6],14,60))};se.baile=(n,e)=>{n.background=new te("#0E0A28"),n.fog=new Ee("#1A1240",.03),jt(n,2400,160,3),Je(n,-100,500,200,[[0,"#0A0820"],[.6,"#2A1A58"],[1,"#6A3A78"]]),ar(n,"#3A2A5A");let t=new H(new Qt(3.2,48),new ye({color:"#F4E8F8",roughness:.25,metalness:.2,emissive:"#8A6AB8",emissiveIntensity:.25}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,-1),t.receiveShadow=!0,n.add(t),r4(n,260,[16,12,3]);for(let[a,l]of[[-4.2,-2.4],[4.2,-2.4],[-5.2,-5],[5.2,-5],[0,-6]]){let c=Ya();c.position.set(a,0,l),n.add(c)}let i=ue(9),s=[];for(let a=0;a<22;a++){let l=o4(["#FFB25A","#FF8A6A","#FFD27A"][a%3]);l.position.set((i()-.5)*12,2.6+i()*4,-1-i()*9),l.userData.y0=l.position.y,l.userData.ph=i()*6,n.add(l),s.push(l)}n.userData.farol=s,n.add(new pe("#B8A8FF","#2A1A3A",.7));let o=new un("#FFE2C8",50,20,.6,.6,1.2);o.position.set(0,8,3),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target);let r=new Oe("#FFB25A",8,12,1.5);r.position.set(0,3.5,-2),n.add(r)};se.estadio=(n,e)=>{n.background=new te("#0A1020"),n.fog=new Ee("#18203A",.02),jt(n,800,160,5);let t=fe(512,512,h=>{for(let d=0;d<8;d++)h.fillStyle=d%2?"#3E8A3E":"#4A9A46",h.fillRect(0,d*64,512,64);h.strokeStyle="#F4F4F4",h.lineWidth=6,h.strokeRect(20,20,472,472),h.beginPath(),h.moveTo(20,256),h.lineTo(492,256),h.stroke(),h.beginPath(),h.arc(256,256,60,0,7),h.stroke()}),i=new H(new ce(40,40),new ye({map:t,roughness:.9}));i.rotation.x=-Math.PI/2,i.position.z=-14,i.receiveShadow=!0,n.add(i);let s=new ie,o=T("#FFFFFF",{roughness:.4});s.add(M(.12,2.4,.12,o,-3.6,1.2,0),M(.12,2.4,.12,o,3.6,1.2,0),M(7.3,.12,.12,o,0,2.4,0));let r=new H(new ce(7.2,2.4),new Xe({color:"#FFFFFF",transparent:!0,opacity:.18,side:St}));r.position.set(0,1.2,-1),s.add(r),s.position.set(0,0,-7),n.add(s);for(let h=0;h<4;h++)n.add(M(60,1,2,T(["#2A3A6A","#3A2A5A","#2A3A6A","#3A2A5A"][h]),0,.5+h*1.1,-14-h*2));let a=[],l=ue(2);for(let h=0;h<4;h++)for(let d=0;d<48;d++)a.push([-24+d+l()*.4,1+h*1.1,-14-h*2]);_s(n,a,{h:1.3,tint:"#C8C8E8",raised:.7});for(let h of[-1,1]){let d=Ue("#FFFFFF",6,.9);d.position.set(h*16,14,-20),n.add(d)}n.add(new pe("#D8E0FF","#2A3A2A",1));let c=ze("#FFFFFF",2.6,[6,16,8],14,60);n.add(c)};se.concierto=(n,e)=>{n.background=new te("#0C0820"),n.fog=new Ee("#140C2C",.025);let t=M(14,.6,6,T("#2A1E48",{metalness:.3,roughness:.4}),0,.3,-2.5);t.receiveShadow=!0,n.add(t),ar(n,"#140E26").position.y=-.01;let i=ut(14,6,"#3A1E6A",.5);i.position.set(0,3.6,-5.5),n.add(i);let s=ue(4);for(let l=0;l<9;l++){let c=Ue(["#FF5A9A","#5AC8FF","#F2C14E"][l%3],1.2,.9);c.position.set(-6+l*1.5,6,-5),n.add(c);let h=Ci(1.2,8,["#FF5A9A","#5AC8FF","#F2C14E"][l%3],.1);h.position.set(-6+l*1.5,3,-4.5),h.rotation.z=(l-4)*.08,n.add(h)}let o=new ie;o.add(M(.03,1.4,.03,T("#2A2A30",{metalness:.6}),0,.7+.6,0));let r=new H(new ot(.06,12,10),T("#888",{metalness:.8}));r.position.y=2.05,o.add(r),o.position.set(.5,0,-.6),n.add(o);for(let l=0;l<40;l++){let c=Ue(["#FFF2C0","#B8E0FF","#FFB2E0"][l%3],.18,.8);c.position.set(-7+s()*14,1.2+s()*1.2,2.5+s()*3),n.add(c)}n.add(new pe("#B8A8FF","#2A1A3A",.8));let a=new un("#FFF2D8",70,22,.45,.5,1.2);a.position.set(0,9,4),a.target.position.set(0,.6,-.6),a.castShadow=!0,n.add(a,a.target)};se.gris=(n,e)=>{n.background=new te("#1C1E24"),n.fog=new Ee("#262830",.06),ar(n,"#4A4C54"),n.add(M(14,7,.2,T("#5A5C64",{roughness:1}),0,3.5,-4)),n.add(M(.2,7,12,T("#52545C",{roughness:1}),-4.2,3.5,0)),n.add(M(.2,7,12,T("#52545C",{roughness:1}),4.2,3.5,0));let t=ut(1.2,1.4,"#8A94A8",.35);t.position.set(1.8,2.8,-3.88),n.add(t);for(let o of[1.8])n.add(M(.06,1.4,.05,"#3A3C44",o,2.8,-3.86)),n.add(M(1.2,.06,.05,"#3A3C44",o,2.8,-3.86));n.add(new pe("#A8B0C8","#2A2A30",.6));let i=new un("#C8D0E8",28,14,.5,.7,1.3);i.position.set(-1.4,6,1),i.target.position.set(-2.6,0,-2.8),i.castShadow=!0,n.add(i,i.target);let s=new Oe("#FFD8A0",0,10,1.2);s.position.set(-2,2.4,-1.4),n.add(s),n.userData.warm=s};se.labSueno=(n,e)=>{se.lab(n,e),du(n,-1.4,-1.6,"#4A86C7");let t=new ie;t.add(M(.12,1.4,.12,T("#3A3A44"),0,.7,0)),t.add(M(1,.7,.1,T("#20242E"),0,1.7,0));let i=ut(.9,.6,"#7FD08A",.6);i.position.set(0,1.7,.06),t.add(i),t.position.set(1,0,-2.4),t.rotation.y=-.4,n.add(t),n.userData.mon=i};var Ka=(n,e,t=200,i=200,s={})=>{let o=new H(new ce(t,i),T(e,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},_u=(n,e=1.6)=>new ye({color:n,emissive:n,emissiveIntensity:e}),a4=(n="#8C8A84",e=3)=>{let t=fe(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let s=ue(e);for(let o=0;o<900;o++)i.fillStyle=`rgba(${s()<.5?"255,255,255":"0,0,0"},${s()*.07})`,i.fillRect(s()*512,s()*512,2+s()*6,2+s()*6);i.strokeStyle="rgba(0,0,0,.18)",i.lineWidth=3;for(let o=128;o<512;o+=128)i.beginPath(),i.moveTo(0,o),i.lineTo(512,o),i.stroke();for(let o=0;o<5;o++){i.strokeStyle="rgba(40,30,20,.12)",i.lineWidth=8,i.beginPath();let r=s()*512;i.moveTo(r,0),i.lineTo(r+(s()-.5)*30,140+s()*300),i.stroke()}});return t.wrapS=t.wrapT=Gt,t},bs=(n,e,t,i,s,o,r,a=3)=>{let l=a4(r);l.repeat.set(Math.max(1,Math.max(n,t)/a),Math.max(1,e/a));let c=new H(new En(n,e,t),new ye({map:l,roughness:.95}));return c.position.set(i,s,o),c.receiveShadow=!0,c.castShadow=!0,c};function l4(n="#B8B4A8"){let e=new ie,t=new H(new Ye(.09,.09,.22,18),T(n,{metalness:.6,roughness:.35}));t.position.y=.11,t.castShadow=!0,e.add(t);let i=new H(new Ye(.092,.092,.12,18,1,!0),new ye({map:fe(256,64,s=>{s.fillStyle="#7A8A3A",s.fillRect(0,0,256,64),s.fillStyle="#F4E8C8",s.font="800 30px Inter",s.textAlign="center",s.fillText("JUD\xCDAS \xB7 1987",128,44)}),roughness:.7}));return i.position.y=.11,e.add(i),e}function c4(){let n=new ie;n.add(M(1,.8,.6,T("#4A6A4A",{roughness:.6,metalness:.3}),0,.4,0)),n.add(M(.3,.3,.02,T("#222"),-.25,.5,.31));let e=new H(new ot(.04,10,8),_u("#5AE05A",2.5));e.position.set(.3,.62,.31),n.add(e);for(let t=0;t<5;t++)n.add(M(.02,.4,.02,T("#2A3A2A"),.05+t*.06,.4,.31));return n.userData.led=e,n}function h4(){let n=new ie;n.add(M(.36,.5,.08,T("#3A3C3A",{metalness:.5}),0,0,0));let e=new ie;e.position.set(0,0,.06),n.add(e);let t=M(.05,.4,.05,T("#9A9A9A",{metalness:.8,roughness:.3}),0,.2,0);e.add(t);let i=new H(new ot(.07,14,10),T("#D8251A",{roughness:.3}));return i.position.y=.42,e.add(i),e.rotation.x=-.5,n.userData.piv=e,n.userData.knob=i,n}function bu(){let n=new ie;n.add(M(8,2.4,2.5,T("#F2B830",{roughness:.5}),0,1.6,0)),n.add(M(8.02,.25,2.52,T("#2A2A2A"),0,.9,0));for(let t=0;t<7;t++)for(let i of[-1,1])n.add(M(.85,.7,.02,T("#9AC8E8",{metalness:.4,roughness:.15}),-3.3+t*1.05,2.1,i*1.26));for(let t of[-2.6,2.6])for(let i of[-1,1]){let s=new H(new Ye(.45,.45,.3,16),T("#1A1A1A"));s.rotation.x=Math.PI/2,s.position.set(t,.45,i*1.2),n.add(s)}let e=Ue("#FFF2C0",.5,.9);return e.position.set(4.02,1.1,.8),n.add(e),n}function wu(n,e,t={}){let i=at(n,{bg:"#3A4A2A",fg:"#F4E8C8",size:90,w:1100,h:260,...t});return we(i,e,e*(t.h||260)/(t.w||1100))}se.bunker=(n,e)=>{let t=!!e.dark,i=!!e.open;n.background=new te("#0E0F10"),n.fog=new Ee(t?"#050608":"#2A2A28",t?.08:.045);let s=bs(12,.2,10,0,-.1,-.5,"#6E6C66",2.5);n.add(s),n.add(bs(12,4,.3,0,2,-3.55,"#8C8A84")),n.add(bs(.3,4,10,-4.2,2,-.5,"#84827C")),n.add(bs(.3,4,10,4.2,2,-.5,"#84827C")),n.add(bs(12,.3,10,0,3.6,-.5,"#7A7872"));for(let R of[-2.4,0,2.4])n.add(M(.25,.3,10,T("#6A6862"),R,3.35,-.5));let o=new ie;o.add(M(2,.2,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),0,2.5,0),M(.2,2.6,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),-.95,1.25,0),M(.2,2.6,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),.95,1.25,0)),o.position.set(0,0,-3.36),n.add(o);let r=new ie;r.position.set(-.85,0,-3.3),n.add(r);let a=T("#6E7670",{metalness:.7,roughness:.35}),l=M(1.7,2.4,.16,a,.85,1.2,0);r.add(l);for(let R of[.5,1.9])r.add(M(1.6,.08,.04,T("#5A605C",{metalness:.7}),.85,R,.1));let c=new H(new Yt(.26,.035,8,28),T("#B8241A",{metalness:.4,roughness:.4}));c.position.set(.85,1.25,.14),r.add(c);for(let R=0;R<3;R++){let P=M(.5,.03,.03,T("#B8241A"),.85,1.25,.14);P.rotation.z=R*Math.PI/3,r.add(P)}r.rotation.y=i?-1.45:0,n.userData.door=r,n.userData.wheel=c;let h=h4();h.position.set(1.55,1.45,-3.36),n.add(h),n.userData.lever=h.userData.piv,n.userData.leverKnob=h.userData.knob;let d=we(at(["\xA1NO TOCAR!"],{bg:"#F2C14E",fg:"#2A2A34",size:80,w:500,h:130}),.5,.13);d.position.set(1.55,1.82,-3.38),n.add(d);let u=R=>{let P=new ie,b=T("#4A5450",{metalness:.6,roughness:.4});for(let S of[-.45,.45])for(let x of[-1,1])P.add(M(.06,2.3,.06,b,S,1.15,x));for(let S of[.45,1.6])P.add(M(.96,.06,2.1,b,0,S,0)),P.add(M(.86,.14,1.96,T("#7A8A6A",{roughness:1}),0,S+.1,0)),P.add(M(.5,.1,.3,T("#D8D2C0"),0,S+.21,-.8));return P.position.set(R,0,-1.1),P};n.add(u(-3.3)),n.add(u(3.3));let p=new ie;for(let R of[.9,1.5])p.add(M(1.4,.05,.35,T("#5A4A3A"),0,R,0));for(let R of[-.7,.7])p.add(M(.05,1.6,.35,T("#5A4A3A"),R,.8,0));p.position.set(-2,0,-3.2),n.add(p);let g=[];for(let R=0;R<6;R++){let P=l4();P.position.set(-2.5+R%3*.26,R<3?.93:1.53,-3.2),p.parent.add(P),g.push(P)}n.userData.cans=g;let E=c4();E.position.set(2.6,0,-3),n.add(E),n.userData.gen=E.userData.led;let m=new ie;m.add(M(.06,.7,.9,T("#3A3C3A",{metalness:.5}),0,0,0));for(let R=0;R<6;R++)m.add(M(.08,.04,.8,T("#5A5C5A",{metalness:.6}),.02,-.28+R*.11,0));if(m.position.set(-4.02,2.75,-1.1),n.add(m),e.mesa!==!1){n.add(M(1.4,.06,.8,T("#5A4632"),0,.75,.3));for(let R of[-.6,.6])for(let P of[-.32,.32])n.add(M(.05,.75,.05,T("#3A2E22"),R,.375,.3+P))}if(e.museo){let R=wu(["MUSEO DE LA GUERRA FR\xCDA"],2.4,{size:80});R.position.set(-2,2.6,-3.38),n.add(R)}let f=we(fe(360,480,R=>{R.fillStyle="#E8D8A0",R.fillRect(0,0,360,480),R.fillStyle="#7A2A1A",R.font="900 46px Fraunces",R.textAlign="center",R.fillText("REFUGIO",180,70),R.fillStyle="#3A3A2A",R.fillRect(80,140,200,140),R.fillStyle="#E8D8A0",R.beginPath(),R.moveTo(60,150),R.lineTo(180,90),R.lineTo(300,150),R.fill(),R.fillStyle="#7A2A1A",R.font="700 30px Inter",R.fillText("1962",180,340)}),.5,.66);f.position.set(2.6,2.3,-3.38),n.add(f);let A=[];for(let R of[-1.6,1.6]){let P=new H(new ot(.09,12,10),_u("#FFD089",t?0:2.2));P.position.set(R,3.1,-.6),n.add(P),A.push(P),n.add(M(.22,.02,.22,T("#333"),R,3.2,-.6,!1))}let v=[];if(!t)for(let R of[-1.6,1.6]){let P=new Oe("#FFC27A",11,10,1.4);P.position.set(R,2.9,-.4),P.castShadow=R<0,n.add(P),v.push(P)}let y=new pe(t?"#3A4A6A":"#E8DCC8",t?"#0A0A0E":"#3A3430",t?.12:.55);if(n.add(y),n.userData.lights=v,n.userData.bulbs=A,n.userData.hemi=y,i){let R=ut(1.7,2.4,"#FFF4D8",3.2);R.position.set(0,1.2,-3.5),n.add(R);let P=Ci(2.2,8,"#FFE8B8",.3);P.position.set(0,1.4,-.6),P.rotation.set(-1.25,0,0),n.add(P);let b=new un("#FFF0D0",60,14,.6,.6,1.2);b.position.set(0,2.2,-3.6),b.target.position.set(0,0,1.5),b.castShadow=!0,n.add(b,b.target),n.userData.sunObjs=[R,P,b]}let I=ue(5),C=[];for(let R=0;R<26;R++){let P=Ue("#FFE8C0",.04,t?.2:.5);P.position.set((I()-.5)*6,.5+I()*2.6,-3+I()*4),n.add(P),C.push(P)}n.userData.dust=C};se.bosqueBunker=(n,e)=>{let t=!!e.storm;n.fog=new Ee(t?"#1A1E28":"#C8D0B8",t?.045:.022),Je(n,-100,500,200,t?[[0,"#05070C"],[.6,"#1A2030"],[1,"#2A3040"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),Ka(n,t?"#2A3A24":"#6E8A48");let i=ue(14);for(let a=0;a<30;a++){let l=(i()-.5)*34,c=-3-i()*24;Math.abs(l)<4&&c>-9||dt(n,l,c,1.2+i()*.8,t?["#1E2E1E","#24381F","#2E4628","#3A4A2A"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],a)}let s=new H(new ot(3.2,24,12,0,Math.PI*2,0,Math.PI/2),T(t?"#3A4A30":"#6E8A50",{roughness:1}));s.scale.set(1.3,.7,1),s.position.set(0,0,-6.5),n.add(s),n.add(bs(3.2,2.6,.8,0,1.3,-4,"#8C8A84")),n.add(M(1.5,2,.1,T("#5E6660",{metalness:.6,roughness:.4}),0,1,-3.56));let o=wu(["MUSEO DE LA GUERRA FR\xCDA"],3,{size:84});o.position.set(0,2.95,-3.55),n.add(o);let r=bu();if(r.position.set(e.busX??6.5,0,-1.4),r.rotation.y=Math.PI,n.add(r),n.userData.bus=r,t){n.add(new pe("#6A7A9A","#1A1E1A",.75));let a=new pe("#DDE6FF","#5A6070",0);n.add(a),n.userData.flash=a;let l=ze("#7A8AB8",.5,[-8,14,8],14,60);n.add(l);let c=[],h=new Xe({color:"#AFC4E8",transparent:!0,opacity:.45});for(let d=0;d<260;d++){let u=new H(new En(.012,.45,.012),h);u.userData.p=[(i()-.5)*16,i()*8,4-i()*14,i()],n.add(u),c.push(u)}n.userData.rain=d=>c.forEach(u=>{let[p,g,E,m]=u.userData.p;u.position.set(p+(d*1.2+m)%1*-.3,7-(g+d*14)%8,E),u.rotation.z=.12})}else n.add(new pe("#E9EEFF","#5A6A4A",.95)),n.add(ze("#FFD29A",2.6,[-12,16,10],16,70))};se.puente=(n,e)=>{let t=!!e.normal;n.fog=new Ee("#C8D8E0",t?.02:.012),Je(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),n.add(new pe("#E9EEFF","#5A6A4A",1)),n.add(ze("#FFE2B0",2.6,[-10,18,12],16,80));let i=ue(21),s=["#2E4F2C","#3B6636","#55813F","#A9B65A"];if(t){Ka(n,"#6E8A48");let l=new H(new ce(3.4,60),T("#5A8AB0",{roughness:.15,metalness:.3}));l.rotation.x=-Math.PI/2,l.position.set(0,.02,-10),n.add(l),n.add(M(1.4,.14,5,T("#8E6242"),0,.35,0));for(let c of[-1,1]){n.add(M(.08,.5,5,T("#6A4630"),c*.66,.65,0));for(let h=0;h<5;h++)n.add(M(.1,.6,.1,T("#6A4630"),c*.66,.3,-2+h))}for(let c=0;c<16;c++)dt(n,(i()<.5?-1:1)*(4+i()*10),-2-i()*20,1.2+i()*.6,s,c);n.userData.y=.42;return}for(let l of[-1,1]){let c=bs(20,40,30,l*16,-20,-6,"#8A7A62",6);n.add(c),Ka(n,"#6E8A48",20,30).position.set(l*16,.01,-6);for(let d=0;d<8;d++)dt(n,l*(8+i()*10),-4-i()*18,1.2+i()*.6,s,d+(l>0?9:0))}let o=new H(new ce(14,200),new ye({color:"#4A8AB0",roughness:.2,metalness:.3,emissive:"#1A3A50",emissiveIntensity:.3}));o.rotation.x=-Math.PI/2,o.position.set(0,-38,-40),n.add(o);for(let l=0;l<8;l++){let c=new H(new Mn(1.5+i()*2),T("#7A6A52"));c.position.set((i()-.5)*10,-38,-10-i()*60),n.add(c)}let r=l=>-.55*(1-(l/6)**2);n.userData.sag=r;let a=T("#9A7448",{roughness:.9});for(let l=0;l<=40;l++){let c=-6+l*.3,h=M(.22,.05,1.1,a,c,r(c),0);h.rotation.z=Math.atan(.55*2*c/36),n.add(h)}for(let l of[-1,1]){let c=[];for(let d=0;d<=24;d++){let u=-6+d*.5;c.push(new D(u,r(u)+1,l*.55))}let h=new H(new $i(new wi(c),60,.025,6),T("#C8B088"));n.add(h);for(let d=0;d<=24;d+=2){let u=-6+d*.5;n.add(M(.015,1,.015,T("#C8B088"),u,r(u)+.5,l*.55))}for(let d of[-6.1,6.1])n.add(M(.18,1.6,.18,T("#6A4630"),d,.8,l*.55))}n.userData.y=0};se.marte=(n,e)=>{n.background=new te("#10141A"),n.fog=new Ee("#1A2028",.05);let t=new H(new Ye(2.4,2.4,30,28,1,!0),new ye({color:"#C8CCD0",side:tn,roughness:.6,metalness:.2}));t.rotation.x=Math.PI/2,t.position.set(0,1.9,-10),n.add(t),n.add(M(3.6,.1,30,T("#6A707A",{metalness:.4}),0,0,-10));for(let o=0;o<10;o++){let r=new H(new Yt(2.38,.05,6,28),T("#8A9098",{metalness:.6}));r.position.set(0,1.9,2-o*3),n.add(r);let a=ut(1,.2,"#DDEEFF",1.6);a.rotation.x=Math.PI/2,a.position.set(0,4.2,1-o*3),n.add(a)}for(let o of[-1,1])for(let r=0;r<4;r++){n.add(M(.6,.5,1.8,T("#7A8A9A"),o*1.5,.45,-1-r*3)),n.add(M(.05,.6,.5,T("#2A3A4A"),o*1.75,1.6,-r*3));let a=ut(.5,.32,["#7FD08A","#5AC8FF"][r%2],.6);a.rotation.y=-o*Math.PI/2,a.position.set(o*1.72,1.6,-r*3),n.add(a)}let i=we(at(["MARS-500 \xB7 MOSC\xDA"],{bg:"#2A3A6A",fg:"#FFFFFF",size:80,w:900,h:150}),2,.33);i.position.set(0,3,-6),n.add(i),n.add(new pe("#E8F0FF","#4A505A",.9));let s=new Oe("#E8F0FF",12,12,1.4);s.position.set(0,3,0),n.add(s)};se.biosfera=(n,e)=>{n.fog=new Ee("#F2D8B0",.012),Je(n,-200,700,260,[[0,"#5F96C8"],[.6,"#F0C890"],[1,"#FFE2B8"]]),Ka(n,"#D8B07A");let t=ue(31);for(let l=0;l<8;l++){let c=new H(new qt(8+t()*8,6+t()*6,6),T("#C88A5A",{roughness:1}));c.position.set(-60+l*18,0,-70-t()*30),n.add(c)}for(let l=0;l<9;l++){let c=new ie;c.add(M(.3,1.6+t(),.3,T("#4A8A4A"),0,.8,0)),c.position.set((t()-.5)*20,0,1-t()*6),Math.abs(c.position.x)>3&&n.add(c)}let i=new ye({color:"#CFE8F0",transparent:!0,opacity:.32,roughness:.05,metalness:.5,side:St}),s=new Xe({color:"#F4F4F0",wireframe:!0}),o=(l,c,h)=>{let d=new qt(l,l*1.1,4,4);for(let u of[i,s]){let p=new H(d,u);p.rotation.y=Math.PI/4,p.position.set(c,l*.55,h),n.add(p)}};o(5,-3,-12),o(3.4,5,-10);let r=new ot(3.6,20,10,0,Math.PI*2,0,Math.PI/2);for(let l of[i,s]){let c=new H(r,l);c.position.set(11,0,-14),n.add(c)}for(let l=0;l<10;l++)dt(n,-6+t()*6,-10-t()*4,.7+t()*.5,["#2E5F2C","#3B7636","#55913F","#A9C65A"],50+l);let a=we(at(["BIOSFERA 2 \xB7 ARIZONA"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:1e3,h:150}),2.4,.36);a.position.set(-1,4.6,-6),n.add(a),n.userData.tag=a,n.add(new pe("#FFF0DC","#B08A6A",1.05)),n.add(ze("#FFD29A",3,[-14,16,10],20,70))};se.noria=(n,e)=>{se.parque(n,{dusk:!0});let t=new ie,i=T("#E8E2D2",{metalness:.4,roughness:.4}),s=new H(new Yt(5,.08,8,60),i);t.add(s);let o=s.clone();o.scale.setScalar(.7),t.add(o);for(let a=0;a<12;a++){let l=M(10,.06,.06,i,0,0,0);l.rotation.z=a*Math.PI/12,t.add(l)}let r=[];for(let a=0;a<12;a++){let l=a*Math.PI/6,c=new ie;c.add(M(.7,.6,.6,T(["#E8667F","#F2C14E","#4A86C7","#36AEA2"][a%4]),0,-.35,0)),c.position.set(Math.cos(l)*5,Math.sin(l)*5,0),t.add(c),r.push(c);let h=Ue("#FFE2A8",.6,.8);h.position.set(Math.cos(l)*5,Math.sin(l)*5,.1),t.add(h)}t.position.set(2.5,6.2,-9),n.add(t);for(let a of[-1,1]){let l=M(.2,7.5,.2,i,2.5+a*1.8,3.2,-9);l.rotation.z=a*.25,n.add(l)}n.userData.wheel=t,n.userData.cabs=r};var lr=(n,e=1.6)=>new ye({color:n,emissive:n,emissiveIntensity:e}),zn=(n="#A8ACB0")=>T(n,{metalness:.75,roughness:.32}),Qa=(n="#9EA2A6")=>{let e=fe(256,256,t=>{t.fillStyle=n,t.fillRect(0,0,256,256);let i=ue(7);for(let s=0;s<500;s++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},${i()*.06})`,t.fillRect(0,i()*256,256,1+i()*2)});return new ye({map:e,metalness:.7,roughness:.35})},Ru=(n,e,t,i="#1A1C20",s="#FF5A3A",o=150)=>we(at([n],{bg:i,fg:s,size:o,w:300,h:200}),e,t);function Cu(n=7){let e=document.createElement("canvas");e.width=256,e.height=160;let t=e.getContext("2d"),i=new Nn(e);i.colorSpace=Bt;let s=(r,a="")=>{t.fillStyle="#0C0D10",t.fillRect(0,0,256,160),t.fillStyle="#FF6A3A",t.font="700 110px 'IBM Plex Mono'",t.textAlign="center",t.fillText(String(r),150,122),a&&(t.font="700 70px Inter",t.fillText(a,50,110)),i.needsUpdate=!0};s(n);let o=new H(new ce(.5,.31),new Xe({map:i,toneMapped:!1}));return o.userData.set=s,o}function d4(){let n=new ie;n.add(M(.36,.9,.03,zn("#8E9296"),0,0,0));let e=[];["12","11","10","9","8","7","6","5","4","3","2","1","0","\u25C0\u25B6"].forEach((r,a)=>{let l=new H(new Ye(.04,.04,.02,16),lr("#F4E8C8",.15));l.rotation.x=Math.PI/2;let c=a%2,h=Math.floor(a/2);l.position.set(-.07+c*.14,.3-h*.085,.025),n.add(l);let d=we(at([r],{bg:"rgba(0,0,0,0)",fg:"#1A1A1A",size:120,w:200,h:160}),.055,.044);d.position.set(-.07+c*.14,.3-h*.085,.037),n.add(d),e.push(l)});let i=new H(new Ye(.05,.05,.025,16),lr("#F2C14E",.3));i.rotation.x=Math.PI/2,i.position.set(0,-.33,.025),n.add(i);let s=we(at(["\u{1F514}"],{bg:"rgba(0,0,0,0)",fg:"#2A2A34",size:120,w:200,h:160}),.06,.048);s.position.set(0,-.33,.04),n.add(s);let o=new ie;for(let r=0;r<5;r++)o.add(M(.16,.012,.01,T("#2A2A2A"),0,-.03*r,.02));return o.position.set(0,-.18,0),n.add(o),n.userData.btns=e,n.userData.alarm=i,n}se.ascensor=(n,e)=>{n.background=new te("#08090C"),n.fog=new Ee("#08090C",.03);let t=1.2,i=-1.6,s=2.8,o=Qa("#A4A8AC"),r=M(2.6,.1,2.4,T("#3A3634",{roughness:.8}),0,-.05,-.4);r.receiveShadow=!0,n.add(r);let a=new H(new ce(2.4,2),new ye({map:(()=>{let C=fe(256,256,R=>{R.fillStyle="#4A4440",R.fillRect(0,0,256,256),R.strokeStyle="#3A3430",R.lineWidth=3;for(let P=0;P<256;P+=32)R.beginPath(),R.moveTo(P,0),R.lineTo(P,256),R.stroke(),R.beginPath(),R.moveTo(0,P),R.lineTo(256,P),R.stroke()});return C.wrapS=C.wrapT=Gt,C.repeat.set(3,3),C})(),roughness:.7}));a.rotation.x=-Math.PI/2,a.position.set(0,.005,-.6),a.receiveShadow=!0,n.add(a),n.add(M(.08,s,2.4,o,-t-.04,s/2,-.4)),n.add(M(.08,s,2.4,o,t+.04,s/2,-.4)),n.add(M(2.6,.08,2.4,T("#5A5E62",{metalness:.4,roughness:.5}),0,s+.04,-.4)),n.add(M(.65,s,.08,o,-t+.325-.02,s/2,i)),n.add(M(.65,s,.08,o,t-.325+.02,s/2,i)),n.add(M(1.2,s-2.2,.08,o,0,2.2+(s-2.2)/2,i));let l=zn("#B4B8BC"),c=M(.56,2.2,.04,l,-.28,1.1,i+.03),h=M(.56,2.2,.04,l,.28,1.1,i+.03);n.add(c,h),n.add(M(.01,2.2,.045,T("#555"),0,1.1,i+.04));let d=M(1.1,2.2,.02,T("#050505"),0,1.1,i-.02);n.add(d),n.userData.doors=C=>{c.position.x=-.28-.55*C,h.position.x=.28+.55*C};let u=Cu(e.piso??7);u.position.set(0,2.5,i+.05),n.add(u),n.userData.display=u;let p=d4();p.position.set(.85,1.25,i+.05),n.add(p),n.userData.botonera=p;for(let C of[-1,1])n.add(M(.04,.04,1.8,zn("#C8CCD0"),C*(t-.06),.95,-.5));let g=new H(new ce(1.5,1.5),new ye({color:"#C8D4DC",metalness:.9,roughness:.08,emissive:"#22303A",emissiveIntensity:.35}));g.rotation.y=Math.PI/2,g.position.set(-t+.005,1.55,-.6),n.add(g),n.userData.mirror=g,n.add(M(.02,1.56,1.56,T("#6A6E72",{metalness:.6}),-t+.001,1.55,-.6));let E=we(at(["M\xC1X. 6 PERSONAS \xB7 450 KG"],{bg:"#2A2C30",fg:"#D8DCE0",size:44,w:600,h:90}),.5,.075);E.position.set(.85,1.82,i+.05),n.add(E);let m=ut(1.6,.9,"#FFF6E8",1.6);m.rotation.x=Math.PI/2,m.position.set(0,s-.01,-.5),n.add(m);let f=new Oe("#FFF4E4",10,7,1.4);f.position.set(0,s-.3,-.3),f.castShadow=!0,n.add(f);let A=new H(new En(.3,.06,.14),lr("#FFB040",0));A.position.set(-.7,s-.05,-1.3),n.add(A);let v=new Oe("#FFA840",0,6,1.4);v.position.set(-.6,s-.4,-1),n.add(v);let y=new pe("#E8ECF0","#3A3634",.5);n.add(y);let I=new Oe("#FFE8C8",0,8,1.6);I.position.set(0,1.8,2.4),n.add(I),n.userData.luz=(C,R=0)=>{let P=Math.max(0,Math.min(1,C))*(1-R);m.material.emissiveIntensity=1.6*P,f.intensity=10*P,A.material.emissiveIntensity=2.4*(1-P),v.intensity=9*(1-P),y.intensity=.14+.36*P,y.color.set(P>.5?"#E8ECF0":"#FFC890"),I.intensity=3.2*(1-P)},n.userData.luz(e.luz??1)};se.rellano=(n,e)=>{let t=!!e.night;n.background=new te("#14120F"),n.fog=new Ee("#2A2620",.035),n.add(Rn(14,10,e.portal?"#D8D0C0":"#B8A890",e.portal?"#C8C0B0":"#A89880",8));let i=e.portal?"#E8E0D0":"#D8C8A8";n.add(M(6.38,3.4,.3,T(i),-3.81,1.7,-3.2)),n.add(M(6.38,3.4,.3,T(i),3.81,1.7,-3.2)),n.add(M(1.24,1.2,.3,T(i),0,2.8,-3.2)),n.add(M(.3,3.4,10,T(i),-5,1.7,0)),n.add(M(.3,3.4,10,T(i),5,1.7,0)),n.add(M(14,.2,10,T("#F0EAE0"),0,3.4,0));for(let E of[-1,1])n.add(M(6.3,.9,.02,T(e.portal?"#8A6A4A":"#9A7A5A"),E*3.85,.45,-3.04));n.add(M(1.5,.12,.1,zn("#9EA2A6"),0,2.26,-3.02));for(let E of[-1,1])n.add(M(.12,2.3,.1,zn("#9EA2A6"),E*.69,1.13,-3.02));let s=new ie;s.add(M(1.3,.05,1.6,T("#4A4440"),0,0,-.8)),s.add(M(1.3,2.2,.05,Qa(),0,1.1,-1.6));for(let E of[-1,1])s.add(M(.05,2.2,1.6,Qa(),E*.65,1.1,-.8));let o=ut(1.1,1.2,"#FFF6E8",1.8);o.rotation.x=Math.PI/2,o.position.set(0,2.18,-.8),s.add(o),s.position.set(0,0,-3.05),n.add(s);let r=new Oe("#FFF4E4",0,5,1.4);r.position.set(0,1.8,-3.6),n.add(r);let a=zn("#B4B8BC"),l=M(.62,2.2,.05,a,-.31,1.1,-3),c=M(.62,2.2,.05,a,.31,1.1,-3);n.add(l,c),n.userData.doors=E=>{l.position.x=-.31-.6*E,c.position.x=.31+.6*E,r.intensity=8*E},n.userData.doors(e.open||0);let h=Cu(e.piso??8);h.scale.setScalar(.8),h.position.set(0,2.55,-3.02),n.add(h),n.userData.display=h;let d=M(.1,.2,.03,zn(),.95,1.2,-3.03);n.add(d);let u=new H(new ot(.03,10,8),lr("#FFB040",1));u.position.set(.95,1.2,-3),n.add(u);let p=Ru(String(e.piso??8),.45,.3,"#2A2A34","#F2C14E");if(p.position.set(1.5,2.2,-3.03),n.add(p),e.portal){let E=new ie;for(let f=0;f<12;f++)E.add(M(.36,.26,.04,T("#8E6242"),-.6+f%4*.4,-Math.floor(f/4)*.3,0)),E.add(M(.2,.02,.02,T("#2A2A2A"),-.6+f%4*.4,-Math.floor(f/4)*.3+.05,.03));E.position.set(-3,1.9,-3.03),n.add(E),n.add(M(.04,2.6,2,T("#9FC8E8",{transparent:!0,opacity:.35,metalness:.3,roughness:.1}),4.84,1.3,.5));let m=we(at(["PORTAL"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:400,h:120}),.8,.24);m.position.set(-3,2.6,-3.03),n.add(m)}else for(let[E,m]of[[-3.2,"A"],[3.2,"B"]]){n.add(M(1,2.2,.06,T("#6B4A33"),E,1.1,-3.02));let f=we(at([String(e.piso??8)+"\xBA"+m],{bg:"#C8A858",fg:"#2A2A34",size:70,w:240,h:110}),.3,.14);f.position.set(E,1.85,-2.98),n.add(f);let A=new H(new ot(.04,10,8),zn("#D8B860"));A.position.set(E+.38,1.05,-2.96),n.add(A)}let g=[];for(let E of[-2.5,2.5]){let m=new H(new ot(.16,14,10),lr("#FFE8C0",t?1.4:2));m.position.set(E,3.15,-1),n.add(m),g.push(m);let f=new Oe("#FFE0B0",t?6:9,9,1.4);f.position.set(E,2.9,-.8),f.castShadow=E<0,n.add(f)}n.add(new pe("#F4ECE0","#4A4034",t?.35:.6))};var ji=3;se.hueco=(n,e)=>{n.background=new te("#05060C"),n.fog=new Ee("#0A0C18",.02),Je(n,-120,500,260,[[0,"#04050C"],[.6,"#0E1230"],[1,"#2A2450"]]),jt(n,1600,220,3),$n(n,-60,300,50,["#0C0E1E","#12142A","#181A34"],!0,6);let t=13*ji,i=T("#3A3A42",{roughness:.95});n.add(M(4.4,t+2,.3,i,0,t/2,-2.2));for(let g of[-1,1])n.add(M(.3,t+2,3.2,i,g*2.2,t/2,-.8));for(let g=0;g<=13;g++){let E=g*ji;if(n.add(M(4.1,.14,.1,T("#6A6A74"),0,E-.07,-2.02)),g===0&&n.add(M(4.1,.25,3.2,T("#5A5A64"),0,-.12,-.8)),g<=12){let m=we(at([g===0?"BAJO":"PISO "+g],{bg:"#F2C14E",fg:"#2A2A34",size:70,w:420,h:110}),.9,.24);m.position.set(-1.55,E+2.5,-2.03),n.add(m)}}for(let g of[-1,1])n.add(M(.08,t,.08,zn("#7A7E84"),g*1.75,t/2,-1.6));let s=new ie,o=Qa("#A4A8AC");s.add(M(2.6,.12,2.2,T("#3A3634"),0,0,0)),s.add(M(2.6,.1,2.2,T("#5A5E62",{metalness:.4}),0,2.85,0));for(let g of[-1,1])s.add(M(.08,2.8,2.2,o,g*1.3,1.4,0));s.add(M(2.6,2.8,.08,o,0,1.4,-1.1));let r=ut(1.6,1,"#FFF6E8",1.6);r.rotation.x=Math.PI/2,r.position.set(0,2.79,0),s.add(r);let a=new Oe("#FFF4E4",8,5,1.4);a.position.set(0,2.4,.3),s.add(a);let l=new Oe("#FFA840",0,5,1.4);l.position.set(0,2.4,.3),s.add(l),s.add(M(.4,.3,.4,T("#2A2A2E",{metalness:.6}),0,3.05,0));for(let g of[-1,1]){let E=M(.18,.3,.18,T("#C9361F",{metalness:.4}),g*1.6,.25,-.5);s.add(E)}s.position.set(0,0,-.6),n.add(s),n.userData.cab=s,n.userData.cabLuz=g=>{r.material.emissiveIntensity=1.6*g,a.intensity=8*g,l.intensity=7*(1-g)};let c=new H(new Ye(.6,.6,.3,24),zn("#6A6E74"));c.rotation.x=Math.PI/2,c.position.set(.6,t+.3,-1.4),n.add(c);let h=[];for(let g=0;g<4;g++){let E=new H(new Ye(.018,.018,1,6),zn("#2A2C30"));n.add(E),h.push([E,-.09+g*.06])}let d=M(.7,1.6,.3,T("#4A4C52",{metalness:.5}),1.25,0,-1.8);n.add(d);let u=new H(new Ye(.03,.03,1,6),zn("#2A2C30"));n.add(u),n.userData.setCab=(g,E=0)=>{s.position.y=g;let m=g+3.2;h.forEach(([v,y])=>{let I=Math.max(.01,(t-m)*(1-E));v.scale.y=I,v.position.set(y,t-I/2,-.6)});let f=t-4-g*.9%(t-6);d.position.y=Math.max(1,t-2-g);let A=t-d.position.y-.8;u.scale.y=Math.max(.01,A),u.position.set(1.25,t-A/2,-1.8)},n.userData.setCab(e.y??7.5*ji);for(let g=0;g<=12;g+=2){let E=new Oe("#8A9ACA",2.2,8,1.6);E.position.set(-1.5,g*ji+2.2,.4),n.add(E)}n.add(new pe("#6A78A8","#101018",.5));let p=ue(12);for(let g=0;g<13;g++)for(let E of[-1,1])for(let m=0;m<2;m++){let f=p()<.55,A=ut(.8,1,f?"#FFD890":"#1A1C2A",f?1.2:.2);A.position.set(E*(3.2+m*1.6),g*ji+1.6,-.6),n.add(A),n.add(M(1.4,ji,.2,T("#2A2A34"),E*(3.2+m*1.6),g*ji+ji/2,-.75))}e.fuegos&&(n.userData.fuegos=!0)};se.feria=(n,e)=>{n.background=new te("#2A2018"),n.fog=new Ee("#6A5A44",.03),n.add(Rn(40,30,"#8A7258","#7E6850",14));for(let l=-3;l<=3;l++){n.add(M(.25,12,.25,T("#4A4A4E",{metalness:.5}),l*4,6,-9));let c=new H(new Yt(2,.1,6,24,Math.PI),T("#4A4A4E",{metalness:.5}));c.position.set(l*4+2,12,-9),n.add(c)}for(let l=0;l<8;l++){let c=ut(3.6,4,"#FFF0D0",.55);c.position.set(-14+l*4,7,-9.15),n.add(c)}let t=["#C9361F","#F4F0E4","#2A4A8A"];for(let l=0;l<9;l++)n.add(M(.6,.4,.02,T(t[l%3]),-8+l*2,9.5,-6));let i=T("#6A4A30",{roughness:.8});for(let l of[-1,1])n.add(M(.25,9,.25,i,l*1.4,4.5,-3));n.add(M(3.2,.3,.4,i,0,9,-3));for(let l=1;l<9;l+=1.5)for(let c of[-1,1]){let h=M(.08,2.1,.08,i,c*1.4,l,-3.2);h.rotation.z=c*.7,n.add(h)}let s=new H(new Ye(.4,.4,.15,18),T("#3A3A3E",{metalness:.6}));s.rotation.x=Math.PI/2,s.position.set(0,9.3,-3),n.add(s);let o=new ie;o.add(M(2.4,.15,1.8,T("#8A6A44"),0,0,0));for(let l of[-1,1])o.add(M(.08,1,.08,i,l*1.1,.5,.8));o.add(M(2.3,.06,.06,i,0,1,.8));for(let l of[-1,1]){let c=M(.16,.2,.16,T("#3A3A3E",{metalness:.6}),l*1.3,.05,0);o.add(c)}o.position.set(0,5,-3),n.add(o),n.userData.plat=o;let r=new H(new Ye(.03,.03,1,6),T("#C8A870"));n.add(r),n.userData.rope=r,n.userData.setPlat=(l,c=0)=>{o.position.y=l;let h=(9.2-(l+.1))*(1-c);r.visible=h>.02,r.scale.y=Math.max(.01,h),r.position.set(0,9.2-h/2,-3)},n.userData.setPlat(e.y??5);let a=we(at(["NUEVA YORK \xB7 1854"],{bg:"#3A2A1A",fg:"#F4E0B0",size:80,w:900,h:140}),4,.62);a.position.set(0,10.6,-8.8),n.add(a),n.add(new pe("#FFE8C8","#5A4A38",.9)),n.add(ze("#FFD8A0",2.2,[-6,14,8],14,50))};var u4=n=>Math.max(0,Math.min(2.6,2.6-(n+3)/.32*.18));se.escalera=(n,e)=>{n.background=new te("#1E1A16"),n.fog=new Ee("#2A2620",.04),n.add(Rn(14,10,"#C8B898","#B8A888",8)),n.add(M(16,7,.3,T("#E0D4BC"),0,3.5,-2.4));for(let r=0;r<15;r++){let a=M(.34,.18*(15-r),1.6,T("#B8A890",{roughness:.8}),-3+r*.32+.16,.09*(15-r),-1.3);a.receiveShadow=!0,n.add(a),n.add(M(.34,.03,1.62,T("#8A7A60"),-3+r*.32+.16,.18*(15-r)+.01,-1.3))}n.add(M(2.6,2.6,1.6,T("#B8A890"),-4.3,1.3,-1.3));let i=new H(new Ye(.03,.03,5.7,8),T("#5A3A22"));i.position.set(-.6,2.4,-.45),i.rotation.z=Math.atan2(2.7,4.8)+Math.PI/2,n.add(i);for(let r=0;r<14;r+=2)n.add(M(.025,.9,.025,T("#2A2A2E"),-2.9+r*.32,u4(-2.9+r*.32)+.45,-.5));let s=Ru(String(e.piso??9),.5,.34,"#2A2A34","#F2C14E");s.position.set(-4.2,3.6,-2.23),n.add(s);let o=ut(1.1,1.4,e.night?"#2A3A6A":"#FFF4D8",e.night?.5:1.6);o.position.set(1.5,3.4,-2.23),n.add(o);for(let r of[-3.5,2]){let a=new Oe("#FFE0B0",8,9,1.4);a.position.set(r,4.4,.5),a.castShadow=r<0,n.add(a)}n.add(new pe("#F4ECE0","#4A4034",.6))};var ja=(n,e,t=300,i=300,s=0)=>{let o=new H(new ce(t,i),T(e,{roughness:1}));return o.rotation.x=-Math.PI/2,o.position.y=s,o.receiveShadow=!0,n.add(o),o},Fi=(n,e)=>{let t=n.userData.tick;n.userData.tick=t?(i,s,o)=>{t(i,s,o),e(i,s,o)}:e},Cn={},f4=(n="#3E7A38",e="#5EA048")=>Cn["hp"+n]||(Cn["hp"+n]=fe(512,160,t=>{t.clearRect(0,0,512,160),t.strokeStyle="#4A5A2A",t.lineWidth=6,t.beginPath(),t.moveTo(0,80),t.quadraticCurveTo(256,60,510,90),t.stroke();for(let i=0;i<34;i++){let s=i/34,o=10+s*490,r=80-Math.sin(s*Math.PI)*18+s*10,a=70*Math.sin(Math.PI*(.12+s*.88))+10;for(let l of[-1,1])t.fillStyle=(i+(l>0?1:0))%2?n:e,t.beginPath(),t.moveTo(o,r),t.quadraticCurveTo(o+12,r+l*a*.6,o+22,r+l*a),t.lineTo(o+14,r+l*a*.9),t.quadraticCurveTo(o+2,r+l*a*.5,o-4,r),t.fill()}})),p4=(n="#2E6A30")=>Cn["he"+n]||(Cn["he"+n]=fe(256,256,e=>{e.clearRect(0,0,256,256);for(let t=0;t<9;t++){e.save(),e.translate(128,252),e.rotate((t-4)*.26),e.fillStyle=t%2?n:"#4A8A3A";for(let i=0;i<14;i++)e.beginPath(),e.ellipse(0,-20-i*15,26-i*1.5,7,0,0,7),e.fill();e.restore()}})),m4=(n="#2F6E34")=>Cn["hg"+n]||(Cn["hg"+n]=fe(256,384,e=>{e.clearRect(0,0,256,384),e.fillStyle=n,e.beginPath(),e.moveTo(128,380),e.bezierCurveTo(-20,260,10,40,128,6),e.bezierCurveTo(246,40,276,260,128,380),e.fill(),e.strokeStyle="#5E9A4A",e.lineWidth=6,e.beginPath(),e.moveTo(128,380),e.lineTo(128,20),e.stroke(),e.lineWidth=3;for(let t=0;t<8;t++){let i=330-t*40;e.beginPath(),e.moveTo(128,i),e.lineTo(40,i-50),e.moveTo(128,i),e.lineTo(216,i-50),e.stroke()}})),g4=()=>Cn.esp||(Cn.esp=fe(1024,64,n=>{n.clearRect(0,0,1024,64);let e=ue(5);for(let t=0;t<160;t++)n.fillStyle=`rgba(255,255,255,${.4+e()*.5})`,n.beginPath(),n.ellipse(e()*1024,20+e()*28,10+e()*40,3+e()*6,0,0,7),n.fill()})),E4=()=>Cn.ll||(Cn.ll=fe(256,512,n=>{n.clearRect(0,0,256,512);let e=ue(9);n.strokeStyle="rgba(210,225,255,.55)",n.lineWidth=2;for(let t=0;t<90;t++){let i=e()*256,s=e()*512;n.beginPath(),n.moveTo(i,s),n.lineTo(i-6,s+40+e()*30),n.stroke()}})),y4=()=>Cn.cas||(Cn.cas=(()=>{let n=fe(128,512,e=>{e.fillStyle="#BFE6F2",e.fillRect(0,0,128,512);let t=ue(4);for(let i=0;i<70;i++)e.fillStyle=`rgba(255,255,255,${.3+t()*.6})`,e.fillRect(t()*128,t()*512,3+t()*8,30+t()*90)});return n.wrapS=n.wrapT=Gt,n})()),A4=n=>Cn["ar"+n]||(Cn["ar"+n]=(()=>{let e=fe(512,512,t=>{t.fillStyle=n,t.fillRect(0,0,512,512);let i=ue(3);for(let s=0;s<2600;s++)t.fillStyle=i()<.5?"rgba(255,255,255,.12)":"rgba(90,60,20,.10)",t.fillRect(i()*512,i()*512,2,2);for(let s=0;s<14;s++){t.strokeStyle="rgba(120,90,50,.10)",t.lineWidth=3,t.beginPath();let o=i()*512;t.moveTo(0,o);for(let r=0;r<=512;r+=32)t.lineTo(r,o+Math.sin(r*.03+s)*8);t.stroke()}});return e.wrapS=e.wrapT=Gt,e.repeat.set(30,30),e})());function v4(n=1,e="#5E8A2E"){let t=new H(new ot(.13*n,16,12),T(e,{roughness:.6}));return t.scale.set(1,.9,1.1),t.castShadow=!0,t}function O0(n,e,t,i=6,s=.25,o=1,r={}){let a=new ie,l=ue(o),c=10,h=l()*Math.PI*2,d=0,u=0,p=0,g=T(r.night?"#2A2018":"#7A5A3A",{roughness:1});for(let f=0;f<c;f++){let A=f/c,v=i/c,y=s*Math.pow(A,1.6)*i*.12,I=new H(new Ye(.13-A*.04,.16-A*.04,v*1.05,9),g);d+=Math.cos(h)*y*.5,p+=Math.sin(h)*y*.5,I.position.set(d,u+v/2,p),I.rotation.z=-Math.cos(h)*s*A*.9,I.rotation.x=Math.sin(h)*s*A*.9,I.castShadow=!0,a.add(I);let C=new H(new Yt(.15-A*.04,.02,5,12),T("#5A4028"));C.rotation.x=Math.PI/2,C.position.set(d,u+v,p),a.add(C),u+=v}let E=new D(d,u,p),m=f4(r.night?"#16301C":"#3E7A38",r.night?"#1E3A22":"#5EA048");for(let f=0;f<9;f++){let A=f/9*Math.PI*2+l()*.3,v=2.6+l()*.8,y=new ie;y.position.copy(E),y.rotation.y=A;let I=we(m,v,v*160/512,{shadow:!0});I.position.set(v/2,0,0),I.rotation.x=-Math.PI/2+(f%2?.25:-.25),y.add(I),y.rotation.z=-(.25+l()*.45),a.add(y)}for(let f=0;f<(r.cocos??4);f++){let A=v4(1.1);A.position.set(E.x+Math.cos(f*1.6)*.16,E.y-.15,E.z+Math.sin(f*1.6)*.16),a.add(A)}return a.position.set(e,0,t),n.add(a),a}function Fu(n,e,t,i=1,s="#7A7268",o=1){let r=new H(new Mn(i,0),T(s,{roughness:.95,flatShading:!0})),a=ue(o);return r.scale.set(1+a()*.5,.55+a()*.3,.9+a()*.4),r.rotation.set(a(),a()*3,a()*.3),r.position.set(e,i*.25,t),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function Pu(n,e,t,i=1,s){let o=we(p4(s),1.4*i,1.4*i,{shadow:!0});o.position.set(e,.7*i,t),n.add(o);let r=o.clone();return r.rotation.y=1.4,n.add(r),o}function T4(n,e,t,i,s=1,o=0,r){let a=we(m4(r),1*s,1.5*s,{shadow:!0});return a.position.set(e,t,i),a.rotation.z=o,n.add(a),a}function Iu(n,e=26,t=[],i=4){let s=[],o=E4();for(let a=0;a<e;a++){let l=new H(new ce(3,6),new Xe({map:o,transparent:!0,depthWrite:!1,opacity:.28,fog:!1}));l.renderOrder=7,n.add(l),s.push(l)}let r=new pe("#DDE6FF","#556",0);n.add(r),Fi(n,(a,l,c)=>{s.forEach((d,u)=>{let p=u*2.4,g=3+u%5*1.6;d.position.set(c.position.x+Math.cos(p)*g,c.position.y+1-(a*9+u*.7)%6,c.position.z-Math.abs(Math.sin(p))*g-1),d.quaternion.copy(c.quaternion)});let h=0;for(let d of t){let u=a-d;u>0&&u<.5&&(h=Math.max(h,u<.08?1:u<.16?.2:u<.24?.8:Math.max(0,1-(u-.24)*4)))}r.intensity=h*i,n.userData.flash=h})}var M4=(n,e,t,i=-4,s=!0)=>{let o=new H(new ce(600,300,1,1),new ye({color:e,roughness:.12,metalness:.45,emissive:t?"#04102A":"#062A3A",emissiveIntensity:t?.5:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,i-150),o.receiveShadow=!0,n.add(o);let r=new H(new ce(600,3),new ye({color:t?"#2A4A5A":"#6FC8C8",roughness:.2,transparent:!0,opacity:.7}));if(r.rotation.x=-Math.PI/2,r.position.set(0,.035,i+.5),n.add(r),s){let a=[];for(let l=0;l<3;l++){let c=new H(new ce(80,1.2),new Xe({map:g4(),transparent:!0,depthWrite:!1,opacity:t?.35:.8}));c.rotation.x=-Math.PI/2,n.add(c),a.push(c)}Fi(n,l=>a.forEach((c,h)=>{let d=(l*.16+h/3)%1;c.position.set(0,.05,i-6+d*7),c.material.opacity=(t?.35:.85)*Math.sin(d*Math.PI)}))}return o},So={amanecer:[[0,"#5A78B8"],[.55,"#F2B0A0"],[.8,"#FFD0A0"],[1,"#FFF0D0"]],dia:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]],tarde:[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]],tormenta:[[0,"#1A1E2A"],[.6,"#3A4252"],[1,"#5A6270"]],noche:[[0,"#02030C"],[.6,"#0A1030"],[1,"#1A2048"]]};se.playa=(n,e={})=>{let t=e.mode||"dia",i=t==="noche",s=t==="tormenta";if(n.background=new te(So[t][0][1]),n.fog=new Ee({amanecer:"#F6D2B8",dia:"#CFE8F2",tarde:"#E8A888",tormenta:"#3A4250",noche:"#0A1028"}[t],s?.028:i?.018:.008),Je(n,-220,900,300,So[t]),i){jt(n,4200,200,7);let h=Ue("#F4F0D8",6,.95);h.position.set(-24,26,-110),h.material.fog=!1,n.add(h)}if(t!=="tormenta"&&!i){let h=Ue(t==="dia"?"#FFFBE8":"#FFD8A0",t==="dia"?18:34,.9);h.position.set(t==="amanecer"?30:t==="tarde"?-40:20,t==="dia"?60:9,-200),h.material.fog=!1,n.add(h)}let o=ja(n,"#E6CF9A");o.material.map=A4(i?"#4A4438":s?"#9A8A6A":"#E6CF9A"),o.material.color.set("#FFFFFF"),o.position.z=140,o.geometry=new ce(400,290),M4(n,i?"#0A1A3A":s?"#2A3E4A":t==="tarde"?"#3A6A8A":"#1E8AA8",i,-4);let r=new H(new ot(12,16,8,0,Math.PI*2,0,Math.PI/2),T(i?"#0E1A16":"#3E6A44",{roughness:1}));r.scale.y=.25,r.position.set(60,0,-140),n.add(r);let a=e.flip?-1:1,l=ue(e.seed||21);for(let[h,d,u,p]of[[-3.4,-2.6,6.2,.5],[-5.2,-1.2,5.4,.35],[-8,-2.5,7,.3],[3.9,-2.2,6.6,.45],[6.4,-3,5.8,.3],[9,1,7.2,.4],[-10,2,6,.5],[-14,-2,6.5,.3],[13,-2,6.8,.35]])O0(n,h*a,d,u,p,h*7|0,{night:i});for(let h=0;h<9;h++)Fu(n,a*(6+l()*10)*(h%2?1:-1),3+l()*6,.3+l()*.6,i?"#3A3A44":"#8A8278",h);for(let h=0;h<10;h++)Pu(n,a*((h%2?1:-1)*(8+l()*8)),4+l()*6,.9+l()*.5,i?"#143018":void 0);let c={amanecer:2.4,dia:3.2,tarde:2.4,tormenta:.7,noche:.35}[t];n.add(new pe(i?"#5A6AB8":s?"#8A94A8":"#EAF4FF",i?"#141420":"#B8986A",i?.5:s?.7:1)),n.add(ze({amanecer:"#FFC8A0",dia:"#FFF0D0",tarde:"#FFA870",tormenta:"#BFC8D8",noche:"#8A9AE8"}[t],c,t==="tarde"?[-14,8,-8]:t==="amanecer"?[14,9,-6]:[-8,18,8],16,80)),s&&(Iu(n,26,e.flashes||[],4),Fi(n,h=>{n.children.forEach(d=>{d.userData.palm&&(d.rotation.z=Math.sin(h*3+d.position.x)*.06)})}))};se.selva=(n,e={})=>{let t=!!e.night,i=!!e.dark;n.background=new te(t?"#04080A":"#2A4A32"),n.fog=new Ee(t?"#06100C":i?"#2A3A2E":"#5A7A58",t?.05:.035);let s=ja(n,t?"#141E14":"#3A4A2A"),o=ue(e.seed||41),r=t?["#0A160E","#0E1C12","#122416","#16301C"]:["#1E3E22","#2A5A2C","#3A7A38","#7AA84A"];for(let l=0;l<40;l++){let c=(o()-.5)*30,h=-3-o()*22;dt(n,c,h,1.2+o()*1.1,r,l)}for(let[l,c]of[[-4.5,-1.5],[4.8,-2],[-6.5,1],[6.8,.5]])dt(n,l,c,1.6,r,l*5|0);for(let l=0;l<4;l++)O0(n,(l%2?1:-1)*(5+o()*4),-5-o()*6,5.5+o()*2,.2,l+9,{night:t,cocos:2});for(let l=0;l<26;l++)Pu(n,(l%2?1:-1)*(1.8+o()*6),-1.2-o()*8,.7+o()*.7,t?"#0E2412":["#2E6A30","#3A7A34","#25582A"][l%3]);for(let l=0;l<10;l++){let c=.8+o()*.9;T4(n,(l%2?1:-1)*(2.6+o()*2.4),c*.6,1.2+o()*2.2,c,(l%2?-1:1)*(.2+o()*.5),t?"#0E2412":void 0)}let a=fe(64,512,l=>{l.clearRect(0,0,64,512),l.strokeStyle=t?"#0E1C12":"#3A5A2A",l.lineWidth=7,l.beginPath(),l.moveTo(32,0);for(let c=0;c<512;c+=16)l.lineTo(32+Math.sin(c*.04)*14,c);l.stroke(),l.fillStyle=t?"#132A18":"#4A8A3A";for(let c=30;c<512;c+=40)l.beginPath(),l.ellipse(32+Math.sin(c*.04)*14+10,c,12,6,.6,0,7),l.fill()});for(let l=0;l<12;l++){let c=we(a,.3,4+o()*3);c.position.set((o()-.5)*10,4.5,-1-o()*7),n.add(c)}if(!t)for(let l=0;l<6;l++){let c=Ci(1.4,14,"#FFF0C0",.16);c.position.set(-5+l*2.2,4.5,-4-l%3*2),c.rotation.set(0,0,.35),n.add(c)}if(t)jt(n,600,200,3);else{let l=[];for(let c=0;c<18;c++){let h=Ue("#F4F8C0",.06,.7);n.add(h),l.push(h)}Fi(n,c=>l.forEach((h,d)=>h.position.set(Math.sin(c*.6+d)*3+(d-9)*.4,1+Math.sin(c*.9+d*2)*.6+d%4*.4,-1-d%5)))}n.add(new pe(t?"#3A4A6A":"#D8F0C8",t?"#0A0A10":"#2A3A20",t?.35:.9)),n.add(ze(t?"#8A9AE8":"#FFE8B0",t?.3:2.2,[-6,16,4],14,50))};se.poza=(n,e={})=>{se.selva(n,{seed:52,...e});let t=T("#5A5A50",{roughness:.9,flatShading:!0}),i=new H(new Mn(3.2,1),t);i.scale.set(1.6,1.3,.8),i.position.set(0,1.6,-5.2),i.castShadow=i.receiveShadow=!0,n.add(i);let s=y4(),o=new H(new ce(.9,3.8),new ye({map:s,transparent:!0,opacity:.9,roughness:.2,emissive:"#6AA8C0",emissiveIntensity:.35}));o.position.set(0,1.9,-2.6),n.add(o);let r=new H(new Qt(1,40),new ye({color:"#2E7A8A",roughness:.05,metalness:.4,emissive:"#0A3A44",emissiveIntensity:.4}));r.rotation.x=-Math.PI/2,r.scale.set(2.4,1.3,1),r.position.set(0,.03,-1.6),n.add(r);for(let l=0;l<9;l++)Fu(n,Math.cos(l/9*Math.PI*2)*2.6,-1.6+Math.sin(l/9*Math.PI*2)*1.5,.3+l%3*.12,"#6A6A60",l+3);let a=[];for(let l=0;l<10;l++){let c=Ue("#FFFFFF",.35,.5);n.add(c),a.push(c)}Fi(n,l=>{s.offset.y=-l*1.2,a.forEach((c,h)=>{let d=(l*.8+h/10)%1;c.position.set((h-5)*.12,.1+d*.5,-2.4+d*.2),c.material.opacity=(1-d)*.55})})};se.barco=(n,e={})=>{let t=!!e.storm;if(n.background=new te(t?"#1A1E2A":"#7AB8E8"),n.fog=new Ee(t?"#2A3240":"#BFE0F0",t?.03:.01),Je(n,-220,900,300,t?So.tormenta:So.dia),!t){let E=Ue("#FFFBE8",18,.9);E.position.set(30,50,-200),E.material.fog=!1,n.add(E)}let i=new H(new ce(800,800,60,60),new ye({color:t?"#1E2E3A":"#1E8AA8",roughness:.15,metalness:.4,flatShading:!0}));i.rotation.x=-Math.PI/2,i.position.y=-1.6,n.add(i);let s=i.geometry.attributes.position,o=s.array.slice(),r=new ie;n.add(r);let a=T("#B08A5A",{roughness:.8}),l=M(9,.2,7,a,0,-.1,-.5);l.receiveShadow=!0,r.add(l);for(let E=0;E<18;E++)r.add(M(.02,.01,7,T("#7A5A3A"),-4.4+E*.5,.005,-.5,!1));let c=M(9.2,1.4,7.2,T("#F4F0E8",{roughness:.5}),0,-.9,-.5);r.add(c),r.add(M(9.25,.2,7.25,T("#2E6AA8"),0,-.5,-.5));for(let E of[2.9]){for(let m=0;m<19;m++)r.add(M(.04,.9,.04,T("#E8ECF0",{metalness:.6,roughness:.3}),-4.5+m*.5,.45,E));r.add(M(9,.06,.06,T("#E8ECF0",{metalness:.6,roughness:.3}),0,.92,E)),r.add(M(9,.04,.04,T("#E8ECF0",{metalness:.6}),0,.5,E))}let h=M(4,2.4,2.6,T("#F4F0E8",{roughness:.5}),-1.5,1.2,-3.2);r.add(h);for(let E=0;E<4;E++)r.add(M(.7,.5,.02,T("#3A5A7A",{metalness:.5,roughness:.1}),-3+E*1,1.6,-1.89));let d=we(fe(800,140,E=>{E.fillStyle="#2E6AA8",E.fillRect(0,0,800,140),E.fillStyle="#FFF",E.font="900 84px Fraunces",E.textAlign="center",E.fillText("ESTRELLA DEL MAR",400,104)}),2.6,.45);d.position.set(-1.5,2.15,-1.88),r.add(d);let u=M(.12,6,.12,T("#E8ECF0",{metalness:.5}),2.4,3,-3);r.add(u);for(let E=0;E<6;E++){let m=M(.5,.3,.02,T(["#E8462A","#F2C14E","#2E6AD8","#5AB04A","#E8667F","#FFF"][E]),2.4+(E-2.5)*.7,5-Math.abs(E-2.5)*.5,-3,!1);r.add(m)}let p=T("#F2742A",{roughness:.5});for(let E=0;E<3;E++){let m=new H(new Yt(.32,.1,10,22),p);m.position.set(3.6,.9,-1.89+.01),r.add(m),m.position.x=3.6-E*.02,m.visible=E===0}n.add(new pe(t?"#8A94A8":"#EAF4FF",t?"#2A2A30":"#6A8AA0",t?.7:1)),n.add(ze(t?"#BFC8D8":"#FFF0D0",t?.9:3,[-8,18,10],12,60));let g=t?.9:.15;Fi(n,E=>{for(let f=0;f<s.count;f++){let A=o[f*3],v=o[f*3+1];s.array[f*3+2]=Math.sin(A*.08+E*(t?2.2:1))*g+Math.cos(v*.11+E*1.3)*g*.7}s.needsUpdate=!0,i.geometry.computeVertexNormals();let m=t?Math.sin(E*1.7)*.07:Math.sin(E*.8)*.01;n.userData.roll=m,r.rotation.z=m,r.position.y=t?Math.sin(E*1.3)*.15:0}),t&&Iu(n,26,e.flashes||[],4)};se.puente=(n,e={})=>{let t=e.tipo!=="bajo";n.background=new te("#8AB8D8"),n.fog=new Ee("#C8DCE4",t?.02:.025),Je(n,-200,700,260,So.dia);let i=ue(61),s=["#1E3A2A","#2A4E32","#3A6A3E","#6E9A50"];if(t){let o=T("#8A8272",{roughness:.95,flatShading:!0}),r=T("#5E7A42",{roughness:1});n.add(M(5.2,1,22,o,0,-.5,12)),n.add(M(5.2,.02,22,r,0,.01,12));for(let g of[-1,1]){let E=M(20,60,60,o,g*12.5,-30,-10);E.receiveShadow=!0,n.add(E);let m=M(20,.04,60,r,g*12.5,.01,-10);m.receiveShadow=!0,n.add(m);for(let f=0;f<14;f++)dt(n,g*(5+i()*12),-1-i()*30,1.4+i()*.8,s,f)}let a=new H(new ce(5,200),new ye({color:"#4A9AA8",roughness:.1,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,-45,-40),n.add(a);let l=ja(n,"#3A4A3A",30,300,-45.2);l.position.z=-40;for(let g=0;g<20;g++)dt(n,(i()-.5)*4-0,-10-g*5,1.5,s,g+40).position.y=-45;let c=T("#8A6A44",{roughness:.9}),h=T("#3A3A40",{metalness:.6,roughness:.4}),d=40,u=5,p=[];for(let g=0;g<d;g++){let E=g/(d-1),m=1-E*30,f=-Math.sin(E*Math.PI)*1.6,A=M(1.5,.05,.22,c,0,f,m);A.castShadow=!0,n.add(A),p.push(A);for(let v of[-1,1]){let y=M(.02,1,.02,h,v*.78,f+.5,m,!1);n.add(y)}}for(let g of[-1,1])for(let E of[1,.5]){let m=[];for(let A=0;A<=40;A++){let v=A/40;m.push(new D(g*.78,-Math.sin(v*Math.PI)*1.6+E,1-v*30))}let f=new H(new $i(new wi(m),60,.025,6),h);n.add(f)}Fi(n,g=>p.forEach((E,m)=>{E.rotation.z=Math.sin(g*2+m*.2)*.04*Math.sin(m/(d-1)*Math.PI)}))}else{ja(n,"#6E9A48");let o=new H(new ce(3,200),new ye({color:"#4A8AB0",roughness:.1,metalness:.3}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.PI/2,o.position.set(0,.02,-3),n.add(o);let r=T("#9A9A94",{roughness:.8});n.add(M(2.2,.4,6,r,0,.3,-3));for(let a of[-1,1])n.add(M(.12,.9,6,r,a*1.05,.9,-3));for(let a=0;a<16;a++)dt(n,(i()-.5)*30,-8-i()*14,1.3+i()*.6,s,a)}n.add(new pe("#EAF4FF","#5A6A4A",1)),n.add(ze("#FFF0D0",2.8,[-8,18,8],16,80))};se.ata=(n,e={})=>{n.background=new te("#6FA8D8"),n.fog=new Ee("#CFE4EE",.006),Je(n,-260,1e3,320,So.dia);let t=new H(new ce(900,900,50,50),new ye({color:"#1E7AA0",roughness:.15,metalness:.4,flatShading:!0}));t.rotation.x=-Math.PI/2,n.add(t);let i=t.geometry.attributes.position,s=i.array.slice(),o=new ie,r=T("#5A5048",{roughness:.95,flatShading:!0}),a=new H(new Ye(22,30,30,14,3),r);a.position.y=8,o.add(a);let l=new H(new ot(24,18,10,0,Math.PI*2,0,Math.PI/2),T("#4E7A3E",{roughness:1,flatShading:!0}));l.scale.y=.45,l.position.y=23,o.add(l);let c=ue(5);for(let h=0;h<9;h++){let d=we(fe(256,128,p=>{p.clearRect(0,0,256,128),p.fillStyle="rgba(40,24,14,.85)",p.beginPath(),p.ellipse(128,64,120,50,0,0,7),p.fill()}),6+c()*4,3),u=-.9+h*.22;d.position.set(Math.sin(u)*23.6,14+c()*10,Math.cos(u)*23.6),d.rotation.y=u,o.add(d)}for(let h=0;h<16;h++){let d=c()*6.28,u=c()*18;O0(o,Math.cos(d)*u,Math.sin(d)*u,7+c()*3,.3,h,{cocos:0}).position.y=26}if(e.humo){let h=[];for(let d=0;d<8;d++){let u=Ue("#D8D2C8",6,.35);o.add(u),h.push(u)}Fi(n,d=>h.forEach((u,p)=>{let g=(d*.12+p/8)%1;u.position.set(-6+g*5,28+g*16,8),u.scale.setScalar(5+g*10),u.material.opacity=Math.sin(g*Math.PI)*.45}))}o.position.set(e.x??0,-2,e.z??-110),n.add(o),n.add(new pe("#EAF4FF","#6A8AA0",1)),n.add(ze("#FFF0D0",3,[-30,40,20],40,300)),Fi(n,h=>{for(let d=0;d<i.count;d++){let u=s[d*3],p=s[d*3+1];i.array[d*3+2]=Math.sin(u*.07+h)*.25+Math.cos(p*.09+h*1.2)*.2}i.needsUpdate=!0,t.geometry.computeVertexNormals()})};var hr=[],S4=999,_4=n=>n+1<Wa.length?Wa[n+1]:S4,z0=(n,e,t)=>n.map((i,s)=>e[s]+(i-e[s])*t),b4=(n,e)=>{let t=n.k??1.35;if(n.c&&t!==1){let[i,s,o,r]=n.c;n.c=[z0(i,s,t),s,z0(o,r,t),r]}else n.cam&&t!==1&&(n.cam=n.cam.map(([i,s,o])=>[i,z0(s,o,t),o]),n.f&&(n.f=n.f.map(([i,s])=>[i,s*t])));if(n.c){let[i,s,o,r]=n.c;n.cam=[[0,i,s],[e,o,r]];let a=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]);n.f=[[0,a(i,s)],[e,a(o,r)]]}return n},w4=(n,e)=>{let t=Wa[n],i=_4(n),s=Math.min(i,656.9)-t;hr.push([(o,r)=>hu(o,r,b4(e(s,t),s)),t,i])};var li=n=>({tipo:"humano",...n}),Nu=(n={})=>li({glow:.1,...n});var R4=(n={})=>li({outfit:"amarelo",hair:"long",hairc:"#4A2A1A",lash:!0,...n});var X0=(n={})=>li({outfit:"jaleco",glasses:!0,glow:0,tint:"#E8E2D8",...n});var L=(n,e,t=0)=>mu(e,n+t)-n,ws=(n,e,t,i,s={})=>{let o=Array.isArray(e)?e:[e],r=s.size||72,a={w:Math.max(720,Math.max(...o.map(c=>c.length))*r*.66+90),...s},l=we(at(Array.isArray(e)?e:[e],{bg:"#2A2A34",fg:"#F2C14E",size:72,w:720,h:150,...a}),t,t*(a.h||150)/(a.w||720));return l.position.set(...i),l.renderOrder=4,n.add(l),l},C4=(n,e,t,i,s={})=>ws(n,e,t,i,{bg:"#FBF7EC",fg:"#2A2A34",...s}),nl=(n,e,t,i,s={})=>ws(n,e,t,i,{bg:"#6A3AB8",fg:"#FFFFFF",...s});var Ln=new D,xu=new D,Du=new D,F4=(n,e)=>{let t=n.userData;t.fOff&&t.fLast&&n.position.equals(t.fLast)&&n.position.sub(t.fOff),t.fOff=null;let i=n.geometry&&n.geometry.parameters;if(!n.visible||!i||!i.width||!e.isPerspectiveCamera)return;e.updateMatrixWorld(),n.updateMatrixWorld(),n.getWorldPosition(Ln);let s=Ln.distanceTo(e.position);if(Ln.project(e),Ln.z>1||Ln.z<-1)return;let o=Math.tan(e.fov*Math.PI/360)*s,r=o*e.aspect,a=n.scale.x,l=i.width*a/2/r,c=i.height*a/2/o,h=.95,d=0,u=0;if(l<h&&(Ln.x+l>h?d=h-(Ln.x+l):Ln.x-l<-h&&(d=-h-(Ln.x-l))),c<h&&(Ln.y+c>h?u=h-(Ln.y+c):Ln.y-c<-h&&(u=-h-(Ln.y-c))),!d&&!u)return;xu.setFromMatrixColumn(e.matrixWorld,0),Du.setFromMatrixColumn(e.matrixWorld,1);let p=new D;n.getWorldPosition(p);let g=p.clone().addScaledVector(xu,d*r).addScaledVector(Du,u*o),E=n.parent?n.parent.worldToLocal(g).sub(n.parent.worldToLocal(p.clone())):g.sub(p);n.position.add(E),t.fOff=E,t.fLast=n.position.clone()},bo=(n,e,t,i=1e9,s)=>{n.material&&n.material.fog&&(n.material.fog=!1,n.material.needsUpdate=!0);let o=zt(t,t+.2,e)*(1-zt(i,i+.2,e));n.visible=o>.01,n.scale.setScalar(Math.max(.001,.5+.5*o)),s&&(Ss(n,s),F4(n,s))},Ou=(n,e)=>n.pose({armL:[12,8],armR:[150+Math.sin(e*9)*18,20]});var P4=(n,e)=>n.pose({head:Math.sin(e*7)*6,bob:Math.abs(Math.sin(e*7))*.02}),Rs=(n,e)=>n.pose({armL:[12,8],armR:[50+Math.sin(e*8)*15,30],bob:Math.abs(Math.sin(e*8))*.015}),I4=n=>n.pose({armL:[12,8],armR:[95,0]}),il=n=>n.pose({armL:[60,70],armR:[60,70]}),Pi=n=>{for(let e of Object.values(n.legs))e.th.visible=!1,e.shin&&(e.shin.visible=!1)},_o=n=>{n.pose({armL:[8,6],armR:[8,6]}),Pi(n)};var dr=n=>{let e=new D;return n.arms.R.hand.getWorldPosition(e),e},x4=n=>{let e=[-1,1].map(t=>{let i=Ue("#FF3A4A",.42,0);return i.position.set(t*.2,-.12,.08),n.head.add(i),i});return t=>e.forEach(i=>i.material.opacity=t*.85)};var D4=(n,e=10,t="#FFF2C0")=>{let i=[];for(let s=0;s<e;s++){let o=Ue(t,.3,0);n.add(o),i.push(o)}return(s,o,r=1)=>i.forEach((a,l)=>{let c=(s*.8+l/e)%1;a.position.set(o[0]+Math.sin(l*2.4)*o[3],o[1]+Math.cos(l*1.7)*o[3]*.6,o[2]),a.material.opacity=r*Math.sin(c*Math.PI)*.9,a.scale.setScalar(.15+Math.sin(c*Math.PI)*.25)})},L4=n=>{let e=[0,1,2].map(()=>{let t=we(Va("Z","#B8C8FF",150),.3,.24);return t.renderOrder=5,n.add(t),t});return(t,i,s,o=!0)=>e.forEach((r,a)=>{let l=(t*.35+a/3)%1;r.visible=o,r.position.set(i[0]+l*.6,i[1]+l*.9,i[2]),r.material.opacity=Math.sin(l*Math.PI),r.scale.setScalar(.6+l*.6),Ss(r,s)})};var q0=(n,e={})=>n({eyes:[[0,"shut"]],...e,pose:(t,i)=>{t.pose({armL:[10,6],armR:[10,6]}),uu(t),e.p2&&e.p2(t,i)}});var H4=[0,2,4,8,9,13,14,16,22,24,29,31,34,38,42,46,48,49,53,54,56,58,60,65,68,69,73,75,77,79,80,83,86,88,90,93,94,97,102,107,110,113,116,120,124,126,129,134,136,142,144,147,151,153,154,155,158,161,163,165,167,171,175,179,180,182,184,187,191,192,194,198,201,203,207,210,214,218,220,223,225,227,231,236,239],le=n=>{let e=H4.indexOf(n);if(e<0)throw new Error("frase "+n);return e},cr=(n,e={})=>{let t=[["rosa","long","#6B3A22"],["azul",null,null],["amarelo","afro","#2a1b18"],["verde","bob","#D9B65A"],["laranja",null,null],["terno2",null,null],["rosa","bun","#3a2030"],["jaleco",null,null]][n%8];return li({outfit:t[0],hair:t[1],hairc:t[2],lash:!!t[1],glow:0,...e})},B4=(n,e,t,i,s=60)=>{let o=Array.isArray(e)?e:[e],r=Math.max(640,Math.max(...o.map(c=>c.length))*s*.62+80),a=Math.round(s*1.25*o.length/.72+60),l=we(pu(o,{w:r,h:a,size:s}),t,t*a/r);return l.position.set(...i),l.renderOrder=6,n.add(l),l};var U4=(n,e,t)=>{e<=0||(n.position.x+=Math.sin(t*63)*e,n.position.y+=Math.cos(t*51)*e)},N4=(n,e,t=5,i=7)=>{let s=new Oe("#FFD8A0",t,i,1.6);return s.position.set(...e),n.add(s),s};var zu={bg:"#C9361F",fg:"#fff"},O4={bg:"#2F5A9A",fg:"#fff"};var z4=(n,e,t,i=.9,s=2,o=1,r="#C8A27A")=>{n.add(M(s,.08,o,T(r),e,i,t));for(let[a,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(M(.07,i,.07,T("#5C3C28"),e+a*(s/2-.1),i/2,t+l*(o/2-.1)))};var k4=(n,e={})=>fe(540,1e3,t=>{t.fillStyle=e.bg||"#141830",t.fillRect(0,0,540,1e3),t.fillStyle="#fff",t.textAlign="center",t.font="700 70px Inter",t.fillText(e.hora||"23:31",270,130),t.font="800 52px Inter",(n||[]).forEach((i,s)=>{t.fillStyle=s===0?"#FF7A6A":"#F4F0E4",t.fillText(i,270,480+s*70)})}),G4=(n,e)=>{let t=new ie;t.add(M(.62,1.18,.06,T("#1A1A24",{metalness:.4}),0,0,0,!1));let i=new H(new ce(.56,1.04),new Xe({map:k4(n,e),toneMapped:!1}));return i.position.z=.032,t.add(i),t};var ku=(n,e=.35,t="#E8667F")=>{let i=we(Va("\u2665",t,170),e,e*.8);return i.renderOrder=6,n.add(i),i},Gu=(n,e=120)=>{let t=n*e/60%1;return 1+.18*Math.exp(-t*9)+.1*Math.exp(-Math.max(0,t-.22)*12)*(t>.22?1:0)};var Lu=(n,e,t)=>{let i=e.split(" "),s=[],o="";for(let r of i){let a=o?o+" "+r:r;n.measureText(a).width>t&&o?(s.push(o),o=r):o=a}return o&&s.push(o),s},V4=(n,e,t,i)=>{n.fillStyle="#F2C14E",n.beginPath(),n.arc(e,t,i,0,7),n.fill(),n.fillStyle="#2A2A34",n.beginPath(),n.arc(e-i*.35,t-i*.2,i*.12,0,7),n.arc(e+i*.35,t-i*.2,i*.12,0,7),n.fill(),n.strokeStyle="#2A2A34",n.lineWidth=i*.12,n.beginPath(),n.arc(e,t+i*.05,i*.5,.3,Math.PI-.3),n.stroke()},W4=(n,e,t,i,s="#E8445A")=>{n.fillStyle=s,n.beginPath(),n.moveTo(e,t+i*.9),n.bezierCurveTo(e-i*1.6,t-i*.2,e-i*.6,t-i*1.3,e,t-i*.45),n.bezierCurveTo(e+i*.6,t-i*1.3,e+i*1.6,t-i*.2,e,t+i*.9),n.fill()},X4=(n,e,t)=>{n.fillStyle="#10131F",n.fillRect(0,0,540,1e3),n.fillStyle="#1E2336",n.fillRect(0,0,540,150),n.fillStyle="#E8667F",n.beginPath(),n.arc(70,92,34,0,7),n.fill(),n.fillStyle="#4A2A1A",n.beginPath(),n.arc(70,92,26,Math.PI,0),n.fill(),n.fillStyle="#fff",n.textAlign="left",n.font="800 34px Inter",n.fillText(t.name||"MI CRUSH \u2665",120,88),n.font="600 24px Inter",n.fillStyle=t.off?"#8A90A0":"#5FD08A",n.fillText(t.off?"desconectada":t.typing?"escribiendo\u2026":"en l\xEDnea",120,122),n.fillStyle="#C8CCD8",n.font="700 26px Inter",n.textAlign="right",n.fillText(t.hora||"00:00",515,40);let i=190;n.font="700 36px Inter";for(let[s,o]of e){if(o==="@smile"||o==="@heart"){let h=s==="r"?440:100;o==="@smile"?V4(n,h,i+50,46):W4(n,h,i+50,44),i+=120;continue}if(s==="s"){n.font="900 40px Inter";let h=Lu(n,o,420),d=h.length*50+34;n.fillStyle="#C9361F",n.beginPath(),n.roundRect(40,i,460,d,20),n.fill(),n.fillStyle="#fff",n.textAlign="center",h.forEach((u,p)=>n.fillText(u,270,i+52+p*50)),i+=d+24,n.font="700 36px Inter";continue}let r=Lu(n,o,330),a=Math.max(...r.map(h=>n.measureText(h).width))+44,l=r.length*46+30,c=s==="r"?500-a:40;n.fillStyle=s==="r"?"#2E7D6A":"#EDEFF5",n.beginPath(),n.roundRect(c,i,a,l,26),n.fill(),n.fillStyle=s==="r"?"#fff":"#1A1C24",n.textAlign="left",r.forEach((h,d)=>n.fillText(h,c+22,i+46+d*46)),t.strike&&t.strike.includes(o)&&(n.strokeStyle="#FF5A5A",n.lineWidth=6,n.beginPath(),n.moveTo(c+10,i+l/2),n.lineTo(c+a-10,i+l/2),n.stroke()),i+=l+20}},q4=(n,e,t,i,s={})=>{let o=new ie;o.add(M(t*1.08,t*1.95,.06,T("#1A1A24",{metalness:.4}),0,0,0,!1));let r=document.createElement("canvas");r.width=540,r.height=1e3;let a=r.getContext("2d"),l=new Nn(r);l.colorSpace=Bt;let c=new H(new ce(t,t*1.852),new Xe({map:l,toneMapped:!1}));c.position.z=.032,o.add(c),o.position.set(...e),n.add(o);let h=new Oe("#9FC0FF",1.5,3,1.6);h.position.set(e[0],e[1],e[2]+.8),n.add(h);let d="";return o.userData.upd=(u,p={})=>{let g=i.filter(f=>u>=f[2]).map(f=>[f[0],f[1]]),E={...s,...p},m=JSON.stringify([g,E]);m!==d&&(d=m,X4(a,g.slice(-(E.max||7)),E),l.needsUpdate=!0)},o.userData.upd(0),o};var Hu=n=>fe(512,400,e=>{e.clearRect(0,0,512,400),e.fillStyle="#F2A6B4";for(let[t,i,s]of[[170,170,110],[300,150,120],[380,210,90],[230,250,100],[130,250,70]])e.beginPath(),e.arc(t,i,s,0,7),e.fill();e.fillStyle="#E08A9A",e.fillRect(250,300,50,80),e.strokeStyle="#D0788A",e.lineWidth=9;for(let t=0;t<9;t++)e.beginPath(),e.arc(150+t%3*100,130+Math.floor(t/3)*70,34,t,t+2.4),e.stroke();if(n){let t=e.createRadialGradient(270,230,5,270,230,120);t.addColorStop(0,"rgba(255,240,120,1)"),t.addColorStop(1,"rgba(255,200,60,0)"),e.fillStyle=t,e.beginPath(),e.arc(270,230,120,0,7),e.fill()}}),G0=(n,e,t=1.6)=>{let i=we(Hu(!1),t,t*.78),s=we(Hu(!0),t,t*.78);for(let o of[i,s])o.position.set(...e),o.renderOrder=4,n.add(o);return s.position.z+=.01,s.visible=!1,o=>{s.visible=o}};var Y4=n=>fe(256,200,e=>{e.clearRect(0,0,256,200),e.fillStyle=n;for(let t of[-1,1])e.beginPath(),e.ellipse(128+t*55,70,55,50,t*.4,0,7),e.fill(),e.beginPath(),e.ellipse(128+t*40,140,35,38,-t*.3,0,7),e.fill();e.fillStyle="#2A2A34",e.fillRect(122,40,12,130)}),Z4=(n,e=10)=>{let t=[],i=["#F29AB0","#F2C14E","#8AC8F2","#B89AF2"];for(let s=0;s<e;s++){let o=we(Y4(i[s%4]),.26,.2);o.renderOrder=5,n.add(o),t.push(o)}return(s,o,r,a=1)=>t.forEach((l,c)=>{let h=s*(.8+c*.07)+c*1.9;l.visible=a>0,l.position.set(o[0]+Math.cos(h)*(.4+c%3*.2),o[1]+Math.sin(h*1.3)*.35+c%4*.1,o[2]+Math.sin(h)*.3),Ss(l,r),l.scale.set(Math.max(.15,Math.abs(Math.sin(s*14+c)))*a,a,1)})};var V0=(n,e,t=-.1)=>{for(let i of e){n.add(M(1,.06,.6,T("#C8A27A"),i,.75,t));for(let[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(M(.05,.75,.05,T("#6A6E78"),i+s*.44,.37,t+o*.25))}};var Vu=n=>{n.add(M(1.3,2.4,.2,T("#5A3A28"),0,1.2,-1.6)),n.add(M(1.1,2.2,.05,T("#2F4A3A"),0,1.15,-1.48));let e=new Oe("#FFD8A0",3,4,1.6);e.position.set(0,2.6,-1),n.add(e);let t=we(at(["N\xBA 7"],{bg:"#F4F0E4",fg:"#2A2A34",size:80,w:300,h:150}),.4,.2);t.position.set(0,2.55,-1.45),n.add(t)};var $4={bloom:.45,bloomT:.85,vig:.55},J4=(n,e,t,i,s={})=>{let o=Array.isArray(e)?e:[e],r=s.size||60,a=Math.round(Math.max(640,Math.max(...o.map(d=>d.length))*r*.6+220)),l=Math.round(r*1.2*o.length+230),c=fu(o,{w:a,h:l,size:r,bg:s.bg||"#EFE6FF",fg:s.fg||"#4A2A8A",tail:s.tail||"left"}),h=we(c,t,t*l/a);return h.position.set(...i),h.renderOrder=6,n.add(h),h},K4=(n,e,t,i={})=>{let s=t.map(([r,,a,l=1.6,c={}])=>J4(n,r,l,a,{...i,...c})),o=t.map(([,r])=>typeof r=="number"?r:L(e,r));return(r,a)=>s.forEach((l,c)=>bo(l,r,o[c],i.keep?1e9:c+1<o.length?o[c+1]-.1:1e9,a))};var Wu=(n,e,t,i,s={})=>{let o=s.w||900,r=s.h||220,a=document.createElement("canvas");a.width=o,a.height=r;let l=a.getContext("2d"),c=new Nn(a);c.colorSpace=Bt;let h=new H(new ce(t,t*r/o),new Xe({map:c,transparent:!0,toneMapped:!1}));h.position.set(...e),h.renderOrder=6,n.add(h);let d="";return h.userData.upd=u=>{let p=i(u);p!==d&&(d=p,l.clearRect(0,0,o,r),l.fillStyle=s.bg||"#1E2230",l.beginPath(),l.roundRect(0,0,o,r,30),l.fill(),l.fillStyle=s.fg||"#F2C14E",l.font=`900 ${s.size||110}px Inter`,l.textAlign="center",l.textBaseline="middle",l.fillText(p,o/2,r/2+6),c.needsUpdate=!0)},h.userData.upd(0),h};var Bu=["#E8667F","#F2C14E","#43C4B4","#9A6AE8","#FF8A3A","#4A86C7","#7BC86A"];var Q4=(n={})=>fe(256,256,e=>{if(e.clearRect(0,0,256,256),e.strokeStyle="#1A1A24",e.fillStyle="#1A1A24",e.lineWidth=11,e.lineCap="round",n.gafas&&(e.lineWidth=8,e.beginPath(),e.arc(88,108,32,0,7),e.stroke(),e.beginPath(),e.arc(168,108,32,0,7),e.stroke(),e.beginPath(),e.moveTo(120,108),e.lineTo(136,108),e.stroke(),e.lineWidth=11),e.beginPath(),e.arc(88,108,11,0,7),e.fill(),e.beginPath(),e.arc(168,108,11,0,7),e.fill(),n.enfado?(e.beginPath(),e.moveTo(52,58),e.lineTo(118,80),e.stroke(),e.beginPath(),e.moveTo(204,58),e.lineTo(138,80),e.stroke(),e.beginPath(),e.arc(128,215,40,Math.PI*1.2,Math.PI*1.8),e.stroke()):(e.beginPath(),e.arc(128,150,50,.15*Math.PI,.85*Math.PI),e.stroke()),n.pelo){e.lineWidth=8;for(let t=0;t<5;t++)e.beginPath(),e.moveTo(90+t*19,40),e.quadraticCurveTo(80+t*19,15,100+t*19,4),e.stroke()}if(n.pest){e.lineWidth=6;for(let t of[88,168])for(let i of[-14,0,14])e.beginPath(),e.moveTo(t+i,92),e.lineTo(t+i*1.4,76),e.stroke()}}),Uu={},j4=(n,e,t={})=>{let i=new ie,s=new H(new ot(.3,24,18),new ye({color:e,roughness:.25,metalness:.05,emissive:e,emissiveIntensity:.12}));s.scale.set(1,1.18,1),s.castShadow=!0,i.add(s);let o=new H(new qt(.05,.08,10),T(e));o.position.y=-.38,o.rotation.x=Math.PI,i.add(o),t.hilo!==!1&&i.add(M(.008,.9,.008,T("#EDE7DA"),0,-.85,0,!1));let r=JSON.stringify(t),a=we(Uu[r]||(Uu[r]=Q4(t)),.42,.42);if(a.position.set(0,.02,.3),a.renderOrder=3,a.castShadow=!1,i.add(a),a.visible=!!t.cara,i.userData.cara=a,t.gorro){let l=new H(new qt(.13,.32,16),new ye({map:ey(t.gorro),roughness:.6}));l.position.set(.05,.48,0),l.rotation.z=-.15,i.add(l);let c=new H(new ot(.04,10,8),T("#F2C14E"));c.position.set(.09,.65,0),i.add(c)}return n.add(i),i},ey=n=>fe(128,128,e=>{e.fillStyle=n,e.fillRect(0,0,128,128),e.fillStyle="#FBF7EC";for(let t=0;t<6;t++)e.fillRect(0,t*24,128,10)});var ty=(n,e,t=0,i=2.2,s=.06)=>{n.position.y=i+Math.sin(e*1.6+t*1.7)*s,n.rotation.z=Math.sin(e*1.1+t)*.08},el=(n,e,t,i=5,s=2.3,o=1)=>{let r=ue(o),a=[];for(let l=0;l<i;l++){let c=j4(n,Bu[(l+o)%Bu.length]);c.position.set(e+(r()-.5)*.9,s+r()*.5,t+(r()-.5)*.4),a.push([c,c.position.y])}return l=>a.forEach(([c,h],d)=>ty(c,l,d+o,h,.05))};var hv=(()=>{let n=[];for(let e of[-1,1])for(let t of[0,1])for(let i=0;i<5;i++)n.push([e*(2.9+t*.75),-2+i*.8,e*-Math.PI/2]);return n})();var Xu=(n,e,t,i=2)=>{n.add(M(i,.08,.5,T("#A87A52"),e,.5,t)),n.add(M(i,.5,.08,T("#A87A52"),e,.8,t-.24));for(let s of[-1,1])n.add(M(.08,.5,.45,T("#3A3A44"),e+s*(i/2-.15),.25,t))};var ny=(n={})=>li({outfit:"roxo",hair:"old",hairc:"#E8E2D8",glasses:!0,glow:0,lash:!0,...n});var iy=(n,e=1)=>{let t=new ie;t.add(M(.42*e,.22*e,.1*e,T("#F2C14E"),0,0,0));let i=we(at(["SALADAS"],{bg:"#C9361F",fg:"#fff",size:70,w:420,h:130}),.38*e,.12*e);return i.position.z=.052*e,t.add(i),n.add(t),t};var tl=(n,e,t)=>{n.add(M(.12,3,.12,T("#4A4A54",{metalness:.5}),e,1.5,t)),n.add(M(1.3,.9,.06,T("#F4F0E4"),e,3.05,t+.1)),n.add(M(.5,.36,.07,T("#C9361F"),e,2.85,t+.11));let i=new H(new Yt(.23,.02,8,24),T("#E0602A"));i.rotation.x=Math.PI/2,i.position.set(e,2.68,t+.38),n.add(i)};var qu=(n,e=.28)=>{let t=x4(n);return i=>t(i*e)},es=[[0,1.5,4.6],[0,1.5,-.5],[0,1.5,4.1],[0,1.5,-.5]];se.tiendaIn=(n,e)=>{n.background=new te("#07060E");let t=e.col||"#C8602E",i=new H(new ce(3.4,4.4),T("#3A3448",{roughness:1}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);let s=T(t,{roughness:.9,side:St,emissive:t,emissiveIntensity:e.glow??.12});s.depthWrite=!1;for(let l of[-1,1]){let c=M(.03,2.58,4.4,s,l*.82,1,0);c.rotation.z=l*.675,n.add(c)}let o=new Jo;o.moveTo(-1.65,0),o.lineTo(1.65,0),o.lineTo(0,2.05),o.lineTo(-1.65,0);let r=new H(new wa(o),s);r.position.z=-2.2,n.add(r);let a=M(.02,1.9,.01,T("#3A2A22"),0,.95,-2.18);n.add(a),n.add(new pe("#FFC890","#2A2440",e.dim?.25:.55))};var sy=()=>{let n=new ie;n.add(new H(new Ye(.05,.05,.26,14),T("#C9361F",{metalness:.3})));let e=new H(new Ye(.055,.055,.06,14),T("#2A2A34"));return e.position.y=.16,n.add(e),n};var oy=(n,e,t)=>{let i=t.map(([o,,r,a=1.6,,l=60])=>B4(n,o,a,r,l)),s=t.map(([,o])=>typeof o=="number"?o:L(e,o));return(o,r)=>i.forEach((a,l)=>bo(a,o,s[l],t[l][4]??(l+1<s.length?s[l+1]-.1:1e9),r))};var Yu=n=>{n.add(M(3.6,.9,.7,T("#E8E2D4"),0,.45,-2.4)),n.add(M(3.6,.06,.74,T("#8E6242"),0,.92,-2.4));for(let t=0;t<3;t++)n.add(M(1.1,.7,.4,T("#C9925A"),-1.2+t*1.2,2.2,-2.55));let e=M(.4,.25,.22,T("#C9CDD2",{metalness:.6}),.9,1.07,-2.4);return n.add(e),z4(n,0,-.3,.75,2,.9,"#D8B48A"),e};var ry=()=>fe(512,340,n=>{n.clearRect(0,0,512,340),n.fillStyle="#A07AE8";for(let[e,t,i]of[[150,200,90],[250,150,115],[360,195,95],[255,230,95]])n.beginPath(),n.arc(e,t,i,0,7),n.fill();n.fillStyle="#C8B0F6",n.beginPath(),n.arc(220,120,40,0,7),n.fill(),n.fillStyle="#2A1A4A",n.beginPath(),n.arc(215,205,12,0,7),n.arc(295,205,12,0,7),n.fill(),n.strokeStyle="#2A1A4A",n.lineWidth=8,n.beginPath(),n.arc(255,225,26,.3,2.84),n.stroke()});var ay=(n=[])=>{let e=G4(["","","","","NUBE LILA","200 MIL","SEGUIDORES",...n],{hora:"10:42",bg:"#1A1230"}),t=we(ry(),.4,.27);return t.position.set(0,.2,.04),t.castShadow=!1,e.add(t),e};var Zu=(n,e,t,i="#4A86C7")=>{n.add(M(2.7,.45,1.3,T("#6B4A33"),e,.25,t)),n.add(M(2.6,.25,1.2,T("#F3EEE4"),e,.6,t)),n.add(M(1.7,.16,1.24,T(i,{roughness:.9}),e+.45,.78,t)),n.add(M(.5,.18,.8,T("#FFFFFF"),e-1,.8,t))},$u=(n={})=>q0(Nu,{x:.05,z:-1,y:1.12,...n});var ly={amanecer:{exposure:1.02,bloom:.38,vig:.5},dia:{exposure:1,bloom:.32,vig:.45},tarde:{exposure:1,bloom:.45,vig:.55},tormenta:{exposure:.95,bloom:.35,vig:.65},noche:{exposure:1.05,bloom:.55,vig:.62}},cy={W:[[0,1.8,8.5],[0,1.25,0],[0,1.7,7.6],[0,1.2,0]],M:[[0,1.4,5],[0,1.1,0],[0,1.4,4.5],[0,1.1,0]],C:[[0,1.45,3.3],[0,1.25,0],[0,1.45,2.9],[0,1.28,0]]};var hy=n=>n.ambo&&n.ambo.mode||(n.amb==="barco"&&n.ambo&&n.ambo.storm?"tormenta":n.ambo&&n.ambo.night?"noche":"dia"),dy=(n,e,t,i,s=2.2)=>{let o={y:ws,w:C4,p:nl,r:(l,c,h,d)=>ws(l,c,h,d,zu),b:(l,c,h,d)=>ws(l,c,h,d,O4)},r=t.map(([l,,c="y",h=i,d=s])=>o[c](n,l,d,h)),a=t.map(([,l])=>typeof l=="number"?l:L(e,l));return(l,c)=>r.forEach((h,d)=>{let u=t[d][5],p=typeof u=="number"&&u!==1?u:u||d+1>=a.length?99:a[d+1]-.15;bo(h,l,a[d],p,c)})},uy=(n,e,t)=>({amb:n.amb||"playa",ambo:n.ambo||{},fov:n.fov||32,atores:n.A||[],look:{...ly[hy(n)],...n.look||{}},lookFn:n.lookFn,extra:(i,s,o)=>{let r=n.L?dy(i,e,n.L,n.lp||[0,2.25,0],n.lw||1.6):null,a=n.H?oy(i,e,n.H):null,l=n.P?K4(i,e,n.P):null,c=n.x?n.x(i,o,s):null;return{update:(h,d,u)=>{n.shake&&U4(u,n.shake(h),h),r&&r(h,u),a&&a(h,u),l&&l(h,u),c&&c(h,u,d)}}},c:n.cam||n.c||cy.M,k:n.k??1,range:n.range,blur:n.blur}),me=(n,e)=>w4(n,(t,i)=>uy(e(t,i),i,t));var Cs=(n,e={})=>li({outfit:["laranja","azul","verde","hero","terno","rosa"][n%6],hair:["afro",null,"bob",null,"afro",null][n%6],hairc:"#1A1410",glow:0,tint:"#E8D2B8",s:.9,...e});var fy=(n,e,t,i=3.2,s=1.7)=>{let o=ws(n,["CAP\xCDTULO "+e],1.3,[0,s+.45,i],{bg:"#2A2A34",fg:"#F2C14E"}),r=nl(n,[t],Math.max(2.2,t.length*.11),[0,s,i],{size:76});return(a,l)=>{bo(o,a,.05,1e9,l),bo(r,a,.35,1e9,l)}},Ps=(n,e,t,i,s={},o,r)=>me(n,()=>({amb:i,ambo:s,cam:o||[[-1.4,2,9.5],[0,1.6,3.4],[1.4,1.9,8.8],[0,1.6,3.4]],blur:10,look:{vig:.72},x:(a,l,c)=>{let h=fy(a,e,t,3.4),d=r?r(a):null;return(u,p,g)=>{h(u,p),d&&d(u,p)}}}));var Y0=(n,e,t={})=>{let i=new ie;i.add(M(.1,.18,.015,T("#1A1A24",{metalness:.4}),0,0,0,!1));let s=new H(new ce(.085,.16),new Xe({color:t.col||"#CFE2FF",toneMapped:!1}));s.position.z=.009,i.add(s),n.add(i);let o=new Oe("#9FC0FF",1.6,2.4,1.6);return n.add(o),(r,a=0,l=1)=>{let c=dr(e);i.visible=l>.5,i.position.set(c.x+Math.sin(r*70)*a*.012,c.y+.07,c.z+.07),i.rotation.x=-.35,o.intensity=1.6*l,o.position.set(c.x,c.y+.2,c.z+.4)}};se.gim=(n,e={})=>{n.background=new te("#0C0A1E"),n.fog=new Ee("#140E2C",.03);let t=yn(30,30,"#A8743E");n.add(t);let i=new H(new ba(1.75,1.83,48),new Xe({color:"#F4F0E4",transparent:!0,opacity:.55}));i.rotation.x=-Math.PI/2,i.position.set(0,.012,0),n.add(i);let s=M(.08,.005,30,new Xe({color:"#F4F0E4",transparent:!0,opacity:.45}),0,.012,0,!1);s.rotation.y=Math.PI/2,n.add(s);let o=T("#2E3A6A",{roughness:.9});n.add(M(30,8,.3,o,0,4,-6.2));for(let g of[-1,1])n.add(M(.3,8,30,o,g*9.5,4,0));n.add(M(30,1.1,.32,T("#C9361F"),0,.55,-6.05));for(let g of[-1,1])tl(n,g*5.6,-6);nl(n,["FIESTA DE FIN DE CURSO"],5.4,[0,4.6,-6]),e.globos!==!1&&(el(n,-3.6,-5.4,6,2.9,1),el(n,3.6,-5.4,6,2.9,3),el(n,-7.5,-3.5,5,2.6,5),el(n,7.5,-3.5,5,2.6,2));let r=new ie;r.add(M(1.8,.95,.7,T("#1A1A24",{metalness:.3}),0,.47,0)),r.add(M(1.8,.04,.7,T("#3A3A48"),0,.96,0));let a=ut(1.6,.18,"#5AC8FF",1.4);a.position.set(0,.7,.36),r.add(a);for(let g of[-1,1])r.add(M(.55,1.3,.5,T("#14141A"),g*1.3,.65,0));r.position.set(3.4,0,-2.6),n.add(r);let l=new ye({color:"#E8ECF4",metalness:.95,roughness:.18,emissive:"#5A5A7A",emissiveIntensity:.35,flatShading:!0}),c=new H(new _a(.42,2),l);c.position.set(0,4.6,-.6),n.add(c),n.add(M(.02,2.5,.02,T("#888"),0,6.1,-.6,!1)),n.userData.bola=c;let h=ue(5),d=[],u=["#FF5A9A","#5AC8FF","#F2C14E","#B48AE8","#FFFFFF"];for(let g=0;g<46;g++){let E=Ue(u[g%5],.16+h()*.14,.8),m=h();m<.55?E.position.set((h()-.5)*17,.8+h()*6,-6):E.position.set((m<.78?-1:1)*9.3,.8+h()*6,-5+h()*8),E.userData.p=h()*6,n.add(E),d.push(E)}if(n.userData.dots=d,e.gente!==!1){let g=[],E=ue(12);for(let m=0;m<3;m++)for(let f=0;f<18;f++){let A=-7.5+f*.88+m%2*.4+(E()-.5)*.2;Math.abs(A-3.4)<1.6&&m===0||g.push([A,-3.4-m*.8,0])}for(let m of[-1,1])for(let f=0;f<2;f++)for(let A=0;A<6;A++)g.push([m*(4.6+f*.9+A%2*.3),-2.2+A*1,0]);_s(n,g,{h:1.55,tint:e.oscuro?"#2A2A40":"#C8C0E8",raised:e.raised??.25,jump:e.salta??.05})}if(e.oscuro){n.add(new pe("#2A3060","#0A0A14",.22)),l.emissiveIntensity=.05;return}n.add(new pe("#9A8AE8","#2A1A3A",.75));for(let[g,E]of[[-5,"#FF5A9A"],[5,"#5AC8FF"],[0,"#B48AE8"]]){let m=new Oe(E,10,14,1.4);m.position.set(g,4.5,-2.5),n.add(m)}let p=new un("#FFE8D0",e.foco?18:40,22,.9,.6,1.2);if(p.position.set(0,9,5),p.target.position.set(0,0,-1),p.castShadow=!0,n.add(p,p.target),e.foco){let g=e.focoX??0,E=e.focoZ??.2,m=new un("#FFF6E0",90,14,.22,.4,1.1);m.position.set(g,8,E+3),m.target.position.set(g,0,E),m.castShadow=!0,n.add(m,m.target);let f=new H(new Qt(1.25,40),new Xe({color:"#FFF6E0",transparent:!0,opacity:.28,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(g,.015,E),n.add(f),n.userData.foco=[m,f]}};se.bano=(n,e={})=>{n.background=new te("#C8D8DC"),n.fog=new Ee("#C8D8DC",.04),n.add(Rn(14,14,"#DDE6EA","#C8D2D8",12));let t=fe(512,512,a=>{a.fillStyle="#CFE6E4",a.fillRect(0,0,512,512),a.strokeStyle="#A8C4C2",a.lineWidth=4;for(let l=0;l<=8;l++)a.beginPath(),a.moveTo(l*64,0),a.lineTo(l*64,512),a.moveTo(0,l*64),a.lineTo(512,l*64),a.stroke()});t.wrapS=t.wrapT=Gt,t.repeat.set(4,1.5);let i=new H(new ce(14,5),new ye({map:t,roughness:.5}));i.position.set(0,2.5,-1.4),i.receiveShadow=!0,n.add(i),n.add(M(1.4,1.95,.06,T("#8A9098",{metalness:.6}),0,1.72,-1.36));let s=new H(new ce(1.28,1.82),new ye({color:"#B8D2E0",metalness:.9,roughness:.08,emissive:"#5A7A8A",emissiveIntensity:.35}));s.position.set(0,1.72,-1.32),n.add(s),n.add(M(1.1,.16,.55,T("#F4F6F8",{roughness:.3}),0,.86,-1.1)),n.add(M(.3,.78,.3,T("#E8ECEE"),0,.39,-1.2));let o=M(.05,.2,.05,T("#B8BCC4",{metalness:.8}),0,1.02,-1.28);n.add(o);for(let a of[-1,1])for(let l=0;l<2;l++)n.add(M(.06,2.1,1.2,T("#6AA8C8"),a*(2+l*1.3),1.05,-.7));let r=ut(2.4,.14,"#F4FAFF",1.6);r.position.set(0,3.2,-1.3),n.add(r),n.add(new pe("#F4FAFF","#8A9AA0",1.1)),n.add(ze("#F4FAFF",1.6,[2,6,5],8,30))};se.pasilloI=(n,e={})=>{n.background=new te("#2A2438"),n.fog=new Ee("#3A3048",.05),n.add(Rn(8,60,"#B8B0A0","#A89F8E",30));let t=T("#D8CFB8",{roughness:.9});for(let c of[-1,1])n.add(M(.3,4,60,t,c*2.6,2,-20));n.add(M(6,.3,60,T("#C8C0AA"),0,4,-20));let i=["#4A86C7","#36AEA2","#E8667F","#F2C14E","#7F6BC4"];for(let c=0;c<26;c++)for(let h of[-1,1]){let d=2-c*.62,u=i[(c+(h>0?2:0))%5];n.add(M(.42,1.9,.58,T(u,{roughness:.5,metalness:.2}),h*2.22,.95,d));for(let p=0;p<3;p++)n.add(M(.01,.02,.3,T("#1A1A24"),h*2,1.55+p*.06,d,!1))}for(let c=0;c<7;c++){let h=ut(1,.6,"#FFF0D8",1.3);h.rotation.x=Math.PI/2,h.position.set(0,3.84,1-c*4),n.add(h)}let s=new ie;s.add(M(2.4,2.8,.2,T("#6A3AB8"),0,1.4,0));let o=ut(2,2.4,"#FFB2E0",1.6);o.position.set(0,1.35,.12),s.add(o);let r=or(["GIMNASIO"],1.6,{bg:"#F2C14E",fg:"#2A2A34"});r.position.set(0,3.2,.12),s.add(r),s.position.set(0,0,-16),n.add(s);let a=new Oe("#FF8AD0",6,10,1.4);a.position.set(0,2,-15),n.add(a),n.add(new pe("#FFF0D8","#6A5A48",.9));let l=new Oe("#FFF0D8",9,12,1.4);l.position.set(0,3.5,1),n.add(l)};se.estudio=(n,e={})=>{n.background=new te("#E8E4DC"),n.fog=new Ee("#E8E4DC",.035),n.add(yn(20,20,"#C89A62")),n.add(M(20,5,.3,T("#F4F0E8"),0,2.5,-3.6));let t=new H(new ce(9,2.2),new ye({color:"#C8DCE8",metalness:.85,roughness:.1,emissive:"#7A8A9A",emissiveIntensity:.3}));t.position.set(0,1.5,-3.44),n.add(t),n.add(M(9,.05,.05,T("#B8BCC4",{metalness:.8}),0,1.05,-3.2));let i=or(["UNIVERSIDAD DE OXFORD \xB7 2015"],3.6,{bg:"#2F5A9A",fg:"#FFFFFF"});i.position.set(0,3.25,-3.4),n.add(i),n.add(new pe("#FFFFFF","#B8A890",1.05)),n.add(ze("#FFF4E0",2,[-5,8,6],10,40))};var py=(n,e,t,i="14")=>{let s=new ie,o=T("#4A5060",{metalness:.6,roughness:.4}),r=new ye({color:"#BFE0F0",transparent:!0,opacity:.28,roughness:.05,metalness:.3});s.add(M(2.8,.08,1.2,o,0,2.35,-.1));for(let u of[-1,1])s.add(M(.08,2.35,.08,o,u*1.35,1.17,-.6));let a=new H(new ce(2.6,1.9),r);a.position.set(0,1.25,-.62),s.add(a);let l=new H(new ce(1,1.9),r);l.rotation.y=Math.PI/2,l.position.set(-1.35,1.25,-.15),s.add(l),s.add(M(1.8,.06,.4,T("#8E6242"),.2,.5,-.4));for(let u of[-1,1])s.add(M(.06,.5,.3,o,.2+u*.8,.25,-.4));let c=ut(.9,1.4,"#F2A8C8",.9);c.position.set(.9,1.3,-.6),s.add(c);let h=M(.06,2.8,.06,o,1.6,1.4,.3);s.add(h);let d=we(at(["BUS "+i],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:420,h:150}),.55,.2);return d.position.set(1.6,2.6,.34),s.add(d),s.position.set(e,0,t),n.add(s),s},my=(n,e,t)=>{let i=new ie;i.add(M(1.7,2.1,1.2,T("#2E7D6A",{roughness:.6}),0,1.05,0)),i.add(M(1.9,.1,1.5,T("#C9361F"),0,2.2,.15));let s=ut(1.2,.7,"#FFE9B8",1.2);s.position.set(0,1.35,.61),i.add(s);let o=ue(3);for(let a=0;a<8;a++)i.add(M(.22,.3,.02,T(["#F2C14E","#E8667F","#4A86C7","#5FB04A"][a%4]),-.7+a%4*.46,.55+Math.floor(a/4)*.36,.62,!1));let r=we(at(["QUIOSCO"],{bg:"#FBF7EC",fg:"#2E7D6A",size:90,w:520,h:150}),.9,.26);return r.position.set(0,2.42,.75),i.add(r),i.position.set(e,0,t),n.add(i),i};se.parada=(n,e={})=>{se.barrio(n,{dusk:!e.dia,...e}),py(n,e.enfrente?.4:-1,-.85,e.enfrente?"27":"14"),e.enfrente||my(n,3.6,-.9);let t=or(["INSTITUTO"],2.4,{bg:"#2F5A9A",fg:"#FFFFFF"});t.position.set(-4.5,3.6,-2.2),n.add(t);for(let s of[-6,6]){let o=new ie;o.add(M(.08,3.6,.08,T("#3A3E48",{metalness:.6}),0,1.8,0));let r=Ue("#FFE2A8",.7,.9);r.position.y=3.6,o.add(r),o.position.set(s,0,.9),n.add(o)}let i=new Oe("#FFD9A0",6,8,1.4);i.position.set(-1,2.6,.4),n.add(i)};se.patio=(n,e={})=>{n.background=new te("#9FC8E8"),n.fog=new Ee("#CFE0EE",.02),Je(n,-100,400,200,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),n.add(Rn(40,40,"#C8BCA8","#B8AC98",20)),n.add(M(30,6,.4,T("#E8D2B0"),0,3,-5.5));for(let i=0;i<9;i++)for(let s=0;s<2;s++){let o=ut(1.2,.9,"#BFE0F0",.4);o.position.set(-8+i*2,2.2+s*2,-5.28),n.add(o)}let t=or(["INSTITUTO"],2.6,{bg:"#2F5A9A",fg:"#FFFFFF"});t.position.set(0,5.3,-5.25),n.add(t),tl(n,-5.5,-5.1),tl(n,5.5,-5.1);for(let i of[-8,8])dt(n,i,-3.5,1.2,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(i));n.add(new pe("#E9EEFF","#6A5A4A",1.05)),n.add(ze("#FFF0D8",2.6,[-10,14,10],14,50))};var gy=(n,e,t,i=1)=>{let s=new ie;s.add(M(.3*i,.3*i,.3*i,T("#C9361F"),0,.15*i,0)),s.add(M(.08*i,.3*i,.08*i,T("#6A4224"),0,.4*i,0)),[[.55,.6,.55],[.45,.55,.95],[.32,.45,1.3]].forEach(([l,c,h])=>{let d=new H(new qt(l*i,c*i,14),T("#2E7D4A",{roughness:.8}));d.position.y=h*i,d.castShadow=!0,s.add(d)});let o=we(Va("\u2605","#F2C14E",160),.3*i,.24*i);o.position.y=1.62*i,s.add(o);let r=[],a=ue(3);for(let l=0;l<16;l++){let c=a()*6.28,h=.45+a()*1,d=(1.4-h)*.42,u=Ue(["#FF5A5A","#F2C14E","#5AC8FF","#FFFFFF"][l%4],.12*i,.9);u.position.set(Math.cos(c)*d*i,h*i,Math.sin(c)*d*i+.05),s.add(u),r.push(u)}return s.position.set(e,0,t),n.add(s),s.userData.L=r,s},k0=(n,e,t,i,s,o="#F2C14E",r=.18)=>{for(let l=0;l<=26;l++){let c=l/26,h=Ue(l%2?o:"#E8344A",.14,.85);h.position.set(e+(t-e)*c,i-Math.sin(c*Math.PI)*r,s),n.add(h)}},Ey=()=>fe(256,256,n=>{n.clearRect(0,0,256,256),n.strokeStyle="#FFFFFF",n.lineWidth=14,n.lineCap="round";for(let e=0;e<6;e++)n.save(),n.translate(128,128),n.rotate(e*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-100),n.moveTo(0,-60),n.lineTo(-25,-85),n.moveTo(0,-60),n.lineTo(25,-85),n.stroke(),n.restore()});se.aulaN=(n,e={})=>{se.aula(n,e),k0(n,-2.2,2.2,3.25,-3.3),k0(n,-6,-2.4,3.5,-3.3,"#5FB04A"),k0(n,2.4,6,3.5,-3.3,"#5FB04A"),gy(n,-3,-2.6,1.1);let t=Ey();for(let[s,o]of[[3.2,2.8],[3.9,2.2],[4.5,2.9],[-4.2,2.4],[-4.8,1.9]]){let r=we(t,.5,.5);r.position.set(s,o,-3.4),r.castShadow=!1,n.add(r)}let i=we(at(["\xA1FELICES FIESTAS!"],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:900,h:150}),2.4,.4);i.position.set(0,3.7,-3.35),n.add(i),N4(n,[0,2.6,1],4,8)};se.patioN=(n,e={})=>{if(se.patio(n,e),e.otono){let t=ue(7);for(let i=0;i<60;i++){let s=M(.12,.01,.08,T(["#E8843E","#C9361F","#F2C14E"][i%3]),(t()-.5)*12,.012,(t()-.5)*6,!1);s.rotation.y=t()*3,n.add(s)}Xu(n,.3,-.6,2)}if(e.nieve){let t=M(40,.03,40,T("#F4F6FA",{roughness:.9}),0,.015,0);t.receiveShadow=!0,n.add(t),n.background=new te("#B8C8DC"),n.fog=new Ee("#D8E2EE",.05)}};var yy=(n,e,t,i)=>Wu(n,e,t,i,{w:600,h:220,size:130});var Z0=(n,e=1,t={})=>{let i=new ie,s="#EDE7DA";i.add(M(.14,2.4,.3,T(s),-.62,1.2,0)),i.add(M(.14,2.4,.3,T(s),.62,1.2,0)),i.add(M(1.38,.16,.3,T(s),0,2.45,0));let o=new H(new ce(1.1,2.3),new Xe({color:t.day?"#E9B48C":"#1A2244"}));o.position.set(0,1.15,-.1),i.add(o);let r=new ie;r.add(M(1.08,2.28,.06,T("#8E6242"),.54,1.14,0)),r.add(M(.07,.07,.07,T("#F2C14E",{metalness:.6}),.96,1.1,.06)),r.position.set(-.54,0,.05),i.add(r);let a=new Oe("#FFC27A",3,4,1.6);a.position.set(0,2.6,-.6),i.add(a);let l=Ue("#FFC27A",.6,.5);return l.position.set(0,2.62,-.25),i.add(l),i.position.set(t.x??0,0,t.z??-2.7),n.add(i),i.userData.set=c=>{r.rotation.y=-c*1.9},i.userData.set(e),i};var dv=Math.PI/180;var Ay=(n,e,t)=>{[-1,1].forEach(s=>n.add(M(.08,2,.08,T("#E8E2D2"),e+s*1.1,1,t)));let i=we(at(["META"],{bg:"#E8447A",fg:"#FFFFFF",size:90,w:700,h:150}),2.2,.47);i.position.set(e,2,t),n.add(i)};se.pista=(n,e={})=>{n.background=new te("#8FC0E8"),n.fog=new Ee(e.tarde?"#F2C8A0":"#D8E6EE",.014),Je(n,-200,700,260,e.tarde?[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]]:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]]);let t=ue(e.seed||9),i=["#2E4F2C","#3B6636","#55813F","#A9B65A"],s=new H(new ce(300,300),T("#5E9A48",{roughness:1}));if(s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),e.parque){let o=new H(new ce(200,4.2),T("#C8AA7A",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,.4),o.receiveShadow=!0,n.add(o);for(let r=0;r<70;r++){let a=-60+r*1.9+t()*1.2;dt(n,a,-3.2-t()*7,1.2+t()*.7,i,r),r%2&&dt(n,a+.8,4.2+t()*5,1.1+t()*.6,i,r+90)}for(let r=0;r<12;r++)Xu(n,-40+r*7,-2.4,1.6)}else{let o=fe(1024,256,l=>{l.fillStyle="#C8553A",l.fillRect(0,0,1024,256);let c=ue(2);for(let h=0;h<3e3;h++)l.fillStyle=`rgba(80,20,10,${c()*.18})`,l.fillRect(c()*1024,c()*256,2,2);l.fillStyle="#F4F0E8";for(let h=0;h<=5;h++)l.fillRect(0,8+h*48,1024,4)});o.wrapS=Gt,o.repeat.set(30,1);let r=new H(new ce(200,6),new ye({map:o,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(0,.01,.3),r.receiveShadow=!0,n.add(r);for(let l=0;l<5;l++){let c=M(80,.45,.9,T(["#2F5A9A","#3A6AB0"][l%2],{roughness:.7}),0,.22+l*.45,-5.2-l*.9);c.receiveShadow=!0,n.add(c)}let a=[];for(let l=0;l<5;l++)for(let c=0;c<70;c++)t()<(e.lleno?.85:.5)&&a.push([-34+c+t()*.4,-5.2-l*.9,.45+l*.45]);_s(n,a,{h:1.3,seed:3,raised:.45});for(let l=0;l<18;l++)dt(n,-60+l*7+t()*2,-12-t()*6,1.6+t()*.8,i,l);if(e.meta!==void 0){let l=fe(64,512,h=>{for(let d=0;d<32;d++)for(let u=0;u<4;u++)h.fillStyle=(d+u)%2?"#111":"#FFF",h.fillRect(u*16,d*16,16,16)}),c=new H(new ce(.5,6),new ye({map:l,roughness:.8}));c.rotation.x=-Math.PI/2,c.position.set(e.meta,.015,.3),n.add(c),Ay(n,e.meta,-2.9)}}n.add(new pe("#EAF4FF","#5A6A4A",1)),n.add(ze(e.tarde?"#FFC890":"#FFF0D0",2.8,[-8,18,8],16,80))};se.polid=(n,e={})=>{n.background=new te("#1A1E2C"),n.fog=new Ee("#2A2E40",.03),n.add(yn(30,30,"#C8904E"));let t=T("#D8D2C2",{roughness:.9});n.add(M(30,9,.3,t,0,4.5,-8.2));for(let r of[-1,1])n.add(M(.3,9,30,t,r*9.5,4.5,0));n.add(M(30,1.2,.32,T("#2F5A9A"),0,.6,-8.05));for(let r of[-1,1])tl(n,r*6.6,-7.9);for(let r=0;r<4;r++){let a=M(18,.45,.8,T(["#C9361F","#B02A18"][r%2],{roughness:.7}),0,.22+r*.45,-4.6-r*.8);a.receiveShadow=!0,n.add(a)}let i=ue(e.seed||21),s=[];for(let r=0;r<4;r++)for(let a=0;a<22;a++)i()<(e.vacio?.15:.9)&&s.push([-8.4+a*.8+i()*.2,-4.6-r*.8,.45+r*.45]);_s(n,s,{h:1.35,seed:5,raised:e.raised??.6}),nl(n,["OLIMPIADAS DEL INSTITUTO \u{1F3C6}"],4.6,[0,5,-8],{bg:"#2F5A9A"});for(let r=0;r<4;r++)for(let a of[-1,1]){let l=Ue("#FFF6E0",1.2,.8);l.position.set(a*(2+r*2.2),7.4,-3),n.add(l)}n.add(new pe("#FFF6E8","#6A5040",1.15));let o=new un("#FFF2DC",60,26,.9,.6,1.1);o.position.set(1,10,5),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target)};var Fs=(n,e,t,i)=>{let s=yy(n,e,t,i);return o=>s.userData.upd(o)};var Zt=(n=0,e=0,t=4.2,i=1.3)=>[[n-.25,i+.2,e+t],[n,i,e],[n+.25,i+.15,e+t-.5],[n,i,e]],Is=(n=0,e=0,t=2.5,i=1.55)=>[[n-.1,i+.08,e+t],[n,i,e],[n+.1,i+.05,e+t-.35],[n,i,e]];var W0=(n,e)=>n.pose({armL:[40,70],armR:[40,70],lean:6+Math.sin(e*14)*4,bob:Math.abs(Math.sin(e*14))*.03}),vy=(n,e)=>n.pose({armL:[125,150],armR:[125,150],lean:5+Math.sin(e*14)*3,bob:Math.abs(Math.sin(e*14))*.02}),$0=n=>n.pose({armL:[12,8],armR:[128,150],head:3});var J0=n=>n.pose({armL:[12,8],armR:[72,95],head:8});var Ju=(n,e)=>n.pose({armL:[48,68],armR:[48,68],bob:Math.abs(Math.sin(e*22))*.006}),gt=(n={})=>Nu({outfit:"hero",...n}),ci=(n={})=>R4({outfit:"amarelo",...n}),Ty=n=>{if(n.lin)return;let e=M(.13,.07,.05,T("#2A2A34"),0,.28,.13);n.head.add(e);let t=Ue("#FFF4C8",.55,.95);t.position.set(0,.28,.17),n.head.add(t);let i=new Oe("#FFF0C8",1.4,3.2,1.6);i.position.set(0,.28,.3),n.head.add(i),n.lin=t},ur=(n={})=>{let e=n.pose;return ci({...n,pose:(t,i)=>{Ty(t),e?e(t,i):t.pose()}})},My=n=>{if(n.rul)return;let e=T("#F29AB0",{roughness:.6});for(let t=0;t<5;t++){let i=new H(new Ye(.045,.045,.12,10),e);i.rotation.z=Math.PI/2,i.position.set(-.16+t*.08,.3+Math.sin(t/4*Math.PI)*.05,.02),n.head.add(i)}n.rul=1},wo=(n={})=>{let e=n.pose;return ny({...n,pose:(t,i)=>{My(t),e?e(t,i):t.pose()}})},Sy=(n={})=>li({outfit:"avental",glow:0,tint:"#E8D2B8",...n}),Ku=(n={})=>({tipo:"perro",s:.8,...n}),Qu=(n={})=>({tipo:"gato",s:.7,...n}),_y=()=>fe(512,24,n=>{n.clearRect(0,0,512,24);let e=n.createLinearGradient(0,0,512,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.85,"rgba(220,235,255,.85)"),e.addColorStop(1,"rgba(255,255,255,1)"),n.fillStyle=e,n.beginPath(),n.moveTo(0,12),n.lineTo(500,4),n.arc(500,12,8,-Math.PI/2,Math.PI/2),n.lineTo(0,12),n.fill()}),K0=(n,e=6,t={})=>{let i=ue(t.seed||7),s=_y(),o=[];for(let r=0;r<e;r++){let a=new Zi({map:s,transparent:!0,depthWrite:!1,fog:!1,blending:dn,toneMapped:!1}),l=new ms(a);l.renderOrder=3,n.add(l);let c=-.35-i()*.5;o.push({s:l,x0:(i()-.5)*(t.wx||60),y0:(t.y||18)+i()*(t.wy||14),z:t.z??-45,ang:c,off:i()*10,per:2.2+i()*3.5,len:6+i()*7})}return(r,a=1,l=null)=>o.forEach((c,h)=>{let d;if(l&&l[h]!==void 0?d=(r-l[h])/.9:d=(r*a+c.off)%c.per/c.per/.3,!(a>0||l)||d<0||d>1){c.s.visible=!1;return}c.s.visible=!0;let p=Math.cos(c.ang),g=Math.sin(c.ang);c.s.position.set(c.x0+p*d*c.len*2,c.y0+g*d*c.len*2,c.z),c.s.material.rotation=c.ang,c.s.scale.set(c.len*(.4+.6*Math.sin(d*Math.PI)),c.len*.05,1),c.s.material.opacity=Math.sin(d*Math.PI)})};var by=n=>{let e=new te("#03040A"),t=new te("#3A5A9A"),i=new te("#E8A070"),s=Ue("#FFB070",40,0);s.position.set(8,2,-58),s.renderOrder=-1,s.material.fog=!1,n.add(s);let o=new pe("#FFD8B0","#4A4A60",0);return n.add(o),r=>{let a=r<.5?e.clone().lerp(t,r*2):t.clone().lerp(i,(r-.5)*2);n.background=a,n.fog&&n.fog.color.copy(a),s.material.opacity=.9*zt(.4,1,r),o.intensity=1.2*r}},Jn=(n,e={})=>{let t=M(2.3,.04,1.5,T(e.col||"#4A86C7",{roughness:.95}),.3,.02,.1);t.receiveShadow=!0,n.add(t);for(let a of[-1,1]){let l=M(.42,.1,.3,T(a<0?"#E8667F":"#F2C14E",{roughness:.9}),-.62,.07,.08+a*.38);n.add(l)}let i=sy();i.position.set(1.7,.14,.95),n.add(i);let s=iy(n,.7);s.position.set(1.75,.09,-.55),s.rotation.x=-Math.PI/2;let o=M(.04,1.6,.04,T("#6A6E78",{metalness:.5}),-3.2,.8,-2.5);n.add(o),n.add(M(.6,.04,.04,T("#6A6E78",{metalness:.5}),-3.2,1.5,-2.5));let r=new Oe("#9AAAF0",.6,6,1.6);return r.position.set(0,2.2,1.2),n.add(r),{t:i,g:s}},Fn=(n={})=>q0(gt,{x:1.25,z:.45,y:.1,eyes:[[0,"look"]],...n}),An=(n={})=>q0(ci,{x:1.25,z:-.3,y:.1,eyes:[[0,"look"]],...n}),ju=(n,e=1.2,t=-2.3)=>{let i=T("#EDE7DA");n.add(M(1.3,.1,.2,i,e,1,t)),n.add(M(1.3,.1,.2,i,e,2.3,t));for(let a of[-1,1])n.add(M(.1,1.4,.2,i,e+a*.6,1.65,t));let s=M(1.1,1.2,.02,new Xe({color:"#0E1630"}),e,1.65,t-.12);n.add(s);let o=we(fe(256,256,a=>{a.fillStyle="#0E1630",a.fillRect(0,0,256,256),a.fillStyle="#FFFFFF";let l=ue(4);for(let c=0;c<40;c++)a.fillRect(l()*256,l()*256,2,2)}),1.1,1.2);o.position.set(e,1.65,t-.1),n.add(o);let r=T("#3A3E48",{metalness:.6,roughness:.4});for(let a of[-1,1])n.add(M(.04,1.6,.04,r,e+a*.25,1.9,t-.4));for(let a=0;a<7;a++)n.add(M(.5,.03,.03,r,e,1.2+a*.22,t-.4));return s},ef=(n,e,t=1)=>{let i=new ie,s=new H(new Mn(.5*t,1),T("#6A625A",{roughness:1,flatShading:!0}));i.add(s),i.position.set(...e),n.add(i);let o=[],r=ue(9);for(let a=0;a<60;a++){let l=Ue("#C8B8A8",.08+r()*.08,.6);n.add(l),o.push([l,r(),r(),r()])}return a=>{s.rotation.x=a*.3,s.rotation.y=a*.5,o.forEach(([l,c,h,d],u)=>{let p=(a*.08+c)%1;l.position.set(e[0]+p*6+(h-.5)*.5,e[1]-p*1.2+(d-.5)*.5,e[2]-p*1.5),l.material.opacity=(1-p)*.7})}},wy=(n,e,t=1.2)=>{let i=fe(512,256,r=>{r.fillStyle="#2A6AC8",r.fillRect(0,0,512,256),r.fillStyle="#4AA85A";let a=ue(12);for(let l=0;l<14;l++)r.beginPath(),r.ellipse(a()*512,40+a()*180,30+a()*60,20+a()*40,a()*3,0,7),r.fill();r.fillStyle="rgba(255,255,255,.6)";for(let l=0;l<10;l++)r.beginPath(),r.ellipse(a()*512,a()*256,40+a()*50,6,0,0,7),r.fill()}),s=new H(new ot(t,48,32),new ye({map:i,roughness:.7}));s.position.set(...e),n.add(s);let o=Ue("#6AB0FF",t*3,.35);return o.position.set(...e),n.add(o),r=>{s.rotation.y=r*.15}},sl=(n,e=[-3,0,3],t=-1.6)=>{let i=[];for(let s of e){n.add(M(.08,3.2,.08,T("#2A2E36",{metalness:.5}),s,1.6,t)),n.add(M(.5,.08,.2,T("#2A2E36"),s+.2,3.2,t));let o=Ue("#FFC878",1.4,.7);o.position.set(s+.38,3.12,t),n.add(o);let r=new Oe("#FFC070",2.2,6,1.6);r.position.set(s+.38,3,t+.3),n.add(r),i.push([o,r])}return s=>i.forEach(([o,r],a)=>{let l=.85+.15*Math.sin(s*37+a*2);o.material.opacity=.7*l,r.intensity=2.2*l})},tf=(n,e,t)=>{n.add(M(1.4,1.1,.9,T("#2E6A3A",{roughness:.7}),e,.55,t)),n.add(M(1.46,.08,.96,T("#24502E"),e,1.14,t))};var Ry={exposure:.95,bloom:.55,vig:.7},xs={amb:"sala",ambo:{wall:"#2E2E5A",night:!0},look:{exposure:.9,bloom:.6,vig:.72}},nf={amb:"aula",look:{exposure:1,bloom:.3,vig:.45}},Ro={amb:"gris",look:$4},fr={amb:"barrio",ambo:{night:!0},look:{exposure:.98,bloom:.55,vig:.66}},sf={amb:"sala",ambo:{wall:"#3A3A5A",night:!0},look:Ry},Q0={amb:"puente",ambo:{tipo:"alto"},look:{exposure:1,bloom:.3,vig:.45}},Cy={amb:"puente",ambo:{tipo:"bajo"},look:{exposure:1,bloom:.3,vig:.45}},ts={amb:"sala",ambo:{wall:"#22223E",night:!0},look:{exposure:.9,bloom:.55,vig:.75}},j0=(n={})=>$u({x:1.05,y:.98,...n}),Ds=n=>{Zu(n,0,-1.2);let e=M(1.4,1.1,.05,new Xe({color:"#141E40"}),1.9,2,-2.9);n.add(e);let t=we(fe(256,200,s=>{s.fillStyle="#141E40",s.fillRect(0,0,256,200),s.fillStyle="#FFFFFF";let o=ue(2);for(let r=0;r<30;r++)s.fillRect(o()*256,o()*200,2,2);s.fillStyle="#F4F0DC",s.beginPath(),s.arc(190,50,22,0,7),s.fill()}),1.3,1);t.position.set(1.9,2,-2.86),n.add(t);let i=new Oe("#8AA0F0",.8,5,1.6);i.position.set(1.6,2,-1.8),n.add(i)},eh=(n,e=1,t=-.42)=>{let i=ay();i.scale.setScalar(.25),i.rotation.x=-1.2,i.position.set(e,.95,t),n.add(i);let s=new Oe("#9FC0FF",0,2.4,1.6);return s.position.set(e,1.3,t+.2),n.add(s),o=>{s.intensity=2.2*o,i.position.y=.95+(o>.5?Math.abs(Math.sin(0*0)):0)}},ns=(n,e,t)=>q4(n,[0,1.5,-.3],.95,e,{hora:t,name:"ELLA \u{1F49B}"}),Fy=(n,e=1.6,t=-2.2)=>{n.add(M(2.6,2.8,.2,T("#5A4030"),e,1.4,t-.2));let i=ut(2,1.4,"#FFE2A8",2.2);i.position.set(e,1.5,t-.08),n.add(i);let s=new Oe("#FFD090",3,5,1.6);s.position.set(e,1.6,t+.6),n.add(s);let o=we(at(["PANADER\xCDA \u{1F956}"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),1.9,.4);o.position.set(e,2.6,t-.05),n.add(o)};me(le(0),(n,e)=>{let t=L(e,"crush"),i=L(e,"tres"),s=L(e,"hola");return{...xs,A:[j0({eyes:[[0,"look"],[i,"wide"]]})],cam:[[1.6,2.2,3.4],[0,1,-1.1],[1,1.9,2.6],[0,1,-1.1]],range:3,L:[[["\u{1F49B} TU CRUSH"],t-.1,"y",[-.9,2.3,-1.1],1.2,i-.15],[["\u{1F552} 3:00 AM"],i-.1,"p",[-.9,2.3,-1.1],1.1,s-.2],[['NO PARA DECIR "HOLA" \u{1F44B}'],s-.3,"w",[-.9,2.3,-1.1],1.9,1]],x:o=>{Ds(o);let r=eh(o);return a=>r(a>t?1:.2)}}});me(le(2),(n,e)=>{let t=L(e,"ven"),i=L(e,"ahora");return{...ts,cam:es,range:4,x:s=>{let o=ns(s,[["l","Ven a mi casa.",t-.1],["l","Ahora. \u{1F319}",i-.1]],"2:59");return r=>o.userData.upd(r)}}});me(le(4),(n,e)=>{let t=L(e,"techo"),i=L(e,"conversacion"),s=L(e,"raro");return{...xs,A:[j0({eyes:[[0,"look"],[s,"wide"]]})],cam:[[.3,2.4,2.4],[0,1.1,-1],[-.2,2.2,1.9],[0,1.1,-1]],range:2.4,L:[[["\u{1F440} MIRANDO EL TECHO"],t-.3,"w",[.9,2.2,-1],1.6,i-.2]],P:[[["HACE 3 A\xD1OS:",'"T\xDA TAMBI\xC9N" \u{1F926}'],i-.1,[-.4,2.25,-1],1.3]],x:o=>{Ds(o);let r=Fs(o,[-.2,2.45,-1.6],1,()=>"2:47");return eh(o),a=>r(a)}}});me(le(8),(n,e)=>{let t=L(e,"vibra");return{...xs,A:[j0({eyes:[[0,"look"],[t,"wide"]]})],cam:[[1.5,1.5,1.4],[1,.95,-.42],[1.3,1.45,1],[1,.95,-.42]],range:1.4,shake:i=>i>t-.2&&i<t+1.2?.006:0,L:[[["\u{1F4F3} BZZZ"],t-.15,"p",[.4,1.55,-.3],.9,1]],x:i=>{Ds(i);let s=eh(i);return o=>s(o>t-.2?1:.1)}}});me(le(9),(n,e)=>{let t=L(e,"crush"),i=L(e,"estadistica"),s=L(e,"filas"),o=L(e,"sudadera");return{...nf,A:[ci({x:.6,z:-.4,eyes:[[0,"look"]],pose:_o,y:.05}),gt({x:-1,z:1.4,eyes:[[0,"look"],[o,"happy"]],pose:_o,y:.05}),Cs(1,{x:-1,z:-.4,pose:_o}),Cs(2,{x:1.9,z:1.4,pose:_o})],cam:[[-2.2,1.8,4.6],[.2,1.2,.4],[-1.8,1.7,4],[.4,1.25,-.2]],range:3.5,L:[[["\u{1F49B} TU CRUSH"],t-.1,"y",[.6,2.3,-.4],1.2,i-.15],[["\u{1F4CA} ESTAD\xCDSTICA"],i-.1,"w",[0,2.6,-.8],1.4,s-.15],[["2 FILAS DELANTE"],s-.1,"p",[-.3,2.3,.4],1.5,o-.15],[["\u{1F7E1} SUDADERA AMARILLA"],o-.1,"y",[.6,2.3,-.4],1.9,1]],x:r=>(V0(r,[-1,.6,1.9],-.1),V0(r,[-1,.6,1.9],1.7),()=>{})}});me(le(13),(n,e)=>{let t=L(e,"estas");return{...ts,cam:es,range:4,x:i=>{let s=ns(i,[["l","\xBFEst\xE1s despierto? \u{1F319}",t-.1]],"2:47");return o=>s.userData.upd(o)}}});me(le(14),(n,e)=>{let t=L(e,"corazon"),i=L(e,"sano");return{...xs,A:[gt({x:-.2,z:.3,eyes:[[0,"wide"]],pose:J0})],cam:Is(-.2,.3,2.6,1.45),range:2.4,L:[[["\u2764\uFE0F BPM: \xBF?"],t-.1,"r",[.8,2.2,.3],1,i-.2],[["\u{1F691} \xBFESTO ES NORMAL?"],i-.2,"w",[.8,2.2,.3],1.7,1]],x:(s,o)=>{Ds(s);let r=Y0(s,o[0]),a=ku(s,.35);return(l,c)=>{r(l);let h=Gu(l,l>t?170:90);a.visible=l>t-.2,a.scale.set(.35*h,.28*h,1),a.position.set(-.2,1.25,.5),Ss(a,c)}}}});me(le(16),(n,e)=>{let t=L(e,"escribes"),i=L(e,"borras"),s=L(e,"escribes",i+.1),o=L(e,"borras",s+.1),r=L(e,"escribes",o+.1),a=L(e,"borras",r+.1),l=c=>c<i?"s\xED":c<s?"":c<o?"hola":c<r?"":c<a?"s\xED, \xBFqu\xE9 pasa?":"";return{...ts,cam:es,range:4,x:c=>{let h=ns(c,[["l","\xBFEst\xE1s despierto? \u{1F319}",-1]],"2:48"),d=Fs(c,[0,.55,-.2],1,p=>"\u270F\uFE0F "+(l(p)||"\u2026")),u=ws(c,["\u232B BORRAR"],1,[.95,1.9,-.1],zu);return(p,g)=>{h.userData.upd(p),d(p),bo(u,p,Math.min(i,o,a)-.2,1e9,g),u.visible=[i,o,a].some(E=>p>E-.2&&p<E+.7)}}}});me(le(22),(n,e)=>{let t=L(e,"simple"),i=L(e,"puntitos");return{...ts,cam:es,range:4,x:s=>{let o=ns(s,[["l","\xBFEst\xE1s despierto? \u{1F319}",-1],["r","s\xED",t+.2],["l","\u2022 \u2022 \u2022",i-.4]],"2:48");return r=>o.userData.upd(r)}}});me(le(24),(n,e)=>{let t=L(e,"ven"),i=L(e,"ahora"),s=L(e,"manta"),o=L(e,"preguntes");return{...ts,cam:es,range:4,x:r=>{let a=ns(r,[["r","s\xED",-1],["l","Ven a mi casa.",t-.1],["l","Ahora.",i-.1],["l","Trae una manta. \u{1F9E3}",s-.2],["l","Y no preguntes. \u{1F92B}",o-.3]],"2:49");return l=>a.userData.upd(l)}}});Ps(le(29),"UNO","EL MENSAJE \u{1F4F1}","sala",{wall:"#2E2E5A",night:!0});me(le(31),(n,e)=>{let t=L(e,"manta"),i=L(e,"para");return{...xs,A:[gt({x:-.3,z:-.3,y:.32,eyes:[[0,"look"],[t,"wide"]],pose:_o})],cam:Zt(-.2,-.3,3.8,1.55),range:3,L:[[["\u{1F9E3} \xBFUNA MANTA?"],t-.1,"w",[.9,2.4,-.4],1.4,1]],P:[[["\xBFPARA QU\xC9?? \u{1F914}"],i-.1,[-1,2.3,-.4],1.2]],x:s=>(Ds(s),()=>{})}});me(le(34),(n,e)=>{let t=L(e,"pasado"),i=L(e,"calefaccion"),s=L(e,"broma"),o=L(e,"robado");return{...xs,A:[gt({x:-.3,z:-.3,y:.32,eyes:[[0,"wide"],[s,"flat"],[o,"wide"]],pose:(r,a)=>r.pose({armL:[40,70],armR:[40,70],head:Math.sin(a*3)*8})})],cam:Is(-.3,-.3,2.9,1.6),range:2.4,P:[[["\xBFLE HA PASADO ALGO? \u{1F61F}"],t-.3,[1.15,2.1,.4],1.5],[["\xBFLA CALEFACCI\xD3N? \u{1F976}"],i-.3,[1.15,2.1,.4],1.5],[["\xBFUNA BROMA? \u{1F921}"],s-.2,[1.15,2.1,.4],1.3],[["\xBFLE HAN ROBADO","EL M\xD3VIL? \u{1F9B9}"],o-.3,[1.15,2.1,.4],1.4]],x:r=>(Ds(r),()=>{})}});me(le(38),(n,e)=>{let t=L(e,"estas"),i=L(e,"si"),s=L(e,"pero"),o=L(e,"pierdes");return{...ts,cam:es,range:4,x:r=>{let a=ns(r,[["l","Y no preguntes. \u{1F92B}",-1],["r","\xBFEst\xE1s bien?",t-.1],["l","S\xED.",i-.1],["l","Pero tienes que venir antes de las 3:30 \u23F0",s-.1],["l","Si no, te lo pierdes.",o-.6]],"2:51");return l=>a.userData.upd(l)}}});me(le(42),(n,e)=>{let t=L(e,"perderte"),i=L(e,"ubicacion"),s=L(e,"doce");return{...ts,cam:es,range:4,x:o=>{let r=ns(o,[["l","Si no, te lo pierdes.",-1],["r","\xBFPerderte qu\xE9? \u{1F928}",t-.1],["l","\u{1F4CD} Ubicaci\xF3n compartida",i-.2],["l","\u{1F6B6} 12 min",s-.1]],"2:52");return a=>r.userData.upd(a)}}});me(le(46),(n,e)=>{let t=L(e,"cerebro"),i=L(e,"mediodia");return{...Ro,A:[gt({x:-1,z:-.4,eyes:[[0,"look"]]})],cam:Zt(0,-.4,4.4,1.5),range:3.5,L:[[["\u{1F319} 3:00"],t-.3,"p",[.3,2.9,-.6],.9,i-.2],[["\u2600\uFE0F 12:00"],i-.1,"y",[1.5,2.9,-.6],.9,1]],x:s=>{let o=G0(s,[.3,1.9,-.6],1),r=G0(s,[1.5,1.9,-.6],1);return a=>{o(a>t),r(!1)}}}});me(le(48),(n,e)=>{let t=L(e,"tubbs"),i=L(e,"klerman"),s=L(e,"mente");return{...Ro,A:[X0({x:-1.1,z:-.4,eyes:[[0,"look"]],pose:Rs}),cr(0,{x:.2,z:-.5,outfit:"jaleco",eyes:[[0,"look"]]})],cam:Zt(-.4,-.4,4.6,1.4),range:3.5,L:[[["ANDREW TUBBS"],t-.1,"w",[-1.3,2.45,-.4],1.2,1],[["ELIZABETH KLERMAN"],i-.1,"w",[.4,2.7,-.5],1.4,1],[['\u{1F319} "LA MENTE DESPU\xC9S','DE MEDIANOCHE"'],s-.2,"p",[1.6,1.7,-.5],1.6,1]]}});me(le(49),(n,e)=>{let t=L(e,"frena"),i=L(e,"peor"),s=L(e,"intenso"),o=L(e,"dramatico"),r=L(e,"decisiones");return{...Ro,cam:[[0,1.9,3.6],[0,1.8,-.6],[0,1.85,3],[0,1.8,-.6]],range:3,L:[[["\u{1F6D1} FRENO DE IMPULSOS"],t-.1,"w",[-1.2,2.8,-.6],1.8,i-.1],[["\u{1F50B} 10 %"],i-.1,"r",[-1.2,2.8,-.6],.9,s-.15],[["\u{1F525} M\xC1S INTENSO"],s-.1,"y",[1.2,2.8,-.6],1.4,o-.1],[["\u{1F3AD} M\xC1S DRAM\xC1TICO"],o-.1,"p",[1.2,2.8,-.6],1.6,r-.15],[["\u{1F92A} MALAS DECISIONES"],r-.1,"r",[0,.8,-.4],1.8,1]],x:a=>{let l=G0(a,[0,1.8,-.6],1.6);return c=>l(Math.sin(c*6)>0)}}});me(le(53),(n,e)=>{let t=L(e,"hipotesis");return{...Ro,A:[X0({x:-.4,z:-.4,eyes:[[0,"look"]],pose:i=>i.pose({armL:[12,8],armR:[150,20]})})],cam:Zt(-.2,-.4,3.8,1.4),range:3,L:[[["\u{1F52C} HIP\xD3TESIS","(HAY QUE COMPROBARLA)"],t-.1,"w",[.9,2.3,-.4],1.8,1]]}});me(le(54),(n,e)=>{let t=L(e,"prueba"),i=L(e,"zapatos");return{...xs,A:[gt({x:-.2,z:.2,eyes:[[0,"look"],[i,"happy"]],pose:(s,o)=>o>i-.6?s.pose({armL:[60,20],armR:[60,20],lean:22,bob:-.08}):s.pose({armL:[12,8],armR:[150,20]})})],cam:Zt(-.2,.2,3.4,1.3),range:3,L:[[["\u{1F9EA} PRUEBA VIVIENTE"],t-.1,"y",[.9,2.3,.2],1.6,i-.3],[["\u{1F45F} ZAPATOS: PUESTOS"],i-.2,"w",[.9,2.3,.2],1.6,1]],x:s=>(Ds(s),()=>{})}});Ps(le(56),"DOS","EL CAMINO \u{1F6B6}","barrio",{night:!0});me(le(58),(n,e)=>{let t=L(e,"ladron"),i=L(e,"puerta");return{...sf,A:[gt({x:-1.2,z:.1,eyes:[[0,"look"]],move:s=>[pn(-1.6,.2,zt(0,n*.8,s)),0,.1],pose:(s,o)=>s.walk(o*.55)})],cam:Zt(-.4,0,4.4,1.3),range:3.5,L:[[["\u{1F977} MODO LADR\xD3N"],t-.1,"w",[-.6,2.5,0],1.4,i-.2],[["\u{1F92B} DESPACITO\u2026"],i-.1,"p",[1.3,2.5,-.8],1.3,1]],x:s=>(Z0(s,0).position.set(1.4,0,-1.2),()=>{})}});me(le(60),(n,e)=>{let t=L(e,"cara"),i=L(e,"dedo"),s=L(e,"bosteza"),o=L(e,"nada"),r=L(e,"buen");return{...sf,A:[Ku({x:.7,z:-.9,y:.48,eyes:[[0,"open"],[s,"shut"],[s+1,"open"]]}),gt({x:-.6,z:.3,eyes:[[0,"wide"],[o,"happy"]],pose:(a,l)=>l>i-.2&&l<o?$0(a):a.pose()})],cam:Zt(0,-.3,3.6,1.1),range:3,H:[[["\xBFA D\xD3NDE VAS","A ESTAS HORAS? \u{1F436}"],t-.1,[.9,1.75,-.9],1.3,i-.1,54]],L:[[["\u{1F92B}"],i-.1,"w",[-1.15,2,.3],.5,s-.1],[["\u{1F62E}\u200D\u{1F4A8} *BOSTEZO*"],s-.1,"w",[.8,1.6,-.9],1.2,r-.15],[["\u{1F3C5} BUEN PERRO"],r-.1,"y",[.8,1.6,-.9],1.3,1]],x:a=>{let l=Au("#5A4A8A");return l.position.set(.7,0,-1.3),a.add(l),()=>{}}}});me(le(65),(n,e)=>{let t=L(e,"completamente"),i=L(e,"zumbido");return{...fr,A:[gt({x:-2.4,z:.3,eyes:[[0,"look"]],move:s=>[pn(-2.4,1,s/n),0,.3],pose:(s,o)=>s.walk(o*.7)})],cam:[[-2.6,2.2,7],[0,1.4,-.6],[1.6,2,6.4],[.4,1.4,-.6]],range:6,L:[[["VAC\xCDA."],t-.3,"w",[0,3.6,-1.6],1,i-.2],[["\u{1F50A} BZZZZ\u2026"],i-.1,"y",[-2.6,3.7,-1.6],1.1,1]],x:s=>{let o=sl(s,[-3,0,3],-1.6);return r=>o(r)}}});me(le(68),(n,e)=>{let t=L(e,"gato"),i=L(e,"raro");return{...fr,A:[Qu({x:1,z:-1.3,y:1.18,eyes:[[0,"open"],[i,"shut"]]}),gt({x:-.5,z:.3,eyes:[[0,"look"],[i,"flat"]]})],cam:[[.4,1.8,3.2],[.6,1.3,-.8],[.2,1.75,2.8],[.6,1.3,-.8]],range:2.8,L:[[["\u{1F408} \u2026\xBFY T\xDA QU\xC9?"],i-.5,"w",[1,2.2,-1.3],1.3,1]],x:s=>{tf(s,1,-1.3);let o=sl(s,[-2.2],-1.8);return r=>o(r)}}});me(le(69),(n,e)=>{let t=L(e,"luz"),i=L(e,"panadero"),s=L(e,"ceja"),o=L(e,"saludas"),r=L(e,"normal");return{...fr,A:[Sy({x:1.6,z:-1.5,eyes:[[0,"look"],[s,"flat"]]}),gt({x:-.6,z:.4,eyes:[[0,"look"],[o,"happy"]],pose:(a,l)=>l>o-.2?Ou(a,l):a.pose({armL:[60,70],armR:[12,8]})})],cam:[[-.4,1.9,4.4],[.5,1.35,-.8],[-.1,1.8,3.8],[.6,1.35,-.8]],range:3.5,L:[[["\u{1F4A1} YA HAY LUZ"],t-.1,"y",[1.6,3.2,-2.2],1.3,i-.15],[["\u{1F928}"],s-.1,"w",[1.6,2.5,-1.9],.5,o-.1],[["\u{1F44B} TODO NORMAL"],o-.1,"w",[-.6,2.4,.4],1.4,1]],x:(a,l)=>{Fy(a,1.6,-2.2);let c=M(.5,.25,.3,T("#4A86C7",{roughness:.9}),0,0,0);return a.add(c),()=>{let h=dr(l[1]);c.position.set(-.85,1.05,.45)}}}});me(le(73),(n,e)=>{let t=L(e,"frio"),i=L(e,"oscuridad"),s=L(e,"ella");return{...fr,A:[gt({x:0,z:.3,eyes:[[0,"wide"],[s,"happy"]],pose:Ju})],cam:Is(0,.3,2.5,1.5),range:2.4,L:[[["\u{1F976} \xBFFR\xCDO?"],t-.1,"b",[-.9,2.3,.3],1,1],[["\u{1F311} \xBFOSCURIDAD?"],i-.1,"w",[.9,2.3,.3],1.3,1],[["\u{1F49B} \xBFELLA?"],s-.1,"y",[0,2.55,.3],1,1]],x:o=>{let r=sl(o,[-1.6,1.8],-1.8),a=ku(o,.3);return(l,c)=>{r(l);let h=Gu(l,180);a.scale.set(.3*h,.24*h,1),a.position.set(0,1.25,.55),Ss(a,c)}}}});me(le(75),(n,e)=>{let t=L(e,"dutton"),i=L(e,"aron"),s=L(e,"canada");return{...Q0,A:[X0({x:-.6,z:.3,eyes:[[0,"look"]],pose:Rs}),li({outfit:"terno2",glasses:!0,glow:0,tint:"#E8D2B8",x:.5,z:.3,eyes:[[0,"look"]]})],cam:[[0,1.8,4.6],[0,1.2,-.5],[.3,1.7,4],[0,1.2,-.5]],range:4,L:[[["DONALD DUTTON"],t-.1,"w",[-.6,2.4,.3],1.5,1],[["ARTHUR ARON"],i-.1,"w",[.5,2.4,.3],1.3,1],[["\u{1F1E8}\u{1F1E6} CANAD\xC1"],s-.1,"r",[0,2.85,.3],1.1,1]]}});me(le(77),(n,e)=>{let t=L(e,"alto"),i=L(e,"cruzaban"),s=L(e,"encuesta"),o=L(e,"numero");return{...Q0,A:[cr(0,{x:.25,z:-1.5,y:-.3,eyes:[[0,"happy"]],pose:(r,a)=>a>o-.3?r.pose({armL:[12,8],armR:[80,10]}):r.pose({armL:[60,70],armR:[12,8]})}),Cs(1,{x:-.2,z:-1.3,y:-.28,eyes:[[0,"wide"],[o,"happy"]],pose:(r,a)=>r.pose({armL:[30+Math.sin(a*9)*6,40],armR:[30+Math.sin(a*9+1)*6,40]})})],cam:[[2.2,1.6,3.4],[0,.8,-1.4],[1.6,1.4,2.8],[0,.8,-1.4]],range:4,shake:r=>.002,L:[[["\u{1F309} 70 M DE ALTURA"],t-.2,"w",[-1.2,2.2,-1.4],1.6,i-.15],[["\u{1F4CB} ENCUESTA"],s-.1,"y",[.9,2,-1.4],1.2,o-.15],[["\u{1F4DE} SU N\xDAMERO"],o-.1,"p",[.9,2,-1.4],1.3,1]]}});me(le(79),(n,e)=>{let t=L(e,"bajito"),i=L(e,"firme");return{...Cy,A:[cr(0,{x:.3,z:-1.5,y:.5,eyes:[[0,"happy"]],pose:s=>s.pose({armL:[60,70],armR:[12,8]})}),Cs(4,{x:-.3,z:-1.5,y:.5,eyes:[[0,"flat"]]})],cam:[[2.4,2,3.6],[0,1.3,-2],[1.8,1.9,3],[0,1.3,-2]],range:4,L:[[["\u{1FAB5} BAJITO"],t-.1,"w",[-1.2,2.6,-2],1,i-.15],[["\u2705 FIRME"],i-.1,"y",[-1.2,2.6,-2],1,1]]}});me(le(80),(n,e)=>{let t=L(e,"mitad"),i=L(e,"ocho");return{...Ro,cam:[[0,1.8,4.2],[0,1.6,-.6],[0,1.75,3.6],[0,1.6,-.6]],range:3,L:[[["\u{1F309} PUENTE QUE DA MIEDO"],t-1.2,"r",[-1.15,2.7,-.6],1.9,1],[["\u{1FAB5} PUENTE SEGURO"],i-1,"b",[1.15,2.7,-.6],1.5,1]],x:s=>{let o=Fs(s,[-1.15,1.7,-.6],1.5,a=>a<t-.2?"\u{1F4DE} \u2026":"\u{1F4DE} 1 DE 2"),r=Fs(s,[1.15,1.7,-.6],1.5,a=>a<i-.2?"\u{1F4DE} \u2026":"\u{1F4DE} 1 DE 8");return a=>{o(a),r(a)}}}});me(le(83),(n,e)=>{let t=L(e,"nervios"),i=L(e,"atraccion"),s=L(e,"corazon"),o=L(e,"sudadas"),r=L(e,"debe");return{...Q0,A:[Cs(1,{x:0,z:-1.3,y:-.28,eyes:[[0,"wide"],[r,"heart"]],pose:Ju})],cam:[[.3,1.4,1.6],[0,1.1,-1.3],[.2,1.35,1.2],[0,1.1,-1.3]],range:2.4,shake:a=>.002,L:[[["\u{1F630} NERVIOS"],t-.1,"w",[-.8,1.9,-1.3],1.1,i-.1],[["= \u{1F60D} \xBFATRACCI\xD3N?"],i-.1,"p",[-.8,1.9,-1.3],1.6,s-.15],[["\u{1F493} ACELERADO"],s-.1,"r",[.8,1.9,-1.3],1.3,o-.1],[["\u{1F4A6} SUDADAS"],o-.1,"b",[.8,1.9,-1.3],1.1,r-.15]],H:[[['"DEBE DE SER','POR ELLA" \u{1F9E0}'],r-.1,[0,2,-1.3],1.3,99,56]]}});me(le(86),(n,e)=>{let t=L(e,"puente"),i=L(e,"gato");return{...fr,A:[gt({x:-1.6,z:.3,eyes:[[0,"look"]],move:s=>[pn(-1.6,.4,s/n),0,.3],pose:(s,o)=>s.walk(o*.7)}),Qu({x:1.6,z:-1.3,y:1.18,eyes:[[0,"shut"]]})],cam:[[-1.2,1.9,4.8],[.2,1.3,-.5],[.6,1.8,4.2],[.4,1.3,-.5]],range:4,L:[[["\u{1F309} = \u{1F3D9}\uFE0F"],t-.1,"y",[-.4,2.6,.3],1,i-.15],[["\u{1F408} JUZG\xC1NDOTE"],i-.1,"w",[1.6,2.1,-1.3],1.4,1]],x:s=>{tf(s,1.6,-1.3);let o=sl(s,[-2.4,.6],-1.8);return r=>o(r)}}});var of={amb:"barrio",ambo:{night:!0},look:{exposure:.98,bloom:.55,vig:.66}},Py={amb:"escalera",look:{exposure:.9,bloom:.45,vig:.7}},pr={amb:"sala",ambo:{wall:"#4A3A5A",night:!0},look:{exposure:.88,bloom:.6,vig:.74}},rf={amb:"sala",ambo:{wall:"#3A4A5A",night:!0},look:{exposure:.9,bloom:.55,vig:.72}},Ct={amb:"azotea",look:{exposure:1.05,bloom:.65,vig:.62}},af={amb:"espacio",look:{exposure:1,bloom:.6,vig:.6}},Kn=[[.7,2.5,3],[.35,.25,.1],[.55,2.35,2.6],[.35,.25,.1]],lf=[[0,.9,1.4],[0,14,-40],[.2,.9,1.3],[0,15,-40]],Qn=(n,e={})=>{let t=Jn(n,e),i=K0(n,e.n||6,{seed:e.seed||7});return{z:t,M:i}};Ps(le(88),"TRES","LA PUERTA \u{1F6AA}","barrio",{night:!0});me(le(90),(n,e)=>{let t=L(e,"diecinueve"),i=L(e,"estoy");return{...of,A:[gt({x:-.4,z:.4,eyes:[[0,"look"]],pose:(s,o)=>o>i-.5?J0(s):s.pose({armL:[60,70],armR:[12,8]})})],cam:[[-.8,1.6,4],[0,2,-1.6],[-.4,1.5,3.4],[0,2.1,-1.6]],range:3.5,L:[[["\u{1F552} 3:19"],t-.3,"p",[1.2,2.9,-1],.9,1],[['\u{1F4F1} "ESTOY ABAJO"'],i-.1,"w",[-.4,2.45,.4],1.5,1]],x:(s,o)=>{Vu(s);let r=Y0(s,o[0]);return a=>{a>i-.5&&r(a)}}}});me(le(93),(n,e)=>{let t=L(e,"zumbido"),i=L(e,"sola");return{...of,A:[gt({x:0,z:.4,eyes:[[0,"look"],[i,"wide"]],pose:s=>s.pose({armL:[60,70],armR:[12,8]})})],cam:[[.4,1.5,3.2],[0,1.3,-1.5],[.2,1.45,2.7],[0,1.3,-1.5]],range:3,L:[[["\u{1F50A} BZZZT"],t-.2,"y",[.9,2.6,-1.4],1,1]],x:s=>{Vu(s);let o=Ue("#FFE0A0",1.6,0);return o.position.set(0,1.2,-1.45),s.add(o),r=>{o.material.opacity=.6*zt(i-.3,i+.4,r)}}}});me(le(94),(n,e)=>{let t=L(e,"tercer"),i=L(e,"entreabierta");return{...Py,A:[gt({x:-2.6,z:-.5,eyes:[[0,"look"]],move:s=>{let o=zt(0,Math.min(n,i),s);return[pn(2,-2.7,o),pn(.02,2.72,zt(.08,1,o)),-1.1]},pose:(s,o)=>s.walk(o*.9)})],cam:[[1.2,2.2,5.4],[.6,1.6,-1.2],[-.4,3,5],[-1.8,2.8,-1.2]],range:5,L:[[["3\xBA PISO"],t-.1,"w",[-1.4,4.3,-1.6],.9,i-.2],[["\u{1F6AA} ENTREABIERTA\u2026"],i-.1,"y",[-1.4,4.3,-1.6],1.5,1]]}});me(le(97),(n,e)=>{let t=L(e,"pijama"),i=L(e,"calcetines"),s=L(e,"linterna"),o=L(e,"sudadera");return{...pr,A:[ur({x:.1,z:-.2,eyes:[[0,"happy"]]})],cam:[[.1,1.6,3.4],[.1,1.3,-.2],[.1,1.55,2.8],[.1,1.35,-.2]],range:3,L:[[["\u{1F319} PIJAMA"],t-.1,"p",[-1,2.3,-.2],1,i-.1],[["\u{1F9E6} CALCETINES","DIFERENTES"],i-.1,"w",[-1,2.3,-.2],1.3,s-.15],[["\u{1F526} LINTERNA"],s-.1,"y",[1.1,2.3,-.2],1.2,o-.15],[["\u{1F7E1} + SUDADERA"],o-.1,"y",[1.1,2.3,-.2],1.3,1]],x:r=>{Z0(r,1).position.set(.1,0,-.9);let l=[M(.12,.06,.2,T("#E8667F"),0,0,0),M(.12,.06,.2,T("#36AEA2"),0,0,0)];return l[0].position.set(-.08,.03,-.12),l[1].position.set(.28,.03,-.12),l.forEach(c=>r.add(c)),()=>{}}}});me(le(102),(n,e)=>{let t=L(e,"sonrie"),i=L(e,"hagas"),s=L(e,"abuela"),o=L(e,"murcielago");return{...pr,A:[gt({x:-.5,z:.2,eyes:[[0,"wide"]]}),ur({x:.45,z:.1,eyes:[[0,"look"],[t,"happy"]],pose:(r,a)=>a>i-.2?$0(r):r.pose()})],cam:Zt(0,.1,3,1.4),range:2.6,H:[[["\u{1F92B} NO HAGAS RUIDO"],i-.1,[1,2.3,.4],1.3,s-.1,56],[["MI ABUELA DUERME \u{1F475}\u{1F4A4}"],s-.1,[1,2.3,.4],1.4,o-.3,54],[["O\xCDDO DE MURCI\xC9LAGO \u{1F987}"],o-.5,[1,2.3,.4],1.5,99,54]]}});me(le(107),(n,e)=>{let t=L(e,"sabes"),i=L(e,"pero");return{...pr,A:[gt({x:-.2,z:.2,eyes:[[0,"wide"],[i,"happy"]],pose:P4})],cam:Is(-.2,.2,2.4,1.55),range:2.2,P:[[["\xBFQU\xC9 EST\xC1 PASANDO? \u{1F635}"],t-.1,[.8,2.3,.2],1.4]],L:[[["\u{1F44D} S\xCD, S\xCD"],i-.1,"w",[-.9,2.3,.2],1,1]]}});me(le(110),(n,e)=>{let t=L(e,"fria"),i=L(e,"sudando");return{...pr,A:[gt({x:-.38,z:.2,eyes:[[0,"wide"]],pose:s=>s.pose({armL:[12,8],armR:[28,8]})}),ur({x:.38,z:.2,eyes:[[0,"look"]],pose:s=>s.pose({armL:[28,8],armR:[12,8]})})],cam:[[0,1,1.6],[0,.85,.2],[.1,1,1.35],[0,.85,.2]],range:1.6,L:[[["\u{1F9CA} FR\xCDA"],t-.1,"b",[.5,1.3,.2],.9,1],[["\u{1F4A6} SUDANDO"],i-.1,"r",[-.5,1.3,.2],1.1,1]]}});me(le(113),(n,e)=>{let t=L(e,"puerta"),i=L(e,"roncar"),s=L(e,"tractor");return{...pr,look:{exposure:.75,bloom:.7,vig:.8},A:[ur({x:1,z:.3,eyes:[[0,"look"]],move:o=>[pn(1.6,-.4,zt(0,n*.55,o)),0,.3],pose:(o,r)=>r<n*.55?o.walk(r*.6):$0(o)}),gt({x:1.9,z:.4,eyes:[[0,"look"],[i,"wide"]],move:o=>[pn(2.5,.4,zt(0,n*.55,o)),0,.4],pose:(o,r)=>r<n*.55?o.walk(r*.6):o.pose()})],cam:[[.6,1.6,4],[0,1.3,-.6],[.2,1.55,3.4],[0,1.3,-.6]],range:3.5,L:[[["\u{1F69C} RRRRRR\u2026"],s-.3,"w",[-.1,2.6,-1],1.3,1]],x:o=>{Z0(o,0).position.set(-.1,0,-1.2);let a=L4(o);return(l,c)=>a(l,[-.4,2,-1],c,l>i-.3)}}});me(le(116),(n,e)=>{let t=L(e,"ventana"),i=L(e,"escalera"),s=L(e,"sube");return{...rf,A:[ur({x:.4,z:-.9,eyes:[[0,"look"],[s,"smug"]],pose:(o,r)=>r>s-.3?I4(o):r>t-.2?o.pose({armL:[12,8],armR:[120,40]}):o.pose()}),gt({x:-.7,z:.1,eyes:[[0,"look"],[i,"wide"]]})],cam:[[-.3,1.7,3.6],[.5,1.5,-1.6],[-.1,1.65,3],[.6,1.5,-1.6]],range:3.5,L:[[["\u{1FA9C} ESCALERA DE METAL"],i-.1,"w",[1.2,2.75,-2.3],1.7,s-.15]],H:[[["SUBE. \u2B06\uFE0F"],s-.1,[-.2,2.3,-.9],.9,99,64]],x:o=>(Yu(o),ju(o,1.2,-2.3),()=>{})}});me(le(120),(n,e)=>{let t=L(e,"oscuridad"),i=L(e,"ella"),s=L(e,"puente");return{...rf,A:[gt({x:-.2,z:.1,eyes:[[0,"look"],[t,"wide"],[i,"look"],[s,"flat"]],pose:(o,r)=>o.pose({head:r<t?-8:r<i?6:0})})],cam:Is(-.2,.1,2.4,1.55),range:2.2,P:[[["OTRO PUENTE","COLGANTE\u2026 \u{1F309}"],s-.2,[.85,2.3,.1],1.3]],x:o=>(Yu(o),ju(o,1.2,-2.3),()=>{})}});Ps(le(124),"CUATRO","LA AZOTEA \u2728","azotea",{});me(le(126),(n,e)=>{let t=L(e,"cojines"),i=L(e,"termo"),s=L(e,"galletas"),o=L(e,"cielo");return{...Ct,A:[gt({x:-1.4,z:1.4,eyes:[[0,"look"],[o,"wide"]],pose:r=>r.pose({armL:[60,70],armR:[12,8],head:-10})})],cam:[[-2.4,1.9,4.2],[0,.6,.1],[-1.6,2.6,3.6],[0,5,-20]],range:4,L:[[["\u{1F6CB}\uFE0F 2 COJINES"],t-.1,"w",[-.75,.7,.1],1.1,1],[["\u2615 TERMO"],i-.1,"w",[.95,.8,.55],.9,1],[["\u{1F36A} GALLETAS"],s-.1,"y",[1.15,.55,.1],1.1,1]],x:r=>(Jn(r),()=>{})}});me(le(129),(n,e)=>{let t=L(e,"tumba"),i=L(e,"golpecitos"),s=L(e,"tumbas"),o=L(e,"frio");return{...Ct,A:[An({eyes:[[0,"look"],[i,"happy"]],p2:(r,a)=>r.pose({armL:[10,6],armR:a>i-.1&&a<s?[40+Math.abs(Math.sin(a*9))*20,30]:[10,6]})}),Fn({eyes:[[0,"wide"],[o,"flat"]],move:r=>{let a=zt(s-.2,s+.6,r);return[1.25,pn(.5,.1,a),pn(1.7,.45,a)]}})],cam:Kn,range:2.6,L:[[["\u{1F44B} TOC TOC"],i-.1,"w",[-.5,.9,-.15],1,s-.1],[["\u{1F976} OREJAS: CONGELADAS"],o-.1,"b",[0,1.05,.6],1.8,1]],x:r=>(Jn(r),()=>{})}});me(le(134),(n,e)=>{let t=L(e,"que"),i=L(e,"espera");return{...Ct,A:[An({eyes:[[0,"look"],[i,"smug"]],p2:(s,o)=>s.pose({armL:[10,6],armR:o>i-1?[150,10]:[10,6]})}),Fn({eyes:[[0,"look"]]})],cam:Kn,range:2.6,H:[[["\xBFQU\xC9 HACEMOS AQU\xCD?"],t-.1,[.3,.95,.7],1.4,i-.3,56],[["ESPERA. \u{1F92B}"],i-.1,[-.4,.95,-.4],1,99,60]],x:s=>(Jn(s),()=>{})}});me(le(136),(n,e)=>{let t=L(e,"raya"),i=L(e,"brillante"),s=L(e,"desaparece"),o=L(e,"otra"),r=L(e,"otra",o+.2);return{...Ct,cam:lf,range:30,L:[[["\u2728 \xA1AH\xCD!"],t-.1,"y",[-2,9,-20],4,s],[["\xA1OTRA!"],o-.1,"w",[3,10,-20],3.2,r-.1],[["\xA1Y OTRA!"],r-.1,"w",[-3,11,-20],3.6,1]],x:a=>{Jn(a);let l=K0(a,3,{seed:3,y:16,wy:8,wx:40});return c=>l(c,0,[t-.1,o-.1,r-.1])}}});Ps(le(142),"CINCO","LAS GEM\xCDNIDAS \u2604\uFE0F","azotea",{});me(le(144),(n,e)=>{let t=L(e,"geminidas"),i=L(e,"mejor"),s=L(e,"diciembre");return{...Ct,A:[An({eyes:[[0,"happy"]],p2:(o,r)=>o.pose({armL:[10,6],armR:[150,10]})}),Fn({eyes:[[0,"wide"]]})],cam:Kn,range:2.6,H:[[["SON LAS GEM\xCDNIDAS \u2604\uFE0F"],t-.1,[-.4,.95,-.4],1.5,i-.1,56],[["LA MEJOR LLUVIA","DE ESTRELLAS DEL A\xD1O"],i-.1,[-.4,.95,-.4],1.5,s-.2,52]],L:[[["\u{1F4C5} CADA DICIEMBRE"],s-.2,"y",[.4,1.05,.6],1.5,1]],x:o=>{let{M:r}=Qn(o,{n:5});return a=>r(a,.6)}}});me(le(147),(n,e)=>{let t=L(e,"cometas"),i=L(e,"no"),s=L(e,"asteroide"),o=L(e,"faeton");return{...af,cam:[[0,.4,6.2],[0,0,0],[.6,.5,5.4],[0,0,0]],range:6,L:[[["\u2604\uFE0F CASI TODAS: COMETAS"],t-.2,"b",[0,1.9,0],2.2,i-.1],[["\u274C LAS GEM\xCDNIDAS NO"],i-.1,"r",[0,1.9,0],2,s-.1],[["\u{1FAA8} UN ASTEROIDE"],s-.1,"w",[0,1.9,0],1.6,o-.1],[["3200 FAET\xD3N"],o-.1,"y",[0,1.9,0],1.6,1]],x:r=>{let a=ef(r,[0,0,0],1.4);return l=>a(l)}}});me(le(151),(n,e)=>{let t=L(e,"rastro"),i=L(e,"tierra"),s=L(e,"quema");return{...af,cam:[[-1,.8,7.2],[.5,0,-1],[0,.6,6.4],[1.5,-.4,-1.5]],range:6,L:[[["\u{1F4A8} RASTRO DE POLVO"],t-.1,"w",[-1.6,1.8,0],1.8,i-.1],[["\u{1F30D} LA TIERRA PASA POR AH\xCD"],i-.1,"b",[1.6,1.6,-1.5],2.2,s-.1],[["\u{1F525} \xA1FIUM!"],s-.1,"y",[1.6,1.6,-1.5],1.2,1]],x:o=>{let r=ef(o,[-2.2,.5,0],.8),a=wy(o,[2.4,-.6,-2],1);return l=>{r(l*3),a(l)}}}});me(le(153),(n,e)=>{let t=L(e,"sociedad"),i=L(e,"ciento");return{...Ct,cam:lf,range:30,L:[[["AMERICAN METEOR SOCIETY"],t-.1,"w",[0,18,-30],7,1]],x:s=>{Jn(s);let o=K0(s,12,{seed:11,y:14,wy:14,wx:50}),r=Wu(s,[0,10,-30],12,a=>`\u2604\uFE0F ${Math.round(150*zt(i-.6,i+1.2,a))} / HORA`);return a=>{o(a,1.4),r.userData.upd(a)}}}});me(le(154),(n,e)=>{let t=L(e,"nasa"),i=L(e,"tres");return{...Ct,A:[An({eyes:[[0,"happy"]]}),Fn({eyes:[[0,"wide"]]})],cam:Kn,range:2.6,L:[[["\u{1F680} NASA"],t-.1,"w",[0,1.05,-.4],.9,i-.15],[["\u{1F552} LA MEJOR HORA: 3:00"],i-.2,"p",[0,1.05,-.4],1.9,1]],x:s=>{let{M:o}=Qn(s,{n:5});return r=>o(r,.8)}}});me(le(155),(n,e)=>{let t=L(e,"tres"),i=L(e,"manta"),s=L(e,"preguntes");return{...Ct,A:[Fn({eyes:[[0,"wide"],[s,"happy"]]}),An({eyes:[[0,"happy"]]})],cam:Kn,range:2.6,L:[[["\u2705 LAS 3:00"],t-.1,"w",[.4,1.5,.1],1,1],[["\u2705 LA MANTA"],i-.1,"w",[.4,1.2,.1],1,1],[['\u2705 "NO PREGUNTES"'],s-.3,"y",[.4,.9,.1],1.3,1]],x:o=>{let{M:r}=Qn(o,{n:4});return a=>r(a,.6)}}});me(le(158),(n,e)=>{let t=L(e,"por"),i=L(e,"callada"),s=L(e,"mira");return{...Ct,A:[An({eyes:[[0,"look"],[i,"down"],[s,"look"]]}),Fn({eyes:[[0,"look"]]})],cam:Kn,range:2.6,H:[[["\xBFPOR QU\xC9 ME HAS","LLAMADO A M\xCD?"],t-.1,[.3,.95,.7],1.4,i-.2,54]],L:[[["\u2026"],i-.1,"w",[-.4,.95,-.4],.6,1]],x:o=>{let{M:r}=Qn(o,{n:4});return a=>r(a,.5)}}});me(le(161),(n,e)=>{let t=L(e,"estadistica"),i=L(e,"nunca"),s=L(e,"triste");return{...nf,look:{exposure:1,bloom:.45,vig:.55,sat:.7},A:[gt({x:-.5,z:.2,eyes:[[0,"look"]],pose:Rs}),ci({x:.5,z:.2,eyes:[[0,"look"],[s,"sad"]]})],cam:Zt(0,.2,3.4,1.35),range:3,H:[[["NUNCA HE VISTO UNA","ESTRELLA FUGAZ \u{1F937}"],i-.1,[-.9,2.3,.2],1.4,99,52]],L:[[["\u{1F4CA} CLASE DE ESTAD\xCDSTICA"],t-.1,"w",[0,2.9,-.8],2,1],[["\u{1F622} LO M\xC1S TRISTE"],s-.1,"b",[1,2,.2],1.4,1]],x:o=>(V0(o,[-1.2,1.2],-.9),()=>{})}});me(le(163),(n,e)=>{let t=L(e,"recuerdas"),i=L(e,"si");return{...Ct,A:[An({eyes:[[0,"look"],[i,"happy"]]}),Fn({eyes:[[0,"wide"]]})],cam:Kn,range:2.6,P:[[["\xBFYO DIJE ESO? \u{1F914}"],t-.1,[.3,1,.7],1.3]],L:[[["\u{1F49B} ELLA S\xCD"],i-.1,"y",[-.4,.95,-.4],1,1]],x:s=>{let{M:o}=Qn(s,{n:4});return r=>o(r,.5)}}});var th={amb:"lab",look:{exposure:1,bloom:.35,vig:.5}},Iy={amb:"sala",ambo:{wall:"#C8A27A"},look:{exposure:1.02,bloom:.4,vig:.5}},Ii=(n,e)=>{Jn(n);let t=by(n);return i=>t(e(i))};Ps(le(165),"SEIS","LAS PREGUNTAS \u{1F4AC}","azotea",{});me(le(167),(n,e)=>{let t=L(e,"treinta"),i=L(e,"treinta",t+.5),s=L(e,"parpadeas");return{...Ct,A:[An({eyes:[[0,"look"],[s,"smug"]]}),Fn({eyes:[[0,"look"],[s,"shut"],[s+.3,"look"],[s+.6,"shut"],[s+.9,"look"]]})],cam:Kn,range:2.6,L:[[["\u{1F609} PARPADEAS DEMASIADO"],s-.1,"w",[0,1.4,.1],1.9,1]],x:o=>{let{M:r}=Qn(o,{n:6}),a=Fs(o,[-.2,1.3,-.3],.9,c=>`\u{1F49B} ${Math.round(37*zt(0,t+.5,c))}`),l=Fs(o,[1,1.3,.5],.9,c=>`\u{1FA75} ${Math.round(32*zt(0,i+.5,c))}`);return c=>{r(c,1),a(c),l(c)}}}});me(le(171),(n,e)=>{let t=L(e,"galletas"),i=L(e,"termo"),s=L(e,"chocolate"),o=L(e,"canela");return{...Ct,A:[gt({x:-.4,z:.3,y:-.35,eyes:[[0,"happy"]],pose:(r,a)=>{_o(r),r.pose({armL:[12,8],armR:a>s?[110,130]:[60,70]}),Pi(r)}}),ci({x:.45,z:.3,y:-.35,eyes:[[0,"happy"]],pose:(r,a)=>{r.pose({armL:[60,70],armR:[12,8]}),Pi(r)}})],cam:Zt(0,.3,3,.9),range:2.6,L:[[["\u{1F36A}"],t-.1,"w",[0,1.65,.3],.5,1],[["\u2615 CHOCOLATE CALIENTE"],s-.1,"y",[0,2.35,.3],1.9,o-.1],[["+ UN POCO DE CANELA \u2728"],o-.1,"w",[0,2.35,.3],2,1]],x:(r,a)=>{let l=Jn(r),c=D4(r,8,"#FFF6E8");return h=>{let d=dr(a[0]);l.t.position.set(d.x+.05,d.y-.05,d.z+.05),c(h,[d.x+.05,d.y+.25,d.z+.05,.08],h>s?1:0)}}}});me(le(175),(n,e)=>{let t=L(e,"jugar"),i=L(e,"preguntas"),s=L(e,"psicologo");return{...Ct,A:[gt({x:-.45,z:.3,y:-.35,eyes:[[0,"look"]],pose:o=>{o.pose(),Pi(o)}}),ci({x:.45,z:.3,y:-.35,eyes:[[0,"smug"]],pose:o=>{J0(o),Pi(o)}})],cam:Zt(0,.3,3,.9),range:2.6,H:[[["VAMOS A JUGAR","A UNA COSA \u{1F60F}"],t-.1,[1,1.6,.3],1.3,i-.1,54],[["SON PREGUNTAS \u2753"],i-.1,[1,1.6,.3],1.2,s-.3,56],[["LAS INVENT\xD3","UN PSIC\xD3LOGO \u{1F9E0}"],s-.4,[1,1.6,.3],1.3,99,54]],x:(o,r)=>{Jn(o);let a=Y0(o,r[1]);return l=>a(l)}}});me(le(179),(n,e)=>{let t=L(e,"aron"),i=L(e,"puente");return{...th,A:[li({outfit:"terno2",glasses:!0,glow:0,tint:"#E8D2B8",x:-.3,z:-.3,eyes:[[0,"look"]],pose:Rs})],cam:Zt(-.2,-.3,3.8,1.4),range:3,L:[[["ARTHUR ARON"],t-.1,"w",[-.3,2.45,-.3],1.3,1],[["\u{1F309} \xA1EL DEL PUENTE!"],i-.2,"y",[1,1.9,-.3],1.5,1]]}});me(le(180),(n,e)=>{let t=L(e,"treinta"),i=L(e,"personales"),s=L(e,"cercanas"),o=L(e,"superficiales");return{...th,A:[cr(3,{x:-1.6,z:-.4,eyes:[[0,"look"],[s,"happy"]],pose:Rs}),Cs(4,{x:-.7,z:-.4,eyes:[[0,"look"],[s,"happy"]]}),cr(6,{x:.8,z:-.4,eyes:[[0,"flat"]]}),Cs(1,{x:1.7,z:-.4,eyes:[[0,"flat"]],pose:Rs})],cam:[[0,1.8,5.2],[0,1.3,-.4],[0,1.75,4.6],[0,1.3,-.4]],range:4,L:[[["\u{1F4AC} 36 PREGUNTAS"],t-.1,"p",[-1.15,2.5,-.4],1.5,1],[["\u2B06\uFE0F M\xC1S PERSONALES"],i-.3,"w",[-1.15,2.95,-.4],1.6,1],[['\u2601\uFE0F "\xBFQU\xC9 TIEMPO HACE?"'],o-.6,"b",[1.25,2.5,-.4],1.9,1]],x:r=>{let a=Fs(r,[-1.15,.5,-.2],1.2,l=>`\u{1F49B} ${Math.round(100*zt(s-1,s+.5,l))} %`);return l=>a(l)}}});me(le(182),(n,e)=>{let t=L(e,"enamorarse"),i=L(e,"cercania");return{...th,A:[li({outfit:"terno2",glasses:!0,glow:0,tint:"#E8D2B8",x:-.3,z:-.3,eyes:[[0,"look"]],pose:(s,o)=>s.pose({armL:[12,8],armR:[100+Math.sin(o*8)*15,10]})})],cam:Zt(-.2,-.3,3.6,1.4),range:3,L:[[["\u274C \u{1F498} ENAMORARSE"],t-.1,"r",[1,2.3,-.3],1.6,1],[["\u2705 \u{1F91D} CERCAN\xCDA"],i-.1,"y",[1,1.75,-.3],1.5,1]]}});me(le(184),(n,e)=>{let t=L(e,"cuatro"),i=L(e,"lluvia"),s=L(e,"fina");return{...Ct,A:[An({eyes:[[0,"happy"]]}),Fn({eyes:[[0,"happy"]]})],cam:[[1.4,1.8,3.2],[0,.2,.1],[.6,1.5,2.6],[0,.2,.1]],range:3,L:[[["\u{1F553} 4:00"],t-.1,"p",[-.9,1.1,-.2],.9,1],[["\u2604\uFE0F LLUVIA DE ESTRELLAS"],i-.2,"w",[.6,1.4,-.2],1.9,1],[["\u3030\uFE0F L\xCDNEA MUY FINA"],s-.3,"y",[0,.8,.9],1.6,1]],x:o=>{let{M:r}=Qn(o,{n:7});return a=>r(a,1.1)}}});me(le(187),(n,e)=>{let t=L(e,"perfecto"),i=L(e,"piensas"),s=L(e,"este"),o=L(e,"galletas");return{...Ct,A:[An({eyes:[[0,"look"]]}),Fn({eyes:[[0,"look"],[o,"happy"]]})],cam:Kn,range:2.6,H:[[["\xBFC\xD3MO SER\xCDA TU","D\xCDA PERFECTO?"],t-.6,[-.4,.95,-.4],1.4,i,54],[["UNO CON GALLETAS \u{1F36A}"],o-.4,[.3,.95,.7],1.5,99,54]],P:[[["ESTE. \u{1F49B}"],s-.2,[.6,1.4,.7],1]],x:r=>{let{M:a}=Qn(r,{n:4});return l=>a(l,.5)}}});me(le(191),(n,e)=>{let t=L(e,"taparse"),i=L(e,"abuela");return{...Ct,A:[gt({x:-.45,z:.3,y:-.35,eyes:[[0,"happy"]],pose:(s,o)=>{W0(s,o),Pi(s)}}),ci({x:.45,z:.3,y:-.35,eyes:[[0,"shut"]],pose:(s,o)=>{(o>t-.3?vy:W0)(s,o),Pi(s)}})],cam:Zt(0,.3,3,.9),range:2.6,L:[[["\u{1F602}\u{1F602}\u{1F602}"],.1,"y",[.45,1.75,.3],1,t],[["\u{1F92D} \xA1LA ABUELA!"],i-.2,"w",[.45,1.75,.3],1.3,1]],x:s=>(Jn(s),()=>{})}});me(le(192),(n,e)=>{let t=L(e,"miedo");return{...Ct,A:[An({eyes:[[0,"look"]]}),Fn({eyes:[[0,"look"]]})],cam:Kn,range:2.6,H:[[["\xBFQU\xC9 ES LO QUE M\xC1S","TE DA MIEDO?"],t-.8,[.3,.95,.7],1.4,99,54]],x:i=>{let{M:s}=Qn(i,{n:4});return o=>s(o,.4)}}});me(le(194),(n,e)=>{let t=L(e,"gente"),i=L(e,"cuento"),s=L(e,"vuelven");return{...Ct,A:[An({eyes:[[0,"down"],[t,"sad"],[s,"look"]]})],cam:[[.7,2.3,2.5],[.1,.25,-.3],[.5,2.2,2.2],[.1,.25,-.3]],range:2.6,H:[[["QUE LA GENTE SE VAYA"],t-.3,[.9,1.15,-.3],1.3,i-.2,54],[["POR ESO CUENTO","ESTRELLAS \u2728"],i-.4,[.9,1.15,-.3],1.2,s-.5,54],[["SIEMPRE VUELVEN","CADA DICIEMBRE"],s-.8,[.9,1.15,-.3],1.2,99,54]],x:o=>{let{M:r}=Qn(o,{n:3});return a=>r(a,.4)}}});me(le(198),(n,e)=>{let t=L(e,"nada"),i=L(e,"mitad");return{...Ct,A:[An({eyes:[[0,"look"],[i+.5,"happy"]]}),Fn({eyes:[[0,"look"],[i,"happy"]]})],cam:Kn,range:2.6,L:[[["\u{1F49B} TU MITAD DE LA MANTA"],i-.2,"y",[0,1.1,.1],2,1]],x:s=>{Jn(s);let o=M(1.9,.05,.65,T("#4A86C7",{roughness:.95}),.3,.22,.45);s.add(o);let{M:r}=Qn(s,{n:3});return a=>{r(a,.4);let l=zt(i-.3,i+.8,a);o.position.set(.3,.22,pn(.45,-.15,l))}}}});Ps(le(201),"SIETE","EL AMANECER \u{1F305}","azotea",{});me(le(203),(n,e)=>{let t=L(e,"azul"),i=L(e,"naranja"),s=L(e,"siete");return{...Ct,lookFn:o=>({exposure:1.05+.25*zt(0,n,o)}),A:[An({eyes:[[0,"shut"]]}),Fn({eyes:[[0,"shut"]]})],cam:[[2.4,1.6,4.2],[0,1.2,-6],[1.8,1.5,3.6],[0,2.4,-10]],range:6,L:[[["\u{1F556} 6:58"],s-.2,"p",[-1.6,1.8,-.8],1,1]],x:o=>{let r=Ii(o,a=>.3*zt(t-.5,t+1,a)+.7*zt(i-.5,i+2,a));return a=>r(a)}}});me(le(207),(n,e)=>{let t=L(e,"ruido"),i=L(e,"alguien");return{...Ct,lookFn:()=>({exposure:1.3}),A:[gt({x:-.45,z:.3,y:-.35,eyes:[[0,"wide"]],pose:s=>{s.pose({armL:[40,60],armR:[40,60]}),Pi(s)}}),ci({x:.45,z:.3,y:-.35,eyes:[[0,"wide"]],pose:s=>{s.pose(),Pi(s)}})],cam:Zt(0,.3,3.2,.9),range:2.8,shake:s=>s>t-.1&&s<t+.6?.006:0,L:[[["\u{1F50A} \xA1CLAC!"],t-.1,"w",[-1.4,1.6,-.6],1,i-.1],[["\u{1F463} ALGUIEN SUBE\u2026"],i-.1,"r",[-1.4,1.6,-.6],1.5,1]],x:s=>{let o=Ii(s,()=>1);return r=>o(r)}}});me(le(210),(n,e)=>{let t=L(e,"bata"),i=L(e,"rulos"),s=L(e,"churros");return{...Ct,lookFn:()=>({exposure:1.3}),A:[wo({x:0,z:-.4,eyes:[[0,"look"]],pose:il})],cam:Is(0,-.4,2.8,1.45),range:2.6,L:[[["\u{1F475} LA ABUELA"],.1,"p",[-.9,2.3,-.4],1.2,t-.15],[["\u{1F97B} BATA"],t-.1,"w",[-.9,2.3,-.4],.9,i-.1],[["\u{1F300} RULOS"],i-.1,"w",[-.9,2.3,-.4],.9,s-.15],[["\u{1F968} CHURROS"],s-.1,"y",[-.9,2.3,-.4],1.1,1]],x:(o,r)=>{let a=Ii(o,()=>1),l=M(.6,.04,.35,T("#C8C8D0",{metalness:.5}),0,0,0);o.add(l);let c=[];for(let h=0;h<5;h++){let d=new H(new Ye(.025,.025,.3,8),T("#D8A050"));d.rotation.z=Math.PI/2,o.add(d),c.push(d)}return h=>{a(h);let d=dr(r[0]);l.position.set(0,d.y-.12,d.z+.15),c.forEach((u,p)=>u.position.set(-.1+p%3*.1,d.y-.08,d.z+.02+(p>2?.1:0)))}}}});me(le(214),(n,e)=>{let t=L(e,"galletas"),i=L(e,"termo"),s=L(e,"ti");return{...Ct,lookFn:()=>({exposure:1.3}),A:[wo({x:1.6,z:-1,eyes:[[0,"down"],[s,"flat"]],pose:il}),An({eyes:[[0,"wide"]]}),Fn({eyes:[[0,"wide"]]})],cam:[[-1.2,2,3.4],[.5,.7,-.3],[-.8,1.9,3],[.6,.8,-.3]],range:3,L:[[["\u{1F440} \u{1F36A}"],t-.1,"w",[1.6,2.75,-1],.8,i-.1],[["\u{1F440} \u2615"],i-.1,"w",[1.6,2.75,-1],.8,s-.2],[["\u{1F440} \u2B06\uFE0F\u2B07\uFE0F"],s-.1,"r",[1.6,2.75,-1],.9,1]],x:o=>{let r=Ii(o,()=>1);return a=>r(a)}}});me(le(218),(n,e)=>{let t=L(e,"levantas"),i=L(e,"caes"),s=L(e,"senora");return{...Ct,lookFn:()=>({exposure:1.3}),A:[gt({x:-.2,z:.3,eyes:[[0,"wide"]],pose:(o,r)=>o.pose({armL:[r<s?150:60,20],armR:[r<s?150:60,20],lean:r>i-.2&&r<s?Math.sin(r*14)*14:0})}),wo({x:1.3,z:-.6,eyes:[[0,"flat"]],pose:il})],cam:Zt(.4,0,3.6,1.3),range:3,L:[[["\u{1F631}"],i-.1,"r",[-1,2.3,.3],.6,s-.1]],H:[[["SE\xD1ORA, LE JURO QUE","SOLO VE\xCDAMOS ESTRELLAS \u{1F64F}"],s-.1,[-.6,2.35,.3],1.6,99,50]],x:o=>{let r=Ii(o,()=>1);return a=>r(a)}}});me(le(220),(n,e)=>{let t=L(e,"carcajada"),i=L(e,"ya"),s=L(e,"dije");return{...Ct,lookFn:()=>({exposure:1.3}),A:[wo({x:.3,z:-.4,eyes:[[0,"happy"]],pose:(o,r)=>r<i?W0(o,r):il(o)})],cam:Is(.3,-.4,2.6,1.5),range:2.4,L:[[["\u{1F602} JAJAJA"],t-.1,"y",[-.6,2.3,-.4],1.1,i-.1]],H:[[["YA LO S\xC9, HIJO"],i-.1,[-.6,2.3,-.4],1.2,s-.4,56],[["YO LE DIJE QUE","TE LLAMARA \u{1F60C}"],s-.5,[-.6,2.3,-.4],1.3,99,54]],x:o=>{let r=Ii(o,()=>1);return a=>r(a)}}});me(le(223),(n,e)=>{let t=L(e,"congelado"),i=L(e,"tapa");return{...Ct,lookFn:()=>({exposure:1.3}),A:[gt({x:-.5,z:.3,eyes:[[0,"wide"]],pose:s=>s.pose({armL:[20,10],armR:[20,10]})}),ci({x:.5,z:.3,eyes:[[0,"shut"]],pose:(s,o)=>o>i-.3?s.pose({armL:[150,165],armR:[150,165],head:12}):s.pose()})],cam:Zt(0,.3,3.2,1.3),range:2.8,L:[[["\u{1F9CA} CONGELADO"],t-.1,"b",[-.5,2.35,.3],1.3,1],[["\u{1F648}"],i-.1,"y",[.5,2.35,.3],.6,1]],x:(s,o)=>{let r=Ii(s,()=>1),a=qu(o[1],.3);return l=>{r(l),a(zt(i,i+1,l))}}}});me(le(225),(n,e)=>{let t=L(e,"mes"),i=L(e,"nunca"),s=L(e,"invitas"),o=L(e,"yo",s);return{...Ct,lookFn:()=>({exposure:1.3}),A:[wo({x:-.3,z:-.3,eyes:[[0,"smug"]],pose:Rs}),ci({x:1,z:-.1,eyes:[[0,"shut"]],pose:r=>r.pose({armL:[150,165],armR:[150,165],head:12})})],cam:Zt(.3,-.2,3.6,1.35),range:3,H:[[["TODO EL MES HABLANDO","DEL CHICO DE ESTAD\xCDSTICA \u{1F4CA}"],t-.3,[-.6,2.35,-.3],1.6,s-.4,48],[["O LO INVITAS T\xDA\u2026","\u2026O LO INVITO YO \u{1F475}"],s-.5,[-.6,2.35,-.3],1.5,99,52]],x:(r,a)=>{let l=Ii(r,()=>1),c=qu(a[1],.3);return h=>{l(h),c(1)}}}});me(le(227),(n,e)=>{let t=L(e,"churro"),i=L(e,"ganado"),s=L(e,"frio");return{...Ct,lookFn:()=>({exposure:1.3}),A:[gt({x:-.45,z:.3,eyes:[[0,"wide"],[i,"happy"]],pose:(o,r)=>o.pose({armL:[12,8],armR:r>t?[70,30]:[12,8]})}),wo({x:.45,z:.2,eyes:[[0,"happy"]],pose:(o,r)=>o.pose({armL:[12,8],armR:r<t+.6?[70,20]:[12,8]})})],cam:Zt(0,.25,3,1.35),range:2.6,H:[[["TOMA. TE LO HAS GANADO \u{1F968}"],i-.5,[.95,2.3,.2],1.6,s-.4,52],[["HAS AGUANTADO EL FR\xCDO \u{1F976}"],s-.5,[.95,2.3,.2],1.6,99,52]],x:(o,r)=>{let a=Ii(o,()=>1),l=new H(new Ye(.03,.03,.32,8),T("#D8A050"));return l.rotation.z=1.2,o.add(l),c=>{a(c);let h=dr(c>t+.4?r[0]:r[1]);l.position.set(h.x,h.y+.05,h.z+.06)}}}});me(le(231),(n,e)=>{let t=L(e,"irias"),i=L(e,"cama"),s=L(e,"comentarios");return{...Ro,A:[gt({x:-.6,z:-.3,eyes:[[0,"look"],[t,"happy"],[i,"flat"],[s,"happy"]],pose:(o,r)=>r>s-.3?Ou(o,r):o.pose()})],cam:Zt(0,-.3,4.2,1.4),range:3.5,L:[[['\u{1F319} 3:00 \xB7 "VEN AHORA"'],.2,"p",[.9,2.8,-.3],1.9,t-.2],[["\u{1F6B6} \xBFIR\xCDAS?"],t-.1,"y",[.9,2.3,-.3],1.1,1],[["\u{1F6CF}\uFE0F \xBFO TE QUEDAS?"],i-.4,"w",[.9,1.8,-.3],1.4,1],[["\u{1F4AC} COMENTARIOS"],s-.1,"y",[.9,1.2,-.3],1.5,1]]}});me(le(236),(n,e)=>{let t=L(e,"ocho"),i=L(e,"perro"),s=L(e,"todo"),o=L(e,"tumbas");return{...Iy,A:[Ku({x:1.6,z:-.2,eyes:[[0,"open"],[s,"shut"],[s+.5,"open"]]}),$u({eyes:[[0,"happy"]],move:r=>{let a=zt(o-.3,o+.5,r);return[1.05,pn(2,.98,a),-1]}})],cam:[[.6,2.3,4.2],[.3,1.1,-.8],[.4,2.2,3.6],[.3,1.1,-.8]],range:3.5,L:[[["\u{1F557} 8:00"],t-.1,"p",[-1.2,2.4,-1],.9,1],[['\u{1F436} "LO S\xC9 TODO"'],s-.5,"w",[1.6,1.4,-.2],1.3,o-.1],[["\u{1F45F} ZAPATOS: PUESTOS"],o+.2,"y",[1.4,1.9,-1],1.6,1]],x:r=>(Zu(r,0,-1.2),()=>{})}});me(le(239),(n,e)=>{let t=L(e,"foto"),i=L(e,"treinta"),s=L(e,"gane"),o=L(e,"ano");return{...ts,cam:es,range:4,x:r=>{let a=ns(r,[["l","\u{1F4F7} [foto: \u2604\uFE0F una raya de luz]",t-.1],["l","38. \u{1F49B}",i-.1],["l","Te gan\xE9. \u{1F60C}",s-.1],["l","El a\xF1o que viene, \xBFotra vez? \u{1F319}",o-.3]],"8:04"),l=Z4(r,10);return(c,h)=>{a.userData.upd(c),l(c,[0,1.6,.2],h,zt(o+1,o+1.6,c))}}}});function xy(n){n.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;(Array.isArray(t)?t:t?[t]:[]).forEach(i=>{for(let s in i){let o=i[s];o&&o.isTexture&&o.dispose()}i.dispose()}),e.shadow&&e.shadow.map&&e.shadow.map.dispose()})}window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.film=(async()=>{await Promise.all(["900 40px Fraunces","700 40px Caveat","700 40px Inter","800 40px Inter","600 40px Inter","700 40px 'IBM Plex Mono'","600 40px 'IBM Plex Mono'"].map(o=>document.fonts.load(o))).catch(()=>{});let n=new Ba(document.getElementById("film3d")),e=-1,t=null,i=o=>{let r=hr.findIndex(([,a,l])=>o>=a&&o<l);return r<0&&(r=hr.length-1),r},s=n.render.bind(n);n.render=o=>{let r=i(o);if(r!==e){t&&(xy(t.scene),n.r.renderLists.dispose()),window.__srv=1+r*7919;let[a,l,c]=hr[r];t=a(l,c),n.shots=[t],e=r}s(o)},window.addEventListener("hf-seek",o=>n.render(o.detail.time)),n.render(0)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

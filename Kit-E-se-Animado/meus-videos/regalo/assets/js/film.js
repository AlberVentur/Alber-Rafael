var __srv=1;function __sr(){__srv=(__srv*16807)%2147483647;return __srv/2147483647}function __noRaf(){return 0}function __noCaf(){}
(()=>{var Fh="170";var mf=0,vd=1,gf=2;var I0=1,xh=2,bi=3,Ki=0,cn=1,At=2,fi=0,Qi=1,Fn=2,_d=3,Td=4,Ef=5,_s=100,yf=101,Af=102,vf=103,_f=104,Tf=200,Mf=201,Sf=202,bf=203,oc=204,rc=205,wf=206,Rf=207,Cf=208,Ff=209,xf=210,Pf=211,If=212,Lf=213,Df=214,ac=0,lc=1,cc=2,fo=3,hc=4,dc=5,uc=6,fc=7,L0=0,Hf=1,Bf=2,pi=0,Uf=1,Nf=2,Of=3,zf=4,kf=5,Gf=6,Vf=7;var D0=300,po=301,mo=302,pc=303,mc=304,Va=306,$t=1e3,Ms=1001,gc=1002,kn=1003,Wf=1004;var Pr=1005;var di=1006,Ml=1007;var Ss=1008;var xi=1009,H0=1010,B0=1011,tr=1012,Ph=1013,Pi=1014,ui=1015,Pn=1016,Ih=1017,Lh=1018,go=1020,U0=35902,N0=1021,O0=1022,ii=1023,z0=1024,k0=1025,co=1026,Eo=1027,Dh=1028,Hh=1029,G0=1030,Bh=1031;var Uh=1033,la=33776,ca=33777,ha=33778,da=33779,Ec=35840,yc=35841,Ac=35842,vc=35843,_c=36196,Tc=37492,Mc=37496,Sc=37808,bc=37809,wc=37810,Rc=37811,Cc=37812,Fc=37813,xc=37814,Pc=37815,Ic=37816,Lc=37817,Dc=37818,Hc=37819,Bc=37820,Uc=37821,ua=36492,Nc=36494,Oc=36495,V0=36283,zc=36284,kc=36285,Gc=36286;var fa=2300,Vc=2301,Sl=2302,Md=2400,Sd=2401,bd=2402;var qf=3200,bo=3201;var W0=0,Xf=1,$i="",Gt="srgb",ss="srgb-linear",Wa="linear",Ct="srgb";var Gs=7680;var wd=519,Yf=512,Zf=513,$f=514,q0=515,Jf=516,Qf=517,Kf=518,jf=519,Wc=35044;var Rd="300 es",Ri=2e3,pa=2001,ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,ma=180/Math.PI;function Ci(){let n=__sr()*4294967295|0,e=__sr()*4294967295|0,t=__sr()*4294967295|0,i=__sr()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function Sn(n,e,t){return Math.max(e,Math.min(t,n))}function ep(n,e){return(n%e+e)%e}function wl(n,e,t){return(1-t)*n+t*e}function hi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=__sr(),this.y=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,o,r,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c)}set(e,t,i,s,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],E=s[0],m=s[3],f=s[6],A=s[1],v=s[4],y=s[7],P=s[2],C=s[5],R=s[8];return o[0]=r*E+a*A+l*P,o[3]=r*m+a*v+l*C,o[6]=r*f+a*y+l*R,o[1]=c*E+h*A+d*P,o[4]=c*m+h*v+d*C,o[7]=c*f+h*y+d*R,o[2]=u*E+p*A+g*P,o[5]=u*m+p*v+g*C,o[8]=u*f+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*r-a*c,u=a*l-h*o,p=c*o-r*l,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return e[0]=d*E,e[1]=(s*c-h*i)*E,e[2]=(a*i-s*r)*E,e[3]=u*E,e[4]=(h*t-s*l)*E,e[5]=(s*o-a*t)*E,e[6]=p*E,e[7]=(i*l-c*t)*E,e[8]=(r*t-i*o)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new Je;function X0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tp(){let n=ga("canvas");return n.style.display="block",n}var Cd={};function $o(n){n in Cd||(Cd[n]=!0,console.warn(n))}function np(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function ip(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pt={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ct&&(n.r=Fi(n.r),n.g=Fi(n.g),n.b=Fi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ct&&(n.r=ho(n.r),n.g=ho(n.g),n.b=ho(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?Wa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fd=[.64,.33,.3,.6,.15,.06],xd=[.2126,.7152,.0722],Pd=[.3127,.329],Id=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[ss]:{primaries:Fd,whitePoint:Pd,transfer:Wa,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:xd,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:Fd,whitePoint:Pd,transfer:Ct,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:xd,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}});var Vs,qc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=ga("canvas")),Vs.width=e.width,Vs.height=e.height;let i=Vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Fi(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},op=0,Ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Cl(s[r].image)):o.push(Cl(s[r]))}else o=Cl(s);i.url=o}return t||(e.images[this.uuid]=i),i}};function Cl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rp=0,xn=class n extends ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ms,s=Ms,o=di,r=Ss,a=ii,l=xi,c=n.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ci(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==D0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=D0;xn.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],E=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-E)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+E)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(p+1)/2,P=(f+1)/2,C=(h+u)/4,R=(d+E)/4,x=(g+m)/4;return v>y&&v>P?v<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(v),s=C/i,o=R/i):y>P?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=C/s,o=x/s):P<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),i=R/o,s=x/o),this.set(i,s,o,t),this}let A=Math.sqrt((m-g)*(m-g)+(d-E)*(d-E)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-E)/A,this.z=(u-h)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this.w=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ea(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ya=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=o[r+0],p=o[r+1],g=o[r+2],E=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=E;return}if(d!==E||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*E,A=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let P=Math.sqrt(v),C=Math.atan2(P,f*A);m=Math.sin(m*C)/P,a=Math.sin(a*C)/P}let y=a*A;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,d=d*m+E*y,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=o[r],u=o[r+1],p=o[r+2],g=o[r+3];return e[t]=a*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-a*p,e[t+2]=c*g+h*p+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(o/2),u=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Sn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+i*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*__sr(),t=2*Math.PI*__sr(),i=__sr(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*i),h=2*(a*t-o*s),d=2*(o*i-r*t);return this.x=t+l*c+r*d-a*h,this.y=i+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this}randomDirection(){let e=__sr()*Math.PI*2,t=__sr()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new L,Dd=new es,Ii=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ei):ei.fromBufferAttribute(o,r),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),Lr.subVectors(this.max,Oo),Ws.subVectors(e.a,Oo),qs.subVectors(e.b,Oo),Xs.subVectors(e.c,Oo),Vi.subVectors(qs,Ws),Wi.subVectors(Xs,qs),ps.subVectors(Ws,Xs);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-ps.z,ps.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,ps.z,0,-ps.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-ps.y,ps.x,0];return!xl(t,Ws,qs,Xs,Lr)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,Ws,qs,Xs,Lr))?!1:(Dr.crossVectors(Vi,Wi),t=[Dr.x,Dr.y,Dr.z],xl(t,Ws,qs,Xs,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,Ir=new Ii,Ws=new L,qs=new L,Xs=new L,Vi=new L,Wi=new L,ps=new L,Oo=new L,Lr=new L,Dr=new L,ms=new L;function xl(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ms.fromArray(n,o);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ap=new Ii,zo=new L,Pl=new L,ts=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ap.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Pl)),this.expandByPoint(zo.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new L,Il=new L,Hr=new L,qi=new L,Ll=new L,Br=new L,Dl=new L,Aa=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Il.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Il);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Hr),a=qi.dot(this.direction),l=-qi.dot(Hr),c=qi.lengthSq(),h=Math.abs(1-r*r),d,u,p,g;if(h>0)if(d=r*l-a,u=r*a-l,g=o*h,d>=0)if(u>=-g)if(u<=g){let E=1/h;d*=E,u*=E,p=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Il).addScaledVector(Hr,u),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let i=_i.dot(this.direction),s=_i.dot(_i)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,s,o){Ll.subVectors(t,e),Br.subVectors(i,e),Dl.crossVectors(Ll,Br);let r=this.direction.dot(Dl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;qi.subVectors(this.origin,e);let l=a*this.direction.dot(Br.crossVectors(qi,Br));if(l<0)return null;let c=a*this.direction.dot(Ll.cross(qi));if(c<0||l+c>r)return null;let h=-a*qi.dot(Dl);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class n{constructor(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m)}set(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=E,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),o=1/Ys.setFromMatrixColumn(e,1).length(),r=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let u=r*h,p=r*d,g=a*h,E=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-E*c,t[9]=-a*l,t[2]=E-u*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,E=c*d;t[0]=u+E*a,t[4]=g*a-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-a,t[2]=p*a-g,t[6]=E+u*a,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,E=c*d;t[0]=u-E*a,t[4]=-r*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=r*h,t[9]=E-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,p=r*d,g=a*h,E=a*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+E,t[1]=l*d,t[5]=E*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,p=r*c,g=a*l,E=a*c;t[0]=l*h,t[4]=E-u*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-E*d}else if(e.order==="XZY"){let u=r*l,p=r*c,g=a*l,E=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+E,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=E*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,cp)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Xi.crossVectors(i,On),Xi.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Xi.crossVectors(i,On)),Xi.normalize(),Ur.crossVectors(On,Xi),s[0]=Xi.x,s[4]=Ur.x,s[8]=On.x,s[1]=Xi.y,s[5]=Ur.y,s[9]=On.y,s[2]=Xi.z,s[6]=Ur.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],E=i[6],m=i[10],f=i[14],A=i[3],v=i[7],y=i[11],P=i[15],C=s[0],R=s[4],x=s[8],b=s[12],T=s[1],I=s[5],O=s[9],z=s[13],W=s[2],j=s[6],Y=s[10],ce=s[14],X=s[3],ve=s[7],we=s[11],Be=s[15];return o[0]=r*C+a*T+l*W+c*X,o[4]=r*R+a*I+l*j+c*ve,o[8]=r*x+a*O+l*Y+c*we,o[12]=r*b+a*z+l*ce+c*Be,o[1]=h*C+d*T+u*W+p*X,o[5]=h*R+d*I+u*j+p*ve,o[9]=h*x+d*O+u*Y+p*we,o[13]=h*b+d*z+u*ce+p*Be,o[2]=g*C+E*T+m*W+f*X,o[6]=g*R+E*I+m*j+f*ve,o[10]=g*x+E*O+m*Y+f*we,o[14]=g*b+E*z+m*ce+f*Be,o[3]=A*C+v*T+y*W+P*X,o[7]=A*R+v*I+y*j+P*ve,o[11]=A*x+v*O+y*Y+P*we,o[15]=A*b+v*z+y*ce+P*Be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],E=e[7],m=e[11],f=e[15];return g*(+o*l*d-s*c*d-o*a*u+i*c*u+s*a*p-i*l*p)+E*(+t*l*p-t*c*u+o*r*u-s*r*p+s*c*h-o*l*h)+m*(+t*c*d-t*a*p-o*r*d+i*r*p+o*a*h-i*c*h)+f*(-s*a*h-t*l*d+t*a*u+s*r*d-i*r*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],E=e[13],m=e[14],f=e[15],A=d*m*c-E*u*c+E*l*p-a*m*p-d*l*f+a*u*f,v=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,y=h*E*c-g*d*c+g*a*p-r*E*p-h*a*f+r*d*f,P=g*d*l-h*E*l-g*a*u+r*E*u+h*a*m-r*d*m,C=t*A+i*v+s*y+o*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=A*R,e[1]=(E*u*o-d*m*o-E*s*p+i*m*p+d*s*f-i*u*f)*R,e[2]=(a*m*o-E*l*o+E*s*c-i*m*c-a*s*f+i*l*f)*R,e[3]=(d*l*o-a*u*o-d*s*c+i*u*c+a*s*p-i*l*p)*R,e[4]=v*R,e[5]=(h*m*o-g*u*o+g*s*p-t*m*p-h*s*f+t*u*f)*R,e[6]=(g*l*o-r*m*o-g*s*c+t*m*c+r*s*f-t*l*f)*R,e[7]=(r*u*o-h*l*o+h*s*c-t*u*c-r*s*p+t*l*p)*R,e[8]=y*R,e[9]=(g*d*o-h*E*o-g*i*p+t*E*p+h*i*f-t*d*f)*R,e[10]=(r*E*o-g*a*o+g*i*c-t*E*c-r*i*f+t*a*f)*R,e[11]=(h*a*o-r*d*o-h*i*c+t*d*c+r*i*p-t*a*p)*R,e[12]=P*R,e[13]=(h*E*s-g*d*s+g*i*u-t*E*u-h*i*m+t*d*m)*R,e[14]=(g*a*s-r*E*s-g*i*l+t*E*l+r*i*m-t*a*m)*R,e[15]=(r*d*s-h*a*s+h*i*l-t*d*l-r*i*u+t*a*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,d=a+a,u=o*c,p=o*h,g=o*d,E=r*h,m=r*d,f=a*d,A=l*c,v=l*h,y=l*d,P=i.x,C=i.y,R=i.z;return s[0]=(1-(E+f))*P,s[1]=(p+y)*P,s[2]=(g-v)*P,s[3]=0,s[4]=(p-y)*C,s[5]=(1-(u+f))*C,s[6]=(m+A)*C,s[7]=0,s[8]=(g+v)*R,s[9]=(m-A)*R,s[10]=(1-(u+E))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,o=Ys.set(s[0],s[1],s[2]).length(),r=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let c=1/o,h=1/r,d=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,t.setFromRotationMatrix(ti),i.x=o,i.y=r,i.z=a,this}makePerspective(e,t,i,s,o,r,a=Ri){let l=this.elements,c=2*o/(t-e),h=2*o/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),p,g;if(a===Ri)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===pa)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Ri){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(r-o),u=(t+e)*c,p=(i+s)*h,g,E;if(a===Ri)g=(r+o)*d,E=-2*d;else if(a===pa)g=o*d,E=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=E,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new L,ti=new Pt,lp=new L(0,0,0),cp=new L(1,1,1),Xi=new L,Ur=new L,On=new L,Hd=new Pt,Bd=new es,mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Sn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hp=0,Ud=new L,Zs=new es,Ti=new Pt,Nr=new L,ko=new L,dp=new L,up=new es,Nd=new L(1,0,0),Od=new L(0,1,0),zd=new L(0,0,1),kd={type:"added"},fp={type:"removed"},$s={type:"childadded",child:null},Hl={type:"childremoved",child:null},Jt=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new mi,i=new es,s=new L(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Je}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(zd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nr.copy(e):Nr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ko,Nr,this.up):Ti.lookAt(Nr,ko,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new L(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new L,Mi=new L,Bl=new L,Si=new L,Js=new L,Qs=new L,Gd=new L,Ul=new L,Nl=new L,Ol=new L,zl=new xt,kl=new xt,Gl=new xt,Ji=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){ni.subVectors(s,t),Mi.subVectors(i,t),Bl.subVectors(e,t);let r=ni.dot(ni),a=ni.dot(Mi),l=ni.dot(Bl),c=Mi.dot(Mi),h=Mi.dot(Bl),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Si.x),l.addScaledVector(r,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return zl.setScalar(0),kl.setScalar(0),Gl.setScalar(0),zl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,i),Gl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(zl,o.x),r.addScaledVector(kl,o.y),r.addScaledVector(Gl,o.z),r}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Mi.subVectors(e,t),ni.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ni.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;Js.subVectors(s,i),Qs.subVectors(o,i),Ul.subVectors(e,i);let l=Js.dot(Ul),c=Qs.dot(Ul);if(l<=0&&c<=0)return t.copy(i);Nl.subVectors(e,s);let h=Js.dot(Nl),d=Qs.dot(Nl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector(Js,r);Ol.subVectors(e,o);let p=Js.dot(Ol),g=Qs.dot(Ol);if(g>=0&&p<=g)return t.copy(o);let E=p*c-l*g;if(E<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Qs,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Gd.subVectors(o,s),a=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Gd,a);let f=1/(m+E+u);return r=E*f,a=u*f,t.copy(i).addScaledVector(Js,r).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Vl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=ep(e,1),t=Sn(t,0,1),i=Sn(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=Vl(r,o,e+1/3),this.g=Vl(r,o,e),this.b=Vl(r,o,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Gt){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=Y0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return pt.fromWorkingColorSpace(Mn.copy(this),e),Math.round(Sn(Mn.r*255,0,255))*65536+Math.round(Sn(Mn.g*255,0,255))*256+Math.round(Sn(Mn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(Mn.copy(this),t);let i=Mn.r,s=Mn.g,o=Mn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Gt){pt.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,i=Mn.g,s=Mn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Or);let i=wl(Yi.h,Or.h,t),s=wl(Yi.s,Or.s,t),o=wl(Yi.l,Or.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ne;ne.NAMES=Y0;var pp=0,Li=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ci(),this.name="",this.blending=Qi,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=rc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oc&&(i.blendSrc=this.blendSrc),this.blendDst!==rc&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qe=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=L0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new L,zr=new oe,tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array),o=Ft(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wc&&(e.usage=this.usage),e}};var _a=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ta=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},mp=0,Zn=new Pt,Wl=new Jt,Ks=new L,zn=new Ii,Go=new Ii,ln=new L,qt=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X0(e)?Ta:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Je().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,i){return Zn.makeTranslation(e,t,i),this.applyMatrix4(Zn),this}scale(e,t,i){return Zn.makeScale(e,t,i),this.applyMatrix4(Zn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ot(i,3))}else{for(let i=0,s=t.count;i<s;i++){let o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];zn.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(zn.min,Go.min),zn.expandByPoint(ln),ln.addVectors(zn.max,Go.max),zn.expandByPoint(ln)):(zn.expandByPoint(Go.min),zn.expandByPoint(Go.max))}zn.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)ln.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(ln));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(e,c),ln.add(Ks)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new L,l[x]=new L;let c=new L,h=new L,d=new L,u=new oe,p=new oe,g=new oe,E=new L,m=new L;function f(x,b,T){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,T),u.fromBufferAttribute(o,x),p.fromBufferAttribute(o,b),g.fromBufferAttribute(o,T),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(E.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[x].add(E),a[b].add(E),a[T].add(E),l[x].add(m),l[b].add(m),l[T].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let x=0,b=A.length;x<b;++x){let T=A[x],I=T.start,O=T.count;for(let z=I,W=I+O;z<W;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new L,y=new L,P=new L,C=new L;function R(x){P.fromBufferAttribute(s,x),C.copy(P);let b=a[x];v.copy(b),v.sub(P.multiplyScalar(P.dot(b))).normalize(),y.crossVectors(C,b);let I=y.dot(l[x])<0?-1:1;r.setXYZW(x,v.x,v.y,v.z,I)}for(let x=0,b=A.length;x<b;++x){let T=A[x],I=T.start,O=T.count;for(let z=I,W=I+O;z<W;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new L,o=new L,r=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),E=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,E),r.fromBufferAttribute(t,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let E=0,m=l.length;E<m;E++){a.isInterleavedBufferAttribute?p=l[E]*a.data.stride+a.offset:p=l[E]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new tn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],d=o[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Pt,gs=new Aa,kr=new ts,Wd=new L,Gr=new L,Vr=new L,Wr=new L,ql=new L,qr=new L,qd=new L,Xr=new L,D=class extends Jt{constructor(e=new qt,t=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){qr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],d=o[l];h!==0&&(ql.fromBufferAttribute(d,e),r?qr.addScaledVector(ql,h):qr.addScaledVector(ql.sub(t),h))}t.add(qr)}return t}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(o),gs.copy(e.ray).recast(e.near),!(kr.containsPoint(gs.origin)===!1&&(gs.intersectSphere(kr,Wd)===null||gs.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Vd.copy(o).invert(),gs.copy(e.ray).applyMatrix4(Vd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,E=u.length;g<E;g++){let m=u[g],f=r[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,P=v;y<P;y+=3){let C=a.getX(y),R=a.getX(y+1),x=a.getX(y+2);s=Yr(this,f,e,i,c,h,d,C,R,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(a.count,p.start+p.count);for(let m=g,f=E;m<f;m+=3){let A=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Yr(this,r,e,i,c,h,d,A,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,E=u.length;g<E;g++){let m=u[g],f=r[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,P=v;y<P;y+=3){let C=y,R=y+1,x=y+2;s=Yr(this,f,e,i,c,h,d,C,R,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(l.count,p.start+p.count);for(let m=g,f=E;m<f;m+=3){let A=m,v=m+1,y=m+2;s=Yr(this,r,e,i,c,h,d,A,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gp(n,e,t,i,s,o,r,a){let l;if(e.side===cn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Ki,a),l===null)return null;Xr.copy(a),Xr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:n}}function Yr(n,e,t,i,s,o,r,a,l,c){n.getVertexPosition(a,Gr),n.getVertexPosition(l,Vr),n.getVertexPosition(c,Wr);let h=gp(n,e,t,i,Gr,Vr,Wr,qd);if(h){let d=new L;Ji.getBarycoord(qd,Gr,Vr,Wr,d),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,d,new oe)),o&&(h.uv1=Ji.getInterpolatedAttribute(o,a,l,c,d,new oe)),r&&(h.normal=Ji.getInterpolatedAttribute(r,a,l,c,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};Ji.getNormal(Gr,Vr,Wr,u.normal),h.face=u,h.barycoord=d}return h}var gn=class n extends qt{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(d,2));function g(E,m,f,A,v,y,P,C,R,x,b){let T=y/R,I=P/x,O=y/2,z=P/2,W=C/2,j=R+1,Y=x+1,ce=0,X=0,ve=new L;for(let we=0;we<Y;we++){let Be=we*I-z;for(let nt=0;nt<j;nt++){let It=nt*T-O;ve[E]=It*A,ve[m]=Be*v,ve[f]=W,c.push(ve.x,ve.y,ve.z),ve[E]=0,ve[m]=0,ve[f]=C>0?1:-1,h.push(ve.x,ve.y,ve.z),d.push(nt/R),d.push(1-we/x),ce+=1}}for(let we=0;we<x;we++)for(let Be=0;Be<R;Be++){let nt=u+Be+j*we,It=u+Be+j*(we+1),J=u+(Be+1)+j*(we+1),he=u+(Be+1)+j*we;l.push(nt,It,he),l.push(It,J,he),X+=6}a.addGroup(p,X,b),p+=X,u+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=yo(n[t]);for(let s in i)e[s]=i[s]}return e}function Ep(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Z0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var wo={clone:yo,merge:wn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ma=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new L,Xd=new oe,Yd=new oe,mn=class extends Ma{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,Yd),t.subVectors(Yd,Xd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,eo=1,Zc=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(js,eo,e,t);s.layers=this.layers,this.add(s);let o=new mn(js,eo,e,t);o.layers=this.layers,this.add(o);let r=new mn(js,eo,e,t);r.layers=this.layers,this.add(r);let a=new mn(js,eo,e,t);a.layers=this.layers,this.add(a);let l=new mn(js,eo,e,t);l.layers=this.layers,this.add(l);let c=new mn(js,eo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sa=class extends xn{constructor(e,t,i,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:po,super(e,t,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$c=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),o=new dn({name:"CubemapFromEquirect",uniforms:yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:fi});o.uniforms.tEquirect.value=t;let r=new D(s,o),a=t.minFilter;return t.minFilter===Ss&&(t.minFilter=di),new Zc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},Xl=new L,vp=new L,_p=new Je,wi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xl.subVectors(i,t).cross(vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_p.getNormalMatrix(e),s=this.coplanarPoint(Xl).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new ts,Zr=new L,nr=class{constructor(e=new wi,t=new wi,i=new wi,s=new wi,o=new wi,r=new wi){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri){let i=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],E=s[10],m=s[11],f=s[12],A=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-o,u-c,m-p,y-f).normalize(),i[1].setComponents(l+o,u+c,m+p,y+f).normalize(),i[2].setComponents(l+r,u+h,m+g,y+A).normalize(),i[3].setComponents(l-r,u-h,m-g,y-A).normalize(),i[4].setComponents(l-a,u-d,m-E,y-v).normalize(),t===Ri)i[5].setComponents(l+a,u+d,m+E,y+v).normalize();else if(t===pa)i[5].setComponents(a,d,E,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Zr.x=s.normal.x>0?e.max.x:e.min.x,Zr.y=s.normal.y>0?e.max.y:e.min.y,Zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $0(){let n=null,e=!1,t=null,i=null;function s(o,r){t(o,r),i=n.__noRaf(s)}return{start:function(){e!==!0&&t!==null&&(i=n.__noRaf(s),e=!0)},stop:function(){n.__noCaf(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Tp(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],E=d[p];E.start<=g.start+g.count+1?g.count=Math.max(g.count,E.start+E.count-g.start):(++u,d[u]=E)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let E=d[p];n.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var fe=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,p=[],g=[],E=[],m=[];for(let f=0;f<h;f++){let A=f*u-r;for(let v=0;v<c;v++){let y=v*d-o;g.push(y,-A,0),E.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<a;A++){let v=A+c*f,y=A+c*(f+1),P=A+1+c*(f+1),C=A+1+c*f;p.push(v,y,C),p.push(y,P,C)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(E,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",e1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p1=`uniform bool receiveShadow;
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
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,_1=`struct PhysicalMaterial {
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
}`,T1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,$m=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,e2=`uniform float rotation;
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
}`,t2=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Mp,alphahash_pars_fragment:Sp,alphamap_fragment:bp,alphamap_pars_fragment:wp,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Fp,aomap_pars_fragment:xp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Hp,iridescence_fragment:Bp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:zp,clipping_planes_vertex:kp,color_fragment:Gp,color_pars_fragment:Vp,color_pars_vertex:Wp,color_vertex:qp,common:Xp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:$p,displacementmap_vertex:Jp,emissivemap_fragment:Qp,emissivemap_pars_fragment:Kp,colorspace_fragment:jp,colorspace_pars_fragment:e1,envmap_fragment:t1,envmap_common_pars_fragment:n1,envmap_pars_fragment:i1,envmap_pars_vertex:s1,envmap_physical_pars_fragment:m1,envmap_vertex:o1,fog_vertex:r1,fog_pars_vertex:a1,fog_fragment:l1,fog_pars_fragment:c1,gradientmap_pars_fragment:h1,lightmap_pars_fragment:d1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:p1,lights_toon_fragment:g1,lights_toon_pars_fragment:E1,lights_phong_fragment:y1,lights_phong_pars_fragment:A1,lights_physical_fragment:v1,lights_physical_pars_fragment:_1,lights_fragment_begin:T1,lights_fragment_maps:M1,lights_fragment_end:S1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:C1,map_fragment:F1,map_pars_fragment:x1,map_particle_fragment:P1,map_particle_pars_fragment:I1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:D1,morphinstance_vertex:H1,morphcolor_vertex:B1,morphnormal_vertex:U1,morphtarget_pars_vertex:N1,morphtarget_vertex:O1,normal_fragment_begin:z1,normal_fragment_maps:k1,normal_pars_fragment:G1,normal_pars_vertex:V1,normal_vertex:W1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:Y1,clearcoat_pars_fragment:Z1,iridescence_pars_fragment:$1,opaque_fragment:J1,packing:Q1,premultiplied_alpha_fragment:K1,project_vertex:j1,dithering_fragment:em,dithering_pars_fragment:tm,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:om,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:dm,specularmap_fragment:um,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:Em,uv_pars_fragment:ym,uv_pars_vertex:Am,uv_vertex:vm,worldpos_vertex:_m,background_vert:Tm,background_frag:Mm,backgroundCube_vert:Sm,backgroundCube_frag:bm,cube_vert:wm,cube_frag:Rm,depth_vert:Cm,depth_frag:Fm,distanceRGBA_vert:xm,distanceRGBA_frag:Pm,equirect_vert:Im,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Hm,meshbasic_vert:Bm,meshbasic_frag:Um,meshlambert_vert:Nm,meshlambert_frag:Om,meshmatcap_vert:zm,meshmatcap_frag:km,meshnormal_vert:Gm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:qm,meshphysical_vert:Xm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:$m,points_vert:Jm,points_frag:Qm,shadow_vert:Km,shadow_frag:jm,sprite_vert:e2,sprite_frag:t2},ge={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ci={basic:{uniforms:wn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:wn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ne(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:wn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:wn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:wn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ne(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:wn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:wn([ge.points,ge.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:wn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:wn([ge.common,ge.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:wn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:wn([ge.sprite,ge.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:wn([ge.common,ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:wn([ge.lights,ge.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ci.physical={uniforms:wn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var $r={r:0,b:0,g:0},ys=new mi,n2=new Pt;function i2(n,e,t,i,s,o,r){let a=new ne(0),l=o===!0?0:1,c,h,d=null,u=0,p=null;function g(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function E(A){let v=!1,y=g(A);y===null?f(a,l):y&&y.isColor&&(f(y,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Va)?(h===void 0&&(h=new D(new gn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:yo(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(v.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n2.makeRotationFromEuler(ys)),h.material.toneMapped=pt.getTransfer(y.colorSpace)!==Ct,(d!==y||u!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new D(new fe(2,2),new dn({name:"BackgroundMaterial",uniforms:yo(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=pt.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,v){A.getRGB($r,Z0(n)),i.buffers.color.setClear($r.r,$r.g,$r.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,f(a,l)},render:E,addToRenderList:m}}function s2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),o=s,r=!1;function a(T,I,O,z,W){let j=!1,Y=d(z,O,I);o!==Y&&(o=Y,c(o.object)),j=p(T,z,O,W),j&&g(T,z,O,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(T,I,O,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function d(T,I,O){let z=O.wireframe===!0,W=i[T.id];W===void 0&&(W={},i[T.id]=W);let j=W[I.id];j===void 0&&(j={},W[I.id]=j);let Y=j[z];return Y===void 0&&(Y=u(l()),j[z]=Y),Y}function u(T){let I=[],O=[],z=[];for(let W=0;W<t;W++)I[W]=0,O[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:z,object:T,attributes:{},index:null}}function p(T,I,O,z){let W=o.attributes,j=I.attributes,Y=0,ce=O.getAttributes();for(let X in ce)if(ce[X].location>=0){let we=W[X],Be=j[X];if(Be===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(Be=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(Be=T.instanceColor)),we===void 0||we.attribute!==Be||Be&&we.data!==Be.data)return!0;Y++}return o.attributesNum!==Y||o.index!==z}function g(T,I,O,z){let W={},j=I.attributes,Y=0,ce=O.getAttributes();for(let X in ce)if(ce[X].location>=0){let we=j[X];we===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(we=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(we=T.instanceColor));let Be={};Be.attribute=we,we&&we.data&&(Be.data=we.data),W[X]=Be,Y++}o.attributes=W,o.attributesNum=Y,o.index=z}function E(){let T=o.newAttributes;for(let I=0,O=T.length;I<O;I++)T[I]=0}function m(T){f(T,0)}function f(T,I){let O=o.newAttributes,z=o.enabledAttributes,W=o.attributeDivisors;O[T]=1,z[T]===0&&(n.enableVertexAttribArray(T),z[T]=1),W[T]!==I&&(n.vertexAttribDivisor(T,I),W[T]=I)}function A(){let T=o.newAttributes,I=o.enabledAttributes;for(let O=0,z=I.length;O<z;O++)I[O]!==T[O]&&(n.disableVertexAttribArray(O),I[O]=0)}function v(T,I,O,z,W,j,Y){Y===!0?n.vertexAttribIPointer(T,I,O,W,j):n.vertexAttribPointer(T,I,O,z,W,j)}function y(T,I,O,z){E();let W=z.attributes,j=O.getAttributes(),Y=I.defaultAttributeValues;for(let ce in j){let X=j[ce];if(X.location>=0){let ve=W[ce];if(ve===void 0&&(ce==="instanceMatrix"&&T.instanceMatrix&&(ve=T.instanceMatrix),ce==="instanceColor"&&T.instanceColor&&(ve=T.instanceColor)),ve!==void 0){let we=ve.normalized,Be=ve.itemSize,nt=e.get(ve);if(nt===void 0)continue;let It=nt.buffer,J=nt.type,he=nt.bytesPerElement,Le=J===n.INT||J===n.UNSIGNED_INT||ve.gpuType===Ph;if(ve.isInterleavedBufferAttribute){let _e=ve.data,Ge=_e.stride,Ye=ve.offset;if(_e.isInstancedInterleavedBuffer){for(let it=0;it<X.locationSize;it++)f(X.location+it,_e.meshPerAttribute);T.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let it=0;it<X.locationSize;it++)m(X.location+it);n.bindBuffer(n.ARRAY_BUFFER,It);for(let it=0;it<X.locationSize;it++)v(X.location+it,Be/X.locationSize,J,we,Ge*he,(Ye+Be/X.locationSize*it)*he,Le)}else{if(ve.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)f(X.location+_e,ve.meshPerAttribute);T.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);n.bindBuffer(n.ARRAY_BUFFER,It);for(let _e=0;_e<X.locationSize;_e++)v(X.location+_e,Be/X.locationSize,J,we,Be*he,Be/X.locationSize*_e*he,Le)}}else if(Y!==void 0){let we=Y[ce];if(we!==void 0)switch(we.length){case 2:n.vertexAttrib2fv(X.location,we);break;case 3:n.vertexAttrib3fv(X.location,we);break;case 4:n.vertexAttrib4fv(X.location,we);break;default:n.vertexAttrib1fv(X.location,we)}}}}A()}function P(){x();for(let T in i){let I=i[T];for(let O in I){let z=I[O];for(let W in z)h(z[W].object),delete z[W];delete I[O]}delete i[T]}}function C(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let O in I){let z=I[O];for(let W in z)h(z[W].object),delete z[W];delete I[O]}delete i[T.id]}function R(T){for(let I in i){let O=i[I];if(O[T.id]===void 0)continue;let z=O[T.id];for(let W in z)h(z[W].object),delete z[W];delete O[T.id]}}function x(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:E,enableAttribute:m,disableUnusedAttributes:A}}function o2(n,e,t){let i;function s(c){i=c}function o(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,i,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let E=0;E<d;E++)g+=h[E]*u[E];t.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r2(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==ii&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let x=R===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==xi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ui&&!x)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:E,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:P,maxSamples:C}}function a2(n){let e=this,t=null,i=0,s=!1,o=!1,r=new wi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,E=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{let A=o?0:i,v=A*4,y=f.clippingState||null;l.value=y,y=h(g,u,v,p);for(let P=0;P!==v;++P)y[P]=t[P];f.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,g){let E=d!==null?d.length:0,m=null;if(E!==0){if(m=l.value,g!==!0||m===null){let f=p+E*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,y=p;v!==E;++v,y+=4)r.copy(d[v]).applyMatrix4(A,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}function l2(n){let e=new WeakMap;function t(r,a){return a===pc?r.mapping=po:a===mc&&(r.mapping=mo),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===pc||a===mc)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new $c(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var Ao=class extends Ma{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ao=4,Zd=[.125,.215,.35,.446,.526,.582],Ts=20,Yl=new Ao,$d=new ne,Zl=null,$l=0,Jl=0,Ql=!1,vs=(1+Math.sqrt(5))/2,to=1/vs,Jd=[new L(-vs,to,0),new L(vs,to,0),new L(-to,0,vs),new L(to,0,vs),new L(0,vs,-to),new L(0,vs,to),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zl,$l,Jl),this._renderer.xr.enabled=Ql,e.scissorTest=!1,Jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===po||e.mapping===mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Pn,format:ii,colorSpace:ss,depthBuffer:!1},s=Qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qd(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c2(o)),this._blurMaterial=h2(o,e,t)}return s}_compileMaterial(e){let t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,i,s){let a=new mn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor($d),h.toneMapping=pi,h.autoClear=!1;let p=new Qe({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new D(new gn,p),E=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,E=!0):(p.color.copy($d),E=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):A===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let v=this._cubeSize;Jr(s,A*v,f>2?v:0,v,v),h.setRenderTarget(s),E&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===po||e.mapping===mo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Jr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Yl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Jd[(s-o-1)%Jd.length];this._blur(e,o-1,o,r,a)}t.autoClear=i}_blur(e,t,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",o),this._halfBlur(r,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new D(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Ts-1),E=o/g,m=isFinite(o)?1+Math.floor(h*E):Ts;m>Ts&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);let f=[],A=0;for(let R=0;R<Ts;++R){let x=R/E,b=Math.exp(-x*x/2);f.push(b),R===0?A+=b:R<m&&(A+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/A;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let y=this._sizeLods[s],P=3*y*(s>v-ao?s-v+ao:0),C=4*(this._cubeSize-y);Jr(t,P,C,3*y,2*y),l.setRenderTarget(t),l.render(d,Yl)}};function c2(n){let e=[],t=[],i=[],s=n,o=n-ao+1+Zd.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let l=1/a;r>n-ao?l=Zd[r-n+ao-1]:r===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,E=3,m=2,f=1,A=new Float32Array(E*g*p),v=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,x=C>2?0:-1,b=[R,x,0,R+2/3,x,0,R+2/3,x+1,0,R,x,0,R+2/3,x+1,0,R,x+1,0];A.set(b,E*g*C),v.set(u,m*g*C);let T=[C,C,C,C,C,C];y.set(T,f*g*C)}let P=new qt;P.setAttribute("position",new tn(A,E)),P.setAttribute("uv",new tn(v,m)),P.setAttribute("faceIndex",new tn(y,f)),e.push(P),s>ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qd(n,e,t){let i=new hn(n,e,t);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function h2(n,e,t){let i=new Float32Array(Ts),s=new L(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Kd(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function jd(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Nh(){return`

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
	`}function d2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===pc||l===mc,h=l===po||l===mo;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new ba(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ba(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function u2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&$o("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function f2(n,e,t,i){let s={},o=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let E=u.morphAttributes[g];for(let m=0,f=E.length;m<f;m++)e.remove(E[m])}u.removeEventListener("dispose",r),delete s[u.id];let p=o.get(u);p&&(e.remove(p),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let E=p[g];for(let m=0,f=E.length;m<f;m++)e.update(E[m],n.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,E=0;if(p!==null){let A=p.array;E=p.version;for(let v=0,y=A.length;v<y;v+=3){let P=A[v+0],C=A[v+1],R=A[v+2];u.push(P,C,C,R,R,P)}}else if(g!==void 0){let A=g.array;E=g.version;for(let v=0,y=A.length/3-1;v<y;v+=3){let P=v+0,C=v+1,R=v+2;u.push(P,C,C,R,R,P)}}else return;let m=new(X0(u)?Ta:_a)(u,1);m.version=E;let f=o.get(d);f&&e.remove(f),o.set(d,m)}function h(d){let u=o.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function p2(n,e,t){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,p){n.drawElements(i,p,o,u*r),t.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,u*r,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(u,p,g,E){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],E[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,u,0,E,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*E[A];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function m2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function g2(n,e,t){let i=new WeakMap,s=new xt;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),E===!0&&(v=3);let y=a.attributes.position.count*v,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*P*4*d),R=new ya(C,y,P,d);R.type=ui,R.needsUpdate=!0;let x=v*4;for(let T=0;T<d;T++){let I=m[T],O=f[T],z=A[T],W=y*P*4*T;for(let j=0;j<I.count;j++){let Y=j*x;p===!0&&(s.fromBufferAttribute(I,j),C[W+Y+0]=s.x,C[W+Y+1]=s.y,C[W+Y+2]=s.z,C[W+Y+3]=0),g===!0&&(s.fromBufferAttribute(O,j),C[W+Y+4]=s.x,C[W+Y+5]=s.y,C[W+Y+6]=s.z,C[W+Y+7]=0),E===!0&&(s.fromBufferAttribute(z,j),C[W+Y+8]=s.x,C[W+Y+9]=s.y,C[W+Y+10]=s.z,C[W+Y+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new oe(y,P)},i.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let E=0;E<c.length;E++)p+=c[E];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function E2(n,e,t,i){let s=new WeakMap;function o(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var vo=class extends xn{constructor(e,t,i,s,o,r,a,l,c,h=co){if(h!==co&&h!==Eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===co&&(i=Pi),i===void 0&&h===Eo&&(i=go),super(null,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},J0=new xn,e0=new vo(1,1),Q0=new ya,K0=new Yc,j0=new Sa,t0=[],n0=[],i0=new Float32Array(16),s0=new Float32Array(9),o0=new Float32Array(4);function Ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=t0[s];if(o===void 0&&(o=new Float32Array(s),t0[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=n0[e];t===void 0&&(t=new Int32Array(e),n0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function y2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function v2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function T2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;o0.set(i),n.uniformMatrix2fv(this.addr,!1,o0),sn(t,i)}}function M2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;s0.set(i),n.uniformMatrix3fv(this.addr,!1,s0),sn(t,i)}}function S2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;i0.set(i),n.uniformMatrix4fv(this.addr,!1,i0),sn(t,i)}}function b2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function R2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function C2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function F2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function P2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function I2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function L2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(e0.compareFunction=q0,o=e0):o=J0,t.setTexture2D(e||o,s)}function D2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||K0,s)}function H2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||j0,s)}function B2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Q0,s)}function U2(n){switch(n){case 5126:return y2;case 35664:return A2;case 35665:return v2;case 35666:return _2;case 35674:return T2;case 35675:return M2;case 35676:return S2;case 5124:case 35670:return b2;case 35667:case 35671:return w2;case 35668:case 35672:return R2;case 35669:case 35673:return C2;case 5125:return F2;case 36294:return x2;case 36295:return P2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return H2;case 36289:case 36303:case 36311:case 36292:return B2}}function N2(n,e){n.uniform1fv(this.addr,e)}function O2(n,e){let t=Ro(e,this.size,2);n.uniform2fv(this.addr,t)}function z2(n,e){let t=Ro(e,this.size,3);n.uniform3fv(this.addr,t)}function k2(n,e){let t=Ro(e,this.size,4);n.uniform4fv(this.addr,t)}function G2(n,e){let t=Ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function V2(n,e){let t=Ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W2(n,e){let t=Ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function q2(n,e){n.uniform1iv(this.addr,e)}function X2(n,e){n.uniform2iv(this.addr,e)}function Y2(n,e){n.uniform3iv(this.addr,e)}function Z2(n,e){n.uniform4iv(this.addr,e)}function $2(n,e){n.uniform1uiv(this.addr,e)}function J2(n,e){n.uniform2uiv(this.addr,e)}function Q2(n,e){n.uniform3uiv(this.addr,e)}function K2(n,e){n.uniform4uiv(this.addr,e)}function j2(n,e,t){let i=this.cache,s=e.length,o=qa(t,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||J0,o[r])}function eg(n,e,t){let i=this.cache,s=e.length,o=qa(t,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||K0,o[r])}function tg(n,e,t){let i=this.cache,s=e.length,o=qa(t,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||j0,o[r])}function ng(n,e,t){let i=this.cache,s=e.length,o=qa(t,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Q0,o[r])}function ig(n){switch(n){case 5126:return N2;case 35664:return O2;case 35665:return z2;case 35666:return k2;case 35674:return G2;case 35675:return V2;case 35676:return W2;case 5124:case 35670:return q2;case 35667:case 35671:return X2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return $2;case 36294:return J2;case 36295:return Q2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}var Jc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=U2(t.type)}},Qc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function r0(n,e){n.seq.push(e),n.map[e.id]=e}function sg(n,e,t){let i=n.name,s=i.length;for(Kl.lastIndex=0;;){let o=Kl.exec(i),r=Kl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){r0(t,c===void 0?new Jc(a,n,e):new Qc(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Kc(a),r0(t,d)),t=d}}}var uo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);sg(o,r,this)}}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function a0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var og=37297,rg=0;function ag(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}var l0=new Je;function lg(n){pt._getMatrix(l0,pt.workingColorSpace,n);let e=`mat3( ${l0.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Wa:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function c0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ag(n.getShaderSource(e),r)}else return s}function cg(n,e){let t=lg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hg(n,e){let t;switch(e){case Uf:t="Linear";break;case Nf:t="Reinhard";break;case Of:t="Cineon";break;case zf:t="ACESFilmic";break;case Gf:t="AgX";break;case Vf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qr=new L;function dg(){pt.getLuminanceCoefficients(Qr);let n=Qr.x.toFixed(4),e=Qr.y.toFixed(4),t=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function fg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Jo(n){return n!==""}function h0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function d0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(n){return n.replace(mg,Eg)}var gg=new Map;function Eg(n,e){let t=tt[e];if(t===void 0){let i=gg.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jc(t)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(n){return n.replace(yg,Ag)}function Ag(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function f0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===I0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function _g(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case po:case mo:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case mo:e="ENVMAP_MODE_REFRACTION";break}return e}function Mg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case L0:e="ENVMAP_BLENDING_MULTIPLY";break;case Hf:e="ENVMAP_BLENDING_MIX";break;case Bf:e="ENVMAP_BLENDING_ADD";break}return e}function Sg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function bg(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=vg(t),c=_g(t),h=Tg(t),d=Mg(t),u=Sg(t),p=ug(t),g=fg(o),E=s.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jo).join(`
`),f.length>0&&(f+=`
`)):(m=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),f=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?tt.tonemapping_pars_fragment:"",t.toneMapping!==pi?hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,cg("linearToOutputTexel",t.outputColorSpace),dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),r=jc(r),r=h0(r,t),r=d0(r,t),a=jc(a),a=h0(a,t),a=d0(a,t),r=u0(r),a=u0(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=A+m+r,y=A+f+a,P=a0(s,s.VERTEX_SHADER,v),C=a0(s,s.FRAGMENT_SHADER,y);s.attachShader(E,P),s.attachShader(E,C),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function R(I){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(E).trim(),z=s.getShaderInfoLog(P).trim(),W=s.getShaderInfoLog(C).trim(),j=!0,Y=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,P,C);else{let ce=c0(s,P,"vertex"),X=c0(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ce+`
`+X)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||W==="")&&(Y=!1);Y&&(I.diagnostics={runnable:j,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(P),s.deleteShader(C),x=new uo(s,E),b=pg(s,E)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(E,og)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rg++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=P,this.fragmentShader=C,this}var wg=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new th(e),t.set(e,i)),i}},th=class{constructor(e){this.id=wg++,this.code=e,this.usedTimes=0}};function Rg(n,e,t,i,s,o,r){let a=new va,l=new eh,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,T,I,O,z){let W=O.fog,j=z.geometry,Y=b.isMeshStandardMaterial?O.environment:null,ce=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),X=ce&&ce.mapping===Va?ce.image.height:null,ve=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let we=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Be=we!==void 0?we.length:0,nt=0;j.morphAttributes.position!==void 0&&(nt=1),j.morphAttributes.normal!==void 0&&(nt=2),j.morphAttributes.color!==void 0&&(nt=3);let It,J,he,Le;if(ve){let Rt=ci[ve];It=Rt.vertexShader,J=Rt.fragmentShader}else It=b.vertexShader,J=b.fragmentShader,l.update(b),he=l.getVertexShaderID(b),Le=l.getFragmentShaderID(b);let _e=n.getRenderTarget(),Ge=n.state.buffers.depth.getReversed(),Ye=z.isInstancedMesh===!0,it=z.isBatchedMesh===!0,Vt=!!b.map,ut=!!b.matcap,Zt=!!ce,N=!!b.aoMap,Xn=!!b.lightMap,lt=!!b.bumpMap,ct=!!b.normalMap,Oe=!!b.displacementMap,Bt=!!b.emissiveMap,Ne=!!b.metalnessMap,F=!!b.roughnessMap,M=b.anisotropy>0,k=b.clearcoat>0,Q=b.dispersion>0,ee=b.iridescence>0,$=b.sheen>0,De=b.transmission>0,Te=M&&!!b.anisotropyMap,Re=k&&!!b.clearcoatMap,ft=k&&!!b.clearcoatNormalMap,re=k&&!!b.clearcoatRoughnessMap,Ce=ee&&!!b.iridescenceMap,ke=ee&&!!b.iridescenceThicknessMap,Ve=$&&!!b.sheenColorMap,Fe=$&&!!b.sheenRoughnessMap,ht=!!b.specularMap,et=!!b.specularColorMap,Lt=!!b.specularIntensityMap,H=De&&!!b.transmissionMap,Ae=De&&!!b.thicknessMap,q=!!b.gradientMap,K=!!b.alphaMap,be=b.alphaTest>0,Me=!!b.alphaHash,Ze=!!b.extensions,Yt=pi;b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let _n={shaderID:ve,shaderType:b.type,shaderName:b.name,vertexShader:It,fragmentShader:J,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:Le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:it,batchingColor:it&&z._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&z.instanceColor!==null,instancingMorph:Ye&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ss,alphaToCoverage:!!b.alphaToCoverage,map:Vt,matcap:ut,envMap:Zt,envMapMode:Zt&&ce.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:Xn,bumpMap:lt,normalMap:ct,displacementMap:u&&Oe,emissiveMap:Bt,normalMapObjectSpace:ct&&b.normalMapType===Xf,normalMapTangentSpace:ct&&b.normalMapType===W0,metalnessMap:Ne,roughnessMap:F,anisotropy:M,anisotropyMap:Te,clearcoat:k,clearcoatMap:Re,clearcoatNormalMap:ft,clearcoatRoughnessMap:re,dispersion:Q,iridescence:ee,iridescenceMap:Ce,iridescenceThicknessMap:ke,sheen:$,sheenColorMap:Ve,sheenRoughnessMap:Fe,specularMap:ht,specularColorMap:et,specularIntensityMap:Lt,transmission:De,transmissionMap:H,thicknessMap:Ae,gradientMap:q,opaque:b.transparent===!1&&b.blending===Qi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:be,alphaHash:Me,combine:b.combine,mapUv:Vt&&E(b.map.channel),aoMapUv:N&&E(b.aoMap.channel),lightMapUv:Xn&&E(b.lightMap.channel),bumpMapUv:lt&&E(b.bumpMap.channel),normalMapUv:ct&&E(b.normalMap.channel),displacementMapUv:Oe&&E(b.displacementMap.channel),emissiveMapUv:Bt&&E(b.emissiveMap.channel),metalnessMapUv:Ne&&E(b.metalnessMap.channel),roughnessMapUv:F&&E(b.roughnessMap.channel),anisotropyMapUv:Te&&E(b.anisotropyMap.channel),clearcoatMapUv:Re&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&E(b.sheenRoughnessMap.channel),specularMapUv:ht&&E(b.specularMap.channel),specularColorMapUv:et&&E(b.specularColorMap.channel),specularIntensityMapUv:Lt&&E(b.specularIntensityMap.channel),transmissionMapUv:H&&E(b.transmissionMap.channel),thicknessMapUv:Ae&&E(b.thicknessMap.channel),alphaMapUv:K&&E(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ct||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(Vt||K),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ge,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:nt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Vt&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===Ct,decodeVideoTextureEmissive:Bt&&b.emissiveMap.isVideoTexture===!0&&pt.getTransfer(b.emissiveMap.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===At,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ze&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&b.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function f(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)T.push(I),T.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(A(T,b),v(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function A(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function v(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let T=g[b.type],I;if(T){let O=ci[T];I=wo.clone(O.uniforms)}else I=b.uniforms;return I}function P(b,T){let I;for(let O=0,z=h.length;O<z;O++){let W=h[O];if(W.cacheKey===T){I=W,++I.usedTimes;break}}return I===void 0&&(I=new bg(n,T,b,o),h.push(I)),I}function C(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function x(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:P,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:x}}function Cg(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Fg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function p0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function m0(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d,u,p,g,E,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:E,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=E,f.group=m),e++,f}function a(d,u,p,g,E,m){let f=r(d,u,p,g,E,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,u,p,g,E,m){let f=r(d,u,p,g,E,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||Fg),i.length>1&&i.sort(u||p0),s.length>1&&s.sort(u||p0)}function h(){for(let d=e,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function xg(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new m0,n.set(i,[r])):s>=o.length?(r=new m0,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Pg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ne};break;case"SpotLight":t={position:new L,direction:new L,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":t={color:new ne,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Lg=0;function Dg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hg(n){let e=new Pg,t=Ig(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,o=new Pt,r=new Pt;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,E=0,m=0,f=0,A=0,v=0,y=0,P=0,C=0,R=0;c.sort(Dg);for(let b=0,T=c.length;b<T;b++){let I=c[b],O=I.color,z=I.intensity,W=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*z,d+=O.g*z,u+=O.b*z;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(I.sh.coefficients[Y],z);R++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ce=I.shadow,X=t.get(I);X.shadowIntensity=ce.intensity,X.shadowBias=ce.bias,X.shadowNormalBias=ce.normalBias,X.shadowRadius=ce.radius,X.shadowMapSize=ce.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=I.shadow.matrix,A++}i.directional[p]=Y,p++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(O).multiplyScalar(z),Y.distance=W,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,i.spot[E]=Y;let ce=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,ce.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[E]=ce.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=ce.intensity,X.shadowBias=ce.bias,X.shadowNormalBias=ce.normalBias,X.shadowRadius=ce.radius,X.shadowMapSize=ce.mapSize,i.spotShadow[E]=X,i.spotShadowMap[E]=j,y++}E++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(O).multiplyScalar(z),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=Y,m++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let ce=I.shadow,X=t.get(I);X.shadowIntensity=ce.intensity,X.shadowBias=ce.bias,X.shadowNormalBias=ce.normalBias,X.shadowRadius=ce.radius,X.shadowMapSize=ce.mapSize,X.shadowCameraNear=ce.camera.near,X.shadowCameraFar=ce.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=I.shadow.matrix,v++}i.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(z),Y.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[f]=Y,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let x=i.hash;(x.directionalLength!==p||x.pointLength!==g||x.spotLength!==E||x.rectAreaLength!==m||x.hemiLength!==f||x.numDirectionalShadows!==A||x.numPointShadows!==v||x.numSpotShadows!==y||x.numSpotMaps!==P||x.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=E,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+P-C,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,x.directionalLength=p,x.pointLength=g,x.spotLength=E,x.rectAreaLength=m,x.hemiLength=f,x.numDirectionalShadows=A,x.numPointShadows=v,x.numSpotShadows=y,x.numSpotMaps=P,x.numLightProbes=R,i.version=Lg++)}function l(c,h){let d=0,u=0,p=0,g=0,E=0,m=h.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let v=c[f];if(v.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=i.hemi[E];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),E++}}}return{setup:a,setupView:l,state:i}}function g0(n){let e=new Hg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function r(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Bg(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new g0(n),e.set(s,[a])):o>=r.length?(a=new g0(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ns=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nh=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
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
}`;function Og(n,e,t){let i=new nr,s=new oe,o=new oe,r=new xt,a=new ns({depthPacking:bo}),l=new nh,c={},h=t.maxTextureSize,d={[Ki]:cn,[cn]:Ki,[At]:At},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Ug,fragmentShader:Ng}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new D(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I0;let f=this.type;this.render=function(C,R,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(fi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=f!==bi&&this.type===bi,W=f===bi&&this.type!==bi;for(let j=0,Y=C.length;j<Y;j++){let ce=C[j],X=ce.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ve=X.getFrameExtents();if(s.multiply(ve),o.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/ve.x),s.x=o.x*ve.x,X.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/ve.y),s.y=o.y*ve.y,X.mapSize.y=o.y)),X.map===null||z===!0||W===!0){let Be=this.type!==bi?{minFilter:kn,magFilter:kn}:{};X.map!==null&&X.map.dispose(),X.map=new hn(s.x,s.y,Be),X.map.texture.name=ce.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let we=X.getViewportCount();for(let Be=0;Be<we;Be++){let nt=X.getViewport(Be);r.set(o.x*nt.x,o.y*nt.y,o.x*nt.z,o.y*nt.w),O.viewport(r),X.updateMatrices(ce,Be),i=X.getFrustum(),y(R,x,X.camera,ce,this.type)}X.isPointLightShadow!==!0&&this.type===bi&&A(X,x),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,T,I)};function A(C,R){let x=e.update(E);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new hn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,x,u,E,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,x,p,E,null)}function v(C,R,x,b){let T=null,I=x.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)T=I;else if(T=x.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=T.uuid,z=R.uuid,W=c[O];W===void 0&&(W={},c[O]=W);let j=W[z];j===void 0&&(j=T.clone(),W[z]=j,R.addEventListener("dispose",P)),T=j}if(T.visible=R.visible,T.wireframe=R.wireframe,b===bi?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:d[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=n.properties.get(T);O.light=x}return T}function y(C,R,x,b,T){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===bi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,C.matrixWorld);let z=e.update(C),W=C.material;if(Array.isArray(W)){let j=z.groups;for(let Y=0,ce=j.length;Y<ce;Y++){let X=j[Y],ve=W[X.materialIndex];if(ve&&ve.visible){let we=v(C,ve,b,T);C.onBeforeShadow(n,C,R,x,z,we,X),n.renderBufferDirect(x,null,z,we,C,X),C.onAfterShadow(n,C,R,x,z,we,X)}}}else if(W.visible){let j=v(C,W,b,T);C.onBeforeShadow(n,C,R,x,z,j,null),n.renderBufferDirect(x,null,z,j,C,null),C.onAfterShadow(n,C,R,x,z,j,null)}}let O=C.children;for(let z=0,W=O.length;z<W;z++)y(O[z],R,x,b,T)}function P(C){C.target.removeEventListener("dispose",P);for(let x in c){let b=c[x],T=C.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}var zg={[ac]:lc,[cc]:uc,[hc]:fc,[fo]:dc,[lc]:ac,[uc]:cc,[fc]:hc,[dc]:fo};function kg(n,e){function t(){let H=!1,Ae=new xt,q=null,K=new xt(0,0,0,0);return{setMask:function(be){q!==be&&!H&&(n.colorMask(be,be,be,be),q=be)},setLocked:function(be){H=be},setClear:function(be,Me,Ze,Yt,_n){_n===!0&&(be*=Yt,Me*=Yt,Ze*=Yt),Ae.set(be,Me,Ze,Yt),K.equals(Ae)===!1&&(n.clearColor(be,Me,Ze,Yt),K.copy(Ae))},reset:function(){H=!1,q=null,K.set(-1,0,0,0)}}}function i(){let H=!1,Ae=!1,q=null,K=null,be=null;return{setReversed:function(Me){if(Ae!==Me){let Ze=e.get("EXT_clip_control");Ae?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let Yt=be;be=null,this.setClear(Yt)}Ae=Me},getReversed:function(){return Ae},setTest:function(Me){Me?_e(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(Me){q!==Me&&!H&&(n.depthMask(Me),q=Me)},setFunc:function(Me){if(Ae&&(Me=zg[Me]),K!==Me){switch(Me){case ac:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=Me}},setLocked:function(Me){H=Me},setClear:function(Me){be!==Me&&(Ae&&(Me=1-Me),n.clearDepth(Me),be=Me)},reset:function(){H=!1,q=null,K=null,be=null,Ae=!1}}}function s(){let H=!1,Ae=null,q=null,K=null,be=null,Me=null,Ze=null,Yt=null,_n=null;return{setTest:function(Rt){H||(Rt?_e(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Rt){Ae!==Rt&&!H&&(n.stencilMask(Rt),Ae=Rt)},setFunc:function(Rt,Kn,yi){(q!==Rt||K!==Kn||be!==yi)&&(n.stencilFunc(Rt,Kn,yi),q=Rt,K=Kn,be=yi)},setOp:function(Rt,Kn,yi){(Me!==Rt||Ze!==Kn||Yt!==yi)&&(n.stencilOp(Rt,Kn,yi),Me=Rt,Ze=Kn,Yt=yi)},setLocked:function(Rt){H=Rt},setClear:function(Rt){_n!==Rt&&(n.clearStencil(Rt),_n=Rt)},reset:function(){H=!1,Ae=null,q=null,K=null,be=null,Me=null,Ze=null,Yt=null,_n=null}}}let o=new t,r=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,E=!1,m=null,f=null,A=null,v=null,y=null,P=null,C=null,R=new ne(0,0,0),x=0,b=!1,T=null,I=null,O=null,z=null,W=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ce=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=ce>=1):X.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=ce>=2);let ve=null,we={},Be=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),It=new xt().fromArray(Be),J=new xt().fromArray(nt);function he(H,Ae,q,K){let be=new Uint8Array(4),Me=n.createTexture();n.bindTexture(H,Me),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<q;Ze++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(Ae+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Me}let Le={};Le[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),r.setFunc(fo),lt(!1),ct(vd),_e(n.CULL_FACE),N(fi);function _e(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Ge(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Ye(H,Ae){return d[H]!==Ae?(n.bindFramebuffer(H,Ae),d[H]=Ae,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ae),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function it(H,Ae){let q=p,K=!1;if(H){q=u.get(Ae),q===void 0&&(q=[],u.set(Ae,q));let be=H.textures;if(q.length!==be.length||q[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ze=be.length;Me<Ze;Me++)q[Me]=n.COLOR_ATTACHMENT0+Me;q.length=be.length,K=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,K=!0);K&&n.drawBuffers(q)}function Vt(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let ut={[_s]:n.FUNC_ADD,[yf]:n.FUNC_SUBTRACT,[Af]:n.FUNC_REVERSE_SUBTRACT};ut[vf]=n.MIN,ut[_f]=n.MAX;let Zt={[Tf]:n.ZERO,[Mf]:n.ONE,[Sf]:n.SRC_COLOR,[oc]:n.SRC_ALPHA,[xf]:n.SRC_ALPHA_SATURATE,[Cf]:n.DST_COLOR,[wf]:n.DST_ALPHA,[bf]:n.ONE_MINUS_SRC_COLOR,[rc]:n.ONE_MINUS_SRC_ALPHA,[Ff]:n.ONE_MINUS_DST_COLOR,[Rf]:n.ONE_MINUS_DST_ALPHA,[Pf]:n.CONSTANT_COLOR,[If]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[Df]:n.ONE_MINUS_CONSTANT_ALPHA};function N(H,Ae,q,K,be,Me,Ze,Yt,_n,Rt){if(H===fi){E===!0&&(Ge(n.BLEND),E=!1);return}if(E===!1&&(_e(n.BLEND),E=!0),H!==Ef){if(H!==m||Rt!==b){if((f!==_s||y!==_s)&&(n.blendEquation(n.FUNC_ADD),f=_s,y=_s),Rt)switch(H){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fn:n.blendFunc(n.ONE,n.ONE);break;case _d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Td:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case _d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Td:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,v=null,P=null,C=null,R.set(0,0,0),x=0,m=H,b=Rt}return}be=be||Ae,Me=Me||q,Ze=Ze||K,(Ae!==f||be!==y)&&(n.blendEquationSeparate(ut[Ae],ut[be]),f=Ae,y=be),(q!==A||K!==v||Me!==P||Ze!==C)&&(n.blendFuncSeparate(Zt[q],Zt[K],Zt[Me],Zt[Ze]),A=q,v=K,P=Me,C=Ze),(Yt.equals(R)===!1||_n!==x)&&(n.blendColor(Yt.r,Yt.g,Yt.b,_n),R.copy(Yt),x=_n),m=H,b=!1}function Xn(H,Ae){H.side===At?Ge(n.CULL_FACE):_e(n.CULL_FACE);let q=H.side===cn;Ae&&(q=!q),lt(q),H.blending===Qi&&H.transparent===!1?N(fi):N(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);let K=H.stencilWrite;a.setTest(K),K&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Bt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(H){T!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),T=H)}function ct(H){H!==mf?(_e(n.CULL_FACE),H!==I&&(H===vd?n.cullFace(n.BACK):H===gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),I=H}function Oe(H){H!==O&&(Y&&n.lineWidth(H),O=H)}function Bt(H,Ae,q){H?(_e(n.POLYGON_OFFSET_FILL),(z!==Ae||W!==q)&&(n.polygonOffset(Ae,q),z=Ae,W=q)):Ge(n.POLYGON_OFFSET_FILL)}function Ne(H){H?_e(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function F(H){H===void 0&&(H=n.TEXTURE0+j-1),ve!==H&&(n.activeTexture(H),ve=H)}function M(H,Ae,q){q===void 0&&(ve===null?q=n.TEXTURE0+j-1:q=ve);let K=we[q];K===void 0&&(K={type:void 0,texture:void 0},we[q]=K),(K.type!==H||K.texture!==Ae)&&(ve!==q&&(n.activeTexture(q),ve=q),n.bindTexture(H,Ae||Le[H]),K.type=H,K.texture=Ae)}function k(){let H=we[ve];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(H){It.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),It.copy(H))}function Fe(H){J.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function ht(H,Ae){let q=c.get(Ae);q===void 0&&(q=new WeakMap,c.set(Ae,q));let K=q.get(H);K===void 0&&(K=n.getUniformBlockIndex(Ae,H.name),q.set(H,K))}function et(H,Ae){let K=c.get(Ae).get(H);l.get(Ae)!==K&&(n.uniformBlockBinding(Ae,K,H.__bindingPointIndex),l.set(Ae,K))}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ve=null,we={},d={},u=new WeakMap,p=[],g=null,E=!1,m=null,f=null,A=null,v=null,y=null,P=null,C=null,R=new ne(0,0,0),x=0,b=!1,T=null,I=null,O=null,z=null,W=null,It.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:_e,disable:Ge,bindFramebuffer:Ye,drawBuffers:it,useProgram:Vt,setBlending:N,setMaterial:Xn,setFlipSided:lt,setCullFace:ct,setLineWidth:Oe,setPolygonOffset:Bt,setScissorTest:Ne,activeTexture:F,bindTexture:M,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:ee,texImage2D:Ce,texImage3D:ke,updateUBOMapping:ht,uniformBlockBinding:et,texStorage2D:ft,texStorage3D:re,texSubImage2D:$,texSubImage3D:De,compressedTexSubImage2D:Te,compressedTexSubImage3D:Re,scissor:Ve,viewport:Fe,reset:Lt}}function E0(n,e,t,i){let s=Gg(i);switch(t){case N0:return n*e;case z0:return n*e;case k0:return n*e*2;case Dh:return n*e/s.components*s.byteLength;case Hh:return n*e/s.components*s.byteLength;case G0:return n*e*2/s.components*s.byteLength;case Bh:return n*e*2/s.components*s.byteLength;case O0:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case Uh:return n*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:case vc:return Math.max(n,16)*Math.max(e,8)/4;case Ec:case Ac:return Math.max(n,8)*Math.max(e,8)/2;case _c:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ua:case Nc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case V0:case zc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gg(n){switch(n){case xi:case H0:return{byteLength:1,components:1};case tr:case B0:case Pn:return{byteLength:2,components:1};case Ih:case Lh:return{byteLength:2,components:4};case Pi:case Ph:case ui:return{byteLength:4,components:1};case U0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Vg(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,M){return p?new OffscreenCanvas(F,M):ga("canvas")}function E(F,M,k){let Q=1,ee=Ne(F);if((ee.width>k||ee.height>k)&&(Q=k/Math.max(ee.width,ee.height)),Q<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let $=Math.floor(Q*ee.width),De=Math.floor(Q*ee.height);d===void 0&&(d=g($,De));let Te=M?g($,De):d;return Te.width=$,Te.height=De,Te.getContext("2d").drawImage(F,0,0,$,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+De+")."),Te}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),F;return F}function m(F){return F.generateMipmaps}function f(F){n.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,M,k,Q,ee=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let $=M;if(M===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),M===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),M===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),M===n.RGBA){let De=ee?Wa:pt.getTransfer(Q);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=De===Ct?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(F,M){let k;return F?M===null||M===Pi||M===go?k=n.DEPTH24_STENCIL8:M===ui?k=n.DEPTH32F_STENCIL8:M===tr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pi||M===go?k=n.DEPTH_COMPONENT24:M===ui?k=n.DEPTH_COMPONENT32F:M===tr&&(k=n.DEPTH_COMPONENT16),k}function P(F,M){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==kn&&F.minFilter!==di?Math.log2(Math.max(M.width,M.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?M.mipmaps.length:1}function C(F){let M=F.target;M.removeEventListener("dispose",C),x(M),M.isVideoTexture&&h.delete(M)}function R(F){let M=F.target;M.removeEventListener("dispose",R),T(M)}function x(F){let M=i.get(F);if(M.__webglInit===void 0)return;let k=F.source,Q=u.get(k);if(Q){let ee=Q[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(F),Object.keys(Q).length===0&&u.delete(k)}i.remove(F)}function b(F){let M=i.get(F);n.deleteTexture(M.__webglTexture);let k=F.source,Q=u.get(k);delete Q[M.__cacheKey],r.memory.textures--}function T(F){let M=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ee=0;ee<M.__webglFramebuffer[Q].length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[Q][ee]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=F.textures;for(let Q=0,ee=k.length;Q<ee;Q++){let $=i.get(k[Q]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(k[Q])}i.remove(F)}let I=0;function O(){I=0}function z(){let F=I;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),I+=1,F}function W(F){let M=[];return M.push(F.wrapS),M.push(F.wrapT),M.push(F.wrapR||0),M.push(F.magFilter),M.push(F.minFilter),M.push(F.anisotropy),M.push(F.internalFormat),M.push(F.format),M.push(F.type),M.push(F.generateMipmaps),M.push(F.premultiplyAlpha),M.push(F.flipY),M.push(F.unpackAlignment),M.push(F.colorSpace),M.join()}function j(F,M){let k=i.get(F);if(F.isVideoTexture&&Oe(F),F.isRenderTargetTexture===!1&&F.version>0&&k.__version!==F.version){let Q=F.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,F,M);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Y(F,M){let k=i.get(F);if(F.version>0&&k.__version!==F.version){J(k,F,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function ce(F,M){let k=i.get(F);if(F.version>0&&k.__version!==F.version){J(k,F,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function X(F,M){let k=i.get(F);if(F.version>0&&k.__version!==F.version){he(k,F,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let ve={[$t]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},we={[kn]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Ml]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},Be={[Yf]:n.NEVER,[jf]:n.ALWAYS,[Zf]:n.LESS,[q0]:n.LEQUAL,[$f]:n.EQUAL,[Kf]:n.GEQUAL,[Jf]:n.GREATER,[Qf]:n.NOTEQUAL};function nt(F,M){if(M.type===ui&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===di||M.magFilter===Ml||M.magFilter===Pr||M.magFilter===Ss||M.minFilter===di||M.minFilter===Ml||M.minFilter===Pr||M.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,ve[M.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,ve[M.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,ve[M.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,we[M.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,we[M.minFilter]),M.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===kn||M.minFilter!==Pr&&M.minFilter!==Ss||M.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function It(F,M){let k=!1;F.__webglInit===void 0&&(F.__webglInit=!0,M.addEventListener("dispose",C));let Q=M.source,ee=u.get(Q);ee===void 0&&(ee={},u.set(Q,ee));let $=W(M);if($!==F.__cacheKey){ee[$]===void 0&&(ee[$]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,k=!0),ee[$].usedTimes++;let De=ee[F.__cacheKey];De!==void 0&&(ee[F.__cacheKey].usedTimes--,De.usedTimes===0&&b(M)),F.__cacheKey=$,F.__webglTexture=ee[$].texture}return k}function J(F,M,k){let Q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=n.TEXTURE_3D);let ee=It(F,M),$=M.source;t.bindTexture(Q,F.__webglTexture,n.TEXTURE0+k);let De=i.get($);if($.version!==De.__version||ee===!0){t.activeTexture(n.TEXTURE0+k);let Te=pt.getPrimaries(pt.workingColorSpace),Re=M.colorSpace===$i?null:pt.getPrimaries(M.colorSpace),ft=M.colorSpace===$i||Te===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let re=E(M.image,!1,s.maxTextureSize);re=Bt(M,re);let Ce=o.convert(M.format,M.colorSpace),ke=o.convert(M.type),Ve=v(M.internalFormat,Ce,ke,M.colorSpace,M.isVideoTexture);nt(Q,M);let Fe,ht=M.mipmaps,et=M.isVideoTexture!==!0,Lt=De.__version===void 0||ee===!0,H=$.dataReady,Ae=P(M,re);if(M.isDepthTexture)Ve=y(M.format===Eo,M.type),Lt&&(et?t.texStorage2D(n.TEXTURE_2D,1,Ve,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ve,re.width,re.height,0,Ce,ke,null));else if(M.isDataTexture)if(ht.length>0){et&&Lt&&t.texStorage2D(n.TEXTURE_2D,Ae,Ve,ht[0].width,ht[0].height);for(let q=0,K=ht.length;q<K;q++)Fe=ht[q],et?H&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Fe.width,Fe.height,Ce,ke,Fe.data):t.texImage2D(n.TEXTURE_2D,q,Ve,Fe.width,Fe.height,0,Ce,ke,Fe.data);M.generateMipmaps=!1}else et?(Lt&&t.texStorage2D(n.TEXTURE_2D,Ae,Ve,re.width,re.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Ce,ke,re.data)):t.texImage2D(n.TEXTURE_2D,0,Ve,re.width,re.height,0,Ce,ke,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){et&&Lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ve,ht[0].width,ht[0].height,re.depth);for(let q=0,K=ht.length;q<K;q++)if(Fe=ht[q],M.format!==ii)if(Ce!==null)if(et){if(H)if(M.layerUpdates.size>0){let be=E0(Fe.width,Fe.height,M.format,M.type);for(let Me of M.layerUpdates){let Ze=Fe.data.subarray(Me*be/Fe.data.BYTES_PER_ELEMENT,(Me+1)*be/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Me,Fe.width,Fe.height,1,Ce,Ze)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Fe.width,Fe.height,re.depth,Ce,Fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Ve,Fe.width,Fe.height,re.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Fe.width,Fe.height,re.depth,Ce,ke,Fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,Ve,Fe.width,Fe.height,re.depth,0,Ce,ke,Fe.data)}else{et&&Lt&&t.texStorage2D(n.TEXTURE_2D,Ae,Ve,ht[0].width,ht[0].height);for(let q=0,K=ht.length;q<K;q++)Fe=ht[q],M.format!==ii?Ce!==null?et?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Fe.width,Fe.height,Ce,Fe.data):t.compressedTexImage2D(n.TEXTURE_2D,q,Ve,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?H&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Fe.width,Fe.height,Ce,ke,Fe.data):t.texImage2D(n.TEXTURE_2D,q,Ve,Fe.width,Fe.height,0,Ce,ke,Fe.data)}else if(M.isDataArrayTexture)if(et){if(Lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ve,re.width,re.height,re.depth),H)if(M.layerUpdates.size>0){let q=E0(re.width,re.height,M.format,M.type);for(let K of M.layerUpdates){let be=re.data.subarray(K*q/re.data.BYTES_PER_ELEMENT,(K+1)*q/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,re.width,re.height,1,Ce,ke,be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ce,ke,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,re.width,re.height,re.depth,0,Ce,ke,re.data);else if(M.isData3DTexture)et?(Lt&&t.texStorage3D(n.TEXTURE_3D,Ae,Ve,re.width,re.height,re.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ce,ke,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,re.width,re.height,re.depth,0,Ce,ke,re.data);else if(M.isFramebufferTexture){if(Lt)if(et)t.texStorage2D(n.TEXTURE_2D,Ae,Ve,re.width,re.height);else{let q=re.width,K=re.height;for(let be=0;be<Ae;be++)t.texImage2D(n.TEXTURE_2D,be,Ve,q,K,0,Ce,ke,null),q>>=1,K>>=1}}else if(ht.length>0){if(et&&Lt){let q=Ne(ht[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ve,q.width,q.height)}for(let q=0,K=ht.length;q<K;q++)Fe=ht[q],et?H&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ce,ke,Fe):t.texImage2D(n.TEXTURE_2D,q,Ve,Ce,ke,Fe);M.generateMipmaps=!1}else if(et){if(Lt){let q=Ne(re);t.texStorage2D(n.TEXTURE_2D,Ae,Ve,q.width,q.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,ke,re)}else t.texImage2D(n.TEXTURE_2D,0,Ve,Ce,ke,re);m(M)&&f(Q),De.__version=$.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version}function he(F,M,k){if(M.image.length!==6)return;let Q=It(F,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+k);let $=i.get(ee);if(ee.version!==$.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);let De=pt.getPrimaries(pt.workingColorSpace),Te=M.colorSpace===$i?null:pt.getPrimaries(M.colorSpace),Re=M.colorSpace===$i||De===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ft=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,Ce=[];for(let K=0;K<6;K++)!ft&&!re?Ce[K]=E(M.image[K],!0,s.maxCubemapSize):Ce[K]=re?M.image[K].image:M.image[K],Ce[K]=Bt(M,Ce[K]);let ke=Ce[0],Ve=o.convert(M.format,M.colorSpace),Fe=o.convert(M.type),ht=v(M.internalFormat,Ve,Fe,M.colorSpace),et=M.isVideoTexture!==!0,Lt=$.__version===void 0||Q===!0,H=ee.dataReady,Ae=P(M,ke);nt(n.TEXTURE_CUBE_MAP,M);let q;if(ft){et&&Lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ht,ke.width,ke.height);for(let K=0;K<6;K++){q=Ce[K].mipmaps;for(let be=0;be<q.length;be++){let Me=q[be];M.format!==ii?Ve!==null?et?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Me.width,Me.height,Ve,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,ht,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Me.width,Me.height,Ve,Fe,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,ht,Me.width,Me.height,0,Ve,Fe,Me.data)}}}else{if(q=M.mipmaps,et&&Lt){q.length>0&&Ae++;let K=Ne(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ht,K.width,K.height)}for(let K=0;K<6;K++)if(re){et?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ce[K].width,Ce[K].height,Ve,Fe,Ce[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ht,Ce[K].width,Ce[K].height,0,Ve,Fe,Ce[K].data);for(let be=0;be<q.length;be++){let Ze=q[be].image[K].image;et?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,Ze.width,Ze.height,Ve,Fe,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,ht,Ze.width,Ze.height,0,Ve,Fe,Ze.data)}}else{et?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ve,Fe,Ce[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ht,Ve,Fe,Ce[K]);for(let be=0;be<q.length;be++){let Me=q[be];et?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,Ve,Fe,Me.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,ht,Ve,Fe,Me.image[K])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),$.__version=ee.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version}function Le(F,M,k,Q,ee,$){let De=o.convert(k.format,k.colorSpace),Te=o.convert(k.type),Re=v(k.internalFormat,De,Te,k.colorSpace),ft=i.get(M),re=i.get(k);if(re.__renderTarget=M,!ft.__hasExternalTextures){let Ce=Math.max(1,M.width>>$),ke=Math.max(1,M.height>>$);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,Re,Ce,ke,M.depth,0,De,Te,null):t.texImage2D(ee,$,Re,Ce,ke,0,De,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ct(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ee,re.__webglTexture,0,lt(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ee,re.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(F,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,F),M.depthBuffer){let Q=M.depthTexture,ee=Q&&Q.isDepthTexture?Q.type:null,$=y(M.stencilBuffer,ee),De=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=lt(M);ct(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,$,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,F)}else{let Q=M.textures;for(let ee=0;ee<Q.length;ee++){let $=Q[ee],De=o.convert($.format,$.colorSpace),Te=o.convert($.type),Re=v($.internalFormat,De,Te,$.colorSpace),ft=lt(M);k&&ct(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Re,M.width,M.height):ct(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(F,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);let ee=Q.__webglTexture,$=lt(M);if(M.depthTexture.format===co)ct(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(M.depthTexture.format===Eo)ct(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ye(F){let M=i.get(F),k=F.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==F.depthTexture){let Q=F.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",ee)};Q.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Q}if(F.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ge(M.__webglFramebuffer,F)}else if(k){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=n.createRenderbuffer(),_e(M.__webglDepthbuffer[Q],F,!1);else{let ee=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),_e(M.__webglDepthbuffer,F,!1);else{let Q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(F,M,k){let Q=i.get(F);M!==void 0&&Le(Q.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ye(F)}function Vt(F){let M=F.texture,k=i.get(F),Q=i.get(M);F.addEventListener("dispose",R);let ee=F.textures,$=F.isWebGLCubeRenderTarget===!0,De=ee.length>1;if(De||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=M.version,r.memory.textures++),$){k.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[Te]=[];for(let Re=0;Re<M.mipmaps.length;Re++)k.__webglFramebuffer[Te][Re]=n.createFramebuffer()}else k.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Te=0;Te<M.mipmaps.length;Te++)k.__webglFramebuffer[Te]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(De)for(let Te=0,Re=ee.length;Te<Re;Te++){let ft=i.get(ee[Te]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),r.memory.textures++)}if(F.samples>0&&ct(F)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Te=0;Te<ee.length;Te++){let Re=ee[Te];k.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Te]);let ft=o.convert(Re.format,Re.colorSpace),re=o.convert(Re.type),Ce=v(Re.internalFormat,ft,re,Re.colorSpace,F.isXRRenderTarget===!0),ke=lt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Ce,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,k.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(k.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),nt(n.TEXTURE_CUBE_MAP,M);for(let Te=0;Te<6;Te++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Le(k.__webglFramebuffer[Te][Re],F,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Re);else Le(k.__webglFramebuffer[Te],F,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Te=0,Re=ee.length;Te<Re;Te++){let ft=ee[Te],re=i.get(ft);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),nt(n.TEXTURE_2D,ft),Le(k.__webglFramebuffer,F,ft,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,0),m(ft)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Te=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,Q.__webglTexture),nt(Te,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Le(k.__webglFramebuffer[Re],F,M,n.COLOR_ATTACHMENT0,Te,Re);else Le(k.__webglFramebuffer,F,M,n.COLOR_ATTACHMENT0,Te,0);m(M)&&f(Te),t.unbindTexture()}F.depthBuffer&&Ye(F)}function ut(F){let M=F.textures;for(let k=0,Q=M.length;k<Q;k++){let ee=M[k];if(m(ee)){let $=A(F),De=i.get(ee).__webglTexture;t.bindTexture($,De),f($),t.unbindTexture()}}}let Zt=[],N=[];function Xn(F){if(F.samples>0){if(ct(F)===!1){let M=F.textures,k=F.width,Q=F.height,ee=n.COLOR_BUFFER_BIT,$=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(F),Te=M.length>1;if(Te)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let ft=i.get(M[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,k,Q,0,0,k,Q,ee,n.NEAREST),l===!0&&(Zt.length=0,N.length=0,Zt.push(n.COLOR_ATTACHMENT0+Re),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Zt.push($),N.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let ft=i.get(M[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,ft,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let M=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function lt(F){return Math.min(s.maxSamples,F.samples)}function ct(F){let M=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(F){let M=r.render.frame;h.get(F)!==M&&(h.set(F,M),F.update())}function Bt(F,M){let k=F.colorSpace,Q=F.format,ee=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||k!==ss&&k!==$i&&(pt.getTransfer(k)===Ct?(Q!==ii||ee!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Ne(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=ce,this.setTextureCube=X,this.rebindTextures=it,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Xn,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ct}function Wg(n,e){function t(i,s=$i){let o,r=pt.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===U0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===H0)return n.BYTE;if(i===B0)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===Ph)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===N0)return n.ALPHA;if(i===O0)return n.RGB;if(i===ii)return n.RGBA;if(i===z0)return n.LUMINANCE;if(i===k0)return n.LUMINANCE_ALPHA;if(i===co)return n.DEPTH_COMPONENT;if(i===Eo)return n.DEPTH_STENCIL;if(i===Dh)return n.RED;if(i===Hh)return n.RED_INTEGER;if(i===G0)return n.RG;if(i===Bh)return n.RG_INTEGER;if(i===Uh)return n.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===da)if(r===Ct)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===la)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===la)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===yc||i===Ac||i===vc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ec)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===Tc||i===Mc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===_c||i===Tc)return r===Ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Mc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sc||i===bc||i===wc||i===Rc||i===Cc||i===Fc||i===xc||i===Pc||i===Ic||i===Lc||i===Dc||i===Hc||i===Bc||i===Uc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Sc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ua||i===Nc||i===Oc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===ua)return r===Ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===V0||i===zc||i===kc||i===Gc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===ua)return o.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ih=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ie=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let E of e.hand.values()){let m=t.getJointPose(E,i),f=this._getHandJoint(c,E);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new xn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:Xg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new fe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends ji{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,E=new sh,m=t.getContextAttributes(),f=null,A=null,v=[],y=[],P=new oe,C=null,R=new mn;R.viewport=new xt;let x=new mn;x.viewport=new xt;let b=[R,x],T=new ih,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=v[J];return he===void 0&&(he=new Qo,v[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=v[J];return he===void 0&&(he=new Qo,v[J]=he),he.getGripSpace()},this.getHand=function(J){let he=v[J];return he===void 0&&(he=new Qo,v[J]=he),he.getHandSpace()};function z(J){let he=y.indexOf(J.inputSource);if(he===-1)return;let Le=v[he];Le!==void 0&&(Le.update(J.inputSource,J.frame,c||r),Le.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let J=0;J<v.length;J++){let he=y[J];he!==null&&(y[J]=null,v[J].disconnect(he))}I=null,O=null,E.reset(),e.setRenderTarget(f),p=null,u=null,d=null,s=null,A=null,It.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new hn(p.framebufferWidth,p.framebufferHeight,{format:ii,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let he=null,Le=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=m.stencil?Eo:co,Le=m.stencil?go:Pi);let Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:o};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new hn(u.textureWidth,u.textureHeight,{format:ii,type:xi,depthTexture:new vo(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function j(J){for(let he=0;he<J.removed.length;he++){let Le=J.removed[he],_e=y.indexOf(Le);_e>=0&&(y[_e]=null,v[_e].disconnect(Le))}for(let he=0;he<J.added.length;he++){let Le=J.added[he],_e=y.indexOf(Le);if(_e===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=y.length){y.push(Le),_e=Ye;break}else if(y[Ye]===null){y[Ye]=Le,_e=Ye;break}if(_e===-1)break}let Ge=v[_e];Ge&&Ge.connect(Le)}}let Y=new L,ce=new L;function X(J,he,Le){Y.setFromMatrixPosition(he.matrixWorld),ce.setFromMatrixPosition(Le.matrixWorld);let _e=Y.distanceTo(ce),Ge=he.projectionMatrix.elements,Ye=Le.projectionMatrix.elements,it=Ge[14]/(Ge[10]-1),Vt=Ge[14]/(Ge[10]+1),ut=(Ge[9]+1)/Ge[5],Zt=(Ge[9]-1)/Ge[5],N=(Ge[8]-1)/Ge[0],Xn=(Ye[8]+1)/Ye[0],lt=it*N,ct=it*Xn,Oe=_e/(-N+Xn),Bt=Oe*-N;if(he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Bt),J.translateZ(Oe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ge[10]===-1)J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let Ne=it+Oe,F=Vt+Oe,M=lt-Bt,k=ct+(_e-Bt),Q=ut*Vt/F*Ne,ee=Zt*Vt/F*Ne;J.projectionMatrix.makePerspective(M,k,Q,ee,Ne,F),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ve(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let he=J.near,Le=J.far;E.texture!==null&&(E.depthNear>0&&(he=E.depthNear),E.depthFar>0&&(Le=E.depthFar)),T.near=x.near=R.near=he,T.far=x.far=R.far=Le,(I!==T.near||O!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,O=T.far),R.layers.mask=J.layers.mask|2,x.layers.mask=J.layers.mask|4,T.layers.mask=R.layers.mask|x.layers.mask;let _e=J.parent,Ge=T.cameras;ve(T,_e);for(let Ye=0;Ye<Ge.length;Ye++)ve(Ge[Ye],_e);Ge.length===2?X(T,R,x):T.projectionMatrix.copy(R.projectionMatrix),we(J,T,_e)};function we(J,he,Le){Le===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(Le.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ma*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(T)};let Be=null;function nt(J,he){if(h=he.getViewerPose(c||r),g=he,h!==null){let Le=h.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let _e=!1;Le.length!==T.cameras.length&&(T.cameras.length=0,_e=!0);for(let Ye=0;Ye<Le.length;Ye++){let it=Le[Ye],Vt=null;if(p!==null)Vt=p.getViewport(it);else{let Zt=d.getViewSubImage(u,it);Vt=Zt.viewport,Ye===0&&(e.setRenderTargetTextures(A,Zt.colorTexture,u.ignoreDepthValues?void 0:Zt.depthStencilTexture),e.setRenderTarget(A))}let ut=b[Ye];ut===void 0&&(ut=new mn,ut.layers.enable(Ye),ut.viewport=new xt,b[Ye]=ut),ut.matrix.fromArray(it.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(it.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Ye===0&&(T.matrix.copy(ut.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),_e===!0&&T.cameras.push(ut)}let Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")){let Ye=d.getDepthInformation(Le[0]);Ye&&Ye.isValid&&Ye.texture&&E.init(e,Ye,s.renderState)}}for(let Le=0;Le<v.length;Le++){let _e=y[Le],Ge=v[Le];_e!==null&&Ge!==void 0&&Ge.update(_e,he,c||r)}Be&&Be(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}let It=new $0;It.setAnimationLoop(nt),this.setAnimationLoop=function(J){Be=J},this.dispose=function(){}}},As=new mi,Zg=new Pt;function $g(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Z0(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,A,v,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),E(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,A,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),v=A.envMap,y=A.envMapRotation;v&&(m.envMap.value=v,As.copy(y),As.x*=-1,As.y*=-1,As.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),m.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(As)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function E(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jg(n,e,t,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,v){let y=v.program;i.uniformBlockBinding(A,y)}function c(A,v){let y=s[A.id];y===void 0&&(g(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",m));let P=v.program;i.updateUBOMapping(A,P);let C=e.render.frame;o[A.id]!==C&&(u(A),o[A.id]=C)}function h(A){let v=d();A.__bindingPointIndex=v;let y=n.createBuffer(),P=A.__size,C=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function d(){for(let A=0;A<a;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let v=s[A.id],y=A.uniforms,P=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,R=y.length;C<R;C++){let x=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,T=x.length;b<T;b++){let I=x[b];if(p(I,C,b,P)===!0){let O=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],W=0;for(let j=0;j<z.length;j++){let Y=z[j],ce=E(Y);typeof Y=="number"||typeof Y=="boolean"?(I.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,O+W,I.__data)):Y.isMatrix3?(I.__data[0]=Y.elements[0],I.__data[1]=Y.elements[1],I.__data[2]=Y.elements[2],I.__data[3]=0,I.__data[4]=Y.elements[3],I.__data[5]=Y.elements[4],I.__data[6]=Y.elements[5],I.__data[7]=0,I.__data[8]=Y.elements[6],I.__data[9]=Y.elements[7],I.__data[10]=Y.elements[8],I.__data[11]=0):(Y.toArray(I.__data,W),W+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,v,y,P){let C=A.value,R=v+"_"+y;if(P[R]===void 0)return typeof C=="number"||typeof C=="boolean"?P[R]=C:P[R]=C.clone(),!0;{let x=P[R];if(typeof C=="number"||typeof C=="boolean"){if(x!==C)return P[R]=C,!0}else if(x.equals(C)===!1)return x.copy(C),!0}return!1}function g(A){let v=A.uniforms,y=0,P=16;for(let R=0,x=v.length;R<x;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,I=b.length;T<I;T++){let O=b[T],z=Array.isArray(O.value)?O.value:[O.value];for(let W=0,j=z.length;W<j;W++){let Y=z[W],ce=E(Y),X=y%P,ve=X%ce.boundary,we=X+ve;y+=ve,we!==0&&P-we<ce.storage&&(y+=P-we),O.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=ce.storage}}}let C=y%P;return C>0&&(y+=P-C),A.__size=y,A.__cache={},this}function E(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function m(A){let v=A.target;v.removeEventListener("dispose",m);let y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function f(){for(let A in s)n.deleteBuffer(s[A]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}var wa=class{constructor(e={}){let{canvas:t=tp(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),E=new Int32Array(4),m=null,f=null,A=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=pi,this.toneMappingExposure=1;let y=this,P=!1,C=0,R=0,x=null,b=-1,T=null,I=new xt,O=new xt,z=null,W=new ne(0),j=0,Y=t.width,ce=t.height,X=1,ve=null,we=null,Be=new xt(0,0,Y,ce),nt=new xt(0,0,Y,ce),It=!1,J=new nr,he=!1,Le=!1,_e=new Pt,Ge=new Pt,Ye=new L,it=new xt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Zt(){return x===null?X:1}let N=i;function Xn(w,B){return t.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fh}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){let B="webgl2";if(N=Xn(B,w),N===null)throw Xn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let lt,ct,Oe,Bt,Ne,F,M,k,Q,ee,$,De,Te,Re,ft,re,Ce,ke,Ve,Fe,ht,et,Lt,H;function Ae(){lt=new u2(N),lt.init(),et=new Wg(N,lt),ct=new r2(N,lt,e,et),Oe=new kg(N,lt),ct.reverseDepthBuffer&&u&&Oe.buffers.depth.setReversed(!0),Bt=new m2(N),Ne=new Cg,F=new Vg(N,lt,Oe,Ne,ct,et,Bt),M=new l2(y),k=new d2(y),Q=new Tp(N),Lt=new s2(N,Q),ee=new f2(N,Q,Bt,Lt),$=new E2(N,ee,Q,Bt),Ve=new g2(N,ct,F),re=new a2(Ne),De=new Rg(y,M,k,lt,ct,Lt,re),Te=new $g(y,Ne),Re=new xg,ft=new Bg(lt),ke=new i2(y,M,k,Oe,$,p,l),Ce=new Og(y,$,ct),H=new Jg(N,Bt,ct,Oe),Fe=new o2(N,lt,Bt),ht=new p2(N,lt,Bt),Bt.programs=De.programs,y.capabilities=ct,y.extensions=lt,y.properties=Ne,y.renderLists=Re,y.shadowMap=Ce,y.state=Oe,y.info=Bt}Ae();let q=new oh(y,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(Y,ce,!1))},this.getSize=function(w){return w.set(Y,ce)},this.setSize=function(w,B,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,ce=B,t.width=Math.floor(w*X),t.height=Math.floor(B*X),G===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Y*X,ce*X).floor()},this.setDrawingBufferSize=function(w,B,G){Y=w,ce=B,X=G,t.width=Math.floor(w*G),t.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Be)},this.setViewport=function(w,B,G,V){w.isVector4?Be.set(w.x,w.y,w.z,w.w):Be.set(w,B,G,V),Oe.viewport(I.copy(Be).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(nt)},this.setScissor=function(w,B,G,V){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,B,G,V),Oe.scissor(O.copy(nt).multiplyScalar(X).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(w){Oe.setScissorTest(It=w)},this.setOpaqueSort=function(w){ve=w},this.setTransparentSort=function(w){we=w},this.getClearColor=function(w){return w.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(w=!0,B=!0,G=!0){let V=0;if(w){let U=!1;if(x!==null){let ae=x.texture.format;U=ae===Uh||ae===Bh||ae===Hh}if(U){let ae=x.texture.type,Se=ae===xi||ae===Pi||ae===tr||ae===go||ae===Ih||ae===Lh,xe=ke.getClearColor(),Pe=ke.getClearAlpha(),We=xe.r,$e=xe.g,Ie=xe.b;Se?(g[0]=We,g[1]=$e,g[2]=Ie,g[3]=Pe,N.clearBufferuiv(N.COLOR,0,g)):(E[0]=We,E[1]=$e,E[2]=Ie,E[3]=Pe,N.clearBufferiv(N.COLOR,0,E))}else V|=N.COLOR_BUFFER_BIT}B&&(V|=N.DEPTH_BUFFER_BIT),G&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Re.dispose(),ft.dispose(),Ne.dispose(),M.dispose(),k.dispose(),$.dispose(),Lt.dispose(),H.dispose(),De.dispose(),q.dispose(),q.removeEventListener("sessionstart",ud),q.removeEventListener("sessionend",fd),fs.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=Bt.autoReset,B=Ce.enabled,G=Ce.autoUpdate,V=Ce.needsUpdate,U=Ce.type;Ae(),Bt.autoReset=w,Ce.enabled=B,Ce.autoUpdate=G,Ce.needsUpdate=V,Ce.type=U}function Me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){let B=w.target;B.removeEventListener("dispose",Ze),Yt(B)}function Yt(w){_n(w),Ne.remove(w)}function _n(w){let B=Ne.get(w).programs;B!==void 0&&(B.forEach(function(G){De.releaseProgram(G)}),w.isShaderMaterial&&De.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,V,U,ae){B===null&&(B=Vt);let Se=U.isMesh&&U.matrixWorld.determinant()<0,xe=uf(w,B,G,V,U);Oe.setMaterial(V,Se);let Pe=G.index,We=1;if(V.wireframe===!0){if(Pe=ee.getWireframeAttribute(G),Pe===void 0)return;We=2}let $e=G.drawRange,Ie=G.attributes.position,yt=$e.start*We,Dt=($e.start+$e.count)*We;ae!==null&&(yt=Math.max(yt,ae.start*We),Dt=Math.min(Dt,(ae.start+ae.count)*We)),Pe!==null?(yt=Math.max(yt,0),Dt=Math.min(Dt,Pe.count)):Ie!=null&&(yt=Math.max(yt,0),Dt=Math.min(Dt,Ie.count));let Ut=Dt-yt;if(Ut<0||Ut===1/0)return;Lt.setup(U,V,xe,G,Pe);let Cn,St=Fe;if(Pe!==null&&(Cn=Q.get(Pe),St=ht,St.setIndex(Cn)),U.isMesh)V.wireframe===!0?(Oe.setLineWidth(V.wireframeLinewidth*Zt()),St.setMode(N.LINES)):St.setMode(N.TRIANGLES);else if(U.isLine){let He=V.linewidth;He===void 0&&(He=1),Oe.setLineWidth(He*Zt()),U.isLineSegments?St.setMode(N.LINES):U.isLineLoop?St.setMode(N.LINE_LOOP):St.setMode(N.LINE_STRIP)}else U.isPoints?St.setMode(N.POINTS):U.isSprite&&St.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)St.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))St.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let He=U._multiDrawStarts,Ai=U._multiDrawCounts,bt=U._multiDrawCount,jn=Pe?Q.get(Pe).bytesPerElement:1,ks=Ne.get(V).currentProgram.getUniforms();for(let Nn=0;Nn<bt;Nn++)ks.setValue(N,"_gl_DrawID",Nn),St.render(He[Nn]/jn,Ai[Nn])}else if(U.isInstancedMesh)St.renderInstances(yt,Ut,U.count);else if(G.isInstancedBufferGeometry){let He=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ai=Math.min(G.instanceCount,He);St.renderInstances(yt,Ut,Ai)}else St.render(yt,Ut)};function Rt(w,B,G){w.transparent===!0&&w.side===At&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,xr(w,B,G),w.side=Ki,w.needsUpdate=!0,xr(w,B,G),w.side=At):xr(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),f=ft.get(G),f.init(B),v.push(f),G.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),w!==G&&w.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ae=U.material;if(ae)if(Array.isArray(ae))for(let Se=0;Se<ae.length;Se++){let xe=ae[Se];Rt(xe,G,U),V.add(xe)}else Rt(ae,G,U),V.add(ae)}),v.pop(),f=null,V},this.compileAsync=function(w,B,G=null){let V=this.compile(w,B,G);return new Promise(U=>{function ae(){if(V.forEach(function(Se){Ne.get(Se).currentProgram.isReady()&&V.delete(Se)}),V.size===0){U(w);return}setTimeout(ae,10)}lt.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Kn=null;function yi(w){Kn&&Kn(w)}function ud(){fs.stop()}function fd(){fs.start()}let fs=new $0;fs.setAnimationLoop(yi),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(w){Kn=w,q.setAnimationLoop(w),w===null?fs.stop():fs.start()},q.addEventListener("sessionstart",ud),q.addEventListener("sessionend",fd),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,x),f=ft.get(w,v.length),f.init(B),v.push(f),Ge.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(Ge),Le=this.localClippingEnabled,he=re.init(this.clippingPlanes,Le),m=Re.get(w,A.length),m.init(),A.push(m),q.enabled===!0&&q.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&Tl(ae,B,-1/0,y.sortObjects)}Tl(w,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ve,we),ut=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ut&&ke.addToRenderList(m,w),this.info.render.frame++,he===!0&&re.beginShadows();let G=f.state.shadowsArray;Ce.render(G,w,B),he===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,U=m.transmissive;if(f.setupLights(),B.isArrayCamera){let ae=B.cameras;if(U.length>0)for(let Se=0,xe=ae.length;Se<xe;Se++){let Pe=ae[Se];md(V,U,w,Pe)}ut&&ke.render(w);for(let Se=0,xe=ae.length;Se<xe;Se++){let Pe=ae[Se];pd(m,w,Pe,Pe.viewport)}}else U.length>0&&md(V,U,w,B),ut&&ke.render(w),pd(m,w,B);x!==null&&(F.updateMultisampleRenderTarget(x),F.updateRenderTargetMipmap(x)),w.isScene===!0&&w.onAfterRender(y,w,B),Lt.resetDefaultState(),b=-1,T=null,v.pop(),v.length>0?(f=v[v.length-1],he===!0&&re.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Tl(w,B,G,V){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){V&&it.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ge);let Se=$.update(w),xe=w.material;xe.visible&&m.push(w,Se,xe,G,it.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let Se=$.update(w),xe=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),it.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),it.copy(Se.boundingSphere.center)),it.applyMatrix4(w.matrixWorld).applyMatrix4(Ge)),Array.isArray(xe)){let Pe=Se.groups;for(let We=0,$e=Pe.length;We<$e;We++){let Ie=Pe[We],yt=xe[Ie.materialIndex];yt&&yt.visible&&m.push(w,Se,yt,G,it.z,Ie)}}else xe.visible&&m.push(w,Se,xe,G,it.z,null)}}let ae=w.children;for(let Se=0,xe=ae.length;Se<xe;Se++)Tl(ae[Se],B,G,V)}function pd(w,B,G,V){let U=w.opaque,ae=w.transmissive,Se=w.transparent;f.setupLightsView(G),he===!0&&re.setGlobalState(y.clippingPlanes,G),V&&Oe.viewport(I.copy(V)),U.length>0&&Fr(U,B,G),ae.length>0&&Fr(ae,B,G),Se.length>0&&Fr(Se,B,G),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function md(w,B,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Pn:xi,minFilter:Ss,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let ae=f.state.transmissionRenderTarget[V.id],Se=V.viewport||I;ae.setSize(Se.z,Se.w);let xe=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor(W),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),ut&&ke.render(G);let Pe=y.toneMapping;y.toneMapping=pi;let We=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),he===!0&&re.setGlobalState(y.clippingPlanes,V),Fr(w,G,V),F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae),lt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ie=0,yt=B.length;Ie<yt;Ie++){let Dt=B[Ie],Ut=Dt.object,Cn=Dt.geometry,St=Dt.material,He=Dt.group;if(St.side===At&&Ut.layers.test(V.layers)){let Ai=St.side;St.side=cn,St.needsUpdate=!0,gd(Ut,G,V,Cn,St,He),St.side=Ai,St.needsUpdate=!0,$e=!0}}$e===!0&&(F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae))}y.setRenderTarget(xe),y.setClearColor(W,j),We!==void 0&&(V.viewport=We),y.toneMapping=Pe}function Fr(w,B,G){let V=B.isScene===!0?B.overrideMaterial:null;for(let U=0,ae=w.length;U<ae;U++){let Se=w[U],xe=Se.object,Pe=Se.geometry,We=V===null?Se.material:V,$e=Se.group;xe.layers.test(G.layers)&&gd(xe,B,G,Pe,We,$e)}}function gd(w,B,G,V,U,ae){w.onBeforeRender(y,B,G,V,U,ae),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(y,B,G,V,w,ae),U.transparent===!0&&U.side===At&&U.forceSinglePass===!1?(U.side=cn,U.needsUpdate=!0,y.renderBufferDirect(G,B,V,U,w,ae),U.side=Ki,U.needsUpdate=!0,y.renderBufferDirect(G,B,V,U,w,ae),U.side=At):y.renderBufferDirect(G,B,V,U,w,ae),w.onAfterRender(y,B,G,V,U,ae)}function xr(w,B,G){B.isScene!==!0&&(B=Vt);let V=Ne.get(w),U=f.state.lights,ae=f.state.shadowsArray,Se=U.state.version,xe=De.getParameters(w,U.state,ae,B,G),Pe=De.getProgramCacheKey(xe),We=V.programs;V.environment=w.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(w.isMeshStandardMaterial?k:M).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",Ze),We=new Map,V.programs=We);let $e=We.get(Pe);if($e!==void 0){if(V.currentProgram===$e&&V.lightsStateVersion===Se)return yd(w,xe),$e}else xe.uniforms=De.getUniforms(w),w.onBeforeCompile(xe,y),$e=De.acquireProgram(xe,Pe),We.set(Pe,$e),V.uniforms=xe.uniforms;let Ie=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=re.uniform),yd(w,xe),V.needsLights=pf(w),V.lightsStateVersion=Se,V.needsLights&&(Ie.ambientLightColor.value=U.state.ambient,Ie.lightProbe.value=U.state.probe,Ie.directionalLights.value=U.state.directional,Ie.directionalLightShadows.value=U.state.directionalShadow,Ie.spotLights.value=U.state.spot,Ie.spotLightShadows.value=U.state.spotShadow,Ie.rectAreaLights.value=U.state.rectArea,Ie.ltc_1.value=U.state.rectAreaLTC1,Ie.ltc_2.value=U.state.rectAreaLTC2,Ie.pointLights.value=U.state.point,Ie.pointLightShadows.value=U.state.pointShadow,Ie.hemisphereLights.value=U.state.hemi,Ie.directionalShadowMap.value=U.state.directionalShadowMap,Ie.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ie.spotShadowMap.value=U.state.spotShadowMap,Ie.spotLightMatrix.value=U.state.spotLightMatrix,Ie.spotLightMap.value=U.state.spotLightMap,Ie.pointShadowMap.value=U.state.pointShadowMap,Ie.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=$e,V.uniformsList=null,$e}function Ed(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=uo.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function yd(w,B){let G=Ne.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function uf(w,B,G,V,U){B.isScene!==!0&&(B=Vt),F.resetTextureUnits();let ae=B.fog,Se=V.isMeshStandardMaterial?B.environment:null,xe=x===null?y.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:ss,Pe=(V.isMeshStandardMaterial?k:M).get(V.envMap||Se),We=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$e=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!G.morphAttributes.position,yt=!!G.morphAttributes.normal,Dt=!!G.morphAttributes.color,Ut=pi;V.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(Ut=y.toneMapping);let Cn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,St=Cn!==void 0?Cn.length:0,He=Ne.get(V),Ai=f.state.lights;if(he===!0&&(Le===!0||w!==T)){let Yn=w===T&&V.id===b;re.setState(V,w,Yn)}let bt=!1;V.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ai.state.version||He.outputColorSpace!==xe||U.isBatchedMesh&&He.batching===!1||!U.isBatchedMesh&&He.batching===!0||U.isBatchedMesh&&He.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&He.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&He.instancing===!1||!U.isInstancedMesh&&He.instancing===!0||U.isSkinnedMesh&&He.skinning===!1||!U.isSkinnedMesh&&He.skinning===!0||U.isInstancedMesh&&He.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&He.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&He.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&He.instancingMorph===!1&&U.morphTexture!==null||He.envMap!==Pe||V.fog===!0&&He.fog!==ae||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==re.numPlanes||He.numIntersection!==re.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==$e||He.morphTargets!==Ie||He.morphNormals!==yt||He.morphColors!==Dt||He.toneMapping!==Ut||He.morphTargetsCount!==St)&&(bt=!0):(bt=!0,He.__version=V.version);let jn=He.currentProgram;bt===!0&&(jn=xr(V,B,U));let ks=!1,Nn=!1,Uo=!1,Nt=jn.getUniforms(),li=He.uniforms;if(Oe.useProgram(jn.program)&&(ks=!0,Nn=!0,Uo=!0),V.id!==b&&(b=V.id,Nn=!0),ks||T!==w){Oe.buffers.depth.getReversed()?(_e.copy(w.projectionMatrix),ip(_e),sp(_e),Nt.setValue(N,"projectionMatrix",_e)):Nt.setValue(N,"projectionMatrix",w.projectionMatrix),Nt.setValue(N,"viewMatrix",w.matrixWorldInverse);let ki=Nt.map.cameraPosition;ki!==void 0&&ki.setValue(N,Ye.setFromMatrixPosition(w.matrixWorld)),ct.logarithmicDepthBuffer&&Nt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Nt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),T!==w&&(T=w,Nn=!0,Uo=!0)}if(U.isSkinnedMesh){Nt.setOptional(N,U,"bindMatrix"),Nt.setOptional(N,U,"bindMatrixInverse");let Yn=U.skeleton;Yn&&(Yn.boneTexture===null&&Yn.computeBoneTexture(),Nt.setValue(N,"boneTexture",Yn.boneTexture,F))}U.isBatchedMesh&&(Nt.setOptional(N,U,"batchingTexture"),Nt.setValue(N,"batchingTexture",U._matricesTexture,F),Nt.setOptional(N,U,"batchingIdTexture"),Nt.setValue(N,"batchingIdTexture",U._indirectTexture,F),Nt.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&Nt.setValue(N,"batchingColorTexture",U._colorsTexture,F));let No=G.morphAttributes;if((No.position!==void 0||No.normal!==void 0||No.color!==void 0)&&Ve.update(U,G,jn),(Nn||He.receiveShadow!==U.receiveShadow)&&(He.receiveShadow=U.receiveShadow,Nt.setValue(N,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(li.envMap.value=Pe,li.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(li.envMapIntensity.value=B.environmentIntensity),Nn&&(Nt.setValue(N,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&ff(li,Uo),ae&&V.fog===!0&&Te.refreshFogUniforms(li,ae),Te.refreshMaterialUniforms(li,V,X,ce,f.state.transmissionRenderTarget[w.id]),uo.upload(N,Ed(He),li,F)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(uo.upload(N,Ed(He),li,F),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Nt.setValue(N,"center",U.center),Nt.setValue(N,"modelViewMatrix",U.modelViewMatrix),Nt.setValue(N,"normalMatrix",U.normalMatrix),Nt.setValue(N,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Yn=V.uniformsGroups;for(let ki=0,Gi=Yn.length;ki<Gi;ki++){let Ad=Yn[ki];H.update(Ad,jn),H.bind(Ad,jn)}}return jn}function ff(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function pf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(w,B,G){Ne.get(w.texture).__webglTexture=B,Ne.get(w.depthTexture).__webglTexture=G;let V=Ne.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let G=Ne.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,G=0){x=w,C=B,R=G;let V=!0,U=null,ae=!1,Se=!1;if(w){let Pe=Ne.get(w);if(Pe.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(Pe.__webglFramebuffer===void 0)F.setupRenderTarget(w);else if(Pe.__hasExternalTextures)F.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ie=w.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&Ne.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Se=!0);let $e=Ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($e[B])?U=$e[B][G]:U=$e[B],ae=!0):w.samples>0&&F.useMultisampledRTT(w)===!1?U=Ne.get(w).__webglMultisampledFramebuffer:Array.isArray($e)?U=$e[G]:U=$e,I.copy(w.viewport),O.copy(w.scissor),z=w.scissorTest}else I.copy(Be).multiplyScalar(X).floor(),O.copy(nt).multiplyScalar(X).floor(),z=It;if(Oe.bindFramebuffer(N.FRAMEBUFFER,U)&&V&&Oe.drawBuffers(w,U),Oe.viewport(I),Oe.scissor(O),Oe.setScissorTest(z),ae){let Pe=Ne.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pe.__webglTexture,G)}else if(Se){let Pe=Ne.get(w.texture),We=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.__webglTexture,G||0,We)}b=-1},this.readRenderTargetPixels=function(w,B,G,V,U,ae,Se){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(xe=xe[Se]),xe){Oe.bindFramebuffer(N.FRAMEBUFFER,xe);try{let Pe=w.texture,We=Pe.format,$e=Pe.type;if(!ct.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-V&&G>=0&&G<=w.height-U&&N.readPixels(B,G,V,U,et.convert(We),et.convert($e),ae)}finally{let Pe=x!==null?Ne.get(x).__webglFramebuffer:null;Oe.bindFramebuffer(N.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,V,U,ae,Se){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(xe=xe[Se]),xe){let Pe=w.texture,We=Pe.format,$e=Pe.type;if(!ct.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-V&&G>=0&&G<=w.height-U){Oe.bindFramebuffer(N.FRAMEBUFFER,xe);let Ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.bufferData(N.PIXEL_PACK_BUFFER,ae.byteLength,N.STREAM_READ),N.readPixels(B,G,V,U,et.convert(We),et.convert($e),0);let yt=x!==null?Ne.get(x).__webglFramebuffer:null;Oe.bindFramebuffer(N.FRAMEBUFFER,yt);let Dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await np(N,Dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ae),N.deleteBuffer(Ie),N.deleteSync(Dt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,G=0){w.isTexture!==!0&&($o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-G),U=Math.floor(w.image.width*V),ae=Math.floor(w.image.height*V),Se=B!==null?B.x:0,xe=B!==null?B.y:0;F.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,Se,xe,U,ae),Oe.unbindTexture()},this.copyTextureToTexture=function(w,B,G=null,V=null,U=0){w.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],B=arguments[2],U=arguments[3]||0,G=null);let ae,Se,xe,Pe,We,$e,Ie,yt,Dt,Ut=w.isCompressedTexture?w.mipmaps[U]:w.image;G!==null?(ae=G.max.x-G.min.x,Se=G.max.y-G.min.y,xe=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,We=G.min.y,$e=G.isBox3?G.min.z:0):(ae=Ut.width,Se=Ut.height,xe=Ut.depth||1,Pe=0,We=0,$e=0),V!==null?(Ie=V.x,yt=V.y,Dt=V.z):(Ie=0,yt=0,Dt=0);let Cn=et.convert(B.format),St=et.convert(B.type),He;B.isData3DTexture?(F.setTexture3D(B,0),He=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(F.setTexture2DArray(B,0),He=N.TEXTURE_2D_ARRAY):(F.setTexture2D(B,0),He=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let Ai=N.getParameter(N.UNPACK_ROW_LENGTH),bt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),jn=N.getParameter(N.UNPACK_SKIP_PIXELS),ks=N.getParameter(N.UNPACK_SKIP_ROWS),Nn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ut.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),N.pixelStorei(N.UNPACK_SKIP_ROWS,We),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$e);let Uo=w.isDataArrayTexture||w.isData3DTexture,Nt=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let li=Ne.get(w),No=Ne.get(B),Yn=Ne.get(li.__renderTarget),ki=Ne.get(No.__renderTarget);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Gi=0;Gi<xe;Gi++)Uo&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(w).__webglTexture,U,$e+Gi),w.isDepthTexture?(Nt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(B).__webglTexture,U,Dt+Gi),N.blitFramebuffer(Pe,We,ae,Se,Ie,yt,ae,Se,N.DEPTH_BUFFER_BIT,N.NEAREST)):Nt?N.copyTexSubImage3D(He,U,Ie,yt,Dt+Gi,Pe,We,ae,Se):N.copyTexSubImage2D(He,U,Ie,yt,Dt+Gi,Pe,We,ae,Se);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Nt?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(He,U,Ie,yt,Dt,ae,Se,xe,Cn,St,Ut.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(He,U,Ie,yt,Dt,ae,Se,xe,Cn,Ut.data):N.texSubImage3D(He,U,Ie,yt,Dt,ae,Se,xe,Cn,St,Ut):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,Ie,yt,ae,Se,Cn,St,Ut.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,Ie,yt,Ut.width,Ut.height,Cn,Ut.data):N.texSubImage2D(N.TEXTURE_2D,U,Ie,yt,ae,Se,Cn,St,Ut);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ai),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,jn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ks),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nn),U===0&&B.generateMipmaps&&N.generateMipmap(He),Oe.unbindTexture()},this.copyTextureToTexture3D=function(w,B,G=null,V=null,U=0){return w.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,w=arguments[2],B=arguments[3],U=arguments[4]||0),$o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,G,V,U)},this.initRenderTarget=function(w){Ne.get(w).__webglFramebuffer===void 0&&F.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?F.setTextureCube(w,0):w.isData3DTexture?F.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?F.setTexture2DArray(w,0):F.setTexture2D(w,0),Oe.unbindTexture()},this.resetState=function(){C=0,R=0,x=null,Oe.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}},ye=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ra=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},rh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new L,Ca=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array),o=Ft(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_o=class extends Li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},no,Vo=new L,io=new L,so=new L,oo=new oe,Wo=new oe,eu=new Pt,Kr=new L,qo=new L,jr=new L,y0=new oe,jl=new oe,A0=new oe,ir=class extends Jt{constructor(e=new _o){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rh(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Ca(i,3,0,!1)),no.setAttribute("uv",new Ca(i,2,3,!1))}this.geometry=no,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),eu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;ea(Kr.set(-.5,-.5,0),so,r,io,s,o),ea(qo.set(.5,-.5,0),so,r,io,s,o),ea(jr.set(.5,.5,0),so,r,io,s,o),y0.set(0,0),jl.set(1,0),A0.set(1,1);let a=e.ray.intersectTriangle(Kr,qo,jr,!1,Vo);if(a===null&&(ea(qo.set(-.5,.5,0),so,r,io,s,o),jl.set(0,1),a=e.ray.intersectTriangle(Kr,jr,qo,!1,Vo),a===null))return;let l=e.ray.origin.distanceTo(Vo);l<e.near||l>e.far||t.push({distance:l,point:Vo.clone(),uv:Ji.getInterpolation(Vo,Kr,qo,jr,y0,jl,A0,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ea(n,e,t,i,s,o){oo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wo.x=o*oo.x-s*oo.y,Wo.y=s*oo.x+o*oo.y):Wo.copy(oo),n.copy(e),n.x+=Wo.x,n.y+=Wo.y,n.applyMatrix4(eu)}var ah=class extends xn{constructor(e=null,t=1,i=1,s,o,r,a,l,c=kn,h=kn,d,u){super(null,r,a,l,c,h,s,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fa=class extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ro=new Pt,v0=new Pt,ta=[],_0=new Ii,Qg=new Pt,Xo=new D,Yo=new ts,xa=class extends D{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),_0.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(_0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),Yo.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ro),v0.multiplyMatrices(i,ro),Xo.matrixWorld=v0,Xo.raycast(e,ta);for(let r=0,a=ta.length;r<a;r++){let l=ta[r];l.instanceId=o,l.object=this,t.push(l)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ah(new Float32Array(s*this.count),s,this.count,Dh,ui));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var To=class extends Li{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T0=new Pt,lh=new Aa,na=new ts,ia=new L,sr=class extends Jt{constructor(e=new qt,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(s),na.radius+=o,e.ray.intersectsSphere(na)===!1)return;T0.copy(s).invert(),lh.copy(e.ray).applyMatrix4(T0);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,E=p;g<E;g++){let m=c.getX(g);ia.fromBufferAttribute(d,m),M0(ia,m,l,s,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,E=p;g<E;g++)ia.fromBufferAttribute(d,g),M0(ia,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function M0(n,e,t,i,s,o,r){let a=lh.distanceSqToPoint(n);if(a<t){let l=new L;lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var $n=class extends xn{constructor(e,t,i,s,o,r,a,l,c){super(e,t,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);let h=i[s],u=i[s+1]-h,p=(r-h)/u;return(s+p)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new oe:new L);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],o=[],r=[],a=new L,l=new Pt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new L)}o[0]=new L,r[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Sn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(t===!0){let p=Math.acos(Sn(o[0].dot(o[e]),-1,1));p/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},or=class extends Jn{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ch=class extends or{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let n=0,e=0,t=0,i=0;function s(o,r,a,l){n=o,e=a,t=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,p*=h,s(r,a,u,p)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}var sa=new L,ec=new Oh,tc=new Oh,nc=new Oh,Di=class extends Jn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(sa.subVectors(s[0],s[1]).add(s[0]),c=sa);let d=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(sa.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),E=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);E<1e-4&&(E=1),g<1e-4&&(g=E),m<1e-4&&(m=E),ec.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,E,m),tc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,E,m),nc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,E,m)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),tc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),nc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(ec.calc(l),tc.calc(l),nc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function S0(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+r)*l+(-3*t+3*i-2*o-r)*a+o*n+t}function Kg(n,e){let t=1-n;return t*t*e}function jg(n,e){return 2*(1-n)*n*e}function eE(n,e){return n*n*e}function Ko(n,e,t,i){return Kg(n,e)+jg(n,t)+eE(n,i)}function tE(n,e){let t=1-n;return t*t*t*e}function nE(n,e){let t=1-n;return 3*t*t*n*e}function iE(n,e){return 3*(1-n)*n*n*e}function sE(n,e){return n*n*n*e}function jo(n,e,t,i,s){return tE(n,e)+nE(n,t)+iE(n,i)+sE(n,s)}var Pa=class extends Jn{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(jo(e,s.x,o.x,r.x,a.x),jo(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hh=class extends Jn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(jo(e,s.x,o.x,r.x,a.x),jo(e,s.y,o.y,r.y,a.y),jo(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends Jn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends Jn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Jn{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Ko(e,s.x,o.x,r.x),Ko(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Jn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Ko(e,s.x,o.x,r.x),Ko(e,s.y,o.y,r.y),Ko(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(S0(a,l.x,c.x,h.x,d.x),S0(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:Di,CubicBezierCurve:Pa,CubicBezierCurve3:hh,EllipseCurve:or,LineCurve:Ia,LineCurve3:dh,QuadraticBezierCurve:La,QuadraticBezierCurve3:Da,SplineCurve:Ha}),fh=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new uh[s.type]().fromJSON(s))}return this}},Ba=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ia(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new La(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new Pa(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,o,r,a,l),this}absellipse(e,t,i,s,o,r,a,l){let c=new or(e,t,i,s,o,r,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var en=class n extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],l=[],c=new L,h=new oe;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xe=class n extends qt{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],d=[],u=[],p=[],g=0,E=[],m=i/2,f=0;A(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(p,2));function A(){let y=new L,P=new L,C=0,R=(t-e)/i;for(let x=0;x<=o;x++){let b=[],T=x/o,I=T*(t-e)+e;for(let O=0;O<=s;O++){let z=O/s,W=z*l+a,j=Math.sin(W),Y=Math.cos(W);P.x=I*j,P.y=-T*i+m,P.z=I*Y,d.push(P.x,P.y,P.z),y.set(j,R,Y).normalize(),u.push(y.x,y.y,y.z),p.push(z,1-T),b.push(g++)}E.push(b)}for(let x=0;x<s;x++)for(let b=0;b<o;b++){let T=E[b][x],I=E[b+1][x],O=E[b+1][x+1],z=E[b][x+1];(e>0||b!==0)&&(h.push(T,I,z),C+=3),(t>0||b!==o-1)&&(h.push(I,O,z),C+=3)}c.addGroup(f,C,0),f+=C}function v(y){let P=g,C=new oe,R=new L,x=0,b=y===!0?e:t,T=y===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*T,0),u.push(0,T,0),p.push(.5,.5),g++;let I=g;for(let O=0;O<=s;O++){let W=O/s*l+a,j=Math.cos(W),Y=Math.sin(W);R.x=b*Y,R.y=m*T,R.z=b*j,d.push(R.x,R.y,R.z),u.push(0,T,0),C.x=j*.5+.5,C.y=Y*.5*T+.5,p.push(C.x,C.y),g++}for(let O=0;O<s;O++){let z=P+O,W=I+O;y===!0?h.push(W,W+1,z):h.push(W+1,W,z),x+=3}c.addGroup(f,x,y===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class n extends Xe{constructor(e=1,t=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rr=class n extends qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let o=[],r=[];a(s),c(i),h(),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(o.slice(),3)),this.setAttribute("uv",new ot(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let v=new L,y=new L,P=new L;for(let C=0;C<t.length;C+=3)p(t[C+0],v),p(t[C+1],y),p(t[C+2],P),l(v,y,P,A)}function l(A,v,y,P){let C=P+1,R=[];for(let x=0;x<=C;x++){R[x]=[];let b=A.clone().lerp(y,x/C),T=v.clone().lerp(y,x/C),I=C-x;for(let O=0;O<=I;O++)O===0&&x===C?R[x][O]=b:R[x][O]=b.clone().lerp(T,O/I)}for(let x=0;x<C;x++)for(let b=0;b<2*(C-x)-1;b++){let T=Math.floor(b/2);b%2===0?(u(R[x][T+1]),u(R[x+1][T]),u(R[x][T])):(u(R[x][T+1]),u(R[x+1][T+1]),u(R[x+1][T]))}}function c(A){let v=new L;for(let y=0;y<o.length;y+=3)v.x=o[y+0],v.y=o[y+1],v.z=o[y+2],v.normalize().multiplyScalar(A),o[y+0]=v.x,o[y+1]=v.y,o[y+2]=v.z}function h(){let A=new L;for(let v=0;v<o.length;v+=3){A.x=o[v+0],A.y=o[v+1],A.z=o[v+2];let y=m(A)/2/Math.PI+.5,P=f(A)/Math.PI+.5;r.push(y,1-P)}g(),d()}function d(){for(let A=0;A<r.length;A+=6){let v=r[A+0],y=r[A+2],P=r[A+4],C=Math.max(v,y,P),R=Math.min(v,y,P);C>.9&&R<.1&&(v<.2&&(r[A+0]+=1),y<.2&&(r[A+2]+=1),P<.2&&(r[A+4]+=1))}}function u(A){o.push(A.x,A.y,A.z)}function p(A,v){let y=A*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let A=new L,v=new L,y=new L,P=new L,C=new oe,R=new oe,x=new oe;for(let b=0,T=0;b<o.length;b+=9,T+=6){A.set(o[b+0],o[b+1],o[b+2]),v.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),C.set(r[T+0],r[T+1]),R.set(r[T+2],r[T+3]),x.set(r[T+4],r[T+5]),P.copy(A).add(v).add(y).divideScalar(3);let I=m(P);E(C,T+0,A,I),E(R,T+2,v,I),E(x,T+4,y,I)}}function E(A,v,y,P){P<0&&A.x===1&&(r[v]=A.x-1),y.x===0&&y.z===0&&(r[v]=P/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function f(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Gn=class n extends rr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ar=class extends Ba{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ba().fromJSON(s))}return this}},oE={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,o=tu(n,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,u,p;if(i&&(o=hE(n,e,o,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return lr(o,r,t,a,l,p,0),r}};function tu(n,e,t,i,s){let o,r;if(s===_E(n,e,t,i)>0)for(o=e;o<t;o+=i)r=b0(o,n[o],n[o+1],r);else for(o=t-i;o>=e;o-=i)r=b0(o,n[o],n[o+1],r);return r&&Xa(r,r.next)&&(hr(r),r=r.next),r}function bs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xa(t,t.next)||Wt(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function lr(n,e,t,i,s,o,r){if(!n)return;!r&&o&&mE(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?aE(n,i,s,o):rE(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),hr(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=lE(bs(n),e,t),lr(n,e,t,i,s,o,2)):r===2&&cE(n,e,t,i,s,o):lr(bs(n),e,t,i,s,o,1);break}}}function rE(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,l=t.y,c=i.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&lo(s,a,o,l,r,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function aE(n,e,t,i){let s=n.prev,o=n,r=n.next;if(Wt(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,d=o.y,u=r.y,p=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,E=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,f=ph(p,g,e,t,i),A=ph(E,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=f&&y&&y.z<=A;){if(v.x>=p&&v.x<=E&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&lo(a,h,l,d,c,u,v.x,v.y)&&Wt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&lo(a,h,l,d,c,u,y.x,y.y)&&Wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=E&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&lo(a,h,l,d,c,u,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=A;){if(y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&lo(a,h,l,d,c,u,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lE(n,e,t){let i=n;do{let s=i.prev,o=i.next.next;!Xa(s,o)&&nu(s,i,i.next,o)&&cr(s,o)&&cr(o,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),hr(i),hr(i.next),i=n=o),i=i.next}while(i!==n);return bs(i)}function cE(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&yE(r,a)){let l=iu(r,a);r=bs(r,r.next),l=bs(l,l.next),lr(r,e,t,i,s,o,0),lr(l,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function hE(n,e,t,i){let s=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*i,l=o<r-1?e[o+1]*i:n.length,c=tu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(EE(c));for(s.sort(dE),o=0;o<s.length;o++)t=uE(s[o],t);return t}function dE(n,e){return n.x-e.x}function uE(n,e){let t=fE(n,e);if(!t)return e;let i=iu(t,n);return bs(i,i.next),bs(t,t.next)}function fE(n,e){let t=e,i=-1/0,s,o=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&lo(r<c?o:i,r,l,c,r<c?i:o,r,t.x,t.y)&&(d=Math.abs(r-t.y)/(o-t.x),cr(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&pE(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function pE(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function mE(n,e,t,i){let s=n;do s.z===0&&(s.z=ph(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gE(s)}function gE(n){let e,t,i,s,o,r,a,l,c=1;do{for(t=n,n=null,o=null,r=0;t;){for(r++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;t=i}o.nextZ=null,c*=2}while(r>1);return n}function ph(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function EE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function lo(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function yE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!AE(n,e)&&(cr(n,e)&&cr(e,n)&&vE(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Xa(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xa(n,e){return n.x===e.x&&n.y===e.y}function nu(n,e,t,i){let s=ra(Wt(n,e,t)),o=ra(Wt(n,e,i)),r=ra(Wt(t,i,n)),a=ra(Wt(t,i,e));return!!(s!==o&&r!==a||s===0&&oa(n,t,e)||o===0&&oa(n,i,e)||r===0&&oa(t,n,i)||a===0&&oa(t,e,i))}function oa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ra(n){return n>0?1:n<0?-1:0}function AE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&nu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function cr(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function vE(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function iu(n,e){let t=new mh(n.i,n.x,n.y),i=new mh(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function b0(n,e,t,i){let s=new mh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _E(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var er=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];w0(e),R0(i,e);let r=e.length;t.forEach(w0);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,R0(i,t[l]);let a=oE.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function w0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function R0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ua=class n extends rr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Na=class n extends rr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Oa=class n extends qt{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new L,g=new oe;for(let E=0;E<=s;E++){for(let m=0;m<=i;m++){let f=o+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let E=0;E<s;E++){let m=E*(i+1);for(let f=0;f<i;f++){let A=f+m,v=A,y=A+i+1,P=A+i+2,C=A+1;a.push(v,y,C),a.push(y,P,C)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},za=class n extends qt{constructor(e=new ar([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],o=[],r=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(r,2));function c(h){let d=s.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;er.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let A=g[m];er.isClockWise(A)===!0&&(g[m]=A.reverse())}let E=er.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let A=g[m];p=p.concat(A)}for(let m=0,f=p.length;m<f;m++){let A=p[m];s.push(A.x,A.y,0),o.push(0,0,1),r.push(A.x,A.y)}for(let m=0,f=E.length;m<f;m++){let A=E[m],v=A[0]+d,y=A[1]+d,P=A[2]+d;i.push(v,y,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return TE(t,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};function TE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var at=class n extends qt{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,h=[],d=new L,u=new L,p=[],g=[],E=[],m=[];for(let f=0;f<=i;f++){let A=[],v=f/i,y=0;f===0&&r===0?y=.5/t:f===i&&l===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let C=P/t;d.x=-e*Math.cos(s+C*o)*Math.sin(r+v*a),d.y=e*Math.cos(r+v*a),d.z=e*Math.sin(s+C*o)*Math.sin(r+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),E.push(u.x,u.y,u.z),m.push(C+y,1-v),A.push(c++)}h.push(A)}for(let f=0;f<i;f++)for(let A=0;A<t;A++){let v=h[f][A+1],y=h[f][A],P=h[f+1][A],C=h[f+1][A+1];(f!==0||r>0)&&p.push(v,y,C),(f!==i-1||l<Math.PI)&&p.push(y,P,C)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(E,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ot=class n extends qt{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],l=[],c=[],h=new L,d=new L,u=new L;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let E=g/s*o,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(E),d.y=(e+t*Math.cos(m))*Math.sin(E),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let E=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,A=(s+1)*p+g;r.push(E,m,A),r.push(m,f,A)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var is=class n extends qt{constructor(e=new Da(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new L,l=new L,c=new oe,h=new L,d=[],u=[],p=[],g=[];E(),this.setIndex(g),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(p,2));function E(){for(let v=0;v<t;v++)m(v);m(o===!1?t:0),A(),f()}function m(v){h=e.getPointAt(v/t,h);let y=r.normals[v],P=r.binormals[v];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,x=Math.sin(R),b=-Math.cos(R);l.x=b*y.x+x*P.x,l.y=b*y.y+x*P.y,l.z=b*y.z+x*P.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let P=(s+1)*(v-1)+(y-1),C=(s+1)*v+(y-1),R=(s+1)*v+y,x=(s+1)*(v-1)+y;g.push(P,C,x),g.push(C,R,x)}}function A(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new uh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var pe=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=W0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function aa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ME(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gh=class extends Mo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Sd:o=e,a=2*t-i;break;case bd:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sd:r=e,l=2*i-t;break;case bd:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),E=g*g,m=E*g,f=-u*m+2*u*E-u*g,A=(1+u)*m+(-1.5-2*u)*E+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*E+.5*g,y=p*m-p*E;for(let P=0;P!==a;++P)o[P]=f*r[h+P]+A*r[c+P]+v*r[l+P]+y*r[d+P];return o}},Eh=class extends Mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*d+r[l+u]*h;return o}},yh=class extends Mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case Vc:t=this.InterpolantFactoryMethodLinear;break;case Sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&ME(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sl,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let E=t[d+g];if(E!==t[u+g]||E!==t[p+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let d=a*i,u=r*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Vc;var ws=class extends si{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=fa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends si{};Ah.prototype.ValueTypeName="color";var vh=class extends si{};vh.prototype.ValueTypeName="number";var _h=class extends Mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)es.slerpFlat(o,0,r,c-a,r,c,l);return o}},ka=class extends si{InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends si{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=fa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends si{};Th.prototype.ValueTypeName="vector";var Mh=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},SE=new Mh,Sh=class{constructor(e){this.manager=e!==void 0?e:SE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},me=class extends So{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ic=new Pt,C0=new L,F0=new L,dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;C0.setFromMatrixPosition(e.matrixWorld),t.position.copy(C0),F0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(F0),t.updateMatrixWorld(),ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bh=class extends dr{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=ma*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Rn=class extends So{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},x0=new Pt,Zo=new L,sc=new L,wh=class extends dr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Zo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Zo),sc.copy(i.position),sc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(sc),i.updateMatrixWorld(),s.makeTranslation(-Zo.x,-Zo.y,-Zo.z),x0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(x0)}},qe=class extends So{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rh=class extends dr{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ga=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=P0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=P0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function P0(){return 0}var zh="\\[\\]\\.:\\/",bE=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",wE="[^"+zh.replace("\\.","")+"]",RE=/((?:WC+[\/:])*)/.source.replace("WC",kh),CE=/(WCOD+)?/.source.replace("WCOD",wE),FE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),xE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),PE=new RegExp("^"+RE+CE+FE+xE+"$"),IE=["material","materials","bones","map"],Ch=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bE,"")}static parseTrackName(e){let t=PE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);IE.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Ch;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F3=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fh);var Ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},LE=new Ao(-1,1,1,-1,0,1),Gh=class extends qt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},DE=new Gh,Co=class{constructor(e){this._mesh=new D(DE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,LE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cs=class extends Hi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wo.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Co(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ur=class extends Hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Za=class extends Hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var $a=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cs(Ya),this.copyPass.material.blending=fi,this.clock=new Ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ur!==void 0&&(r instanceof ur?i=!0:r instanceof Za&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var su={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fo=class n extends Hi{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new ne(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(o,r,{type:Pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new hn(o,r,{type:Pn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new hn(o,r,{type:Pn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}let a=su;this.highPassUniforms=wo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new oe(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ya;this.copyUniforms=wo.clone(h.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ne,this.oldClearAlpha=1,this.basic=new Qe,this.fsQuad=new Co(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new dn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Fo.BlurDirectionX=new oe(1,0);Fo.BlurDirectionY=new oe(0,1);var Fs=1280,xs=720;function Ee(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Vh=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ps=(n,e,t)=>n+(e-n)*t,yn=(n,e,t)=>{let i=Vh((t-n)/(e-n));return i*i*(3-2*i)};var HE=n=>(n=Vh(n),n*n*(3-2*n));function Qa(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=HE((e-n[t-1][0])/(n[t][0]-n[t-1][0])),s=n[t-1][1],o=n[t][1];return Array.isArray(s)?s.map((r,a)=>Ps(r,o[a],i)):Ps(s,o,i)}return n[n.length-1][1]}var BE={uniforms:{tColor:{value:null},tDepth:{value:null},near:{value:.1},far:{value:400},focus:{value:6},range:{value:3},maxBlur:{value:22},res:{value:new oe(Fs,xs)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tColor,tDepth;uniform float near,far,focus,range,maxBlur;uniform vec2 res;
  float lin(float z){float n=z*2.-1.;return 2.*near*far/(far+near-n*(far-near));}
  float coc(vec2 uv){float d=lin(texture2D(tDepth,uv).r);return clamp((d-focus)/(d<focus?range*.6:range),-1.,1.);}
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
  void main(){float c0=coc(vUv);float r0=abs(c0)*maxBlur;vec3 sum=texture2D(tColor,vUv).rgb;float w=1.;float rot=hash(vUv*res)*6.283;
    const float G=2.39996;for(int i=1;i<72;i++){float fi=float(i);float r=sqrt(fi/72.)*maxBlur;float an=fi*G+rot;vec2 uv=vUv+vec2(cos(an),sin(an))*r/res;float c=coc(uv);float rs=abs(c)*maxBlur;
      float k=c<c0?smoothstep(r-1.5,r+1.5,rs):smoothstep(r-1.5,r+1.5,r0);sum+=texture2D(tColor,uv).rgb*k;w+=k;}
    gl_FragColor=vec4(sum/w,1.);}`},UE={uniforms:{tDiffuse:{value:null},vig:{value:.42},exposure:{value:1},grain:{value:.016},frame:{value:0},tint:{value:new ne(1,1,1)},sat:{value:1},flash:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float vig,exposure,grain,frame,sat,flash;uniform vec3 tint;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+frame)*43758.5453);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb*exposure*tint;c=aces(c*.88);
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
    vec2 q=(vUv-.5)*vec2(.86,1.);float v=smoothstep(.32,.86,length(q));c*=1.-vig*v;
    c=pow(c,vec3(1./2.2));c+=(rnd(vUv*vec2(1280.,720.))-.5)*grain;c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`},Ja=class{constructor(e){let t=this.r=new wa({canvas:e,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.setPixelRatio(1),t.setSize(Fs,xs,!1),t.shadowMap.enabled=!0,t.shadowMap.type=xh,t.toneMapping=pi,t.outputColorSpace=ss;let i=new vo(Fs,xs);i.type=Pi,this.rt=new hn(Fs,xs,{type:Pn,samples:2,depthTexture:i}),this.composer=new $a(t,new hn(Fs,xs,{type:Pn})),this.dof=new Cs(BE,"tDummy"),this.dof.uniforms.tColor.value=this.rt.texture,this.dof.uniforms.tDepth.value=i,this.bloom=new Fo(new oe(Fs/2,xs/2),.45,.75,.82),this.grade=new Cs(UE),this.composer.addPass(this.dof),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.shots=[]}add(e){this.shots.push(e)}render(e){let t=this.shots.find(r=>e>=r.t0&&e<r.t1)||this.shots[this.shots.length-1];t.update(e,e-t.t0,this);let i=t.update(e,e-t.t0,this)||{},s=this.dof.uniforms,o=this.grade.uniforms;s.near.value=t.camera.near,s.far.value=t.camera.far,s.focus.value=i.focus??6,s.range.value=i.range??3,s.maxBlur.value=i.blur??20,this.bloom.strength=i.bloom??.45,this.bloom.threshold=i.bloomT??.82,this.bloom.radius=i.bloomR??.75,o.vig.value=i.vig??.42,o.exposure.value=i.exposure??1,o.sat.value=i.sat??1,o.flash.value=i.flash??0,o.frame.value=Math.floor(e*30)%97,o.tint.value.set(i.tint??"#ffffff"),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(t.scene,t.camera),this.r.setRenderTarget(null),this.composer.render()}};function ou(n,e,t,i=40){let s=new Ra;s.background=new ne(t);let o=new mn(i,Fs/xs,.08,400);return{t0:n,t1:e,scene:s,camera:o,update(){return{}}}}function ru(n,e,t,i=0){n.position.set(e[0],e[1],e[2]),n.up.set(Math.sin(i),Math.cos(i),0),n.lookAt(t[0],t[1],t[2])}var Ln=1/420,Wh=new Map;function Dn(n,e,t,i){if(Wh.has(n))return Wh.get(n);let s=document.createElement("canvas");s.width=e*2,s.height=t*2;let o=s.getContext("2d");o.scale(2,2),o.lineJoin="round",o.lineCap="round",i(o,e,t);let r=new $n(s);return r.colorSpace=Gt,r.anisotropy=8,r.generateMipmaps=!0,r.premultiplyAlpha=!1,Wh.set(n,r),r}var vt=n=>new Path2D(n);function un(n,e,t){n.save(),n.fillStyle=t,n.fill(e),n.restore()}function oi(n,e,t,i,s,...o){let r=n.createLinearGradient(e,t,i,s);return o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),r}var NE={hero:{a:"#43C4B4",b:"#27998C",c:"#1F7C72",s:"#6FDCCB",kind:"hoodie",cuff:"#2A9F93"},jaleco:{a:"#F6F4EE",b:"#D9D6CE",c:"#B9B6AE",s:"#FFFFFF",kind:"coat",cuff:"#E9E6DE",pants:"#2E3648"},terno2:{a:"#3C4C72",b:"#2A3756",c:"#1E2842",s:"#6D80A8",kind:"suit",cuff:"#F2EFE8"},terno3:{a:"#6A3A44",b:"#4C2830",c:"#381D23",s:"#8F5A66",kind:"suit",cuff:"#F2EFE8"},avental:{a:"#D2483A",b:"#AE3429",c:"#8A261D",s:"#EF7E70",kind:"hoodie",cuff:"#8A261D"},terno:{a:"#2E3442",b:"#1C2029",c:"#14171e",s:"#566072",kind:"suit",cuff:"#F2EFE8"},rosa:{a:"#F08AA0",b:"#D66A86",c:"#B44F6C",s:"#F9B6C4",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF3DA"},amarelo:{a:"#F7CC58",b:"#E3A92F",c:"#C78F22",s:"#FFE596",kind:"blouse",cuff:"#111",pants:"#59607a"},verde:{a:"#8EAE86",b:"#6F9068",c:"#58744f",s:"#B6CFAE",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF8E6"},azul:{a:"#6F97C4",b:"#4C729F",c:"#3A5A82",s:"#A3C2E0",kind:"blouse",cuff:"#111",pants:"#3a3f55"},laranja:{a:"#F2A766",b:"#DD8A45",c:"#BC6F2E",s:"#FBCB9B",kind:"hoodie",cuff:"#BC6F2E"},roxo:{a:"#A98AD0",b:"#8667B0",c:"#6D5093",s:"#CDB6E6",kind:"dress",cuff:"#111",belt:"#F2F0E6",flora:"#F6E4FF"}};function OE(n,e){return Dn("torso_"+e,300,320,t=>{if(t.translate(150,20),n.kind==="hoodie"){let i=vt("M-92 34 Q-60 2 0 -2 Q60 2 92 34 Q106 130 104 262 L-104 262 Q-106 130 -92 34Z");un(t,i,oi(t,-100,0,100,260,n.a,n.b)),t.fillStyle=n.c,t.globalAlpha=.3,t.fill(vt("M60 20 Q100 40 104 262 L52 262 Q70 150 60 20Z")),t.globalAlpha=1,t.fillStyle=n.b,t.fill(vt("M-70 26 Q0 92 70 26 Q84 44 72 70 Q0 118 -72 70 Q-84 44 -70 26Z")),t.fillStyle=n.c,t.fill(vt("M-44 22 Q0 -4 44 22 Q30 62 0 66 Q-30 62 -44 22Z")),t.strokeStyle="#F4F4EE",t.lineWidth=5,t.beginPath(),t.moveTo(-18,66),t.lineTo(-20,126),t.moveTo(18,66),t.lineTo(20,126),t.stroke(),t.fillStyle="#F4F4EE",t.beginPath(),t.arc(-20,130,4.5,0,7),t.arc(20,130,4.5,0,7),t.fill(),t.fillStyle=n.b,t.strokeStyle=n.c,t.lineWidth=3.5;let s=vt("M-62 164 L62 164 L78 240 L-78 240Z");t.fill(s),t.stroke(s),t.fillStyle=n.c,t.fillRect(-104,240,208,24),t.strokeStyle=n.b,t.lineWidth=2.5;for(let o=-100;o<104;o+=10)t.beginPath(),t.moveTo(o,242),t.lineTo(o,263),t.stroke()}else if(n.kind==="suit"){un(t,vt("M-92 26 Q-46 4 0 4 Q46 4 92 26 Q104 130 100 280 L-100 280 Q-104 130 -92 26Z"),oi(t,-100,0,100,280,n.a,n.b)),t.strokeStyle="#ffffff10",t.lineWidth=2;for(let i=-92;i<96;i+=13)t.beginPath(),t.moveTo(i,30),t.lineTo(i,280),t.stroke();t.fillStyle="#F4F2EA",t.fill(vt("M-34 6 L34 6 L10 138 L-10 138Z")),t.fillStyle="#39AE9F",t.fill(vt("M-13 16 L13 16 L8 30 L18 116 L0 138 L-18 116 L-8 30Z")),t.strokeStyle="#8FDCCF",t.lineWidth=2;for(let i=0;i<4;i++)t.beginPath(),t.moveTo(-10,52+i*20),t.lineTo(10,44+i*20),t.stroke();t.fillStyle=n.c,t.fill(vt("M-34 6 L-58 22 L-46 66 L-8 146 L-12 150 L-34 6Z")),t.fill(vt("M34 6 L58 22 L46 66 L8 146 L12 150 L34 6Z")),t.fillStyle="#39AE9F",t.fill(vt("M-70 86 L-34 86 L-46 70 L-58 70Z")),t.fillStyle="#0d0f14",t.beginPath(),t.arc(0,176,7,0,7),t.arc(0,216,7,0,7),t.fill()}else if(n.kind==="coat")un(t,vt("M-88 26 Q-44 4 0 4 Q44 4 88 26 Q100 150 104 292 L-104 292 Q-100 150 -88 26Z"),oi(t,-100,0,100,290,n.a,n.b)),t.fillStyle="#39AE9F",t.fill(vt("M-30 6 L30 6 L12 118 L-12 118Z")),t.fillStyle="#20273a",t.fillRect(-13,16,26,100),t.fillStyle=n.c,t.fill(vt("M-30 6 L-54 24 L-30 78 L-6 128 L-12 134Z")),t.fill(vt("M30 6 L54 24 L30 78 L6 128 L12 134Z")),t.strokeStyle=n.c,t.lineWidth=3,t.beginPath(),t.moveTo(0,130),t.lineTo(0,292),t.stroke(),t.strokeRect(-76,188,54,46),t.strokeRect(22,188,54,46),t.fillStyle="#3F6FB0",t.fillRect(44,182,5,26),t.fillStyle="#C9361F",t.fillRect(56,182,5,22);else if(n.kind==="dress"){un(t,vt("M-62 14 Q-30 26 0 26 Q30 26 62 14 Q78 40 58 96 L54 118 L-54 118 L-58 96 Q-78 40 -62 14Z"),oi(t,-60,0,60,120,n.a,n.b)),un(t,vt("M-52 118 L52 118 Q90 190 116 292 Q0 312 -116 292 Q-90 190 -52 118Z"),oi(t,-100,120,100,300,n.a,n.b)),t.fillStyle=n.belt,t.fillRect(-58,104,116,20);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;t.fillStyle=n.flora;for(let o=0;o<34;o++){let r=34+s()*250,a=r<118?52:52+(r-118)*.36,l=(s()*2-1)*a;if(!(r>100&&r<128))for(let c=0;c<5;c++)t.beginPath(),t.arc(l+Math.cos(c*1.256)*5,r+Math.sin(c*1.256)*5,3.2,0,7),t.fill()}}else un(t,vt("M-74 18 Q-30 30 0 30 Q30 30 74 18 Q88 110 74 196 L-74 196 Q-88 110 -74 18Z"),oi(t,-70,0,70,200,n.a,n.b)),t.fillStyle="#0a0a12",t.fill(vt("M-22 26 L22 26 L0 64Z")),un(t,vt("M-68 196 L68 196 L74 276 L-74 276Z"),n.pants||"#555",null),t.fillStyle=n.belt||n.c,t.fillRect(-70,192,140,12)})}function au(n,e,t){return Dn("sl_"+e+t,90,170,i=>{if(i.translate(45,10),n.kind==="dress"||n.kind==="blouse"){t==="u"?(un(i,vt("M-26 -2 Q0 -16 26 -2 Q32 34 22 54 Q0 62 -22 54 Q-32 34 -26 -2Z"),oi(i,-26,0,26,50,n.a,n.b)),i.fillStyle="#17161e",i.fillRect(-7,48,14,100)):(un(i,vt("M-8 -4 L8 -4 L8 136 L-8 136Z"),"#17161e",n.kind?"#FFE9C8":null,3),i.fillStyle="#3a3a48",i.fillRect(-2,0,3,130));return}let s=134,o=t==="u"?27:23,r=t==="u"?23:18;un(i,vt(`M${-o} 4 Q0 -22 ${o} 4 L${r} ${s} Q0 ${s+16} ${-r} ${s}Z`),oi(i,-o,0,o,0,n.a,n.b)),i.fillStyle=n.s,i.globalAlpha=.5,i.fill(vt(`M${-o+8} 10 L${-o+16} 6 L${-r+13} ${s-6} L${-r+6} ${s-4}Z`)),i.globalAlpha=1,t==="f"&&(i.fillStyle=n.cuff,i.fill(vt(`M-20 ${s-14} Q0 ${s-4} 20 ${s-14} L19 ${s+6} Q0 ${s+16} -19 ${s+6}Z`)))})}function zE(){return Dn("hand",90,100,n=>{n.translate(45,14);let e=vt("M-20 0 Q-30 22 -26 44 L-22 72 Q-16 80 -11 70 L-10 50 L-6 78 Q0 86 5 76 L5 50 L12 72 Q18 78 22 68 L18 40 L32 44 Q40 38 32 28 L18 8 Q2 -6 -20 0Z");un(n,e,oi(n,-20,0,20,70,"#34343F","#1C1C25"),"#FFE9C8",4),n.strokeStyle="#4a4a58",n.lineWidth=2,n.beginPath(),n.moveTo(-12,18),n.quadraticCurveTo(0,8,12,16),n.stroke()})}function lu(n){return Dn("leg"+n,50,160,e=>{e.translate(25,6),e.fillStyle="#191922",e.beginPath(),e.roundRect(-9,-6,18,158,9),e.fill(),e.fillStyle="#46465a",e.fillRect(-2.5,2,3,140)})}function kE(){return Dn("foot",80,40,n=>{n.translate(26,6),un(n,vt("M-13 -2 L13 -2 Q40 6 42 22 L-14 22Z"),"#20202A","#FFE9C8",3),n.fillStyle="#E8E4DA",n.fillRect(-14,19,56,5)})}function GE(n="round"){return Dn("head"+n,300,300,e=>{e.translate(150,150);let t=new Path2D;t.arc(0,0,118,0,7);let i=e.createRadialGradient(10,-46,2,0,0,122);i.addColorStop(0,"#2C2E44"),i.addColorStop(.42,"#14141F"),i.addColorStop(1,"#08080E"),e.fillStyle=i,e.fill(t),e.save(),e.clip(t),e.globalAlpha=.1,e.fillStyle="#9fa4d8",e.beginPath(),e.ellipse(-4,-98,70,16,0,0,7),e.fill(),e.restore()})}var du={open(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,18,27,e*.06,0,7),n.fill()},look(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(11,0,18,26,0,0,7),n.fill()},lookl(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(-11,0,18,26,0,0,7),n.fill()},down(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,16,18,22,0,0,7),n.fill()},wide(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,-2,23,33,0,0,7),n.fill()},small(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,10,14,0,0,7),n.fill()},happy(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,8),n.quadraticCurveTo(0,-24,22,8),n.stroke()},shut(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,-6),n.quadraticCurveTo(0,18,22,-6),n.stroke()},flat(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,2),n.lineTo(22,2),n.stroke()},smug(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-22,-6),n.lineTo(22,-6),n.quadraticCurveTo(20,24,0,24),n.quadraticCurveTo(-20,24,-22,-6),n.fill()},sad(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,e>0?-14:2),n.lineTo(19,e>0?2:-14),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,e>0?-14:2),n.fill()},angry(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,e>0?6:-14),n.lineTo(19,e>0?-14:6),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,e>0?6:-14),n.fill()},heart(n,e){n.fillStyle="#F0728C",n.beginPath(),n.moveTo(0,22),n.bezierCurveTo(-34,-2,-18,-30,0,-10),n.bezierCurveTo(18,-30,34,-2,0,22),n.fill()}};function VE(n,e){return Dn("eye_"+n+(e?"L":""),300,300,t=>{t.translate(150,150),[-1,1].forEach(i=>{t.save(),t.translate(i*42,0),du[n](t,i),e&&(t.strokeStyle="#F6EFE6",t.lineWidth=3.5,[0,1,2].forEach(s=>{t.beginPath(),t.moveTo(i*(8+s*6),-22+s*3),t.quadraticCurveTo(i*(16+s*7),-34+s*2,i*(26+s*6),-36+s*5),t.stroke()})),t.restore()}),e&&(t.fillStyle="#E8667F55",[-1,1].forEach(i=>{t.beginPath(),t.ellipse(i*48,40,26,13,0,0,7),t.fill()}))})}function WE(n,e,t){return Dn("hair_"+n+e,420,500,i=>{if(i.translate(210,170),n==="long"){let s=vt("M-130 -24 Q-136 -146 0 -152 Q136 -146 130 -24 Q150 120 128 250 Q0 276 -128 250 Q-150 120 -130 -24Z");un(i,s,oi(i,-120,-150,120,250,e,t||e)),i.strokeStyle="#ffffff30",i.lineWidth=7,[[-90,-100,-118,180],[-60,-128,-70,40],[86,-100,112,200],[54,-130,70,60],[10,-146,20,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.25,(r+l)/2,a,l),i.stroke()})}if(n==="bun"){let s=new Path2D;s.arc(0,-152,46,0,7),un(i,s,e);let o=vt("M-126 -24 Q-128 -128 0 -132 Q128 -128 126 -24 Q124 14 114 34 Q90 -40 0 -60 Q-90 -40 -114 34 Q-124 14 -126 -24Z");un(i,o,e),i.strokeStyle="#ffffff33",i.lineWidth=6,i.beginPath(),i.moveTo(-60,-112),i.quadraticCurveTo(-10,-128,40,-112),i.stroke()}if(n==="afro"){let s=(o,r,a)=>{let l=new Path2D;l.arc(o,r,a,0,7),un(i,l,e)};[[-118,-20,52],[-104,-82,56],[-58,-130,58],[0,-148,60],[58,-130,58],[104,-82,56],[118,-20,52],[-118,40,44],[118,40,44]].forEach(o=>s(...o)),i.strokeStyle="#ffffff22",i.lineWidth=4,[[-70,-120],[-10,-140],[60,-118],[100,-70],[-100,-66]].forEach(([o,r])=>{i.beginPath(),i.arc(o,r,26,3.6,5.4),i.stroke()})}if(n==="bob"){let s=vt("M-128 -20 Q-132 -146 0 -150 Q132 -146 128 -20 Q130 74 104 104 L-104 104 Q-130 74 -128 -20Z");un(i,s,oi(i,0,-150,0,100,e,t||e)),i.strokeStyle="#ffffff30",i.lineWidth=6,[[-80,-110,-112,70],[78,-112,110,70],[0,-142,4,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.22,(r+l)/2,a,l),i.stroke()})}n==="old"&&[[-1],[1]].forEach(([s])=>{[[118,-30,40],[132,18,44],[112,62,34],[92,-66,30]].forEach(([o,r,a])=>{let l=new Path2D;l.arc(s*o,r,a,0,7),un(i,l,"#E9E9EF")})})})}var cu=(n,e={})=>new Qe({map:n,alphaTest:.5,alphaToCoverage:!0,side:At,...e}),hu=new Map,qh=new Map,qE=[];function XE(n){if(qh.has(n))return qh.get(n);let e=n.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d"),s=7;for(let r=0;r<16;r++){let a=r/16*6.283;i.drawImage(e,Math.cos(a)*s,Math.sin(a)*s)}i.globalCompositeOperation="source-in",i.fillStyle="#FFFFFF",i.fillRect(0,0,t.width,t.height);let o=new $n(t);return o.colorSpace=Gt,o.anisotropy=8,qh.set(n,o),o}function In(n,e,t,i,s,o=0,r,a=!1){let l=new fe(e*Ln,t*Ln);l.translate((e/2-i)*Ln,(s-t/2)*Ln,0);let c=cu(n);r.push(c);let h=new D(l,c);if(h.position.z=o,h.castShadow=!0,!a){let u=cu(XE(n),{color:"#FFE9C8"});qE.push(u);let p=new D(l,u);p.position.z=-.045-o,h.add(p)}let d=hu.get(n);return d||(d=new ns({depthPacking:bo,map:n,alphaTest:.5,side:At}),hu.set(n,d)),h.customDepthMaterial=d,h}function YE(){return Dn("blob",128,128,n=>{let e=n.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"#000000AA"),e.addColorStop(.55,"#00000055"),e.addColorStop(1,"#00000000"),n.fillStyle=e,n.fillRect(0,0,128,128)})}function ZE(){return Dn("halo",256,512,n=>{let e=n.createRadialGradient(128,256,10,128,256,128);e.addColorStop(0,"#FFE6C0"),e.addColorStop(.62,"#FFE6C066"),e.addColorStop(1,"#FFE6C000"),n.save(),n.translate(0,0),n.scale(1,2),n.translate(0,-128),n.fillStyle=e,n.fillRect(0,0,256,512),n.restore()})}function Xh(n={}){let e=NE[n.outfit||"hero"],t=n.outfit||"hero",i=new ie,s=[],o=new ie;i.add(o);let r=316,a=r+262,l={},c={};for(let[m,f,A]of[["L",-1,-.012],["R",1,-.01]]){let v=new ie;v.position.set(f*34*Ln,r*Ln,A);let y=new ie;y.position.y=-142*Ln,v.add(In(lu(1),50,160,25,6,0,s)),y.add(In(lu(1),50,160,25,6,0,s));let P=In(kE(),80,40,26,6,.001,s);P.position.y=-142*Ln,f<0&&(P.scale.x=-1),y.add(P),v.add(y),o.add(v),l[m]={th:v,shin:y}}let h=In(OE(e,t),300,320,150,20,0,s);h.position.y=(a+4)*Ln,o.add(h);for(let[m,f,A]of[["L",-1,-.006],["R",1,.006]]){let v=new ie;v.position.set(f*(e.kind==="dress"?66:84)*Ln,(a-24)*Ln,A);let y=new ie;y.position.y=-124*Ln,v.add(In(au(e,t,"u"),90,170,45,10,0,s)),y.add(In(au(e,t,"f"),90,170,45,10,.001,s));let P=In(zE(),90,100,45,14,.002,s);P.position.y=-128*Ln,P.scale.set(f>0?-.8:.8,.8,1),y.add(P),v.add(y),o.add(v),c[m]={u:v,f:y,hand:P}}let d=new ie;if(d.position.set(0,(a+104)*Ln,.02),o.add(d),n.hair){let m=In(WE(n.hair,n.hairc||"#4a2c1a",n.hairhi),420,500,210,170,-.03,s);d.add(m)}if(d.add(In(GE(),300,300,150,150,0,s)),n.hair&&n.hair!=="old"&&n.hair!=="afro"){let m=In(Dn("fringe_"+n.hair+(n.hairc||""),300,300,f=>{f.translate(150,150);let A=n.hairc||"#4a2c1a";f.fillStyle=A,f.fill(vt(n.hair==="bun"?"M-122 -18 Q-120 -122 0 -124 Q120 -122 122 -18 Q70 -78 0 -84 Q-70 -78 -122 -18Z":"M-124 12 Q-126 -124 0 -126 Q126 -124 124 12 Q106 -44 44 -66 Q0 -76 -44 -66 Q-106 -44 -124 12Z")),f.strokeStyle="#ffffff2c",f.lineWidth=5,f.beginPath(),f.moveTo(-70,-92),f.quadraticCurveTo(-10,-114,54,-96),f.stroke()}),300,300,150,150,.003,s,!0);d.add(m)}if(n.lash){let m=In(Dn("earring",300,300,f=>{f.translate(150,150),[-1,1].forEach(A=>{f.strokeStyle="#F2C94C",f.lineWidth=6,f.beginPath(),f.arc(A*124,58,15,0,7),f.stroke()})}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}let u={};for(let m of Object.keys(du)){let f=In(VE(m,n.lash),300,300,150,150,.002,s,!0);f.castShadow=!1,f.visible=m==="open",d.add(f),u[m]=f}if(n.glasses){let m=In(Dn("glasses",300,300,f=>{f.translate(150,150),f.strokeStyle="#E4E6EC",f.lineWidth=7,f.beginPath(),f.arc(-42,0,36,0,7),f.stroke(),f.beginPath(),f.arc(42,0,36,0,7),f.stroke(),f.beginPath(),f.moveTo(-6,0),f.lineTo(6,0),f.stroke()}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}if(n.hat){let m=In(n.hat(Dn),300,300,150,150,.006,s);d.add(m)}let p=new D(new fe(1,.4),new Qe({map:YE(),transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.012,i.add(p);let g=null;n.glow&&(g=new D(new fe(2.1,3),new Qe({map:ZE(),transparent:!0,depthWrite:!1,opacity:n.glow,blending:Fn,side:At})),g.position.set(0,.95,-.09),o.add(g));let E={root:i,body:o,head:d,arms:c,legs:l,eyes:u,mats:s,torso:h,tint(m){s.forEach(f=>f.color.set(m))},eye(m){for(let f in u)u[f].visible=f===m},cheer(m,f=0,A=1){let v=m*6+f,y=Math.sin(v);E.pose({armL:[150+y*16*A,18+y*10],armR:[150-y*16*A,18-y*10],bob:Math.abs(Math.sin(v*.5))*.07*A,head:y*3,legL:[2,0],legR:[2,0]})},opacity(m){s.forEach(f=>{f.transparent=m<1,f.opacity=m,f.alphaTest=m<1?.02:.5,f.alphaToCoverage=m>=1,f.depthWrite=m>=1}),p.material.opacity=m,g&&(g.material.opacity=(n.glow||0)*m)},pose(m={}){let f=Math.PI/180,A=m.armL||[6,4],v=m.armR||[6,4],y=m.legL||[0,0],P=m.legR||[0,0];c.L.u.rotation.z=-A[0]*f,c.L.f.rotation.z=-A[1]*f,c.R.u.rotation.z=v[0]*f,c.R.f.rotation.z=v[1]*f,l.L.th.rotation.z=-y[0]*f,l.L.shin.rotation.z=-y[1]*f,l.R.th.rotation.z=P[0]*f,l.R.shin.rotation.z=P[1]*f,d.rotation.z=(m.head||0)*f,o.rotation.z=(m.lean||0)*f,o.position.y=m.bob||0;let C=m.squash||0;o.scale.set(1-C*.5,1+C,1)},walk(m,f=1,A=1){let v=m*6.4*f,y=Math.sin(v),P=Math.cos(v);E.pose({legL:[y*15*A,Math.max(0,-y)*26*A],legR:[-y*15*A,Math.max(0,y)*26*A],armL:[8-y*12*A,6],armR:[8+y*12*A,6],bob:Math.abs(P)*.03*A,head:y*2})},place(m,f,A=0,v=1){i.position.set(m,A,f),i.scale.setScalar(v)},face(m){let f=m.position;i.rotation.y=Math.atan2(f.x-i.position.x,f.z-i.position.z),p.rotation.z=-i.rotation.y}};return E.pose(),E}function de(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let o=new $n(i);return o.colorSpace=Gt,o.anisotropy=8,o}var Is=(n,e={})=>new pe({color:n,roughness:.88,metalness:0,...e});function S(n,e,t,i,s=0,o=0,r=0,a=!0){let l=new D(new gn(n,e,t),typeof i=="string"?Is(i):i);return l.position.set(s,o,r),l.castShadow=a,l.receiveShadow=!0,l}function ze(n,e,t=1){let i=de(128,128,o=>{let r=o.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.25,"#ffffff66"),r.addColorStop(1,"#ffffff00"),o.fillStyle=r,o.fillRect(0,0,128,128)}),s=new ir(new _o({map:i,color:n,transparent:!0,depthWrite:!1,opacity:t,blending:Fn}));return s.scale.set(e,e,1),s}var uu=["#8C4A3C","#6E4152","#4F5A70","#9A6A48","#59685E","#7B3B3B"];function $E(n,e,t,i,s,o=.42){let r=Ee(n),a=256*e,l=300*t,c,h=de(a,l,u=>{u.fillStyle=i,u.fillRect(0,0,a,l);for(let p=0;p<l;p+=12)for(let g=p/12%2*-14;g<a;g+=30)u.fillStyle=`rgba(${r()<.5?"255,235,215":"20,8,8"},${.03+r()*.07})`,u.fillRect(g,p,28,10);for(let p=0;p<t;p++)u.fillStyle="rgba(255,240,220,.14)",u.fillRect(0,p*300+292,a,8)}),d=de(a,l,u=>{u.fillStyle="#000",u.fillRect(0,0,a,l);let p=h.image.getContext("2d");for(let g=0;g<t;g++)for(let E=0;E<e;E++){let m=E*256+56,f=g*300+60,A=144,v=196,y=r()<o,P=r();if(p.fillStyle="#E8E0CE",p.fillRect(m-9,f-9,A+18,v+18),p.fillStyle="rgba(0,0,0,.35)",p.fillRect(m-18,f+v+9,A+36,12),p.fillStyle="rgba(245,235,215,.8)",p.fillRect(m-18,f+v+6,A+36,8),p.fillStyle=s?y?"#F7C97F":"#1C2238":r()<.5?"#7E93A8":"#94A9B6",p.fillRect(m,f,A,v),y||!s){let C=y?P<.5?"#D69A6A":"#E7AC8C":"#D9D2BE";p.fillStyle=C,p.fillRect(m,f,26,v),p.fillRect(m+A-26,f,26,v)}s||(p.fillStyle="#ffffff30",p.beginPath(),p.moveTo(m+20,f+v),p.lineTo(m+90,f),p.lineTo(m+124,f),p.lineTo(m+54,f+v),p.fill()),p.fillStyle="#E8E0CE",p.fillRect(m+A/2-3,f,6,v),p.fillRect(m,f+v*.45,A,6),y&&s&&(u.fillStyle=P<.5?"#FFC47A":"#FFD79C",u.fillRect(m,f,A,v),u.fillStyle="#000",u.fillRect(m+A/2-3,f,6,v),u.fillRect(m,f+v*.45,A,6))}h.needsUpdate=!0});return d.colorSpace=Gt,{map:h,emissiveMap:d}}function os(n,e){let{x:t,z:i,w:s,d:o,floors:r=5,side:a=1,night:l=!0,col:c,shop:h}=e,d=Ee(n),u=new ie,p=r*2.9+3.6,g=c||uu[Math.floor(d()*uu.length)],E=Math.max(2,Math.round(o/2.1)),m=$E(n,E,r,g,l,e.lit??.42),f=new pe({map:m.map,emissiveMap:m.emissiveMap,emissive:new ne(l?.62:0,l?.56:0,l?.48:0),roughness:.95}),A=Is(g),v=[a>0?f:A,a>0?A:f,Is("#2c2730"),A,A,A],y=new D(new gn(s,r*2.9,o),v);y.position.set(t,3.6+r*1.45,i),y.castShadow=y.receiveShadow=!0,u.add(y),u.add(S(s+.5,.5,o+.5,"#3d3540",t,p+.25,i)),u.add(S(s+.3,.35,o+.3,g,t,3.6,i));let P=t+a*(s/2+.01);if(h){let C=de(1024,180,I=>{I.fillStyle=h.bg,I.fillRect(0,0,1024,180),I.fillStyle="#ffffff22",I.fillRect(0,0,1024,8),I.font=`900 ${h.size||104}px ${h.font||"Fraunces"}`,I.textAlign="center",I.textBaseline="middle",I.fillStyle=h.fg||"#FFF4DC",I.shadowColor=h.fg||"#FFF4DC",I.shadowBlur=l?26:0,I.fillText(h.name,512,96)}),R=new D(new gn(.18,1.05,o-.3),[new pe({map:C,emissiveMap:C,emissive:new ne(l?.85:0,l?.85:0,l?.85:0)}),new pe({map:C,emissiveMap:C,emissive:new ne(l?.85:0,l?.85:0,l?.85:0)}),Is("#222"),Is("#222"),Is("#222"),Is("#222")]);R.position.set(P+a*.1,3.25,i),a>0&&(R.scale.z=-1),R.castShadow=!0,u.add(R);let x=de(512,256,I=>{let O=I.createLinearGradient(0,0,0,256);O.addColorStop(0,h.win||"#F4C783"),O.addColorStop(1,"#D59A5C"),I.fillStyle=O,I.fillRect(0,0,512,256);let z=Ee(n+9);for(let W=0;W<26;W++)I.fillStyle=["#C64236","#36AEA2","#EABA42","#D2728A","#4A86C7","#F6EFE6"][Math.floor(z()*6)],I.fillRect(z()*490,30+Math.floor(z()*3)*76,12+z()*26,52);for(let W of[84,160,236])I.fillStyle="#6b4530",I.fillRect(0,W,512,7)}),b=new pe({map:x,emissiveMap:x,emissive:new ne(l?.62:.1,l?.62:.1,l?.62:.1),roughness:.25});u.add(S(.3,2.8,o-.1,"#3a2a24",P-a*.1,1.4,i));let T=new D(new fe(o-.9,2.1),b);T.rotation.y=a*Math.PI/2,T.position.set(P+a*.07,1.5,i),u.add(T);for(let I=-1;I<=1;I++)u.add(S(.08,2.3,.09,"#2a1d18",P+a*.1,1.5,i+I*(o-.9)/2));if(h.awning){let I=de(512,128,z=>{for(let W=0;W<12;W++)z.fillStyle=W%2?h.awning:"#F4EEDF",z.fillRect(W*512/12,0,42.666666666666664,128)}),O=new D(new fe(o-.3,1.3),new pe({map:I,side:At,roughness:.9}));O.rotation.y=a*Math.PI/2,O.rotation.order="YXZ",O.rotation.x=-1,O.position.set(P+a*.55,2.56,i),O.castShadow=!0,u.add(O)}if(l){let I=new qe(h.light||"#FFC88A",3.2,7,1.8);I.position.set(P+a*1.7,2.1,i),u.add(I)}}return u}function fu(n,e,t){let i=new D(new fe(n,e),t);return i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i}function JE(n="#A99D90"){let e=de(512,512,t=>{t.fillStyle=n,t.fillRect(0,0,512,512);let i=Ee(4);for(let s=0;s<2400;s++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},.035)`,t.fillRect(i()*512,i()*512,2,2);t.strokeStyle="rgba(30,20,20,.42)",t.lineWidth=4,t.strokeRect(0,0,512,512)});return e.wrapS=e.wrapT=$t,e}function Ka(n,e){let t=de(1024,1024,s=>{s.fillStyle=e?"#1E1E26":"#4b4a52",s.fillRect(0,0,1024,1024);let o=Ee(5);for(let r=0;r<7e3;r++)s.fillStyle=`rgba(255,255,255,${o()*.05})`,s.fillRect(o()*1024,o()*1024,2,2);s.fillStyle="#D9D2BD";for(let r=40;r<1024;r+=256)s.fillRect(504,r,14,130)});t.wrapS=t.wrapT=$t,t.repeat.set(1,12);let i=fu(9,240,new pe({map:t,roughness:.78,metalness:.05}));i.position.set(0,0,-100),n.add(i);for(let s of[-1,1]){let o=JE(e?"#8E8378":"#B8AC9D");o.repeat.set(2,100);let r=fu(4.4,240,new pe({map:o,roughness:.92}));r.position.set(s*6.7,.14,-100),n.add(r),n.add(S(.22,.16,240,e?"#B8AFA2":"#D0C6B6",s*4.55,.07,-100,!1))}}function ja(n,e,t,i,s=!0,o=5.5){let r=new ie;r.add(S(.09,3.7,.09,"#15151b",e,1.85,t)),r.add(S(.26,.3,.26,"#15151b",e,.15,t));let a=S(.26,.4,.26,new pe({color:"#FFE2AC",emissive:"#FFD089",emissiveIntensity:s?2.2:0}),e,3.85,t,!1);if(r.add(a),r.add(S(.34,.06,.34,"#15151b",e,4.08,t,!1)),s){let l=ze("#FFB870",1.8,.4);l.position.set(e,3.85,t),r.add(l);let c=new qe("#FFC688",o,11,1.6);c.position.set(e,3.5,t),r.add(c)}return n.add(r),r}var pu={};function _t(n,e,t,i=1,s=["#2E4F2C","#3B6636","#55813F","#A9B65A"],o=1){let r=new ie;r.add(S(.18*i,2.6*i,.18*i,"#2b1e18",e,1.3*i,t));let a=s.join()+o%3,l=pu[a]||(pu[a]=de(512,512,c=>{let h=Ee(o%3+3),d=(u,p,g,E)=>{c.fillStyle=E,c.beginPath();for(let m=0;m<=26;m++){let f=m/26*6.283,A=g*(.86+.14*Math.sin(f*5+u)+h()*.05);c.lineTo(u+Math.cos(f)*A,p+Math.sin(f)*A)}c.fill()};for(let[u,p,g]of[[256,170,130],[150,240,118],[362,240,118],[256,300,128],[188,150,92],[324,150,92]])d(u,p,g,s[0]);for(let[u,p,g]of[[256,150,92],[160,226,80],[350,226,80],[256,270,92]])d(u,p,g,s[1]);for(let[u,p,g]of[[226,122,52],[320,196,46],[160,200,40],[262,240,46]])d(u,p,g,s[2]);c.fillStyle=s[3];for(let u=0;u<70;u++){let p=90+h()*330,g=70+h()*300;c.save(),c.translate(p,g),c.rotate(h()*3),c.beginPath(),c.ellipse(0,0,8,3.6,0,0,7),c.fill(),c.restore()}}));for(let c=0;c<3;c++){let h=new D(new fe(3.6*i,3.6*i),new pe({map:l,alphaTest:.5,side:At,roughness:1}));h.position.set(e,3.5*i,t),h.rotation.y=c*1.05+o,h.castShadow=!0,h.customDepthMaterial=new ns({depthPacking:bo,map:l,alphaTest:.5,side:At}),r.add(h)}return n.add(r),r}function ri(n,e,t,i,s,o,r=3,a=0){let l=de(1600,900,h=>{h.clearRect(0,0,1600,900);let d=Ee(r);for(let u=0;u<3;u++)for(let p=-40;p<1620;){let g=50+d()*110,E=180+d()*(u===0?660:400);if(h.fillStyle=s[u],h.fillRect(p,900-E,g,E),d()<.2&&h.fillRect(p+g/2-4,900-E-60,8,60),o)for(let m=900-E+12;m<890;m+=18)for(let f=p+8;f<p+g-8;f+=14)d()<.34&&(h.fillStyle=u===2?"#FFD999":u===1?"#E9C28C":"#A98BA0",h.fillRect(f,m,7,10));p+=g*.92}}),c=new D(new fe(t,i),new Qe({map:l,transparent:!0,fog:!1,depthWrite:!1}));return c.position.set(0,a+i/2,e),n.add(c),c}function Ke(n,e,t,i,s){let o=de(8,512,a=>{let l=a.createLinearGradient(0,0,0,512);s.forEach(([c,h])=>l.addColorStop(c,h)),a.fillStyle=l,a.fillRect(0,0,8,512)}),r=new D(new fe(t,i),new Qe({map:o,fog:!1,depthWrite:!1}));return r.position.set(0,i*.32,e),n.add(r),r}var _=(n,e={})=>new pe({color:n,roughness:.85,...e});function ue(n,e,t,i={}){let s=new D(new fe(e,t),new Qe({map:n,alphaTest:i.blend?0:.5,transparent:!!i.blend,depthWrite:!i.blend,side:At,color:i.color||"#fff",blending:i.add?Fn:Qi,fog:i.fog??!0}));return i.shadow&&(s.castShadow=!0,s.customDepthMaterial=new ns({depthPacking:bo,map:n,alphaTest:.5,side:At})),s}function el(n,e){n.rotation.y=Math.atan2(e.position.x-n.position.x,e.position.z-n.position.z)}var Yh={value:0};function tl(n="#8E3D30",e=4,t=3){let i=de(1024,1024,s=>{s.fillStyle="#4b2a24",s.fillRect(0,0,1024,1024);let o=Ee(7);for(let r=0,a=0;a<1024;a+=34,r++)for(let l=r%2*-44;l<1024;l+=88){let c=o();s.fillStyle=n,s.globalAlpha=.78+c*.22,s.fillRect(l+2,a+2,84,30),s.globalAlpha=1,s.fillStyle=`rgba(255,${200+c*40},${180+c*30},${c*.1})`,s.fillRect(l+2,a+2,84,6),c>.84&&(s.fillStyle="rgba(30,8,4,.2)",s.fillRect(l+2,a+2,84,30))}});return i.wrapS=i.wrapT=$t,i.repeat.set(e,t),i}function mu(n="#A59383",e=12,t=12){let i=de(1024,1024,s=>{s.fillStyle="#5e5248",s.fillRect(0,0,1024,1024);let o=Ee(3);for(let r=0;r<16;r++)for(let a=-1;a<17;a++){let l=o();s.fillStyle=n,s.globalAlpha=.7+l*.3,s.beginPath(),s.roundRect(a*64+r%2*32+3,r*64+3,58,58,12),s.fill(),s.globalAlpha=1}});return i.wrapS=i.wrapT=$t,i.repeat.set(e,t),i}var gu=[["#36AEA2","#1F7C72","#1A1A22",null],["#F08AA0","#C75C78","#3a2418","long"],["#F7CC58","#D39E2C","#2a1b18","afro"],["#6F97C4","#4C729F","#D9B65A","bob"],["#F2A766","#CC7E3C","#1d1412","bun"],["#A98AD0","#7E5FA8","#6b3d20","long"],["#8EAE86","#688A60","#111",null],["#E9E5DA","#C8C3B5","#8a4a26","bob"]];function QE(n,e){let[t,i,s,o]=gu[n];return de(192,384,r=>{r.translate(96,0),r.lineCap="round",r.strokeStyle="#17161e",r.lineWidth=11,r.beginPath(),r.moveTo(-20,270),r.lineTo(-22,378),r.moveTo(20,270),r.lineTo(22,378),r.stroke(),r.strokeStyle=t,r.lineWidth=22,r.beginPath(),e?(r.moveTo(-44,148),r.lineTo(-72,58),r.moveTo(44,148),r.lineTo(72,58)):(r.moveTo(-46,148),r.lineTo(-64,240),r.moveTo(46,148),r.lineTo(64,240)),r.stroke(),r.fillStyle=t,r.beginPath(),r.roundRect(-52,128,104,150,24),r.fill(),r.fillStyle=i,r.fillRect(-52,250,104,26),r.fillStyle="#1C1C25",r.beginPath(),e?(r.arc(-74,50,13,0,7),r.arc(74,50,13,0,7)):(r.arc(-66,246,12,0,7),r.arc(66,246,12,0,7)),r.fill(),(o==="long"||o==="bob")&&(r.fillStyle=s,r.beginPath(),r.roundRect(-64,22,128,o==="long"?160:110,54),r.fill()),o==="afro"&&(r.fillStyle=s,[[-52,58],[-36,28],[0,18],[36,28],[52,58]].forEach(([l,c])=>{r.beginPath(),r.arc(l,c,34,0,7),r.fill()})),o==="bun"&&(r.fillStyle=s,r.beginPath(),r.arc(0,14,22,0,7),r.fill());let a=r.createRadialGradient(4,56,2,0,76,58);a.addColorStop(0,"#2A2C40"),a.addColorStop(1,"#0A0A12"),r.fillStyle=a,r.beginPath(),r.arc(0,76,54,0,7),r.fill(),r.fillStyle="#F6EFE6",r.beginPath(),r.ellipse(-20,76,8,12,0,0,7),r.ellipse(20,76,8,12,0,0,7),r.fill(),o&&(r.fillStyle=s,r.beginPath(),r.moveTo(-54,70),r.quadraticCurveTo(-52,22,0,22),r.quadraticCurveTo(52,22,54,70),r.quadraticCurveTo(26,40,0,40),r.quadraticCurveTo(-26,40,-54,70),r.fill())})}function fr(n,e,t={}){let{h:i=1.75,jump:s=.1,tint:o="#ffffff",seed:r=2}=t,a=Ee(r),l={};for(let c of e){let h=Math.floor(a()*gu.length)+(a()<(t.raised??.5)?100:0);(l[h]=l[h]||[]).push(c)}for(let c in l){let h=c>=100,d=c%100,u=QE(d,h),p=new Qe({map:u,alphaTest:.5,side:At,color:o});p.onBeforeCompile=m=>{m.uniforms.uT=Yh,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float ph = ip.x*3.1 + ip.z*2.3; transformed.y += abs(sin(uT*${(5+d%3).toFixed(1)} + ph))*${s.toFixed(3)}/${i.toFixed(2)};`)};let g=new xa(new fe(i*.5,i),p,l[c].length),E=new Jt;l[c].forEach((m,f)=>{E.position.set(m[0],(m[2]||0)+i/2,m[1]),E.rotation.y=m[3]||0;let A=.92+a()*.16;E.scale.set(A,A,1),E.updateMatrix(),g.setMatrixAt(f,E.matrix)}),g.frustumCulled=!1,n.add(g)}}function on(n,e=2600,t=300,i=1){let s=Ee(i),o=new Float32Array(e*3),r=new Float32Array(e*3);for(let d=0;d<e;d++){let u=s()*2-1,p=s()*6.283,g=Math.sqrt(1-u*u);o[d*3]=g*Math.cos(p)*t,o[d*3+1]=u*t,o[d*3+2]=g*Math.sin(p)*t;let E=.55+s()*.45,m=s();r[d*3]=E*(m>.8?1:.9),r[d*3+1]=E*.94,r[d*3+2]=E*(m<.2?.8:1)}let a=new qt;a.setAttribute("position",new tn(o,3)),a.setAttribute("color",new tn(r,3));let l=de(32,32,d=>{let u=d.createRadialGradient(16,16,0,16,16,16);u.addColorStop(0,"#fff"),u.addColorStop(.35,"#ffffffaa"),u.addColorStop(1,"#ffffff00"),d.fillStyle=u,d.fillRect(0,0,32,32)}),c=new To({map:l,size:3.2,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!1,fog:!1}),h=new sr(a,c);return h.frustumCulled=!1,n.add(h),h}function Hn(n,e,t="#6D4A33"){let i=de(1024,1024,o=>{o.fillStyle=t,o.fillRect(0,0,1024,1024);let r=Ee(8);for(let a=0;a<11;a++){let l=a*94;o.fillStyle=`rgba(${r()<.5?"255,220,180":"20,10,5"},${r()*.13})`,o.fillRect(l,0,94,1024),o.fillStyle="#21140D",o.fillRect(l,0,4,1024);let c=r()*300;for(;c<1024;)o.fillRect(l,c,94,3),c+=340+r()*300}});i.wrapS=i.wrapT=$t,i.repeat.set(n/5,e/5);let s=new D(new fe(n,e),new pe({map:i,roughness:.55}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}function Bn(n,e,t="#D6D3C9",i="#C8C5BA",s=8){let o=de(256,256,a=>{a.fillStyle=t,a.fillRect(0,0,256,256),a.fillStyle=i,a.fillRect(0,0,128,128),a.fillRect(128,128,128,128)});o.wrapS=o.wrapT=$t,o.repeat.set(n/s*4,e/s*4);let r=new D(new fe(n,e),new pe({map:o,roughness:.3,metalness:.05}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function Bi(n,e,t="#FFD9A0",i=.22){let s=de(64,256,r=>{let a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,t+"FF"),a.addColorStop(1,t+"00"),r.fillStyle=a,r.fillRect(0,0,64,256);let l=r.createLinearGradient(0,0,64,0);l.addColorStop(0,"#000000"),l.addColorStop(.25,"#00000000"),l.addColorStop(.75,"#00000000"),l.addColorStop(1,"#000000"),r.globalCompositeOperation="destination-out",r.fillStyle=l,r.fillRect(0,0,64,256)});return new D(new fe(n,e),new Qe({map:s,transparent:!0,opacity:i,depthWrite:!1,blending:Fn,side:At,fog:!1}))}function Zh(n,e,t,i=1,s="#C76B4A",o="#3E8A52"){let r=new ie,a=new D(new Xe(.3,.22,.5,20),_(s));a.position.y=.25,a.castShadow=!0,r.add(a);let l=de(256,256,h=>{h.clearRect(0,0,256,256);for(let d=0;d<9;d++)h.save(),h.translate(128,250),h.rotate((d-4)*.3),h.fillStyle=d%2?o:"#5BA868",h.beginPath(),h.ellipse(0,-110,20,110,0,0,7),h.fill(),h.restore()}),c=ue(l,1.5,1.5,{shadow:!0});return c.position.y=1.15,r.add(c),r.leaf=c,r.position.set(n,e,t),r.scale.setScalar(i),r}function $h(n,e,t,i="#2A1E18"){let s=new ie;s.add(S(n+.08,e+.08,.04,i,0,0,0));let o=de(Math.round(n*400),Math.round(e*400),t),r=new D(new fe(n,e),new pe({map:o,roughness:.8}));return r.position.z=.025,s.add(r),s}function mt(n,e,t,i=1.2){return new D(new fe(n,e),new pe({color:"#000",emissive:t,emissiveIntensity:i}))}function Ue(n,e,t,i=10,s=60){let o=new gi(n,e);return o.position.set(...t),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-i,right:i,top:i,bottom:-i,far:s}),o.shadow.bias=-6e-4,o.shadow.radius=4,o}function pr(n,e={}){let{wall:t="#9A4632",night:i=!1,floor:s="#7A5236",win:o=!0}=e;n.fog=new ye(i?"#2A1E2E":"#E9B48C",i?.02:.008),o&&(Ke(n,-60,220,120,i?[[0,"#0E1030"],[.6,"#2A2252"],[1,"#6B3A62"]]:[[0,"#7FA6D8"],[.55,"#F2C4A0"],[1,"#FFD9A8"]]),ri(n,-50,220,30,i?["#2F2748","#3B2F54","#4A3A5E"]:["#C48A86","#B07A80","#9C6E7A"],i,4));let r=tl(t,2,2),a=()=>new pe({map:r,roughness:.95});if(o){[[-5.4,2.6,7,5.2],[5.4,2.6,7,5.2],[0,.5,3.8,1],[0,4.7,3.8,.8]].forEach(([p,g,E,m])=>n.add(S(E,m,.3,a(),p,g,-3)));for(let[p,g,E,m]of[[-1.9,2.6,.12,3.4],[1.9,2.6,.12,3.4],[0,2.6,.07,3.3],[0,4.3,3.9,.12],[0,1.05,4,.16]])n.add(S(E,m,.2,"#EDE7DA",p,g,-2.95))}else n.add(S(18,5.2,.3,a(),0,2.6,-3));n.add(Hn(18,12,s));let l=$h(.9,1.2,p=>{p.fillStyle="#F2E6CC",p.fillRect(0,0,360,480),p.fillStyle="#E8667F",p.beginPath(),p.arc(180,200,110,0,7),p.fill(),p.fillStyle="#36AEA2",p.fillRect(0,330,360,150)});l.position.set(-3.6,2.8,-2.83),n.add(l),n.add(Zh(4.4,0,-2.4,1.1)),n.add(Zh(-5,0,-2.4,.9,"#36AEA2")),n.add(new me(i?"#6E74C0":"#B9C8F0","#6A4430",i?.7:.9));let c=Ue(i?"#9FB0FF":"#FFD6A0",i?.9:2.4,[3,7,-10],9,40);c.target.position.set(-1,0,0),n.add(c,c.target);let h=new qe("#FFB56E",i?10:4,8,1.6);h.position.set(3.4,2.2,-1.2),n.add(h);let d=new D(new Xe(.18,.3,.34,24),new pe({color:"#F6DDA4",emissive:"#FFB866",emissiveIntensity:1.2}));d.position.set(3.6,1.9,-1.9),n.add(d),n.add(S(.04,1.7,.04,"#222",3.6,.85,-1.9));let u=ze("#FFC07A",1.2,.35);u.position.copy(d.position),n.add(u)}var Eu=[{name:"PANADER\xCDA",bg:"#6C4A2C",fg:"#FFE7B8",awning:"#3E7A5C"},{name:"FARMACIA",bg:"#2F6E5A",fg:"#F0FFF4"},{name:"LUNA CAF\xC9",bg:"#A85A36",fg:"#FFE3C8",awning:"#D94F58",font:"Caveat",size:120},{name:"LIBROS",bg:"#3A4F7A",fg:"#FFF0C8"},{name:"FLORES",bg:"#B04463",fg:"#FFF2E2",awning:"#EFEDE0"}];function mr(n,e={}){let{night:t=!1,seed:i=0,lit:s=.25,dusk:o=!1}=e;n.fog=new ye(t?"#2A2240":o?"#C88A7A":"#F7CFA4",t?.012:.009),Ke(n,-170,500,240,t?[[0,"#0E1030"],[.5,"#2A2252"],[.8,"#5B3460"],[1,"#8A4A6A"]]:o?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.5,"#CFD8DC"],[.8,"#FBD7A6"],[1,"#FFE7BE"]]),ri(n,-150,420,90,t?["#2F2748","#3B2F54","#4A3A5E"]:["#B89AA0","#A98E9A","#9A8592"],t||o,21),Ka(n,t||o);let r=6,a=0;for(;r>-90;){let l=7+a*37%5;n.add(os(100+a+i,{x:13,z:r-l/2,w:8,d:l,floors:4+a%3,side:-1,night:t||o,lit:s,shop:Eu[(a+i)%5]})),n.add(os(200+a+i,{x:-13,z:r-l/2,w:8,d:l,floors:5+a%3,side:1,night:t||o,lit:s,shop:Eu[(a+2+i)%5]})),r-=l,a++}for(let l=0;l<6;l++)_t(n,5.2,-6-l*11,1.2,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],l),ja(n,-5,-3-l*12,1,t||o);n.add(new me(t?"#8E86C8":"#E9EEFF","#6A5A4A",t?.8:1.05)),n.add(Ue(t?"#B9B0F0":o?"#FFB080":"#FFD29A",t?1:2.8,[-20,16,10],30,90))}var te=(n,e,t,i,s,o,r=0)=>{n.fillStyle=o,n.beginPath(),n.ellipse(e,t,i,s,r,0,7),n.fill()},rt=(n,e,t,i,s,o,r)=>{n.fillStyle=r,n.beginPath(),n.roundRect(e,t,i,s,o),n.fill()},Tt=(n,e,t)=>{n.fillStyle=t,n.beginPath(),n.moveTo(...e[0]);for(let i of e.slice(1))n.lineTo(...i);n.closePath(),n.fill()},xo={perro:[520,440,n=>{te(n,250,300,150,90,"#C98E5E"),te(n,250,330,100,50,"#E9C49A"),rt(n,120,330,34,100,14,"#B5784A"),rt(n,340,330,34,100,14,"#B5784A"),rt(n,180,340,34,90,14,"#C98E5E"),rt(n,300,340,34,90,14,"#C98E5E"),n.strokeStyle="#B5784A",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.moveTo(390,260),n.quadraticCurveTo(470,200,450,150),n.stroke(),te(n,180,170,110,100,"#C98E5E"),te(n,100,140,40,80,"#8A5A34",-.3),te(n,262,140,40,80,"#8A5A34",.3),te(n,180,220,54,40,"#E9C49A"),te(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],viejo:[520,440,n=>{te(n,250,300,150,90,"#C9A07E"),te(n,250,330,100,50,"#EEDCC4"),rt(n,120,330,34,100,14,"#B5906A"),rt(n,340,330,34,100,14,"#B5906A"),rt(n,180,340,34,90,14,"#C9A07E"),rt(n,300,340,34,90,14,"#C9A07E"),te(n,180,170,110,100,"#C9A07E"),te(n,100,140,40,80,"#9A7A5A",-.3),te(n,262,140,40,80,"#9A7A5A",.3),te(n,180,220,60,46,"#F4F0E8"),te(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],gato:[420,440,n=>{te(n,220,320,110,90,"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=24,n.lineCap="round",n.beginPath(),n.moveTo(320,340),n.quadraticCurveTo(400,280,370,180),n.stroke(),te(n,180,170,100,92,"#E9853A"),Tt(n,[[96,120],[110,30],[160,100]],"#E9853A"),Tt(n,[[264,120],[250,30],[200,100]],"#E9853A"),n.strokeStyle="#C96A22",n.lineWidth=9;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(150+e*30,90),n.lineTo(160+e*30,120),n.stroke();te(n,180,215,16,11,"#E8667F"),n.strokeStyle="#FFFFFF",n.lineWidth=4;for(let e of[-1,1])for(let t=0;t<3;t++)n.beginPath(),n.moveTo(180+e*30,220+t*8),n.lineTo(180+e*110,205+t*18),n.stroke()},[.43,.34],20,.8],loro:[300,440,n=>{te(n,150,260,80,130,"#3FA34D"),te(n,150,140,80,80,"#3FA34D"),Tt(n,[[150,380],[110,440],[190,440]],"#2F6E9A"),te(n,150,300,56,70,"#F2C14E"),Tt(n,[[200,150],[250,180],[205,200]],"#2A2A34"),te(n,120,90,26,18,"#C9361F")},[.48,.3],18,.5],paloma:[360,300,n=>{te(n,170,190,130,80,"#8D94A8"),te(n,90,110,56,52,"#7A8296"),te(n,120,150,40,26,"#5FA898",.3),Tt(n,[[40,110],[0,122],[40,128]],"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=8,n.beginPath(),n.moveTo(160,260),n.lineTo(150,296),n.moveTo(200,260),n.lineTo(210,296),n.stroke(),te(n,280,170,70,30,"#6A7084",-.3)},[.25,.34],14,.5],mosquito:[300,240,n=>{te(n,150,130,70,22,"#3A3040"),te(n,90,120,34,30,"#3A3040"),n.strokeStyle="#3A3040",n.lineWidth=5,n.beginPath(),n.moveTo(60,120),n.lineTo(0,130),n.stroke();for(let e=0;e<3;e++)n.beginPath(),n.moveTo(130+e*30,145),n.lineTo(110+e*34,230),n.stroke();te(n,150,70,60,26,"rgba(220,240,255,.8)",-.4),te(n,190,76,50,22,"rgba(220,240,255,.7)",.3)},[.28,.48],12,.25],pradera:[300,380,n=>{te(n,150,260,90,120,"#C9A06A"),te(n,150,290,56,80,"#EBD3A8"),te(n,150,120,74,70,"#C9A06A"),te(n,100,70,18,14,"#A87A44"),te(n,200,70,18,14,"#A87A44"),te(n,150,156,14,10,"#1A1A24"),rt(n,92,200,26,70,12,"#A87A44"),rt(n,182,200,26,70,12,"#A87A44")},[.5,.28],14,.45],abeja:[300,240,n=>{te(n,160,140,100,64,"#F2C14E"),n.fillStyle="#1A1A24";for(let e=0;e<3;e++)n.fillRect(120+e*40,80,20,120);te(n,64,130,46,44,"#1A1A24"),te(n,140,60,60,34,"rgba(230,246,255,.85)",-.4),te(n,200,64,54,30,"rgba(230,246,255,.8)",.3),Tt(n,[[258,140],[296,134],[258,150]],"#1A1A24")},[.2,.5],13,.35],delfin:[600,300,n=>{te(n,300,160,250,80,"#6F9FC4"),te(n,300,200,200,40,"#D8E8F4"),Tt(n,[[60,150],[0,168],[62,178]],"#6F9FC4"),Tt(n,[[300,90],[360,20],[370,100]],"#5A88AC"),Tt(n,[[530,150],[600,90],[590,160],[600,230],[530,175]],"#5A88AC"),Tt(n,[[260,220],[230,290],[300,230]],"#5A88AC")},[.2,.45],16,2],elefante:[600,520,n=>{te(n,320,280,220,150,"#9A9AA8");for(let e of[170,240,390,460])rt(n,e,360,70,160,20,"#8A8A98");te(n,170,200,120,110,"#9A9AA8"),te(n,270,190,100,130,"#8A8A9A",.2),n.strokeStyle="#9A9AA8",n.lineWidth=46,n.lineCap="round",n.beginPath(),n.moveTo(110,260),n.quadraticCurveTo(60,380,110,460),n.stroke(),Tt(n,[[130,280],[110,330],[150,300]],"#F4F0E4")},[.24,.34],20,3],cachalote:[900,320,n=>{rt(n,20,60,560,220,110,"#4A5A6E"),te(n,600,180,220,90,"#4A5A6E"),Tt(n,[[780,170],[900,90],[870,180],[900,270],[780,200]],"#3E4C60"),rt(n,80,250,380,20,10,"#6A7A8E")},[.12,.45],20,8],pollo:[320,360,n=>{te(n,170,230,120,100,"#FBF7EC"),te(n,120,120,66,64,"#FBF7EC"),Tt(n,[[100,50],[120,20],[140,52],[160,24],[170,62]],"#E2483A"),Tt(n,[[60,120],[20,132],[60,144]],"#F2C14E"),te(n,74,160,12,20,"#E2483A"),n.strokeStyle="#F2C14E",n.lineWidth=9,n.beginPath(),n.moveTo(150,320),n.lineTo(140,360),n.moveTo(200,320),n.lineTo(210,360),n.stroke(),te(n,270,200,40,70,"#EDE6D4",.4)},[.36,.32],14,.5],vaca:[620,460,n=>{te(n,340,220,230,130,"#FBF7EC");for(let[e,t,i]of[[300,180,50],[420,250,40],[240,260,34]])te(n,e,t,i,i*.8,"#2A2A34");for(let e of[190,260,410,480])rt(n,e,300,50,150,16,"#EDE6D4");te(n,140,160,100,92,"#FBF7EC"),te(n,120,220,70,46,"#F2B4C0"),Tt(n,[[80,80],[60,40],[104,72]],"#C9A06A"),Tt(n,[[200,80],[220,40],[176,72]],"#C9A06A")},[.2,.28],18,2.2],cerdo:[480,360,n=>{te(n,250,200,200,120,"#F2A8B8");for(let e of[110,170,300,360])rt(n,e,260,44,90,14,"#E890A4");te(n,120,170,34,24,"#E06A84"),Tt(n,[[160,70],[150,30],[196,70]],"#E890A4"),Tt(n,[[250,70],[270,30],[226,70]],"#E890A4"),n.fillStyle="#B04A64",n.beginPath(),n.arc(110,170,6,0,7),n.arc(130,170,6,0,7),n.fill()},[.3,.34],16,1.4],gorila:[460,520,n=>{te(n,230,320,170,170,"#2E2E38"),te(n,230,160,110,104,"#2E2E38"),te(n,230,190,70,56,"#5A5A68"),rt(n,40,260,70,240,30,"#2E2E38"),rt(n,350,260,70,240,30,"#2E2E38")},[.5,.28],16,1.6],jirafa:[400,900,n=>{rt(n,160,120,70,560,30,"#F2C14E"),te(n,230,700,150,110,"#F2C14E");for(let e of[120,180,290,340])rt(n,e,760,30,140,12,"#E2A83A");te(n,190,110,80,60,"#F2C14E"),rt(n,160,20,12,50,6,"#8A5A2A"),rt(n,210,20,12,50,6,"#8A5A2A"),n.fillStyle="#B5784A";for(let e=0;e<18;e++)n.beginPath(),n.ellipse(170+e%3*25,200+e*30,12,16,0,0,7),n.fill()},[.47,.1],14,1.8],lobo:[560,420,n=>{te(n,300,260,190,100,"#8A8E9A"),te(n,300,300,120,50,"#C8CCD4");for(let e of[160,220,360,420])rt(n,e,320,36,100,14,"#7A7E8A");te(n,140,170,96,90,"#8A8E9A"),Tt(n,[[80,120],[90,40],[130,100]],"#7A7E8A"),Tt(n,[[200,120],[190,40],[150,100]],"#7A7E8A"),Tt(n,[[60,190],[10,210],[70,230]],"#8A8E9A"),n.strokeStyle="#8A8E9A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(480,250),n.quadraticCurveTo(540,300,530,370),n.stroke()},[.26,.38],18,1.4],leon:[600,460,n=>{te(n,340,280,200,110,"#E2A83A");for(let e of[200,260,400,460])rt(n,e,330,44,120,16,"#D29A30");te(n,170,200,150,150,"#A8642A"),te(n,170,210,96,92,"#E2A83A"),te(n,170,260,30,20,"#7A4A2A"),n.strokeStyle="#E2A83A",n.lineWidth=16,n.beginPath(),n.moveTo(530,250),n.quadraticCurveTo(600,300,580,380),n.stroke()},[.28,.4],18,2],pulpo:[420,420,n=>{te(n,210,150,130,120,"#E8667F"),n.strokeStyle="#E8667F",n.lineWidth=26,n.lineCap="round";for(let e=0;e<8;e++)n.beginPath(),n.moveTo(110+e*28,240),n.quadraticCurveTo(80+e*36+Math.sin(e)*40,340,60+e*44,400),n.stroke()},[.5,.34],18,1],hormiga:[300,300,n=>{te(n,230,190,60,46,"#3A2A2A"),te(n,150,180,40,34,"#3A2A2A"),te(n,80,150,50,46,"#3A2A2A"),n.strokeStyle="#3A2A2A",n.lineWidth=7;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(140+e*20,200),n.lineTo(110+e*40,280),n.stroke();n.beginPath(),n.moveTo(70,110),n.lineTo(40,40),n.moveTo(90,108),n.lineTo(110,40),n.stroke()},[.27,.5],13,.35],ciervo:[520,520,n=>{te(n,300,300,170,80,"#B5784A"),te(n,300,330,110,40,"#E9C49A");for(let e of[170,220,360,410])rt(n,e,330,26,180,12,"#9A6238");rt(n,120,120,60,200,26,"#B5784A"),te(n,130,110,70,56,"#B5784A"),te(n,80,130,30,22,"#3A2A22"),Tt(n,[[150,70],[200,30],[170,90]],"#9A6238"),n.strokeStyle="#7A5230",n.lineWidth=12,n.lineCap="round",n.beginPath(),n.moveTo(120,60),n.lineTo(90,10),n.moveTo(105,35),n.lineTo(60,25),n.moveTo(150,60),n.lineTo(180,8),n.moveTo(165,32),n.lineTo(210,22),n.stroke(),te(n,470,270,26,20,"#F4F0E4")},[.25,.2],18,1.4],alce:[600,560,n=>{te(n,340,300,200,110,"#5A3E2A");for(let e of[190,250,400,460])rt(n,e,360,34,190,14,"#4A3222");rt(n,110,150,90,200,36,"#5A3E2A"),te(n,110,160,80,66,"#5A3E2A"),te(n,60,200,54,46,"#6A4A34"),te(n,40,200,12,10,"#2A1A12"),n.fillStyle="#C8AE84",n.beginPath(),n.ellipse(70,70,70,30,-.3,0,7),n.ellipse(170,70,70,30,.3,0,7),n.fill()},[.2,.28],16,2],jabali:[480,340,n=>{te(n,250,190,190,110,"#5E4A3E"),n.fillStyle="#4A3A30";for(let e=0;e<9;e++)Tt(n,[[150+e*22,90],[160+e*22,60],[172+e*22,92]],"#4A3A30");for(let e of[110,170,300,360])rt(n,e,250,40,90,14,"#4A3A30");te(n,90,200,70,60,"#5E4A3E"),te(n,30,220,34,28,"#7A6050"),Tt(n,[[50,240],[30,200],[62,236]],"#F4F0E4"),Tt(n,[[100,130],[90,100],[126,136]],"#4A3A30")},[.18,.5],14,1.2],caballo:[620,560,n=>{te(n,330,280,200,100,"#8A5A3A");for(let e of[190,240,400,450])rt(n,e,320,34,230,14,"#7A4A2E");rt(n,120,100,80,220,36,"#8A5A3A"),n.save(),n.translate(110,110),n.rotate(-.5),rt(n,-50,-40,160,66,30,"#8A5A3A"),n.restore(),n.fillStyle="#2A1A12",n.fillRect(170,70,30,200),Tt(n,[[110,60],[120,20],[140,64]],"#7A4A2E"),n.strokeStyle="#2A1A12",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],16,2.2]},nl={perro:[[.35,.39],.3],viejo:[[.35,.39],.3],gato:[[.43,.39],.34],loro:[[.5,.32],.4],paloma:[[.25,.37],.24],mosquito:[[.3,.5],.2],pradera:[[.5,.3],.36],abeja:[[.21,.54],.24],delfin:[[.2,.5],.12],elefante:[[.28,.38],.2],cachalote:[[.12,.45],.06],pollo:[[.37,.33],.32],vaca:[[.22,.33],.2],cerdo:[[.3,.4],.18],gorila:[[.5,.29],.3],jirafa:[[.47,.12],.3],lobo:[[.25,.4],.22],leon:[[.28,.44],.22],pulpo:[[.5,.34],.4],hormiga:[[.27,.48],.26]};Object.assign(nl,{ciervo:[[.24,.2],.14],alce:[[.18,.3],.12],jabali:[[.17,.55],.14],caballo:[[.22,.2],.1]});for(let n in nl)xo[n][3]=nl[n][0],xo[n][4]=nl[n][1];xo.pato=[380,400,n=>{te(n,210,280,150,100,"#F6D44A"),te(n,290,250,70,50,"#E8BC30",-.4),te(n,130,140,86,82,"#F6D44A"),te(n,40,160,56,22,"#F2913A"),te(n,46,172,46,14,"#E07A2A"),n.strokeStyle="#F2913A",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(180,370),n.lineTo(170,398),n.moveTo(240,370),n.lineTo(250,398),n.stroke(),Tt(n,[[340,250],[380,220],[360,280]],"#F6D44A")},[.36,.3],.3,1];xo.dragon=[480,440,n=>{te(n,250,300,140,110,"#7BC86A"),te(n,250,330,90,70,"#D8F0B8");for(let e=0;e<4;e++)Tt(n,[[170+e*50,200],[190+e*50,150],[210+e*50,200]],"#F2913A");te(n,380,210,80,50,"#9AD884",-.6),te(n,130,160,100,92,"#7BC86A"),te(n,70,190,46,34,"#9AD884"),Tt(n,[[100,80],[90,30],[130,74]],"#F2913A"),Tt(n,[[160,76],[170,26],[190,80]],"#F2913A"),rt(n,160,380,40,56,18,"#6AB05A"),rt(n,290,380,40,56,18,"#6AB05A"),n.strokeStyle="#7BC86A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(380,330),n.quadraticCurveTo(470,360,450,280),n.stroke(),n.strokeStyle="rgba(0,0,0,.25)",n.lineWidth=4,n.setLineDash([10,8]),n.beginPath(),n.moveTo(250,200),n.lineTo(250,400),n.stroke()},[.28,.34],.3,1.6];xo.caballoB=[620,560,n=>{te(n,330,280,200,100,"#F4F0E8");for(let e of[190,240,400,450])rt(n,e,320,34,230,14,"#E4DED2");rt(n,120,100,80,220,36,"#F4F0E8"),n.save(),n.translate(110,110),n.rotate(-.5),rt(n,-50,-40,160,66,30,"#F4F0E8"),n.restore(),n.fillStyle="#E8D8A8",n.fillRect(170,70,30,200),Tt(n,[[110,60],[120,20],[140,64]],"#E4DED2"),n.strokeStyle="#E8D8A8",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],.1,2.2];var il={},yu=n=>il["e"+n]||(il["e"+n]=de(128,64,e=>{e.clearRect(0,0,128,64),e.fillStyle="#FBF7EC",e.strokeStyle="#FBF7EC",e.lineWidth=9,e.lineCap="round";for(let t of[32,96])if(n==="happy")e.beginPath(),e.arc(t,40,16,Math.PI*1.1,Math.PI*1.9),e.stroke();else if(n==="flat"||n==="shut")e.beginPath(),e.moveTo(t-16,34),e.lineTo(t+16,34),e.stroke();else if(n==="sad")e.beginPath(),e.ellipse(t,36,13,16,0,0,7),e.fill(),e.fillStyle="#1A1A24",e.fillRect(t-16,18,32,10),e.fillStyle="#FBF7EC";else{let i=n==="wide"?17:13;e.beginPath(),e.ellipse(t,32,i,i*1.25,0,0,7),e.fill(),n==="look"&&(e.fillStyle="#1A1A24",e.beginPath(),e.arc(t+5,34,5,0,7),e.fill(),e.fillStyle="#FBF7EC")}}));function Au(n,e={}){let[t,i,s,o,r,a]=xo[n],l=il[n]||(il[n]=de(t,i,s)),c=a*i/t,h=new ie,d=new ie;h.add(d);let u=ue(l,a,c,{shadow:!0});u.position.y=c/2,d.add(u);let p=new D(new fe(r*a,r*a*.5),new Qe({map:yu("open"),transparent:!0,depthWrite:!1}));p.position.set(-a/2+o[0]*a,c-o[1]*c,.01),d.add(p);let g=new D(new en(a*.45,24),new Qe({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.y=.35,g.position.y=.01,h.add(g),e.flip&&(d.scale.x=-1);let E={root:h,card:d,kind:n,h:c,w:a,eye(m){p.material.map=yu(m)},face(m){let f=new L;h.getWorldPosition(f),d.rotation.y=Math.atan2(m.position.x-f.x,m.position.z-f.z)},talk(m,f=!0){u.position.y=c/2+(f?Math.abs(Math.sin(m*14))*c*.015:0),d.scale.y=f?1+Math.sin(m*14)*.012:1},place(m,f,A=0,v=1){return h.position.set(m,A,f),h.scale.setScalar(v),E}};return E}var rs=(n,e,t=200,i=200,s)=>{let o=new D(new fe(t,i),s?new pe({map:s,roughness:.95}):_(e,{roughness:1}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},Jh=(n,e=1)=>{n.add(new me("#E9EEFF","#B08A6A",1.05*e)),n.add(Ue("#FFD29A",3*e,[-14,16,10],20,70))},se={sala:(n,e)=>pr(n,{wall:e.wall||"#2F6E68",night:e.night,win:e.win??!0}),quarto:(n,e)=>{pr(n,{wall:"#9A4632",night:e.night}),n.add(S(2.4,.45,3.2,_("#6B4A33"),-1.7,.25,-1.4)),n.add(S(2.3,.3,3,_("#F3EEE4"),-1.7,.6,-1.4)),n.add(S(2.38,.22,2,_("#4A86C7",{roughness:.9}),-1.7,.8,-.7)),n.add(S(.8,.22,.5,_("#FFFFFF"),-1.7,.82,-2.5))},rua:(n,e)=>mr(n,{seed:e.seed||0,night:e.night,dusk:e.dusk}),parque:(n,e)=>{n.fog=new ye(e.dusk?"#E8A880":"#F2D8B8",.02),Ke(n,-100,500,200,e.dusk?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFD8DC"],[1,"#FFE7BE"]]),ri(n,-80,400,40,["#B89AA0","#A98E9A","#9A8592"],!!e.dusk,5),rs(n,"#7A9A50");for(let t=0;t<12;t++)_t(n,-12+t*2.3,-7-t%3*2.5,1.4,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],t);n.add(S(2.4,.1,.5,_("#8E6242"),-3.4,.5,-2.2)),n.add(S(2.4,.5,.08,_("#8E6242"),-3.4,.8,-2.45));for(let t=0;t<3;t++)ja(n,-6+t*6,-4,1,!!e.dusk);n.add(new me("#E9EEFF","#B08A6A",1)),n.add(Ue(e.dusk?"#FFB080":"#FFD29A",e.dusk?2.2:3,[-10,12,8],14,50))},plaza:(n,e)=>{mr(n,{seed:e.seed||2}),rs(n,"",60,60,mu("#B49F8C",24,24)).position.set(0,.01,-10)},granja:(n,e)=>{n.fog=new ye("#F2D8B8",.012),Ke(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),rs(n,"#8AAA58");let t=new ie;t.add(S(6,4,5,_("#B5402E"),0,2,0));let i=new D(new Xe(.01,4.4,2.2,4),_("#5A3A2A"));i.rotation.y=Math.PI/4,i.scale.z=.8,i.position.y=5.1,t.add(i),t.add(S(2,2.6,.1,_("#F4F0E4"),0,1.3,2.51)),t.position.set(-4,0,-12),n.add(t);for(let s=0;s<16;s++)n.add(S(.1,1,.1,_("#C9A06A"),-10+s*1.3,.5,-4));n.add(S(20,.08,.06,_("#C9A06A"),0,.9,-4)),n.add(S(20,.08,.06,_("#C9A06A"),0,.5,-4));for(let s=0;s<6;s++)_t(n,6+s*3,-16-s%2*3,1.6,void 0,s);Jh(n)},sabana:(n,e)=>{n.fog=new ye("#F2C890",.01),Ke(n,-300,900,300,[[0,"#E89A5A"],[.6,"#F6C888"],[1,"#FFE8B8"]]);let t=ze("#FFF0C0",40,.9);t.position.set(-30,20,-200),t.material.fog=!1,n.add(t),rs(n,"#C8A858");for(let i=0;i<6;i++){let s=new ie;s.add(S(.3,3,.3,_("#5A3A22"),0,1.5,0));let o=new D(new Xe(2.6,2.2,.6,12),_("#6E8A40"));o.position.y=3.2,s.add(o),s.position.set(-20+i*9,0,-14-i%3*8),n.add(s)}n.add(new me("#FFE8C8","#8A6A3A",1)),n.add(Ue("#FFD8A0",3,[-20,14,-10],30,90))},pradera:(n,e)=>{n.fog=new ye("#F2E2C0",.012),Ke(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#F6E8C8"]]),rs(n,"#B8B070");for(let t=0;t<14;t++){let i=new D(new at(.55,16,10,0,Math.PI*2,0,Math.PI/2),_("#A88A5A"));i.scale.y=.4,i.position.set(-8+t%7*2.6,0,-1-Math.floor(t/7)*4-t%3),n.add(i)}Jh(n)},mar:(n,e)=>{KE(n,e.deep?"#04182E":"#0A3A5A"),n.fog=new ye(e.deep?"#06223E":"#0E4A6A",e.deep?.04:.06);let t=rs(n,"#C8B48A");if(t.position.y=-3,!e.deep){let s=Ee(5);for(let o=0;o<30;o++){let r=new D(new Qt(.2+s()*.3,.8+s()*1.4,7),_(["#E8667F","#F2A766","#B47AFF","#36AEA2"][o%4]));r.position.set((s()-.5)*14,-2.6,-2-s()*12),n.add(r)}}for(let s=0;s<7;s++){let o=Bi(1.6,16,"#BFEFFF",e.deep?.05:.12);o.position.set(-6+s*2,5,-6),o.rotation.set(0,0,.25),n.add(o)}let i=[];for(let s=0;s<60;s++){let o=ze("#DFF8FF",.08,.7);n.add(o),i.push(o)}n.userData.bub=i,n.add(new me("#9FE0FF","#2A4A5A",e.deep?.5:1)),n.add(Ue("#BFEFFF",e.deep?.6:1.4,[0,20,4],14,40))},lab:(n,e)=>{n.fog=new ye("#162238",.04),n.add(Bn(16,20,"#2A3348","#232B3E",6)),n.add(S(16,6,.3,_("#2E3A52"),0,3,-3.2));for(let o=0;o<4;o++){let r=mt(.6,3,"#9FC8FF",1.4);r.rotation.x=Math.PI/2,r.position.set(-3+o*2,4.2,-1),n.add(r)}let t=mt(2.6,1.4,"#7FD08A",.5);t.position.set(0,2.8,-3.03),n.add(t);let i=de(520,280,o=>{o.fillStyle="#0A1A12",o.fillRect(0,0,520,280),o.strokeStyle="#7FD08A",o.lineWidth=4,o.beginPath();for(let r=0;r<520;r++)o.lineTo(r,140+Math.sin(r*.08)*40*Math.sin(r*.013));o.stroke()}),s=new D(new fe(2.5,1.3),new Qe({map:i}));s.position.set(0,2.8,-3.02),n.add(s),n.add(new me("#6E86C8","#101420",.8)),n.add(Ue("#BFD4FF",1.4,[3,6,5],8,30))},hall:(n,e)=>{n.fog=new ye("#1E2236",.02),rs(n,"#2F4A7A"),n.add(S(30,10,.3,_("#E8E2D2"),0,5,-8));let t=de(512,512,o=>{o.clearRect(0,0,512,512),o.strokeStyle="#4A86C7",o.lineWidth=16,o.beginPath(),o.arc(256,256,200,0,7),o.stroke();for(let r=1;r<4;r++)o.beginPath(),o.arc(256,256,r*55,0,7),o.stroke();o.beginPath(),o.moveTo(56,256),o.lineTo(456,256),o.moveTo(256,56),o.lineTo(256,456),o.stroke()}),i=ue(t,4,4);i.position.set(0,6,-7.8),n.add(i);let s=new D(new Ot(4,.35,10,48),_("#8E6242"));s.rotation.x=Math.PI/2,s.position.set(0,.8,-1),n.add(s);for(let o=0;o<8;o++){let r=new qe("#FFE8C0",5,10,1.6);r.position.set(-6+o*1.8,6,0),n.add(r)}n.add(new me("#E8E8FF","#3A3A50",.9)),n.add(Ue("#FFF0D8",1.6,[4,10,8],12,40))},super:(n,e)=>{n.fog=new ye("#E6E2D6",.03),n.add(Bn(9,40));for(let i of[-1,1]){n.add(S(.7,4.2,30,_("#8F96A3"),i*3.6,2.1,-10));for(let s=0;s<4;s++)n.add(S(1.2,.05,30,_("#DDE0E4"),i*3,.5+s*.9,-10))}let t=Ee(3);for(let i=0;i<160;i++){let s=i%2?1:-1;t()<.55||n.add(S(.3,.3,.4,_(["#3F8A52","#6E9A50","#E8843E","#C64236","#F2C14E"][i%5]),s*3,.7+Math.floor(t()*4)*.9,-i*.18))}for(let i=0;i<6;i++){let s=mt(1,2.6,"#FFF6DE",1.6);s.rotation.x=Math.PI/2,s.position.set(0,4.6,2-i*5),n.add(s)}n.add(new me("#FFFFFF","#B9B3A6",1)),n.add(Ue("#FFF6E0",.8,[1,8,6],10,30))},zoo:(n,e)=>{se.parque(n,{});for(let t=0;t<12;t++)n.add(S(.08,1.4,.08,_("#3A3A40",{metalness:.5}),-4+t*.7,.7,1.2));n.add(S(8,.08,.08,_("#3A3A40"),0,1.35,1.2))},noite:(n,e)=>{pr(n,{night:!0,wall:"#3A3050"})},ruina:(n,e)=>{n.fog=new ye("#8A8070",.03),Ke(n,-100,400,160,[[0,"#7A8A9A"],[1,"#C8C0B0"]]),rs(n,"#8A8070");let t=Ee(8);for(let i=0;i<40;i++){let s=S(.4+t()*1.6,.3+t()*1,.4+t()*1.4,_(["#9A9088","#8A8078","#B0A898"][i%3]),(t()-.5)*10,.3,-1-t()*8);s.rotation.set(t(),t()*3,t()*.4),n.add(s)}Jh(n,.8)}};function KE(n,e){n.background=new ne(e)}function jE(n,e={}){let t=Xh({outfit:e.outfit||"hero",hair:e.hair,hairc:e.hairc,lash:!!e.lash,glasses:e.glasses,glow:e.glow??.14});return t.place(e.x||0,e.z||0,e.y||0,e.s||1),t.tint(e.tint||"#FFF0DC"),n.add(t.root),t}var ey=(n,e,t)=>{if(!n)return t;let i=t;for(let[s,o]of n)e>=s&&(i=o);return i};function Qh(n,e,t){let i=ou(n,e,t.bg||"#F1C39A",t.fov||32),s=i.scene;(se[t.amb]||(()=>{}))(s,t.ambo||{});let o=(t.atores||[]).map(a=>{let l=a.tipo==="humano"?jE(s,a):(()=>{let c=Au(a.tipo,a);return c.place(a.x||0,a.z||0,a.y||0,a.s||1),s.add(c.root),c})();return{a,k:l}}),r=t.extra?t.extra(s,i,o.map(a=>a.k)):null;return i.update=(a,l)=>{Yh.value=a;let c=i.camera,h=s.userData.bub;h&&h.forEach((g,E)=>g.position.set(-4+E%12*.7,-2.5+(l*.5+E*.13)%7,-2-E%5*1.5));let d=Qa(t.cam.map(([g,E])=>[g,E]),l),u=Qa(t.cam.map(([g,,E])=>[g,E]),l);ru(c,d,u,0);for(let{a:g,k:E}of o){if(g.move){let f=g.move(l);E.root.position.set(f[0],f[1],f[2])}E.face(c),E.eye(ey(g.eyes,l,g.tipo==="humano"?"look":"open"));let m=(g.talk||[]).some(([f,A])=>l>=f&&l<A);g.tipo==="humano"?g.pose?g.pose(E,l):E.pose({armL:[12,8],armR:[m?50+Math.sin(l*8)*15:12,m?30:8],bob:m?Math.abs(Math.sin(l*8))*.015:0}):(E.talk(l,m),g.pose&&g.pose(E,l))}return s.userData.tick&&s.userData.tick(l,a,c),r&&r.update&&r.update(l,a,c),{focus:t.f?Qa(t.f,l):5,range:t.range??2.4,blur:t.blur??12,bloom:.3,bloomT:.92,vig:.45,exposure:1.02,...t.look||{},...t.lookFn?t.lookFn(l):{}}},i}function vu(n,e,t,i="#E8667F"){n.add(S(2.2,.45,3,_("#6B4A33"),e,.25,t)),n.add(S(2.1,.3,2.8,_("#F3EEE4"),e,.6,t)),n.add(S(2.18,.2,1.9,_(i,{roughness:.9}),e,.8,t+.5)),n.add(S(2.2,1.3,.16,_("#5A3C28"),e,.9,t-1.55)),n.add(S(.8,.2,.45,_("#FFFFFF"),e-.5,.82,t-1.1)),n.add(S(.8,.2,.45,_("#F6E6C8"),e+.5,.82,t-1.1))}function _u(n,e={}){let{w:t=640,h:i=400,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64,font:a="800",tail:l="left"}=e;return de(t,i,c=>{c.clearRect(0,0,t,i),c.fillStyle=s,c.strokeStyle="#2A2A34",c.lineWidth=8,c.beginPath(),c.ellipse(t/2,i*.42,t*.46,i*.37,0,0,7),c.fill(),c.stroke();let h=l==="left"?t*.3:t*.7;for(let[u,p,g]of[[h,i*.86,20],[h+(l==="left"?-40:40),i*.96,11]])c.beginPath(),c.arc(u,p,g,0,7),c.fill(),c.stroke();c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.font=`${a} ${r}px Inter`;let d=Array.isArray(n)?n:[n];d.forEach((u,p)=>c.fillText(u,t/2,i*.42+(p-(d.length-1)/2)*r*1.15))})}function Tu(n,e={}){let{w:t=640,h:i=300,size:s=66}=e;return de(t,i,o=>{o.clearRect(0,0,t,i),o.fillStyle="#FFFFFF",o.strokeStyle="#2A2A34",o.lineWidth=8,o.beginPath(),o.roundRect(10,10,t-20,i*.72,40),o.fill(),o.stroke(),o.beginPath(),o.moveTo(t*.3,i*.72+6),o.lineTo(t*.26,i*.98),o.lineTo(t*.42,i*.72+6),o.fill(),o.stroke(),o.fillStyle="#2A2A34",o.font=`800 ${s}px Inter`,o.textAlign="center",o.textBaseline="middle";let r=Array.isArray(n)?n:[n];r.forEach((a,l)=>o.fillText(a,t/2,i*.38+(l-(r.length-1)/2)*s*1.15))})}function gr(n,e="#F2C14E",t=140,i=256,s=200){return de(i,s,o=>{o.clearRect(0,0,i,s),o.font=`900 ${t}px Fraunces`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=12,o.strokeStyle="#2A2A34",o.strokeText(n,i/2,s/2),o.fillStyle=e,o.fillText(n,i/2,s/2)})}function ty(n,e,t={}){let{S:i=256,vazio:s=!1,face:o="#FBF7EC",rim:r="#2A2A34"}=t;n.clearRect(0,0,i,i);let a=i*.46;if(n.save(),n.translate(i/2,i/2),s){n.fillStyle="rgba(255,232,205,.35)",n.beginPath(),n.arc(0,0,a*.95,0,7),n.fill(),n.setLineDash([14,12]),n.strokeStyle="#FFF0D8",n.lineWidth=9,n.beginPath(),n.arc(0,0,a*.95,0,7),n.stroke(),n.restore();return}n.fillStyle=r,n.beginPath(),n.arc(0,0,a,0,7),n.fill(),n.fillStyle=o,n.beginPath(),n.arc(0,0,a*.86,0,7),n.fill(),n.fillStyle=r;for(let c=0;c<12;c++){let h=c/12*Math.PI*2;n.save(),n.rotate(h),n.fillRect(-4,-a*.8,8,c%3?a*.1:a*.18),n.restore()}let l=(c,h,d)=>{n.save(),n.rotate(c),n.fillRect(-d/2,-h,d,h+10),n.restore()};l(e%12/12*Math.PI*2,a*.5,12),l(e%1*Math.PI*2,a*.72,7),n.fillStyle="#C9361F",n.beginPath(),n.arc(0,0,10,0,7),n.fill(),n.restore()}function Mu(n=.6,e=3,t={}){let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d"),o=new $n(i);o.colorSpace=Gt;let r=new D(new fe(n,n),new pe({map:o,transparent:!0,alphaTest:.05,side:At,roughness:.7}));return r.set=(a,l={})=>{ty(s,a,{...t,...l}),o.needsUpdate=!0},r.set(e),r}var Er=[0,3.34,12.72,14.92,21.24,22.46,27.7,29.56,33.7,37.92,40.24,45.02,47.2,63.04,72.24,73.6,76.2,80.6,87.26,90.98,94.46,100.08,103.28,106.14,111.92,113.68,119.44,123.7,130.2,134.16,140.12,146.08,149.06,156.88,160.48,162.86,172.5,179.94,182.06,187.36,197.2,203.78,207.72,213.42,216.96,222.56,225.04,229.26,234.46,235.88,242.92,252.58,263.19,269.06,273.94,276.66,284.3,286.94,290.36,293.72,296.34,303.54,304.46,310.14,313.14,324.74,331.22,334.32,338.14,345.96,347.64,351.54,353.66,360.82,364.64,370,372.76,379.5,381.86,385.4,391.32,394.82,403.66,411.94,416.6,420.52,423.62,428.26,433.08,435.42,443.64,446.74,451.12,454.19,456.16,459.6,469.48,473.78,476.02,477.7,483.22,492.38,496.92,498.96,503.26,509.02,514.34,519.34,522.44,527.78,532.14,535.76,539.42,541.34,545.44,549.12,555.66,558.16,570.08,574.96,577.1,581.82,586.1,591.24,594.02,597.96,604.12,609.14,613.12,614.78,616.8],ny=[["ultimo",0],["dia",.4],["de",.62],["clase",.78],["antes",1.06],["de",1.42],["las",1.64],["vacaciones",1.78],["de",2.26],["navidad",2.44],["la",3.34],["profe",3.56],["ha",3.92],["dejado",4.04],["poner",4.34],["musica",4.62],["hay",5.64],["espumillon",5.82],["en",6.36],["la",6.48],["pizarra",6.58],["un",7.44],["arbol",7.56],["de",7.8],["plastico",7.96],["en",8.36],["la",8.52],["esquina",8.62],["y",9.02],["alguien",9.46],["ha",9.72],["traido",9.88],["una",10.18],["bolsa",10.44],["gigante",10.82],["de",11.36],["polvorones",11.52],["todo",12.72],["el",12.9],["mundo",13.1],["esta",13.34],["de",13.64],["buen",13.82],["humor",13.98],["todo",14.92],["el",15.1],["mundo",15.34],["menos",15.72],["tu",16.24],["porque",17.06],["tu",17.36],["llevas",17.66],["toda",18.04],["la",18.38],["manana",18.58],["mirando",18.86],["a",19.38],["una",19.54],["sola",19.76],["persona",20.08],["tu",21.24],["crush",21.95],["y",22.46],["entonces",22.62],["ella",23.04],["se",23.7],["levanta",23.88],["coge",24.78],["algo",25.02],["de",25.26],["su",25.4],["mochila",25.54],["y",25.92],["empieza",26.6],["a",27.04],["caminar",27.24],["hacia",27.7],["tu",28.48],["mesa",28.7],["lleva",29.56],["un",29.82],["paquete",29.98],["envuelto",30.32],["en",30.84],["papel",30.98],["rojo",31.18],["muy",32],["mal",32.42],["envuelto",32.68],["se",33.7],["para",33.92],["delante",34.12],["de",34.58],["ti",34.72],["treinta",35.3],["personas",35.7],["se",36.34],["callan",36.62],["a",36.98],["la",37.06],["vez",37.12],["y",37.92],["dice",38.06],["esto",38.9],["es",39.2],["para",39.4],["ti",39.54],["delante",40.24],["de",40.78],["toda",40.98],["la",41.28],["clase",41.5],["y",42.38],["tu",42.54],["solo",42.7],["puedes",43.02],["pensar",43.38],["una",43.78],["cosa",44],["yo",45.02],["no",45.14],["tengo",45.3],["nada",45.64],["para",46.04],["ella",46.34],["en",47.2],["los",47.38],["proximos",47.5],["minutos",48],["vas",48.34],["a",48.66],["abrir",48.8],["un",48.98],["regalo",49.2],["con",49.54],["treinta",49.99],["personas",50.16],["mirando",50.76],["vas",51.6],["a",51.8],["entrar",51.94],["en",52.16],["panico",52.36],["como",52.78],["nunca",53.04],["y",53.4],["vas",53.9],["a",54.06],["descubrir",54.14],["por",54.64],["que",54.92],["te",55.18],["ha",55.4],["regalado",55.5],["justo",55.98],["eso",56.38],["y",57.4],["al",57.54],["final",57.66],["vas",57.9],["a",58.7],["entender",58.84],["algo",59.1],["que",59.5],["paso",59.66],["hace",59.94],["meses",60.14],["y",60.5],["que",60.94],["tu",61.08],["habias",61.34],["olvidado",61.92],["si",63.04],["te",63.24],["gustan",63.36],["estas",63.68],["historias",63.9],["de",64.44],["y",65.087],["si",65.493],["suscribete",65.9],["y",66.6],["activa",66.76],["la",67.12],["campanita",67.2],["porque",68.14],["esta",68.44],["navidad",68.74],["el",69.2],["regalo",69.62],["mas",69.98],["raro",70.32],["va",70.68],["a",71],["ser",71.1],["el",71.24],["mejor",71.4],["vamos",72.24],["alla",72.5],["capitulo",73.6],["uno",74.64],["el",75.1],["paquete",75.22],["lo",76.2],["coges",76.5],["con",76.82],["las",77.04],["dos",77.24],["manos",77.4],["pesa",78.32],["poco",78.6],["es",79.46],["blandito",79.6],["el",80.6],["papel",80.76],["esta",81.02],["arrugado",81.38],["tiene",82.42],["demasiado",82.64],["celo",83.14],["y",84.04],["el",84.22],["lazo",84.36],["esta",84.64],["pegado",84.86],["con",85.26],["mas",85.5],["celo",85.92],["todavia",86.26],["alguien",87.26],["al",87.94],["fondo",88.1],["grita",88.8],["uuuuuh",90.05],["tu",90.98],["mejor",91.24],["amigo",91.52],["te",91.74],["mira",91.98],["y",92.2],["levanta",92.36],["las",92.76],["cejas",92.94],["tres",93.22],["veces",93.56],["la",94.46],["profe",94.68],["hace",95.06],["como",95.26],["que",95.54],["no",95.7],["ve",95.86],["nada",95.98],["pero",96.68],["esta",96.92],["mirando",97.22],["todos",98.26],["estan",98.56],["mirando",99.02],["tu",100.08],["miras",100.24],["el",100.62],["paquete",100.74],["ella",101.66],["te",101.94],["mira",102.3],["a",102.52],["ti",102.72],["no",103.28],["hace",103.52],["falta",103.68],["que",103.92],["lo",104.1],["abras",104.24],["ahora",104.5],["dice",105.28],["pero",106.14],["la",106.3],["clase",106.46],["entera",106.72],["empieza",107.14],["a",107.52],["gritar",107.76],["que",108.12],["lo",108.7],["abra",108.88],["que",109.62],["lo",109.74],["abra",109.92],["que",110.66],["lo",110.82],["abra",111.02],["ya",111.92],["no",112.22],["hay",112.4],["escapatoria",112.58],["notas",113.68],["el",114.12],["corazon",114.24],["en",114.66],["las",114.84],["orejas",114.98],["las",115.9],["manos",116.04],["te",116.32],["sudan",116.54],["tanto",116.9],["que",117.18],["el",117.44],["papel",117.58],["se",117.8],["te",118.06],["pega",118.2],["a",118.46],["los",118.62],["dedos",118.74],["y",119.44],["tu",119.64],["cabeza",119.76],["empieza",120.06],["a",120.38],["hacer",120.68],["una",120.86],["lista",121],["de",121.3],["todo",121.5],["lo",121.82],["que",122.06],["podria",122.18],["salir",122.54],["mal",122.86],["y",123.7],["si",123.84],["es",123.96],["algo",124.14],["vergonzoso",124.32],["y",125.62],["si",125.72],["es",125.86],["una",126],["broma",126.14],["y",127.06],["si",127.14],["pones",127.24],["cara",127.48],["rara",127.76],["sin",128.06],["querer",128.28],["y",128.58],["ella",128.84],["se",129.04],["da",129.18],["cuenta",129.3],["y",130.2],["si",130.34],["es",130.48],["un",130.62],["regalo",130.76],["de",131.08],["amigos",131.26],["y",132.22],["tu",132.28],["te",132.48],["emocionas",132.68],["demasiado",133.24],["treinta",134.16],["personas",134.72],["un",135.98],["paquete",136.22],["y",137.36],["tu",137.44],["sin",138.14],["saber",138.3],["que",138.64],["cara",138.92],["poner",139.22],["pero",140.12],["antes",140.4],["de",140.68],["abrirlo",140.86],["tu",141.72],["cerebro",141.82],["hace",142.22],["algo",142.54],["raro",142.8],["se",143.74],["fija",143.98],["en",144.36],["el",144.56],["papel",144.68],["capitulo",146.08],["dos",146.99],["el",147.4],["papel",147.6],["arrugado",147.92],["esta",149.06],["fatal",149.46],["envuelto",150.08],["se",151.1],["ve",151.28],["que",151.38],["lo",151.54],["ha",151.66],["hecho",151.76],["ella",152.02],["sola",152.7],["probablemente",153.52],["anoche",154.24],["probablemente",155.1],["con",155.8],["prisa",156.04],["y",156.88],["en",157.04],["vez",157.2],["de",157.36],["decepcionarte",157.56],["te",158.8],["hace",159.08],["ilusion",159.28],["y",160.48],["esto",160.64],["tiene",160.94],["una",161.32],["explicacion",161.56],["en",162.86],["el",163.04],["ano",163.14],["dos",163.565],["mil",163.83],["veinte",164.095],["unos",164.36],["investigadores",164.58],["de",165.34],["la",165.54],["universidad",165.62],["de",166.22],["nevada",166.36],["estudiaron",166.68],["algo",167.4],["que",167.66],["parece",167.82],["una",168.16],["tonteria",168.42],["como",169.42],["afecta",169.62],["el",170.16],["papel",170.26],["de",170.5],["regalo",170.72],["a",171.1],["lo",171.22],["que",171.3],["sentimos",171.42],["dieron",172.5],["regalos",172.8],["a",173.32],["cientos",173.46],["de",173.82],["personas",174.04],["a",174.96],["unas",175.16],["muy",175.7],["bien",175.82],["envueltos",176.04],["a",176.94],["otras",177.04],["con",177.72],["el",177.84],["papel",177.98],["arrugado",178.24],["y",178.84],["torcido",179.04],["y",179.94],["descubrieron",180.06],["algo",180.76],["curioso",181],["cuando",182.06],["el",182.26],["regalo",182.44],["venia",182.74],["de",183.14],["un",183.28],["amigo",183.46],["a",184.16],["la",184.24],["gente",184.28],["le",184.54],["gustaba",184.76],["mas",185.16],["si",185.44],["estaba",185.68],["mal",186],["envuelto",186.34],["por",187.36],["que",187.56],["porque",188.22],["un",188.56],["envoltorio",188.8],["perfecto",189.4],["sube",190.04],["mucho",190.42],["las",190.78],["expectativas",191.02],["esperas",192.3],["algo",192.84],["increible",193.1],["y",194.2],["es",194.4],["muy",194.54],["facil",194.7],["que",195.1],["lo",195.32],["de",195.44],["dentro",195.56],["te",195.9],["decepcione",196.12],["en",197.2],["cambio",197.36],["un",198.08],["papel",198.18],["arrugado",198.42],["baja",198.96],["las",199.42],["expectativas",199.64],["y",200.8],["cualquier",200.94],["cosa",201.2],["que",201.62],["haya",201.86],["dentro",202.04],["te",202.4],["parece",202.62],["mejor",202.94],["asi",203.78],["que",204.04],["ese",204.28],["papel",204.52],["lleno",204.86],["de",205.3],["celo",205.44],["juega",206.08],["a",206.64],["su",206.76],["favor",206.9],["pero",207.72],["tu",208],["todavia",208.28],["no",208.76],["lo",209.14],["has",209.28],["abierto",209.46],["y",210.34],["tienes",210.52],["un",210.8],["problema",211.02],["mucho",211.44],["mas",212],["grande",212.3],["capitulo",213.42],["tres",214.47],["tu",214.94],["no",215.12],["tienes",215.54],["nada",215.9],["miras",216.96],["tu",217.46],["mochila",217.56],["un",218.52],["estuche",218.72],["un",219.7],["libro",219.8],["de",220.06],["mates",220.24],["medio",221.02],["bocadillo",221.46],["nada",222.56],["que",222.92],["se",223.16],["parezca",223.3],["a",223.78],["un",223.92],["regalo",224.04],["ella",225.04],["te",225.3],["ha",225.54],["traido",225.64],["algo",226],["y",226.9],["tu",226.98],["no",227.2],["le",227.7],["has",227.86],["traido",227.98],["nada",228.38],["y",229.26],["te",229.34],["sientes",229.46],["fatal",229.92],["como",231.14],["si",231.3],["le",231.46],["debieras",231.58],["algo",232.08],["como",232.694],["si",233.048],["tuvieras",233.401],["una",233.755],["deuda",234.109],["y",234.463],["no",234.816],["es",235.17],["casualidad",235.524],["en",235.877],["mil",236.231],["novecientos",236.585],["setenta",236.939],["y",237.292],["uno",237.646],["un",238],["psicologo",238.5],["llamado",239.02],["dennis",239.34],["regan",240.02],["hizo",240.26],["un",240.68],["experimento",240.86],["muy",241.58],["sencillo",241.86],["los",242.92],["voluntarios",243.14],["creian",243.74],["que",244.24],["estaban",244.44],["participando",244.74],["en",245.5],["un",245.64],["estudio",245.76],["sobre",246.14],["arte",246.44],["pero",247.22],["en",247.48],["la",247.64],["sala",247.76],["habia",248.02],["un",248.32],["actor",248.56],["un",249.36],["tal",249.52],["joe",249.68],["que",250.48],["fingia",250.54],["ser",250.98],["otro",251.2],["voluntario",251.44],["en",252.58],["el",252.7],["descanso",252.82],["joe",253.74],["salia",253.92],["y",254.38],["a",254.9],["veces",254.98],["volvia",255.22],["con",255.78],["dos",256],["refrescos",256.22],["uno",257.32],["para",257.54],["el",257.76],["y",258.06],["otro",258.44],["para",258.66],["el",258.92],["voluntario",259.06],["un",260.14],["regalo",260.3],["pequeno",260.64],["sin",261.42],["que",261.64],["nadie",261.84],["se",262.1],["lo",262.32],["pidiera",262.44],["al",263.19],["final",263.52],["joe",264.3],["le",264.46],["pedia",264.64],["al",264.94],["voluntario",265.08],["un",265.64],["favor",265.88],["que",266.62],["le",266.78],["comprara",266.88],["unos",267.4],["boletos",267.6],["de",268.06],["rifa",268.24],["los",269.06],["que",269.22],["habian",269.38],["recibido",269.62],["el",270.14],["refresco",270.26],["le",270.78],["compraron",270.94],["de",271.76],["media",271.86],["el",272.5],["doble",272.66],["de",272.98],["boletos",273.12],["aunque",273.94],["joe",274.22],["ni",274.6],["siquiera",274.84],["les",275.24],["cayera",275.44],["bien",275.78],["cuando",276.66],["alguien",276.9],["nos",277.22],["da",277.48],["algo",277.64],["sentimos",278.3],["la",278.72],["necesidad",278.98],["de",279.58],["devolverlo",279.7],["es",280.78],["una",280.98],["de",281.16],["las",281.28],["reglas",281.42],["mas",281.76],["fuertes",282.16],["que",282.7],["tenemos",282.84],["los",283.18],["humanos",283.4],["y",284.3],["ahora",284.54],["mismo",284.72],["tu",285.12],["estas",285.48],["en",285.84],["numeros",286.1],["rojos",286.46],["ella",286.94],["espera",287.74],["la",288.88],["clase",289],["espera",289.38],["no",290.36],["hay",290.64],["mas",290.82],["remedio",291.04],["hay",291.98],["que",292.2],["abrirlo",292.32],["capitulo",293.72],["cuatro",294.18],["lo",295.16],["abres",295.42],["rompes",296.34],["el",296.76],["papel",296.9],["despacio",297.88],["muy",299.08],["despacio",299.34],["treinta",300.4],["personas",300.82],["contienen",301.48],["la",302.1],["respiracion",302.32],["y",303.54],["dentro",303.72],["hay",304],["una",304.46],["bufanda",305.3],["verde",306.38],["y",306.86],["roja",306.98],["de",307.825],["lana",308.27],["hecha",308.715],["a",309.16],["mano",309.34],["y",310.14],["es",310.3],["la",310.46],["bufanda",310.62],["mas",311.06],["fea",311.54],["que",311.96],["has",312.1],["visto",312.28],["en",312.56],["tu",312.78],["vida",312.9],["un",313.14],["lado",313.88],["es",314.16],["mas",314.4],["ancho",314.56],["que",314.9],["el",315.06],["otro",315.22],["hay",315.92],["agujeros",316.12],["donde",316.6],["no",316.88],["deberia",317.22],["haberlos",317.66],["y",318.54],["en",318.76],["una",318.84],["punta",319],["hay",319.42],["un",319.62],["dibujo",319.74],["que",320.24],["puede",320.32],["ser",320.58],["un",320.9],["reno",321.12],["o",321.86],["un",322.2],["perro",322.34],["o",323.1],["una",323.46],["patata",323.68],["alguien",324.74],["suelta",325.12],["una",325.56],["risa",325.74],["luego",326.6],["otro",326.92],["y",327.82],["en",327.94],["dos",328.12],["segundos",328.24],["media",328.74],["clase",329.22],["se",329.66],["esta",329.92],["riendo",330.2],["tu",331.22],["miras",331.38],["la",331.82],["bufanda",331.94],["la",332.96],["miras",333.06],["a",333.44],["ella",333.56],["ella",334.32],["esta",334.58],["roja",334.94],["muy",335.88],["roja",336.28],["y",337.24],["mira",337.4],["al",337.66],["suelo",337.84],["la",338.14],["he",338.98],["hecho",339.16],["yo",339.4],["dice",340.16],["bajito",340.46],["es",341.52],["la",341.68],["primera",341.84],["vez",342.1],["que",342.38],["hago",342.58],["una",342.8],["me",343.68],["ha",343.86],["costado",343.96],["tres",344.42],["semanas",344.72],["las",345.96],["risas",346.22],["se",346.62],["apagan",346.8],["y",347.64],["tu",347.88],["haces",348.08],["lo",348.6],["unico",348.82],["que",349.16],["se",349.36],["te",349.48],["ocurre",349.58],["te",350.5],["pones",350.62],["la",350.94],["bufanda",351.16],["delante",351.54],["de",352.66],["todos",352.82],["te",353.66],["da",353.88],["tres",354.02],["vueltas",354.36],["al",354.8],["cuello",355],["pica",355.92],["un",356.1],["poco",356.3],["huele",357.14],["a",357.36],["suavizante",357.79],["y",358.12],["a",358.42],["algo",358.5],["dulce",358.74],["como",359.18],["a",359.74],["galletas",359.88],["te",360.82],["queda",361.06],["fatal",361.36],["lo",362.42],["sabes",362.6],["ellos",363.22],["lo",363.6],["saben",363.78],["pero",364.64],["levantas",364.9],["la",365.36],["barbilla",365.52],["y",365.96],["dices",366.6],["es",367.06],["la",367.28],["mejor",367.44],["bufanda",367.76],["que",368.2],["me",368.42],["han",368.56],["regalado",368.66],["nunca",369.18],["y",370],["lo",370.22],["raro",370.32],["es",370.62],["que",371.04],["no",371.2],["estas",371.4],["mintiendo",371.68],["silencio",372.76],["y",374.04],["entonces",374.2],["alguien",375.1],["al",375.46],["fondo",375.68],["empieza",375.94],["a",376.46],["aplaudir",376.7],["y",377.62],["otro",377.78],["y",378.56],["otro",378.68],["hasta",379.5],["la",379.78],["profe",379.98],["aplaude",380.4],["capitulo",381.86],["cinco",382.82],["lo",383.32],["que",383.48],["vale",383.64],["un",383.88],["regalo",384.1],["tu",385.4],["mejor",385.6],["amigo",385.84],["se",386.12],["acerca",386.42],["y",386.8],["te",387.02],["susurra",387.12],["tio",388.14],["eso",388.86],["no",389],["le",389.18],["ha",389.3],["costado",389.36],["ni",389.8],["cinco",390.19],["euros",390.4],["y",391.32],["tienes",391.48],["un",391.76],["segundo",392],["de",392.44],["duda",392.66],["importa",393.52],["en",394.82],["dos",395.42],["mil",395.68],["nueve",395.94],["dos",396.2],["investigadores",396.32],["de",397.04],["las",397.26],["universidades",397.4],["de",398.04],["stanford",398.28],["y",398.64],["columbia",398.94],["francis",399.74],["flynn",400.04],["y",400.38],["gabrielle",400.82],["adams",400.92],["estudiaron",401.72],["justo",402.28],["eso",402.76],["preguntaron",403.66],["a",404.18],["muchas",404.34],["parejas",404.58],["que",405.1],["se",405.3],["habian",405.42],["comprometido",405.68],["cuanto",406.42],["habia",407.1],["costado",407.34],["el",407.84],["anillo",408],["y",408.82],["a",408.86],["los",408.92],["que",409.06],["lo",409.18],["habian",409.28],["recibido",409.54],["cuanto",410.52],["lo",410.8],["apreciaban",410.9],["los",411.94],["que",412.14],["lo",412.3],["habian",412.4],["regalado",412.64],["creian",413.24],["que",413.76],["cuanto",413.96],["mas",414.18],["caro",414.58],["mas",415.22],["ilusion",415.773],["haria",416.187],["pero",416.6],["a",416.86],["los",416.98],["que",417.12],["lo",417.22],["recibian",417.34],["el",418.22],["precio",418.34],["casi",418.66],["les",419.08],["daba",419.38],["igual",419.62],["y",420.52],["lo",420.68],["mismo",420.76],["pasaba",420.94],["con",421.4],["otros",421.64],["regalos",421.84],["de",422.34],["cumpleanos",422.46],["el",423.62],["que",423.76],["regala",423.88],["piensa",424.54],["en",424.76],["el",424.9],["precio",425],["el",425.76],["que",425.9],["recibe",426.02],["piensa",426.8],["en",427.1],["el",427.24],["detalle",427.36],["asi",428.26],["que",428.56],["no",428.84],["no",429.88],["importa",430.12],["que",430.52],["no",430.72],["le",430.86],["haya",430.96],["costado",431.12],["ni",431.62],["cinco",431.99],["euros",432.2],["le",433.08],["ha",433.28],["costado",433.36],["tres",434.01],["semanas",434.2],["y",435.42],["entonces",435.6],["mientras",436.46],["te",436.74],["colocas",437.02],["la",437.4],["bufanda",437.56],["notas",438.46],["algo",438.74],["en",439.04],["una",439.22],["punta",439.38],["una",440.46],["etiqueta",440.64],["cosida",441.78],["a",442.28],["mano",442.5],["capitulo",443.64],["seis",444.73],["la",445.18],["etiqueta",445.42],["le",446.74],["das",446.94],["la",447.1],["vuelta",447.26],["tiene",448.14],["algo",448.34],["escrito",448.62],["con",449.5],["letra",449.62],["pequenita",449.9],["para",451.12],["que",451.32],["no",451.48],["pases",451.64],["frio",451.94],["como",452.74],["yo",452.94],["en",453.18],["octubre",453.34],["te",454.193],["quedas",454.587],["quieto",454.98],["en",455.373],["octubre",455.767],["y",456.16],["de",456.553],["repente",456.947],["te",457.34],["acuerdas",458.92],["octubre",459.6],["un",460.64],["martes",460.78],["hacia",461.74],["un",462.1],["frio",462.28],["horrible",462.6],["en",463.08],["el",463.3],["patio",463.42],["ella",464.28],["estaba",464.44],["sentada",464.8],["en",465.26],["un",465.4],["banco",465.52],["temblando",466.16],["porque",467.06],["se",467.24],["habia",467.42],["dejado",467.6],["la",468],["chaqueta",468.14],["en",468.54],["casa",468.68],["y",469.48],["tu",469.58],["sin",470.16],["pensarlo",470.26],["mucho",470.78],["te",471.42],["quitaste",471.5],["la",471.86],["bufanda",472.06],["y",472.44],["se",472.62],["la",472.74],["diste",472.86],["toma",473.78],["ya",474.48],["me",474.68],["la",474.78],["devolveras",474.86],["nunca",476.02],["te",476.56],["la",476.68],["devolvio",476.8],["y",477.7],["tu",477.86],["nunca",478.06],["se",478.62],["la",478.86],["pediste",478.94],["de",479.9],["hecho",480.12],["se",480.9],["te",481.08],["habia",481.2],["olvidado",481.38],["por",481.88],["completo",482.08],["pasaste",483.22],["el",483.66],["resto",483.86],["de",484.14],["octubre",484.3],["con",484.72],["el",484.9],["cuello",485.04],["helado",485.4],["tu",486.3],["madre",486.42],["te",486.66],["pregunto",486.88],["tres",487.38],["veces",487.62],["donde",487.78],["estaba",488.32],["tu",488.78],["bufanda",489],["y",489.72],["tu",489.96],["le",490.12],["dijiste",490.28],["que",490.68],["la",490.88],["habias",491],["perdido",491.32],["para",492.38],["ti",492.58],["fue",492.78],["un",493.04],["gesto",493.18],["pequeno",493.54],["cinco",494.48],["segundos",494.84],["nada",495.92],["a",496.92],["ella",497.08],["no",497.28],["se",497.58],["le",497.76],["olvido",497.86],["la",498.96],["miras",499.16],["ella",500.04],["sigue",500.26],["roja",500.66],["pero",501.48],["ahora",501.72],["sonrie",502.06],["la",503.26],["tuya",503.46],["me",503.76],["la",503.9],["quede",504.02],["dice",504.68],["me",505.6],["gustaba",505.72],["demasiado",506.14],["asi",507.1],["que",507.32],["te",507.56],["he",507.8],["hecho",507.96],["otra",508.16],["y",509.02],["en",509.2],["ese",509.32],["momento",509.48],["toda",509.94],["la",510.42],["clase",510.62],["hace",510.94],["a",511.24],["la",511.38],["vez",511.46],["ooooooh",513.06],["pero",514.34],["tu",514.38],["sigues",514.64],["teniendo",515.1],["un",515.58],["problema",515.76],["tu",516.78],["no",516.9],["tienes",517.1],["nada",517.44],["para",517.88],["ella",518.16],["capitulo",519.34],["siete",520.52],["tu",521],["regalo",521.06],["rebuscas",522.44],["en",522.98],["la",523.18],["mochila",523.28],["otra",523.68],["vez",523.94],["estuche",524.8],["libro",525.78],["medio",526.54],["bocadillo",526.78],["y",527.78],["en",528.02],["el",528.12],["bolsillo",528.22],["pequeno",528.6],["aplastada",529.42],["encuentras",530.42],["una",531],["cosa",531.22],["una",532.14],["chocolatina",532.34],["la",533.56],["que",533.68],["ibas",533.8],["a",534],["comerte",534.18],["en",534.52],["el",534.68],["recreo",534.8],["la",535.76],["sacas",535.94],["esta",536.78],["un",537.06],["poco",537.26],["doblada",537.46],["un",538.44],["poco",538.52],["derretida",538.8],["se",539.42],["la",540.18],["ofreces",540.28],["no",541.34],["es",541.66],["una",541.82],["bufanda",541.98],["le",542.76],["dices",542.96],["pero",543.78],["es",544],["lo",544.24],["que",544.36],["tengo",544.48],["ella",545.44],["la",545.72],["coge",545.9],["y",546.28],["se",546.82],["rie",546.98],["una",547.72],["risa",547.94],["de",548.4],["verdad",548.52],["y",549.12],["tu",549.2],["te",549.34],["das",549.54],["cuenta",549.74],["de",550.04],["algo",550.32],["raro",550.56],["dar",551.56],["esa",551.82],["chocolatina",552.04],["te",552.66],["ha",552.9],["hecho",553],["mas",553.22],["feliz",553.58],["que",553.94],["recibir",554.14],["la",554.5],["bufanda",554.74],["y",555.66],["eso",555.86],["tambien",556.08],["tiene",556.54],["explicacion",556.82],["en",558.16],["dos",558.455],["mil",558.59],["ocho",558.725],["unos",558.86],["psicologos",559.4],["de",560],["canada",560.12],["le",560.5],["dieron",560.66],["un",560.88],["sobre",561.08],["con",561.34],["dinero",561.56],["a",561.88],["varias",562.04],["personas",562.26],["por",562.76],["la",563.04],["calle",563.18],["a",563.94],["unas",564.12],["les",564.26],["dijeron",564.54],["que",564.94],["se",565.08],["lo",565.22],["gastaran",565.32],["en",565.76],["ellas",565.94],["mismas",566.14],["a",567.1],["otras",567.24],["que",567.52],["se",567.92],["lo",568.04],["gastaran",568.16],["en",568.64],["otra",568.78],["persona",568.98],["al",570.08],["final",570.24],["del",570.48],["dia",570.68],["las",571.28],["que",571.4],["se",571.54],["lo",571.66],["habian",571.76],["gastado",571.98],["en",572.5],["otros",572.62],["estaban",572.84],["mas",573.52],["felices",573.98],["aunque",574.96],["fuera",575.16],["muy",575.48],["poco",575.78],["dinero",576.06],["dar",577.1],["nos",577.34],["hace",577.78],["felices",578.08],["a",578.88],["veces",579.26],["mas",579.84],["que",580.18],["recibir",580.36],["suena",581.82],["el",581.94],["timbre",582.08],["todo",582.86],["el",582.96],["mundo",583.2],["recoge",583.4],["empiezan",584.3],["las",584.9],["vacaciones",585.08],["salis",586.1],["juntos",586.56],["del",587.02],["instituto",587.48],["fuera",587.94],["hace",587.94],["frio",588.84],["empieza",589.6],["a",590.08],["nevar",590.3],["tu",591.24],["llevas",591.24],["la",591.58],["bufanda",591.74],["mas",592.16],["fea",592.66],["del",593.08],["mundo",593.24],["y",594.02],["ella",594.22],["por",594.88],["primera",594.96],["vez",595.32],["lleva",595.98],["puesta",596.28],["la",596.72],["tuya",596.84],["ahora",597.96],["te",598.36],["toca",598.56],["a",598.76],["ti",598.98],["que",599.58],["le",599.68],["habrias",599.8],["regalado",600.12],["tu",600.6],["y",601.4],["te",601.48],["habrias",601.58],["puesto",601.86],["la",602.08],["bufanda",602.34],["delante",602.7],["de",603.16],["todos",603.3],["escribelo",604.12],["en",604.66],["los",604.76],["comentarios",604.86],["las",605.86],["mejores",606.04],["respuestas",606.38],["pueden",606.98],["salir",607.32],["en",607.6],["el",607.82],["proximo",607.94],["video",608.24],["y",609.14],["si",609.26],["quieres",609.36],["saber",609.6],["que",609.86],["pasa",610.12],["a",610.44],["la",610.58],["vuelta",610.64],["de",610.86],["las",611.08],["vacaciones",611.2],["suscribete",612.1],["ah",613.12],["y",613.56],["una",613.68],["cosa",613.86],["mas",614.1],["la",614.78],["chocolatina",614.92],["no",615.54],["se",615.8],["la",615.96],["comio",616.06],["dice",616.8],["que",617.1],["la",617.24],["esta",617.36],["guardando",617.54],["para",618.08],["el",618.72],["proximo",618.86],["octubre",619.12]],Kh=(n,e=0)=>{for(let[t,i]of ny)if(i>=e&&t===n)return i;return e};var sl=(n,e,t=200,i=200)=>{let s=new D(new fe(t,i),_(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},gt=(n,e={})=>{let{w:t=512,h:i=200,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64}=e;return de(t,i,a=>{a.clearRect(0,0,t,i),a.fillStyle=s,a.beginPath(),a.roundRect(6,6,t-12,i-12,26),a.fill(),a.fillStyle=o,a.font=`900 ${r}px Fraunces`,a.textAlign="center",a.textBaseline="middle",n.forEach((l,c)=>a.fillText(l,t/2,i/2+(c-(n.length-1)/2)*r*1.1))})};function Su(n="#E9B44C"){let e=new ie;e.add(S(2.4,2.4,9,_(n,{roughness:.5}),0,1.5,0));for(let i=0;i<6;i++)for(let s of[-1,1])e.add(S(.02,.8,1.1,_("#1A2233",{roughness:.1,metalness:.5}),s*1.21,2,-3.6+i*1.4));e.add(S(2.2,1,.02,_("#1A2233",{roughness:.1}),0,2,4.51));let t=S(.02,1.8,1,_("#2A2A34"),1.22,1.2,2.8);e.add(t);for(let i of[-3,3])for(let s of[-1,1]){let o=new D(new Xe(.45,.45,.3,20),_("#1A1A20"));o.rotation.z=Math.PI/2,o.position.set(s*1.1,.45,i),e.add(o)}return e}function iy(n,e=.5){let t=new ie,i=de(1024,256,o=>{o.clearRect(0,0,1024,256);let r=Ee(77);for(let a=0;a<70;a++){let l=o.createRadialGradient(r()*1024,128+(r()-.5)*90,0,0,0,0)}for(let a=0;a<40;a++){let l=r()*1024,c=128+(r()-.5)*70,h=40+r()*80,d=o.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,["rgba(200,180,255,.22)","rgba(255,220,200,.2)","rgba(170,200,255,.2)"][a%3]),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(0,0,1024,256)}o.fillStyle="rgba(20,10,30,.35)";for(let a=0;a<18;a++)o.beginPath(),o.ellipse(r()*1024,128+(r()-.5)*30,40+r()*60,6+r()*8,(r()-.5)*.3,0,7),o.fill();for(let a=0;a<2600;a++){let l=128+(r()+r()+r()-1.5)*70;o.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;let c=r()<.03?2.4:1.2;o.fillRect(r()*1024,l,c,c)}}),s=new D(new fe(400,100),new Qe({map:i,transparent:!0,depthWrite:!1,fog:!1,blending:Fn}));return s.position.set(0,60,-150),s.rotation.z=e,t.add(s),n.add(t),t}function sy(n,e=0,t=-1){for(let i=0;i<4;i++){let s=S(5,.22,.6,_("#5A3E2A",{roughness:1}),e,.1,t-i*1.1);s.receiveShadow=!0,n.add(s);for(let o=0;o<7;o++){let r=new D(new Qt(.16,.35,6),_(["#4F7A44","#6E9A50"][o%2]));r.position.set(e-2.1+o*.7,.38,t-i*1.1),n.add(r)}}}function jh(n,e=40,t=3,i=[-12,12,-40,4]){let s=Ee(t),o=de(256,512,r=>{r.clearRect(0,0,256,512),r.strokeStyle="#3E6A34",r.lineWidth=6,r.beginPath(),r.moveTo(128,512);for(let a=512;a>0;a-=20)r.lineTo(128+Math.sin(a*.05)*40,a);r.stroke();for(let a=0;a<60;a++){r.fillStyle=["#4F8A44","#6EA850","#3E6A34"][a%3],r.beginPath();let l=s()*512;r.ellipse(128+Math.sin(l*.05)*40+(s()-.5)*60,l,16,10,s()*3,0,7),r.fill()}});for(let r=0;r<e;r++){let a=1.5+s()*4,l=ue(o,a*.5,a),c=s()<.5?-1:1;l.position.set(c*(8.8+s()*.4),a/2,i[2]+s()*(i[3]-i[2])),l.rotation.y=c*-Math.PI/2,n.add(l)}}function bu(n,e=200,t=5,i=10,s=30,o=2){let r=Ee(t),a=de(64,64,l=>{l.clearRect(0,0,64,64),l.fillStyle="#6E9A50";for(let c=0;c<7;c++)l.beginPath(),l.moveTo(10+c*7,64),l.lineTo(14+c*7+(c-3)*3,10+c%3*8),l.lineTo(18+c*7,64),l.fill()});for(let l=0;l<e;l++){let c=ue(a,.5,.5);c.position.set((r()-.5)*i,.25,o-r()*s),c.rotation.y=r()*3,n.add(c)}}se.pasteleria=n=>{n.fog=new ye("#F3D2C0",.02),n.add(Bn(16,14,"#F2E6DA","#E2CFC0",8)),n.add(S(16,5,.3,_("#E89AA8"),0,2.5,-3.2));for(let i=0;i<6;i++)n.add(S(.12,5,.05,_("#F6C2CC"),-6+i*2.4,2.5,-3.02));n.add(S(5.4,1,.9,_("#8A5A3C"),0,.5,-1.2)),n.add(S(5.5,.08,1,_("#F4EEE6"),0,1.04,-1.2)),n.add(S(3.6,.1,.5,_("#F4EEE6"),0,2.1,-3)),n.add(S(3.6,.1,.5,_("#F4EEE6"),0,2.9,-3));let e=ue(gt(["PASTELER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);e.position.set(0,3.9,-3),n.add(e),n.add(new me("#FFF0F0","#A07060",1));let t=Ue("#FFE6C8",1.8,[3,8,6],8,30);n.add(t);for(let i=0;i<3;i++){let s=new qe("#FFD8A8",5,7,1.6);s.position.set(-2+i*2,3.4,-.5),n.add(s)}};se.espacio=n=>{n.background=new ne("#05060E"),on(n,2600,200,3),n.add(new me("#8FA8FF","#101020",.5));let e=new gi("#FFF4E0",3.2);e.position.set(-10,6,8),n.add(e)};se.aula=n=>{n.fog=new ye("#E8DCC8",.02),n.add(Bn(16,16,"#C9B89A","#BBA98A",10)),n.add(S(16,5,.3,_("#E8DCC0"),0,2.5,-3.6)),n.add(S(4.4,1.8,.06,_("#2F5A48"),0,2.3,-3.42)),n.add(S(4.6,.1,.2,_("#8E6242"),0,1.36,-3.35));let e=ue(de(512,200,t=>{t.clearRect(0,0,512,200),t.fillStyle="#F4F0E4",t.font="700 60px Caveat",t.fillText("EXAMEN  \u2014  2 + 2 = ?",30,90),t.fillText("x\xB2 \u2212 9 = 0",60,170)}),3.4,1.3);e.position.set(0,2.35,-3.38),n.add(e),n.add(new me("#FFFFFF","#9A8A70",1)),n.add(Ue("#FFE8C8",2.2,[-6,8,6],10,40))};se.ruaV=(n,e)=>{mr(n,{seed:e.seed||0,night:e.night,dusk:e.dusk}),e.selva&&(jh(n,60,4),bu(n,260,6,9,40))};se.apagon=(n,e)=>{n.fog=new ye("#0A0C18",.03),Ke(n,-170,500,240,[[0,"#04050C"],[.6,"#0C1028"],[1,"#1A1A34"]]),on(n,1800,200,4),Ka(n,!0);let t=6,i=0;for(;t>-60;){let s=7+i*37%5;n.add(os(300+i,{x:13,z:t-s/2,w:8,d:s,floors:5,side:-1,night:!0,lit:0})),n.add(os(400+i,{x:-13,z:t-s/2,w:8,d:s,floors:6,side:1,night:!0,lit:0})),t-=s,i++}n.add(new me("#5A64A8","#141420",.5)),n.add(Ue("#8A9AE0",.7,[-10,20,10],30,90))};se.azotea=(n,e)=>{n.background=new ne("#03040A"),n.fog=new ye("#060814",.008),on(n,4200,200,9),iy(n,e.ang??.45),ri(n,-60,300,30,["#0E1020","#121428","#161830"],!1,7);let t=S(16,.3,12,_("#3A3A44",{roughness:1}),0,-.15,-2);t.receiveShadow=!0,n.add(t),n.add(S(16,.5,.2,_("#4A4A54"),0,.25,-8)),n.add(S(1.4,1.2,1.4,_("#4A4A54"),4.5,.6,-5)),n.add(new me("#6A78C8","#141420",.55)),n.add(Ue("#9AAAF0",.6,[-6,10,6],12,40))};se.panaderia=n=>{se.pasteleria(n);let e=ue(gt(["PANADER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);e.position.set(0,3.9,-2.98),n.add(e)};se.metro=n=>{n.background=new ne("#0A0C10"),n.fog=new ye("#0C1014",.07);let e=_("#4A4E54",{roughness:.9,side:cn}),t=new D(new Xe(3.2,3.2,60,32,1,!0,0,Math.PI),e);t.rotation.set(Math.PI/2,0,Math.PI/2),t.rotation.order="YXZ";let i=new ie,s=new D(new Xe(3.2,3.2,60,32,1,!0),e);s.rotation.x=Math.PI/2,s.position.set(0,1.2,-20),i.add(s),n.add(i);let o=S(6.4,.1,60,_("#2A2C30"),0,-.05,-20);n.add(o);for(let r of[-.75,.75])n.add(S(.08,.12,60,_("#8A8E98",{metalness:.8,roughness:.3}),r,.1,-20));for(let r=0;r<40;r++)n.add(S(2.2,.08,.2,_("#3A2E26"),0,.03,5-r*1.5));for(let r=0;r<6;r++){let a=new qe("#FFE0A0",4,8,1.8);a.position.set(2.2,3,2-r*8),n.add(a);let l=ze("#FFE0A0",.5,.9);l.position.copy(a.position),n.add(l)}n.add(new me("#8A90A0","#202024",1.1))};se.bosque=(n,e)=>{n.fog=new ye(e.nieve?"#E8EEF4":"#C8D0B8",.025),Ke(n,-100,500,200,e.nieve?[[0,"#9AB0C8"],[1,"#EEF2F6"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),sl(n,e.nieve?"#F2F4F8":"#6E8A48");let t=Ee(14);for(let i=0;i<26;i++)_t(n,(t()-.5)*30,-4-t()*22,1.2+t()*.8,e.nieve?["#4A6A5A","#5A7A6A","#E8EEF4","#FFFFFF"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],i);if(e.ruina){let i=os(55,{x:6,z:-14,w:10,d:8,floors:5,side:-1,night:!1,lit:0,col:"#A8A49A"});n.add(i),jh(n,0)}n.add(new me("#E9EEFF","#5A6A4A",.95)),n.add(Ue("#FFE8C0",2.4,[-10,14,8],18,60))};se.rio=(n,e)=>{se.parque(n,e);let t=new D(new fe(60,3.4),new pe({color:"#4A8AB0",roughness:.08,metalness:.3}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,-3.6),n.add(t)};se.playa=(n,e)=>{let t=!!e.dusk;n.fog=new ye(t?"#F2A880":"#CFE8F0",.006),Ke(n,-200,900,300,t?[[0,"#3A3A78"],[.45,"#C86A88"],[.75,"#F6A060"],[1,"#FFD890"]]:[[0,"#4F9AD8"],[.6,"#9FD0E8"],[1,"#E8F4F0"]]);let i=ze(t?"#FFC070":"#FFFFF0",t?30:16,.9);i.position.set(0,t?6:40,-220),i.material.fog=!1,n.add(i);let s=sl(n,"#E8D4A0"),o=new D(new fe(800,400),new pe({color:t?"#5A6AA0":"#3A9AC0",roughness:.12,metalness:.4}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-206),n.add(o);let r=S(800,.02,.6,_("#F4F8FA"),0,.04,-6.2);if(n.add(r),n.userData.foam=r,e.roca){let a=new D(new Gn(1.1,0),_("#7A6A60"));a.scale.set(1.4,.55,1),a.position.set(0,.25,-1),a.castShadow=a.receiveShadow=!0,n.add(a)}n.add(new me(t?"#FFC8A8":"#E9F4FF","#C8A878",1)),n.add(Ue(t?"#FFB070":"#FFF0D0",t?2.2:3,[0,t?5:16,-14],16,60))};se.svalbard=n=>{n.fog=new ye("#C8D8E8",.02),Ke(n,-200,700,260,[[0,"#4A5A8A"],[.6,"#A8B8D8"],[1,"#E8EEF8"]]),sl(n,"#F4F6FA");let e=Ee(19);for(let l=0;l<8;l++){let c=new D(new Qt(10+e()*12,10+e()*10,7),_("#E8EEF4",{roughness:1}));c.position.set(-40+l*12,4,-40-e()*30),n.add(c)}let t=new D(new at(14,32,16,0,Math.PI*2,0,Math.PI/2),_("#EEF2F6",{roughness:1}));t.scale.y=.5,t.position.set(0,0,-20),n.add(t);let i=S(3,4.4,6,_("#9A9EA4",{roughness:.8}),0,1.6,-6.5);i.rotation.x=-.18,n.add(i);let s=S(1.4,2.2,.1,_("#4A4E56",{metalness:.5}),0,1.1,-3.45);n.add(s);let o=mt(2.6,1,"#7FE8FF",1.3);o.position.set(0,3.1,-3.3),o.rotation.x=-.18,n.add(o);let r=ze("#7FE8FF",4,.35);r.position.set(0,3.1,-3),n.add(r);let a=[];for(let l=0;l<300;l++){let c=ze("#FFFFFF",.05,.9);n.add(c),a.push([c,e()*20-10,e()*8,e()*12-8,e()])}n.userData.snow=a,n.add(new me("#D8E8FF","#8A9AB0",1.1)),n.add(Ue("#F0F4FF",1.6,[-8,10,8],16,50))};se.huerto=(n,e)=>{se.parque(n,e),sy(n,0,-1.4)};se.biblio=n=>{n.fog=new ye("#4A3A2A",.03),n.add(Hn(18,14,"#6D4A33")),n.add(S(18,6,.3,_("#5A3E2A"),0,3,-3.4));let e=Ee(8);for(let s=0;s<5;s++){n.add(S(14,.06,.4,_("#3E2A1C"),0,.5+s*.9,-3.05));for(let o=0;o<60;o++){let r=.1+e()*.1,a=.5+e()*.3;n.add(S(r,a,.3,_(["#8A3A2A","#2F5A48","#3A4F7A","#C9A06A","#6A3A5A"][o%5]),-6.8+o*.23,.5+s*.9+a/2+.03,-3.05))}}n.add(new me("#FFE8C8","#3A2A1C",.7));let t=new qe("#FFC880",10,8,1.6);t.position.set(0,2.6,.5),n.add(t);let i=ze("#FFC880",1,.4);i.position.copy(t.position),n.add(i)};se.hotel=n=>{n.fog=new ye("#E8D8C0",.02),n.add(Hn(18,14,"#8A5A3A")),n.add(S(18,6,.3,_("#C8B898"),0,3,-3.4));for(let i of[-3,3]){n.add(S(2.4,2.6,.05,_("#9FC8E8",{roughness:.05,metalness:.3,transparent:!0,opacity:.35}),i,2.4,-3.22));let s=ue(de(256,256,o=>{o.clearRect(0,0,256,256),o.strokeStyle="#FFFFFF",o.lineWidth=3;for(let r=0;r<9;r++)o.beginPath(),o.moveTo(128,128),o.lineTo(128+Math.cos(r*.7)*140,128+Math.sin(r*.7)*140),o.stroke()}),2.4,2.4);s.position.set(i,2.4,-3.18),n.add(s)}let e=S(3.2,.6,2.4,_("#F4F0E4"),0,.3,-1.6);n.add(e),n.add(S(3.3,1.4,.2,_("#6A3A2A"),0,.7,-2.8)),jh(n,0);let t=ue(de(256,256,i=>{i.clearRect(0,0,256,256);for(let s=0;s<90;s++)i.fillStyle=["#4F8A44","#6EA850"][s%2],i.beginPath(),i.ellipse(__sr()*256,__sr()*120,12,8,1,0,7),i.fill()}),3,3);t.position.set(3,3.6,-3.15),n.add(t),n.add(new me("#FFF0E0","#8A6A4A",1)),n.add(Ue("#FFE0B0",2,[-4,8,6],10,30))};se.selva=n=>{n.fog=new ye("#7AA870",.05),Ke(n,-100,400,200,[[0,"#4A7A5A"],[1,"#B8D8A0"]]),sl(n,"#3E5A2A");let e=Ee(23);for(let t=0;t<40;t++)_t(n,(e()-.5)*26,-2-e()*18,1.6+e(),["#1E4A24","#2E6A34","#4A8A3E","#7AB048"],t);bu(n,160,9,12,12,3),n.add(new me("#D8F0C8","#2A3A1A",.9)),n.add(Ue("#FFF0C0",2.2,[-6,14,4],14,50))};se.desierto=n=>{se.sabana(n,{})};var td=(n,e,t=200,i=200)=>{let s=new D(new fe(t,i),_(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s};var oy=(n,e={})=>{let{w:t=512,h:i=360,size:s=92,col:o="#1E2A55"}=e,r=Array.isArray(n)?n:[n];return de(t,i,a=>{a.fillStyle="#FBF8EE",a.fillRect(0,0,t,i),a.strokeStyle="#D8D0BC",a.lineWidth=4,a.strokeRect(6,6,t-12,i-12),a.fillStyle=o,a.font=`700 ${s}px Caveat`,a.textAlign="center",a.textBaseline="middle",r.forEach((l,c)=>a.fillText(l,t/2,i/2+(c-(r.length-1)/2)*s*1.05))})};function Ar(n,e=.9,t={}){let i=oy(n,t),s=new D(new fe(e,e*(t.h||360)/(t.w||512)),new pe({map:i,roughness:.9,emissive:"#FFFFFF",emissiveMap:i,emissiveIntensity:t.glow??.25}));return s.renderOrder=3,s}function ol(n={}){let{w:e=10,h:t=7,col:i="#E8C8A0",win:s=[0,2.6,2,1.8],night:o=!1,inner:r="#F2D49A",lit:a=o,brick:l=!1,sill:c=.9}=n,h=new ie,[d,u,p,g]=s,E=()=>l?new pe({map:tl(i,3,3),roughness:.95}):_(i,{roughness:.9}),m=d-p/2+e/2,f=e/2-(d+p/2),A=u-g/2,v=t-(u+g/2);h.add(S(m,t,.3,E(),-e/2+m/2,t/2,0)),h.add(S(f,t,.3,E(),e/2-f/2,t/2,0)),h.add(S(p,A,.3,E(),d,A/2,0)),h.add(S(p,v,.3,E(),d,t-v/2,0));let y=_("#F4F0E4");for(let[O,z,W,j]of[[d-p/2,u,.1,g+.1],[d+p/2,u,.1,g+.1],[d,u+g/2,p+.2,.1],[d,u,.05,g]])h.add(S(W,j,.36,y,O,z,0));h.add(S(p+.4,.1,.5,y,d,u-g/2-.03,.12));let P=3.2,C=_(r,{roughness:.9});h.add(S(p+3,t,.2,C,d,t/2,-P)),h.add(S(.2,t,P,C,d-p/2-1.4,t/2,-P/2)),h.add(S(.2,t,P,C,d+p/2+1.4,t/2,-P/2)),h.add(S(p+3,.2,P,_("#8A6A4A"),d,A-c,-P/2)),h.add(S(p+3,.2,P,C,d,u+g/2+.5,-P/2));let R=new qe("#FFC880",a?9:2.5,7,1.4);R.position.set(d,u+.6,-1.2),h.add(R);let x=mt(p+2.6,t*.6,"#FFD9A0",a?.35:.08);x.position.set(d,u,-P+.12),h.add(x);let b=S(p-.04,g,.06,_("#E8E2D2",{roughness:.8}),d,u,.1);b.castShadow=!1,h.add(b);let T=[];for(let O=0;O<10;O++){let z=S(p-.04,.015,.07,"#B8B0A0",d,0,.11,!1);h.add(z),T.push([z,O])}let I=O=>{let z=Math.max(.001,g*O);b.scale.y=z/g,b.position.y=u+g/2-z/2,b.visible=O>.01,T.forEach(([W,j])=>{let Y=u+g/2-(j+.5)*g/10;W.visible=O>.01&&Y>u+g/2-z,W.position.y=Y})};return I(0),h.userData={persiana:I,luz:O=>{R.intensity=O?9:2.5,x.material.emissiveIntensity=O?.35:.08},win:s,lamp:R},h.children.forEach(O=>{O.castShadow=O.castShadow??!0,O.receiveShadow=!0}),h}function yr(n={}){let{col:e="#E8C8A0",roof:t="#A8442E",w:i=7,h:s=5.6,d:o=7,door:r="#3E6A5A",night:a=!1}=n,l=new ie;l.add(S(i,s,o,_(e,{roughness:.9}),0,s/2,-o/2));let c=new D(new Xe(.01,i*.62,2.4,4,1),_(t,{roughness:.8}));c.rotation.y=Math.PI/4,c.scale.set(1,1,o/i),c.position.set(0,s+1.2,-o/2),c.castShadow=!0,l.add(c),l.add(S(1.1,2.1,.1,_(r),0,1.05,.02)),l.add(S(.08,.08,.08,"#E9B44C",.38,1,.1));let h=()=>new pe({color:"#1A2233",emissive:a?"#FFC880":"#000",emissiveIntensity:a?.7:0,roughness:.1,metalness:.3});for(let[d,u]of[[-2.2,1.6],[2.2,1.6],[-2.2,4.1],[2.2,4.1]])l.add(S(1.3,1.2,.06,h(),d,u,.03)),l.add(S(1.5,.1,.2,"#F4F0E4",d,u-.65,.08));return l.add(S(2,.2,1.2,_("#B8AC9D"),0,.1,.6)),l.children.forEach(d=>{d.castShadow=!0,d.receiveShadow=!0}),l}function ed(n=4){let e=new ie,t=Ee(n*7);for(let i=0;i<n*3;i++){let s=new D(new at(.42+t()*.12,12,10),_(["#3E6A34","#4F7A44","#5A8A48"][i%3],{roughness:1}));s.position.set(-n/2+i/3+.15,.5+t()*.25,(t()-.5)*.2),s.castShadow=!0,e.add(s)}return e}function wu(n=8,e="#E8E2D2"){let t=new ie;for(let i=0;i<=n*4;i++)t.add(S(.1,1.3,.05,_(e),-n/2+i*.25,.65,0));for(let i of[.35,1.05])t.add(S(n,.08,.06,_(e),0,i,-.04));return t.children.forEach(i=>i.castShadow=!0),t}function rl(){let n=new ie,e=Ee(4);for(let t=0;t<7;t++){let i=new D(new at(.35,12,10),_("#3E6A34",{roughness:1}));i.position.set((e()-.5)*1.4,.35+e()*.3,(e()-.5)*.5),n.add(i)}for(let t=0;t<16;t++){let i=new D(new at(.08,10,8),_(["#D8344A","#E8667F"][t%2],{roughness:.5}));i.position.set((e()-.5)*1.5,.55+e()*.4,(e()-.5)*.6+.2),n.add(i)}return n.children.forEach(t=>t.castShadow=!0),n}function ry(){let n=new ie;n.add(S(2.2,2,1.8,_("#8A6A4A",{roughness:.9}),0,1,0));let e=S(2.6,.12,2.3,_("#5A3E2A"),0,2.12,0);return n.add(e),n.add(S(.8,1.5,.05,_("#5A3E2A"),0,.75,.92)),n.children.forEach(t=>{t.castShadow=!0,t.receiveShadow=!0}),n}function Ru(n=.6){let e=S(n,n*.8,n,_("#C9A06A",{roughness:.9}),0,n*.4,0);return e.add(S(n*1.01,.06,.15,_("#E8D8A8"),0,n*.4,0)),e}function Cu(){let n=new ie;n.add(S(.04,1.4,.04,_("#E8667F"),0,.7,0));let e=new D(new at(.28,16,12),new pe({color:"#FF8AA8",emissive:"#FF6A90",emissiveIntensity:.5}));e.scale.set(1.3,.8,.8),e.position.y=1.5,n.add(e);let t=new D(new Ot(.18,.04,8,16,Math.PI*1.2),_("#FF8AA8"));t.position.set(.25,1.75,0),n.add(t);let i=ze("#FF9AB8",1.2,.4);return i.position.y=1.5,n.add(i),n}function Fu(n=.9,e=1.2){let t=de(360,480,o=>{o.fillStyle="#BFE0F2",o.fillRect(0,0,360,480),o.fillStyle="#FFFFFF",o.beginPath(),o.ellipse(180,270,95,55,0,0,7),o.fill(),o.beginPath(),o.ellipse(270,200,30,50,.5,0,7),o.fill();for(let r of[120,150,210,240])o.fillRect(r,300,16,100);o.fillStyle="#F2C1E0",o.beginPath(),o.moveTo(170,240),o.quadraticCurveTo(80,90,40,140),o.quadraticCurveTo(100,180,170,260),o.fill(),o.fillStyle="#E9B44C",o.beginPath(),o.moveTo(280,160),o.lineTo(300,100),o.lineTo(295,165),o.fill(),o.fillStyle="#7F6BC4",o.font="700 46px Caveat",o.textAlign="center",o.fillText("\xA1VUELA ALTO!",180,455)}),i=new ie;i.add(S(n+.08,e+.08,.04,"#2A1E18",0,0,0));let s=new D(new fe(n,e),_("#fff"));return s.material.map=t,s.position.z=.025,i.add(s),i}function xu(n=.9,e=1.2){let t=de(360,480,o=>{o.fillStyle="#1E1A30",o.fillRect(0,0,360,480),o.fillStyle="#E8667F",o.beginPath(),o.arc(180,210,120,0,7),o.fill(),o.fillStyle="#1E1A30",o.beginPath(),o.arc(180,210,40,0,7),o.fill(),o.fillStyle="#F2C14E",o.font="900 60px Fraunces",o.textAlign="center",o.fillText("LOS GRILLOS",180,420)}),i=new ie;i.add(S(n+.08,e+.08,.04,"#111",0,0,0));let s=new D(new fe(n,e),_("#fff"));return s.material.map=t,s.position.z=.025,i.add(s),i}var ay=(n,e)=>{se.quarto(n,e);let t=Fu();t.position.set(-3,2.8,-2.8),n.add(t)};se.cuartoYo=(n,e)=>{ay(n,e);let t=ol({w:18,h:9,col:e.night?"#7A6A88":"#E8C8A0",win:[1,2.2,1.7,1.6],night:!!e.night,lit:e.lit??!!e.night,inner:"#F2C8D0"});t.position.set(0,-.2,-6.2),n.add(t),n.userData.her=t;let i=Cu();i.position.set(-.4,.4,-8.6),i.scale.setScalar(.9),n.add(i);let s=xu(.7,.9);s.position.set(1.9,2.6,-9.2),n.add(s),e.night&&on(n,600,120,2)};se.cuartoElla=(n,e)=>{se.sala(n,{wall:"#6E5A9A",night:e.night}),n.add(S(2.4,.45,3.2,_("#6B4A33"),1.7,.25,-1.4)),n.add(S(2.3,.3,3,_("#F3EEE4"),1.7,.6,-1.4)),n.add(S(2.38,.22,2,_("#E8667F",{roughness:.9}),1.7,.8,-.7));let t=Cu();t.position.set(-3.2,0,-2.2),n.add(t);let i=xu();i.position.set(-3.6,2.8,-2.8),n.add(i);let s=ol({w:18,h:9,col:e.night?"#6A5A50":"#D8B890",win:[-1,2.2,1.7,1.6],night:!!e.night,lit:e.lit??!!e.night,inner:"#C8D8E8"});s.position.set(0,-.2,-6.2),n.add(s),n.userData.me=s;let o=Fu(.6,.8);o.position.set(-2.2,2.6,-9.2),n.add(o),e.night&&on(n,600,120,2)};se.entreCasas=(n,e)=>{let t=!!e.night;n.background=new ne(t?"#0A0C1E":"#9FC8E8"),n.fog=new ye(t?"#0E1028":"#CFE0EE",.02),Ke(n,-60,300,140,t?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),t&&on(n,1600,120,5),td(n,t?"#24301E":"#6E9A50");let i=ol({w:9,h:8,col:t?"#6A5A50":"#D8B890",win:[0,4.2,1.7,1.8],night:t,lit:t,inner:"#C8D8E8"});i.position.set(-2.3,0,-1),i.rotation.y=.62,n.add(i);let s=ol({w:9,h:8,col:t?"#7A6A88":"#E8C8A0",win:[0,4.2,1.7,1.8],night:t,lit:t,inner:"#F2C8D0"});s.position.set(2.3,0,-1),s.rotation.y=-.62,n.add(s),n.userData.me=i,n.userData.her=s;let o=wu(10);o.rotation.y=Math.PI/2,o.position.set(0,0,2),n.add(o),n.add(new me(t?"#6E74C0":"#E9EEFF",t?"#1A1A24":"#6A5A4A",t?.55:1)),n.add(Ue(t?"#9FB0FF":"#FFD29A",t?.5:2.6,[6,14,10],14,40))};se.barrio=(n,e)=>{let t=!!e.night,i=!!e.dusk;n.fog=new ye(t?"#1A1A30":i?"#E8A880":"#F2E2C8",.012),Ke(n,-120,500,200,t?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:i?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),td(n,t?"#24301E":"#6E9A50");let s=S(200,.02,6,_(t?"#2A2A30":"#55545C",{roughness:.9}),0,.01,4);s.receiveShadow=!0,n.add(s);let o=S(200,.1,2,_("#B8AC9D"),0,.05,.2);o.receiveShadow=!0,n.add(o);let r=[[-13.5,"#C8D8B0","#5A6E8A"],[-4.5,"#D8B890","#A8442E"],[4.5,"#E8C8A0","#7A4A8A"],[13.5,"#B8D0E0","#A8442E"],[22.5,"#E8D8A8","#5A6E8A"],[-22.5,"#E0B8B0","#3E6A5A"]];for(let[h,d,u]of r){let p=yr({col:d,roof:u,night:t});p.position.set(h,0,-3),n.add(p)}let a=ed(3);a.position.set(-7.6,0,-1.4),n.add(a);let l=ed(3);l.position.set(-1.4,0,-1.4),n.add(l);let c=ed(3);c.position.set(7.6,0,-1.4),n.add(c);for(let h of[-9,0,9,18])_t(n,h,-11,1.4,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(h));ri(n,-60,300,16,["#B8C8D8","#A8B8C8","#98A8B8"],t,9),n.add(new me(t?"#6E74C0":"#E9EEFF","#6A5A4A",t?.6:1.05)),n.add(Ue(t?"#9FB0FF":i?"#FFB080":"#FFD29A",t?.6:2.8,[-14,16,12],24,70))};se.jardin=(n,e)=>{let t=!!e.dusk;n.fog=new ye(t?"#E8A880":"#F2E2C8",.015),Ke(n,-100,400,200,t?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),td(n,"#6E9A50");let i=wu(16);i.rotation.y=Math.PI/2,i.position.set(0,0,-2),n.add(i);let s=rl();s.position.set(1.6,0,-1.2),n.add(s);let o=rl();o.position.set(2.8,0,-2.6),n.add(o);let r=ry();r.position.set(-2.4,0,-3.2),n.add(r);let a=yr({col:"#D8B890",roof:"#A8442E"});a.position.set(-5,0,-9),a.rotation.y=0,n.add(a);let l=yr({col:"#E8C8A0",roof:"#7A4A8A"});l.position.set(5,0,-9),n.add(l);for(let c of[-12,12])_t(n,c,-8,1.3,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(c));n.add(new me("#E9EEFF","#6A5A4A",1.05)),n.add(Ue(t?"#FFB080":"#FFD29A",2.8,[-10,14,10],14,50)),n.userData.caseta=r};se.esquina=(n,e)=>{se.barrio(n,e)};se.concurso=n=>{n.background=new ne("#140C24"),n.fog=new ye("#1A1030",.03);let e=S(20,.2,12,_("#2A1E48",{metalness:.3,roughness:.4}),0,-.1,-2);e.receiveShadow=!0,n.add(e);for(let o=0;o<9;o++){let r=ze(["#FF5A9A","#5AC8FF","#F2C14E"][o%3],1,.9);r.position.set(-6+o*1.5,5,-6),n.add(r)}let t=ue(gt(["\xBFQUI\xC9N SABE M\xC1S?"],{bg:"#3A1E6A",fg:"#F2C14E",size:90,w:1024,h:180}),6,1.05);t.position.set(0,4,-5.8),n.add(t);let i=S(1.2,1.1,.7,_("#C9361F",{metalness:.3}),0,.55,-.6);n.add(i),n.add(S(1.3,.1,.8,_("#F2C14E"),0,1.12,-.6)),n.add(new me("#B8A8FF","#2A1A3A",.9));let s=new Rn("#FFF2D8",60,20,.5,.5,1.2);s.position.set(0,8,4),s.target.position.set(0,1,-.6),s.castShadow=!0,n.add(s,s.target)};se.residencia=n=>{n.fog=new ye("#E8DCC8",.02),n.add(Hn(20,14,"#8A6A4A")),n.add(S(20,4,.3,_("#E8DCC0"),0,2,-3.4));for(let e=0;e<8;e++){n.add(S(1,2.2,.08,_("#6B4A33"),-7+e*2,1.1,-3.2));let t=ue(gt([String(e+1)],{bg:"#F2C14E",fg:"#2A2A34",size:90,w:160,h:140}),.4,.35);t.position.set(-7+e*2,2.5,-3.15),n.add(t)}n.add(new me("#FFFFFF","#9A8A70",1)),n.add(Ue("#FFE8C8",2,[-6,8,6],12,40))};var ll=(n,e,t=200,i=200)=>{let s=new D(new fe(t,i),_(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},al=["#2E4F2C","#3B6636","#55813F","#A9B65A"],Pu=["#0E1A16","#13221C","#1A2C22","#22382A"],cl=(n,e=-60,t="#7A8AA8",i="#F4F6FA",s=4,o=9)=>{let r=Ee(s);for(let a=0;a<o;a++){let l=14+r()*16,c=12+r()*10,h=new D(new Qt(c,l,7),_(t,{roughness:1}));if(h.position.set(-70+a*17+r()*6,l/2-1,e-r()*25),n.add(h),i){let d=new D(new Qt(c*.34,l*.34,7),_(i,{roughness:1}));d.position.set(h.position.x,l-l*.17-1,h.position.z),n.add(d)}}},nd=(n,e,t,i,s,o="#4A8AB0",r=!1)=>{let a=new D(new en(1,48),new pe({color:o,roughness:.08,metalness:.35,emissive:r?"#0A1A30":"#000",emissiveIntensity:r?.6:0}));return a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.position.set(e,.02,t),a.receiveShadow=!0,n.add(a),a};se.albergue=(n,e)=>{let t=!!e.dusk;n.fog=new ye(t?"#E8B090":"#D8E4E8",.012),Ke(n,-200,700,260,t?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),cl(n,-70,t?"#6A5A88":"#7A8EAE"),ll(n,"#6E9A48");let i=yr({col:"#9A6A44",roof:"#5A3A2A",w:9,h:4.2,d:6,door:"#4A2E1E"});i.position.set(-3.5,0,-7),n.add(i);let s=ue(gt(["ALBERGUE LOS PINOS"],{bg:"#4A2E1E",fg:"#F2C14E",size:70,w:900,h:150}),3.2,.54);s.position.set(-3.5,3.4,-6.9),n.add(s),nd(n,6,-9,6,3.2);let o=Ee(31);for(let r=0;r<22;r++){let a=(o()-.5)*40;Math.abs(a+3.5)<6&&r<14||_t(n,a,-10-o()*16,1.3+o()*.7,al,r)}for(let[r,a]of[[-9,-3],[9,-4],[-11,-6]])_t(n,r,a,1.4,al,r|0);n.add(new me("#E9EEFF","#5A6A4A",1)),n.add(Ue(t?"#FFB080":"#FFE2B0",t?2.2:2.8,[-10,16,10],16,70))};se.gymkana=(n,e)=>{n.fog=new ye("#D8E4E8",.012),Ke(n,-200,700,260,[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),cl(n,-70),ll(n,"#7AA850"),nd(n,0,-9,9,3.4);let t=Ee(7);for(let s=0;s<18;s++)_t(n,(t()-.5)*44,-14-t()*14,1.3+t()*.6,al,s);let i=new D(new en(1,32),_("#6A4A2E",{roughness:.4}));i.rotation.x=-Math.PI/2,i.scale.set(1.6,1,1),i.position.set(1.2,.015,-1.2),n.add(i);for(let s of[-3,3]){let o=new D(new Qt(.18,.45,12),_("#F2A766"));o.position.set(s,.22,.8),n.add(o)}n.add(new me("#E9EEFF","#5A6A4A",1)),n.add(Ue("#FFE2B0",2.8,[-10,16,10],16,70))};se.lagoNoche=(n,e)=>{n.background=new ne("#05071A"),n.fog=new ye("#0A0E24",.02),on(n,4200,200,11),Ke(n,-150,600,220,[[0,"#03040E"],[.6,"#0E1434"],[1,"#22284A"]]),cl(n,-80,"#141A30","#3A4460",6),ll(n,"#1E2A20"),nd(n,0,-8,12,4,"#1A2A48",!0);let t=Ee(17);for(let o=0;o<24;o++){let r=(t()-.5)*40;_t(n,r,-14-t()*14,1.3+t()*.6,Pu,o)}for(let[o,r]of[[-6,-2],[6.5,-3],[-8,-5]])_t(n,o,r,1.3,Pu,o*3|0);let i=ze("#F4F0D8",5,.9);i.position.set(14,22,-90),i.material.fog=!1,n.add(i),n.add(new me("#6A78C8","#10141E",.55));let s=new gi("#9AA8E8",.6);s.position.set(8,12,-6),n.add(s)};se.cima=(n,e)=>{n.fog=new ye("#E4EEF4",.006),Ke(n,-200,900,300,[[0,"#2F6AB8"],[.55,"#8EC0E8"],[1,"#F4F8FA"]]);let t=new D(new fe(800,800),_("#F6F8FA",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.y=-14,n.add(t);let i=Ee(9);for(let l=0;l<40;l++){let c=ze("#FFFFFF",18+i()*14,.55);c.position.set((i()-.5)*300,-12+i()*3,-40-i()*200),n.add(c)}for(let l=0;l<6;l++){let c=10+i()*8,h=new D(new Qt(8+i()*6,c,6),_("#8A8EA0"));h.position.set(-60+l*24,-14+c/2,-90-i()*40),n.add(h);let d=new D(new Qt(3,c*.3,6),_("#F4F6FA"));d.position.set(h.position.x,-14+c*.85,h.position.z),n.add(d)}let s=new D(new Xe(4.5,9,14,9),_("#8A8070",{roughness:1}));s.position.set(0,-7,-1),n.add(s);let o=new D(new en(4.6,9),_("#9A9070",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,-1),n.add(o);for(let l=0;l<10;l++){let c=new D(new Gn(.3+i()*.4),_("#7A7262")),h=i()*6.28;c.position.set(Math.cos(h)*(3+i()),.1,-1+Math.sin(h)*(2.5+i())),!(c.position.z>1.2)&&n.add(c)}n.add(S(.5,1,.5,_("#C8C0A8"),-2.6,.5,-2.6));let r=S(.06,.9,.06,_("#3A3A40"),-2.6,1.45,-2.6);n.add(r),n.add(S(.5,.06,.06,_("#3A3A40"),-2.6,1.6,-2.6));let a=ue(gt(["PICO \xB7 2.130 m"],{bg:"#FBF7EC",fg:"#2A2A34",size:70,w:600,h:150}),1,.25);a.position.set(-2.6,.75,-2.34),n.add(a),n.add(new me("#EEF4FF","#8A8070",1.05)),n.add(Ue("#FFF0D0",3,[-8,18,10],12,60))};se.sendero=(n,e)=>{n.fog=new ye("#C8D8C8",.02),Ke(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),cl(n,-60,"#7A8EAE"),ll(n,"#6E8A48");let t=new D(new fe(2.2,60),_("#B49A72",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.set(0,.012,-20),n.add(t);let i=Ee(23);for(let s=0;s<30;s++){let o=i()<.5?-1:1;_t(n,o*(2.6+i()*12),2-i()*30,1.2+i()*.7,al,s)}for(let s=0;s<8;s++){let o=new D(new Gn(.2+i()*.3),_("#8A8070"));o.position.set((i()<.5?-1:1)*(1.3+i()),.1,-i()*10),n.add(o)}n.add(new me("#E9EEFF","#5A6A4A",1)),n.add(Ue("#FFE2B0",2.6,[-10,16,10],16,70))};se.comedor=(n,e)=>{n.background=new ne("#0E0A1E"),n.fog=new ye("#140E2A",.03),n.add(Hn(20,14,"#6A4A30")),n.add(S(20,5,.3,_("#5A3A2A"),0,2.5,-4.2));for(let a of[-1,1])n.add(S(.3,5,14,_("#5A3A2A"),a*8,2.5,0));for(let a=0;a<9;a++)n.add(S(.12,5,.1,_("#3A2418"),-8+a*2,2.5,-4));let t=ue(gt(["FIESTA FIN DE CURSO"],{bg:"#E8447A",fg:"#FFFFFF",size:80,w:1100,h:170}),4,.62);t.position.set(0,3.6,-4),n.add(t);for(let a of[-5.2,5.2]){n.add(S(1,.08,4,_("#8E6242"),a,.78,-1.2));for(let[l,c]of[[-1,-2.8],[1,-2.8],[-1,.4],[1,.4]])n.add(S(.06,.78,.06,_("#3A2418"),a+l*.4,.39,c))}let i=[];for(let a=0;a<26;a++){let l=-7+a*.56,c=ze(["#FF6A9A","#6AD8FF","#FFD84A","#9AFF8A"][a%4],.35,.9);c.position.set(l,3-Math.sin(a/25*Math.PI)*.5,-3.8),n.add(c),i.push(c)}let s=new D(new en(2.8,48),new pe({color:"#2A2240",roughness:.2,metalness:.4,emissive:"#4A2A7A",emissiveIntensity:.35}));s.rotation.x=-Math.PI/2,s.position.set(0,.015,-.8),n.add(s);let o=[];for(let[a,l]of[["#FF3A8A",-3],["#3AB8FF",0],["#FFD83A",3]]){let c=new qe(a,10,9,1.4);c.position.set(l,3.2,0),n.add(c),o.push(c)}n.add(new me("#8A7AC8","#20142A",.55));let r=new Rn("#FFE8F0",30,14,.6,.6,1.2);r.position.set(0,6,3),r.target.position.set(0,0,-.8),r.castShadow=!0,n.add(r,r.target),n.userData.disco=a=>{o.forEach((l,c)=>{l.position.x=Math.sin(a*.9+c*2.1)*3.5,l.intensity=8+Math.sin(a*5+c)*3}),i.forEach((l,c)=>l.material.opacity=.55+.45*Math.sin(a*4+c))}};se.salida=(n,e)=>{let t=!!e.dusk,i=!!e.manana;se.barrio(n,{dusk:t});let s=Su("#F2C14E");s.rotation.y=Math.PI/2,s.position.set(1,0,-3.4),n.add(s);let o=ue(gt(["VIAJE FIN DE CURSO"],{bg:"#2F5A9A",fg:"#FFFFFF",size:70,w:900,h:140}),2.6,.4);if(o.position.set(1,2.3,-2.18),n.add(o),i){let r=new gi("#FFD0A0",.8);r.position.set(10,3,6),n.add(r)}};var _r=(n,e,t=200,i=200,s={})=>{let o=new D(new fe(t,i),_(e,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},vr=(n,e=1.6)=>new pe({color:n,emissive:n,emissiveIntensity:e});function id(n=2.6){let e=new ie,t=de(1024,300,s=>{s.clearRect(0,0,1024,300),s.fillStyle="#E2231A",s.beginPath(),s.roundRect(10,30,780,240,60),s.fill(),s.fillStyle="#fff",s.font="900 112px Inter",s.textAlign="center",s.textBaseline="middle",s.fillText("SUSCR\xCDBETE",400,156),s.fillStyle="#F2C14E",s.beginPath(),s.arc(910,150,100,0,7),s.fill(),s.fillStyle="#2A2A34",s.beginPath(),s.moveTo(860,190),s.quadraticCurveTo(870,80,910,78),s.quadraticCurveTo(950,80,960,190),s.closePath(),s.fill(),s.fillRect(850,186,120,16),s.beginPath(),s.arc(910,214,14,0,7),s.fill(),s.beginPath(),s.arc(910,70,10,0,7),s.fill()}),i=ue(t,n,n*300/1024,{blend:!0});return i.renderOrder=6,e.add(i),e.userData.m=i,e}function ly(n="#FFB25A"){let e=new ie,t=new D(new Xe(.16,.12,.34,12),vr(n,1.8));e.add(t);let i=ze(n,1,.55);return e.add(i),e}var cy=(n,e,t,i=3)=>{let s=Ee(i),o=["#F2A8C8","#FBF7EC","#F2C14E","#B48AE8","#E8667F"];for(let r=0;r<e;r++){let a=new D(new at(.07+s()*.06,10,8),vr(o[r%5],.4));a.position.set((s()-.5)*t[0],.06,t[2]-s()*t[1]),n.add(a);let l=S(.02,.12,.02,_("#3E8A52"),a.position.x,.02,a.position.z,!1);n.add(l)}};se.desvan=(n,e)=>{let t=!!e.night;n.background=new ne("#1A120C"),n.fog=new ye("#2A1C12",.05),n.add(Hn(16,14,"#6A4630"));for(let h of[-1,1]){let d=S(16,.15,7.5,_("#5A3A26",{roughness:.9}),0,0,0);d.position.set(0,3.3,-1.2+h*2.3),d.rotation.x=h*-.62,d.position.y=3.2,d.position.z=h>0?2.4:-4.4,d.rotation.x=h>0?.62:-.62,h<0&&n.add(d)}n.add(S(16,6,.2,_("#4E3422",{roughness:1}),0,2.5,-4.6));for(let h=0;h<6;h++){let d=S(.22,.22,9,_("#3A2618"),-6+h*2.4,4.4,-1);n.add(d)}let i=Ee(6);for(let h=0;h<9;h++){let d=Ru(.5+i()*.5);d.position.set(-5+i()*10,0,-3.6+i()*1.2),d.rotation.y=i(),Math.abs(d.position.x)>1.4&&n.add(d)}let s=S(1.4,.8,.7,_("#6A3A22",{roughness:.7}),-3.2,.4,-2.2);n.add(s),n.add(S(1.44,.1,.74,_("#C9A06A",{metalness:.4}),-3.2,.55,-2.2));let o=mt(.9,.9,t?"#5A6AA8":"#FFE2A8",t?.6:1.6);o.position.set(2.6,2.9,-4.48),n.add(o);let r=Bi(1.4,7,t?"#9FB0FF":"#FFD9A0",t?.08:.2);r.position.set(1.6,1.7,-2.6),r.rotation.set(-.2,0,-.75),n.add(r);let a=new D(new at(.09,12,10),vr("#FFD089",2));a.position.set(0,3.1,-1.2),n.add(a),n.add(S(.01,1.2,.01,"#111",0,3.75,-1.2,!1));let l=new qe("#FFB66E",9,9,1.4);l.position.set(0,3,-1),l.castShadow=!0,n.add(l),n.add(new me("#FFD8A8","#3A2418",.55));let c=[];for(let h=0;h<40;h++){let d=ze("#FFE8C0",.05,.6);d.position.set(.5+i()*2.4,.6+i()*2.6,-3+i()*2.6),n.add(d),c.push(d)}n.userData.dust=c};se.pasillo=(n,e)=>{n.background=new ne("#1A1036"),n.fog=new ye("#2A1850",.045),on(n,1600,120,7),_r(n,"#C8A8E8",8,120,{roughness:.9}).position.z=-40;let t=Ee(11),i=["#E8667F","#36AEA2","#F2C14E","#4A86C7","#7F6BC4","#F2913A","#5FB04A"];for(let u=0;u<26;u++)for(let p of[-1,1]){let g=-2-u*2.2,E=i[(u*2+(p>0?1:0))%i.length],m=S(.12,2.6,1.3,_("#F4ECD6"),p*2.4,1.3,g);n.add(m);let f=S(.08,2.3,1.05,_(E,{roughness:.6}),p*2.35,1.15,g);n.add(f);let A=new D(new at(.05,8,6),vr("#F2C14E",.6));A.position.set(p*2.29,1.1,g+.35),n.add(A)}let s=new ie,o=new ie;o.position.set(0,0,.55),s.add(o);let r=S(.08,2.3,1.05,_("#F2A8C8",{roughness:.5}),0,1.15,-.525);o.add(r);let a=new D(new at(.05,8,6),vr("#F2C14E",.8));a.position.set(-.06,1.1,-.9),o.add(a);let l=ue(gt(["SARA"],{bg:"#FBF7EC",fg:"#C9361F",size:110,w:400,h:160}),.6,.24);l.position.set(-.06,1.85,-.525),l.rotation.y=-Math.PI/2,o.add(l);let c=mt(.04,2.3,"#FFF0C8",2.2);c.rotation.y=-Math.PI/2,c.position.set(.05,1.15,-.525),s.add(c),s.position.set(2.35,0,-8.6),n.add(s),n.userData.door=o,n.userData.doorPos=[2.35,0,-8.6];for(let u=0;u<14;u++){let p=ze(["#FFB2E0","#B2D8FF","#FFF2B0"][u%3],.25+t()*.3,.7);p.position.set((t()-.5)*4,.5+t()*3,-1-t()*30),n.add(p)}n.add(new me("#D8C8FF","#4A3070",1));let h=new qe("#FFE0F0",14,14,1.4);h.position.set(0,3,-4),n.add(h);let d=new qe("#B8C8FF",10,14,1.4);d.position.set(0,3,-12),n.add(d)};se.playaSueno=(n,e)=>{n.fog=new ye("#E8B8E0",.018),Ke(n,-120,600,240,[[0,"#6A4AB8"],[.45,"#C88AD8"],[.75,"#F6B8C8"],[1,"#FFE2D0"]]);let t=ze("#FFF6E0",16,.9);t.position.set(10,22,-110),t.material.fog=!1,n.add(t);let i=new D(new en(4,40),new Qe({color:"#FFF6E8",fog:!1}));i.position.set(10,22,-112),n.add(i);let s=_r(n,"#F8EEF2",200,200),o=new D(new fe(400,200),new pe({color:"#B48AE8",roughness:.12,metalness:.35,emissive:"#6A3AA8",emissiveIntensity:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-104),n.add(o),n.userData.sea=o;let r=S(400,.02,.3,_("#FFFFFF",{roughness:.5}),0,.04,-4.1,!1);n.add(r),n.userData.foam=r;let a=Ee(4);for(let l=0;l<70;l++){let c=ze("#FFFFFF",.08+a()*.1,.8);c.position.set((a()-.5)*16,.05,2-a()*6),n.add(c)}for(let l=0;l<4;l++){let c=new ie;c.add(S(.18,2.8,.18,_("#E8A0C0"),0,1.4,0));let h=ze(["#7FD08A","#F2C14E","#5AC8FF","#FF8AC8"][l],1.6,.8);h.position.y=3,c.add(h),c.position.set([-6,-3.6,4.5,7][l],0,[-2.6,-3.4,-3,-2][l]),n.add(c)}n.add(new me("#FFE0F6","#B88AC8",1.15)),n.add(Ue("#FFD8E8",2,[8,14,-6],14,60))};se.baile=(n,e)=>{n.background=new ne("#0E0A28"),n.fog=new ye("#1A1240",.03),on(n,2400,160,3),Ke(n,-100,500,200,[[0,"#0A0820"],[.6,"#2A1A58"],[1,"#6A3A78"]]),_r(n,"#3A2A5A");let t=new D(new en(3.2,48),new pe({color:"#F4E8F8",roughness:.25,metalness:.2,emissive:"#8A6AB8",emissiveIntensity:.25}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,-1),t.receiveShadow=!0,n.add(t),cy(n,260,[16,12,3]);for(let[a,l]of[[-4.2,-2.4],[4.2,-2.4],[-5.2,-5],[5.2,-5],[0,-6]]){let c=rl();c.position.set(a,0,l),n.add(c)}let i=Ee(9),s=[];for(let a=0;a<22;a++){let l=ly(["#FFB25A","#FF8A6A","#FFD27A"][a%3]);l.position.set((i()-.5)*12,2.6+i()*4,-1-i()*9),l.userData.y0=l.position.y,l.userData.ph=i()*6,n.add(l),s.push(l)}n.userData.farol=s,n.add(new me("#B8A8FF","#2A1A3A",.7));let o=new Rn("#FFE2C8",50,20,.6,.6,1.2);o.position.set(0,8,3),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target);let r=new qe("#FFB25A",8,12,1.5);r.position.set(0,3.5,-2),n.add(r)};se.estadio=(n,e)=>{n.background=new ne("#0A1020"),n.fog=new ye("#18203A",.02),on(n,800,160,5);let t=de(512,512,h=>{for(let d=0;d<8;d++)h.fillStyle=d%2?"#3E8A3E":"#4A9A46",h.fillRect(0,d*64,512,64);h.strokeStyle="#F4F4F4",h.lineWidth=6,h.strokeRect(20,20,472,472),h.beginPath(),h.moveTo(20,256),h.lineTo(492,256),h.stroke(),h.beginPath(),h.arc(256,256,60,0,7),h.stroke()}),i=new D(new fe(40,40),new pe({map:t,roughness:.9}));i.rotation.x=-Math.PI/2,i.position.z=-14,i.receiveShadow=!0,n.add(i);let s=new ie,o=_("#FFFFFF",{roughness:.4});s.add(S(.12,2.4,.12,o,-3.6,1.2,0),S(.12,2.4,.12,o,3.6,1.2,0),S(7.3,.12,.12,o,0,2.4,0));let r=new D(new fe(7.2,2.4),new Qe({color:"#FFFFFF",transparent:!0,opacity:.18,side:At}));r.position.set(0,1.2,-1),s.add(r),s.position.set(0,0,-7),n.add(s);for(let h=0;h<4;h++)n.add(S(60,1,2,_(["#2A3A6A","#3A2A5A","#2A3A6A","#3A2A5A"][h]),0,.5+h*1.1,-14-h*2));let a=[],l=Ee(2);for(let h=0;h<4;h++)for(let d=0;d<48;d++)a.push([-24+d+l()*.4,1+h*1.1,-14-h*2]);fr(n,a,{h:1.3,tint:"#C8C8E8",raised:.7});for(let h of[-1,1]){let d=ze("#FFFFFF",6,.9);d.position.set(h*16,14,-20),n.add(d)}n.add(new me("#D8E0FF","#2A3A2A",1));let c=Ue("#FFFFFF",2.6,[6,16,8],14,60);n.add(c)};se.concierto=(n,e)=>{n.background=new ne("#0C0820"),n.fog=new ye("#140C2C",.025);let t=S(14,.6,6,_("#2A1E48",{metalness:.3,roughness:.4}),0,.3,-2.5);t.receiveShadow=!0,n.add(t),_r(n,"#140E26").position.y=-.01;let i=mt(14,6,"#3A1E6A",.5);i.position.set(0,3.6,-5.5),n.add(i);let s=Ee(4);for(let l=0;l<9;l++){let c=ze(["#FF5A9A","#5AC8FF","#F2C14E"][l%3],1.2,.9);c.position.set(-6+l*1.5,6,-5),n.add(c);let h=Bi(1.2,8,["#FF5A9A","#5AC8FF","#F2C14E"][l%3],.1);h.position.set(-6+l*1.5,3,-4.5),h.rotation.z=(l-4)*.08,n.add(h)}let o=new ie;o.add(S(.03,1.4,.03,_("#2A2A30",{metalness:.6}),0,.7+.6,0));let r=new D(new at(.06,12,10),_("#888",{metalness:.8}));r.position.y=2.05,o.add(r),o.position.set(.5,0,-.6),n.add(o);for(let l=0;l<40;l++){let c=ze(["#FFF2C0","#B8E0FF","#FFB2E0"][l%3],.18,.8);c.position.set(-7+s()*14,1.2+s()*1.2,2.5+s()*3),n.add(c)}n.add(new me("#B8A8FF","#2A1A3A",.8));let a=new Rn("#FFF2D8",70,22,.45,.5,1.2);a.position.set(0,9,4),a.target.position.set(0,.6,-.6),a.castShadow=!0,n.add(a,a.target)};se.gris=(n,e)=>{n.background=new ne("#1C1E24"),n.fog=new ye("#262830",.06),_r(n,"#4A4C54"),n.add(S(14,7,.2,_("#5A5C64",{roughness:1}),0,3.5,-4)),n.add(S(.2,7,12,_("#52545C",{roughness:1}),-4.2,3.5,0)),n.add(S(.2,7,12,_("#52545C",{roughness:1}),4.2,3.5,0));let t=mt(1.2,1.4,"#8A94A8",.35);t.position.set(1.8,2.8,-3.88),n.add(t);for(let o of[1.8])n.add(S(.06,1.4,.05,"#3A3C44",o,2.8,-3.86)),n.add(S(1.2,.06,.05,"#3A3C44",o,2.8,-3.86));n.add(new me("#A8B0C8","#2A2A30",.6));let i=new Rn("#C8D0E8",28,14,.5,.7,1.3);i.position.set(-1.4,6,1),i.target.position.set(-2.6,0,-2.8),i.castShadow=!0,n.add(i,i.target);let s=new qe("#FFD8A0",0,10,1.2);s.position.set(-2,2.4,-1.4),n.add(s),n.userData.warm=s};se.labSueno=(n,e)=>{se.lab(n,e),vu(n,-1.4,-1.6,"#4A86C7");let t=new ie;t.add(S(.12,1.4,.12,_("#3A3A44"),0,.7,0)),t.add(S(1,.7,.1,_("#20242E"),0,1.7,0));let i=mt(.9,.6,"#7FD08A",.6);i.position.set(0,1.7,.06),t.add(i),t.position.set(1,0,-2.4),t.rotation.y=-.4,n.add(t),n.userData.mon=i};var hl=(n,e,t=200,i=200,s={})=>{let o=new D(new fe(t,i),_(e,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},Iu=(n,e=1.6)=>new pe({color:n,emissive:n,emissiveIntensity:e}),hy=(n="#8C8A84",e=3)=>{let t=de(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let s=Ee(e);for(let o=0;o<900;o++)i.fillStyle=`rgba(${s()<.5?"255,255,255":"0,0,0"},${s()*.07})`,i.fillRect(s()*512,s()*512,2+s()*6,2+s()*6);i.strokeStyle="rgba(0,0,0,.18)",i.lineWidth=3;for(let o=128;o<512;o+=128)i.beginPath(),i.moveTo(0,o),i.lineTo(512,o),i.stroke();for(let o=0;o<5;o++){i.strokeStyle="rgba(40,30,20,.12)",i.lineWidth=8,i.beginPath();let r=s()*512;i.moveTo(r,0),i.lineTo(r+(s()-.5)*30,140+s()*300),i.stroke()}});return t.wrapS=t.wrapT=$t,t},Ls=(n,e,t,i,s,o,r,a=3)=>{let l=hy(r);l.repeat.set(Math.max(1,Math.max(n,t)/a),Math.max(1,e/a));let c=new D(new gn(n,e,t),new pe({map:l,roughness:.95}));return c.position.set(i,s,o),c.receiveShadow=!0,c.castShadow=!0,c};function dy(n="#B8B4A8"){let e=new ie,t=new D(new Xe(.09,.09,.22,18),_(n,{metalness:.6,roughness:.35}));t.position.y=.11,t.castShadow=!0,e.add(t);let i=new D(new Xe(.092,.092,.12,18,1,!0),new pe({map:de(256,64,s=>{s.fillStyle="#7A8A3A",s.fillRect(0,0,256,64),s.fillStyle="#F4E8C8",s.font="800 30px Inter",s.textAlign="center",s.fillText("JUD\xCDAS \xB7 1987",128,44)}),roughness:.7}));return i.position.y=.11,e.add(i),e}function uy(){let n=new ie;n.add(S(1,.8,.6,_("#4A6A4A",{roughness:.6,metalness:.3}),0,.4,0)),n.add(S(.3,.3,.02,_("#222"),-.25,.5,.31));let e=new D(new at(.04,10,8),Iu("#5AE05A",2.5));e.position.set(.3,.62,.31),n.add(e);for(let t=0;t<5;t++)n.add(S(.02,.4,.02,_("#2A3A2A"),.05+t*.06,.4,.31));return n.userData.led=e,n}function fy(){let n=new ie;n.add(S(.36,.5,.08,_("#3A3C3A",{metalness:.5}),0,0,0));let e=new ie;e.position.set(0,0,.06),n.add(e);let t=S(.05,.4,.05,_("#9A9A9A",{metalness:.8,roughness:.3}),0,.2,0);e.add(t);let i=new D(new at(.07,14,10),_("#D8251A",{roughness:.3}));return i.position.y=.42,e.add(i),e.rotation.x=-.5,n.userData.piv=e,n.userData.knob=i,n}function Lu(){let n=new ie;n.add(S(8,2.4,2.5,_("#F2B830",{roughness:.5}),0,1.6,0)),n.add(S(8.02,.25,2.52,_("#2A2A2A"),0,.9,0));for(let t=0;t<7;t++)for(let i of[-1,1])n.add(S(.85,.7,.02,_("#9AC8E8",{metalness:.4,roughness:.15}),-3.3+t*1.05,2.1,i*1.26));for(let t of[-2.6,2.6])for(let i of[-1,1]){let s=new D(new Xe(.45,.45,.3,16),_("#1A1A1A"));s.rotation.x=Math.PI/2,s.position.set(t,.45,i*1.2),n.add(s)}let e=ze("#FFF2C0",.5,.9);return e.position.set(4.02,1.1,.8),n.add(e),n}function Du(n,e,t={}){let i=gt(n,{bg:"#3A4A2A",fg:"#F4E8C8",size:90,w:1100,h:260,...t});return ue(i,e,e*(t.h||260)/(t.w||1100))}se.bunker=(n,e)=>{let t=!!e.dark,i=!!e.open;n.background=new ne("#0E0F10"),n.fog=new ye(t?"#050608":"#2A2A28",t?.08:.045);let s=Ls(12,.2,10,0,-.1,-.5,"#6E6C66",2.5);n.add(s),n.add(Ls(12,4,.3,0,2,-3.55,"#8C8A84")),n.add(Ls(.3,4,10,-4.2,2,-.5,"#84827C")),n.add(Ls(.3,4,10,4.2,2,-.5,"#84827C")),n.add(Ls(12,.3,10,0,3.6,-.5,"#7A7872"));for(let R of[-2.4,0,2.4])n.add(S(.25,.3,10,_("#6A6862"),R,3.35,-.5));let o=new ie;o.add(S(2,.2,.3,_("#5A5E5A",{metalness:.6,roughness:.4}),0,2.5,0),S(.2,2.6,.3,_("#5A5E5A",{metalness:.6,roughness:.4}),-.95,1.25,0),S(.2,2.6,.3,_("#5A5E5A",{metalness:.6,roughness:.4}),.95,1.25,0)),o.position.set(0,0,-3.36),n.add(o);let r=new ie;r.position.set(-.85,0,-3.3),n.add(r);let a=_("#6E7670",{metalness:.7,roughness:.35}),l=S(1.7,2.4,.16,a,.85,1.2,0);r.add(l);for(let R of[.5,1.9])r.add(S(1.6,.08,.04,_("#5A605C",{metalness:.7}),.85,R,.1));let c=new D(new Ot(.26,.035,8,28),_("#B8241A",{metalness:.4,roughness:.4}));c.position.set(.85,1.25,.14),r.add(c);for(let R=0;R<3;R++){let x=S(.5,.03,.03,_("#B8241A"),.85,1.25,.14);x.rotation.z=R*Math.PI/3,r.add(x)}r.rotation.y=i?-1.45:0,n.userData.door=r,n.userData.wheel=c;let h=fy();h.position.set(1.55,1.45,-3.36),n.add(h),n.userData.lever=h.userData.piv,n.userData.leverKnob=h.userData.knob;let d=ue(gt(["\xA1NO TOCAR!"],{bg:"#F2C14E",fg:"#2A2A34",size:80,w:500,h:130}),.5,.13);d.position.set(1.55,1.82,-3.38),n.add(d);let u=R=>{let x=new ie,b=_("#4A5450",{metalness:.6,roughness:.4});for(let T of[-.45,.45])for(let I of[-1,1])x.add(S(.06,2.3,.06,b,T,1.15,I));for(let T of[.45,1.6])x.add(S(.96,.06,2.1,b,0,T,0)),x.add(S(.86,.14,1.96,_("#7A8A6A",{roughness:1}),0,T+.1,0)),x.add(S(.5,.1,.3,_("#D8D2C0"),0,T+.21,-.8));return x.position.set(R,0,-1.1),x};n.add(u(-3.3)),n.add(u(3.3));let p=new ie;for(let R of[.9,1.5])p.add(S(1.4,.05,.35,_("#5A4A3A"),0,R,0));for(let R of[-.7,.7])p.add(S(.05,1.6,.35,_("#5A4A3A"),R,.8,0));p.position.set(-2,0,-3.2),n.add(p);let g=[];for(let R=0;R<6;R++){let x=dy();x.position.set(-2.5+R%3*.26,R<3?.93:1.53,-3.2),p.parent.add(x),g.push(x)}n.userData.cans=g;let E=uy();E.position.set(2.6,0,-3),n.add(E),n.userData.gen=E.userData.led;let m=new ie;m.add(S(.06,.7,.9,_("#3A3C3A",{metalness:.5}),0,0,0));for(let R=0;R<6;R++)m.add(S(.08,.04,.8,_("#5A5C5A",{metalness:.6}),.02,-.28+R*.11,0));if(m.position.set(-4.02,2.75,-1.1),n.add(m),e.mesa!==!1){n.add(S(1.4,.06,.8,_("#5A4632"),0,.75,.3));for(let R of[-.6,.6])for(let x of[-.32,.32])n.add(S(.05,.75,.05,_("#3A2E22"),R,.375,.3+x))}if(e.museo){let R=Du(["MUSEO DE LA GUERRA FR\xCDA"],2.4,{size:80});R.position.set(-2,2.6,-3.38),n.add(R)}let f=ue(de(360,480,R=>{R.fillStyle="#E8D8A0",R.fillRect(0,0,360,480),R.fillStyle="#7A2A1A",R.font="900 46px Fraunces",R.textAlign="center",R.fillText("REFUGIO",180,70),R.fillStyle="#3A3A2A",R.fillRect(80,140,200,140),R.fillStyle="#E8D8A0",R.beginPath(),R.moveTo(60,150),R.lineTo(180,90),R.lineTo(300,150),R.fill(),R.fillStyle="#7A2A1A",R.font="700 30px Inter",R.fillText("1962",180,340)}),.5,.66);f.position.set(2.6,2.3,-3.38),n.add(f);let A=[];for(let R of[-1.6,1.6]){let x=new D(new at(.09,12,10),Iu("#FFD089",t?0:2.2));x.position.set(R,3.1,-.6),n.add(x),A.push(x),n.add(S(.22,.02,.22,_("#333"),R,3.2,-.6,!1))}let v=[];if(!t)for(let R of[-1.6,1.6]){let x=new qe("#FFC27A",11,10,1.4);x.position.set(R,2.9,-.4),x.castShadow=R<0,n.add(x),v.push(x)}let y=new me(t?"#3A4A6A":"#E8DCC8",t?"#0A0A0E":"#3A3430",t?.12:.55);if(n.add(y),n.userData.lights=v,n.userData.bulbs=A,n.userData.hemi=y,i){let R=mt(1.7,2.4,"#FFF4D8",3.2);R.position.set(0,1.2,-3.5),n.add(R);let x=Bi(2.2,8,"#FFE8B8",.3);x.position.set(0,1.4,-.6),x.rotation.set(-1.25,0,0),n.add(x);let b=new Rn("#FFF0D0",60,14,.6,.6,1.2);b.position.set(0,2.2,-3.6),b.target.position.set(0,0,1.5),b.castShadow=!0,n.add(b,b.target),n.userData.sunObjs=[R,x,b]}let P=Ee(5),C=[];for(let R=0;R<26;R++){let x=ze("#FFE8C0",.04,t?.2:.5);x.position.set((P()-.5)*6,.5+P()*2.6,-3+P()*4),n.add(x),C.push(x)}n.userData.dust=C};se.bosqueBunker=(n,e)=>{let t=!!e.storm;n.fog=new ye(t?"#1A1E28":"#C8D0B8",t?.045:.022),Ke(n,-100,500,200,t?[[0,"#05070C"],[.6,"#1A2030"],[1,"#2A3040"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),hl(n,t?"#2A3A24":"#6E8A48");let i=Ee(14);for(let a=0;a<30;a++){let l=(i()-.5)*34,c=-3-i()*24;Math.abs(l)<4&&c>-9||_t(n,l,c,1.2+i()*.8,t?["#1E2E1E","#24381F","#2E4628","#3A4A2A"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],a)}let s=new D(new at(3.2,24,12,0,Math.PI*2,0,Math.PI/2),_(t?"#3A4A30":"#6E8A50",{roughness:1}));s.scale.set(1.3,.7,1),s.position.set(0,0,-6.5),n.add(s),n.add(Ls(3.2,2.6,.8,0,1.3,-4,"#8C8A84")),n.add(S(1.5,2,.1,_("#5E6660",{metalness:.6,roughness:.4}),0,1,-3.56));let o=Du(["MUSEO DE LA GUERRA FR\xCDA"],3,{size:84});o.position.set(0,2.95,-3.55),n.add(o);let r=Lu();if(r.position.set(e.busX??6.5,0,-1.4),r.rotation.y=Math.PI,n.add(r),n.userData.bus=r,t){n.add(new me("#6A7A9A","#1A1E1A",.75));let a=new me("#DDE6FF","#5A6070",0);n.add(a),n.userData.flash=a;let l=Ue("#7A8AB8",.5,[-8,14,8],14,60);n.add(l);let c=[],h=new Qe({color:"#AFC4E8",transparent:!0,opacity:.45});for(let d=0;d<260;d++){let u=new D(new gn(.012,.45,.012),h);u.userData.p=[(i()-.5)*16,i()*8,4-i()*14,i()],n.add(u),c.push(u)}n.userData.rain=d=>c.forEach(u=>{let[p,g,E,m]=u.userData.p;u.position.set(p+(d*1.2+m)%1*-.3,7-(g+d*14)%8,E),u.rotation.z=.12})}else n.add(new me("#E9EEFF","#5A6A4A",.95)),n.add(Ue("#FFD29A",2.6,[-12,16,10],16,70))};se.puente=(n,e)=>{let t=!!e.normal;n.fog=new ye("#C8D8E0",t?.02:.012),Ke(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),n.add(new me("#E9EEFF","#5A6A4A",1)),n.add(Ue("#FFE2B0",2.6,[-10,18,12],16,80));let i=Ee(21),s=["#2E4F2C","#3B6636","#55813F","#A9B65A"];if(t){hl(n,"#6E8A48");let l=new D(new fe(3.4,60),_("#5A8AB0",{roughness:.15,metalness:.3}));l.rotation.x=-Math.PI/2,l.position.set(0,.02,-10),n.add(l),n.add(S(1.4,.14,5,_("#8E6242"),0,.35,0));for(let c of[-1,1]){n.add(S(.08,.5,5,_("#6A4630"),c*.66,.65,0));for(let h=0;h<5;h++)n.add(S(.1,.6,.1,_("#6A4630"),c*.66,.3,-2+h))}for(let c=0;c<16;c++)_t(n,(i()<.5?-1:1)*(4+i()*10),-2-i()*20,1.2+i()*.6,s,c);n.userData.y=.42;return}for(let l of[-1,1]){let c=Ls(20,40,30,l*16,-20,-6,"#8A7A62",6);n.add(c),hl(n,"#6E8A48",20,30).position.set(l*16,.01,-6);for(let d=0;d<8;d++)_t(n,l*(8+i()*10),-4-i()*18,1.2+i()*.6,s,d+(l>0?9:0))}let o=new D(new fe(14,200),new pe({color:"#4A8AB0",roughness:.2,metalness:.3,emissive:"#1A3A50",emissiveIntensity:.3}));o.rotation.x=-Math.PI/2,o.position.set(0,-38,-40),n.add(o);for(let l=0;l<8;l++){let c=new D(new Gn(1.5+i()*2),_("#7A6A52"));c.position.set((i()-.5)*10,-38,-10-i()*60),n.add(c)}let r=l=>-.55*(1-(l/6)**2);n.userData.sag=r;let a=_("#9A7448",{roughness:.9});for(let l=0;l<=40;l++){let c=-6+l*.3,h=S(.22,.05,1.1,a,c,r(c),0);h.rotation.z=Math.atan(.55*2*c/36),n.add(h)}for(let l of[-1,1]){let c=[];for(let d=0;d<=24;d++){let u=-6+d*.5;c.push(new L(u,r(u)+1,l*.55))}let h=new D(new is(new Di(c),60,.025,6),_("#C8B088"));n.add(h);for(let d=0;d<=24;d+=2){let u=-6+d*.5;n.add(S(.015,1,.015,_("#C8B088"),u,r(u)+.5,l*.55))}for(let d of[-6.1,6.1])n.add(S(.18,1.6,.18,_("#6A4630"),d,.8,l*.55))}n.userData.y=0};se.marte=(n,e)=>{n.background=new ne("#10141A"),n.fog=new ye("#1A2028",.05);let t=new D(new Xe(2.4,2.4,30,28,1,!0),new pe({color:"#C8CCD0",side:cn,roughness:.6,metalness:.2}));t.rotation.x=Math.PI/2,t.position.set(0,1.9,-10),n.add(t),n.add(S(3.6,.1,30,_("#6A707A",{metalness:.4}),0,0,-10));for(let o=0;o<10;o++){let r=new D(new Ot(2.38,.05,6,28),_("#8A9098",{metalness:.6}));r.position.set(0,1.9,2-o*3),n.add(r);let a=mt(1,.2,"#DDEEFF",1.6);a.rotation.x=Math.PI/2,a.position.set(0,4.2,1-o*3),n.add(a)}for(let o of[-1,1])for(let r=0;r<4;r++){n.add(S(.6,.5,1.8,_("#7A8A9A"),o*1.5,.45,-1-r*3)),n.add(S(.05,.6,.5,_("#2A3A4A"),o*1.75,1.6,-r*3));let a=mt(.5,.32,["#7FD08A","#5AC8FF"][r%2],.6);a.rotation.y=-o*Math.PI/2,a.position.set(o*1.72,1.6,-r*3),n.add(a)}let i=ue(gt(["MARS-500 \xB7 MOSC\xDA"],{bg:"#2A3A6A",fg:"#FFFFFF",size:80,w:900,h:150}),2,.33);i.position.set(0,3,-6),n.add(i),n.add(new me("#E8F0FF","#4A505A",.9));let s=new qe("#E8F0FF",12,12,1.4);s.position.set(0,3,0),n.add(s)};se.biosfera=(n,e)=>{n.fog=new ye("#F2D8B0",.012),Ke(n,-200,700,260,[[0,"#5F96C8"],[.6,"#F0C890"],[1,"#FFE2B8"]]),hl(n,"#D8B07A");let t=Ee(31);for(let l=0;l<8;l++){let c=new D(new Qt(8+t()*8,6+t()*6,6),_("#C88A5A",{roughness:1}));c.position.set(-60+l*18,0,-70-t()*30),n.add(c)}for(let l=0;l<9;l++){let c=new ie;c.add(S(.3,1.6+t(),.3,_("#4A8A4A"),0,.8,0)),c.position.set((t()-.5)*20,0,1-t()*6),Math.abs(c.position.x)>3&&n.add(c)}let i=new pe({color:"#CFE8F0",transparent:!0,opacity:.32,roughness:.05,metalness:.5,side:At}),s=new Qe({color:"#F4F4F0",wireframe:!0}),o=(l,c,h)=>{let d=new Qt(l,l*1.1,4,4);for(let u of[i,s]){let p=new D(d,u);p.rotation.y=Math.PI/4,p.position.set(c,l*.55,h),n.add(p)}};o(5,-3,-12),o(3.4,5,-10);let r=new at(3.6,20,10,0,Math.PI*2,0,Math.PI/2);for(let l of[i,s]){let c=new D(r,l);c.position.set(11,0,-14),n.add(c)}for(let l=0;l<10;l++)_t(n,-6+t()*6,-10-t()*4,.7+t()*.5,["#2E5F2C","#3B7636","#55913F","#A9C65A"],50+l);let a=ue(gt(["BIOSFERA 2 \xB7 ARIZONA"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:1e3,h:150}),2.4,.36);a.position.set(-1,4.6,-6),n.add(a),n.userData.tag=a,n.add(new me("#FFF0DC","#B08A6A",1.05)),n.add(Ue("#FFD29A",3,[-14,16,10],20,70))};se.noria=(n,e)=>{se.parque(n,{dusk:!0});let t=new ie,i=_("#E8E2D2",{metalness:.4,roughness:.4}),s=new D(new Ot(5,.08,8,60),i);t.add(s);let o=s.clone();o.scale.setScalar(.7),t.add(o);for(let a=0;a<12;a++){let l=S(10,.06,.06,i,0,0,0);l.rotation.z=a*Math.PI/12,t.add(l)}let r=[];for(let a=0;a<12;a++){let l=a*Math.PI/6,c=new ie;c.add(S(.7,.6,.6,_(["#E8667F","#F2C14E","#4A86C7","#36AEA2"][a%4]),0,-.35,0)),c.position.set(Math.cos(l)*5,Math.sin(l)*5,0),t.add(c),r.push(c);let h=ze("#FFE2A8",.6,.8);h.position.set(Math.cos(l)*5,Math.sin(l)*5,.1),t.add(h)}t.position.set(2.5,6.2,-9),n.add(t);for(let a of[-1,1]){let l=S(.2,7.5,.2,i,2.5+a*1.8,3.2,-9);l.rotation.z=a*.25,n.add(l)}n.userData.wheel=t,n.userData.cabs=r};var Tr=(n,e=1.6)=>new pe({color:n,emissive:n,emissiveIntensity:e}),Qn=(n="#A8ACB0")=>_(n,{metalness:.75,roughness:.32}),dl=(n="#9EA2A6")=>{let e=de(256,256,t=>{t.fillStyle=n,t.fillRect(0,0,256,256);let i=Ee(7);for(let s=0;s<500;s++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},${i()*.06})`,t.fillRect(0,i()*256,256,1+i()*2)});return new pe({map:e,metalness:.7,roughness:.35})},Hu=(n,e,t,i="#1A1C20",s="#FF5A3A",o=150)=>ue(gt([n],{bg:i,fg:s,size:o,w:300,h:200}),e,t);function Bu(n=7){let e=document.createElement("canvas");e.width=256,e.height=160;let t=e.getContext("2d"),i=new $n(e);i.colorSpace=Gt;let s=(r,a="")=>{t.fillStyle="#0C0D10",t.fillRect(0,0,256,160),t.fillStyle="#FF6A3A",t.font="700 110px 'IBM Plex Mono'",t.textAlign="center",t.fillText(String(r),150,122),a&&(t.font="700 70px Inter",t.fillText(a,50,110)),i.needsUpdate=!0};s(n);let o=new D(new fe(.5,.31),new Qe({map:i,toneMapped:!1}));return o.userData.set=s,o}function py(){let n=new ie;n.add(S(.36,.9,.03,Qn("#8E9296"),0,0,0));let e=[];["12","11","10","9","8","7","6","5","4","3","2","1","0","\u25C0\u25B6"].forEach((r,a)=>{let l=new D(new Xe(.04,.04,.02,16),Tr("#F4E8C8",.15));l.rotation.x=Math.PI/2;let c=a%2,h=Math.floor(a/2);l.position.set(-.07+c*.14,.3-h*.085,.025),n.add(l);let d=ue(gt([r],{bg:"rgba(0,0,0,0)",fg:"#1A1A1A",size:120,w:200,h:160}),.055,.044);d.position.set(-.07+c*.14,.3-h*.085,.037),n.add(d),e.push(l)});let i=new D(new Xe(.05,.05,.025,16),Tr("#F2C14E",.3));i.rotation.x=Math.PI/2,i.position.set(0,-.33,.025),n.add(i);let s=ue(gt(["\u{1F514}"],{bg:"rgba(0,0,0,0)",fg:"#2A2A34",size:120,w:200,h:160}),.06,.048);s.position.set(0,-.33,.04),n.add(s);let o=new ie;for(let r=0;r<5;r++)o.add(S(.16,.012,.01,_("#2A2A2A"),0,-.03*r,.02));return o.position.set(0,-.18,0),n.add(o),n.userData.btns=e,n.userData.alarm=i,n}se.ascensor=(n,e)=>{n.background=new ne("#08090C"),n.fog=new ye("#08090C",.03);let t=1.2,i=-1.6,s=2.8,o=dl("#A4A8AC"),r=S(2.6,.1,2.4,_("#3A3634",{roughness:.8}),0,-.05,-.4);r.receiveShadow=!0,n.add(r);let a=new D(new fe(2.4,2),new pe({map:(()=>{let C=de(256,256,R=>{R.fillStyle="#4A4440",R.fillRect(0,0,256,256),R.strokeStyle="#3A3430",R.lineWidth=3;for(let x=0;x<256;x+=32)R.beginPath(),R.moveTo(x,0),R.lineTo(x,256),R.stroke(),R.beginPath(),R.moveTo(0,x),R.lineTo(256,x),R.stroke()});return C.wrapS=C.wrapT=$t,C.repeat.set(3,3),C})(),roughness:.7}));a.rotation.x=-Math.PI/2,a.position.set(0,.005,-.6),a.receiveShadow=!0,n.add(a),n.add(S(.08,s,2.4,o,-t-.04,s/2,-.4)),n.add(S(.08,s,2.4,o,t+.04,s/2,-.4)),n.add(S(2.6,.08,2.4,_("#5A5E62",{metalness:.4,roughness:.5}),0,s+.04,-.4)),n.add(S(.65,s,.08,o,-t+.325-.02,s/2,i)),n.add(S(.65,s,.08,o,t-.325+.02,s/2,i)),n.add(S(1.2,s-2.2,.08,o,0,2.2+(s-2.2)/2,i));let l=Qn("#B4B8BC"),c=S(.56,2.2,.04,l,-.28,1.1,i+.03),h=S(.56,2.2,.04,l,.28,1.1,i+.03);n.add(c,h),n.add(S(.01,2.2,.045,_("#555"),0,1.1,i+.04));let d=S(1.1,2.2,.02,_("#050505"),0,1.1,i-.02);n.add(d),n.userData.doors=C=>{c.position.x=-.28-.55*C,h.position.x=.28+.55*C};let u=Bu(e.piso??7);u.position.set(0,2.5,i+.05),n.add(u),n.userData.display=u;let p=py();p.position.set(.85,1.25,i+.05),n.add(p),n.userData.botonera=p;for(let C of[-1,1])n.add(S(.04,.04,1.8,Qn("#C8CCD0"),C*(t-.06),.95,-.5));let g=new D(new fe(1.5,1.5),new pe({color:"#C8D4DC",metalness:.9,roughness:.08,emissive:"#22303A",emissiveIntensity:.35}));g.rotation.y=Math.PI/2,g.position.set(-t+.005,1.55,-.6),n.add(g),n.userData.mirror=g,n.add(S(.02,1.56,1.56,_("#6A6E72",{metalness:.6}),-t+.001,1.55,-.6));let E=ue(gt(["M\xC1X. 6 PERSONAS \xB7 450 KG"],{bg:"#2A2C30",fg:"#D8DCE0",size:44,w:600,h:90}),.5,.075);E.position.set(.85,1.82,i+.05),n.add(E);let m=mt(1.6,.9,"#FFF6E8",1.6);m.rotation.x=Math.PI/2,m.position.set(0,s-.01,-.5),n.add(m);let f=new qe("#FFF4E4",10,7,1.4);f.position.set(0,s-.3,-.3),f.castShadow=!0,n.add(f);let A=new D(new gn(.3,.06,.14),Tr("#FFB040",0));A.position.set(-.7,s-.05,-1.3),n.add(A);let v=new qe("#FFA840",0,6,1.4);v.position.set(-.6,s-.4,-1),n.add(v);let y=new me("#E8ECF0","#3A3634",.5);n.add(y);let P=new qe("#FFE8C8",0,8,1.6);P.position.set(0,1.8,2.4),n.add(P),n.userData.luz=(C,R=0)=>{let x=Math.max(0,Math.min(1,C))*(1-R);m.material.emissiveIntensity=1.6*x,f.intensity=10*x,A.material.emissiveIntensity=2.4*(1-x),v.intensity=9*(1-x),y.intensity=.14+.36*x,y.color.set(x>.5?"#E8ECF0":"#FFC890"),P.intensity=3.2*(1-x)},n.userData.luz(e.luz??1)};se.rellano=(n,e)=>{let t=!!e.night;n.background=new ne("#14120F"),n.fog=new ye("#2A2620",.035),n.add(Bn(14,10,e.portal?"#D8D0C0":"#B8A890",e.portal?"#C8C0B0":"#A89880",8));let i=e.portal?"#E8E0D0":"#D8C8A8";n.add(S(6.38,3.4,.3,_(i),-3.81,1.7,-3.2)),n.add(S(6.38,3.4,.3,_(i),3.81,1.7,-3.2)),n.add(S(1.24,1.2,.3,_(i),0,2.8,-3.2)),n.add(S(.3,3.4,10,_(i),-5,1.7,0)),n.add(S(.3,3.4,10,_(i),5,1.7,0)),n.add(S(14,.2,10,_("#F0EAE0"),0,3.4,0));for(let E of[-1,1])n.add(S(6.3,.9,.02,_(e.portal?"#8A6A4A":"#9A7A5A"),E*3.85,.45,-3.04));n.add(S(1.5,.12,.1,Qn("#9EA2A6"),0,2.26,-3.02));for(let E of[-1,1])n.add(S(.12,2.3,.1,Qn("#9EA2A6"),E*.69,1.13,-3.02));let s=new ie;s.add(S(1.3,.05,1.6,_("#4A4440"),0,0,-.8)),s.add(S(1.3,2.2,.05,dl(),0,1.1,-1.6));for(let E of[-1,1])s.add(S(.05,2.2,1.6,dl(),E*.65,1.1,-.8));let o=mt(1.1,1.2,"#FFF6E8",1.8);o.rotation.x=Math.PI/2,o.position.set(0,2.18,-.8),s.add(o),s.position.set(0,0,-3.05),n.add(s);let r=new qe("#FFF4E4",0,5,1.4);r.position.set(0,1.8,-3.6),n.add(r);let a=Qn("#B4B8BC"),l=S(.62,2.2,.05,a,-.31,1.1,-3),c=S(.62,2.2,.05,a,.31,1.1,-3);n.add(l,c),n.userData.doors=E=>{l.position.x=-.31-.6*E,c.position.x=.31+.6*E,r.intensity=8*E},n.userData.doors(e.open||0);let h=Bu(e.piso??8);h.scale.setScalar(.8),h.position.set(0,2.55,-3.02),n.add(h),n.userData.display=h;let d=S(.1,.2,.03,Qn(),.95,1.2,-3.03);n.add(d);let u=new D(new at(.03,10,8),Tr("#FFB040",1));u.position.set(.95,1.2,-3),n.add(u);let p=Hu(String(e.piso??8),.45,.3,"#2A2A34","#F2C14E");if(p.position.set(1.5,2.2,-3.03),n.add(p),e.portal){let E=new ie;for(let f=0;f<12;f++)E.add(S(.36,.26,.04,_("#8E6242"),-.6+f%4*.4,-Math.floor(f/4)*.3,0)),E.add(S(.2,.02,.02,_("#2A2A2A"),-.6+f%4*.4,-Math.floor(f/4)*.3+.05,.03));E.position.set(-3,1.9,-3.03),n.add(E),n.add(S(.04,2.6,2,_("#9FC8E8",{transparent:!0,opacity:.35,metalness:.3,roughness:.1}),4.84,1.3,.5));let m=ue(gt(["PORTAL"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:400,h:120}),.8,.24);m.position.set(-3,2.6,-3.03),n.add(m)}else for(let[E,m]of[[-3.2,"A"],[3.2,"B"]]){n.add(S(1,2.2,.06,_("#6B4A33"),E,1.1,-3.02));let f=ue(gt([String(e.piso??8)+"\xBA"+m],{bg:"#C8A858",fg:"#2A2A34",size:70,w:240,h:110}),.3,.14);f.position.set(E,1.85,-2.98),n.add(f);let A=new D(new at(.04,10,8),Qn("#D8B860"));A.position.set(E+.38,1.05,-2.96),n.add(A)}let g=[];for(let E of[-2.5,2.5]){let m=new D(new at(.16,14,10),Tr("#FFE8C0",t?1.4:2));m.position.set(E,3.15,-1),n.add(m),g.push(m);let f=new qe("#FFE0B0",t?6:9,9,1.4);f.position.set(E,2.9,-.8),f.castShadow=E<0,n.add(f)}n.add(new me("#F4ECE0","#4A4034",t?.35:.6))};var as=3;se.hueco=(n,e)=>{n.background=new ne("#05060C"),n.fog=new ye("#0A0C18",.02),Ke(n,-120,500,260,[[0,"#04050C"],[.6,"#0E1230"],[1,"#2A2450"]]),on(n,1600,220,3),ri(n,-60,300,50,["#0C0E1E","#12142A","#181A34"],!0,6);let t=13*as,i=_("#3A3A42",{roughness:.95});n.add(S(4.4,t+2,.3,i,0,t/2,-2.2));for(let g of[-1,1])n.add(S(.3,t+2,3.2,i,g*2.2,t/2,-.8));for(let g=0;g<=13;g++){let E=g*as;if(n.add(S(4.1,.14,.1,_("#6A6A74"),0,E-.07,-2.02)),g===0&&n.add(S(4.1,.25,3.2,_("#5A5A64"),0,-.12,-.8)),g<=12){let m=ue(gt([g===0?"BAJO":"PISO "+g],{bg:"#F2C14E",fg:"#2A2A34",size:70,w:420,h:110}),.9,.24);m.position.set(-1.55,E+2.5,-2.03),n.add(m)}}for(let g of[-1,1])n.add(S(.08,t,.08,Qn("#7A7E84"),g*1.75,t/2,-1.6));let s=new ie,o=dl("#A4A8AC");s.add(S(2.6,.12,2.2,_("#3A3634"),0,0,0)),s.add(S(2.6,.1,2.2,_("#5A5E62",{metalness:.4}),0,2.85,0));for(let g of[-1,1])s.add(S(.08,2.8,2.2,o,g*1.3,1.4,0));s.add(S(2.6,2.8,.08,o,0,1.4,-1.1));let r=mt(1.6,1,"#FFF6E8",1.6);r.rotation.x=Math.PI/2,r.position.set(0,2.79,0),s.add(r);let a=new qe("#FFF4E4",8,5,1.4);a.position.set(0,2.4,.3),s.add(a);let l=new qe("#FFA840",0,5,1.4);l.position.set(0,2.4,.3),s.add(l),s.add(S(.4,.3,.4,_("#2A2A2E",{metalness:.6}),0,3.05,0));for(let g of[-1,1]){let E=S(.18,.3,.18,_("#C9361F",{metalness:.4}),g*1.6,.25,-.5);s.add(E)}s.position.set(0,0,-.6),n.add(s),n.userData.cab=s,n.userData.cabLuz=g=>{r.material.emissiveIntensity=1.6*g,a.intensity=8*g,l.intensity=7*(1-g)};let c=new D(new Xe(.6,.6,.3,24),Qn("#6A6E74"));c.rotation.x=Math.PI/2,c.position.set(.6,t+.3,-1.4),n.add(c);let h=[];for(let g=0;g<4;g++){let E=new D(new Xe(.018,.018,1,6),Qn("#2A2C30"));n.add(E),h.push([E,-.09+g*.06])}let d=S(.7,1.6,.3,_("#4A4C52",{metalness:.5}),1.25,0,-1.8);n.add(d);let u=new D(new Xe(.03,.03,1,6),Qn("#2A2C30"));n.add(u),n.userData.setCab=(g,E=0)=>{s.position.y=g;let m=g+3.2;h.forEach(([v,y])=>{let P=Math.max(.01,(t-m)*(1-E));v.scale.y=P,v.position.set(y,t-P/2,-.6)});let f=t-4-g*.9%(t-6);d.position.y=Math.max(1,t-2-g);let A=t-d.position.y-.8;u.scale.y=Math.max(.01,A),u.position.set(1.25,t-A/2,-1.8)},n.userData.setCab(e.y??7.5*as);for(let g=0;g<=12;g+=2){let E=new qe("#8A9ACA",2.2,8,1.6);E.position.set(-1.5,g*as+2.2,.4),n.add(E)}n.add(new me("#6A78A8","#101018",.5));let p=Ee(12);for(let g=0;g<13;g++)for(let E of[-1,1])for(let m=0;m<2;m++){let f=p()<.55,A=mt(.8,1,f?"#FFD890":"#1A1C2A",f?1.2:.2);A.position.set(E*(3.2+m*1.6),g*as+1.6,-.6),n.add(A),n.add(S(1.4,as,.2,_("#2A2A34"),E*(3.2+m*1.6),g*as+as/2,-.75))}e.fuegos&&(n.userData.fuegos=!0)};se.feria=(n,e)=>{n.background=new ne("#2A2018"),n.fog=new ye("#6A5A44",.03),n.add(Bn(40,30,"#8A7258","#7E6850",14));for(let l=-3;l<=3;l++){n.add(S(.25,12,.25,_("#4A4A4E",{metalness:.5}),l*4,6,-9));let c=new D(new Ot(2,.1,6,24,Math.PI),_("#4A4A4E",{metalness:.5}));c.position.set(l*4+2,12,-9),n.add(c)}for(let l=0;l<8;l++){let c=mt(3.6,4,"#FFF0D0",.55);c.position.set(-14+l*4,7,-9.15),n.add(c)}let t=["#C9361F","#F4F0E4","#2A4A8A"];for(let l=0;l<9;l++)n.add(S(.6,.4,.02,_(t[l%3]),-8+l*2,9.5,-6));let i=_("#6A4A30",{roughness:.8});for(let l of[-1,1])n.add(S(.25,9,.25,i,l*1.4,4.5,-3));n.add(S(3.2,.3,.4,i,0,9,-3));for(let l=1;l<9;l+=1.5)for(let c of[-1,1]){let h=S(.08,2.1,.08,i,c*1.4,l,-3.2);h.rotation.z=c*.7,n.add(h)}let s=new D(new Xe(.4,.4,.15,18),_("#3A3A3E",{metalness:.6}));s.rotation.x=Math.PI/2,s.position.set(0,9.3,-3),n.add(s);let o=new ie;o.add(S(2.4,.15,1.8,_("#8A6A44"),0,0,0));for(let l of[-1,1])o.add(S(.08,1,.08,i,l*1.1,.5,.8));o.add(S(2.3,.06,.06,i,0,1,.8));for(let l of[-1,1]){let c=S(.16,.2,.16,_("#3A3A3E",{metalness:.6}),l*1.3,.05,0);o.add(c)}o.position.set(0,5,-3),n.add(o),n.userData.plat=o;let r=new D(new Xe(.03,.03,1,6),_("#C8A870"));n.add(r),n.userData.rope=r,n.userData.setPlat=(l,c=0)=>{o.position.y=l;let h=(9.2-(l+.1))*(1-c);r.visible=h>.02,r.scale.y=Math.max(.01,h),r.position.set(0,9.2-h/2,-3)},n.userData.setPlat(e.y??5);let a=ue(gt(["NUEVA YORK \xB7 1854"],{bg:"#3A2A1A",fg:"#F4E0B0",size:80,w:900,h:140}),4,.62);a.position.set(0,10.6,-8.8),n.add(a),n.add(new me("#FFE8C8","#5A4A38",.9)),n.add(Ue("#FFD8A0",2.2,[-6,14,8],14,50))};var my=n=>Math.max(0,Math.min(2.6,2.6-(n+3)/.32*.18));se.escalera=(n,e)=>{n.background=new ne("#1E1A16"),n.fog=new ye("#2A2620",.04),n.add(Bn(14,10,"#C8B898","#B8A888",8)),n.add(S(16,7,.3,_("#E0D4BC"),0,3.5,-2.4));for(let r=0;r<15;r++){let a=S(.34,.18*(15-r),1.6,_("#B8A890",{roughness:.8}),-3+r*.32+.16,.09*(15-r),-1.3);a.receiveShadow=!0,n.add(a),n.add(S(.34,.03,1.62,_("#8A7A60"),-3+r*.32+.16,.18*(15-r)+.01,-1.3))}n.add(S(2.6,2.6,1.6,_("#B8A890"),-4.3,1.3,-1.3));let i=new D(new Xe(.03,.03,5.7,8),_("#5A3A22"));i.position.set(-.6,2.4,-.45),i.rotation.z=Math.atan2(2.7,4.8)+Math.PI/2,n.add(i);for(let r=0;r<14;r+=2)n.add(S(.025,.9,.025,_("#2A2A2E"),-2.9+r*.32,my(-2.9+r*.32)+.45,-.5));let s=Hu(String(e.piso??9),.5,.34,"#2A2A34","#F2C14E");s.position.set(-4.2,3.6,-2.23),n.add(s);let o=mt(1.1,1.4,e.night?"#2A3A6A":"#FFF4D8",e.night?.5:1.6);o.position.set(1.5,3.4,-2.23),n.add(o);for(let r of[-3.5,2]){let a=new qe("#FFE0B0",8,9,1.4);a.position.set(r,4.4,.5),a.castShadow=r<0,n.add(a)}n.add(new me("#F4ECE0","#4A4034",.6))};var ul=(n,e,t=300,i=300,s=0)=>{let o=new D(new fe(t,i),_(e,{roughness:1}));return o.rotation.x=-Math.PI/2,o.position.y=s,o.receiveShadow=!0,n.add(o),o},Ui=(n,e)=>{let t=n.userData.tick;n.userData.tick=t?(i,s,o)=>{t(i,s,o),e(i,s,o)}:e},Un={},gy=(n="#3E7A38",e="#5EA048")=>Un["hp"+n]||(Un["hp"+n]=de(512,160,t=>{t.clearRect(0,0,512,160),t.strokeStyle="#4A5A2A",t.lineWidth=6,t.beginPath(),t.moveTo(0,80),t.quadraticCurveTo(256,60,510,90),t.stroke();for(let i=0;i<34;i++){let s=i/34,o=10+s*490,r=80-Math.sin(s*Math.PI)*18+s*10,a=70*Math.sin(Math.PI*(.12+s*.88))+10;for(let l of[-1,1])t.fillStyle=(i+(l>0?1:0))%2?n:e,t.beginPath(),t.moveTo(o,r),t.quadraticCurveTo(o+12,r+l*a*.6,o+22,r+l*a),t.lineTo(o+14,r+l*a*.9),t.quadraticCurveTo(o+2,r+l*a*.5,o-4,r),t.fill()}})),Ey=(n="#2E6A30")=>Un["he"+n]||(Un["he"+n]=de(256,256,e=>{e.clearRect(0,0,256,256);for(let t=0;t<9;t++){e.save(),e.translate(128,252),e.rotate((t-4)*.26),e.fillStyle=t%2?n:"#4A8A3A";for(let i=0;i<14;i++)e.beginPath(),e.ellipse(0,-20-i*15,26-i*1.5,7,0,0,7),e.fill();e.restore()}})),yy=(n="#2F6E34")=>Un["hg"+n]||(Un["hg"+n]=de(256,384,e=>{e.clearRect(0,0,256,384),e.fillStyle=n,e.beginPath(),e.moveTo(128,380),e.bezierCurveTo(-20,260,10,40,128,6),e.bezierCurveTo(246,40,276,260,128,380),e.fill(),e.strokeStyle="#5E9A4A",e.lineWidth=6,e.beginPath(),e.moveTo(128,380),e.lineTo(128,20),e.stroke(),e.lineWidth=3;for(let t=0;t<8;t++){let i=330-t*40;e.beginPath(),e.moveTo(128,i),e.lineTo(40,i-50),e.moveTo(128,i),e.lineTo(216,i-50),e.stroke()}})),Ay=()=>Un.esp||(Un.esp=de(1024,64,n=>{n.clearRect(0,0,1024,64);let e=Ee(5);for(let t=0;t<160;t++)n.fillStyle=`rgba(255,255,255,${.4+e()*.5})`,n.beginPath(),n.ellipse(e()*1024,20+e()*28,10+e()*40,3+e()*6,0,0,7),n.fill()})),vy=()=>Un.ll||(Un.ll=de(256,512,n=>{n.clearRect(0,0,256,512);let e=Ee(9);n.strokeStyle="rgba(210,225,255,.55)",n.lineWidth=2;for(let t=0;t<90;t++){let i=e()*256,s=e()*512;n.beginPath(),n.moveTo(i,s),n.lineTo(i-6,s+40+e()*30),n.stroke()}})),_y=()=>Un.cas||(Un.cas=(()=>{let n=de(128,512,e=>{e.fillStyle="#BFE6F2",e.fillRect(0,0,128,512);let t=Ee(4);for(let i=0;i<70;i++)e.fillStyle=`rgba(255,255,255,${.3+t()*.6})`,e.fillRect(t()*128,t()*512,3+t()*8,30+t()*90)});return n.wrapS=n.wrapT=$t,n})()),Ty=n=>Un["ar"+n]||(Un["ar"+n]=(()=>{let e=de(512,512,t=>{t.fillStyle=n,t.fillRect(0,0,512,512);let i=Ee(3);for(let s=0;s<2600;s++)t.fillStyle=i()<.5?"rgba(255,255,255,.12)":"rgba(90,60,20,.10)",t.fillRect(i()*512,i()*512,2,2);for(let s=0;s<14;s++){t.strokeStyle="rgba(120,90,50,.10)",t.lineWidth=3,t.beginPath();let o=i()*512;t.moveTo(0,o);for(let r=0;r<=512;r+=32)t.lineTo(r,o+Math.sin(r*.03+s)*8);t.stroke()}});return e.wrapS=e.wrapT=$t,e.repeat.set(30,30),e})());function My(n=1,e="#5E8A2E"){let t=new D(new at(.13*n,16,12),_(e,{roughness:.6}));return t.scale.set(1,.9,1.1),t.castShadow=!0,t}function sd(n,e,t,i=6,s=.25,o=1,r={}){let a=new ie,l=Ee(o),c=10,h=l()*Math.PI*2,d=0,u=0,p=0,g=_(r.night?"#2A2018":"#7A5A3A",{roughness:1});for(let f=0;f<c;f++){let A=f/c,v=i/c,y=s*Math.pow(A,1.6)*i*.12,P=new D(new Xe(.13-A*.04,.16-A*.04,v*1.05,9),g);d+=Math.cos(h)*y*.5,p+=Math.sin(h)*y*.5,P.position.set(d,u+v/2,p),P.rotation.z=-Math.cos(h)*s*A*.9,P.rotation.x=Math.sin(h)*s*A*.9,P.castShadow=!0,a.add(P);let C=new D(new Ot(.15-A*.04,.02,5,12),_("#5A4028"));C.rotation.x=Math.PI/2,C.position.set(d,u+v,p),a.add(C),u+=v}let E=new L(d,u,p),m=gy(r.night?"#16301C":"#3E7A38",r.night?"#1E3A22":"#5EA048");for(let f=0;f<9;f++){let A=f/9*Math.PI*2+l()*.3,v=2.6+l()*.8,y=new ie;y.position.copy(E),y.rotation.y=A;let P=ue(m,v,v*160/512,{shadow:!0});P.position.set(v/2,0,0),P.rotation.x=-Math.PI/2+(f%2?.25:-.25),y.add(P),y.rotation.z=-(.25+l()*.45),a.add(y)}for(let f=0;f<(r.cocos??4);f++){let A=My(1.1);A.position.set(E.x+Math.cos(f*1.6)*.16,E.y-.15,E.z+Math.sin(f*1.6)*.16),a.add(A)}return a.position.set(e,0,t),n.add(a),a}function Uu(n,e,t,i=1,s="#7A7268",o=1){let r=new D(new Gn(i,0),_(s,{roughness:.95,flatShading:!0})),a=Ee(o);return r.scale.set(1+a()*.5,.55+a()*.3,.9+a()*.4),r.rotation.set(a(),a()*3,a()*.3),r.position.set(e,i*.25,t),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function Nu(n,e,t,i=1,s){let o=ue(Ey(s),1.4*i,1.4*i,{shadow:!0});o.position.set(e,.7*i,t),n.add(o);let r=o.clone();return r.rotation.y=1.4,n.add(r),o}function Sy(n,e,t,i,s=1,o=0,r){let a=ue(yy(r),1*s,1.5*s,{shadow:!0});return a.position.set(e,t,i),a.rotation.z=o,n.add(a),a}function Ou(n,e=26,t=[],i=4){let s=[],o=vy();for(let a=0;a<e;a++){let l=new D(new fe(3,6),new Qe({map:o,transparent:!0,depthWrite:!1,opacity:.28,fog:!1}));l.renderOrder=7,n.add(l),s.push(l)}let r=new me("#DDE6FF","#556",0);n.add(r),Ui(n,(a,l,c)=>{s.forEach((d,u)=>{let p=u*2.4,g=3+u%5*1.6;d.position.set(c.position.x+Math.cos(p)*g,c.position.y+1-(a*9+u*.7)%6,c.position.z-Math.abs(Math.sin(p))*g-1),d.quaternion.copy(c.quaternion)});let h=0;for(let d of t){let u=a-d;u>0&&u<.5&&(h=Math.max(h,u<.08?1:u<.16?.2:u<.24?.8:Math.max(0,1-(u-.24)*4)))}r.intensity=h*i,n.userData.flash=h})}var by=(n,e,t,i=-4,s=!0)=>{let o=new D(new fe(600,300,1,1),new pe({color:e,roughness:.12,metalness:.45,emissive:t?"#04102A":"#062A3A",emissiveIntensity:t?.5:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,i-150),o.receiveShadow=!0,n.add(o);let r=new D(new fe(600,3),new pe({color:t?"#2A4A5A":"#6FC8C8",roughness:.2,transparent:!0,opacity:.7}));if(r.rotation.x=-Math.PI/2,r.position.set(0,.035,i+.5),n.add(r),s){let a=[];for(let l=0;l<3;l++){let c=new D(new fe(80,1.2),new Qe({map:Ay(),transparent:!0,depthWrite:!1,opacity:t?.35:.8}));c.rotation.x=-Math.PI/2,n.add(c),a.push(c)}Ui(n,l=>a.forEach((c,h)=>{let d=(l*.16+h/3)%1;c.position.set(0,.05,i-6+d*7),c.material.opacity=(t?.35:.85)*Math.sin(d*Math.PI)}))}return o},Po={amanecer:[[0,"#5A78B8"],[.55,"#F2B0A0"],[.8,"#FFD0A0"],[1,"#FFF0D0"]],dia:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]],tarde:[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]],tormenta:[[0,"#1A1E2A"],[.6,"#3A4252"],[1,"#5A6270"]],noche:[[0,"#02030C"],[.6,"#0A1030"],[1,"#1A2048"]]};se.playa=(n,e={})=>{let t=e.mode||"dia",i=t==="noche",s=t==="tormenta";if(n.background=new ne(Po[t][0][1]),n.fog=new ye({amanecer:"#F6D2B8",dia:"#CFE8F2",tarde:"#E8A888",tormenta:"#3A4250",noche:"#0A1028"}[t],s?.028:i?.018:.008),Ke(n,-220,900,300,Po[t]),i){on(n,4200,200,7);let h=ze("#F4F0D8",6,.95);h.position.set(-24,26,-110),h.material.fog=!1,n.add(h)}if(t!=="tormenta"&&!i){let h=ze(t==="dia"?"#FFFBE8":"#FFD8A0",t==="dia"?18:34,.9);h.position.set(t==="amanecer"?30:t==="tarde"?-40:20,t==="dia"?60:9,-200),h.material.fog=!1,n.add(h)}let o=ul(n,"#E6CF9A");o.material.map=Ty(i?"#4A4438":s?"#9A8A6A":"#E6CF9A"),o.material.color.set("#FFFFFF"),o.position.z=140,o.geometry=new fe(400,290),by(n,i?"#0A1A3A":s?"#2A3E4A":t==="tarde"?"#3A6A8A":"#1E8AA8",i,-4);let r=new D(new at(12,16,8,0,Math.PI*2,0,Math.PI/2),_(i?"#0E1A16":"#3E6A44",{roughness:1}));r.scale.y=.25,r.position.set(60,0,-140),n.add(r);let a=e.flip?-1:1,l=Ee(e.seed||21);for(let[h,d,u,p]of[[-3.4,-2.6,6.2,.5],[-5.2,-1.2,5.4,.35],[-8,-2.5,7,.3],[3.9,-2.2,6.6,.45],[6.4,-3,5.8,.3],[9,1,7.2,.4],[-10,2,6,.5],[-14,-2,6.5,.3],[13,-2,6.8,.35]])sd(n,h*a,d,u,p,h*7|0,{night:i});for(let h=0;h<9;h++)Uu(n,a*(6+l()*10)*(h%2?1:-1),3+l()*6,.3+l()*.6,i?"#3A3A44":"#8A8278",h);for(let h=0;h<10;h++)Nu(n,a*((h%2?1:-1)*(8+l()*8)),4+l()*6,.9+l()*.5,i?"#143018":void 0);let c={amanecer:2.4,dia:3.2,tarde:2.4,tormenta:.7,noche:.35}[t];n.add(new me(i?"#5A6AB8":s?"#8A94A8":"#EAF4FF",i?"#141420":"#B8986A",i?.5:s?.7:1)),n.add(Ue({amanecer:"#FFC8A0",dia:"#FFF0D0",tarde:"#FFA870",tormenta:"#BFC8D8",noche:"#8A9AE8"}[t],c,t==="tarde"?[-14,8,-8]:t==="amanecer"?[14,9,-6]:[-8,18,8],16,80)),s&&(Ou(n,26,e.flashes||[],4),Ui(n,h=>{n.children.forEach(d=>{d.userData.palm&&(d.rotation.z=Math.sin(h*3+d.position.x)*.06)})}))};se.selva=(n,e={})=>{let t=!!e.night,i=!!e.dark;n.background=new ne(t?"#04080A":"#2A4A32"),n.fog=new ye(t?"#06100C":i?"#2A3A2E":"#5A7A58",t?.05:.035);let s=ul(n,t?"#141E14":"#3A4A2A"),o=Ee(e.seed||41),r=t?["#0A160E","#0E1C12","#122416","#16301C"]:["#1E3E22","#2A5A2C","#3A7A38","#7AA84A"];for(let l=0;l<40;l++){let c=(o()-.5)*30,h=-3-o()*22;_t(n,c,h,1.2+o()*1.1,r,l)}for(let[l,c]of[[-4.5,-1.5],[4.8,-2],[-6.5,1],[6.8,.5]])_t(n,l,c,1.6,r,l*5|0);for(let l=0;l<4;l++)sd(n,(l%2?1:-1)*(5+o()*4),-5-o()*6,5.5+o()*2,.2,l+9,{night:t,cocos:2});for(let l=0;l<26;l++)Nu(n,(l%2?1:-1)*(1.8+o()*6),-1.2-o()*8,.7+o()*.7,t?"#0E2412":["#2E6A30","#3A7A34","#25582A"][l%3]);for(let l=0;l<10;l++){let c=.8+o()*.9;Sy(n,(l%2?1:-1)*(2.6+o()*2.4),c*.6,1.2+o()*2.2,c,(l%2?-1:1)*(.2+o()*.5),t?"#0E2412":void 0)}let a=de(64,512,l=>{l.clearRect(0,0,64,512),l.strokeStyle=t?"#0E1C12":"#3A5A2A",l.lineWidth=7,l.beginPath(),l.moveTo(32,0);for(let c=0;c<512;c+=16)l.lineTo(32+Math.sin(c*.04)*14,c);l.stroke(),l.fillStyle=t?"#132A18":"#4A8A3A";for(let c=30;c<512;c+=40)l.beginPath(),l.ellipse(32+Math.sin(c*.04)*14+10,c,12,6,.6,0,7),l.fill()});for(let l=0;l<12;l++){let c=ue(a,.3,4+o()*3);c.position.set((o()-.5)*10,4.5,-1-o()*7),n.add(c)}if(!t)for(let l=0;l<6;l++){let c=Bi(1.4,14,"#FFF0C0",.16);c.position.set(-5+l*2.2,4.5,-4-l%3*2),c.rotation.set(0,0,.35),n.add(c)}if(t)on(n,600,200,3);else{let l=[];for(let c=0;c<18;c++){let h=ze("#F4F8C0",.06,.7);n.add(h),l.push(h)}Ui(n,c=>l.forEach((h,d)=>h.position.set(Math.sin(c*.6+d)*3+(d-9)*.4,1+Math.sin(c*.9+d*2)*.6+d%4*.4,-1-d%5)))}n.add(new me(t?"#3A4A6A":"#D8F0C8",t?"#0A0A10":"#2A3A20",t?.35:.9)),n.add(Ue(t?"#8A9AE8":"#FFE8B0",t?.3:2.2,[-6,16,4],14,50))};se.poza=(n,e={})=>{se.selva(n,{seed:52,...e});let t=_("#5A5A50",{roughness:.9,flatShading:!0}),i=new D(new Gn(3.2,1),t);i.scale.set(1.6,1.3,.8),i.position.set(0,1.6,-5.2),i.castShadow=i.receiveShadow=!0,n.add(i);let s=_y(),o=new D(new fe(.9,3.8),new pe({map:s,transparent:!0,opacity:.9,roughness:.2,emissive:"#6AA8C0",emissiveIntensity:.35}));o.position.set(0,1.9,-2.6),n.add(o);let r=new D(new en(1,40),new pe({color:"#2E7A8A",roughness:.05,metalness:.4,emissive:"#0A3A44",emissiveIntensity:.4}));r.rotation.x=-Math.PI/2,r.scale.set(2.4,1.3,1),r.position.set(0,.03,-1.6),n.add(r);for(let l=0;l<9;l++)Uu(n,Math.cos(l/9*Math.PI*2)*2.6,-1.6+Math.sin(l/9*Math.PI*2)*1.5,.3+l%3*.12,"#6A6A60",l+3);let a=[];for(let l=0;l<10;l++){let c=ze("#FFFFFF",.35,.5);n.add(c),a.push(c)}Ui(n,l=>{s.offset.y=-l*1.2,a.forEach((c,h)=>{let d=(l*.8+h/10)%1;c.position.set((h-5)*.12,.1+d*.5,-2.4+d*.2),c.material.opacity=(1-d)*.55})})};se.barco=(n,e={})=>{let t=!!e.storm;if(n.background=new ne(t?"#1A1E2A":"#7AB8E8"),n.fog=new ye(t?"#2A3240":"#BFE0F0",t?.03:.01),Ke(n,-220,900,300,t?Po.tormenta:Po.dia),!t){let E=ze("#FFFBE8",18,.9);E.position.set(30,50,-200),E.material.fog=!1,n.add(E)}let i=new D(new fe(800,800,60,60),new pe({color:t?"#1E2E3A":"#1E8AA8",roughness:.15,metalness:.4,flatShading:!0}));i.rotation.x=-Math.PI/2,i.position.y=-1.6,n.add(i);let s=i.geometry.attributes.position,o=s.array.slice(),r=new ie;n.add(r);let a=_("#B08A5A",{roughness:.8}),l=S(9,.2,7,a,0,-.1,-.5);l.receiveShadow=!0,r.add(l);for(let E=0;E<18;E++)r.add(S(.02,.01,7,_("#7A5A3A"),-4.4+E*.5,.005,-.5,!1));let c=S(9.2,1.4,7.2,_("#F4F0E8",{roughness:.5}),0,-.9,-.5);r.add(c),r.add(S(9.25,.2,7.25,_("#2E6AA8"),0,-.5,-.5));for(let E of[2.9]){for(let m=0;m<19;m++)r.add(S(.04,.9,.04,_("#E8ECF0",{metalness:.6,roughness:.3}),-4.5+m*.5,.45,E));r.add(S(9,.06,.06,_("#E8ECF0",{metalness:.6,roughness:.3}),0,.92,E)),r.add(S(9,.04,.04,_("#E8ECF0",{metalness:.6}),0,.5,E))}let h=S(4,2.4,2.6,_("#F4F0E8",{roughness:.5}),-1.5,1.2,-3.2);r.add(h);for(let E=0;E<4;E++)r.add(S(.7,.5,.02,_("#3A5A7A",{metalness:.5,roughness:.1}),-3+E*1,1.6,-1.89));let d=ue(de(800,140,E=>{E.fillStyle="#2E6AA8",E.fillRect(0,0,800,140),E.fillStyle="#FFF",E.font="900 84px Fraunces",E.textAlign="center",E.fillText("ESTRELLA DEL MAR",400,104)}),2.6,.45);d.position.set(-1.5,2.15,-1.88),r.add(d);let u=S(.12,6,.12,_("#E8ECF0",{metalness:.5}),2.4,3,-3);r.add(u);for(let E=0;E<6;E++){let m=S(.5,.3,.02,_(["#E8462A","#F2C14E","#2E6AD8","#5AB04A","#E8667F","#FFF"][E]),2.4+(E-2.5)*.7,5-Math.abs(E-2.5)*.5,-3,!1);r.add(m)}let p=_("#F2742A",{roughness:.5});for(let E=0;E<3;E++){let m=new D(new Ot(.32,.1,10,22),p);m.position.set(3.6,.9,-1.89+.01),r.add(m),m.position.x=3.6-E*.02,m.visible=E===0}n.add(new me(t?"#8A94A8":"#EAF4FF",t?"#2A2A30":"#6A8AA0",t?.7:1)),n.add(Ue(t?"#BFC8D8":"#FFF0D0",t?.9:3,[-8,18,10],12,60));let g=t?.9:.15;Ui(n,E=>{for(let f=0;f<s.count;f++){let A=o[f*3],v=o[f*3+1];s.array[f*3+2]=Math.sin(A*.08+E*(t?2.2:1))*g+Math.cos(v*.11+E*1.3)*g*.7}s.needsUpdate=!0,i.geometry.computeVertexNormals();let m=t?Math.sin(E*1.7)*.07:Math.sin(E*.8)*.01;n.userData.roll=m,r.rotation.z=m,r.position.y=t?Math.sin(E*1.3)*.15:0}),t&&Ou(n,26,e.flashes||[],4)};se.puente=(n,e={})=>{let t=e.tipo!=="bajo";n.background=new ne("#8AB8D8"),n.fog=new ye("#C8DCE4",t?.02:.025),Ke(n,-200,700,260,Po.dia);let i=Ee(61),s=["#1E3A2A","#2A4E32","#3A6A3E","#6E9A50"];if(t){let o=_("#8A8272",{roughness:.95,flatShading:!0}),r=_("#5E7A42",{roughness:1});n.add(S(5.2,1,22,o,0,-.5,12)),n.add(S(5.2,.02,22,r,0,.01,12));for(let g of[-1,1]){let E=S(20,60,60,o,g*12.5,-30,-10);E.receiveShadow=!0,n.add(E);let m=S(20,.04,60,r,g*12.5,.01,-10);m.receiveShadow=!0,n.add(m);for(let f=0;f<14;f++)_t(n,g*(5+i()*12),-1-i()*30,1.4+i()*.8,s,f)}let a=new D(new fe(5,200),new pe({color:"#4A9AA8",roughness:.1,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,-45,-40),n.add(a);let l=ul(n,"#3A4A3A",30,300,-45.2);l.position.z=-40;for(let g=0;g<20;g++)_t(n,(i()-.5)*4-0,-10-g*5,1.5,s,g+40).position.y=-45;let c=_("#8A6A44",{roughness:.9}),h=_("#3A3A40",{metalness:.6,roughness:.4}),d=40,u=5,p=[];for(let g=0;g<d;g++){let E=g/(d-1),m=1-E*30,f=-Math.sin(E*Math.PI)*1.6,A=S(1.5,.05,.22,c,0,f,m);A.castShadow=!0,n.add(A),p.push(A);for(let v of[-1,1]){let y=S(.02,1,.02,h,v*.78,f+.5,m,!1);n.add(y)}}for(let g of[-1,1])for(let E of[1,.5]){let m=[];for(let A=0;A<=40;A++){let v=A/40;m.push(new L(g*.78,-Math.sin(v*Math.PI)*1.6+E,1-v*30))}let f=new D(new is(new Di(m),60,.025,6),h);n.add(f)}Ui(n,g=>p.forEach((E,m)=>{E.rotation.z=Math.sin(g*2+m*.2)*.04*Math.sin(m/(d-1)*Math.PI)}))}else{ul(n,"#6E9A48");let o=new D(new fe(3,200),new pe({color:"#4A8AB0",roughness:.1,metalness:.3}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.PI/2,o.position.set(0,.02,-3),n.add(o);let r=_("#9A9A94",{roughness:.8});n.add(S(2.2,.4,6,r,0,.3,-3));for(let a of[-1,1])n.add(S(.12,.9,6,r,a*1.05,.9,-3));for(let a=0;a<16;a++)_t(n,(i()-.5)*30,-8-i()*14,1.3+i()*.6,s,a)}n.add(new me("#EAF4FF","#5A6A4A",1)),n.add(Ue("#FFF0D0",2.8,[-8,18,8],16,80))};se.ata=(n,e={})=>{n.background=new ne("#6FA8D8"),n.fog=new ye("#CFE4EE",.006),Ke(n,-260,1e3,320,Po.dia);let t=new D(new fe(900,900,50,50),new pe({color:"#1E7AA0",roughness:.15,metalness:.4,flatShading:!0}));t.rotation.x=-Math.PI/2,n.add(t);let i=t.geometry.attributes.position,s=i.array.slice(),o=new ie,r=_("#5A5048",{roughness:.95,flatShading:!0}),a=new D(new Xe(22,30,30,14,3),r);a.position.y=8,o.add(a);let l=new D(new at(24,18,10,0,Math.PI*2,0,Math.PI/2),_("#4E7A3E",{roughness:1,flatShading:!0}));l.scale.y=.45,l.position.y=23,o.add(l);let c=Ee(5);for(let h=0;h<9;h++){let d=ue(de(256,128,p=>{p.clearRect(0,0,256,128),p.fillStyle="rgba(40,24,14,.85)",p.beginPath(),p.ellipse(128,64,120,50,0,0,7),p.fill()}),6+c()*4,3),u=-.9+h*.22;d.position.set(Math.sin(u)*23.6,14+c()*10,Math.cos(u)*23.6),d.rotation.y=u,o.add(d)}for(let h=0;h<16;h++){let d=c()*6.28,u=c()*18;sd(o,Math.cos(d)*u,Math.sin(d)*u,7+c()*3,.3,h,{cocos:0}).position.y=26}if(e.humo){let h=[];for(let d=0;d<8;d++){let u=ze("#D8D2C8",6,.35);o.add(u),h.push(u)}Ui(n,d=>h.forEach((u,p)=>{let g=(d*.12+p/8)%1;u.position.set(-6+g*5,28+g*16,8),u.scale.setScalar(5+g*10),u.material.opacity=Math.sin(g*Math.PI)*.45}))}o.position.set(e.x??0,-2,e.z??-110),n.add(o),n.add(new me("#EAF4FF","#6A8AA0",1)),n.add(Ue("#FFF0D0",3,[-30,40,20],40,300)),Ui(n,h=>{for(let d=0;d<i.count;d++){let u=s[d*3],p=s[d*3+1];i.array[d*3+2]=Math.sin(u*.07+h)*.25+Math.cos(p*.09+h*1.2)*.2}i.needsUpdate=!0,t.geometry.computeVertexNormals()})};var Do=[],wy=999,Yu=n=>n+1<Er.length?Er[n+1]:wy,od=(n,e,t)=>n.map((i,s)=>e[s]+(i-e[s])*t),Zu=(n,e)=>{let t=n.k??1.35;if(n.c&&t!==1){let[i,s,o,r]=n.c;n.c=[od(i,s,t),s,od(o,r,t),r]}else n.cam&&t!==1&&(n.cam=n.cam.map(([i,s,o])=>[i,od(s,o,t),o]),n.f&&(n.f=n.f.map(([i,s])=>[i,s*t])));if(n.c){let[i,s,o,r]=n.c;n.cam=[[0,i,s],[e,o,r]];let a=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]);n.f=[[0,a(i,s)],[e,a(o,r)]]}return n},Ry=(n,e)=>{let t=Er[n],i=Yu(n),s=Math.min(i,620)-t;Do.push([(o,r)=>Qh(o,r,Zu(e(s,t),s)),t,i])},Cy=(n,e,t)=>{let i=Math.min(e,620)-n;Do.push([(s,o)=>Qh(s,o,Zu(t(i,n),i)),n,e])},Fy=(n,e,t)=>{let i=Er[n],s=Yu(n),o=[i],r=i;for(let a of e){let[l,c]=Array.isArray(a)?a:[a,1];for(let h=0;h<c;h++)r=Kh(l,r+.01);o.push(r)}o.push(s),t.forEach((a,l)=>Cy(o[l],o[l+1],a))},hs=n=>({tipo:"humano",...n}),xy=(n={})=>hs({glow:.1,...n});var Py=(n={})=>hs({outfit:"amarelo",hair:"long",hairc:"#4A2A1A",lash:!0,...n});var Io=(n={})=>hs({outfit:"jaleco",glasses:!0,glow:0,tint:"#E8E2D8",...n});var le=(n,e,t=0)=>Kh(e,n+t)-n,Ei=(n,e,t,i,s={})=>{let o=Array.isArray(e)?e:[e],r=s.size||72,a={w:Math.max(720,Math.max(...o.map(c=>c.length))*r*.66+90),...s},l=ue(gt(Array.isArray(e)?e:[e],{bg:"#2A2A34",fg:"#F2C14E",size:72,w:720,h:150,...a}),t,t*(a.h||150)/(a.w||720));return l.position.set(...i),l.renderOrder=4,n.add(l),l},gl=(n,e,t,i,s={})=>Ei(n,e,t,i,{bg:"#FBF7EC",fg:"#2A2A34",...s}),br=(n,e,t,i,s={})=>Ei(n,e,t,i,{bg:"#6A3AB8",fg:"#FFFFFF",...s});var je=(n,e,t,i=1e9,s)=>{let o=yn(t,t+.2,e)*(1-yn(i,i+.2,e));n.visible=o>.01,n.scale.setScalar(Math.max(.001,.5+.5*o)),s&&el(n,s)},pl=(n,e)=>n.pose({armL:[12,8],armR:[150+Math.sin(e*9)*18,20]}),Iy=(n,e)=>{let t=Math.abs(Math.sin(e*10));n.pose({armL:[70+t*12,70+t*30],armR:[70+t*12,70+t*30]})};var ls=(n,e)=>n.pose({armL:[12,8],armR:[50+Math.sin(e*8)*15,30],bob:Math.abs(Math.sin(e*8))*.015}),$u=n=>n.pose({armL:[12,8],armR:[95,0]});var Ly=n=>{for(let e of Object.values(n.legs))e.th.visible=!1,e.shin&&(e.shin.visible=!1)},wt=n=>{n.pose({armL:[8,6],armR:[8,6]}),Ly(n)},Dy=(n,e,t=1)=>{let i=Math.sin(e*7);n.pose({armL:[40+i*30*t,40],armR:[120,100],lean:i*8*t,bob:Math.abs(Math.cos(e*7))*.06*t,legL:[i*10,0],legR:[-i*10,0],head:i*6})},an=n=>{let e=new L;return n.arms.R.hand.getWorldPosition(e),e},zi=n=>{let e=[-1,1].map(t=>{let i=ze("#FF3A4A",.42,0);return i.position.set(t*.2,-.12,.08),n.head.add(i),i});return t=>e.forEach(i=>i.material.opacity=t*.85)},Hy=(n,e=6)=>{let t=[];for(let i=0;i<e;i++){let s=ue(gr(i%2?"\u266A":"\u266B","#F2C14E",150),.35,.28);s.renderOrder=5,n.add(s),t.push(s)}return(i,s,o,r=!0)=>t.forEach((a,l)=>{let c=(i*.5+l/e)%1;a.visible=r,a.position.set(s.x+.4+Math.sin(l*2+i)*.3+c*.4,s.y+c*1.2,s.z),a.material.opacity=Math.sin(c*Math.PI),el(a,o)})},wr=(n,e=10,t="#FFF2C0")=>{let i=[];for(let s=0;s<e;s++){let o=ze(t,.3,0);n.add(o),i.push(o)}return(s,o,r=1)=>i.forEach((a,l)=>{let c=(s*.8+l/e)%1;a.position.set(o[0]+Math.sin(l*2.4)*o[3],o[1]+Math.cos(l*1.7)*o[3]*.6,o[2]),a.material.opacity=r*Math.sin(c*Math.PI)*.9,a.scale.setScalar(.15+Math.sin(c*Math.PI)*.25)})};var By=(n,e,t,i,s=60)=>{let o=Array.isArray(e)?e:[e],r=Math.max(640,Math.max(...o.map(c=>c.length))*s*.62+80),a=Math.round(s*1.25*o.length/.72+60),l=ue(Tu(o,{w:r,h:a,size:s}),t,t*a/r);return l.position.set(...i),l.renderOrder=6,n.add(l),l};var Uy=(n,e,t)=>{e<=0||(n.position.x+=Math.sin(t*63)*e,n.position.y+=Math.cos(t*51)*e)},Ny=(n,e,t=5,i=7)=>{let s=new qe("#FFD8A0",t,i,1.6);return s.position.set(...e),n.add(s),s};var Ju={bg:"#C9361F",fg:"#fff"},Oy={bg:"#2F5A9A",fg:"#fff"};var Bs=(n,e,t,i=.9,s=2,o=1,r="#C8A27A")=>{n.add(S(s,.08,o,_(r),e,i,t));for(let[a,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(S(.07,i,.07,_("#5C3C28"),e+a*(s/2-.1),i/2,t+l*(o/2-.1)))};var Rr=(n,e=.35,t="#E8667F")=>{let i=ue(gr("\u2665",t,170),e,e*.8);return i.renderOrder=6,n.add(i),i},Qu=(n,e=120)=>{let t=n*e/60%1;return 1+.18*Math.exp(-t*9)+.1*Math.exp(-Math.max(0,t-.22)*12)*(t>.22?1:0)};var zy=(n,e={})=>de(900,520,t=>{t.fillStyle=e.bg||"#FBF7EC",t.beginPath(),t.roundRect(0,0,900,520,30),t.fill(),t.fillStyle="#2A2A34",t.font="900 46px Inter",t.textAlign="center",t.fillText(e.title||"",450,64);let i=n.length,s=760/i;n.forEach(([o,r,a],l)=>{let c=70+s*l+s/2,h=r*300;t.fillStyle=a,t.beginPath(),t.roundRect(c-s*.3,420-h,s*.6,h,12),t.fill(),t.fillStyle="#2A2A34",t.font="800 30px Inter",o.split(`
`).forEach((d,u)=>t.fillText(d,c,462+u*34))})}),Ku=(n,e,t,i,s)=>{let o=ue(zy(e,s),t,t*520/900);return o.position.set(...i),o.renderOrder=5,n.add(o),o};var rn=(n,e,t=-.1)=>{for(let i of e){n.add(S(1,.06,.6,_("#C8A27A"),i,.75,t));for(let[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(S(.05,.75,.05,_("#6A6E78"),i+s*.44,.37,t+o*.25))}};var ky=(n,e,t,i,s={})=>{let o=Array.isArray(e)?e:[e],r=s.size||60,a=Math.round(Math.max(640,Math.max(...o.map(d=>d.length))*r*.6+220)),l=Math.round(r*1.2*o.length+230),c=_u(o,{w:a,h:l,size:r,bg:s.bg||"#EFE6FF",fg:s.fg||"#4A2A8A",tail:s.tail||"left"}),h=ue(c,t,t*l/a);return h.position.set(...i),h.renderOrder=6,n.add(h),h},Gy=(n,e,t,i={})=>{let s=t.map(([r,,a,l=1.6,c={}])=>ky(n,r,l,a,{...i,...c})),o=t.map(([,r])=>typeof r=="number"?r:le(e,r));return(r,a)=>s.forEach((l,c)=>je(l,r,o[c],i.keep?1e9:c+1<o.length?o[c+1]-.1:1e9,a))};var zu={amb:"sala",ambo:{wall:"#B8607A"}};var ku=["#E8667F","#F2C14E","#43C4B4","#9A6AE8","#FF8A3A","#4A86C7","#7BC86A"];var Vy=(n={})=>de(256,256,e=>{if(e.clearRect(0,0,256,256),e.strokeStyle="#1A1A24",e.fillStyle="#1A1A24",e.lineWidth=11,e.lineCap="round",n.gafas&&(e.lineWidth=8,e.beginPath(),e.arc(88,108,32,0,7),e.stroke(),e.beginPath(),e.arc(168,108,32,0,7),e.stroke(),e.beginPath(),e.moveTo(120,108),e.lineTo(136,108),e.stroke(),e.lineWidth=11),e.beginPath(),e.arc(88,108,11,0,7),e.fill(),e.beginPath(),e.arc(168,108,11,0,7),e.fill(),n.enfado?(e.beginPath(),e.moveTo(52,58),e.lineTo(118,80),e.stroke(),e.beginPath(),e.moveTo(204,58),e.lineTo(138,80),e.stroke(),e.beginPath(),e.arc(128,215,40,Math.PI*1.2,Math.PI*1.8),e.stroke()):(e.beginPath(),e.arc(128,150,50,.15*Math.PI,.85*Math.PI),e.stroke()),n.pelo){e.lineWidth=8;for(let t=0;t<5;t++)e.beginPath(),e.moveTo(90+t*19,40),e.quadraticCurveTo(80+t*19,15,100+t*19,4),e.stroke()}if(n.pest){e.lineWidth=6;for(let t of[88,168])for(let i of[-14,0,14])e.beginPath(),e.moveTo(t+i,92),e.lineTo(t+i*1.4,76),e.stroke()}}),Gu={},Wy=(n,e,t={})=>{let i=new ie,s=new D(new at(.3,24,18),new pe({color:e,roughness:.25,metalness:.05,emissive:e,emissiveIntensity:.12}));s.scale.set(1,1.18,1),s.castShadow=!0,i.add(s);let o=new D(new Qt(.05,.08,10),_(e));o.position.y=-.38,o.rotation.x=Math.PI,i.add(o),t.hilo!==!1&&i.add(S(.008,.9,.008,_("#EDE7DA"),0,-.85,0,!1));let r=JSON.stringify(t),a=ue(Gu[r]||(Gu[r]=Vy(t)),.42,.42);if(a.position.set(0,.02,.3),a.renderOrder=3,a.castShadow=!1,i.add(a),a.visible=!!t.cara,i.userData.cara=a,t.gorro){let l=new D(new Qt(.13,.32,16),new pe({map:ju(t.gorro),roughness:.6}));l.position.set(.05,.48,0),l.rotation.z=-.15,i.add(l);let c=new D(new at(.04,10,8),_("#F2C14E"));c.position.set(.09,.65,0),i.add(c)}return n.add(i),i},ju=n=>de(128,128,e=>{e.fillStyle=n,e.fillRect(0,0,128,128),e.fillStyle="#FBF7EC";for(let t=0;t<6;t++)e.fillRect(0,t*24,128,10)}),ad=(n,e="#E8667F")=>{if(n.gorro)return;let t=new D(new Qt(.16,.4,16),new pe({map:ju(e),roughness:.6}));t.position.set(.06,.55,0),t.rotation.z=-.2,n.head.add(t),n.gorro=t},qy=(n,e,t=0,i=2.2,s=.06)=>{n.position.y=i+Math.sin(e*1.6+t*1.7)*s,n.rotation.z=Math.sin(e*1.1+t)*.08},fl=(n,e,t,i=5,s=2.3,o=1)=>{let r=Ee(o),a=[];for(let l=0;l<i;l++){let c=Wy(n,ku[(l+o)%ku.length]);c.position.set(e+(r()-.5)*.9,s+r()*.5,t+(r()-.5)*.4),a.push([c,c.position.y])}return l=>a.forEach(([c,h],d)=>qy(c,l,d+o,h,.05))};var rv=(()=>{let n=[];for(let e of[-1,1])for(let t of[0,1])for(let i=0;i<5;i++)n.push([e*(2.9+t*.75),-2+i*.8,e*-Math.PI/2]);return n})();var Mr=(n,e="#43C4B4",t=.42)=>{let i=new ie;i.add(S(t,t*.8,t,_(e),0,t*.4,0)),i.add(S(t*1.02,t*.82,t*.14,_("#F2C14E"),0,t*.4,0)),i.add(S(t*.14,t*.82,t*1.02,_("#F2C14E"),0,t*.4,0));for(let s of[-.6,.6]){let o=new D(new Ot(t*.14,t*.04,8,16),_("#F2C14E"));o.position.set(0,t*.86,0),o.rotation.set(0,s,0),i.add(o)}return i.children.forEach(s=>s.castShadow=!0),n.add(i),i};var Xy=(n,e,t,i=2)=>{n.add(S(i,.08,.5,_("#A87A52"),e,.5,t)),n.add(S(i,.5,.08,_("#A87A52"),e,.8,t-.24));for(let s of[-1,1])n.add(S(.08,.5,.45,_("#3A3A44"),e+s*(i/2-.15),.25,t))};var ef=(n,e=6,t="#8AC8F2")=>{let i=[];for(let s=0;s<e;s++){let o=ze(t,.12,0);n.add(o),i.push(o)}return(s,o,r=1)=>i.forEach((a,l)=>{let c=(s*.9+l/e)%1;a.position.set(o[0]+Math.sin(l*2.3)*o[3],o[1]-c*.7,o[2]+.1),a.material.opacity=r*(1-c)})};var El=(n,e,t,i,s="#F2C14E",o=150)=>{let r=ue(gr(e,s,o),t,t*.8);return r.position.set(...i),r.renderOrder=6,n.add(r),r};var Yy=-.28;var ld=(n,e,t)=>{n.add(S(.12,3,.12,_("#4A4A54",{metalness:.5}),e,1.5,t)),n.add(S(1.3,.9,.06,_("#F4F0E4"),e,3.05,t+.1)),n.add(S(.5,.36,.07,_("#C9361F"),e,2.85,t+.11));let i=new D(new Ot(.23,.02,8,24),_("#E0602A"));i.rotation.x=Math.PI/2,i.position.set(e,2.68,t+.38),n.add(i)};se.tiendaIn=(n,e)=>{n.background=new ne("#07060E");let t=e.col||"#C8602E",i=new D(new fe(3.4,4.4),_("#3A3448",{roughness:1}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);let s=_(t,{roughness:.9,side:At,emissive:t,emissiveIntensity:e.glow??.12});s.depthWrite=!1;for(let l of[-1,1]){let c=S(.03,2.58,4.4,s,l*.82,1,0);c.rotation.z=l*.675,n.add(c)}let o=new ar;o.moveTo(-1.65,0),o.lineTo(1.65,0),o.lineTo(0,2.05),o.lineTo(-1.65,0);let r=new D(new za(o),s);r.position.z=-2.2,n.add(r);let a=S(.02,1.9,.01,_("#3A2A22"),0,.95,-2.18);n.add(a),n.add(new me("#FFC890","#2A2440",e.dim?.25:.55))};var Zy=(n,e)=>n.pose({armL:[8,6],armR:[80,140],head:6});var Cr=(n,e,t,i={})=>{let s=i.pose;return n({x:e,z:t,y:Yy,...i,pose:(o,r)=>{wt(o),s&&s(o,r)}})};var tf=(n,e,t=1)=>n.pose({armL:[14+Math.sin(e*40)*4*t,8],armR:[14+Math.cos(e*38)*4*t,8],legL:[Math.sin(e*45)*5*t,0],legR:[Math.cos(e*43)*5*t,0]});var $y=(n,e)=>n.pose({armL:[40,60],armR:[40,60],bob:Math.abs(Math.sin(e*12))*.04,head:Math.sin(e*12)*5});var Jy=(n,e,t)=>{let i=t.map(([o,,r,a=1.6,,l=60])=>By(n,o,a,r,l)),s=t.map(([,o])=>typeof o=="number"?o:le(e,o));return(o,r)=>i.forEach((a,l)=>je(a,o,s[l],t[l][4]??(l+1<s.length?s[l+1]-.1:1e9),r))};var Qy=(n,e,t=10.7)=>{let i=Mu(.6,t);return i.position.set(...e),n.add(i),i};var Ky=()=>de(256,160,n=>{n.clearRect(0,0,256,160),n.fillStyle="#FBF7EC",n.beginPath(),n.ellipse(128,80,118,70,0,0,7),n.fill(),n.fillStyle="#2A2A34",n.beginPath(),n.arc(128,80,40,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(140,68,12,0,7),n.fill()}),jy=(n,e,t)=>{let i=ue(Ky(),e,e*160/256);return i.position.set(...t),i.renderOrder=6,i.castShadow=!1,n.add(i),i};var dt={amanecer:{exposure:1.02,bloom:.38,vig:.5},dia:{exposure:1,bloom:.32,vig:.45},tarde:{exposure:1,bloom:.45,vig:.55},tormenta:{exposure:.95,bloom:.35,vig:.65},noche:{exposure:1.05,bloom:.55,vig:.62}},e3={W:[[0,1.8,8.5],[0,1.25,0],[0,1.7,7.6],[0,1.2,0]],M:[[0,1.4,5],[0,1.1,0],[0,1.4,4.5],[0,1.1,0]],C:[[0,1.45,3.3],[0,1.25,0],[0,1.45,2.9],[0,1.28,0]]};var t3=n=>n.ambo&&n.ambo.mode||(n.amb==="barco"&&n.ambo&&n.ambo.storm?"tormenta":n.ambo&&n.ambo.night?"noche":"dia"),n3=(n,e,t,i,s=2.2)=>{let o={y:Ei,w:gl,p:br,r:(l,c,h,d)=>Ei(l,c,h,d,Ju),b:(l,c,h,d)=>Ei(l,c,h,d,Oy)},r=t.map(([l,,c="y",h=i,d=s])=>o[c](n,l,d,h)),a=t.map(([,l])=>typeof l=="number"?l:le(e,l));return(l,c)=>r.forEach((h,d)=>{let u=t[d][5],p=typeof u=="number"&&u!==1?u:u||d+1>=a.length?99:a[d+1]-.15;je(h,l,a[d],p,c)})},nf=(n,e,t)=>({amb:n.amb||"playa",ambo:n.ambo||{},fov:n.fov||32,atores:n.A||[],look:{...dt[t3(n)],...n.look||{}},lookFn:n.lookFn,extra:(i,s,o)=>{let r=n.L?n3(i,e,n.L,n.lp||[0,2.25,0],n.lw||1.6):null,a=n.H?Jy(i,e,n.H):null,l=n.P?Gy(i,e,n.P):null,c=n.x?n.x(i,o,s):null;return{update:(h,d,u)=>{n.shake&&Uy(u,n.shake(h),h),r&&r(h,u),a&&a(h,u),l&&l(h,u),c&&c(h,u,d)}}},c:n.cam||n.c||e3.M,k:n.k??1,range:n.range,blur:n.blur}),Z=(n,e)=>Ry(n,(t,i)=>nf(e(t,i),i,t));var ai=(n,e,t)=>Fy(n,e,t.map(i=>(s,o)=>nf(i(s,o),o,s)));var fn=(n,e={})=>hs({outfit:["laranja","azul","verde","hero","terno","rosa"][n%6],hair:["afro",null,"bob",null,"afro",null][n%6],hairc:"#1A1410",glow:0,tint:"#E8D2B8",s:.9,...e}),i3=n=>n.pose({armL:[22,42],armR:[22,42],head:-4}),Ho=n=>n.pose({armL:[38,55],armR:[38,55],head:7});var s3=(n,e)=>n.pose({armL:[12,8],armR:[135,155],bob:Math.abs(Math.sin(e*10))*.02});var Bo=(n,e,t,i={})=>{let s=i.pose;return n({x:e,z:t,y:-.55,...i,pose:(o,r)=>{wt(o),s&&s(o,r)}})};var cd=(n,e,t=0,i=t,s=0,o=3)=>({move:r=>[Ps(n,e,yn(s,o,r)),0,Ps(t,i,yn(s,o,r))],pose:(r,a)=>a>s&&a<o?r.walk(a*1.4):r.pose()}),o3=(n,e,t,i=3.2,s=1.7)=>{let o=Ei(n,["CAP\xCDTULO "+e],1.3,[0,s+.45,i],{bg:"#2A2A34",fg:"#F2C14E"}),r=br(n,[t],Math.max(2.2,t.length*.11),[0,s,i],{size:76});return(a,l)=>{je(o,a,.05,1e9,l),je(r,a,.35,1e9,l)}},Us=(n,e,t,i,s={},o,r)=>Z(n,()=>({amb:i,ambo:s,cam:o||[[-1.4,2,9.5],[0,1.6,3.4],[1.4,1.9,8.8],[0,1.6,3.4]],blur:10,look:{vig:.72},x:(a,l,c)=>{let h=o3(a,e,t,3.4),d=r?r(a):null;return(u,p,g)=>{h(u,p),d&&d(u,p)}}}));var hd={amb:"cuartoElla",ambo:{night:!0},look:{bloom:.3}};var r3=(n,e)=>n.pose({armL:[160+Math.sin(e*9)*10,40],armR:[160+Math.cos(e*9)*10,40],bob:Math.abs(Math.sin(e*9))*.02});var Ni=n=>n.pose({armL:[12,8],armR:[140,140],head:-6});var a3=(n,e,t,i,s={})=>Ei(n,[e],t,i,{bg:"#10131F",fg:"#7FD0FF",size:90,...s});var l3=(n,e)=>de(900,360,t=>{t.fillStyle="#FBF7EC",t.beginPath(),t.roundRect(0,0,900,360,30),t.fill(),t.fillStyle="#43C4B4",t.beginPath(),t.arc(90,90,50,0,7),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(90,80,32,0,7),t.fill(),t.fillStyle="#2A2A34",t.textAlign="left",t.font="800 44px Inter",t.fillText("T\xFA",170,80),t.font="700 48px Inter",t.fillText(n,60,220),t.fillStyle="#8A90A0",t.font="600 36px Inter",t.fillText(e,60,300)});var c3=(n,e,t,i)=>{let s=Rr(n,t);return s.position.set(...e),(o,r,a=0)=>{je(s,o,a,1e9,r),s.scale.multiplyScalar(Qu(o,i))}},sf=(n,e,t=()=>1)=>{let i=ef(n,4,"#DFF4FF");return s=>{let o=new L;e.head.getWorldPosition(o),i(s,[o.x+.2,o.y+.12,o.z+.05,.02],t(s))}};se.gim=(n,e={})=>{n.background=new ne("#0C0A1E"),n.fog=new ye("#140E2C",.03);let t=Hn(30,30,"#A8743E");n.add(t);let i=new D(new Oa(1.75,1.83,48),new Qe({color:"#F4F0E4",transparent:!0,opacity:.55}));i.rotation.x=-Math.PI/2,i.position.set(0,.012,0),n.add(i);let s=S(.08,.005,30,new Qe({color:"#F4F0E4",transparent:!0,opacity:.45}),0,.012,0,!1);s.rotation.y=Math.PI/2,n.add(s);let o=_("#2E3A6A",{roughness:.9});n.add(S(30,8,.3,o,0,4,-6.2));for(let g of[-1,1])n.add(S(.3,8,30,o,g*9.5,4,0));n.add(S(30,1.1,.32,_("#C9361F"),0,.55,-6.05));for(let g of[-1,1])ld(n,g*5.6,-6);br(n,["FIESTA DE FIN DE CURSO"],5.4,[0,4.6,-6]),e.globos!==!1&&(fl(n,-3.6,-5.4,6,2.9,1),fl(n,3.6,-5.4,6,2.9,3),fl(n,-7.5,-3.5,5,2.6,5),fl(n,7.5,-3.5,5,2.6,2));let r=new ie;r.add(S(1.8,.95,.7,_("#1A1A24",{metalness:.3}),0,.47,0)),r.add(S(1.8,.04,.7,_("#3A3A48"),0,.96,0));let a=mt(1.6,.18,"#5AC8FF",1.4);a.position.set(0,.7,.36),r.add(a);for(let g of[-1,1])r.add(S(.55,1.3,.5,_("#14141A"),g*1.3,.65,0));r.position.set(3.4,0,-2.6),n.add(r);let l=new pe({color:"#E8ECF4",metalness:.95,roughness:.18,emissive:"#5A5A7A",emissiveIntensity:.35,flatShading:!0}),c=new D(new Ua(.42,2),l);c.position.set(0,4.6,-.6),n.add(c),n.add(S(.02,2.5,.02,_("#888"),0,6.1,-.6,!1)),n.userData.bola=c;let h=Ee(5),d=[],u=["#FF5A9A","#5AC8FF","#F2C14E","#B48AE8","#FFFFFF"];for(let g=0;g<46;g++){let E=ze(u[g%5],.16+h()*.14,.8),m=h();m<.55?E.position.set((h()-.5)*17,.8+h()*6,-6):E.position.set((m<.78?-1:1)*9.3,.8+h()*6,-5+h()*8),E.userData.p=h()*6,n.add(E),d.push(E)}if(n.userData.dots=d,e.gente!==!1){let g=[],E=Ee(12);for(let m=0;m<3;m++)for(let f=0;f<18;f++){let A=-7.5+f*.88+m%2*.4+(E()-.5)*.2;Math.abs(A-3.4)<1.6&&m===0||g.push([A,-3.4-m*.8,0])}for(let m of[-1,1])for(let f=0;f<2;f++)for(let A=0;A<6;A++)g.push([m*(4.6+f*.9+A%2*.3),-2.2+A*1,0]);fr(n,g,{h:1.55,tint:e.oscuro?"#2A2A40":"#C8C0E8",raised:e.raised??.25,jump:e.salta??.05})}if(e.oscuro){n.add(new me("#2A3060","#0A0A14",.22)),l.emissiveIntensity=.05;return}n.add(new me("#9A8AE8","#2A1A3A",.75));for(let[g,E]of[[-5,"#FF5A9A"],[5,"#5AC8FF"],[0,"#B48AE8"]]){let m=new qe(E,10,14,1.4);m.position.set(g,4.5,-2.5),n.add(m)}let p=new Rn("#FFE8D0",e.foco?18:40,22,.9,.6,1.2);if(p.position.set(0,9,5),p.target.position.set(0,0,-1),p.castShadow=!0,n.add(p,p.target),e.foco){let g=e.focoX??0,E=e.focoZ??.2,m=new Rn("#FFF6E0",90,14,.22,.4,1.1);m.position.set(g,8,E+3),m.target.position.set(g,0,E),m.castShadow=!0,n.add(m,m.target);let f=new D(new en(1.25,40),new Qe({color:"#FFF6E0",transparent:!0,opacity:.28,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(g,.015,E),n.add(f),n.userData.foco=[m,f]}};se.bano=(n,e={})=>{n.background=new ne("#C8D8DC"),n.fog=new ye("#C8D8DC",.04),n.add(Bn(14,14,"#DDE6EA","#C8D2D8",12));let t=de(512,512,a=>{a.fillStyle="#CFE6E4",a.fillRect(0,0,512,512),a.strokeStyle="#A8C4C2",a.lineWidth=4;for(let l=0;l<=8;l++)a.beginPath(),a.moveTo(l*64,0),a.lineTo(l*64,512),a.moveTo(0,l*64),a.lineTo(512,l*64),a.stroke()});t.wrapS=t.wrapT=$t,t.repeat.set(4,1.5);let i=new D(new fe(14,5),new pe({map:t,roughness:.5}));i.position.set(0,2.5,-1.4),i.receiveShadow=!0,n.add(i),n.add(S(1.4,1.95,.06,_("#8A9098",{metalness:.6}),0,1.72,-1.36));let s=new D(new fe(1.28,1.82),new pe({color:"#B8D2E0",metalness:.9,roughness:.08,emissive:"#5A7A8A",emissiveIntensity:.35}));s.position.set(0,1.72,-1.32),n.add(s),n.add(S(1.1,.16,.55,_("#F4F6F8",{roughness:.3}),0,.86,-1.1)),n.add(S(.3,.78,.3,_("#E8ECEE"),0,.39,-1.2));let o=S(.05,.2,.05,_("#B8BCC4",{metalness:.8}),0,1.02,-1.28);n.add(o);for(let a of[-1,1])for(let l=0;l<2;l++)n.add(S(.06,2.1,1.2,_("#6AA8C8"),a*(2+l*1.3),1.05,-.7));let r=mt(2.4,.14,"#F4FAFF",1.6);r.position.set(0,3.2,-1.3),n.add(r),n.add(new me("#F4FAFF","#8A9AA0",1.1)),n.add(Ue("#F4FAFF",1.6,[2,6,5],8,30))};se.pasilloI=(n,e={})=>{n.background=new ne("#2A2438"),n.fog=new ye("#3A3048",.05),n.add(Bn(8,60,"#B8B0A0","#A89F8E",30));let t=_("#D8CFB8",{roughness:.9});for(let c of[-1,1])n.add(S(.3,4,60,t,c*2.6,2,-20));n.add(S(6,.3,60,_("#C8C0AA"),0,4,-20));let i=["#4A86C7","#36AEA2","#E8667F","#F2C14E","#7F6BC4"];for(let c=0;c<26;c++)for(let h of[-1,1]){let d=2-c*.62,u=i[(c+(h>0?2:0))%5];n.add(S(.42,1.9,.58,_(u,{roughness:.5,metalness:.2}),h*2.22,.95,d));for(let p=0;p<3;p++)n.add(S(.01,.02,.3,_("#1A1A24"),h*2,1.55+p*.06,d,!1))}for(let c=0;c<7;c++){let h=mt(1,.6,"#FFF0D8",1.3);h.rotation.x=Math.PI/2,h.position.set(0,3.84,1-c*4),n.add(h)}let s=new ie;s.add(S(2.4,2.8,.2,_("#6A3AB8"),0,1.4,0));let o=mt(2,2.4,"#FFB2E0",1.6);o.position.set(0,1.35,.12),s.add(o);let r=Ar(["GIMNASIO"],1.6,{bg:"#F2C14E",fg:"#2A2A34"});r.position.set(0,3.2,.12),s.add(r),s.position.set(0,0,-16),n.add(s);let a=new qe("#FF8AD0",6,10,1.4);a.position.set(0,2,-15),n.add(a),n.add(new me("#FFF0D8","#6A5A48",.9));let l=new qe("#FFF0D8",9,12,1.4);l.position.set(0,3.5,1),n.add(l)};se.estudio=(n,e={})=>{n.background=new ne("#E8E4DC"),n.fog=new ye("#E8E4DC",.035),n.add(Hn(20,20,"#C89A62")),n.add(S(20,5,.3,_("#F4F0E8"),0,2.5,-3.6));let t=new D(new fe(9,2.2),new pe({color:"#C8DCE8",metalness:.85,roughness:.1,emissive:"#7A8A9A",emissiveIntensity:.3}));t.position.set(0,1.5,-3.44),n.add(t),n.add(S(9,.05,.05,_("#B8BCC4",{metalness:.8}),0,1.05,-3.2));let i=Ar(["UNIVERSIDAD DE OXFORD \xB7 2015"],3.6,{bg:"#2F5A9A",fg:"#FFFFFF"});i.position.set(0,3.25,-3.4),n.add(i),n.add(new me("#FFFFFF","#B8A890",1.05)),n.add(Ue("#FFF4E0",2,[-5,8,6],10,40))};var h3=(n={})=>hs({outfit:"laranja",hair:"afro",hairc:"#1A1410",glow:0,tint:"#C8966A",...n});var d3=n=>n.pose({armL:[70,60],armR:[70,60],head:6});var Kt=(n=0,e=.2,t=3.2,i=1.55)=>(t+=.6,[[n+.15,i+.1,e+t],[n,i,e],[n+.05,i+.07,e+t-.35],[n,i,e]]);var u3=(n,e,t,i="14")=>{let s=new ie,o=_("#4A5060",{metalness:.6,roughness:.4}),r=new pe({color:"#BFE0F0",transparent:!0,opacity:.28,roughness:.05,metalness:.3});s.add(S(2.8,.08,1.2,o,0,2.35,-.1));for(let u of[-1,1])s.add(S(.08,2.35,.08,o,u*1.35,1.17,-.6));let a=new D(new fe(2.6,1.9),r);a.position.set(0,1.25,-.62),s.add(a);let l=new D(new fe(1,1.9),r);l.rotation.y=Math.PI/2,l.position.set(-1.35,1.25,-.15),s.add(l),s.add(S(1.8,.06,.4,_("#8E6242"),.2,.5,-.4));for(let u of[-1,1])s.add(S(.06,.5,.3,o,.2+u*.8,.25,-.4));let c=mt(.9,1.4,"#F2A8C8",.9);c.position.set(.9,1.3,-.6),s.add(c);let h=S(.06,2.8,.06,o,1.6,1.4,.3);s.add(h);let d=ue(gt(["BUS "+i],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:420,h:150}),.55,.2);return d.position.set(1.6,2.6,.34),s.add(d),s.position.set(e,0,t),n.add(s),s},f3=(n,e,t)=>{let i=new ie;i.add(S(1.7,2.1,1.2,_("#2E7D6A",{roughness:.6}),0,1.05,0)),i.add(S(1.9,.1,1.5,_("#C9361F"),0,2.2,.15));let s=mt(1.2,.7,"#FFE9B8",1.2);s.position.set(0,1.35,.61),i.add(s);let o=Ee(3);for(let a=0;a<8;a++)i.add(S(.22,.3,.02,_(["#F2C14E","#E8667F","#4A86C7","#5FB04A"][a%4]),-.7+a%4*.46,.55+Math.floor(a/4)*.36,.62,!1));let r=ue(gt(["QUIOSCO"],{bg:"#FBF7EC",fg:"#2E7D6A",size:90,w:520,h:150}),.9,.26);return r.position.set(0,2.42,.75),i.add(r),i.position.set(e,0,t),n.add(i),i};se.parada=(n,e={})=>{se.barrio(n,{dusk:!e.dia,...e}),u3(n,e.enfrente?.4:-1,-.85,e.enfrente?"27":"14"),e.enfrente||f3(n,3.6,-.9);let t=Ar(["INSTITUTO"],2.4,{bg:"#2F5A9A",fg:"#FFFFFF"});t.position.set(-4.5,3.6,-2.2),n.add(t);for(let s of[-6,6]){let o=new ie;o.add(S(.08,3.6,.08,_("#3A3E48",{metalness:.6}),0,1.8,0));let r=ze("#FFE2A8",.7,.9);r.position.y=3.6,o.add(r),o.position.set(s,0,.9),n.add(o)}let i=new qe("#FFD9A0",6,8,1.4);i.position.set(-1,2.6,.4),n.add(i)};se.patio=(n,e={})=>{n.background=new ne("#9FC8E8"),n.fog=new ye("#CFE0EE",.02),Ke(n,-100,400,200,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),n.add(Bn(40,40,"#C8BCA8","#B8AC98",20)),n.add(S(30,6,.4,_("#E8D2B0"),0,3,-5.5));for(let i=0;i<9;i++)for(let s=0;s<2;s++){let o=mt(1.2,.9,"#BFE0F0",.4);o.position.set(-8+i*2,2.2+s*2,-5.28),n.add(o)}let t=Ar(["INSTITUTO"],2.6,{bg:"#2F5A9A",fg:"#FFFFFF"});t.position.set(0,5.3,-5.25),n.add(t),ld(n,-5.5,-5.1),ld(n,5.5,-5.1);for(let i of[-8,8])_t(n,i,-3.5,1.2,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(i));n.add(new me("#E9EEFF","#6A5A4A",1.05)),n.add(Ue("#FFF0D8",2.6,[-10,14,10],14,50))};var p3=(n={})=>xy({outfit:"hero",glow:.1,eyes:[[0,"look"]],...n}),m3=(n={})=>Py({outfit:"amarelo",eyes:[[0,"look"]],...n}),of=(n={})=>h3(n);var g3=(n,e)=>de(400,440,t=>{t.fillStyle="#FBF7EC",t.beginPath(),t.roundRect(0,0,400,440,26),t.fill(),t.fillStyle="#C9361F",t.beginPath(),t.roundRect(0,0,400,120,[26,26,0,0]),t.fill(),t.fillStyle="#fff",t.font="900 60px Inter",t.textAlign="center",t.fillText(e,200,85),t.fillStyle="#2A2A34",t.font="900 190px Inter",t.fillText(n,200,330)}),dd=(n,e,t,i,s)=>{let o=ue(g3(e,t),i,i*1.1);return o.position.set(...s),o.renderOrder=5,n.add(o),o};var E3=(n,e,t,i=1)=>{let s=new ie;s.add(S(.3*i,.3*i,.3*i,_("#C9361F"),0,.15*i,0)),s.add(S(.08*i,.3*i,.08*i,_("#6A4224"),0,.4*i,0)),[[.55,.6,.55],[.45,.55,.95],[.32,.45,1.3]].forEach(([l,c,h])=>{let d=new D(new Qt(l*i,c*i,14),_("#2E7D4A",{roughness:.8}));d.position.y=h*i,d.castShadow=!0,s.add(d)});let o=ue(gr("\u2605","#F2C14E",160),.3*i,.24*i);o.position.y=1.62*i,s.add(o);let r=[],a=Ee(3);for(let l=0;l<16;l++){let c=a()*6.28,h=.45+a()*1,d=(1.4-h)*.42,u=ze(["#FF5A5A","#F2C14E","#5AC8FF","#FFFFFF"][l%4],.12*i,.9);u.position.set(Math.cos(c)*d*i,h*i,Math.sin(c)*d*i+.05),s.add(u),r.push(u)}return s.position.set(e,0,t),n.add(s),s.userData.L=r,s},rd=(n,e,t,i,s,o="#F2C14E",r=.18)=>{for(let l=0;l<=26;l++){let c=l/26,h=ze(l%2?o:"#E8344A",.14,.85);h.position.set(e+(t-e)*c,i-Math.sin(c*Math.PI)*r,s),n.add(h)}},y3=()=>de(256,256,n=>{n.clearRect(0,0,256,256),n.strokeStyle="#FFFFFF",n.lineWidth=14,n.lineCap="round";for(let e=0;e<6;e++)n.save(),n.translate(128,128),n.rotate(e*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-100),n.moveTo(0,-60),n.lineTo(-25,-85),n.moveTo(0,-60),n.lineTo(25,-85),n.stroke(),n.restore()});se.aulaN=(n,e={})=>{se.aula(n,e),rd(n,-2.2,2.2,3.25,-3.3),rd(n,-6,-2.4,3.5,-3.3,"#5FB04A"),rd(n,2.4,6,3.5,-3.3,"#5FB04A"),E3(n,-3,-2.6,1.1);let t=y3();for(let[s,o]of[[3.2,2.8],[3.9,2.2],[4.5,2.9],[-4.2,2.4],[-4.8,1.9]]){let r=ue(t,.5,.5);r.position.set(s,o,-3.4),r.castShadow=!1,n.add(r)}let i=ue(gt(["\xA1FELICES FIESTAS!"],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:900,h:150}),2.4,.4);i.position.set(0,3.7,-3.35),n.add(i),Ny(n,[0,2.6,1],4,8)};se.patioN=(n,e={})=>{if(se.patio(n,e),e.otono){let t=Ee(7);for(let i=0;i<60;i++){let s=S(.12,.01,.08,_(["#E8843E","#C9361F","#F2C14E"][i%3]),(t()-.5)*12,.012,(t()-.5)*6,!1);s.rotation.y=t()*3,n.add(s)}Xy(n,.3,-.6,2)}if(e.nieve){let t=S(40,.03,40,_("#F4F6FA",{roughness:.9}),0,.015,0);t.receiveShadow=!0,n.add(t),n.background=new ne("#B8C8DC"),n.fog=new ye("#D8E2EE",.05)}};var Vn=(n={})=>p3({eyes:[[0,"look"]],...n}),An=(n={})=>m3({eyes:[[0,"look"]],...n}),yl=(n={})=>hs({outfit:"terno3",hair:"bob",hairc:"#6A4224",lash:!0,glasses:!0,glow:0,tint:"#F0D2B8",...n}),rf=(n,e)=>(t={})=>{let i=t.pose;return n({...t,pose:(s,o)=>{ad(s,e),i?i(s,o):s.pose()}})},af=[[-1.9,-.3],[1.9,-.3],[-1.9,-1.6],[0,-1.6],[1.9,-1.6],[-3.4,-.9],[3.4,-.9]],A3=n=>{rn(n,af.map(([e])=>e).filter((e,t,i)=>i.indexOf(e)===t),-.3),rn(n,[-1.9,0,1.9],-1.6),rn(n,[0],.25)},v3=(n="look",e)=>af.map(([t,i],s)=>Cr(o=>s%2?rf(fn,"#E8344A")(s+1,o):fn(s+1,o),t,i,{eyes:e?e(s):[[0,n]]})),Xt=(n,e=.42)=>{let t=new ie,i=S(e,e*.55,e*.7,_("#C9361F",{roughness:.85}),0,0,0);i.rotation.z=.04,t.add(i);let s=Ee(5);for(let r=0;r<7;r++){let a=S(e*(.3+s()*.5),.004,e*.09,new pe({color:"#F4F8FF",transparent:!0,opacity:.7,roughness:.1}),(s()-.5)*e*.4,e*.28,(s()-.5)*e*.5,!1);a.rotation.y=s()*3,t.add(a)}t.add(S(e*1.02,e*.57,e*.08,_("#F2C14E"),0,0,0));let o=new D(new Ot(e*.12,e*.035,8,14),_("#F2C14E"));return o.position.y=e*.3,o.rotation.z=.5,t.add(o),n.add(t),t},lf=()=>de(256,512,n=>{for(let e=0;e<16;e++)n.fillStyle=e%2?"#C9361F":"#3E8A4A",n.fillRect(0,e*32+e%3*3,256,34);n.fillStyle="rgba(0,0,0,.25)";for(let e=0;e<9;e++)n.beginPath(),n.arc(40+e*67%200,30+e*52,7,0,7),n.fill();n.fillStyle="#F4F0E4",n.beginPath(),n.ellipse(128,440,50,34,0,0,7),n.fill(),n.fillStyle="#8A5A34",n.beginPath(),n.ellipse(128,440,34,22,0,0,7),n.fill()}),Ht=(n,e)=>{if(n.buf)return n.buf;let t=new ie,i=new pe({map:lf(),roughness:.95}),s=new D(new Ot(.14,.055,10,20),e?_(e):i);s.rotation.x=Math.PI/2,s.scale.set(1,.8,1),t.add(s);let o=new D(new gn(.11,.42,.04),e?_(e):i);o.position.set(.06,-.24,.12),o.rotation.z=.08,t.add(o);let r=new D(new gn(.08,.3,.04),e?_(e):i);return r.position.set(-.05,-.18,.13),r.rotation.z=-.12,t.add(r),t.position.set(0,.02,0),n.torso.add(t),n.buf=t,t},Ds=(n,e=.9)=>{let t=new D(new fe(e*.28,e),new pe({map:lf(),roughness:.95,side:At}));return t.rotation.z=Math.PI/2,n.add(t),t},cf=n=>de(600,300,e=>{e.fillStyle="#FBF7EC",e.beginPath(),e.roundRect(10,10,580,280,24),e.fill(),e.strokeStyle="#C9361F",e.lineWidth=6,e.setLineDash([16,10]),e.strokeRect(26,26,548,248),e.setLineDash([]),e.fillStyle="#2A2A34",e.font="700 54px Caveat",e.textAlign="center",n.forEach((t,i)=>e.fillText(t,300,120+i*70))}),ds=(n,e=1)=>{let t=new ie,i=S(.26*e,.1*e,.03*e,_("#6A3AB8",{roughness:.5}),0,0,0);i.rotation.z=.1,t.add(i);let s=ue(gt(["CHOCO"],{bg:"#6A3AB8",fg:"#F2C14E",size:80,w:360,h:120}),.2*e,.066*e);return s.position.z=.017*e,t.add(s),n.add(t),t},Vu=(n,e="#C9361F")=>{let t=new D(new Xe(.04,.04,.13,16),_(e,{metalness:.5,roughness:.3}));return n.add(t),t},_3=()=>de(400,200,n=>{n.fillStyle="#F2C14E",n.fillRect(0,0,400,200),n.strokeStyle="#2A2A34",n.setLineDash([10,8]),n.lineWidth=4,n.strokeRect(12,12,376,176),n.setLineDash([]),n.fillStyle="#2A2A34",n.font="900 52px Inter",n.textAlign="center",n.fillText("RIFA",200,90),n.font="700 40px Inter",n.fillText("N\xBA 027",200,150)}),T3=n=>de(400,300,e=>{e.fillStyle="#FBF7EC",e.fillRect(0,0,400,300),e.fillStyle=n,e.beginPath(),e.arc(140,150,80,0,7),e.fill(),e.fillStyle="#4A86C7",e.fillRect(200,60,140,180),e.strokeStyle="#8E6242",e.lineWidth=22,e.strokeRect(0,0,400,300)}),Ns=n=>de(300,160,e=>{e.fillStyle="#FBF7EC",e.beginPath(),e.moveTo(60,10),e.lineTo(290,10),e.lineTo(290,150),e.lineTo(60,150),e.lineTo(10,80),e.closePath(),e.fill(),e.fillStyle="#2A2A34",e.font="900 64px Inter",e.textAlign="center",e.fillText(n,175,100)}),Wu=(n,e,t,i)=>{let s=ue(de(600,400,o=>{o.fillStyle="#F4ECD6",o.fillRect(0,0,600,400),o.strokeStyle="#B8A880",o.lineWidth=6,o.beginPath(),o.moveTo(0,0),o.lineTo(300,200),o.lineTo(600,0),o.stroke(),o.fillStyle="#2E7D4A",o.font="900 110px Inter",o.textAlign="center",o.fillText(i,300,330)}),e,e*2/3);return s.position.set(...t),s.renderOrder=5,n.add(s),s},M3=(n,e=400,t=[-6,6,0,5,-4,4])=>{let[i,s,o,r,a,l]=t,c=Ee(11),h=[];for(let d=0;d<e;d++){let u=ze("#FFFFFF",.05+c()*.05,.9);n.add(u),h.push([u,i+(s-i)*c(),c(),a+(l-a)*c(),c()*6])}return d=>h.forEach(([u,p,g,E,m])=>{u.position.set(p+Math.sin(d+m)*.2,r-(g+d*.12)%1*(r-o),E)})};var pn=(n=0,e=.2)=>[n,2.22,e],qu=(n={})=>hs({outfit:"terno3",hair:"bun",hairc:"#6A6A70",glasses:!0,glow:0,tint:"#F0D2B8",...n}),Mt=(n={})=>({amb:"aulaN",fov:32,look:{...dt.dia,bloom:.25},...n}),ml={exposure:.98,vig:.72,bloom:.2},S3=n=>{let e=new ie,t=new D(new Ot(.12,.02,8,24),_("#3A2A1A"));e.add(t);let i=new D(new en(.12,24),new pe({color:"#BFE0FF",transparent:!0,opacity:.3,roughness:.1}));e.add(i);let s=S(.035,.2,.035,_("#3A2A1A"),.12,-.17,0);return s.rotation.z=.6,e.add(s),n.add(e),e},st=[0,1.98,.2],Al=(n={})=>Cr(Vn,0,.2,n),b3=Kt(0,.2,2.6,1.38),w3=[[.35,1.5,3.7],[.35,1.22,.3],[.35,1.48,3.3],[.35,1.22,.3]],R3=[[0,2.3,6.4],[0,1.1,-.8],[0,2.15,5.8],[0,1.1,-.8]],vl=n=>{wt(n),n.pose({armL:[55,70],armR:[55,70],head:6})},Et=(n={})=>Mt({A:[Al({eyes:n.eyes||[[0,"look"]],pose:n.pose}),...n.extraA||[]],cam:n.cam||b3,L:n.L,H:n.H,P:n.P,shake:n.shake,lookFn:n.lookFn,x:(e,t)=>{rn(e,[0],.25);let i=n.paq?Xt(e,.36):null;i&&i.position.set(0,.93,.3);let s=n.x?n.x(e,t):null;return(o,r)=>{s&&s(o,r)}}}),us=(n={})=>Mt({A:[An({x:0,z:.5,eyes:n.eyes||[[0,"look"]],pose:n.pose})],cam:n.cam||Kt(0,.5,2.8),L:n.L,H:n.H,P:n.P,x:(e,t)=>{let i=n.x?n.x(e,t):null;return(s,o)=>{i&&i(s,o)}}}),Os=(n={})=>Mt({A:[Al({eyes:n.ey||[[0,"look"]],pose:n.py}),An({x:.85,z:.5,eyes:n.ee||[[0,"look"]],pose:n.pe})],cam:n.cam||w3,L:n.L,H:n.H,P:n.P,x:(e,t)=>{rn(e,[0],.25);let i=n.paq===!1?null:Xt(e,.36);i&&i.position.set(n.paqX??0,.93,.3);let s=n.x?n.x(e,t,i):null;return(o,r)=>{s&&s(o,r)}}}),vn=(n={})=>Mt({A:[...v3(n.look||"look",n.ceyes),Al({eyes:n.ey||[[0,"look"]],pose:n.py}),...n.ella===!1?[]:[An({x:n.ex??.85,z:n.ez??.5,eyes:n.ee||[[0,"look"]],pose:n.pe,move:n.em})],...n.profe?[yl({x:-3,z:-2.4,eyes:n.pre||[[0,"look"]],pose:n.prp})]:[]],cam:n.cam||R3,L:n.L,H:n.H,P:n.P,blur:5,x:(e,t)=>{A3(e);let i=n.x?n.x(e,t):null;return(s,o)=>{i&&i(s,o)}}}),zt=[0,2.75,-.4];Z(0,(n,e)=>vn({ella:!1,profe:!0,cam:[[-1,2.4,7],[0,1.5,-1.5],[.6,2.2,6],[0,1.5,-1.5]],L:[[["\xDALTIMO D\xCDA DE CLASE"],.1,"y",zt,2.4],[["\xA1VACACIONES DE NAVIDAD!"],"navidad","r",zt,2.6,1]]}));ai(1,["hay","alguien"],[(n,e)=>Mt({A:[yl({x:-.2,z:.2,eyes:[[0,"happy"]],pose:(t,i)=>Dy(t,i,.5)})],cam:Kt(0,.2,3.4),L:[[["M\xDASICA"],"musica","p",pn(),.8,1]],x:t=>{let i=Hy(t,5);return(s,o)=>i(s,new L(.4,1.8,.2),o,!0)}}),(n,e)=>Mt({cam:[[-1.6,2.2,2.6],[-1.6,2.6,-3.2],[-1,2.2,2.2],[-1,2.6,-3.2]],L:[[["ESPUMILL\xD3N"],"espumillon","y",[0,3,-2.8],1.3],[["UN \xC1RBOL DE PL\xC1STICO"],"arbol","w",[-2.4,2.4,-2.2],1.7,1]]}),(n,e)=>Mt({cam:[[0,1.5,2.2],[0,1,0],[0,1.45,2],[0,1,0]],L:[[["POLVORONES"],"polvorones","y",[0,1.55,0],1,1]],x:t=>{Bs(t,0,0,.8,1.6,.8,"#F4F0E4");let i=S(.6,.7,.3,_("#F2C14E",{roughness:.4}),0,1.15,0);t.add(i);let s=ue(gt(["POLVORONES"],{bg:"#C9361F",fg:"#fff",size:70,w:480,h:130}),.5,.14);s.position.set(0,1.2,.16),t.add(s);for(let o=0;o<6;o++){let r=new D(new Xe(.06,.06,.03,14),_("#E8C890"));r.position.set(-.5+o*.2,.86,.25),t.add(r)}return()=>{}}})]);Z(2,(n,e)=>vn({ella:!1,look:"happy",ceyes:()=>[[0,"happy"]],L:[[["BUEN HUMOR"],.1,"y",zt,1.6,1]]}));Z(3,(n,e)=>Et({eyes:[[0,"down"],[le(e,"mirando"),"heart"]],pose:t=>{wt(t),t.pose({armL:[60,100],armR:[60,100],head:8})},L:[[["MENOS T\xDA"],.1,"w",st,.9],[["TODA LA MA\xD1ANA MIRANDO"],"llevas","p",st,1.6,1]]}));Z(4,(n,e)=>Mt({A:[Cr(An,0,.2,{eyes:[[0,"happy"]]})],cam:Kt(0,.2,2.4,1.3),L:[[["TU CRUSH \u2665"],.05,"p",st,1,1]],x:t=>{rn(t,[0],.25);let i=wr(t,8,"#FFB2E0");return s=>i(s,[0,1.5,.5,.6])}}));Z(5,(n,e)=>{let t=le(e,"levanta"),i=le(e,"camina");return Mt({A:[An({x:1.9,z:-.3,eyes:[[0,"look"]],move:s=>[1.9-yn(i,n+.5,s)*.6,s<t?-.55:0,-.3+yn(i,n+.5,s)*.4],pose:(s,o)=>o<t?wt(s):o<i?s.pose({armL:[12,8],armR:[70,60],head:10}):s.walk(o*1.4)})],cam:[[1.4,1.6,3.4],[1.8,1.2,-.3],[1.4,1.55,3],[1.6,1.2,-.2]],L:[[["SE LEVANTA"],"levanta","w",[1.8,2.25,-.3],.9],[["EMPIEZA A CAMINAR"],"caminar","p",[1.8,2.25,-.3],1.4,1]],x:s=>(rn(s,[1.9],-.3),()=>{})})});Z(6,(n,e)=>Et({eyes:[[0,"wide"]],L:[[["HACIA TU MESA"],.05,"r",st,1.2,1]],lookFn:t=>({...dt.dia,bloom:.25,vig:.55+yn(0,n,t)*.25})}));Z(7,(n,e)=>Mt({A:[An({x:0,z:.5,eyes:[[0,"down"]],pose:t=>t.pose({armL:[55,70],armR:[55,70]})})],cam:[[0,1.55,3.4],[0,1.3,.5],[0,1.52,3.1],[0,1.3,.5]],L:[[["PAPEL ROJO"],"rojo","r",[.75,1.95,.55],.7],[["MUY MAL ENVUELTO"],"mal","w",[.75,1.95,.55],1,1]],x:(t,i)=>{let s=Xt(t,.34);return()=>{let o=an(i[0]);s.position.set(0,o.y-.16,o.z+.12)}}}));Z(8,(n,e)=>vn({ex:.85,ez:.5,pe:t=>t.pose({armL:[55,70],armR:[55,70]}),ey:[[0,"wide"]],ceyes:()=>[[0,"wide"]],L:[[["30 PERSONAS"],"treinta","w",zt,1.6],[["SILENCIO"],"callan","r",zt,1.3,1]],x:(t,i)=>{let s=Xt(t,.34);return()=>{let o=an(i[i.length-1]);s.position.set(o.x-.1,o.y-.16,o.z+.12)}}}));Z(9,(n,e)=>us({eyes:[[0,"look"],[.8,"happy"]],pose:t=>t.pose({armL:[80,60],armR:[80,60]}),H:[[["Esto es para ti."],"esto",[-.75,1.95,.5],1,1e9,60]],x:(t,i)=>{let s=Xt(t,.34),o=zi(i[0]);return()=>{o(.5);let r=an(i[0]);s.position.set(0,r.y-.16,r.z+.14)}}}));Z(10,(n,e)=>vn({ey:[[0,"wide"]],ceyes:()=>[[0,"happy"]],look:"happy",L:[[["DELANTE DE TODA LA CLASE"],.05,"r",zt,2.6,1]],x:t=>(Xt(t,.36).position.set(0,.93,.3),()=>{})}));Z(11,(n,e)=>Et({eyes:[[0,"wide"]],pose:(t,i)=>{wt(t),r3(t,i)},paq:!0,L:[[["NO TENGO NADA PARA ELLA"],.05,"r",st,1.8,1]],shake:t=>t<.4?.02:0,x:(t,i)=>{let s=sf(t,i[0]);return o=>s(o)}}));ai(12,["y"],[(n,e)=>vn({ey:[[0,"small"]],L:[[["30 PERSONAS MIRANDO"],"treinta","w",zt,2.2],[["P\xC1NICO"],"panico","r",zt,1.2],[["\xBFPOR QU\xC9 ESO?"],"descubrir","p",zt,1.6,1]],x:t=>(Xt(t,.36).position.set(0,.93,.3),()=>{})}),(n,e)=>({amb:"patioN",ambo:{otono:!0},A:[],cam:[[0,1.5,3.8],[0,1,-.6],[0,1.45,3.4],[0,1,-.6]],look:ml,L:[[["ALGO QUE PAS\xD3 HACE MESES"],"meses","p",[0,1.8,-.6],2.2,1]]})]);Z(13,(n,e)=>{let t=le(e,"suscribete"),i=le(e,"porque");return Mt({A:[Vn({x:-.55,z:.4,eyes:[[0,"happy"]],pose:(s,o)=>o>t?pl(s,o):ls(s,o)}),An({x:.55,z:.4,eyes:[[0,"happy"]],pose:(s,o)=>o>t+.4?pl(s,o+1):s.pose()})],cam:[[0,1.65,5],[0,1.38,.4],[0,1.6,4.6],[0,1.38,.4]],x:(s,o)=>{ad(o[0],"#E8344A"),ad(o[1],"#E8344A");let r=id(1.3);s.add(r),r.position.set(0,2.35,.6);let a=br(s,["\xBFY SI\u2026?"],1,[0,2.35,.4]),l=gl(s,["EL REGALO M\xC1S RARO\u2026 EL MEJOR"],2.6,[0,2.35,.4]);return(c,h)=>{je(a,c,.05,t-.2,h),je(r,c,t-.1,i-.1,h),je(l,c,i,1e9,h)}}})});Z(14,(n,e)=>Et({eyes:[[0,"flat"]],paq:!0,L:[[["VAMOS ALL\xC1"],.05,"y",st,1,1]]}));Us(15,1,"EL PAQUETE","aulaN",{},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]]);Z(16,(n,e)=>Et({eyes:[[0,"down"]],pose:vl,L:[[["PESA POCO"],"pesa","w",st,.9],[["BLANDITO"],"blandito","y",st,.9,1]],x:(t,i)=>{let s=Xt(t,.36);return o=>{let r=an(i[0]);s.position.set(0,r.y-.2,r.z+.12),s.scale.y=1-Math.abs(Math.sin(o*6))*.06*(o>le(e,"blandito")?1:0)}}}));Z(17,(n,e)=>Mt({cam:[[.1,1.25,1.2],[0,.95,.3],[.05,1.22,1.05],[0,.95,.3]],look:{...dt.dia,bloom:.15},L:[[["ARRUGADO"],"arrugado","w",[0,1.25,.3],.55],[["DEMASIADO CELO"],"celo","r",[0,1.25,.3],.75],[["M\xC1S CELO TODAV\xCDA"],"todavia","r",[0,1.25,.3],.8,1]],x:t=>{rn(t,[0],.25);let i=Xt(t,.45);return i.position.set(0,.95,.3),s=>{i.rotation.y=Math.sin(s*.8)*.3}}}));Z(18,(n,e)=>Mt({A:[Cr(t=>rf(fn,"#E8344A")(3,t),0,-.2,{eyes:[[0,"happy"]],pose:(t,i)=>{wt(t),s3(t,i)}})],cam:Kt(0,-.2,2.6,1.3),H:[[["\xA1UUUUUH!"],.1,[.7,1.85,-.2],1,1e9,80]],x:t=>(rn(t,[0],-.15),()=>{})}));Z(19,(n,e)=>Mt({A:[Cr(of,0,-.2,{eyes:[[0,"smug"],[le(e,"cejas"),"look"],[le(e,"cejas")+.3,"smug"],[le(e,"cejas")+.6,"look"],[le(e,"cejas")+.9,"smug"]]})],cam:Kt(0,-.2,2.6,1.3),L:[[["TU MEJOR AMIGO"],.05,"w",[0,2,-.2],1.2],[["\xD73"],"tres","y",[0,2,-.2],.5,1]],x:t=>(rn(t,[0],-.15),()=>{})}));ai(20,["pero"],[(n,e)=>Mt({A:[yl({x:0,z:.2,eyes:[[0,"down"]],pose:d3})],cam:Kt(0,.2,3),L:[[["NO VE NADA"],"nada","w",pn(),1,1]],x:t=>(Bs(t,0,.5,.8,1.4,.6,"#8E6242"),()=>{})}),(n,e)=>vn({profe:!0,pre:[[0,"look"]],ceyes:()=>[[0,"look"]],L:[[["TODOS MIRANDO"],"todos","r",zt,1.7,1]],x:t=>{Xt(t,.36).position.set(0,.93,.3);let s=[[-1.9,1.7,-.3],[1.9,1.7,-.3],[-1.9,1.7,-1.6],[0,1.7,-1.6],[1.9,1.7,-1.6]].map(o=>jy(t,.32,[o[0],o[1]+.45,o[2]]));return(o,r)=>s.forEach((a,l)=>je(a,o,le(e,"todos")+l*.1,1e9,r))}})]);Z(21,(n,e)=>Os({ey:[[0,"down"]],ee:[[0,"look"],[le(e,"ella"),"happy"]],py:vl,L:[[["T\xDA: EL PAQUETE"],.05,"w",[.35,2.25,.3],1.4],[["ELLA: A TI"],"ella","p",[.35,2.25,.3],1.2,1]]}));Z(22,(n,e)=>us({eyes:[[0,"down"]],pose:Ho,H:[[["No hace falta","que lo abras ahora."],.05,[-.75,1.95,.5],1.1,1e9,54]],x:(t,i)=>{let s=zi(i[0]);return()=>s(.5)}}));Z(23,(n,e)=>vn({ceyes:()=>[[0,"happy"]],ey:[[0,"wide"]],cam:[[0,2.2,6],[0,1.2,-.6],[0,2,5],[0,1.2,-.6]],L:[[["\xA1QUE LO ABRA!"],"que","r",zt,1.8],[["\xA1QUE LO ABRA!"],le(e,"que",1.6),"y",zt,2.1],[["\xA1QUE LO ABRA!"],le(e,"que",2.6),"r",zt,2.5,1]],shake:t=>t>1?.012:0,x:t=>(Xt(t,.36).position.set(0,.93,.3),()=>{})}));Z(24,(n,e)=>Et({eyes:[[0,"flat"]],paq:!0,L:[[["SIN ESCAPATORIA"],.05,"r",st,1.4,1]],lookFn:t=>({...dt.dia,bloom:.25,vig:.7})}));Z(25,(n,e)=>Et({eyes:[[0,"wide"]],pose:vl,L:[[["MANOS SUDANDO"],"manos","b",st,1.3,1]],x:(t,i)=>{let s=Xt(t,.36),o=c3(t,[.55,1.75,.3],.3,160),r=sf(t,i[0]);return(a,l)=>{let c=an(i[0]);s.position.set(0,c.y-.2,c.z+.12),o(a,l,.1),r(a)}}}));Z(26,(n,e)=>Et({eyes:[[0,"look"]],pose:t=>{wt(t),Ni(t)},paq:!0,L:[[["LO QUE PUEDE SALIR MAL"],"lista","w",st,1.8,1]]}));Z(27,(n,e)=>Et({eyes:[[0,"small"]],pose:t=>{wt(t),Ni(t)},paq:!0,P:[[["\xBFVERGONZOSO?"],"vergonzoso",[-.75,1.65,.2],.8],[["\xBFUNA BROMA?"],"broma",[.8,1.65,.2],.8],[["\xBFCARA RARA?"],"cara",[0,1.9,.2],.8]]}));Z(28,(n,e)=>Et({eyes:[[0,"look"],[le(e,"emocionas"),"heart"]],paq:!0,P:[[["\xBFDE AMIGOS?"],"amigos",[-.75,1.8,.2],.8],[["\xBFTE EMOCIONAS DEMASIADO?"],"emocionas",[.55,1.9,.2],1.2]]}));Z(29,(n,e)=>vn({ey:[[0,"flat"],[le(e,"cara"),"smug"],[le(e,"cara")+.5,"sad"],[le(e,"cara")+1,"wide"]],L:[[["30 PERSONAS"],.05,"w",zt,1.6],[["1 PAQUETE"],"paquete","y",zt,1.4],[["\xBFQU\xC9 CARA PONGO?"],"cara","p",zt,2,1]],x:t=>(Xt(t,.36).position.set(0,.93,.3),()=>{})}));Z(30,(n,e)=>Mt({cam:[[.1,1.25,1.2],[0,.95,.3],[.05,1.22,1.05],[0,.95,.3]],look:{...dt.dia,bloom:.15},L:[[["SE FIJA EN EL PAPEL"],"papel","y",[0,1.25,.3],.9,1]],x:t=>{rn(t,[0],.25),Xt(t,.45).position.set(0,.95,.3);let s=S3(t);return o=>{s.position.set(Math.sin(o*1.2)*.15,1.05,.55)}}}));Us(31,2,"EL PAPEL ARRUGADO","aulaN",{},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]]);ai(32,["se"],[(n,e)=>Mt({cam:[[.1,1.25,1.2],[0,.95,.3],[.05,1.22,1.05],[0,.95,.3]],look:{...dt.dia,bloom:.15},L:[[["FATAL ENVUELTO"],.05,"r",[0,1.25,.3],.8,1]],x:t=>(rn(t,[0],.25),Xt(t,.45).position.set(0,.95,.3),()=>{})}),(n,e)=>({...hd,A:[Bo(An,-.2,.3,{y:.2,eyes:[[0,"down"]],pose:(t,i)=>{wt(t),t.pose({armL:[70+Math.sin(i*12)*8,70],armR:[70+Math.cos(i*11)*8,70],head:10})}})],cam:[[0,1.5,3.2],[0,1.1,.3],[0,1.45,2.9],[0,1.1,.3]],look:{...dt.noche,bloom:.25},L:[[["ELLA, SOLA"],"sola","p",[0,2,.3],.9],[["ANOCHE"],"anoche","w",[0,2,.3],.8],[["CON PRISA"],"prisa","r",[0,2,.3],.9,1]],x:(t,i)=>{let s=Xt(t,.34),o=a3(t,"23:58",.5,[1,1.6,.3]);return(r,a)=>{let l=an(i[0]);s.position.set(l.x+.05,l.y,l.z+.12),je(o,r,le(e,"anoche"),1e9,a)}}})]);Z(33,(n,e)=>Et({eyes:[[0,"look"],[le(e,"ilusion"),"happy"]],paq:!0,L:[[["TE HACE ILUSI\xD3N"],"ilusion","p",st,1.3,1]],x:t=>{let i=wr(t,8,"#FFE9A8");return s=>i(s,[0,1.4,.5,.5],s>le(e,"ilusion")?1:0)}}));Z(34,(n,e)=>Et({eyes:[[0,"look"]],pose:t=>{wt(t),Ni(t)},paq:!0,L:[[["TIENE EXPLICACI\xD3N"],.05,"y",st,1.4,1]]}));var Wn=(n={})=>({amb:"estudio",look:dt.dia,...n}),hf=n=>{Bs(n,0,.1,.8,2.4,.9,"#F4F0E4");let e=Mr(n,"#4A86C7",.42);e.position.set(-.6,.84,.1);let t=Xt(n,.42);return t.position.set(.6,1,.1),[e,t]};Z(35,(n,e)=>Wn({A:[Io({x:-1.4,z:.4,eyes:[[0,"look"]],pose:ls})],cam:[[0,1.7,4.6],[0,1.3,.1],[0,1.65,4.2],[0,1.3,.1]],L:[[["UNIVERSIDAD DE NEVADA"],"nevada","w",[0,2.2,.1],2],[["EL PAPEL DE REGALO"],"papel","y",[0,2.2,.1],1.8,1]],x:t=>(hf(t),()=>{})}));Z(36,(n,e)=>Wn({cam:[[0,1.5,3.2],[0,1,.1],[0,1.48,2.9],[0,1,.1]],L:[[["BIEN ENVUELTO"],"bien","b",[-.6,1.6,.1],.9],[["ARRUGADO"],"arrugado","r",[.6,1.6,.1],.8,1]],x:t=>{let[i,s]=hf(t);return o=>{i.rotation.y=o*.3,s.rotation.y=-o*.3}}}));Z(37,(n,e)=>Wn({A:[Io({x:0,z:.4,eyes:[[0,"wide"]],pose:t=>t.pose({armL:[12,8],armR:[150,20]})})],cam:Kt(0,.4,3),L:[[["ALGO CURIOSO"],.05,"p",pn(0,.4),1.2,1]]}));Z(38,(n,e)=>Wn({A:[fn(1,{x:-.6,z:.4,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[55,70],armR:[55,70]})}),fn(4,{x:.6,z:.4,eyes:[[0,"happy"]]})],cam:[[0,1.6,4.2],[0,1.35,.4],[0,1.58,3.8],[0,1.35,.4]],L:[[["DE UN AMIGO"],"amigo","w",[0,2.15,.4],1.1],[["MAL ENVUELTO: \xA1M\xC1S!"],"mal","y",[0,2.15,.4],1.8,1]],x:(t,i)=>{let s=Xt(t,.3);return()=>{let o=an(i[0]);s.position.set(o.x,o.y+.05,o.z+.12)}}}));Z(39,(n,e)=>Wn({cam:[[0,1.6,3.6],[0,1.4,.1],[0,1.58,3.3],[0,1.4,.1]],L:[[["ENVOLTORIO PERFECTO"],.05,"b",[0,2.2,.1],1.8],[["EXPECTATIVAS \u2191"],"expectativas","y",[0,2.2,.1],1.4],[["DECEPCI\xD3N"],"decepcione","r",[0,2.2,.1],1.1,1]],x:t=>{Bs(t,0,.1,.8,2,.9,"#F4F0E4");let i=Mr(t,"#4A86C7",.5);i.position.set(0,.84,.1);let s=wr(t,10,"#FFE9A8");return o=>{s(o,[0,1.3,.4,.4],o>le(e,"expectativas")&&o<le(e,"decepcione")?1:0),i.position.y=.84+yn(le(e,"expectativas"),le(e,"expectativas")+.6,o)*.25*(1-yn(le(e,"decepcione"),le(e,"decepcione")+.4,o))}}}));Z(40,(n,e)=>Wn({cam:[[0,1.6,3.6],[0,1.4,.1],[0,1.58,3.3],[0,1.4,.1]],L:[[["PAPEL ARRUGADO"],.05,"r",[0,2.2,.1],1.5],[["EXPECTATIVAS \u2193"],"baja","w",[0,2.2,.1],1.4],[["\xA1TE PARECE MEJOR!"],"mejor","y",[0,2.2,.1],1.6,1]],x:t=>{Bs(t,0,.1,.8,2,.9,"#F4F0E4"),Xt(t,.5).position.set(0,1,.1);let s=wr(t,10,"#FFE9A8");return o=>s(o,[0,1.3,.4,.5],o>le(e,"mejor")?1:0)}}));Z(41,(n,e)=>Os({ey:[[0,"happy"]],ee:[[0,"small"]],L:[[["JUEGA A SU FAVOR"],"favor","y",[.35,2.25,.3],1.5,1]]}));Z(42,(n,e)=>Et({eyes:[[0,"look"],[le(e,"problema"),"wide"]],paq:!0,L:[[["UN PROBLEMA M\xC1S GRANDE"],"problema","r",st,1.8,1]],lookFn:t=>({...dt.dia,bloom:.25,vig:.55+yn(le(e,"problema"),n,t)*.25})}));var _l=(n,e)=>{rn(n,[0],.25);let t=S(.5,.35,.2,_("#2F5A9A"),0,.98,.05);return n.add(t),e.map((s,o)=>gl(n,[s],.55,[-.55+o*.55,1.3,.35]))};Us(43,3,"T\xDA NO TIENES NADA","aulaN",{},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]]);Z(44,(n,e)=>Mt({cam:[[0,1.45,1.9],[0,1.1,.2],[0,1.42,1.7],[0,1.1,.2]],look:{...dt.dia,bloom:.15},x:t=>{let i=_l(t,["ESTUCHE","MATES","\xBD BOCADILLO"]),s=[le(e,"estuche"),le(e,"libro"),le(e,"medio")];return(o,r)=>i.forEach((a,l)=>je(a,o,s[l],1e9,r))}}));Z(45,(n,e)=>Mt({cam:[[0,1.45,1.9],[0,1.1,.2],[0,1.42,1.7],[0,1.1,.2]],look:{...dt.dia,bloom:.15},L:[[["NI UN REGALO"],.05,"r",[0,1.6,.35],.9,1]],x:t=>(_l(t,[]),()=>{})}));Z(46,(n,e)=>Os({ey:[[0,"sad"]],ee:[[0,"happy"]],L:[[["ELLA: ALGO"],.05,"p",[.35,2.25,.3],1.1],[["T\xDA: NADA"],"tu","r",[.35,2.25,.3],1,1]]}));Z(47,(n,e)=>Et({eyes:[[0,"sad"]],paq:!0,L:[[["FATAL"],"fatal","r",st,.7],[["UNA DEUDA"],"deuda","w",st,.9,1]],x:t=>{let i=ue(Ns("-1"),.5,.27);return i.position.set(.7,1.6,.3),t.add(i),(s,o)=>je(i,s,le(e,"deuda"),1e9,o)}}));Z(48,(n,e)=>Et({eyes:[[0,"look"]],pose:t=>{wt(t),Ni(t)},paq:!0,L:[[["NO ES CASUALIDAD"],.05,"y",st,1.4,1]]}));var cs=(n={})=>({amb:"estudio",look:dt.dia,...n,x:(e,t,i)=>{let s=["#E8667F","#F2C14E","#5FB04A"].map((r,a)=>{let l=ue(T3(r),1,.75);return l.position.set(-1.6+a*1.6,2.2,-3.3),e.add(l),l}),o=n.x?n.x(e,t,i):null;return(r,a)=>{o&&o(r,a)}}}),Sr=(n={})=>hs({outfit:"azul",hair:"afro",hairc:"#3A2A1A",glow:0,tint:"#E8C8A8",...n}),Lo=(n={})=>fn(4,n);Z(49,(n,e)=>cs({A:[Io({x:0,z:.3,eyes:[[0,"look"]],pose:ls})],cam:Kt(0,.3,3.2),L:[[["DENNIS REGAN \xB7 1971"],"dennis","w",pn(0,.3),1.7],[["UN EXPERIMENTO SENCILLO"],"experimento","y",pn(0,.3),2,1]]}));ai(50,["pero"],[(n,e)=>cs({A:[Lo({x:-.4,z:.3,eyes:[[0,"look"]],pose:Ni})],cam:[[0,1.8,4.6],[0,1.6,-.5],[0,1.75,4.2],[0,1.6,-.5]],L:[[["UN ESTUDIO SOBRE ARTE"],"arte","w",[0,2.9,-2.8],2,1]]}),(n,e)=>cs({A:[Lo({x:-.6,z:.3,eyes:[[0,"look"]]}),Sr({x:.6,z:.3,eyes:[[0,"smug"]]})],cam:[[0,1.6,4.2],[0,1.35,.3],[0,1.58,3.8],[0,1.35,.3]],L:[[["JOE: UN ACTOR"],"joe","p",[.6,2.3,.3],1.2,1]]})]);ai(51,["y"],[(n,e)=>cs({A:[Lo({x:-.6,z:.3}),Sr({x:.6,z:.3,...cd(.6,3.5,.3,.3,.2,2.2)})],cam:[[0,1.6,4.2],[0,1.35,.3],[0,1.58,3.8],[0,1.35,.3]],L:[[["EL DESCANSO"],.05,"w",[0,2.3,.3],1.2,1]]}),(n,e)=>cs({A:[Lo({x:-.5,z:.3,eyes:[[0,"look"],[le(e,"otro"),"happy"]],pose:(t,i)=>i>le(e,"otro")?t.pose({armL:[12,8],armR:[60,50]}):t.pose()}),Sr({x:.5,z:.3,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[60,50],armR:[90,20]})})],cam:[[0,1.55,3.6],[0,1.3,.3],[0,1.52,3.3],[0,1.3,.3]],L:[[["2 REFRESCOS"],.05,"y",[0,2.25,.3],1],[["UN REGALO PEQUE\xD1O"],"regalo","p",[0,2.25,.3],1.5,1]],x:(t,i)=>{let s=Vu(t),o=Vu(t);return r=>{let a=an(i[1]);s.position.set(a.x,a.y+.08,a.z+.1),i[1].arms.L.hand.getWorldPosition(a);let l=le(e,"otro");if(r>l){let c=an(i[0]);o.position.set(c.x,c.y+.08,c.z+.1)}else o.position.set(a.x,a.y+.08,a.z+.1)}}})]);Z(52,(n,e)=>cs({A:[Lo({x:-.5,z:.3,eyes:[[0,"look"]]}),Sr({x:.5,z:.3,eyes:[[0,"happy"]],pose:ls})],cam:[[0,1.55,3.6],[0,1.3,.3],[0,1.52,3.3],[0,1.3,.3]],H:[[["\xBFMe compras boletos?"],"favor",[1.1,2.05,.3],1.1,1e9,52]],x:t=>{let i=[0,1,2].map(s=>{let o=ue(_3(),.4,.2);return o.position.set(-.1+s*.12,1.75-s*.1,.5+s*.01),o.rotation.z=(s-1)*.15,o.renderOrder=6,t.add(o),o});return(s,o)=>i.forEach((r,a)=>je(r,s,le(e,"boletos")+a*.15,1e9))}}));Z(53,(n,e)=>cs({cam:[[0,1.7,3.6],[0,1.6,.2],[0,1.68,3.3],[0,1.6,.2]],look:{...dt.dia,bloom:.06,exposure:.92},x:t=>{let i=Ku(t,[["SIN REFRESCO",.4,"#8A90A0"],["CON REFRESCO",.8,"#C9361F"]],1.8,[0,1.6,.2],{title:"BOLETOS COMPRADOS"}),s=Ei(t,["EL DOBLE"],.9,[0,2.45,.2],Ju);return(o,r)=>{je(i,o,.05,1e9,r),je(s,o,le(e,"doble"),1e9,r)}}}));Z(54,(n,e)=>cs({A:[Lo({x:-.5,z:.3,eyes:[[0,"flat"]],pose:i3}),Sr({x:.5,z:.3,eyes:[[0,"smug"]]})],cam:[[0,1.55,3.6],[0,1.3,.3],[0,1.52,3.3],[0,1.3,.3]],P:[[['"QU\xC9 PESADO ES JOE"'],"joe",[-1,2,.3],1.1]]}));Z(55,(n,e)=>Mt({cam:[[0,1.6,3.4],[0,1.6,.2],[0,1.6,3.1],[0,1.6,.2]],x:t=>{let i=br(t,["RECIBIR"],1.1,[-.9,1.6,.2]),s=El(t,"\u21C4",.55,[0,1.6,.25],"#F2C14E"),o=Ei(t,["DEVOLVER"],1.2,[.95,1.6,.2]),r=gl(t,["UNA REGLA MUY FUERTE"],2,[0,2.25,.2]);return(a,l)=>{je(i,a,le(e,"da"),1e9,l),je(s,a,le(e,"necesidad"),1e9,l),je(o,a,le(e,"devolverlo")-.1,1e9,l),je(r,a,le(e,"reglas"),1e9,l)}}}));Z(56,(n,e)=>Et({eyes:[[0,"sad"]],paq:!0,L:[[["N\xDAMEROS ROJOS"],"rojos","r",st,1.3,1]],lookFn:t=>({...dt.dia,bloom:.25,vig:.7}),x:t=>{let i=ue(Ns("-1"),.45,.24);return i.position.set(.75,1.55,.3),t.add(i),(s,o)=>je(i,s,le(e,"numeros"),1e9,o)}}));Z(57,(n,e)=>vn({ee:[[0,"look"]],pe:t=>t.pose({armL:[22,42],armR:[22,42]}),L:[[["ELLA ESPERA"],.05,"p",zt,1.4],[["LA CLASE ESPERA"],"clase","w",zt,1.7,1]],x:t=>{Xt(t,.36).position.set(0,.93,.3);let s=Qy(t,[3.6,2.6,-3.3]);return()=>{}}}));Z(58,(n,e)=>Et({eyes:[[0,"angry"]],pose:vl,L:[[["HAY QUE ABRIRLO"],"abrirlo","y",st,1.3,1]],x:(t,i)=>{let s=Xt(t,.36);return()=>{let o=an(i[0]);s.position.set(0,o.y+.05,o.z+.12)}}}));Us(59,4,"LO ABRES","aulaN",{},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]]);Z(60,(n,e)=>Mt({cam:[[.1,1.25,1.2],[0,.95,.3],[.05,1.22,1.05],[0,.95,.3]],look:{...dt.dia,bloom:.15},L:[[["DESPACIO\u2026"],"despacio","w",[0,1.25,.3],.6],[["MUY DESPACIO\u2026"],"muy","y",[0,1.25,.3],.75,1]],x:t=>{rn(t,[0],.25),Xt(t,.45).position.set(0,.95,.3);let s=S(.2,.004,.06,_("#C9361F"),.1,1.08,.3,!1);return t.add(s),o=>{s.rotation.z=yn(0,n,o)*1.2,s.position.y=1.08+yn(0,n,o)*.1}}}));Z(61,(n,e)=>vn({ceyes:()=>[[0,"wide"]],ey:[[0,"wide"]],cam:[[0,1.8,4.2],[0,1.2,-.3],[0,1.7,3.6],[0,1.2,-.3]],L:[[["DENTRO HAY\u2026"],.05,"p",[0,2.3,-.3],1.2,1]],x:t=>(Xt(t,.36).position.set(0,.93,.3),()=>{})}));Z(62,(n,e)=>Mt({cam:[[.1,1.35,1.6],[0,1.15,.3],[.05,1.32,1.4],[0,1.15,.3]],look:{...dt.dia,bloom:.15},L:[[["UNA BUFANDA"],.05,"y",[0,1.6,.35],.8],[["VERDE Y ROJA"],"verde","w",[0,1.6,.35],.8],[["HECHA A MANO"],"mano","p",[0,1.6,.35],.8,1]],x:t=>{rn(t,[0],.25);let i=Ds(t,1);return i.position.set(0,1.15,.33),s=>{i.position.y=1.15+yn(0,.8,s)*.05}}}));Z(63,(n,e)=>Et({eyes:[[0,"wide"]],pose:t=>{wt(t),t.pose({armL:[100,30],armR:[100,30]})},L:[[["LA M\xC1S FEA DEL MUNDO"],"fea","r",st,1.7,1]],x:t=>(Ds(t,.9).position.set(0,1,.55),()=>{})}));ai(64,["y"],[(n,e)=>Mt({cam:[[.1,1.35,1.6],[0,1.15,.3],[.05,1.32,1.4],[0,1.15,.3]],look:{...dt.dia,bloom:.15},L:[[["M\xC1S ANCHO"],"ancho","w",[-.35,1.55,.35],.6],[["AGUJEROS"],"agujeros","r",[.35,1.55,.35],.6,1]],x:t=>(rn(t,[0],.25),Ds(t,1).position.set(0,1.18,.33),()=>{})}),(n,e)=>Mt({cam:[[-.2,1.3,1.7],[-.2,1.2,.3],[-.2,1.28,1.5],[-.2,1.2,.3]],look:{...dt.dia,bloom:.15},L:[[["\xBFUN RENO?"],"reno","w",[-.2,1.43,.35],.4],[["\xBFUN PERRO?"],"perro","y",[-.2,1.43,.35],.42],[["\xBFUNA PATATA?"],"patata","r",[-.2,1.43,.35],.48,1]],x:t=>(rn(t,[0],.25),Ds(t,1).position.set(-.35,1.18,.33),()=>{})})]);Z(65,(n,e)=>vn({ceyes:t=>[[0,"look"],[le(e,"risa")+t*.35,"happy"]],ey:[[0,"flat"]],L:[[["JAJAJA"],"risa","y",[-1.9,2.2,-.3],.8],[["JAJAJA"],"otro","y",[1.9,2.2,-1.6],.8,1],[["MEDIA CLASE"],"media","r",zt,1.4,1]],x:t=>(Ds(t,.7).position.set(0,.9,.3),()=>{})}));Z(66,(n,e)=>Os({paq:!1,ey:[[0,"down"],[le(e,"miras",1.2),"look"]],ee:[[0,"down"]],L:[[["LA MIRAS A ELLA"],"ella","w",[.35,2.25,.3],1.4,1]],x:t=>(Ds(t,.7).position.set(0,.9,.3),()=>{})}));Z(67,(n,e)=>us({eyes:[[0,"down"]],pose:Ho,L:[[["MUY ROJA"],"roja","r",[0,2.35,.5],.9,1]],x:(t,i)=>{let s=zi(i[0]);return o=>s(Math.min(1,.4+o*.3))}}));Z(68,(n,e)=>us({eyes:[[0,"down"],[le(e,"tres"),"look"]],pose:Ho,H:[[["La he hecho yo."],.05,[-.75,1.95,.5],.9,le(e,"primera")-.1,60],[["Es la primera vez."],"primera",[-.75,1.95,.5],1,le(e,"costado")-.1,56],[["Me ha costado","3 semanas."],"costado",[-.75,1.95,.5],1,1e9,56]],x:(t,i)=>{let s=zi(i[0]);return()=>s(.9)}}));Z(69,(n,e)=>vn({ceyes:()=>[[0,"sad"]],ey:[[0,"look"]],ee:[[0,"down"]],L:[[["SILENCIO"],.05,"w",zt,1.2,1]],lookFn:t=>({...dt.dia,bloom:.25,vig:.7}),x:t=>(Ds(t,.7).position.set(0,.9,.3),()=>{})}));Z(70,(n,e)=>{let t=le(e,"pones");return Et({eyes:[[0,"look"],[t,"shut"]],pose:(i,s)=>{wt(i),s>t&&Ht(i),i.pose({armL:s>t-.3&&s<t+.5?[150,60]:[12,8],armR:s>t-.3&&s<t+.5?[150,60]:[12,8]})},L:[[["TE LA PONES"],"pones","y",st,1.1,1]]})});Z(71,(n,e)=>vn({ceyes:()=>[[0,"wide"]],ey:[[0,"happy"]],py:t=>{wt(t),Ht(t)},L:[[["DELANTE DE TODOS"],.05,"r",zt,1.9,1]]}));Z(72,(n,e)=>Et({eyes:[[0,"look"],[le(e,"huele"),"happy"]],pose:t=>{wt(t),Ht(t)},L:[[["3 VUELTAS"],"tres","w",st,.9],[["PICA"],"pica","r",st,.6],[["HUELE A GALLETAS"],"huele","y",st,1.4,1]]}));Z(73,(n,e)=>vn({ceyes:()=>[[0,"smug"]],ey:[[0,"flat"]],py:t=>{wt(t),Ht(t)},L:[[["TE QUEDA FATAL"],.05,"r",zt,1.7,1]]}));Z(74,(n,e)=>Et({eyes:[[0,"smug"]],pose:t=>{wt(t),Ht(t),t.pose({armL:[8,6],armR:[8,6],head:-12})},H:[[["Es la mejor bufanda","que me han regalado nunca."],"es",[.6,1.85,.2],1.25,1e9,50]]}));Z(75,(n,e)=>Et({eyes:[[0,"happy"]],pose:t=>{wt(t),Ht(t)},L:[[["NO EST\xC1S MINTIENDO"],"mintiendo","p",st,1.6,1]],x:t=>{let i=Rr(t,.25);return i.position.set(.55,1.6,.3),(s,o)=>je(i,s,le(e,"mintiendo"),1e9,o)}}));Z(76,(n,e)=>vn({ceyes:t=>[[0,"look"],[le(e,"aplaudir")+t*.4,"happy"]],ey:[[0,"wide"]],py:t=>{wt(t),Ht(t)},L:[[["CLAP"],"aplaudir","y",[0,2.3,-1.6],.7,1],[["CLAP CLAP"],"otro","y",[-1.9,2.3,-.3],.9,1],[["CLAP CLAP CLAP"],le(e,"otro",le(e,"otro")+.2),"y",[1.9,2.3,-.3],1.1,1]]}));Z(77,(n,e)=>Mt({A:[yl({x:0,z:.2,eyes:[[0,"happy"]],pose:Iy})],cam:Kt(0,.2,3),L:[[["HASTA LA PROFE"],.05,"p",pn(),1.3,1]]}));Us(78,5,"LO QUE VALE UN REGALO","aulaN",{},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]]);Z(79,(n,e)=>Mt({A:[Al({eyes:[[0,"look"]],pose:t=>{wt(t),Ht(t)}}),of({x:-.75,z:.45,eyes:[[0,"smug"]],pose:Zy})],cam:[[-.35,1.5,3.6],[-.35,1.22,.3],[-.35,1.48,3.2],[-.35,1.22,.3]],H:[[["T\xEDo, eso no le ha costado","ni cinco euros."],"tio",[-1.2,1.85,.4],1.3,1e9,48]],x:t=>(rn(t,[0],.25),()=>{})}));Z(80,(n,e)=>Et({eyes:[[0,"small"]],pose:t=>{wt(t),Ht(t),Ni(t)},P:[[["\xBFIMPORTA?"],"importa",[.7,1.85,.2],.7]],x:t=>{let i=ue(Ns("5 \u20AC"),.45,.24);return i.position.set(-.75,1.6,.3),t.add(i),(s,o)=>je(i,s,.1,1e9,o)}}));Z(81,(n,e)=>Wn({A:[Io({x:-.6,z:.3,eyes:[[0,"look"]]}),Io({x:.6,z:.3,hair:"long",hairc:"#4A2A1A",lash:!0,glasses:!1,eyes:[[0,"look"]]})],cam:[[0,1.65,4.4],[0,1.4,.3],[0,1.6,4],[0,1.4,.3]],L:[[["STANFORD Y COLUMBIA"],"stanford","w",[0,2.2,.3],1.9],[["FLYNN Y ADAMS"],"flynn","y",[0,2.2,.3],1.5,1]]}));var Xu=(n,e,t=1)=>{let i=new ie,s=new D(new Ot(.12*t,.025*t,12,32),_("#E8C24A",{metalness:.9,roughness:.2}));i.add(s);let o=new D(new Na(.05*t),new pe({color:"#DFF4FF",metalness:.2,roughness:.05,emissive:"#9AD8FF",emissiveIntensity:.5}));return o.position.y=.15*t,i.add(o),i.position.set(...e),n.add(i),i};ai(82,["y"],[(n,e)=>Wn({A:[fn(1,{x:-.5,z:.3,eyes:[[0,"heart"]]}),fn(5,{x:.5,z:.3,eyes:[[0,"heart"]]})],cam:[[0,1.6,4.2],[0,1.35,.3],[0,1.58,3.8],[0,1.35,.3]],L:[[["\xBFCU\xC1NTO COST\xD3 EL ANILLO?"],"anillo","w",[0,2.2,.3],2.2,1]],x:t=>{let i=Xu(t,[0,1.85,.4],1.3);return s=>{i.rotation.y=s*1.5}}}),(n,e)=>Wn({A:[fn(5,{x:0,z:.3,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[12,8],armR:[90,70]})})],cam:Kt(0,.3,3),L:[[["\xBFCU\xC1NTO LO APRECIABAN?"],"apreciaban","p",pn(0,.3),2,1]],x:(t,i)=>{let s=Xu(t,[0,0,0],.9);return o=>{let r=an(i[0]);s.position.set(r.x,r.y+.15,r.z+.1),s.rotation.y=o}}})]);Z(83,(n,e)=>Wn({A:[fn(1,{x:0,z:.3,eyes:[[0,"smug"]],pose:$u})],cam:Kt(0,.3,3),P:[[["M\xC1S CARO = M\xC1S ILUSI\xD3N"],"caro",[-.85,2,.3],1.3]],x:t=>{let i=ue(Ns("9.999 \u20AC"),.55,.29);return i.position.set(.8,1.5,.3),t.add(i),(s,o)=>je(i,s,le(e,"caro"),1e9,o)}}));Z(84,(n,e)=>Wn({A:[fn(5,{x:0,z:.3,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[40,50],armR:[40,50]})})],cam:Kt(0,.3,3),L:[[["EL PRECIO: IGUAL"],"igual","y",pn(0,.3),1.5,1]],x:t=>{let i=ue(Ns("9.999 \u20AC"),.55,.29);i.position.set(.8,1.5,.3),t.add(i);let s=El(t,"\u2715",.5,[.8,1.5,.35],"#E8344A");return(o,r)=>je(s,o,le(e,"igual")-.3,1e9,r)}}));Z(85,(n,e)=>Wn({cam:[[0,1.4,3],[0,1.1,.1],[0,1.38,2.7],[0,1.1,.1]],L:[[["TAMBI\xC9N EN CUMPLEA\xD1OS"],"cumpleanos","w",[0,1.9,.1],1.9,1]],x:t=>(Bs(t,0,.1,.8,2,.9,"#F4F0E4"),Mr(t,"#E8667F",.4).position.set(-.5,.84,.1),Mr(t,"#5FB04A",.32).position.set(.4,.84,.2),()=>{})}));Z(86,(n,e)=>Wn({A:[fn(1,{x:-.7,z:.3,eyes:[[0,"look"]],pose:Ni}),fn(5,{x:.7,z:.3,eyes:[[0,"happy"]],pose:Ni})],cam:[[0,1.6,4.4],[0,1.4,.3],[0,1.58,4],[0,1.4,.3]],P:[[["EL PRECIO"],"precio",[-.75,2.1,.3],.8],[["EL DETALLE"],"detalle",[.75,2.1,.3],.8]],L:[[["EL QUE REGALA"],.05,"w",[-.7,1.05,.5],1],[["EL QUE RECIBE"],"recibe","p",[.7,1.05,.5],1,1]]}));Z(87,(n,e)=>Et({eyes:[[0,"look"]],pose:t=>{wt(t),Ht(t)},L:[[["NO IMPORTA"],"importa","y",st,1,1]],x:t=>{let i=ue(Ns("5 \u20AC"),.45,.24);i.position.set(-.75,1.6,.3),t.add(i);let s=El(t,"\u2715",.45,[-.75,1.6,.35],"#E8344A");return(o,r)=>{je(i,o,.05,1e9,r),je(s,o,le(e,"importa"),1e9,r)}}}));Z(88,(n,e)=>us({eyes:[[0,"down"]],pose:Ho,L:[[["3 SEMANAS"],.05,"p",[0,2.35,.5],1,1]],x:(t,i)=>{let s=zi(i[0]),o=[1,2,3].map((r,a)=>dd(t,String(r),"SEMANA",.35,[.65+a%2*.05,1.95-a*.42,.5]));return(r,a)=>{s(.7),o.forEach((l,c)=>je(l,r,.2+c*.3,1e9,a))}}}));Z(89,(n,e)=>Et({eyes:[[0,"look"],[le(e,"etiqueta"),"wide"]],pose:t=>{wt(t),Ht(t),t.pose({armL:[8,6],armR:[70,60],head:10})},L:[[["UNA ETIQUETA"],"etiqueta","y",st,1.1],[["COSIDA A MANO"],"cosida","w",st,1.2,1]],x:(t,i)=>{let s=ue(cf(["\u2026"]),.22,.11);return s.renderOrder=6,t.add(s),o=>{let r=an(i[0]);s.position.set(r.x,r.y+.08,r.z+.12),s.visible=o>le(e,"etiqueta")-.3}}}));var Oi="#4A86C7",qn=n=>{wt(n),Ht(n)},Hs=(n={})=>({amb:"patioN",ambo:{otono:!0},look:ml,...n}),df=(n,e={})=>Mt({cam:[[0,1.6,2.2],[0,1.6,.2],[0,1.6,2],[0,1.6,.2]],look:{...dt.dia,bloom:.06},blur:14,...e,x:t=>{let i=ue(cf(n),1.6,.8);return i.position.set(0,1.6,.2),i.renderOrder=6,t.add(i),(s,o)=>je(i,s,.05,1e9)}}),zs=(n={})=>({amb:"patioN",ambo:{nieve:!0},look:{...dt.dia,exposure:.95,bloom:.25},...n,x:(e,t,i)=>{let s=M3(e,500,[-6,6,0,5,-3,4]),o=n.x?n.x(e,t,i):null;return(r,a)=>{s(r),o&&o(r,a)}}});Us(90,6,"LA ETIQUETA","aulaN",{},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]]);Z(91,(n,e)=>df(["\u2026"],{L:[[["LETRA PEQUE\xD1ITA"],"pequenita","w",[0,2.15,.25],1.1,1]]}));Z(92,(n,e)=>df(["Para que no pases fr\xEDo.","Como yo en octubre."]));Z(93,(n,e)=>Et({eyes:[[0,"wide"]],pose:qn,L:[[["QUIETO"],.05,"w",st,.8]],P:[[["\xBFEN OCTUBRE?"],"octubre",[.7,1.85,.2],.9]]}));Z(94,(n,e)=>Et({eyes:[[0,"wide"]],pose:qn,L:[[["TE ACUERDAS"],"acuerdas","p",st,1.1,1]],lookFn:t=>({...dt.dia,bloom:.25+yn(.5,n,t)*.6,exposure:1+yn(.5,n,t)*.5})}));ai(95,["ella"],[(n,e)=>Hs({A:[],cam:[[0,1.8,5.4],[0,1.2,-.6],[0,1.75,4.9],[0,1.2,-.6]],L:[[["OCTUBRE"],.05,"y",[0,2.3,-.6],1.1],[["UN MARTES"],"martes","w",[0,2.3,-.6],1.1],[["UN FR\xCDO HORRIBLE"],"frio","b",[0,2.3,-.6],1.6,1]],x:t=>{let i=dd(t,"14","OCTUBRE",.5,[1.6,1.6,-.6]);return(s,o)=>je(i,s,.1,1e9,o)}}),(n,e)=>Hs({A:[Bo(An,.3,-.6,{y:0,eyes:[[0,"sad"]],pose:(t,i)=>{wt(t),tf(t,i,1),t.pose({armL:[60,100],armR:[60,100]})}})],cam:[[.3,1.6,2.9],[.3,1.3,-.6],[.3,1.58,2.6],[.3,1.3,-.6]],L:[[["TEMBLANDO"],"temblando","b",[.3,1.98,-.4],.9],[["SIN CHAQUETA"],"chaqueta","w",[.3,1.98,-.4],1,1]]})]);Z(96,(n,e)=>{let t=le(e,"quitaste"),i=le(e,"diste");return Hs({A:[Vn({x:-.6,z:-.2,eyes:[[0,"look"]],pose:(s,o)=>{o<t+.3?Ht(s,Oi):s.buf&&(s.buf.visible=!1),s.pose({armL:[12,8],armR:o>t?[80,30]:[12,8]})}}),Bo(An,.3,-.6,{y:0,eyes:[[0,"sad"],[i,"wide"]],pose:(s,o)=>{wt(s),o>i+.3&&Ht(s,Oi)}})],cam:[[-.1,1.45,3.2],[-.1,1.15,-.4],[-.1,1.42,2.9],[-.1,1.15,-.4]],L:[[["TE LA QUITASTE"],"quitaste","w",[-.1,1.95,-.4],1.3],[["Y SE LA DISTE"],"diste","p",[-.1,1.95,-.4],1.3,1]]})});Z(97,(n,e)=>Hs({A:[Vn({x:-.6,z:-.2,eyes:[[0,"happy"]],pose:ls}),Bo(An,.3,-.6,{y:0,eyes:[[0,"happy"]],pose:t=>{wt(t),Ht(t,Oi)}})],cam:[[-.1,1.45,3.2],[-.1,1.15,-.4],[-.1,1.42,2.9],[-.1,1.15,-.4]],H:[[["Toma. Ya me la devolver\xE1s."],.05,[-1.25,1.95,-.2],1.3,1e9,50]]}));Z(98,(n,e)=>Hs({A:[Bo(An,.3,-.6,{y:0,eyes:[[0,"happy"]],pose:t=>{wt(t),Ht(t,Oi)}})],cam:[[.3,1.6,2.9],[.3,1.3,-.6],[.3,1.58,2.6],[.3,1.3,-.6]],L:[[["NUNCA TE LA DEVOLVI\xD3"],"nunca","r",[.3,1.98,-.4],1.6,1]]}));Z(99,(n,e)=>Et({eyes:[[0,"look"],[le(e,"olvidado"),"flat"]],pose:qn,L:[[["NUNCA SE LA PEDISTE"],"pediste","w",st,1.6],[["SE TE OLVID\xD3"],"olvidado","r",st,1.2,1]]}));ai(100,["tu","y"],[(n,e)=>Hs({A:[Vn({x:0,z:.2,eyes:[[0,"sad"]],pose:(t,i)=>tf(t,i,.8)})],cam:Kt(0,.2,3),L:[[["CUELLO HELADO"],"helado","b",pn(),1.3,1]],x:(t,i)=>{let s=ef(t,5,"#DFF4FF");return o=>{let r=new L;i[0].head.getWorldPosition(r),s(o,[r.x,r.y-.25,r.z+.1,.15])}}}),(n,e)=>({...zu,A:[qu({x:.5,z:.2,eyes:[[0,"angry"]],pose:ls}),Vn({x:-.5,z:.2,eyes:[[0,"small"]],pose:Ho})],cam:[[0,1.55,4],[0,1.35,.2],[0,1.52,3.6],[0,1.35,.2]],look:ml,H:[[["\xBFY tu bufanda?"],.05,[1.2,2,.2],1.2,1e9,60]],L:[[["\xD73"],"tres","r",[.5,2.3,.2],.45,1]]}),(n,e)=>({...zu,A:[qu({x:.5,z:.2,eyes:[[0,"flat"]]}),Vn({x:-.5,z:.2,eyes:[[0,"look"]],pose:ls})],cam:[[0,1.55,4],[0,1.35,.2],[0,1.52,3.6],[0,1.35,.2]],look:ml,H:[[["La he perdido."],.05,[-1.2,2,.2],1.2,1e9,60]]})]);Z(101,(n,e)=>Hs({A:[Vn({x:-.6,z:-.2,eyes:[[0,"look"]],pose:t=>t.pose({armL:[12,8],armR:[80,30]})}),Bo(An,.3,-.6,{y:0,eyes:[[0,"wide"]],pose:t=>{wt(t),Ht(t,Oi)}})],cam:[[-.1,1.45,3.2],[-.1,1.15,-.4],[-.1,1.42,2.9],[-.1,1.15,-.4]],L:[[["UN GESTO PEQUE\xD1O"],"gesto","w",[-.1,1.95,-.4],1.5],[["5 SEGUNDOS"],"cinco","y",[-.1,1.95,-.4],1.1,1]]}));Z(102,(n,e)=>us({eyes:[[0,"happy"]],pose:Ho,L:[[["A ELLA NO SE LE OLVID\xD3"],"olvido","p",[0,2.35,.5],2,1]],x:(t,i)=>{let s=zi(i[0]),o=Rr(t,.3);return o.position.set(.6,1.95,.6),(r,a)=>{s(.6),je(o,r,le(e,"olvido"),1e9,a)}}}));Z(103,(n,e)=>Os({paq:!1,py:qn,ey:[[0,"look"]],ee:[[0,"down"],[le(e,"sonrie"),"happy"]],L:[[["AHORA SONR\xCDE"],"sonrie","p",[.35,2.25,.3],1.3,1]],x:(t,i)=>{let s=zi(i[1]);return()=>s(.8)}}));Z(104,(n,e)=>us({eyes:[[0,"happy"]],pose:t=>t.pose({armL:[30,40],armR:[30,40]}),H:[[["La tuya me la qued\xE9."],.05,[-.75,1.95,.5],1.1,le(e,"gustaba")-.1,54],[["Me gustaba demasiado."],"gustaba",[-.75,1.95,.5],1.1,le(e,"asi")-.1,54],[["As\xED que te he hecho otra."],"asi",[-.75,1.95,.5],1.2,1e9,52]],x:(t,i)=>{let s=zi(i[0]);return()=>s(.7)}}));Z(105,(n,e)=>vn({ceyes:()=>[[0,"heart"]],ey:[[0,"happy"]],py:qn,ee:[[0,"happy"]],L:[[["\xA1OOOOOH!"],"ooooooh","p",zt,1.6,1]],x:t=>{let i=[[-1.9,1.9,-.3],[1.9,1.9,-.3],[0,1.9,-1.6],[-1.9,1.9,-1.6],[1.9,1.9,-1.6]].map(s=>{let o=Rr(t,.25);return o.position.set(...s),o});return(s,o)=>i.forEach((r,a)=>je(r,s,le(e,"ooooooh")+a*.12,1e9,o))}}));Z(106,(n,e)=>Et({eyes:[[0,"happy"],[le(e,"problema"),"wide"]],pose:qn,L:[[["T\xDA NO TIENES NADA"],"nada","r",st,1.5,1]]}));Us(107,7,"TU REGALO","aulaN",{},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]]);Z(108,(n,e)=>Mt({cam:[[0,1.45,1.9],[0,1.1,.2],[0,1.42,1.7],[0,1.1,.2]],look:{...dt.dia,bloom:.15},x:t=>{let i=_l(t,["ESTUCHE","LIBRO","\xBD BOCADILLO"]),s=[le(e,"estuche"),le(e,"libro"),le(e,"medio")];return(o,r)=>i.forEach((a,l)=>je(a,o,s[l],1e9,r))}}));Z(109,(n,e)=>Mt({cam:[[0,1.3,1.3],[0,1,.2],[0,1.28,1.15],[0,1,.2]],look:{...dt.dia,bloom:.15},L:[[["EL BOLSILLO PEQUE\xD1O"],"bolsillo","w",[0,1.35,.3],.9,1]],x:t=>{_l(t,[]);let i=El(t,"?",.25,[0,1.15,.3],"#F2C14E");return(s,o)=>je(i,s,le(e,"encuentras"),1e9,o)}}));Z(110,(n,e)=>Mt({cam:[[0,1.3,1.2],[0,1.15,.3],[0,1.28,1.05],[0,1.15,.3]],look:{...dt.dia,bloom:.15},L:[[["UNA CHOCOLATINA"],"chocolatina","p",[0,1.4,.3],.7],[["LA DEL RECREO"],"recreo","w",[0,1.4,.3],.6,1]],x:t=>{rn(t,[0],.25);let i=ds(t,1.4);return i.position.set(0,1.12,.3),s=>{i.rotation.y=Math.sin(s)*.3}}}));Z(111,(n,e)=>Et({eyes:[[0,"look"],[le(e,"derretida"),"sad"]],pose:t=>{qn(t),t.pose({armL:[8,6],armR:[80,40]})},L:[[["DOBLADA"],"doblada","w",st,.8],[["DERRETIDA"],"derretida","r",st,.9,1]],x:(t,i)=>{let s=ds(t,1.2);return()=>{let o=an(i[0]);s.position.set(o.x,o.y+.05,o.z+.1),s.rotation.z=.3}}}));Z(112,(n,e)=>Os({paq:!1,py:t=>{qn(t),t.pose({armL:[8,6],armR:[80,20]})},ey:[[0,"small"]],ee:[[0,"wide"]],L:[[["SE LA OFRECES"],.05,"y",[.35,2.25,.3],1.3,1]],x:(t,i)=>{let s=ds(t,1.2);return()=>{let o=an(i[0]);s.position.set(o.x,o.y+.05,o.z+.1)}}}));Z(113,(n,e)=>Et({eyes:[[0,"look"]],pose:t=>{qn(t),t.pose({armL:[8,6],armR:[80,20]})},H:[[["No es una bufanda."],.05,[.85,1.85,.2],1,le(e,"pero")-.1,56],[["Pero es lo que tengo."],"pero",[.85,1.85,.2],1.1,1e9,54]],x:(t,i)=>{let s=ds(t,1.2);return()=>{let o=an(i[0]);s.position.set(o.x,o.y+.05,o.z+.1)}}}));Z(114,(n,e)=>us({eyes:[[0,"look"],[le(e,"rie"),"happy"]],pose:(t,i)=>i>le(e,"rie")?$y(t,i):t.pose({armL:[12,8],armR:[80,30]}),L:[[["SE R\xCDE"],"rie","y",[0,2.35,.5],.8],[["DE VERDAD"],"verdad","p",[0,2.35,.5],.9,1]],x:(t,i)=>{let s=ds(t,1.2);return()=>{let o=an(i[0]);s.position.set(o.x,o.y+.05,o.z+.1)}}}));Z(115,(n,e)=>Et({eyes:[[0,"look"],[le(e,"feliz"),"happy"]],pose:qn,L:[[["DAR > RECIBIR"],"feliz","y",st,1.2,1]],x:t=>{let i=wr(t,10,"#FFE9A8");return s=>i(s,[0,1.5,.5,.6],s>le(e,"feliz")?1:0)}}));Z(116,(n,e)=>Et({eyes:[[0,"look"]],pose:t=>{qn(t),Ni(t)},L:[[["TAMBI\xC9N TIENE EXPLICACI\xD3N"],.05,"w",st,1.9,1]]}));ai(117,[["a",2],"a"],[(n,e)=>({amb:"barrio",A:[Io({x:-.5,z:.3,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[12,8],armR:[80,30]})}),fn(2,{x:.5,z:.3,eyes:[[0,"wide"]]})],cam:[[0,1.6,4.2],[0,1.35,.3],[0,1.58,3.8],[0,1.35,.3]],look:dt.dia,L:[[["CANAD\xC1"],"canada","w",[0,2.35,.3],.9],[["UN SOBRE CON DINERO"],"sobre","y",[0,2.35,.3],1.8,1]],x:(t,i)=>{let s=Wu(t,.3,[0,0,0],"$");return()=>{let o=an(i[0]);s.position.set(o.x+.1,o.y+.05,o.z+.1)}}}),(n,e)=>({amb:"barrio",A:[fn(2,{x:0,z:.3,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[12,8],armR:[80,40]})})],cam:Kt(0,.3,3),look:dt.dia,L:[[["PARA TI"],.05,"b",pn(0,.3),.8,1]],x:t=>{let i=Wu(t,.45,[.7,1.5,.3],"TI");return()=>{}}}),(n,e)=>({amb:"barrio",A:[fn(4,{x:-.4,z:.3,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[12,8],armR:[80,20]})}),fn(5,{x:.5,z:.3,eyes:[[0,"happy"]]})],cam:[[0,1.6,4],[0,1.35,.3],[0,1.58,3.6],[0,1.35,.3]],look:dt.dia,L:[[["PARA OTRA PERSONA"],.05,"p",[0,2.3,.3],1.6,1]],x:t=>(Mr(t,"#E8667F",.3).position.set(.1,1,.5),()=>{})})]);Z(118,(n,e)=>Mt({amb:"estudio",cam:[[0,1.7,3.6],[0,1.6,.2],[0,1.68,3.3],[0,1.6,.2]],look:{...dt.dia,bloom:.06,exposure:.92},x:t=>{let i=Ku(t,[["EN S\xCD MISMOS",.45,"#8A90A0"],["EN OTROS",.8,"#5FB04A"]],1.8,[0,1.6,.2],{title:"FELICIDAD AL FINAL DEL D\xCDA"}),s=Ei(t,["M\xC1S FELICES"],1,[0,2.45,.2],{bg:"#5FB04A",fg:"#fff"});return(o,r)=>{je(i,o,.05,1e9,r),je(s,o,le(e,"felices"),1e9,r)}}}));Z(119,(n,e)=>({amb:"barrio",A:[fn(4,{x:0,z:.3,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[12,8],armR:[80,40]})})],cam:Kt(0,.3,3),look:dt.dia,L:[[["AUNQUE FUERA POCO"],"poco","y",pn(0,.3),1.6,1]],x:t=>{let i=ue(Ns("5 $"),.45,.24);return i.position.set(.75,1.55,.3),t.add(i),(s,o)=>je(i,s,.1,1e9,o)}}));Z(120,(n,e)=>Os({paq:!1,py:qn,ey:[[0,"happy"]],ee:[[0,"happy"]],L:[[["DAR NOS HACE FELICES"],.05,"y",[.35,2.25,.3],1.9],[["M\xC1S QUE RECIBIR"],"mas","p",[.35,2.25,.3],1.5,1]],x:(t,i)=>{let s=ds(t,1.1),o=Rr(t,.28);return o.position.set(.4,1.9,.5),(r,a)=>{let l=an(i[1]);s.position.set(l.x,l.y+.05,l.z+.1),je(o,r,.3,1e9,a),o.scale.multiplyScalar(Qu(r,90))}}}));Z(121,(n,e)=>vn({ceyes:()=>[[0,"happy"]],ey:[[0,"happy"]],py:qn,L:[[["\xA1RIIING!"],"timbre","r",zt,1.2],[["\xA1VACACIONES!"],"vacaciones","y",zt,1.6,1]],shake:t=>t<.5?.01:0}));Z(122,(n,e)=>zs({A:[Vn({x:-.4,z:.3,eyes:[[0,"happy"]],...cd(-2.2,-.4,-.5,.3,0,2.5),pose:(t,i)=>{Ht(t),i<2.5?t.walk(i*1.4):t.pose()}}),An({x:.4,z:.3,eyes:[[0,"happy"]],...cd(-1.4,.4,-.5,.3,0,2.5),pose:(t,i)=>{Ht(t,Oi),i<2.5?t.walk(i*1.4):t.pose()}})],cam:[[0,1.8,5.6],[0,1.4,0],[0,1.7,5],[0,1.4,0]],L:[[["FR\xCDO"],"frio","b",[0,2.5,.3],.6],[["EMPIEZA A NEVAR"],"nevar","w",[0,2.5,.3],1.6,1]]}));Z(123,(n,e)=>zs({A:[Vn({x:0,z:.3,eyes:[[0,"happy"]],pose:t=>{Ht(t)}})],cam:Kt(0,.3,2.8),L:[[["LA M\xC1S FEA DEL MUNDO"],"fea","y",pn(0,.3),1.8,1]]}));Z(124,(n,e)=>zs({A:[An({x:0,z:.3,eyes:[[0,"happy"]],pose:t=>{Ht(t,Oi)}})],cam:Kt(0,.3,2.8),L:[[["LLEVA LA TUYA"],"tuya","p",pn(0,.3),1.3,1]],x:(t,i)=>{let s=zi(i[0]);return()=>s(.6)}}));Z(125,(n,e)=>zs({A:[Vn({x:0,z:.3,eyes:[[0,"look"]],pose:t=>{Ht(t),$u(t)}})],cam:Kt(0,.3,3),L:[[["TE TOCA A TI"],.05,"y",pn(0,.3),1.2],[["\xBFQU\xC9 LE REGALAR\xCDAS?"],"que","w",pn(0,.3),1.8],[["\xBFTE LA PONDR\xCDAS?"],"puesto","p",pn(0,.3),1.6,1]]}));Z(126,(n,e)=>zs({A:[],cam:[[0,1.6,3.4],[0,1.55,0],[0,1.6,3.1],[0,1.55,0]],look:{...dt.dia,vig:.7,bloom:.1},L:[[["ESCR\xCDBELO EN LOS COMENTARIOS"],.05,"y",[0,2.3,0],2.4],[["PUEDE SALIR EN EL PR\xD3XIMO V\xCDDEO"],"mejores","p",[0,2.3,0],2.5,1]],x:t=>{let i=[["Me la pongo hasta en verano.","hace 1 min"],["Le regalo mi bufanda\u2026 otra vez.","hace 2 min"],["\xBFY la chocolatina qu\xE9?","hace 3 min"]].map(([s,o],r)=>{let a=ue(l3(s,o),1.35,.54);return a.position.set((r-1)*.45,1.75-r*.38,.05+r*.02),a.renderOrder=5+r,t.add(a),a});return(s,o)=>i.forEach((r,a)=>je(r,s,.4+a*.5,1e9,o))}}));Z(127,(n,e)=>{let t=le(e,"suscribete");return zs({A:[Vn({x:-.55,z:.4,eyes:[[0,"happy"]],pose:(i,s)=>{Ht(i),s>t?pl(i,s):ls(i,s)}}),An({x:.55,z:.4,eyes:[[0,"happy"]],pose:(i,s)=>{Ht(i,Oi),s>t?pl(i,s+1):i.pose()}})],cam:[[0,1.65,5],[0,1.38,.4],[0,1.6,4.6],[0,1.38,.4]],L:[[["\xBFY A LA VUELTA?"],.05,"p",[0,2.3,.4],1.6,t-.2]],x:i=>{let s=id(1.3);return i.add(s),s.position.set(0,2.3,.6),(o,r)=>je(s,o,t-.1,1e9,r)}})});Z(128,(n,e)=>zs({A:[Vn({x:0,z:.3,eyes:[[0,"look"]],pose:t=>{Ht(t),t.pose({armL:[12,8],armR:[150,20]})}})],cam:Kt(0,.3,3),L:[[["UNA COSA M\xC1S"],.05,"y",pn(0,.3),1.4,1]]}));Z(129,(n,e)=>({...hd,A:[],cam:[[0,1.3,1.6],[0,1,.1],[0,1.28,1.4],[0,1,.1]],look:{...dt.noche,bloom:.2},L:[[["NO SE LA COMI\xD3"],.05,"r",[0,1.25,.1],.8,1]],x:t=>{Bs(t,0,.1,.8,1,.6,"#C8A27A");let i=ds(t,1.4);return i.position.set(0,.9,.15),i.rotation.x=-.4,()=>{}}}));Z(130,(n,e)=>({...hd,A:[An({x:.1,z:.3,eyes:[[0,"happy"]],pose:t=>{Ht(t,Oi),t.pose({armL:[12,8],armR:[80,30]})}})],cam:Kt(0,.3,3),look:{...dt.noche,bloom:.25},L:[[["PARA EL PR\xD3XIMO OCTUBRE"],"octubre","p",pn(0,.3),2,1]],x:(t,i)=>{let s=ds(t,1.1),o=dd(t,"14","OCTUBRE",.45,[-.8,1.6,.3]);return(r,a)=>{let l=an(i[0]);s.position.set(l.x,l.y+.05,l.z+.1),je(o,r,le(e,"octubre"),1e9,a)}}}));function C3(n){n.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;(Array.isArray(t)?t:t?[t]:[]).forEach(i=>{for(let s in i){let o=i[s];o&&o.isTexture&&o.dispose()}i.dispose()}),e.shadow&&e.shadow.map&&e.shadow.map.dispose()})}window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.film=(async()=>{await Promise.all(["900 40px Fraunces","700 40px Caveat","700 40px Inter","800 40px Inter","600 40px Inter","700 40px 'IBM Plex Mono'","600 40px 'IBM Plex Mono'"].map(o=>document.fonts.load(o))).catch(()=>{});let n=new Ja(document.getElementById("film3d")),e=-1,t=null,i=o=>{let r=Do.findIndex(([,a,l])=>o>=a&&o<l);return r<0&&(r=Do.length-1),r},s=n.render.bind(n);n.render=o=>{let r=i(o);if(r!==e){t&&(C3(t.scene),n.r.renderLists.dispose()),window.__srv=1+r*7919;let[a,l,c]=Do[r];t=a(l,c),n.shots=[t],e=r}s(o)},window.addEventListener("hf-seek",o=>n.render(o.detail.time)),n.render(0)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

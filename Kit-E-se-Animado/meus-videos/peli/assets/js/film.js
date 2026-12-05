var __srv=1;function __sr(){__srv=(__srv*16807)%2147483647;return __srv/2147483647}function __noRaf(){return 0}function __noCaf(){}
(()=>{var Ih="170";var Df=0,I0=1,Hf=2;var Wd=1,Lh=2,Ti=3,Zi=0,cn=1,wt=2,hi=0,Yi=1,Rn=2,L0=3,D0=4,Bf=5,Es=100,Uf=101,Of=102,Nf=103,zf=104,kf=200,Gf=201,Vf=202,Wf=203,lc=204,cc=205,Xf=206,qf=207,Yf=208,Zf=209,$f=210,Jf=211,Qf=212,Kf=213,jf=214,hc=0,dc=1,uc=2,uo=3,fc=4,pc=5,mc=6,gc=7,Xd=0,ep=1,tp=2,di=0,np=1,ip=2,sp=3,op=4,rp=5,ap=6,lp=7;var qd=300,fo=301,po=302,Ec=303,yc=304,Wa=306,Jt=1e3,As=1001,Ac=1002,Nn=1003,cp=1004;var Ir=1005;var li=1006,wl=1007;var vs=1008;var wi=1009,Yd=1010,Zd=1011,or=1012,Dh=1013,Ri=1014,ci=1015,Fn=1016,Hh=1017,Bh=1018,mo=1020,$d=35902,Jd=1021,Qd=1022,ei=1023,Kd=1024,jd=1025,lo=1026,go=1027,Uh=1028,Oh=1029,eu=1030,Nh=1031;var zh=1033,ca=33776,ha=33777,da=33778,ua=33779,vc=35840,Tc=35841,Sc=35842,Mc=35843,_c=36196,bc=37492,wc=37496,Rc=37808,Cc=37809,Fc=37810,Pc=37811,xc=37812,Ic=37813,Lc=37814,Dc=37815,Hc=37816,Bc=37817,Uc=37818,Oc=37819,Nc=37820,zc=37821,fa=36492,kc=36494,Gc=36495,tu=36283,Vc=36284,Wc=36285,Xc=36286;var pa=2300,qc=2301,Rl=2302,H0=2400,B0=2401,U0=2402;var hp=3200,_o=3201;var nu=0,dp=1,Xi="",zt="srgb",es="srgb-linear",Xa="linear",Ft="srgb";var ks=7680;var O0=519,up=512,fp=513,pp=514,iu=515,mp=516,gp=517,Ep=518,yp=519,Yc=35044;var N0="300 es",Mi=2e3,ma=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,ga=180/Math.PI;function _i(){let n=__sr()*4294967295|0,e=__sr()*4294967295|0,t=__sr()*4294967295|0,i=__sr()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function An(n,e,t){return Math.max(e,Math.min(t,n))}function Ap(n,e){return(n%e+e)%e}function Fl(n,e,t){return(1-t)*n+t*e}function ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(An(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=__sr(),this.y=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class n{constructor(e,t,i,s,o,r,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c)}set(e,t,i,s,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],E=s[0],m=s[3],f=s[6],A=s[1],v=s[4],y=s[7],I=s[2],C=s[5],R=s[8];return o[0]=r*E+a*A+l*I,o[3]=r*m+a*v+l*C,o[6]=r*f+a*y+l*R,o[1]=c*E+h*A+d*I,o[4]=c*m+h*v+d*C,o[7]=c*f+h*y+d*R,o[2]=u*E+p*A+g*I,o[5]=u*m+p*v+g*C,o[8]=u*f+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*r-a*c,u=a*l-h*o,p=c*o-r*l,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return e[0]=d*E,e[1]=(s*c-h*i)*E,e[2]=(a*i-s*r)*E,e[3]=u*E,e[4]=(h*t-s*l)*E,e[5]=(s*o-a*t)*E,e[6]=p*E,e[7]=(i*l-c*t)*E,e[8]=(r*t-i*o)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new et;function su(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vp(){let n=Ea("canvas");return n.style.display="block",n}var z0={};function jo(n){n in z0||(z0[n]=!0,console.warn(n))}function Tp(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function Sp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Et={enabled:!0,workingColorSpace:es,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ft&&(n.r=bi(n.r),n.g=bi(n.g),n.b=bi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ft&&(n.r=co(n.r),n.g=co(n.g),n.b=co(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?Xa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var k0=[.64,.33,.3,.6,.15,.06],G0=[.2126,.7152,.0722],V0=[.3127,.329],W0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[es]:{primaries:k0,whitePoint:V0,transfer:Xa,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:G0,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:k0,whitePoint:V0,transfer:Ft,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:G0,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});var Gs,Zc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=Ea("canvas")),Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=bi(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,ya=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(xl(s[r].image)):o.push(xl(s[r]))}else o=xl(s);i.url=o}return t||(e.images[this.uuid]=i),i}};function xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bp=0,Cn=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=As,s=As,o=li,r=vs,a=ei,l=wi,c=n.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=_i(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jt:e.x=e.x-Math.floor(e.x);break;case As:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jt:e.y=e.y-Math.floor(e.y);break;case As:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=qd;Cn.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],E=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-E)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+E)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(p+1)/2,I=(f+1)/2,C=(h+u)/4,R=(d+E)/4,P=(g+m)/4;return v>y&&v>I?v<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(v),s=C/i,o=R/i):y>I?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=C/s,o=P/s):I<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),i=R/o,s=P/o),this.set(i,s,o,t),this}let A=Math.sqrt((m-g)*(m-g)+(d-E)*(d-E)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-E)/A,this.z=(u-h)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this.w=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$c=class extends $i{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ya(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends $c{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Aa=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jc=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=o[r+0],p=o[r+1],g=o[r+2],E=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=E;return}if(d!==E||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*E,A=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let I=Math.sqrt(v),C=Math.atan2(I,f*A);m=Math.sin(m*C)/I,a=Math.sin(a*C)/I}let y=a*A;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,d=d*m+E*y,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=o[r],u=o[r+1],p=o[r+2],g=o[r+3];return e[t]=a*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-a*p,e[t+2]=c*g+h*p+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(o/2),u=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(An(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+i*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*__sr(),t=2*Math.PI*__sr(),i=__sr(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},x=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*i),h=2*(a*t-o*s),d=2*(o*i-r*t);return this.x=t+l*c+r*d-a*h,this.y=i+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(An(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this}randomDirection(){let e=__sr()*Math.PI*2,t=__sr()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new x,q0=new Ji,Ci=class{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Qn):Qn.fromBufferAttribute(o,r),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lr.copy(i.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),Dr.subVectors(this.max,Vo),Vs.subVectors(e.a,Vo),Ws.subVectors(e.b,Vo),Xs.subVectors(e.c,Vo),Ni.subVectors(Ws,Vs),zi.subVectors(Xs,Ws),hs.subVectors(Vs,Xs);let t=[0,-Ni.z,Ni.y,0,-zi.z,zi.y,0,-hs.z,hs.y,Ni.z,0,-Ni.x,zi.z,0,-zi.x,hs.z,0,-hs.x,-Ni.y,Ni.x,0,-zi.y,zi.x,0,-hs.y,hs.x,0];return!Ll(t,Vs,Ws,Xs,Dr)||(t=[1,0,0,0,1,0,0,0,1],!Ll(t,Vs,Ws,Xs,Dr))?!1:(Hr.crossVectors(Ni,zi),t=[Hr.x,Hr.y,Hr.z],Ll(t,Vs,Ws,Xs,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new x,new x,new x,new x,new x,new x,new x,new x],Qn=new x,Lr=new Ci,Vs=new x,Ws=new x,Xs=new x,Ni=new x,zi=new x,hs=new x,Vo=new x,Dr=new x,Hr=new x,ds=new x;function Ll(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ds.fromArray(n,o);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wp=new Ci,Wo=new x,Dl=new x,Qi=class{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wp.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);let t=Wo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Wo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(Dl)),this.expandByPoint(Wo.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new x,Hl=new x,Br=new x,ki=new x,Bl=new x,Ur=new x,Ul=new x,va=class{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hl.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Hl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Br),a=ki.dot(this.direction),l=-ki.dot(Br),c=ki.lengthSq(),h=Math.abs(1-r*r),d,u,p,g;if(h>0)if(d=r*l-a,u=r*a-l,g=o*h,d>=0)if(u>=-g)if(u<=g){let E=1/h;d*=E,u*=E,p=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Hl).addScaledVector(Br,u),p}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,s,o){Bl.subVectors(t,e),Ur.subVectors(i,e),Ul.crossVectors(Bl,Ur);let r=this.direction.dot(Ul),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ki.subVectors(this.origin,e);let l=a*this.direction.dot(Ur.crossVectors(ki,Ur));if(l<0)return null;let c=a*this.direction.dot(Bl.cross(ki));if(c<0||l+c>r)return null;let h=-a*ki.dot(Ul);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class n{constructor(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m)}set(e,t,i,s,o,r,a,l,c,h,d,u,p,g,E,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=E,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),o=1/qs.setFromMatrixColumn(e,1).length(),r=1/qs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let u=r*h,p=r*d,g=a*h,E=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-E*c,t[9]=-a*l,t[2]=E-u*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,E=c*d;t[0]=u+E*a,t[4]=g*a-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-a,t[2]=p*a-g,t[6]=E+u*a,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,E=c*d;t[0]=u-E*a,t[4]=-r*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=r*h,t[9]=E-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,p=r*d,g=a*h,E=a*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+E,t[1]=l*d,t[5]=E*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,p=r*c,g=a*l,E=a*c;t[0]=l*h,t[4]=E-u*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-E*d}else if(e.order==="XZY"){let u=r*l,p=r*c,g=a*l,E=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+E,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=E*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Cp)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Gi.crossVectors(i,Un),Gi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Gi.crossVectors(i,Un)),Gi.normalize(),Or.crossVectors(Un,Gi),s[0]=Gi.x,s[4]=Or.x,s[8]=Un.x,s[1]=Gi.y,s[5]=Or.y,s[9]=Un.y,s[2]=Gi.z,s[6]=Or.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],E=i[6],m=i[10],f=i[14],A=i[3],v=i[7],y=i[11],I=i[15],C=s[0],R=s[4],P=s[8],b=s[12],S=s[1],L=s[5],N=s[9],z=s[13],W=s[2],ee=s[6],Y=s[10],he=s[14],q=s[3],Te=s[7],Fe=s[11],Ne=s[15];return o[0]=r*C+a*S+l*W+c*q,o[4]=r*R+a*L+l*ee+c*Te,o[8]=r*P+a*N+l*Y+c*Fe,o[12]=r*b+a*z+l*he+c*Ne,o[1]=h*C+d*S+u*W+p*q,o[5]=h*R+d*L+u*ee+p*Te,o[9]=h*P+d*N+u*Y+p*Fe,o[13]=h*b+d*z+u*he+p*Ne,o[2]=g*C+E*S+m*W+f*q,o[6]=g*R+E*L+m*ee+f*Te,o[10]=g*P+E*N+m*Y+f*Fe,o[14]=g*b+E*z+m*he+f*Ne,o[3]=A*C+v*S+y*W+I*q,o[7]=A*R+v*L+y*ee+I*Te,o[11]=A*P+v*N+y*Y+I*Fe,o[15]=A*b+v*z+y*he+I*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],E=e[7],m=e[11],f=e[15];return g*(+o*l*d-s*c*d-o*a*u+i*c*u+s*a*p-i*l*p)+E*(+t*l*p-t*c*u+o*r*u-s*r*p+s*c*h-o*l*h)+m*(+t*c*d-t*a*p-o*r*d+i*r*p+o*a*h-i*c*h)+f*(-s*a*h-t*l*d+t*a*u+s*r*d-i*r*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],E=e[13],m=e[14],f=e[15],A=d*m*c-E*u*c+E*l*p-a*m*p-d*l*f+a*u*f,v=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,y=h*E*c-g*d*c+g*a*p-r*E*p-h*a*f+r*d*f,I=g*d*l-h*E*l-g*a*u+r*E*u+h*a*m-r*d*m,C=t*A+i*v+s*y+o*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=A*R,e[1]=(E*u*o-d*m*o-E*s*p+i*m*p+d*s*f-i*u*f)*R,e[2]=(a*m*o-E*l*o+E*s*c-i*m*c-a*s*f+i*l*f)*R,e[3]=(d*l*o-a*u*o-d*s*c+i*u*c+a*s*p-i*l*p)*R,e[4]=v*R,e[5]=(h*m*o-g*u*o+g*s*p-t*m*p-h*s*f+t*u*f)*R,e[6]=(g*l*o-r*m*o-g*s*c+t*m*c+r*s*f-t*l*f)*R,e[7]=(r*u*o-h*l*o+h*s*c-t*u*c-r*s*p+t*l*p)*R,e[8]=y*R,e[9]=(g*d*o-h*E*o-g*i*p+t*E*p+h*i*f-t*d*f)*R,e[10]=(r*E*o-g*a*o+g*i*c-t*E*c-r*i*f+t*a*f)*R,e[11]=(h*a*o-r*d*o-h*i*c+t*d*c+r*i*p-t*a*p)*R,e[12]=I*R,e[13]=(h*E*s-g*d*s+g*i*u-t*E*u-h*i*m+t*d*m)*R,e[14]=(g*a*s-r*E*s-g*i*l+t*E*l+r*i*m-t*a*m)*R,e[15]=(r*d*s-h*a*s+h*i*l-t*d*l-r*i*u+t*a*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,d=a+a,u=o*c,p=o*h,g=o*d,E=r*h,m=r*d,f=a*d,A=l*c,v=l*h,y=l*d,I=i.x,C=i.y,R=i.z;return s[0]=(1-(E+f))*I,s[1]=(p+y)*I,s[2]=(g-v)*I,s[3]=0,s[4]=(p-y)*C,s[5]=(1-(u+f))*C,s[6]=(m+A)*C,s[7]=0,s[8]=(g+v)*R,s[9]=(m-A)*R,s[10]=(1-(u+E))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,o=qs.set(s[0],s[1],s[2]).length(),r=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);let c=1/o,h=1/r,d=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,t.setFromRotationMatrix(Kn),i.x=o,i.y=r,i.z=a,this}makePerspective(e,t,i,s,o,r,a=Mi){let l=this.elements,c=2*o/(t-e),h=2*o/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),p,g;if(a===Mi)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===ma)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Mi){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(r-o),u=(t+e)*c,p=(i+s)*h,g,E;if(a===Mi)g=(r+o)*d,E=-2*d;else if(a===ma)g=o*d,E=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=E,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qs=new x,Kn=new It,Rp=new x(0,0,0),Cp=new x(1,1,1),Gi=new x,Or=new x,Un=new x,Y0=new It,Z0=new Ji,ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-An(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-An(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Y0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Y0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fp=0,$0=new x,Ys=new Ji,yi=new It,Nr=new x,Xo=new x,Pp=new x,xp=new Ji,J0=new x(1,0,0),Q0=new x(0,1,0),K0=new x(0,0,1),j0={type:"added"},Ip={type:"removed"},Zs={type:"childadded",child:null},Ol={type:"childremoved",child:null},Qt=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new x,t=new ui,i=new Ji,s=new x(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new et}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(J0,e)}rotateY(e){return this.rotateOnAxis(Q0,e)}rotateZ(e){return this.rotateOnAxis(K0,e)}translateOnAxis(e,t){return $0.copy(e).applyQuaternion(this.quaternion),this.position.add($0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(J0,e)}translateY(e){return this.translateOnAxis(Q0,e)}translateZ(e){return this.translateOnAxis(K0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nr.copy(e):Nr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Xo,Nr,this.up):yi.lookAt(Nr,Xo,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(yi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j0),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j0),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new x(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new x,Ai=new x,Nl=new x,vi=new x,$s=new x,Js=new x,ed=new x,zl=new x,kl=new x,Gl=new x,Vl=new xt,Wl=new xt,Xl=new xt,qi=class n{constructor(e=new x,t=new x,i=new x){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){jn.subVectors(s,t),Ai.subVectors(i,t),Nl.subVectors(e,t);let r=jn.dot(jn),a=jn.dot(Ai),l=jn.dot(Nl),c=Ai.dot(Ai),h=Ai.dot(Nl),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,vi.x),l.addScaledVector(r,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return Vl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Vl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,i),Xl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Vl,o.x),r.addScaledVector(Wl,o.y),r.addScaledVector(Xl,o.z),r}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Ai.subVectors(e,t),jn.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),jn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;$s.subVectors(s,i),Js.subVectors(o,i),zl.subVectors(e,i);let l=$s.dot(zl),c=Js.dot(zl);if(l<=0&&c<=0)return t.copy(i);kl.subVectors(e,s);let h=$s.dot(kl),d=Js.dot(kl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector($s,r);Gl.subVectors(e,o);let p=$s.dot(Gl),g=Js.dot(Gl);if(g>=0&&p<=g)return t.copy(o);let E=p*c-l*g;if(E<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Js,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return ed.subVectors(o,s),a=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(ed,a);let f=1/(m+E+u);return r=E*f,a=u*f,t.copy(i).addScaledVector($s,r).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},zr={h:0,s:0,l:0};function ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=Ap(e,1),t=An(t,0,1),i=An(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=ql(r,o,e+1/3),this.g=ql(r,o,e),this.b=ql(r,o,e-1/3)}return Et.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=ou[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Et.fromWorkingColorSpace(yn.copy(this),e),Math.round(An(yn.r*255,0,255))*65536+Math.round(An(yn.g*255,0,255))*256+Math.round(An(yn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,o=yn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=zt){Et.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(zr);let i=Fl(Vi.h,zr.h,t),s=Fl(Vi.s,zr.s,t),o=Fl(Vi.l,zr.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new oe;oe.NAMES=ou;var Lp=0,Fi=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=_i(),this.name="",this.blending=Yi,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==O0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ye=class extends Fi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new x,kr=new ae,nn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yc,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array),o=Pt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yc&&(e.usage=this.usage),e}};var Sa=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ma=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dp=0,Xn=new It,Yl=new Qt,Qs=new x,On=new Ci,qo=new Ci,ln=new x,qt=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(su(e)?Ma:Sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new et().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ht(i,3))}else{for(let i=0,s=t.count;i<s;i++){let o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];On.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(On.min,qo.min),On.expandByPoint(ln),ln.addVectors(On.max,qo.max),On.expandByPoint(ln)):(On.expandByPoint(qo.min),On.expandByPoint(qo.max))}On.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)ln.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(ln));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),ln.add(Qs)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new x,l[P]=new x;let c=new x,h=new x,d=new x,u=new ae,p=new ae,g=new ae,E=new x,m=new x;function f(P,b,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),u.fromBufferAttribute(o,P),p.fromBufferAttribute(o,b),g.fromBufferAttribute(o,S),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(E.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(E),a[b].add(E),a[S].add(E),l[P].add(m),l[b].add(m),l[S].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,b=A.length;P<b;++P){let S=A[P],L=S.start,N=S.count;for(let z=L,W=L+N;z<W;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new x,y=new x,I=new x,C=new x;function R(P){I.fromBufferAttribute(s,P),C.copy(I);let b=a[P];v.copy(b),v.sub(I.multiplyScalar(I.dot(b))).normalize(),y.crossVectors(C,b);let L=y.dot(l[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,b=A.length;P<b;++P){let S=A[P],L=S.start,N=S.count;for(let z=L,W=L+N;z<W;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new x,o=new x,r=new x,a=new x,l=new x,c=new x,h=new x,d=new x;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),E=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,E),r.fromBufferAttribute(t,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let E=0,m=l.length;E<m;E++){a.isInterleavedBufferAttribute?p=l[E]*a.data.stride+a.offset:p=l[E]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new nn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],d=o[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new It,us=new va,Gr=new Qi,nd=new x,Vr=new x,Wr=new x,Xr=new x,Zl=new x,qr=new x,id=new x,Yr=new x,D=class extends Qt{constructor(e=new qt,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){qr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],d=o[l];h!==0&&(Zl.fromBufferAttribute(d,e),r?qr.addScaledVector(Zl,h):qr.addScaledVector(Zl.sub(t),h))}t.add(qr)}return t}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(o),us.copy(e.ray).recast(e.near),!(Gr.containsPoint(us.origin)===!1&&(us.intersectSphere(Gr,nd)===null||us.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(o).invert(),us.copy(e.ray).applyMatrix4(td),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,E=u.length;g<E;g++){let m=u[g],f=r[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,I=v;y<I;y+=3){let C=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Zr(this,f,e,i,c,h,d,C,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(a.count,p.start+p.count);for(let m=g,f=E;m<f;m+=3){let A=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Zr(this,r,e,i,c,h,d,A,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,E=u.length;g<E;g++){let m=u[g],f=r[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,I=v;y<I;y+=3){let C=y,R=y+1,P=y+2;s=Zr(this,f,e,i,c,h,d,C,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),E=Math.min(l.count,p.start+p.count);for(let m=g,f=E;m<f;m+=3){let A=m,v=m+1,y=m+2;s=Zr(this,r,e,i,c,h,d,A,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hp(n,e,t,i,s,o,r,a){let l;if(e.side===cn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Zi,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:n}}function Zr(n,e,t,i,s,o,r,a,l,c){n.getVertexPosition(a,Vr),n.getVertexPosition(l,Wr),n.getVertexPosition(c,Xr);let h=Hp(n,e,t,i,Vr,Wr,Xr,id);if(h){let d=new x;qi.getBarycoord(id,Vr,Wr,Xr,d),s&&(h.uv=qi.getInterpolatedAttribute(s,a,l,c,d,new ae)),o&&(h.uv1=qi.getInterpolatedAttribute(o,a,l,c,d,new ae)),r&&(h.normal=qi.getInterpolatedAttribute(r,a,l,c,d,new x),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new x,materialIndex:0};qi.getNormal(Vr,Wr,Xr,u.normal),h.face=u,h.barycoord=d}return h}var vn=class n extends qt{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function g(E,m,f,A,v,y,I,C,R,P,b){let S=y/R,L=I/P,N=y/2,z=I/2,W=C/2,ee=R+1,Y=P+1,he=0,q=0,Te=new x;for(let Fe=0;Fe<Y;Fe++){let Ne=Fe*L-z;for(let lt=0;lt<ee;lt++){let Dt=lt*S-N;Te[E]=Dt*A,Te[m]=Ne*v,Te[f]=W,c.push(Te.x,Te.y,Te.z),Te[E]=0,Te[m]=0,Te[f]=C>0?1:-1,h.push(Te.x,Te.y,Te.z),d.push(lt/R),d.push(1-Fe/P),he+=1}}for(let Fe=0;Fe<P;Fe++)for(let Ne=0;Ne<R;Ne++){let lt=u+Ne+ee*Fe,Dt=u+Ne+ee*(Fe+1),$=u+(Ne+1)+ee*(Fe+1),de=u+(Ne+1)+ee*Fe;l.push(lt,Dt,de),l.push(Dt,$,de),q+=6}a.addGroup(p,q,b),p+=q,u+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=Eo(n[t]);for(let s in i)e[s]=i[s]}return e}function Bp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ru(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var bo={clone:Eo,merge:Mn},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Fi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=Bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_a=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new x,sd=new ae,od=new ae,fn=class extends _a{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,sd,od),t.subVectors(od,sd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,js=1,Qc=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ks,js,e,t);s.layers=this.layers,this.add(s);let o=new fn(Ks,js,e,t);o.layers=this.layers,this.add(o);let r=new fn(Ks,js,e,t);r.layers=this.layers,this.add(r);let a=new fn(Ks,js,e,t);a.layers=this.layers,this.add(a);let l=new fn(Ks,js,e,t);l.layers=this.layers,this.add(l);let c=new fn(Ks,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ba=class extends Cn{constructor(e,t,i,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:fo,super(e,t,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kc=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ba(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),o=new dn({name:"CubemapFromEquirect",uniforms:Eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:hi});o.uniforms.tEquirect.value=t;let r=new D(s,o),a=t.minFilter;return t.minFilter===vs&&(t.minFilter=li),new Qc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},$l=new x,Np=new x,zp=new et,Si=class{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$l.subVectors(i,t).cross(Np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta($l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zp.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Qi,$r=new x,rr=class{constructor(e=new Si,t=new Si,i=new Si,s=new Si,o=new Si,r=new Si){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi){let i=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],E=s[10],m=s[11],f=s[12],A=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-o,u-c,m-p,y-f).normalize(),i[1].setComponents(l+o,u+c,m+p,y+f).normalize(),i[2].setComponents(l+r,u+h,m+g,y+A).normalize(),i[3].setComponents(l-r,u-h,m-g,y-A).normalize(),i[4].setComponents(l-a,u-d,m-E,y-v).normalize(),t===Mi)i[5].setComponents(l+a,u+d,m+E,y+v).normalize();else if(t===ma)i[5].setComponents(a,d,E,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($r.x=s.normal.x>0?e.max.x:e.min.x,$r.y=s.normal.y>0?e.max.y:e.min.y,$r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function au(){let n=null,e=!1,t=null,i=null;function s(o,r){t(o,r),i=n.__noRaf(s)}return{start:function(){e!==!0&&t!==null&&(i=n.__noRaf(s),e=!0)},stop:function(){n.__noCaf(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function kp(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],E=d[p];E.start<=g.start+g.count+1?g.count=Math.max(g.count,E.start+E.count-g.start):(++u,d[u]=E)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let E=d[p];n.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var ue=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,p=[],g=[],E=[],m=[];for(let f=0;f<h;f++){let A=f*u-r;for(let v=0;v<c;v++){let y=v*d-o;g.push(y,-A,0),E.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<a;A++){let v=A+c*f,y=A+c*(f+1),I=A+1+c*(f+1),C=A+1+c*f;p.push(v,y,C),p.push(y,I,C)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(E,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,u1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f1=`vec3 transformedNormal = objectNormal;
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
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L1=`uniform bool receiveShadow;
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
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N1=`PhysicalMaterial material;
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
#endif`,z1=`struct PhysicalMaterial {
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
}`,k1=`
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q1=`#if defined( USE_POINTS_UV )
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
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,e2=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define LAMBERT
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
}`,o2=`#define MATCAP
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
}`,r2=`#define MATCAP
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
}`,a2=`#define NORMAL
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
}`,l2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,h2=`#define PHONG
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
}`,d2=`#define STANDARD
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
}`,u2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,p2=`#define TOON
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
}`,m2=`uniform float size;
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
}`,g2=`uniform vec3 diffuse;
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
}`,E2=`#include <common>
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
}`,y2=`uniform vec3 color;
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
}`,A2=`uniform float rotation;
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
}`,v2=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Gp,alphahash_pars_fragment:Vp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:$p,batching_pars_vertex:Jp,batching_vertex:Qp,begin_vertex:Kp,beginnormal_vertex:jp,bsdfs:e1,iridescence_fragment:t1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:r1,color_fragment:a1,color_pars_fragment:l1,color_pars_vertex:c1,color_vertex:h1,common:d1,cube_uv_reflection_fragment:u1,defaultnormal_vertex:f1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:E1,colorspace_fragment:y1,colorspace_pars_fragment:A1,envmap_fragment:v1,envmap_common_pars_fragment:T1,envmap_pars_fragment:S1,envmap_pars_vertex:M1,envmap_physical_pars_fragment:D1,envmap_vertex:_1,fog_vertex:b1,fog_pars_vertex:w1,fog_fragment:R1,fog_pars_fragment:C1,gradientmap_pars_fragment:F1,lightmap_pars_fragment:P1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:I1,lights_pars_begin:L1,lights_toon_fragment:H1,lights_toon_pars_fragment:B1,lights_phong_fragment:U1,lights_phong_pars_fragment:O1,lights_physical_fragment:N1,lights_physical_pars_fragment:z1,lights_fragment_begin:k1,lights_fragment_maps:G1,lights_fragment_end:V1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:X1,logdepthbuf_pars_vertex:q1,logdepthbuf_vertex:Y1,map_fragment:Z1,map_pars_fragment:$1,map_particle_fragment:J1,map_particle_pars_fragment:Q1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:j1,morphinstance_vertex:em,morphcolor_vertex:tm,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:om,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:Em,project_vertex:ym,dithering_fragment:Am,dithering_pars_fragment:vm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:_m,shadowmap_vertex:bm,shadowmask_pars_fragment:wm,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Fm,skinnormal_vertex:Pm,specularmap_fragment:xm,specularmap_pars_fragment:Im,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Hm,transmission_pars_fragment:Bm,uv_pars_fragment:Um,uv_pars_vertex:Om,uv_vertex:Nm,worldpos_vertex:zm,background_vert:km,background_frag:Gm,backgroundCube_vert:Vm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:Zm,distanceRGBA_vert:$m,distanceRGBA_frag:Jm,equirect_vert:Qm,equirect_frag:Km,linedashed_vert:jm,linedashed_frag:e2,meshbasic_vert:t2,meshbasic_frag:n2,meshlambert_vert:i2,meshlambert_frag:s2,meshmatcap_vert:o2,meshmatcap_frag:r2,meshnormal_vert:a2,meshnormal_frag:l2,meshphong_vert:c2,meshphong_frag:h2,meshphysical_vert:d2,meshphysical_frag:u2,meshtoon_vert:f2,meshtoon_frag:p2,points_vert:m2,points_frag:g2,shadow_vert:E2,shadow_frag:y2,sprite_vert:A2,sprite_frag:v2},Ee={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ri={basic:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new oe(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new oe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Mn([Ee.points,Ee.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Mn([Ee.common,Ee.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Mn([Ee.sprite,Ee.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Mn([Ee.lights,Ee.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ri.physical={uniforms:Mn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Jr={r:0,b:0,g:0},ps=new ui,T2=new It;function S2(n,e,t,i,s,o,r){let a=new oe(0),l=o===!0?0:1,c,h,d=null,u=0,p=null;function g(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function E(A){let v=!1,y=g(A);y===null?f(a,l):y&&y.isColor&&(f(y,1),v=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Wa)?(h===void 0&&(h=new D(new vn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Eo(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(v.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(ps)),h.material.toneMapped=Et.getTransfer(y.colorSpace)!==Ft,(d!==y||u!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new D(new ue(2,2),new dn({name:"BackgroundMaterial",uniforms:Eo(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Et.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,v){A.getRGB(Jr,ru(n)),i.buffers.color.setClear(Jr.r,Jr.g,Jr.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,f(a,l)},render:E,addToRenderList:m}}function M2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),o=s,r=!1;function a(S,L,N,z,W){let ee=!1,Y=d(z,N,L);o!==Y&&(o=Y,c(o.object)),ee=p(S,z,N,W),ee&&g(S,z,N,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(ee||r)&&(r=!1,y(S,L,N,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,L,N){let z=N.wireframe===!0,W=i[S.id];W===void 0&&(W={},i[S.id]=W);let ee=W[L.id];ee===void 0&&(ee={},W[L.id]=ee);let Y=ee[z];return Y===void 0&&(Y=u(l()),ee[z]=Y),Y}function u(S){let L=[],N=[],z=[];for(let W=0;W<t;W++)L[W]=0,N[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:z,object:S,attributes:{},index:null}}function p(S,L,N,z){let W=o.attributes,ee=L.attributes,Y=0,he=N.getAttributes();for(let q in he)if(he[q].location>=0){let Fe=W[q],Ne=ee[q];if(Ne===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Ne=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Ne=S.instanceColor)),Fe===void 0||Fe.attribute!==Ne||Ne&&Fe.data!==Ne.data)return!0;Y++}return o.attributesNum!==Y||o.index!==z}function g(S,L,N,z){let W={},ee=L.attributes,Y=0,he=N.getAttributes();for(let q in he)if(he[q].location>=0){let Fe=ee[q];Fe===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Fe=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Fe=S.instanceColor));let Ne={};Ne.attribute=Fe,Fe&&Fe.data&&(Ne.data=Fe.data),W[q]=Ne,Y++}o.attributes=W,o.attributesNum=Y,o.index=z}function E(){let S=o.newAttributes;for(let L=0,N=S.length;L<N;L++)S[L]=0}function m(S){f(S,0)}function f(S,L){let N=o.newAttributes,z=o.enabledAttributes,W=o.attributeDivisors;N[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),W[S]!==L&&(n.vertexAttribDivisor(S,L),W[S]=L)}function A(){let S=o.newAttributes,L=o.enabledAttributes;for(let N=0,z=L.length;N<z;N++)L[N]!==S[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function v(S,L,N,z,W,ee,Y){Y===!0?n.vertexAttribIPointer(S,L,N,W,ee):n.vertexAttribPointer(S,L,N,z,W,ee)}function y(S,L,N,z){E();let W=z.attributes,ee=N.getAttributes(),Y=L.defaultAttributeValues;for(let he in ee){let q=ee[he];if(q.location>=0){let Te=W[he];if(Te===void 0&&(he==="instanceMatrix"&&S.instanceMatrix&&(Te=S.instanceMatrix),he==="instanceColor"&&S.instanceColor&&(Te=S.instanceColor)),Te!==void 0){let Fe=Te.normalized,Ne=Te.itemSize,lt=e.get(Te);if(lt===void 0)continue;let Dt=lt.buffer,$=lt.type,de=lt.bytesPerElement,Be=$===n.INT||$===n.UNSIGNED_INT||Te.gpuType===Dh;if(Te.isInterleavedBufferAttribute){let Se=Te.data,qe=Se.stride,Qe=Te.offset;if(Se.isInstancedInterleavedBuffer){for(let ct=0;ct<q.locationSize;ct++)f(q.location+ct,Se.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ct=0;ct<q.locationSize;ct++)m(q.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let ct=0;ct<q.locationSize;ct++)v(q.location+ct,Ne/q.locationSize,$,Fe,qe*de,(Qe+Ne/q.locationSize*ct)*de,Be)}else{if(Te.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)f(q.location+Se,Te.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Se=0;Se<q.locationSize;Se++)m(q.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Se=0;Se<q.locationSize;Se++)v(q.location+Se,Ne/q.locationSize,$,Fe,Ne*de,Ne/q.locationSize*Se*de,Be)}}else if(Y!==void 0){let Fe=Y[he];if(Fe!==void 0)switch(Fe.length){case 2:n.vertexAttrib2fv(q.location,Fe);break;case 3:n.vertexAttrib3fv(q.location,Fe);break;case 4:n.vertexAttrib4fv(q.location,Fe);break;default:n.vertexAttrib1fv(q.location,Fe)}}}}A()}function I(){P();for(let S in i){let L=i[S];for(let N in L){let z=L[N];for(let W in z)h(z[W].object),delete z[W];delete L[N]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let N in L){let z=L[N];for(let W in z)h(z[W].object),delete z[W];delete L[N]}delete i[S.id]}function R(S){for(let L in i){let N=i[L];if(N[S.id]===void 0)continue;let z=N[S.id];for(let W in z)h(z[W].object),delete z[W];delete N[S.id]}}function P(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:E,enableAttribute:m,disableUnusedAttributes:A}}function _2(n,e,t){let i;function s(c){i=c}function o(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,i,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let E=0;E<d;E++)g+=h[E]*u[E];t.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function b2(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ci&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:E,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:I,maxSamples:C}}function w2(n){let e=this,t=null,i=0,s=!1,o=!1,r=new Si,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,E=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{let A=o?0:i,v=A*4,y=f.clippingState||null;l.value=y,y=h(g,u,v,p);for(let I=0;I!==v;++I)y[I]=t[I];f.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,g){let E=d!==null?d.length:0,m=null;if(E!==0){if(m=l.value,g!==!0||m===null){let f=p+E*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,y=p;v!==E;++v,y+=4)r.copy(d[v]).applyMatrix4(A,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}function R2(n){let e=new WeakMap;function t(r,a){return a===Ec?r.mapping=fo:a===yc&&(r.mapping=po),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===Ec||a===yc)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Kc(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var yo=class extends _a{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ro=4,rd=[.125,.215,.35,.446,.526,.582],ys=20,Jl=new yo,ad=new oe,Ql=null,Kl=0,jl=0,ec=!1,gs=(1+Math.sqrt(5))/2,eo=1/gs,ld=[new x(-gs,eo,0),new x(gs,eo,0),new x(-eo,0,gs),new x(eo,0,gs),new x(0,gs,-eo),new x(0,gs,eo),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)],wa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ql=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,Kl,jl),this._renderer.xr.enabled=ec,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fo||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Fn,format:ei,colorSpace:es,depthBuffer:!1},s=cd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C2(o)),this._blurMaterial=F2(o,e,t)}return s}_compileMaterial(e){let t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Jl)}_sceneToCubeUV(e,t,i,s){let a=new fn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(ad),h.toneMapping=di,h.autoClear=!1;let p=new Ye({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new D(new vn,p),E=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,E=!0):(p.color.copy(ad),E=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):A===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let v=this._cubeSize;Qr(s,A*v,f>2?v:0,v,v),h.setRenderTarget(s),E&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fo||e.mapping===po;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hd());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Qr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Jl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ld[(s-o-1)%ld.length];this._blur(e,o-1,o,r,a)}t.autoClear=i}_blur(e,t,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",o),this._halfBlur(r,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new D(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*ys-1),E=o/g,m=isFinite(o)?1+Math.floor(h*E):ys;m>ys&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let f=[],A=0;for(let R=0;R<ys;++R){let P=R/E,b=Math.exp(-P*P/2);f.push(b),R===0?A+=b:R<m&&(A+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/A;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let y=this._sizeLods[s],I=3*y*(s>v-ro?s-v+ro:0),C=4*(this._cubeSize-y);Qr(t,I,C,3*y,2*y),l.setRenderTarget(t),l.render(d,Jl)}};function C2(n){let e=[],t=[],i=[],s=n,o=n-ro+1+rd.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let l=1/a;r>n-ro?l=rd[r-n+ro-1]:r===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,E=3,m=2,f=1,A=new Float32Array(E*g*p),v=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,P=C>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];A.set(b,E*g*C),v.set(u,m*g*C);let S=[C,C,C,C,C,C];y.set(S,f*g*C)}let I=new qt;I.setAttribute("position",new nn(A,E)),I.setAttribute("uv",new nn(v,m)),I.setAttribute("faceIndex",new nn(y,f)),e.push(I),s>ro&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function cd(n,e,t){let i=new hn(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function F2(n,e,t){let i=new Float32Array(ys),s=new x(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function hd(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function dd(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function kh(){return`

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
	`}function P2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ec||l===yc,h=l===fo||l===po;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new wa(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new wa(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function x2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function I2(n,e,t,i){let s={},o=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let E=u.morphAttributes[g];for(let m=0,f=E.length;m<f;m++)e.remove(E[m])}u.removeEventListener("dispose",r),delete s[u.id];let p=o.get(u);p&&(e.remove(p),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let E=p[g];for(let m=0,f=E.length;m<f;m++)e.update(E[m],n.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,E=0;if(p!==null){let A=p.array;E=p.version;for(let v=0,y=A.length;v<y;v+=3){let I=A[v+0],C=A[v+1],R=A[v+2];u.push(I,C,C,R,R,I)}}else if(g!==void 0){let A=g.array;E=g.version;for(let v=0,y=A.length/3-1;v<y;v+=3){let I=v+0,C=v+1,R=v+2;u.push(I,C,C,R,R,I)}}else return;let m=new(su(u)?Ma:Sa)(u,1);m.version=E;let f=o.get(d);f&&e.remove(f),o.set(d,m)}function h(d){let u=o.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function L2(n,e,t){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,p){n.drawElements(i,p,o,u*r),t.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,u*r,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(u,p,g,E){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],E[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,u,0,E,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*E[A];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function D2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function H2(n,e,t){let i=new WeakMap,s=new xt;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),E===!0&&(v=3);let y=a.attributes.position.count*v,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*I*4*d),R=new Aa(C,y,I,d);R.type=ci,R.needsUpdate=!0;let P=v*4;for(let S=0;S<d;S++){let L=m[S],N=f[S],z=A[S],W=y*I*4*S;for(let ee=0;ee<L.count;ee++){let Y=ee*P;p===!0&&(s.fromBufferAttribute(L,ee),C[W+Y+0]=s.x,C[W+Y+1]=s.y,C[W+Y+2]=s.z,C[W+Y+3]=0),g===!0&&(s.fromBufferAttribute(N,ee),C[W+Y+4]=s.x,C[W+Y+5]=s.y,C[W+Y+6]=s.z,C[W+Y+7]=0),E===!0&&(s.fromBufferAttribute(z,ee),C[W+Y+8]=s.x,C[W+Y+9]=s.y,C[W+Y+10]=s.z,C[W+Y+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new ae(y,I)},i.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let E=0;E<c.length;E++)p+=c[E];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function B2(n,e,t,i){let s=new WeakMap;function o(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var Ao=class extends Cn{constructor(e,t,i,s,o,r,a,l,c,h=lo){if(h!==lo&&h!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===lo&&(i=Ri),i===void 0&&h===go&&(i=mo),super(null,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lu=new Cn,ud=new Ao(1,1),cu=new Aa,hu=new Jc,du=new ba,fd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),Ed=new Float32Array(4);function wo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=fd[s];if(o===void 0&&(o=new Float32Array(s),fd[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function U2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function N2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function k2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;Ed.set(i),n.uniformMatrix2fv(this.addr,!1,Ed),on(t,i)}}function G2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;gd.set(i),n.uniformMatrix3fv(this.addr,!1,gd),on(t,i)}}function V2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;md.set(i),n.uniformMatrix4fv(this.addr,!1,md),on(t,i)}}function W2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function Y2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function Z2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function K2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(ud.compareFunction=iu,o=ud):o=lu,t.setTexture2D(e||o,s)}function j2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hu,s)}function eg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||du,s)}function tg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||cu,s)}function ng(n){switch(n){case 5126:return U2;case 35664:return O2;case 35665:return N2;case 35666:return z2;case 35674:return k2;case 35675:return G2;case 35676:return V2;case 5124:case 35670:return W2;case 35667:case 35671:return X2;case 35668:case 35672:return q2;case 35669:case 35673:return Y2;case 5125:return Z2;case 36294:return $2;case 36295:return J2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}function ig(n,e){n.uniform1fv(this.addr,e)}function sg(n,e){let t=wo(e,this.size,2);n.uniform2fv(this.addr,t)}function og(n,e){let t=wo(e,this.size,3);n.uniform3fv(this.addr,t)}function rg(n,e){let t=wo(e,this.size,4);n.uniform4fv(this.addr,t)}function ag(n,e){let t=wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lg(n,e){let t=wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cg(n,e){let t=wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hg(n,e){n.uniform1iv(this.addr,e)}function dg(n,e){n.uniform2iv(this.addr,e)}function ug(n,e){n.uniform3iv(this.addr,e)}function fg(n,e){n.uniform4iv(this.addr,e)}function pg(n,e){n.uniform1uiv(this.addr,e)}function mg(n,e){n.uniform2uiv(this.addr,e)}function gg(n,e){n.uniform3uiv(this.addr,e)}function Eg(n,e){n.uniform4uiv(this.addr,e)}function yg(n,e,t){let i=this.cache,s=e.length,o=qa(t,s);sn(i,o)||(n.uniform1iv(this.addr,o),on(i,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||lu,o[r])}function Ag(n,e,t){let i=this.cache,s=e.length,o=qa(t,s);sn(i,o)||(n.uniform1iv(this.addr,o),on(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||hu,o[r])}function vg(n,e,t){let i=this.cache,s=e.length,o=qa(t,s);sn(i,o)||(n.uniform1iv(this.addr,o),on(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||du,o[r])}function Tg(n,e,t){let i=this.cache,s=e.length,o=qa(t,s);sn(i,o)||(n.uniform1iv(this.addr,o),on(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||cu,o[r])}function Sg(n){switch(n){case 5126:return ig;case 35664:return sg;case 35665:return og;case 35666:return rg;case 35674:return ag;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return dg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return Tg}}var jc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ng(t.type)}},eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},tc=/(\w+)(\])?(\[|\.)?/g;function yd(n,e){n.seq.push(e),n.map[e.id]=e}function Mg(n,e,t){let i=n.name,s=i.length;for(tc.lastIndex=0;;){let o=tc.exec(i),r=tc.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){yd(t,c===void 0?new jc(a,n,e):new eh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new th(a),yd(t,d)),t=d}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);Mg(o,r,this)}}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Ad(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var _g=37297,bg=0;function wg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}var vd=new et;function Rg(n){Et._getMatrix(vd,Et.workingColorSpace,n);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case Xa:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Td(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+wg(n.getShaderSource(e),r)}else return s}function Cg(n,e){let t=Rg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fg(n,e){let t;switch(e){case np:t="Linear";break;case ip:t="Reinhard";break;case sp:t="Cineon";break;case op:t="ACESFilmic";break;case ap:t="AgX";break;case lp:t="Neutral";break;case rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kr=new x;function Pg(){Et.getLuminanceCoefficients(Kr);let n=Kr.x.toFixed(4),e=Kr.y.toFixed(4),t=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Ig(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function er(n){return n!==""}function Sd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(n){return n.replace(Dg,Bg)}var Hg=new Map;function Bg(n,e){let t=ot[e];if(t===void 0){let i=Hg.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nh(t)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(n){return n.replace(Ug,Og)}function Og(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function bd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ng(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function zg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fo:case po:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case po:e="ENVMAP_MODE_REFRACTION";break}return e}function Gg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xd:e="ENVMAP_BLENDING_MULTIPLY";break;case ep:e="ENVMAP_BLENDING_MIX";break;case tp:e="ENVMAP_BLENDING_ADD";break}return e}function Vg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Wg(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=Ng(t),c=zg(t),h=kg(t),d=Gg(t),u=Vg(t),p=xg(t),g=Ig(o),E=s.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(er).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(er).join(`
`),f.length>0&&(f+=`
`)):(m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),f=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?ot.tonemapping_pars_fragment:"",t.toneMapping!==di?Fg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),r=nh(r),r=Sd(r,t),r=Md(r,t),a=nh(a),a=Sd(a,t),a=Md(a,t),r=_d(r),a=_d(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===N0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===N0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=A+m+r,y=A+f+a,I=Ad(s,s.VERTEX_SHADER,v),C=Ad(s,s.FRAGMENT_SHADER,y);s.attachShader(E,I),s.attachShader(E,C),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function R(L){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(E).trim(),z=s.getShaderInfoLog(I).trim(),W=s.getShaderInfoLog(C).trim(),ee=!0,Y=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,I,C);else{let he=Td(s,I,"vertex"),q=Td(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+he+`
`+q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||W==="")&&(Y=!1);Y&&(L.diagnostics={runnable:ee,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(I),s.deleteShader(C),P=new ho(s,E),b=Lg(s,E)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(E,_g)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=C,this}var Xg=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sh(e),t.set(e,i)),i}},sh=class{constructor(e){this.id=Xg++,this.code=e,this.usedTimes=0}};function qg(n,e,t,i,s,o,r){let a=new Ta,l=new ih,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,N,z){let W=N.fog,ee=z.geometry,Y=b.isMeshStandardMaterial?N.environment:null,he=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),q=he&&he.mapping===Wa?he.image.height:null,Te=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Fe=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ne=Fe!==void 0?Fe.length:0,lt=0;ee.morphAttributes.position!==void 0&&(lt=1),ee.morphAttributes.normal!==void 0&&(lt=2),ee.morphAttributes.color!==void 0&&(lt=3);let Dt,$,de,Be;if(Te){let Ct=ri[Te];Dt=Ct.vertexShader,$=Ct.fragmentShader}else Dt=b.vertexShader,$=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),Be=l.getFragmentShaderID(b);let Se=n.getRenderTarget(),qe=n.state.buffers.depth.getReversed(),Qe=z.isInstancedMesh===!0,ct=z.isBatchedMesh===!0,Wt=!!b.map,mt=!!b.matcap,$t=!!he,O=!!b.aoMap,Vn=!!b.lightMap,ut=!!b.bumpMap,ft=!!b.normalMap,Ve=!!b.displacementMap,Ut=!!b.emissiveMap,Ge=!!b.metalnessMap,F=!!b.roughnessMap,M=b.anisotropy>0,k=b.clearcoat>0,Q=b.dispersion>0,ne=b.iridescence>0,Z=b.sheen>0,Ue=b.transmission>0,Me=M&&!!b.anisotropyMap,Pe=k&&!!b.clearcoatMap,gt=k&&!!b.clearcoatNormalMap,le=k&&!!b.clearcoatRoughnessMap,xe=ne&&!!b.iridescenceMap,Xe=ne&&!!b.iridescenceThicknessMap,Ze=Z&&!!b.sheenColorMap,Ie=Z&&!!b.sheenRoughnessMap,pt=!!b.specularMap,st=!!b.specularColorMap,Ht=!!b.specularIntensityMap,H=Ue&&!!b.transmissionMap,ve=Ue&&!!b.thicknessMap,X=!!b.gradientMap,K=!!b.alphaMap,Re=b.alphaTest>0,be=!!b.alphaHash,Ke=!!b.extensions,Zt=di;b.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let gn={shaderID:Te,shaderType:b.type,shaderName:b.name,vertexShader:Dt,fragmentShader:$,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Be,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ct,batchingColor:ct&&z._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&z.instanceColor!==null,instancingMorph:Qe&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Se===null?n.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:es,alphaToCoverage:!!b.alphaToCoverage,map:Wt,matcap:mt,envMap:$t,envMapMode:$t&&he.mapping,envMapCubeUVHeight:q,aoMap:O,lightMap:Vn,bumpMap:ut,normalMap:ft,displacementMap:u&&Ve,emissiveMap:Ut,normalMapObjectSpace:ft&&b.normalMapType===dp,normalMapTangentSpace:ft&&b.normalMapType===nu,metalnessMap:Ge,roughnessMap:F,anisotropy:M,anisotropyMap:Me,clearcoat:k,clearcoatMap:Pe,clearcoatNormalMap:gt,clearcoatRoughnessMap:le,dispersion:Q,iridescence:ne,iridescenceMap:xe,iridescenceThicknessMap:Xe,sheen:Z,sheenColorMap:Ze,sheenRoughnessMap:Ie,specularMap:pt,specularColorMap:st,specularIntensityMap:Ht,transmission:Ue,transmissionMap:H,thicknessMap:ve,gradientMap:X,opaque:b.transparent===!1&&b.blending===Yi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:Re,alphaHash:be,combine:b.combine,mapUv:Wt&&E(b.map.channel),aoMapUv:O&&E(b.aoMap.channel),lightMapUv:Vn&&E(b.lightMap.channel),bumpMapUv:ut&&E(b.bumpMap.channel),normalMapUv:ft&&E(b.normalMap.channel),displacementMapUv:Ve&&E(b.displacementMap.channel),emissiveMapUv:Ut&&E(b.emissiveMap.channel),metalnessMapUv:Ge&&E(b.metalnessMap.channel),roughnessMapUv:F&&E(b.roughnessMap.channel),anisotropyMapUv:Me&&E(b.anisotropyMap.channel),clearcoatMapUv:Pe&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&E(b.sheenRoughnessMap.channel),specularMapUv:pt&&E(b.specularMap.channel),specularColorMapUv:st&&E(b.specularColorMap.channel),specularIntensityMapUv:Ht&&E(b.specularIntensityMap.channel),transmissionMapUv:H&&E(b.transmissionMap.channel),thicknessMapUv:ve&&E(b.thicknessMap.channel),alphaMapUv:K&&E(b.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(ft||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!ee.attributes.uv&&(Wt||K),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:qe,skinning:z.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:lt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Wt&&b.map.isVideoTexture===!0&&Et.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&Et.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wt,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ke&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&b.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gn.vertexUv1s=c.has(1),gn.vertexUv2s=c.has(2),gn.vertexUv3s=c.has(3),c.clear(),gn}function f(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(A(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function A(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=g[b.type],L;if(S){let N=ri[S];L=bo.clone(N.uniforms)}else L=b.uniforms;return L}function I(b,S){let L;for(let N=0,z=h.length;N<z;N++){let W=h[N];if(W.cacheKey===S){L=W,++L.usedTimes;break}}return L===void 0&&(L=new Wg(n,S,b,o),h.push(L)),L}function C(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:I,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:P}}function Yg(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rd(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d,u,p,g,E,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:E,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=E,f.group=m),e++,f}function a(d,u,p,g,E,m){let f=r(d,u,p,g,E,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,u,p,g,E,m){let f=r(d,u,p,g,E,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||Zg),i.length>1&&i.sort(u||wd),s.length>1&&s.sort(u||wd)}function h(){for(let d=e,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function $g(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new Rd,n.set(i,[r])):s>=o.length?(r=new Rd,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Jg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new oe};break;case"SpotLight":t={position:new x,direction:new x,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new x,halfWidth:new x,halfHeight:new x};break}return n[e.id]=t,t}}}function Qg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Kg=0;function jg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eE(n){let e=new Jg,t=Qg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new x);let s=new x,o=new It,r=new It;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,E=0,m=0,f=0,A=0,v=0,y=0,I=0,C=0,R=0;c.sort(jg);for(let b=0,S=c.length;b<S;b++){let L=c[b],N=L.color,z=L.intensity,W=L.distance,ee=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*z,d+=N.g*z,u+=N.b*z;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],z);R++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let he=L.shadow,q=t.get(L);q.shadowIntensity=he.intensity,q.shadowBias=he.bias,q.shadowNormalBias=he.normalBias,q.shadowRadius=he.radius,q.shadowMapSize=he.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=ee,i.directionalShadowMatrix[p]=L.shadow.matrix,A++}i.directional[p]=Y,p++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(N).multiplyScalar(z),Y.distance=W,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[E]=Y;let he=L.shadow;if(L.map&&(i.spotLightMap[I]=L.map,I++,he.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[E]=he.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=he.intensity,q.shadowBias=he.bias,q.shadowNormalBias=he.normalBias,q.shadowRadius=he.radius,q.shadowMapSize=he.mapSize,i.spotShadow[E]=q,i.spotShadowMap[E]=ee,y++}E++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(N).multiplyScalar(z),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=Y,m++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let he=L.shadow,q=t.get(L);q.shadowIntensity=he.intensity,q.shadowBias=he.bias,q.shadowNormalBias=he.normalBias,q.shadowRadius=he.radius,q.shadowMapSize=he.mapSize,q.shadowCameraNear=he.camera.near,q.shadowCameraFar=he.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=ee,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(z),Y.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[f]=Y,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==E||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==A||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==I||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=E,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=E,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=A,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=I,P.numLightProbes=R,i.version=Kg++)}function l(c,h){let d=0,u=0,p=0,g=0,E=0,m=h.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let v=c[f];if(v.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=i.hemi[E];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),E++}}}return{setup:a,setupView:l,state:i}}function Cd(n){let e=new eE(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function r(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function tE(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Cd(n),e.set(s,[a])):o>=r.length?(a=new Cd(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ki=class extends Fi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oh=class extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},nE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iE=`uniform sampler2D shadow_pass;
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
}`;function sE(n,e,t){let i=new rr,s=new ae,o=new ae,r=new xt,a=new Ki({depthPacking:_o}),l=new oh,c={},h=t.maxTextureSize,d={[Zi]:cn,[cn]:Zi,[wt]:wt},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:nE,fragmentShader:iE}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new D(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wd;let f=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(hi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=f!==Ti&&this.type===Ti,W=f===Ti&&this.type!==Ti;for(let ee=0,Y=C.length;ee<Y;ee++){let he=C[ee],q=he.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let Te=q.getFrameExtents();if(s.multiply(Te),o.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Te.x),s.x=o.x*Te.x,q.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Te.y),s.y=o.y*Te.y,q.mapSize.y=o.y)),q.map===null||z===!0||W===!0){let Ne=this.type!==Ti?{minFilter:Nn,magFilter:Nn}:{};q.map!==null&&q.map.dispose(),q.map=new hn(s.x,s.y,Ne),q.map.texture.name=he.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let Fe=q.getViewportCount();for(let Ne=0;Ne<Fe;Ne++){let lt=q.getViewport(Ne);r.set(o.x*lt.x,o.y*lt.y,o.x*lt.z,o.y*lt.w),N.viewport(r),q.updateMatrices(he,Ne),i=q.getFrustum(),y(R,P,q.camera,he,this.type)}q.isPointLightShadow!==!0&&this.type===Ti&&A(q,P),q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,L)};function A(C,R){let P=e.update(E);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new hn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,P,u,E,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,P,p,E,null)}function v(C,R,P,b){let S=null,L=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let N=S.uuid,z=R.uuid,W=c[N];W===void 0&&(W={},c[N]=W);let ee=W[z];ee===void 0&&(ee=S.clone(),W[z]=ee,R.addEventListener("dispose",I)),S=ee}if(S.visible=R.visible,S.wireframe=R.wireframe,b===Ti?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=n.properties.get(S);N.light=P}return S}function y(C,R,P,b,S){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Ti)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let z=e.update(C),W=C.material;if(Array.isArray(W)){let ee=z.groups;for(let Y=0,he=ee.length;Y<he;Y++){let q=ee[Y],Te=W[q.materialIndex];if(Te&&Te.visible){let Fe=v(C,Te,b,S);C.onBeforeShadow(n,C,R,P,z,Fe,q),n.renderBufferDirect(P,null,z,Fe,C,q),C.onAfterShadow(n,C,R,P,z,Fe,q)}}}else if(W.visible){let ee=v(C,W,b,S);C.onBeforeShadow(n,C,R,P,z,ee,null),n.renderBufferDirect(P,null,z,ee,C,null),C.onAfterShadow(n,C,R,P,z,ee,null)}}let N=C.children;for(let z=0,W=N.length;z<W;z++)y(N[z],R,P,b,S)}function I(C){C.target.removeEventListener("dispose",I);for(let P in c){let b=c[P],S=C.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var oE={[hc]:dc,[uc]:mc,[fc]:gc,[uo]:pc,[dc]:hc,[mc]:uc,[gc]:fc,[pc]:uo};function rE(n,e){function t(){let H=!1,ve=new xt,X=null,K=new xt(0,0,0,0);return{setMask:function(Re){X!==Re&&!H&&(n.colorMask(Re,Re,Re,Re),X=Re)},setLocked:function(Re){H=Re},setClear:function(Re,be,Ke,Zt,gn){gn===!0&&(Re*=Zt,be*=Zt,Ke*=Zt),ve.set(Re,be,Ke,Zt),K.equals(ve)===!1&&(n.clearColor(Re,be,Ke,Zt),K.copy(ve))},reset:function(){H=!1,X=null,K.set(-1,0,0,0)}}}function i(){let H=!1,ve=!1,X=null,K=null,Re=null;return{setReversed:function(be){if(ve!==be){let Ke=e.get("EXT_clip_control");ve?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let Zt=Re;Re=null,this.setClear(Zt)}ve=be},getReversed:function(){return ve},setTest:function(be){be?Se(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(be){X!==be&&!H&&(n.depthMask(be),X=be)},setFunc:function(be){if(ve&&(be=oE[be]),K!==be){switch(be){case hc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case uo:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=be}},setLocked:function(be){H=be},setClear:function(be){Re!==be&&(ve&&(be=1-be),n.clearDepth(be),Re=be)},reset:function(){H=!1,X=null,K=null,Re=null,ve=!1}}}function s(){let H=!1,ve=null,X=null,K=null,Re=null,be=null,Ke=null,Zt=null,gn=null;return{setTest:function(Ct){H||(Ct?Se(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ct){ve!==Ct&&!H&&(n.stencilMask(Ct),ve=Ct)},setFunc:function(Ct,$n,pi){(X!==Ct||K!==$n||Re!==pi)&&(n.stencilFunc(Ct,$n,pi),X=Ct,K=$n,Re=pi)},setOp:function(Ct,$n,pi){(be!==Ct||Ke!==$n||Zt!==pi)&&(n.stencilOp(Ct,$n,pi),be=Ct,Ke=$n,Zt=pi)},setLocked:function(Ct){H=Ct},setClear:function(Ct){gn!==Ct&&(n.clearStencil(Ct),gn=Ct)},reset:function(){H=!1,ve=null,X=null,K=null,Re=null,be=null,Ke=null,Zt=null,gn=null}}}let o=new t,r=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,E=!1,m=null,f=null,A=null,v=null,y=null,I=null,C=null,R=new oe(0,0,0),P=0,b=!1,S=null,L=null,N=null,z=null,W=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,he=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=he>=1):q.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=he>=2);let Te=null,Fe={},Ne=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),Dt=new xt().fromArray(Ne),$=new xt().fromArray(lt);function de(H,ve,X,K){let Re=new Uint8Array(4),be=n.createTexture();n.bindTexture(H,be),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<X;Ke++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(ve+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return be}let Be={};Be[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Be[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Be[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Se(n.DEPTH_TEST),r.setFunc(uo),ut(!1),ft(I0),Se(n.CULL_FACE),O(hi);function Se(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function qe(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Qe(H,ve){return d[H]!==ve?(n.bindFramebuffer(H,ve),d[H]=ve,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ve),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function ct(H,ve){let X=p,K=!1;if(H){X=u.get(ve),X===void 0&&(X=[],u.set(ve,X));let Re=H.textures;if(X.length!==Re.length||X[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ke=Re.length;be<Ke;be++)X[be]=n.COLOR_ATTACHMENT0+be;X.length=Re.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function Wt(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let mt={[Es]:n.FUNC_ADD,[Uf]:n.FUNC_SUBTRACT,[Of]:n.FUNC_REVERSE_SUBTRACT};mt[Nf]=n.MIN,mt[zf]=n.MAX;let $t={[kf]:n.ZERO,[Gf]:n.ONE,[Vf]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[$f]:n.SRC_ALPHA_SATURATE,[Yf]:n.DST_COLOR,[Xf]:n.DST_ALPHA,[Wf]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[Zf]:n.ONE_MINUS_DST_COLOR,[qf]:n.ONE_MINUS_DST_ALPHA,[Jf]:n.CONSTANT_COLOR,[Qf]:n.ONE_MINUS_CONSTANT_COLOR,[Kf]:n.CONSTANT_ALPHA,[jf]:n.ONE_MINUS_CONSTANT_ALPHA};function O(H,ve,X,K,Re,be,Ke,Zt,gn,Ct){if(H===hi){E===!0&&(qe(n.BLEND),E=!1);return}if(E===!1&&(Se(n.BLEND),E=!0),H!==Bf){if(H!==m||Ct!==b){if((f!==Es||y!==Es)&&(n.blendEquation(n.FUNC_ADD),f=Es,y=Es),Ct)switch(H){case Yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rn:n.blendFunc(n.ONE,n.ONE);break;case L0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case D0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case L0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case D0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,v=null,I=null,C=null,R.set(0,0,0),P=0,m=H,b=Ct}return}Re=Re||ve,be=be||X,Ke=Ke||K,(ve!==f||Re!==y)&&(n.blendEquationSeparate(mt[ve],mt[Re]),f=ve,y=Re),(X!==A||K!==v||be!==I||Ke!==C)&&(n.blendFuncSeparate($t[X],$t[K],$t[be],$t[Ke]),A=X,v=K,I=be,C=Ke),(Zt.equals(R)===!1||gn!==P)&&(n.blendColor(Zt.r,Zt.g,Zt.b,gn),R.copy(Zt),P=gn),m=H,b=!1}function Vn(H,ve){H.side===wt?qe(n.CULL_FACE):Se(n.CULL_FACE);let X=H.side===cn;ve&&(X=!X),ut(X),H.blending===Yi&&H.transparent===!1?O(hi):O(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);let K=H.stencilWrite;a.setTest(K),K&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ut(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(H){S!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),S=H)}function ft(H){H!==Df?(Se(n.CULL_FACE),H!==L&&(H===I0?n.cullFace(n.BACK):H===Hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),L=H}function Ve(H){H!==N&&(Y&&n.lineWidth(H),N=H)}function Ut(H,ve,X){H?(Se(n.POLYGON_OFFSET_FILL),(z!==ve||W!==X)&&(n.polygonOffset(ve,X),z=ve,W=X)):qe(n.POLYGON_OFFSET_FILL)}function Ge(H){H?Se(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function F(H){H===void 0&&(H=n.TEXTURE0+ee-1),Te!==H&&(n.activeTexture(H),Te=H)}function M(H,ve,X){X===void 0&&(Te===null?X=n.TEXTURE0+ee-1:X=Te);let K=Fe[X];K===void 0&&(K={type:void 0,texture:void 0},Fe[X]=K),(K.type!==H||K.texture!==ve)&&(Te!==X&&(n.activeTexture(X),Te=X),n.bindTexture(H,ve||Be[H]),K.type=H,K.texture=ve)}function k(){let H=Fe[Te];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ze(H){Dt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Dt.copy(H))}function Ie(H){$.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),$.copy(H))}function pt(H,ve){let X=c.get(ve);X===void 0&&(X=new WeakMap,c.set(ve,X));let K=X.get(H);K===void 0&&(K=n.getUniformBlockIndex(ve,H.name),X.set(H,K))}function st(H,ve){let K=c.get(ve).get(H);l.get(ve)!==K&&(n.uniformBlockBinding(ve,K,H.__bindingPointIndex),l.set(ve,K))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Te=null,Fe={},d={},u=new WeakMap,p=[],g=null,E=!1,m=null,f=null,A=null,v=null,y=null,I=null,C=null,R=new oe(0,0,0),P=0,b=!1,S=null,L=null,N=null,z=null,W=null,Dt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Se,disable:qe,bindFramebuffer:Qe,drawBuffers:ct,useProgram:Wt,setBlending:O,setMaterial:Vn,setFlipSided:ut,setCullFace:ft,setLineWidth:Ve,setPolygonOffset:Ut,setScissorTest:Ge,activeTexture:F,bindTexture:M,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:ne,texImage2D:xe,texImage3D:Xe,updateUBOMapping:pt,uniformBlockBinding:st,texStorage2D:gt,texStorage3D:le,texSubImage2D:Z,texSubImage3D:Ue,compressedTexSubImage2D:Me,compressedTexSubImage3D:Pe,scissor:Ze,viewport:Ie,reset:Ht}}function Fd(n,e,t,i){let s=aE(i);switch(t){case Jd:return n*e;case Kd:return n*e;case jd:return n*e*2;case Uh:return n*e/s.components*s.byteLength;case Oh:return n*e/s.components*s.byteLength;case eu:return n*e*2/s.components*s.byteLength;case Nh:return n*e*2/s.components*s.byteLength;case Qd:return n*e*3/s.components*s.byteLength;case ei:return n*e*4/s.components*s.byteLength;case zh:return n*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case da:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Mc:return Math.max(n,16)*Math.max(e,8)/4;case vc:case Sc:return Math.max(n,8)*Math.max(e,8)/2;case _c:case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fa:case kc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tu:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aE(n){switch(n){case wi:case Yd:return{byteLength:1,components:1};case or:case Zd:case Fn:return{byteLength:2,components:1};case Hh:case Bh:return{byteLength:2,components:4};case Ri:case Dh:case ci:return{byteLength:4,components:1};case $d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function lE(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,M){return p?new OffscreenCanvas(F,M):Ea("canvas")}function E(F,M,k){let Q=1,ne=Ge(F);if((ne.width>k||ne.height>k)&&(Q=k/Math.max(ne.width,ne.height)),Q<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Z=Math.floor(Q*ne.width),Ue=Math.floor(Q*ne.height);d===void 0&&(d=g(Z,Ue));let Me=M?g(Z,Ue):d;return Me.width=Z,Me.height=Ue,Me.getContext("2d").drawImage(F,0,0,Z,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+Ue+")."),Me}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),F;return F}function m(F){return F.generateMipmaps}function f(F){n.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,M,k,Q,ne=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Z=M;if(M===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),M===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),M===n.RGBA){let Ue=ne?Xa:Et.getTransfer(Q);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=Ue===Ft?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(F,M){let k;return F?M===null||M===Ri||M===mo?k=n.DEPTH24_STENCIL8:M===ci?k=n.DEPTH32F_STENCIL8:M===or&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ri||M===mo?k=n.DEPTH_COMPONENT24:M===ci?k=n.DEPTH_COMPONENT32F:M===or&&(k=n.DEPTH_COMPONENT16),k}function I(F,M){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Nn&&F.minFilter!==li?Math.log2(Math.max(M.width,M.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?M.mipmaps.length:1}function C(F){let M=F.target;M.removeEventListener("dispose",C),P(M),M.isVideoTexture&&h.delete(M)}function R(F){let M=F.target;M.removeEventListener("dispose",R),S(M)}function P(F){let M=i.get(F);if(M.__webglInit===void 0)return;let k=F.source,Q=u.get(k);if(Q){let ne=Q[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(F),Object.keys(Q).length===0&&u.delete(k)}i.remove(F)}function b(F){let M=i.get(F);n.deleteTexture(M.__webglTexture);let k=F.source,Q=u.get(k);delete Q[M.__cacheKey],r.memory.textures--}function S(F){let M=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ne=0;ne<M.__webglFramebuffer[Q].length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[Q][ne]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=F.textures;for(let Q=0,ne=k.length;Q<ne;Q++){let Z=i.get(k[Q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(k[Q])}i.remove(F)}let L=0;function N(){L=0}function z(){let F=L;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),L+=1,F}function W(F){let M=[];return M.push(F.wrapS),M.push(F.wrapT),M.push(F.wrapR||0),M.push(F.magFilter),M.push(F.minFilter),M.push(F.anisotropy),M.push(F.internalFormat),M.push(F.format),M.push(F.type),M.push(F.generateMipmaps),M.push(F.premultiplyAlpha),M.push(F.flipY),M.push(F.unpackAlignment),M.push(F.colorSpace),M.join()}function ee(F,M){let k=i.get(F);if(F.isVideoTexture&&Ve(F),F.isRenderTargetTexture===!1&&F.version>0&&k.__version!==F.version){let Q=F.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,F,M);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Y(F,M){let k=i.get(F);if(F.version>0&&k.__version!==F.version){$(k,F,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function he(F,M){let k=i.get(F);if(F.version>0&&k.__version!==F.version){$(k,F,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function q(F,M){let k=i.get(F);if(F.version>0&&k.__version!==F.version){de(k,F,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let Te={[Jt]:n.REPEAT,[As]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},Fe={[Nn]:n.NEAREST,[cp]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},Ne={[up]:n.NEVER,[yp]:n.ALWAYS,[fp]:n.LESS,[iu]:n.LEQUAL,[pp]:n.EQUAL,[Ep]:n.GEQUAL,[mp]:n.GREATER,[gp]:n.NOTEQUAL};function lt(F,M){if(M.type===ci&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===li||M.magFilter===wl||M.magFilter===Ir||M.magFilter===vs||M.minFilter===li||M.minFilter===wl||M.minFilter===Ir||M.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Te[M.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Te[M.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Te[M.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Fe[M.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Fe[M.minFilter]),M.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Nn||M.minFilter!==Ir&&M.minFilter!==vs||M.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Dt(F,M){let k=!1;F.__webglInit===void 0&&(F.__webglInit=!0,M.addEventListener("dispose",C));let Q=M.source,ne=u.get(Q);ne===void 0&&(ne={},u.set(Q,ne));let Z=W(M);if(Z!==F.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,k=!0),ne[Z].usedTimes++;let Ue=ne[F.__cacheKey];Ue!==void 0&&(ne[F.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(M)),F.__cacheKey=Z,F.__webglTexture=ne[Z].texture}return k}function $(F,M,k){let Q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=n.TEXTURE_3D);let ne=Dt(F,M),Z=M.source;t.bindTexture(Q,F.__webglTexture,n.TEXTURE0+k);let Ue=i.get(Z);if(Z.version!==Ue.__version||ne===!0){t.activeTexture(n.TEXTURE0+k);let Me=Et.getPrimaries(Et.workingColorSpace),Pe=M.colorSpace===Xi?null:Et.getPrimaries(M.colorSpace),gt=M.colorSpace===Xi||Me===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let le=E(M.image,!1,s.maxTextureSize);le=Ut(M,le);let xe=o.convert(M.format,M.colorSpace),Xe=o.convert(M.type),Ze=v(M.internalFormat,xe,Xe,M.colorSpace,M.isVideoTexture);lt(Q,M);let Ie,pt=M.mipmaps,st=M.isVideoTexture!==!0,Ht=Ue.__version===void 0||ne===!0,H=Z.dataReady,ve=I(M,le);if(M.isDepthTexture)Ze=y(M.format===go,M.type),Ht&&(st?t.texStorage2D(n.TEXTURE_2D,1,Ze,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ze,le.width,le.height,0,xe,Xe,null));else if(M.isDataTexture)if(pt.length>0){st&&Ht&&t.texStorage2D(n.TEXTURE_2D,ve,Ze,pt[0].width,pt[0].height);for(let X=0,K=pt.length;X<K;X++)Ie=pt[X],st?H&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ie.width,Ie.height,xe,Xe,Ie.data):t.texImage2D(n.TEXTURE_2D,X,Ze,Ie.width,Ie.height,0,xe,Xe,Ie.data);M.generateMipmaps=!1}else st?(Ht&&t.texStorage2D(n.TEXTURE_2D,ve,Ze,le.width,le.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le.width,le.height,xe,Xe,le.data)):t.texImage2D(n.TEXTURE_2D,0,Ze,le.width,le.height,0,xe,Xe,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){st&&Ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ze,pt[0].width,pt[0].height,le.depth);for(let X=0,K=pt.length;X<K;X++)if(Ie=pt[X],M.format!==ei)if(xe!==null)if(st){if(H)if(M.layerUpdates.size>0){let Re=Fd(Ie.width,Ie.height,M.format,M.type);for(let be of M.layerUpdates){let Ke=Ie.data.subarray(be*Re/Ie.data.BYTES_PER_ELEMENT,(be+1)*Re/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,be,Ie.width,Ie.height,1,xe,Ke)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Ie.width,Ie.height,le.depth,xe,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ze,Ie.width,Ie.height,le.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Ie.width,Ie.height,le.depth,xe,Xe,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Ze,Ie.width,Ie.height,le.depth,0,xe,Xe,Ie.data)}else{st&&Ht&&t.texStorage2D(n.TEXTURE_2D,ve,Ze,pt[0].width,pt[0].height);for(let X=0,K=pt.length;X<K;X++)Ie=pt[X],M.format!==ei?xe!==null?st?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Ie.width,Ie.height,xe,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Ze,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?H&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ie.width,Ie.height,xe,Xe,Ie.data):t.texImage2D(n.TEXTURE_2D,X,Ze,Ie.width,Ie.height,0,xe,Xe,Ie.data)}else if(M.isDataArrayTexture)if(st){if(Ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ze,le.width,le.height,le.depth),H)if(M.layerUpdates.size>0){let X=Fd(le.width,le.height,M.format,M.type);for(let K of M.layerUpdates){let Re=le.data.subarray(K*X/le.data.BYTES_PER_ELEMENT,(K+1)*X/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,le.width,le.height,1,xe,Xe,Re)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,xe,Xe,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,le.width,le.height,le.depth,0,xe,Xe,le.data);else if(M.isData3DTexture)st?(Ht&&t.texStorage3D(n.TEXTURE_3D,ve,Ze,le.width,le.height,le.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,xe,Xe,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,le.width,le.height,le.depth,0,xe,Xe,le.data);else if(M.isFramebufferTexture){if(Ht)if(st)t.texStorage2D(n.TEXTURE_2D,ve,Ze,le.width,le.height);else{let X=le.width,K=le.height;for(let Re=0;Re<ve;Re++)t.texImage2D(n.TEXTURE_2D,Re,Ze,X,K,0,xe,Xe,null),X>>=1,K>>=1}}else if(pt.length>0){if(st&&Ht){let X=Ge(pt[0]);t.texStorage2D(n.TEXTURE_2D,ve,Ze,X.width,X.height)}for(let X=0,K=pt.length;X<K;X++)Ie=pt[X],st?H&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,xe,Xe,Ie):t.texImage2D(n.TEXTURE_2D,X,Ze,xe,Xe,Ie);M.generateMipmaps=!1}else if(st){if(Ht){let X=Ge(le);t.texStorage2D(n.TEXTURE_2D,ve,Ze,X.width,X.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Xe,le)}else t.texImage2D(n.TEXTURE_2D,0,Ze,xe,Xe,le);m(M)&&f(Q),Ue.__version=Z.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version}function de(F,M,k){if(M.image.length!==6)return;let Q=Dt(F,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+k);let Z=i.get(ne);if(ne.version!==Z.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);let Ue=Et.getPrimaries(Et.workingColorSpace),Me=M.colorSpace===Xi?null:Et.getPrimaries(M.colorSpace),Pe=M.colorSpace===Xi||Ue===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let gt=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,xe=[];for(let K=0;K<6;K++)!gt&&!le?xe[K]=E(M.image[K],!0,s.maxCubemapSize):xe[K]=le?M.image[K].image:M.image[K],xe[K]=Ut(M,xe[K]);let Xe=xe[0],Ze=o.convert(M.format,M.colorSpace),Ie=o.convert(M.type),pt=v(M.internalFormat,Ze,Ie,M.colorSpace),st=M.isVideoTexture!==!0,Ht=Z.__version===void 0||Q===!0,H=ne.dataReady,ve=I(M,Xe);lt(n.TEXTURE_CUBE_MAP,M);let X;if(gt){st&&Ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,pt,Xe.width,Xe.height);for(let K=0;K<6;K++){X=xe[K].mipmaps;for(let Re=0;Re<X.length;Re++){let be=X[Re];M.format!==ei?Ze!==null?st?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,0,0,be.width,be.height,Ze,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,pt,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,0,0,be.width,be.height,Ze,Ie,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,pt,be.width,be.height,0,Ze,Ie,be.data)}}}else{if(X=M.mipmaps,st&&Ht){X.length>0&&ve++;let K=Ge(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,pt,K.width,K.height)}for(let K=0;K<6;K++)if(le){st?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xe[K].width,xe[K].height,Ze,Ie,xe[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,pt,xe[K].width,xe[K].height,0,Ze,Ie,xe[K].data);for(let Re=0;Re<X.length;Re++){let Ke=X[Re].image[K].image;st?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,0,0,Ke.width,Ke.height,Ze,Ie,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,pt,Ke.width,Ke.height,0,Ze,Ie,Ke.data)}}else{st?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ze,Ie,xe[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,pt,Ze,Ie,xe[K]);for(let Re=0;Re<X.length;Re++){let be=X[Re];st?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,0,0,Ze,Ie,be.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,pt,Ze,Ie,be.image[K])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),Z.__version=ne.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version}function Be(F,M,k,Q,ne,Z){let Ue=o.convert(k.format,k.colorSpace),Me=o.convert(k.type),Pe=v(k.internalFormat,Ue,Me,k.colorSpace),gt=i.get(M),le=i.get(k);if(le.__renderTarget=M,!gt.__hasExternalTextures){let xe=Math.max(1,M.width>>Z),Xe=Math.max(1,M.height>>Z);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,Pe,xe,Xe,M.depth,0,Ue,Me,null):t.texImage2D(ne,Z,Pe,xe,Xe,0,Ue,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ft(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ne,le.__webglTexture,0,ut(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ne,le.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(F,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,F),M.depthBuffer){let Q=M.depthTexture,ne=Q&&Q.isDepthTexture?Q.type:null,Z=y(M.stencilBuffer,ne),Ue=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=ut(M);ft(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,Z,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,F)}else{let Q=M.textures;for(let ne=0;ne<Q.length;ne++){let Z=Q[ne],Ue=o.convert(Z.format,Z.colorSpace),Me=o.convert(Z.type),Pe=v(Z.internalFormat,Ue,Me,Z.colorSpace),gt=ut(M);k&&ft(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Pe,M.width,M.height):ft(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,Pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(F,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ee(M.depthTexture,0);let ne=Q.__webglTexture,Z=ut(M);if(M.depthTexture.format===lo)ft(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(M.depthTexture.format===go)ft(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Qe(F){let M=i.get(F),k=F.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==F.depthTexture){let Q=F.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",ne)};Q.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=Q}if(F.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");qe(M.__webglFramebuffer,F)}else if(k){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=n.createRenderbuffer(),Se(M.__webglDepthbuffer[Q],F,!1);else{let ne=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Se(M.__webglDepthbuffer,F,!1);else{let Q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(F,M,k){let Q=i.get(F);M!==void 0&&Be(Q.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Qe(F)}function Wt(F){let M=F.texture,k=i.get(F),Q=i.get(M);F.addEventListener("dispose",R);let ne=F.textures,Z=F.isWebGLCubeRenderTarget===!0,Ue=ne.length>1;if(Ue||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=M.version,r.memory.textures++),Z){k.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[Me]=[];for(let Pe=0;Pe<M.mipmaps.length;Pe++)k.__webglFramebuffer[Me][Pe]=n.createFramebuffer()}else k.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Me=0;Me<M.mipmaps.length;Me++)k.__webglFramebuffer[Me]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let Me=0,Pe=ne.length;Me<Pe;Me++){let gt=i.get(ne[Me]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),r.memory.textures++)}if(F.samples>0&&ft(F)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Me=0;Me<ne.length;Me++){let Pe=ne[Me];k.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Me]);let gt=o.convert(Pe.format,Pe.colorSpace),le=o.convert(Pe.type),xe=v(Pe.internalFormat,gt,le,Pe.colorSpace,F.isXRRenderTarget===!0),Xe=ut(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,xe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,k.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(k.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),lt(n.TEXTURE_CUBE_MAP,M);for(let Me=0;Me<6;Me++)if(M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)Be(k.__webglFramebuffer[Me][Pe],F,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe);else Be(k.__webglFramebuffer[Me],F,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Me=0,Pe=ne.length;Me<Pe;Me++){let gt=ne[Me],le=i.get(gt);t.bindTexture(n.TEXTURE_2D,le.__webglTexture),lt(n.TEXTURE_2D,gt),Be(k.__webglFramebuffer,F,gt,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),m(gt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Me=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,Q.__webglTexture),lt(Me,M),M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)Be(k.__webglFramebuffer[Pe],F,M,n.COLOR_ATTACHMENT0,Me,Pe);else Be(k.__webglFramebuffer,F,M,n.COLOR_ATTACHMENT0,Me,0);m(M)&&f(Me),t.unbindTexture()}F.depthBuffer&&Qe(F)}function mt(F){let M=F.textures;for(let k=0,Q=M.length;k<Q;k++){let ne=M[k];if(m(ne)){let Z=A(F),Ue=i.get(ne).__webglTexture;t.bindTexture(Z,Ue),f(Z),t.unbindTexture()}}}let $t=[],O=[];function Vn(F){if(F.samples>0){if(ft(F)===!1){let M=F.textures,k=F.width,Q=F.height,ne=n.COLOR_BUFFER_BIT,Z=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(F),Me=M.length>1;if(Me)for(let Pe=0;Pe<M.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Pe=0;Pe<M.length;Pe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let gt=i.get(M[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,k,Q,0,0,k,Q,ne,n.NEAREST),l===!0&&($t.length=0,O.length=0,$t.push(n.COLOR_ATTACHMENT0+Pe),F.depthBuffer&&F.resolveDepthBuffer===!1&&($t.push(Z),O.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Pe=0;Pe<M.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let gt=i.get(M[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,gt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let M=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ut(F){return Math.min(s.maxSamples,F.samples)}function ft(F){let M=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ve(F){let M=r.render.frame;h.get(F)!==M&&(h.set(F,M),F.update())}function Ut(F,M){let k=F.colorSpace,Q=F.format,ne=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||k!==es&&k!==Xi&&(Et.getTransfer(k)===Ft?(Q!==ei||ne!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Ge(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=ee,this.setTexture2DArray=Y,this.setTexture3D=he,this.setTextureCube=q,this.rebindTextures=ct,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Vn,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=ft}function cE(n,e){function t(i,s=Xi){let o,r=Et.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===Hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yd)return n.BYTE;if(i===Zd)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===Dh)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Jd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===ei)return n.RGBA;if(i===Kd)return n.LUMINANCE;if(i===jd)return n.LUMINANCE_ALPHA;if(i===lo)return n.DEPTH_COMPONENT;if(i===go)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===Oh)return n.RED_INTEGER;if(i===eu)return n.RG;if(i===Nh)return n.RG_INTEGER;if(i===zh)return n.RGBA_INTEGER;if(i===ca||i===ha||i===da||i===ua)if(r===Ft)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ca)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ca)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===Tc||i===Sc||i===Mc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===vc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===bc||i===wc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===_c||i===bc)return r===Ft?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===wc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Cc||i===Fc||i===Pc||i===xc||i===Ic||i===Lc||i===Dc||i===Hc||i===Bc||i===Uc||i===Oc||i===Nc||i===zc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Rc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return r===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fa||i===kc||i===Gc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===fa)return r===Ft?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tu||i===Vc||i===Wc||i===Xc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===fa)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Vc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var rh=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ie=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hE={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let E of e.hand.values()){let m=t.getJointPose(E,i),f=this._getHandJoint(c,E);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hE)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uE=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Cn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:dE,fragmentShader:uE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new ue(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends $i{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,E=new ah,m=t.getContextAttributes(),f=null,A=null,v=[],y=[],I=new ae,C=null,R=new fn;R.viewport=new xt;let P=new fn;P.viewport=new xt;let b=[R,P],S=new rh,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let de=v[$];return de===void 0&&(de=new tr,v[$]=de),de.getTargetRaySpace()},this.getControllerGrip=function($){let de=v[$];return de===void 0&&(de=new tr,v[$]=de),de.getGripSpace()},this.getHand=function($){let de=v[$];return de===void 0&&(de=new tr,v[$]=de),de.getHandSpace()};function z($){let de=y.indexOf($.inputSource);if(de===-1)return;let Be=v[de];Be!==void 0&&(Be.update($.inputSource,$.frame,c||r),Be.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ee);for(let $=0;$<v.length;$++){let de=y[$];de!==null&&(y[$]=null,v[$].disconnect(de))}L=null,N=null,E.reset(),e.setRenderTarget(f),p=null,u=null,d=null,s=null,A=null,Dt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ee),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new hn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,Be=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?go:lo,Be=m.stencil?mo:Ri);let qe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:o};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new hn(u.textureWidth,u.textureHeight,{format:ei,type:wi,depthTexture:new Ao(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ee($){for(let de=0;de<$.removed.length;de++){let Be=$.removed[de],Se=y.indexOf(Be);Se>=0&&(y[Se]=null,v[Se].disconnect(Be))}for(let de=0;de<$.added.length;de++){let Be=$.added[de],Se=y.indexOf(Be);if(Se===-1){for(let Qe=0;Qe<v.length;Qe++)if(Qe>=y.length){y.push(Be),Se=Qe;break}else if(y[Qe]===null){y[Qe]=Be,Se=Qe;break}if(Se===-1)break}let qe=v[Se];qe&&qe.connect(Be)}}let Y=new x,he=new x;function q($,de,Be){Y.setFromMatrixPosition(de.matrixWorld),he.setFromMatrixPosition(Be.matrixWorld);let Se=Y.distanceTo(he),qe=de.projectionMatrix.elements,Qe=Be.projectionMatrix.elements,ct=qe[14]/(qe[10]-1),Wt=qe[14]/(qe[10]+1),mt=(qe[9]+1)/qe[5],$t=(qe[9]-1)/qe[5],O=(qe[8]-1)/qe[0],Vn=(Qe[8]+1)/Qe[0],ut=ct*O,ft=ct*Vn,Ve=Se/(-O+Vn),Ut=Ve*-O;if(de.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ut),$.translateZ(Ve),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),qe[10]===-1)$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Ge=ct+Ve,F=Wt+Ve,M=ut-Ut,k=ft+(Se-Ut),Q=mt*Wt/F*Ge,ne=$t*Wt/F*Ge;$.projectionMatrix.makePerspective(M,k,Q,ne,Ge,F),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Te($,de){de===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(de.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let de=$.near,Be=$.far;E.texture!==null&&(E.depthNear>0&&(de=E.depthNear),E.depthFar>0&&(Be=E.depthFar)),S.near=P.near=R.near=de,S.far=P.far=R.far=Be,(L!==S.near||N!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,N=S.far),R.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,S.layers.mask=R.layers.mask|P.layers.mask;let Se=$.parent,qe=S.cameras;Te(S,Se);for(let Qe=0;Qe<qe.length;Qe++)Te(qe[Qe],Se);qe.length===2?q(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),Fe($,S,Se)};function Fe($,de,Be){Be===null?$.matrix.copy(de.matrixWorld):($.matrix.copy(Be.matrixWorld),$.matrix.invert(),$.matrix.multiply(de.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ga*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(S)};let Ne=null;function lt($,de){if(h=de.getViewerPose(c||r),g=de,h!==null){let Be=h.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let Se=!1;Be.length!==S.cameras.length&&(S.cameras.length=0,Se=!0);for(let Qe=0;Qe<Be.length;Qe++){let ct=Be[Qe],Wt=null;if(p!==null)Wt=p.getViewport(ct);else{let $t=d.getViewSubImage(u,ct);Wt=$t.viewport,Qe===0&&(e.setRenderTargetTextures(A,$t.colorTexture,u.ignoreDepthValues?void 0:$t.depthStencilTexture),e.setRenderTarget(A))}let mt=b[Qe];mt===void 0&&(mt=new fn,mt.layers.enable(Qe),mt.viewport=new xt,b[Qe]=mt),mt.matrix.fromArray(ct.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ct.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Qe===0&&(S.matrix.copy(mt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Se===!0&&S.cameras.push(mt)}let qe=s.enabledFeatures;if(qe&&qe.includes("depth-sensing")){let Qe=d.getDepthInformation(Be[0]);Qe&&Qe.isValid&&Qe.texture&&E.init(e,Qe,s.renderState)}}for(let Be=0;Be<v.length;Be++){let Se=y[Be],qe=v[Be];Se!==null&&qe!==void 0&&qe.update(Se,de,c||r)}Ne&&Ne($,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}let Dt=new au;Dt.setAnimationLoop(lt),this.setAnimationLoop=function($){Ne=$},this.dispose=function(){}}},ms=new ui,fE=new It;function pE(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,ru(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,A,v,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),E(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,A,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),v=A.envMap,y=A.envMapRotation;v&&(m.envMap.value=v,ms.copy(y),ms.x*=-1,ms.y*=-1,ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(fE.makeRotationFromEuler(ms)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function E(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mE(n,e,t,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,v){let y=v.program;i.uniformBlockBinding(A,y)}function c(A,v){let y=s[A.id];y===void 0&&(g(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",m));let I=v.program;i.updateUBOMapping(A,I);let C=e.render.frame;o[A.id]!==C&&(u(A),o[A.id]=C)}function h(A){let v=d();A.__bindingPointIndex=v;let y=n.createBuffer(),I=A.__size,C=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function d(){for(let A=0;A<a;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let v=s[A.id],y=A.uniforms,I=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,R=y.length;C<R;C++){let P=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,S=P.length;b<S;b++){let L=P[b];if(p(L,C,b,I)===!0){let N=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],W=0;for(let ee=0;ee<z.length;ee++){let Y=z[ee],he=E(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,N+W,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,W),W+=he.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,v,y,I){let C=A.value,R=v+"_"+y;if(I[R]===void 0)return typeof C=="number"||typeof C=="boolean"?I[R]=C:I[R]=C.clone(),!0;{let P=I[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return I[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(A){let v=A.uniforms,y=0,I=16;for(let R=0,P=v.length;R<P;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,L=b.length;S<L;S++){let N=b[S],z=Array.isArray(N.value)?N.value:[N.value];for(let W=0,ee=z.length;W<ee;W++){let Y=z[W],he=E(Y),q=y%I,Te=q%he.boundary,Fe=q+Te;y+=Te,Fe!==0&&I-Fe<he.storage&&(y+=I-Fe),N.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=he.storage}}}let C=y%I;return C>0&&(y+=I-C),A.__size=y,A.__cache={},this}function E(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function m(A){let v=A.target;v.removeEventListener("dispose",m);let y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function f(){for(let A in s)n.deleteBuffer(s[A]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}var Ra=class{constructor(e={}){let{canvas:t=vp(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),E=new Int32Array(4),m=null,f=null,A=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=di,this.toneMappingExposure=1;let y=this,I=!1,C=0,R=0,P=null,b=-1,S=null,L=new xt,N=new xt,z=null,W=new oe(0),ee=0,Y=t.width,he=t.height,q=1,Te=null,Fe=null,Ne=new xt(0,0,Y,he),lt=new xt(0,0,Y,he),Dt=!1,$=new rr,de=!1,Be=!1,Se=new It,qe=new It,Qe=new x,ct=new xt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function $t(){return P===null?q:1}let O=i;function Vn(w,B){return t.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ih}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let B="webgl2";if(O=Vn(B,w),O===null)throw Vn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ut,ft,Ve,Ut,Ge,F,M,k,Q,ne,Z,Ue,Me,Pe,gt,le,xe,Xe,Ze,Ie,pt,st,Ht,H;function ve(){ut=new x2(O),ut.init(),st=new cE(O,ut),ft=new b2(O,ut,e,st),Ve=new rE(O,ut),ft.reverseDepthBuffer&&u&&Ve.buffers.depth.setReversed(!0),Ut=new D2(O),Ge=new Yg,F=new lE(O,ut,Ve,Ge,ft,st,Ut),M=new R2(y),k=new P2(y),Q=new kp(O),Ht=new M2(O,Q),ne=new I2(O,Q,Ut,Ht),Z=new B2(O,ne,Q,Ut),Ze=new H2(O,ft,F),le=new w2(Ge),Ue=new qg(y,M,k,ut,ft,Ht,le),Me=new pE(y,Ge),Pe=new $g,gt=new tE(ut),Xe=new S2(y,M,k,Ve,Z,p,l),xe=new sE(y,Z,ft),H=new mE(O,Ut,ft,Ve),Ie=new _2(O,ut,Ut),pt=new L2(O,ut,Ut),Ut.programs=Ue.programs,y.capabilities=ft,y.extensions=ut,y.properties=Ge,y.renderLists=Pe,y.shadowMap=xe,y.state=Ve,y.info=Ut}ve();let X=new lh(y,O);this.xr=X,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(Y,he,!1))},this.getSize=function(w){return w.set(Y,he)},this.setSize=function(w,B,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,he=B,t.width=Math.floor(w*q),t.height=Math.floor(B*q),G===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Y*q,he*q).floor()},this.setDrawingBufferSize=function(w,B,G){Y=w,he=B,q=G,t.width=Math.floor(w*G),t.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,B,G,V){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,B,G,V),Ve.viewport(L.copy(Ne).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(lt)},this.setScissor=function(w,B,G,V){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,B,G,V),Ve.scissor(N.copy(lt).multiplyScalar(q).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(w){Ve.setScissorTest(Dt=w)},this.setOpaqueSort=function(w){Te=w},this.setTransparentSort=function(w){Fe=w},this.getClearColor=function(w){return w.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(w=!0,B=!0,G=!0){let V=0;if(w){let U=!1;if(P!==null){let ce=P.texture.format;U=ce===zh||ce===Nh||ce===Oh}if(U){let ce=P.texture.type,we=ce===wi||ce===Ri||ce===or||ce===mo||ce===Hh||ce===Bh,Le=Xe.getClearColor(),De=Xe.getClearAlpha(),$e=Le.r,je=Le.g,He=Le.b;we?(g[0]=$e,g[1]=je,g[2]=He,g[3]=De,O.clearBufferuiv(O.COLOR,0,g)):(E[0]=$e,E[1]=je,E[2]=He,E[3]=De,O.clearBufferiv(O.COLOR,0,E))}else V|=O.COLOR_BUFFER_BIT}B&&(V|=O.DEPTH_BUFFER_BIT),G&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Pe.dispose(),gt.dispose(),Ge.dispose(),M.dispose(),k.dispose(),Z.dispose(),Ht.dispose(),H.dispose(),Ue.dispose(),X.dispose(),X.removeEventListener("sessionstart",_0),X.removeEventListener("sessionend",b0),cs.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Ut.autoReset,B=xe.enabled,G=xe.autoUpdate,V=xe.needsUpdate,U=xe.type;ve(),Ut.autoReset=w,xe.enabled=B,xe.autoUpdate=G,xe.needsUpdate=V,xe.type=U}function be(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ke(w){let B=w.target;B.removeEventListener("dispose",Ke),Zt(B)}function Zt(w){gn(w),Ge.remove(w)}function gn(w){let B=Ge.get(w).programs;B!==void 0&&(B.forEach(function(G){Ue.releaseProgram(G)}),w.isShaderMaterial&&Ue.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,V,U,ce){B===null&&(B=Wt);let we=U.isMesh&&U.matrixWorld.determinant()<0,Le=xf(w,B,G,V,U);Ve.setMaterial(V,we);let De=G.index,$e=1;if(V.wireframe===!0){if(De=ne.getWireframeAttribute(G),De===void 0)return;$e=2}let je=G.drawRange,He=G.attributes.position,At=je.start*$e,Bt=(je.start+je.count)*$e;ce!==null&&(At=Math.max(At,ce.start*$e),Bt=Math.min(Bt,(ce.start+ce.count)*$e)),De!==null?(At=Math.max(At,0),Bt=Math.min(Bt,De.count)):He!=null&&(At=Math.max(At,0),Bt=Math.min(Bt,He.count));let Ot=Bt-At;if(Ot<0||Ot===1/0)return;Ht.setup(U,V,Le,G,De);let wn,_t=Ie;if(De!==null&&(wn=Q.get(De),_t=pt,_t.setIndex(wn)),U.isMesh)V.wireframe===!0?(Ve.setLineWidth(V.wireframeLinewidth*$t()),_t.setMode(O.LINES)):_t.setMode(O.TRIANGLES);else if(U.isLine){let Oe=V.linewidth;Oe===void 0&&(Oe=1),Ve.setLineWidth(Oe*$t()),U.isLineSegments?_t.setMode(O.LINES):U.isLineLoop?_t.setMode(O.LINE_LOOP):_t.setMode(O.LINE_STRIP)}else U.isPoints?_t.setMode(O.POINTS):U.isSprite&&_t.setMode(O.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)_t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))_t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Oe=U._multiDrawStarts,mi=U._multiDrawCounts,bt=U._multiDrawCount,Jn=De?Q.get(De).bytesPerElement:1,zs=Ge.get(V).currentProgram.getUniforms();for(let Bn=0;Bn<bt;Bn++)zs.setValue(O,"_gl_DrawID",Bn),_t.render(Oe[Bn]/Jn,mi[Bn])}else if(U.isInstancedMesh)_t.renderInstances(At,Ot,U.count);else if(G.isInstancedBufferGeometry){let Oe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,mi=Math.min(G.instanceCount,Oe);_t.renderInstances(At,Ot,mi)}else _t.render(At,Ot)};function Ct(w,B,G){w.transparent===!0&&w.side===wt&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,xr(w,B,G),w.side=Zi,w.needsUpdate=!0,xr(w,B,G),w.side=wt):xr(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),f=gt.get(G),f.init(B),v.push(f),G.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),w!==G&&w.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ce=U.material;if(ce)if(Array.isArray(ce))for(let we=0;we<ce.length;we++){let Le=ce[we];Ct(Le,G,U),V.add(Le)}else Ct(ce,G,U),V.add(ce)}),v.pop(),f=null,V},this.compileAsync=function(w,B,G=null){let V=this.compile(w,B,G);return new Promise(U=>{function ce(){if(V.forEach(function(we){Ge.get(we).currentProgram.isReady()&&V.delete(we)}),V.size===0){U(w);return}setTimeout(ce,10)}ut.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let $n=null;function pi(w){$n&&$n(w)}function _0(){cs.stop()}function b0(){cs.start()}let cs=new au;cs.setAnimationLoop(pi),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(w){$n=w,X.setAnimationLoop(w),w===null?cs.stop():cs.start()},X.addEventListener("sessionstart",_0),X.addEventListener("sessionend",b0),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,P),f=gt.get(w,v.length),f.init(B),v.push(f),qe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(qe),Be=this.localClippingEnabled,de=le.init(this.clippingPlanes,Be),m=Pe.get(w,A.length),m.init(),A.push(m),X.enabled===!0&&X.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&bl(ce,B,-1/0,y.sortObjects)}bl(w,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Te,Fe),mt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,mt&&Xe.addToRenderList(m,w),this.info.render.frame++,de===!0&&le.beginShadows();let G=f.state.shadowsArray;xe.render(G,w,B),de===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,U=m.transmissive;if(f.setupLights(),B.isArrayCamera){let ce=B.cameras;if(U.length>0)for(let we=0,Le=ce.length;we<Le;we++){let De=ce[we];R0(V,U,w,De)}mt&&Xe.render(w);for(let we=0,Le=ce.length;we<Le;we++){let De=ce[we];w0(m,w,De,De.viewport)}}else U.length>0&&R0(V,U,w,B),mt&&Xe.render(w),w0(m,w,B);P!==null&&(F.updateMultisampleRenderTarget(P),F.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,B),Ht.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],de===!0&&le.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function bl(w,B,G,V){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){V&&ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qe);let we=Z.update(w),Le=w.material;Le.visible&&m.push(w,we,Le,G,ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let we=Z.update(w),Le=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ct.copy(w.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ct.copy(we.boundingSphere.center)),ct.applyMatrix4(w.matrixWorld).applyMatrix4(qe)),Array.isArray(Le)){let De=we.groups;for(let $e=0,je=De.length;$e<je;$e++){let He=De[$e],At=Le[He.materialIndex];At&&At.visible&&m.push(w,we,At,G,ct.z,He)}}else Le.visible&&m.push(w,we,Le,G,ct.z,null)}}let ce=w.children;for(let we=0,Le=ce.length;we<Le;we++)bl(ce[we],B,G,V)}function w0(w,B,G,V){let U=w.opaque,ce=w.transmissive,we=w.transparent;f.setupLightsView(G),de===!0&&le.setGlobalState(y.clippingPlanes,G),V&&Ve.viewport(L.copy(V)),U.length>0&&Pr(U,B,G),ce.length>0&&Pr(ce,B,G),we.length>0&&Pr(we,B,G),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function R0(w,B,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Fn:wi,minFilter:vs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));let ce=f.state.transmissionRenderTarget[V.id],we=V.viewport||L;ce.setSize(we.z,we.w);let Le=y.getRenderTarget();y.setRenderTarget(ce),y.getClearColor(W),ee=y.getClearAlpha(),ee<1&&y.setClearColor(16777215,.5),y.clear(),mt&&Xe.render(G);let De=y.toneMapping;y.toneMapping=di;let $e=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),de===!0&&le.setGlobalState(y.clippingPlanes,V),Pr(w,G,V),F.updateMultisampleRenderTarget(ce),F.updateRenderTargetMipmap(ce),ut.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let He=0,At=B.length;He<At;He++){let Bt=B[He],Ot=Bt.object,wn=Bt.geometry,_t=Bt.material,Oe=Bt.group;if(_t.side===wt&&Ot.layers.test(V.layers)){let mi=_t.side;_t.side=cn,_t.needsUpdate=!0,C0(Ot,G,V,wn,_t,Oe),_t.side=mi,_t.needsUpdate=!0,je=!0}}je===!0&&(F.updateMultisampleRenderTarget(ce),F.updateRenderTargetMipmap(ce))}y.setRenderTarget(Le),y.setClearColor(W,ee),$e!==void 0&&(V.viewport=$e),y.toneMapping=De}function Pr(w,B,G){let V=B.isScene===!0?B.overrideMaterial:null;for(let U=0,ce=w.length;U<ce;U++){let we=w[U],Le=we.object,De=we.geometry,$e=V===null?we.material:V,je=we.group;Le.layers.test(G.layers)&&C0(Le,B,G,De,$e,je)}}function C0(w,B,G,V,U,ce){w.onBeforeRender(y,B,G,V,U,ce),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(y,B,G,V,w,ce),U.transparent===!0&&U.side===wt&&U.forceSinglePass===!1?(U.side=cn,U.needsUpdate=!0,y.renderBufferDirect(G,B,V,U,w,ce),U.side=Zi,U.needsUpdate=!0,y.renderBufferDirect(G,B,V,U,w,ce),U.side=wt):y.renderBufferDirect(G,B,V,U,w,ce),w.onAfterRender(y,B,G,V,U,ce)}function xr(w,B,G){B.isScene!==!0&&(B=Wt);let V=Ge.get(w),U=f.state.lights,ce=f.state.shadowsArray,we=U.state.version,Le=Ue.getParameters(w,U.state,ce,B,G),De=Ue.getProgramCacheKey(Le),$e=V.programs;V.environment=w.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(w.isMeshStandardMaterial?k:M).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,$e===void 0&&(w.addEventListener("dispose",Ke),$e=new Map,V.programs=$e);let je=$e.get(De);if(je!==void 0){if(V.currentProgram===je&&V.lightsStateVersion===we)return P0(w,Le),je}else Le.uniforms=Ue.getUniforms(w),w.onBeforeCompile(Le,y),je=Ue.acquireProgram(Le,De),$e.set(De,je),V.uniforms=Le.uniforms;let He=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=le.uniform),P0(w,Le),V.needsLights=Lf(w),V.lightsStateVersion=we,V.needsLights&&(He.ambientLightColor.value=U.state.ambient,He.lightProbe.value=U.state.probe,He.directionalLights.value=U.state.directional,He.directionalLightShadows.value=U.state.directionalShadow,He.spotLights.value=U.state.spot,He.spotLightShadows.value=U.state.spotShadow,He.rectAreaLights.value=U.state.rectArea,He.ltc_1.value=U.state.rectAreaLTC1,He.ltc_2.value=U.state.rectAreaLTC2,He.pointLights.value=U.state.point,He.pointLightShadows.value=U.state.pointShadow,He.hemisphereLights.value=U.state.hemi,He.directionalShadowMap.value=U.state.directionalShadowMap,He.directionalShadowMatrix.value=U.state.directionalShadowMatrix,He.spotShadowMap.value=U.state.spotShadowMap,He.spotLightMatrix.value=U.state.spotLightMatrix,He.spotLightMap.value=U.state.spotLightMap,He.pointShadowMap.value=U.state.pointShadowMap,He.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=je,V.uniformsList=null,je}function F0(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=ho.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function P0(w,B){let G=Ge.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function xf(w,B,G,V,U){B.isScene!==!0&&(B=Wt),F.resetTextureUnits();let ce=B.fog,we=V.isMeshStandardMaterial?B.environment:null,Le=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:es,De=(V.isMeshStandardMaterial?k:M).get(V.envMap||we),$e=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,je=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),He=!!G.morphAttributes.position,At=!!G.morphAttributes.normal,Bt=!!G.morphAttributes.color,Ot=di;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ot=y.toneMapping);let wn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=wn!==void 0?wn.length:0,Oe=Ge.get(V),mi=f.state.lights;if(de===!0&&(Be===!0||w!==S)){let Wn=w===S&&V.id===b;le.setState(V,w,Wn)}let bt=!1;V.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==mi.state.version||Oe.outputColorSpace!==Le||U.isBatchedMesh&&Oe.batching===!1||!U.isBatchedMesh&&Oe.batching===!0||U.isBatchedMesh&&Oe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Oe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Oe.instancing===!1||!U.isInstancedMesh&&Oe.instancing===!0||U.isSkinnedMesh&&Oe.skinning===!1||!U.isSkinnedMesh&&Oe.skinning===!0||U.isInstancedMesh&&Oe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Oe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Oe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Oe.instancingMorph===!1&&U.morphTexture!==null||Oe.envMap!==De||V.fog===!0&&Oe.fog!==ce||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==le.numPlanes||Oe.numIntersection!==le.numIntersection)||Oe.vertexAlphas!==$e||Oe.vertexTangents!==je||Oe.morphTargets!==He||Oe.morphNormals!==At||Oe.morphColors!==Bt||Oe.toneMapping!==Ot||Oe.morphTargetsCount!==_t)&&(bt=!0):(bt=!0,Oe.__version=V.version);let Jn=Oe.currentProgram;bt===!0&&(Jn=xr(V,B,U));let zs=!1,Bn=!1,ko=!1,Nt=Jn.getUniforms(),oi=Oe.uniforms;if(Ve.useProgram(Jn.program)&&(zs=!0,Bn=!0,ko=!0),V.id!==b&&(b=V.id,Bn=!0),zs||S!==w){Ve.buffers.depth.getReversed()?(Se.copy(w.projectionMatrix),Sp(Se),Mp(Se),Nt.setValue(O,"projectionMatrix",Se)):Nt.setValue(O,"projectionMatrix",w.projectionMatrix),Nt.setValue(O,"viewMatrix",w.matrixWorldInverse);let Ui=Nt.map.cameraPosition;Ui!==void 0&&Ui.setValue(O,Qe.setFromMatrixPosition(w.matrixWorld)),ft.logarithmicDepthBuffer&&Nt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Nt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Bn=!0,ko=!0)}if(U.isSkinnedMesh){Nt.setOptional(O,U,"bindMatrix"),Nt.setOptional(O,U,"bindMatrixInverse");let Wn=U.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Nt.setValue(O,"boneTexture",Wn.boneTexture,F))}U.isBatchedMesh&&(Nt.setOptional(O,U,"batchingTexture"),Nt.setValue(O,"batchingTexture",U._matricesTexture,F),Nt.setOptional(O,U,"batchingIdTexture"),Nt.setValue(O,"batchingIdTexture",U._indirectTexture,F),Nt.setOptional(O,U,"batchingColorTexture"),U._colorsTexture!==null&&Nt.setValue(O,"batchingColorTexture",U._colorsTexture,F));let Go=G.morphAttributes;if((Go.position!==void 0||Go.normal!==void 0||Go.color!==void 0)&&Ze.update(U,G,Jn),(Bn||Oe.receiveShadow!==U.receiveShadow)&&(Oe.receiveShadow=U.receiveShadow,Nt.setValue(O,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(oi.envMap.value=De,oi.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(oi.envMapIntensity.value=B.environmentIntensity),Bn&&(Nt.setValue(O,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&If(oi,ko),ce&&V.fog===!0&&Me.refreshFogUniforms(oi,ce),Me.refreshMaterialUniforms(oi,V,q,he,f.state.transmissionRenderTarget[w.id]),ho.upload(O,F0(Oe),oi,F)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ho.upload(O,F0(Oe),oi,F),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Nt.setValue(O,"center",U.center),Nt.setValue(O,"modelViewMatrix",U.modelViewMatrix),Nt.setValue(O,"normalMatrix",U.normalMatrix),Nt.setValue(O,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Wn=V.uniformsGroups;for(let Ui=0,Oi=Wn.length;Ui<Oi;Ui++){let x0=Wn[Ui];H.update(x0,Jn),H.bind(x0,Jn)}}return Jn}function If(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Lf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,G){Ge.get(w.texture).__webglTexture=B,Ge.get(w.depthTexture).__webglTexture=G;let V=Ge.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let G=Ge.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,G=0){P=w,C=B,R=G;let V=!0,U=null,ce=!1,we=!1;if(w){let De=Ge.get(w);if(De.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(De.__webglFramebuffer===void 0)F.setupRenderTarget(w);else if(De.__hasExternalTextures)F.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(De.__boundDepthTexture!==He){if(He!==null&&Ge.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(w)}}let $e=w.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(we=!0);let je=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[B])?U=je[B][G]:U=je[B],ce=!0):w.samples>0&&F.useMultisampledRTT(w)===!1?U=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?U=je[G]:U=je,L.copy(w.viewport),N.copy(w.scissor),z=w.scissorTest}else L.copy(Ne).multiplyScalar(q).floor(),N.copy(lt).multiplyScalar(q).floor(),z=Dt;if(Ve.bindFramebuffer(O.FRAMEBUFFER,U)&&V&&Ve.drawBuffers(w,U),Ve.viewport(L),Ve.scissor(N),Ve.setScissorTest(z),ce){let De=Ge.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,De.__webglTexture,G)}else if(we){let De=Ge.get(w.texture),$e=B||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.__webglTexture,G||0,$e)}b=-1},this.readRenderTargetPixels=function(w,B,G,V,U,ce,we){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){Ve.bindFramebuffer(O.FRAMEBUFFER,Le);try{let De=w.texture,$e=De.format,je=De.type;if(!ft.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-V&&G>=0&&G<=w.height-U&&O.readPixels(B,G,V,U,st.convert($e),st.convert(je),ce)}finally{let De=P!==null?Ge.get(P).__webglFramebuffer:null;Ve.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,V,U,ce,we){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){let De=w.texture,$e=De.format,je=De.type;if(!ft.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-V&&G>=0&&G<=w.height-U){Ve.bindFramebuffer(O.FRAMEBUFFER,Le);let He=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.bufferData(O.PIXEL_PACK_BUFFER,ce.byteLength,O.STREAM_READ),O.readPixels(B,G,V,U,st.convert($e),st.convert(je),0);let At=P!==null?Ge.get(P).__webglFramebuffer:null;Ve.bindFramebuffer(O.FRAMEBUFFER,At);let Bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Tp(O,Bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ce),O.deleteBuffer(He),O.deleteSync(Bt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,G=0){w.isTexture!==!0&&(jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-G),U=Math.floor(w.image.width*V),ce=Math.floor(w.image.height*V),we=B!==null?B.x:0,Le=B!==null?B.y:0;F.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,we,Le,U,ce),Ve.unbindTexture()},this.copyTextureToTexture=function(w,B,G=null,V=null,U=0){w.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],B=arguments[2],U=arguments[3]||0,G=null);let ce,we,Le,De,$e,je,He,At,Bt,Ot=w.isCompressedTexture?w.mipmaps[U]:w.image;G!==null?(ce=G.max.x-G.min.x,we=G.max.y-G.min.y,Le=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,$e=G.min.y,je=G.isBox3?G.min.z:0):(ce=Ot.width,we=Ot.height,Le=Ot.depth||1,De=0,$e=0,je=0),V!==null?(He=V.x,At=V.y,Bt=V.z):(He=0,At=0,Bt=0);let wn=st.convert(B.format),_t=st.convert(B.type),Oe;B.isData3DTexture?(F.setTexture3D(B,0),Oe=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(F.setTexture2DArray(B,0),Oe=O.TEXTURE_2D_ARRAY):(F.setTexture2D(B,0),Oe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let mi=O.getParameter(O.UNPACK_ROW_LENGTH),bt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Jn=O.getParameter(O.UNPACK_SKIP_PIXELS),zs=O.getParameter(O.UNPACK_SKIP_ROWS),Bn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ot.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ot.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,De),O.pixelStorei(O.UNPACK_SKIP_ROWS,$e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,je);let ko=w.isDataArrayTexture||w.isData3DTexture,Nt=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let oi=Ge.get(w),Go=Ge.get(B),Wn=Ge.get(oi.__renderTarget),Ui=Ge.get(Go.__renderTarget);Ve.bindFramebuffer(O.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Oi=0;Oi<Le;Oi++)ko&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,U,je+Oi),w.isDepthTexture?(Nt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(B).__webglTexture,U,Bt+Oi),O.blitFramebuffer(De,$e,ce,we,He,At,ce,we,O.DEPTH_BUFFER_BIT,O.NEAREST)):Nt?O.copyTexSubImage3D(Oe,U,He,At,Bt+Oi,De,$e,ce,we):O.copyTexSubImage2D(Oe,U,He,At,Bt+Oi,De,$e,ce,we);Ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Nt?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Oe,U,He,At,Bt,ce,we,Le,wn,_t,Ot.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Oe,U,He,At,Bt,ce,we,Le,wn,Ot.data):O.texSubImage3D(Oe,U,He,At,Bt,ce,we,Le,wn,_t,Ot):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,U,He,At,ce,we,wn,_t,Ot.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,U,He,At,Ot.width,Ot.height,wn,Ot.data):O.texSubImage2D(O.TEXTURE_2D,U,He,At,ce,we,wn,_t,Ot);O.pixelStorei(O.UNPACK_ROW_LENGTH,mi),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Jn),O.pixelStorei(O.UNPACK_SKIP_ROWS,zs),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Bn),U===0&&B.generateMipmaps&&O.generateMipmap(Oe),Ve.unbindTexture()},this.copyTextureToTexture3D=function(w,B,G=null,V=null,U=0){return w.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,w=arguments[2],B=arguments[3],U=arguments[4]||0),jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,G,V,U)},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&F.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?F.setTextureCube(w,0):w.isData3DTexture?F.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?F.setTexture2DArray(w,0):F.setTexture2D(w,0),Ve.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,Ve.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}},Ae=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ca=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ch=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new x,Fa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array),o=Pt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends Fi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},to,Yo=new x,no=new x,io=new x,so=new ae,Zo=new ae,uu=new It,jr=new x,$o=new x,ea=new x,Pd=new ae,nc=new ae,xd=new ae,ar=class extends Qt{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ch(t,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new Fa(i,3,0,!1)),to.setAttribute("uv",new Fa(i,2,3,!1))}this.geometry=to,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;ta(jr.set(-.5,-.5,0),io,r,no,s,o),ta($o.set(.5,-.5,0),io,r,no,s,o),ta(ea.set(.5,.5,0),io,r,no,s,o),Pd.set(0,0),nc.set(1,0),xd.set(1,1);let a=e.ray.intersectTriangle(jr,$o,ea,!1,Yo);if(a===null&&(ta($o.set(-.5,.5,0),io,r,no,s,o),nc.set(0,1),a=e.ray.intersectTriangle(jr,ea,$o,!1,Yo),a===null))return;let l=e.ray.origin.distanceTo(Yo);l<e.near||l>e.far||t.push({distance:l,point:Yo.clone(),uv:qi.getInterpolation(Yo,jr,$o,ea,Pd,nc,xd,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ta(n,e,t,i,s,o){so.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Zo.x=o*so.x-s*so.y,Zo.y=s*so.x+o*so.y):Zo.copy(so),n.copy(e),n.x+=Zo.x,n.y+=Zo.y,n.applyMatrix4(uu)}var hh=class extends Cn{constructor(e=null,t=1,i=1,s,o,r,a,l,c=Nn,h=Nn,d,u){super(null,r,a,l,c,h,s,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pa=class extends nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new It,Id=new It,na=[],Ld=new Ci,gE=new It,Jo=new D,Qo=new Qi,xa=class extends D{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oo),Ld.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(Ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oo),Qo.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),e.ray.intersectsSphere(Qo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,oo),Id.multiplyMatrices(i,oo),Jo.matrixWorld=Id,Jo.raycast(e,na);for(let r=0,a=na.length;r<a;r++){let l=na[r];l.instanceId=o,l.object=this,t.push(l)}na.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(s*this.count),s,this.count,Uh,ci));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var To=class extends Fi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dd=new It,dh=new va,ia=new Qi,sa=new x,lr=class extends Qt{constructor(e=new qt,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),ia.radius+=o,e.ray.intersectsSphere(ia)===!1)return;Dd.copy(s).invert(),dh.copy(e.ray).applyMatrix4(Dd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,E=p;g<E;g++){let m=c.getX(g);sa.fromBufferAttribute(d,m),Hd(sa,m,l,s,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,E=p;g<E;g++)sa.fromBufferAttribute(d,g),Hd(sa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Hd(n,e,t,i,s,o,r){let a=dh.distanceSqToPoint(n);if(a<t){let l=new x;dh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var zn=class extends Cn{constructor(e,t,i,s,o,r,a,l,c){super(e,t,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);let h=i[s],u=i[s+1]-h,p=(r-h)/u;return(s+p)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new ae:new x);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new x,s=[],o=[],r=[],a=new x,l=new It;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new x)}o[0]=new x,r[0]=new x;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(An(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(t===!0){let p=Math.acos(An(o[0].dot(o[e]),-1,1));p/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cr=class extends qn{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uh=class extends cr{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let n=0,e=0,t=0,i=0;function s(o,r,a,l){n=o,e=a,t=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,p*=h,s(r,a,u,p)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}var oa=new x,ic=new Gh,sc=new Gh,oc=new Gh,Pi=class extends qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new x){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(oa.subVectors(s[0],s[1]).add(s[0]),c=oa);let d=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(oa.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=oa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),E=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);E<1e-4&&(E=1),g<1e-4&&(g=E),m<1e-4&&(m=E),ic.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,E,m),sc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,E,m),oc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,E,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),sc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),oc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(ic.calc(l),sc.calc(l),oc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new x().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bd(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+r)*l+(-3*t+3*i-2*o-r)*a+o*n+t}function EE(n,e){let t=1-n;return t*t*e}function yE(n,e){return 2*(1-n)*n*e}function AE(n,e){return n*n*e}function nr(n,e,t,i){return EE(n,e)+yE(n,t)+AE(n,i)}function vE(n,e){let t=1-n;return t*t*t*e}function TE(n,e){let t=1-n;return 3*t*t*n*e}function SE(n,e){return 3*(1-n)*n*n*e}function ME(n,e){return n*n*n*e}function ir(n,e,t,i,s){return vE(n,e)+TE(n,t)+SE(n,i)+ME(n,s)}var Ia=class extends qn{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(ir(e,s.x,o.x,r.x,a.x),ir(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fh=class extends qn{constructor(e=new x,t=new x,i=new x,s=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new x){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(ir(e,s.x,o.x,r.x,a.x),ir(e,s.y,o.y,r.y,a.y),ir(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends qn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ph=class extends qn{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends qn{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(nr(e,s.x,o.x,r.x),nr(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends qn{constructor(e=new x,t=new x,i=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new x){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(nr(e,s.x,o.x,r.x),nr(e,s.y,o.y,r.y),nr(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(Bd(a,l.x,c.x,h.x,d.x),Bd(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:Pi,CubicBezierCurve:Ia,CubicBezierCurve3:fh,EllipseCurve:cr,LineCurve:La,LineCurve3:ph,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Ha,SplineCurve:Ba}),gh=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new mh[s.type]().fromJSON(s))}return this}},Ua=class extends gh{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new La(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new Da(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new Ia(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,o,r,a,l),this}absellipse(e,t,i,s,o,r,a,l){let c=new cr(e,t,i,s,o,r,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var rn=class n extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],l=[],c=new x,h=new ae;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tt=class n extends qt{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],d=[],u=[],p=[],g=0,E=[],m=i/2,f=0;A(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(p,2));function A(){let y=new x,I=new x,C=0,R=(t-e)/i;for(let P=0;P<=o;P++){let b=[],S=P/o,L=S*(t-e)+e;for(let N=0;N<=s;N++){let z=N/s,W=z*l+a,ee=Math.sin(W),Y=Math.cos(W);I.x=L*ee,I.y=-S*i+m,I.z=L*Y,d.push(I.x,I.y,I.z),y.set(ee,R,Y).normalize(),u.push(y.x,y.y,y.z),p.push(z,1-S),b.push(g++)}E.push(b)}for(let P=0;P<s;P++)for(let b=0;b<o;b++){let S=E[b][P],L=E[b+1][P],N=E[b+1][P+1],z=E[b][P+1];(e>0||b!==0)&&(h.push(S,L,z),C+=3),(t>0||b!==o-1)&&(h.push(L,N,z),C+=3)}c.addGroup(f,C,0),f+=C}function v(y){let I=g,C=new ae,R=new x,P=0,b=y===!0?e:t,S=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),g++;let L=g;for(let N=0;N<=s;N++){let W=N/s*l+a,ee=Math.cos(W),Y=Math.sin(W);R.x=b*Y,R.y=m*S,R.z=b*ee,d.push(R.x,R.y,R.z),u.push(0,S,0),C.x=ee*.5+.5,C.y=Y*.5*S+.5,p.push(C.x,C.y),g++}for(let N=0;N<s;N++){let z=I+N,W=L+N;y===!0?h.push(W,W+1,z):h.push(W+1,W,z),P+=3}c.addGroup(f,P,y===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class n extends tt{constructor(e=1,t=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oa=class n extends qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let o=[],r=[];a(s),c(i),h(),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(o.slice(),3)),this.setAttribute("uv",new ht(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let v=new x,y=new x,I=new x;for(let C=0;C<t.length;C+=3)p(t[C+0],v),p(t[C+1],y),p(t[C+2],I),l(v,y,I,A)}function l(A,v,y,I){let C=I+1,R=[];for(let P=0;P<=C;P++){R[P]=[];let b=A.clone().lerp(y,P/C),S=v.clone().lerp(y,P/C),L=C-P;for(let N=0;N<=L;N++)N===0&&P===C?R[P][N]=b:R[P][N]=b.clone().lerp(S,N/L)}for(let P=0;P<C;P++)for(let b=0;b<2*(C-P)-1;b++){let S=Math.floor(b/2);b%2===0?(u(R[P][S+1]),u(R[P+1][S]),u(R[P][S])):(u(R[P][S+1]),u(R[P+1][S+1]),u(R[P+1][S]))}}function c(A){let v=new x;for(let y=0;y<o.length;y+=3)v.x=o[y+0],v.y=o[y+1],v.z=o[y+2],v.normalize().multiplyScalar(A),o[y+0]=v.x,o[y+1]=v.y,o[y+2]=v.z}function h(){let A=new x;for(let v=0;v<o.length;v+=3){A.x=o[v+0],A.y=o[v+1],A.z=o[v+2];let y=m(A)/2/Math.PI+.5,I=f(A)/Math.PI+.5;r.push(y,1-I)}g(),d()}function d(){for(let A=0;A<r.length;A+=6){let v=r[A+0],y=r[A+2],I=r[A+4],C=Math.max(v,y,I),R=Math.min(v,y,I);C>.9&&R<.1&&(v<.2&&(r[A+0]+=1),y<.2&&(r[A+2]+=1),I<.2&&(r[A+4]+=1))}}function u(A){o.push(A.x,A.y,A.z)}function p(A,v){let y=A*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let A=new x,v=new x,y=new x,I=new x,C=new ae,R=new ae,P=new ae;for(let b=0,S=0;b<o.length;b+=9,S+=6){A.set(o[b+0],o[b+1],o[b+2]),v.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),C.set(r[S+0],r[S+1]),R.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),I.copy(A).add(v).add(y).divideScalar(3);let L=m(I);E(C,S+0,A,L),E(R,S+2,v,L),E(P,S+4,y,L)}}function E(A,v,y,I){I<0&&A.x===1&&(r[v]=A.x-1),y.x===0&&y.z===0&&(r[v]=I/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function f(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},kn=class n extends Oa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hr=class extends Ua{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ua().fromJSON(s))}return this}},_E={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,o=fu(n,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,u,p;if(i&&(o=FE(n,e,o,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return dr(o,r,t,a,l,p,0),r}};function fu(n,e,t,i,s){let o,r;if(s===zE(n,e,t,i)>0)for(o=e;o<t;o+=i)r=Ud(o,n[o],n[o+1],r);else for(o=t-i;o>=e;o-=i)r=Ud(o,n[o],n[o+1],r);return r&&Ya(r,r.next)&&(fr(r),r=r.next),r}function Ts(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ya(t,t.next)||Xt(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function dr(n,e,t,i,s,o,r){if(!n)return;!r&&o&&DE(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?wE(n,i,s,o):bE(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),fr(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=RE(Ts(n),e,t),dr(n,e,t,i,s,o,2)):r===2&&CE(n,e,t,i,s,o):dr(Ts(n),e,t,i,s,o,1);break}}}function bE(n){let e=n.prev,t=n,i=n.next;if(Xt(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,l=t.y,c=i.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&ao(s,a,o,l,r,c,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wE(n,e,t,i){let s=n.prev,o=n,r=n.next;if(Xt(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,d=o.y,u=r.y,p=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,E=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,f=Eh(p,g,e,t,i),A=Eh(E,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=f&&y&&y.z<=A;){if(v.x>=p&&v.x<=E&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&ao(a,h,l,d,c,u,v.x,v.y)&&Xt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&ao(a,h,l,d,c,u,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=E&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&ao(a,h,l,d,c,u,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=A;){if(y.x>=p&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&ao(a,h,l,d,c,u,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function RE(n,e,t){let i=n;do{let s=i.prev,o=i.next.next;!Ya(s,o)&&pu(s,i,i.next,o)&&ur(s,o)&&ur(o,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),fr(i),fr(i.next),i=n=o),i=i.next}while(i!==n);return Ts(i)}function CE(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&UE(r,a)){let l=mu(r,a);r=Ts(r,r.next),l=Ts(l,l.next),dr(r,e,t,i,s,o,0),dr(l,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function FE(n,e,t,i){let s=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*i,l=o<r-1?e[o+1]*i:n.length,c=fu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(BE(c));for(s.sort(PE),o=0;o<s.length;o++)t=xE(s[o],t);return t}function PE(n,e){return n.x-e.x}function xE(n,e){let t=IE(n,e);if(!t)return e;let i=mu(t,n);return Ts(i,i.next),Ts(t,t.next)}function IE(n,e){let t=e,i=-1/0,s,o=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&ao(r<c?o:i,r,l,c,r<c?i:o,r,t.x,t.y)&&(d=Math.abs(r-t.y)/(o-t.x),ur(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&LE(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function LE(n,e){return Xt(n.prev,n,e.prev)<0&&Xt(e.next,n,n.next)<0}function DE(n,e,t,i){let s=n;do s.z===0&&(s.z=Eh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,HE(s)}function HE(n){let e,t,i,s,o,r,a,l,c=1;do{for(t=n,n=null,o=null,r=0;t;){for(r++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;t=i}o.nextZ=null,c*=2}while(r>1);return n}function Eh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function BE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ao(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function UE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!OE(n,e)&&(ur(n,e)&&ur(e,n)&&NE(n,e)&&(Xt(n.prev,n,e.prev)||Xt(n,e.prev,e))||Ya(n,e)&&Xt(n.prev,n,n.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ya(n,e){return n.x===e.x&&n.y===e.y}function pu(n,e,t,i){let s=aa(Xt(n,e,t)),o=aa(Xt(n,e,i)),r=aa(Xt(t,i,n)),a=aa(Xt(t,i,e));return!!(s!==o&&r!==a||s===0&&ra(n,t,e)||o===0&&ra(n,i,e)||r===0&&ra(t,n,i)||a===0&&ra(t,e,i))}function ra(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function aa(n){return n>0?1:n<0?-1:0}function OE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ur(n,e){return Xt(n.prev,n,n.next)<0?Xt(n,e,n.next)>=0&&Xt(n,n.prev,e)>=0:Xt(n,e,n.prev)<0||Xt(n,n.next,e)<0}function NE(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function mu(n,e){let t=new yh(n.i,n.x,n.y),i=new yh(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function Ud(n,e,t,i){let s=new yh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zE(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var sr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];Od(e),Nd(i,e);let r=e.length;t.forEach(Od);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Nd(i,t[l]);let a=_E.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function Od(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Nd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Na=class n extends Oa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var za=class n extends qt{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new x,g=new ae;for(let E=0;E<=s;E++){for(let m=0;m<=i;m++){let f=o+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let E=0;E<s;E++){let m=E*(i+1);for(let f=0;f<i;f++){let A=f+m,v=A,y=A+i+1,I=A+i+2,C=A+1;a.push(v,y,C),a.push(y,I,C)}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ka=class n extends qt{constructor(e=new hr([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],o=[],r=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(r,2));function c(h){let d=s.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;sr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let A=g[m];sr.isClockWise(A)===!0&&(g[m]=A.reverse())}let E=sr.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let A=g[m];p=p.concat(A)}for(let m=0,f=p.length;m<f;m++){let A=p[m];s.push(A.x,A.y,0),o.push(0,0,1),r.push(A.x,A.y)}for(let m=0,f=E.length;m<f;m++){let A=E[m],v=A[0]+d,y=A[1]+d,I=A[2]+d;i.push(v,y,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return kE(t,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};function kE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var nt=class n extends qt{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,h=[],d=new x,u=new x,p=[],g=[],E=[],m=[];for(let f=0;f<=i;f++){let A=[],v=f/i,y=0;f===0&&r===0?y=.5/t:f===i&&l===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){let C=I/t;d.x=-e*Math.cos(s+C*o)*Math.sin(r+v*a),d.y=e*Math.cos(r+v*a),d.z=e*Math.sin(s+C*o)*Math.sin(r+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),E.push(u.x,u.y,u.z),m.push(C+y,1-v),A.push(c++)}h.push(A)}for(let f=0;f<i;f++)for(let A=0;A<t;A++){let v=h[f][A+1],y=h[f][A],I=h[f+1][A],C=h[f+1][A+1];(f!==0||r>0)&&p.push(v,y,C),(f!==i-1||l<Math.PI)&&p.push(y,I,C)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(E,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class n extends qt{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],l=[],c=[],h=new x,d=new x,u=new x;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let E=g/s*o,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(E),d.y=(e+t*Math.cos(m))*Math.sin(E),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let E=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,A=(s+1)*p+g;r.push(E,m,A),r.push(m,f,A)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ji=class n extends qt{constructor(e=new Ha(new x(-1,-1,0),new x(-1,1,0),new x(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new x,l=new x,c=new ae,h=new x,d=[],u=[],p=[],g=[];E(),this.setIndex(g),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(p,2));function E(){for(let v=0;v<t;v++)m(v);m(o===!1?t:0),A(),f()}function m(v){h=e.getPointAt(v/t,h);let y=r.normals[v],I=r.binormals[v];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,P=Math.sin(R),b=-Math.cos(R);l.x=b*y.x+P*I.x,l.y=b*y.y+P*I.y,l.z=b*y.z+P*I.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let I=(s+1)*(v-1)+(y-1),C=(s+1)*v+(y-1),R=(s+1)*v+y,P=(s+1)*(v-1)+y;g.push(I,C,P),g.push(C,R,P)}}function A(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new mh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var _e=class extends Fi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function la(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function GE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var So=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ah=class extends So{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:H0,endingEnd:H0}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case B0:o=e,a=2*t-i;break;case U0:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case B0:r=e,l=2*i-t;break;case U0:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),E=g*g,m=E*g,f=-u*m+2*u*E-u*g,A=(1+u)*m+(-1.5-2*u)*E+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*E+.5*g,y=p*m-p*E;for(let I=0;I!==a;++I)o[I]=f*r[h+I]+A*r[c+I]+v*r[l+I]+y*r[d+I];return o}},vh=class extends So{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*d+r[l+u]*h;return o}},Th=class extends So{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ah(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pa:t=this.InterpolantFactoryMethodDiscrete;break;case qc:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&GE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let E=t[d+g];if(E!==t[u+g]||E!==t[p+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let d=a*i,u=r*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=qc;var Ss=class extends ti{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=pa;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends ti{};Sh.prototype.ValueTypeName="color";var Mh=class extends ti{};Mh.prototype.ValueTypeName="number";var _h=class extends So{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ji.slerpFlat(o,0,r,c-a,r,c,l);return o}},Ga=class extends ti{InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ti{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=pa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends ti{};bh.prototype.ValueTypeName="vector";var wh=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},VE=new wh,Rh=class{constructor(e){this.manager=e!==void 0?e:VE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ge=class extends Mo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new It,zd=new x,kd=new x,pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kd),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ch=class extends pr{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=ga*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},_n=class extends Mo{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gd=new It,Ko=new x,ac=new x,Fh=class extends pr{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Ko.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ko),ac.copy(i.position),ac.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ac),i.updateMatrixWorld(),s.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd)}},We=class extends Mo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ph=class extends pr{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fi=class extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Va=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vd(){return 0}var Vh="\\[\\]\\.:\\/",WE=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",XE="[^"+Vh.replace("\\.","")+"]",qE=/((?:WC+[\/:])*)/.source.replace("WC",Wh),YE=/(WCOD+)?/.source.replace("WCOD",XE),ZE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),$E=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),JE=new RegExp("^"+qE+YE+ZE+$E+"$"),QE=["material","materials","bones","map"],xh=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(WE,"")}static parseTrackName(e){let t=JE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);QE.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=xh;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XA=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);var Za={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},KE=new yo(-1,1,1,-1,0,1),Xh=class extends qt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},jE=new Xh,Ro=class{constructor(e){this._mesh=new D(jE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var _s=class extends xi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bo.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ro(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var mr=class extends xi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},$a=class extends xi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ja=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ae);this._width=i.width,this._height=i.height,t=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _s(Za),this.copyPass.material.blending=hi,this.clock=new Va}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}mr!==void 0&&(r instanceof mr?i=!0:r instanceof $a&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Co=class n extends xi{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new oe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(o,r,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new hn(o,r,{type:Fn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new hn(o,r,{type:Fn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}let a=gu;this.highPassUniforms=bo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ae(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Za;this.copyUniforms=bo.clone(h.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new oe,this.oldClearAlpha=1,this.basic=new Ye,this.fsQuad=new Ro(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ae(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new dn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Co.BlurDirectionX=new ae(1,0);Co.BlurDirectionY=new ae(0,1);var bs=1280,ws=720;function ye(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Rs=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Lt=(n,e,t)=>n+(e-n)*t,Rt=(n,e,t)=>{let i=Rs((t-n)/(e-n));return i*i*(3-2*i)};var ey=n=>(n=Rs(n),n*n*(3-2*n));function Ka(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=ey((e-n[t-1][0])/(n[t][0]-n[t-1][0])),s=n[t-1][1],o=n[t][1];return Array.isArray(s)?s.map((r,a)=>Lt(r,o[a],i)):Lt(s,o,i)}return n[n.length-1][1]}var ty={uniforms:{tColor:{value:null},tDepth:{value:null},near:{value:.1},far:{value:400},focus:{value:6},range:{value:3},maxBlur:{value:22},res:{value:new ae(bs,ws)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tColor,tDepth;uniform float near,far,focus,range,maxBlur;uniform vec2 res;
  float lin(float z){float n=z*2.-1.;return 2.*near*far/(far+near-n*(far-near));}
  float coc(vec2 uv){float d=lin(texture2D(tDepth,uv).r);return clamp((d-focus)/(d<focus?range*.6:range),-1.,1.);}
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
  void main(){float c0=coc(vUv);float r0=abs(c0)*maxBlur;vec3 sum=texture2D(tColor,vUv).rgb;float w=1.;float rot=hash(vUv*res)*6.283;
    const float G=2.39996;for(int i=1;i<72;i++){float fi=float(i);float r=sqrt(fi/72.)*maxBlur;float an=fi*G+rot;vec2 uv=vUv+vec2(cos(an),sin(an))*r/res;float c=coc(uv);float rs=abs(c)*maxBlur;
      float k=c<c0?smoothstep(r-1.5,r+1.5,rs):smoothstep(r-1.5,r+1.5,r0);sum+=texture2D(tColor,uv).rgb*k;w+=k;}
    gl_FragColor=vec4(sum/w,1.);}`},ny={uniforms:{tDiffuse:{value:null},vig:{value:.42},exposure:{value:1},grain:{value:.016},frame:{value:0},tint:{value:new oe(1,1,1)},sat:{value:1},flash:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float vig,exposure,grain,frame,sat,flash;uniform vec3 tint;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+frame)*43758.5453);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb*exposure*tint;c=aces(c*.88);
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
    vec2 q=(vUv-.5)*vec2(.86,1.);float v=smoothstep(.32,.86,length(q));c*=1.-vig*v;
    c=pow(c,vec3(1./2.2));c+=(rnd(vUv*vec2(1280.,720.))-.5)*grain;c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`},Qa=class{constructor(e){let t=this.r=new Ra({canvas:e,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.setPixelRatio(1),t.setSize(bs,ws,!1),t.shadowMap.enabled=!0,t.shadowMap.type=Lh,t.toneMapping=di,t.outputColorSpace=es;let i=new Ao(bs,ws);i.type=Ri,this.rt=new hn(bs,ws,{type:Fn,samples:2,depthTexture:i}),this.composer=new Ja(t,new hn(bs,ws,{type:Fn})),this.dof=new _s(ty,"tDummy"),this.dof.uniforms.tColor.value=this.rt.texture,this.dof.uniforms.tDepth.value=i,this.bloom=new Co(new ae(bs/2,ws/2),.45,.75,.82),this.grade=new _s(ny),this.composer.addPass(this.dof),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.shots=[]}add(e){this.shots.push(e)}render(e){let t=this.shots.find(r=>e>=r.t0&&e<r.t1)||this.shots[this.shots.length-1];t.update(e,e-t.t0,this);let i=t.update(e,e-t.t0,this)||{},s=this.dof.uniforms,o=this.grade.uniforms;s.near.value=t.camera.near,s.far.value=t.camera.far,s.focus.value=i.focus??6,s.range.value=i.range??3,s.maxBlur.value=i.blur??20,this.bloom.strength=i.bloom??.45,this.bloom.threshold=i.bloomT??.82,this.bloom.radius=i.bloomR??.75,o.vig.value=i.vig??.42,o.exposure.value=i.exposure??1,o.sat.value=i.sat??1,o.flash.value=i.flash??0,o.frame.value=Math.floor(e*30)%97,o.tint.value.set(i.tint??"#ffffff"),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(t.scene,t.camera),this.r.setRenderTarget(null),this.composer.render()}};function Eu(n,e,t,i=40){let s=new Ca;s.background=new oe(t);let o=new fn(i,bs/ws,.08,400);return{t0:n,t1:e,scene:s,camera:o,update(){return{}}}}function yu(n,e,t,i=0){n.position.set(e[0],e[1],e[2]),n.up.set(Math.sin(i),Math.cos(i),0),n.lookAt(t[0],t[1],t[2])}var xn=1/420,qh=new Map;function In(n,e,t,i){if(qh.has(n))return qh.get(n);let s=document.createElement("canvas");s.width=e*2,s.height=t*2;let o=s.getContext("2d");o.scale(2,2),o.lineJoin="round",o.lineCap="round",i(o,e,t);let r=new zn(s);return r.colorSpace=zt,r.anisotropy=8,r.generateMipmaps=!0,r.premultiplyAlpha=!1,qh.set(n,r),r}var Tt=n=>new Path2D(n);function un(n,e,t){n.save(),n.fillStyle=t,n.fill(e),n.restore()}function ni(n,e,t,i,s,...o){let r=n.createLinearGradient(e,t,i,s);return o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),r}var iy={hero:{a:"#43C4B4",b:"#27998C",c:"#1F7C72",s:"#6FDCCB",kind:"hoodie",cuff:"#2A9F93"},jaleco:{a:"#F6F4EE",b:"#D9D6CE",c:"#B9B6AE",s:"#FFFFFF",kind:"coat",cuff:"#E9E6DE",pants:"#2E3648"},terno2:{a:"#3C4C72",b:"#2A3756",c:"#1E2842",s:"#6D80A8",kind:"suit",cuff:"#F2EFE8"},terno3:{a:"#6A3A44",b:"#4C2830",c:"#381D23",s:"#8F5A66",kind:"suit",cuff:"#F2EFE8"},avental:{a:"#D2483A",b:"#AE3429",c:"#8A261D",s:"#EF7E70",kind:"hoodie",cuff:"#8A261D"},terno:{a:"#2E3442",b:"#1C2029",c:"#14171e",s:"#566072",kind:"suit",cuff:"#F2EFE8"},rosa:{a:"#F08AA0",b:"#D66A86",c:"#B44F6C",s:"#F9B6C4",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF3DA"},amarelo:{a:"#F7CC58",b:"#E3A92F",c:"#C78F22",s:"#FFE596",kind:"blouse",cuff:"#111",pants:"#59607a"},verde:{a:"#8EAE86",b:"#6F9068",c:"#58744f",s:"#B6CFAE",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF8E6"},azul:{a:"#6F97C4",b:"#4C729F",c:"#3A5A82",s:"#A3C2E0",kind:"blouse",cuff:"#111",pants:"#3a3f55"},laranja:{a:"#F2A766",b:"#DD8A45",c:"#BC6F2E",s:"#FBCB9B",kind:"hoodie",cuff:"#BC6F2E"},roxo:{a:"#A98AD0",b:"#8667B0",c:"#6D5093",s:"#CDB6E6",kind:"dress",cuff:"#111",belt:"#F2F0E6",flora:"#F6E4FF"}};function sy(n,e){return In("torso_"+e,300,320,t=>{if(t.translate(150,20),n.kind==="hoodie"){let i=Tt("M-92 34 Q-60 2 0 -2 Q60 2 92 34 Q106 130 104 262 L-104 262 Q-106 130 -92 34Z");un(t,i,ni(t,-100,0,100,260,n.a,n.b)),t.fillStyle=n.c,t.globalAlpha=.3,t.fill(Tt("M60 20 Q100 40 104 262 L52 262 Q70 150 60 20Z")),t.globalAlpha=1,t.fillStyle=n.b,t.fill(Tt("M-70 26 Q0 92 70 26 Q84 44 72 70 Q0 118 -72 70 Q-84 44 -70 26Z")),t.fillStyle=n.c,t.fill(Tt("M-44 22 Q0 -4 44 22 Q30 62 0 66 Q-30 62 -44 22Z")),t.strokeStyle="#F4F4EE",t.lineWidth=5,t.beginPath(),t.moveTo(-18,66),t.lineTo(-20,126),t.moveTo(18,66),t.lineTo(20,126),t.stroke(),t.fillStyle="#F4F4EE",t.beginPath(),t.arc(-20,130,4.5,0,7),t.arc(20,130,4.5,0,7),t.fill(),t.fillStyle=n.b,t.strokeStyle=n.c,t.lineWidth=3.5;let s=Tt("M-62 164 L62 164 L78 240 L-78 240Z");t.fill(s),t.stroke(s),t.fillStyle=n.c,t.fillRect(-104,240,208,24),t.strokeStyle=n.b,t.lineWidth=2.5;for(let o=-100;o<104;o+=10)t.beginPath(),t.moveTo(o,242),t.lineTo(o,263),t.stroke()}else if(n.kind==="suit"){un(t,Tt("M-92 26 Q-46 4 0 4 Q46 4 92 26 Q104 130 100 280 L-100 280 Q-104 130 -92 26Z"),ni(t,-100,0,100,280,n.a,n.b)),t.strokeStyle="#ffffff10",t.lineWidth=2;for(let i=-92;i<96;i+=13)t.beginPath(),t.moveTo(i,30),t.lineTo(i,280),t.stroke();t.fillStyle="#F4F2EA",t.fill(Tt("M-34 6 L34 6 L10 138 L-10 138Z")),t.fillStyle="#39AE9F",t.fill(Tt("M-13 16 L13 16 L8 30 L18 116 L0 138 L-18 116 L-8 30Z")),t.strokeStyle="#8FDCCF",t.lineWidth=2;for(let i=0;i<4;i++)t.beginPath(),t.moveTo(-10,52+i*20),t.lineTo(10,44+i*20),t.stroke();t.fillStyle=n.c,t.fill(Tt("M-34 6 L-58 22 L-46 66 L-8 146 L-12 150 L-34 6Z")),t.fill(Tt("M34 6 L58 22 L46 66 L8 146 L12 150 L34 6Z")),t.fillStyle="#39AE9F",t.fill(Tt("M-70 86 L-34 86 L-46 70 L-58 70Z")),t.fillStyle="#0d0f14",t.beginPath(),t.arc(0,176,7,0,7),t.arc(0,216,7,0,7),t.fill()}else if(n.kind==="coat")un(t,Tt("M-88 26 Q-44 4 0 4 Q44 4 88 26 Q100 150 104 292 L-104 292 Q-100 150 -88 26Z"),ni(t,-100,0,100,290,n.a,n.b)),t.fillStyle="#39AE9F",t.fill(Tt("M-30 6 L30 6 L12 118 L-12 118Z")),t.fillStyle="#20273a",t.fillRect(-13,16,26,100),t.fillStyle=n.c,t.fill(Tt("M-30 6 L-54 24 L-30 78 L-6 128 L-12 134Z")),t.fill(Tt("M30 6 L54 24 L30 78 L6 128 L12 134Z")),t.strokeStyle=n.c,t.lineWidth=3,t.beginPath(),t.moveTo(0,130),t.lineTo(0,292),t.stroke(),t.strokeRect(-76,188,54,46),t.strokeRect(22,188,54,46),t.fillStyle="#3F6FB0",t.fillRect(44,182,5,26),t.fillStyle="#C9361F",t.fillRect(56,182,5,22);else if(n.kind==="dress"){un(t,Tt("M-62 14 Q-30 26 0 26 Q30 26 62 14 Q78 40 58 96 L54 118 L-54 118 L-58 96 Q-78 40 -62 14Z"),ni(t,-60,0,60,120,n.a,n.b)),un(t,Tt("M-52 118 L52 118 Q90 190 116 292 Q0 312 -116 292 Q-90 190 -52 118Z"),ni(t,-100,120,100,300,n.a,n.b)),t.fillStyle=n.belt,t.fillRect(-58,104,116,20);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;t.fillStyle=n.flora;for(let o=0;o<34;o++){let r=34+s()*250,a=r<118?52:52+(r-118)*.36,l=(s()*2-1)*a;if(!(r>100&&r<128))for(let c=0;c<5;c++)t.beginPath(),t.arc(l+Math.cos(c*1.256)*5,r+Math.sin(c*1.256)*5,3.2,0,7),t.fill()}}else un(t,Tt("M-74 18 Q-30 30 0 30 Q30 30 74 18 Q88 110 74 196 L-74 196 Q-88 110 -74 18Z"),ni(t,-70,0,70,200,n.a,n.b)),t.fillStyle="#0a0a12",t.fill(Tt("M-22 26 L22 26 L0 64Z")),un(t,Tt("M-68 196 L68 196 L74 276 L-74 276Z"),n.pants||"#555",null),t.fillStyle=n.belt||n.c,t.fillRect(-70,192,140,12)})}function Au(n,e,t){return In("sl_"+e+t,90,170,i=>{if(i.translate(45,10),n.kind==="dress"||n.kind==="blouse"){t==="u"?(un(i,Tt("M-26 -2 Q0 -16 26 -2 Q32 34 22 54 Q0 62 -22 54 Q-32 34 -26 -2Z"),ni(i,-26,0,26,50,n.a,n.b)),i.fillStyle="#17161e",i.fillRect(-7,48,14,100)):(un(i,Tt("M-8 -4 L8 -4 L8 136 L-8 136Z"),"#17161e",n.kind?"#FFE9C8":null,3),i.fillStyle="#3a3a48",i.fillRect(-2,0,3,130));return}let s=134,o=t==="u"?27:23,r=t==="u"?23:18;un(i,Tt(`M${-o} 4 Q0 -22 ${o} 4 L${r} ${s} Q0 ${s+16} ${-r} ${s}Z`),ni(i,-o,0,o,0,n.a,n.b)),i.fillStyle=n.s,i.globalAlpha=.5,i.fill(Tt(`M${-o+8} 10 L${-o+16} 6 L${-r+13} ${s-6} L${-r+6} ${s-4}Z`)),i.globalAlpha=1,t==="f"&&(i.fillStyle=n.cuff,i.fill(Tt(`M-20 ${s-14} Q0 ${s-4} 20 ${s-14} L19 ${s+6} Q0 ${s+16} -19 ${s+6}Z`)))})}function oy(){return In("hand",90,100,n=>{n.translate(45,14);let e=Tt("M-20 0 Q-30 22 -26 44 L-22 72 Q-16 80 -11 70 L-10 50 L-6 78 Q0 86 5 76 L5 50 L12 72 Q18 78 22 68 L18 40 L32 44 Q40 38 32 28 L18 8 Q2 -6 -20 0Z");un(n,e,ni(n,-20,0,20,70,"#34343F","#1C1C25"),"#FFE9C8",4),n.strokeStyle="#4a4a58",n.lineWidth=2,n.beginPath(),n.moveTo(-12,18),n.quadraticCurveTo(0,8,12,16),n.stroke()})}function vu(n){return In("leg"+n,50,160,e=>{e.translate(25,6),e.fillStyle="#191922",e.beginPath(),e.roundRect(-9,-6,18,158,9),e.fill(),e.fillStyle="#46465a",e.fillRect(-2.5,2,3,140)})}function ry(){return In("foot",80,40,n=>{n.translate(26,6),un(n,Tt("M-13 -2 L13 -2 Q40 6 42 22 L-14 22Z"),"#20202A","#FFE9C8",3),n.fillStyle="#E8E4DA",n.fillRect(-14,19,56,5)})}function ay(n="round"){return In("head"+n,300,300,e=>{e.translate(150,150);let t=new Path2D;t.arc(0,0,118,0,7);let i=e.createRadialGradient(10,-46,2,0,0,122);i.addColorStop(0,"#2C2E44"),i.addColorStop(.42,"#14141F"),i.addColorStop(1,"#08080E"),e.fillStyle=i,e.fill(t),e.save(),e.clip(t),e.globalAlpha=.1,e.fillStyle="#9fa4d8",e.beginPath(),e.ellipse(-4,-98,70,16,0,0,7),e.fill(),e.restore()})}var Mu={open(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,18,27,e*.06,0,7),n.fill()},look(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(11,0,18,26,0,0,7),n.fill()},lookl(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(-11,0,18,26,0,0,7),n.fill()},down(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,16,18,22,0,0,7),n.fill()},wide(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,-2,23,33,0,0,7),n.fill()},small(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,10,14,0,0,7),n.fill()},happy(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,8),n.quadraticCurveTo(0,-24,22,8),n.stroke()},shut(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,-6),n.quadraticCurveTo(0,18,22,-6),n.stroke()},flat(n,e){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,2),n.lineTo(22,2),n.stroke()},smug(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-22,-6),n.lineTo(22,-6),n.quadraticCurveTo(20,24,0,24),n.quadraticCurveTo(-20,24,-22,-6),n.fill()},sad(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,e>0?-14:2),n.lineTo(19,e>0?2:-14),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,e>0?-14:2),n.fill()},angry(n,e){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,e>0?6:-14),n.lineTo(19,e>0?-14:6),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,e>0?6:-14),n.fill()},heart(n,e){n.fillStyle="#F0728C",n.beginPath(),n.moveTo(0,22),n.bezierCurveTo(-34,-2,-18,-30,0,-10),n.bezierCurveTo(18,-30,34,-2,0,22),n.fill()}};function ly(n,e){return In("eye_"+n+(e?"L":""),300,300,t=>{t.translate(150,150),[-1,1].forEach(i=>{t.save(),t.translate(i*42,0),Mu[n](t,i),e&&(t.strokeStyle="#F6EFE6",t.lineWidth=3.5,[0,1,2].forEach(s=>{t.beginPath(),t.moveTo(i*(8+s*6),-22+s*3),t.quadraticCurveTo(i*(16+s*7),-34+s*2,i*(26+s*6),-36+s*5),t.stroke()})),t.restore()}),e&&(t.fillStyle="#E8667F55",[-1,1].forEach(i=>{t.beginPath(),t.ellipse(i*48,40,26,13,0,0,7),t.fill()}))})}function cy(n,e,t){return In("hair_"+n+e,420,500,i=>{if(i.translate(210,170),n==="long"){let s=Tt("M-130 -24 Q-136 -146 0 -152 Q136 -146 130 -24 Q150 120 128 250 Q0 276 -128 250 Q-150 120 -130 -24Z");un(i,s,ni(i,-120,-150,120,250,e,t||e)),i.strokeStyle="#ffffff30",i.lineWidth=7,[[-90,-100,-118,180],[-60,-128,-70,40],[86,-100,112,200],[54,-130,70,60],[10,-146,20,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.25,(r+l)/2,a,l),i.stroke()})}if(n==="bun"){let s=new Path2D;s.arc(0,-152,46,0,7),un(i,s,e);let o=Tt("M-126 -24 Q-128 -128 0 -132 Q128 -128 126 -24 Q124 14 114 34 Q90 -40 0 -60 Q-90 -40 -114 34 Q-124 14 -126 -24Z");un(i,o,e),i.strokeStyle="#ffffff33",i.lineWidth=6,i.beginPath(),i.moveTo(-60,-112),i.quadraticCurveTo(-10,-128,40,-112),i.stroke()}if(n==="afro"){let s=(o,r,a)=>{let l=new Path2D;l.arc(o,r,a,0,7),un(i,l,e)};[[-118,-20,52],[-104,-82,56],[-58,-130,58],[0,-148,60],[58,-130,58],[104,-82,56],[118,-20,52],[-118,40,44],[118,40,44]].forEach(o=>s(...o)),i.strokeStyle="#ffffff22",i.lineWidth=4,[[-70,-120],[-10,-140],[60,-118],[100,-70],[-100,-66]].forEach(([o,r])=>{i.beginPath(),i.arc(o,r,26,3.6,5.4),i.stroke()})}if(n==="bob"){let s=Tt("M-128 -20 Q-132 -146 0 -150 Q132 -146 128 -20 Q130 74 104 104 L-104 104 Q-130 74 -128 -20Z");un(i,s,ni(i,0,-150,0,100,e,t||e)),i.strokeStyle="#ffffff30",i.lineWidth=6,[[-80,-110,-112,70],[78,-112,110,70],[0,-142,4,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.22,(r+l)/2,a,l),i.stroke()})}n==="old"&&[[-1],[1]].forEach(([s])=>{[[118,-30,40],[132,18,44],[112,62,34],[92,-66,30]].forEach(([o,r,a])=>{let l=new Path2D;l.arc(s*o,r,a,0,7),un(i,l,"#E9E9EF")})})})}var Tu=(n,e={})=>new Ye({map:n,alphaTest:.5,alphaToCoverage:!0,side:wt,...e}),Su=new Map,Yh=new Map,hy=[];function dy(n){if(Yh.has(n))return Yh.get(n);let e=n.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d"),s=7;for(let r=0;r<16;r++){let a=r/16*6.283;i.drawImage(e,Math.cos(a)*s,Math.sin(a)*s)}i.globalCompositeOperation="source-in",i.fillStyle="#FFFFFF",i.fillRect(0,0,t.width,t.height);let o=new zn(t);return o.colorSpace=zt,o.anisotropy=8,Yh.set(n,o),o}function Pn(n,e,t,i,s,o=0,r,a=!1){let l=new ue(e*xn,t*xn);l.translate((e/2-i)*xn,(s-t/2)*xn,0);let c=Tu(n);r.push(c);let h=new D(l,c);if(h.position.z=o,h.castShadow=!0,!a){let u=Tu(dy(n),{color:"#FFE9C8"});hy.push(u);let p=new D(l,u);p.position.z=-.045-o,h.add(p)}let d=Su.get(n);return d||(d=new Ki({depthPacking:_o,map:n,alphaTest:.5,side:wt}),Su.set(n,d)),h.customDepthMaterial=d,h}function uy(){return In("blob",128,128,n=>{let e=n.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"#000000AA"),e.addColorStop(.55,"#00000055"),e.addColorStop(1,"#00000000"),n.fillStyle=e,n.fillRect(0,0,128,128)})}function fy(){return In("halo",256,512,n=>{let e=n.createRadialGradient(128,256,10,128,256,128);e.addColorStop(0,"#FFE6C0"),e.addColorStop(.62,"#FFE6C066"),e.addColorStop(1,"#FFE6C000"),n.save(),n.translate(0,0),n.scale(1,2),n.translate(0,-128),n.fillStyle=e,n.fillRect(0,0,256,512),n.restore()})}function Zh(n={}){let e=iy[n.outfit||"hero"],t=n.outfit||"hero",i=new ie,s=[],o=new ie;i.add(o);let r=316,a=r+262,l={},c={};for(let[m,f,A]of[["L",-1,-.012],["R",1,-.01]]){let v=new ie;v.position.set(f*34*xn,r*xn,A);let y=new ie;y.position.y=-142*xn,v.add(Pn(vu(1),50,160,25,6,0,s)),y.add(Pn(vu(1),50,160,25,6,0,s));let I=Pn(ry(),80,40,26,6,.001,s);I.position.y=-142*xn,f<0&&(I.scale.x=-1),y.add(I),v.add(y),o.add(v),l[m]={th:v,shin:y}}let h=Pn(sy(e,t),300,320,150,20,0,s);h.position.y=(a+4)*xn,o.add(h);for(let[m,f,A]of[["L",-1,-.006],["R",1,.006]]){let v=new ie;v.position.set(f*(e.kind==="dress"?66:84)*xn,(a-24)*xn,A);let y=new ie;y.position.y=-124*xn,v.add(Pn(Au(e,t,"u"),90,170,45,10,0,s)),y.add(Pn(Au(e,t,"f"),90,170,45,10,.001,s));let I=Pn(oy(),90,100,45,14,.002,s);I.position.y=-128*xn,I.scale.set(f>0?-.8:.8,.8,1),y.add(I),v.add(y),o.add(v),c[m]={u:v,f:y,hand:I}}let d=new ie;if(d.position.set(0,(a+104)*xn,.02),o.add(d),n.hair){let m=Pn(cy(n.hair,n.hairc||"#4a2c1a",n.hairhi),420,500,210,170,-.03,s);d.add(m)}if(d.add(Pn(ay(),300,300,150,150,0,s)),n.hair&&n.hair!=="old"&&n.hair!=="afro"){let m=Pn(In("fringe_"+n.hair+(n.hairc||""),300,300,f=>{f.translate(150,150);let A=n.hairc||"#4a2c1a";f.fillStyle=A,f.fill(Tt(n.hair==="bun"?"M-122 -18 Q-120 -122 0 -124 Q120 -122 122 -18 Q70 -78 0 -84 Q-70 -78 -122 -18Z":"M-124 12 Q-126 -124 0 -126 Q126 -124 124 12 Q106 -44 44 -66 Q0 -76 -44 -66 Q-106 -44 -124 12Z")),f.strokeStyle="#ffffff2c",f.lineWidth=5,f.beginPath(),f.moveTo(-70,-92),f.quadraticCurveTo(-10,-114,54,-96),f.stroke()}),300,300,150,150,.003,s,!0);d.add(m)}if(n.lash){let m=Pn(In("earring",300,300,f=>{f.translate(150,150),[-1,1].forEach(A=>{f.strokeStyle="#F2C94C",f.lineWidth=6,f.beginPath(),f.arc(A*124,58,15,0,7),f.stroke()})}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}let u={};for(let m of Object.keys(Mu)){let f=Pn(ly(m,n.lash),300,300,150,150,.002,s,!0);f.castShadow=!1,f.visible=m==="open",d.add(f),u[m]=f}if(n.glasses){let m=Pn(In("glasses",300,300,f=>{f.translate(150,150),f.strokeStyle="#E4E6EC",f.lineWidth=7,f.beginPath(),f.arc(-42,0,36,0,7),f.stroke(),f.beginPath(),f.arc(42,0,36,0,7),f.stroke(),f.beginPath(),f.moveTo(-6,0),f.lineTo(6,0),f.stroke()}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}if(n.hat){let m=Pn(n.hat(In),300,300,150,150,.006,s);d.add(m)}let p=new D(new ue(1,.4),new Ye({map:uy(),transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.012,i.add(p);let g=null;n.glow&&(g=new D(new ue(2.1,3),new Ye({map:fy(),transparent:!0,depthWrite:!1,opacity:n.glow,blending:Rn,side:wt})),g.position.set(0,.95,-.09),o.add(g));let E={root:i,body:o,head:d,arms:c,legs:l,eyes:u,mats:s,torso:h,tint(m){s.forEach(f=>f.color.set(m))},eye(m){for(let f in u)u[f].visible=f===m},cheer(m,f=0,A=1){let v=m*6+f,y=Math.sin(v);E.pose({armL:[150+y*16*A,18+y*10],armR:[150-y*16*A,18-y*10],bob:Math.abs(Math.sin(v*.5))*.07*A,head:y*3,legL:[2,0],legR:[2,0]})},opacity(m){s.forEach(f=>{f.transparent=m<1,f.opacity=m,f.alphaTest=m<1?.02:.5,f.alphaToCoverage=m>=1,f.depthWrite=m>=1}),p.material.opacity=m,g&&(g.material.opacity=(n.glow||0)*m)},pose(m={}){let f=Math.PI/180,A=m.armL||[6,4],v=m.armR||[6,4],y=m.legL||[0,0],I=m.legR||[0,0];c.L.u.rotation.z=-A[0]*f,c.L.f.rotation.z=-A[1]*f,c.R.u.rotation.z=v[0]*f,c.R.f.rotation.z=v[1]*f,l.L.th.rotation.z=-y[0]*f,l.L.shin.rotation.z=-y[1]*f,l.R.th.rotation.z=I[0]*f,l.R.shin.rotation.z=I[1]*f,d.rotation.z=(m.head||0)*f,o.rotation.z=(m.lean||0)*f,o.position.y=m.bob||0;let C=m.squash||0;o.scale.set(1-C*.5,1+C,1)},walk(m,f=1,A=1){let v=m*6.4*f,y=Math.sin(v),I=Math.cos(v);E.pose({legL:[y*15*A,Math.max(0,-y)*26*A],legR:[-y*15*A,Math.max(0,y)*26*A],armL:[8-y*12*A,6],armR:[8+y*12*A,6],bob:Math.abs(I)*.03*A,head:y*2})},place(m,f,A=0,v=1){i.position.set(m,A,f),i.scale.setScalar(v)},face(m){let f=m.position;i.rotation.y=Math.atan2(f.x-i.position.x,f.z-i.position.z),p.rotation.z=-i.rotation.y}};return E.pose(),E}function fe(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let o=new zn(i);return o.colorSpace=zt,o.anisotropy=8,o}var Cs=(n,e={})=>new _e({color:n,roughness:.88,metalness:0,...e});function _(n,e,t,i,s=0,o=0,r=0,a=!0){let l=new D(new vn(n,e,t),typeof i=="string"?Cs(i):i);return l.position.set(s,o,r),l.castShadow=a,l.receiveShadow=!0,l}function ze(n,e,t=1){let i=fe(128,128,o=>{let r=o.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.25,"#ffffff66"),r.addColorStop(1,"#ffffff00"),o.fillStyle=r,o.fillRect(0,0,128,128)}),s=new ar(new vo({map:i,color:n,transparent:!0,depthWrite:!1,opacity:t,blending:Rn}));return s.scale.set(e,e,1),s}var _u=["#8C4A3C","#6E4152","#4F5A70","#9A6A48","#59685E","#7B3B3B"];function py(n,e,t,i,s,o=.42){let r=ye(n),a=256*e,l=300*t,c,h=fe(a,l,u=>{u.fillStyle=i,u.fillRect(0,0,a,l);for(let p=0;p<l;p+=12)for(let g=p/12%2*-14;g<a;g+=30)u.fillStyle=`rgba(${r()<.5?"255,235,215":"20,8,8"},${.03+r()*.07})`,u.fillRect(g,p,28,10);for(let p=0;p<t;p++)u.fillStyle="rgba(255,240,220,.14)",u.fillRect(0,p*300+292,a,8)}),d=fe(a,l,u=>{u.fillStyle="#000",u.fillRect(0,0,a,l);let p=h.image.getContext("2d");for(let g=0;g<t;g++)for(let E=0;E<e;E++){let m=E*256+56,f=g*300+60,A=144,v=196,y=r()<o,I=r();if(p.fillStyle="#E8E0CE",p.fillRect(m-9,f-9,A+18,v+18),p.fillStyle="rgba(0,0,0,.35)",p.fillRect(m-18,f+v+9,A+36,12),p.fillStyle="rgba(245,235,215,.8)",p.fillRect(m-18,f+v+6,A+36,8),p.fillStyle=s?y?"#F7C97F":"#1C2238":r()<.5?"#7E93A8":"#94A9B6",p.fillRect(m,f,A,v),y||!s){let C=y?I<.5?"#D69A6A":"#E7AC8C":"#D9D2BE";p.fillStyle=C,p.fillRect(m,f,26,v),p.fillRect(m+A-26,f,26,v)}s||(p.fillStyle="#ffffff30",p.beginPath(),p.moveTo(m+20,f+v),p.lineTo(m+90,f),p.lineTo(m+124,f),p.lineTo(m+54,f+v),p.fill()),p.fillStyle="#E8E0CE",p.fillRect(m+A/2-3,f,6,v),p.fillRect(m,f+v*.45,A,6),y&&s&&(u.fillStyle=I<.5?"#FFC47A":"#FFD79C",u.fillRect(m,f,A,v),u.fillStyle="#000",u.fillRect(m+A/2-3,f,6,v),u.fillRect(m,f+v*.45,A,6))}h.needsUpdate=!0});return d.colorSpace=zt,{map:h,emissiveMap:d}}function ts(n,e){let{x:t,z:i,w:s,d:o,floors:r=5,side:a=1,night:l=!0,col:c,shop:h}=e,d=ye(n),u=new ie,p=r*2.9+3.6,g=c||_u[Math.floor(d()*_u.length)],E=Math.max(2,Math.round(o/2.1)),m=py(n,E,r,g,l,e.lit??.42),f=new _e({map:m.map,emissiveMap:m.emissiveMap,emissive:new oe(l?.62:0,l?.56:0,l?.48:0),roughness:.95}),A=Cs(g),v=[a>0?f:A,a>0?A:f,Cs("#2c2730"),A,A,A],y=new D(new vn(s,r*2.9,o),v);y.position.set(t,3.6+r*1.45,i),y.castShadow=y.receiveShadow=!0,u.add(y),u.add(_(s+.5,.5,o+.5,"#3d3540",t,p+.25,i)),u.add(_(s+.3,.35,o+.3,g,t,3.6,i));let I=t+a*(s/2+.01);if(h){let C=fe(1024,180,L=>{L.fillStyle=h.bg,L.fillRect(0,0,1024,180),L.fillStyle="#ffffff22",L.fillRect(0,0,1024,8),L.font=`900 ${h.size||104}px ${h.font||"Fraunces"}`,L.textAlign="center",L.textBaseline="middle",L.fillStyle=h.fg||"#FFF4DC",L.shadowColor=h.fg||"#FFF4DC",L.shadowBlur=l?26:0,L.fillText(h.name,512,96)}),R=new D(new vn(.18,1.05,o-.3),[new _e({map:C,emissiveMap:C,emissive:new oe(l?.85:0,l?.85:0,l?.85:0)}),new _e({map:C,emissiveMap:C,emissive:new oe(l?.85:0,l?.85:0,l?.85:0)}),Cs("#222"),Cs("#222"),Cs("#222"),Cs("#222")]);R.position.set(I+a*.1,3.25,i),a>0&&(R.scale.z=-1),R.castShadow=!0,u.add(R);let P=fe(512,256,L=>{let N=L.createLinearGradient(0,0,0,256);N.addColorStop(0,h.win||"#F4C783"),N.addColorStop(1,"#D59A5C"),L.fillStyle=N,L.fillRect(0,0,512,256);let z=ye(n+9);for(let W=0;W<26;W++)L.fillStyle=["#C64236","#36AEA2","#EABA42","#D2728A","#4A86C7","#F6EFE6"][Math.floor(z()*6)],L.fillRect(z()*490,30+Math.floor(z()*3)*76,12+z()*26,52);for(let W of[84,160,236])L.fillStyle="#6b4530",L.fillRect(0,W,512,7)}),b=new _e({map:P,emissiveMap:P,emissive:new oe(l?.62:.1,l?.62:.1,l?.62:.1),roughness:.25});u.add(_(.3,2.8,o-.1,"#3a2a24",I-a*.1,1.4,i));let S=new D(new ue(o-.9,2.1),b);S.rotation.y=a*Math.PI/2,S.position.set(I+a*.07,1.5,i),u.add(S);for(let L=-1;L<=1;L++)u.add(_(.08,2.3,.09,"#2a1d18",I+a*.1,1.5,i+L*(o-.9)/2));if(h.awning){let L=fe(512,128,z=>{for(let W=0;W<12;W++)z.fillStyle=W%2?h.awning:"#F4EEDF",z.fillRect(W*512/12,0,42.666666666666664,128)}),N=new D(new ue(o-.3,1.3),new _e({map:L,side:wt,roughness:.9}));N.rotation.y=a*Math.PI/2,N.rotation.order="YXZ",N.rotation.x=-1,N.position.set(I+a*.55,2.56,i),N.castShadow=!0,u.add(N)}if(l){let L=new We(h.light||"#FFC88A",3.2,7,1.8);L.position.set(I+a*1.7,2.1,i),u.add(L)}}return u}function bu(n,e,t){let i=new D(new ue(n,e),t);return i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i}function my(n="#A99D90"){let e=fe(512,512,t=>{t.fillStyle=n,t.fillRect(0,0,512,512);let i=ye(4);for(let s=0;s<2400;s++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},.035)`,t.fillRect(i()*512,i()*512,2,2);t.strokeStyle="rgba(30,20,20,.42)",t.lineWidth=4,t.strokeRect(0,0,512,512)});return e.wrapS=e.wrapT=Jt,e}function ja(n,e){let t=fe(1024,1024,s=>{s.fillStyle=e?"#1E1E26":"#4b4a52",s.fillRect(0,0,1024,1024);let o=ye(5);for(let r=0;r<7e3;r++)s.fillStyle=`rgba(255,255,255,${o()*.05})`,s.fillRect(o()*1024,o()*1024,2,2);s.fillStyle="#D9D2BD";for(let r=40;r<1024;r+=256)s.fillRect(504,r,14,130)});t.wrapS=t.wrapT=Jt,t.repeat.set(1,12);let i=bu(9,240,new _e({map:t,roughness:.78,metalness:.05}));i.position.set(0,0,-100),n.add(i);for(let s of[-1,1]){let o=my(e?"#8E8378":"#B8AC9D");o.repeat.set(2,100);let r=bu(4.4,240,new _e({map:o,roughness:.92}));r.position.set(s*6.7,.14,-100),n.add(r),n.add(_(.22,.16,240,e?"#B8AFA2":"#D0C6B6",s*4.55,.07,-100,!1))}}function el(n,e,t,i,s=!0,o=5.5){let r=new ie;r.add(_(.09,3.7,.09,"#15151b",e,1.85,t)),r.add(_(.26,.3,.26,"#15151b",e,.15,t));let a=_(.26,.4,.26,new _e({color:"#FFE2AC",emissive:"#FFD089",emissiveIntensity:s?2.2:0}),e,3.85,t,!1);if(r.add(a),r.add(_(.34,.06,.34,"#15151b",e,4.08,t,!1)),s){let l=ze("#FFB870",1.8,.4);l.position.set(e,3.85,t),r.add(l);let c=new We("#FFC688",o,11,1.6);c.position.set(e,3.5,t),r.add(c)}return n.add(r),r}var wu={};function St(n,e,t,i=1,s=["#2E4F2C","#3B6636","#55813F","#A9B65A"],o=1){let r=new ie;r.add(_(.18*i,2.6*i,.18*i,"#2b1e18",e,1.3*i,t));let a=s.join()+o%3,l=wu[a]||(wu[a]=fe(512,512,c=>{let h=ye(o%3+3),d=(u,p,g,E)=>{c.fillStyle=E,c.beginPath();for(let m=0;m<=26;m++){let f=m/26*6.283,A=g*(.86+.14*Math.sin(f*5+u)+h()*.05);c.lineTo(u+Math.cos(f)*A,p+Math.sin(f)*A)}c.fill()};for(let[u,p,g]of[[256,170,130],[150,240,118],[362,240,118],[256,300,128],[188,150,92],[324,150,92]])d(u,p,g,s[0]);for(let[u,p,g]of[[256,150,92],[160,226,80],[350,226,80],[256,270,92]])d(u,p,g,s[1]);for(let[u,p,g]of[[226,122,52],[320,196,46],[160,200,40],[262,240,46]])d(u,p,g,s[2]);c.fillStyle=s[3];for(let u=0;u<70;u++){let p=90+h()*330,g=70+h()*300;c.save(),c.translate(p,g),c.rotate(h()*3),c.beginPath(),c.ellipse(0,0,8,3.6,0,0,7),c.fill(),c.restore()}}));for(let c=0;c<3;c++){let h=new D(new ue(3.6*i,3.6*i),new _e({map:l,alphaTest:.5,side:wt,roughness:1}));h.position.set(e,3.5*i,t),h.rotation.y=c*1.05+o,h.castShadow=!0,h.customDepthMaterial=new Ki({depthPacking:_o,map:l,alphaTest:.5,side:wt}),r.add(h)}return n.add(r),r}function ii(n,e,t,i,s,o,r=3,a=0){let l=fe(1600,900,h=>{h.clearRect(0,0,1600,900);let d=ye(r);for(let u=0;u<3;u++)for(let p=-40;p<1620;){let g=50+d()*110,E=180+d()*(u===0?660:400);if(h.fillStyle=s[u],h.fillRect(p,900-E,g,E),d()<.2&&h.fillRect(p+g/2-4,900-E-60,8,60),o)for(let m=900-E+12;m<890;m+=18)for(let f=p+8;f<p+g-8;f+=14)d()<.34&&(h.fillStyle=u===2?"#FFD999":u===1?"#E9C28C":"#A98BA0",h.fillRect(f,m,7,10));p+=g*.92}}),c=new D(new ue(t,i),new Ye({map:l,transparent:!0,fog:!1,depthWrite:!1}));return c.position.set(0,a+i/2,e),n.add(c),c}function it(n,e,t,i,s){let o=fe(8,512,a=>{let l=a.createLinearGradient(0,0,0,512);s.forEach(([c,h])=>l.addColorStop(c,h)),a.fillStyle=l,a.fillRect(0,0,8,512)}),r=new D(new ue(t,i),new Ye({map:o,fog:!1,depthWrite:!1}));return r.position.set(0,i*.32,e),n.add(r),r}var T=(n,e={})=>new _e({color:n,roughness:.85,...e});function Ce(n,e,t,i={}){let s=new D(new ue(e,t),new Ye({map:n,alphaTest:i.blend?0:.5,transparent:!!i.blend,depthWrite:!i.blend,side:wt,color:i.color||"#fff",blending:i.add?Rn:Yi,fog:i.fog??!0}));return i.shadow&&(s.castShadow=!0,s.customDepthMaterial=new Ki({depthPacking:_o,map:n,alphaTest:.5,side:wt})),s}function Yn(n,e){n.rotation.y=Math.atan2(e.position.x-n.position.x,e.position.z-n.position.z)}var $h={value:0};function tl(n="#8E3D30",e=4,t=3){let i=fe(1024,1024,s=>{s.fillStyle="#4b2a24",s.fillRect(0,0,1024,1024);let o=ye(7);for(let r=0,a=0;a<1024;a+=34,r++)for(let l=r%2*-44;l<1024;l+=88){let c=o();s.fillStyle=n,s.globalAlpha=.78+c*.22,s.fillRect(l+2,a+2,84,30),s.globalAlpha=1,s.fillStyle=`rgba(255,${200+c*40},${180+c*30},${c*.1})`,s.fillRect(l+2,a+2,84,6),c>.84&&(s.fillStyle="rgba(30,8,4,.2)",s.fillRect(l+2,a+2,84,30))}});return i.wrapS=i.wrapT=Jt,i.repeat.set(e,t),i}function Ru(n="#A59383",e=12,t=12){let i=fe(1024,1024,s=>{s.fillStyle="#5e5248",s.fillRect(0,0,1024,1024);let o=ye(3);for(let r=0;r<16;r++)for(let a=-1;a<17;a++){let l=o();s.fillStyle=n,s.globalAlpha=.7+l*.3,s.beginPath(),s.roundRect(a*64+r%2*32+3,r*64+3,58,58,12),s.fill(),s.globalAlpha=1}});return i.wrapS=i.wrapT=Jt,i.repeat.set(e,t),i}var Cu=[["#36AEA2","#1F7C72","#1A1A22",null],["#F08AA0","#C75C78","#3a2418","long"],["#F7CC58","#D39E2C","#2a1b18","afro"],["#6F97C4","#4C729F","#D9B65A","bob"],["#F2A766","#CC7E3C","#1d1412","bun"],["#A98AD0","#7E5FA8","#6b3d20","long"],["#8EAE86","#688A60","#111",null],["#E9E5DA","#C8C3B5","#8a4a26","bob"]];function gy(n,e){let[t,i,s,o]=Cu[n];return fe(192,384,r=>{r.translate(96,0),r.lineCap="round",r.strokeStyle="#17161e",r.lineWidth=11,r.beginPath(),r.moveTo(-20,270),r.lineTo(-22,378),r.moveTo(20,270),r.lineTo(22,378),r.stroke(),r.strokeStyle=t,r.lineWidth=22,r.beginPath(),e?(r.moveTo(-44,148),r.lineTo(-72,58),r.moveTo(44,148),r.lineTo(72,58)):(r.moveTo(-46,148),r.lineTo(-64,240),r.moveTo(46,148),r.lineTo(64,240)),r.stroke(),r.fillStyle=t,r.beginPath(),r.roundRect(-52,128,104,150,24),r.fill(),r.fillStyle=i,r.fillRect(-52,250,104,26),r.fillStyle="#1C1C25",r.beginPath(),e?(r.arc(-74,50,13,0,7),r.arc(74,50,13,0,7)):(r.arc(-66,246,12,0,7),r.arc(66,246,12,0,7)),r.fill(),(o==="long"||o==="bob")&&(r.fillStyle=s,r.beginPath(),r.roundRect(-64,22,128,o==="long"?160:110,54),r.fill()),o==="afro"&&(r.fillStyle=s,[[-52,58],[-36,28],[0,18],[36,28],[52,58]].forEach(([l,c])=>{r.beginPath(),r.arc(l,c,34,0,7),r.fill()})),o==="bun"&&(r.fillStyle=s,r.beginPath(),r.arc(0,14,22,0,7),r.fill());let a=r.createRadialGradient(4,56,2,0,76,58);a.addColorStop(0,"#2A2C40"),a.addColorStop(1,"#0A0A12"),r.fillStyle=a,r.beginPath(),r.arc(0,76,54,0,7),r.fill(),r.fillStyle="#F6EFE6",r.beginPath(),r.ellipse(-20,76,8,12,0,0,7),r.ellipse(20,76,8,12,0,0,7),r.fill(),o&&(r.fillStyle=s,r.beginPath(),r.moveTo(-54,70),r.quadraticCurveTo(-52,22,0,22),r.quadraticCurveTo(52,22,54,70),r.quadraticCurveTo(26,40,0,40),r.quadraticCurveTo(-26,40,-54,70),r.fill())})}function gr(n,e,t={}){let{h:i=1.75,jump:s=.1,tint:o="#ffffff",seed:r=2}=t,a=ye(r),l={};for(let c of e){let h=Math.floor(a()*Cu.length)+(a()<(t.raised??.5)?100:0);(l[h]=l[h]||[]).push(c)}for(let c in l){let h=c>=100,d=c%100,u=gy(d,h),p=new Ye({map:u,alphaTest:.5,side:wt,color:o});p.onBeforeCompile=m=>{m.uniforms.uT=$h,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float ph = ip.x*3.1 + ip.z*2.3; transformed.y += abs(sin(uT*${(5+d%3).toFixed(1)} + ph))*${s.toFixed(3)}/${i.toFixed(2)};`)};let g=new xa(new ue(i*.5,i),p,l[c].length),E=new Qt;l[c].forEach((m,f)=>{E.position.set(m[0],(m[2]||0)+i/2,m[1]),E.rotation.y=m[3]||0;let A=.92+a()*.16;E.scale.set(A,A,1),E.updateMatrix(),g.setMatrixAt(f,E.matrix)}),g.frustumCulled=!1,n.add(g)}}function an(n,e=2600,t=300,i=1){let s=ye(i),o=new Float32Array(e*3),r=new Float32Array(e*3);for(let d=0;d<e;d++){let u=s()*2-1,p=s()*6.283,g=Math.sqrt(1-u*u);o[d*3]=g*Math.cos(p)*t,o[d*3+1]=u*t,o[d*3+2]=g*Math.sin(p)*t;let E=.55+s()*.45,m=s();r[d*3]=E*(m>.8?1:.9),r[d*3+1]=E*.94,r[d*3+2]=E*(m<.2?.8:1)}let a=new qt;a.setAttribute("position",new nn(o,3)),a.setAttribute("color",new nn(r,3));let l=fe(32,32,d=>{let u=d.createRadialGradient(16,16,0,16,16,16);u.addColorStop(0,"#fff"),u.addColorStop(.35,"#ffffffaa"),u.addColorStop(1,"#ffffff00"),d.fillStyle=u,d.fillRect(0,0,32,32)}),c=new To({map:l,size:3.2,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!1,fog:!1}),h=new lr(a,c);return h.frustumCulled=!1,n.add(h),h}function Ln(n,e,t="#6D4A33"){let i=fe(1024,1024,o=>{o.fillStyle=t,o.fillRect(0,0,1024,1024);let r=ye(8);for(let a=0;a<11;a++){let l=a*94;o.fillStyle=`rgba(${r()<.5?"255,220,180":"20,10,5"},${r()*.13})`,o.fillRect(l,0,94,1024),o.fillStyle="#21140D",o.fillRect(l,0,4,1024);let c=r()*300;for(;c<1024;)o.fillRect(l,c,94,3),c+=340+r()*300}});i.wrapS=i.wrapT=Jt,i.repeat.set(n/5,e/5);let s=new D(new ue(n,e),new _e({map:i,roughness:.55}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}function Dn(n,e,t="#D6D3C9",i="#C8C5BA",s=8){let o=fe(256,256,a=>{a.fillStyle=t,a.fillRect(0,0,256,256),a.fillStyle=i,a.fillRect(0,0,128,128),a.fillRect(128,128,128,128)});o.wrapS=o.wrapT=Jt,o.repeat.set(n/s*4,e/s*4);let r=new D(new ue(n,e),new _e({map:o,roughness:.3,metalness:.05}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function Ii(n,e,t="#FFD9A0",i=.22){let s=fe(64,256,r=>{let a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,t+"FF"),a.addColorStop(1,t+"00"),r.fillStyle=a,r.fillRect(0,0,64,256);let l=r.createLinearGradient(0,0,64,0);l.addColorStop(0,"#000000"),l.addColorStop(.25,"#00000000"),l.addColorStop(.75,"#00000000"),l.addColorStop(1,"#000000"),r.globalCompositeOperation="destination-out",r.fillStyle=l,r.fillRect(0,0,64,256)});return new D(new ue(n,e),new Ye({map:s,transparent:!0,opacity:i,depthWrite:!1,blending:Rn,side:wt,fog:!1}))}function Jh(n,e,t,i=1,s="#C76B4A",o="#3E8A52"){let r=new ie,a=new D(new tt(.3,.22,.5,20),T(s));a.position.y=.25,a.castShadow=!0,r.add(a);let l=fe(256,256,h=>{h.clearRect(0,0,256,256);for(let d=0;d<9;d++)h.save(),h.translate(128,250),h.rotate((d-4)*.3),h.fillStyle=d%2?o:"#5BA868",h.beginPath(),h.ellipse(0,-110,20,110,0,0,7),h.fill(),h.restore()}),c=Ce(l,1.5,1.5,{shadow:!0});return c.position.y=1.15,r.add(c),r.leaf=c,r.position.set(n,e,t),r.scale.setScalar(i),r}function Qh(n,e,t,i="#2A1E18"){let s=new ie;s.add(_(n+.08,e+.08,.04,i,0,0,0));let o=fe(Math.round(n*400),Math.round(e*400),t),r=new D(new ue(n,e),new _e({map:o,roughness:.8}));return r.position.z=.025,s.add(r),s}function yt(n,e,t,i=1.2){return new D(new ue(n,e),new _e({color:"#000",emissive:t,emissiveIntensity:i}))}function ke(n,e,t,i=10,s=60){let o=new fi(n,e);return o.position.set(...t),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-i,right:i,top:i,bottom:-i,far:s}),o.shadow.bias=-6e-4,o.shadow.radius=4,o}function Er(n,e={}){let{wall:t="#9A4632",night:i=!1,floor:s="#7A5236",win:o=!0}=e;n.fog=new Ae(i?"#2A1E2E":"#E9B48C",i?.02:.008),o&&(it(n,-60,220,120,i?[[0,"#0E1030"],[.6,"#2A2252"],[1,"#6B3A62"]]:[[0,"#7FA6D8"],[.55,"#F2C4A0"],[1,"#FFD9A8"]]),ii(n,-50,220,30,i?["#2F2748","#3B2F54","#4A3A5E"]:["#C48A86","#B07A80","#9C6E7A"],i,4));let r=tl(t,2,2),a=()=>new _e({map:r,roughness:.95});if(o){[[-5.4,2.6,7,5.2],[5.4,2.6,7,5.2],[0,.5,3.8,1],[0,4.7,3.8,.8]].forEach(([p,g,E,m])=>n.add(_(E,m,.3,a(),p,g,-3)));for(let[p,g,E,m]of[[-1.9,2.6,.12,3.4],[1.9,2.6,.12,3.4],[0,2.6,.07,3.3],[0,4.3,3.9,.12],[0,1.05,4,.16]])n.add(_(E,m,.2,"#EDE7DA",p,g,-2.95))}else n.add(_(18,5.2,.3,a(),0,2.6,-3));n.add(Ln(18,12,s));let l=Qh(.9,1.2,p=>{p.fillStyle="#F2E6CC",p.fillRect(0,0,360,480),p.fillStyle="#E8667F",p.beginPath(),p.arc(180,200,110,0,7),p.fill(),p.fillStyle="#36AEA2",p.fillRect(0,330,360,150)});l.position.set(-3.6,2.8,-2.83),n.add(l),n.add(Jh(4.4,0,-2.4,1.1)),n.add(Jh(-5,0,-2.4,.9,"#36AEA2")),n.add(new ge(i?"#6E74C0":"#B9C8F0","#6A4430",i?.7:.9));let c=ke(i?"#9FB0FF":"#FFD6A0",i?.9:2.4,[3,7,-10],9,40);c.target.position.set(-1,0,0),n.add(c,c.target);let h=new We("#FFB56E",i?10:4,8,1.6);h.position.set(3.4,2.2,-1.2),n.add(h);let d=new D(new tt(.18,.3,.34,24),new _e({color:"#F6DDA4",emissive:"#FFB866",emissiveIntensity:1.2}));d.position.set(3.6,1.9,-1.9),n.add(d),n.add(_(.04,1.7,.04,"#222",3.6,.85,-1.9));let u=ze("#FFC07A",1.2,.35);u.position.copy(d.position),n.add(u)}var Fu=[{name:"PANADER\xCDA",bg:"#6C4A2C",fg:"#FFE7B8",awning:"#3E7A5C"},{name:"FARMACIA",bg:"#2F6E5A",fg:"#F0FFF4"},{name:"LUNA CAF\xC9",bg:"#A85A36",fg:"#FFE3C8",awning:"#D94F58",font:"Caveat",size:120},{name:"LIBROS",bg:"#3A4F7A",fg:"#FFF0C8"},{name:"FLORES",bg:"#B04463",fg:"#FFF2E2",awning:"#EFEDE0"}];function yr(n,e={}){let{night:t=!1,seed:i=0,lit:s=.25,dusk:o=!1}=e;n.fog=new Ae(t?"#2A2240":o?"#C88A7A":"#F7CFA4",t?.012:.009),it(n,-170,500,240,t?[[0,"#0E1030"],[.5,"#2A2252"],[.8,"#5B3460"],[1,"#8A4A6A"]]:o?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.5,"#CFD8DC"],[.8,"#FBD7A6"],[1,"#FFE7BE"]]),ii(n,-150,420,90,t?["#2F2748","#3B2F54","#4A3A5E"]:["#B89AA0","#A98E9A","#9A8592"],t||o,21),ja(n,t||o);let r=6,a=0;for(;r>-90;){let l=7+a*37%5;n.add(ts(100+a+i,{x:13,z:r-l/2,w:8,d:l,floors:4+a%3,side:-1,night:t||o,lit:s,shop:Fu[(a+i)%5]})),n.add(ts(200+a+i,{x:-13,z:r-l/2,w:8,d:l,floors:5+a%3,side:1,night:t||o,lit:s,shop:Fu[(a+2+i)%5]})),r-=l,a++}for(let l=0;l<6;l++)St(n,5.2,-6-l*11,1.2,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],l),el(n,-5,-3-l*12,1,t||o);n.add(new ge(t?"#8E86C8":"#E9EEFF","#6A5A4A",t?.8:1.05)),n.add(ke(t?"#B9B0F0":o?"#FFB080":"#FFD29A",t?1:2.8,[-20,16,10],30,90))}var se=(n,e,t,i,s,o,r=0)=>{n.fillStyle=o,n.beginPath(),n.ellipse(e,t,i,s,r,0,7),n.fill()},dt=(n,e,t,i,s,o,r)=>{n.fillStyle=r,n.beginPath(),n.roundRect(e,t,i,s,o),n.fill()},Mt=(n,e,t)=>{n.fillStyle=t,n.beginPath(),n.moveTo(...e[0]);for(let i of e.slice(1))n.lineTo(...i);n.closePath(),n.fill()},Fo={perro:[520,440,n=>{se(n,250,300,150,90,"#C98E5E"),se(n,250,330,100,50,"#E9C49A"),dt(n,120,330,34,100,14,"#B5784A"),dt(n,340,330,34,100,14,"#B5784A"),dt(n,180,340,34,90,14,"#C98E5E"),dt(n,300,340,34,90,14,"#C98E5E"),n.strokeStyle="#B5784A",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.moveTo(390,260),n.quadraticCurveTo(470,200,450,150),n.stroke(),se(n,180,170,110,100,"#C98E5E"),se(n,100,140,40,80,"#8A5A34",-.3),se(n,262,140,40,80,"#8A5A34",.3),se(n,180,220,54,40,"#E9C49A"),se(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],viejo:[520,440,n=>{se(n,250,300,150,90,"#C9A07E"),se(n,250,330,100,50,"#EEDCC4"),dt(n,120,330,34,100,14,"#B5906A"),dt(n,340,330,34,100,14,"#B5906A"),dt(n,180,340,34,90,14,"#C9A07E"),dt(n,300,340,34,90,14,"#C9A07E"),se(n,180,170,110,100,"#C9A07E"),se(n,100,140,40,80,"#9A7A5A",-.3),se(n,262,140,40,80,"#9A7A5A",.3),se(n,180,220,60,46,"#F4F0E8"),se(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],gato:[420,440,n=>{se(n,220,320,110,90,"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=24,n.lineCap="round",n.beginPath(),n.moveTo(320,340),n.quadraticCurveTo(400,280,370,180),n.stroke(),se(n,180,170,100,92,"#E9853A"),Mt(n,[[96,120],[110,30],[160,100]],"#E9853A"),Mt(n,[[264,120],[250,30],[200,100]],"#E9853A"),n.strokeStyle="#C96A22",n.lineWidth=9;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(150+e*30,90),n.lineTo(160+e*30,120),n.stroke();se(n,180,215,16,11,"#E8667F"),n.strokeStyle="#FFFFFF",n.lineWidth=4;for(let e of[-1,1])for(let t=0;t<3;t++)n.beginPath(),n.moveTo(180+e*30,220+t*8),n.lineTo(180+e*110,205+t*18),n.stroke()},[.43,.34],20,.8],loro:[300,440,n=>{se(n,150,260,80,130,"#3FA34D"),se(n,150,140,80,80,"#3FA34D"),Mt(n,[[150,380],[110,440],[190,440]],"#2F6E9A"),se(n,150,300,56,70,"#F2C14E"),Mt(n,[[200,150],[250,180],[205,200]],"#2A2A34"),se(n,120,90,26,18,"#C9361F")},[.48,.3],18,.5],paloma:[360,300,n=>{se(n,170,190,130,80,"#8D94A8"),se(n,90,110,56,52,"#7A8296"),se(n,120,150,40,26,"#5FA898",.3),Mt(n,[[40,110],[0,122],[40,128]],"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=8,n.beginPath(),n.moveTo(160,260),n.lineTo(150,296),n.moveTo(200,260),n.lineTo(210,296),n.stroke(),se(n,280,170,70,30,"#6A7084",-.3)},[.25,.34],14,.5],mosquito:[300,240,n=>{se(n,150,130,70,22,"#3A3040"),se(n,90,120,34,30,"#3A3040"),n.strokeStyle="#3A3040",n.lineWidth=5,n.beginPath(),n.moveTo(60,120),n.lineTo(0,130),n.stroke();for(let e=0;e<3;e++)n.beginPath(),n.moveTo(130+e*30,145),n.lineTo(110+e*34,230),n.stroke();se(n,150,70,60,26,"rgba(220,240,255,.8)",-.4),se(n,190,76,50,22,"rgba(220,240,255,.7)",.3)},[.28,.48],12,.25],pradera:[300,380,n=>{se(n,150,260,90,120,"#C9A06A"),se(n,150,290,56,80,"#EBD3A8"),se(n,150,120,74,70,"#C9A06A"),se(n,100,70,18,14,"#A87A44"),se(n,200,70,18,14,"#A87A44"),se(n,150,156,14,10,"#1A1A24"),dt(n,92,200,26,70,12,"#A87A44"),dt(n,182,200,26,70,12,"#A87A44")},[.5,.28],14,.45],abeja:[300,240,n=>{se(n,160,140,100,64,"#F2C14E"),n.fillStyle="#1A1A24";for(let e=0;e<3;e++)n.fillRect(120+e*40,80,20,120);se(n,64,130,46,44,"#1A1A24"),se(n,140,60,60,34,"rgba(230,246,255,.85)",-.4),se(n,200,64,54,30,"rgba(230,246,255,.8)",.3),Mt(n,[[258,140],[296,134],[258,150]],"#1A1A24")},[.2,.5],13,.35],delfin:[600,300,n=>{se(n,300,160,250,80,"#6F9FC4"),se(n,300,200,200,40,"#D8E8F4"),Mt(n,[[60,150],[0,168],[62,178]],"#6F9FC4"),Mt(n,[[300,90],[360,20],[370,100]],"#5A88AC"),Mt(n,[[530,150],[600,90],[590,160],[600,230],[530,175]],"#5A88AC"),Mt(n,[[260,220],[230,290],[300,230]],"#5A88AC")},[.2,.45],16,2],elefante:[600,520,n=>{se(n,320,280,220,150,"#9A9AA8");for(let e of[170,240,390,460])dt(n,e,360,70,160,20,"#8A8A98");se(n,170,200,120,110,"#9A9AA8"),se(n,270,190,100,130,"#8A8A9A",.2),n.strokeStyle="#9A9AA8",n.lineWidth=46,n.lineCap="round",n.beginPath(),n.moveTo(110,260),n.quadraticCurveTo(60,380,110,460),n.stroke(),Mt(n,[[130,280],[110,330],[150,300]],"#F4F0E4")},[.24,.34],20,3],cachalote:[900,320,n=>{dt(n,20,60,560,220,110,"#4A5A6E"),se(n,600,180,220,90,"#4A5A6E"),Mt(n,[[780,170],[900,90],[870,180],[900,270],[780,200]],"#3E4C60"),dt(n,80,250,380,20,10,"#6A7A8E")},[.12,.45],20,8],pollo:[320,360,n=>{se(n,170,230,120,100,"#FBF7EC"),se(n,120,120,66,64,"#FBF7EC"),Mt(n,[[100,50],[120,20],[140,52],[160,24],[170,62]],"#E2483A"),Mt(n,[[60,120],[20,132],[60,144]],"#F2C14E"),se(n,74,160,12,20,"#E2483A"),n.strokeStyle="#F2C14E",n.lineWidth=9,n.beginPath(),n.moveTo(150,320),n.lineTo(140,360),n.moveTo(200,320),n.lineTo(210,360),n.stroke(),se(n,270,200,40,70,"#EDE6D4",.4)},[.36,.32],14,.5],vaca:[620,460,n=>{se(n,340,220,230,130,"#FBF7EC");for(let[e,t,i]of[[300,180,50],[420,250,40],[240,260,34]])se(n,e,t,i,i*.8,"#2A2A34");for(let e of[190,260,410,480])dt(n,e,300,50,150,16,"#EDE6D4");se(n,140,160,100,92,"#FBF7EC"),se(n,120,220,70,46,"#F2B4C0"),Mt(n,[[80,80],[60,40],[104,72]],"#C9A06A"),Mt(n,[[200,80],[220,40],[176,72]],"#C9A06A")},[.2,.28],18,2.2],cerdo:[480,360,n=>{se(n,250,200,200,120,"#F2A8B8");for(let e of[110,170,300,360])dt(n,e,260,44,90,14,"#E890A4");se(n,120,170,34,24,"#E06A84"),Mt(n,[[160,70],[150,30],[196,70]],"#E890A4"),Mt(n,[[250,70],[270,30],[226,70]],"#E890A4"),n.fillStyle="#B04A64",n.beginPath(),n.arc(110,170,6,0,7),n.arc(130,170,6,0,7),n.fill()},[.3,.34],16,1.4],gorila:[460,520,n=>{se(n,230,320,170,170,"#2E2E38"),se(n,230,160,110,104,"#2E2E38"),se(n,230,190,70,56,"#5A5A68"),dt(n,40,260,70,240,30,"#2E2E38"),dt(n,350,260,70,240,30,"#2E2E38")},[.5,.28],16,1.6],jirafa:[400,900,n=>{dt(n,160,120,70,560,30,"#F2C14E"),se(n,230,700,150,110,"#F2C14E");for(let e of[120,180,290,340])dt(n,e,760,30,140,12,"#E2A83A");se(n,190,110,80,60,"#F2C14E"),dt(n,160,20,12,50,6,"#8A5A2A"),dt(n,210,20,12,50,6,"#8A5A2A"),n.fillStyle="#B5784A";for(let e=0;e<18;e++)n.beginPath(),n.ellipse(170+e%3*25,200+e*30,12,16,0,0,7),n.fill()},[.47,.1],14,1.8],lobo:[560,420,n=>{se(n,300,260,190,100,"#8A8E9A"),se(n,300,300,120,50,"#C8CCD4");for(let e of[160,220,360,420])dt(n,e,320,36,100,14,"#7A7E8A");se(n,140,170,96,90,"#8A8E9A"),Mt(n,[[80,120],[90,40],[130,100]],"#7A7E8A"),Mt(n,[[200,120],[190,40],[150,100]],"#7A7E8A"),Mt(n,[[60,190],[10,210],[70,230]],"#8A8E9A"),n.strokeStyle="#8A8E9A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(480,250),n.quadraticCurveTo(540,300,530,370),n.stroke()},[.26,.38],18,1.4],leon:[600,460,n=>{se(n,340,280,200,110,"#E2A83A");for(let e of[200,260,400,460])dt(n,e,330,44,120,16,"#D29A30");se(n,170,200,150,150,"#A8642A"),se(n,170,210,96,92,"#E2A83A"),se(n,170,260,30,20,"#7A4A2A"),n.strokeStyle="#E2A83A",n.lineWidth=16,n.beginPath(),n.moveTo(530,250),n.quadraticCurveTo(600,300,580,380),n.stroke()},[.28,.4],18,2],pulpo:[420,420,n=>{se(n,210,150,130,120,"#E8667F"),n.strokeStyle="#E8667F",n.lineWidth=26,n.lineCap="round";for(let e=0;e<8;e++)n.beginPath(),n.moveTo(110+e*28,240),n.quadraticCurveTo(80+e*36+Math.sin(e)*40,340,60+e*44,400),n.stroke()},[.5,.34],18,1],hormiga:[300,300,n=>{se(n,230,190,60,46,"#3A2A2A"),se(n,150,180,40,34,"#3A2A2A"),se(n,80,150,50,46,"#3A2A2A"),n.strokeStyle="#3A2A2A",n.lineWidth=7;for(let e=0;e<3;e++)n.beginPath(),n.moveTo(140+e*20,200),n.lineTo(110+e*40,280),n.stroke();n.beginPath(),n.moveTo(70,110),n.lineTo(40,40),n.moveTo(90,108),n.lineTo(110,40),n.stroke()},[.27,.5],13,.35],ciervo:[520,520,n=>{se(n,300,300,170,80,"#B5784A"),se(n,300,330,110,40,"#E9C49A");for(let e of[170,220,360,410])dt(n,e,330,26,180,12,"#9A6238");dt(n,120,120,60,200,26,"#B5784A"),se(n,130,110,70,56,"#B5784A"),se(n,80,130,30,22,"#3A2A22"),Mt(n,[[150,70],[200,30],[170,90]],"#9A6238"),n.strokeStyle="#7A5230",n.lineWidth=12,n.lineCap="round",n.beginPath(),n.moveTo(120,60),n.lineTo(90,10),n.moveTo(105,35),n.lineTo(60,25),n.moveTo(150,60),n.lineTo(180,8),n.moveTo(165,32),n.lineTo(210,22),n.stroke(),se(n,470,270,26,20,"#F4F0E4")},[.25,.2],18,1.4],alce:[600,560,n=>{se(n,340,300,200,110,"#5A3E2A");for(let e of[190,250,400,460])dt(n,e,360,34,190,14,"#4A3222");dt(n,110,150,90,200,36,"#5A3E2A"),se(n,110,160,80,66,"#5A3E2A"),se(n,60,200,54,46,"#6A4A34"),se(n,40,200,12,10,"#2A1A12"),n.fillStyle="#C8AE84",n.beginPath(),n.ellipse(70,70,70,30,-.3,0,7),n.ellipse(170,70,70,30,.3,0,7),n.fill()},[.2,.28],16,2],jabali:[480,340,n=>{se(n,250,190,190,110,"#5E4A3E"),n.fillStyle="#4A3A30";for(let e=0;e<9;e++)Mt(n,[[150+e*22,90],[160+e*22,60],[172+e*22,92]],"#4A3A30");for(let e of[110,170,300,360])dt(n,e,250,40,90,14,"#4A3A30");se(n,90,200,70,60,"#5E4A3E"),se(n,30,220,34,28,"#7A6050"),Mt(n,[[50,240],[30,200],[62,236]],"#F4F0E4"),Mt(n,[[100,130],[90,100],[126,136]],"#4A3A30")},[.18,.5],14,1.2],caballo:[620,560,n=>{se(n,330,280,200,100,"#8A5A3A");for(let e of[190,240,400,450])dt(n,e,320,34,230,14,"#7A4A2E");dt(n,120,100,80,220,36,"#8A5A3A"),n.save(),n.translate(110,110),n.rotate(-.5),dt(n,-50,-40,160,66,30,"#8A5A3A"),n.restore(),n.fillStyle="#2A1A12",n.fillRect(170,70,30,200),Mt(n,[[110,60],[120,20],[140,64]],"#7A4A2E"),n.strokeStyle="#2A1A12",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],16,2.2]},nl={perro:[[.35,.39],.3],viejo:[[.35,.39],.3],gato:[[.43,.39],.34],loro:[[.5,.32],.4],paloma:[[.25,.37],.24],mosquito:[[.3,.5],.2],pradera:[[.5,.3],.36],abeja:[[.21,.54],.24],delfin:[[.2,.5],.12],elefante:[[.28,.38],.2],cachalote:[[.12,.45],.06],pollo:[[.37,.33],.32],vaca:[[.22,.33],.2],cerdo:[[.3,.4],.18],gorila:[[.5,.29],.3],jirafa:[[.47,.12],.3],lobo:[[.25,.4],.22],leon:[[.28,.44],.22],pulpo:[[.5,.34],.4],hormiga:[[.27,.48],.26]};Object.assign(nl,{ciervo:[[.24,.2],.14],alce:[[.18,.3],.12],jabali:[[.17,.55],.14],caballo:[[.22,.2],.1]});for(let n in nl)Fo[n][3]=nl[n][0],Fo[n][4]=nl[n][1];Fo.pato=[380,400,n=>{se(n,210,280,150,100,"#F6D44A"),se(n,290,250,70,50,"#E8BC30",-.4),se(n,130,140,86,82,"#F6D44A"),se(n,40,160,56,22,"#F2913A"),se(n,46,172,46,14,"#E07A2A"),n.strokeStyle="#F2913A",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(180,370),n.lineTo(170,398),n.moveTo(240,370),n.lineTo(250,398),n.stroke(),Mt(n,[[340,250],[380,220],[360,280]],"#F6D44A")},[.36,.3],.3,1];Fo.dragon=[480,440,n=>{se(n,250,300,140,110,"#7BC86A"),se(n,250,330,90,70,"#D8F0B8");for(let e=0;e<4;e++)Mt(n,[[170+e*50,200],[190+e*50,150],[210+e*50,200]],"#F2913A");se(n,380,210,80,50,"#9AD884",-.6),se(n,130,160,100,92,"#7BC86A"),se(n,70,190,46,34,"#9AD884"),Mt(n,[[100,80],[90,30],[130,74]],"#F2913A"),Mt(n,[[160,76],[170,26],[190,80]],"#F2913A"),dt(n,160,380,40,56,18,"#6AB05A"),dt(n,290,380,40,56,18,"#6AB05A"),n.strokeStyle="#7BC86A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(380,330),n.quadraticCurveTo(470,360,450,280),n.stroke(),n.strokeStyle="rgba(0,0,0,.25)",n.lineWidth=4,n.setLineDash([10,8]),n.beginPath(),n.moveTo(250,200),n.lineTo(250,400),n.stroke()},[.28,.34],.3,1.6];Fo.caballoB=[620,560,n=>{se(n,330,280,200,100,"#F4F0E8");for(let e of[190,240,400,450])dt(n,e,320,34,230,14,"#E4DED2");dt(n,120,100,80,220,36,"#F4F0E8"),n.save(),n.translate(110,110),n.rotate(-.5),dt(n,-50,-40,160,66,30,"#F4F0E8"),n.restore(),n.fillStyle="#E8D8A8",n.fillRect(170,70,30,200),Mt(n,[[110,60],[120,20],[140,64]],"#E4DED2"),n.strokeStyle="#E8D8A8",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],.1,2.2];var il={},Pu=n=>il["e"+n]||(il["e"+n]=fe(128,64,e=>{e.clearRect(0,0,128,64),e.fillStyle="#FBF7EC",e.strokeStyle="#FBF7EC",e.lineWidth=9,e.lineCap="round";for(let t of[32,96])if(n==="happy")e.beginPath(),e.arc(t,40,16,Math.PI*1.1,Math.PI*1.9),e.stroke();else if(n==="flat"||n==="shut")e.beginPath(),e.moveTo(t-16,34),e.lineTo(t+16,34),e.stroke();else if(n==="sad")e.beginPath(),e.ellipse(t,36,13,16,0,0,7),e.fill(),e.fillStyle="#1A1A24",e.fillRect(t-16,18,32,10),e.fillStyle="#FBF7EC";else{let i=n==="wide"?17:13;e.beginPath(),e.ellipse(t,32,i,i*1.25,0,0,7),e.fill(),n==="look"&&(e.fillStyle="#1A1A24",e.beginPath(),e.arc(t+5,34,5,0,7),e.fill(),e.fillStyle="#FBF7EC")}}));function xu(n,e={}){let[t,i,s,o,r,a]=Fo[n],l=il[n]||(il[n]=fe(t,i,s)),c=a*i/t,h=new ie,d=new ie;h.add(d);let u=Ce(l,a,c,{shadow:!0});u.position.y=c/2,d.add(u);let p=new D(new ue(r*a,r*a*.5),new Ye({map:Pu("open"),transparent:!0,depthWrite:!1}));p.position.set(-a/2+o[0]*a,c-o[1]*c,.01),d.add(p);let g=new D(new rn(a*.45,24),new Ye({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.y=.35,g.position.y=.01,h.add(g),e.flip&&(d.scale.x=-1);let E={root:h,card:d,kind:n,h:c,w:a,eye(m){p.material.map=Pu(m)},face(m){let f=new x;h.getWorldPosition(f),d.rotation.y=Math.atan2(m.position.x-f.x,m.position.z-f.z)},talk(m,f=!0){u.position.y=c/2+(f?Math.abs(Math.sin(m*14))*c*.015:0),d.scale.y=f?1+Math.sin(m*14)*.012:1},place(m,f,A=0,v=1){return h.position.set(m,A,f),h.scale.setScalar(v),E}};return E}var ns=(n,e,t=200,i=200,s)=>{let o=new D(new ue(t,i),s?new _e({map:s,roughness:.95}):T(e,{roughness:1}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},Kh=(n,e=1)=>{n.add(new ge("#E9EEFF","#B08A6A",1.05*e)),n.add(ke("#FFD29A",3*e,[-14,16,10],20,70))},re={sala:(n,e)=>Er(n,{wall:e.wall||"#2F6E68",night:e.night,win:e.win??!0}),quarto:(n,e)=>{Er(n,{wall:"#9A4632",night:e.night}),n.add(_(2.4,.45,3.2,T("#6B4A33"),-1.7,.25,-1.4)),n.add(_(2.3,.3,3,T("#F3EEE4"),-1.7,.6,-1.4)),n.add(_(2.38,.22,2,T("#4A86C7",{roughness:.9}),-1.7,.8,-.7)),n.add(_(.8,.22,.5,T("#FFFFFF"),-1.7,.82,-2.5))},rua:(n,e)=>yr(n,{seed:e.seed||0,night:e.night,dusk:e.dusk}),parque:(n,e)=>{n.fog=new Ae(e.dusk?"#E8A880":"#F2D8B8",.02),it(n,-100,500,200,e.dusk?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFD8DC"],[1,"#FFE7BE"]]),ii(n,-80,400,40,["#B89AA0","#A98E9A","#9A8592"],!!e.dusk,5),ns(n,"#7A9A50");for(let t=0;t<12;t++)St(n,-12+t*2.3,-7-t%3*2.5,1.4,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],t);n.add(_(2.4,.1,.5,T("#8E6242"),-3.4,.5,-2.2)),n.add(_(2.4,.5,.08,T("#8E6242"),-3.4,.8,-2.45));for(let t=0;t<3;t++)el(n,-6+t*6,-4,1,!!e.dusk);n.add(new ge("#E9EEFF","#B08A6A",1)),n.add(ke(e.dusk?"#FFB080":"#FFD29A",e.dusk?2.2:3,[-10,12,8],14,50))},plaza:(n,e)=>{yr(n,{seed:e.seed||2}),ns(n,"",60,60,Ru("#B49F8C",24,24)).position.set(0,.01,-10)},granja:(n,e)=>{n.fog=new Ae("#F2D8B8",.012),it(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),ns(n,"#8AAA58");let t=new ie;t.add(_(6,4,5,T("#B5402E"),0,2,0));let i=new D(new tt(.01,4.4,2.2,4),T("#5A3A2A"));i.rotation.y=Math.PI/4,i.scale.z=.8,i.position.y=5.1,t.add(i),t.add(_(2,2.6,.1,T("#F4F0E4"),0,1.3,2.51)),t.position.set(-4,0,-12),n.add(t);for(let s=0;s<16;s++)n.add(_(.1,1,.1,T("#C9A06A"),-10+s*1.3,.5,-4));n.add(_(20,.08,.06,T("#C9A06A"),0,.9,-4)),n.add(_(20,.08,.06,T("#C9A06A"),0,.5,-4));for(let s=0;s<6;s++)St(n,6+s*3,-16-s%2*3,1.6,void 0,s);Kh(n)},sabana:(n,e)=>{n.fog=new Ae("#F2C890",.01),it(n,-300,900,300,[[0,"#E89A5A"],[.6,"#F6C888"],[1,"#FFE8B8"]]);let t=ze("#FFF0C0",40,.9);t.position.set(-30,20,-200),t.material.fog=!1,n.add(t),ns(n,"#C8A858");for(let i=0;i<6;i++){let s=new ie;s.add(_(.3,3,.3,T("#5A3A22"),0,1.5,0));let o=new D(new tt(2.6,2.2,.6,12),T("#6E8A40"));o.position.y=3.2,s.add(o),s.position.set(-20+i*9,0,-14-i%3*8),n.add(s)}n.add(new ge("#FFE8C8","#8A6A3A",1)),n.add(ke("#FFD8A0",3,[-20,14,-10],30,90))},pradera:(n,e)=>{n.fog=new Ae("#F2E2C0",.012),it(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#F6E8C8"]]),ns(n,"#B8B070");for(let t=0;t<14;t++){let i=new D(new nt(.55,16,10,0,Math.PI*2,0,Math.PI/2),T("#A88A5A"));i.scale.y=.4,i.position.set(-8+t%7*2.6,0,-1-Math.floor(t/7)*4-t%3),n.add(i)}Kh(n)},mar:(n,e)=>{Ey(n,e.deep?"#04182E":"#0A3A5A"),n.fog=new Ae(e.deep?"#06223E":"#0E4A6A",e.deep?.04:.06);let t=ns(n,"#C8B48A");if(t.position.y=-3,!e.deep){let s=ye(5);for(let o=0;o<30;o++){let r=new D(new jt(.2+s()*.3,.8+s()*1.4,7),T(["#E8667F","#F2A766","#B47AFF","#36AEA2"][o%4]));r.position.set((s()-.5)*14,-2.6,-2-s()*12),n.add(r)}}for(let s=0;s<7;s++){let o=Ii(1.6,16,"#BFEFFF",e.deep?.05:.12);o.position.set(-6+s*2,5,-6),o.rotation.set(0,0,.25),n.add(o)}let i=[];for(let s=0;s<60;s++){let o=ze("#DFF8FF",.08,.7);n.add(o),i.push(o)}n.userData.bub=i,n.add(new ge("#9FE0FF","#2A4A5A",e.deep?.5:1)),n.add(ke("#BFEFFF",e.deep?.6:1.4,[0,20,4],14,40))},lab:(n,e)=>{n.fog=new Ae("#162238",.04),n.add(Dn(16,20,"#2A3348","#232B3E",6)),n.add(_(16,6,.3,T("#2E3A52"),0,3,-3.2));for(let o=0;o<4;o++){let r=yt(.6,3,"#9FC8FF",1.4);r.rotation.x=Math.PI/2,r.position.set(-3+o*2,4.2,-1),n.add(r)}let t=yt(2.6,1.4,"#7FD08A",.5);t.position.set(0,2.8,-3.03),n.add(t);let i=fe(520,280,o=>{o.fillStyle="#0A1A12",o.fillRect(0,0,520,280),o.strokeStyle="#7FD08A",o.lineWidth=4,o.beginPath();for(let r=0;r<520;r++)o.lineTo(r,140+Math.sin(r*.08)*40*Math.sin(r*.013));o.stroke()}),s=new D(new ue(2.5,1.3),new Ye({map:i}));s.position.set(0,2.8,-3.02),n.add(s),n.add(new ge("#6E86C8","#101420",.8)),n.add(ke("#BFD4FF",1.4,[3,6,5],8,30))},hall:(n,e)=>{n.fog=new Ae("#1E2236",.02),ns(n,"#2F4A7A"),n.add(_(30,10,.3,T("#E8E2D2"),0,5,-8));let t=fe(512,512,o=>{o.clearRect(0,0,512,512),o.strokeStyle="#4A86C7",o.lineWidth=16,o.beginPath(),o.arc(256,256,200,0,7),o.stroke();for(let r=1;r<4;r++)o.beginPath(),o.arc(256,256,r*55,0,7),o.stroke();o.beginPath(),o.moveTo(56,256),o.lineTo(456,256),o.moveTo(256,56),o.lineTo(256,456),o.stroke()}),i=Ce(t,4,4);i.position.set(0,6,-7.8),n.add(i);let s=new D(new en(4,.35,10,48),T("#8E6242"));s.rotation.x=Math.PI/2,s.position.set(0,.8,-1),n.add(s);for(let o=0;o<8;o++){let r=new We("#FFE8C0",5,10,1.6);r.position.set(-6+o*1.8,6,0),n.add(r)}n.add(new ge("#E8E8FF","#3A3A50",.9)),n.add(ke("#FFF0D8",1.6,[4,10,8],12,40))},super:(n,e)=>{n.fog=new Ae("#E6E2D6",.03),n.add(Dn(9,40));for(let i of[-1,1]){n.add(_(.7,4.2,30,T("#8F96A3"),i*3.6,2.1,-10));for(let s=0;s<4;s++)n.add(_(1.2,.05,30,T("#DDE0E4"),i*3,.5+s*.9,-10))}let t=ye(3);for(let i=0;i<160;i++){let s=i%2?1:-1;t()<.55||n.add(_(.3,.3,.4,T(["#3F8A52","#6E9A50","#E8843E","#C64236","#F2C14E"][i%5]),s*3,.7+Math.floor(t()*4)*.9,-i*.18))}for(let i=0;i<6;i++){let s=yt(1,2.6,"#FFF6DE",1.6);s.rotation.x=Math.PI/2,s.position.set(0,4.6,2-i*5),n.add(s)}n.add(new ge("#FFFFFF","#B9B3A6",1)),n.add(ke("#FFF6E0",.8,[1,8,6],10,30))},zoo:(n,e)=>{re.parque(n,{});for(let t=0;t<12;t++)n.add(_(.08,1.4,.08,T("#3A3A40",{metalness:.5}),-4+t*.7,.7,1.2));n.add(_(8,.08,.08,T("#3A3A40"),0,1.35,1.2))},noite:(n,e)=>{Er(n,{night:!0,wall:"#3A3050"})},ruina:(n,e)=>{n.fog=new Ae("#8A8070",.03),it(n,-100,400,160,[[0,"#7A8A9A"],[1,"#C8C0B0"]]),ns(n,"#8A8070");let t=ye(8);for(let i=0;i<40;i++){let s=_(.4+t()*1.6,.3+t()*1,.4+t()*1.4,T(["#9A9088","#8A8078","#B0A898"][i%3]),(t()-.5)*10,.3,-1-t()*8);s.rotation.set(t(),t()*3,t()*.4),n.add(s)}Kh(n,.8)}};function Ey(n,e){n.background=new oe(e)}function yy(n,e={}){let t=Zh({outfit:e.outfit||"hero",hair:e.hair,hairc:e.hairc,lash:!!e.lash,glasses:e.glasses,glow:e.glow??.14});return t.place(e.x||0,e.z||0,e.y||0,e.s||1),t.tint(e.tint||"#FFF0DC"),n.add(t.root),t}var Ay=(n,e,t)=>{if(!n)return t;let i=t;for(let[s,o]of n)e>=s&&(i=o);return i};function jh(n,e,t){let i=Eu(n,e,t.bg||"#F1C39A",t.fov||32),s=i.scene;(re[t.amb]||(()=>{}))(s,t.ambo||{});let o=(t.atores||[]).map(a=>{let l=a.tipo==="humano"?yy(s,a):(()=>{let c=xu(a.tipo,a);return c.place(a.x||0,a.z||0,a.y||0,a.s||1),s.add(c.root),c})();return{a,k:l}}),r=t.extra?t.extra(s,i,o.map(a=>a.k)):null;return i.update=(a,l)=>{$h.value=a;let c=i.camera,h=s.userData.bub;h&&h.forEach((g,E)=>g.position.set(-4+E%12*.7,-2.5+(l*.5+E*.13)%7,-2-E%5*1.5));let d=Ka(t.cam.map(([g,E])=>[g,E]),l),u=Ka(t.cam.map(([g,,E])=>[g,E]),l);yu(c,d,u,0);for(let{a:g,k:E}of o){if(g.move){let f=g.move(l);E.root.position.set(f[0],f[1],f[2])}E.face(c),E.eye(Ay(g.eyes,l,g.tipo==="humano"?"look":"open"));let m=(g.talk||[]).some(([f,A])=>l>=f&&l<A);g.tipo==="humano"?g.pose?g.pose(E,l):E.pose({armL:[12,8],armR:[m?50+Math.sin(l*8)*15:12,m?30:8],bob:m?Math.abs(Math.sin(l*8))*.015:0}):(E.talk(l,m),g.pose&&g.pose(E,l))}return s.userData.tick&&s.userData.tick(l,a,c),r&&r.update&&r.update(l,a,c),{focus:t.f?Ka(t.f,l):5,range:t.range??2.4,blur:t.blur??12,bloom:.3,bloomT:.92,vig:.45,exposure:1.02,...t.look||{},...t.lookFn?t.lookFn(l):{}}},i}function Iu(n,e,t,i="#E8667F"){n.add(_(2.2,.45,3,T("#6B4A33"),e,.25,t)),n.add(_(2.1,.3,2.8,T("#F3EEE4"),e,.6,t)),n.add(_(2.18,.2,1.9,T(i,{roughness:.9}),e,.8,t+.5)),n.add(_(2.2,1.3,.16,T("#5A3C28"),e,.9,t-1.55)),n.add(_(.8,.2,.45,T("#FFFFFF"),e-.5,.82,t-1.1)),n.add(_(.8,.2,.45,T("#F6E6C8"),e+.5,.82,t-1.1))}function Lu(n,e=Math.PI/2){n.root.rotation.z=e}function Du(n,e={}){let{w:t=640,h:i=400,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64,font:a="800",tail:l="left"}=e;return fe(t,i,c=>{c.clearRect(0,0,t,i),c.fillStyle=s,c.strokeStyle="#2A2A34",c.lineWidth=8,c.beginPath(),c.ellipse(t/2,i*.42,t*.46,i*.37,0,0,7),c.fill(),c.stroke();let h=l==="left"?t*.3:t*.7;for(let[u,p,g]of[[h,i*.86,20],[h+(l==="left"?-40:40),i*.96,11]])c.beginPath(),c.arc(u,p,g,0,7),c.fill(),c.stroke();c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.font=`${a} ${r}px Inter`;let d=Array.isArray(n)?n:[n];d.forEach((u,p)=>c.fillText(u,t/2,i*.42+(p-(d.length-1)/2)*r*1.15))})}function Hu(n,e={}){let{w:t=640,h:i=300,size:s=66}=e;return fe(t,i,o=>{o.clearRect(0,0,t,i),o.fillStyle="#FFFFFF",o.strokeStyle="#2A2A34",o.lineWidth=8,o.beginPath(),o.roundRect(10,10,t-20,i*.72,40),o.fill(),o.stroke(),o.beginPath(),o.moveTo(t*.3,i*.72+6),o.lineTo(t*.26,i*.98),o.lineTo(t*.42,i*.72+6),o.fill(),o.stroke(),o.fillStyle="#2A2A34",o.font=`800 ${s}px Inter`,o.textAlign="center",o.textBaseline="middle";let r=Array.isArray(n)?n:[n];r.forEach((a,l)=>o.fillText(a,t/2,i*.38+(l-(r.length-1)/2)*s*1.15))})}function sl(n,e="#F2C14E",t=140,i=256,s=200){return fe(i,s,o=>{o.clearRect(0,0,i,s),o.font=`900 ${t}px Fraunces`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=12,o.strokeStyle="#2A2A34",o.strokeText(n,i/2,s/2),o.fillStyle=e,o.fillText(n,i/2,s/2)})}var Ar=[0,5.78,7.4,8.98,13.6,19.24,29.32,31.6,36.32,46.32,50.12,68.92,78.44,80.16,82.76,91.02,94.52,97.72,102,109.86,113.14,117.54,119.48,128.06,130.12,136.52,139.72,141.2,145.2,148.14,154.92,157.18,161.7,166.64,172,175.8,188.42,198.14,203.44,204.6,208.94,221.56,229.78,234.84,238.14,240.2,243.98,250.36,252.02,254.9,263.42,265.82,269.64,280.8,293.02,300.84,305.06,309.1,312.04,316.54,320.24,325.28,327.74,331.68,339.08,342.48,344.86,358.3,362.58,373.34,379,383.92,387.24,389.26,392.34,396.26,405.18,409.14,412.78,416.34,427.38,434.8,437.48,453.98,456.56,465.38,472.84,476.54,480.96,483.64,486.62,490.46,494.56,496.76,501.84,504.33,505.2,506.54,513.08,518.26,522.28,527.98,530.56,534.48,537.46,540.92,542.42,544.62,553.22,558.12,561.98,563.84,566.28],vy=[["viernes",0],["diez",.8],["de",1.24],["la",1.46],["noche",1.56],["estas",2.8],["tirado",3.16],["en",3.62],["la",3.74],["cama",3.86],["mirando",4.12],["el",4.58],["techo",4.74],["y",5.78],["te",5.82],["vibra",5.94],["el",6.26],["movil",6.36],["es",7.4],["tu",7.56],["crush",8.34],["manana",8.98],["vienes",9.24],["a",9.56],["mi",9.66],["casa",9.76],["a",9.96],["ver",10.14],["una",10.24],["peli",10.4],["mis",11.16],["padres",11.32],["tambien",11.56],["estan",11.92],["tranqui",12.52],["lo",13.6],["lees",13.8],["una",14.14],["vez",14.3],["lo",15.26],["lees",15.36],["otra",15.72],["vez",15.9],["lo",16.72],["lees",16.94],["veinte",17.24],["veces",17.76],["escribes",19.24],["vale",19.8],["lo",20.76],["borras",20.9],["escribes",22.1],["si",22.66],["claro",23.1],["lo",23.82],["borras",24.02],["escribes",25.44],["bueno",26],["vale",26.64],["si",27.24],["quieres",27.32],["lo",28.08],["borras",28.34],["al",29.32],["final",29.44],["mandas",30.3],["vale",30.84],["y",31.6],["te",31.74],["pasas",31.86],["toda",32.2],["la",32.5],["noche",32.72],["pensando",32.98],["que",33.5],["el",33.76],["pulgar",33.9],["ha",34.28],["sido",34.64],["un",34.94],["error",35.12],["al",36.32],["dia",36.62],["siguiente",36.76],["estas",37.62],["en",37.84],["su",38.08],["sofa",38.2],["tu",39.06],["crush",39.34],["a",39.5],["un",39.64],["lado",39.72],["tu",40.46],["al",40.54],["otro",40.92],["un",41.74],["bol",41.92],["de",42.12],["palomitas",42.3],["en",42.74],["medio",42.96],["y",43.26],["cuarenta",43.7],["minutos",44.3],["eligiendo",44.66],["que",45.34],["ver",45.54],["hasta",46.32],["que",46.58],["ella",46.78],["dice",46.98],["y",48.02],["si",48.18],["ponemos",48.26],["una",48.68],["de",48.9],["miedo",49.06],["en",50.12],["los",50.42],["proximos",50.54],["minutos",51.08],["vas",51.44],["a",52],["descubrir",52.14],["por",52.62],["que",52.9],["el",53.14],["miedo",53.3],["puede",53.64],["hacer",53.92],["que",54.2],["alguien",54.42],["te",54.74],["guste",54.96],["mas",55.36],["que",55.54],["le",56.24],["pasa",56.4],["a",56.64],["tu",56.82],["corazon",56.92],["cuando",57.32],["ves",57.62],["una",57.94],["peli",58.14],["al",58.46],["lado",58.58],["de",58.8],["alguien",58.98],["y",59.3],["por",59.84],["que",60.04],["todo",60.16],["es",60.48],["mas",60.74],["intenso",60.96],["cuando",61.6],["lo",61.82],["vives",62.06],["acompanado",62.34],["y",63.64],["al",63.88],["final",64],["vas",64.24],["a",65.08],["descubrir",65.22],["por",65.72],["que",66.02],["tu",66.28],["crush",66.63],["eligio",66.8],["esa",67.54],["peli",67.8],["si",68.92],["te",69.28],["gustan",69.4],["estas",69.72],["historias",69.96],["de",70.5],["y",71.2],["si",71.28],["suscribete",71.92],["y",72.76],["activa",73.08],["la",73.44],["campanita",73.52],["porque",74.54],["esta",74.82],["noche",75.12],["no",75.44],["va",75.96],["a",76.12],["salir",76.22],["como",76.46],["la",76.78],["habias",76.94],["planeado",77.18],["vamos",78.44],["alla",78.78],["capitulo",80.16],["uno",80.83],["el",80.98],["sofa",81.7],["el",82.76],["sofa",83.28],["es",83.74],["enorme",84.12],["y",85.16],["vosotros",85.32],["estais",85.78],["sentados",86.22],["en",86.66],["las",86.86],["dos",87.02],["puntas",87.2],["como",87.94],["si",88.2],["hubiera",88.36],["una",88.6],["pared",88.76],["invisible",89.02],["en",89.54],["medio",89.82],["su",91.02],["madre",91.22],["entra",91.44],["en",91.8],["el",91.96],["salon",92.06],["quereis",93.1],["algo",93.34],["de",93.58],["beber",93.72],["no",94.52],["gracias",95.04],["decis",95.82],["los",96.2],["dos",96.4],["a",96.6],["la",96.76],["vez",96.82],["su",97.72],["madre",97.92],["sonrie",98.16],["de",98.76],["una",98.84],["forma",99],["muy",99.36],["rara",99.8],["y",100.66],["se",100.9],["va",101],["su",102],["hermano",102.14],["pequeno",102.46],["asoma",102.72],["la",103.24],["cabeza",103.38],["por",103.7],["la",103.94],["puerta",104.06],["os",104.98],["mira",105.14],["te",105.96],["mira",106.1],["a",106.34],["ti",106.52],["y",106.64],["dice",107.26],["este",107.56],["es",108.58],["el",108.88],["que",109.06],["fuera",109.86],["grita",110.58],["tu",110.88],["crush",111.17],["y",111.3],["le",111.68],["tira",111.78],["un",112],["cojin",112.12],["tu",113.14],["haces",113.38],["como",113.64],["que",113.94],["no",114.12],["has",114.26],["oido",114.4],["nada",114.62],["pero",115.34],["lo",115.54],["has",115.76],["oido",115.96],["todo",116.34],["el",117.54],["que",117.7],["que",118.46],["le",119.48],["da",119.7],["al",119.84],["play",119.96],["la",120.64],["peli",120.86],["empieza",121.16],["una",122.2],["casa",122.42],["vieja",122.74],["una",123.72],["nina",123.86],["con",124.22],["un",124.44],["muneco",124.56],["una",125.52],["musica",125.7],["que",126.14],["ya",126.42],["da",126.66],["mal",126.82],["rollo",127.04],["y",128.06],["tu",128.16],["tienes",128.36],["un",128.88],["problema",129.08],["tienes",130.12],["hambre",130.5],["las",131.68],["palomitas",131.82],["estan",132.32],["en",132.68],["medio",132.86],["y",133.66],["para",133.72],["llegar",133.9],["a",134.14],["ellas",134.34],["tienes",134.58],["que",135.04],["acercarte",135.26],["te",136.52],["acercas",136.68],["un",137.12],["poco",137.3],["coges",137.56],["una",138.46],["palomita",138.64],["te",139.72],["quedas",139.88],["ahi",140.22],["ella",141.2],["no",141.46],["dice",141.74],["nada",141.98],["pero",142.74],["tampoco",143.02],["se",143.5],["aparta",143.78],["capitulo",145.2],["dos",145.91],["el",146.1],["susto",146.72],["minuto",148.14],["veinte",148.6],["la",149.56],["nina",149.78],["baja",150.1],["al",150.38],["sotano",150.6],["todo",151.5],["esta",151.7],["oscuro",152.06],["silencio",153.2],["total",153.78],["y",154.92],["de",155.02],["repente",155.14],["pum",156.36],["tu",157.18],["crush",157.48],["pega",157.62],["un",157.88],["salto",158.1],["grita",158.8],["y",159.1],["te",159.42],["agarra",159.54],["el",159.86],["brazo",159.94],["con",160.24],["las",160.42],["dos",160.62],["manos",160.8],["las",161.7],["palomitas",161.84],["salen",162.32],["volando",162.74],["medio",163.46],["bol",163.95],["en",164.06],["el",164.2],["suelo",164.32],["una",164.96],["palomita",165.12],["en",165.58],["tu",165.7],["pelo",165.82],["ella",166.64],["se",166.88],["rie",167.1],["tu",167.8],["te",167.96],["ries",168.28],["pero",168.98],["ninguno",169.18],["de",169.7],["los",169.82],["dos",169.98],["suelta",170.24],["el",170.84],["brazo",170.94],["y",172],["aqui",172.24],["la",172.42],["ciencia",172.58],["tiene",172.98],["algo",173.32],["muy",173.6],["curioso",173.94],["que",174.48],["contarte",174.62],["en",175.8],["mil",176.3],["novecientos",176.6],["setenta",176.9],["y",177.2],["cuatro",177.5],["dos",177.8],["psicologos",178.02],["de",178.6],["canada",178.72],["donald",179.52],["dutton",179.93],["y",180.18],["arthur",180.42],["aron",180.66],["hicieron",181.32],["un",181.62],["experimento",181.8],["en",182.5],["un",182.58],["puente",182.74],["colgante",183.04],["un",184.06],["puente",184.22],["estrecho",184.56],["que",185.16],["se",185.48],["movia",185.64],["a",186.06],["setenta",186.65],["metros",186.86],["sobre",187.28],["un",187.64],["rio",187.84],["en",188.42],["mitad",188.58],["del",188.78],["puente",189.06],["una",189.46],["chica",189.98],["paraba",190.3],["a",190.68],["los",190.84],["chicos",190.96],["que",191.26],["cruzaban",191.44],["les",192.34],["pedia",192.46],["que",192.8],["rellenaran",192.96],["una",193.48],["encuesta",193.68],["y",194.14],["les",194.52],["daba",194.68],["su",194.86],["numero",195.08],["de",195.36],["telefono",195.54],["por",196],["si",196.5],["querian",196.68],["saber",197.04],["mas",197.32],["y",198.14],["luego",198.3],["repitieron",198.74],["lo",199.16],["mismo",199.34],["en",199.64],["un",199.86],["puente",200.02],["bajito",200.34],["firme",201.24],["sin",201.92],["nada",202.14],["de",202.44],["miedo",202.62],["el",203.44],["resultado",203.6],["los",204.6],["chicos",204.82],["del",205.06],["puente",205.3],["que",205.66],["daba",205.82],["miedo",206.02],["la",206.36],["llamaron",206.7],["muchas",207.14],["mas",207.58],["veces",207.94],["la",208.94],["explicacion",209.24],["es",209.86],["esta",210.08],["cuando",210.92],["tienes",211.08],["miedo",211.46],["el",212.2],["corazon",212.26],["se",212.62],["acelera",212.9],["respiras",213.34],["mas",214.2],["rapido",214.36],["y",214.74],["notas",215.14],["un",215.46],["cosquilleo",215.96],["en",216.32],["el",216.48],["estomago",216.58],["y",217.56],["eso",217.64],["se",217.9],["parece",218.1],["muchisimo",218.36],["a",219.12],["lo",219.36],["que",219.44],["sientes",219.58],["cuando",219.92],["alguien",220.2],["te",220.64],["gusta",220.84],["asi",221.56],["que",221.86],["a",222.38],["veces",222.46],["el",223.2],["cerebro",223.32],["se",223.68],["lia",223.88],["nota",224.6],["el",224.94],["corazon",225.04],["a",225.38],["mil",225.56],["y",225.74],["piensa",226.06],["esto",226.92],["debe",227.22],["ser",227.44],["por",227.68],["la",227.86],["persona",228.02],["que",228.38],["tengo",228.56],["al",228.82],["lado",228.96],["o",229.78],["sea",229.94],["que",230.64],["una",230.72],["peli",230.94],["de",231.28],["miedo",231.38],["es",231.74],["un",232.48],["puente",232.66],["colgante",233.06],["en",233.62],["tu",233.8],["salon",233.92],["pero",234.84],["eso",235.08],["no",235.34],["es",235.6],["todo",235.8],["lo",236],["que",236.22],["pasa",236.34],["en",236.64],["ese",236.82],["sofa",237],["capitulo",238.14],["tres",238.79],["el",239],["heroe",239.76],["la",240.2],["peli",241],["sigue",241.3],["cada",241.98],["vez",242.22],["da",242.56],["mas",242.78],["miedo",243.18],["y",243.98],["tu",244.14],["tienes",244.34],["un",244.86],["plan",245.1],["vas",245.74],["a",246.02],["hacerte",246.18],["el",246.58],["valiente",246.74],["vas",247.64],["a",247.84],["ver",247.98],["toda",248.12],["la",248.44],["peli",248.7],["sin",248.98],["pestanear",249.16],["pero",250.36],["hay",250.6],["un",250.88],["problema",251],["a",252.02],["ti",252.2],["las",252.36],["pelis",252.62],["de",252.96],["miedo",253.1],["te",253.42],["dan",253.68],["panico",253.88],["te",254.9],["tapas",255.04],["la",255.34],["cara",255.48],["con",255.7],["el",255.88],["cojin",256],["miras",256.66],["entre",257.06],["los",257.26],["dedos",257.42],["cuando",258.22],["suena",258.46],["la",258.8],["musica",258.94],["rara",259.24],["cierras",260.02],["los",260.34],["ojos",260.5],["y",260.82],["haces",261.06],["como",261.34],["que",261.6],["te",261.76],["rascas",261.9],["la",262.32],["frente",262.46],["ella",263.42],["te",263.64],["mira",263.86],["tienes",264.68],["miedo",265.02],["yo",265.82],["que",266.46],["va",266.66],["estoy",267.74],["concentrado",268.34],["en",269.64],["mil",270.153],["novecientos",270.447],["ochenta",270.74],["y",271.033],["seis",271.327],["un",271.62],["equipo",271.82],["de",272.04],["investigadores",272.26],["de",272.94],["estados",273.2],["unidos",273.5],["con",274.34],["dolf",274.847],["zillmann",275.233],["puso",275.62],["a",275.86],["parejas",276],["de",276.34],["chicos",276.54],["y",276.84],["chicas",277.04],["que",277.36],["no",277.7],["se",277.84],["conocian",277.98],["a",278.48],["ver",278.94],["juntos",279.08],["una",279.42],["peli",279.7],["de",280.06],["miedo",280.18],["pero",280.8],["habia",281.14],["truco",281.46],["uno",282.32],["de",282.56],["los",282.7],["dos",282.86],["estaba",283.1],["compinchado",283.64],["con",284.48],["los",284.68],["investigadores",284.82],["y",285.6],["tenia",286.2],["orden",286.48],["de",286.78],["comportarse",287],["de",287.68],["una",287.84],["forma",288.06],["concreta",288.38],["o",289.38],["muy",289.62],["tranquilo",289.84],["y",290.4],["valiente",290.48],["o",291.44],["muy",291.54],["asustado",291.86],["y",293.02],["vieron",293.18],["que",293.4],["la",293.7],["persona",293.82],["que",294.16],["lo",294.38],["veia",294.5],["con",294.84],["alguien",295.06],["tranquilo",295.3],["que",296.28],["controlaba",296.32],["el",296.9],["miedo",297.04],["a",297.76],["veces",297.84],["lo",298.04],["encontraba",298.28],["mas",298.84],["atractivo",299.18],["despues",299.82],["pero",300.84],["tu",301.08],["no",301.32],["estas",301.62],["tranquilo",301.94],["tu",302.9],["estas",303],["temblando",303.34],["detras",303.98],["de",304.44],["un",304.6],["cojin",304.7],["y",305.06],["justo",305.68],["en",306.02],["ese",306.26],["momento",306.46],["se",307.46],["va",307.76],["la",307.92],["luz",308.06],["capitulo",309.1],["cuatro",309.87],["a",310.04],["oscuras",310.76],["oscuridad",312.04],["total",312.64],["la",313.54],["tele",313.76],["apagada",313.96],["la",314.96],["casa",315.06],["en",315.3],["silencio",315.52],["tu",316.54],["crush",316.86],["grita",317.02],["tu",317.96],["gritas",318.14],["mas",318.62],["fuerte",318.9],["que",319.3],["ella",319.5],["desde",320.24],["el",320.44],["pasillo",320.64],["se",320.98],["oye",321.22],["a",321.44],["su",321.52],["hermano",321.62],["jajaja",322.42],["el",323.34],["novio",323.48],["grita",323.76],["como",324.06],["una",324.32],["nina",324.56],["no",325.28],["es",325.52],["mi",325.7],["novio",325.84],["grita",326.56],["ella",326.94],["y",327.74],["luego",327.8],["mas",328.5],["bajito",328.62],["solo",329.42],["para",329.62],["ti",329.86],["perdon",330.5],["os",331.68],["quedais",331.86],["quietos",332.16],["en",332.68],["la",332.84],["oscuridad",332.94],["uno",333.94],["al",334.18],["lado",334.42],["del",334.62],["otro",334.84],["muy",335.62],["cerca",335.86],["mas",336.78],["cerca",337.04],["que",337.4],["en",337.62],["toda",337.78],["la",338.04],["noche",338.26],["y",339.08],["lo",339.22],["notas",339.32],["el",340.2],["corazon",340.32],["te",340.78],["va",341.1],["a",341.32],["mil",341.44],["y",342.48],["aqui",342.64],["viene",342.84],["otra",343.18],["cosa",343.46],["curiosa",343.78],["en",344.86],["dos",345.245],["mil",345.51],["quince",345.775],["unas",346.04],["investigadoras",346.26],["de",347.12],["israel",347.24],["con",348.02],["yulia",348.27],["golland",348.4],["pusieron",349.24],["a",349.58],["personas",349.68],["a",350.06],["ver",350.36],["videos",350.48],["emocionantes",350.78],["sentadas",351.52],["juntas",352.08],["en",353],["la",353.1],["misma",353.22],["sala",353.42],["sin",354.16],["hablar",354.38],["sin",355.06],["mirarse",355.28],["solo",356.22],["una",356.5],["al",356.86],["lado",357.06],["de",357.28],["la",357.44],["otra",357.56],["y",358.3],["midieron",358.4],["sus",358.72],["cuerpos",359.02],["el",359.92],["corazon",360.06],["el",361.04],["sudor",361.14],["de",361.5],["la",361.62],["piel",361.74],["y",362.58],["vieron",362.68],["algo",362.92],["increible",363.3],["las",364.44],["reacciones",364.6],["de",365.14],["su",365.34],["cuerpo",365.48],["se",365.84],["iban",366.08],["pareciendo",366.3],["como",367.36],["si",367.6],["se",367.8],["sincronizaran",367.92],["como",369.12],["si",369.32],["los",369.48],["dos",369.66],["cuerpos",369.82],["bailaran",370.32],["al",370.86],["mismo",371.08],["ritmo",371.34],["sin",371.86],["darse",372.08],["cuenta",372.52],["y",373.34],["ademas",373.54],["las",374.26],["personas",374.38],["que",374.78],["estaban",375],["mas",375.32],["sincronizadas",375.64],["sentian",376.36],["emociones",377],["mas",377.5],["parecidas",377.92],["o",379],["sea",379.2],["que",379.8],["cuando",379.86],["ves",380.08],["una",380.34],["peli",380.52],["al",380.82],["lado",380.98],["de",381.18],["alguien",381.38],["no",382.1],["solo",382.18],["estais",382.46],["viendo",382.86],["lo",383.04],["mismo",383.24],["en",383.92],["cierto",384.06],["modo",384.26],["estais",384.96],["sintiendo",385.46],["lo",386.08],["mismo",386.3],["entonces",387.24],["vuelve",387.8],["la",388.5],["luz",388.64],["y",389.26],["tu",389.42],["crush",389.69],["esta",389.84],["agarrando",390.4],["tu",390.96],["mano",391.14],["capitulo",392.34],["cinco",393.14],["todo",393.32],["es",394.08],["mejor",394.4],["acompanado",394.8],["ella",396.26],["mira",396.56],["su",396.84],["mano",397.08],["mira",397.78],["tu",398.18],["mano",398.46],["y",399.2],["la",399.5],["suelta",399.62],["despacio",400],["esta",401.08],["vez",401.36],["no",401.58],["sale",401.92],["corriendo",402.18],["esta",403.16],["vez",403.52],["sonrie",403.8],["su",405.18],["madre",405.38],["aparece",405.62],["en",405.98],["la",406.22],["puerta",406.34],["con",406.62],["una",406.9],["linterna",407.1],["estais",408.1],["bien",408.42],["si",409.14],["decis",409.86],["los",410.26],["dos",410.46],["a",410.68],["la",410.82],["vez",410.9],["otra",411.64],["vez",411.94],["su",412.78],["madre",413],["vuelve",413.26],["a",413.7],["sonreir",413.8],["de",414.28],["esa",414.44],["forma",414.62],["tan",414.96],["rara",415.4],["poneis",416.34],["la",416.7],["peli",416.86],["otra",417.16],["vez",417.38],["y",418.06],["ahora",418.22],["todo",418.48],["es",418.88],["distinto",419.18],["os",420.18],["reis",420.4],["de",420.68],["los",420.8],["sustos",420.92],["comentais",421.72],["las",422.2],["tonterias",422.38],["de",422.94],["los",423.12],["personajes",423.24],["no",424.3],["bajes",424.5],["al",424.84],["sotano",425.02],["que",425.44],["no",425.88],["abras",426.06],["esa",426.34],["puerta",426.58],["y",427.38],["te",427.6],["das",427.7],["cuenta",427.86],["de",428.18],["que",428.44],["te",428.52],["lo",428.66],["estas",428.78],["pasando",429.04],["genial",429.62],["con",430.74],["una",430.9],["peli",431.08],["que",431.58],["si",431.64],["la",431.96],["vieras",432.1],["tu",432.42],["solo",432.58],["te",433.08],["pareceria",433.18],["horrible",433.74],["y",434.8],["eso",435.04],["tambien",435.32],["tiene",435.8],["explicacion",436.12],["en",437.48],["dos",437.86],["mil",438.12],["catorce",438.38],["una",438.64],["investigadora",438.84],["de",439.46],["la",439.66],["universidad",439.76],["de",440.32],["yale",440.48],["erica",441.03],["boothby",441.32],["hizo",442.08],["un",442.26],["experimento",442.42],["muy",443.14],["simple",443.46],["dio",444.34],["a",444.64],["probar",444.74],["el",445.06],["mismo",445.22],["chocolate",445.44],["a",445.96],["varias",446.2],["personas",446.44],["unas",447.58],["lo",447.92],["probaban",448.08],["a",448.5],["la",448.64],["vez",448.68],["que",448.9],["otra",449.06],["persona",449.24],["otras",449.72],["lo",450.42],["probaban",450.74],["mientras",451.2],["la",451.42],["otra",451.8],["persona",451.98],["hacia",452.48],["otra",452.86],["cosa",453.12],["era",453.98],["exactamente",454.18],["el",454.9],["mismo",455.32],["chocolate",455.62],["pero",456.56],["los",456.84],["que",457.04],["lo",457.18],["probaban",457.28],["a",457.72],["la",457.82],["vez",457.88],["que",458.08],["el",458.24],["otro",458.36],["dijeron",458.82],["que",459.24],["les",459.36],["sabia",459.48],["mas",459.9],["rico",460.22],["y",461.1],["cuando",461.16],["el",461.36],["chocolate",461.52],["era",461.9],["amargo",462.24],["les",462.98],["sabia",463.08],["todavia",463.48],["mas",463.84],["amargo",464.42],["lo",465.38],["que",465.58],["se",465.68],["vive",465.82],["a",466],["la",466.18],["vez",466.26],["que",466.48],["otra",466.62],["persona",466.82],["se",467.32],["siente",467.6],["mas",467.98],["fuerte",468.32],["lo",469.26],["bueno",469.38],["mas",470],["bueno",470.26],["lo",470.94],["malo",471.12],["mas",471.84],["malo",472.06],["por",472.84],["eso",473.04],["una",473.36],["peli",473.5],["de",473.8],["miedo",473.92],["da",474.22],["mas",474.5],["miedo",474.84],["con",475.18],["alguien",475.44],["al",475.68],["lado",475.88],["y",476.54],["por",476.68],["eso",476.86],["esa",477.1],["noche",477.34],["se",477.62],["te",478.04],["va",478.18],["a",478.34],["quedar",478.42],["grabada",478.58],["para",479.18],["siempre",479.42],["capitulo",480.96],["seis",481.69],["la",481.86],["verdad",482.62],["la",483.64],["peli",483.96],["termina",484.24],["salen",485.12],["los",485.44],["creditos",485.58],["tu",486.62],["respiras",486.78],["por",487.54],["fin",487.74],["has",488.06],["sobrevivido",488.82],["ella",490.46],["apaga",490.46],["la",490.88],["tele",491.04],["se",491.8],["queda",491.94],["callada",492.16],["un",492.56],["momento",492.72],["y",493.66],["dice",493.74],["te",494.56],["tengo",494.78],["que",495.04],["confesar",495.2],["una",495.62],["cosa",495.86],["tu",496.76],["corazon",496.88],["se",497.26],["vuelve",497.56],["a",497.94],["acelerar",498.08],["y",498.94],["esta",499],["vez",499.22],["no",499.52],["hay",499.86],["ninguna",499.98],["peli",500.46],["de",500.82],["miedo",500.94],["esta",501.84],["peli",502.12],["ya",502.56],["la",503.26],["habia",503.38],["visto",503.56],["ah",504.333],["si",504.767],["tres",505.2],["veces",505.54],["te",506.54],["quedas",506.72],["mirandola",507],["pero",508.1],["si",508.3],["has",509.04],["gritado",509.18],["y",509.66],["has",510.22],["saltado",510.38],["y",510.9],["me",511.42],["has",511.54],["agarrado",511.68],["el",512.06],["brazo",512.2],["ella",513.08],["se",513.34],["pone",513.56],["roja",513.78],["muy",514.68],["roja",515.02],["coge",515.98],["un",516.22],["cojin",516.36],["y",516.7],["se",516.98],["tapa",517.12],["la",517.32],["cara",517.5],["ya",518.26],["dice",519.04],["detras",519.36],["del",519.74],["cojin",519.88],["por",520.78],["eso",521],["la",521.18],["elegi",521.36],["silencio",522.28],["desde",523.56],["el",523.76],["pasillo",523.98],["su",524.4],["hermano",524.72],["grita",525.12],["te",525.86],["lo",525.96],["dije",526.1],["mama",526.34],["es",527.1],["el",527.24],["que",527.4],["fuera",527.98],["gritais",528.82],["los",529.32],["dos",529.5],["a",529.74],["la",529.86],["vez",529.94],["y",530.56],["esta",530.68],["vez",530.92],["os",531.413],["reis",531.647],["tanto",531.88],["que",532.2],["se",532.5],["os",532.64],["saltan",532.78],["las",533.18],["lagrimas",533.4],["cuando",534.48],["te",534.7],["vas",534.92],["ella",535.44],["te",535.62],["acompana",535.78],["a",536.3],["la",536.42],["puerta",536.48],["el",537.46],["sabado",537.64],["que",537.96],["viene",538.12],["otra",538.9],["te",539.26],["pregunta",539.82],["vale",540.92],["dices",541.68],["y",542.42],["esta",542.56],["vez",542.84],["sin",543.38],["pulgar",543.56],["ahora",544.62],["te",544.9],["toca",545.1],["a",545.3],["ti",545.46],["que",545.54],["habrias",546.28],["hecho",546.62],["tu",546.84],["cuando",547.06],["se",547.3],["fue",547.54],["la",547.74],["luz",547.86],["le",548.68],["habrias",548.78],["cogido",549.16],["la",549.56],["mano",549.72],["o",550.02],["habrias",550.64],["gritado",551],["mas",551.48],["fuerte",551.76],["que",552.12],["ella",552.38],["escribelo",553.22],["en",553.78],["los",553.84],["comentarios",553.94],["las",554.92],["mejores",555.06],["respuestas",555.36],["pueden",555.94],["salir",556.28],["en",556.58],["el",556.78],["proximo",556.9],["video",557.16],["y",558.12],["si",558.2],["quieres",558.3],["saber",558.54],["que",558.82],["peli",559.08],["eligen",559.61],["el",559.8],["sabado",559.9],["que",560.2],["viene",560.36],["suscribete",560.92],["ah",561.98],["y",562.54],["una",562.6],["cosa",562.78],["mas",563],["su",563.84],["hermano",563.94],["nunca",564.4],["termino",564.68],["la",565.34],["frase",565.46],["pero",566.28],["tu",566.58],["ya",566.86],["sabes",567.46],["como",567.82],["acababa",568.1]],e0=(n,e=0)=>{for(let[t,i]of vy)if(i>=e&&t===n)return i;return e};var ol=(n,e,t=200,i=200)=>{let s=new D(new ue(t,i),T(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},vt=(n,e={})=>{let{w:t=512,h:i=200,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64}=e;return fe(t,i,a=>{a.clearRect(0,0,t,i),a.fillStyle=s,a.beginPath(),a.roundRect(6,6,t-12,i-12,26),a.fill(),a.fillStyle=o,a.font=`900 ${r}px Fraunces`,a.textAlign="center",a.textBaseline="middle",n.forEach((l,c)=>a.fillText(l,t/2,i/2+(c-(n.length-1)/2)*r*1.1))})};function Bu(n="#E9B44C"){let e=new ie;e.add(_(2.4,2.4,9,T(n,{roughness:.5}),0,1.5,0));for(let i=0;i<6;i++)for(let s of[-1,1])e.add(_(.02,.8,1.1,T("#1A2233",{roughness:.1,metalness:.5}),s*1.21,2,-3.6+i*1.4));e.add(_(2.2,1,.02,T("#1A2233",{roughness:.1}),0,2,4.51));let t=_(.02,1.8,1,T("#2A2A34"),1.22,1.2,2.8);e.add(t);for(let i of[-3,3])for(let s of[-1,1]){let o=new D(new tt(.45,.45,.3,20),T("#1A1A20"));o.rotation.z=Math.PI/2,o.position.set(s*1.1,.45,i),e.add(o)}return e}function Ty(n,e=.5){let t=new ie,i=fe(1024,256,o=>{o.clearRect(0,0,1024,256);let r=ye(77);for(let a=0;a<70;a++){let l=o.createRadialGradient(r()*1024,128+(r()-.5)*90,0,0,0,0)}for(let a=0;a<40;a++){let l=r()*1024,c=128+(r()-.5)*70,h=40+r()*80,d=o.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,["rgba(200,180,255,.22)","rgba(255,220,200,.2)","rgba(170,200,255,.2)"][a%3]),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(0,0,1024,256)}o.fillStyle="rgba(20,10,30,.35)";for(let a=0;a<18;a++)o.beginPath(),o.ellipse(r()*1024,128+(r()-.5)*30,40+r()*60,6+r()*8,(r()-.5)*.3,0,7),o.fill();for(let a=0;a<2600;a++){let l=128+(r()+r()+r()-1.5)*70;o.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;let c=r()<.03?2.4:1.2;o.fillRect(r()*1024,l,c,c)}}),s=new D(new ue(400,100),new Ye({map:i,transparent:!0,depthWrite:!1,fog:!1,blending:Rn}));return s.position.set(0,60,-150),s.rotation.z=e,t.add(s),n.add(t),t}function Sy(n,e=0,t=-1){for(let i=0;i<4;i++){let s=_(5,.22,.6,T("#5A3E2A",{roughness:1}),e,.1,t-i*1.1);s.receiveShadow=!0,n.add(s);for(let o=0;o<7;o++){let r=new D(new jt(.16,.35,6),T(["#4F7A44","#6E9A50"][o%2]));r.position.set(e-2.1+o*.7,.38,t-i*1.1),n.add(r)}}}function t0(n,e=40,t=3,i=[-12,12,-40,4]){let s=ye(t),o=fe(256,512,r=>{r.clearRect(0,0,256,512),r.strokeStyle="#3E6A34",r.lineWidth=6,r.beginPath(),r.moveTo(128,512);for(let a=512;a>0;a-=20)r.lineTo(128+Math.sin(a*.05)*40,a);r.stroke();for(let a=0;a<60;a++){r.fillStyle=["#4F8A44","#6EA850","#3E6A34"][a%3],r.beginPath();let l=s()*512;r.ellipse(128+Math.sin(l*.05)*40+(s()-.5)*60,l,16,10,s()*3,0,7),r.fill()}});for(let r=0;r<e;r++){let a=1.5+s()*4,l=Ce(o,a*.5,a),c=s()<.5?-1:1;l.position.set(c*(8.8+s()*.4),a/2,i[2]+s()*(i[3]-i[2])),l.rotation.y=c*-Math.PI/2,n.add(l)}}function Uu(n,e=200,t=5,i=10,s=30,o=2){let r=ye(t),a=fe(64,64,l=>{l.clearRect(0,0,64,64),l.fillStyle="#6E9A50";for(let c=0;c<7;c++)l.beginPath(),l.moveTo(10+c*7,64),l.lineTo(14+c*7+(c-3)*3,10+c%3*8),l.lineTo(18+c*7,64),l.fill()});for(let l=0;l<e;l++){let c=Ce(a,.5,.5);c.position.set((r()-.5)*i,.25,o-r()*s),c.rotation.y=r()*3,n.add(c)}}re.pasteleria=n=>{n.fog=new Ae("#F3D2C0",.02),n.add(Dn(16,14,"#F2E6DA","#E2CFC0",8)),n.add(_(16,5,.3,T("#E89AA8"),0,2.5,-3.2));for(let i=0;i<6;i++)n.add(_(.12,5,.05,T("#F6C2CC"),-6+i*2.4,2.5,-3.02));n.add(_(5.4,1,.9,T("#8A5A3C"),0,.5,-1.2)),n.add(_(5.5,.08,1,T("#F4EEE6"),0,1.04,-1.2)),n.add(_(3.6,.1,.5,T("#F4EEE6"),0,2.1,-3)),n.add(_(3.6,.1,.5,T("#F4EEE6"),0,2.9,-3));let e=Ce(vt(["PASTELER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);e.position.set(0,3.9,-3),n.add(e),n.add(new ge("#FFF0F0","#A07060",1));let t=ke("#FFE6C8",1.8,[3,8,6],8,30);n.add(t);for(let i=0;i<3;i++){let s=new We("#FFD8A8",5,7,1.6);s.position.set(-2+i*2,3.4,-.5),n.add(s)}};re.espacio=n=>{n.background=new oe("#05060E"),an(n,2600,200,3),n.add(new ge("#8FA8FF","#101020",.5));let e=new fi("#FFF4E0",3.2);e.position.set(-10,6,8),n.add(e)};re.aula=n=>{n.fog=new Ae("#E8DCC8",.02),n.add(Dn(16,16,"#C9B89A","#BBA98A",10)),n.add(_(16,5,.3,T("#E8DCC0"),0,2.5,-3.6)),n.add(_(4.4,1.8,.06,T("#2F5A48"),0,2.3,-3.42)),n.add(_(4.6,.1,.2,T("#8E6242"),0,1.36,-3.35));let e=Ce(fe(512,200,t=>{t.clearRect(0,0,512,200),t.fillStyle="#F4F0E4",t.font="700 60px Caveat",t.fillText("EXAMEN  \u2014  2 + 2 = ?",30,90),t.fillText("x\xB2 \u2212 9 = 0",60,170)}),3.4,1.3);e.position.set(0,2.35,-3.38),n.add(e),n.add(new ge("#FFFFFF","#9A8A70",1)),n.add(ke("#FFE8C8",2.2,[-6,8,6],10,40))};re.ruaV=(n,e)=>{yr(n,{seed:e.seed||0,night:e.night,dusk:e.dusk}),e.selva&&(t0(n,60,4),Uu(n,260,6,9,40))};re.apagon=(n,e)=>{n.fog=new Ae("#0A0C18",.03),it(n,-170,500,240,[[0,"#04050C"],[.6,"#0C1028"],[1,"#1A1A34"]]),an(n,1800,200,4),ja(n,!0);let t=6,i=0;for(;t>-60;){let s=7+i*37%5;n.add(ts(300+i,{x:13,z:t-s/2,w:8,d:s,floors:5,side:-1,night:!0,lit:0})),n.add(ts(400+i,{x:-13,z:t-s/2,w:8,d:s,floors:6,side:1,night:!0,lit:0})),t-=s,i++}n.add(new ge("#5A64A8","#141420",.5)),n.add(ke("#8A9AE0",.7,[-10,20,10],30,90))};re.azotea=(n,e)=>{n.background=new oe("#03040A"),n.fog=new Ae("#060814",.008),an(n,4200,200,9),Ty(n,e.ang??.45),ii(n,-60,300,30,["#0E1020","#121428","#161830"],!1,7);let t=_(16,.3,12,T("#3A3A44",{roughness:1}),0,-.15,-2);t.receiveShadow=!0,n.add(t),n.add(_(16,.5,.2,T("#4A4A54"),0,.25,-8)),n.add(_(1.4,1.2,1.4,T("#4A4A54"),4.5,.6,-5)),n.add(new ge("#6A78C8","#141420",.55)),n.add(ke("#9AAAF0",.6,[-6,10,6],12,40))};re.panaderia=n=>{re.pasteleria(n);let e=Ce(vt(["PANADER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);e.position.set(0,3.9,-2.98),n.add(e)};re.metro=n=>{n.background=new oe("#0A0C10"),n.fog=new Ae("#0C1014",.07);let e=T("#4A4E54",{roughness:.9,side:cn}),t=new D(new tt(3.2,3.2,60,32,1,!0,0,Math.PI),e);t.rotation.set(Math.PI/2,0,Math.PI/2),t.rotation.order="YXZ";let i=new ie,s=new D(new tt(3.2,3.2,60,32,1,!0),e);s.rotation.x=Math.PI/2,s.position.set(0,1.2,-20),i.add(s),n.add(i);let o=_(6.4,.1,60,T("#2A2C30"),0,-.05,-20);n.add(o);for(let r of[-.75,.75])n.add(_(.08,.12,60,T("#8A8E98",{metalness:.8,roughness:.3}),r,.1,-20));for(let r=0;r<40;r++)n.add(_(2.2,.08,.2,T("#3A2E26"),0,.03,5-r*1.5));for(let r=0;r<6;r++){let a=new We("#FFE0A0",4,8,1.8);a.position.set(2.2,3,2-r*8),n.add(a);let l=ze("#FFE0A0",.5,.9);l.position.copy(a.position),n.add(l)}n.add(new ge("#8A90A0","#202024",1.1))};re.bosque=(n,e)=>{n.fog=new Ae(e.nieve?"#E8EEF4":"#C8D0B8",.025),it(n,-100,500,200,e.nieve?[[0,"#9AB0C8"],[1,"#EEF2F6"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),ol(n,e.nieve?"#F2F4F8":"#6E8A48");let t=ye(14);for(let i=0;i<26;i++)St(n,(t()-.5)*30,-4-t()*22,1.2+t()*.8,e.nieve?["#4A6A5A","#5A7A6A","#E8EEF4","#FFFFFF"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],i);if(e.ruina){let i=ts(55,{x:6,z:-14,w:10,d:8,floors:5,side:-1,night:!1,lit:0,col:"#A8A49A"});n.add(i),t0(n,0)}n.add(new ge("#E9EEFF","#5A6A4A",.95)),n.add(ke("#FFE8C0",2.4,[-10,14,8],18,60))};re.rio=(n,e)=>{re.parque(n,e);let t=new D(new ue(60,3.4),new _e({color:"#4A8AB0",roughness:.08,metalness:.3}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,-3.6),n.add(t)};re.playa=(n,e)=>{let t=!!e.dusk;n.fog=new Ae(t?"#F2A880":"#CFE8F0",.006),it(n,-200,900,300,t?[[0,"#3A3A78"],[.45,"#C86A88"],[.75,"#F6A060"],[1,"#FFD890"]]:[[0,"#4F9AD8"],[.6,"#9FD0E8"],[1,"#E8F4F0"]]);let i=ze(t?"#FFC070":"#FFFFF0",t?30:16,.9);i.position.set(0,t?6:40,-220),i.material.fog=!1,n.add(i);let s=ol(n,"#E8D4A0"),o=new D(new ue(800,400),new _e({color:t?"#5A6AA0":"#3A9AC0",roughness:.12,metalness:.4}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-206),n.add(o);let r=_(800,.02,.6,T("#F4F8FA"),0,.04,-6.2);if(n.add(r),n.userData.foam=r,e.roca){let a=new D(new kn(1.1,0),T("#7A6A60"));a.scale.set(1.4,.55,1),a.position.set(0,.25,-1),a.castShadow=a.receiveShadow=!0,n.add(a)}n.add(new ge(t?"#FFC8A8":"#E9F4FF","#C8A878",1)),n.add(ke(t?"#FFB070":"#FFF0D0",t?2.2:3,[0,t?5:16,-14],16,60))};re.svalbard=n=>{n.fog=new Ae("#C8D8E8",.02),it(n,-200,700,260,[[0,"#4A5A8A"],[.6,"#A8B8D8"],[1,"#E8EEF8"]]),ol(n,"#F4F6FA");let e=ye(19);for(let l=0;l<8;l++){let c=new D(new jt(10+e()*12,10+e()*10,7),T("#E8EEF4",{roughness:1}));c.position.set(-40+l*12,4,-40-e()*30),n.add(c)}let t=new D(new nt(14,32,16,0,Math.PI*2,0,Math.PI/2),T("#EEF2F6",{roughness:1}));t.scale.y=.5,t.position.set(0,0,-20),n.add(t);let i=_(3,4.4,6,T("#9A9EA4",{roughness:.8}),0,1.6,-6.5);i.rotation.x=-.18,n.add(i);let s=_(1.4,2.2,.1,T("#4A4E56",{metalness:.5}),0,1.1,-3.45);n.add(s);let o=yt(2.6,1,"#7FE8FF",1.3);o.position.set(0,3.1,-3.3),o.rotation.x=-.18,n.add(o);let r=ze("#7FE8FF",4,.35);r.position.set(0,3.1,-3),n.add(r);let a=[];for(let l=0;l<300;l++){let c=ze("#FFFFFF",.05,.9);n.add(c),a.push([c,e()*20-10,e()*8,e()*12-8,e()])}n.userData.snow=a,n.add(new ge("#D8E8FF","#8A9AB0",1.1)),n.add(ke("#F0F4FF",1.6,[-8,10,8],16,50))};re.huerto=(n,e)=>{re.parque(n,e),Sy(n,0,-1.4)};re.biblio=n=>{n.fog=new Ae("#4A3A2A",.03),n.add(Ln(18,14,"#6D4A33")),n.add(_(18,6,.3,T("#5A3E2A"),0,3,-3.4));let e=ye(8);for(let s=0;s<5;s++){n.add(_(14,.06,.4,T("#3E2A1C"),0,.5+s*.9,-3.05));for(let o=0;o<60;o++){let r=.1+e()*.1,a=.5+e()*.3;n.add(_(r,a,.3,T(["#8A3A2A","#2F5A48","#3A4F7A","#C9A06A","#6A3A5A"][o%5]),-6.8+o*.23,.5+s*.9+a/2+.03,-3.05))}}n.add(new ge("#FFE8C8","#3A2A1C",.7));let t=new We("#FFC880",10,8,1.6);t.position.set(0,2.6,.5),n.add(t);let i=ze("#FFC880",1,.4);i.position.copy(t.position),n.add(i)};re.hotel=n=>{n.fog=new Ae("#E8D8C0",.02),n.add(Ln(18,14,"#8A5A3A")),n.add(_(18,6,.3,T("#C8B898"),0,3,-3.4));for(let i of[-3,3]){n.add(_(2.4,2.6,.05,T("#9FC8E8",{roughness:.05,metalness:.3,transparent:!0,opacity:.35}),i,2.4,-3.22));let s=Ce(fe(256,256,o=>{o.clearRect(0,0,256,256),o.strokeStyle="#FFFFFF",o.lineWidth=3;for(let r=0;r<9;r++)o.beginPath(),o.moveTo(128,128),o.lineTo(128+Math.cos(r*.7)*140,128+Math.sin(r*.7)*140),o.stroke()}),2.4,2.4);s.position.set(i,2.4,-3.18),n.add(s)}let e=_(3.2,.6,2.4,T("#F4F0E4"),0,.3,-1.6);n.add(e),n.add(_(3.3,1.4,.2,T("#6A3A2A"),0,.7,-2.8)),t0(n,0);let t=Ce(fe(256,256,i=>{i.clearRect(0,0,256,256);for(let s=0;s<90;s++)i.fillStyle=["#4F8A44","#6EA850"][s%2],i.beginPath(),i.ellipse(__sr()*256,__sr()*120,12,8,1,0,7),i.fill()}),3,3);t.position.set(3,3.6,-3.15),n.add(t),n.add(new ge("#FFF0E0","#8A6A4A",1)),n.add(ke("#FFE0B0",2,[-4,8,6],10,30))};re.selva=n=>{n.fog=new Ae("#7AA870",.05),it(n,-100,400,200,[[0,"#4A7A5A"],[1,"#B8D8A0"]]),ol(n,"#3E5A2A");let e=ye(23);for(let t=0;t<40;t++)St(n,(e()-.5)*26,-2-e()*18,1.6+e(),["#1E4A24","#2E6A34","#4A8A3E","#7AB048"],t);Uu(n,160,9,12,12,3),n.add(new ge("#D8F0C8","#2A3A1A",.9)),n.add(ke("#FFF0C0",2.2,[-6,14,4],14,50))};re.desierto=n=>{re.sabana(n,{})};var i0=(n,e,t=200,i=200)=>{let s=new D(new ue(t,i),T(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s};var My=(n,e={})=>{let{w:t=512,h:i=360,size:s=92,col:o="#1E2A55"}=e,r=Array.isArray(n)?n:[n];return fe(t,i,a=>{a.fillStyle="#FBF8EE",a.fillRect(0,0,t,i),a.strokeStyle="#D8D0BC",a.lineWidth=4,a.strokeRect(6,6,t-12,i-12),a.fillStyle=o,a.font=`700 ${s}px Caveat`,a.textAlign="center",a.textBaseline="middle",r.forEach((l,c)=>a.fillText(l,t/2,i/2+(c-(r.length-1)/2)*s*1.05))})};function Tr(n,e=.9,t={}){let i=My(n,t),s=new D(new ue(e,e*(t.h||360)/(t.w||512)),new _e({map:i,roughness:.9,emissive:"#FFFFFF",emissiveMap:i,emissiveIntensity:t.glow??.25}));return s.renderOrder=3,s}function rl(n={}){let{w:e=10,h:t=7,col:i="#E8C8A0",win:s=[0,2.6,2,1.8],night:o=!1,inner:r="#F2D49A",lit:a=o,brick:l=!1,sill:c=.9}=n,h=new ie,[d,u,p,g]=s,E=()=>l?new _e({map:tl(i,3,3),roughness:.95}):T(i,{roughness:.9}),m=d-p/2+e/2,f=e/2-(d+p/2),A=u-g/2,v=t-(u+g/2);h.add(_(m,t,.3,E(),-e/2+m/2,t/2,0)),h.add(_(f,t,.3,E(),e/2-f/2,t/2,0)),h.add(_(p,A,.3,E(),d,A/2,0)),h.add(_(p,v,.3,E(),d,t-v/2,0));let y=T("#F4F0E4");for(let[N,z,W,ee]of[[d-p/2,u,.1,g+.1],[d+p/2,u,.1,g+.1],[d,u+g/2,p+.2,.1],[d,u,.05,g]])h.add(_(W,ee,.36,y,N,z,0));h.add(_(p+.4,.1,.5,y,d,u-g/2-.03,.12));let I=3.2,C=T(r,{roughness:.9});h.add(_(p+3,t,.2,C,d,t/2,-I)),h.add(_(.2,t,I,C,d-p/2-1.4,t/2,-I/2)),h.add(_(.2,t,I,C,d+p/2+1.4,t/2,-I/2)),h.add(_(p+3,.2,I,T("#8A6A4A"),d,A-c,-I/2)),h.add(_(p+3,.2,I,C,d,u+g/2+.5,-I/2));let R=new We("#FFC880",a?9:2.5,7,1.4);R.position.set(d,u+.6,-1.2),h.add(R);let P=yt(p+2.6,t*.6,"#FFD9A0",a?.35:.08);P.position.set(d,u,-I+.12),h.add(P);let b=_(p-.04,g,.06,T("#E8E2D2",{roughness:.8}),d,u,.1);b.castShadow=!1,h.add(b);let S=[];for(let N=0;N<10;N++){let z=_(p-.04,.015,.07,"#B8B0A0",d,0,.11,!1);h.add(z),S.push([z,N])}let L=N=>{let z=Math.max(.001,g*N);b.scale.y=z/g,b.position.y=u+g/2-z/2,b.visible=N>.01,S.forEach(([W,ee])=>{let Y=u+g/2-(ee+.5)*g/10;W.visible=N>.01&&Y>u+g/2-z,W.position.y=Y})};return L(0),h.userData={persiana:L,luz:N=>{R.intensity=N?9:2.5,P.material.emissiveIntensity=N?.35:.08},win:s,lamp:R},h.children.forEach(N=>{N.castShadow=N.castShadow??!0,N.receiveShadow=!0}),h}function vr(n={}){let{col:e="#E8C8A0",roof:t="#A8442E",w:i=7,h:s=5.6,d:o=7,door:r="#3E6A5A",night:a=!1}=n,l=new ie;l.add(_(i,s,o,T(e,{roughness:.9}),0,s/2,-o/2));let c=new D(new tt(.01,i*.62,2.4,4,1),T(t,{roughness:.8}));c.rotation.y=Math.PI/4,c.scale.set(1,1,o/i),c.position.set(0,s+1.2,-o/2),c.castShadow=!0,l.add(c),l.add(_(1.1,2.1,.1,T(r),0,1.05,.02)),l.add(_(.08,.08,.08,"#E9B44C",.38,1,.1));let h=()=>new _e({color:"#1A2233",emissive:a?"#FFC880":"#000",emissiveIntensity:a?.7:0,roughness:.1,metalness:.3});for(let[d,u]of[[-2.2,1.6],[2.2,1.6],[-2.2,4.1],[2.2,4.1]])l.add(_(1.3,1.2,.06,h(),d,u,.03)),l.add(_(1.5,.1,.2,"#F4F0E4",d,u-.65,.08));return l.add(_(2,.2,1.2,T("#B8AC9D"),0,.1,.6)),l.children.forEach(d=>{d.castShadow=!0,d.receiveShadow=!0}),l}function n0(n=4){let e=new ie,t=ye(n*7);for(let i=0;i<n*3;i++){let s=new D(new nt(.42+t()*.12,12,10),T(["#3E6A34","#4F7A44","#5A8A48"][i%3],{roughness:1}));s.position.set(-n/2+i/3+.15,.5+t()*.25,(t()-.5)*.2),s.castShadow=!0,e.add(s)}return e}function Ou(n=8,e="#E8E2D2"){let t=new ie;for(let i=0;i<=n*4;i++)t.add(_(.1,1.3,.05,T(e),-n/2+i*.25,.65,0));for(let i of[.35,1.05])t.add(_(n,.08,.06,T(e),0,i,-.04));return t.children.forEach(i=>i.castShadow=!0),t}function al(){let n=new ie,e=ye(4);for(let t=0;t<7;t++){let i=new D(new nt(.35,12,10),T("#3E6A34",{roughness:1}));i.position.set((e()-.5)*1.4,.35+e()*.3,(e()-.5)*.5),n.add(i)}for(let t=0;t<16;t++){let i=new D(new nt(.08,10,8),T(["#D8344A","#E8667F"][t%2],{roughness:.5}));i.position.set((e()-.5)*1.5,.55+e()*.4,(e()-.5)*.6+.2),n.add(i)}return n.children.forEach(t=>t.castShadow=!0),n}function _y(){let n=new ie;n.add(_(2.2,2,1.8,T("#8A6A4A",{roughness:.9}),0,1,0));let e=_(2.6,.12,2.3,T("#5A3E2A"),0,2.12,0);return n.add(e),n.add(_(.8,1.5,.05,T("#5A3E2A"),0,.75,.92)),n.children.forEach(t=>{t.castShadow=!0,t.receiveShadow=!0}),n}function Nu(n=.6){let e=_(n,n*.8,n,T("#C9A06A",{roughness:.9}),0,n*.4,0);return e.add(_(n*1.01,.06,.15,T("#E8D8A8"),0,n*.4,0)),e}function zu(){let n=new ie;n.add(_(.04,1.4,.04,T("#E8667F"),0,.7,0));let e=new D(new nt(.28,16,12),new _e({color:"#FF8AA8",emissive:"#FF6A90",emissiveIntensity:.5}));e.scale.set(1.3,.8,.8),e.position.y=1.5,n.add(e);let t=new D(new en(.18,.04,8,16,Math.PI*1.2),T("#FF8AA8"));t.position.set(.25,1.75,0),n.add(t);let i=ze("#FF9AB8",1.2,.4);return i.position.y=1.5,n.add(i),n}function ku(n=.9,e=1.2){let t=fe(360,480,o=>{o.fillStyle="#BFE0F2",o.fillRect(0,0,360,480),o.fillStyle="#FFFFFF",o.beginPath(),o.ellipse(180,270,95,55,0,0,7),o.fill(),o.beginPath(),o.ellipse(270,200,30,50,.5,0,7),o.fill();for(let r of[120,150,210,240])o.fillRect(r,300,16,100);o.fillStyle="#F2C1E0",o.beginPath(),o.moveTo(170,240),o.quadraticCurveTo(80,90,40,140),o.quadraticCurveTo(100,180,170,260),o.fill(),o.fillStyle="#E9B44C",o.beginPath(),o.moveTo(280,160),o.lineTo(300,100),o.lineTo(295,165),o.fill(),o.fillStyle="#7F6BC4",o.font="700 46px Caveat",o.textAlign="center",o.fillText("\xA1VUELA ALTO!",180,455)}),i=new ie;i.add(_(n+.08,e+.08,.04,"#2A1E18",0,0,0));let s=new D(new ue(n,e),T("#fff"));return s.material.map=t,s.position.z=.025,i.add(s),i}function Gu(n=.9,e=1.2){let t=fe(360,480,o=>{o.fillStyle="#1E1A30",o.fillRect(0,0,360,480),o.fillStyle="#E8667F",o.beginPath(),o.arc(180,210,120,0,7),o.fill(),o.fillStyle="#1E1A30",o.beginPath(),o.arc(180,210,40,0,7),o.fill(),o.fillStyle="#F2C14E",o.font="900 60px Fraunces",o.textAlign="center",o.fillText("LOS GRILLOS",180,420)}),i=new ie;i.add(_(n+.08,e+.08,.04,"#111",0,0,0));let s=new D(new ue(n,e),T("#fff"));return s.material.map=t,s.position.z=.025,i.add(s),i}function Vu(n="#FFF2C0"){let e=new ie,t=_(.07,.07,.26,T("#3A3A44",{metalness:.5}),0,0,0);e.add(t);let i=ze(n,.9,.95);i.position.z=.16,e.add(i);let s=new We(n,4,4,1.5);return s.position.z=.25,e.add(s),e.userData.on=o=>{i.visible=o>.5,s.intensity=o>.5?4:0},e}function Wu(n="#3A4F7A",e="FILOSOF\xCDA"){let t=new ie;t.add(_(.5,.64,.06,T(n),0,0,0));let i=fe(256,128,o=>{o.fillStyle=n,o.fillRect(0,0,256,128),o.fillStyle="#F2C14E",o.font="900 40px Fraunces",o.textAlign="center",o.fillText(e,128,76)}),s=new D(new ue(.46,.23),T("#fff"));return s.material.map=i,s.position.z=.032,t.add(s),t.userData.label=s,t}var by=(n,e)=>{re.quarto(n,e);let t=ku();t.position.set(-3,2.8,-2.8),n.add(t)};re.cuartoYo=(n,e)=>{by(n,e);let t=rl({w:18,h:9,col:e.night?"#7A6A88":"#E8C8A0",win:[1,2.2,1.7,1.6],night:!!e.night,lit:e.lit??!!e.night,inner:"#F2C8D0"});t.position.set(0,-.2,-6.2),n.add(t),n.userData.her=t;let i=zu();i.position.set(-.4,.4,-8.6),i.scale.setScalar(.9),n.add(i);let s=Gu(.7,.9);s.position.set(1.9,2.6,-9.2),n.add(s),e.night&&an(n,600,120,2)};re.cuartoElla=(n,e)=>{re.sala(n,{wall:"#6E5A9A",night:e.night}),n.add(_(2.4,.45,3.2,T("#6B4A33"),1.7,.25,-1.4)),n.add(_(2.3,.3,3,T("#F3EEE4"),1.7,.6,-1.4)),n.add(_(2.38,.22,2,T("#E8667F",{roughness:.9}),1.7,.8,-.7));let t=zu();t.position.set(-3.2,0,-2.2),n.add(t);let i=Gu();i.position.set(-3.6,2.8,-2.8),n.add(i);let s=rl({w:18,h:9,col:e.night?"#6A5A50":"#D8B890",win:[-1,2.2,1.7,1.6],night:!!e.night,lit:e.lit??!!e.night,inner:"#C8D8E8"});s.position.set(0,-.2,-6.2),n.add(s),n.userData.me=s;let o=ku(.6,.8);o.position.set(-2.2,2.6,-9.2),n.add(o),e.night&&an(n,600,120,2)};re.entreCasas=(n,e)=>{let t=!!e.night;n.background=new oe(t?"#0A0C1E":"#9FC8E8"),n.fog=new Ae(t?"#0E1028":"#CFE0EE",.02),it(n,-60,300,140,t?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),t&&an(n,1600,120,5),i0(n,t?"#24301E":"#6E9A50");let i=rl({w:9,h:8,col:t?"#6A5A50":"#D8B890",win:[0,4.2,1.7,1.8],night:t,lit:t,inner:"#C8D8E8"});i.position.set(-2.3,0,-1),i.rotation.y=.62,n.add(i);let s=rl({w:9,h:8,col:t?"#7A6A88":"#E8C8A0",win:[0,4.2,1.7,1.8],night:t,lit:t,inner:"#F2C8D0"});s.position.set(2.3,0,-1),s.rotation.y=-.62,n.add(s),n.userData.me=i,n.userData.her=s;let o=Ou(10);o.rotation.y=Math.PI/2,o.position.set(0,0,2),n.add(o),n.add(new ge(t?"#6E74C0":"#E9EEFF",t?"#1A1A24":"#6A5A4A",t?.55:1)),n.add(ke(t?"#9FB0FF":"#FFD29A",t?.5:2.6,[6,14,10],14,40))};re.barrio=(n,e)=>{let t=!!e.night,i=!!e.dusk;n.fog=new Ae(t?"#1A1A30":i?"#E8A880":"#F2E2C8",.012),it(n,-120,500,200,t?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:i?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),i0(n,t?"#24301E":"#6E9A50");let s=_(200,.02,6,T(t?"#2A2A30":"#55545C",{roughness:.9}),0,.01,4);s.receiveShadow=!0,n.add(s);let o=_(200,.1,2,T("#B8AC9D"),0,.05,.2);o.receiveShadow=!0,n.add(o);let r=[[-13.5,"#C8D8B0","#5A6E8A"],[-4.5,"#D8B890","#A8442E"],[4.5,"#E8C8A0","#7A4A8A"],[13.5,"#B8D0E0","#A8442E"],[22.5,"#E8D8A8","#5A6E8A"],[-22.5,"#E0B8B0","#3E6A5A"]];for(let[h,d,u]of r){let p=vr({col:d,roof:u,night:t});p.position.set(h,0,-3),n.add(p)}let a=n0(3);a.position.set(-7.6,0,-1.4),n.add(a);let l=n0(3);l.position.set(-1.4,0,-1.4),n.add(l);let c=n0(3);c.position.set(7.6,0,-1.4),n.add(c);for(let h of[-9,0,9,18])St(n,h,-11,1.4,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(h));ii(n,-60,300,16,["#B8C8D8","#A8B8C8","#98A8B8"],t,9),n.add(new ge(t?"#6E74C0":"#E9EEFF","#6A5A4A",t?.6:1.05)),n.add(ke(t?"#9FB0FF":i?"#FFB080":"#FFD29A",t?.6:2.8,[-14,16,12],24,70))};re.jardin=(n,e)=>{let t=!!e.dusk;n.fog=new Ae(t?"#E8A880":"#F2E2C8",.015),it(n,-100,400,200,t?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),i0(n,"#6E9A50");let i=Ou(16);i.rotation.y=Math.PI/2,i.position.set(0,0,-2),n.add(i);let s=al();s.position.set(1.6,0,-1.2),n.add(s);let o=al();o.position.set(2.8,0,-2.6),n.add(o);let r=_y();r.position.set(-2.4,0,-3.2),n.add(r);let a=vr({col:"#D8B890",roof:"#A8442E"});a.position.set(-5,0,-9),a.rotation.y=0,n.add(a);let l=vr({col:"#E8C8A0",roof:"#7A4A8A"});l.position.set(5,0,-9),n.add(l);for(let c of[-12,12])St(n,c,-8,1.3,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(c));n.add(new ge("#E9EEFF","#6A5A4A",1.05)),n.add(ke(t?"#FFB080":"#FFD29A",2.8,[-10,14,10],14,50)),n.userData.caseta=r};re.esquina=(n,e)=>{re.barrio(n,e)};re.concurso=n=>{n.background=new oe("#140C24"),n.fog=new Ae("#1A1030",.03);let e=_(20,.2,12,T("#2A1E48",{metalness:.3,roughness:.4}),0,-.1,-2);e.receiveShadow=!0,n.add(e);for(let o=0;o<9;o++){let r=ze(["#FF5A9A","#5AC8FF","#F2C14E"][o%3],1,.9);r.position.set(-6+o*1.5,5,-6),n.add(r)}let t=Ce(vt(["\xBFQUI\xC9N SABE M\xC1S?"],{bg:"#3A1E6A",fg:"#F2C14E",size:90,w:1024,h:180}),6,1.05);t.position.set(0,4,-5.8),n.add(t);let i=_(1.2,1.1,.7,T("#C9361F",{metalness:.3}),0,.55,-.6);n.add(i),n.add(_(1.3,.1,.8,T("#F2C14E"),0,1.12,-.6)),n.add(new ge("#B8A8FF","#2A1A3A",.9));let s=new _n("#FFF2D8",60,20,.5,.5,1.2);s.position.set(0,8,4),s.target.position.set(0,1,-.6),s.castShadow=!0,n.add(s,s.target)};re.residencia=n=>{n.fog=new Ae("#E8DCC8",.02),n.add(Ln(20,14,"#8A6A4A")),n.add(_(20,4,.3,T("#E8DCC0"),0,2,-3.4));for(let e=0;e<8;e++){n.add(_(1,2.2,.08,T("#6B4A33"),-7+e*2,1.1,-3.2));let t=Ce(vt([String(e+1)],{bg:"#F2C14E",fg:"#2A2A34",size:90,w:160,h:140}),.4,.35);t.position.set(-7+e*2,2.5,-3.15),n.add(t)}n.add(new ge("#FFFFFF","#9A8A70",1)),n.add(ke("#FFE8C8",2,[-6,8,6],12,40))};var cl=(n,e,t=200,i=200)=>{let s=new D(new ue(t,i),T(e,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},ll=["#2E4F2C","#3B6636","#55813F","#A9B65A"],Xu=["#0E1A16","#13221C","#1A2C22","#22382A"],hl=(n,e=-60,t="#7A8AA8",i="#F4F6FA",s=4,o=9)=>{let r=ye(s);for(let a=0;a<o;a++){let l=14+r()*16,c=12+r()*10,h=new D(new jt(c,l,7),T(t,{roughness:1}));if(h.position.set(-70+a*17+r()*6,l/2-1,e-r()*25),n.add(h),i){let d=new D(new jt(c*.34,l*.34,7),T(i,{roughness:1}));d.position.set(h.position.x,l-l*.17-1,h.position.z),n.add(d)}}},s0=(n,e,t,i,s,o="#4A8AB0",r=!1)=>{let a=new D(new rn(1,48),new _e({color:o,roughness:.08,metalness:.35,emissive:r?"#0A1A30":"#000",emissiveIntensity:r?.6:0}));return a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.position.set(e,.02,t),a.receiveShadow=!0,n.add(a),a};re.albergue=(n,e)=>{let t=!!e.dusk;n.fog=new Ae(t?"#E8B090":"#D8E4E8",.012),it(n,-200,700,260,t?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),hl(n,-70,t?"#6A5A88":"#7A8EAE"),cl(n,"#6E9A48");let i=vr({col:"#9A6A44",roof:"#5A3A2A",w:9,h:4.2,d:6,door:"#4A2E1E"});i.position.set(-3.5,0,-7),n.add(i);let s=Ce(vt(["ALBERGUE LOS PINOS"],{bg:"#4A2E1E",fg:"#F2C14E",size:70,w:900,h:150}),3.2,.54);s.position.set(-3.5,3.4,-6.9),n.add(s),s0(n,6,-9,6,3.2);let o=ye(31);for(let r=0;r<22;r++){let a=(o()-.5)*40;Math.abs(a+3.5)<6&&r<14||St(n,a,-10-o()*16,1.3+o()*.7,ll,r)}for(let[r,a]of[[-9,-3],[9,-4],[-11,-6]])St(n,r,a,1.4,ll,r|0);n.add(new ge("#E9EEFF","#5A6A4A",1)),n.add(ke(t?"#FFB080":"#FFE2B0",t?2.2:2.8,[-10,16,10],16,70))};re.gymkana=(n,e)=>{n.fog=new Ae("#D8E4E8",.012),it(n,-200,700,260,[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),hl(n,-70),cl(n,"#7AA850"),s0(n,0,-9,9,3.4);let t=ye(7);for(let s=0;s<18;s++)St(n,(t()-.5)*44,-14-t()*14,1.3+t()*.6,ll,s);let i=new D(new rn(1,32),T("#6A4A2E",{roughness:.4}));i.rotation.x=-Math.PI/2,i.scale.set(1.6,1,1),i.position.set(1.2,.015,-1.2),n.add(i);for(let s of[-3,3]){let o=new D(new jt(.18,.45,12),T("#F2A766"));o.position.set(s,.22,.8),n.add(o)}n.add(new ge("#E9EEFF","#5A6A4A",1)),n.add(ke("#FFE2B0",2.8,[-10,16,10],16,70))};re.lagoNoche=(n,e)=>{n.background=new oe("#05071A"),n.fog=new Ae("#0A0E24",.02),an(n,4200,200,11),it(n,-150,600,220,[[0,"#03040E"],[.6,"#0E1434"],[1,"#22284A"]]),hl(n,-80,"#141A30","#3A4460",6),cl(n,"#1E2A20"),s0(n,0,-8,12,4,"#1A2A48",!0);let t=ye(17);for(let o=0;o<24;o++){let r=(t()-.5)*40;St(n,r,-14-t()*14,1.3+t()*.6,Xu,o)}for(let[o,r]of[[-6,-2],[6.5,-3],[-8,-5]])St(n,o,r,1.3,Xu,o*3|0);let i=ze("#F4F0D8",5,.9);i.position.set(14,22,-90),i.material.fog=!1,n.add(i),n.add(new ge("#6A78C8","#10141E",.55));let s=new fi("#9AA8E8",.6);s.position.set(8,12,-6),n.add(s)};re.cima=(n,e)=>{n.fog=new Ae("#E4EEF4",.006),it(n,-200,900,300,[[0,"#2F6AB8"],[.55,"#8EC0E8"],[1,"#F4F8FA"]]);let t=new D(new ue(800,800),T("#F6F8FA",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.y=-14,n.add(t);let i=ye(9);for(let l=0;l<40;l++){let c=ze("#FFFFFF",18+i()*14,.55);c.position.set((i()-.5)*300,-12+i()*3,-40-i()*200),n.add(c)}for(let l=0;l<6;l++){let c=10+i()*8,h=new D(new jt(8+i()*6,c,6),T("#8A8EA0"));h.position.set(-60+l*24,-14+c/2,-90-i()*40),n.add(h);let d=new D(new jt(3,c*.3,6),T("#F4F6FA"));d.position.set(h.position.x,-14+c*.85,h.position.z),n.add(d)}let s=new D(new tt(4.5,9,14,9),T("#8A8070",{roughness:1}));s.position.set(0,-7,-1),n.add(s);let o=new D(new rn(4.6,9),T("#9A9070",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,-1),n.add(o);for(let l=0;l<10;l++){let c=new D(new kn(.3+i()*.4),T("#7A7262")),h=i()*6.28;c.position.set(Math.cos(h)*(3+i()),.1,-1+Math.sin(h)*(2.5+i())),!(c.position.z>1.2)&&n.add(c)}n.add(_(.5,1,.5,T("#C8C0A8"),-2.6,.5,-2.6));let r=_(.06,.9,.06,T("#3A3A40"),-2.6,1.45,-2.6);n.add(r),n.add(_(.5,.06,.06,T("#3A3A40"),-2.6,1.6,-2.6));let a=Ce(vt(["PICO \xB7 2.130 m"],{bg:"#FBF7EC",fg:"#2A2A34",size:70,w:600,h:150}),1,.25);a.position.set(-2.6,.75,-2.34),n.add(a),n.add(new ge("#EEF4FF","#8A8070",1.05)),n.add(ke("#FFF0D0",3,[-8,18,10],12,60))};re.sendero=(n,e)=>{n.fog=new Ae("#C8D8C8",.02),it(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),hl(n,-60,"#7A8EAE"),cl(n,"#6E8A48");let t=new D(new ue(2.2,60),T("#B49A72",{roughness:1}));t.rotation.x=-Math.PI/2,t.position.set(0,.012,-20),n.add(t);let i=ye(23);for(let s=0;s<30;s++){let o=i()<.5?-1:1;St(n,o*(2.6+i()*12),2-i()*30,1.2+i()*.7,ll,s)}for(let s=0;s<8;s++){let o=new D(new kn(.2+i()*.3),T("#8A8070"));o.position.set((i()<.5?-1:1)*(1.3+i()),.1,-i()*10),n.add(o)}n.add(new ge("#E9EEFF","#5A6A4A",1)),n.add(ke("#FFE2B0",2.6,[-10,16,10],16,70))};re.comedor=(n,e)=>{n.background=new oe("#0E0A1E"),n.fog=new Ae("#140E2A",.03),n.add(Ln(20,14,"#6A4A30")),n.add(_(20,5,.3,T("#5A3A2A"),0,2.5,-4.2));for(let a of[-1,1])n.add(_(.3,5,14,T("#5A3A2A"),a*8,2.5,0));for(let a=0;a<9;a++)n.add(_(.12,5,.1,T("#3A2418"),-8+a*2,2.5,-4));let t=Ce(vt(["FIESTA FIN DE CURSO"],{bg:"#E8447A",fg:"#FFFFFF",size:80,w:1100,h:170}),4,.62);t.position.set(0,3.6,-4),n.add(t);for(let a of[-5.2,5.2]){n.add(_(1,.08,4,T("#8E6242"),a,.78,-1.2));for(let[l,c]of[[-1,-2.8],[1,-2.8],[-1,.4],[1,.4]])n.add(_(.06,.78,.06,T("#3A2418"),a+l*.4,.39,c))}let i=[];for(let a=0;a<26;a++){let l=-7+a*.56,c=ze(["#FF6A9A","#6AD8FF","#FFD84A","#9AFF8A"][a%4],.35,.9);c.position.set(l,3-Math.sin(a/25*Math.PI)*.5,-3.8),n.add(c),i.push(c)}let s=new D(new rn(2.8,48),new _e({color:"#2A2240",roughness:.2,metalness:.4,emissive:"#4A2A7A",emissiveIntensity:.35}));s.rotation.x=-Math.PI/2,s.position.set(0,.015,-.8),n.add(s);let o=[];for(let[a,l]of[["#FF3A8A",-3],["#3AB8FF",0],["#FFD83A",3]]){let c=new We(a,10,9,1.4);c.position.set(l,3.2,0),n.add(c),o.push(c)}n.add(new ge("#8A7AC8","#20142A",.55));let r=new _n("#FFE8F0",30,14,.6,.6,1.2);r.position.set(0,6,3),r.target.position.set(0,0,-.8),r.castShadow=!0,n.add(r,r.target),n.userData.disco=a=>{o.forEach((l,c)=>{l.position.x=Math.sin(a*.9+c*2.1)*3.5,l.intensity=8+Math.sin(a*5+c)*3}),i.forEach((l,c)=>l.material.opacity=.55+.45*Math.sin(a*4+c))}};re.salida=(n,e)=>{let t=!!e.dusk,i=!!e.manana;re.barrio(n,{dusk:t});let s=Bu("#F2C14E");s.rotation.y=Math.PI/2,s.position.set(1,0,-3.4),n.add(s);let o=Ce(vt(["VIAJE FIN DE CURSO"],{bg:"#2F5A9A",fg:"#FFFFFF",size:70,w:900,h:140}),2.6,.4);if(o.position.set(1,2.3,-2.18),n.add(o),i){let r=new fi("#FFD0A0",.8);r.position.set(10,3,6),n.add(r)}};var Mr=(n,e,t=200,i=200,s={})=>{let o=new D(new ue(t,i),T(e,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},Sr=(n,e=1.6)=>new _e({color:n,emissive:n,emissiveIntensity:e});function o0(n=2.6){let e=new ie,t=fe(1024,300,s=>{s.clearRect(0,0,1024,300),s.fillStyle="#E2231A",s.beginPath(),s.roundRect(10,30,780,240,60),s.fill(),s.fillStyle="#fff",s.font="900 112px Inter",s.textAlign="center",s.textBaseline="middle",s.fillText("SUSCR\xCDBETE",400,156),s.fillStyle="#F2C14E",s.beginPath(),s.arc(910,150,100,0,7),s.fill(),s.fillStyle="#2A2A34",s.beginPath(),s.moveTo(860,190),s.quadraticCurveTo(870,80,910,78),s.quadraticCurveTo(950,80,960,190),s.closePath(),s.fill(),s.fillRect(850,186,120,16),s.beginPath(),s.arc(910,214,14,0,7),s.fill(),s.beginPath(),s.arc(910,70,10,0,7),s.fill()}),i=Ce(t,n,n*300/1024,{blend:!0});return i.renderOrder=6,e.add(i),e.userData.m=i,e}function wy(n="#FFB25A"){let e=new ie,t=new D(new tt(.16,.12,.34,12),Sr(n,1.8));e.add(t);let i=ze(n,1,.55);return e.add(i),e}var Ry=(n,e,t,i=3)=>{let s=ye(i),o=["#F2A8C8","#FBF7EC","#F2C14E","#B48AE8","#E8667F"];for(let r=0;r<e;r++){let a=new D(new nt(.07+s()*.06,10,8),Sr(o[r%5],.4));a.position.set((s()-.5)*t[0],.06,t[2]-s()*t[1]),n.add(a);let l=_(.02,.12,.02,T("#3E8A52"),a.position.x,.02,a.position.z,!1);n.add(l)}};re.desvan=(n,e)=>{let t=!!e.night;n.background=new oe("#1A120C"),n.fog=new Ae("#2A1C12",.05),n.add(Ln(16,14,"#6A4630"));for(let h of[-1,1]){let d=_(16,.15,7.5,T("#5A3A26",{roughness:.9}),0,0,0);d.position.set(0,3.3,-1.2+h*2.3),d.rotation.x=h*-.62,d.position.y=3.2,d.position.z=h>0?2.4:-4.4,d.rotation.x=h>0?.62:-.62,h<0&&n.add(d)}n.add(_(16,6,.2,T("#4E3422",{roughness:1}),0,2.5,-4.6));for(let h=0;h<6;h++){let d=_(.22,.22,9,T("#3A2618"),-6+h*2.4,4.4,-1);n.add(d)}let i=ye(6);for(let h=0;h<9;h++){let d=Nu(.5+i()*.5);d.position.set(-5+i()*10,0,-3.6+i()*1.2),d.rotation.y=i(),Math.abs(d.position.x)>1.4&&n.add(d)}let s=_(1.4,.8,.7,T("#6A3A22",{roughness:.7}),-3.2,.4,-2.2);n.add(s),n.add(_(1.44,.1,.74,T("#C9A06A",{metalness:.4}),-3.2,.55,-2.2));let o=yt(.9,.9,t?"#5A6AA8":"#FFE2A8",t?.6:1.6);o.position.set(2.6,2.9,-4.48),n.add(o);let r=Ii(1.4,7,t?"#9FB0FF":"#FFD9A0",t?.08:.2);r.position.set(1.6,1.7,-2.6),r.rotation.set(-.2,0,-.75),n.add(r);let a=new D(new nt(.09,12,10),Sr("#FFD089",2));a.position.set(0,3.1,-1.2),n.add(a),n.add(_(.01,1.2,.01,"#111",0,3.75,-1.2,!1));let l=new We("#FFB66E",9,9,1.4);l.position.set(0,3,-1),l.castShadow=!0,n.add(l),n.add(new ge("#FFD8A8","#3A2418",.55));let c=[];for(let h=0;h<40;h++){let d=ze("#FFE8C0",.05,.6);d.position.set(.5+i()*2.4,.6+i()*2.6,-3+i()*2.6),n.add(d),c.push(d)}n.userData.dust=c};re.pasillo=(n,e)=>{n.background=new oe("#1A1036"),n.fog=new Ae("#2A1850",.045),an(n,1600,120,7),Mr(n,"#C8A8E8",8,120,{roughness:.9}).position.z=-40;let t=ye(11),i=["#E8667F","#36AEA2","#F2C14E","#4A86C7","#7F6BC4","#F2913A","#5FB04A"];for(let u=0;u<26;u++)for(let p of[-1,1]){let g=-2-u*2.2,E=i[(u*2+(p>0?1:0))%i.length],m=_(.12,2.6,1.3,T("#F4ECD6"),p*2.4,1.3,g);n.add(m);let f=_(.08,2.3,1.05,T(E,{roughness:.6}),p*2.35,1.15,g);n.add(f);let A=new D(new nt(.05,8,6),Sr("#F2C14E",.6));A.position.set(p*2.29,1.1,g+.35),n.add(A)}let s=new ie,o=new ie;o.position.set(0,0,.55),s.add(o);let r=_(.08,2.3,1.05,T("#F2A8C8",{roughness:.5}),0,1.15,-.525);o.add(r);let a=new D(new nt(.05,8,6),Sr("#F2C14E",.8));a.position.set(-.06,1.1,-.9),o.add(a);let l=Ce(vt(["SARA"],{bg:"#FBF7EC",fg:"#C9361F",size:110,w:400,h:160}),.6,.24);l.position.set(-.06,1.85,-.525),l.rotation.y=-Math.PI/2,o.add(l);let c=yt(.04,2.3,"#FFF0C8",2.2);c.rotation.y=-Math.PI/2,c.position.set(.05,1.15,-.525),s.add(c),s.position.set(2.35,0,-8.6),n.add(s),n.userData.door=o,n.userData.doorPos=[2.35,0,-8.6];for(let u=0;u<14;u++){let p=ze(["#FFB2E0","#B2D8FF","#FFF2B0"][u%3],.25+t()*.3,.7);p.position.set((t()-.5)*4,.5+t()*3,-1-t()*30),n.add(p)}n.add(new ge("#D8C8FF","#4A3070",1));let h=new We("#FFE0F0",14,14,1.4);h.position.set(0,3,-4),n.add(h);let d=new We("#B8C8FF",10,14,1.4);d.position.set(0,3,-12),n.add(d)};re.playaSueno=(n,e)=>{n.fog=new Ae("#E8B8E0",.018),it(n,-120,600,240,[[0,"#6A4AB8"],[.45,"#C88AD8"],[.75,"#F6B8C8"],[1,"#FFE2D0"]]);let t=ze("#FFF6E0",16,.9);t.position.set(10,22,-110),t.material.fog=!1,n.add(t);let i=new D(new rn(4,40),new Ye({color:"#FFF6E8",fog:!1}));i.position.set(10,22,-112),n.add(i);let s=Mr(n,"#F8EEF2",200,200),o=new D(new ue(400,200),new _e({color:"#B48AE8",roughness:.12,metalness:.35,emissive:"#6A3AA8",emissiveIntensity:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-104),n.add(o),n.userData.sea=o;let r=_(400,.02,.3,T("#FFFFFF",{roughness:.5}),0,.04,-4.1,!1);n.add(r),n.userData.foam=r;let a=ye(4);for(let l=0;l<70;l++){let c=ze("#FFFFFF",.08+a()*.1,.8);c.position.set((a()-.5)*16,.05,2-a()*6),n.add(c)}for(let l=0;l<4;l++){let c=new ie;c.add(_(.18,2.8,.18,T("#E8A0C0"),0,1.4,0));let h=ze(["#7FD08A","#F2C14E","#5AC8FF","#FF8AC8"][l],1.6,.8);h.position.y=3,c.add(h),c.position.set([-6,-3.6,4.5,7][l],0,[-2.6,-3.4,-3,-2][l]),n.add(c)}n.add(new ge("#FFE0F6","#B88AC8",1.15)),n.add(ke("#FFD8E8",2,[8,14,-6],14,60))};re.baile=(n,e)=>{n.background=new oe("#0E0A28"),n.fog=new Ae("#1A1240",.03),an(n,2400,160,3),it(n,-100,500,200,[[0,"#0A0820"],[.6,"#2A1A58"],[1,"#6A3A78"]]),Mr(n,"#3A2A5A");let t=new D(new rn(3.2,48),new _e({color:"#F4E8F8",roughness:.25,metalness:.2,emissive:"#8A6AB8",emissiveIntensity:.25}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,-1),t.receiveShadow=!0,n.add(t),Ry(n,260,[16,12,3]);for(let[a,l]of[[-4.2,-2.4],[4.2,-2.4],[-5.2,-5],[5.2,-5],[0,-6]]){let c=al();c.position.set(a,0,l),n.add(c)}let i=ye(9),s=[];for(let a=0;a<22;a++){let l=wy(["#FFB25A","#FF8A6A","#FFD27A"][a%3]);l.position.set((i()-.5)*12,2.6+i()*4,-1-i()*9),l.userData.y0=l.position.y,l.userData.ph=i()*6,n.add(l),s.push(l)}n.userData.farol=s,n.add(new ge("#B8A8FF","#2A1A3A",.7));let o=new _n("#FFE2C8",50,20,.6,.6,1.2);o.position.set(0,8,3),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target);let r=new We("#FFB25A",8,12,1.5);r.position.set(0,3.5,-2),n.add(r)};re.estadio=(n,e)=>{n.background=new oe("#0A1020"),n.fog=new Ae("#18203A",.02),an(n,800,160,5);let t=fe(512,512,h=>{for(let d=0;d<8;d++)h.fillStyle=d%2?"#3E8A3E":"#4A9A46",h.fillRect(0,d*64,512,64);h.strokeStyle="#F4F4F4",h.lineWidth=6,h.strokeRect(20,20,472,472),h.beginPath(),h.moveTo(20,256),h.lineTo(492,256),h.stroke(),h.beginPath(),h.arc(256,256,60,0,7),h.stroke()}),i=new D(new ue(40,40),new _e({map:t,roughness:.9}));i.rotation.x=-Math.PI/2,i.position.z=-14,i.receiveShadow=!0,n.add(i);let s=new ie,o=T("#FFFFFF",{roughness:.4});s.add(_(.12,2.4,.12,o,-3.6,1.2,0),_(.12,2.4,.12,o,3.6,1.2,0),_(7.3,.12,.12,o,0,2.4,0));let r=new D(new ue(7.2,2.4),new Ye({color:"#FFFFFF",transparent:!0,opacity:.18,side:wt}));r.position.set(0,1.2,-1),s.add(r),s.position.set(0,0,-7),n.add(s);for(let h=0;h<4;h++)n.add(_(60,1,2,T(["#2A3A6A","#3A2A5A","#2A3A6A","#3A2A5A"][h]),0,.5+h*1.1,-14-h*2));let a=[],l=ye(2);for(let h=0;h<4;h++)for(let d=0;d<48;d++)a.push([-24+d+l()*.4,1+h*1.1,-14-h*2]);gr(n,a,{h:1.3,tint:"#C8C8E8",raised:.7});for(let h of[-1,1]){let d=ze("#FFFFFF",6,.9);d.position.set(h*16,14,-20),n.add(d)}n.add(new ge("#D8E0FF","#2A3A2A",1));let c=ke("#FFFFFF",2.6,[6,16,8],14,60);n.add(c)};re.concierto=(n,e)=>{n.background=new oe("#0C0820"),n.fog=new Ae("#140C2C",.025);let t=_(14,.6,6,T("#2A1E48",{metalness:.3,roughness:.4}),0,.3,-2.5);t.receiveShadow=!0,n.add(t),Mr(n,"#140E26").position.y=-.01;let i=yt(14,6,"#3A1E6A",.5);i.position.set(0,3.6,-5.5),n.add(i);let s=ye(4);for(let l=0;l<9;l++){let c=ze(["#FF5A9A","#5AC8FF","#F2C14E"][l%3],1.2,.9);c.position.set(-6+l*1.5,6,-5),n.add(c);let h=Ii(1.2,8,["#FF5A9A","#5AC8FF","#F2C14E"][l%3],.1);h.position.set(-6+l*1.5,3,-4.5),h.rotation.z=(l-4)*.08,n.add(h)}let o=new ie;o.add(_(.03,1.4,.03,T("#2A2A30",{metalness:.6}),0,.7+.6,0));let r=new D(new nt(.06,12,10),T("#888",{metalness:.8}));r.position.y=2.05,o.add(r),o.position.set(.5,0,-.6),n.add(o);for(let l=0;l<40;l++){let c=ze(["#FFF2C0","#B8E0FF","#FFB2E0"][l%3],.18,.8);c.position.set(-7+s()*14,1.2+s()*1.2,2.5+s()*3),n.add(c)}n.add(new ge("#B8A8FF","#2A1A3A",.8));let a=new _n("#FFF2D8",70,22,.45,.5,1.2);a.position.set(0,9,4),a.target.position.set(0,.6,-.6),a.castShadow=!0,n.add(a,a.target)};re.gris=(n,e)=>{n.background=new oe("#1C1E24"),n.fog=new Ae("#262830",.06),Mr(n,"#4A4C54"),n.add(_(14,7,.2,T("#5A5C64",{roughness:1}),0,3.5,-4)),n.add(_(.2,7,12,T("#52545C",{roughness:1}),-4.2,3.5,0)),n.add(_(.2,7,12,T("#52545C",{roughness:1}),4.2,3.5,0));let t=yt(1.2,1.4,"#8A94A8",.35);t.position.set(1.8,2.8,-3.88),n.add(t);for(let o of[1.8])n.add(_(.06,1.4,.05,"#3A3C44",o,2.8,-3.86)),n.add(_(1.2,.06,.05,"#3A3C44",o,2.8,-3.86));n.add(new ge("#A8B0C8","#2A2A30",.6));let i=new _n("#C8D0E8",28,14,.5,.7,1.3);i.position.set(-1.4,6,1),i.target.position.set(-2.6,0,-2.8),i.castShadow=!0,n.add(i,i.target);let s=new We("#FFD8A0",0,10,1.2);s.position.set(-2,2.4,-1.4),n.add(s),n.userData.warm=s};re.labSueno=(n,e)=>{re.lab(n,e),Iu(n,-1.4,-1.6,"#4A86C7");let t=new ie;t.add(_(.12,1.4,.12,T("#3A3A44"),0,.7,0)),t.add(_(1,.7,.1,T("#20242E"),0,1.7,0));let i=yt(.9,.6,"#7FD08A",.6);i.position.set(0,1.7,.06),t.add(i),t.position.set(1,0,-2.4),t.rotation.y=-.4,n.add(t),n.userData.mon=i};var dl=(n,e,t=200,i=200,s={})=>{let o=new D(new ue(t,i),T(e,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},qu=(n,e=1.6)=>new _e({color:n,emissive:n,emissiveIntensity:e}),Cy=(n="#8C8A84",e=3)=>{let t=fe(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let s=ye(e);for(let o=0;o<900;o++)i.fillStyle=`rgba(${s()<.5?"255,255,255":"0,0,0"},${s()*.07})`,i.fillRect(s()*512,s()*512,2+s()*6,2+s()*6);i.strokeStyle="rgba(0,0,0,.18)",i.lineWidth=3;for(let o=128;o<512;o+=128)i.beginPath(),i.moveTo(0,o),i.lineTo(512,o),i.stroke();for(let o=0;o<5;o++){i.strokeStyle="rgba(40,30,20,.12)",i.lineWidth=8,i.beginPath();let r=s()*512;i.moveTo(r,0),i.lineTo(r+(s()-.5)*30,140+s()*300),i.stroke()}});return t.wrapS=t.wrapT=Jt,t},Fs=(n,e,t,i,s,o,r,a=3)=>{let l=Cy(r);l.repeat.set(Math.max(1,Math.max(n,t)/a),Math.max(1,e/a));let c=new D(new vn(n,e,t),new _e({map:l,roughness:.95}));return c.position.set(i,s,o),c.receiveShadow=!0,c.castShadow=!0,c};function Fy(n="#B8B4A8"){let e=new ie,t=new D(new tt(.09,.09,.22,18),T(n,{metalness:.6,roughness:.35}));t.position.y=.11,t.castShadow=!0,e.add(t);let i=new D(new tt(.092,.092,.12,18,1,!0),new _e({map:fe(256,64,s=>{s.fillStyle="#7A8A3A",s.fillRect(0,0,256,64),s.fillStyle="#F4E8C8",s.font="800 30px Inter",s.textAlign="center",s.fillText("JUD\xCDAS \xB7 1987",128,44)}),roughness:.7}));return i.position.y=.11,e.add(i),e}function Py(){let n=new ie;n.add(_(1,.8,.6,T("#4A6A4A",{roughness:.6,metalness:.3}),0,.4,0)),n.add(_(.3,.3,.02,T("#222"),-.25,.5,.31));let e=new D(new nt(.04,10,8),qu("#5AE05A",2.5));e.position.set(.3,.62,.31),n.add(e);for(let t=0;t<5;t++)n.add(_(.02,.4,.02,T("#2A3A2A"),.05+t*.06,.4,.31));return n.userData.led=e,n}function xy(){let n=new ie;n.add(_(.36,.5,.08,T("#3A3C3A",{metalness:.5}),0,0,0));let e=new ie;e.position.set(0,0,.06),n.add(e);let t=_(.05,.4,.05,T("#9A9A9A",{metalness:.8,roughness:.3}),0,.2,0);e.add(t);let i=new D(new nt(.07,14,10),T("#D8251A",{roughness:.3}));return i.position.y=.42,e.add(i),e.rotation.x=-.5,n.userData.piv=e,n.userData.knob=i,n}function Yu(){let n=new ie;n.add(_(8,2.4,2.5,T("#F2B830",{roughness:.5}),0,1.6,0)),n.add(_(8.02,.25,2.52,T("#2A2A2A"),0,.9,0));for(let t=0;t<7;t++)for(let i of[-1,1])n.add(_(.85,.7,.02,T("#9AC8E8",{metalness:.4,roughness:.15}),-3.3+t*1.05,2.1,i*1.26));for(let t of[-2.6,2.6])for(let i of[-1,1]){let s=new D(new tt(.45,.45,.3,16),T("#1A1A1A"));s.rotation.x=Math.PI/2,s.position.set(t,.45,i*1.2),n.add(s)}let e=ze("#FFF2C0",.5,.9);return e.position.set(4.02,1.1,.8),n.add(e),n}function Zu(n,e,t={}){let i=vt(n,{bg:"#3A4A2A",fg:"#F4E8C8",size:90,w:1100,h:260,...t});return Ce(i,e,e*(t.h||260)/(t.w||1100))}re.bunker=(n,e)=>{let t=!!e.dark,i=!!e.open;n.background=new oe("#0E0F10"),n.fog=new Ae(t?"#050608":"#2A2A28",t?.08:.045);let s=Fs(12,.2,10,0,-.1,-.5,"#6E6C66",2.5);n.add(s),n.add(Fs(12,4,.3,0,2,-3.55,"#8C8A84")),n.add(Fs(.3,4,10,-4.2,2,-.5,"#84827C")),n.add(Fs(.3,4,10,4.2,2,-.5,"#84827C")),n.add(Fs(12,.3,10,0,3.6,-.5,"#7A7872"));for(let R of[-2.4,0,2.4])n.add(_(.25,.3,10,T("#6A6862"),R,3.35,-.5));let o=new ie;o.add(_(2,.2,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),0,2.5,0),_(.2,2.6,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),-.95,1.25,0),_(.2,2.6,.3,T("#5A5E5A",{metalness:.6,roughness:.4}),.95,1.25,0)),o.position.set(0,0,-3.36),n.add(o);let r=new ie;r.position.set(-.85,0,-3.3),n.add(r);let a=T("#6E7670",{metalness:.7,roughness:.35}),l=_(1.7,2.4,.16,a,.85,1.2,0);r.add(l);for(let R of[.5,1.9])r.add(_(1.6,.08,.04,T("#5A605C",{metalness:.7}),.85,R,.1));let c=new D(new en(.26,.035,8,28),T("#B8241A",{metalness:.4,roughness:.4}));c.position.set(.85,1.25,.14),r.add(c);for(let R=0;R<3;R++){let P=_(.5,.03,.03,T("#B8241A"),.85,1.25,.14);P.rotation.z=R*Math.PI/3,r.add(P)}r.rotation.y=i?-1.45:0,n.userData.door=r,n.userData.wheel=c;let h=xy();h.position.set(1.55,1.45,-3.36),n.add(h),n.userData.lever=h.userData.piv,n.userData.leverKnob=h.userData.knob;let d=Ce(vt(["\xA1NO TOCAR!"],{bg:"#F2C14E",fg:"#2A2A34",size:80,w:500,h:130}),.5,.13);d.position.set(1.55,1.82,-3.38),n.add(d);let u=R=>{let P=new ie,b=T("#4A5450",{metalness:.6,roughness:.4});for(let S of[-.45,.45])for(let L of[-1,1])P.add(_(.06,2.3,.06,b,S,1.15,L));for(let S of[.45,1.6])P.add(_(.96,.06,2.1,b,0,S,0)),P.add(_(.86,.14,1.96,T("#7A8A6A",{roughness:1}),0,S+.1,0)),P.add(_(.5,.1,.3,T("#D8D2C0"),0,S+.21,-.8));return P.position.set(R,0,-1.1),P};n.add(u(-3.3)),n.add(u(3.3));let p=new ie;for(let R of[.9,1.5])p.add(_(1.4,.05,.35,T("#5A4A3A"),0,R,0));for(let R of[-.7,.7])p.add(_(.05,1.6,.35,T("#5A4A3A"),R,.8,0));p.position.set(-2,0,-3.2),n.add(p);let g=[];for(let R=0;R<6;R++){let P=Fy();P.position.set(-2.5+R%3*.26,R<3?.93:1.53,-3.2),p.parent.add(P),g.push(P)}n.userData.cans=g;let E=Py();E.position.set(2.6,0,-3),n.add(E),n.userData.gen=E.userData.led;let m=new ie;m.add(_(.06,.7,.9,T("#3A3C3A",{metalness:.5}),0,0,0));for(let R=0;R<6;R++)m.add(_(.08,.04,.8,T("#5A5C5A",{metalness:.6}),.02,-.28+R*.11,0));if(m.position.set(-4.02,2.75,-1.1),n.add(m),e.mesa!==!1){n.add(_(1.4,.06,.8,T("#5A4632"),0,.75,.3));for(let R of[-.6,.6])for(let P of[-.32,.32])n.add(_(.05,.75,.05,T("#3A2E22"),R,.375,.3+P))}if(e.museo){let R=Zu(["MUSEO DE LA GUERRA FR\xCDA"],2.4,{size:80});R.position.set(-2,2.6,-3.38),n.add(R)}let f=Ce(fe(360,480,R=>{R.fillStyle="#E8D8A0",R.fillRect(0,0,360,480),R.fillStyle="#7A2A1A",R.font="900 46px Fraunces",R.textAlign="center",R.fillText("REFUGIO",180,70),R.fillStyle="#3A3A2A",R.fillRect(80,140,200,140),R.fillStyle="#E8D8A0",R.beginPath(),R.moveTo(60,150),R.lineTo(180,90),R.lineTo(300,150),R.fill(),R.fillStyle="#7A2A1A",R.font="700 30px Inter",R.fillText("1962",180,340)}),.5,.66);f.position.set(2.6,2.3,-3.38),n.add(f);let A=[];for(let R of[-1.6,1.6]){let P=new D(new nt(.09,12,10),qu("#FFD089",t?0:2.2));P.position.set(R,3.1,-.6),n.add(P),A.push(P),n.add(_(.22,.02,.22,T("#333"),R,3.2,-.6,!1))}let v=[];if(!t)for(let R of[-1.6,1.6]){let P=new We("#FFC27A",11,10,1.4);P.position.set(R,2.9,-.4),P.castShadow=R<0,n.add(P),v.push(P)}let y=new ge(t?"#3A4A6A":"#E8DCC8",t?"#0A0A0E":"#3A3430",t?.12:.55);if(n.add(y),n.userData.lights=v,n.userData.bulbs=A,n.userData.hemi=y,i){let R=yt(1.7,2.4,"#FFF4D8",3.2);R.position.set(0,1.2,-3.5),n.add(R);let P=Ii(2.2,8,"#FFE8B8",.3);P.position.set(0,1.4,-.6),P.rotation.set(-1.25,0,0),n.add(P);let b=new _n("#FFF0D0",60,14,.6,.6,1.2);b.position.set(0,2.2,-3.6),b.target.position.set(0,0,1.5),b.castShadow=!0,n.add(b,b.target),n.userData.sunObjs=[R,P,b]}let I=ye(5),C=[];for(let R=0;R<26;R++){let P=ze("#FFE8C0",.04,t?.2:.5);P.position.set((I()-.5)*6,.5+I()*2.6,-3+I()*4),n.add(P),C.push(P)}n.userData.dust=C};re.bosqueBunker=(n,e)=>{let t=!!e.storm;n.fog=new Ae(t?"#1A1E28":"#C8D0B8",t?.045:.022),it(n,-100,500,200,t?[[0,"#05070C"],[.6,"#1A2030"],[1,"#2A3040"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),dl(n,t?"#2A3A24":"#6E8A48");let i=ye(14);for(let a=0;a<30;a++){let l=(i()-.5)*34,c=-3-i()*24;Math.abs(l)<4&&c>-9||St(n,l,c,1.2+i()*.8,t?["#1E2E1E","#24381F","#2E4628","#3A4A2A"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],a)}let s=new D(new nt(3.2,24,12,0,Math.PI*2,0,Math.PI/2),T(t?"#3A4A30":"#6E8A50",{roughness:1}));s.scale.set(1.3,.7,1),s.position.set(0,0,-6.5),n.add(s),n.add(Fs(3.2,2.6,.8,0,1.3,-4,"#8C8A84")),n.add(_(1.5,2,.1,T("#5E6660",{metalness:.6,roughness:.4}),0,1,-3.56));let o=Zu(["MUSEO DE LA GUERRA FR\xCDA"],3,{size:84});o.position.set(0,2.95,-3.55),n.add(o);let r=Yu();if(r.position.set(e.busX??6.5,0,-1.4),r.rotation.y=Math.PI,n.add(r),n.userData.bus=r,t){n.add(new ge("#6A7A9A","#1A1E1A",.75));let a=new ge("#DDE6FF","#5A6070",0);n.add(a),n.userData.flash=a;let l=ke("#7A8AB8",.5,[-8,14,8],14,60);n.add(l);let c=[],h=new Ye({color:"#AFC4E8",transparent:!0,opacity:.45});for(let d=0;d<260;d++){let u=new D(new vn(.012,.45,.012),h);u.userData.p=[(i()-.5)*16,i()*8,4-i()*14,i()],n.add(u),c.push(u)}n.userData.rain=d=>c.forEach(u=>{let[p,g,E,m]=u.userData.p;u.position.set(p+(d*1.2+m)%1*-.3,7-(g+d*14)%8,E),u.rotation.z=.12})}else n.add(new ge("#E9EEFF","#5A6A4A",.95)),n.add(ke("#FFD29A",2.6,[-12,16,10],16,70))};re.puente=(n,e)=>{let t=!!e.normal;n.fog=new Ae("#C8D8E0",t?.02:.012),it(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),n.add(new ge("#E9EEFF","#5A6A4A",1)),n.add(ke("#FFE2B0",2.6,[-10,18,12],16,80));let i=ye(21),s=["#2E4F2C","#3B6636","#55813F","#A9B65A"];if(t){dl(n,"#6E8A48");let l=new D(new ue(3.4,60),T("#5A8AB0",{roughness:.15,metalness:.3}));l.rotation.x=-Math.PI/2,l.position.set(0,.02,-10),n.add(l),n.add(_(1.4,.14,5,T("#8E6242"),0,.35,0));for(let c of[-1,1]){n.add(_(.08,.5,5,T("#6A4630"),c*.66,.65,0));for(let h=0;h<5;h++)n.add(_(.1,.6,.1,T("#6A4630"),c*.66,.3,-2+h))}for(let c=0;c<16;c++)St(n,(i()<.5?-1:1)*(4+i()*10),-2-i()*20,1.2+i()*.6,s,c);n.userData.y=.42;return}for(let l of[-1,1]){let c=Fs(20,40,30,l*16,-20,-6,"#8A7A62",6);n.add(c),dl(n,"#6E8A48",20,30).position.set(l*16,.01,-6);for(let d=0;d<8;d++)St(n,l*(8+i()*10),-4-i()*18,1.2+i()*.6,s,d+(l>0?9:0))}let o=new D(new ue(14,200),new _e({color:"#4A8AB0",roughness:.2,metalness:.3,emissive:"#1A3A50",emissiveIntensity:.3}));o.rotation.x=-Math.PI/2,o.position.set(0,-38,-40),n.add(o);for(let l=0;l<8;l++){let c=new D(new kn(1.5+i()*2),T("#7A6A52"));c.position.set((i()-.5)*10,-38,-10-i()*60),n.add(c)}let r=l=>-.55*(1-(l/6)**2);n.userData.sag=r;let a=T("#9A7448",{roughness:.9});for(let l=0;l<=40;l++){let c=-6+l*.3,h=_(.22,.05,1.1,a,c,r(c),0);h.rotation.z=Math.atan(.55*2*c/36),n.add(h)}for(let l of[-1,1]){let c=[];for(let d=0;d<=24;d++){let u=-6+d*.5;c.push(new x(u,r(u)+1,l*.55))}let h=new D(new ji(new Pi(c),60,.025,6),T("#C8B088"));n.add(h);for(let d=0;d<=24;d+=2){let u=-6+d*.5;n.add(_(.015,1,.015,T("#C8B088"),u,r(u)+.5,l*.55))}for(let d of[-6.1,6.1])n.add(_(.18,1.6,.18,T("#6A4630"),d,.8,l*.55))}n.userData.y=0};re.marte=(n,e)=>{n.background=new oe("#10141A"),n.fog=new Ae("#1A2028",.05);let t=new D(new tt(2.4,2.4,30,28,1,!0),new _e({color:"#C8CCD0",side:cn,roughness:.6,metalness:.2}));t.rotation.x=Math.PI/2,t.position.set(0,1.9,-10),n.add(t),n.add(_(3.6,.1,30,T("#6A707A",{metalness:.4}),0,0,-10));for(let o=0;o<10;o++){let r=new D(new en(2.38,.05,6,28),T("#8A9098",{metalness:.6}));r.position.set(0,1.9,2-o*3),n.add(r);let a=yt(1,.2,"#DDEEFF",1.6);a.rotation.x=Math.PI/2,a.position.set(0,4.2,1-o*3),n.add(a)}for(let o of[-1,1])for(let r=0;r<4;r++){n.add(_(.6,.5,1.8,T("#7A8A9A"),o*1.5,.45,-1-r*3)),n.add(_(.05,.6,.5,T("#2A3A4A"),o*1.75,1.6,-r*3));let a=yt(.5,.32,["#7FD08A","#5AC8FF"][r%2],.6);a.rotation.y=-o*Math.PI/2,a.position.set(o*1.72,1.6,-r*3),n.add(a)}let i=Ce(vt(["MARS-500 \xB7 MOSC\xDA"],{bg:"#2A3A6A",fg:"#FFFFFF",size:80,w:900,h:150}),2,.33);i.position.set(0,3,-6),n.add(i),n.add(new ge("#E8F0FF","#4A505A",.9));let s=new We("#E8F0FF",12,12,1.4);s.position.set(0,3,0),n.add(s)};re.biosfera=(n,e)=>{n.fog=new Ae("#F2D8B0",.012),it(n,-200,700,260,[[0,"#5F96C8"],[.6,"#F0C890"],[1,"#FFE2B8"]]),dl(n,"#D8B07A");let t=ye(31);for(let l=0;l<8;l++){let c=new D(new jt(8+t()*8,6+t()*6,6),T("#C88A5A",{roughness:1}));c.position.set(-60+l*18,0,-70-t()*30),n.add(c)}for(let l=0;l<9;l++){let c=new ie;c.add(_(.3,1.6+t(),.3,T("#4A8A4A"),0,.8,0)),c.position.set((t()-.5)*20,0,1-t()*6),Math.abs(c.position.x)>3&&n.add(c)}let i=new _e({color:"#CFE8F0",transparent:!0,opacity:.32,roughness:.05,metalness:.5,side:wt}),s=new Ye({color:"#F4F4F0",wireframe:!0}),o=(l,c,h)=>{let d=new jt(l,l*1.1,4,4);for(let u of[i,s]){let p=new D(d,u);p.rotation.y=Math.PI/4,p.position.set(c,l*.55,h),n.add(p)}};o(5,-3,-12),o(3.4,5,-10);let r=new nt(3.6,20,10,0,Math.PI*2,0,Math.PI/2);for(let l of[i,s]){let c=new D(r,l);c.position.set(11,0,-14),n.add(c)}for(let l=0;l<10;l++)St(n,-6+t()*6,-10-t()*4,.7+t()*.5,["#2E5F2C","#3B7636","#55913F","#A9C65A"],50+l);let a=Ce(vt(["BIOSFERA 2 \xB7 ARIZONA"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:1e3,h:150}),2.4,.36);a.position.set(-1,4.6,-6),n.add(a),n.userData.tag=a,n.add(new ge("#FFF0DC","#B08A6A",1.05)),n.add(ke("#FFD29A",3,[-14,16,10],20,70))};re.noria=(n,e)=>{re.parque(n,{dusk:!0});let t=new ie,i=T("#E8E2D2",{metalness:.4,roughness:.4}),s=new D(new en(5,.08,8,60),i);t.add(s);let o=s.clone();o.scale.setScalar(.7),t.add(o);for(let a=0;a<12;a++){let l=_(10,.06,.06,i,0,0,0);l.rotation.z=a*Math.PI/12,t.add(l)}let r=[];for(let a=0;a<12;a++){let l=a*Math.PI/6,c=new ie;c.add(_(.7,.6,.6,T(["#E8667F","#F2C14E","#4A86C7","#36AEA2"][a%4]),0,-.35,0)),c.position.set(Math.cos(l)*5,Math.sin(l)*5,0),t.add(c),r.push(c);let h=ze("#FFE2A8",.6,.8);h.position.set(Math.cos(l)*5,Math.sin(l)*5,.1),t.add(h)}t.position.set(2.5,6.2,-9),n.add(t);for(let a of[-1,1]){let l=_(.2,7.5,.2,i,2.5+a*1.8,3.2,-9);l.rotation.z=a*.25,n.add(l)}n.userData.wheel=t,n.userData.cabs=r};var _r=(n,e=1.6)=>new _e({color:n,emissive:n,emissiveIntensity:e}),Zn=(n="#A8ACB0")=>T(n,{metalness:.75,roughness:.32}),ul=(n="#9EA2A6")=>{let e=fe(256,256,t=>{t.fillStyle=n,t.fillRect(0,0,256,256);let i=ye(7);for(let s=0;s<500;s++)t.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},${i()*.06})`,t.fillRect(0,i()*256,256,1+i()*2)});return new _e({map:e,metalness:.7,roughness:.35})},$u=(n,e,t,i="#1A1C20",s="#FF5A3A",o=150)=>Ce(vt([n],{bg:i,fg:s,size:o,w:300,h:200}),e,t);function Ju(n=7){let e=document.createElement("canvas");e.width=256,e.height=160;let t=e.getContext("2d"),i=new zn(e);i.colorSpace=zt;let s=(r,a="")=>{t.fillStyle="#0C0D10",t.fillRect(0,0,256,160),t.fillStyle="#FF6A3A",t.font="700 110px 'IBM Plex Mono'",t.textAlign="center",t.fillText(String(r),150,122),a&&(t.font="700 70px Inter",t.fillText(a,50,110)),i.needsUpdate=!0};s(n);let o=new D(new ue(.5,.31),new Ye({map:i,toneMapped:!1}));return o.userData.set=s,o}function Iy(){let n=new ie;n.add(_(.36,.9,.03,Zn("#8E9296"),0,0,0));let e=[];["12","11","10","9","8","7","6","5","4","3","2","1","0","\u25C0\u25B6"].forEach((r,a)=>{let l=new D(new tt(.04,.04,.02,16),_r("#F4E8C8",.15));l.rotation.x=Math.PI/2;let c=a%2,h=Math.floor(a/2);l.position.set(-.07+c*.14,.3-h*.085,.025),n.add(l);let d=Ce(vt([r],{bg:"rgba(0,0,0,0)",fg:"#1A1A1A",size:120,w:200,h:160}),.055,.044);d.position.set(-.07+c*.14,.3-h*.085,.037),n.add(d),e.push(l)});let i=new D(new tt(.05,.05,.025,16),_r("#F2C14E",.3));i.rotation.x=Math.PI/2,i.position.set(0,-.33,.025),n.add(i);let s=Ce(vt(["\u{1F514}"],{bg:"rgba(0,0,0,0)",fg:"#2A2A34",size:120,w:200,h:160}),.06,.048);s.position.set(0,-.33,.04),n.add(s);let o=new ie;for(let r=0;r<5;r++)o.add(_(.16,.012,.01,T("#2A2A2A"),0,-.03*r,.02));return o.position.set(0,-.18,0),n.add(o),n.userData.btns=e,n.userData.alarm=i,n}re.ascensor=(n,e)=>{n.background=new oe("#08090C"),n.fog=new Ae("#08090C",.03);let t=1.2,i=-1.6,s=2.8,o=ul("#A4A8AC"),r=_(2.6,.1,2.4,T("#3A3634",{roughness:.8}),0,-.05,-.4);r.receiveShadow=!0,n.add(r);let a=new D(new ue(2.4,2),new _e({map:(()=>{let C=fe(256,256,R=>{R.fillStyle="#4A4440",R.fillRect(0,0,256,256),R.strokeStyle="#3A3430",R.lineWidth=3;for(let P=0;P<256;P+=32)R.beginPath(),R.moveTo(P,0),R.lineTo(P,256),R.stroke(),R.beginPath(),R.moveTo(0,P),R.lineTo(256,P),R.stroke()});return C.wrapS=C.wrapT=Jt,C.repeat.set(3,3),C})(),roughness:.7}));a.rotation.x=-Math.PI/2,a.position.set(0,.005,-.6),a.receiveShadow=!0,n.add(a),n.add(_(.08,s,2.4,o,-t-.04,s/2,-.4)),n.add(_(.08,s,2.4,o,t+.04,s/2,-.4)),n.add(_(2.6,.08,2.4,T("#5A5E62",{metalness:.4,roughness:.5}),0,s+.04,-.4)),n.add(_(.65,s,.08,o,-t+.325-.02,s/2,i)),n.add(_(.65,s,.08,o,t-.325+.02,s/2,i)),n.add(_(1.2,s-2.2,.08,o,0,2.2+(s-2.2)/2,i));let l=Zn("#B4B8BC"),c=_(.56,2.2,.04,l,-.28,1.1,i+.03),h=_(.56,2.2,.04,l,.28,1.1,i+.03);n.add(c,h),n.add(_(.01,2.2,.045,T("#555"),0,1.1,i+.04));let d=_(1.1,2.2,.02,T("#050505"),0,1.1,i-.02);n.add(d),n.userData.doors=C=>{c.position.x=-.28-.55*C,h.position.x=.28+.55*C};let u=Ju(e.piso??7);u.position.set(0,2.5,i+.05),n.add(u),n.userData.display=u;let p=Iy();p.position.set(.85,1.25,i+.05),n.add(p),n.userData.botonera=p;for(let C of[-1,1])n.add(_(.04,.04,1.8,Zn("#C8CCD0"),C*(t-.06),.95,-.5));let g=new D(new ue(1.5,1.5),new _e({color:"#C8D4DC",metalness:.9,roughness:.08,emissive:"#22303A",emissiveIntensity:.35}));g.rotation.y=Math.PI/2,g.position.set(-t+.005,1.55,-.6),n.add(g),n.userData.mirror=g,n.add(_(.02,1.56,1.56,T("#6A6E72",{metalness:.6}),-t+.001,1.55,-.6));let E=Ce(vt(["M\xC1X. 6 PERSONAS \xB7 450 KG"],{bg:"#2A2C30",fg:"#D8DCE0",size:44,w:600,h:90}),.5,.075);E.position.set(.85,1.82,i+.05),n.add(E);let m=yt(1.6,.9,"#FFF6E8",1.6);m.rotation.x=Math.PI/2,m.position.set(0,s-.01,-.5),n.add(m);let f=new We("#FFF4E4",10,7,1.4);f.position.set(0,s-.3,-.3),f.castShadow=!0,n.add(f);let A=new D(new vn(.3,.06,.14),_r("#FFB040",0));A.position.set(-.7,s-.05,-1.3),n.add(A);let v=new We("#FFA840",0,6,1.4);v.position.set(-.6,s-.4,-1),n.add(v);let y=new ge("#E8ECF0","#3A3634",.5);n.add(y);let I=new We("#FFE8C8",0,8,1.6);I.position.set(0,1.8,2.4),n.add(I),n.userData.luz=(C,R=0)=>{let P=Math.max(0,Math.min(1,C))*(1-R);m.material.emissiveIntensity=1.6*P,f.intensity=10*P,A.material.emissiveIntensity=2.4*(1-P),v.intensity=9*(1-P),y.intensity=.14+.36*P,y.color.set(P>.5?"#E8ECF0":"#FFC890"),I.intensity=3.2*(1-P)},n.userData.luz(e.luz??1)};re.rellano=(n,e)=>{let t=!!e.night;n.background=new oe("#14120F"),n.fog=new Ae("#2A2620",.035),n.add(Dn(14,10,e.portal?"#D8D0C0":"#B8A890",e.portal?"#C8C0B0":"#A89880",8));let i=e.portal?"#E8E0D0":"#D8C8A8";n.add(_(6.38,3.4,.3,T(i),-3.81,1.7,-3.2)),n.add(_(6.38,3.4,.3,T(i),3.81,1.7,-3.2)),n.add(_(1.24,1.2,.3,T(i),0,2.8,-3.2)),n.add(_(.3,3.4,10,T(i),-5,1.7,0)),n.add(_(.3,3.4,10,T(i),5,1.7,0)),n.add(_(14,.2,10,T("#F0EAE0"),0,3.4,0));for(let E of[-1,1])n.add(_(6.3,.9,.02,T(e.portal?"#8A6A4A":"#9A7A5A"),E*3.85,.45,-3.04));n.add(_(1.5,.12,.1,Zn("#9EA2A6"),0,2.26,-3.02));for(let E of[-1,1])n.add(_(.12,2.3,.1,Zn("#9EA2A6"),E*.69,1.13,-3.02));let s=new ie;s.add(_(1.3,.05,1.6,T("#4A4440"),0,0,-.8)),s.add(_(1.3,2.2,.05,ul(),0,1.1,-1.6));for(let E of[-1,1])s.add(_(.05,2.2,1.6,ul(),E*.65,1.1,-.8));let o=yt(1.1,1.2,"#FFF6E8",1.8);o.rotation.x=Math.PI/2,o.position.set(0,2.18,-.8),s.add(o),s.position.set(0,0,-3.05),n.add(s);let r=new We("#FFF4E4",0,5,1.4);r.position.set(0,1.8,-3.6),n.add(r);let a=Zn("#B4B8BC"),l=_(.62,2.2,.05,a,-.31,1.1,-3),c=_(.62,2.2,.05,a,.31,1.1,-3);n.add(l,c),n.userData.doors=E=>{l.position.x=-.31-.6*E,c.position.x=.31+.6*E,r.intensity=8*E},n.userData.doors(e.open||0);let h=Ju(e.piso??8);h.scale.setScalar(.8),h.position.set(0,2.55,-3.02),n.add(h),n.userData.display=h;let d=_(.1,.2,.03,Zn(),.95,1.2,-3.03);n.add(d);let u=new D(new nt(.03,10,8),_r("#FFB040",1));u.position.set(.95,1.2,-3),n.add(u);let p=$u(String(e.piso??8),.45,.3,"#2A2A34","#F2C14E");if(p.position.set(1.5,2.2,-3.03),n.add(p),e.portal){let E=new ie;for(let f=0;f<12;f++)E.add(_(.36,.26,.04,T("#8E6242"),-.6+f%4*.4,-Math.floor(f/4)*.3,0)),E.add(_(.2,.02,.02,T("#2A2A2A"),-.6+f%4*.4,-Math.floor(f/4)*.3+.05,.03));E.position.set(-3,1.9,-3.03),n.add(E),n.add(_(.04,2.6,2,T("#9FC8E8",{transparent:!0,opacity:.35,metalness:.3,roughness:.1}),4.84,1.3,.5));let m=Ce(vt(["PORTAL"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:400,h:120}),.8,.24);m.position.set(-3,2.6,-3.03),n.add(m)}else for(let[E,m]of[[-3.2,"A"],[3.2,"B"]]){n.add(_(1,2.2,.06,T("#6B4A33"),E,1.1,-3.02));let f=Ce(vt([String(e.piso??8)+"\xBA"+m],{bg:"#C8A858",fg:"#2A2A34",size:70,w:240,h:110}),.3,.14);f.position.set(E,1.85,-2.98),n.add(f);let A=new D(new nt(.04,10,8),Zn("#D8B860"));A.position.set(E+.38,1.05,-2.96),n.add(A)}let g=[];for(let E of[-2.5,2.5]){let m=new D(new nt(.16,14,10),_r("#FFE8C0",t?1.4:2));m.position.set(E,3.15,-1),n.add(m),g.push(m);let f=new We("#FFE0B0",t?6:9,9,1.4);f.position.set(E,2.9,-.8),f.castShadow=E<0,n.add(f)}n.add(new ge("#F4ECE0","#4A4034",t?.35:.6))};var is=3;re.hueco=(n,e)=>{n.background=new oe("#05060C"),n.fog=new Ae("#0A0C18",.02),it(n,-120,500,260,[[0,"#04050C"],[.6,"#0E1230"],[1,"#2A2450"]]),an(n,1600,220,3),ii(n,-60,300,50,["#0C0E1E","#12142A","#181A34"],!0,6);let t=13*is,i=T("#3A3A42",{roughness:.95});n.add(_(4.4,t+2,.3,i,0,t/2,-2.2));for(let g of[-1,1])n.add(_(.3,t+2,3.2,i,g*2.2,t/2,-.8));for(let g=0;g<=13;g++){let E=g*is;if(n.add(_(4.1,.14,.1,T("#6A6A74"),0,E-.07,-2.02)),g===0&&n.add(_(4.1,.25,3.2,T("#5A5A64"),0,-.12,-.8)),g<=12){let m=Ce(vt([g===0?"BAJO":"PISO "+g],{bg:"#F2C14E",fg:"#2A2A34",size:70,w:420,h:110}),.9,.24);m.position.set(-1.55,E+2.5,-2.03),n.add(m)}}for(let g of[-1,1])n.add(_(.08,t,.08,Zn("#7A7E84"),g*1.75,t/2,-1.6));let s=new ie,o=ul("#A4A8AC");s.add(_(2.6,.12,2.2,T("#3A3634"),0,0,0)),s.add(_(2.6,.1,2.2,T("#5A5E62",{metalness:.4}),0,2.85,0));for(let g of[-1,1])s.add(_(.08,2.8,2.2,o,g*1.3,1.4,0));s.add(_(2.6,2.8,.08,o,0,1.4,-1.1));let r=yt(1.6,1,"#FFF6E8",1.6);r.rotation.x=Math.PI/2,r.position.set(0,2.79,0),s.add(r);let a=new We("#FFF4E4",8,5,1.4);a.position.set(0,2.4,.3),s.add(a);let l=new We("#FFA840",0,5,1.4);l.position.set(0,2.4,.3),s.add(l),s.add(_(.4,.3,.4,T("#2A2A2E",{metalness:.6}),0,3.05,0));for(let g of[-1,1]){let E=_(.18,.3,.18,T("#C9361F",{metalness:.4}),g*1.6,.25,-.5);s.add(E)}s.position.set(0,0,-.6),n.add(s),n.userData.cab=s,n.userData.cabLuz=g=>{r.material.emissiveIntensity=1.6*g,a.intensity=8*g,l.intensity=7*(1-g)};let c=new D(new tt(.6,.6,.3,24),Zn("#6A6E74"));c.rotation.x=Math.PI/2,c.position.set(.6,t+.3,-1.4),n.add(c);let h=[];for(let g=0;g<4;g++){let E=new D(new tt(.018,.018,1,6),Zn("#2A2C30"));n.add(E),h.push([E,-.09+g*.06])}let d=_(.7,1.6,.3,T("#4A4C52",{metalness:.5}),1.25,0,-1.8);n.add(d);let u=new D(new tt(.03,.03,1,6),Zn("#2A2C30"));n.add(u),n.userData.setCab=(g,E=0)=>{s.position.y=g;let m=g+3.2;h.forEach(([v,y])=>{let I=Math.max(.01,(t-m)*(1-E));v.scale.y=I,v.position.set(y,t-I/2,-.6)});let f=t-4-g*.9%(t-6);d.position.y=Math.max(1,t-2-g);let A=t-d.position.y-.8;u.scale.y=Math.max(.01,A),u.position.set(1.25,t-A/2,-1.8)},n.userData.setCab(e.y??7.5*is);for(let g=0;g<=12;g+=2){let E=new We("#8A9ACA",2.2,8,1.6);E.position.set(-1.5,g*is+2.2,.4),n.add(E)}n.add(new ge("#6A78A8","#101018",.5));let p=ye(12);for(let g=0;g<13;g++)for(let E of[-1,1])for(let m=0;m<2;m++){let f=p()<.55,A=yt(.8,1,f?"#FFD890":"#1A1C2A",f?1.2:.2);A.position.set(E*(3.2+m*1.6),g*is+1.6,-.6),n.add(A),n.add(_(1.4,is,.2,T("#2A2A34"),E*(3.2+m*1.6),g*is+is/2,-.75))}e.fuegos&&(n.userData.fuegos=!0)};re.feria=(n,e)=>{n.background=new oe("#2A2018"),n.fog=new Ae("#6A5A44",.03),n.add(Dn(40,30,"#8A7258","#7E6850",14));for(let l=-3;l<=3;l++){n.add(_(.25,12,.25,T("#4A4A4E",{metalness:.5}),l*4,6,-9));let c=new D(new en(2,.1,6,24,Math.PI),T("#4A4A4E",{metalness:.5}));c.position.set(l*4+2,12,-9),n.add(c)}for(let l=0;l<8;l++){let c=yt(3.6,4,"#FFF0D0",.55);c.position.set(-14+l*4,7,-9.15),n.add(c)}let t=["#C9361F","#F4F0E4","#2A4A8A"];for(let l=0;l<9;l++)n.add(_(.6,.4,.02,T(t[l%3]),-8+l*2,9.5,-6));let i=T("#6A4A30",{roughness:.8});for(let l of[-1,1])n.add(_(.25,9,.25,i,l*1.4,4.5,-3));n.add(_(3.2,.3,.4,i,0,9,-3));for(let l=1;l<9;l+=1.5)for(let c of[-1,1]){let h=_(.08,2.1,.08,i,c*1.4,l,-3.2);h.rotation.z=c*.7,n.add(h)}let s=new D(new tt(.4,.4,.15,18),T("#3A3A3E",{metalness:.6}));s.rotation.x=Math.PI/2,s.position.set(0,9.3,-3),n.add(s);let o=new ie;o.add(_(2.4,.15,1.8,T("#8A6A44"),0,0,0));for(let l of[-1,1])o.add(_(.08,1,.08,i,l*1.1,.5,.8));o.add(_(2.3,.06,.06,i,0,1,.8));for(let l of[-1,1]){let c=_(.16,.2,.16,T("#3A3A3E",{metalness:.6}),l*1.3,.05,0);o.add(c)}o.position.set(0,5,-3),n.add(o),n.userData.plat=o;let r=new D(new tt(.03,.03,1,6),T("#C8A870"));n.add(r),n.userData.rope=r,n.userData.setPlat=(l,c=0)=>{o.position.y=l;let h=(9.2-(l+.1))*(1-c);r.visible=h>.02,r.scale.y=Math.max(.01,h),r.position.set(0,9.2-h/2,-3)},n.userData.setPlat(e.y??5);let a=Ce(vt(["NUEVA YORK \xB7 1854"],{bg:"#3A2A1A",fg:"#F4E0B0",size:80,w:900,h:140}),4,.62);a.position.set(0,10.6,-8.8),n.add(a),n.add(new ge("#FFE8C8","#5A4A38",.9)),n.add(ke("#FFD8A0",2.2,[-6,14,8],14,50))};var Ly=n=>Math.max(0,Math.min(2.6,2.6-(n+3)/.32*.18));re.escalera=(n,e)=>{n.background=new oe("#1E1A16"),n.fog=new Ae("#2A2620",.04),n.add(Dn(14,10,"#C8B898","#B8A888",8)),n.add(_(16,7,.3,T("#E0D4BC"),0,3.5,-2.4));for(let r=0;r<15;r++){let a=_(.34,.18*(15-r),1.6,T("#B8A890",{roughness:.8}),-3+r*.32+.16,.09*(15-r),-1.3);a.receiveShadow=!0,n.add(a),n.add(_(.34,.03,1.62,T("#8A7A60"),-3+r*.32+.16,.18*(15-r)+.01,-1.3))}n.add(_(2.6,2.6,1.6,T("#B8A890"),-4.3,1.3,-1.3));let i=new D(new tt(.03,.03,5.7,8),T("#5A3A22"));i.position.set(-.6,2.4,-.45),i.rotation.z=Math.atan2(2.7,4.8)+Math.PI/2,n.add(i);for(let r=0;r<14;r+=2)n.add(_(.025,.9,.025,T("#2A2A2E"),-2.9+r*.32,Ly(-2.9+r*.32)+.45,-.5));let s=$u(String(e.piso??9),.5,.34,"#2A2A34","#F2C14E");s.position.set(-4.2,3.6,-2.23),n.add(s);let o=yt(1.1,1.4,e.night?"#2A3A6A":"#FFF4D8",e.night?.5:1.6);o.position.set(1.5,3.4,-2.23),n.add(o);for(let r of[-3.5,2]){let a=new We("#FFE0B0",8,9,1.4);a.position.set(r,4.4,.5),a.castShadow=r<0,n.add(a)}n.add(new ge("#F4ECE0","#4A4034",.6))};var fl=(n,e,t=300,i=300,s=0)=>{let o=new D(new ue(t,i),T(e,{roughness:1}));return o.rotation.x=-Math.PI/2,o.position.y=s,o.receiveShadow=!0,n.add(o),o},Li=(n,e)=>{let t=n.userData.tick;n.userData.tick=t?(i,s,o)=>{t(i,s,o),e(i,s,o)}:e},Hn={},Dy=(n="#3E7A38",e="#5EA048")=>Hn["hp"+n]||(Hn["hp"+n]=fe(512,160,t=>{t.clearRect(0,0,512,160),t.strokeStyle="#4A5A2A",t.lineWidth=6,t.beginPath(),t.moveTo(0,80),t.quadraticCurveTo(256,60,510,90),t.stroke();for(let i=0;i<34;i++){let s=i/34,o=10+s*490,r=80-Math.sin(s*Math.PI)*18+s*10,a=70*Math.sin(Math.PI*(.12+s*.88))+10;for(let l of[-1,1])t.fillStyle=(i+(l>0?1:0))%2?n:e,t.beginPath(),t.moveTo(o,r),t.quadraticCurveTo(o+12,r+l*a*.6,o+22,r+l*a),t.lineTo(o+14,r+l*a*.9),t.quadraticCurveTo(o+2,r+l*a*.5,o-4,r),t.fill()}})),Hy=(n="#2E6A30")=>Hn["he"+n]||(Hn["he"+n]=fe(256,256,e=>{e.clearRect(0,0,256,256);for(let t=0;t<9;t++){e.save(),e.translate(128,252),e.rotate((t-4)*.26),e.fillStyle=t%2?n:"#4A8A3A";for(let i=0;i<14;i++)e.beginPath(),e.ellipse(0,-20-i*15,26-i*1.5,7,0,0,7),e.fill();e.restore()}})),By=(n="#2F6E34")=>Hn["hg"+n]||(Hn["hg"+n]=fe(256,384,e=>{e.clearRect(0,0,256,384),e.fillStyle=n,e.beginPath(),e.moveTo(128,380),e.bezierCurveTo(-20,260,10,40,128,6),e.bezierCurveTo(246,40,276,260,128,380),e.fill(),e.strokeStyle="#5E9A4A",e.lineWidth=6,e.beginPath(),e.moveTo(128,380),e.lineTo(128,20),e.stroke(),e.lineWidth=3;for(let t=0;t<8;t++){let i=330-t*40;e.beginPath(),e.moveTo(128,i),e.lineTo(40,i-50),e.moveTo(128,i),e.lineTo(216,i-50),e.stroke()}})),Uy=()=>Hn.esp||(Hn.esp=fe(1024,64,n=>{n.clearRect(0,0,1024,64);let e=ye(5);for(let t=0;t<160;t++)n.fillStyle=`rgba(255,255,255,${.4+e()*.5})`,n.beginPath(),n.ellipse(e()*1024,20+e()*28,10+e()*40,3+e()*6,0,0,7),n.fill()})),Oy=()=>Hn.ll||(Hn.ll=fe(256,512,n=>{n.clearRect(0,0,256,512);let e=ye(9);n.strokeStyle="rgba(210,225,255,.55)",n.lineWidth=2;for(let t=0;t<90;t++){let i=e()*256,s=e()*512;n.beginPath(),n.moveTo(i,s),n.lineTo(i-6,s+40+e()*30),n.stroke()}})),Ny=()=>Hn.cas||(Hn.cas=(()=>{let n=fe(128,512,e=>{e.fillStyle="#BFE6F2",e.fillRect(0,0,128,512);let t=ye(4);for(let i=0;i<70;i++)e.fillStyle=`rgba(255,255,255,${.3+t()*.6})`,e.fillRect(t()*128,t()*512,3+t()*8,30+t()*90)});return n.wrapS=n.wrapT=Jt,n})()),zy=n=>Hn["ar"+n]||(Hn["ar"+n]=(()=>{let e=fe(512,512,t=>{t.fillStyle=n,t.fillRect(0,0,512,512);let i=ye(3);for(let s=0;s<2600;s++)t.fillStyle=i()<.5?"rgba(255,255,255,.12)":"rgba(90,60,20,.10)",t.fillRect(i()*512,i()*512,2,2);for(let s=0;s<14;s++){t.strokeStyle="rgba(120,90,50,.10)",t.lineWidth=3,t.beginPath();let o=i()*512;t.moveTo(0,o);for(let r=0;r<=512;r+=32)t.lineTo(r,o+Math.sin(r*.03+s)*8);t.stroke()}});return e.wrapS=e.wrapT=Jt,e.repeat.set(30,30),e})());function ky(n=1,e="#5E8A2E"){let t=new D(new nt(.13*n,16,12),T(e,{roughness:.6}));return t.scale.set(1,.9,1.1),t.castShadow=!0,t}function r0(n,e,t,i=6,s=.25,o=1,r={}){let a=new ie,l=ye(o),c=10,h=l()*Math.PI*2,d=0,u=0,p=0,g=T(r.night?"#2A2018":"#7A5A3A",{roughness:1});for(let f=0;f<c;f++){let A=f/c,v=i/c,y=s*Math.pow(A,1.6)*i*.12,I=new D(new tt(.13-A*.04,.16-A*.04,v*1.05,9),g);d+=Math.cos(h)*y*.5,p+=Math.sin(h)*y*.5,I.position.set(d,u+v/2,p),I.rotation.z=-Math.cos(h)*s*A*.9,I.rotation.x=Math.sin(h)*s*A*.9,I.castShadow=!0,a.add(I);let C=new D(new en(.15-A*.04,.02,5,12),T("#5A4028"));C.rotation.x=Math.PI/2,C.position.set(d,u+v,p),a.add(C),u+=v}let E=new x(d,u,p),m=Dy(r.night?"#16301C":"#3E7A38",r.night?"#1E3A22":"#5EA048");for(let f=0;f<9;f++){let A=f/9*Math.PI*2+l()*.3,v=2.6+l()*.8,y=new ie;y.position.copy(E),y.rotation.y=A;let I=Ce(m,v,v*160/512,{shadow:!0});I.position.set(v/2,0,0),I.rotation.x=-Math.PI/2+(f%2?.25:-.25),y.add(I),y.rotation.z=-(.25+l()*.45),a.add(y)}for(let f=0;f<(r.cocos??4);f++){let A=ky(1.1);A.position.set(E.x+Math.cos(f*1.6)*.16,E.y-.15,E.z+Math.sin(f*1.6)*.16),a.add(A)}return a.position.set(e,0,t),n.add(a),a}function Qu(n,e,t,i=1,s="#7A7268",o=1){let r=new D(new kn(i,0),T(s,{roughness:.95,flatShading:!0})),a=ye(o);return r.scale.set(1+a()*.5,.55+a()*.3,.9+a()*.4),r.rotation.set(a(),a()*3,a()*.3),r.position.set(e,i*.25,t),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function Ku(n,e,t,i=1,s){let o=Ce(Hy(s),1.4*i,1.4*i,{shadow:!0});o.position.set(e,.7*i,t),n.add(o);let r=o.clone();return r.rotation.y=1.4,n.add(r),o}function Gy(n,e,t,i,s=1,o=0,r){let a=Ce(By(r),1*s,1.5*s,{shadow:!0});return a.position.set(e,t,i),a.rotation.z=o,n.add(a),a}function ju(n,e=26,t=[],i=4){let s=[],o=Oy();for(let a=0;a<e;a++){let l=new D(new ue(3,6),new Ye({map:o,transparent:!0,depthWrite:!1,opacity:.28,fog:!1}));l.renderOrder=7,n.add(l),s.push(l)}let r=new ge("#DDE6FF","#556",0);n.add(r),Li(n,(a,l,c)=>{s.forEach((d,u)=>{let p=u*2.4,g=3+u%5*1.6;d.position.set(c.position.x+Math.cos(p)*g,c.position.y+1-(a*9+u*.7)%6,c.position.z-Math.abs(Math.sin(p))*g-1),d.quaternion.copy(c.quaternion)});let h=0;for(let d of t){let u=a-d;u>0&&u<.5&&(h=Math.max(h,u<.08?1:u<.16?.2:u<.24?.8:Math.max(0,1-(u-.24)*4)))}r.intensity=h*i,n.userData.flash=h})}var Vy=(n,e,t,i=-4,s=!0)=>{let o=new D(new ue(600,300,1,1),new _e({color:e,roughness:.12,metalness:.45,emissive:t?"#04102A":"#062A3A",emissiveIntensity:t?.5:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,i-150),o.receiveShadow=!0,n.add(o);let r=new D(new ue(600,3),new _e({color:t?"#2A4A5A":"#6FC8C8",roughness:.2,transparent:!0,opacity:.7}));if(r.rotation.x=-Math.PI/2,r.position.set(0,.035,i+.5),n.add(r),s){let a=[];for(let l=0;l<3;l++){let c=new D(new ue(80,1.2),new Ye({map:Uy(),transparent:!0,depthWrite:!1,opacity:t?.35:.8}));c.rotation.x=-Math.PI/2,n.add(c),a.push(c)}Li(n,l=>a.forEach((c,h)=>{let d=(l*.16+h/3)%1;c.position.set(0,.05,i-6+d*7),c.material.opacity=(t?.35:.85)*Math.sin(d*Math.PI)}))}return o},Po={amanecer:[[0,"#5A78B8"],[.55,"#F2B0A0"],[.8,"#FFD0A0"],[1,"#FFF0D0"]],dia:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]],tarde:[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]],tormenta:[[0,"#1A1E2A"],[.6,"#3A4252"],[1,"#5A6270"]],noche:[[0,"#02030C"],[.6,"#0A1030"],[1,"#1A2048"]]};re.playa=(n,e={})=>{let t=e.mode||"dia",i=t==="noche",s=t==="tormenta";if(n.background=new oe(Po[t][0][1]),n.fog=new Ae({amanecer:"#F6D2B8",dia:"#CFE8F2",tarde:"#E8A888",tormenta:"#3A4250",noche:"#0A1028"}[t],s?.028:i?.018:.008),it(n,-220,900,300,Po[t]),i){an(n,4200,200,7);let h=ze("#F4F0D8",6,.95);h.position.set(-24,26,-110),h.material.fog=!1,n.add(h)}if(t!=="tormenta"&&!i){let h=ze(t==="dia"?"#FFFBE8":"#FFD8A0",t==="dia"?18:34,.9);h.position.set(t==="amanecer"?30:t==="tarde"?-40:20,t==="dia"?60:9,-200),h.material.fog=!1,n.add(h)}let o=fl(n,"#E6CF9A");o.material.map=zy(i?"#4A4438":s?"#9A8A6A":"#E6CF9A"),o.material.color.set("#FFFFFF"),o.position.z=140,o.geometry=new ue(400,290),Vy(n,i?"#0A1A3A":s?"#2A3E4A":t==="tarde"?"#3A6A8A":"#1E8AA8",i,-4);let r=new D(new nt(12,16,8,0,Math.PI*2,0,Math.PI/2),T(i?"#0E1A16":"#3E6A44",{roughness:1}));r.scale.y=.25,r.position.set(60,0,-140),n.add(r);let a=e.flip?-1:1,l=ye(e.seed||21);for(let[h,d,u,p]of[[-3.4,-2.6,6.2,.5],[-5.2,-1.2,5.4,.35],[-8,-2.5,7,.3],[3.9,-2.2,6.6,.45],[6.4,-3,5.8,.3],[9,1,7.2,.4],[-10,2,6,.5],[-14,-2,6.5,.3],[13,-2,6.8,.35]])r0(n,h*a,d,u,p,h*7|0,{night:i});for(let h=0;h<9;h++)Qu(n,a*(6+l()*10)*(h%2?1:-1),3+l()*6,.3+l()*.6,i?"#3A3A44":"#8A8278",h);for(let h=0;h<10;h++)Ku(n,a*((h%2?1:-1)*(8+l()*8)),4+l()*6,.9+l()*.5,i?"#143018":void 0);let c={amanecer:2.4,dia:3.2,tarde:2.4,tormenta:.7,noche:.35}[t];n.add(new ge(i?"#5A6AB8":s?"#8A94A8":"#EAF4FF",i?"#141420":"#B8986A",i?.5:s?.7:1)),n.add(ke({amanecer:"#FFC8A0",dia:"#FFF0D0",tarde:"#FFA870",tormenta:"#BFC8D8",noche:"#8A9AE8"}[t],c,t==="tarde"?[-14,8,-8]:t==="amanecer"?[14,9,-6]:[-8,18,8],16,80)),s&&(ju(n,26,e.flashes||[],4),Li(n,h=>{n.children.forEach(d=>{d.userData.palm&&(d.rotation.z=Math.sin(h*3+d.position.x)*.06)})}))};re.selva=(n,e={})=>{let t=!!e.night,i=!!e.dark;n.background=new oe(t?"#04080A":"#2A4A32"),n.fog=new Ae(t?"#06100C":i?"#2A3A2E":"#5A7A58",t?.05:.035);let s=fl(n,t?"#141E14":"#3A4A2A"),o=ye(e.seed||41),r=t?["#0A160E","#0E1C12","#122416","#16301C"]:["#1E3E22","#2A5A2C","#3A7A38","#7AA84A"];for(let l=0;l<40;l++){let c=(o()-.5)*30,h=-3-o()*22;St(n,c,h,1.2+o()*1.1,r,l)}for(let[l,c]of[[-4.5,-1.5],[4.8,-2],[-6.5,1],[6.8,.5]])St(n,l,c,1.6,r,l*5|0);for(let l=0;l<4;l++)r0(n,(l%2?1:-1)*(5+o()*4),-5-o()*6,5.5+o()*2,.2,l+9,{night:t,cocos:2});for(let l=0;l<26;l++)Ku(n,(l%2?1:-1)*(1.8+o()*6),-1.2-o()*8,.7+o()*.7,t?"#0E2412":["#2E6A30","#3A7A34","#25582A"][l%3]);for(let l=0;l<10;l++){let c=.8+o()*.9;Gy(n,(l%2?1:-1)*(2.6+o()*2.4),c*.6,1.2+o()*2.2,c,(l%2?-1:1)*(.2+o()*.5),t?"#0E2412":void 0)}let a=fe(64,512,l=>{l.clearRect(0,0,64,512),l.strokeStyle=t?"#0E1C12":"#3A5A2A",l.lineWidth=7,l.beginPath(),l.moveTo(32,0);for(let c=0;c<512;c+=16)l.lineTo(32+Math.sin(c*.04)*14,c);l.stroke(),l.fillStyle=t?"#132A18":"#4A8A3A";for(let c=30;c<512;c+=40)l.beginPath(),l.ellipse(32+Math.sin(c*.04)*14+10,c,12,6,.6,0,7),l.fill()});for(let l=0;l<12;l++){let c=Ce(a,.3,4+o()*3);c.position.set((o()-.5)*10,4.5,-1-o()*7),n.add(c)}if(!t)for(let l=0;l<6;l++){let c=Ii(1.4,14,"#FFF0C0",.16);c.position.set(-5+l*2.2,4.5,-4-l%3*2),c.rotation.set(0,0,.35),n.add(c)}if(t)an(n,600,200,3);else{let l=[];for(let c=0;c<18;c++){let h=ze("#F4F8C0",.06,.7);n.add(h),l.push(h)}Li(n,c=>l.forEach((h,d)=>h.position.set(Math.sin(c*.6+d)*3+(d-9)*.4,1+Math.sin(c*.9+d*2)*.6+d%4*.4,-1-d%5)))}n.add(new ge(t?"#3A4A6A":"#D8F0C8",t?"#0A0A10":"#2A3A20",t?.35:.9)),n.add(ke(t?"#8A9AE8":"#FFE8B0",t?.3:2.2,[-6,16,4],14,50))};re.poza=(n,e={})=>{re.selva(n,{seed:52,...e});let t=T("#5A5A50",{roughness:.9,flatShading:!0}),i=new D(new kn(3.2,1),t);i.scale.set(1.6,1.3,.8),i.position.set(0,1.6,-5.2),i.castShadow=i.receiveShadow=!0,n.add(i);let s=Ny(),o=new D(new ue(.9,3.8),new _e({map:s,transparent:!0,opacity:.9,roughness:.2,emissive:"#6AA8C0",emissiveIntensity:.35}));o.position.set(0,1.9,-2.6),n.add(o);let r=new D(new rn(1,40),new _e({color:"#2E7A8A",roughness:.05,metalness:.4,emissive:"#0A3A44",emissiveIntensity:.4}));r.rotation.x=-Math.PI/2,r.scale.set(2.4,1.3,1),r.position.set(0,.03,-1.6),n.add(r);for(let l=0;l<9;l++)Qu(n,Math.cos(l/9*Math.PI*2)*2.6,-1.6+Math.sin(l/9*Math.PI*2)*1.5,.3+l%3*.12,"#6A6A60",l+3);let a=[];for(let l=0;l<10;l++){let c=ze("#FFFFFF",.35,.5);n.add(c),a.push(c)}Li(n,l=>{s.offset.y=-l*1.2,a.forEach((c,h)=>{let d=(l*.8+h/10)%1;c.position.set((h-5)*.12,.1+d*.5,-2.4+d*.2),c.material.opacity=(1-d)*.55})})};re.barco=(n,e={})=>{let t=!!e.storm;if(n.background=new oe(t?"#1A1E2A":"#7AB8E8"),n.fog=new Ae(t?"#2A3240":"#BFE0F0",t?.03:.01),it(n,-220,900,300,t?Po.tormenta:Po.dia),!t){let E=ze("#FFFBE8",18,.9);E.position.set(30,50,-200),E.material.fog=!1,n.add(E)}let i=new D(new ue(800,800,60,60),new _e({color:t?"#1E2E3A":"#1E8AA8",roughness:.15,metalness:.4,flatShading:!0}));i.rotation.x=-Math.PI/2,i.position.y=-1.6,n.add(i);let s=i.geometry.attributes.position,o=s.array.slice(),r=new ie;n.add(r);let a=T("#B08A5A",{roughness:.8}),l=_(9,.2,7,a,0,-.1,-.5);l.receiveShadow=!0,r.add(l);for(let E=0;E<18;E++)r.add(_(.02,.01,7,T("#7A5A3A"),-4.4+E*.5,.005,-.5,!1));let c=_(9.2,1.4,7.2,T("#F4F0E8",{roughness:.5}),0,-.9,-.5);r.add(c),r.add(_(9.25,.2,7.25,T("#2E6AA8"),0,-.5,-.5));for(let E of[2.9]){for(let m=0;m<19;m++)r.add(_(.04,.9,.04,T("#E8ECF0",{metalness:.6,roughness:.3}),-4.5+m*.5,.45,E));r.add(_(9,.06,.06,T("#E8ECF0",{metalness:.6,roughness:.3}),0,.92,E)),r.add(_(9,.04,.04,T("#E8ECF0",{metalness:.6}),0,.5,E))}let h=_(4,2.4,2.6,T("#F4F0E8",{roughness:.5}),-1.5,1.2,-3.2);r.add(h);for(let E=0;E<4;E++)r.add(_(.7,.5,.02,T("#3A5A7A",{metalness:.5,roughness:.1}),-3+E*1,1.6,-1.89));let d=Ce(fe(800,140,E=>{E.fillStyle="#2E6AA8",E.fillRect(0,0,800,140),E.fillStyle="#FFF",E.font="900 84px Fraunces",E.textAlign="center",E.fillText("ESTRELLA DEL MAR",400,104)}),2.6,.45);d.position.set(-1.5,2.15,-1.88),r.add(d);let u=_(.12,6,.12,T("#E8ECF0",{metalness:.5}),2.4,3,-3);r.add(u);for(let E=0;E<6;E++){let m=_(.5,.3,.02,T(["#E8462A","#F2C14E","#2E6AD8","#5AB04A","#E8667F","#FFF"][E]),2.4+(E-2.5)*.7,5-Math.abs(E-2.5)*.5,-3,!1);r.add(m)}let p=T("#F2742A",{roughness:.5});for(let E=0;E<3;E++){let m=new D(new en(.32,.1,10,22),p);m.position.set(3.6,.9,-1.89+.01),r.add(m),m.position.x=3.6-E*.02,m.visible=E===0}n.add(new ge(t?"#8A94A8":"#EAF4FF",t?"#2A2A30":"#6A8AA0",t?.7:1)),n.add(ke(t?"#BFC8D8":"#FFF0D0",t?.9:3,[-8,18,10],12,60));let g=t?.9:.15;Li(n,E=>{for(let f=0;f<s.count;f++){let A=o[f*3],v=o[f*3+1];s.array[f*3+2]=Math.sin(A*.08+E*(t?2.2:1))*g+Math.cos(v*.11+E*1.3)*g*.7}s.needsUpdate=!0,i.geometry.computeVertexNormals();let m=t?Math.sin(E*1.7)*.07:Math.sin(E*.8)*.01;n.userData.roll=m,r.rotation.z=m,r.position.y=t?Math.sin(E*1.3)*.15:0}),t&&ju(n,26,e.flashes||[],4)};re.puente=(n,e={})=>{let t=e.tipo!=="bajo";n.background=new oe("#8AB8D8"),n.fog=new Ae("#C8DCE4",t?.02:.025),it(n,-200,700,260,Po.dia);let i=ye(61),s=["#1E3A2A","#2A4E32","#3A6A3E","#6E9A50"];if(t){let o=T("#8A8272",{roughness:.95,flatShading:!0}),r=T("#5E7A42",{roughness:1});n.add(_(5.2,1,22,o,0,-.5,12)),n.add(_(5.2,.02,22,r,0,.01,12));for(let g of[-1,1]){let E=_(20,60,60,o,g*12.5,-30,-10);E.receiveShadow=!0,n.add(E);let m=_(20,.04,60,r,g*12.5,.01,-10);m.receiveShadow=!0,n.add(m);for(let f=0;f<14;f++)St(n,g*(5+i()*12),-1-i()*30,1.4+i()*.8,s,f)}let a=new D(new ue(5,200),new _e({color:"#4A9AA8",roughness:.1,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,-45,-40),n.add(a);let l=fl(n,"#3A4A3A",30,300,-45.2);l.position.z=-40;for(let g=0;g<20;g++)St(n,(i()-.5)*4-0,-10-g*5,1.5,s,g+40).position.y=-45;let c=T("#8A6A44",{roughness:.9}),h=T("#3A3A40",{metalness:.6,roughness:.4}),d=40,u=5,p=[];for(let g=0;g<d;g++){let E=g/(d-1),m=1-E*30,f=-Math.sin(E*Math.PI)*1.6,A=_(1.5,.05,.22,c,0,f,m);A.castShadow=!0,n.add(A),p.push(A);for(let v of[-1,1]){let y=_(.02,1,.02,h,v*.78,f+.5,m,!1);n.add(y)}}for(let g of[-1,1])for(let E of[1,.5]){let m=[];for(let A=0;A<=40;A++){let v=A/40;m.push(new x(g*.78,-Math.sin(v*Math.PI)*1.6+E,1-v*30))}let f=new D(new ji(new Pi(m),60,.025,6),h);n.add(f)}Li(n,g=>p.forEach((E,m)=>{E.rotation.z=Math.sin(g*2+m*.2)*.04*Math.sin(m/(d-1)*Math.PI)}))}else{fl(n,"#6E9A48");let o=new D(new ue(3,200),new _e({color:"#4A8AB0",roughness:.1,metalness:.3}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.PI/2,o.position.set(0,.02,-3),n.add(o);let r=T("#9A9A94",{roughness:.8});n.add(_(2.2,.4,6,r,0,.3,-3));for(let a of[-1,1])n.add(_(.12,.9,6,r,a*1.05,.9,-3));for(let a=0;a<16;a++)St(n,(i()-.5)*30,-8-i()*14,1.3+i()*.6,s,a)}n.add(new ge("#EAF4FF","#5A6A4A",1)),n.add(ke("#FFF0D0",2.8,[-8,18,8],16,80))};re.ata=(n,e={})=>{n.background=new oe("#6FA8D8"),n.fog=new Ae("#CFE4EE",.006),it(n,-260,1e3,320,Po.dia);let t=new D(new ue(900,900,50,50),new _e({color:"#1E7AA0",roughness:.15,metalness:.4,flatShading:!0}));t.rotation.x=-Math.PI/2,n.add(t);let i=t.geometry.attributes.position,s=i.array.slice(),o=new ie,r=T("#5A5048",{roughness:.95,flatShading:!0}),a=new D(new tt(22,30,30,14,3),r);a.position.y=8,o.add(a);let l=new D(new nt(24,18,10,0,Math.PI*2,0,Math.PI/2),T("#4E7A3E",{roughness:1,flatShading:!0}));l.scale.y=.45,l.position.y=23,o.add(l);let c=ye(5);for(let h=0;h<9;h++){let d=Ce(fe(256,128,p=>{p.clearRect(0,0,256,128),p.fillStyle="rgba(40,24,14,.85)",p.beginPath(),p.ellipse(128,64,120,50,0,0,7),p.fill()}),6+c()*4,3),u=-.9+h*.22;d.position.set(Math.sin(u)*23.6,14+c()*10,Math.cos(u)*23.6),d.rotation.y=u,o.add(d)}for(let h=0;h<16;h++){let d=c()*6.28,u=c()*18;r0(o,Math.cos(d)*u,Math.sin(d)*u,7+c()*3,.3,h,{cocos:0}).position.y=26}if(e.humo){let h=[];for(let d=0;d<8;d++){let u=ze("#D8D2C8",6,.35);o.add(u),h.push(u)}Li(n,d=>h.forEach((u,p)=>{let g=(d*.12+p/8)%1;u.position.set(-6+g*5,28+g*16,8),u.scale.setScalar(5+g*10),u.material.opacity=Math.sin(g*Math.PI)*.45}))}o.position.set(e.x??0,-2,e.z??-110),n.add(o),n.add(new ge("#EAF4FF","#6A8AA0",1)),n.add(ke("#FFF0D0",3,[-30,40,20],40,300)),Li(n,h=>{for(let d=0;d<i.count;d++){let u=s[d*3],p=s[d*3+1];i.array[d*3+2]=Math.sin(u*.07+h)*.25+Math.cos(p*.09+h*1.2)*.2}i.needsUpdate=!0,t.geometry.computeVertexNormals()})};var Lo=[],Wy=999,cf=n=>n+1<Ar.length?Ar[n+1]:Wy,a0=(n,e,t)=>n.map((i,s)=>e[s]+(i-e[s])*t),hf=(n,e)=>{let t=n.k??1.35;if(n.c&&t!==1){let[i,s,o,r]=n.c;n.c=[a0(i,s,t),s,a0(o,r,t),r]}else n.cam&&t!==1&&(n.cam=n.cam.map(([i,s,o])=>[i,a0(s,o,t),o]),n.f&&(n.f=n.f.map(([i,s])=>[i,s*t])));if(n.c){let[i,s,o,r]=n.c;n.cam=[[0,i,s],[e,o,r]];let a=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]);n.f=[[0,a(i,s)],[e,a(o,r)]]}return n},Xy=(n,e)=>{let t=Ar[n],i=cf(n),s=Math.min(i,569)-t;Lo.push([(o,r)=>jh(o,r,hf(e(s,t),s)),t,i])},qy=(n,e,t)=>{let i=Math.min(e,569)-n;Lo.push([(s,o)=>jh(s,o,hf(t(i,n),i)),n,e])},Yy=(n,e,t)=>{let i=Ar[n],s=cf(n),o=[i],r=i;for(let a of e){let[l,c]=Array.isArray(a)?a:[a,1];for(let h=0;h<c;h++)r=e0(l,r+.01);o.push(r)}o.push(s),t.forEach((a,l)=>qy(o[l],o[l+1],a))},xs=n=>({tipo:"humano",...n}),df=(n={})=>xs({glow:.1,...n}),Zy=()=>fe(256,256,n=>{n.clearRect(0,0,256,256),n.fillStyle="#5FB04A",n.beginPath(),n.ellipse(120,150,70,45,0,0,7),n.fill(),n.beginPath(),n.ellipse(190,90,34,28,0,0,7),n.fill(),n.fillRect(160,95,30,60),n.fillRect(80,180,18,40),n.fillRect(140,180,18,40),n.beginPath(),n.moveTo(55,150),n.lineTo(5,175),n.lineTo(60,172),n.fill(),n.fillStyle="#F2C14E";for(let e=0;e<5;e++)n.beginPath(),n.moveTo(70+e*22,112-e%2*4),n.lineTo(81+e*22,88),n.lineTo(92+e*22,112),n.fill();n.fillStyle="#111",n.beginPath(),n.arc(198,84,5,0,7),n.fill()}),$y=n=>{if(n.dino)return;let e=Ce(Zy(),.3,.3);e.position.set(0,-.36,.012),e.castShadow=!1,n.torso.add(e),n.dino=e},vl=(n={})=>{let e=n.pose;return df({outfit:"avental",...n,pose:(t,i)=>{$y(t),e?e(t,i):t.pose()}})},Jy=(n={})=>xs({outfit:"amarelo",hair:"long",hairc:"#4A2A1A",lash:!0,...n});var j=(n,e,t=0)=>e0(e,n+t)-n,bn=(n,e,t,i,s={})=>{let o=Array.isArray(e)?e:[e],r=s.size||72,a={w:Math.max(720,Math.max(...o.map(c=>c.length))*r*.66+90),...s},l=Ce(vt(Array.isArray(e)?e:[e],{bg:"#2A2A34",fg:"#F2C14E",size:72,w:720,h:150,...a}),t,t*(a.h||150)/(a.w||720));return l.position.set(...i),l.renderOrder=4,n.add(l),l},Qy=(n,e,t,i,s={})=>bn(n,e,t,i,{bg:"#FBF7EC",fg:"#2A2A34",...s}),u0=(n,e,t,i,s={})=>bn(n,e,t,i,{bg:"#6A3AB8",fg:"#FFFFFF",...s});var kt=(n,e,t,i=1e9,s)=>{let o=Rt(t,t+.2,e)*(1-Rt(i,i+.2,e));n.visible=o>.01,n.scale.setScalar(Math.max(.001,.5+.5*o)),s&&Yn(n,s)},gl=(n,e)=>n.pose({armL:[12,8],armR:[150+Math.sin(e*9)*18,20]});var Vt=(n,e)=>n.pose({armL:[12,8],armR:[50+Math.sin(e*8)*15,30],bob:Math.abs(Math.sin(e*8))*.015});var Ky=n=>{for(let e of Object.values(n.legs))e.th.visible=!1,e.shin&&(e.shin.visible=!1)},f0=n=>{n.pose({armL:[8,6],armR:[8,6]}),Ky(n)};var Gn=n=>{let e=new x;return n.arms.R.hand.getWorldPosition(e),e},pn=n=>{let e=[-1,1].map(t=>{let i=ze("#FF3A4A",.42,0);return i.position.set(t*.2,-.12,.08),n.head.add(i),i});return t=>e.forEach(i=>i.material.opacity=t*.85)},uf=(n,e=6)=>{let t=[];for(let i=0;i<e;i++){let s=Ce(sl(i%2?"\u266A":"\u266B","#F2C14E",150),.35,.28);s.renderOrder=5,n.add(s),t.push(s)}return(i,s,o,r=!0)=>t.forEach((a,l)=>{let c=(i*.5+l/e)%1;a.visible=r,a.position.set(s.x+.4+Math.sin(l*2+i)*.3+c*.4,s.y+c*1.2,s.z),a.material.opacity=Math.sin(c*Math.PI),Yn(a,o)})},ff=(n,e=10,t="#FFF2C0")=>{let i=[];for(let s=0;s<e;s++){let o=ze(t,.3,0);n.add(o),i.push(o)}return(s,o,r=1)=>i.forEach((a,l)=>{let c=(s*.8+l/e)%1;a.position.set(o[0]+Math.sin(l*2.4)*o[3],o[1]+Math.cos(l*1.7)*o[3]*.6,o[2]),a.material.opacity=r*Math.sin(c*Math.PI)*.9,a.scale.setScalar(.15+Math.sin(c*Math.PI)*.25)})};var p0=(n,e={})=>n({eyes:[[0,"shut"]],...e,pose:(t,i)=>{t.pose({armL:[10,6],armR:[10,6]}),Lu(t),e.p2&&e.p2(t,i)}});var si=(n,e={})=>{let t=[["rosa","long","#6B3A22"],["azul",null,null],["amarelo","afro","#2a1b18"],["verde","bob","#D9B65A"],["laranja",null,null],["terno2",null,null],["rosa","bun","#3a2030"],["jaleco",null,null]][n%8];return xs({outfit:t[0],hair:t[1],hairc:t[2],lash:!!t[1],glow:0,...e})},pf=(n,e,t,i,s=60)=>{let o=Array.isArray(e)?e:[e],r=Math.max(640,Math.max(...o.map(c=>c.length))*s*.62+80),a=Math.round(s*1.25*o.length/.72+60),l=Ce(Hu(o,{w:r,h:a,size:s}),t,t*a/r);return l.position.set(...i),l.renderOrder=6,n.add(l),l};var jy=(n,e,t)=>{e<=0||(n.position.x+=Math.sin(t*63)*e,n.position.y+=Math.cos(t*51)*e)},eA=(n,e,t=5,i=7)=>{let s=new We("#FFD8A0",t,i,1.6);return s.position.set(...e),n.add(s),s};var ef=[["rosa","long","#6B3A22"],["amarelo","afro","#2a1b18"],["azul","bob","#D9B65A"],["verde","long","#3a2418"],["roxo","bun","#3a2030"],["rosa","bob","#22161a"],["amarelo","bun","#8a4a26"],["laranja","long","#1E120C"]],m0=(n,e={})=>{let[t,i,s]=ef[n%ef.length];return xs({outfit:t,hair:i,hairc:s,lash:!0,glow:0,...e})},Ps=(n=0,e={})=>m0(n,{outfit:"jaleco",glasses:!0,...e}),g0={bg:"#C9361F",fg:"#fff"},tA={bg:"#2F5A9A",fg:"#fff"};var nA=(n,e,t,i=.9,s=2,o=1,r="#C8A27A")=>{n.add(_(s,.08,o,T(r),e,i,t));for(let[a,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(_(.07,i,.07,T("#5C3C28"),e+a*(s/2-.1),i/2,t+l*(o/2-.1)))};var Do=(n,e=.35,t="#E8667F")=>{let i=Ce(sl("\u2665",t,170),e,e*.8);return i.renderOrder=6,n.add(i),i},Ho=(n,e=120)=>{let t=n*e/60%1;return 1+.18*Math.exp(-t*9)+.1*Math.exp(-Math.max(0,t-.22)*12)*(t>.22?1:0)};var tf=(n,e,t)=>{let i=e.split(" "),s=[],o="";for(let r of i){let a=o?o+" "+r:r;n.measureText(a).width>t&&o?(s.push(o),o=r):o=a}return o&&s.push(o),s},iA=(n,e,t,i)=>{n.fillStyle="#F2C14E",n.beginPath(),n.arc(e,t,i,0,7),n.fill(),n.fillStyle="#2A2A34",n.beginPath(),n.arc(e-i*.35,t-i*.2,i*.12,0,7),n.arc(e+i*.35,t-i*.2,i*.12,0,7),n.fill(),n.strokeStyle="#2A2A34",n.lineWidth=i*.12,n.beginPath(),n.arc(e,t+i*.05,i*.5,.3,Math.PI-.3),n.stroke()},sA=(n,e,t,i,s="#E8445A")=>{n.fillStyle=s,n.beginPath(),n.moveTo(e,t+i*.9),n.bezierCurveTo(e-i*1.6,t-i*.2,e-i*.6,t-i*1.3,e,t-i*.45),n.bezierCurveTo(e+i*.6,t-i*1.3,e+i*1.6,t-i*.2,e,t+i*.9),n.fill()},oA=(n,e,t)=>{n.fillStyle="#10131F",n.fillRect(0,0,540,1e3),n.fillStyle="#1E2336",n.fillRect(0,0,540,150),n.fillStyle="#E8667F",n.beginPath(),n.arc(70,92,34,0,7),n.fill(),n.fillStyle="#4A2A1A",n.beginPath(),n.arc(70,92,26,Math.PI,0),n.fill(),n.fillStyle="#fff",n.textAlign="left",n.font="800 34px Inter",n.fillText(t.name||"MI CRUSH \u2665",120,88),n.font="600 24px Inter",n.fillStyle=t.off?"#8A90A0":"#5FD08A",n.fillText(t.off?"desconectada":t.typing?"escribiendo\u2026":"en l\xEDnea",120,122),n.fillStyle="#C8CCD8",n.font="700 26px Inter",n.textAlign="right",n.fillText(t.hora||"00:00",515,40);let i=190;n.font="700 36px Inter";for(let[s,o]of e){if(o==="@smile"||o==="@heart"){let h=s==="r"?440:100;o==="@smile"?iA(n,h,i+50,46):sA(n,h,i+50,44),i+=120;continue}if(s==="s"){n.font="900 40px Inter";let h=tf(n,o,420),d=h.length*50+34;n.fillStyle="#C9361F",n.beginPath(),n.roundRect(40,i,460,d,20),n.fill(),n.fillStyle="#fff",n.textAlign="center",h.forEach((u,p)=>n.fillText(u,270,i+52+p*50)),i+=d+24,n.font="700 36px Inter";continue}let r=tf(n,o,330),a=Math.max(...r.map(h=>n.measureText(h).width))+44,l=r.length*46+30,c=s==="r"?500-a:40;n.fillStyle=s==="r"?"#2E7D6A":"#EDEFF5",n.beginPath(),n.roundRect(c,i,a,l,26),n.fill(),n.fillStyle=s==="r"?"#fff":"#1A1C24",n.textAlign="left",r.forEach((h,d)=>n.fillText(h,c+22,i+46+d*46)),t.strike&&t.strike.includes(o)&&(n.strokeStyle="#FF5A5A",n.lineWidth=6,n.beginPath(),n.moveTo(c+10,i+l/2),n.lineTo(c+a-10,i+l/2),n.stroke()),i+=l+20}},rA=(n,e,t,i,s={})=>{let o=new ie;o.add(_(t*1.08,t*1.95,.06,T("#1A1A24",{metalness:.4}),0,0,0,!1));let r=document.createElement("canvas");r.width=540,r.height=1e3;let a=r.getContext("2d"),l=new zn(r);l.colorSpace=zt;let c=new D(new ue(t,t*1.852),new Ye({map:l,toneMapped:!1}));c.position.z=.032,o.add(c),o.position.set(...e),n.add(o);let h=new We("#9FC0FF",1.5,3,1.6);h.position.set(e[0],e[1],e[2]+.8),n.add(h);let d="";return o.userData.upd=(u,p={})=>{let g=i.filter(f=>u>=f[2]).map(f=>[f[0],f[1]]),E={...s,...p},m=JSON.stringify([g,E]);m!==d&&(d=m,oA(a,g.slice(-(E.max||7)),E),l.needsUpdate=!0)},o.userData.upd(0),o};var aA=(n,e={})=>fe(900,520,t=>{t.fillStyle=e.bg||"#FBF7EC",t.beginPath(),t.roundRect(0,0,900,520,30),t.fill(),t.fillStyle="#2A2A34",t.font="900 46px Inter",t.textAlign="center",t.fillText(e.title||"",450,64);let i=n.length,s=760/i;n.forEach(([o,r,a],l)=>{let c=70+s*l+s/2,h=r*300;t.fillStyle=a,t.beginPath(),t.roundRect(c-s*.3,420-h,s*.6,h,12),t.fill(),t.fillStyle="#2A2A34",t.font="800 30px Inter",o.split(`
`).forEach((d,u)=>t.fillText(d,c,462+u*34))})}),nf=(n,e,t,i,s)=>{let o=Ce(aA(e,s),t,t*520/900);return o.position.set(...i),o.renderOrder=5,n.add(o),o};var lA=n=>fe(256,200,e=>{e.clearRect(0,0,256,200),e.fillStyle=n;for(let t of[-1,1])e.beginPath(),e.ellipse(128+t*55,70,55,50,t*.4,0,7),e.fill(),e.beginPath(),e.ellipse(128+t*40,140,35,38,-t*.3,0,7),e.fill();e.fillStyle="#2A2A34",e.fillRect(122,40,12,130)}),cA=(n,e=10)=>{let t=[],i=["#F29AB0","#F2C14E","#8AC8F2","#B89AF2"];for(let s=0;s<e;s++){let o=Ce(lA(i[s%4]),.26,.2);o.renderOrder=5,n.add(o),t.push(o)}return(s,o,r,a=1)=>t.forEach((l,c)=>{let h=s*(.8+c*.07)+c*1.9;l.visible=a>0,l.position.set(o[0]+Math.cos(h)*(.4+c%3*.2),o[1]+Math.sin(h*1.3)*.35+c%4*.1,o[2]+Math.sin(h)*.3),Yn(l,r),l.scale.set(Math.max(.15,Math.abs(Math.sin(s*14+c)))*a,a,1)})};var hA=()=>fe(900,420,n=>{n.fillStyle="#0E1C24",n.beginPath(),n.roundRect(0,0,900,420,26),n.fill();let e=(t,i)=>{n.strokeStyle=i,n.lineWidth=7,n.beginPath();for(let s=0;s<=880;s+=4){let o=s%220/220,r=t;o>.4&&o<.45?r-=(o-.4)*1400:o>=.45&&o<.5?r-=(.5-o)*1400-30:o>=.5&&o<.55&&(r+=0),r+=Math.sin(s*.03)*4,n.lineTo(10+s,r)}n.stroke()};e(140,"#5FD08A"),e(310,"#E8667F"),n.fillStyle="#5FD08A",n.font="800 30px Inter",n.textAlign="left",n.fillText("T\xDA",24,60),n.fillStyle="#E8667F",n.fillText("ELLA",24,232)});var dA=(n,e,t,i,s={})=>{let o=Array.isArray(e)?e:[e],r=s.size||60,a=Math.round(Math.max(640,Math.max(...o.map(d=>d.length))*r*.6+220)),l=Math.round(r*1.2*o.length+230),c=Du(o,{w:a,h:l,size:r,bg:s.bg||"#EFE6FF",fg:s.fg||"#4A2A8A",tail:s.tail||"left"}),h=Ce(c,t,t*l/a);return h.position.set(...i),h.renderOrder=6,n.add(h),h},uA=(n,e,t,i={})=>{let s=t.map(([r,,a,l=1.6,c={}])=>dA(n,r,l,a,{...i,...c})),o=t.map(([,r])=>typeof r=="number"?r:j(e,r));return(r,a)=>s.forEach((l,c)=>kt(l,r,o[c],i.keep?1e9:c+1<o.length?o[c+1]-.1:1e9,a))};var mf=(n,e,t,i,s={})=>{let o=s.w||900,r=s.h||220,a=document.createElement("canvas");a.width=o,a.height=r;let l=a.getContext("2d"),c=new zn(a);c.colorSpace=zt;let h=new D(new ue(t,t*r/o),new Ye({map:c,transparent:!0,toneMapped:!1}));h.position.set(...e),h.renderOrder=6,n.add(h);let d="";return h.userData.upd=u=>{let p=i(u);p!==d&&(d=p,l.clearRect(0,0,o,r),l.fillStyle=s.bg||"#1E2230",l.beginPath(),l.roundRect(0,0,o,r,30),l.fill(),l.fillStyle=s.fg||"#F2C14E",l.font=`900 ${s.size||110}px Inter`,l.textAlign="center",l.textBaseline="middle",l.fillText(p,o/2,r/2+6),c.needsUpdate=!0)},h.userData.upd(0),h};var c0=()=>{let n=new D(new nt(.28,20,14),T("#E8667F",{roughness:.9}));return n.scale.set(1.3,.55,1),n.castShadow=!0,n};var sf=["#E8667F","#F2C14E","#43C4B4","#9A6AE8","#FF8A3A","#4A86C7","#7BC86A"];var fA=(n={})=>fe(256,256,e=>{if(e.clearRect(0,0,256,256),e.strokeStyle="#1A1A24",e.fillStyle="#1A1A24",e.lineWidth=11,e.lineCap="round",n.gafas&&(e.lineWidth=8,e.beginPath(),e.arc(88,108,32,0,7),e.stroke(),e.beginPath(),e.arc(168,108,32,0,7),e.stroke(),e.beginPath(),e.moveTo(120,108),e.lineTo(136,108),e.stroke(),e.lineWidth=11),e.beginPath(),e.arc(88,108,11,0,7),e.fill(),e.beginPath(),e.arc(168,108,11,0,7),e.fill(),n.enfado?(e.beginPath(),e.moveTo(52,58),e.lineTo(118,80),e.stroke(),e.beginPath(),e.moveTo(204,58),e.lineTo(138,80),e.stroke(),e.beginPath(),e.arc(128,215,40,Math.PI*1.2,Math.PI*1.8),e.stroke()):(e.beginPath(),e.arc(128,150,50,.15*Math.PI,.85*Math.PI),e.stroke()),n.pelo){e.lineWidth=8;for(let t=0;t<5;t++)e.beginPath(),e.moveTo(90+t*19,40),e.quadraticCurveTo(80+t*19,15,100+t*19,4),e.stroke()}if(n.pest){e.lineWidth=6;for(let t of[88,168])for(let i of[-14,0,14])e.beginPath(),e.moveTo(t+i,92),e.lineTo(t+i*1.4,76),e.stroke()}}),of={},pA=(n,e,t={})=>{let i=new ie,s=new D(new nt(.3,24,18),new _e({color:e,roughness:.25,metalness:.05,emissive:e,emissiveIntensity:.12}));s.scale.set(1,1.18,1),s.castShadow=!0,i.add(s);let o=new D(new jt(.05,.08,10),T(e));o.position.y=-.38,o.rotation.x=Math.PI,i.add(o),t.hilo!==!1&&i.add(_(.008,.9,.008,T("#EDE7DA"),0,-.85,0,!1));let r=JSON.stringify(t),a=Ce(of[r]||(of[r]=fA(t)),.42,.42);if(a.position.set(0,.02,.3),a.renderOrder=3,a.castShadow=!1,i.add(a),a.visible=!!t.cara,i.userData.cara=a,t.gorro){let l=new D(new jt(.13,.32,16),new _e({map:mA(t.gorro),roughness:.6}));l.position.set(.05,.48,0),l.rotation.z=-.15,i.add(l);let c=new D(new nt(.04,10,8),T("#F2C14E"));c.position.set(.09,.65,0),i.add(c)}return n.add(i),i},mA=n=>fe(128,128,e=>{e.fillStyle=n,e.fillRect(0,0,128,128),e.fillStyle="#FBF7EC";for(let t=0;t<6;t++)e.fillRect(0,t*24,128,10)});var gA=(n,e,t=0,i=2.2,s=.06)=>{n.position.y=i+Math.sin(e*1.6+t*1.7)*s,n.rotation.z=Math.sin(e*1.1+t)*.08},pl=(n,e,t,i=5,s=2.3,o=1)=>{let r=ye(o),a=[];for(let l=0;l<i;l++){let c=pA(n,sf[(l+o)%sf.length]);c.position.set(e+(r()-.5)*.9,s+r()*.5,t+(r()-.5)*.4),a.push([c,c.position.y])}return l=>a.forEach(([c,h],d)=>gA(c,l,d+o,h,.05))};var Av=(()=>{let n=[];for(let e of[-1,1])for(let t of[0,1])for(let i=0;i<5;i++)n.push([e*(2.9+t*.75),-2+i*.8,e*-Math.PI/2]);return n})();var EA=(n,e,t,i=2)=>{n.add(_(i,.08,.5,T("#A87A52"),e,.5,t)),n.add(_(i,.5,.08,T("#A87A52"),e,.8,t-.24));for(let s of[-1,1])n.add(_(.08,.5,.45,T("#3A3A44"),e+s*(i/2-.15),.25,t))};var Tl=n=>(e,t)=>{f0(e),n&&n(e,t)};var gf=(n,e=6,t="#8AC8F2")=>{let i=[];for(let s=0;s<e;s++){let o=ze(t,.12,0);n.add(o),i.push(o)}return(s,o,r=1)=>i.forEach((a,l)=>{let c=(s*.9+l/e)%1;a.position.set(o[0]+Math.sin(l*2.3)*o[3],o[1]-c*.7,o[2]+.1),a.material.opacity=r*(1-c)})};var h0=(n,e,t)=>{n.add(_(.12,3,.12,T("#4A4A54",{metalness:.5}),e,1.5,t)),n.add(_(1.3,.9,.06,T("#F4F0E4"),e,3.05,t+.1)),n.add(_(.5,.36,.07,T("#C9361F"),e,2.85,t+.11));let i=new D(new en(.23,.02,8,24),T("#E0602A"));i.rotation.x=Math.PI/2,i.position.set(e,2.68,t+.38),n.add(i)};var rf=(n,e,t=-.1,i=-.05,s=.12)=>{let o=Gn(e);n.position.set(o.x+t,o.y+i,o.z+s)};re.tiendaIn=(n,e)=>{n.background=new oe("#07060E");let t=e.col||"#C8602E",i=new D(new ue(3.4,4.4),T("#3A3448",{roughness:1}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);let s=T(t,{roughness:.9,side:wt,emissive:t,emissiveIntensity:e.glow??.12});s.depthWrite=!1;for(let l of[-1,1]){let c=_(.03,2.58,4.4,s,l*.82,1,0);c.rotation.z=l*.675,n.add(c)}let o=new hr;o.moveTo(-1.65,0),o.lineTo(1.65,0),o.lineTo(0,2.05),o.lineTo(-1.65,0);let r=new D(new ka(o),s);r.position.z=-2.2,n.add(r);let a=_(.02,1.9,.01,T("#3A2A22"),0,.95,-2.18);n.add(a),n.add(new ge("#FFC890","#2A2440",e.dim?.25:.55))};var yA=(n,e,t,i,s={})=>{let o=Ce(vt([e],{bg:"#FBF7EC",fg:"#2A2A34",size:90,w:700,h:300,...s}),t,t*300/700);return o.position.set(...i),o.renderOrder=5,n.add(o),o};var Is=(n,e,t=1)=>n.pose({armL:[14+Math.sin(e*40)*4*t,8],armR:[14+Math.cos(e*38)*4*t,8],legL:[Math.sin(e*45)*5*t,0],legR:[Math.cos(e*43)*5*t,0]}),AA=(n,e)=>n.pose({armL:[12,8],armR:[150+Math.sin(e*12)*8,125]}),os=(n,e)=>n.pose({armL:[40,60],armR:[40,60],bob:Math.abs(Math.sin(e*12))*.04,head:Math.sin(e*12)*5});var vA=(n,e,t)=>{let i=t.map(([o,,r,a=1.6,,l=60])=>pf(n,o,a,r,l)),s=t.map(([,o])=>typeof o=="number"?o:j(e,o));return(o,r)=>i.forEach((a,l)=>kt(a,o,s[l],t[l][4]??(l+1<s.length?s[l+1]-.1:1e9),r))};var TA=(n={})=>xs({outfit:"azul",glow:0,s:.72,...n});var Ef={amanecer:{exposure:1.02,bloom:.38,vig:.5},dia:{exposure:1,bloom:.32,vig:.45},tarde:{exposure:1,bloom:.45,vig:.55},tormenta:{exposure:.95,bloom:.35,vig:.65},noche:{exposure:1.05,bloom:.55,vig:.62}},yf={W:[[0,1.8,8.5],[0,1.25,0],[0,1.7,7.6],[0,1.2,0]],M:[[0,1.4,5],[0,1.1,0],[0,1.4,4.5],[0,1.1,0]],C:[[0,1.45,3.3],[0,1.25,0],[0,1.45,2.9],[0,1.28,0]]};var SA=n=>n.ambo&&n.ambo.mode||(n.amb==="barco"&&n.ambo&&n.ambo.storm?"tormenta":n.ambo&&n.ambo.night?"noche":"dia"),MA=(n,e,t,i,s=2.2)=>{let o={y:bn,w:Qy,p:u0,r:(l,c,h,d)=>bn(l,c,h,d,g0),b:(l,c,h,d)=>bn(l,c,h,d,tA)},r=t.map(([l,,c="y",h=i,d=s])=>o[c](n,l,d,h)),a=t.map(([,l])=>typeof l=="number"?l:j(e,l));return(l,c)=>r.forEach((h,d)=>{let u=t[d][5],p=typeof u=="number"&&u!==1?u:u||d+1>=a.length?99:a[d+1]-.15;kt(h,l,a[d],p,c)})},Af=(n,e,t)=>({amb:n.amb||"playa",ambo:n.ambo||{},fov:n.fov||32,atores:n.A||[],look:{...Ef[SA(n)],...n.look||{}},lookFn:n.lookFn,extra:(i,s,o)=>{let r=n.L?MA(i,e,n.L,n.lp||[0,2.25,0],n.lw||1.6):null,a=n.H?vA(i,e,n.H):null,l=n.P?uA(i,e,n.P):null,c=n.x?n.x(i,o,s):null;return{update:(h,d,u)=>{n.shake&&jy(u,n.shake(h),h),r&&r(h,u),a&&a(h,u),l&&l(h,u),c&&c(h,u,d)}}},c:n.cam||n.c||yf.M,k:n.k??1,range:n.range,blur:n.blur}),te=(n,e)=>Xy(n,(t,i)=>Af(e(t,i),i,t));var Bi=(n,e,t)=>Yy(n,e,t.map(i=>(s,o)=>Af(i(s,o),o,s)));var Ls=(n,e={})=>xs({outfit:["laranja","azul","verde","hero","terno","rosa"][n%6],hair:["afro",null,"bob",null,"afro",null][n%6],hairc:"#1A1410",glow:0,tint:"#E8D2B8",s:.9,...e});var _A=(n,e,t,i={})=>{let s=i.pose;return n({x:e,z:t,y:-.55,...i,pose:(o,r)=>{f0(o),s&&s(o,r)}})};var bA=(n,e,t,i=3.2,s=1.7)=>{let o=bn(n,["CAP\xCDTULO "+e],1.3,[0,s+.45,i],{bg:"#2A2A34",fg:"#F2C14E"}),r=u0(n,[t],Math.max(2.2,t.length*.11),[0,s,i],{size:76});return(a,l)=>{kt(o,a,.05,1e9,l),kt(r,a,.35,1e9,l)}},Bo=(n,e,t,i,s={},o,r)=>te(n,()=>({amb:i,ambo:s,cam:o||[[-1.4,2,9.5],[0,1.6,3.4],[1.4,1.9,8.8],[0,1.6,3.4]],blur:10,look:{vig:.72},x:(a,l,c)=>{let h=bA(a,e,t,3.4),d=r?r(a):null;return(u,p,g)=>{h(u,p),d&&d(u,p)}}}));var wA=(n,e,t)=>{let i=Ce(hA(),e,e*420/900);return i.position.set(...t),i.renderOrder=5,n.add(i),i};var Uo={amb:"cuartoYo",ambo:{night:!0},look:{bloom:.3}};var Di=-1.7,Hi=-.3,vf=(n={})=>_A(vl,Di,Hi,{y:.2,eyes:[[0,"look"]],...n}),Tf=(n=0,e=4,t=1.45)=>[[Di+.35+n,t+.15,Hi+e],[Di+n,t,Hi],[Di+.2+n,t+.12,Hi+e-.35],[Di+n,t,Hi]];var Sf=n=>{f0(n),n.pose({armL:[8,6],armR:[80,70]})};var Io=(n,e)=>n.pose({armL:[160+Math.sin(e*9)*10,40],armR:[160+Math.cos(e*9)*10,40],bob:Math.abs(Math.sin(e*9))*.02});var RA=n=>n.pose({armL:[12,8],armR:[140,140],head:-6}),d0=n=>(e,t)=>e.pose({armL:[12,8],armR:[t<n?60:t<n+.3?170:40,t<n?80:20],lean:t>n&&t<n+.3?-6:0}),Mf=(n,e,t={})=>{let i=new ie;i.add(_(.1,.18,.015,T("#1A1A24",{metalness:.4}),0,0,0,!1));let s=new D(new ue(.085,.16),new Ye({color:t.col||"#CFE2FF",toneMapped:!1}));s.position.z=.009,i.add(s),n.add(i);let o=new We("#9FC0FF",1.6,2.4,1.6);return n.add(o),(r,a=0,l=1)=>{let c=Gn(e);i.visible=l>.5,i.position.set(c.x+Math.sin(r*70)*a*.012,c.y+.07,c.z+.07),i.rotation.x=-.35,o.intensity=1.6*l,o.position.set(c.x,c.y+.2,c.z+.4)}},CA=(n,e,t=-Math.PI/2)=>{let i=new ie;i.add(_(.12,.22,.02,T("#1A1A24",{metalness:.4}),0,0,0,!1));let s=new D(new ue(.1,.2),new Ye({color:"#CFE2FF",toneMapped:!1}));s.position.z=.011,i.add(s),i.position.set(...e),i.rotation.x=t,n.add(i);let o=new We("#9FC0FF",0,2.6,1.6);return o.position.set(e[0],e[1]+.35,e[2]),n.add(o),{g:i,s,l:o,set:(r,a,l=0)=>{s.visible=a>.5,o.intensity=2.2*a,i.position.x=e[0]+Math.sin(r*80)*.015*l,i.rotation.z=Math.sin(r*70)*.08*l}}},FA=(n,e={},t,i,s={})=>({...Uo,A:[],cam:[[0,1.86,3.55],[0,1.84,1],[0,1.86,3.4],[0,1.84,1]],look:{vig:.7,bloom:.22},...s,L:s.L?s.L.map(o=>{let r=o.slice();return(r[4]||0)>.8&&(r[4]=.8),r}):void 0,x:o=>{let r=rA(o,[0,1.6,1],.6,n,{hora:"23:47",name:"MI CRUSH \u2665",...e}),a=ze("#9AC8FF",2,.22);a.position.set(0,1.6,.9),o.add(a);let l=i?i(o):null;return(c,h)=>{r.userData.upd(c,t?t(c):{}),r.position.y=1.6+Math.sin(c*2)*.01,l&&l(c,h)}}}),_f=[-.8,2.15,1],ml=[.8,2.15,1];var PA=(n,e,t,i,s={})=>bn(n,[e],t,i,{bg:"#10131F",fg:"#7FD0FF",size:90,...s});var E0=(n,e,t,i=1.5,s="#4A86C7")=>{let o=_(i,.22,1.3,T(s,{roughness:.9}),e,.92,t);return n.add(o),o},xA=(n,e)=>fe(900,360,t=>{t.fillStyle="#FBF7EC",t.beginPath(),t.roundRect(0,0,900,360,30),t.fill(),t.fillStyle="#43C4B4",t.beginPath(),t.arc(90,90,50,0,7),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(90,80,32,0,7),t.fill(),t.fillStyle="#2A2A34",t.textAlign="left",t.font="800 44px Inter",t.fillText("T\xFA",170,80),t.font="700 48px Inter",t.fillText(n,60,220),t.fillStyle="#8A90A0",t.font="600 36px Inter",t.fillText(e,60,300)});var wr=(n,e,t,i)=>{let s=Do(n,t);return s.position.set(...e),(o,r,a=0)=>{kt(s,o,a,1e9,r),s.scale.multiplyScalar(Ho(o,i))}},bf=(n,e,t=()=>1)=>{let i=gf(n,4,"#DFF4FF");return s=>{let o=new x;e.head.getWorldPosition(o),i(s,[o.x+.2,o.y+.12,o.z+.05,.02],t(s))}};re.gim=(n,e={})=>{n.background=new oe("#0C0A1E"),n.fog=new Ae("#140E2C",.03);let t=Ln(30,30,"#A8743E");n.add(t);let i=new D(new za(1.75,1.83,48),new Ye({color:"#F4F0E4",transparent:!0,opacity:.55}));i.rotation.x=-Math.PI/2,i.position.set(0,.012,0),n.add(i);let s=_(.08,.005,30,new Ye({color:"#F4F0E4",transparent:!0,opacity:.45}),0,.012,0,!1);s.rotation.y=Math.PI/2,n.add(s);let o=T("#2E3A6A",{roughness:.9});n.add(_(30,8,.3,o,0,4,-6.2));for(let g of[-1,1])n.add(_(.3,8,30,o,g*9.5,4,0));n.add(_(30,1.1,.32,T("#C9361F"),0,.55,-6.05));for(let g of[-1,1])h0(n,g*5.6,-6);u0(n,["FIESTA DE FIN DE CURSO"],5.4,[0,4.6,-6]),e.globos!==!1&&(pl(n,-3.6,-5.4,6,2.9,1),pl(n,3.6,-5.4,6,2.9,3),pl(n,-7.5,-3.5,5,2.6,5),pl(n,7.5,-3.5,5,2.6,2));let r=new ie;r.add(_(1.8,.95,.7,T("#1A1A24",{metalness:.3}),0,.47,0)),r.add(_(1.8,.04,.7,T("#3A3A48"),0,.96,0));let a=yt(1.6,.18,"#5AC8FF",1.4);a.position.set(0,.7,.36),r.add(a);for(let g of[-1,1])r.add(_(.55,1.3,.5,T("#14141A"),g*1.3,.65,0));r.position.set(3.4,0,-2.6),n.add(r);let l=new _e({color:"#E8ECF4",metalness:.95,roughness:.18,emissive:"#5A5A7A",emissiveIntensity:.35,flatShading:!0}),c=new D(new Na(.42,2),l);c.position.set(0,4.6,-.6),n.add(c),n.add(_(.02,2.5,.02,T("#888"),0,6.1,-.6,!1)),n.userData.bola=c;let h=ye(5),d=[],u=["#FF5A9A","#5AC8FF","#F2C14E","#B48AE8","#FFFFFF"];for(let g=0;g<46;g++){let E=ze(u[g%5],.16+h()*.14,.8),m=h();m<.55?E.position.set((h()-.5)*17,.8+h()*6,-6):E.position.set((m<.78?-1:1)*9.3,.8+h()*6,-5+h()*8),E.userData.p=h()*6,n.add(E),d.push(E)}if(n.userData.dots=d,e.gente!==!1){let g=[],E=ye(12);for(let m=0;m<3;m++)for(let f=0;f<18;f++){let A=-7.5+f*.88+m%2*.4+(E()-.5)*.2;Math.abs(A-3.4)<1.6&&m===0||g.push([A,-3.4-m*.8,0])}for(let m of[-1,1])for(let f=0;f<2;f++)for(let A=0;A<6;A++)g.push([m*(4.6+f*.9+A%2*.3),-2.2+A*1,0]);gr(n,g,{h:1.55,tint:e.oscuro?"#2A2A40":"#C8C0E8",raised:e.raised??.25,jump:e.salta??.05})}if(e.oscuro){n.add(new ge("#2A3060","#0A0A14",.22)),l.emissiveIntensity=.05;return}n.add(new ge("#9A8AE8","#2A1A3A",.75));for(let[g,E]of[[-5,"#FF5A9A"],[5,"#5AC8FF"],[0,"#B48AE8"]]){let m=new We(E,10,14,1.4);m.position.set(g,4.5,-2.5),n.add(m)}let p=new _n("#FFE8D0",e.foco?18:40,22,.9,.6,1.2);if(p.position.set(0,9,5),p.target.position.set(0,0,-1),p.castShadow=!0,n.add(p,p.target),e.foco){let g=e.focoX??0,E=e.focoZ??.2,m=new _n("#FFF6E0",90,14,.22,.4,1.1);m.position.set(g,8,E+3),m.target.position.set(g,0,E),m.castShadow=!0,n.add(m,m.target);let f=new D(new rn(1.25,40),new Ye({color:"#FFF6E0",transparent:!0,opacity:.28,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(g,.015,E),n.add(f),n.userData.foco=[m,f]}};re.bano=(n,e={})=>{n.background=new oe("#C8D8DC"),n.fog=new Ae("#C8D8DC",.04),n.add(Dn(14,14,"#DDE6EA","#C8D2D8",12));let t=fe(512,512,a=>{a.fillStyle="#CFE6E4",a.fillRect(0,0,512,512),a.strokeStyle="#A8C4C2",a.lineWidth=4;for(let l=0;l<=8;l++)a.beginPath(),a.moveTo(l*64,0),a.lineTo(l*64,512),a.moveTo(0,l*64),a.lineTo(512,l*64),a.stroke()});t.wrapS=t.wrapT=Jt,t.repeat.set(4,1.5);let i=new D(new ue(14,5),new _e({map:t,roughness:.5}));i.position.set(0,2.5,-1.4),i.receiveShadow=!0,n.add(i),n.add(_(1.4,1.95,.06,T("#8A9098",{metalness:.6}),0,1.72,-1.36));let s=new D(new ue(1.28,1.82),new _e({color:"#B8D2E0",metalness:.9,roughness:.08,emissive:"#5A7A8A",emissiveIntensity:.35}));s.position.set(0,1.72,-1.32),n.add(s),n.add(_(1.1,.16,.55,T("#F4F6F8",{roughness:.3}),0,.86,-1.1)),n.add(_(.3,.78,.3,T("#E8ECEE"),0,.39,-1.2));let o=_(.05,.2,.05,T("#B8BCC4",{metalness:.8}),0,1.02,-1.28);n.add(o);for(let a of[-1,1])for(let l=0;l<2;l++)n.add(_(.06,2.1,1.2,T("#6AA8C8"),a*(2+l*1.3),1.05,-.7));let r=yt(2.4,.14,"#F4FAFF",1.6);r.position.set(0,3.2,-1.3),n.add(r),n.add(new ge("#F4FAFF","#8A9AA0",1.1)),n.add(ke("#F4FAFF",1.6,[2,6,5],8,30))};re.pasilloI=(n,e={})=>{n.background=new oe("#2A2438"),n.fog=new Ae("#3A3048",.05),n.add(Dn(8,60,"#B8B0A0","#A89F8E",30));let t=T("#D8CFB8",{roughness:.9});for(let c of[-1,1])n.add(_(.3,4,60,t,c*2.6,2,-20));n.add(_(6,.3,60,T("#C8C0AA"),0,4,-20));let i=["#4A86C7","#36AEA2","#E8667F","#F2C14E","#7F6BC4"];for(let c=0;c<26;c++)for(let h of[-1,1]){let d=2-c*.62,u=i[(c+(h>0?2:0))%5];n.add(_(.42,1.9,.58,T(u,{roughness:.5,metalness:.2}),h*2.22,.95,d));for(let p=0;p<3;p++)n.add(_(.01,.02,.3,T("#1A1A24"),h*2,1.55+p*.06,d,!1))}for(let c=0;c<7;c++){let h=yt(1,.6,"#FFF0D8",1.3);h.rotation.x=Math.PI/2,h.position.set(0,3.84,1-c*4),n.add(h)}let s=new ie;s.add(_(2.4,2.8,.2,T("#6A3AB8"),0,1.4,0));let o=yt(2,2.4,"#FFB2E0",1.6);o.position.set(0,1.35,.12),s.add(o);let r=Tr(["GIMNASIO"],1.6,{bg:"#F2C14E",fg:"#2A2A34"});r.position.set(0,3.2,.12),s.add(r),s.position.set(0,0,-16),n.add(s);let a=new We("#FF8AD0",6,10,1.4);a.position.set(0,2,-15),n.add(a),n.add(new ge("#FFF0D8","#6A5A48",.9));let l=new We("#FFF0D8",9,12,1.4);l.position.set(0,3.5,1),n.add(l)};re.estudio=(n,e={})=>{n.background=new oe("#E8E4DC"),n.fog=new Ae("#E8E4DC",.035),n.add(Ln(20,20,"#C89A62")),n.add(_(20,5,.3,T("#F4F0E8"),0,2.5,-3.6));let t=new D(new ue(9,2.2),new _e({color:"#C8DCE8",metalness:.85,roughness:.1,emissive:"#7A8A9A",emissiveIntensity:.3}));t.position.set(0,1.5,-3.44),n.add(t),n.add(_(9,.05,.05,T("#B8BCC4",{metalness:.8}),0,1.05,-3.2));let i=Tr(["UNIVERSIDAD DE OXFORD \xB7 2015"],3.6,{bg:"#2F5A9A",fg:"#FFFFFF"});i.position.set(0,3.25,-3.4),n.add(i),n.add(new ge("#FFFFFF","#B8A890",1.05)),n.add(ke("#FFF4E0",2,[-5,8,6],10,40))};var IA=(n,e,t,i="14")=>{let s=new ie,o=T("#4A5060",{metalness:.6,roughness:.4}),r=new _e({color:"#BFE0F0",transparent:!0,opacity:.28,roughness:.05,metalness:.3});s.add(_(2.8,.08,1.2,o,0,2.35,-.1));for(let u of[-1,1])s.add(_(.08,2.35,.08,o,u*1.35,1.17,-.6));let a=new D(new ue(2.6,1.9),r);a.position.set(0,1.25,-.62),s.add(a);let l=new D(new ue(1,1.9),r);l.rotation.y=Math.PI/2,l.position.set(-1.35,1.25,-.15),s.add(l),s.add(_(1.8,.06,.4,T("#8E6242"),.2,.5,-.4));for(let u of[-1,1])s.add(_(.06,.5,.3,o,.2+u*.8,.25,-.4));let c=yt(.9,1.4,"#F2A8C8",.9);c.position.set(.9,1.3,-.6),s.add(c);let h=_(.06,2.8,.06,o,1.6,1.4,.3);s.add(h);let d=Ce(vt(["BUS "+i],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:420,h:150}),.55,.2);return d.position.set(1.6,2.6,.34),s.add(d),s.position.set(e,0,t),n.add(s),s},LA=(n,e,t)=>{let i=new ie;i.add(_(1.7,2.1,1.2,T("#2E7D6A",{roughness:.6}),0,1.05,0)),i.add(_(1.9,.1,1.5,T("#C9361F"),0,2.2,.15));let s=yt(1.2,.7,"#FFE9B8",1.2);s.position.set(0,1.35,.61),i.add(s);let o=ye(3);for(let a=0;a<8;a++)i.add(_(.22,.3,.02,T(["#F2C14E","#E8667F","#4A86C7","#5FB04A"][a%4]),-.7+a%4*.46,.55+Math.floor(a/4)*.36,.62,!1));let r=Ce(vt(["QUIOSCO"],{bg:"#FBF7EC",fg:"#2E7D6A",size:90,w:520,h:150}),.9,.26);return r.position.set(0,2.42,.75),i.add(r),i.position.set(e,0,t),n.add(i),i};re.parada=(n,e={})=>{re.barrio(n,{dusk:!e.dia,...e}),IA(n,e.enfrente?.4:-1,-.85,e.enfrente?"27":"14"),e.enfrente||LA(n,3.6,-.9);let t=Tr(["INSTITUTO"],2.4,{bg:"#2F5A9A",fg:"#FFFFFF"});t.position.set(-4.5,3.6,-2.2),n.add(t);for(let s of[-6,6]){let o=new ie;o.add(_(.08,3.6,.08,T("#3A3E48",{metalness:.6}),0,1.8,0));let r=ze("#FFE2A8",.7,.9);r.position.y=3.6,o.add(r),o.position.set(s,0,.9),n.add(o)}let i=new We("#FFD9A0",6,8,1.4);i.position.set(-1,2.6,.4),n.add(i)};re.patio=(n,e={})=>{n.background=new oe("#9FC8E8"),n.fog=new Ae("#CFE0EE",.02),it(n,-100,400,200,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),n.add(Dn(40,40,"#C8BCA8","#B8AC98",20)),n.add(_(30,6,.4,T("#E8D2B0"),0,3,-5.5));for(let i=0;i<9;i++)for(let s=0;s<2;s++){let o=yt(1.2,.9,"#BFE0F0",.4);o.position.set(-8+i*2,2.2+s*2,-5.28),n.add(o)}let t=Tr(["INSTITUTO"],2.6,{bg:"#2F5A9A",fg:"#FFFFFF"});t.position.set(0,5.3,-5.25),n.add(t),h0(n,-5.5,-5.1),h0(n,5.5,-5.1);for(let i of[-8,8])St(n,i,-3.5,1.2,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(i));n.add(new ge("#E9EEFF","#6A5A4A",1.05)),n.add(ke("#FFF0D8",2.6,[-10,14,10],14,50))};var Rr=(n={})=>df({outfit:"hero",glow:.1,eyes:[[0,"look"]],...n}),Cr=(n={})=>Jy({outfit:"amarelo",eyes:[[0,"look"]],...n});var El=n=>n.pose({armL:[6,4],armR:[6,4]});var DA=(n,e,t,i=1)=>{let s=new ie;s.add(_(.3*i,.3*i,.3*i,T("#C9361F"),0,.15*i,0)),s.add(_(.08*i,.3*i,.08*i,T("#6A4224"),0,.4*i,0)),[[.55,.6,.55],[.45,.55,.95],[.32,.45,1.3]].forEach(([l,c,h])=>{let d=new D(new jt(l*i,c*i,14),T("#2E7D4A",{roughness:.8}));d.position.y=h*i,d.castShadow=!0,s.add(d)});let o=Ce(sl("\u2605","#F2C14E",160),.3*i,.24*i);o.position.y=1.62*i,s.add(o);let r=[],a=ye(3);for(let l=0;l<16;l++){let c=a()*6.28,h=.45+a()*1,d=(1.4-h)*.42,u=ze(["#FF5A5A","#F2C14E","#5AC8FF","#FFFFFF"][l%4],.12*i,.9);u.position.set(Math.cos(c)*d*i,h*i,Math.sin(c)*d*i+.05),s.add(u),r.push(u)}return s.position.set(e,0,t),n.add(s),s.userData.L=r,s},l0=(n,e,t,i,s,o="#F2C14E",r=.18)=>{for(let l=0;l<=26;l++){let c=l/26,h=ze(l%2?o:"#E8344A",.14,.85);h.position.set(e+(t-e)*c,i-Math.sin(c*Math.PI)*r,s),n.add(h)}},HA=()=>fe(256,256,n=>{n.clearRect(0,0,256,256),n.strokeStyle="#FFFFFF",n.lineWidth=14,n.lineCap="round";for(let e=0;e<6;e++)n.save(),n.translate(128,128),n.rotate(e*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-100),n.moveTo(0,-60),n.lineTo(-25,-85),n.moveTo(0,-60),n.lineTo(25,-85),n.stroke(),n.restore()});re.aulaN=(n,e={})=>{re.aula(n,e),l0(n,-2.2,2.2,3.25,-3.3),l0(n,-6,-2.4,3.5,-3.3,"#5FB04A"),l0(n,2.4,6,3.5,-3.3,"#5FB04A"),DA(n,-3,-2.6,1.1);let t=HA();for(let[s,o]of[[3.2,2.8],[3.9,2.2],[4.5,2.9],[-4.2,2.4],[-4.8,1.9]]){let r=Ce(t,.5,.5);r.position.set(s,o,-3.4),r.castShadow=!1,n.add(r)}let i=Ce(vt(["\xA1FELICES FIESTAS!"],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:900,h:150}),2.4,.4);i.position.set(0,3.7,-3.35),n.add(i),eA(n,[0,2.6,1],4,8)};re.patioN=(n,e={})=>{if(re.patio(n,e),e.otono){let t=ye(7);for(let i=0;i<60;i++){let s=_(.12,.01,.08,T(["#E8843E","#C9361F","#F2C14E"][i%3]),(t()-.5)*12,.012,(t()-.5)*6,!1);s.rotation.y=t()*3,n.add(s)}EA(n,.3,-.6,2)}if(e.nieve){let t=_(40,.03,40,T("#F4F6FA",{roughness:.9}),0,.015,0);t.receiveShadow=!0,n.add(t),n.background=new oe("#B8C8DC"),n.fog=new Ae("#D8E2EE",.05)}};var Ds=(n={})=>({amb:"estudio",fov:32,look:Ef.dia,...n});var BA=(n,e,t,i=1)=>{n.beginPath(),n.moveTo(e-150*i,t),n.lineTo(e-150*i,t-120*i),n.lineTo(e-170*i,t-120*i),n.lineTo(e-60*i,t-210*i),n.lineTo(e-20*i,t-180*i),n.lineTo(e-20*i,t-250*i),n.lineTo(e+10*i,t-250*i),n.lineTo(e+10*i,t-160*i),n.lineTo(e+50*i,t-190*i),n.lineTo(e+170*i,t-110*i),n.lineTo(e+150*i,t-110*i),n.lineTo(e+150*i,t),n.closePath(),n.fill()},af=(n,e,t,i=1)=>{n.beginPath(),n.arc(e,t-150*i,26*i,0,7),n.fill(),n.beginPath(),n.moveTo(e-40*i,t),n.lineTo(e-22*i,t-125*i),n.lineTo(e+22*i,t-125*i),n.lineTo(e+40*i,t),n.fill(),n.beginPath(),n.moveTo(e-26*i,t-150*i),n.lineTo(e-34*i,t-95*i),n.lineTo(e-16*i,t-120*i),n.fill(),n.beginPath(),n.moveTo(e+26*i,t-150*i),n.lineTo(e+34*i,t-95*i),n.lineTo(e+16*i,t-120*i),n.fill(),n.beginPath(),n.arc(e+46*i,t-80*i,14*i,0,7),n.fill(),n.fillRect(e+36*i,t-68*i,20*i,30*i)},UA=(n,e,t=0)=>{if(n.save(),e==="off"){n.fillStyle="#050507",n.fillRect(0,0,1024,576),n.restore();return}if(e==="menu"){n.fillStyle="#111116",n.fillRect(0,0,1024,576),n.fillStyle="#fff",n.font="900 46px Inter",n.textAlign="left",n.fillText("\xBFQU\xC9 VEMOS?",50,70);let o=[["#E8667F","ROMANCE"],["#F2C14E","COMEDIA"],["#43C4B4","ANIMACI\xD3N"],["#9A6AE8","AVENTURA"],["#8A1A1A","TERROR"],["#4A86C7","CIENCIA"],["#FF8A3A","DEPORTES"],["#7BC86A","NATURALEZA"]],r=Math.floor(t*1.6)%8;o.forEach(([a,l],c)=>{let h=50+c%4*240,d=120+Math.floor(c/4)*220;n.fillStyle=a,n.beginPath(),n.roundRect(h,d,215,190,16),n.fill(),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(h,d+140,215,50),n.fillStyle="#fff",n.font="800 30px Inter",n.fillText(l,h+14,d+177),c===r&&(n.strokeStyle="#fff",n.lineWidth=8,n.beginPath(),n.roundRect(h-4,d-4,223,198,18),n.stroke())}),n.restore();return}if(e==="terror"){n.fillStyle="#0A0608",n.fillRect(0,0,1024,576);let o=n.createRadialGradient(512,260,20,512,260,420);o.addColorStop(0,"#5A0A10"),o.addColorStop(1,"#0A0608"),n.fillStyle=o,n.fillRect(0,0,1024,576),n.fillStyle="#E8E0D0",n.font="900 120px Fraunces",n.textAlign="center",n.fillText("EL S\xD3TANO",512,300),n.fillStyle="#C9361F",n.font="800 36px Inter",n.fillText("UNA PELI DE TERROR",512,380),n.fillStyle="#fff",n.beginPath(),n.roundRect(392,430,240,70,14),n.fill(),n.fillStyle="#111",n.font="900 38px Inter",n.fillText("\u25B6  VER",512,478),n.restore();return}if(e==="casa"||e==="nina"){let o=n.createLinearGradient(0,0,0,576);o.addColorStop(0,"#120A26"),o.addColorStop(1,"#3A1E4A"),n.fillStyle=o,n.fillRect(0,0,1024,576),n.fillStyle="#F2EED8",n.beginPath(),n.arc(800,120,56,0,7),n.fill(),n.fillStyle="#120A26",n.beginPath(),n.arc(780,110,50,0,7),n.fill(),n.fillStyle="#0A0612",n.beginPath(),n.moveTo(0,470),n.quadraticCurveTo(512,380,1024,470),n.lineTo(1024,576),n.lineTo(0,576),n.fill(),BA(n,512,430,1.1);let r=.6+.4*Math.abs(Math.sin(t*7)*Math.sin(t*3.1));n.fillStyle=`rgba(255,200,110,${r})`,n.fillRect(470,300,40,50),n.fillRect(560,310,34,44),e==="nina"&&(n.fillStyle="#050308",af(n,300,540,1.1)),n.restore();return}if(e==="sotano"){n.fillStyle="#070508",n.fillRect(0,0,1024,576);let o=Math.sin(t*2)*60,r=n.createRadialGradient(512+o,120,10,512+o,260,360);r.addColorStop(0,"rgba(255,230,170,.55)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,1024,576),n.fillStyle="#2A2026";for(let a=0;a<7;a++)n.fillRect(360+a*18,200+a*50,300-a*36,22);n.fillStyle="#1A1216",n.fillRect(470,40,84,150),n.fillStyle="#F2E0B0",n.beginPath(),n.arc(512+o,70,10,0,7),n.fill(),n.strokeStyle="#555",n.lineWidth=3,n.beginPath(),n.moveTo(512,0),n.lineTo(512+o,60),n.stroke(),n.fillStyle="#050308",af(n,512,576,.9),n.restore();return}if(e==="susto"){n.fillStyle=Math.floor(t*14)%2?"#8A0A10":"#C9361F",n.fillRect(0,0,1024,576);let o=1+Math.min(.25,t*.4);n.translate(512,300),n.scale(o,o),n.fillStyle="#F2EEE8",n.beginPath(),n.ellipse(0,0,190,240,0,0,7),n.fill(),n.fillStyle="#0A0608",n.beginPath(),n.ellipse(-70,-40,44,62,-.2,0,7),n.fill(),n.beginPath(),n.ellipse(70,-40,44,62,.2,0,7),n.fill(),n.beginPath(),n.ellipse(0,110,54,84,0,0,7),n.fill(),n.restore();return}if(e==="puerta"){n.fillStyle="#0A0710",n.fillRect(0,0,1024,576),n.fillStyle="#3A2A22",n.fillRect(380,80,260,470),n.fillStyle="#1A120E";let o=Math.max(0,Math.sin(t*1.2))*90;n.fillRect(380,80,o,470),n.fillStyle="#C8A040",n.beginPath(),n.arc(610,330,12,0,7),n.fill(),n.restore();return}if(e==="creditos"){n.fillStyle="#050507",n.fillRect(0,0,1024,576),n.fillStyle="#E8E0D0",n.textAlign="center",n.font="900 110px Fraunces",n.fillText("FIN",512,200-t*30),n.font="600 30px Inter",n.fillStyle="#9A98A8",["DIRECTORA ............ A. P\xC9REZ","GUION ............ M. L\xD3PEZ","M\xDASICA ............ J. RUIZ","LA NI\xD1A ............ S. GIL","EL MU\xD1ECO ............ \xC9L MISMO"].forEach((o,r)=>n.fillText(o,512,320+r*50-t*30)),n.restore();return}n.restore()},OA=(n,e,t=2,i="casa",s={})=>{let o=new ie,r=t*576/1024;o.add(_(t+.12,r+.12,.08,T("#141418",{metalness:.3}),0,0,-.05,!1));let a=document.createElement("canvas");a.width=1024,a.height=576;let l=a.getContext("2d"),c=new zn(a);c.colorSpace=zt;let h=new D(new ue(t,r),new Ye({map:c,toneMapped:!1}));o.add(h),o.position.set(...e),n.add(o);let d="";return o.userData.upd=(u,p=i)=>{let g=p+Math.round(u*12);g!==d&&(d=g,UA(l,p,u),c.needsUpdate=!0)},o.userData.upd(0),o},pe=.3,rs=-.2,y0=(n,e=3.6,t="#3A5A9A")=>{let i=new ie,s=T(t,{roughness:.9});i.add(_(e,.45,.95,s,0,.4,0)),i.add(_(e,.75,.22,s,0,.82,-.42));for(let r of[-1,1])i.add(_(.24,.6,.95,s,r*(e/2+.1),.55,0));let o=T("#4A6AAA",{roughness:.9});for(let r=0;r<3;r++)i.add(_(e/3-.06,.1,.8,o,(r-1)*e/3,.67,.05));return i.children.forEach(r=>r.castShadow=!0),i.position.set(0,0,pe),n.add(i),i},A0=(n,e=1)=>{let t=new ie,i=new D(new tt(.22*e,.15*e,.2*e,20,1,!0),new _e({color:"#D8282A",side:wt,roughness:.6}));t.add(i);for(let r=0;r<4;r++){let a=_(.03*e,.2*e,.01,T("#FBF7EC"),Math.sin(r*1.57)*.19*e,0,Math.cos(r*1.57)*.19*e+.005,!1);a.rotation.y=r*1.57,t.add(a)}let s=T("#FFF4D8",{roughness:.9}),o=ye(9);for(let r=0;r<26;r++){let a=new D(new nt(.035*e,6,5),s),l=o()*6.28,c=o()*.17*e;a.position.set(Math.cos(l)*c,.1*e+o()*.06*e,Math.sin(l)*c),t.add(a)}return n.add(t),t},NA=(n,e,t=22)=>{let i=T("#FFF4D8",{roughness:.9}),s=ye(3),o=[];for(let r=0;r<t;r++){let a=new D(new nt(.035,6,5),i);a.visible=!1,n.add(a),o.push([a,(s()-.5)*3.2,1.6+s()*1.6,(s()-.2)*1.4])}return(r,a)=>o.forEach(([l,c,h,d])=>{let u=r-a;if(l.visible=u>0,u<=0)return;let p=Math.min(u,1.2),g=e[1]+h*p-4.9*p*p;l.position.set(e[0]+c*p,Math.max(.03,g),e[2]+d*p)})},wf=(n,e="#9FB8FF",t=3.2)=>{let i=new We(e,t,7,1.6);return i.position.set(0,1.3,2.6),n.add(i),(s,o=1,r)=>{i.intensity=o*(t+Math.sin(s*5)*.5+Math.sin(s*13)*.3),r&&i.color.set(r)}},Rf=(n,e=.12)=>n.traverse(t=>{t.isLight&&(t.intensity*=e)}),me=(n={})=>({amb:"sala",ambo:{wall:"#4A3E6A",night:!0},fov:32,look:{exposure:.98,bloom:.3,vig:.62,...n.dark?{exposure:.62,bloom:.2,vig:.8}:{}},...n,x:(e,t,i)=>{if(y0(e),n.dark){Rf(e,.1);let a=new We("#5A6AC8",1.4,8,1.6);a.position.set(1.5,2.5,2.2),e.add(a)}let s=n.bol===!1?null:A0(e);s&&s.position.set(n.bolX??0,.72,pe+.1);let o=n.tv==="off"||n.dark?null:wf(e),r=n.x?n.x(e,t,i,s):null;return(a,l,c)=>{if(o){let h=typeof n.tv=="function"?n.tv(a):[1];o(a,h[0],h[1])}r&&r(a,l,c)}}}),Yt=(n={})=>Rr({x:-1.25,y:rs,z:pe,...n,pose:Tl(n.pose)}),tn=(n={})=>Cr({x:1.25,y:rs,z:pe,...n,pose:Tl(n.pose)}),as=[[0,1.6,5.4],[0,1.15,pe],[0,1.55,4.9],[0,1.15,pe]],rt=(n=0,e=3.2)=>[[n,1.56,pe+e],[n,1.3,pe],[n,1.53,pe+e-.35],[n,1.3,pe]],mn=(n,e=2.4)=>[[n+(n<0?.15:-.15),1.55,pe+e],[n,1.4,pe],[n,1.53,pe+e-.3],[n,1.4,pe]],J=(n=0,e=2.05)=>[n,e,pe+.05],ls=(n,e={})=>({amb:"gris",fov:30,look:{exposure:1,bloom:.25,vig:.7},...e,cam:e.cam||[[0,1.5,3.3],[0,1.5,0],[0,1.5,3],[0,1.5,0]],x:(t,i,s)=>{t.background=new oe("#08080C"),t.fog=null;let o=OA(t,[0,1.5,0],2.6,typeof n=="function"?n(0):n),r=e.x?e.x(t,i,s):null;return(a,l,c)=>{o.userData.upd(a,typeof n=="function"?n(a):n),r&&r(a,l,c)}}}),v0=n=>n.pose({armL:[8,6],armR:[40,-30]});var Fr=(n,e)=>n.pose({armL:[60,-50],armR:[60,-60],lean:-8,head:-6,bob:Math.abs(Math.sin(e*10))*.01}),Sl=n=>n.pose({armL:[120,130],armR:[120,130],head:6}),zA=(n,e)=>n.pose({armL:[128,140],armR:[110,120],head:4+Math.sin(e*3)*2}),Ml=(n,e,t="#E8667F")=>{let i=new D(new nt(.28,20,14),T(t,{roughness:.9}));return i.scale.set(1.2,1,.45),i.castShadow=!0,n.add(i),(s=1,o=0)=>{i.visible=s>.5;let r=new x;e.head.getWorldPosition(r),i.position.set(r.x,r.y-.12+o,r.z+.28)}},Oo=(n={})=>m0(0,{eyes:[[0,"look"]],...n}),No=(n={})=>TA({eyes:[[0,"look"]],...n}),Hs=(n,e=2.9,t=-1.2)=>{let i=new ie;return i.add(_(1.1,2.3,.12,T("#2A2230"),0,1.15,0)),i.add(_(1,2.2,.06,T("#110E16"),0,1.1,.05,!1)),i.position.set(e,0,t),n.add(i),i};var T0=(n,e,t={})=>FA(n,{hora:t.hora||"22:00",name:"MI CRUSH \u2665",...t.base||{}},e,t.extra,t),yl=n=>-Math.sin(Math.min(1,Math.max(0,(1-n)/30))*Math.PI)*1.6,Cf=(n={})=>m0(3,{eyes:[[0,"happy"]],...n}),kA=n=>{let e=Ce(fe(300,400,t=>{t.fillStyle="#FBF7EC",t.fillRect(0,0,300,400),t.strokeStyle="#9AA8C8",t.lineWidth=4;for(let i=90;i<400;i+=40)t.beginPath(),t.moveTo(20,i),t.lineTo(280,i),t.stroke();t.fillStyle="#2A2A34",t.font="900 34px Inter",t.fillText("ENCUESTA",60,50)}),.26,.35);return e.renderOrder=4,n.add(e),e},ss=(n,e="#5A3420")=>{let t=new ie;t.add(_(.36,.03,.2,T("#C9361F"),0,0,0,!1));let i=_(.3,.04,.16,T(e,{roughness:.4}),0,.03,0,!1);t.add(i);for(let s=0;s<3;s++)for(let o=0;o<2;o++)t.add(_(.085,.012,.065,T(e,{roughness:.3}),-.1+s*.1,.056,-.04+o*.08,!1));return n.add(t),t};var GA=(n,e)=>fe(900,420,t=>{t.fillStyle="rgba(16,19,31,.92)",t.beginPath(),t.roundRect(0,0,900,420,26),t.fill(),n.forEach((i,s)=>{t.strokeStyle=i,t.lineWidth=9,t.beginPath();for(let o=0;o<=860;o+=4){let r=o/860,a=e?0:s*1.7,l=210+(s-.5)*(e?22:120)+Math.sin(r*22+a)*46*Math.sin(r*3+a*.5+1.2);o===0?t.moveTo(20+o,l):t.lineTo(20+o,l)}t.stroke()})}),lf=(n,e,t,i)=>{let s=Ce(GA(["#E8667F","#43C4B4"],i),e,e*420/900);return s.position.set(...t),s.renderOrder=5,n.add(s),s},Ff=[[-1.1,1.9,3.4],[-1.45,1.05,-1],[-1.15,1.85,3.1],[-1.45,1.05,-1]],S0="\xBFMa\xF1ana vienes a mi casa a ver una peli? Mis padres tambi\xE9n est\xE1n, tranqui. \u{1F37F}",Pf=n=>{let e=new ie;return e.add(_(.06,.2,.025,T("#22222A",{roughness:.5}),0,0,0,!1)),e.add(_(.02,.02,.01,T("#E8447A"),0,.06,.014,!1)),n.add(e),e},zo=n=>{y0(n),A0(n).position.set(0,.72,pe+.1)};te(0,(n,e)=>({...Uo,A:[p0(vl,{x:-1,z:-1,y:.82,eyes:[[0,"look"]]})],cam:Ff,look:{vig:.7,bloom:.3},L:[[["VIERNES"],.05,"y",[-1.45,1.78,-1],.9],[["MIRANDO EL TECHO"],"techo","w",[-1.45,1.78,-1],1.3,1]],x:t=>{E0(t,-1.2,-.95,1.3);let i=PA(t,"22:00",.55,[-.6,1.55,-1]);return(s,o)=>kt(i,s,j(e,"diez")-.1,1e9,o)}}));te(1,(n,e)=>({...Uo,A:[p0(vl,{x:-1,z:-1,y:.82,eyes:[[0,"look"],[.4,"wide"]]})],cam:[[-.2,1.25,1.2],[-.45,.93,-.35],[-.25,1.15,1],[-.45,.93,-.35]],look:{vig:.72},x:t=>{E0(t,-1.2,-.95,1.3);let i=CA(t,[-.45,.95,-.35]),s=bn(t,["BZZZ"],.45,[-.45,1.25,-.35]);return(o,r)=>{i.set(o,1,Math.sin(o*9)>0?1:0),kt(s,o,.1,1e9,r),s.position.x=-.45+Math.sin(o*60)*.01}}}));te(2,(n,e)=>({...Uo,A:[vf({eyes:[[0,"wide"],[j(e,"crush"),"heart"]],pose:Sf})],cam:Tf(),L:[[["ES TU CRUSH"],.05,"p",[Di,2.32,Hi],1.1,1]],x:(t,i)=>{let s=Mf(t,i[0]),o=pn(i[0]);return r=>{s(r),o(.55)}}}));te(3,(n,e)=>T0([["l",S0,.05]],null,{L:[[["\xA1\xBFA SU CASA?!"],"casa","r",_f,.9],[["UNA PELI"],"peli","y",ml,.75,1]]}));te(4,(n,e)=>({...Uo,A:[vf({eyes:[[0,"wide"],[j(e,"veinte"),"heart"]],pose:Sf})],cam:Tf(),L:[[["\xD7 1"],.05,"w",[Di,2.25,Hi],.9],[["\xD7 2"],"otra","w",[Di,2.25,Hi],.9],[["\xD7 20"],"veinte","r",[Di,2.25,Hi],1,1]],x:(t,i)=>{let s=Mf(t,i[0]);return o=>s(o)}}));te(5,(n,e)=>{let t=j(e,"borras"),i=j(e,"borras",t+.2),s=j(e,"borras",i+.2);return T0([["l",S0,0],["r","Vale",j(e,"vale")-.1],["r","\xA1S\xED, claro!",j(e,"si")-.1],["r","Bueno, vale, si quieres",j(e,"bueno")-.1]],o=>({strike:[o>t?"Vale":"",o>i?"\xA1S\xED, claro!":"",o>s?"Bueno, vale, si quieres":""]}),{L:[[["BORRAR"],t,"r",ml,.6],[["BORRAR"],i,"r",ml,.6],[["BORRAR OTRA VEZ"],s,"r",ml,.8,1]]})});te(6,(n,e)=>T0([["l",S0,0],["r","Vale \u{1F44D}",j(e,"vale")-.1]],null,{L:[[["AL FINAL\u2026"],.05,"w",_f,.7,1]]}));te(7,(n,e)=>({...Uo,A:[p0(vl,{x:-1,z:-1,y:.82,eyes:[[0,"wide"],[j(e,"error"),"sad"]]})],cam:Ff,look:{vig:.72,bloom:.3},P:[[["\xBFEL PULGAR?"],"pulgar",[-.9,1.85,-1],1.1],[["\xBFHA SIDO UN ERROR?"],"error",[-.9,1.85,-1],1.5]],x:t=>{E0(t,-1.2,-.95,1.3);let i=mf(t,[-1.95,1.55,-1],.6,s=>{let o=1320+Math.floor(s/n*300);return`${String(Math.floor(o/60)%24).padStart(2,"0")}:${String(o%60).padStart(2,"0")}`},{w:520,h:200,size:110});return(s,o)=>{i.userData.upd(s),Yn(i,o)}}}));Bi(8,["cuarenta"],[(n,e)=>me({A:[Yt({eyes:[[0,"look"]]}),tn({eyes:[[0,"look"]]})],cam:as,L:[[["AL D\xCDA SIGUIENTE"],.05,"b",J(0,2.3),1.6],[["TU CRUSH: AQU\xCD"],"lado","p",J(1.25),1.3],[["T\xDA: ALL\xCD"],"otro","y",J(-1.25),.9],[["PALOMITAS EN MEDIO"],"palomitas","w",J(0,1.75),1.6,1]]}),(n,e)=>ls("menu",{L:[[["40 MINUTOS ELIGIENDO"],.05,"y",[0,2.05,.1],2,1]],x:t=>{let i=mf(t,[.95,.95,.1],.7,s=>`${Math.round(40*Rt(0,n,s))} MIN`,{w:520,h:200,size:110});return s=>i.userData.upd(s)}})]);te(9,(n,e)=>{let t=j(e,"miedo");return me({A:[Yt({eyes:[[0,"look"],[t,"wide"]]}),tn({eyes:[[0,"look"],[t,"smug"]],pose:Vt})],cam:rt(.4,4.2),H:[[["\xBFY SI PONEMOS","UNA DE MIEDO?"],"ponemos",[.85,1.85,pe+.1],1.4]]})});Bi(10,["miedo","corazon","intenso","final"],[(n,e)=>ls("terror",{L:[[["EN LOS PR\xD3XIMOS MINUTOS\u2026"],.05,"w",[0,2.05,.1],2.2,1]]}),(n,e)=>({amb:"puente",fov:34,A:[Ls(0,{x:0,z:-2,s:1,eyes:[[0,"wide"]],move:t=>[Math.sin(t*1.8)*.06,yl(-2-t*.4),-2-t*.4],pose:(t,i)=>{Is(t,i,1.2),t.root.rotation.z=Math.sin(i*2)*.05}})],cam:[[2.2,.8,3],[0,0,-5],[1.4,1.3,2.2],[0,.1,-5.5]],L:[[["\xBFEL MIEDO HACE QUE","ALGUIEN TE GUSTE M\xC1S?"],.05,"p",[0,1.9,-3],2.4,1]]}),(n,e)=>me({A:[Yt({x:-.45,eyes:[[0,"wide"]]}),tn({x:.45,eyes:[[0,"look"]]})],cam:rt(-.2,2.9),L:[[["\xBFQU\xC9 LE PASA A TU CORAZ\xD3N?"],.05,"r",J(0,2),2.2,1]],x:(t,i)=>{let s=wr(t,[-.45,1.25,pe+.3],.3,150);return(o,r)=>s(o,r,.2)}}),(n,e)=>({amb:"gris",fov:32,A:[si(1,{x:-.55,z:0,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[12,8],armR:[100,60]})}),si(0,{x:.55,z:0,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[100,60],armR:[12,8]})})],cam:yf.M,L:[[["TODO ES M\xC1S INTENSO"],.05,"y",[0,2.15,0],2],[["ACOMPA\xD1ADO"],"acompanado","p",[0,2.15,0],1.4,1]],x:(t,i)=>{let s=i.map(()=>ss(t));return o=>i.forEach((r,a)=>{let l=Gn(r);s[a].position.set(l.x,l.y+.05,l.z+.1)})}}),(n,e)=>me({A:[tn({eyes:[[0,"smug"]]})],cam:mn(1.25,2.3),L:[[["Y AL FINAL\u2026"],.05,"w",J(1.25,1.95),1.1],[["\xBFPOR QU\xC9 ELIGI\xD3 ESA PELI?"],"eligio","p",J(1.25,1.95),1.9,1]]})]);te(11,(n,e)=>{let t=j(e,"suscribete"),i=j(e,"porque");return me({A:[Yt({eyes:[[0,"happy"],[i,"small"]],pose:(s,o)=>o>t&&o<i?gl(s,o):s.pose()}),tn({eyes:[[0,"happy"],[i,"smug"]],pose:(s,o)=>o>t&&o<i?gl(s,o+1):s.pose()})],cam:as,L:[[["NO SALDR\xC1 COMO LO PLANEASTE"],"porque","p",J(0,2.2),2.6,1]],x:s=>{let o=o0(1.4);return s.add(o),o.position.set(0,2.2,pe+.2),(r,a)=>kt(o,r,t-.1,i-.1,a)}})});te(12,(n,e)=>ls("terror",{cam:[[0,1.5,3.6],[0,1.5,0],[0,1.5,2.6],[0,1.5,0]],L:[[["\u25B6 VAMOS ALL\xC1"],.05,"y",[0,2,.1],1.5,1]]}));Bo(13,1,"EL SOF\xC1","sala",{wall:"#4A3E6A",night:!0},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]],n=>{zo(n)});te(14,(n,e)=>{let t=j(e,"pared");return me({A:[Yt({eyes:[[0,"flat"]]}),tn({eyes:[[0,"flat"]]})],cam:as,L:[[["ENORME"],.05,"y",J(0,2.3),1],[["EN LAS DOS PUNTAS"],"puntas","w",J(0,2.3),1.7],[["UNA PARED INVISIBLE"],t,"b",J(0,2.3),1.9,1]],x:i=>{let s=new D(new ue(.05,1.6),new Ye({color:"#8AC8FF",transparent:!0,opacity:0,toneMapped:!1})),o=new D(new vn(.04,1.5,1),new Ye({color:"#8AC8FF",transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}));return o.position.set(0,1.25,pe+.1),i.add(o),r=>{o.material.opacity=.28*Rt(t,t+.5,r)*(.8+.2*Math.sin(r*6))}}})});te(15,(n,e)=>me({A:[Yt({eyes:[[0,"look"]]}),tn({eyes:[[0,"look"]]}),Oo({x:2,z:1.2,move:t=>[Lt(3.4,2,Rt(0,1.2,t)),0,1.2],pose:(t,i)=>i<1.2?t.walk(i*2):Vt(t,i)})],cam:[[.8,1.65,6.4],[.8,1.2,.6],[.8,1.6,5.9],[.8,1.2,.6]],L:[[["SU MADRE"],.05,"w",[2,2.4,1.2],1.1,j(e,"quereis")-.2]],H:[[["\xBFQUER\xC9IS ALGO","DE BEBER?"],"quereis",[1.7,2.3,1.3],1.4]]}));te(16,(n,e)=>me({A:[Yt({eyes:[[0,"wide"]],pose:Vt}),tn({eyes:[[0,"wide"]],pose:Vt}),Oo({x:2,z:1.2})],cam:[[.6,1.65,6.2],[.6,1.2,.6],[.6,1.6,5.7],[.6,1.2,.6]],H:[[["NO, GRACIAS"],.05,[-1.25,2,pe+.1],1.1,1e9],[["NO, GRACIAS"],.05,[1.25,2,pe+.1],1.1,1e9]],L:[[["A LA VEZ"],"vez","y",[0,2.45,pe],.9,1]]}));te(17,(n,e)=>{let t=j(e,"va");return me({A:[Oo({x:2.3,z:1.5,eyes:[[0,"smug"]],move:i=>[Lt(2.3,4.2,Rt(t,t+1.4,i)),0,1.5],pose:(i,s)=>s>t?i.walk(s*2):i.pose({armL:[60,70],armR:[60,70],head:6})})],cam:[[2.3,1.75,4.2],[2.3,1.5,1.5],[2.3,1.72,3.9],[2.3,1.5,1.5]],L:[[["UNA SONRISA MUY RARA"],.05,"p",[2.3,2.45,1.5],1.8,t]],x:i=>{let s=bn(i,["\xAC \u203F \xAC"],.55,[2.95,2,1.6],{bg:"#FBF7EC",fg:"#2A2A34",size:90,w:320});return(o,r)=>kt(s,o,.4,t,r)}})});te(18,(n,e)=>{let t=j(e,"ti");return me({A:[Yt({eyes:[[0,"look"],[t,"wide"]]}),tn({eyes:[[0,"look"],[j(e,"este"),"wide"]]}),No({x:2.6,z:-1,eyes:[[0,"look"],[t,"smug"]],move:i=>[Lt(3.4,2.6,Rt(0,.8,i)),0,-1],pose:i=>i.pose({lean:-10})})],cam:[[.9,1.55,5.2],[.9,1.1,-.3],[.9,1.52,4.7],[.9,1.1,-.3]],L:[[["SU HERMANO PEQUE\xD1O"],.05,"b",[2.6,1.9,-.9],1.7,j(e,"este")-.2]],H:[[["\xBFESTE ES EL QUE\u2026?"],"este",[2.4,1.75,-.8],1.6]],x:i=>{Hs(i,2.9,-1.4)}})});te(19,(n,e)=>{let t=j(e,"cojin")-.3;return me({A:[Yt({eyes:[[0,"wide"]]}),tn({eyes:[[0,"angry"]],pose:d0(t)}),No({x:2.6,z:-1,eyes:[[0,"smug"],[t+.4,"wide"]],move:i=>[Lt(2.6,3.6,Rt(t+.45,t+.9,i)),0,-1]})],cam:[[.9,1.55,5.2],[.9,1.1,-.3],[.9,1.52,4.7],[.9,1.1,-.3]],H:[[["\xA1FUERA!"],.05,[1.25,2.05,pe+.1],1]],x:(i,s)=>{Hs(i,2.9,-1.4);let o=c0();return i.add(o),r=>{let a=Rs((r-t)/.5,0,1),l=Gn(s[1]);o.visible=r>t-.3&&a<1,o.position.set(Lt(l.x,2.7,a),Lt(l.y,1.3,a)+Math.sin(a*Math.PI)*.5,Lt(l.z,-.9,a)),o.rotation.z=r*6}}})});te(20,(n,e)=>{let t=j(e,"pero");return me({A:[Yt({eyes:[[0,"shut"],[t,"wide"]],pose:i=>i.pose({head:10})})],cam:mn(-1.25),L:[[["NO HAS O\xCDDO NADA"],.05,"w",J(-1.25,1.78),1.3],[["LO HAS O\xCDDO TODO"],t,"r",J(-1.25,1.78),1.3,1]]})});te(21,(n,e)=>me({A:[Yt({eyes:[[0,"small"]],pose:RA})],cam:mn(-1.25,2),P:[[["\xBFEL QUE\u2026 QU\xC9?"],.05,[-.85,1.62,pe+.2],1]]}));Bi(22,["empieza"],[(n,e)=>me({A:[Yt({x:-1.25,eyes:[[0,"look"]]}),tn({eyes:[[0,"look"]],pose:t=>t.pose({armL:[8,6],armR:[85,10]})})],cam:mn(1.25,2.6),L:[[["\u25B6 PLAY"],.05,"y",J(1.25,1.8),.8,1]],x:(t,i)=>{let s=Pf(t);return()=>{let o=Gn(i[1]);s.position.set(o.x,o.y+.05,o.z+.1),s.rotation.x=-.6}}}),(n,e)=>{let t=j(e,"nina"),i=j(e,"musica");return ls(s=>s<t-.1?"casa":"nina",{L:[[["UNA CASA VIEJA"],"casa","w",[0,2.05,.1],1.5],[["UNA NI\xD1A CON UN MU\xD1ECO"],t,"w",[0,2.05,.1],2.1],[["M\xDASICA DE MAL ROLLO"],i,"r",[0,2.05,.1],1.9,1]],x:s=>{let o=uf(s,5);return(r,a)=>o(r,new x(.6,1,.2),a,r>i)}})}]);te(23,(n,e)=>me({A:[Yt({eyes:[[0,"small"]]})],cam:mn(-1.25),L:[[["UN PROBLEMA"],.3,"r",J(-1.25,1.78),1.1,1]]}));te(24,(n,e)=>me({A:[Yt({eyes:[[0,"sad"],[j(e,"palomitas"),"look"],[j(e,"acercarte"),"wide"]],pose:t=>t.pose({armL:[45,40],armR:[45,40]})}),tn({eyes:[[0,"look"]]})],cam:as,L:[[["HAMBRE"],.05,"y",J(-1.25),.9],[["GRRR"],.9,"w",[-1.25,1.1,pe+.5],.6,j(e,"palomitas")-.1],[["PALOMITAS: EN MEDIO"],"palomitas","w",J(0,1.75),1.7],[["TIENES QUE ACERCARTE"],"acercarte","p",J(0,2.3),2,1]]}));te(25,(n,e)=>{let t=j(e,"coges");return me({A:[Yt({eyes:[[0,"look"]],move:i=>[Lt(-1.25,-.45,Rt(.1,t-.2,i)),rs,pe],pose:(i,s)=>s>t?v0(i):i.pose()}),tn({eyes:[[0,"look"]]})],cam:rt(.3,4),L:[[["TE ACERCAS UN POCO"],.05,"w",J(-.5),1.6],[["UNA PALOMITA"],t,"y",J(-.5),1.2,1]]})});te(26,(n,e)=>me({A:[Yt({x:-.45,eyes:[[0,"small"]],pose:v0})],cam:mn(-.45,2.2),L:[[["TE QUEDAS AH\xCD"],.05,"w",J(-.45,1.75),1.1,1]],x:(t,i)=>{let s=pn(i[0]);return()=>s(.5)}}));te(27,(n,e)=>{let t=j(e,"pero");return me({A:[Yt({x:-.45,eyes:[[0,"look"]],pose:v0}),tn({x:.45,eyes:[[0,"look"],[t,"smug"]]})],cam:rt(0,3),L:[[["NO DICE NADA"],.05,"w",J(.45,1.82),1.1],[["TAMPOCO SE APARTA"],t,"p",J(0,1.82),1.6,1]],x:(i,s)=>{let o=pn(s[1]);return r=>o(Rt(t,t+.5,r)*.5)}})});Bo(28,2,"EL SUSTO","sala",{wall:"#4A3E6A",night:!0},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]],n=>{zo(n)});te(29,(n,e)=>ls("sotano",{L:[[["MINUTO 20"],.05,"y",[0,2.05,.1],1.1],[["EL S\xD3TANO"],"sotano","w",[0,2.05,.1],1.2],[["TODO OSCURO"],"oscuro","b",[0,2.05,.1],1.3],[["SILENCIO TOTAL"],"silencio","w",[0,2.05,.1],1.5,1]],look:{exposure:.9,vig:.8,bloom:.2}}));te(30,(n,e)=>{let t=j(e,"pum");return ls(i=>i<t-.05?"sotano":"susto",{shake:i=>i>t&&i<t+.5?.06:0,L:[[["\xA1PUM!"],t,"r",[0,2,.3],1,1]]})});te(31,(n,e)=>{let t=j(e,"grita"),i=j(e,"agarra");return me({tv:()=>[1.6,"#FF5A5A"],A:[Yt({x:-.45,eyes:[[0,"wide"]]}),tn({x:.45,eyes:[[0,"wide"]],move:s=>[s<i?.45:.3,rs+(s<t+.4?Math.max(0,Math.sin(Rs(s/.5,0,1)*Math.PI))*.25:0),pe],pose:(s,o)=>o>i?Fr(s,o):Io(s,o)})],cam:rt(0,3),shake:s=>s<.4?.03:0,L:[[["\xA1SALTO!"],.05,"y",J(.45,1.88),.9],[["TE AGARRA EL BRAZO"],i,"p",J(0,1.88),1.7,1]],H:[[["\xA1AAAAH!"],t,[.9,1.85,pe+.2],.9,i-.1]]})});te(32,(n,e)=>{let t=j(e,"pelo");return me({A:[Yt({x:-.45,eyes:[[0,"wide"],[t,"flat"]]}),tn({x:.3,eyes:[[0,"wide"]],pose:Fr})],cam:rt(0,3.4),bol:!1,L:[[["\xA1PALOMITAS VOLANDO!"],.05,"y",J(0,1.95),1.8],[["MEDIO BOL EN EL SUELO"],"suelo","w",J(0,1.95),1.9],[["UNA EN TU PELO"],t,"p",J(-.3,1.95),1.4,1]],x:(i,s)=>{let o=A0(i);o.position.set(0,.72,pe+.1);let r=NA(i,[0,.9,pe+.1],26),a=[],l=ye(8),c=T("#FFF4D8",{roughness:.9});for(let d=0;d<18;d++){let u=new D(new nt(.035,6,5),c);u.position.set((l()-.5)*2.4,.03,pe+.7+l()*1.2),i.add(u),a.push(u)}let h=new D(new nt(.05,8,6),c);return s[0].head.add(h),h.position.set(.05,.42,.1),d=>{r(d,.05),a.forEach(u=>u.visible=d>j(e,"suelo")-.3),h.visible=d>t-.1,o.rotation.z=d<.6?Math.sin(d*30)*.2:.3}}})});te(33,(n,e)=>{let t=j(e,"tu"),i=j(e,"pero");return me({A:[Yt({x:-.45,eyes:[[0,"look"],[t,"happy"]],pose:(s,o)=>o>t&&o<i?os(s,o):s.pose()}),tn({x:.3,eyes:[[0,"happy"]],pose:(s,o)=>o<i?os(s,o):Fr(s,o)})],cam:rt(0,2.9),L:[[["JAJAJA"],.05,"y",J(0,1.85),.9,i],[["NADIE SUELTA EL BRAZO"],i,"p",J(0,1.85),1.8,1]],x:(s,o)=>{let r=pn(o[0]),a=pn(o[1]);return l=>{let c=Rt(i,i+.5,l)*.55;r(c),a(c)}}})});te(34,(n,e)=>Ds({A:[Ps(1,{x:0,z:.2,eyes:[[0,"happy"]],pose:Vt})],cam:[[0,1.6,4.4],[0,1.35,.2],[0,1.58,4],[0,1.35,.2]],L:[[["LA CIENCIA"],.05,"b",[0,2.35,.2],1.2],[["ALGO MUY CURIOSO"],"curioso","y",[0,2.35,.2],1.6,1]]}));var Al=(n={})=>xs({outfit:"jaleco",glasses:!0,glow:0,eyes:[[0,"look"]],...n});Bi(35,["puente"],[(n,e)=>Ds({A:[Al({x:-.55,z:.2,hair:"afro",hairc:"#3A2A1A",pose:Vt}),Al({x:.55,z:.2,tint:"#E8D2B8",eyes:[[0,"happy"]]})],cam:[[0,1.6,4.6],[0,1.3,.2],[0,1.58,4.2],[0,1.3,.2]],L:[[["CANAD\xC1"],"canada","r",[0,2,.3],1],[["DUTTON"],"dutton","w",[-.55,2.25,.3],1],[["ARON"],"aron","w",[.55,2.25,.3],.8,1e9],[["UN EXPERIMENTO"],"experimento","y",[0,2,.3],1.5,1]]}),(n,e)=>({amb:"puente",fov:34,A:[Ls(0,{x:0,z:-2,s:1,eyes:[[0,"wide"]],move:t=>[Math.sin(t*1.8)*.06,yl(-2-t*.45),-2-t*.45],pose:(t,i)=>{Is(t,i,1.3),t.root.rotation.z=Math.sin(i*2)*.05}})],cam:[[2.4,.8,3.2],[0,0,-5],[1.4,1.5,2.2],[0,.1,-6]],L:[[["PUENTE COLGANTE"],.05,"r",[0,1.9,-3],1.8],[["ESTRECHO"],"estrecho","w",[0,1.9,-3],1.2],[["SE MOV\xCDA"],"movia","y",[0,1.9,-3],1.1],[["70 METROS"],"setenta","r",[0,1.9,-3],1.2,1]]})]);te(36,(n,e)=>{let t=j(e,"encuesta"),i=j(e,"numero"),s=yl(-3);return{amb:"puente",fov:32,A:[Cf({x:.4,z:-3,y:s,pose:(o,r)=>o.pose({armL:[r>i?80:60,r>i?10:70],armR:[12,8]})}),Ls(0,{x:-.4,z:-3.1,s:1,eyes:[[0,"wide"],[i+.4,"heart"]],move:o=>{let r=Lt(-6,-3.1,Rt(0,2.2,o));return[-.4+Math.sin(o*2)*.03,yl(r),r]},pose:(o,r)=>r<2.2?o.walk(r*1.2,.5):o.pose()})],c:[[.3,s+1.55,2],[0,s+1.15,-3],[.3,s+1.5,1.5],[0,s+1.15,-3]],L:[[["EN MITAD DEL PUENTE"],.05,"w",[0,s+1.95,-3],1.6],[["UNA CHICA"],"chica","p",[0,s+1.95,-3],1],[["UNA ENCUESTA"],t,"y",[0,s+1.95,-3],1.3],[["SU TEL\xC9FONO"],i,"r",[0,s+1.95,-3],1.3,1]],x:(o,r)=>{let a=kA(o),l=yA(o,"\u260E 555-0174",.6,[0,0,0],{bg:"#FBF7EC"});return(c,h)=>{rf(a,r[0],-.05,.1,.1),a.visible=c>t-.3&&c<i,Yn(a,h),rf(l,r[0],-.15,.05,.12),kt(l,c,i,1e9),Yn(l,h)}}}});te(37,(n,e)=>({amb:"puente",ambo:{tipo:"bajo"},A:[Ls(1,{x:-.2,z:-1.2,s:1,eyes:[[0,"flat"]],move:t=>[-.2,.5,Lt(-5,-1.5,t/n)],pose:(t,i)=>t.walk(i)})],c:[[1.4,2.2,4.4],[0,1.2,-2.4],[1.1,2.1,3.9],[0,1.2,-2.2]],L:[[["PUENTE BAJITO"],"bajito","w",[0,2.45,-2.5],1.4],[["FIRME"],"firme","b",[0,2.45,-2.5],.8],[["SIN NADA DE MIEDO"],"miedo","y",[0,2.45,-2.5],1.7,1]]}));te(38,(n,e)=>({amb:"gris",fov:30,cam:[[0,1.5,3.6],[0,1.5,0],[0,1.5,3.2],[0,1.5,0]],L:[[["\xBFEL RESULTADO?"],.05,"y",[0,1.5,0],1.8,1]]}));te(39,(n,e)=>{let t=j(e,"llamaron");return{amb:"gris",look:{bloom:.12},cam:[[0,1.4,4.4],[0,1.4,0],[0,1.4,4],[0,1.4,0]],x:i=>{let s=nf(i,[[`PUENTE
BAJITO`,.001,"#8A9AB0"],[`PUENTE
DEL MIEDO`,.001,"#C8361F"]],2.4,[0,1.35,0],{title:"\xBFQUI\xC9N LA LLAM\xD3?"}),o=nf(i,[[`PUENTE
BAJITO`,.25,"#8A9AB0"],[`PUENTE
DEL MIEDO`,.95,"#C8361F"]],2.4,[0,1.35,.01],{title:"\xBFQUI\xC9N LA LLAM\xD3?"}),r=bn(i,["MUCHAS M\xC1S VECES"],1.6,[.5,2.3,.1],g0);return(a,l)=>{kt(s,a,.05,t,l),kt(o,a,t,1e9,l),kt(r,a,j(e,"muchas")-.2,1e9,l)}}}});te(40,(n,e)=>{let t=j(e,"corazon"),i=j(e,"respiras"),s=j(e,"cosquilleo"),o=j(e,"parece");return{amb:"gris",A:[Ls(0,{x:-.8,z:0,s:1,eyes:[[0,"wide"],[o,"heart"]],pose:(r,a)=>a>t&&a<o?Is(r,a,1.4):r.pose()})],c:[[0,1.4,4.6],[0,1.25,0],[0,1.4,4.2],[0,1.25,0]],L:[[["CUANDO TIENES MIEDO"],.3,"b",[0,2.3,0],2],[["CORAZ\xD3N A MIL"],t,"r",[0,2.3,0],1.6],[["RESPIRAS R\xC1PIDO"],i,"w",[0,2.3,0],1.6],[["COSQUILLEO"],s,"y",[0,2.3,0],1.3],[["IGUAL QUE CUANDO","ALGUIEN TE GUSTA"],o,"p",[0,2.3,0],2,1]],x:(r,a)=>{let l=wA(r,1.4,[.75,1.3,.1]),c=Do(r,.35),h=cA(r,8);return(d,u)=>{kt(l,d,t-.1,1e9,u);let p=new x;a[0].torso.getWorldPosition(p),c.position.set(p.x,p.y+.05,p.z+.15),c.visible=d>t,c.scale.setScalar(Ho(d,170)),h(d,[p.x,p.y,p.z+.2],u,d>s?1:0)}}}});te(41,(n,e)=>{let t=j(e,"piensa");return{amb:"gris",A:[Ls(0,{x:-.45,z:0,s:1,eyes:[[0,"wide"],[t,"heart"]]}),Cf({x:.45,z:0})],c:[[0,1.45,4.4],[0,1.3,0],[0,1.45,4],[0,1.3,0]],L:[[["EL CEREBRO SE L\xCDA"],.05,"y",[0,2.35,0],1.8,t-.1]],P:[[["ESTO DEBE SER POR","LA PERSONA DE AL LADO"],t,[-.2,2.05,.1],1.9]],x:(i,s)=>{let o=Do(i,.3),r=pn(s[0]);return(a,l)=>{let c=new x;s[0].torso.getWorldPosition(c),o.position.set(c.x,c.y+.05,c.z+.15),o.scale.setScalar(Ho(a,160)),Yn(o,l),r(Rt(t,t+.5,a)*.5)}}}});te(42,(n,e)=>{let t=j(e,"puente");return me({tv:()=>[1.4,"#FF6A6A"],A:[Yt({x:-.45,eyes:[[0,"wide"]],pose:(i,s)=>Is(i,s,.8)}),tn({x:.3,eyes:[[0,"wide"]],pose:Fr})],cam:rt(0,3.1),shake:i=>i>t?.01:0,L:[[["UNA PELI DE MIEDO\u2026"],.05,"r",J(0,1.85),1.6],[["= UN PUENTE COLGANTE","EN TU SAL\xD3N"],t,"p",J(0,1.8),1.9,1]]})});te(43,(n,e)=>me({A:[Yt({x:-.45,eyes:[[0,"look"]]}),tn({x:.3,eyes:[[0,"look"]],pose:Fr})],cam:as,L:[[["NO ES TODO"],"todo","y",J(0,2.3),1.2,1]]}));var Je=(n={})=>Yt({x:-.45,...n}),at=(n={})=>tn({x:.45,...n}),_l=n=>n.pose({armL:[14,8],armR:[14,8],head:-4}),VA=(n,e)=>n>e?{exposure:.5,bloom:.15,vig:.85}:{};var Bs=(n={})=>({amb:"gris",fov:32,look:{exposure:1,bloom:.25,vig:.6},cam:rt(0,3.6),...n,x:(e,t,i)=>{y0(e,2.2,"#5A5A6A");let s=wf(e,"#C8D8FF",2.5),o=n.x?n.x(e,t,i):null;return(r,a,l)=>{s(r,n.tvc?1.4:1,n.tvc),o&&o(r,a,l)}}}),Us=(n={})=>Ls(1,{x:-.5,y:rs,z:pe,s:1,eyes:[[0,"look"]],...n,pose:Tl(n.pose)}),Os=(n={})=>si(2,{x:.5,y:rs,z:pe,eyes:[[0,"look"]],...n,pose:Tl(n.pose)});Bo(44,3,"EL H\xC9ROE","sala",{wall:"#4A3E6A",night:!0},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]],n=>{zo(n)});te(45,(n,e)=>ls("puerta",{L:[[["LA PELI SIGUE"],.05,"w",[0,2.05,.1],1.4],[["CADA VEZ DA M\xC1S MIEDO"],"cada","r",[0,2.05,.1],2.1,1]],look:{exposure:.95,vig:.78,bloom:.2}}));te(46,(n,e)=>me({A:[Je({eyes:[[0,"smug"],[j(e,"pestanear"),"wide"]],pose:_l})],cam:mn(-.45,2.3),L:[[["UN PLAN"],.05,"y",J(-.45,1.78),.9],[["HACERTE EL VALIENTE"],"valiente","w",J(-.45,1.78),1.5],[["SIN PESTA\xD1EAR"],"pestanear","b",J(-.45,1.78),1.2,1]]}));te(47,(n,e)=>me({A:[Je({eyes:[[0,"small"]],pose:_l})],cam:mn(-.45,2.1),L:[[["PERO\u2026"],.05,"r",J(-.45,1.75),.7,1]]}));te(48,(n,e)=>me({tv:()=>[1.4,"#FF6A6A"],A:[Je({eyes:[[0,"wide"]],pose:(t,i)=>Is(t,i,1.2)})],cam:mn(-.45,2.2),L:[[["TE DAN P\xC1NICO"],"panico","r",J(-.45,1.78),1.2,1]],x:(t,i)=>{let s=bf(t,i[0]);return o=>s(o)}}));Bi(49,["miras","cuando"],[(n,e)=>me({A:[Je({eyes:[[0,"wide"]],pose:Sl}),at({eyes:[[0,"look"]]})],cam:rt(0,3),L:[[["EL COJ\xCDN"],.05,"y",J(-.45,1.85),.9,1]],x:(t,i)=>{let s=Ml(t,i[0]);return()=>s(1)}}),(n,e)=>me({A:[Je({eyes:[[0,"wide"]],pose:zA})],cam:mn(-.45,1.9),L:[[["ENTRE LOS DEDOS"],.05,"w",J(-.45,1.7),1.2,1]]}),(n,e)=>{let t=j(e,"cierras"),i=j(e,"rascas");return me({A:[Je({eyes:[[0,"wide"],[t,"shut"]],pose:(s,o)=>o>i-.3?AA(s,o):s.pose()}),at({eyes:[[0,"look"],[i,"smug"]]})],cam:rt(0,3),L:[[["M\xDASICA RARA"],.05,"r",J(0,1.85),1.2],[["OJOS CERRADOS"],t,"w",J(0,1.85),1.3],[['"ME PICA LA FRENTE"'],i,"y",J(0,1.85),1.7,1]],x:s=>{let o=uf(s,5);return(r,a)=>o(r,new x(.2,1.2,pe+.4),a,r<t+.5)}})}]);te(50,(n,e)=>me({A:[Je({eyes:[[0,"wide"]]}),at({eyes:[[0,"smug"]],pose:Vt})],cam:rt(0,3),H:[[["\xBFTIENES MIEDO?"],"tienes",[.6,1.85,pe+.1],1.2]]}));te(51,(n,e)=>me({A:[Je({eyes:[[0,"flat"],[j(e,"concentrado"),"small"]],pose:(t,i)=>{Vt(t,i)}}),at({eyes:[[0,"smug"]]})],cam:rt(0,3),H:[[["\xBFYO? QU\xC9 VA."],.05,[-.6,1.85,pe+.1],1.1],[["ESTOY\u2026 CONCENTRADO."],"estoy",[-.5,1.85,pe+.1],1.4]],x:(t,i)=>{let s=bf(t,i[0]);return o=>s(o)}}));Bi(52,["parejas"],[(n,e)=>Ds({A:[Al({x:-.5,z:.2,pose:Vt}),Al({x:.5,z:.2,hair:"afro",hairc:"#3A2A1A",eyes:[[0,"happy"]]})],cam:[[0,1.6,4.6],[0,1.3,.2],[0,1.58,4.2],[0,1.3,.2]],L:[[["ESTADOS UNIDOS"],"estados","b",[0,2,.3],1.5],[["ZILLMANN"],"zillmann","y",[0,2,.3],1.2,1]]}),(n,e)=>Bs({A:[Us({eyes:[[0,"look"],[j(e,"miedo"),"wide"]]}),Os({eyes:[[0,"look"],[j(e,"miedo"),"wide"]]})],tvc:void 0,L:[[["PAREJAS"],.05,"p",J(0,1.9),1],[["NO SE CONOC\xCDAN"],"conocian","w",J(0,1.9),1.4],[["UNA PELI DE MIEDO"],"miedo","r",J(0,1.9),1.6,1]]})]);te(53,(n,e)=>{let t=j(e,"compinchado"),i=j(e,"tranquilo"),s=j(e,"asustado");return Bs({A:[Us({eyes:[[0,"look"],[t,"smug"],[i,"flat"],[s,"wide"]],pose:(o,r)=>r>s?Io(o,r):r>i?_l(o):o.pose()}),Os({eyes:[[0,"look"]]})],L:[[["HAB\xCDA TRUCO"],.05,"r",J(0,1.9),1.2],[["COMPINCHADO"],t,"y",J(-.5,1.9),1.3],[["TRANQUILO Y VALIENTE"],i,"b",J(-.5,1.9),1.7],[["MUY ASUSTADO"],s,"r",J(-.5,1.9),1.3,1]],x:o=>{let r=bn(o,["\u{1F92B}"],.4,[-.85,1.55,pe+.3],{bg:"#FBF7EC",fg:"#2A2A34",size:90,w:300});return(a,l)=>kt(r,a,t,1e9,l)}})});te(54,(n,e)=>{let t=j(e,"atractivo");return Bs({A:[Us({eyes:[[0,"flat"],[t,"smug"]],pose:_l}),Os({eyes:[[0,"look"],[t,"heart"]]})],L:[[["CONTROLABA EL MIEDO"],"controlaba","b",J(0,1.9),1.8],[["A VECES\u2026 M\xC1S ATRACTIVO"],t-.2,"p",J(0,1.9),2,1]],x:(i,s)=>{let o=pn(s[1]);return r=>o(Rt(t,t+.5,r)*.5)}})});te(55,(n,e)=>{let t=j(e,"temblando");return me({A:[Je({eyes:[[0,"wide"]],pose:(i,s)=>s>t?Sl(i):Is(i,s,1)}),at({eyes:[[0,"smug"]]})],cam:rt(0,3),L:[[["NO EST\xC1S TRANQUILO"],.05,"w",J(0,1.85),1.6],[["TEMBLANDO"],t,"r",J(0,1.85),1.1,1]],x:(i,s)=>{let o=Ml(i,s[0]);return r=>{o(r>t?1:0)}}})});te(56,(n,e)=>{let t=j(e,"luz");return me({tv:i=>[i<t?1:0],lookFn:i=>VA(i,t),A:[Je({eyes:[[0,"look"],[t,"wide"]]}),at({eyes:[[0,"look"],[t,"wide"]]})],cam:as,L:[[["SE VA LA LUZ"],t,"r",J(0,2.3),1.4,1]]})});Bo(57,4,"A OSCURAS","sala",{wall:"#4A3E6A",night:!0},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]],n=>{zo(n),Rf(n,.12)});te(58,(n,e)=>me({dark:1,A:[Je({eyes:[[0,"wide"]]}),at({eyes:[[0,"wide"]]})],cam:rt(0,3.6),L:[[["OSCURIDAD TOTAL"],.05,"b",J(0,1.95),1.6],[["TELE APAGADA"],"tele","w",J(0,1.95),1.4],[["SILENCIO"],"silencio","w",J(0,1.95),1,1]]}));te(59,(n,e)=>{let t=j(e,"tu");return me({dark:1,A:[Je({eyes:[[0,"wide"]],pose:(i,s)=>s>t?Io(i,s):i.pose()}),at({eyes:[[0,"wide"]],pose:Io})],cam:rt(0,3.4),shake:i=>i>t?.02:.008,H:[[["\xA1AAAH!"],.05,[.75,1.75,pe+.1],.8,1e9],[["\xA1AAAAAAAAH!"],t,[-.6,1.8,pe+.15],1.2,1e9,80]]})});te(60,(n,e)=>me({dark:1,A:[Je({eyes:[[0,"wide"],[j(e,"novio"),"flat"]]}),at({eyes:[[0,"wide"]]}),No({x:2.6,z:-1,eyes:[[0,"happy"]],pose:os})],cam:[[.9,1.55,5.2],[.9,1.1,-.3],[.9,1.52,4.7],[.9,1.1,-.3]],L:[[["DESDE EL PASILLO"],.05,"w",[2.4,2.1,-.9],1.5,j(e,"jajaja")-.2]],H:[[["\xA1JAJAJA! \xA1EL NOVIO","GRITA COMO UNA NI\xD1A!"],"jajaja",[2,1.9,-.7],1.9]],x:t=>{Hs(t,2.9,-1.4)}}));te(61,(n,e)=>me({dark:1,A:[Je({eyes:[[0,"wide"]]}),at({eyes:[[0,"angry"]],pose:(t,i)=>t.pose({armL:[30,40],armR:[30,40],bob:Math.abs(Math.sin(i*12))*.02})})],cam:rt(.2,3.2),shake:t=>t<.8?.015:0,H:[[["\xA1NO ES MI NOVIO!"],.05,[.5,1.8,pe+.1],1.5,1e9,70]]}));te(62,(n,e)=>{let t=j(e,"perdon");return me({dark:1,A:[Je({eyes:[[0,"wide"],[t+.3,"heart"]]}),at({eyes:[[0,"sad"]]})],cam:rt(0,2.5),L:[[["M\xC1S BAJITO"],.05,"w",J(0,1.72),1,t-.1]],H:[[["\u2026PERD\xD3N"],t-.05,[.45,1.66,pe+.2],.75,1e9,50]],x:(i,s)=>{let o=pn(s[1]),r=pn(s[0]);return a=>{o(.55),r(Rt(t,t+.5,a)*.5)}}})});te(63,(n,e)=>{let t=j(e,"cerca");return me({dark:1,bol:!1,A:[Je({eyes:[[0,"wide"]],move:i=>[Lt(-.45,-.25,Rt(t-.5,t+.5,i)),rs,pe],pose:El}),at({eyes:[[0,"small"]],move:i=>[Lt(.45,.25,Rt(t-.5,t+.5,i)),rs,pe],pose:El})],cam:rt(0,2.8),L:[[["QUIETOS"],.05,"w",J(0,1.78),.9],[["UNO AL LADO DEL OTRO"],"lado","w",J(0,1.78),1.7],[["MUY CERCA"],t,"p",J(0,1.78),1],[["M\xC1S QUE EN TODA LA NOCHE"],"mas","y",J(0,1.78),1.9,1]]})});te(64,(n,e)=>me({dark:1,bol:!1,A:[Je({x:-.25,eyes:[[0,"wide"]],pose:El}),at({x:.25,eyes:[[0,"small"]]})],cam:mn(-.25,2),L:[[["TE VA A MIL"],"mil","r",J(-.25,1.72),1.1,1]],x:(t,i)=>{let s=wr(t,[-.25,1.15,pe+.35],.26,190);return(o,r)=>s(o,r,.2)}}));te(65,(n,e)=>Ds({A:[Ps(1,{x:0,z:.2,eyes:[[0,"happy"]],pose:Vt})],cam:[[0,1.6,4.4],[0,1.35,.2],[0,1.58,4],[0,1.35,.2]],L:[[["OTRA COSA CURIOSA"],.05,"y",[0,2.35,.2],1.7,1]]}));Bi(66,["pusieron"],[(n,e)=>Ds({A:[Ps(0,{x:-.5,z:.2,eyes:[[0,"happy"]],pose:Vt}),Ps(2,{x:.5,z:.2,eyes:[[0,"look"]]})],cam:[[0,1.6,4.6],[0,1.3,.2],[0,1.58,4.2],[0,1.3,.2]],L:[[["ISRAEL"],"israel","b",[0,2,.3],.9],[["GOLLAND"],"golland","y",[0,2,.3],1.1,1]]}),(n,e)=>Bs({A:[Us({eyes:[[0,"wide"]]}),Os({eyes:[[0,"wide"]]})],L:[[["V\xCDDEOS EMOCIONANTES"],.05,"y",J(0,1.9),1.9],[["SIN HABLAR"],"hablar","w",J(0,1.9),1.1],[["SIN MIRARSE"],"mirarse","w",J(0,1.9),1.2],[["UNO AL LADO DEL OTRO"],"lado","p",J(0,1.9),1.8,1]]})]);te(67,(n,e)=>Bs({A:[Us({eyes:[[0,"wide"]]}),Os({eyes:[[0,"wide"]]})],cam:rt(0,3.8),L:[[["MIDIERON SUS CUERPOS"],.05,"b",J(0,1.95),1.9],[["EL CORAZ\xD3N"],"corazon","r",J(0,1.95),1.1],[["EL SUDOR DE LA PIEL"],"sudor","w",J(0,1.95),1.7,1]],x:(t,i)=>{let s=i.map(()=>{let r=ze("#7FD0FF",.18,.9);return t.add(r),r}),o=i.map(()=>Do(t,.2));return(r,a)=>i.forEach((l,c)=>{let h=Gn(l);s[c].position.set(h.x,h.y,h.z+.05),s[c].material.opacity=.6+.3*Math.sin(r*8+c);let d=new x;l.torso.getWorldPosition(d),o[c].position.set(d.x,d.y+.05,d.z+.15),o[c].visible=r>j(e,"corazon"),o[c].scale.setScalar(Ho(r+c*.37,130)),Yn(o[c],a)})}}));te(68,(n,e)=>{let t=j(e,"sincronizaran"),i=s=>(o,r)=>o.pose({bob:Math.abs(Math.sin(r*4+(r>t?0:s)))*.03,head:Math.sin(r*4+(r>t?0:s))*5});return Bs({A:[Us({eyes:[[0,"wide"]],pose:i(0)}),Os({eyes:[[0,"wide"]],pose:i(1.7)})],cam:rt(0,4.2),L:[[["ALGO INCRE\xCDBLE"],.05,"y",J(0,2.1),1.5],[["SE IBAN PARECIENDO"],"pareciendo","w",J(0,2.1),1.7],[["SINCRONIZADOS"],t,"p",J(0,2.1),1.5],[["AL MISMO RITMO"],"ritmo","b",J(0,2.1),1.5,1]],x:s=>{let o=lf(s,1,[0,.72,pe+.7],!1),r=lf(s,1,[0,.72,pe+.71],!0);return(a,l)=>{kt(o,a,j(e,"reacciones")-.2,t-.1,l),kt(r,a,t-.1,1e9,l)}}})});te(69,(n,e)=>{let t=j(e,"emociones");return Bs({A:[Us({eyes:[[0,"wide"],[t,"happy"]]}),Os({eyes:[[0,"wide"],[t,"happy"]]})],L:[[["M\xC1S SINCRONIZADOS"],.05,"b",J(0,1.9),1.7],[["EMOCIONES M\xC1S PARECIDAS"],t,"p",J(0,1.9),2.1,1]]})});te(70,(n,e)=>me({A:[Je({eyes:[[0,"look"]]}),at({eyes:[[0,"look"]]})],cam:rt(0,3.4),L:[[["UNA PELI AL LADO DE ALGUIEN"],.05,"w",J(0,1.88),2.2],[["NO SOLO VEIS LO MISMO"],"no","y",J(0,1.88),1.9,1]]}));te(71,(n,e)=>me({A:[Je({eyes:[[0,"heart"]]}),at({eyes:[[0,"heart"]]})],cam:rt(0,3.2),L:[[["SENT\xCDS LO MISMO"],"sintiendo","p",J(0,1.85),1.5,1]],x:(t,i)=>{let s=wr(t,[-.45,1.15,pe+.35],.22,110),o=wr(t,[.45,1.15,pe+.35],.22,110);return(r,a)=>{s(r,a,.1),o(r,a,.1)}}}));te(72,(n,e)=>{let t=j(e,"luz");return me({tv:i=>[i>t?1:0],lookFn:i=>i<t?{exposure:.5,bloom:.15,vig:.85}:{},bol:!1,A:[Je({x:-.25,eyes:[[0,"wide"]]}),at({x:.25,eyes:[[0,"wide"]]})],cam:as,L:[[["VUELVE LA LUZ"],t,"y",J(0,2.2),2,1]]})});te(73,(n,e)=>me({bol:!1,A:[Je({x:-.25,eyes:[[0,"wide"]],pose:t=>t.pose({armL:[8,6],armR:[32,-18]})}),at({x:.25,eyes:[[0,"wide"]],pose:t=>t.pose({armL:[32,-18],armR:[8,6]})})],cam:rt(0,2.4),L:[[["AGARRANDO TU MANO"],"mano","p",J(0,1.7),1.5,1]],x:(t,i)=>{let s=pn(i[0]),o=pn(i[1]),r=Do(t,.2);return r.position.set(0,.85,pe+.5),(a,l)=>{s(.5),o(.5),r.scale.setScalar(Ho(a,140)),Yn(r,l)}}}));Bo(74,5,"MEJOR ACOMPA\xD1ADO","sala",{wall:"#4A3E6A",night:!0},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]],n=>{zo(n)});te(75,(n,e)=>{let t=j(e,"suelta"),i=j(e,"sonrie");return me({bol:!1,A:[Je({x:-.25,eyes:[[0,"wide"],[i,"heart"]],pose:(s,o)=>s.pose({armL:[8,6],armR:[o<t?32:Lt(32,8,Rt(t,t+1,o)),o<t?-18:Lt(-18,6,Rt(t,t+1,o))]})}),at({x:.25,eyes:[[0,"look"],[i,"happy"]],pose:(s,o)=>s.pose({armL:[o<t?32:Lt(32,8,Rt(t,t+1,o)),o<t?-18:Lt(-18,6,Rt(t,t+1,o))],armR:[8,6],head:o<t?8:0})})],cam:rt(0,2.7),L:[[["MIRA SU MANO\u2026 Y LA TUYA"],.05,"w",J(0,1.75),1.9],[["LA SUELTA DESPACIO"],t,"w",J(0,1.75),1.6],[["NO SALE CORRIENDO"],"corriendo","b",J(0,1.75),1.6],[["SONR\xCDE"],i,"y",J(.25,1.75),.8,1]],x:(s,o)=>{let r=pn(o[1]);return a=>r(Rt(i,i+.5,a)*.5)}})});te(76,(n,e)=>me({bol:!1,A:[Je({x:-.25,eyes:[[0,"wide"]]}),at({x:.25,eyes:[[0,"wide"]]}),Oo({x:2.5,z:-.9,eyes:[[0,"look"]],pose:t=>t.pose({armL:[12,8],armR:[80,10]})})],cam:[[.9,1.55,5.2],[.9,1.1,-.3],[.9,1.52,4.7],[.9,1.1,-.3]],L:[[["CON UNA LINTERNA"],"linterna","w",[2.5,2.25,-.8],1.5,j(e,"estais")-.2]],H:[[["\xBFEST\xC1IS BIEN?"],"estais",[2.1,2.1,-.7],1.2]],x:(t,i)=>{Hs(t,2.9,-1.4);let s=Vu();return t.add(s),()=>{let o=Gn(i[2]);s.position.set(o.x-.1,o.y+.02,o.z+.1),s.rotation.y=-.9}}}));te(77,(n,e)=>me({bol:!1,A:[Je({x:-.25,eyes:[[0,"wide"]],pose:Vt}),at({x:.25,eyes:[[0,"wide"]],pose:Vt}),Oo({x:2.5,z:-.9})],cam:[[.6,1.55,5],[.6,1.1,-.2],[.6,1.52,4.5],[.6,1.1,-.2]],H:[[["\xA1S\xCD!"],.05,[-.55,1.75,pe+.1],.8,1e9,80],[["\xA1S\xCD!"],.05,[.55,1.75,pe+.1],.8,1e9,80]],L:[[["OTRA VEZ"],"otra","y",[0,2.3,pe],.9,1]],x:t=>{Hs(t,2.9,-1.4)}}));te(78,(n,e)=>me({bol:!1,A:[Oo({x:2.5,z:-.9,eyes:[[0,"smug"]],pose:t=>t.pose({armL:[60,70],armR:[60,70],head:6})})],cam:[[2.4,1.75,2.4],[2.5,1.5,-.9],[2.4,1.72,2.1],[2.5,1.5,-.9]],L:[[["OTRA VEZ ESA SONRISA"],.05,"p",[2.5,2.22,-.8],1.4,1]],x:t=>{Hs(t,2.9,-1.4);let i=bn(t,["\xAC \u203F \xAC"],.5,[3.05,1.95,-.7],{bg:"#FBF7EC",fg:"#2A2A34",size:90,w:320});return(s,o)=>kt(i,s,.3,1e9,o)}}));Bi(79,["comentais"],[(n,e)=>me({A:[Je({eyes:[[0,"look"],[j(e,"reis"),"happy"]],pose:(t,i)=>i>j(e,"reis")?os(t,i):t.pose()}),at({eyes:[[0,"look"],[j(e,"reis"),"happy"]],pose:(t,i)=>i>j(e,"reis")?os(t,i+1):t.pose()})],cam:rt(0,3.3),L:[[["OTRA VEZ \u25B6"],.05,"w",J(0,1.88),1],[["TODO ES DISTINTO"],"distinto","y",J(0,1.88),1.5],[["OS RE\xCDS DE LOS SUSTOS"],"reis","p",J(0,1.88),1.9,1]]}),(n,e)=>me({A:[Je({eyes:[[0,"happy"]],pose:Vt}),at({eyes:[[0,"happy"]],pose:Vt})],cam:rt(0,3.3),L:[[["COMENT\xC1IS LAS TONTER\xCDAS"],.05,"w",J(0,1.88),2,j(e,"bajes")-.1]],H:[[["\xA1NO BAJES AL S\xD3TANO!"],"bajes",[-.6,1.88,pe+.1],1.4,1e9],[["\xA1QUE NO ABRAS","ESA PUERTA!"],"abras",[.65,1.6,pe+.2],1.2,1e9]]})]);te(80,(n,e)=>{let t=j(e,"solo");return me({A:[Je({eyes:[[0,"happy"]],pose:(i,s)=>os(i,s)})],cam:mn(-.45,2.3),L:[[["TE LO PASAS GENIAL"],"genial","y",J(-.45,1.8),1.5],[["T\xDA SOLO: HORRIBLE"],t,"r",J(-.45,1.8),1.4,1]]})});te(81,(n,e)=>Ds({A:[Ps(2,{x:0,z:.2,eyes:[[0,"happy"]],pose:Vt})],cam:[[0,1.6,4.4],[0,1.35,.2],[0,1.58,4],[0,1.35,.2]],L:[[["TAMBI\xC9N TIENE EXPLICACI\xD3N"],.05,"y",[0,2.35,.2],2.2,1]]}));var br=(n,e)=>n.pose({armL:[12,8],armR:[110+Math.sin(e*5)*10,70]}),xo=(n,e={})=>({amb:"gris",fov:32,look:{exposure:1,bloom:.25,vig:.55},A:n,cam:[[0,1.55,4.4],[0,1.25,0],[0,1.55,4],[0,1.25,0]],...e});Bi(82,["dio","unas","otras"],[(n,e)=>Ds({A:[Ps(2,{x:0,z:.2,eyes:[[0,"happy"]],pose:Vt})],cam:[[0,1.6,4.4],[0,1.35,.2],[0,1.58,4],[0,1.35,.2]],L:[[["UNIVERSIDAD DE YALE"],"yale","b",[0,2.35,.2],1.9],[["BOOTHBY"],"boothby","y",[0,2.35,.2],1.1],[["MUY SIMPLE"],"simple","w",[0,2.35,.2],1.1,1]]}),(n,e)=>xo([Ps(2,{x:-.7,z:0,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[12,8],armR:[80,10]})})],{L:[[["EL MISMO CHOCOLATE"],"chocolate","y",[.3,2.3,0],1.8,1]],x:t=>{nA(t,.5,.1,.85,1.6,.7,"#F4F0E4");for(let i=0;i<4;i++)ss(t).position.set(-.05+i*.36,.9,.15)}}),(n,e)=>xo([si(1,{x:-.5,z:0,eyes:[[0,"happy"]],pose:br}),si(3,{x:.5,z:0,eyes:[[0,"happy"]],pose:(t,i)=>br(t,i+.3)})],{L:[[["A LA VEZ"],.05,"p",[0,2.3,0],1,1]],x:(t,i)=>{let s=i.map(()=>ss(t));return o=>i.forEach((r,a)=>{let l=Gn(r);s[a].position.set(l.x,l.y+.05,l.z+.1)})}}),(n,e)=>xo([si(1,{x:-.5,z:0,eyes:[[0,"look"]],pose:br}),si(3,{x:.5,z:0,eyes:[[0,"down"]],pose:t=>t.pose({armL:[60,70],armR:[60,70],head:10})})],{L:[[["LA OTRA, A LO SUYO"],"otra","w",[0,2.3,0],1.7,1]],x:(t,i)=>{let s=ss(t),o=Wu("#3A4F7A","C\xD3MICS");return o.scale.setScalar(.5),t.add(o),()=>{let r=Gn(i[0]);s.position.set(r.x,r.y+.05,r.z+.1);let a=Gn(i[1]);o.position.set(a.x-.1,a.y+.1,a.z+.12)}}})]);te(83,(n,e)=>xo([],{cam:[[0,1.2,1.6],[0,1,0],[0,1.2,1.4],[0,1,0]],L:[[["EXACTAMENTE EL MISMO"],.05,"y",[0,1.24,0],.9,1]],x:t=>{let i=ss(t),s=ss(t);i.position.set(-.28,.95,0),s.position.set(.28,.95,0),i.rotation.x=s.rotation.x=.9;let o=bn(t,["="],.18,[0,.98,.05],{bg:"#FBF7EC",fg:"#2A2A34",size:100,w:300});return(r,a)=>{i.rotation.y=s.rotation.y=Math.sin(r)*.2,kt(o,r,.3,1e9,a)}}}));te(84,(n,e)=>{let t=j(e,"amargo");return xo([si(1,{x:-.5,z:0,eyes:[[0,"happy"],[j(e,"rico"),"heart"],[t,"flat"],[j(e,"amargo",t+.3),"angry"]],pose:br}),si(3,{x:.5,z:0,eyes:[[0,"happy"],[j(e,"rico"),"heart"],[t,"flat"],[j(e,"amargo",t+.3),"angry"]],pose:(i,s)=>br(i,s+.3)})],{L:[[["A LA VEZ\u2026"],.05,"p",[0,2.3,0],1],[["M\xC1S RICO"],"rico","y",[0,2.3,0],1],[["\xBFAMARGO?"],t,"b",[0,2.3,0],1],[["\xA1M\xC1S AMARGO!"],j(e,"amargo",t+.3),"r",[0,2.3,0],1.3,1]],x:(i,s)=>{let o=s.map(()=>ss(i)),r=s.map(()=>ss(i,"#2A160C"));return a=>s.forEach((l,c)=>{let h=Gn(l);o[c].position.set(h.x,h.y+.05,h.z+.1),r[c].position.copy(o[c].position),o[c].visible=a<t,r[c].visible=a>=t})}})});te(85,(n,e)=>{let t=j(e,"bueno"),i=j(e,"malo");return xo([si(1,{x:-.5,z:0,eyes:[[0,"look"],[t,"happy"],[i,"sad"]]}),si(3,{x:.5,z:0,eyes:[[0,"look"],[t,"happy"],[i,"sad"]]})],{L:[[["A LA VEZ = M\xC1S FUERTE"],.05,"p",[0,2.3,0],2],[["LO BUENO, M\xC1S BUENO"],t-.2,"y",[0,2.3,0],1.9],[["LO MALO, M\xC1S MALO"],i-.2,"r",[0,2.3,0],1.8,1]]})});te(86,(n,e)=>me({tv:()=>[1.5,"#FF6A6A"],A:[Je({eyes:[[0,"wide"]],pose:(t,i)=>Is(t,i,.8)}),at({eyes:[[0,"wide"]],pose:Io})],cam:rt(0,3.2),L:[[["M\xC1S MIEDO CON ALGUIEN AL LADO"],"miedo","r",J(0,1.86),2.4,1]]}));te(87,(n,e)=>me({A:[Je({x:-.3,eyes:[[0,"happy"]]}),at({x:.3,eyes:[[0,"happy"]]})],cam:as,L:[[["ESA NOCHE"],.05,"w",J(0,2.3),1.1],[["GRABADA PARA SIEMPRE"],"grabada","p",J(0,2.3),2,1]],x:t=>{let i=ff(t,12,"#FFE9A8");return s=>i(s,[0,1.6,pe+.3,1.3])}}));var Ns=n=>Hs(n,2.9,-1.4);Bo(88,6,"LA VERDAD","sala",{wall:"#4A3E6A",night:!0},[[-.7,1.75,6.8],[0,1.6,3.4],[.7,1.7,6.3],[0,1.6,3.4]],n=>{zo(n)});te(89,(n,e)=>ls("creditos",{L:[[["SALEN LOS CR\xC9DITOS"],"creditos","w",[0,.95,.1],1.8,1]]}));te(90,(n,e)=>me({A:[Je({x:-.3,eyes:[[0,"shut"],[j(e,"sobrevivido"),"happy"]],pose:(t,i)=>t.pose({bob:Math.sin(i*2)*.015,armL:[20,10],armR:[20,10]})}),at({x:.3,eyes:[[0,"look"]]})],cam:rt(0,3),L:[[["RESPIRAS POR FIN"],.05,"w",J(0,1.85),1.5],[["HAS SOBREVIVIDO"],"sobrevivido","y",J(0,1.85),1.5,1]]}));te(91,(n,e)=>{let t=j(e,"apaga")+.3;return me({tv:i=>[i<t?1:0],A:[Je({x:-.3,eyes:[[0,"look"]]}),at({x:.3,eyes:[[0,"look"],[j(e,"callada"),"down"]],pose:(i,s)=>s<t+.5?i.pose({armL:[8,6],armR:[85,10]}):i.pose({head:8})})],cam:rt(0,3),L:[[["APAGA LA TELE"],.05,"w",J(0,1.85),1.4],[["SE QUEDA CALLADA"],"callada","b",J(0,1.85),1.6,1]],x:(i,s)=>{let o=Pf(i);return r=>{let a=Gn(s[1]);o.position.set(a.x,a.y+.05,a.z+.1),o.rotation.x=-.6,o.visible=r<t+.5}}})});te(92,(n,e)=>me({tv:"off",A:[Je({x:-.3,eyes:[[0,"wide"]]}),at({x:.3,eyes:[[0,"down"]],pose:Vt})],cam:rt(0,3),H:[[["TE TENGO QUE","CONFESAR UNA COSA"],.05,[.55,1.8,pe+.1],1.4]]}));te(93,(n,e)=>me({tv:"off",A:[Je({x:-.3,eyes:[[0,"wide"]],pose:El})],cam:mn(-.3,2.1),L:[[["SE VUELVE A ACELERAR"],.05,"r",J(-.3,1.72),1.5],[["Y NO HAY NINGUNA PELI"],"ninguna","w",J(-.3,1.72),1.6,1]],x:t=>{let i=wr(t,[-.3,1.15,pe+.35],.26,180);return(s,o)=>i(s,o,.1)}}));te(94,(n,e)=>me({tv:"off",A:[at({x:.3,eyes:[[0,"down"]],pose:Vt})],cam:mn(.3,2.2),H:[[["ESTA PELI\u2026","YA LA HAB\xCDA VISTO"],.05,[0,1.72,pe+.15],.95]]}));te(95,(n,e)=>me({tv:"off",A:[Je({x:-.3,eyes:[[0,"small"]],pose:Vt})],cam:mn(-.3,2.2),H:[[["\xBFAH, S\xCD?"],.02,[0,1.82,pe+.15],.7]]}));te(96,(n,e)=>me({tv:"off",A:[at({x:.3,eyes:[[0,"smug"]],pose:t=>t.pose({armL:[12,8],armR:[150,20]})})],cam:mn(.3,2.2),H:[[["TRES VECES"],.02,[0,1.82,pe+.15],.8]],L:[[["\xD7 3"],.4,"r",[.7,1.45,pe+.3],.55,1]]}));te(97,(n,e)=>me({tv:"off",A:[Je({x:-.3,eyes:[[0,"wide"]],pose:Vt}),at({x:.3,eyes:[[0,"look"],[j(e,"brazo"),"small"]]})],cam:rt(0,3),H:[[["PERO\u2026 SI HAS GRITADO"],"pero",[-.5,1.85,pe+.1],1.5],[["Y HAS SALTADO"],"saltado",[-.5,1.85,pe+.1],1.1],[["Y ME HAS AGARRADO","EL BRAZO"],"agarrado",[-.5,1.8,pe+.1],1.3]]}));te(98,(n,e)=>{let t=j(e,"cojin");return me({tv:"off",A:[Je({x:-.3,eyes:[[0,"wide"]]}),at({x:.3,eyes:[[0,"wide"]],pose:(i,s)=>s>t?Sl(i):i.pose()})],cam:rt(.1,2.8),L:[[["ROJA"],.05,"r",J(.3,1.8),.7],[["MUY ROJA"],"muy","r",J(.3,1.8),1],[["SE TAPA LA CARA"],"tapa","w",J(.3,1.8),1.4,1]],x:(i,s)=>{let o=pn(s[1]),r=Ml(i,s[1],"#E8667F");return a=>{o(.4+Rt(j(e,"muy"),j(e,"muy")+.5,a)*.6),r(a>t?1:0)}}})});te(99,(n,e)=>{let t=j(e,"elegi");return me({tv:"off",A:[Je({x:-.3,eyes:[[0,"wide"],[t+.3,"heart"]]}),at({x:.3,eyes:[[0,"wide"]],pose:Sl})],cam:rt(0,2.8),H:[[["YA\u2026"],.05,[.55,1.8,pe+.1],.6],[["POR ESO LA ELEG\xCD"],"por",[.5,1.8,pe+.1],1.2]],x:(i,s)=>{let o=Ml(i,s[1],"#E8667F"),r=pn(s[0]);return a=>{o(1),r(Rt(t,t+.5,a)*.6)}}})});te(100,(n,e)=>{let t=j(e,"dije")-.3;return me({tv:"off",A:[Je({x:-.3,eyes:[[0,"heart"],[t+.3,"wide"]]}),at({x:.3,eyes:[[0,"small"],[t+.3,"wide"]]}),No({x:2.6,z:-1,eyes:[[0,"happy"]],move:i=>[Lt(3.4,2.6,Rt(t-.6,t,i)),0,-1],pose:(i,s)=>i.pose({armL:[12,8],armR:[140,30],lean:-10})})],cam:[[.9,1.55,5.2],[.9,1.1,-.3],[.9,1.52,4.7],[.9,1.1,-.3]],L:[[["SILENCIO"],.05,"w",[0,2.05,pe],1,t-.1]],H:[[["\xA1TE LO DIJE, MAM\xC1!","\xA1ES EL QUE\u2026!"],t,[2.1,1.9,-.7],1.6]],x:i=>{Ns(i)}})});te(101,(n,e)=>me({tv:"off",A:[Je({x:-.3,eyes:[[0,"angry"]],pose:d0(.4)}),at({x:.3,eyes:[[0,"angry"]],pose:d0(.45)}),No({x:2.6,z:-1,eyes:[[0,"wide"]],move:t=>[Lt(2.6,3.6,Rt(.8,1.3,t)),0,-1]})],cam:[[.9,1.55,5.2],[.9,1.1,-.3],[.9,1.52,4.7],[.9,1.1,-.3]],H:[[["\xA1FUERA!"],.05,[-.7,1.95,pe+.1],.9,1e9],[["\xA1FUERA!"],.05,[.75,1.95,pe+.1],.9,1e9]],L:[[["LOS DOS A LA VEZ"],"vez","y",[0,2.45,pe],1.5,1]],x:(t,i)=>{Ns(t);let s=[c0(),c0()];return s.forEach(o=>t.add(o)),o=>s.forEach((r,a)=>{let l=.4+a*.05,c=Rs((o-l)/.5,0,1),h=Gn(i[a]);r.visible=o>l-.2&&c<1,r.position.set(Lt(h.x,2.7,c),Lt(h.y,1.3,c)+Math.sin(c*Math.PI)*.5,Lt(h.z,-.9,c)),r.rotation.z=o*6+a})}}));te(102,(n,e)=>me({tv:"off",A:[Je({x:-.3,eyes:[[0,"happy"]],pose:os}),at({x:.3,eyes:[[0,"happy"]],pose:(t,i)=>os(t,i+.5)})],cam:rt(0,3),L:[[["OS RE\xCDS TANTO\u2026"],.05,"y",J(0,1.85),1.4],[["L\xC1GRIMAS DE RISA"],"lagrimas","p",J(0,1.85),1.6,1]],x:(t,i)=>{let s=i.map(()=>gf(t,4,"#BFE6FF"));return o=>i.forEach((r,a)=>{let l=new x;r.head.getWorldPosition(l),s[a](o,[l.x+(a?.15:-.15),l.y,l.z+.2,.05],o>j(e,"saltan")-.3?1:0)})}}));te(103,(n,e)=>me({tv:"off",bol:!1,A:[Rr({x:1.6,z:1,eyes:[[0,"happy"]],move:t=>[Lt(.2,1.7,Rt(0,n,t)),0,1],pose:(t,i)=>t.walk(i*1.4)}),Cr({x:1,z:1.1,eyes:[[0,"happy"]],move:t=>[Lt(-.4,1,Rt(0,n,t)),0,1.1],pose:(t,i)=>t.walk(i*1.4+.5)})],cam:[[.9,1.6,5.6],[1.2,1.2,.2],[1.1,1.58,5.1],[1.4,1.2,.2]],L:[[["TE ACOMPA\xD1A A LA PUERTA"],.05,"w",[1.1,2.2,1],2.6,1]],x:t=>{Ns(t)}}));var M0=[[1.5,1.55,4],[1.5,1.35,1],[1.5,1.52,3.6],[1.5,1.35,1]];te(104,(n,e)=>me({tv:"off",bol:!1,A:[Rr({x:1.85,z:1,eyes:[[0,"look"]]}),Cr({x:1.15,z:1.1,eyes:[[0,"smug"]],pose:Vt})],cam:M0,H:[[["\xBFEL S\xC1BADO QUE","VIENE\u2026 OTRA?"],.05,[1.2,1.74,1.25],1.1]],x:t=>{Ns(t)}}));te(105,(n,e)=>me({tv:"off",bol:!1,A:[Rr({x:1.85,z:1,eyes:[[0,"happy"]],pose:Vt}),Cr({x:1.15,z:1.1,eyes:[[0,"look"]]})],cam:M0,H:[[["VALE"],.02,[1.9,1.88,1.15],.6,1e9,70]],x:t=>{Ns(t)}}));te(106,(n,e)=>me({tv:"off",bol:!1,A:[Rr({x:1.85,z:1,eyes:[[0,"happy"]]}),Cr({x:1.15,z:1.1,eyes:[[0,"heart"]]})],cam:M0,L:[[["SIN PULGAR"],"pulgar","y",[1.5,1.98,1.1],1,1]],x:(t,i)=>{Ns(t);let s=bn(t,["\u{1F44D}"],.5,[1.5,1.7,1.2],{bg:"#FBF7EC",fg:"#2A2A34",size:110,w:300}),o=bn(t,["\u2715"],.45,[1.5,1.7,1.25],{...g0,bg:"rgba(201,54,31,.0)",fg:"#E0302A",size:160,w:300}),r=pn(i[1]);return(a,l)=>{kt(s,a,.1,1e9,l),kt(o,a,j(e,"pulgar"),1e9,l),r(.5)}}}));te(107,(n,e)=>me({dark:1,bol:!1,A:[Je({x:-.3,eyes:[[0,"wide"],[j(e,"mano"),"heart"],[j(e,"gritado"),"wide"]],pose:(t,i)=>i>j(e,"gritado")?Io(t,i):t.pose()}),at({x:.3,eyes:[[0,"wide"]]})],cam:rt(0,3.4),L:[[["TE TOCA A TI"],.05,"y",J(0,1.95),1.2,j(e,"que")-.1]],P:[[["\xBFQU\xC9 HABR\xCDAS HECHO","CUANDO SE FUE LA LUZ?"],"que",[0,1.95,pe+.1],1.8],[["\xBFCOGERLE LA MANO\u2026"],"mano",[-.7,1.75,pe+.15],1.3],[["\u2026O GRITAR M\xC1S FUERTE?"],"gritado",[.7,1.75,pe+.15],1.4]]}));te(108,(n,e)=>me({dark:1,bol:!1,cam:[[0,1.6,3.4],[0,1.55,0],[0,1.6,3.1],[0,1.55,0]],look:{exposure:.8,vig:.75,bloom:.1},L:[[["ESCR\xCDBELO EN LOS COMENTARIOS"],.05,"y",[0,2.3,0],2.4],[["PUEDE SALIR EN EL PR\xD3XIMO V\xCDDEO"],"mejores","p",[0,2.3,0],2.5,1]],x:t=>{let i=[["Yo habr\xEDa gritado m\xE1s. Seguro.","hace 1 min"],["Le cojo la mano. Y el coj\xEDn.","hace 2 min"],["El hermano es el mejor.","hace 3 min"]].map(([s,o],r)=>{let a=Ce(xA(s,o),1.35,.54);return a.position.set((r-1)*.45,1.75-r*.38,.05+r*.02),a.renderOrder=5+r,t.add(a),a});return(s,o)=>i.forEach((r,a)=>kt(r,s,.4+a*.5,1e9,o))}}));te(109,(n,e)=>{let t=j(e,"suscribete");return me({A:[Je({x:-.4,eyes:[[0,"happy"]],pose:(i,s)=>s>t?gl(i,s):Vt(i,s)}),at({x:.4,eyes:[[0,"happy"]],pose:(i,s)=>s>t?gl(i,s+1):i.pose()})],cam:rt(0,4),L:[[["\xBFQU\xC9 PELI EL S\xC1BADO?"],.05,"p",J(0,2),1.8,t-.2]],x:i=>{let s=o0(1.3);return i.add(s),s.position.set(0,1.95,pe+.3),(o,r)=>kt(s,o,t-.1,1e9,r)}})});te(110,(n,e)=>me({A:[Je({x:-.3,eyes:[[0,"look"]],pose:t=>t.pose({armL:[12,8],armR:[150,20]})})],cam:mn(-.3,2.2),L:[[["UNA COSA M\xC1S"],.05,"y",J(-.3,1.75),1.2,1]]}));te(111,(n,e)=>me({A:[No({x:2.6,z:-1,eyes:[[0,"smug"]],pose:t=>t.pose({lean:-10})})],cam:[[2.4,1.4,1.8],[2.6,1.05,-1],[2.4,1.38,1.5],[2.6,1.05,-1]],L:[[["NUNCA TERMIN\xD3 LA FRASE"],.05,"w",[2.6,1.68,-.9],1.3,1]],x:t=>{Ns(t);let i=pf(t,["\xBFESTE ES EL QUE\u2026?"],.8,[2.25,1.38,-.8],50);return(s,o)=>kt(i,s,.05,1e9,o)}}));te(112,(n,e)=>me({bol:!1,A:[Je({x:-.25,eyes:[[0,"heart"]],pose:t=>t.pose({armL:[8,6],armR:[32,-18]})}),at({x:.25,eyes:[[0,"happy"]],pose:t=>t.pose({armL:[32,-18],armR:[8,6]})})],cam:rt(0,3.2),look:{exposure:1,vig:.6,bloom:.3},L:[[["T\xDA YA SABES C\xD3MO ACABABA"],.05,"p",J(0,1.9),2.1,1]],x:(t,i)=>{let s=pn(i[0]),o=pn(i[1]),r=Do(t,.3);r.position.set(0,.85,pe+.5);let a=ff(t,12,"#FFE9A8");return(l,c)=>{s(.5),o(.5),r.scale.setScalar(Ho(l,110)),Yn(r,c),a(l,[0,1.3,pe+.4,1])}}}));function WA(n){n.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;(Array.isArray(t)?t:t?[t]:[]).forEach(i=>{for(let s in i){let o=i[s];o&&o.isTexture&&o.dispose()}i.dispose()}),e.shadow&&e.shadow.map&&e.shadow.map.dispose()})}window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.film=(async()=>{await Promise.all(["900 40px Fraunces","700 40px Caveat","700 40px Inter","800 40px Inter","600 40px Inter","700 40px 'IBM Plex Mono'","600 40px 'IBM Plex Mono'"].map(o=>document.fonts.load(o))).catch(()=>{});let n=new Qa(document.getElementById("film3d")),e=-1,t=null,i=o=>{let r=Lo.findIndex(([,a,l])=>o>=a&&o<l);return r<0&&(r=Lo.length-1),r},s=n.render.bind(n);n.render=o=>{let r=i(o);if(r!==e){t&&(WA(t.scene),n.r.renderLists.dispose()),window.__srv=1+r*7919;let[a,l,c]=Lo[r];t=a(l,c),n.shots=[t],e=r}s(o)},window.addEventListener("hf-seek",o=>n.render(o.detail.time)),n.render(0)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

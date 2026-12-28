var __srv=1;function __sr(){__srv=(__srv*16807)%2147483647;return __srv/2147483647}function __noRaf(){return 0}function __noCaf(){}
(()=>{var Gc="170";var Bf=0,Bh=1,Uf=2;var e0=1,kc=2,li=3,Pi=0,Qe=1,he=2,Zn=0,Ci=1,rn=2,Uh=3,Nh=4,Nf=5,Ji=100,Of=101,zf=102,Gf=103,kf=104,Vf=200,Wf=201,Xf=202,qf=203,Al=204,Tl=205,Yf=206,Zf=207,$f=208,Jf=209,Kf=210,Qf=211,jf=212,tu=213,eu=214,vl=0,Ml=1,Sl=2,xs=3,_l=4,wl=5,bl=6,Rl=7,n0=0,nu=1,iu=2,$n=0,su=1,ou=2,ru=3,au=4,lu=5,cu=6,hu=7,Oh="attached",du="detached",i0=300,Ls=301,Bs=302,Fl=303,Cl=304,ra=306,we=1e3,Qi=1001,Pl=1002,_n=1003,fu=1004;var Ko=1005;var Yn=1006,La=1007;var ji=1008;var fi=1009,s0=1010,o0=1011,Ao=1012,Vc=1013,ui=1014,Nn=1015,gn=1016,Wc=1017,Xc=1018,Us=1020,r0=35902,a0=1021,l0=1022,Pn=1023,c0=1024,h0=1025,Is=1026,Ns=1027,qc=1028,Yc=1029,d0=1030,Zc=1031;var $c=1033,Cr=33776,Pr=33777,Ir=33778,Dr=33779,Il=35840,Dl=35841,Hl=35842,xl=35843,Ll=36196,Bl=37492,Ul=37496,Nl=37808,Ol=37809,zl=37810,Gl=37811,kl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,$l=37819,Jl=37820,Kl=37821,Hr=36492,Ql=36494,jl=36495,f0=36283,tc=36284,ec=36285,nc=36286;var xr=2300,ic=2301,Ba=2302,zh=2400,Gh=2401,kh=2402;var uu=3200,Ys=3201;var u0=0,pu=1,Xn="",Ne="srgb",Bi="srgb-linear",aa="linear",Se="srgb";var hs=7680;var Vh=519,mu=512,gu=513,Eu=514,p0=515,yu=516,Au=517,Tu=518,vu=519,sc=35044;var Wh="300 es",hi=2e3,Lr=2001,Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ua=Math.PI/180,Br=180/Math.PI;function Jn(){let n=__sr()*4294967295|0,t=__sr()*4294967295|0,e=__sr()*4294967295|0,i=__sr()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function sn(n,t,e){return Math.max(t,Math.min(e,n))}function Mu(n,t){return(n%t+t)%t}function Na(n,t,e){return(1-e)*n+e*t}function qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=__sr(),this.y=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class n{constructor(t,e,i,s,o,r,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],E=s[0],m=s[3],p=s[6],T=s[1],A=s[4],y=s[7],C=s[2],F=s[5],w=s[8];return o[0]=r*E+a*T+l*C,o[3]=r*m+a*A+l*F,o[6]=r*p+a*y+l*w,o[1]=c*E+h*T+d*C,o[4]=c*m+h*A+d*F,o[7]=c*p+h*y+d*w,o[2]=f*E+u*T+g*C,o[5]=f*m+u*A+g*F,o[8]=f*p+u*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,f=a*l-h*o,u=c*o-r*l,g=e*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return t[0]=d*E,t[1]=(s*c-h*i)*E,t[2]=(a*i-s*r)*E,t[3]=f*E,t[4]=(h*e-s*l)*E,t[5]=(s*o-a*e)*E,t[6]=u*E,t[7]=(i*l-c*e)*E,t[8]=(r*e-i*o)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new jt;function m0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Su(){let n=Ur("canvas");return n.style.display="block",n}var Xh={};function uo(n){n in Xh||(Xh[n]=!0,console.warn(n))}function _u(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function wu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bu(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(n.r=di(n.r),n.g=di(n.g),n.b=di(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(n.r=Ds(n.r),n.g=Ds(n.g),n.b=Ds(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xn?aa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qh=[.64,.33,.3,.6,.15,.06],Yh=[.2126,.7152,.0722],Zh=[.3127,.329],$h=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[Bi]:{primaries:qh,whitePoint:Zh,transfer:aa,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:Yh,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:qh,whitePoint:Zh,transfer:Se,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:Yh,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});var ds,oc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ds===void 0&&(ds=Ur("canvas")),ds.width=t.width,ds.height=t.height;let i=ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=di(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(di(e[i]/255)*255):e[i]=di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ru=0,Nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(za(s[r].image)):o.push(za(s[r]))}else o=za(s);i.url=o}return e||(t.images[this.uuid]=i),i}};function za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fu=0,mn=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,o=Yn,r=ji,a=Pn,l=fi,c=n.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Jn(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==i0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case we:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case we:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=i0;mn.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],E=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-E)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+E)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,y=(u+1)/2,C=(p+1)/2,F=(h+f)/4,w=(d+E)/4,P=(g+m)/4;return A>y&&A>C?A<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(A),s=F/i,o=w/i):y>C?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=F/s,o=P/s):C<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),i=w/o,s=P/o),this.set(i,s,o,e),this}let T=Math.sqrt((m-g)*(m-g)+(d-E)*(d-E)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-E)/T,this.z=(f-h)/T,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this.w=__sr(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Ii{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Nr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends rc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Or=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=o[r+0],u=o[r+1],g=o[r+2],E=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=E;return}if(d!==E||l!==f||c!==u||h!==g){let m=1-a,p=l*f+c*u+h*g+d*E,T=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let C=Math.sqrt(A),F=Math.atan2(C,p*T);m=Math.sin(m*F)/C,a=Math.sin(a*F)/C}let y=a*T;if(l=l*m+f*y,c=c*m+u*y,h=h*m+g*y,d=d*m+E*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=o[r],f=o[r+1],u=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-a*u,t[e+2]=c*g+h*u+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(o/2),f=l(i/2),u=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(o-c)*u,this._z=(r-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(o-c)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(r-s)/u,this._x=(o+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*__sr(),e=2*Math.PI*__sr(),i=__sr(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),h=2*(a*e-o*s),d=2*(o*i-r*e);return this.x=e+l*c+r*d-a*h,this.y=i+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=__sr(),this.y=__sr(),this.z=__sr(),this}randomDirection(){let t=__sr()*Math.PI*2,e=__sr()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ga=new H,Kh=new Di,Kn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ln):Ln.fromBufferAttribute(o,r),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),jo.subVectors(this.max,no),fs.subVectors(t.a,no),us.subVectors(t.b,no),ps.subVectors(t.c,no),Mi.subVectors(us,fs),Si.subVectors(ps,us),Vi.subVectors(fs,ps);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Vi.y,Vi.x,0];return!ka(e,fs,us,ps,jo)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,fs,us,ps,jo))?!1:(tr.crossVectors(Mi,Si),e=[tr.x,tr.y,tr.z],ka(e,fs,us,ps,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new H,new H,new H,new H,new H,new H,new H,new H],Ln=new H,Qo=new Kn,fs=new H,us=new H,ps=new H,Mi=new H,Si=new H,Vi=new H,no=new H,jo=new H,tr=new H,Wi=new H;function ka(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Wi.fromArray(n,o);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=i.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Cu=new Kn,io=new H,Va=new H,Qn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Cu.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(Va)),this.expandByPoint(io.copy(t.center).sub(Va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new H,Wa=new H,er=new H,_i=new H,Xa=new H,nr=new H,qa=new H,To=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wa.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(Wa);let o=t.distanceTo(e)*.5,r=-this.direction.dot(er),a=_i.dot(this.direction),l=-_i.dot(er),c=_i.lengthSq(),h=Math.abs(1-r*r),d,f,u,g;if(h>0)if(d=r*l-a,f=r*a-l,g=o*h,d>=0)if(f>=-g)if(f<=g){let E=1/h;d*=E,f*=E,u=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-l),o),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-o,-l),o),u=f*(f+2*l)+c):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-l),o),u=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wa).addScaledVector(er,f),u}intersectSphere(t,e){si.subVectors(t.center,this.origin);let i=si.dot(this.direction),s=si.dot(si)-i*i,o=t.radius*t.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,i,s,o){Xa.subVectors(e,t),nr.subVectors(i,t),qa.crossVectors(Xa,nr);let r=this.direction.dot(qa),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;_i.subVectors(this.origin,t);let l=a*this.direction.dot(nr.crossVectors(_i,nr));if(l<0)return null;let c=a*this.direction.dot(Xa.cross(_i));if(c<0||l+c>r)return null;let h=-a*_i.dot(qa);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,s,o,r,a,l,c,h,d,f,u,g,E,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,h,d,f,u,g,E,m)}set(t,e,i,s,o,r,a,l,c,h,d,f,u,g,E,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=E,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),o=1/ms.setFromMatrixColumn(t,1).length(),r=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let f=r*h,u=r*d,g=a*h,E=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-E*c,e[9]=-a*l,e[2]=E-f*c,e[6]=g+u*c,e[10]=r*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,E=c*d;e[0]=f+E*a,e[4]=g*a-u,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-g,e[6]=E+f*a,e[10]=r*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,E=c*d;e[0]=f-E*a,e[4]=-r*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=r*h,e[9]=E-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let f=r*h,u=r*d,g=a*h,E=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+E,e[1]=l*d,e[5]=E*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let f=r*l,u=r*c,g=a*l,E=a*c;e[0]=l*h,e[4]=E-f*d,e[8]=g*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-E*d}else if(t.order==="XZY"){let f=r*l,u=r*c,g=a*l,E=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+E,e[5]=r*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=E*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pu,t,Iu)}lookAt(t,e,i){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),wi.crossVectors(i,Mn),wi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),wi.crossVectors(i,Mn)),wi.normalize(),ir.crossVectors(Mn,wi),s[0]=wi.x,s[4]=ir.x,s[8]=Mn.x,s[1]=wi.y,s[5]=ir.y,s[9]=Mn.y,s[2]=wi.z,s[6]=ir.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],E=i[6],m=i[10],p=i[14],T=i[3],A=i[7],y=i[11],C=i[15],F=s[0],w=s[4],P=s[8],b=s[12],S=s[1],D=s[5],O=s[9],G=s[13],B=s[2],Y=s[6],V=s[10],st=s[14],W=s[3],at=s[7],gt=s[11],Ft=s[15];return o[0]=r*F+a*S+l*B+c*W,o[4]=r*w+a*D+l*Y+c*at,o[8]=r*P+a*O+l*V+c*gt,o[12]=r*b+a*G+l*st+c*Ft,o[1]=h*F+d*S+f*B+u*W,o[5]=h*w+d*D+f*Y+u*at,o[9]=h*P+d*O+f*V+u*gt,o[13]=h*b+d*G+f*st+u*Ft,o[2]=g*F+E*S+m*B+p*W,o[6]=g*w+E*D+m*Y+p*at,o[10]=g*P+E*O+m*V+p*gt,o[14]=g*b+E*G+m*st+p*Ft,o[3]=T*F+A*S+y*B+C*W,o[7]=T*w+A*D+y*Y+C*at,o[11]=T*P+A*O+y*V+C*gt,o[15]=T*b+A*G+y*st+C*Ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],E=t[7],m=t[11],p=t[15];return g*(+o*l*d-s*c*d-o*a*f+i*c*f+s*a*u-i*l*u)+E*(+e*l*u-e*c*f+o*r*f-s*r*u+s*c*h-o*l*h)+m*(+e*c*d-e*a*u-o*r*d+i*r*u+o*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*r*d-i*r*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],E=t[13],m=t[14],p=t[15],T=d*m*c-E*f*c+E*l*u-a*m*u-d*l*p+a*f*p,A=g*f*c-h*m*c-g*l*u+r*m*u+h*l*p-r*f*p,y=h*E*c-g*d*c+g*a*u-r*E*u-h*a*p+r*d*p,C=g*d*l-h*E*l-g*a*f+r*E*f+h*a*m-r*d*m,F=e*T+i*A+s*y+o*C;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/F;return t[0]=T*w,t[1]=(E*f*o-d*m*o-E*s*u+i*m*u+d*s*p-i*f*p)*w,t[2]=(a*m*o-E*l*o+E*s*c-i*m*c-a*s*p+i*l*p)*w,t[3]=(d*l*o-a*f*o-d*s*c+i*f*c+a*s*u-i*l*u)*w,t[4]=A*w,t[5]=(h*m*o-g*f*o+g*s*u-e*m*u-h*s*p+e*f*p)*w,t[6]=(g*l*o-r*m*o-g*s*c+e*m*c+r*s*p-e*l*p)*w,t[7]=(r*f*o-h*l*o+h*s*c-e*f*c-r*s*u+e*l*u)*w,t[8]=y*w,t[9]=(g*d*o-h*E*o-g*i*u+e*E*u+h*i*p-e*d*p)*w,t[10]=(r*E*o-g*a*o+g*i*c-e*E*c-r*i*p+e*a*p)*w,t[11]=(h*a*o-r*d*o-h*i*c+e*d*c+r*i*u-e*a*u)*w,t[12]=C*w,t[13]=(h*E*s-g*d*s+g*i*f-e*E*f-h*i*m+e*d*m)*w,t[14]=(g*a*s-r*E*s-g*i*l+e*E*l+r*i*m-e*a*m)*w,t[15]=(r*d*s-h*a*s+h*i*l-e*d*l-r*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,f=o*c,u=o*h,g=o*d,E=r*h,m=r*d,p=a*d,T=l*c,A=l*h,y=l*d,C=i.x,F=i.y,w=i.z;return s[0]=(1-(E+p))*C,s[1]=(u+y)*C,s[2]=(g-A)*C,s[3]=0,s[4]=(u-y)*F,s[5]=(1-(f+p))*F,s[6]=(m+T)*F,s[7]=0,s[8]=(g+A)*w,s[9]=(m-T)*w,s[10]=(1-(f+E))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,o=ms.set(s[0],s[1],s[2]).length(),r=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let c=1/o,h=1/r,d=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=hi){let l=this.elements,c=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),u,g;if(a===hi)u=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Lr)u=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=hi){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(r-o),f=(e+t)*c,u=(i+s)*h,g,E;if(a===hi)g=(r+o)*d,E=-2*d;else if(a===Lr)g=o*d,E=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=E,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ms=new H,Bn=new se,Pu=new H(0,0,0),Iu=new H(1,1,1),wi=new H,ir=new H,Mn=new H,Qh=new se,jh=new Di,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-sn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Du=0,td=new H,gs=new Di,oi=new se,sr=new H,so=new H,Hu=new H,xu=new Di,ed=new H(1,0,0),nd=new H(0,1,0),id=new H(0,0,1),sd={type:"added"},Lu={type:"removed"},Es={type:"childadded",child:null},Ya={type:"childremoved",child:null},Le=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new jn,i=new Di,s=new H(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sr.copy(t):sr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(so,sr,this.up):oi.lookAt(sr,so,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(oi),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lu),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),u=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Le.DEFAULT_UP=new H(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new H,ri=new H,Za=new H,ai=new H,ys=new H,As=new H,od=new H,$a=new H,Ja=new H,Ka=new H,Qa=new Ee,ja=new Ee,tl=new Ee,Fi=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Un.subVectors(t,e),s.cross(Un);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Un.subVectors(s,e),ri.subVectors(i,e),Za.subVectors(t,e);let r=Un.dot(Un),a=Un.dot(ri),l=Un.dot(Za),c=ri.dot(ri),h=ri.dot(Za),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,g=(r*h-a*l)*f;return o.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ai.x),l.addScaledVector(r,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Qa.setScalar(0),ja.setScalar(0),tl.setScalar(0),Qa.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,i),tl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Qa,o.x),r.addScaledVector(ja,o.y),r.addScaledVector(tl,o.z),r}static isFrontFacing(t,e,i,s){return Un.subVectors(i,e),ri.subVectors(t,e),Un.cross(ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,r,a;ys.subVectors(s,i),As.subVectors(o,i),$a.subVectors(t,i);let l=ys.dot($a),c=As.dot($a);if(l<=0&&c<=0)return e.copy(i);Ja.subVectors(t,s);let h=ys.dot(Ja),d=As.dot(Ja);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(ys,r);Ka.subVectors(t,o);let u=ys.dot(Ka),g=As.dot(Ka);if(g>=0&&u<=g)return e.copy(o);let E=u*c-l*g;if(E<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(As,a);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return od.subVectors(o,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(od,a);let p=1/(m+E+f);return r=E*p,a=f*p,e.copy(i).addScaledVector(ys,r).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},or={h:0,s:0,l:0};function el(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var K=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Mu(t,1),e=sn(e,0,1),i=sn(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=el(r,o,t+1/3),this.g=el(r,o,t),this.b=el(r,o,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=g0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return pe.fromWorkingColorSpace(hn.copy(this),t),Math.round(sn(hn.r*255,0,255))*65536+Math.round(sn(hn.g*255,0,255))*256+Math.round(sn(hn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,o=hn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Ne){pe.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(or);let i=Na(bi.h,or.h,e),s=Na(bi.s,or.s,e),o=Na(bi.l,or.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new K;K.NAMES=g0;var Bu=0,pi=class extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Jn(),this.name="",this.blending=Ci,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Tl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Al&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(e){let o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=n0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new H,rr=new rt,We=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rr.fromBufferAttribute(this,e),rr.applyMatrix3(t),this.setXY(e,rr.x,rr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),o=_e(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}};var Os=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Gr=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},Uu=0,Cn=new se,nl=new Le,Ts=new H,Sn=new Kn,oo=new Kn,Ke=new H,Ce=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(m0(t)?Gr:Os)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new jt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Sn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Sn.min,oo.min),Sn.expandByPoint(Ke),Ke.addVectors(Sn.max,oo.max),Sn.expandByPoint(Ke)):(Sn.expandByPoint(oo.min),Sn.expandByPoint(oo.max))}Sn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Ke.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),Ke.add(Ts)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new H,l[P]=new H;let c=new H,h=new H,d=new H,f=new rt,u=new rt,g=new rt,E=new H,m=new H;function p(P,b,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),f.fromBufferAttribute(o,P),u.fromBufferAttribute(o,b),g.fromBufferAttribute(o,S),h.sub(c),d.sub(c),u.sub(f),g.sub(f);let D=1/(u.x*g.y-g.x*u.y);isFinite(D)&&(E.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(D),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(D),a[P].add(E),a[b].add(E),a[S].add(E),l[P].add(m),l[b].add(m),l[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,b=T.length;P<b;++P){let S=T[P],D=S.start,O=S.count;for(let G=D,B=D+O;G<B;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let A=new H,y=new H,C=new H,F=new H;function w(P){C.fromBufferAttribute(s,P),F.copy(C);let b=a[P];A.copy(b),A.sub(C.multiplyScalar(C.dot(b))).normalize(),y.crossVectors(F,b);let D=y.dot(l[P])<0?-1:1;r.setXYZW(P,A.x,A.y,A.z,D)}for(let P=0,b=T.length;P<b;++P){let S=T[P],D=S.start,O=S.count;for(let G=D,B=D+O;G<B;G+=3)w(t.getX(G+0)),w(t.getX(G+1)),w(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new H,o=new H,r=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),E=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,E),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let E=0,m=l.length;E<m;E++){a.isInterleavedBufferAttribute?u=l[E]*a.data.stride+a.offset:u=l[E]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new We(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let o=t.morphAttributes;for(let c in o){let h=[],d=o[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new se,Xi=new To,ar=new Qn,ad=new H,lr=new H,cr=new H,hr=new H,il=new H,dr=new H,ld=new H,fr=new H,x=class extends Le{constructor(t=new Ce,e=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){dr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],d=o[l];h!==0&&(il.fromBufferAttribute(d,t),r?dr.addScaledVector(il,h):dr.addScaledVector(il.sub(e),h))}e.add(dr)}return e}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(o),Xi.copy(t.ray).recast(t.near),!(ar.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ar,ad)===null||Xi.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(rd.copy(o).invert(),Xi.copy(t.ray).applyMatrix4(rd),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,E=f.length;g<E;g++){let m=f[g],p=r[m.materialIndex],T=Math.max(m.start,u.start),A=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=T,C=A;y<C;y+=3){let F=a.getX(y),w=a.getX(y+1),P=a.getX(y+2);s=ur(this,p,t,i,c,h,d,F,w,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),E=Math.min(a.count,u.start+u.count);for(let m=g,p=E;m<p;m+=3){let T=a.getX(m),A=a.getX(m+1),y=a.getX(m+2);s=ur(this,r,t,i,c,h,d,T,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,E=f.length;g<E;g++){let m=f[g],p=r[m.materialIndex],T=Math.max(m.start,u.start),A=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=T,C=A;y<C;y+=3){let F=y,w=y+1,P=y+2;s=ur(this,p,t,i,c,h,d,F,w,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),E=Math.min(l.count,u.start+u.count);for(let m=g,p=E;m<p;m+=3){let T=m,A=m+1,y=m+2;s=ur(this,r,t,i,c,h,d,T,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nu(n,t,e,i,s,o,r,a){let l;if(t.side===Qe?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Pi,a),l===null)return null;fr.copy(a),fr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(fr);return c<e.near||c>e.far?null:{distance:c,point:fr.clone(),object:n}}function ur(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,lr),n.getVertexPosition(l,cr),n.getVertexPosition(c,hr);let h=Nu(n,t,e,i,lr,cr,hr,ld);if(h){let d=new H;Fi.getBarycoord(ld,lr,cr,hr,d),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,l,c,d,new rt)),o&&(h.uv1=Fi.getInterpolatedAttribute(o,a,l,c,d,new rt)),r&&(h.normal=Fi.getInterpolatedAttribute(r,a,l,c,d,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};Fi.getNormal(lr,cr,hr,f.normal),h.face=f,h.barycoord=d}return h}var tn=class n extends Ce{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function g(E,m,p,T,A,y,C,F,w,P,b){let S=y/w,D=C/P,O=y/2,G=C/2,B=F/2,Y=w+1,V=P+1,st=0,W=0,at=new H;for(let gt=0;gt<V;gt++){let Ft=gt*D-G;for(let Zt=0;Zt<Y;Zt++){let re=Zt*S-O;at[E]=re*T,at[m]=Ft*A,at[p]=B,c.push(at.x,at.y,at.z),at[E]=0,at[m]=0,at[p]=F>0?1:-1,h.push(at.x,at.y,at.z),d.push(Zt/w),d.push(1-gt/P),st+=1}}for(let gt=0;gt<P;gt++)for(let Ft=0;Ft<w;Ft++){let Zt=f+Ft+Y*gt,re=f+Ft+Y*(gt+1),$=f+(Ft+1)+Y*(gt+1),lt=f+(Ft+1)+Y*gt;l.push(Zt,re,lt),l.push(re,$,lt),W+=6}a.addGroup(u,W,b),u+=W,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function Ou(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function E0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Zs={clone:zs,merge:fn},zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zu,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},kr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new H,cd=new rt,hd=new rt,on=class extends kr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,cd,hd),e.subVectors(hd,cd)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vs=-90,Ms=1,lc=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(vs,Ms,t,e);s.layers=this.layers,this.add(s);let o=new on(vs,Ms,t,e);o.layers=this.layers,this.add(o);let r=new on(vs,Ms,t,e);r.layers=this.layers,this.add(r);let a=new on(vs,Ms,t,e);a.layers=this.layers,this.add(a);let l=new on(vs,Ms,t,e);l.layers=this.layers,this.add(l);let c=new on(vs,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=E,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Vr=class extends mn{constructor(t,e,i,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cc=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),o=new Ye({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Zn});o.uniforms.tEquirect.value=e;let r=new x(s,o),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=Yn),new lc(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}},sl=new H,ku=new H,Vu=new jt,ci=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sl.subVectors(i,e).cross(ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(sl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vu.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Qn,pr=new H,vo=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,o=new ci,r=new ci){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi){let i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],E=s[10],m=s[11],p=s[12],T=s[13],A=s[14],y=s[15];if(i[0].setComponents(l-o,f-c,m-u,y-p).normalize(),i[1].setComponents(l+o,f+c,m+u,y+p).normalize(),i[2].setComponents(l+r,f+h,m+g,y+T).normalize(),i[3].setComponents(l-r,f-h,m-g,y-T).normalize(),i[4].setComponents(l-a,f-d,m-E,y-A).normalize(),e===hi)i[5].setComponents(l+a,f+d,m+E,y+A).normalize();else if(e===Lr)i[5].setComponents(a,d,E,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function y0(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.__noRaf(s)}return{start:function(){t!==!0&&e!==null&&(i=n.__noRaf(s),t=!0)},stop:function(){n.__noCaf(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Wu(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],E=d[u];E.start<=g.start+g.count+1?g.count=Math.max(g.count,E.start+E.count-g.start):(++f,d[f]=E)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let E=d[u];n.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var et=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],g=[],E=[],m=[];for(let p=0;p<h;p++){let T=p*f-r;for(let A=0;A<c;A++){let y=A*d-o;g.push(y,-T,0),E.push(0,0,1),m.push(A/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let A=T+c*p,y=T+c*(p+1),C=T+1+c*(p+1),F=T+1+c*p;u.push(A,y,F),u.push(y,C,F)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(E,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,Yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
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
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Vp=`struct PhysicalMaterial {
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
}`,Wp=`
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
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
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,K1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,rm=`#define LAMBERT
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
}`,am=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,Em=`#define TOON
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
}`,ym=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Xu,alphahash_pars_fragment:qu,alphamap_fragment:Yu,alphamap_pars_fragment:Zu,alphatest_fragment:$u,alphatest_pars_fragment:Ju,aomap_fragment:Ku,aomap_pars_fragment:Qu,batching_pars_vertex:ju,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:op,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:hp,color_pars_fragment:dp,color_pars_vertex:fp,color_vertex:up,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:Ep,displacementmap_vertex:yp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Tp,colorspace_fragment:vp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:_p,envmap_pars_fragment:wp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Up,envmap_vertex:Rp,fog_vertex:Fp,fog_pars_vertex:Cp,fog_fragment:Pp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Hp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Bp,lights_toon_fragment:Np,lights_toon_pars_fragment:Op,lights_phong_fragment:zp,lights_phong_pars_fragment:Gp,lights_physical_fragment:kp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Jp,map_fragment:Kp,map_pars_fragment:Qp,map_particle_fragment:jp,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:s1,morphnormal_vertex:o1,morphtarget_pars_vertex:r1,morphtarget_vertex:a1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:h1,normal_pars_vertex:d1,normal_vertex:f1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:E1,opaque_fragment:y1,packing:A1,premultiplied_alpha_fragment:T1,project_vertex:v1,dithering_fragment:M1,dithering_pars_fragment:S1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:w1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:R1,shadowmap_vertex:F1,shadowmask_pars_fragment:C1,skinbase_vertex:P1,skinning_pars_vertex:I1,skinning_vertex:D1,skinnormal_vertex:H1,specularmap_fragment:x1,specularmap_pars_fragment:L1,tonemapping_fragment:B1,tonemapping_pars_fragment:U1,transmission_fragment:N1,transmission_pars_fragment:O1,uv_pars_fragment:z1,uv_pars_vertex:G1,uv_vertex:k1,worldpos_vertex:V1,background_vert:W1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:Y1,cube_vert:Z1,cube_frag:$1,depth_vert:J1,depth_frag:K1,distanceRGBA_vert:Q1,distanceRGBA_frag:j1,equirect_vert:tm,equirect_frag:em,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:om,meshlambert_vert:rm,meshlambert_frag:am,meshmatcap_vert:lm,meshmatcap_frag:cm,meshnormal_vert:hm,meshnormal_frag:dm,meshphong_vert:fm,meshphong_frag:um,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:Em,points_vert:ym,points_frag:Am,shadow_vert:Tm,shadow_frag:vm,sprite_vert:Mm,sprite_frag:Sm},Et={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Wn={basic:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new K(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:fn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:fn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new K(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:fn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:fn([Et.points,Et.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:fn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:fn([Et.common,Et.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:fn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:fn([Et.sprite,Et.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:fn([Et.common,Et.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:fn([Et.lights,Et.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Wn.physical={uniforms:fn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var mr={r:0,b:0,g:0},Yi=new jn,_m=new se;function wm(n,t,e,i,s,o,r){let a=new K(0),l=o===!0?0:1,c,h,d=null,f=0,u=null;function g(T){let A=T.isScene===!0?T.background:null;return A&&A.isTexture&&(A=(T.backgroundBlurriness>0?e:t).get(A)),A}function E(T){let A=!1,y=g(T);y===null?p(a,l):y&&y.isColor&&(p(y,1),A=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,A){let y=g(A);y&&(y.isCubeTexture||y.mapping===ra)?(h===void 0&&(h=new x(new tn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:zs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,F,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(A.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(Yi)),h.material.toneMapped=pe.getTransfer(y.colorSpace)!==Se,(d!==y||f!==y.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,u=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new x(new et(2,2),new Ye({name:"BackgroundMaterial",uniforms:zs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=pe.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,A){T.getRGB(mr,E0(n)),i.buffers.color.setClear(mr.r,mr.g,mr.b,A,r)}return{getClearColor:function(){return a},setClearColor:function(T,A=1){a.set(T),l=A,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:E,addToRenderList:m}}function bm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),o=s,r=!1;function a(S,D,O,G,B){let Y=!1,V=d(G,O,D);o!==V&&(o=V,c(o.object)),Y=u(S,G,O,B),Y&&g(S,G,O,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,y(S,D,O,G),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,D,O){let G=O.wireframe===!0,B=i[S.id];B===void 0&&(B={},i[S.id]=B);let Y=B[D.id];Y===void 0&&(Y={},B[D.id]=Y);let V=Y[G];return V===void 0&&(V=f(l()),Y[G]=V),V}function f(S){let D=[],O=[],G=[];for(let B=0;B<e;B++)D[B]=0,O[B]=0,G[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:G,object:S,attributes:{},index:null}}function u(S,D,O,G){let B=o.attributes,Y=D.attributes,V=0,st=O.getAttributes();for(let W in st)if(st[W].location>=0){let gt=B[W],Ft=Y[W];if(Ft===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Ft=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Ft=S.instanceColor)),gt===void 0||gt.attribute!==Ft||Ft&&gt.data!==Ft.data)return!0;V++}return o.attributesNum!==V||o.index!==G}function g(S,D,O,G){let B={},Y=D.attributes,V=0,st=O.getAttributes();for(let W in st)if(st[W].location>=0){let gt=Y[W];gt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor));let Ft={};Ft.attribute=gt,gt&&gt.data&&(Ft.data=gt.data),B[W]=Ft,V++}o.attributes=B,o.attributesNum=V,o.index=G}function E(){let S=o.newAttributes;for(let D=0,O=S.length;D<O;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){let O=o.newAttributes,G=o.enabledAttributes,B=o.attributeDivisors;O[S]=1,G[S]===0&&(n.enableVertexAttribArray(S),G[S]=1),B[S]!==D&&(n.vertexAttribDivisor(S,D),B[S]=D)}function T(){let S=o.newAttributes,D=o.enabledAttributes;for(let O=0,G=D.length;O<G;O++)D[O]!==S[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function A(S,D,O,G,B,Y,V){V===!0?n.vertexAttribIPointer(S,D,O,B,Y):n.vertexAttribPointer(S,D,O,G,B,Y)}function y(S,D,O,G){E();let B=G.attributes,Y=O.getAttributes(),V=D.defaultAttributeValues;for(let st in Y){let W=Y[st];if(W.location>=0){let at=B[st];if(at===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),at!==void 0){let gt=at.normalized,Ft=at.itemSize,Zt=t.get(at);if(Zt===void 0)continue;let re=Zt.buffer,$=Zt.type,lt=Zt.bytesPerElement,Pt=$===n.INT||$===n.UNSIGNED_INT||at.gpuType===Vc;if(at.isInterleavedBufferAttribute){let yt=at.data,Wt=yt.stride,$t=at.offset;if(yt.isInstancedInterleavedBuffer){for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie,yt.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ie=0;ie<W.locationSize;ie++)m(W.location+ie);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ie=0;ie<W.locationSize;ie++)A(W.location+ie,Ft/W.locationSize,$,gt,Wt*lt,($t+Ft/W.locationSize*ie)*lt,Pt)}else{if(at.isInstancedBufferAttribute){for(let yt=0;yt<W.locationSize;yt++)p(W.location+yt,at.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let yt=0;yt<W.locationSize;yt++)m(W.location+yt);n.bindBuffer(n.ARRAY_BUFFER,re);for(let yt=0;yt<W.locationSize;yt++)A(W.location+yt,Ft/W.locationSize,$,gt,Ft*lt,Ft/W.locationSize*yt*lt,Pt)}}else if(V!==void 0){let gt=V[st];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(W.location,gt);break;case 3:n.vertexAttrib3fv(W.location,gt);break;case 4:n.vertexAttrib4fv(W.location,gt);break;default:n.vertexAttrib1fv(W.location,gt)}}}}T()}function C(){P();for(let S in i){let D=i[S];for(let O in D){let G=D[O];for(let B in G)h(G[B].object),delete G[B];delete D[O]}delete i[S]}}function F(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let O in D){let G=D[O];for(let B in G)h(G[B].object),delete G[B];delete D[O]}delete i[S.id]}function w(S){for(let D in i){let O=i[D];if(O[S.id]===void 0)continue;let G=O[S.id];for(let B in G)h(G[B].object),delete G[B];delete O[S.id]}}function P(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:F,releaseStatesOfProgram:w,initAttributes:E,enableAttribute:m,disableUnusedAttributes:T}}function Rm(n,t,e){let i;function s(c){i=c}function o(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let g=0;for(let E=0;E<d;E++)g+=h[E]*f[E];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fm(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Pn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let P=w===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==fi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Nn&&!P)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,F=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:E,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:y,vertexTextures:C,maxSamples:F}}function Cm(n){let t=this,e=null,i=0,s=!1,o=!1,r=new ci,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,E=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{let T=o?0:i,A=T*4,y=p.clippingState||null;l.value=y,y=h(g,f,A,u);for(let C=0;C!==A;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let E=d!==null?d.length:0,m=null;if(E!==0){if(m=l.value,g!==!0||m===null){let p=u+E*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,y=u;A!==E;++A,y+=4)r.copy(d[A]).applyMatrix4(T,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,m}}function Pm(n){let t=new WeakMap;function e(r,a){return a===Fl?r.mapping=Ls:a===Cl&&(r.mapping=Bs),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===Fl||a===Cl)if(t.has(r)){let l=t.get(r).texture;return e(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new cc(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var Gs=class extends kr{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cs=4,dd=[.125,.215,.35,.446,.526,.582],Ki=20,ol=new Gs,fd=new K,rl=null,al=0,ll=0,cl=!1,$i=(1+Math.sqrt(5))/2,Ss=1/$i,ud=[new H(-$i,Ss,0),new H($i,Ss,0),new H(-Ss,0,$i),new H(Ss,0,$i),new H(0,$i,-Ss),new H(0,$i,Ss),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Wr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){rl=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rl,al,ll),this._renderer.xr.enabled=cl,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rl=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:gn,format:Pn,colorSpace:Bi,depthBuffer:!1},s=pd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(t,e,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(o)),this._blurMaterial=Dm(o,t,e)}return s}_compileMaterial(t){let e=new x(this._lodPlanes[0],t);this._renderer.compile(e,ol)}_sceneToCubeUV(t,e,i,s){let a=new on(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(fd),h.toneMapping=$n,h.autoClear=!1;let u=new Gt({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new x(new tn,u),E=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,E=!0):(u.color.copy(fd),E=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):T===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let A=this._cubeSize;gr(s,T*A,p>2?A:0,A,A),h.setRenderTarget(s),E&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ls||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new x(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;let l=this._cubeSize;gr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,ol)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ud[(s-o-1)%ud.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new x(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*Ki-1),E=o/g,m=isFinite(o)?1+Math.floor(h*E):Ki;m>Ki&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let p=[],T=0;for(let w=0;w<Ki;++w){let P=w/E,b=Math.exp(-P*P/2);p.push(b),w===0?T+=b:w<m&&(T+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:A}=this;f.dTheta.value=g,f.mipInt.value=A-i;let y=this._sizeLods[s],C=3*y*(s>A-Cs?s-A+Cs:0),F=4*(this._cubeSize-y);gr(e,C,F,3*y,2*y),l.setRenderTarget(e),l.render(d,ol)}};function Im(n){let t=[],e=[],i=[],s=n,o=n-Cs+1+dd.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);e.push(a);let l=1/a;r>n-Cs?l=dd[r-n+Cs-1]:r===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,E=3,m=2,p=1,T=new Float32Array(E*g*u),A=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let F=0;F<u;F++){let w=F%3*2/3-1,P=F>2?0:-1,b=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];T.set(b,E*g*F),A.set(f,m*g*F);let S=[F,F,F,F,F,F];y.set(S,p*g*F)}let C=new Ce;C.setAttribute("position",new We(T,E)),C.setAttribute("uv",new We(A,m)),C.setAttribute("faceIndex",new We(y,p)),t.push(C),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function pd(n,t,e){let i=new je(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dm(n,t,e){let i=new Float32Array(Ki),s=new H(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function md(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function gd(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function Hm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fl||l===Cl,h=l===Ls||l===Bs;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Wr(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Wr(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function xm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&uo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lm(n,t,e,i){let s={},o=new WeakMap;function r(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let E=f.morphAttributes[g];for(let m=0,p=E.length;m<p;m++)t.remove(E[m])}f.removeEventListener("dispose",r),delete s[f.id];let u=o.get(f);u&&(t.remove(u),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let E=u[g];for(let m=0,p=E.length;m<p;m++)t.update(E[m],n.ARRAY_BUFFER)}}function c(d){let f=[],u=d.index,g=d.attributes.position,E=0;if(u!==null){let T=u.array;E=u.version;for(let A=0,y=T.length;A<y;A+=3){let C=T[A+0],F=T[A+1],w=T[A+2];f.push(C,F,F,w,w,C)}}else if(g!==void 0){let T=g.array;E=g.version;for(let A=0,y=T.length/3-1;A<y;A+=3){let C=A+0,F=A+1,w=A+2;f.push(C,F,F,w,w,C)}}else return;let m=new(m0(f)?Gr:Os)(f,1);m.version=E;let p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){let f=o.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Bm(n,t,e){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,u){n.drawElements(i,u,o,f*r),e.update(u,i,1)}function c(f,u,g){g!==0&&(n.drawElementsInstanced(i,u,o,f*r,g),e.update(u,i,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function d(f,u,g,E){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/r,u[p],E[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,o,f,0,E,0,g);let p=0;for(let T=0;T<g;T++)p+=u[T]*E[T];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Um(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Nm(n,t,e){let i=new WeakMap,s=new Ee;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],A=0;u===!0&&(A=1),g===!0&&(A=2),E===!0&&(A=3);let y=a.attributes.position.count*A,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let F=new Float32Array(y*C*4*d),w=new Or(F,y,C,d);w.type=Nn,w.needsUpdate=!0;let P=A*4;for(let S=0;S<d;S++){let D=m[S],O=p[S],G=T[S],B=y*C*4*S;for(let Y=0;Y<D.count;Y++){let V=Y*P;u===!0&&(s.fromBufferAttribute(D,Y),F[B+V+0]=s.x,F[B+V+1]=s.y,F[B+V+2]=s.z,F[B+V+3]=0),g===!0&&(s.fromBufferAttribute(O,Y),F[B+V+4]=s.x,F[B+V+5]=s.y,F[B+V+6]=s.z,F[B+V+7]=0),E===!0&&(s.fromBufferAttribute(G,Y),F[B+V+8]=s.x,F[B+V+9]=s.y,F[B+V+10]=s.z,F[B+V+11]=G.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new rt(y,C)},i.set(a,f),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let E=0;E<c.length;E++)u+=c[E];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function Om(n,t,e,i){let s=new WeakMap;function o(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}var ks=class extends mn{constructor(t,e,i,s,o,r,a,l,c,h=Is){if(h!==Is&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Is&&(i=ui),i===void 0&&h===Ns&&(i=Us),super(null,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},A0=new mn,Ed=new ks(1,1),T0=new Or,v0=new ac,M0=new Vr,yd=[],Ad=[],Td=new Float32Array(16),vd=new Float32Array(9),Md=new Float32Array(4);function $s(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=yd[s];if(o===void 0&&(o=new Float32Array(s),yd[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function la(n,t){let e=Ad[t];e===void 0&&(e=new Int32Array(t),Ad[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function km(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function Vm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function Wm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;Md.set(i),n.uniformMatrix2fv(this.addr,!1,Md),Je(e,i)}}function Xm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;vd.set(i),n.uniformMatrix3fv(this.addr,!1,vd),Je(e,i)}}function qm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;Td.set(i),n.uniformMatrix4fv(this.addr,!1,Td),Je(e,i)}}function Ym(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function $m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function Jm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function Km(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Qm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function jm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function t2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function e2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Ed.compareFunction=p0,o=Ed):o=A0,e.setTexture2D(t||o,s)}function n2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||v0,s)}function i2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||M0,s)}function s2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||T0,s)}function o2(n){switch(n){case 5126:return zm;case 35664:return Gm;case 35665:return km;case 35666:return Vm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return Zm;case 35668:case 35672:return $m;case 35669:case 35673:return Jm;case 5125:return Km;case 36294:return Qm;case 36295:return jm;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}function r2(n,t){n.uniform1fv(this.addr,t)}function a2(n,t){let e=$s(t,this.size,2);n.uniform2fv(this.addr,e)}function l2(n,t){let e=$s(t,this.size,3);n.uniform3fv(this.addr,e)}function c2(n,t){let e=$s(t,this.size,4);n.uniform4fv(this.addr,e)}function h2(n,t){let e=$s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function d2(n,t){let e=$s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f2(n,t){let e=$s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function u2(n,t){n.uniform1iv(this.addr,t)}function p2(n,t){n.uniform2iv(this.addr,t)}function m2(n,t){n.uniform3iv(this.addr,t)}function g2(n,t){n.uniform4iv(this.addr,t)}function E2(n,t){n.uniform1uiv(this.addr,t)}function y2(n,t){n.uniform2uiv(this.addr,t)}function A2(n,t){n.uniform3uiv(this.addr,t)}function T2(n,t){n.uniform4uiv(this.addr,t)}function v2(n,t,e){let i=this.cache,s=t.length,o=la(e,s);$e(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||A0,o[r])}function M2(n,t,e){let i=this.cache,s=t.length,o=la(e,s);$e(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||v0,o[r])}function S2(n,t,e){let i=this.cache,s=t.length,o=la(e,s);$e(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||M0,o[r])}function _2(n,t,e){let i=this.cache,s=t.length,o=la(e,s);$e(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||T0,o[r])}function w2(n){switch(n){case 5126:return r2;case 35664:return a2;case 35665:return l2;case 35666:return c2;case 35674:return h2;case 35675:return d2;case 35676:return f2;case 5124:case 35670:return u2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return E2;case 36294:return y2;case 36295:return A2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return _2}}var hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o2(e.type)}},dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w2(e.type)}},fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(t,e[a.id],i)}}},hl=/(\w+)(\])?(\[|\.)?/g;function Sd(n,t){n.seq.push(t),n.map[t.id]=t}function b2(n,t,e){let i=n.name,s=i.length;for(hl.lastIndex=0;;){let o=hl.exec(i),r=hl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Sd(e,c===void 0?new hc(a,n,t):new dc(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new fc(a),Sd(e,d)),e=d}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);b2(o,r,this)}}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){let a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let r=t[s];r.id in e&&i.push(r)}return i}};function _d(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var R2=37297,F2=0;function C2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}var wd=new jt;function P2(n){pe._getMatrix(wd,pe.workingColorSpace,n);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case aa:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+C2(n.getShaderSource(t),r)}else return s}function I2(n,t){let e=P2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D2(n,t){let e;switch(t){case su:e="Linear";break;case ou:e="Reinhard";break;case ru:e="Cineon";break;case au:e="ACESFilmic";break;case cu:e="AgX";break;case hu:e="Neutral";break;case lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Er=new H;function H2(){pe.getLuminanceCoefficients(Er);let n=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function L2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function B2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function po(n){return n!==""}function Rd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U2=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(n){return n.replace(U2,O2)}var N2=new Map;function O2(n,t){let e=ee[t];if(e===void 0){let i=N2.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}var z2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(n){return n.replace(z2,G2)}function G2(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Pd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function k2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===e0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function V2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ls:case Bs:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bs:t="ENVMAP_MODE_REFRACTION";break}return t}function X2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case n0:t="ENVMAP_BLENDING_MULTIPLY";break;case nu:t="ENVMAP_BLENDING_MIX";break;case iu:t="ENVMAP_BLENDING_ADD";break}return t}function q2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Y2(n,t,e,i){let s=n.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,l=k2(e),c=V2(e),h=W2(e),d=X2(e),f=q2(e),u=x2(e),g=L2(o),E=s.createProgram(),m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(po).join(`
`),p.length>0&&(p+=`
`)):(m=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?ee.tonemapping_pars_fragment:"",e.toneMapping!==$n?D2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,I2("linearToOutputTexel",e.outputColorSpace),H2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),r=uc(r),r=Rd(r,e),r=Fd(r,e),a=uc(a),a=Rd(a,e),a=Fd(a,e),r=Cd(r),a=Cd(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=T+m+r,y=T+p+a,C=_d(s,s.VERTEX_SHADER,A),F=_d(s,s.FRAGMENT_SHADER,y);s.attachShader(E,C),s.attachShader(E,F),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function w(D){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(E).trim(),G=s.getShaderInfoLog(C).trim(),B=s.getShaderInfoLog(F).trim(),Y=!0,V=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,C,F);else{let st=bd(s,C,"vertex"),W=bd(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+st+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(G===""||B==="")&&(V=!1);V&&(D.diagnostics={runnable:Y,programLog:O,vertexShader:{log:G,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(C),s.deleteShader(F),P=new Hs(s,E),b=B2(s,E)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(E,R2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F2++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=C,this.fragmentShader=F,this}var Z2=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mc(t),e.set(t,i)),i}},mc=class{constructor(t){this.id=Z2++,this.code=t,this.usedTimes=0}};function $2(n,t,e,i,s,o,r){let a=new zr,l=new pc,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,D,O,G){let B=O.fog,Y=G.geometry,V=b.isMeshStandardMaterial?O.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),W=st&&st.mapping===ra?st.image.height:null,at=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ft=gt!==void 0?gt.length:0,Zt=0;Y.morphAttributes.position!==void 0&&(Zt=1),Y.morphAttributes.normal!==void 0&&(Zt=2),Y.morphAttributes.color!==void 0&&(Zt=3);let re,$,lt,Pt;if(at){let Me=Wn[at];re=Me.vertexShader,$=Me.fragmentShader}else re=b.vertexShader,$=b.fragmentShader,l.update(b),lt=l.getVertexShaderID(b),Pt=l.getFragmentShaderID(b);let yt=n.getRenderTarget(),Wt=n.state.buffers.depth.getReversed(),$t=G.isInstancedMesh===!0,ie=G.isBatchedMesh===!0,Ue=!!b.map,fe=!!b.matcap,Ve=!!st,z=!!b.aoMap,Rn=!!b.lightMap,ae=!!b.bumpMap,le=!!b.normalMap,kt=!!b.displacementMap,Ie=!!b.emissiveMap,zt=!!b.metalnessMap,I=!!b.roughnessMap,_=b.anisotropy>0,k=b.clearcoat>0,Q=b.dispersion>0,nt=b.iridescence>0,J=b.sheen>0,Ut=b.transmission>0,Tt=_&&!!b.anisotropyMap,_t=k&&!!b.clearcoatMap,ue=k&&!!b.clearcoatNormalMap,ht=k&&!!b.clearcoatRoughnessMap,wt=nt&&!!b.iridescenceMap,Vt=nt&&!!b.iridescenceThicknessMap,qt=J&&!!b.sheenColorMap,bt=J&&!!b.sheenRoughnessMap,ce=!!b.specularMap,te=!!b.specularColorMap,Re=!!b.specularIntensityMap,L=Ut&&!!b.transmissionMap,At=Ut&&!!b.thicknessMap,Z=!!b.gradientMap,j=!!b.alphaMap,St=b.alphaTest>0,vt=!!b.alphaHash,Kt=!!b.extensions,ze=$n;b.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(ze=n.toneMapping);let ln={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:$,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:Pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:ie,batchingColor:ie&&G._colorsTexture!==null,instancing:$t,instancingColor:$t&&G.instanceColor!==null,instancingMorph:$t&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Bi,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:fe,envMap:Ve,envMapMode:Ve&&st.mapping,envMapCubeUVHeight:W,aoMap:z,lightMap:Rn,bumpMap:ae,normalMap:le,displacementMap:f&&kt,emissiveMap:Ie,normalMapObjectSpace:le&&b.normalMapType===pu,normalMapTangentSpace:le&&b.normalMapType===u0,metalnessMap:zt,roughnessMap:I,anisotropy:_,anisotropyMap:Tt,clearcoat:k,clearcoatMap:_t,clearcoatNormalMap:ue,clearcoatRoughnessMap:ht,dispersion:Q,iridescence:nt,iridescenceMap:wt,iridescenceThicknessMap:Vt,sheen:J,sheenColorMap:qt,sheenRoughnessMap:bt,specularMap:ce,specularColorMap:te,specularIntensityMap:Re,transmission:Ut,transmissionMap:L,thicknessMap:At,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Ci&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:St,alphaHash:vt,combine:b.combine,mapUv:Ue&&E(b.map.channel),aoMapUv:z&&E(b.aoMap.channel),lightMapUv:Rn&&E(b.lightMap.channel),bumpMapUv:ae&&E(b.bumpMap.channel),normalMapUv:le&&E(b.normalMap.channel),displacementMapUv:kt&&E(b.displacementMap.channel),emissiveMapUv:Ie&&E(b.emissiveMap.channel),metalnessMapUv:zt&&E(b.metalnessMap.channel),roughnessMapUv:I&&E(b.roughnessMap.channel),anisotropyMapUv:Tt&&E(b.anisotropyMap.channel),clearcoatMapUv:_t&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&E(b.sheenRoughnessMap.channel),specularMapUv:ce&&E(b.specularMap.channel),specularColorMapUv:te&&E(b.specularColorMap.channel),specularIntensityMapUv:Re&&E(b.specularIntensityMap.channel),transmissionMapUv:L&&E(b.transmissionMap.channel),thicknessMapUv:At&&E(b.thicknessMap.channel),alphaMapUv:j&&E(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(le||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Y.attributes.uv&&(Ue||j),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Wt,skinning:G.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:Zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&pe.getTransfer(b.map.colorSpace)===Se,decodeVideoTextureEmissive:Ie&&b.emissiveMap.isVideoTexture===!0&&pe.getTransfer(b.emissiveMap.colorSpace)===Se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===he,flipSided:b.side===Qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Kt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&b.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(T(S,b),A(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function T(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function A(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=g[b.type],D;if(S){let O=Wn[S];D=Zs.clone(O.uniforms)}else D=b.uniforms;return D}function C(b,S){let D;for(let O=0,G=h.length;O<G;O++){let B=h[O];if(B.cacheKey===S){D=B,++D.usedTimes;break}}return D===void 0&&(D=new Y2(n,S,b,o),h.push(D)),D}function F(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:F,releaseShaderCache:w,programs:h,dispose:P}}function J2(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function K2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Id(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dd(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d,f,u,g,E,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:E,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=E,p.group=m),t++,p}function a(d,f,u,g,E,m){let p=r(d,f,u,g,E,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,g,E,m){let p=r(d,f,u,g,E,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||K2),i.length>1&&i.sort(f||Id),s.length>1&&s.sort(f||Id)}function h(){for(let d=t,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function Q2(){let n=new WeakMap;function t(i,s){let o=n.get(i),r;return o===void 0?(r=new Dd,n.set(i,[r])):s>=o.length?(r=new Dd,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function j2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new K};break;case"SpotLight":e={position:new H,direction:new H,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new K,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new K,groundColor:new K};break;case"RectAreaLight":e={color:new K,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function tg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var eg=0;function ng(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ig(n){let t=new j2,e=tg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,o=new se,r=new se;function a(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,g=0,E=0,m=0,p=0,T=0,A=0,y=0,C=0,F=0,w=0;c.sort(ng);for(let b=0,S=c.length;b<S;b++){let D=c[b],O=D.color,G=D.intensity,B=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*G,d+=O.g*G,f+=O.b*G;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],G);w++}else if(D.isDirectionalLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let st=D.shadow,W=e.get(D);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,i.directionalShadow[u]=W,i.directionalShadowMap[u]=Y,i.directionalShadowMatrix[u]=D.shadow.matrix,T++}i.directional[u]=V,u++}else if(D.isSpotLight){let V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(O).multiplyScalar(G),V.distance=B,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[E]=V;let st=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,st.updateMatrices(D),D.castShadow&&F++),i.spotLightMatrix[E]=st.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,i.spotShadow[E]=W,i.spotShadowMap[E]=Y,y++}E++}else if(D.isRectAreaLight){let V=t.get(D);V.color.copy(O).multiplyScalar(G),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=V,m++}else if(D.isPointLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let st=D.shadow,W=e.get(D);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,W.shadowCameraNear=st.camera.near,W.shadowCameraFar=st.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=D.shadow.matrix,A++}i.point[g]=V,g++}else if(D.isHemisphereLight){let V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(G),V.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==E||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==T||P.numPointShadows!==A||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==w)&&(i.directional.length=u,i.spot.length=E,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=y+C-F,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=w,P.directionalLength=u,P.pointLength=g,P.spotLength=E,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=T,P.numPointShadows=A,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=w,i.version=eg++)}function l(c,h){let d=0,f=0,u=0,g=0,E=0,m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let A=c[p];if(A.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(A.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(A.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(A.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(A.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let y=i.hemi[E];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(m),E++}}}return{setup:a,setupView:l,state:i}}function Hd(n){let t=new ig(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function sg(n){let t=new WeakMap;function e(s,o=0){let r=t.get(s),a;return r===void 0?(a=new Hd(n),t.set(s,[a])):o>=r.length?(a=new Hd(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hi=class extends pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rg=`uniform sampler2D shadow_pass;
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
}`;function ag(n,t,e){let i=new vo,s=new rt,o=new rt,r=new Ee,a=new Hi({depthPacking:Ys}),l=new gc,c={},h=e.maxTextureSize,d={[Pi]:Qe,[Qe]:Pi,[he]:he},f=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:og,fragmentShader:rg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new x(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=e0;let p=this.type;this.render=function(F,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||F.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Zn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=p!==li&&this.type===li,B=p===li&&this.type!==li;for(let Y=0,V=F.length;Y<V;Y++){let st=F[Y],W=st.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let at=W.getFrameExtents();if(s.multiply(at),o.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/at.x),s.x=o.x*at.x,W.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/at.y),s.y=o.y*at.y,W.mapSize.y=o.y)),W.map===null||G===!0||B===!0){let Ft=this.type!==li?{minFilter:_n,magFilter:_n}:{};W.map!==null&&W.map.dispose(),W.map=new je(s.x,s.y,Ft),W.map.texture.name=st.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let gt=W.getViewportCount();for(let Ft=0;Ft<gt;Ft++){let Zt=W.getViewport(Ft);r.set(o.x*Zt.x,o.y*Zt.y,o.x*Zt.z,o.y*Zt.w),O.viewport(r),W.updateMatrices(st,Ft),i=W.getFrustum(),y(w,P,W.camera,st,this.type)}W.isPointLightShadow!==!0&&this.type===li&&T(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,D)};function T(F,w){let P=t.update(E);f.defines.VSM_SAMPLES!==F.blurSamples&&(f.defines.VSM_SAMPLES=F.blurSamples,u.defines.VSM_SAMPLES=F.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new je(s.x,s.y)),f.uniforms.shadow_pass.value=F.map.texture,f.uniforms.resolution.value=F.mapSize,f.uniforms.radius.value=F.radius,n.setRenderTarget(F.mapPass),n.clear(),n.renderBufferDirect(w,null,P,f,E,null),u.uniforms.shadow_pass.value=F.mapPass.texture,u.uniforms.resolution.value=F.mapSize,u.uniforms.radius.value=F.radius,n.setRenderTarget(F.map),n.clear(),n.renderBufferDirect(w,null,P,u,E,null)}function A(F,w,P,b){let S=null,D=P.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let O=S.uuid,G=w.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let Y=B[G];Y===void 0&&(Y=S.clone(),B[G]=Y,w.addEventListener("dispose",C)),S=Y}if(S.visible=w.visible,S.wireframe=w.wireframe,b===li?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:d[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=n.properties.get(S);O.light=P}return S}function y(F,w,P,b,S){if(F.visible===!1)return;if(F.layers.test(w.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&S===li)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,F.matrixWorld);let G=t.update(F),B=F.material;if(Array.isArray(B)){let Y=G.groups;for(let V=0,st=Y.length;V<st;V++){let W=Y[V],at=B[W.materialIndex];if(at&&at.visible){let gt=A(F,at,b,S);F.onBeforeShadow(n,F,w,P,G,gt,W),n.renderBufferDirect(P,null,G,gt,F,W),F.onAfterShadow(n,F,w,P,G,gt,W)}}}else if(B.visible){let Y=A(F,B,b,S);F.onBeforeShadow(n,F,w,P,G,Y,null),n.renderBufferDirect(P,null,G,Y,F,null),F.onAfterShadow(n,F,w,P,G,Y,null)}}let O=F.children;for(let G=0,B=O.length;G<B;G++)y(O[G],w,P,b,S)}function C(F){F.target.removeEventListener("dispose",C);for(let P in c){let b=c[P],S=F.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var lg={[vl]:Ml,[Sl]:bl,[_l]:Rl,[xs]:wl,[Ml]:vl,[bl]:Sl,[Rl]:_l,[wl]:xs};function cg(n,t){function e(){let L=!1,At=new Ee,Z=null,j=new Ee(0,0,0,0);return{setMask:function(St){Z!==St&&!L&&(n.colorMask(St,St,St,St),Z=St)},setLocked:function(St){L=St},setClear:function(St,vt,Kt,ze,ln){ln===!0&&(St*=ze,vt*=ze,Kt*=ze),At.set(St,vt,Kt,ze),j.equals(At)===!1&&(n.clearColor(St,vt,Kt,ze),j.copy(At))},reset:function(){L=!1,Z=null,j.set(-1,0,0,0)}}}function i(){let L=!1,At=!1,Z=null,j=null,St=null;return{setReversed:function(vt){if(At!==vt){let Kt=t.get("EXT_clip_control");At?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let ze=St;St=null,this.setClear(ze)}At=vt},getReversed:function(){return At},setTest:function(vt){vt?yt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(vt){Z!==vt&&!L&&(n.depthMask(vt),Z=vt)},setFunc:function(vt){if(At&&(vt=lg[vt]),j!==vt){switch(vt){case vl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case Sl:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=vt}},setLocked:function(vt){L=vt},setClear:function(vt){St!==vt&&(At&&(vt=1-vt),n.clearDepth(vt),St=vt)},reset:function(){L=!1,Z=null,j=null,St=null,At=!1}}}function s(){let L=!1,At=null,Z=null,j=null,St=null,vt=null,Kt=null,ze=null,ln=null;return{setTest:function(Me){L||(Me?yt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(Me){At!==Me&&!L&&(n.stencilMask(Me),At=Me)},setFunc:function(Me,Hn,ei){(Z!==Me||j!==Hn||St!==ei)&&(n.stencilFunc(Me,Hn,ei),Z=Me,j=Hn,St=ei)},setOp:function(Me,Hn,ei){(vt!==Me||Kt!==Hn||ze!==ei)&&(n.stencilOp(Me,Hn,ei),vt=Me,Kt=Hn,ze=ei)},setLocked:function(Me){L=Me},setClear:function(Me){ln!==Me&&(n.clearStencil(Me),ln=Me)},reset:function(){L=!1,At=null,Z=null,j=null,St=null,vt=null,Kt=null,ze=null,ln=null}}}let o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,u=[],g=null,E=!1,m=null,p=null,T=null,A=null,y=null,C=null,F=null,w=new K(0,0,0),P=0,b=!1,S=null,D=null,O=null,G=null,B=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,st=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=st>=2);let at=null,gt={},Ft=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),re=new Ee().fromArray(Ft),$=new Ee().fromArray(Zt);function lt(L,At,Z,j){let St=new Uint8Array(4),vt=n.createTexture();n.bindTexture(L,vt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<Z;Kt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(At+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return vt}let Pt={};Pt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),yt(n.DEPTH_TEST),r.setFunc(xs),ae(!1),le(Bh),yt(n.CULL_FACE),z(Zn);function yt(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Wt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function $t(L,At){return d[L]!==At?(n.bindFramebuffer(L,At),d[L]=At,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=At),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=At),!0):!1}function ie(L,At){let Z=u,j=!1;if(L){Z=f.get(At),Z===void 0&&(Z=[],f.set(At,Z));let St=L.textures;if(Z.length!==St.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Kt=St.length;vt<Kt;vt++)Z[vt]=n.COLOR_ATTACHMENT0+vt;Z.length=St.length,j=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,j=!0);j&&n.drawBuffers(Z)}function Ue(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let fe={[Ji]:n.FUNC_ADD,[Of]:n.FUNC_SUBTRACT,[zf]:n.FUNC_REVERSE_SUBTRACT};fe[Gf]=n.MIN,fe[kf]=n.MAX;let Ve={[Vf]:n.ZERO,[Wf]:n.ONE,[Xf]:n.SRC_COLOR,[Al]:n.SRC_ALPHA,[Kf]:n.SRC_ALPHA_SATURATE,[$f]:n.DST_COLOR,[Yf]:n.DST_ALPHA,[qf]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[Jf]:n.ONE_MINUS_DST_COLOR,[Zf]:n.ONE_MINUS_DST_ALPHA,[Qf]:n.CONSTANT_COLOR,[jf]:n.ONE_MINUS_CONSTANT_COLOR,[tu]:n.CONSTANT_ALPHA,[eu]:n.ONE_MINUS_CONSTANT_ALPHA};function z(L,At,Z,j,St,vt,Kt,ze,ln,Me){if(L===Zn){E===!0&&(Wt(n.BLEND),E=!1);return}if(E===!1&&(yt(n.BLEND),E=!0),L!==Nf){if(L!==m||Me!==b){if((p!==Ji||y!==Ji)&&(n.blendEquation(n.FUNC_ADD),p=Ji,y=Ji),Me)switch(L){case Ci:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rn:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,A=null,C=null,F=null,w.set(0,0,0),P=0,m=L,b=Me}return}St=St||At,vt=vt||Z,Kt=Kt||j,(At!==p||St!==y)&&(n.blendEquationSeparate(fe[At],fe[St]),p=At,y=St),(Z!==T||j!==A||vt!==C||Kt!==F)&&(n.blendFuncSeparate(Ve[Z],Ve[j],Ve[vt],Ve[Kt]),T=Z,A=j,C=vt,F=Kt),(ze.equals(w)===!1||ln!==P)&&(n.blendColor(ze.r,ze.g,ze.b,ln),w.copy(ze),P=ln),m=L,b=!1}function Rn(L,At){L.side===he?Wt(n.CULL_FACE):yt(n.CULL_FACE);let Z=L.side===Qe;At&&(Z=!Z),ae(Z),L.blending===Ci&&L.transparent===!1?z(Zn):z(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),o.setMask(L.colorWrite);let j=L.stencilWrite;a.setTest(j),j&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ie(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(L){S!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),S=L)}function le(L){L!==Bf?(yt(n.CULL_FACE),L!==D&&(L===Bh?n.cullFace(n.BACK):L===Uf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),D=L}function kt(L){L!==O&&(V&&n.lineWidth(L),O=L)}function Ie(L,At,Z){L?(yt(n.POLYGON_OFFSET_FILL),(G!==At||B!==Z)&&(n.polygonOffset(At,Z),G=At,B=Z)):Wt(n.POLYGON_OFFSET_FILL)}function zt(L){L?yt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function I(L){L===void 0&&(L=n.TEXTURE0+Y-1),at!==L&&(n.activeTexture(L),at=L)}function _(L,At,Z){Z===void 0&&(at===null?Z=n.TEXTURE0+Y-1:Z=at);let j=gt[Z];j===void 0&&(j={type:void 0,texture:void 0},gt[Z]=j),(j.type!==L||j.texture!==At)&&(at!==Z&&(n.activeTexture(Z),at=Z),n.bindTexture(L,At||Pt[L]),j.type=L,j.texture=At)}function k(){let L=gt[at];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ut(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Vt(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(L){re.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),re.copy(L))}function bt(L){$.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),$.copy(L))}function ce(L,At){let Z=c.get(At);Z===void 0&&(Z=new WeakMap,c.set(At,Z));let j=Z.get(L);j===void 0&&(j=n.getUniformBlockIndex(At,L.name),Z.set(L,j))}function te(L,At){let j=c.get(At).get(L);l.get(At)!==j&&(n.uniformBlockBinding(At,j,L.__bindingPointIndex),l.set(At,j))}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,gt={},d={},f=new WeakMap,u=[],g=null,E=!1,m=null,p=null,T=null,A=null,y=null,C=null,F=null,w=new K(0,0,0),P=0,b=!1,S=null,D=null,O=null,G=null,B=null,re.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:yt,disable:Wt,bindFramebuffer:$t,drawBuffers:ie,useProgram:Ue,setBlending:z,setMaterial:Rn,setFlipSided:ae,setCullFace:le,setLineWidth:kt,setPolygonOffset:Ie,setScissorTest:zt,activeTexture:I,bindTexture:_,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:wt,texImage3D:Vt,updateUBOMapping:ce,uniformBlockBinding:te,texStorage2D:ue,texStorage3D:ht,texSubImage2D:J,texSubImage3D:Ut,compressedTexSubImage2D:Tt,compressedTexSubImage3D:_t,scissor:qt,viewport:bt,reset:Re}}function xd(n,t,e,i){let s=hg(i);switch(e){case a0:return n*t;case c0:return n*t;case h0:return n*t*2;case qc:return n*t/s.components*s.byteLength;case Yc:return n*t/s.components*s.byteLength;case d0:return n*t*2/s.components*s.byteLength;case Zc:return n*t*2/s.components*s.byteLength;case l0:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case $c:return n*t*4/s.components*s.byteLength;case Cr:case Pr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:case xl:return Math.max(n,16)*Math.max(t,8)/4;case Il:case Hl:return Math.max(n,8)*Math.max(t,8)/2;case Ll:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hr:case Ql:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case f0:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ec:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hg(n){switch(n){case fi:case s0:return{byteLength:1,components:1};case Ao:case o0:case gn:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case ui:case Vc:case Nn:return{byteLength:4,components:1};case r0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function dg(n,t,e,i,s,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,_){return u?new OffscreenCanvas(I,_):Ur("canvas")}function E(I,_,k){let Q=1,nt=zt(I);if((nt.width>k||nt.height>k)&&(Q=k/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(Q*nt.width),Ut=Math.floor(Q*nt.height);d===void 0&&(d=g(J,Ut));let Tt=_?g(J,Ut):d;return Tt.width=J,Tt.height=Ut,Tt.getContext("2d").drawImage(I,0,0,J,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Ut+")."),Tt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(I,_,k,Q,nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=_;if(_===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),_===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),_===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),_===n.RGBA){let Ut=nt?aa:pe.getTransfer(Q);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=Ut===Se?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(I,_){let k;return I?_===null||_===ui||_===Us?k=n.DEPTH24_STENCIL8:_===Nn?k=n.DEPTH32F_STENCIL8:_===Ao&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ui||_===Us?k=n.DEPTH_COMPONENT24:_===Nn?k=n.DEPTH_COMPONENT32F:_===Ao&&(k=n.DEPTH_COMPONENT16),k}function C(I,_){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==Yn?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function F(I){let _=I.target;_.removeEventListener("dispose",F),P(_),_.isVideoTexture&&h.delete(_)}function w(I){let _=I.target;_.removeEventListener("dispose",w),S(_)}function P(I){let _=i.get(I);if(_.__webglInit===void 0)return;let k=I.source,Q=f.get(k);if(Q){let nt=Q[_.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(I),Object.keys(Q).length===0&&f.delete(k)}i.remove(I)}function b(I){let _=i.get(I);n.deleteTexture(_.__webglTexture);let k=I.source,Q=f.get(k);delete Q[_.__cacheKey],r.memory.textures--}function S(I){let _=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let nt=0;nt<_.__webglFramebuffer[Q].length;nt++)n.deleteFramebuffer(_.__webglFramebuffer[Q][nt]);else n.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=I.textures;for(let Q=0,nt=k.length;Q<nt;Q++){let J=i.get(k[Q]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),r.memory.textures--),i.remove(k[Q])}i.remove(I)}let D=0;function O(){D=0}function G(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function B(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function Y(I,_){let k=i.get(I);if(I.isVideoTexture&&kt(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,I,_);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function V(I,_){let k=i.get(I);if(I.version>0&&k.__version!==I.version){$(k,I,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function st(I,_){let k=i.get(I);if(I.version>0&&k.__version!==I.version){$(k,I,_);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function W(I,_){let k=i.get(I);if(I.version>0&&k.__version!==I.version){lt(k,I,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let at={[we]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Pl]:n.MIRRORED_REPEAT},gt={[_n]:n.NEAREST,[fu]:n.NEAREST_MIPMAP_NEAREST,[Ko]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},Ft={[mu]:n.NEVER,[vu]:n.ALWAYS,[gu]:n.LESS,[p0]:n.LEQUAL,[Eu]:n.EQUAL,[Tu]:n.GEQUAL,[yu]:n.GREATER,[Au]:n.NOTEQUAL};function Zt(I,_){if(_.type===Nn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Yn||_.magFilter===La||_.magFilter===Ko||_.magFilter===ji||_.minFilter===Yn||_.minFilter===La||_.minFilter===Ko||_.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,at[_.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,at[_.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,at[_.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,gt[_.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,gt[_.minFilter]),_.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ft[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===_n||_.minFilter!==Ko&&_.minFilter!==ji||_.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function re(I,_){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",F));let Q=_.source,nt=f.get(Q);nt===void 0&&(nt={},f.set(Q,nt));let J=B(_);if(J!==I.__cacheKey){nt[J]===void 0&&(nt[J]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,k=!0),nt[J].usedTimes++;let Ut=nt[I.__cacheKey];Ut!==void 0&&(nt[I.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(_)),I.__cacheKey=J,I.__webglTexture=nt[J].texture}return k}function $(I,_,k){let Q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=n.TEXTURE_3D);let nt=re(I,_),J=_.source;e.bindTexture(Q,I.__webglTexture,n.TEXTURE0+k);let Ut=i.get(J);if(J.version!==Ut.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let Tt=pe.getPrimaries(pe.workingColorSpace),_t=_.colorSpace===Xn?null:pe.getPrimaries(_.colorSpace),ue=_.colorSpace===Xn||Tt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ht=E(_.image,!1,s.maxTextureSize);ht=Ie(_,ht);let wt=o.convert(_.format,_.colorSpace),Vt=o.convert(_.type),qt=A(_.internalFormat,wt,Vt,_.colorSpace,_.isVideoTexture);Zt(Q,_);let bt,ce=_.mipmaps,te=_.isVideoTexture!==!0,Re=Ut.__version===void 0||nt===!0,L=J.dataReady,At=C(_,ht);if(_.isDepthTexture)qt=y(_.format===Ns,_.type),Re&&(te?e.texStorage2D(n.TEXTURE_2D,1,qt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,qt,ht.width,ht.height,0,wt,Vt,null));else if(_.isDataTexture)if(ce.length>0){te&&Re&&e.texStorage2D(n.TEXTURE_2D,At,qt,ce[0].width,ce[0].height);for(let Z=0,j=ce.length;Z<j;Z++)bt=ce[Z],te?L&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,bt.width,bt.height,wt,Vt,bt.data):e.texImage2D(n.TEXTURE_2D,Z,qt,bt.width,bt.height,0,wt,Vt,bt.data);_.generateMipmaps=!1}else te?(Re&&e.texStorage2D(n.TEXTURE_2D,At,qt,ht.width,ht.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,wt,Vt,ht.data)):e.texImage2D(n.TEXTURE_2D,0,qt,ht.width,ht.height,0,wt,Vt,ht.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){te&&Re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,qt,ce[0].width,ce[0].height,ht.depth);for(let Z=0,j=ce.length;Z<j;Z++)if(bt=ce[Z],_.format!==Pn)if(wt!==null)if(te){if(L)if(_.layerUpdates.size>0){let St=xd(bt.width,bt.height,_.format,_.type);for(let vt of _.layerUpdates){let Kt=bt.data.subarray(vt*St/bt.data.BYTES_PER_ELEMENT,(vt+1)*St/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,vt,bt.width,bt.height,1,wt,Kt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,bt.width,bt.height,ht.depth,wt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,qt,bt.width,bt.height,ht.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,bt.width,bt.height,ht.depth,wt,Vt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,qt,bt.width,bt.height,ht.depth,0,wt,Vt,bt.data)}else{te&&Re&&e.texStorage2D(n.TEXTURE_2D,At,qt,ce[0].width,ce[0].height);for(let Z=0,j=ce.length;Z<j;Z++)bt=ce[Z],_.format!==Pn?wt!==null?te?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,bt.width,bt.height,wt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,qt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?L&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,bt.width,bt.height,wt,Vt,bt.data):e.texImage2D(n.TEXTURE_2D,Z,qt,bt.width,bt.height,0,wt,Vt,bt.data)}else if(_.isDataArrayTexture)if(te){if(Re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,qt,ht.width,ht.height,ht.depth),L)if(_.layerUpdates.size>0){let Z=xd(ht.width,ht.height,_.format,_.type);for(let j of _.layerUpdates){let St=ht.data.subarray(j*Z/ht.data.BYTES_PER_ELEMENT,(j+1)*Z/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ht.width,ht.height,1,wt,Vt,St)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,wt,Vt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,qt,ht.width,ht.height,ht.depth,0,wt,Vt,ht.data);else if(_.isData3DTexture)te?(Re&&e.texStorage3D(n.TEXTURE_3D,At,qt,ht.width,ht.height,ht.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,wt,Vt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,qt,ht.width,ht.height,ht.depth,0,wt,Vt,ht.data);else if(_.isFramebufferTexture){if(Re)if(te)e.texStorage2D(n.TEXTURE_2D,At,qt,ht.width,ht.height);else{let Z=ht.width,j=ht.height;for(let St=0;St<At;St++)e.texImage2D(n.TEXTURE_2D,St,qt,Z,j,0,wt,Vt,null),Z>>=1,j>>=1}}else if(ce.length>0){if(te&&Re){let Z=zt(ce[0]);e.texStorage2D(n.TEXTURE_2D,At,qt,Z.width,Z.height)}for(let Z=0,j=ce.length;Z<j;Z++)bt=ce[Z],te?L&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,wt,Vt,bt):e.texImage2D(n.TEXTURE_2D,Z,qt,wt,Vt,bt);_.generateMipmaps=!1}else if(te){if(Re){let Z=zt(ht);e.texStorage2D(n.TEXTURE_2D,At,qt,Z.width,Z.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Vt,ht)}else e.texImage2D(n.TEXTURE_2D,0,qt,wt,Vt,ht);m(_)&&p(Q),Ut.__version=J.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function lt(I,_,k){if(_.image.length!==6)return;let Q=re(I,_),nt=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let J=i.get(nt);if(nt.version!==J.__version||Q===!0){e.activeTexture(n.TEXTURE0+k);let Ut=pe.getPrimaries(pe.workingColorSpace),Tt=_.colorSpace===Xn?null:pe.getPrimaries(_.colorSpace),_t=_.colorSpace===Xn||Ut===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let ue=_.isCompressedTexture||_.image[0].isCompressedTexture,ht=_.image[0]&&_.image[0].isDataTexture,wt=[];for(let j=0;j<6;j++)!ue&&!ht?wt[j]=E(_.image[j],!0,s.maxCubemapSize):wt[j]=ht?_.image[j].image:_.image[j],wt[j]=Ie(_,wt[j]);let Vt=wt[0],qt=o.convert(_.format,_.colorSpace),bt=o.convert(_.type),ce=A(_.internalFormat,qt,bt,_.colorSpace),te=_.isVideoTexture!==!0,Re=J.__version===void 0||Q===!0,L=nt.dataReady,At=C(_,Vt);Zt(n.TEXTURE_CUBE_MAP,_);let Z;if(ue){te&&Re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ce,Vt.width,Vt.height);for(let j=0;j<6;j++){Z=wt[j].mipmaps;for(let St=0;St<Z.length;St++){let vt=Z[St];_.format!==Pn?qt!==null?te?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,vt.width,vt.height,qt,vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,ce,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,vt.width,vt.height,qt,bt,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,ce,vt.width,vt.height,0,qt,bt,vt.data)}}}else{if(Z=_.mipmaps,te&&Re){Z.length>0&&At++;let j=zt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ce,j.width,j.height)}for(let j=0;j<6;j++)if(ht){te?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,wt[j].width,wt[j].height,qt,bt,wt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ce,wt[j].width,wt[j].height,0,qt,bt,wt[j].data);for(let St=0;St<Z.length;St++){let Kt=Z[St].image[j].image;te?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,Kt.width,Kt.height,qt,bt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,ce,Kt.width,Kt.height,0,qt,bt,Kt.data)}}else{te?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,qt,bt,wt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ce,qt,bt,wt[j]);for(let St=0;St<Z.length;St++){let vt=Z[St];te?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,qt,bt,vt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,ce,qt,bt,vt.image[j])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),J.__version=nt.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function Pt(I,_,k,Q,nt,J){let Ut=o.convert(k.format,k.colorSpace),Tt=o.convert(k.type),_t=A(k.internalFormat,Ut,Tt,k.colorSpace),ue=i.get(_),ht=i.get(k);if(ht.__renderTarget=_,!ue.__hasExternalTextures){let wt=Math.max(1,_.width>>J),Vt=Math.max(1,_.height>>J);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,_t,wt,Vt,_.depth,0,Ut,Tt,null):e.texImage2D(nt,J,_t,wt,Vt,0,Ut,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),le(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,nt,ht.__webglTexture,0,ae(_)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,nt,ht.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(I,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),_.depthBuffer){let Q=_.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,J=y(_.stencilBuffer,nt),Ut=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=ae(_);le(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,J,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,J,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,J,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,I)}else{let Q=_.textures;for(let nt=0;nt<Q.length;nt++){let J=Q[nt],Ut=o.convert(J.format,J.colorSpace),Tt=o.convert(J.type),_t=A(J.internalFormat,Ut,Tt,J.colorSpace),ue=ae(_);k&&le(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,_t,_.width,_.height):le(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,_t,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,_t,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let nt=Q.__webglTexture,J=ae(_);if(_.depthTexture.format===Is)le(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(_.depthTexture.format===Ns)le(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function $t(I){let _=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let nt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),_.__depthDisposeCallback=nt}_.__boundDepthTexture=Q}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Wt(_.__webglFramebuffer,I)}else if(k){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=n.createRenderbuffer(),yt(_.__webglDepthbuffer[Q],I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),yt(_.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(I,_,k){let Q=i.get(I);_!==void 0&&Pt(Q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&$t(I)}function Ue(I){let _=I.texture,k=i.get(I),Q=i.get(_);I.addEventListener("dispose",w);let nt=I.textures,J=I.isWebGLCubeRenderTarget===!0,Ut=nt.length>1;if(Ut||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=_.version,r.memory.textures++),J){k.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[Tt]=[];for(let _t=0;_t<_.mipmaps.length;_t++)k.__webglFramebuffer[Tt][_t]=n.createFramebuffer()}else k.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let Tt=0;Tt<_.mipmaps.length;Tt++)k.__webglFramebuffer[Tt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let Tt=0,_t=nt.length;Tt<_t;Tt++){let ue=i.get(nt[Tt]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&le(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Tt=0;Tt<nt.length;Tt++){let _t=nt[Tt];k.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Tt]);let ue=o.convert(_t.format,_t.colorSpace),ht=o.convert(_t.type),wt=A(_t.internalFormat,ue,ht,_t.colorSpace,I.isXRRenderTarget===!0),Vt=ae(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,wt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,k.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,_);for(let Tt=0;Tt<6;Tt++)if(_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)Pt(k.__webglFramebuffer[Tt][_t],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_t);else Pt(k.__webglFramebuffer[Tt],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(_)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Tt=0,_t=nt.length;Tt<_t;Tt++){let ue=nt[Tt],ht=i.get(ue);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),Zt(n.TEXTURE_2D,ue),Pt(k.__webglFramebuffer,I,ue,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,0),m(ue)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Q.__webglTexture),Zt(Tt,_),_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)Pt(k.__webglFramebuffer[_t],I,_,n.COLOR_ATTACHMENT0,Tt,_t);else Pt(k.__webglFramebuffer,I,_,n.COLOR_ATTACHMENT0,Tt,0);m(_)&&p(Tt),e.unbindTexture()}I.depthBuffer&&$t(I)}function fe(I){let _=I.textures;for(let k=0,Q=_.length;k<Q;k++){let nt=_[k];if(m(nt)){let J=T(I),Ut=i.get(nt).__webglTexture;e.bindTexture(J,Ut),p(J),e.unbindTexture()}}}let Ve=[],z=[];function Rn(I){if(I.samples>0){if(le(I)===!1){let _=I.textures,k=I.width,Q=I.height,nt=n.COLOR_BUFFER_BIT,J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(I),Tt=_.length>1;if(Tt)for(let _t=0;_t<_.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let _t=0;_t<_.length;_t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[_t]);let ue=i.get(_[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,k,Q,0,0,k,Q,nt,n.NEAREST),l===!0&&(Ve.length=0,z.length=0,Ve.push(n.COLOR_ATTACHMENT0+_t),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ve.push(J),z.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let _t=0;_t<_.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[_t]);let ue=i.get(_[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,ue,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let _=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ae(I){return Math.min(s.maxSamples,I.samples)}function le(I){let _=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function kt(I){let _=r.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function Ie(I,_){let k=I.colorSpace,Q=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Bi&&k!==Xn&&(pe.getTransfer(k)===Se?(Q!==Pn||nt!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=st,this.setTextureCube=W,this.rebindTextures=ie,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=le}function fg(n,t){function e(i,s=Xn){let o,r=pe.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===Wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===r0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===s0)return n.BYTE;if(i===o0)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===Vc)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===gn)return n.HALF_FLOAT;if(i===a0)return n.ALPHA;if(i===l0)return n.RGB;if(i===Pn)return n.RGBA;if(i===c0)return n.LUMINANCE;if(i===h0)return n.LUMINANCE_ALPHA;if(i===Is)return n.DEPTH_COMPONENT;if(i===Ns)return n.DEPTH_STENCIL;if(i===qc)return n.RED;if(i===Yc)return n.RED_INTEGER;if(i===d0)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===$c)return n.RGBA_INTEGER;if(i===Cr||i===Pr||i===Ir||i===Dr)if(r===Se)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Cr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Cr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Dl||i===Hl||i===xl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Il)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Bl||i===Ul)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Ll||i===Bl)return r===Se?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ul)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Ol||i===zl||i===Gl||i===kl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===Jl||i===Kl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Nl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hr||i===Ql||i===jl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Hr)return r===Se?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===f0||i===tc||i===ec||i===nc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Hr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===tc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ec)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ec=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},it=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let E of t.hand.values()){let m=e.getJointPose(E,i),p=this._getHandJoint(c,E);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new it;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new mn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ye({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new x(new et(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Ii{constructor(t,e){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,E=new yc,m=e.getContextAttributes(),p=null,T=null,A=[],y=[],C=new rt,F=null,w=new on;w.viewport=new Ee;let P=new on;P.viewport=new Ee;let b=[w,P],S=new Ec,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=A[$];return lt===void 0&&(lt=new mo,A[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=A[$];return lt===void 0&&(lt=new mo,A[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=A[$];return lt===void 0&&(lt=new mo,A[$]=lt),lt.getHandSpace()};function G($){let lt=y.indexOf($.inputSource);if(lt===-1)return;let Pt=A[lt];Pt!==void 0&&(Pt.update($.inputSource,$.frame,c||r),Pt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<A.length;$++){let lt=y[$];lt!==null&&(y[$]=null,A[$].disconnect(lt))}D=null,O=null,E.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,T=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(F),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new je(u.framebufferWidth,u.framebufferHeight,{format:Pn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Pt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?Ns:Is,Pt=m.stencil?Us:ui);let Wt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new je(f.textureWidth,f.textureHeight,{format:Pn,type:fi,depthTexture:new ks(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function Y($){for(let lt=0;lt<$.removed.length;lt++){let Pt=$.removed[lt],yt=y.indexOf(Pt);yt>=0&&(y[yt]=null,A[yt].disconnect(Pt))}for(let lt=0;lt<$.added.length;lt++){let Pt=$.added[lt],yt=y.indexOf(Pt);if(yt===-1){for(let $t=0;$t<A.length;$t++)if($t>=y.length){y.push(Pt),yt=$t;break}else if(y[$t]===null){y[$t]=Pt,yt=$t;break}if(yt===-1)break}let Wt=A[yt];Wt&&Wt.connect(Pt)}}let V=new H,st=new H;function W($,lt,Pt){V.setFromMatrixPosition(lt.matrixWorld),st.setFromMatrixPosition(Pt.matrixWorld);let yt=V.distanceTo(st),Wt=lt.projectionMatrix.elements,$t=Pt.projectionMatrix.elements,ie=Wt[14]/(Wt[10]-1),Ue=Wt[14]/(Wt[10]+1),fe=(Wt[9]+1)/Wt[5],Ve=(Wt[9]-1)/Wt[5],z=(Wt[8]-1)/Wt[0],Rn=($t[8]+1)/$t[0],ae=ie*z,le=ie*Rn,kt=yt/(-z+Rn),Ie=kt*-z;if(lt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ie),$.translateZ(kt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Wt[10]===-1)$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let zt=ie+kt,I=Ue+kt,_=ae-Ie,k=le+(yt-Ie),Q=fe*Ue/I*zt,nt=Ve*Ue/I*zt;$.projectionMatrix.makePerspective(_,k,Q,nt,zt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function at($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let lt=$.near,Pt=$.far;E.texture!==null&&(E.depthNear>0&&(lt=E.depthNear),E.depthFar>0&&(Pt=E.depthFar)),S.near=P.near=w.near=lt,S.far=P.far=w.far=Pt,(D!==S.near||O!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,O=S.far),w.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,S.layers.mask=w.layers.mask|P.layers.mask;let yt=$.parent,Wt=S.cameras;at(S,yt);for(let $t=0;$t<Wt.length;$t++)at(Wt[$t],yt);Wt.length===2?W(S,w,P):S.projectionMatrix.copy(w.projectionMatrix),gt($,S,yt)};function gt($,lt,Pt){Pt===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(Pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Br*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(S)};let Ft=null;function Zt($,lt){if(h=lt.getViewerPose(c||r),g=lt,h!==null){let Pt=h.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let yt=!1;Pt.length!==S.cameras.length&&(S.cameras.length=0,yt=!0);for(let $t=0;$t<Pt.length;$t++){let ie=Pt[$t],Ue=null;if(u!==null)Ue=u.getViewport(ie);else{let Ve=d.getViewSubImage(f,ie);Ue=Ve.viewport,$t===0&&(t.setRenderTargetTextures(T,Ve.colorTexture,f.ignoreDepthValues?void 0:Ve.depthStencilTexture),t.setRenderTarget(T))}let fe=b[$t];fe===void 0&&(fe=new on,fe.layers.enable($t),fe.viewport=new Ee,b[$t]=fe),fe.matrix.fromArray(ie.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ie.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),$t===0&&(S.matrix.copy(fe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),yt===!0&&S.cameras.push(fe)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")){let $t=d.getDepthInformation(Pt[0]);$t&&$t.isValid&&$t.texture&&E.init(t,$t,s.renderState)}}for(let Pt=0;Pt<A.length;Pt++){let yt=y[Pt],Wt=A[Pt];yt!==null&&Wt!==void 0&&Wt.update(yt,lt,c||r)}Ft&&Ft($,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let re=new y0;re.setAnimationLoop(Zt),this.setAnimationLoop=function($){Ft=$},this.dispose=function(){}}},Zi=new jn,gg=new se;function Eg(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,E0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,A,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),E(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),A=T.envMap,y=T.envMapRotation;A&&(m.envMap.value=A,Zi.copy(y),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(Zi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function E(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yg(n,t,e,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,A){let y=A.program;i.uniformBlockBinding(T,y)}function c(T,A){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));let C=A.program;i.updateUBOMapping(T,C);let F=t.render.frame;o[T.id]!==F&&(f(T),o[T.id]=F)}function h(T){let A=d();T.__bindingPointIndex=A;let y=n.createBuffer(),C=T.__size,F=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,F),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,y),y}function d(){for(let T=0;T<a;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let A=s[T.id],y=T.uniforms,C=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let F=0,w=y.length;F<w;F++){let P=Array.isArray(y[F])?y[F]:[y[F]];for(let b=0,S=P.length;b<S;b++){let D=P[b];if(u(D,F,b,C)===!0){let O=D.__offset,G=Array.isArray(D.value)?D.value:[D.value],B=0;for(let Y=0;Y<G.length;Y++){let V=G[Y],st=E(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+B,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,B),B+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(T,A,y,C){let F=T.value,w=A+"_"+y;if(C[w]===void 0)return typeof F=="number"||typeof F=="boolean"?C[w]=F:C[w]=F.clone(),!0;{let P=C[w];if(typeof F=="number"||typeof F=="boolean"){if(P!==F)return C[w]=F,!0}else if(P.equals(F)===!1)return P.copy(F),!0}return!1}function g(T){let A=T.uniforms,y=0,C=16;for(let w=0,P=A.length;w<P;w++){let b=Array.isArray(A[w])?A[w]:[A[w]];for(let S=0,D=b.length;S<D;S++){let O=b[S],G=Array.isArray(O.value)?O.value:[O.value];for(let B=0,Y=G.length;B<Y;B++){let V=G[B],st=E(V),W=y%C,at=W%st.boundary,gt=W+at;y+=at,gt!==0&&C-gt<st.storage&&(y+=C-gt),O.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=st.storage}}}let F=y%C;return F>0&&(y+=C-F),T.__size=y,T.__cache={},this}function E(T){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function m(T){let A=T.target;A.removeEventListener("dispose",m);let y=r.indexOf(A.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete o[A.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}var Xr=class{constructor(t={}){let{canvas:e=Su(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;let g=new Uint32Array(4),E=new Int32Array(4),m=null,p=null,T=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=$n,this.toneMappingExposure=1;let y=this,C=!1,F=0,w=0,P=null,b=-1,S=null,D=new Ee,O=new Ee,G=null,B=new K(0),Y=0,V=e.width,st=e.height,W=1,at=null,gt=null,Ft=new Ee(0,0,V,st),Zt=new Ee(0,0,V,st),re=!1,$=new vo,lt=!1,Pt=!1,yt=new se,Wt=new se,$t=new H,ie=new Ee,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Ve(){return P===null?W:1}let z=i;function Rn(R,U){return e.getContext(R,U)}try{let R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let U="webgl2";if(z=Rn(U,R),z===null)throw Rn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ae,le,kt,Ie,zt,I,_,k,Q,nt,J,Ut,Tt,_t,ue,ht,wt,Vt,qt,bt,ce,te,Re,L;function At(){ae=new xm(z),ae.init(),te=new fg(z,ae),le=new Fm(z,ae,t,te),kt=new cg(z,ae),le.reverseDepthBuffer&&f&&kt.buffers.depth.setReversed(!0),Ie=new Um(z),zt=new J2,I=new dg(z,ae,kt,zt,le,te,Ie),_=new Pm(y),k=new Hm(y),Q=new Wu(z),Re=new bm(z,Q),nt=new Lm(z,Q,Ie,Re),J=new Om(z,nt,Q,Ie),qt=new Nm(z,le,I),ht=new Cm(zt),Ut=new $2(y,_,k,ae,le,Re,ht),Tt=new Eg(y,zt),_t=new Q2,ue=new sg(ae),Vt=new wm(y,_,k,kt,J,u,l),wt=new ag(y,J,le),L=new yg(z,Ie,le,kt),bt=new Rm(z,ae,Ie),ce=new Bm(z,ae,Ie),Ie.programs=Ut.programs,y.capabilities=le,y.extensions=ae,y.properties=zt,y.renderLists=_t,y.shadowMap=wt,y.state=kt,y.info=Ie}At();let Z=new Ac(y,z);this.xr=Z,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(V,st,!1))},this.getSize=function(R){return R.set(V,st)},this.setSize=function(R,U,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,st=U,e.width=Math.floor(R*W),e.height=Math.floor(U*W),X===!0&&(e.style.width=R+"px",e.style.height=U+"px"),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(V*W,st*W).floor()},this.setDrawingBufferSize=function(R,U,X){V=R,st=U,W=X,e.width=Math.floor(R*X),e.height=Math.floor(U*X),this.setViewport(0,0,R,U)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,U,X,q){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,U,X,q),kt.viewport(D.copy(Ft).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Zt)},this.setScissor=function(R,U,X,q){R.isVector4?Zt.set(R.x,R.y,R.z,R.w):Zt.set(R,U,X,q),kt.scissor(O.copy(Zt).multiplyScalar(W).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){kt.setScissorTest(re=R)},this.setOpaqueSort=function(R){at=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(R=!0,U=!0,X=!0){let q=0;if(R){let N=!1;if(P!==null){let ft=P.texture.format;N=ft===$c||ft===Zc||ft===Yc}if(N){let ft=P.texture.type,Mt=ft===fi||ft===ui||ft===Ao||ft===Us||ft===Wc||ft===Xc,Dt=Vt.getClearColor(),Ht=Vt.getClearAlpha(),Yt=Dt.r,Qt=Dt.g,xt=Dt.b;Mt?(g[0]=Yt,g[1]=Qt,g[2]=xt,g[3]=Ht,z.clearBufferuiv(z.COLOR,0,g)):(E[0]=Yt,E[1]=Qt,E[2]=xt,E[3]=Ht,z.clearBufferiv(z.COLOR,0,E))}else q|=z.COLOR_BUFFER_BIT}U&&(q|=z.DEPTH_BUFFER_BIT),X&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),_t.dispose(),ue.dispose(),zt.dispose(),_.dispose(),k.dispose(),J.dispose(),Re.dispose(),L.dispose(),Ut.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Fh),Z.removeEventListener("sessionend",Ch),ki.stop()};function j(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let R=Ie.autoReset,U=wt.enabled,X=wt.autoUpdate,q=wt.needsUpdate,N=wt.type;At(),Ie.autoReset=R,wt.enabled=U,wt.autoUpdate=X,wt.needsUpdate=q,wt.type=N}function vt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Kt(R){let U=R.target;U.removeEventListener("dispose",Kt),ze(U)}function ze(R){ln(R),zt.remove(R)}function ln(R){let U=zt.get(R).programs;U!==void 0&&(U.forEach(function(X){Ut.releaseProgram(X)}),R.isShaderMaterial&&Ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,X,q,N,ft){U===null&&(U=Ue);let Mt=N.isMesh&&N.matrixWorld.determinant()<0,Dt=Hf(R,U,X,q,N);kt.setMaterial(q,Mt);let Ht=X.index,Yt=1;if(q.wireframe===!0){if(Ht=nt.getWireframeAttribute(X),Ht===void 0)return;Yt=2}let Qt=X.drawRange,xt=X.attributes.position,me=Qt.start*Yt,Fe=(Qt.start+Qt.count)*Yt;ft!==null&&(me=Math.max(me,ft.start*Yt),Fe=Math.min(Fe,(ft.start+ft.count)*Yt)),Ht!==null?(me=Math.max(me,0),Fe=Math.min(Fe,Ht.count)):xt!=null&&(me=Math.max(me,0),Fe=Math.min(Fe,xt.count));let De=Fe-me;if(De<0||De===1/0)return;Re.setup(N,q,Dt,X,Ht);let pn,Te=bt;if(Ht!==null&&(pn=Q.get(Ht),Te=ce,Te.setIndex(pn)),N.isMesh)q.wireframe===!0?(kt.setLineWidth(q.wireframeLinewidth*Ve()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if(N.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),kt.setLineWidth(Nt*Ve()),N.isLineSegments?Te.setMode(z.LINES):N.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else N.isPoints?Te.setMode(z.POINTS):N.isSprite&&Te.setMode(z.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Te.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Te.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Nt=N._multiDrawStarts,ni=N._multiDrawCounts,ve=N._multiDrawCount,xn=Ht?Q.get(Ht).bytesPerElement:1,cs=zt.get(q).currentProgram.getUniforms();for(let vn=0;vn<ve;vn++)cs.setValue(z,"_gl_DrawID",vn),Te.render(Nt[vn]/xn,ni[vn])}else if(N.isInstancedMesh)Te.renderInstances(me,De,N.count);else if(X.isInstancedBufferGeometry){let Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ni=Math.min(X.instanceCount,Nt);Te.renderInstances(me,De,ni)}else Te.render(me,De)};function Me(R,U,X){R.transparent===!0&&R.side===he&&R.forceSinglePass===!1?(R.side=Qe,R.needsUpdate=!0,Jo(R,U,X),R.side=Pi,R.needsUpdate=!0,Jo(R,U,X),R.side=he):Jo(R,U,X)}this.compile=function(R,U,X=null){X===null&&(X=R),p=ue.get(X),p.init(U),A.push(p),X.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),R!==X&&R.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let q=new Set;return R.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ft=N.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let Dt=ft[Mt];Me(Dt,X,N),q.add(Dt)}else Me(ft,X,N),q.add(ft)}),A.pop(),p=null,q},this.compileAsync=function(R,U,X=null){let q=this.compile(R,U,X);return new Promise(N=>{function ft(){if(q.forEach(function(Mt){zt.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){N(R);return}setTimeout(ft,10)}ae.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Hn=null;function ei(R){Hn&&Hn(R)}function Fh(){ki.stop()}function Ch(){ki.start()}let ki=new y0;ki.setAnimationLoop(ei),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(R){Hn=R,Z.setAnimationLoop(R),R===null?ki.stop():ki.start()},Z.addEventListener("sessionstart",Fh),Z.addEventListener("sessionend",Ch),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(U),U=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,U,P),p=ue.get(R,A.length),p.init(U),A.push(p),Wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Wt),Pt=this.localClippingEnabled,lt=ht.init(this.clippingPlanes,Pt),m=_t.get(R,T.length),m.init(),T.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ft=y.xr.getDepthSensingMesh();ft!==null&&xa(ft,U,-1/0,y.sortObjects)}xa(R,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(at,gt),fe=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,fe&&Vt.addToRenderList(m,R),this.info.render.frame++,lt===!0&&ht.beginShadows();let X=p.state.shadowsArray;wt.render(X,R,U),lt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ft=U.cameras;if(N.length>0)for(let Mt=0,Dt=ft.length;Mt<Dt;Mt++){let Ht=ft[Mt];Ih(q,N,R,Ht)}fe&&Vt.render(R);for(let Mt=0,Dt=ft.length;Mt<Dt;Mt++){let Ht=ft[Mt];Ph(m,R,Ht,Ht.viewport)}}else N.length>0&&Ih(q,N,R,U),fe&&Vt.render(R),Ph(m,R,U);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(y,R,U),Re.resetDefaultState(),b=-1,S=null,A.pop(),A.length>0?(p=A[A.length-1],lt===!0&&ht.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function xa(R,U,X,q){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){q&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Wt);let Mt=J.update(R),Dt=R.material;Dt.visible&&m.push(R,Mt,Dt,X,ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){let Mt=J.update(R),Dt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ie.copy(Mt.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(Wt)),Array.isArray(Dt)){let Ht=Mt.groups;for(let Yt=0,Qt=Ht.length;Yt<Qt;Yt++){let xt=Ht[Yt],me=Dt[xt.materialIndex];me&&me.visible&&m.push(R,Mt,me,X,ie.z,xt)}}else Dt.visible&&m.push(R,Mt,Dt,X,ie.z,null)}}let ft=R.children;for(let Mt=0,Dt=ft.length;Mt<Dt;Mt++)xa(ft[Mt],U,X,q)}function Ph(R,U,X,q){let N=R.opaque,ft=R.transmissive,Mt=R.transparent;p.setupLightsView(X),lt===!0&&ht.setGlobalState(y.clippingPlanes,X),q&&kt.viewport(D.copy(q)),N.length>0&&$o(N,U,X),ft.length>0&&$o(ft,U,X),Mt.length>0&&$o(Mt,U,X),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Ih(R,U,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new je(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?gn:fi,minFilter:ji,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let ft=p.state.transmissionRenderTarget[q.id],Mt=q.viewport||D;ft.setSize(Mt.z,Mt.w);let Dt=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(B),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),fe&&Vt.render(X);let Ht=y.toneMapping;y.toneMapping=$n;let Yt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),lt===!0&&ht.setGlobalState(y.clippingPlanes,q),$o(R,X,q),I.updateMultisampleRenderTarget(ft),I.updateRenderTargetMipmap(ft),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let xt=0,me=U.length;xt<me;xt++){let Fe=U[xt],De=Fe.object,pn=Fe.geometry,Te=Fe.material,Nt=Fe.group;if(Te.side===he&&De.layers.test(q.layers)){let ni=Te.side;Te.side=Qe,Te.needsUpdate=!0,Dh(De,X,q,pn,Te,Nt),Te.side=ni,Te.needsUpdate=!0,Qt=!0}}Qt===!0&&(I.updateMultisampleRenderTarget(ft),I.updateRenderTargetMipmap(ft))}y.setRenderTarget(Dt),y.setClearColor(B,Y),Yt!==void 0&&(q.viewport=Yt),y.toneMapping=Ht}function $o(R,U,X){let q=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ft=R.length;N<ft;N++){let Mt=R[N],Dt=Mt.object,Ht=Mt.geometry,Yt=q===null?Mt.material:q,Qt=Mt.group;Dt.layers.test(X.layers)&&Dh(Dt,U,X,Ht,Yt,Qt)}}function Dh(R,U,X,q,N,ft){R.onBeforeRender(y,U,X,q,N,ft),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),N.onBeforeRender(y,U,X,q,R,ft),N.transparent===!0&&N.side===he&&N.forceSinglePass===!1?(N.side=Qe,N.needsUpdate=!0,y.renderBufferDirect(X,U,q,N,R,ft),N.side=Pi,N.needsUpdate=!0,y.renderBufferDirect(X,U,q,N,R,ft),N.side=he):y.renderBufferDirect(X,U,q,N,R,ft),R.onAfterRender(y,U,X,q,N,ft)}function Jo(R,U,X){U.isScene!==!0&&(U=Ue);let q=zt.get(R),N=p.state.lights,ft=p.state.shadowsArray,Mt=N.state.version,Dt=Ut.getParameters(R,N.state,ft,U,X),Ht=Ut.getProgramCacheKey(Dt),Yt=q.programs;q.environment=R.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(R.isMeshStandardMaterial?k:_).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",Kt),Yt=new Map,q.programs=Yt);let Qt=Yt.get(Ht);if(Qt!==void 0){if(q.currentProgram===Qt&&q.lightsStateVersion===Mt)return xh(R,Dt),Qt}else Dt.uniforms=Ut.getUniforms(R),R.onBeforeCompile(Dt,y),Qt=Ut.acquireProgram(Dt,Ht),Yt.set(Ht,Qt),q.uniforms=Dt.uniforms;let xt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(xt.clippingPlanes=ht.uniform),xh(R,Dt),q.needsLights=Lf(R),q.lightsStateVersion=Mt,q.needsLights&&(xt.ambientLightColor.value=N.state.ambient,xt.lightProbe.value=N.state.probe,xt.directionalLights.value=N.state.directional,xt.directionalLightShadows.value=N.state.directionalShadow,xt.spotLights.value=N.state.spot,xt.spotLightShadows.value=N.state.spotShadow,xt.rectAreaLights.value=N.state.rectArea,xt.ltc_1.value=N.state.rectAreaLTC1,xt.ltc_2.value=N.state.rectAreaLTC2,xt.pointLights.value=N.state.point,xt.pointLightShadows.value=N.state.pointShadow,xt.hemisphereLights.value=N.state.hemi,xt.directionalShadowMap.value=N.state.directionalShadowMap,xt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,xt.spotShadowMap.value=N.state.spotShadowMap,xt.spotLightMatrix.value=N.state.spotLightMatrix,xt.spotLightMap.value=N.state.spotLightMap,xt.pointShadowMap.value=N.state.pointShadowMap,xt.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=Qt,q.uniformsList=null,Qt}function Hh(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=Hs.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function xh(R,U){let X=zt.get(R);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Hf(R,U,X,q,N){U.isScene!==!0&&(U=Ue),I.resetTextureUnits();let ft=U.fog,Mt=q.isMeshStandardMaterial?U.environment:null,Dt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Bi,Ht=(q.isMeshStandardMaterial?k:_).get(q.envMap||Mt),Yt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),xt=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,Fe=!!X.morphAttributes.color,De=$n;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(De=y.toneMapping);let pn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Te=pn!==void 0?pn.length:0,Nt=zt.get(q),ni=p.state.lights;if(lt===!0&&(Pt===!0||R!==S)){let Fn=R===S&&q.id===b;ht.setState(q,R,Fn)}let ve=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ni.state.version||Nt.outputColorSpace!==Dt||N.isBatchedMesh&&Nt.batching===!1||!N.isBatchedMesh&&Nt.batching===!0||N.isBatchedMesh&&Nt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Nt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Nt.instancing===!1||!N.isInstancedMesh&&Nt.instancing===!0||N.isSkinnedMesh&&Nt.skinning===!1||!N.isSkinnedMesh&&Nt.skinning===!0||N.isInstancedMesh&&Nt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Nt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Nt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Nt.instancingMorph===!1&&N.morphTexture!==null||Nt.envMap!==Ht||q.fog===!0&&Nt.fog!==ft||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ht.numPlanes||Nt.numIntersection!==ht.numIntersection)||Nt.vertexAlphas!==Yt||Nt.vertexTangents!==Qt||Nt.morphTargets!==xt||Nt.morphNormals!==me||Nt.morphColors!==Fe||Nt.toneMapping!==De||Nt.morphTargetsCount!==Te)&&(ve=!0):(ve=!0,Nt.__version=q.version);let xn=Nt.currentProgram;ve===!0&&(xn=Jo(q,U,N));let cs=!1,vn=!1,to=!1,He=xn.getUniforms(),Vn=Nt.uniforms;if(kt.useProgram(xn.program)&&(cs=!0,vn=!0,to=!0),q.id!==b&&(b=q.id,vn=!0),cs||S!==R){kt.buffers.depth.getReversed()?(yt.copy(R.projectionMatrix),wu(yt),bu(yt),He.setValue(z,"projectionMatrix",yt)):He.setValue(z,"projectionMatrix",R.projectionMatrix),He.setValue(z,"viewMatrix",R.matrixWorldInverse);let Ti=He.map.cameraPosition;Ti!==void 0&&Ti.setValue(z,$t.setFromMatrixPosition(R.matrixWorld)),le.logarithmicDepthBuffer&&He.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&He.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,vn=!0,to=!0)}if(N.isSkinnedMesh){He.setOptional(z,N,"bindMatrix"),He.setOptional(z,N,"bindMatrixInverse");let Fn=N.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),He.setValue(z,"boneTexture",Fn.boneTexture,I))}N.isBatchedMesh&&(He.setOptional(z,N,"batchingTexture"),He.setValue(z,"batchingTexture",N._matricesTexture,I),He.setOptional(z,N,"batchingIdTexture"),He.setValue(z,"batchingIdTexture",N._indirectTexture,I),He.setOptional(z,N,"batchingColorTexture"),N._colorsTexture!==null&&He.setValue(z,"batchingColorTexture",N._colorsTexture,I));let eo=X.morphAttributes;if((eo.position!==void 0||eo.normal!==void 0||eo.color!==void 0)&&qt.update(N,X,xn),(vn||Nt.receiveShadow!==N.receiveShadow)&&(Nt.receiveShadow=N.receiveShadow,He.setValue(z,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Vn.envMap.value=Ht,Vn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(Vn.envMapIntensity.value=U.environmentIntensity),vn&&(He.setValue(z,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&xf(Vn,to),ft&&q.fog===!0&&Tt.refreshFogUniforms(Vn,ft),Tt.refreshMaterialUniforms(Vn,q,W,st,p.state.transmissionRenderTarget[R.id]),Hs.upload(z,Hh(Nt),Vn,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Hs.upload(z,Hh(Nt),Vn,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&He.setValue(z,"center",N.center),He.setValue(z,"modelViewMatrix",N.modelViewMatrix),He.setValue(z,"normalMatrix",N.normalMatrix),He.setValue(z,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Fn=q.uniformsGroups;for(let Ti=0,vi=Fn.length;Ti<vi;Ti++){let Lh=Fn[Ti];L.update(Lh,xn),L.bind(Lh,xn)}}return xn}function xf(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function Lf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,U,X){zt.get(R.texture).__webglTexture=U,zt.get(R.depthTexture).__webglTexture=X;let q=zt.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,U){let X=zt.get(R);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,X=0){P=R,F=U,w=X;let q=!0,N=null,ft=!1,Mt=!1;if(R){let Ht=zt.get(R);if(Ht.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(z.FRAMEBUFFER,null),q=!1;else if(Ht.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Ht.__hasExternalTextures)I.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let xt=R.depthTexture;if(Ht.__boundDepthTexture!==xt){if(xt!==null&&zt.has(xt)&&(R.width!==xt.image.width||R.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Mt=!0);let Qt=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[U])?N=Qt[U][X]:N=Qt[U],ft=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?N=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?N=Qt[X]:N=Qt,D.copy(R.viewport),O.copy(R.scissor),G=R.scissorTest}else D.copy(Ft).multiplyScalar(W).floor(),O.copy(Zt).multiplyScalar(W).floor(),G=re;if(kt.bindFramebuffer(z.FRAMEBUFFER,N)&&q&&kt.drawBuffers(R,N),kt.viewport(D),kt.scissor(O),kt.setScissorTest(G),ft){let Ht=zt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ht.__webglTexture,X)}else if(Mt){let Ht=zt.get(R.texture),Yt=U||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.__webglTexture,X||0,Yt)}b=-1},this.readRenderTargetPixels=function(R,U,X,q,N,ft,Mt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){kt.bindFramebuffer(z.FRAMEBUFFER,Dt);try{let Ht=R.texture,Yt=Ht.format,Qt=Ht.type;if(!le.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-q&&X>=0&&X<=R.height-N&&z.readPixels(U,X,q,N,te.convert(Yt),te.convert(Qt),ft)}finally{let Ht=P!==null?zt.get(P).__webglFramebuffer:null;kt.bindFramebuffer(z.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,U,X,q,N,ft,Mt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){let Ht=R.texture,Yt=Ht.format,Qt=Ht.type;if(!le.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=R.width-q&&X>=0&&X<=R.height-N){kt.bindFramebuffer(z.FRAMEBUFFER,Dt);let xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),z.readPixels(U,X,q,N,te.convert(Yt),te.convert(Qt),0);let me=P!==null?zt.get(P).__webglFramebuffer:null;kt.bindFramebuffer(z.FRAMEBUFFER,me);let Fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _u(z,Fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.deleteBuffer(xt),z.deleteSync(Fe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,U=null,X=0){R.isTexture!==!0&&(uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,R=arguments[1]);let q=Math.pow(2,-X),N=Math.floor(R.image.width*q),ft=Math.floor(R.image.height*q),Mt=U!==null?U.x:0,Dt=U!==null?U.y:0;I.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Mt,Dt,N,ft),kt.unbindTexture()},this.copyTextureToTexture=function(R,U,X=null,q=null,N=0){R.isTexture!==!0&&(uo("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],U=arguments[2],N=arguments[3]||0,X=null);let ft,Mt,Dt,Ht,Yt,Qt,xt,me,Fe,De=R.isCompressedTexture?R.mipmaps[N]:R.image;X!==null?(ft=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Dt=X.isBox3?X.max.z-X.min.z:1,Ht=X.min.x,Yt=X.min.y,Qt=X.isBox3?X.min.z:0):(ft=De.width,Mt=De.height,Dt=De.depth||1,Ht=0,Yt=0,Qt=0),q!==null?(xt=q.x,me=q.y,Fe=q.z):(xt=0,me=0,Fe=0);let pn=te.convert(U.format),Te=te.convert(U.type),Nt;U.isData3DTexture?(I.setTexture3D(U,0),Nt=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),Nt=z.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),Nt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let ni=z.getParameter(z.UNPACK_ROW_LENGTH),ve=z.getParameter(z.UNPACK_IMAGE_HEIGHT),xn=z.getParameter(z.UNPACK_SKIP_PIXELS),cs=z.getParameter(z.UNPACK_SKIP_ROWS),vn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ht),z.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qt);let to=R.isDataArrayTexture||R.isData3DTexture,He=U.isDataArrayTexture||U.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Vn=zt.get(R),eo=zt.get(U),Fn=zt.get(Vn.__renderTarget),Ti=zt.get(eo.__renderTarget);kt.bindFramebuffer(z.READ_FRAMEBUFFER,Fn.__webglFramebuffer),kt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let vi=0;vi<Dt;vi++)to&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,N,Qt+vi),R.isDepthTexture?(He&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(U).__webglTexture,N,Fe+vi),z.blitFramebuffer(Ht,Yt,ft,Mt,xt,me,ft,Mt,z.DEPTH_BUFFER_BIT,z.NEAREST)):He?z.copyTexSubImage3D(Nt,N,xt,me,Fe+vi,Ht,Yt,ft,Mt):z.copyTexSubImage2D(Nt,N,xt,me,Fe+vi,Ht,Yt,ft,Mt);kt.bindFramebuffer(z.READ_FRAMEBUFFER,null),kt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else He?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Nt,N,xt,me,Fe,ft,Mt,Dt,pn,Te,De.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,N,xt,me,Fe,ft,Mt,Dt,pn,De.data):z.texSubImage3D(Nt,N,xt,me,Fe,ft,Mt,Dt,pn,Te,De):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,N,xt,me,ft,Mt,pn,Te,De.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,N,xt,me,De.width,De.height,pn,De.data):z.texSubImage2D(z.TEXTURE_2D,N,xt,me,ft,Mt,pn,Te,De);z.pixelStorei(z.UNPACK_ROW_LENGTH,ni),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xn),z.pixelStorei(z.UNPACK_SKIP_ROWS,cs),z.pixelStorei(z.UNPACK_SKIP_IMAGES,vn),N===0&&U.generateMipmaps&&z.generateMipmap(Nt),kt.unbindTexture()},this.copyTextureToTexture3D=function(R,U,X=null,q=null,N=0){return R.isTexture!==!0&&(uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,R=arguments[2],U=arguments[3],N=arguments[4]||0),uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,U,X,q,N)},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),kt.unbindTexture()},this.resetState=function(){F=0,w=0,P=null,kt.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}},dt=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new K(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new H,Mo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),o=_e(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ts=class extends pi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_s,ro=new H,ws=new H,bs=new H,Rs=new rt,ao=new rt,S0=new se,yr=new H,lo=new H,Ar=new H,Ld=new rt,dl=new rt,Bd=new rt,Vs=class extends Le{constructor(t=new ts){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yr(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new Mo(i,3,0,!1)),_s.setAttribute("uv",new Mo(i,2,3,!1))}this.geometry=_s,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),S0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-bs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;Tr(yr.set(-.5,-.5,0),bs,r,ws,s,o),Tr(lo.set(.5,-.5,0),bs,r,ws,s,o),Tr(Ar.set(.5,.5,0),bs,r,ws,s,o),Ld.set(0,0),dl.set(1,0),Bd.set(1,1);let a=t.ray.intersectTriangle(yr,lo,Ar,!1,ro);if(a===null&&(Tr(lo.set(-.5,.5,0),bs,r,ws,s,o),dl.set(0,1),a=t.ray.intersectTriangle(yr,Ar,lo,!1,ro),a===null))return;let l=t.ray.origin.distanceTo(ro);l<t.near||l>t.far||e.push({distance:l,point:ro.clone(),uv:Fi.getInterpolation(ro,yr,lo,Ar,Ld,dl,Bd,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Tr(n,t,e,i,s,o){Rs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ao.x=o*Rs.x-s*Rs.y,ao.y=s*Rs.x+o*Rs.y):ao.copy(Rs),n.copy(t),n.x+=ao.x,n.y+=ao.y,n.applyMatrix4(S0)}var Ud=new H,Nd=new Ee,Od=new Ee,Ag=new H,zd=new se,vr=new H,fl=new Qn,Gd=new se,ul=new To,So=class extends x{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,vr),this.boundingBox.expandByPoint(vr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,vr),this.boundingSphere.expandByPoint(vr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(s),t.ray.intersectsSphere(fl)!==!1&&(Gd.copy(s).invert(),ul.copy(t.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ul)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ee,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===du?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Nd.fromBufferAttribute(s.attributes.skinIndex,t),Od.fromBufferAttribute(s.attributes.skinWeight,t),Ud.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let o=0;o<4;o++){let r=Od.getComponent(o);if(r!==0){let a=Nd.getComponent(o);zd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Ag.copy(Ud).applyMatrix4(zd),r)}}return e.applyMatrix4(this.bindMatrixInverse)}},_o=class extends Le{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends mn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=_n,h=_n,d,f){super(null,r,a,l,c,h,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kd=new se,Tg=new se,$r=class n{constructor(t=[],e=[]){this.uuid=Jn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new se;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let o=0,r=t.length;o<r;o++){let a=t[o]?t[o].matrixWorld:Tg;kd.multiplyMatrices(a,e[o]),kd.toArray(i,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Zr(e,t,t,Pn,Nn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let o=t.bones[i],r=e[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new _o),this.bones.push(r),this.boneInverses.push(new se().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,o=e.length;s<o;s++){let r=e[s];t.bones.push(r.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},wo=class extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new se,Vd=new se,Mr=[],Wd=new Kn,vg=new se,co=new x,ho=new Qn,xi=class extends x{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),Wd.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),ho.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(i),t.ray.intersectsSphere(ho)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Fs),Vd.multiplyMatrices(i,Fs),co.matrixWorld=Vd,co.raycast(t,Mr);for(let r=0,a=Mr.length;r<a;r++){let l=Mr[r];l.instanceId=o,l.object=this,e.push(l)}Mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,qc,Nn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ws=class extends pi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xd=new se,Tc=new To,Sr=new Qn,_r=new H,bo=class extends Le{constructor(t=new Ce,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=o,t.ray.intersectsSphere(Sr)===!1)return;Xd.copy(s).invert(),Tc.copy(t.ray).applyMatrix4(Xd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let g=f,E=u;g<E;g++){let m=c.getX(g);_r.fromBufferAttribute(d,m),qd(_r,m,l,s,t,e,this)}}else{let f=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let g=f,E=u;g<E;g++)_r.fromBufferAttribute(d,g),qd(_r,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function qd(n,t,e,i,s,o,r){let a=Tc.distanceSqToPoint(n);if(a<e){let l=new H;Tc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var On=class extends mn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,o=i.length,r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);let h=i[s],f=i[s+1]-h,u=(r-h)/f;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new rt:new H);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new H,s=[],o=[],r=[],a=new H,l=new se;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new H)}o[0]=new H,r[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(sn(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(a,g))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(sn(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ro=class extends In{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let i=e,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends Ro{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,u=(a-r)/h-(l-r)/(h+d)+(l-a)/d;f*=h,u*=h,s(r,a,f,u)},calc:function(o){let r=o*o,a=r*o;return n+t*o+e*r+i*a}}}var wr=new H,pl=new Kc,ml=new Kc,gl=new Kc,mi=class extends In{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(wr.subVectors(s[0],s[1]).add(s[0]),c=wr);let d=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(wr.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=wr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),E=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);E<1e-4&&(E=1),g<1e-4&&(g=E),m<1e-4&&(m=E),pl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,E,m),ml.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,E,m),gl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,E,m)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ml.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),gl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(pl.calc(l),ml.calc(l),gl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yd(n,t,e,i,s){let o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function Mg(n,t){let e=1-n;return e*e*t}function Sg(n,t){return 2*(1-n)*n*t}function _g(n,t){return n*n*t}function go(n,t,e,i){return Mg(n,t)+Sg(n,e)+_g(n,i)}function wg(n,t){let e=1-n;return e*e*e*t}function bg(n,t){let e=1-n;return 3*e*e*n*t}function Rg(n,t){return 3*(1-n)*n*n*t}function Fg(n,t){return n*n*n*t}function Eo(n,t,e,i,s){return wg(n,t)+bg(n,e)+Rg(n,i)+Fg(n,s)}var Jr=class extends In{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){let i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Eo(t,s.x,o.x,r.x,a.x),Eo(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mc=class extends In{constructor(t=new H,e=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new H){let i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Eo(t,s.x,o.x,r.x,a.x),Eo(t,s.y,o.y,r.y,a.y),Eo(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kr=class extends In{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends In{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends In{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(go(t,s.x,o.x,r.x),go(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends In{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){let i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(go(t,s.x,o.x,r.x),go(t,s.y,o.y,r.y),go(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(Yd(a,l.x,c.x,h.x,d.x),Yd(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},_c=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:mi,CubicBezierCurve:Jr,CubicBezierCurve3:Mc,EllipseCurve:Ro,LineCurve:Kr,LineCurve3:Sc,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:jr,SplineCurve:ta}),wc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _c[s.type]().fromJSON(s))}return this}},Fo=class extends wc{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Kr(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let o=new Qr(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){let a=new Jr(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){let c=new Ro(t,e,i,s,o,r,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Co=class n extends Ce{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=sn(s,0,Math.PI*2);let o=[],r=[],a=[],l=[],c=[],h=1/e,d=new H,f=new rt,u=new H,g=new H,E=new H,m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,u.x=p*1,u.y=-m,u.z=p*0,E.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(E.x,E.y,E.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=E.x,u.y+=E.y,u.z+=E.z,u.normalize(),l.push(u.x,u.y,u.z),E.copy(g)}for(let T=0;T<=e;T++){let A=i+T*h*s,y=Math.sin(A),C=Math.cos(A);for(let F=0;F<=t.length-1;F++){d.x=t[F].x*y,d.y=t[F].y,d.z=t[F].x*C,r.push(d.x,d.y,d.z),f.x=T/e,f.y=F/(t.length-1),a.push(f.x,f.y);let w=l[3*F+0]*y,P=l[3*F+1],b=l[3*F+0]*C;c.push(w,P,b)}}for(let T=0;T<e;T++)for(let A=0;A<t.length-1;A++){let y=A+T*t.length,C=y,F=y+t.length,w=y+t.length+1,P=y+1;o.push(C,F,P),o.push(w,P,F)}this.setIndex(o),this.setAttribute("position",new Jt(r,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Po=class n extends Co{constructor(t=1,e=1,i=4,s=8){let o=new Fo;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Ge=class n extends Ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let o=[],r=[],a=[],l=[],c=new H,h=new rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bt=class n extends Ce{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],d=[],f=[],u=[],g=0,E=[],m=i/2,p=0;T(),r===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(u,2));function T(){let y=new H,C=new H,F=0,w=(e-t)/i;for(let P=0;P<=o;P++){let b=[],S=P/o,D=S*(e-t)+t;for(let O=0;O<=s;O++){let G=O/s,B=G*l+a,Y=Math.sin(B),V=Math.cos(B);C.x=D*Y,C.y=-S*i+m,C.z=D*V,d.push(C.x,C.y,C.z),y.set(Y,w,V).normalize(),f.push(y.x,y.y,y.z),u.push(G,1-S),b.push(g++)}E.push(b)}for(let P=0;P<s;P++)for(let b=0;b<o;b++){let S=E[b][P],D=E[b+1][P],O=E[b+1][P+1],G=E[b][P+1];(t>0||b!==0)&&(h.push(S,D,G),F+=3),(e>0||b!==o-1)&&(h.push(D,O,G),F+=3)}c.addGroup(p,F,0),p+=F}function A(y){let C=g,F=new rt,w=new H,P=0,b=y===!0?t:e,S=y===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*S,0),f.push(0,S,0),u.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let B=O/s*l+a,Y=Math.cos(B),V=Math.sin(B);w.x=b*V,w.y=m*S,w.z=b*Y,d.push(w.x,w.y,w.z),f.push(0,S,0),F.x=Y*.5+.5,F.y=V*.5*S+.5,u.push(F.x,F.y),g++}for(let O=0;O<s;O++){let G=C+O,B=D+O;y===!0?h.push(B,B+1,G):h.push(B+1,B,G),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pe=class n extends Bt{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class n extends Ce{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let o=[],r=[];a(s),c(i),h(),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(o.slice(),3)),this.setAttribute("uv",new Jt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let A=new H,y=new H,C=new H;for(let F=0;F<e.length;F+=3)u(e[F+0],A),u(e[F+1],y),u(e[F+2],C),l(A,y,C,T)}function l(T,A,y,C){let F=C+1,w=[];for(let P=0;P<=F;P++){w[P]=[];let b=T.clone().lerp(y,P/F),S=A.clone().lerp(y,P/F),D=F-P;for(let O=0;O<=D;O++)O===0&&P===F?w[P][O]=b:w[P][O]=b.clone().lerp(S,O/D)}for(let P=0;P<F;P++)for(let b=0;b<2*(F-P)-1;b++){let S=Math.floor(b/2);b%2===0?(f(w[P][S+1]),f(w[P+1][S]),f(w[P][S])):(f(w[P][S+1]),f(w[P+1][S+1]),f(w[P+1][S]))}}function c(T){let A=new H;for(let y=0;y<o.length;y+=3)A.x=o[y+0],A.y=o[y+1],A.z=o[y+2],A.normalize().multiplyScalar(T),o[y+0]=A.x,o[y+1]=A.y,o[y+2]=A.z}function h(){let T=new H;for(let A=0;A<o.length;A+=3){T.x=o[A+0],T.y=o[A+1],T.z=o[A+2];let y=m(T)/2/Math.PI+.5,C=p(T)/Math.PI+.5;r.push(y,1-C)}g(),d()}function d(){for(let T=0;T<r.length;T+=6){let A=r[T+0],y=r[T+2],C=r[T+4],F=Math.max(A,y,C),w=Math.min(A,y,C);F>.9&&w<.1&&(A<.2&&(r[T+0]+=1),y<.2&&(r[T+2]+=1),C<.2&&(r[T+4]+=1))}}function f(T){o.push(T.x,T.y,T.z)}function u(T,A){let y=T*3;A.x=t[y+0],A.y=t[y+1],A.z=t[y+2]}function g(){let T=new H,A=new H,y=new H,C=new H,F=new rt,w=new rt,P=new rt;for(let b=0,S=0;b<o.length;b+=9,S+=6){T.set(o[b+0],o[b+1],o[b+2]),A.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),F.set(r[S+0],r[S+1]),w.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),C.copy(T).add(A).add(y).divideScalar(3);let D=m(C);E(F,S+0,T,D),E(w,S+2,A,D),E(P,S+4,y,D)}}function E(T,A,y,C){C<0&&T.x===1&&(r[A]=T.x-1),y.x===0&&y.z===0&&(r[A]=C/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},wn=class n extends ea{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Io=class extends Fo{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fo().fromJSON(s))}return this}},Cg={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=_0(n,0,s,e,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,f,u;if(i&&(o=xg(n,t,o,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)d=n[g],f=n[g+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Do(o,r,e,a,l,u,0),r}};function _0(n,t,e,i,s){let o,r;if(s===Xg(n,t,e,i)>0)for(o=t;o<e;o+=i)r=Zd(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=Zd(o,n[o],n[o+1],r);return r&&ca(r,r.next)&&(xo(r),r=r.next),r}function es(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ca(e,e.next)||Oe(e.prev,e,e.next)===0)){if(xo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Do(n,t,e,i,s,o,r){if(!n)return;!r&&o&&Og(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?Ig(n,i,s,o):Pg(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),xo(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=Dg(es(n),t,e),Do(n,t,e,i,s,o,2)):r===2&&Hg(n,t,e,i,s,o):Do(es(n),t,e,i,s,o,1);break}}}function Pg(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,f=s>o?s>r?s:r:o>r?o:r,u=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Ps(s,a,o,l,r,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ig(n,t,e,i){let s=n.prev,o=n,r=n.next;if(Oe(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,d=o.y,f=r.y,u=a<l?a<c?a:c:l<c?l:c,g=h<d?h<f?h:f:d<f?d:f,E=a>l?a>c?a:c:l>c?l:c,m=h>d?h>f?h:f:d>f?d:f,p=bc(u,g,t,e,i),T=bc(E,m,t,e,i),A=n.prevZ,y=n.nextZ;for(;A&&A.z>=p&&y&&y.z<=T;){if(A.x>=u&&A.x<=E&&A.y>=g&&A.y<=m&&A!==s&&A!==r&&Ps(a,h,l,d,c,f,A.x,A.y)&&Oe(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=u&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Ps(a,h,l,d,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=p;){if(A.x>=u&&A.x<=E&&A.y>=g&&A.y<=m&&A!==s&&A!==r&&Ps(a,h,l,d,c,f,A.x,A.y)&&Oe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=T;){if(y.x>=u&&y.x<=E&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Ps(a,h,l,d,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Dg(n,t,e){let i=n;do{let s=i.prev,o=i.next.next;!ca(s,o)&&w0(s,i,i.next,o)&&Ho(s,o)&&Ho(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),xo(i),xo(i.next),i=n=o),i=i.next}while(i!==n);return es(i)}function Hg(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&kg(r,a)){let l=b0(r,a);r=es(r,r.next),l=es(l,l.next),Do(r,t,e,i,s,o,0),Do(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function xg(n,t,e,i){let s=[],o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=_0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Gg(c));for(s.sort(Lg),o=0;o<s.length;o++)e=Bg(s[o],e);return e}function Lg(n,t){return n.x-t.x}function Bg(n,t){let e=Ug(n,t);if(!e)return t;let i=b0(e,n);return es(i,i.next),es(e,e.next)}function Ug(n,t){let e=t,i=-1/0,s,o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Ps(r<c?o:i,r,l,c,r<c?i:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),Ho(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Ng(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Ng(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function Og(n,t,e,i){let s=n;do s.z===0&&(s.z=bc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(n){let t,e,i,s,o,r,a,l,c=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(r>1);return n}function bc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Gg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ps(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function kg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vg(n,t)&&(Ho(n,t)&&Ho(t,n)&&Wg(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||ca(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ca(n,t){return n.x===t.x&&n.y===t.y}function w0(n,t,e,i){let s=Rr(Oe(n,t,e)),o=Rr(Oe(n,t,i)),r=Rr(Oe(e,i,n)),a=Rr(Oe(e,i,t));return!!(s!==o&&r!==a||s===0&&br(n,e,t)||o===0&&br(n,i,t)||r===0&&br(e,n,i)||a===0&&br(e,t,i))}function br(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Rr(n){return n>0?1:n<0?-1:0}function Vg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&w0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ho(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function Wg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function b0(n,t){let e=new Rc(n.i,n.x,n.y),i=new Rc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Zd(n,t,e,i){let s=new Rc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xg(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var yo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];$d(t),Jd(i,t);let r=t.length;e.forEach($d);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Jd(i,e[l]);let a=Cg.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function $d(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Jd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Lo=class n extends ea{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var na=class n extends Ce{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new H,g=new rt;for(let E=0;E<=s;E++){for(let m=0;m<=i;m++){let p=o+m/i*r;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let E=0;E<s;E++){let m=E*(i+1);for(let p=0;p<i;p++){let T=p+m,A=T,y=T+i+1,C=T+i+2,F=T+1;a.push(A,y,F),a.push(y,C,F)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ia=class n extends Ce{constructor(t=new Io([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],o=[],r=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(r,2));function c(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,g=f.holes;yo.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){let T=g[m];yo.isClockWise(T)===!0&&(g[m]=T.reverse())}let E=yo.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){let T=g[m];u=u.concat(T)}for(let m=0,p=u.length;m<p;m++){let T=u[m];s.push(T.x,T.y,0),o.push(0,0,1),r.push(T.x,T.y)}for(let m=0,p=E.length;m<p;m++){let T=E[m],A=T[0]+d,y=T[1]+d,C=T[2]+d;i.push(A,y,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let r=e[t.shapes[s]];i.push(r)}return new n(i,t.curveSegments)}};function qg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ot=class n extends Ce{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,h=[],d=new H,f=new H,u=[],g=[],E=[],m=[];for(let p=0;p<=i;p++){let T=[],A=p/i,y=0;p===0&&r===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let F=C/e;d.x=-t*Math.cos(s+F*o)*Math.sin(r+A*a),d.y=t*Math.cos(r+A*a),d.z=t*Math.sin(s+F*o)*Math.sin(r+A*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),E.push(f.x,f.y,f.z),m.push(F+y,1-A),T.push(c++)}h.push(T)}for(let p=0;p<i;p++)for(let T=0;T<e;T++){let A=h[p][T+1],y=h[p][T],C=h[p+1][T],F=h[p+1][T+1];(p!==0||r>0)&&u.push(A,y,F),(p!==i-1||l<Math.PI)&&u.push(y,C,F)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(E,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Be=class n extends Ce{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],l=[],c=[],h=new H,d=new H,f=new H;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let E=g/s*o,m=u/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(E),d.y=(t+e*Math.cos(m))*Math.sin(E),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(E),h.y=t*Math.sin(E),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let E=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,T=(s+1)*u+g;r.push(E,m,T),r.push(m,p,T)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Li=class n extends Ce{constructor(t=new jr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};let r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new H,l=new H,c=new rt,h=new H,d=[],f=[],u=[],g=[];E(),this.setIndex(g),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(u,2));function E(){for(let A=0;A<e;A++)m(A);m(o===!1?e:0),T(),p()}function m(A){h=t.getPointAt(A/e,h);let y=r.normals[A],C=r.binormals[A];for(let F=0;F<=s;F++){let w=F/s*Math.PI*2,P=Math.sin(w),b=-Math.cos(w);l.x=b*y.x+P*C.x,l.y=b*y.y+P*C.y,l.z=b*y.z+P*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let A=1;A<=e;A++)for(let y=1;y<=s;y++){let C=(s+1)*(A-1)+(y-1),F=(s+1)*A+(y-1),w=(s+1)*A+y,P=(s+1)*(A-1)+y;g.push(C,F,P),g.push(F,w,P)}}function T(){for(let A=0;A<=e;A++)for(let y=0;y<=s;y++)c.x=A/e,c.y=y/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new _c[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var pt=class extends pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=u0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let r;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=e[++i],t<s)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=e[--i-1],t>=o)break t}r=i,i=0;break e}break n}for(;i<r;){let a=i+r>>>1;t<e[a]?r=a:i=a+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=i[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,r=t+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:o=t,a=2*e-i;break;case kh:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:r=t,l=2*i-e;break;case kh:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),E=g*g,m=E*g,p=-f*m+2*f*E-f*g,T=(1+f)*m+(-1.5-2*f)*E+(-.5+f)*g+1,A=(-1-u)*m+(1.5+u)*E+.5*g,y=u*m-u*E;for(let C=0;C!==a;++C)o[C]=p*r[h+C]+T*r[c+C]+A*r[l+C]+y*r[d+C];return o}},Cc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)o[f]=r[c+f]*d+r[l+f]*h;return o}},Pc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case ic:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<t;)++o;for(;r!==-1&&i[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(s!==void 0&&Yg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ba,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let E=e[d+g];if(E!==e[f+g]||E!==e[u+g]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let d=a*i,f=r*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++r}}if(o>0){t[r]=t[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ic;var ns=class extends zn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=xr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends zn{};Ic.prototype.ValueTypeName="color";var Dc=class extends zn{};Dc.prototype.ValueTypeName="number";var Hc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Di.slerpFlat(o,0,r,c-a,r,c,l);return o}},sa=class extends zn{InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends zn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=xr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends zn{};xc.prototype.ValueTypeName="vector";var Lc=class{constructor(t,e,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Zg=new Lc,Bc=class{constructor(t){this.manager=t!==void 0?t:Zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new K(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ct=class extends qs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},El=new se,Kd=new H,Qd=new H,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uc=class extends Bo{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=Br*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},an=class extends qs{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Uc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},jd=new se,fo=new H,yl=new H,Nc=class extends Bo{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),fo.setFromMatrixPosition(t.matrixWorld),i.position.copy(fo),yl.copy(i.position),yl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(yl),i.updateMatrixWorld(),s.makeTranslation(-fo.x,-fo.y,-fo.z),jd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd)}},It=class extends qs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Oc=class extends Bo{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gn=class extends qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=t0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=t0();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function t0(){return 0}var Qc="\\[\\]\\.:\\/",$g=new RegExp("["+Qc+"]","g"),jc="[^"+Qc+"]",Jg="[^"+Qc.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",jc),Qg=/(WCOD+)?/.source.replace("WCOD",Jg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),tE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),eE=new RegExp("^"+Kg+Qg+jg+tE+"$"),nE=["material","materials","bones","map"],zc=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($g,"")}static parseTrackName(t){let e=eE.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);nE.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=zc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);var ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iE=new Gs(-1,1,1,-1,0,1),th=class extends Ce{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},sE=new th,Js=class{constructor(t){this._mesh=new x(sE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ei=class extends gi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zs.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Js(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Uo=class extends gi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},da=class extends gi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ei(ha),this.copyPass.material.blending=Zn,this.clock=new oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uo!==void 0&&(r instanceof Uo?i=!0:r instanceof da&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var R0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ks=class n extends gi{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new K(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new je(o,r,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new je(o,r,{type:gn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new je(o,r,{type:gn});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}let a=R0;this.highPassUniforms=Zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ha;this.copyUniforms=Zs.clone(h.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:rn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new K,this.oldClearAlpha=1,this.basic=new Gt,this.fsQuad=new Js(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ks.BlurDirectionX=new rt(1,0);Ks.BlurDirectionY=new rt(0,1);var ss=1280,os=720;function mt(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var eh=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),No=(n,t,e)=>n+(t-n)*e,Oo=(n,t,e)=>{let i=eh((e-n)/(t-n));return i*i*(3-2*i)};var oE=n=>(n=eh(n),n*n*(3-2*n));function pa(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let i=oE((t-n[e-1][0])/(n[e][0]-n[e-1][0])),s=n[e-1][1],o=n[e][1];return Array.isArray(s)?s.map((r,a)=>No(r,o[a],i)):No(s,o,i)}return n[n.length-1][1]}var rE={uniforms:{tColor:{value:null},tDepth:{value:null},near:{value:.1},far:{value:400},focus:{value:6},range:{value:3},maxBlur:{value:22},res:{value:new rt(ss,os)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tColor,tDepth;uniform float near,far,focus,range,maxBlur;uniform vec2 res;
  float lin(float z){float n=z*2.-1.;return 2.*near*far/(far+near-n*(far-near));}
  float coc(vec2 uv){float d=lin(texture2D(tDepth,uv).r);return clamp((d-focus)/(d<focus?range*.6:range),-1.,1.);}
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
  void main(){float c0=coc(vUv);float r0=abs(c0)*maxBlur;vec3 sum=texture2D(tColor,vUv).rgb;float w=1.;float rot=hash(vUv*res)*6.283;
    const float G=2.39996;for(int i=1;i<72;i++){float fi=float(i);float r=sqrt(fi/72.)*maxBlur;float an=fi*G+rot;vec2 uv=vUv+vec2(cos(an),sin(an))*r/res;float c=coc(uv);float rs=abs(c)*maxBlur;
      float k=c<c0?smoothstep(r-1.5,r+1.5,rs):smoothstep(r-1.5,r+1.5,r0);sum+=texture2D(tColor,uv).rgb*k;w+=k;}
    gl_FragColor=vec4(sum/w,1.);}`},aE={uniforms:{tDiffuse:{value:null},vig:{value:.42},exposure:{value:1},grain:{value:.016},frame:{value:0},tint:{value:new K(1,1,1)},sat:{value:1},flash:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float vig,exposure,grain,frame,sat,flash;uniform vec3 tint;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+frame)*43758.5453);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb*exposure*tint;c=aces(c*.88);
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
    vec2 q=(vUv-.5)*vec2(.86,1.);float v=smoothstep(.32,.86,length(q));c*=1.-vig*v;
    c=pow(c,vec3(1./2.2));c+=(rnd(vUv*vec2(1280.,720.))-.5)*grain;c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`},ua=class{constructor(t){let e=this.r=new Xr({canvas:t,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.setPixelRatio(1),e.setSize(ss,os,!1),e.shadowMap.enabled=!0,e.shadowMap.type=kc,e.toneMapping=$n,e.outputColorSpace=Bi;let i=new ks(ss,os);i.type=ui,this.rt=new je(ss,os,{type:gn,samples:2,depthTexture:i}),this.composer=new fa(e,new je(ss,os,{type:gn})),this.dof=new Ei(rE,"tDummy"),this.dof.uniforms.tColor.value=this.rt.texture,this.dof.uniforms.tDepth.value=i,this.bloom=new Ks(new rt(ss/2,os/2),.45,.75,.82),this.grade=new Ei(aE),this.composer.addPass(this.dof),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.shots=[]}add(t){this.shots.push(t)}render(t){let e=this.shots.find(r=>t>=r.t0&&t<r.t1)||this.shots[this.shots.length-1];e.update(t,t-e.t0,this);let i=e.update(t,t-e.t0,this)||{},s=this.dof.uniforms,o=this.grade.uniforms;s.near.value=e.camera.near,s.far.value=e.camera.far,s.focus.value=i.focus??6,s.range.value=i.range??3,s.maxBlur.value=i.blur??20,this.bloom.strength=i.bloom??.45,this.bloom.threshold=i.bloomT??.82,this.bloom.radius=i.bloomR??.75,o.vig.value=i.vig??.42,o.exposure.value=i.exposure??1,o.sat.value=i.sat??1,o.flash.value=i.flash??0,o.frame.value=Math.floor(t*30)%97,o.tint.value.set(i.tint??"#ffffff"),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(e.scene,e.camera),this.r.setRenderTarget(null),this.composer.render()}};function F0(n,t,e,i=40){let s=new qr;s.background=new K(e);let o=new on(i,ss/os,.08,400);return{t0:n,t1:t,scene:s,camera:o,update(){return{}}}}function C0(n,t,e,i=0){n.position.set(t[0],t[1],t[2]),n.up.set(Math.sin(i),Math.cos(i),0),n.lookAt(e[0],e[1],e[2])}var yn=1/420,nh=new Map;function An(n,t,e,i){if(nh.has(n))return nh.get(n);let s=document.createElement("canvas");s.width=t*2,s.height=e*2;let o=s.getContext("2d");o.scale(2,2),o.lineJoin="round",o.lineCap="round",i(o,t,e);let r=new On(s);return r.colorSpace=Ne,r.anisotropy=8,r.generateMipmaps=!0,r.premultiplyAlpha=!1,nh.set(n,r),r}var ye=n=>new Path2D(n);function nn(n,t,e){n.save(),n.fillStyle=e,n.fill(t),n.restore()}function kn(n,t,e,i,s,...o){let r=n.createLinearGradient(t,e,i,s);return o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),r}var Ui={hero:{a:"#43C4B4",b:"#27998C",c:"#1F7C72",s:"#6FDCCB",kind:"hoodie",cuff:"#2A9F93"},jaleco:{a:"#F6F4EE",b:"#D9D6CE",c:"#B9B6AE",s:"#FFFFFF",kind:"coat",cuff:"#E9E6DE",pants:"#2E3648"},terno2:{a:"#3C4C72",b:"#2A3756",c:"#1E2842",s:"#6D80A8",kind:"suit",cuff:"#F2EFE8"},terno3:{a:"#6A3A44",b:"#4C2830",c:"#381D23",s:"#8F5A66",kind:"suit",cuff:"#F2EFE8"},avental:{a:"#D2483A",b:"#AE3429",c:"#8A261D",s:"#EF7E70",kind:"hoodie",cuff:"#8A261D"},terno:{a:"#2E3442",b:"#1C2029",c:"#14171e",s:"#566072",kind:"suit",cuff:"#F2EFE8"},rosa:{a:"#F08AA0",b:"#D66A86",c:"#B44F6C",s:"#F9B6C4",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF3DA"},amarelo:{a:"#F7CC58",b:"#E3A92F",c:"#C78F22",s:"#FFE596",kind:"blouse",cuff:"#111",pants:"#59607a"},verde:{a:"#8EAE86",b:"#6F9068",c:"#58744f",s:"#B6CFAE",kind:"dress",cuff:"#111",belt:"#EFC04F",flora:"#FFF8E6"},azul:{a:"#6F97C4",b:"#4C729F",c:"#3A5A82",s:"#A3C2E0",kind:"blouse",cuff:"#111",pants:"#3a3f55"},laranja:{a:"#F2A766",b:"#DD8A45",c:"#BC6F2E",s:"#FBCB9B",kind:"hoodie",cuff:"#BC6F2E"},roxo:{a:"#A98AD0",b:"#8667B0",c:"#6D5093",s:"#CDB6E6",kind:"dress",cuff:"#111",belt:"#F2F0E6",flora:"#F6E4FF"}};function lE(n,t){return An("torso_"+t,300,320,e=>{if(e.translate(150,20),n.kind==="hoodie"){let i=ye("M-92 34 Q-60 2 0 -2 Q60 2 92 34 Q106 130 104 262 L-104 262 Q-106 130 -92 34Z");nn(e,i,kn(e,-100,0,100,260,n.a,n.b)),e.fillStyle=n.c,e.globalAlpha=.3,e.fill(ye("M60 20 Q100 40 104 262 L52 262 Q70 150 60 20Z")),e.globalAlpha=1,e.fillStyle=n.b,e.fill(ye("M-70 26 Q0 92 70 26 Q84 44 72 70 Q0 118 -72 70 Q-84 44 -70 26Z")),e.fillStyle=n.c,e.fill(ye("M-44 22 Q0 -4 44 22 Q30 62 0 66 Q-30 62 -44 22Z")),e.strokeStyle="#F4F4EE",e.lineWidth=5,e.beginPath(),e.moveTo(-18,66),e.lineTo(-20,126),e.moveTo(18,66),e.lineTo(20,126),e.stroke(),e.fillStyle="#F4F4EE",e.beginPath(),e.arc(-20,130,4.5,0,7),e.arc(20,130,4.5,0,7),e.fill(),e.fillStyle=n.b,e.strokeStyle=n.c,e.lineWidth=3.5;let s=ye("M-62 164 L62 164 L78 240 L-78 240Z");e.fill(s),e.stroke(s),e.fillStyle=n.c,e.fillRect(-104,240,208,24),e.strokeStyle=n.b,e.lineWidth=2.5;for(let o=-100;o<104;o+=10)e.beginPath(),e.moveTo(o,242),e.lineTo(o,263),e.stroke()}else if(n.kind==="suit"){nn(e,ye("M-92 26 Q-46 4 0 4 Q46 4 92 26 Q104 130 100 280 L-100 280 Q-104 130 -92 26Z"),kn(e,-100,0,100,280,n.a,n.b)),e.strokeStyle="#ffffff10",e.lineWidth=2;for(let i=-92;i<96;i+=13)e.beginPath(),e.moveTo(i,30),e.lineTo(i,280),e.stroke();e.fillStyle="#F4F2EA",e.fill(ye("M-34 6 L34 6 L10 138 L-10 138Z")),e.fillStyle="#39AE9F",e.fill(ye("M-13 16 L13 16 L8 30 L18 116 L0 138 L-18 116 L-8 30Z")),e.strokeStyle="#8FDCCF",e.lineWidth=2;for(let i=0;i<4;i++)e.beginPath(),e.moveTo(-10,52+i*20),e.lineTo(10,44+i*20),e.stroke();e.fillStyle=n.c,e.fill(ye("M-34 6 L-58 22 L-46 66 L-8 146 L-12 150 L-34 6Z")),e.fill(ye("M34 6 L58 22 L46 66 L8 146 L12 150 L34 6Z")),e.fillStyle="#39AE9F",e.fill(ye("M-70 86 L-34 86 L-46 70 L-58 70Z")),e.fillStyle="#0d0f14",e.beginPath(),e.arc(0,176,7,0,7),e.arc(0,216,7,0,7),e.fill()}else if(n.kind==="coat")nn(e,ye("M-88 26 Q-44 4 0 4 Q44 4 88 26 Q100 150 104 292 L-104 292 Q-100 150 -88 26Z"),kn(e,-100,0,100,290,n.a,n.b)),e.fillStyle="#39AE9F",e.fill(ye("M-30 6 L30 6 L12 118 L-12 118Z")),e.fillStyle="#20273a",e.fillRect(-13,16,26,100),e.fillStyle=n.c,e.fill(ye("M-30 6 L-54 24 L-30 78 L-6 128 L-12 134Z")),e.fill(ye("M30 6 L54 24 L30 78 L6 128 L12 134Z")),e.strokeStyle=n.c,e.lineWidth=3,e.beginPath(),e.moveTo(0,130),e.lineTo(0,292),e.stroke(),e.strokeRect(-76,188,54,46),e.strokeRect(22,188,54,46),e.fillStyle="#3F6FB0",e.fillRect(44,182,5,26),e.fillStyle="#C9361F",e.fillRect(56,182,5,22);else if(n.kind==="dress"){nn(e,ye("M-62 14 Q-30 26 0 26 Q30 26 62 14 Q78 40 58 96 L54 118 L-54 118 L-58 96 Q-78 40 -62 14Z"),kn(e,-60,0,60,120,n.a,n.b)),nn(e,ye("M-52 118 L52 118 Q90 190 116 292 Q0 312 -116 292 Q-90 190 -52 118Z"),kn(e,-100,120,100,300,n.a,n.b)),e.fillStyle=n.belt,e.fillRect(-58,104,116,20);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;e.fillStyle=n.flora;for(let o=0;o<34;o++){let r=34+s()*250,a=r<118?52:52+(r-118)*.36,l=(s()*2-1)*a;if(!(r>100&&r<128))for(let c=0;c<5;c++)e.beginPath(),e.arc(l+Math.cos(c*1.256)*5,r+Math.sin(c*1.256)*5,3.2,0,7),e.fill()}}else nn(e,ye("M-74 18 Q-30 30 0 30 Q30 30 74 18 Q88 110 74 196 L-74 196 Q-88 110 -74 18Z"),kn(e,-70,0,70,200,n.a,n.b)),e.fillStyle="#0a0a12",e.fill(ye("M-22 26 L22 26 L0 64Z")),nn(e,ye("M-68 196 L68 196 L74 276 L-74 276Z"),n.pants||"#555",null),e.fillStyle=n.belt||n.c,e.fillRect(-70,192,140,12)})}function P0(n,t,e){return An("sl_"+t+e,90,170,i=>{if(i.translate(45,10),n.kind==="dress"||n.kind==="blouse"){e==="u"?(nn(i,ye("M-26 -2 Q0 -16 26 -2 Q32 34 22 54 Q0 62 -22 54 Q-32 34 -26 -2Z"),kn(i,-26,0,26,50,n.a,n.b)),i.fillStyle="#17161e",i.fillRect(-7,48,14,100)):(nn(i,ye("M-8 -4 L8 -4 L8 136 L-8 136Z"),"#17161e",n.kind?"#FFE9C8":null,3),i.fillStyle="#3a3a48",i.fillRect(-2,0,3,130));return}let s=134,o=e==="u"?27:23,r=e==="u"?23:18;nn(i,ye(`M${-o} 4 Q0 -22 ${o} 4 L${r} ${s} Q0 ${s+16} ${-r} ${s}Z`),kn(i,-o,0,o,0,n.a,n.b)),i.fillStyle=n.s,i.globalAlpha=.5,i.fill(ye(`M${-o+8} 10 L${-o+16} 6 L${-r+13} ${s-6} L${-r+6} ${s-4}Z`)),i.globalAlpha=1,e==="f"&&(i.fillStyle=n.cuff,i.fill(ye(`M-20 ${s-14} Q0 ${s-4} 20 ${s-14} L19 ${s+6} Q0 ${s+16} -19 ${s+6}Z`)))})}function cE(){return An("hand",90,100,n=>{n.translate(45,14);let t=ye("M-20 0 Q-30 22 -26 44 L-22 72 Q-16 80 -11 70 L-10 50 L-6 78 Q0 86 5 76 L5 50 L12 72 Q18 78 22 68 L18 40 L32 44 Q40 38 32 28 L18 8 Q2 -6 -20 0Z");nn(n,t,kn(n,-20,0,20,70,"#34343F","#1C1C25"),"#FFE9C8",4),n.strokeStyle="#4a4a58",n.lineWidth=2,n.beginPath(),n.moveTo(-12,18),n.quadraticCurveTo(0,8,12,16),n.stroke()})}function I0(n){return An("leg"+n,50,160,t=>{t.translate(25,6),t.fillStyle="#191922",t.beginPath(),t.roundRect(-9,-6,18,158,9),t.fill(),t.fillStyle="#46465a",t.fillRect(-2.5,2,3,140)})}function hE(){return An("foot",80,40,n=>{n.translate(26,6),nn(n,ye("M-13 -2 L13 -2 Q40 6 42 22 L-14 22Z"),"#20202A","#FFE9C8",3),n.fillStyle="#E8E4DA",n.fillRect(-14,19,56,5)})}function dE(n="round"){return An("head"+n,300,300,t=>{t.translate(150,150);let e=new Path2D;e.arc(0,0,118,0,7);let i=t.createRadialGradient(10,-46,2,0,0,122);i.addColorStop(0,"#2C2E44"),i.addColorStop(.42,"#14141F"),i.addColorStop(1,"#08080E"),t.fillStyle=i,t.fill(e),t.save(),t.clip(e),t.globalAlpha=.1,t.fillStyle="#9fa4d8",t.beginPath(),t.ellipse(-4,-98,70,16,0,0,7),t.fill(),t.restore()})}var x0={open(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,18,27,t*.06,0,7),n.fill()},look(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(11,0,18,26,0,0,7),n.fill()},lookl(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(-11,0,18,26,0,0,7),n.fill()},down(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,16,18,22,0,0,7),n.fill()},wide(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,-2,23,33,0,0,7),n.fill()},small(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.ellipse(0,0,10,14,0,0,7),n.fill()},happy(n,t){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,8),n.quadraticCurveTo(0,-24,22,8),n.stroke()},shut(n,t){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,-6),n.quadraticCurveTo(0,18,22,-6),n.stroke()},flat(n,t){n.strokeStyle="#F6EFE6",n.lineWidth=8.5,n.beginPath(),n.moveTo(-22,2),n.lineTo(22,2),n.stroke()},smug(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-22,-6),n.lineTo(22,-6),n.quadraticCurveTo(20,24,0,24),n.quadraticCurveTo(-20,24,-22,-6),n.fill()},sad(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,t>0?-14:2),n.lineTo(19,t>0?2:-14),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,t>0?-14:2),n.fill()},angry(n,t){n.fillStyle="#F6EFE6",n.beginPath(),n.moveTo(-19,t>0?6:-14),n.lineTo(19,t>0?-14:6),n.quadraticCurveTo(20,26,0,26),n.quadraticCurveTo(-20,26,-19,t>0?6:-14),n.fill()},heart(n,t){n.fillStyle="#F0728C",n.beginPath(),n.moveTo(0,22),n.bezierCurveTo(-34,-2,-18,-30,0,-10),n.bezierCurveTo(18,-30,34,-2,0,22),n.fill()}};function fE(n,t){return An("eye_"+n+(t?"L":""),300,300,e=>{e.translate(150,150),[-1,1].forEach(i=>{e.save(),e.translate(i*42,0),x0[n](e,i),t&&(e.strokeStyle="#F6EFE6",e.lineWidth=3.5,[0,1,2].forEach(s=>{e.beginPath(),e.moveTo(i*(8+s*6),-22+s*3),e.quadraticCurveTo(i*(16+s*7),-34+s*2,i*(26+s*6),-36+s*5),e.stroke()})),e.restore()}),t&&(e.fillStyle="#E8667F55",[-1,1].forEach(i=>{e.beginPath(),e.ellipse(i*48,40,26,13,0,0,7),e.fill()}))})}function uE(n,t,e){return An("hair_"+n+t,420,500,i=>{if(i.translate(210,170),n==="long"){let s=ye("M-130 -24 Q-136 -146 0 -152 Q136 -146 130 -24 Q150 120 128 250 Q0 276 -128 250 Q-150 120 -130 -24Z");nn(i,s,kn(i,-120,-150,120,250,t,e||t)),i.strokeStyle="#ffffff30",i.lineWidth=7,[[-90,-100,-118,180],[-60,-128,-70,40],[86,-100,112,200],[54,-130,70,60],[10,-146,20,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.25,(r+l)/2,a,l),i.stroke()})}if(n==="bun"){let s=new Path2D;s.arc(0,-152,46,0,7),nn(i,s,t);let o=ye("M-126 -24 Q-128 -128 0 -132 Q128 -128 126 -24 Q124 14 114 34 Q90 -40 0 -60 Q-90 -40 -114 34 Q-124 14 -126 -24Z");nn(i,o,t),i.strokeStyle="#ffffff33",i.lineWidth=6,i.beginPath(),i.moveTo(-60,-112),i.quadraticCurveTo(-10,-128,40,-112),i.stroke()}if(n==="afro"){let s=(o,r,a)=>{let l=new Path2D;l.arc(o,r,a,0,7),nn(i,l,t)};[[-118,-20,52],[-104,-82,56],[-58,-130,58],[0,-148,60],[58,-130,58],[104,-82,56],[118,-20,52],[-118,40,44],[118,40,44]].forEach(o=>s(...o)),i.strokeStyle="#ffffff22",i.lineWidth=4,[[-70,-120],[-10,-140],[60,-118],[100,-70],[-100,-66]].forEach(([o,r])=>{i.beginPath(),i.arc(o,r,26,3.6,5.4),i.stroke()})}if(n==="bob"){let s=ye("M-128 -20 Q-132 -146 0 -150 Q132 -146 128 -20 Q130 74 104 104 L-104 104 Q-130 74 -128 -20Z");nn(i,s,kn(i,0,-150,0,100,t,e||t)),i.strokeStyle="#ffffff30",i.lineWidth=6,[[-80,-110,-112,70],[78,-112,110,70],[0,-142,4,-110]].forEach(([o,r,a,l])=>{i.beginPath(),i.moveTo(o,r),i.quadraticCurveTo(o*1.22,(r+l)/2,a,l),i.stroke()})}n==="old"&&[[-1],[1]].forEach(([s])=>{[[118,-30,40],[132,18,44],[112,62,34],[92,-66,30]].forEach(([o,r,a])=>{let l=new Path2D;l.arc(s*o,r,a,0,7),nn(i,l,"#E9E9EF")})})})}var D0=(n,t={})=>new Gt({map:n,alphaTest:.5,alphaToCoverage:!0,side:he,...t}),H0=new Map,ih=new Map,pE=[];function mE(n){if(ih.has(n))return ih.get(n);let t=n.image,e=document.createElement("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d"),s=7;for(let r=0;r<16;r++){let a=r/16*6.283;i.drawImage(t,Math.cos(a)*s,Math.sin(a)*s)}i.globalCompositeOperation="source-in",i.fillStyle="#FFFFFF",i.fillRect(0,0,e.width,e.height);let o=new On(e);return o.colorSpace=Ne,o.anisotropy=8,ih.set(n,o),o}function En(n,t,e,i,s,o=0,r,a=!1){let l=new et(t*yn,e*yn);l.translate((t/2-i)*yn,(s-e/2)*yn,0);let c=D0(n);r.push(c);let h=new x(l,c);if(h.position.z=o,h.castShadow=!0,!a){let f=D0(mE(n),{color:"#FFE9C8"});pE.push(f);let u=new x(l,f);u.position.z=-.045-o,h.add(u)}let d=H0.get(n);return d||(d=new Hi({depthPacking:Ys,map:n,alphaTest:.5,side:he}),H0.set(n,d)),h.customDepthMaterial=d,h}function gE(){return An("blob",128,128,n=>{let t=n.createRadialGradient(64,64,2,64,64,62);t.addColorStop(0,"#000000AA"),t.addColorStop(.55,"#00000055"),t.addColorStop(1,"#00000000"),n.fillStyle=t,n.fillRect(0,0,128,128)})}function EE(){return An("halo",256,512,n=>{let t=n.createRadialGradient(128,256,10,128,256,128);t.addColorStop(0,"#FFE6C0"),t.addColorStop(.62,"#FFE6C066"),t.addColorStop(1,"#FFE6C000"),n.save(),n.translate(0,0),n.scale(1,2),n.translate(0,-128),n.fillStyle=t,n.fillRect(0,0,256,512),n.restore()})}function sh(n={}){let t=Ui[n.outfit||"hero"],e=n.outfit||"hero",i=new it,s=[],o=new it;i.add(o);let r=316,a=r+262,l={},c={};for(let[m,p,T]of[["L",-1,-.012],["R",1,-.01]]){let A=new it;A.position.set(p*34*yn,r*yn,T);let y=new it;y.position.y=-142*yn,A.add(En(I0(1),50,160,25,6,0,s)),y.add(En(I0(1),50,160,25,6,0,s));let C=En(hE(),80,40,26,6,.001,s);C.position.y=-142*yn,p<0&&(C.scale.x=-1),y.add(C),A.add(y),o.add(A),l[m]={th:A,shin:y}}let h=En(lE(t,e),300,320,150,20,0,s);h.position.y=(a+4)*yn,o.add(h);for(let[m,p,T]of[["L",-1,-.006],["R",1,.006]]){let A=new it;A.position.set(p*(t.kind==="dress"?66:84)*yn,(a-24)*yn,T);let y=new it;y.position.y=-124*yn,A.add(En(P0(t,e,"u"),90,170,45,10,0,s)),y.add(En(P0(t,e,"f"),90,170,45,10,.001,s));let C=En(cE(),90,100,45,14,.002,s);C.position.y=-128*yn,C.scale.set(p>0?-.8:.8,.8,1),y.add(C),A.add(y),o.add(A),c[m]={u:A,f:y,hand:C}}let d=new it;if(d.position.set(0,(a+104)*yn,.02),o.add(d),n.hair){let m=En(uE(n.hair,n.hairc||"#4a2c1a",n.hairhi),420,500,210,170,-.03,s);d.add(m)}if(d.add(En(dE(),300,300,150,150,0,s)),n.hair&&n.hair!=="old"&&n.hair!=="afro"){let m=En(An("fringe_"+n.hair+(n.hairc||""),300,300,p=>{p.translate(150,150);let T=n.hairc||"#4a2c1a";p.fillStyle=T,p.fill(ye(n.hair==="bun"?"M-122 -18 Q-120 -122 0 -124 Q120 -122 122 -18 Q70 -78 0 -84 Q-70 -78 -122 -18Z":"M-124 12 Q-126 -124 0 -126 Q126 -124 124 12 Q106 -44 44 -66 Q0 -76 -44 -66 Q-106 -44 -124 12Z")),p.strokeStyle="#ffffff2c",p.lineWidth=5,p.beginPath(),p.moveTo(-70,-92),p.quadraticCurveTo(-10,-114,54,-96),p.stroke()}),300,300,150,150,.003,s,!0);d.add(m)}if(n.lash){let m=En(An("earring",300,300,p=>{p.translate(150,150),[-1,1].forEach(T=>{p.strokeStyle="#F2C94C",p.lineWidth=6,p.beginPath(),p.arc(T*124,58,15,0,7),p.stroke()})}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}let f={};for(let m of Object.keys(x0)){let p=En(fE(m,n.lash),300,300,150,150,.002,s,!0);p.castShadow=!1,p.visible=m==="open",d.add(p),f[m]=p}if(n.glasses){let m=En(An("glasses",300,300,p=>{p.translate(150,150),p.strokeStyle="#E4E6EC",p.lineWidth=7,p.beginPath(),p.arc(-42,0,36,0,7),p.stroke(),p.beginPath(),p.arc(42,0,36,0,7),p.stroke(),p.beginPath(),p.moveTo(-6,0),p.lineTo(6,0),p.stroke()}),300,300,150,150,.004,s,!0);m.castShadow=!1,d.add(m)}if(n.hat){let m=En(n.hat(An),300,300,150,150,.006,s);d.add(m)}let u=new x(new et(1,.4),new Gt({map:gE(),transparent:!0,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.012,i.add(u);let g=null;n.glow&&(g=new x(new et(2.1,3),new Gt({map:EE(),transparent:!0,depthWrite:!1,opacity:n.glow,blending:rn,side:he})),g.position.set(0,.95,-.09),o.add(g));let E={root:i,body:o,head:d,arms:c,legs:l,eyes:f,mats:s,torso:h,tint(m){s.forEach(p=>p.color.set(m))},eye(m){for(let p in f)f[p].visible=p===m},cheer(m,p=0,T=1){let A=m*6+p,y=Math.sin(A);E.pose({armL:[150+y*16*T,18+y*10],armR:[150-y*16*T,18-y*10],bob:Math.abs(Math.sin(A*.5))*.07*T,head:y*3,legL:[2,0],legR:[2,0]})},opacity(m){s.forEach(p=>{p.transparent=m<1,p.opacity=m,p.alphaTest=m<1?.02:.5,p.alphaToCoverage=m>=1,p.depthWrite=m>=1}),u.material.opacity=m,g&&(g.material.opacity=(n.glow||0)*m)},pose(m={}){let p=Math.PI/180,T=m.armL||[6,4],A=m.armR||[6,4],y=m.legL||[0,0],C=m.legR||[0,0];c.L.u.rotation.z=-T[0]*p,c.L.f.rotation.z=-T[1]*p,c.R.u.rotation.z=A[0]*p,c.R.f.rotation.z=A[1]*p,l.L.th.rotation.z=-y[0]*p,l.L.shin.rotation.z=-y[1]*p,l.R.th.rotation.z=C[0]*p,l.R.shin.rotation.z=C[1]*p,d.rotation.z=(m.head||0)*p,o.rotation.z=(m.lean||0)*p,o.position.y=m.bob||0;let F=m.squash||0;o.scale.set(1-F*.5,1+F,1)},walk(m,p=1,T=1){let A=m*6.4*p,y=Math.sin(A),C=Math.cos(A);E.pose({legL:[y*15*T,Math.max(0,-y)*26*T],legR:[-y*15*T,Math.max(0,y)*26*T],armL:[8-y*12*T,6],armR:[8+y*12*T,6],bob:Math.abs(C)*.03*T,head:y*2})},place(m,p,T=0,A=1){i.position.set(m,T,p),i.scale.setScalar(A)},face(m){let p=m.position;i.rotation.y=Math.atan2(p.x-i.position.x,p.z-i.position.z),u.rotation.z=-i.rotation.y}};return E.pose(),E}function ut(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");e(s,n,t);let o=new On(i);return o.colorSpace=Ne,o.anisotropy=8,o}var rs=(n,t={})=>new pt({color:n,roughness:.88,metalness:0,...t});function M(n,t,e,i,s=0,o=0,r=0,a=!0){let l=new x(new tn(n,t,e),typeof i=="string"?rs(i):i);return l.position.set(s,o,r),l.castShadow=a,l.receiveShadow=!0,l}function Lt(n,t,e=1){let i=ut(128,128,o=>{let r=o.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.25,"#ffffff66"),r.addColorStop(1,"#ffffff00"),o.fillStyle=r,o.fillRect(0,0,128,128)}),s=new Vs(new ts({map:i,color:n,transparent:!0,depthWrite:!1,opacity:e,blending:rn}));return s.scale.set(t,t,1),s}var L0=["#8C4A3C","#6E4152","#4F5A70","#9A6A48","#59685E","#7B3B3B"];function yE(n,t,e,i,s,o=.42){let r=mt(n),a=256*t,l=300*e,c,h=ut(a,l,f=>{f.fillStyle=i,f.fillRect(0,0,a,l);for(let u=0;u<l;u+=12)for(let g=u/12%2*-14;g<a;g+=30)f.fillStyle=`rgba(${r()<.5?"255,235,215":"20,8,8"},${.03+r()*.07})`,f.fillRect(g,u,28,10);for(let u=0;u<e;u++)f.fillStyle="rgba(255,240,220,.14)",f.fillRect(0,u*300+292,a,8)}),d=ut(a,l,f=>{f.fillStyle="#000",f.fillRect(0,0,a,l);let u=h.image.getContext("2d");for(let g=0;g<e;g++)for(let E=0;E<t;E++){let m=E*256+56,p=g*300+60,T=144,A=196,y=r()<o,C=r();if(u.fillStyle="#E8E0CE",u.fillRect(m-9,p-9,T+18,A+18),u.fillStyle="rgba(0,0,0,.35)",u.fillRect(m-18,p+A+9,T+36,12),u.fillStyle="rgba(245,235,215,.8)",u.fillRect(m-18,p+A+6,T+36,8),u.fillStyle=s?y?"#F7C97F":"#1C2238":r()<.5?"#7E93A8":"#94A9B6",u.fillRect(m,p,T,A),y||!s){let F=y?C<.5?"#D69A6A":"#E7AC8C":"#D9D2BE";u.fillStyle=F,u.fillRect(m,p,26,A),u.fillRect(m+T-26,p,26,A)}s||(u.fillStyle="#ffffff30",u.beginPath(),u.moveTo(m+20,p+A),u.lineTo(m+90,p),u.lineTo(m+124,p),u.lineTo(m+54,p+A),u.fill()),u.fillStyle="#E8E0CE",u.fillRect(m+T/2-3,p,6,A),u.fillRect(m,p+A*.45,T,6),y&&s&&(f.fillStyle=C<.5?"#FFC47A":"#FFD79C",f.fillRect(m,p,T,A),f.fillStyle="#000",f.fillRect(m+T/2-3,p,6,A),f.fillRect(m,p+A*.45,T,6))}h.needsUpdate=!0});return d.colorSpace=Ne,{map:h,emissiveMap:d}}function Ni(n,t){let{x:e,z:i,w:s,d:o,floors:r=5,side:a=1,night:l=!0,col:c,shop:h}=t,d=mt(n),f=new it,u=r*2.9+3.6,g=c||L0[Math.floor(d()*L0.length)],E=Math.max(2,Math.round(o/2.1)),m=yE(n,E,r,g,l,t.lit??.42),p=new pt({map:m.map,emissiveMap:m.emissiveMap,emissive:new K(l?.62:0,l?.56:0,l?.48:0),roughness:.95}),T=rs(g),A=[a>0?p:T,a>0?T:p,rs("#2c2730"),T,T,T],y=new x(new tn(s,r*2.9,o),A);y.position.set(e,3.6+r*1.45,i),y.castShadow=y.receiveShadow=!0,f.add(y),f.add(M(s+.5,.5,o+.5,"#3d3540",e,u+.25,i)),f.add(M(s+.3,.35,o+.3,g,e,3.6,i));let C=e+a*(s/2+.01);if(h){let F=ut(1024,180,D=>{D.fillStyle=h.bg,D.fillRect(0,0,1024,180),D.fillStyle="#ffffff22",D.fillRect(0,0,1024,8),D.font=`900 ${h.size||104}px ${h.font||"Fraunces"}`,D.textAlign="center",D.textBaseline="middle",D.fillStyle=h.fg||"#FFF4DC",D.shadowColor=h.fg||"#FFF4DC",D.shadowBlur=l?26:0,D.fillText(h.name,512,96)}),w=new x(new tn(.18,1.05,o-.3),[new pt({map:F,emissiveMap:F,emissive:new K(l?.85:0,l?.85:0,l?.85:0)}),new pt({map:F,emissiveMap:F,emissive:new K(l?.85:0,l?.85:0,l?.85:0)}),rs("#222"),rs("#222"),rs("#222"),rs("#222")]);w.position.set(C+a*.1,3.25,i),a>0&&(w.scale.z=-1),w.castShadow=!0,f.add(w);let P=ut(512,256,D=>{let O=D.createLinearGradient(0,0,0,256);O.addColorStop(0,h.win||"#F4C783"),O.addColorStop(1,"#D59A5C"),D.fillStyle=O,D.fillRect(0,0,512,256);let G=mt(n+9);for(let B=0;B<26;B++)D.fillStyle=["#C64236","#36AEA2","#EABA42","#D2728A","#4A86C7","#F6EFE6"][Math.floor(G()*6)],D.fillRect(G()*490,30+Math.floor(G()*3)*76,12+G()*26,52);for(let B of[84,160,236])D.fillStyle="#6b4530",D.fillRect(0,B,512,7)}),b=new pt({map:P,emissiveMap:P,emissive:new K(l?.62:.1,l?.62:.1,l?.62:.1),roughness:.25});f.add(M(.3,2.8,o-.1,"#3a2a24",C-a*.1,1.4,i));let S=new x(new et(o-.9,2.1),b);S.rotation.y=a*Math.PI/2,S.position.set(C+a*.07,1.5,i),f.add(S);for(let D=-1;D<=1;D++)f.add(M(.08,2.3,.09,"#2a1d18",C+a*.1,1.5,i+D*(o-.9)/2));if(h.awning){let D=ut(512,128,G=>{for(let B=0;B<12;B++)G.fillStyle=B%2?h.awning:"#F4EEDF",G.fillRect(B*512/12,0,42.666666666666664,128)}),O=new x(new et(o-.3,1.3),new pt({map:D,side:he,roughness:.9}));O.rotation.y=a*Math.PI/2,O.rotation.order="YXZ",O.rotation.x=-1,O.position.set(C+a*.55,2.56,i),O.castShadow=!0,f.add(O)}if(l){let D=new It(h.light||"#FFC88A",3.2,7,1.8);D.position.set(C+a*1.7,2.1,i),f.add(D)}}return f}function B0(n,t,e){let i=new x(new et(n,t),e);return i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i}function AE(n="#A99D90"){let t=ut(512,512,e=>{e.fillStyle=n,e.fillRect(0,0,512,512);let i=mt(4);for(let s=0;s<2400;s++)e.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},.035)`,e.fillRect(i()*512,i()*512,2,2);e.strokeStyle="rgba(30,20,20,.42)",e.lineWidth=4,e.strokeRect(0,0,512,512)});return t.wrapS=t.wrapT=we,t}function ma(n,t){let e=ut(1024,1024,s=>{s.fillStyle=t?"#1E1E26":"#4b4a52",s.fillRect(0,0,1024,1024);let o=mt(5);for(let r=0;r<7e3;r++)s.fillStyle=`rgba(255,255,255,${o()*.05})`,s.fillRect(o()*1024,o()*1024,2,2);s.fillStyle="#D9D2BD";for(let r=40;r<1024;r+=256)s.fillRect(504,r,14,130)});e.wrapS=e.wrapT=we,e.repeat.set(1,12);let i=B0(9,240,new pt({map:e,roughness:.78,metalness:.05}));i.position.set(0,0,-100),n.add(i);for(let s of[-1,1]){let o=AE(t?"#8E8378":"#B8AC9D");o.repeat.set(2,100);let r=B0(4.4,240,new pt({map:o,roughness:.92}));r.position.set(s*6.7,.14,-100),n.add(r),n.add(M(.22,.16,240,t?"#B8AFA2":"#D0C6B6",s*4.55,.07,-100,!1))}}function ga(n,t,e,i,s=!0,o=5.5){let r=new it;r.add(M(.09,3.7,.09,"#15151b",t,1.85,e)),r.add(M(.26,.3,.26,"#15151b",t,.15,e));let a=M(.26,.4,.26,new pt({color:"#FFE2AC",emissive:"#FFD089",emissiveIntensity:s?2.2:0}),t,3.85,e,!1);if(r.add(a),r.add(M(.34,.06,.34,"#15151b",t,4.08,e,!1)),s){let l=Lt("#FFB870",1.8,.4);l.position.set(t,3.85,e),r.add(l);let c=new It("#FFC688",o,11,1.6);c.position.set(t,3.5,e),r.add(c)}return n.add(r),r}var U0={};function de(n,t,e,i=1,s=["#2E4F2C","#3B6636","#55813F","#A9B65A"],o=1){let r=new it;r.add(M(.18*i,2.6*i,.18*i,"#2b1e18",t,1.3*i,e));let a=s.join()+o%3,l=U0[a]||(U0[a]=ut(512,512,c=>{let h=mt(o%3+3),d=(f,u,g,E)=>{c.fillStyle=E,c.beginPath();for(let m=0;m<=26;m++){let p=m/26*6.283,T=g*(.86+.14*Math.sin(p*5+f)+h()*.05);c.lineTo(f+Math.cos(p)*T,u+Math.sin(p)*T)}c.fill()};for(let[f,u,g]of[[256,170,130],[150,240,118],[362,240,118],[256,300,128],[188,150,92],[324,150,92]])d(f,u,g,s[0]);for(let[f,u,g]of[[256,150,92],[160,226,80],[350,226,80],[256,270,92]])d(f,u,g,s[1]);for(let[f,u,g]of[[226,122,52],[320,196,46],[160,200,40],[262,240,46]])d(f,u,g,s[2]);c.fillStyle=s[3];for(let f=0;f<70;f++){let u=90+h()*330,g=70+h()*300;c.save(),c.translate(u,g),c.rotate(h()*3),c.beginPath(),c.ellipse(0,0,8,3.6,0,0,7),c.fill(),c.restore()}}));for(let c=0;c<3;c++){let h=new x(new et(3.6*i,3.6*i),new pt({map:l,alphaTest:.5,side:he,roughness:1}));h.position.set(t,3.5*i,e),h.rotation.y=c*1.05+o,h.castShadow=!0,h.customDepthMaterial=new Hi({depthPacking:Ys,map:l,alphaTest:.5,side:he}),r.add(h)}return n.add(r),r}function un(n,t,e,i,s,o,r=3,a=0){let l=ut(1600,900,h=>{h.clearRect(0,0,1600,900);let d=mt(r);for(let f=0;f<3;f++)for(let u=-40;u<1620;){let g=50+d()*110,E=180+d()*(f===0?660:400);if(h.fillStyle=s[f],h.fillRect(u,900-E,g,E),d()<.2&&h.fillRect(u+g/2-4,900-E-60,8,60),o)for(let m=900-E+12;m<890;m+=18)for(let p=u+8;p<u+g-8;p+=14)d()<.34&&(h.fillStyle=f===2?"#FFD999":f===1?"#E9C28C":"#A98BA0",h.fillRect(p,m,7,10));u+=g*.92}}),c=new x(new et(e,i),new Gt({map:l,transparent:!0,fog:!1,depthWrite:!1}));return c.position.set(0,a+i/2,t),n.add(c),c}function Xt(n,t,e,i,s){let o=ut(8,512,a=>{let l=a.createLinearGradient(0,0,0,512);s.forEach(([c,h])=>l.addColorStop(c,h)),a.fillStyle=l,a.fillRect(0,0,8,512)}),r=new x(new et(e,i),new Gt({map:o,fog:!1,depthWrite:!1}));return r.position.set(0,i*.32,t),n.add(r),r}var v=(n,t={})=>new pt({color:n,roughness:.85,...t});function Rt(n,t,e,i={}){let s=new x(new et(t,e),new Gt({map:n,alphaTest:i.blend?0:.5,transparent:!!i.blend,depthWrite:!i.blend,side:he,color:i.color||"#fff",blending:i.add?rn:Ci,fog:i.fog??!0}));return i.shadow&&(s.castShadow=!0,s.customDepthMaterial=new Hi({depthPacking:Ys,map:n,alphaTest:.5,side:he})),s}function oh(n,t){n.rotation.y=Math.atan2(t.position.x-n.position.x,t.position.z-n.position.z)}var rh={value:0};function Ea(n="#8E3D30",t=4,e=3){let i=ut(1024,1024,s=>{s.fillStyle="#4b2a24",s.fillRect(0,0,1024,1024);let o=mt(7);for(let r=0,a=0;a<1024;a+=34,r++)for(let l=r%2*-44;l<1024;l+=88){let c=o();s.fillStyle=n,s.globalAlpha=.78+c*.22,s.fillRect(l+2,a+2,84,30),s.globalAlpha=1,s.fillStyle=`rgba(255,${200+c*40},${180+c*30},${c*.1})`,s.fillRect(l+2,a+2,84,6),c>.84&&(s.fillStyle="rgba(30,8,4,.2)",s.fillRect(l+2,a+2,84,30))}});return i.wrapS=i.wrapT=we,i.repeat.set(t,e),i}function N0(n="#A59383",t=12,e=12){let i=ut(1024,1024,s=>{s.fillStyle="#5e5248",s.fillRect(0,0,1024,1024);let o=mt(3);for(let r=0;r<16;r++)for(let a=-1;a<17;a++){let l=o();s.fillStyle=n,s.globalAlpha=.7+l*.3,s.beginPath(),s.roundRect(a*64+r%2*32+3,r*64+3,58,58,12),s.fill(),s.globalAlpha=1}});return i.wrapS=i.wrapT=we,i.repeat.set(t,e),i}var O0=[["#36AEA2","#1F7C72","#1A1A22",null],["#F08AA0","#C75C78","#3a2418","long"],["#F7CC58","#D39E2C","#2a1b18","afro"],["#6F97C4","#4C729F","#D9B65A","bob"],["#F2A766","#CC7E3C","#1d1412","bun"],["#A98AD0","#7E5FA8","#6b3d20","long"],["#8EAE86","#688A60","#111",null],["#E9E5DA","#C8C3B5","#8a4a26","bob"]];function TE(n,t){let[e,i,s,o]=O0[n];return ut(192,384,r=>{r.translate(96,0),r.lineCap="round",r.strokeStyle="#17161e",r.lineWidth=11,r.beginPath(),r.moveTo(-20,270),r.lineTo(-22,378),r.moveTo(20,270),r.lineTo(22,378),r.stroke(),r.strokeStyle=e,r.lineWidth=22,r.beginPath(),t?(r.moveTo(-44,148),r.lineTo(-72,58),r.moveTo(44,148),r.lineTo(72,58)):(r.moveTo(-46,148),r.lineTo(-64,240),r.moveTo(46,148),r.lineTo(64,240)),r.stroke(),r.fillStyle=e,r.beginPath(),r.roundRect(-52,128,104,150,24),r.fill(),r.fillStyle=i,r.fillRect(-52,250,104,26),r.fillStyle="#1C1C25",r.beginPath(),t?(r.arc(-74,50,13,0,7),r.arc(74,50,13,0,7)):(r.arc(-66,246,12,0,7),r.arc(66,246,12,0,7)),r.fill(),(o==="long"||o==="bob")&&(r.fillStyle=s,r.beginPath(),r.roundRect(-64,22,128,o==="long"?160:110,54),r.fill()),o==="afro"&&(r.fillStyle=s,[[-52,58],[-36,28],[0,18],[36,28],[52,58]].forEach(([l,c])=>{r.beginPath(),r.arc(l,c,34,0,7),r.fill()})),o==="bun"&&(r.fillStyle=s,r.beginPath(),r.arc(0,14,22,0,7),r.fill());let a=r.createRadialGradient(4,56,2,0,76,58);a.addColorStop(0,"#2A2C40"),a.addColorStop(1,"#0A0A12"),r.fillStyle=a,r.beginPath(),r.arc(0,76,54,0,7),r.fill(),r.fillStyle="#F6EFE6",r.beginPath(),r.ellipse(-20,76,8,12,0,0,7),r.ellipse(20,76,8,12,0,0,7),r.fill(),o&&(r.fillStyle=s,r.beginPath(),r.moveTo(-54,70),r.quadraticCurveTo(-52,22,0,22),r.quadraticCurveTo(52,22,54,70),r.quadraticCurveTo(26,40,0,40),r.quadraticCurveTo(-26,40,-54,70),r.fill())})}function as(n,t,e={}){let{h:i=1.75,jump:s=.1,tint:o="#ffffff",seed:r=2}=e,a=mt(r),l={};for(let c of t){let h=Math.floor(a()*O0.length)+(a()<(e.raised??.5)?100:0);(l[h]=l[h]||[]).push(c)}for(let c in l){let h=c>=100,d=c%100,f=TE(d,h),u=new Gt({map:f,alphaTest:.5,side:he,color:o});u.onBeforeCompile=m=>{m.uniforms.uT=rh,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float ph = ip.x*3.1 + ip.z*2.3; transformed.y += abs(sin(uT*${(5+d%3).toFixed(1)} + ph))*${s.toFixed(3)}/${i.toFixed(2)};`)};let g=new xi(new et(i*.5,i),u,l[c].length),E=new Le;l[c].forEach((m,p)=>{E.position.set(m[0],(m[2]||0)+i/2,m[1]),E.rotation.y=m[3]||0;let T=.92+a()*.16;E.scale.set(T,T,1),E.updateMatrix(),g.setMatrixAt(p,E.matrix)}),g.frustumCulled=!1,n.add(g)}}function Xe(n,t=2600,e=300,i=1){let s=mt(i),o=new Float32Array(t*3),r=new Float32Array(t*3);for(let d=0;d<t;d++){let f=s()*2-1,u=s()*6.283,g=Math.sqrt(1-f*f);o[d*3]=g*Math.cos(u)*e,o[d*3+1]=f*e,o[d*3+2]=g*Math.sin(u)*e;let E=.55+s()*.45,m=s();r[d*3]=E*(m>.8?1:.9),r[d*3+1]=E*.94,r[d*3+2]=E*(m<.2?.8:1)}let a=new Ce;a.setAttribute("position",new We(o,3)),a.setAttribute("color",new We(r,3));let l=ut(32,32,d=>{let f=d.createRadialGradient(16,16,0,16,16,16);f.addColorStop(0,"#fff"),f.addColorStop(.35,"#ffffffaa"),f.addColorStop(1,"#ffffff00"),d.fillStyle=f,d.fillRect(0,0,32,32)}),c=new Ws({map:l,size:3.2,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!1,fog:!1}),h=new bo(a,c);return h.frustumCulled=!1,n.add(h),h}function Ze(n,t,e="#6D4A33"){let i=ut(1024,1024,o=>{o.fillStyle=e,o.fillRect(0,0,1024,1024);let r=mt(8);for(let a=0;a<11;a++){let l=a*94;o.fillStyle=`rgba(${r()<.5?"255,220,180":"20,10,5"},${r()*.13})`,o.fillRect(l,0,94,1024),o.fillStyle="#21140D",o.fillRect(l,0,4,1024);let c=r()*300;for(;c<1024;)o.fillRect(l,c,94,3),c+=340+r()*300}});i.wrapS=i.wrapT=we,i.repeat.set(n/5,t/5);let s=new x(new et(n,t),new pt({map:i,roughness:.55}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}function ke(n,t,e="#D6D3C9",i="#C8C5BA",s=8){let o=ut(256,256,a=>{a.fillStyle=e,a.fillRect(0,0,256,256),a.fillStyle=i,a.fillRect(0,0,128,128),a.fillRect(128,128,128,128)});o.wrapS=o.wrapT=we,o.repeat.set(n/s*4,t/s*4);let r=new x(new et(n,t),new pt({map:o,roughness:.3,metalness:.05}));return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function yi(n,t,e="#FFD9A0",i=.22){let s=ut(64,256,r=>{let a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,e+"FF"),a.addColorStop(1,e+"00"),r.fillStyle=a,r.fillRect(0,0,64,256);let l=r.createLinearGradient(0,0,64,0);l.addColorStop(0,"#000000"),l.addColorStop(.25,"#00000000"),l.addColorStop(.75,"#00000000"),l.addColorStop(1,"#000000"),r.globalCompositeOperation="destination-out",r.fillStyle=l,r.fillRect(0,0,64,256)});return new x(new et(n,t),new Gt({map:s,transparent:!0,opacity:i,depthWrite:!1,blending:rn,side:he,fog:!1}))}function ti(n,t,e,i=1,s="#C76B4A",o="#3E8A52"){let r=new it,a=new x(new Bt(.3,.22,.5,20),v(s));a.position.y=.25,a.castShadow=!0,r.add(a);let l=ut(256,256,h=>{h.clearRect(0,0,256,256);for(let d=0;d<9;d++)h.save(),h.translate(128,250),h.rotate((d-4)*.3),h.fillStyle=d%2?o:"#5BA868",h.beginPath(),h.ellipse(0,-110,20,110,0,0,7),h.fill(),h.restore()}),c=Rt(l,1.5,1.5,{shadow:!0});return c.position.y=1.15,r.add(c),r.leaf=c,r.position.set(n,t,e),r.scale.setScalar(i),r}function Oi(n,t,e,i="#2A1E18"){let s=new it;s.add(M(n+.08,t+.08,.04,i,0,0,0));let o=ut(Math.round(n*400),Math.round(t*400),e),r=new x(new et(n,t),new pt({map:o,roughness:.8}));return r.position.z=.025,s.add(r),s}function ne(n,t,e,i=1.2){return new x(new et(n,t),new pt({color:"#000",emissive:e,emissiveIntensity:i}))}function Ct(n,t,e,i=10,s=60){let o=new Gn(n,t);return o.position.set(...e),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-i,right:i,top:i,bottom:-i,far:s}),o.shadow.bias=-6e-4,o.shadow.radius=4,o}function zo(n,t={}){let{wall:e="#9A4632",night:i=!1,floor:s="#7A5236",win:o=!0}=t;n.fog=new dt(i?"#2A1E2E":"#E9B48C",i?.02:.008),o&&(Xt(n,-60,220,120,i?[[0,"#0E1030"],[.6,"#2A2252"],[1,"#6B3A62"]]:[[0,"#7FA6D8"],[.55,"#F2C4A0"],[1,"#FFD9A8"]]),un(n,-50,220,30,i?["#2F2748","#3B2F54","#4A3A5E"]:["#C48A86","#B07A80","#9C6E7A"],i,4));let r=Ea(e,2,2),a=()=>new pt({map:r,roughness:.95});if(o){[[-5.4,2.6,7,5.2],[5.4,2.6,7,5.2],[0,.5,3.8,1],[0,4.7,3.8,.8]].forEach(([u,g,E,m])=>n.add(M(E,m,.3,a(),u,g,-3)));for(let[u,g,E,m]of[[-1.9,2.6,.12,3.4],[1.9,2.6,.12,3.4],[0,2.6,.07,3.3],[0,4.3,3.9,.12],[0,1.05,4,.16]])n.add(M(E,m,.2,"#EDE7DA",u,g,-2.95))}else n.add(M(18,5.2,.3,a(),0,2.6,-3));n.add(Ze(18,12,s));let l=Oi(.9,1.2,u=>{u.fillStyle="#F2E6CC",u.fillRect(0,0,360,480),u.fillStyle="#E8667F",u.beginPath(),u.arc(180,200,110,0,7),u.fill(),u.fillStyle="#36AEA2",u.fillRect(0,330,360,150)});l.position.set(-3.6,2.8,-2.83),n.add(l),n.add(ti(4.4,0,-2.4,1.1)),n.add(ti(-5,0,-2.4,.9,"#36AEA2")),n.add(new ct(i?"#6E74C0":"#B9C8F0","#6A4430",i?.7:.9));let c=Ct(i?"#9FB0FF":"#FFD6A0",i?.9:2.4,[3,7,-10],9,40);c.target.position.set(-1,0,0),n.add(c,c.target);let h=new It("#FFB56E",i?10:4,8,1.6);h.position.set(3.4,2.2,-1.2),n.add(h);let d=new x(new Bt(.18,.3,.34,24),new pt({color:"#F6DDA4",emissive:"#FFB866",emissiveIntensity:1.2}));d.position.set(3.6,1.9,-1.9),n.add(d),n.add(M(.04,1.7,.04,"#222",3.6,.85,-1.9));let f=Lt("#FFC07A",1.2,.35);f.position.copy(d.position),n.add(f)}var z0=[{name:"PANADER\xCDA",bg:"#6C4A2C",fg:"#FFE7B8",awning:"#3E7A5C"},{name:"FARMACIA",bg:"#2F6E5A",fg:"#F0FFF4"},{name:"LUNA CAF\xC9",bg:"#A85A36",fg:"#FFE3C8",awning:"#D94F58",font:"Caveat",size:120},{name:"LIBROS",bg:"#3A4F7A",fg:"#FFF0C8"},{name:"FLORES",bg:"#B04463",fg:"#FFF2E2",awning:"#EFEDE0"}];function Go(n,t={}){let{night:e=!1,seed:i=0,lit:s=.25,dusk:o=!1}=t;n.fog=new dt(e?"#2A2240":o?"#C88A7A":"#F7CFA4",e?.012:.009),Xt(n,-170,500,240,e?[[0,"#0E1030"],[.5,"#2A2252"],[.8,"#5B3460"],[1,"#8A4A6A"]]:o?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.5,"#CFD8DC"],[.8,"#FBD7A6"],[1,"#FFE7BE"]]),un(n,-150,420,90,e?["#2F2748","#3B2F54","#4A3A5E"]:["#B89AA0","#A98E9A","#9A8592"],e||o,21),ma(n,e||o);let r=6,a=0;for(;r>-90;){let l=7+a*37%5;n.add(Ni(100+a+i,{x:13,z:r-l/2,w:8,d:l,floors:4+a%3,side:-1,night:e||o,lit:s,shop:z0[(a+i)%5]})),n.add(Ni(200+a+i,{x:-13,z:r-l/2,w:8,d:l,floors:5+a%3,side:1,night:e||o,lit:s,shop:z0[(a+2+i)%5]})),r-=l,a++}for(let l=0;l<6;l++)de(n,5.2,-6-l*11,1.2,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],l),ga(n,-5,-3-l*12,1,e||o);n.add(new ct(e?"#8E86C8":"#E9EEFF","#6A5A4A",e?.8:1.05)),n.add(Ct(e?"#B9B0F0":o?"#FFB080":"#FFD29A",e?1:2.8,[-20,16,10],30,90))}var ot=(n,t,e,i,s,o,r=0)=>{n.fillStyle=o,n.beginPath(),n.ellipse(t,e,i,s,r,0,7),n.fill()},oe=(n,t,e,i,s,o,r)=>{n.fillStyle=r,n.beginPath(),n.roundRect(t,e,i,s,o),n.fill()},Ae=(n,t,e)=>{n.fillStyle=e,n.beginPath(),n.moveTo(...t[0]);for(let i of t.slice(1))n.lineTo(...i);n.closePath(),n.fill()},Qs={perro:[520,440,n=>{ot(n,250,300,150,90,"#C98E5E"),ot(n,250,330,100,50,"#E9C49A"),oe(n,120,330,34,100,14,"#B5784A"),oe(n,340,330,34,100,14,"#B5784A"),oe(n,180,340,34,90,14,"#C98E5E"),oe(n,300,340,34,90,14,"#C98E5E"),n.strokeStyle="#B5784A",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.moveTo(390,260),n.quadraticCurveTo(470,200,450,150),n.stroke(),ot(n,180,170,110,100,"#C98E5E"),ot(n,100,140,40,80,"#8A5A34",-.3),ot(n,262,140,40,80,"#8A5A34",.3),ot(n,180,220,54,40,"#E9C49A"),ot(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],viejo:[520,440,n=>{ot(n,250,300,150,90,"#C9A07E"),ot(n,250,330,100,50,"#EEDCC4"),oe(n,120,330,34,100,14,"#B5906A"),oe(n,340,330,34,100,14,"#B5906A"),oe(n,180,340,34,90,14,"#C9A07E"),oe(n,300,340,34,90,14,"#C9A07E"),ot(n,180,170,110,100,"#C9A07E"),ot(n,100,140,40,80,"#9A7A5A",-.3),ot(n,262,140,40,80,"#9A7A5A",.3),ot(n,180,220,60,46,"#F4F0E8"),ot(n,180,200,22,16,"#1A1A24")},[.3,.34],22,1],gato:[420,440,n=>{ot(n,220,320,110,90,"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=24,n.lineCap="round",n.beginPath(),n.moveTo(320,340),n.quadraticCurveTo(400,280,370,180),n.stroke(),ot(n,180,170,100,92,"#E9853A"),Ae(n,[[96,120],[110,30],[160,100]],"#E9853A"),Ae(n,[[264,120],[250,30],[200,100]],"#E9853A"),n.strokeStyle="#C96A22",n.lineWidth=9;for(let t=0;t<3;t++)n.beginPath(),n.moveTo(150+t*30,90),n.lineTo(160+t*30,120),n.stroke();ot(n,180,215,16,11,"#E8667F"),n.strokeStyle="#FFFFFF",n.lineWidth=4;for(let t of[-1,1])for(let e=0;e<3;e++)n.beginPath(),n.moveTo(180+t*30,220+e*8),n.lineTo(180+t*110,205+e*18),n.stroke()},[.43,.34],20,.8],loro:[300,440,n=>{ot(n,150,260,80,130,"#3FA34D"),ot(n,150,140,80,80,"#3FA34D"),Ae(n,[[150,380],[110,440],[190,440]],"#2F6E9A"),ot(n,150,300,56,70,"#F2C14E"),Ae(n,[[200,150],[250,180],[205,200]],"#2A2A34"),ot(n,120,90,26,18,"#C9361F")},[.48,.3],18,.5],paloma:[360,300,n=>{ot(n,170,190,130,80,"#8D94A8"),ot(n,90,110,56,52,"#7A8296"),ot(n,120,150,40,26,"#5FA898",.3),Ae(n,[[40,110],[0,122],[40,128]],"#E9853A"),n.strokeStyle="#E9853A",n.lineWidth=8,n.beginPath(),n.moveTo(160,260),n.lineTo(150,296),n.moveTo(200,260),n.lineTo(210,296),n.stroke(),ot(n,280,170,70,30,"#6A7084",-.3)},[.25,.34],14,.5],mosquito:[300,240,n=>{ot(n,150,130,70,22,"#3A3040"),ot(n,90,120,34,30,"#3A3040"),n.strokeStyle="#3A3040",n.lineWidth=5,n.beginPath(),n.moveTo(60,120),n.lineTo(0,130),n.stroke();for(let t=0;t<3;t++)n.beginPath(),n.moveTo(130+t*30,145),n.lineTo(110+t*34,230),n.stroke();ot(n,150,70,60,26,"rgba(220,240,255,.8)",-.4),ot(n,190,76,50,22,"rgba(220,240,255,.7)",.3)},[.28,.48],12,.25],pradera:[300,380,n=>{ot(n,150,260,90,120,"#C9A06A"),ot(n,150,290,56,80,"#EBD3A8"),ot(n,150,120,74,70,"#C9A06A"),ot(n,100,70,18,14,"#A87A44"),ot(n,200,70,18,14,"#A87A44"),ot(n,150,156,14,10,"#1A1A24"),oe(n,92,200,26,70,12,"#A87A44"),oe(n,182,200,26,70,12,"#A87A44")},[.5,.28],14,.45],abeja:[300,240,n=>{ot(n,160,140,100,64,"#F2C14E"),n.fillStyle="#1A1A24";for(let t=0;t<3;t++)n.fillRect(120+t*40,80,20,120);ot(n,64,130,46,44,"#1A1A24"),ot(n,140,60,60,34,"rgba(230,246,255,.85)",-.4),ot(n,200,64,54,30,"rgba(230,246,255,.8)",.3),Ae(n,[[258,140],[296,134],[258,150]],"#1A1A24")},[.2,.5],13,.35],delfin:[600,300,n=>{ot(n,300,160,250,80,"#6F9FC4"),ot(n,300,200,200,40,"#D8E8F4"),Ae(n,[[60,150],[0,168],[62,178]],"#6F9FC4"),Ae(n,[[300,90],[360,20],[370,100]],"#5A88AC"),Ae(n,[[530,150],[600,90],[590,160],[600,230],[530,175]],"#5A88AC"),Ae(n,[[260,220],[230,290],[300,230]],"#5A88AC")},[.2,.45],16,2],elefante:[600,520,n=>{ot(n,320,280,220,150,"#9A9AA8");for(let t of[170,240,390,460])oe(n,t,360,70,160,20,"#8A8A98");ot(n,170,200,120,110,"#9A9AA8"),ot(n,270,190,100,130,"#8A8A9A",.2),n.strokeStyle="#9A9AA8",n.lineWidth=46,n.lineCap="round",n.beginPath(),n.moveTo(110,260),n.quadraticCurveTo(60,380,110,460),n.stroke(),Ae(n,[[130,280],[110,330],[150,300]],"#F4F0E4")},[.24,.34],20,3],cachalote:[900,320,n=>{oe(n,20,60,560,220,110,"#4A5A6E"),ot(n,600,180,220,90,"#4A5A6E"),Ae(n,[[780,170],[900,90],[870,180],[900,270],[780,200]],"#3E4C60"),oe(n,80,250,380,20,10,"#6A7A8E")},[.12,.45],20,8],pollo:[320,360,n=>{ot(n,170,230,120,100,"#FBF7EC"),ot(n,120,120,66,64,"#FBF7EC"),Ae(n,[[100,50],[120,20],[140,52],[160,24],[170,62]],"#E2483A"),Ae(n,[[60,120],[20,132],[60,144]],"#F2C14E"),ot(n,74,160,12,20,"#E2483A"),n.strokeStyle="#F2C14E",n.lineWidth=9,n.beginPath(),n.moveTo(150,320),n.lineTo(140,360),n.moveTo(200,320),n.lineTo(210,360),n.stroke(),ot(n,270,200,40,70,"#EDE6D4",.4)},[.36,.32],14,.5],vaca:[620,460,n=>{ot(n,340,220,230,130,"#FBF7EC");for(let[t,e,i]of[[300,180,50],[420,250,40],[240,260,34]])ot(n,t,e,i,i*.8,"#2A2A34");for(let t of[190,260,410,480])oe(n,t,300,50,150,16,"#EDE6D4");ot(n,140,160,100,92,"#FBF7EC"),ot(n,120,220,70,46,"#F2B4C0"),Ae(n,[[80,80],[60,40],[104,72]],"#C9A06A"),Ae(n,[[200,80],[220,40],[176,72]],"#C9A06A")},[.2,.28],18,2.2],cerdo:[480,360,n=>{ot(n,250,200,200,120,"#F2A8B8");for(let t of[110,170,300,360])oe(n,t,260,44,90,14,"#E890A4");ot(n,120,170,34,24,"#E06A84"),Ae(n,[[160,70],[150,30],[196,70]],"#E890A4"),Ae(n,[[250,70],[270,30],[226,70]],"#E890A4"),n.fillStyle="#B04A64",n.beginPath(),n.arc(110,170,6,0,7),n.arc(130,170,6,0,7),n.fill()},[.3,.34],16,1.4],gorila:[460,520,n=>{ot(n,230,320,170,170,"#2E2E38"),ot(n,230,160,110,104,"#2E2E38"),ot(n,230,190,70,56,"#5A5A68"),oe(n,40,260,70,240,30,"#2E2E38"),oe(n,350,260,70,240,30,"#2E2E38")},[.5,.28],16,1.6],jirafa:[400,900,n=>{oe(n,160,120,70,560,30,"#F2C14E"),ot(n,230,700,150,110,"#F2C14E");for(let t of[120,180,290,340])oe(n,t,760,30,140,12,"#E2A83A");ot(n,190,110,80,60,"#F2C14E"),oe(n,160,20,12,50,6,"#8A5A2A"),oe(n,210,20,12,50,6,"#8A5A2A"),n.fillStyle="#B5784A";for(let t=0;t<18;t++)n.beginPath(),n.ellipse(170+t%3*25,200+t*30,12,16,0,0,7),n.fill()},[.47,.1],14,1.8],lobo:[560,420,n=>{ot(n,300,260,190,100,"#8A8E9A"),ot(n,300,300,120,50,"#C8CCD4");for(let t of[160,220,360,420])oe(n,t,320,36,100,14,"#7A7E8A");ot(n,140,170,96,90,"#8A8E9A"),Ae(n,[[80,120],[90,40],[130,100]],"#7A7E8A"),Ae(n,[[200,120],[190,40],[150,100]],"#7A7E8A"),Ae(n,[[60,190],[10,210],[70,230]],"#8A8E9A"),n.strokeStyle="#8A8E9A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(480,250),n.quadraticCurveTo(540,300,530,370),n.stroke()},[.26,.38],18,1.4],leon:[600,460,n=>{ot(n,340,280,200,110,"#E2A83A");for(let t of[200,260,400,460])oe(n,t,330,44,120,16,"#D29A30");ot(n,170,200,150,150,"#A8642A"),ot(n,170,210,96,92,"#E2A83A"),ot(n,170,260,30,20,"#7A4A2A"),n.strokeStyle="#E2A83A",n.lineWidth=16,n.beginPath(),n.moveTo(530,250),n.quadraticCurveTo(600,300,580,380),n.stroke()},[.28,.4],18,2],pulpo:[420,420,n=>{ot(n,210,150,130,120,"#E8667F"),n.strokeStyle="#E8667F",n.lineWidth=26,n.lineCap="round";for(let t=0;t<8;t++)n.beginPath(),n.moveTo(110+t*28,240),n.quadraticCurveTo(80+t*36+Math.sin(t)*40,340,60+t*44,400),n.stroke()},[.5,.34],18,1],hormiga:[300,300,n=>{ot(n,230,190,60,46,"#3A2A2A"),ot(n,150,180,40,34,"#3A2A2A"),ot(n,80,150,50,46,"#3A2A2A"),n.strokeStyle="#3A2A2A",n.lineWidth=7;for(let t=0;t<3;t++)n.beginPath(),n.moveTo(140+t*20,200),n.lineTo(110+t*40,280),n.stroke();n.beginPath(),n.moveTo(70,110),n.lineTo(40,40),n.moveTo(90,108),n.lineTo(110,40),n.stroke()},[.27,.5],13,.35],ciervo:[520,520,n=>{ot(n,300,300,170,80,"#B5784A"),ot(n,300,330,110,40,"#E9C49A");for(let t of[170,220,360,410])oe(n,t,330,26,180,12,"#9A6238");oe(n,120,120,60,200,26,"#B5784A"),ot(n,130,110,70,56,"#B5784A"),ot(n,80,130,30,22,"#3A2A22"),Ae(n,[[150,70],[200,30],[170,90]],"#9A6238"),n.strokeStyle="#7A5230",n.lineWidth=12,n.lineCap="round",n.beginPath(),n.moveTo(120,60),n.lineTo(90,10),n.moveTo(105,35),n.lineTo(60,25),n.moveTo(150,60),n.lineTo(180,8),n.moveTo(165,32),n.lineTo(210,22),n.stroke(),ot(n,470,270,26,20,"#F4F0E4")},[.25,.2],18,1.4],alce:[600,560,n=>{ot(n,340,300,200,110,"#5A3E2A");for(let t of[190,250,400,460])oe(n,t,360,34,190,14,"#4A3222");oe(n,110,150,90,200,36,"#5A3E2A"),ot(n,110,160,80,66,"#5A3E2A"),ot(n,60,200,54,46,"#6A4A34"),ot(n,40,200,12,10,"#2A1A12"),n.fillStyle="#C8AE84",n.beginPath(),n.ellipse(70,70,70,30,-.3,0,7),n.ellipse(170,70,70,30,.3,0,7),n.fill()},[.2,.28],16,2],jabali:[480,340,n=>{ot(n,250,190,190,110,"#5E4A3E"),n.fillStyle="#4A3A30";for(let t=0;t<9;t++)Ae(n,[[150+t*22,90],[160+t*22,60],[172+t*22,92]],"#4A3A30");for(let t of[110,170,300,360])oe(n,t,250,40,90,14,"#4A3A30");ot(n,90,200,70,60,"#5E4A3E"),ot(n,30,220,34,28,"#7A6050"),Ae(n,[[50,240],[30,200],[62,236]],"#F4F0E4"),Ae(n,[[100,130],[90,100],[126,136]],"#4A3A30")},[.18,.5],14,1.2],caballo:[620,560,n=>{ot(n,330,280,200,100,"#8A5A3A");for(let t of[190,240,400,450])oe(n,t,320,34,230,14,"#7A4A2E");oe(n,120,100,80,220,36,"#8A5A3A"),n.save(),n.translate(110,110),n.rotate(-.5),oe(n,-50,-40,160,66,30,"#8A5A3A"),n.restore(),n.fillStyle="#2A1A12",n.fillRect(170,70,30,200),Ae(n,[[110,60],[120,20],[140,64]],"#7A4A2E"),n.strokeStyle="#2A1A12",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],16,2.2]},ya={perro:[[.35,.39],.3],viejo:[[.35,.39],.3],gato:[[.43,.39],.34],loro:[[.5,.32],.4],paloma:[[.25,.37],.24],mosquito:[[.3,.5],.2],pradera:[[.5,.3],.36],abeja:[[.21,.54],.24],delfin:[[.2,.5],.12],elefante:[[.28,.38],.2],cachalote:[[.12,.45],.06],pollo:[[.37,.33],.32],vaca:[[.22,.33],.2],cerdo:[[.3,.4],.18],gorila:[[.5,.29],.3],jirafa:[[.47,.12],.3],lobo:[[.25,.4],.22],leon:[[.28,.44],.22],pulpo:[[.5,.34],.4],hormiga:[[.27,.48],.26]};Object.assign(ya,{ciervo:[[.24,.2],.14],alce:[[.18,.3],.12],jabali:[[.17,.55],.14],caballo:[[.22,.2],.1]});for(let n in ya)Qs[n][3]=ya[n][0],Qs[n][4]=ya[n][1];Qs.pato=[380,400,n=>{ot(n,210,280,150,100,"#F6D44A"),ot(n,290,250,70,50,"#E8BC30",-.4),ot(n,130,140,86,82,"#F6D44A"),ot(n,40,160,56,22,"#F2913A"),ot(n,46,172,46,14,"#E07A2A"),n.strokeStyle="#F2913A",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(180,370),n.lineTo(170,398),n.moveTo(240,370),n.lineTo(250,398),n.stroke(),Ae(n,[[340,250],[380,220],[360,280]],"#F6D44A")},[.36,.3],.3,1];Qs.dragon=[480,440,n=>{ot(n,250,300,140,110,"#7BC86A"),ot(n,250,330,90,70,"#D8F0B8");for(let t=0;t<4;t++)Ae(n,[[170+t*50,200],[190+t*50,150],[210+t*50,200]],"#F2913A");ot(n,380,210,80,50,"#9AD884",-.6),ot(n,130,160,100,92,"#7BC86A"),ot(n,70,190,46,34,"#9AD884"),Ae(n,[[100,80],[90,30],[130,74]],"#F2913A"),Ae(n,[[160,76],[170,26],[190,80]],"#F2913A"),oe(n,160,380,40,56,18,"#6AB05A"),oe(n,290,380,40,56,18,"#6AB05A"),n.strokeStyle="#7BC86A",n.lineWidth=30,n.lineCap="round",n.beginPath(),n.moveTo(380,330),n.quadraticCurveTo(470,360,450,280),n.stroke(),n.strokeStyle="rgba(0,0,0,.25)",n.lineWidth=4,n.setLineDash([10,8]),n.beginPath(),n.moveTo(250,200),n.lineTo(250,400),n.stroke()},[.28,.34],.3,1.6];Qs.caballoB=[620,560,n=>{ot(n,330,280,200,100,"#F4F0E8");for(let t of[190,240,400,450])oe(n,t,320,34,230,14,"#E4DED2");oe(n,120,100,80,220,36,"#F4F0E8"),n.save(),n.translate(110,110),n.rotate(-.5),oe(n,-50,-40,160,66,30,"#F4F0E8"),n.restore(),n.fillStyle="#E8D8A8",n.fillRect(170,70,30,200),Ae(n,[[110,60],[120,20],[140,64]],"#E4DED2"),n.strokeStyle="#E8D8A8",n.lineWidth=26,n.lineCap="round",n.beginPath(),n.moveTo(520,250),n.quadraticCurveTo(580,320,560,420),n.stroke()},[.2,.2],.1,2.2];var Aa={},G0=n=>Aa["e"+n]||(Aa["e"+n]=ut(128,64,t=>{t.clearRect(0,0,128,64),t.fillStyle="#FBF7EC",t.strokeStyle="#FBF7EC",t.lineWidth=9,t.lineCap="round";for(let e of[32,96])if(n==="happy")t.beginPath(),t.arc(e,40,16,Math.PI*1.1,Math.PI*1.9),t.stroke();else if(n==="flat"||n==="shut")t.beginPath(),t.moveTo(e-16,34),t.lineTo(e+16,34),t.stroke();else if(n==="sad")t.beginPath(),t.ellipse(e,36,13,16,0,0,7),t.fill(),t.fillStyle="#1A1A24",t.fillRect(e-16,18,32,10),t.fillStyle="#FBF7EC";else{let i=n==="wide"?17:13;t.beginPath(),t.ellipse(e,32,i,i*1.25,0,0,7),t.fill(),n==="look"&&(t.fillStyle="#1A1A24",t.beginPath(),t.arc(e+5,34,5,0,7),t.fill(),t.fillStyle="#FBF7EC")}}));function k0(n,t={}){let[e,i,s,o,r,a]=Qs[n],l=Aa[n]||(Aa[n]=ut(e,i,s)),c=a*i/e,h=new it,d=new it;h.add(d);let f=Rt(l,a,c,{shadow:!0});f.position.y=c/2,d.add(f);let u=new x(new et(r*a,r*a*.5),new Gt({map:G0("open"),transparent:!0,depthWrite:!1}));u.position.set(-a/2+o[0]*a,c-o[1]*c,.01),d.add(u);let g=new x(new Ge(a*.45,24),new Gt({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.y=.35,g.position.y=.01,h.add(g),t.flip&&(d.scale.x=-1);let E={root:h,card:d,kind:n,h:c,w:a,eye(m){u.material.map=G0(m)},face(m){let p=new H;h.getWorldPosition(p),d.rotation.y=Math.atan2(m.position.x-p.x,m.position.z-p.z)},talk(m,p=!0){f.position.y=c/2+(p?Math.abs(Math.sin(m*14))*c*.015:0),d.scale.y=p?1+Math.sin(m*14)*.012:1},place(m,p,T=0,A=1){return h.position.set(m,T,p),h.scale.setScalar(A),E}};return E}var zi=(n,t,e=200,i=200,s)=>{let o=new x(new et(e,i),s?new pt({map:s,roughness:.95}):v(t,{roughness:1}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},ah=(n,t=1)=>{n.add(new ct("#E9EEFF","#B08A6A",1.05*t)),n.add(Ct("#FFD29A",3*t,[-14,16,10],20,70))},tt={sala:(n,t)=>zo(n,{wall:t.wall||"#2F6E68",night:t.night,win:t.win??!0}),quarto:(n,t)=>{zo(n,{wall:"#9A4632",night:t.night}),n.add(M(2.4,.45,3.2,v("#6B4A33"),-1.7,.25,-1.4)),n.add(M(2.3,.3,3,v("#F3EEE4"),-1.7,.6,-1.4)),n.add(M(2.38,.22,2,v("#4A86C7",{roughness:.9}),-1.7,.8,-.7)),n.add(M(.8,.22,.5,v("#FFFFFF"),-1.7,.82,-2.5))},rua:(n,t)=>Go(n,{seed:t.seed||0,night:t.night,dusk:t.dusk}),parque:(n,t)=>{n.fog=new dt(t.dusk?"#E8A880":"#F2D8B8",.02),Xt(n,-100,500,200,t.dusk?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFD8DC"],[1,"#FFE7BE"]]),un(n,-80,400,40,["#B89AA0","#A98E9A","#9A8592"],!!t.dusk,5),zi(n,"#7A9A50");for(let e=0;e<12;e++)de(n,-12+e*2.3,-7-e%3*2.5,1.4,["#3E5F3A","#4F7A44","#6E9A50","#D7D282"],e);n.add(M(2.4,.1,.5,v("#8E6242"),-3.4,.5,-2.2)),n.add(M(2.4,.5,.08,v("#8E6242"),-3.4,.8,-2.45));for(let e=0;e<3;e++)ga(n,-6+e*6,-4,1,!!t.dusk);n.add(new ct("#E9EEFF","#B08A6A",1)),n.add(Ct(t.dusk?"#FFB080":"#FFD29A",t.dusk?2.2:3,[-10,12,8],14,50))},plaza:(n,t)=>{Go(n,{seed:t.seed||2}),zi(n,"",60,60,N0("#B49F8C",24,24)).position.set(0,.01,-10)},granja:(n,t)=>{n.fog=new dt("#F2D8B8",.012),Xt(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),zi(n,"#8AAA58");let e=new it;e.add(M(6,4,5,v("#B5402E"),0,2,0));let i=new x(new Bt(.01,4.4,2.2,4),v("#5A3A2A"));i.rotation.y=Math.PI/4,i.scale.z=.8,i.position.y=5.1,e.add(i),e.add(M(2,2.6,.1,v("#F4F0E4"),0,1.3,2.51)),e.position.set(-4,0,-12),n.add(e);for(let s=0;s<16;s++)n.add(M(.1,1,.1,v("#C9A06A"),-10+s*1.3,.5,-4));n.add(M(20,.08,.06,v("#C9A06A"),0,.9,-4)),n.add(M(20,.08,.06,v("#C9A06A"),0,.5,-4));for(let s=0;s<6;s++)de(n,6+s*3,-16-s%2*3,1.6,void 0,s);ah(n)},sabana:(n,t)=>{n.fog=new dt("#F2C890",.01),Xt(n,-300,900,300,[[0,"#E89A5A"],[.6,"#F6C888"],[1,"#FFE8B8"]]);let e=Lt("#FFF0C0",40,.9);e.position.set(-30,20,-200),e.material.fog=!1,n.add(e),zi(n,"#C8A858");for(let i=0;i<6;i++){let s=new it;s.add(M(.3,3,.3,v("#5A3A22"),0,1.5,0));let o=new x(new Bt(2.6,2.2,.6,12),v("#6E8A40"));o.position.y=3.2,s.add(o),s.position.set(-20+i*9,0,-14-i%3*8),n.add(s)}n.add(new ct("#FFE8C8","#8A6A3A",1)),n.add(Ct("#FFD8A0",3,[-20,14,-10],30,90))},pradera:(n,t)=>{n.fog=new dt("#F2E2C0",.012),Xt(n,-200,700,260,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#F6E8C8"]]),zi(n,"#B8B070");for(let e=0;e<14;e++){let i=new x(new Ot(.55,16,10,0,Math.PI*2,0,Math.PI/2),v("#A88A5A"));i.scale.y=.4,i.position.set(-8+e%7*2.6,0,-1-Math.floor(e/7)*4-e%3),n.add(i)}ah(n)},mar:(n,t)=>{vE(n,t.deep?"#04182E":"#0A3A5A"),n.fog=new dt(t.deep?"#06223E":"#0E4A6A",t.deep?.04:.06);let e=zi(n,"#C8B48A");if(e.position.y=-3,!t.deep){let s=mt(5);for(let o=0;o<30;o++){let r=new x(new Pe(.2+s()*.3,.8+s()*1.4,7),v(["#E8667F","#F2A766","#B47AFF","#36AEA2"][o%4]));r.position.set((s()-.5)*14,-2.6,-2-s()*12),n.add(r)}}for(let s=0;s<7;s++){let o=yi(1.6,16,"#BFEFFF",t.deep?.05:.12);o.position.set(-6+s*2,5,-6),o.rotation.set(0,0,.25),n.add(o)}let i=[];for(let s=0;s<60;s++){let o=Lt("#DFF8FF",.08,.7);n.add(o),i.push(o)}n.userData.bub=i,n.add(new ct("#9FE0FF","#2A4A5A",t.deep?.5:1)),n.add(Ct("#BFEFFF",t.deep?.6:1.4,[0,20,4],14,40))},lab:(n,t)=>{n.fog=new dt("#162238",.04),n.add(ke(16,20,"#2A3348","#232B3E",6)),n.add(M(16,6,.3,v("#2E3A52"),0,3,-3.2));for(let o=0;o<4;o++){let r=ne(.6,3,"#9FC8FF",1.4);r.rotation.x=Math.PI/2,r.position.set(-3+o*2,4.2,-1),n.add(r)}let e=ne(2.6,1.4,"#7FD08A",.5);e.position.set(0,2.8,-3.03),n.add(e);let i=ut(520,280,o=>{o.fillStyle="#0A1A12",o.fillRect(0,0,520,280),o.strokeStyle="#7FD08A",o.lineWidth=4,o.beginPath();for(let r=0;r<520;r++)o.lineTo(r,140+Math.sin(r*.08)*40*Math.sin(r*.013));o.stroke()}),s=new x(new et(2.5,1.3),new Gt({map:i}));s.position.set(0,2.8,-3.02),n.add(s),n.add(new ct("#6E86C8","#101420",.8)),n.add(Ct("#BFD4FF",1.4,[3,6,5],8,30))},hall:(n,t)=>{n.fog=new dt("#1E2236",.02),zi(n,"#2F4A7A"),n.add(M(30,10,.3,v("#E8E2D2"),0,5,-8));let e=ut(512,512,o=>{o.clearRect(0,0,512,512),o.strokeStyle="#4A86C7",o.lineWidth=16,o.beginPath(),o.arc(256,256,200,0,7),o.stroke();for(let r=1;r<4;r++)o.beginPath(),o.arc(256,256,r*55,0,7),o.stroke();o.beginPath(),o.moveTo(56,256),o.lineTo(456,256),o.moveTo(256,56),o.lineTo(256,456),o.stroke()}),i=Rt(e,4,4);i.position.set(0,6,-7.8),n.add(i);let s=new x(new Be(4,.35,10,48),v("#8E6242"));s.rotation.x=Math.PI/2,s.position.set(0,.8,-1),n.add(s);for(let o=0;o<8;o++){let r=new It("#FFE8C0",5,10,1.6);r.position.set(-6+o*1.8,6,0),n.add(r)}n.add(new ct("#E8E8FF","#3A3A50",.9)),n.add(Ct("#FFF0D8",1.6,[4,10,8],12,40))},super:(n,t)=>{n.fog=new dt("#E6E2D6",.03),n.add(ke(9,40));for(let i of[-1,1]){n.add(M(.7,4.2,30,v("#8F96A3"),i*3.6,2.1,-10));for(let s=0;s<4;s++)n.add(M(1.2,.05,30,v("#DDE0E4"),i*3,.5+s*.9,-10))}let e=mt(3);for(let i=0;i<160;i++){let s=i%2?1:-1;e()<.55||n.add(M(.3,.3,.4,v(["#3F8A52","#6E9A50","#E8843E","#C64236","#F2C14E"][i%5]),s*3,.7+Math.floor(e()*4)*.9,-i*.18))}for(let i=0;i<6;i++){let s=ne(1,2.6,"#FFF6DE",1.6);s.rotation.x=Math.PI/2,s.position.set(0,4.6,2-i*5),n.add(s)}n.add(new ct("#FFFFFF","#B9B3A6",1)),n.add(Ct("#FFF6E0",.8,[1,8,6],10,30))},zoo:(n,t)=>{tt.parque(n,{});for(let e=0;e<12;e++)n.add(M(.08,1.4,.08,v("#3A3A40",{metalness:.5}),-4+e*.7,.7,1.2));n.add(M(8,.08,.08,v("#3A3A40"),0,1.35,1.2))},noite:(n,t)=>{zo(n,{night:!0,wall:"#3A3050"})},ruina:(n,t)=>{n.fog=new dt("#8A8070",.03),Xt(n,-100,400,160,[[0,"#7A8A9A"],[1,"#C8C0B0"]]),zi(n,"#8A8070");let e=mt(8);for(let i=0;i<40;i++){let s=M(.4+e()*1.6,.3+e()*1,.4+e()*1.4,v(["#9A9088","#8A8078","#B0A898"][i%3]),(e()-.5)*10,.3,-1-e()*8);s.rotation.set(e(),e()*3,e()*.4),n.add(s)}ah(n,.8)}};function vE(n,t){n.background=new K(t)}function ME(n,t={}){let e=sh({outfit:t.outfit||"hero",hair:t.hair,hairc:t.hairc,lash:!!t.lash,glasses:t.glasses,glow:t.glow??.14});return e.place(t.x||0,t.z||0,t.y||0,t.s||1),e.tint(t.tint||"#FFF0DC"),n.add(e.root),e}var SE=(n,t,e)=>{if(!n)return e;let i=e;for(let[s,o]of n)t>=s&&(i=o);return i};function V0(n,t,e){let i=F0(n,t,e.bg||"#F1C39A",e.fov||32),s=i.scene;(tt[e.amb]||(()=>{}))(s,e.ambo||{});let o=(e.atores||[]).map(a=>{let l=a.tipo==="humano"?ME(s,a):(()=>{let c=k0(a.tipo,a);return c.place(a.x||0,a.z||0,a.y||0,a.s||1),s.add(c.root),c})();return{a,k:l}}),r=e.extra?e.extra(s,i,o.map(a=>a.k)):null;return i.update=(a,l)=>{rh.value=a;let c=i.camera,h=s.userData.bub;h&&h.forEach((g,E)=>g.position.set(-4+E%12*.7,-2.5+(l*.5+E*.13)%7,-2-E%5*1.5));let d=pa(e.cam.map(([g,E])=>[g,E]),l),f=pa(e.cam.map(([g,,E])=>[g,E]),l);C0(c,d,f,0);for(let{a:g,k:E}of o){if(g.move){let p=g.move(l);E.root.position.set(p[0],p[1],p[2])}E.face(c),E.eye(SE(g.eyes,l,g.tipo==="humano"?"look":"open"));let m=(g.talk||[]).some(([p,T])=>l>=p&&l<T);g.tipo==="humano"?g.pose?g.pose(E,l):E.pose({armL:[12,8],armR:[m?50+Math.sin(l*8)*15:12,m?30:8],bob:m?Math.abs(Math.sin(l*8))*.015:0}):(E.talk(l,m),g.pose&&g.pose(E,l))}return s.userData.tick&&s.userData.tick(l,a,c),r&&r.update&&r.update(l,a,c),{focus:e.f?pa(e.f,l):5,range:e.range??2.4,blur:e.blur??12,bloom:.3,bloomT:.92,vig:.45,exposure:1.02,...e.look||{},...e.lookFn?e.lookFn(l):{}}},i}function W0(n,t,e,i="#E8667F"){n.add(M(2.2,.45,3,v("#6B4A33"),t,.25,e)),n.add(M(2.1,.3,2.8,v("#F3EEE4"),t,.6,e)),n.add(M(2.18,.2,1.9,v(i,{roughness:.9}),t,.8,e+.5)),n.add(M(2.2,1.3,.16,v("#5A3C28"),t,.9,e-1.55)),n.add(M(.8,.2,.45,v("#FFFFFF"),t-.5,.82,e-1.1)),n.add(M(.8,.2,.45,v("#F6E6C8"),t+.5,.82,e-1.1))}function X0(n,t={}){let{w:e=640,h:i=400,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64,font:a="800",tail:l="left"}=t;return ut(e,i,c=>{c.clearRect(0,0,e,i),c.fillStyle=s,c.strokeStyle="#2A2A34",c.lineWidth=8,c.beginPath(),c.ellipse(e/2,i*.42,e*.46,i*.37,0,0,7),c.fill(),c.stroke();let h=l==="left"?e*.3:e*.7;for(let[f,u,g]of[[h,i*.86,20],[h+(l==="left"?-40:40),i*.96,11]])c.beginPath(),c.arc(f,u,g,0,7),c.fill(),c.stroke();c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.font=`${a} ${r}px Inter`;let d=Array.isArray(n)?n:[n];d.forEach((f,u)=>c.fillText(f,e/2,i*.42+(u-(d.length-1)/2)*r*1.15))})}function q0(n,t={}){let{w:e=640,h:i=300,size:s=66}=t;return ut(e,i,o=>{o.clearRect(0,0,e,i),o.fillStyle="#FFFFFF",o.strokeStyle="#2A2A34",o.lineWidth=8,o.beginPath(),o.roundRect(10,10,e-20,i*.72,40),o.fill(),o.stroke(),o.beginPath(),o.moveTo(e*.3,i*.72+6),o.lineTo(e*.26,i*.98),o.lineTo(e*.42,i*.72+6),o.fill(),o.stroke(),o.fillStyle="#2A2A34",o.font=`800 ${s}px Inter`,o.textAlign="center",o.textBaseline="middle";let r=Array.isArray(n)?n:[n];r.forEach((a,l)=>o.fillText(a,e/2,i*.38+(l-(r.length-1)/2)*s*1.15))})}function lh(n,t="#F2C14E",e=140,i=256,s=200){return ut(i,s,o=>{o.clearRect(0,0,i,s),o.font=`900 ${e}px Fraunces`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=12,o.strokeStyle="#2A2A34",o.strokeText(n,i/2,s/2),o.fillStyle=t,o.fillText(n,i/2,s/2)})}var Ta=[0],_E=[["feliz",.24],["navidad",.54],["te",1.3],["dice",1.46],["y",2.22],["te",2.26],["da",2.36],["un",2.48],["beso",2.62],["en",2.88],["la",2.96],["mejilla",3.04],["con",3.96],["los",4.1],["guantes",4.24],["puestos",4.5],["te",5.04],["coge",5.46],["la",5.7],["cara",5.82],["con",6.04],["las",6.22],["dos",6.42],["manos",6.58],["por",6.88],["primera",7.62],["vez",7.94],["las",8.28],["tiene",8.82],["calentitas",9.1]];var ch=(n,t=0)=>{for(let[e,i]of _E)if(i>=t&&e===n)return i;return t};var va=(n,t,e=200,i=200)=>{let s=new x(new et(e,i),v(t,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},ge=(n,t={})=>{let{w:e=512,h:i=200,bg:s="#FBF7EC",fg:o="#2A2A34",size:r=64}=t;return ut(e,i,a=>{a.clearRect(0,0,e,i),a.fillStyle=s,a.beginPath(),a.roundRect(6,6,e-12,i-12,26),a.fill(),a.fillStyle=o,a.font=`900 ${r}px Fraunces`,a.textAlign="center",a.textBaseline="middle",n.forEach((l,c)=>a.fillText(l,e/2,i/2+(c-(n.length-1)/2)*r*1.1))})};function hh(n="#E9B44C"){let t=new it;t.add(M(2.4,2.4,9,v(n,{roughness:.5}),0,1.5,0));for(let i=0;i<6;i++)for(let s of[-1,1])t.add(M(.02,.8,1.1,v("#1A2233",{roughness:.1,metalness:.5}),s*1.21,2,-3.6+i*1.4));t.add(M(2.2,1,.02,v("#1A2233",{roughness:.1}),0,2,4.51));let e=M(.02,1.8,1,v("#2A2A34"),1.22,1.2,2.8);t.add(e);for(let i of[-3,3])for(let s of[-1,1]){let o=new x(new Bt(.45,.45,.3,20),v("#1A1A20"));o.rotation.z=Math.PI/2,o.position.set(s*1.1,.45,i),t.add(o)}return t}function wE(n,t=.5){let e=new it,i=ut(1024,256,o=>{o.clearRect(0,0,1024,256);let r=mt(77);for(let a=0;a<70;a++){let l=o.createRadialGradient(r()*1024,128+(r()-.5)*90,0,0,0,0)}for(let a=0;a<40;a++){let l=r()*1024,c=128+(r()-.5)*70,h=40+r()*80,d=o.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,["rgba(200,180,255,.22)","rgba(255,220,200,.2)","rgba(170,200,255,.2)"][a%3]),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(0,0,1024,256)}o.fillStyle="rgba(20,10,30,.35)";for(let a=0;a<18;a++)o.beginPath(),o.ellipse(r()*1024,128+(r()-.5)*30,40+r()*60,6+r()*8,(r()-.5)*.3,0,7),o.fill();for(let a=0;a<2600;a++){let l=128+(r()+r()+r()-1.5)*70;o.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;let c=r()<.03?2.4:1.2;o.fillRect(r()*1024,l,c,c)}}),s=new x(new et(400,100),new Gt({map:i,transparent:!0,depthWrite:!1,fog:!1,blending:rn}));return s.position.set(0,60,-150),s.rotation.z=t,e.add(s),n.add(e),e}function bE(n,t=0,e=-1){for(let i=0;i<4;i++){let s=M(5,.22,.6,v("#5A3E2A",{roughness:1}),t,.1,e-i*1.1);s.receiveShadow=!0,n.add(s);for(let o=0;o<7;o++){let r=new x(new Pe(.16,.35,6),v(["#4F7A44","#6E9A50"][o%2]));r.position.set(t-2.1+o*.7,.38,e-i*1.1),n.add(r)}}}function dh(n,t=40,e=3,i=[-12,12,-40,4]){let s=mt(e),o=ut(256,512,r=>{r.clearRect(0,0,256,512),r.strokeStyle="#3E6A34",r.lineWidth=6,r.beginPath(),r.moveTo(128,512);for(let a=512;a>0;a-=20)r.lineTo(128+Math.sin(a*.05)*40,a);r.stroke();for(let a=0;a<60;a++){r.fillStyle=["#4F8A44","#6EA850","#3E6A34"][a%3],r.beginPath();let l=s()*512;r.ellipse(128+Math.sin(l*.05)*40+(s()-.5)*60,l,16,10,s()*3,0,7),r.fill()}});for(let r=0;r<t;r++){let a=1.5+s()*4,l=Rt(o,a*.5,a),c=s()<.5?-1:1;l.position.set(c*(8.8+s()*.4),a/2,i[2]+s()*(i[3]-i[2])),l.rotation.y=c*-Math.PI/2,n.add(l)}}function Y0(n,t=200,e=5,i=10,s=30,o=2){let r=mt(e),a=ut(64,64,l=>{l.clearRect(0,0,64,64),l.fillStyle="#6E9A50";for(let c=0;c<7;c++)l.beginPath(),l.moveTo(10+c*7,64),l.lineTo(14+c*7+(c-3)*3,10+c%3*8),l.lineTo(18+c*7,64),l.fill()});for(let l=0;l<t;l++){let c=Rt(a,.5,.5);c.position.set((r()-.5)*i,.25,o-r()*s),c.rotation.y=r()*3,n.add(c)}}tt.pasteleria=n=>{n.fog=new dt("#F3D2C0",.02),n.add(ke(16,14,"#F2E6DA","#E2CFC0",8)),n.add(M(16,5,.3,v("#E89AA8"),0,2.5,-3.2));for(let i=0;i<6;i++)n.add(M(.12,5,.05,v("#F6C2CC"),-6+i*2.4,2.5,-3.02));n.add(M(5.4,1,.9,v("#8A5A3C"),0,.5,-1.2)),n.add(M(5.5,.08,1,v("#F4EEE6"),0,1.04,-1.2)),n.add(M(3.6,.1,.5,v("#F4EEE6"),0,2.1,-3)),n.add(M(3.6,.1,.5,v("#F4EEE6"),0,2.9,-3));let t=Rt(ge(["PASTELER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);t.position.set(0,3.9,-3),n.add(t),n.add(new ct("#FFF0F0","#A07060",1));let e=Ct("#FFE6C8",1.8,[3,8,6],8,30);n.add(e);for(let i=0;i<3;i++){let s=new It("#FFD8A8",5,7,1.6);s.position.set(-2+i*2,3.4,-.5),n.add(s)}};tt.espacio=n=>{n.background=new K("#05060E"),Xe(n,2600,200,3),n.add(new ct("#8FA8FF","#101020",.5));let t=new Gn("#FFF4E0",3.2);t.position.set(-10,6,8),n.add(t)};tt.aula=n=>{n.fog=new dt("#E8DCC8",.02),n.add(ke(16,16,"#C9B89A","#BBA98A",10)),n.add(M(16,5,.3,v("#E8DCC0"),0,2.5,-3.6)),n.add(M(4.4,1.8,.06,v("#2F5A48"),0,2.3,-3.42)),n.add(M(4.6,.1,.2,v("#8E6242"),0,1.36,-3.35));let t=Rt(ut(512,200,e=>{e.clearRect(0,0,512,200),e.fillStyle="#F4F0E4",e.font="700 60px Caveat",e.fillText("EXAMEN  \u2014  2 + 2 = ?",30,90),e.fillText("x\xB2 \u2212 9 = 0",60,170)}),3.4,1.3);t.position.set(0,2.35,-3.38),n.add(t),n.add(new ct("#FFFFFF","#9A8A70",1)),n.add(Ct("#FFE8C8",2.2,[-6,8,6],10,40))};tt.ruaV=(n,t)=>{Go(n,{seed:t.seed||0,night:t.night,dusk:t.dusk}),t.selva&&(dh(n,60,4),Y0(n,260,6,9,40))};tt.apagon=(n,t)=>{n.fog=new dt("#0A0C18",.03),Xt(n,-170,500,240,[[0,"#04050C"],[.6,"#0C1028"],[1,"#1A1A34"]]),Xe(n,1800,200,4),ma(n,!0);let e=6,i=0;for(;e>-60;){let s=7+i*37%5;n.add(Ni(300+i,{x:13,z:e-s/2,w:8,d:s,floors:5,side:-1,night:!0,lit:0})),n.add(Ni(400+i,{x:-13,z:e-s/2,w:8,d:s,floors:6,side:1,night:!0,lit:0})),e-=s,i++}n.add(new ct("#5A64A8","#141420",.5)),n.add(Ct("#8A9AE0",.7,[-10,20,10],30,90))};tt.azotea=(n,t)=>{n.background=new K("#03040A"),n.fog=new dt("#060814",.008),Xe(n,4200,200,9),wE(n,t.ang??.45),un(n,-60,300,30,["#0E1020","#121428","#161830"],!1,7);let e=M(16,.3,12,v("#3A3A44",{roughness:1}),0,-.15,-2);e.receiveShadow=!0,n.add(e),n.add(M(16,.5,.2,v("#4A4A54"),0,.25,-8)),n.add(M(1.4,1.2,1.4,v("#4A4A54"),4.5,.6,-5)),n.add(new ct("#6A78C8","#141420",.55)),n.add(Ct("#9AAAF0",.6,[-6,10,6],12,40))};tt.panaderia=n=>{tt.pasteleria(n);let t=Rt(ge(["PANADER\xCDA"],{bg:"#6C4A2C",fg:"#FFE7B8",size:80,w:768,h:160}),2.8,.58);t.position.set(0,3.9,-2.98),n.add(t)};tt.metro=n=>{n.background=new K("#0A0C10"),n.fog=new dt("#0C1014",.07);let t=v("#4A4E54",{roughness:.9,side:Qe}),e=new x(new Bt(3.2,3.2,60,32,1,!0,0,Math.PI),t);e.rotation.set(Math.PI/2,0,Math.PI/2),e.rotation.order="YXZ";let i=new it,s=new x(new Bt(3.2,3.2,60,32,1,!0),t);s.rotation.x=Math.PI/2,s.position.set(0,1.2,-20),i.add(s),n.add(i);let o=M(6.4,.1,60,v("#2A2C30"),0,-.05,-20);n.add(o);for(let r of[-.75,.75])n.add(M(.08,.12,60,v("#8A8E98",{metalness:.8,roughness:.3}),r,.1,-20));for(let r=0;r<40;r++)n.add(M(2.2,.08,.2,v("#3A2E26"),0,.03,5-r*1.5));for(let r=0;r<6;r++){let a=new It("#FFE0A0",4,8,1.8);a.position.set(2.2,3,2-r*8),n.add(a);let l=Lt("#FFE0A0",.5,.9);l.position.copy(a.position),n.add(l)}n.add(new ct("#8A90A0","#202024",1.1))};tt.bosque=(n,t)=>{n.fog=new dt(t.nieve?"#E8EEF4":"#C8D0B8",.025),Xt(n,-100,500,200,t.nieve?[[0,"#9AB0C8"],[1,"#EEF2F6"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),va(n,t.nieve?"#F2F4F8":"#6E8A48");let e=mt(14);for(let i=0;i<26;i++)de(n,(e()-.5)*30,-4-e()*22,1.2+e()*.8,t.nieve?["#4A6A5A","#5A7A6A","#E8EEF4","#FFFFFF"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],i);if(t.ruina){let i=Ni(55,{x:6,z:-14,w:10,d:8,floors:5,side:-1,night:!1,lit:0,col:"#A8A49A"});n.add(i),dh(n,0)}n.add(new ct("#E9EEFF","#5A6A4A",.95)),n.add(Ct("#FFE8C0",2.4,[-10,14,8],18,60))};tt.rio=(n,t)=>{tt.parque(n,t);let e=new x(new et(60,3.4),new pt({color:"#4A8AB0",roughness:.08,metalness:.3}));e.rotation.x=-Math.PI/2,e.position.set(0,.02,-3.6),n.add(e)};tt.playa=(n,t)=>{let e=!!t.dusk;n.fog=new dt(e?"#F2A880":"#CFE8F0",.006),Xt(n,-200,900,300,e?[[0,"#3A3A78"],[.45,"#C86A88"],[.75,"#F6A060"],[1,"#FFD890"]]:[[0,"#4F9AD8"],[.6,"#9FD0E8"],[1,"#E8F4F0"]]);let i=Lt(e?"#FFC070":"#FFFFF0",e?30:16,.9);i.position.set(0,e?6:40,-220),i.material.fog=!1,n.add(i);let s=va(n,"#E8D4A0"),o=new x(new et(800,400),new pt({color:e?"#5A6AA0":"#3A9AC0",roughness:.12,metalness:.4}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-206),n.add(o);let r=M(800,.02,.6,v("#F4F8FA"),0,.04,-6.2);if(n.add(r),n.userData.foam=r,t.roca){let a=new x(new wn(1.1,0),v("#7A6A60"));a.scale.set(1.4,.55,1),a.position.set(0,.25,-1),a.castShadow=a.receiveShadow=!0,n.add(a)}n.add(new ct(e?"#FFC8A8":"#E9F4FF","#C8A878",1)),n.add(Ct(e?"#FFB070":"#FFF0D0",e?2.2:3,[0,e?5:16,-14],16,60))};tt.svalbard=n=>{n.fog=new dt("#C8D8E8",.02),Xt(n,-200,700,260,[[0,"#4A5A8A"],[.6,"#A8B8D8"],[1,"#E8EEF8"]]),va(n,"#F4F6FA");let t=mt(19);for(let l=0;l<8;l++){let c=new x(new Pe(10+t()*12,10+t()*10,7),v("#E8EEF4",{roughness:1}));c.position.set(-40+l*12,4,-40-t()*30),n.add(c)}let e=new x(new Ot(14,32,16,0,Math.PI*2,0,Math.PI/2),v("#EEF2F6",{roughness:1}));e.scale.y=.5,e.position.set(0,0,-20),n.add(e);let i=M(3,4.4,6,v("#9A9EA4",{roughness:.8}),0,1.6,-6.5);i.rotation.x=-.18,n.add(i);let s=M(1.4,2.2,.1,v("#4A4E56",{metalness:.5}),0,1.1,-3.45);n.add(s);let o=ne(2.6,1,"#7FE8FF",1.3);o.position.set(0,3.1,-3.3),o.rotation.x=-.18,n.add(o);let r=Lt("#7FE8FF",4,.35);r.position.set(0,3.1,-3),n.add(r);let a=[];for(let l=0;l<300;l++){let c=Lt("#FFFFFF",.05,.9);n.add(c),a.push([c,t()*20-10,t()*8,t()*12-8,t()])}n.userData.snow=a,n.add(new ct("#D8E8FF","#8A9AB0",1.1)),n.add(Ct("#F0F4FF",1.6,[-8,10,8],16,50))};tt.huerto=(n,t)=>{tt.parque(n,t),bE(n,0,-1.4)};tt.biblio=n=>{n.fog=new dt("#4A3A2A",.03),n.add(Ze(18,14,"#6D4A33")),n.add(M(18,6,.3,v("#5A3E2A"),0,3,-3.4));let t=mt(8);for(let s=0;s<5;s++){n.add(M(14,.06,.4,v("#3E2A1C"),0,.5+s*.9,-3.05));for(let o=0;o<60;o++){let r=.1+t()*.1,a=.5+t()*.3;n.add(M(r,a,.3,v(["#8A3A2A","#2F5A48","#3A4F7A","#C9A06A","#6A3A5A"][o%5]),-6.8+o*.23,.5+s*.9+a/2+.03,-3.05))}}n.add(new ct("#FFE8C8","#3A2A1C",.7));let e=new It("#FFC880",10,8,1.6);e.position.set(0,2.6,.5),n.add(e);let i=Lt("#FFC880",1,.4);i.position.copy(e.position),n.add(i)};tt.hotel=n=>{n.fog=new dt("#E8D8C0",.02),n.add(Ze(18,14,"#8A5A3A")),n.add(M(18,6,.3,v("#C8B898"),0,3,-3.4));for(let i of[-3,3]){n.add(M(2.4,2.6,.05,v("#9FC8E8",{roughness:.05,metalness:.3,transparent:!0,opacity:.35}),i,2.4,-3.22));let s=Rt(ut(256,256,o=>{o.clearRect(0,0,256,256),o.strokeStyle="#FFFFFF",o.lineWidth=3;for(let r=0;r<9;r++)o.beginPath(),o.moveTo(128,128),o.lineTo(128+Math.cos(r*.7)*140,128+Math.sin(r*.7)*140),o.stroke()}),2.4,2.4);s.position.set(i,2.4,-3.18),n.add(s)}let t=M(3.2,.6,2.4,v("#F4F0E4"),0,.3,-1.6);n.add(t),n.add(M(3.3,1.4,.2,v("#6A3A2A"),0,.7,-2.8)),dh(n,0);let e=Rt(ut(256,256,i=>{i.clearRect(0,0,256,256);for(let s=0;s<90;s++)i.fillStyle=["#4F8A44","#6EA850"][s%2],i.beginPath(),i.ellipse(__sr()*256,__sr()*120,12,8,1,0,7),i.fill()}),3,3);e.position.set(3,3.6,-3.15),n.add(e),n.add(new ct("#FFF0E0","#8A6A4A",1)),n.add(Ct("#FFE0B0",2,[-4,8,6],10,30))};tt.selva=n=>{n.fog=new dt("#7AA870",.05),Xt(n,-100,400,200,[[0,"#4A7A5A"],[1,"#B8D8A0"]]),va(n,"#3E5A2A");let t=mt(23);for(let e=0;e<40;e++)de(n,(t()-.5)*26,-2-t()*18,1.6+t(),["#1E4A24","#2E6A34","#4A8A3E","#7AB048"],e);Y0(n,160,9,12,12,3),n.add(new ct("#D8F0C8","#2A3A1A",.9)),n.add(Ct("#FFF0C0",2.2,[-6,14,4],14,50))};tt.desierto=n=>{tt.sabana(n,{})};var uh=(n,t,e=200,i=200)=>{let s=new x(new et(e,i),v(t,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s};var RE=(n,t={})=>{let{w:e=512,h:i=360,size:s=92,col:o="#1E2A55"}=t,r=Array.isArray(n)?n:[n];return ut(e,i,a=>{a.fillStyle="#FBF8EE",a.fillRect(0,0,e,i),a.strokeStyle="#D8D0BC",a.lineWidth=4,a.strokeRect(6,6,e-12,i-12),a.fillStyle=o,a.font=`700 ${s}px Caveat`,a.textAlign="center",a.textBaseline="middle",r.forEach((l,c)=>a.fillText(l,e/2,i/2+(c-(r.length-1)/2)*s*1.05))})};function Vo(n,t=.9,e={}){let i=RE(n,e),s=new x(new et(t,t*(e.h||360)/(e.w||512)),new pt({map:i,roughness:.9,emissive:"#FFFFFF",emissiveMap:i,emissiveIntensity:e.glow??.25}));return s.renderOrder=3,s}function Ma(n={}){let{w:t=10,h:e=7,col:i="#E8C8A0",win:s=[0,2.6,2,1.8],night:o=!1,inner:r="#F2D49A",lit:a=o,brick:l=!1,sill:c=.9}=n,h=new it,[d,f,u,g]=s,E=()=>l?new pt({map:Ea(i,3,3),roughness:.95}):v(i,{roughness:.9}),m=d-u/2+t/2,p=t/2-(d+u/2),T=f-g/2,A=e-(f+g/2);h.add(M(m,e,.3,E(),-t/2+m/2,e/2,0)),h.add(M(p,e,.3,E(),t/2-p/2,e/2,0)),h.add(M(u,T,.3,E(),d,T/2,0)),h.add(M(u,A,.3,E(),d,e-A/2,0));let y=v("#F4F0E4");for(let[O,G,B,Y]of[[d-u/2,f,.1,g+.1],[d+u/2,f,.1,g+.1],[d,f+g/2,u+.2,.1],[d,f,.05,g]])h.add(M(B,Y,.36,y,O,G,0));h.add(M(u+.4,.1,.5,y,d,f-g/2-.03,.12));let C=3.2,F=v(r,{roughness:.9});h.add(M(u+3,e,.2,F,d,e/2,-C)),h.add(M(.2,e,C,F,d-u/2-1.4,e/2,-C/2)),h.add(M(.2,e,C,F,d+u/2+1.4,e/2,-C/2)),h.add(M(u+3,.2,C,v("#8A6A4A"),d,T-c,-C/2)),h.add(M(u+3,.2,C,F,d,f+g/2+.5,-C/2));let w=new It("#FFC880",a?9:2.5,7,1.4);w.position.set(d,f+.6,-1.2),h.add(w);let P=ne(u+2.6,e*.6,"#FFD9A0",a?.35:.08);P.position.set(d,f,-C+.12),h.add(P);let b=M(u-.04,g,.06,v("#E8E2D2",{roughness:.8}),d,f,.1);b.castShadow=!1,h.add(b);let S=[];for(let O=0;O<10;O++){let G=M(u-.04,.015,.07,"#B8B0A0",d,0,.11,!1);h.add(G),S.push([G,O])}let D=O=>{let G=Math.max(.001,g*O);b.scale.y=G/g,b.position.y=f+g/2-G/2,b.visible=O>.01,S.forEach(([B,Y])=>{let V=f+g/2-(Y+.5)*g/10;B.visible=O>.01&&V>f+g/2-G,B.position.y=V})};return D(0),h.userData={persiana:D,luz:O=>{w.intensity=O?9:2.5,P.material.emissiveIntensity=O?.35:.08},win:s,lamp:w},h.children.forEach(O=>{O.castShadow=O.castShadow??!0,O.receiveShadow=!0}),h}function ko(n={}){let{col:t="#E8C8A0",roof:e="#A8442E",w:i=7,h:s=5.6,d:o=7,door:r="#3E6A5A",night:a=!1}=n,l=new it;l.add(M(i,s,o,v(t,{roughness:.9}),0,s/2,-o/2));let c=new x(new Bt(.01,i*.62,2.4,4,1),v(e,{roughness:.8}));c.rotation.y=Math.PI/4,c.scale.set(1,1,o/i),c.position.set(0,s+1.2,-o/2),c.castShadow=!0,l.add(c),l.add(M(1.1,2.1,.1,v(r),0,1.05,.02)),l.add(M(.08,.08,.08,"#E9B44C",.38,1,.1));let h=()=>new pt({color:"#1A2233",emissive:a?"#FFC880":"#000",emissiveIntensity:a?.7:0,roughness:.1,metalness:.3});for(let[d,f]of[[-2.2,1.6],[2.2,1.6],[-2.2,4.1],[2.2,4.1]])l.add(M(1.3,1.2,.06,h(),d,f,.03)),l.add(M(1.5,.1,.2,"#F4F0E4",d,f-.65,.08));return l.add(M(2,.2,1.2,v("#B8AC9D"),0,.1,.6)),l.children.forEach(d=>{d.castShadow=!0,d.receiveShadow=!0}),l}function fh(n=4){let t=new it,e=mt(n*7);for(let i=0;i<n*3;i++){let s=new x(new Ot(.42+e()*.12,12,10),v(["#3E6A34","#4F7A44","#5A8A48"][i%3],{roughness:1}));s.position.set(-n/2+i/3+.15,.5+e()*.25,(e()-.5)*.2),s.castShadow=!0,t.add(s)}return t}function Z0(n=8,t="#E8E2D2"){let e=new it;for(let i=0;i<=n*4;i++)e.add(M(.1,1.3,.05,v(t),-n/2+i*.25,.65,0));for(let i of[.35,1.05])e.add(M(n,.08,.06,v(t),0,i,-.04));return e.children.forEach(i=>i.castShadow=!0),e}function Sa(){let n=new it,t=mt(4);for(let e=0;e<7;e++){let i=new x(new Ot(.35,12,10),v("#3E6A34",{roughness:1}));i.position.set((t()-.5)*1.4,.35+t()*.3,(t()-.5)*.5),n.add(i)}for(let e=0;e<16;e++){let i=new x(new Ot(.08,10,8),v(["#D8344A","#E8667F"][e%2],{roughness:.5}));i.position.set((t()-.5)*1.5,.55+t()*.4,(t()-.5)*.6+.2),n.add(i)}return n.children.forEach(e=>e.castShadow=!0),n}function FE(){let n=new it;n.add(M(2.2,2,1.8,v("#8A6A4A",{roughness:.9}),0,1,0));let t=M(2.6,.12,2.3,v("#5A3E2A"),0,2.12,0);return n.add(t),n.add(M(.8,1.5,.05,v("#5A3E2A"),0,.75,.92)),n.children.forEach(e=>{e.castShadow=!0,e.receiveShadow=!0}),n}function $0(n=.6){let t=M(n,n*.8,n,v("#C9A06A",{roughness:.9}),0,n*.4,0);return t.add(M(n*1.01,.06,.15,v("#E8D8A8"),0,n*.4,0)),t}function J0(){let n=new it;n.add(M(.04,1.4,.04,v("#E8667F"),0,.7,0));let t=new x(new Ot(.28,16,12),new pt({color:"#FF8AA8",emissive:"#FF6A90",emissiveIntensity:.5}));t.scale.set(1.3,.8,.8),t.position.y=1.5,n.add(t);let e=new x(new Be(.18,.04,8,16,Math.PI*1.2),v("#FF8AA8"));e.position.set(.25,1.75,0),n.add(e);let i=Lt("#FF9AB8",1.2,.4);return i.position.y=1.5,n.add(i),n}function K0(n=.9,t=1.2){let e=ut(360,480,o=>{o.fillStyle="#BFE0F2",o.fillRect(0,0,360,480),o.fillStyle="#FFFFFF",o.beginPath(),o.ellipse(180,270,95,55,0,0,7),o.fill(),o.beginPath(),o.ellipse(270,200,30,50,.5,0,7),o.fill();for(let r of[120,150,210,240])o.fillRect(r,300,16,100);o.fillStyle="#F2C1E0",o.beginPath(),o.moveTo(170,240),o.quadraticCurveTo(80,90,40,140),o.quadraticCurveTo(100,180,170,260),o.fill(),o.fillStyle="#E9B44C",o.beginPath(),o.moveTo(280,160),o.lineTo(300,100),o.lineTo(295,165),o.fill(),o.fillStyle="#7F6BC4",o.font="700 46px Caveat",o.textAlign="center",o.fillText("\xA1VUELA ALTO!",180,455)}),i=new it;i.add(M(n+.08,t+.08,.04,"#2A1E18",0,0,0));let s=new x(new et(n,t),v("#fff"));return s.material.map=e,s.position.z=.025,i.add(s),i}function Q0(n=.9,t=1.2){let e=ut(360,480,o=>{o.fillStyle="#1E1A30",o.fillRect(0,0,360,480),o.fillStyle="#E8667F",o.beginPath(),o.arc(180,210,120,0,7),o.fill(),o.fillStyle="#1E1A30",o.beginPath(),o.arc(180,210,40,0,7),o.fill(),o.fillStyle="#F2C14E",o.font="900 60px Fraunces",o.textAlign="center",o.fillText("LOS GRILLOS",180,420)}),i=new it;i.add(M(n+.08,t+.08,.04,"#111",0,0,0));let s=new x(new et(n,t),v("#fff"));return s.material.map=e,s.position.z=.025,i.add(s),i}var CE=(n,t)=>{tt.quarto(n,t);let e=K0();e.position.set(-3,2.8,-2.8),n.add(e)};tt.cuartoYo=(n,t)=>{CE(n,t);let e=Ma({w:18,h:9,col:t.night?"#7A6A88":"#E8C8A0",win:[1,2.2,1.7,1.6],night:!!t.night,lit:t.lit??!!t.night,inner:"#F2C8D0"});e.position.set(0,-.2,-6.2),n.add(e),n.userData.her=e;let i=J0();i.position.set(-.4,.4,-8.6),i.scale.setScalar(.9),n.add(i);let s=Q0(.7,.9);s.position.set(1.9,2.6,-9.2),n.add(s),t.night&&Xe(n,600,120,2)};tt.cuartoElla=(n,t)=>{tt.sala(n,{wall:"#6E5A9A",night:t.night}),n.add(M(2.4,.45,3.2,v("#6B4A33"),1.7,.25,-1.4)),n.add(M(2.3,.3,3,v("#F3EEE4"),1.7,.6,-1.4)),n.add(M(2.38,.22,2,v("#E8667F",{roughness:.9}),1.7,.8,-.7));let e=J0();e.position.set(-3.2,0,-2.2),n.add(e);let i=Q0();i.position.set(-3.6,2.8,-2.8),n.add(i);let s=Ma({w:18,h:9,col:t.night?"#6A5A50":"#D8B890",win:[-1,2.2,1.7,1.6],night:!!t.night,lit:t.lit??!!t.night,inner:"#C8D8E8"});s.position.set(0,-.2,-6.2),n.add(s),n.userData.me=s;let o=K0(.6,.8);o.position.set(-2.2,2.6,-9.2),n.add(o),t.night&&Xe(n,600,120,2)};tt.entreCasas=(n,t)=>{let e=!!t.night;n.background=new K(e?"#0A0C1E":"#9FC8E8"),n.fog=new dt(e?"#0E1028":"#CFE0EE",.02),Xt(n,-60,300,140,e?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),e&&Xe(n,1600,120,5),uh(n,e?"#24301E":"#6E9A50");let i=Ma({w:9,h:8,col:e?"#6A5A50":"#D8B890",win:[0,4.2,1.7,1.8],night:e,lit:e,inner:"#C8D8E8"});i.position.set(-2.3,0,-1),i.rotation.y=.62,n.add(i);let s=Ma({w:9,h:8,col:e?"#7A6A88":"#E8C8A0",win:[0,4.2,1.7,1.8],night:e,lit:e,inner:"#F2C8D0"});s.position.set(2.3,0,-1),s.rotation.y=-.62,n.add(s),n.userData.me=i,n.userData.her=s;let o=Z0(10);o.rotation.y=Math.PI/2,o.position.set(0,0,2),n.add(o),n.add(new ct(e?"#6E74C0":"#E9EEFF",e?"#1A1A24":"#6A5A4A",e?.55:1)),n.add(Ct(e?"#9FB0FF":"#FFD29A",e?.5:2.6,[6,14,10],14,40))};tt.barrio=(n,t)=>{let e=!!t.night,i=!!t.dusk;n.fog=new dt(e?"#1A1A30":i?"#E8A880":"#F2E2C8",.012),Xt(n,-120,500,200,e?[[0,"#05060E"],[.6,"#141838"],[1,"#2A2A50"]]:i?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),uh(n,e?"#24301E":"#6E9A50");let s=M(200,.02,6,v(e?"#2A2A30":"#55545C",{roughness:.9}),0,.01,4);s.receiveShadow=!0,n.add(s);let o=M(200,.1,2,v("#B8AC9D"),0,.05,.2);o.receiveShadow=!0,n.add(o);let r=[[-13.5,"#C8D8B0","#5A6E8A"],[-4.5,"#D8B890","#A8442E"],[4.5,"#E8C8A0","#7A4A8A"],[13.5,"#B8D0E0","#A8442E"],[22.5,"#E8D8A8","#5A6E8A"],[-22.5,"#E0B8B0","#3E6A5A"]];for(let[h,d,f]of r){let u=ko({col:d,roof:f,night:e});u.position.set(h,0,-3),n.add(u)}let a=fh(3);a.position.set(-7.6,0,-1.4),n.add(a);let l=fh(3);l.position.set(-1.4,0,-1.4),n.add(l);let c=fh(3);c.position.set(7.6,0,-1.4),n.add(c);for(let h of[-9,0,9,18])de(n,h,-11,1.4,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(h));un(n,-60,300,16,["#B8C8D8","#A8B8C8","#98A8B8"],e,9),n.add(new ct(e?"#6E74C0":"#E9EEFF","#6A5A4A",e?.6:1.05)),n.add(Ct(e?"#9FB0FF":i?"#FFB080":"#FFD29A",e?.6:2.8,[-14,16,12],24,70))};tt.jardin=(n,t)=>{let e=!!t.dusk;n.fog=new dt(e?"#E8A880":"#F2E2C8",.015),Xt(n,-100,400,200,e?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),uh(n,"#6E9A50");let i=Z0(16);i.rotation.y=Math.PI/2,i.position.set(0,0,-2),n.add(i);let s=Sa();s.position.set(1.6,0,-1.2),n.add(s);let o=Sa();o.position.set(2.8,0,-2.6),n.add(o);let r=FE();r.position.set(-2.4,0,-3.2),n.add(r);let a=ko({col:"#D8B890",roof:"#A8442E"});a.position.set(-5,0,-9),a.rotation.y=0,n.add(a);let l=ko({col:"#E8C8A0",roof:"#7A4A8A"});l.position.set(5,0,-9),n.add(l);for(let c of[-12,12])de(n,c,-8,1.3,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(c));n.add(new ct("#E9EEFF","#6A5A4A",1.05)),n.add(Ct(e?"#FFB080":"#FFD29A",2.8,[-10,14,10],14,50)),n.userData.caseta=r};tt.esquina=(n,t)=>{tt.barrio(n,t)};tt.concurso=n=>{n.background=new K("#140C24"),n.fog=new dt("#1A1030",.03);let t=M(20,.2,12,v("#2A1E48",{metalness:.3,roughness:.4}),0,-.1,-2);t.receiveShadow=!0,n.add(t);for(let o=0;o<9;o++){let r=Lt(["#FF5A9A","#5AC8FF","#F2C14E"][o%3],1,.9);r.position.set(-6+o*1.5,5,-6),n.add(r)}let e=Rt(ge(["\xBFQUI\xC9N SABE M\xC1S?"],{bg:"#3A1E6A",fg:"#F2C14E",size:90,w:1024,h:180}),6,1.05);e.position.set(0,4,-5.8),n.add(e);let i=M(1.2,1.1,.7,v("#C9361F",{metalness:.3}),0,.55,-.6);n.add(i),n.add(M(1.3,.1,.8,v("#F2C14E"),0,1.12,-.6)),n.add(new ct("#B8A8FF","#2A1A3A",.9));let s=new an("#FFF2D8",60,20,.5,.5,1.2);s.position.set(0,8,4),s.target.position.set(0,1,-.6),s.castShadow=!0,n.add(s,s.target)};tt.residencia=n=>{n.fog=new dt("#E8DCC8",.02),n.add(Ze(20,14,"#8A6A4A")),n.add(M(20,4,.3,v("#E8DCC0"),0,2,-3.4));for(let t=0;t<8;t++){n.add(M(1,2.2,.08,v("#6B4A33"),-7+t*2,1.1,-3.2));let e=Rt(ge([String(t+1)],{bg:"#F2C14E",fg:"#2A2A34",size:90,w:160,h:140}),.4,.35);e.position.set(-7+t*2,2.5,-3.15),n.add(e)}n.add(new ct("#FFFFFF","#9A8A70",1)),n.add(Ct("#FFE8C8",2,[-6,8,6],12,40))};var wa=(n,t,e=200,i=200)=>{let s=new x(new et(e,i),v(t,{roughness:1}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),s},_a=["#2E4F2C","#3B6636","#55813F","#A9B65A"],j0=["#0E1A16","#13221C","#1A2C22","#22382A"],ba=(n,t=-60,e="#7A8AA8",i="#F4F6FA",s=4,o=9)=>{let r=mt(s);for(let a=0;a<o;a++){let l=14+r()*16,c=12+r()*10,h=new x(new Pe(c,l,7),v(e,{roughness:1}));if(h.position.set(-70+a*17+r()*6,l/2-1,t-r()*25),n.add(h),i){let d=new x(new Pe(c*.34,l*.34,7),v(i,{roughness:1}));d.position.set(h.position.x,l-l*.17-1,h.position.z),n.add(d)}}},ph=(n,t,e,i,s,o="#4A8AB0",r=!1)=>{let a=new x(new Ge(1,48),new pt({color:o,roughness:.08,metalness:.35,emissive:r?"#0A1A30":"#000",emissiveIntensity:r?.6:0}));return a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.position.set(t,.02,e),a.receiveShadow=!0,n.add(a),a};tt.albergue=(n,t)=>{let e=!!t.dusk;n.fog=new dt(e?"#E8B090":"#D8E4E8",.012),Xt(n,-200,700,260,e?[[0,"#3A3A78"],[.5,"#B86A88"],[.8,"#F29A6A"],[1,"#FFC88A"]]:[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),ba(n,-70,e?"#6A5A88":"#7A8EAE"),wa(n,"#6E9A48");let i=ko({col:"#9A6A44",roof:"#5A3A2A",w:9,h:4.2,d:6,door:"#4A2E1E"});i.position.set(-3.5,0,-7),n.add(i);let s=Rt(ge(["ALBERGUE LOS PINOS"],{bg:"#4A2E1E",fg:"#F2C14E",size:70,w:900,h:150}),3.2,.54);s.position.set(-3.5,3.4,-6.9),n.add(s),ph(n,6,-9,6,3.2);let o=mt(31);for(let r=0;r<22;r++){let a=(o()-.5)*40;Math.abs(a+3.5)<6&&r<14||de(n,a,-10-o()*16,1.3+o()*.7,_a,r)}for(let[r,a]of[[-9,-3],[9,-4],[-11,-6]])de(n,r,a,1.4,_a,r|0);n.add(new ct("#E9EEFF","#5A6A4A",1)),n.add(Ct(e?"#FFB080":"#FFE2B0",e?2.2:2.8,[-10,16,10],16,70))};tt.gymkana=(n,t)=>{n.fog=new dt("#D8E4E8",.012),Xt(n,-200,700,260,[[0,"#4F8AC8"],[.6,"#BFD8EC"],[1,"#EEF4F0"]]),ba(n,-70),wa(n,"#7AA850"),ph(n,0,-9,9,3.4);let e=mt(7);for(let s=0;s<18;s++)de(n,(e()-.5)*44,-14-e()*14,1.3+e()*.6,_a,s);let i=new x(new Ge(1,32),v("#6A4A2E",{roughness:.4}));i.rotation.x=-Math.PI/2,i.scale.set(1.6,1,1),i.position.set(1.2,.015,-1.2),n.add(i);for(let s of[-3,3]){let o=new x(new Pe(.18,.45,12),v("#F2A766"));o.position.set(s,.22,.8),n.add(o)}n.add(new ct("#E9EEFF","#5A6A4A",1)),n.add(Ct("#FFE2B0",2.8,[-10,16,10],16,70))};tt.lagoNoche=(n,t)=>{n.background=new K("#05071A"),n.fog=new dt("#0A0E24",.02),Xe(n,4200,200,11),Xt(n,-150,600,220,[[0,"#03040E"],[.6,"#0E1434"],[1,"#22284A"]]),ba(n,-80,"#141A30","#3A4460",6),wa(n,"#1E2A20"),ph(n,0,-8,12,4,"#1A2A48",!0);let e=mt(17);for(let o=0;o<24;o++){let r=(e()-.5)*40;de(n,r,-14-e()*14,1.3+e()*.6,j0,o)}for(let[o,r]of[[-6,-2],[6.5,-3],[-8,-5]])de(n,o,r,1.3,j0,o*3|0);let i=Lt("#F4F0D8",5,.9);i.position.set(14,22,-90),i.material.fog=!1,n.add(i),n.add(new ct("#6A78C8","#10141E",.55));let s=new Gn("#9AA8E8",.6);s.position.set(8,12,-6),n.add(s)};tt.cima=(n,t)=>{n.fog=new dt("#E4EEF4",.006),Xt(n,-200,900,300,[[0,"#2F6AB8"],[.55,"#8EC0E8"],[1,"#F4F8FA"]]);let e=new x(new et(800,800),v("#F6F8FA",{roughness:1}));e.rotation.x=-Math.PI/2,e.position.y=-14,n.add(e);let i=mt(9);for(let l=0;l<40;l++){let c=Lt("#FFFFFF",18+i()*14,.55);c.position.set((i()-.5)*300,-12+i()*3,-40-i()*200),n.add(c)}for(let l=0;l<6;l++){let c=10+i()*8,h=new x(new Pe(8+i()*6,c,6),v("#8A8EA0"));h.position.set(-60+l*24,-14+c/2,-90-i()*40),n.add(h);let d=new x(new Pe(3,c*.3,6),v("#F4F6FA"));d.position.set(h.position.x,-14+c*.85,h.position.z),n.add(d)}let s=new x(new Bt(4.5,9,14,9),v("#8A8070",{roughness:1}));s.position.set(0,-7,-1),n.add(s);let o=new x(new Ge(4.6,9),v("#9A9070",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,-1),n.add(o);for(let l=0;l<10;l++){let c=new x(new wn(.3+i()*.4),v("#7A7262")),h=i()*6.28;c.position.set(Math.cos(h)*(3+i()),.1,-1+Math.sin(h)*(2.5+i())),!(c.position.z>1.2)&&n.add(c)}n.add(M(.5,1,.5,v("#C8C0A8"),-2.6,.5,-2.6));let r=M(.06,.9,.06,v("#3A3A40"),-2.6,1.45,-2.6);n.add(r),n.add(M(.5,.06,.06,v("#3A3A40"),-2.6,1.6,-2.6));let a=Rt(ge(["PICO \xB7 2.130 m"],{bg:"#FBF7EC",fg:"#2A2A34",size:70,w:600,h:150}),1,.25);a.position.set(-2.6,.75,-2.34),n.add(a),n.add(new ct("#EEF4FF","#8A8070",1.05)),n.add(Ct("#FFF0D0",3,[-8,18,10],12,60))};tt.sendero=(n,t)=>{n.fog=new dt("#C8D8C8",.02),Xt(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),ba(n,-60,"#7A8EAE"),wa(n,"#6E8A48");let e=new x(new et(2.2,60),v("#B49A72",{roughness:1}));e.rotation.x=-Math.PI/2,e.position.set(0,.012,-20),n.add(e);let i=mt(23);for(let s=0;s<30;s++){let o=i()<.5?-1:1;de(n,o*(2.6+i()*12),2-i()*30,1.2+i()*.7,_a,s)}for(let s=0;s<8;s++){let o=new x(new wn(.2+i()*.3),v("#8A8070"));o.position.set((i()<.5?-1:1)*(1.3+i()),.1,-i()*10),n.add(o)}n.add(new ct("#E9EEFF","#5A6A4A",1)),n.add(Ct("#FFE2B0",2.6,[-10,16,10],16,70))};tt.comedor=(n,t)=>{n.background=new K("#0E0A1E"),n.fog=new dt("#140E2A",.03),n.add(Ze(20,14,"#6A4A30")),n.add(M(20,5,.3,v("#5A3A2A"),0,2.5,-4.2));for(let a of[-1,1])n.add(M(.3,5,14,v("#5A3A2A"),a*8,2.5,0));for(let a=0;a<9;a++)n.add(M(.12,5,.1,v("#3A2418"),-8+a*2,2.5,-4));let e=Rt(ge(["FIESTA FIN DE CURSO"],{bg:"#E8447A",fg:"#FFFFFF",size:80,w:1100,h:170}),4,.62);e.position.set(0,3.6,-4),n.add(e);for(let a of[-5.2,5.2]){n.add(M(1,.08,4,v("#8E6242"),a,.78,-1.2));for(let[l,c]of[[-1,-2.8],[1,-2.8],[-1,.4],[1,.4]])n.add(M(.06,.78,.06,v("#3A2418"),a+l*.4,.39,c))}let i=[];for(let a=0;a<26;a++){let l=-7+a*.56,c=Lt(["#FF6A9A","#6AD8FF","#FFD84A","#9AFF8A"][a%4],.35,.9);c.position.set(l,3-Math.sin(a/25*Math.PI)*.5,-3.8),n.add(c),i.push(c)}let s=new x(new Ge(2.8,48),new pt({color:"#2A2240",roughness:.2,metalness:.4,emissive:"#4A2A7A",emissiveIntensity:.35}));s.rotation.x=-Math.PI/2,s.position.set(0,.015,-.8),n.add(s);let o=[];for(let[a,l]of[["#FF3A8A",-3],["#3AB8FF",0],["#FFD83A",3]]){let c=new It(a,10,9,1.4);c.position.set(l,3.2,0),n.add(c),o.push(c)}n.add(new ct("#8A7AC8","#20142A",.55));let r=new an("#FFE8F0",30,14,.6,.6,1.2);r.position.set(0,6,3),r.target.position.set(0,0,-.8),r.castShadow=!0,n.add(r,r.target),n.userData.disco=a=>{o.forEach((l,c)=>{l.position.x=Math.sin(a*.9+c*2.1)*3.5,l.intensity=8+Math.sin(a*5+c)*3}),i.forEach((l,c)=>l.material.opacity=.55+.45*Math.sin(a*4+c))}};tt.salida=(n,t)=>{let e=!!t.dusk,i=!!t.manana;tt.barrio(n,{dusk:e});let s=hh("#F2C14E");s.rotation.y=Math.PI/2,s.position.set(1,0,-3.4),n.add(s);let o=Rt(ge(["VIAJE FIN DE CURSO"],{bg:"#2F5A9A",fg:"#FFFFFF",size:70,w:900,h:140}),2.6,.4);if(o.position.set(1,2.3,-2.18),n.add(o),i){let r=new Gn("#FFD0A0",.8);r.position.set(10,3,6),n.add(r)}};var Xo=(n,t,e=200,i=200,s={})=>{let o=new x(new et(e,i),v(t,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},Wo=(n,t=1.6)=>new pt({color:n,emissive:n,emissiveIntensity:t});function PE(n="#FFB25A"){let t=new it,e=new x(new Bt(.16,.12,.34,12),Wo(n,1.8));t.add(e);let i=Lt(n,1,.55);return t.add(i),t}var IE=(n,t,e,i=3)=>{let s=mt(i),o=["#F2A8C8","#FBF7EC","#F2C14E","#B48AE8","#E8667F"];for(let r=0;r<t;r++){let a=new x(new Ot(.07+s()*.06,10,8),Wo(o[r%5],.4));a.position.set((s()-.5)*e[0],.06,e[2]-s()*e[1]),n.add(a);let l=M(.02,.12,.02,v("#3E8A52"),a.position.x,.02,a.position.z,!1);n.add(l)}};tt.desvan=(n,t)=>{let e=!!t.night;n.background=new K("#1A120C"),n.fog=new dt("#2A1C12",.05),n.add(Ze(16,14,"#6A4630"));for(let h of[-1,1]){let d=M(16,.15,7.5,v("#5A3A26",{roughness:.9}),0,0,0);d.position.set(0,3.3,-1.2+h*2.3),d.rotation.x=h*-.62,d.position.y=3.2,d.position.z=h>0?2.4:-4.4,d.rotation.x=h>0?.62:-.62,h<0&&n.add(d)}n.add(M(16,6,.2,v("#4E3422",{roughness:1}),0,2.5,-4.6));for(let h=0;h<6;h++){let d=M(.22,.22,9,v("#3A2618"),-6+h*2.4,4.4,-1);n.add(d)}let i=mt(6);for(let h=0;h<9;h++){let d=$0(.5+i()*.5);d.position.set(-5+i()*10,0,-3.6+i()*1.2),d.rotation.y=i(),Math.abs(d.position.x)>1.4&&n.add(d)}let s=M(1.4,.8,.7,v("#6A3A22",{roughness:.7}),-3.2,.4,-2.2);n.add(s),n.add(M(1.44,.1,.74,v("#C9A06A",{metalness:.4}),-3.2,.55,-2.2));let o=ne(.9,.9,e?"#5A6AA8":"#FFE2A8",e?.6:1.6);o.position.set(2.6,2.9,-4.48),n.add(o);let r=yi(1.4,7,e?"#9FB0FF":"#FFD9A0",e?.08:.2);r.position.set(1.6,1.7,-2.6),r.rotation.set(-.2,0,-.75),n.add(r);let a=new x(new Ot(.09,12,10),Wo("#FFD089",2));a.position.set(0,3.1,-1.2),n.add(a),n.add(M(.01,1.2,.01,"#111",0,3.75,-1.2,!1));let l=new It("#FFB66E",9,9,1.4);l.position.set(0,3,-1),l.castShadow=!0,n.add(l),n.add(new ct("#FFD8A8","#3A2418",.55));let c=[];for(let h=0;h<40;h++){let d=Lt("#FFE8C0",.05,.6);d.position.set(.5+i()*2.4,.6+i()*2.6,-3+i()*2.6),n.add(d),c.push(d)}n.userData.dust=c};tt.pasillo=(n,t)=>{n.background=new K("#1A1036"),n.fog=new dt("#2A1850",.045),Xe(n,1600,120,7),Xo(n,"#C8A8E8",8,120,{roughness:.9}).position.z=-40;let e=mt(11),i=["#E8667F","#36AEA2","#F2C14E","#4A86C7","#7F6BC4","#F2913A","#5FB04A"];for(let f=0;f<26;f++)for(let u of[-1,1]){let g=-2-f*2.2,E=i[(f*2+(u>0?1:0))%i.length],m=M(.12,2.6,1.3,v("#F4ECD6"),u*2.4,1.3,g);n.add(m);let p=M(.08,2.3,1.05,v(E,{roughness:.6}),u*2.35,1.15,g);n.add(p);let T=new x(new Ot(.05,8,6),Wo("#F2C14E",.6));T.position.set(u*2.29,1.1,g+.35),n.add(T)}let s=new it,o=new it;o.position.set(0,0,.55),s.add(o);let r=M(.08,2.3,1.05,v("#F2A8C8",{roughness:.5}),0,1.15,-.525);o.add(r);let a=new x(new Ot(.05,8,6),Wo("#F2C14E",.8));a.position.set(-.06,1.1,-.9),o.add(a);let l=Rt(ge(["SARA"],{bg:"#FBF7EC",fg:"#C9361F",size:110,w:400,h:160}),.6,.24);l.position.set(-.06,1.85,-.525),l.rotation.y=-Math.PI/2,o.add(l);let c=ne(.04,2.3,"#FFF0C8",2.2);c.rotation.y=-Math.PI/2,c.position.set(.05,1.15,-.525),s.add(c),s.position.set(2.35,0,-8.6),n.add(s),n.userData.door=o,n.userData.doorPos=[2.35,0,-8.6];for(let f=0;f<14;f++){let u=Lt(["#FFB2E0","#B2D8FF","#FFF2B0"][f%3],.25+e()*.3,.7);u.position.set((e()-.5)*4,.5+e()*3,-1-e()*30),n.add(u)}n.add(new ct("#D8C8FF","#4A3070",1));let h=new It("#FFE0F0",14,14,1.4);h.position.set(0,3,-4),n.add(h);let d=new It("#B8C8FF",10,14,1.4);d.position.set(0,3,-12),n.add(d)};tt.playaSueno=(n,t)=>{n.fog=new dt("#E8B8E0",.018),Xt(n,-120,600,240,[[0,"#6A4AB8"],[.45,"#C88AD8"],[.75,"#F6B8C8"],[1,"#FFE2D0"]]);let e=Lt("#FFF6E0",16,.9);e.position.set(10,22,-110),e.material.fog=!1,n.add(e);let i=new x(new Ge(4,40),new Gt({color:"#FFF6E8",fog:!1}));i.position.set(10,22,-112),n.add(i);let s=Xo(n,"#F8EEF2",200,200),o=new x(new et(400,200),new pt({color:"#B48AE8",roughness:.12,metalness:.35,emissive:"#6A3AA8",emissiveIntensity:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,-104),n.add(o),n.userData.sea=o;let r=M(400,.02,.3,v("#FFFFFF",{roughness:.5}),0,.04,-4.1,!1);n.add(r),n.userData.foam=r;let a=mt(4);for(let l=0;l<70;l++){let c=Lt("#FFFFFF",.08+a()*.1,.8);c.position.set((a()-.5)*16,.05,2-a()*6),n.add(c)}for(let l=0;l<4;l++){let c=new it;c.add(M(.18,2.8,.18,v("#E8A0C0"),0,1.4,0));let h=Lt(["#7FD08A","#F2C14E","#5AC8FF","#FF8AC8"][l],1.6,.8);h.position.y=3,c.add(h),c.position.set([-6,-3.6,4.5,7][l],0,[-2.6,-3.4,-3,-2][l]),n.add(c)}n.add(new ct("#FFE0F6","#B88AC8",1.15)),n.add(Ct("#FFD8E8",2,[8,14,-6],14,60))};tt.baile=(n,t)=>{n.background=new K("#0E0A28"),n.fog=new dt("#1A1240",.03),Xe(n,2400,160,3),Xt(n,-100,500,200,[[0,"#0A0820"],[.6,"#2A1A58"],[1,"#6A3A78"]]),Xo(n,"#3A2A5A");let e=new x(new Ge(3.2,48),new pt({color:"#F4E8F8",roughness:.25,metalness:.2,emissive:"#8A6AB8",emissiveIntensity:.25}));e.rotation.x=-Math.PI/2,e.position.set(0,.02,-1),e.receiveShadow=!0,n.add(e),IE(n,260,[16,12,3]);for(let[a,l]of[[-4.2,-2.4],[4.2,-2.4],[-5.2,-5],[5.2,-5],[0,-6]]){let c=Sa();c.position.set(a,0,l),n.add(c)}let i=mt(9),s=[];for(let a=0;a<22;a++){let l=PE(["#FFB25A","#FF8A6A","#FFD27A"][a%3]);l.position.set((i()-.5)*12,2.6+i()*4,-1-i()*9),l.userData.y0=l.position.y,l.userData.ph=i()*6,n.add(l),s.push(l)}n.userData.farol=s,n.add(new ct("#B8A8FF","#2A1A3A",.7));let o=new an("#FFE2C8",50,20,.6,.6,1.2);o.position.set(0,8,3),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target);let r=new It("#FFB25A",8,12,1.5);r.position.set(0,3.5,-2),n.add(r)};tt.estadio=(n,t)=>{n.background=new K("#0A1020"),n.fog=new dt("#18203A",.02),Xe(n,800,160,5);let e=ut(512,512,h=>{for(let d=0;d<8;d++)h.fillStyle=d%2?"#3E8A3E":"#4A9A46",h.fillRect(0,d*64,512,64);h.strokeStyle="#F4F4F4",h.lineWidth=6,h.strokeRect(20,20,472,472),h.beginPath(),h.moveTo(20,256),h.lineTo(492,256),h.stroke(),h.beginPath(),h.arc(256,256,60,0,7),h.stroke()}),i=new x(new et(40,40),new pt({map:e,roughness:.9}));i.rotation.x=-Math.PI/2,i.position.z=-14,i.receiveShadow=!0,n.add(i);let s=new it,o=v("#FFFFFF",{roughness:.4});s.add(M(.12,2.4,.12,o,-3.6,1.2,0),M(.12,2.4,.12,o,3.6,1.2,0),M(7.3,.12,.12,o,0,2.4,0));let r=new x(new et(7.2,2.4),new Gt({color:"#FFFFFF",transparent:!0,opacity:.18,side:he}));r.position.set(0,1.2,-1),s.add(r),s.position.set(0,0,-7),n.add(s);for(let h=0;h<4;h++)n.add(M(60,1,2,v(["#2A3A6A","#3A2A5A","#2A3A6A","#3A2A5A"][h]),0,.5+h*1.1,-14-h*2));let a=[],l=mt(2);for(let h=0;h<4;h++)for(let d=0;d<48;d++)a.push([-24+d+l()*.4,1+h*1.1,-14-h*2]);as(n,a,{h:1.3,tint:"#C8C8E8",raised:.7});for(let h of[-1,1]){let d=Lt("#FFFFFF",6,.9);d.position.set(h*16,14,-20),n.add(d)}n.add(new ct("#D8E0FF","#2A3A2A",1));let c=Ct("#FFFFFF",2.6,[6,16,8],14,60);n.add(c)};tt.concierto=(n,t)=>{n.background=new K("#0C0820"),n.fog=new dt("#140C2C",.025);let e=M(14,.6,6,v("#2A1E48",{metalness:.3,roughness:.4}),0,.3,-2.5);e.receiveShadow=!0,n.add(e),Xo(n,"#140E26").position.y=-.01;let i=ne(14,6,"#3A1E6A",.5);i.position.set(0,3.6,-5.5),n.add(i);let s=mt(4);for(let l=0;l<9;l++){let c=Lt(["#FF5A9A","#5AC8FF","#F2C14E"][l%3],1.2,.9);c.position.set(-6+l*1.5,6,-5),n.add(c);let h=yi(1.2,8,["#FF5A9A","#5AC8FF","#F2C14E"][l%3],.1);h.position.set(-6+l*1.5,3,-4.5),h.rotation.z=(l-4)*.08,n.add(h)}let o=new it;o.add(M(.03,1.4,.03,v("#2A2A30",{metalness:.6}),0,.7+.6,0));let r=new x(new Ot(.06,12,10),v("#888",{metalness:.8}));r.position.y=2.05,o.add(r),o.position.set(.5,0,-.6),n.add(o);for(let l=0;l<40;l++){let c=Lt(["#FFF2C0","#B8E0FF","#FFB2E0"][l%3],.18,.8);c.position.set(-7+s()*14,1.2+s()*1.2,2.5+s()*3),n.add(c)}n.add(new ct("#B8A8FF","#2A1A3A",.8));let a=new an("#FFF2D8",70,22,.45,.5,1.2);a.position.set(0,9,4),a.target.position.set(0,.6,-.6),a.castShadow=!0,n.add(a,a.target)};tt.gris=(n,t)=>{n.background=new K("#1C1E24"),n.fog=new dt("#262830",.06),Xo(n,"#4A4C54"),n.add(M(14,7,.2,v("#5A5C64",{roughness:1}),0,3.5,-4)),n.add(M(.2,7,12,v("#52545C",{roughness:1}),-4.2,3.5,0)),n.add(M(.2,7,12,v("#52545C",{roughness:1}),4.2,3.5,0));let e=ne(1.2,1.4,"#8A94A8",.35);e.position.set(1.8,2.8,-3.88),n.add(e);for(let o of[1.8])n.add(M(.06,1.4,.05,"#3A3C44",o,2.8,-3.86)),n.add(M(1.2,.06,.05,"#3A3C44",o,2.8,-3.86));n.add(new ct("#A8B0C8","#2A2A30",.6));let i=new an("#C8D0E8",28,14,.5,.7,1.3);i.position.set(-1.4,6,1),i.target.position.set(-2.6,0,-2.8),i.castShadow=!0,n.add(i,i.target);let s=new It("#FFD8A0",0,10,1.2);s.position.set(-2,2.4,-1.4),n.add(s),n.userData.warm=s};tt.labSueno=(n,t)=>{tt.lab(n,t),W0(n,-1.4,-1.6,"#4A86C7");let e=new it;e.add(M(.12,1.4,.12,v("#3A3A44"),0,.7,0)),e.add(M(1,.7,.1,v("#20242E"),0,1.7,0));let i=ne(.9,.6,"#7FD08A",.6);i.position.set(0,1.7,.06),e.add(i),e.position.set(1,0,-2.4),e.rotation.y=-.4,n.add(e),n.userData.mon=i};var Ra=(n,t,e=200,i=200,s={})=>{let o=new x(new et(e,i),v(t,{roughness:1,...s}));return o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o),o},tf=(n,t=1.6)=>new pt({color:n,emissive:n,emissiveIntensity:t}),DE=(n="#8C8A84",t=3)=>{let e=ut(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let s=mt(t);for(let o=0;o<900;o++)i.fillStyle=`rgba(${s()<.5?"255,255,255":"0,0,0"},${s()*.07})`,i.fillRect(s()*512,s()*512,2+s()*6,2+s()*6);i.strokeStyle="rgba(0,0,0,.18)",i.lineWidth=3;for(let o=128;o<512;o+=128)i.beginPath(),i.moveTo(0,o),i.lineTo(512,o),i.stroke();for(let o=0;o<5;o++){i.strokeStyle="rgba(40,30,20,.12)",i.lineWidth=8,i.beginPath();let r=s()*512;i.moveTo(r,0),i.lineTo(r+(s()-.5)*30,140+s()*300),i.stroke()}});return e.wrapS=e.wrapT=we,e},ls=(n,t,e,i,s,o,r,a=3)=>{let l=DE(r);l.repeat.set(Math.max(1,Math.max(n,e)/a),Math.max(1,t/a));let c=new x(new tn(n,t,e),new pt({map:l,roughness:.95}));return c.position.set(i,s,o),c.receiveShadow=!0,c.castShadow=!0,c};function HE(n="#B8B4A8"){let t=new it,e=new x(new Bt(.09,.09,.22,18),v(n,{metalness:.6,roughness:.35}));e.position.y=.11,e.castShadow=!0,t.add(e);let i=new x(new Bt(.092,.092,.12,18,1,!0),new pt({map:ut(256,64,s=>{s.fillStyle="#7A8A3A",s.fillRect(0,0,256,64),s.fillStyle="#F4E8C8",s.font="800 30px Inter",s.textAlign="center",s.fillText("JUD\xCDAS \xB7 1987",128,44)}),roughness:.7}));return i.position.y=.11,t.add(i),t}function xE(){let n=new it;n.add(M(1,.8,.6,v("#4A6A4A",{roughness:.6,metalness:.3}),0,.4,0)),n.add(M(.3,.3,.02,v("#222"),-.25,.5,.31));let t=new x(new Ot(.04,10,8),tf("#5AE05A",2.5));t.position.set(.3,.62,.31),n.add(t);for(let e=0;e<5;e++)n.add(M(.02,.4,.02,v("#2A3A2A"),.05+e*.06,.4,.31));return n.userData.led=t,n}function LE(){let n=new it;n.add(M(.36,.5,.08,v("#3A3C3A",{metalness:.5}),0,0,0));let t=new it;t.position.set(0,0,.06),n.add(t);let e=M(.05,.4,.05,v("#9A9A9A",{metalness:.8,roughness:.3}),0,.2,0);t.add(e);let i=new x(new Ot(.07,14,10),v("#D8251A",{roughness:.3}));return i.position.y=.42,t.add(i),t.rotation.x=-.5,n.userData.piv=t,n.userData.knob=i,n}function ef(){let n=new it;n.add(M(8,2.4,2.5,v("#F2B830",{roughness:.5}),0,1.6,0)),n.add(M(8.02,.25,2.52,v("#2A2A2A"),0,.9,0));for(let e=0;e<7;e++)for(let i of[-1,1])n.add(M(.85,.7,.02,v("#9AC8E8",{metalness:.4,roughness:.15}),-3.3+e*1.05,2.1,i*1.26));for(let e of[-2.6,2.6])for(let i of[-1,1]){let s=new x(new Bt(.45,.45,.3,16),v("#1A1A1A"));s.rotation.x=Math.PI/2,s.position.set(e,.45,i*1.2),n.add(s)}let t=Lt("#FFF2C0",.5,.9);return t.position.set(4.02,1.1,.8),n.add(t),n}function nf(n,t,e={}){let i=ge(n,{bg:"#3A4A2A",fg:"#F4E8C8",size:90,w:1100,h:260,...e});return Rt(i,t,t*(e.h||260)/(e.w||1100))}tt.bunker=(n,t)=>{let e=!!t.dark,i=!!t.open;n.background=new K("#0E0F10"),n.fog=new dt(e?"#050608":"#2A2A28",e?.08:.045);let s=ls(12,.2,10,0,-.1,-.5,"#6E6C66",2.5);n.add(s),n.add(ls(12,4,.3,0,2,-3.55,"#8C8A84")),n.add(ls(.3,4,10,-4.2,2,-.5,"#84827C")),n.add(ls(.3,4,10,4.2,2,-.5,"#84827C")),n.add(ls(12,.3,10,0,3.6,-.5,"#7A7872"));for(let w of[-2.4,0,2.4])n.add(M(.25,.3,10,v("#6A6862"),w,3.35,-.5));let o=new it;o.add(M(2,.2,.3,v("#5A5E5A",{metalness:.6,roughness:.4}),0,2.5,0),M(.2,2.6,.3,v("#5A5E5A",{metalness:.6,roughness:.4}),-.95,1.25,0),M(.2,2.6,.3,v("#5A5E5A",{metalness:.6,roughness:.4}),.95,1.25,0)),o.position.set(0,0,-3.36),n.add(o);let r=new it;r.position.set(-.85,0,-3.3),n.add(r);let a=v("#6E7670",{metalness:.7,roughness:.35}),l=M(1.7,2.4,.16,a,.85,1.2,0);r.add(l);for(let w of[.5,1.9])r.add(M(1.6,.08,.04,v("#5A605C",{metalness:.7}),.85,w,.1));let c=new x(new Be(.26,.035,8,28),v("#B8241A",{metalness:.4,roughness:.4}));c.position.set(.85,1.25,.14),r.add(c);for(let w=0;w<3;w++){let P=M(.5,.03,.03,v("#B8241A"),.85,1.25,.14);P.rotation.z=w*Math.PI/3,r.add(P)}r.rotation.y=i?-1.45:0,n.userData.door=r,n.userData.wheel=c;let h=LE();h.position.set(1.55,1.45,-3.36),n.add(h),n.userData.lever=h.userData.piv,n.userData.leverKnob=h.userData.knob;let d=Rt(ge(["\xA1NO TOCAR!"],{bg:"#F2C14E",fg:"#2A2A34",size:80,w:500,h:130}),.5,.13);d.position.set(1.55,1.82,-3.38),n.add(d);let f=w=>{let P=new it,b=v("#4A5450",{metalness:.6,roughness:.4});for(let S of[-.45,.45])for(let D of[-1,1])P.add(M(.06,2.3,.06,b,S,1.15,D));for(let S of[.45,1.6])P.add(M(.96,.06,2.1,b,0,S,0)),P.add(M(.86,.14,1.96,v("#7A8A6A",{roughness:1}),0,S+.1,0)),P.add(M(.5,.1,.3,v("#D8D2C0"),0,S+.21,-.8));return P.position.set(w,0,-1.1),P};n.add(f(-3.3)),n.add(f(3.3));let u=new it;for(let w of[.9,1.5])u.add(M(1.4,.05,.35,v("#5A4A3A"),0,w,0));for(let w of[-.7,.7])u.add(M(.05,1.6,.35,v("#5A4A3A"),w,.8,0));u.position.set(-2,0,-3.2),n.add(u);let g=[];for(let w=0;w<6;w++){let P=HE();P.position.set(-2.5+w%3*.26,w<3?.93:1.53,-3.2),u.parent.add(P),g.push(P)}n.userData.cans=g;let E=xE();E.position.set(2.6,0,-3),n.add(E),n.userData.gen=E.userData.led;let m=new it;m.add(M(.06,.7,.9,v("#3A3C3A",{metalness:.5}),0,0,0));for(let w=0;w<6;w++)m.add(M(.08,.04,.8,v("#5A5C5A",{metalness:.6}),.02,-.28+w*.11,0));if(m.position.set(-4.02,2.75,-1.1),n.add(m),t.mesa!==!1){n.add(M(1.4,.06,.8,v("#5A4632"),0,.75,.3));for(let w of[-.6,.6])for(let P of[-.32,.32])n.add(M(.05,.75,.05,v("#3A2E22"),w,.375,.3+P))}if(t.museo){let w=nf(["MUSEO DE LA GUERRA FR\xCDA"],2.4,{size:80});w.position.set(-2,2.6,-3.38),n.add(w)}let p=Rt(ut(360,480,w=>{w.fillStyle="#E8D8A0",w.fillRect(0,0,360,480),w.fillStyle="#7A2A1A",w.font="900 46px Fraunces",w.textAlign="center",w.fillText("REFUGIO",180,70),w.fillStyle="#3A3A2A",w.fillRect(80,140,200,140),w.fillStyle="#E8D8A0",w.beginPath(),w.moveTo(60,150),w.lineTo(180,90),w.lineTo(300,150),w.fill(),w.fillStyle="#7A2A1A",w.font="700 30px Inter",w.fillText("1962",180,340)}),.5,.66);p.position.set(2.6,2.3,-3.38),n.add(p);let T=[];for(let w of[-1.6,1.6]){let P=new x(new Ot(.09,12,10),tf("#FFD089",e?0:2.2));P.position.set(w,3.1,-.6),n.add(P),T.push(P),n.add(M(.22,.02,.22,v("#333"),w,3.2,-.6,!1))}let A=[];if(!e)for(let w of[-1.6,1.6]){let P=new It("#FFC27A",11,10,1.4);P.position.set(w,2.9,-.4),P.castShadow=w<0,n.add(P),A.push(P)}let y=new ct(e?"#3A4A6A":"#E8DCC8",e?"#0A0A0E":"#3A3430",e?.12:.55);if(n.add(y),n.userData.lights=A,n.userData.bulbs=T,n.userData.hemi=y,i){let w=ne(1.7,2.4,"#FFF4D8",3.2);w.position.set(0,1.2,-3.5),n.add(w);let P=yi(2.2,8,"#FFE8B8",.3);P.position.set(0,1.4,-.6),P.rotation.set(-1.25,0,0),n.add(P);let b=new an("#FFF0D0",60,14,.6,.6,1.2);b.position.set(0,2.2,-3.6),b.target.position.set(0,0,1.5),b.castShadow=!0,n.add(b,b.target),n.userData.sunObjs=[w,P,b]}let C=mt(5),F=[];for(let w=0;w<26;w++){let P=Lt("#FFE8C0",.04,e?.2:.5);P.position.set((C()-.5)*6,.5+C()*2.6,-3+C()*4),n.add(P),F.push(P)}n.userData.dust=F};tt.bosqueBunker=(n,t)=>{let e=!!t.storm;n.fog=new dt(e?"#1A1E28":"#C8D0B8",e?.045:.022),Xt(n,-100,500,200,e?[[0,"#05070C"],[.6,"#1A2030"],[1,"#2A3040"]]:[[0,"#8AA8C0"],[.7,"#C8D4C8"],[1,"#E8E4C8"]]),Ra(n,e?"#2A3A24":"#6E8A48");let i=mt(14);for(let a=0;a<30;a++){let l=(i()-.5)*34,c=-3-i()*24;Math.abs(l)<4&&c>-9||de(n,l,c,1.2+i()*.8,e?["#1E2E1E","#24381F","#2E4628","#3A4A2A"]:["#3E5F3A","#4F7A44","#6E9A50","#A9B65A"],a)}let s=new x(new Ot(3.2,24,12,0,Math.PI*2,0,Math.PI/2),v(e?"#3A4A30":"#6E8A50",{roughness:1}));s.scale.set(1.3,.7,1),s.position.set(0,0,-6.5),n.add(s),n.add(ls(3.2,2.6,.8,0,1.3,-4,"#8C8A84")),n.add(M(1.5,2,.1,v("#5E6660",{metalness:.6,roughness:.4}),0,1,-3.56));let o=nf(["MUSEO DE LA GUERRA FR\xCDA"],3,{size:84});o.position.set(0,2.95,-3.55),n.add(o);let r=ef();if(r.position.set(t.busX??6.5,0,-1.4),r.rotation.y=Math.PI,n.add(r),n.userData.bus=r,e){n.add(new ct("#6A7A9A","#1A1E1A",.75));let a=new ct("#DDE6FF","#5A6070",0);n.add(a),n.userData.flash=a;let l=Ct("#7A8AB8",.5,[-8,14,8],14,60);n.add(l);let c=[],h=new Gt({color:"#AFC4E8",transparent:!0,opacity:.45});for(let d=0;d<260;d++){let f=new x(new tn(.012,.45,.012),h);f.userData.p=[(i()-.5)*16,i()*8,4-i()*14,i()],n.add(f),c.push(f)}n.userData.rain=d=>c.forEach(f=>{let[u,g,E,m]=f.userData.p;f.position.set(u+(d*1.2+m)%1*-.3,7-(g+d*14)%8,E),f.rotation.z=.12})}else n.add(new ct("#E9EEFF","#5A6A4A",.95)),n.add(Ct("#FFD29A",2.6,[-12,16,10],16,70))};tt.puente=(n,t)=>{let e=!!t.normal;n.fog=new dt("#C8D8E0",e?.02:.012),Xt(n,-200,700,260,[[0,"#5F96C8"],[.6,"#BFD4E0"],[1,"#EEF0E4"]]),n.add(new ct("#E9EEFF","#5A6A4A",1)),n.add(Ct("#FFE2B0",2.6,[-10,18,12],16,80));let i=mt(21),s=["#2E4F2C","#3B6636","#55813F","#A9B65A"];if(e){Ra(n,"#6E8A48");let l=new x(new et(3.4,60),v("#5A8AB0",{roughness:.15,metalness:.3}));l.rotation.x=-Math.PI/2,l.position.set(0,.02,-10),n.add(l),n.add(M(1.4,.14,5,v("#8E6242"),0,.35,0));for(let c of[-1,1]){n.add(M(.08,.5,5,v("#6A4630"),c*.66,.65,0));for(let h=0;h<5;h++)n.add(M(.1,.6,.1,v("#6A4630"),c*.66,.3,-2+h))}for(let c=0;c<16;c++)de(n,(i()<.5?-1:1)*(4+i()*10),-2-i()*20,1.2+i()*.6,s,c);n.userData.y=.42;return}for(let l of[-1,1]){let c=ls(20,40,30,l*16,-20,-6,"#8A7A62",6);n.add(c),Ra(n,"#6E8A48",20,30).position.set(l*16,.01,-6);for(let d=0;d<8;d++)de(n,l*(8+i()*10),-4-i()*18,1.2+i()*.6,s,d+(l>0?9:0))}let o=new x(new et(14,200),new pt({color:"#4A8AB0",roughness:.2,metalness:.3,emissive:"#1A3A50",emissiveIntensity:.3}));o.rotation.x=-Math.PI/2,o.position.set(0,-38,-40),n.add(o);for(let l=0;l<8;l++){let c=new x(new wn(1.5+i()*2),v("#7A6A52"));c.position.set((i()-.5)*10,-38,-10-i()*60),n.add(c)}let r=l=>-.55*(1-(l/6)**2);n.userData.sag=r;let a=v("#9A7448",{roughness:.9});for(let l=0;l<=40;l++){let c=-6+l*.3,h=M(.22,.05,1.1,a,c,r(c),0);h.rotation.z=Math.atan(.55*2*c/36),n.add(h)}for(let l of[-1,1]){let c=[];for(let d=0;d<=24;d++){let f=-6+d*.5;c.push(new H(f,r(f)+1,l*.55))}let h=new x(new Li(new mi(c),60,.025,6),v("#C8B088"));n.add(h);for(let d=0;d<=24;d+=2){let f=-6+d*.5;n.add(M(.015,1,.015,v("#C8B088"),f,r(f)+.5,l*.55))}for(let d of[-6.1,6.1])n.add(M(.18,1.6,.18,v("#6A4630"),d,.8,l*.55))}n.userData.y=0};tt.marte=(n,t)=>{n.background=new K("#10141A"),n.fog=new dt("#1A2028",.05);let e=new x(new Bt(2.4,2.4,30,28,1,!0),new pt({color:"#C8CCD0",side:Qe,roughness:.6,metalness:.2}));e.rotation.x=Math.PI/2,e.position.set(0,1.9,-10),n.add(e),n.add(M(3.6,.1,30,v("#6A707A",{metalness:.4}),0,0,-10));for(let o=0;o<10;o++){let r=new x(new Be(2.38,.05,6,28),v("#8A9098",{metalness:.6}));r.position.set(0,1.9,2-o*3),n.add(r);let a=ne(1,.2,"#DDEEFF",1.6);a.rotation.x=Math.PI/2,a.position.set(0,4.2,1-o*3),n.add(a)}for(let o of[-1,1])for(let r=0;r<4;r++){n.add(M(.6,.5,1.8,v("#7A8A9A"),o*1.5,.45,-1-r*3)),n.add(M(.05,.6,.5,v("#2A3A4A"),o*1.75,1.6,-r*3));let a=ne(.5,.32,["#7FD08A","#5AC8FF"][r%2],.6);a.rotation.y=-o*Math.PI/2,a.position.set(o*1.72,1.6,-r*3),n.add(a)}let i=Rt(ge(["MARS-500 \xB7 MOSC\xDA"],{bg:"#2A3A6A",fg:"#FFFFFF",size:80,w:900,h:150}),2,.33);i.position.set(0,3,-6),n.add(i),n.add(new ct("#E8F0FF","#4A505A",.9));let s=new It("#E8F0FF",12,12,1.4);s.position.set(0,3,0),n.add(s)};tt.biosfera=(n,t)=>{n.fog=new dt("#F2D8B0",.012),Xt(n,-200,700,260,[[0,"#5F96C8"],[.6,"#F0C890"],[1,"#FFE2B8"]]),Ra(n,"#D8B07A");let e=mt(31);for(let l=0;l<8;l++){let c=new x(new Pe(8+e()*8,6+e()*6,6),v("#C88A5A",{roughness:1}));c.position.set(-60+l*18,0,-70-e()*30),n.add(c)}for(let l=0;l<9;l++){let c=new it;c.add(M(.3,1.6+e(),.3,v("#4A8A4A"),0,.8,0)),c.position.set((e()-.5)*20,0,1-e()*6),Math.abs(c.position.x)>3&&n.add(c)}let i=new pt({color:"#CFE8F0",transparent:!0,opacity:.32,roughness:.05,metalness:.5,side:he}),s=new Gt({color:"#F4F4F0",wireframe:!0}),o=(l,c,h)=>{let d=new Pe(l,l*1.1,4,4);for(let f of[i,s]){let u=new x(d,f);u.rotation.y=Math.PI/4,u.position.set(c,l*.55,h),n.add(u)}};o(5,-3,-12),o(3.4,5,-10);let r=new Ot(3.6,20,10,0,Math.PI*2,0,Math.PI/2);for(let l of[i,s]){let c=new x(r,l);c.position.set(11,0,-14),n.add(c)}for(let l=0;l<10;l++)de(n,-6+e()*6,-10-e()*4,.7+e()*.5,["#2E5F2C","#3B7636","#55913F","#A9C65A"],50+l);let a=Rt(ge(["BIOSFERA 2 \xB7 ARIZONA"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:1e3,h:150}),2.4,.36);a.position.set(-1,4.6,-6),n.add(a),n.userData.tag=a,n.add(new ct("#FFF0DC","#B08A6A",1.05)),n.add(Ct("#FFD29A",3,[-14,16,10],20,70))};tt.noria=(n,t)=>{tt.parque(n,{dusk:!0});let e=new it,i=v("#E8E2D2",{metalness:.4,roughness:.4}),s=new x(new Be(5,.08,8,60),i);e.add(s);let o=s.clone();o.scale.setScalar(.7),e.add(o);for(let a=0;a<12;a++){let l=M(10,.06,.06,i,0,0,0);l.rotation.z=a*Math.PI/12,e.add(l)}let r=[];for(let a=0;a<12;a++){let l=a*Math.PI/6,c=new it;c.add(M(.7,.6,.6,v(["#E8667F","#F2C14E","#4A86C7","#36AEA2"][a%4]),0,-.35,0)),c.position.set(Math.cos(l)*5,Math.sin(l)*5,0),e.add(c),r.push(c);let h=Lt("#FFE2A8",.6,.8);h.position.set(Math.cos(l)*5,Math.sin(l)*5,.1),e.add(h)}e.position.set(2.5,6.2,-9),n.add(e);for(let a of[-1,1]){let l=M(.2,7.5,.2,i,2.5+a*1.8,3.2,-9);l.rotation.z=a*.25,n.add(l)}n.userData.wheel=e,n.userData.cabs=r};var qo=(n,t=1.6)=>new pt({color:n,emissive:n,emissiveIntensity:t}),Dn=(n="#A8ACB0")=>v(n,{metalness:.75,roughness:.32}),Fa=(n="#9EA2A6")=>{let t=ut(256,256,e=>{e.fillStyle=n,e.fillRect(0,0,256,256);let i=mt(7);for(let s=0;s<500;s++)e.fillStyle=`rgba(${i()<.5?"255,255,255":"0,0,0"},${i()*.06})`,e.fillRect(0,i()*256,256,1+i()*2)});return new pt({map:t,metalness:.7,roughness:.35})},sf=(n,t,e,i="#1A1C20",s="#FF5A3A",o=150)=>Rt(ge([n],{bg:i,fg:s,size:o,w:300,h:200}),t,e);function of(n=7){let t=document.createElement("canvas");t.width=256,t.height=160;let e=t.getContext("2d"),i=new On(t);i.colorSpace=Ne;let s=(r,a="")=>{e.fillStyle="#0C0D10",e.fillRect(0,0,256,160),e.fillStyle="#FF6A3A",e.font="700 110px 'IBM Plex Mono'",e.textAlign="center",e.fillText(String(r),150,122),a&&(e.font="700 70px Inter",e.fillText(a,50,110)),i.needsUpdate=!0};s(n);let o=new x(new et(.5,.31),new Gt({map:i,toneMapped:!1}));return o.userData.set=s,o}function BE(){let n=new it;n.add(M(.36,.9,.03,Dn("#8E9296"),0,0,0));let t=[];["12","11","10","9","8","7","6","5","4","3","2","1","0","\u25C0\u25B6"].forEach((r,a)=>{let l=new x(new Bt(.04,.04,.02,16),qo("#F4E8C8",.15));l.rotation.x=Math.PI/2;let c=a%2,h=Math.floor(a/2);l.position.set(-.07+c*.14,.3-h*.085,.025),n.add(l);let d=Rt(ge([r],{bg:"rgba(0,0,0,0)",fg:"#1A1A1A",size:120,w:200,h:160}),.055,.044);d.position.set(-.07+c*.14,.3-h*.085,.037),n.add(d),t.push(l)});let i=new x(new Bt(.05,.05,.025,16),qo("#F2C14E",.3));i.rotation.x=Math.PI/2,i.position.set(0,-.33,.025),n.add(i);let s=Rt(ge(["\u{1F514}"],{bg:"rgba(0,0,0,0)",fg:"#2A2A34",size:120,w:200,h:160}),.06,.048);s.position.set(0,-.33,.04),n.add(s);let o=new it;for(let r=0;r<5;r++)o.add(M(.16,.012,.01,v("#2A2A2A"),0,-.03*r,.02));return o.position.set(0,-.18,0),n.add(o),n.userData.btns=t,n.userData.alarm=i,n}tt.ascensor=(n,t)=>{n.background=new K("#08090C"),n.fog=new dt("#08090C",.03);let e=1.2,i=-1.6,s=2.8,o=Fa("#A4A8AC"),r=M(2.6,.1,2.4,v("#3A3634",{roughness:.8}),0,-.05,-.4);r.receiveShadow=!0,n.add(r);let a=new x(new et(2.4,2),new pt({map:(()=>{let F=ut(256,256,w=>{w.fillStyle="#4A4440",w.fillRect(0,0,256,256),w.strokeStyle="#3A3430",w.lineWidth=3;for(let P=0;P<256;P+=32)w.beginPath(),w.moveTo(P,0),w.lineTo(P,256),w.stroke(),w.beginPath(),w.moveTo(0,P),w.lineTo(256,P),w.stroke()});return F.wrapS=F.wrapT=we,F.repeat.set(3,3),F})(),roughness:.7}));a.rotation.x=-Math.PI/2,a.position.set(0,.005,-.6),a.receiveShadow=!0,n.add(a),n.add(M(.08,s,2.4,o,-e-.04,s/2,-.4)),n.add(M(.08,s,2.4,o,e+.04,s/2,-.4)),n.add(M(2.6,.08,2.4,v("#5A5E62",{metalness:.4,roughness:.5}),0,s+.04,-.4)),n.add(M(.65,s,.08,o,-e+.325-.02,s/2,i)),n.add(M(.65,s,.08,o,e-.325+.02,s/2,i)),n.add(M(1.2,s-2.2,.08,o,0,2.2+(s-2.2)/2,i));let l=Dn("#B4B8BC"),c=M(.56,2.2,.04,l,-.28,1.1,i+.03),h=M(.56,2.2,.04,l,.28,1.1,i+.03);n.add(c,h),n.add(M(.01,2.2,.045,v("#555"),0,1.1,i+.04));let d=M(1.1,2.2,.02,v("#050505"),0,1.1,i-.02);n.add(d),n.userData.doors=F=>{c.position.x=-.28-.55*F,h.position.x=.28+.55*F};let f=of(t.piso??7);f.position.set(0,2.5,i+.05),n.add(f),n.userData.display=f;let u=BE();u.position.set(.85,1.25,i+.05),n.add(u),n.userData.botonera=u;for(let F of[-1,1])n.add(M(.04,.04,1.8,Dn("#C8CCD0"),F*(e-.06),.95,-.5));let g=new x(new et(1.5,1.5),new pt({color:"#C8D4DC",metalness:.9,roughness:.08,emissive:"#22303A",emissiveIntensity:.35}));g.rotation.y=Math.PI/2,g.position.set(-e+.005,1.55,-.6),n.add(g),n.userData.mirror=g,n.add(M(.02,1.56,1.56,v("#6A6E72",{metalness:.6}),-e+.001,1.55,-.6));let E=Rt(ge(["M\xC1X. 6 PERSONAS \xB7 450 KG"],{bg:"#2A2C30",fg:"#D8DCE0",size:44,w:600,h:90}),.5,.075);E.position.set(.85,1.82,i+.05),n.add(E);let m=ne(1.6,.9,"#FFF6E8",1.6);m.rotation.x=Math.PI/2,m.position.set(0,s-.01,-.5),n.add(m);let p=new It("#FFF4E4",10,7,1.4);p.position.set(0,s-.3,-.3),p.castShadow=!0,n.add(p);let T=new x(new tn(.3,.06,.14),qo("#FFB040",0));T.position.set(-.7,s-.05,-1.3),n.add(T);let A=new It("#FFA840",0,6,1.4);A.position.set(-.6,s-.4,-1),n.add(A);let y=new ct("#E8ECF0","#3A3634",.5);n.add(y);let C=new It("#FFE8C8",0,8,1.6);C.position.set(0,1.8,2.4),n.add(C),n.userData.luz=(F,w=0)=>{let P=Math.max(0,Math.min(1,F))*(1-w);m.material.emissiveIntensity=1.6*P,p.intensity=10*P,T.material.emissiveIntensity=2.4*(1-P),A.intensity=9*(1-P),y.intensity=.14+.36*P,y.color.set(P>.5?"#E8ECF0":"#FFC890"),C.intensity=3.2*(1-P)},n.userData.luz(t.luz??1)};tt.rellano=(n,t)=>{let e=!!t.night;n.background=new K("#14120F"),n.fog=new dt("#2A2620",.035),n.add(ke(14,10,t.portal?"#D8D0C0":"#B8A890",t.portal?"#C8C0B0":"#A89880",8));let i=t.portal?"#E8E0D0":"#D8C8A8";n.add(M(6.38,3.4,.3,v(i),-3.81,1.7,-3.2)),n.add(M(6.38,3.4,.3,v(i),3.81,1.7,-3.2)),n.add(M(1.24,1.2,.3,v(i),0,2.8,-3.2)),n.add(M(.3,3.4,10,v(i),-5,1.7,0)),n.add(M(.3,3.4,10,v(i),5,1.7,0)),n.add(M(14,.2,10,v("#F0EAE0"),0,3.4,0));for(let E of[-1,1])n.add(M(6.3,.9,.02,v(t.portal?"#8A6A4A":"#9A7A5A"),E*3.85,.45,-3.04));n.add(M(1.5,.12,.1,Dn("#9EA2A6"),0,2.26,-3.02));for(let E of[-1,1])n.add(M(.12,2.3,.1,Dn("#9EA2A6"),E*.69,1.13,-3.02));let s=new it;s.add(M(1.3,.05,1.6,v("#4A4440"),0,0,-.8)),s.add(M(1.3,2.2,.05,Fa(),0,1.1,-1.6));for(let E of[-1,1])s.add(M(.05,2.2,1.6,Fa(),E*.65,1.1,-.8));let o=ne(1.1,1.2,"#FFF6E8",1.8);o.rotation.x=Math.PI/2,o.position.set(0,2.18,-.8),s.add(o),s.position.set(0,0,-3.05),n.add(s);let r=new It("#FFF4E4",0,5,1.4);r.position.set(0,1.8,-3.6),n.add(r);let a=Dn("#B4B8BC"),l=M(.62,2.2,.05,a,-.31,1.1,-3),c=M(.62,2.2,.05,a,.31,1.1,-3);n.add(l,c),n.userData.doors=E=>{l.position.x=-.31-.6*E,c.position.x=.31+.6*E,r.intensity=8*E},n.userData.doors(t.open||0);let h=of(t.piso??8);h.scale.setScalar(.8),h.position.set(0,2.55,-3.02),n.add(h),n.userData.display=h;let d=M(.1,.2,.03,Dn(),.95,1.2,-3.03);n.add(d);let f=new x(new Ot(.03,10,8),qo("#FFB040",1));f.position.set(.95,1.2,-3),n.add(f);let u=sf(String(t.piso??8),.45,.3,"#2A2A34","#F2C14E");if(u.position.set(1.5,2.2,-3.03),n.add(u),t.portal){let E=new it;for(let p=0;p<12;p++)E.add(M(.36,.26,.04,v("#8E6242"),-.6+p%4*.4,-Math.floor(p/4)*.3,0)),E.add(M(.2,.02,.02,v("#2A2A2A"),-.6+p%4*.4,-Math.floor(p/4)*.3+.05,.03));E.position.set(-3,1.9,-3.03),n.add(E),n.add(M(.04,2.6,2,v("#9FC8E8",{transparent:!0,opacity:.35,metalness:.3,roughness:.1}),4.84,1.3,.5));let m=Rt(ge(["PORTAL"],{bg:"#2A2A34",fg:"#F2C14E",size:80,w:400,h:120}),.8,.24);m.position.set(-3,2.6,-3.03),n.add(m)}else for(let[E,m]of[[-3.2,"A"],[3.2,"B"]]){n.add(M(1,2.2,.06,v("#6B4A33"),E,1.1,-3.02));let p=Rt(ge([String(t.piso??8)+"\xBA"+m],{bg:"#C8A858",fg:"#2A2A34",size:70,w:240,h:110}),.3,.14);p.position.set(E,1.85,-2.98),n.add(p);let T=new x(new Ot(.04,10,8),Dn("#D8B860"));T.position.set(E+.38,1.05,-2.96),n.add(T)}let g=[];for(let E of[-2.5,2.5]){let m=new x(new Ot(.16,14,10),qo("#FFE8C0",e?1.4:2));m.position.set(E,3.15,-1),n.add(m),g.push(m);let p=new It("#FFE0B0",e?6:9,9,1.4);p.position.set(E,2.9,-.8),p.castShadow=E<0,n.add(p)}n.add(new ct("#F4ECE0","#4A4034",e?.35:.6))};var Gi=3;tt.hueco=(n,t)=>{n.background=new K("#05060C"),n.fog=new dt("#0A0C18",.02),Xt(n,-120,500,260,[[0,"#04050C"],[.6,"#0E1230"],[1,"#2A2450"]]),Xe(n,1600,220,3),un(n,-60,300,50,["#0C0E1E","#12142A","#181A34"],!0,6);let e=13*Gi,i=v("#3A3A42",{roughness:.95});n.add(M(4.4,e+2,.3,i,0,e/2,-2.2));for(let g of[-1,1])n.add(M(.3,e+2,3.2,i,g*2.2,e/2,-.8));for(let g=0;g<=13;g++){let E=g*Gi;if(n.add(M(4.1,.14,.1,v("#6A6A74"),0,E-.07,-2.02)),g===0&&n.add(M(4.1,.25,3.2,v("#5A5A64"),0,-.12,-.8)),g<=12){let m=Rt(ge([g===0?"BAJO":"PISO "+g],{bg:"#F2C14E",fg:"#2A2A34",size:70,w:420,h:110}),.9,.24);m.position.set(-1.55,E+2.5,-2.03),n.add(m)}}for(let g of[-1,1])n.add(M(.08,e,.08,Dn("#7A7E84"),g*1.75,e/2,-1.6));let s=new it,o=Fa("#A4A8AC");s.add(M(2.6,.12,2.2,v("#3A3634"),0,0,0)),s.add(M(2.6,.1,2.2,v("#5A5E62",{metalness:.4}),0,2.85,0));for(let g of[-1,1])s.add(M(.08,2.8,2.2,o,g*1.3,1.4,0));s.add(M(2.6,2.8,.08,o,0,1.4,-1.1));let r=ne(1.6,1,"#FFF6E8",1.6);r.rotation.x=Math.PI/2,r.position.set(0,2.79,0),s.add(r);let a=new It("#FFF4E4",8,5,1.4);a.position.set(0,2.4,.3),s.add(a);let l=new It("#FFA840",0,5,1.4);l.position.set(0,2.4,.3),s.add(l),s.add(M(.4,.3,.4,v("#2A2A2E",{metalness:.6}),0,3.05,0));for(let g of[-1,1]){let E=M(.18,.3,.18,v("#C9361F",{metalness:.4}),g*1.6,.25,-.5);s.add(E)}s.position.set(0,0,-.6),n.add(s),n.userData.cab=s,n.userData.cabLuz=g=>{r.material.emissiveIntensity=1.6*g,a.intensity=8*g,l.intensity=7*(1-g)};let c=new x(new Bt(.6,.6,.3,24),Dn("#6A6E74"));c.rotation.x=Math.PI/2,c.position.set(.6,e+.3,-1.4),n.add(c);let h=[];for(let g=0;g<4;g++){let E=new x(new Bt(.018,.018,1,6),Dn("#2A2C30"));n.add(E),h.push([E,-.09+g*.06])}let d=M(.7,1.6,.3,v("#4A4C52",{metalness:.5}),1.25,0,-1.8);n.add(d);let f=new x(new Bt(.03,.03,1,6),Dn("#2A2C30"));n.add(f),n.userData.setCab=(g,E=0)=>{s.position.y=g;let m=g+3.2;h.forEach(([A,y])=>{let C=Math.max(.01,(e-m)*(1-E));A.scale.y=C,A.position.set(y,e-C/2,-.6)});let p=e-4-g*.9%(e-6);d.position.y=Math.max(1,e-2-g);let T=e-d.position.y-.8;f.scale.y=Math.max(.01,T),f.position.set(1.25,e-T/2,-1.8)},n.userData.setCab(t.y??7.5*Gi);for(let g=0;g<=12;g+=2){let E=new It("#8A9ACA",2.2,8,1.6);E.position.set(-1.5,g*Gi+2.2,.4),n.add(E)}n.add(new ct("#6A78A8","#101018",.5));let u=mt(12);for(let g=0;g<13;g++)for(let E of[-1,1])for(let m=0;m<2;m++){let p=u()<.55,T=ne(.8,1,p?"#FFD890":"#1A1C2A",p?1.2:.2);T.position.set(E*(3.2+m*1.6),g*Gi+1.6,-.6),n.add(T),n.add(M(1.4,Gi,.2,v("#2A2A34"),E*(3.2+m*1.6),g*Gi+Gi/2,-.75))}t.fuegos&&(n.userData.fuegos=!0)};tt.feria=(n,t)=>{n.background=new K("#2A2018"),n.fog=new dt("#6A5A44",.03),n.add(ke(40,30,"#8A7258","#7E6850",14));for(let l=-3;l<=3;l++){n.add(M(.25,12,.25,v("#4A4A4E",{metalness:.5}),l*4,6,-9));let c=new x(new Be(2,.1,6,24,Math.PI),v("#4A4A4E",{metalness:.5}));c.position.set(l*4+2,12,-9),n.add(c)}for(let l=0;l<8;l++){let c=ne(3.6,4,"#FFF0D0",.55);c.position.set(-14+l*4,7,-9.15),n.add(c)}let e=["#C9361F","#F4F0E4","#2A4A8A"];for(let l=0;l<9;l++)n.add(M(.6,.4,.02,v(e[l%3]),-8+l*2,9.5,-6));let i=v("#6A4A30",{roughness:.8});for(let l of[-1,1])n.add(M(.25,9,.25,i,l*1.4,4.5,-3));n.add(M(3.2,.3,.4,i,0,9,-3));for(let l=1;l<9;l+=1.5)for(let c of[-1,1]){let h=M(.08,2.1,.08,i,c*1.4,l,-3.2);h.rotation.z=c*.7,n.add(h)}let s=new x(new Bt(.4,.4,.15,18),v("#3A3A3E",{metalness:.6}));s.rotation.x=Math.PI/2,s.position.set(0,9.3,-3),n.add(s);let o=new it;o.add(M(2.4,.15,1.8,v("#8A6A44"),0,0,0));for(let l of[-1,1])o.add(M(.08,1,.08,i,l*1.1,.5,.8));o.add(M(2.3,.06,.06,i,0,1,.8));for(let l of[-1,1]){let c=M(.16,.2,.16,v("#3A3A3E",{metalness:.6}),l*1.3,.05,0);o.add(c)}o.position.set(0,5,-3),n.add(o),n.userData.plat=o;let r=new x(new Bt(.03,.03,1,6),v("#C8A870"));n.add(r),n.userData.rope=r,n.userData.setPlat=(l,c=0)=>{o.position.y=l;let h=(9.2-(l+.1))*(1-c);r.visible=h>.02,r.scale.y=Math.max(.01,h),r.position.set(0,9.2-h/2,-3)},n.userData.setPlat(t.y??5);let a=Rt(ge(["NUEVA YORK \xB7 1854"],{bg:"#3A2A1A",fg:"#F4E0B0",size:80,w:900,h:140}),4,.62);a.position.set(0,10.6,-8.8),n.add(a),n.add(new ct("#FFE8C8","#5A4A38",.9)),n.add(Ct("#FFD8A0",2.2,[-6,14,8],14,50))};var UE=n=>Math.max(0,Math.min(2.6,2.6-(n+3)/.32*.18));tt.escalera=(n,t)=>{n.background=new K("#1E1A16"),n.fog=new dt("#2A2620",.04),n.add(ke(14,10,"#C8B898","#B8A888",8)),n.add(M(16,7,.3,v("#E0D4BC"),0,3.5,-2.4));for(let r=0;r<15;r++){let a=M(.34,.18*(15-r),1.6,v("#B8A890",{roughness:.8}),-3+r*.32+.16,.09*(15-r),-1.3);a.receiveShadow=!0,n.add(a),n.add(M(.34,.03,1.62,v("#8A7A60"),-3+r*.32+.16,.18*(15-r)+.01,-1.3))}n.add(M(2.6,2.6,1.6,v("#B8A890"),-4.3,1.3,-1.3));let i=new x(new Bt(.03,.03,5.7,8),v("#5A3A22"));i.position.set(-.6,2.4,-.45),i.rotation.z=Math.atan2(2.7,4.8)+Math.PI/2,n.add(i);for(let r=0;r<14;r+=2)n.add(M(.025,.9,.025,v("#2A2A2E"),-2.9+r*.32,UE(-2.9+r*.32)+.45,-.5));let s=sf(String(t.piso??9),.5,.34,"#2A2A34","#F2C14E");s.position.set(-4.2,3.6,-2.23),n.add(s);let o=ne(1.1,1.4,t.night?"#2A3A6A":"#FFF4D8",t.night?.5:1.6);o.position.set(1.5,3.4,-2.23),n.add(o);for(let r of[-3.5,2]){let a=new It("#FFE0B0",8,9,1.4);a.position.set(r,4.4,.5),a.castShadow=r<0,n.add(a)}n.add(new ct("#F4ECE0","#4A4034",.6))};var Ca=(n,t,e=300,i=300,s=0)=>{let o=new x(new et(e,i),v(t,{roughness:1}));return o.rotation.x=-Math.PI/2,o.position.y=s,o.receiveShadow=!0,n.add(o),o},Ai=(n,t)=>{let e=n.userData.tick;n.userData.tick=e?(i,s,o)=>{e(i,s,o),t(i,s,o)}:t},Tn={},NE=(n="#3E7A38",t="#5EA048")=>Tn["hp"+n]||(Tn["hp"+n]=ut(512,160,e=>{e.clearRect(0,0,512,160),e.strokeStyle="#4A5A2A",e.lineWidth=6,e.beginPath(),e.moveTo(0,80),e.quadraticCurveTo(256,60,510,90),e.stroke();for(let i=0;i<34;i++){let s=i/34,o=10+s*490,r=80-Math.sin(s*Math.PI)*18+s*10,a=70*Math.sin(Math.PI*(.12+s*.88))+10;for(let l of[-1,1])e.fillStyle=(i+(l>0?1:0))%2?n:t,e.beginPath(),e.moveTo(o,r),e.quadraticCurveTo(o+12,r+l*a*.6,o+22,r+l*a),e.lineTo(o+14,r+l*a*.9),e.quadraticCurveTo(o+2,r+l*a*.5,o-4,r),e.fill()}})),OE=(n="#2E6A30")=>Tn["he"+n]||(Tn["he"+n]=ut(256,256,t=>{t.clearRect(0,0,256,256);for(let e=0;e<9;e++){t.save(),t.translate(128,252),t.rotate((e-4)*.26),t.fillStyle=e%2?n:"#4A8A3A";for(let i=0;i<14;i++)t.beginPath(),t.ellipse(0,-20-i*15,26-i*1.5,7,0,0,7),t.fill();t.restore()}})),zE=(n="#2F6E34")=>Tn["hg"+n]||(Tn["hg"+n]=ut(256,384,t=>{t.clearRect(0,0,256,384),t.fillStyle=n,t.beginPath(),t.moveTo(128,380),t.bezierCurveTo(-20,260,10,40,128,6),t.bezierCurveTo(246,40,276,260,128,380),t.fill(),t.strokeStyle="#5E9A4A",t.lineWidth=6,t.beginPath(),t.moveTo(128,380),t.lineTo(128,20),t.stroke(),t.lineWidth=3;for(let e=0;e<8;e++){let i=330-e*40;t.beginPath(),t.moveTo(128,i),t.lineTo(40,i-50),t.moveTo(128,i),t.lineTo(216,i-50),t.stroke()}})),GE=()=>Tn.esp||(Tn.esp=ut(1024,64,n=>{n.clearRect(0,0,1024,64);let t=mt(5);for(let e=0;e<160;e++)n.fillStyle=`rgba(255,255,255,${.4+t()*.5})`,n.beginPath(),n.ellipse(t()*1024,20+t()*28,10+t()*40,3+t()*6,0,0,7),n.fill()})),kE=()=>Tn.ll||(Tn.ll=ut(256,512,n=>{n.clearRect(0,0,256,512);let t=mt(9);n.strokeStyle="rgba(210,225,255,.55)",n.lineWidth=2;for(let e=0;e<90;e++){let i=t()*256,s=t()*512;n.beginPath(),n.moveTo(i,s),n.lineTo(i-6,s+40+t()*30),n.stroke()}})),VE=()=>Tn.cas||(Tn.cas=(()=>{let n=ut(128,512,t=>{t.fillStyle="#BFE6F2",t.fillRect(0,0,128,512);let e=mt(4);for(let i=0;i<70;i++)t.fillStyle=`rgba(255,255,255,${.3+e()*.6})`,t.fillRect(e()*128,e()*512,3+e()*8,30+e()*90)});return n.wrapS=n.wrapT=we,n})()),WE=n=>Tn["ar"+n]||(Tn["ar"+n]=(()=>{let t=ut(512,512,e=>{e.fillStyle=n,e.fillRect(0,0,512,512);let i=mt(3);for(let s=0;s<2600;s++)e.fillStyle=i()<.5?"rgba(255,255,255,.12)":"rgba(90,60,20,.10)",e.fillRect(i()*512,i()*512,2,2);for(let s=0;s<14;s++){e.strokeStyle="rgba(120,90,50,.10)",e.lineWidth=3,e.beginPath();let o=i()*512;e.moveTo(0,o);for(let r=0;r<=512;r+=32)e.lineTo(r,o+Math.sin(r*.03+s)*8);e.stroke()}});return t.wrapS=t.wrapT=we,t.repeat.set(30,30),t})());function XE(n=1,t="#5E8A2E"){let e=new x(new Ot(.13*n,16,12),v(t,{roughness:.6}));return e.scale.set(1,.9,1.1),e.castShadow=!0,e}function mh(n,t,e,i=6,s=.25,o=1,r={}){let a=new it,l=mt(o),c=10,h=l()*Math.PI*2,d=0,f=0,u=0,g=v(r.night?"#2A2018":"#7A5A3A",{roughness:1});for(let p=0;p<c;p++){let T=p/c,A=i/c,y=s*Math.pow(T,1.6)*i*.12,C=new x(new Bt(.13-T*.04,.16-T*.04,A*1.05,9),g);d+=Math.cos(h)*y*.5,u+=Math.sin(h)*y*.5,C.position.set(d,f+A/2,u),C.rotation.z=-Math.cos(h)*s*T*.9,C.rotation.x=Math.sin(h)*s*T*.9,C.castShadow=!0,a.add(C);let F=new x(new Be(.15-T*.04,.02,5,12),v("#5A4028"));F.rotation.x=Math.PI/2,F.position.set(d,f+A,u),a.add(F),f+=A}let E=new H(d,f,u),m=NE(r.night?"#16301C":"#3E7A38",r.night?"#1E3A22":"#5EA048");for(let p=0;p<9;p++){let T=p/9*Math.PI*2+l()*.3,A=2.6+l()*.8,y=new it;y.position.copy(E),y.rotation.y=T;let C=Rt(m,A,A*160/512,{shadow:!0});C.position.set(A/2,0,0),C.rotation.x=-Math.PI/2+(p%2?.25:-.25),y.add(C),y.rotation.z=-(.25+l()*.45),a.add(y)}for(let p=0;p<(r.cocos??4);p++){let T=XE(1.1);T.position.set(E.x+Math.cos(p*1.6)*.16,E.y-.15,E.z+Math.sin(p*1.6)*.16),a.add(T)}return a.position.set(t,0,e),n.add(a),a}function rf(n,t,e,i=1,s="#7A7268",o=1){let r=new x(new wn(i,0),v(s,{roughness:.95,flatShading:!0})),a=mt(o);return r.scale.set(1+a()*.5,.55+a()*.3,.9+a()*.4),r.rotation.set(a(),a()*3,a()*.3),r.position.set(t,i*.25,e),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function af(n,t,e,i=1,s){let o=Rt(OE(s),1.4*i,1.4*i,{shadow:!0});o.position.set(t,.7*i,e),n.add(o);let r=o.clone();return r.rotation.y=1.4,n.add(r),o}function qE(n,t,e,i,s=1,o=0,r){let a=Rt(zE(r),1*s,1.5*s,{shadow:!0});return a.position.set(t,e,i),a.rotation.z=o,n.add(a),a}function lf(n,t=26,e=[],i=4){let s=[],o=kE();for(let a=0;a<t;a++){let l=new x(new et(3,6),new Gt({map:o,transparent:!0,depthWrite:!1,opacity:.28,fog:!1}));l.renderOrder=7,n.add(l),s.push(l)}let r=new ct("#DDE6FF","#556",0);n.add(r),Ai(n,(a,l,c)=>{s.forEach((d,f)=>{let u=f*2.4,g=3+f%5*1.6;d.position.set(c.position.x+Math.cos(u)*g,c.position.y+1-(a*9+f*.7)%6,c.position.z-Math.abs(Math.sin(u))*g-1),d.quaternion.copy(c.quaternion)});let h=0;for(let d of e){let f=a-d;f>0&&f<.5&&(h=Math.max(h,f<.08?1:f<.16?.2:f<.24?.8:Math.max(0,1-(f-.24)*4)))}r.intensity=h*i,n.userData.flash=h})}var YE=(n,t,e,i=-4,s=!0)=>{let o=new x(new et(600,300,1,1),new pt({color:t,roughness:.12,metalness:.45,emissive:e?"#04102A":"#062A3A",emissiveIntensity:e?.5:.25}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,i-150),o.receiveShadow=!0,n.add(o);let r=new x(new et(600,3),new pt({color:e?"#2A4A5A":"#6FC8C8",roughness:.2,transparent:!0,opacity:.7}));if(r.rotation.x=-Math.PI/2,r.position.set(0,.035,i+.5),n.add(r),s){let a=[];for(let l=0;l<3;l++){let c=new x(new et(80,1.2),new Gt({map:GE(),transparent:!0,depthWrite:!1,opacity:e?.35:.8}));c.rotation.x=-Math.PI/2,n.add(c),a.push(c)}Ai(n,l=>a.forEach((c,h)=>{let d=(l*.16+h/3)%1;c.position.set(0,.05,i-6+d*7),c.material.opacity=(e?.35:.85)*Math.sin(d*Math.PI)}))}return o},js={amanecer:[[0,"#5A78B8"],[.55,"#F2B0A0"],[.8,"#FFD0A0"],[1,"#FFF0D0"]],dia:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]],tarde:[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]],tormenta:[[0,"#1A1E2A"],[.6,"#3A4252"],[1,"#5A6270"]],noche:[[0,"#02030C"],[.6,"#0A1030"],[1,"#1A2048"]]};tt.playa=(n,t={})=>{let e=t.mode||"dia",i=e==="noche",s=e==="tormenta";if(n.background=new K(js[e][0][1]),n.fog=new dt({amanecer:"#F6D2B8",dia:"#CFE8F2",tarde:"#E8A888",tormenta:"#3A4250",noche:"#0A1028"}[e],s?.028:i?.018:.008),Xt(n,-220,900,300,js[e]),i){Xe(n,4200,200,7);let h=Lt("#F4F0D8",6,.95);h.position.set(-24,26,-110),h.material.fog=!1,n.add(h)}if(e!=="tormenta"&&!i){let h=Lt(e==="dia"?"#FFFBE8":"#FFD8A0",e==="dia"?18:34,.9);h.position.set(e==="amanecer"?30:e==="tarde"?-40:20,e==="dia"?60:9,-200),h.material.fog=!1,n.add(h)}let o=Ca(n,"#E6CF9A");o.material.map=WE(i?"#4A4438":s?"#9A8A6A":"#E6CF9A"),o.material.color.set("#FFFFFF"),o.position.z=140,o.geometry=new et(400,290),YE(n,i?"#0A1A3A":s?"#2A3E4A":e==="tarde"?"#3A6A8A":"#1E8AA8",i,-4);let r=new x(new Ot(12,16,8,0,Math.PI*2,0,Math.PI/2),v(i?"#0E1A16":"#3E6A44",{roughness:1}));r.scale.y=.25,r.position.set(60,0,-140),n.add(r);let a=t.flip?-1:1,l=mt(t.seed||21);for(let[h,d,f,u]of[[-3.4,-2.6,6.2,.5],[-5.2,-1.2,5.4,.35],[-8,-2.5,7,.3],[3.9,-2.2,6.6,.45],[6.4,-3,5.8,.3],[9,1,7.2,.4],[-10,2,6,.5],[-14,-2,6.5,.3],[13,-2,6.8,.35]])mh(n,h*a,d,f,u,h*7|0,{night:i});for(let h=0;h<9;h++)rf(n,a*(6+l()*10)*(h%2?1:-1),3+l()*6,.3+l()*.6,i?"#3A3A44":"#8A8278",h);for(let h=0;h<10;h++)af(n,a*((h%2?1:-1)*(8+l()*8)),4+l()*6,.9+l()*.5,i?"#143018":void 0);let c={amanecer:2.4,dia:3.2,tarde:2.4,tormenta:.7,noche:.35}[e];n.add(new ct(i?"#5A6AB8":s?"#8A94A8":"#EAF4FF",i?"#141420":"#B8986A",i?.5:s?.7:1)),n.add(Ct({amanecer:"#FFC8A0",dia:"#FFF0D0",tarde:"#FFA870",tormenta:"#BFC8D8",noche:"#8A9AE8"}[e],c,e==="tarde"?[-14,8,-8]:e==="amanecer"?[14,9,-6]:[-8,18,8],16,80)),s&&(lf(n,26,t.flashes||[],4),Ai(n,h=>{n.children.forEach(d=>{d.userData.palm&&(d.rotation.z=Math.sin(h*3+d.position.x)*.06)})}))};tt.selva=(n,t={})=>{let e=!!t.night,i=!!t.dark;n.background=new K(e?"#04080A":"#2A4A32"),n.fog=new dt(e?"#06100C":i?"#2A3A2E":"#5A7A58",e?.05:.035);let s=Ca(n,e?"#141E14":"#3A4A2A"),o=mt(t.seed||41),r=e?["#0A160E","#0E1C12","#122416","#16301C"]:["#1E3E22","#2A5A2C","#3A7A38","#7AA84A"];for(let l=0;l<40;l++){let c=(o()-.5)*30,h=-3-o()*22;de(n,c,h,1.2+o()*1.1,r,l)}for(let[l,c]of[[-4.5,-1.5],[4.8,-2],[-6.5,1],[6.8,.5]])de(n,l,c,1.6,r,l*5|0);for(let l=0;l<4;l++)mh(n,(l%2?1:-1)*(5+o()*4),-5-o()*6,5.5+o()*2,.2,l+9,{night:e,cocos:2});for(let l=0;l<26;l++)af(n,(l%2?1:-1)*(1.8+o()*6),-1.2-o()*8,.7+o()*.7,e?"#0E2412":["#2E6A30","#3A7A34","#25582A"][l%3]);for(let l=0;l<10;l++){let c=.8+o()*.9;qE(n,(l%2?1:-1)*(2.6+o()*2.4),c*.6,1.2+o()*2.2,c,(l%2?-1:1)*(.2+o()*.5),e?"#0E2412":void 0)}let a=ut(64,512,l=>{l.clearRect(0,0,64,512),l.strokeStyle=e?"#0E1C12":"#3A5A2A",l.lineWidth=7,l.beginPath(),l.moveTo(32,0);for(let c=0;c<512;c+=16)l.lineTo(32+Math.sin(c*.04)*14,c);l.stroke(),l.fillStyle=e?"#132A18":"#4A8A3A";for(let c=30;c<512;c+=40)l.beginPath(),l.ellipse(32+Math.sin(c*.04)*14+10,c,12,6,.6,0,7),l.fill()});for(let l=0;l<12;l++){let c=Rt(a,.3,4+o()*3);c.position.set((o()-.5)*10,4.5,-1-o()*7),n.add(c)}if(!e)for(let l=0;l<6;l++){let c=yi(1.4,14,"#FFF0C0",.16);c.position.set(-5+l*2.2,4.5,-4-l%3*2),c.rotation.set(0,0,.35),n.add(c)}if(e)Xe(n,600,200,3);else{let l=[];for(let c=0;c<18;c++){let h=Lt("#F4F8C0",.06,.7);n.add(h),l.push(h)}Ai(n,c=>l.forEach((h,d)=>h.position.set(Math.sin(c*.6+d)*3+(d-9)*.4,1+Math.sin(c*.9+d*2)*.6+d%4*.4,-1-d%5)))}n.add(new ct(e?"#3A4A6A":"#D8F0C8",e?"#0A0A10":"#2A3A20",e?.35:.9)),n.add(Ct(e?"#8A9AE8":"#FFE8B0",e?.3:2.2,[-6,16,4],14,50))};tt.poza=(n,t={})=>{tt.selva(n,{seed:52,...t});let e=v("#5A5A50",{roughness:.9,flatShading:!0}),i=new x(new wn(3.2,1),e);i.scale.set(1.6,1.3,.8),i.position.set(0,1.6,-5.2),i.castShadow=i.receiveShadow=!0,n.add(i);let s=VE(),o=new x(new et(.9,3.8),new pt({map:s,transparent:!0,opacity:.9,roughness:.2,emissive:"#6AA8C0",emissiveIntensity:.35}));o.position.set(0,1.9,-2.6),n.add(o);let r=new x(new Ge(1,40),new pt({color:"#2E7A8A",roughness:.05,metalness:.4,emissive:"#0A3A44",emissiveIntensity:.4}));r.rotation.x=-Math.PI/2,r.scale.set(2.4,1.3,1),r.position.set(0,.03,-1.6),n.add(r);for(let l=0;l<9;l++)rf(n,Math.cos(l/9*Math.PI*2)*2.6,-1.6+Math.sin(l/9*Math.PI*2)*1.5,.3+l%3*.12,"#6A6A60",l+3);let a=[];for(let l=0;l<10;l++){let c=Lt("#FFFFFF",.35,.5);n.add(c),a.push(c)}Ai(n,l=>{s.offset.y=-l*1.2,a.forEach((c,h)=>{let d=(l*.8+h/10)%1;c.position.set((h-5)*.12,.1+d*.5,-2.4+d*.2),c.material.opacity=(1-d)*.55})})};tt.barco=(n,t={})=>{let e=!!t.storm;if(n.background=new K(e?"#1A1E2A":"#7AB8E8"),n.fog=new dt(e?"#2A3240":"#BFE0F0",e?.03:.01),Xt(n,-220,900,300,e?js.tormenta:js.dia),!e){let E=Lt("#FFFBE8",18,.9);E.position.set(30,50,-200),E.material.fog=!1,n.add(E)}let i=new x(new et(800,800,60,60),new pt({color:e?"#1E2E3A":"#1E8AA8",roughness:.15,metalness:.4,flatShading:!0}));i.rotation.x=-Math.PI/2,i.position.y=-1.6,n.add(i);let s=i.geometry.attributes.position,o=s.array.slice(),r=new it;n.add(r);let a=v("#B08A5A",{roughness:.8}),l=M(9,.2,7,a,0,-.1,-.5);l.receiveShadow=!0,r.add(l);for(let E=0;E<18;E++)r.add(M(.02,.01,7,v("#7A5A3A"),-4.4+E*.5,.005,-.5,!1));let c=M(9.2,1.4,7.2,v("#F4F0E8",{roughness:.5}),0,-.9,-.5);r.add(c),r.add(M(9.25,.2,7.25,v("#2E6AA8"),0,-.5,-.5));for(let E of[2.9]){for(let m=0;m<19;m++)r.add(M(.04,.9,.04,v("#E8ECF0",{metalness:.6,roughness:.3}),-4.5+m*.5,.45,E));r.add(M(9,.06,.06,v("#E8ECF0",{metalness:.6,roughness:.3}),0,.92,E)),r.add(M(9,.04,.04,v("#E8ECF0",{metalness:.6}),0,.5,E))}let h=M(4,2.4,2.6,v("#F4F0E8",{roughness:.5}),-1.5,1.2,-3.2);r.add(h);for(let E=0;E<4;E++)r.add(M(.7,.5,.02,v("#3A5A7A",{metalness:.5,roughness:.1}),-3+E*1,1.6,-1.89));let d=Rt(ut(800,140,E=>{E.fillStyle="#2E6AA8",E.fillRect(0,0,800,140),E.fillStyle="#FFF",E.font="900 84px Fraunces",E.textAlign="center",E.fillText("ESTRELLA DEL MAR",400,104)}),2.6,.45);d.position.set(-1.5,2.15,-1.88),r.add(d);let f=M(.12,6,.12,v("#E8ECF0",{metalness:.5}),2.4,3,-3);r.add(f);for(let E=0;E<6;E++){let m=M(.5,.3,.02,v(["#E8462A","#F2C14E","#2E6AD8","#5AB04A","#E8667F","#FFF"][E]),2.4+(E-2.5)*.7,5-Math.abs(E-2.5)*.5,-3,!1);r.add(m)}let u=v("#F2742A",{roughness:.5});for(let E=0;E<3;E++){let m=new x(new Be(.32,.1,10,22),u);m.position.set(3.6,.9,-1.89+.01),r.add(m),m.position.x=3.6-E*.02,m.visible=E===0}n.add(new ct(e?"#8A94A8":"#EAF4FF",e?"#2A2A30":"#6A8AA0",e?.7:1)),n.add(Ct(e?"#BFC8D8":"#FFF0D0",e?.9:3,[-8,18,10],12,60));let g=e?.9:.15;Ai(n,E=>{for(let p=0;p<s.count;p++){let T=o[p*3],A=o[p*3+1];s.array[p*3+2]=Math.sin(T*.08+E*(e?2.2:1))*g+Math.cos(A*.11+E*1.3)*g*.7}s.needsUpdate=!0,i.geometry.computeVertexNormals();let m=e?Math.sin(E*1.7)*.07:Math.sin(E*.8)*.01;n.userData.roll=m,r.rotation.z=m,r.position.y=e?Math.sin(E*1.3)*.15:0}),e&&lf(n,26,t.flashes||[],4)};tt.puente=(n,t={})=>{let e=t.tipo!=="bajo";n.background=new K("#8AB8D8"),n.fog=new dt("#C8DCE4",e?.02:.025),Xt(n,-200,700,260,js.dia);let i=mt(61),s=["#1E3A2A","#2A4E32","#3A6A3E","#6E9A50"];if(e){let o=v("#8A8272",{roughness:.95,flatShading:!0}),r=v("#5E7A42",{roughness:1});n.add(M(5.2,1,22,o,0,-.5,12)),n.add(M(5.2,.02,22,r,0,.01,12));for(let g of[-1,1]){let E=M(20,60,60,o,g*12.5,-30,-10);E.receiveShadow=!0,n.add(E);let m=M(20,.04,60,r,g*12.5,.01,-10);m.receiveShadow=!0,n.add(m);for(let p=0;p<14;p++)de(n,g*(5+i()*12),-1-i()*30,1.4+i()*.8,s,p)}let a=new x(new et(5,200),new pt({color:"#4A9AA8",roughness:.1,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,-45,-40),n.add(a);let l=Ca(n,"#3A4A3A",30,300,-45.2);l.position.z=-40;for(let g=0;g<20;g++)de(n,(i()-.5)*4-0,-10-g*5,1.5,s,g+40).position.y=-45;let c=v("#8A6A44",{roughness:.9}),h=v("#3A3A40",{metalness:.6,roughness:.4}),d=40,f=5,u=[];for(let g=0;g<d;g++){let E=g/(d-1),m=1-E*30,p=-Math.sin(E*Math.PI)*1.6,T=M(1.5,.05,.22,c,0,p,m);T.castShadow=!0,n.add(T),u.push(T);for(let A of[-1,1]){let y=M(.02,1,.02,h,A*.78,p+.5,m,!1);n.add(y)}}for(let g of[-1,1])for(let E of[1,.5]){let m=[];for(let T=0;T<=40;T++){let A=T/40;m.push(new H(g*.78,-Math.sin(A*Math.PI)*1.6+E,1-A*30))}let p=new x(new Li(new mi(m),60,.025,6),h);n.add(p)}Ai(n,g=>u.forEach((E,m)=>{E.rotation.z=Math.sin(g*2+m*.2)*.04*Math.sin(m/(d-1)*Math.PI)}))}else{Ca(n,"#6E9A48");let o=new x(new et(3,200),new pt({color:"#4A8AB0",roughness:.1,metalness:.3}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.PI/2,o.position.set(0,.02,-3),n.add(o);let r=v("#9A9A94",{roughness:.8});n.add(M(2.2,.4,6,r,0,.3,-3));for(let a of[-1,1])n.add(M(.12,.9,6,r,a*1.05,.9,-3));for(let a=0;a<16;a++)de(n,(i()-.5)*30,-8-i()*14,1.3+i()*.6,s,a)}n.add(new ct("#EAF4FF","#5A6A4A",1)),n.add(Ct("#FFF0D0",2.8,[-8,18,8],16,80))};tt.ata=(n,t={})=>{n.background=new K("#6FA8D8"),n.fog=new dt("#CFE4EE",.006),Xt(n,-260,1e3,320,js.dia);let e=new x(new et(900,900,50,50),new pt({color:"#1E7AA0",roughness:.15,metalness:.4,flatShading:!0}));e.rotation.x=-Math.PI/2,n.add(e);let i=e.geometry.attributes.position,s=i.array.slice(),o=new it,r=v("#5A5048",{roughness:.95,flatShading:!0}),a=new x(new Bt(22,30,30,14,3),r);a.position.y=8,o.add(a);let l=new x(new Ot(24,18,10,0,Math.PI*2,0,Math.PI/2),v("#4E7A3E",{roughness:1,flatShading:!0}));l.scale.y=.45,l.position.y=23,o.add(l);let c=mt(5);for(let h=0;h<9;h++){let d=Rt(ut(256,128,u=>{u.clearRect(0,0,256,128),u.fillStyle="rgba(40,24,14,.85)",u.beginPath(),u.ellipse(128,64,120,50,0,0,7),u.fill()}),6+c()*4,3),f=-.9+h*.22;d.position.set(Math.sin(f)*23.6,14+c()*10,Math.cos(f)*23.6),d.rotation.y=f,o.add(d)}for(let h=0;h<16;h++){let d=c()*6.28,f=c()*18;mh(o,Math.cos(d)*f,Math.sin(d)*f,7+c()*3,.3,h,{cocos:0}).position.y=26}if(t.humo){let h=[];for(let d=0;d<8;d++){let f=Lt("#D8D2C8",6,.35);o.add(f),h.push(f)}Ai(n,d=>h.forEach((f,u)=>{let g=(d*.12+u/8)%1;f.position.set(-6+g*5,28+g*16,8),f.scale.setScalar(5+g*10),f.material.opacity=Math.sin(g*Math.PI)*.45}))}o.position.set(t.x??0,-2,t.z??-110),n.add(o),n.add(new ct("#EAF4FF","#6A8AA0",1)),n.add(Ct("#FFF0D0",3,[-30,40,20],40,300)),Ai(n,h=>{for(let d=0;d<i.count;d++){let f=s[d*3],u=s[d*3+1];i.array[d*3+2]=Math.sin(f*.07+h)*.25+Math.cos(u*.09+h*1.2)*.2}i.needsUpdate=!0,e.geometry.computeVertexNormals()})};Ui.papa={a:"#5E5A52",b:"#4A463F",c:"#36332E",s:"#7E786C",kind:"hoodie",cuff:"#2A2824"};Ui.papaT={a:"#5A6470",b:"#444C58",c:"#323842",s:"#7A8490",kind:"suit",cuff:"#F2EFE8"};var ZE=n=>ut(256,256,t=>{let e=t.createLinearGradient(0,0,0,256);n?(e.addColorStop(0,"#0A1030"),e.addColorStop(1,"#2A2A5A")):(e.addColorStop(0,"#8FC0E8"),e.addColorStop(1,"#F6DDB8")),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle=n?"#1A1A34":"#B8A0A8";for(let i=0;i<6;i++)t.fillRect(i*44,170-i%3*26,40,100);if(n){t.fillStyle="#FFE8A0";for(let i=0;i<9;i++)t.fillRect(8+i*29%240,190-i%3*22,6,8);t.fillStyle="#F4F0E0",t.beginPath(),t.arc(200,50,16,0,7),t.fill()}}),cf=(n,t,e,i,s,o,r,a=0)=>{let l=new it,c=new x(new et(s,o),new Gt({map:ZE(r),toneMapped:!0}));l.add(c);let h=v("#F2EEE4");return l.add(M(s+.14,.08,.14,h,0,o/2,.02)),l.add(M(s+.14,.1,.22,h,0,-o/2,.05)),l.add(M(.08,o,.14,h,-s/2,0,.02)),l.add(M(.08,o,.14,h,s/2,0,.02)),l.add(M(.05,o,.08,h,0,0,.02)),l.position.set(t,e,i),l.rotation.y=a,n.add(l),l},$E=(n,t,e=-3,i=18,s=5.2)=>{let o=new x(new et(i,s),v(t,{roughness:.95}));return o.position.set(0,s/2,e),o.receiveShadow=!0,n.add(o),o},gh=(n,t,e,i,s,o,r,a=18,l=5.2,c)=>{let h=c||v(t,{roughness:.95}),d=(f,u,g,E)=>{let m=new x(new et(f,u),h);m.position.set(g,E,e),m.receiveShadow=!0,n.add(m)};d(i+a/2,l,(-a/2+i)/2,l/2),d(a/2-s,l,(s+a/2)/2,l/2),d(s-i,o,(i+s)/2,o/2),d(s-i,l-r,(i+s)/2,(r+l)/2)},hf=(n,t=-2.97,e="#F2EEE4")=>n.add(M(18,.14,.04,v(e),0,.07,t)),Eh=(n,t,e={})=>{n.add(new ct(t?"#5A64A0":"#DDE4F4",t?"#2A1E1A":"#6A5040",t?.45:.95));let i=Ct(t?"#8E9EE8":"#FFE0B4",t?.5:2.2,e.sun||[4,6,6],9,40);i.target.position.set(0,0,-1),n.add(i,i.target)},df=(n,t,e,i,s,o=1)=>{let r=new x(new Pe(.36,.3,24,1,!0),v("#E8E0CC",{side:he,emissive:"#FFC27A",emissiveIntensity:s?.9:.3}));r.position.set(t,e,i),n.add(r),n.add(M(.02,5.2-e,.02,"#222",t,e+(5.2-e)/2,i,!1));let a=Lt("#FFC07A",.9,s?.5:.2);a.position.set(t,e-.1,i),n.add(a);let l=new It("#FFC88A",(s?9:3)*o,7,1.5);return l.position.set(t,e-.25,i),l.castShadow=!!s,s&&l.shadow.mapSize.set(512,512),n.add(l),l},ff=(n="#F2F0EA",t="#D8D4CA")=>{let e=ut(256,256,i=>{i.fillStyle=t,i.fillRect(0,0,256,256),i.fillStyle=n;for(let s=0;s<4;s++)for(let o=0;o<4;o++)i.fillRect(s*64+3,o*64+3,58,58)});return e.wrapS=e.wrapT=we,e};tt.cocina=(n,t={})=>{let e=!!t.night;n.background=new K(e?"#0E1020":"#E8D8C0"),n.fog=new dt(e?"#141226":"#EAD6BC",e?.03:.012),gh(n,e?"#7A6E62":"#E6D2B0",-3,-2.3,-.7,2,3.2),cf(n,-1.5,2.6,-3.02,1.6,1.2,e);let s=ff();s.repeat.set(16,1.6);let o=new x(new et(14,.95),new pt({map:s,roughness:.35}));o.position.set(-.2,1.45,-2.98),n.add(o),n.add(ke(18,12,e?"#8A8478":"#D9D2C2",e?"#6E685E":"#B8AE9A",10));let r=v(e?"#4A6A62":"#5E8A7E",{roughness:.6}),a=v("#E8E2D6",{roughness:.3});for(let E=-5.2;E<=2.6;E+=.8)n.add(M(.78,.86,.6,r,E,.43,-2.68)),n.add(M(.05,.05,.02,"#C8CCD4",E+.25,.75,-2.37,!1));n.add(M(8.6,.06,.66,a,-1.3,.89,-2.66));for(let E of[-5.2,-4.4,-3.6,.1,.9,1.7,2.5])n.add(M(.78,.7,.4,r,E,2.75,-2.78));n.add(M(.9,.04,.5,v("#B8BCC4",{metalness:.7,roughness:.25}),-1.5,.92,-2.62)),n.add(M(.04,.3,.04,v("#C8CCD4",{metalness:.8,roughness:.2}),-1.5,1.07,-2.82)),n.add(M(.76,.03,.56,v("#22242A",{roughness:.3}),1.3,.93,-2.62));let l=new x(new Bt(.16,.14,.16,20),v("#C8402A",{roughness:.4}));l.position.set(1.2,1.03,-2.62),l.castShadow=!0,n.add(l),n.add(M(1,2.2,.75,v("#EDEDEA",{roughness:.35}),3.6,1.1,-2.6)),n.add(M(.04,.5,.04,"#B8BCC4",3.2,1.5,-2.21)),n.add(M(.96,.02,.02,"#C8C8C0",3.6,1.45,-2.22,!1));let c=(E,m,p)=>n.add(M(.08,.08,.02,E,m,p,-2.21,!1));c("#E8667F",3.8,1.8),c("#F2C14E",3.5,1.95),c("#43C4B4",3.9,1.65);let h=Oi(.42,.32,E=>{E.fillStyle="#FFFFFF",E.fillRect(0,0,168,128),E.strokeStyle="#2E6AD8",E.lineWidth=5,E.beginPath(),E.arc(50,50,18,0,7),E.moveTo(50,68),E.lineTo(50,105),E.stroke(),E.strokeStyle="#E8667F",E.beginPath(),E.arc(110,56,14,0,7),E.moveTo(110,70),E.lineTo(110,105),E.stroke(),E.fillStyle="#F2C14E",E.beginPath(),E.arc(145,20,14,0,7),E.fill()},"#FFFFFF");h.position.set(3.75,1.75,-2.2),n.add(h);let d=v("#A87A52",{roughness:.7});n.add(M(2.2,.07,1.1,d,-.3,.78,-.1));for(let[E,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(M(.07,.76,.07,d,-.3+E*1,.38,-.1+m*.45));let f=new x(new et(1.4,1.14),v("#E8EEF4",{roughness:.9}));if(f.rotation.x=-Math.PI/2,f.position.set(-.3,.82,-.1),n.add(f),!t.vacia){let E=new x(new Bt(.06,.05,.11,16),v("#F4F0E8"));E.position.set(-.7,.88,-.2),n.add(E);let m=new x(new Bt(.17,.14,.03,24),v("#F4F2EC"));m.position.set(.2,.84,-.15),n.add(m)}for(let E of[-1.1,.5]){let m=new it,p=v("#7A5236");m.add(M(.46,.05,.46,p,0,.48,0)),m.add(M(.46,.6,.05,p,0,.8,-.2));for(let[T,A]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.add(M(.04,.48,.04,p,T*.19,.24,A*.19));m.position.set(E,0,-.95),n.add(m)}let u=new x(new Ge(.28,32),v("#F4F0E8"));u.position.set(-4,3.6,-2.98),n.add(u),n.add(M(.02,.2,.01,"#222",-4,3.66,-2.96,!1)),n.add(M(.14,.02,.01,"#222",-3.94,3.6,-2.96,!1)),n.add(ti(-6,0,-2.4,.9)),n.add(M(.42,.24,.18,v("#C8402A",{roughness:.5}),-3.6,1.04,-2.62));let g=new x(new Ge(.08,18),v("#2A2A2A"));if(g.position.set(-3.7,1.04,-2.52),n.add(g),Eh(n,e,{sun:[-3,5,-6]}),df(n,-.3,2.9,-.1,e,e?1:.6),e){let E=new It("#6A7AC8",1.2,9,1.4);E.position.set(-1.5,2.4,-2.2),n.add(E)}else{let E=new It("#FFE8C8",2.5,9,1.4);E.position.set(0,3,3),n.add(E)}};tt.banoC=(n,t={})=>{n.background=new K("#1A1E22"),n.fog=new dt("#C8D4D8",.01);let e=ff("#CFE2E4","#A8C0C4");e.repeat.set(36,10);let i=new pt({map:e,roughness:.3});gh(n,"#CFE2E4",-3,-.75,.75,1.05,2.75,18,5.2,i);let s=v("#E8E4DA",{roughness:.4});n.add(M(1.66,.08,.1,s,0,2.79,-2.98)),n.add(M(1.66,.08,.1,s,0,1.01,-2.98)),n.add(M(.08,1.86,.1,s,-.79,1.9,-2.98)),n.add(M(.08,1.86,.1,s,.79,1.9,-2.98));let o=new x(new et(1.5,1.7),new pt({color:"#BFE0F0",transparent:!0,opacity:.12,roughness:.05,metalness:.6,depthWrite:!1}));o.position.set(0,1.9,-2.99),o.renderOrder=3,n.add(o);let r=new it,a=new x(new et(6,5.2),i);a.position.set(0,2.6,-6.2),r.add(a);for(let m of[-1,1]){let p=new x(new et(3.2,5.2),i);p.position.set(m*2.2,2.6,-4.6),p.rotation.y=-m*Math.PI/2,r.add(p)}let l=ke(6,3.3,"#E8E8E2","#C8CCCA",6);l.position.set(0,0,-4.6),r.add(l);let c=M(.5,.9,.05,v("#E8667F"),1.5,1.6,-6.15);r.add(c),n.add(r);let h=new It("#F4F0E4",5,6,1.4);h.position.set(0,2.8,-4),n.add(h),n.add(M(1.4,.82,.55,v("#F2F0EA",{roughness:.4}),0,.41,-2.7));let d=new x(new Bt(.3,.24,.12,28),v("#FFFFFF",{roughness:.2}));d.position.set(0,.88,-2.65),n.add(d),n.add(M(.04,.22,.04,v("#C8CCD4",{metalness:.8,roughness:.2}),0,1,-2.85)),n.add(M(.06,.16,.06,v("#43C4B4"),.5,.92,-2.7)),n.add(M(.05,.2,.05,v("#F2C14E"),.62,.94,-2.72)),n.add(ke(18,12,"#E8E8E2","#C8CCCA",8));let f=M(.6,1,.06,v("#4A86C7"),-2.2,1.6,-2.95);n.add(f),n.add(new ct("#E8F0F4","#6A7070",.9));let u=new It("#F8F4EA",6,9,1.4);u.position.set(0,3.4,1.5),u.castShadow=!0,n.add(u);let g=new It("#FFF0D8",3,6,1.4);g.position.set(0,3,-2.2),n.add(g);let E=ne(1.6,.1,"#FFF4E0",2);E.position.set(0,2.95,-2.94),n.add(E)};tt.pasilloC=(n,t={})=>{let e=!!t.night;n.background=new K("#1A1612"),n.fog=new dt(e?"#1A1626":"#D8C4A8",e?.03:.014),$E(n,e?"#6E6458":"#D8C6A4"),hf(n),n.add(Ze(18,12,"#7A5236"));let i=new x(new et(8,1.2),v("#8A3A3A",{roughness:1}));i.rotation.x=-Math.PI/2,i.position.set(0,.005,.2),i.receiveShadow=!0,n.add(i);let s=(r,a)=>{n.add(M(1.14,2.26,.06,v("#F2EEE4"),r,1.13,-2.97)),n.add(M(1,2.16,.06,v(a,{roughness:.6}),r,1.08,-2.93));let l=new x(new Ot(.045,12,10),v("#C8B068",{metalness:.8,roughness:.3}));l.position.set(r+.38,1.05,-2.88),n.add(l)};s(-3.4,"#B88A5A"),s(0,"#B88A5A"),s(3.4,"#B88A5A");let o=(r,a,l)=>{let c=Oi(.7,.5,l);c.position.set(r,a,-2.95),n.add(c)};if(o(-1.7,2.1,r=>{r.fillStyle="#8FB8D8",r.fillRect(0,0,280,200),r.fillStyle="#5A8A5A",r.beginPath(),r.moveTo(0,200),r.lineTo(90,80),r.lineTo(180,200),r.fill(),r.fillStyle="#F2C14E",r.beginPath(),r.arc(220,50,22,0,7),r.fill()}),o(1.7,2.1,r=>{r.fillStyle="#F2E6CC",r.fillRect(0,0,280,200),r.fillStyle="#2A2A34";for(let[a,l]of[[90,1],[150,.8],[200,.6]])r.beginPath(),r.arc(a,90,22*l,0,7),r.fill(),r.fillRect(a-14*l,112,28*l,60*l)}),Eh(n,e,{sun:[2,6,6]}),df(n,0,3.6,-.6,e,e?.9:.5),!e){let r=new It("#FFE8C8",2.2,9,1.4);r.position.set(0,3,3),n.add(r)}};tt.cuartoP=(n,t={})=>{let e=!!t.night;n.background=new K("#10121C"),n.fog=new dt(e?"#151428":"#D4C8B8",e?.028:.012),gh(n,e?"#4A5468":"#8A9AB0",-3,2.4,4,1.4,3),cf(n,3.2,2.2,-3.02,1.6,1.6,e),hf(n),n.add(Ze(18,12,"#6A4A32")),n.add(M(2.4,1.1,.12,v("#5A3A26"),.6,.8,-2.9)),n.add(M(2.4,.4,2.3,v("#5A3A26"),.6,.2,-1.8)),n.add(M(2.3,.26,2.2,v("#F4F0E8"),.6,.53,-1.8)),n.add(M(2.34,.14,1.5,v("#7A8AB0",{roughness:.95}),.6,.7,-1.45));for(let l of[-1,1])n.add(M(.8,.16,.4,v("#FFFFFF"),.6+l*.55,.74,-2.6));for(let l of[-1,1]){n.add(M(.5,.55,.45,v("#6A4A32"),.6+l*1.55,.28,-2.7));let c=new x(new Bt(.1,.15,.2,16),v("#F4E4C4",{emissive:"#FFC27A",emissiveIntensity:e?1:.2}));c.position.set(.6+l*1.55,.78,-2.7),n.add(c)}let i=new It("#FFC88A",e?4:1,4,1.6);i.position.set(2.15,1.1,-2.4),n.add(i);let s=v("#7A5638",{roughness:.7});n.add(M(1.8,2.6,.7,v("#3A2A1E"),-3,1.3,-2.6)),n.add(M(1.6,.04,.6,s,-3,2,-2.55)),n.add(M(1.6,.04,.6,s,-3,1,-2.55));let o=new it;o.add(M(.86,2.5,.05,s,.43,0,0)),o.position.set(-2.1,1.3,-2.25),o.rotation.y=-1.25,n.add(o);let r=new it;r.add(M(.86,2.5,.05,s,-.43,0,0)),r.position.set(-3.9,1.3,-2.25),r.rotation.y=1.25,n.add(r);for(let l=0;l<5;l++)n.add(M(.14,.6,.4,v(["#4A86C7","#E8667F","#5E5A52","#F2C14E","#43C4B4"][l]),-3.6+l*.3,1.4,-2.55));if(n.add(M(.9,.5,.02,v("#D8D2C4"),-3,2.3,-2.25,!1)),!t.sinCaja){let l=M(.7,.36,.5,v("#B8925A",{roughness:.9}),-3,2.2,-2.55);n.add(l)}Eh(n,e,{sun:[6,5,-6]});let a=new It(e?"#FFC88A":"#FFE8C8",e?3:2,8,1.4);a.position.set(-1,3,2),n.add(a)};tt.oficina=(n,t={})=>{n.background=new K("#2A3040"),n.fog=new dt("#B8C4D0",.016),Xt(n,-40,160,80,[[0,"#7FA6D8"],[.6,"#C8D4E0"],[1,"#E8E0D0"]]),un(n,-30,160,26,["#8A98AC","#7A8AA0","#9AA6B8"],!1,7);for(let a=-6;a<=6;a+=2)n.add(M(.1,5.2,.1,v("#3A4250",{metalness:.5}),a,2.6,-3));n.add(M(18,.5,.2,v("#C8CCD4"),0,.25,-3)),n.add(M(18,.12,.12,v("#3A4250"),0,4.2,-3));let e=new x(new et(18,5.2),new pt({color:"#CFE4F4",transparent:!0,opacity:.12,roughness:.05,metalness:.5,depthWrite:!1}));e.position.set(0,2.6,-2.98),n.add(e);let i=new x(new et(18,12),v("#5A6272",{roughness:1}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);let s=(a,l)=>{n.add(M(1.8,.05,.8,v("#E8E4DC",{roughness:.4}),a,.75,l));for(let h of[-1,1])n.add(M(.05,.74,.7,v("#8A8E98",{metalness:.5}),a+h*.85,.37,l));n.add(M(.7,.42,.04,v("#1A1C22",{roughness:.3}),a,1.05,l-.2));let c=new x(new et(.64,.36),new Gt({color:"#8AB4E8",toneMapped:!1}));c.position.set(a,1.05,l-.177),n.add(c),n.add(M(.06,.2,.06,"#2A2C34",a,.84,l-.22)),n.add(M(.5,.02,.16,"#2A2C34",a,.78,l+.1))};s(-3.6,-1.6),s(3.6,-1.6),s(-1.2,-1.9);for(let[a,l]of[[-3.6,-.9],[3.6,-.9]]){let c=new it;c.add(M(.5,.08,.5,v("#2A2C34"),0,.5,0)),c.add(M(.5,.6,.08,v("#2A2C34"),0,.85,.22)),c.add(M(.06,.46,.06,"#888",0,.25,0)),c.position.set(a,0,l),n.add(c)}n.add(M(.06,2.6,2.4,v("#CFE4F4",{transparent:!0,opacity:.25,roughness:.05}),5.4,1.3,-1.6)),n.add(M(.1,.1,2.4,v("#3A4250"),5.4,2.6,-1.6)),n.add(ti(-5.4,0,-2.4,1.1)),n.add(ti(5,0,-.3,.8)),n.add(new ct("#E4ECF8","#5A6070",1));let o=Ct("#FFF0D8",2,[-4,8,-10],10,40);o.target.position.set(0,0,0),n.add(o,o.target);for(let a of[-3,0,3]){let l=ne(1.6,.5,"#F4F8FF",1.6);l.rotation.x=Math.PI/2,l.position.set(a,4,-.5),n.add(l)}let r=new It("#F4F8FF",3,10,1.4);r.position.set(0,3.6,2),n.add(r)};Ui.camisa={a:"#EEF2F8",b:"#D4DAE4",c:"#B8C0CC",s:"#FFFFFF",kind:"blouse",cuff:"#111",pants:"#2E3648"};Ui.reno={a:"#B8323A",b:"#962830",c:"#781E26",s:"#D85A60",kind:"blouse",cuff:"#111",pants:"#3a3f55"};Ui.abrigo={a:"#3A4A6A",b:"#2C3A56",c:"#202C44",s:"#5A6E94",kind:"coat",cuff:"#202C44",pants:"#2E3648"};var JE=(n,t)=>{let e=ut(256,256,i=>{i.fillStyle=n,i.fillRect(0,0,256,256),i.fillStyle=t;for(let s=0;s<8;s++)i.fillRect(s*32+12,0,8,256)});return e.wrapS=e.wrapT=we,e},uf=(n,t,e,i,s,o,r=!0)=>{let a=ut(256,256,h=>{let d=h.createLinearGradient(0,0,0,256);d.addColorStop(0,"#0A1030"),d.addColorStop(1,"#2A3060"),h.fillStyle=d,h.fillRect(0,0,256,256);let f=mt(5);if(h.fillStyle="#FFFFFF",r)for(let u=0;u<60;u++)h.globalAlpha=.4+f()*.6,h.beginPath(),h.arc(f()*256,f()*256,1+f()*2.5,0,7),h.fill();h.globalAlpha=1,h.fillStyle="#F2F0FA",h.fillRect(0,226,256,30)}),l=new x(new et(s,o),new Gt({map:a}));l.position.set(t,e,i),n.add(l);let c=v("#F2EEE4");n.add(M(s+.14,.08,.14,c,t,e+o/2,i+.02)),n.add(M(s+.14,.08,.14,c,t,e-o/2,i+.02)),n.add(M(.08,o,.14,c,t-s/2,e,i+.02)),n.add(M(.08,o,.14,c,t+s/2,e,i+.02)),n.add(M(.05,o,.1,c,t,e,i+.02))},vh=(n,t,e,i,s,o=22,r=.25)=>{let a=[];for(let l=0;l<=o;l++){let c=l/o,h=Lt(["#FF5A5A","#F2C14E","#5AC8FF","#9AFF8A","#FFFFFF"][l%5],.22,.9);h.position.set(t+(e-t)*c,i-Math.sin(c*Math.PI)*r,s),n.add(h),a.push(h)}return l=>a.forEach((c,h)=>c.material.opacity=.55+.45*Math.sin(l*3+h*1.7))},yh={x:0,z:-.7,y:.8,w:3.8,d:1.2};tt.salonN=(n,t={})=>{n.background=new K("#1A0E0A"),n.fog=new dt("#2A1810",.02);let e=JE("#B8563E","#A84A34");e.repeat.set(12,1);let i=new x(new et(22,5.4),v("#fff",{roughness:.95}));i.material.map=e,i.position.set(0,2.7,-3.2),i.receiveShadow=!0,n.add(i);for(let l of[-1,1]){let c=new x(new et(12,5.4),v("#A84A34",{roughness:.95}));c.rotation.y=-l*Math.PI/2,c.position.set(l*6.5,2.7,1),n.add(c)}n.add(M(22,.9,.06,v("#6A3A26"),0,.45,-3.15)),n.add(M(22,.06,.1,v("#E8D8B8"),0,.92,-3.12)),n.add(Ze(22,14,"#7A4E30"));let s=new x(new et(5.6,3.2),v("#6A2A2A",{roughness:1}));s.rotation.x=-Math.PI/2,s.position.set(0,.012,-.6),s.receiveShadow=!0,n.add(s),uf(n,-2.6,2.4,-3.17,1.4,1.6),uf(n,2.6,2.4,-3.17,1.4,1.6);for(let[l,c]of[[-.9,"#F2E2B8"],[.9,"#CFE2E4"]]){let h=Oi(.7,.55,d=>{d.fillStyle=c,d.fillRect(0,0,168,128),d.fillStyle="#2E4F6A",d.beginPath(),d.moveTo(10,120),d.lineTo(70,40),d.lineTo(120,100),d.lineTo(150,70),d.lineTo(168,120),d.fill()},"#4A2A18");h.position.set(l,2.6,-3.14),n.add(h)}n.add(M(2.4,.9,.5,v("#5A3420"),0,.45,-2.85));for(let l of[-.8,.8]){let c=new x(new Bt(.04,.04,.22,12),v("#F4EEDC"));c.position.set(l,1.01,-2.85),n.add(c);let h=Lt("#FFC870",.28,.9);h.position.set(l,1.17,-2.85),n.add(h)}for(let l=0;l<=30;l++){let c=l/30,h=Lt(l%2?"#F2C14E":"#E8344A",.14,.8);h.position.set(-5+c*10,3.6-Math.sin(c*Math.PI*3)*.14,-3.1),n.add(h)}if(t.mesa!==!1){let{x:l,z:c,y:h,w:d,d:f}=yh,u=v("#5A3420",{roughness:.6});n.add(M(d,.07,f,u,l,h,c));for(let[m,p]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(M(.08,h,.08,u,l+m*(d/2-.12),h/2,c+p*(f/2-.1)));let g=new x(new et(d+.1,f+.1),v("#C8282E",{roughness:.9}));g.rotation.x=-Math.PI/2,g.position.set(l,h+.04,c),g.receiveShadow=!0,n.add(g);let E=new x(new et(d-.2,.3),v("#F2E2B8",{roughness:.9}));E.rotation.x=-Math.PI/2,E.position.set(l,h+.045,c),n.add(E);for(let m=0;m<6;m++){let p=l-d/2+.35+m*((d-.7)/5);for(let T of[c-f/2+.2,c+f/2-.2]){let A=new x(new Bt(.15,.12,.025,24),v("#F6F2EA",{roughness:.3}));A.position.set(p,h+.06,T),n.add(A)}}for(let m of[l-.5,l+.5]){let p=new x(new Bt(.035,.035,.26,12),v("#F4EEDC"));p.position.set(m,h+.17,c),n.add(p);let T=Lt("#FFC870",.32,.9);T.position.set(m,h+.36,c),n.add(T)}t.comida!==!1&&KE(n,l,h+.05,c)}n.add(new ct("#FFD8B0","#3A2018",.7));let o=Ct("#FFD0A0",.7,[3,6,5],8,30);o.target.position.set(0,0,-1),n.add(o,o.target);let r=new It("#FFB870",5,10,1.3);r.position.set(0,2.6,.4),r.castShadow=!1,n.add(r);let a=new x(new Pe(.5,.35,24,1,!0),v("#E8C890",{side:he,emissive:"#FFB870",emissiveIntensity:.9}));a.position.set(0,3.1,yh.z),n.add(a),n.add(M(.02,2.2,.02,"#222",0,4.3,yh.z)),n.userData.bomb=vh(n,-5.5,5.5,4.1,-3.05,30,.2)};var KE=(n,t,e,i)=>{let s=(l,c,h,d,f=.06)=>{let u=new x(new Bt(l,l*.8,f,20),v(c,{roughness:.5}));return u.position.set(h,e+f/2+.02,d),u.castShadow=!0,n.add(u),u};s(.26,"#F6F2EA",t-1.2,i,.03);for(let l=0;l<7;l++){let c=l/7*6.28,h=new x(new Be(.05,.02,6,10,Math.PI*1.3),v("#F27A4A"));h.position.set(t-1.2+Math.cos(c)*.15,e+.07,i+Math.sin(c)*.15),h.rotation.x=-Math.PI/2,n.add(h)}let o=s(.17,"#F4F0E8",t-.3,i-.05,.2),r=new x(new Ot(.17,16,8,0,6.28,0,Math.PI/2),v("#F4F0E8"));r.position.set(t-.3,e+.24,i-.05),n.add(r),s(.3,"#E8E2D6",t+.5,i,.03);let a=new x(new Ot(.2,16,10),v("#8A4A2A",{roughness:.6}));a.scale.set(1.3,.55,.9),a.position.set(t+.5,e+.13,i),a.castShadow=!0,n.add(a),s(.22,"#F6F2EA",t+1.3,i+.05,.03);for(let l=0;l<6;l++){let c=new x(new Po(.035,.07,4,8),v("#C8823A",{roughness:.8}));c.rotation.z=Math.PI/2,c.rotation.y=l,c.position.set(t+1.3+Math.cos(l)*.1,e+.08,i+.05+Math.sin(l)*.1),n.add(c)}};tt.terraza=(n,t={})=>{n.background=new K("#05060E"),n.fog=new dt("#0A0C1C",.006),Xt(n,-120,500,260,[[0,"#04050C"],[.6,"#0E1230"],[1,"#2A2450"]]),Xe(n,1400,220,4),un(n,-60,300,40,["#0C0E1E","#12142A","#181A34"],!0,9);let e=new it;e.add(M(3,14,3,v("#2A2838",{roughness:1}),0,7,0));let i=new x(new Pe(2.2,5,4),v("#22202E"));i.position.y=16.5,i.rotation.y=Math.PI/4,e.add(i);let s=Lt("#FFD890",2.2,.8);s.position.set(0,11,1.6),e.add(s),e.position.set(14,0,-50),n.add(e);let o=ke(14,8,"#7A6E66","#6A5E56",8);o.position.z=-.5,n.add(o);let r=v("#2A2A30",{metalness:.6,roughness:.4});n.add(M(10,.06,.06,r,0,1.05,-2)),n.add(M(10,.05,.05,r,0,.1,-2));for(let h=0;h<=40;h++)n.add(M(.025,1,.025,r,-5+h*.25,.55,-2));n.add(M(.3,4,6,v("#8A6A5A"),-4.6,2,.5));let a=ne(.1,2.2,"#FFB870",.8);a.position.set(-4.44,1.1,.2),a.rotation.y=Math.PI/2,a.scale.set(14,1,1),n.add(a);let l=new It("#FFB870",4,7,1.4);l.position.set(-3.8,1.6,.2),n.add(l);for(let h of[-3.4,3.6])n.add(ti(h,0,-1.6,.9));n.userData.bomb=vh(n,-4.4,4.4,2.7,-1.9,24,.35),n.add(new ct("#6A78C8","#1A1420",.5));let c=Ct("#9AAAF0",.55,[-5,9,6],9,40);c.target.position.set(0,0,-1),n.add(c,c.target)};var QE=(n,t,e)=>ut(768,160,i=>{i.fillStyle=t,i.fillRect(0,0,768,160),i.fillStyle=e,i.font="900 92px Fraunces",i.textAlign="center",i.textBaseline="middle",i.fillText(n,384,86)});tt.centroC=(n,t={})=>{n.background=new K("#1A1620"),n.fog=new dt("#2A2430",.025);let e=ke(30,16,"#E8E2D8","#D4CCC0",12);n.add(e),e.traverse?.(o=>{o.material&&(o.material.roughness=.15,o.material.metalness=.1)}),n.add(M(30,6,.3,v("#E8E0D4",{roughness:.8}),0,3,-4.2)),[["PERFUMES","#2A2A34","#F2C14E","#F6E8D0"],["ELECTR\xD3NICA","#2E6AD8","#FFFFFF","#D0E4FF"],["JUGUETES","#E8463A","#FFFFFF","#FFE0D0"],["MODA","#6A3AB8","#FFFFFF","#EEDCFF"],["JOYER\xCDA","#1A1A24","#E8D08A","#FFF4D8"]].forEach(([o,r,a,l],c)=>{let h=-8+c*4,d=ne(3.4,2.4,l,.9);d.position.set(h,1.5,-4.03),n.add(d),n.add(M(3.6,.12,.2,v("#C8C0B4"),h,2.75,-4)),n.add(M(.12,2.8,.2,v("#C8C0B4"),h-1.8,1.4,-4));let f=Rt(QE(o,r,a),3,.62);f.position.set(h,3.3,-4),f.castShadow=!1,n.add(f);for(let u=0;u<3;u++){let g=new x(new tn(.4,.5+u*.1,.3),v(["#E8667F","#F2C14E","#43C4B4"][u]));g.position.set(h-.8+u*.8,.4,-3.7),g.castShadow=!0,n.add(g)}});for(let o of[-6,6])n.add(M(.6,6,.6,v("#F2EEE6"),o,3,-1.5));for(let o=0;o<3;o++)vh(n,-9,9,4.6-o*.05,-3.4+o*1.6,34,.5);n.add(new ct("#FFF0E0","#6A5A50",1));let s=Ct("#FFF4E8",1.2,[2,8,6],10,40);s.target.position.set(0,0,-1),n.add(s,s.target)};tt.portalN=(n,t={})=>{n.background=new K("#06070E"),n.fog=new dt("#0A0C18",.04),n.add(ke(14,10,"#5A5450","#4A4440",8));let e=v("#C8B49A",{roughness:1});n.add(M(5.6,5,.3,e,-3.6,2.5,-2.2)),n.add(M(5.6,5,.3,e,3.6,2.5,-2.2)),n.add(M(1.6,2.6,.3,e,0,3.7,-2.2));let i=ne(1.6,2.4,"#FFB870",t.abierta===!1?.05:.9);i.position.set(0,1.2,-3),n.add(i);let s=new it;s.position.set(-.78,0,-2.1);let o=M(1.56,2.4,.08,v("#7A2A22",{roughness:.5}),.78,1.2,0);s.add(o),s.add(M(.05,.05,.08,v("#E8C870",{metalness:.8}),1.4,1.15,.06)),n.add(s),n.userData.puerta=s;let r=new x(new Be(.22,.07,10,24),v("#2E7D4A",{roughness:.8}));r.position.set(.78,1.8,.07),s.add(r);let a=new x(new Ot(.06,10,8),v("#C8282E"));a.position.set(.78,1.6,.12),s.add(a);let l=new It("#FFB870",0,6,1.4);l.position.set(0,1.4,-1.5),n.add(l),n.userData.luzDentro=l,n.add(M(1.1,.03,.6,v("#8A6A3A",{roughness:1}),0,.015,-1.6));let c=new x(new Ot(.12,12,10),v("#FFE8B0",{emissive:"#FFD890",emissiveIntensity:1}));c.position.set(1.2,2.7,-2),n.add(c);let h=Lt("#FFD890",.9,.8);h.position.copy(c.position),n.add(h);let d=new It("#FFD8A0",3,6,1.4);d.position.set(1,2.6,-1.4),n.add(d),n.add(ti(-1.6,0,-1.7,.7)),n.add(new ct("#5A64A0","#2A1E1A",.45));let f=Ct("#8E9EE8",.4,[4,7,6],8,30);f.target.position.set(0,0,-1),n.add(f,f.target)};var pf=(n=1)=>{let t=new it,e=v("#C8282E",{roughness:.9});for(let i of[-1,1]){let s=new it;s.add(M(.14,.2,.05,e,0,0,0));let o=M(.05,.09,.045,e,.06*i,-.02,0);o.rotation.z=-i*.6,s.add(o),s.add(M(.15,.05,.06,v("#F4EEDC"),0,-.11,0));let r=M(.025,.025,.01,v("#F2C8A8"),-.03*i,.09,.03);s.add(r),s.position.x=i*.1,s.rotation.z=i*.15,t.add(s)}return t.scale.setScalar(n),t.traverse(i=>i.castShadow=!0),t};var jE=()=>ut(256,220,n=>{n.clearRect(0,0,256,220),n.fillStyle="#C8282E",n.strokeStyle="#1A1A24",n.lineWidth=6,n.beginPath(),n.moveTo(24,170),n.quadraticCurveTo(30,40,128,40),n.quadraticCurveTo(226,40,232,170),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#F4EEDC",n.beginPath(),n.roundRect(14,150,228,52,22),n.fill(),n.stroke(),n.beginPath(),n.arc(128,36,30,0,7),n.fill(),n.stroke(),n.strokeStyle="#A81E24",n.lineWidth=5;for(let t=0;t<5;t++)n.beginPath(),n.moveTo(60+t*34,70),n.lineTo(56+t*36,150),n.stroke()}),Ah=null,mf=n=>{if(n.gorroR)return;Ah=Ah||jE();let t=Rt(Ah,.62,.53);t.position.set(0,.4,.02),t.castShadow=!1,n.head.add(t),n.gorroR=t},ty=()=>ut(256,256,n=>{n.clearRect(0,0,256,256),n.strokeStyle="#6A4224",n.lineWidth=12,n.lineCap="round";for(let t of[-1,1])n.beginPath(),n.moveTo(128+t*30,90),n.lineTo(128+t*60,30),n.moveTo(128+t*48,55),n.lineTo(128+t*85,50),n.moveTo(128+t*55,42),n.lineTo(128+t*52,12),n.stroke();n.fillStyle="#A86A3A",n.beginPath(),n.ellipse(128,140,58,70,0,0,7),n.fill(),n.fillStyle="#1A1A24",n.beginPath(),n.arc(104,120,9,0,7),n.arc(152,120,9,0,7),n.fill(),n.fillStyle="#FF2A2A",n.beginPath(),n.arc(128,190,22,0,7),n.fill(),n.fillStyle="#FFFFFF";for(let t=0;t<8;t++)n.beginPath(),n.arc(16+t*32,246,6,0,7),n.fill()}),Th=null,gf=n=>{if(n.reno)return;Th=Th||ty();let t=Rt(Th,.42,.42);t.position.set(0,-.36,.012),t.castShadow=!1,n.torso.add(t),n.reno=t};function Mh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,l=new Ce,c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in o){let d=Ef(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in r){let d=r[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let E=0;E<r[h].length;++E)u.push(r[h][E][f]);let g=Ef(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ef(n){let t,e,i,s=-1,o=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}let r=new t(o),a=new We(r,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<e;g++){let E=h.getComponent(f,g);a.setComponent(f+d,g,E)}}else r.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Zo=[],ey=999,ny=573,iy=n=>n+1<Ta.length?Ta[n+1]:ey,Sh=(n,t,e)=>n.map((i,s)=>t[s]+(i-t[s])*e),sy=(n,t)=>{let e=n.k??1.35;if(n.c&&e!==1){let[i,s,o,r]=n.c;n.c=[Sh(i,s,e),s,Sh(o,r,e),r]}else n.cam&&e!==1&&(n.cam=n.cam.map(([i,s,o])=>[i,Sh(s,o,e),o]),n.f&&(n.f=n.f.map(([i,s])=>[i,s*e])));if(n.c){let[i,s,o,r]=n.c;n.cam=[[0,i,s],[t,o,r]];let a=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]);n.f=[[0,a(i,s)],[t,a(o,r)]]}return n};var oy=(n,t,e)=>{let i=Math.min(t,ny)-n;Zo.push([(s,o)=>V0(s,o,sy(e(i,n),i)),n,t])},ry=(n,t,e)=>{let i=Ta[n],s=iy(n),o=[i],r=i;for(let a of t){let[l,c]=Array.isArray(a)?a:[a,1];for(let h=0;h<c;h++)r=ch(l,r+.01);o.push(r)}o.push(s),e.forEach((a,l)=>oy(o[l],o[l+1],a))},Cf=n=>({tipo:"humano",...n}),ay=(n={})=>Cf({glow:.1,...n});var ly=(n={})=>Cf({outfit:"amarelo",hair:"long",hairc:"#4A2A1A",lash:!0,...n});var Ha=(n,t,e=0)=>ch(t,n+e)-n,Yo=(n,t,e,i,s={})=>{let o=Array.isArray(t)?t:[t],r=s.size||72,a={w:Math.max(720,Math.max(...o.map(c=>c.length))*r*.66+90),...s},l=Rt(ge(Array.isArray(t)?t:[t],{bg:"#2A2A34",fg:"#F2C14E",size:72,w:720,h:150,...a}),e,e*(a.h||150)/(a.w||720));return l.position.set(...i),l.renderOrder=4,n.add(l),l},cy=(n,t,e,i,s={})=>Yo(n,t,e,i,{bg:"#FBF7EC",fg:"#2A2A34",...s}),bh=(n,t,e,i,s={})=>Yo(n,t,e,i,{bg:"#6A3AB8",fg:"#FFFFFF",...s});var bn=new H,yf=new H,Af=new H,hy=(n,t)=>{let e=n.userData;e.fOff&&e.fLast&&n.position.equals(e.fLast)&&n.position.sub(e.fOff),e.fOff=null;let i=n.geometry&&n.geometry.parameters;if(!n.visible||!i||!i.width||!t.isPerspectiveCamera)return;t.updateMatrixWorld(),n.updateMatrixWorld(),n.getWorldPosition(bn);let s=bn.distanceTo(t.position);if(bn.project(t),bn.z>1||bn.z<-1)return;let o=Math.tan(t.fov*Math.PI/360)*s,r=o*t.aspect,a=n.scale.x,l=i.width*a/2/r,c=i.height*a/2/o,h=.95,d=0,f=0;if(l<h&&(bn.x+l>h?d=h-(bn.x+l):bn.x-l<-h&&(d=-h-(bn.x-l))),c<h&&(bn.y+c>h?f=h-(bn.y+c):bn.y-c<-h&&(f=-h-(bn.y-c))),!d&&!f)return;yf.setFromMatrixColumn(t.matrixWorld,0),Af.setFromMatrixColumn(t.matrixWorld,1);let u=new H;n.getWorldPosition(u);let g=u.clone().addScaledVector(yf,d*r).addScaledVector(Af,f*o),E=n.parent?n.parent.worldToLocal(g).sub(n.parent.worldToLocal(u.clone())):g.sub(u);n.position.add(E),e.fOff=E,e.fLast=n.position.clone()},Rh=(n,t,e,i=1e9,s)=>{n.material&&n.material.fog&&(n.material.fog=!1,n.material.needsUpdate=!0);let o=Oo(e,e+.2,t)*(1-Oo(i,i+.2,t));n.visible=o>.01,n.scale.setScalar(Math.max(.001,.5+.5*o)),s&&(oh(n,s),hy(n,s))};var dy=n=>{let t=new H;return n.arms.R.hand.getWorldPosition(t),t},Tf=n=>{let t=[-1,1].map(e=>{let i=Lt("#FF3A4A",.42,0);return i.position.set(e*.2,-.12,.08),n.head.add(i),i});return e=>t.forEach(i=>i.material.opacity=e*.85)};var fy=[0],uy=n=>{let t=fy.indexOf(n);if(t<0)throw new Error("frase "+n);return t};var py=(n,t,e,i,s=60)=>{let o=Array.isArray(t)?t:[t],r=Math.max(640,Math.max(...o.map(c=>c.length))*s*.62+80),a=Math.round(s*1.25*o.length/.72+60),l=Rt(q0(o,{w:r,h:a,size:s}),e,e*a/r);return l.position.set(...i),l.renderOrder=6,n.add(l),l};var my=(n,t,e)=>{t<=0||(n.position.x+=Math.sin(e*63)*t,n.position.y+=Math.cos(e*51)*t)},gy=(n,t,e=5,i=7)=>{let s=new It("#FFD8A0",e,i,1.6);return s.position.set(...t),n.add(s),s};var Ey={bg:"#C9361F",fg:"#fff"},yy={bg:"#2F5A9A",fg:"#fff"};var Pf=(n={})=>ly({glow:0,...n});var Ay=(n,t=.35,e="#E8667F")=>{let i=Rt(lh("\u2665",e,170),t,t*.8);return i.renderOrder=6,n.add(i),i},Ty=(n,t=120)=>{let e=n*t/60%1;return 1+.18*Math.exp(-e*9)+.1*Math.exp(-Math.max(0,e-.22)*12)*(e>.22?1:0)};var vy=(n,t,e,i,s={})=>{let o=Array.isArray(t)?t:[t],r=s.size||60,a=Math.round(Math.max(640,Math.max(...o.map(d=>d.length))*r*.6+220)),l=Math.round(r*1.2*o.length+230),c=X0(o,{w:a,h:l,size:r,bg:s.bg||"#EFE6FF",fg:s.fg||"#4A2A8A",tail:s.tail||"left"}),h=Rt(c,e,e*l/a);return h.position.set(...i),h.renderOrder=6,n.add(h),h},My=(n,t,e,i={})=>{let s=e.map(([r,,a,l=1.6,c={}])=>vy(n,r,l,a,{...i,...c})),o=e.map(([,r])=>typeof r=="number"?r:Ha(t,r));return(r,a)=>s.forEach((l,c)=>Rh(l,r,o[c],i.keep?1e9:c+1<o.length?o[c+1]-.1:1e9,a))};var vf=["#E8667F","#F2C14E","#43C4B4","#9A6AE8","#FF8A3A","#4A86C7","#7BC86A"];var Sy=(n={})=>ut(256,256,t=>{if(t.clearRect(0,0,256,256),t.strokeStyle="#1A1A24",t.fillStyle="#1A1A24",t.lineWidth=11,t.lineCap="round",n.gafas&&(t.lineWidth=8,t.beginPath(),t.arc(88,108,32,0,7),t.stroke(),t.beginPath(),t.arc(168,108,32,0,7),t.stroke(),t.beginPath(),t.moveTo(120,108),t.lineTo(136,108),t.stroke(),t.lineWidth=11),t.beginPath(),t.arc(88,108,11,0,7),t.fill(),t.beginPath(),t.arc(168,108,11,0,7),t.fill(),n.enfado?(t.beginPath(),t.moveTo(52,58),t.lineTo(118,80),t.stroke(),t.beginPath(),t.moveTo(204,58),t.lineTo(138,80),t.stroke(),t.beginPath(),t.arc(128,215,40,Math.PI*1.2,Math.PI*1.8),t.stroke()):(t.beginPath(),t.arc(128,150,50,.15*Math.PI,.85*Math.PI),t.stroke()),n.pelo){t.lineWidth=8;for(let e=0;e<5;e++)t.beginPath(),t.moveTo(90+e*19,40),t.quadraticCurveTo(80+e*19,15,100+e*19,4),t.stroke()}if(n.pest){t.lineWidth=6;for(let e of[88,168])for(let i of[-14,0,14])t.beginPath(),t.moveTo(e+i,92),t.lineTo(e+i*1.4,76),t.stroke()}}),Mf={},_y=(n,t,e={})=>{let i=new it,s=new x(new Ot(.3,24,18),new pt({color:t,roughness:.25,metalness:.05,emissive:t,emissiveIntensity:.12}));s.scale.set(1,1.18,1),s.castShadow=!0,i.add(s);let o=new x(new Pe(.05,.08,10),v(t));o.position.y=-.38,o.rotation.x=Math.PI,i.add(o),e.hilo!==!1&&i.add(M(.008,.9,.008,v("#EDE7DA"),0,-.85,0,!1));let r=JSON.stringify(e),a=Rt(Mf[r]||(Mf[r]=Sy(e)),.42,.42);if(a.position.set(0,.02,.3),a.renderOrder=3,a.castShadow=!1,i.add(a),a.visible=!!e.cara,i.userData.cara=a,e.gorro){let l=new x(new Pe(.13,.32,16),new pt({map:wy(e.gorro),roughness:.6}));l.position.set(.05,.48,0),l.rotation.z=-.15,i.add(l);let c=new x(new Ot(.04,10,8),v("#F2C14E"));c.position.set(.09,.65,0),i.add(c)}return n.add(i),i},wy=n=>ut(128,128,t=>{t.fillStyle=n,t.fillRect(0,0,128,128),t.fillStyle="#FBF7EC";for(let e=0;e<6;e++)t.fillRect(0,e*24,128,10)});var by=(n,t,e=0,i=2.2,s=.06)=>{n.position.y=i+Math.sin(t*1.6+e*1.7)*s,n.rotation.z=Math.sin(t*1.1+e)*.08},Pa=(n,t,e,i=5,s=2.3,o=1)=>{let r=mt(o),a=[];for(let l=0;l<i;l++){let c=_y(n,vf[(l+o)%vf.length]);c.position.set(t+(r()-.5)*.9,s+r()*.5,e+(r()-.5)*.4),a.push([c,c.position.y])}return l=>a.forEach(([c,h],d)=>by(c,l,d+o,h,.05))};var k3=(()=>{let n=[];for(let t of[-1,1])for(let e of[0,1])for(let i=0;i<5;i++)n.push([t*(2.9+e*.75),-2+i*.8,t*-Math.PI/2]);return n})();var If=(n,t,e,i=2)=>{n.add(M(i,.08,.5,v("#A87A52"),t,.5,e)),n.add(M(i,.5,.08,v("#A87A52"),t,.8,e-.24));for(let s of[-1,1])n.add(M(.08,.5,.45,v("#3A3A44"),t+s*(i/2-.15),.25,e))};var Ia=(n,t,e)=>{n.add(M(.12,3,.12,v("#4A4A54",{metalness:.5}),t,1.5,e)),n.add(M(1.3,.9,.06,v("#F4F0E4"),t,3.05,e+.1)),n.add(M(.5,.36,.07,v("#C9361F"),t,2.85,e+.11));let i=new x(new Be(.23,.02,8,24),v("#E0602A"));i.rotation.x=Math.PI/2,i.position.set(t,2.68,e+.38),n.add(i)};tt.tiendaIn=(n,t)=>{n.background=new K("#07060E");let e=t.col||"#C8602E",i=new x(new et(3.4,4.4),v("#3A3448",{roughness:1}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);let s=v(e,{roughness:.9,side:he,emissive:e,emissiveIntensity:t.glow??.12});s.depthWrite=!1;for(let l of[-1,1]){let c=M(.03,2.58,4.4,s,l*.82,1,0);c.rotation.z=l*.675,n.add(c)}let o=new Io;o.moveTo(-1.65,0),o.lineTo(1.65,0),o.lineTo(0,2.05),o.lineTo(-1.65,0);let r=new x(new ia(o),s);r.position.z=-2.2,n.add(r);let a=M(.02,1.9,.01,v("#3A2A22"),0,.95,-2.18);n.add(a),n.add(new ct("#FFC890","#2A2440",t.dim?.25:.55))};var Ry=(n,t,e,i,s=0,o=.05,r=.1)=>(n.add(i),()=>{let a=dy(t[e]);i.position.set(a.x+s,a.y+o,a.z+r)});var Fy=(n,t,e)=>{let i=e.map(([o,,r,a=1.6,,l=60])=>py(n,o,a,r,l)),s=e.map(([,o])=>typeof o=="number"?o:Ha(t,o));return(o,r)=>i.forEach((a,l)=>Rh(a,o,s[l],e[l][4]??(l+1<s.length?s[l+1]-.1:1e9),r))};var Cy={amanecer:{exposure:1.02,bloom:.38,vig:.5},dia:{exposure:1,bloom:.32,vig:.45},tarde:{exposure:1,bloom:.45,vig:.55},tormenta:{exposure:.95,bloom:.35,vig:.65},noche:{exposure:1.05,bloom:.55,vig:.62}},Py={W:[[0,1.8,8.5],[0,1.25,0],[0,1.7,7.6],[0,1.2,0]],M:[[0,1.4,5],[0,1.1,0],[0,1.4,4.5],[0,1.1,0]],C:[[0,1.45,3.3],[0,1.25,0],[0,1.45,2.9],[0,1.28,0]]};var Iy=n=>n.ambo&&n.ambo.mode||(n.amb==="barco"&&n.ambo&&n.ambo.storm?"tormenta":n.ambo&&n.ambo.night?"noche":"dia"),Dy=(n,t,e,i,s=2.2)=>{let o={y:Yo,w:cy,p:bh,r:(l,c,h,d)=>Yo(l,c,h,d,Ey),b:(l,c,h,d)=>Yo(l,c,h,d,yy)},r=e.map(([l,,c="y",h=i,d=s])=>o[c](n,l,d,h)),a=e.map(([,l])=>typeof l=="number"?l:Ha(t,l));return(l,c)=>r.forEach((h,d)=>{let f=e[d][5],u=typeof f=="number"&&f!==1?f:f||d+1>=a.length?99:a[d+1]-.15;Rh(h,l,a[d],u,c)})},Hy=n=>n.traverse(t=>{t.isMesh&&t.renderOrder>=4&&t.material&&t.material.isMeshBasicMaterial&&t.material.map&&!t.userData.noDim&&t.material.color.set("#CFC9BE")}),xy=(n,t,e)=>({amb:n.amb||"playa",ambo:n.ambo||{},fov:n.fov||32,atores:n.A||[],look:{...Cy[Iy(n)],...n.look||{}},lookFn:n.lookFn,extra:(i,s,o)=>{let r=n.L?Dy(i,t,n.L,n.lp||[0,2.25,0],n.lw||1.6):null,a=n.H?Fy(i,t,n.H):null,l=n.P?My(i,t,n.P):null,c=n.x?n.x(i,o,s):null;return Hy(i),{update:(h,d,f)=>{n.shake&&my(f,n.shake(h),h),r&&r(h,f),a&&a(h,f),l&&l(h,f),c&&c(h,f,d)}}},c:n.cam||n.c||Py.M,k:n.k??1,range:n.range,blur:n.blur});var Ly=(n,t,e)=>ry(n,t,e.map(i=>(s,o)=>xy(i(s,o),o,s)));tt.gim=(n,t={})=>{n.background=new K("#0C0A1E"),n.fog=new dt("#140E2C",.03);let e=Ze(30,30,"#A8743E");n.add(e);let i=new x(new na(1.75,1.83,48),new Gt({color:"#F4F0E4",transparent:!0,opacity:.55}));i.rotation.x=-Math.PI/2,i.position.set(0,.012,0),n.add(i);let s=M(.08,.005,30,new Gt({color:"#F4F0E4",transparent:!0,opacity:.45}),0,.012,0,!1);s.rotation.y=Math.PI/2,n.add(s);let o=v("#2E3A6A",{roughness:.9});n.add(M(30,8,.3,o,0,4,-6.2));for(let g of[-1,1])n.add(M(.3,8,30,o,g*9.5,4,0));n.add(M(30,1.1,.32,v("#C9361F"),0,.55,-6.05));for(let g of[-1,1])Ia(n,g*5.6,-6);bh(n,["FIESTA DE FIN DE CURSO"],5.4,[0,4.6,-6]),t.globos!==!1&&(Pa(n,-3.6,-5.4,6,2.9,1),Pa(n,3.6,-5.4,6,2.9,3),Pa(n,-7.5,-3.5,5,2.6,5),Pa(n,7.5,-3.5,5,2.6,2));let r=new it;r.add(M(1.8,.95,.7,v("#1A1A24",{metalness:.3}),0,.47,0)),r.add(M(1.8,.04,.7,v("#3A3A48"),0,.96,0));let a=ne(1.6,.18,"#5AC8FF",1.4);a.position.set(0,.7,.36),r.add(a);for(let g of[-1,1])r.add(M(.55,1.3,.5,v("#14141A"),g*1.3,.65,0));r.position.set(3.4,0,-2.6),n.add(r);let l=new pt({color:"#E8ECF4",metalness:.95,roughness:.18,emissive:"#5A5A7A",emissiveIntensity:.35,flatShading:!0}),c=new x(new Lo(.42,2),l);c.position.set(0,4.6,-.6),n.add(c),n.add(M(.02,2.5,.02,v("#888"),0,6.1,-.6,!1)),n.userData.bola=c;let h=mt(5),d=[],f=["#FF5A9A","#5AC8FF","#F2C14E","#B48AE8","#FFFFFF"];for(let g=0;g<46;g++){let E=Lt(f[g%5],.16+h()*.14,.8),m=h();m<.55?E.position.set((h()-.5)*17,.8+h()*6,-6):E.position.set((m<.78?-1:1)*9.3,.8+h()*6,-5+h()*8),E.userData.p=h()*6,n.add(E),d.push(E)}if(n.userData.dots=d,t.gente!==!1){let g=[],E=mt(12);for(let m=0;m<3;m++)for(let p=0;p<18;p++){let T=-7.5+p*.88+m%2*.4+(E()-.5)*.2;Math.abs(T-3.4)<1.6&&m===0||g.push([T,-3.4-m*.8,0])}for(let m of[-1,1])for(let p=0;p<2;p++)for(let T=0;T<6;T++)g.push([m*(4.6+p*.9+T%2*.3),-2.2+T*1,0]);as(n,g,{h:1.55,tint:t.oscuro?"#2A2A40":"#C8C0E8",raised:t.raised??.25,jump:t.salta??.05})}if(t.oscuro){n.add(new ct("#2A3060","#0A0A14",.22)),l.emissiveIntensity=.05;return}n.add(new ct("#9A8AE8","#2A1A3A",.75));for(let[g,E]of[[-5,"#FF5A9A"],[5,"#5AC8FF"],[0,"#B48AE8"]]){let m=new It(E,10,14,1.4);m.position.set(g,4.5,-2.5),n.add(m)}let u=new an("#FFE8D0",t.foco?18:40,22,.9,.6,1.2);if(u.position.set(0,9,5),u.target.position.set(0,0,-1),u.castShadow=!0,n.add(u,u.target),t.foco){let g=t.focoX??0,E=t.focoZ??.2,m=new an("#FFF6E0",90,14,.22,.4,1.1);m.position.set(g,8,E+3),m.target.position.set(g,0,E),m.castShadow=!0,n.add(m,m.target);let p=new x(new Ge(1.25,40),new Gt({color:"#FFF6E0",transparent:!0,opacity:.28,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(g,.015,E),n.add(p),n.userData.foco=[m,p]}};tt.bano=(n,t={})=>{n.background=new K("#C8D8DC"),n.fog=new dt("#C8D8DC",.04),n.add(ke(14,14,"#DDE6EA","#C8D2D8",12));let e=ut(512,512,a=>{a.fillStyle="#CFE6E4",a.fillRect(0,0,512,512),a.strokeStyle="#A8C4C2",a.lineWidth=4;for(let l=0;l<=8;l++)a.beginPath(),a.moveTo(l*64,0),a.lineTo(l*64,512),a.moveTo(0,l*64),a.lineTo(512,l*64),a.stroke()});e.wrapS=e.wrapT=we,e.repeat.set(4,1.5);let i=new x(new et(14,5),new pt({map:e,roughness:.5}));i.position.set(0,2.5,-1.4),i.receiveShadow=!0,n.add(i),n.add(M(1.4,1.95,.06,v("#8A9098",{metalness:.6}),0,1.72,-1.36));let s=new x(new et(1.28,1.82),new pt({color:"#B8D2E0",metalness:.9,roughness:.08,emissive:"#5A7A8A",emissiveIntensity:.35}));s.position.set(0,1.72,-1.32),n.add(s),n.add(M(1.1,.16,.55,v("#F4F6F8",{roughness:.3}),0,.86,-1.1)),n.add(M(.3,.78,.3,v("#E8ECEE"),0,.39,-1.2));let o=M(.05,.2,.05,v("#B8BCC4",{metalness:.8}),0,1.02,-1.28);n.add(o);for(let a of[-1,1])for(let l=0;l<2;l++)n.add(M(.06,2.1,1.2,v("#6AA8C8"),a*(2+l*1.3),1.05,-.7));let r=ne(2.4,.14,"#F4FAFF",1.6);r.position.set(0,3.2,-1.3),n.add(r),n.add(new ct("#F4FAFF","#8A9AA0",1.1)),n.add(Ct("#F4FAFF",1.6,[2,6,5],8,30))};tt.pasilloI=(n,t={})=>{n.background=new K("#2A2438"),n.fog=new dt("#3A3048",.05),n.add(ke(8,60,"#B8B0A0","#A89F8E",30));let e=v("#D8CFB8",{roughness:.9});for(let c of[-1,1])n.add(M(.3,4,60,e,c*2.6,2,-20));n.add(M(6,.3,60,v("#C8C0AA"),0,4,-20));let i=["#4A86C7","#36AEA2","#E8667F","#F2C14E","#7F6BC4"];for(let c=0;c<26;c++)for(let h of[-1,1]){let d=2-c*.62,f=i[(c+(h>0?2:0))%5];n.add(M(.42,1.9,.58,v(f,{roughness:.5,metalness:.2}),h*2.22,.95,d));for(let u=0;u<3;u++)n.add(M(.01,.02,.3,v("#1A1A24"),h*2,1.55+u*.06,d,!1))}for(let c=0;c<7;c++){let h=ne(1,.6,"#FFF0D8",1.3);h.rotation.x=Math.PI/2,h.position.set(0,3.84,1-c*4),n.add(h)}let s=new it;s.add(M(2.4,2.8,.2,v("#6A3AB8"),0,1.4,0));let o=ne(2,2.4,"#FFB2E0",1.6);o.position.set(0,1.35,.12),s.add(o);let r=Vo(["GIMNASIO"],1.6,{bg:"#F2C14E",fg:"#2A2A34"});r.position.set(0,3.2,.12),s.add(r),s.position.set(0,0,-16),n.add(s);let a=new It("#FF8AD0",6,10,1.4);a.position.set(0,2,-15),n.add(a),n.add(new ct("#FFF0D8","#6A5A48",.9));let l=new It("#FFF0D8",9,12,1.4);l.position.set(0,3.5,1),n.add(l)};tt.estudio=(n,t={})=>{n.background=new K("#E8E4DC"),n.fog=new dt("#E8E4DC",.035),n.add(Ze(20,20,"#C89A62")),n.add(M(20,5,.3,v("#F4F0E8"),0,2.5,-3.6));let e=new x(new et(9,2.2),new pt({color:"#C8DCE8",metalness:.85,roughness:.1,emissive:"#7A8A9A",emissiveIntensity:.3}));e.position.set(0,1.5,-3.44),n.add(e),n.add(M(9,.05,.05,v("#B8BCC4",{metalness:.8}),0,1.05,-3.2));let i=Vo(["UNIVERSIDAD DE OXFORD \xB7 2015"],3.6,{bg:"#2F5A9A",fg:"#FFFFFF"});i.position.set(0,3.25,-3.4),n.add(i),n.add(new ct("#FFFFFF","#B8A890",1.05)),n.add(Ct("#FFF4E0",2,[-5,8,6],10,40))};var By=(n,t,e,i="14")=>{let s=new it,o=v("#4A5060",{metalness:.6,roughness:.4}),r=new pt({color:"#BFE0F0",transparent:!0,opacity:.28,roughness:.05,metalness:.3});s.add(M(2.8,.08,1.2,o,0,2.35,-.1));for(let f of[-1,1])s.add(M(.08,2.35,.08,o,f*1.35,1.17,-.6));let a=new x(new et(2.6,1.9),r);a.position.set(0,1.25,-.62),s.add(a);let l=new x(new et(1,1.9),r);l.rotation.y=Math.PI/2,l.position.set(-1.35,1.25,-.15),s.add(l),s.add(M(1.8,.06,.4,v("#8E6242"),.2,.5,-.4));for(let f of[-1,1])s.add(M(.06,.5,.3,o,.2+f*.8,.25,-.4));let c=ne(.9,1.4,"#F2A8C8",.9);c.position.set(.9,1.3,-.6),s.add(c);let h=M(.06,2.8,.06,o,1.6,1.4,.3);s.add(h);let d=Rt(ge(["BUS "+i],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:420,h:150}),.55,.2);return d.position.set(1.6,2.6,.34),s.add(d),s.position.set(t,0,e),n.add(s),s},Uy=(n,t,e)=>{let i=new it;i.add(M(1.7,2.1,1.2,v("#2E7D6A",{roughness:.6}),0,1.05,0)),i.add(M(1.9,.1,1.5,v("#C9361F"),0,2.2,.15));let s=ne(1.2,.7,"#FFE9B8",1.2);s.position.set(0,1.35,.61),i.add(s);let o=mt(3);for(let a=0;a<8;a++)i.add(M(.22,.3,.02,v(["#F2C14E","#E8667F","#4A86C7","#5FB04A"][a%4]),-.7+a%4*.46,.55+Math.floor(a/4)*.36,.62,!1));let r=Rt(ge(["QUIOSCO"],{bg:"#FBF7EC",fg:"#2E7D6A",size:90,w:520,h:150}),.9,.26);return r.position.set(0,2.42,.75),i.add(r),i.position.set(t,0,e),n.add(i),i};tt.parada=(n,t={})=>{tt.barrio(n,{dusk:!t.dia,...t}),By(n,t.enfrente?.4:-1,-.85,t.enfrente?"27":"14"),t.enfrente||Uy(n,3.6,-.9);let e=Vo(["INSTITUTO"],2.4,{bg:"#2F5A9A",fg:"#FFFFFF"});e.position.set(-4.5,3.6,-2.2),n.add(e);for(let s of[-6,6]){let o=new it;o.add(M(.08,3.6,.08,v("#3A3E48",{metalness:.6}),0,1.8,0));let r=Lt("#FFE2A8",.7,.9);r.position.y=3.6,o.add(r),o.position.set(s,0,.9),n.add(o)}let i=new It("#FFD9A0",6,8,1.4);i.position.set(-1,2.6,.4),n.add(i)};tt.patio=(n,t={})=>{n.background=new K("#9FC8E8"),n.fog=new dt("#CFE0EE",.02),Xt(n,-100,400,200,[[0,"#6FA7D8"],[.6,"#CFE0E8"],[1,"#FFE7BE"]]),n.add(ke(40,40,"#C8BCA8","#B8AC98",20)),n.add(M(30,6,.4,v("#E8D2B0"),0,3,-5.5));for(let i=0;i<9;i++)for(let s=0;s<2;s++){let o=ne(1.2,.9,"#BFE0F0",.4);o.position.set(-8+i*2,2.2+s*2,-5.28),n.add(o)}let e=Vo(["INSTITUTO"],2.6,{bg:"#2F5A9A",fg:"#FFFFFF"});e.position.set(0,5.3,-5.25),n.add(e),Ia(n,-5.5,-5.1),Ia(n,5.5,-5.1);for(let i of[-8,8])de(n,i,-3.5,1.2,["#2E4F2C","#3B6636","#55813F","#A9B65A"],Math.abs(i));n.add(new ct("#E9EEFF","#6A5A4A",1.05)),n.add(Ct("#FFF0D8",2.6,[-10,14,10],14,50))};var Ny=(n,t,e,i=1)=>{let s=new it;s.add(M(.3*i,.3*i,.3*i,v("#C9361F"),0,.15*i,0)),s.add(M(.08*i,.3*i,.08*i,v("#6A4224"),0,.4*i,0)),[[.55,.6,.55],[.45,.55,.95],[.32,.45,1.3]].forEach(([l,c,h])=>{let d=new x(new Pe(l*i,c*i,14),v("#2E7D4A",{roughness:.8}));d.position.y=h*i,d.castShadow=!0,s.add(d)});let o=Rt(lh("\u2605","#F2C14E",160),.3*i,.24*i);o.position.y=1.62*i,s.add(o);let r=[],a=mt(3);for(let l=0;l<16;l++){let c=a()*6.28,h=.45+a()*1,d=(1.4-h)*.42,f=Lt(["#FF5A5A","#F2C14E","#5AC8FF","#FFFFFF"][l%4],.12*i,.9);f.position.set(Math.cos(c)*d*i,h*i,Math.sin(c)*d*i+.05),s.add(f),r.push(f)}return s.position.set(t,0,e),n.add(s),s.userData.L=r,s},_h=(n,t,e,i,s,o="#F2C14E",r=.18)=>{for(let l=0;l<=26;l++){let c=l/26,h=Lt(l%2?o:"#E8344A",.14,.85);h.position.set(t+(e-t)*c,i-Math.sin(c*Math.PI)*r,s),n.add(h)}},Oy=()=>ut(256,256,n=>{n.clearRect(0,0,256,256),n.strokeStyle="#FFFFFF",n.lineWidth=14,n.lineCap="round";for(let t=0;t<6;t++)n.save(),n.translate(128,128),n.rotate(t*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-100),n.moveTo(0,-60),n.lineTo(-25,-85),n.moveTo(0,-60),n.lineTo(25,-85),n.stroke(),n.restore()});tt.aulaN=(n,t={})=>{tt.aula(n,t),_h(n,-2.2,2.2,3.25,-3.3),_h(n,-6,-2.4,3.5,-3.3,"#5FB04A"),_h(n,2.4,6,3.5,-3.3,"#5FB04A"),Ny(n,-3,-2.6,1.1);let e=Oy();for(let[s,o]of[[3.2,2.8],[3.9,2.2],[4.5,2.9],[-4.2,2.4],[-4.8,1.9]]){let r=Rt(e,.5,.5);r.position.set(s,o,-3.4),r.castShadow=!1,n.add(r)}let i=Rt(ge(["\xA1FELICES FIESTAS!"],{bg:"#C9361F",fg:"#FFFFFF",size:90,w:900,h:150}),2.4,.4);i.position.set(0,3.7,-3.35),n.add(i),gy(n,[0,2.6,1],4,8)};tt.patioN=(n,t={})=>{if(tt.patio(n,t),t.otono){let e=mt(7);for(let i=0;i<60;i++){let s=M(.12,.01,.08,v(["#E8843E","#C9361F","#F2C14E"][i%3]),(e()-.5)*12,.012,(e()-.5)*6,!1);s.rotation.y=e()*3,n.add(s)}If(n,.3,-.6,2)}if(t.nieve){let e=M(40,.03,40,v("#F4F6FA",{roughness:.9}),0,.015,0);e.receiveShadow=!0,n.add(e),n.background=new K("#B8C8DC"),n.fog=new dt("#D8E2EE",.05)}};var V3=Math.PI/180;var zy=(n,t,e)=>{[-1,1].forEach(s=>n.add(M(.08,2,.08,v("#E8E2D2"),t+s*1.1,1,e)));let i=Rt(ge(["META"],{bg:"#E8447A",fg:"#FFFFFF",size:90,w:700,h:150}),2.2,.47);i.position.set(t,2,e),n.add(i)};tt.pista=(n,t={})=>{n.background=new K("#8FC0E8"),n.fog=new dt(t.tarde?"#F2C8A0":"#D8E6EE",.014),Xt(n,-200,700,260,t.tarde?[[0,"#3A3A78"],[.45,"#C86A78"],[.75,"#F29A5A"],[1,"#FFD08A"]]:[[0,"#2E7ACB"],[.6,"#8FC8EE"],[1,"#E8F6FA"]]);let e=mt(t.seed||9),i=["#2E4F2C","#3B6636","#55813F","#A9B65A"],s=new x(new et(300,300),v("#5E9A48",{roughness:1}));if(s.rotation.x=-Math.PI/2,s.receiveShadow=!0,n.add(s),t.parque){let o=new x(new et(200,4.2),v("#C8AA7A",{roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.01,.4),o.receiveShadow=!0,n.add(o);for(let r=0;r<70;r++){let a=-60+r*1.9+e()*1.2;de(n,a,-3.2-e()*7,1.2+e()*.7,i,r),r%2&&de(n,a+.8,4.2+e()*5,1.1+e()*.6,i,r+90)}for(let r=0;r<12;r++)If(n,-40+r*7,-2.4,1.6)}else{let o=ut(1024,256,l=>{l.fillStyle="#C8553A",l.fillRect(0,0,1024,256);let c=mt(2);for(let h=0;h<3e3;h++)l.fillStyle=`rgba(80,20,10,${c()*.18})`,l.fillRect(c()*1024,c()*256,2,2);l.fillStyle="#F4F0E8";for(let h=0;h<=5;h++)l.fillRect(0,8+h*48,1024,4)});o.wrapS=we,o.repeat.set(30,1);let r=new x(new et(200,6),new pt({map:o,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(0,.01,.3),r.receiveShadow=!0,n.add(r);for(let l=0;l<5;l++){let c=M(80,.45,.9,v(["#2F5A9A","#3A6AB0"][l%2],{roughness:.7}),0,.22+l*.45,-5.2-l*.9);c.receiveShadow=!0,n.add(c)}let a=[];for(let l=0;l<5;l++)for(let c=0;c<70;c++)e()<(t.lleno?.85:.5)&&a.push([-34+c+e()*.4,-5.2-l*.9,.45+l*.45]);as(n,a,{h:1.3,seed:3,raised:.45});for(let l=0;l<18;l++)de(n,-60+l*7+e()*2,-12-e()*6,1.6+e()*.8,i,l);if(t.meta!==void 0){let l=ut(64,512,h=>{for(let d=0;d<32;d++)for(let f=0;f<4;f++)h.fillStyle=(d+f)%2?"#111":"#FFF",h.fillRect(f*16,d*16,16,16)}),c=new x(new et(.5,6),new pt({map:l,roughness:.8}));c.rotation.x=-Math.PI/2,c.position.set(t.meta,.015,.3),n.add(c),zy(n,t.meta,-2.9)}}n.add(new ct("#EAF4FF","#5A6A4A",1)),n.add(Ct(t.tarde?"#FFC890":"#FFF0D0",2.8,[-8,18,8],16,80))};tt.polid=(n,t={})=>{n.background=new K("#1A1E2C"),n.fog=new dt("#2A2E40",.03),n.add(Ze(30,30,"#C8904E"));let e=v("#D8D2C2",{roughness:.9});n.add(M(30,9,.3,e,0,4.5,-8.2));for(let r of[-1,1])n.add(M(.3,9,30,e,r*9.5,4.5,0));n.add(M(30,1.2,.32,v("#2F5A9A"),0,.6,-8.05));for(let r of[-1,1])Ia(n,r*6.6,-7.9);for(let r=0;r<4;r++){let a=M(18,.45,.8,v(["#C9361F","#B02A18"][r%2],{roughness:.7}),0,.22+r*.45,-4.6-r*.8);a.receiveShadow=!0,n.add(a)}let i=mt(t.seed||21),s=[];for(let r=0;r<4;r++)for(let a=0;a<22;a++)i()<(t.vacio?.15:.9)&&s.push([-8.4+a*.8+i()*.2,-4.6-r*.8,.45+r*.45]);as(n,s,{h:1.35,seed:5,raised:t.raised??.6}),bh(n,["OLIMPIADAS DEL INSTITUTO \u{1F3C6}"],4.6,[0,5,-8],{bg:"#2F5A9A"});for(let r=0;r<4;r++)for(let a of[-1,1]){let l=Lt("#FFF6E0",1.2,.8);l.position.set(a*(2+r*2.2),7.4,-3),n.add(l)}n.add(new ct("#FFF6E8","#6A5040",1.15));let o=new an("#FFF2DC",60,26,.9,.6,1.1);o.position.set(1,10,5),o.target.position.set(0,0,-1),o.castShadow=!0,n.add(o,o.target)};var Sf={amb:"terraza",look:{exposure:1.08,bloom:.55,vig:.6}};var Df=(n,t)=>(e={})=>{let i=e.pose;return n({...e,pose:(s,o)=>{t(s),i?i(s,o):s.pose()}})},_f=(n={})=>ay({outfit:"camisa",...n}),nv=Df(n=>Pf({outfit:"abrigo",...n}),mf),wf=Df(n=>Pf({outfit:"reno",...n}),gf);var bf=n=>(t,e,i)=>{let s=n?n(t,e,i):null;return(o,r,a)=>{t.userData.bomb&&t.userData.bomb(o),s&&s(o,r,a)}};var Da=12345,be=()=>(Da=Da*16807%2147483647)/2147483647,Gy=()=>{Da=777;let i=()=>{let A=document.createElement("canvas");return A.width=A.height=1024,[A,A.getContext("2d")]},[s,o]=i(),[r,a]=i(),[l,c]=i(),[h,d]=i();o.fillStyle="#6E625A",o.fillRect(0,0,1024,1024),a.fillStyle="#202020",a.fillRect(0,0,1024,1024),c.fillStyle="#E6E6E6",c.fillRect(0,0,1024,1024),d.fillStyle="#7A7A7A",d.fillRect(0,0,1024,1024);let f=7;for(let A=0;A<8;A++)for(let y=0;y<8;y++){let C=A*128+f,F=y*128+f,w=128-2*f,P=12+be()*10,b=42+be()*18,S=30+be()*12;o.fillStyle=`hsl(${P},${b}%,${S}%)`,o.fillRect(C,F,w,w);let D=o.createRadialGradient(C+w*be(),F+w*be(),4,C+w/2,F+w/2,w);D.addColorStop(0,"rgba(255,220,190,.10)"),D.addColorStop(1,"rgba(0,0,0,.14)"),o.fillStyle=D,o.fillRect(C,F,w,w);let O=200+be()*40;a.fillStyle=`rgb(${O},${O},${O})`,a.fillRect(C,F,w,w);let G=120+be()*50;c.fillStyle=`rgb(${G},${G},${G})`,c.fillRect(C,F,w,w),d.fillStyle="#FFFFFF",d.fillRect(C+3,F+3,w-6,w-6)}for(let A=0;A<9e3;A++){let y=be()*1024,C=be()*1024,F=.6+be()*1.8,w=be()<.5;o.fillStyle=w?"rgba(20,10,5,.25)":"rgba(255,230,200,.18)",o.fillRect(y,C,F,F),a.fillStyle=w?"rgba(0,0,0,.5)":"rgba(255,255,255,.3)",a.fillRect(y,C,F,F)}for(let A=0;A<7;A++){let y=be()*1024,C=be()*1024,F=60+be()*110,w=c.createRadialGradient(y,C,0,y,C,F);w.addColorStop(0,"rgba(25,25,25,.95)"),w.addColorStop(1,"rgba(25,25,25,0)"),c.fillStyle=w,c.fillRect(y-F,C-F,2*F,2*F);let P=o.createRadialGradient(y,C,0,y,C,F);P.addColorStop(0,"rgba(10,10,20,.25)"),P.addColorStop(1,"rgba(10,10,20,0)"),o.fillStyle=P,o.fillRect(y-F,C-F,2*F,2*F)}for(let A=0;A<40;A++){let y=Math.floor(be()*8)*128,C=be()*1024,F=20+be()*40,w=o.createRadialGradient(y,C,0,y,C,F);w.addColorStop(0,"rgba(240,244,255,.85)"),w.addColorStop(1,"rgba(240,244,255,0)"),o.fillStyle=w,o.fillRect(y-F,C-F,2*F,2*F)}d.filter="blur(6px)",d.drawImage(h,0,0),a.filter="blur(2px)",a.drawImage(r,0,0);let u=a.getImageData(0,0,1024,1024).data,[g,E]=i(),m=E.createImageData(1024,1024),p=(A,y)=>u[((y+1024)%1024*1024+(A+1024)%1024)*4]/255;for(let A=0;A<1024;A++)for(let y=0;y<1024;y++){let C=(p(y+1,A)-p(y-1,A))*3.2,F=(p(y,A+1)-p(y,A-1))*3.2,w=Math.hypot(C,F,1),P=(A*1024+y)*4;m.data[P]=(-C/w*.5+.5)*255,m.data[P+1]=(F/w*.5+.5)*255,m.data[P+2]=(1/w*.5+.5)*255,m.data[P+3]=255}E.putImageData(m,0,0);let T=(A,y)=>{let C=new On(A);return C.wrapS=C.wrapT=we,C.repeat.set(14/4,8/4),C.anisotropy=8,C.colorSpace=y?Ne:Xn,C};return new pt({map:T(s,!0),normalMap:T(g),normalScale:new rt(1.3,1.3),roughnessMap:T(l),roughness:1,aoMap:T(h),aoMapIntensity:1,metalness:0})},ky=(n,t)=>new Ye({transparent:!0,depthWrite:!1,blending:rn,side:he,fog:!1,uniforms:{col:{value:new K(n)},k:{value:t},time:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vW; uniform float time;
    void main(){ vY = uv.y; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mv = viewMatrix*w; vV = mv.xyz; vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform vec3 col; uniform float k, time; varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vW;
    void main(){ float f = abs(dot(normalize(vN), normalize(-vV))); f = pow(f, 1.6);
      float a = mix(.18, 1., pow(vY, 1.3)); float n = .78 + .22*sin(vW.y*5.+time*1.1+vW.x*3.)*sin(vW.x*7.-time*.7+vW.z*4.);
      gl_FragColor = vec4(col*k*f*a*n, 1.); }`}),wh=(n,t,e,i,s,o,r)=>{let a=new H(...t),l=new H(...e),c=a.distanceTo(l),h=new Bt(i,s,c,48,12,!0),d=new x(h,ky(o,r));return d.position.copy(a).add(l).multiplyScalar(.5),d.quaternion.setFromUnitVectors(new H(0,1,0),a.clone().sub(l).normalize()),d.renderOrder=8,n.add(d),d},Vy=(n,t,e,i,s)=>{let o=(B,Y)=>{let V=B.attributes.position.count,st=[],W=[],at=B.attributes.position;for(let gt=0;gt<V;gt++){let[Ft,Zt,re]=Y(at.getY(gt));st.push(Ft,Zt,0,0),W.push(1-re,re,0,0)}return B.setAttribute("skinIndex",new Os(st,4)),B.setAttribute("skinWeight",new Jt(W,4)),B},r=(B,Y,V)=>Math.min(1,Math.max(0,(V-B)/(Y-B))),a=o(new Ot(.36,28,18).translate(0,.34,0),B=>[0,1,r(.5,.7,B)*.6]),l=o(new Ot(.26,26,16).translate(0,.86,0),B=>[0,1,.4+r(.6,.8,B)*.6]),c=o(new Ot(.19,24,16).translate(0,1.27,0),B=>[1,2,r(1.05,1.15,B)]),h=o(new Bt(.018,.028,.52,6).translate(0,.26,0).rotateZ(1.05).translate(-.2,.98,0),()=>[3,3,0]),d=o(new Bt(.018,.028,.52,6).translate(0,.26,0).rotateZ(-1.05).translate(.2,.98,0),()=>[4,4,0]),f=Mh([a,l,c]),u=Mh([h,d]),g=[0,1,2,3,4].map(()=>new _o);g[1].position.set(0,.6,0),g[2].position.set(0,.5,0),g[3].position.set(-.2,.38,0),g[4].position.set(.2,.38,0),g[0].add(g[1]),g[1].add(g[2],g[3],g[4]),g[0].updateMatrixWorld(!0);let E=new $r(g),m=new it;m.add(g[0]);let p=new pt({color:"#FFF8F2",roughness:.72,metalness:0}),T=v("#4A3020",{roughness:.9}),A=new So(f,p),y=new So(u,T);for(let B of[A,y])B.bind(E),B.castShadow=B.receiveShadow=!0,B.frustumCulled=!1,m.add(B);let C=g[2],F=v("#15151A",{roughness:.4});for(let B of[-.065,.065]){let Y=new x(new Ot(.024,10,8),F);Y.position.set(B,.22,.165),C.add(Y)}let w=new x(new Pe(.035,.2,10),v("#F07A1A",{roughness:.6}));w.rotation.x=Math.PI/2,w.position.set(0,.17,.26),C.add(w);for(let B=0;B<5;B++){let Y=-.6+B*.3,V=new x(new Ot(.015,8,6),F);V.position.set(Math.sin(Y)*.09,.08-Math.abs(Y)*.03+.02,.18-Math.abs(Y)*.02),V.position.y=.1-Math.cos(Y)*0-.02*Math.abs(B-2),C.add(V)}let P=new x(new Be(.17,.045,10,24),v("#C8282E",{roughness:.8}));P.rotation.x=Math.PI/2,P.position.set(0,0,0),C.add(P);let b=M(.09,.32,.03,v("#C8282E",{roughness:.8}),.1,-.14,.17);b.rotation.z=.2,C.add(b);let S=v("#1A1A22",{roughness:.5}),D=new x(new Bt(.21,.21,.025,24),S);D.position.y=.36,C.add(D);let O=new x(new Bt(.13,.14,.24,24),S);O.position.y=.48,C.add(O);let G=new x(new Bt(.142,.142,.04,24),v("#2E7D4A"));G.position.y=.4,C.add(G);for(let B of[1,2]){let Y=g[B];for(let V=0;V<3;V++)if(B===1){let st=new x(new Ot(.022,8,6),F);st.position.set(0,.14+V*.1,.25-Math.abs(V-1)*.015),Y.add(st)}}return m.traverse(B=>{B.isMesh&&(B.castShadow=!0)}),m.position.set(t,0,e),m.scale.setScalar(i),m.rotation.y=s,n.add(m),B=>{g[1].rotation.z=Math.sin(B*1.7)*.07,g[1].rotation.x=Math.sin(B*1.1)*.04,g[2].rotation.z=Math.sin(B*1.7+.7)*.12,g[2].rotation.y=Math.sin(B*.8)*.3,g[4].rotation.z=-.15+Math.max(0,Math.sin(B*7))*.55,g[3].rotation.z=Math.sin(B*1.3)*.12}},Rf=(n,t,e={})=>{let i=new x(new et(14,8),Gy());i.rotation.x=-Math.PI/2,i.position.set(0,.006,-.5),i.receiveShadow=!0,n.add(i);let s=new Gn("#B4C6FF",2.2);s.position.set(-4.5,7,-8),s.target.position.set(0,0,-.4),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:30}),s.shadow.bias=-5e-4,s.shadow.normalBias=.02,s.shadow.camera.updateProjectionMatrix(),n.add(s,s.target);let o=new x(new Ot(5,32,16),new Gt({color:new K(2.2,2.3,2.6),fog:!1}));o.position.set(-42,34,-150),n.add(o);let r=Lt("#AFC2FF",60,.55);r.position.copy(o.position),r.material.fog=!1,n.add(r);let a=v("#1E1E26",{metalness:.7,roughness:.35}),l=-2.35,c=-1.45;n.add(M(.07,2.9,.07,a,l,1.45,c)),n.add(M(.34,.06,.34,a,l,2.92,c));let h=new x(new tn(.22,.26,.22),new Gt({color:new K(3.2,2.2,1.2)}));h.position.set(l,2.76,c),n.add(h);let d=Lt("#FFC07A",1.3,.8);d.position.set(l,2.76,c),n.add(d);let f=new an("#FFB868",22,9,.52,.75,1.6);f.position.set(l,2.7,c),f.target.position.set(l+.55,0,c+.7),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),f.shadow.bias=-6e-4,n.add(f,f.target);let u=wh(n,[l,2.66,c],[l+.55,.02,c+.7],.06,1.45,"#FFB870",.32),g=new H(-4.5,7,-8).normalize(),E=wh(n,[-3+g.x*9,2.4+g.y*9,-2.6+g.z*9],[-1.2,0,-.3],.9,1.6,"#8EA6FF",.075),m=wh(n,[.8+g.x*9,2.4+g.y*9,-3.2+g.z*9],[2.4,0,-.9],.6,1.2,"#8EA6FF",.06),p=1800,T=new xi(new Lo(.011,0),new Gt({color:"#FFFFFF"}),p);Da=99;let A=[];for(let Y=0;Y<p;Y++)A.push([(be()-.5)*12,be()*6,4.5-be()*9,.35+be()*.5,be()*6.28]);n.add(T);let y=500,C=new xi(new Ot(.006,6,4),new Gt({color:new K(2.4,1.7,1),transparent:!0,opacity:.8,blending:rn,depthWrite:!1}),y),F=[];for(let Y=0;Y<y;Y++){let V=be(),st=Math.sqrt(be())*(.06+V*1.35),W=be()*6.28;F.push([V,st,W,be()*6.28])}n.add(C);let w=[[[-4.4,3.6,.3],[1.2,3.1,-1.95]],[[-4.4,3.6,.3],[3.4,3.15,-1.95]],[[-4.4,3.7,-.6],[4.2,3.25,-1]]],P=70*w.length,b=new xi(new Ot(.03,10,8),new Gt({color:"#FFFFFF"}),P),S=[],D=new Le;w.forEach(([Y,V])=>{for(let st=0;st<70;st++){let W=st/69,at=[Y[0]+(V[0]-Y[0])*W,Y[1]+(V[1]-Y[1])*W-Math.sin(W*Math.PI)*.3,Y[2]+(V[2]-Y[2])*W];D.position.set(...at),D.updateMatrix(),b.setMatrixAt(S.length,D.matrix),S.push(be()*6.28)}});let O=new K;for(let Y=0;Y<P;Y++)b.setColorAt(Y,O.setRGB(2.6,1.9,1.1));n.add(b);let G=Vy(n,e.mnx??1.7,e.mnz??-1.5,.95,-.45),B=new H;return(Y,V,st)=>{let W=st??Y;for(let at of[u,E,m])at.material.uniforms.time.value=W;for(let at=0;at<p;at++){let[gt,Ft,Zt,re,$]=A[at];D.position.set(gt+Math.sin(W*.9+$)*.15,((Ft-W*re)%6+6)%6,Zt);let lt=V?D.position.distanceTo(V.position):9;D.scale.setScalar(lt<2.2?.001:Math.min(1,(lt-2.2)/1.5)),D.updateMatrix(),T.setMatrixAt(at,D.matrix)}T.instanceMatrix.needsUpdate=!0;for(let at=0;at<y;at++){let[gt,Ft,Zt,re]=F[at],$=(gt+W*.015*Math.sin(re))%1,lt=Zt+W*.12,Pt=2.66-$*2.6,yt=$;D.position.set(l+.55*yt+Math.cos(lt)*Ft,Pt+Math.sin(W*.7+re)*.03,c+.7*yt+Math.sin(lt)*Ft),D.scale.setScalar(1),D.updateMatrix(),C.setMatrixAt(at,D.matrix)}C.instanceMatrix.needsUpdate=!0;for(let at=0;at<P;at++){let gt=.55+.45*Math.max(0,Math.sin(W*2.2+S[at]*3));b.setColorAt(at,O.setRGB(1.7*gt,1.25*gt,.75*gt))}b.instanceColor.needsUpdate=!0,G(W)}},Ff={exposure:1.08,bloom:.45,bloomT:.85,vig:.5};Ly(uy(0),["guantes"],[(n,t)=>{let e=Ha(t,"beso");return{...Sf,look:Ff,A:[wf({eyes:[[0,"happy"],[e,"shut"]],move:i=>[-.45+Oo(e-.5,e,i)*.3,0,-.6],pose:(i,s)=>i.pose({armL:[12,8],armR:[10,6],lean:s>e-.3?-8:0})}),_f({x:.4,z:-.55,eyes:[[0,"look"],[e+.2,"wide"]]})],c:[[-1.5,1.95,4.9],[.25,1.3,-1],[-.5,1.75,3.5],[.05,1.4,-.8]],range:4,blur:7,H:[[["FELIZ NAVIDAD \u{1F384}"],"feliz",[-.4,2.3,-.5],1.3,e]],x:bf((i,s)=>{let o=Rf(i,s),r=Tf(s[1]),a=Ay(i,.3);return(l,c,h)=>{o(l,c,t+l),r(l>e?.2:0),a.visible=l>e,a.position.set(.2,2.1+(l-e)*.1,-.4),a.scale.setScalar(Ty(l,100))}})}},(n,t)=>({...Sf,look:Ff,A:[wf({x:-.15,z:-.6,eyes:[[0,"happy"]],pose:e=>e.pose({armL:[12,8],armR:[62,92],head:4,lean:-6})}),_f({x:.35,z:-.55,eyes:[[0,"happy"]]})],c:[[.9,1.55,2.6],[.1,1.5,-.6],[-.3,1.6,2.3],[.1,1.55,-.6]],range:3.2,blur:7,L:[[["\u{1F525} POR FIN, CALENTITAS"],"calentitas","y",[.1,2.3,-.5],1.5,1]],x:bf((e,i)=>{let s=Rf(e,i),o=pf(.3),r=Ry(e,i,0,o,0,0,.1),a=Tf(i[1]);return(l,c)=>{s(l,c,t+l),r(l),a(.2)}})})]);var Wy={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;
  float lu(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;
    c=mix(c,c*c*(3.-2.*c),.38);
    float l=lu(c);
    c+=vec3(-.025,.025,.07)*(1.-smoothstep(0.,.5,l))+vec3(.075,.03,-.045)*smoothstep(.42,1.,l);
    c=c*vec3(1.03,1.0,.98)+vec3(.006,.012,.028)*(1.-c);
    c=mix(vec3(lu(c)),c,1.12);
    gl_FragColor=vec4(clamp(c,0.,1.),1.);}`};function Xy(n){n.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;(Array.isArray(e)?e:e?[e]:[]).forEach(i=>{for(let s in i){let o=i[s];o&&o.isTexture&&o.dispose()}i.dispose()}),t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.film=(async()=>{await Promise.all(["900 40px Fraunces","700 40px Caveat","700 40px Inter","800 40px Inter","600 40px Inter","700 40px 'IBM Plex Mono'","600 40px 'IBM Plex Mono'"].map(o=>document.fonts.load(o))).catch(()=>{});let n=new ua(document.getElementById("film3d"));n.composer.addPass(new Ei(Wy));let t=-1,e=null,i=o=>{let r=Zo.findIndex(([,a,l])=>o>=a&&o<l);return r<0&&(r=Zo.length-1),r},s=n.render.bind(n);n.render=o=>{let r=i(o);if(r!==t){e&&(Xy(e.scene),n.r.renderLists.dispose()),window.__srv=1+r*7919;let[a,l,c]=Zo[r];e=a(l,c),n.shots=[e],t=r}s(o)},window.addEventListener("hf-seek",o=>n.render(o.detail.time)),n.render(0)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

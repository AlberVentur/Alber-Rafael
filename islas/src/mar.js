// Mar: olas Gerstner, absorción Beer-Lambert, reflejo plano, espuma y translucidez de crestas.
import * as T from "../lib/three.js";
// Parámetros ajustables. Cada ola: [dirección x, dirección z, longitud (m), amplitud (m), empuje horizontal 0-1]
export const OLAS = [[.8, .6, 138, 1.15, .75], [.97, -.24, 86, .72, .7], [.35, .94, 51, .42, .6], [-.55, .83, 29, .2, .5]];
export const AGUA = { absorcion: [.25, .058, .036], translucidez: .55, reflejo: .86, espuma: 1 };
const gl = x => { const s = String(x); return /[.e]/.test(s) ? s : s + "."; }, W = OLAS.map(([x, z, l, a, q]) => { const m = Math.hypot(x, z), k = 2 * Math.PI / l; return { x: x / m, z: z / m, k, w: Math.sqrt(9.8 * k), a, q }; });
const SUMA = W.map(o => `f=dot(p,vec2(${gl(o.x)},${gl(o.z)}))*${gl(o.k)}-uT*${gl(o.w)};s=sin(f);c=cos(f);`);
// Devuelve la altura (y), el empuje (xz) o la pendiente de la superficie
const GL_OLA = `vec3 ola(vec2 p){vec3 o=vec3(0.);float f,s,c;${W.map((o, i) => SUMA[i] + `o+=vec3(${gl(o.x * o.a * o.q)}*c,${gl(o.a)}*s,${gl(o.z * o.a * o.q)}*c);`).join("")}return o;}
vec3 pend(vec2 p,float d){vec3 o=vec3(0.);float f,s,c,k;${W.map((o, i) => SUMA[i] + `k=exp(-d*${gl(o.k * .011)});o+=vec3(${gl(o.x * o.a * o.k)}*c*k,${gl(o.a)}*s,${gl(o.z * o.a * o.k)}*c*k);`).join("")}return o;}`;
export function alturaOla(x, z, t, fuerza, sal = {}) { let y = 0, px = 0, pz = 0; for (const o of W) { const f = (x * o.x + z * o.z) * o.k - t * o.w; y += o.a * Math.sin(f); const c = o.a * o.k * Math.cos(f); px += o.x * c; pz += o.z * c; } sal.y = y * fuerza; sal.px = px * fuerza; sal.pz = pz * fuerza; return sal; }
function malla() { const n = 190, P = new Float32Array((n + 1) ** 2 * 3), I = []; let k = 0; const g = u => Math.sign(u) * (Math.abs(u) * 260 + Math.pow(Math.abs(u), 4.2) * 6900); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { P[k++] = g(i / n * 2 - 1); P[k++] = g(j / n * 2 - 1); P[k++] = 0; } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + 1, a + n + 2, a, a + n + 2, a + n + 1); } const G = new T.BufferGeometry(); G.setAttribute("position", new T.BufferAttribute(P, 3)); G.setIndex(I); return G; }
export function crearMar(escena, U, GCIELO, api) {
  const UM = { ...U, uMar: { value: new T.Color() }, uFon: { value: new T.Color(0xc8b184) }, uAlt: { value: null }, uTam: { value: 1 }, uHun: { value: 0 }, uNieb: { value: 0 }, uOnda: { value: new T.Vector4(0, 0, -1, 0) }, uRef: { value: AGUA.reflejo }, uOla: { value: 1 }, uAbs: { value: new T.Vector3(...AGUA.absorcion) }, uBL: { value: 1 }, uSss: { value: AGUA.translucidez }, uEsp: { value: 1 }, uEst: { value: Array.from({ length: 5 }, () => new T.Vector4(0, 0, 0, 1)) }, uEsF: { value: [0, 0, 0, 0, 0] } };
  const HON = `uniform sampler2D uAlt;uniform float uTam,uHun,uOla;float hondo(vec2 p){vec2 u=p/uTam+.5;float h=-30.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)h=texture2D(uAlt,u).r*40.-30.;return h-uHun*40.;}`;
  const mar = new T.Reflector(malla(), { textureWidth: 512, textureHeight: 1024, clipBias: .003, multisample: 0, shader: { name: "Mar", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
    vertexShader: `varying vec3 w;varying vec2 vO;varying vec4 vRe;varying float vF;uniform mat4 textureMatrix;uniform float uT;${HON}${GL_OLA}
void main(){vec4 p=modelMatrix*vec4(position,1.);vO=p.xz;float d=distance(p.xz,cameraPosition.xz);vF=uOla*mix(.12,1.,smoothstep(0.,-15.,hondo(p.xz)));p.xyz+=ola(p.xz)*vF*exp(-d*.0009);w=p.xyz;vRe=textureMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: GCIELO + HON + GL_OLA + `varying vec3 w;varying vec2 vO;varying vec4 vRe;varying float vF;uniform sampler2D tDiffuse;uniform float uRef,uNieb,uBL,uSss,uEsp,uEsF[5];uniform vec3 uMar,uFon,uAbs;uniform vec4 uOnda,uEst[5];
void main(){vec3 v=w-cameraPosition;float L=length(v);v/=L;vec2 p=vO;vec2 a=texture2D(uRui,p*.0045+uT*vec2(.006,.003)).gb,b=texture2D(uRui,p*.021-uT*vec2(.011,.016)).gb,c2=texture2D(uRui,p*.09+uT*vec2(.03,-.02)).gb;float lej=exp(-L*.0011);
vec3 ge=pend(p,L)*vF;vec2 g=(a-.5)*.42+(b-.5)*.38*mix(.3,1.,lej)+(c2-.5)*.3*lej+ge.xz*1.35;vec3 n=normalize(vec3(-g.x,1.,-g.y));float h=hondo(p),luz=dot(uLuz,vec3(.33))*(.25+.75*max(uSol.y,0.));
float F=.02+.98*pow(1.-max(dot(n,-v),0.),5.);vec3 r=reflect(v,n);r.y=abs(r.y);vec3 R=cielo(normalize(r));vec2 pe=vRe.xy/vRe.w+n.xz*vec2(.1,.16)*mix(.35,1.,lej);vec3 plano=texture2D(tDiffuse,clamp(pe,.002,.998)).rgb;R=mix(R,min(plano,vec3(6.)),uRef);
/* Beer-Lambert: la luz baja al fondo y vuelve al ojo; cada color se apaga a su ritmo */
float D=max(ge.y-h,0.),ct=sqrt(1.-(1.-v.y*v.y)/1.77);vec3 Tr=exp(-uAbs*D*(1./ct+1./max(.45,uSol.y)));vec3 fon=uFon*luz*(.42+.2*texture2D(uRui,p*.016).r);vec3 W=mix(uMar,uMar*.4+vec3(.02,.3,.3)*luz,smoothstep(-17.,-1.5,h));W=mix(W,uMar+(vec3(.0,.085,.1)*luz)*exp(-D*.09)+fon*Tr,uBL);
/* translucidez aproximada: crestas finas con el sol detrás */
float cres=smoothstep(.15,1.9,ge.y+(a.x-.5)*1.2),contra=pow(max(dot(normalize(vec3(v.x,.12,v.z)),normalize(vec3(uSol.x,.12,uSol.z))),0.),2.5),esp=exp(-max(0.,1.7-ge.y)*.55);W+=vec3(.02,.42,.36)*uLuz*uSss*cres*esp*(.1+contra)*lej*(1.-F);
vec3 c=mix(W,R,F);float s=max(dot(normalize(r),uSol),0.);c+=uLuz*(pow(s,420.)*5.5+pow(s,60.)*.16);
float q=texture2D(uRui,p*.03+uT*.01).r,q3=texture2D(uRui,p*.31+uT*.02).r,q2=texture2D(uRui,p*.085-uT*.012).r*.62+q3*.38,e=smoothstep(-3.6,-.2,h+sin(uT*.9+q*9.)*.8)*smoothstep(.38,.62,q+smoothstep(-1.8,0.,h)*.35);
e+=smoothstep(1.1,2.9,ge.y+texture2D(uRui,p*.0072+uT*.003).r*2.2-.95)*smoothstep(.5,.74,q2+q*.14)*.62*lej*uEsp;
for(int i=0;i<5;i++){if(uEsF[i]<.01)continue;vec2 o=p-uEst[i].xy;float k=25.-dot(o,uEst[i].zw),l=abs(dot(o,vec2(-uEst[i].w,uEst[i].z)));if(k<0.)continue;float br=smoothstep(3.+k*.04,0.,abs(l-2.5-k*.2))*exp(-k*.011),nu=smoothstep(6.+k*.06,1.,l)*exp(-k*.0075);e+=uEsF[i]*uEsp*(br*.9+nu)*smoothstep(.22,.6,q2+.22*exp(-k*.02));}
float d=abs(length(p-uOnda.xy)-uOnda.z);e+=uOnda.w*smoothstep(46.,0.,d)*(.5+q);c=mix(c,vec3(.9,.95,1.)*luz*.95,clamp(e,0.,.95));float f=1.-exp(-L*L*uNieb*uNieb);c=mix(c,cielo(normalize(vec3(v.x,.02,v.z))),f);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` } });
  Object.assign(mar.material.uniforms, UM); mar.rotation.x = -Math.PI / 2; mar.frustumCulled = false; escena.add(mar); const reflejar = mar.onBeforeRender; mar.onBeforeRender = (r, e, c) => { if (api.refleja && UM.uRef.value > 0) reflejar.call(mar, r, e, c); }; return { mar, UM };
}

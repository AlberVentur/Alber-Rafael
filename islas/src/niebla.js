// Niebla volumétrica aproximada: recorre el aire desde la cámara hasta cada punto visible, con bancos de
// bruma cerca del suelo y luz del sol dispersa. No calcula las sombras dentro de la niebla.
import * as T from "../lib/three.js";
export const NIEBLA = { dia: [.0004, 26], tarde: [.0008, 32], noche: [.0008, 30], tormenta: [.0015, 42] }; // densidad por metro, altura (m)
export function crearNiebla(U, pasos) {
  const p = new T.ShaderPass({ uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, uPI: { value: new T.Matrix4() }, uCW: { value: new T.Matrix4() }, uDen: { value: .001 }, uAl: { value: 30 }, uR: { value: 300 } }, defines: { N: pasos }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse,tDepth,uRui;uniform mat4 uPI,uCW;uniform vec3 uSol,uLuz,uHor;uniform float uDen,uAl,uR,uT;
void main(){vec4 c=texture2D(tDiffuse,u);vec4 q=uPI*vec4(u*2.-1.,texture2D(tDepth,u).r*2.-1.,1.);vec3 r=q.xyz/q.w;float L=min(length(r),2600.);vec3 d=normalize(mat3(uCW)*r),o=uCW[3].xyz;float top=uAl*4.,a=0.,b=L;
if(abs(d.y)>1e-4){float k=(top-o.y)/d.y;if(o.y>top)a=d.y<0.?k:b;else if(d.y>0.)b=min(b,k);}else if(o.y>top)a=b;
if(b>a){float ds=(b-a)/float(N),t=a+ds*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))),T=1.,m=max(dot(d,uSol),0.);vec3 lz=uHor*.8+uLuz*(.1+.55*pow(m,5.)),S=vec3(0.);
for(int i=0;i<N;i++){vec3 p=o+d*t;float n=texture2D(uRui,p.xz*.0011+uT*vec2(.0016,.0009)).r*.65+texture2D(uRui,p.xz*.0043-uT*.0022+p.y*.002).r*.35,is=smoothstep(uR*1.5,uR*.5,length(p.xz)),e=uDen*exp(-max(p.y,0.)/uAl)*smoothstep(.28,.75,n)*mix(.6,1.9,is)*1.7,k=exp(-e*ds);S+=T*(1.-k)*lz;T*=k;t+=ds;}
float mi=max(T,.45);S*=(1.-mi)/max(1.-T,1e-4);c.rgb=c.rgb*mi+S;}gl_FragColor=c;}` });
  for (const k of ["uSol", "uLuz", "uHor", "uT", "uRui"]) p.uniforms[k] = p.material.uniforms[k] = U[k];
  const r = p.render; p.render = function (a, w, l, ...x) { this.uniforms.tDepth.value = l.depthTexture; return r.call(this, a, w, l, ...x); }; return p;
}

// Cielo, sol y luna (luz direccional con sombras), nubes, estrellas, lluvia y relámpagos.
import * as T from "../lib/three.js";
import { lim, mez, suave } from "./mundo.js";

const C = h => new T.Color(h);
// altura del sol → colores: cenit, horizonte, luz directa, fuerza, cielo ambiente, suelo ambiente, fuerza ambiente
const PALETA = [
  [-.30, C(0x04070f), C(0x101a2c), C(0x9db8ff), .8, C(0x33476e), C(0x1c2230), 1.0],
  [-.10, C(0x0a1330), C(0x3b3350), C(0x9db8ff), .3, C(0x46507a), C(0x302a30), .95],
  [.00, C(0x23376b), C(0xd9713a), C(0xff7a35), .7, C(0x8c7fa0), C(0x6b4630), 1.15],
  [.12, C(0x3b69a8), C(0xf2b06a), C(0xffb066), 2.6, C(0xaabbd8), C(0xa5784f), 1.5],
  [.35, C(0x2f6fbd), C(0xd7d3c0), C(0xffe3bd), 3.7, C(0xb9d2f0), C(0xc79a66), 1.75],
  [1.0, C(0x2465b8), C(0xcfd8da), C(0xfff2dc), 3.9, C(0xc4daf5), C(0xcfa36c), 1.85]
];
const GRIS1 = C(0x59636e), GRIS2 = C(0x8d9296), tmp = C(0);

export function crearCielo(escena, calidad) {
  const U = {
    uSol: { value: new T.Vector3(0, 1, 0) }, uLuna: { value: new T.Vector3(0, -1, 0) }, uCenit: { value: C(0) }, uHor: { value: C(0) }, uSolC: { value: C(0) },
    uNubes: { value: .3 }, uT: { value: 0 }, uNoche: { value: 0 }, uRayo: { value: 0 }
  };
  const domo = new T.Mesh(new T.SphereGeometry(1, 48, 32), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, depthTest: false, uniforms: U,
    vertexShader: "varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",
    fragmentShader: `varying vec3 d;uniform vec3 uSol,uLuna,uCenit,uHor,uSolC;uniform float uNubes,uT,uNoche,uRayo;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*vec3(.1031,.103,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);
vec3 c=mix(uHor,uCenit,pow(smoothstep(0.,1.,y),.52));
float s=max(dot(v,uSol),0.);float dia=1.-uNoche;
c+=uSolC*(pow(s,6.)*.13+pow(s,60.)*.35)*dia*(1.-uNubes*.7);
float cob=smoothstep(.0,.13,v.y);
vec2 q=v.xz/(v.y+.16)*1.25+uT*vec2(.006,.003);
float f=fbm(q),f2=fbm(q+uSol.xz*.09+.03);
float nb=smoothstep(.72-uNubes*.55,.98-uNubes*.42,f+.1)*cob;
if(uNoche>.02){vec3 g=v*170.;vec3 ce=floor(g);float r=h3(ce);vec3 o=fract(g)-.5;
float e=step(.986,r)*smoothstep(.34,.0,length(o))*(.35+1.6*pow(h3(ce+7.),4.));e*=.75+.25*sin(uT*3.+r*900.);
float vl=pow(max(0.,1.-abs(dot(v,normalize(vec3(.4,.35,.85))))*2.6),2.)*fbm(v.xz*5.+v.y*3.);
c+=(vec3(.85,.92,1.)*e*1.5+vec3(.10,.11,.17)*vl)*uNoche*(1.-nb)*smoothstep(.0,.2,v.y);
float m=dot(v,uLuna);float di=smoothstep(.99945,.9996,m);
c+=(di*vec3(1.5,1.48,1.38)*(.72+.4*n(v.xy*90.))+vec3(.35,.42,.6)*pow(max(m,0.),350.)*.5)*uNoche*(1.-nb*.85);}
c+=uSolC*smoothstep(.99955,.9997,s)*9.*dia*(1.-nb);
float luz=clamp((f-f2)*2.6+.55,0.,1.);
vec3 cn=mix(mix(uCenit,uHor,.55)*.75,mix(uHor,vec3(1.),.35)+uSolC*.18*pow(s,3.),luz);
cn=mix(cn,uHor*.62*(.75+luz*.5),uNubes*uNubes);
c=mix(c,cn,nb*.92);c+=uRayo*vec3(.75,.82,1.)*(.35+f)*.9;
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }));
  domo.frustumCulled = false; domo.renderOrder = -10; escena.add(domo);

  const luz = new T.DirectionalLight(0xffffff, 3); luz.castShadow = true;
  const S = calidad === "alta" ? 52 : 38, res = calidad === "alta" ? 2048 : 1024;
  luz.shadow.mapSize.set(res, res); Object.assign(luz.shadow.camera, { left: -S, right: S, top: S, bottom: -S, near: 1, far: 320 });
  luz.shadow.bias = -.0006; luz.shadow.normalBias = .05; escena.add(luz, luz.target);
  const hemi = new T.HemisphereLight(0xffffff, 0x886644, 1); escena.add(hemi);
  escena.fog = new T.FogExp2(0xffffff, .0016);

  // ---------- lluvia: miles de gotas instanciadas en la tarjeta gráfica ----------
  const NG = calidad === "alta" ? 5200 : 2200, cinta = new T.InstancedBufferGeometry();
  cinta.setAttribute("position", new T.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); cinta.setIndex([0, 1, 2, 0, 2, 3]);
  const sem = new Float32Array(NG * 4); for (let i = 0; i < sem.length; i++) sem[i] = Math.random();
  cinta.setAttribute("sem", new T.InstancedBufferAttribute(sem, 4)); cinta.instanceCount = NG;
  const UL = { uT: { value: 0 }, uF: { value: 0 }, uC: { value: new T.Vector3() }, uCol: { value: C(0xaab8c8) }, uCasa: { value: new T.Vector4(0, 0, 0, 0) }, uRot: { value: new T.Vector3(1, 0, -999) } };
  const gotas = new T.Mesh(cinta, new T.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: UL, side: T.DoubleSide,
    vertexShader: `attribute vec4 sem;uniform float uT,uF;uniform vec3 uC;uniform vec4 uCasa;uniform vec3 uRot;varying float a;
void main(){vec3 L=vec3(34.,22.,34.);vec3 v=vec3(1.6,-21.-sem.w*7.,.8);
vec3 p=sem.xyz*L+v*uT;p=mod(p-uC+L*.5,L)-L*.5+uC;
vec3 dir=normalize(v);vec3 b=p-dir*position.y*(.5+sem.w*.45);
vec3 lado=normalize(cross(dir,b-cameraPosition));float dist=length(p-cameraPosition);
b+=lado*position.x*(.0035+dist*.00065);
vec2 q=p.xz-uCasa.xy;q=vec2(q.x*uRot.x-q.y*uRot.y,q.x*uRot.y+q.y*uRot.x);
float bajo=step(abs(q.x),uCasa.z)*step(abs(q.y),uCasa.w)*step(p.y,uRot.z);
a=step(sem.w,uF)*(1.-bajo)*smoothstep(.4,1.6,dist)*(1.-position.y*.8)*.34;
gl_Position=projectionMatrix*viewMatrix*vec4(b,1.);if(a<.001)gl_Position=vec4(2.,2.,2.,1.);}`,
    fragmentShader: "varying float a;uniform vec3 uCol;void main(){gl_FragColor=vec4(uCol,a);\n#include <colorspace_fragment>\n}"
  }));
  gotas.frustumCulled = false; gotas.renderOrder = 5; escena.add(gotas);

  const E = { luz, hemi, domo, gotas, U, UL, noche: 0, dia: 1, rayo: 0, altura: 0, horizonte: U.uHor.value, casa: null };
  let t = 0;
  E.actualizar = (dt, hora, lluvia, nubes, cam) => {
    t += dt; U.uT.value = t; UL.uT.value = t % 1000; UL.uF.value = lluvia; gotas.visible = lluvia > .02;
    const a = (hora - 6) / 24 * Math.PI * 2, sol = U.uSol.value.set(Math.cos(a), Math.sin(a) * .92, .38).normalize();
    U.uLuna.value.set(-Math.cos(a) * .85, Math.max(-Math.sin(a), .12) * .8, -.42).normalize();
    const e = sol.y; E.altura = e;
    let i = 0; while (i < PALETA.length - 2 && e > PALETA[i + 1][0]) i++;
    const A = PALETA[i], B = PALETA[i + 1], k = lim((e - A[0]) / (B[0] - A[0]));
    const dia = suave(-.12, .15, e); E.dia = dia; E.noche = U.uNoche.value = 1 - suave(-.16, .0, e);
    const n = nubes, osc = mez(.1, 1, dia);
    U.uCenit.value.copy(A[1]).lerp(B[1], k).lerp(tmp.copy(GRIS1).multiplyScalar(osc * .55), n * .85);
    U.uHor.value.copy(A[2]).lerp(B[2], k).lerp(tmp.copy(GRIS2).multiplyScalar(osc * .72), n * .85);
    U.uSolC.value.copy(A[3]).lerp(B[3], k); U.uNubes.value = mez(.22, 1, n);
    E.rayo = Math.max(0, E.rayo - dt * 3.2); const ry = E.rayo > .55 || (E.rayo > .2 && E.rayo < .4) ? E.rayo : E.rayo * .3; U.uRayo.value = ry;
    const fuente = e > -.045 ? sol : U.uLuna.value, cruce = lim(Math.abs(e + .045) / .06);
    luz.color.copy(U.uSolC.value); luz.intensity = mez(A[4], B[4], k) * cruce * mez(1, .16, n);
    hemi.color.copy(A[5]).lerp(B[5], k); hemi.groundColor.copy(A[6]).lerp(B[6], k); hemi.intensity = mez(A[7], B[7], k) * mez(1.25, 1.35, n) + ry * 3;
    E.fuerzaAmb = lim(hemi.intensity * mez(.18, .75, dia));
    // La sombra sigue al jugador ajustada a la cuadrícula del mapa de sombras para que no tiemble
    const paso = S * 2 / res * 4, cx = Math.round(cam.x / paso) * paso, cz = Math.round(cam.z / paso) * paso;
    luz.target.position.set(cx, cam.y, cz); luz.position.set(cx + fuente.x * 150, cam.y + Math.max(fuente.y, .07) * 150, cz + fuente.z * 150);
    escena.fog.color.copy(U.uHor.value).multiplyScalar(.97); if (ry > .1) escena.fog.color.lerp(tmp.set(.6, .7, .9), ry * .35);
    escena.fog.density = mez(mez(.0016, .0013, dia), .0052, lluvia);
    domo.position.copy(cam); UL.uC.value.copy(cam); UL.uCol.value.setRGB(.62, .7, .78).multiplyScalar(mez(.35, 1, dia) + ry);
    const c = E.casa; if (c) { UL.uCasa.value.set(c.x, c.z, c.hx, c.hz); UL.uRot.value.set(c.c, c.s, c.techo); } else UL.uRot.value.z = -999;
  };
  return E;
}

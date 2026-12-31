// Pueblos, casas con interior, gaviones, oasis, tesoros y vegetación instanciada.
import * as T from "../lib/three.js";
import { azar, lim, mez, suave, BORDE } from "./mundo.js";

const M4 = T.Matrix4, V3 = T.Vector3, Q = T.Quaternion, E3 = T.Euler;

// ---------- textura procedural de gavión: piedras dentro de malla de alambre ----------
function texturaGavion() {
  const N = 512, G = 9, r = azar(77), pts = [];
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) pts.push([(i + .15 + r() * .7) / G, (j + .15 + r() * .7) / G, .55 + r() * .45, r()]);
  const alt = new Float32Array(N * N), c = document.createElement("canvas"); c.width = c.height = N;
  const x = c.getContext("2d"), im = x.createImageData(N, N), D = im.data;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = i / N, v = j / N, gi = Math.floor(u * G), gj = Math.floor(v * G); let a = 9, b = 9, q = null;
    for (let y = -2; y <= 2; y++) for (let w = -2; w <= 2; w++) {
      const p = pts[((gj + y + G) % G) * G + (gi + w + G) % G]; let dx = Math.abs(u - p[0]), dy = Math.abs(v - p[1]); if (dx > .5) dx = 1 - dx; if (dy > .5) dy = 1 - dy;
      const d = Math.hypot(dx, dy * 1.25) * G; if (d < a) { b = a; a = d; q = p; } else if (d < b) b = d;
    }
    const e = lim((b - a) * 2.6), h = Math.sqrt(e), k = (j * N + i) * 4, gr = .9 + Math.sin(i * .9 + q[3] * 60) * Math.sin(j * .7 + q[3] * 30) * .06 + (r() - .5) * .12;
    let R = 176 * q[2], Gr = 158 * q[2], B = 132 * q[2]; if (q[3] > .7) { R *= .82; Gr *= .86; B *= .95; }
    const s = (.12 + .88 * h) * gr; alt[j * N + i] = h;
    // alambre en rombos
    const w1 = Math.abs((((u + v) * 8) % 1) - .5), w2 = Math.abs((((u - v + 1) * 8) % 1) - .5), al = w1 < .035 || w2 < .035 || u < .008 || v < .012 || u > .992 || v > .988;
    if (al) { D[k] = 150; D[k + 1] = 146; D[k + 2] = 138; alt[j * N + i] = 1.15; } else { D[k] = R * s; D[k + 1] = Gr * s; D[k + 2] = B * s; }
    D[k + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  const n = document.createElement("canvas"); n.width = n.height = N; const y = n.getContext("2d"), nm = y.createImageData(N, N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const g = (a, b) => alt[((b + N) % N) * N + (a + N) % N], dx = (g(i - 1, j) - g(i + 1, j)) * 1.6, dy = (g(i, j + 1) - g(i, j - 1)) * 1.6, l = Math.hypot(dx, dy, 1), k = (j * N + i) * 4;
    nm.data[k] = (dx / l * .5 + .5) * 255; nm.data[k + 1] = (dy / l * .5 + .5) * 255; nm.data[k + 2] = (1 / l * .5 + .5) * 255; nm.data[k + 3] = 255;
  }
  y.putImageData(nm, 0, 0);
  const f = (cv, s) => { const t = new T.CanvasTexture(cv); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; if (s) t.colorSpace = T.SRGBColorSpace; return t; };
  return [f(c, 1), f(n)];
}

// ---------- agua con reflejo plano (oasis y charcos) ----------
const sombraAgua = charco => ({
  name: "agua", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uT: { value: 0 }, uLluvia: { value: 0 }, uAlfa: { value: 1 }, uFondo: { value: new T.Color() }, uNiebla: { value: new T.Color() }, uDens: { value: .002 }, uSol: { value: new V3() }, uSolC: { value: new T.Color() } },
  vertexShader: "uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vP;varying vec2 u2;void main(){u2=uv;vUv=textureMatrix*vec4(position,1.);vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",
  fragmentShader: `uniform sampler2D tDiffuse;uniform float uT,uLluvia,uAlfa,uDens;uniform vec3 uFondo,uNiebla,uSol,uSolC;varying vec4 vUv;varying vec3 vP;varying vec2 u2;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float ol(vec2 p){return n(p*1.3+uT*.5)*.6+n(p*3.1-uT*.7)*.3+n(p*7.+uT)*.12;}
vec2 gota(vec2 p){vec2 s=vec2(0.);for(int k=0;k<2;k++){vec2 g=floor(p),f=fract(p)-.5;float r=h(g+float(k)*17.);float t=fract(uT*1.3+r);vec2 c=f-(vec2(h(g+3.),h(g+5.))-.5)*.5;float d=length(c);float w=sin((d-t*.5)*42.)*smoothstep(.09,.0,abs(d-t*.5))*(1.-t);s+=c/max(d,.01)*w;p=p*1.37+9.;}return s;}
void main(){vec3 E=cameraPosition-vP;float dist=length(E);E/=dist;vec2 p=vP.xz;
float e=.08;float a=ol(p);vec2 g=vec2(ol(p+vec2(e,0.))-a,ol(p+vec2(0.,e))-a)/e;
g*=${charco ? ".05" : ".17"};g+=gota(p*2.2)*uLluvia*.35*smoothstep(30.,4.,dist);
vec3 N=normalize(vec3(-g.x,1.,-g.y));
vec4 q=vUv;q.xy+=g*q.w*${charco ? ".10" : ".16"};
vec3 r=texture2DProj(tDiffuse,q).rgb;
float F=.03+.97*pow(1.-max(dot(N,E),0.),5.);${charco ? "F=mix(F,1.,.18);" : "F=mix(F,1.,.12);"}
vec3 c=mix(uFondo,r,F);
c+=uSolC*pow(max(dot(reflect(-uSol,N),E),0.),420.)*6.*step(.0,uSol.y);
float al=uAlfa;${charco ? "float m=n(p*.16)*.65+n(p*.5+7.)*.35;al*=smoothstep(.56,.62,m+uAlfa*.06)*smoothstep(.5,.36,length(u2-.5));if(al<.01)discard;al*=.88;" : "al=mix(.82,1.,F);"}
c=mix(c,uNiebla,1.-exp(-uDens*uDens*dist*dist));
gl_FragColor=vec4(c,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });

export function crearEscenario(escena, mundo, R, calidad) {
  const { modelos, tex } = R, r = azar(mundo.semilla ^ 0x51ed), escenario = { lamparas: [], fogatas: [], casas: [], usos: [], cofres: [], corrales: [], vendedores: [], cajas: [], puertas: [] };
  const [gC, gN] = texturaGavion();
  const pbr = (o) => new T.MeshStandardMaterial({ roughness: .92, metalness: 0, vertexColors: true, ...o });
  const mats = {
    adobe: pbr({ map: tex("patterned_clay_plaster", 1), normalMap: tex("patterned_clay_plaster_n"), normalScale: new T.Vector2(1.3, 1.3) }),
    cal: pbr({ map: tex("yellow_plaster", 1), normalMap: tex("yellow_plaster_n"), normalScale: new T.Vector2(1.2, 1.2) }),
    madera: pbr({ map: tex("weathered_planks", 1), normalMap: tex("weathered_planks_n"), roughness: .85 }),
    piso: pbr({ map: tex("mud_cracked_dry_03", 1), normalMap: tex("mud_cracked_dry_03_n"), normalScale: new T.Vector2(.4, .4) }),
    tela: pbr({ side: T.DoubleSide, roughness: 1 }),
    liso: pbr({ roughness: .75 }),
    gavion: pbr({ map: gC, normalMap: gN, roughness: .9 }),
    vidrio: new T.MeshStandardMaterial({ color: 0x1b2126, roughness: .18, metalness: .1, emissive: 0xffa040, emissiveIntensity: 0 }),
    foco: new T.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffa545, emissiveIntensity: 0 })
  };
  escenario.mats = mats;

  // ---------- constructor de piezas ----------
  let lote = null; const mt = new M4(), pq = new Q(), un = new V3(1, 1, 1);
  const pieza = (mat, geo, m, color = 0xffffff, sucio = 0) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(m);
    const n = g.attributes.position.count, c = new Float32Array(n * 3), k = new T.Color(color), p = g.attributes.position; g.computeBoundingBox(); const b = g.boundingBox;
    for (let i = 0; i < n; i++) { const f = sucio ? mez(1 - sucio, 1, suave(b.min.y, b.min.y + Math.min(1.4, b.max.y - b.min.y + .01), p.getY(i))) : 1; c[i * 3] = k.r * f; c[i * 3 + 1] = k.g * f; c[i * 3 + 2] = k.b * f; }
    g.setAttribute("color", new T.BufferAttribute(c, 3)); if (mat === "vidrio" || mat === "foco") g.deleteAttribute("color");
    (lote[mat] ||= []).push(g);
  };
  const cajaGeo = (sx, sy, sz, e = .5) => {
    const g = new T.BoxGeometry(sx, sy, sz), u = g.attributes.uv, d = [[sz, sy], [sz, sy], [sx, sz], [sx, sz], [sx, sy], [sx, sy]], o = r();
    for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; u.setXY(k, u.getX(k) * d[f][0] * e + o, u.getY(k) * d[f][1] * e + o); } return g;
  };
  const marco = (x, y, z, ry) => { const m = new M4().compose(new V3(x, y, z), new Q().setFromEuler(new E3(0, ry, 0)), un); return m; };
  const L = (base, x, y, z, rx = 0, ry = 0, rz = 0, s) => new M4().multiplyMatrices(base, mt.compose(new V3(x, y, z), pq.setFromEuler(new E3(rx, ry, rz)), s || un));
  const abrir = () => { lote = {}; };
  const cerrar = (l, dist) => {
    const g = new T.Group();
    for (const k in lote) { const m = new T.Mesh(T.mergeGeometries(lote[k]), mats[k]); m.castShadow = m.receiveShadow = k !== "vidrio"; m.matrixAutoUpdate = false; g.add(m); }
    g.userData = { x: l.x, z: l.z, dist }; escena.add(g); escenario.cajas.push(g); lote = null;
  };
  const VASIJA = new T.LatheGeometry([[0, 0], [.16, 0], [.27, .16], [.3, .32], [.24, .5], [.13, .58], [.12, .66], [.17, .7], [.15, .7], [.1, .64]].map(p => new T.Vector2(...p)), 14);
  const TRONCO = new T.CylinderGeometry(.5, .5, 1, 8);
  const cil = (mat, base, x, y, z, rad, largo, rx, rz, col, s) => pieza(mat, TRONCO, L(base, x, y, z, rx, 0, rz, new V3(rad * 2, largo, rad * 2)), col, s);

  const TONOS = [0xfff4e2, 0xf6d9b0, 0xe8b98c, 0xffe9c8, 0xe2c4a0, 0xf4f0e6];
  const lampara = (base, x, y, z) => {
    pieza("foco", new T.SphereGeometry(.09, 10, 8), L(base, x, y, z)); cil("liso", base, x, y + .12, z, .07, .05, 0, 0, 0x2b2019);
    const p = new V3(x, y, z).applyMatrix4(base); escenario.lamparas.push(p);
  };

  // ---------- casa de adobe con interior ----------
  const casa = (x, z, ry, w, d, y, op = {}) => {
    const b = marco(x, y, z, ry), c = Math.cos(ry), s = Math.sin(ry), t = .38, H = 3, P = H + .55, mat = op.mat || (r() < .5 ? "adobe" : "cal"), tono = TONOS[(r() * TONOS.length) | 0];
    const W = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    const muro = (cx, cy, cz, sx, sy, sz, choque = true) => { pieza(mat, cajaGeo(sx, sy, sz, .42), L(b, cx, cy, cz), tono, cy - sy / 2 < .3 ? .42 : 0); if (choque) { const q = W(cx, cz); mundo.caja(q[0], q[1], sx / 2, sz / 2, ry, y + cy - sy / 2, y + cy + sy / 2); } };
    // lado: eje, posición, largo, huecos [centro, ancho, y0, y1]
    const lado = (eje, pos, largo, huecos) => {
      const poner = (a0, a1, y0, y1) => { if (a1 - a0 < .02 || y1 - y0 < .02) return; const m = (a0 + a1) / 2, l = a1 - a0; eje === "x" ? muro(m, (y0 + y1) / 2, pos, l, y1 - y0, t) : muro(pos, (y0 + y1) / 2, m, t, y1 - y0, l); };
      let a = -largo / 2; huecos.sort((p, q) => p[0] - q[0]);
      for (const [m, an, y0, y1] of huecos) { poner(a, m - an / 2, -.6, P); poner(m - an / 2, m + an / 2, -.6, y0); poner(m - an / 2, m + an / 2, y1, P); a = m + an / 2; }
      poner(a, largo / 2, -.6, P);
    };
    const pu = (r() - .5) * (w - 3.4), v1 = pu > 0 ? pu - 2.3 : pu + 2.3, zF = d / 2 - t / 2, xF = w / 2 - t / 2, vent = [];
    const hf = [[pu, 1.25, 0, 2.25]]; if (Math.abs(v1) < w / 2 - .9) { hf.push([v1, .95, 1, 2]); vent.push([v1, zF, 0]); }
    lado("x", zF, w, hf); const vb = (r() - .5) * (w - 4); lado("x", -zF, w, [[vb, .9, 1.05, 1.95]]); vent.push([vb, -zF, Math.PI]);
    const vl = (r() - .5) * (d - 4); lado("z", -xF, d - t * 2, [[vl, .9, 1.05, 1.95]]); vent.push([-xF, vl, -Math.PI / 2]); lado("z", xF, d - t * 2, []);
    // piso, techo y vigas
    pieza("piso", cajaGeo(w - .1, .7, d - .1, .3), L(b, 0, -.25, 0), 0xd8c0a0); { const q = W(0, 0); mundo.caja(q[0], q[1], w / 2, d / 2, ry, y - 1, y + .1); }
    pieza(mat, cajaGeo(w - .1, .18, d - .1, .42), L(b, 0, H, 0), tono); { const q = W(0, 0); mundo.caja(q[0], q[1], w / 2, d / 2, ry, y + H - .09, y + H + .1); }
    for (let i = -w / 2 + .7; i < w / 2 - .4; i += .95) cil("madera", b, i, H - .19, .12, .085, d + .75, Math.PI / 2, 0, 0xc9a786);
    pieza(mat, cajaGeo(w + .1, .1, t + .1, .42), L(b, 0, P + .03, zF), tono); pieza(mat, cajaGeo(w + .1, .1, t + .1, .42), L(b, 0, P + .03, -zF), tono);
    pieza(mat, cajaGeo(t + .1, .1, d - t, .42), L(b, xF, P + .03, 0), tono); pieza(mat, cajaGeo(t + .1, .1, d - t, .42), L(b, -xF, P + .03, 0), tono);
    // puerta abierta con marco
    const md = 0xb08a66; pieza("madera", cajaGeo(.1, 2.3, .46), L(b, pu - .64, 1.15, zF), md); pieza("madera", cajaGeo(.1, 2.3, .46), L(b, pu + .64, 1.15, zF), md); pieza("madera", cajaGeo(1.55, .16, .5), L(b, pu, 2.3, zF), md);
    const az = [0x8fdbe4, 0xf08c66, 0xffd49a, 0x9fdba6][(r() * 4) | 0];
    { const h = W(pu - .585, zF), m = W(pu, zF); escenario.puertas.push({ id: escenario.puertas.length, x: m[0], z: m[1], y, bx: h[0], bz: h[1], ry, color: az, ab: 0, seg: null, ang: 0, col: mundo.caja(m[0], m[1], .6, .06, ry, y - .2, y + 2.25) }); }
    for (const [vx, vz, rr] of vent) {
      const m = L(b, vx, 1.5, vz, 0, rr);
      pieza("vidrio", new T.PlaneGeometry(.86, .88), L(m, 0, 0, .02)); pieza("vidrio", new T.PlaneGeometry(.86, .88), L(m, 0, 0, -.02, 0, Math.PI));
      for (const [a, e, f, g] of [[0, .49, 1.02, .08], [0, -.49, 1.02, .08], [0, 0, .9, .035]]) pieza("madera", cajaGeo(f, g, .16), L(m, a, e, 0), md);
      for (const a of [-.47, 0, .47]) pieza("madera", cajaGeo(a ? .08 : .035, .95, .16), L(m, a, 0, 0), md);
      for (const a of [-1, 1]) pieza("madera", cajaGeo(.44, .98, .045, 1), L(m, a * .72, 0, .23, 0, a * -.12), az);
    }
    lampara(b, pu + (pu > 0 ? -1 : 1) * .95, 2.35, zF + .42); lampara(b, 0, 2.45, 0); cil("liso", b, 0, 2.66, 0, .012, .4, 0, 0, 0x2b2019);
    // muebles: cama, mesa, bancos, estante, alfombra
    const cx = -w / 2 + 1.05, cz = -d / 2 + 1.5, man = [0x9c3b2e, 0x2f5d7c, 0xb98a3c][(r() * 3) | 0];
    pieza("madera", cajaGeo(1.1, .32, 2.05), L(b, cx, .28, cz), 0xcaa27c); pieza("tela", cajaGeo(1.02, .16, 1.95), L(b, cx, .5, cz), 0xe9dfcc); pieza("tela", cajaGeo(1.06, .1, 1.25), L(b, cx, .56, cz + .32), man); pieza("tela", cajaGeo(.75, .13, .38), L(b, cx, .64, cz - .7), 0xf6f0e2); pieza("madera", cajaGeo(1.1, .8, .07), L(b, cx, .55, cz - 1.02), 0xcaa27c);
    { const q = W(cx, cz); mundo.caja(q[0], q[1], .55, 1, ry, y, y + .62); escenario.usos.push({ t: "cama", x: q[0], y: y + .6, z: q[1] }); }
    const mx = w / 2 - 1.35, mz = -d / 2 + 1.4; pieza("madera", cajaGeo(1.3, .07, .8, 1), L(b, mx, .8, mz), 0xd2ab84); for (const a of [-.55, .55]) for (const e of [-.3, .3]) pieza("madera", cajaGeo(.07, .72, .07), L(b, mx + a, .43, mz + e), 0xb18d6a);
    pieza("liso", VASIJA, L(b, mx + .3, .83, mz, 0, 0, 0, new V3(.4, .4, .4)), 0xa5593a); pieza("liso", new T.CylinderGeometry(.13, .08, .06, 12), L(b, mx - .25, .87, mz + .1), 0xd9c7a2); pieza("madera", cajaGeo(.4, .42, .4), L(b, mx - .2, .3, mz + .8), 0xb18d6a);
    { const q = W(mx, mz); mundo.caja(q[0], q[1], .65, .4, ry, y, y + .85); }
    pieza("tela", cajaGeo(2.1, .02, 1.4), L(b, .2, .115, .3, 0, .1), man); pieza("tela", cajaGeo(1.8, .022, 1.1), L(b, .2, .117, .3, 0, .1), 0xd8b479); pieza("tela", cajaGeo(1.3, .024, .7), L(b, .2, .119, .3, 0, .1), man);
    // detalles de afuera
    for (let i = 0, n = 1 + r() * 3; i < n; i++) { const e = .8 + r() * .6, px = (pu > 0 ? -1 : 1) * (w / 2 - .6 - i * .6); pieza("liso", VASIJA, L(b, px, -.02, d / 2 + .5, 0, 0, 0, new V3(e, e, e)), [0xa5593a, 0xb87048, 0x8a4a30][(r() * 3) | 0], .2); }
    if (r() < .45) {
      const ta = [0xb7472e, 0x2f6f7c, 0xc48a2c][(r() * 3) | 0], aw = 2.9;
      for (let i = 0; i < 8; i++) pieza("tela", cajaGeo(aw / 8, .02, 1.75), L(b, pu - aw / 2 + (i + .5) * aw / 8, 2.52, d / 2 + .8, .2), i % 2 ? 0xe9dcc0 : ta);
      for (const a of [-1, 1]) { cil("madera", b, pu + a * (aw / 2 - .08), 1.1, d / 2 + 1.6, .05, 2.5, 0, 0, 0xc9a786); }
    }
    if (r() < .4 && w > 6.5) { // cuarto en la azotea
      const a = w * .45, e = d * .55, k = (r() < .5 ? -1 : 1) * (w / 2 - a / 2); pieza(mat, cajaGeo(a, 2.3, e, .42), L(b, k, H + 1.2, -d / 2 + e / 2), tono); pieza(mat, cajaGeo(a + .16, .16, e + .16, .42), L(b, k, H + 2.4, -d / 2 + e / 2), tono);
      pieza("madera", cajaGeo(.8, .8, .06, 1), L(b, k, H + 1.35, -d / 2 + e + .02), az); { const q = W(k, -d / 2 + e / 2); mundo.caja(q[0], q[1], a / 2, e / 2, ry, y + H, y + H + 2.4); }
    }
    escenario.casas.push({ x, z, hx: w / 2, hz: d / 2, c, s, techo: y + H, y });
    return { W, b, w, d, pu };
  };
  const dentro = (px, pz) => escenario.casas.find(q => { const dx = px - q.x, dz = pz - q.z; return Math.abs(dx * q.c - dz * q.s) < q.hx - .1 && Math.abs(dx * q.s + dz * q.c) < q.hz - .1; });
  escenario.dentro = (p) => { const q = dentro(p.x, p.z); return q && p.y < q.techo ? q : null; };

  // ---------- gavión ----------
  const gavion = (x, z, ry, pisos = 1) => {
    const y = mundo.altura(x, z);
    for (let k = 0; k < pisos; k++) { const g = new T.BoxGeometry(2, 1, 1), u = g.attributes.uv; for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const q = f * 4 + i, a = f < 2 ? 1 : 2; u.setXY(q, u.getX(q) * a, u.getY(q)); } pieza("gavion", g, L(marco(x, y - .12 + .5 + k, z, ry), 0, 0, 0, (r() - .5) * .03, 0, (r() - .5) * .03), 0xffffff, k ? 0 : .25); }
    mundo.caja(x, z, 1, .5, ry, y - .5, y + pisos - .12);
  };
  const muroGav = (l, rad, a0, a1, alto) => { const n = Math.round((a1 - a0) * rad / 2.02); for (let i = 0; i < n; i++) { const a = a0 + (i + .5) / n * (a1 - a0); gavion(l.x + Math.cos(a) * rad, l.z + Math.sin(a) * rad, -a + Math.PI / 2, 1 + (alto && r() < .6 ? 1 : 0)); } };

  const fogata = (x, z) => {
    const y = mundo.suelo(x, z, 1e9), b = marco(x, y, z, r() * 3);
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; pieza("liso", new T.DodecahedronGeometry(.17 + r() * .06), L(b, Math.cos(a) * .62, .06, Math.sin(a) * .62, r(), r(), r()), 0x7d6d5c); }
    for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; pieza("madera", TRONCO, L(b, Math.cos(a) * .2, .16, Math.sin(a) * .2, 0, -a, 1.05, new V3(.12, .8, .12)), 0x6b4a35); }
    escenario.fogatas.push(new V3(x, y + .1, z)); escenario.usos.push({ t: "fogata", x, y: y + .3, z }); mundo.circulo(x, z, .6, y - 1, y + .35);
  };
  const pozo = (x, z) => {
    const y = mundo.altura(x, z), b = marco(x, y, z, .4); for (let k = 0; k < 4; k++) for (let i = 0; i < 12; i++) { const a = (i + k * .5) / 12 * 6.283; pieza("adobe", cajaGeo(.6, .25, .34, .9), L(b, Math.cos(a) * 1.05, .1 + k * .25, Math.sin(a) * 1.05, 0, -a + Math.PI / 2, 0), [0xe0c49c, 0xcfae84, 0xecd6b4][(r() * 3) | 0], k ? 0 : .3); }
    pieza("liso", new T.CircleGeometry(.95, 20), L(b, 0, .5, 0, -Math.PI / 2), 0x0b1418); for (const a of [-1, 1]) cil("madera", b, a * 1.15, 1.2, 0, .07, 2.5, 0, 0, 0xc9a786); cil("madera", b, 0, 2.25, 0, .07, 2.6, 0, Math.PI / 2, 0xc9a786); cil("liso", b, 0, 1.75, 0, .015, 1, 0, 0, 0xcbb48c);
    cil("madera", b, 0, 1.2, 0, .16, .3, 0, 0, 0xa98360); mundo.circulo(x, z, 1.25, y - 1, y + 1.05);
  };
  const corral = (x, z, ry, n) => {
    const y = mundo.altura(x, z), b = marco(x, y, z, ry), W = 12, D = 8;
    const poste = (a, e) => cil("madera", b, a, .7, e, .08, 1.6, 0, 0, 0xc4a07c), v = (a, e, l, gir) => { for (const h of [.55, 1.05]) pieza("madera", TRONCO, L(b, a, h, e, gir ? 0 : 0, gir ? Math.PI / 2 : 0, Math.PI / 2, new V3(.1, l, .1)), 0xc4a07c); const c = Math.cos(ry), s = Math.sin(ry); mundo.caja(x + a * c + e * s, z - a * s + e * c, gir ? .1 : l / 2, gir ? l / 2 : .1, ry, y - 1, y + 1.2); };
    for (let i = -W / 2; i <= W / 2; i += 2) { poste(i, -D / 2); if (Math.abs(i) > 1.5) poste(i, D / 2); } for (let i = -D / 2 + 2; i < D / 2; i += 2) { poste(-W / 2, i); poste(W / 2, i); }
    v(0, -D / 2, W); v(-W / 2, 0, D, 1); v(W / 2, 0, D, 1); v(-4, D / 2, 4); v(4, D / 2, 4);
    pieza("madera", cajaGeo(2.4, .5, .6), L(b, -3, .28, -D / 2 + .7), 0xb18d6a);
    escenario.corrales.push({ x, z, n });
  };

  // ---------- instancias: miles de objetos en pocas llamadas de dibujo ----------
  const listas = {}; const pon = (k, x, z, s, o = {}) => (listas[k] ||= []).push({ x, y: (o.y ?? mundo.altura(x, z)) + (o.dy || 0) * s, z, s, ry: o.ry ?? r() * 6.28, rx: o.rx || 0, rz: o.rz || 0 });
  const arbol = (k, x, z, s) => { pon(k, x, z, s, { dy: k === "arbolseco" ? .5 : k === "palma2" ? .55 : 0 }); const y = mundo.altura(x, z); mundo.circulo(x, z, .28 * s, y - 1, y + 5); };
  const cofre = (x, z, ry, o = {}) => { const y = o.y ?? mundo.suelo(x, z, 1e9); escenario.cofres.push({ id: escenario.cofres.length, x, z, y: y - (o.hundido || 0), ry: ry ?? r() * 6.28, abierto: 0 }); };
  const puesto = (x, z, ry) => {
    const y = mundo.altura(x, z); pon("puesto", x, z, 1.12, { ry, dy: .1 }); const c = Math.cos(ry), s = Math.sin(ry), W = (a, b) => [x + a * c + b * s, z - a * s + b * c];
    for (const [a, b, h, e] of [[-1.9, -.4, .45, 1.6], [1.7, -.4, .5, 1.5], [0, -1.7, 2.1, .25]]) { const q = W(a, b); mundo.caja(q[0], q[1], h, e, ry, y - 1, y + 1.3); }
    const v = W(.75, -.35); escenario.vendedores.push({ x: v[0], y, z: v[1], ry }); const u = W(0, .6); escenario.usos.push({ t: "tienda", x: u[0], y: y + 1.2, z: u[1], r: 3.6 });
    escenario.lamparas.push(new V3(v[0], y + 2.3, v[1]));
  };
  const libre = [];
  for (const l of mundo.lugares) {
    abrir(); const a0 = r() * 6.28, P = (a, d) => [l.x + Math.cos(a) * d, l.z + Math.sin(a) * d], mira = a => Math.PI * 1.5 - a;
    if (l.tipo === "pueblo") {
      pozo(l.x, l.z); fogata(l.x + 9, l.z + 7);
      for (let i = 0; i < 6; i++) { const a = (i + .5) / 6 * 6.283, [x, z] = P(a, 27 + r() * 3), w = 7 + r() * 2.6, h = casa(x, z, mira(a) + (r() - .5) * .25, w, 5.6 + r() * 1.6, l.h + .04); if (i === 1 || i === 4) { const q = h.W(w / 2 - .9, 1.4); cofre(q[0], q[1], mira(a) - Math.PI / 2, { y: l.h + .14 }); } }
      for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + .5, [x, z] = P(a, 50 + r() * 5); casa(x, z, mira(a) + (r() - .5) * .5, 6 + r() * 2.5, 5.2 + r() * 1.4, l.h + .04); }
      puesto(l.x - 11, l.z + 3, Math.PI / 2 + .25);
      corral(...P(2.4, 53), 1.2, 2); muroGav(l, 70, .15, 1.45, 1); muroGav(l, 70, 1.75, 2.7, 1); muroGav(l, 70, 3.4, 4.55, 1); muroGav(l, 70, 4.9, 6.0, 1);
      for (let i = 0; i < 16; i++) { const [x, z] = P(r() * 6.28, 13 + r() * 54); if (!dentro(x, z) && !mundo.empujar({ x, y: l.h, z }, 1.6)) arbol(r() < .5 ? "palma1" : "palma2", x, z, .8 + r() * .35); }
      { const [x, z] = P(5.6, 15); pon("tienda1", x, z, 1, { ry: 1, dy: .2 }); mundo.caja(x, z, 1.9, 1.9, 1, l.h - 1, l.h + 2); }
    } else if (l.tipo === "aldea") {
      const n = 3 + ((r() * 3) | 0), rr = 17; fogata(l.x, l.z);
      for (let i = 0; i < n; i++) { const a = a0 + (i + .5) / (n + 1) * 6.283, [x, z] = P(a, rr + r() * 7), w = 6.4 + r() * 2.8, h = casa(x, z, mira(a) + (r() - .5) * .4, w, 5.4 + r() * 1.5, l.h + .04); if (i < 2) { const q = h.W(w / 2 - .9, 1.3); cofre(q[0], q[1], mira(a) - Math.PI / 2, { y: l.h + .14 }); } }
      const a = a0 + (n + .5) / (n + 1) * 6.283, [x, z] = P(a, 15); if (r() < .6) puesto(x, z, mira(a)); else pozo(x, z);
      muroGav(l, 36, a0, a0 + 1.1, 1); muroGav(l, 36, a0 + 2.4, a0 + 3.3, 0); { const [x, z] = P(a0 + 5.6, 30); corral(x, z, r() * 3, 1); }
      for (let i = 0; i < 8; i++) { const [x, z] = P(r() * 6.28, 10 + r() * 30); if (!dentro(x, z) && !mundo.empujar({ x, y: l.h, z }, 1.6)) arbol(r() < .5 ? "palma1" : "acacia", x, z, .7 + r() * .35); }
    } else if (l.tipo === "oasis") {
      for (let i = 0; i < 30; i++) { const a = r() * 6.28, [x, z] = P(a, l.r * (.68 + r() * .5)); arbol(["palma1", "palma2", "palma2", "acacia"][(r() * 4) | 0], x, z, .75 + r() * .5); }
      for (let i = 0; i < 90; i++) { const [x, z] = P(r() * 6.28, l.r * (.56 + r() * .6)); pon("pasto", x, z, 1 + r() * 1.1); if (i % 3 === 0) pon("arbusto", x + 1, z, .5 + r() * .5); }
      cofre(...P(a0, l.r * .8)); { const [x, z] = P(a0 + .5, l.r * 1.05); pon("tienda2", x, z, 1, { ry: mira(a0 + .5), dy: .15 }); const y = mundo.altura(x, z); mundo.caja(x, z, 2.5, 1.7, mira(a0 + .5), y - 1, y + 2); }
    } else if (l.tipo === "avion") {
      const y = l.h, ry = r() * 6.28; pon("avion", l.x, l.z, 11.5, { ry, rx: .2, rz: .2, dy: -.075 }); mundo.circulo(l.x, l.z, 1.5, y - 1, y + 2.2); cofre(...P(a0, 6.5), undefined, { hundido: .1 });
      for (let i = 0; i < 10; i++) { const [x, z] = P(r() * 6.28, 4 + r() * 11), q = .3 + r() * .9; pieza("liso", cajaGeo(q, .05, q * .6), L(marco(x, mundo.altura(x, z) + .05, z, r() * 6), 0, 0, 0, r() * .7, 0, r() * .5), 0x59604f); }
    } else {
      fogata(l.x, l.z); for (let i = 0; i < 3; i++) { const a = a0 + i * 2.1, [x, z] = P(a, 7.5); pon(r() < .5 ? "tienda1" : "tienda2", x, z, 1, { ry: mira(a), dy: .2 }); const y = mundo.altura(x, z); mundo.caja(x, z, 2, 1.8, mira(a), y - 1, y + 2); }
      cofre(...P(a0 + 1, 5)); for (let i = 0; i < 4; i++) gavion(...P(a0 + 4 + i * .17, 12), -(a0 + 4 + i * .17) + Math.PI / 2, 1);
    }
    cerrar(l, 620);
  }
  // Desierto abierto: rocas, cactus, arbustos, pasto y tesoros medio enterrados
  const fuera = (x, z, m) => mundo.lugares.every(l => Math.hypot(l.x - x, l.z - z) > l.r * 1.25 + m), D = BORDE * 2 + 120, rnd = () => (r() - .5) * D;
  const esparcir = (n, f, m = 2) => { for (let i = 0; i < n; i++) { const x = rnd(), z = rnd(); if (fuera(x, z, m)) f(x, z, mundo.normal(x, z)[1], mundo.ruido(x / 75 + 90, z / 75)); } };
  const dens = calidad === "alta" ? 1 : .6;
  esparcir(46, (x, z, n) => { const s = .8 + r() * 1.7, y = mundo.altura(x, z); pon("roca2", x, z, s, { dy: 4.5 + r() * 4.5, y }); mundo.circulo(x, z, 2.6 * s, y - 2, y + 9 * s); libre.push([x, z, 4.2 * s]); }, 20);
  esparcir(330, (x, z, n) => { const s = .5 + r() * r() * 2.4, y = mundo.altura(x, z); pon("roca1", x, z, s, { dy: -.25, rx: (r() - .5) * .5, rz: (r() - .5) * .5 }); mundo.circulo(x, z, 1.35 * s, y - 2, y + 1.2 * s); }, 4);
  esparcir(620, (x, z, n, q) => { if (q < .45 || n < .93) return; const s = 2.2 + r() * 3.2, y = mundo.altura(x, z); pon("cactus", x, z, s, { dy: -.02 }); mundo.circulo(x, z, .1 * s, y - 1, y + s); }, 3);
  esparcir(120, (x, z, n, q) => { if (n > .94) arbol(r() < .6 ? "arbolseco" : "acacia", x, z, .55 + r() * .4); }, 8);
  esparcir(1500 * dens, (x, z, n, q) => { if (n > .9 && q > .4) pon("arbusto", x, z, .35 + r() * .75); });
  esparcir(1100 * dens, (x, z, n, q) => { if (n > .92) pon("agave", x, z, .6 + r() * .9, { dy: -.03 }); });
  esparcir(3400 * dens, (x, z, n) => pon("roca3", x, z, .3 + r() * r() * 2.6, { dy: -.06, rx: r(), rz: r() }), 0);
  for (let i = 0; i < 2600 * dens; i++) { const x = rnd(), z = rnd(); if (!fuera(x, z, 0) || mundo.ruido(x / 60, z / 60 + 50) < .5) continue; for (let k = 0; k < 4; k++) pon("pasto", x + (r() - .5) * 5, z + (r() - .5) * 5, .5 + r() * .8); }
  for (let i = 0; i < 26; i++) { if (i < 12 && libre[i]) { const a = r() * 6.28; cofre(libre[i][0] + Math.cos(a) * libre[i][2], libre[i][1] + Math.sin(a) * libre[i][2], undefined, { hundido: .12 }); } else { const x = rnd() * .8, z = rnd() * .8; if (fuera(x, z, 5) && mundo.normal(x, z)[1] > .9) cofre(x, z, undefined, { hundido: .16 }); } }

  // mata de pasto seco hecha por código
  const mata = () => { const p = [], n = [], c = [], u = []; for (let i = 0; i < 16; i++) { const a = r() * 6.28, l = .25 + r() * .45, d = .1 + r() * .32, w = .009 + r() * .008, bx = Math.cos(a) * .06 * r(), bz = Math.sin(a) * .06 * r(), px = -Math.sin(a) * w, pz = Math.cos(a) * w, m = [bx + Math.cos(a) * d * .35, l * .6, bz + Math.sin(a) * d * .35], t = [bx + Math.cos(a) * d, l, bz + Math.sin(a) * d]; const q = [[bx - px, 0, bz - pz], [bx + px, 0, bz + pz], [m[0] + px * .8, m[1], m[2] + pz * .8], [m[0] - px * .8, m[1], m[2] - pz * .8], t]; const k = .75 + r() * .4; for (const j of [0, 1, 2, 0, 2, 3, 3, 2, 4]) { p.push(...q[j]); n.push(0, 1, 0); u.push(0, 0); const f = (.45 + q[j][1] * 1.1) * k; c.push(.72 * f, .57 * f, .3 * f); } } const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3)); g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(u, 2)); return g; };
  const uV = { value: 0 }; escenario.uViento = uV;
  const mece = (m, f) => { m.onBeforeCompile = s => { s.uniforms.uV = uV; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uV;").replace("#include <begin_vertex>", `#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat fz=instanceMatrix[3][0]*.13+instanceMatrix[3][2]*.09;transformed.x+=(sin(uV*1.7+fz)+sin(uV*3.9+fz*2.)*.4)*${f}*max(position.y,0.);\n#endif`); }; return m; };
  // Las hojas dejan pasar la luz: se iluminan como si miraran hacia arriba
  const follaje = s => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.62));").replace("#include <opaque_fragment>", "outgoingLight*=1.35;\n#include <opaque_fragment>"); };
  const VIS = { pasto: 95, roca3: 150, agave: 190, arbusto: 230, cactus: 520, roca1: 620, acacia: 620, arbolseco: 620, palma1: 720, palma2: 720, roca2: 1400 };
  const CEL = { pasto: 100, roca3: 160, agave: 160, arbusto: 160 };
  const mq = new Q(), me = new E3(), mp = new V3(), ms = new V3(), mm = new M4();
  for (const k in listas) {
    const partes = [];
    if (k === "pasto") partes.push([mata(), mece(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 1 }), ".16"), new M4()]);
    else { const e = modelos[k].scene; e.updateMatrixWorld(true); e.traverse(o => { if (o.isMesh) { const m = o.material; m.metalness = Math.min(m.metalness, .3); if (m.transparent || m.alphaTest) { m.transparent = false; m.alphaTest = .45; m.side = T.DoubleSide; m.depthWrite = true; } if (/palma|acacia|arbusto/.test(k)) { if (!m.userData.v) { m.userData.v = 1; m.onBeforeCompile = follaje; } } partes.push([o.geometry, m, o.matrixWorld.clone()]); } }); }
    const C = CEL[k] || 300, grupos = new Map();
    for (const i of listas[k]) { const q = Math.floor(i.x / C) + "," + Math.floor(i.z / C); if (!grupos.has(q)) grupos.set(q, []); grupos.get(q).push(i); }
    for (const [, g] of grupos) for (const [geo, mat, base] of partes) {
      const im = new T.InstancedMesh(geo, mat, g.length); let sx = 0, sz = 0;
      g.forEach((i, n) => { mm.compose(mp.set(i.x, i.y, i.z), mq.setFromEuler(me.set(i.rx, i.ry, i.rz)), ms.set(i.s, i.s, i.s)).multiply(base); im.setMatrixAt(n, mm); sx += i.x; sz += i.z; });
      im.castShadow = k !== "pasto" && k !== "roca3"; im.receiveShadow = true; im.matrixAutoUpdate = false; im.computeBoundingSphere();
      im.userData = { x: sx / g.length, z: sz / g.length, dist: (VIS[k] || 620) + C * .5 }; escena.add(im); escenario.cajas.push(im);
    }
  }

  // ---------- puertas que se abren, se cierran y tienen seguro ----------
  const hoja = color => {
    lote = {}; const b = new M4(); for (let i = 0; i < 4; i++) pieza("madera", cajaGeo(.284, 2.12, .055, 1), L(b, .15 + i * .29, 1.14, 0), color);
    for (const h of [.42, 1.88]) for (const z of [-.045, .045]) pieza("madera", cajaGeo(1.1, .15, .035, 1), L(b, .585, h, z), color); for (const z of [-.045, .045]) pieza("madera", cajaGeo(1.72, .13, .03, 1), L(b, .585, 1.15, z, 0, 0, .98), color);
    const m = new T.Mesh(T.mergeGeometries(lote.madera), mats.madera); lote = {};
    for (const z of [-.09, .09]) { pieza("liso", new T.TorusGeometry(.06, .013, 8, 18), L(b, 1.05, 1.06, z), 0x2a2522); pieza("liso", cajaGeo(.1, .2, .02), L(b, 1.05, 1.13, z * .75), 0x2a2522); }
    m.add(new T.Mesh(T.mergeGeometries(lote.liso), mats.liso)); lote = {};
    pieza("madera", cajaGeo(1.5, .13, .09, 1), L(b, .585, 1.42, -.12), 0xd2ab84); for (const a of [.12, 1.05]) pieza("liso", cajaGeo(.06, .24, .15), L(b, a, 1.4, -.11), 0x2a2522); // tranca
    const t = new T.Mesh(T.mergeGeometries([...lote.madera]), mats.madera); t.add(new T.Mesh(T.mergeGeometries(lote.liso), mats.liso)); m.add(t); lote = null; m.traverse(o => { o.castShadow = o.receiveShadow = true; }); m.userData.tranca = t; return m;
  };
  for (const p of escenario.puertas) { const m = p.m = hoja(p.color); m.position.set(p.bx, p.y, p.bz); m.rotation.y = p.ry; m.userData = { ...m.userData, x: p.x, z: p.z, dist: 260 }; m.userData.tranca.visible = false; escena.add(m); escenario.cajas.push(m); p.alto = p.col.y1; }
  escenario.puerta = (id, ab, seg) => { const p = escenario.puertas[id]; if (!p) return null; p.ab = ab ? 1 : 0; p.seg = seg || null; p.col.y1 = ab ? -1e9 : p.alto; p.m.userData.tranca.visible = !!seg; return p; };

  // ---------- fuego ----------
  const uF = { value: 0 }, fg = new T.PlaneGeometry(1, 1.5); fg.translate(0, .7, 0);
  const fm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { t: uF }, vertexShader: "varying vec2 u;varying float f;void main(){u=uv;f=instanceMatrix[3][0];vec4 c=viewMatrix*vec4(instanceMatrix[3].xyz,1.);c.xy+=position.xy*vec2(1.,1.);gl_Position=projectionMatrix*c;}", fragmentShader: `varying vec2 u;varying float f;uniform float t;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
void main(){vec2 p=u;float x=(p.x-.5)*2.;float z=n(vec2(x*2.5+f,p.y*3.-t*2.6))*.6+n(vec2(x*5.,p.y*7.-t*4.5+f))*.4;x+=(z-.5)*p.y*1.1;float m=(1.-smoothstep(.0,.62*(1.-p.y*.85),abs(x)))*smoothstep(0.,.08,p.y)*smoothstep(1.,.25,p.y+z*.35);
vec3 c=mix(vec3(1.,.17,.02),vec3(1.,.72,.25),smoothstep(.25,.9,m));gl_FragColor=vec4(c*3.2,m);
#include <colorspace_fragment>
}` });
  const fuego = new T.InstancedMesh(fg, fm, escenario.fogatas.length); escenario.fogatas.forEach((p, i) => fuego.setMatrixAt(i, mm.makeTranslation(p.x, p.y, p.z))); fuego.frustumCulled = false; escena.add(fuego);

  // ---------- agua con reflejos planos ----------
  const res = calidad === "alta" ? 768 : 384, aguas = [];
  const agua = (geo, x, y, z, charco) => { const m = new T.Reflector(geo, { textureWidth: res, textureHeight: res, clipBias: .003, shader: sombraAgua(charco), multisample: 0 }); m.material.transparent = true; m.material.depthWrite = !charco; m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.visible = false; m.renderOrder = 1; escena.add(m); return m; };
  for (const l of mundo.lugares) if (l.tipo === "oasis") {
    const g = new T.CircleGeometry(l.r * .95, 40), m = agua(g, l.x, l.h - 1.15, l.z, false), f = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0x2c5a63, roughness: .15, metalness: .3 })); f.rotation.x = -Math.PI / 2; f.position.copy(m.position); escena.add(f);
    aguas.push({ m, f, x: l.x, z: l.z, r: l.r * .62, y: l.h - 1.15 });
  }
  const pueblo = mundo.lugares[0], charcos = agua(new T.PlaneGeometry(150, 150), pueblo.x, pueblo.h + .035, pueblo.z, true); aguas.push({ m: charcos, x: 0, z: 0, charco: 1 });
  escenario.aguas = aguas; escenario.enAgua = (x, z, y) => aguas.some(a => !a.charco && y < a.y - .25 && Math.hypot(a.x - x, a.z - z) < a.r + 4);

  // luces cálidas: solo se encienden las más cercanas
  const luces = []; for (let i = 0; i < (calidad === "alta" ? 5 : 3); i++) { const l = new T.PointLight(0xffa04a, 0, 17, 1.7); escena.add(l); luces.push(l); }
  const BRILLO = { adobe: 1.65, cal: 1.72, gavion: 1.7, madera: 1.9, piso: 1.15, liso: 1.15 };
  let cuenta = 0, t = 0;
  escenario.actualizar = (dt, cam, cielo, mojado, lluvia) => {
    for (const p of escenario.puertas) if (Math.abs(p.ang - p.ab * 1.7) > .002) { p.ang += (p.ab * 1.7 - p.ang) * lim(dt * 5); p.m.rotation.y = p.ry + p.ang; }
    t += dt; uV.value = t * (1 + lluvia); uF.value = t; const N = Math.max(1 - cielo.dia, lluvia * .55);
    mats.vidrio.emissiveIntensity = suave(.35, .8, N) * 1.9; mats.foco.emissiveIntensity = .15 + suave(.3, .8, N) * 5;
    for (const k in BRILLO) { mats[k].color.setScalar(BRILLO[k] * (1 - (k === "piso" ? 0 : mojado * .3))); if (k === "cal") mats[k].color.b *= 1.55; if (k === "adobe") mats[k].color.b *= 1.35; }
    if (cuenta-- <= 0) {
      cuenta = 12; for (const g of escenario.cajas) g.visible = Math.hypot(g.userData.x - cam.x, g.userData.z - cam.z) < g.userData.dist;
      let m = null, md = 260; for (const a of aguas) { a.m.visible = false; if (a.f) a.f.visible = true; const d = Math.hypot(a.x - cam.x, a.z - cam.z); if (a.charco && (mojado < .12 || d > 95)) continue; if (d < md) { md = d; m = a; } }
      if (m) { m.m.visible = true; if (m.f) m.f.visible = false; }
      const c = [...escenario.fogatas.map(p => [p, 1]), ...(N > .35 ? escenario.lamparas.map(p => [p, 0]) : [])].map(([p, f]) => [Math.hypot(p.x - cam.x, p.y - cam.y, p.z - cam.z), p, f]).filter(q => q[0] < 70).sort((a, b) => a[0] - b[0]);
      luces.forEach((l, i) => { const q = c[i]; l.userData.f = q ? (q[2] ? 26 * (.35 + N * .65) : 11 * suave(.35, .8, N)) * (1 - suave(45, 70, q[0])) : 0; l.userData.fuego = q && q[2]; if (q) l.position.set(q[1].x, q[1].y + (q[2] ? .9 : -.1), q[1].z); });
    }
    for (const l of luces) l.intensity = l.userData.f ? l.userData.f * (l.userData.fuego ? .8 + Math.sin(t * 13) * .1 + Math.sin(t * 7.3) * .12 : 1) : 0;
    for (const a of aguas) if (a.m.visible) { const u = a.m.material.uniforms; u.uT.value = t; u.uLluvia.value = lluvia; u.uAlfa.value = a.charco ? suave(.12, .8, mojado) : 1; u.uFondo.value.setRGB(...(a.charco ? [.10, .075, .05] : [.035, .13, .13])).multiplyScalar(mez(.12, 1, cielo.dia)); u.uNiebla.value.copy(escena.fog.color); u.uDens.value = escena.fog.density; u.uSol.value.copy(cielo.U.uSol.value); u.uSolC.value.copy(cielo.luz.color).multiplyScalar(cielo.luz.intensity * .25 * cielo.dia); }
  };
  return escenario;
}

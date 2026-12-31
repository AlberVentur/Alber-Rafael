// Personajes con esqueleto: caminan, corren, montan y sujetan las armas con cinemática inversa.
import * as T from "../lib/three.js";
import { lim, mez } from "./mundo.js";
const V = T.Vector3, Q = T.Quaternion;

// a = posición a lo largo del cañón, y = altura (medidas sobre el modelo); der/izq = agarres
export const ARMAS = {
  revolver: { nombre: "Revólver", precio: 0, dano: 34, cad: .34, disp: .008, alcance: 140, largo: .3, ry: Math.PI, inc: 0, corta: true, der: [-.367, .2], izq: [-.33, .17], boca: [.5, .42], mira: .083, retro: 1.3, zoom: 52, pose: [.115, -.165, -.5], sonido: [1, 210, .32] },
  escopeta: { nombre: "Escopeta", precio: 180, dano: 17, perdigones: 8, cad: .85, disp: .045, alcance: 55, largo: 1.12, ry: Math.PI, inc: .138, der: [-.2, .075], izq: [.02, .055], boca: [.495, .011], mira: .062, retro: 2.6, zoom: 54, pose: [.16, -.17, -.3], sonido: [1.3, 130, .5] },
  metralleta: { nombre: "Metralleta", precio: 420, dano: 20, cad: .085, auto: true, disp: .02, alcance: 120, largo: .84, ry: Math.PI / 2, inc: 0, der: [-.086, .13], izq: [.226, .135], boca: [.5, .235], mira: .13, retro: .55, zoom: 52, pose: [.15, -.2, -.33], sonido: [.75, 260, .2] },
  fusil: { nombre: "Fusil de asalto", precio: 750, dano: 34, cad: .11, auto: true, disp: .009, alcance: 260, largo: .92, ry: Math.PI / 2, inc: -.21, der: [-.204, .11], izq: [.134, .2], boca: [.495, .35], mira: .168, retro: .7, zoom: 42, pose: [.15, -.21, -.33], sonido: [1, 190, .28] },
  francotirador: { nombre: "Francotirador", precio: 1200, dano: 160, cad: 1.25, disp: .0008, alcance: 900, largo: 1.12, ry: Math.PI / 2, inc: 0, der: [-.285, .075], izq: [.03, .085], boca: [.495, .127], mira: .11, retro: 3.2, zoom: 13, telescopio: true, pose: [.15, -.18, -.3], sonido: [1.5, 110, .85] }
};

export function crearArma(modelos, id, env) {
  const d = ARMAS[id], G = new T.Group(), inc = new T.Group(), giro = new T.Group(), m = modelos[id].scene.clone(true);
  giro.rotation.y = d.ry; giro.add(m); inc.rotation.x = d.inc; inc.add(giro); inc.scale.setScalar(d.largo); G.add(inc);
  const pt = ([a, y]) => new V(0, y * Math.cos(d.inc) + a * Math.sin(d.inc), y * Math.sin(d.inc) - a * Math.cos(d.inc)).multiplyScalar(d.largo);
  const o = pt(d.der); inc.position.copy(o).negate(); G.updateMatrixWorld(true);
  m.traverse(k => {
    if (!k.isMesh) return; k.castShadow = true; k.material = k.material.clone(); k.material.envMap = env; k.material.envMapIntensity = .8; k.frustumCulled = false;
    if (id === "escopeta") { // el modelo trae dos cartuchos sueltos al lado: fuera
      const g = k.geometry = k.geometry.clone(), ix = g.index.array, p = g.attributes.position, v = new V(), M = new T.Matrix4().makeRotationY(d.ry).multiply(relativa(k, m)), out = [];
      const cae = i => { v.fromBufferAttribute(p, i).applyMatrix4(M); return v.y < .036 && -v.z < -.17 && -v.z > -.26; };
      for (let i = 0; i < ix.length; i += 3) if (!cae(ix[i])) out.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(out);
    }
  });
  G.userData = { id, d, boca: pt(d.boca).sub(o), izq: pt(d.izq).sub(o) };
  return G;
}
function relativa(o, hasta) { const m = new T.Matrix4(); while (o) { o.updateMatrix(); m.premultiply(o.matrix); if (o === hasta) break; o = o.parent; } return m; }

const tq = new Q(), tq2 = new Q(), tq3 = new Q(), a = new V(), b = new V(), c = new V(), e = new V(), f = new V(), g = new V(), mB = new T.Matrix4(), EUL = new T.Euler();
const BRAZOS = /UpperArm|Forearm|Hand|Finger/;

export class Persona {
  constructor(modelo, { sombrero, soloBrazos } = {}) {
    this.raiz = new T.Group(); this.cuerpo = T.clonarEsqueleto(modelo.scene); this.cuerpo.rotation.y = Math.PI; this.raiz.add(this.cuerpo);
    this.raiz.updateMatrixWorld(true); this.h = {}; this.rl = {}; this.rw = {}; this.fase = 0; this.t = Math.random() * 9;
    this.cuerpo.traverse(o => {
      if (o.isBone) { const n = o.name.replace(/^Bip01_?/, ""); this.h[n] = o; this.rl[n] = o.quaternion.clone(); }
      if (o.isMesh) { o.frustumCulled = false; o.castShadow = !soloBrazos; o.receiveShadow = !soloBrazos; o.material.metalness = 0; if (soloBrazos) this.recortar(o); }
    });
    this.cuerpo.rotation.y = 0; this.raiz.updateMatrixWorld(true);
    const P = {}; for (const n in this.h) { P[n] = this.h[n].getWorldPosition(new V()); this.rw[n] = this.h[n].parent.getWorldQuaternion(new Q()); }
    this.pel0 = this.h.Pelvis.position.clone(); this.pelP = this.h.Pelvis.parent.getWorldQuaternion(new Q()).invert(); this.pelS = this.h.Pelvis.parent.getWorldScale(new V()).x; this.altCadera = P.Pelvis.y; this.hombro = P.L_UpperArm.y;
    this.mano = {};
    for (const s of ["L", "R"]) {
      const H = this.h[s + "_Hand"], w = H.getWorldQuaternion(new Q()), inv = w.clone().invert(), W = P[s + "_Hand"];
      const F = P[s + "_Finger2"].clone().sub(W).normalize(), S = P[s + "_Finger1"].clone().sub(P[s + "_Finger4"]).normalize(), N = new V().crossVectors(F, S).normalize(); S.crossVectors(N, F).normalize();
      const palma = N.clone(); if (palma.x * Math.sign(W.x) > 0) palma.negate();
      const giro = new V().crossVectors(F, palma).normalize();
      const base = new Q().setFromRotationMatrix(mB.makeBasis(F.clone().applyQuaternion(inv), S.clone().applyQuaternion(inv), N.clone().applyQuaternion(inv)));
      this.mano[s] = { base: base.invert(), giro, sN: Math.sign(palma.dot(N)), l1: P[s + "_UpperArm"].distanceTo(P[s + "_Forearm"]), l2: P[s + "_Forearm"].distanceTo(W) };
    }
    this.cuerpo.rotation.y = Math.PI; this.raiz.updateMatrixWorld(true);
    if (sombrero && !soloBrazos) {
      const s = sombrero.scene.clone(true), k = new T.Group(); s.scale.setScalar(.4); s.traverse(o => { if (o.isMesh) o.castShadow = true; }); k.add(s);
      const H = this.h.Head, cabeza = H.getWorldPosition(new V()); H.add(k); const wq = H.getWorldQuaternion(new Q()), ws = H.getWorldScale(new V());
      k.quaternion.copy(wq.invert()); k.scale.setScalar(1 / ws.x); k.position.copy(H.worldToLocal(new V(cabeza.x, cabeza.y + .125, cabeza.z - .025)));
    }
  }
  recortar(o) {
    const g = o.geometry = o.geometry.clone(), si = g.attributes.skinIndex, sw = g.attributes.skinWeight, ok = o.skeleton.bones.map(k => BRAZOS.test(k.name)), ix = g.index.array, out = [];
    const de = i => { let s = 0; for (let k = 0; k < 4; k++) if (ok[si.getComponent(i, k)]) s += sw.getComponent(i, k); return s > .5; };
    for (let i = 0; i < ix.length; i += 3) if (de(ix[i]) && de(ix[i + 1]) && de(ix[i + 2])) out.push(ix[i], ix[i + 1], ix[i + 2]);
    g.setIndex(out); o.visible = out.length > 0; o.material = o.material.clone(); o.material.side = T.DoubleSide;
  }
  // Gira un hueso con ejes del personaje (x: derecha-izquierda, y: arriba, z: adelante)
  g(n, x = 0, y = 0, z = 0) { const w = this.rw[n]; tq.setFromEuler(EUL.set(x, y, z)); tq2.copy(w).invert().multiply(tq).multiply(w).multiply(this.rl[n]); this.h[n].quaternion.copy(tq2); }
  dedos(s, cierre, pulgar = .5) {
    const M = this.mano[s]; for (let d = 0; d < 5; d++) for (const k of ["", "1", "2"]) { const n = s + "_Finger" + d + k, w = this.rw[n]; tq.setFromAxisAngle(M.giro, d ? cierre * (k ? 1.05 : .8) * (d === 1 && cierre > .5 ? .72 : 1) : pulgar * .45); this.h[n].quaternion.copy(w).invert().multiply(tq).multiply(w).multiply(this.rl[n]); }
  }
  // Lleva la mano a un punto del mundo; dd = hacia dónde apuntan los dedos, dl = hacia dónde queda el índice
  brazo(s, punto, dd, dl, codo) {
    const U = this.h[s + "_UpperArm"], F = this.h[s + "_Forearm"], H = this.h[s + "_Hand"], M = this.mano[s];
    U.quaternion.copy(this.rl[s + "_UpperArm"]); F.quaternion.copy(this.rl[s + "_Forearm"]); U.updateWorldMatrix(true, false);
    a.setFromMatrixPosition(U.matrixWorld); g.crossVectors(dd, dl).multiplyScalar(M.sN);
    b.copy(punto).addScaledVector(dd, -.085).addScaledVector(g, -.028); // muñeca
    c.subVectors(b, a); let D = c.length(); const max = (M.l1 + M.l2) * .995; c.normalize(); if (D > max) { D = max; b.copy(a).addScaledVector(c, D); }
    const x = (M.l1 * M.l1 - M.l2 * M.l2 + D * D) / (2 * D), y = Math.sqrt(Math.max(0, M.l1 * M.l1 - x * x));
    e.copy(codo).addScaledVector(c, -codo.dot(c)).normalize(); f.copy(a).addScaledVector(c, x).addScaledVector(e, y); // codo
    this.apuntar(U, F, e.copy(f).sub(a).normalize()); F.updateWorldMatrix(true, false); this.apuntar(F, H, e.copy(b).sub(f).normalize());
    mB.makeBasis(dd, dl, g.crossVectors(dd, dl)); tq.setFromRotationMatrix(mB).multiply(M.base); H.parent.updateWorldMatrix(false, false); H.parent.getWorldQuaternion(tq2); H.quaternion.copy(tq2.invert().multiply(tq));
  }
  apuntar(hueso, hijo, dir) {
    hueso.getWorldQuaternion(tq); g.copy(hijo.position).normalize().applyQuaternion(tq); tq2.setFromUnitVectors(g, dir).multiply(tq);
    hueso.parent.getWorldQuaternion(tq3); hueso.quaternion.copy(tq3.invert().multiply(tq2));
  }
  agarrar(arma) {
    const G = arma, D = G.userData; G.updateWorldMatrix(true, false); G.getWorldQuaternion(tq3); const q = tq3.clone();
    const ad = new V(0, 0, -1).applyQuaternion(q), ar = new V(0, 1, 0).applyQuaternion(q), der = new V(1, 0, 0).applyQuaternion(q), p = G.getWorldPosition(new V());
    this.dedos("R", 1.25, 1.1); const dd = ad.clone().multiplyScalar(.93).addScaledVector(ar, -.12).addScaledVector(der, -.3).normalize(), dl = ar.clone().addScaledVector(dd, -ar.dot(dd)).normalize();
    this.brazo("R", p.clone().addScaledVector(der, .012).addScaledVector(ar, -.005), dd, dl, der.clone().multiplyScalar(.6).addScaledVector(ar, -1));
    { const pi = D.izq.clone().applyMatrix4(G.matrixWorld), empu = D.id === "fusil" || D.id === "metralleta"; this.dedos("L", D.d.corta ? 1.05 : empu ? 1.25 : .95, D.d.corta ? .5 : 1.2);
      if (D.d.corta) { pi.addScaledVector(der, -.034).addScaledVector(ar, -.012).addScaledVector(ad, .012); const d3 = ad.clone().multiplyScalar(.8).addScaledVector(der, .6).addScaledVector(ar, -.1).normalize(), l3 = ar.clone().addScaledVector(d3, -ar.dot(d3)).normalize(); this.brazo("L", pi, d3, l3, der.clone().multiplyScalar(-.8).addScaledVector(ar, -1)); return; }
      const d2 = empu ? ad.clone().multiplyScalar(.8).addScaledVector(der, .5).normalize() : der.clone().multiplyScalar(.72).addScaledVector(ar, .42).addScaledVector(ad, .5).normalize(), l2 = (empu ? ar : ad).clone(); l2.addScaledVector(d2, -l2.dot(d2)).normalize();
      this.brazo("L", pi, d2, l2, der.clone().multiplyScalar(-.7).addScaledVector(ar, -1)); }
  }
  // Cuerpo entero para compañeros y vendedores
  animar(dt, { vel = 0, atras = 0, cab = 0, montado = false, arma = null, trote = 0 } = {}) {
    this.t += dt; const corre = lim((vel - 2.5) / 3.5), k = lim(vel / 1.6); this.fase += dt * (vel > .1 ? mez(5.2, 10.5, corre) * mez(.6, 1, k) * (atras ? -1 : 1) : 0);
    const F = this.fase, A = mez(.48, .85, corre) * k, h = this.h.Pelvis, resp = Math.sin(this.t * 1.6) * .012;
    let baja = 0;
    if (montado) { for (const s of ["L", "R"]) { const q = s === "L" ? 1 : -1; this.g(s + "_Thigh", -1.18, 0, q * .5); this.g(s + "_Calf", 1.25); this.g(s + "_Foot", -.15); } baja = 0; }
    else {
      for (const [s, d] of [["L", 0], ["R", Math.PI]]) { const m = Math.sin(F + d), r = Math.max(0, Math.cos(F + d)); this.g(s + "_Thigh", -(m * A + .1 * corre)); this.g(s + "_Calf", (.08 + r * mez(.75, 1.5, corre)) * k + corre * .2); this.g(s + "_Foot", -m * .2 * k); }
      baja = (Math.abs(Math.cos(F)) * .035 - .03 - corre * .05) * k;
    }
    h.position.copy(this.pel0).add(a.set(0, baja, 0).applyQuaternion(this.pelP).divideScalar(this.pelS));
    const incl = montado ? .06 + trote * .12 : corre * .2;
    this.g("Spine", incl, Math.sin(F) * .1 * k * (arma ? .3 : 1)); this.g("Spine1", resp - (arma ? cab * .3 : 0), arma && !montado ? -.0 : 0); this.g("Neck", -incl * .5); this.g("Head", -cab * (arma ? .55 : .8));
    if (!arma) for (const [s, d, q] of [["L", Math.PI, 1], ["R", 0, -1]]) { const m = Math.sin(F + d); this.g(s + "_UpperArm", -m * A * .75 + (montado ? -.55 : 0), 0, -q * .72); this.g(s + "_Forearm", -(.18 + corre * 1.05 + (montado ? .5 : 0)), q * -.1, 0); this.g(s + "_Hand"); this.dedos(s, .35 + corre * .5, .3); }
    else {
      const largo = !arma.userData.d.corta; arma.position.set(largo ? .13 : .06, this.hombro - (largo ? .14 : .02) + (montado ? 0 : baja), largo ? -.27 : -.5); arma.position.y += cab * .3; arma.rotation.set(cab, largo ? .06 : 0, 0);
      this.raiz.updateMatrixWorld(true); this.agarrar(arma);
    }
  }
}

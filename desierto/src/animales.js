// Fauna del desierto. El anfitrión de la partida decide qué hace cada animal; el invitado solo los ve moverse.
import * as T from "../lib/three.js";
import { lim, girar, suave } from "./mundo.js";

export const ESPECIES = {
  camello: { nombre: "Camello", alto: 2.35, vida: 170, carne: 5, paso: 1.1, corre: 8, rw: 1.5, rr: 6.5, radio: .75, largo: 1.25, huye: 14 },
  cabra: { nombre: "Cabra", alto: 1, vida: 60, carne: 3, paso: .8, corre: 5.2, rw: 1.1, rr: 1.5, radio: .34, largo: .5, huye: 13 },
  conejo: { nombre: "Conejo", alto: .4, vida: 14, carne: 1, paso: .7, corre: 6.8, rw: 1, rr: 3.4, radio: .2, largo: .15, huye: 16 },
  zorro: { nombre: "Zorro", alto: .62, vida: 34, carne: 1, paso: 1, corre: 7.6, rw: 1.1, rr: 5, radio: .25, largo: .4, huye: 20 },
  lobo: { nombre: "Lobo", alto: 1, vida: 75, carne: 2, paso: 1.3, corre: 7, rw: 1.4, rr: 6, radio: .34, largo: .55, huye: 0 },
  gavilan: { nombre: "Gavilán", alto: .4, vida: 10, carne: 1, paso: 9, corre: 13, rw: 9, rr: 9, radio: .5, largo: .1, huye: 0, vuela: true },
  caballo: { nombre: "Caballo", alto: 2.05, vida: 1e9, carne: 0, paso: 1.3, corre: 13, rw: 1.7, rr: 15, radio: .6, largo: 1.1, huye: 0 }
};
const PESO_DIA = [["camello", 3], ["cabra", 4], ["conejo", 4], ["zorro", 2], ["gavilan", 3], ["lobo", .5]], PESO_NOCHE = [["camello", 2], ["cabra", 1.5], ["conejo", 2], ["zorro", 3], ["lobo", 3.2]];
const V = T.Vector3, q1 = new T.Quaternion(), q2 = new T.Quaternion(), v1 = new V(), up = new V(0, 1, 0);

export function crearAnimales(escena, mundo, modelos) {
  const lista = new Map(), libres = {}, moldes = {}; let sig = 1; const eventos = [];
  const molde = tipo => {
    if (moldes[tipo]) return moldes[tipo];
    const base = tipo.replace(/\d$/, ""), g = modelos[tipo], o = g.scene, mx = new T.AnimationMixer(o), c = T.AnimationClip.findByName(g.animations, "idle"), ac = mx.clipAction(c); ac.play(); mx.update(.01); o.updateMatrixWorld(true);
    const bx = new T.Box3().setFromObject(o, true), h = bx.max.y - bx.min.y, s = ESPECIES[base].alto / h; ac.stop(); mx.uncacheRoot(o);
    return moldes[tipo] = { s, y: ESPECIES[base].vuela ? 0 : -bx.min.y * s, clips: g.animations };
  };
  const vestir = a => {
    const k = a.tipo === "caballo" ? "caballo" + (a.id % 3 + 1) : a.tipo, m = molde(k); let o = (libres[k] ||= []).pop();
    if (!o) {
      const g = new T.Group(), c = T.clonarEsqueleto(modelos[k].scene); c.scale.multiplyScalar(m.s); c.position.y += m.y; g.add(c); const mezcla = new T.AnimationMixer(c), ac = {};
      for (const cl of m.clips) ac[cl.name] = mezcla.clipAction(cl); if (ac.death) { ac.death.setLoop(T.LoopOnce); ac.death.clampWhenFinished = true; }
      c.traverse(e => { if (e.isMesh) { e.castShadow = e.receiveShadow = true; e.frustumCulled = false; e.material.metalness = 0; e.material.roughness = Math.max(.75, e.material.roughness); } }); o = { g, mezcla, ac, k };
    }
    o.act = null; o.mezcla.stopAllAction(); escena.add(o.g); a.o = o; a.vista = null;
  };
  const desvestir = a => { if (a.o) { escena.remove(a.o.g); libres[a.o.k].push(a.o); a.o = null; } };
  const clip = (a, n, ts = 1) => { const o = a.o; let ac = o.ac[n] || o.ac.walk || o.ac.idle; ac.timeScale = ts; if (o.act === ac) return; ac.reset().play(); if (o.act) ac.crossFadeFrom(o.act, .25, false); o.act = ac; };
  const crear = (tipo, x, z, id = sig++) => { const E = ESPECIES[tipo], a = { id, tipo, x, z, y: mundo.altura(x, z), yaw: Math.random() * 6.28, vel: 0, est: 0, vida: E.vida, t: Math.random() * 4, casa: [x, z], alt: 18 + Math.random() * 18 }; if (E.vuela) a.y += a.alt; a.rx = x; a.rz = z; a.ry = a.y; a.ryaw = a.yaw; lista.set(id, a); sig = Math.max(sig, id + 1); return a; };
  const M = { lista, crear, eventos, ESPECIES };
  M.quitar = id => { const a = lista.get(id); if (a) { desvestir(a); lista.delete(id); } };
  M.vaciar = () => { for (const a of lista.values()) desvestir(a); lista.clear(); };
  // est: 0 quieto, 1 anda, 2 corre, 3 muerto, 4 ataca, 5 montado
  M.herir = (id, dano, de) => { const a = lista.get(id); if (!a || a.est === 3 || a.tipo === "caballo") return null; a.vida -= dano; if (a.vida <= 0) { a.est = 3; a.vel = 0; a.t = 100; a.muerto = 1; return a; } if (a.tipo === "lobo") a.presa = de.id; else { a.est = 2; a.huir = Math.atan2(-(a.x - de.x), -(a.z - de.z)); a.t = 7; } return a; };
  M.asustar = (x, z, r) => { for (const a of lista.values()) { const E = ESPECIES[a.tipo], d = Math.hypot(a.x - x, a.z - z); if (d < r && a.est < 3 && a.tipo !== "lobo" && a.tipo !== "caballo" && !E.vuela) { a.est = 2; a.huir = Math.atan2(-(a.x - x), -(a.z - z)) + (Math.random() - .5); a.t = 4 + Math.random() * 4; } } };

  let reloj = 0;
  // ---------- solo el anfitrión ----------
  M.simular = (dt, jugadores, noche) => {
    reloj -= dt;
    if (reloj <= 0) {
      reloj = .8;
      for (const a of [...lista.values()]) { if (a.tipo === "caballo") continue; const d = Math.min(...jugadores.map(j => Math.hypot(j.x - a.x, j.z - a.z))); if (d > 340 || (a.est === 3 && a.t < 0)) M.quitar(a.id); }
      for (const j of jugadores) {
        let n = 0, lob = 0; for (const a of lista.values()) if (a.tipo !== "caballo" && a.est !== 3 && Math.hypot(j.x - a.x, j.z - a.z) < 260) { n++; if (a.tipo === "lobo") lob++; }
        if (n >= 20) continue;
        const P = noche > .5 ? PESO_NOCHE : PESO_DIA; let s = Math.random() * P.reduce((s, p) => s + p[1], 0), tipo = "cabra"; for (const [k, p] of P) if ((s -= p) < 0) { tipo = k; break; }
        if (tipo === "lobo" && lob >= (noche > .5 ? 4 : 1)) continue;
        const an = Math.random() * 6.28, d = 75 + Math.random() * 150, x = j.x + Math.cos(an) * d, z = j.z + Math.sin(an) * d;
        if (Math.max(Math.abs(x), Math.abs(z)) > 930 || mundo.normal(x, z)[1] < .86 || jugadores.some(k => Math.hypot(k.x - x, k.z - z) < 60)) continue;
        if (mundo.lugares.some(l => (l.tipo === "pueblo" || l.tipo === "aldea" || (l.tipo === "oasis" && Math.hypot(l.x - x, l.z - z) < l.r * .9)) && Math.hypot(l.x - x, l.z - z) < l.r * (tipo === "gavilan" ? 0 : 1.05))) continue;
        const g = tipo === "cabra" ? 3 : tipo === "camello" ? 2 : tipo === "lobo" ? 2 : 1; for (let i = 0; i < g; i++) crear(tipo, x + (Math.random() - .5) * 9, z + (Math.random() - .5) * 9);
      }
    }
    for (const a of lista.values()) {
      const E = ESPECIES[a.tipo]; a.t -= dt;
      if (a.est === 5) continue;
      if (E.vuela) {
        const piso = mundo.altura(a.x, a.z);
        if (a.est === 3) { a.vy = (a.vy || 0) - 9.8 * dt; a.y = Math.max(piso + .1, a.y + a.vy * dt); continue; }
        a.est = 1; a.vel = E.paso; const dx = a.casa[0] - a.x, dz = a.casa[1] - a.z; a.yaw += dt * .35; if (Math.hypot(dx, dz) > 45) a.yaw = girar(a.yaw, Math.atan2(-dx, -dz), dt * .8);
        a.x -= Math.sin(a.yaw) * a.vel * dt; a.z -= Math.cos(a.yaw) * a.vel * dt; a.y += (piso + a.alt - a.y) * dt * .4; continue;
      }
      if (a.est === 3) continue;
      let j = null, dj = 1e9; for (const k of jugadores) { const d = Math.hypot(k.x - a.x, k.z - a.z); if (d < dj && !k.muerto) { dj = d; j = k; } }
      let meta = a.meta ?? a.yaw, vel = 0;
      if (a.tipo === "lobo") {
        const ve = noche > .5 ? 55 : 20; if (!a.presa && j && dj < ve) a.presa = j.id; const p = a.presa && jugadores.find(k => k.id === a.presa && !k.muerto);
        if (p) { const d = Math.hypot(p.x - a.x, p.z - a.z); if (d > 110) a.presa = null; meta = Math.atan2(-(p.x - a.x), -(p.z - a.z)); if (d < 1.9 + (p.montado ? .8 : 0)) { a.est = 4; if ((a.gol = (a.gol || 0) - dt) <= 0) { a.gol = 1.3; eventos.push({ t: "muerde", a: p.id, d: 9 }); } } else { a.est = 2; vel = E.corre; } }
        else { a.presa = null; if (a.est > 1) a.est = 1; }
      }
      if (a.llamado) { const p = jugadores.find(k => k.id === a.llamado), d = p ? Math.hypot(p.x - a.x, p.z - a.z) : 0; if (!p || d < 4) { a.llamado = null; a.est = 0; a.t = 25; a.casa = [a.x, a.z]; } else { meta = Math.atan2(-(p.x - a.x), -(p.z - a.z)); a.est = 2; vel = d > 14 ? 11 : 4; } }
      else if (a.est === 2 && a.tipo !== "lobo") { meta = a.huir; vel = E.corre; if (a.t < 0) { a.est = 0; a.t = 3; } }
      else if (E.huye && j && dj < E.huye * (j.vel > 3 ? 1.3 : .8)) { a.est = 2; a.t = 3 + Math.random() * 3; a.huir = Math.atan2(-(a.x - j.x), -(a.z - j.z)) + (Math.random() - .5) * .9; }
      else if (a.est < 2) {
        if (a.t < 0) { a.est = a.est ? 0 : 1; a.t = a.est ? 3 + Math.random() * 6 : 3 + Math.random() * 7; const R = a.tipo === "caballo" ? 9 : 40; a.meta = Math.hypot(a.x - a.casa[0], a.z - a.casa[1]) > R ? Math.atan2(-(a.casa[0] - a.x), -(a.casa[1] - a.z)) : Math.random() * 6.28; meta = a.meta; }
        vel = a.est ? E.paso : 0;
      }
      a.vel += (vel - a.vel) * lim(dt * 4); if (a.vel < .05) continue;
      a.yaw = girar(a.yaw, meta, lim(dt * (a.est === 2 ? 4 : 1.8)));
      const p = { x: a.x - Math.sin(a.yaw) * a.vel * dt, y: a.y, z: a.z - Math.cos(a.yaw) * a.vel * dt }; const ch = mundo.empujar(p, E.radio, E.alto, .3), h = mundo.altura(p.x, p.z);
      const sube = (h - a.y) / Math.max(a.vel * dt, .01), agua = mundo.lugares.some(l => l.tipo === "oasis" && Math.hypot(l.x - p.x, l.z - p.z) < l.r * .66);
      if (ch || sube > .8 || agua || Math.max(Math.abs(p.x), Math.abs(p.z)) > 950) { a.meta = a.yaw + 1.5 + Math.random(); a.huir = a.yaw + (Math.random() < .5 ? .9 : -.9); if (!(ch) && !a.llamado && !a.presa) { a.yaw += .3; continue; } }
      a.x = p.x; a.z = p.z; a.y = h;
    }
  };
  M.foto = () => { const r = []; for (const a of lista.values()) r.push([a.id, a.tipo, Math.round(a.x * 100) / 100, Math.round(a.y * 100) / 100, Math.round(a.z * 100) / 100, Math.round(a.yaw * 100) / 100, a.est, Math.round(a.vel * 10) / 10]); return r; };
  M.aplicar = f => { const vi = new Set(); for (const [id, tipo, x, y, z, yaw, est, vel] of f) { if (!ESPECIES[tipo]) continue; vi.add(id); let a = lista.get(id); if (!a) { a = crear(tipo, x, z, id); a.yaw = a.ryaw = yaw; a.ry = y; } Object.assign(a, { x, y, z, yaw, vel }); a.est = est; } for (const id of [...lista.keys()]) if (!vi.has(id)) M.quitar(id); };

  // ---------- dibujo ----------
  M.dibujar = (dt, cam, mio) => {
    for (const a of lista.values()) {
      const E = ESPECIES[a.tipo], d = Math.hypot(a.x - cam.x, a.z - cam.z);
      if (d > (E.vuela ? 420 : 260)) { desvestir(a); a.rx = a.x; a.rz = a.z; a.ry = a.y; a.ryaw = a.yaw; continue; }
      if (!a.o) vestir(a);
      const g = a.o.g, k = a.id === mio ? 1 : lim(dt * 9); if (Math.hypot(a.x - a.rx, a.z - a.rz) > 14) { a.rx = a.x; a.rz = a.z; }
      a.rx += (a.x - a.rx) * k; a.rz += (a.z - a.rz) * k; a.ryaw = a.id === mio ? a.yaw : girar(a.ryaw, a.yaw, k); a.ry += ((E.vuela || a.id === mio ? a.y : mundo.altura(a.rx, a.rz)) - a.ry) * (E.vuela ? k : 1);
      g.position.set(a.rx, a.ry, a.rz); q1.setFromAxisAngle(up, a.ryaw + Math.PI);
      if (!E.vuela) { const n = mundo.normal(a.rx, a.rz, 1); v1.set(n[0] * .75, 1, n[2] * .75).normalize(); q2.setFromUnitVectors(up, v1); g.quaternion.slerp(q2.multiply(q1), a.vista ? lim(dt * 8) : 1); } else { g.quaternion.copy(q1); if (a.est === 3) g.rotateZ(2.6); else g.rotateZ(-.22); }
      a.vista = 1;
      if (a.est === 3) clip(a, "death"); else if (E.vuela) clip(a, "walk", .9 + Math.sin(a.id + performance.now() * .0004) * .5); else if (a.est === 4) clip(a, "attack_melee");
      else if (a.vel > E.paso * 1.8 + .4) { a.o.ac.run ? clip(a, "run", a.vel / E.rr) : clip(a, "walk", a.vel / E.rr); } else if (a.vel > .15) clip(a, "walk", Math.max(.5, a.vel / E.rw)); else clip(a, a.o.ac.feeding && a.id % 2 && a.est !== 5 ? "feeding" : "idle");
      if (d < 130 || (a.id + (performance.now() / 16 | 0)) % 3 === 0) a.o.mezcla.update(d < 130 ? dt : dt * 3);
    }
  };
  // Rayo contra los cuerpos: devuelve el animal más cercano que cruza
  M.rayo = (o, d, max) => {
    let mejor = null, tm = max;
    for (const a of lista.values()) {
      if (a.est === 3 || a.tipo === "caballo" || !a.o) continue; const E = ESPECIES[a.tipo], fx = -Math.sin(a.ryaw), fz = -Math.cos(a.ryaw), y = a.ry + (E.vuela ? 0 : E.alto * .55);
      const n = E.largo > .3 ? 3 : 1; for (let i = -1; i <= n; i++) {
        const cab = i === n, s = n === 1 ? (cab ? .18 : 0) : cab ? E.largo * .95 : i / 2 * E.largo * .62, r = cab ? E.radio * .5 : E.radio * (E.vuela ? 1.2 : .85), cx = a.rx + fx * s, cy = cab && !E.vuela ? a.ry + E.alto * .85 : y, cz = a.rz + fz * s;
        const ox = cx - o.x, oy = cy - o.y, oz = cz - o.z, t = ox * d.x + oy * d.y + oz * d.z; if (t < 0 || t > tm + r) continue; const p2 = ox * ox + oy * oy + oz * oz - t * t; if (p2 > r * r) continue; const te = t - Math.sqrt(r * r - p2); if (te < tm) { tm = te; mejor = { a, t: te, cabeza: cab && n > 1 }; }
      }
    }
    return mejor;
  };
  return M;
}

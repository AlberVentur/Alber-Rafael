// "¿Y si tú y tu crush estuvierais solos en una isla? Día 2" — horizontal 1280x720
import * as THREE from 'three';
import { plano, AMBS, box, std, cut, glowSprite, pointer, canvasTex, lightPanel, smooth, lerp, clamp, rng, beam } from './mundo.js';
import { deitar, bubble, bubbleTex, wordTex, clock, speechTex, screen, textTex } from './extra.js';
import { S, wt } from './tiempos.js';
import { labelT, globo, tomate, heladeria, fogata, bus, viaLactea, huerto } from './amb2.js';
import './amb7.js';
import { cartel, caja, libro, balon, camion, sofa } from './amb3.js';
import { suscribe, telefono } from './amb4.js';
import { bus as busA } from './amb5.js';
import { PISO, escY } from './amb6.js';
import { linterna, cepillo } from './amb3.js';
import { tree, sky } from './motor/kit.js';
import { stars, crowd } from './motor/kit2.js';
import { sunLight, woodFloor, tileFloor } from './comum.js';

export const CENAS = [];
const FIM = 999;
const CAP_ = 573.0;
const end = (i) => (i + 1 < S.length ? S[i + 1] : FIM);
const KZ = (p, q, k) => p.map((v, i) => q[i] + (v - q[i]) * k);
const mk = (cfg, d) => { const K = cfg.k ?? 1.35; if (cfg.c && K !== 1) { const [p0, q0, p1, q1] = cfg.c; cfg.c = [KZ(p0, q0, K), q0, KZ(p1, q1, K), q1]; } else if (cfg.cam && K !== 1) { cfg.cam = cfg.cam.map(([u, p, q]) => [u, KZ(p, q, K), q]); if (cfg.f) cfg.f = cfg.f.map(([u, v]) => [u, v * K]); } if (cfg.c) { const [p0, q0, p1, q1] = cfg.c; cfg.cam = [[0, p0, q0], [d, p1, q1]]; const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); cfg.f = [[0, D(p0, q0)], [d, D(p1, q1)]]; } return cfg; };
const Q = (i, fn) => { const a = S[i], b = end(i), d = Math.min(b, CAP_) - a; CENAS.push([(x, y) => plano(x, y, mk(fn(d, a), d)), a, b]); };
const Qt = (a, b, fn) => { const d = Math.min(b, CAP_) - a; CENAS.push([(x, y) => plano(x, y, mk(fn(d, a), d)), a, b]); };
const Qs = (i, words, fns) => { const a = S[i], b = end(i); const cuts = [a]; let t = a; for (const w of words) { const [ww, n] = Array.isArray(w) ? w : [w, 1]; for (let j = 0; j < n; j++) t = wt(ww, t + .01); cuts.push(t); } cuts.push(b); fns.forEach((fn, k) => Qt(cuts[k], cuts[k + 1], fn)); };
const H = (o) => ({ tipo: 'humano', ...o });
const YO = (o = {}) => H({ glow: .1, ...o });
const dinoT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#5FB04A'; x.beginPath(); x.ellipse(120, 150, 70, 45, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(190, 90, 34, 28, 0, 0, 7); x.fill(); x.fillRect(160, 95, 30, 60); x.fillRect(80, 180, 18, 40); x.fillRect(140, 180, 18, 40); x.beginPath(); x.moveTo(55, 150); x.lineTo(5, 175); x.lineTo(60, 172); x.fill(); x.fillStyle = '#F2C14E'; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(70 + i * 22, 112 - (i % 2) * 4); x.lineTo(81 + i * 22, 88); x.lineTo(92 + i * 22, 112); x.fill(); } x.fillStyle = '#111'; x.beginPath(); x.arc(198, 84, 5, 0, 7); x.fill(); });
const dinoOn = (k) => { if (k.dino) return; const m = cut(dinoT(), .3, .3); m.position.set(0, -.36, .012); m.castShadow = false; k.torso.add(m); k.dino = m; };
const PIJ = (o = {}) => { const p = o.pose; return YO({ outfit: 'avental', ...o, pose: (k, u) => { dinoOn(k); p ? p(k, u) : k.pose(); } }); };
const ELLA = (o = {}) => H({ outfit: 'amarelo', hair: 'long', hairc: '#4A2A1A', lash: true, ...o });
const PEQ = (o = {}) => ELLA({ s: .66, outfit: 'rosa', ...o });
const ABUELO = (o = {}) => H({ outfit: 'jaleco', hair: 'old', hairc: '#E8E2D8', glasses: true, glow: 0, ...o });
const PROF = (o = {}) => H({ outfit: 'jaleco', glasses: true, glow: 0, tint: '#E8E2D8', ...o });
const PATO = (o = {}) => ({ tipo: 'pato', s: 1, ...o });
const R0 = (a, w, from = 0) => wt(w, a + from) - a;
const lab = (c, lines, w, pos, o0 = {}) => { const L0 = Array.isArray(lines) ? lines : [lines]; const sz = o0.size || 72; const o = { w: Math.max(720, Math.max(...L0.map((l) => l.length)) * sz * .66 + 90), ...o0 }; const m = cut(labelT(Array.isArray(lines) ? lines : [lines], { bg: '#2A2A34', fg: '#F2C14E', size: 72, w: 720, h: 150, ...o }), w, w * (o.h || 150) / (o.w || 720)); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
const lw = (c, lines, w, pos, o = {}) => lab(c, lines, w, pos, { bg: '#FBF7EC', fg: '#2A2A34', ...o });
const lp = (c, lines, w, pos, o = {}) => lab(c, lines, w, pos, { bg: '#6A3AB8', fg: '#FFFFFF', ...o });
const gl = (c, txt, w, pos, size) => { const m = globo(txt, w, size || Math.min(80, Math.floor(470 / (txt.length * .62)))); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// encaja rótulos y globos dentro del cuadro (margen 5%): los desplaza en el plano de la cámara si se salen
const _fv = new THREE.Vector3(), _fr = new THREE.Vector3(), _fu = new THREE.Vector3();
const fitView = (m, cam) => { const ud = m.userData; if (ud.fOff && ud.fLast && m.position.equals(ud.fLast)) m.position.sub(ud.fOff); ud.fOff = null; const g = m.geometry && m.geometry.parameters; if (!m.visible || !g || !g.width || !cam.isPerspectiveCamera) return;
  cam.updateMatrixWorld(); m.updateMatrixWorld(); m.getWorldPosition(_fv); const dist = _fv.distanceTo(cam.position); _fv.project(cam); if (_fv.z > 1 || _fv.z < -1) return;
  const hh = Math.tan(cam.fov * Math.PI / 360) * dist, hw = hh * cam.aspect, s = m.scale.x, W = g.width * s / 2 / hw, H = g.height * s / 2 / hh, lim = .95; let dx = 0, dy = 0;
  if (W < lim) { if (_fv.x + W > lim) dx = lim - (_fv.x + W); else if (_fv.x - W < -lim) dx = -lim - (_fv.x - W); }
  if (H < lim) { if (_fv.y + H > lim) dy = lim - (_fv.y + H); else if (_fv.y - H < -lim) dy = -lim - (_fv.y - H); }
  if (!dx && !dy) return; _fr.setFromMatrixColumn(cam.matrixWorld, 0); _fu.setFromMatrixColumn(cam.matrixWorld, 1); const wo = new THREE.Vector3(); m.getWorldPosition(wo); const w1 = wo.clone().addScaledVector(_fr, dx * hw).addScaledVector(_fu, dy * hh); const off = m.parent ? m.parent.worldToLocal(w1).sub(m.parent.worldToLocal(wo.clone())) : w1.sub(wo); m.position.add(off); ud.fOff = off; ud.fLast = m.position.clone(); };
const pop = (m, u, a, b = 1e9, cam) => { if (m.material && m.material.fog) { m.material.fog = false; m.material.needsUpdate = true; } const k = smooth(a, a + .2, u) * (1 - smooth(b, b + .2, u)); m.visible = k > .01; m.scale.setScalar(Math.max(.001, .5 + .5 * k)); if (cam) { pointer(m, cam); fitView(m, cam); } };
const wave = (k, u) => k.pose({ armL: [12, 8], armR: [150 + Math.sin(u * 9) * 18, 20] });
const clap = (k, u) => { const s = Math.abs(Math.sin(u * 10)); k.pose({ armL: [70 + s * 12, 70 + s * 30], armR: [70 + s * 12, 70 + s * 30] }); };
const nod = (k, u) => k.pose({ head: Math.sin(u * 7) * 6, bob: Math.abs(Math.sin(u * 7)) * .02 });
const talkP = (k, u) => k.pose({ armL: [12, 8], armR: [50 + Math.sin(u * 8) * 15, 30], bob: Math.abs(Math.sin(u * 8)) * .015 });
const point = (k) => k.pose({ armL: [12, 8], armR: [95, 0] });
const hold = (k) => k.pose({ armL: [60, 70], armR: [60, 70] });
const hideLegs = (k) => { for (const l of Object.values(k.legs)) { l.th.visible = false; if (l.shin) l.shin.visible = false; } };
const sitP = (k) => { k.pose({ armL: [8, 6], armR: [8, 6] }); hideLegs(k); };
const dance = (k, u, amp = 1) => { const s = Math.sin(u * 7); k.pose({ armL: [40 + s * 30 * amp, 40], armR: [120, 100], lean: s * 8 * amp, bob: Math.abs(Math.cos(u * 7)) * .06 * amp, legL: [s * 10, 0], legR: [-s * 10, 0], head: s * 6 }); };
const hand = (k) => { const v = new THREE.Vector3(); k.arms.R.hand.getWorldPosition(v); return v; };
const rubor = (k) => { const L = [-1, 1].map((s) => { const g = glowSprite('#FF3A4A', .42, 0); g.position.set(s * .2, -.12, .08); k.head.add(g); return g; }); return (v) => L.forEach((g) => (g.material.opacity = v * .85)); };
const notas = (c, n = 6) => { const N = []; for (let i = 0; i < n; i++) { const m = cut(wordTex(i % 2 ? '♪' : '♫', '#F2C14E', 150), .35, .28); m.renderOrder = 5; c.add(m); N.push(m); } return (u, p, cam, on = true) => N.forEach((m, i) => { const f = (u * .5 + i / n) % 1; m.visible = on; m.position.set(p.x + .4 + Math.sin(i * 2 + u) * .3 + f * .4, p.y + f * 1.2, p.z); m.material.opacity = Math.sin(f * Math.PI); pointer(m, cam); }); };
const brillos = (c, n = 10, col = '#FFF2C0') => { const B = []; for (let i = 0; i < n; i++) { const g = glowSprite(col, .3, 0); c.add(g); B.push(g); } return (u, p, on = 1) => B.forEach((g, i) => { const f = (u * .8 + i / n) % 1; g.position.set(p[0] + Math.sin(i * 2.4) * p[3], p[1] + Math.cos(i * 1.7) * p[3] * .6, p[2]); g.material.opacity = on * Math.sin(f * Math.PI) * .9; g.scale.setScalar(.15 + Math.sin(f * Math.PI) * .25); }); };
const zzz = (c) => { const Z = [0, 1, 2].map(() => { const m = cut(wordTex('Z', '#B8C8FF', 150), .3, .24); m.renderOrder = 5; c.add(m); return m; }); return (u, p, cam, on = true) => Z.forEach((m, i) => { const f = (u * .35 + i / 3) % 1; m.visible = on; m.position.set(p[0] + f * .6, p[1] + f * .9, p[2]); m.material.opacity = Math.sin(f * Math.PI); m.scale.setScalar(.6 + f * .6); pointer(m, cam); }); };
const NIGHT = { exposure: .95, bloom: .45 };
const DREAM = { bloom: .45, bloomT: .88, vig: .5 };
// pessoa deitada (cabeça para -x). y = altura do colchão
const DORM = (mk0, o = {}) => mk0({ eyes: [[0, 'shut']], ...o, pose: (k, u) => { k.pose({ armL: [10, 6], armR: [10, 6] }); deitar(k); if (o.p2) o.p2(k, u); } });
// cama da Sara no cuartoElla: x 0.5..2.9, colchão y .75
const SARA_DORM = (o = {}) => DORM(ELLA, { x: 2.75, z: -.6, y: .97, ...o });
// clarão branco no fim (botão)
const flash = (a, b) => (u) => { const k = smooth(a, b, u); return { exposure: 1.02 + k * 3, bloom: .3 + k * 1.5 }; };
// aparato na mão
const naMao = (ap, k, dy = -.1) => { const p = hand(k); ap.position.set(p.x - .1, p.y + dy, p.z + .1); };


import { palmera, coco, roca, helecho, hojaGrande, refugio, cangrejo, mochila as mochilaI, botella, mechero, palo as paloI, llama, lluvia as lluviaI } from './amb8.js';
const ST_ = [0,1,2,3,4,6,7,8,9,10,11,12,14,15,18,20,21,23,24,26,27,28,29,30,31,32,35,36,37,38,39,40,42,44,46,47,48,50,51,52,54,55,56,57,58,59,60,61,63,65,67,72,73,75,77,78,80,81,82,83,84,85,86,88,90,92,93,95,96,98,101,102,104,105,108,109,110,111,114,116,117,118,120,122,123,125,126,127,130,131,132,133,135,136,137,138,140,141,143,144,148,151,153,156,159,160,161,162,164,167,168,170,171,172,173,177,178,180,184,186,188,191,193,194]; const I = (s) => { const k = ST_.indexOf(s); if (k < 0) throw new Error('frase ' + s); return k; };
const EXTRA = (i, o = {}) => { const C = [['rosa', 'long', '#6B3A22'], ['azul', null, null], ['amarelo', 'afro', '#2a1b18'], ['verde', 'bob', '#D9B65A'], ['laranja', null, null], ['terno2', null, null], ['rosa', 'bun', '#3a2030'], ['jaleco', null, null]][i % 8]; return H({ outfit: C[0], hair: C[1], hairc: C[2], lash: !!C[1], glow: 0, ...o }); };
const hab = (c, lines, w, pos, size = 60) => { const L = Array.isArray(lines) ? lines : [lines]; const W = Math.max(640, Math.max(...L.map((l) => l.length)) * size * .62 + 80), Hh = Math.round(size * 1.25 * L.length / .72 + 60); const m = cut(speechTex(L, { w: W, h: Hh, size }), w, w * Hh / W); m.position.set(...pos); m.renderOrder = 6; c.add(m); return m; };
const nube = (c, lines, w, pos, size = 56) => bubble(c, lines, w, { w: 640, h: 400, size });
const shake = (cam, amp, u) => { if (amp <= 0) return; cam.position.x += Math.sin(u * 63) * amp; cam.position.y += Math.cos(u * 51) * amp; };
const calida = (c, pos, k = 5, r = 7) => { const l = new THREE.PointLight('#FFD8A0', k, r, 1.6); l.position.set(...pos); c.add(l); return l; };
const AMIGO = (o = {}) => H({ outfit: 'terno2', glow: 0, ...o });
const MJ = [['rosa', 'long', '#6B3A22'], ['amarelo', 'afro', '#2a1b18'], ['azul', 'bob', '#D9B65A'], ['verde', 'long', '#3a2418'], ['roxo', 'bun', '#3a2030'], ['rosa', 'bob', '#22161a'], ['amarelo', 'bun', '#8a4a26'], ['laranja', 'long', '#1E120C']];
const MUJ = (i, o = {}) => { const [of, h, hc] = MJ[i % MJ.length]; return H({ outfit: of, hair: h, hairc: hc, lash: true, glow: 0, ...o }); };
const CIENT = (i = 0, o = {}) => MUJ(i, { outfit: 'jaleco', glasses: true, ...o });
const RED = { bg: '#C9361F', fg: '#fff' };
const BLUE = { bg: '#2F5A9A', fg: '#fff' };
const sepia = { exposure: 1.0, vig: .7, bloom: .2 };
const MEMO = { bloom: .38, bloomT: .9, vig: .6, exposure: 1.0 };
const SEQ = (c, a, items, pos, w = 2.2) => { const st = { y: lab, w: lw, p: lp, r: (c2, l, w2, p) => lab(c2, l, w2, p, RED), b: (c2, l, w2, p) => lab(c2, l, w2, p, BLUE) }; const L = items.map(([ln, , s = 'y', p = pos, ww = w]) => st[s](c, ln, ww, p)); const T = items.map(([, t]) => (typeof t === 'number' ? t : R0(a, t))); return (u, cam) => L.forEach((m, i) => pop(m, u, T[i], items[i][5] || i + 1 >= T.length ? 99 : T[i + 1] - .15, cam)); };
const panel = (c, w, h, pos, col = '#1E2230', op = .82) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false })); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
const mesa = (c, x, z, y = .9, w = 2.0, d = 1.0, col = '#C8A27A') => { c.add(box(w, .08, d, std(col), x, y, z)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) c.add(box(.07, y, .07, std('#5C3C28'), x + a * (w / 2 - .1), y / 2, z + b * (d / 2 - .1))); };
const silla = (c, x, z, ry = 0, col = '#8E6242') => { const g = new THREE.Group(); g.add(box(.5, .06, .5, std(col), 0, .5, 0)); g.add(box(.5, .7, .06, std(col), 0, .85, -.22)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(box(.05, .5, .05, std(col), a * .2, .25, b * .2)); g.position.set(x, 0, z); g.rotation.y = ry; c.add(g); return g; };
const flashes = (c, n = 8) => { const F = []; const R = rng(3); for (let i = 0; i < n; i++) { const g = glowSprite('#FFFFFF', .7, 0); c.add(g); F.push([g, R() * 6 - 3, 1 + R() * 2, -1 - R() * 2, R() * 3]); } return (u, on = 1) => F.forEach(([g, x, y, z, ph]) => { g.position.set(x, y, z); const f = (u * 1.3 + ph) % 1; g.material.opacity = on * (f < .08 ? 1 : 0); }); };
const libroAbierto = (izq = [], der = []) => { const t = canvasTex(640, 400, (x) => { x.fillStyle = '#F6EEDB'; x.fillRect(0, 0, 640, 400); x.fillStyle = '#D8CCB0'; x.fillRect(316, 0, 8, 400); x.fillStyle = '#2A2A34'; x.textAlign = 'center'; x.font = '900 34px Fraunces'; izq.forEach((l, i) => x.fillText(l, 160, 90 + i * 50)); der.forEach((l, i) => x.fillText(l, 480, 90 + i * 50)); x.fillStyle = '#9A8A70'; for (let i = 0; i < 6; i++) { x.fillRect(40, 250 + i * 22, 230, 6); x.fillRect(360, 250 + i * 22, 230, 6); } }); const m = new THREE.Mesh(new THREE.PlaneGeometry(.9, .56), new THREE.MeshStandardMaterial({ map: t, roughness: .8 })); return m; };
const movilT = (lines, o = {}) => canvasTex(540, 1000, (x) => { x.fillStyle = o.bg || '#141830'; x.fillRect(0, 0, 540, 1000); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 70px Inter'; x.fillText(o.hora || '23:31', 270, 130); x.font = '800 52px Inter'; (lines || []).forEach((l, i) => { x.fillStyle = i === 0 ? '#FF7A6A' : '#F4F0E4'; x.fillText(l, 270, 480 + i * 70); }); });
const movil = (lines, o) => { const g = new THREE.Group(); g.add(box(.62, 1.18, .06, std('#1A1A24', { metalness: .4 }), 0, 0, 0, false)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.56, 1.04), new THREE.MeshBasicMaterial({ map: movilT(lines, o), toneMapped: false })); s.position.z = .032; g.add(s); return g; };
const caraT = (title, bg, sub = '') => canvasTex(400, 520, (x) => { x.fillStyle = bg; x.fillRect(0, 0, 400, 520); x.fillStyle = '#fff'; x.font = '900 54px Fraunces'; x.textAlign = 'center'; x.fillText(title, 200, 80); x.fillStyle = '#43C4B4'; x.beginPath(); x.roundRect(100, 340, 200, 200, 50); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(200, 250, 92, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(170, 245, 16, 22, 0, 0, 7); x.ellipse(230, 245, 16, 22, 0, 0, 7); x.fill(); if (sub) { x.fillStyle = '#F2C14E'; x.font = '900 36px Inter'; x.fillText(sub, 200, 140); } });
const cartelCara = (title, bg, w, sub) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 1.3), new THREE.MeshStandardMaterial({ map: caraT(title, bg, sub), roughness: .6 })); m.castShadow = true; return m; };
// ===================== AYUDAS: TU CRUSH 24 HORAS =====================
const ELA = (o = {}) => ELLA({ glow: 0, ...o });
const CAMARERO = (o = {}) => H({ outfit: 'avental', glasses: true, glow: 0, ...o });
const PINK = { bg: '#D66A86', fg: '#fff' };
const NOCHE = { exposure: .95, bloom: .42 };
const corazon = (c, s = .35, col = '#E8667F') => { const ht = cut(wordTex('♥', col, 170), s, s * .8); ht.renderOrder = 6; c.add(ht); return ht; };
const latido = (u, bpm = 120) => { const f = (u * bpm / 60) % 1; return 1 + .18 * Math.exp(-f * 9) + .1 * Math.exp(-Math.max(0, f - .22) * 12) * (f > .22 ? 1 : 0); };
// cuarto de noche con luz de móvil
const glowMovil = (c, k) => { const l = new THREE.PointLight('#9FC0FF', 1.6, 2.2, 1.6); c.add(l); return () => { const p = hand(k); l.position.set(p.x, p.y + .1, p.z + .3); }; };
// ---- chat en un móvil grande ----
const wrapTxt = (x, t, maxW) => { const W = t.split(' '); const L = []; let cur = ''; for (const w of W) { const tt = cur ? cur + ' ' + w : w; if (x.measureText(tt).width > maxW && cur) { L.push(cur); cur = w; } else cur = tt; } if (cur) L.push(cur); return L; };
const smiley = (x, cx, cy, r) => { x.fillStyle = '#F2C14E'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = '#2A2A34'; x.beginPath(); x.arc(cx - r * .35, cy - r * .2, r * .12, 0, 7); x.arc(cx + r * .35, cy - r * .2, r * .12, 0, 7); x.fill(); x.strokeStyle = '#2A2A34'; x.lineWidth = r * .12; x.beginPath(); x.arc(cx, cy + r * .05, r * .5, .3, Math.PI - .3); x.stroke(); };
const heartP = (x, cx, cy, r, col = '#E8445A') => { x.fillStyle = col; x.beginPath(); x.moveTo(cx, cy + r * .9); x.bezierCurveTo(cx - r * 1.6, cy - r * .2, cx - r * .6, cy - r * 1.3, cx, cy - r * .45); x.bezierCurveTo(cx + r * .6, cy - r * 1.3, cx + r * 1.6, cy - r * .2, cx, cy + r * .9); x.fill(); };
const chatDraw = (x, msgs, o) => { x.fillStyle = '#10131F'; x.fillRect(0, 0, 540, 1000); x.fillStyle = '#1E2336'; x.fillRect(0, 0, 540, 150); x.fillStyle = '#E8667F'; x.beginPath(); x.arc(70, 92, 34, 0, 7); x.fill(); x.fillStyle = '#4A2A1A'; x.beginPath(); x.arc(70, 92, 26, Math.PI, 0); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'left'; x.font = '800 34px Inter'; x.fillText(o.name || 'MI CRUSH ♥', 120, 88); x.font = '600 24px Inter'; x.fillStyle = o.off ? '#8A90A0' : '#5FD08A'; x.fillText(o.off ? 'desconectada' : (o.typing ? 'escribiendo…' : 'en línea'), 120, 122); x.fillStyle = '#C8CCD8'; x.font = '700 26px Inter'; x.textAlign = 'right'; x.fillText(o.hora || '00:00', 515, 40);
  let y = 190; x.font = '700 36px Inter'; for (const [side, t] of msgs) { if (t === '@smile' || t === '@heart') { const cx = side === 'r' ? 440 : 100; if (t === '@smile') smiley(x, cx, y + 50, 46); else heartP(x, cx, y + 50, 44); y += 120; continue; } if (side === 's') { x.font = '900 40px Inter'; const L = wrapTxt(x, t, 420); const h = L.length * 50 + 34; x.fillStyle = '#C9361F'; x.beginPath(); x.roundRect(40, y, 460, h, 20); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; L.forEach((l, i) => x.fillText(l, 270, y + 52 + i * 50)); y += h + 24; x.font = '700 36px Inter'; continue; } const L = wrapTxt(x, t, 330); const wd = Math.max(...L.map((l) => x.measureText(l).width)) + 44, h = L.length * 46 + 30; const bx = side === 'r' ? 500 - wd : 40; x.fillStyle = side === 'r' ? '#2E7D6A' : '#EDEFF5'; x.beginPath(); x.roundRect(bx, y, wd, h, 26); x.fill(); x.fillStyle = side === 'r' ? '#fff' : '#1A1C24'; x.textAlign = 'left'; L.forEach((l, i) => x.fillText(l, bx + 22, y + 46 + i * 46)); if (o.strike && o.strike.includes(t)) { x.strokeStyle = '#FF5A5A'; x.lineWidth = 6; x.beginPath(); x.moveTo(bx + 10, y + h / 2); x.lineTo(bx + wd - 10, y + h / 2); x.stroke(); } y += h + 20; } };
// msgs: [[lado r/l/s, texto, tiempo(s)]]; o.hora, o.name
const chat = (c, pos, w, msgs, o = {}) => { const g = new THREE.Group(); g.add(box(w * 1.08, w * 1.95, .06, std('#1A1A24', { metalness: .4 }), 0, 0, 0, false)); const cv = document.createElement('canvas'); cv.width = 540; cv.height = 1000; const x = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 1.852), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); s.position.z = .032; g.add(s); g.position.set(...pos); c.add(g); const l = new THREE.PointLight('#9FC0FF', 1.5, 3, 1.6); l.position.set(pos[0], pos[1], pos[2] + .8); c.add(l); let last = '';
  g.userData.upd = (u, oo = {}) => { const vis = msgs.filter((m) => u >= m[2]).map((m) => [m[0], m[1]]); const oa = { ...o, ...oo }; const key = JSON.stringify([vis, oa]); if (key === last) return; last = key; chatDraw(x, vis.slice(-(oa.max || 7)), oa); t.needsUpdate = true; }; g.userData.upd(0); return g; };
// ---- tarjeta de hora ----
const cardT = (n, sub) => canvasTex(1024, 512, (x) => { x.clearRect(0, 0, 1024, 512); x.fillStyle = '#F2C14E'; x.font = '900 230px Fraunces'; x.textAlign = 'center'; x.fillText(n, 512, 270); x.fillStyle = '#FBF7EC'; x.font = '900 70px Inter'; x.fillText(sub, 512, 400); });
const anillo = (k) => canvasTex(512, 512, (x) => { x.clearRect(0, 0, 512, 512); for (let i = 0; i < 24; i++) { const a = -Math.PI / 2 + i / 24 * Math.PI * 2; x.strokeStyle = i < k ? '#E8667F' : '#3A3E4C'; x.lineWidth = 34; x.beginPath(); x.arc(256, 256, 220, a + .03, a + Math.PI * 2 / 24 - .03); x.stroke(); } });
const CARD = (i, h, txt, sub) => Q(i, (d) => ({ amb: 'gris', fov: 30, k: 1, atores: [],
  extra: (c) => { const r = cut(anillo(h), 2.6, 2.6); r.position.set(0, 1.5, -1); c.add(r); const m = cut(cardT(txt, sub), 2.4, 1.2); m.position.set(0, 1.5, -.95); m.renderOrder = 6; c.add(m); const b = brillos(c, 8, '#FFB0C0'); return { update: (u) => { r.rotation.z = -u * .1; const k2 = smooth(0, .25, u); m.scale.setScalar(.6 + .4 * k2); b(u, [0, 1.5, -.9, 1.4]); } }; },
  c: [[0, 1.5, 2.4], [0, 1.5, -1], [0, 1.5, 2.0], [0, 1.5, -1]], range: 3, blur: 4, look: { bloom: .5 } }));
// ---- ojo con pupila ----
const ojo = (c, pos, w = 1.6) => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 300; const x = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 300 / 512), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.position.set(...pos); m.renderOrder = 5; c.add(m); let last = -1; m.userData.set = (p) => { const q = Math.round(p * 30) / 30; if (q === last) return; last = q; x.clearRect(0, 0, 512, 300); x.fillStyle = '#FBF7EC'; x.beginPath(); x.moveTo(20, 150); x.quadraticCurveTo(256, -60, 492, 150); x.quadraticCurveTo(256, 360, 20, 150); x.fill(); x.fillStyle = '#5A8A5A'; x.beginPath(); x.arc(256, 150, 100, 0, 7); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(256, 150, 30 + q * 62, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(226, 120, 14, 0, 7); x.fill(); x.strokeStyle = '#2A2A34'; x.lineWidth = 10; x.beginPath(); x.moveTo(20, 150); x.quadraticCurveTo(256, -60, 492, 150); x.quadraticCurveTo(256, 360, 20, 150); x.stroke(); t.needsUpdate = true; }; m.userData.set(0); return m; };
// ---- cerebro ----
const cerebroT = (on) => canvasTex(512, 400, (x) => { x.clearRect(0, 0, 512, 400); x.fillStyle = '#F2A6B4'; for (const [cx, cy, r] of [[170, 170, 110], [300, 150, 120], [380, 210, 90], [230, 250, 100], [130, 250, 70]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } x.fillStyle = '#E08A9A'; x.fillRect(250, 300, 50, 80); x.strokeStyle = '#D0788A'; x.lineWidth = 9; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(150 + (i % 3) * 100, 130 + Math.floor(i / 3) * 70, 34, i, i + 2.4); x.stroke(); } if (on) { const g = x.createRadialGradient(270, 230, 5, 270, 230, 120); g.addColorStop(0, 'rgba(255,240,120,1)'); g.addColorStop(1, 'rgba(255,200,60,0)'); x.fillStyle = g; x.beginPath(); x.arc(270, 230, 120, 0, 7); x.fill(); } });
const cerebro = (c, pos, w = 1.6) => { const a = cut(cerebroT(false), w, w * .78), b = cut(cerebroT(true), w, w * .78); for (const m of [a, b]) { m.position.set(...pos); m.renderOrder = 4; c.add(m); } b.position.z += .01; b.visible = false; return (on) => { b.visible = on; }; };
// ---- barras ----
const barrasT = (items, o = {}) => canvasTex(900, 520, (x) => { x.fillStyle = o.bg || '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 900, 520, 30); x.fill(); x.fillStyle = '#2A2A34'; x.font = '900 46px Inter'; x.textAlign = 'center'; x.fillText(o.title || '', 450, 64); const n = items.length, bw = 760 / n; items.forEach(([lb, v, col], i) => { const cx = 70 + bw * i + bw / 2, h = v * 300; x.fillStyle = col; x.beginPath(); x.roundRect(cx - bw * .3, 420 - h, bw * .6, h, 12); x.fill(); x.fillStyle = '#2A2A34'; x.font = '800 30px Inter'; lb.split('\n').forEach((l, j) => x.fillText(l, cx, 462 + j * 34)); }); });
const barras = (c, items, w, pos, o) => { const m = cut(barrasT(items, o), w, w * 520 / 900); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// ---- nota de papel ----
const notaT = (lines, size = 64) => canvasTex(700, 520, (x) => { x.fillStyle = '#FFF6C8'; x.fillRect(0, 0, 700, 520); x.strokeStyle = '#9EC0E8'; x.lineWidth = 3; for (let y = 90; y < 520; y += 70) { x.beginPath(); x.moveTo(0, y); x.lineTo(700, y); x.stroke(); } x.fillStyle = '#2A3A8A'; x.font = `700 ${size}px Caveat`; x.textAlign = 'center'; lines.forEach((l, i) => x.fillText(l, 350, 260 - (lines.length - 1) * size * .55 + i * size * 1.1)); });
const nota = (c, lines, w, pos, size) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 520 / 700), new THREE.MeshStandardMaterial({ map: notaT(lines, size), roughness: .9 })); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
// ---- mariposas ----
const mariposaT = (col) => canvasTex(256, 200, (x) => { x.clearRect(0, 0, 256, 200); x.fillStyle = col; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(128 + s * 55, 70, 55, 50, s * .4, 0, 7); x.fill(); x.beginPath(); x.ellipse(128 + s * 40, 140, 35, 38, -s * .3, 0, 7); x.fill(); } x.fillStyle = '#2A2A34'; x.fillRect(122, 40, 12, 130); });
const mariposas = (c, n = 10) => { const M = []; const cols = ['#F29AB0', '#F2C14E', '#8AC8F2', '#B89AF2']; for (let i = 0; i < n; i++) { const m = cut(mariposaT(cols[i % 4]), .26, .2); m.renderOrder = 5; c.add(m); M.push(m); } return (u, ctr, cam, on = 1) => M.forEach((m, i) => { const a = u * (.8 + i * .07) + i * 1.9; m.visible = on > 0; m.position.set(ctr[0] + Math.cos(a) * (.4 + (i % 3) * .2), ctr[1] + Math.sin(a * 1.3) * .35 + (i % 4) * .1, ctr[2] + Math.sin(a) * .3); pointer(m, cam); m.scale.set(Math.max(.15, Math.abs(Math.sin(u * 14 + i))) * on, on, 1); }); };
// ---- comida ----
const burger = () => { const g = new THREE.Group(); const L = [['#D8A050', .05, .16], ['#5A3420', .05, .17], ['#F2C14E', .02, .17], ['#6EAA50', .02, .18], ['#D8A050', .07, .16]]; let y = 0; for (const [col, h, r] of L) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), std(col)); m.position.y = y + h / 2; g.add(m); y += h; } return g; };
const patatas = () => { const g = new THREE.Group(); g.add(box(.16, .18, .1, std('#C9361F'), 0, .09, 0)); for (let i = 0; i < 9; i++) { const f = box(.025, .16, .025, std('#F2C14E'), -.06 + (i % 5) * .03, .2 + (i % 3) * .02, -.02 + (i % 2) * .03); f.rotation.z = (i - 4) * .06; g.add(f); } return g; };
const perritoT = () => canvasTex(512, 256, (x) => { x.clearRect(0, 0, 512, 256); x.fillStyle = '#E0A860'; x.beginPath(); x.roundRect(40, 110, 430, 100, 50); x.fill(); x.fillStyle = '#B8502A'; x.beginPath(); x.roundRect(20, 80, 470, 60, 30); x.fill(); x.strokeStyle = '#F2C14E'; x.lineWidth = 10; x.beginPath(); for (let i = 0; i < 9; i++) x.lineTo(60 + i * 48, 105 + (i % 2) * 12); x.stroke(); });
// ---- montaña rusa ----
const montana = (c) => { const pts = [[-9, 1, -6], [-5, 6, -7], [-2, 1.5, -5], [1, 4, -4], [4, .8, -3], [7, 3.5, -5], [9, 1, -8], [3, 2, -10], [-4, 3, -10], [-9, 1, -6]].map((p) => new THREE.Vector3(...p)); const cur = new THREE.CatmullRomCurve3(pts, true); c.add(new THREE.Mesh(new THREE.TubeGeometry(cur, 300, .12, 8, true), std('#C9361F', { metalness: .4, roughness: .4 }))); for (let i = 0; i < 40; i++) { const p = cur.getPointAt(i / 40); if (p.y > .6) c.add(box(.1, p.y, .1, std('#E8E2D2'), p.x, p.y / 2, p.z)); } const cart = new THREE.Group(); cart.add(box(1.2, .45, .8, std('#2F5A9A', { metalness: .3 }), 0, -.05, 0)); c.add(cart); return { cur, cart }; };
// ---- baño ----
const azulejos = (c, z = -2.5, col = '#BFD8DA') => { const t = canvasTex(512, 512, (x) => { x.fillStyle = col; x.fillRect(0, 0, 512, 512); x.strokeStyle = '#E8F2F2'; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(512, i * 64); x.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 2); const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), new THREE.MeshStandardMaterial({ map: t, roughness: .3 })); m.position.set(0, 2.5, z); c.add(m); return m; };
// ---- espejo ----
const espejo = (c, x0, z0) => { c.add(box(1.2, 1.7, .06, std('#8E6242'), x0, 1.6, z0)); const g = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.55), new THREE.MeshBasicMaterial({ color: '#A8C4D8' })); g.position.set(x0, 1.6, z0 + .035); c.add(g); };
const QUEDAN = (c, pos, txt, w = 1.3) => lab(c, [txt], w, pos, { bg: '#1E2230', fg: '#FF7A8A' });

// ---- decorados del instituto ----
const INSTI = (c) => { const s = cartel(['INSTITUTO'], 2.6, { bg: '#2F5A9A', fg: '#fff' }); s.position.set(0, 3.2, -4.2); c.add(s); };
const pizarra = (c, lines) => { const m = screen(c, lines, 4.2, 1.6, { bg: '#2F5A48', fg: '#F4F0E4', size: 64, font: 'Caveat', w: 1024, h: 390 }); m.position.set(0, 2.3, -3.38); return m; };
const pupitres = (c, xs, z = -.1) => { for (const x of xs) { c.add(box(1.0, .06, .6, std('#C8A27A'), x, .75, z)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) c.add(box(.05, .75, .05, std('#6A6E78'), x + a * .44, .37, z + b * .25)); } };
const bocadillo = () => { const g = new THREE.Group(); g.add(box(.32, .1, .12, std('#E0A860'), 0, 0, 0)); g.add(box(.3, .03, .13, std('#C9361F'), 0, .055, 0)); g.add(box(.32, .07, .12, std('#E0A860'), 0, .1, 0)); return g; };
const AULA = (o = {}) => ({ amb: 'aula', fov: 32, ...o });
const QA = (c) => pizarra(c, ['x² + 3x = 10', 'x = ?']);
const ecgT = () => canvasTex(900, 420, (x) => { x.fillStyle = '#0E1C24'; x.beginPath(); x.roundRect(0, 0, 900, 420, 26); x.fill(); const wave = (y0, col) => { x.strokeStyle = col; x.lineWidth = 7; x.beginPath(); for (let i = 0; i <= 880; i += 4) { const f = (i % 220) / 220; let y = y0; if (f > .4 && f < .45) y -= (f - .4) * 1400; else if (f >= .45 && f < .5) y -= (.5 - f) * 1400 - 30; else if (f >= .5 && f < .55) y += 0; y += Math.sin(i * .03) * 4; x.lineTo(10 + i, y); } x.stroke(); }; wave(140, '#5FD08A'); wave(310, '#E8667F'); x.fillStyle = '#5FD08A'; x.font = '800 30px Inter'; x.textAlign = 'left'; x.fillText('TÚ', 24, 60); x.fillStyle = '#E8667F'; x.fillText('ELLA', 24, 232); });
const bajoNoche = { exposure: .9, bloom: .4, vig: .6 };
const cogerMano = (dir) => (k, u) => k.pose({ armL: dir > 0 ? [12, 8] : [40, 0], armR: dir > 0 ? [40, 0] : [12, 8] });
const cocheTren = (mt, A, sp = .09, off = 0) => (u) => { const f = (u * sp + off) % 1; const p = mt.cur.getPointAt(f), q = mt.cur.getPointAt((f + .01) % 1); mt.cart.position.copy(p); mt.cart.lookAt(q); return p; };
const enCarro = (i) => (k, u) => k.pose({ armL: [150 + Math.sin(u * 9 + i) * 15, 30], armR: [150 + Math.cos(u * 9 + i) * 15, 30] });
const BURGER = (c) => { AMBS.pasteleria(c); const s = cut(labelT(['HAMBURGUESERÍA'], { bg: '#C9361F', fg: '#FFE7B8', size: 80, w: 900, h: 160 }), 3.2, .57); s.position.set(0, 3.9, -2.98); c.add(s); mesa(c, 0, .35, .8, 1.6, .8, '#E8E2D2'); const b1 = burger(), b2 = burger(); b1.position.set(-.45, .84, .35); b2.position.set(.45, .84, .35); const p1 = patatas(); p1.position.set(-.1, .84, .45); c.add(b1, b2, p1); return p1; };
const portal = (c) => { c.add(box(1.3, 2.4, .2, std('#5A3A28'), 0, 1.2, -1.6)); c.add(box(1.1, 2.2, .05, std('#2F4A3A'), 0, 1.15, -1.48)); const l = new THREE.PointLight('#FFD8A0', 3, 4, 1.6); l.position.set(0, 2.6, -1.0); c.add(l); const n = cut(labelT(['Nº 7'], { bg: '#F4F0E4', fg: '#2A2A34', size: 80, w: 300, h: 150 }), .4, .2); n.position.set(0, 2.55, -1.45); c.add(n); };
const abrazo = (dir) => (k, u) => k.pose({ armL: [35, 45], armR: [35, 45], lean: dir * -5 });
const NOCHEB = { amb: 'barrio', ambo: { night: true } };
// ===================== AYUDAS: LEER LA MENTE DE TU CRUSH =====================
const LIL = { bg: '#6A3AB8', fg: '#FFFFFF' };
const MENTE = { bloom: .45, bloomT: .85, vig: .55 };
// globo de pensamiento lila
const piensa = (c, lines, w, pos, o = {}) => { const L = Array.isArray(lines) ? lines : [lines]; const size = o.size || 60; const W = Math.round(Math.max(640, Math.max(...L.map((l) => l.length)) * size * .6 + 220)); const Hh = Math.round(size * 1.2 * L.length + 230); const t = bubbleTex(L, { w: W, h: Hh, size, bg: o.bg || '#EFE6FF', fg: o.fg || '#4A2A8A', tail: o.tail || 'left' }); const m = cut(t, w, w * Hh / W); m.position.set(...pos); m.renderOrder = 6; c.add(m); return m; };
// secuencia de pensamientos [[lines, t, pos, w]] que aparecen y se van
const PSEQ = (c, a, items, o = {}) => { const M = items.map(([l, , p, w = 1.6, oo = {}]) => piensa(c, l, w, p, { ...o, ...oo })); const T = items.map(([, t]) => (typeof t === 'number' ? t : R0(a, t))); return (u, cam) => M.forEach((m, i) => pop(m, u, T[i], o.keep ? 1e9 : (i + 1 < T.length ? T[i + 1] - .1 : 1e9), cam)); };
// ondas moradas alrededor de una cabeza (oír la mente)
const ringT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.strokeStyle = '#C8A8FF'; x.lineWidth = 12; x.beginPath(); x.arc(128, 128, 108, 0, 7); x.stroke(); });
const ondas = (c, n = 3, col) => { const R = [...Array(n)].map(() => { const m = cut(ringT(), .6, .6); m.renderOrder = 5; m.castShadow = false; c.add(m); return m; }); const v = new THREE.Vector3(); return (u, k, cam, on = 1) => { k.head.getWorldPosition(v); R.forEach((m, i) => { const f = (u * .6 + i / n) % 1; m.visible = on > .01; m.position.copy(v); m.scale.setScalar(.7 + f * 1.4); m.material.opacity = on * (1 - f) * .85; pointer(m, cam); }); }; };
// cascos en la cabeza
const cascos = (k) => { const g = new THREE.Group(); const arc = new THREE.Mesh(new THREE.TorusGeometry(.34, .035, 8, 24, Math.PI), std('#E8667F')); g.add(arc); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .07, 16), std('#E8667F')); e.rotation.z = Math.PI / 2; e.position.set(s * .34, 0, 0); g.add(e); } k.head.add(g); return g; };
// mechón de pelo levantado
const mechon = (k) => { const m = new THREE.Mesh(new THREE.ConeGeometry(.05, .26, 8), std('#111')); m.position.set(.06, .36, 0); m.rotation.z = -.35; k.head.add(m); return m; };
// autobús por dentro
const cityT = () => { const t = canvasTex(1024, 256, (x) => { x.fillStyle = '#BFE0F2'; x.fillRect(0, 0, 1024, 256); const R = rng(5); for (let i = 0; i < 24; i++) { x.fillStyle = ['#D88A6A', '#E8C27A', '#8AA8C8', '#C8B8A0'][i % 4]; const w = 40 + R() * 60, h = 60 + R() * 150; x.fillRect(i * 44, 256 - h, w, h); } x.fillStyle = '#6EAA50'; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(i * 90 + 30, 236, 32, 0, 7); x.fill(); } }); t.wrapS = THREE.RepeatWrapping; return t; };
const BUS = (c) => { c.add(box(12, 3.4, .1, std('#E8E2D2'), 0, 1.7, -1.8)); const t = cityT(); const w = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.1), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); w.position.set(0, 1.9, -1.74); c.add(w); for (const x of [-4.5, -1.5, 1.5, 4.5]) c.add(box(.12, 1.2, .05, std('#C8C2B2'), x, 1.9, -1.72)); for (const x of [-3.2, -1.8, -.4, 1.0, 2.4, 3.8]) { c.add(box(.9, .45, .55, std('#2F5A9A'), x, .45, -1.3)); c.add(box(.9, .75, .12, std('#2F5A9A'), x, .95, -1.55)); } for (const x of [-2.2, .4, 3.0]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 3.4, 8), std('#F2C14E', { metalness: .5, roughness: .3 })); p.position.set(x, 1.7, -.4); c.add(p); } const s = cut(labelT(['AUTOBÚS 7 · INSTITUTO'], { bg: '#F2C14E', fg: '#2A2A34', size: 70, w: 900, h: 140 }), 2.4, .37); s.position.set(0, 2.85, -1.7); c.add(s); return (u) => { t.offset.x = u * .09; }; };
// escáner del cerebro
const RMN = (c, x0 = -1.2) => { const r = new THREE.Mesh(new THREE.TorusGeometry(.95, .5, 20, 48), std('#F4F2EE', { roughness: .35 })); r.rotation.y = Math.PI / 2; r.position.set(x0, 1.15, -.4); c.add(r); c.add(box(.9, .7, 2.4, std('#E8E6E0'), x0, .35, -.4)); c.add(box(2.6, .14, .7, std('#DDE6EE'), x0 + 1.2, .78, -.4)); c.add(box(.4, .7, .4, std('#B8C0C8'), x0 + 2.2, .35, -.4)); const g = glowSprite('#7FD0FF', .9, 0); g.position.set(x0, 1.15, -.4); c.add(g); return g; };
// foco de escenario sobre alguien
const foco = (c, x, z) => { const l = new THREE.SpotLight('#FFF2C0', 40, 9, .32, .45, 1.2); l.position.set(x, 5, z + 1.2); l.target.position.set(x, 0, z); c.add(l, l.target); const g = new THREE.Mesh(new THREE.CircleGeometry(.75, 32), new THREE.MeshBasicMaterial({ color: '#FFF2C0', transparent: true, opacity: .35, depthWrite: false })); g.rotation.x = -Math.PI / 2; g.position.set(x, .02, z); c.add(g); return [l, g]; };
// dibujos dentro del pensamiento
const dibT = (kind) => canvasTex(512, 360, (x) => { x.clearRect(0, 0, 512, 360); x.fillStyle = '#EFE6FF'; x.strokeStyle = '#2A2A34'; x.lineWidth = 8; x.beginPath(); x.ellipse(256, 160, 236, 150, 0, 0, 7); x.fill(); x.stroke(); for (const [cx, cy, r] of [[150, 320, 18], [118, 348, 10]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); }
  x.save(); x.beginPath(); x.ellipse(256, 160, 228, 142, 0, 0, 7); x.clip(); x.filter = 'blur(3px)';
  if (kind === 'playa') { x.fillStyle = '#8AC8F2'; x.fillRect(0, 0, 512, 180); x.fillStyle = '#2F7AB8'; x.fillRect(0, 180, 512, 60); x.fillStyle = '#F2D79A'; x.fillRect(0, 240, 512, 120); x.fillStyle = '#F2C14E'; x.beginPath(); x.arc(380, 90, 44, 0, 7); x.fill(); }
  if (kind === 'pan') { x.fillStyle = '#F6E7C8'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#D8A050'; x.beginPath(); x.ellipse(256, 180, 150, 70, -.15, 0, 7); x.fill(); x.strokeStyle = '#B87830'; x.lineWidth = 10; for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(256 + i * 50 - 20, 150); x.lineTo(256 + i * 50 + 20, 200); x.stroke(); } x.strokeStyle = '#C8C0B0'; x.lineWidth = 6; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(200 + i * 50, 100); x.quadraticCurveTo(220 + i * 50, 70, 200 + i * 50, 40); x.stroke(); } }
  if (kind === 'musica') { x.fillStyle = '#2A2050'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#F2C14E'; x.font = '900 150px Inter'; x.textAlign = 'center'; x.fillText('♪ ♫ ♪', 256, 220); }
  if (kind === 'nada') { x.fillStyle = '#D8D4E0'; x.fillRect(0, 0, 512, 360); }
  if (kind === 'pizza') { x.fillStyle = '#FFF0D8'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#E8A040'; x.beginPath(); x.moveTo(256, 300); x.lineTo(130, 60); x.quadraticCurveTo(256, 20, 382, 60); x.fill(); x.fillStyle = '#C9361F'; for (const [px, py] of [[230, 110], [290, 130], [256, 190], [215, 70], [310, 75]]) { x.beginPath(); x.arc(px, py, 18, 0, 7); x.fill(); } }
  if (kind === 'tele') { x.fillStyle = '#FFF0D8'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#2A2A34'; x.beginPath(); x.roundRect(130, 70, 252, 170, 16); x.fill(); x.fillStyle = '#8AC8F2'; x.fillRect(146, 86, 220, 138); x.fillStyle = '#F2C14E'; x.beginPath(); x.moveTo(230, 120); x.lineTo(290, 155); x.lineTo(230, 190); x.fill(); x.fillStyle = '#2A2A34'; x.fillRect(240, 240, 32, 30); }
  if (kind === 'gato') { x.fillStyle = '#BFE0F2'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#2A2A34'; x.beginPath(); x.arc(256, 190, 70, 0, 7); x.fill(); x.beginPath(); x.moveTo(200, 150); x.lineTo(205, 80); x.lineTo(245, 125); x.fill(); x.beginPath(); x.moveTo(312, 150); x.lineTo(307, 80); x.lineTo(267, 125); x.fill(); x.fillStyle = '#F2C14E'; x.beginPath(); x.arc(230, 180, 12, 0, 7); x.arc(282, 180, 12, 0, 7); x.fill(); x.fillStyle = '#2F7AB8'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(150 + i * 45, 290, 14, 0, 7); x.fill(); } }
  if (kind === 'calcetin') { x.fillStyle = '#FFF0D8'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#C9361F'; x.beginPath(); x.roundRect(220, 60, 70, 170, 16); x.fill(); x.beginPath(); x.roundRect(220, 180, 150, 70, 30); x.fill(); x.fillStyle = '#FBF7EC'; x.fillRect(220, 60, 70, 26); }
  if (kind === 'galleta') { x.fillStyle = '#FFF0D8'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#C88A4A'; x.beginPath(); x.arc(256, 180, 100, 0, 7); x.fill(); x.fillStyle = '#4A2A1A'; for (const [px, py] of [[220, 150], [290, 160], [250, 220], [300, 220], [210, 200]]) { x.beginPath(); x.arc(px, py, 12, 0, 7); x.fill(); } }
  if (kind === 'libro') { x.fillStyle = '#FFF0D8'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#2F5A9A'; x.beginPath(); x.roundRect(180, 70, 150, 200, 10); x.fill(); x.fillStyle = '#F2C14E'; x.fillRect(205, 110, 100, 18); }
  if (kind === 'casa') { x.fillStyle = '#3A3E5C'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#C8B8A0'; x.fillRect(176, 150, 160, 130); x.fillStyle = '#8A4A3A'; x.beginPath(); x.moveTo(156, 155); x.lineTo(256, 70); x.lineTo(356, 155); x.fill(); x.fillStyle = '#5A6A8A'; for (let i = 0; i < 14; i++) { x.fillRect(40 + i * 32, 20 + (i * 53) % 120, 4, 30); } }
  if (kind === 'yo') { x.fillStyle = '#FFE8F0'; x.fillRect(0, 0, 512, 360); x.fillStyle = '#111'; x.beginPath(); x.arc(256, 150, 70, 0, 7); x.fill(); x.fillStyle = '#43C4B4'; x.beginPath(); x.roundRect(196, 210, 120, 110, 30); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(232, 140, 10, 0, 7); x.arc(280, 140, 10, 0, 7); x.fill(); x.fillStyle = '#E8445A'; x.font = '900 70px Inter'; x.fillText('♥', 340, 110); }
  x.restore(); });
const dib = (c, kind, w, pos) => { const m = cut(dibT(kind), w, w * 360 / 512); m.position.set(...pos); m.renderOrder = 6; c.add(m); return m; };
const DSEQ = (c, a, items, pos, w = 1.5) => { const M = items.map(([k]) => dib(c, k, w, pos)); const T = items.map(([, t]) => (typeof t === 'number' ? t : R0(a, t))); return (u, cam) => M.forEach((m, i) => { m.visible = u >= T[i] && (i + 1 >= T.length || u < T[i + 1]); if (m.visible) pointer(m, cam); }); };
// hora: tarjeta grande con reloj
const HORA = (i, h, txt, sub) => CARD(i, h, txt, sub);
// ===================== AYUDAS: CRUSH Y GTA 6 =====================
const ORO = { bg: '#F2C14E', fg: '#2A2A34' };
const NEON = { bg: '#E8447A', fg: '#FFFFFF' };
const TARDE = { exposure: 1.02, bloom: .35 };
// pantalla de juego genérica (no es el juego real)
const gameDraw = (x, kind, u = 0) => { const W = 1024, Hh = 576;
  if (kind === 'inicio' || kind === 'coche') { const g = x.createLinearGradient(0, 0, 0, Hh); g.addColorStop(0, kind === 'coche' ? '#1A1240' : '#3A1E6A'); g.addColorStop(.55, kind === 'coche' ? '#6A2A6A' : '#E8447A'); g.addColorStop(1, '#FFB06A'); x.fillStyle = g; x.fillRect(0, 0, W, Hh); x.fillStyle = '#FFD27A'; x.beginPath(); x.arc(512, 330, 120, 0, 7); x.fill(); x.fillStyle = 'rgba(58,30,106,.55)'; for (let i = 0; i < 6; i++) x.fillRect(392, 300 + i * 22, 240, 8);
    x.fillStyle = '#2A1440'; for (let i = 0; i < 16; i++) { const h = 60 + ((i * 53) % 140); x.fillRect(i * 66, 400 - h, 56, h); }
    x.fillStyle = '#1A0E2A'; x.fillRect(0, 400, W, 176); x.strokeStyle = '#FFD27A'; x.lineWidth = 8; x.setLineDash([40, 30]); x.lineDashOffset = -u * 400; x.beginPath(); x.moveTo(0, 490); x.lineTo(W, 490); x.stroke(); x.setLineDash([]);
    const palm = (px, s) => { x.strokeStyle = '#140A20'; x.lineWidth = 14 * s; x.beginPath(); x.moveTo(px, 400); x.quadraticCurveTo(px + 20 * s, 300, px + 10 * s, 210); x.stroke(); x.fillStyle = '#140A20'; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; x.beginPath(); x.ellipse(px + 10 * s + Math.cos(a) * 50 * s, 210 + Math.sin(a) * 18 * s, 60 * s, 12 * s, a, 0, 7); x.fill(); } }; palm(120, 1.1); palm(900, 1.2); palm(780, .8);
    if (kind === 'coche') { const cx = 380 + Math.sin(u * 3) * 40; x.fillStyle = '#E8447A'; x.beginPath(); x.roundRect(cx, 440, 220, 60, 14); x.fill(); x.fillStyle = '#FF8AB0'; x.beginPath(); x.roundRect(cx + 50, 410, 110, 40, 10); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(cx + 45, 505, 22, 0, 7); x.arc(cx + 175, 505, 22, 0, 7); x.fill(); const on = Math.sin(u * 14) > 0; x.fillStyle = '#222'; x.beginPath(); x.roundRect(cx - 260, 445, 180, 55, 12); x.fill(); x.fillStyle = on ? '#3A7AFF' : '#FF3A3A'; x.fillRect(cx - 200, 430, 30, 16); x.fillStyle = on ? '#FF3A3A' : '#3A7AFF'; x.fillRect(cx - 160, 430, 30, 16); x.fillStyle = '#111'; x.beginPath(); x.arc(cx - 220, 505, 20, 0, 7); x.arc(cx - 110, 505, 20, 0, 7); x.fill(); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 4; for (let i = 0; i < 8; i++) { const yy = 420 + i * 12; x.beginPath(); x.moveTo(cx + 240 + i * 10, yy); x.lineTo(cx + 320 + i * 10, yy); x.stroke(); } }
    if (kind === 'inicio') { x.fillStyle = '#FFFFFF'; x.font = '900 46px Inter'; x.textAlign = 'center'; if (Math.sin(u * 5) > -.3) x.fillText('PULSA START', 512, 560); }
    return; }
  if (kind === 'cargando') { x.fillStyle = '#10101A'; x.fillRect(0, 0, W, Hh); x.fillStyle = '#fff'; x.font = '900 60px Inter'; x.textAlign = 'center'; x.fillText('CARGANDO…', 512, 260); x.fillStyle = '#333'; x.fillRect(212, 320, 600, 30); x.fillStyle = '#E8447A'; x.fillRect(212, 320, 600 * Math.min(1, (u * .25) % 1.2), 30); return; }
  if (kind === 'apagada') { x.fillStyle = '#08080C'; x.fillRect(0, 0, W, Hh); return; }
  if (kind === 'pausa') { gameDraw(x, 'inicio', 0); x.fillStyle = 'rgba(10,10,20,.6)'; x.fillRect(0, 0, W, Hh); x.fillStyle = '#fff'; x.font = '900 70px Inter'; x.textAlign = 'center'; x.fillText('PARTIDA GUARDADA', 512, 300); return; }
};
// tele con pantalla animada; devuelve el grupo con .upd(u, kind)
const tele = (c, pos, w = 2.0, kind0 = 'inicio') => { const g = new THREE.Group(); const hh = w * 576 / 1024; g.add(box(w + .12, hh + .12, .08, std('#141418', { metalness: .3 }), 0, 0, -.05, false)); const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 576; const x = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); g.add(s); const l = new THREE.PointLight('#FF8AB0', 2.5, 5, 1.6); l.position.set(0, 0, .8); g.add(l); g.position.set(...pos); c.add(g); let last = '';
  g.userData.upd = (u, kind = kind0) => { const q = kind + Math.round(u * 12); if (q === last) return; last = q; gameDraw(x, kind, u); t.needsUpdate = true; l.intensity = kind === 'apagada' ? 0 : 2.5; }; g.userData.upd(0); return g; };
// mueble con consola
const consola = () => { const g = new THREE.Group(); g.add(box(.5, .12, .38, std('#F4F2EE', { roughness: .4 }), 0, .06, 0)); g.add(box(.5, .02, .02, std('#7FD0FF'), 0, .08, .2, false)); return g; };
const mueble = (c, x, z, w = 2.4) => { c.add(box(w, .5, .5, std('#3A2A20'), x, .25, z)); const k = consola(); k.position.set(x + w * .3, .5, z); c.add(k); };
// mando en la mano
const mandoM = () => { const g = new THREE.Group(); g.add(box(.26, .1, .12, std('#22222A', { roughness: .5 }), 0, 0, 0, false)); for (const s of [-1, 1]) { const m = box(.08, .14, .1, std('#22222A'), s * .12, -.05, 0, false); m.rotation.z = s * .3; g.add(m); } g.add(box(.03, .03, .02, std('#E8447A'), .07, .03, .06, false)); g.add(box(.03, .03, .02, std('#5FD08A'), .1, .0, .06, false)); return g; };
const mandoEn = (m, k) => { const p = hand(k); m.position.set(p.x, p.y + .02, p.z + .12); };
// jugar con mando: brazos al frente
const juega = (k, u, amp = 1) => k.pose({ armL: [55, 60], armR: [55, 60], lean: Math.sin(u * 3) * 4 * amp, bob: Math.abs(Math.sin(u * 6)) * .01 * amp });
// bolsa de patatas
const bolsaP = () => { const g = new THREE.Group(); g.add(box(.3, .4, .1, std('#F2C14E', { roughness: .4 }), 0, .2, 0)); const m = cut(labelT(['PATATAS'], { bg: '#C9361F', fg: '#fff', size: 70, w: 420, h: 130 }), .26, .08); m.position.set(0, .24, .055); g.add(m); return g; };
// contador que cambia (texto dinámico)
const contador = (c, pos, w, fmt, o = {}) => { const W0 = o.w || 900, H0 = o.h || 220; const cv = document.createElement('canvas'); cv.width = W0; cv.height = H0; const x = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * H0 / W0), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.position.set(...pos); m.renderOrder = 6; c.add(m); let last = '';
  m.userData.upd = (u) => { const s = fmt(u); if (s === last) return; last = s; x.clearRect(0, 0, W0, H0); x.fillStyle = o.bg || '#1E2230'; x.beginPath(); x.roundRect(0, 0, W0, H0, 30); x.fill(); x.fillStyle = o.fg || '#F2C14E'; x.font = `900 ${o.size || 110}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, W0 / 2, H0 / 2 + 6); t.needsUpdate = true; }; m.userData.upd(0); return m; };
const miles = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
// reproductor de vídeo (tráiler)
const playerT = () => canvasTex(1024, 640, (x) => { x.fillStyle = '#141418'; x.beginPath(); x.roundRect(0, 0, 1024, 640, 30); x.fill(); gameDraw(x, 'inicio', 0); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, 0, 1024, 576); x.fillStyle = '#E8333A'; x.beginPath(); x.roundRect(422, 230, 180, 124, 34); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(490, 262); x.lineTo(550, 292); x.lineTo(490, 322); x.fill(); x.fillStyle = '#141418'; x.fillRect(0, 576, 1024, 64); x.fillStyle = '#fff'; x.font = '800 38px Inter'; x.textAlign = 'left'; x.fillText('TRÁILER 1 · DICIEMBRE 2023', 30, 622); });
const player = (c, pos, w = 2.2) => { const m = cut(playerT(), w, w * 640 / 1024); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
// calendario con tachones
const calT = (txt, tach) => canvasTex(512, 420, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 512, 420, 26); x.fill(); x.fillStyle = '#C9361F'; x.beginPath(); x.roundRect(0, 0, 512, 110, [26, 26, 0, 0]); x.fill(); x.fillStyle = '#fff'; x.font = '900 52px Inter'; x.textAlign = 'center'; x.fillText('SALE EN…', 256, 76); x.fillStyle = '#2A2A34'; x.font = '900 80px Fraunces'; txt.split('\n').forEach((l, i, A) => x.fillText(l, 256, 250 - (A.length - 1) * 45 + i * 90)); if (tach) { x.strokeStyle = '#C9361F'; x.lineWidth = 22; x.beginPath(); x.moveTo(60, 150); x.lineTo(452, 380); x.moveTo(452, 150); x.lineTo(60, 380); x.stroke(); } });
const cal = (c, txt, tach, w, pos) => { const m = cut(calT(txt, tach), w, w * 420 / 512); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// cojín y cuerdas (experimento de Aron)
const cojin = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(.28, 20, 14), std('#E8667F', { roughness: .9 })); m.scale.set(1.3, .55, 1); m.castShadow = true; return m; };
const valla = (c, x, z) => { c.add(box(.06, .4, .06, std('#F2C14E'), x, .2, z - .5)); c.add(box(.06, .4, .06, std('#F2C14E'), x, .2, z + .5)); c.add(box(.06, .06, 1.0, std('#C9361F'), x, .38, z)); };
const colchoneta = (c, x, z, w = 2, col = '#2F5A9A') => c.add(box(w, .08, 1.4, std(col, { roughness: .9 }), x, .04, z));
// etiqueta en la camiseta (del revés)
const etiqueta = (k) => { const m = box(.08, .1, .01, std('#FFFFFF'), 0, .14, .2, false); k.torso.add(m); return m; };
// puerta de la habitación / casa
const puertaCasa = (c, x, z) => { c.add(box(1.1, 2.2, .1, std('#8E6242'), x, 1.1, z)); c.add(box(.08, .08, .08, std('#F2C14E', { metalness: .6 }), x + .4, 1.05, z + .08)); };
// cabeza que da vueltas (mareo/pánico)
const panicoP = (k, u) => k.pose({ armL: [150 + Math.sin(u * 14) * 15, 40], armR: [150 + Math.cos(u * 14) * 15, 40], bob: Math.abs(Math.sin(u * 14)) * .04 });
const corre = (k, u) => k.walk(u * 3.2);
// ===================== CUMPLE: piezas =====================
const SALON = { amb: 'sala', ambo: { wall: '#B8607A' } };
const SALONN = { amb: 'sala', ambo: { wall: '#B8607A', night: true } };
const BCOL = ['#E8667F', '#F2C14E', '#43C4B4', '#9A6AE8', '#FF8A3A', '#4A86C7', '#7BC86A'];
const ROSA = { bg: '#E8667F', fg: '#fff' };
const VERDE = { bg: '#2F8A5A', fg: '#fff' };
// cara pintada de globo
const caraG = (o = {}) => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.strokeStyle = '#1A1A24'; x.fillStyle = '#1A1A24'; x.lineWidth = 11; x.lineCap = 'round';
  if (o.gafas) { x.lineWidth = 8; x.beginPath(); x.arc(88, 108, 32, 0, 7); x.stroke(); x.beginPath(); x.arc(168, 108, 32, 0, 7); x.stroke(); x.beginPath(); x.moveTo(120, 108); x.lineTo(136, 108); x.stroke(); x.lineWidth = 11; }
  x.beginPath(); x.arc(88, 108, 11, 0, 7); x.fill(); x.beginPath(); x.arc(168, 108, 11, 0, 7); x.fill();
  if (o.enfado) { x.beginPath(); x.moveTo(52, 58); x.lineTo(118, 80); x.stroke(); x.beginPath(); x.moveTo(204, 58); x.lineTo(138, 80); x.stroke(); x.beginPath(); x.arc(128, 215, 40, Math.PI * 1.2, Math.PI * 1.8); x.stroke(); }
  else { x.beginPath(); x.arc(128, 150, 50, .15 * Math.PI, .85 * Math.PI); x.stroke(); }
  if (o.pelo) { x.lineWidth = 8; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(90 + i * 19, 40); x.quadraticCurveTo(80 + i * 19, 15, 100 + i * 19, 4); x.stroke(); } }
  if (o.pest) { x.lineWidth = 6; for (const cx of [88, 168]) for (const d of [-14, 0, 14]) { x.beginPath(); x.moveTo(cx + d, 92); x.lineTo(cx + d * 1.4, 76); x.stroke(); } } });
const caraCache = {};
// globo con (o sin) cara. o: {cara, gafas, enfado, pelo, pest, gorro, hilo}
const globoC = (c, col, o = {}) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.3, 24, 18), new THREE.MeshStandardMaterial({ color: col, roughness: .25, metalness: .05, emissive: col, emissiveIntensity: .12 })); b.scale.set(1, 1.18, 1); b.castShadow = true; g.add(b);
  const kn = new THREE.Mesh(new THREE.ConeGeometry(.05, .08, 10), std(col)); kn.position.y = -.38; kn.rotation.x = Math.PI; g.add(kn);
  if (o.hilo !== false) g.add(box(.008, .9, .008, std('#EDE7DA'), 0, -.85, 0, false));
  const key = JSON.stringify(o); const f = cut(caraCache[key] || (caraCache[key] = caraG(o)), .42, .42); f.position.set(0, .02, .3); f.renderOrder = 3; f.castShadow = false; g.add(f); f.visible = !!o.cara; g.userData.cara = f;
  if (o.gorro) { const h = new THREE.Mesh(new THREE.ConeGeometry(.13, .32, 16), new THREE.MeshStandardMaterial({ map: rayasT(o.gorro), roughness: .6 })); h.position.set(.05, .48, 0); h.rotation.z = -.15; g.add(h); const p = new THREE.Mesh(new THREE.SphereGeometry(.04, 10, 8), std('#F2C14E')); p.position.set(.09, .65, 0); g.add(p); }
  c.add(g); return g; };
const rayasT = (col) => canvasTex(128, 128, (x) => { x.fillStyle = col; x.fillRect(0, 0, 128, 128); x.fillStyle = '#FBF7EC'; for (let i = 0; i < 6; i++) x.fillRect(0, i * 24, 128, 10); });
// gorro de fiesta en la cabeza de un personaje
const gorroK = (k, col = '#E8667F') => { if (k.gorro) return; const h = new THREE.Mesh(new THREE.ConeGeometry(.16, .4, 16), new THREE.MeshStandardMaterial({ map: rayasT(col), roughness: .6 })); h.position.set(.06, .55, 0); h.rotation.z = -.2; k.head.add(h); k.gorro = h; };
const flota = (g, u, i = 0, y0 = 2.2, amp = .06) => { g.position.y = y0 + Math.sin(u * 1.6 + i * 1.7) * amp; g.rotation.z = Math.sin(u * 1.1 + i) * .08; };
// racimo de globos (sin cara) alrededor de x,z
const racimo = (c, x, z, n = 5, y = 2.3, seed = 1) => { const R = rng(seed); const G = []; for (let i = 0; i < n; i++) { const g = globoC(c, BCOL[(i + seed) % BCOL.length]); g.position.set(x + (R() - .5) * .9, y + R() * .5, z + (R() - .5) * .4); G.push([g, g.position.y]); } return (u) => G.forEach(([g, y0], i) => flota(g, u, i + seed, y0, .05)); };
// guirnalda de banderines + "FELIZ CUMPLE"
const guirT = (txt) => canvasTex(2048, 256, (x) => { x.clearRect(0, 0, 2048, 256); const L = [...txt]; const n = L.length, w = 2048 / n; x.strokeStyle = '#EDE7DA'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 24); for (let i = 0; i <= n; i++) x.lineTo(i * w, 24 + Math.sin(i / n * Math.PI) * 30); x.stroke(); L.forEach((ch, i) => { const y0 = 24 + Math.sin((i + .5) / n * Math.PI) * 30; x.fillStyle = BCOL[i % BCOL.length]; x.beginPath(); x.moveTo(i * w + 8, y0); x.lineTo(i * w + w - 8, y0); x.lineTo(i * w + w / 2, y0 + 200); x.closePath(); x.fill(); x.fillStyle = '#fff'; x.font = '900 86px Fraunces'; x.textAlign = 'center'; x.fillText(ch, i * w + w / 2, y0 + 100); }); });
const guirnalda = (c, txt = 'FELIZ CUMPLE', w = 5.6, pos = [0, 3.3, -2.8]) => { const m = cut(guirT(txt), w, w / 8); m.position.set(...pos); m.castShadow = false; c.add(m); return m; };
// tarta con velas
const tarta = (c, pos, n = 6) => { const g = new THREE.Group(); const cy = (r, h, col, y) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 32), std(col)); m.position.y = y; m.castShadow = true; g.add(m); return m; };
  cy(.42, .05, '#EDE7DA', .025); cy(.36, .24, '#F6D8E4', .17); cy(.37, .04, '#E8667F', .3); cy(.26, .2, '#F6D8E4', .42); cy(.27, .04, '#E8667F', .53);
  const F = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const v = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .14, 8), std(BCOL[i % BCOL.length])); v.position.set(Math.cos(a) * .16, .62, Math.sin(a) * .16); g.add(v); const f = glowSprite('#FFC86A', .16, .95); f.position.set(Math.cos(a) * .16, .73, Math.sin(a) * .16); g.add(f); F.push(f); }
  const l = new THREE.PointLight('#FFB86A', 2.5, 2.5, 1.6); l.position.y = 1.0; g.add(l);
  g.position.set(...pos); c.add(g); g.userData.velas = (on) => { F.forEach((f, i) => (f.material.opacity = on * (.8 + Math.sin(i * 3 + on * 50) * .1))); l.intensity = 2.5 * on; }; return g; };
// mesa de fiesta con tarta y picoteo
const mesaFiesta = (c, x, z, conTarta = true) => { mesa(c, x, z, .8, 2.0, .9, '#F4F0E4'); c.add(box(2.06, .03, .96, std('#E8667F'), x, .845, z, false)); const R = rng(4);
  for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.17, .14, .05, 20), std('#FBF7EC')); p.position.set(x - .8 + i * .2 + (i > 1 ? .9 : 0), .89, z + .25); c.add(p); const s = box(.18, .06, .14, std(['#F2C14E', '#E8A86A', '#C9361F', '#7BC86A'][i]), p.position.x, .94, p.position.z); c.add(s); }
  for (let i = 0; i < 5; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.045, .04, .2, 12), std(['#C9361F', '#F2C14E', '#43C4B4', '#E8667F', '#4A86C7'][i])); v.position.set(x - .9 + i * .12, .95, z - .25); c.add(v); }
  return conTarta ? tarta(c, [x + .45, .85, z - .05]) : null; };
// 20 sillas en los laterales del salón, mirando al centro. globos: cuántas llevan globo con cara
const CARAS = [{ cara: 1, gorro: '#E8667F' }, { cara: 1, pest: 1 }, { cara: 1, gafas: 1, enfado: 1 }, { cara: 1, pelo: 1 }, { cara: 1, gorro: '#43C4B4' }, { cara: 1, pest: 1, gorro: '#F2C14E' }, { cara: 1 }, { cara: 1, gafas: 1 }, { cara: 1, pelo: 1, gorro: '#9A6AE8' }, { cara: 1, pest: 1 }];
const SPOTS = (() => { const P = []; for (const s of [-1, 1]) for (const col of [0, 1]) for (let r = 0; r < 5; r++) P.push([s * (2.9 + col * .75), -2.0 + r * .8, s * -Math.PI / 2]); return P; })();
const sillas = (c, globos = 0, seed = 0) => { const B = []; SPOTS.forEach(([x, z, ry], i) => { silla(c, x, z, ry, ['#C8A27A', '#8E6242'][i % 2]); if (i < globos) { const o = { ...CARAS[(i + seed) % CARAS.length], hilo: false }; const g = globoC(c, BCOL[i % BCOL.length], o); g.position.set(x, .95, z); g.rotation.y = ry; B.push([g, i]); } }); return (u, n = 99) => B.forEach(([g, i]) => { g.visible = i < n; g.position.y = .95 + Math.sin(u * 2 + i) * .03; }); };
// salón de la fiesta completo. o: {tarta, sofa, globos(n en sillas)}
const FIESTA = (c, o = {}) => { guirnalda(c); const rc1 = racimo(c, -2.0, -2.4, 5, 2.6, 1), rc2 = racimo(c, 2.2, -2.4, 5, 2.6, 3); const t = o.tarta === false ? null : mesaFiesta(c, 1.3, -2.1); if (o.sofa !== false) { const s = sofa('#6A3AB8'); s.position.set(-1.0, 0, -2.2); c.add(s); } const sl = sillas(c, o.globos || 0, o.seed || 0); calida(c, [0, 2.8, 0], 3, 7);
  return (u, velas = 1, n = 99) => { rc1(u); rc2(u); sl(u, n); if (t) t.userData.velas(velas); }; };
const SOFF = { y: -.2, z: -2.2 };
// sobre e invitación
const invT = () => canvasTex(700, 480, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 700, 480); x.strokeStyle = '#E8667F'; x.lineWidth = 14; x.strokeRect(18, 18, 664, 444); for (let i = 0; i < 12; i++) { x.fillStyle = BCOL[i % BCOL.length]; x.beginPath(); x.arc(55 + i * 54, 44, 9, 0, 7); x.fill(); } x.fillStyle = '#E8667F'; x.textAlign = 'center'; x.font = '900 82px Fraunces'; x.fillText('¡MI CUMPLE!', 350, 140); x.fillStyle = '#2A2A34'; x.font = '800 54px Inter'; x.fillText('SÁBADO · 18:00', 350, 245); x.font = '700 50px Inter'; x.fillText('TE ESPERO ♥', 350, 330); x.fillStyle = '#6A3AB8'; x.font = 'italic 700 46px Fraunces'; x.fillText('— ella', 470, 420); });
const invitacion = (c, w = 1.4) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 480 / 700), new THREE.MeshStandardMaterial({ map: invT(), roughness: .7 })); m.castShadow = true; c.add(m); return m; };
const sobreT = () => canvasTex(600, 400, (x) => { x.fillStyle = '#F6D8E4'; x.fillRect(0, 0, 600, 400); x.strokeStyle = '#C8909E'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 0); x.lineTo(300, 220); x.lineTo(600, 0); x.stroke(); x.beginPath(); x.moveTo(0, 400); x.lineTo(240, 190); x.moveTo(600, 400); x.lineTo(360, 190); x.stroke(); x.fillStyle = '#E8667F'; x.font = '900 120px Inter'; x.textAlign = 'center'; x.fillText('♥', 300, 300); });
const sobre = (c, w = 1.0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 2 / 3), new THREE.MeshStandardMaterial({ map: sobreT(), roughness: .7 })); m.castShadow = true; c.add(m); return m; };
// regalo
const regalo = (c, col = '#43C4B4', s = .42) => { const g = new THREE.Group(); g.add(box(s, s * .8, s, std(col), 0, s * .4, 0)); g.add(box(s * 1.02, s * .82, s * .14, std('#F2C14E'), 0, s * .4, 0)); g.add(box(s * .14, s * .82, s * 1.02, std('#F2C14E'), 0, s * .4, 0)); for (const r of [-.6, .6]) { const l = new THREE.Mesh(new THREE.TorusGeometry(s * .14, s * .04, 8, 16), std('#F2C14E')); l.position.set(0, s * .86, 0); l.rotation.set(0, r, 0); g.add(l); } g.children.forEach((m) => (m.castShadow = true)); c.add(g); return g; };
// auriculares de gato
const auris = (c, s = 1) => { const g = new THREE.Group(); const m = std('#F6A8C4'); const a = new THREE.Mesh(new THREE.TorusGeometry(.2, .035, 10, 28, Math.PI), m); g.add(a); for (const sx of [-1, 1]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .07, 20), std('#FBF7EC')); cup.rotation.z = Math.PI / 2; cup.position.set(sx * .2, -.02, 0); g.add(cup); const e = new THREE.Mesh(new THREE.ConeGeometry(.06, .12, 4), m); e.position.set(sx * .11, .2, 0); e.rotation.z = -sx * .35; g.add(e); const ei = new THREE.Mesh(new THREE.ConeGeometry(.03, .07, 4), std('#E8667F')); ei.position.set(sx * .11, .19, .025); ei.rotation.z = -sx * .35; g.add(ei); } g.scale.setScalar(s); g.children.forEach((q) => (q.castShadow = true)); c.add(g); return g; };
const aurisK = (k) => { if (k.auris) return; const g = auris({ add() {} }, 1.75); g.position.set(0, .06, 0); k.head.add(g); k.auris = g; };
// armario con camisetas
const armario = (c, x, z) => { c.add(box(1.5, 2.3, .6, std('#8E6242'), x, 1.15, z)); c.add(box(.68, 2.1, .04, std('#A87A52'), x - .36, 1.15, z + .31)); c.add(box(.68, 2.1, .04, std('#A87A52'), x + .36, 1.15, z + .31)); };
const camisetaT = (col) => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = col; x.beginPath(); x.moveTo(70, 30); x.lineTo(186, 30); x.lineTo(250, 80); x.lineTo(215, 120); x.lineTo(190, 100); x.lineTo(190, 240); x.lineTo(66, 240); x.lineTo(66, 100); x.lineTo(41, 120); x.lineTo(6, 80); x.closePath(); x.fill(); x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.arc(128, 32, 26, 0, Math.PI); x.fill(); });
const camiseta = (c, col, w = .6) => { const m = cut(camisetaT(col), w, w); m.renderOrder = 4; c.add(m); return m; };
// camiseta "vergonzosa" del experimento: cantante pasado de moda (dibujo inventado)
const cantT = () => canvasTex(256, 256, (x) => { x.fillStyle = '#F4F0E4'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#8A4A26'; x.beginPath(); x.ellipse(128, 110, 92, 88, 0, 0, 7); x.fill(); x.fillStyle = '#F2C8A0'; x.beginPath(); x.ellipse(128, 128, 56, 66, 0, 0, 7); x.fill(); x.fillStyle = '#1A1A24'; x.fillRect(80, 106, 40, 20); x.fillRect(136, 106, 40, 20); x.fillRect(118, 112, 20, 5); x.strokeStyle = '#C9361F'; x.lineWidth = 7; x.beginPath(); x.arc(128, 160, 20, .1, Math.PI - .1); x.stroke(); x.fillStyle = '#E8667F'; x.font = '900 34px Fraunces'; x.textAlign = 'center'; x.fillText('♥ TOUR 1978 ♥', 128, 238); });
const cantOn = (k) => { if (k.cant) return; const m = cut(cantT(), .34, .34); m.position.set(0, -.38, .012); m.castShadow = false; k.torso.add(m); k.cant = m; };
// taza de café (y mancha)
const taza = (c) => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(.08, .065, .16, 18), std('#FBF7EC')); g.add(t); const h = new THREE.Mesh(new THREE.TorusGeometry(.045, .013, 8, 14), std('#FBF7EC')); h.position.x = .09; g.add(h); const cf = new THREE.Mesh(new THREE.CircleGeometry(.07, 18), std('#4A2A18')); cf.rotation.x = -Math.PI / 2; cf.position.y = .075; g.add(cf); c.add(g); return g; };
// cerezos en flor
const SAKURA = ['#D9799A', '#E89AB8', '#F2B8CC', '#FBD8E4'];
// foto en el móvil (tú + globos)
const fotoGlobosT = () => canvasTex(512, 400, (x) => { x.fillStyle = '#B8607A'; x.fillRect(0, 0, 512, 400); x.fillStyle = '#7A5236'; x.fillRect(0, 300, 512, 100); for (let i = 0; i < 12; i++) { const px = 30 + (i % 6) * 90 + (i > 5 ? 45 : 0), py = i > 5 ? 250 : 170; x.strokeStyle = '#EDE7DA'; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py + 30); x.lineTo(px, py + 70); x.stroke(); x.fillStyle = BCOL[i % BCOL.length]; x.beginPath(); x.ellipse(px, py, 26, 31, 0, 0, 7); x.fill(); x.fillStyle = '#1A1A24'; x.beginPath(); x.arc(px - 8, py - 4, 3, 0, 7); x.arc(px + 8, py - 4, 3, 0, 7); x.fill(); } x.fillStyle = '#111'; x.beginPath(); x.arc(256, 190, 55, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(238, 185, 9, 13, 0, 0, 7); x.ellipse(274, 185, 9, 13, 0, 0, 7); x.fill(); x.fillStyle = '#43C4B4'; x.beginPath(); x.roundRect(200, 250, 112, 150, 26); x.fill(); });
const fotoPacoT = () => canvasTex(512, 400, (x) => { x.fillStyle = '#6E5A9A'; x.fillRect(0, 0, 512, 400); x.fillStyle = '#F3EEE4'; x.fillRect(0, 280, 512, 120); x.fillStyle = '#E8667F'; x.beginPath(); x.ellipse(256, 180, 90, 106, 0, 0, 7); x.fill(); x.fillStyle = '#1A1A24'; x.beginPath(); x.arc(226, 165, 10, 0, 7); x.arc(286, 165, 10, 0, 7); x.fill(); x.strokeStyle = '#1A1A24'; x.lineWidth = 8; x.beginPath(); x.arc(256, 195, 40, .2 * Math.PI, .8 * Math.PI); x.stroke(); x.fillStyle = '#E8667F'; x.beginPath(); x.moveTo(230, 82); x.lineTo(300, 70); x.lineTo(270, 0); x.fill(); x.fillStyle = '#FBF7EC'; x.fillRect(240, 60, 50, 8); x.fillRect(255, 30, 30, 7); });
const fotoM = (c, tex, w = 1.2) => { const m = cut(tex, w, w * 400 / 512); m.renderOrder = 6; c.add(m); return m; };
// banco simple de patio
const bancoP = (c, x, z, w = 2.0) => { c.add(box(w, .08, .5, std('#A87A52'), x, .5, z)); c.add(box(w, .5, .08, std('#A87A52'), x, .8, z - .24)); for (const s of [-1, 1]) c.add(box(.08, .5, .45, std('#3A3A44'), x + s * (w / 2 - .15), .25, z)); };
// llavero de globo pequeño
const llavero = (c) => { const g = globoC(c, '#E8667F', { cara: 1, hilo: false }); g.scale.setScalar(.28); return g; };
// mochila
const mochila = (c, col = '#4A86C7') => { const g = new THREE.Group(); g.add(box(.5, .6, .25, std(col), 0, .3, 0)); g.add(box(.42, .25, .06, std('#2A4A7A'), 0, .2, .14)); g.add(box(.5, .05, .27, std('#2A4A7A'), 0, .58, 0)); g.children.forEach((m) => (m.castShadow = true)); c.add(g); return g; };
// ===================== AYUDAS: VIAJE DE FIN DE CURSO =====================
const DIA = { amb: 'cuartoYo' };
const NOCHEC = { amb: 'cuartoYo', ambo: { night: true } };
const NLOOK = { exposure: .95, bloom: .45 };
const TUTORA = (o = {}) => MUJ(4, { glasses: true, ...o });
const MONITOR = (o = {}) => H({ outfit: 'verde', glow: 0, ...o });
const AMI = (o = {}) => H({ outfit: 'laranja', glow: 0, ...o });
const ABUELA = (o = {}) => H({ outfit: 'roxo', hair: 'old', hairc: '#E8E2D8', glasses: true, glow: 0, lash: true, ...o });
const CADETE = (i, o = {}) => H({ outfit: i % 2 ? 'azul' : 'terno', glow: 0, ...o });
const VERDE2 = { bg: '#3F8A52', fg: '#fff' };
const OSC = { bg: '#1E2230', fg: '#F2C14E' };
// sentado (sin piernas) — en el autobús, y ≈ -.1
const SENT = (pose) => (k, u) => { sitP(k); if (pose) pose(k, u); };
const SY = -.1, SZ = -1.15;
// ventana con montañas
const montT = () => { const t = canvasTex(1024, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#7FB2E0'); g.addColorStop(1, '#DDEBF2'); x.fillStyle = g; x.fillRect(0, 0, 1024, 256); const R = rng(8); x.fillStyle = '#8A9AB8'; for (let i = 0; i < 14; i++) { const cx = i * 80 + R() * 40, h = 90 + R() * 80; x.beginPath(); x.moveTo(cx - 90, 256); x.lineTo(cx, 256 - h - 40); x.lineTo(cx + 90, 256); x.fill(); x.fillStyle = '#F4F6FA'; x.beginPath(); x.moveTo(cx - 22, 256 - h - 40 + 30); x.lineTo(cx, 256 - h - 40); x.lineTo(cx + 22, 256 - h - 40 + 30); x.fill(); x.fillStyle = '#8A9AB8'; } x.fillStyle = '#4F7A44'; for (let i = 0; i < 40; i++) { const cx = i * 26 + R() * 10; x.beginPath(); x.moveTo(cx - 14, 256); x.lineTo(cx, 180 - R() * 30); x.lineTo(cx + 14, 256); x.fill(); } x.fillStyle = '#6E9A50'; x.fillRect(0, 236, 1024, 20); }); t.wrapS = THREE.RepeatWrapping; return t; };
// autobús por dentro: fila doble en el centro (x -0.4 y 0.4), filas a los lados
const BUSV = (c, o = {}) => { c.add(box(14, 3.4, .1, std('#E8E2D2'), 0, 1.7, -1.8)); const t = montT(); const w = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.1), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); w.position.set(0, 1.85, -1.74); c.add(w);
  for (const x of [-5, -2.5, -.95, .95, 2.5, 5]) c.add(box(.12, 1.2, .05, std('#C8C2B2'), x, 1.85, -1.72));
  for (const x of [-2.5, 0, 2.5]) { c.add(box(1.8, .45, .6, std('#C9361F'), x, .35, -1.3)); c.add(box(1.8, .9, .14, std('#A82E1C'), x, .95, -1.6)); c.add(box(.06, .1, .5, std('#2A2A34'), x, .62, -1.3)); }
  c.add(box(14, .02, 4, std('#4A4C54'), 0, .01, 0)); const s = cut(labelT(['VIAJE FIN DE CURSO'], { bg: '#F2C14E', fg: '#2A2A34', size: 70, w: 900, h: 140 }), 2.2, .34); s.position.set(0, 2.85, -1.7); c.add(s); calida(c, [0, 2.6, .8], 3, 6);
  return (u, sp = 1) => { t.offset.x = u * .07 * sp; }; };
const BUSC = [[0, 1.6, 2.6], [0, 1.3, -1.2], [0, 1.55, 2.25], [0, 1.3, -1.2]];
const BUSCC = [[0, 1.45, 2.0], [0, 1.38, -1.2], [0, 1.42, 1.75], [0, 1.38, -1.2]];
// pareja sentada en el autobús
const YOB = (o = {}) => YO({ x: -.4, z: SZ, y: SY, ...o, pose: SENT(o.pose) });
const ELB = (o = {}) => ELA({ x: .4, z: SZ, y: SY, ...o, pose: SENT(o.pose) });
// apoyarse en el hombro (inclinación hacia la izquierda)
const apoya = (k0) => (k, u) => k.pose({ lean: 10 * k0, head: 10 * k0 });
// auriculares compartidos: un cable entre las dos cabezas
const cable = (c) => { const g = new THREE.BufferGeometry().setFromPoints([0, 1, 2].map(() => new THREE.Vector3())); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: '#F4F0E4' })); c.add(l); const E = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 8), std('#FBF7EC')); c.add(m); return m; }); const a = new THREE.Vector3(), b = new THREE.Vector3();
  return (A0, A1, on = true) => { l.visible = on; E.forEach((e) => (e.visible = on)); if (!on) return; A0.head.getWorldPosition(a); A1.head.getWorldPosition(b); a.x += .27; b.x -= .27; a.z += .05; b.z += .05; E[0].position.copy(a); E[1].position.copy(b); const p = g.attributes.position; p.setXYZ(0, a.x, a.y, a.z); p.setXYZ(1, (a.x + b.x) / 2, Math.min(a.y, b.y) - .55, (a.z + b.z) / 2 + .12); p.setXYZ(2, b.x, b.y, b.z); p.needsUpdate = true; }; };
// maleta
const maleta = (c, col = '#2F5A9A') => { const g = new THREE.Group(); g.add(box(.9, .26, .6, std(col), 0, .13, 0)); g.add(box(.9, .2, .6, std(col), 0, .5, -.2)); g.children[1].rotation.x = -.9; g.add(box(.3, .04, .04, std('#2A2A34'), 0, .28, .3)); c.add(g); return g; };
const sudadera = (c, s = .55) => { const m = camiseta(c, '#43C4B4', s); return m; };
// paquete de galletas saladas
const galletas = (c, s = 1) => { const g = new THREE.Group(); g.add(box(.42 * s, .22 * s, .1 * s, std('#F2C14E'), 0, 0, 0)); const t = cut(labelT(['SALADAS'], { bg: '#C9361F', fg: '#fff', size: 70, w: 420, h: 130 }), .38 * s, .12 * s); t.position.z = .052 * s; g.add(t); c.add(g); return g; };
// hoja con la lista de parejas
const listaT = (rows, hi = -1, tit = 'PAREJAS · VIAJE') => canvasTex(620, 820, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 620, 820); x.fillStyle = '#2F5A9A'; x.fillRect(0, 0, 620, 110); x.fillStyle = '#fff'; x.font = '900 52px Inter'; x.textAlign = 'center'; x.fillText(tit, 310, 74); x.textAlign = 'left'; rows.forEach((r, i) => { const y = 180 + i * 92; if (i === hi) { x.fillStyle = '#F8D7E0'; x.fillRect(20, y - 58, 580, 80); } x.fillStyle = i === hi ? '#C9365A' : '#2A2A34'; x.font = (i === hi ? '900 ' : '700 ') + '36px Inter'; x.fillText(r, 40, y); x.fillStyle = '#D8CCB0'; x.fillRect(40, y + 20, 540, 3); }); });
const lista = (c, rows, w, pos, hi, tit) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 820 / 620), new THREE.MeshStandardMaterial({ map: listaT(rows, hi, tit), roughness: .9 })); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
const hoja = (c) => { const m = box(.3, .4, .01, std('#FBF7EC'), 0, 0, 0, false); c.add(m); return m; };
// gota de agua / sudor
const gotas = (c, n = 6, col = '#8AC8F2') => { const G = []; for (let i = 0; i < n; i++) { const g = glowSprite(col, .12, 0); c.add(g); G.push(g); } return (u, p, on = 1) => G.forEach((g, i) => { const f = (u * .9 + i / n) % 1; g.position.set(p[0] + Math.sin(i * 2.3) * p[3], p[1] - f * .7, p[2] + .1); g.material.opacity = on * (1 - f); }); };
// mancha de color en la cara (mareo verde / rubor)
const tinte = (k, col = '#7AD07A', s = .55) => { const g = glowSprite(col, s, 0); g.position.set(0, 0, .1); k.head.add(g); return (v) => (g.material.opacity = v); };
// nube de azúcar en un palo
const palo = (c) => { const g = new THREE.Group(); const p = box(.02, .02, .9, std('#8E6242'), 0, 0, 0, false); g.add(p); const n = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .1, 12), std('#FBF7EC')); n.rotation.x = Math.PI / 2; n.position.z = .47; g.add(n); g.nube = n; c.add(g); return g; };
// foto polaroid con los dos
const fotoT = (cima = true) => canvasTex(420, 500, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 420, 500); x.fillStyle = cima ? '#8EC0E8' : '#2A2A40'; x.fillRect(24, 24, 372, 360); if (cima) { x.fillStyle = '#F4F6FA'; x.fillRect(24, 300, 372, 84); } for (const [cx, col] of [[150, '#43C4B4'], [270, '#F7CC58']]) { x.fillStyle = col; x.beginPath(); x.roundRect(cx - 45, 280, 90, 104, 22); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(cx, 230, 52, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx - 16, 226, 8, 0, 7); x.arc(cx + 16, 226, 8, 0, 7); x.fill(); } x.fillStyle = '#4A2A1A'; x.fillRect(222, 200, 14, 120); x.fillRect(304, 200, 14, 120); x.fillStyle = '#E8667F'; x.font = '900 60px Inter'; x.textAlign = 'center'; x.fillText('♥', 210, 140); x.fillStyle = '#2A2A34'; x.font = '700 44px Caveat'; x.fillText(cima ? 'el pico ♥' : 'bus ♥', 210, 450); });
const foto = (c, w, pos, cima) => { const m = cut(fotoT(cima), w, w * 500 / 420); m.position.set(...pos); m.renderOrder = 6; c.add(m); return m; };
// bandera
const bandera = (c, x, z, col = '#E8447A') => { const g = new THREE.Group(); g.add(box(.04, 1.4, .04, std('#E8E2D2'), 0, .7, 0)); const f = box(.5, .32, .02, std(col), .27, 1.22, 0); g.add(f); g.position.set(x, 0, z); c.add(g); return g; };
// barro en la ropa
const barro = (k, n = 6) => { const R = rng(n); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(.05 + R() * .05, 10), std('#5A3A22')); m.position.set((R() - .5) * .3, -.1 - R() * .4, .2); k.torso.add(m); } };
// cuerda en los tobillos
const cuerda = (c) => { const m = box(.5, .05, .05, std('#C9A050'), 0, 0, 0, false); c.add(m); return m; };
// el cuerpo caído (rotación)
const caido = (k, ang) => { k.root.rotation.z = ang; };
// nota musical sobre auriculares
const ICONO = (c, txt, w, pos, col = '#F2C14E', size = 150) => { const m = cut(wordTex(txt, col, size), w, w * .8); m.position.set(...pos); m.renderOrder = 6; c.add(m); return m; };
// ===================== AYUDAS: AYUDA PARA CONQUISTAR A OTRA PERSONA =====================
// Marcos: camiseta de baloncesto con el 23
const dorsalT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#F4F0E4'; x.font = '900 150px Inter'; x.textAlign = 'center'; x.fillText('23', 128, 180); });
const dorsalOn = (k) => { if (k.dorsal) return; const m = cut(dorsalT(), .26, .26); m.position.set(0, -.3, .012); m.castShadow = false; k.torso.add(m); k.dorsal = m; };
const MARCOS = (o = {}) => { const p = o.pose; return H({ outfit: 'laranja', glow: 0, ...o, pose: (k, u) => { dorsalOn(k); p ? p(k, u) : k.pose(); } }); };
const SBN = -.28; // sentado en el banco
const BANCO = (c) => bancoP(c, 0, -.5, 2.2);
// balón de baloncesto
const basketT = () => canvasTex(256, 128, (x) => { x.fillStyle = '#E07A2A'; x.fillRect(0, 0, 256, 128); x.strokeStyle = '#2A1A10'; x.lineWidth = 5; for (const X of [64, 128, 192]) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, 128); x.stroke(); } x.beginPath(); x.moveTo(0, 64); x.lineTo(256, 64); x.stroke(); });
const basket = (c, r = .16) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshStandardMaterial({ map: basketT(), roughness: .7 })); m.castShadow = true; c.add(m); return m; };
// bote: altura entre suelo y mano
const bote = (u, f = 2.2, h0 = .12, h1 = .95) => { const s = Math.abs(Math.sin(u * f * Math.PI)); return h0 + (h1 - h0) * s; };
const canasta = (c, x, z) => { c.add(box(.12, 3.0, .12, std('#4A4A54', { metalness: .5 }), x, 1.5, z)); c.add(box(1.3, .9, .06, std('#F4F0E4'), x, 3.05, z + .1)); c.add(box(.5, .36, .07, std('#C9361F'), x, 2.85, z + .11)); const r = new THREE.Mesh(new THREE.TorusGeometry(.23, .02, 8, 24), std('#E0602A')); r.rotation.x = Math.PI / 2; r.position.set(x, 2.68, z + .38); c.add(r); };
// patio del instituto (jardín + valla + cartel)
const PATIO = (c) => { INSTI(c); for (let i = -6; i <= 6; i++) c.add(box(.06, 1.2, .06, std('#6A6E78'), i * .9, .6, -3.6)); c.add(box(11, .05, .05, std('#6A6E78'), 0, 1.15, -3.6)); };
// videojuego de la pelota (Cyberball): A y B arriba, TÚ abajo. modo 'todos' o 'fuera'
const cyber = (c, pos, w = 2.6) => { const cv = document.createElement('canvas'); cv.width = 900; cv.height = 560; const x = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 560 / 900), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); m.position.set(...pos); m.renderOrder = 4; c.add(m);
  const P = [[170, 170], [730, 170], [450, 430]]; const N = ['JUGADOR 1', 'JUGADOR 2', 'VOLUNTARIO'];
  const drawP = (px, py, col, name, hi) => { x.fillStyle = col; x.beginPath(); x.roundRect(px - 46, py - 10, 92, 86, 24); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(px, py - 40, 44, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(px - 14, py - 44, 7, 0, 7); x.arc(px + 14, py - 44, 7, 0, 7); x.fill(); x.fillStyle = hi ? '#F2C14E' : '#C8CEE0'; x.font = '800 28px Inter'; x.textAlign = 'center'; x.fillText(name, px, py + 110); };
  return (u, modo = 'todos', tit = 'EL JUEGO DE LA PELOTA') => { const seqT = [0, 2, 1, 0, 2, 1, 0, 2], seqF = [0, 1]; const per = .9; const n = Math.floor(u / per), f = (u / per) % 1; let a, b; if (modo === 'todos') { a = seqT[n % seqT.length]; b = seqT[(n + 1) % seqT.length]; } else { a = seqF[n % 2]; b = seqF[(n + 1) % 2]; }
    x.fillStyle = '#10131F'; x.fillRect(0, 0, 900, 560); x.fillStyle = '#1E2336'; x.fillRect(0, 0, 900, 70); x.fillStyle = '#F2C14E'; x.font = '900 36px Inter'; x.textAlign = 'center'; x.fillText(tit, 450, 48);
    drawP(...P[0], '#4A86C7', N[0]); drawP(...P[1], '#E8667F', N[1]); drawP(...P[2], '#43C4B4', N[2], modo !== 'todos');
    const s = f * f * (3 - 2 * f); const bx = lerp(P[a][0], P[b][0], s), by = lerp(P[a][1] - 10, P[b][1] - 10, s) - Math.sin(s * Math.PI) * 90; x.fillStyle = '#F4F0E4'; x.beginPath(); x.arc(bx, by, 22, 0, 7); x.fill();
    t.needsUpdate = true; }; };
// corazón roto (dos mitades que se separan)
const halfT = (side) => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.save(); x.beginPath(); if (side < 0) { x.moveTo(0, 0); x.lineTo(128, 0); x.lineTo(112, 70); x.lineTo(140, 120); x.lineTo(112, 170); x.lineTo(128, 256); x.lineTo(0, 256); } else { x.moveTo(256, 0); x.lineTo(128, 0); x.lineTo(112, 70); x.lineTo(140, 120); x.lineTo(112, 170); x.lineTo(128, 256); x.lineTo(256, 256); } x.closePath(); x.clip(); heartP(x, 128, 140, 80, '#E8445A'); x.restore(); });
const roto = (c, s = .6) => { const g = new THREE.Group(); const L = cut(halfT(-1), s, s), R = cut(halfT(1), s, s); L.renderOrder = R.renderOrder = 6; g.add(L, R); c.add(g); return { g, set: (k) => { L.position.set(-k * .12, -k * .05, 0); R.position.set(k * .12, k * .05, 0); L.rotation.z = k * .25; R.rotation.z = -k * .25; } }; };
// tarta 2/3
const tartaT = (frac, lbl, sub) => canvasTex(700, 700, (x) => { x.clearRect(0, 0, 700, 700); x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 700, 700, 40); x.fill(); const cx = 350, cy = 300, r = 200; x.fillStyle = '#D8CCB0'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = '#E8667F'; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2); x.closePath(); x.fill(); x.fillStyle = '#FBF7EC'; x.beginPath(); x.arc(cx, cy, r * .5, 0, 7); x.fill(); x.fillStyle = '#2A2A34'; x.font = '900 84px Fraunces'; x.textAlign = 'center'; x.fillText(lbl, cx, cy + 30); x.font = '800 44px Inter'; x.fillText(sub, cx, 620); });
const tartaM = (c, w, pos, frac, lbl, sub) => { const m = cut(tartaT(frac, lbl, sub), w, w); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// fichas de pareja (Hunt 2015): dos caras con nota de 1 a 10
const fichaT = (n1, n2, col) => canvasTex(520, 300, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 520, 300, 30); x.fill(); x.strokeStyle = col; x.lineWidth = 10; x.stroke(); for (const [cx, n, c2] of [[150, n1, '#43C4B4'], [370, n2, '#F7CC58']]) { x.fillStyle = c2; x.beginPath(); x.roundRect(cx - 50, 150, 100, 90, 24); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(cx, 110, 52, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx - 16, 106, 8, 0, 7); x.arc(cx + 16, 106, 8, 0, 7); x.fill(); x.fillStyle = col; x.font = '900 46px Inter'; x.textAlign = 'center'; x.fillText(n, cx, 288); } x.fillStyle = '#E8667F'; x.font = '900 56px Inter'; x.textAlign = 'center'; x.fillText('♥', 260, 130); });
const ficha = (c, w, pos, n1, n2, col = '#2F5A9A') => { const m = cut(fichaT(n1, n2, col), w, w * 300 / 520); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// tarjeta de historia (Baumeister)
const histT = (tit, lines, col) => canvasTex(600, 720, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 600, 720); x.fillStyle = col; x.fillRect(0, 0, 600, 120); x.fillStyle = '#fff'; x.font = '900 52px Inter'; x.textAlign = 'center'; x.fillText(tit, 300, 80); x.strokeStyle = '#9EC0E8'; x.lineWidth = 3; for (let y = 200; y < 720; y += 70) { x.beginPath(); x.moveTo(30, y); x.lineTo(570, y); x.stroke(); } x.fillStyle = '#2A3A8A'; x.font = '700 50px Caveat'; lines.forEach((l, i) => x.fillText(l, 300, 190 + i * 70)); });
const hist = (c, tit, lines, w, pos, col) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 1.2), new THREE.MeshStandardMaterial({ map: histT(tit, lines, col), roughness: .9 })); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
// bocadillo de cartón: tinte gris
const carton = (b, v) => b.children.forEach((m, i) => m.material.color.set(v ? '#9A8E80' : ['#E0A860', '#C9361F', '#E0A860'][i]));
// móvil en la mano con luz
const enMano = (ph, k, dx = -.1, dy = -.05, dz = .12) => { const p = hand(k); ph.position.set(p.x + dx, p.y + dy, p.z + dz); };
// estrellas / astronauta / pez (iconos de texto)
const MSG = { name: 'MARCOS' };

const RUB = (k, f0 = .28) => { const f = rubor(k); return (v) => f(v * f0); };
const CHATC = [[0, 1.5, 4.6], [0, 1.5, -.5], [0, 1.5, 4.1], [0, 1.5, -.5]];

// ===================== AYUDAS: ATRAPADO EN LA TIENDA DE TU CRUSH =====================
const LUCIA = (o = {}) => H({ outfit: 'verde', hair: 'bob', hairc: '#D9B65A', lash: true, glow: 0, ...o });
const RAMI = (o = {}) => H({ outfit: 'azul', glasses: true, hair: 'old', hairc: '#6A5A4A', glow: 0, ...o });
const NOCHEN = { exposure: 1.0, bloom: .45 };
const DENTRO = { exposure: 1.05, bloom: .5, vig: .55 };
const NARANJA = { bg: '#E8743A', fg: '#FFFFFF' };
// relámpagos: look que se ilumina en los tiempos dados
const rayo = (T, base = NOCHEN) => (u) => { let k = 0; for (const t of T) k = Math.max(k, smooth(t, t + .04, u) * (1 - smooth(t + .1, t + .45, u))); return { ...base, exposure: base.exposure + k * 2.4, bloom: base.bloom + k * .8 }; };
// tienda de campaña (puerta hacia +z)
const tiendaG = (col = '#E8743A', s = 1, lit = 0) => { const g = new THREE.Group(); const r = .95 * s, L = 2.2 * s; const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 3, 1), std(col, { roughness: .85, emissive: col, emissiveIntensity: lit })); m.rotation.x = -Math.PI / 2; m.position.y = r / 2; m.castShadow = true; m.receiveShadow = true; g.add(m); const sh = new THREE.Shape(); sh.moveTo(-.42 * s, 0); sh.lineTo(.42 * s, 0); sh.lineTo(0, 1.05 * s); sh.lineTo(-.42 * s, 0); const d = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: lit ? '#FFC070' : '#3A2A22', emissive: lit ? '#FFA040' : '#000', emissiveIntensity: lit ? .8 : 0, side: THREE.DoubleSide })); d.position.set(0, .02, L / 2 - .02); g.add(d); const z = box(.015, .9 * s, .01, std('#1A1A20'), 0, .47 * s, L / 2 + .005, false); g.add(z); const st = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .3, 6), std('#C8CCD4')); st.position.set(0, r * 1.5 + .1, L / 2 - .05); g.add(st); if (lit) { const gl = glowSprite('#FFB060', 1.1 * s, .14); gl.position.set(0, .5 * s, L / 2 + .05); g.add(gl); } return g; };
const tienda = (c, x, z, col, s = 1, lit = 0, ry = 0) => { const t = tiendaG(col, s, lit); t.position.set(x, 0, z); t.rotation.y = ry; c.add(t); return t; };
// porche de madera con banco (cabaña de los profes)
const porche = (c, x, z) => { const g = new THREE.Group(); g.add(box(3.2, 2.6, .2, std('#7A5034'), 0, 1.3, -.9)); for (const s of [-1, 1]) g.add(box(.12, 2.3, .12, std('#5A3A22'), s * 1.5, 1.15, .7)); const tj = box(3.5, .1, 1.9, std('#4A2E1E'), 0, 2.35, -.1); tj.rotation.x = .12; g.add(tj); g.add(box(1.6, .08, .4, std('#9A6A44'), 0, .45, -.5)); for (const s of [-1, 1]) g.add(box(.08, .45, .35, std('#5A3A22'), s * .7, .22, -.5)); const bl = glowSprite('#FFD890', .5, .9); bl.position.set(0, 2.1, -.75); g.add(bl); const l = new THREE.PointLight('#FFD090', 3, 5, 1.6); l.position.set(0, 2.0, -.3); g.add(l); g.position.set(x, 0, z); c.add(g); return g; };
// lluvia: segmentos que caen
const lluvia = (c, n = 420, bx = [-6, 6, 0, 4.5, -6, 3], col = '#A8C4F0') => { const [x0, x1, y0, y1, z0, z1] = bx; const R = rng(9); const P = []; for (let i = 0; i < n; i++) P.push([x0 + (x1 - x0) * R(), R(), z0 + (z1 - z0) * R()]); const pos = new Float32Array(n * 6); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const m = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: .6, fog: false })); m.frustumCulled = false; m.renderOrder = 3; c.add(m); return (u, on = 1) => { m.visible = on > .01; m.material.opacity = .6 * on; for (let i = 0; i < n; i++) { const [x, f, z] = P[i]; const y = y1 - ((f + u * 1.4) % 1) * (y1 - y0); pos.set([x, y, z, x - .04, y + .38, z], i * 6); } geo.attributes.position.needsUpdate = true; }; };
// campamento de noche: tiendas de chicas (centro) y de chicos (izquierda, x≈-9)
const CHICAS = [[-2.6, -3.4, '#4A86C7'], [2.9, -3.8, '#E8667F'], [-4.9, -4.2, '#7AB85A']];
const CHICOS = [[-8.2, -2.8, '#2F5A9A'], [-10.6, -3.4, '#F2C14E'], [-12.8, -2.6, '#8A5AC8']];
const CAMP = (c, o = {}) => { c.add(new THREE.HemisphereLight('#8A9AE8', '#283040', .75)); const ml = new THREE.DirectionalLight('#B8C4FF', .7); ml.position.set(-6, 10, 8); c.add(ml); tienda(c, 0, -2.6, '#E8743A', 1, o.lit ?? .25); for (const [x, z, col] of [...CHICAS, ...CHICOS]) tienda(c, x, z, col, .95, o.litAll ? .15 : 0); if (o.porche !== false) porche(c, 2.4, -1.1); const s = cut(labelT(['CHICAS'], { bg: '#E8667F', fg: '#fff', size: 70, w: 420, h: 130 }), .7, .22); s.position.set(-1.4, 1.0, -1.0); c.add(s); c.add(box(.06, .9, .06, std('#5A3A22'), -1.4, .45, -1.05)); const s2 = cut(labelT(['CHICOS'], { bg: '#2F5A9A', fg: '#fff', size: 70, w: 420, h: 130 }), .7, .22); s2.position.set(-6.6, 1.0, -1.0); c.add(s2); c.add(box(.06, .9, .06, std('#5A3A22'), -6.6, .45, -1.05)); };
const CAMPN = { amb: 'lagoNoche', fov: 32 };
// interior de la tienda: paredes inclinadas, linterna
AMBS.tiendaIn = (c, o) => { c.background = new THREE.Color('#07060E'); const fab = o.col || '#C8602E'; const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.4), std('#3A3448', { roughness: 1 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; c.add(fl); const mt = std(fab, { roughness: .9, side: THREE.DoubleSide, emissive: fab, emissiveIntensity: o.glow ?? .12 }); mt.depthWrite = false; for (const s of [-1, 1]) { const w = box(.03, 2.58, 4.4, mt, s * .82, 1.0, 0); w.rotation.z = s * .675; c.add(w); } const sh = new THREE.Shape(); sh.moveTo(-1.65, 0); sh.lineTo(1.65, 0); sh.lineTo(0, 2.05); sh.lineTo(-1.65, 0); const bk = new THREE.Mesh(new THREE.ShapeGeometry(sh), mt); bk.position.z = -2.2; c.add(bk); const zp = box(.02, 1.9, .01, std('#3A2A22'), 0, .95, -2.18); c.add(zp); c.add(new THREE.HemisphereLight('#FFC890', '#2A2440', o.dim ? .25 : .55)); };
const DENTROC = { amb: 'tiendaIn', fov: 40 };
// sacos de dormir
const saco = (c, x, z, col = '#2F5A9A', len = 1.9, ry = 0) => { const g = new THREE.Group(); g.add(box(len, .16, .72, std(col, { roughness: .7 }), 0, .08, 0)); g.add(box(.42, .17, .66, std('#E8E2D2', { roughness: .9 }), -len / 2 + .24, .09, 0)); g.position.set(x, 0, z); g.rotation.y = ry; c.add(g); return g; };
// luz de linterna que cuelga dentro de la tienda (on: 0..1)
const luzTienda = (c, pos = [0, 1.55, -.6]) => { const s = glowSprite('#FFE2A8', .9, .9); s.position.set(...pos); c.add(s); const l = new THREE.PointLight('#FFD9A0', 7, 6, 1.5); l.position.set(pos[0], pos[1] - .1, pos[2] + .3); l.castShadow = true; c.add(l); return (k) => { s.material.opacity = .9 * k; l.intensity = 7 * k; }; };
// linterna en la mano
const enManoL = (c, A, i, col) => { const L = linterna(col); c.add(L); return (on = 1) => { const p = hand(A[i]); L.position.set(p.x, p.y, p.z + .12); L.userData.on(on); }; };
// sentado en el suelo (piernas ocultas)
const SUELO = -.62;
const SIENTA = (mk0, x, z, o = {}) => { const p = o.pose; return mk0({ x, z, y: SUELO, ...o, pose: (k, u) => { sitP(k); if (p) p(k, u); } }); };
// termo de café
const termo = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .26, 14), std('#C9361F', { metalness: .3 }))); const t = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, .06, 14), std('#2A2A34')); t.position.y = .16; g.add(t); return g; };
// bolsa de gominolas / chocolatina
const gomis = () => { const g = new THREE.Group(); g.add(box(.26, .32, .05, std('#E8447A'), 0, 0, 0, false)); const t = cut(labelT(['GOMIS'], { bg: '#FFFFFF', fg: '#E8447A', size: 80, w: 420, h: 150 }), .22, .08); t.position.z = .03; g.add(t); return g; };
const choco = () => { const g = new THREE.Group(); g.add(box(.3, .12, .03, std('#5A2E1A'), 0, 0, 0, false)); const t = cut(labelT(['CHOCO'], { bg: '#8A3A1A', fg: '#F2C14E', size: 80, w: 420, h: 150 }), .2, .07); t.position.z = .02; g.add(t); return g; };
const pegaMano = (c, A, i, obj, dx = 0, dy = .05, dz = .1) => { c.add(obj); return () => { const p = hand(A[i]); obj.position.set(p.x + dx, p.y + dy, p.z + dz); }; };
// palabras inventadas de Zajonc
const ZW = ['IKTITAF', 'SARICIK', 'AFWORBU', 'NANSOMA', 'KADIRGA', 'BIWOJNI'];
const tarjeta = (c, txt, w, pos, o = {}) => { const m = cut(labelT([txt], { bg: '#FBF7EC', fg: '#2A2A34', size: 90, w: 700, h: 300, ...o }), w, w * 300 / 700); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// máquina de "descargas" (falsa)
const maquina = (c, x, z) => { const g = new THREE.Group(); g.add(box(1.2, .9, .6, std('#5A6070', { metalness: .4, roughness: .4 }), 0, .45, 0)); for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .04, 16), std('#1A1A20')); d.rotation.x = Math.PI / 2; d.position.set(-.4 + i * .27, .6, .31); g.add(d); } const lt = glowSprite('#FF3A3A', .25, .9); lt.position.set(.45, .8, .32); g.add(lt); const t = cut(labelT(['⚡ PELIGRO'], { bg: '#F2C14E', fg: '#2A2A34', size: 80, w: 600, h: 150 }), .7, .18); t.position.set(0, .28, .31); g.add(t); g.position.set(x, 0, z); c.add(g); return g; };
// puerta con cartel
const puertaR = (c, x, z, txt, col = '#2F5A9A') => { c.add(box(.9, 2.0, .08, std('#E8E2D2'), x, 1.0, z)); c.add(box(.75, 1.85, .1, std('#8E6242'), x, .95, z + .01)); const t = cut(labelT(txt, { bg: col, fg: '#fff', size: 64, w: 600, h: 70 + 80 * txt.length }), .95, .95 * (70 + 80 * txt.length) / 600); t.position.set(x, 2.35, z + .06); t.renderOrder = 5; c.add(t); return t; };
const agacha = (k, u) => k.pose({ lean: 22, head: -6, armL: [30, 40], armR: [30, 40], bob: -.12 + Math.abs(Math.sin(u * 9)) * .03, legL: [Math.sin(u * 9) * 18, 30], legR: [-Math.sin(u * 9) * 18, 30] });
const susurro = (k, u) => k.pose({ armL: [8, 6], armR: [80, 140], head: 6 });
const sorbe = (k, u) => k.pose({ armL: [12, 8], armR: [110 + Math.sin(u * 2) * 10, 130] });
const abraza = (k) => k.pose({ armL: [60, 100], armR: [60, 100], head: 6 });
const agarra = (k) => k.pose({ armL: [12, 8], armR: [70, 20], lean: -6 });
const tapa = (k, u) => k.pose({ armL: [8, 6], armR: [125, 150], bob: Math.abs(Math.sin(u * 14)) * .025 });
const gatea = (k, u) => k.pose({ lean: 45, head: -20, armL: [60 + Math.sin(u * 8) * 20, 10], armR: [60 - Math.sin(u * 8) * 20, 10], bob: -.45, legL: [40 + Math.sin(u * 8) * 15, 70], legR: [40 - Math.sin(u * 8) * 15, 70] });
const SENTA = (mk0, x, z, o = {}) => { const p = o.pose; return mk0({ x, z, y: SBN, ...o, pose: (k, u) => { sitP(k); if (p) p(k, u); } }); };
const MANANA = { exposure: 1.05, bloom: .3 };
const tiembla = (k, u, amp = 1) => k.pose({ armL: [14 + Math.sin(u * 40) * 4 * amp, 8], armR: [14 + Math.cos(u * 38) * 4 * amp, 8], legL: [Math.sin(u * 45) * 5 * amp, 0], legR: [Math.cos(u * 43) * 5 * amp, 0] });
const frota = (k, u) => k.pose({ armL: [12, 8], armR: [150 + Math.sin(u * 12) * 8, 125] });
const risa = (k, u) => k.pose({ armL: [40, 60], armR: [40, 60], bob: Math.abs(Math.sin(u * 12)) * .04, head: Math.sin(u * 12) * 5 });

// ===================== AYUDAS: CAMBIO DE CUERPO =====================
const MANA = { exposure: 1.05, bloom: .32 };
const TARDEB = { exposure: 1.0, bloom: .4, vig: .55 };
const ROJO = (c, A, i) => { const g = glowSprite('#FF4A5A', .55, 0); c.add(g); const v = new THREE.Vector3(); return (k) => { A[i].head.getWorldPosition(v); g.position.set(v.x, v.y - .1, v.z + .12); g.material.opacity = k * .35; }; };
const HSEQ = (c, a, items) => { const M = items.map(([l, , p, w = 1.6, , sz = 60]) => hab(c, l, w, p, sz)); const T = items.map(([, t]) => (typeof t === 'number' ? t : R0(a, t))); return (u, cam) => M.forEach((m, i) => pop(m, u, T[i], items[i][4] ?? (i + 1 < T.length ? T[i + 1] - .1 : 1e9), cam)); };
const gafasVR = (k) => { const g = new THREE.Group(); g.add(box(.56, .22, .26, std('#22242C', { metalness: .3 }), 0, 0, 0, false)); const l = lightPanel(.44, .1, '#7FD0FF', .9); l.position.z = .135; g.add(l); g.position.set(0, .05, .22); k.head.add(g); return g; };
const camaraM = (k) => { const g = new THREE.Group(); g.add(box(.3, .2, .22, std('#2A2A34'), 0, 0, 0, false)); const o = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .1, 16), std('#111')); o.rotation.x = Math.PI / 2; o.position.z = .15; g.add(o); const r = glowSprite('#FF4A5A', .12, .9); r.position.set(.1, .07, .12); g.add(r); g.position.set(0, .42, 0); k.head.add(g); return g; };
const calcetin = (c, x, z, r = 0, col = '#F4F0E4') => { const g = new THREE.Group(); g.add(box(.12, .05, .34, std(col), 0, .03, 0)); const p = box(.12, .05, .14, std(col), .05, .03, .2); g.add(p); g.add(box(.13, .052, .06, std('#E8667F'), 0, .03, -.15)); g.position.set(x, 0, z); g.rotation.y = r; c.add(g); return g; };
const peste = (c, n = 8) => { const B = []; for (let i = 0; i < n; i++) { const g = glowSprite('#9BD04A', .35, 0); c.add(g); B.push(g); } return (u, P, on = 1) => B.forEach((g, i) => { const p = P[i % P.length]; const f = (u * .5 + i / n) % 1; g.position.set(p[0] + Math.sin(u * 2 + i) * .12, .1 + f * 1.3, p[1]); g.material.opacity = on * .45 * Math.sin(f * Math.PI); }); };
const CALC = [[-.9, .6, .3], [.8, .5, -1.2], [-.3, .9, 1.9], [1.1, .9, .3], [-1.3, .3, -.9]];
const calcetines = (c) => { CALC.forEach(([x, z, r], i) => calcetin(c, x, z, r, i % 2 ? '#D8D2C4' : '#F4F0E4')); return peste(c, 12); };
const manosArriba = (k, u) => k.pose({ armL: [95 + Math.sin(u * 3) * 6, 25], armR: [95 + Math.sin(u * 3 + 1) * 6, 25] });
const cabeza = (k, u) => k.pose({ armL: [165, 20], armR: [165, 20], head: Math.sin(u * 5) * 6 });
const brazoAmiga = (k) => k.pose({ armL: [12, 8], armR: [80, -40] });
const brazos = (k, u) => k.pose({ armL: [120 + Math.sin(u * 9) * 40, 60], armR: [120 + Math.cos(u * 9) * 40, 60], bob: Math.abs(Math.sin(u * 9)) * .03 });
const come = (k, u) => k.pose({ armL: [12, 8], armR: [120 + Math.sin(u * 10) * 12, 120], bob: Math.abs(Math.sin(u * 10)) * .015 });
const pulgares = (k) => k.pose({ armL: [150, 30], armR: [150, 30] });
const escribe = (k, u) => k.pose({ armL: [70, 40], armR: [70 + Math.sin(u * 14) * 6, 40] });
const recta = (k) => k.pose({ armL: [8, 4], armR: [8, 4], lean: 0 });
// personajes
const SARA = (o = {}) => AMI({ hair: 'long', hairc: '#2A1A12', lash: true, ...o });
const MAMA = (o = {}) => MUJ(0, { ...o });
const MAMAY = (o = {}) => MUJ(2, { ...o });
const HERM = (o = {}) => H({ outfit: 'azul', glow: 0, s: .72, ...o });
const PROFE = (o = {}) => RAMI(o);
const BIO = (o = {}) => TUTORA(o);
const MANIQ = (o = {}) => H({ outfit: 'jaleco', glow: 0, tint: '#D9DAE2', eyes: [[0, 'flat']], pose: (k) => k.pose({ armL: [10, 4], armR: [10, 4] }), ...o });
const VOLU = (o = {}) => H({ outfit: 'verde', glow: 0, ...o });
// escenarios
const CE = (o = {}) => ({ amb: 'cuartoElla', fov: 32, look: MANA, ...o });
const CY = (o = {}) => ({ amb: 'cuartoYo', fov: 32, look: MANA, ...o });
const COCINA = (c) => { c.add(box(3.6, .9, .7, std('#E8E2D4'), 0, .45, -2.4)); c.add(box(3.6, .06, .74, std('#8E6242'), 0, .92, -2.4)); for (let i = 0; i < 3; i++) c.add(box(1.1, .7, .4, std('#C9925A'), -1.2 + i * 1.2, 2.2, -2.55)); const t = box(.4, .25, .22, std('#C9CDD2', { metalness: .6 }), .9, 1.07, -2.4); c.add(t); mesa(c, 0, -.3, .75, 2.0, .9, '#D8B48A'); return t; };
const COC = (o = {}) => ({ amb: 'sala', ambo: { wall: '#C98A5A' }, fov: 32, look: MANA, ...o });
const CALLE = (o = {}) => ({ amb: 'esquina', fov: 30, look: MANA, ...o });
const CLASE = (o = {}) => ({ amb: 'aula', fov: 32, ...o });
const REC = (o = {}) => ({ amb: 'parque', fov: 30, ...o });
const BIB = (o = {}) => ({ amb: 'biblio', fov: 32, ...o });
const LABC = (o = {}) => ({ amb: 'lab', fov: 32, look: { exposure: 1.08 }, ...o });
// objetos
const tostadaT = (k) => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#C98A3A'; x.beginPath(); x.roundRect(28, 40, 200, 180, 40); x.fill(); x.fillStyle = '#F2D08A'; x.beginPath(); x.roundRect(44, 58, 168, 146, 30); x.fill(); if (k > 0) { x.fillStyle = '#FFF1B0'; x.beginPath(); x.roundRect(56, 70, 144, 120, 24); x.fill(); } if (k > 1) { x.fillStyle = '#B02A4A'; x.beginPath(); x.ellipse(128, 130, 60, 44, 0, 0, 7); x.fill(); } if (k > 2) { x.strokeStyle = '#E2231A'; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(70, 100); x.bezierCurveTo(110, 160, 150, 70, 190, 150); x.stroke(); } });
const tostadas = (c, w, pos) => [0, 1, 2, 3].map((k) => { const m = cut(tostadaT(k), w, w); m.position.set(...pos); m.renderOrder = 5 + k * .01; m.position.z += k * .002; c.add(m); return m; });
const ketchup = () => { const g = new THREE.Group(); g.add(box(.12, .3, .12, std('#E2231A'), 0, .15, 0)); g.add(box(.06, .08, .06, std('#FBF7EC'), 0, .34, 0)); return g; };
const retratoT = (flip) => canvasTex(400, 500, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 400, 500); x.save(); if (flip) { x.translate(400, 0); x.scale(-1, 1); } x.fillStyle = '#9FC4E0'; x.fillRect(20, 20, 360, 400); x.fillStyle = '#4A2A1A'; x.beginPath(); x.ellipse(200, 210, 130, 150, 0, 0, 7); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(200, 200, 95, 0, 7); x.fill(); x.fillStyle = '#4A2A1A'; x.beginPath(); x.moveTo(110, 150); x.quadraticCurveTo(170, 60, 290, 120); x.quadraticCurveTo(220, 110, 110, 150); x.fill(); x.fillStyle = '#F4F0E4'; x.beginPath(); x.ellipse(165, 205, 16, 22, 0, 0, 7); x.ellipse(235, 205, 16, 22, 0, 0, 7); x.fill(); x.strokeStyle = '#F2C14E'; x.lineWidth = 7; x.beginPath(); x.arc(102, 250, 14, 0, 7); x.stroke(); x.fillStyle = '#F2C14E'; x.fillRect(120, 300, 160, 120); x.restore(); });
const retrato = (c, w, pos, flip) => { const m = cut(retratoT(flip), w, w * 1.25); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
const checkT = (ok = true) => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = ok ? '#3F8A52' : '#C9361F'; x.beginPath(); x.arc(128, 128, 110, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 26; x.lineCap = 'round'; x.beginPath(); if (ok) { x.moveTo(70, 132); x.lineTo(112, 174); x.lineTo(188, 90); } else { x.moveTo(84, 84); x.lineTo(172, 172); x.moveTo(172, 84); x.lineTo(84, 172); } x.stroke(); });
const check = (c, s, pos, ok = true) => { const m = cut(checkT(ok), s, s); m.position.set(...pos); m.renderOrder = 7; c.add(m); return m; };
const ranaT = () => canvasTex(512, 360, (x) => { x.clearRect(0, 0, 512, 360); x.fillStyle = '#5FB04A'; x.beginPath(); x.ellipse(256, 230, 150, 100, 0, 0, 7); x.fill(); for (const s of [-1, 1]) { x.beginPath(); x.arc(256 + s * 70, 120, 48, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(256 + s * 70, 115, 30, 0, 7); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(256 + s * 70, 118, 15, 0, 7); x.fill(); x.fillStyle = '#5FB04A'; } x.strokeStyle = '#2A5A22'; x.lineWidth = 8; x.beginPath(); x.arc(256, 240, 60, .2, Math.PI - .2); x.stroke(); });
const rana = (c, w, pos) => { const m = cut(ranaT(), w, w * 360 / 512); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
const cantanteT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#FBF7EC'; x.beginPath(); x.arc(128, 128, 100, 0, 7); x.fill(); x.fillStyle = '#C98A3A'; x.beginPath(); x.ellipse(128, 70, 90, 45, 0, 0, 7); x.fill(); x.fillStyle = '#2A2A34'; x.beginPath(); x.arc(128, 135, 62, 0, 7); x.fill(); x.fillStyle = '#F4F0E4'; x.beginPath(); x.arc(108, 130, 10, 0, 7); x.arc(148, 130, 10, 0, 7); x.fill(); x.fillStyle = '#E8667F'; x.font = '900 46px Inter'; x.textAlign = 'center'; x.fillText('♥', 128, 230); });
const camisetaCara = (k) => { const m = cut(cantanteT(), .36, .36); m.position.set(0, .98, .09); m.renderOrder = 6; k.root.add(m); return m; };
const cuchillo = () => { const g = new THREE.Group(); g.add(box(.42, .08, .015, std('#D8DCE2', { metalness: .9, roughness: .2 }), .21, 0, 0, false)); g.add(box(.18, .07, .05, std('#3A2418'), -.09, 0, 0, false)); return g; };
const palito = (c) => { const m = box(.7, .02, .02, std('#C9A070'), 0, 0, 0, false); c.add(m); return m; };
const chispa = (c) => { const g = glowSprite('#FFF2C0', 2.5, 0); c.add(g); return g; };
const corazonVivo = (c) => { const h = corazon(c, .28, '#E8447A'); return (u, p, on = 1) => { h.position.set(p[0], p[1], p[2]); const s = latido(u, 140); h.scale.setScalar(on > .01 ? s : .001); h.visible = on > .01; }; };
const piedra = (k, on) => k.tint(on ? '#A8A8B0' : '#FFF0DC');
const sobreHead = (k, dy = .55) => { const v = new THREE.Vector3(); k.head.getWorldPosition(v); v.y += dy; return [v.x, v.y, v.z]; };
const ALUMNOS = [[-1.6, 1.2], [0, 1.2], [1.6, 1.2], [-1.6, -.2], [1.6, -.2]];
const alumnos = (look, eyes) => ALUMNOS.map(([x, z], i) => SENTA((o) => (i % 2 ? MUJ(i + 1, o) : H({ outfit: ['laranja', 'azul', 'hero'][i % 3], glow: 0, ...o })), x, z, { eyes: eyes ? eyes(i) : [[0, look || 'look']] }));

// ===================== SECRETO: piezas propias =====================
const NOCHEY = { exposure: .92, bloom: .45, vig: .6 };
const nubeT = () => canvasTex(512, 340, (x) => { x.clearRect(0, 0, 512, 340); x.fillStyle = '#A07AE8'; for (const [cx, cy, r] of [[150, 200, 90], [250, 150, 115], [360, 195, 95], [255, 230, 95]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } x.fillStyle = '#C8B0F6'; x.beginPath(); x.arc(220, 120, 40, 0, 7); x.fill(); x.fillStyle = '#2A1A4A'; x.beginPath(); x.arc(215, 205, 12, 0, 7); x.arc(295, 205, 12, 0, 7); x.fill(); x.strokeStyle = '#2A1A4A'; x.lineWidth = 8; x.beginPath(); x.arc(255, 225, 26, .3, 2.84); x.stroke(); });
const nubeL = (c, w, pos) => { const m = cut(nubeT(), w, w * 340 / 512); m.position.set(...pos); m.renderOrder = 5; m.castShadow = false; c.add(m); return m; };
const movilNube = (extra = []) => { const g = movil(['', '', '', '', 'NUBE LILA', '200 MIL', 'SEGUIDORES', ...extra], { hora: '10:42', bg: '#1A1230' }); const n = cut(nubeT(), .4, .27); n.position.set(0, .2, .04); n.castShadow = false; g.add(n); return g; };
const SSHH = (k) => k.pose({ armL: [8, 6], armR: [140, 165], head: 4 });
const guitarra = () => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .08, 24), std('#C98A4A', { roughness: .5 })); b.rotation.x = Math.PI / 2; b.scale.set(1, 1, 1.25); g.add(b); const b2 = b.clone(); b2.scale.set(.75, 1, .9); b2.position.y = .26; g.add(b2); const h = new THREE.Mesh(new THREE.CircleGeometry(.07, 18), std('#2A1A10')); h.position.set(0, .08, .042); g.add(h); g.add(box(.06, .62, .04, std('#5A3A22'), 0, .66, .01, false)); g.add(box(.09, .12, .04, std('#3A2416'), 0, 1.02, .01, false)); const st = cut(nubeT(), .14, .095); st.position.set(.1, -.08, .045); st.castShadow = false; g.add(st); g.rotation.z = -1.1; return g; };
const enGuitarra = (g, k, dx = 0, dy = 0) => { const v = new THREE.Vector3(); k.torso.getWorldPosition(v); g.position.set(v.x + .05 + dx, v.y - .25 + dy, v.z + .2); };
const toca = (k, u) => k.pose({ armL: [60, 80], armR: [40 + Math.sin(u * 12) * 8, 70] });
const libretaT = (lines, o = {}) => canvasTex(700, 520, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 700, 520); x.strokeStyle = '#B8CCE8'; x.lineWidth = 3; for (let y = 80; y < 520; y += 62) { x.beginPath(); x.moveTo(30, y); x.lineTo(670, y); x.stroke(); } x.fillStyle = '#E8667F'; x.fillRect(70, 0, 4, 520); x.font = `700 ${o.size || 50}px Caveat`; x.textAlign = 'left';
  lines.forEach(([t, tach], i) => { const y = 70 + i * 62; x.fillStyle = tach ? '#6A6A7A' : '#2A3A8A'; x.fillText(t, 92, y); if (tach) { const w = x.measureText(t).width; x.strokeStyle = '#2A2A34'; x.lineWidth = 6; x.beginPath(); x.moveTo(88, y - 14); x.lineTo(96 + w, y - 18); x.stroke(); x.beginPath(); x.moveTo(88, y - 22); x.lineTo(96 + w, y - 8); x.stroke(); } }); });
const libreta = (c, lines, w, pos, o) => { const t = libretaT(lines, o); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 520 / 700), new THREE.MeshStandardMaterial({ map: t, roughness: .9, emissive: '#FFFFFF', emissiveMap: t, emissiveIntensity: .55 })); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
const TACH = [['Te miro y no digo', 1], ['Lo que no digo, lo escribo', 0], ['Si supieras que tú', 1], ['Cada vez que te veo', 0], ['me quedo sin voz', 1], ['...', 0]];
const camaX = (c, x, z, col = '#4A86C7') => { c.add(box(2.7, .45, 1.3, std('#6B4A33'), x, .25, z)); c.add(box(2.6, .25, 1.2, std('#F3EEE4'), x, .6, z)); c.add(box(1.7, .16, 1.24, std(col, { roughness: .9 }), x + .45, .78, z)); c.add(box(.5, .18, .8, std('#FFFFFF'), x - 1.0, .8, z)); };
const DUERMOYO = (o = {}) => DORM(YO, { x: .05, z: -1.0, y: 1.12, ...o });
const ondaVoz = (c, n = 7, col = '#C8B0F6') => { const B = []; for (let i = 0; i < n; i++) { const m = box(.06, .3, .02, std(col, { emissive: col, emissiveIntensity: .8 }), 0, 0, 0, false); c.add(m); B.push(m); } return (u, p, on = 1) => B.forEach((m, i) => { m.visible = on > .01; m.position.set(p[0] + (i - n / 2) * .1, p[1], p[2]); m.scale.y = Math.max(.05, on * (.4 + Math.abs(Math.sin(u * 8 + i * 1.3)) * 1.2)); }); };
const notasM = (c, n = 6) => notas(c, n);
const gradas = (c, z0 = 2.6) => { for (let r = 0; r < 3; r++) { const b = box(12, .45, .8, std('#8E6242'), 0, .22 + r * .45, z0 + r * .8); b.receiveShadow = true; c.add(b); } };
const PUBLICO = (z0 = 2.6, n = 7, eyes = [[0, 'look']], pose) => { const A = []; for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) { const x = -3.6 + i * 1.2 + (r % 2) * .55; const mk0 = (o) => ((i + r) % 2 ? MUJ((i + r) % 4, o) : H({ outfit: ['laranja', 'azul', 'hero', 'verde'][(i + r * 2) % 4], glow: 0, ...o })); A.push(SENTA(mk0, x, z0 + r * .8 - .05, { y: .45 + r * .45 + SBN + .05, eyes, s: .9, pose })); } return A; };
const relojPared = (c, pos, h = 10.7) => { const k = clock(.6, h); k.position.set(...pos); c.add(k); return k; };
const MUSICA = (c) => { const p = new THREE.Group(); p.add(box(1.5, 1.0, .6, std('#2A1A14', { roughness: .4 }), 0, .5, 0)); p.add(box(1.5, .06, .3, std('#F4F0E4'), 0, .9, .38)); p.add(box(1.5, .5, .1, std('#2A1A14'), 0, 1.25, -.25)); p.position.set(-2.2, 0, -2.6); c.add(p);
  for (let i = 0; i < 5; i++) silla(c, 2.0 + (i % 2) * .1, -2.6 + .05 * i, 0, '#6A7080').position.y = i * .12; const pt = canvasTex(1024, 420, (x) => { x.fillStyle = '#2F5A48'; x.fillRect(0, 0, 1024, 420); x.strokeStyle = '#F4F0E4'; x.lineWidth = 4; for (let s = 0; s < 2; s++) for (let i = 0; i < 5; i++) { const y = 90 + s * 180 + i * 18; x.beginPath(); x.moveTo(40, y); x.lineTo(984, y); x.stroke(); } x.fillStyle = '#F4F0E4'; x.font = '700 120px Caveat'; x.fillText('♪ ♫ ♪', 300, 150); x.fillText('♫ ♪ ♫', 520, 330); }); const pz = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.8), new THREE.MeshStandardMaterial({ map: pt, roughness: .9 })); pz.position.set(0, 2.3, -3.37); c.add(pz); const pos = cartel(['AULA DE MÚSICA'], 1.5, { bg: '#6A3AB8', fg: '#fff' }); pos.position.set(0, 3.55, -3.38); c.add(pos); };
const ESCENARIO = { amb: 'concierto', fov: 32 };
const ST = .6; // altura del escenario
const cajaE = (c, x, z) => { const b = box(.6, .45, .5, std('#6A5A44'), x, .225 + ST, z); c.add(b); return b; };
const candadoT = (col = '#6A3AB8') => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = col; x.beginPath(); x.roundRect(8, 8, 240, 240, 40); x.fill(); x.strokeStyle = '#F4F0E4'; x.lineWidth = 22; x.beginPath(); x.arc(128, 104, 46, Math.PI, 0); x.lineTo(174, 130); x.moveTo(82, 104); x.lineTo(82, 130); x.stroke(); x.fillStyle = '#F2C14E'; x.beginPath(); x.roundRect(58, 120, 140, 100, 16); x.fill(); x.fillStyle = '#2A2A34'; x.beginPath(); x.arc(128, 160, 14, 0, 7); x.fill(); x.fillRect(122, 162, 12, 32); });
const CAND = {}; const candado = (c, w, pos, col = '#6A3AB8') => { const t = CAND[col] || (CAND[col] = candadoT(col)); const m = cut(t, w, w); m.position.set(...pos); m.renderOrder = 6; m.castShadow = false; c.add(m); return m; };
const ojoT = () => canvasTex(256, 160, (x) => { x.clearRect(0, 0, 256, 160); x.fillStyle = '#FBF7EC'; x.beginPath(); x.ellipse(128, 80, 118, 70, 0, 0, 7); x.fill(); x.fillStyle = '#2A2A34'; x.beginPath(); x.arc(128, 80, 40, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(140, 68, 12, 0, 7); x.fill(); });
const ojoM = (c, w, pos) => { const m = cut(ojoT(), w, w * 160 / 256); m.position.set(...pos); m.renderOrder = 6; m.castShadow = false; c.add(m); return m; };

const escribeS = (k, u) => k.pose({ armL: [22, 20], armR: [28 + Math.sin(u * 14) * 5, 30], head: 4 });
const SIG = { w: 240, h: 200, size: 150 };
const ojos = (c, pos) => { const a = ojoM(c, .2, [pos[0] - .12, pos[1], pos[2]]), b = ojoM(c, .2, [pos[0] + .12, pos[1], pos[2]]); return [a, b]; };

// ===================== ISLA: piezas propias =====================
const LK = { amanecer: { exposure: 1.02, bloom: .38, vig: .5 }, dia: { exposure: 1.0, bloom: .32, vig: .45 }, tarde: { exposure: 1.0, bloom: .45, vig: .55 }, tormenta: { exposure: .95, bloom: .35, vig: .65 }, noche: { exposure: 1.05, bloom: .55, vig: .62 } };
const CM = { W: [[0, 1.8, 8.5], [0, 1.25, 0], [0, 1.7, 7.6], [0, 1.2, 0]], M: [[0, 1.4, 5], [0, 1.1, 0], [0, 1.4, 4.5], [0, 1.1, 0]], C: [[0, 1.45, 3.3], [0, 1.25, 0], [0, 1.45, 2.9], [0, 1.28, 0]] };
const CUx = (x, y = 1.3, dd = 2.5) => [[x, y + .1, dd], [x, y, 0], [x, y + .1, dd - .35], [x, y, 0]];
const PAN = (x0, x1, y = 1.4, dd = 4.8, ty = 1.1) => [[x0, y, dd], [x0 * .25, ty, 0], [x1, y, dd - .3], [x1 * .25, ty, 0]];
const modeOf = (o) => (o.ambo && o.ambo.mode) || (o.amb === 'barco' && o.ambo && o.ambo.storm ? 'tormenta' : o.ambo && o.ambo.night ? 'noche' : 'dia');
// SEQ con fin opcional: el 6º elemento puede ser 1 (se queda) o un tiempo de salida
const SEQX = (c, a, items, pos, w = 2.2) => { const st = { y: lab, w: lw, p: lp, r: (c2, l, w2, p) => lab(c2, l, w2, p, RED), b: (c2, l, w2, p) => lab(c2, l, w2, p, BLUE) }; const L = items.map(([ln, , s = 'y', p = pos, ww = w]) => st[s](c, ln, ww, p)); const T = items.map(([, t]) => (typeof t === 'number' ? t : R0(a, t))); return (u, cam) => L.forEach((m, i) => { const k = items[i][5]; const e = typeof k === 'number' && k !== 1 ? k : k || i + 1 >= T.length ? 99 : T[i + 1] - .15; pop(m, u, T[i], e, cam); }); };
// atenúa el blanco puro de rótulos y globos para que el bloom no los queme
const DIMW = (c) => c.traverse((m) => { if (m.isMesh && m.renderOrder >= 4 && m.material && m.material.isMeshBasicMaterial && m.material.map && !m.userData.noDim) m.material.color.set('#CFC9BE'); });
const sc = (o, a, d) => ({ amb: o.amb || 'playa', ambo: o.ambo || {}, fov: o.fov || 32, atores: o.A || [], look: { ...LK[modeOf(o)], ...(o.look || {}) }, lookFn: o.lookFn,
  extra: (c, s, A) => { const L = o.L ? SEQX(c, a, o.L, o.lp || [0, 2.25, 0], o.lw || 1.6) : null; const Hb = o.H ? HSEQ(c, a, o.H) : null; const P = o.P ? PSEQ(c, a, o.P) : null; const X = o.x ? o.x(c, A, s) : null; DIMW(c);
    return { update: (u, t, cam) => { if (o.shake) shake(cam, o.shake(u), u); if (L) L(u, cam); if (Hb) Hb(u, cam); if (P) P(u, cam); if (X) X(u, cam, t); } }; },
  c: o.cam || o.c || CM.M, k: o.k ?? 1, range: o.range, blur: o.blur });
const E = (i, f) => Q(i, (d, a) => sc(f(d, a), a, d));
const Et = (a, b, f) => Qt(a, b, (d, a0) => sc(f(d, a0), a0, d));
const ES = (i, words, fs) => Qs(i, words, fs.map((f) => (d, a) => sc(f(d, a), a, d)));
// personajes
const YI = (o = {}) => YO({ x: -.5, eyes: [[0, 'look']], ...o });
const EI = (o = {}) => ELLA({ x: .5, eyes: [[0, 'look']], ...o });
const EIS = (o = {}) => ELLA({ x: .5, outfit: 'laranja', eyes: [[0, 'look']], ...o }); // con la sudadera puesta
const CHICO = (i, o = {}) => H({ outfit: ['laranja', 'azul', 'verde', 'hero', 'terno', 'rosa'][i % 6], hair: ['afro', null, 'bob', null, 'afro', null][i % 6], hairc: '#1A1410', glow: 0, tint: '#E8D2B8', s: .9, ...o });
// poses
const cruzaB = (k) => k.pose({ armL: [22, 42], armR: [22, 42], head: -4 });
const encogeB = (k) => k.pose({ armL: [38, 55], armR: [38, 55], head: 7 });
const golpea = (k, u) => k.pose({ armL: [12, 8], armR: [70 + Math.abs(Math.sin(u * 7)) * 70, 40], lean: Math.sin(u * 7) * 3 });
const bebeP = (k, u) => k.pose({ armL: [125, 150], armR: [125, 150], head: -8 + Math.sin(u * 2) * 2 });
const grita = (k, u) => k.pose({ armL: [12, 8], armR: [135, 155], bob: Math.abs(Math.sin(u * 10)) * .02 });
const otea = (k, u) => k.pose({ armL: [12, 8], armR: [150, 150], head: Math.sin(u * 1.5) * 10 });
const frotaP = (k, u) => { const s = Math.sin(u * 16); k.pose({ armL: [58 + s * 14, 75], armR: [58 - s * 14, 75], bob: Math.abs(s) * .01 }); };
const sopla = (k, u) => k.pose({ armL: [12, 8], armR: [100, 120], head: Math.sin(u * 8) * 4 });
const agita = (k, u) => k.pose({ armL: [12, 8], armR: [80 + Math.sin(u * 18) * 25, 60] });
const tumbaY = (y = .14) => (k) => { k.pose({ armL: [10, 6], armR: [10, 6] }); deitar(k); k.root.position.y = y; };
const sentadoArena = (k, u, p) => { k.pose({ armL: [20, 20], armR: [20, 20] }); hideLegs(k); if (p) p(k, u); };
const SA = (mk0, x, z, o = {}) => { const p = o.pose; return mk0({ x, z, y: -.55, ...o, pose: (k, u) => { sitP(k); if (p) p(k, u); } }); };
const apoyaB = (k) => k.pose({ armL: [12, 8], armR: [12, 8], lean: -14, head: -10 });
const camina = (x0, x1, z0 = 0, z1 = z0, t0 = 0, t1 = 3) => ({ move: (u) => [lerp(x0, x1, smooth(t0, t1, u)), 0, lerp(z0, z1, smooth(t0, t1, u))], pose: (k, u) => (u > t0 && u < t1 ? k.walk(u * 1.4) : k.pose()) });
// textos
const capT = (c, n, tit, z = 3.2, y = 1.7) => { const a = lab(c, ['CAPÍTULO ' + n], 1.3, [0, y + .45, z], { bg: '#2A2A34', fg: '#F2C14E' }); const b = lp(c, [tit], Math.max(2.2, tit.length * .11), [0, y, z], { size: 76 }); return (u, cam) => { pop(a, u, .05, 1e9, cam); pop(b, u, .35, 1e9, cam); }; };
const CAP = (i, n, tit, amb, ambo = {}, cam, x2) => E(i, () => ({ amb, ambo, cam: cam || [[-1.4, 2.0, 9.5], [0, 1.6, 3.4], [1.4, 1.9, 8.8], [0, 1.6, 3.4]], blur: 10, look: { vig: .72 },
  x: (c, A, s) => { const C = capT(c, n, tit, 3.4); const X = x2 ? x2(c) : null; return (u, cam, t) => { C(u, cam); if (X) X(u, cam); }; } }));
const big = (c, lines, w, pos, st = 'y') => ({ y: lab, w: lw, p: lp, r: (c2, l, w2, p) => lab(c2, l, w2, p, RED), b: (c2, l, w2, p) => lab(c2, l, w2, p, BLUE) })[st](c, lines, w, pos);
// gaviotas
const gaviT = () => canvasTex(256, 128, (x) => { x.clearRect(0, 0, 256, 128); x.strokeStyle = '#2A2A34'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(20, 50); x.quadraticCurveTo(70, 20, 128, 70); x.quadraticCurveTo(186, 20, 236, 50); x.stroke(); });
const gaviotas = (c, n = 5, y = 5, z = -8) => { const t = gaviT(); const G = []; for (let i = 0; i < n; i++) { const m = cut(t, .7, .35); m.castShadow = false; c.add(m); G.push(m); } return (u, cam) => G.forEach((m, i) => { m.position.set(-8 + ((u * (.8 + i * .15) + i * 3.1) % 16), y + Math.sin(u * 2 + i) * .4 + (i % 3) * .6, z - (i % 4) * 2); m.scale.y = .6 + Math.abs(Math.sin(u * 6 + i)) * .6; pointer(m, cam); }); };
// ola gigante
const olaT = () => canvasTex(1024, 512, (x) => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#E8F4F8'); g.addColorStop(.15, '#5AA8C0'); g.addColorStop(1, '#0A2A40'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 512); x.lineTo(0, 120); for (let i = 0; i <= 1024; i += 32) x.lineTo(i, 80 + Math.sin(i * .02) * 40 + Math.sin(i * .07) * 14); x.lineTo(1024, 512); x.fill(); x.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 70; i++) { x.beginPath(); x.ellipse((i * 97) % 1024, 70 + (i % 5) * 18, 30, 10, 0, 0, 7); x.fill(); } });
const ola = (c, z = -6) => { const m = cut(olaT(), 30, 15); m.position.set(0, -8, z); m.renderOrder = 2; c.add(m); return (k) => { m.position.y = -8 + k * 12; m.position.z = z + k * 4; }; };
// barca de los chicos de Tonga y pesquero de Warner
const barca = (vela = true) => { const g = new THREE.Group(); const w = std('#8A5A34', { roughness: .8 }); g.add(box(1.6, .35, 4.6, w, 0, .18, 0)); g.add(box(1.7, .1, 4.7, std('#5A3A22'), 0, .38, 0)); g.add(box(.08, 3.2, .08, std('#6A4A2E'), 0, 1.9, .3)); if (vela) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.4), std('#F2EAD8', { side: THREE.DoubleSide })); v.position.set(.05, 2.1, .3); v.rotation.y = Math.PI / 2; g.add(v); g.vela = v; } g.traverse((o) => (o.castShadow = true)); return g; };
const pesquero = () => { const g = new THREE.Group(); g.add(box(3, 1.4, 10, std('#E8E4DA', { roughness: .5 }), 0, .7, 0)); g.add(box(3.05, .3, 10.05, std('#2E5A8A'), 0, .2, 0)); g.add(box(2.2, 1.8, 2.6, std('#F4F0E8'), 0, 2.3, -1.5)); for (let i = 0; i < 3; i++) g.add(box(.5, .4, .03, std('#3A5A7A', { metalness: .5, roughness: .1 }), -.7 + i * .7, 2.6, -.18)); g.add(box(.1, 5, .1, std('#C8CCD4'), 0, 4, -2.5)); const n = cut(canvasTex(600, 120, (x) => { x.fillStyle = '#E8E4DA'; x.fillRect(0, 0, 600, 120); x.fillStyle = '#2E5A8A'; x.font = '900 70px Fraunces'; x.textAlign = 'center'; x.fillText('JUST DAVID', 300, 88); }), 2.2, .44); n.position.set(1.53, 1.0, 1.5); n.rotation.y = Math.PI / 2; g.add(n); return g; };
// objetos de la mochila / bolsillos
const llaves = () => { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(.06, .012, 6, 18), std('#C8CCD4', { metalness: .8, roughness: .3 })); g.add(r); for (let i = 0; i < 2; i++) { const k = box(.03, .14, .008, std(['#D8B44A', '#C8CCD4'][i], { metalness: .8, roughness: .3 }), -.03 + i * .06, -.12, 0); k.rotation.z = (i - .5) * .5; g.add(k); } return g; };
const chicle = () => box(.12, .03, .07, std('#E8667F'), 0, 0, 0);
const gafas = () => { const g = new THREE.Group(); for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.CircleGeometry(.07, 18), std('#1A1A24', { roughness: .1, metalness: .4 })); l.position.x = s * .09; g.add(l); } g.add(box(.06, .015, .01, std('#1A1A24'), 0, .02, 0)); return g; };
const bolsaPatT = () => canvasTex(256, 360, (x) => { x.fillStyle = '#E8462A'; x.beginPath(); x.roundRect(10, 10, 236, 340, 24); x.fill(); x.fillStyle = '#F2C14E'; x.beginPath(); x.arc(128, 150, 70, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = '900 50px Inter'; x.textAlign = 'center'; x.fillText('PATATAS', 128, 290); });
const bolsaPat = (w = .32) => { const m = cut(bolsaPatT(), w, w * 360 / 256); m.renderOrder = 4; return m; };
const sudaderaM = (w = .6) => { const m = cut(canvasTex(300, 300, (x) => { x.clearRect(0, 0, 300, 300); x.fillStyle = '#F29A3A'; x.beginPath(); x.roundRect(70, 50, 160, 200, 20); x.fill(); x.fillRect(10, 60, 70, 150); x.fillRect(220, 60, 70, 150); x.fillStyle = '#D07A20'; x.beginPath(); x.arc(150, 55, 40, Math.PI, 0); x.fill(); x.fillRect(110, 170, 80, 40); }), w, w); m.renderOrder = 3; return m; };
const mantaT = () => canvasTex(512, 256, (x) => { x.clearRect(0, 0, 512, 256); x.fillStyle = '#F29A3A'; x.beginPath(); x.moveTo(20, 230); x.quadraticCurveTo(40, 30, 256, 20); x.quadraticCurveTo(472, 30, 492, 230); x.closePath(); x.fill(); x.strokeStyle = '#D07A20'; x.lineWidth = 8; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(120 + i * 90, 50); x.lineTo(110 + i * 95, 220); x.stroke(); } });
// cuaderno de ella: tapa con una letra
const tapaT = (letra = true) => canvasTex(500, 640, (x) => { x.fillStyle = '#E8667F'; x.beginPath(); x.roundRect(0, 0, 500, 640, 24); x.fill(); x.fillStyle = '#C8465F'; x.fillRect(0, 0, 40, 640); x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(90, 70, 340, 130, 14); x.fill(); x.fillStyle = '#2A2A34'; x.font = '700 64px Caveat'; x.textAlign = 'center'; x.fillText('privado', 260, 152); x.font = '700 120px Caveat'; x.fillStyle = '#FBF7EC'; for (const [px, py] of [[140, 330], [380, 520]]) x.fillText('♥', px, py); if (letra) { x.fillStyle = '#FBF7EC'; x.font = '900 220px Caveat'; x.fillText('?', 260, 480); } });
const cuadernoT = (c, w, pos) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 640 / 500), new THREE.MeshStandardMaterial({ map: tapaT(), roughness: .8, emissive: '#FFFFFF', emissiveMap: tapaT(), emissiveIntensity: .35 })); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
const cuadernoS = () => { const g = new THREE.Group(); g.add(box(.24, .3, .03, std('#E8667F'), 0, 0, 0)); return g; };
// gráficos
const riñonT = () => canvasTex(900, 520, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 900, 520, 30); x.fill(); x.fillStyle = '#C8505A'; for (const s of [-1, 1]) { x.save(); x.translate(450 + s * 150, 250); x.scale(s, 1); x.beginPath(); x.ellipse(0, 0, 95, 150, 0, 0, 7); x.fill(); x.fillStyle = '#FBF7EC'; x.beginPath(); x.ellipse(-90, 0, 40, 55, 0, 0, 7); x.fill(); x.fillStyle = '#C8505A'; x.restore(); } x.fillStyle = '#2A2A34'; x.font = '900 44px Inter'; x.textAlign = 'center'; x.fillText('TUS RIÑONES', 450, 480); });
const cartelG = (c, tex, w, ar, pos) => { const m = cut(tex, w, w * ar); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
const flechaT = (col = '#2E6AD8', txt = '') => canvasTex(512, 200, (x) => { x.clearRect(0, 0, 512, 200); x.fillStyle = col; x.fillRect(20, 70, 380, 60); x.beginPath(); x.moveTo(400, 20); x.lineTo(500, 100); x.lineTo(400, 180); x.fill(); x.fillStyle = '#fff'; x.font = '900 44px Inter'; x.textAlign = 'center'; x.fillText(txt, 210, 116); });
const mosquitoT = () => canvasTex(512, 384, (x) => { x.clearRect(0, 0, 512, 384); x.fillStyle = 'rgba(200,220,255,.6)'; x.beginPath(); x.ellipse(200, 120, 120, 50, -.5, 0, 7); x.fill(); x.beginPath(); x.ellipse(320, 120, 120, 50, .5, 0, 7); x.fill(); x.fillStyle = '#3A3A44'; x.beginPath(); x.ellipse(256, 200, 40, 90, 0, 0, 7); x.fill(); x.beginPath(); x.arc(256, 100, 34, 0, 7); x.fill(); x.strokeStyle = '#3A3A44'; x.lineWidth = 8; x.beginPath(); x.moveTo(256, 120); x.lineTo(256, 20); x.stroke(); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(256, 180 + i * 30); x.lineTo(256 + s * 120, 240 + i * 40); x.lineTo(256 + s * 150, 340); x.stroke(); } x.fillStyle = '#E8462A'; x.beginPath(); x.arc(240, 92, 9, 0, 7); x.arc(272, 92, 9, 0, 7); x.fill(); });
const mosquito = (c, w = .8) => { const m = cut(mosquitoT(), w, w * .75); m.renderOrder = 5; m.castShadow = false; c.add(m); return m; };
const avionT = () => canvasTex(512, 256, (x) => { x.clearRect(0, 0, 512, 256); x.fillStyle = '#E8ECF0'; x.beginPath(); x.ellipse(256, 128, 220, 36, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(230, 120); x.lineTo(300, 20); x.lineTo(330, 20); x.lineTo(290, 130); x.fill(); x.beginPath(); x.moveTo(230, 136); x.lineTo(300, 236); x.lineTo(330, 236); x.lineTo(290, 126); x.fill(); x.beginPath(); x.moveTo(60, 120); x.lineTo(30, 60); x.lineTo(70, 60); x.lineTo(100, 120); x.fill(); x.fillStyle = '#2E6AD8'; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(160 + i * 28, 118, 7, 0, 7); x.fill(); } });
const ecgM = (c, w, pos) => { const m = cut(ecgT(), w, w * 420 / 900); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
const lucecita = (c, pos, s = .5) => { const g = glowSprite('#FFF2B0', s, 0); g.position.set(...pos); g.material.fog = false; c.add(g); const l = new THREE.PointLight('#FFE8A0', 0, 6, 1.6); l.position.set(...pos); c.add(l); return (k) => { g.material.opacity = k; l.intensity = k * 3; }; };
const movilI = (lines, o = {}) => movil(lines, { bg: '#141830', ...o });
const humo = (c, pos, on = 1) => { const S0 = []; for (let i = 0; i < 6; i++) { const g = glowSprite('#D8D6D2', .3, 0); c.add(g); S0.push(g); } return (u, k = 1) => S0.forEach((g, i) => { const f = (u * .7 + i / 6) % 1; g.position.set(pos[0] + Math.sin(i * 2 + u) * .08, pos[1] + f * .9, pos[2]); g.scale.setScalar(.15 + f * .5); g.material.opacity = k * Math.sin(f * Math.PI) * .6; }); };
const chispas = (c, pos, n = 14) => { const C0 = []; for (let i = 0; i < n; i++) { const g = glowSprite('#FFB040', .06, 0); c.add(g); C0.push(g); } return (u) => C0.forEach((g, i) => { const f = (u * .6 + i / n) % 1; g.position.set(pos[0] + Math.sin(i * 3.1) * .3 * f, pos[1] + f * 1.8, pos[2] + Math.cos(i * 2.3) * .2 * f); g.material.opacity = (1 - f) * .95; }); };
const icon = (c, txt, w, pos, col, size) => ICONO(c, txt, w, pos, col, size);
// tarjetas de la regla de los tres
const reglaT = (n, que, col) => canvasTex(420, 520, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 420, 520, 30); x.fill(); x.fillStyle = col; x.beginPath(); x.roundRect(0, 0, 420, 120, [30, 30, 0, 0]); x.fill(); x.fillStyle = '#fff'; x.font = '900 64px Inter'; x.textAlign = 'center'; x.fillText('3', 210, 92); x.fillStyle = '#2A2A34'; x.font = '900 60px Inter'; x.fillText(n, 210, 250); x.font = '800 44px Inter'; x.fillStyle = '#5A5A66'; x.fillText('SIN', 210, 330); x.fillStyle = col; x.font = '900 58px Inter'; x.fillText(que, 210, 420); });
const REGLA = [['MINUTOS', 'AIRE', '#5AA8E8'], ['HORAS', 'REFUGIO', '#8A6A44'], ['DÍAS', 'AGUA', '#2E6AD8'], ['SEMANAS', 'COMIDA', '#E8843E']];
const reglaCards = (c, y = 1.5, z = 0, w = .9) => REGLA.map(([n, q, col], i) => { const m = cut(reglaT(n, q, col), w, w * 520 / 420); m.position.set((i - 1.5) * (w + .15), y, z); m.renderOrder = 5; c.add(m); return m; });

// ===================== TENEMOS QUE HABLAR: helpers =====================
const NO = { amb: 'cuartoYo', ambo: { night: true }, look: { bloom: .3 } };
const NOE = { amb: 'cuartoElla', ambo: { night: true }, look: { bloom: .3 } };
const CP = [[0, 1.55, 4.6], [0, 1.42, .2], [0, 1.5, 4.2], [0, 1.42, .2]];
const BX = -1.7, BZ = -.3; // sitio en mi cama (sentado)
const CAMA = (o = {}) => SA(PIJ, BX, BZ, { y: .2, eyes: [[0, 'look']], ...o });
const CB = (dx = 0, dd = 4.0, ty = 1.45) => [[BX + .35 + dx, ty + .15, BZ + dd], [BX + dx, ty, BZ], [BX + .2 + dx, ty + .12, BZ + dd - .35], [BX + dx, ty, BZ]];
const PIE = (o = {}) => PIJ({ x: 0, z: .2, eyes: [[0, 'look']], ...o });
const conMov = (k) => k.pose({ armL: [12, 8], armR: [80, 70] });
const conMovS = (k) => { sitP(k); k.pose({ armL: [8, 6], armR: [80, 70] }); };
const teclea = (k, u) => k.pose({ armL: [70 + Math.sin(u * 16) * 5, 75], armR: [70 + Math.cos(u * 15) * 5, 75], head: 6 });
const tecleaS = (k, u) => { sitP(k); teclea(k, u); };
const panico = (k, u) => k.pose({ armL: [160 + Math.sin(u * 9) * 10, 40], armR: [160 + Math.cos(u * 9) * 10, 40], bob: Math.abs(Math.sin(u * 9)) * .02 });
const manosCara = (k) => k.pose({ armL: [140, 150], armR: [140, 150], head: 6 });
const piensaP = (k) => k.pose({ armL: [12, 8], armR: [140, 140], head: -6 });
const lanza = (t) => (k, u) => k.pose({ armL: [12, 8], armR: [u < t ? 60 : u < t + .3 ? 170 : 40, u < t ? 80 : 20], lean: u > t && u < t + .3 ? -6 : 0 });
// móvil en la mano (con brillo)
const movilM = (c, k, o = {}) => { const g = new THREE.Group(); g.add(box(.1, .18, .015, std('#1A1A24', { metalness: .4 }), 0, 0, 0, false)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.085, .16), new THREE.MeshBasicMaterial({ color: o.col || '#CFE2FF', toneMapped: false })); s.position.z = .009; g.add(s); c.add(g); const l = new THREE.PointLight('#9FC0FF', 1.6, 2.4, 1.6); c.add(l);
  return (u, vib = 0, on = 1) => { const p = hand(k); g.visible = on > .5; g.position.set(p.x + Math.sin(u * 70) * vib * .012, p.y + .07, p.z + .07); g.rotation.x = -.35; l.intensity = 1.6 * on; l.position.set(p.x, p.y + .2, p.z + .4); }; };
// móvil suelto (en la cama), vibra
const movilSuelto = (c, pos, ang = -Math.PI / 2) => { const g = new THREE.Group(); g.add(box(.12, .22, .02, std('#1A1A24', { metalness: .4 }), 0, 0, 0, false)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.1, .2), new THREE.MeshBasicMaterial({ color: '#CFE2FF', toneMapped: false })); s.position.z = .011; g.add(s); g.position.set(...pos); g.rotation.x = ang; c.add(g); const l = new THREE.PointLight('#9FC0FF', 0, 2.6, 1.6); l.position.set(pos[0], pos[1] + .35, pos[2]); c.add(l); return { g, s, l, set: (u, on, vib = 0) => { s.visible = on > .5; l.intensity = 2.2 * on; g.position.x = pos[0] + Math.sin(u * 80) * .015 * vib; g.rotation.z = Math.sin(u * 70) * .08 * vib; } }; };
// chat grande en primer plano (horizontal)
const CHATO = (msgs, base = {}, at, extra, o = {}) => ({ ...NO, A: [], cam: [[0, 1.86, 3.55], [0, 1.84, 1.0], [0, 1.86, 3.4], [0, 1.84, 1.0]], look: { vig: .7, bloom: .22 }, ...o, L: o.L ? o.L.map((it) => { const c2 = it.slice(); if ((c2[4] || 0) > .8) c2[4] = .8; return c2; }) : undefined,
  x: (c) => { const m = chat(c, [0, 1.6, 1.0], .6, msgs, { hora: '23:47', name: 'MI CRUSH ♥', ...base }); const g = glowSprite('#9AC8FF', 2.0, .22); g.position.set(0, 1.6, .9); c.add(g); const X = extra ? extra(c) : null; return (u, cam) => { m.userData.upd(u, at ? at(u) : {}); m.position.y = 1.6 + Math.sin(u * 2) * .01; if (X) X(u, cam); }; } });
const CL = [-.8, 2.15, 1.0], CR = [.8, 2.15, 1.0], CL2 = [-.8, 1.8, 1.0], CR2 = [.8, 1.8, 1.0];
const HAB = 'Tenemos que hablar.';
// reloj digital
const hora = (c, t, w, pos, o = {}) => lab(c, [t], w, pos, { bg: '#10131F', fg: '#7FD0FF', size: 90, ...o });
// osos y otros dibujos
const osoT = () => canvasTex(512, 512, (x) => { x.clearRect(0, 0, 512, 512); x.fillStyle = '#6A4224'; x.beginPath(); x.ellipse(256, 340, 170, 150, 0, 0, 7); x.fill(); x.beginPath(); x.arc(256, 160, 110, 0, 7); x.fill(); for (const s of [-1, 1]) { x.beginPath(); x.arc(256 + s * 85, 70, 40, 0, 7); x.fill(); x.fillStyle = '#C89A6A'; x.beginPath(); x.arc(256 + s * 85, 70, 20, 0, 7); x.fill(); x.fillStyle = '#6A4224'; }
  x.fillStyle = '#C89A6A'; x.beginPath(); x.ellipse(256, 200, 50, 38, 0, 0, 7); x.fill(); x.fillStyle = '#1A1010'; x.beginPath(); x.ellipse(256, 185, 18, 12, 0, 0, 7); x.fill(); x.beginPath(); x.arc(215, 140, 12, 0, 7); x.arc(297, 140, 12, 0, 7); x.fill(); x.strokeStyle = '#1A1010'; x.lineWidth = 6; x.beginPath(); x.moveTo(230, 225); x.lineTo(282, 225); x.stroke(); x.fillStyle = '#FFFFFF'; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(256 + s * 12, 226); x.lineTo(256 + s * 20, 246); x.lineTo(256 + s * 28, 226); x.fill(); }
  x.fillStyle = '#5A361C'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(256 + s * 150, 280, 45, 70, s * .6, 0, 7); x.fill(); } });
const oso = (c, w = 2.2) => { const m = cut(osoT(), w, w, { shadow: true }); c.add(m); return m; };
const gatoMemeT = () => canvasTex(512, 512, (x) => { x.fillStyle = '#D8D0C0'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#8E6242'; x.fillRect(40, 300, 300, 30); x.fillRect(70, 330, 20, 150); x.fillRect(290, 330, 20, 150); x.save(); x.translate(380, 360); x.rotate(.6); x.fillStyle = '#F29A3A'; x.beginPath(); x.ellipse(0, 0, 70, 45, 0, 0, 7); x.fill(); x.beginPath(); x.arc(70, -30, 40, 0, 7); x.fill(); x.beginPath(); x.moveTo(50, -60); x.lineTo(58, -95); x.lineTo(75, -65); x.moveTo(85, -65); x.lineTo(100, -95); x.lineTo(105, -55); x.fill(); x.fillStyle = '#1A1A24'; x.beginPath(); x.arc(62, -32, 7, 0, 7); x.arc(85, -32, 7, 0, 7); x.fill(); x.restore(); x.fillStyle = '#2A2A34'; x.font = '900 54px Inter'; x.textAlign = 'center'; x.fillText('LUNES:', 256, 80); x.font = '700 40px Inter'; x.fillText('yo', 400, 210); });
const memeG = (c, w, pos) => { const m = cut(gatoMemeT(), w, w); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// tablero de pistas
const tableroT = () => canvasTex(1024, 640, (x) => { x.fillStyle = '#B8865A'; x.fillRect(0, 0, 1024, 640); x.strokeStyle = '#7A5230'; x.lineWidth = 24; x.strokeRect(12, 12, 1000, 616); const N = [[180, 170, 'jaja', '#FBF7EC'], [520, 140, '2 HORAS', '#F2E08A'], [840, 200, 'EL BOLI', '#FBF7EC'], [300, 440, 'SIN EMOJI', '#F2C8D0'], [720, 450, '???', '#F2E08A']];
  x.strokeStyle = '#C9361F'; x.lineWidth = 6; x.beginPath(); for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) if ((i + j) % 2) { x.moveTo(N[i][0], N[i][1]); x.lineTo(N[j][0], N[j][1]); } x.stroke();
  for (const [cx, cy, t, col] of N) { x.save(); x.translate(cx, cy); x.rotate(((cx * 7) % 11 - 5) * .02); x.fillStyle = col; x.fillRect(-120, -70, 240, 140); x.fillStyle = '#2A2A34'; x.font = '900 46px Inter'; x.textAlign = 'center'; x.fillText(t, 0, 16); x.fillStyle = '#C9361F'; x.beginPath(); x.arc(0, -62, 12, 0, 7); x.fill(); x.restore(); } });
const tablero = (c, w, pos) => { const m = cut(tableroT(), w, w * .625); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
// lupa en la mano
const lupaM = (c, k) => { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(.1, .018, 8, 24), std('#3A2A1A')); g.add(r); const gl0 = new THREE.Mesh(new THREE.CircleGeometry(.1, 24), new THREE.MeshStandardMaterial({ color: '#BFE0FF', transparent: true, opacity: .35, roughness: .1 })); g.add(gl0); g.add(box(.03, .16, .03, std('#3A2A1A'), 0, -.18, 0)); c.add(g); return () => { const p = hand(k); g.position.set(p.x + .02, p.y + .2, p.z + .12); }; };
// tarjeta de teoría
const teoriaT = (n, l1, l2 = '') => canvasTex(800, 460, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 800, 460, 30); x.fill(); x.fillStyle = '#6A3AB8'; x.beginPath(); x.roundRect(0, 0, 800, 120, [30, 30, 0, 0]); x.fill(); x.fillStyle = '#FFFFFF'; x.font = '900 64px Inter'; x.textAlign = 'center'; x.fillText('TEORÍA Nº ' + n, 400, 84); x.fillStyle = '#2A2A34'; x.font = '900 66px Inter'; x.fillText(l1, 400, 260); x.font = '800 54px Inter'; x.fillStyle = '#6A3AB8'; x.fillText(l2, 400, 360); });
const teoria = (c, n, l1, l2, w, pos) => { const m = cut(teoriaT(n, l1, l2), w, w * .575); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// balanza: MALO pesa más
const balanza = (c, pos, w = 1.6) => { const g = new THREE.Group(); const met = std('#C8A23A', { metalness: .7, roughness: .3 }); g.add(box(.08, 1.4, .08, met, 0, .7, 0)); g.add(box(.6, .06, .4, met, 0, .03, 0)); const beam = new THREE.Group(); beam.position.y = 1.4; g.add(beam); beam.add(box(w, .05, .05, met, 0, 0, 0));
  const P = [-1, 1].map((s) => { const p = new THREE.Group(); p.add(box(.02, .5, .02, met, 0, -.25, 0)); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.28, .2, .06, 20), met); pl.position.y = -.52; p.add(pl); p.position.x = s * w / 2; beam.add(p); return p; });
  const bad = lab(c, ['MALO'], .55, [0, 0, 0], RED), good = lab(c, ['BUENO'], .55, [0, 0, 0], { bg: '#2E7D6A', fg: '#fff' }); g.position.set(...pos); c.add(g);
  return (ang, cam) => { beam.rotation.z = ang; P.forEach((p) => (p.rotation.z = -ang)); const v = new THREE.Vector3(); P[0].getWorldPosition(v); bad.position.set(v.x, v.y - .32, v.z + .1); P[1].getWorldPosition(v); good.position.set(v.x, v.y - .32, v.z + .1); if (cam) { pointer(bad, cam); pointer(good, cam); } }; };
// serpiente
const serpT = () => canvasTex(512, 256, (x) => { x.clearRect(0, 0, 512, 256); x.strokeStyle = '#4FA83A'; x.lineWidth = 46; x.lineCap = 'round'; x.beginPath(); x.moveTo(40, 200); x.bezierCurveTo(140, 80, 220, 260, 320, 150); x.quadraticCurveTo(380, 90, 420, 110); x.stroke(); x.fillStyle = '#4FA83A'; x.beginPath(); x.ellipse(440, 108, 50, 34, 0, 0, 7); x.fill(); x.fillStyle = '#F2E08A'; x.beginPath(); x.arc(450, 95, 10, 0, 7); x.fill(); x.fillStyle = '#1A1A24'; x.beginPath(); x.arc(452, 95, 5, 0, 7); x.fill(); x.strokeStyle = '#E8344A'; x.lineWidth = 5; x.beginPath(); x.moveTo(488, 115); x.lineTo(510, 112); x.moveTo(500, 113); x.lineTo(510, 100); x.stroke(); });
const serp = (c, w = .7) => { const m = cut(serpT(), w, w / 2); m.renderOrder = 5; c.add(m); return m; };
const roquita = (c, x, z, s = .25) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), std('#8A8478', { roughness: .95, flatShading: true })); m.scale.y = .6; m.position.set(x, s * .5 + .78, z); m.castShadow = true; c.add(m); return m; };
const rayoT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#FFE24A'; x.beginPath(); x.moveTo(150, 10); x.lineTo(60, 140); x.lineTo(120, 140); x.lineTo(90, 246); x.lineTo(200, 100); x.lineTo(140, 100); x.closePath(); x.fill(); });
const zap = (c, w = .4) => { const m = cut(rayoT(), w, w); m.renderOrder = 6; c.add(m); return m; };
// fotos (recuerdos)
const recuerdoT = (i) => canvasTex(300, 340, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 300, 340); const C = ['#5AA8E8', '#E8667F', '#F2C14E', '#6A3AB8', '#2E7D6A', '#E8843E'][i % 6]; x.fillStyle = C; x.fillRect(20, 20, 260, 240); x.fillStyle = '#1A1A24'; x.beginPath(); x.arc(150, 120, 50, 0, 7); x.fill(); x.fillStyle = '#FBF7EC'; x.beginPath(); x.arc(132, 115, 10, 0, 7); x.arc(168, 115, 10, 0, 7); x.fill(); x.fillStyle = '#2A2A34'; x.font = '800 40px Inter'; x.textAlign = 'center'; x.fillText(['0,1 s', '0,4 s', '0,9 s', '1,3 s', '1,8 s', '2,4 s'][i % 6], 150, 310); });
// pantalla de llamada
const llamadaT = (txt, sub) => canvasTex(540, 1000, (x) => { const g = x.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#2A1E48'); g.addColorStop(1, '#10131F'); x.fillStyle = g; x.fillRect(0, 0, 540, 1000); x.fillStyle = '#E8667F'; x.beginPath(); x.arc(270, 300, 110, 0, 7); x.fill(); x.fillStyle = '#4A2A1A'; x.beginPath(); x.arc(270, 300, 86, Math.PI, 0); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '800 56px Inter'; x.fillText('MI CRUSH ♥', 270, 500); x.font = '600 40px Inter'; x.fillStyle = '#C8CCD8'; x.fillText(txt, 270, 570); if (sub) { x.fillStyle = '#E8344A'; x.beginPath(); x.arc(270, 850, 60, 0, 7); x.fill(); } else { x.fillStyle = '#4FC86A'; x.beginPath(); x.arc(270, 850, 60, 0, 7); x.fill(); } });
const llamada = (c, txt, w, pos, colgar) => { const g = new THREE.Group(); g.add(box(w * 1.08, w * 1.95, .06, std('#1A1A24', { metalness: .4 }), 0, 0, 0, false)); const s = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 1.852), new THREE.MeshBasicMaterial({ map: llamadaT(txt, colgar), toneMapped: false })); s.position.z = .032; g.add(s); g.position.set(...pos); c.add(g); const l = new THREE.PointLight('#B8A0FF', 1.5, 3, 1.6); l.position.set(pos[0], pos[1], pos[2] + .8); c.add(l); return g; };
// mantas sobre la persona tumbada
const manta = (c, x, z, w = 1.5, col = '#4A86C7') => { const m = box(w, .22, 1.3, std(col, { roughness: .9 }), x, .92, z); c.add(m); return m; };
// cartel de comentario final
const comentT = (l1, l2) => canvasTex(900, 360, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 900, 360, 30); x.fill(); x.fillStyle = '#43C4B4'; x.beginPath(); x.arc(90, 90, 50, 0, 7); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(90, 80, 32, 0, 7); x.fill(); x.fillStyle = '#2A2A34'; x.textAlign = 'left'; x.font = '800 44px Inter'; x.fillText('Tú', 170, 80); x.font = '700 48px Inter'; x.fillText(l1, 60, 220); x.fillStyle = '#8A90A0'; x.font = '600 36px Inter'; x.fillText(l2, 60, 300); });
// boli
const boli = (col = '#2E6AD8') => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .2, 8), std(col)); g.add(b); const t = new THREE.Mesh(new THREE.ConeGeometry(.012, .03, 8), std('#E8E4DA')); t.position.y = -.115; t.rotation.x = Math.PI; g.add(t); const cap = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, .05, 8), std('#1A1A24')); cap.position.y = .09; g.add(cap); return g; };
const aMano = (m, k, dy = 0, dx = 0) => { const p = hand(k); m.position.set(p.x + dx, p.y + dy, p.z + .05); };
// perro que bosteza
const PERRO = (o = {}) => ({ tipo: 'perro', s: .8, ...o });
// corazón con latido (bpm)
const latio = (c, pos, s, bpm) => { const ht = corazon(c, s); ht.position.set(...pos); return (u, cam, a = 0) => { pop(ht, u, a, 1e9, cam); ht.scale.multiplyScalar(latido(u, bpm)); }; };

const sudorK = (c, k, on = () => 1) => { const g = gotas(c, 4, '#DFF4FF'); return (u) => { const v = new THREE.Vector3(); k.head.getWorldPosition(v); g(u, [v.x + .2, v.y + .12, v.z + .05, .02], on(u)); }; };

// ===================== BAILE CON TU CRUSH: escenarios y ayudas =====================
// gimnasio de fiesta (noche): suelo de madera, canastas, pancarta, bola de discoteca, público
AMBS.gim = (c, o = {}) => { c.background = new THREE.Color('#0C0A1E'); c.fog = new THREE.FogExp2('#140E2C', .03);
  const f = woodFloor(30, 30, '#A8743E'); c.add(f);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.75, 1.83, 48), new THREE.MeshBasicMaterial({ color: '#F4F0E4', transparent: true, opacity: .55 })); ring.rotation.x = -Math.PI / 2; ring.position.set(0, .012, 0); c.add(ring);
  const ln = box(.08, .005, 30, new THREE.MeshBasicMaterial({ color: '#F4F0E4', transparent: true, opacity: .45 }), 0, .012, 0, false); ln.rotation.y = Math.PI / 2; c.add(ln);
  const wall = std('#2E3A6A', { roughness: .9 }); c.add(box(30, 8, .3, wall, 0, 4, -6.2)); for (const s of [-1, 1]) c.add(box(.3, 8, 30, wall, s * 9.5, 4, 0));
  c.add(box(30, 1.1, .32, std('#C9361F'), 0, .55, -6.05)); for (const s of [-1, 1]) canasta(c, s * 5.6, -6.0);
  lp(c, ['FIESTA DE FIN DE CURSO'], 5.4, [0, 4.6, -6.0]);
  if (o.globos !== false) { racimo(c, -3.6, -5.4, 6, 2.9, 1); racimo(c, 3.6, -5.4, 6, 2.9, 3); racimo(c, -7.5, -3.5, 5, 2.6, 5); racimo(c, 7.5, -3.5, 5, 2.6, 2); }
  // mesa del DJ
  const dj = new THREE.Group(); dj.add(box(1.8, .95, .7, std('#1A1A24', { metalness: .3 }), 0, .47, 0)); dj.add(box(1.8, .04, .7, std('#3A3A48'), 0, .96, 0)); const pan = lightPanel(1.6, .18, '#5AC8FF', 1.4); pan.position.set(0, .7, .36); dj.add(pan); for (const s of [-1, 1]) dj.add(box(.55, 1.3, .5, std('#14141A'), s * 1.3, .65, 0)); dj.position.set(3.4, 0, -2.6); c.add(dj);
  // bola de discoteca
  const bm = new THREE.MeshStandardMaterial({ color: '#E8ECF4', metalness: .95, roughness: .18, emissive: '#5A5A7A', emissiveIntensity: .35, flatShading: true });
  const bola = new THREE.Mesh(new THREE.IcosahedronGeometry(.42, 2), bm); bola.position.set(0, 4.6, -.6); c.add(bola); c.add(box(.02, 2.5, .02, std('#888'), 0, 6.1, -.6, false)); c.userData.bola = bola;
  const R = rng(5); const D = []; const cols = ['#FF5A9A', '#5AC8FF', '#F2C14E', '#B48AE8', '#FFFFFF'];
  for (let i = 0; i < 46; i++) { const g = glowSprite(cols[i % 5], .16 + R() * .14, .8); const w = R(); if (w < .55) g.position.set((R() - .5) * 17, .8 + R() * 6, -6.0); else g.position.set((w < .78 ? -1 : 1) * 9.3, .8 + R() * 6, -5 + R() * 8); g.userData.p = R() * 6; c.add(g); D.push(g); } c.userData.dots = D;
  if (o.gente !== false) { const sp = []; const R2 = rng(12); for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) { const x = -7.5 + i * .88 + (r % 2) * .4 + (R2() - .5) * .2; if (Math.abs(x - 3.4) < 1.6 && r === 0) continue; sp.push([x, -3.4 - r * .8, 0]); } for (const s of [-1, 1]) for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) sp.push([s * (4.6 + r * .9 + (i % 2) * .3), -2.2 + i * 1.0, 0]); crowd(c, sp, { h: 1.55, tint: o.oscuro ? '#2A2A40' : '#C8C0E8', raised: o.raised ?? .25, jump: o.salta ?? .05 }); }
  if (o.oscuro) { c.add(new THREE.HemisphereLight('#2A3060', '#0A0A14', .22)); bm.emissiveIntensity = .05; return; }
  c.add(new THREE.HemisphereLight('#9A8AE8', '#2A1A3A', .75));
  for (const [x, col] of [[-5, '#FF5A9A'], [5, '#5AC8FF'], [0, '#B48AE8']]) { const l = new THREE.PointLight(col, 10, 14, 1.4); l.position.set(x, 4.5, -2.5); c.add(l); }
  const top = new THREE.SpotLight('#FFE8D0', o.foco ? 18 : 40, 22, .9, .6, 1.2); top.position.set(0, 9, 5); top.target.position.set(0, 0, -1); top.castShadow = true; c.add(top, top.target);
  if (o.foco) { const fx = o.focoX ?? 0, fz = o.focoZ ?? .2; const l = new THREE.SpotLight('#FFF6E0', 90, 14, .22, .4, 1.1); l.position.set(fx, 8, fz + 3); l.target.position.set(fx, 0, fz); l.castShadow = true; c.add(l, l.target); const g = new THREE.Mesh(new THREE.CircleGeometry(1.25, 40), new THREE.MeshBasicMaterial({ color: '#FFF6E0', transparent: true, opacity: .28, depthWrite: false })); g.rotation.x = -Math.PI / 2; g.position.set(fx, .015, fz); c.add(g); c.userData.foco = [l, g]; }
};
// baño del instituto: azulejos, lavabo y espejo
AMBS.bano = (c, o = {}) => { c.background = new THREE.Color('#C8D8DC'); c.fog = new THREE.FogExp2('#C8D8DC', .04);
  c.add(tileFloor(14, 14, '#DDE6EA', '#C8D2D8', 12)); const azT = canvasTex(512, 512, (x) => { x.fillStyle = '#CFE6E4'; x.fillRect(0, 0, 512, 512); x.strokeStyle = '#A8C4C2'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.moveTo(0, i * 64); x.lineTo(512, i * 64); x.stroke(); } }); azT.wrapS = azT.wrapT = THREE.RepeatWrapping; azT.repeat.set(4, 1.5);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), new THREE.MeshStandardMaterial({ map: azT, roughness: .5 })); w.position.set(0, 2.5, -1.4); w.receiveShadow = true; c.add(w);
  c.add(box(1.4, 1.95, .06, std('#8A9098', { metalness: .6 }), 0, 1.72, -1.36)); const mir = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 1.82), new THREE.MeshStandardMaterial({ color: '#B8D2E0', metalness: .9, roughness: .08, emissive: '#5A7A8A', emissiveIntensity: .35 })); mir.position.set(0, 1.72, -1.32); c.add(mir);
  c.add(box(1.1, .16, .55, std('#F4F6F8', { roughness: .3 }), 0, .86, -1.1)); c.add(box(.3, .78, .3, std('#E8ECEE'), 0, .39, -1.2)); const gr = box(.05, .2, .05, std('#B8BCC4', { metalness: .8 }), 0, 1.02, -1.28); c.add(gr);
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { c.add(box(.06, 2.1, 1.2, std('#6AA8C8'), s * (2.0 + i * 1.3), 1.05, -.7)); }
  const lp0 = lightPanel(2.4, .14, '#F4FAFF', 1.6); lp0.position.set(0, 3.2, -1.3); c.add(lp0);
  c.add(new THREE.HemisphereLight('#F4FAFF', '#8A9AA0', 1.1)); c.add(sunLight('#F4FAFF', 1.6, [2, 6, 5], 8, 30)); };
// pasillo del instituto (tarde-noche): taquillas y la puerta del gimnasio al fondo
AMBS.pasilloI = (c, o = {}) => { c.background = new THREE.Color('#2A2438'); c.fog = new THREE.FogExp2('#3A3048', .05);
  c.add(tileFloor(8, 60, '#B8B0A0', '#A89F8E', 30)); const wall = std('#D8CFB8', { roughness: .9 }); for (const s of [-1, 1]) c.add(box(.3, 4, 60, wall, s * 2.6, 2, -20)); c.add(box(6, .3, 60, std('#C8C0AA'), 0, 4, -20));
  const cols = ['#4A86C7', '#36AEA2', '#E8667F', '#F2C14E', '#7F6BC4']; for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { const z = 2 - i * .62; const col = cols[(i + (s > 0 ? 2 : 0)) % 5]; c.add(box(.42, 1.9, .58, std(col, { roughness: .5, metalness: .2 }), s * 2.22, .95, z)); for (let k = 0; k < 3; k++) c.add(box(.01, .02, .3, std('#1A1A24'), s * 2.0, 1.55 + k * .06, z, false)); }
  for (let i = 0; i < 7; i++) { const p = lightPanel(1.0, .6, '#FFF0D8', 1.3); p.rotation.x = Math.PI / 2; p.position.set(0, 3.84, 1 - i * 4); c.add(p); }
  const dr = new THREE.Group(); dr.add(box(2.4, 2.8, .2, std('#6A3AB8'), 0, 1.4, 0)); const gl0 = lightPanel(2.0, 2.4, '#FFB2E0', 1.6); gl0.position.set(0, 1.35, .12); dr.add(gl0); const sg = cartel(['GIMNASIO'], 1.6, { bg: '#F2C14E', fg: '#2A2A34' }); sg.position.set(0, 3.2, .12); dr.add(sg); dr.position.set(0, 0, -16); c.add(dr);
  const pl = new THREE.PointLight('#FF8AD0', 6, 10, 1.4); pl.position.set(0, 2, -15); c.add(pl);
  c.add(new THREE.HemisphereLight('#FFF0D8', '#6A5A48', .9)); const sl = new THREE.PointLight('#FFF0D8', 9, 12, 1.4); sl.position.set(0, 3.5, 1); c.add(sl); };
// sala de baile del laboratorio (Oxford): luz de día, espejos y barra
AMBS.estudio = (c, o = {}) => { c.background = new THREE.Color('#E8E4DC'); c.fog = new THREE.FogExp2('#E8E4DC', .035); c.add(woodFloor(20, 20, '#C89A62'));
  c.add(box(20, 5, .3, std('#F4F0E8'), 0, 2.5, -3.6)); const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.2), new THREE.MeshStandardMaterial({ color: '#C8DCE8', metalness: .85, roughness: .1, emissive: '#7A8A9A', emissiveIntensity: .3 })); m.position.set(0, 1.5, -3.44); c.add(m);
  c.add(box(9, .05, .05, std('#B8BCC4', { metalness: .8 }), 0, 1.05, -3.2)); const s = cartel(['UNIVERSIDAD DE OXFORD · 2015'], 3.6, { bg: '#2F5A9A', fg: '#FFFFFF' }); s.position.set(0, 3.25, -3.4); c.add(s);
  c.add(new THREE.HemisphereLight('#FFFFFF', '#B8A890', 1.05)); c.add(sunLight('#FFF4E0', 2.0, [-5, 8, 6], 10, 40)); };

// ---------- personajes ----------
const camisaT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#FFFFFF'; x.beginPath(); x.moveTo(128, 20); x.lineTo(70, 20); x.lineTo(128, 120); x.lineTo(186, 20); x.closePath(); x.fill(); x.fillStyle = '#2A2A34'; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(128, 140 + i * 30, 6, 0, 7); x.fill(); } });
const camisaOn = (k) => { if (k.cam0) return; const m = cut(camisaT(), .3, .3); m.position.set(0, -.18, .012); m.castShadow = false; k.torso.add(m); k.cam0 = m; };
const manchaT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = 'rgba(120,70,30,.85)'; x.beginPath(); x.ellipse(128, 128, 70, 52, .4, 0, 7); x.fill(); x.beginPath(); x.arc(200, 90, 18, 0, 7); x.arc(60, 190, 14, 0, 7); x.fill(); });
const manchaOn = (k) => { if (k.man0) return k.man0; const m = cut(manchaT(), .14, .14); m.position.set(.07, -.3, .016); m.castShadow = false; k.torso.add(m); k.man0 = m; return m; };
// yo: camisa azul de fiesta (con o sin mancha)
const YB = (o = {}) => { const p = o.pose; return H({ outfit: 'terno2', glow: .1, eyes: [[0, 'look']], ...o, pose: (k, u) => { if (o.mancha) manchaOn(k); p ? p(k, u) : k.pose(); } }); };
const EB = (o = {}) => ELLA({ outfit: 'rosa', eyes: [[0, 'look']], ...o });
const DIRE = (o = {}) => H({ outfit: 'terno', hair: 'old', hairc: '#8A8A90', glasses: true, glow: 0, tint: '#F0DCC4', ...o });
const AMIGOB = (o = {}) => H({ outfit: 'laranja', hair: 'afro', hairc: '#1A1410', glow: 0, tint: '#C8966A', ...o });
const CONSERJE = (o = {}) => H({ outfit: 'jaleco', hair: 'bun', hairc: '#6A6A70', glow: 0, tint: '#E8C8A8', ...o });
// poses
const bailaL = (k, u, side = 1, amp = 1) => { const s = Math.sin(u * 2.4); k.pose({ armL: side > 0 ? [12, 8] : [70, 60], armR: side > 0 ? [70, 60] : [12, 8], lean: side * -4 + s * 3 * amp, bob: Math.abs(s) * .02 * amp, legL: [s * 6 * amp, 0], legR: [-s * 6 * amp, 0], head: side * -4 }); };
const bailaN = (k, u, side = 1) => { const s = Math.sin(u * 4.5) * (1 + .6 * Math.sin(u * 1.7)); k.pose({ armL: side > 0 ? [12, 8] : [80 + s * 10, 60], armR: side > 0 ? [80 + s * 10, 60] : [12, 8], lean: s * 6, bob: Math.abs(s) * .03, legL: [s * 12, 0], legR: [-s * 9, 0] }); };
const paso = (k, u, sp = 2.4) => { const s = Math.sin(u * sp); k.pose({ armL: [12, 8], armR: [12, 8], lean: s * 4, legL: [Math.max(0, s) * 18, 0], legR: [Math.max(0, -s) * 18, 0], bob: Math.abs(s) * .02 }); };
const micP = (k, u) => k.pose({ armL: [12, 8], armR: [115, 110], bob: Math.abs(Math.sin(u * 6)) * .01 });
const lee = (k) => k.pose({ armL: [70, 60], armR: [70, 60], head: 6 });
const aplaude = clap;
const silba = (k, u) => k.pose({ armL: [12, 8], armR: [130, 150], head: -4 + Math.sin(u * 6) * 2 });
// paso lento de baile: x se mueve de lado a lado
const ladoMov = (x0, z0 = .2, amp = .14, sp = 1.2) => (u) => [x0 + Math.sin(u * sp) * amp, 0, z0];
// micro en la mano
const micro = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.025, .018, .2, 10), std('#2A2A30', { metalness: .6 }))); const h = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 10), std('#9A9AA0', { metalness: .8 })); h.position.y = .12; g.add(h); return g; };
// caja del sorteo
const cajaS = (c, pos, w = .7) => { const g = new THREE.Group(); g.add(box(w, w * .75, w * .75, std('#C9361F', { roughness: .5 }), 0, 0, 0)); g.add(box(w * .5, .02, .08, std('#1A1A24'), 0, w * .38, 0, false)); const q = cut(wordTex('?', '#FFFFFF', 160), w * .5, w * .4); q.position.set(0, 0, w * .38 + .01); g.add(q); g.position.set(...pos); c.add(g); return g; };
// papel con un nombre escrito a mano
const papelT = (t, col = '#2A2A34') => canvasTex(600, 300, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 600, 300); x.strokeStyle = '#C8C0B0'; x.lineWidth = 3; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, i * 60); x.lineTo(600, i * 60); x.stroke(); } x.fillStyle = col; x.textAlign = 'center'; x.font = '700 96px Caveat'; x.fillText(t, 300, 185); });
const papel = (c, t, w, pos, col) => { const m = cut(papelT(t, col), w, w / 2); m.position.set(...pos); m.renderOrder = 6; c.add(m); return m; };
// zapatillas blancas a los pies de un personaje
const zapas = (c, x, z, s = 1) => { const g = new THREE.Group(); for (const d of [-1, 1]) { const z0 = new THREE.Group(); z0.add(box(.12 * s, .06 * s, .26 * s, std('#FBFBF8', { roughness: .45 }), 0, .03 * s, 0)); z0.add(box(.125 * s, .02 * s, .27 * s, std('#D8D8D0'), 0, .008 * s, 0)); z0.add(box(.1 * s, .015 * s, .05 * s, std('#E8667F'), 0, .065 * s, -.02 * s)); z0.position.set(d * .1 * s, 0, 0); g.add(z0); } g.position.set(x, 0, z); c.add(g); return g; };
const huellaT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = 'rgba(70,50,40,.8)'; x.beginPath(); x.ellipse(128, 150, 48, 80, 0, 0, 7); x.fill(); x.fillStyle = '#FBF7EC'; for (let i = 0; i < 5; i++) x.fillRect(84, 100 + i * 22, 88, 8); });
const huella = (c, pos, w = .12, rot = 0) => { const g = new THREE.Group(); const mt = std('#5A4030', { roughness: 1 }); g.add(box(w * .55, .006, w, mt, 0, 0, 0, false)); for (let i = 0; i < 3; i++) g.add(box(w * .6, .008, w * .08, std('#3A2A20'), 0, .002, -w * .3 + i * w * .3, false)); g.position.set(pos[0], .075, pos[2]); g.rotation.y = rot; c.add(g); return g; };
// Google en el móvil (primer plano)
const buscaT = (q, res, n) => canvasTex(540, 1000, (x) => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 540, 1000); x.textAlign = 'center'; x.font = '900 64px Inter'; const G = [['B', '#4285F4'], ['u', '#EA4335'], ['s', '#FBBC05'], ['c', '#4285F4'], ['a', '#34A853'], ['r', '#EA4335']]; let px = 120; for (const [l, col] of G) { x.fillStyle = col; x.fillText(l, px, 120); px += 60; }
  x.strokeStyle = '#C8CCD8'; x.lineWidth = 3; x.beginPath(); x.roundRect(30, 170, 480, 80, 40); x.stroke(); x.fillStyle = '#2A2A34'; x.textAlign = 'left'; x.font = '600 25px Inter'; x.fillText(q, 60, 220);
  res.slice(0, n).forEach((r, i) => { const y = 310 + i * 210; x.fillStyle = i === n - 1 ? '#FFF6D8' : '#F4F6FA'; x.beginPath(); x.roundRect(30, y, 480, 180, 18); x.fill(); x.fillStyle = '#1A0DAB'; x.font = '800 30px Inter'; x.fillText(r[0], 52, y + 50); x.fillStyle = '#4A4E5A'; x.font = '500 26px Inter'; (r[1] || '').split('|').forEach((l, j) => x.fillText(l, 52, y + 95 + j * 34)); }); });
const BUSCA = (q, res, nAt, o = {}) => ({ amb: 'pasilloI', A: [], cam: [[0, 1.86, 3.55], [0, 1.84, 1.0], [0, 1.86, 3.4], [0, 1.84, 1.0]], look: { vig: .7, bloom: .22 }, blur: 6, ...o,
  x: (c) => { const g = new THREE.Group(); g.add(box(.648, 1.17, .06, std('#1A1A24', { metalness: .4 }), 0, 0, 0, false)); const T = [0, 1, 2, 3].map((n) => buscaT(q, res, n)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.6, 1.11), new THREE.MeshBasicMaterial({ map: T[0], toneMapped: false })); s.position.z = .032; g.add(s); g.position.set(0, 1.6, 1.0); c.add(g); const X = o.x2 ? o.x2(c) : null;
    return (u, cam) => { let n = 0; nAt.forEach((t, i) => { if (u >= t) n = i + 1; }); s.material.map = T[Math.min(3, n)]; g.position.y = 1.6 + Math.sin(u * 2) * .01; if (X) X(u, cam); }; } });
// retrato de Darwin
const darwinT = () => canvasTex(512, 640, (x) => { x.fillStyle = '#E8D8B0'; x.fillRect(0, 0, 512, 640); x.strokeStyle = '#7A5230'; x.lineWidth = 26; x.strokeRect(13, 13, 486, 614); x.fillStyle = '#3A3028'; x.beginPath(); x.ellipse(256, 600, 190, 150, 0, Math.PI, 0); x.fill(); x.fillStyle = '#E8C8A0'; x.beginPath(); x.ellipse(256, 250, 105, 125, 0, 0, 7); x.fill();
  x.fillStyle = '#F4F0E8'; x.beginPath(); x.moveTo(150, 280); x.quadraticCurveTo(256, 560, 362, 280); x.quadraticCurveTo(256, 360, 150, 280); x.fill(); x.fillStyle = '#E8E0D4'; x.beginPath(); x.ellipse(256, 150, 100, 50, 0, Math.PI, 0); x.fill(); x.fillStyle = '#F4F0E8'; x.beginPath(); x.ellipse(160, 200, 30, 50, 0, 0, 7); x.ellipse(352, 200, 30, 50, 0, 0, 7); x.fill();
  x.fillStyle = '#2A2018'; x.beginPath(); x.arc(215, 235, 9, 0, 7); x.arc(297, 235, 9, 0, 7); x.fill(); x.strokeStyle = '#F4F0E8'; x.lineWidth = 12; x.beginPath(); x.moveTo(190, 205); x.lineTo(238, 210); x.moveTo(274, 210); x.lineTo(322, 205); x.stroke(); });
const retratoD = (c, w, pos) => { const m = cut(darwinT(), w, w * 1.25); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
// camiseta vergonzosa (experimento)
const camVerg = (k) => { if (k.cv0) return; const m = cut(cantanteT(), .3, .3); m.position.set(0, -.2, .016); m.castShadow = false; k.torso.add(m); k.cv0 = m; };
// manguito de presión en el brazo
const manguito = (c, k) => { const g = new THREE.Group(); g.add(box(.17, .17, .17, std('#2E5AA8'), 0, 0, 0)); const p = cut(wordTex('◉', '#F4F0E4', 150), .08, .07); p.position.z = .07; g.add(p); c.add(g); return () => { const v = new THREE.Vector3(), t = new THREE.Vector3(); k.arms.L.hand.getWorldPosition(v); k.torso.getWorldPosition(t); g.position.set(lerp(t.x, v.x, .5), lerp(t.y, v.y, .5) + .05, v.z + .06); }; };
// linternas de móvil en la oscuridad
const linternas = (c, n, seed = 3) => { const R = rng(seed); const L = []; for (let i = 0; i < n; i++) { const g = glowSprite('#F4FAFF', .5, 0); const x = (R() - .5) * 14, z = -2.2 - R() * 2.6, y = 1.2 + R() * .5; g.position.set(x, y, z); c.add(g); const l = new THREE.SpotLight('#F4FAFF', 0, 9, .5, .6, 1.2); l.position.set(x, y, z); l.target.position.set(x * .3, 0, .3); c.add(l, l.target); L.push([g, l, R() * .6]); } return (u, t0, k = 1) => L.forEach(([g, l, d], i) => { const v = smooth(t0 + d + i * .25, t0 + d + i * .25 + .2, u) * k; g.material.opacity = v * .95; l.intensity = v * 5; }); };
// foto del post de las zapatillas
const postT = () => canvasTex(540, 760, (x) => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 540, 760); x.fillStyle = '#E8667F'; x.beginPath(); x.arc(50, 50, 28, 0, 7); x.fill(); x.fillStyle = '#2A2A34'; x.font = '800 28px Inter'; x.fillText('mi_crush ♥', 92, 60); x.fillStyle = '#E8E2D8'; x.fillRect(0, 100, 540, 480);
  const sh = (cx, cy, r) => { x.save(); x.translate(cx, cy); x.rotate(r); x.fillStyle = '#FBFBF8'; x.beginPath(); x.roundRect(-70, -150, 140, 300, 60); x.fill(); x.strokeStyle = '#C8C8C0'; x.lineWidth = 6; x.stroke(); x.fillStyle = '#E8667F'; x.fillRect(-40, -110, 80, 18); x.restore(); }; sh(180, 340, -.15); sh(360, 340, .15);
  x.fillStyle = 'rgba(70,50,40,.75)'; const P = [[150, 260], [200, 330], [160, 420], [210, 230], [130, 360], [340, 250], [380, 330], [350, 420], [400, 400], [330, 300], [390, 250]]; P.forEach(([px, py], i) => { x.save(); x.translate(px, py); x.rotate((i % 3 - 1) * .4); x.beginPath(); x.ellipse(0, 0, 14, 24, 0, 0, 7); x.fill(); x.restore(); });
  x.fillStyle = '#E8344A'; x.font = '900 44px Inter'; x.fillText('♥', 30, 640); x.fillStyle = '#2A2A34'; x.font = '700 30px Inter'; x.fillText('Recuerdo de anoche 👟 x11', 30, 700); });
// ---------- planos ----------
// envoltorio: anima la bola de discoteca y las luces de las paredes
const GX = (o = {}) => { const ambo = { night: true, ...(o.ambo || {}) }; const x0 = o.x; return { amb: 'gim', ...o, ambo, look: { bloom: .3, vig: .62, ...(o.look || {}) },
  x: (c, A, s) => { const X = x0 ? x0(c, A, s) : null; const B = c.userData.bola, D = c.userData.dots || []; return (u, cam, t) => { if (B) B.rotation.y = u * .5; D.forEach((g, i) => { g.material.opacity = ambo.oscuro ? 0 : .35 + .55 * Math.abs(Math.sin(u * 1.3 + g.userData.p)); g.position.x += Math.sin(u * .5 + i) * .002; }); if (X) X(u, cam, t); }; } }; };
const GW = [[0, 2.7, 10.5], [0, 1.5, -1.5], [.8, 2.5, 9.6], [0, 1.5, -1.5]];
const G2 = [[0, 1.6, 4.6], [0, 1.38, .2], [0, 1.56, 4.2], [0, 1.38, .2]];
const GC = (x = 0, z = .2, d = 3.2, ty = 1.55) => { d += .6; return [[x + .15, ty + .1, z + d], [x, ty, z], [x + .05, ty + .07, z + d - .35], [x, ty, z]]; };
const GDIR = [[2.4, 1.75, 2.6], [3.3, 1.45, -1.9], [2.6, 1.7, 2.2], [3.3, 1.45, -1.9]];
const BCAM = [[0, 1.6, 2.6], [0, 1.5, -.4], [0, 1.58, 2.3], [0, 1.5, -.4]];
const PCAM = [[0, 1.6, 4.8], [0, 1.35, 0], [0, 1.55, 4.3], [0, 1.35, 0]];
const LY = (x = 0, z = .2) => [x, 2.3, z];
const LB = [-.6, 2.0, -.35];
const SALA = (c) => pizarra(c, ['CORNELL · 2000', 'EXPERIMENTO']);

// ===================== EL BESO QUE NO RECUERDA: escenarios y ayudas =====================
// parada del autobús frente al instituto (atardecer). o.lluvia, o.enfrente (otra marquesina)
const marquesina = (c, x, z, num = '14') => { const g = new THREE.Group(); const met = std('#4A5060', { metalness: .6, roughness: .4 }); const glass = new THREE.MeshStandardMaterial({ color: '#BFE0F0', transparent: true, opacity: .28, roughness: .05, metalness: .3 });
  g.add(box(2.8, .08, 1.2, met, 0, 2.35, -.1)); for (const s of [-1, 1]) g.add(box(.08, 2.35, .08, met, s * 1.35, 1.17, -.6)); const back = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.9), glass); back.position.set(0, 1.25, -.62); g.add(back);
  const side = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.9), glass); side.rotation.y = Math.PI / 2; side.position.set(-1.35, 1.25, -.15); g.add(side);
  g.add(box(1.8, .06, .4, std('#8E6242'), .2, .5, -.4)); for (const s of [-1, 1]) g.add(box(.06, .5, .3, met, .2 + s * .8, .25, -.4));
  const ad = lightPanel(.9, 1.4, '#F2A8C8', .9); ad.position.set(.9, 1.3, -.6); g.add(ad);
  const pole = box(.06, 2.8, .06, met, 1.6, 1.4, .3); g.add(pole); const sg = cut(labelT(['BUS ' + num], { bg: '#C9361F', fg: '#FFFFFF', size: 90, w: 420, h: 150 }), .55, .2); sg.position.set(1.6, 2.6, .34); g.add(sg);
  g.position.set(x, 0, z); c.add(g); return g; };
const quiosco = (c, x, z) => { const g = new THREE.Group(); g.add(box(1.7, 2.1, 1.2, std('#2E7D6A', { roughness: .6 }), 0, 1.05, 0)); g.add(box(1.9, .1, 1.5, std('#C9361F'), 0, 2.2, .15)); const ven = lightPanel(1.2, .7, '#FFE9B8', 1.2); ven.position.set(0, 1.35, .61); g.add(ven);
  const R = rng(3); for (let i = 0; i < 8; i++) g.add(box(.22, .3, .02, std(['#F2C14E', '#E8667F', '#4A86C7', '#5FB04A'][i % 4]), -.7 + (i % 4) * .46, .55 + Math.floor(i / 4) * .36, .62, false));
  const sg = cut(labelT(['QUIOSCO'], { bg: '#FBF7EC', fg: '#2E7D6A', size: 90, w: 520, h: 150 }), .9, .26); sg.position.set(0, 2.42, .75); g.add(sg); g.position.set(x, 0, z); c.add(g); return g; };
AMBS.parada = (c, o = {}) => { AMBS.barrio(c, { dusk: !o.dia, ...o }); marquesina(c, o.enfrente ? .4 : -1.0, -.85, o.enfrente ? '27' : '14'); if (!o.enfrente) quiosco(c, 3.6, -.9); const ins = cartel(['INSTITUTO'], 2.4, { bg: '#2F5A9A', fg: '#FFFFFF' }); ins.position.set(-4.5, 3.6, -2.2); c.add(ins);
  for (const x of [-6, 6]) { const p = new THREE.Group(); p.add(box(.08, 3.6, .08, std('#3A3E48', { metalness: .6 }), 0, 1.8, 0)); const l = glowSprite('#FFE2A8', .7, .9); l.position.y = 3.6; p.add(l); p.position.set(x, 0, .9); c.add(p); }
  const fl = new THREE.PointLight('#FFD9A0', 6, 8, 1.4); fl.position.set(-1, 2.6, .4); c.add(fl); };
// patio del instituto (día)
AMBS.patio = (c, o = {}) => { c.background = new THREE.Color('#9FC8E8'); c.fog = new THREE.FogExp2('#CFE0EE', .02); sky(c, -100, 400, 200, [[0, '#6FA7D8'], [.6, '#CFE0E8'], [1, '#FFE7BE']]);
  c.add(tileFloor(40, 40, '#C8BCA8', '#B8AC98', 20)); c.add(box(30, 6, .4, std('#E8D2B0'), 0, 3, -5.5)); for (let i = 0; i < 9; i++) for (let r = 0; r < 2; r++) { const w = lightPanel(1.2, .9, '#BFE0F0', .4); w.position.set(-8 + i * 2, 2.2 + r * 2.0, -5.28); c.add(w); }
  const ins = cartel(['INSTITUTO'], 2.6, { bg: '#2F5A9A', fg: '#FFFFFF' }); ins.position.set(0, 5.3, -5.25); c.add(ins); canasta(c, -5.5, -5.1); canasta(c, 5.5, -5.1);
  for (const x of [-8, 8]) tree(c, x, -3.5, 1.2, ['#2E4F2C', '#3B6636', '#55813F', '#A9B65A'], Math.abs(x)); c.add(new THREE.HemisphereLight('#E9EEFF', '#6A5A4A', 1.05)); c.add(sunLight('#FFF0D8', 2.6, [-10, 14, 10], 14, 50)); };

// ---------- personajes ----------
const YK = (o = {}) => YO({ outfit: 'hero', glow: .1, eyes: [[0, 'look']], ...o });
const EK = (o = {}) => ELLA({ outfit: 'amarelo', eyes: [[0, 'look']], ...o });
const AMIK = (o = {}) => AMIGOB(o);
const SENORA = (o = {}) => H({ outfit: 'rosa', hair: 'bun', hairc: '#B8B8C0', glasses: true, glow: 0, tint: '#F0D2B8', ...o });
const AMIGAS = (o = {}) => [CHICO(5, { x: 1.3, z: -.3, eyes: [[0, 'happy']], talk: [[0, 2]], ...o }), CHICO(2, { x: 2.3, z: -.5, eyes: [[0, 'happy']], ...o })];
const besoP = (dir) => (k) => k.pose({ armL: dir > 0 ? [12, 8] : [40, 30], armR: dir > 0 ? [40, 30] : [12, 8], lean: dir * -9, head: dir * -10 });
const estatua = (k) => k.pose({ armL: [6, 4], armR: [6, 4] });
// ---------- props ----------
const busX = (c, x, z = 2.8) => { const b = busA(); b.position.set(x, 0, z); c.add(b); return b; };
const notaKT = (lines, col = '#2A2A34') => canvasTex(700, 700, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 700, 700); x.strokeStyle = '#B8CCE8'; x.lineWidth = 3; for (let i = 1; i < 12; i++) { x.beginPath(); x.moveTo(0, i * 58); x.lineTo(700, i * 58); x.stroke(); } x.strokeStyle = '#E8A0A0'; x.beginPath(); x.moveTo(70, 0); x.lineTo(70, 700); x.stroke(); x.fillStyle = col; x.font = '700 64px Caveat'; x.textAlign = 'left'; lines.forEach((l, i) => x.fillText(l, 95, 110 + i * 76)); });
const notaG = (c, lines, w, pos) => { const m = cut(notaKT(lines), w, w); m.position.set(...pos); m.renderOrder = 6; c.add(m); return m; };
// tarjeta de prueba
const pruebaT = (n, l1, l2 = '') => canvasTex(800, 460, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 800, 460, 30); x.fill(); x.fillStyle = '#2F5A9A'; x.beginPath(); x.roundRect(0, 0, 800, 120, [30, 30, 0, 0]); x.fill(); x.fillStyle = '#FFFFFF'; x.font = '900 64px Inter'; x.textAlign = 'center'; x.fillText('PRUEBA Nº ' + n, 400, 84); x.fillStyle = '#2A2A34'; x.font = '900 62px Inter'; x.fillText(l1, 400, 260); x.font = '800 50px Inter'; x.fillStyle = '#2F5A9A'; x.fillText(l2, 400, 360); });
const prueba = (c, n, l1, l2, w, pos) => { const m = cut(pruebaT(n, l1, l2), w, w * .575); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// pantalla con un accidente (dibujo)
const choqueT = (glass = false) => canvasTex(1024, 576, (x) => { x.fillStyle = '#9FC8E8'; x.fillRect(0, 0, 1024, 576); x.fillStyle = '#55545C'; x.fillRect(0, 330, 1024, 246); x.fillStyle = '#F2F0E6'; for (let i = 0; i < 8; i++) x.fillRect(i * 140, 448, 80, 10);
  const car = (cx, col, r) => { x.save(); x.translate(cx, 380); x.rotate(r); x.fillStyle = col; x.beginPath(); x.roundRect(-130, -50, 260, 70, 18); x.fill(); x.beginPath(); x.roundRect(-75, -100, 150, 60, 20); x.fill(); x.fillStyle = '#BFE0F0'; x.fillRect(-60, -90, 55, 40); x.fillRect(5, -90, 55, 40); x.fillStyle = '#1A1A24'; x.beginPath(); x.arc(-80, 25, 26, 0, 7); x.arc(80, 25, 26, 0, 7); x.fill(); x.restore(); };
  car(380, '#E8344A', -.06); car(640, '#4A86C7', .08); x.fillStyle = '#F2C14E'; x.font = '900 90px Inter'; x.textAlign = 'center'; x.fillText('¡PUM!', 512, 250);
  if (glass) { x.fillStyle = '#E8F6FF'; const R = rng(4); for (let i = 0; i < 26; i++) { x.save(); x.translate(400 + R() * 260, 470 + R() * 70); x.rotate(R() * 6); x.beginPath(); x.moveTo(0, 0); x.lineTo(14, 4); x.lineTo(5, 16); x.fill(); x.restore(); } } });
const teleK = (c, glass, w, pos) => { const g = new THREE.Group(); g.add(box(w * 1.06, w * .6, .08, std('#1A1A24'), 0, 0, 0, false)); const s = new THREE.Mesh(new THREE.PlaneGeometry(w, w * .5625), new THREE.MeshBasicMaterial({ map: choqueT(glass), toneMapped: false })); s.position.z = .045; g.add(s); g.position.set(...pos); c.add(g); return g; };
// curva del olvido
const curvaT = (k = 1) => canvasTex(900, 560, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 900, 560, 30); x.fill(); x.fillStyle = '#2A2A34'; x.font = '900 44px Inter'; x.textAlign = 'center'; x.fillText('LA CURVA DEL OLVIDO', 450, 62); x.strokeStyle = '#8A90A0'; x.lineWidth = 4; x.beginPath(); x.moveTo(90, 90); x.lineTo(90, 460); x.lineTo(840, 460); x.stroke();
  const P = [[0, 100], [.33, 58], [1, 44], [9, 36], [24, 33]]; const X = (h) => 90 + Math.log(1 + h * 3) / Math.log(73) * 740, Y = (v) => 460 - v * 3.5; x.strokeStyle = '#E8344A'; x.lineWidth = 9; x.beginPath(); const N = 60; for (let i = 0; i <= N * k; i++) { const h = 24 * Math.pow(i / N, 2.2); let v = 100; for (let j = 1; j < P.length; j++) if (h <= P[j][0]) { const [h0, v0] = P[j - 1], [h1, v1] = P[j]; v = v0 + (v1 - v0) * (h - h0) / (h1 - h0); break; } if (h > 24) v = 33; i ? x.lineTo(X(h), Y(v)) : x.moveTo(X(h), Y(v)); } x.stroke();
  x.font = '800 30px Inter'; x.fillStyle = '#2A2A34'; x.fillText('AHORA', X(0) + 20, 505); x.fillText('1 HORA', X(1), 505); x.fillText('1 DÍA', X(24) - 20, 505); if (k > .55) { x.fillStyle = '#E8344A'; x.font = '900 40px Inter'; x.fillText('-56 %', X(1) + 10, Y(44) - 26); } });
// detalles vs. seguridad (Duke)
const dukeT = (k = 1) => canvasTex(900, 560, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 900, 560, 30); x.fill(); x.fillStyle = '#2A2A34'; x.font = '900 42px Inter'; x.textAlign = 'center'; x.fillText('CON EL TIEMPO…', 450, 62); x.strokeStyle = '#8A90A0'; x.lineWidth = 4; x.beginPath(); x.moveTo(90, 100); x.lineTo(90, 450); x.lineTo(840, 450); x.stroke();
  const ln = (f, col) => { x.strokeStyle = col; x.lineWidth = 9; x.beginPath(); for (let i = 0; i <= 50 * k; i++) { const t = i / 50; const px = 90 + t * 740, py = f(t); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); };
  ln((t) => 140 + t * 4, '#6A3AB8'); ln((t) => 140 + 250 * (1 - Math.exp(-t * 2.2)), '#E8344A'); x.font = '900 34px Inter'; x.textAlign = 'right'; x.fillStyle = '#6A3AB8'; x.fillText('SEGURIDAD', 830, 125); if (k > .6) { x.fillStyle = '#E8344A'; x.fillText('DETALLES CORRECTOS', 830, 375); } x.fillStyle = '#2A2A34'; x.font = '800 28px Inter'; x.textAlign = 'center'; x.fillText('1 DÍA', 120, 495); x.fillText('32 SEMANAS', 790, 495); });
const grafico = (c, texF, w, pos) => { const T = [0, .25, .5, .75, 1].map((k) => texF(k)); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 560 / 900), new THREE.MeshBasicMaterial({ map: T[0], transparent: true, toneMapped: false })); m.position.set(...pos); m.renderOrder = 5; c.add(m); return (v) => { m.material.map = T[Math.max(0, Math.min(4, Math.round(v * 4)))]; m.material.needsUpdate = true; }; };
// sílabas sin sentido
const silaba = (c, t, w, pos) => { const m = cut(labelT([t], { bg: '#FBF7EC', fg: '#2A2A34', size: 110, w: 420, h: 200 }), w, w * .48); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// calendario de fecha
const fechaT = (d1, d2) => canvasTex(400, 440, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 400, 440, 26); x.fill(); x.fillStyle = '#C9361F'; x.beginPath(); x.roundRect(0, 0, 400, 120, [26, 26, 0, 0]); x.fill(); x.fillStyle = '#fff'; x.font = '900 60px Inter'; x.textAlign = 'center'; x.fillText(d2, 200, 85); x.fillStyle = '#2A2A34'; x.font = '900 190px Inter'; x.fillText(d1, 200, 330); });
const fecha = (c, d1, d2, w, pos) => { const m = cut(fechaT(d1, d2), w, w * 1.1); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// cámaras
const PC = [[0, 1.6, 4.8], [-.3, 1.35, .2], [0, 1.55, 4.3], [-.3, 1.35, .2]];
const PW = [[1.0, 2.2, 8.6], [0, 1.4, -.5], [.4, 2.0, 7.8], [0, 1.4, -.5]];
const KC = (x = 0, z = .2, d = 3.0) => GC(x, z, d);

// ===================== REGALO DE NAVIDAD: escenarios y ayudas =====================
// árbol de Navidad pequeño con luces
const arbolN = (c, x, z, s = 1) => { const g = new THREE.Group(); g.add(box(.3 * s, .3 * s, .3 * s, std('#C9361F'), 0, .15 * s, 0)); g.add(box(.08 * s, .3 * s, .08 * s, std('#6A4224'), 0, .4 * s, 0));
  [[.55, .6, .55], [.45, .55, .95], [.32, .45, 1.3]].forEach(([r, h, y]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r * s, h * s, 14), std('#2E7D4A', { roughness: .8 })); m.position.y = y * s; m.castShadow = true; g.add(m); });
  const st = cut(wordTex('★', '#F2C14E', 160), .3 * s, .24 * s); st.position.y = 1.62 * s; g.add(st); const L = []; const R = rng(3);
  for (let i = 0; i < 16; i++) { const a = R() * 6.28, y = .45 + R() * 1.0, r = (1.4 - y) * .42; const l = glowSprite(['#FF5A5A', '#F2C14E', '#5AC8FF', '#FFFFFF'][i % 4], .12 * s, .9); l.position.set(Math.cos(a) * r * s, y * s, Math.sin(a) * r * s + .05); g.add(l); L.push(l); }
  g.position.set(x, 0, z); c.add(g); g.userData.L = L; return g; };
// espumillón: cadena de brillos
const espumillon = (c, x0, x1, y, z, col = '#F2C14E', sag = .18) => { const n = 26; for (let i = 0; i <= n; i++) { const f = i / n; const g = glowSprite(i % 2 ? col : '#E8344A', .14, .85); g.position.set(x0 + (x1 - x0) * f, y - Math.sin(f * Math.PI) * sag, z); c.add(g); } };
const copoT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.strokeStyle = '#FFFFFF'; x.lineWidth = 14; x.lineCap = 'round'; for (let i = 0; i < 6; i++) { x.save(); x.translate(128, 128); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -100); x.moveTo(0, -60); x.lineTo(-25, -85); x.moveTo(0, -60); x.lineTo(25, -85); x.stroke(); x.restore(); } });
// clase decorada de Navidad
AMBS.aulaN = (c, o = {}) => { AMBS.aula(c, o); espumillon(c, -2.2, 2.2, 3.25, -3.3); espumillon(c, -6, -2.4, 3.5, -3.3, '#5FB04A'); espumillon(c, 2.4, 6, 3.5, -3.3, '#5FB04A'); arbolN(c, -3.0, -2.6, 1.1);
  const ct = copoT(); for (const [x, y] of [[3.2, 2.8], [3.9, 2.2], [4.5, 2.9], [-4.2, 2.4], [-4.8, 1.9]]) { const m = cut(ct, .5, .5); m.position.set(x, y, -3.4); m.castShadow = false; c.add(m); }
  const pz = cut(labelT(['¡FELICES FIESTAS!'], { bg: '#C9361F', fg: '#FFFFFF', size: 90, w: 900, h: 150 }), 2.4, .4); pz.position.set(0, 3.7, -3.35); c.add(pz); calida(c, [0, 2.6, 1.0], 4, 8); };
// patio en otoño (flashback) y patio nevado (final)
AMBS.patioN = (c, o = {}) => { AMBS.patio(c, o); if (o.otono) { const R = rng(7); for (let i = 0; i < 60; i++) { const h = box(.12, .01, .08, std(['#E8843E', '#C9361F', '#F2C14E'][i % 3]), (R() - .5) * 12, .012, (R() - .5) * 6, false); h.rotation.y = R() * 3; c.add(h); } bancoP(c, .3, -.6, 2.0); }
  if (o.nieve) { const s = box(40, .03, 40, std('#F4F6FA', { roughness: .9 }), 0, .015, 0); s.receiveShadow = true; c.add(s); c.background = new THREE.Color('#B8C8DC'); c.fog = new THREE.FogExp2('#D8E2EE', .05); } };
// ---------- personajes ----------
const YR = (o = {}) => YK({ eyes: [[0, 'look']], ...o });
const ER = (o = {}) => EK({ eyes: [[0, 'look']], ...o });
const PROFE2 = (o = {}) => H({ outfit: 'terno3', hair: 'bob', hairc: '#6A4224', lash: true, glasses: true, glow: 0, tint: '#F0D2B8', ...o });
const GORRO = (mk0, col) => (o = {}) => { const p = o.pose; return mk0({ ...o, pose: (k, u) => { gorroK(k, col); p ? p(k, u) : k.pose(); } }); };
// compañeros sentados (con gorros)
const PUESTOS = [[-1.9, -.3], [1.9, -.3], [-1.9, -1.6], [0, -1.6], [1.9, -1.6], [-3.4, -.9], [3.4, -.9]];
const mesasN = (c) => { pupitres(c, PUESTOS.map(([x]) => x).filter((x, i, A) => A.indexOf(x) === i), -.3); pupitres(c, [-1.9, 0, 1.9], -1.6); pupitres(c, [0], .25); };
const CLASE30 = (look = 'look', eyes) => PUESTOS.map(([x, z], i) => SENTA((o) => (i % 2 ? GORRO(CHICO, '#E8344A')(i + 1, o) : CHICO(i + 1, o)), x, z, { eyes: eyes ? eyes(i) : [[0, look]] }));
// ---------- props ----------
// paquete rojo mal envuelto (con celo)
const paquete = (c, s = .42) => { const g = new THREE.Group(); const m = box(s, s * .55, s * .7, std('#C9361F', { roughness: .85 }), 0, 0, 0); m.rotation.z = .04; g.add(m); const R = rng(5);
  for (let i = 0; i < 7; i++) { const t = box(s * (.3 + R() * .5), .004, s * .09, new THREE.MeshStandardMaterial({ color: '#F4F8FF', transparent: true, opacity: .7, roughness: .1 }), (R() - .5) * s * .4, s * .28, (R() - .5) * s * .5, false); t.rotation.y = R() * 3; g.add(t); }
  g.add(box(s * 1.02, s * .57, s * .08, std('#F2C14E'), 0, 0, 0)); const l = new THREE.Mesh(new THREE.TorusGeometry(s * .12, s * .035, 8, 14), std('#F2C14E')); l.position.y = s * .3; l.rotation.z = .5; g.add(l); c.add(g); return g; };
// bufanda verde y roja hecha a mano (en el cuello)
const bufT = () => canvasTex(256, 512, (x) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#C9361F' : '#3E8A4A'; x.fillRect(0, i * 32 + (i % 3) * 3, 256, 34); } x.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(40 + (i * 67) % 200, 30 + i * 52, 7, 0, 7); x.fill(); } x.fillStyle = '#F4F0E4'; x.beginPath(); x.ellipse(128, 440, 50, 34, 0, 0, 7); x.fill(); x.fillStyle = '#8A5A34'; x.beginPath(); x.ellipse(128, 440, 34, 22, 0, 0, 7); x.fill(); });
const bufandaOn = (k, col) => { if (k.buf) return k.buf; const g = new THREE.Group(); const mt = new THREE.MeshStandardMaterial({ map: bufT(), roughness: .95 }); const r = new THREE.Mesh(new THREE.TorusGeometry(.14, .055, 10, 20), col ? std(col) : mt); r.rotation.x = Math.PI / 2; r.scale.set(1, .8, 1); g.add(r);
  const a = new THREE.Mesh(new THREE.BoxGeometry(.11, .42, .04), col ? std(col) : mt); a.position.set(.06, -.24, .12); a.rotation.z = .08; g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(.08, .3, .04), col ? std(col) : mt); b.position.set(-.05, -.18, .13); b.rotation.z = -.12; g.add(b);
  g.position.set(0, .02, 0); k.torso.add(g); k.buf = g; return g; };
// bufanda suelta (dentro del paquete / en las manos)
const bufandaS = (c, w = .9) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w * .28, w), new THREE.MeshStandardMaterial({ map: bufT(), roughness: .95, side: THREE.DoubleSide })); m.rotation.z = Math.PI / 2; c.add(m); return m; };
const etiquetaT = (txt) => canvasTex(600, 300, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(10, 10, 580, 280, 24); x.fill(); x.strokeStyle = '#C9361F'; x.lineWidth = 6; x.setLineDash([16, 10]); x.strokeRect(26, 26, 548, 248); x.setLineDash([]); x.fillStyle = '#2A2A34'; x.font = '700 54px Caveat'; x.textAlign = 'center'; txt.forEach((l, i) => x.fillText(l, 300, 120 + i * 70)); });
const chocolatina = (c, s = 1) => { const g = new THREE.Group(); const m = box(.26 * s, .1 * s, .03 * s, std('#6A3AB8', { roughness: .5 }), 0, 0, 0); m.rotation.z = .1; g.add(m); const t = cut(labelT(['CHOCO'], { bg: '#6A3AB8', fg: '#F2C14E', size: 80, w: 360, h: 120 }), .2 * s, .066 * s); t.position.z = .017 * s; g.add(t); c.add(g); return g; };
const lata = (c, col = '#C9361F') => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .13, 16), std(col, { metalness: .5, roughness: .3 })); c.add(m); return m; };
const boletoT = () => canvasTex(400, 200, (x) => { x.fillStyle = '#F2C14E'; x.fillRect(0, 0, 400, 200); x.strokeStyle = '#2A2A34'; x.setLineDash([10, 8]); x.lineWidth = 4; x.strokeRect(12, 12, 376, 176); x.setLineDash([]); x.fillStyle = '#2A2A34'; x.font = '900 52px Inter'; x.textAlign = 'center'; x.fillText('RIFA', 200, 90); x.font = '700 40px Inter'; x.fillText('Nº 027', 200, 150); });
const cuadroT = (col) => canvasTex(400, 300, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 400, 300); x.fillStyle = col; x.beginPath(); x.arc(140, 150, 80, 0, 7); x.fill(); x.fillStyle = '#4A86C7'; x.fillRect(200, 60, 140, 180); x.strokeStyle = '#8E6242'; x.lineWidth = 22; x.strokeRect(0, 0, 400, 300); });
const precioT = (t) => canvasTex(300, 160, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.moveTo(60, 10); x.lineTo(290, 10); x.lineTo(290, 150); x.lineTo(60, 150); x.lineTo(10, 80); x.closePath(); x.fill(); x.fillStyle = '#2A2A34'; x.font = '900 64px Inter'; x.textAlign = 'center'; x.fillText(t, 175, 100); });
const sobreR = (c, w, pos, txt) => { const m = cut(canvasTex(600, 400, (x) => { x.fillStyle = '#F4ECD6'; x.fillRect(0, 0, 600, 400); x.strokeStyle = '#B8A880'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 0); x.lineTo(300, 200); x.lineTo(600, 0); x.stroke(); x.fillStyle = '#2E7D4A'; x.font = '900 110px Inter'; x.textAlign = 'center'; x.fillText(txt, 300, 330); }), w, w * 2 / 3); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// nieve que cae
const nieve = (c, n = 400, bx = [-6, 6, 0, 5, -4, 4]) => { const [x0, x1, y0, y1, z0, z1] = bx; const R = rng(11); const P = []; for (let i = 0; i < n; i++) { const g = glowSprite('#FFFFFF', .05 + R() * .05, .9); c.add(g); P.push([g, x0 + (x1 - x0) * R(), R(), z0 + (z1 - z0) * R(), R() * 6]); } return (u) => P.forEach(([g, x, f, z, ph]) => { g.position.set(x + Math.sin(u + ph) * .2, y1 - ((f + u * .12) % 1) * (y1 - y0), z); }); };
// cámaras y textos
const AC = (x = 0, z = .2, d = 3.0) => GC(x, z, d);
const LR = (x = 0, z = .2) => [x, 2.22, z];
const MADRE = (o = {}) => H({ outfit: 'terno3', hair: 'bun', hairc: '#6A6A70', glasses: true, glow: 0, tint: '#F0D2B8', ...o });
const AULN = (o = {}) => ({ amb: 'aulaN', fov: 32, look: { ...LK.dia, bloom: .25 }, ...o });
const SEP = { exposure: .98, vig: .72, bloom: .2 };
const lupaG = (c) => { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(.12, .02, 8, 24), std('#3A2A1A')); g.add(r); const gl0 = new THREE.Mesh(new THREE.CircleGeometry(.12, 24), new THREE.MeshStandardMaterial({ color: '#BFE0FF', transparent: true, opacity: .3, roughness: .1 })); g.add(gl0); const h = box(.035, .2, .035, std('#3A2A1A'), .12, -.17, 0); h.rotation.z = .6; g.add(h); c.add(g); return g; };

// ===================== DESPERTÓ CREYENDO QUE ERES SU NOVIO: escenarios y ayudas =====================
const SZN = -1.15;
// ventana de noche: carretera con farolas y luces de la ciudad
const nocheT = () => { const t = canvasTex(1024, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#0A0E24'); g.addColorStop(1, '#27264A'); x.fillStyle = g; x.fillRect(0, 0, 1024, 256); const R = rng(4);
  for (let i = 0; i < 26; i++) { const bx = i * 40 + R() * 20, h = 40 + R() * 90; x.fillStyle = '#151830'; x.fillRect(bx, 256 - h - 40, 34, h); x.fillStyle = '#FFD98A'; for (let j = 0; j < 8; j++) if (R() > .55) x.fillRect(bx + 4 + (j % 3) * 10, 256 - h - 34 + Math.floor(j / 3) * 14, 6, 8); }
  for (let i = 0; i < 10; i++) { const cx = i * 104 + 30; x.fillStyle = '#5A5A6A'; x.fillRect(cx, 120, 4, 100); const gr = x.createRadialGradient(cx + 2, 120, 2, cx + 2, 120, 40); gr.addColorStop(0, 'rgba(255,220,150,.95)'); gr.addColorStop(1, 'rgba(255,220,150,0)'); x.fillStyle = gr; x.beginPath(); x.arc(cx + 2, 120, 40, 0, 7); x.fill(); }
  x.fillStyle = '#202230'; x.fillRect(0, 222, 1024, 34); }); t.wrapS = THREE.RepeatWrapping; t.repeat.x = 1.6; return t; };
// autobús por dentro, de noche (vista lateral): asientos dobles en x -2.5, 0, 2.5
const BUSN = (c, o = {}) => { c.background = new THREE.Color('#0E1018'); c.add(box(14, 3.4, .1, std('#B8B2A6'), 0, 1.7, -1.8)); const t = nocheT(); const w = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.1), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); w.position.set(0, 1.85, -1.74); c.add(w);
  for (const x of [-5, -2.5, -.95, .95, 2.5, 5]) c.add(box(.12, 1.2, .05, std('#9A9488'), x, 1.85, -1.72));
  for (const x of [-2.5, 0, 2.5]) { c.add(box(1.8, .45, .45, std(o.dream ? '#B85A9A' : '#2F5A9A'), x, .35, -1.5)); c.add(box(1.8, .9, .14, std(o.dream ? '#9A4A86' : '#24467A'), x, .95, -1.6)); c.add(box(.06, .1, .4, std('#2A2A34'), x, .62, -1.45)); }
  c.add(box(14, .02, 4, std('#3A3C44'), 0, .01, 0)); c.add(box(14, .08, .3, std('#5A5C66'), 0, 2.95, -1.5));
  for (const x of [-3, 0, 3]) { const l = lightPanel(.8, .1, '#FFE2B0', 1.1); l.position.set(x, 2.9, -1.34); c.add(l); }
  calida(c, [0, 2.6, .6], o.k ?? 2.2, 6); const fl = new THREE.PointLight('#7A8AD8', 1.2, 8, 1.5); fl.position.set(0, 1.8, 2.5); c.add(fl);
  if (o.dream) { c.fog = new THREE.FogExp2('#F2B8D8', .05); }
  return (u, sp = 1) => { t.offset.x = u * .09 * sp; }; };
const BUSNC = [[0, 1.6, 2.6], [0, 1.3, -1.2], [0, 1.55, 2.25], [0, 1.3, -1.2]];   // los dos
const BUSNCC = [[0, 1.6, 1.85], [0, 1.5, -1.2], [0, 1.58, 1.65], [0, 1.5, -1.2]]; // los dos, más cerca
const CY0 = (x, k = 1.9) => [[x, 1.55, -1.15 + k + .3], [x, 1.47, -1.15], [x, 1.53, -1.15 + k], [x, 1.47, -1.15]]; // uno solo
const BLK = { exposure: 1.02, bloom: .3, vig: .6 };
const BUSL = (o = {}) => ({ amb: 'gris', fov: 32, look: BLK, ...o });
// personajes en el autobús
const YN = (o = {}) => YK({ x: -.4, z: SZN, y: SY, ...o, pose: SENT(o.pose) });
const EN = (o = {}) => EK({ x: .4, z: SZN, y: SY, ...o, pose: SENT(o.pose) });
// apoyada en tu hombro (k = 0..1)
const apoyaN = (k0) => (k, u) => k.pose({ armL: [8, 6], armR: [8, 6], lean: 12 * k0, head: 14 * k0 });
const enHombro = (k0) => [.4 - .06 * k0, SY - .03 * k0, SZN];
// cogidos de la mano (yo: brazo derecho hacia ella; ella: brazo izquierdo hacia mí)
const manoY = (k) => k.pose({ armL: [8, 6], armR: [32, -18] });
const manoE = (k) => k.pose({ armL: [32, -18], armR: [8, 6] });
// capucha (sudadera amarilla)
const capuchaOn = (k, v = 1) => { if (!k.cap) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(.44, 24, 16, 0, Math.PI * 2, 0, Math.PI * .58), std('#F2C230', { roughness: .85 })); m.rotation.x = -.5; g.add(m); const r = new THREE.Mesh(new THREE.TorusGeometry(.36, .05, 8, 24, Math.PI * 1.1), std('#E0AE20', { roughness: .85 })); r.rotation.z = -Math.PI * .05; r.position.set(0, .02, .2); g.add(r); g.position.set(0, .03, -.12); k.head.add(g); k.cap = g; } k.cap.visible = v > .02; k.cap.position.y = .03 + (1 - v) * .35; k.cap.scale.setScalar(.85 + .15 * v); };
// autobús por el pasillo (desde delante): filas de asientos dobles, pasajeros mirando hacia delante
const FILAS = [1.0, -.3, -1.6, -2.9, -4.2];
const PLZ = [-1.3, -.7, .7, 1.3];
const BUSP = (c, o = {}) => { c.background = new THREE.Color('#0E1018'); c.add(box(4, .02, 14, std('#3A3C44'), 0, .01, -1.5)); c.add(box(.6, .021, 14, std('#5A4A3A'), 0, .012, -1.5));
  for (const s of [-1, 1]) { c.add(box(.1, 3.2, 14, std('#B8B2A6'), s * 1.9, 1.6, -1.5)); const w = new THREE.Mesh(new THREE.PlaneGeometry(12, 1.0), new THREE.MeshBasicMaterial({ map: nocheT(), toneMapped: false })); w.rotation.y = -s * Math.PI / 2; w.position.set(s * 1.84, 1.85, -1.5); c.add(w); }
  c.add(box(4, .1, 14, std('#8A8478'), 0, 3.1, -1.5)); for (const z of [-4, -1.5, 1]) { const l = lightPanel(.12, 1.2, '#FFE2B0', 1.0); l.rotation.x = -Math.PI / 2; l.position.set(0, 3.04, z); c.add(l); }
  for (const z of FILAS) for (const s of [-1, 1]) { c.add(box(1.25, .42, .55, std('#2F5A9A'), s * 1.0, .35, z)); c.add(box(1.25, 1.0, .12, std('#24467A'), s * 1.0, .95, z - .32)); }
  const bk = box(4, 3.2, .1, std('#9A9488'), 0, 1.6, -5.2); c.add(bk); const bw = lightPanel(2.6, .9, '#1A1E3A', .6); bw.position.set(0, 1.9, -5.14); c.add(bw);
  calida(c, [0, 2.6, 0], 2.4, 8); calida(c, [0, 2.6, -3.5], 2.0, 6); };
// pasajeros: n plazas (filas x 4) menos la de los protagonistas (fila 1, lado derecho)
const PASAJ = (eyes = () => [[0, 'look']], pose) => { const A = []; let i = 0; FILAS.forEach((z, r) => PLZ.forEach((x) => { if (r === 1 && x > 0) return; const j = i++; A.push((j % 2 ? MUJ : (k, o) => CHICO(k, o))(j + 1, { x, z: z + .05, y: SY, eyes: eyes(j), pose: SENT(pose ? (k, u) => pose(k, u, j) : null) })); })); return A; };
const PROT = (o = {}) => [YK({ x: .7, z: -.25, y: SY, eyes: o.ey || [[0, 'look']], pose: SENT(o.py) }), EK({ x: 1.3, z: -.25, y: SY, eyes: o.ee || [[0, 'look']], pose: SENT(o.pe) })];
const CPAS = [[0, 2.95, 4.4], [0, 1.15, -1.8], [0, 2.85, 3.9], [0, 1.15, -1.8]];
const BUSPL = (o = {}) => ({ amb: 'gris', fov: 36, look: BLK, blur: 4, ...o, x: (c, A) => { BUSP(c); const X = o.x ? o.x(c, A) : null; return (u, cam) => { if (X) X(u, cam); }; } });
const LP = [0, 2.25, -.3];
// escenas en el autobús lateral
const BUSS = (o = {}) => BUSL({ ...o, x: (c, A) => { const b = BUSN(c, o.bo || {}); const X = o.x ? o.x(c, A) : null; return (u, cam) => { b(u, o.sp ?? 1); if (X) X(u, cam); }; } });
const LBN = [0, 2.12, -1.05];
// edificio que se enciende piso a piso
const edificio = (c, pos, pisos = 6, col = 4) => { const g = new THREE.Group(); g.add(box(col * .5 + .2, pisos * .5 + .2, .5, std('#4A4C5A'), 0, (pisos * .5 + .2) / 2, 0)); const W = []; for (let p = 0; p < pisos; p++) { const F = []; for (let j = 0; j < col; j++) { const on = lightPanel(.34, .32, '#FFD98A', 1.4); on.position.set((j - (col - 1) / 2) * .5, .35 + p * .5, .28); g.add(on); const off = box(.34, .32, .01, std('#1E2030'), (j - (col - 1) / 2) * .5, .35 + p * .5, .255, false); g.add(off); F.push(on); } W.push(F); }
  g.position.set(...pos); c.add(g); return (k) => W.forEach((F, p) => F.forEach((m) => (m.visible = p < k))); };
// estuche, goma, flan
const estuche = (c, col = '#E8667F') => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .34, 14), std(col)); m.rotation.z = Math.PI / 2; g.add(m); c.add(g); return g; };
const goma = (c) => { const g = box(.09, .03, .05, std('#F4F0E4'), 0, 0, 0, false); g.add(box(.045, .031, .051, std('#4A86C7'), .022, 0, 0, false)); c.add(g); return g; };
const flan = (c, s = 1) => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(.3 * s, .3 * s, .03 * s, 28), std('#FBF7EC')); g.add(p); const f = new THREE.Mesh(new THREE.CylinderGeometry(.15 * s, .2 * s, .16 * s, 28), std('#F2C86A', { roughness: .3 })); f.position.y = .095 * s; g.add(f); const t = new THREE.Mesh(new THREE.CylinderGeometry(.152 * s, .152 * s, .02 * s, 28), std('#8A4A1A', { roughness: .2 })); t.position.y = .18 * s; g.add(t); c.add(g); return g; };
// cronómetro
const crono = (c, pos, w, fn) => contador(c, pos, w, fn, { w: 600, h: 220, size: 130 });
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
// bombilla de idea
const bombi = (c, pos, s = .5) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.2 * s / .5, 20, 14), new THREE.MeshStandardMaterial({ color: '#FFF2A8', emissive: '#FFE070', emissiveIntensity: 1.6 })); g.add(b); g.add(box(.14 * s / .5, .14 * s / .5, .14 * s / .5, std('#8A8A94', { metalness: .6 }), 0, -.24 * s / .5, 0, false)); const gl0 = glowSprite('#FFE890', 1.1 * s / .5, .7); g.add(gl0); g.position.set(...pos); c.add(g); return g; };
// carretera de noche con el autobús
const CARR = (o = {}) => ({ amb: 'barrio', ambo: { night: true }, fov: 34, look: { exposure: 1.05, bloom: .55, vig: .6 }, ...o });
// escenas de sueño
const SUENO = { bloom: .35, bloomT: .88, vig: .45, exposure: 1.04 };
// sala de la abuela
const ABU = (o = {}) => ABUELA({ eyes: [[0, 'look']], ...o });
// recreo: banco
const RECR = (o = {}) => ({ amb: 'patio', fov: 32, look: LK.dia, ...o, x: (c, A) => { bancoP(c, 0, -.5, 2.2); const X = o.x ? o.x(c, A) : null; return (u, cam) => { if (X) X(u, cam); }; } });
const YBn = (o = {}) => SENTA(YK, -.45, -.4, o);
const EBn = (o = {}) => SENTA(EK, .45, -.4, o);
const CBN = [[0, 1.5, 3.4], [0, 1.15, -.4], [0, 1.48, 3.1], [0, 1.15, -.4]];
const LBB = [0, 1.95, -.4];
// laboratorio del sueño
const LABS = (o = {}) => ({ amb: 'labSueno', fov: 32, look: LK.dia, ...o });
const LABE = (o = {}) => ({ amb: 'estudio', fov: 32, look: LK.dia, ...o });
const AULD = (o = {}) => ({ amb: 'aula', fov: 32, look: { ...LK.dia, bloom: .25 }, ...o });

// ===================== ¿Y SI TU CRUSH TE INVITARA A VER NETFLIX?: escenarios y ayudas =====================
// ---- la peli de miedo (canvas 1024x576) ----
const casaSil = (x, cx, by, s = 1) => { x.beginPath(); x.moveTo(cx - 150 * s, by); x.lineTo(cx - 150 * s, by - 120 * s); x.lineTo(cx - 170 * s, by - 120 * s); x.lineTo(cx - 60 * s, by - 210 * s); x.lineTo(cx - 20 * s, by - 180 * s); x.lineTo(cx - 20 * s, by - 250 * s); x.lineTo(cx + 10 * s, by - 250 * s); x.lineTo(cx + 10 * s, by - 160 * s); x.lineTo(cx + 50 * s, by - 190 * s); x.lineTo(cx + 170 * s, by - 110 * s); x.lineTo(cx + 150 * s, by - 110 * s); x.lineTo(cx + 150 * s, by); x.closePath(); x.fill(); };
const ninaSil = (x, cx, by, s = 1) => { x.beginPath(); x.arc(cx, by - 150 * s, 26 * s, 0, 7); x.fill(); x.beginPath(); x.moveTo(cx - 40 * s, by); x.lineTo(cx - 22 * s, by - 125 * s); x.lineTo(cx + 22 * s, by - 125 * s); x.lineTo(cx + 40 * s, by); x.fill(); x.beginPath(); x.moveTo(cx - 26 * s, by - 150 * s); x.lineTo(cx - 34 * s, by - 95 * s); x.lineTo(cx - 16 * s, by - 120 * s); x.fill(); x.beginPath(); x.moveTo(cx + 26 * s, by - 150 * s); x.lineTo(cx + 34 * s, by - 95 * s); x.lineTo(cx + 16 * s, by - 120 * s); x.fill(); x.beginPath(); x.arc(cx + 46 * s, by - 80 * s, 14 * s, 0, 7); x.fill(); x.fillRect(cx + 36 * s, by - 68 * s, 20 * s, 30 * s); };
const peliDraw = (x, kind, u = 0) => { const W = 1024, Hh = 576; x.save();
  if (kind === 'off') { x.fillStyle = '#050507'; x.fillRect(0, 0, W, Hh); x.restore(); return; }
  if (kind === 'menu') { x.fillStyle = '#111116'; x.fillRect(0, 0, W, Hh); x.fillStyle = '#fff'; x.font = '900 46px Inter'; x.textAlign = 'left'; x.fillText('¿QUÉ VEMOS?', 50, 70); const C = [['#E8667F', 'ROMANCE'], ['#F2C14E', 'COMEDIA'], ['#43C4B4', 'ANIMACIÓN'], ['#9A6AE8', 'AVENTURA'], ['#8A1A1A', 'TERROR'], ['#4A86C7', 'CIENCIA'], ['#FF8A3A', 'DEPORTES'], ['#7BC86A', 'NATURALEZA']]; const sel = Math.floor(u * 1.6) % 8;
    C.forEach(([col, t], i) => { const cx = 50 + (i % 4) * 240, cy = 120 + Math.floor(i / 4) * 220; x.fillStyle = col; x.beginPath(); x.roundRect(cx, cy, 215, 190, 16); x.fill(); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(cx, cy + 140, 215, 50); x.fillStyle = '#fff'; x.font = '800 30px Inter'; x.fillText(t, cx + 14, cy + 177); if (i === sel) { x.strokeStyle = '#fff'; x.lineWidth = 8; x.beginPath(); x.roundRect(cx - 4, cy - 4, 223, 198, 18); x.stroke(); } }); x.restore(); return; }
  if (kind === 'terror') { x.fillStyle = '#0A0608'; x.fillRect(0, 0, W, Hh); const g = x.createRadialGradient(512, 260, 20, 512, 260, 420); g.addColorStop(0, '#5A0A10'); g.addColorStop(1, '#0A0608'); x.fillStyle = g; x.fillRect(0, 0, W, Hh); x.fillStyle = '#E8E0D0'; x.font = '900 120px Fraunces'; x.textAlign = 'center'; x.fillText('EL SÓTANO', 512, 300); x.fillStyle = '#C9361F'; x.font = '800 36px Inter'; x.fillText('UNA PELI DE TERROR', 512, 380); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(392, 430, 240, 70, 14); x.fill(); x.fillStyle = '#111'; x.font = '900 38px Inter'; x.fillText('▶  VER', 512, 478); x.restore(); return; }
  if (kind === 'casa' || kind === 'nina') { const g = x.createLinearGradient(0, 0, 0, Hh); g.addColorStop(0, '#120A26'); g.addColorStop(1, '#3A1E4A'); x.fillStyle = g; x.fillRect(0, 0, W, Hh); x.fillStyle = '#F2EED8'; x.beginPath(); x.arc(800, 120, 56, 0, 7); x.fill(); x.fillStyle = '#120A26'; x.beginPath(); x.arc(780, 110, 50, 0, 7); x.fill();
    x.fillStyle = '#0A0612'; x.beginPath(); x.moveTo(0, 470); x.quadraticCurveTo(512, 380, 1024, 470); x.lineTo(1024, 576); x.lineTo(0, 576); x.fill(); casaSil(x, 512, 430, 1.1);
    const fl = .6 + .4 * Math.abs(Math.sin(u * 7) * Math.sin(u * 3.1)); x.fillStyle = `rgba(255,200,110,${fl})`; x.fillRect(470, 300, 40, 50); x.fillRect(560, 310, 34, 44);
    if (kind === 'nina') { x.fillStyle = '#050308'; ninaSil(x, 300, 540, 1.1); } x.restore(); return; }
  if (kind === 'sotano') { x.fillStyle = '#070508'; x.fillRect(0, 0, W, Hh); const sw = Math.sin(u * 2) * 60; const g = x.createRadialGradient(512 + sw, 120, 10, 512 + sw, 260, 360); g.addColorStop(0, 'rgba(255,230,170,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
    x.fillStyle = '#2A2026'; for (let i = 0; i < 7; i++) { x.fillRect(360 + i * 18, 200 + i * 50, 300 - i * 36, 22); } x.fillStyle = '#1A1216'; x.fillRect(470, 40, 84, 150); x.fillStyle = '#F2E0B0'; x.beginPath(); x.arc(512 + sw, 70, 10, 0, 7); x.fill(); x.strokeStyle = '#555'; x.lineWidth = 3; x.beginPath(); x.moveTo(512, 0); x.lineTo(512 + sw, 60); x.stroke(); x.fillStyle = '#050308'; ninaSil(x, 512, 576, .9); x.restore(); return; }
  if (kind === 'susto') { x.fillStyle = Math.floor(u * 14) % 2 ? '#8A0A10' : '#C9361F'; x.fillRect(0, 0, W, Hh); const s = 1 + Math.min(.25, u * .4); x.translate(512, 300); x.scale(s, s); x.fillStyle = '#F2EEE8'; x.beginPath(); x.ellipse(0, 0, 190, 240, 0, 0, 7); x.fill(); x.fillStyle = '#0A0608'; x.beginPath(); x.ellipse(-70, -40, 44, 62, -.2, 0, 7); x.fill(); x.beginPath(); x.ellipse(70, -40, 44, 62, .2, 0, 7); x.fill(); x.beginPath(); x.ellipse(0, 110, 54, 84, 0, 0, 7); x.fill(); x.restore(); return; }
  if (kind === 'puerta') { x.fillStyle = '#0A0710'; x.fillRect(0, 0, W, Hh); x.fillStyle = '#3A2A22'; x.fillRect(380, 80, 260, 470); x.fillStyle = '#1A120E'; const op = Math.max(0, Math.sin(u * 1.2)) * 90; x.fillRect(380, 80, op, 470); x.fillStyle = '#C8A040'; x.beginPath(); x.arc(610, 330, 12, 0, 7); x.fill(); x.restore(); return; }
  if (kind === 'creditos') { x.fillStyle = '#050507'; x.fillRect(0, 0, W, Hh); x.fillStyle = '#E8E0D0'; x.textAlign = 'center'; x.font = '900 110px Fraunces'; x.fillText('FIN', 512, 200 - u * 30); x.font = '600 30px Inter'; x.fillStyle = '#9A98A8'; ['DIRECTORA ............ A. PÉREZ', 'GUION ............ M. LÓPEZ', 'MÚSICA ............ J. RUIZ', 'LA NIÑA ............ S. GIL', 'EL MUÑECO ............ ÉL MISMO'].forEach((l, i) => x.fillText(l, 512, 320 + i * 50 - u * 30)); x.restore(); return; }
  x.restore(); };
const pantalla = (c, pos, w = 2.0, kind0 = 'casa', o = {}) => { const g = new THREE.Group(); const hh = w * 576 / 1024; g.add(box(w + .12, hh + .12, .08, std('#141418', { metalness: .3 }), 0, 0, -.05, false)); const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 576; const x = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); g.add(s); g.position.set(...pos); c.add(g); let last = '';
  g.userData.upd = (u, kind = kind0) => { const q = kind + Math.round(u * 12); if (q === last) return; last = q; peliDraw(x, kind, u); t.needsUpdate = true; }; g.userData.upd(0); return g; };
// ---- salón de noche con sofá grande ----
const SZ0 = .3, SYS = -.2;
const sofaG = (c, w = 3.6, col = '#3A5A9A') => { const g = new THREE.Group(); const m = std(col, { roughness: .9 }); g.add(box(w, .45, .95, m, 0, .4, 0)); g.add(box(w, .75, .22, m, 0, .82, -.42)); for (const s of [-1, 1]) g.add(box(.24, .6, .95, m, s * (w / 2 + .1), .55, 0)); const cm = std('#4A6AAA', { roughness: .9 }); for (let i = 0; i < 3; i++) g.add(box(w / 3 - .06, .1, .8, cm, (i - 1) * w / 3, .67, .05)); g.children.forEach((q) => (q.castShadow = true)); g.position.set(0, 0, SZ0); c.add(g); return g; };
const bolP = (c, s = 1) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.22 * s, .15 * s, .2 * s, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#D8282A', side: THREE.DoubleSide, roughness: .6 })); g.add(b); for (let i = 0; i < 4; i++) { const st = box(.03 * s, .2 * s, .01, std('#FBF7EC'), Math.sin(i * 1.57) * .19 * s, 0, Math.cos(i * 1.57) * .19 * s + .005, false); st.rotation.y = i * 1.57; g.add(st); } const pm = std('#FFF4D8', { roughness: .9 }); const R = rng(9); for (let i = 0; i < 26; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.035 * s, 6, 5), pm); const a = R() * 6.28, r = R() * .17 * s; p.position.set(Math.cos(a) * r, .1 * s + R() * .06 * s, Math.sin(a) * r); g.add(p); } c.add(g); return g; };
// palomitas que salen volando desde p (t0 = momento)
const vuelan = (c, p, n = 22) => { const pm = std('#FFF4D8', { roughness: .9 }); const R = rng(3); const P = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 5), pm); m.visible = false; c.add(m); P.push([m, (R() - .5) * 3.2, 1.6 + R() * 1.6, (R() - .2) * 1.4]); } return (u, t0) => P.forEach(([m, vx, vy, vz]) => { const t = u - t0; m.visible = t > 0; if (t <= 0) return; const tt = Math.min(t, 1.2); const y = p[1] + vy * tt - 4.9 * tt * tt; m.position.set(p[0] + vx * tt, Math.max(.03, y), p[2] + vz * tt); }); };
// luz de la tele (delante de ellos)
const luzTV = (c, col = '#9FB8FF', k = 3.2) => { const l = new THREE.PointLight(col, k, 7, 1.6); l.position.set(0, 1.3, 2.6); c.add(l); return (u, on = 1, col2) => { l.intensity = on * (k + Math.sin(u * 5) * .5 + Math.sin(u * 13) * .3); if (col2) l.color.set(col2); }; };
const apagar = (c, f = .12) => c.traverse((o) => { if (o.isLight) o.intensity *= f; });
// o: { tv: 'on' | 'off' | fn(u)->[on, col], bol: false, dark: 1, x }
const SALP = (o = {}) => ({ amb: 'sala', ambo: { wall: '#4A3E6A', night: true }, fov: 32, look: { exposure: .98, bloom: .3, vig: .62, ...(o.dark ? { exposure: .62, bloom: .2, vig: .8 } : {}) }, ...o,
  x: (c, A, s) => { sofaG(c); if (o.dark) { apagar(c, .1); const m = new THREE.PointLight('#5A6AC8', 1.4, 8, 1.6); m.position.set(1.5, 2.5, 2.2); c.add(m); } const b = o.bol === false ? null : bolP(c); if (b) b.position.set(o.bolX ?? 0, .72, SZ0 + .1); const tv = o.tv === 'off' || o.dark ? null : luzTV(c); const X = o.x ? o.x(c, A, s, b) : null; return (u, cam, t) => { if (tv) { const r = typeof o.tv === 'function' ? o.tv(u) : [1]; tv(u, r[0], r[1]); } if (X) X(u, cam, t); }; } });
// sentados en el sofá: yo a la izquierda, ella a la derecha
const YS = (o = {}) => YK({ x: -1.25, y: SYS, z: SZ0, ...o, pose: SENT(o.pose) });
const ELS = (o = {}) => EK({ x: 1.25, y: SYS, z: SZ0, ...o, pose: SENT(o.pose) });
// cámaras del sofá
const CSW = [[0, 1.6, 5.4], [0, 1.15, SZ0], [0, 1.55, 4.9], [0, 1.15, SZ0]];
const CS2 = (x = 0, dd = 3.2) => [[x, 1.56, SZ0 + dd], [x, 1.3, SZ0], [x, 1.53, SZ0 + dd - .35], [x, 1.3, SZ0]];
const CS1 = (x, dd = 2.4) => [[x + (x < 0 ? .15 : -.15), 1.55, SZ0 + dd], [x, 1.4, SZ0], [x, 1.53, SZ0 + dd - .3], [x, 1.4, SZ0]];
const LS = (x = 0, y = 2.05) => [x, y, SZ0 + .05];
// la tele en plano (solo la pantalla)
const TVP = (kind, o = {}) => ({ amb: 'gris', fov: 30, look: { exposure: 1.0, bloom: .25, vig: .7 }, ...o, cam: o.cam || [[0, 1.5, 3.3], [0, 1.5, 0], [0, 1.5, 3.0], [0, 1.5, 0]],
  x: (c, A, s) => { c.background = new THREE.Color('#08080C'); c.fog = null; const p = pantalla(c, [0, 1.5, 0], 2.6, typeof kind === 'function' ? kind(0) : kind); const X = o.x ? o.x(c, A, s) : null; return (u, cam, t) => { p.userData.upd(u, typeof kind === 'function' ? kind(u) : kind); if (X) X(u, cam, t); }; } });
// mano en el bol
const alBol = (k) => k.pose({ armL: [8, 6], armR: [40, -30] });
const alBolE = (k) => k.pose({ armL: [40, -30], armR: [8, 6] });
// agarrar el brazo (ella, a mi lado)
const agarraE = (k, u) => k.pose({ armL: [60, -50], armR: [60, -60], lean: -8, head: -6, bob: Math.abs(Math.sin(u * 10)) * .01 });
const cojinCara = (k) => k.pose({ armL: [120, 130], armR: [120, 130], head: 6 });
const entreDedos = (k, u) => k.pose({ armL: [128, 140], armR: [110, 120], head: 4 + Math.sin(u * 3) * 2 });
// cojín delante de la cara
const cojinEn = (c, k, col = '#E8667F') => { const m = new THREE.Mesh(new THREE.SphereGeometry(.28, 20, 14), std(col, { roughness: .9 })); m.scale.set(1.2, 1.0, .45); m.castShadow = true; c.add(m); return (on = 1, dy = 0) => { m.visible = on > .5; const v = new THREE.Vector3(); k.head.getWorldPosition(v); m.position.set(v.x, v.y - .12 + dy, v.z + .28); }; };
// madre y hermano
const MAMP = (o = {}) => MUJ(0, { eyes: [[0, 'look']], ...o });
const HERP = (o = {}) => HERM({ eyes: [[0, 'look']], ...o });
// puerta del pasillo (a la derecha del salón)
const puertaS = (c, x = 2.9, z = -1.2) => { const g = new THREE.Group(); g.add(box(1.1, 2.3, .12, std('#2A2230'), 0, 1.15, 0)); g.add(box(1.0, 2.2, .06, std('#110E16'), 0, 1.1, .05, false)); g.position.set(x, 0, z); c.add(g); return g; };
// apagón: ojos y sustos a oscuras
const oscuro = { exposure: .62, bloom: .2, vig: .82 };
// mensajes del móvil de noche (habitación)
const CHP = (msgs, at, o = {}) => CHATO(msgs, { hora: o.hora || '22:00', name: 'MI CRUSH ♥', ...(o.base || {}) }, at, o.extra, o);
// puente del experimento (puente colgante: tablas de z 1 a -29)
const PSAG = (z) => -Math.sin(Math.min(1, Math.max(0, (1 - z) / 30)) * Math.PI) * 1.6;
const ENCU = (o = {}) => MUJ(3, { eyes: [[0, 'happy']], ...o });
const hojaE = (c) => { const m = cut(canvasTex(300, 400, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 300, 400); x.strokeStyle = '#9AA8C8'; x.lineWidth = 4; for (let y = 90; y < 400; y += 40) { x.beginPath(); x.moveTo(20, y); x.lineTo(280, y); x.stroke(); } x.fillStyle = '#2A2A34'; x.font = '900 34px Inter'; x.fillText('ENCUESTA', 60, 50); }), .26, .35); m.renderOrder = 4; c.add(m); return m; };
// chocolate
const chocoP = (c, col = '#5A3420') => { const g = new THREE.Group(); g.add(box(.36, .03, .2, std('#C9361F'), 0, 0, 0, false)); const p = box(.3, .04, .16, std(col, { roughness: .4 }), 0, .03, 0, false); g.add(p); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(box(.085, .012, .065, std(col, { roughness: .3 }), -.1 + i * .1, .056, -.04 + j * .08, false)); c.add(g); return g; };
// estudio de pantalla (laboratorio): sillas una al lado de otra mirando una pantalla
const LABP = (o = {}) => ({ amb: 'estudio', fov: 32, look: { exposure: 1.0, bloom: .25, vig: .55 }, ...o });
// ondas de pulso sincronizadas
const pulsoT = (cols, sync) => canvasTex(900, 420, (x) => { x.fillStyle = 'rgba(16,19,31,.92)'; x.beginPath(); x.roundRect(0, 0, 900, 420, 26); x.fill(); cols.forEach((col, k) => { x.strokeStyle = col; x.lineWidth = 9; x.beginPath(); for (let i = 0; i <= 860; i += 4) { const t = i / 860; const ph = sync ? 0 : k * 1.7; const y = 210 + (k - .5) * (sync ? 22 : 120) + Math.sin(t * 22 + ph) * 46 * Math.sin(t * 3 + ph * .5 + 1.2); if (i === 0) x.moveTo(20 + i, y); else x.lineTo(20 + i, y); } x.stroke(); }); });
const pulsoM = (c, w, pos, sync) => { const m = cut(pulsoT(['#E8667F', '#43C4B4'], sync), w, w * 420 / 900); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };

// ===================== MI CUMPLE: piezas propias =====================
// personajes
const YC2 = (o = {}) => YK({ eyes: [[0, 'look']], ...o });
const EC2 = (o = {}) => EK({ eyes: [[0, 'look']], ...o });
const MAMI = (o = {}) => MUJ(0, { eyes: [[0, 'happy']], ...o });
const PAPA = (o = {}) => H({ outfit: 'terno3', glow: 0, glasses: true, eyes: [[0, 'happy']], ...o });
const ABUE = (o = {}) => H({ outfit: 'roxo', hair: 'old', hairc: '#E8E2D8', glasses: true, lash: true, glow: 0, eyes: [[0, 'happy']], ...o });
const PRIMA = (o = {}) => MUJ(4, { eyes: [[0, 'smug']], ...o });
const PRIMO = (o = {}) => H({ outfit: 'laranja', hair: 'afro', hairc: '#1A1410', glow: 0, eyes: [[0, 'happy']], ...o });
const VECINO = (o = {}) => H({ outfit: 'jaleco', hair: 'old', hairc: '#BFBAB0', glasses: true, glow: 0, eyes: [[0, 'flat']], ...o });
// el que se come los lápices
const lapizM = (c) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .26, 6), std('#F2C14E')); b.rotation.z = Math.PI / 2; g.add(b); const p = new THREE.Mesh(new THREE.ConeGeometry(.018, .05, 6), std('#E8C8A0')); p.rotation.z = -Math.PI / 2; p.position.x = .155; g.add(p); const r = new THREE.Mesh(new THREE.CylinderGeometry(.019, .019, .04, 6), std('#E8667F')); r.rotation.z = Math.PI / 2; r.position.x = -.15; g.add(r); c.add(g); return g; };
const LAPI = (o = {}) => H({ outfit: 'verde', glow: 0, s: .95, eyes: [[0, 'flat']], ...o, pose: (k, u) => { if (!k.lapiz) { const l = lapizM(k.head); l.position.set(.12, -.2, .2); l.rotation.y = .3; k.lapiz = l; } k.lapiz.position.x = .12 + Math.sin(u * 6) * .02; o.pose ? o.pose(k, u) : k.pose(); } });
// salón de fiesta
const FST = { amb: 'sala', ambo: { wall: '#B8607A' }, fov: 32 };
const FSTN = { amb: 'sala', ambo: { wall: '#B8607A', night: true }, fov: 32 };
const FX = (c, o = {}) => FIESTA(c, { globos: 0, ...o });
const CFW = [[0, 2.0, 6.2], [0, 1.2, -.8], [0, 1.95, 5.6], [0, 1.2, -.8]];
const CFM = (x = 0, dd = 3.4, ty = 1.35) => [[x, ty + .2, -.6 + dd], [x, ty, -.6], [x, ty + .18, -.6 + dd - .35], [x, ty, -.6]];
// invitados de fondo (bailan o hablan)
const GUESTS = (n = 6, o = {}) => { const P = [[-2.2, -1.2], [-1.5, -1.8], [2.2, -1.1], [1.6, -.4], [-2.4, .1], [2.5, .3], [-.3, -2.0], [.7, -1.9]]; return P.slice(0, n).map(([x, z], i) => EXTRA(i, { x, z, eyes: [[0, i % 3 ? 'happy' : 'look']], ...o, pose: (k, u) => (o.still ? k.pose({ head: (i % 2 ? 1 : -1) * 10 }) : i % 2 ? dance(k, u + i, .6) : talkP(k, u + i)) })); };
// puerta de casa vista desde dentro (marco abierto, fuera de noche)
const PUERTA = (c, open = 1, o = {}) => { const g = new THREE.Group(); const W = '#EDE7DA'; g.add(box(.14, 2.4, .3, std(W), -.62, 1.2, 0)); g.add(box(.14, 2.4, .3, std(W), .62, 1.2, 0)); g.add(box(1.38, .16, .3, std(W), 0, 2.45, 0));
  const out = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.3), new THREE.MeshBasicMaterial({ color: o.day ? '#E9B48C' : '#1A2244' })); out.position.set(0, 1.15, -.1); g.add(out);
  const hoja = new THREE.Group(); hoja.add(box(1.08, 2.28, .06, std('#8E6242'), .54, 1.14, 0)); hoja.add(box(.07, .07, .07, std('#F2C14E', { metalness: .6 }), .96, 1.1, .06)); hoja.position.set(-.54, 0, .05); g.add(hoja);
  const pl = new THREE.PointLight('#FFC27A', 3, 4, 1.6); pl.position.set(0, 2.6, -.6); g.add(pl); const gl = glowSprite('#FFC27A', .6, .5); gl.position.set(0, 2.62, -.25); g.add(gl);
  g.position.set(o.x ?? 0, 0, o.z ?? -2.7); c.add(g); g.userData.set = (k) => { hoja.rotation.y = -k * 1.9; }; g.userData.set(open); return g; };
const PTA = { amb: 'sala', ambo: { wall: '#B8607A', win: false }, fov: 32 };
const CPT = [[.3, 1.65, 2.6], [0, 1.35, -2.4], [.3, 1.6, 2.2], [0, 1.35, -2.4]];
// timbre
const DING = (c, pos) => { const t = lab(c, ['¡DING DONG!'], .95, pos, { bg: '#F2C14E', fg: '#2A2A34' }); return (u, cam, t0 = .05) => { pop(t, u, t0, t0 + 1.4, cam); t.position.x = pos[0] + (u > t0 && u < t0 + 1.4 ? Math.sin(u * 50) * .01 : 0); }; };
// bolsita de papel
const bolsita = (c, s = 1) => { const g = new THREE.Group(); const m = std('#C89A62', { roughness: .9 }); g.add(box(.26 * s, .32 * s, .14 * s, m, 0, .16 * s, 0)); g.add(box(.27 * s, .04 * s, .15 * s, std('#B5864E'), 0, .32 * s, 0)); const h = new THREE.Mesh(new THREE.TorusGeometry(.06 * s, .008 * s, 6, 16, Math.PI), std('#8A5A2A')); h.position.y = .33 * s; g.add(h); const ht = cut(wordTex('♥', '#E8667F', 170), .1 * s, .08 * s); ht.position.set(0, .18 * s, .071 * s); g.add(ht); g.children.forEach((q) => (q.castShadow = true)); c.add(g); return g; };
// pulsera de hilos
const PCOL = ['#E8667F', '#43C4B4', '#F2C14E', '#9A6AE8'];
const pulsera = (c, r = .1) => { const g = new THREE.Group(); PCOL.forEach((col, i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, r * .09, 8, 40), std(col, { roughness: .8 })); t.position.z = (i - 1.5) * r * .17; g.add(t); }); const k = new THREE.Mesh(new THREE.SphereGeometry(r * .22, 10, 8), std('#F2C14E')); k.position.y = -r; g.add(k); c.add(g); return g; };
const pulseraK = (k) => { if (k.puls) return; const p = pulsera({ add() {} }, .055); p.rotation.y = Math.PI / 2; p.position.set(0, -.36, 0); k.arms.L.hand.parent.add(p); k.puls = p; };
// la notaN
const notaTT = (o = {}) => canvasTex(700, 520, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 700, 520); x.strokeStyle = '#D8D0C0'; x.lineWidth = 3; for (let i = 1; i < 9; i++) { x.beginPath(); x.moveTo(30, i * 56); x.lineTo(670, i * 56); x.stroke(); } x.strokeStyle = '#E8667F'; x.beginPath(); x.moveTo(70, 0); x.lineTo(70, 520); x.stroke();
  if (o.texto !== false) { x.fillStyle = '#3A3A8A'; x.font = 'italic 700 46px Fraunces'; x.textAlign = 'center'; x.fillText('Yo también habría', 380, 120); x.fillText('invitado a toda la clase.', 380, 180); }
  // dibujito: tarta en el suelo
  x.save(); x.translate(380, 360); x.strokeStyle = '#3A3A8A'; x.lineWidth = 6; x.beginPath(); x.moveTo(-170, 70); x.lineTo(170, 70); x.stroke(); x.fillStyle = '#F6D8E4'; x.beginPath(); x.ellipse(0, 52, 110, 26, -.1, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#E8667F'; for (const [px, py] of [[-60, 40], [10, 34], [70, 46]]) { x.beginPath(); x.arc(px, py, 12, 0, 7); x.fill(); } x.beginPath(); x.moveTo(30, 30); x.lineTo(55, -20); x.stroke(); x.fillStyle = '#F2C14E'; x.beginPath(); x.ellipse(58, -30, 8, 14, 0, 0, 7); x.fill(); x.fillStyle = '#E8667F'; x.font = '900 60px Inter'; x.fillText('♥', 170, -30); x.restore(); });
const notaN = (c, w = 1.4, o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 520 / 700), new THREE.MeshStandardMaterial({ map: notaTT(o), roughness: .8 })); m.renderOrder = 5; c.add(m); return m; };
const notaDob = (c) => { const g = new THREE.Group(); g.add(box(.22, .004, .16, std('#FBF7EC'), 0, 0, 0)); g.add(box(.22, .004, .16, std('#EFE8D8'), 0, .012, -.01)); c.add(g); return g; };
// nata y vela en la cara
const nataK = (k) => { if (k.nata) return k.nata; const g = new THREE.Group(); [[-.12, -.05, .3, .09], [.08, -.14, .3, .11], [.16, .06, .28, .07], [-.02, .1, .3, .06], [-.18, -.18, .26, .07]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#FFF4F0', emissiveIntensity: .45, roughness: .35 })); m.scale.z = .45; m.position.set(x, y, z); g.add(m); }); const v = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .16, 8), std('#43C4B4')); v.position.set(.1, .5, .05); v.rotation.z = -.4; g.add(v); k.head.add(g); k.nata = g; return g; };
// tarta volando + aterrizada
const tartaS = (c) => { const g = new THREE.Group(); const cy = (r, h, col, y) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), std(col)); m.position.y = y; m.castShadow = true; g.add(m); }; cy(.36, .24, '#F6D8E4', .12); cy(.37, .04, '#E8667F', .25); cy(.26, .2, '#F6D8E4', .37); cy(.27, .04, '#E8667F', .48); c.add(g); return g; };
const manchaTT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#F6D8E4'; for (const [cx, cy, r] of [[128, 128, 80], [60, 150, 40], [200, 110, 45], [140, 200, 38], [100, 60, 30]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } x.fillStyle = '#E8667F'; for (const [cx, cy] of [[110, 120], [160, 150], [90, 170]]) { x.beginPath(); x.arc(cx, cy, 12, 0, 7); x.fill(); } });
const mancha = (c, x, z, s = 1.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshStandardMaterial({ map: manchaTT(), transparent: true, roughness: .5 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .012, z); c.add(m); return m; };
// foco de escenario sobre alguien
const FOCO = (c, x, z, col = '#FFF2C8') => { const cone = new THREE.Mesh(new THREE.ConeGeometry(.9, 4.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .13, depthWrite: false, side: THREE.DoubleSide })); cone.position.set(x, 2.1, z); c.add(cone); const sp = new THREE.SpotLight(col, 30, 9, .35, .5, 1.2); sp.position.set(x, 4.3, z); sp.target.position.set(x, 0, z); c.add(sp, sp.target); const disc = new THREE.Mesh(new THREE.CircleGeometry(.9, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .25, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.set(x, .015, z); c.add(disc); return (k) => { cone.material.opacity = .13 * k; disc.material.opacity = .25 * k; sp.intensity = 30 * k; }; };
// barrasP de porcentaje (estudios)
const barrasP = (c, pos, w, items, o = {}) => { const W0 = 900, H0 = 120 + items.length * 150; const cv = document.createElement('canvas'); cv.width = W0; cv.height = H0; const x = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * H0 / W0), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.position.set(...pos); m.renderOrder = 6; c.add(m);
  m.userData.upd = (u) => { x.clearRect(0, 0, W0, H0); x.fillStyle = 'rgba(30,34,48,.92)'; x.beginPath(); x.roundRect(0, 0, W0, H0, 36); x.fill(); x.fillStyle = '#F2C14E'; x.font = '900 52px Inter'; x.textAlign = 'center'; x.fillText(o.title || '', W0 / 2, 78);
    items.forEach(([lbl, val, col, t0], i) => { const y = 120 + i * 150; const k = smooth(t0, t0 + .8, u); x.fillStyle = '#F4F0E4'; x.font = '800 40px Inter'; x.textAlign = 'left'; x.fillText(lbl, 50, y + 40); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(50, y + 62, 640, 54); x.fillStyle = col; x.fillRect(50, y + 62, 640 * val * k, 54); x.fillStyle = '#fff'; x.font = '900 50px Inter'; x.textAlign = 'right'; x.fillText(u > t0 ? (o.fmt ? o.fmt(val, k) : Math.round(val * 100 * k) + '%') : '', 850, y + 106); });
    t.needsUpdate = true; };
  return m; };
// cascosR, sobre de dinero, camiseta de equipo
const cascosR = (c, col = '#2A2A34') => { const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 10, 28, Math.PI), std(col, { metalness: .3 })); g.add(a); for (const sx of [-1, 1]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .08, 20), std('#C9361F')); cup.rotation.z = Math.PI / 2; cup.position.set(sx * .2, -.02, 0); g.add(cup); } c.add(g); return g; };
const sobreD = (c) => { const g = new THREE.Group(); g.add(box(.36, .22, .02, std('#FBF7EC'), 0, 0, 0)); const b = cut(wordTex('€', '#2F8A5A', 170), .14, .12); b.position.z = .012; g.add(b); c.add(g); return g; };
const equipoT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#4A86C7'; x.beginPath(); x.moveTo(70, 30); x.lineTo(186, 30); x.lineTo(250, 80); x.lineTo(215, 120); x.lineTo(190, 100); x.lineTo(190, 240); x.lineTo(66, 240); x.lineTo(66, 100); x.lineTo(41, 120); x.lineTo(6, 80); x.closePath(); x.fill(); x.fillStyle = '#fff'; for (let i = 0; i < 3; i++) x.fillRect(96 + i * 28, 40, 12, 200); x.fillStyle = '#F2C14E'; x.font = '900 70px Inter'; x.textAlign = 'center'; x.fillText('10', 128, 170); });
// tortilla gigante
const tortilla = (c, x, z, r = .3) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .1, 24), std('#F2C14E', { roughness: .7 })); m.position.set(x, .93, z); c.add(m); const p = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.15, r * 1.1, .03, 24), std('#FBF7EC')); p.position.set(x, .87, z); c.add(p); return m; };
// álbum de fotos (bebé en la bañera)
const albumT = () => canvasTex(700, 480, (x) => { x.fillStyle = '#8A4A26'; x.fillRect(0, 0, 700, 480); x.fillStyle = '#FBF7EC'; x.fillRect(20, 20, 320, 440); x.fillRect(360, 20, 320, 440); x.fillStyle = '#9FD0FF'; x.fillRect(50, 60, 260, 300); x.fillStyle = '#FBF7EC'; x.beginPath(); x.ellipse(180, 300, 120, 50, 0, 0, 7); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(180, 220, 52, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(162, 214, 9, 0, 7); x.arc(198, 214, 9, 0, 7); x.fill(); for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.arc(100 + (i * 37) % 170, 280 + (i * 13) % 40, 14 + (i % 3) * 4, 0, 7); x.fill(); } x.fillStyle = '#2A2A34'; x.font = '700 30px Fraunces'; x.textAlign = 'center'; x.fillText('¡En la bañera!', 180, 420); x.fillStyle = '#F2C14E'; x.fillRect(390, 60, 260, 300); x.fillStyle = '#111'; x.beginPath(); x.arc(520, 200, 50, 0, 7); x.fill(); x.fillStyle = '#E8667F'; x.beginPath(); x.moveTo(490, 160); x.lineTo(550, 160); x.lineTo(520, 90); x.fill(); x.fillStyle = '#2A2A34'; x.fillText('1 añito', 520, 420); });
const album = (c, w = 1.0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 480 / 700), new THREE.MeshStandardMaterial({ map: albumT(), roughness: .7 })); m.castShadow = true; c.add(m); return m; };
// discoteca de los 80 (luces de colores)
const DISCO = (c) => { const L = ['#E8667F', '#43C4B4', '#9A6AE8', '#F2C14E'].map((col, i) => { const l = new THREE.PointLight(col, 4, 6, 1.6); c.add(l); return l; }); const bola = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 12), new THREE.MeshStandardMaterial({ color: '#DDE', metalness: 1, roughness: .15 })); bola.position.set(0, 3.4, -1); c.add(bola); return (u) => { L.forEach((l, i) => l.position.set(Math.sin(u * 1.3 + i * 1.6) * 2.5, 2.6, -1 + Math.cos(u * 1.1 + i) * 1.5)); bola.rotation.y = u; }; };
// estudio: chico con camiseta vergonzosa entra en una sala
const SALAEST = (o = {}) => ({ amb: 'aula', fov: 34, ...o });
// cuarto de noche (final)
const CUARTO = { amb: 'cuartoYo', ambo: { night: true }, fov: 32, look: { bloom: .3, vig: .62 } };

// ===================== ESPOSADO: piezas propias =====================
const D2R = Math.PI / 180;
// mano izquierda (la derecha es hand(k))
const manoL = (k) => { const v = new THREE.Vector3(); k.arms.L.hand.getWorldPosition(v); return v; };
// sombrero de copa y capa del mago
const sombT = () => canvasTex(300, 300, (x) => { x.fillStyle = '#1A1420'; x.beginPath(); x.roundRect(78, 30, 144, 200, 10); x.fill(); x.fillStyle = '#8A3AD0'; x.fillRect(78, 176, 144, 36); x.fillStyle = '#1A1420'; x.beginPath(); x.ellipse(150, 238, 132, 26, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(92, 40, 16, 130); });
const sombM = (w = .55) => { const m = cut(sombT(), w, w); m.castShadow = true; return m; };
const capaT = () => canvasTex(400, 520, (x) => { x.fillStyle = '#5A1E96'; x.beginPath(); x.moveTo(120, 20); x.lineTo(280, 20); x.lineTo(392, 510); x.quadraticCurveTo(200, 470, 8, 510); x.closePath(); x.fill(); x.strokeStyle = '#F2C14E'; x.lineWidth = 10; x.stroke(); x.fillStyle = '#3A0E66'; x.beginPath(); x.moveTo(90, 10); x.lineTo(310, 10); x.lineTo(280, 70); x.lineTo(120, 70); x.closePath(); x.fill(); });
const capaK = (k) => { const m = cut(capaT(), .9, 1.17); m.position.set(0, .82, -.04); k.body.add(m); return m; };
const vistemago = (k) => { if (k.sombrero) return; const s = sombM(); s.position.set(0, .42, .012); k.head.add(s); k.sombrero = s; capaK(k); };
const MAGO = (o = {}) => H({ outfit: 'terno', glow: 0, eyes: [[0, 'happy']], ...o, pose: (k, u) => { vistemago(k); o.pose ? o.pose(k, u) : k.pose({ armL: [12, 8], armR: [60, 30] }); } });
const HERMANO = (o = {}) => H({ outfit: 'terno2', glow: 0, eyes: [[0, 'wide']], ...o });
// varita
const varita = (c) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .34, 8), std('#141418')); g.add(b); const t = new THREE.Mesh(new THREE.CylinderGeometry(.013, .013, .07, 8), std('#F4F0E8')); t.position.y = .14; g.add(t); c.add(g); return (k, ang = -.5) => { const p = hand(k); g.position.set(p.x + .06, p.y + .1, p.z + .05); g.rotation.z = ang; }; };
// conejo Gustavo
const CONEJO = (c, s = 1) => { const g = new THREE.Group(); const W = std('#F6F4F0', { roughness: .95 }); const P = std('#F2A0B8', { roughness: .9 }); const N = std('#141418');
  const b = new THREE.Mesh(new THREE.SphereGeometry(.16, 20, 16), W); b.scale.set(1, 1.05, .9); b.position.y = .16; g.add(b);
  const h = new THREE.Group(); h.position.y = .36; g.add(h); const hd = new THREE.Mesh(new THREE.SphereGeometry(.11, 20, 16), W); h.add(hd);
  const E = [-1, 1].map((sx) => { const e = new THREE.Group(); e.position.set(sx * .05, .08, 0); e.rotation.z = -sx * .15; const o = new THREE.Mesh(new THREE.CapsuleGeometry(.03, .14, 6, 10), W); o.position.y = .1; e.add(o); const i = new THREE.Mesh(new THREE.CapsuleGeometry(.016, .11, 6, 8), P); i.position.set(0, .1, .022); e.add(i); h.add(e); return e; });
  [-1, 1].forEach((sx) => { const e = new THREE.Mesh(new THREE.SphereGeometry(.018, 10, 8), N); e.position.set(sx * .045, .02, .095); h.add(e); });
  const n = new THREE.Mesh(new THREE.SphereGeometry(.018, 10, 8), P); n.position.set(0, -.02, .11); h.add(n);
  const cola = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 10), W); cola.position.set(0, .1, -.15); g.add(cola);
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); g.scale.setScalar(s); c.add(g);
  g.userData.mastica = (u, on = 1) => { h.position.y = .36 + Math.abs(Math.sin(u * 14)) * .012 * on; n.scale.setScalar(1 + Math.sin(u * 14) * .25 * on); };
  g.userData.orejas = (u) => E.forEach((e, i) => (e.rotation.z = (i ? -1 : 1) * (.15 + Math.sin(u * 3 + i) * .08)));
  return g; };
// esposas de peluche rosa con cadenita: devuelve (pa, pb, on) para colocarlas
const ESPOS = (c, n = 7) => { const pk = std('#F28AB8', { roughness: 1 }); const R = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(.06, .032, 10, 22), pk); m.castShadow = true; c.add(m); return m; }); const mt = std('#D8DCE4', { metalness: .85, roughness: .25 }); const L = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(.024, .008, 6, 12), mt); c.add(m); L.push(m); }
  return (pa, pb, on = 1, sag = .06) => { R[0].position.copy(pa); R[1].position.copy(pb); R.forEach((r) => (r.visible = on > .5)); L.forEach((m, i) => { const f = (i + 1) / (n + 1); m.position.lerpVectors(pa, pb, f); m.position.y -= Math.sin(f * Math.PI) * sag; m.rotation.y = i % 2 ? Math.PI / 2 : 0; m.visible = on > .5; }); }; };
// atados: mano derecha de A[iy] con la izquierda de A[ie]. on(u) opcional
const ATA = (c, A, iy = 0, ie = 1, on) => { const f = ESPOS(c); return (u) => f(hand(A[iy]), manoL(A[ie]), on ? on(u) : 1); };
// una esposa suelta en la mano (cuando ya están libres)
const espSuelta = (c) => { const f = ESPOS(c, 5); return (k, on = 1) => { const p = hand(k); f(p, new THREE.Vector3(p.x + .16, p.y - .02, p.z + .02), on, .03); }; };
// poses del par esposado: side 1 = el de la izquierda (mano derecha atada), -1 = la de la derecha
const ATD = [20, 4];
const pAt = (side, ex = {}) => (k, u) => k.pose({ armL: side > 0 ? [12, 8] : ATD, armR: side > 0 ? ATD : [12, 8], ...ex });
const andaAt = (side, ph = 0, sp = 1, amp = 1) => (k, u) => { const f = u * 6.4 * sp + ph, s = Math.sin(f); const fr = [8 - s * 12 * amp, 6]; k.pose({ legL: [s * 15 * amp, Math.max(0, -s) * 26 * amp], legR: [-s * 15 * amp, Math.max(0, s) * 26 * amp], armL: side > 0 ? fr : ATD, armR: side > 0 ? ATD : fr, bob: Math.abs(Math.cos(f)) * .03 * amp }); };
// la pareja: yo (sudadera verde) y ella
const YA = (o = {}) => YC2({ x: -.45, z: 0, pose: pAt(1), ...o });
const EA = (o = {}) => EC2({ x: .45, z: 0, pose: pAt(-1), ...o });
const PAR = (x = 0, z = 0, oy = {}, oe = {}) => [YA({ x: x - .45, z, ...oy }), EA({ x: x + .45, z, ...oe })];
// escenario del mago en el parque
const ESCEN = (c) => { const st = box(6.4, .5, 3.0, std('#8E6242', { roughness: .8 }), 0, .25, -1.4); st.receiveShadow = true; st.castShadow = true; c.add(st);
  const fondo = box(7.0, 3.6, .12, std('#9A1E2E', { roughness: .9 }), 0, 2.3, -2.9); c.add(fondo); for (let i = 0; i < 14; i++) c.add(box(.06, 3.6, .14, std('#7A1424'), -3.3 + i * .5, 2.3, -2.82));
  [-1, 1].forEach((s) => c.add(box(.9, 3.9, .2, std('#B8283A', { roughness: .9 }), s * 3.3, 2.45, -2.6)));
  c.add(box(7.0, .4, .2, std('#F2C14E', { metalness: .5, roughness: .4 }), 0, 4.25, -2.6));
  const s = cut(labelT(['✦ EL GRAN FABRIZIO ✦'], { bg: '#4A1A80', fg: '#F2C14E', size: 78, w: 1100, h: 150 }), 3.0, .41); s.position.set(0, 3.55, -2.78); c.add(s);
  const m = box(.5, .9, .5, std('#2A2A34'), 1.6, .95, -1.6); c.add(m); const ct = box(.62, .06, .62, std('#F2C14E', { metalness: .5 }), 1.6, 1.43, -1.6); c.add(ct);
  for (const x of [-2.6, 2.6]) { const sp = new THREE.SpotLight('#FFE8C0', 18, 10, .5, .6, 1.2); sp.position.set(x, 5, 1.5); sp.target.position.set(0, .5, -1.4); c.add(sp, sp.target); } };
const ESC = { amb: 'gymkana', fov: 32 };
const SY0 = .5; // altura del escenario
const CESC = [[0, 2.3, 6.0], [0, 1.7, -1.4], [0, 2.25, 5.4], [0, 1.7, -1.4]];
const CESM = (x = 0, dd = 3.4, ty = 2.0) => [[x, ty + .15, -1.2 + dd], [x, ty, -1.2], [x, ty + .12, -1.2 + dd - .35], [x, ty, -1.2]];
// público (la clase) visto desde el escenario
const CLASEP = (n = 10, o = {}) => { const P = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) P.push([-2.7 + i * 1.08 + (r ? .54 : 0), -.4 - r * 1.0]); return P.slice(0, n).map(([x, z], i) => EXTRA(i, { x, z, eyes: [[0, i % 3 ? 'happy' : 'look']], ...o, pose: o.pose ? (k, u) => o.pose(k, u + i * .37, i) : undefined })); };
// red para pasar por debajo y neumáticos
const RED2 = (c, x = 0, z = -.6, w = 2.2) => { const g = new THREE.Group(); const T = canvasTex(512, 256, (x2) => { x2.strokeStyle = '#E8E2D2'; x2.lineWidth = 5; for (let i = 0; i <= 512; i += 32) { x2.beginPath(); x2.moveTo(i, 0); x2.lineTo(i, 256); x2.stroke(); } for (let j = 0; j <= 256; j += 32) { x2.beginPath(); x2.moveTo(0, j); x2.lineTo(512, j); x2.stroke(); } });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.4, 16, 8), new THREE.MeshStandardMaterial({ map: T, transparent: true, side: THREE.DoubleSide, alphaTest: .1 })); m.rotation.x = -Math.PI / 2; m.position.y = .42; g.add(m);
  for (const [px, pz] of [[-w / 2, -.7], [w / 2, -.7], [-w / 2, .7], [w / 2, .7]]) g.add(box(.06, .45, .06, std('#8E6242'), px, .22, pz)); g.position.set(x, 0, z); c.add(g);
  g.userData.ondula = (u) => { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(u * 4 + p.getX(i) * 3) * .03); p.needsUpdate = true; }; return g; };
const NEUM = (c, x, z, col = '#1E1E24') => { const m = new THREE.Mesh(new THREE.TorusGeometry(.32, .12, 12, 24), std(col, { roughness: .85 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .12, z); m.castShadow = true; c.add(m); return m; };
const META = (c, x, z) => { [-1, 1].forEach((s) => c.add(box(.08, 2.0, .08, std('#E8E2D2'), x + s * 1.1, 1.0, z))); const b = cut(labelT(['META'], { bg: '#E8447A', fg: '#FFFFFF', size: 90, w: 700, h: 150 }), 2.2, .47); b.position.set(x, 2.0, z); c.add(b); };
const cojinM = (c, col = '#E8667F') => { const m = cojin(); m.material = std(col, { roughness: .9 }); c.add(m); return m; };
// puente colgante: oscilación de la cámara
const BAL = (u, a = .06) => Math.sin(u * 1.6) * a;
// banco en el parque al atardecer, autobús al fondo
const BANCOE = (c, x = 0, z = -.5) => { c.add(box(1.9, .08, .5, std('#8E6242'), x, .48, z)); c.add(box(1.9, .5, .06, std('#8E6242'), x, .82, z - .25)); [-1, 1].forEach((s) => c.add(box(.08, .48, .45, std('#3A3A44', { metalness: .5 }), x + s * .85, .24, z))); };
const BUSE = (c, x = 2.6, z = -4.2) => { const b = bus('#F2C14E'); b.rotation.y = Math.PI / 2; b.position.set(x, 0, z); c.add(b); return b; };
const ATARD = { amb: 'parque', ambo: { dusk: true }, fov: 32, look: { exposure: 1.0, bloom: .4, vig: .6 } };
// los dos sentados en el banco, atados
const SIT = (side, ex) => (k, u) => { sitP(k); k.pose({ armL: side > 0 ? [8, 6] : ATD, armR: side > 0 ? ATD : [8, 6], ...(ex ? ex(k, u) : {}) }); hideLegs(k); };
const PARB = (oy = {}, oe = {}) => [YC2({ x: -.42, z: -.42, y: SBN, pose: SIT(1, oy.ex), ...oy }), EC2({ x: .42, z: -.42, y: SBN, pose: SIT(-1, oe.ex), ...oe })];
// coche del hermano
const COCHE = (c, col = '#3A6AC8') => { const g = new THREE.Group(); g.add(box(2.2, .5, 1.0, std(col, { metalness: .4, roughness: .4 }), 0, .45, 0)); g.add(box(1.2, .42, .92, std(col, { metalness: .4, roughness: .4 }), -.1, .9, 0)); g.add(box(1.1, .34, .94, std('#9AC8E8', { metalness: .6, roughness: .1 }), -.1, .9, 0)); [[-.7, .5], [.7, .5], [-.7, -.5], [.7, -.5]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .14, 16), std('#141418')); w.rotation.x = Math.PI / 2; w.position.set(x, .2, z); g.add(w); }); g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); c.add(g); return g; };
// llave
const LLAVE = (c, s = 1) => { const g = new THREE.Group(); const M = std('#F2C14E', { metalness: .8, roughness: .3 }); const a = new THREE.Mesh(new THREE.TorusGeometry(.05, .014, 8, 18), M); g.add(a); const b = box(.16, .022, .02, M, .12, 0, 0, false); g.add(b); g.add(box(.02, .05, .02, M, .17, -.03, 0, false)); g.scale.setScalar(s); c.add(g); return g; };
// carteles de pasos
const PASO = (c, txt, col, w, pos) => lab(c, [txt], w, pos, { bg: col, fg: '#FFFFFF' });
// velcro de laboratorio: tiras naranja en muñeca y tobillo
const velcro = (c) => { const M = std('#F28A3A', { roughness: .9 }); const T = [0, 1].map(() => { const m = box(.2, .07, .07, M, 0, 0, 0, false); c.add(m); return m; }); return (pa, pb) => { T[0].position.copy(pa); T[1].position.copy(pb); }; };
// tobillo (pie) de un personaje
const pie = (k, s = 'R') => { const v = new THREE.Vector3(); k.legs[s].shin.getWorldPosition(v); v.y -= .3; return v; };
// cartas de preguntas
const cartaT = (txt, n) => canvasTex(600, 400, (x) => { x.fillStyle = '#FFF8EC'; x.beginPath(); x.roundRect(0, 0, 600, 400, 30); x.fill(); x.fillStyle = '#E8447A'; x.font = '900 54px Fraunces, serif'; x.fillText(String(n), 36, 76); x.fillStyle = '#2A2A34'; x.font = '700 44px Inter, sans-serif'; wrapTxt(x, txt, 520).forEach((l, i) => x.fillText(l, 40, 160 + i * 56)); });
const carta = (c, txt, n, w, pos) => { const m = cut(cartaT(txt, n), w, w * 2 / 3); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// metrónomo
const METRO = (c, x, z, y = .95) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.ConeGeometry(.12, .3, 4), std('#6A3A22', { roughness: .6 })); b.rotation.y = Math.PI / 4; b.position.y = .15; g.add(b); const p = new THREE.Group(); p.position.y = .05; const v = box(.012, .26, .012, std('#E8E2D2', { metalness: .6 }), 0, .13, .07, false); p.add(v); g.add(p); g.position.set(x, y, z); c.add(g); return (u, bpm = 100) => (p.rotation.z = Math.sin(u * bpm / 60 * Math.PI) * .5); };
const tocaD = (k, u, bpm = 100, ph = 0, side = 'R') => { const s = Math.max(0, Math.sin(u * bpm / 60 * Math.PI * 2 + ph)); k.pose({ armL: side === 'L' ? [40, 70 + s * 25] : [12, 8], armR: side === 'R' ? [40, 70 + s * 25] : [12, 8] }); };

// ===================== RIVAL: piezas nuevas =====================
const mORO = () => std('#E8B830', { metalness: .85, roughness: .22, emissive: '#6A4800', emissiveIntensity: .45 });
const mPLATA = () => std('#D4D8DE', { metalness: .9, roughness: .25 });
const mBRONCE = () => std('#C07840', { metalness: .85, roughness: .3 });
// trofeo dorado (copa con asas sobre peana)
const trofeo = (c, pos, s = 1) => { const g = new THREE.Group(); const o = mORO(); g.add(box(.36, .1, .36, std('#2A2A34', { roughness: .4 }), 0, .05, 0)); g.add(box(.28, .12, .28, std('#3A3A44', { roughness: .4 }), 0, .16, 0));
  const pts = [[0, 0], [.09, 0], [.05, .04], [.035, .18], [.06, .22], [.16, .3], [.2, .46], [.2, .56], [.185, .56], [.17, .47], [.12, .34], [0, .3]].map(([a, b]) => new THREE.Vector2(a, b)); const cup = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), o); cup.position.y = .22; g.add(cup);
  for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.09, .018, 8, 20, Math.PI), o); h.rotation.z = sx * -Math.PI / 2; h.position.set(sx * .2, .66, 0); g.add(h); }
  const st = glowSprite('#FFF4C0', .22, .7); st.position.set(.08, .7, .2); g.add(st); g.brillo = st;
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); g.scale.setScalar(s); g.position.set(...pos); c.add(g); return g; };
// placa con nombres bajo el trofeo
const placaT = (lines) => canvasTex(600, 160, (x) => { x.fillStyle = '#C8A040'; x.beginPath(); x.roundRect(0, 0, 600, 160, 18); x.fill(); x.strokeStyle = '#7A5A1A'; x.lineWidth = 8; x.strokeRect(10, 10, 580, 140); x.fillStyle = '#3A2A08'; x.textAlign = 'center'; x.font = '900 46px Inter'; lines.forEach((l, i) => x.fillText(l, 300, 70 + i * 54 - (lines.length - 1) * 20)); });
const placa = (c, lines, w, pos) => { const m = cut(placaT(lines), w, w * 160 / 600); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
// vitrina de cristal con luz
const vitrina = (c, pos, o = {}) => { const g = new THREE.Group(); const wd = std('#5A3A26', { roughness: .6 }); g.add(box(1.4, .9, .6, wd, 0, .45, 0)); g.add(box(1.4, .08, .6, wd, 0, 2.3, 0));
  const gl = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.36, .56), new THREE.MeshStandardMaterial({ color: '#DFF0FF', transparent: true, opacity: .14, roughness: .05, metalness: .1 })); gl.position.y = 1.58; g.add(gl); g.add(box(1.3, .04, .5, std('#E8E2D2'), 0, .92, 0));
  const l = new THREE.PointLight('#FFE8B0', 2.2, 3, 1.6); l.position.set(0, 2.1, .2); g.add(l); g.position.set(...pos); c.add(g); g.traverse((m) => { if (m.isMesh) m.receiveShadow = true; }); return g; };
// tablón de corcho con el cartel de las Olimpiadas y la hoja de inscripción
const tablonT = (n) => canvasTex(1024, 640, (x) => { x.fillStyle = '#B88A58'; x.fillRect(0, 0, 1024, 640); const R = rng(4); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(90,50,20,${R() * .25})`; x.fillRect(R() * 1024, R() * 640, 4, 4); } x.strokeStyle = '#6A4A2A'; x.lineWidth = 26; x.strokeRect(0, 0, 1024, 640);
  x.fillStyle = '#FBF7EC'; x.save(); x.translate(80, 70); x.rotate(-.02); x.fillRect(0, 0, 470, 500); x.fillStyle = '#C9361F'; x.fillRect(0, 0, 470, 120); x.fillStyle = '#fff'; x.font = '900 46px Inter'; x.textAlign = 'center'; x.fillText('OLIMPIADAS', 235, 58); x.fillText('DEL INSTITUTO', 235, 106); x.fillStyle = '#2A2A34'; x.font = '800 38px Inter'; x.fillText('3 PRUEBAS', 235, 200); x.fillText('1 TROFEO 🏆', 235, 256);
  x.font = '700 30px Inter'; x.fillText('🏃 5 KM', 235, 330); x.fillText('🤸 SALTO DE ALTURA', 235, 380); x.fillText('🏁 400 METROS', 235, 430); x.restore();
  x.fillStyle = '#FFFFFF'; x.save(); x.translate(600, 90); x.rotate(.03); x.fillRect(0, 0, 360, 470); x.fillStyle = '#2A2A34'; x.font = '900 34px Inter'; x.textAlign = 'center'; x.fillText('INSCRIPCIÓN', 180, 52); x.strokeStyle = '#9AB4D8'; x.lineWidth = 3; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(24, 110 + i * 50); x.lineTo(336, 110 + i * 50); x.stroke(); }
  x.font = '400 40px Caveat'; x.textAlign = 'left'; x.fillStyle = '#2A4A9A'; const N = ['Lucía', 'Marcos', 'Dani']; for (let i = 0; i < 3; i++) x.fillText(N[i], 40, 100 + i * 50); if (n > 0) { x.fillStyle = '#1A1A6A'; x.fillText('TÚ ✏️', 40, 250); } if (n > 1) { x.fillStyle = '#C9361F'; x.fillText('TU CRUSH ♡', 40, 300); } x.restore();
  for (const [a, b] of [[90, 80], [530, 80], [610, 100], [950, 110]]) { x.fillStyle = '#E8463A'; x.beginPath(); x.arc(a, b, 12, 0, 7); x.fill(); } });
const tablon = (c, pos, w = 2.4, n = 0) => { const T = [0, 1, 2].map((k) => tablonT(k)); const m = cut(T[n], w, w * .625); m.position.set(...pos); m.renderOrder = 3; c.add(m); m.set = (k) => { m.material.map = T[k]; m.material.needsUpdate = true; }; return m; };
// cartel de la madre: "ÁNIMO, CAMPEÓN" + foto de bebé
const cartelMamaT = () => canvasTex(800, 420, (x) => { x.fillStyle = '#FFF4D6'; x.beginPath(); x.roundRect(0, 0, 800, 420, 24); x.fill(); x.strokeStyle = '#E8447A'; x.lineWidth = 14; x.strokeRect(14, 14, 772, 392); x.fillStyle = '#E8447A'; x.font = '900 70px Inter'; x.textAlign = 'center'; x.fillText('¡ÁNIMO,', 520, 150); x.fillText('CAMPEÓN!', 520, 240); x.font = '700 40px Inter'; x.fillStyle = '#2A2A34'; x.fillText('♡ ♡ ♡', 520, 320);
  x.fillStyle = '#9AD0F0'; x.fillRect(60, 70, 230, 280); x.fillStyle = '#111'; x.beginPath(); x.arc(175, 190, 70, 0, 7); x.fill(); x.fillStyle = '#F4E8C8'; for (const dx of [-25, 25]) { x.beginPath(); x.ellipse(175 + dx, 185, 12, 16, 0, 0, 7); x.fill(); } x.fillStyle = '#F2C14E'; x.fillRect(110, 260, 130, 90); x.fillStyle = '#E8667F'; x.font = '800 30px Inter'; x.fillText('3 AÑOS', 175, 340); });
const cartelMama = (c, w = 1.1) => { const m = cut(cartelMamaT(), w, w * 420 / 800); m.renderOrder = 4; c.add(m); return m; };
// marcador del instituto
const marcadorT = (a, b) => canvasTex(900, 420, (x) => { x.fillStyle = '#10131F'; x.beginPath(); x.roundRect(0, 0, 900, 420, 30); x.fill(); x.strokeStyle = '#F2C14E'; x.lineWidth = 10; x.strokeRect(14, 14, 872, 392); x.textAlign = 'center'; x.font = '800 54px Inter'; x.fillStyle = '#9FC8E8'; x.fillText('TÚ', 220, 110); x.fillText('TU CRUSH', 680, 110); x.font = '900 190px Inter'; x.fillStyle = '#FFD860'; x.fillText(String(a), 220, 320); x.fillText(String(b), 680, 320); x.fillStyle = '#FFFFFF'; x.fillText('–', 450, 300); });
const marcador = (c, a, b, w, pos) => { const m = cut(marcadorT(a, b), w, w * 420 / 900); m.material.toneMapped = false; m.material.color.set('#E0E0E0'); m.position.set(...pos); m.renderOrder = 4; c.add(m); return m; };
// ficha de inscripción (final)
const fichaInsT = (txt, col, hand) => canvasTex(900, 600, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 900, 600, 26); x.fill(); x.strokeStyle = col; x.lineWidth = 12; x.strokeRect(16, 16, 868, 568); x.fillStyle = col; x.fillRect(16, 16, 868, 110); x.fillStyle = '#fff'; x.font = '900 52px Inter'; x.textAlign = 'center'; x.fillText('FICHA DE INSCRIPCIÓN', 450, 90);
  x.fillStyle = '#2A2A34'; x.font = '800 44px Inter'; x.fillText('¿POR QUÉ QUIERES PARTICIPAR?', 450, 230); x.strokeStyle = '#9AB4D8'; x.lineWidth = 4; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(80, 380 + i * 80); x.lineTo(820, 380 + i * 80); x.stroke(); } x.fillStyle = hand || '#2A4A9A'; x.font = `400 ${txt.length > 14 ? 76 : 110}px Caveat`; x.fillText(txt, 450, 365); });
const fichaIns = (c, txt, w, pos, col = '#2F5A9A', hand) => { const m = cut(fichaInsT(txt, col, hand), w, w * 600 / 900); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// pista de atletismo (AMBS.pista) — recta a lo largo de X; o.parque: camino de tierra entre árboles
AMBS.pista = (c, o = {}) => { c.background = new THREE.Color('#8FC0E8'); c.fog = new THREE.FogExp2(o.tarde ? '#F2C8A0' : '#D8E6EE', .014); sky(c, -200, 700, 260, o.tarde ? [[0, '#3A3A78'], [.45, '#C86A78'], [.75, '#F29A5A'], [1, '#FFD08A']] : [[0, '#2E7ACB'], [.6, '#8FC8EE'], [1, '#E8F6FA']]);
  const R = rng(o.seed || 9); const PAL = ['#2E4F2C', '#3B6636', '#55813F', '#A9B65A'];
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), std('#5E9A48', { roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; c.add(gr);
  if (o.parque) { const pt = new THREE.Mesh(new THREE.PlaneGeometry(200, 4.2), std('#C8AA7A', { roughness: 1 })); pt.rotation.x = -Math.PI / 2; pt.position.set(0, .01, .4); pt.receiveShadow = true; c.add(pt); for (let i = 0; i < 70; i++) { const x = -60 + i * 1.9 + R() * 1.2; tree(c, x, -3.2 - R() * 7, 1.2 + R() * .7, PAL, i); if (i % 2) tree(c, x + .8, 4.2 + R() * 5, 1.1 + R() * .6, PAL, i + 90); } for (let i = 0; i < 12; i++) bancoP(c, -40 + i * 7, -2.4, 1.6); }
  else { const tr = canvasTex(1024, 256, (x) => { x.fillStyle = '#C8553A'; x.fillRect(0, 0, 1024, 256); const Rr = rng(2); for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(80,20,10,${Rr() * .18})`; x.fillRect(Rr() * 1024, Rr() * 256, 2, 2); } x.fillStyle = '#F4F0E8'; for (let i = 0; i <= 5; i++) x.fillRect(0, 8 + i * 48, 1024, 4); }); tr.wrapS = THREE.RepeatWrapping; tr.repeat.set(30, 1);
    const tp = new THREE.Mesh(new THREE.PlaneGeometry(200, 6), new THREE.MeshStandardMaterial({ map: tr, roughness: .9 })); tp.rotation.x = -Math.PI / 2; tp.position.set(0, .01, .3); tp.receiveShadow = true; c.add(tp);
    for (let r = 0; r < 5; r++) { const b = box(80, .45, .9, std(['#2F5A9A', '#3A6AB0'][r % 2], { roughness: .7 }), 0, .22 + r * .45, -5.2 - r * .9); b.receiveShadow = true; c.add(b); }
    const sp = []; for (let r = 0; r < 5; r++) for (let i = 0; i < 70; i++) if (R() < (o.lleno ? .85 : .5)) sp.push([-34 + i + R() * .4, -5.2 - r * .9, .45 + r * .45]); crowd(c, sp, { h: 1.3, seed: 3, raised: .45 });
    for (let i = 0; i < 18; i++) tree(c, -60 + i * 7 + R() * 2, -12 - R() * 6, 1.6 + R() * .8, PAL, i); if (o.meta !== undefined) { const ck = canvasTex(64, 512, (x) => { for (let i = 0; i < 32; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#FFF'; x.fillRect(j * 16, i * 16, 16, 16); } }); const fl = new THREE.Mesh(new THREE.PlaneGeometry(.5, 6), new THREE.MeshStandardMaterial({ map: ck, roughness: .8 })); fl.rotation.x = -Math.PI / 2; fl.position.set(o.meta, .015, .3); c.add(fl); META(c, o.meta, -2.9); } }
  c.add(new THREE.HemisphereLight('#EAF4FF', '#5A6A4A', 1.0)); c.add(sunLight(o.tarde ? '#FFC890' : '#FFF0D0', 2.8, [-8, 18, 8], 16, 80)); };
// listón de salto de altura con postes y colchoneta azul detrás
const liston = (c, x = 0, z = -.8, h = 1.15) => { const g = new THREE.Group(); const pm = std('#E8E2D2', { roughness: .4 }); for (const s of [-1, 1]) { g.add(box(.08, 2.2, .08, pm, s * 1.5, 1.1, 0)); g.add(box(.34, .04, .34, std('#3A3A44'), s * 1.5, .02, 0)); }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 3.0, 12), std('#E8463A', { roughness: .4 })); bar.rotation.z = Math.PI / 2; bar.position.y = h; bar.castShadow = true; g.add(bar); for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.027, .027, .25, 12), std('#F4F0E8')); s.rotation.z = Math.PI / 2; s.position.set(-1.25 + i * .5, h, 0); g.add(s); bar.add; }
  const mat = box(3.4, .55, 2.2, std('#2F5A9A', { roughness: .9 }), 0, .275, -1.3); mat.castShadow = true; mat.receiveShadow = true; g.add(mat); g.position.set(x, 0, z); c.add(g); g.bar = bar; g.H = h;
  g.setH = (hh) => { g.children.forEach((m) => { if (m.geometry && m.geometry.type === 'CylinderGeometry') m.position.y = hh; }); }; return g; };
// escobas con cuerda (salto casero)
const escobas = (c, x = 0, z = -.5, h = 1.0) => { const g = new THREE.Group(); for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.6, 10), std('#C8A06A')); p.position.set(s * 1.1, .8, 0); g.add(p); const b = box(.3, .16, .1, std('#E8C84A', { roughness: 1 }), s * 1.1, 1.65, 0); g.add(b); g.add(box(.36, .2, .36, std('#6A6A70'), s * 1.1, .1, 0)); }
  const cu = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 2.2, 8), std('#F0E8D8')); cu.rotation.z = Math.PI / 2; cu.position.y = h; g.add(cu); g.cuerda = cu; g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); g.position.set(x, 0, z); c.add(g); return g; };
// podio olímpico 2-1-3 con medallas
const podio = (c, x = 0, z = 0) => { const g = new THREE.Group(); const m = std('#F4F0E8', { roughness: .5 }); const H0 = [.6, .9, .4]; [-1.1, 0, 1.1].forEach((dx, i) => { g.add(box(1.05, H0[i], .9, m, dx, H0[i] / 2, 0)); const n = cut(wordTex(['2', '1', '3'][i], '#2A2A34', 160), .35, .35); n.position.set(dx, H0[i] / 2, .46); g.add(n); }); g.traverse((q) => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = true; } }); g.position.set(x, 0, z); c.add(g); return g; };
const medalla = (k, mat) => { if (k.medalla) return; const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .02, 24), mat); d.rotation.x = Math.PI / 2; g.add(d); const cin = box(.04, .26, .01, std('#C9361F'), 0, .14, -.01); g.add(cin); g.position.set(0, -.22, .05); k.torso.add(g); k.medalla = g; };
// bicicleta sencilla
const bici = (c, col = '#C9361F') => { const g = new THREE.Group(); const fm = std(col, { metalness: .4, roughness: .4 }); for (const sx of [-.55, .55]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.34, .035, 8, 30), std('#1A1A1A')); w.position.set(sx, .36, 0); g.add(w); } const bar = (a, b) => { const v = new THREE.Vector3(b[0] - a[0], b[1] - a[1], 0); const m = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, v.length(), 8), fm); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); m.rotation.z = Math.atan2(v.y, v.x) - Math.PI / 2; g.add(m); };
  bar([-.55, .36], [-.1, .75]); bar([-.1, .75], [.45, .75]); bar([.45, .75], [.55, .36]); bar([-.55, .36], [.05, .36]); bar([.05, .36], [-.1, .75]); bar([.05, .36], [.45, .75]); g.add(box(.2, .04, .08, std('#2A2A2A'), -.12, .8, 0)); g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); c.add(g); return g; };
// carrete de pesca sobre una mesa
const carrete = (c, pos) => { const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .1, 20), std('#8A8E96', { metalness: .7, roughness: .3 })); d.rotation.x = Math.PI / 2; g.add(d); const h = box(.02, .14, .02, std('#2A2A34'), 0, .07, .06); g.add(h); const kn = box(.04, .04, .06, std('#E8463A'), 0, .14, .09); g.add(kn); const ln = box(1.4, .006, .006, std('#F4F0E8'), .7, 0, 0); g.add(ln); g.position.set(...pos); c.add(g); g.manivela = [h, kn]; return g; };
// bandera de un país (solo colores)
const flagT = (cols, vert = true) => canvasTex(300, 200, (x) => { cols.forEach((cc, i) => { x.fillStyle = cc; if (vert) x.fillRect(i * 300 / cols.length, 0, 300 / cols.length + 1, 200); else x.fillRect(0, i * 200 / cols.length, 300, 200 / cols.length + 1); }); });
const QATAR = () => canvasTex(300, 200, (x) => { x.fillStyle = '#8A1538'; x.fillRect(0, 0, 300, 200); x.fillStyle = '#FFF'; x.beginPath(); x.moveTo(0, 0); x.lineTo(90, 0); for (let i = 0; i < 9; i++) { x.lineTo(115, 200 / 18 * (2 * i + 1)); x.lineTo(90, 200 / 9 * (i + 1)); } x.lineTo(0, 200); x.fill(); });
const capa = (k, tex) => { if (k.capa) return; const m = cut(tex, .5, .34); m.position.set(0, -.2, -.05); m.rotation.y = Math.PI; k.torso.add(m); k.capa = m; };
// actores frecuentes
const CRU = (o = {}) => ELLA({ outfit: 'amarelo', ...o });
const CORRE = (k, u, v = 1) => k.walk(u * 3.4 * v, 1);
const giraY = (k, a) => { k.root.rotation.y = a; };

// polideportivo del instituto: parquet, gradas con público, canastas, focos
AMBS.polid = (c, o = {}) => { c.background = new THREE.Color('#1A1E2C'); c.fog = new THREE.FogExp2('#2A2E40', .03);
  c.add(woodFloor(30, 30, '#C8904E')); const wall = std('#D8D2C2', { roughness: .9 }); c.add(box(30, 9, .3, wall, 0, 4.5, -8.2)); for (const s of [-1, 1]) c.add(box(.3, 9, 30, wall, s * 9.5, 4.5, 0));
  c.add(box(30, 1.2, .32, std('#2F5A9A'), 0, .6, -8.05)); for (const s of [-1, 1]) canasta(c, s * 6.6, -7.9);
  for (let r = 0; r < 4; r++) { const b = box(18, .45, .8, std(['#C9361F', '#B02A18'][r % 2], { roughness: .7 }), 0, .22 + r * .45, -4.6 - r * .8); b.receiveShadow = true; c.add(b); }
  const R = rng(o.seed || 21); const sp = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 22; i++) if (R() < (o.vacio ? .15 : .9)) sp.push([-8.4 + i * .8 + R() * .2, -4.6 - r * .8, .45 + r * .45]); crowd(c, sp, { h: 1.35, seed: 5, raised: o.raised ?? .6 });
  lp(c, ['OLIMPIADAS DEL INSTITUTO 🏆'], 4.6, [0, 5.0, -8.0], { bg: '#2F5A9A' });
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const g = glowSprite('#FFF6E0', 1.2, .8); g.position.set(s * (2 + i * 2.2), 7.4, -3); c.add(g); }
  c.add(new THREE.HemisphereLight('#FFF6E8', '#6A5040', 1.15)); const top = new THREE.SpotLight('#FFF2DC', 60, 26, .9, .6, 1.1); top.position.set(1, 10, 5); top.target.position.set(0, 0, -1); top.castShadow = true; c.add(top, top.target); };
// cronómetro que devuelve su actualizador
const CRN = (c, pos, w, fn) => { const m = crono(c, pos, w, fn); return (u) => m.userData.upd(u); };
// pizarra de datos: título y filas
const panelDT = (tit, rows) => canvasTex(900, 160 + rows.length * 120, (x) => { const H = 160 + rows.length * 120; x.fillStyle = 'rgba(20,24,38,.94)'; x.beginPath(); x.roundRect(0, 0, 900, H, 30); x.fill(); x.fillStyle = '#F2C14E'; x.beginPath(); x.roundRect(0, 0, 900, 120, [30, 30, 0, 0]); x.fill(); x.fillStyle = '#1E2230'; x.font = '900 62px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(tit, 450, 62); x.fillStyle = '#FFFFFF'; x.font = '800 58px Inter'; x.textAlign = 'left'; rows.forEach((r, i) => x.fillText(r, 50, 190 + i * 120)); });
const panelD = (c, tit, rows, w, pos) => { const h = w * (160 + rows.length * 120) / 900; const m = cut(panelDT(tit, rows), w, h); m.material.toneMapped = false; m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };


// ===================== MADRUGADA: piezas propias =====================
const CZ2 = (x = 0, z = 0, dd = 4.2, ty = 1.3) => [[x - .25, ty + .2, z + dd], [x, ty, z], [x + .25, ty + .15, z + dd - .5], [x, ty, z]];
const CZ1 = (x = 0, z = 0, dd = 2.5, ty = 1.55) => [[x - .1, ty + .08, z + dd], [x, ty, z], [x + .1, ty + .05, z + dd - .35], [x, ty, z]];
const CZW = (x = 0, z = 0, dd = 6.5, ty = 1.4) => [[x - .6, ty + .5, z + dd], [x, ty, z], [x + .6, ty + .4, z + dd - .6], [x, ty, z]];
const RIEM = (k, u) => k.pose({ armL: [40, 70], armR: [40, 70], lean: 6 + Math.sin(u * 14) * 4, bob: Math.abs(Math.sin(u * 14)) * .03 });
const tapaB = (k, u) => k.pose({ armL: [125, 150], armR: [125, 150], lean: 5 + Math.sin(u * 14) * 3, bob: Math.abs(Math.sin(u * 14)) * .02 });
const shh = (k) => k.pose({ armL: [12, 8], armR: [128, 150], head: 3 });
const typeP = (k, u) => k.pose({ armL: [62, 80], armR: [62 + Math.abs(Math.sin(u * 16)) * 8, 80], head: 8 });
const phoneP = (k) => k.pose({ armL: [12, 8], armR: [72, 95], head: 8 });
const blowP = (k, u) => k.pose({ armL: [60, 70], armR: [60, 70], head: 5 + Math.sin(u * 3) * 2 });
const brazosC = (k, u) => k.pose({ armL: [48, 68], armR: [48, 68], bob: Math.abs(Math.sin(u * 22)) * .006 });
// tú: sudadera turquesa · ella: sudadera amarilla
const YM = (o = {}) => YO({ outfit: 'hero', ...o });
const EM = (o = {}) => ELLA({ outfit: 'amarelo', ...o });
// ella con linterna en la frente
const lintOn = (k) => { if (k.lin) return; const b = box(.13, .07, .05, std('#2A2A34'), 0, .28, .13); k.head.add(b); const g = glowSprite('#FFF4C8', .55, .95); g.position.set(0, .28, .17); k.head.add(g); const l = new THREE.PointLight('#FFF0C8', 1.4, 3.2, 1.6); l.position.set(0, .28, .3); k.head.add(l); k.lin = g; };
const EML = (o = {}) => { const p = o.pose; return EM({ ...o, pose: (k, u) => { lintOn(k); p ? p(k, u) : k.pose(); } }); };
// abuela con rulos
const rulosOn = (k) => { if (k.rul) return; const M = std('#F29AB0', { roughness: .6 }); for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .12, 10), M); r.rotation.z = Math.PI / 2; r.position.set(-.16 + i * .08, .3 + Math.sin(i / 4 * Math.PI) * .05, .02); k.head.add(r); } k.rul = 1; };
const ABUR = (o = {}) => { const p = o.pose; return ABUELA({ ...o, pose: (k, u) => { rulosOn(k); p ? p(k, u) : k.pose(); } }); };
const PANAD = (o = {}) => H({ outfit: 'avental', glow: 0, tint: '#E8D2B8', ...o });
const PERRM = (o = {}) => ({ tipo: 'perro', s: .8, ...o });
const GATM = (o = {}) => ({ tipo: 'gato', s: .7, ...o });
// estrellas fugaces: sprites alargados que cruzan el cielo lejano
const meteorT = () => canvasTex(512, 24, (x) => { x.clearRect(0, 0, 512, 24); const g = x.createLinearGradient(0, 0, 512, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.85, 'rgba(220,235,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,1)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 12); x.lineTo(500, 4); x.arc(500, 12, 8, -Math.PI / 2, Math.PI / 2); x.lineTo(0, 12); x.fill(); });
const METEOROS = (c, n = 6, o = {}) => { const R = rng(o.seed || 7); const T = meteorT(); const M = []; for (let i = 0; i < n; i++) { const mat = new THREE.SpriteMaterial({ map: T, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, toneMapped: false }); const s = new THREE.Sprite(mat); s.renderOrder = 3; c.add(s); const ang = -.35 - R() * .5; M.push({ s, x0: (R() - .5) * (o.wx || 60), y0: (o.y || 18) + R() * (o.wy || 14), z: o.z ?? -45, ang, off: R() * 10, per: 2.2 + R() * 3.5, len: 6 + R() * 7 }); }
  return (u, rate = 1, at = null) => M.forEach((m, i) => { let ph; if (at && at[i] !== undefined) { ph = (u - at[i]) / .9; } else { ph = (((u * rate + m.off) % m.per) / m.per) / .3; } const on = rate > 0 || at; if (!on || ph < 0 || ph > 1) { m.s.visible = false; return; } m.s.visible = true; const dx = Math.cos(m.ang), dy = Math.sin(m.ang); m.s.position.set(m.x0 + dx * ph * m.len * 2, m.y0 + dy * ph * m.len * 2, m.z); m.s.material.rotation = m.ang; m.s.scale.set(m.len * (.4 + .6 * Math.sin(ph * Math.PI)), m.len * .05, 1); m.s.material.opacity = Math.sin(ph * Math.PI); }); };
// cielo del amanecer detrás de la ciudad
const amanecerT = () => canvasTex(64, 512, (x) => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#1A2A5A'); g.addColorStop(.45, '#4A6AB0'); g.addColorStop(.75, '#F2A86A'); g.addColorStop(1, '#FFD89A'); x.fillStyle = g; x.fillRect(0, 0, 64, 512); });
const AMAN = (c) => { const D = new THREE.Color('#03040A'), M = new THREE.Color('#3A5A9A'), N = new THREE.Color('#E8A070'); const g = glowSprite('#FFB070', 40, 0); g.position.set(8, 2, -58); g.renderOrder = -1; g.material.fog = false; c.add(g); const h = new THREE.HemisphereLight('#FFD8B0', '#4A4A60', 0); c.add(h); return (k) => { const col = k < .5 ? D.clone().lerp(M, k * 2) : M.clone().lerp(N, (k - .5) * 2); c.background = col; if (c.fog) c.fog.color.copy(col); g.material.opacity = .9 * smooth(.4, 1, k); h.intensity = 1.2 * k; }; };
// azotea: manta, cojines, termo, galletas
const AZOX = (c, o = {}) => { const mt = box(2.3, .04, 1.5, std(o.col || '#4A86C7', { roughness: .95 }), .3, .02, .1); mt.receiveShadow = true; c.add(mt); for (const s of [-1, 1]) { const cj = box(.42, .1, .3, std(s < 0 ? '#E8667F' : '#F2C14E', { roughness: .9 }), -.62, .07, .08 + s * .38); c.add(cj); } const t = termo(); t.position.set(1.7, .14, .95); c.add(t); const g = galletas(c, .7); g.position.set(1.75, .09, -.55); g.rotation.x = -Math.PI / 2; const ant = box(.04, 1.6, .04, std('#6A6E78', { metalness: .5 }), -3.2, .8, -2.5); c.add(ant); c.add(box(.6, .04, .04, std('#6A6E78', { metalness: .5 }), -3.2, 1.5, -2.5)); const l = new THREE.PointLight('#9AAAF0', .6, 6, 1.6); l.position.set(0, 2.2, 1.2); c.add(l); return { t, g }; };
// tumbados en la manta (cabeza hacia -x)
const TUMY = (o = {}) => DORM(YM, { x: 1.25, z: .45, y: .1, eyes: [[0, 'look']], ...o });
const TUME = (o = {}) => DORM(EM, { x: 1.25, z: -.3, y: .1, eyes: [[0, 'look']], ...o });
// ventana de la cocina con escalera de incendios
const VENTX = (c, x = 1.2, z = -2.3) => { const F = std('#EDE7DA'); c.add(box(1.3, .1, .2, F, x, 1.0, z)); c.add(box(1.3, .1, .2, F, x, 2.3, z)); for (const s of [-1, 1]) c.add(box(.1, 1.4, .2, F, x + s * .6, 1.65, z)); const gl = box(1.1, 1.2, .02, new THREE.MeshBasicMaterial({ color: '#0E1630' }), x, 1.65, z - .12); c.add(gl); const st = cut(canvasTex(256, 256, (q) => { q.fillStyle = '#0E1630'; q.fillRect(0, 0, 256, 256); q.fillStyle = '#FFFFFF'; const R = rng(4); for (let i = 0; i < 40; i++) q.fillRect(R() * 256, R() * 256, 2, 2); }), 1.1, 1.2); st.position.set(x, 1.65, z - .1); c.add(st); const met = std('#3A3E48', { metalness: .6, roughness: .4 }); for (const s of [-1, 1]) c.add(box(.04, 1.6, .04, met, x + s * .25, 1.9, z - .4)); for (let i = 0; i < 7; i++) c.add(box(.5, .03, .03, met, x, 1.2 + i * .22, z - .4)); return gl; };
// el asteroide Faetón y la Tierra
const FAETON = (c, pos, s = 1) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.5 * s, 1), std('#6A625A', { roughness: 1, flatShading: true })); g.add(m); g.position.set(...pos); c.add(g); const P = []; const R = rng(9); for (let i = 0; i < 60; i++) { const p = glowSprite('#C8B8A8', .08 + R() * .08, .6); c.add(p); P.push([p, R(), R(), R()]); } return (u) => { m.rotation.x = u * .3; m.rotation.y = u * .5; P.forEach(([p, a, b, d], i) => { const f = ((u * .08 + a) % 1); p.position.set(pos[0] + f * 6 + (b - .5) * .5, pos[1] - f * 1.2 + (d - .5) * .5, pos[2] - f * 1.5); p.material.opacity = (1 - f) * .7; }); }; };
const TIERRA = (c, pos, r = 1.2) => { const t = canvasTex(512, 256, (x) => { x.fillStyle = '#2A6AC8'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#4AA85A'; const R = rng(12); for (let i = 0; i < 14; i++) { x.beginPath(); x.ellipse(R() * 512, 40 + R() * 180, 30 + R() * 60, 20 + R() * 40, R() * 3, 0, 7); x.fill(); } x.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 10; i++) { x.beginPath(); x.ellipse(R() * 512, R() * 256, 40 + R() * 50, 6, 0, 0, 7); x.fill(); } }); const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshStandardMaterial({ map: t, roughness: .7 })); m.position.set(...pos); c.add(m); const at = glowSprite('#6AB0FF', r * 3, .35); at.position.set(...pos); c.add(at); return (u) => { m.rotation.y = u * .15; }; };
// calle de noche con farolas que zumban
const FAROLAS = (c, xs = [-3, 0, 3], z = -1.6) => { const F = []; for (const x of xs) { c.add(box(.08, 3.2, .08, std('#2A2E36', { metalness: .5 }), x, 1.6, z)); c.add(box(.5, .08, .2, std('#2A2E36'), x + .2, 3.2, z)); const g = glowSprite('#FFC878', 1.4, .7); g.position.set(x + .38, 3.12, z); c.add(g); const l = new THREE.PointLight('#FFC070', 2.2, 6, 1.6); l.position.set(x + .38, 3.0, z + .3); c.add(l); F.push([g, l]); } return (u) => F.forEach(([g, l], i) => { const f = .85 + .15 * Math.sin(u * 37 + i * 2); g.material.opacity = .7 * f; l.intensity = 2.2 * f; }); };
const CONTENEDOR = (c, x, z) => { c.add(box(1.4, 1.1, .9, std('#2E6A3A', { roughness: .7 }), x, .55, z)); c.add(box(1.46, .08, .96, std('#24502E'), x, 1.14, z)); };
// zumbido de farola
const bzzT = () => wordTex('bzzz…', '#FFE0A0', 120);

// ===================== MADRUGADA · ESCENAS: intro, capítulo 1, 2 (frases 0–87) =====================
const NK = { exposure: .95, bloom: .55, vig: .7 };
const CUAM = { amb: 'sala', ambo: { wall: '#2E2E5A', night: true }, look: { exposure: .9, bloom: .6, vig: .72 } };
const AULM = { amb: 'aula', look: { exposure: 1.0, bloom: .3, vig: .45 } };
const GRM = { amb: 'gris', look: MENTE };
const CALM = { amb: 'barrio', ambo: { night: true }, look: { exposure: .98, bloom: .55, vig: .66 } };
const SALM = { amb: 'sala', ambo: { wall: '#3A3A5A', night: true }, look: NK };
const PUEM = { amb: 'puente', ambo: { tipo: 'alto' }, look: { exposure: 1.0, bloom: .3, vig: .45 } };
const PUEB = { amb: 'puente', ambo: { tipo: 'bajo' }, look: { exposure: 1.0, bloom: .3, vig: .45 } };
const CHAM = { amb: 'sala', ambo: { wall: '#22223E', night: true }, look: { exposure: .9, bloom: .55, vig: .75 } };
// tu cuarto: cama, lámpara apagada, móvil que brilla
const DYO = (o = {}) => DUERMOYO({ x: 1.05, y: .98, ...o });
const CUAX = (c) => { camaX(c, 0, -1.2); const v = box(1.4, 1.1, .05, new THREE.MeshBasicMaterial({ color: '#141E40' }), 1.9, 2.0, -2.9); c.add(v); const s = cut(canvasTex(256, 200, (q) => { q.fillStyle = '#141E40'; q.fillRect(0, 0, 256, 200); q.fillStyle = '#FFFFFF'; const R = rng(2); for (let i = 0; i < 30; i++) q.fillRect(R() * 256, R() * 200, 2, 2); q.fillStyle = '#F4F0DC'; q.beginPath(); q.arc(190, 50, 22, 0, 7); q.fill(); }), 1.3, 1.0); s.position.set(1.9, 2.0, -2.86); c.add(s); const l = new THREE.PointLight('#8AA0F0', .8, 5, 1.6); l.position.set(1.6, 2.0, -1.8); c.add(l); };
// el móvil en la cama, brillando
const MOVCAMA = (c, x = 1.0, z = -.42) => { const m = movilNube(); m.scale.setScalar(.25); m.rotation.x = -1.2; m.position.set(x, .95, z); c.add(m); const l = new THREE.PointLight('#9FC0FF', 0, 2.4, 1.6); l.position.set(x, 1.3, z + .2); c.add(l); return (k) => { l.intensity = 2.2 * k; m.position.y = .95 + (k > .5 ? Math.abs(Math.sin(performance.now() * 0)) : 0); }; };
// chat de pantalla completa (ella)
const CHATE = (c, msgs, hora) => chat(c, [0, 1.5, -.3], .95, msgs, { hora, name: 'ELLA 💛' });
// tienda iluminada en la calle (panadería)
const PANFX = (c, x = 1.6, z = -2.2) => { c.add(box(2.6, 2.8, .2, std('#5A4030'), x, 1.4, z - .2)); const p = lightPanel(2.0, 1.4, '#FFE2A8', 2.2); p.position.set(x, 1.5, z - .08); c.add(p); const l = new THREE.PointLight('#FFD090', 3, 5, 1.6); l.position.set(x, 1.6, z + .6); c.add(l); const s = cut(labelT(['PANADERÍA 🥖'], { bg: '#6C4A2C', fg: '#FFE7B8', size: 80, w: 768, h: 160 }), 1.9, .4); s.position.set(x, 2.6, z - .05); c.add(s); };

// ===================== ISLA DÍA 2: piezas propias =====================
import { radio as radioM, lata as lataM, diario as diarioM, barcoOscuro, letraV, lena } from './amb10.js';
const NOC = { amb: 'playa', ambo: { mode: 'noche' } };
const AMA = { amb: 'playa', ambo: { mode: 'amanecer' } };
const DIA2 = { amb: 'playa', ambo: { mode: 'dia' } };
const SEL = { amb: 'selva', ambo: {} };
const EST = { amb: 'estacion', ambo: {} };
const ESTN = { amb: 'estacion', ambo: { night: true }, look: { exposure: 1.05, bloom: .55, vig: .65 } };
const ESTI = { amb: 'estacionIn', ambo: {}, look: { exposure: 1.0, bloom: .3, vig: .6 } };
const ESTIN = { amb: 'estacionIn', ambo: { night: true }, look: { exposure: 1.05, bloom: .45, vig: .7 } };
const MENT = { amb: 'gris', look: MENTE };
const conRefugio = (c, x = -2.3, z = -1.6) => { const r = refugio(1, true); r.position.set(x, 0, z); r.rotation.y = .5; c.add(r); return r; };
const conRefugioD = (c, x = -2.3, z = -1.6) => { const r = refugio(1, false); r.position.set(x, 0, z); r.rotation.y = .5; c.add(r); return r; };
const FOGON = (c, pos = [0, 0, .9], k0 = 1) => { const f = fogata(); f.position.set(...pos); c.add(f); const ch = chispas(c, [pos[0], pos[1] + .3, pos[2]]); return (u) => { f.tick(u); f.scale.setScalar(k0); ch(u); }; };
const XF = (c) => { conRefugio(c); return FOGON(c, [0, 0, .9]); };
const FUEGO2 = (eY = [[0, 'look']], eE = [[0, 'look']], o = {}) => ({ ...NOC, A: [SA(YO, -.6, .5, { eyes: eY, talk: o.ty, pose: o.py }), SA(EIS, .6, .5, { eyes: eE, talk: o.te, pose: o.pe })], c: [[0, 1.2, 4.0], [0, .98, .5], [0, 1.2, 3.6], [0, .98, .5]], x: XF });
const HUGO = (o = {}) => H({ outfit: 'hugo', hair: 'afro', hairc: '#2A1A10', glow: 0, tint: '#F0DCC8', ...o });
const EID = (o = {}) => EI({ eyes: [[0, 'look']], ...o });
const brazoE = (k) => k.pose({ armL: [12, 8], armR: [62, -30] });
const pinzaP = (k, u) => k.pose({ armL: [12, 8], armR: [70 + Math.abs(Math.sin(u * 5)) * 30, 30] });
const tiraP = (k, u) => k.pose({ armL: [60, 20], armR: [60, 20], lean: -12 - Math.abs(Math.sin(u * 3)) * 6 });
const levanta = (k, u) => k.pose({ armL: [150, 30], armR: [150, 30], bob: Math.abs(Math.sin(u * 6)) * .03 });
const ronca = (k, u) => { k.pose({ armL: [10, 6], armR: [10, 6] }); deitar(k); k.root.position.y = .14 + Math.sin(u * 2) * .01; };
const microP = (k) => k.pose({ armL: [12, 8], armR: [115, 130], head: 4 });
const cangB = (c, w, pos) => { const m = cangrejo(w); m.position.set(pos[0], pos[1] ?? w * .32, pos[2]); c.add(m); return m; };
const cocoV = (c, pos) => { const g = coco(1); g.position.set(...pos); c.add(g); const h = new THREE.Mesh(new THREE.CircleGeometry(.07, 14), std('#F4F0E4')); h.position.set(pos[0], pos[1] + .12, pos[2]); h.rotation.x = -Math.PI / 2; c.add(h); return g; };
const MOVIL = (c, k, lines, o = {}) => { const m = movilI(lines, { hora: '00:13', ...o }); m.scale.setScalar(.3); c.add(m); const gl = glowMovil(c, k); return (on = 1) => { m.visible = on > .5; enMano(m, k, -.05, .08, .15); if (on > .5) gl(); }; };
const ruedaT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); for (let i = 0; i < 12; i++) { x.save(); x.translate(128, 128); x.rotate(i / 12 * Math.PI * 2); x.fillStyle = `rgba(230,236,255,${.15 + i / 14})`; x.beginPath(); x.roundRect(-10, -100, 20, 50, 10); x.fill(); x.restore(); } });
const ruido = (c, pos, w = 2.4) => { const t = canvasTex(512, 160, (x) => { x.clearRect(0, 0, 512, 160); x.strokeStyle = '#F2C14E'; x.lineWidth = 5; x.beginPath(); const R = rng(4); for (let i = 0; i <= 512; i += 6) x.lineTo(i, 80 + (R() - .5) * 120); x.stroke(); }); const m = cut(t, w, w * 160 / 512); m.position.set(...pos); m.renderOrder = 5; m.castShadow = false; c.add(m); return (u, k = 1) => { m.visible = k > .02; m.scale.y = .3 + Math.abs(Math.sin(u * 17)) * k; }; };
const hojaD = (c, w = .22) => { const m = cut(canvasTex(200, 200, (x) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, 200, 200); x.strokeStyle = '#C8C0A8'; x.lineWidth = 3; x.beginPath(); x.moveTo(100, 0); x.lineTo(100, 200); x.moveTo(0, 100); x.lineTo(200, 100); x.stroke(); }), w, w); m.renderOrder = 4; m.castShadow = false; c.add(m); return m; };
const notaD = () => canvasTex(640, 400, (x) => { x.fillStyle = '#F4EAD0'; x.fillRect(0, 0, 640, 400); x.strokeStyle = 'rgba(80,110,160,.35)'; x.lineWidth = 2; for (let y = 40; y < 400; y += 34) { x.beginPath(); x.moveTo(20, y); x.lineTo(620, y); x.stroke(); } x.fillStyle = '#2A2A3A'; x.font = '700 40px Caveat'; x.fillText('Si alguien lee esto:', 40, 120); x.fillText('no encendáis fuego por la noche.', 40, 190); x.fillText('Ellos lo ven.', 40, 260); x.font = '700 30px Caveat'; x.fillStyle = '#8A3A2A'; x.fillText('(ayer)', 500, 340); });
const humoBlanco = (c, pos, n = 8) => { const S0 = []; for (let i = 0; i < n; i++) { const g = glowSprite('#F4F2EE', .9, 0); g.material.fog = false; c.add(g); S0.push(g); } return (u, k = 1) => S0.forEach((g, i) => { const f = (u * .25 + i / n) % 1; g.position.set(pos[0] + Math.sin(i * 2 + u * .5) * .4 + f * 1.2, pos[1] + f * 6, pos[2]); g.scale.setScalar(.8 + f * 3.5); g.material.opacity = k * .75 * Math.sin(f * Math.PI); }); };
const morseT = () => canvasTex(900, 200, (x) => { x.clearRect(0, 0, 900, 200); x.fillStyle = '#F2C14E'; let px = 40; for (const s of '...---...') { if (s === '.') { x.beginPath(); x.arc(px + 22, 100, 22, 0, 7); x.fill(); px += 70; } else { x.beginPath(); x.roundRect(px, 78, 110, 44, 22); x.fill(); px += 140; } } });
const pregT = (n) => canvasTex(420, 300, (x) => { x.fillStyle = '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 420, 300, 26); x.fill(); x.fillStyle = '#6A3AB8'; x.beginPath(); x.roundRect(0, 0, 420, 90, [26, 26, 0, 0]); x.fill(); x.fillStyle = '#fff'; x.font = '900 52px Fraunces'; x.textAlign = 'center'; x.fillText(n, 210, 66); x.fillStyle = '#2A2A34'; x.font = '800 30px Inter'; x.fillText('15 MINUTOS', 210, 170); x.fillStyle = '#8A8A96'; x.font = '700 26px Inter'; x.fillText('12 PREGUNTAS', 210, 230); });
const ICW = (c, txt, w, pos, col = '#F2C14E', size = 150) => { const wp = Math.max(256, Math.ceil(txt.length * size * .66) + 60); const m = cut(wordTex(txt, col, size, wp, 200), w, w * 200 / wp); m.position.set(...pos); m.renderOrder = 6; c.add(m); return m; };
const LUZB = (c, pos) => lucecita(c, pos, .5);

// ===================== INTRO =====================
// 0. "No estáis solos aquí."
E(I(0), (d, a) => ({ ...NOC, A: [], c: [[0, 1.0, 1.55], [0, 1.0, 0], [0, 1.0, 1.35], [0, 1.0, 0]], look: { ...LK.noche, vig: .78 },
  x: (c) => { const m = movilI(['DESCONOCIDO', '', 'No estáis', 'solos aquí.'], { hora: '23:47' }); m.scale.setScalar(.75); m.position.set(0, 1.0, 0); c.add(m); const l = new THREE.PointLight('#9FC0FF', 2, 2.5, 1.6); l.position.set(0, 1, .5); c.add(l); return (u) => { m.position.y = 1.0 + Math.sin(u * 2) * .01; }; } }));
// 1. Cuatro palabras. En un móvil sin cobertura. En una isla donde no hay nadie.
E(I(1), (d, a) => ({ ...NOC, A: [SA(YO, -.3, .5, { eyes: [[0, 'wide']], pose: (k) => k.pose({ armL: [12, 8], armR: [80, 70] }) })], c: CUx(-.1, 1.1, 2.9),
  L: [[['4 PALABRAS'], 'cuatro', 'y', [-.1, 1.68, .3], .9], [['📵 SIN COBERTURA'], 'cobertura', 'r', [-.1, 1.68, .3], 1.3], [['🏝️ SIN NADIE'], 'nadie', 'w', [-.1, 1.68, .3], 1.1, 1]],
  x: (c, A) => { const F = XF(c); const M = MOVIL(c, A[0], ['DESCONOCIDO', '', 'No estáis', 'solos aquí.'], { hora: '23:47' }); return (u) => { F(u); M(1); }; } }));
// 2. Y allí, entre las palmeras, una luz que se enciende… y se apaga.
E(I(2), (d, a) => { const te = R0(a, 'enciende'), ta = R0(a, 'apaga'); return { ...NOC, A: [YO({ x: -.3, z: 2.2, eyes: [[0, 'wide']] }), EIS({ x: .3, z: 2.2, eyes: [[0, 'wide']] })], cam: [[0, 1.3, 5.8], [-4, 1.6, -3], [0, 1.3, 5.2], [-4, 1.6, -3]], look: { ...LK.noche, vig: .7 },
  x: (c) => { const L0 = LUZB(c, [-4.4, 1.7, -3.2]); return (u) => L0(smooth(te, te + .3, u) * (1 - smooth(ta, ta + .15, u))); } }; });
// 3. Ella te agarra del brazo. Esta vez no hay ningún cangrejo.
E(I(3), (d, a) => { const tc = R0(a, 'cangrejo'); return { ...NOC, A: [YO({ x: -.35, z: .5, eyes: [[0, 'wide']] }), EIS({ x: .25, z: .5, eyes: [[0, 'wide']], pose: (k) => k.pose({ armL: [12, 8], armR: [70, 95] }) })], c: [[0, 1.35, 3.6], [-.05, 1.2, .5], [0, 1.35, 3.2], [-.05, 1.2, .5]],
  L: [[['🦀 ❌'], tc - .2, 'w', [-.05, 2.2, .5], .8, 1]], x: XF }; });
// 4. "Dime que tú también lo has visto." "Lo he visto."
E(I(4), (d, a) => { const tl = R0(a, 'lo', 1.2); return { ...NOC, A: [YO({ x: -.45, z: .5, eyes: [[0, 'wide']], talk: [[tl, d]] }), EIS({ x: .45, z: .5, eyes: [[0, 'wide']], talk: [[0, tl - .2]], pose: brazoE })], c: [[0, 1.4, 3.8], [0, 1.25, .5], [0, 1.4, 3.4], [0, 1.25, .5]],
  H: [[['DIME QUE TÚ TAMBIÉN', 'LO HAS VISTO.'], .05, [.6, 2.1, .5], 1.5, tl - .15, 50], [['LO HE VISTO.'], tl, [-.6, 2.1, .5], 1.0, 99, 52]], x: XF }; });
// 6. Esto es el día dos. Hoy vais a descubrir de dónde viene esa luz. Vais a jugar a un juego… Y vais a encontrar algo…
E(I(6), (d, a) => { const tl = R0(a, 'luz'), tj = R0(a, 'juego'), te = R0(a, 'encontrar'); return { ...DIA2, A: [YI({ x: -.5, z: .4, eyes: [[0, 'look'], [te, 'wide']] }), EID({ x: .5, z: .4, eyes: [[0, 'happy'], [te, 'wide']] })], c: [[-1.2, 1.6, 6.2], [0, 1.6, 0], [1.2, 1.5, 5.4], [0, 1.6, 0]],
  x: (c) => { conRefugioD(c); const g = gaviotas(c); const t0 = lab(c, ['DÍA 2'], 1.6, [0, 2.65, .3], { bg: '#F2C14E', fg: '#2A2A34', size: 110 }); const L = SEQ(c, a, [[['💡 LA LUZ'], tl - .2, 'w', [0, 2.30, .6], 1.2], [['❓ UN JUEGO'], tj - .2, 'p', [0, 2.30, .6], 1.2], [['⚠️ ALGO QUE NO', 'DEBERÍA ESTAR AQUÍ'], te - .1, 'r', [0, 2.30, .6], 1.9, 1]], [0, 0, 0]);
    return (u, cam) => { g(u, cam); pop(t0, u, .05, 1e9, cam); L(u, cam); }; } }; });
// 7. Si vienes del día uno, gracias por pedirlo. Y si es tu primera vez… suscríbete y activa la campanita…
E(I(7), (d, a) => { const ts = R0(a, 'suscribete'); return { ...DIA2, A: [YI({ x: -1.3, eyes: [[0, 'happy']], pose: (k, u) => (u > ts ? point(k) : wave(k, u)) }), EID({ x: 1.3, eyes: [[0, 'happy']], pose: (k, u) => (u > ts ? k.pose() : wave(k, u + 1)) })], c: CM.M,
  x: (c) => { conRefugioD(c); const t1 = lab(c, ['🙏 GRACIAS POR PEDIRLO'], 2.2, [0, 2.35, .6], { bg: '#F2C14E', fg: '#2A2A34' }); const sb = suscribe(1.3); c.add(sb); sb.position.set(0, 2.2, .3); return (u, cam) => { pop(t1, u, R0(a, 'gracias') - .1, ts - .2, cam); pop(sb, u, ts - .1, 1e9, cam); }; } }; });
// 8. Vamos con el día dos.
E(I(8), (d, a) => ({ ...AMA, A: [], cam: [[0, 1.8, 9], [0, 2.2, 0], [0, 1.9, 7.8], [0, 2.2, 0]],
  x: (c) => { const t = lab(c, ['DÍA 2'], 2.4, [0, 2.2, .5], { bg: '#2A2A34', fg: '#F2C14E', size: 120 }); return (u, cam) => pop(t, u, .05, 1e9, cam); } }));

// ===================== CAPÍTULO 1: LA NOCHE MÁS LARGA =====================
CAP(I(9), 'UNO', 'LA NOCHE MÁS LARGA', 'playa', { mode: 'noche' }, [[0, 1.6, 9.5], [0, 2.6, 3.4], [0, 1.6, 8.8], [0, 2.9, 3.4]], (c) => { viaLactea(c, .4); return null; });
// 10. Nadie duerme. Ni tú. Ni ella.
E(I(10), (d, a) => { const tt = R0(a, 'tu'), te = R0(a, 'ella'); return { ...FUEGO2([[0, 'wide']], [[0, 'wide']]), c: [[0, 1.2, 4.2], [0, .98, .5], [0, 1.15, 3.6], [0, .98, .5]],
  L: [[['😳 NADIE DUERME'], .05, 'w', [0, 1.7, .6], 1.6, tt - .2], [['NI TÚ'], tt - .1, 'y', [-.6, 1.6, .6], .7, 1], [['NI ELLA'], te - .1, 'p', [.6, 1.6, .6], .8, 1]] }; });
// 11. Os quedáis sentados junto al fuego, de espaldas a la selva, mirando la oscuridad…
E(I(11), (d, a) => ({ ...FUEGO2([[0, 'look']], [[0, 'look']]), cam: [[3.0, 2.2, -4.0], [0, .9, .5], [2.4, 2.0, -3.4], [0, .9, .6]], look: { ...LK.noche, vig: .75 },
  L: [[['🌴 LA SELVA, DETRÁS'], 'espaldas', 'w', [0, 2.0, -1.0], 1.6, 1]] }));
// 12. Cada vez que cruje una rama, os dais un susto. Cada vez que sopla el viento, os dais otro.
E(I(12), (d, a) => { const t1 = R0(a, 'susto'), t2 = R0(a, 'otro'); const j = (u) => (u > t1 - .3 && u < t1 + .5) || (u > t2 - .3 && u < t2 + .5); return { ...FUEGO2([[0, 'look'], [t1 - .3, 'wide'], [t1 + 1.2, 'look'], [t2 - .3, 'wide']], [[0, 'look'], [t1 - .3, 'wide'], [t1 + 1.2, 'look'], [t2 - .3, 'wide']]), shake: (u) => (j(u) ? .012 : 0),
  L: [[['CRACK'], R0(a, 'cruje') - .1, 'r', [-1.6, 1.8, -1.0], .8, t1 + 1], [['FFFFFF'], R0(a, 'sopla') - .1, 'b', [1.6, 1.8, -1.0], .9, t2 + 1]] }; });
// 14. Intentas contestar al mensaje. Escribes: "¿Quién eres?"
E(I(14), (d, a) => { const te = R0(a, 'escribes'); return { ...NOC, A: [SA(YO, -.2, .5, { eyes: [[0, 'down']], pose: (k, u) => (u > te ? teclea(k, u) : k.pose({ armL: [12, 8], armR: [80, 70] })) })], c: CUx(.1, 1.05, 2.4),
  x: (c, A) => { const F = XF(c); const M = MOVIL(c, A[0], ['TÚ:', '', '¿Quién eres?']); const L = SEQ(c, a, [[['¿QUIÉN ERES?'], te + .3, 'w', [.1, 1.6, .3], 1.2, 1]], [0, 0, 0]); return (u, cam) => { F(u); M(1); L(u, cam); }; } }; });
// 15. Enviar. Una rueda que gira. Y gira. Y gira. Error. Mensaje no enviado.
E(I(15), (d, a) => { const tr = R0(a, 'rueda'), te = R0(a, 'error'); return { ...NOC, A: [], c: [[0, 1.0, 1.55], [0, 1.0, 0], [0, 1.0, 1.4], [0, 1.0, 0]], look: { ...LK.noche, vig: .78 },
  x: (c) => { const m1 = movilI(['¿Quién eres?', '', '', 'ENVIANDO…']), m2 = movilI(['¿Quién eres?', '', '❗ ERROR', 'NO ENVIADO']); for (const m of [m1, m2]) { m.scale.setScalar(.75); m.position.set(0, 1.0, 0); c.add(m); } const r = cut(ruedaT(), .22, .22); r.position.set(0, .95, .05); r.renderOrder = 7; c.add(r); const l = new THREE.PointLight('#9FC0FF', 2, 2.5, 1.6); l.position.set(0, 1, .5); c.add(l);
    const t = lab(c, ['❌ MENSAJE NO ENVIADO'], 1.1, [0, 1.52, .1], RED); return (u, cam) => { m1.visible = u < te; m2.visible = u >= te; r.visible = u > tr - .3 && u < te; r.rotation.z = -u * 6; pop(t, u, te + .2, 1e9, cam); }; } }; });
// 18. Cinco por ciento de batería. Apagas el móvil. Otra vez. Ya casi es una tradición.
E(I(18), (d, a) => { const ta = R0(a, 'apagas'); return { ...NOC, A: [SA(YO, -.2, .5, { eyes: [[0, 'flat']], pose: (k) => k.pose({ armL: [12, 8], armR: [80, 70] }) })], c: CUx(.1, 1.05, 2.5),
  L: [[['🔋 5 %'], .1, 'r', [.1, 1.6, .3], .7, ta - .1], [['📴 OTRA VEZ'], ta + .4, 'w', [.1, 1.6, .3], 1.0], [['UNA TRADICIÓN'], 'tradicion', 'y', [.1, 1.6, .3], 1.3, 1]],
  x: (c, A) => { const F = XF(c); const M = MOVIL(c, A[0], ['', '', '🔋 5 %', '']); return (u) => { F(u); M(u < ta + .3 ? 1 : 0); }; } }; });
// 20. "Vale", dice ella, muy bajito. "Opción uno: … ayudar. Opción dos: … comer."
E(I(20), (d, a) => { const t2 = R0(a, 'opcion', R0(a, 'ayudar')); return { ...FUEGO2([[0, 'look'], [t2 + .8, 'wide']], [[0, 'look']], { te: [[0, d]] }), c: [[.3, 1.15, 3.4], [.3, .98, .5], [.3, 1.15, 3.0], [.3, .98, .5]],
  H: [[['OPCIÓN 1: NOS', 'QUIERE AYUDAR. 🙂'], R0(a, 'opcion') - .1, [.6, 1.65, .6], 1.3, t2 - .1, 46], [['OPCIÓN 2: NOS', 'QUIERE COMER. 😬'], t2 - .1, [.6, 1.65, .6], 1.3, 99, 46]] }; });
// 21. "¿Por qué siempre hay una opción dos?" "Porque estamos en una isla."
E(I(21), (d, a) => { const tp = R0(a, 'porque'); return { ...FUEGO2([[0, 'wide']], [[0, 'look'], [tp, 'flat']], { ty: [[0, tp - .2]], te: [[tp, d]] }),
  H: [[['¿POR QUÉ SIEMPRE HAY', 'UNA OPCIÓN DOS?'], .05, [-.6, 1.65, .6], 1.3, tp - .1, 46], [['PORQUE ESTAMOS', 'EN UNA ISLA.'], tp, [.6, 1.65, .6], 1.2, 99, 46]] }; });
// 23. La luz no vuelve a aparecer. Y, poco a poco, el cielo se pone gris. Luego rosa. Luego naranja.
E(I(23), (d, a) => { const tg = R0(a, 'gris'), tr = R0(a, 'rosa'), tn = R0(a, 'naranja'); return { ...AMA, A: [SA(YO, -.6, .5, { eyes: [[0, 'small']] }), SA(EIS, .6, .5, { eyes: [[0, 'shut']] })], cam: [[-.5, 1.4, 6.5], [0, 1.6, -4], [.5, 1.5, 5.6], [0, 2.0, -4]], lookFn: (u) => ({ exposure: lerp(.45, 1.02, smooth(0, d, u)), sat: lerp(.4, 1, smooth(tg, tn + 1, u)) }),
  L: [[['GRIS'], tg - .1, 'w', [-1.4, 2.4, -1], .7, 1], [['ROSA'], tr - .1, 'p', [0, 2.4, -1], .7, 1], [['NARANJA'], tn - .1, 'y', [1.4, 2.4, -1], .9, 1]], x: (c) => { conRefugio(c); const f = fogata(); f.position.set(0, 0, .9); f.scale.setScalar(.5); c.add(f); return (u) => f.tick(u); } }; });
// 24. Sale el sol. Y con el sol, os sentís un poco más valientes. Solo un poco.
E(I(24), (d, a) => { const ts = R0(a, 'solo'); return { ...AMA, A: [YO({ x: -.5, z: .5, eyes: [[0, 'happy']], pose: (k, u) => (u < ts ? levanta(k, u) : encogeB(k)) }), EIS({ x: .5, z: .5, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [30, 40], armR: [30, 40] }) })], c: CM.M,
  L: [[['☀️ UN POCO MÁS VALIENTES'], 'valientes', 'y', [0, 2.40, .6], 2.2, ts - .1], [['🤏 SOLO UN POCO'], ts - .1, 'w', [0, 2.40, .6], 1.4, 1]], x: (c) => { conRefugio(c); } }; });
// 26. Pero antes de ir a buscar esa luz, ella dice algo muy inteligente. Algo que puede salvaros la vida.
E(I(26), (d, a) => ({ ...DIA2, A: [YI({ x: -.5, z: .4 }), EID({ x: .5, z: .4, pose: (k) => k.pose({ armL: [12, 8], armR: [150, 10] }), eyes: [[0, 'smug']] })], c: CM.C,
  L: [[['💡 ALGO MUY INTELIGENTE'], 'inteligente', 'p', [.3, 2.30, .6], 2.0], [['❤️‍🩹 PUEDE SALVAROS LA VIDA'], 'salvaros', 'y', [.3, 2.30, .6], 2.2, 1]], x: (c) => { conRefugioD(c); } }));

// ===================== CAPÍTULO 2: SOCORRO SIN MÓVIL =====================
CAP(I(27), 'DOS', 'CÓMO PEDIR SOCORRO SIN MÓVIL', 'playa', { mode: 'dia' });
// 28. "Si vamos a la selva y nos pasa algo… nadie va a saber que estamos aquí. Primero, una señal."
E(I(28), (d, a) => { const tp = R0(a, 'primero'); return { ...DIA2, A: [YI({ x: -.5, z: .4 }), EID({ x: .5, z: .4, talk: [[0, d]], pose: talkP })], c: CM.C,
  H: [[['SI NOS PASA ALGO EN LA SELVA,', 'NADIE VA A SABER QUE ESTAMOS AQUÍ.'], .05, [.4, 2.35, .6], 2.0, tp - .1, 44], [['PRIMERO, UNA SEÑAL. ✋'], tp, [.4, 2.35, .6], 1.6, 99, 50]], x: (c) => { conRefugioD(c); } }; });
// 29. Y tiene razón. Otra vez.
E(I(29), (d, a) => ({ ...DIA2, A: [YI({ x: -.2, z: .4, eyes: [[0, 'flat']], pose: encogeB })], c: CUx(-.2, 1.3, 2.6), L: [[['✅ OTRA VEZ'], 'otra', 'y', [-.2, 1.85, .3], 1.0, 1]], x: (c) => { conRefugioD(c); } }));
// 30. Los manuales de supervivencia… tienen un código para hablar con los aviones desde el suelo.
E(I(30), (d, a) => ({ ...DIA2, A: [], cam: [[0, 1.6, 6], [0, 4, -10], [0, 1.7, 5.4], [1, 4.6, -10]],
  L: [[['📕 MANUALES DE SUPERVIVENCIA'], 'manuales', 'w', [0, 2.2, 2.6], 2.2], [['✈️ PILOTOS Y EQUIPOS DE RESCATE'], 'pilotos', 'b', [0, 2.2, 2.6], 2.4], [['UN CÓDIGO: SUELO ➜ AVIÓN'], 'codigo', 'y', [0, 2.2, 2.6], 2.2, 1]], blur: 3, range: 3,
  x: (c) => { const av = cut(avionT(), 3, 1.5); av.renderOrder = 3; av.castShadow = false; c.add(av); return (u) => av.position.set(-14 + u * 3.2, 9, -14); } }));
// 31. Letras gigantes. Hechas con piedras, con ramas o cavadas en la arena. Tan grandes que se vean desde el cielo.
E(I(31), (d, a) => ({ ...DIA2, A: [YI({ x: -1.2, z: 1.4, eyes: [[0, 'look']] }), EID({ x: -.5, z: 1.4, pose: point })], cam: [[0, 4.5, 7.5], [0, 0, -.5], [0, 7, 5], [0, 0, -1]],
  L: [[['🪨 PIEDRAS'], 'piedras', 'w', [1.8, 1.6, 0], 1.0], [['🌿 RAMAS'], 'ramas', 'w', [1.8, 1.6, 0], .9], [['🏖️ CAVADAS EN LA ARENA'], 'cavadas', 'w', [1.8, 1.6, 0], 1.6], [['👀 VISIBLES DESDE EL CIELO'], 'cielo', 'y', [1.8, 1.6, 0], 2.0, 1]],
  x: (c) => { letraV(c, 1.2, 1.2, .7); } }));
// 32. Cada letra significa algo. Una V quiere decir: necesitamos ayuda. Una X quiere decir: necesitamos un médico.
E(I(32), (d, a) => { const tv = R0(a, 'v'), tx = R0(a, 'x'); return { ...DIA2, A: [], cam: [[0, 1.9, 5.2], [0, 1.7, 0], [0, 1.9, 4.7], [0, 1.7, 0]], look: { vig: .6 },
  x: (c) => { const V = ICONO(c, 'V', 1.4, [-1.1, 1.9, 0], '#F2C14E', 220), X = ICONO(c, 'X', 1.4, [1.1, 1.9, 0], '#E8462A', 220); const l1 = lw(c, ['NECESITAMOS AYUDA'], 1.6, [-1.1, .95, .1]), l2 = lab(c, ['NECESITAMOS UN MÉDICO'], 1.8, [1.1, .95, .1], RED); const t0 = lw(c, ['CADA LETRA = UN MENSAJE'], 2.2, [0, 2.9, .1]);
    return (u, cam) => { pop(t0, u, .05, 1e9, cam); pop(V, u, tv - .2, 1e9, cam); pop(l1, u, R0(a, 'ayuda') - .3, 1e9, cam); pop(X, u, tx - .2, 1e9, cam); pop(l2, u, R0(a, 'medico') - .3, 1e9, cam); }; } }; });
// 35. Y hay otra regla muy antigua: tres de algo significa socorro. Tres fuegos en triángulo. Tres pitidos. Tres gritos…
E(I(35), (d, a) => { const tf = R0(a, 'fuegos'), tp = R0(a, 'pitidos'), tg = R0(a, 'gritos'); return { ...{ ...DIA2, ambo: { mode: 'tarde' } }, A: [], cam: [[0, 3.6, 6.5], [0, .3, -.5], [0, 3.0, 5.6], [0, .4, -.5]],
  L: [[['3 = SOCORRO'], 'socorro', 'y', [0, 2.6, -.5], 1.6, tf - .15], [['🔥🔥🔥 EN TRIÁNGULO'], tf - .1, 'r', [0, 2.6, -.5], 2.0], [['📣 3 PITIDOS'], tp - .1, 'w', [0, 2.6, -.5], 1.4], [['🗣️ 3 GRITOS'], tg - .1, 'w', [0, 2.6, -.5], 1.3, 1]],
  x: (c) => { const F = [[-1.1, -1.2], [1.1, -1.2], [0, .6]].map(([x, z]) => FOGON(c, [x, 0, z])); return (u) => F.forEach((f, i) => { if (u > tf + i * .25) f(u); }); } }; });
// 36. Y lo más famoso de todo: SOS. En código Morse, tres puntos, tres rayas, tres puntos.
E(I(36), (d, a) => { const ts = R0(a, 'sos'), tm = R0(a, 'morse'); return { ...MENT, A: [], cam: [[0, 1.6, 5], [0, 1.6, 0], [0, 1.6, 4.5], [0, 1.6, 0]],
  x: (c) => { const s = ICW(c, 'SOS', 2.4, [0, 2.1, 0], '#F2C14E', 200); const m = cut(morseT(), 3.6, .8); m.position.set(0, 1.0, .1); m.renderOrder = 6; c.add(m); const t = lw(c, ['· · ·  — — —  · · ·'], 2.4, [0, .35, .1]);
    return (u, cam) => { pop(s, u, ts - .2, 1e9, cam); pop(m, u, tm + .3, 1e9, cam); pop(t, u, R0(a, 'puntos') - .1, 1e9, cam); }; } }; });
// 37. Así que os ponéis manos a la obra. Arrastráis troncos. Juntáis piedras. Caváis en la arena mojada…
E(I(37), (d, a) => { const tt = R0(a, 'troncos'), tp = R0(a, 'piedras'), tc = R0(a, 'cavais'); return { ...DIA2, A: [YI({ x: -.6, z: .6, eyes: [[0, 'flat']], move: (u) => [lerp(-1.6, .2, smooth(0, tp, u)), 0, .6], pose: (k, u) => (u < tp ? (k.walk(u * 1.2), k.pose({ armL: [60, 20], armR: [60, 20], lean: -10 })) : tiraP(k, u)) }), EID({ x: .9, z: .4, eyes: [[0, 'flat']], pose: (k, u) => (u > tc ? golpea(k, u) : k.pose({ armL: [70, 60], armR: [70, 60] })) })], c: [[0, 1.6, 5.2], [0, 1.0, .3], [0, 1.6, 4.6], [0, 1.0, .3]],
  L: [[['🪵 TRONCOS'], tt - .1, 'w', [-.6, 2.2, .5], 1.1], [['🪨 PIEDRAS'], tp - .1, 'w', [.9, 2.2, .5], 1.1], [['⛏️ ARENA MOJADA'], tc - .1, 'y', [0, 2.2, .5], 1.5, 1]],
  x: (c, A) => { const t = paloI(1.5); t.rotation.z = Math.PI / 2; c.add(t); return (u) => { const p = hand(A[0]); t.position.set(p.x - .7, .12, p.z); }; } }; });
// 38. Una V gigante. Tan grande que tardáis una hora.
E(I(38), (d, a) => ({ ...DIA2, A: [YI({ x: -1.4, z: 2.5, eyes: [[0, 'happy']] }), EID({ x: -.8, z: 2.5, eyes: [[0, 'happy']] })], cam: [[0, 12, 9], [0, 0, -1.5], [0, 14, 6], [0, 0, -2]], range: 14, blur: 3,
  L: [[['V GIGANTE'], .1, 'y', [2.6, 1.6, 0], 2.4], [['⏱️ 1 HORA'], 'hora', 'w', [2.6, 1.6, 0], 1.8, 1]], x: (c) => { letraV(c, 0, 1.2, 1.6); } }));
// 39. Y al lado, tres montones de leña, en triángulo, listos para encenderlos si pasa un avión.
E(I(39), (d, a) => ({ ...DIA2, A: [], cam: [[2.5, 2.0, 5.5], [0, .4, -.4], [1.8, 1.8, 4.8], [0, .4, -.4]],
  L: [[['🪵🪵🪵 EN TRIÁNGULO'], 'triangulo', 'w', [0, 1.9, -.4], 1.8], [['✈️ SI PASA UN AVIÓN'], 'avion', 'y', [0, 1.9, -.4], 1.8, 1]], x: (c) => { lena(c, -1, -1.2); lena(c, 1, -1.2); lena(c, 0, .5); letraV(c, -4, 1, 1.2); } }));
// 40. Ella te da un consejo más: "De día, el fuego no se ve. Se ve el humo. … hojas verdes … humo blanco, muy espeso."
E(I(40), (d, a) => { const th = R0(a, 'humo'), tv = R0(a, 'verdes'), tb = R0(a, 'blanco'); return { ...DIA2, A: [YI({ x: -.6, z: .6 }), EID({ x: .2, z: .6, talk: [[R0(a, 'de'), d]], pose: talkP })], cam: [[.2, 1.5, 4.0], [.6, 1.6, -.5], [.4, 1.6, 3.5], [1.0, 2.0, -1]], blur: 3, range: 3,
  H: [[['DE DÍA, EL FUEGO NO SE VE.', 'SE VE EL HUMO.'], R0(a, 'de') - .1, [.2, 2.15, .6], 1.8, tv - .6, 44], [['HOJAS VERDES = HUMO BLANCO', 'MUY ESPESO 💨'], tv - .5, [.2, 2.15, .6], 1.8, 99, 44]],
  x: (c) => { lena(c, 2.2, -1.5); const h = humoBlanco(c, [2.2, .6, -1.5]); const f = FOGON(c, [2.2, 0, -1.5], .8); return (u) => { if (u > th) { f(u); h(u, smooth(tv, tb + .5, u)); } }; } }; });
// 42. "¿Tú cómo sabes todo esto?" "Porque yo sí atendía en la excursión de los scouts."
E(I(42), (d, a) => { const tp = R0(a, 'porque'); return { ...DIA2, A: [YI({ x: -.5, z: .4, eyes: [[0, 'wide']], talk: [[0, tp - .2]] }), EID({ x: .5, z: .4, eyes: [[0, 'smug']], talk: [[tp, d]], pose: (k) => k.pose({ armL: [12, 8], armR: [150, 10] }) })], c: CM.C,
  H: [[['¿TÚ CÓMO SABES TODO ESTO?'], .05, [-.5, 2.30, .6], 1.6, tp - .1, 46], [['PORQUE YO SÍ ATENDÍA', 'EN LOS SCOUTS. ⚜️'], tp, [.5, 2.30, .6], 1.5, 99, 46]], x: (c) => { conRefugioD(c); } }; });
// 44. Te miras la V. Te miras las manos llenas de arena. Y te sientes… un poquito menos perdido.
E(I(44), (d, a) => { const tm = R0(a, 'manos'), tp = R0(a, 'perdido'); return { ...DIA2, A: [YI({ x: 0, z: 1.2, eyes: [[0, 'down'], [tp - 1, 'happy']], pose: (k, u) => (u > tm && u < tp - 1 ? k.pose({ armL: [60, 70], armR: [60, 70], head: 10 }) : k.pose()) })], cam: [[1.5, 1.8, 4.6], [0, 1.0, 1.0], [.8, 1.6, 3.8], [0, 1.2, 1.0]],
  L: [[['🖐️ LLENAS DE ARENA'], tm, 'w', [0, 2.2, 1.2], 1.5], [['UN POQUITO MENOS PERDIDO 🙂'], tp - .8, 'y', [0, 2.2, 1.2], 2.3, 1]], x: (c) => { letraV(c, 0, -1, 1.2); } }; });
// 46. Pero cuando volvéis al refugio a por la mochila… alguien ha entrado.
E(I(46), (d, a) => { const ta = R0(a, 'alguien'); return { ...DIA2, A: [YI({ x: -.3, z: 2, eyes: [[0, 'look'], [ta, 'wide']] }), EID({ x: .3, z: 2, eyes: [[0, 'look'], [ta, 'wide']] })], cam: [[0, 1.5, 5.8], [-1.8, 1.0, -1.4], [0, 1.4, 5.2], [-2.1, .8, -1.6]], shake: (u) => (u > ta && u < ta + .4 ? .01 : 0),
  L: [[['⚠️ ALGUIEN HA ENTRADO'], ta - .1, 'r', [-2.3, 2.0, -1.4], 2.0, 1]], x: (c) => { conRefugioD(c); const m = mochilaI(); m.position.set(-1.6, 0, -1.0); m.rotation.z = 1.4; c.add(m); } }; });

// ===================== CAPÍTULO 3: EL LADRÓN =====================
CAP(I(47), 'TRES', 'EL LADRÓN', 'playa', { mode: 'dia' });
// 48. La mochila está abierta. Tirada en la arena. Y los cocos… abiertos. Vacíos. Los tres. Abiertos sin ninguna piedra.
E(I(48), (d, a) => { const tc = R0(a, 'cocos'), tt = R0(a, 'tres'), tp = R0(a, 'piedra'); return { ...DIA2, A: [], cam: [[-.2, 1.1, 2.6], [0, .2, 0], [.3, .9, 2.0], [.2, .15, 0]],
  L: [[['🎒 ABIERTA'], .2, 'w', [-.6, .9, 0], .9, tc - .2], [['🥥 VACÍOS'], tc + .4, 'r', [.4, .8, 0], .9, tt - .2], [['🥥🥥🥥'], tt - .1, 'y', [.4, .8, 0], .9, tp - .3], [['🪨 SIN PIEDRA'], tp - .2, 'w', [.4, .8, 0], 1.0, 1]],
  x: (c) => { const m = mochilaI(); m.position.set(-.6, .05, -.2); m.rotation.z = 1.4; c.add(m); for (const [x, z] of [[.2, .2], [.5, -.1], [.8, .3]]) cocoV(c, [x, .1, z]); } }; });
// 50. Ella se pone pálida. Tú coges un palo.
E(I(50), (d, a) => { const tp = R0(a, 'palo'); return { ...DIA2, A: [YI({ x: -.5, z: .4, eyes: [[0, 'wide']], pose: (k, u) => (u > tp - .2 ? k.pose({ armL: [12, 8], armR: [150, 20] }) : k.pose()) }), EID({ x: .5, z: .4, eyes: [[0, 'wide']], pose: tiembla })], c: CM.C, look: { sat: .85 },
  L: [[['😨 PÁLIDA'], 'palida', 'w', [.5, 2.35, .6], .9], [['🪵 UN PALO'], tp - .1, 'y', [-.5, 2.50, .6], 1.0, 1]], x: (c, A) => { conRefugioD(c); const p = paloI(1.1); c.add(p); return (u) => { p.visible = u > tp - .2; const h = hand(A[0]); p.position.set(h.x, h.y + .45, h.z + .05); }; } }; });
// 51. Y entonces lo ves. Saliendo del refugio, muy despacio, como si fuera el dueño de la isla.
E(I(51), (d, a) => ({ ...DIA2, A: [], cam: [[-.6, .55, 1.6], [-2.1, .3, -1.4], [-.8, .5, 1.2], [-2.0, .3, -1.0]], range: 2,
  L: [[['👑 EL DUEÑO DE LA ISLA'], 'dueno', 'y', [-1.6, 1.15, -.6], 1.4, 1]], x: (c) => { conRefugioD(c); const k = cangB(c, 1.0, [-2.2, .3, -1.4]); return (u) => { k.position.x = -2.4 + u * .09; k.position.z = -1.6 + u * .1; k.position.y = .3 + Math.abs(Math.sin(u * 4)) * .02; }; } }));
// 52. El cangrejo azul. El del día uno. Pero de cerca es mucho más grande de lo que recordabas.
E(I(52), (d, a) => { const tg = R0(a, 'grande'); return { ...DIA2, A: [YI({ x: -.5, z: -.6, eyes: [[0, 'wide']], pose: (k) => k.pose({ armL: [12, 8], armR: [150, 20] }) }), EID({ x: .5, z: -.6, eyes: [[0, 'wide']], pose: tiembla })], cam: [[.3, .9, 4.6], [0, .8, -.2], [.2, .8, 3.9], [0, .8, -.2]], blur: 3, range: 3,
  L: [[['🦀 EL DEL DÍA 1'], 'dia', 'b', [0, 1.75, 1.2], 1.3, tg - .2], [['MUCHO MÁS GRANDE'], tg - .2, 'r', [0, 1.75, 1.2], 1.7, 1]], x: (c) => { conRefugioD(c); const k = cangB(c, 1.0, [0, .4, 1.2]); return (u) => { const s = lerp(1, 1.5, smooth(tg - .4, tg + .4, u)); k.scale.setScalar(s); k.position.y = .4 * s; }; } }; });
// 54. Y aquí, la ciencia te dice algo que no te va a gustar.
E(I(54), (d, a) => ({ ...MENT, A: [YI({ x: 0, eyes: [[0, 'wide']], pose: manosCara })], c: CM.M, L: [[['🔬 LA CIENCIA'], .1, 'b', [0, 2.35, .6], 1.3], [['😬 NO TE VA A GUSTAR'], 'gustar', 'r', [0, 2.35, .6], 1.8, 1]] }));
// 55. En islas del océano Índico y del Pacífico vive … el cangrejo de los cocos. Es el crustáceo terrestre más grande del mundo. Puede pesar unos cuatro kilos. Y muchos son de color azul.
E(I(55), (d, a) => { const tn = R0(a, 'cangrejo'), tm = R0(a, 'crustaceo'), tk = R0(a, 'kilos'), ta = R0(a, 'azul'); return { ...{ ...DIA2, ambo: { mode: 'dia', seed: 77 } }, A: [], cam: [[0, 1.1, 4.4], [0, .7, 0], [0, 1.0, 3.6], [0, .7, 0]],
  L: [[['🌊 OCÉANOS ÍNDICO Y PACÍFICO'], .3, 'b', [0, 1.95, 0], 2.4, tn - .2], [['CANGREJO DE LOS COCOS'], tn - .1, 'y', [0, 1.95, 0], 2.2, tm - .2], [['🏆 EL CRUSTÁCEO TERRESTRE', 'MÁS GRANDE DEL MUNDO'], tm - .1, 'p', [0, 1.95, 0], 2.2, tk - .5], [['⚖️ ~4 KG'], tk - .6, 'w', [0, 1.95, 0], 1.1, ta - .2], [['💙 MUCHOS SON AZULES'], ta - .2, 'b', [0, 1.95, 0], 1.8, 1]],
  x: (c) => { const k = cangB(c, 1.6, [0, .5, 0]); const p = palmera(c, 1.8, -1.2, 5, .2, 3); return (u) => { k.position.y = .5 + Math.abs(Math.sin(u * 2)) * .02; }; } }; });
// 56. Y se llama así porque es capaz de abrir cocos. Con las pinzas.
E(I(56), (d, a) => { const tp = R0(a, 'pinzas'); return { ...DIA2, A: [], cam: [[0, .7, 2.4], [0, .4, 0], [0, .6, 2.0], [0, .4, 0]],
  L: [[['🥥 ABRE COCOS'], 'cocos', 'y', [0, 1.3, 0], 1.3], [['✂️ CON LAS PINZAS'], tp - .1, 'r', [0, 1.3, 0], 1.5, 1]], x: (c) => { const k = cangB(c, 1.1, [-.2, .36, 0]); const co = coco(1.4); co.position.set(.45, .18, .1); c.add(co); return (u) => { k.position.x = -.2 + Math.sin(u * 6) * .03; co.scale.y = u > tp ? .7 : 1; }; } }; });
// 57. En 2016, un equipo de científicos japoneses midió la fuerza de sus pinzas en veintinueve cangrejos salvajes.
E(I(57), (d, a) => ({ ...MENT, A: [PROF({ x: -.6, eyes: [[0, 'look']], pose: point })], c: CM.M,
  L: [[['🇯🇵 CIENTÍFICOS JAPONESES'], .1, 'w', [.3, 2.50, .6], 2.4], [['💪 FUERZA DE LAS PINZAS'], 'fuerza', 'y', [.3, 2.50, .6], 2.0], [['🦀 × 29 SALVAJES'], 'veintinueve', 'b', [.3, 2.50, .6], 1.6, 1]],
  x: (c) => { const k = cangB(c, .9, [.7, .3, .3]); const m = box(.5, .3, .3, std('#C8CCD4', { metalness: .6 }), .3, .15, .3); c.add(m); return (u) => { k.position.y = .3 + Math.abs(Math.sin(u * 3)) * .02; }; } }));
// 58. El más fuerte apretó con unos ciento setenta y siete kilos de fuerza.
E(I(58), (d, a) => ({ ...MENT, A: [], cam: [[0, 1.5, 4.6], [0, 1.4, 0], [0, 1.5, 4.0], [0, 1.4, 0]],
  x: (c) => { const n = ICW(c, '~177 KG', 2.6, [0, 1.9, 0], '#F2C14E', 150); const t = lw(c, ['DE FUERZA · EL MÁS FUERTE MEDIDO'], 2.6, [0, .85, .1]); const k = cangB(c, .8, [-1.5, .75, 0]); return (u, cam) => { pop(n, u, R0(a, 'ciento') - .1, 1e9, cam); pop(t, u, R0(a, 'kilos'), 1e9, cam); }; } }));
// 59. Y calcularon que uno de los grandes, de esos de cuatro kilos, podría llegar a unos trescientos treinta y seis kilos. Unas noventa veces su propio peso.
E(I(59), (d, a) => { const tt = R0(a, 'trescientos'), tn = R0(a, 'noventa'); return { ...MENT, A: [], cam: [[0, 1.5, 5.0], [0, 1.4, 0], [0, 1.5, 4.3], [0, 1.4, 0]],
  x: (c) => { const a1 = lw(c, ['UNO DE ~4 KG (CÁLCULO)'], 2.2, [0, 2.75, .1]); const n = ICW(c, '~336 KG', 2.8, [0, 1.75, 0], '#E8462A', 150); const t = lab(c, ['≈ 90 VECES SU PESO'], 2.2, [0, .7, .1], RED); return (u, cam) => { pop(a1, u, R0(a, 'cuatro') - .2, 1e9, cam); pop(n, u, tt - .1, 1e9, cam); pop(t, u, tn - .2, 1e9, cam); }; } }; });
// 60. Es más que la mordida de casi cualquier animal terrestre. Solo los caimanes muerden más fuerte.
E(I(60), (d, a) => { const tc = R0(a, 'caimanes'); return { ...MENT, A: [], cam: [[0, 1.5, 4.8], [0, 1.3, 0], [0, 1.5, 4.2], [0, 1.3, 0]],
  x: (c) => { const k = cangB(c, 1.3, [-1.0, .7, 0]); const g = ICONO(c, '>', .8, [0, 1.0, 0], '#FBF7EC', 200); const l = lw(c, ['🦁 🐻 🦈 🐺'], 1.4, [1.3, 1.0, 0]); const cm = lab(c, ['🐊 SOLO LOS CAIMANES MUERDEN MÁS'], 2.8, [0, 2.4, 0], RED);
    return (u, cam) => { pop(g, u, R0(a, 'mas') - .1, 1e9, cam); pop(l, u, R0(a, 'animal') - .2, 1e9, cam); pop(cm, u, tc - .2, 1e9, cam); }; } }; });
// 61. Tú, ayer, tardaste diez minutos en abrir un coco con una piedra. Él lo hace con una mano.
E(I(61), (d, a) => { const te = R0(a, 'el', R0(a, 'piedra')); return { ...DIA2, A: [YI({ x: -.9, z: .4, eyes: [[0, 'flat']], pose: golpea })], c: CM.M,
  L: [[['⏱️ TÚ: 10 MINUTOS'], .2, 'w', [-.9, 2.40, .6], 1.6, 1], [['🦀 ÉL: 1 PINZA'], te - .1, 'y', [1.0, 1.4, .4], 1.4, 1]], x: (c) => { const co = coco(1.2); co.position.set(-.5, .15, .6); c.add(co); const k = cangB(c, .9, [1.0, .3, .4]); return (u) => { k.visible = u > te - .3; }; } }; });
// 63. "Vale", dice ella. "Los cocos son suyos. Que se los quede." "Totalmente de acuerdo."
E(I(63), (d, a) => { const tt = R0(a, 'totalmente'); return { ...DIA2, A: [YI({ x: -.5, z: .4, talk: [[tt, d]], pose: (k, u) => (u > tt ? nod(k, u) : k.pose()) }), EID({ x: .5, z: .4, talk: [[0, tt - .2]], pose: (k) => k.pose({ armL: [60, 60], armR: [60, 60] }) })], c: CM.C,
  H: [[['LOS COCOS SON SUYOS.', 'QUE SE LOS QUEDE. 🙏'], .2, [.5, 2.30, .6], 1.5, tt - .1, 46], [['TOTALMENTE DE ACUERDO.'], tt, [-.5, 2.30, .6], 1.5, 99, 46]], x: (c) => { conRefugioD(c); } }; });
// 65. El cangrejo os mira. Se da la vuelta. Y se va hacia la selva. Justo hacia donde visteis la luz.
E(I(65), (d, a) => { const tv = R0(a, 'va'), tl = R0(a, 'luz'); return { ...DIA2, A: [YI({ x: -.5, z: 2.2, eyes: [[0, 'look']] }), EID({ x: .1, z: 2.2, eyes: [[0, 'look'], [tl, 'wide']] })], cam: [[.6, 1.4, 5.8], [-2.6, 1.0, -3], [.2, 1.4, 5.2], [-3.6, 1.2, -4]],
  L: [[['➡️ HACIA LA LUZ'], tl - .1, 'y', [-3.6, 2.0, -3.5], 1.5, 1]], x: (c) => { const k = cangB(c, .9, [-1, .3, 0]); return (u) => { const f = smooth(tv - .3, d, u); k.position.set(lerp(-1, -3.8, f), .3 + Math.abs(Math.sin(u * 5)) * .02, lerp(0, -3.6, f)); k.scale.x = u > tv - .6 ? -1 : 1; }; } }; });
// 67. Os miráis. "No." "Sí." "¿Vamos a seguir al cangrejo que nos ha robado?" "Es el único que conoce la isla."
E(I(67), (d, a) => { const tn = R0(a, 'no'), ts = R0(a, 'si'), tv = R0(a, 'vamos'), te = R0(a, 'es', tv + .5); return { ...DIA2, A: [YI({ x: -.5, z: .4, eyes: [[0, 'look'], [tv, 'wide']], talk: [[tn - .1, tn + .4], [tv, te - .2]] }), EID({ x: .5, z: .4, eyes: [[0, 'look'], [ts, 'smug']], talk: [[ts - .1, ts + .4], [te, d]] })], c: CM.C,
  H: [[['NO.'], tn - .1, [-.5, 2.25, .6], .5, ts + 1.2, 60], [['SÍ.'], ts - .1, [.5, 2.25, .6], .5, tv - .1, 60], [['¿VAMOS A SEGUIR AL CANGREJO', 'QUE NOS HA ROBADO?'], tv - .1, [-.4, 2.30, .6], 1.8, te - .1, 44], [['ES EL ÚNICO QUE', 'CONOCE LA ISLA. 🦀'], te - .1, [.5, 2.30, .6], 1.4, 99, 46]], x: (c) => { conRefugioD(c); } }; });

// ===================== CAPÍTULO 4: LAS PREGUNTAS =====================
CAP(I(72), 'CUATRO', 'EL JUEGO DE LAS PREGUNTAS', 'selva', {});
// 73. La selva de día es menos terrorífica. Solo un poco. Camináis horas. Subís. Bajáis. Cruzáis la poza del día uno. Llenáis la botella.
ES(I(73), ['caminais'], [(d, a) => ({ ...SEL, A: [YI({ x: -.5, z: .6, eyes: [[0, 'look']], pose: (k, u) => k.walk(u * 1.4) }), EID({ x: .4, z: .2, pose: (k, u) => k.walk(u * 1.4 + .5) })], cam: [[0, 1.4, 5], [0, 1.2, 0], [0, 1.4, 4.0], [0, 1.2, 0]],
  L: [[['🌿 MENOS TERRORÍFICA'], .3, 'w', [0, 2.35, .6], 1.7], [['🤏 SOLO UN POCO'], 'solo', 'y', [0, 2.35, .6], 1.4, 1]] }),
  (d, a) => ({ amb: 'poza', ambo: {}, A: [YI({ x: -1.6, z: .8, eyes: [[0, 'look']], ...camina(-2.6, -1.4, .8, .8, 0, 2) }), EID({ x: -.6, z: .6, eyes: [[0, 'happy']], ...camina(-1.6, -.4, .6, .6, 0, 2) })], cam: [[0, 1.5, 6.5], [0, 1.2, -1], [.6, 1.4, 5.6], [0, 1.2, -1]],
  L: [[['⛰️ SUBÍS · BAJÁIS'], 'subis', 'w', [0, 2.4, 0], 1.7], [['💧 LA POZA DEL DÍA 1'], 'poza', 'b', [0, 2.4, 0], 1.8], [['🧴 LLENÁIS LA BOTELLA'], 'llenais', 'y', [0, 2.4, 0], 1.8, 1]] })]);
// 75. Y para no pensar en la luz, ni en el mensaje, ni en el cangrejo, ella propone un juego. "Preguntas. Yo te pregunto, tú contestas. Luego al revés. Sin mentir."
E(I(75), (d, a) => { const tp = R0(a, 'preguntas'); return { ...SEL, A: [YI({ x: -.5, z: .4, eyes: [[0, 'look']] }), EID({ x: .5, z: .4, eyes: [[0, 'happy']], talk: [[tp, d]], pose: (k, u) => (u > tp ? talkP(k, u) : k.pose()) })], c: CM.C,
  L: [[['💡❌ 📱❌ 🦀❌'], .3, 'w', [0, 2.40, .6], 1.8, tp - .3]], H: [[['PREGUNTAS. YO TE PREGUNTO,', 'TÚ CONTESTAS. LUEGO AL REVÉS.'], tp - .1, [.4, 2.35, .6], 1.9, R0(a, 'sin') - .1, 42], [['SIN MENTIR. 🤞'], R0(a, 'sin') - .1, [.5, 2.30, .6], 1.1, 99, 54]] }; });
// 77. Lo que ella no sabe es que ese juego existe. Y que tiene nombre.
E(I(77), (d, a) => ({ ...MENT, A: [EI({ x: 0, eyes: [[0, 'look']] })], c: CM.M, L: [[['ESTE JUEGO EXISTE'], 'existe', 'y', [0, 2.40, .6], 1.8], [['🏷️ Y TIENE NOMBRE'], 'nombre', 'p', [0, 2.40, .6], 1.6, 1]] }));
// 78. En 1997, un psicólogo llamado Arthur Aron publicó un experimento. Sí. Arthur Aron. El mismo del puente del miedo del día uno.
E(I(78), (d, a) => { const tm = R0(a, 'mismo'); return { ...MENT, A: [PROF({ x: -.7, hair: 'old', hairc: '#8A7A6A', eyes: [[0, 'happy']], pose: wave })], c: CM.M,
  L: [[['🧑‍🔬 ARTHUR ARON'], 'arthur', 'w', [.6, 2.50, .6], 1.6, tm - .2], [['🌉 EL DEL PUENTE DEL MIEDO'], tm - .1, 'y', [.6, 2.50, .6], 2.2, 1]] }; });
// 80. Juntó a parejas de desconocidos y les dio treinta y seis preguntas. En tres bloques. Quince minutos cada bloque. Cuarenta y cinco minutos en total.
E(I(80), (d, a) => { const tt = R0(a, 'treinta'), tb = R0(a, 'bloques'), tc = R0(a, 'cuarenta'); return { ...MENT, A: [], cam: [[0, 1.6, 5.2], [0, 1.5, 0], [0, 1.6, 4.6], [0, 1.5, 0]],
  x: (c) => { const n = ICW(c, '36 PREGUNTAS', 3.2, [0, 2.55, 0], '#F2C14E', 120); const C = ['I', 'II', 'III'].map((s, i) => { const m = cut(pregT('BLOQUE ' + s), 1.05, .75); m.position.set((i - 1) * 1.25, 1.35, 0); m.renderOrder = 5; c.add(m); return m; }); const t = lab(c, ['⏱️ 45 MINUTOS EN TOTAL'], 2.0, [0, .55, .1], RED);
    const P = [EXTRA(0, { x: -2.4, z: -.6, s: .8, eyes: [[0, 'look']] })]; return (u, cam) => { pop(n, u, tt - .1, 1e9, cam); C.forEach((m, i) => pop(m, u, tb - .3 + i * .25, 1e9, cam)); pop(t, u, tc - .2, 1e9, cam); }; } }; });
// 81. Las primeras eran fáciles. Las últimas, muy personales.
E(I(81), (d, a) => ({ ...MENT, A: [EXTRA(1, { x: -.5, eyes: [[0, 'look']], talk: [[0, d]] }), EXTRA(0, { x: .5, eyes: [[0, 'happy'], [R0(a, 'ultimas'), 'sad']] })], c: CM.C, L: [[['🙂 FÁCILES'], 'faciles', 'w', [0, 2.35, .6], 1.0], [['🥺 MUY PERSONALES'], 'personales', 'p', [0, 2.35, .6], 1.6, 1]] }));
// 82. Y otras parejas… hacían preguntas de charla normal. Del tiempo, de las clases, de lo que fuera.
E(I(82), (d, a) => ({ ...MENT, A: [EXTRA(4, { x: -.5, eyes: [[0, 'flat']], talk: [[0, d]] }), EXTRA(3, { x: .5, eyes: [[0, 'flat']] })], c: CM.C, L: [[['☁️ ¿QUÉ TIEMPO HACE?'], 'tiempo', 'w', [0, 2.35, .6], 1.7], [['📚 ¿Y LAS CLASES?'], 'clases', 'w', [0, 2.35, .6], 1.5, 1]] }));
// 83. ¿El resultado? Las parejas de las treinta y seis preguntas acabaron sintiéndose mucho más cercanas.
E(I(83), (d, a) => ({ ...MENT, A: [EXTRA(1, { x: -.35, eyes: [[0, 'happy']] }), EXTRA(0, { x: .35, eyes: [[0, 'happy']] }), EXTRA(4, { x: -2.2, z: -1, eyes: [[0, 'flat']] }), EXTRA(3, { x: 2.2, z: -1, eyes: [[0, 'flat']] })], c: CM.M,
  L: [[['📊 RESULTADO'], .1, 'b', [0, 2.40, .6], 1.3], [['🤝 MUCHO MÁS CERCANAS'], 'cercanas', 'y', [0, 2.40, .6], 2.0, 1]] }));
// 84. ¿Por qué? Porque los dos se abren poco a poco. Por turnos. Tú cuentas algo. Yo cuento algo. Y cada vez, un poco más.
E(I(84), (d, a) => { const tt = R0(a, 'tu'), ty = R0(a, 'yo'); return { ...MENT, A: [EXTRA(1, { x: -.55, eyes: [[0, 'look']], talk: [[tt, ty - .1]] }), EXTRA(0, { x: .55, eyes: [[0, 'look']], talk: [[ty, ty + 1.2]] })], c: CM.C,
  L: [[['🔁 POR TURNOS'], 'turnos', 'w', [0, 2.40, .6], 1.3], [['UN POCO MÁS CADA VEZ ⬆️'], 'cada', 'y', [0, 2.40, .6], 2.1, 1]] }; });
// 85. Ojo: el estudio no prometía enamorar a nadie. Medía cercanía, no amor. Pero en internet se hizo famoso como "las treinta y seis preguntas para enamorarse".
E(I(85), (d, a) => ({ ...MENT, A: [YI({ x: 0, eyes: [[0, 'look']], pose: (k) => k.pose({ armL: [12, 8], armR: [150, 10] }) })], c: CM.M,
  L: [[['⚠️ OJO'], .1, 'r', [0, 2.40, .6], .8], [['MIDE CERCANÍA, NO AMOR'], 'cercania', 'w', [0, 2.40, .6], 2.1], [['🌐 «36 PREGUNTAS PARA ENAMORARSE»'], 'internet', 'p', [0, 2.40, .6], 2.7, 1]] }));
// 86. Y ella, sin saberlo, empieza por una de ellas. "Si pudieras invitar a cenar a cualquier persona del mundo, ¿a quién invitarías?"
E(I(86), (d, a) => { const ts = R0(a, 'si', 1); return { ...SEL, A: [YI({ x: -.5, z: .4, ...camina(-.8, -.4, .4, .4, 0, 2) }), EID({ x: .5, z: .4, talk: [[ts, d]], ...camina(.2, .6, .4, .4, 0, 2) })], c: CM.C,
  H: [[['SI PUDIERAS INVITAR A CENAR A', 'CUALQUIER PERSONA DEL MUNDO…'], ts - .1, [.4, 2.35, .6], 1.9, R0(a, 'quien') - .1, 42], [['¿A QUIÉN INVITARÍAS? 🍽️'], R0(a, 'quien') - .1, [.4, 2.35, .6], 1.6, 99, 48]] }; });
// 88. Tú dices un futbolista. Ella dice a su abuela, que murió hace dos años. Y te quedas callado…
E(I(88), (d, a) => { const tf = R0(a, 'futbolista'), ta = R0(a, 'abuela'), tc = R0(a, 'callado'); return { ...SEL, A: [YI({ x: -.5, z: .4, eyes: [[0, 'happy'], [ta + .5, 'sad']], talk: [[0, tf + .5]] }), EID({ x: .5, z: .4, eyes: [[0, 'look'], [ta, 'sad']], talk: [[ta - .5, ta + 1.5]] })], c: CM.C,
  L: [[['⚽ UN FUTBOLISTA'], tf - .2, 'w', [-.5, 2.35, .6], 1.3, ta - .4], [['👵 SU ABUELA'], ta - .2, 'p', [.5, 2.35, .6], 1.1, tc - .3], [['🤐 …'], tc - .1, 'w', [-.5, 2.35, .6], .6, 1]] }; });
// 90. "¿Cómo sería tu día perfecto?" Tú dices: "Sin naufragios."
E(I(90), (d, a) => { const ts = R0(a, 'sin'); return { ...SEL, A: [YI({ x: -.5, z: .4, eyes: [[0, 'smug']], talk: [[ts, d]] }), EID({ x: .5, z: .4, talk: [[0, ts - .3]] })], c: CM.C,
  H: [[['¿CÓMO SERÍA TU DÍA PERFECTO?'], .05, [.5, 2.30, .6], 1.8, ts - .1, 44], [['SIN NAUFRAGIOS. 🚢❌'], ts - .1, [-.5, 2.30, .6], 1.3, 99, 50]] }; });
// 92. Ella se ríe. Y luego dice: "El mío sería uno donde no tengo que fingir que todo me da igual."
E(I(92), (d, a) => { const te = R0(a, 'el'); return { ...SEL, A: [EID({ x: .1, z: .4, eyes: [[0, 'happy'], [te, 'down']], talk: [[te, d]], pose: (k, u) => (u < te ? risa(k, u) : k.pose()) })], c: CUx(.1, 1.35, 2.7),
  H: [[['EL MÍO SERÍA UNO DONDE NO TENGO', 'QUE FINGIR QUE TODO ME DA IGUAL.'], te - .1, [.1, 2.12, .6], 1.6, 99, 40]] }; });
// 93. Seguís andando. Las preguntas se ponen más serias. Y entonces ella hace una que está casi al final de la lista. Una de las más difíciles.
E(I(93), (d, a) => ({ ...SEL, ambo: { dark: true }, A: [YI({ x: -.5, z: .4, eyes: [[0, 'look']], pose: (k, u) => k.walk(u * 1.2) }), EID({ x: .5, z: .4, eyes: [[0, 'down']], pose: (k, u) => k.walk(u * 1.2 + .5) })], cam: [[1.5, 1.6, 5.4], [0, 1.2, 0], [-1.5, 1.5, 4.8], [0, 1.2, 0]],
  L: [[['MÁS SERIAS'], 'serias', 'w', [0, 2.40, .6], 1.1], [['📋 CASI AL FINAL DE LA LISTA'], 'final', 'p', [0, 2.40, .6], 2.2, 1]] }));
// 95. "Si esta noche fuera la última y no pudieras hablar con nadie… ¿qué te arrepentirías de no haberle dicho a alguien?"
E(I(95), (d, a) => { const tq = R0(a, 'que'); return { ...SEL, ambo: { dark: true }, A: [EID({ x: .2, z: .4, eyes: [[0, 'look']], talk: [[0, d]] })], c: CUx(.2, 1.35, 2.5), look: { vig: .7 },
  H: [[['SI ESTA NOCHE FUERA LA ÚLTIMA', 'Y NO PUDIERAS HABLAR CON NADIE…'], .05, [.2, 2.12, .6], 1.6, tq - .1, 40], [['¿QUÉ TE ARREPENTIRÍAS DE', 'NO HABERLE DICHO A ALGUIEN?'], tq - .1, [.2, 2.12, .6], 1.6, 99, 40]] }; });
// 96. Te paras en seco. Porque la respuesta la tienes delante. Con una sola zapatilla y la sudadera atada a la cintura.
E(I(96), (d, a) => { const tz = R0(a, 'zapatilla'), ts = R0(a, 'sudadera'); return { ...SEL, ambo: { dark: true }, A: [YI({ x: -1.2, z: 1.2, eyes: [[0, 'wide']] }), EID({ x: .4, z: .2, eyes: [[0, 'look']] })], cam: [[-2.2, 1.45, 3.2], [.4, 1.1, .2], [-1.9, 1.4, 2.6], [.4, 1.1, .2]], look: { bloom: .5 },
  L: [[['👟 UNA SOLA ZAPATILLA'], tz - .1, 'w', [.4, 2.15, .2], 1.6], [['🧡 LA SUDADERA A LA CINTURA'], ts - .1, 'p', [.4, 2.15, .2], 2.1, 1]], x: (c, A) => { const h = corazonVivo(c); return (u) => { const v = new THREE.Vector3(); A[0].torso.getWorldPosition(v); h(u, [v.x, v.y - .12, v.z + .25], smooth(R0(a, 'respuesta'), R0(a, 'respuesta') + .3, u)); }; } }; });
// 98. Abres la boca. Y ella grita. Pero no por tu respuesta. Porque ha visto algo entre los árboles.
E(I(98), (d, a) => { const tg = R0(a, 'grita'), tv = R0(a, 'visto'); return { ...SEL, ambo: { dark: true }, A: [YI({ x: -.5, z: .4, eyes: [[0, 'open'], [tg, 'wide']] }), EID({ x: .5, z: .4, eyes: [[0, 'look'], [tg, 'wide']], pose: (k, u) => (u > tg ? (u > tv ? point(k) : panico(k, u)) : k.pose()) })], c: CM.C, shake: (u) => (u > tg && u < tg + .6 ? .015 : 0),
  L: [[['😱 ¡AAAH!'], tg - .1, 'r', [.5, 2.35, .6], 1.0, tv - .3], [['👉 ENTRE LOS ÁRBOLES'], tv - .1, 'y', [.5, 2.35, .6], 1.7, 1]] }; });

// ===================== CAPÍTULO 5: LO QUE NO DEBERÍA ESTAR AQUÍ =====================
CAP(I(101), 'CINCO', 'LO QUE NO DEBERÍA ESTAR AQUÍ', 'estacion', {}, [[-1.4, 2.0, 9.5], [0, 1.6, 3.4], [1.4, 1.9, 8.8], [0, 1.6, 3.4]]);
// 102. Es un edificio. En medio de la selva. Pequeño. De cemento. Con la pintura comida por la humedad.
E(I(102), (d, a) => ({ ...EST, A: [YI({ x: -.9, z: 2.6, eyes: [[0, 'wide']] }), EID({ x: -.3, z: 2.6, eyes: [[0, 'wide']] })], cam: [[1.5, 1.4, 8.5], [0, 1.5, -3], [.8, 1.6, 7.2], [0, 1.6, -3]], blur: 3, range: 4,
  L: [[['🏚️ UN EDIFICIO'], .1, 'y', [1.6, 3.6, -2], 1.6], [['🌿 EN MEDIO DE LA SELVA'], 'medio', 'w', [1.6, 3.6, -2], 2.0], [['🧱 DE CEMENTO'], 'cemento', 'w', [1.6, 3.6, -2], 1.5], [['💧 COMIDO POR LA HUMEDAD'], 'humedad', 'b', [1.6, 3.6, -2], 2.2, 1]] }));
// 104. Encima, una antena oxidada. Y una placa solar llena de hojas.
E(I(104), (d, a) => ({ ...EST, A: [], cam: [[0, 2.4, 3.6], [-.2, 3.4, -4.4], [.6, 2.6, 3.0], [.6, 3.4, -4.4]],
  L: [[['📡 ANTENA OXIDADA'], 'antena', 'w', [-1.4, 4.4, -3.4], 1.6], [['☀️ PLACA SOLAR'], 'placa', 'y', [1.4, 4.4, -3.4], 1.5, 1]] }));
// 105. Y en la puerta, una lucecita roja que parpadea. Se enciende. Se apaga. Se enciende. Se apaga. La luz de anoche.
E(I(105), (d, a) => { const tl = R0(a, 'luz', R0(a, 'apaga') + 2); return { ...EST, A: [], cam: [[0, 1.8, .9], [0, 2.0, -2.6], [0, 1.9, .5], [0, 2.05, -2.6]], look: { vig: .7 },
  L: [[['🔴 LA LUZ DE ANOCHE'], tl - .1, 'r', [0, 2.6, -2.2], 1.4, 1]], x: (c) => () => {} }; });
// 108. "Una estación meteorológica", dices, leyendo un cartel medio borrado. "Abandonada."
E(I(108), (d, a) => { const ta = R0(a, 'abandonada'); return { ...EST, A: [YI({ x: .6, z: -1.2, eyes: [[0, 'look']], talk: [[0, 1.6], [ta - .1, ta + .8]] })], cam: [[-.4, 1.7, 2.8], [.9, 1.8, -1.6], [-.2, 1.75, 2.4], [1.0, 1.9, -1.6]], blur: 3, range: 3,
  H: [[['UNA ESTACIÓN METEOROLÓGICA…'], .05, [.4, 2.3, -.8], 1.5, ta - .2, 44], [['ABANDONADA.'], ta - .1, [.4, 2.3, -.8], 1.0, 99, 54]] }; });
// 109. Dentro huele a humedad y a cerrado. Hay una mesa. Una silla rota. Un mapa de la isla clavado en la pared.
E(I(109), (d, a) => ({ ...ESTI, ambo: { puerta: 1 }, A: [YI({ x: 2.3, z: .3, eyes: [[0, 'look']] }), EID({ x: 2.8, z: .6, eyes: [[0, 'look']] })], cam: [[.2, 1.7, 3.0], [.2, 1.2, -1.5], [.4, 1.6, 2.6], [.9, 1.3, -2]],
  L: [[['💧 HUMEDAD'], 'humedad', 'w', [.2, 2.4, -1.2], 1.1], [['🪑 UNA SILLA ROTA'], 'silla', 'w', [.3, 1.3, 0], 1.3], [['🗺️ UN MAPA DE LA ISLA'], 'mapa', 'y', [1.3, 2.55, -2.4], 1.6, 1]] }));
// 110. Y una radio. Grande. Antigua. Con botones y una ruedecita.
E(I(110), (d, a) => ({ ...ESTI, ambo: { puerta: 1 }, A: [], cam: [[-1.4, 1.25, -.6], [-1.6, .98, -2.15], [-1.5, 1.2, -.9], [-1.6, .98, -2.15]], range: 1.4,
  L: [[['📻 UNA RADIO'], .1, 'y', [-1.6, 1.42, -2.0], .7], [['ANTIGUA'], 'antigua', 'w', [-1.6, 1.42, -2.0], .6], [['🎛️ BOTONES Y RUEDECITA'], 'botones', 'w', [-1.6, 1.42, -2.0], 1.0, 1]] }));
// 111. Pero lo que os hiela la sangre es la mesa. Encima hay una lata de comida. Abierta. Medio vacía. Y la cuchara está todavía dentro.
E(I(111), (d, a) => { const tl = R0(a, 'lata'), tc = R0(a, 'cuchara'); return { ...ESTI, ambo: { puerta: 1 }, A: [], cam: [[1.0, 1.4, .4], [1.4, .85, -1.25], [1.3, 1.15, -.4], [1.45, .9, -1.25]], range: 1.2, look: { vig: .72 },
  L: [[['🥶 LA MESA'], .3, 'b', [1.3, 1.35, -1.2], .7, tl - .2], [['🥫 ABIERTA · MEDIO VACÍA'], tl + .3, 'w', [1.3, 1.25, -1.2], .9, tc - .2], [['🥄 LA CUCHARA, DENTRO'], tc - .1, 'r', [1.3, 1.2, -1.2], .9, 1]] }; });
// 114. Alguien ha comido aquí. Hace muy poco. "Opción dos", susurra ella. "Te dije que siempre hay una opción dos."
E(I(114), (d, a) => { const to = R0(a, 'opcion'); return { ...ESTI, ambo: { puerta: 1 }, A: [YI({ x: .2, z: .3, eyes: [[0, 'wide']], pose: tiembla }), EID({ x: .75, z: .3, eyes: [[0, 'wide']], talk: [[to, d]], pose: brazoE })], cam: [[.5, 1.4, 3.2], [.5, 1.25, .3], [.5, 1.4, 2.8], [.5, 1.25, .3]],
  L: [[['⏳ HACE MUY POCO'], 'poco', 'r', [.5, 2.30, .6], 1.4, to - .2]], H: [[['OPCIÓN DOS. 😰', 'TE LO DIJE.'], to - .1, [.75, 2.25, .6], 1.1, 99, 48]] }; });
// 116. Y entonces, detrás de vosotros, se cierra la puerta.
E(I(116), (d, a) => { const tc = R0(a, 'cierra'); return { ...ESTI, ambo: { puerta: 1 }, A: [YI({ x: .2, z: .3, eyes: [[0, 'wide']] }), EID({ x: .75, z: .3, eyes: [[0, 'wide']] })], cam: [[-.8, 1.6, 3.4], [1.8, 1.2, .9], [-.6, 1.6, 3.1], [2.0, 1.2, .9]], shake: (u) => (u > tc + .2 && u < tc + .6 ? .02 : 0), look: { vig: .8 },
  L: [[['💥 ¡PUM!'], tc + .2, 'r', [2.6, 2.2, 1.2], 1.0, 1]], x: (c) => (u) => c.userData.puerta(1 - smooth(tc - .3, tc + .25, u)) }; });

// ===================== CAPÍTULO 6: EL QUE MANDÓ EL MENSAJE =====================
CAP(I(117), 'SEIS', 'EL QUE MANDÓ EL MENSAJE', 'estacionIn', {});
// 118. Os dais la vuelta despacio. Y allí está.
E(I(118), (d, a) => { const ta = R0(a, 'alli'); return { ...ESTI, A: [YI({ x: .2, z: .3, eyes: [[0, 'wide']] }), EID({ x: .75, z: .3, eyes: [[0, 'wide']] }), HUGO({ x: 2.6, z: 1.2, eyes: [[0, 'flat']] })], cam: [[-1.0, 1.4, 3.6], [1.4, 1.3, .8], [-.6, 1.4, 3.2], [2.4, 1.4, 1.0]], look: { exposure: .7, vig: .8 },
  L: [[['…'], ta, 'w', [2.6, 2.3, 1.2], .6, 1]] }; });
// 120. Alto. Despeinado. Quemado por el sol. Con una sola zapatilla. La otra… en el fondo del mar. Y una sonrisa enorme.
E(I(120), (d, a) => { const ts = R0(a, 'sonrisa'); return { ...ESTI, A: [HUGO({ x: 2.4, z: 1.2, eyes: [[0, 'flat'], [ts, 'happy']] })], cam: [[1.6, 1.5, 3.8], [2.4, 1.35, 1.2], [1.8, 1.5, 3.4], [2.4, 1.35, 1.2]],
  L: [[['📏 ALTO'], .1, 'w', [2.4, 2.35, 1.2], .7], [['🌀 DESPEINADO'], 'despeinado', 'w', [2.4, 2.35, 1.2], 1.1], [['☀️ QUEMADO'], 'quemado', 'r', [2.4, 2.35, 1.2], 1.0], [['👟 UNA SOLA ZAPATILLA'], 'zapatilla', 'w', [2.4, 2.35, 1.2], 1.5], [['😁 SONRISA ENORME'], ts - .1, 'y', [2.4, 2.35, 1.2], 1.5, 1]] }; });
// 122. Es Hugo. Tu mejor amigo. El de tu clase. El que se sienta detrás de ti y te tira bolitas de papel.
E(I(122), (d, a) => { const tb = R0(a, 'bolitas'); return { ...ESTI, A: [YI({ x: .6, z: .4, eyes: [[0, 'wide'], [R0(a, 'amigo'), 'happy']] }), HUGO({ x: 1.5, z: .6, eyes: [[0, 'happy']], pose: (k, u) => (u > tb ? lanza(tb + .2)(k, u) : wave(k, u)) })], cam: [[1.0, 1.4, 3.8], [1.0, 1.3, .5], [1.0, 1.4, 3.4], [1.0, 1.3, .5]],
  L: [[['HUGO'], .1, 'p', [1.5, 2.35, .6], .9], [['🤝 TU MEJOR AMIGO'], 'amigo', 'y', [1.5, 2.35, .6], 1.5], [['📄 BOLITAS DE PAPEL'], tb - .1, 'w', [1.0, 2.35, .6], 1.6, 1]] }; });
// 123. "¡¡Estáis vivos!!" Te abraza tan fuerte que te levanta del suelo.
E(I(123), (d, a) => { const tl = R0(a, 'levanta'); return { ...ESTI, A: [YI({ x: .9, z: .5, eyes: [[0, 'wide'], [tl, 'happy']], move: (u) => [.9, smooth(tl - .3, tl + .2, u) * .25 * (1 - smooth(d - .6, d, u)), .5], pose: abraza }), HUGO({ x: 1.35, z: .55, eyes: [[0, 'happy']], talk: [[0, 1.2]], pose: abraza })], cam: [[1.1, 1.4, 3.6], [1.1, 1.3, .5], [1.1, 1.4, 3.2], [1.1, 1.3, .5]],
  H: [[['¡¡ESTÁIS VIVOS!!'], .05, [1.35, 2.2, .55], 1.2, tl - .2, 60]], L: [[['🤗 HASTA EL TECHO'], tl, 'y', [1.1, 2.3, .5], 1.4, 1]] }; });
// 125. Resulta que la ola lo dejó al otro lado de la isla. Que encontró la estación el primer día. Que la placa solar… carga una batería vieja. Y que por la noche, unos minutos, la antena se conecta.
ES(I(125), ['placa'], [(d, a) => ({ ...MENT, A: [], cam: [[0, 1.6, 5], [0, 1.4, 0], [0, 1.6, 4.4], [0, 1.4, 0]],
  x: (c) => { const m = cut(canvasTex(640, 480, (x) => { x.fillStyle = '#7AB0C8'; x.fillRect(0, 0, 640, 480); x.fillStyle = '#C8B878'; x.beginPath(); x.ellipse(320, 240, 220, 150, .2, 0, 7); x.fill(); x.fillStyle = '#5A8A4A'; x.beginPath(); x.ellipse(330, 240, 150, 95, .2, 0, 7); x.fill(); x.fillStyle = '#C8402A'; x.font = '900 60px Inter'; x.fillText('✕', 120, 260); x.fillText('✕', 470, 220); x.fillStyle = '#2A2A34'; x.font = '800 28px Inter'; x.fillText('VOSOTROS', 70, 320); x.fillText('HUGO', 470, 290); }), 3.2, 2.4); m.position.set(0, 1.4, 0); m.renderOrder = 4; c.add(m);
    const t1 = lw(c, ['🌊 AL OTRO LADO DE LA ISLA'], 2.4, [0, 2.95, .2]), t2 = lab(c, ['🏚️ ENCONTRÓ LA ESTACIÓN EL DÍA 1'], 2.6, [0, .05, .2]); return (u, cam) => { pop(t1, u, R0(a, 'otro') - .2, 1e9, cam); pop(t2, u, R0(a, 'estacion') - .2, 1e9, cam); }; } }),
  (d, a) => ({ ...EST, A: [], cam: [[2.2, 2.6, 2.4], [.6, 3.2, -4.4], [1.6, 2.8, 2.0], [-.8, 3.6, -4.4]],
  L: [[['☀️ ➜ 🔋 DE DÍA SE CARGA'], 'bateria', 'y', [0, 3.7, -1.2], 2.0], [['🌙 DE NOCHE, UNOS MINUTOS: 📶'], 'noche', 'p', [0, 3.7, -1.2], 2.4, 1]] })]);
// 126. Y con esos minutos, Hugo entró en el grupo de la clase… y os mandó un mensaje.
E(I(126), (d, a) => ({ ...ESTIN, A: [HUGO({ x: -1.3, z: -1.3, eyes: [[0, 'happy']], pose: teclea })], cam: [[-.2, 1.55, 1.6], [-1.2, 1.4, -1.6], [-.4, 1.5, 1.3], [-1.2, 1.4, -1.6]], blur: 3, range: 3,
  x: (c, A) => { const M = MOVIL(c, A[0], ['GRUPO CLASE 4ºB', '', 'Hugo:', 'No estáis solos aquí.']); const L = SEQ(c, a, [[['💬 GRUPO DE LA CLASE'], 'grupo', 'w', [-.9, 2.0, -.6], 1.0], [['«NO ESTÁIS SOLOS AQUÍ»'], 'mando', 'y', [-.9, 2.0, -.6], 1.1, 1]], [0, 0, 0]); return (u, cam) => { M(1); L(u, cam); }; } }));
// 127. "No estáis solos aquí", repite ella. "¿Eso era para tranquilizarnos?" "Claro. Quería decir que estaba yo." "¡Casi nos da un infarto!"
E(I(127), (d, a) => { const tq = R0(a, 'eso'), tc = R0(a, 'claro'), ti = R0(a, 'casi'); return { ...ESTI, A: [YI({ x: -.2, z: .4, eyes: [[0, 'flat']] }), EID({ x: .45, z: .4, eyes: [[0, 'angry']], talk: [[0, tc - .2], [ti, d]], pose: (k, u) => (u > ti ? panico(k, u) : cruzaB(k)) }), HUGO({ x: 1.3, z: .5, eyes: [[0, 'happy']], talk: [[tc, ti - .2]] })], c: [[.5, 1.45, 4.2], [.5, 1.3, .4], [.5, 1.45, 3.8], [.5, 1.3, .4]],
  H: [[['«NO ESTÁIS SOLOS AQUÍ».', '¿ESO ERA PARA TRANQUILIZARNOS?'], .05, [.4, 2.35, .6], 1.8, tc - .1, 40], [['CLARO. QUERÍA DECIR', 'QUE ESTABA YO. 😁'], tc - .1, [1.3, 2.2, .5], 1.4, ti - .1, 44], [['¡CASI NOS DA UN INFARTO!'], ti - .1, [.4, 2.35, .6], 1.6, 99, 48]] }; });
// 130. Hugo se rasca la cabeza. "Vale. Igual tenía que haber puesto un emoji."
E(I(130), (d, a) => ({ ...ESTI, A: [HUGO({ x: .3, z: .5, eyes: [[0, 'flat']], talk: [[R0(a, 'vale'), d]], pose: (k) => k.pose({ armL: [12, 8], armR: [160, 140] }) })], c: CUx(.3, 1.35, 2.7),
  H: [[['VALE. IGUAL TENÍA QUE', 'HABER PUESTO UN EMOJI. 🙃'], R0(a, 'vale') - .1, [.3, 2.12, .6], 1.4, 99, 44]] }));
// 131. Y por primera vez en dos días, los tres os reís tanto que os duele la barriga.
E(I(131), (d, a) => ({ ...ESTI, A: [YI({ x: -.6, z: .4, eyes: [[0, 'happy']], pose: risa }), EID({ x: 0, z: .4, eyes: [[0, 'happy']], pose: (k, u) => risa(k, u + .3) }), HUGO({ x: .7, z: .4, eyes: [[0, 'happy']], pose: (k, u) => risa(k, u + .6) })], c: CM.M,
  L: [[['😂😂😂'], 'reis', 'y', [0, 2.45, .6], 1.2, 1]] }));
// 132. Y aquí pasa algo bonito. Acuérdate de los chicos de Tonga, del día uno. Los que sobrevivieron quince meses porque se ayudaban.
E(I(132), (d, a) => { const tq = R0(a, 'quince'); return { ...DIA2, A: [0, 1, 2, 3, 4, 5].map((i) => CHICO(i, { x: -2 + i * .8, z: .4, eyes: [[0, 'happy']], pose: i % 2 ? (k, u) => wave(k, u + i) : (k) => k.pose() })), c: CM.W, look: { sat: .7, tint: '#F2E2C0' },
  L: [[['🇹🇴 LOS CHICOS DE TONGA'], 'tonga', 'w', [0, 2.4, .4], 2.0, tq - .2], [['15 MESES · SE AYUDABAN 🤝'], tq - .1, 'y', [0, 2.4, .4], 2.3, 1]] }; });
// 133. Ahora ya no sois dos. Sois tres. Tres de algo significa socorro. Pero también significa equipo.
E(I(133), (d, a) => { const tt = R0(a, 'tres'), te = R0(a, 'equipo'); return { ...EST, A: [YI({ x: -.7, z: .4, eyes: [[0, 'happy']], pose: (k, u) => (u > te ? levanta(k, u) : k.pose()) }), EID({ x: 0, z: .4, eyes: [[0, 'happy']], pose: (k, u) => (u > te ? levanta(k, u + .3) : k.pose()) }), HUGO({ x: .7, z: .4, eyes: [[0, 'happy']], pose: (k, u) => (u > te ? levanta(k, u + .6) : k.pose()) })], c: CM.M,
  L: [[['2 ➜ 3'], tt - .1, 'y', [0, 2.45, .6], 1.0, R0(a, 'socorro') - .3], [['3 = SOCORRO'], R0(a, 'socorro') - .2, 'r', [0, 2.45, .6], 1.3, te - .3], [['3 = EQUIPO 💪'], te - .2, 'p', [0, 2.45, .6], 1.4, 1]] }; });

// ===================== CAPÍTULO 7: LA RADIO =====================
CAP(I(135), 'SIETE', 'LA RADIO', 'estacionIn', {});
// 136. Hugo os enseña la radio. Ha estado intentando hacerla funcionar toda la tarde de ayer.
E(I(136), (d, a) => ({ ...ESTI, A: [HUGO({ x: -.6, z: -1.3, eyes: [[0, 'happy']], pose: point }), YI({ x: .3, z: -1.7 }), EID({ x: .9, z: -1.6 })], cam: [[.4, 1.6, 2.4], [-1.2, 1.0, -1.8], [.2, 1.5, 2.0], [-1.3, 1.0, -1.9]],
  L: [[['📻 TODA LA TARDE INTENTÁNDOLO'], 'intentando', 'w', [-1.0, 2.2, -1.6], 2.2, 1]] }));
// 137. "Hay batería para unos minutos. Solo unos minutos. Si llamamos, tenemos que hacerlo bien."
E(I(137), (d, a) => ({ ...ESTI, A: [HUGO({ x: -.5, z: -1.1, eyes: [[0, 'look']], talk: [[0, d]], pose: talkP })], cam: [[-.2, 1.45, 1.2], [-.6, 1.25, -1.2], [-.25, 1.45, .9], [-.6, 1.25, -1.2]],
  H: [[['🔋 SOLO UNOS MINUTOS.'], .05, [-.5, 2.0, -1.0], 1.2, R0(a, 'si') - .1, 48], [['SI LLAMAMOS,', 'HAY QUE HACERLO BIEN.'], R0(a, 'si') - .1, [-.5, 2.0, -1.0], 1.2, 99, 46]] }));
// 138. Tú coges el micrófono. Te tiembla la mano. Ella te mira. Asiente.
E(I(138), (d, a) => { const ta = R0(a, 'asiente'); return { ...ESTI, A: [YI({ x: -1.2, z: -1.3, eyes: [[0, 'wide']], pose: (k, u) => { microP(k); k.arms.R.root && 0; } }), EID({ x: -.4, z: -1.0, eyes: [[0, 'look'], [ta, 'happy']], pose: (k, u) => (u > ta ? nod(k, u) : k.pose()) })], cam: [[-.4, 1.5, 1.6], [-.9, 1.25, -1.3], [-.5, 1.45, 1.3], [-.9, 1.25, -1.3]],
  L: [[['🎙️ TE TIEMBLA LA MANO'], 'tiembla', 'w', [-1.2, 2.1, -1.2], 1.6], [['👍 ASIENTE'], ta - .1, 'y', [-.4, 2.15, -1.0], .9, 1]], x: (c, A) => { const mic = c.userData.radio.userData.mic; return (u) => { const p = hand(A[0]); const w = c.userData.radio.worldToLocal(p.clone()); mic.position.set(w.x + Math.sin(u * 40) * .006, w.y + .05, w.z); mic.rotation.z = 0; }; } }; });
// 140. Giras la ruedecita. Ruido. Ruido. Más ruido.
E(I(140), (d, a) => ({ ...ESTI, A: [], cam: [[-1.5, 1.15, -.9], [-1.6, 1.0, -2.0], [-1.55, 1.1, -1.1], [-1.6, 1.0, -2.0]], range: 1.1, blur: 4,
  L: [[['📶 RUIDO…'], 'ruido', 'w', [-1.6, 1.32, -1.75], .4, 1]], x: (c) => { const r = ruido(c, [-1.6, 1.2, -1.88], .5); return (u) => r(u, smooth(R0(a, 'ruido') - .3, R0(a, 'ruido'), u)); } }));
// 141. "Mayday, mayday, mayday." Porque así se pide ayuda por radio. Tres veces. Siempre tres.
E(I(141), (d, a) => { const tp = R0(a, 'porque'); return { ...ESTI, A: [YI({ x: -1.2, z: -1.3, eyes: [[0, 'wide']], talk: [[0, tp - .2]], pose: microP }), EID({ x: -.4, z: -1.0, eyes: [[0, 'look']] }), HUGO({ x: .4, z: -.9, eyes: [[0, 'look']] })], cam: [[-.3, 1.5, 2.2], [-.5, 1.25, -1.2], [-.3, 1.5, 1.8], [-.5, 1.25, -1.2]],
  H: [[['MAYDAY, MAYDAY, MAYDAY.'], .05, [-1.1, 1.95, -.8], 1.3, tp - .1, 50]], L: [[['📻 × 3'], tp - .1, 'y', [-.5, 1.95, -.7], .8], [['SIEMPRE TRES'], 'siempre', 'w', [-.5, 1.95, -.7], 1.2, 1]] }; });
// 143. "Somos tres estudiantes. Naufragio. Estamos en una isla. Necesitamos ayuda."
E(I(143), (d, a) => ({ ...ESTI, A: [YI({ x: -1.2, z: -1.3, eyes: [[0, 'wide']], talk: [[0, d]], pose: microP })], cam: [[-.9, 1.45, 1.4], [-1.2, 1.35, -1.3], [-.95, 1.45, 1.1], [-1.2, 1.35, -1.3]],
  H: [[['SOMOS TRES ESTUDIANTES. NAUFRAGIO.', 'ESTAMOS EN UNA ISLA. NECESITAMOS AYUDA.'], .05, [-1.1, 1.92, -.9], 1.25, 99, 36]] }));
// 144. Sueltas el botón. Ruido. Nada. Lo vuelves a intentar. Y otra vez.
E(I(144), (d, a) => { const tn = R0(a, 'nada'); return { ...ESTI, A: [YI({ x: -1.2, z: -1.3, eyes: [[0, 'look'], [tn, 'sad']], pose: microP }), EID({ x: -.4, z: -1.0, eyes: [[0, 'look'], [tn, 'sad']] }), HUGO({ x: .4, z: -.9, eyes: [[0, 'look'], [tn, 'sad']] })], cam: [[-.3, 1.5, 2.2], [-.5, 1.25, -1.2], [-.3, 1.5, 1.9], [-.5, 1.25, -1.2]],
  L: [[['📶 RUIDO'], 'ruido', 'w', [-.5, 1.95, -.7], 1.0], [['🔇 NADA'], tn - .1, 'r', [-.5, 1.95, -.7], .9], [['🔁 OTRA VEZ'], 'vuelves', 'w', [-.5, 1.95, -.7], 1.1, 1]] }; });
// 148. Y entonces, entre el ruido, una voz. Un hombre. Hablando en inglés. Muy entrecortado. "…received… where… repeat… position…"
E(I(148), (d, a) => { const tv = R0(a, 'voz'), tr = R0(a, 'received'); return { ...ESTI, A: [], cam: [[-1.4, 1.2, -.7], [-1.6, 1.0, -2.1], [-1.5, 1.15, -1.0], [-1.6, 1.0, -2.1]], range: 1.2,
  L: [[['🗣️ UNA VOZ'], tv - .1, 'y', [-1.6, 1.55, -1.9], .7], [['🇬🇧 EN INGLÉS'], 'ingles', 'w', [-1.6, 1.55, -1.9], .8, tr - .2]], H: [[['…RECEIVED… WHERE…', '…REPEAT… POSITION…'], tr - .1, [-1.6, 1.55, -1.9], 1.1, 99, 46]],
  x: (c) => { const r = ruido(c, [-1.6, 1.2, -1.85], .55); return (u) => r(u, u > tv ? 1 : .4); } }; });
// 151. ¡Os han oído! ¡Alguien os ha oído! Hugo corre al mapa. "¡Las coordenadas! ¡Están aquí apuntadas!"
E(I(151), (d, a) => { const th = R0(a, 'hugo'); return { ...ESTI, A: [YI({ x: -1.0, z: -.9, eyes: [[0, 'happy']], pose: levanta }), EID({ x: -.3, z: -.8, eyes: [[0, 'happy']], pose: (k, u) => levanta(k, u + .3) }), HUGO({ x: .4, z: -.8, eyes: [[0, 'happy']], talk: [[th + .5, d]], move: (u) => [lerp(.4, 1.3, smooth(th, th + .8, u)), 0, lerp(-.8, -2.0, smooth(th, th + .8, u))], pose: (k, u) => (u > th + .8 ? point(k) : u > th ? k.walk(u * 2) : levanta(k, u)) })], cam: [[.2, 1.6, 3.0], [.3, 1.4, -1.4], [.4, 1.6, 2.6], [.8, 1.5, -1.8]],
  L: [[['🎉 ¡OS HAN OÍDO!'], .05, 'y', [-.6, 2.25, -.8], 1.5, th - .2]], H: [[['¡LAS COORDENADAS!', '¡ESTÁN AQUÍ APUNTADAS!'], th + .5, [1.3, 2.4, -2.0], 1.4, 99, 46]] }; });
// 153. Y justo cuando vas a leerlas… La lucecita roja de la radio se apaga. Batería agotada.
E(I(153), (d, a) => { const ta = R0(a, 'apaga'); return { ...ESTI, A: [], cam: [[-1.4, 1.2, -1.0], [-1.6, 1.05, -2.1], [-1.45, 1.15, -1.3], [-1.6, 1.05, -2.1]], range: 1.1, lookFn: (u) => ({ exposure: u > ta ? .82 : 1 }),
  L: [[['🪫 BATERÍA AGOTADA'], 'bateria', 'r', [-1.6, 1.5, -1.9], 1.0, 1]], x: (c) => { const r = ruido(c, [-1.6, 1.2, -1.85], .55); return (u) => { c.userData.radio.userData.led(u > ta ? 0 : 1); r(u, u > ta ? 0 : .8); }; } }; });
// 156. Silencio. Los tres os quedáis mirando la radio como si fuera a resucitar. No resucita.
E(I(156), (d, a) => ({ ...ESTI, A: [YI({ x: -1.1, z: -.9, eyes: [[0, 'down']] }), EID({ x: -.4, z: -.8, eyes: [[0, 'down']] }), HUGO({ x: .3, z: -.8, eyes: [[0, 'down']] })], cam: [[-.3, 1.5, 2.6], [-.6, 1.2, -1.4], [-.3, 1.5, 2.3], [-.6, 1.2, -1.4]], look: { exposure: .85, vig: .72 },
  L: [[['🤫 SILENCIO'], .05, 'w', [-.5, 1.95, -.6], 1.0, R0(a, 'resucita', 2) - .3], [['⚰️ NO RESUCITA'], R0(a, 'resucita', 2) - .2, 'r', [-.5, 1.95, -.6], 1.3, 1]], x: (c) => () => { c.userData.radio.userData.led(0); } }));
// 159. "Mañana", dice Hugo. "Mañana se vuelve a cargar con el sol. Y lo intentamos otra vez."
E(I(159), (d, a) => ({ ...ESTI, A: [HUGO({ x: .3, z: .4, eyes: [[0, 'look']], talk: [[0, d]], pose: talkP })], c: CUx(.3, 1.35, 2.7), look: { exposure: .9, tint: '#FFD8B0' },
  H: [[['MAÑANA SE VUELVE A', 'CARGAR CON EL SOL. ☀️🔋'], .05, [.3, 2.12, .6], 1.4, R0(a, 'y') - .1, 44], [['Y LO INTENTAMOS', 'OTRA VEZ.'], R0(a, 'y') - .1, [.3, 2.12, .6], 1.2, 99, 46]] }));

// ===================== CAPÍTULO 8: EL CUADERNO =====================
CAP(I(160), 'OCHO', 'EL CUADERNO', 'estacion', { night: true });
// 161. Esa noche dormís en la estación. Hugo ronca en un rincón. Como un tractor.
E(I(161), (d, a) => ({ ...ESTIN, A: [SA(HUGO, -1.8, .6, { eyes: [[0, 'shut']], talk: [[0, d]], pose: (k, u) => k.pose({ head: 14 + Math.sin(u * 2) * 4 }) })], cam: [[-1.2, 1.2, 3.0], [-1.8, .9, .6], [-1.35, 1.15, 2.7], [-1.8, .9, .6]],
  L: [[['😴 ZZZ'], 'ronca', 'w', [-1.6, 1.6, 1.0], .7], [['🚜 COMO UN TRACTOR'], 'tractor', 'y', [-1.6, 1.6, 1.0], 1.3, 1]] }));
// 162. Ella y tú estáis sentados en la puerta, mirando las estrellas. Lleva el cuaderno en las manos. Como siempre.
E(I(162), (d, a) => { const tc = R0(a, 'cuaderno'); return { ...ESTN, A: [SA(YO, -.45, -1.9, { eyes: [[0, 'look']] }), SA(EIS, .45, -1.9, { eyes: [[0, 'look'], [tc, 'down']], pose: (k) => k.pose({ armL: [50, 60], armR: [50, 60] }) })], cam: [[0, 1.0, 2.4], [0, 1.2, -2.0], [0, 1.0, 1.9], [0, 1.3, -2.0]],
  L: [[['✨ LAS ESTRELLAS'], 'estrellas', 'w', [0, 1.75, -1.8], 1.3, tc - .2], [['📒 EL CUADERNO'], tc - .1, 'p', [.45, 1.65, -1.8], 1.2, 1]], x: (c, A) => { c.userData.luz(.5); const q = cuadernoS(); c.add(q); return (u) => enMano(q, A[1], -.1, .05, .12); } }; });
// 164. "Antes", dice. "En la selva. No me contestaste." "Gritaste." "Ya. Pero ahora no grito."
E(I(164), (d, a) => { const tg = R0(a, 'gritaste'), ty = R0(a, 'ya'); return { ...ESTN, A: [SA(YO, -.45, -1.9, { eyes: [[0, 'look'], [ty + .4, 'wide']], talk: [[tg - .1, tg + .5]] }), SA(EIS, .45, -1.9, { eyes: [[0, 'look']], talk: [[0, tg - .2], [ty, d]] })], cam: [[0, 1.05, 1.6], [0, 1.0, -1.9], [0, 1.05, 1.35], [0, 1.0, -1.9]],
  H: [[['ANTES. EN LA SELVA.', 'NO ME CONTESTASTE.'], .05, [.45, 1.55, -1.85], .95, tg - .1, 44], [['GRITASTE.'], tg - .1, [-.45, 1.55, -1.85], .6, ty - .1, 54], [['YA. PERO AHORA', 'NO GRITO.'], ty - .1, [.45, 1.55, -1.85], .85, 99, 46]], x: (c) => { c.userData.luz(.5); } }; });
// 167. Se te seca la boca. Igual que en el barco. Igual que anoche.
E(I(167), (d, a) => ({ ...ESTN, A: [SA(YO, -.2, -1.9, { eyes: [[0, 'wide']] })], cam: [[-.15, 1.0, .5], [-.2, .95, -1.9], [-.15, 1.0, .3], [-.2, .95, -1.9]],
  L: [[['🚢 COMO EN EL BARCO'], 'barco', 'w', [-.2, 1.42, -1.85], .9], [['🔥 COMO ANOCHE'], 'anoche', 'w', [-.2, 1.42, -1.85], .8, 1]], x: (c, A) => { c.userData.luz(.5); const h = corazon(c, .18); return (u) => { const v = new THREE.Vector3(); A[0].torso.getWorldPosition(v); h.position.set(v.x + .08, v.y - .3, v.z + .2); h.scale.setScalar(latido(u, 150)); }; } }));
// 168. Y entonces ella hace algo que no esperabas. Abre el cuaderno. Arranca una hoja. La dobla en cuatro. Y te la da.
E(I(168), (d, a) => { const tr = R0(a, 'arranca'), tdb = R0(a, 'dobla'), td = R0(a, 'da'); return { ...ESTN, A: [SA(YO, -.45, -1.9, { eyes: [[0, 'look'], [td, 'wide']], pose: (k, u) => (u > td ? k.pose({ armL: [12, 8], armR: [60, 80] }) : k.pose()) }), SA(EIS, .45, -1.9, { eyes: [[0, 'down'], [td, 'look']], pose: (k, u) => (u > td ? k.pose({ armL: [12, 8], armR: [60, 100] }) : k.pose({ armL: [50, 60], armR: [50, 60] })) })], cam: [[0, 1.05, 1.5], [0, .95, -1.9], [0, 1.05, 1.25], [0, .95, -1.9]],
  L: [[['📒 ABRE'], 'abre', 'w', [.45, 1.5, -1.85], .6], [['✂️ ARRANCA'], tr - .1, 'w', [.45, 1.5, -1.85], .7], [['📄 EN CUATRO'], tdb - .1, 'w', [.45, 1.5, -1.85], .8], [['🤲 PARA TI'], td - .1, 'p', [0, 1.5, -1.85], .8, 1]],
  x: (c, A) => { c.userData.luz(.5); const q = cuadernoS(); c.add(q); const h = hojaD(c, .14); return (u) => { enMano(q, A[1], -.1, .05, .12); q.visible = u < td; h.visible = u > tr; const k = u > td + .4 ? A[0] : A[1]; enMano(h, k, 0, .05, .14); h.scale.setScalar(u > tdb ? .6 : 1); }; } }; });
// 170. "No la leas ahora. Léela cuando yo esté dormida."
E(I(170), (d, a) => ({ ...ESTN, A: [SA(EIS, .3, -1.9, { eyes: [[0, 'down']], talk: [[0, d]] })], cam: [[.3, 1.0, .6], [.3, .95, -1.9], [.3, 1.0, .4], [.3, .95, -1.9]],
  H: [[['NO LA LEAS AHORA.', 'LÉELA CUANDO YO ESTÉ DORMIDA.'], .05, [.3, 1.42, -1.85], .9, 99, 40]], x: (c) => { c.userData.luz(.5); } }));
// 171. Se levanta. Entra. Se tumba de espaldas a ti.
E(I(171), (d, a) => { const te = R0(a, 'entra'), tt = R0(a, 'tumba'); return { ...ESTIN, ambo: { night: true, puerta: 1 }, A: [EIS({ x: 2.5, z: 1.2, eyes: [[0, 'down'], [tt, 'shut']], move: (u) => [lerp(2.6, 1.2, smooth(te, tt, u)), 0, lerp(1.2, 1.6, smooth(te, tt, u))], pose: (k, u) => (u > te && u < tt ? k.walk(u * 1.4) : k.pose({ head: 8 })) })], cam: [[-.8, 1.4, 4.4], [1.6, 1.1, 1.3], [-.6, 1.4, 4.0], [1.4, 1.0, 1.5]], look: { vig: .75 } }; });
// 172. Tú te quedas con la hoja en la mano. Ese papel pesa más que toda la isla.
E(I(172), (d, a) => ({ ...ESTN, A: [SA(YO, -.2, -1.9, { eyes: [[0, 'down']], pose: (k) => k.pose({ armL: [12, 8], armR: [60, 80] }) })], cam: [[-.1, 1.0, .4], [-.2, .9, -1.9], [-.1, .95, .2], [-.2, .9, -1.9]],
  L: [[['📄 > 🏝️'], 'pesa', 'y', [-.2, 1.42, -1.85], .8, 1]], x: (c, A) => { c.userData.luz(.5); const h = hojaD(c, .09); return () => enMano(h, A[0], 0, .05, .14); } }));
// 173. Esperas. Cinco minutos. Diez. Y la abres. Hay una sola frase. Escrita con su letra. Pero no llegas a leerla.
E(I(173), (d, a) => { const tab = R0(a, 'abres'), tl = R0(a, 'leerla'); return { ...ESTN, A: [SA(YO, -.2, -1.9, { eyes: [[0, 'down'], [tab, 'wide']], pose: (k) => k.pose({ armL: [12, 8], armR: [60, 80] }) })], cam: [[-.1, 1.0, .4], [-.2, .9, -1.9], [-.1, .95, .2], [-.2, .9, -1.9]],
  L: [[['⏱️ 5 MIN'], 'cinco', 'w', [-.2, 1.42, -1.85], .6], [['⏱️ 10'], 'diez', 'w', [-.2, 1.42, -1.85], .5], [['✍️ UNA SOLA FRASE'], 'frase', 'p', [-.2, 1.42, -1.85], .9], [['❓'], tl - .2, 'r', [-.2, 1.42, -1.85], .4, 1]],
  x: (c, A) => { c.userData.luz(.5); const h = hojaD(c, .09); return (u) => { enMano(h, A[0], 0, .05, .14); h.scale.setScalar(u > tab ? 1.8 : 1); }; } }; });

// ===================== CAPÍTULO 9: LA ÚLTIMA PÁGINA =====================
CAP(I(177), 'NUEVE', 'LA ÚLTIMA PÁGINA', 'estacionIn', { night: true });
// 178. Porque, en la mesa, a la luz de la luna, ves algo que no habíais visto antes. Debajo de la lata de comida. Un libro. Viejo. El diario de la estación.
E(I(178), (d, a) => { const td = R0(a, 'diario'); return { ...ESTIN, A: [], cam: [[.4, 1.6, 1.2], [1.4, .85, -1.25], [.9, 1.35, .4], [1.45, .85, -1.25]], range: 1.8,
  L: [[['🌙 A LA LUZ DE LA LUNA'], 'luna', 'w', [1.3, 1.3, -1.3], .8], [['📖 UN LIBRO VIEJO'], 'libro', 'w', [1.3, 1.3, -1.3], .7], [['EL DIARIO DE LA ESTACIÓN'], td - .1, 'y', [1.3, 1.3, -1.3], .95, 1]] }; });
// 180. Lo abres por el final. La última página. Y la letra… no es la de Hugo. Es otra letra. Nerviosa. Apretada. Y la fecha… es de ayer.
E(I(180), (d, a) => { const th = R0(a, 'hugo'), ta = R0(a, 'ayer'); return { ...ESTIN, A: [], cam: [[1.3, 1.6, -1.0], [1.3, .85, -1.3], [1.3, 1.45, -1.05], [1.3, .85, -1.3]], range: 1, look: { vig: .75 },
  L: [[['❌ NO ES DE HUGO'], th - .1, 'r', [1.3, 1.02, -1.56], .38], [['✍️ NERVIOSA · APRETADA'], 'nerviosa', 'w', [1.3, 1.02, -1.56], .45], [['📅 AYER'], ta - .1, 'y', [1.3, 1.02, -1.56], .3, 1]],
  x: (c) => { c.userData.diario.visible = false; c.userData.lata.position.set(1.85, .81, -1.4); const p = diarioM(true); p.position.set(1.3, .81, -1.3); c.add(p); } }; });
// 184. Pone: "Si alguien lee esto: no encendáis fuego por la noche. Ellos lo ven."
E(I(184), (d, a) => ({ ...ESTIN, A: [], cam: [[0, 1.4, 1.7], [0, 1.4, 0], [0, 1.4, 1.5], [0, 1.4, 0]], look: { vig: .8 },
  x: (c) => { const m = cut(notaD(), 1.6, 1.0); m.position.set(0, 1.4, 0); m.renderOrder = 5; c.add(m); const l = new THREE.PointLight('#B0C0FF', 2, 3, 1.6); l.position.set(0, 1.6, 1); c.add(l); return (u) => { m.position.y = 1.4 + Math.sin(u * 1.5) * .005; }; } }));
// 186. Se te para el corazón. Anoche encendisteis una hoguera enorme en la playa.
ES(I(186), ['anoche'], [(d, a) => ({ ...ESTIN, A: [YI({ x: 1.0, z: -.4, eyes: [[0, 'wide']] })], c: CUx(1.0, 1.35, 2.3), look: { vig: .8 },
  x: (c, A) => { const h = corazon(c, .25); return (u) => { const v = new THREE.Vector3(); A[0].torso.getWorldPosition(v); h.position.set(v.x + .08, v.y - .3, v.z + .25); h.scale.setScalar(latido(u, 160)); }; } }),
  (d, a) => ({ ...NOC, A: [], cam: [[0, 2.4, 8], [0, 1.2, 0], [0, 2.2, 6.6], [0, 1.2, 0]], look: { ...LK.noche, sat: .6, tint: '#D8C8FF' },
  L: [[['🔥 UNA HOGUERA ENORME'], 'hoguera', 'r', [0, 2.6, .5], 2.0, 1]], x: (c) => { conRefugio(c); return FOGON(c, [0, 0, .9], 1.6); } })]);
// 188. Sales corriendo a la puerta. Miras hacia el mar. Y allí, en el horizonte, hay un barco. Viniendo hacia la isla. Con todas las luces apagadas.
ES(I(188), ['alli'], [(d, a) => ({ ...ESTN, A: [YI({ x: 0, z: -.5, eyes: [[0, 'wide']], move: (u) => [0, 0, lerp(-1.8, .4, smooth(0, 1.2, u))], pose: (k, u) => (u < 1.2 ? k.walk(u * 2) : k.pose()) })], cam: [[0, 1.4, 3.4], [0, 1.3, -1.5], [0, 1.4, 3.0], [0, 1.3, -1.0]], x: (c) => { c.userData.puerta(1); c.userData.luz(.5); } }),
  (d, a) => ({ ...NOC, A: [YI({ x: -.6, z: 2.6, eyes: [[0, 'wide']] })], cam: [[.4, 1.5, 6], [0, 1.0, -40], [.3, 1.4, 5.3], [0, .8, -40]], look: { ...LK.noche, vig: .75 },
  L: [[['🚢 UN BARCO'], 'barco', 'w', [1.2, 2.3, 1.5], 1.0], [['🌑 TODAS LAS LUCES APAGADAS'], 'apagadas', 'r', [1.2, 2.3, 1.5], 2.2, 1]], x: (c) => { const b = barcoOscuro(16); b.position.set(6, 1.6, -70); c.add(b); return (u) => { b.position.x = 6 - u * .25; b.position.z = -70 + u * .6; }; } })]);
// 191. Fin del día dos. ¿Quién escribió en el diario? ¿Quiénes son "ellos"? ¿Y qué pone en la hoja que te dio?
E(I(191), (d, a) => { const tq = R0(a, 'quien'); return { ...NOC, A: [], cam: [[0, 2.2, 8], [0, 2.4, 2], [0, 2.3, 7.2], [0, 2.4, 2]], look: { ...LK.noche, vig: .8 },
  x: (c) => { conRefugio(c, -1.4, -.5); const F = FOGON(c, [.6, 0, .4], .5); const b = barcoOscuro(10); b.position.set(4, 1.2, -50); c.add(b); const t = lab(c, ['FIN DEL DÍA 2'], 3.0, [0, 2.9, 2], { bg: '#2A2A34', fg: '#F2C14E', size: 100 });
    const L = SEQ(c, a, [[['¿QUIÉN ESCRIBIÓ EN EL DIARIO?'], tq - .1, 'w', [0, 2.0, 2], 2.4], [['¿QUIÉNES SON «ELLOS»?'], 'quienes', 'r', [0, 2.0, 2], 2.0], [['¿QUÉ PONE EN LA HOJA?'], 'hoja', 'p', [0, 2.0, 2], 2.0, 1]], [0, 0, 0]); return (u, cam) => { F(u); pop(t, u, .05, 1e9, cam); L(u, cam); }; } }; });
// 193. Si quieres el día tres, escribe "DÍA 3" en los comentarios. Y dime: ¿qué crees que pone en la hoja?
E(I(193), (d, a) => { const td = R0(a, 'dime'); return { ...NOC, A: [YI({ x: -1.4, z: .5, eyes: [[0, 'happy']], pose: point }), EIS({ x: 1.4, z: .5, eyes: [[0, 'happy']] })], c: [[0, 1.4, 4.6], [0, 1.4, .5], [0, 1.4, 4.2], [0, 1.4, .5]],
  x: (c) => { XF(c); const t1 = lab(c, ['ESCRIBE «DÍA 3»'], 2.2, [0, 2.0, .6], { bg: '#F2C14E', fg: '#2A2A34', size: 90 }); const t2 = lw(c, ['EN LOS COMENTARIOS'], 2.0, [0, 1.66, .6]); const t3 = lab(c, ['📄 ¿QUÉ PONE EN LA HOJA?'], 2.4, [0, 1.05, .6], { bg: '#6A3AB8', fg: '#fff' }); return (u, cam) => { pop(t1, u, R0(a, 'escribe') - .1, 1e9, cam); pop(t2, u, R0(a, 'comentarios') - .2, 1e9, cam); pop(t3, u, td - .2, 1e9, cam); }; } }; });
// 194. Si te ha gustado, suscríbete y dale a la campanita… Nos vemos en el día tres.
Qt(S[I(194)], FIM, (d, a) => sc({ ...NOC, A: [YI({ x: -.5, eyes: [[0, 'happy']], pose: (k, u) => (u > R0(a, 'suscribete') ? wave(k, u) : k.pose()) }), EIS({ x: .5, eyes: [[0, 'happy']], pose: (k, u) => (u > R0(a, 'suscribete') + .3 ? wave(k, u + 1) : k.pose()) })], c: CM.M,
  x: (c) => { XF(c); const sb = suscribe(1.3); c.add(sb); sb.position.set(0, 2.2, .3); const nv = lab(c, ['NOS VEMOS EN EL DÍA 3'], 2.2, [0, 2.2, .2], { bg: '#F2C14E', fg: '#2A2A34' }); const ht = corazon(c, .3); return (u, cam) => { pop(sb, u, R0(a, 'suscribete') - .1, R0(a, 'nos') - .2, cam); pop(nv, u, R0(a, 'nos') - .1, 1e9, cam); ht.position.set(0, 1.75, .1); pop(ht, u, R0(a, 'gustado'), 1e9, cam); ht.scale.multiplyScalar(latido(u, 90)); }; } }, a, d));

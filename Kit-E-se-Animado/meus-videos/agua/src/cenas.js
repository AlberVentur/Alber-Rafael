// "¿Y si los humanos pudiéramos respirar bajo el agua?" — horizontal 1280x720, 590.8 s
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
const end = (i) => (i + 1 < S.length ? S[i + 1] : FIM);
const KZ = (p, q, k) => p.map((v, i) => q[i] + (v - q[i]) * k);
const mk = (cfg, d) => { const K = cfg.k ?? 1.35; if (cfg.c && K !== 1) { const [p0, q0, p1, q1] = cfg.c; cfg.c = [KZ(p0, q0, K), q0, KZ(p1, q1, K), q1]; } else if (cfg.cam && K !== 1) { cfg.cam = cfg.cam.map(([u, p, q]) => [u, KZ(p, q, K), q]); if (cfg.f) cfg.f = cfg.f.map(([u, v]) => [u, v * K]); } if (cfg.c) { const [p0, q0, p1, q1] = cfg.c; cfg.cam = [[0, p0, q0], [d, p1, q1]]; const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); cfg.f = [[0, D(p0, q0)], [d, D(p1, q1)]]; } return cfg; };
const Q = (i, fn) => { const a = S[i], b = end(i), d = Math.min(b, 590.3) - a; CENAS.push([(x, y) => plano(x, y, mk(fn(d, a), d)), a, b]); };
const Qt = (a, b, fn) => { const d = Math.min(b, 590.3) - a; CENAS.push([(x, y) => plano(x, y, mk(fn(d, a), d)), a, b]); };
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
const sc = (o, a, d) => ({ amb: o.amb || 'playa', ambo: o.ambo || {}, fov: o.fov || 32, atores: o.A || [], look: { ...LK[modeOf(o)], ...(o.look || {}) }, lookFn: o.lookFn,
  extra: (c, s, A) => { const L = o.L ? SEQX(c, a, o.L, o.lp || [0, 2.25, 0], o.lw || 1.6) : null; const Hb = o.H ? HSEQ(c, a, o.H) : null; const P = o.P ? PSEQ(c, a, o.P) : null; const X = o.x ? o.x(c, A, s) : null;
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

// ===================== AGUA: piezas propias =====================
const UW = { exposure: 1.02, bloom: .32, bloomT: .92, vig: .6 };
const UWD = { exposure: 1.0, bloom: .45, bloomT: .88, vig: .72 };
// --- peces recortados (2D, como los personajes) ---
const pezT = (col, col2, ojo = true) => canvasTex(256, 160, (x) => { x.clearRect(0, 0, 256, 160); x.lineWidth = 7; x.strokeStyle = '#1E2230';
  x.fillStyle = col; x.beginPath(); x.moveTo(40, 80); x.lineTo(6, 30); x.lineTo(14, 80); x.lineTo(6, 130); x.closePath(); x.fill(); x.stroke();
  x.beginPath(); x.ellipse(130, 80, 96, 52, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = col2; x.beginPath(); x.ellipse(120, 80, 16, 46, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(80, 80, 12, 38, 0, 0, 7); x.fill();
  x.fillStyle = col; x.beginPath(); x.moveTo(110, 30); x.quadraticCurveTo(140, 0, 170, 32); x.fill();
  if (ojo) { x.fillStyle = '#F6EFE6'; x.beginPath(); x.ellipse(188, 66, 15, 18, 0, 0, 7); x.fill(); x.fillStyle = '#1E2230'; x.beginPath(); x.ellipse(192, 68, 7, 9, 0, 0, 7); x.fill(); } });
const PZC = [['#F2913A', '#FBF7EC'], ['#F2C14E', '#2A6AB8'], ['#4A86C7', '#F2C14E'], ['#E8667F', '#FBF7EC'], ['#36AEA2', '#F2C14E'], ['#A98AD0', '#FBF7EC']];
const _pzc = {}; const pezTex = (i) => _pzc[i] || (_pzc[i] = pezT(...PZC[i % PZC.length]));
const pez = (c, i = 0, s = .3) => { const m = cut(pezTex(i), s, s * .625, { shadow: false }); m.renderOrder = 2; c.add(m); return m; };
// coloca un pez mirando a la cámara, girado según hacia dónde nada (vx)
const pezAt = (m, p, vx, cam, wob = 0) => { m.position.set(p[0], p[1], p[2]); pointer(m, cam); m.scale.x = vx >= 0 ? 1 : -1; m.rotation.z = wob; };
// banco de peces: n peces dando vueltas alrededor de cen
const cardumen = (c, n, cen, r = 2, o = {}) => { const R = rng(o.seed || 7); const F = []; for (let i = 0; i < n; i++) F.push({ m: pez(c, o.col ?? Math.floor(R() * 6), (o.s || .22) * (.8 + R() * .4)), ph: R() * 6.28, rr: r * (.6 + R() * .5), dy: (R() - .5) * (o.h || 1), dz: (R() - .5) * (o.dz || 1.2), sp: (o.sp || .35) * (.85 + R() * .3) });
  return (u, cam) => F.forEach((f) => { const a = f.ph + u * f.sp * (o.dir || 1); const x = cen[0] + Math.cos(a) * f.rr, z = cen[2] + f.dz + Math.sin(a) * f.rr * (o.flat ?? .35); const vx = -Math.sin(a) * (o.dir || 1); pezAt(f.m, [x, cen[1] + f.dy + Math.sin(u * 2 + f.ph) * .05, z], vx, cam, Math.sin(u * 9 + f.ph) * .08); }); };
// banco que cruza en línea recta (de x0 a x1)
const cruzan = (c, n, y, z, x0, x1, t0, t1, o = {}) => { const R = rng(o.seed || 3); const F = []; for (let i = 0; i < n; i++) F.push({ m: pez(c, o.col ?? i % 6, (o.s || .22) * (.8 + R() * .4)), dx: (R() - .5) * (o.w || 2), dy: (R() - .5) * (o.h || .8), dz: (R() - .5) * (o.dz || 1) });
  return (u, cam) => { const k = clamp((u - t0) / (t1 - t0), 0, 1); F.forEach((f, i) => { const x = lerp(x0, x1, k) + f.dx; f.m.visible = u > t0 - .5 && u < t1 + .5; pezAt(f.m, [x, y + f.dy + Math.sin(u * 3 + i) * .04, z + f.dz], x1 - x0, cam, Math.sin(u * 10 + i) * .07); }); }; };
// --- burbujas ---
const burbT = canvasTex(64, 64, (x) => { x.clearRect(0, 0, 64, 64); x.strokeStyle = '#E8FAFF'; x.lineWidth = 5; x.beginPath(); x.arc(32, 32, 24, 0, 7); x.stroke(); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(24, 22, 6, 0, 7); x.fill(); x.fillStyle = 'rgba(200,240,255,.18)'; x.beginPath(); x.arc(32, 32, 22, 0, 7); x.fill(); });
const burbujas = (c, n = 8, s = .07) => { const B = []; for (let i = 0; i < n; i++) { const m = cut(burbT, s, s, { blend: true }); m.renderOrder = 7; c.add(m); B.push(m); }
  return (u, p, cam, on = 1, rate = .8, alto = 1.6) => B.forEach((m, i) => { const f = (u * rate + i / n) % 1; m.visible = on > .01; m.position.set(p[0] + Math.sin(i * 2.3 + u * 3) * .08 + (i % 3 - 1) * .04, p[1] + f * alto, p[2] + (i % 2) * .05); const sc = (.6 + (i % 3) * .3) * (on > .01 ? 1 : .001); m.scale.setScalar(sc); if (cam) pointer(m, cam); }); };
// boca de un personaje (punto delante de la cabeza)
const boca = (k) => { const v = new THREE.Vector3(); k.head.getWorldPosition(v); v.y -= .06; v.z += .12; return [v.x, v.y, v.z]; };
// --- branquias: tres rayitas rojas a cada lado de la cabeza; abre(v) 0..1 ---
const branqT = canvasTex(128, 128, (x) => { x.clearRect(0, 0, 128, 128); x.strokeStyle = '#FF5A6E'; x.lineWidth = 11; x.lineCap = 'round'; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(30, 64, 30 + i * 18, -.55, .55); x.stroke(); } });
const branq = (k) => { if (k.br) return k.br; const L = [-1, 1].map((s) => { const m = cut(branqT, .24, .24, { blend: true }); m.position.set(s * .25, -.08, .03); m.scale.x = s; m.renderOrder = 6; k.head.add(m); return m; }); k.br = (v) => L.forEach((m, i) => { m.scale.y = .35 + .65 * v; m.scale.x = (i ? 1 : -1) * (.8 + .2 * v); }); return k.br; };
// pose bajo el agua: flota con los brazos abiertos moviéndose
const flotaA = (k, u, o = {}) => { branq(k)(.5 + .5 * Math.sin(u * 3.2)); const s = Math.sin(u * 2.4 + (o.ph || 0)); k.pose({ armL: [55 + s * 14, 35 + s * 10], armR: [55 - s * 14, 35 - s * 10], legL: [8 + s * 8, 14], legR: [8 - s * 8, 14], bob: Math.sin(u * 1.6 + (o.ph || 0)) * .05, head: o.head || 0 }); };
// nada de lado (dir 1 = hacia la derecha)
const nada = (dir = 1) => (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 4)); const s = Math.sin(u * 7); k.pose({ lean: -dir * 72, armL: [150 + s * 20, 10], armR: [150 - s * 20, 10], legL: [s * 18, 10], legR: [-s * 18, 10], head: dir * 25 }); };
// jadea (cansado bajo el agua)
const jadea = (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 11)); k.pose({ armL: [20, 30], armR: [20, 30], bob: Math.abs(Math.sin(u * 5)) * .03, head: 6, lean: Math.sin(u * 5) * 2 }); };
const tirita = (k, u) => { if (k.br) k.br(.6); k.pose({ armL: [38, 120], armR: [38, 120], head: Math.sin(u * 40) * 2.5, lean: Math.sin(u * 37) * 1.5 }); };
// actor bajo el agua: a una altura y flotando
const UA = (mk0, x, y, z, o = {}) => { const p = o.pose; const ph = o.ph ?? x; return mk0({ x, z, ...o, move: o.move || ((u) => [x + Math.sin(u * .7 + ph) * .05, y + Math.sin(u * 1.3 + ph) * .06, z]), pose: p || ((k, u) => flotaA(k, u, { ph })) }); };
// --- personajes del vídeo ---
const CRUSH = (o = {}) => ELLA(o);
const NEOP = (o = {}) => H({ outfit: 'terno', glow: 0, ...o });
// --- objetos ---
const arena = (c, col = '#D8C496', n = 60) => { const t = canvasTex(512, 512, (x) => { x.fillStyle = col; x.fillRect(0, 0, 512, 512); const R = rng(11); for (let i = 0; i < 2600; i++) { x.fillStyle = R() < .5 ? 'rgba(255,255,240,.25)' : 'rgba(90,70,40,.18)'; x.fillRect(R() * 512, R() * 512, 2 + R() * 3, 2 + R() * 3); } for (let i = 0; i < 14; i++) { x.strokeStyle = 'rgba(120,96,60,.18)'; x.lineWidth = 6; x.beginPath(); const y = R() * 512; x.moveTo(0, y); x.bezierCurveTo(170, y + 30, 340, y - 30, 512, y); x.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(n / 6, n / 6); const m = new THREE.Mesh(new THREE.PlaneGeometry(n, n), new THREE.MeshStandardMaterial({ map: t, roughness: .95 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; c.add(m); return m; };
const causT = () => { const t = canvasTex(512, 512, (x) => { x.clearRect(0, 0, 512, 512); const R = rng(5); x.strokeStyle = 'rgba(230,255,255,.9)'; x.lineCap = 'round'; for (let i = 0; i < 90; i++) { x.lineWidth = 2 + R() * 5; x.beginPath(); const cx = R() * 512, cy = R() * 512, r = 20 + R() * 40; x.arc(cx, cy, r, R() * 6, R() * 6 + 1.6 + R()); x.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); return t; };
const causticas = (c, op = .35, n = 40) => { const t = causT(); const m = new THREE.Mesh(new THREE.PlaneGeometry(n, n), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .015; c.add(m); const t2 = t.clone(); t2.needsUpdate = true; t2.repeat.set(3.3, 3.3); const m2 = new THREE.Mesh(new THREE.PlaneGeometry(n, n), new THREE.MeshBasicMaterial({ map: t2, transparent: true, opacity: op * .7, blending: THREE.AdditiveBlending, depthWrite: false })); m2.rotation.x = -Math.PI / 2; m2.position.y = .02; c.add(m2); return (u) => { t.offset.set(u * .02, u * .013); t2.offset.set(-u * .015, u * .021); }; };
const superficie = (c, y = 7, col = '#BFF2FF', op = .85) => { const t = canvasTex(512, 512, (x) => { x.fillStyle = '#5ABED8'; x.fillRect(0, 0, 512, 512); const R = rng(2); for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(230,255,255,${.2 + R() * .5})`; x.beginPath(); x.ellipse(R() * 512, R() * 512, 10 + R() * 40, 4 + R() * 10, R() * 3, 0, 7); x.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); const m = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshBasicMaterial({ map: t, color: col, transparent: true, opacity: op, side: THREE.DoubleSide, fog: false })); m.rotation.x = Math.PI / 2; m.position.y = y; c.add(m); return (u) => t.offset.set(u * .01, u * .007); };
const rocaS = (c, x, z, s = 1, col = '#7A7268') => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.5 * s, 1), std(col, { roughness: .95, flatShading: true })); m.scale.set(1.3, .65 + (Math.abs(x * 7 + z) % .4), 1); m.position.set(x, .18 * s, z); m.rotation.y = x * 3 + z; m.castShadow = m.receiveShadow = true; c.add(m); return m; };
const CORC = ['#E8667F', '#F2A766', '#B47AFF', '#F2C14E', '#FF8A9A', '#36AEA2'];
const coral = (c, x, z, s = 1, i = 0) => { const g = new THREE.Group(); const col = CORC[i % 6]; const R = rng(i + 3); const k = i % 3;
  if (k === 0) { for (let j = 0; j < 6; j++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.035, .05, .35 + R() * .45, 8), std(col, { roughness: .7 })); const a = R() * 6.28, r = R() * .18; m.position.set(Math.cos(a) * r, .25, Math.sin(a) * r); m.rotation.z = (R() - .5) * .6; m.rotation.x = (R() - .5) * .6; m.castShadow = true; g.add(m); const tip = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), std('#FFF2E0')); tip.position.copy(m.position); tip.position.y += .25; g.add(tip); } }
  else if (k === 1) { const m = new THREE.Mesh(new THREE.SphereGeometry(.3, 18, 12, 0, 6.29, 0, 1.7), std(col, { roughness: .9, flatShading: true })); m.scale.y = .7; m.castShadow = true; g.add(m); }
  else { for (let j = 0; j < 3; j++) { const m = new THREE.Mesh(new THREE.CircleGeometry(.32, 16, 0, Math.PI), std(col, { side: THREE.DoubleSide, roughness: .8 })); m.position.set((j - 1) * .12, .02, (j % 2) * .06); m.rotation.y = j * .5; m.scale.set(1, 1.3, 1); m.castShadow = true; g.add(m); } }
  g.position.set(x, 0, z); g.scale.setScalar(s); c.add(g); return g; };
const algaT = canvasTex(64, 512, (x) => { x.clearRect(0, 0, 64, 512); const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#7FC86A'); g.addColorStop(1, '#2E6A3A'); x.fillStyle = g; x.beginPath(); x.moveTo(32, 0); x.bezierCurveTo(60, 120, 8, 260, 40, 380); x.lineTo(40, 512); x.lineTo(24, 512); x.bezierCurveTo(-4, 380, 48, 240, 6, 120); x.closePath(); x.fill(); });
const algas = (c, n, cx, cz, w = 2, h = 2.6, seed = 4) => { const R = rng(seed); const A = []; for (let i = 0; i < n; i++) { const g = new THREE.Group(); const m = cut(algaT, .35, h * (.6 + R() * .6)); m.position.y = m.geometry.parameters.height / 2; g.add(m); g.position.set(cx + (R() - .5) * w, 0, cz + (R() - .5) * w * .6); c.add(g); A.push({ g, ph: R() * 6 }); } return (u, cam) => A.forEach(({ g, ph }) => { pointer(g, cam); g.rotation.z = Math.sin(u * 1.1 + ph) * .12; }); };
const motas = (c, n = 60, col = '#E8FAFF', area = [12, 6, 10]) => { const R = rng(8); const P = []; for (let i = 0; i < n; i++) { const g = glowSprite(col, .05 + R() * .05, .5); c.add(g); P.push([R() * area[0] - area[0] / 2, R() * area[1], -R() * area[2] + 2, R()]); P[i].g = g; } return (u) => P.forEach((p) => p.g.position.set(p[0] + Math.sin(u * .4 + p[3] * 9) * .3, (p[1] + u * .08 * (p[3] - .4)) % area[1] + .2, p[2])); };
const botellaS = (c, x, z, ry = 0) => { const b = botella(); b.rotation.z = Math.PI / 2; b.rotation.y = ry; b.position.set(x, .06, z); c.add(b); return b; };
const cofre = (c, x, z, s = 1) => { const g = new THREE.Group(); g.add(box(.6, .35, .4, std('#7A4A26', { roughness: .8 }), 0, .175, 0)); const tapa = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .6, 16, 1, false, 0, Math.PI), std('#8A5A30')); tapa.rotation.z = Math.PI / 2; tapa.position.y = .35; g.add(tapa); for (const sx of [-.22, .22]) g.add(box(.05, .42, .42, std('#C9A040', { metalness: .7, roughness: .3 }), sx, .22, 0)); const oro = glowSprite('#FFD860', .9, .7); oro.position.set(0, .45, .1); g.add(oro); g.position.set(x, 0, z); g.scale.setScalar(s); g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); c.add(g); return g; };
const pecio = (c, x, z, s = 1) => { const b = barca(false); b.scale.setScalar(s); b.position.set(x, -.1, z); b.rotation.set(.12, .6, .35); b.traverse((m) => { if (m.isMesh) m.material = std('#4A3A30', { roughness: 1 }); }); c.add(b); return b; };
// luz que baja de la superficie (rayos)
const rayos = (c, n = 7, op = .16, col = '#D8FAFF', z = -4) => { const B = []; for (let i = 0; i < n; i++) { const b = beam(1.2 + (i % 3) * .5, 16, col, op); b.position.set(-7 + i * 2.3, 5, z - (i % 3) * 2); b.rotation.set(0, 0, .22 - (i % 2) * .1); b.material.fog = false; c.add(b); B.push(b); } return (u) => B.forEach((b, i) => { b.material.opacity = op * (.7 + .3 * Math.sin(u * .8 + i * 1.7)); }); };
// convierte cualquier escenario en "bajo el agua"
const bajoAgua = (c, o = {}) => { const col = o.col || '#2A8AB0'; c.background = new THREE.Color(col); c.fog = new THREE.FogExp2(col, o.fog ?? .06); c.add(new THREE.HemisphereLight('#BFEFFF', '#1A4A6A', o.hemi ?? .7)); const R = rayos(c, 6, o.ray ?? .12, '#D8FAFF', o.rz ?? -3); const N = motas(c, 50); const C = o.caus === false ? null : causticas(c, o.caus ?? .22); return (u) => { R(u); N(u); if (C) C(u); }; };
// --- el fondo del mar ---
// o: d (0 = poco fondo, 1 = profundo), dusk, basura, ciudad, peces (n), sinCoral
AMBS.submar = (c, o = {}) => { const d = o.d ?? 0; const dusk = !!o.dusk; const colA = dusk ? '#3A6E8E' : '#2E9CC0', colB = '#0A2E4A'; const col = new THREE.Color(colA).lerp(new THREE.Color(colB), d); c.background = col.clone(); c.fog = new THREE.FogExp2(col, .03 + d * .035);
  arena(c, d > .5 ? '#A8987A' : '#D8C496'); const T = [];
  if (d < .7) T.push(causticas(c, (dusk ? .22 : .34) * (1 - d)));
  const R = rng(o.seed || 21); for (let i = 0; i < 16; i++) { const x = (R() - .5) * 18, z = -1.5 - R() * 12; if (Math.abs(x) < 1.6 && z > -3) continue; rocaS(c, x, z, .6 + R() * 1.4); }
  if (!o.sinCoral && d < .6) { for (let i = 0; i < 22; i++) { const x = (R() - .5) * 16, z = -2.2 - R() * 9; if (Math.abs(x) < 1.4 && z > -3.2) continue; coral(c, x, z, .7 + R() * .8, i); } const A1 = algas(c, 6, -4.5, -4, 2.5, 2.6, 4), A2 = algas(c, 5, 4.8, -5, 2.5, 3.0, 6); T.push((u, t, cam) => { A1(u, cam); A2(u, cam); }); }
  if (d < .5) T.push(superficie(c, 7.5, dusk ? '#FFC890' : '#BFF2FF', .8));
  T.push(rayos(c, 7, (dusk ? .2 : .17) * (1 - d * .9), dusk ? '#FFD0A0' : '#D8FAFF'));
  T.push(motas(c, 70, d > .5 ? '#9FD8FF' : '#E8FAFF'));
  if ((o.peces ?? 1) > 0) { const f1 = cardumen(c, 9, [-3, 2.2, -6], 2.4, { seed: 2, s: .25 }); const f2 = cardumen(c, 7, [3.5, 1.6, -7], 2.0, { seed: 5, dir: -1, s: .22 }); T.push((u, t, cam) => { f1(u, cam); f2(u, cam); }); }
  if (o.basura) { const R2 = rng(31); for (let i = 0; i < 26; i++) { const x = (R2() - .5) * 9, z = -.5 - R2() * 7; botellaS(c, x, z, R2() * 6); } }
  if (o.ciudad) { const W = std('#E8E2D2', { roughness: .7 }); const R3 = rng(41); for (let i = 0; i < 9; i++) { const x = -8 + i * 2 + (R3() - .5), z = -7 - R3() * 4; const g = new THREE.Group(); const dm = new THREE.Mesh(new THREE.SphereGeometry(1 + R3() * .5, 24, 16, 0, 6.29, 0, 1.6), W); dm.castShadow = true; g.add(dm); for (let j = 0; j < 3; j++) { const w = lightPanel(.3, .3, '#FFE0A0', 1.6); const a = -.6 + j * .6; w.position.set(Math.sin(a) * 1.0, .5 + (j % 2) * .25, Math.cos(a) * 1.0 + .02); w.rotation.y = a; g.add(w); } g.position.set(x, 0, z); c.add(g); } }
  c.add(new THREE.HemisphereLight(dusk ? '#FFD8B8' : '#BFEFFF', '#2A4A5A', 1.1 - d * .7)); const sl = sunLight(dusk ? '#FFC890' : '#D8F6FF', (dusk ? 1.6 : 2.0) * (1 - d * .7), [2, 14, 4], 14, 40); c.add(sl);
  c.userData.tick = (u, t, cam) => T.forEach((f) => f(u, t, cam)); };
// el abismo: casi negro, peces que brillan
AMBS.abismo = (c, o = {}) => { c.background = new THREE.Color('#020A16'); c.fog = new THREE.FogExp2('#03101E', .09); arena(c, '#3A4048'); const R = rng(7); for (let i = 0; i < 12; i++) rocaS(c, (R() - .5) * 14, -1.5 - R() * 9, .6 + R() * 1.4, '#3A3E46');
  const G = []; const cols = ['#5AF2FF', '#FF5AD8', '#9AFF7A', '#7AA8FF']; for (let i = 0; i < (o.n ?? 26); i++) { const g = glowSprite(cols[i % 4], .25 + R() * .3, .9); c.add(g); G.push({ g, x: (R() - .5) * 12, y: .5 + R() * 3.5, z: -1 - R() * 9, ph: R() * 6 }); }
  const N = motas(c, 50, '#5A7A9A'); c.add(new THREE.HemisphereLight('#3A5A8A', '#000', .25));
  c.userData.tick = (u) => { N(u); G.forEach((p) => { p.g.position.set(p.x + Math.sin(u * .5 + p.ph) * .6, p.y + Math.sin(u * .9 + p.ph) * .3, p.z); p.g.material.opacity = (o.on ?? 1) * (.5 + .5 * Math.sin(u * 2 + p.ph)); }); }; };
// casa submarina con un ventanal enorme al fondo
AMBS.casaSub = (c, o = {}) => { c.background = new THREE.Color('#06223A'); c.fog = new THREE.FogExp2('#0A2E4A', .025); const noche = !!o.noche;
  const fl = woodFloor(10, 8); fl.position.z = 1; c.add(fl); const W = std('#E8DCC8', { roughness: .9 });
  c.add(box(1.6, 3.2, .2, W, -4.2, 1.6, -2.4)); c.add(box(1.6, 3.2, .2, W, 4.2, 1.6, -2.4)); c.add(box(10, .6, .2, W, 0, .3, -2.4)); c.add(box(10, .5, .2, W, 0, 2.95, -2.4));
  for (const s of [-1, 1]) c.add(box(.2, 3.2, 8, W, s * 5, 1.6, 1.5));
  const fr = std('#3A4A5A', { metalness: .5, roughness: .4 }); c.add(box(6.9, .1, .14, fr, 0, .62, -2.38)); c.add(box(6.9, .1, .14, fr, 0, 2.68, -2.38)); for (const x of [-3.4, -1.15, 1.15, 3.4]) c.add(box(.1, 2.1, .14, fr, x, 1.65, -2.38));
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 2.05), new THREE.MeshStandardMaterial({ color: '#A8E0F0', transparent: true, opacity: .12, roughness: .05, metalness: .3 })); gl.position.set(0, 1.65, -2.42); c.add(gl);
  // el mar detrás del cristal
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), new THREE.MeshBasicMaterial({ map: canvasTex(64, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, noche ? '#0E3A5A' : '#5AC8E0'); g.addColorStop(1, noche ? '#020C18' : '#0E4A6A'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); }), fog: false })); sea.position.set(0, 3, -14); c.add(sea);
  const fondo = arena(c, '#A8987A', 30); fondo.position.set(0, -.4, -14); for (let i = 0; i < 8; i++) coral(c, -6 + i * 1.7, -5 - (i % 3) * 1.5, 1.2, i);
  const A = algas(c, 5, -2.5, -5, 3, 3); const A2 = algas(c, 4, 3, -6, 3, 3.4, 9); const N = motas(c, 30, noche ? '#7AA8D8' : '#E8FAFF', [10, 4, 6]);
  // muebles: mesa, lámpara, sofá
  c.add(box(1.4, .06, .8, std('#C8A27A'), 1.4, .75, .2)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) c.add(box(.05, .75, .05, std('#6A4A34'), 1.4 + a * .62, .37, .2 + b * .33));
  const lamp = new THREE.PointLight('#FFD8A0', noche ? 9 : 4, 9, 1.5); lamp.position.set(0, 2.6, .8); lamp.castShadow = true; c.add(lamp); const bulb = glowSprite('#FFE2A8', .6, .8); bulb.position.set(0, 2.85, .8); c.add(bulb); c.add(box(.01, .3, .01, '#111', 0, 3.0, .8, false));
  c.add(new THREE.HemisphereLight(noche ? '#6A8AB8' : '#BFE6FF', '#3A2A24', noche ? .35 : .7)); const out = new THREE.PointLight('#5AC8FF', noche ? 2 : 5, 12, 1.4); out.position.set(0, 2, -4); c.add(out);
  c.userData.tick = (u, t, cam) => { A(u, cam); A2(u, cam); N(u); }; };
// piscina (para el récord)
AMBS.piscina = (c) => { c.background = new THREE.Color('#1E7AA8'); c.fog = new THREE.FogExp2('#2A8AB8', .07); const f = tileFloor(16, 16, '#8AD0E8', '#6ABAD8', 16); c.add(f); const wt = std('#7AC8E0', { roughness: .4 }); c.add(box(16, 3.2, .2, wt, 0, 1.6, -3.2)); for (let i = -3; i <= 3; i++) c.add(box(.25, .02, 14, std('#2A4A8A'), i * 2, .012, -1)); const S = superficie(c, 3.0, '#E8FFFF', .9); const C = causticas(c, .35); const N = motas(c, 30); const fl = []; for (let i = -2; i <= 2; i++) for (let j = 0; j < 14; j++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), std(j % 2 ? '#E8463A' : '#F4F0E4')); b.position.set(i * 2 + 1, 2.95, -7 + j); c.add(b); }
  c.add(new THREE.HemisphereLight('#E8FAFF', '#2A6A8A', 1.1)); c.add(sunLight('#F4FFFF', 1.6, [0, 10, 3], 10, 30)); c.userData.tick = (u) => { S(u); C(u); N(u); }; };
// bañera
const banera = (c, x = 0, z = -.6, agua = true) => { const g = new THREE.Group(); const W = std('#F4F6F8', { roughness: .25 }); g.add(box(1.9, .55, .9, W, 0, .275, 0)); if (agua) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.75, .75), new THREE.MeshStandardMaterial({ color: '#7FD4E8', transparent: true, opacity: .75, roughness: .05, metalness: .2 })); w.rotation.x = -Math.PI / 2; w.position.y = .56; g.add(w); g.agua = w; } const gr = box(.06, .3, .06, std('#B8BCC4', { metalness: .8 }), -.85, .7, -.3); g.add(gr); g.position.set(x, 0, z); g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); c.add(g); return g; };
// panel de datos (canvas) con título y filas
const panelT = (title, rows, o = {}) => canvasTex(900, 560, (x) => { x.fillStyle = o.bg || '#FBF7EC'; x.beginPath(); x.roundRect(0, 0, 900, 560, 34); x.fill(); x.fillStyle = o.fg || '#2A2A34'; x.textAlign = 'center'; x.font = '900 58px Inter'; x.fillText(title, 450, 84); x.font = '800 46px Inter'; rows.forEach((r, i) => { const y = 170 + i * (360 / Math.max(rows.length, 1)); if (Array.isArray(r)) { x.textAlign = 'left'; x.fillStyle = r[2] || '#2A2A34'; x.fillText(r[0], 70, y); x.textAlign = 'right'; x.fillText(r[1], 830, y); } else { x.textAlign = 'center'; x.fillText(r, 450, y); } }); });
const panelD = (c, title, rows, w, pos, o) => { const m = cut(panelT(title, rows, { bg: '#E6E0D0', ...o }), w, w * 560 / 900, { blend: true, fog: false }); m.material.toneMapped = false; m.material.color.set('#D0D0D0'); m.position.set(...pos); m.renderOrder = 5; c.add(m); return m; };
// ratón recortado
const ratonT = canvasTex(256, 180, (x) => { x.clearRect(0, 0, 256, 180); x.lineWidth = 7; x.strokeStyle = '#1E2230'; x.fillStyle = '#E8E2D8'; x.beginPath(); x.ellipse(120, 110, 80, 50, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(190, 90, 36, 30, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#F2A0B0'; for (const [a, b] of [[176, 54], [206, 56]]) { x.beginPath(); x.arc(a, b, 16, 0, 7); x.fill(); x.stroke(); } x.fillStyle = '#1E2230'; x.beginPath(); x.arc(208, 86, 6, 0, 7); x.fill(); x.beginPath(); x.arc(226, 96, 6, 0, 7); x.fill(); x.strokeStyle = '#B8A8A0'; x.beginPath(); x.moveTo(42, 120); x.bezierCurveTo(10, 140, 10, 90, 0, 80); x.stroke(); });
const raton = (c, pos, s = .35) => { const m = cut(ratonT, s, s * 180 / 256); m.position.set(...pos); m.renderOrder = 3; c.add(m); return m; };
// pecera / vaso de laboratorio con líquido
const vaso = (c, pos, w = .8, h = 1.0, col = '#F4E8A8') => { const g = new THREE.Group(); const gl = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, h, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#E8F8FF', transparent: true, opacity: .25, roughness: .05, side: THREE.DoubleSide })); gl.position.y = h / 2; g.add(gl); const liq = new THREE.Mesh(new THREE.CylinderGeometry(w / 2 - .02, w / 2 - .02, h * .8, 32), new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: .45, roughness: .1 })); liq.position.y = h * .4; g.add(liq); g.position.set(...pos); c.add(g); return g; };
// robot submarino
const robot = (c) => { const g = new THREE.Group(); g.add(box(.6, .35, .45, std('#F2C14E', { roughness: .4 }), 0, 0, 0)); for (const sx of [-.34, .34]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .2, 12), std('#2A2A34')); p.rotation.z = Math.PI / 2; p.position.x = sx; g.add(p); } const l = glowSprite('#FFF8D0', .5, .9); l.position.set(0, 0, .26); g.add(l); const pl = new THREE.PointLight('#FFF0C0', 4, 4, 1.6); pl.position.set(0, 0, .5); g.add(pl); g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); c.add(g); return g; };
const cubo = (c) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.16, .12, .26, 16, 1, true), std('#E8463A', { side: THREE.DoubleSide })); c.add(m); return m; };
// mapa del fondo del mar: una cuarta parte iluminada
const mapaT = (k = 1) => canvasTex(1024, 560, (x) => { x.fillStyle = '#0E2A4A'; x.fillRect(0, 0, 1024, 560); const R = rng(17); for (let i = 0; i < 900; i++) { const px = R() * 1024, py = R() * 560; const on = (px / 1024 + (py / 560) * .2) < .3 * k; x.fillStyle = on ? `rgba(90,220,255,${.4 + R() * .5})` : 'rgba(60,90,130,.35)'; x.fillRect(px, py, 14, 14); } x.fillStyle = '#D8C496'; for (const [a, b, rx, ry] of [[170, 160, 90, 70], [250, 360, 50, 110], [520, 150, 110, 60], [560, 330, 70, 110], [820, 180, 130, 80], [860, 420, 70, 40]]) { x.beginPath(); x.ellipse(a, b, rx, ry, .3, 0, 7); x.fill(); } x.strokeStyle = '#F2C14E'; x.lineWidth = 6; x.strokeRect(6, 6, 1012, 548); });
// atardecer/agua: tinte para looks
const DUSK = { exposure: 1.04, bloom: .7, bloomT: .78, vig: .6 };

// ===================== ESCENAS 0–15: la bañera, las branquias, la tele, la promesa =====================
const CG = (x = 0, z = 0, dd = 4.4, ty = 1.2) => [[x, ty + .25, z + dd], [x, ty, z], [x, ty + .2, z + dd - .4], [x, ty, z]];
const LG = (x = 0, z = 0, dd = 4.4, ty = 1.2) => [x, ty + .27 * dd - .3, z + .1];
const BANO = { amb: 'bano', look: { exposure: 1.02, bloom: .3, vig: .5 } };
const SUB = (d = 0, o = {}) => ({ amb: 'submar', ambo: { d, ...o }, look: d > .5 ? UWD : UW, fov: 34 });
const bajo = (o) => (c) => { const T = bajoAgua(c, o); return (u) => T(u); };
const acost = (y = .5) => (k, u) => { k.pose({ armL: [20, 10], armR: [20, 10] }); deitar(k); k.root.position.y = y; };
// 0. Lunes. Siete de la mañana. Te metes en la bañera, medio dormido.
E(0, (d, a) => { const ts = R0(a, 'siete'), tm = R0(a, 'metes'); return { ...BANO, A: [YO({ x: -.3, z: .1, eyes: [[0, 'shut'], [tm, 'flat']], ...camina(-.6, .9, .1, -.1, tm, d), pose: (k, u) => (u > tm ? k.walk(u * 1.1, .7) : k.pose({ armL: [150, 150], armR: [12, 8], head: -8 })) })], cam: CG(.5, -.3, 5.6, 1.05),
  L: [[['LUNES'], .05, 'w', [-.6, 2.25, -.2], .9], [['7:00 ⏰'], ts - .1, 'y', [-.6, 2.25, -.2], .9], [['MEDIO DORMIDO 😴'], tm + .2, 'b', [.2, 2.3, -.2], 1.5, 1]], x: (c) => { banera(c, 1.6, -.55); return () => {}; } }; });
// 1. Y te resbalas.
E(1, (d, a) => ({ ...BANO, A: [YO({ x: 2.3, z: -.45, eyes: [[0, 'wide']], move: (u) => [2.3, .35 * smooth(.1, .8, u), -.45], pose: (k, u) => { k.pose({ armL: [150, 20], armR: [150, 20], legL: [40, 0] }); k.root.rotation.z = smooth(.1, .8, u) * 1.45; } })], cam: [[.9, 1.5, 3.6], [1.5, .7, -.5], [1.0, 1.4, 3.2], [1.5, .6, -.5]], shake: (u) => (u > .8 && u < 1.2 ? .03 : 0),
  L: [[['¡PLAF! 💦'], .7, 'r', [1.4, 1.7, -.3], 1.2, 1]], x: (c) => { banera(c, 1.6, -.55); const B = brillos(c, 10, '#BFEFFF'); return (u) => B(u * 3, [1.5, .9, -.4], u > .7 && u < 1.6 ? 1 : 0); } }));
// 2. Te hundes. Tragas agua. Mucha agua.
E(2, (d, a) => { const tt = R0(a, 'tragas'), tm = R0(a, 'mucha'); return { ...BANO, look: UW, A: [YO({ x: 0, z: -.4, eyes: [[0, 'shut'], [tt, 'wide']], move: (u) => [0, .25 - smooth(0, 1.2, u) * .25 + Math.sin(u * 2) * .02, -.4], pose: (k, u) => { k.pose({ armL: [110 + Math.sin(u * 6) * 20, 40], armR: [110 - Math.sin(u * 6) * 20, 40] }); hideLegs(k); } })], cam: [[0, 1.75, 2.0], [0, 1.5, -.4], [0, 1.7, 1.7], [0, 1.45, -.4]],
  L: [[['TE HUNDES'], .05, 'w', [0, 2.15, -.2], 1.1], [['TRAGAS AGUA'], tt - .1, 'b', [0, 2.15, -.2], 1.2], [['MUCHA AGUA 😵'], tm - .1, 'r', [0, 2.15, -.2], 1.3, 1]],
  x: (c, A) => { const T = bajoAgua(c, { col: '#3AA8C8', fog: .14, caus: .3 }); const B = burbujas(c, 14, .08); return (u, cam) => { T(u); B(u, boca(A[0]), cam, 1, 1.2, 1.4); }; } }; });
// 3. Y no pasa nada. Respiras. Debajo del agua. Como si nada.
E(3, (d, a) => { const tr = R0(a, 'respiras'), td = R0(a, 'debajo'), tc = R0(a, 'como'); return { ...BANO, look: UW, A: [YO({ x: 0, z: -.4, eyes: [[0, 'wide'], [tc, 'happy']], move: (u) => [0, Math.sin(u * 1.4) * .04, -.4], pose: (k, u) => { flotaA(k, u); hideLegs(k); if (u < tr) k.br(0); } })], cam: [[.3, 1.7, 2.1], [0, 1.45, -.4], [.1, 1.68, 1.8], [0, 1.45, -.4]],
  L: [[['…Y NO PASA NADA'], .05, 'w', [0, 2.15, -.2], 1.3], [['RESPIRAS 😮'], tr - .1, 'y', [0, 2.15, -.2], 1.1], [['DEBAJO DEL AGUA'], td - .1, 'b', [0, 2.15, -.2], 1.3], [['COMO SI NADA 😎'], tc - .1, 'p', [0, 2.15, -.2], 1.3, 1]],
  x: (c, A) => { const T = bajoAgua(c, { col: '#3AA8C8', fog: .14, caus: .3 }); const B = burbujas(c, 8, .07); return (u, cam) => { T(u); B(u, boca(A[0]), cam, u > tr ? 1 : 0, .7, 1.4); }; } }; });
// 4. Sacas la cabeza. Te miras al espejo.
E(4, (d, a) => { const te = R0(a, 'miras'); return { ...BANO, A: [YO({ x: 0, z: -.35, eyes: [[0, 'shut'], [te, 'look']], move: (u) => [lerp(1.5, 0, smooth(te - .6, te + .2, u)), 0, -.35], pose: (k, u) => (u > te - .6 && u < te + .2 ? k.walk(u) : k.pose({ armL: [30, 60], armR: [30, 60] })) })], cam: [[1.4, 1.5, 3.6], [.8, 1.2, -.6], [.5, 1.45, 3.0], [0, 1.2, -.6]],
  L: [[['AL ESPEJO 🪞'], te, 'w', [0, 2.3, -.3], 1.3, 1]], x: (c) => { banera(c, 1.6, -.55); const G = []; for (let i = 0; i < 6; i++) { const g = glowSprite('#BFEFFF', .12, .8); c.add(g); G.push(g); } return (u) => G.forEach((g, i) => { g.position.set(1.4 + (i % 3) * .08, 1.4 - ((u * 1.5 + i * .3) % 1.4), -.3); }); } }; });
// 5. Y detrás de las orejas tienes unas rajitas nuevas. Se abren. Se cierran. Se abren. Branquias.
E(5, (d, a) => { const t1 = R0(a, 'abren'), t2 = R0(a, 'cierran'), t3 = R0(a, 'abren', t2), tb = R0(a, 'branquias'); return { ...BANO, look: { exposure: 1.02, bloom: .35, vig: .62 }, A: [YO({ x: 0, z: -.35, eyes: [[0, 'look'], [t1, 'wide'], [tb, 'wide']], pose: (k, u) => { k.pose({ armL: [12, 8], armR: [12, 8], head: Math.sin(u * .8) * 4 }); const v = u < t1 ? 0 : u < t2 ? smooth(t1, t1 + .3, u) : u < t3 ? 1 - smooth(t2, t2 + .3, u) : smooth(t3, t3 + .3, u) * (.6 + .4 * Math.sin(u * 4)); branq(k)(v); k.br.on = 1; } })], cam: [[.55, 1.72, 1.2], [0, 1.62, -.35], [.42, 1.7, 1.0], [0, 1.62, -.35]], f: [[0, 1.2]], range: .8,
  L: [[['UNAS RAJITAS NUEVAS'], .1, 'w', [.25, 2.12, -.2], 1.3], [['SE ABREN'], t1 - .1, 'y', [.25, 2.12, -.2], .8], [['SE CIERRAN'], t2 - .1, 'b', [.25, 2.12, -.2], .9], [['SE ABREN'], t3 - .1, 'y', [.25, 2.12, -.2], .8], [['BRANQUIAS 🐟'], tb - .1, 'r', [.25, 2.12, -.2], 1.1, 1]] }; });
// 6. Tu madre golpea la puerta. "¡Llevas cuarenta minutos en la bañera!"
E(6, (d, a) => { const tl = R0(a, 'llevas'); return { ...BANO, A: [MADRE({ x: -1.6, z: .4, eyes: [[0, 'flat']], pose: (k, u) => k.pose({ armL: [12, 8], armR: u < tl ? [100, 60 + Math.abs(Math.sin(u * 12)) * 30] : [60 + Math.sin(u * 8) * 10, 80] }) })], cam: CG(-1.3, 0, 3.6, 1.25),
  L: [[['TOC TOC TOC 🚪'], .1, 'w', [-1.6, 2.25, .5], 1.4, tl - .2]], H: [[['¡LLEVAS 40 MINUTOS', 'EN LA BAÑERA!'], tl - .1, [-.5, 1.95, .5], 1.5, 1e9, 54]], x: (c) => { c.add(box(1.0, 2.2, .08, std('#C8A27A'), -2.4, 1.1, .2)); return () => {}; } }; });
// 7. Ya. Es que ahora puedo.
E(7, (d, a) => { const te = R0(a, 'es'); return { ...BANO, A: [YO({ x: 2.4, z: -.55, eyes: [[0, 'smug']], pose: acost(.3) })], cam: [[.6, 1.45, 2.6], [1.5, .6, -.5], [.8, 1.4, 2.3], [1.5, .6, -.5]],
  H: [[['YA.'], .05, [1.3, 1.45, -.3], .7, te - .1, 70], [['ES QUE AHORA PUEDO 😎'], te, [1.3, 1.45, -.3], 1.5, 1e9, 56]], x: (c) => { const b = banera(c, 1.6, -.55); b.agua.material.opacity = .92; const B = burbujas(c, 10, .07); return (u, cam) => B(u, [1.25, .5, -.5], cam, 1, .9, .7); } }; });
// 8. Pones la tele. Y no eres el único. Esta noche, a todos los humanos del planeta les han salido branquias.
E(8, (d, a) => { const tn = R0(a, 'no'), te = R0(a, 'esta'); return { amb: 'sala', look: { exposure: 1.0, bloom: .35, vig: .55 }, A: [YO({ x: -1.1, z: .6, eyes: [[0, 'look'], [te + .6, 'wide']], pose: (k, u) => { branq(k)(.6 + .4 * Math.sin(u * 3)); k.pose({ armL: [12, 8], armR: u < tn ? [60, 40] : [12, 8] }); } })], cam: [[-1.9, 1.55, 3.6], [.2, 1.3, -1.2], [-1.6, 1.5, 3.2], [.3, 1.3, -1.2]], f: [[0, 3.6]], range: 6,
  L: [[['NO ERES EL ÚNICO'], tn - .1, 'y', [-1.1, 2.3, .6], 1.6, 1]], x: (c) => { const s1 = screen(c, ['ÚLTIMA HORA'], 2.2, .5, { bg: '#C9361F', fg: '#fff', size: 90, w: 1024, h: 230 }); s1.position.set(.6, 2.3, -1.5); const s2 = screen(c, ['A TODOS LOS HUMANOS', 'LES HAN SALIDO BRANQUIAS'], 2.2, 1.0, { bg: '#1E2A44', fg: '#F2C14E', size: 66, w: 1024, h: 460 }); s2.position.set(.6, 1.55, -1.5); c.add(box(2.4, 1.85, .06, std('#141418'), .6, 1.9, -1.55)); const l = new THREE.PointLight('#8AB8FF', 3, 5, 1.6); l.position.set(.6, 1.6, -.6); c.add(l); return (u) => { s2.visible = u > te; }; } }; });
// 9. A todos. A tu vecino.
E(9, (d, a) => { const tv = R0(a, 'vecino'); return { amb: 'ruaV', look: { exposure: 1.02, bloom: .3, vig: .5 }, A: [VECINO({ x: 0, z: 0, eyes: [[0, 'flat'], [tv, 'wide']], pose: (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 4)); k.pose({ armL: [12, 8], armR: [120, 150], head: -6 }); } })], cam: CG(0, 0, 3.2, 1.3),
  L: [[['A TODOS'], .05, 'w', LG(0, 0, 3.2, 1.3), 1.0], [['A TU VECINO 👴'], tv - .15, 'y', LG(0, 0, 3.2, 1.3), 1.4, 1]] }; });
// 10. A tu profe de mates.
E(10, (d, a) => ({ ...AULA(), look: { exposure: 1.02, bloom: .3, vig: .5 }, A: [PROF({ x: .3, z: -1.6, eyes: [[0, 'wide']], pose: (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 4)); k.pose({ armL: [12, 8], armR: [95, 20] }); } })], cam: CG(.2, -1.6, 3.4, 1.35),
  L: [[['A TU PROFE DE MATES 📐'], .05, 'b', [.3, 2.3, -1.4], 1.8, 1]], x: (c) => { pizarra(c, ['2 + 2 = 🐟']); return () => {}; } }));
// 11. A tu abuela.
E(11, (d, a) => ({ amb: 'sala', look: { exposure: 1.02, bloom: .35, vig: .5 }, A: [ABUE({ x: 0, z: 0, eyes: [[0, 'happy']], pose: (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 4)); k.pose({ armL: [12, 8], armR: [140 + Math.sin(u * 9) * 15, 20] }); } })], cam: CG(0, 0, 3.0, 1.25),
  L: [[['A TU ABUELA 👵'], .05, 'p', LG(0, 0, 3.0, 1.25), 1.4, 1]] }));
// 12. Ocho mil millones de personas, mirando el mar con otros ojos.
E(12, (d, a) => { const tm = R0(a, 'mirando'); return { amb: 'playa', look: { exposure: 1.02, bloom: .35, vig: .5 }, A: [...[0, 1, 2, 3, 4, 5, 6].map((i) => EXTRA(i, { x: -3 + i, z: 1 - (i % 2) * .6, eyes: [[0, 'look'], [tm + i * .1, 'wide']], pose: (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 3 + i)); k.pose({ armL: [12, 8], armR: i % 3 ? [12, 8] : [150, 20] }); } }))],
  cam: [[0, 1.8, 8.5], [0, 1.2, 0], [0, 1.6, 7.2], [0, 1.2, 0]], L: [[['8.000.000.000 DE PERSONAS 🌍'], .1, 'y', [0, 2.6, 1], 2.6], [['MIRANDO EL MAR CON OTROS OJOS 👀'], tm, 'b', [0, 2.6, 1], 2.8, 1]] }; });
// 13. En los próximos minutos vas a descubrir…
E(13, (d, a) => { const t1 = R0(a, 'por'), t2 = R0(a, 'que', R0(a, 'parece')), t3 = R0(a, 'quien'); return { ...SUB(0), A: [UA(YO, 0, .8, 0, { eyes: [[0, 'look']] })], cam: [[-.8, 2.3, 4.6], [0, 2.0, 0], [.6, 2.2, 4.0], [0, 2.0, 0]],
  L: [[['¿POR QUÉ ES TAN DIFÍCIL?'], t1, 'y', [0, 3.05, 0], 2.2], [['¿QUÉ PASA A 1.000 METROS?'], t2, 'b', [0, 3.05, 0], 2.3], [['¿QUIÉN VIVÍA AHÍ ABAJO?'], t3, 'p', [0, 3.05, 0], 2.2, 1]] }; });
// 14. Y al final… vas a descubrir quién está mirando a quién.
E(14, (d, a) => { const tq = R0(a, 'quien'); return { amb: 'casaSub', ambo: { noche: true }, look: UWD, A: [YO({ x: 0, z: .4, eyes: [[0, 'look'], [tq, 'wide']], pose: (k) => k.pose() })], cam: [[0, 1.5, 4.6], [0, 1.5, -2], [0, 1.45, 4.0], [0, 1.5, -2]],
  L: [[['¿QUIÉN MIRA A QUIÉN? 👀'], tq - .2, 'y', [0, 2.5, .3], 2.0, 1]], x: (c) => { const p = pez(c, 0, .9); return (u, cam) => pezAt(p, [lerp(2.5, .9, smooth(0, 2.5, u)), 1.8 + Math.sin(u * 2) * .05, -2.6], -1, cam, Math.sin(u * 6) * .05); } }; });
// 15. Si te gustan estas historias, suscríbete. Es gratis… Vamos allá.
E(15, (d, a) => { const tz = R0(a, 'suscribete'), tv = R0(a, 'vamos'); return { ...SUB(0), A: [UA(YO, 0, .9, 0, { eyes: [[0, 'happy']], pose: (k, u) => { flotaA(k, u); if (u > tz && u < tv) k.pose({ armL: [55, 35], armR: [150 + Math.sin(u * 9) * 18, 20], bob: Math.sin(u * 1.6) * .05 }); } })], cam: [[0, 2.3, 4.6], [0, 2.0, 0], [0, 2.25, 4.1], [0, 2.0, 0]],
  L: [[['¡VAMOS ALLÁ! 🤿'], tv, 'y', [0, 3.05, 0], 1.6, 1]], x: (c) => { const sb = suscribe(1.2); c.add(sb); sb.position.set(0, 3.0, 0); return (u, cam) => pop(sb, u, tz - .1, tv - .1, cam); } }; });

// ===================== ESCENAS 16–43: el primer baño, el líquido, el frío =====================
const CU = (x = 0, y = 1.0, dd = 4.2, z = 0) => [[x, y + 1.45, z + dd], [x, y + 1.15, z], [x, y + 1.38, z + dd - .4], [x, y + 1.15, z]];
const LU = (x = 0, y = 1.0, z = 0) => [x, y + 2.25, z];
const CLA = (i, x, y, z, o = {}) => UA((oo) => EXTRA(i, oo), x, y, z, { eyes: [[0, 'happy']], ...o });
const LAB = { amb: 'lab', look: { exposure: 1.02, bloom: .3, vig: .55 }, fov: 32 };
const tumbadoA = (y = .18) => (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 10)); k.pose({ armL: [60, 20], armR: [60, 20], bob: Math.sin(u * 9) * .01 }); deitar(k); };
// 16. Capítulo uno. El primer baño.
CAP(16, 'UNO', 'EL PRIMER BAÑO 🏖', 'playa');
// 17. Tu clase entera decide ir a la playa. Sin bombonas. Sin tubo. Sin nada.
E(17, (d, a) => { const tb = R0(a, 'bombonas'), tt = R0(a, 'tubo'), tn = R0(a, 'nada'); return { amb: 'playa', A: [YO({ x: -.5, z: .3, eyes: [[0, 'happy']], pose: (k, u) => { branq(k)(.6); k.pose({ armL: [12, 8], armR: u > tn ? [150 + Math.sin(u * 9) * 15, 20] : [12, 8] }); } }), CRUSH({ x: .5, z: .3, eyes: [[0, 'happy']], pose: (k) => { branq(k)(.6); k.pose(); } }), ...[0, 1, 2, 3].map((i) => EXTRA(i + 1, { x: -2.6 + i * 1.7 + (i > 1 ? 1.6 : 0), z: -.6, eyes: [[0, 'happy']], pose: (k, u) => { branq(k)(.6); k.pose({ armL: [12, 8], armR: [i % 2 ? 150 + Math.sin(u * 8 + i) * 15 : 12, i % 2 ? 20 : 8] }); } }))], cam: [[0, 1.6, 6.2], [0, 1.15, -.2], [0, 1.5, 5.6], [0, 1.15, -.2]],
  L: [[['TODA LA CLASE A LA PLAYA 🏖'], .05, 'y', [0, 2.45, .3], 2.4], [['SIN BOMBONAS ❌'], tb - .1, 'r', [0, 2.45, .3], 1.6], [['SIN TUBO ❌'], tt - .1, 'r', [0, 2.45, .3], 1.3], [['SIN NADA ❌'], tn - .1, 'r', [0, 2.45, .3], 1.3, 1]] }; });
// 18. Te metes. Bajas.
E(18, (d, a) => { const tb = R0(a, 'bajas'); return { ...SUB(0), A: [UA(YO, 0, 1, 0, { eyes: [[0, 'shut'], [tb, 'wide']], move: (u) => [0, lerp(3.6, 1.0, smooth(0, d, u)), 0] })], cam: [[0, 3.6, 4.2], [0, 3.2, 0], [0, 2.2, 3.8], [0, 1.9, 0]],
  L: [[['TE METES'], .05, 'w', [-1.1, 3.4, 0], 1.0], [['BAJAS ⬇'], tb - .1, 'y', [1.1, 2.6, 0], .9, 1]], x: (c, A) => { const B = burbujas(c, 12, .09); return (u, cam) => B(u, boca(A[0]), cam, 1, 1.4, 1.8); } }; });
// 19. Y al principio es precioso. La luz entra a rayos. Hay peces de colores. Y ni una sola notificación del móvil.
E(19, (d, a) => { const tl = R0(a, 'luz'), tp = R0(a, 'peces'), tn = R0(a, 'notificacion'); return { ...SUB(0), A: [UA(YO, 0, .9, 0, { eyes: [[0, 'happy']] })], cam: [[-1.2, 2.1, 4.4], [0, 2.0, -1], [1.0, 2.0, 4.0], [0, 2.0, -1]],
  L: [[['PRECIOSO ✨'], .05, 'y', LU(0, .9), 1.2], [['LUZ A RAYOS ☀️'], tl - .1, 'w', LU(0, .9), 1.5], [['PECES DE COLORES 🐠'], tp - .1, 'b', LU(0, .9), 1.9], [['0 NOTIFICACIONES 📵'], tn - .1, 'p', LU(0, .9), 1.9, 1]], x: (c) => { const F = cruzan(c, 12, 1.9, -1.2, -5, 5, tp - 1, d + .5, { w: 2.4, h: 1.2 }); return (u, cam) => F(u, cam); } }; });
// 20. Pero a los dos minutos… te cansas. Muchísimo. Como si estuvieras subiendo escaleras sin parar.
E(20, (d, a) => { const tc = R0(a, 'cansas'), tm = R0(a, 'muchisimo'), te = R0(a, 'escaleras'); return { ...SUB(0), A: [UA(YO, 0, .7, 0, { eyes: [[0, 'look'], [tc, 'flat']], pose: (k, u) => (u > tc ? jadea(k, u) : flotaA(k, u)), move: (u) => [0, .7 - smooth(tc, d, u) * .3 + Math.sin(u * 5) * .02, 0] })], cam: CU(0, .6, 3.6),
  L: [[['A LOS 2 MINUTOS… ⏱'], .05, 'w', LU(0, .6), 1.7], [['TE CANSAS 😮‍💨'], tc - .1, 'y', LU(0, .6), 1.4], [['MUCHÍSIMO'], tm - .1, 'r', LU(0, .6), 1.2], [['COMO SUBIR ESCALERAS 🪜'], te - .2, 'b', LU(0, .6), 2.0, 1]], x: (c, A) => { const B = burbujas(c, 12, .08); return (u, cam) => B(u, boca(A[0]), cam, u > tc ? 1 : .3, 1.6, 1.4); } }; });
// 21. Y eso tiene una explicación. El agua tiene muy poco oxígeno. Un litro de agua lleva unas treinta veces menos oxígeno que un litro de aire. Treinta veces.
E(21, (d, a) => { const to = R0(a, 'agua'), tl = R0(a, 'litro'), tt = R0(a, 'treinta', tl + 3); return { ...SUB(0, { peces: 0 }), A: [UA(YO, -1.5, .5, 0, { eyes: [[0, 'look'], [tl, 'wide']] })], cam: [[-.3, 1.9, 4.6], [-.3, 1.7, 0], [-.2, 1.85, 4.2], [-.2, 1.7, 0]],
  L: [[['EL AGUA TIENE POCO OXÍGENO'], to - .1, 'w', [-.3, 2.95, 0], 2.4, tl - .2], [['30 VECES MENOS 😱'], tt - .1, 'r', [-.3, 2.95, 0], 1.7, 1]], x: (c) => { const g = barras(c, [['1 L DE AIRE', 1, '#5AC8F0'], ['1 L DE AGUA', 1 / 30, '#E8667F']], 1.9, [.55, 1.65, .2], { title: 'OXÍGENO', bg: '#E6E0D0' }); g.material.toneMapped = false; g.material.color.set('#D0D0D0'); return (u, cam) => pop(g, u, tl - .1, 1e9, cam); } }; });
// 22. Así que… tienes que mover muchísima más agua por las branquias. Y el agua pesa unas ochocientas veces más que el aire.
E(22, (d, a) => { const tm = R0(a, 'mover'), tp = R0(a, 'pesa'); return { ...SUB(0), A: [UA(YO, -1.2, .6, 0, { eyes: [[0, 'look'], [tp, 'wide']], pose: (k, u) => { flotaA(k, u); k.br(.5 + .5 * Math.sin(u * 12)); } })], cam: [[-.4, 1.9, 4.4], [-.4, 1.7, 0], [-.3, 1.85, 4.0], [-.3, 1.7, 0]],
  L: [[['MUCHA MÁS AGUA 🌊'], tm - .1, 'b', [-1.2, 2.85, 0], 1.7, tp - .2]], x: (c, A) => { const p = panelD(c, 'EL AGUA PESA…', ['~800 VECES', 'MÁS QUE EL AIRE'], 1.7, [.7, 1.75, .2]); const B = burbujas(c, 16, .08); return (u, cam) => { pop(p, u, tp - .1, 1e9, cam); const h = new THREE.Vector3(); A[0].head.getWorldPosition(h); B(u, [h.x + .25, h.y - .15, h.z + .05], cam, u > tm ? 1 : 0, 1.8, 1.2); }; } }; });
// 23. Los peces lo resuelven así: no paran nunca. Abren la boca, el agua entra, pasa por las branquias y sale. Todo el día. Toda la vida.
E(23, (d, a) => { const tn = R0(a, 'no'), ta = R0(a, 'abren'), te = R0(a, 'entra'), tp = R0(a, 'pasa'), tt = R0(a, 'todo'), tv = R0(a, 'toda'); return { ...SUB(0, { peces: 0 }), A: [], cam: [[0, 1.6, 3.2], [0, 1.5, 0], [.2, 1.58, 2.8], [0, 1.5, 0]],
  L: [[['NO PARAN NUNCA'], tn - .1, 'y', [0, 2.3, 0], 1.5], [['ABREN LA BOCA'], ta - .1, 'w', [0, 2.3, 0], 1.4], [['ENTRA EL AGUA'], te - .1, 'b', [0, 2.3, 0], 1.4], [['PASA POR LAS BRANQUIAS'], tp - .1, 'b', [0, 2.3, 0], 2.0], [['TODO EL DÍA'], tt - .1, 'p', [0, 2.3, 0], 1.3], [['TODA LA VIDA'], tv - .1, 'r', [0, 2.3, 0], 1.3, 1]],
  x: (c) => { const p = pez(c, 0, 1.5); const g = cut(branqT, .3, .3, { blend: true }); g.renderOrder = 6; c.add(g); const B = burbujas(c, 18, .07); const F = cardumen(c, 8, [0, 1.6, -3], 2.5, { s: .25 }); return (u, cam) => { pezAt(p, [0, 1.45 + Math.sin(u * 1.5) * .05, 0], -1, cam, Math.sin(u * 4) * .04); g.position.set(-.1, 1.48, .05); g.scale.y = .6 + .4 * Math.sin(u * 6); pointer(g, cam); B(u, [-.55 + ((u * .3) % .1), 1.4, .1], cam, 1, 1.2, .8); F(u, cam); }; } }; });
// 24. Tú lo intentas. A los diez minutos estás tumbado en la arena, jadeando burbujas.
E(24, (d, a) => { const td = R0(a, 'diez'), tj = R0(a, 'jadeando'); return { ...SUB(0), A: [UA(YO, 0, 0, 0, { eyes: [[0, 'look'], [td, 'flat']], move: (u) => (u < td ? [0, .9 + Math.sin(u * 3) * .05, 0] : [.8, .2, 0]), pose: (k, u) => (u < td ? (k.root.rotation.z = 0, nada(1)(k, u), k.pose({ lean: 0, armL: [150 + Math.sin(u * 9) * 25, 10], armR: [150 - Math.sin(u * 9) * 25, 10], legL: [Math.sin(u * 9) * 20, 10], legR: [-Math.sin(u * 9) * 20, 10] })) : tumbadoA()(k, u)) })], cam: [[0, 1.3, 3.8], [0, .9, 0], [.3, 1.2, 3.3], [0, .7, 0]],
  L: [[['TÚ LO INTENTAS 💪'], .05, 'y', [0, 2.6, 0], 1.6, td - .2], [['10 MINUTOS DESPUÉS…'], td - .1, 'w', [0, 1.9, 0], 1.8], [['JADEANDO BURBUJAS 🫧'], tj - .1, 'b', [0, 1.9, 0], 1.9, 1]], x: (c, A) => { const B = burbujas(c, 16, .09); return (u, cam) => B(u, boca(A[0]), cam, u > td ? 1 : 0, 2.2, 1.3); } }; });
// 25. Y tu crush pasa nadando a tu lado. Te mira. Y sigue nadando.
E(25, (d, a) => { const tm = R0(a, 'mira'), ts = R0(a, 'sigue'); return { ...SUB(0), A: [UA(YO, .6, 0, .3, { eyes: [[0, 'flat'], [tm, 'wide']], move: () => [.6, .2, .3], pose: tumbadoA() }), UA(CRUSH, 0, .6, -.3, { eyes: [[0, 'look'], [ts, 'happy']], move: (u) => [lerp(-3.5, 3.5, smooth(0, d, u)), .6 + Math.sin(u * 2) * .05, -.3], pose: (k, u) => (u > tm && u < ts ? flotaA(k, u) : nada(1)(k, u)) })], cam: [[0, 1.7, 5.0], [0, 1.25, 0], [0, 1.65, 4.6], [0, 1.25, 0]],
  L: [[['TU CRUSH 💘'], .1, 'p', [0, 2.65, -.3], 1.2, tm - .2], [['TE MIRA 👀'], tm - .1, 'y', [0, 2.65, -.3], 1.1], [['…Y SIGUE NADANDO'], ts - .1, 'w', [0, 2.65, -.3], 1.7, 1]] }; });
// 26. Genial. Primer día con branquias, y ya has hecho el ridículo.
E(26, (d, a) => { const tp = R0(a, 'primer'); return { ...SUB(0), A: [UA(YO, 0, 0, 0, { eyes: [[0, 'flat']], move: () => [.75, .2, 0], pose: tumbadoA() })], cam: [[.3, 1.0, 2.8], [0, .5, 0], [.2, .95, 2.5], [0, .5, 0]],
  L: [[['GENIAL. 🙃'], .05, 'w', [0, 1.55, 0], 1.0, tp - .2], [['PRIMER DÍA, PRIMER RIDÍCULO'], tp - .1, 'r', [0, 1.55, 0], 2.2, 1]], x: (c, A) => { const B = burbujas(c, 8, .08); return (u, cam) => B(u, boca(A[0]), cam, 1, 1.2, 1.0); } }; });
// 27. Capítulo dos. Esto ya lo habían probado.
CAP(27, 'DOS', 'ESTO YA LO HABÍAN PROBADO 🧪', 'lab');
// 28. Lo curioso es que la idea de respirar líquido no es solo de película.
E(28, (d, a) => { const tn = R0(a, 'no'); return { ...LAB, A: [YO({ x: -.9, z: .4, eyes: [[0, 'look'], [tn, 'wide']], pose: (k) => { branq(k)(.5); k.pose({ armL: [12, 8], armR: [60, 40] }); } })], cam: [[-.4, 1.6, 4.4], [.2, 1.4, -.6], [-.3, 1.55, 4.0], [.2, 1.4, -.6]],
  L: [[['RESPIRAR LÍQUIDO 💧'], .1, 'b', [.8, 2.55, -.6], 1.8], [['NO ES SOLO DE PELÍCULA 🎬'], tn - .1, 'y', [.8, 2.55, -.6], 2.2, 1]], x: (c) => { vaso(c, [.8, .8, -.6], .7, .9, '#9FD8F0'); c.add(box(1.6, .8, .8, std('#D8D2C4'), .8, .4, -.6)); const r = raton(c, [.8, 1.25, -.6], .3); return (u, cam) => { r.position.y = 1.2 + Math.sin(u * 2) * .04; pointer(r, cam); }; } }; });
// 29. En mil novecientos sesenta y dos… Kylstra… ratones respiraran agua salada. Pero solo funcionaba si metía muchísimo oxígeno… a una presión altísima.
E(29, (d, a) => { const ts = R0(a, 'salada'), tm = R0(a, 'muchisimo'), tp = R0(a, 'presion'); return { ...LAB, A: [ABUELO({ x: -.9, z: 0, eyes: [[0, 'look']], pose: (k, u) => k.pose({ armL: [12, 8], armR: [70 + Math.sin(u * 3) * 6, 40] }) })], cam: [[-.2, 1.6, 4.4], [.1, 1.3, -.3], [0, 1.55, 4.0], [.1, 1.3, -.3]],
  L: [[['JOHANNES KYLSTRA'], .2, 'w', [-.9, 2.25, 0], 1.6, ts - .2], [['RATONES + AGUA SALADA 🐭'], ts - .2, 'b', [.5, 2.4, -.3], 2.2, tm - .2], [['MUCHÍSIMO OXÍGENO'], tm - .1, 'y', [.5, 2.4, -.3], 1.8, tp - .2], [['PRESIÓN ALTÍSIMA ⚠️'], tp - .1, 'r', [.5, 2.4, -.3], 1.8, 1]],
  x: (c) => { c.add(box(1.6, .8, .8, std('#D8D2C4'), .6, .4, -.4)); vaso(c, [.6, .8, -.4], .7, .9, '#BFE6F8'); for (let i = 0; i < 3; i++) c.add(box(.06, .9, .06, std('#8A8A94', { metalness: .6 }), .25 + i * .35, 1.25, -.75)); c.add(box(1.2, .08, .4, std('#6A6A74', { metalness: .5 }), .6, 1.72, -.5)); const r = raton(c, [.6, 1.2, -.4], .3); const B = burbujas(c, 10, .05); return (u, cam) => { r.position.y = 1.15 + Math.sin(u * 2) * .04; pointer(r, cam); B(u, [.6, .9, -.3], cam, 1, 1.4, .6); }; } }; });
// 30. Cuatro años después, en 1966, Leland Clark y Frank Gollan… perfluorocarbono…
E(30, (d, a) => { const tl = R0(a, 'leland'), tq = R0(a, 'perfluorocarbono'), td = R0(a, 'disuelto'); return { ...LAB, A: [PROF({ x: -1.3, z: 0, eyes: [[0, 'look']], pose: (k, u) => k.pose({ armL: [12, 8], armR: [80, 30] }) }), ABUELO({ x: 1.6, z: 0, eyes: [[0, 'look']], pose: (k) => k.pose({ armL: [80, 30], armR: [12, 8] }) })], cam: [[0, 1.65, 5.0], [.1, 1.3, -.3], [0, 1.6, 4.4], [.1, 1.3, -.3]],
  L: [[['LELAND CLARK'], tl - .1, 'w', [-1.3, 2.3, 0], 1.3], [['FRANK GOLLAN'], tl + .7, 'w', [1.6, 2.3, 0], 1.3], [['PERFLUOROCARBONO 🧪'], tq - .1, 'y', [.15, 2.55, -.3], 2.1, td - .2], [['LLEVA MUCHÍSIMO OXÍGENO'], td - .3, 'b', [.15, 2.55, -.3], 2.2, 1]],
  x: (c) => { c.add(box(1.4, .8, .8, std('#D8D2C4'), .15, .4, -.4)); vaso(c, [.15, .8, -.4], .7, .9, '#F4E8A8'); const r = raton(c, [.15, 1.15, -.4], .3); return (u, cam) => { r.position.y = 1.1 + Math.sin(u * 1.5) * .04; pointer(r, cam); }; } }; });
// 31. Y los ratones respiraron ese líquido. Sin presión. A nivel del mar.
E(31, (d, a) => { const ts = R0(a, 'sin'), tn = R0(a, 'nivel'); return { ...LAB, A: [], cam: [[.15, 1.3, 1.9], [.15, 1.15, -.4], [.15, 1.28, 1.6], [.15, 1.15, -.4]],
  L: [[['¡LO RESPIRARON! 😮'], .05, 'y', [.15, 1.82, -.4], 1.3], [['SIN PRESIÓN'], ts - .1, 'w', [.15, 1.82, -.4], 1.1], [['A NIVEL DEL MAR 🌊'], tn - .1, 'b', [.15, 1.82, -.4], 1.4, 1]],
  x: (c) => { c.add(box(1.4, .8, .8, std('#D8D2C4'), .15, .4, -.4)); vaso(c, [.15, .8, -.4], .7, .9, '#F4E8A8'); const r = raton(c, [.15, 1.15, -.4], .3); const B = burbujas(c, 6, .04); return (u, cam) => { r.position.y = 1.1 + Math.sin(u * 1.5) * .03; pointer(r, cam); B(u, [.28, 1.15, -.35], cam, 1, .6, .5); }; } }; });
// 32. Años después, ese mismo líquido salió en una película de 1989, The Abyss. En una escena, una rata respira líquido de verdad. No era un efecto especial.
E(32, (d, a) => { const tr = R0(a, 'rata'), tn = R0(a, 'no'); return { amb: 'sala', look: { exposure: .95, bloom: .4, vig: .65 }, A: [YO({ x: -1.4, z: .8, eyes: [[0, 'look'], [tn, 'wide']], pose: (k) => { branq(k)(.5); k.pose(); } })], cam: [[-2.0, 1.55, 4.0], [.3, 1.5, -1.4], [-1.7, 1.5, 3.6], [.3, 1.5, -1.4]], f: [[0, 3.6]], range: 6,
  L: [[['UNA RATA DE VERDAD 🐀'], tr - .1, 'y', [-1.4, 2.4, .8], 1.8, tn - .2], [['NO ERA UN EFECTO ESPECIAL'], tn - .1, 'r', [-1.4, 2.4, .8], 2.2, 1]], x: (c) => { const s = screen(c, ['THE ABYSS', '1989 🎬'], 2.4, 1.35, { bg: '#0E1E34', fg: '#BFEFFF', size: 110, w: 1024, h: 576 }); s.position.set(.4, 1.6, -1.5); c.add(box(2.55, 1.5, .06, std('#141418'), .4, 1.6, -1.55)); const l = new THREE.PointLight('#8AB8FF', 3, 5, 1.6); l.position.set(.4, 1.6, -.6); c.add(l); return () => {}; } }; });
// 33. Y más tarde, en los años noventa, los médicos probaron a usarlo para ayudar a respirar a bebés prematuros con los pulmones muy débiles.
E(33, (d, a) => { const tb = R0(a, 'bebes'), tp = R0(a, 'pulmones'); return { ...LAB, A: [CIENT(1, { x: -1.1, z: 0, eyes: [[0, 'look']], pose: (k) => k.pose({ armL: [12, 8], armR: [70, 30] }) })], cam: [[0, 1.6, 4.4], [.2, 1.25, -.3], [0, 1.55, 4.0], [.2, 1.25, -.3]],
  L: [[['AÑOS 90 🏥'], .1, 'w', [.4, 2.3, -.3], 1.1, tb - .2], [['BEBÉS PREMATUROS 👶'], tb - .1, 'y', [.4, 2.3, -.3], 1.9, tp - .2], [['PULMONES MUY DÉBILES'], tp - .1, 'b', [.4, 2.3, -.3], 2.0, 1]],
  x: (c) => { c.add(box(1.5, .9, .8, std('#E8E8EE'), .4, .45, -.4)); const caja0 = new THREE.Mesh(new THREE.BoxGeometry(1.3, .6, .7), new THREE.MeshStandardMaterial({ color: '#D8F0FF', transparent: true, opacity: .3, roughness: .05 })); caja0.position.set(.4, 1.2, -.4); c.add(caja0); const g = glowSprite('#FFE8C8', 1.2, .5); g.position.set(.4, 1.15, -.4); c.add(g); const m = new THREE.Mesh(new THREE.SphereGeometry(.13, 16, 12), std('#F0C8A8')); m.position.set(.25, 1.0, -.4); c.add(m); const b = box(.32, .14, .2, std('#F4F0E4'), .5, .98, -.4); c.add(b); return () => {}; } }; });
// 34. O sea, que respirar líquido es posible. Pero es dificilísimo. Y nadie lo hace por gusto.
E(34, (d, a) => { const td = R0(a, 'dificilisimo'), tn = R0(a, 'nadie'); return { ...LAB, A: [PROF({ x: 0, z: 0, eyes: [[0, 'look'], [tn, 'flat']], pose: (k, u) => (u > tn ? encogeB(k) : k.pose({ armL: [12, 8], armR: [95, 30] })) })], cam: CG(0, 0, 3.6, 1.3),
  L: [[['ES POSIBLE ✅'], .05, 'y', LG(0, 0, 3.6, 1.3), 1.3], [['DIFICILÍSIMO ⚠️'], td - .1, 'r', LG(0, 0, 3.6, 1.3), 1.4], [['NADIE LO HACE POR GUSTO 😬'], tn - .1, 'w', LG(0, 0, 3.6, 1.3), 2.2, 1]] }; });
// 35. Tú, en cambio, ahora tienes branquias. Y ganas de presumir.
E(35, (d, a) => { const tg = R0(a, 'ganas'); return { ...SUB(0), A: [UA(YO, 0, .9, 0, { eyes: [[0, 'look'], [tg, 'smug']], pose: (k, u) => { flotaA(k, u); if (u > tg) k.pose({ armL: [95, 120 + Math.sin(u * 4) * 10], armR: [95, 120 + Math.sin(u * 4) * 10], bob: Math.sin(u * 1.6) * .05 }); } })], cam: CU(0, .9, 3.6),
  L: [[['TÚ: BRANQUIAS ✅'], .1, 'y', LU(0, .9), 1.5], [['GANAS DE PRESUMIR 😎'], tg - .1, 'p', LU(0, .9), 1.8, 1]], x: (c) => { const B = brillos(c, 10, '#FFF2C0'); return (u) => B(u, [0, 2.0, 0], u > tg ? 1 : 0); } }; });
// 36. Capítulo tres. El frío.
CAP(36, 'TRES', 'EL FRÍO 🥶', 'submar', { d: .3 });
// 37. El segundo día, la clase baja un poco más. Diez metros. Veinte metros.
E(37, (d, a) => { const td = R0(a, 'diez'), tv = R0(a, 'veinte'); const yy = (u) => lerp(3.2, .8, smooth(0, d, u)); return { ...SUB(.25), A: [UA(YO, -.5, 1, 0, { eyes: [[0, 'look']], move: (u) => [-.5, yy(u), 0] }), UA(CRUSH, .6, 1, -.3, { eyes: [[0, 'happy']], move: (u) => [.6, yy(u) + .1 + Math.sin(u * 1.4) * .05, -.3] }), CLA(2, 1.8, 1, -1, { move: (u) => [1.8, yy(u) + .3, -1] })], cam: [[0, 4.6, 5.0], [0, 4.2, 0], [0, 2.3, 4.6], [0, 2.0, 0]],
  L: [[['UN POCO MÁS ABAJO ⬇'], .05, 'w', [0, 5.2, 0], 1.9, td - .2], [['-10 METROS'], td - .1, 'y', [-1.5, 3.0, 0], 1.3, tv - .2], [['-20 METROS'], tv - .1, 'r', [-1.5, 2.9, 0], 1.3, 1]] }; });
// 38. Y empiezas a tiritar. Porque el agua te roba el calor… Según la fuente, unas veinticinco veces más rápido.
E(38, (d, a) => { const tr = R0(a, 'roba'), tv = R0(a, 'veinticinco'); return { ...SUB(.35), A: [UA(YO, -.9, .7, 0, { eyes: [[0, 'flat']], pose: tirita })], cam: [[-.3, 1.9, 4.4], [-.3, 1.75, 0], [-.2, 1.85, 4.0], [-.2, 1.75, 0]],
  L: [[['TIRITAS 🥶'], .05, 'b', [-.9, 2.95, 0], 1.1, tr - .2], [['EL AGUA TE ROBA EL CALOR'], tr - .1, 'w', [-.3, 2.95, 0], 2.2, tv - .2], [['~25 VECES MÁS RÁPIDO'], tv - .1, 'r', [-.3, 2.95, 0], 2.0, 1]], x: (c) => { const p = panelD(c, 'CALOR QUE PIERDES', [['AIRE', '1x', '#2A6AB8'], ['AGUA', '~25x', '#C9361F']], 1.6, [.8, 1.75, .2]); return (u, cam) => pop(p, u, tr, 1e9, cam); } }; });
// 39. Por eso, en una piscina a veinticinco grados acabas con frío, y en la calle a veinticinco grados vas en camiseta.
ES(39, ['calle'], [(d, a) => ({ amb: 'piscina', look: UW, A: [UA(YO, 0, .4, 0, { eyes: [[0, 'flat']], pose: tirita })], cam: CU(0, .4, 3.6), L: [[['PISCINA A 25° → FRÍO 🥶'], .05, 'b', LU(0, .4), 2.2, 1]] }),
  (d, a) => ({ amb: 'ruaV', look: { exposure: 1.05, bloom: .35, vig: .45 }, A: [YO({ x: 0, z: 0, eyes: [[0, 'happy']], pose: (k, u) => { branq(k)(.4); k.pose({ armL: [12, 8], armR: [150, 20] }); } })], cam: CG(0, 0, 3.8, 1.2), L: [[['CALLE A 25° → CAMISETA 😎'], .05, 'y', LG(0, 0, 3.8, 1.2), 2.3, 1]] })]);
// 40. En el mar abierto, el agua está más fría. Y cuanto más bajas, más fría.
E(40, (d, a) => { const tc = R0(a, 'cuanto'); return { ...SUB(.6), A: [UA(YO, 0, 1, 0, { eyes: [[0, 'flat']], move: (u) => [0, lerp(1.6, .5, smooth(0, d, u)), 0], pose: tirita })], cam: [[0, 2.9, 4.0], [0, 2.4, 0], [0, 2.0, 3.6], [0, 1.6, 0]],
  L: [[['MAR ABIERTO: MÁS FRÍO 🌡'], .05, 'b', [0, 3.6, 0], 2.2, tc - .2], [['CUANTO MÁS BAJAS, MÁS FRÍA ⬇'], tc - .1, 'w', [0, 2.75, 0], 2.6, 1]] }; });
// 41. Tu amigo Marcos se pone tres jerséis. Debajo del agua. No sirve de nada. Solo pesa más.
E(41, (d, a) => { const tt = R0(a, 'tres'), tb = R0(a, 'debajo'), tn = R0(a, 'no'), ts = R0(a, 'solo'); return { ...SUB(.3), A: [UA(MARCOS, 0, .8, 0, { eyes: [[0, 'happy'], [tn, 'flat']], move: (u) => [0, .8 - smooth(ts, ts + 1.2, u) * .75, 0], pose: (k, u) => { flotaA(k, u); k.torso.scale.x = 1 + smooth(tt - .3, tt + .3, u) * .7; } })], cam: CU(0, .7, 3.8),
  L: [[['TU AMIGO MARCOS'], .05, 'w', LU(0, .8), 1.6, tt - .2], [['3 JERSÉIS 🧶🧶🧶'], tt - .1, 'y', LU(0, .8), 1.8], [['DEBAJO DEL AGUA'], tb - .1, 'b', LU(0, .8), 1.6], [['NO SIRVE DE NADA'], tn - .1, 'w', LU(0, .8), 1.7], [['SOLO PESA MÁS 🪨'], ts - .1, 'r', LU(0, .8), 1.5, 1]] }; });
// 42. Al final, alguien inventa los trajes de neopreno con calefacción. Se venden por millones. Y tu abuela se compra uno rosa. Con lentejuelas.
E(42, (d, a) => { const tm = R0(a, 'millones'), ta = R0(a, 'abuela'), tl = R0(a, 'lentejuelas'); return { ...SUB(.15), A: [UA(NEOP, -1.6, .9, -.6, { eyes: [[0, 'happy']] }), UA((o) => NEOP({ hair: 'long', hairc: '#3A2A1A', lash: true, ...o }), -.6, 1.1, -1, { eyes: [[0, 'happy']], ph: 2 }), UA((o) => ABUE({ outfit: 'rosa', ...o }), 1.2, .8, 0, { eyes: [[0, 'happy']], ph: 4 })], cam: [[-.3, 2.1, 5.2], [-.2, 1.9, -.4], [.4, 2.0, 4.6], [.3, 1.9, -.2]],
  L: [[['NEOPRENO CON CALEFACCIÓN 🔥'], .1, 'y', [-1.0, 3.25, -.6], 2.4, tm - .2], [['MILLONES VENDIDOS 💰'], tm - .1, 'w', [-1.0, 3.25, -.6], 2.0, ta - .2], [['TU ABUELA: ROSA 💖'], ta - .1, 'p', [1.2, 3.05, 0], 1.7], [['CON LENTEJUELAS ✨'], tl - .1, 'y', [1.2, 3.05, 0], 1.7, 1]], x: (c) => { const B = brillos(c, 14, '#FFD0F0'); const C = [-1.6, -.6].map((x, i) => { const l = new THREE.PointLight('#FF8A3A', 1.5, 2, 2); c.add(l); return [l, x, i]; }); return (u) => { B(u * 1.5, [1.2, 2.0, 0], u > ta ? 1 : 0); C.forEach(([l, x, i]) => l.position.set(x, 2.0 + i * .2, -.3)); }; } }; });
// 43. Capítulo cuatro. La presión.
CAP(43, 'CUATRO', 'LA PRESIÓN ⬇', 'submar', { d: .5 });

// ===================== ESCENAS 44–86: la presión, la oscuridad, los bajau, la vida bajo el agua, el final =====================
const PLATA = 6; PZC.push(['#C8D2DC', '#8A96A4']);
const SAU = (mk0, x, z, o = {}) => { const p = o.pose; return mk0({ x, z, y: -.55, ...o, pose: (k, u) => { sitP(k); branq(k)(.5 + .5 * Math.sin(u * 3 + x)); if (p) p(k, u); } }); };
const arpon = (c) => { const g = new THREE.Group(); g.add(box(.025, .025, 1.4, std('#8A6A44'), 0, 0, 0)); const p = new THREE.Mesh(new THREE.ConeGeometry(.04, .14, 8), std('#B8BCC4', { metalness: .8 })); p.rotation.x = Math.PI / 2; p.position.z = .76; g.add(p); c.add(g); return g; };
// peces pegados al ventanal de la casa: aparecen poco a poco entre t0 y t1 (n máximo)
const pecesVentana = (c, n, t0, t1, o = {}) => { const R = rng(o.seed || 12); const F = []; for (let i = 0; i < n; i++) { const m = pez(c, i === 0 ? 0 : Math.floor(R() * 7), (o.s || .42) * (i === 0 ? 1.2 : .7 + R() * .5)); const x = i === 0 ? (o.x0 ?? .4) : (R() - .5) * 6.4, y = i === 0 ? 1.7 : .8 + R() * 1.75; F.push({ m, x, y, z: -2.5 - R() * .5, dir: R() < .5 ? 1 : -1, ph: R() * 6, k: i === 0 ? 0 : (i / n) }); }
  return (u, cam) => F.forEach((f) => { const show = u > t0 + f.k * (t1 - t0); f.m.visible = show; if (!show) return; const a = smooth(t0 + f.k * (t1 - t0), t0 + f.k * (t1 - t0) + .6, u); f.m.position.set(f.x + f.dir * (1 - a) * 1.5, f.y + Math.sin(u * 2 + f.ph) * .03, f.z); f.m.rotation.set(0, 0, Math.sin(u * 5 + f.ph) * .05); f.m.scale.x = Math.abs(f.m.scale.x) * (f.dir < 0 ? 1 : -1); }); };
const CASA = (o = {}) => ({ amb: 'casaSub', ambo: { noche: true, ...o }, look: { exposure: 1.02, bloom: .4, bloomT: .9, vig: .62 }, fov: 32 });
// 44. El tercer día, tu crush dice que quiere ver el fondo del mar. El de verdad. Y tú dices que sí. Claro que sí. Sin pensarlo.
E(44, (d, a) => { const tv = R0(a, 'verdad'), ty = R0(a, 'y', tv), tc = R0(a, 'claro'), ts = R0(a, 'sin'); return { ...SUB(.3), A: [UA(CRUSH, .6, .7, 0, { eyes: [[0, 'happy']], pose: (k, u) => { flotaA(k, u); if (u < ty) k.pose({ armL: [12, 8], armR: [100, 160], bob: Math.sin(u * 1.6) * .05 }); } }), UA(YO, -.6, .7, 0, { eyes: [[0, 'look'], [ty, 'happy']], pose: (k, u) => { flotaA(k, u); if (u > ty && u < ts) k.pose({ armL: [55, 35], armR: [150, 20], head: Math.sin(u * 8) * 6 }); } })], cam: CU(0, .7, 4.4),
  H: [[['QUIERO VER EL FONDO', 'DEL MAR 🌊'], .1, [1.3, 2.75, 0], 1.6, ty - .2, 54], [['EL DE VERDAD'], tv - .1, [1.3, 2.75, 0], 1.3, ty - .2, 60], [['¡CLARO QUE SÍ!'], ty, [-1.3, 2.75, 0], 1.4, ts - .2, 60]], L: [[['SIN PENSARLO 🤦'], ts - .1, 'r', LU(0, .7), 1.5, 1]] }; });
// 45. Error. Porque el agua pesa. Y cuanto más bajas, más agua tienes encima.
E(45, (d, a) => { const tp = R0(a, 'pesa'), te = R0(a, 'encima'); return { ...SUB(.45), A: [UA(YO, 0, .6, 0, { eyes: [[0, 'wide'], [te, 'flat']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [55, 35], armR: [55, 35], squash: -smooth(te - .3, d, u) * .12 }); } })], cam: CU(0, .6, 4.0), shake: (u) => (u < .4 ? .02 : 0),
  L: [[['¡ERROR! ❌'], .0, 'r', LU(0, .6), 1.2, tp - .2], [['EL AGUA PESA'], tp - .1, 'w', LU(0, .6), 1.4], [['MÁS AGUA ENCIMA ⬇'], te - .4, 'b', LU(0, .6), 1.7, 1]], x: (c) => { const F = [0, 1, 2].map((i) => icon(c, '⬇', .45, [-.7 + i * .7, 3, 0], '#BFEFFF', 160)); return (u, cam) => F.forEach((m, i) => { m.visible = u > tp; m.position.y = 3.6 - ((u * .8 + i * .33) % 1) * .8; pointer(m, cam); }); } }; });
// 46. Cada diez metros… la presión aumenta lo mismo que toda la atmósfera. A diez metros, el doble. A cien metros, once veces más.
E(46, (d, a) => { const t10 = R0(a, 'diez', 2.5), t100 = R0(a, 'cien'); return { ...SUB(.5), A: [UA(YO, -1.2, .4, 0, { eyes: [[0, 'look'], [t100, 'wide']] })], cam: [[-.3, 1.8, 4.6], [-.3, 1.6, 0], [-.2, 1.75, 4.2], [-.2, 1.6, 0]],
  L: [[['+1 ATMÓSFERA CADA 10 M'], .05, 'y', [-.3, 2.95, 0], 2.2]], x: (c) => { const p1 = panelD(c, 'PRESIÓN', [['0 M', '× 1'], ['10 M', '× 2', '#2A6AB8'], ['100 M', '× 11', '#C9361F']], 1.7, [.75, 1.6, .2]); return (u, cam) => pop(p1, u, t10 - .3, 1e9, cam); } }; });
// 47. Y en el punto más profundo del océano, la fosa de las Marianas, a casi once kilómetros, la presión es más de mil veces…
E(47, (d, a) => { const tf = R0(a, 'fosa'), to = R0(a, 'once'), tm = R0(a, 'mil'); return { amb: 'abismo', look: UWD, range: 7, A: [], cam: [[0, 3.2, 5.5], [0, 2.4, -2], [0, 1.6, 4.6], [0, 1.4, -2]],
  L: [[['LA FOSA DE LAS MARIANAS 🌑'], tf - .1, 'w', [0, 2.6, -.5], 2.4], [['CASI 11.000 METROS'], to - .1, 'b', [0, 2.6, -.5], 1.9], [['PRESIÓN: MÁS DE 1.000 VECES 😱'], tm - .4, 'r', [0, 2.6, -.5], 2.6, 1]] }; });
// 48. Es como tener un elefante de pie… en cada dedo.
E(48, (d, a) => { const tc = R0(a, 'cada'); return { ...SUB(.4), A: [UA(YO, 0, .3, 0, { eyes: [[0, 'wide']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [12, 8], armR: [165, 0], head: -6 }); } }), ...[0, 1, 2, 3, 4].map((i) => ({ tipo: 'elefante', x: -.35 + i * .2 + .5, z: .05, y: 2.45 + (i % 2) * .05, s: .16, pose: (k, u) => { k.root.visible = u > (i === 2 ? .3 : tc + i * .08); } }))], cam: [[.3, 2.0, 3.2], [.3, 2.0, 0], [.35, 2.0, 2.9], [.35, 2.0, 0]],
  L: [[['UN ELEFANTE 🐘'], .2, 'w', [.3, 2.95, 0], 1.4, tc - .2], [['…EN CADA DEDO 😵'], tc - .1, 'r', [.3, 2.95, 0], 1.6, 1]] }; });
// 49. Así que no. Tus branquias no te salvan de eso. Te salvan de ahogarte. No de que te aplaste el océano.
E(49, (d, a) => { const ta = R0(a, 'ahogarte'), tp = R0(a, 'aplaste'); return { ...SUB(.4), A: [UA(YO, 0, .6, 0, { eyes: [[0, 'flat']] })], cam: CU(0, .6, 3.8),
  L: [[['TUS BRANQUIAS…'], .1, 'w', LU(0, .6), 1.4, ta - .4], [['TE SALVAN DE AHOGARTE ✅'], ta - .3, 'y', LU(0, .6), 2.0, tp - .5], [['NO DE QUE TE APLASTE EL OCÉANO ❌'], tp - .5, 'r', LU(0, .6), 2.6, 1]] }; });
// 50. Tu crush y tú os quedáis a treinta metros. Mirando hacia abajo. Hacia lo oscuro.
E(50, (d, a) => { const tm = R0(a, 'mirando'), to = R0(a, 'oscuro'); return { ...SUB(.55), range: 7, A: [UA(YO, -.45, .9, 0, { eyes: [[0, 'down']], pose: (k, u) => flotaA(k, u, { head: 10 }) }), UA(CRUSH, .45, .95, 0, { eyes: [[0, 'down']], pose: (k, u) => flotaA(k, u, { head: -10, ph: 2 }) })], cam: [[0, 4.2, 3.4], [0, 1.2, -.3], [0, 4.0, 3.0], [0, 1.0, -.3]], lookFn: (u) => ({ exposure: 1.0 - smooth(to - 1, d, u) * .25 }),
  L: [[['-30 METROS'], .05, 'w', [0, 3.15, -.2], 1.2, tm - .2], [['MIRANDO HACIA ABAJO'], tm - .1, 'b', [0, 3.15, -.2], 1.8, to - .2], [['HACIA LO OSCURO 🌑'], to - .1, 'r', [0, 3.15, -.2], 1.6, 1]] }; });
// 51. "La semana que viene", dice ella. "La semana que viene", dices tú. Sin ninguna intención de ir.
E(51, (d, a) => { const td = R0(a, 'dices'), ts = R0(a, 'sin'); return { ...SUB(.5), A: [UA(YO, -.6, .7, 0, { eyes: [[0, 'look'], [ts, 'flat']] }), UA(CRUSH, .6, .7, 0, { eyes: [[0, 'happy']], ph: 2 })], cam: CU(0, .7, 4.4),
  H: [[['LA SEMANA QUE VIENE'], .1, [1.2, 2.8, 0], 1.6, 1e9, 56], [['LA SEMANA QUE VIENE 😅'], td - 1.0, [-1.2, 2.8, 0], 1.7, 1e9, 56]], L: [[['SIN NINGUNA INTENCIÓN DE IR'], ts - .1, 'r', [0, 2.25, .3], 2.4, 1]] }; });
// 52. Capítulo cinco. La oscuridad.
CAP(52, 'CINCO', 'LA OSCURIDAD 🌑', 'abismo');
// 53. Porque ahí abajo no hay luz. La luz del sol casi no pasa de los doscientos metros… mil metros… Negro total. Para siempre.
E(53, (d, a) => { const t2 = R0(a, 'doscientos'), ta = R0(a, 'azul'), tm = R0(a, 'mil'), tn = R0(a, 'negro'), ts = R0(a, 'siempre'); return { ...SUB(.7, { peces: 0 }), A: [UA(YO, 0, 1, 0, { eyes: [[0, 'look'], [tn, 'wide']], move: (u) => [0, lerp(1.4, .5, smooth(0, d, u)), 0] })], cam: [[0, 2.8, 4.2], [0, 2.2, 0], [0, 1.9, 3.6], [0, 1.7, 0]], lookFn: (u) => ({ exposure: 1.0 - smooth(t2, tn + .3, u) * .82, vig: .7 + smooth(t2, tn, u) * .2 }),
  L: [[['SIN LUZ'], .05, 'w', [0, 3.4, 0], .9, t2 - .3], [['-200 M: CASI NO LLEGA LA LUZ'], t2 - .3, 'y', [0, 3.1, 0], 2.5, ta - .2], [['AZUL OSCURO 🔵'], ta - .1, 'b', [0, 3.0, 0], 1.5, tm - .4], [['-1.000 M: NEGRO TOTAL ⚫'], tm - .4, 'r', [0, 2.8, 0], 2.2, ts - .2], [['PARA SIEMPRE'], ts - .1, 'w', [0, 2.75, 0], 1.4, 1]] }; });
// 54. Y lo más raro es que no sabemos bien qué hay. Solo una cuarta parte… Una cuarta parte. Del resto, una idea aproximada. Como un mapa hecho de memoria.
E(54, (d, a) => { const ts = R0(a, 'solo'), tr = R0(a, 'resto'), tm = R0(a, 'mapa'); return { amb: 'biblio', look: { exposure: 1.02, bloom: .35, vig: .55 }, A: [YO({ x: -1.9, z: .4, eyes: [[0, 'look'], [ts, 'wide']], pose: (k) => { branq(k)(.5); k.pose({ armL: [12, 8], armR: [80, 20] }); } })], cam: [[-.4, 1.7, 5.0], [0, 1.6, -1.2], [-.2, 1.65, 4.6], [0, 1.6, -1.2]],
  L: [[['NO SABEMOS BIEN QUÉ HAY 🤷'], .1, 'w', [0, 3.0, -1.2], 2.3, ts - .2], [['SOLO 1/4 CARTOGRAFIADO 🗺'], ts - .1, 'y', [0, 3.0, -1.2], 2.3, tr - .2], [['EL RESTO: APROXIMADO'], tr - .1, 'b', [0, 3.0, -1.2], 2.0, tm - .2], [['COMO UN MAPA HECHO DE MEMORIA ✏️'], tm - .1, 'p', [0, 3.0, -1.2], 2.7, 1]],
  x: (c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.75), new THREE.MeshBasicMaterial({ map: mapaT(), toneMapped: false })); m.position.set(.4, 1.65, -1.5); c.add(m); c.add(box(3.35, 1.9, .06, std('#3A2A1A'), .4, 1.65, -1.55)); return () => {}; } }; });
// 55. Conocemos mejor la superficie de la Luna que algunos rincones de nuestro propio océano.
E(55, (d, a) => { const tr = R0(a, 'rincones'); return { amb: 'espacio', look: { exposure: 1.05, bloom: .5, vig: .6 }, A: [], cam: [[0, 1.5, 6.5], [0, 1.5, 0], [.4, 1.5, 5.8], [0, 1.5, 0]],
  L: [[['LA LUNA 🌕: BIEN CONOCIDA'], .1, 'y', [0, 3.2, 0], 2.3, tr - .2], [['ALGUNOS RINCONES DEL OCÉANO: NO 🌊'], tr - .1, 'b', [0, 3.2, 0], 2.9, 1]],
  x: (c) => { const t = canvasTex(512, 256, (x) => { x.fillStyle = '#B8B4AC'; x.fillRect(0, 0, 512, 256); const R = rng(3); for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(90,86,80,${.2 + R() * .4})`; x.beginPath(); x.arc(R() * 512, R() * 256, 4 + R() * 18, 0, 7); x.fill(); } }); const m = new THREE.Mesh(new THREE.SphereGeometry(1.4, 48, 32), new THREE.MeshStandardMaterial({ map: t, roughness: .95 })); m.position.set(0, 1.4, 0); c.add(m); return (u) => { m.rotation.y = u * .08; }; } }; });
// 56. Así que, con ocho mil millones de personas con branquias, pasa lo inevitable. Todo el mundo quiere ser el primero en descubrir algo.
E(56, (d, a) => { const tt = R0(a, 'todo'); return { ...SUB(.15), A: [0, 1, 2, 3, 4, 5].map((i) => UA((o) => EXTRA(i, o), 0, 0, -.5 - (i % 3) * .8, { eyes: [[0, 'happy']], move: (u) => [lerp(-4 + (i % 3), 6, smooth(0, d, u)) - i * .9, .4 + (i % 3) * .55 + Math.sin(u * 2 + i) * .05, -.5 - (i % 3) * .8], pose: nada(1) })), cam: [[0, 2.0, 6.0], [0, 1.6, 0], [0, 1.95, 5.5], [0, 1.6, 0]],
  L: [[['8.000.000.000 CON BRANQUIAS'], .1, 'y', [0, 3.3, 0], 2.6, tt - .2], [['TODOS QUIEREN DESCUBRIR ALGO 🔍'], tt - .1, 'p', [0, 3.3, 0], 2.7, 1]] }; });
// 57. Los youtubers bajan con linternas. Los científicos bajan con robots. Tu vecino baja con un cubo.
ES(57, ['cientificos', 'vecino'], [(d, a) => ({ amb: 'abismo', look: UWD, A: [UA((o) => EXTRA(2, o), 0, .6, 0, { eyes: [[0, 'happy']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [12, 8], armR: [90, 10], bob: Math.sin(u * 1.6) * .05 }); } })], cam: CU(0, .6, 3.6), L: [[['YOUTUBERS CON LINTERNAS 🔦📱'], .05, 'y', LU(0, .6), 2.4, 1]], x: (c, A) => { const l = linterna(); c.add(l); return () => { const p = hand(A[0]); l.position.set(p.x + .05, p.y, p.z + .1); }; } }),
  (d, a) => ({ amb: 'abismo', look: UWD, A: [UA((o) => CIENT(1, o), -.5, .6, 0, { eyes: [[0, 'look']] })], cam: CU(0, .6, 3.8), L: [[['CIENTÍFICOS CON ROBOTS 🤖'], .05, 'b', [.2, 2.95, .7], 2.2, 1]], x: (c) => { const r = robot(c); return (u) => r.position.set(.8, 1.6 + Math.sin(u * 2) * .06, .2); } }),
  (d, a) => ({ amb: 'abismo', look: UWD, A: [UA(VECINO, 0, .6, 0, { eyes: [[0, 'happy']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [12, 8], armR: [60, 40], bob: Math.sin(u * 1.6) * .05 }); } })], cam: CU(0, .6, 3.6), L: [[['TU VECINO: CON UN CUBO 🪣'], .05, 'r', LU(0, .6), 2.2, 1]], x: (c, A) => { const b = cubo(c); return () => { const p = hand(A[0]); b.position.set(p.x + .1, p.y - .15, p.z + .1); }; } })]);
// 58. Y empiezan a aparecer cosas. Peces que brillan en la oscuridad. Barcos hundidos. Cofres.
E(58, (d, a) => { const tp = R0(a, 'peces'), tb = R0(a, 'barcos'), tc = R0(a, 'cofres'); return { amb: 'abismo', look: UWD, range: 7, A: [], cam: [[-2.4, 1.8, 3.6], [-1.6, 1.0, -2], [1.6, 1.6, 3.4], [1.4, .7, -1]],
  L: [[['PECES QUE BRILLAN ✨'], tp - .1, 'b', [-1.6, 2.6, -1], 1.8, tb - .2], [['BARCOS HUNDIDOS ⚓'], tb - .1, 'w', [0, 2.6, -1], 1.8, tc - .2], [['¡COFRES! 💰'], tc - .1, 'y', [1.3, 1.8, -.6], 1.1, 1]], x: (c) => { pecio(c, -.2, -2.5, 1); cofre(c, 1.3, -.6, 1.1); const l = new THREE.PointLight('#9FD8FF', 4, 8, 1.4); l.position.set(0, 2.5, 1); c.add(l); const l2 = new THREE.PointLight('#FFD860', 3, 3, 1.6); l2.position.set(1.3, .8, -.2); c.add(l2); return () => {}; } }; });
// 59. Y una cantidad enorme de botellas de plástico. Muchísimas. … nuestra basura. Y ahora la vemos de cerca. Todos los días.
E(59, (d, a) => { const tm = R0(a, 'muchisimas'), tr = R0(a, 'basura'), tt = R0(a, 'todos'); return { ...SUB(.3, { basura: true, sinCoral: true }), range: 6, A: [UA(YO, 0, .4, .6, { eyes: [[0, 'down'], [tm, 'flat']] })], cam: [[0, 1.9, 4.6], [0, 1.1, -.5], [0, 1.85, 4.2], [0, 1.1, -.5]],
  L: [[['BOTELLAS DE PLÁSTICO 🧴'], .1, 'w', [0, 2.75, .6], 2.0, tm - .2], [['MUCHÍSIMAS'], tm - .1, 'r', [0, 2.75, .6], 1.4, tr - 2], [['NUESTRA BASURA 🗑'], tr - .6, 'y', [0, 2.75, .6], 1.6, tt - .2], [['TODOS LOS DÍAS'], tt - .1, 'b', [0, 2.75, .6], 1.5, 1]] }; });
// 60. Capítulo seis. Los que ya sabían.
CAP(60, 'SEIS', 'LOS QUE YA SABÍAN 🌏', 'playa');
// 61. Lo más curioso es que algunas personas ya vivían medio en el agua… En el sudeste de Asia viven los bajau, a los que llaman nómadas del mar.
E(61, (d, a) => { const ta = R0(a, 'asia'), tn = R0(a, 'nomadas'); return { amb: 'playa', look: { exposure: 1.03, bloom: .35, vig: .5 }, A: [H({ outfit: 'azul', x: -.6, z: -2.2, y: .55, glow: 0, tint: '#E8C8A0', eyes: [[0, 'happy']] }), H({ outfit: 'laranja', hair: 'bun', hairc: '#1A1410', lash: true, x: .6, z: -2.4, y: .55, glow: 0, tint: '#E8C8A0', eyes: [[0, 'happy']] })], cam: [[0, 1.9, 4.6], [0, 1.4, -2.3], [.4, 1.85, 4.2], [0, 1.4, -2.3]],
  L: [[['YA VIVÍAN MEDIO EN EL AGUA'], .1, 'w', [0, 3.1, -2.3], 2.4, ta - .2], [['SUDESTE DE ASIA 🌏'], ta - .1, 'y', [0, 3.1, -2.3], 1.8, tn - .3], [['LOS BAJAU: NÓMADAS DEL MAR ⛵'], tn - .3, 'b', [0, 3.1, -2.3], 2.6, 1]], x: (c) => { const b = barca(false); b.rotation.y = Math.PI / 2; b.position.set(0, 0, -2.4); c.add(b); for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.add(box(1.6, 1.0, 1.2, std('#B8925A'), 0, 2.4, 0)); const r = new THREE.Mesh(new THREE.ConeGeometry(1.2, .7, 4), std('#8A6A3A')); r.position.y = 3.25; r.rotation.y = Math.PI / 4; g.add(r); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(box(.08, 1.9, .08, std('#6A4A2A'), sx * .7, .95, sz * .5)); g.position.set(-4.5 + i * 4.5 + (i === 1 ? 0 : 0), 0, -7 - (i % 2) * 1.5); if (i !== 1) c.add(g); } return (u) => { b.position.y = Math.sin(u * 1.4) * .04; }; } }; });
// 62. Llevan siglos pescando a pulmón. Algunos pueden pasar hasta cinco horas al día, en total, debajo del agua.
E(62, (d, a) => { const tc = R0(a, 'cinco'); return { ...SUB(0), A: [UA((o) => H({ outfit: 'azul', glow: 0, tint: '#E8C8A0', ...o }), 0, .8, 0, { eyes: [[0, 'look']], move: (u) => [lerp(-2.5, 1.5, smooth(0, d, u)), .8 + Math.sin(u * 2) * .05, 0], pose: (k, u) => { nada(1)(k, u); k.br(0); } })], cam: [[-.5, 2.0, 4.6], [0, 1.6, 0], [.5, 1.95, 4.2], [.5, 1.6, 0]],
  L: [[['PESCAN A PULMÓN 🐟'], .1, 'w', [0, 3.0, 0], 1.7, tc - .2], [['HASTA 5 HORAS AL DÍA BAJO EL AGUA ⏱'], tc - .1, 'y', [0, 3.0, 0], 3.0, 1]], x: (c, A) => { const l = arpon(c); const F = cardumen(c, 10, [2.5, 1.2, -1.5], 1.2, { s: .2, sp: .6 }); return (u, cam) => { const p = hand(A[0]); l.position.set(p.x, p.y, p.z + .1); l.rotation.y = Math.PI / 2; F(u, cam); }; } }; });
// 63. En 2018, unos científicos descubrieron que los bajau tienen el bazo… un cincuenta por ciento más grande que sus vecinos que no bucean.
E(63, (d, a) => { const tb = R0(a, 'bazo'), tc = R0(a, 'cincuenta'); return { ...SUB(0), A: [UA((o) => H({ outfit: 'azul', glow: 0, tint: '#E8C8A0', ...o }), -1.4, .5, 0, { eyes: [[0, 'happy']], pose: (k, u) => { flotaA(k, u); k.br(0); } })], cam: [[-.3, 1.9, 4.6], [-.3, 1.7, 0], [-.2, 1.85, 4.2], [-.2, 1.7, 0]],
  L: [[['EL BAZO 🫀'], tb - .1, 'w', [-1.4, 2.95, 0], 1.0, tc - .2], [['+50 % MÁS GRANDE 😮'], tc - .1, 'r', [-.3, 3.0, 0], 2.0, 1]], x: (c) => { const g = barras(c, [['VECINOS', .667, '#5AC8F0'], ['BAJAU', 1, '#E8667F']], 1.9, [.7, 1.65, .2], { title: 'TAMAÑO DEL BAZO', bg: '#E6E0D0' }); g.material.toneMapped = false; g.material.color.set('#D0D0D0'); return (u, cam) => pop(g, u, tb, 1e9, cam); } }; });
// 64. El bazo guarda glóbulos rojos llenos de oxígeno. Y cuando te sumerges, los suelta. Como una bombona de reserva dentro de tu cuerpo.
E(64, (d, a) => { const tc = R0(a, 'cuando'), tb = R0(a, 'bombona'); return { ...SUB(0), A: [UA((o) => H({ outfit: 'azul', glow: 0, tint: '#E8C8A0', ...o }), 0, .6, 0, { eyes: [[0, 'look'], [tb, 'happy']], pose: (k, u) => { flotaA(k, u); k.br(0); } })], cam: CU(0, .6, 3.8),
  L: [[['GUARDA GLÓBULOS ROJOS 🔴'], .1, 'r', LU(0, .6), 2.1, tc - .2], [['AL SUMERGIRTE, LOS SUELTA'], tc - .1, 'w', LU(0, .6), 2.2, tb - .2], [['UNA BOMBONA DE RESERVA 🤿'], tb - .1, 'y', LU(0, .6), 2.2, 1]], x: (c, A) => { const G = []; for (let i = 0; i < 14; i++) { const g = glowSprite('#FF4A5A', .16, .9); c.add(g); G.push(g); } return (u) => { const v = new THREE.Vector3(); A[0].torso.getWorldPosition(v); G.forEach((g, i) => { const f = (u * .5 + i / 14) % 1; const on = u > tc; const r = on ? f * .9 : .12; const an = i * 2.4; g.position.set(v.x - .05 + Math.cos(an) * r, v.y - .3 + Math.sin(an) * r * .8, v.z + .1); g.material.opacity = on ? (1 - f) * .9 : .8; }); }; } }; });
// 65. Y está el récord. En 2025, un buceador croata, Vitomir Maričić, aguantó la respiración… veintinueve minutos. Eso sí, antes respiró oxígeno puro durante diez minutos.
E(65, (d, a) => { const tv = R0(a, 'vitomir'), t29 = R0(a, 'veintinueve'), ta = R0(a, 'antes'); return { amb: 'piscina', look: UW, A: [UA((o) => H({ outfit: 'terno2', glow: 0, ...o }), 0, .3, 0, { eyes: [[0, 'shut']], pose: (k, u) => { k.pose({ armL: [20, 10], armR: [20, 10], bob: Math.sin(u * .8) * .03 }); } })], cam: CU(0, .3, 3.8),
  L: [[['EL RÉCORD 🏆'], .05, 'y', LU(0, .3), 1.3, tv - .2], [['VITOMIR MARIČIĆ 🇭🇷'], tv - .1, 'w', LU(0, .3), 1.8, t29 - .2], [['29 MINUTOS ⏱'], t29 - .1, 'r', LU(0, .3), 1.5, ta - .2], [['ANTES: 10 MIN DE OXÍGENO PURO'], ta - .1, 'b', LU(0, .3), 2.6, 1]], x: (c, A) => { const B = burbujas(c, 4, .05); return (u, cam) => B(u, boca(A[0]), cam, 1, .3, 1.2); } }; });
// 66. Veintinueve minutos. Sin branquias. Tú tienes branquias. Y te cansas a los diez.
E(66, (d, a) => { const tt = R0(a, 'tu'), tc = R0(a, 'cansas'); return { ...SUB(0), A: [UA(YO, 0, .5, 0, { eyes: [[0, 'look'], [tc, 'flat']], pose: (k, u) => (u > tc ? jadea(k, u) : flotaA(k, u)) })], cam: CU(0, .5, 3.8),
  L: [[['ÉL: 29 MIN, SIN BRANQUIAS'], .05, 'w', LU(0, .5), 2.2, tt - .2], [['TÚ: CON BRANQUIAS…'], tt - .1, 'y', LU(0, .5), 1.8, tc - .2], [['…CANSADO A LOS 10 😮‍💨'], tc - .1, 'r', LU(0, .5), 1.9, 1]], x: (c, A) => { const B = burbujas(c, 12, .08); return (u, cam) => B(u, boca(A[0]), cam, u > tc ? 1 : 0, 2, 1.4); } }; });
// 67. Capítulo siete. La vida bajo el agua.
CAP(67, 'SIETE', 'LA VIDA BAJO EL AGUA 🏠', 'submar', { ciudad: true });
// 68. Pasan los meses. Y el mundo cambia. Abren los primeros colegios submarinos.
ES(68, ['abren'], [(d, a) => { const tm = R0(a, 'mundo'); return { ...SUB(.05, { ciudad: true }), range: 7, A: [], cam: [[-1, 2.2, 6.5], [0, 1.4, -6], [1, 2.0, 5.8], [0, 1.4, -6]], L: [[['PASAN LOS MESES 📅'], .05, 'w', [0, 2.8, 1], 1.8, tm - .2], [['EL MUNDO CAMBIA 🌍'], tm - .1, 'y', [0, 2.8, 1], 1.8, 1]] }; },
  (d, a) => ({ ...AULA(), look: UW, A: [UA((o) => PROF(o), .3, .2, -1.6, { eyes: [[0, 'happy']] })], cam: CG(.2, -1.6, 4.0, 1.5), L: [[['COLEGIOS SUBMARINOS 🏫'], .05, 'b', [.3, 2.65, -1.4], 2.0, 1]], x: (c) => { pizarra(c, ['HOY: LAS BRANQUIAS 🐟']); const T = bajoAgua(c, { col: '#3A9AC0', fog: .05, caus: .2 }); return (u) => T(u); } })]);
// 69. El problema es que los cuadernos se deshacen. Así que todo se escribe en pizarras de plástico. Y nadie puede copiar… las burbujas te delatan.
E(69, (d, a) => { const tp = R0(a, 'pizarras'), tn = R0(a, 'nadie'), tb = R0(a, 'burbujas'); return { ...AULA(), look: UW, A: [UA(YO, -.6, .1, .2, { eyes: [[0, 'look'], [tb, 'wide']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [12, 8], armR: [60, 40], head: u > tn ? 12 : 0 }); } }), UA((o) => EXTRA(3, o), .7, .1, .2, { eyes: [[0, 'look']] }), UA((o) => PROF(o), 1.9, .1, -1.4, { eyes: [[0, 'look'], [tb + .3, 'wide']] })], cam: [[0, 1.75, 4.2], [.2, 1.45, -.4], [.1, 1.7, 3.8], [.2, 1.45, -.4]],
  L: [[['LOS CUADERNOS SE DESHACEN 📓'], .1, 'w', [0, 2.6, .2], 2.4, tp - .2], [['PIZARRAS DE PLÁSTICO'], tp - .1, 'y', [0, 2.6, .2], 1.9, tn - .2], [['NADIE PUEDE COPIAR 👀'], tn - .1, 'b', [0, 2.6, .2], 1.9, tb - .2], [['LAS BURBUJAS TE DELATAN 🫧'], tb - .1, 'r', [0, 2.6, .2], 2.3, 1]], x: (c, A) => { pupitres(c, [-.6, .7], .5); const T = bajoAgua(c, { col: '#3A9AC0', fog: .05, caus: .2 }); const B = burbujas(c, 12, .07); return (u, cam) => { T(u); const p = boca(A[0]); B(u, [p[0] + (u > tn ? .3 : 0), p[1], p[2]], cam, u > tn ? 1 : 0, 1.4, 1.4); }; } }; });
// 70. Las ciudades costeras construyen casas bajo el agua, con ventanales enormes. Y la gente sale a pasear entre corales…
E(70, (d, a) => { const tg = R0(a, 'gente'); return { ...SUB(.05, { ciudad: true }), range: 9, blur: 4, A: [0, 1, 2, 3].map((i) => UA((o) => EXTRA(i + 2, o), 0, 0, -1 - i * .6, { eyes: [[0, 'happy']], move: (u) => [lerp(-5, 5, smooth(0, d * 1.3, u)) + i * 1.3 - 2, .5 + (i % 2) * .5 + Math.sin(u * 2 + i) * .05, -1 - i * .6], pose: nada(1) })), cam: [[0, 2.0, 5.5], [0, 1.6, -4], [.6, 1.9, 5.0], [0, 1.6, -4]],
  L: [[['CASAS BAJO EL AGUA 🏠'], .1, 'w', [0, 2.75, 2.2], 1.6, tg - .2], [['A PASEAR ENTRE CORALES 🪸'], tg - .1, 'y', [0, 2.75, 2.2], 1.8, 1]] }; });
// 71. Los restaurantes tienen un problema serio. La sopa no funciona. Y los cumpleaños tampoco. Intenta soplar las velas debajo del agua.
ES(71, ['cumpleanos'], [(d, a) => { const ts = R0(a, 'sopa'); return { amb: 'comedor', look: UW, A: [UA(CAMARERO, -.7, 0, 0, { eyes: [[0, 'look'], [ts + .4, 'wide']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [12, 8], armR: [70, 60] }); } })], cam: CG(-.2, 0, 3.6, 1.4), L: [[['RESTAURANTES: PROBLEMA SERIO'], .05, 'w', [-.2, 2.6, 0], 2.4, ts - .2], [['LA SOPA NO FUNCIONA 🍲'], ts - .1, 'r', [-.2, 2.6, 0], 2.0, 1]], x: (c, A) => { const T = bajoAgua(c, { col: '#3A9AC0', fog: .05, caus: .2 }); const bowl = new THREE.Mesh(new THREE.SphereGeometry(.16, 20, 10, 0, 6.29, Math.PI / 2, Math.PI / 2), std('#F4F0E4', { side: THREE.DoubleSide })); c.add(bowl); const S = []; for (let i = 0; i < 10; i++) { const g = glowSprite('#E8A040', .14, .9); c.add(g); S.push(g); } return (u) => { T(u); const p = hand(A[0]); bowl.position.set(p.x + .15, p.y + .05, p.z + .1); S.forEach((g, i) => { const f = (u * .4 + i / 10) % 1; g.position.set(p.x + .15 + Math.sin(i * 2) * f * .6, p.y + .15 + f * 1.2, p.z + .1); g.material.opacity = u > ts ? (1 - f) * .9 : 0; }); }; } }; },
  (d, a) => { const ti = R0(a, 'intenta'); return { amb: 'sala', look: UW, A: [UA(YO, -.5, 0, .2, { eyes: [[0, 'look'], [ti + 1, 'flat']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [12, 8], armR: [12, 8], head: 8 }); } })], cam: CG(-.1, 0, 3.4, 1.3), L: [[['CUMPLEAÑOS 🎂'], .05, 'p', [-.1, 2.5, .2], 1.4, ti - .2], [['SOPLA LAS VELAS… 🫧'], ti - .1, 'y', [-.1, 2.5, .2], 1.8, 1]], x: (c, A) => { const T = bajoAgua(c, { col: '#3A9AC0', fog: .05, caus: .2 }); c.add(box(1.0, .75, .7, std('#C8A27A'), .5, .375, .2)); tarta(c, [.5, .75, .2]); const B = burbujas(c, 14, .08); return (u, cam) => { T(u); const p = boca(A[0]); B(u, [p[0] + .3 + ((u * 2) % 1) * .3, p[1] - .1, p[2]], cam, u > ti ? 1 : 0, 2.2, 1.2); }; } }; }]);
// 72. Y tu madre sigue gritando lo mismo, pero cambiado. "¡Sal ya del mar, que se enfría la cena!"
E(72, (d, a) => { const ts = R0(a, 'sal'); return { ...CASA({ noche: false }), A: [UA(MADRE, .2, 0, .4, { eyes: [[0, 'flat']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [12, 8], armR: [60 + Math.sin(u * 8) * 10, 80] }); } })], cam: CG(.4, .4, 3.8, 1.3),
  L: [[['TU MADRE, IGUAL QUE SIEMPRE'], .1, 'w', [.4, 2.6, .4], 2.4, ts - .2]], H: [[['¡SAL YA DEL MAR,', 'QUE SE ENFRÍA LA CENA!'], ts - .1, [1.35, 2.2, .4], 1.7, 1e9, 52]] }; });
// 73. Y aquí viene algo que casi nadie piensa. Ese oxígeno que respiras con tus branquias… ¿de dónde sale?
E(73, (d, a) => { const te = R0(a, 'ese'), td = R0(a, 'donde'); return { ...SUB(0), A: [UA(YO, 0, .6, 0, { eyes: [[0, 'look'], [td, 'wide']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [12, 8], armR: [140, 150], head: 8 }); } })], cam: CU(0, .6, 3.8),
  L: [[['ALGO QUE CASI NADIE PIENSA 🤔'], .1, 'w', LU(0, .6), 2.4, te - .2], [['¿DE DÓNDE SALE EL OXÍGENO? 💨'], td - .6, 'y', LU(0, .6), 2.5, 1]] }; });
// 74. Una parte enorme del oxígeno del planeta la fabrica el propio océano… alrededor de la mitad. Y casi todo… el plancton.
E(74, (d, a) => { const tm = R0(a, 'mitad'), tp = R0(a, 'plancton'); return { ...SUB(0), A: [], cam: [[-.5, 1.8, 3.2], [0, 1.6, 0], [.4, 1.75, 2.6], [0, 1.6, 0]],
  L: [[['EL OCÉANO FABRICA OXÍGENO 🌊'], .1, 'w', [0, 2.6, 0], 2.4, tm - .2], [['~ LA MITAD DEL PLANETA 🌍'], tm - .1, 'y', [0, 2.6, 0], 2.2, tp - .2], [['GRACIAS AL PLANCTON 🦠'], tp - .1, 'b', [0, 2.6, 0], 2.0, 1]], x: (c) => { const R = rng(5); const G = []; for (let i = 0; i < 70; i++) { const g = glowSprite(i % 3 ? '#9AFF9A' : '#7AF0D8', .06 + R() * .07, .9); c.add(g); G.push([g, (R() - .5) * 4, .6 + R() * 2.2, (R() - .5) * 2, R() * 6]); } return (u) => G.forEach(([g, x, y, z, ph]) => { g.position.set(x + Math.sin(u * .5 + ph) * .1, y + Math.sin(u * .7 + ph) * .08, z); g.material.opacity = (.5 + .4 * Math.sin(u * 2 + ph)) * smooth(0, 1, u); }); } }; });
// 75. Así que, si queremos vivir ahí abajo, más nos vale cuidar el mar. Porque es, literalmente, nuestro aire.
E(75, (d, a) => { const tc = R0(a, 'cuidar'), ta = R0(a, 'aire'); return { ...SUB(0), A: [UA(YO, -.5, .6, 0, { eyes: [[0, 'happy']] }), UA(CRUSH, .5, .6, 0, { eyes: [[0, 'happy']], ph: 2 })], cam: CU(0, .6, 4.2),
  L: [[['CUIDA EL MAR 💙'], tc - .1, 'b', LU(0, .6), 1.5, ta - .5], [['ES NUESTRO AIRE 🫧'], ta - .6, 'y', LU(0, .6), 1.7, 1]] }; });
// 76. Capítulo ocho. Tu crush.
CAP(76, 'OCHO', 'TU CRUSH 💘', 'submar', { dusk: true });
// 77. Una tarde, tu crush te escribe en una pizarra de plástico. "¿Bajamos a ver el atardecer desde abajo?" Sí. Desde abajo.
E(77, (d, a) => { const tb = R0(a, 'bajamos'), ts = R0(a, 'si', tb + 1), ta = R0(a, 'abajo', ts); return { ...SUB(0, { dusk: true }), look: DUSK, A: [UA(CRUSH, .6, .6, 0, { eyes: [[0, 'happy']], pose: (k, u) => { flotaA(k, u); k.pose({ armL: [70, 60], armR: [70, 60], bob: Math.sin(u * 1.6) * .04 }); } }), UA(YO, -.7, .6, .2, { eyes: [[0, 'look'], [ts, 'happy']] })], cam: CU(0, .6, 4.0),
  L: [[['UNA PIZARRA DE PLÁSTICO'], .1, 'w', LU(0, .6), 2.0, tb - .2], [['¡SÍ!'], ts - .1, 'y', [-.7, 2.85, .2], .7], [['DESDE ABAJO 🌅'], ta - .1, 'p', [-.7, 2.85, .2], 1.4, 1]], x: (c, A) => { const s = screen(c, ['¿BAJAMOS A VER EL', 'ATARDECER DESDE ABAJO?'], .95, .5, { bg: '#FBF7EC', fg: '#C9361F', size: 60, font: 'Caveat', w: 1024, h: 540 }); s.traverse((m) => { if (m.material) { m.material.fog = false; m.material.toneMapped = false; if (m.material.color) m.material.color.set('#C8C8C8'); m.material.needsUpdate = true; } }); return (u, cam) => { const v = new THREE.Vector3(); A[0].torso.getWorldPosition(v); s.position.set(v.x, v.y - .05, v.z + .15); s.visible = u > tb - .4; pointer(s, cam); }; } }; });
// 78. Os sentáis en la arena, a cinco metros. Arriba, la superficie se pone naranja. Los rayos de luz bailan. Un banco de peces pasa por encima, como una nube plateada.
E(78, (d, a) => { const ta = R0(a, 'arriba'), tr = R0(a, 'rayos'), tb = R0(a, 'banco'); return { ...SUB(0, { dusk: true }), look: DUSK, A: [SAU(YO, -.4, 0, { eyes: [[0, 'look'], [ta, 'happy']] }), SAU(CRUSH, .4, 0, { eyes: [[0, 'happy']] })], cam: [[0, 1.0, 3.6], [0, 1.0, 0], [0, 1.5, 3.4], [0, 2.4, -1]],
  L: [[['A 5 METROS'], .1, 'w', [0, 1.85, 0], 1.1, ta - .2], [['LA SUPERFICIE, NARANJA 🌅'], ta - .1, 'y', [0, 3.4, -1], 2.2, tb - .2], [['UNA NUBE PLATEADA 🐟'], tb - .1, 'b', [0, 3.4, -1], 1.9, 1]], x: (c) => { const F = cruzan(c, 40, 3.2, -1.5, -7, 7, tb - .5, d + 1, { col: PLATA, w: 3, h: .7, dz: 1.5, s: .22 }); return (u, cam) => F(u, cam); } }; });
// 79. Y ella te coge de la mano. Y tú… sueltas tantas burbujas de los nervios que parece un jacuzzi. Ella se ríe. Y sus burbujas suben al lado de las tuyas.
E(79, (d, a) => { const ty = R0(a, 'tu'), tj = R0(a, 'jacuzzi'), tr = R0(a, 'rie'), ts = R0(a, 'suben'); return { ...SUB(0, { dusk: true }), look: DUSK, A: [SAU(YO, -.3, 0, { eyes: [[0, 'look'], [ty, 'wide']], pose: (k) => k.pose({ armL: [12, 8], armR: [40, 0] }) }), SAU(CRUSH, .3, 0, { eyes: [[0, 'happy'], [tr, 'shut']], pose: (k, u) => k.pose({ armL: [40, 0], armR: [12, 8], bob: u > tr ? Math.abs(Math.sin(u * 12)) * .02 : 0 }) })], cam: [[0, 1.1, 2.6], [0, .95, 0], [0, 1.1, 2.3], [0, .95, 0]],
  L: [[['TE COGE DE LA MANO 💘'], .1, 'p', [0, 1.75, 0], 1.8, ty - .2], [['MODO JACUZZI 🫧'], tj - .3, 'b', [0, 1.75, 0], 1.5, tr - .2], [['SE RÍE 😄'], tr - .1, 'y', [0, 1.75, 0], 1.0, 1]], x: (c, A) => { const B = burbujas(c, 30, .09); const B2 = burbujas(c, 10, .07); const r = rubor(A[0]); return (u, cam) => { const on = u > ty ? 1 : 0; B(u * 1.6, boca(A[0]), cam, on, 1.8, 1.8); B2(u, boca(A[1]), cam, u > tr ? 1 : 0, 1.2, 1.8); r(smooth(ty, ty + .6, u)); }; } }; });
// 80. Es el mejor día de tu vida. Debajo del agua.
E(80, (d, a) => { const td = R0(a, 'debajo'); return { ...SUB(0, { dusk: true }), look: DUSK, A: [SAU(YO, -.3, 0, { eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [40, 0] }) }), SAU(CRUSH, .3, 0, { eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [40, 0], armR: [12, 8] }) })], cam: [[0, 1.3, 3.0], [0, 1.0, 0], [0, 1.9, 5.2], [0, 1.6, 0]],
  L: [[['EL MEJOR DÍA DE TU VIDA ✨'], .1, 'y', [0, 1.85, 0], 2.1, 1], [['DEBAJO DEL AGUA 🌊'], td - .1, 'b', [0, 2.35, 0], 1.6, 1]], x: (c) => { const h = corazonVivo(c); return (u) => h(u, [0, 1.35, .1], smooth(.3, .8, u)); } }; });
// 81. Ah, y una cosa más.
E(81, (d, a) => ({ ...CASA(), A: [YO({ x: 1.4, z: .4, eyes: [[0, 'look']], pose: (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 3)); k.pose(); } })], cam: [[-.5, 1.7, 5.0], [.4, 1.5, -1], [-.2, 1.65, 4.6], [.4, 1.5, -1]], L: [[['AH, Y UNA COSA MÁS…'], .1, 'w', [.4, 2.75, -.5], 1.9, 1]] }));
// 82. Esa noche, ya en tu casa submarina, oyes un ruido en el ventanal. Toc. Toc. Te acercas.
E(82, (d, a) => { const tt = R0(a, 'toc'), t2 = R0(a, 'toc', tt + .2), ta = R0(a, 'acercas'); return { ...CASA(), A: [YO({ x: 1.4, z: .4, eyes: [[0, 'look'], [tt, 'wide']], move: (u) => [lerp(1.4, .5, smooth(ta - .2, d, u)), 0, lerp(.4, -1.4, smooth(ta - .2, d, u))], pose: (k, u) => { branq(k)(.5 + .5 * Math.sin(u * 3)); if (u > ta - .2) k.walk(u, .7); else k.pose(); } })], cam: [[-.8, 1.7, 5.2], [.4, 1.5, -1.5], [-.4, 1.65, 4.4], [.4, 1.5, -1.8]],
  L: [[['TU CASA SUBMARINA 🏠'], .1, 'w', [0, 2.85, -1], 2.0, tt - .2], [['TOC'], tt - .05, 'y', [-.6, 2.2, -2.2], .6, 1], [['TOC'], t2 - .05, 'y', [.9, 2.35, -2.2], .6, 1]], shake: (u) => ((u > tt && u < tt + .15) || (u > t2 && u < t2 + .15) ? .015 : 0) }; });
// 83. Fuera hay un pez. Un pez pequeño, naranja. Pegado al cristal. Mirándote.
E(83, (d, a) => { const tp = R0(a, 'pegado'), tm = R0(a, 'mirandote'); return { ...CASA(), A: [YO({ x: -.6, z: -.9, eyes: [[0, 'wide']], pose: (k) => { branq(k)(.6); k.pose(); } })], cam: [[-1.6, 1.8, 1.4], [.3, 1.7, -2.5], [-1.3, 1.78, 1.0], [.3, 1.7, -2.5]],
  L: [[['UN PEZ NARANJA 🐠'], .1, 'y', [.3, 2.4, -2.2], 1.5, tp - .2], [['PEGADO AL CRISTAL'], tp - .1, 'w', [.3, 2.4, -2.2], 1.6, tm - .2], [['MIRÁNDOTE 👀'], tm - .1, 'r', [.3, 2.4, -2.2], 1.2, 1]], x: (c) => { const F = pecesVentana(c, 1, 0, 1, { s: .5, x0: .3 }); return (u, cam) => F(u, cam); } }; });
// 84. Y detrás de él llegan más. Y más. Y más. Cientos de peces. Pegados al cristal.
E(84, (d, a) => { const tc = R0(a, 'cientos'); return { ...CASA(), A: [YO({ x: -.2, z: .6, eyes: [[0, 'wide']], pose: (k) => { branq(k)(.7); k.pose({ armL: [30, 50], armR: [30, 50] }); } })], cam: [[0, 1.75, 5.6], [0, 1.6, -2.4], [0, 1.7, 5.0], [0, 1.6, -2.4]], f: [[0, 7.5]], range: 6,
  L: [[['Y MÁS…'], .2, 'w', [0, 2.95, -1], 1.0, tc - .2], [['CIENTOS DE PECES 🐟🐠🐡'], tc - .1, 'y', [0, 2.95, -1], 2.2, 1]], x: (c) => { const F = pecesVentana(c, 90, 0, tc + .5, { s: .42, x0: .3 }); return (u, cam) => F(u, cam); } }; });
// 85. Mirando cómo cenas. Cómo te lavas los dientes. Cómo te pones el pijama.
ES(85, ['lavas', 'pones'], [(d, a) => ({ ...CASA(), A: [YO({ x: 1.4, z: .8, eyes: [[0, 'happy']], pose: (k, u) => { branq(k)(.6); k.pose({ armL: [12, 8], armR: [70 + Math.sin(u * 6) * 15, 90] }); } })], cam: [[2.4, 1.6, 3.6], [.6, 1.4, -1.5], [2.2, 1.58, 3.3], [.6, 1.4, -1.5]], L: [[['CÓMO CENAS 🍝'], .05, 'y', [1.4, 2.45, .8], 1.3, 1]], x: (c) => { const F = pecesVentana(c, 90, -1, 0, { s: .42 }); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.18, .15, .03, 20), std('#F4F0E4')); pl.position.set(1.4, .78, .2); c.add(pl); return (u, cam) => F(u + 1, cam); } }),
  (d, a) => ({ ...CASA(), A: [YO({ x: 0, z: .4, eyes: [[0, 'shut']], pose: (k, u) => { branq(k)(.6); k.pose({ armL: [12, 8], armR: [120, 150 + Math.sin(u * 14) * 8] }); } })], cam: CG(0, .4, 3.4, 1.45), L: [[['CÓMO TE LAVAS LOS DIENTES 🪥'], .05, 'b', [0, 2.6, .4], 2.4, 1]], x: (c) => { const F = pecesVentana(c, 90, -1, 0, { s: .42 }); return (u, cam) => F(u + 1, cam); } }),
  (d, a) => ({ ...CASA(), A: [PIJ({ x: 0, z: .4, eyes: [[0, 'flat']], pose: (k, u) => { branq(k)(.6); k.pose({ armL: [150, 150], armR: [12, 8] }); } })], cam: CG(0, .4, 3.8, 1.4), L: [[['CÓMO TE PONES EL PIJAMA 🦖'], .05, 'p', [0, 2.6, .4], 2.4, 1]], x: (c) => { const F = pecesVentana(c, 90, -1, 0, { s: .42 }); return (u, cam) => F(u + 1, cam); } })]);
// 86. Y entonces lo entiendes. Durante siglos, nosotros miramos a los peces en las peceras. Ahora, la pecera es tu casa. Y el que está dentro… eres tú.
E(86, (d, a) => { const td = R0(a, 'durante'), ta = R0(a, 'ahora'), te = R0(a, 'eres'); return { ...CASA(), A: [PIJ({ x: 0, z: .3, eyes: [[0, 'look'], [ta, 'wide']], pose: (k) => { branq(k)(.6); k.pose(); } })], cam: [[0, 1.7, 3.6], [0, 1.5, 0], [0, 1.8, -5.6], [0, 1.4, .3]], f: [[0, 3.4], [ta, 3.4], [ta + 2, 4.8]], range: 7, blur: 6,
  L: [[['Y ENTONCES LO ENTIENDES…'], .1, 'w', [0, 2.6, .3], 2.0, td - .2], [['NOSOTROS MIRÁBAMOS PECERAS 🐠'], td - .1, 'y', [0, 2.6, .3], 2.5, ta - .2], [['AHORA, LA PECERA ES TU CASA 🏠'], ta - .1, 'b', [0, 2.6, .3], 2.5, te - .3], [['Y EL QUE ESTÁ DENTRO… ERES TÚ 🫵'], te - .3, 'r', [0, 2.3, -3.35], 1.45, 1]], x: (c) => { const F = pecesVentana(c, 60, -1, 0, { s: .42 }); return (u, cam) => F(u + 1, cam); } }; });

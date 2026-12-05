// "¿Y si tu crush viniera a tu cumpleaños?" — horizontal 1280x720, 545.0 s
import * as THREE from 'three';
import { plano, AMBS, box, std, cut, glowSprite, pointer, canvasTex, lightPanel, smooth, lerp, clamp, rng } from './mundo.js';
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
const Q = (i, fn) => { const a = S[i], b = end(i), d = Math.min(b, 545.0) - a; CENAS.push([(x, y) => plano(x, y, mk(fn(d, a), d)), a, b]); };
const Qt = (a, b, fn) => { const d = Math.min(b, 545.0) - a; CENAS.push([(x, y) => plano(x, y, mk(fn(d, a), d)), a, b]); };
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
const pop = (m, u, a, b = 1e9, cam) => { const k = smooth(a, a + .2, u) * (1 - smooth(b, b + .2, u)); m.visible = k > .01; m.scale.setScalar(Math.max(.001, .5 + .5 * k)); if (cam) pointer(m, cam); };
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

// ===================== ESCENAS 0–42: la invitación, la espera, el efecto foco =====================
const CDIA = { amb: 'cuartoYo', fov: 32, look: { exposure: 1.0, bloom: .3, vig: .55 } };
const CYO = [[.3, 1.6, 3.0], [.3, 1.35, -.4], [.3, 1.58, 2.65], [.3, 1.35, -.4]];
const GRUPO = { name: 'CLASE 2ºB 🎉', hora: '17:02' };
const MSGG = 'El sábado hago fiesta en mi casa. Venid todos. 🎉';
const AULAX = (n = 10) => { const P = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) P.push([-2.4 + i * 1.2 + (r ? .6 : 0), -1.6 - r * 1.0]); return P.slice(0, n); };
// 0. Faltan tres días para tu cumpleaños. Y tienes un plan.
E(0, (d, a) => ({ ...CDIA, A: [YC2({ x: .3, z: -.4, eyes: [[0, 'look'], [R0(a, 'plan'), 'smug']], pose: (k, u) => (u > R0(a, 'plan') ? k.pose({ armL: [12, 8], armR: [100, 40], head: -6 }) : k.pose()) })], cam: CYO,
  L: [[['FALTAN 3 DÍAS'], .05, 'y', [.3, 1.98, -.3], 1.3], [['PARA TU CUMPLE 🎂'], 'cumpleanos', 'p', [.3, 1.98, -.3], 1.5], [['Y TIENES UN PLAN'], 'plan', 'w', [.3, 1.98, -.3], 1.5, 1]] }));
// 1. Vas a invitar a tu crush.
E(1, (d, a) => ({ ...CDIA, A: [YC2({ x: .3, z: -.4, eyes: [[0, 'heart']], pose: (k) => k.pose({ armL: [12, 8], armR: [100, 40] }) })], cam: [[.3, 1.6, 2.6], [.3, 1.4, -.4], [.3, 1.58, 2.3], [.3, 1.4, -.4]],
  P: [[['INVITAR A MI CRUSH ♥'], .05, [-.45, 1.85, -.3], 1.4]], x: (c, A) => { const r = rubor(A[0]); return () => r(.5); } }));
// 2. Pero no puedes invitarla solo a ella. Eso sería demasiado obvio. Así que haces lo único lógico.
E(2, (d, a) => { const to = R0(a, 'obvio'), tl = R0(a, 'logico'); return { ...CDIA, A: [YC2({ x: .3, z: -.4, eyes: [[0, 'look'], [to - .3, 'wide'], [tl - .3, 'smug']], pose: (k, u) => k.pose({ head: u < tl - .5 ? Math.sin(u * 7) * 12 : 0, armL: [12, 8], armR: u > tl - .3 ? [100, 40] : [12, 8] }) })], cam: CYO,
  L: [[['¿SOLO A ELLA?'], .05, 'w', [.3, 1.98, -.3], 1.3], [['DEMASIADO OBVIO'], to - .3, 'r', [.3, 1.98, -.3], 1.6], [['LO ÚNICO LÓGICO…'], tl - .3, 'y', [.3, 1.98, -.3], 1.6, 1]] }; });
// 3. Invitas a toda la clase.
E(3, (d, a) => ({ amb: 'aula', fov: 34, A: AULAX(10).map(([x, z], i) => EXTRA(i, { x, z, eyes: [[0, i % 2 ? 'happy' : 'look']] })), cam: [[0, 2.0, 4.6], [0, 1.2, -1.6], [0, 1.95, 4.1], [0, 1.2, -1.6]],
  L: [[['INVITAS A TODA LA CLASE'], .05, 'y', [0, 2.6, -1.2], 2.4, 1]] }));
// 4. A los veintiocho. Hasta al que se come los lápices.
ES(4, ['hasta'], [
  (d, a) => ({ amb: 'aula', fov: 34, A: AULAX(10).map(([x, z], i) => EXTRA(i, { x, z, eyes: [[0, 'happy']], pose: (k, u) => wave(k, u + i) })), cam: [[0, 2.0, 4.4], [0, 1.2, -1.6], [0, 1.95, 4.0], [0, 1.2, -1.6]],
    x: (c) => { const n = contador(c, [0, 2.6, -1.2], 1.4, (u) => `${Math.round(28 * smooth(0, d * .8, u))} / 28`, { w: 700, h: 200, size: 120 }); return (u, cam) => { n.userData.upd(u); pointer(n, cam); }; } }),
  (d, a) => ({ amb: 'aula', fov: 30, A: [LAPI({ x: 0, z: -.6 })], cam: [[0, 1.6, 2.6], [0, 1.4, -.6], [0, 1.58, 2.3], [0, 1.4, -.6]],
    L: [[['HASTA AL QUE SE COME', 'LOS LÁPICES'], .05, 'w', [0, 1.98, -.5], 1.6, 1]] }),
]);
// 5. Escribes en el grupo: "El sábado hago fiesta en mi casa. Venid todos. 🎉" Y te quedas mirando la pantalla.
E(5, (d, a) => CHATO([['r', MSGG, R0(a, 'sabado') - .2]], GRUPO, null, null, { L: [[['EN EL GRUPO'], .05, 'w', CL, .7], [['…Y MIRAS LA PANTALLA'], 'mirando', 'y', CR, .8, 1]] }));
// 6. Uno pone "¡Voy!". Otro pone "Yo también". Otro manda un pulgar.
E(6, (d, a) => CHATO([['r', MSGG, 0], ['l', 'Pablo: ¡Voy!', R0(a, 'voy') - .2], ['l', 'Lucía: Yo también', R0(a, 'tambien') - .3], ['l', 'Dani: 👍', R0(a, 'pulgar') - .2]], { ...GRUPO, hora: '17:05' }));
// 7. Tu crush no contesta. Un minuto. Diez minutos. Una hora.
E(7, (d, a) => { const tm = R0(a, 'minuto'), td = R0(a, 'diez'), th = R0(a, 'hora'); return { ...NO, ambo: {}, A: [CAMA({ eyes: [[0, 'look'], [th, 'sad']], pose: conMovS })], cam: CB(), look: { bloom: .3, vig: .6 },
  L: [[['TU CRUSH NO CONTESTA'], .05, 'r', [BX, 2.15, BZ], 1.5, 1]], x: (c, A) => { const M = movilM(c, A[0]); const n = contador(c, [BX + 1.05, 1.6, BZ], .8, (u) => (u < td ? '1 MIN' : u < th ? '10 MIN' : '1 HORA'), { w: 520, h: 200, size: 110 }); return (u, cam) => { M(u); n.userData.upd(u); n.visible = u > tm - .1; pointer(n, cam); }; } }; });
// 8. Y entonces, a las doce de la noche, aparece un mensaje. Solo para ti.
E(8, (d, a) => { const tm = R0(a, 'mensaje'); return { ...NO, A: [CAMA({ eyes: [[0, 'shut'], [tm, 'wide']], pose: conMovS })], cam: CB(), look: { bloom: .35, vig: .65 },
  L: [[['SOLO PARA TI'], 'solo', 'p', [BX, 2.3, BZ], 1.1, 1]], x: (c, A) => { const M = movilM(c, A[0]); const h = hora(c, '00:00', .6, [BX + .9, 1.9, BZ]); const z = lab(c, ['BZZZ'], .5, [BX + .5, 1.55, BZ + .2]); return (u, cam) => { M(u); pop(h, u, .05, tm, cam); pop(z, u, tm - .2, tm + 1.2, cam); z.position.x = BX + .5 + Math.sin(u * 60) * .01; }; } }; });
// 9. "¿Puedo llevar algo? 🙂"
E(9, (d, a) => CHP([['l', '¿Puedo llevar algo? 🙂', .05]], null, { hora: '00:00' }));
// 10. En los próximos minutos vas a descubrir…
ES(10, ['crees', 'ridiculo', 'regalo', 'final'], [
  (d, a) => ({ ...FST, A: GUESTS(6), cam: CFW, L: [[['EN LOS PRÓXIMOS MINUTOS…'], .05, 'w', [0, 2.7, -.6], 2.4, 1]], x: (c) => { const F = FX(c); return (u) => F(u); } }),
  (d, a) => ({ ...FST, look: { exposure: .7, vig: .8 }, A: [YC2({ x: 0, z: -.4, eyes: [[0, 'wide']], pose: (k, u) => tiembla(k, u, .4) }), ...GUESTS(6, { still: 1 })], cam: CFM(0, 4.6, 1.3),
    L: [[['¿TODO EL MUNDO TE MIRA?'], .1, 'y', [0, 2.38, -.4], 2.2, 1]], x: (c) => { const F = FX(c); const f = FOCO(c, 0, -.4); return (u) => { F(u); f(1); }; } }),
  (d, a) => ({ ...FST, A: [YC2({ x: 0, z: -.5, eyes: [[0, 'shut']], pose: (k) => { nataK(k); k.pose({ armL: [12, 8], armR: [12, 8] }); } }), EC2({ x: 1.0, z: -.7, eyes: [[0, 'heart']], pose: (k, u) => risa(k, u) })], cam: CFM(.4, 3.4),
    L: [[['¿HACER EL RIDÍCULO…'], .1, 'r', [.4, 2.02, -.5], 1.6], [['…TE HACE GUSTAR MÁS?'], 'gustes', 'p', [.4, 2.02, -.5], 1.9, 1]], x: (c) => { const F = FX(c, { tarta: false }); mancha(c, -.6, .2, 1.2); return (u) => F(u); } }),
  (d, a) => ({ amb: 'gris', fov: 30, A: [], cam: [[0, 1.5, 3.2], [0, 1.2, -.4], [0, 1.5, 2.9], [0, 1.2, -.4]],
    L: [[['CARO'], .1, 'w', [-.9, 1.72, -.3], .7, 1], [['BARATO'], .5, 'p', [.9, 1.72, -.3], .8, 1], [['¿EL MÁS BARATO, EL MEJOR?'], 'barato', 'y', [0, 2.0, -.3], 2.0, 1]],
    x: (c) => { calida(c, [0, 2.6, 2.0], 7, 9); const k = cascosR(c); k.position.set(-.9, 1.25, -.4); const s = sobreD(c); s.position.set(-.9, .85, -.3); const b = bolsita(c, 1.5); b.position.set(.9, .75, -.4); return (u) => { k.rotation.y = Math.sin(u) * .4; b.rotation.y = Math.sin(u * .8) * .3; }; } }),
  (d, a) => ({ amb: 'gris', fov: 28, A: [], cam: [[0, 1.4, 2.6], [0, 1.1, -.4], [0, 1.4, 2.2], [0, 1.1, -.4]], look: { bloom: .5, vig: .65 },
    L: [[['¿QUÉ HABÍA DENTRO DE SU REGALO?'], .2, 'p', [0, 2.0, -.3], 2.4, 1]],
    x: (c) => { calida(c, [0, 2.6, 2.0], 7, 9); const b = bolsita(c, 1.8); b.position.set(0, .7, -.4); const q = lab(c, ['?'], .4, [.35, 1.55, -.2], { bg: '#F2C14E', fg: '#2A2A34', size: 110, w: 260 }); const B = brillos(c, 12, '#FFE9A8'); return (u, cam) => { b.rotation.y = Math.sin(u * .9) * .35; pop(q, u, .6, 1e9, cam); B(u, [0, 1.1, -.3, .6]); }; } }),
]);
// 11. Si te gustan estas historias de "¿y si…?", suscríbete y activa la campanita. Porque este cumpleaños no se te va a olvidar nunca.
E(11, (d, a) => { const tz = R0(a, 'suscribete'), tp = R0(a, 'porque'); return { ...FST, A: [YC2({ x: -.3, z: -.5, eyes: [[0, 'happy']], pose: (k, u) => (u > tz && u < tp ? wave(k, u) : talkP(k, u)) })], cam: CFM(0, 3.4),
  L: [[['NO SE TE VA A OLVIDAR NUNCA'], tp, 'p', [0, 2.05, -.5], 2.2, 1]], x: (c) => { const F = FX(c); const sb = suscribe(1.2); c.add(sb); sb.position.set(.5, 2.1, -.3); return (u, cam) => { F(u); pop(sb, u, tz - .1, tp - .1, cam); }; } }; });
// 12. Vamos allá.
E(12, (d, a) => ({ ...FST, A: [YC2({ x: 0, z: -.5, eyes: [[0, 'happy']], pose: clap })], cam: CFM(0, 3.0), L: [[['¡VAMOS ALLÁ!'], .05, 'y', [0, 2.0, -.5], 1.2, 1]], x: (c) => { const F = FX(c); return (u) => F(u); } }));
// 13. Capítulo uno. La espera.
CAP(13, 1, 'LA ESPERA', 'sala', { wall: '#B8607A' }, [[-1.4, 2.2, 8.5], [0, 1.6, 3.4], [1.4, 2.1, 7.8], [0, 1.6, 3.4]], (c) => { const F = FX(c); return (u) => F(u); });
// 14. Sábado. Seis de la tarde. Tu casa está llena de globos.
E(14, (d, a) => ({ ...FST, A: [], cam: [[-1.5, 2.4, 5.8], [0, 1.6, -1.5], [1.2, 2.2, 5.2], [0, 1.6, -1.5]], L: [[['SÁBADO · 18:00'], .05, 'y', [0, 2.25, .6], 1.4], [['LLENA DE GLOBOS 🎈'], 'globos', 'p', [0, 2.25, .6], 1.7, 1]],
  x: (c) => { const F = FX(c); const R = [racimo(c, -1.7, -1.4, 6, 2.4, 5), racimo(c, -3.0, -1.0, 5, 2.2, 2), racimo(c, 3.2, -.8, 5, 2.2, 6)]; return (u) => { F(u); R.forEach((r) => r(u)); }; } }));
// 15. Tu madre ha hecho tortilla para cuarenta personas.
E(15, (d, a) => ({ ...FST, A: [MAMI({ x: .4, z: -1.3, pose: hold })], cam: [[.9, 1.7, 1.8], [1.1, 1.1, -2.0], [.9, 1.65, 1.5], [1.1, 1.1, -2.0]],
  L: [[['TORTILLA PARA 40'], 'tortilla', 'y', [.9, 1.85, -1.6], 1.2, 1]], x: (c) => { const F = FX(c, { tarta: false }); [[.85, -1.95], [1.35, -2.25], [1.75, -1.9]].forEach(([x, z]) => tortilla(c, x, z, .24)); return (u) => F(u); } }));
// 16. Tu padre ha puesto música de los años ochenta.
E(16, (d, a) => ({ ...FST, look: { bloom: .5 }, A: [PAPA({ x: 0, z: -.8, pose: (k, u) => dance(k, u, 1.2) })], cam: CFM(0, 3.4, 1.3),
  L: [[['MÚSICA DE LOS 80'], 'musica', 'p', [0, 2.35, -.7], 1.5, 1]], x: (c, A) => { const F = FX(c); const D = DISCO(c); const n = notas(c, 7); return (u, cam) => { F(u); D(u); n(u, A[0].root.position, cam); }; } }));
// 17. Y tu abuela ha sacado el álbum de fotos de cuando eras bebé.
E(17, (d, a) => ({ ...FST, A: [ABUE({ x: -1.0, ...SOFF, pose: (k) => { sitP(k); hold(k); } })], cam: [[-1.0, 1.4, 1.2], [-1.0, 1.05, -2.2], [-1.0, 1.38, .9], [-1.0, 1.05, -2.2]],
  L: [[['EL ÁLBUM DE FOTOS'], 'album', 'y', [-1.0, 1.85, -2.0], 1.3], [['DE CUANDO ERAS BEBÉ'], 'bebe', 'r', [-1.0, 1.85, -2.0], 1.5, 1]], x: (c) => { const F = FX(c); const al = album(c, .55); al.position.set(-1.0, .78, -1.75); al.rotation.x = -.3; return (u) => F(u); } }));
// 18. "¡Abuela, guarda eso!" "Pero si estabas monísimo en la bañera."
E(18, (d, a) => { const tp = R0(a, 'pero'); return { ...FST, A: [ABUE({ x: -1.35, ...SOFF, pose: (k) => { sitP(k); hold(k); } }), YC2({ x: -.1, z: -1.6, eyes: [[0, 'wide'], [tp, 'shut']], pose: (k, u) => (u < tp ? k.pose({ armL: [12, 8], armR: [110 + Math.sin(u * 12) * 15, 40], lean: -6 }) : cojinCara(k)) })], cam: [[-.7, 1.55, 1.6], [-.7, 1.15, -2.0], [-.7, 1.5, 1.3], [-.7, 1.15, -2.0]],
  H: [[['¡ABUELA, GUARDA ESO!'], .05, [.3, 1.88, -1.5], 1.3, tp - .1, 54], [['¡ESTABAS MONÍSIMO', 'EN LA BAÑERA!'], tp, [-1.45, 1.78, -1.9], 1.25, 1e9, 52]],
  x: (c, A) => { const F = FX(c); const al = album(c, .55); const r = rubor(A[1]); return (u, cam) => { F(u); al.position.set(-1.35, lerp(.78, 1.25, smooth(tp, tp + .4, u)), -1.75); al.rotation.x = lerp(-.3, 0, smooth(tp, tp + .4, u)); al.scale.setScalar(lerp(1, 1.5, smooth(tp, tp + .4, u))); r(smooth(tp, tp + .5, u)); }; } }; });
// 19. Suena el timbre. Corres a la puerta. Son tus primos.
E(19, (d, a) => { const tc = R0(a, 'corres'), tp = R0(a, 'primos'); return { ...PTA, A: [YC2({ x: -.9, z: -1.6, eyes: [[0, 'wide'], [tp, 'flat']], ...camina(-2.4, -.9, .2, -1.6, tc - .2, tc + 1.0) }), ...(true ? [PRIMO({ x: -.2, z: -2.45 }), PRIMA({ x: .3, z: -2.5, eyes: [[0, 'happy']] })] : [])], cam: CPT,
  L: [[['CORRES A LA PUERTA'], tc, 'w', [0, 2.42, -2.3], 1.6], [['SON TUS PRIMOS'], tp - .1, 'y', [0, 2.42, -2.3], 1.4, 1]],
  x: (c, A) => { const p = PUERTA(c, 0); const dg = DING(c, [-1.4, 2.15, -2.2]); return (u, cam) => { p.userData.set(smooth(tp - .7, tp - .1, u)); A[1].root.visible = A[2].root.visible = u > tp - .5; dg(u, cam); }; } }; });
// 20. Suena otra vez. Corres. Es el vecino, que se queja de la música.
E(20, (d, a) => { const tv = R0(a, 'vecino'), tq = R0(a, 'queja'); return { ...PTA, A: [YC2({ x: -.9, z: -1.6, eyes: [[0, 'wide'], [tv, 'sad']], ...camina(-2.4, -.9, .2, -1.6, .3, 1.4) }), VECINO({ x: 0, z: -2.45, eyes: [[0, 'flat']], pose: (k, u) => k.pose({ armL: [12, 8], armR: u > tq ? [100 + Math.sin(u * 10) * 20, 40] : [12, 8] }) })], cam: CPT,
  L: [[['ES EL VECINO'], tv - .1, 'w', [0, 2.42, -2.3], 1.3]], H: [[['¡ESA MÚSICA!'], tq, [.8, 2.05, -2.3], 1.2, 1e9, 60]],
  x: (c, A) => { const p = PUERTA(c, 0); const dg = DING(c, [-1.4, 2.15, -2.2]); return (u, cam) => { p.userData.set(smooth(tv - .7, tv - .1, u)); A[1].root.visible = u > tv - .5; dg(u, cam); }; } }; });
// 21. Suena otra vez. El que se come los lápices.
E(21, (d, a) => { const tl = R0(a, 'que'); return { ...PTA, A: [YC2({ x: -.9, z: -1.6, eyes: [[0, 'wide'], [tl, 'flat']] }), LAPI({ x: 0, z: -2.45 })], cam: CPT,
  L: [[['EL DE LOS LÁPICES'], tl, 'w', [0, 2.42, -2.3], 1.5, 1]],
  x: (c, A) => { const p = PUERTA(c, 0); const dg = DING(c, [-1.4, 2.15, -2.2]); return (u, cam) => { p.userData.set(smooth(tl - .6, tl, u)); A[1].root.visible = u > tl - .4; dg(u, cam); }; } }; });
// 22. Siete de la tarde. La casa está llena. Todo el mundo se lo está pasando genial.
E(22, (d, a) => ({ ...FST, look: { bloom: .45 }, A: [...GUESTS(8), PAPA({ x: .2, z: .2, pose: (k, u) => dance(k, u, 1.2) }), ABUE({ x: -1.4, ...SOFF, pose: (k, u) => { sitP(k); clap(k, u); } }), LAPI({ x: 1.0, z: -1.2 })], cam: [[0, 2.6, 6.0], [0, 1.1, -1.0], [0, 2.4, 5.4], [0, 1.1, -1.0]],
  L: [[['19:00'], .05, 'y', [0, 2.6, -1.0], .9], [['LA CASA ESTÁ LLENA'], 'llena', 'w', [0, 2.6, -1.0], 1.9], [['¡TODOS LO PASAN GENIAL!'], 'genial', 'p', [0, 2.6, -1.0], 2.2, 1]],
  x: (c, A) => { const F = FX(c); const D = DISCO(c); return (u) => { F(u); D(u); }; } }));
// 23. Menos tú. Tú miras la puerta cada diez segundos.
E(23, (d, a) => { const tm = R0(a, 'miras'); return { ...PTA, A: [YC2({ x: 1.2, z: -.8, eyes: [[0, 'sad'], [tm, 'lookl']], pose: (k, u) => k.pose({ head: u > tm ? 18 : 0 }) })], cam: [[1.9, 1.65, 2.6], [.8, 1.4, -1.0], [1.8, 1.62, 2.3], [.8, 1.4, -1.0]],
  L: [[['MENOS TÚ'], .05, 'r', [1.2, 2.0, -.7], .9], [['CADA 10 SEGUNDOS'], 'cada', 'w', [1.2, 2.0, -.7], 1.4, 1]],
  x: (c) => { PUERTA(c, 0); const n = contador(c, [-.1, 1.4, -2.3], .7, (u) => `${String(Math.floor(u * 3) % 60).padStart(2, '0')} s`, { w: 400, h: 180, size: 110 }); return (u, cam) => { n.userData.upd(u); n.visible = u > tm; }; } }; });
// 24. Ella no ha venido.
E(24, (d, a) => ({ ...FST, A: [YC2({ x: 0, z: -.5, eyes: [[0, 'sad']], pose: (k) => k.pose({ head: -10, armL: [8, 6], armR: [8, 6] }) })], cam: CFM(0, 2.6, 1.4), look: { exposure: .9, vig: .7 },
  L: [[['ELLA NO HA VENIDO'], .05, 'r', [0, 2.15, -.5], 1.6, 1]], x: (c) => { const F = FX(c); return (u) => F(u); } }));
// 25. Y justo cuando piensas que ya no va a venir… Suena el timbre.
E(25, (d, a) => { const tt = R0(a, 'timbre'); return { ...FST, A: [YC2({ x: 0, z: -.5, eyes: [[0, 'sad'], [tt, 'wide']], move: (u) => [0, u > tt && u < tt + .4 ? Math.sin((u - tt) / .4 * Math.PI) * .15 : 0, -.5], pose: (k, u) => k.pose({ head: u < tt ? -10 : 0, armL: u > tt ? [60, 30] : [8, 6], armR: u > tt ? [60, 30] : [8, 6] }) })], cam: CFM(0, 2.8, 1.4), lookFn: (u) => ({ exposure: u < tt ? .9 : 1.05, vig: u < tt ? .7 : .55 }),
  P: [[['YA NO VA A VENIR…'], .05, [-.6, 1.85, -.5], 1.3]], x: (c) => { const F = FX(c); const dg = DING(c, [.7, 2.2, -.4]); return (u, cam) => { F(u); dg(u, cam, tt); }; } }; });
// 26. Capítulo dos. Todos te miran.
CAP(26, 2, 'TODOS TE MIRAN', 'sala', { wall: '#B8607A', win: false }, [[-1.4, 2.2, 8.5], [0, 1.6, 3.4], [1.4, 2.1, 7.8], [0, 1.6, 3.4]], (c) => { PUERTA(c, 0); return () => {}; });
// 27. Abres la puerta. Y ahí está.
E(27, (d, a) => { const ta = R0(a, 'ahi'); return { ...PTA, look: { bloom: .5 }, A: [YC2({ x: -.95, z: -1.6, eyes: [[0, 'look'], [ta, 'heart']] }), EC2({ x: 0, z: -2.45, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [40, 20] }) })], cam: [[.2, 1.7, 2.8], [-.3, 1.35, -2.2], [.1, 1.6, 2.0], [-.3, 1.35, -2.2]],
  L: [[['Y AHÍ ESTÁ'], ta - .1, 'p', [-.3, 2.35, -2.2], 1.0, 1]], x: (c, A) => { const p = PUERTA(c, 0); const b = bolsita(c, .9); const B = brillos(c, 12, '#FFE9A8'); return (u, cam) => { p.userData.set(smooth(.1, .9, u)); naMao(b, A[1], -.28); B(u, [0, 1.5, -2.3, .7], smooth(ta - .2, ta + .3, u)); }; } }; });
// 28. Con una bolsita de papel en la mano.
E(28, (d, a) => ({ ...PTA, A: [EC2({ x: 0, z: -2.45, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [55, 20] }) })], cam: [[.35, 1.25, -.4], [.1, 1.0, -2.4], [.3, 1.22, -.7], [.1, 1.0, -2.4]],
  L: [[['UNA BOLSITA DE PAPEL'], 'bolsita', 'y', [-.3, 1.32, -2.2], .8, 1]], x: (c, A) => { PUERTA(c, 1); const b = bolsita(c, .9); return () => naMao(b, A[0], -.28); } }));
// 29. "Perdón por llegar tarde. Felicidades."
E(29, (d, a) => ({ ...PTA, A: [YC2({ x: -.75, z: -1.7, eyes: [[0, 'heart']] }), EC2({ x: .1, z: -2.45, eyes: [[0, 'happy']], pose: (k, u) => k.pose({ armL: [12, 8], armR: [55, 20], head: Math.sin(u * 3) * 4 }) })], cam: [[-.2, 1.6, 1.2], [-.3, 1.4, -2.2], [-.2, 1.58, .9], [-.3, 1.4, -2.2]],
  H: [[['PERDÓN POR', 'LLEGAR TARDE'], .05, [.55, 2.05, -2.2], .9, R0(a, 'felicidades') - .1, 52], [['¡FELICIDADES!'], 'felicidades', [.55, 2.05, -2.2], .9, 1e9, 60]], x: (c, A) => { PUERTA(c, 1); const b = bolsita(c, .9); const r = rubor(A[0]); return () => { naMao(b, A[1], -.28); r(.45); }; } }));
// 30. Tú dices: "Gracias, igualmente."
E(30, (d, a) => { const ti = R0(a, 'igualmente'); return { ...PTA, A: [YC2({ x: -.75, z: -1.7, eyes: [[0, 'happy'], [ti + .4, 'wide']], pose: talkP }), EC2({ x: .1, z: -2.45, eyes: [[0, 'happy'], [ti + .5, 'look']], pose: (k) => k.pose({ armL: [12, 8], armR: [55, 20] }) })], cam: [[-.2, 1.6, 1.2], [-.3, 1.4, -2.2], [-.2, 1.58, .9], [-.3, 1.4, -2.2]],
  H: [[['GRACIAS,', 'IGUALMENTE'], 'gracias', [-.75, 2.08, -1.7], .8, 1e9, 56]], x: (c, A) => { PUERTA(c, 1); const b = bolsita(c, .9); return () => naMao(b, A[1], -.28); } }; });
// 31. ¿Igualmente? ¡Si no es su cumpleaños!
E(31, (d, a) => ({ amb: 'gris', fov: 30, A: [YC2({ x: 0, z: -.4, eyes: [[0, 'shut']], pose: (k) => k.pose({ armL: [12, 8], armR: [125, 150], head: -8 }) })], cam: [[0, 1.6, 2.6], [0, 1.4, -.4], [0, 1.58, 2.3], [0, 1.4, -.4]],
  L: [[['¿IGUALMENTE?'], .05, 'r', [0, 1.95, -.3], 1.2], [['¡SI NO ES SU CUMPLEAÑOS!'], 'si', 'w', [0, 1.95, -.3], 1.9, 1]], shake: (u) => (u < .4 ? .01 : 0) }));
// 32. Te pones rojo. Muy rojo. Y estás seguro de que toda la fiesta lo ha visto. De que todos están hablando de ti.
ES(32, ['estas'], [
  (d, a) => ({ ...PTA, A: [YC2({ x: 0, z: -1.4, eyes: [[0, 'wide']], pose: (k, u) => tiembla(k, u, .4) })], cam: [[0, 1.55, .9], [0, 1.5, -1.4], [0, 1.55, .6], [0, 1.5, -1.4]],
    L: [[['ROJO'], .05, 'r', [-.55, 1.95, -1.3], .55], [['MUY ROJO'], 'muy', 'r', [.55, 1.95, -1.3], .8, 1]], x: (c, A) => { PUERTA(c, 1); const r = rubor(A[0]); return (u) => r(smooth(0, d * .6, u) * 1.3); } }),
  (d, a) => { const th = R0(a, 'hablando'); return { ...FST, look: { exposure: .75, vig: .78 }, A: [YC2({ x: 0, z: -.3, eyes: [[0, 'wide']], pose: (k, u) => tiembla(k, u, .5) }), ...GUESTS(8, { still: 1, eyes: [[0, 'look']] })], cam: CFM(0, 5.0, 1.3),
    L: [[['TODA LA FIESTA LO HA VISTO'], .05, 'r', [0, 2.65, -.4], 2.4], [['TODOS HABLAN DE TI'], th - .1, 'y', [0, 2.65, -.4], 1.9, 1]], x: (c, A) => { const F = FX(c); const f = FOCO(c, 0, -.3); const r = rubor(A[0]); return (u) => { F(u); f(1); r(1); }; } }; },
]);
// 33. Y aquí la ciencia tiene algo que contarte.
E(33, (d, a) => ({ amb: 'lab', fov: 32, A: [PROF({ x: .7, z: -.6, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [130, 30] }) })], cam: [[0, 1.6, 3.6], [0, 1.4, -.6], [0, 1.58, 3.2], [0, 1.4, -.6]],
  L: [[['LA CIENCIA TIENE ALGO', 'QUE CONTARTE'], .1, 'y', [-.5, 2.2, -.5], 2.0, 1]] }));
// 34. En el año dos mil, unos psicólogos de la Universidad de Cornell, en Estados Unidos, con Thomas Gilovich, hicieron un experimento muy gracioso.
E(34, (d, a) => ({ amb: 'lab', fov: 32, A: [PROF({ x: -.7, z: -.6, eyes: [[0, 'happy']], pose: hold }), PROF({ x: .7, z: -.7, tint: '#D8E2F0', eyes: [[0, 'look']], pose: talkP })], cam: [[0, 1.6, 3.8], [0, 1.4, -.6], [0, 1.58, 3.4], [0, 1.4, -.6]],
  L: [[['AÑO 2000'], .05, 'y', [0, 2.35, -.5], 1.0], [['CORNELL · EE. UU.'], 'cornell', 'w', [0, 2.35, -.5], 1.6], [['THOMAS GILOVICH'], 'thomas', 'p', [0, 2.35, -.5], 1.6], [['UN EXPERIMENTO MUY GRACIOSO'], 'experimento', 'y', [0, 2.35, -.5], 2.4, 1]] }));
// 35. Le pusieron a unos estudiantes una camiseta bastante vergonzosa… Y les hicieron entrar en una sala llena de gente.
ES(35, ['hicieron'], [
  (d, a) => { const tc = R0(a, 'camiseta'); return { amb: 'gris', fov: 30, A: [EXTRA(1, { x: 0, z: -.3, eyes: [[0, 'look'], [tc + .4, 'wide']], pose: (k, u) => { if (u > tc) cantOn(k); k.pose({ armL: [12, 8], armR: [12, 8] }); } }), PROF({ x: -1.5, z: -.5, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [80, 20] }) })], cam: [[-.4, 1.6, 3.4], [-.4, 1.3, -.4], [-.3, 1.55, 3.0], [-.2, 1.3, -.4]],
    L: [[['UNA CAMISETA MUY VERGONZOSA'], tc, 'r', [-.2, 2.05, -.2], 2.2], [['UN CANTANTE PASADO DE MODA'], 'cantante', 'w', [-.2, 2.05, -.2], 2.1, 1]] }; },
  (d, a) => { const P = [[-2.0, -1.4], [-1.2, -1.8], [-.4, -2.0], [.6, -1.9], [1.5, -1.6], [2.3, -1.2], [-2.6, -.6], [2.8, -.5]]; return { amb: 'aula', fov: 34, A: [EXTRA(1, { x: 0, z: .4, eyes: [[0, 'wide']], move: (u) => [lerp(-3.6, 0, smooth(0, 2.2, u)), 0, .4], pose: (k, u) => { cantOn(k); if (u < 2.2) k.walk(u * 2); else k.pose({ head: -8 }); } }), ...P.map(([x, z], i) => EXTRA(i + 2, { x, z, eyes: [[0, i % 2 ? 'look' : 'lookl']] }))], cam: [[0, 2.2, 5.2], [0, 1.2, -.8], [0, 2.1, 4.7], [0, 1.2, -.8]],
    L: [[['UNA SALA LLENA DE GENTE'], 'sala', 'y', [0, 2.8, -.8], 2.2, 1]] }; },
]);
// 36. Luego les preguntaron: "¿Cuántas personas crees que se han fijado en tu camiseta?"
E(36, (d, a) => ({ amb: 'gris', fov: 30, A: [EXTRA(1, { x: .6, z: -.3, eyes: [[0, 'look']], pose: (k) => { cantOn(k); k.pose({ head: 8 }); } }), PROF({ x: -.7, z: -.4, eyes: [[0, 'look']], pose: talkP })], cam: [[0, 1.6, 3.2], [0, 1.35, -.4], [0, 1.58, 2.85], [0, 1.35, -.4]],
  H: [[['¿CUÁNTOS SE HAN FIJADO', 'EN TU CAMISETA?'], 'cuantas', [-.55, 1.92, -.3], 1.5, 1e9, 50]] }));
// 37. Ellos pensaban que, más o menos, la mitad.
E(37, (d, a) => ({ amb: 'gris', fov: 30, A: [EXTRA(1, { x: -1.1, z: -.3, eyes: [[0, 'wide']], pose: (k) => { cantOn(k); k.pose(); } })], cam: [[0, 1.6, 3.4], [0, 1.45, -.4], [0, 1.58, 3.1], [0, 1.45, -.4]],
  x: (c) => { const b = barrasP(c, [.6, 1.5, -.3], 1.9, [['LO QUE CREÍAN', .5, '#E8667F', R0(a, 'mitad') - .4]], { title: '¿CUÁNTOS SE FIJARON?' }); return (u) => b.userData.upd(u); } }));
// 38. ¿Y en realidad? Más o menos, una de cada cuatro.
E(38, (d, a) => ({ amb: 'gris', fov: 30, A: [EXTRA(1, { x: -1.1, z: -.3, eyes: [[0, 'wide'], [R0(a, 'cuatro'), 'happy']], pose: (k) => { cantOn(k); k.pose(); } })], cam: [[0, 1.6, 3.4], [0, 1.45, -.4], [0, 1.58, 3.1], [0, 1.45, -.4]],
  x: (c) => { const b = barrasP(c, [.6, 1.5, -.3], 1.9, [['LO QUE CREÍAN', .5, '#E8667F', -1], ['LO QUE PASÓ DE VERDAD', .25, '#43C4B4', R0(a, 'una') - .3]], { title: '¿CUÁNTOS SE FIJARON?' }); return (u) => b.userData.upd(u); } }));
// 39. Se llama "efecto foco". Sentimos que hay un foco enorme encima de nosotros. Que todo el mundo ve cada error que hacemos.
E(39, (d, a) => { const tf = R0(a, 'foco'), te = R0(a, 'error'); return { ...FST, look: { exposure: .72, vig: .8 }, A: [YC2({ x: 0, z: -.4, eyes: [[0, 'wide']], pose: (k, u) => tiembla(k, u, .3) }), ...GUESTS(6, { still: 1 })], cam: [[0, 2.4, 5.0], [0, 1.6, -.4], [0, 2.2, 4.4], [0, 1.5, -.4]],
  L: [[['EFECTO FOCO'], tf - .1, 'y', [0, 2.8, -.4], 1.4], [['CADA ERROR QUE HACEMOS'], te - .4, 'r', [0, 2.8, -.4], 2.1, 1]], x: (c) => { const F = FX(c); const f = FOCO(c, 0, -.4); return (u) => { F(u); f(smooth(tf - .3, tf + .3, u)); }; } }; });
// 40. Pero la verdad es que la mayoría de la gente está pensando en sí misma.
E(40, (d, a) => { const TH = ['¿Y MI PELO?', '¿HAY TORTILLA?', 'MI MÓVIL…', '¿BAILO BIEN?']; const P = [[-2.0, -1.0], [-.8, -1.6], [.8, -1.6], [2.0, -1.0]]; return { ...FST, A: [YC2({ x: 0, z: -.2, eyes: [[0, 'wide'], [R0(a, 'misma'), 'look']] }), ...P.map(([x, z], i) => EXTRA(i + 2, { x, z, eyes: [[0, i % 2 ? 'lookl' : 'look']], pose: (k) => k.pose({ head: i % 2 ? 15 : -15 }) }))], cam: [[0, 2.2, 5.0], [0, 1.4, -.8], [0, 2.1, 4.5], [0, 1.4, -.8]],
  L: [[['CADA UNO PIENSA EN SÍ MISMO'], 'mayoria', 'y', [0, 2.62, -.8], 2.4, 1]], x: (c) => { const F = FX(c); const M = P.map(([x, z], i) => piensa(c, [TH[i]], .95, [x, 2.15, z + .1], { size: 54 })); return (u, cam) => { F(u); M.forEach((m, i) => pop(m, u, .3 + i * .4, 1e9, cam)); }; } }; });
// 41. Así que no. Nadie oyó tu "igualmente".
E(41, (d, a) => ({ ...FST, A: [YC2({ x: -.4, z: -.5, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [12, 8], lean: -3 }) }), EC2({ x: .4, z: -.6, eyes: [[0, 'happy']] }), ...GUESTS(4)], cam: CFM(0, 3.4),
  L: [[['NADIE OYÓ TU «IGUALMENTE»'], 'nadie', 'w', [0, 2.3, -.5], 2.3, 1]], x: (c, A) => { const F = FX(c); const b = bolsita(c, .9); return (u) => { F(u); naMao(b, A[1], -.28); }; } }));
// 42. Bueno… casi nadie. Detrás de ti, tu prima se está riendo.
E(42, (d, a) => { const tp = R0(a, 'prima'); return { ...FST, A: [YC2({ x: -.4, z: -.4, eyes: [[0, 'happy'], [tp, 'wide']] }), EC2({ x: .4, z: -.5, eyes: [[0, 'happy']] }), PRIMA({ x: -1.4, z: -1.6, eyes: [[0, 'smug']], pose: (k, u) => (u > tp - .3 ? risa(k, u) : k.pose()) })], cam: [[-.5, 1.75, 3.2], [-.6, 1.35, -.8], [-.5, 1.7, 2.8], [-.6, 1.35, -.8]],
  L: [[['CASI NADIE'], .1, 'r', [-.3, 2.0, -.4], 1.0], [['TU PRIMA'], tp - .1, 'y', [-1.4, 2.12, -1.5], .8, 1]], H: [[['JAJAJA'], R0(a, 'riendo') - .2, [-1.95, 1.9, -1.5], 1.0, 1e9, 70]], x: (c, A) => { const F = FX(c); const b = bolsita(c, .9); return (u) => { F(u); naMao(b, A[1], -.28); }; } }; });

// ===================== ESCENAS 43–79: la tarta, la metedura de pata, los regalos =====================
const OSCL = { exposure: .55, bloom: .55, vig: .78 };
const TX = 1.75, TZ = -2.15; // tarta en la mesa
const CTA = [[.9, 1.7, 1.6], [1.4, 1.25, -1.6], [.9, 1.66, 1.3], [1.4, 1.25, -1.6]];
const LUZ = (c) => calida(c, [0, 2.6, 2.0], 7, 9);
const cafeT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#5A3418'; for (const [cx, cy, r] of [[128, 120, 70], [80, 170, 40], [180, 160, 45], [120, 200, 35]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } });
const manchaC = (c, k) => { const m = cut(cafeT(), .4, .4); m.renderOrder = 5; c.add(m); return (v = 1) => { const q = new THREE.Vector3(); k.torso.getWorldPosition(q); m.position.set(q.x, q.y - .45, q.z + .25); m.visible = !!v; }; };
const CONC = (o = {}) => EXTRA(5, { x: 0, z: -1.05, eyes: [[0, 'happy']], ...o });
const CCON = [[0, 1.95, 3.1], [0, 1.65, -1.0], [0, 1.9, 2.8], [0, 1.65, -1.0]];
const SOFAY = (o = {}) => YC2({ x: -.6, ...SOFF, ...o, pose: (k, u) => { sitP(k); if (o.p2) o.p2(k, u); } });
const SOFAE = (o = {}) => EC2({ x: -1.45, ...SOFF, ...o, pose: (k, u) => { sitP(k); if (o.p2) o.p2(k, u); } });
const CSO = [[-1.0, 1.45, 1.2], [-1.0, 1.1, -2.2], [-1.0, 1.42, .9], [-1.0, 1.1, -2.2]];
const pulsMano = (c, k, s = .055) => { const p = pulsera(c, s); return () => { const v = hand(k); p.position.set(v.x, v.y + .1, v.z + .05); p.rotation.set(Math.PI / 2, 0, .3); }; };
// 43. Capítulo tres. La tarta.
CAP(43, 3, 'LA TARTA', 'sala', { wall: '#B8607A' }, [[-1.4, 2.2, 8.5], [0, 1.6, 3.4], [1.4, 2.1, 7.8], [0, 1.6, 3.4]], (c) => { const F = FX(c); return (u) => F(u); });
// 44. Tu madre apaga la luz.
E(44, (d, a) => { const ta = R0(a, 'apaga') + .3; return { ...FST, A: [MAMI({ x: 2.2, z: -1.4, eyes: [[0, 'smug']], pose: (k) => k.pose({ armL: [12, 8], armR: [100, 10] }) })], cam: [[1.2, 1.8, 3.2], [1.6, 1.4, -1.4], [1.2, 1.75, 2.9], [1.6, 1.4, -1.4]], lookFn: (u) => (u < ta ? { exposure: 1.0 } : OSCL),
  L: [[['¡CLIC!'], ta, 'w', [2.2, 2.0, -1.2], .7, 1]], x: (c) => { const F = FX(c); return (u) => F(u, u > ta ? 1 : 0); } }; });
// 45. Llega el momento más temido de cualquier cumpleaños. La tarta.
E(45, (d, a) => { const tt = R0(a, 'tarta'); return { ...FST, look: OSCL, A: [MAMI({ x: .2, z: -.9, eyes: [[0, 'happy']], move: (u) => [lerp(2.2, .4, smooth(0, d * .8, u)), 0, -.9], pose: (k, u) => (u < d * .8 ? k.walk(u * 1.6) : hold(k)) })], cam: [[.5, 1.7, 3.2], [.6, 1.25, -.9], [.5, 1.65, 2.8], [.6, 1.25, -.9]],
  L: [[['EL MOMENTO MÁS TEMIDO'], .1, 'r', [.6, 2.05, -.8], 1.9], [['LA TARTA 🎂'], tt - .1, 'y', [.6, 2.05, -.8], 1.1, 1]],
  x: (c, A) => { const F = FX(c, { tarta: false }); const t = tarta(c, [0, 0, 0]); t.scale.setScalar(.75); return (u, cam) => { F(u, 0); const p = hand(A[0]); t.position.set(p.x - .25, p.y - .15, p.z + .15); t.userData.velas(1); }; } }; });
// 46. Todos empiezan a cantar. "Cumpleaños feliz…"
E(46, (d, a) => ({ ...FST, look: OSCL, A: [...GUESTS(6, { still: 1, eyes: [[0, 'happy']] }).map((g) => ({ ...g, pose: (k, u) => k.pose({ armL: [50 + Math.sin(u * 6) * 20, 40], armR: [50 - Math.sin(u * 6) * 20, 40], head: Math.sin(u * 3) * 8 }) })), YC2({ x: .9, z: -1.3, eyes: [[0, 'wide']] })], cam: [[0, 2.0, 4.6], [.4, 1.2, -1.2], [0, 1.95, 4.1], [.4, 1.2, -1.2]],
  L: [[['♪ CUMPLEAÑOS FELIZ ♪'], 'cumpleanos', 'p', [.4, 2.35, -1.0], 2.0, 1]], x: (c) => { const F = FX(c); const nt = notas(c, 9); return (u, cam) => { F(u); nt(u, new THREE.Vector3(-.5, 1.4, -1.0), cam); }; } }));
// 47. Y tú no sabes qué hacer con la cara. ¿Sonríes? ¿Cantas? ¿Miras al suelo? ¿Aplaudes?
E(47, (d, a) => { const ts = R0(a, 'sonries'), tc = R0(a, 'cantas'), tm = R0(a, 'miras'), tp = R0(a, 'aplaudes'); return { ...FST, look: OSCL, A: [YC2({ x: TX - .5, z: -1.4, eyes: [[0, 'wide'], [ts, 'happy'], [tc, 'shut'], [tm, 'down'], [tp, 'wide']], pose: (k, u) => (u > tp ? clap(k, u) : u > tc && u < tm ? k.pose({ armL: [40, 30], armR: [40, 30], head: Math.sin(u * 5) * 8 }) : k.pose({ head: u > tm ? -14 : 0 })) })], cam: [[1.25, 1.6, 2.0], [1.25, 1.42, -1.4], [1.25, 1.58, 1.7], [1.25, 1.42, -1.4]],
  L: [[['¿QUÉ HAGO CON LA CARA?'], .1, 'w', [1.25, 1.85, -1.3], 1.3], [['¿SONRÍO?'], ts - .1, 'y', [1.25, 1.85, -1.3], .8], [['¿CANTO?'], tc - .1, 'y', [1.25, 1.85, -1.3], .7], [['¿MIRO AL SUELO?'], tm - .1, 'y', [1.25, 1.85, -1.3], 1.1], [['¿APLAUDO?'], tp - .1, 'y', [1.25, 1.85, -1.3], .8, 1]],
  x: (c) => { const F = FX(c); return (u) => F(u); } }; });
// 48. Decides aplaudir. Nadie más está aplaudiendo.
E(48, (d, a) => { const tn = R0(a, 'nadie'); return { ...FST, look: OSCL, A: [YC2({ x: .0, z: -.9, eyes: [[0, 'happy'], [tn + .4, 'wide']], pose: (k, u) => (u < tn + .6 ? clap(k, u) : k.pose({ armL: [70, 70], armR: [70, 70] })) }), ...GUESTS(6, { still: 1, eyes: [[0, 'flat']] })], cam: [[0, 2.0, 4.4], [0, 1.2, -1.0], [0, 1.95, 3.9], [0, 1.2, -1.0]],
  L: [[['NADIE MÁS APLAUDE'], tn - .1, 'r', [0, 2.3, -.8], 1.7, 1]], H: [[['CLAP CLAP'], .1, [.5, 1.85, -.8], .8, tn + .5, 60]], x: (c) => { const F = FX(c); return (u) => F(u); } }; });
// 49. Te acercas a soplar las velas. Coges aire. Mucho aire.
E(49, (d, a) => { const tc = R0(a, 'coges'), tm = R0(a, 'mucho'); return { ...FST, look: OSCL, A: [YC2({ x: TX - .55, z: -1.45, eyes: [[0, 'look'], [tc, 'shut']], move: (u) => [lerp(TX - 1.3, TX - .55, smooth(0, tc - .3, u)), 0, -1.45], pose: (k, u) => k.pose({ lean: u > tc ? -8 - smooth(tc, d, u) * 6 : 0, bob: u > tc ? smooth(tc, d, u) * .04 : 0, armL: [12, 8], armR: [12, 8] }) })], cam: [[1.25, 1.6, 2.1], [1.3, 1.35, -1.4], [1.25, 1.58, 1.8], [1.3, 1.35, -1.4]],
  L: [[['COGES AIRE'], tc - .1, 'w', [1.4, 1.88, -1.4], .9], [['MUCHO AIRE'], tm - .1, 'y', [1.4, 1.88, -1.4], 1.0, 1]], x: (c, A) => { const F = FX(c); return (u) => { F(u); A[0].head.scale.setScalar(1 + smooth(tc, d, u) * .12); }; } }; });
// 50. Y tropiezas con un globo.
E(50, (d, a) => { const tt = R0(a, 'tropiezas'); return { ...FST, look: OSCL, A: [YC2({ x: TX - .55, z: -1.45, eyes: [[0, 'shut'], [tt, 'wide']], pose: (k, u) => k.pose({ lean: u > tt ? 25 : -10, armL: u > tt ? [140, 60] : [12, 8], armR: u > tt ? [140, 60] : [12, 8], legR: u > tt ? [-30, 0] : [0, 0] }) })], cam: CTA, shake: (u) => (u > tt && u < tt + .5 ? .02 : 0),
  L: [[['¡UN GLOBO!'], tt, 'r', [1.4, 1.88, -1.4], .9, 1]], x: (c) => { const F = FX(c); const g = globoC(c, '#43C4B4', { hilo: false }); g.scale.setScalar(.7); g.position.set(TX - .6, .22, -1.15); return (u) => F(u); } }; });
// 51. La tarta sale volando.
E(51, (d, a) => ({ ...FST, look: OSCL, A: [YC2({ x: TX - .7, z: -1.3, eyes: [[0, 'wide']], pose: (k) => k.pose({ lean: 30, armL: [150, 60], armR: [150, 60] }) })], cam: [[1.0, 1.7, 2.2], [1.3, 1.6, -1.6], [1.0, 1.75, 1.9], [1.3, 1.7, -1.6]], shake: () => .012,
  L: [[['¡LA TARTA SALE VOLANDO!'], .1, 'r', [1.0, 2.35, -1.2], 1.8, 1]], x: (c) => { const F = FX(c, { tarta: false }); const t = tartaS(c); t.scale.setScalar(.8); return (u) => { F(u, 0); const f = clamp(u / d, 0, 1); t.position.set(lerp(TX, .6, f), .9 + Math.sin(f * Math.PI) * 1.1, lerp(TZ, -1.2, f)); t.rotation.set(f * 2.5, 0, f * 4); }; } }));
// 52. Medio pastel en el suelo. Una vela en tu pelo. Nata en tu cara.
E(52, (d, a) => { const tv = R0(a, 'vela'), tn = R0(a, 'nata'); return { ...FST, look: { exposure: .8, bloom: .45, vig: .7 }, A: [YC2({ x: .9, z: -1.2, eyes: [[0, 'shut']], pose: (k) => { nataK(k); k.pose({ armL: [20, 8], armR: [20, 8] }); } })], cam: [[.9, 1.65, 2.1], [.9, 1.3, -1.2], [.9, 1.62, 1.8], [.9, 1.3, -1.2]],
  L: [[['MEDIO PASTEL EN EL SUELO'], .1, 'w', [.9, 2.02, -1.0], 1.5], [['UNA VELA EN TU PELO'], tv - .1, 'y', [.9, 2.02, -1.0], 1.4], [['NATA EN TU CARA'], tn - .1, 'r', [.9, 2.02, -1.0], 1.2, 1]],
  x: (c, A) => { const F = FX(c, { tarta: false }); mancha(c, .5, -.7, 1.2); const t = tartaS(c); t.scale.setScalar(.75); t.position.set(.2, .05, -.6); t.rotation.z = 1.4; return (u) => { F(u, 0); if (!A[0].nata) return; A[0].nata.children[5].visible = u > tv - .2; A[0].nata.children.slice(0, 5).forEach((m) => (m.visible = u > tn - .2 || u < tv - .2)); }; } }; });
// 53. Silencio total.
E(53, (d, a) => ({ ...FST, look: { exposure: .7, bloom: .3, vig: .82 }, A: [YC2({ x: 0, z: -.6, eyes: [[0, 'shut']], pose: (k) => { nataK(k); k.pose(); } }), ...GUESTS(6, { still: 1, eyes: [[0, 'wide']] })], cam: [[0, 2.2, 5.0], [0, 1.3, -.8], [0, 2.2, 4.8], [0, 1.3, -.8]],
  L: [[['SILENCIO TOTAL'], .05, 'w', [0, 2.45, -.6], 1.5, 1]], x: (c) => { const F = FX(c, { tarta: false }); mancha(c, -.3, .1, 1.2); return (u) => F(u, 0); } }));
// 54. Y entonces se oye una risa. Es ella.
E(54, (d, a) => { const te = R0(a, 'ella'); return { ...FST, look: { exposure: .85, bloom: .45, vig: .68 }, A: [EC2({ x: .1, z: -.9, eyes: [[0, 'happy']], pose: (k, u) => risa(k, u) })], cam: [[.1, 1.6, 1.6], [.1, 1.4, -.9], [.1, 1.58, 1.3], [.1, 1.4, -.9]],
  H: [[['JAJAJA'], .3, [.75, 1.85, -.8], .8, 1e9, 70]], L: [[['ES ELLA'], te - .1, 'p', [-.5, 1.9, -.8], .8, 1]], x: (c) => { const F = FX(c, { tarta: false }); return (u) => F(u, 0); } }; });
// 55. Pero no se está riendo de ti. Se está riendo contigo. Se acerca, te quita la nata de la nariz con un dedo y dice: "Mejor cumpleaños del mundo."
ES(55, ['acerca', 'mejor'], [
  (d, a) => { const tc = R0(a, 'contigo'); return { ...FST, look: { exposure: .9, bloom: .45 }, A: [YC2({ x: -.4, z: -.7, eyes: [[0, 'shut'], [tc, 'happy']], pose: (k, u) => { nataK(k); (u > tc ? risa(k, u) : k.pose()); } }), EC2({ x: .45, z: -.8, eyes: [[0, 'happy']], pose: (k, u) => risa(k, u + 1) })], cam: CFM(0, 3.0, 1.35),
    L: [[['NO SE RÍE DE TI'], .1, 'r', [0, 1.9, -.6], 1.5], [['SE RÍE CONTIGO'], tc - .1, 'y', [0, 1.9, -.6], 1.5, 1]], x: (c) => { const F = FX(c, { tarta: false }); return (u) => F(u, 0); } }; },
  (d, a) => { const tq = R0(a, 'quita'); return { ...FST, look: { exposure: .95, bloom: .5 }, A: [YC2({ x: -.3, z: -.7, eyes: [[0, 'wide'], [tq + .5, 'heart']], pose: (k, u) => { nataK(k); k.nata.children[1].visible = u < tq + .4; k.pose(); } }), EC2({ x: .3, z: -.75, eyes: [[0, 'happy']], move: (u) => [lerp(.9, .3, smooth(0, tq, u)), 0, -.75], pose: (k, u) => (u < tq - .2 ? k.walk(u * 1.4) : k.pose({ armL: [100, 70], armR: [12, 8] })) })], cam: CFM(0, 3.0, 1.45),
    L: [[['TE QUITA LA NATA DE LA NARIZ'], tq - .1, 'w', [0, 1.9, -.6], 1.9, 1]], x: (c, A) => { const F = FX(c, { tarta: false }); const r = rubor(A[0]); return (u) => { F(u, 0); r(smooth(tq, tq + .6, u)); }; } }; },
  (d, a) => ({ ...FST, look: { exposure: 1.0, bloom: .55 }, A: [YC2({ x: -.3, z: -.7, eyes: [[0, 'heart']], pose: (k) => { nataK(k); k.nata.children[1].visible = false; k.pose(); } }), EC2({ x: .3, z: -.75, eyes: [[0, 'happy']], pose: talkP })], cam: CFM(0, 2.6, 1.45),
    H: [[['¡MEJOR CUMPLEAÑOS', 'DEL MUNDO!'], .05, [.75, 1.95, -.6], 1.1, 1e9, 56]], x: (c, A) => { const F = FX(c, { tarta: false }); const r = rubor(A[0]); const b = brillos(c, 14, '#FFD0E0'); return (u) => { F(u, 0); r(.8); b(u, [0, 1.5, -.6, .9]); }; } }),
]);
// 56. Esto también tiene explicación.
E(56, (d, a) => ({ amb: 'lab', fov: 32, A: [PROF({ x: .7, z: -.6, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [130, 30] }) })], cam: [[0, 1.6, 3.6], [0, 1.4, -.6], [0, 1.58, 3.2], [0, 1.4, -.6]],
  L: [[['TAMBIÉN TIENE EXPLICACIÓN'], .1, 'y', [-.5, 2.1, -.5], 2.0, 1]] }));
// 57. En mil novecientos sesenta y seis, un psicólogo de Estados Unidos, Elliot Aronson, hizo escuchar a unos estudiantes la grabación de un concurso de preguntas.
E(57, (d, a) => { const tg = R0(a, 'grabacion'); return { amb: 'aula', fov: 32, A: [PROF({ x: -1.3, z: -.6, eyes: [[0, 'happy']], pose: hold }), ...[-.2, .7, 1.6].map((x, i) => EXTRA(i + 1, { x, z: -.9, eyes: [[0, 'look'], [tg, 'shut']], pose: (k, u) => (u > tg ? nod(k, u + i) : k.pose()) }))], cam: [[0, 1.8, 3.8], [0, 1.3, -.8], [0, 1.75, 3.4], [0, 1.3, -.8]],
  L: [[['AÑO 1966'], .05, 'y', [0, 2.25, -.6], 1.0], [['ELLIOT ARONSON'], 'elliot', 'w', [0, 2.25, -.6], 1.5], [['ESCUCHAN UN CONCURSO'], tg, 'p', [0, 2.25, -.6], 1.9, 1]],
  x: (c) => { const nt = notas(c, 6); return (u, cam) => nt(u, new THREE.Vector3(.6, 1.6, -.8), cam, u > tg); } }; });
// 58. En una versión, el concursante lo acertaba casi todo. Era muy listo.
E(58, (d, a) => { const ta = R0(a, 'acertaba'); return { amb: 'concurso', fov: 30, A: [CONC({ eyes: [[0, 'happy']], pose: (k, u) => k.pose({ armL: [12, 8], armR: [u > ta && (u * 2) % 1 < .5 ? 150 : 60, 40] }) })], cam: CCON,
  L: [[['MUY LISTO'], 'listo', 'y', [-1.2, 2.2, -.6], 1.1, 1]], x: (c) => { const n = contador(c, [1.0, 2.0, -.6], 1.0, (u) => `✓ ${Math.min(9, Math.max(0, Math.floor((u - ta) * 3)))}`, { w: 400, h: 200, size: 120, bg: '#2F8A5A', fg: '#fff' }); return (u) => { n.userData.upd(u); n.visible = u > ta; }; } }; });
// 59. Pero al final de la grabación, se oía un ruido. El concursante tiraba una taza de café encima de su traje. ¿Y qué pasó?
E(59, (d, a) => { const tr = R0(a, 'ruido'), tc = R0(a, 'tiraba'), tq = R0(a, 'paso'); return { amb: 'concurso', fov: 30, A: [CONC({ eyes: [[0, 'happy'], [tc + .3, 'wide']], pose: (k, u) => k.pose({ armL: [12, 8], armR: [u < tc ? 60 : 30, 40], lean: u > tc + .3 ? -6 : 0 }) })], cam: CCON,
  L: [[['UN RUIDO…'], tr - .1, 'w', [-1.2, 2.2, -.6], .9], [['¡PLAF! CAFÉ EN EL TRAJE'], tc + .3, 'r', [-1.0, 2.2, -.6], 1.7], [['¿Y QUÉ PASÓ?'], tq - .5, 'y', [0, 2.2, -.6], 1.2, 1]],
  x: (c, A) => { const tz = taza(c); const M = manchaC(c, A[0]); return (u) => { const p = hand(A[0]); const f = smooth(tc, tc + .4, u); tz.position.set(p.x + .05, p.y + .05 - f * .45, p.z + .15); tz.rotation.z = f * 2.2; tz.visible = u < tc + .5; M(u > tc + .35); }; } }; });
// 60. Que al chico listo que tiraba el café lo encontraron más simpático que al chico listo que no tiraba nada.
E(60, (d, a) => { const ts = R0(a, 'simpatico'); return { amb: 'concurso', fov: 32, A: [CONC({ x: -.75, eyes: [[0, 'happy']] }), CONC({ x: .75, eyes: [[0, 'flat']] })], cam: [[0, 1.75, 3.0], [0, 1.4, -1.0], [0, 1.7, 2.7], [0, 1.4, -1.0]],
  L: [[['CON CAFÉ'], .1, 'w', [-.75, 2.15, -.8], .8], [['SIN CAFÉ'], .3, 'w', [.75, 2.15, -.8], .8, 1], [['MÁS SIMPÁTICO ♥'], ts - .1, 'p', [-.75, 2.2, -.8], 1.3, 1]],
  x: (c, A) => { const M = manchaC(c, A[0]); const H = [0, 1, 2].map(() => corazon(c, .22)); return (u, cam) => { M(); H.forEach((h, i) => { h.visible = u > ts; h.position.set(-.75 + (i - 1) * .3, 1.95 + Math.sin(u * 3 + i) * .05, -.8); h.scale.setScalar(latido(u + i * .2)); pointer(h, cam); }); }; } }; });
// 61. Se llama "efecto metedura de pata". Cuando alguien que nos cae bien tiene un pequeño desastre, nos parece más humano. Más cercano.
E(61, (d, a) => { const th = R0(a, 'humano'), tc = R0(a, 'cercano'); return { ...FST, A: [YC2({ x: -.35, z: -.7, eyes: [[0, 'happy']], pose: (k) => { nataK(k); k.nata.children[1].visible = false; k.pose({ armL: [12, 8], armR: [120, 40] }); } }), EC2({ x: .4, z: -.75, eyes: [[0, 'happy'], [th, 'heart']] })], cam: CFM(0, 3.2, 1.35),
  L: [[['EFECTO METEDURA DE PATA'], .1, 'y', [0, 2.05, -.6], 2.1], [['MÁS HUMANO'], th - .1, 'p', [0, 2.05, -.6], 1.2], [['MÁS CERCANO'], tc - .1, 'p', [0, 2.05, -.6], 1.3, 1]], x: (c) => { const F = FX(c, { tarta: false }); mancha(c, -.8, .1, 1.1); return (u) => F(u, 0); } }; });
// 62. Ojo, que no siempre funciona. Si el que tiraba el café no era tan listo, gustaba menos.
E(62, (d, a) => { const tl = R0(a, 'listo'), tg = R0(a, 'gustaba'); return { amb: 'concurso', fov: 30, A: [CONC({ eyes: [[0, 'wide'], [tg, 'sad']], pose: (k) => k.pose({ armL: [12, 8], armR: [30, 40], lean: -6 }) })], cam: CCON,
  L: [[['OJO: NO SIEMPRE FUNCIONA'], .1, 'r', [0, 2.2, -.6], 2.1], [['GUSTABA MENOS'], tg - .1, 'r', [-1.0, 2.2, -.6], 1.3, 1]],
  x: (c, A) => { const M = manchaC(c, A[0]); const n = contador(c, [1.15, 1.62, -.6], .8, () => '✓ 2', { w: 400, h: 200, size: 120, bg: '#7A5A3A', fg: '#fff' }); return (u) => { M(); n.userData.upd(u); n.visible = u > tl - .2; }; } }; });
// 63. Pero esta noche… el café eras tú. Y a ella le ha encantado.
E(63, (d, a) => { const tc = R0(a, 'cafe'), te = R0(a, 'encantado'); return { ...FST, A: [YC2({ x: -.3, z: -.7, eyes: [[0, 'shut'], [tc + .3, 'happy']], pose: (k) => { nataK(k); k.nata.children[1].visible = false; k.pose(); } }), EC2({ x: .35, z: -.75, eyes: [[0, 'happy'], [te - .2, 'heart']] })], cam: CFM(0, 2.8, 1.4),
  L: [[['EL CAFÉ ERAS TÚ ☕'], tc - .1, 'y', [0, 2.0, -.6], 1.6], [['¡LE HA ENCANTADO!'], te - .3, 'p', [0, 2.0, -.6], 1.6, 1]], x: (c, A) => { const F = FX(c, { tarta: false }); const h = corazon(c, .28); const r = rubor(A[1]); return (u, cam) => { F(u, 0); h.visible = u > te - .2; h.position.set(.35, 1.78, -.6); h.scale.setScalar(latido(u)); pointer(h, cam); r(smooth(te - .3, te + .3, u) * .7); }; } }; });
// 64. Capítulo cuatro. Los regalos. Llega la hora de abrir los regalos.
CAP(64, 4, 'LOS REGALOS', 'sala', { wall: '#B8607A' }, [[-1.4, 2.2, 8.5], [0, 1.6, 3.4], [1.4, 2.1, 7.8], [0, 1.6, 3.4]], (c) => { const F = FX(c); const R = [['#43C4B4', -.6, -1.2], ['#E8667F', .1, -1.0], ['#F2C14E', .7, -1.3], ['#9A6AE8', -.2, -1.6]].map(([col, x, z]) => { const r = regalo(c, col, .45); r.position.set(x, 0, z); return r; }); return (u) => { F(u); R.forEach((r, i) => (r.rotation.y = Math.sin(u + i) * .2)); }; });
// 65. Tu primo te regala unos cascos carísimos. Tu tío, un sobre con dinero. Tus amigos, entre todos, una camiseta de tu equipo.
E(65, (d, a) => { const tc = R0(a, 'cascos'), tt = R0(a, 'tio'), ta = R0(a, 'amigos'); return { ...FST, A: [SOFAY({ x: -1.0, eyes: [[0, 'happy'], [tc, 'wide']], p2: hold })], cam: [[-.5, 1.5, 1.4], [-.5, 1.15, -2.2], [-.5, 1.45, 1.1], [-.5, 1.15, -2.2]],
  L: [[['CASCOS CARÍSIMOS'], tc - .1, 'w', [-.2, 1.9, -1.8], 1.3], [['UN SOBRE CON DINERO'], tt, 'y', [-.2, 1.9, -1.8], 1.5], [['LA CAMISETA DE TU EQUIPO'], ta + .3, 'b', [-.2, 1.9, -1.8], 1.8, 1]],
  x: (c) => { FX(c); const k = cascosR(c); const s = sobreD(c); const ca = cut(equipoT(), .55, .55); ca.renderOrder = 4; c.add(ca); return (u, cam) => { k.visible = u > tc - .2; k.position.set(-.05, 1.2, -1.75); k.rotation.y = Math.sin(u * 2) * .4; s.visible = u > tt; s.position.set(.45, 1.15, -1.75); ca.visible = u > ta + .3; ca.position.set(.15, .95, -1.6); pointer(ca, cam); }; } }; });
// 66. Y al final, ella te da la bolsita de papel.
E(66, (d, a) => ({ ...FST, A: [SOFAY({ x: -.6, eyes: [[0, 'look'], [1.0, 'heart']], p2: (k) => k.pose({ armL: [12, 8], armR: [60, 40] }) }), EC2({ x: .25, z: -1.6, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [75, 30] }) })], cam: [[-.15, 1.5, 1.7], [-.15, 1.15, -2.0], [-.15, 1.45, 1.4], [-.15, 1.15, -2.0]],
  L: [[['Y AL FINAL…'], .05, 'w', [-.15, 1.66, -1.7], 1.0], [['LA BOLSITA DE PAPEL'], 'bolsita', 'p', [-.15, 1.66, -1.7], 1.4, 1]], x: (c, A) => { FX(c); const b = bolsita(c, .9); return () => naMao(b, A[1], -.28); } }));
// 67. "Es una tontería", dice. "No es nada."
E(67, (d, a) => { const tn = R0(a, 'no'); return { ...FST, A: [SOFAY({ x: -.6, eyes: [[0, 'heart']], p2: hold }), EC2({ x: .25, z: -1.6, eyes: [[0, 'down']], pose: (k, u) => k.pose({ armL: [12, 8], armR: [12, 8], head: Math.sin(u * 2) * 5 - 6 }) })], cam: [[-.15, 1.5, 1.7], [-.15, 1.15, -2.0], [-.15, 1.45, 1.4], [-.15, 1.15, -2.0]],
  H: [[['ES UNA TONTERÍA'], .05, [.55, 1.68, -1.2], 1.1, tn - .1, 60], [['NO ES NADA'], tn, [.55, 1.68, -1.2], 1.0, 1e9, 64]], x: (c, A) => { FX(c); const b = bolsita(c, .9); const r = rubor(A[1]); return () => { naMao(b, A[0], -.2); r(.6); }; } }; });
// 68. Dentro hay una pulsera. Hecha a mano. Con hilos de tus colores favoritos.
E(68, (d, a) => { const th = R0(a, 'hecha'), tc = R0(a, 'colores'); return { amb: 'gris', fov: 28, A: [], cam: [[0, 1.3, 1.8], [0, 1.2, -.3], [0, 1.3, 1.5], [0, 1.2, -.3]], look: { bloom: .5, vig: .6 },
  L: [[['UNA PULSERA'], .1, 'p', [0, 1.52, -.2], .9], [['HECHA A MANO'], th - .1, 'y', [0, 1.52, -.2], 1.0], [['TUS COLORES FAVORITOS'], tc - .2, 'w', [0, 1.52, -.2], 1.4, 1]],
  x: (c) => { LUZ(c); const p = pulsera(c, .22); p.position.set(0, 1.1, -.3); return (u) => { p.rotation.set(.4 + Math.sin(u * .7) * .2, u * .6, 0); }; } }; });
// 69. Y en ese momento, todo lo demás desaparece. Los cascos. El dinero. La camiseta.
E(69, (d, a) => { const tk = R0(a, 'cascos'), td = R0(a, 'dinero'), tc = R0(a, 'camiseta'); return { amb: 'gris', fov: 32, A: [], cam: [[0, 1.4, 3.4], [0, 1.2, -.4], [0, 1.4, 3.0], [0, 1.2, -.4]], look: { bloom: .5, vig: .65 },
  L: [[['TODO LO DEMÁS DESAPARECE'], .1, 'w', [0, 2.0, -.3], 2.0, 1]],
  x: (c) => { LUZ(c); const k = cascosR(c); k.position.set(-1.2, 1.25, -.4); const s = sobreD(c); s.position.set(1.2, 1.25, -.4); const ca = cut(equipoT(), .55, .55); ca.position.set(-1.2, .7, -.4); c.add(ca); const p = pulsera(c, .16); p.position.set(0, 1.1, -.3); const fade = (m, t) => { const k2 = 1 - smooth(t, t + .5, 99); }; return (u, cam) => { const sc = (t) => Math.max(.001, 1 - smooth(t - .1, t + .4, u)); k.scale.setScalar(sc(tk)); s.scale.setScalar(sc(td)); ca.scale.setScalar(sc(tc)); p.rotation.set(.4, u * .6, 0); p.scale.setScalar(1 + smooth(tk, d, u) * .5); }; } }; });
// 70. Solo existe esa pulsera.
E(70, (d, a) => ({ amb: 'gris', fov: 28, A: [], cam: [[0, 1.2, 1.6], [0, 1.15, -.3], [0, 1.2, 1.4], [0, 1.15, -.3]], look: { bloom: .65, vig: .7, exposure: 1.05 },
  L: [[['SOLO EXISTE ESA PULSERA'], .05, 'p', [0, 1.6, -.2], 1.4, 1]], x: (c) => { LUZ(c); const p = pulsera(c, .22); p.position.set(0, 1.08, -.3); const g = glowSprite('#FFD0E0', 1.2, .35); g.position.set(0, 1.08, -.5); c.add(g); return (u) => { p.rotation.set(.4, u * .5, 0); }; } }));
// 71. Y la ciencia dice que no es tan raro.
E(71, (d, a) => ({ amb: 'lab', fov: 32, A: [PROF({ x: .7, z: -.6, eyes: [[0, 'happy']], pose: talkP })], cam: [[0, 1.6, 3.6], [0, 1.4, -.6], [0, 1.58, 3.2], [0, 1.4, -.6]],
  L: [[['NO ES TAN RARO'], 'raro', 'y', [-.5, 2.1, -.5], 1.4, 1]] }));
// 72. En dos mil nueve, dos investigadores de la Universidad de Stanford, Francis Flynn y Gabrielle Adams, estudiaron los regalos.
E(72, (d, a) => ({ amb: 'lab', fov: 32, A: [PROF({ x: -.7, z: -.6, eyes: [[0, 'happy']], pose: talkP }), MUJ(3, { x: .7, z: -.7, eyes: [[0, 'happy']], pose: hold })], cam: [[0, 1.6, 3.8], [0, 1.4, -.6], [0, 1.58, 3.4], [0, 1.4, -.6]],
  L: [[['AÑO 2009'], .05, 'y', [0, 2.3, -.5], 1.0], [['STANFORD · EE. UU.'], 'stanford', 'w', [0, 2.3, -.5], 1.6], [['FRANCIS FLYNN Y GABRIELLE ADAMS'], 'francis', 'p', [0, 2.3, -.5], 2.6], [['ESTUDIARON LOS REGALOS 🎁'], 'estudiaron', 'y', [0, 2.3, -.5], 2.2, 1]],
  x: (c) => { const r = regalo(c, '#E8667F', .35); r.position.set(.95, .95, -.4); return (u) => (r.rotation.y = u * .5); } }));
// 73. Y vieron algo curioso. Las personas que hacen un regalo creen que cuanto más caro sea, más lo va a valorar el otro.
E(73, (d, a) => { const th = R0(a, 'hacen'), tc = R0(a, 'caro'), tv = R0(a, 'valorar'); return { amb: 'gris', fov: 32, A: [EXTRA(1, { x: -.8, z: -.4, eyes: [[0, 'look'], [tc, 'smug']], pose: hold })], cam: [[0, 1.55, 3.2], [0, 1.3, -.4], [0, 1.55, 2.85], [0, 1.3, -.4]],
  L: [[['QUIEN HACE EL REGALO'], th - .1, 'w', [-.8, 2.05, -.3], 1.6, 1]], P: [[['MÁS CARO…'], tc - .1, [.5, 1.85, -.3], 1.0], [['…MÁS LE GUSTARÁ'], tv - .3, [.5, 1.85, -.3], 1.3]],
  x: (c, A) => { LUZ(c); const r = regalo(c, '#F2C14E', .55); const e = lab(c, ['€€€'], .6, [-.2, 1.0, -.1], { bg: '#2F8A5A', fg: '#fff' }); return (u, cam) => { const p = hand(A[0]); r.position.set(p.x + .2, p.y - .3, p.z + .1); r.scale.setScalar(1 + smooth(tc, tv, u) * .6); pop(e, u, tc, 1e9, cam); }; } }; });
// 74. Pero las personas que lo reciben… no piensan así. A ellas el precio les importa mucho menos de lo que creemos.
E(74, (d, a) => { const tn = R0(a, 'no'), tp = R0(a, 'precio'); return { amb: 'gris', fov: 32, A: [EXTRA(3, { x: .8, z: -.4, eyes: [[0, 'look'], [tp, 'happy']], pose: (k, u) => k.pose({ head: u > tn && u < tp ? Math.sin(u * 7) * 12 : 0 }) })], cam: [[0, 1.55, 3.2], [0, 1.3, -.4], [0, 1.55, 2.85], [0, 1.3, -.4]],
  L: [[['QUIEN LO RECIBE'], .05, 'w', [.8, 2.05, -.3], 1.3, 1], [['EL PRECIO IMPORTA MUCHO MENOS'], tp - .1, 'p', [-.5, 1.45, -.1], 2.0, 1]],
  x: (c) => { LUZ(c); const e = lab(c, ['€€€'], .5, [-.6, 1.05, -.2], { bg: '#2F8A5A', fg: '#fff' }); const x0 = lab(c, ['✕'], .45, [-.6, 1.05, -.15], { bg: 'rgba(0,0,0,0)', fg: '#E0302A', size: 160, w: 300 }); return (u, cam) => { pop(e, u, .3, 1e9, cam); pop(x0, u, tn, 1e9, cam); }; } }; });
// 75. O sea, que un regalo no se mide en euros. Se mide en lo que te dice.
E(75, (d, a) => { const tl = R0(a, 'lo'); return { amb: 'gris', fov: 30, A: [], cam: [[0, 1.4, 3.0], [0, 1.25, -.4], [0, 1.4, 2.7], [0, 1.25, -.4]], look: { bloom: .45 },
  L: [[['NO SE MIDE EN EUROS'], .1, 'r', [0, 1.95, -.3], 1.7], [['SE MIDE EN LO QUE TE DICE ♥'], tl - .3, 'p', [0, 1.95, -.3], 2.2, 1]],
  x: (c) => { LUZ(c); const r = regalo(c, '#43C4B4', .5); r.position.set(0, .8, -.4); const h = corazon(c, .35); return (u, cam) => { r.rotation.y = u * .5; h.visible = u > tl; h.position.set(0, 1.55, -.3); h.scale.setScalar(latido(u)); pointer(h, cam); }; } }; });
// 76. Y esa pulsera te dice: "Sé cuáles son tus colores favoritos."
E(76, (d, a) => ({ amb: 'gris', fov: 28, A: [], cam: [[0, 1.3, 2.4], [0, 1.2, -.3], [0, 1.3, 2.1], [0, 1.2, -.3]], look: { bloom: .5, vig: .6 },
  H: [[['«SÉ CUÁLES SON TUS', 'COLORES FAVORITOS»'], 'se', [0, 1.5, -.2], 1.2, 1e9, 52]], x: (c) => { LUZ(c); const p = pulsera(c, .2); p.position.set(0, .95, -.3); return (u) => p.rotation.set(.4, u * .6, 0); } }));
// 77. Te la pones. Ella sonríe.
E(77, (d, a) => { const ts = R0(a, 'sonrie'); return { ...FST, A: [SOFAY({ x: -.6, eyes: [[0, 'happy']], p2: (k) => k.pose({ armL: [12, 8], armR: [100, 30] }) }), EC2({ x: .25, z: -1.6, eyes: [[0, 'look'], [ts, 'happy']] })], cam: [[-.15, 1.5, 1.7], [-.15, 1.15, -2.0], [-.15, 1.45, 1.4], [-.15, 1.15, -2.0]],
  L: [[['TE LA PONES'], .05, 'y', [-.15, 1.82, -1.1], 1.0], [['ELLA SONRÍE'], ts - .1, 'p', [-.15, 1.82, -1.1], 1.0, 1]], x: (c, A) => { FX(c); const P = pulsMano(c, A[0]); const r = rubor(A[1]); return (u) => { P(); r(smooth(ts, ts + .4, u) * .6); }; } }; });
// 78. Pero hay algo que no has visto. Dentro de la bolsita, en el fondo, hay un papel doblado.
E(78, (d, a) => { const tp = R0(a, 'papel'); return { amb: 'gris', fov: 28, A: [], cam: [[0, 1.6, 2.2], [0, .85, -.4], [0, 1.45, 1.8], [0, .8, -.4]], look: { bloom: .5, vig: .7 },
  L: [[['ALGO QUE NO HAS VISTO…'], .1, 'w', [0, 1.18, 0], 1.3], [['UN PAPEL DOBLADO'], tp - .1, 'p', [0, 1.18, 0], 1.1, 1]],
  x: (c) => { LUZ(c); const b = bolsita(c, 2.0); b.position.set(0, .3, -.4); const n = notaDob(c); n.position.set(0, .95, -.4); n.rotation.x = .9; const g = glowSprite('#FFE9A8', .6, 0); g.position.set(0, .98, -.35); c.add(g); return (u) => { n.position.y = .9 + smooth(tp, tp + .6, u) * .1; g.material.opacity = smooth(tp - .3, tp + .3, u) * .8; }; } }; });
// 79. Capítulo cinco. La despedida.
CAP(79, 5, 'LA DESPEDIDA', 'sala', { wall: '#B8607A', night: true }, [[-1.4, 2.2, 8.5], [0, 1.6, 3.4], [1.4, 2.1, 7.8], [0, 1.6, 3.4]], (c) => { const F = FX(c, { tarta: false }); return (u) => F(u, 0); });

// ===================== ESCENAS 80–116: la despedida, la brecha de agrado, la nota, el final =====================
const PTAN = { amb: 'sala', ambo: { wall: '#B8607A', win: false, night: true }, fov: 32, look: { exposure: .95, bloom: .4, vig: .65 } };
const CAMN = [[-1.9, 1.75, 2.7], [-1.9, 1.05, -1.0], [-1.95, 1.7, 2.4], [-1.9, 1.05, -1.0]];
const TUMB = (o = {}) => DORM(YK, { x: -1.0, z: -1.0, y: .82, eyes: [[0, 'look']], ...o });
const NOTAC = [[0, 1.4, 1.9], [0, 1.4, -.3], [0, 1.4, 1.65], [0, 1.4, -.3]];
const PDOS = [[-.55, 1.65, 2.8], [-.55, 1.4, -2.3], [-.55, 1.62, 2.5], [-.55, 1.4, -2.3]];
const DOSP = (oy = {}, oe = {}) => [YC2({ x: -1.3, z: -2.0, eyes: [[0, 'happy']], ...oy }), EC2({ x: .15, z: -2.45, eyes: [[0, 'happy']], ...oe })];
// 80. Diez de la noche. La fiesta se acaba.
E(80, (d, a) => ({ ...FSTN, look: { exposure: .9, bloom: .45, vig: .65 }, A: [LAPI({ x: 1.2, z: -1.3 })], cam: CFW,
  L: [[['22:00'], .05, 'y', [0, 2.55, -.6], .9], [['LA FIESTA SE ACABA'], 'fiesta', 'w', [0, 2.55, -.6], 1.8, 1]], x: (c) => { const F = FX(c, { tarta: false }); mancha(c, .3, -.4, 1.2); return (u) => F(u, 0); } }));
// 81. Tus primos se van. Tus amigos se van. El que se come los lápices se lleva tres trozos de tortilla en una servilleta.
ES(81, ['que'], [
  (d, a) => { const ta = R0(a, 'amigos'); return { ...PTAN, A: [PRIMO({ x: -.2, z: -2.4, ...camina(-1.6, .2, -1.4, -2.5, 0, 1.8) }), PRIMA({ x: .2, z: -2.4, ...camina(-1.1, .5, -1.2, -2.5, .2, 2.0) }), EXTRA(1, { x: 0, z: -2.4, ...camina(-2.2, .0, -.8, -2.5, ta - .3, ta + 1.4) }), EXTRA(3, { x: 0, z: -2.4, ...camina(-2.6, .4, -.6, -2.5, ta - .1, ta + 1.6) })], cam: [[0, 1.8, 3.2], [-.3, 1.3, -1.8], [0, 1.75, 2.9], [-.3, 1.3, -1.8]],
    L: [[['TUS PRIMOS SE VAN'], .05, 'w', [-.3, 2.4, -1.8], 1.5], [['TUS AMIGOS SE VAN'], ta - .1, 'w', [-.3, 2.4, -1.8], 1.5, 1]], x: (c, A) => { PUERTA(c, 1); return (u) => { A[0].root.visible = u < 2.1; A[1].root.visible = u < 2.3; A[2].root.visible = u > ta - .3 && u < ta + 1.7; A[3].root.visible = u > ta - .1 && u < ta + 1.9; }; } }; },
  (d, a) => { const tt = R0(a, 'tres'); return { ...PTAN, A: [LAPI({ x: 0, z: -2.45, pose: (k) => k.pose({ armL: [12, 8], armR: [70, 30] }) })], cam: [[.2, 1.6, .9], [0, 1.4, -2.4], [.2, 1.58, .6], [0, 1.4, -2.4]],
    L: [[['3 TROZOS DE TORTILLA'], tt - .1, 'y', [-.1, 2.0, -2.2], 1.3], [['EN UNA SERVILLETA'], 'servilleta', 'w', [-.1, 2.0, -2.2], 1.2, 1]], x: (c, A) => { PUERTA(c, 1); const S = new THREE.Group(); S.add(box(.3, .01, .3, std('#FBF7EC'), 0, 0, 0)); [-.07, 0, .07].forEach((x, i) => S.add(box(.08, .06, .08, std('#F2C14E'), x, .04 + i * .02, 0))); c.add(S); return () => naMao(S, A[0], .02); } }; },
]);
// 82. Ella es la última.
E(82, (d, a) => ({ ...FSTN, look: { exposure: .9, bloom: .45, vig: .65 }, A: [EC2({ x: .2, z: -.8, eyes: [[0, 'happy']] }), YC2({ x: -.6, z: -.7, eyes: [[0, 'look']] })], cam: CFM(-.2, 3.4),
  L: [[['ELLA ES LA ÚLTIMA'], .05, 'p', [-.2, 2.05, -.6], 1.6, 1]], x: (c, A) => { const F = FX(c, { tarta: false }); const P = pulsMano(c, A[1]); return (u) => { F(u, 0); P(); }; } }));
// 83. Os quedáis los dos en la puerta.
E(83, (d, a) => ({ ...PTAN, A: DOSP(), cam: PDOS, L: [[['LOS DOS EN LA PUERTA'], .05, 'w', [-.55, 2.4, -2.0], 1.6, 1]], x: (c, A) => { PUERTA(c, 1); const P = pulsMano(c, A[0]); return () => P(); } }));
// 84. "Gracias por venir", le dices.
E(84, (d, a) => ({ ...PTAN, A: DOSP({ pose: talkP }), cam: PDOS, H: [[['GRACIAS POR VENIR'], .05, [-1.2, 2.05, -1.4], 1.35, 1e9, 66]], x: (c, A) => { PUERTA(c, 1); const P = pulsMano(c, A[0]); return () => P(); } }));
// 85. "Gracias por invitarme", dice ella. "Y a los otros veintisiete."
E(85, (d, a) => { const ty = R0(a, 'y'); return { ...PTAN, A: DOSP({ eyes: [[0, 'happy'], [ty + .4, 'wide']] }, { pose: talkP, eyes: [[0, 'happy'], [ty, 'smug']] }), cam: PDOS,
  H: [[['GRACIAS POR INVITARME'], .05, [.45, 2.2, -2.3], 1.5, ty - .1, 64], [['Y A LOS OTROS', 'VEINTISIETE'], ty, [.45, 2.2, -2.3], 1.35, 1e9, 64]], x: (c, A) => { PUERTA(c, 1); const P = pulsMano(c, A[0]); return () => P(); } }; });
// 86. Se ríe. Tú te pones rojo otra vez.
E(86, (d, a) => { const tr = R0(a, 'rojo'); return { ...PTAN, A: DOSP({ eyes: [[0, 'wide'], [tr, 'shut']], pose: (k, u) => tiembla(k, u, .3) }, { pose: risa }), cam: [[-.55, 1.6, 1.4], [-.55, 1.45, -2.3], [-.55, 1.58, 1.1], [-.55, 1.45, -2.3]],
  L: [[['ROJO OTRA VEZ'], tr - .1, 'r', [-1.15, 2.0, -1.4], .9, 1]], H: [[['JAJAJA'], .05, [.45, 2.05, -2.0], .85, 1e9, 64]], x: (c, A) => { PUERTA(c, 1); const P = pulsMano(c, A[0]); const r = rubor(A[0]); return (u) => { P(); r(smooth(tr - .2, tr + .4, u) * 1.2); }; } }; });
// 87. Lo sabe. Sabe por qué invitaste a toda la clase.
E(87, (d, a) => { const ts = R0(a, 'sabe', .5); return { ...PTAN, A: DOSP({ eyes: [[0, 'wide']] }, { eyes: [[0, 'smug']] }), cam: PDOS,
  L: [[['LO SABE'], .05, 'r', [-.55, 2.42, -2.0], .9], [['SABE POR QUÉ INVITASTE A TODA LA CLASE'], ts - .1, 'y', [-.55, 2.42, -2.0], 2.6, 1]], x: (c, A) => { PUERTA(c, 1); const P = pulsMano(c, A[0]); const r = rubor(A[0]); return () => { P(); r(1); }; } }; });
// 88. Se va. Y tú te quedas en tu cuarto, tumbado en la cama, repasando toda la noche.
ES(88, ['tu'], [
  (d, a) => ({ ...PTAN, A: [YC2({ x: -1.3, z: -2.0, eyes: [[0, 'heart']], pose: wave }), EC2({ x: .15, z: -2.6, eyes: [[0, 'happy']], move: (u) => [lerp(.15, .9, smooth(.2, d, u)), 0, -2.6 - smooth(.2, d, u) * .3], pose: (k, u) => wave(k, u + 1) })], cam: PDOS,
    L: [[['SE VA'], .05, 'p', [-.55, 2.42, -2.0], .7, 1]], x: (c, A) => { PUERTA(c, 1); const P = pulsMano(c, A[0]); return () => P(); } }),
  (d, a) => ({ ...NO, A: [TUMB({ eyes: [[0, 'look']] })], cam: CAMN, look: { vig: .72, bloom: .3 },
    L: [[['EN TU CUARTO'], .05, 'b', [-1.9, 1.7, -1.0], 1.1], [['REPASANDO TODA LA NOCHE'], 'repasando', 'w', [-1.9, 1.7, -1.0], 1.6, 1]], x: (c) => { manta(c, -1.2, -.95, 1.3); return () => {}; } }),
]);
// 89. El "igualmente". El aplauso. La tarta en el suelo. La nata en la cara.
E(89, (d, a) => ({ ...NO, A: [TUMB({ eyes: [[0, 'wide']] })], cam: CAMN, look: { vig: .72, bloom: .3 },
  P: [[['«IGUALMENTE»'], .05, [-1.9, 1.7, -1.0], 1.0], [['EL APLAUSO'], 'aplauso', [-1.9, 1.7, -1.0], 1.0], [['LA TARTA EN EL SUELO'], 'tarta', [-1.9, 1.7, -1.0], 1.4], [['LA NATA EN LA CARA'], 'nata', [-1.9, 1.7, -1.0], 1.3]], x: (c) => { manta(c, -1.2, -.95, 1.3); return () => {}; } }));
// 90. Y piensas: "Seguro que se lo ha pasado fatal. Seguro que piensa que soy un desastre."
E(90, (d, a) => { const t2 = R0(a, 'seguro', R0(a, 'fatal')); return { ...NO, A: [TUMB({ eyes: [[0, 'sad']] })], cam: CAMN, look: { vig: .75, bloom: .3 },
  P: [[['SEGURO QUE SE LO', 'HA PASADO FATAL'], 'seguro', [-1.9, 1.68, -1.0], 1.4], [['SEGURO QUE PIENSA QUE', 'SOY UN DESASTRE'], t2, [-1.9, 1.68, -1.0], 1.5]], x: (c) => { manta(c, -1.2, -.95, 1.3); return () => {}; } }; });
// 91. Pues aquí viene el último dato.
E(91, (d, a) => ({ amb: 'lab', fov: 32, A: [PROF({ x: .7, z: -.6, eyes: [[0, 'happy']], pose: (k) => k.pose({ armL: [12, 8], armR: [130, 30] }) })], cam: [[0, 1.6, 3.6], [0, 1.4, -.6], [0, 1.58, 3.2], [0, 1.4, -.6]],
  L: [[['EL ÚLTIMO DATO'], .1, 'y', [-.5, 2.1, -.5], 1.4, 1]] }));
// 92. En dos mil dieciocho, unas investigadoras, con Erica Boothby, pusieron a personas que no se conocían a hablar entre ellas. Y luego les preguntaron…
ES(92, ['luego'], [
  (d, a) => { const th = R0(a, 'hablar'); return { amb: 'gris', fov: 32, A: [EXTRA(2, { x: -.6, z: -.4, eyes: [[0, 'look']], pose: (k, u) => (u > th ? talkP(k, u) : k.pose()) }), EXTRA(4, { x: .6, z: -.4, eyes: [[0, 'lookl']], pose: (k, u) => (u > th ? nod(k, u) : k.pose()) })], cam: [[0, 1.6, 3.4], [0, 1.4, -.4], [0, 1.58, 3.0], [0, 1.4, -.4]],
    L: [[['AÑO 2018'], .05, 'y', [0, 2.12, -.3], 1.0], [['ERICA BOOTHBY'], 'erica', 'p', [0, 2.12, -.3], 1.4], [['DESCONOCIDOS HABLANDO'], th - .3, 'w', [0, 2.12, -.3], 1.9, 1]], x: (c) => { LUZ(c); return () => {}; } }; },
  (d, a) => { const ty = R0(a, 'y'); return { amb: 'gris', fov: 32, A: [EXTRA(2, { x: -.6, z: -.4, eyes: [[0, 'look']] }), EXTRA(4, { x: .6, z: -.4, eyes: [[0, 'look']] })], cam: [[0, 1.6, 3.4], [0, 1.4, -.4], [0, 1.58, 3.0], [0, 1.4, -.4]],
    L: [[['¿CUÁNTO TE HA GUSTADO EL OTRO?'], 'cuanto', 'w', [0, 2.12, -.3], 2.4], [['¿Y CUÁNTO CREES QUE LE HAS GUSTADO TÚ?'], ty - .1, 'y', [0, 2.12, -.3], 2.7, 1]], x: (c) => { LUZ(c); return () => {}; } }; },
]);
// 93. Y casi siempre pasaba lo mismo. La gente pensaba que le había gustado al otro menos de lo que de verdad le había gustado.
E(93, (d, a) => { const tm = R0(a, 'menos'), tv = R0(a, 'verdad'); return { amb: 'gris', fov: 30, A: [EXTRA(2, { x: -1.15, z: -.3, eyes: [[0, 'sad'], [tv, 'wide']] })], cam: [[0, 1.6, 3.4], [0, 1.45, -.4], [0, 1.58, 3.1], [0, 1.45, -.4]],
  x: (c) => { LUZ(c); const b = barrasP(c, [.55, 1.5, -.3], 2.0, [['LO QUE CREÍAN', .5, '#E8667F', tm - .6], ['LO QUE PASÓ DE VERDAD', .85, '#43C4B4', tv - .3]], { title: '¿CUÁNTO LE GUSTÉ?', fmt: (v, k) => (v > .6 ? (k > .9 ? 'MUCHO' : '') : (k > .9 ? 'POCO' : '')) }); return (u) => b.userData.upd(u); } }; });
// 94. Se llama la "brecha de agrado". Somos muy duros con nosotros mismos. Nos acordamos de cada tontería que hemos dicho.
E(94, (d, a) => { const ts = R0(a, 'somos'), tn = R0(a, 'acordamos'); return { ...NO, A: [TUMB({ eyes: [[0, 'sad']] })], cam: CAMN, look: { vig: .72, bloom: .3 },
  L: [[['BRECHA DE AGRADO'], .05, 'y', [-1.9, 1.75, -1.0], 1.3], [['SOMOS MUY DUROS', 'CON NOSOTROS MISMOS'], ts - .1, 'r', [-1.9, 1.75, -1.0], 1.5], [['CADA TONTERÍA QUE HEMOS DICHO'], tn - .1, 'w', [-1.9, 1.75, -1.0], 2.0, 1]], x: (c) => { manta(c, -1.2, -.95, 1.3); return () => {}; } }; });
// 95. Y el otro, mientras tanto, se lo ha pasado genial.
E(95, (d, a) => ({ amb: 'cuartoYo', ambo: { night: true }, fov: 32, look: { vig: .65, bloom: .45 }, A: [DORM(EK, { x: -1.0, z: -1.0, y: .82, eyes: [[0, 'happy']] })], cam: CAMN,
  L: [[['ELLA, MIENTRAS TANTO…'], .05, 'p', [-1.9, 1.75, -1.0], 1.5], [['¡SE LO HA PASADO GENIAL!'], 'genial', 'y', [-1.9, 1.75, -1.0], 1.7, 1]], x: (c) => { manta(c, -1.2, -.95, 1.3, '#E8667F'); const h = corazon(c, .25); return (u, cam) => { h.position.set(-1.3, 1.2, -.9); h.scale.setScalar(latido(u)); pointer(h, cam); }; } }));
// 96. Y justo entonces, vibra tu móvil.
E(96, (d, a) => ({ ...NO, A: [TUMB({ eyes: [[0, 'sad'], [R0(a, 'vibra'), 'wide']] })], cam: [[-.2, 1.25, 1.2], [-.45, .93, -.35], [-.25, 1.15, 1.0], [-.45, .93, -.35]], look: { vig: .72 },
  x: (c) => { manta(c, -1.2, -.95, 1.3); const m = movilSuelto(c, [-.45, .95, -.35]); const L = lab(c, ['BZZZ'], .45, [-.45, 1.25, -.35]); const tv = R0(a, 'vibra'); return (u, cam) => { m.set(u, u > tv ? 1 : 0, u > tv && Math.sin(u * 9) > 0 ? 1 : 0); pop(L, u, tv, 1e9, cam); L.position.x = -.45 + Math.sin(u * 60) * .01; }; } }));
// 97. Es ella. "¿Has mirado bien dentro de la bolsa? 👀"
E(97, (d, a) => CHP([['l', '¿Has mirado bien dentro de la bolsa? 👀', R0(a, 'has') - .2]], null, { hora: '23:41', L: [[['ES ELLA'], .05, 'p', CL, .7, 1]] }));
// 98. Capítulo seis. La nota.
CAP(98, 6, 'LA NOTA', 'cuartoYo', { night: true }, [[-1.4, 2.2, 8.5], [0, 1.6, 3.4], [1.4, 2.1, 7.8], [0, 1.6, 3.4]]);
// 99. Saltas de la cama. Buscas la bolsita. Está en el suelo, debajo de la nata.
ES(99, ['buscas'], [
  (d, a) => ({ ...NO, A: [YK({ x: -1.0, z: -.6, eyes: [[0, 'wide']], move: (u) => [-1.0, Math.max(0, Math.sin(clamp(u / .7, 0, 1) * Math.PI) * .45), -.6], pose: (k, u) => k.pose({ armL: [150, 40], armR: [150, 40], legL: [20, 0], legR: [-20, 0] }) })], cam: [[-1.0, 1.7, 2.6], [-1.0, 1.25, -.6], [-1.0, 1.65, 2.3], [-1.0, 1.25, -.6]],
    L: [[['¡SALTAS DE LA CAMA!'], .05, 'y', [-1.0, 2.15, -.5], 1.6, 1]], x: (c) => { manta(c, -1.2, -.95, 1.3); return () => {}; } }),
  (d, a) => { const ts = R0(a, 'suelo'), tn = R0(a, 'nata'); return { ...NO, A: [YK({ x: -.3, z: -.6, eyes: [[0, 'look']], pose: (k) => k.pose({ lean: 22, armL: [60, 30], armR: [60, 30], head: -14 }) })], cam: [[.4, 1.3, 2.1], [.2, .55, -.6], [.35, 1.25, 1.8], [.2, .55, -.6]],
    L: [[['BUSCAS LA BOLSITA'], .05, 'w', [.2, .98, -.3], 1.2], [['EN EL SUELO…'], ts - .1, 'y', [.2, .98, -.3], 1.0], [['…DEBAJO DE LA NATA'], tn - .2, 'r', [.2, .98, -.3], 1.3, 1]],
    x: (c) => { LUZ(c); const b = bolsita(c, 1.3); b.position.set(.45, 0, -.45); b.rotation.z = -.5; const m = mancha(c, .45, -.3, .7); return () => {}; } }; },
]);
// 100. Y ahí está. El papel doblado.
E(100, (d, a) => ({ amb: 'gris', fov: 28, A: [], cam: [[0, 1.5, 1.6], [0, 1.0, -.3], [0, 1.45, 1.3], [0, 1.0, -.3]], look: { bloom: .55, vig: .7 },
  L: [[['EL PAPEL DOBLADO'], 'papel', 'p', [0, 1.3, 0], 1.0, 1]], x: (c) => { LUZ(c); const n = notaDob(c); n.position.set(0, .95, -.3); n.scale.setScalar(2.2); const g = glowSprite('#FFE9A8', 1.0, .5); g.position.set(0, .98, -.4); c.add(g); return (u) => { n.rotation.y = Math.sin(u) * .2; }; } }));
// 101. Lo abres despacio.
E(101, (d, a) => ({ amb: 'gris', fov: 28, A: [], cam: NOTAC, look: { bloom: .45, vig: .7 },
  x: (c) => { LUZ(c); const n = notaN(c, 1.4, { texto: false }); n.position.set(0, 1.4, -.3); return (u) => { n.scale.set(1, Math.max(.05, smooth(0, d, u)), 1); }; } }));
// 102. Hay una letra pequeñita. Y un dibujo de una tarta en el suelo, que tiene que haber hecho en el coche, de camino a casa. Y dice:
E(102, (d, a) => { const tdb = R0(a, 'dibujo'), tc = R0(a, 'coche'); return { amb: 'gris', fov: 28, A: [], cam: [[0, 1.4, 1.9], [0, 1.4, -.3], [.15, 1.25, 1.3], [.15, 1.2, -.3]], look: { bloom: .4, vig: .7 },
  L: [[['UNA LETRA PEQUEÑITA'], .05, 'w', [0, 1.92, -.2], 1.1], [['UN DIBUJO DE LA TARTA EN EL SUELO'], tdb - .1, 'p', [0, 1.92, -.2], 1.9], [['HECHO EN EL COCHE'], tc - .1, 'y', [.15, 1.72, -.2], 1.1, 1]],
  x: (c) => { LUZ(c); const n = notaN(c, 1.4, { texto: false }); n.position.set(0, 1.4, -.3); return () => {}; } }; });
// 103. "Yo también habría invitado a toda la clase."
E(103, (d, a) => ({ amb: 'gris', fov: 28, A: [], cam: NOTAC, look: { bloom: .5, vig: .7 },
  x: (c) => { LUZ(c); const n = notaN(c, 1.4); n.position.set(0, 1.4, -.3); const B = brillos(c, 8, '#FFD0E0'); return (u) => B(u, [0, 1.4, -.2, .8], .5); } }));
// 104. Te quedas quieto.
E(104, (d, a) => ({ ...NO, A: [CAMA({ eyes: [[0, 'wide']], pose: conMovS })], cam: CB(), L: [[['TE QUEDAS QUIETO'], .05, 'w', [BX, 2.15, BZ], 1.3, 1]], x: (c, A) => { const p = notaN(c, .5); return () => { naMao(p, A[0], .1); }; } }));
// 105. Lo lees una vez. Lo lees otra vez. Lo lees veinte veces.
E(105, (d, a) => ({ ...NO, A: [CAMA({ eyes: [[0, 'wide'], [R0(a, 'veinte'), 'heart']], pose: conMovS })], cam: CB(),
  L: [[['× 1'], .05, 'w', [BX, 2.15, BZ], .8], [['× 2'], 'otra', 'w', [BX, 2.15, BZ], .8], [['× 20'], 'veinte', 'r', [BX, 2.15, BZ], .9, 1]], x: (c, A) => { const p = notaN(c, .5); const r = rubor(A[0]); return (u) => { naMao(p, A[0], .1); r(smooth(R0(a, 'veinte'), d, u) * .8); }; } }));
// 106. Ella también. Ella también lo habría hecho. Por ti.
E(106, (d, a) => { const tp = R0(a, 'ti'); return { ...NO, A: [CAMA({ eyes: [[0, 'heart']], pose: conMovS })], cam: CB(), look: { bloom: .5 },
  L: [[['ELLA TAMBIÉN'], .05, 'p', [BX, 2.15, BZ], 1.0], [['LO HABRÍA HECHO'], 'habria', 'p', [BX, 2.15, BZ], 1.2], [['POR TI ♥'], tp - .2, 'y', [BX, 2.15, BZ], .8, 1]], x: (c, A) => { const p = notaN(c, .5); const r = rubor(A[0]); const h = corazon(c, .3); return (u, cam) => { naMao(p, A[0], .1); r(.9); h.visible = u > tp - .2; h.position.set(BX + .6, 1.75, BZ + .2); h.scale.setScalar(latido(u, 140)); pointer(h, cam); }; } }; });
// 107. Le escribes. Lo borras. Le escribes. Lo borras.
E(107, (d, a) => { const b1 = R0(a, 'borras'), e2 = R0(a, 'escribes', b1), b2 = R0(a, 'borras', b1 + .2); return CHP([['l', '¿Has mirado bien dentro de la bolsa? 👀', 0], ['r', 'Yo tamb', .2], ['r', 'Me ha encantado tu', e2]], (u) => ({ strike: ['', u > b1 ? 'Yo tamb' : '', u > b2 ? 'Me ha encantado tu' : ''] }), { hora: '23:52', L: [[['BORRAR'], b1, 'r', CR, .6], [['BORRAR OTRA VEZ'], b2, 'r', CR, .8, 1]] }); });
// 108. Al final mandas: "¿Cuándo es tu cumpleaños?"
E(108, (d, a) => CHP([['l', '¿Has mirado bien dentro de la bolsa? 👀', 0], ['r', '¿Cuándo es tu cumpleaños?', R0(a, 'cuando') - .2]], null, { hora: '23:55', L: [[['AL FINAL…'], .05, 'w', CL, .7, 1]] }));
// 109. Y ella contesta:
E(109, (d, a) => CHP([['l', '¿Has mirado bien dentro de la bolsa? 👀', 0], ['r', '¿Cuándo es tu cumpleaños?', 0], ['l', '…', .3]], null, { hora: '23:55', L: [[['ESCRIBIENDO…'], .1, 'p', CR, .8, 1]] }));
// 110. "En marzo. Ya estás invitado. Tú solo. 🙂"
E(110, (d, a) => CHP([['l', '¿Has mirado bien dentro de la bolsa? 👀', 0], ['r', '¿Cuándo es tu cumpleaños?', 0], ['l', 'En marzo. Ya estás invitado. Tú solo. 🙂', .05]], null, { hora: '23:56', L: [[['TÚ SOLO ♥'], R0(a, 'solo') - .1, 'p', CR, .7, 1]] }));
// 111. Ahora te toca a ti. ¿Qué habrías hecho tú cuando se cayó la tarta? ¿Te habrías reído… o te habrías escondido debajo de la mesa?
E(111, (d, a) => { const tq = R0(a, 'que'), tr = R0(a, 'reido'), te = R0(a, 'escondido'); return { ...FST, A: [YC2({ x: 0, z: -.6, eyes: [[0, 'look'], [tr, 'happy'], [te, 'wide']], pose: (k, u) => { nataK(k); (u > tr && u < te ? risa(k, u) : u > te ? cojinCara(k) : k.pose()); } })], cam: CFM(0, 3.2, 1.4),
  L: [[['TE TOCA A TI'], .05, 'y', [0, 2.05, -.5], 1.2, tq - .1]], P: [[['¿QUÉ HABRÍAS HECHO', 'CON LA TARTA?'], tq, [0, 2.0, -.5], 1.6], [['¿REÍRTE…'], tr - .2, [-.75, 1.9, -.5], 1.0], [['…O ESCONDERTE?'], te - .2, [.75, 1.9, -.5], 1.1]], x: (c) => { const F = FX(c, { tarta: false }); mancha(c, -.5, .1, 1.1); return (u) => F(u, 0); } }; });
// 112. Escríbelo en los comentarios. Las mejores respuestas pueden salir en el próximo vídeo.
E(112, (d, a) => ({ ...FSTN, cam: [[0, 1.6, 3.4], [0, 1.55, 0], [0, 1.6, 3.1], [0, 1.55, 0]], look: { exposure: .7, vig: .75, bloom: .15 }, L: [[['ESCRÍBELO EN LOS COMENTARIOS'], .05, 'y', [0, 2.3, 0], 2.4], [['PUEDE SALIR EN EL PRÓXIMO VÍDEO'], 'mejores', 'p', [0, 2.3, 0], 2.5, 1]],
  x: (c) => { FX(c, { tarta: false }); const C = [['Yo me río. Y me como la nata.', 'hace 1 min'], ['Debajo de la mesa. Seguro.', 'hace 2 min'], ['La abuela es la mejor.', 'hace 3 min']].map(([l1, l2], i) => { const m = cut(comentT(l1, l2), 1.35, .54); m.position.set((i - 1) * .45, 1.75 - i * .38, .05 + i * .02); m.renderOrder = 5 + i; c.add(m); return m; }); return (u, cam) => C.forEach((m, i) => pop(m, u, .4 + i * .5, 1e9, cam)); } }));
// 113. Y si quieres saber qué pasa en marzo, suscríbete.
E(113, (d, a) => { const tz = R0(a, 'suscribete'); return { ...FST, A: [YC2({ x: -.4, z: -.6, eyes: [[0, 'happy']], pose: (k, u) => (u > tz ? wave(k, u) : talkP(k, u)) }), EC2({ x: .4, z: -.7, eyes: [[0, 'happy']], pose: (k, u) => (u > tz ? wave(k, u + 1) : k.pose()) })], cam: CFM(0, 3.6, 1.35),
  L: [[['¿QUÉ PASA EN MARZO?'], .05, 'p', [0, 2.08, -.5], 1.7, tz - .2]], x: (c) => { const F = FX(c); const sb = suscribe(1.3); c.add(sb); sb.position.set(0, 1.95, -.2); return (u, cam) => { F(u); pop(sb, u, tz - .1, 1e9, cam); }; } }; });
// 114. Ah, y una cosa más.
E(114, (d, a) => ({ ...FST, A: [YC2({ x: 0, z: -.6, eyes: [[0, 'look']], pose: (k) => k.pose({ armL: [12, 8], armR: [150, 20] }) })], cam: CFM(0, 2.6, 1.45), L: [[['UNA COSA MÁS'], .05, 'y', [0, 1.98, -.5], 1.1, 1]], x: (c) => { const F = FX(c); return (u) => F(u); } }));
// 115. Tu abuela sí que enseñó el álbum de fotos.
E(115, (d, a) => ({ ...FST, A: [ABUE({ x: -1.45, ...SOFF, pose: (k) => { sitP(k); hold(k); } }), SOFAE({ x: -.6, eyes: [[0, 'happy']], p2: (k) => k.pose({ head: 10 }) })], cam: CSO,
  L: [[['SÍ QUE LO ENSEÑÓ'], 'enseno', 'y', [-1.0, 1.8, -2.0], 1.2, 1]], x: (c) => { const F = FX(c); const al = album(c, .6); al.position.set(-1.05, .95, -1.7); al.rotation.x = -.15; return (u) => F(u); } }));
// 116. Y tu crush se hizo una foto con la de la bañera.
E(116, (d, a) => { const tf = R0(a, 'foto'); return { ...FST, A: [ABUE({ x: -1.45, ...SOFF, eyes: [[0, 'happy']], pose: (k) => { sitP(k); hold(k); } }), SOFAE({ x: -.6, eyes: [[0, 'happy']], p2: (k) => k.pose({ armL: [12, 8], armR: [150, 30], head: -8 }) })], cam: CSO, lookFn: (u) => (u > tf && u < tf + .25 ? { exposure: 2.2, bloom: 1.2 } : {}),
  L: [[['¡CLIC! 📸'], tf, 'w', [-.2, 1.85, -1.9], .8], [['CON LA DE LA BAÑERA'], 'banera', 'p', [-1.0, 1.8, -2.0], 1.4, 1]], x: (c, A) => { const F = FX(c); const al = album(c, .6); al.position.set(-1.05, .95, -1.7); al.rotation.x = -.15; const ph = movil(['📸'], { hora: '19:42' }); ph.scale.setScalar(.22); c.add(ph); return (u, cam) => { F(u); naMao(ph, A[1], .15); pointer(ph, cam); }; } }; });

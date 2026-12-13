// "¿Y si le pidieras a tu crush que fuera tu novia en medio de una fiesta?" — scene templates driven by shots.json params.
import { E, registerShot, layer, blurLayer, veil, backdrop, ease, prog, clamp, lerp, shake, talkAmount, circle, ring, seg, rr, glow, alpha, shade, linGrad, text, measure, FONTS, rng, poly } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace, walkPose, headPos, blendPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { myRoom, street as streetSet } from '../sets/rooms.js';
import { classroom, desk } from '../sets/school.js';
import { house as houseSet } from '../sets/night.js';
import { party as partySet, yard as yardSet, PCOL } from '../sets/party.js';
import { HERO, GIRL, TONO, DJ, KID, HEART, BLUSH } from '../cast.js';
import { PLAN } from '../plan.js';

// ---------- helpers ----------
const kv = (v, p, d) => { if (v == null) return d; if (Array.isArray(v) && Array.isArray(v[0])) { let r = v[0][1]; for (const [k, x] of v) if (p >= k) r = x; return r; } return v; };
const P = (name, t, seed = 0) => breathe(POSES[name] || POSES.stand, t, 1, seed);
const heartP = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * 0.35); g.bezierCurveTo(x - s * 1.1, y - s * 0.35, x - s * 0.45, y - s * 1.05, x, y - s * 0.45); g.bezierCurveTo(x + s * 0.45, y - s * 1.05, x + s * 1.1, y - s * 0.35, x, y + s * 0.35); g.closePath(); };
const heart = (g, x, y, s, col = HEART, a = 1) => { if (s <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; glow(g, x, y - s * 0.3, s * 2.4, col, 0.45); heartP(g, x, y, s); g.fillStyle = col; g.fill(); g.restore(); };
const floatHearts = (g, t, x0, x1, y0, n, seed, a = 1, size = 22, rise = 520) => { const r = rng(seed); for (let i = 0; i < n; i++) { const sp = 0.2 + r() * 0.3, ph = (t * sp + r()) % 1, x = lerp(x0, x1, r()) + Math.sin(t * 2 + i) * 18, y = y0 - ph * rise; heart(g, x, y, size * (0.6 + r() * 0.7), i % 3 ? HEART : BLUSH, a * Math.sin(ph * Math.PI)); } };
const blush = (g, cx, cy, r, a) => { for (const sx of [-1, 1]) { g.fillStyle = alpha(BLUSH, 0.55 * a); g.beginPath(); g.ellipse(cx + sx * r * 0.52, cy + r * 0.24, r * 0.2, r * 0.11, 0, 0, 7); g.fill(); } };
const talkOn = (info) => { const [a, b] = info.speech || [0, info.dur]; return talkAmount(info.globalT, info.shot.start + a, info.shot.start + b); };
const bubbleSay = (g, x, y, str, a = 1, size = 46, col = '#7a2a58') => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const w = measure(g, str, size, FONTS.ui, 900) + 70, h = size + 50; g.translate(x, y); const k = 0.8 + 0.2 * clamp(a); g.scale(k, k); rr(g, -w / 2, -h / 2, w, h, h / 2); g.fillStyle = '#fff6fa'; g.fill(); poly(g, [[-w * 0.15, h / 2 - 4], [-w * 0.25, h / 2 + 26], [-w * 0.02, h / 2 - 4]], '#fff6fa'); text(g, str, 0, 3, { size, color: col, font: FONTS.ui, weight: 900 }); g.restore(); };
const sparkles = (g, t, n, area, col = '#fff0f6', seed = 3) => { const r = rng(seed); for (let i = 0; i < n; i++) { const a = 0.5 + 0.5 * Math.sin(t * (2 + r() * 3) + i); FX.sparkle(g, area[0] + r() * area[2], area[1] + r() * area[3], 14 + r() * 18, col, a * 0.8); } };
const zzz = (g, t, x, y, a = 1, size = 40) => { for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; text(g, 'Z', x + ph * 90 + Math.sin(t * 3 + i) * 10, y - ph * 160, { size: size * (0.6 + ph * 0.6), color: '#e0d8ff', font: FONTS.title, alpha: a * Math.sin(ph * Math.PI) }); } };
const pop = (g, str, x, y, a, size = 70, col = '#fff0f6', glowC = 'rgba(255,90,160,.8)') => { if (a <= 0) return; g.save(); g.translate(x, y); const k = 0.6 + 0.4 * ease.outBack(clamp(a)); g.scale(k, k); text(g, str, 0, 0, { size, color: col, glow: 24, glowColor: glowC, alpha: clamp(a * 2), spacing: 2 }); g.restore(); };
// little cat. f = facing, eyes glow
function cat(g, x, y, s, f = 1, t = 0, meow = 0) {
  g.save(); g.translate(x, y); g.scale(s * f, s); const c = '#2a2034';
  g.strokeStyle = c; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-40, -20); g.quadraticCurveTo(-90, -30 + Math.sin(t * 3) * 10, -80, -100); g.stroke();
  g.fillStyle = c; g.beginPath(); g.ellipse(-5, -40, 50, 40, 0, 0, 7); g.fill();
  circle(g, 30, -95 - meow * 6, 34, c); poly(g, [[8, -118 - meow * 6], [14, -150 - meow * 6], [30, -124 - meow * 6]], c); poly(g, [[36, -124 - meow * 6], [52, -150 - meow * 6], [56, -116 - meow * 6]], c);
  for (const dx of [20, 44]) { circle(g, dx, -98 - meow * 6, 7, '#ffe060'); glow(g, dx, -98 - meow * 6, 26, '#ffe060', 0.6); circle(g, dx, -98 - meow * 6, 2.5, '#000'); }
  if (meow > 0) { g.fillStyle = '#ff8ab0'; g.beginPath(); g.ellipse(32, -78 - meow * 6, 8 * meow, 7 * meow, 0, 0, 7); g.fill(); }
  g.restore();
}
const shoes = (g, fig, cA, cB) => { const p = fig.pose, s = fig.s, f = fig.facing; for (const [k, c] of [['fF', cA], ['fB', cB]]) { g.fillStyle = c; g.beginPath(); g.ellipse(fig.x + (p[k][0] + 8) * f * s, fig.y + p[k][1] * s - 4, 18 * s, 8 * s, 0, 0, 7); g.fill(); } };

const OUT = { h: HERO, c: GIRL, t: TONO, d: DJ };
const handPos = (f, k = 'hF') => { const p = f.pose, s = f.s ?? 1, d = f.facing ?? 1; return [f.x + p[k][0] * d * s, f.y + p[k][1] * s]; };
const mic = (g, x, y, s = 1, ang = -0.6) => { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); rr(g, -6, -4, 12, 46, 5); g.fillStyle = '#1a1a22'; g.fill(); circle(g, 0, -12, 14, '#8a8aa0'); for (let i = -1; i <= 1; i++) seg(g, [[-10, -12 + i * 6], [10, -12 + i * 6]], 1.5, '#5a5a70'); g.restore(); };
const confetti = (g, t, a = 1, seed = 3) => { const r = rng(seed); for (let i = 0; i < 90; i++) { const x = r() * E.W, sp = 120 + r() * 180, y = ((r() * E.H + t * sp) % (E.H + 100)) - 50, c = PCOL[i % 5]; g.save(); g.globalAlpha *= a; g.translate(x + Math.sin(t * 3 + i) * 30, y); g.rotate(t * (2 + r() * 4) + i); g.fillStyle = c; g.fillRect(-7, -4, 14, 8); g.restore(); } };
const notes = (g, t, x0, x1, y0, n = 8, a = 1) => { const r = rng(5); for (let i = 0; i < n; i++) { const ph = (t * (0.25 + r() * 0.2) + r()) % 1, x = lerp(x0, x1, r()) + Math.sin(t * 2 + i) * 20, y = y0 - ph * 400, c = PCOL[i % 5]; g.save(); g.globalAlpha *= a * Math.sin(ph * Math.PI); circle(g, x, y, 12, c); seg(g, [[x + 11, y], [x + 11, y - 36], [x + 28, y - 28]], 4, c); g.restore(); } };

// crowd of party people. mode: dance | stare | laugh | cheer | awe | frozen
function crowd(g, t, GY, o = {}) {
  const { n = 12, x0 = -100, x1 = E.W + 100, focus = E.W / 2, mode = 'dance', phones = false, avoid = [], rows = 2, seed = 1, s0 = 1.45, ft = 0 } = o;
  const r = rng(seed), list = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < n / rows; i++) { const x = lerp(x0, x1, (i + 0.5 + (r() - 0.5) * 0.5) / (n / rows)); if (avoid.some(([a, b]) => x > a && x < b)) continue; list.push({ x, j, k: list.length, ph: r() * 6 }); }
  for (const w of list) {
    const depth = 1 - (rows - 1 - w.j) * 0.16, s = s0 * depth, y = GY - (rows - 1 - w.j) * 50, tt = mode === 'frozen' ? ft : t;
    const f = focus > w.x ? 1 : -1; let pose, expr = 'happy', dy = 0, prop = null, look = [f, -0.1];
    const A = [POSES.cheer, POSES.pointUp, POSES.wave, POSES.stand][w.k % 4], B = [POSES.stand, POSES.relaxed, POSES.cheer, POSES.point][w.k % 4];
    if (mode === 'dance' || mode === 'frozen') { const k = (Math.sin(tt * 4.2 + w.ph) + 1) / 2; pose = blendPose(A, B, k); dy = -Math.abs(Math.sin(tt * 4.2 + w.ph)) * 14; expr = mode === 'frozen' ? ['surprised', 'shocked', 'awe'][w.k % 3] : ['joy', 'happy', 'smile'][w.k % 3]; look = [Math.sin(w.ph) > 0 ? 1 : -1, 0]; if (mode === 'frozen') look = [f, 0]; }
    else if (mode === 'stare') { pose = phones && w.k % 3 !== 1 ? P('phone', t, w.k) : P(['stand', 'crossArms', 'holdFront'][w.k % 3], t, w.k); prop = phones && w.k % 3 !== 1 ? 'phone' : null; expr = ['surprised', 'awe', 'thinking'][w.k % 3]; }
    else if (mode === 'laugh') { pose = P(w.k % 2 ? 'holdFront' : 'point', t, w.k); expr = 'joy'; dy = -Math.abs(Math.sin(t * 9 + w.ph)) * 6; }
    else if (mode === 'cheer') { pose = P('cheer', t, w.k); expr = 'joy'; dy = -Math.abs(Math.sin(t * 5 + w.ph)) * 40; look = [f, -0.3]; }
    else { pose = P('stand', t, w.k); expr = 'awe'; }
    g.save(); if (w.j < rows - 1) g.globalAlpha *= 0.85;
    const fig = { x: w.x, y: y + dy, s, facing: mode === 'dance' ? (w.k % 2 ? 1 : -1) : f, outfit: KID(w.k + seed * 5), pose, expr, look, prop, rim: { color: PCOL[w.k % 5], dir: [0.4, -0.9] } };
    drawFigure(g, fig);
    if (prop === 'phone') { const [hx, hy] = headPos(fig); const ph = (t * 1.7 + w.k * 0.37) % 1; if (ph < 0.1) glow(g, hx + f * 50, hy + 20, 80, '#ffffff', 0.9 * (1 - ph / 0.1)); }
    if (mode === 'laugh' && w.k % 2 === 0) { const [hx, hy] = headPos(fig); pop(g, 'JAJA', hx, hy - 80 - (t * 40 % 40), 0.9, 30, '#fff4d0'); }
    g.restore();
  }
}

const bgFor = (g, t, bg, side = 1) => {
  const cam = { z: 1.6, x: 200 * side, y: -200 };
  const B = (fn) => { blurLayer(g, 14, fn); veil(g, '#0a0614', 0.3); };
  if (bg === 'nroom') B((g) => myRoom(g, t, cam));
  else if (bg === 'house') B((g) => houseSet(g, t, { z: 1.8, x: 0, y: -100 }, { party: true }));
  else if (bg === 'party') B((g) => partySet(g, t, { z: 1.5, x: 100 * side, y: -150 }));
  else if (bg === 'yard') B((g) => yardSet(g, t, { z: 1.5, x: 200 * side, y: -150 }));
  else { backdrop(g, ['#12061c', '#2a1236', '#3a1a44']); FX.stars(g, t, { count: 80, area: [0, 0, E.W, E.H] }); glow(g, E.W / 2, E.H / 2, 700, '#ff6ab0', 0.12); }
};

// ---------- TITLE ----------
function title(g, t, info) {
  bgFor(g, t, 'void'); const lines = info.lines || [''], a = ease.out(prog(t, 0, 0.5)) * clamp((info.dur - t) / 0.4);
  const size = info.big ? 170 : 92, gap = size * 1.2, y0 = E.H / 2 - (lines.length - 1) * gap / 2 - (info.big ? -20 : 40), z = 1 + 0.03 * t;
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  lines.forEach((ln, i) => { const li = ease.out(prog(t, 0.1 + i * 0.25, 0.5 + i * 0.25)); const sz = Math.min(size, E.W * 0.86 / Math.max(1, measure(g, ln, size) / size)); text(g, ln, E.W / 2, y0 + i * gap + (1 - li) * 30, { size: sz, color: i === lines.length - 1 ? '#ffd0a0' : '#fff0f6', glow: 30, glowColor: 'rgba(255,90,160,.85)', spacing: 3, alpha: a * li }); });
  g.restore();
  if (info.big) { g.save(); g.globalAlpha *= a; FX.clock(g, E.W / 2, E.H * 0.17, 70, 21 * 3600 + t * 30, { face: '#ffe0f0', ink: '#1a0c22' }); g.restore(); notes(g, t, E.W * 0.2, E.W * 0.8, E.H, 10, a); }
  if (info.hearts) floatHearts(g, t, E.W * 0.15, E.W * 0.85, E.H * 1.05, 16, 9, a, 26, 900);
  if (info.shot.id === 's001') { g.save(); g.globalAlpha *= a; const GY = E.H * 0.97; const H = { x: E.W * 0.2, y: GY, s: 1.3, facing: 1, outfit: HERO, pose: { ...P('stand', t), eF: [24, -150], hF: [40, -168] }, expr: 'nervous', look: [1, 0], rim: { color: '#ff8ac0', dir: [0, -1] } }; drawFigure(g, H); const [mx, my] = handPos(H); mic(g, mx + 4, my - 4, 1.3); drawFigure(g, { x: E.W * 0.8, y: GY, s: 1.3, facing: -1, outfit: GIRL, pose: P('holdFront', t, 2), expr: 'surprised', look: [-1, 0], rim: { color: '#ff8ac0', dir: [0, -1] } }); g.restore(); confetti(g, t, 0.5 * a); }
  FX.dust(g, t, { count: 40, color: '#ffd8e8', a: 0.25 });
}

// ---------- BIG FACE ----------
function face(g, t, info) {
  const w = info.who || 'h', r = 280, cx = E.W / 2, cy = E.H * 0.47;
  let z = 1 + 0.07 * ease.inOut(info.p);
  bgFor(g, t, info.bg, w === 'c' ? 1 : -1);
  const ex = kv(info.e, info.p, 'neutral');
  if (info.rings) FX.rings(g, cx, cy, t, { count: 3, r0: r * 1.05, r1: r * 1.9, speed: 0.8, color: '#ffc4dc', a: 0.3 });
  if (info.beat) { const b = Math.pow(Math.abs(Math.sin(t * 5.5)), 8); z += b * 0.025; FX.rings(g, cx, cy, t, { count: 2, r0: r * 1.1, r1: r * 1.7, speed: 1.6, color: '#ff8ab0', a: 0.25 }); }
  const [sx, sy] = ex === 'shocked' ? shake(t, 6 * (1 - prog(t, 0.3, 1.0)), 9) : [0, 0];
  g.save(); g.translate(cx + sx, cy + sy); g.scale(z, z); g.translate(-cx, -cy);
  bigFace(g, cx, cy, r, { outfit: OUT[w], expr: ex, look: info.l || [0, 0], talk: info.talk ? talkOn(info) : 0, rimColor: '#ffa0c8', rimSide: w === 'c' ? -1 : 1, tilt: 0.03 * Math.sin(t * 1.3) });
  if (info.blush) blush(g, cx, cy, r, ease.out(prog(t, 0.3, 1)));
  if (info.sweat) for (let i = 0; i < 3; i++) { const ph = (t * 0.7 + i / 3) % 1; g.fillStyle = alpha('#9fd8ff', 0.9 * (1 - ph)); g.beginPath(); g.ellipse(cx + r * (0.8 + i * 0.08), cy - r * 0.5 + ph * 160 + i * 30, 12, 18, 0, 0, 7); g.fill(); }
  if (info.mic) { const mx = cx + (w === 'c' ? -1 : 1) * r * 0.55, my = cy + r * 0.75; seg(g, [[mx + (w === 'c' ? -1 : 1) * 60, E.H + 60], [mx, my + 70]], 40, w === 'c' ? '#b07ad8' : '#d64a33'); mic(g, mx, my, 3.2, (w === 'c' ? 0.5 : -0.5)); }
  g.restore();
  if (info.blank) { const k = ease.out(prog(t, 0.3, 0.8)); g.save(); g.globalAlpha *= k; circle(g, cx + 440, cy - 300, 130, 'rgba(255,255,255,.95)'); for (let d = 0; d < 3; d++) circle(g, cx + 300 - d * 40, cy - 160 + d * 40, 16 - d * 4, 'rgba(255,255,255,.95)'); g.restore(); veil(g, '#ffffff', 0.12 * k); }
  if (info.thumbs) for (const s of [-1, 1]) { const k = ease.outBack(prog(t, 0.2, 0.6)), x = cx + s * 470, y = cy + 160 - 20 * Math.abs(Math.sin(t * 4)); g.save(); g.translate(x, y); g.scale(k * 1.4, k * 1.4); g.scale(-s, 1); rr(g, -46, 60, 92, 50, 10); g.fillStyle = TONO.color; g.fill(); rr(g, -44, -14, 90, 80, 24); g.fillStyle = '#e8b890'; g.fill(); rr(g, -50, -84, 32, 84, 15); g.fill(); for (let q = 0; q < 3; q++) seg(g, [[-6, 6 + q * 18], [40, 6 + q * 18]], 3, '#c08a68'); g.restore(); }
  if (info.hearts) floatHearts(g, t, cx - 500, cx + 500, E.H * 1.05, 16, 5, ease.out(prog(t, 0.4, 1.2)), 28, 900);
  if (info.beat) { const b = Math.pow(Math.abs(Math.sin(t * 5.5)), 6); heart(g, cx + 470, cy - 230, 50 + b * 22, HEART, 0.95); }
  if (info.say) { const [str, at] = info.say; bubbleSay(g, cx + (w === 'c' ? -380 : 400), cy - 280, str, ease.outBack(prog(info.p, at, at + 0.08)), 50); }
  if (info.bg === 'party') notes(g, t, 0, E.W, E.H, 6, 0.5);
  FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
}

// ---------- ROOM ----------
function room(g, t, info) {
  const cam = { z: 1.15 + 0.12 * ease.inOut(info.p), x: -60 + 10 * t, y: -40 };
  const { GY } = myRoom(g, t, cam);
  layer(g, cam, 1, (g) => {
    const x = E.W * 0.45, s = 1.7, ex = kv(info.e, info.p);
    FX.bed(g, { x: x - 380, y: GY, w: 560, color: '#7a64b8', frame: '#3a2a58', pillow: '#e0d4f4' });
    let pose = P(info.phone ? 'phone' : 'sit', t), fx = x;
    if (info.phone) pose = { ...P('sit', t), eF: [24, -140], hF: [34, -180] };
    if (info.pose === 'dress') { fx = E.W * 0.6; pose = posesAt(t, [[0, POSES.stand], [0.9, POSES.handsOnHead], [1.9, POSES.reach], [2.9, POSES.facepalm], [3.9, POSES.stand], [4.8, POSES.shrug]]); }
    const fig = { x: fx, y: GY, s, facing: 1, pose, outfit: info.pose === 'dress' ? { ...HERO, color: t < 1.9 ? '#4a8ad8' : t < 2.9 ? '#40b890' : '#d64a33', top: t < 2.9 ? 'tshirt' : 'hoodie' } : HERO, expr: ex, look: [0.3, info.phone ? 0.3 : 0], rim: { color: '#c0a0ff', dir: [0.6, -0.8] } };
    drawFigure(g, fig); const [hx, hy] = headPos(fig);
    if (info.phone) { const [px, py] = handPos(fig); rr(g, px - 8, py - 40, 30, 50, 6); g.fillStyle = '#101018'; g.fill(); g.fillStyle = '#ff8ac0'; g.fillRect(px - 4, py - 36, 22, 42); glow(g, px + 6, py - 14, 260, '#ff8ac0', 0.4); const k = ease.outBack(prog(t, 0.8, 1.3)); if (k > 0) { g.save(); g.translate(hx + 260, hy - 220); g.scale(k, k); rr(g, -200, -70, 400, 140, 24); g.fillStyle = '#fff6fa'; g.fill(); text(g, 'INVITACIÓN', 0, -26, { size: 30, color: '#ff4d8d', font: FONTS.ui, weight: 900 }); text(g, 'FIESTA · SÁBADO 9 PM', 0, 22, { size: 28, color: '#3a2a4a', font: FONTS.ui, weight: 900 }); g.restore(); } }
    if (info.thought) info.thought.forEach((k, i) => { const a = ease.outBack(prog(t, 0.6 + i * 1.7, 1.0 + i * 1.7)); if (a <= 0) return; const bx = hx + 140 + i * 290, by = hy - 330 + (i % 2) * 40; g.save(); g.translate(bx, by); g.scale(a, a); circle(g, 0, 0, 120, 'rgba(255,240,250,.93)'); for (let d = 0; d < 3; d++) circle(g, -130 - d * 30 - i * 40, 110 + d * 30, 14 - d * 4, 'rgba(255,240,250,.93)');
      if (k === 'party') { circle(g, 0, -10, 50, '#c8c8e0'); for (let j = 0; j < 12; j++) { g.fillStyle = j % 3 ? '#8a8aa8' : '#fff'; g.fillRect(-30 + (j % 4) * 18, -40 + Math.floor(j / 4) * 20, 12, 12); } text(g, '♪', 60, 60, { size: 50, color: '#ff4d8d' }); }
      else if (k === 'heart') { heart(g, 0, 20, 60, HEART, 1); }
      else { heart(g, 0, 20, 60, '#8a7a9a', 1); seg(g, [[0, -30], [-12, 0], [10, 20], [-4, 60]], 6, 'rgba(255,240,250,1)'); text(g, '¡NO!', 0, -80, { size: 34, color: '#7a2a58', font: FONTS.ui, weight: 900 }); }
      g.restore(); });
  });
  veil(g, '#060310', 0.15);
  if (info.pose === 'dress') { const k = Math.min(5, Math.floor(t / 0.95) + 1); pop(g, t < 4.8 ? `CAMISA #${k}` : 'LA DE SIEMPRE', E.W * 0.33, E.H * 0.3, 1, 60, '#ffe0a0'); }
  FX.dust(g, t, { count: 20, color: '#e8d8ff', a: 0.2 });
}

// ---------- PHONE ----------
function phone(g, t, info) {
  bgFor(g, t, info.mode === 'chat' ? 'nroom' : 'void');
  const w = 470, h = 900, x = E.W / 2 - w / 2, y = E.H / 2 - h / 2 + 30 + 20 * (1 - ease.out(prog(t, 0, 0.6))), m = info.mode;
  g.save(); g.translate(E.W / 2, E.H / 2); g.rotate(-0.03); g.translate(-E.W / 2, -E.H / 2);
  glow(g, E.W / 2, E.H / 2, 700, '#ff8ac0', 0.22); rr(g, x - 16, y - 16, w + 32, h + 32, 64); g.fillStyle = '#100a14'; g.fill();
  g.save(); rr(g, x, y, w, h, 50); g.clip(); g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#1a0c28', '#3a2050']); g.fillRect(x, y, w, h);
  if (m === 'chat') {
    g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x, y, w, 150);
    bigFace(g, x + 80, y + 95, 38, { outfit: TONO, expr: 'joy', look: [0, 0], rimColor: '#8fd0ff' }); text(g, 'Toño', x + 140, y + 82, { size: 34, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' }); text(g, 'en línea', x + 140, y + 118, { size: 22, color: '#9fe0b0', font: FONTS.ui, weight: 700, align: 'left' });
    const msgs = info.msgs || [], n = msgs.length; let yy = y + 200;
    msgs.forEach(([who, str], i) => { const at = 0.06 + i * (0.7 / n), k = ease.outBack(prog(info.p, at, at + 0.06)); if (k <= 0) return; const me = who === 'h'; const fsz = Math.min(34, 34 * (w - 110) / measure(g, str, 34, FONTS.ui, 800)), tw = Math.min(w - 50, measure(g, str, fsz, FONTS.ui, 800) + 50); g.save(); g.globalAlpha *= clamp(k); const bx = me ? x + w - 24 - tw : x + 24; g.translate(bx + tw / 2, yy + 36); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); rr(g, -tw / 2, -36, tw, 72, 30); g.fillStyle = me ? '#4a9aff' : '#f4eefc'; g.fill(); text(g, str, 0, 2, { size: fsz, color: me ? '#fff' : '#2a1a3a', font: FONTS.ui, weight: 800 }); g.restore(); yy += 100; });
    if (info.p > 0.75) { const k = ease.outBack(prog(info.p, 0.75, 0.82)); g.save(); g.translate(x + 120, yy + 40); g.scale(k, k); for (let i = 0; i < 2; i++) { circle(g, i * 70, 0, 26, '#fff4d0'); circle(g, i * 70, 0, 10, '#2a1a2a'); } g.restore(); }
  } else if (m === 'views') {
    rr(g, x + 20, y + 90, w - 40, 420, 20); g.fillStyle = '#2a1440'; g.fill();
    g.save(); rr(g, x + 20, y + 90, w - 40, 420, 20); g.clip(); g.translate(x + w / 2, y + 300); g.scale(0.32, 0.32); g.translate(-E.W / 2, -E.H * 0.6); partySet(g, t, {}, { spot: E.W * 0.5 }); const H = { x: E.W * 0.45, y: E.H * 0.84, s: 2.2, facing: 1, outfit: HERO, pose: { ...POSES.stand, eF: [24, -150], hF: [40, -168] }, expr: 'happy', rim: false }; drawFigure(g, H); drawFigure(g, { x: E.W * 0.6, y: E.H * 0.84, s: 2.2, facing: -1, outfit: GIRL, pose: POSES.holdFront, expr: 'joy', rim: false }); g.restore();
    circle(g, x + w / 2, y + 300, 50, 'rgba(0,0,0,.5)'); poly(g, [[x + w / 2 - 16, y + 276], [x + w / 2 + 24, y + 300], [x + w / 2 - 16, y + 324]], '#fff');
    const v = Math.floor(lerp(120, 250000, ease.out(prog(info.p, 0.05, 0.85)))); text(g, v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' vistas', x + w / 2, y + 580, { size: 46, color: '#fff', font: FONTS.ui, weight: 900 });
    text(g, '"Le pidió que fuera su novia en plena fiesta"', x + w / 2, y + 640, { size: 20, color: 'rgba(255,255,255,.75)', font: FONTS.ui, weight: 700 });
    for (let i = 0; i < 3; i++) { rr(g, x + 40 + i * 140, y + 700, 120, 60, 30); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(); } heart(g, x + 80, y + 736, 16, HEART); text(g, Math.floor(v / 9).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','), x + 125, y + 732, { size: 20, color: '#fff', font: FONTS.ui, weight: 800 });
    floatHearts(g, t, x + 60, x + w - 60, y + h, 12, 2, 1, 20, 500);
  } else {
    text(g, 'Comentarios', x + w / 2, y + 90, { size: 34, color: '#fff', font: FONTS.ui, weight: 900 });
    const cs = [['sofi', 'qué valiente 😭'.replace(' 😭', '')], ['lau_22', 'qué bonito'], ['dani.r', 'el DJ es un héroe'], ['beto_x', '¿por qué yo no tengo un amigo como Toño?']];
    cs.forEach(([u, s], i) => { const at = [0.08, 0.25, 0.45, 0.6][i], k = ease.outBack(prog(info.p, at, at + 0.06)); if (k <= 0) return; const yy = y + 150 + i * 165; g.save(); g.globalAlpha *= clamp(k); bigFace(g, x + 60, yy + 50, 30, { outfit: KID(i + 3), expr: i === 3 ? 'cry' : 'joy', look: [0, 0], rimColor: '#ffa0c8' }); text(g, '@' + u, x + 105, yy + 22, { size: 22, color: '#c8b0e0', font: FONTS.ui, weight: 800, align: 'left' }); const fs = Math.min(28, 28 * (w - 130) / measure(g, s, 28, FONTS.ui, 800)); text(g, s, x + 105, yy + 62, { size: fs, color: '#fff', font: FONTS.ui, weight: 800, align: 'left' }); heart(g, x + w - 40, yy + 50, 12, HEART, 0.9); g.restore(); });
  }
  g.restore(); rr(g, E.W / 2 - 60, y + 14, 120, 30, 15); g.fillStyle = '#100a14'; g.fill(); g.restore();
}

// ---------- STREET (with Toño) ----------
function street(g, t, info) {
  const cam = { z: 1.05, x: t * 160, y: -10 };
  const { GY } = streetSet(g, t, cam);
  layer(g, cam, 1, (g) => {
    const hx = E.W * 0.36 + t * 160, rim = { color: '#ffc8a0', dir: [0.6, -0.8] };
    const T = { x: hx + 200, y: GY, s: 1.6, facing: 1, outfit: TONO, pose: walkPose(t * 1.4 * Math.PI * 2 + 2), expr: 'nervous', look: [-1, 0], talk: info.p < 0.55 ? talkOn(info) : 0, rim };
    drawFigure(g, { x: hx, y: GY, s: 1.6, facing: 1, outfit: HERO, pose: walkPose(t * 1.4 * Math.PI * 2), expr: 'worried', look: [1, 0], rim }); drawFigure(g, T);
    const [tx, ty] = headPos(T); if (info.p < 0.55) bubbleSay(g, tx + 120, ty - 140, '¡VA A SALIR BIEN!', ease.outBack(prog(info.p, 0.05, 0.12)), 38);
    if (info.p > 0.6) for (let i = 0; i < 4; i++) { const ph = (t * 0.9 + i / 4) % 1; g.fillStyle = alpha('#9fd8ff', 0.9 * (1 - ph)); g.beginPath(); g.ellipse(tx + (i % 2 ? 40 : -30), ty - 20 + ph * 90, 7, 11, 0, 0, 7); g.fill(); }
  });
  veil(g, '#05030c', 0.1);
}

// ---------- LIST ----------
function list(g, t, info) {
  bgFor(g, t, 'nroom'); const items = info.items || [], n = items.length;
  const w = 960, h = 180 + n * 130, x = E.W / 2 - w / 2, y = E.H / 2 - h / 2 - 20;
  const a = ease.out(prog(t, 0, 0.4)); g.save(); g.globalAlpha *= a; g.translate(E.W / 2, E.H / 2); g.rotate(-0.02); g.translate(-E.W / 2, -E.H / 2);
  rr(g, x, y, w, h, 24); g.fillStyle = '#f6f0e0'; g.fill(); for (let i = 0; i < n + 2; i++) seg(g, [[x + 30, y + 150 + i * 130], [x + w - 30, y + 150 + i * 130]], 2, '#c8d8f0'); seg(g, [[x + 110, y], [x + 110, y + h]], 3, '#f0a0a0');
  text(g, info.title, E.W / 2, y + 80, { size: 64, color: '#3a2a5a', font: FONTS.title });
  items.forEach((s, i) => { const k = ease.outBack(prog(info.p, 0.12 + i * 0.27, 0.2 + i * 0.27)); if (k <= 0) return; text(g, s, x + 140, y + 220 + i * 130, { size: 56, color: '#2a3a8a', font: FONTS.title, align: 'left', alpha: clamp(k) }); });
  g.restore();
}

// ---------- HOUSE (party outside) ----------
function house(g, t, info) {
  const cam = { z: 1.0 + 0.12 * ease.inOut(info.p), x: -40, y: 0 };
  const { GY, doorX } = houseSet(g, t, cam, { party: true, porch: true });
  layer(g, cam, 1, (g) => {
    notes(g, t, doorX - 400, doorX + 400, GY - 300, 10, 1);
    const k = ease.inOut(prog(info.p, 0, 0.8)), rim = { color: '#ff9ac8', dir: [0.6, -0.8] };
    drawFigure(g, { x: lerp(-260, doorX - 360, k), y: GY + 60, s: 1.4, facing: 1, outfit: HERO, pose: k < 1 ? walkPose(t * 1.5 * Math.PI * 2) : P('stand', t), expr: 'nervous', look: [0.5, -0.5], rim });
    drawFigure(g, { x: lerp(-460, doorX - 540, k), y: GY + 60, s: 1.4, facing: 1, outfit: TONO, pose: k < 1 ? walkPose(t * 1.5 * Math.PI * 2 + 2) : P('cheer', t), expr: 'joy', look: [0.5, -0.5], rim });
  });
  const b = Math.pow(Math.abs(Math.sin(t * 4.2)), 6); veil(g, PCOL[Math.floor(t * 2.5) % 5], 0.05 * b);
}

// ---------- PARTY ----------
function party(g, t, info) {
  const m = info.mode, p = info.p;
  const lights = { stop: 1 - ease.out(prog(p, 0.05, 0.15)), stare: 0, laugh: 0, confess: 0.15, silence: 0, walk: 0.1 }[m] ?? 1;
  const frozen = ['stop', 'stare', 'silence'].includes(m) && (m !== 'stop' || p > 0.12);
  const spot = { see: E.W * 0.64, stare: E.W * 0.5, laugh: E.W * 0.5, confess: E.W * 0.62, silence: E.W * 0.62, walk: null }[m] ?? null;
  const camZ = { see: 1.05 + 0.15 * ease.inOut(p), confess: 1.05, stare: 1.0, dance: 1.1 }[m] ?? 1.05;
  const cam = { z: camZ, x: m === 'arrive' ? lerp(-300, 100, ease.inOut(p)) : m === 'see' ? 120 * ease.inOut(p) : 0, y: -20 };
  const { GY, djX, tableX } = partySet(g, t, cam, { lights, frozen, frozenT: 3.3, spot, table: true });
  const rim = { color: '#ff9ac8', dir: [0.6, -0.8] }, s = 1.6;
  layer(g, cam, 1, (g) => {
    if (m === 'arrive') {
      crowd(g, t, GY, { n: 10, x0: E.W * 0.35, x1: E.W * 1.05, mode: 'dance', seed: 1 });
      drawFigure(g, { x: E.W * 0.05, y: GY - 150, s: 1.4, rot: -Math.PI / 2, facing: 1, outfit: KID(9), pose: POSES.lie, expr: 'sleepy', shadow: false, rim }); zzz(g, t, E.W * 0.02, GY - 260, 1, 34);
      const k = ease.out(prog(p, 0, 0.5)); drawFigure(g, { x: lerp(-E.W * 0.1, E.W * 0.22, k), y: GY + 40, s, facing: 1, outfit: HERO, pose: k < 1 ? walkPose(t * 1.4 * Math.PI * 2) : P('stand', t), expr: 'awe', look: [1, -0.2], rim }); drawFigure(g, { x: lerp(-E.W * 0.2, E.W * 0.12, k), y: GY + 40, s, facing: 1, outfit: TONO, pose: k < 1 ? walkPose(t * 1.4 * Math.PI * 2 + 2) : P('cheer', t), expr: 'joy', look: [1, 0], rim });
      notes(g, t, 0, E.W, GY - 200, 8, 1);
    } else if (m === 'see') {
      crowd(g, t, GY - 30, { n: 8, x0: -100, x1: E.W * 0.5, mode: 'dance', seed: 2, rows: 1, s0: 1.3 });
      const gx = E.W * 0.64; [gx - 220, gx + 220].forEach((x, i) => drawFigure(g, { x, y: GY, s, facing: i ? -1 : 1, outfit: KID(i * 2 + 3), pose: P('holdFront', t, i), expr: 'joy', look: [i ? -1 : 1, 0], talk: 0.5 + 0.5 * Math.sin(t * 7 + i), rim }));
      const G = { x: gx, y: GY, s: 1.7, facing: -1, outfit: GIRL, pose: P('holdFront', t, 5), expr: 'joy', look: [-0.3, 0], rim: { color: '#fff0f6', dir: [0, -1] } }; drawFigure(g, G); const [hx, hy] = headPos(G); sparkles(g, t, 6, [hx - 160, hy - 200, 320, 260], '#fff6d0', 2);
      drawFigure(g, { x: E.W * 0.2, y: GY + 80, s: 1.9, facing: 1, outfit: HERO, pose: P('stand', t), expr: 'happy', look: [1, -0.1], rim }); heart(g, E.W * 0.2 + 40, GY - 470, 26 + 6 * Math.sin(t * 6), HEART, ease.out(prog(p, 0.3, 0.5)));
    } else if (m === 'snack') {
      crowd(g, t, GY - 40, { n: 6, x0: E.W * 0.55, x1: E.W * 1.1, mode: 'dance', seed: 3, rows: 1, s0: 1.3 });
      const H = { x: tableX - 80, y: GY, s: 1.7, facing: 1, outfit: HERO, pose: { ...P('stand', t), eF: [26, -150], hF: [22 + 16 * Math.abs(Math.sin(t * 9)), -190] }, expr: 'nervous', look: [1, 0.3], talk: Math.abs(Math.sin(t * 10)), rim }; drawFigure(g, H);
      const r2 = rng(3); for (let i = 0; i < 8; i++) { const ph = (t * 1.6 + r2()) % 1; circle(g, H.x + 70 + ph * 80 * (r2() - 0.2), GY - 330 + ph * 260, 7, '#f0b040'); }
      drawFigure(g, { x: tableX + 260, y: GY, s: 1.7, facing: -1, outfit: TONO, pose: P('shrug', t), expr: 'confused', look: [-1, 0], rim });
      const pct = Math.max(0, Math.round(100 - 50 * prog(p, 0.1, 0.9))); pop(g, `PAPAS: ${pct}%`, tableX, GY - 560, 1, 52, '#ffe0a0');
    } else if (m === 'dj') {
      crowd(g, t, GY - 40, { n: 6, x0: -100, x1: E.W * 0.5, mode: 'dance', seed: 4, rows: 1, s0: 1.3 });
      const D = { x: djX, y: GY - 10, s: 1.7, facing: -1, outfit: DJ, pose: p < 0.55 ? P('think', t) : { ...P('stand', t), eF: [26, -150], hF: [54, -160] }, expr: p < 0.4 ? 'thinking' : 'smirk', look: [-1, 0], rim };
      const H = { x: djX - 420, y: GY, s: 1.7, facing: 1, outfit: HERO, pose: p < 0.55 ? P('explain', t) : { ...P('stand', t), eF: [26, -150], hF: [50, -164] }, expr: p < 0.55 ? 'nervous' : 'surprised', look: [1, 0], talk: p < 0.5 ? talkOn(info) : 0, rim };
      drawFigure(g, H); drawFigure(g, D);
      const k = ease.inOut(prog(p, 0.55, 0.75)), [ax, ay] = handPos(D), [bx, by] = handPos(H); mic(g, lerp(ax, bx, k), lerp(ay, by, k) - 6, 1.6, lerp(0.6, -0.6, k));
    } else if (m === 'stop') {
      crowd(g, t, GY, { n: 10, x0: -50, x1: E.W * 0.7, mode: p > 0.12 ? 'frozen' : 'dance', seed: 5, ft: 3.3 });
      if (p < 0.4) pop(g, '¡SCRATCH!', E.W * 0.5, E.H * 0.25, prog(p, 0.08, 0.14) * (1 - prog(p, 0.3, 0.4)), 110, '#fff4d0'); else pop(g, '...', E.W * 0.5, E.H * 0.25, prog(p, 0.45, 0.55), 140, '#e0d8ff');
    } else if (m === 'stare' || m === 'laugh') {
      const H = { x: E.W * 0.5, y: GY - 60, s: 1.6, facing: 1, outfit: HERO, pose: { ...P('stand', t), eF: [24, -150], hF: [40, -170] }, expr: m === 'laugh' ? 'nervous' : 'scared', look: [0, 0.2], rim: { color: '#fff4e0', dir: [0, -1] } };
      drawFigure(g, H); const [mx, my] = handPos(H); mic(g, mx + 4, my - 4, 1.6); const [hx, hy] = headPos(H);
      if (m === 'laugh') { const k = ease.out(prog(p, 0.3, 0.9)); glow(g, hx + 6, hy + 4, 70, '#ff2040', 0.7 * k); for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; g.fillStyle = alpha('#ff6060', 0.6 * (1 - ph) * k); g.fillRect(hx - 20 + i * 18, hy - 70 - ph * 60, 6, 16); } }
      crowd(g, t, GY + 200, { n: 12, x0: -150, x1: E.W + 150, mode: m === 'laugh' ? 'laugh' : 'stare', phones: m === 'stare', focus: E.W * 0.5, seed: 6, rows: 1, s0: 2.1, avoid: [[E.W * 0.38, E.W * 0.62]] });
    } else if (m === 'confess' || m === 'silence' || m === 'walk') {
      crowd(g, t, GY - 60, { n: 10, x0: -100, x1: E.W + 100, mode: m === 'silence' ? 'frozen' : 'awe', seed: 7, rows: 1, s0: 1.25, ft: 3.3, focus: E.W * 0.5, avoid: [[E.W * 0.25, E.W * 0.75]] });
      const hX = E.W * 0.33, gX0 = E.W * 0.68, gX = m === 'walk' ? lerp(gX0, E.W * 0.48, ease.inOut(prog(p, 0.05, 0.6))) : gX0;
      const H = { x: hX, y: GY, s: 1.75, facing: 1, outfit: HERO, pose: { ...P('stand', t), eF: [24, -150], hF: m === 'walk' && p > 0.65 ? [70, -150] : [40, -170] }, expr: m === 'confess' ? 'happy' : 'nervous', look: [1, 0], talk: m === 'confess' ? talkOn(info) : 0, rim };
      const G = { x: gX, y: GY, s: 1.75, facing: -1, outfit: GIRL, pose: m === 'walk' && p < 0.6 ? walkPose(t * 1.1 * Math.PI * 2) : m === 'walk' ? { ...P('stand', t), eF: [26, -150], hF: [60, -160] } : P('holdFront', t, 3), expr: m === 'confess' ? 'surprised' : m === 'walk' ? 'smile' : 'awe', look: [-1, 0], rim: { color: '#fff0f6', dir: [0, -1] } };
      drawFigure(g, H); drawFigure(g, G);
      const [mx, my] = handPos(H); if (m !== 'walk' || p < 0.7) mic(g, mx + 4, my - 4, 1.6); else { const [gx2, gy2] = handPos(G); mic(g, gx2 - 4, gy2 - 4, 1.6, 0.6); }
      if (m === 'confess') floatHearts(g, t, hX + 60, gX - 60, GY - 200, 10, 4, ease.out(prog(p, 0.2, 0.5)), 22, 400);
      if (m === 'silence') { const [dx2, dy2] = [djX, GY - 10]; drawFigure(g, { x: dx2, y: dy2, s: 1.6, facing: -1, outfit: DJ, pose: P('stand', t * 0.2), expr: 'surprised', look: [-1, 0], rim }); circle(g, dx2 - 30, dy2 - 300, 26 * (1 - prog(p, 0.5, 0.7)) + 1, '#ff8ac0'); pop(g, 'TIC... TAC...', E.W * 0.5, E.H * 0.18, 0.7 + 0.3 * Math.abs(Math.sin(t * 3)), 64, '#e0d8ff', 'rgba(140,120,255,.7)'); }
    } else if (m === 'cheer' || m === 'tono' || m === 'dance') {
      crowd(g, t, GY - 40, { n: 12, x0: -150, x1: E.W + 150, mode: m === 'dance' ? 'dance' : 'cheer', seed: 8, rows: 2, s0: 1.3, focus: E.W * 0.5, avoid: m === 'tono' ? [] : [[E.W * 0.35, E.W * 0.65]] });
      if (m === 'tono') { const T = { x: E.W * 0.5, y: GY + 120, s: 2.2, facing: 1, outfit: TONO, pose: P('handsOnHead', t), expr: 'cry', look: [0, 0], rim }; drawFigure(g, T); const [tx, ty] = headPos(T); for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) { const ph = (t * 1.5 + i / 5) % 1; circle(g, tx + sd * (30 + ph * 120), ty + 10 + ph * ph * 200, 9, alpha('#9fd8ff', 1 - ph)); } bubbleSay(g, tx + 360, ty - 160, '¡ESTOY TAN ORGULLOSO!', ease.outBack(prog(p, 0.15, 0.25)), 40); }
      else { const dance = m === 'dance'; const hp = dance ? posesAt(t % 2.4, [[0, POSES.kick], [0.6, POSES.cheer], [1.2, POSES.point], [1.8, POSES.handsOnHead]], 0.2) : P('holdFront', t); const H = { x: E.W * 0.44, y: GY - (dance ? Math.abs(Math.sin(t * 5)) * 20 : 0), s: 1.75, facing: 1, outfit: HERO, pose: hp, expr: dance ? 'joy' : 'happy', look: [1, 0], rim }; const G = { x: E.W * 0.56, y: GY - (dance ? Math.abs(Math.sin(t * 4.2 + 1)) * 14 : 0), s: 1.75, facing: -1, outfit: GIRL, pose: dance ? blendPose(POSES.cheer, POSES.wave, (Math.sin(t * 4.2) + 1) / 2) : P('holdFront', t, 3), expr: 'joy', look: [-1, 0], rim: { color: '#fff0f6', dir: [0, -1] } }; drawFigure(g, H); drawFigure(g, G); heart(g, E.W * 0.5, GY - 430 - 10 * Math.sin(t * 3), 30, HEART, 0.95); if (dance) pop(g, '¿ESO ES BAILAR?', E.W * 0.3, E.H * 0.2, prog(p, 0.3, 0.4), 50, '#ffe0a0'); }
      notes(g, t, 0, E.W, GY - 100, 10, 1);
    }
  });
  if (m === 'cheer' || m === 'tono') confetti(g, t, 1);
  if (lights < 0.5) veil(g, '#05030a', 0.12);
}

// ---------- COUNTER (3 seconds) ----------
function counter(g, t, info) {
  bgFor(g, t, 'party'); const p = info.p, n = Math.min(3, Math.floor(prog(p, 0.05, 0.7) * 3) + 1);
  const ph = (prog(p, 0.05, 0.7) * 3) % 1, k = ease.outBack(clamp(ph * 4));
  FX.clock(g, E.W / 2, E.H * 0.2, 80, 21 * 3600 + 47 * 60 + n, { face: '#ffe0f0', ink: '#1a0c22' });
  g.save(); g.translate(E.W / 2, E.H * 0.5); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); text(g, String(n), 0, 0, { size: 300, color: '#fff0f6', glow: 40, glowColor: 'rgba(255,90,160,.85)' }); g.restore();
  text(g, n === 1 ? 'SEGUNDO' : 'SEGUNDOS', E.W / 2, E.H * 0.68, { size: 60, color: '#ffd0a0', font: FONTS.ui, weight: 900, spacing: 6 });
  const a = ease.outBack(prog(p, 0.72, 0.8)); if (a > 0) { g.save(); g.translate(E.W / 2, E.H * 0.8); g.scale(a, a); rr(g, -330, -50, 660, 100, 50); g.fillStyle = '#ff4d8d'; g.fill(); text(g, '= 3 AÑOS', 0, 4, { size: 56, color: '#fff', font: FONTS.ui, weight: 900, spacing: 4 }); g.restore(); }
}

// ---------- YARD ----------
function yard(g, t, info) {
  const cam = { z: 1.1 + 0.08 * ease.inOut(info.p), x: 0, y: -20 };
  const { GY, benchX } = yardSet(g, t, cam);
  layer(g, cam, 1, (g) => {
    const rim = { color: '#ffe0a0', dir: [0.6, -0.8] }, talk = info.mode === 'talk';
    const k = info.mode === 'sit' ? ease.inOut(prog(info.p, 0, 0.45)) : 1;
    const H = { x: lerp(benchX - 700, benchX - 90, k), y: k < 1 ? GY : GY - 20, s: 1.6, facing: 1, outfit: HERO, pose: k < 1 ? walkPose(t * 1.2 * Math.PI * 2) : P('sit', t), expr: talk ? (info.p > 0.5 ? 'surprised' : 'happy') : 'happy', look: [1, 0], rim };
    const G = { x: lerp(benchX - 520, benchX + 90, k), y: k < 1 ? GY : GY - 20, s: 1.6, facing: -1, outfit: GIRL, pose: k < 1 ? walkPose(t * 1.2 * Math.PI * 2 + 1) : P('sit', t, 3), expr: talk ? 'smile' : 'happy', look: [-1, -0.1], talk: talk ? talkOn(info) : 0, rim };
    if (k < 1) { G.facing = 1; G.look = [1, 0]; }
    drawFigure(g, H); drawFigure(g, G);
    heart(g, benchX, GY - 380 - 10 * Math.sin(t * 2), 20 + 4 * Math.sin(t * 3), HEART, ease.out(prog(info.p, 0.4, 0.6)));
    if (talk) bubbleSay(g, benchX + 300, GY - 520, 'HASTA PENSÉ EN PEDÍRTELO YO', ease.outBack(prog(info.p, 0.5, 0.58)), 36);
  });
  FX.dust(g, t, { count: 25, color: '#ffe8c0', a: 0.3 });
}

// ---------- CLASS (holding hands) ----------
function klass(g, t, info) {
  const cam = { z: 1.1, x: 0, y: -20 };
  const { GY } = classroom(g, t, cam);
  layer(g, cam, 1, (g) => {
    const rim = { color: '#fff4e0', dir: [0.6, -0.8] };
    [E.W * 0.62, E.W * 0.86].forEach((x, i) => { desk(g, x + 70, GY, 1.2); FX.chair(g, x - 40, GY, 1.3); drawFigure(g, { x, y: GY, s: 1.7, facing: -1, outfit: KID(i + 1), pose: P('sit', t, i), expr: 'shocked', look: [-1, 0], rim }); });
    const k = ease.inOut(prog(info.p, 0, 0.7)), ph = t * 1.3 * Math.PI * 2;
    const H = { x: lerp(-E.W * 0.15, E.W * 0.28, k), y: GY, s: 1.75, facing: 1, outfit: HERO, pose: k < 1 ? { ...walkPose(ph), hF: [56, -112], eF: [30, -128] } : { ...P('stand', t), hF: [56, -112], eF: [30, -128] }, expr: 'happy', look: [1, 0], rim };
    const G = { x: H.x + 150, y: GY, s: 1.75, facing: 1, outfit: GIRL, pose: k < 1 ? { ...walkPose(ph + 1), hB: [-50, -112], eB: [-26, -128] } : { ...P('stand', t, 3), hB: [-50, -112], eB: [-26, -128] }, expr: 'joy', look: [1, 0], rim };
    drawFigure(g, H); drawFigure(g, G); heart(g, H.x + 75, GY - 230, 18, HEART, 0.9);
    if (info.p > 0.55) bubbleSay(g, E.W * 0.74, GY - 520, '¡SON NOVIOS!', ease.outBack(prog(info.p, 0.56, 0.64)), 46);
  });
  floatHearts(g, t, E.W * 0.1, E.W * 0.5, E.H, 6, 3, 0.7, 18, 500);
}

// ---------- END ----------
function end(g, t, info) {
  bgFor(g, t, 'void'); const a = ease.out(prog(t, 0.2, 0.8));
  text(g, '¿TE ATREVERÍAS?', E.W / 2, E.H * 0.2, { size: 110, color: '#fff0f6', glow: 30, glowColor: 'rgba(255,90,160,.85)', spacing: 3, alpha: a });
  const b = ease.outBack(prog(t, 0.9, 1.5)); g.save(); g.translate(E.W / 2, E.H * 0.36); g.scale(b, b); rr(g, -280, -42, 560, 84, 42); g.fillStyle = '#ff4d8d'; g.fill(); text(g, 'COMENTA ABAJO', 0, 3, { size: 42, color: '#fff', font: FONTS.ui, weight: 900, spacing: 3 }); g.restore();
  const GY = E.H * 0.9; [[E.W * 0.3, TONO, 1, 'cheer'], [E.W * 0.44, HERO, 1, 'wave'], [E.W * 0.56, GIRL, -1, 'wave'], [E.W * 0.72, DJ, -1, 'pointUp']].forEach(([x, of, f, ps], i) => { const k = ease.out(prog(t, 0.3 + i * 0.2, 0.8 + i * 0.2)); drawFigure(g, { x, y: GY + (1 - k) * 40, s: 1.4, facing: f, outfit: of, pose: P(ps, t, i), expr: 'joy', alpha: k, rim: { color: '#ffa0c8', dir: [0, -1] } }); });
  confetti(g, t, 0.6); floatHearts(g, t, E.W * 0.35, E.W * 0.65, E.H, 8, 9, 1, 22, 500);
}

const T = { title, face, room, phone, street, list, house, party, counter, yard, klass, end };
for (const [id, sc] of PLAN) registerShot(id, { draw(g, t, info) { T[sc](g, t, info); } });

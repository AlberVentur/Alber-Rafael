// "¿Y si fueras el único hombre en la Tierra?" — scene templates driven by shots.json params.
import { E, registerShot, layer, blurLayer, veil, backdrop, mood, ease, prog, clamp, lerp, shake, talkAmount, circle, ring, seg, rr, glow, alpha, shade, linGrad, radGrad, text, measure, FONTS, rng, poly } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace, walkPose, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { cafe as cafeSet, cafeTable, cup } from '../sets/cafe.js';
import { myRoom, street as streetSet } from '../sets/rooms.js';
import { lab as labSet } from '../sets/lab.js';
import { studio, newsDesk, museum as museumSet } from '../sets/extra.js';
import { HERO, GIRL, TONO, TONO_PJ, HEART, BLUSH, woman, SCIENTIST, ANCHOR } from '../cast.js';
import { PLAN } from '../plan.js';

// ---------- helpers ----------
const kv = (v, p, d) => { if (v == null) return d; if (Array.isArray(v) && Array.isArray(v[0])) { let r = v[0][1]; for (const [k, x] of v) if (p >= k) r = x; return r; } return v; };
const P = (name, t, seed = 0) => breathe(POSES[name] || POSES.stand, t, 1, seed);
const heartP = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * 0.35); g.bezierCurveTo(x - s * 1.1, y - s * 0.35, x - s * 0.45, y - s * 1.05, x, y - s * 0.45); g.bezierCurveTo(x + s * 0.45, y - s * 1.05, x + s * 1.1, y - s * 0.35, x, y + s * 0.35); g.closePath(); };
const heart = (g, x, y, s, col = HEART, a = 1) => { if (s <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; glow(g, x, y - s * 0.3, s * 2.4, col, 0.45); heartP(g, x, y, s); g.fillStyle = col; g.fill(); g.restore(); };
const floatHearts = (g, t, x0, x1, y0, n, seed, a = 1, size = 22, rise = 520) => { const r = rng(seed); for (let i = 0; i < n; i++) { const sp = 0.2 + r() * 0.3, ph = (t * sp + r()) % 1, x = lerp(x0, x1, r()) + Math.sin(t * 2 + i) * 18, y = y0 - ph * rise; heart(g, x, y, size * (0.6 + r() * 0.7), i % 3 ? HEART : BLUSH, a * Math.sin(ph * Math.PI)); } };
const blush = (g, cx, cy, r, a) => { for (const sx of [-1, 1]) { g.fillStyle = alpha(BLUSH, 0.55 * a); g.beginPath(); g.ellipse(cx + sx * r * 0.52, cy + r * 0.24, r * 0.2, r * 0.11, 0, 0, 7); g.fill(); } };
const note = (g, x, y, s, col, a) => { g.save(); g.globalAlpha *= a; circle(g, x, y, s * 0.5, col); seg(g, [[x + s * 0.45, y], [x + s * 0.45, y - s * 1.6], [x + s * 1.1, y - s * 1.3]], s * 0.18, col); g.restore(); };
const talkOn = (info) => { const [a, b] = info.speech || [0, info.dur]; return talkAmount(info.globalT, info.shot.start + a, info.shot.start + b); };
const bubbleSay = (g, x, y, str, a = 1, size = 46) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const w = measure(g, str, size, FONTS.ui, 900) + 70, h = size + 50; g.translate(x, y); const k = 0.8 + 0.2 * clamp(a); g.scale(k, k); rr(g, -w / 2, -h / 2, w, h, h / 2); g.fillStyle = '#fff6fa'; g.fill(); poly(g, [[-w * 0.15, h / 2 - 4], [-w * 0.25, h / 2 + 26], [-w * 0.02, h / 2 - 4]], '#fff6fa'); text(g, str, 0, 3, { size, color: '#7a2a58', font: FONTS.ui, weight: 900 }); g.restore(); };
const sparkles = (g, t, n, area, col = '#fff0f6', seed = 3) => { const r = rng(seed); for (let i = 0; i < n; i++) { const a = 0.5 + 0.5 * Math.sin(t * (2 + r() * 3) + i); FX.sparkle(g, area[0] + r() * area[2], area[1] + r() * area[3], 14 + r() * 18, col, a * 0.8); } };
const flash = (g, x, y, t, seed) => { const r = rng(seed); const ph = (t * (1.5 + r()) + r()) % 1; if (ph < 0.12) { glow(g, x, y, 90, '#ffffff', 0.9 * (1 - ph / 0.12)); FX.sparkle(g, x, y, 30, '#fff', 1); } };
const fmt = (n) => Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const crown = (g, x, y, s, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); poly(g, [[-60, 0], [-70, -60], [-35, -30], [0, -75], [35, -30], [70, -60], [60, 0]], '#ffcf40'); g.fillStyle = '#e0a020'; g.fillRect(-60, -10, 120, 14); circle(g, 0, -40, 9, '#ff4d8d'); circle(g, -40, -25, 7, '#5ab0ff'); circle(g, 40, -25, 7, '#5ab0ff'); glow(g, 0, -30, 120, '#ffe080', 0.4); g.restore(); };

const OUT = { h: HERO, c: GIRL, t: TONO };
const bgFor = (g, t, bg, side = 1) => {
  const B = (fn) => { blurLayer(g, 14, fn); veil(g, '#1a0a20', 0.28); };
  if (bg === 'room') B((g) => myRoom(g, t, { z: 1.6, x: 200 * side, y: -200 }, { tod: 'day' }));
  else if (bg === 'street') B((g) => streetSet(g, t, { z: 1.6, x: 200 * side, y: -200 }, { tod: 'day' }));
  else if (bg === 'night') B((g) => streetSet(g, t, { z: 1.6, x: 200 * side, y: -200 }));
  else if (bg === 'studio') B((g) => studio(g, t, { z: 1.6, x: 200 * side, y: -200 }));
  else if (bg === 'lab') B((g) => labSet(g, t, { z: 1.6, x: 200 * side, y: -200 }));
  else if (bg === 'museum') B((g) => museumSet(g, t, { z: 1.6, x: 200 * side, y: -200 }));
  else if (bg === 'cafe') B((g) => cafeSet(g, t, { z: 1.8, x: 260 * side, y: -120 }, { mood: 'dusk' }));
  else { const M = mood('night'); backdrop(g, ['#12061c', '#2a1236', '#3a1a44']); FX.stars(g, t, { count: 60, area: [0, 0, E.W, E.H] }); glow(g, E.W / 2, E.H / 2, 700, M.rim, 0.15); }
};
// a crowd of women around a point; mode drives pose/expr. returns nothing.
function women(g, t, GY, o) {
  const { n = 16, x0 = -200, x1 = E.W + 200, focus = E.W / 2, seed = 1, rows = 3, mode = 'stare', phones = false, faintAt = 99, run = 0, avoid = [] } = o;
  const r = rng(seed), list = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < n / rows; i++) { const x = lerp(x0, x1, (i + 0.5 + (r() - 0.5) * 0.6) / (n / rows)); if (avoid.some(([a, b]) => x > a && x < b) && j === rows - 1) continue; list.push({ x, j, k: list.length, ph: r() * 6 }); }
  list.sort((a, b) => a.j - b.j);
  for (const w of list) {
    const depth = 1 - (rows - 1 - w.j) * 0.18, s = 1.75 * depth, y = GY - (rows - 1 - w.j) * 55;
    let x = w.x + run * t * (0.8 + 0.4 * ((w.k * 37) % 10) / 10), f = run ? Math.sign(run) : (focus > x ? 1 : -1);
    let pose, expr = 'surprised', prop = null, rot = 0;
    if (run) { pose = walkPose(t * 2.6 * Math.PI * 2 + w.ph, { run: true }); expr = 'joy'; }
    else if (mode === 'freeze') { pose = [POSES.stand, POSES.relaxed, POSES.holdFront, POSES.phone][w.k % 4]; expr = ['surprised', 'shocked', 'awe'][w.k % 3]; }
    else { pose = phones && w.k % 3 !== 1 ? P('phone', t, w.k) : P(['handsOnHead', 'stand', 'cheer', 'wave'][w.k % 4], t, w.k); prop = phones && w.k % 3 !== 1 ? 'phone' : null; expr = ['awe', 'joy', 'surprised', 'happy'][w.k % 4]; }
    if (w.k === 5 && t > faintAt) { rot = -Math.PI / 2 * ease.inOut(prog(t, faintAt, faintAt + 0.5)) * f; expr = 'sleepy'; pose = POSES.stand; prop = null; }
    g.save(); if (w.j < rows - 1) g.globalAlpha *= 0.85;
    drawFigure(g, { x, y: y - (rot ? 0 : 0), s, facing: f, outfit: woman(w.k + seed * 3), pose, expr, look: [f, -0.1], prop, rot, rim: { color: '#ffe8f0', dir: [0.6, -0.8] } });
    if (prop === 'phone') { const [hx, hy] = headPos({ x, y, s, facing: f, pose }); flash(g, hx + f * 60, hy + 20, t, w.k); }
    if (rot && w.k === 5) for (let i = 0; i < 3; i++) FX.sparkle(g, x + Math.cos(t * 5 + i * 2) * 50, y - 120 + Math.sin(t * 5 + i * 2) * 15, 14, '#fff0a0', 0.9);
    g.restore();
  }
}

// ---------- TITLE ----------
function title(g, t, info) {
  bgFor(g, t, 'void'); const lines = info.lines || [''], a = ease.out(prog(t, 0, 0.5)) * clamp((info.dur - t) / 0.4);
  const size = info.big ? 170 : 96, gap = size * 1.2, y0 = E.H / 2 - (lines.length - 1) * gap / 2, z = 1 + 0.03 * t;
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  lines.forEach((ln, i) => { const li = ease.out(prog(t, 0.1 + i * 0.25, 0.5 + i * 0.25)); const sz = Math.min(size, E.W * 0.86 / Math.max(1, measure(g, ln, size) / size)); text(g, ln, E.W / 2, y0 + i * gap + (1 - li) * 30, { size: sz, color: i === lines.length - 1 ? '#ffd0a0' : '#fff0f6', glow: 30, glowColor: 'rgba(255,90,160,.8)', spacing: 3, alpha: a * li }); });
  g.restore();
  if (info.hearts) floatHearts(g, t, E.W * 0.15, E.W * 0.85, E.H * 1.05, 16, 9, a, 26, 900);
  if (info.shot.id === 's001') { g.save(); g.globalAlpha *= a; for (let i = 0; i < 9; i++) { const x = E.W * (0.1 + i * 0.1), k = i === 4; drawFigure(g, { x, y: E.H * 0.97, s: 0.9, facing: 1, outfit: k ? HERO : woman(i), pose: P('stand', t, i), expr: k ? 'nervous' : 'smile', look: [k ? 0 : (x < E.W / 2 ? 1 : -1), 0], rim: { color: '#ffa0c8', dir: [0, -1] } }); } g.restore(); }
  FX.dust(g, t, { count: 50, color: '#ffd8e8', a: 0.3 });
}

// ---------- BIG FACE ----------
function face(g, t, info) {
  const w = info.who || 'h', r = 280, cx = E.W / 2, cy = E.H * 0.47, z = 1 + 0.07 * ease.inOut(info.p);
  bgFor(g, t, info.bg, w === 'c' ? 1 : -1);
  const ex = kv(info.e, info.p, 'neutral');
  if (info.rings) FX.rings(g, cx, cy, t, { count: 3, r0: r * 1.05, r1: r * 1.9, speed: 0.8, color: '#ffc4dc', a: 0.3 });
  const [sx, sy] = ex === 'shocked' ? shake(t, 6 * (1 - prog(t, 0.3, 1.0)), 9) : [0, 0];
  g.save(); g.translate(cx + sx, cy + sy); g.scale(z, z); g.translate(-cx, -cy);
  bigFace(g, cx, cy, r, { outfit: OUT[w], expr: ex, look: info.l || [0, 0], talk: info.talk ? talkOn(info) : 0, rimColor: '#ffa0c8', rimSide: w === 'c' ? -1 : 1, tilt: 0.03 * Math.sin(t * 1.3) });
  if (info.blush) blush(g, cx, cy, r, ease.out(prog(t, 0.3, 1)));
  if (info.crown) crown(g, cx, cy - r * 1.08 + 10 * (1 - ease.outBack(prog(t, 0.3, 0.9))), 1.6, ease.out(prog(t, 0.3, 0.6)));
  g.restore();
  if (info.crown) sparkles(g, t, 10, [cx - 400, cy - 450, 800, 300], '#fff0a0', 4);
  if (info.mics) { const cols = ['#e04a5a', '#3a8ae0', '#f0b040', '#40b890', '#8a5ad8']; for (let i = 0; i < 5; i++) { const a0 = -0.9 + i * 0.45, bx = cx + Math.sin(a0) * 600, by = E.H + 40, mx = cx + Math.sin(a0) * 360 + 6 * Math.sin(t * 2 + i), my = cy + 260 - Math.cos(a0) * 40; seg(g, [[bx, by], [mx, my]], 16, '#2a2030'); circle(g, mx, my, 34, '#3a3040'); g.fillStyle = cols[i]; g.save(); g.translate(lerp(bx, mx, 0.7), lerp(by, my, 0.7)); rr(g, -34, -24, 68, 48, 6); g.fill(); g.restore(); } }
  if (info.qs) info.qs.forEach((q, i) => bubbleSay(g, i ? cx + 480 : cx - 480, cy - 250 + i * 140, q, ease.outBack(prog(info.p, 0.15 + i * 0.4, 0.25 + i * 0.4)), 42));
  if (info.say) { const [str, at] = info.say; bubbleSay(g, cx + 400, cy - 240, str, ease.outBack(prog(info.p, at, at + 0.08)), 56); }
  if (info.dim) veil(g, '#0a0410', 0.25 * ease.inOut(info.p));
  FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
}

// ---------- ROOM ----------
function room(g, t, info) {
  const lie = info.pose === 'lie', cam = { z: 1.15 + 0.12 * ease.inOut(info.p), x: -60 + 10 * t, y: lie ? 150 : -40 };
  const { GY } = myRoom(g, t, cam, { tod: info.tod });
  layer(g, cam, 1, (g) => {
    const x = E.W * 0.45, s = 1.7, ex = kv(info.e, info.p);
    let pose = P(info.phone ? 'phone' : 'sit', t); if (info.stretch) pose = posesAt(t, [[0, POSES.sit], [info.dur * 0.25, POSES.cheer], [info.dur * 0.6, POSES.sit]]);
    const fig = lie ? { x: E.W * 0.47, y: GY + 40, s, rot: -Math.PI / 2, facing: 1, pose: POSES.lie, outfit: HERO, expr: ex, look: info.l, shadow: false, rim: { color: '#c89aff', dir: [0, -1] } }
      : { x, y: GY, s, facing: 1, pose, outfit: HERO, expr: ex, look: info.l, prop: info.phone ? 'phone' : null, rim: { color: '#ffd0a0', dir: [0.6, -0.8] } };
    if (!lie) FX.bed(g, { x: x - 380, y: GY, w: 560, color: '#7a64b8', frame: '#3a2a58', pillow: '#e0d4f4' });
    drawFigure(g, fig); const [hx, hy] = headPos(fig);
    if (info.phone) glow(g, hx + 50, hy + 40, 260, '#8fd0ff', 0.35);
    if (info.thought) info.thought.forEach((k, i) => { const a = ease.outBack(prog(t, 0.6 + i * 1.4, 1.0 + i * 1.4)); if (a <= 0) return; const bx = hx + 140 + i * 280, by = hy - 330 + (i % 2) * 40; g.save(); g.translate(bx, by); g.scale(a, a); circle(g, 0, 0, 120, 'rgba(255,240,246,.92)'); for (let d = 0; d < 3; d++) circle(g, -130 - d * 30 - i * 40, 110 + d * 30, 14 - d * 4, 'rgba(255,240,246,.92)');
      const of = k === 'dad' ? { top: 'suit', color: '#3a4a6a', head: 'none' } : k === 'grandpa' ? { top: 'tshirt', color: '#8a7a6a', head: 'fedora' } : { top: 'tshirt', color: '#40b890', head: 'cap' };
      drawFigure(g, { x: 0, y: 90, s: 0.62, facing: 1, outfit: of, pose: k === 'neighbor' ? POSES.cheer : POSES.wave, expr: 'happy', rim: false, shadow: false }); if (k === 'neighbor') { note(g, 50, -60, 14, '#7a2a58', 1); note(g, 80, -30, 12, '#7a2a58', 1); } if (k === 'grandpa') seg(g, [[30, 90], [36, 10]], 5, '#6a4a2a'); g.restore(); });
  });
  if (info.tod !== 'day') veil(g, '#060310', 0.15);
  FX.dust(g, t, { count: 20, color: '#e8d8ff', a: 0.2 });
}

// ---------- PHONE ----------
function phone(g, t, info) {
  bgFor(g, t, info.mode === 'nocall' ? 'night' : 'room');
  const w = 470, h = 900, x = E.W / 2 - w / 2, y = E.H / 2 - h / 2 + 30 + 20 * (1 - ease.out(prog(t, 0, 0.6))), m = info.mode;
  const [sx] = m.startsWith('flood') ? shake(t, 5, 22) : [0];
  g.save(); g.translate(E.W / 2 + sx, E.H / 2); g.rotate(-0.03); g.translate(-E.W / 2, -E.H / 2);
  glow(g, E.W / 2, E.H / 2, 700, '#8fd0ff', 0.25); rr(g, x - 16, y - 16, w + 32, h + 32, 64); g.fillStyle = '#100a14'; g.fill();
  g.save(); rr(g, x, y, w, h, 50); g.clip(); g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#1a0c28', '#4a2a5a']); g.fillRect(x, y, w, h);
  if (m.startsWith('flood')) {
    text(g, '7:12', x + w / 2, y + 150, { size: 100, color: '#fff', font: FONTS.ui, weight: 300 });
    const msgs = m === 'flood' ? ['@sofi te mencionó', '+2,400 mensajes nuevos', '@noticias24: ¿eres tú?', 'Solicitud de amistad x999', '@lau: ¡¡ES ÉL!!', 'Llamada perdida (87)', '@cami te etiquetó', '+10,000 seguidores'] : ['@mamá: ¿ya viste?', 'NOTICIAS: ÚLTIMA HORA', '+80 mensajes', '@sofi: ¡¡OTRO!!', 'Llamada perdida (12)', '@lau: ¿quién es?'];
    const n = Math.min(msgs.length, Math.floor(t / 0.38) + 1);
    for (let i = 0; i < n; i++) { const yy = y + 240 + (n - 1 - i) * 82; if (yy > y + h - 40) continue; const k = i === n - 1 ? ease.outBack(prog(t, i * 0.38, i * 0.38 + 0.25)) : 1; g.save(); g.globalAlpha *= clamp(k); rr(g, x + 20, yy, w - 40, 70, 20); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); heart(g, x + 55, yy + 40, 14, ['#ff4d8d', '#5ab0ff', '#f0b040'][i % 3]); text(g, msgs[i], x + 85, yy + 36, { size: 24, color: '#2a1a2a', font: FONTS.ui, weight: 800, align: 'left' }); g.restore(); }
    const badge = Math.floor(10 + t * 2400); circle(g, x + w - 60, y + 90, 40, '#ff3040'); text(g, badge > 9999 ? '9999+' : String(badge), x + w - 60, y + 92, { size: 22, color: '#fff', font: FONTS.ui, weight: 900 });
  } else {
    const calling = info.p < 0.45; bigFace(g, x + w / 2, y + 260, 110, { outfit: TONO, expr: 'smile', look: [0, 0], rimColor: '#8fd0ff' });
    text(g, 'Toño', x + w / 2, y + 440, { size: 54, color: '#fff', font: FONTS.ui, weight: 900 });
    if (calling) text(g, 'Llamando' + '.'.repeat(1 + Math.floor(t * 3) % 3), x + w / 2, y + 500, { size: 32, color: 'rgba(255,255,255,.7)', font: FONTS.ui, weight: 700 });
    else { rr(g, x + 30, y + 520, w - 60, 150, 24); g.fillStyle = 'rgba(255,60,80,.9)'; g.fill(); text(g, 'El número que marcó', x + w / 2, y + 570, { size: 30, color: '#fff', font: FONTS.ui, weight: 900 }); text(g, 'NO EXISTE', x + w / 2, y + 625, { size: 44, color: '#fff', font: FONTS.ui, weight: 900 }); }
    circle(g, x + w / 2, y + h - 140, 56, calling ? '#e03040' : '#6a5a6a'); seg(g, [[x + w / 2 - 26, y + h - 134], [x + w / 2 + 26, y + h - 134]], 12, '#fff');
  }
  g.restore(); rr(g, E.W / 2 - 60, y + 14, 120, 30, 15); g.fillStyle = '#100a14'; g.fill(); g.restore();
  if (m.startsWith('flood')) FX.rings(g, E.W / 2, E.H / 2, t, { count: 2, r0: 320, r1: 560, color: '#9fe0ff', a: 0.35, speed: 2.5 });
}

// ---------- NEWS ----------
function news(g, t, info) {
  const iv = info.mode === 'interview', cam = { z: (iv ? 1.05 : 1.15) + 0.06 * ease.inOut(info.p), x: 0, y: -20 };
  const { GY } = studio(g, t, cam, { screen: (g, x, y, w, h) => { if (iv) { bigFace(g, x + w / 2, y + h * 0.55, 130, { outfit: HERO, expr: 'happy', look: [0, 0], talk: talkOn(info), rimColor: '#ffa0c8' }); text(g, 'EN VIVO', x + 90, y + 40, { size: 30, color: '#ff4d6d', font: FONTS.ui, weight: 900 }); } else { const k = ease.out(prog(t, 0.6, 1.2)); g.save(); g.globalAlpha *= k; for (let i = 0; i < 5; i++) drawFigure(g, { x: x + w * (0.15 + i * 0.18), y: y + h - 10, s: 0.9, facing: 1, outfit: { top: 'suit', color: '#2a2a3a', head: 'none' }, pose: POSES.stand, expr: 'neutral', alpha: i === 2 ? 1 : 0.25 * (1 - prog(t, 1, 2.5)), rim: false, shadow: false }); g.restore(); text(g, '?', x + w * 0.5, y + 70, { size: 80, color: '#fff', font: FONTS.ui, weight: 900, alpha: k }); } } });
  layer(g, cam, 1, (g) => {
    if (iv) {
      FX.chair(g, E.W * 0.3, GY, 1.4); FX.chair(g, E.W * 0.7, GY, 1.4);
      drawFigure(g, { x: E.W * 0.32, y: GY, s: 1.8, facing: 1, outfit: ANCHOR, pose: P('talk', t), expr: 'happy', look: [1, 0], prop: 'paper', rim: { color: '#ff8ab8', dir: [0.6, -0.8] } });
      drawFigure(g, { x: E.W * 0.68, y: GY, s: 1.8, facing: -1, outfit: HERO, pose: P('sit', t), expr: 'happy', look: [1, 0], rim: { color: '#ff8ab8', dir: [-0.6, -0.8] } });
      for (let i = 0; i < 3; i++) { const x = E.W * (0.08 + i * 0.42) + (i === 1 ? -E.W * 0.01 : 0); if (i === 1) continue; drawFigure(g, { x, y: GY + 60, s: 2.1, facing: x < E.W / 2 ? 1 : -1, outfit: woman(i + 20), pose: P('holdFront', t, i), expr: 'awe', look: [1, -0.2], rim: false }); rr(g, x + (x < E.W / 2 ? 30 : -110), GY - 260, 80, 60, 8); g.fillStyle = '#2a2a30'; g.fill(); circle(g, x + (x < E.W / 2 ? 120 : -120), GY - 230, 22, '#4a4a58'); }
    } else {
      newsDesk(g, E.W / 2, GY); drawFigure(g, { x: E.W / 2, y: GY - 40, s: 1.7, facing: 1, outfit: ANCHOR, pose: P('explain', t), expr: 'surprised', look: [0, 0], talk: talkOn(info) * 0.6, rim: { color: '#ff8ab8', dir: [0.6, -0.8] } });
      newsDesk(g, E.W / 2, GY + 2);
    }
  });
  // lower third + ticker
  const k = ease.out(prog(t, 0.3, 0.7)), br = info.breaking && Math.floor(t * 3) % 2 === 0;
  g.save(); g.translate((1 - k) * -E.W, 0); rr(g, 80, E.H - 300, 1200, 90, 8); g.fillStyle = br ? '#ff2040' : '#e8304a'; g.fill(); text(g, info.head || '', 110, E.H - 255, { size: 50, color: '#fff', font: FONTS.ui, weight: 900, align: 'left', spacing: 1 });
  rr(g, 80, E.H - 210, 760, 60, 8); g.fillStyle = '#fff'; g.fill(); text(g, info.sub || '', 110, E.H - 180, { size: 36, color: '#e8304a', font: FONTS.ui, weight: 900, align: 'left', spacing: 2 }); g.restore();
  g.fillStyle = '#1a0a20'; g.fillRect(0, E.H - 70, E.W, 70); const tk = 'ÚLTIMA HORA · EL PLANETA REACCIONA · LAS MUJERES SIGUEN DIRIGIENDO TODO CON NORMALIDAD · ¿QUIÉN ES ÉL? · '; text(g, tk + tk, E.W - (t * 220) % (measure(g, tk, 30, FONTS.ui, 900)), E.H - 35, { size: 30, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' });
  if (Math.floor(t * 1.6) % 2 === 0) circle(g, E.W - 260, 80, 14, '#ff3040'); text(g, 'EN VIVO', E.W - 240, 82, { size: 32, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' });
}

// ---------- CROWD (street) ----------
function crowd(g, t, info) {
  const m = info.mode, sp = m === 'chase' ? 420 : 0, cam = { z: 1.1 + (m === 'freeze' ? 0.12 * ease.inOut(info.p) : 0), x: sp * t, y: -20 };
  const { GY } = streetSet(g, t, cam, { tod: 'day' });
  layer(g, cam, 1, (g) => {
    if (m === 'chase') {
      const hx = E.W * 0.62 + sp * t; drawFigure(g, { x: hx, y: GY, s: 1.8, facing: 1, outfit: HERO, pose: walkPose(t * 2.8 * Math.PI * 2, { run: true }), expr: 'scared', look: [-1, 0], rim: { color: '#fff', dir: [0.6, -0.8] } });
      women(g, t, GY, { n: 18, x0: -E.W * 0.5, x1: E.W * 0.4, run: sp * 0.98, seed: 4, rows: 3 });
      for (let i = 0; i < 6; i++) { const x = hx - 300 - i * 120, y = GY - 420 - (i % 2) * 60; flash(g, x, y, t, i + 3); }
      text(g, '¡UNA SELFIE!', hx - 520, GY - 560, { size: 54, color: '#fff0a0', font: FONTS.ui, weight: 900, glow: 12, glowColor: 'rgba(255,90,160,.7)' });
    } else if (m === 'run') {
      women(g, t, GY, { n: 18, x0: -E.W * 0.6, x1: E.W * 0.9, run: 520, seed: 8, rows: 3 });
      drawFigure(g, { x: E.W * 0.2, y: GY, s: 1.8, facing: 1, outfit: HERO, pose: P('shrug', t), expr: 'confused', look: [1, 0], rim: { color: '#fff', dir: [0.6, -0.8] } });
    } else {
      const hx = E.W / 2, walkK = m === 'freeze' ? clamp(1 - prog(info.p, 0.25, 0.4)) : 0;
      women(g, t, GY, { n: 18, x0: -100, x1: E.W + 100, focus: hx, seed: m === 'freeze' ? 2 : 6, rows: 3, mode: m, phones: info.phones, faintAt: info.faint ? info.dur * 0.72 : 99, avoid: [[hx - 160, hx + 160]] });
      drawFigure(g, { x: hx + (m === 'freeze' ? lerp(-200, 0, ease.out(prog(info.p, 0, 0.35))) : 0), y: GY, s: 1.85, facing: 1, outfit: HERO, pose: walkK > 0 ? walkPose(t * 1.6 * Math.PI * 2) : P(m === 'stare' ? 'shrug' : 'stand', t), expr: m === 'stare' ? 'nervous' : 'neutral', look: [0, 0], rim: { color: '#fff', dir: [0.6, -0.8] } });
      const [ax, ay] = headPos({ x: hx, y: GY, s: 1.85, pose: POSES.stand }); glow(g, ax, ay, 300, '#fff0d0', 0.2);
    }
  });
  if (m === 'freeze') { const a = ease.out(prog(info.p, 0.4, 0.55)); text(g, '...', E.W / 2, E.H * 0.14, { size: 120, color: '#fff', font: FONTS.ui, weight: 900, alpha: a }); }
  FX.dust(g, t, { count: 20, color: '#fff0e0', a: 0.2 });
}

// ---------- COUNTER ----------
function counter(g, t, info) {
  bgFor(g, t, 'void'); const k = ease.in(prog(t, 0.4, info.dur - 0.5)), v = info.to * k * k;
  text(g, info.label, E.W / 2, E.H * 0.25, { size: 70, color: '#ffc4dc', font: FONTS.ui, weight: 900, spacing: 10 });
  text(g, fmt(v), E.W / 2, E.H * 0.45, { size: 180, color: '#fff0f6', font: FONTS.ui, weight: 900, glow: 40, glowColor: 'rgba(255,90,160,.8)' });
  floatHearts(g, t, E.W * 0.1, E.W * 0.9, E.H * 1.05, 24, 3, clamp(t), 28, 1000);
  drawFigure(g, { x: E.W / 2, y: E.H * 0.92, s: 1.3, facing: 1, outfit: HERO, pose: P(k > 0.6 ? 'handsOnHead' : 'phone', t), prop: k > 0.6 ? null : 'phone', expr: k > 0.6 ? 'shocked' : 'happy', rim: { color: '#ffa0c8', dir: [0, -1] } });
  FX.dust(g, t, { count: 40, color: '#ffd8e8', a: 0.3 });
}

// ---------- LIST ----------
function list(g, t, info) {
  bgFor(g, t, 'studio'); const items = info.items || [], n = items.length, cw = 1100, ch = 160 + n * 120, cx = (E.W - cw) / 2, cy = (E.H - ch) / 2 - 40;
  const a = ease.out(prog(t, 0, 0.4)) * clamp((info.dur - t) / 0.3);
  g.save(); g.globalAlpha *= a; rr(g, cx, cy, cw, ch, 30); g.fillStyle = 'rgba(40,16,36,.92)'; g.fill(); g.strokeStyle = 'rgba(255,170,210,.35)'; g.lineWidth = 3; g.stroke();
  text(g, info.title || '', cx + 70, cy + 82, { size: 54, color: '#ffc4dc', font: FONTS.ui, weight: 900, align: 'left', spacing: 4 });
  items.forEach((it, i) => { const ti = 0.8 + i * (info.dur - 1.4) / n, k = ease.outBack(prog(t, ti, ti + 0.35)); if (k <= 0) return; const yy = cy + 200 + i * 120; text(g, String(i + 1), cx + 90, yy, { size: 52, color: '#ff8ab8', font: FONTS.ui, weight: 900, alpha: clamp(k) }); text(g, it, cx + 150, yy, { size: 54, color: '#fff0f6', font: FONTS.ui, weight: 800, align: 'left', alpha: clamp(k) }); text(g, '▲ ' + fmt(1e5 * (n - i) * (1 + t)), cx + cw - 60, yy, { size: 30, color: '#80e0a0', font: FONTS.ui, weight: 900, align: 'right', alpha: clamp(k) }); });
  g.restore(); FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
}

// ---------- CAFÉ ----------
function cafe(g, t, info) {
  const m = info.mode, cam = { z: m === 'talk' ? 1.35 : 1.12, x: (m === 'talk' ? 120 : 0) + 10 * t, y: m === 'talk' ? -40 : -20 };
  const { GY, M } = cafeSet(g, t, cam, { mood: 'dusk' });
  layer(g, cam, 1, (g) => {
    const rim = { color: M.rim, dir: [0.6, -0.8] }, hx = E.W * 0.38, tx = E.W * 0.5;
    if (m === 'free') {
      women(g, t, GY, { n: 9, x0: E.W * 0.62, x1: E.W * 1.05, focus: hx, seed: 11, rows: 2, mode: 'stare', phones: true });
      FX.chair(g, hx - 30, GY, 1.4); const T = cafeTable(g, hx + 110, GY); cup(g, hx + 120, T.top, 1.3);
      drawFigure(g, { x: hx, y: GY, s: 1.9, facing: 1, outfit: HERO, pose: P('sit', t), expr: 'joy', look: [1, 0], rim });
      drawFigure(g, { x: hx + 280, y: GY, s: 1.9, facing: -1, outfit: { top: 'tshirt', color: '#5a3a2a', head: 'bun' }, pose: P('holdFront', t), prop: 'cup', expr: 'happy', look: [-1, 0], rim });
      const a = ease.outBack(prog(info.p, 0.15, 0.3)); g.save(); g.translate(hx + 120, GY - 520); g.rotate(-0.08); g.scale(a, a); rr(g, -150, -50, 300, 100, 16); g.fillStyle = '#40c080'; g.fill(); text(g, 'GRATIS', 0, 4, { size: 60, color: '#fff', font: FONTS.ui, weight: 900, spacing: 4 }); g.restore();
      const b = ease.outBack(prog(info.p, 0.55, 0.7)); g.save(); g.translate(E.W * 0.2, GY - 640); g.scale(b, b); rr(g, -190, -60, 380, 120, 16); g.fillStyle = '#2a1a3a'; g.fill(); text(g, 'CINE · FILA 1', 0, -12, { size: 34, color: '#ffd060', font: FONTS.ui, weight: 900 }); text(g, 'ASIENTO VIP', 0, 32, { size: 30, color: '#fff', font: FONTS.ui, weight: 900 }); g.restore();
    } else {
      const three = m === 'three', sitK = m === 'sit' ? ease.inOut(prog(info.p, 0.2, 0.7)) : 1;
      FX.chair(g, hx - 30, GY, 1.4); const T = cafeTable(g, tx, GY); cup(g, tx - 60, T.top, 1.2); cup(g, tx + 60, T.top, 1.2);
      drawFigure(g, { x: hx, y: GY, s: 1.9, facing: 1, outfit: HERO, pose: P(m === 'talk' && (t % 4) < 2 ? 'talk' : 'sit', t), expr: m === 'sit' ? (sitK < 1 ? 'sad' : 'surprised') : 'happy', look: [1, 0], talk: m === 'talk' && (t % 4) < 2 ? 0.6 : three ? talkOn(info) : 0, rim });
      const gx = lerp(E.W * 1.1, E.W * 0.62, sitK); FX.chair(g, E.W * 0.62 + 30, GY, 1.4);
      drawFigure(g, { x: gx, y: GY, s: 1.9, facing: -1, outfit: GIRL, pose: sitK < 1 ? walkPose(t * 1.6 * Math.PI * 2) : P(m === 'talk' && (t % 4) >= 2 ? 'talk' : 'sit', t, 3), expr: m === 'three' ? 'joy' : 'smile', look: [1, 0], talk: m === 'talk' && (t % 4) >= 2 ? 0.6 : 0, rim });
      if (three) drawFigure(g, { x: E.W * 0.5, y: GY - 10, s: 1.7, facing: 1, outfit: TONO_PJ, pose: P('cheer', t), expr: 'joy', look: [0, 0], rim });
      if (m === 'talk') { const icons = ['note', 'film', 'joke']; icons.forEach((ic, i) => { const ph = (t * 0.35 + i / 3) % 1, x = tx - 120 + i * 120, y = GY - 480 - ph * 200, a = Math.sin(ph * Math.PI); if (ic === 'note') note(g, x, y, 22, '#fff0f6', a); else if (ic === 'film') { g.save(); g.globalAlpha *= a; rr(g, x - 30, y - 22, 60, 44, 6); g.fillStyle = '#fff0f6'; g.fill(); g.restore(); } else text(g, 'JA', x, y, { size: 44, color: '#fff0a0', font: FONTS.ui, weight: 900, alpha: a }); }); }
      if (three || m === 'talk') floatHearts(g, t, tx - 200, tx + 200, GY - 420, 6, 4, 0.8, 18, 280);
    }
  });
  FX.dust(g, t, { count: 25, color: '#ffd8e8', a: 0.25 });
}

// ---------- LAB ----------
function lab(g, t, info) {
  const m = info.mode, cam = { z: 1.12 + 0.05 * ease.inOut(info.p), x: 0, y: -20 }; const { GY, M } = labSet(g, t, cam, { mood: 'interiorWarm' });
  layer(g, cam, 1, (g) => {
    const rim = { color: '#bfe8ff', dir: [0.6, -0.8] }, hx = E.W * 0.3;
    if (m === 'measure') { g.fillStyle = '#f4f0e8'; g.fillRect(hx - 140, GY - 520, 90, 520); for (let i = 0; i < 26; i++) seg(g, [[hx - 140, GY - i * 20], [hx - 140 + (i % 5 ? 20 : 45), GY - i * 20]], 3, '#5a4a5a'); rr(g, hx - 70, GY - 16, 140, 16, 4); g.fillStyle = '#5a5a6a'; g.fill(); }
    drawFigure(g, { x: hx, y: GY - (m === 'measure' ? 16 : 0), s: 1.85, facing: 1, outfit: HERO, pose: P(m === 'measure' ? 'stand' : 'shrug', t), expr: m === 'measure' ? 'nervous' : 'surprised', look: [1, 0], rim });
    const n = 4; for (let i = 0; i < n; i++) { const k = m === 'arrive' ? ease.inOut(prog(info.p, i * 0.1, 0.5 + i * 0.1)) : 1, x = lerp(E.W * 1.15 + i * 120, E.W * (0.52 + i * 0.13), k), moving = k < 1;
      drawFigure(g, { x, y: GY, s: 1.85, facing: -1, outfit: SCIENTIST(i), pose: moving ? walkPose(t * 1.7 * Math.PI * 2 + i) : P(i % 2 ? 'point' : 'think', t, i), prop: moving ? null : (i % 2 ? 'pointer' : 'paper'), expr: i % 2 ? 'thinking' : 'determined', look: [1, -0.1], rim }); }
    if (m === 'measure') { const rows = [['ALTURA', '1.72 m'], ['PESO', '68 kg'], ['RONCA', 'SÍ'], ['CALCETINES', 'DISPAREJOS'], ['NIVEL DE NERVIOS', '97%']]; rows.forEach(([a, b], i) => { const k = ease.out(prog(t, 0.5 + i * 0.9, 0.8 + i * 0.9)); if (k <= 0) return; g.save(); g.globalAlpha *= k; rr(g, hx + 150, GY - 640 + i * 78, 430, 62, 12); g.fillStyle = 'rgba(20,30,50,.85)'; g.fill(); text(g, a, hx + 175, GY - 608 + i * 78, { size: 28, color: '#9fe0ff', font: FONTS.ui, weight: 900, align: 'left' }); text(g, b, hx + 560, GY - 608 + i * 78, { size: 30, color: '#fff', font: FONTS.ui, weight: 900, align: 'right' }); g.restore(); }); }
  });
  FX.dust(g, t, { count: 20, color: '#e0f0ff', a: 0.2 });
}

// ---------- MUSEUM ----------
function museum(g, t, info) {
  const m = info.mode, cam = { z: 1.1 + 0.08 * ease.inOut(info.p), x: m === 'line' ? -40 * t : 0, y: -20 }; const { GY } = museumSet(g, t, cam);
  layer(g, cam, 1, (g) => {
    const cx = E.W * 0.5, w = 520, h = 620;
    // pedestal + hero eating
    rr(g, cx - w / 2 - 20, GY - 60, w + 40, 60, 6); g.fillStyle = '#f4ece4'; g.fill(); FX.stool(g, cx, GY - 60, 1.4, '#6a4a3a');
    const H = { x: cx, y: GY - 60, s: 1.7, facing: 1, outfit: HERO, pose: P(t % 3 < 1.5 ? 'holdFront' : 'sit', t), expr: m === 'line' ? 'sad' : 'nervous', look: [0.4, 0.1], rim: { color: '#fff8e8', dir: [0.6, -0.8] } };
    drawFigure(g, H); const [hx, hy] = headPos(H); g.save(); g.translate(hx + 70, hy + 90); rr(g, -34, -16, 68, 32, 10); g.fillStyle = '#e8c080'; g.fill(); g.fillStyle = '#80c060'; g.fillRect(-32, -2, 64, 6); g.restore();
    // glass case
    g.fillStyle = 'rgba(200,230,255,.14)'; g.fillRect(cx - w / 2, GY - 60 - h, w, h); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 4; g.strokeRect(cx - w / 2, GY - 60 - h, w, h); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(cx - w / 2 + 40, GY - 60 - h); g.lineTo(cx - w / 2 + 120, GY - 60 - h); g.lineTo(cx - w / 2 + 20, GY - 60); g.lineTo(cx - w / 2, GY - 60); g.closePath(); g.fill();
    // plaque
    const pk = ease.outBack(prog(info.p, 0.3, 0.45)); g.save(); g.translate(cx, GY - 60 - h - 70); g.scale(pk, pk); rr(g, -300, -55, 600, 110, 10); g.fillStyle = '#c0a060'; g.fill(); rr(g, -288, -43, 576, 86, 6); g.fillStyle = '#2a2018'; g.fill(); text(g, 'EL ÚLTIMO HOMBRE', 0, -8, { size: 46, color: '#f0d890', font: FONTS.serif, weight: 900 }); text(g, 'Hábitat natural: el sillón', 0, 30, { size: 22, color: '#c0a870', font: FONTS.ui, weight: 800 }); g.restore();
    // visitors
    if (m === 'line') { for (let i = 0; i < 14; i++) { const x = E.W * 0.72 + i * 150 - 40 * t, side = x < cx ? 1 : -1; if (x < cx + w / 2 + 40) continue; drawFigure(g, { x, y: GY, s: 1.7, facing: -1, outfit: woman(i + 30), pose: i % 3 === 0 ? P('phone', t, i) : P(i % 2 ? 'stand' : 'crossArms', t, i), prop: i % 3 === 0 ? 'phone' : null, expr: ['awe', 'happy', 'neutral', 'sleepy'][i % 4], look: [1, 0], rim: { color: '#fff8e8', dir: [0.6, -0.8] } }); if (i % 3 === 0) flash(g, x - 60, GY - 300, t, i); }
      for (let i = 0; i < 10; i++) { const x = E.W * 0.72 + i * 150; seg(g, [[x, GY], [x, GY - 160]], 8, '#c0a060'); } seg(g, Array.from({ length: 10 }, (_, i) => [E.W * 0.72 + i * 150, GY - 150 + (i % 2) * 20]), 6, '#c03040');
      drawFigure(g, { x: E.W * 0.18, y: GY, s: 1.7, facing: 1, outfit: woman(40), pose: P('phone', t), prop: 'phone', expr: 'happy', look: [1, 0], rim: false }); flash(g, E.W * 0.18 + 60, GY - 300, t, 41);
      text(g, 'FILA: 4 HORAS', E.W * 0.86, GY - 520, { size: 40, color: '#c03040', font: FONTS.ui, weight: 900 }); }
    else for (let i = 0; i < 3; i++) { const x = [E.W * 0.15, E.W * 0.8, E.W * 0.92][i]; drawFigure(g, { x, y: GY, s: 1.7, facing: x < cx ? 1 : -1, outfit: woman(i + 50), pose: P(i === 1 ? 'phone' : 'think', t, i), prop: i === 1 ? 'phone' : null, expr: 'awe', look: [1, 0], rim: false }); }
  });
  FX.dust(g, t, { count: 20, color: '#fff8e8', a: 0.2 });
}

// ---------- STREET (night, alone) ----------
function street(g, t, info) {
  const cam = { z: 1.15, x: 120 * t, y: -40 }; const { GY } = streetSet(g, t, cam);
  layer(g, cam, 1, (g) => {
    const x = E.W * 0.45 + 120 * t; drawFigure(g, { x, y: GY, s: 1.8, facing: 1, outfit: HERO, pose: walkPose(t * 1.3 * Math.PI * 2), expr: 'sad', look: [0.6, 0.5], rim: { color: '#ffc8a0', dir: [0.6, -0.8] } });
    const says = ['¡ES ÉL!', '¡EL ÚLTIMO!', '¡EL HOMBRE!', '¡MÍRALO!'];
    for (let i = 0; i < 4; i++) { const wx = E.W * 1.2 + i * 420 - 160 * t, f = -1; drawFigure(g, { x: wx, y: GY, s: 1.7, facing: f, outfit: woman(i + 60), pose: walkPose(t * 1.6 * Math.PI * 2 + i), expr: 'awe', look: [-1, 0], rim: { color: '#ffc8a0', dir: [-0.6, -0.8] } }); const d = Math.abs(wx - x); if (d < 420) bubbleSay(g, wx, GY - 470, says[i], clamp((420 - d) / 120), 34); }
  });
  FX.dust(g, t, { count: 20, color: '#ffd8e8', a: 0.2 });
}

// ---------- MONTAGE (women running the world) ----------
function montage(g, t, info) {
  bgFor(g, t, 'void'); const jobs = [['DOCTORA', '#5ad0c8', { top: 'labcoat', head: 'bun' }, 'cross'], ['PILOTA', '#5ab0ff', { top: 'suit', color: '#2a3a6a', head: 'cap', headColor: '#2a3a6a' }, 'plane'], ['ASTRONAUTA', '#3a2a6a', { top: 'tracksuit', color: '#e8e8f0', head: 'none' }, 'stars'], ['PRESIDENTA', '#e05a8a', { top: 'suit', color: '#d84a5a', head: 'ponytail' }, 'flag'], ['INGENIERA', '#f0b040', { top: 'jersey', color: '#e07a40', head: 'cap', headColor: '#ffd040' }, 'gear'], ['CIENTÍFICA', '#8a5ad8', { top: 'labcoat', head: 'curly', face: 'glasses' }, 'atom']];
  const cw = 560, ch = 400, gx = (E.W - cw * 3 - 40) / 2, gy = 60;
  jobs.forEach(([lab, col, of, ic], i) => { const k = ease.outBack(prog(t, 0.3 + i * 0.6, 0.7 + i * 0.6)); if (k <= 0) return; const x = gx + (i % 3) * (cw + 20), y = gy + Math.floor(i / 3) * (ch + 20);
    g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(k, k); g.translate(-cw / 2, -ch / 2); rr(g, 0, 0, cw, ch, 24); g.fillStyle = linGrad(g, 0, 0, 0, ch, [shade(col, 0.2), shade(col, -0.3)]); g.fill();
    g.save(); rr(g, 0, 0, cw, ch, 24); g.clip();
    if (ic === 'stars') FX.stars(g, t, { area: [0, 0, cw, ch], count: 40 });
    if (ic === 'plane') { g.save(); g.translate(cw * 0.75 + 20 * Math.sin(t), ch * 0.3); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 70, 14, 0, 0, 7); g.fill(); poly(g, [[-10, 0], [20, -50], [30, -50], [20, 0]], '#fff'); poly(g, [[-10, 0], [20, 50], [30, 50], [20, 0]], '#fff'); g.restore(); }
    if (ic === 'cross') { g.fillStyle = '#fff'; g.fillRect(cw * 0.75 - 15, ch * 0.2, 30, 90); g.fillRect(cw * 0.75 - 45, ch * 0.2 + 30, 90, 30); }
    if (ic === 'flag') { seg(g, [[cw * 0.78, ch * 0.85], [cw * 0.78, ch * 0.15]], 6, '#ddd'); g.fillStyle = '#fff'; g.fillRect(cw * 0.78, ch * 0.15, 90, 56); g.fillStyle = col; g.fillRect(cw * 0.78, ch * 0.15 + 18, 90, 20); }
    if (ic === 'gear') { ring(g, cw * 0.78, ch * 0.3, 40, 16, '#fff'); for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4 + t; seg(g, [[cw * 0.78 + Math.cos(an) * 46, ch * 0.3 + Math.sin(an) * 46], [cw * 0.78 + Math.cos(an) * 60, ch * 0.3 + Math.sin(an) * 60]], 14, '#fff'); } }
    if (ic === 'atom') for (let a = 0; a < 3; a++) { g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.ellipse(cw * 0.78, ch * 0.3, 70, 22, a * Math.PI / 3 + t * 0.5, 0, 7); g.stroke(); }
    drawFigure(g, { x: cw * 0.35, y: ch - 30, s: 1.15, facing: 1, outfit: of, pose: P(['explain', 'point', 'wave', 'talk', 'crossArms', 'think'][i], t, i), expr: 'determined', look: [1, 0], rim: { color: '#fff', dir: [0.6, -0.8] } });
    if (ic === 'stars') { circle(g, cw * 0.35 + 4, ch - 30 - 208 * 1.15, 40, 'rgba(200,230,255,.35)'); ring(g, cw * 0.35 + 4, ch - 30 - 208 * 1.15, 40, 4, '#fff'); }
    g.restore(); text(g, lab, cw - 24, ch - 40, { size: 44, color: '#fff', font: FONTS.ui, weight: 900, align: 'right', spacing: 2, glow: 10, glowColor: 'rgba(0,0,0,.5)' }); g.restore(); });
  const a = ease.out(prog(info.p, 0.85, 0.95)); text(g, 'EL MUNDO SIGUE GIRANDO', E.W / 2, E.H - 70, { size: 54, color: '#ffd0a0', font: FONTS.ui, weight: 900, spacing: 4, alpha: a, glow: 16, glowColor: 'rgba(255,90,160,.7)' });
}

// ---------- TOÑO APPEARS ----------
function tono(g, t, info) {
  const cam = { z: 1.15 + 0.15 * ease.inOut(info.p), x: 0, y: -40 }; const { GY } = streetSet(g, t, cam, { tod: 'day' });
  layer(g, cam, 1, (g) => {
    women(g, t, GY, { n: 15, x0: -100, x1: E.W + 100, focus: E.W / 2, seed: 9, rows: 3, mode: 'stare', phones: true, avoid: [[E.W / 2 - 220, E.W / 2 + 220]] });
    glow(g, E.W / 2, GY - 250, 500, '#fff4d0', 0.35);
    const T = { x: E.W / 2, y: GY, s: 1.9, facing: 1, outfit: TONO_PJ, pose: posesAt(t, [[0, POSES.stand], [info.dur * 0.35, POSES.cheer], [info.dur * 0.55, POSES.shrug]]), expr: info.p < 0.35 ? 'sleepy' : info.p < 0.55 ? 'sleepy' : 'confused', look: [0, 0], talk: info.p > 0.55 ? talkOn(info) : 0, rim: { color: '#fff', dir: [0.6, -0.8] } };
    drawFigure(g, T); const [hx, hy] = headPos(T);
    if (info.p > 0.3 && info.p < 0.55) text(g, '*bostezo*', hx + 150, hy - 60, { size: 40, color: '#fff', font: FONTS.ui, weight: 900 });
    for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; if (info.p < 0.35) text(g, 'z', hx + 50 + ph * 60, hy - 50 - ph * 120, { size: 36 + i * 8, color: '#e8e0ff', font: FONTS.ui, weight: 900, alpha: Math.sin(ph * Math.PI) }); }
    if (info.p > 0.6) bubbleSay(g, hx + 260, hy - 160, 'ME QUEDÉ DORMIDO...', ease.outBack(prog(info.p, 0.6, 0.7)), 36);
  });
  const a = ease.outBack(prog(t, 0.2, 0.6)); text(g, '¡ES TOÑO!', E.W / 2, E.H * 0.12, { size: 90, color: '#ffd0a0', glow: 30, glowColor: 'rgba(90,170,255,.8)', spacing: 3, alpha: clamp(a) });
}

// ---------- REUNION ----------
function reunion(g, t, info) {
  const hug = info.mode === 'hug', cam = { z: hug ? 1.3 + 0.1 * ease.inOut(info.p) : 1.05, x: 0, y: hug ? -80 : -20 }; const { GY } = streetSet(g, t, cam, { tod: 'day' });
  layer(g, cam, 1, (g) => {
    if (hug) women(g, t, GY, { n: 15, x0: -100, x1: E.W + 100, focus: E.W / 2, seed: 9, rows: 3, mode: 'stare', phones: true, avoid: [[E.W / 2 - 260, E.W / 2 + 260]] });
    else { const k = ease.inOut(prog(info.p, 0.15, 0.9)); g.save(); g.globalAlpha *= 1 - k * 0.9; women(g, t, GY, { n: 15, x0: -100 - k * 900, x1: E.W + 100 + k * 900, focus: E.W / 2, seed: 9, rows: 3, run: 0, mode: 'freeze', avoid: [[E.W / 2 - 260, E.W / 2 + 260]] }); g.restore();
      const tw = E.W * 1.1 - 300 * t; g.save(); g.translate(tw, GY - 40); g.rotate(t * 3); g.strokeStyle = '#b08a5a'; g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(0, 0, 28 + i * 3, i, i + 3); g.stroke(); } g.restore(); }
    const close = hug ? ease.inOut(prog(info.p, 0, 0.35)) : 1, hx = lerp(E.W * 0.3, E.W * 0.47, close), tx = lerp(E.W * 0.7, E.W * 0.53, close);
    const hugP = { ...POSES.stand, eF: [30, -170], hF: [44, -150], eB: [24, -168], hB: [40, -148] };
    const running = hug && close < 1;
    drawFigure(g, { x: hx, y: GY, s: 1.9, facing: 1, outfit: HERO, pose: running ? walkPose(t * 2.6 * Math.PI * 2, { run: true }) : hug ? hugP : P('stand', t), expr: hug ? 'joy' : 'smile', look: [1, 0], rim: { color: '#fff', dir: [0.6, -0.8] } });
    drawFigure(g, { x: tx, y: GY, s: 1.9, facing: -1, outfit: TONO_PJ, pose: running ? walkPose(t * 2.6 * Math.PI * 2 + 1, { run: true }) : hug ? hugP : P('shrug', t), expr: hug ? 'joy' : 'confused', look: [1, 0], rim: { color: '#fff', dir: [-0.6, -0.8] } });
    if (hug && close >= 1) { floatHearts(g, t, E.W * 0.42, E.W * 0.58, GY - 420, 8, 5, 1, 22, 300); sparkles(g, t, 8, [E.W * 0.38, GY - 600, E.W * 0.24, 300], '#fff0a0', 6); }
    if (!hug) text(g, '...', E.W / 2, GY - 560, { size: 90, color: '#fff', font: FONTS.ui, weight: 900, alpha: ease.out(prog(info.p, 0.7, 0.85)) });
  });
  FX.dust(g, t, { count: 20, color: '#fff0e0', a: 0.2 });
}

// ---------- SPLIT ----------
function split(g, t, info) {
  const ex = info.e || ['neutral', 'neutral'];
  for (const i of [0, 1]) {
    g.save(); g.beginPath(); g.rect(i * E.W / 2, 0, E.W / 2, E.H); g.clip(); bgFor(g, t, info.bg, i ? 1 : -1);
    const cx = E.W * (i ? 0.75 : 0.25), cy = E.H * 0.52, r = 230, z = 1 + 0.06 * ease.inOut(info.p); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
    bigFace(g, cx, cy, r, { outfit: i ? GIRL : HERO, expr: ex[i], look: [i ? -0.8 : 0.8, 0.1], rimColor: '#ffa0c8', rimSide: i ? -1 : 1, tilt: (i ? -1 : 1) * 0.04 * Math.sin(t * 1.4) });
    if (info.blush) blush(g, cx, cy, r, ease.out(prog(t, 0.5, 1.3)));
    g.restore();
  }
  g.fillStyle = 'rgba(255,220,235,.9)'; g.fillRect(E.W / 2 - 3, 0, 6, E.H);
  const a = ease.out(prog(info.p, 0.55, 0.7)); text(g, 'ERES TÚ', E.W / 2, E.H * 0.1, { size: 80, color: '#ffd0a0', font: FONTS.title, glow: 26, glowColor: 'rgba(255,90,160,.8)', alpha: a, spacing: 4 });
  floatHearts(g, t, E.W * 0.38, E.W * 0.62, E.H * 0.95, 10, 7, ease.out(prog(t, 0.6, 1.4)), 26, 700);
  FX.dust(g, t, { count: 40, color: '#ffd8e8', a: 0.3 });
}

// ---------- END ----------
function end(g, t, info) {
  bgFor(g, t, 'void'); const a = ease.out(prog(t, 0.2, 0.8));
  text(g, '¿QUÉ HARÍAS SI FUERAS', E.W / 2, E.H * 0.17, { size: 80, color: '#fff0f6', glow: 30, glowColor: 'rgba(255,90,160,.8)', spacing: 3, alpha: a });
  text(g, 'EL ÚNICO HOMBRE?', E.W / 2, E.H * 0.28, { size: 80, color: '#ffd0a0', glow: 30, glowColor: 'rgba(255,90,160,.8)', spacing: 3, alpha: a });
  const b = ease.outBack(prog(t, 1.0, 1.6)); g.save(); g.translate(E.W / 2, E.H * 0.42); g.scale(b, b); rr(g, -260, -40, 520, 80, 40); g.fillStyle = '#ff4d8d'; g.fill(); text(g, 'COMENTA ABAJO', 0, 3, { size: 40, color: '#fff', font: FONTS.ui, weight: 900, spacing: 3 }); g.restore();
  const GY = E.H * 0.9; for (let i = 0; i < 11; i++) { const x = E.W * (0.08 + i * 0.084), k = ease.out(prog(t, 0.3 + i * 0.08, 0.8 + i * 0.08)), sp = i === 5 ? HERO : i === 6 ? TONO_PJ : i === 4 ? GIRL : woman(i + 70); drawFigure(g, { x, y: GY + (1 - k) * 40, s: 1.15, facing: x < E.W / 2 ? 1 : -1, outfit: sp, pose: P(i % 2 ? 'wave' : 'cheer', t, i), expr: 'joy', alpha: k, rim: { color: '#ffa0c8', dir: [0, -1] } }); }
  floatHearts(g, t, E.W * 0.2, E.W * 0.8, E.H, 12, 9, 1, 22, 700);
}

const T = { title, face, room, phone, news, crowd, counter, list, cafe, lab, museum, street, montage, tono, reunion, split, end };
for (const [id, sc] of PLAN) registerShot(id, { draw(g, t, info) { T[sc](g, t, info); } });

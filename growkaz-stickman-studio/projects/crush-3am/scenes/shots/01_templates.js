// "¿Y si tu crush te invitara a su casa a las 3 AM?" — scene templates driven by shots.json params.
import { E, registerShot, layer, blurLayer, veil, backdrop, ease, prog, clamp, lerp, shake, talkAmount, circle, ring, seg, rr, glow, alpha, shade, linGrad, text, measure, FONTS, rng, poly } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace, walkPose, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { myRoom, street as streetSet } from '../sets/rooms.js';
import { classroom, desk } from '../sets/school.js';
import { hall as hallSet, house as houseSet, darkHouse, roof as roofSet, deepSky, meteors } from '../sets/night.js';
import { HERO, GIRL, DAD, KID, HEART, BLUSH } from '../cast.js';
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

const OUT = { h: HERO, c: GIRL, d: DAD };
const bgFor = (g, t, bg, side = 1) => {
  const cam = { z: 1.6, x: 200 * side, y: -200 };
  const B = (fn) => { blurLayer(g, 14, fn); veil(g, '#0a0614', 0.3); };
  if (bg === 'nroom') B((g) => myRoom(g, t, cam));
  else if (bg === 'room') B((g) => myRoom(g, t, cam, { tod: 'day' }));
  else if (bg === 'hall') B((g) => hallSet(g, t, cam));
  else if (bg === 'night') B((g) => streetSet(g, t, cam));
  else if (bg === 'house') B((g) => houseSet(g, t, { z: 1.8, x: 0, y: -100 }, { door: 1, lit: 'up2' }));
  else if (bg === 'dark') B((g) => darkHouse(g, t, cam));
  else if (bg === 'roof') { B((g) => roofSet(g, t, { z: 1.3, x: 0, y: 0 }, { meteors: 1, rate: 1.4 })); }
  else { backdrop(g, ['#060418', '#141036', '#2a1a4a']); FX.stars(g, t, { count: 120, area: [0, 0, E.W, E.H] }); glow(g, E.W / 2, E.H / 2, 700, '#8a6ad8', 0.12); }
};

// ---------- TITLE ----------
function title(g, t, info) {
  bgFor(g, t, 'void'); const lines = info.lines || [''], a = ease.out(prog(t, 0, 0.5)) * clamp((info.dur - t) / 0.4);
  if (info.stars || info.shot.id === 's001') meteors(g, t, { rate: 0.9, a: 0.8 });
  const size = info.big ? 190 : 92, gap = size * 1.2, y0 = E.H / 2 - (lines.length - 1) * gap / 2 - (info.big ? 0 : 40), z = 1 + 0.03 * t;
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  lines.forEach((ln, i) => { const li = ease.out(prog(t, 0.1 + i * 0.25, 0.5 + i * 0.25)); const sz = Math.min(size, E.W * 0.86 / Math.max(1, measure(g, ln, size) / size)); text(g, ln, E.W / 2, y0 + i * gap + (1 - li) * 30, { size: sz, color: i === lines.length - 1 ? '#ffd0a0' : '#fff0f6', glow: 30, glowColor: 'rgba(160,110,255,.85)', spacing: 3, alpha: a * li }); });
  g.restore();
  if (info.big) { const r = 70, cx = E.W / 2, cy = E.H * 0.2; g.save(); g.globalAlpha *= a; FX.clock(g, cx, cy, r, (info.lines[0].startsWith('3:15') ? 3 * 3600 + 15 * 60 : 3 * 3600 + 4 * 60) + t * 20, { face: '#e8e0ff', ink: '#1a0c22' }); g.restore(); }
  if (info.shot.id === 's001') { g.save(); g.globalAlpha *= a; const GY = E.H * 0.97; drawFigure(g, { x: E.W * 0.2, y: GY, s: 1.3, facing: 1, outfit: HERO, pose: P('phone', t), prop: 'phone', expr: 'surprised', look: [1, 0], rim: { color: '#a090ff', dir: [0, -1] } }); drawFigure(g, { x: E.W * 0.8, y: GY, s: 1.3, facing: -1, outfit: GIRL, pose: P('wave', t, 2), prop: null, expr: 'smile', look: [-1, 0], rim: { color: '#a090ff', dir: [0, -1] } }); g.restore(); }
  if (info.stars) { const GY = E.H * 0.96; g.save(); g.globalAlpha *= a; for (const [x, of, f] of [[E.W * 0.46, HERO, 1], [E.W * 0.54, GIRL, -1]]) drawFigure(g, { x, y: GY, s: 0.9, facing: f, outfit: of, pose: P('sit', t, x), expr: 'happy', look: [0, -1], rim: { color: '#b0a0ff', dir: [0, -1] } }); heart(g, E.W / 2, GY - 230, 22, HEART, 0.8); g.restore(); }
  FX.dust(g, t, { count: 40, color: '#e0d8ff', a: 0.25 });
}

// ---------- BIG FACE ----------
function face(g, t, info) {
  const w = info.who || 'h', r = 280, cx = E.W / 2, cy = E.H * 0.47;
  let z = 1 + 0.07 * ease.inOut(info.p);
  bgFor(g, t, info.bg, w === 'c' ? 1 : -1);
  const ex = kv(info.e, info.p, 'neutral');
  if (info.rings) FX.rings(g, cx, cy, t, { count: 3, r0: r * 1.05, r1: r * 1.9, speed: 0.8, color: '#b8a8ff', a: 0.3 });
  if (info.beat) { const b = Math.pow(Math.abs(Math.sin(t * 5.5)), 8); z += b * 0.025; FX.rings(g, cx, cy, t, { count: 2, r0: r * 1.1, r1: r * 1.7, speed: 1.6, color: '#ff8ab0', a: 0.25 }); }
  const [sx, sy] = ex === 'shocked' && !info.freeze ? shake(t, 6 * (1 - prog(t, 0.3, 1.0)), 9) : [0, 0];
  g.save(); g.translate(cx + sx, cy + sy); g.scale(z, z); g.translate(-cx, -cy);
  bigFace(g, cx, cy, r, { outfit: OUT[w], expr: ex, look: info.l || [0, 0], talk: info.talk ? talkOn(info) : 0, rimColor: '#b8a0ff', rimSide: w === 'c' ? -1 : 1, tilt: info.freeze ? 0 : 0.03 * Math.sin(t * 1.3) });
  if (info.blush) blush(g, cx, cy, r, ease.out(prog(t, 0.3, 1)));
  if (info.sweat) for (let i = 0; i < 3; i++) { const ph = (t * 0.7 + i / 3) % 1; g.fillStyle = alpha('#9fd8ff', 0.9 * (1 - ph)); g.beginPath(); g.ellipse(cx + r * (0.8 + i * 0.08), cy - r * 0.5 + ph * 160 + i * 30, 12, 18, 0, 0, 7); g.fill(); }
  g.restore();
  if (info.torch) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, E.H, 0, cy - r, [alpha('#fff0c0', 0.35), alpha('#fff0c0', 0)]); g.beginPath(); g.moveTo(cx - 120, E.H); g.lineTo(cx + 120, E.H); g.lineTo(cx + 420, cy - r); g.lineTo(cx - 420, cy - r); g.closePath(); g.fill(); g.restore(); veil(g, '#05030a', 0.12); }
  if (info.freeze) { const k = ease.out(prog(t, 0.2, 0.8)); veil(g, '#8fd0ff', 0.14 * k, 'source-over'); sparkles(g, t, 16, [0, 0, E.W, E.H], '#d8f0ff', 5); pop(g, '...', cx + 420, cy - 300, k, 120, '#e0f4ff', 'rgba(120,200,255,.8)'); }
  if (info.hearts) floatHearts(g, t, cx - 500, cx + 500, E.H * 1.05, 16, 5, ease.out(prog(t, 0.4, 1.2)), 28, 900);
  if (info.beat) { const b = Math.pow(Math.abs(Math.sin(t * 5.5)), 6); heart(g, cx + 470, cy - 230, 50 + b * 22, HEART, 0.95); }
  if (info.qs) info.qs.forEach((q, i) => { const pos = [[cx - 520, cy - 280], [cx + 520, cy - 180], [cx - 500, cy + 120]][i % 3]; bubbleSay(g, pos[0], pos[1], q, ease.outBack(prog(info.p, 0.1 + i * 0.28, 0.2 + i * 0.28)), 44); });
  FX.dust(g, t, { count: 30, color: '#e0d8ff', a: 0.25 });
}

// ---------- ROOM (yours) ----------
function room(g, t, info) {
  const lie = info.pose === 'lie', day = info.tod === 'day', cam = { z: 1.15 + 0.12 * ease.inOut(info.p), x: -60 + 10 * t, y: lie ? 150 : -40 };
  const { GY } = myRoom(g, t, cam, { tod: info.tod });
  layer(g, cam, 1, (g) => {
    const x = E.W * 0.45, s = 1.7, ex = kv(info.e, info.p);
    if (lie) {
      const fig = { x: E.W * 0.47, y: GY + 40, s, rot: -Math.PI / 2, facing: 1, pose: info.phone ? { ...POSES.lie, hF: [60, -205], eF: [30, -170] } : POSES.lie, outfit: HERO, expr: ex, look: [0, -1], shadow: false, rim: { color: '#c89aff', dir: [0, -1] } };
      drawFigure(g, fig); const [hx, hy] = headPos(fig);
      if (info.phone) { rr(g, hx + 40, hy - 150, 36, 60, 6); g.fillStyle = '#101018'; g.fill(); g.fillStyle = '#9fd8ff'; g.fillRect(hx + 44, hy - 146, 28, 52); glow(g, hx + 58, hy - 110, 300, '#8fd0ff', 0.45); }
      if (info.alarm) { const on = info.p > 0.35, [ax, ay] = [hx + 330, hy - 200]; const [qx, qy] = on ? shake(t, 6, 30) : [0, 0]; rr(g, ax - 40 + qx, ay - 60 + qy, 80, 130, 12); g.fillStyle = '#101018'; g.fill(); g.fillStyle = on ? '#ffd890' : '#3a3a48'; g.fillRect(ax - 32 + qx, ay - 52 + qy, 64, 114); if (on) { text(g, '6:30', ax + qx, ay + qy, { size: 26, color: '#2a1a2a', font: FONTS.ui, weight: 900 }); FX.rings(g, ax, ay, t, { count: 2, r0: 80, r1: 180, color: '#ffe0a0', a: 0.5, speed: 3 }); pop(g, '¡RIIING!', ax, ay - 160, prog(info.p, 0.35, 0.45), 60, '#fff4d0'); } else zzz(g, t, hx + 40, hy - 120, 1); }
    } else {
      FX.bed(g, { x: x - 380, y: GY, w: 560, color: '#7a64b8', frame: '#3a2a58', pillow: '#e0d4f4' });
      let pose = P('sit', t), fx = x, fs = 1;
      if (info.pose === 'dress') { fx = E.W * 0.6; pose = posesAt(t, [[0, POSES.stand], [0.8, POSES.handsOnHead], [1.8, POSES.reach], [2.8, POSES.crouch], [3.6, POSES.stand], [4.4, POSES.shrug]]); fs = 1; }
      const fig = { x: fx, y: GY, s, facing: fs, pose, outfit: HERO, expr: ex, look: [0.3, 0], rim: { color: '#c0a0ff', dir: [0.6, -0.8] } };
      drawFigure(g, fig); const [hx, hy] = headPos(fig);
      if (info.pose === 'dress') { if (t > 2.8) shoes(g, fig, '#40c0ff', '#ff5a8a');  }
      if (info.thought) info.thought.forEach((k, i) => { const a = ease.outBack(prog(t, 0.6 + i * 1.6, 1.0 + i * 1.6)); if (a <= 0) return; const bx = hx + 140 + i * 290, by = hy - 330 + (i % 2) * 40; g.save(); g.translate(bx, by); g.scale(a, a); circle(g, 0, 0, 120, 'rgba(240,236,255,.93)'); for (let d = 0; d < 3; d++) circle(g, -130 - d * 30 - i * 40, 110 + d * 30, 14 - d * 4, 'rgba(240,236,255,.93)');
        if (k === 'help') { drawFigure(g, { x: 0, y: 80, s: 0.6, facing: 1, outfit: GIRL, pose: POSES.handsOnHead, expr: 'scared', rim: false, shadow: false }); text(g, '¡AYUDA!', 0, -85, { size: 30, color: '#c03050', font: FONTS.ui, weight: 900 }); }
        else if (k === 'ghost') { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, -10, 55, Math.PI, 0); g.lineTo(55, 70); for (let j = 0; j < 4; j++) g.quadraticCurveTo(40 - j * 28, 50, 27 - j * 28, 70); g.closePath(); g.fill(); circle(g, -18, -12, 9, '#2a1a3a'); circle(g, 18, -12, 9, '#2a1a3a'); circle(g, 0, 22, 10, '#2a1a3a'); }
        else { heart(g, 0, 20, 60, HEART, 1); text(g, '¿?', 0, -70, { size: 40, color: '#7a2a58', font: FONTS.ui, weight: 900 }); }
        g.restore(); });
    }
  });
  if (!day) veil(g, '#060310', 0.18);
  if (info.pose === 'dress' && t > 3.6) pop(g, 'UN ZAPATO DE CADA COLOR', E.W * 0.36, E.H * 0.42, prog(t, 3.6, 4.0), 52, '#ffe0a0');
  FX.dust(g, t, { count: 20, color: '#e8d8ff', a: 0.2 });
}

// ---------- PHONE ----------
function phone(g, t, info) {
  bgFor(g, t, 'nroom');
  const w = 470, h = 900, x = E.W / 2 - w / 2, y = E.H / 2 - h / 2 + 30 + 20 * (1 - ease.out(prog(t, 0, 0.6))), m = info.mode;
  const [sx] = m === 'notif' && t < 1.6 ? shake(t, 5, 22) : [0];
  g.save(); g.translate(E.W / 2 + sx, E.H / 2); g.rotate(-0.03); g.translate(-E.W / 2, -E.H / 2);
  glow(g, E.W / 2, E.H / 2, 700, '#8fd0ff', 0.25); rr(g, x - 16, y - 16, w + 32, h + 32, 64); g.fillStyle = '#100a14'; g.fill();
  g.save(); rr(g, x, y, w, h, 50); g.clip(); g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#120c2a', '#3a2a5a']); g.fillRect(x, y, w, h);
  if (m === 'notif') {
    FX.stars(g, t, { area: [x, y, w, h * 0.6], count: 40, seed: 4 });
    text(g, '2:59', x + w / 2, y + 190, { size: 120, color: '#fff', font: FONTS.ui, weight: 300 }); text(g, 'sábado', x + w / 2, y + 270, { size: 30, color: 'rgba(255,255,255,.7)', font: FONTS.ui, weight: 700 });
    const k = ease.outBack(prog(t, 0.6, 1.0)); if (k > 0) { g.save(); g.globalAlpha *= clamp(k); g.translate(0, (1 - k) * -60); rr(g, x + 20, y + 340, w - 40, 140, 26); g.fillStyle = 'rgba(255,255,255,.93)'; g.fill(); heart(g, x + 70, y + 410, 22, HEART); text(g, 'Ella', x + 110, y + 382, { size: 30, color: '#2a1a2a', font: FONTS.ui, weight: 900, align: 'left' }); text(g, 'ahora', x + w - 50, y + 382, { size: 22, color: '#8a7a8a', font: FONTS.ui, weight: 700, align: 'right' }); text(g, '¿Estás despierto?', x + 110, y + 430, { size: 30, color: '#2a1a2a', font: FONTS.ui, weight: 700, align: 'left' }); g.restore(); }
  } else {
    rr(g, x, y, w, 150, 0); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x, y, w, 150);
    bigFace(g, x + 80, y + 95, 38, { outfit: GIRL, expr: 'smile', look: [0, 0], rimColor: '#c8b0ff' }); text(g, 'Ella', x + 140, y + 82, { size: 34, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' }); heart(g, x + 228, y + 86, 13, HEART);
    text(g, info.night ? 'en línea' : 'escribiendo...', x + 140, y + 118, { size: 22, color: '#9fe0b0', font: FONTS.ui, weight: 700, align: 'left' });
    const msgs = info.msgs || [], n = msgs.length; let yy = y + 200;
    msgs.forEach(([who, str], i) => { const at = 0.06 + i * (0.8 / n), k = ease.outBack(prog(info.p, at, at + 0.06)); if (k <= 0) return; const me = who === 'h'; const fsz = Math.min(32, 32 * (w - 110) / measure(g, str, 32, FONTS.ui, 800)), tw = Math.min(w - 50, measure(g, str, fsz, FONTS.ui, 800) + 50); g.save(); g.globalAlpha *= clamp(k); const bx = me ? x + w - 24 - tw : x + 24; g.translate(bx + tw / 2, yy + 36); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); rr(g, -tw / 2, -36, tw, 72, 30); g.fillStyle = me ? '#4a9aff' : '#f4eefc'; g.fill(); text(g, str, 0, 2, { size: fsz, color: me ? '#fff' : '#2a1a3a', font: FONTS.ui, weight: 800 }); g.restore(); yy += 100; });
    // typing dots before next
    const next = msgs.findIndex((_, i) => info.p < 0.06 + i * (0.8 / n)); if (next >= 0 && msgs[next][0] === 'c') { for (let d = 0; d < 3; d++) circle(g, x + 60 + d * 26, yy + 36, 8, alpha('#f4eefc', 0.4 + 0.5 * Math.abs(Math.sin(t * 5 + d)))); }
    if (info.night) floatHearts(g, t, x + 40, x + w - 40, y + h, 8, 3, 0.8, 18, 400);
  }
  g.restore(); rr(g, E.W / 2 - 60, y + 14, 120, 30, 15); g.fillStyle = '#100a14'; g.fill(); g.restore();
  if (m === 'notif') FX.rings(g, E.W / 2, E.H / 2, t, { count: 2, r0: 320, r1: 560, color: '#9fe0ff', a: 0.35 * clamp(1 - t / 2), speed: 2.5 });
}

// ---------- HALL (escape) ----------
function hall(g, t, info) {
  const m = info.mode, pan = m === 'sneak' ? lerp(-200, 300, ease.inOut(info.p)) : m === 'snore' ? 520 : 1700;
  const cam = { z: 1.12, x: pan, y: -30 };
  const { GY, parentsX, doorX } = hallSet(g, t, cam, { lamp: false });
  layer(g, cam, 1, (g) => {
    const rim = { color: '#a8a0ff', dir: [0.6, -0.8] };
    if (m === 'sneak') {
      const x = lerp(E.W * 0.05, E.W * 0.5, info.p), ph = t * 1.1 * Math.PI * 2;
      const fig = { x, y: GY, s: 1.6, facing: 1, outfit: HERO, pose: walkPose(ph, { sneak: true }), expr: 'nervous', look: [1, 0], rim }; fig.pose = { ...fig.pose, eF: [26, -150], hF: [40, -175], eB: [-20, -150], hB: [-6, -178] }; drawFigure(g, fig);
      const step = Math.floor(t * 2.2); if (step % 2 === 0) { const k = (t * 2.2) % 1; pop(g, 'TUM', x + 60, GY - 30, 1 - k, 40 + k * 20, '#fff0d0'); }
    } else if (m === 'snore') {
      text(g, '', 0, 0, {});
      zzz(g, t, parentsX + 40, GY - 520, 1, 56); const k = Math.abs(Math.sin(t * 1.3)); pop(g, 'RONC...', parentsX, GY - 560, 0.6 + 0.4 * k, 44 + k * 14, '#e0d8ff', 'rgba(140,120,255,.7)');
      const fig = { x: parentsX - 20, y: GY, s: 1.6, facing: 1, outfit: HERO, pose: P('crouch', t * 0.3), expr: 'nervous', look: [-0.6, -0.4], rim, override: { mouth: 'flat' } };
      drawFigure(g, { ...fig, pose: { ...fig.pose, hF: [24, -150], eF: [30, -120] } }); const [hx, hy] = headPos(fig); if (info.p > 0.5) { g.save(); g.globalAlpha *= ease.out(prog(info.p, 0.5, 0.6)); circle(g, hx + 20, hy + 12, 14, alpha('#d64a33', 0.0)); text(g, '(sin respirar)', hx + 10, hy - 90, { size: 30, color: '#e0d8ff', font: FONTS.ui, weight: 800 }); g.restore(); }
    } else if (m === 'cat') {
      const meowA = info.p > 0.55 ? Math.min(1, (info.p - 0.55) * 8) : 0;
      cat(g, doorX - 250, GY, 1.3, -1, t, meowA > 0 && info.p < 0.85 ? 1 : 0);
      const fig = { x: doorX - 560, y: GY, s: 1.6, facing: 1, outfit: HERO, pose: info.p < 0.55 ? walkPose(t * 2, { sneak: true }) : P('handsOnHead', t), expr: info.p < 0.55 ? 'nervous' : 'shocked', look: [1, 0.2], rim };
      drawFigure(g, fig); if (meowA > 0) bubbleSay(g, doorX - 120, GY - 340, '¡MIAU!', meowA, 60);
    }
  });
  veil(g, '#05030c', 0.2);
}

// ---------- STREET ----------
function street(g, t, info) {
  const m = info.mode, dawn = m === 'dawn', speed = m === 'run' ? 700 : 180;
  const cam = { z: 1.05, x: t * speed * 0.9, y: -10 };
  const { GY } = streetSet(g, t, cam, dawn ? { tod: 'sunset' } : {});
  layer(g, cam, 1, (g) => {
    const rim = { color: dawn ? '#ffd0a0' : '#ffc8a0', dir: [0.6, -0.8] };
    const hx = E.W * 0.42 + t * speed * 0.9;
    if (m === 'run') { drawFigure(g, { x: hx, y: GY, s: 1.6, facing: 1, outfit: HERO, pose: walkPose(t * 2.8 * Math.PI * 2, { run: true }), expr: 'determined', look: [1, 0], rim, trail: { count: 3, dx: -50, a: 0.2 } }); }
    else if (m === 'walk' || m === 'dawn') { drawFigure(g, { x: hx, y: GY, s: 1.6, facing: 1, outfit: HERO, pose: walkPose(t * 1.4 * Math.PI * 2), expr: dawn ? 'happy' : 'worried', look: [1, dawn ? -0.3 : 0], rim }); if (dawn) zzz(g, t, hx + 30, GY - 330, 0.6, 30); }
    else if (m === 'dog') {
      const wx = E.W * 0.75 + 4.2 * 180 * 0.9, bark = info.p > 0.25; const fx = hx; const [jx, jy] = bark && info.p < 0.55 ? [0, -60 * Math.sin(prog(info.p, 0.25, 0.4) * Math.PI)] : [0, 0];
      rr(g, wx - 110, GY - 520, 220, 180, 8); g.fillStyle = '#ffd890'; g.fill(); glow(g, wx, GY - 430, 240, '#ffc870', 0.5);
      // dog silhouette
      g.fillStyle = '#1a1020'; g.beginPath(); g.ellipse(wx, GY - 360, 70, 26, 0, 0, 7); g.fill(); circle(g, wx - 60, GY - 410, 34, '#1a1020'); poly(g, [[wx - 80, GY - 440], [wx - 100, GY - 470], [wx - 60, GY - 444]], '#1a1020'); g.beginPath(); g.ellipse(wx - 100, GY - 400, 26, 16, 0.2, 0, 7); g.fill();
      if (bark) { const k = Math.abs(Math.sin(t * 9)); bubbleSay(g, wx - 220, GY - 620, '¡GUAU! ¡GUAU!', 0.8 + 0.2 * k, 52); }
      drawFigure(g, { x: fx + jx, y: GY + jy, s: 1.6, facing: 1, outfit: HERO, pose: bark ? P('handsOnHead', t) : walkPose(t * 1.4 * Math.PI * 2), expr: bark ? 'scared' : 'worried', look: [1, -0.4], rim });
    } else if (m === 'car') {
      const hide = info.p > 0.35; const fx = E.W * 0.42 + 1.8 * 180 * 0.9; const X = hide ? fx : hx;
      const bushX = fx + 60; drawFigure(g, { x: X, y: GY, s: 1.6, facing: 1, outfit: HERO, pose: hide ? P('crouch', t) : walkPose(t * 1.4 * Math.PI * 2), expr: hide ? 'scared' : 'worried', look: [-1, 0], rim });
      for (let k = 0; k < 5; k++) circle(g, bushX + (k - 2) * 60, GY - 50 - (k % 2) * 40, 80, k % 2 ? '#1e3a2e' : '#24442f');
      // headlights sweeping
      const cx = lerp(fx - 1400, fx + 1600, ease.inOut(prog(info.p, 0.2, 1))); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, cx, 0, cx + 900, 0, [alpha('#fff4d0', 0.35), alpha('#fff4d0', 0)]); g.beginPath(); g.moveTo(cx, GY - 120); g.lineTo(cx + 900, GY - 320); g.lineTo(cx + 900, GY + 80); g.closePath(); g.fill(); g.restore();
      rr(g, cx - 380, GY - 150, 380, 110, 30); g.fillStyle = '#2a2a3a'; g.fill(); rr(g, cx - 300, GY - 220, 220, 80, 24); g.fillStyle = '#22222e'; g.fill(); circle(g, cx - 300, GY - 40, 34, '#0a0a10'); circle(g, cx - 80, GY - 40, 34, '#0a0a10'); circle(g, cx - 6, GY - 110, 14, '#fff8d8'); glow(g, cx, GY - 110, 120, '#fff4d0', 0.6);
    }
  });
  if (!dawn) veil(g, '#05030c', 0.1);
}

// ---------- LIST ----------
function list(g, t, info) {
  bgFor(g, t, 'night'); const items = info.items || [], n = items.length;
  const w = 900, h = 180 + n * 130, x = E.W / 2 - w / 2, y = E.H / 2 - h / 2;
  const a = ease.out(prog(t, 0, 0.4)); g.save(); g.globalAlpha *= a; g.translate(E.W / 2, E.H / 2); g.rotate(-0.02); g.translate(-E.W / 2, -E.H / 2);
  rr(g, x, y, w, h, 24); g.fillStyle = '#f6f0e0'; g.fill(); for (let i = 0; i < n + 2; i++) seg(g, [[x + 30, y + 150 + i * 130], [x + w - 30, y + 150 + i * 130]], 2, '#c8d8f0'); seg(g, [[x + 110, y], [x + 110, y + h]], 3, '#f0a0a0');
  text(g, info.title, E.W / 2, y + 80, { size: 64, color: '#3a2a5a', font: FONTS.title });
  items.forEach((s, i) => { const k = ease.outBack(prog(info.p, 0.08 + i * 0.3, 0.16 + i * 0.3)); if (k <= 0) return; text(g, s, x + 140, y + 220 + i * 130, { size: 58, color: '#2a3a8a', font: FONTS.title, align: 'left', alpha: clamp(k) }); if (i === n - 1 && info.p > 0.9) { } });
  g.restore();
}

// ---------- HOUSE (outside) ----------
function house(g, t, info) {
  const door = info.mode === 'door', cam = { z: door ? 1.25 + 0.15 * ease.inOut(info.p) : 1.0 + 0.1 * ease.inOut(info.p), x: door ? 0 : -40, y: door ? 120 : 0 };
  const open = door ? ease.inOut(prog(info.p, 0.05, 0.3)) : 0;
  const { GY, doorX } = houseSet(g, t, cam, { lit: door ? 'down' : 'up2', door: open * 0.85, porch: door });
  layer(g, cam, 1, (g) => {
    const rim = { color: '#ffd8a0', dir: [0.6, -0.8] };
    if (!door) { const k = ease.inOut(prog(info.p, 0, 0.7)); drawFigure(g, { x: lerp(-200, doorX - 300, k), y: GY + 60, s: 1.4, facing: 1, outfit: HERO, pose: k < 1 ? walkPose(t * 1.5 * Math.PI * 2) : P('stand', t), expr: k < 1 ? 'worried' : 'nervous', look: [0.5, -0.6], rim }); }
    else {
      drawFigure(g, { x: doorX - 300, y: GY + 60, s: 1.4, facing: 1, outfit: HERO, pose: P(info.p < 0.3 ? 'stand' : 'holdFront', t), expr: info.p < 0.3 ? 'nervous' : 'surprised', look: [1, 0], rim });
      if (open > 0.3) { const k = ease.out(prog(info.p, 0.25, 0.45)); const G = { x: doorX + 10, y: GY - 4, s: 1.4, facing: -1, outfit: GIRL, pose: P('stand', t, 3), prop: 'flashlight', expr: 'smile', look: [-1, 0], alpha: k, rim: { color: '#ffe8b0', dir: [-0.6, -0.8] } }; G.pose = { ...G.pose, eF: [26, -150], hF: [46, -140] }; drawFigure(g, G);
        if (info.p > 0.5) { const labs = ['PIJAMA', 'LINTERNA']; labs.forEach((s, i) => { const a = ease.outBack(prog(info.p, 0.55 + i * 0.15, 0.62 + i * 0.15)); bubbleSay(g, doorX + 260 + i * 60, GY - 420 + i * 120, s + ' ✓'.replace(' ✓', ''), a, 36); }); } }
    }
  });
}

// ---------- DARK (inside her house) ----------
function dark(g, t, info) {
  const cam = { z: 1.15, x: lerp(-100, 1700, ease.inOut(info.p)), y: -20 };
  const { GY } = darkHouse(g, t, cam);
  let gx = 0;
  layer(g, cam, 1, (g) => {
    gx = lerp(E.W * 0.15, E.W * 1.55, ease.inOut(info.p)) + 200; const ph = t * 1.2 * Math.PI * 2;
    const G = { x: gx, y: GY, s: 1.6, facing: 1, outfit: GIRL, pose: walkPose(ph, { sneak: true }), prop: 'flashlight', expr: 'smile', look: [1, 0], rim: { color: '#ffe8b0', dir: [0.6, -0.8] } }; G.pose = { ...G.pose, eF: [26, -150], hF: [48, -146], hB: [-40, -120], eB: [-24, -130] };
    const H = { x: gx - 190, y: GY, s: 1.6, facing: 1, outfit: HERO, pose: walkPose(ph + 1, { sneak: true }), expr: 'nervous', look: [1, -0.2], rim: { color: '#ffe8b0', dir: [0.6, -0.8] } }; H.pose = { ...H.pose, hF: [60, -118], eF: [34, -130] };
    drawFigure(g, H); drawFigure(g, G); heart(g, gx - 110, GY - 230, 12, HEART, 0.8);
  });
  // darkness with flashlight hole
  g.save(); const sx = (E.W / 2) + 260, sy = E.H * 0.55; g.fillStyle = 'rgba(3,2,8,.55)'; g.beginPath(); g.rect(0, 0, E.W, E.H); g.moveTo(sx + 900, sy - 300); g.lineTo(sx, sy - 120); g.lineTo(sx + 900, sy + 300); g.closePath(); g.fill('evenodd'); g.restore();
  const labs = ['LA SALA', 'LA COCINA', 'LA ESCALERA']; labs.forEach((s, i) => { const a = prog(info.p, 0.1 + i * 0.28, 0.16 + i * 0.28) * clamp((0.34 + i * 0.28 - info.p) * 12); pop(g, s, E.W * 0.5, E.H * 0.16, a, 54, '#e0d8ff', 'rgba(140,120,255,.7)'); });
}

// ---------- ROOF ----------
function roof(g, t, info) {
  const m = info.mode, light = m === 'light' ? ease.out(prog(info.p, 0.25, 0.4)) : (m === 'dadsits' || m === 'three') ? 1 : 0;
  const met = { climb: 0, point: 0.3, talk: 1, quiet: 1, light: 1, dadsits: 1, three: 1 }[m] ?? 1;
  const cam = { z: m === 'climb' ? 1.15 : 1.05 + 0.05 * ease.inOut(info.p), x: m === 'climb' ? 200 : 0, y: 40 };
  const { RY, winX, winY } = roofSet(g, t, cam, { meteors: m === 'point' ? prog(info.p, 0.6, 0.8) : met, rate: m === 'quiet' ? 1.6 : 1.1, light });
  const roofY = (x) => RY + 30 - (x + E.W) * 60 / (E.W * 4);
  layer(g, cam, 1, (g) => {
    const rim = { color: '#b8b0ff', dir: [0, -1] }, gX = E.W * 0.52, hX = E.W * 0.38, s = 1.45;
    const sitFig = (x, of, f, ex, look, pose = 'sit', extra = {}) => drawFigure(g, { x, y: roofY(x) + 70, s, facing: f, outfit: of, pose: P(pose, t, x), expr: ex, look, rim, ...extra });
    if (m === 'climb') {
      const k = ease.inOut(prog(info.p, 0, 0.6)), k2 = ease.inOut(prog(info.p, 0.3, 0.95));
      drawFigure(g, { x: lerp(winX, gX + 200, k), y: lerp(winY + 160, roofY(gX + 200) + 20, k), s, facing: -1, outfit: GIRL, pose: k < 1 ? walkPose(t * 1.2 * Math.PI * 2, { sneak: true }) : P('stand', t), prop: 'flashlight', expr: 'happy', look: [-1, -0.3], rim });
      drawFigure(g, { x: lerp(winX, gX - 60, k2), y: lerp(winY + 160, roofY(gX - 60) + 20, k2), s, facing: -1, outfit: HERO, pose: k2 < 1 ? walkPose(t * 1.2 * Math.PI * 2 + 1, { sneak: true }) : P('handsOnHead', t), expr: 'nervous', look: [-1, 0.3], alpha: clamp(info.p * 4 - 0.6), rim });
      return;
    }
    const gExpr = m === 'talk' ? 'smile' : m === 'light' && light > 0.5 ? 'shocked' : m === 'quiet' ? 'happy' : 'joy';
    const gPose = m === 'point' && info.p > 0.35 ? 'pointUp' : 'sit';
    sitFig(gX, GIRL, -1, gExpr, m === 'talk' ? [-1, 0] : [0, -1], gPose === 'pointUp' ? 'sit' : 'sit', gPose === 'pointUp' ? { pose: { ...P('sit', t), eF: [22, -200], hF: [36, -250] }, talk: talkOn(info) * 0.5 } : { talk: m === 'talk' ? talkOn(info) : 0 });
    const hEx = m === 'light' && light > 0.5 ? 'shocked' : m === 'three' ? 'nervous' : m === 'talk' ? 'happy' : m === 'quiet' ? 'happy' : 'awe';
    sitFig(hX, HERO, 1, hEx, m === 'talk' ? [1, 0] : [0, -1]);
    if (m === 'point' && info.p > 0.35) bubbleSay(g, gX + 140, roofY(gX) - 340, 'MIRA', ease.outBack(prog(info.p, 0.36, 0.44)), 56);
    if (m === 'quiet' || m === 'talk') { heart(g, (gX + hX) / 2, roofY(gX) - 260 - 10 * Math.sin(t * 2), 18 + 4 * Math.sin(t * 3), HEART, m === 'quiet' ? 0.9 : ease.out(prog(info.p, 0.6, 0.8))); }
    if (m === 'quiet') floatHearts(g, t, hX - 100, gX + 100, roofY(gX) - 150, 6, 4, 0.6, 14, 300);
    if (m === 'light' && light > 0) { pop(g, '¡CLICK!', winX, winY - 120, prog(info.p, 0.25, 0.35) * clamp((0.7 - info.p) * 6), 64, '#fff4d0', 'rgba(255,200,100,.8)'); }
    if (m === 'dadsits' || m === 'three') {
      const k = m === 'dadsits' ? ease.inOut(prog(info.p, 0, 0.7)) : 1, dX = E.W * 0.66;
      const sitting = m === 'three' || info.p > 0.7;
      drawFigure(g, { x: lerp(winX, dX, k), y: sitting ? roofY(dX) + 70 : lerp(winY + 170, roofY(dX) + 20, k), s: 1.55, facing: -1, outfit: DAD, pose: sitting ? P('sit', t, 9) : (info.p < 0.35 ? P('crossArms', t) : P('stand', t)), expr: m === 'three' ? 'happy' : info.p < 0.35 ? 'angry' : 'awe', look: m === 'three' ? [-1, -0.3] : [0, -1], talk: m === 'three' ? talkOn(info) : 0, rim });
      if (m === 'three') { const facts = ['ESE ES JÚPITER', 'Y AQUELLO ES MARTE', '¿SABÍAN QUE SATURNO...?']; facts.forEach((s, i) => { const a = ease.outBack(prog(info.p, 0.05 + i * 0.3, 0.12 + i * 0.3)) * (i === 2 ? 1 : 1 - prog(info.p, 0.33 + i * 0.3, 0.35 + i * 0.3)); bubbleSay(g, dX + 120, roofY(dX) - 380, s, a, 40); }); }
    }
  });
  if (light > 0) glow(g, E.W * 0.85, E.H * 0.85, 600, '#ffc870', 0.15 * light);
}

// ---------- SKY (meteor shower, looking up) ----------
function sky(g, t, info) {
  const shower = info.mode === 'shower', z = 1 + 0.04 * t;
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  deepSky(g, t, [0, 0, E.W, E.H]);
  meteors(g, t, { rate: shower ? 3.2 : lerp(0.6, 2.2, info.p), a: 1, seed: shower ? 13 : 5, area: [-E.W * 0.2, -E.H * 0.1, E.W * 1.3, E.H * 0.7], from: shower ? -2 : 0.3 });
  if (!shower) { const first = ease.out(prog(t, 0.2, 0.4)); if (first > 0 && t < 1.6) glow(g, E.W * 0.5, E.H * 0.3, 300, '#cfe4ff', 0.15 * (1 - prog(t, 0.6, 1.6))); }
  g.restore();
  // silhouettes at bottom
  const RY = E.H * 0.93; poly(g, [[0, RY], [E.W, RY - 40], [E.W, E.H], [0, E.H]], '#0c0814');
  for (const [x, of, f] of [[E.W * 0.44, HERO, 1], [E.W * 0.56, GIRL, -1]]) drawFigure(g, { x, y: RY + 60 - (x / E.W) * 40, s: 1.1, facing: f, outfit: of, pose: P('sit', t, x), expr: 'awe', look: [0, -1], rim: { color: '#b0c0ff', dir: [0, -1] }, ink: '#0c0814' });
  if (shower) { const a = ease.out(prog(info.p, 0.05, 0.2)); text(g, info.label || '', E.W / 2, E.H * 0.16, { size: 96, color: '#fff0f6', glow: 34, glowColor: 'rgba(140,170,255,.9)', spacing: 6, alpha: a }); text(g, 'SOLO A ESTA HORA', E.W / 2, E.H * 0.26, { size: 44, color: '#ffd0a0', font: FONTS.ui, weight: 900, spacing: 4, alpha: ease.out(prog(info.p, 0.5, 0.65)) }); }
}

// ---------- DAD in the window ----------
function dad(g, t, info) {
  bgFor(g, t, 'roof');
  const cx = E.W * 0.38, cy = E.H * 0.5, w = 620, h = 760, z = 1 + 0.05 * ease.inOut(info.p);
  g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
  rr(g, cx - w / 2 - 40, cy - h / 2 - 40, w + 80, h + 80, 20); g.fillStyle = '#3a2440'; g.fill(); rr(g, cx - w / 2, cy - h / 2, w, h, 10); g.fillStyle = '#ffd890'; g.fill(); glow(g, cx, cy, 700, '#ffc870', 0.5);
  g.save(); rr(g, cx - w / 2, cy - h / 2, w, h, 10); g.clip();
  drawFigure(g, { x: cx, y: cy + h / 2 + 260, s: 3.2, facing: 1, outfit: DAD, pose: P('crossArms', t), expr: 'angry', look: [1, 0], rim: false, shadow: false });
  g.restore(); g.fillStyle = '#3a2440'; g.fillRect(cx - 8, cy - h / 2, 16, h);
  g.restore();
  const items = ['BATA', 'CHANCLAS', 'CARA DE POCOS AMIGOS'];
  items.forEach((s, i) => { const a = ease.outBack(prog(info.p, 0.18 + i * 0.22, 0.26 + i * 0.22)); if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const x = E.W * 0.68, y = E.H * 0.3 + i * 150; rr(g, x - 20, y - 50, 620, 100, 50); g.fillStyle = 'rgba(255,246,250,.95)'; g.fill(); circle(g, x + 40, y, 30, '#40b890'); seg(g, [[x + 26, y], [x + 37, y + 12], [x + 56, y - 12]], 7, '#fff'); text(g, s, x + 90, y + 3, { size: 40, color: '#3a2a4a', font: FONTS.ui, weight: 900, align: 'left' }); g.restore(); });
}

// ---------- CLASS (sleeping) ----------
function klass(g, t, info) {
  const cam = { z: 1.12 + 0.08 * ease.inOut(info.p), x: 0, y: -20 };
  const { GY } = classroom(g, t, cam);
  layer(g, cam, 1, (g) => {
    const rim = { color: '#fff4e0', dir: [0.6, -0.8] }, hX = E.W * 0.45;
    [E.W * 0.15, E.W * 0.75].forEach((x, i) => { desk(g, x + 70, GY, 1.2); FX.chair(g, x - 40, GY, 1.3); drawFigure(g, { x, y: GY, s: 1.7, facing: 1, outfit: KID(i + 1), pose: P('sit', t, i), prop: 'paper', expr: 'thinking', look: [0.4, 0.6], rim }); });
    desk(g, hX + 70, GY, 1.2); FX.chair(g, hX - 40, GY, 1.3);
    const H = { x: hX, y: GY, s: 1.7, facing: 1, outfit: HERO, pose: { ...P('sit', t * 0.3), head: [40, -170], sh: [24, -150], eF: [50, -150], hF: [80, -152], eB: [40, -148], hB: [74, -150] }, expr: 'sleepy', look: [0, 0], rim };
    drawFigure(g, H); const [hx, hy] = headPos(H); zzz(g, t, hx + 20, hy - 60, 1, 50);
    if (info.p > 0.55) { const a = ease.outBack(prog(info.p, 0.56, 0.64)); heart(g, hx - 40, hy - 160, 26, HEART, a); bubbleSay(g, hx + 260, hy - 260, 'VALIÓ LA PENA', a, 40); }
  });
  FX.dust(g, t, { count: 20, color: '#fff0e0', a: 0.2 });
}

// ---------- END ----------
function end(g, t, info) {
  bgFor(g, t, 'void'); meteors(g, t, { rate: 1.6, a: 0.9 }); const a = ease.out(prog(t, 0.2, 0.8));
  text(g, '¿Y TÚ? ¿IRÍAS?', E.W / 2, E.H * 0.2, { size: 110, color: '#fff0f6', glow: 30, glowColor: 'rgba(160,110,255,.85)', spacing: 3, alpha: a });
  const b = ease.outBack(prog(t, 0.9, 1.5)); g.save(); g.translate(E.W / 2, E.H * 0.36); g.scale(b, b); rr(g, -280, -42, 560, 84, 42); g.fillStyle = '#ff4d8d'; g.fill(); text(g, 'COMENTA ABAJO', 0, 3, { size: 42, color: '#fff', font: FONTS.ui, weight: 900, spacing: 3 }); g.restore();
  const GY = E.H * 0.9; [[E.W * 0.42, HERO, 1, 'wave'], [E.W * 0.58, GIRL, -1, 'wave'], [E.W * 0.75, DAD, -1, 'pointUp']].forEach(([x, of, f, ps], i) => { const k = ease.out(prog(t, 0.3 + i * 0.2, 0.8 + i * 0.2)); drawFigure(g, { x, y: GY + (1 - k) * 40, s: 1.4, facing: f, outfit: of, pose: P(ps, t, i), expr: 'joy', alpha: k, rim: { color: '#b0a0ff', dir: [0, -1] } }); });
  cat(g, E.W * 0.25, GY, 1.0, 1, t, Math.sin(t * 2) > 0.7 ? 1 : 0);
  floatHearts(g, t, E.W * 0.35, E.W * 0.65, E.H, 8, 9, 1, 22, 500);
}

const T = { title, face, room, phone, hall, street, list, house, dark, roof, sky, dad, klass, end };
for (const [id, sc] of PLAN) registerShot(id, { draw(g, t, info) { T[sc](g, t, info); } });

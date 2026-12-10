// "¿Qué pasaría si pudieras ver todo lo que hace tu crush?" (voz: Narrador Sábado) — scene templates driven by shots.json params.
import { E, registerShot, layer, blurLayer, veil, backdrop, mood, ease, prog, clamp, lerp, shake, talkAmount, circle, ring, seg, rr, glow, alpha, shade, linGrad, radGrad, text, measure, FONTS, rng, poly } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace, walkPose, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { myRoom, herRoom, street as streetSet } from '../sets/rooms.js';
import { kitchen as kitchenSet, classroom, desk, patio as patioSet, bench } from '../sets/school.js';
import { HERO, CRUSH, CRUSH_PJ, TONO, TEACHER, HEART, BLUSH } from '../cast.js';
import { PLAN } from '../plan.js';

// ---------- helpers ----------
const kv = (v, p, d) => { if (v == null) return d; if (Array.isArray(v) && Array.isArray(v[0])) { let r = v[0][1]; for (const [k, x] of v) if (p >= k) r = x; return r; } return v; };
const P = (name, t, seed = 0) => breathe(POSES[name] || POSES.stand, t, 1, seed);
const heartP = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * 0.35); g.bezierCurveTo(x - s * 1.1, y - s * 0.35, x - s * 0.45, y - s * 1.05, x, y - s * 0.45); g.bezierCurveTo(x + s * 0.45, y - s * 1.05, x + s * 1.1, y - s * 0.35, x, y + s * 0.35); g.closePath(); };
const heart = (g, x, y, s, col = HEART, a = 1) => { if (s <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; glow(g, x, y - s * 0.3, s * 2.4, col, 0.45); heartP(g, x, y, s); g.fillStyle = col; g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x - s * 0.42, y - s * 0.5, s * 0.16, s * 0.1, -0.6, 0, 7); g.fill(); g.restore(); };
const floatHearts = (g, t, x0, x1, y0, n, seed, a = 1, size = 22, rise = 520) => { const r = rng(seed); for (let i = 0; i < n; i++) { const sp = 0.2 + r() * 0.3, ph = (t * sp + r()) % 1, x = lerp(x0, x1, r()) + Math.sin(t * 2 + i) * 18, y = y0 - ph * rise; heart(g, x, y, size * (0.6 + r() * 0.7), i % 3 ? HEART : BLUSH, a * Math.sin(ph * Math.PI)); } };
const blush = (g, cx, cy, r, a) => { for (const sx of [-1, 1]) { g.fillStyle = alpha(BLUSH, 0.55 * a); g.beginPath(); g.ellipse(cx + sx * r * 0.52, cy + r * 0.24, r * 0.2, r * 0.11, 0, 0, 7); g.fill(); } };
const note = (g, x, y, s, col, a) => { g.save(); g.globalAlpha *= a; circle(g, x, y, s * 0.5, col); seg(g, [[x + s * 0.45, y], [x + s * 0.45, y - s * 1.6], [x + s * 1.1, y - s * 1.3]], s * 0.18, col); g.restore(); };
const talkOn = (info) => { const [a, b] = info.speech || [0, info.dur]; return talkAmount(info.globalT, info.shot.start + a, info.shot.start + b); };
const headphones = (g, o) => { const [x, y, r] = headPos(o); g.strokeStyle = '#2a1a3a'; g.lineWidth = r * 0.22; g.beginPath(); g.arc(x, y, r * 1.12, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); circle(g, x - r * 1.05, y + r * 0.1, r * 0.32, '#ff6fa8'); circle(g, x + r * 1.05, y + r * 0.1, r * 0.32, '#ff6fa8'); };
const eyeLogo = (g, x, y, s, a = 1) => { g.save(); g.globalAlpha *= a; g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x - s, y); g.quadraticCurveTo(x, y - s * 0.9, x + s, y); g.quadraticCurveTo(x, y + s * 0.9, x - s, y); g.fill(); circle(g, x, y, s * 0.38, '#ff4d8d'); circle(g, x, y, s * 0.17, '#1a0a14'); circle(g, x - s * 0.1, y - s * 0.12, s * 0.07, '#fff'); g.restore(); };
const bubbleSay = (g, x, y, str, a = 1, size = 46) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const w = measure(g, str, size, FONTS.ui, 900) + 70, h = size + 50; g.translate(x, y); g.scale(0.8 + 0.2 * clamp(a), 0.8 + 0.2 * clamp(a)); rr(g, -w / 2, -h / 2, w, h, h / 2); g.fillStyle = '#fff6fa'; g.fill(); poly(g, [[-w * 0.15, h / 2 - 4], [-w * 0.25, h / 2 + 26], [-w * 0.02, h / 2 - 4]], '#fff6fa'); text(g, str, 0, 3, { size, color: '#7a2a58', font: FONTS.ui, weight: 900 }); g.restore(); };
const cat = (g, x, y, s, t, f = 1) => { g.save(); g.translate(x, y); g.scale(s * f, s); const c = '#3a2a3a'; g.fillStyle = c; g.beginPath(); g.ellipse(0, -30, 46, 26, 0, 0, 7); g.fill(); circle(g, 42, -58, 24, c); poly(g, [[28, -76], [34, -98], [46, -78]], c); poly(g, [[46, -78], [58, -96], [62, -72]], c); seg(g, [[-44, -34], [-70, -60 + 8 * Math.sin(t * 6)], [-60, -86]], 8, c); for (const lx of [-26, -8, 14, 30]) seg(g, [[lx, -14], [lx, 0]], 8, c); circle(g, 48, -62, 4, '#ffe060'); circle(g, 36, -62, 4, '#ffe060'); g.restore(); };
const bread = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); rr(g, -70, -40, 140, 70, 34); g.fillStyle = '#e8a860'; g.fill(); rr(g, -60, -30, 120, 54, 26); g.fillStyle = '#f8d8a0'; g.fill(); circle(g, -22, -8, 4, '#3a2a2a'); circle(g, 22, -8, 4, '#3a2a2a'); g.strokeStyle = '#3a2a2a'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 8, 0.2, Math.PI - 0.2); g.stroke(); g.restore(); };
const sparkles = (g, t, n, area, col = '#fff0f6', seed = 3) => { const r = rng(seed); for (let i = 0; i < n; i++) { const a = 0.5 + 0.5 * Math.sin(t * (2 + r() * 3) + i); FX.sparkle(g, area[0] + r() * area[2], area[1] + r() * area[3], 14 + r() * 18, col, a * 0.8); } };
const firework = (g, x, y, t0, t, col) => { const k = (t - t0); if (k < 0 || k > 1.6) return; const R = 60 + 220 * ease.out(clamp(k / 1.1)), a = clamp(1.6 - k); for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2; circle(g, x + Math.cos(an) * R, y + Math.sin(an) * R + k * k * 40, 7, alpha(col, a)); glow(g, x + Math.cos(an) * R, y + Math.sin(an) * R, 30, col, a * 0.5); } };
const visionAura = (g, cx, cy, r, t, a = 1) => { for (let k = 0; k < 3; k++) { const ph = (t * 0.6 + k / 3) % 1; ring(g, cx, cy, r * (1.05 + ph * 0.9), 6, alpha('#c89aff', a * 0.6 * (1 - ph))); } glow(g, cx, cy, r * 2.2, '#b08aff', 0.25 * a); };

const OUT = { h: HERO, c: CRUSH, t: TONO };
const bgFor = (g, t, bg, side = 1) => {
  if (bg === 'room') { blurLayer(g, 14, (g) => myRoom(g, t, { z: 1.6, x: 200 * side, y: -200 }, { tod: 'day' })); veil(g, '#1a0a20', 0.3); }
  else if (bg === 'nightroom' || bg === 'tonoRoom') { blurLayer(g, 14, (g) => myRoom(g, t, { z: 1.6, x: 200 * side, y: -200 })); veil(g, '#0a0614', 0.35); }
  else if (bg === 'class') { blurLayer(g, 14, (g) => classroom(g, t, { z: 1.7, x: 180 * side, y: -200 })); veil(g, '#1a0a20', 0.25); }
  else if (bg === 'patio') { blurLayer(g, 14, (g) => patioSet(g, t, { z: 1.7, x: 200 * side, y: -200 })); veil(g, '#1a0a20', 0.25); }
  else { const M = mood('night'); backdrop(g, ['#12061c', '#2a1236', '#3a1a44']); FX.stars(g, t, { count: 60, area: [0, 0, E.W, E.H] }); glow(g, E.W / 2, E.H / 2, 700, M.rim, 0.15); }
};

// ---------- TITLE ----------
function title(g, t, info) {
  bgFor(g, t, 'void'); const lines = info.lines || [''], a = ease.out(prog(t, 0, 0.5)) * clamp((info.dur - t) / 0.4);
  const size = 110, gap = size * 1.2, y0 = E.H / 2 - (lines.length - 1) * gap / 2 - (info.clock ? 60 : 0), z = 1 + 0.03 * t;
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  lines.forEach((ln, i) => { const li = ease.out(prog(t, 0.1 + i * 0.25, 0.5 + i * 0.25)); const sz = Math.min(size, E.W * 0.86 / Math.max(1, measure(g, ln, size) / size)); text(g, ln, E.W / 2, y0 + i * gap + (1 - li) * 30, { size: sz, color: i === lines.length - 1 ? '#ffd0a0' : '#fff0f6', glow: 30, glowColor: 'rgba(255,90,160,.8)', spacing: 3, alpha: a * li }); });
  g.restore();
  if (info.clock) { g.save(); g.globalAlpha *= a; FX.clock(g, E.W / 2, E.H * 0.78, 80, 10 * 3600 + t * 2400, { face: '#f4eef0', speed: 1 }); g.restore(); }
  FX.dust(g, t, { count: 50, color: '#ffd8e8', a: 0.3 });
}

// ---------- BIG FACE ----------
function face(g, t, info) {
  const w = info.who || 'h', r = 280, cx = E.W / 2, cy = E.H * 0.47, z = 1 + 0.07 * ease.inOut(info.p);
  bgFor(g, t, info.bg, w === 'c' ? 1 : -1);
  const ex = kv(info.e, info.p, 'neutral');
  if (info.vision) visionAura(g, cx, cy, r, t, ease.out(prog(t, 0.2, 1)));
  if (info.rings) FX.rings(g, cx, cy, t, { count: 3, r0: r * 1.05, r1: r * 1.9, speed: 0.8, color: '#ffc4dc', a: 0.3 });
  let bs = 1; if (info.heartbeat) { const ph = (t * 1.6) % 1; bs = 1 + 0.05 * Math.exp(-ph * 8); }
  const [sx, sy] = ex === 'shocked' ? shake(t, 6 * (1 - prog(t, 0.3, 1.0)), 9) : info.laugh ? [0, 6 * Math.abs(Math.sin(t * 12))] : [0, 0];
  g.save(); g.translate(cx + sx, cy + sy); g.scale(z * bs, z * bs); g.translate(-cx, -cy);
  bigFace(g, cx, cy, r, { outfit: OUT[w], expr: ex, look: info.l || [0, 0], talk: info.talk ? talkOn(info) : 0, rimColor: info.vision ? '#c89aff' : '#ffa0c8', rimSide: w === 'c' ? -1 : 1, tilt: 0.03 * Math.sin(t * 1.3) + (info.laugh ? 0.05 * Math.sin(t * 9) : 0) });
  if (info.blush || info.hearts) blush(g, cx, cy, r, ease.out(prog(t, 0.3, 1)));
  if (info.hair) { const a = ease.out(prog(t, 0.4, 0.9)) * (0.6 + 0.4 * Math.sin(t * 6)); ring(g, cx, cy - r * 0.95, r * 0.75, 6, alpha('#ffd0a0', a)); }
  g.restore();
  if (info.laugh) for (let i = 0; i < 3; i++) text(g, 'JA', cx + 340 + i * 70, cy - 120 - i * 60 - 12 * Math.sin(t * 9 + i), { size: 64, color: '#fff0a0', font: FONTS.ui, weight: 900, glow: 12, glowColor: 'rgba(255,200,100,.7)', alpha: ease.out(prog(t, 0.2 + i * 0.2, 0.5 + i * 0.2)) });
  if (info.wave) { const k = Math.sin(t * 8) * 0.4; g.save(); g.translate(cx + 360, cy + 140); g.rotate(k); seg(g, [[0, 0], [0, -150]], 40, '#1a0c16'); circle(g, 0, -170, 34, '#1a0c16'); g.restore(); }
  if (info.say) { const [str, at] = info.say; bubbleSay(g, cx + 380, cy - 230, str, ease.outBack(prog(info.p, at, at + 0.08)), 64); }
  if (info.heartbeat) { const ph = (t * 1.6) % 1; heart(g, cx + 420, cy + 40, 70 * (1 + 0.35 * Math.exp(-ph * 7)), HEART); text(g, 'BUM BUM', cx - 450, cy - 200, { size: 60, color: '#ff8ab0', font: FONTS.ui, weight: 900, alpha: Math.exp(-ph * 4), glow: 14, glowColor: 'rgba(255,80,120,.7)' }); }
  if (info.fireworks) { const cols = ['#ff6fa8', '#ffd060', '#8fd0ff', '#b8ff9a', '#ff9a6a']; for (let i = 0; i < 10; i++) { const t0 = 0.3 + i * 0.45; firework(g, E.W * (0.15 + (i * 0.37 % 0.7)), E.H * (0.15 + (i * 0.23 % 0.3)), t0, t, cols[i % 5]); } }
  if (info.shout) { const a = ease.outBack(prog(t, 0.5, 0.9)); text(g, info.shout, E.W / 2, E.H * 0.12, { size: 72, color: '#fff0f6', font: FONTS.title, weight: 700, glow: 26, glowColor: 'rgba(160,120,255,.9)', alpha: clamp(a), spacing: 3 }); }
  if (info.hearts) floatHearts(g, t, E.W * 0.2, E.W * 0.8, E.H * 1.05, 12, 5, clamp(t / 0.8), 26, 800);
  if (info.vision) sparkles(g, t, 10, [0, 0, E.W, E.H], '#e8d8ff');
  FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
}

// ---------- YOUR ROOM ----------
function room(g, t, info) {
  const lie = info.pose === 'lie', cam = { z: 1.15 + 0.12 * ease.inOut(info.p), x: -60 + 10 * t, y: lie ? 150 : -40 };
  const { GY } = myRoom(g, t, cam, { tod: info.tod });
  layer(g, cam, 1, (g) => {
    const x = E.W * 0.45, s = 1.7, ex = kv(info.e, info.p);
    const fig = lie ? { x: E.W * 0.47, y: GY + 40, s, rot: -Math.PI / 2, facing: 1, pose: POSES.lie, outfit: HERO, expr: ex, look: info.l, shadow: false, rim: { color: '#c89aff', dir: [0, -1] } }
      : { x, y: GY, s, facing: 1, pose: P('sit', t), outfit: HERO, expr: ex, look: info.l, rim: { color: '#ffd0a0', dir: [0.6, -0.8] } };
    if (!lie) FX.bed(g, { x: x - 380, y: GY, w: 560, color: '#7a64b8', frame: '#3a2a58', pillow: '#e0d4f4' });
    drawFigure(g, fig);
    const [hx, hy] = headPos(fig);
    if (info.blanket) { const k = ease.inOut(prog(t, 0.3, 1.2)), x0 = lerp(hx + 45, hx - 40, k); rr(g, x0, hy - 36, hx + 470 - x0, 80, 34); g.fillStyle = '#9a84d8'; g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x0 + 20, hy - 30, hx + 430 - x0, 8); if (k > 0.9) { circle(g, hx - 18, hy - 46, 0, '#000'); blush(g, hx - 4, hy - 30, 28, 1); } }
    if (lie && ex === 'sleepy') visionAura(g, hx, hy, 40, t, ease.out(prog(t, 0.5, 1.5)));
    if (info.spark) { const a = ease.out(prog(t, info.dur * 0.35, info.dur * 0.5)); sparkles(g, t, 8, [hx - 160, hy - 200, 320, 260], '#fff0a0', 7); glow(g, hx, hy, 200, '#ffe0a0', 0.4 * a); }
    if (info.hearts) floatHearts(g, t, hx - 60, hx + 300, hy - 40, 8, 6, 1, 22, 300);
  });
  if (info.tod !== 'day') veil(g, '#060310', 0.15);
  FX.dust(g, t, { count: 20, color: '#e8d8ff', a: 0.2 });
}

// ---------- VISION (her life, through your closed eyes) ----------
function visionOverlay(g, t, info, lab) {
  g.save(); g.fillStyle = radGrad(g, E.W / 2, E.H / 2, E.H * 0.45, E.W * 0.62, ['rgba(80,30,120,0)', 'rgba(80,30,120,.25)', 'rgba(40,10,70,.85)']); g.fillRect(0, 0, E.W, E.H); g.restore();
  sparkles(g, t, 12, [0, 0, E.W, E.H * 0.2], '#e8d8ff', 11); sparkles(g, t, 8, [0, E.H * 0.85, E.W, E.H * 0.15], '#e8d8ff', 12);
  eyeLogo(g, 110, 90, 34, 0.9); text(g, 'VISIÓN · EN VIVO', 160, 92, { size: 32, color: '#f0e0ff', font: FONTS.ui, weight: 900, align: 'left', spacing: 3, glow: 12, glowColor: 'rgba(180,140,255,.8)' });
  if (lab) text(g, lab, E.W - 90, 92, { size: 34, color: '#ffd0a0', font: FONTS.ui, weight: 900, align: 'right', spacing: 2, glow: 12, glowColor: 'rgba(255,120,180,.7)' });
}
function herScene(g, t, info, cam = {}) {
  const act = info.act, tod = info.tod, { GY, deskX, mirrorX } = herRoom(g, t, cam, { tod });
  layer(g, cam, 1, (g) => {
    const s = 1.75, rim = { color: tod === 'day' ? '#ffffff' : '#ffb0d0', dir: [-0.6, -0.8] };
    let o = { x: E.W * 0.45, y: GY, s, facing: 1, outfit: ['sleep', 'alarm', 'bedSmile', 'cereal'].includes(act) ? CRUSH_PJ : CRUSH, pose: P('stand', t), expr: 'neutral', rim };
    if (act === 'sleep' || act === 'alarm' || act === 'bedSmile') {
      o = { ...o, x: 250, y: GY - 40, rot: -Math.PI / 2, pose: POSES.lie, shadow: false, expr: act === 'bedSmile' ? 'happy' : 'sleepy' };
      if (act === 'alarm') { const n = Math.min(5, Math.floor(info.p * 5.5) + 1), ring_ = (t * 4) % 1 < 0.5; o.pose = ring_ ? POSES.reach : POSES.lie; o.expr = ring_ ? 'angry' : 'sleepy'; }
    }
    if (act === 'cereal') { o.x = deskX + 60; o.pose = posesAt(t % 3, [[0, POSES.sit], [1.2, POSES.holdFront]]); o.expr = info.p > 0.55 ? 'shocked' : 'sleepy'; FX.chair(g, deskX + 30, GY, 1.4); }
    if (act === 'mirror' || act === 'window') { o.x = (act === 'mirror' ? mirrorX : E.W * 0.32) - 120; o.facing = act === 'window' ? -1 : 1; o.pose = posesAt(t % 3, [[0, POSES.talk], [1.4, POSES.explain], [2.3, POSES.talk]]); o.expr = act === 'window' ? (t % 3 > 2 ? 'nervous' : 'smile') : ((t * 1.5) % 1 < 0.6 ? 'happy' : 'smile'); o.talk = act === 'window' ? 0.4 + 0.4 * Math.sin(t * 10) : 0; }
    drawFigure(g, o);
    const [hx, hy] = headPos(o);
    if (act === 'sleep' || act === 'bedSmile') { bread(g, hx + 20, hy + 40, 1.1); if (act === 'sleep') for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; text(g, 'z', hx + 60 + ph * 80, hy - 60 - ph * 160, { size: 40 + i * 10, color: '#f0e0ff', font: FONTS.ui, weight: 900, alpha: Math.sin(ph * Math.PI) }); } else floatHearts(g, t, hx - 40, hx + 120, hy - 20, 5, 3, 1, 18, 200); }
    if (act === 'alarm') { bread(g, hx + 20, hy + 40, 1.1); const n = Math.min(5, Math.floor(info.p * 5.5) + 1), rg = (t * 4) % 1 < 0.5; rr(g, E.W * 0.36, GY - 140, 120, 70, 12); g.fillStyle = '#2a1a2a'; g.fill(); text(g, '6:0' + n, E.W * 0.36 + 60, GY - 104, { size: 34, color: '#ff5f6d', font: FONTS.ui, weight: 900 }); if (rg) { FX.rings(g, E.W * 0.36 + 60, GY - 104, t, { count: 2, r0: 60, r1: 140, color: '#ffd060', a: 0.7, speed: 3 }); text(g, '¡RIIING!', E.W * 0.36 + 60, GY - 230, { size: 56, color: '#ffd060', font: FONTS.ui, weight: 900 }); } text(g, 'x' + n, E.W * 0.62, E.H * 0.3, { size: 140, color: '#ffd0a0', font: FONTS.ui, weight: 900, glow: 20, glowColor: 'rgba(255,120,180,.7)' }); }
    if (act === 'cereal') { const k = ease.inOut(prog(info.p, 0.35, 0.7)); g.fillStyle = '#f4f0f8'; rr(g, deskX + 120, GY - 196, 90, 36, 14); g.fill(); cat(g, lerp(deskX + 380, deskX + 200, k) - (info.p > 0.75 ? (info.p - 0.75) * 1600 : 0), GY - 160, 1.1, t, -1); if (info.p > 0.55) text(g, '¡OYE!', hx + 40, hy - 110, { size: 60, color: '#ffd060', font: FONTS.ui, weight: 900 }); }
    if (act === 'mirror') { g.save(); g.globalAlpha = 0.35; drawFigure(g, { ...o, x: mirrorX + 85, s: s * 0.9, facing: -1, shadow: false, rim: false }); g.restore(); if (info.count) { const n = info.p < 0.55 ? Math.max(1, Math.ceil(info.p * 4)) : 10; text(g, String(n), E.W * 0.6, E.H * 0.3, { size: 150, color: '#ffd0a0', font: FONTS.ui, weight: 900, glow: 20, glowColor: 'rgba(255,120,180,.7)' }); } }
    if (act === 'window' && info.say) bubbleSay(g, hx - 250, hy - 150, info.say, ease.outBack(prog(info.p, 0.62, 0.7)), 42);
  });
}
function vision(g, t, info) {
  const cam = { z: 1.08 + 0.08 * ease.inOut(info.p), x: (info.act === 'cereal' ? 260 : info.act === 'mirror' ? 300 : info.act === 'window' ? -200 : ['sleep', 'alarm', 'bedSmile'].includes(info.act) ? -300 : 0) + 8 * t, y: -30 };
  herScene(g, t, info, cam); visionOverlay(g, t, info, info.lab);
}
function visionStreet(g, t, info) {
  const cam = { z: 1.15, x: 140 * t, y: -40 }; const { GY } = streetSet(g, t, cam, { tod: 'day' });
  layer(g, cam, 1, (g) => { const x = E.W * 0.45 + 140 * t, ph = t * 1.4 * Math.PI * 2, dance = (t % 2.4) > 1.2; const o = { x, y: GY - (dance ? 16 * Math.abs(Math.sin(t * 6)) : 0), s: 1.8, facing: 1, outfit: CRUSH, pose: dance ? posesAt(t % 1.2, [[0, POSES.cheer], [0.4, POSES.shrug], [0.8, POSES.wave]], 0.2) : walkPose(ph), expr: 'happy', rot: dance ? 0.08 * Math.sin(t * 8) : 0, rim: { color: '#fff', dir: [-0.6, -0.8] } }; drawFigure(g, o); headphones(g, o); for (let i = 0; i < 4; i++) { const p2 = (t * 0.5 + i / 4) % 1; note(g, x + 60 + i * 30, GY - 420 - p2 * 200, 16, '#ffd0f0', Math.sin(p2 * Math.PI)); } });
  visionOverlay(g, t, info, info.lab);
}
function visionPatio(g, t, info) {
  const cam = { z: 1.2 + 0.1 * ease.inOut(info.p), x: 100, y: -40 }; const { GY } = patioSet(g, t, cam);
  layer(g, cam, 1, (g) => { bench(g, E.W * 0.55, GY, 1.4); const o = { x: E.W * 0.55, y: GY - 10, s: 1.8, facing: 1, outfit: CRUSH, pose: P('phone', t, 2), prop: { type: 'phone', glow: '#ffd0e8' }, expr: 'nervous', look: [0.6, 0.5], rim: { color: '#fff', dir: [-0.6, -0.8] } }; g.save(); g.translate(0, 0); drawFigure(g, { ...o, pose: POSES.sit }); g.restore(); });
  visionOverlay(g, t, info, info.lab);
}

// ---------- KITCHEN ----------
function who(g, t, info, o, base, defF, outfit, GY, rimC) {
  const p = info.p, s = 1.9; let x = (o.x != null ? o.x : base) * E.W, pose, f = kv(o.f, p, defF);
  if (o.walk) { const k = ease.inOut(prog(t, 0, info.dur * 0.6)); x = lerp(o.walk[0], o.walk[1], k) * E.W; pose = k < 1 ? walkPose(t * 1.8 * Math.PI * 2) : P(kv(o.p, p, 'stand'), t); f = o.walk[1] > o.walk[0] ? 1 : -1; if (k >= 1 && o.f != null) f = o.f; }
  else pose = P(kv(o.p, p, 'stand'), t, defF + 3);
  const fig = { x, y: GY, s, facing: f, outfit, pose, expr: kv(o.e, p, 'neutral'), look: o.l, prop: kv(o.pr, p, null), rim: { color: rimC, dir: [0.6, -0.8] }, talk: o.talk ? talkOn(info) : 0 };
  drawFigure(g, fig); return fig;
}
function kitchen(g, t, info) {
  const cam = { z: (info.z || 1.12) + 0.06 * ease.inOut(info.p), x: (info.x || 0) + 8 * t, y: -20 };
  const { GY } = kitchenSet(g, t, cam, { night: info.night });
  layer(g, cam, 1, (g) => {
    const hx = E.W * 0.36, hs = info.h || {};
    if (!hs.walk) { FX.chair(g, hx - 30, GY, 1.4); }
    g.fillStyle = '#8a5a40'; g.fillRect(hx + 40, GY - 160, 300, 18); g.fillRect(hx + 60, GY - 150, 14, 150); g.fillRect(hx + 310, GY - 150, 14, 150);
    rr(g, hx + 110, GY - 196, 90, 36, 14); g.fillStyle = '#f4f0f8'; g.fill();
    const H = who(g, t, info, { ...hs, e: hs.open ? hs.e : hs.e }, 0.36, 1, HERO, GY, '#ffd0a0');
    if (!hs.walk && hs.e === 'happy') { const [x, y] = headPos(H); floatHearts(g, t, x - 30, x + 90, y - 40, 4, 2, 1, 16, 200); }
    const T = who(g, t, info, info.t || {}, 0.62, -1, TONO, GY, '#ffd0a0');
    if (kv((info.t || {}).e, info.p) === 'confused') { const [x, y] = headPos(T); text(g, '?', x + 10, y - 90, { size: 90, color: '#ffd060', font: FONTS.ui, weight: 900, alpha: ease.outBack(prog(info.p, 0.6, 0.75)) }); }
  });
  FX.dust(g, t, { count: 25, color: '#fff0e0', a: 0.25 });
}

// ---------- WALK (to school / to the ice-cream shop) ----------
function walk(g, t, info) {
  const sp = 150, cam = { z: 1.15, x: sp * t, y: -40 };
  const { GY } = streetSet(g, t, cam, { tod: info.tod, shop: info.shop, shopX: E.W * 0.45 + sp * info.dur + 300 });
  layer(g, cam, 1, (g) => {
    const x = E.W * 0.45 + sp * t, ph = t * 1.6 * Math.PI * 2;
    if (info.bump) {
      const hits = [0.3, 0.62].map(k => k * info.dur), hit = hits.find(h => t > h && t < h + 0.6);
      const hx = x - (hit ? 30 * (1 - (t - hit) / 0.6) : 0);
      drawFigure(g, { x: hx, y: GY, s: 1.8, facing: 1, outfit: HERO, pose: hit ? POSES.facepalm : walkPose(ph), expr: hit ? 'cry' : 'happy', rim: { color: '#fff', dir: [0.6, -0.8] } });
      if (hit) { const [a, b] = headPos({ x: hx, y: GY, s: 1.8, pose: POSES.facepalm }); for (let i = 0; i < 4; i++) { const an = t * 4 + i * 1.57; FX.sparkle(g, a + Math.cos(an) * 60, b - 70 + Math.sin(an) * 20, 18, '#ffe060', 0.9); } }
      for (const h of hits) { const px = E.W * 0.45 + sp * h + 70; seg(g, [[px, GY], [px, GY - 520]], 16, '#4a3a50'); }
      drawFigure(g, { x: x - 220, y: GY, s: 1.8, facing: 1, outfit: TONO, pose: hit ? P('facepalm', t) : walkPose(ph + 1), expr: hit ? 'worried' : 'neutral', rim: { color: '#fff', dir: [0.6, -0.8] } });
    } else if (info.together) {
      drawFigure(g, { x, y: GY, s: 1.8, facing: 1, outfit: HERO, pose: walkPose(ph), expr: 'happy', look: [1, -0.2], rim: { color: '#ffd0a0', dir: [0.6, -0.8] } });
      drawFigure(g, { x: x + 150, y: GY, s: 1.8, facing: 1, outfit: CRUSH, pose: walkPose(ph + 0.5), expr: 'joy', look: [-1, -0.2], rim: { color: '#ffd0a0', dir: [0.6, -0.8] } });
    }
  });
  FX.dust(g, t, { count: 20, color: '#fff0e0', a: 0.2 });
}

// ---------- CLASSROOM ----------
function klass(g, t, info) {
  const m = info.mode, cam = { z: m === 'eyes' ? 1.35 : 1.12, x: m === 'eyes' ? 200 : 0, y: -20 };
  const { GY } = classroom(g, t, cam);
  layer(g, cam, 1, (g) => {
    const cX = E.W * 0.68, hX = E.W * 0.4, rim = { color: '#fff4e0', dir: [0.6, -0.8] };
    desk(g, cX + 70, GY, 1.2); FX.chair(g, cX - 40, GY, 1.3);
    drawFigure(g, { x: cX, y: GY, s: 1.75, facing: m === 'arrive' ? -1 : 1, outfit: CRUSH, pose: m === 'arrive' ? (info.p > 0.5 ? P('wave', t) : P('sit', t)) : P('sit', t, 4), prop: m === 'arrive' ? null : 'paper', expr: m === 'arrive' ? 'smile' : 'thinking', look: m === 'arrive' ? [-1, 0] : [0.4, 0.6], rim });
    if (m === 'arrive') { const k = ease.inOut(prog(info.p, 0, 0.6)); drawFigure(g, { x: lerp(-E.W * 0.05, hX, k), y: GY, s: 1.75, facing: 1, outfit: HERO, pose: k < 1 ? walkPose(t * 1.7 * Math.PI * 2) : P('stand', t), expr: k < 1 ? 'happy' : 'nervous', look: [1, 0], rim }); }
    else {
      desk(g, hX + 70, GY, 1.2); FX.chair(g, hX - 40, GY, 1.3);
      const eyes = m === 'eyes' || (m === 'teacher' && info.p < 0.25);
      const H = { x: hX, y: GY, s: 1.75, facing: 1, outfit: HERO, pose: P(m === 'teacher' && info.p > 0.55 ? 'shrug' : 'sit', t), expr: eyes ? 'happy' : (info.p > 0.55 ? 'smirk' : 'shocked'), look: [0, 0], talk: m === 'teacher' && info.p > 0.55 ? talkOn(info) : 0, rim };
      drawFigure(g, H); const [hx, hy] = headPos(H); if (eyes) visionAura(g, hx, hy, 46, t, 1);
      if (m === 'teacher') { drawFigure(g, { x: E.W * 0.15, y: GY, s: 1.9, facing: 1, outfit: TEACHER, pose: P(info.p < 0.55 ? 'point' : 'crossArms', t), expr: info.p < 0.55 ? 'angry' : 'confused', look: [1, 0], rim }); if (info.p > 0.55) bubbleSay(g, hx + 60, hy - 150, 'ESTABA MEDITANDO', ease.outBack(prog(info.p, 0.56, 0.64)), 40); else bubbleSay(g, E.W * 0.2, GY - 520, '¿DUERMES?', ease.outBack(prog(info.p, 0.08, 0.16)), 46); }
    }
  });
  FX.dust(g, t, { count: 20, color: '#fff0e0', a: 0.2 });
}

// ---------- NOTEBOOK (her drawing) ----------
function notebook(g, t, info) {
  bgFor(g, t, 'class'); const [k0, k1] = info.k, k = lerp(k0, k1, ease.inOut(info.p));
  const w = 1000, h = 680, x = (E.W - w) / 2, y = (E.H - h) / 2 - 30;
  g.save(); g.translate(E.W / 2, E.H / 2); g.rotate(-0.04); g.translate(-E.W / 2, -E.H / 2);
  rr(g, x, y, w, h, 18); g.fillStyle = '#fffaf2'; g.fill(); g.strokeStyle = 'rgba(120,160,220,.35)'; g.lineWidth = 2; for (let yy = y + 60; yy < y + h; yy += 44) { g.beginPath(); g.moveTo(x + 20, yy); g.lineTo(x + w - 20, yy); g.stroke(); } seg(g, [[x + 110, y], [x + 110, y + h]], 3, 'rgba(255,100,120,.5)');
  // progressive drawing of a curly-haired boy
  const cx = x + w / 2 + 40, cy = y + h * 0.42, R = 110, ink = '#3a2a4a', pen = (a, b) => clamp((k - a) / (b - a));
  g.strokeStyle = ink; g.lineWidth = 7; g.lineCap = 'round';
  const pc = pen(0, 0.3); if (pc > 0) { g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + pc * Math.PI * 2); g.stroke(); }
  const pb = pen(0.3, 0.45); if (pb > 0) { seg(g, [[cx, cy + R], [cx, cy + R + 200 * pb]], 7, ink); seg(g, [[cx, cy + R + 60], [cx - 90 * pb, cy + R + 130 * pb]], 7, ink); seg(g, [[cx, cy + R + 60], [cx + 90 * pb, cy + R + 130 * pb]], 7, ink); }
  if (k > 0.45) { circle(g, cx - 35, cy - 10, 8, ink); circle(g, cx + 35, cy - 10, 8, ink); g.beginPath(); g.arc(cx, cy + 25, 30, 0.3, Math.PI - 0.3); g.stroke(); }
  const ph = pen(0.5, 0.95); for (let i = 0; i < 9; i++) { if (ph * 9 < i) break; const a = Math.PI * (1.05 + i * 0.112); g.beginPath(); g.arc(cx + Math.cos(a) * R * 0.95, cy + Math.sin(a) * R * 0.95, 30, 0, Math.PI * 2); g.stroke(); }
  if (k > 0.9) { heart(g, cx + 190, cy - 120, 34, HEART, ease.outBack(prog(k, 0.9, 1))); heart(g, cx - 200, cy - 80, 22, BLUSH, ease.outBack(prog(k, 0.93, 1))); }
  // pencil
  const pa = k < 0.3 ? -Math.PI / 2 + pc * Math.PI * 2 : k < 0.5 ? 1.57 : Math.PI * (1.05 + ph * 0.9), px = cx + Math.cos(pa) * R * (k < 0.3 ? 1 : k < 0.5 ? 1.6 : 0.95), py = cy + Math.sin(pa) * R * (k < 0.3 ? 1 : k < 0.5 ? 1.6 : 0.95);
  g.save(); g.translate(px, py); g.rotate(-0.7); g.fillStyle = '#ffd060'; g.fillRect(0, -10, 220, 20); g.fillStyle = '#f0c8a0'; poly(g, [[0, -10], [0, 10], [-30, 0]], '#f0c8a0'); circle(g, -28, 0, 4, ink); g.fillStyle = '#ff8ab0'; g.fillRect(200, -10, 24, 20); g.restore();
  g.restore();
  if (k1 >= 1) text(g, 'PELO RIZADO', E.W / 2, E.H * 0.1, { size: 64, color: '#ffd0a0', font: FONTS.ui, weight: 900, glow: 16, glowColor: 'rgba(255,120,180,.7)', alpha: ease.out(prog(info.p, 0.4, 0.6)), spacing: 4 });
  visionOverlay(g, t, info, 'SU CUADERNO');
}

// ---------- PATIO ----------
function patio(g, t, info) {
  const m = info.mode, cam = { z: 1.12 + 0.05 * ease.inOut(info.p), x: 10 * t, y: -20 }; const { GY } = patioSet(g, t, cam);
  layer(g, cam, 1, (g) => {
    const rim = { color: '#fff4e0', dir: [0.6, -0.8] };
    if (m === 'tell') {
      drawFigure(g, { x: E.W * 0.4, y: GY, s: 1.9, facing: 1, outfit: HERO, pose: posesAt(t % 3, [[0, POSES.explain], [1.5, POSES.talk]]), expr: 'happy', talk: talkOn(info), rim });
      drawFigure(g, { x: E.W * 0.6, y: GY, s: 1.9, facing: -1, outfit: TONO, pose: P('crossArms', t), expr: 'confused', rim });
      bench(g, E.W * 0.85, GY, 1.4); drawFigure(g, { x: E.W * 0.86, y: GY - 10, s: 1.5, facing: -1, outfit: CRUSH, pose: POSES.sit, expr: 'neutral', look: [0.5, 0.6], prop: 'phone', alpha: 0.6, rim });
    } else {
      const k = m === 'approach' ? ease.inOut(prog(info.p, 0.1, 0.85)) : 1, lx = lerp(E.W * 0.15, E.W * 0.42, k), rx = lerp(E.W * 0.85, E.W * 0.58, k), moving = m === 'approach' && k < 1;
      const lp = moving ? walkPose(t * 1.6 * Math.PI * 2) : m === 'laugh' ? posesAt(t % 1, [[0, POSES.relaxed], [0.5, POSES.shrug]], 0.25) : P('stand', t);
      const rp = moving ? walkPose(t * 1.6 * Math.PI * 2 + 1) : m === 'laugh' ? posesAt((t + 0.3) % 1, [[0, POSES.relaxed], [0.5, POSES.shrug]], 0.25) : P('stand', t);
      drawFigure(g, { x: lx, y: GY, s: 1.9, facing: 1, outfit: HERO, pose: lp, expr: m === 'laugh' ? 'joy' : 'determined', look: [1, 0], rim, rot: m === 'laugh' ? 0.05 * Math.sin(t * 10) : 0 });
      drawFigure(g, { x: rx, y: GY, s: 1.9, facing: -1, outfit: CRUSH, pose: rp, expr: m === 'laugh' ? 'joy' : 'nervous', look: [1, 0], rim, rot: m === 'laugh' ? -0.05 * Math.sin(t * 10) : 0 });
      if (m === 'laugh') { for (let i = 0; i < 4; i++) text(g, 'JA', E.W * (0.4 + i * 0.07), GY - 470 - 15 * Math.sin(t * 9 + i), { size: 54, color: '#fff0a0', font: FONTS.ui, weight: 900, glow: 10, glowColor: 'rgba(255,200,100,.7)' }); floatHearts(g, t, E.W * 0.45, E.W * 0.55, GY - 380, 6, 4, 1, 20, 300); }
    }
  });
  FX.dust(g, t, { count: 25, color: '#fff0e0', a: 0.25 });
}

// ---------- HANDS ----------
function hands(g, t, info) {
  const cam = { z: 1.6, x: 150 * t + 60, y: 120 }; const { GY } = streetSet(g, t, cam, { tod: 'sunset' });
  layer(g, cam, 1, (g) => {
    const x = E.W * 0.45 + 150 * t, ph = t * 1.4 * Math.PI * 2, hold = info.mode === 'hold';
    const H = { x, y: GY, s: 1.8, facing: 1, outfit: HERO, pose: walkPose(ph), expr: hold ? 'joy' : 'nervous', look: [1, 0.3], rim: { color: '#ffc890', dir: [0.6, -0.8] } };
    const C = { x: x + 120, y: GY, s: 1.8, facing: 1, outfit: CRUSH, pose: walkPose(ph + 0.4), expr: hold ? 'joy' : 'smile', look: [-1, 0], rim: { color: '#ffc890', dir: [0.6, -0.8] } };
    if (hold) { H.pose = { ...H.pose, hF: [60, -100], eF: [32, -130] }; C.pose = { ...C.pose, hB: [-60, -100], eB: [-32, -130] }; }
    drawFigure(g, C); drawFigure(g, H);
    const hx = x + 60 * 1.8, hy = GY - 100 * 1.8;
    if (hold) { glow(g, hx, hy, 120, '#ffd0e0', 0.7); const sq = (t * 1.5) % 1 < 0.2; heart(g, hx, hy - 60, sq ? 30 : 24, HEART); floatHearts(g, t, hx - 100, hx + 100, hy - 60, 8, 2, 1, 18, 300); }
    else { const [a, b] = headPos(H); text(g, '¿Y SI...?', a, b - 100, { size: 44, color: '#fff0f6', font: FONTS.ui, weight: 900, alpha: ease.out(prog(info.p, 0.2, 0.4)) }); }
  });
  FX.dust(g, t, { count: 25, color: '#ffe0c0', a: 0.25 });
}

// ---------- PHONE ----------
function phone(g, t, info) {
  bgFor(g, t, info.mode === 'photo' ? 'patio' : 'nightroom');
  const w = 470, h = 900, x = E.W / 2 - w / 2, y = E.H / 2 - h / 2 + 30 + 20 * (1 - ease.out(prog(t, 0, 0.6))), m = info.mode;
  g.save(); g.translate(E.W / 2, E.H / 2); g.rotate(-0.03 + 0.01 * Math.sin(t)); g.translate(-E.W / 2, -E.H / 2);
  glow(g, E.W / 2, E.H / 2, 700, m === 'photo' ? '#ffb0d4' : '#8fd0ff', 0.25);
  rr(g, x - 16, y - 16, w + 32, h + 32, 64); g.fillStyle = '#100a14'; g.fill();
  g.save(); rr(g, x, y, w, h, 50); g.clip();
  if (m === 'photo') {
    g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#ffd8e8', '#ffb0d0']); g.fillRect(x, y, w, h);
    const z = 1 + 0.15 * ease.out(prog(t, 0.6, 2)); g.save(); g.translate(x + w / 2, y + h * 0.45); g.scale(z, z); bigFace(g, 0, 0, 140, { outfit: HERO, expr: 'smile', look: [0, 0], rimColor: '#ffa0c8' }); g.restore();
    rr(g, x, y + h - 140, w, 140, 0); g.fillStyle = 'rgba(255,255,255,.85)'; g.fill(); heart(g, x + 80, y + h - 70, 26, HEART); text(g, 'Galería · 1 de 48', x + w / 2 + 30, y + h - 70, { size: 28, color: '#7a2a58', font: FONTS.ui, weight: 900 });
  } else {
    g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#1a0c28', '#3a1a48']); g.fillRect(x, y, w, h);
    text(g, '11:58', x + w / 2, y + 190, { size: 110, color: '#fff', font: FONTS.ui, weight: 300 });
    const k = ease.outBack(prog(t, 0.4, 0.9)); g.save(); g.translate(0, (1 - k) * -200); g.globalAlpha *= clamp(k * 2);
    rr(g, x + 24, y + 300, w - 48, 150, 28); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill(); heart(g, x + 82, y + 380, 24, HEART);
    text(g, 'Ella', x + 130, y + 345, { size: 32, color: '#1a0a14', font: FONTS.ui, weight: 900, align: 'left' }); text(g, m === 'msg' ? 'Tú también puedes' : 'Nuevo mensaje', x + 130, y + 385, { size: 26, color: '#5a3a50', font: FONTS.ui, weight: 700, align: 'left' }); if (m === 'msg') text(g, 'verme, ¿verdad?', x + 130, y + 418, { size: 26, color: '#5a3a50', font: FONTS.ui, weight: 700, align: 'left' });
    g.restore();
    if (m === 'msg') { const b = ease.outBack(prog(t, 1.0, 1.4)); g.save(); g.globalAlpha *= clamp(b); rr(g, x + 40, y + 520, w - 80, 170, 34); g.fillStyle = '#ff6fa8'; g.fill(); text(g, 'Tú también puedes', x + w / 2, y + 580, { size: 34, color: '#fff', font: FONTS.ui, weight: 900 }); text(g, 'verme, ¿verdad? 👀'.replace(' 👀', ''), x + w / 2, y + 630, { size: 34, color: '#fff', font: FONTS.ui, weight: 900 }); g.restore(); eyeLogo(g, x + w / 2, y + 770, 40, clamp(b)); }
  }
  g.restore(); rr(g, E.W / 2 - 60, y + 14, 120, 30, 15); g.fillStyle = '#100a14'; g.fill(); g.restore();
  if (m !== 'photo' && (t % 0.6) < 0.3 && t < 1.5) { const [sx] = shake(t, 4, 20); g.save(); g.translate(sx, 0); g.restore(); FX.rings(g, E.W / 2, E.H / 2, t, { count: 2, r0: 300, r1: 500, color: '#9fe0ff', a: 0.4, speed: 2 }); }
}

// ---------- LIST ----------
function list(g, t, info) {
  bgFor(g, t, 'patio'); const items = info.items || [], n = items.length, cw = 1000, ch = 160 + n * 130, cx = (E.W - cw) / 2, cy = (E.H - ch) / 2 - 40;
  const a = ease.out(prog(t, 0, 0.4)) * clamp((info.dur - t) / 0.3);
  g.save(); g.globalAlpha *= a; rr(g, cx, cy, cw, ch, 30); g.fillStyle = 'rgba(40,16,36,.92)'; g.fill(); g.strokeStyle = 'rgba(255,170,210,.35)'; g.lineWidth = 3; g.stroke();
  eyeLogo(g, cx + 90, cy + 80, 36); text(g, info.title || '', cx + 150, cy + 82, { size: 54, color: '#ffc4dc', font: FONTS.ui, weight: 900, align: 'left', spacing: 4 });
  items.forEach((it, i) => { const ti = 0.8 + i * (info.dur - 1.4) / n, k = ease.outBack(prog(t, ti, ti + 0.35)); if (k <= 0) return; const yy = cy + 210 + i * 130; g.save(); g.translate(cx + 90, yy); g.scale(k, k); heart(g, 0, 10, 24, HEART); g.restore(); text(g, it, cx + 140, yy, { size: 56, color: '#fff0f6', font: FONTS.ui, weight: 800, align: 'left', alpha: clamp(k) }); });
  g.restore(); FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
}

// ---------- SPLIT ----------
function split(g, t, info) {
  const ex = info.e || ['neutral', 'neutral'];
  for (const i of [0, 1]) {
    g.save(); g.beginPath(); g.rect(i * E.W / 2, 0, E.W / 2, E.H); g.clip(); bgFor(g, t, info.bg, i ? 1 : -1);
    const cx = E.W * (i ? 0.75 : 0.25), cy = E.H * 0.54, r = 225, z = 1 + 0.06 * ease.inOut(info.p); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
    bigFace(g, cx, cy, r, { outfit: i ? CRUSH : HERO, expr: ex[i], look: [i ? -0.8 : 0.8, 0.1], talk: info.say ? talkOn(info) : 0, rimColor: '#ffa0c8', rimSide: i ? -1 : 1, tilt: (i ? -1 : 1) * 0.04 * Math.sin(t * 1.4) });
    if (info.blush) blush(g, cx, cy, r, ease.out(prog(t, 0.5, 1.3)));
    g.restore();
  }
  g.fillStyle = 'rgba(255,220,235,.9)'; g.fillRect(E.W / 2 - 3, 0, 6, E.H);
  if (info.say) { const a = ease.outBack(prog(info.p, 0.3, 0.42)); bubbleSay(g, E.W * 0.25, E.H * 0.13, info.say, a, 44); bubbleSay(g, E.W * 0.75, E.H * 0.13, info.say, a, 44); }
  if (info.hearts) floatHearts(g, t, E.W * 0.38, E.W * 0.62, E.H * 0.95, 10, 7, ease.out(prog(t, 0.6, 1.4)), 26, 700);
  FX.dust(g, t, { count: 40, color: '#ffd8e8', a: 0.3 });
}

// ---------- END ----------
function end(g, t, info) {
  bgFor(g, t, 'void'); const a = ease.out(prog(t, 0.2, 0.8));
  text(g, '¿Y TÚ? ¿QUÉ HARÍAS', E.W / 2, E.H * 0.2, { size: 84, color: '#fff0f6', glow: 30, glowColor: 'rgba(255,90,160,.8)', spacing: 3, alpha: a });
  text(g, 'CON ESTE PODER?', E.W / 2, E.H * 0.31, { size: 84, color: '#ffd0a0', glow: 30, glowColor: 'rgba(255,90,160,.8)', spacing: 3, alpha: a });
  const GY = E.H * 0.86, figs = [[E.W * 0.32, HERO, 1, 'happy'], [E.W * 0.5, CRUSH, -1, 'joy'], [E.W * 0.7, TONO, -1, 'smirk']];
  figs.forEach(([x, of, f, ex], i) => { const k = ease.out(prog(t, 0.4 + i * 0.15, 0.9 + i * 0.15)); drawFigure(g, { x, y: GY + (1 - k) * 40, s: 1.4, facing: f, outfit: of, pose: P('relaxed', t, i), expr: ex, look: [f, 0], alpha: k, rim: { color: '#ffa0c8', dir: [0, -1] } }); });
  const b = ease.outBack(prog(t, 1.2, 1.8)); g.save(); g.translate(E.W / 2, E.H * 0.45); g.scale(b, b); rr(g, -260, -40, 520, 80, 40); g.fillStyle = '#ff4d8d'; g.fill(); text(g, 'COMENTA ABAJO', 0, 3, { size: 40, color: '#fff', font: FONTS.ui, weight: 900, spacing: 3 }); g.restore();
  floatHearts(g, t, E.W * 0.2, E.W * 0.8, E.H, 12, 9, 1, 22, 700);
}

const T = { title, face, room, vision, visionStreet, visionPatio, kitchen, walk, class: klass, notebook, patio, hands, phone, list, split, end };
for (const [id, sc] of PLAN) registerShot(id, { draw(g, t, info) { T[sc](g, t, info); } });

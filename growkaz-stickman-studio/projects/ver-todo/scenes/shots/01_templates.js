// "¿Qué pasaría si pudieras ver todo lo que hace tu crush?" — scene templates driven by shots.json params.
import { E, registerShot, layer, blurLayer, veil, backdrop, mood, ease, prog, clamp, lerp, shake, talkAmount, circle, ring, seg, rr, glow, alpha, shade, linGrad, text, measure, FONTS, rng, poly } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace, walkPose, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { cafe, cafeTable, cup } from '../sets/cafe.js';
import { myRoom, herRoom, street as streetSet } from '../sets/rooms.js';
import { HERO, CRUSH, CRUSH_PJ, HEART, BLUSH } from '../cast.js';
import { PLAN } from '../plan.js';

// ---- helpers ----
const kv = (v, p, d) => { if (v == null) return d; if (Array.isArray(v) && Array.isArray(v[0])) { let r = v[0][1]; for (const [k, x] of v) if (p >= k) r = x; return r; } return v; };
const P = (name, t, seed = 0) => breathe(POSES[name] || POSES.stand, t, 1, seed);
const heartP = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * 0.35); g.bezierCurveTo(x - s * 1.1, y - s * 0.35, x - s * 0.45, y - s * 1.05, x, y - s * 0.45); g.bezierCurveTo(x + s * 0.45, y - s * 1.05, x + s * 1.1, y - s * 0.35, x, y + s * 0.35); g.closePath(); };
const heart = (g, x, y, s, col = HEART, a = 1) => { if (s <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; glow(g, x, y - s * 0.3, s * 2.4, col, 0.45); heartP(g, x, y, s); g.fillStyle = col; g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x - s * 0.42, y - s * 0.5, s * 0.16, s * 0.1, -0.6, 0, 7); g.fill(); g.restore(); };
const floatHearts = (g, t, x0, x1, y0, n, seed, a = 1, size = 22, rise = 520) => { const r = rng(seed); for (let i = 0; i < n; i++) { const sp = 0.2 + r() * 0.3, ph = (t * sp + r()) % 1, x = lerp(x0, x1, r()) + Math.sin(t * 2 + i) * 18, y = y0 - ph * rise; heart(g, x, y, size * (0.6 + r() * 0.7), i % 3 ? HEART : BLUSH, a * Math.sin(ph * Math.PI)); } };
const blush = (g, cx, cy, r, a) => { for (const sx of [-1, 1]) { g.fillStyle = alpha(BLUSH, 0.55 * a); g.beginPath(); g.ellipse(cx + sx * r * 0.52, cy + r * 0.24, r * 0.2, r * 0.11, 0, 0, 7); g.fill(); } };
const note = (g, x, y, s, col, a) => { g.save(); g.globalAlpha *= a; circle(g, x, y, s * 0.5, col); seg(g, [[x + s * 0.45, y], [x + s * 0.45, y - s * 1.6], [x + s * 1.1, y - s * 1.3]], s * 0.18, col); g.restore(); };
const talkOn = (info) => { const [a, b] = info.speech || [0, info.dur]; return talkAmount(info.globalT, info.shot.start + a, info.shot.start + b); };
const grey = (g, a) => { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(128,128,128,${a})`; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore(); };
const headphones = (g, o) => { const [x, y, r] = headPos(o); g.strokeStyle = '#2a1a3a'; g.lineWidth = r * 0.22; g.beginPath(); g.arc(x, y, r * 1.12, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); circle(g, x - r * 1.05, y + r * 0.1, r * 0.32, '#ff6fa8'); circle(g, x + r * 1.05, y + r * 0.1, r * 0.32, '#ff6fa8'); };
const bgFor = (g, t, bg, side = 1) => {
  if (bg === 'cafe') { blurLayer(g, 14, (g) => cafe(g, t, { z: 1.8, x: 260 * side, y: -120 }, { mood: 'dusk' })); veil(g, '#1a0a20', 0.3); }
  else if (bg === 'room') { blurLayer(g, 14, (g) => myRoom(g, t, { z: 1.6, x: 200 * side, y: -200 })); veil(g, '#0a0614', 0.35); }
  else { const M = mood('night'); backdrop(g, ['#12061c', '#2a1236', '#3a1a44']); FX.stars(g, t, { count: 60, area: [0, 0, E.W, E.H] }); glow(g, E.W / 2, E.H / 2, 700, M.rim, 0.15); }
};

// ---- TITLE ----
function title(g, t, info) {
  bgFor(g, t, 'void'); const lines = info.lines || [''], small = info.small, a = ease.out(prog(t, 0, 0.5)) * clamp((info.dur - t) / 0.4);
  const size = small ? 150 : 84, gap = size * 1.25, y0 = E.H / 2 - (lines.length - 1) * gap / 2, z = 1 + 0.03 * t;
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  lines.forEach((ln, i) => { const li = ease.out(prog(t, 0.1 + i * 0.25, 0.5 + i * 0.25)); const sz = Math.min(size, E.W * 0.86 / Math.max(1, measure(g, ln, size) / size)); text(g, ln, E.W / 2, y0 + i * gap + (1 - li) * 30, { size: sz, color: i === lines.length - 1 ? '#ffd0a0' : '#fff0f6', glow: 30, glowColor: 'rgba(255,90,160,.8)', spacing: 3, alpha: a * li }); });
  g.restore();
  if (info.hearts) floatHearts(g, t, E.W * 0.15, E.W * 0.85, E.H * 1.05, 16, 9, a, 26, 900);
  FX.dust(g, t, { count: 50, color: '#ffd8e8', a: 0.3 });
}

// ---- CAFÉ TWO-SHOT ----
function who(g, t, info, o, base, side, M, GY) {
  const p = info.p, f = kv(o.f, p, side), s = 1.9, rim = { color: M.rim, dir: [0.6, -0.8] };
  let x = (o.x != null ? o.x : base) * E.W, pose;
  if (o.walk) { const k = ease.inOut(prog(t, 0, info.dur * 0.75)); x = lerp(o.walk[0], o.walk[1], k) * E.W; pose = k < 1 ? walkPose(t * 1.8 * Math.PI * 2) : P('stand', t); }
  else pose = P(kv(o.p, p, 'sit'), t, side + 2);
  const sitting = !o.walk && ['sit', 'phone'].includes(kv(o.p, p, 'sit')) && o.x == null;
  const fig = { x, y: GY, s, facing: o.walk ? (o.walk[1] > o.walk[0] ? 1 : -1) : f, outfit: o.outfit || (side > 0 ? HERO : CRUSH), pose, expr: kv(o.e, p, 'neutral'), look: o.l, prop: kv(o.pr, p, null), rim, talk: o.talk ? talkOn(info) : 0 };
  if (sitting) FX.chair(g, x - 30 * f, GY, 1.4);
  drawFigure(g, fig); return fig;
}
function cafe2(g, t, info) {
  const cam = { z: (info.z || 1.12) + 0.06 * ease.inOut(info.p), x: (info.x || 0) + 12 * t, y: info.y || -20 };
  const { GY, M } = cafe(g, t, cam, { mood: 'dusk' });
  layer(g, cam, 1, (g) => {
    const hx = E.W * 0.3, cx = E.W * 0.7;
    const a = cafeTable(g, hx + 95, GY), b = cafeTable(g, cx - 95, GY);
    cup(g, hx + 120, a.top, 1.2); cup(g, cx - 130, b.top, 1.2);
    const H = who(g, t, info, info.h || {}, 0.3, 1, M, GY), C = who(g, t, info, { ...(info.c || {}), f: (info.c || {}).f ?? -1 }, 0.7, -1, M, GY);
    const hearts = info.hearts; if (hearts === 'h' || hearts === 'both') floatHearts(g, t, H.x - 40, H.x + 120, GY - 420, 5, 3, clamp(t / 0.6), 20, 300);
    if (hearts === 'both') floatHearts(g, t, C.x - 120, C.x + 40, GY - 420, 5, 8, clamp(t / 0.6), 20, 300);
  });
  grey(g, info.grey || 0); if (info.grey) veil(g, '#1a1420', 0.2);
  FX.dust(g, t, { count: 30, color: '#ffd8e8', a: info.grey ? 0.1 : 0.3 });
}

// ---- BIG FACE ----
function face(g, t, info) {
  const c = info.who === 'c', r = 280, cx = E.W / 2, cy = E.H * 0.47, z = 1 + 0.07 * ease.inOut(info.p);
  bgFor(g, t, info.bg, c ? 1 : -1);
  if (info.rings) FX.rings(g, cx, cy, t, { count: 3, r0: r * 1.05, r1: r * 1.9, speed: 0.8, color: '#ffc4dc', a: 0.3 });
  const ex = kv(info.e, info.p, 'neutral'), [sx, sy] = ex === 'shocked' ? shake(t, 6 * (1 - prog(t, info.dur * 0.45, info.dur * 0.45 + 0.6)), 9) : [0, 0];
  g.save(); g.translate(cx + sx, cy + sy); g.scale(z, z); g.translate(-cx, -cy);
  if (info.glowFace) glow(g, cx, cy + r * 0.6, r * 1.8, '#8fb8ff', 0.25);
  bigFace(g, cx, cy, r, { outfit: c ? CRUSH : HERO, expr: ex, look: info.l || [0, 0], talk: info.talk ? talkOn(info) : 0, rimColor: info.glowFace ? '#9fc8ff' : '#ffa0c8', rimSide: c ? -1 : 1, tilt: 0.03 * Math.sin(t * 1.3) });
  if (info.blush || info.hearts) blush(g, cx, cy, r, ease.out(prog(t, 0.3, 1)));
  g.restore();
  if (info.thought) { const items = ['music', 'laugh', 'moon']; items.forEach((k, i) => { const a = ease.outBack(prog(t, 0.6 + i * 0.9, 1.0 + i * 0.9)); if (a <= 0) return; const bx = E.W * (0.2 + i * 0.3), by = E.H * 0.16 + (i % 2) * 40; g.save(); g.translate(bx, by); g.scale(a, a); rr(g, -90, -60, 180, 120, 60); g.fillStyle = 'rgba(255,240,246,.92)'; g.fill(); text(g, '?', 0, 4, { size: 80, color: '#b04a80', font: FONTS.ui, weight: 900 }); g.restore(); }); }
  if (info.hearts) floatHearts(g, t, E.W * 0.2, E.W * 0.8, E.H * 1.05, 12, 5, clamp(t / 0.8), 26, 800);
  if (info.dim) veil(g, '#0a0410', 0.25 * ease.inOut(info.p));
  grey(g, info.grey ? 0.7 : 0);
  FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
}

// ---- YOUR ROOM ----
function room(g, t, info) {
  const cam = { z: 1.15 + 0.12 * ease.inOut(info.p), x: -60 + 10 * t, y: info.pose === 'lie' ? 150 : -40 };
  const { GY } = myRoom(g, t, cam);
  layer(g, cam, 1, (g) => {
    const lie = info.pose === 'lie', x = E.W * 0.45, s = 1.7;
    const fig = lie ? { x: E.W * 0.47, y: GY + 40, s, rot: -Math.PI / 2, facing: 1, pose: POSES.phone, outfit: HERO, expr: kv(info.e, info.p), look: info.l, prop: 'phone', shadow: false, rim: { color: '#8fb8ff', dir: [0, -1] } }
      : { x, y: GY, s, facing: 1, pose: P(info.phone ? 'phone' : 'sit', t), outfit: HERO, expr: kv(info.e, info.p), look: info.l, prop: info.phone ? 'phone' : null, rim: { color: '#8fb8ff', dir: [0.6, -0.8] } };
    if (!lie) FX.stool(g, x - 10, GY, 1.6, '#1a1024');
    drawFigure(g, fig);
    const [hx, hy] = headPos(fig); if (info.phone) glow(g, hx + (lie ? 40 : 50), hy + (lie ? -10 : 40), 260, '#8fd0ff', 0.35 + 0.1 * Math.sin(t * 7) * (lie ? prog(t, 1.5, 2) : 0));
    if (lie && t > info.dur * 0.35) { const k = ((t - info.dur * 0.35) * 2) % 1; FX.rings(g, hx + 40, hy - 30, t, { count: 2, r0: 20, r1: 90, color: '#9fe0ff', a: 0.6, speed: 2 }); }
  });
  veil(g, '#060310', 0.15);
  FX.dust(g, t, { count: 20, color: '#c8d8ff', a: 0.2 });
}

// ---- HER ROOM (through the app viewfinder) ----
function herScene(g, t, act, tod, cam = {}) {
  const { GY, deskX, mirrorX } = herRoom(g, t, cam, { tod });
  layer(g, cam, 1, (g) => {
    const s = 1.75, rim = { color: tod === 'day' ? '#ffffff' : '#ffb0d0', dir: [-0.6, -0.8] }, of = tod === 'day' || act === 'dance' || act === 'sad' ? CRUSH_PJ : CRUSH;
    let o = { x: E.W * 0.45, y: GY, s, facing: 1, outfit: of, pose: P('stand', t), expr: 'neutral', rim };
    if (act === 'music') { o.pose = posesAt(t % 4, [[0, POSES.wave], [1, POSES.cheer], [2, POSES.relaxed], [3, POSES.wave]]); o.expr = 'joy'; o.talk = 0.5 + 0.5 * Math.sin(t * 9); o.rot = 0.06 * Math.sin(t * 3); }
    if (act === 'dance') { o.pose = posesAt(t % 3, [[0, POSES.cheer], [0.75, POSES.jump], [1.5, POSES.wave], [2.25, POSES.shrug]], 0.3); o.expr = 'happy'; o.y = GY - 18 * Math.abs(Math.sin(t * 4)); o.facing = Math.sin(t * 1.5) > 0 ? 1 : -1; }
    if (act === 'eat') { o.x = deskX + 60; o.pose = posesAt(t % 3, [[0, POSES.sit], [1.2, POSES.holdFront], [2.2, POSES.sit]]); o.prop = 'cup'; o.expr = 'sleepy'; FX.chair(g, deskX + 30, GY, 1.4); }
    if (act === 'study') { o.x = deskX + 60; o.pose = posesAt(t % 4, [[0, POSES.sit], [1.5, POSES.think], [2.6, POSES.facepalm]]); o.prop = 'paper'; o.expr = t % 4 > 2.6 ? 'worried' : 'thinking'; FX.chair(g, deskX + 30, GY, 1.4); const r = rng(2); for (let i = 0; i < 5; i++) circle(g, deskX - 60 + r() * 140, GY - 8 - r() * 6, 12, '#f2e6c8'); }
    if (act === 'laugh') { o.x = E.W * 0.32; o.y = GY - 60; o.pose = P('sit', t); o.prop = 'phone'; o.expr = 'joy'; o.rot = 0.05 * Math.sin(t * 14); o.look = [0.6, 0.5]; }
    if (act === 'sad') { o.x = E.W * 0.5; o.pose = P('crouch', t); o.expr = 'cry'; o.look = [0, 0.8]; }
    if (act === 'phone') { o.x = E.W * 0.32; o.y = GY - 60; o.pose = P('phone', t); o.prop = 'phone'; o.expr = 'worried'; o.look = [0.6, 0.5]; }
    if (act === 'mirror') { o.x = mirrorX - 120; o.pose = posesAt(t % 3, [[0, POSES.talk], [1.4, POSES.explain], [2.3, POSES.talk]]); o.expr = t % 3 > 2 ? 'nervous' : 'smile'; o.talk = 0.4 + 0.4 * Math.sin(t * 10); }
    drawFigure(g, o);
    if (act === 'music') { headphones(g, o); for (let i = 0; i < 4; i++) { const ph = (t * 0.4 + i / 4) % 1; note(g, o.x + 60 + i * 30, GY - 420 - ph * 200, 16, '#ffd0f0', Math.sin(ph * Math.PI)); } }
    if (act === 'mirror') { g.save(); g.globalAlpha = 0.35; drawFigure(g, { ...o, x: mirrorX + 85, s: s * 0.9, facing: -1, shadow: false, rim: false }); g.restore(); }
    if (act === 'phone') { const [hx, hy] = headPos(o); const k = (t % 4) / 4, n = Math.floor(k * 40); rr(g, hx + 60, hy - 170, 300, 110, 22); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill(); for (let l = 0; l < 3; l++) { const w = clamp(n * 8 - l * 270, 0, 250); if (k > 0.8) continue; g.fillStyle = '#b06a90'; g.fillRect(hx + 85, hy - 150 + l * 28, w, 12); } if (k > 0.8) text(g, 'BORRAR', hx + 210, hy - 115, { size: 36, color: '#e0304a', font: FONTS.ui, weight: 900 }); }
    if (act === 'laugh') { const [hx, hy] = headPos(o); for (let i = 0; i < 2; i++) text(g, 'JA', hx + 70 + i * 60, hy - 60 - i * 40 - 10 * Math.sin(t * 10 + i), { size: 46, color: '#fff0a0', font: FONTS.ui, weight: 900, glow: 10, glowColor: 'rgba(255,200,100,.7)' }); }
  });
}
function viewfinder(g, t, info, lab) {
  g.save(); g.fillStyle = 'rgba(255,255,255,.04)'; for (let y = 0; y < E.H; y += 4) g.fillRect(0, y, E.W, 1); g.restore();
  const m = 60, L = 90; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 5;
  for (const [x, y, dx, dy] of [[m, m, 1, 1], [E.W - m, m, -1, 1], [m, E.H - m, 1, -1], [E.W - m, E.H - m, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * L); g.lineTo(x, y); g.lineTo(x + dx * L, y); g.stroke(); }
  if (Math.floor(t * 1.6) % 2 === 0) circle(g, m + 50, m + 50, 14, '#ff3040');
  text(g, 'REC', m + 80, m + 52, { size: 34, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' });
  text(g, 'VER TODO · EN VIVO', E.W - m - 30, m + 52, { size: 30, color: '#ffd0e8', font: FONTS.ui, weight: 900, align: 'right', spacing: 2 });
  const tc = 100 + info.globalT, hh = String(Math.floor(tc / 60) % 60).padStart(2, '0'), ss = String(Math.floor(tc) % 60).padStart(2, '0');
  text(g, `00:${hh}:${ss}`, m + 30, E.H - m - 40, { size: 30, color: 'rgba(255,255,255,.8)', font: FONTS.ui, weight: 900, align: 'left' });
  if (lab) text(g, lab, E.W - m - 30, E.H - m - 40, { size: 34, color: '#ffd0a0', font: FONTS.ui, weight: 900, align: 'right', spacing: 2, glow: 12, glowColor: 'rgba(255,120,180,.7)' });
}
function her(g, t, info) {
  const cam = { z: 1.08 + 0.08 * ease.inOut(info.p), x: (info.act === 'eat' || info.act === 'study' ? 260 : info.act === 'mirror' ? 300 : 0) + 8 * t, y: -30 };
  herScene(g, t, info.act, info.tod, cam);
  if (info.soft) { veil(g, '#2a0a20', 0.15); FX.dust(g, t, { count: 60, color: '#ffd8e8', a: 0.4 }); }
  else viewfinder(g, t, info, info.lab);
  veil(g, '#000', 0.08);
}

// ---- PHONE / APP ----
function phoneFrame(g, t, info, content) {
  bgFor(g, t, 'room'); const w = 470, h = 900, x = E.W / 2 - w / 2, y = E.H / 2 - h / 2 + 30 + 20 * (1 - ease.out(prog(t, 0, 0.6))), k = 0.96 + 0.04 * ease.out(prog(t, 0, 0.6));
  g.save(); g.translate(E.W / 2, E.H / 2); g.rotate(-0.03 + 0.01 * Math.sin(t)); g.scale(k, k); g.translate(-E.W / 2, -E.H / 2);
  glow(g, E.W / 2, E.H / 2, 700, '#8fd0ff', 0.25);
  rr(g, x - 16, y - 16, w + 32, h + 32, 64); g.fillStyle = '#100a14'; g.fill(); g.strokeStyle = '#3a2a44'; g.lineWidth = 4; g.stroke();
  g.save(); rr(g, x, y, w, h, 50); g.clip(); content(g, x, y, w, h); g.restore();
  rr(g, E.W / 2 - 60, y + 14, 120, 30, 15); g.fillStyle = '#100a14'; g.fill();
  g.restore();
}
const eyeLogo = (g, x, y, s, a = 1) => { g.save(); g.globalAlpha *= a; g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x - s, y); g.quadraticCurveTo(x, y - s * 0.9, x + s, y); g.quadraticCurveTo(x, y + s * 0.9, x - s, y); g.fill(); circle(g, x, y, s * 0.38, '#ff4d8d'); circle(g, x, y, s * 0.17, '#1a0a14'); circle(g, x - s * 0.1, y - s * 0.12, s * 0.07, '#fff'); g.restore(); };
function app(g, t, info) {
  const mode = info.mode, pt = info.dur * (info.press || 2);
  phoneFrame(g, t, info, (g, x, y, w, h) => {
    if (mode === 'notif') {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#2a1440', '#5a2a6a', '#a04a7a']); g.fillRect(x, y, w, h);
      text(g, '3:07', x + w / 2, y + 190, { size: 110, color: '#fff', font: FONTS.ui, weight: 300 }); text(g, 'miércoles 14', x + w / 2, y + 270, { size: 30, color: 'rgba(255,255,255,.8)', font: FONTS.ui, weight: 700 });
      const k = ease.outBack(prog(t, 0.6, 1.1)); g.save(); g.translate(0, (1 - k) * -200); g.globalAlpha *= clamp(k * 2);
      rr(g, x + 24, y + 340, w - 48, 150, 28); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill();
      rr(g, x + 48, y + 368, 70, 70, 18); g.fillStyle = '#1a0a14'; g.fill(); eyeLogo(g, x + 83, y + 403, 26);
      text(g, 'VER TODO', x + 140, y + 385, { size: 30, color: '#1a0a14', font: FONTS.ui, weight: 900, align: 'left' }); text(g, 'Nueva app instalada.', x + 140, y + 425, { size: 26, color: '#5a3a50', font: FONTS.ui, weight: 700, align: 'left' }); text(g, 'Toca para empezar.', x + 140, y + 458, { size: 26, color: '#5a3a50', font: FONTS.ui, weight: 700, align: 'left' });
      g.restore();
      const t2 = info.dur * 0.6; if (t > t2) { const k2 = ease.outBack(prog(t, t2, t2 + 0.6)); g.save(); g.translate(x + w / 2, y + 680); g.scale(k2, k2); rr(g, -90, -90, 180, 180, 44); g.fillStyle = '#1a0a14'; g.fill(); eyeLogo(g, 0, 0, 62); g.restore(); text(g, 'Ver Todo', x + w / 2, y + 810, { size: 34, color: '#fff', font: FONTS.ui, weight: 900, alpha: k2 }); }
    } else if (mode === 'open' || mode === 'delete') {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#1a0a20', '#2a1030']); g.fillRect(x, y, w, h);
      eyeLogo(g, x + w / 2, y + 170, 70 + 4 * Math.sin(t * 3));
      text(g, 'VER TODO', x + w / 2, y + 290, { size: 50, color: '#fff', font: FONTS.ui, weight: 900, spacing: 6 });
      rr(g, x + 50, y + 360, w - 100, 80, 20); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill();
      const nm = 'Ella', n = mode === 'open' ? Math.floor(clamp((t - 0.6) / 0.15, 0, nm.length)) : nm.length; text(g, nm.slice(0, n), x + 80, y + 402, { size: 40, color: '#ffd0e8', font: FONTS.ui, weight: 900, align: 'left' }); heart(g, x + w - 100, y + 410, 18, HEART, n >= nm.length ? 1 : 0);
      const pressed = t > pt && t < pt + 0.25, bc = mode === 'delete' ? '#e0304a' : '#ff4d8d';
      g.save(); const by = y + 560; g.translate(x + w / 2, by); g.scale(pressed ? 0.92 : 1, pressed ? 0.92 : 1); rr(g, -150, -60, 300, 120, 60); g.fillStyle = bc; g.fill(); glow(g, 0, 0, 260, bc, t > pt ? 0.6 : 0.25 + 0.1 * Math.sin(t * 4)); text(g, mode === 'delete' ? 'ELIMINAR' : 'VER', 0, 4, { size: 48, color: '#fff', font: FONTS.ui, weight: 900, spacing: 4 }); g.restore();
      if (mode === 'delete') text(g, '¿Eliminar Ver Todo para siempre?', x + w / 2, y + 470, { size: 26, color: '#ffd0e8', font: FONTS.ui, weight: 800 });
      // finger
      const fk = ease.inOut(prog(t, pt - 0.8, pt)), fx = lerp(x + w + 120, x + w / 2 + 20, fk), fy = lerp(y + h + 200, y + 590, fk);
      g.save(); g.globalAlpha *= clamp(fk * 3) * (mode === 'delete' && t > pt + 0.6 ? 0 : 1); seg(g, [[fx, fy], [fx + 80, fy + 260]], 70, '#1a0c16'); circle(g, fx, fy, 35, '#1a0c16'); g.restore();
      if (t > pt) { const f = clamp(1 - (t - pt) / 0.5); g.fillStyle = `rgba(255,255,255,${f * 0.8})`; g.fillRect(x, y, w, h); }
      if (mode === 'delete' && t > pt + 0.3) { g.fillStyle = `rgba(0,0,0,${clamp((t - pt - 0.3) / 0.6) * 0.92})`; g.fillRect(x, y, w, h); text(g, 'Aplicación eliminada', x + w / 2, y + h / 2, { size: 32, color: '#fff', font: FONTS.ui, weight: 900, alpha: clamp((t - pt - 0.6) / 0.4) }); }
    } else if (mode === 'live') {
      g.save(); const k = h / E.H; g.translate(x + w / 2, y); g.scale(k, k); g.translate(-E.W * 0.5, 0); herScene(g, t, info.act || 'sad', 'night'); g.restore();
      if (Math.floor(t * 1.6) % 2 === 0) circle(g, x + 50, y + 80, 10, '#ff3040'); text(g, 'EN VIVO', x + 70, y + 81, { size: 24, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' });
      rr(g, x + 40, y + h - 150, w - 80, 90, 45); g.fillStyle = 'rgba(255,255,255,.15)'; g.fill(); text(g, 'Enviar mensaje — bloqueado', x + w / 2, y + h - 104, { size: 24, color: 'rgba(255,255,255,.6)', font: FONTS.ui, weight: 800 });
    } else if (mode === 'off') {
      const k = ease.in(prog(t, 0.2, 1.2)); g.fillStyle = '#000'; g.fillRect(x, y, w, h);
      g.save(); g.globalAlpha = 1 - k; g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#2a1440', '#5a2a6a']); g.fillRect(x, y, w, h); g.restore();
      if (k > 0 && k < 1) { g.fillStyle = `rgba(255,255,255,${(1 - k) * 0.9})`; g.fillRect(x, y + h / 2 - h / 2 * (1 - k), w, h * (1 - k) + 2); }
      const r = ease.out(prog(t, 1.5, 3)); g.save(); g.globalAlpha = r * 0.5; text(g, '...', x + w / 2, y + h / 2, { size: 60, color: '#fff', font: FONTS.ui, weight: 900 }); g.restore();
    }
  });
  if (mode === 'off') veil(g, '#000', 0.35 * ease.inOut(info.p));
}

// ---- LIST ----
function list(g, t, info) {
  bgFor(g, t, 'room'); const items = info.items || [], n = items.length, cw = 1100, ch = 160 + n * 120, cx = (E.W - cw) / 2, cy = (E.H - ch) / 2 - 40;
  const a = ease.out(prog(t, 0, 0.4)) * clamp((info.dur - t) / 0.3);
  g.save(); g.globalAlpha *= a; rr(g, cx, cy, cw, ch, 30); g.fillStyle = 'rgba(40,16,36,.92)'; g.fill(); g.strokeStyle = 'rgba(255,170,210,.35)'; g.lineWidth = 3; g.stroke();
  eyeLogo(g, cx + 90, cy + 80, 36); text(g, info.title || '', cx + 150, cy + 82, { size: 54, color: '#ffc4dc', font: FONTS.ui, weight: 900, align: 'left', spacing: 4 });
  items.forEach((it, i) => { const ti = 1.0 + i * (info.dur - 1.8) / n, k = ease.outBack(prog(t, ti, ti + 0.35)); if (k <= 0) return; const yy = cy + 200 + i * 120; g.save(); g.translate(cx + 90, yy); g.scale(k, k); heart(g, 0, 10, 22, HEART); g.restore(); text(g, it, cx + 140, yy, { size: 48, color: '#fff0f6', font: FONTS.ui, weight: 800, align: 'left', alpha: clamp(k) }); });
  g.restore(); FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
}

// ---- METER ----
function meter(g, t, info) {
  bgFor(g, t, 'void'); const k = ease.inOut(prog(t, 0.4, info.dur - 0.6)), v = lerp(info.from, info.to, k), col = info.color || HEART;
  const w = 1300, h = 90, x = (E.W - w) / 2, y = E.H / 2;
  text(g, info.label, E.W / 2, y - 230, { size: 110, color: col, font: FONTS.ui, weight: 900, spacing: 10, glow: 30, glowColor: alpha(col, 0.6) });
  rr(g, x, y - h / 2, w, h, h / 2); g.fillStyle = 'rgba(255,255,255,.08)'; g.fill(); g.strokeStyle = alpha(col, 0.5); g.lineWidth = 4; g.stroke();
  rr(g, x + 10, y - h / 2 + 10, Math.max(h - 20, (w - 20) * v), h - 20, (h - 20) / 2); g.fillStyle = linGrad(g, x, 0, x + w, 0, [shade(col, -0.3), col, shade(col, 0.3)]); g.fill();
  glow(g, x + 10 + (w - 20) * v, y, 120, col, 0.6);
  text(g, Math.round(v * 100) + '%', E.W / 2, y + 130, { size: 70, color: '#fff0f6', font: FONTS.ui, weight: 900 });
  drawFigure(g, { x: x + 10 + (w - 20) * v, y: y - h / 2 - 6, s: 0.55, facing: info.to > info.from ? 1 : -1, outfit: HERO, pose: info.to > info.from ? P('sad', t) : P('think', t), expr: info.to > info.from ? 'worried' : 'sad', rim: { color: col, dir: [0, -1] } });
  FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
}

// ---- SPLIT ----
function split(g, t, info) {
  const ex = info.e || ['neutral', 'neutral'];
  for (const i of [0, 1]) {
    g.save(); g.beginPath(); g.rect(i * E.W / 2, 0, E.W / 2, E.H); g.clip(); bgFor(g, t, info.bg, i ? 1 : -1);
    const cx = E.W * (i ? 0.75 : 0.25), cy = E.H * 0.5, r = 235, z = 1 + 0.06 * ease.inOut(info.p); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
    bigFace(g, cx, cy, r, { outfit: i ? CRUSH : HERO, expr: ex[i], look: info.hearts ? [i ? -0.8 : 0.8, 0.1] : [i ? 0.6 : -0.6, 0.3], rimColor: '#ffa0c8', rimSide: i ? -1 : 1, tilt: (i ? -1 : 1) * 0.04 * Math.sin(t * 1.4) });
    if (info.blush) blush(g, cx, cy, r, ease.out(prog(t, 0.5, 1.3)));
    g.restore();
  }
  g.fillStyle = 'rgba(255,220,235,.9)'; g.fillRect(E.W / 2 - 3, 0, 6, E.H);
  if (info.hearts) floatHearts(g, t, E.W * 0.38, E.W * 0.62, E.H * 0.95, 10, 7, ease.out(prog(t, 0.6, 1.4)), 26, 700);
  FX.dust(g, t, { count: 40, color: '#ffd8e8', a: 0.3 });
}

// ---- STREET ----
function street(g, t, info) {
  const cam = { z: 1.15, x: 160 * t, y: -40 }; const { GY } = streetSet(g, t, cam);
  layer(g, cam, 1, (g) => { const x = E.W * 0.42 + 160 * t; drawFigure(g, { x, y: GY, s: 1.8, facing: 1, outfit: HERO, pose: walkPose(t * 1.6 * Math.PI * 2), expr: kv(info.e, info.p), look: [0.6, 0.4], rim: { color: '#ffc8a0', dir: [0.6, -0.8] } }); });
  if (info.rain) { FX.rain(g, t, { count: 260 }); veil(g, '#0a0a20', 0.2); }
  FX.dust(g, t, { count: 20, color: '#ffd8e8', a: 0.2 });
}

// ---- END ----
function end(g, t, info) {
  const cam = { z: 1.1 + 0.04 * info.p, x: 0, y: -20 }; const { GY, M } = cafe(g, t, cam, { mood: 'dusk' }); veil(g, '#1a0a20', 0.45);
  layer(g, cam, 1, (g) => { drawFigure(g, { x: E.W * 0.42, y: GY, s: 1.9, facing: 1, outfit: HERO, pose: P('talk', t), expr: 'happy', look: [1, 0], rim: { color: M.rim, dir: [0.6, -0.8] } }); drawFigure(g, { x: E.W * 0.58, y: GY, s: 1.9, facing: -1, outfit: CRUSH, pose: P('relaxed', t), expr: 'joy', look: [1, 0], rim: { color: M.rim, dir: [-0.6, -0.8] } }); floatHearts(g, t, E.W * 0.45, E.W * 0.55, GY - 450, 6, 4, 1, 22, 300); });
  const a = ease.out(prog(t, 0.3, 0.9));
  text(g, '¿USARÍAS LA APLICACIÓN?', E.W / 2, E.H * 0.17, { size: 84, color: '#fff0f6', glow: 30, glowColor: 'rgba(255,90,160,.8)', spacing: 3, alpha: a });
  const b = ease.outBack(prog(t, 1.5, 2.1)); g.save(); g.translate(E.W / 2, E.H * 0.3); g.scale(b, b); rr(g, -260, -40, 520, 80, 40); g.fillStyle = '#ff4d8d'; g.fill(); text(g, 'COMENTA ABAJO', 0, 3, { size: 40, color: '#fff', font: FONTS.ui, weight: 900, spacing: 3 }); g.restore();
}

const T = { title, cafe2, face, room, her, app, list, meter, split, street, end };
for (const [id, sc] of PLAN) registerShot(id, { draw(g, t, info) { T[sc](g, t, info); } });

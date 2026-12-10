// shots — "El pulpo tiene tres corazones" (9:16, ~10 s)
import { E, V, S, registerShot, mood, layer, blurLayer, veil, backdrop, ease, prog, clamp, lerp, shake, wordTime, seg, circle, ring, glow, alpha, shade, linGrad, text, FONTS, rng } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { tank, water } from '../sets/tank.js';
import { octopus, heart } from '../sets/octo.js';
import { HERO, HEART, HEART_GOLD } from '../cast.js';

const wt = (w, info, fb) => (wordTime(w, info.shot.start) ?? info.shot.start + fb) - info.shot.start;
const beat = (t, bpm = 80) => { const ph = (t * bpm / 60) % 1; return Math.exp(-ph * 9) + 0.5 * Math.exp(-Math.abs(ph - 0.22) * 14); };

// s001 — hero in front of the glowing tank; three hearts pop on "tres corazones"
registerShot('s001', { draw(g, t, info) {
  const cam = { z: 1.0 + 0.07 * ease.inOut(t / info.dur), x: -20 * t };
  const { GY, M, tankRect: [tx, ty, tw, th] } = tank(g, t, cam);
  const hx = tx + tw * 0.55, hy = ty + th * 0.36, tT = wt('tres', info, 0.76);
  layer(g, cam, 0.5, (g) => { for (let i = 0; i < 3; i++) { const on = ease.outBack(prog(t, tT + i * 0.15, tT + i * 0.15 + 0.35)); const b = 1 + 0.12 * beat(t + i * 0.2);
    heart(g, hx + (i - 1) * V(120, 150), hy - V(190, 260) - i % 2 * 30, V(34, 44) * on * b, i === 1 ? HEART_GOLD : HEART, clamp(on), 0.7); } });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - V(380, 250), y: GY, s: V(1.4, 1.6), facing: 1, outfit: HERO, pose: breathe(posesAt(t, [[0, POSES.stand], [tT + 0.2, POSES.handsOnHead]]), t, 1, 2), expr: t > tT ? 'awe' : 'neutral', look: [0.6, -0.6], rim: { color: M.rim, dir: [0.5, -1] } }));
  FX.dust(g, t, { count: 30, color: '#cfefff', a: 0.3 });
  UI.badge(g, { str: 'x3', a: ease.out(prog(t, tT + 0.4, tT + 0.7)), x: E.W - V(90, 150), y: V(110, 260) });
} });

// blueprint octopus with three hearts; mode 'gills' or 'body'
function bpOcto(g, t, info, mode) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = HEART_GOLD, coral = HEART;
  const z = 1 + 0.05 * ease.inOut(t / info.dur); g.save(); g.translate(E.W / 2, E.H * 0.42); g.scale(z, z); g.translate(-E.W / 2, -E.H * 0.42);
  const ox = E.W / 2, oy = E.H * 0.36, s = V(1.6, 2.2);
  octopus(g, ox, oy, s, t * 0.6, { line: true, color: alpha(c, 0.85), lineW: 4 });
  const gl = [ox - 70 * s, oy - 10 * s], gr = [ox + 70 * s, oy - 10 * s], sys = [ox, oy - 60 * s];
  const tLbl = mode === 'gills' ? wt('branquias', info, 1.4) : wt('cuerpo', info, 1.1);
  const tOn = mode === 'gills' ? 0.25 : wt('uno', info, 0.3);
  // gills (feathery ellipses)
  for (const [gx, gy] of [gl, gr]) { g.strokeStyle = alpha(c, 0.7); g.lineWidth = 3; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(gx + Math.sign(gx - ox) * 34 * s, gy + (k - 1.5) * 16 * s, 26 * s, 6 * s, 0, 0, 7); g.stroke(); } }
  // gill hearts always pump; systemic heart turns on in 'body' mode
  const bG = 1 + 0.18 * beat(t), on = mode === 'gills' ? ease.outBack(prog(t, 0.2, 0.6)) : 1;
  for (const [gx, gy] of [gl, gr]) heart(g, gx, gy, 20 * s * on * bG, coral, 1, 0.5);
  const sOn = mode === 'body' ? ease.outBack(prog(t, tOn, tOn + 0.4)) : 0.0;
  heart(g, sys[0], sys[1], 26 * s * (mode === 'body' ? sOn * (1 + 0.18 * beat(t, 80)) : 1), mode === 'body' ? gold : alpha(c, 0.35), 1, mode === 'body' ? 0.6 : 0);
  // pulses
  g.setLineDash([10, 12]);
  if (mode === 'gills') for (const [gx, gy] of [gl, gr]) { const d = Math.sign(gx - ox), k = (t * 1.3) % 1; seg(g, [[gx, gy], [gx + d * 50 * s, gy]], 3, alpha(coral, 0.6)); glow(g, gx + d * 50 * s * k, gy, 30, coral, 0.9); }
  g.setLineDash([]);
  if (mode === 'body' && t > tOn) for (let i = 0; i < 8; i++) { const side = i < 4 ? -1 : 1, kk = i % 4, a = Math.PI / 2 - (0.25 + kk * 0.32) * side, k = ((t - tOn) * 0.9 + i * 0.07) % 1, L = 150 * s;
    const px = sys[0] + side * (18 + kk * 14) * s + Math.cos(a) * L * k, py = sys[1] + 100 * s + Math.sin(a) * L * k; glow(g, px, py, 34, gold, 0.9); circle(g, px, py, 7, '#fff4d0'); }
  g.restore();
  const lbl = mode === 'gills' ? 'BRANQUIAS' : 'CUERPO', col = mode === 'gills' ? coral : gold;
  text(g, lbl, E.W / 2, E.H * V(0.12, 0.1), { size: V(60, 76), color: col, font: FONTS.ui, weight: 900, spacing: 6, glow: 18, glowColor: alpha(col, 0.6), alpha: ease.out(prog(t, tLbl - 0.05, tLbl + 0.25)) });
  UI.badge(g, { str: mode === 'gills' ? '2' : '+1', a: ease.out(prog(t, mode === 'gills' ? 0.3 : tOn, (mode === 'gills' ? 0.3 : tOn) + 0.3)), x: E.W - V(90, 150), y: V(110, 330), color: col });
}
registerShot('s002', { draw(g, t, info) { bpOcto(g, t, info, 'gills'); } });
registerShot('s003', { draw(g, t, info) { bpOcto(g, t, info, 'body'); } });

// s004 — open water: the octopus jets away, arms trailing, bubbles, speed lines
registerShot('s004', { draw(g, t, info) {
  const M = mood('night'), [sx, sy] = shake(t, 6 * (1 - prog(t, 0, 0.8)), 6);
  g.save(); g.translate(sx, sy);
  water(g, -E.W, -E.H, E.W * 3, E.H * 2.6, M, t);
  const k = ease.out(prog(t, 0, info.dur)), x = lerp(E.W * 0.3, E.W * 0.68, k), y = lerp(E.H * 0.72, E.H * 0.3, k);
  FX.speedLines(g, t, { cx: x, cy: y, count: 50, a: 0.22, color: '#e8fbff', inner: V(260, 300) });
  const r = rng(5); for (let i = 0; i < 18; i++) { const d = r() * 0.6; const bx = lerp(E.W * 0.3, x, 1 - d) + (r() - 0.5) * 80, by = lerp(E.H * 0.72, y, 1 - d) + 180 + (r() - 0.5) * 60 + t * 60; circle(g, bx, by, 4 + r() * 10, alpha('#e8fbff', 0.5)); }
  octopus(g, x, y, V(1.2, 1.5), t * 2.5, { swim: 1, dir: 0.55, rim: M.rim, look: [0.8, -0.6] });
  g.restore();
  FX.dust(g, t, { count: 40, color: '#cfefff', a: 0.25 });
} });

// s005 — insert: ECG beats, then flatlines on "deja"; the heart icon dims
registerShot('s005', { draw(g, t, info) {
  const M = mood('void'), coral = HEART, tD = wt('deja', info, 0.72);
  backdrop(g, M.sky); const cy = E.H * 0.46, x0 = -60, x1 = E.W + 60, speed = 700, head = x0 + (t * speed) % (x1 - x0 + 400);
  g.strokeStyle = alpha(coral, 0.9); g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath();
  for (let x = x0; x <= Math.min(head, x1); x += 6) { const tx = (x - x0) / speed; const alive = tx < tD; const ph = (tx * 1.6) % 1;
    const yv = alive ? (ph > 0.3 && ph < 0.36 ? -220 * Math.sin((ph - 0.3) / 0.06 * Math.PI) : ph > 0.36 && ph < 0.4 ? 90 * Math.sin((ph - 0.36) / 0.04 * Math.PI) : 0) : 0;
    x === x0 ? g.moveTo(x, cy + yv) : g.lineTo(x, cy + yv); }
  g.stroke(); glow(g, Math.min(head, x1), cy, 70, coral, 0.8);
  const dim = prog(t, tD, tD + 0.5), b = t < tD ? 1 + 0.2 * beat(t, 96) : 1;
  heart(g, E.W / 2, E.H * 0.26, V(60, 80) * b, mix2(coral, '#3a4258', dim), 1, 0.6 * (1 - dim));
  FX.dust(g, t, { count: 25, color: '#cfe0ff', a: 0.25 });
} });
const mix2 = (a, b, k) => { const p = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };

// s006 — the reaction: giant shocked face, tank blurred behind, octopus drifting by
registerShot('s006', { draw(g, t, info) {
  const M = mood('night');
  blurLayer(g, 14, (g) => tank(g, t, { z: 1.6, x: -120, y: -260 }, { look: [-0.8, 0.4] })); veil(g, '#050a14', 0.3);
  const r = V(300, 330), z = 1 + 0.06 * ease.inOut(t / info.dur);
  g.save(); g.translate(E.W / 2, E.H * 0.52); g.scale(z, z); g.translate(-E.W / 2, -E.H * 0.52);
  bigFace(g, E.W / 2, E.H * V(0.6, 0.5), r, { outfit: HERO, expr: 'shocked', look: [-0.5, -0.2], blink: false, rimColor: M.rim, rimSide: 1, tilt: -0.03 + 0.02 * Math.sin(t * 2) });
  g.restore();
  FX.rings(g, E.W / 2, E.H * 0.5, t, { count: 2, r0: r * 1.05, r1: r * 1.6, speed: 0.9, color: '#e8fbff', a: 0.25 });
  FX.dust(g, t, { count: 30, color: '#cfefff', a: 0.3 });
} });

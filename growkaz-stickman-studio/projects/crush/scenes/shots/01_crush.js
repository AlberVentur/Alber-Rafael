// shots — "¿Y si tu crush también te mira?" (16:9, ~10 s)
import { E, V, registerShot, layer, blurLayer, veil, ease, prog, clamp, lerp, shake, wordTime, circle, glow, alpha, text, FONTS, rng } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { cafe, cafeTable, cup } from '../sets/cafe.js';
import { HERO, CRUSH, HEART, BLUSH } from '../cast.js';

const wt = (w, info, fb) => { const x = wordTime(w, info.shot.start); return (x != null && x < info.shot.end + 0.3 ? x : info.shot.start + fb) - info.shot.start; };
const heartP = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * 0.35); g.bezierCurveTo(x - s * 1.1, y - s * 0.35, x - s * 0.45, y - s * 1.05, x, y - s * 0.45); g.bezierCurveTo(x + s * 0.45, y - s * 1.05, x + s * 1.1, y - s * 0.35, x, y + s * 0.35); g.closePath(); };
export const heart = (g, x, y, s, col = HEART, a = 1) => { if (s <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; glow(g, x, y - s * 0.3, s * 2.4, col, 0.45); heartP(g, x, y, s); g.fillStyle = col; g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x - s * 0.42, y - s * 0.5, s * 0.16, s * 0.1, -0.6, 0, 7); g.fill(); g.restore(); };
const floatHearts = (g, t, x0, x1, y0, n, seed, a = 1, size = 22) => { const r = rng(seed); for (let i = 0; i < n; i++) { const sp = 0.25 + r() * 0.35, ph = (t * sp + r()) % 1, x = lerp(x0, x1, r()) + Math.sin(t * 2 + i) * 18, y = y0 - ph * V(520, 700); heart(g, x, y, size * (0.6 + r() * 0.7), i % 3 ? HEART : BLUSH, a * Math.sin(ph * Math.PI)); } };
const blush = (g, cx, cy, r, a) => { for (const sx of [-1, 1]) { g.fillStyle = alpha(BLUSH, 0.55 * a); g.beginPath(); g.ellipse(cx + sx * r * 0.52, cy + r * 0.24, r * 0.2, r * 0.11, 0, 0, 7); g.fill(); } };

// scene: café, two tables, hero left, crush right. o: {heroFacing, crushFacing, heroPose, crushPose, heroExpr, crushExpr, heroLook, crushLook, heroProp, crushProp}
function terrace(g, t, cam, o) {
  const { GY, M } = cafe(g, t, cam, { mood: 'dusk' });
  const hx = E.W * 0.3, cx = E.W * 0.7, s = 1.9, rim = { color: M.rim, dir: [0.6, -0.8] };
  layer(g, cam, 1, (g) => {
    FX.chair(g, hx - 30, GY, 1.4); FX.chair(g, cx + 30, GY, 1.4);
    drawFigure(g, { x: hx - 20, y: GY, s, facing: o.heroFacing ?? 1, outfit: HERO, pose: o.heroPose || breathe(POSES.sit, t, 1, 1), expr: o.heroExpr || 'neutral', look: o.heroLook, prop: o.heroProp, rim });
    drawFigure(g, { x: cx + 20, y: GY, s, facing: o.crushFacing ?? -1, outfit: CRUSH, pose: o.crushPose || breathe(POSES.sit, t, 1, 3), expr: o.crushExpr || 'neutral', look: o.crushLook, prop: o.crushProp, rim });
    const a = cafeTable(g, hx + 95, GY), b = cafeTable(g, cx - 95, GY);
    cup(g, hx + 120, a.top, 1.2); cup(g, cx - 130, b.top, 1.2, 0);
  });
  return { GY, M, hx, cx, s };
}

// s001 — you look at your crush; she is on her phone
registerShot('s001', { draw(g, t, info) {
  const cam = { z: 1.12 + 0.08 * ease.inOut(t / info.dur), x: 10 * t, y: -20 };
  const { GY, hx } = terrace(g, t, cam, { heroExpr: 'happy', heroLook: [1, -0.1], crushPose: breathe(POSES.phone, t, 1, 3), crushProp: 'phone', crushExpr: 'neutral', crushLook: [0.6, 0.5] });
  layer(g, cam, 1, (g) => floatHearts(g, t, hx - 20, hx + 140, GY - 420, 5, 3, clamp(t / 0.6), 20));
  FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.3 });
} });

// s002 — "Volteas...": push-in on you; you look at your phone, then turn toward her
registerShot('s002', { draw(g, t, info) {
  const tT = 0.32, cam = { z: 1.75 + 0.2 * ease.inOut(t / info.dur), x: -330, y: 60 };
  const turned = t > tT;
  terrace(g, t, cam, { heroFacing: turned ? 1 : -1, heroPose: turned ? breathe(POSES.sit, t, 1, 1) : breathe(POSES.phone, t, 1, 1), heroProp: turned ? null : 'phone', heroExpr: turned ? 'surprised' : 'neutral', heroLook: turned ? [1, 0] : [0.6, 0.6], crushPose: breathe(POSES.phone, t, 1, 3), crushProp: 'phone' });
  if (turned) { const [sx] = shake(t, 3, 8); g.save(); g.translate(sx, 0); g.restore(); }
  veil(g, '#1a0a20', 0.15 * ease.inOut(t / info.dur));
  FX.dust(g, t, { count: 25, color: '#ffd8e8', a: 0.25 });
} });

// s003 — "y te está viendo.": her big face, looking straight at you, smiling
registerShot('s003', { draw(g, t, info) {
  blurLayer(g, 14, (g) => cafe(g, t, { z: 1.8, x: 260, y: -120 }, { mood: 'dusk' })); veil(g, '#1a0a20', 0.3);
  const r = 280, z = 1 + 0.07 * ease.inOut(t / info.dur), cx = E.W / 2, cy = E.H * 0.47, tS = wt('está', info, 0.25);
  FX.rings(g, cx, cy, t, { count: 3, r0: r * 1.05, r1: r * 1.9, speed: 0.7, color: '#ffc4dc', a: 0.3 });
  g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
  bigFace(g, cx, cy, r, { outfit: CRUSH, expr: t > tS ? 'smile' : 'neutral', look: [0, 0], blink: false, rimColor: '#ffa0c8', rimSide: -1, tilt: 0.05 * Math.sin(t * 1.5) });
  blush(g, cx, cy, r, ease.out(prog(t, tS, tS + 0.6)));
  g.restore();
  for (let i = 0; i < 4; i++) { const a = ease.out(prog(t, tS + i * 0.12, tS + i * 0.12 + 0.3)) * (0.6 + 0.4 * Math.sin(t * 6 + i)); FX.sparkle(g, cx + [-380, 400, -330, 350][i], cy + [-220, -160, 190, 230][i], 26, '#fff0f6', a); }
} });

// s004 — "Los dos fingen que no.": both snap their heads away, nervous
registerShot('s004', { draw(g, t, info) {
  const tA = wt('dos', info, 0.3), away = t > tA, [sx, sy] = shake(t, away ? 5 * (1 - prog(t, tA, tA + 0.4)) : 0, 9);
  g.save(); g.translate(sx, sy);
  const { GY, hx, cx } = terrace(g, t, { z: 1.15, x: 0, y: -10 }, {
    heroFacing: away ? -1 : 1, crushFacing: away ? 1 : -1,
    heroExpr: away ? 'nervous' : 'surprised', crushExpr: away ? 'nervous' : 'smile',
    heroLook: away ? [0.3, -0.8] : [1, 0], crushLook: away ? [0.3, -0.8] : [1, 0],
    heroPose: away ? breathe(POSES.holdFront, t, 1, 1) : breathe(POSES.sit, t, 1, 1),
    crushPose: away ? breathe(POSES.phone, t, 1, 3) : breathe(POSES.sit, t, 1, 3), crushProp: away ? 'phone' : null, heroProp: away ? 'cup' : null });
  g.restore();
  const a = ease.out(prog(t, tA + 0.15, tA + 0.4));
  text(g, '¡NO MIRES!', E.W / 2, E.H * 0.2, { size: 74, color: '#ffd0a0', font: FONTS.ui, weight: 900, spacing: 4, glow: 18, glowColor: alpha('#ff7aa8', 0.6), alpha: a * (t < info.dur - 0.2 ? 1 : 0) });
  FX.dust(g, t, { count: 30, color: '#ffd8e8', a: 0.25 });
} });

// s005 — split screen: both smiling and blushing, hearts rising
registerShot('s005', { draw(g, t, info) {
  const sides = [[0, HERO, 1, [0.8, 0.1]], [1, CRUSH, -1, [-0.8, 0.1]]], tS = wt('sonreír', info, 1.9);
  for (const [i, outfit, rs, look] of sides) {
    g.save(); g.beginPath(); g.rect(i * E.W / 2, 0, E.W / 2, E.H); g.clip();
    blurLayer(g, 14, (g) => cafe(g, t, { z: 1.8, x: i ? 300 : -300, y: -120 }, { mood: 'dusk' })); veil(g, '#1a0a20', 0.3);
    const cx = E.W * (i ? 0.75 : 0.25), cy = E.H * 0.5, r = 235, z = 1 + 0.06 * ease.inOut(t / info.dur), smile = t > tS - 0.6;
    g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
    bigFace(g, cx, cy, r, { outfit, expr: smile ? 'happy' : 'smile', look, blink: !smile, rimColor: '#ffa0c8', rimSide: rs, tilt: rs * 0.04 * Math.sin(t * 1.4) });
    blush(g, cx, cy, r, ease.out(prog(t, 0.6, 1.4)));
    g.restore();
  }
  g.fillStyle = 'rgba(255,220,235,.9)'; g.fillRect(E.W / 2 - 3, 0, 6, E.H); glow(g, E.W / 2, E.H / 2, 300, '#ffa0c8', 0.25);
  floatHearts(g, t, E.W * 0.38, E.W * 0.62, E.H * 0.95, 10, 7, ease.out(prog(t, 0.9, 1.6)), 26);
  const hb = ease.outBack(prog(t, 1.0, 1.5)) * (1 + 0.1 * Math.sin(t * 8));
  heart(g, E.W / 2, E.H * 0.22, 60 * hb, HEART, clamp(prog(t, 1.0, 1.3)));
  FX.dust(g, t, { count: 40, color: '#ffd8e8', a: 0.3 });
} });

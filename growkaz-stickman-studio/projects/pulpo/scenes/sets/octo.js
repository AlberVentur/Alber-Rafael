// octo.js — the octopus (flat coral silhouette + rim) and a heart shape helper.
import { E, V, circle, glow, alpha, shade, noise, seg } from '/engine/core.js';
import { OCTO } from '../cast.js';

export function heartPath(g, x, y, s) {
  g.beginPath(); g.moveTo(x, y + s * 0.35);
  g.bezierCurveTo(x - s * 1.1, y - s * 0.35, x - s * 0.45, y - s * 1.05, x, y - s * 0.45);
  g.bezierCurveTo(x + s * 0.45, y - s * 1.05, x + s * 1.1, y - s * 0.35, x, y + s * 0.35); g.closePath();
}
export function heart(g, x, y, s, col, a = 1, glowA = 0.6) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; if (glowA) glow(g, x, y - s * 0.2, s * 2.6, col, glowA);
  heartPath(g, x, y, s); g.fillStyle = col; g.fill(); g.restore();
}
// arms: 8 tentacles hanging from the mantle; swim (0..1) gathers them into a streamlined trail
export function octopus(g, x, y, s, t, o = {}) {
  const { rim = '#9fe8ff', swim = 0, dir = 0, color = OCTO, line = false, lineW = 5, look = [0.2, 0.1] } = o;
  g.save(); g.translate(x, y); g.rotate(dir); g.scale(s, s);
  const body = line ? null : shade(color, -0.25);
  const arm = (i) => {
    const side = i < 4 ? -1 : 1, k = i % 4, base = [side * (18 + k * 14), 40];
    const spread = (0.25 + k * 0.32) * side * (1 - swim * 0.85);
    const pts = []; let px = base[0], py = base[1], ang = Math.PI / 2 - spread;
    for (let j = 0; j < 16; j++) {
      const w = noise(t * 1.2 + j * 0.22 + i * 3.1, i) * (0.35 + 0.25 * (1 - swim));
      ang += w * 0.18 + side * 0.03 * (1 - swim) * (j > 8 ? 1 : 0);
      px += Math.cos(ang) * (16 + swim * 5); py += Math.sin(ang) * (16 + swim * 5); pts.push([px, py]);
    }
    return [base, ...pts];
  };
  for (let i = 0; i < 8; i++) {
    const p = arm(i);
    for (let j = 0; j < p.length - 1; j++) {
      const w = (1 - j / p.length) * 26 + 3;
      if (!line) seg(g, [p[j], p[j + 1]], w + 6, rim);
    }
    for (let j = 0; j < p.length - 1; j++) { const w = (1 - j / p.length) * 26 + 3; seg(g, [p[j], p[j + 1]], line ? lineW : w, line ? color : body); }
  }
  // mantle (head)
  const sq = 1 + 0.06 * Math.sin(t * 3) - swim * 0.1;
  g.beginPath(); g.ellipse(0, -60, 78 / sq * (1 - swim * 0.12), 110 * sq * (1 + swim * 0.25), 0, 0, Math.PI * 2);
  if (line) { g.strokeStyle = color; g.lineWidth = lineW; g.stroke(); }
  else { g.lineWidth = 7; g.strokeStyle = rim; g.stroke(); g.fillStyle = body; g.fill(); }
  // eyes
  if (!line) for (const ex of [-32, 32]) { circle(g, ex, 14, 22, '#fff8f0'); circle(g, ex + look[0] * 9, 16 + look[1] * 8, 10, '#0a0a12'); }
  g.restore();
}

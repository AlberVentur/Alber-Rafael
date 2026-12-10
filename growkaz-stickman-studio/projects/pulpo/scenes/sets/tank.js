// tank.js — dark aquarium room: one huge glowing tank (the key light), sand, kelp, bubbles, god rays.
import { E, V, mood, layer, backdrop, linGrad, glow, alpha, shade, mix, rng, circle } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { octopus } from './octo.js';

export const tankGround = () => E.H * V(0.8, 0.68);
export function water(g, x, y, w, h, M, t) {
  g.fillStyle = linGrad(g, 0, y, 0, y + h, [shade(M.rim, -0.35), shade(M.rim, -0.62), shade(M.rim, -0.82)]); g.fillRect(x, y, w, h);
  FX.godRays(g, x + w * 0.55, y - 40, { count: 8, angle: Math.PI / 2 + 0.15, spread: 0.7, len: h * 1.2, color: '#e8fbff', a: 0.09, t });
  const r = rng(11);
  for (let i = 0; i < 26; i++) { const bx = x + r() * w, sp = 60 + r() * 90, by = y + h - ((t * sp + r() * h) % h), br = 3 + r() * 7; circle(g, bx + Math.sin(t * 2 + i) * 6, by, br, alpha('#e8fbff', 0.35)); }
  // kelp + sand
  for (let i = 0; i < 7; i++) { const kx = x + (i + 0.3) * w / 7, kh = h * (0.25 + 0.2 * ((i * 37) % 5) / 5); g.strokeStyle = alpha(shade(M.grass, -0.2), 0.95); g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(kx, y + h);
    for (let j = 1; j <= 8; j++) g.lineTo(kx + Math.sin(t * 1.3 + j * 0.6 + i) * 16 * j / 8, y + h - kh * j / 8); g.stroke(); }
  g.fillStyle = linGrad(g, 0, y + h - 70, 0, y + h, [shade('#c9b48a', -0.45), shade('#c9b48a', -0.65)]); g.beginPath(); g.moveTo(x, y + h);
  for (let i = 0; i <= 12; i++) g.lineTo(x + i * w / 12, y + h - 50 - Math.sin(i * 1.7) * 18); g.lineTo(x + w, y + h); g.fill();
}
export function tank(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = tankGround(), CX = E.W / 2;
  const tx = CX - V(700, 470), ty = GY - V(820, 1180), tw = V(1400, 940), th = V(760, 1100);
  layer(g, cam, 0.5, (g) => {
    backdrop(g, [M.dark, shade(M.wall, -0.3)]);
    glow(g, tx + tw / 2, ty + th / 2, tw * 0.9, M.rim, 0.25);
    g.save(); g.beginPath(); g.rect(tx, ty, tw, th); g.clip(); water(g, tx, ty, tw, th, M, t);
    if (o.octo !== false) octopus(g, tx + tw * 0.55 + Math.sin(t * 0.8) * 20, ty + th * 0.42 + Math.sin(t * 1.1) * 14, V(1.1, 1.35), t, { rim: M.rim, look: o.look || [-0.4, 0.3] });
    g.restore();
    g.lineWidth = 26; g.strokeStyle = shade(M.wall, -0.55); g.strokeRect(tx - 13, ty - 13, tw + 26, th + 26);
    g.fillStyle = shade(M.wall, -0.5); g.fillRect(tx - 60, ty + th + 13, tw + 120, 40);
  });
  layer(g, cam, 0.85, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 30, 0, GY + 700, [shade(M.floor, -0.1), M.dark]); g.fillRect(-E.W, GY - 30, E.W * 3, E.H * 2);
    FX.floorLines(g, GY - 30, GY + 700, 'rgba(0,0,0,.25)', 0.07);
    FX.pool(g, CX, GY + 10, V(700, 520), 90, M.rim, 0.25);
  });
  return { GY, CX, M, tankRect: [tx, ty, tw, th] };
}

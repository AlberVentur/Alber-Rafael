// extra.js — TV news studio and museum hall.
import { E, layer, backdrop, rr, seg, circle, linGrad, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
export const SGY = () => E.H * 0.82;
export function studio(g, t, cam = {}, o = {}) {
  const GY = SGY();
  layer(g, cam, 0.6, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, ['#140a2a', '#2a1448', '#3a1a5a']); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    for (let i = -4; i < 12; i++) { g.fillStyle = alpha(i % 2 ? '#ff4d8d' : '#5ab0ff', 0.12); g.fillRect(i * 200, GY - 900, 120, 900); }
    rr(g, E.W * 0.22, GY - 720, E.W * 0.56, 400, 16); g.fillStyle = '#0a0618'; g.fill(); g.strokeStyle = alpha('#ff4d8d', 0.6); g.lineWidth = 6; g.stroke();
    g.save(); rr(g, E.W * 0.22 + 10, GY - 710, E.W * 0.56 - 20, 380, 10); g.clip(); g.fillStyle = linGrad(g, 0, GY - 710, 0, GY - 330, ['#1a3a7a', '#3a5ab0']); g.fillRect(0, GY - 710, E.W, 380);
    // globe
    const gx = E.W * 0.5, gy = GY - 520, R = 140; circle(g, gx, gy, R, '#2a6ac0'); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(gx, gy, R * Math.abs(Math.cos(t * 0.5 + k * 0.6)), R, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(gx - R, gy + k * 50); g.lineTo(gx + R, gy + k * 50); g.stroke(); }
    if (o.screen) o.screen(g, E.W * 0.22 + 10, GY - 710, E.W * 0.56 - 20, 380);
    g.restore();
    for (const x of [E.W * 0.08, E.W * 0.92]) { glow(g, x, GY - 820, 300, '#ffe0f0', 0.3); seg(g, [[x, GY - 820], [x, GY - 760]], 8, '#2a2030'); }
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, ['#2a1840', '#120a20']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.fillStyle = 'rgba(255,77,141,.25)'; g.fillRect(-E.W, GY, E.W * 3, 6); });
  return { GY };
}
export function newsDesk(g, x, GY, w = 620) { rr(g, x - w / 2, GY - 190, w, 190, 14); g.fillStyle = '#e8e0f4'; g.fill(); g.fillStyle = '#ff4d8d'; g.fillRect(x - w / 2, GY - 120, w, 22); g.fillStyle = '#fff'; g.font = '900 30px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NOTICIAS 24', x, GY - 155); }
export function museum(g, t, cam = {}, o = {}) {
  const GY = E.H * 0.82;
  layer(g, cam, 0.6, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, ['#e8dcd0', '#d4c4b8']); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    for (let i = -3; i < 12; i++) { g.fillStyle = '#c8b8a8'; g.fillRect(i * 360, GY - 760, 60, 760); g.fillStyle = '#f4ece4'; g.fillRect(i * 360 - 10, GY - 780, 80, 30); g.fillRect(i * 360 - 10, GY - 30, 80, 30); }
    for (const [x, w, h, c] of [[E.W * 0.06, 180, 230, '#8a6a4a'], [E.W * 0.82, 200, 260, '#5a7a9a']]) { g.fillStyle = '#c0a060'; g.fillRect(x - 12, GY - 640, w + 24, h + 24); g.fillStyle = c; g.fillRect(x, GY - 628, w, h); }
    for (let i = 0; i < 3; i++) { glow(g, E.W * (0.3 + i * 0.2), GY - 800, 300, '#fff8e8', 0.35); }
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, ['#b8a090', '#8a7060']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); for (let x = -E.W; x < E.W * 2; x += 140) seg(g, [[x, GY], [x - 200, E.H * 1.2]], 2, 'rgba(0,0,0,.12)'); });
  return { GY };
}

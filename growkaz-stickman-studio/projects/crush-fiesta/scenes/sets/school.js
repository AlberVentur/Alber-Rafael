// school.js — kitchen, classroom, school patio.
import { E, layer, backdrop, rr, seg, circle, linGrad, glow, alpha, shade, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
export const GYH = () => E.H * 0.84;

export function kitchen(g, t, cam = {}, o = {}) {
  const GY = GYH(), n = o.night;
  layer(g, cam, 0.7, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, n ? ['#3a2040', '#4a2848'] : ['#f6d8c8', '#eac0b8']); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    for (let x = -E.W; x < E.W * 2; x += 60) for (let y = GY - 420; y < GY - 160; y += 60) { g.fillStyle = (x / 60 + y / 60) % 2 ? alpha('#ffffff', n ? 0.04 : 0.25) : 'rgba(0,0,0,0)'; g.fillRect(x, y, 60, 60); }
    FX.windowFrame(g, { x: E.W * 0.12, y: GY - 640, w: 320, h: 260, cols: 2, frame: n ? '#2a1830' : '#fff6f0', bar: 10 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, n ? ['#1a0c28', '#4a2a5a'] : ['#9ad0f0', '#e0f0f8']); g.fillRect(x, y, w, h); if (!n) FX.sun(g, x + w * 0.7, y + h * 0.3, 26); else FX.moon(g, x + w * 0.7, y + h * 0.3, 20); });
    for (let i = 0; i < 4; i++) { rr(g, E.W * 0.42 + i * 190, GY - 690, 170, 200, 10); g.fillStyle = n ? '#5a3a5a' : '#ffffff'; g.fill(); circle(g, E.W * 0.42 + i * 190 + 150, GY - 590, 6, '#a08090'); }
    g.fillStyle = n ? '#4a3050' : '#e8e0f0'; g.fillRect(E.W * 0.42, GY - 160, 760, 160); g.fillStyle = n ? '#6a4a6a' : '#c8b8d8'; g.fillRect(E.W * 0.42 - 10, GY - 175, 780, 18);
    rr(g, E.W * 0.86, GY - 520, 220, 520, 14); g.fillStyle = n ? '#7a6080' : '#f4f4fa'; g.fill(); g.fillStyle = '#9a8aa8'; g.fillRect(E.W * 0.86 + 20, GY - 400, 10, 80);
    if (n) glow(g, E.W * 0.5, GY - 600, 500, '#ffd8a0', 0.25);
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, n ? ['#3a2030', '#1a0a14'] : ['#c89aa8', '#9a6a80']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); FX.floorLines(g, GY, GY + 400, 'rgba(0,0,0,.15)', 0.08); });
  return { GY };
}

export function classroom(g, t, cam = {}, o = {}) {
  const GY = GYH();
  layer(g, cam, 0.7, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, ['#e8c8d0', '#d8b0c0']); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    rr(g, E.W * 0.22, GY - 700, 1000, 380, 12); g.fillStyle = '#2a4a3a'; g.fill(); g.strokeStyle = '#8a6a4a'; g.lineWidth = 16; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4; g.font = '700 54px Fredoka'; g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; g.fillText('x² + 3x = 10', E.W * 0.26, GY - 600); g.fillText('Tema: Fracciones', E.W * 0.26, GY - 500);
    FX.clock(g, E.W * 0.86, GY - 620, 50, 10 * 3600 + 20 * 60 + t * 60, { face: '#f4eef0' });
    for (let i = 0; i < 3; i++) FX.windowFrame(g, { x: -E.W * 0.2 + i * 260, y: GY - 640, w: 200, h: 300, cols: 1, rows: 2, frame: '#fff', bar: 8 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#9ad0f0', '#e0f0f8']); g.fillRect(x, y, w, h); });
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, ['#b08a7a', '#7a5a50']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); FX.floorLines(g, GY, GY + 400, 'rgba(0,0,0,.15)', 0.08); });
  return { GY };
}
export function desk(g, x, GY, s = 1) { g.fillStyle = '#8a5a40'; g.fillRect(x - 90 * s, GY - 150 * s, 180 * s, 16 * s); g.fillStyle = '#4a3a3a'; g.fillRect(x - 80 * s, GY - 136 * s, 10 * s, 136 * s); g.fillRect(x + 70 * s, GY - 136 * s, 10 * s, 136 * s); }

export function patio(g, t, cam = {}, o = {}) {
  const GY = E.H * 0.8;
  layer(g, cam, 0.12, (g) => { backdrop(g, ['#8ac8f0', '#c8e4f4', '#ffe8e0']); FX.sun(g, E.W * 0.15, E.H * 0.14, 46, '#fff8e8', '#fff0c0', 4); FX.clouds(g, { y: E.H * 0.08, h: 180, color: '#fff', a: 0.35, count: 6 }); });
  layer(g, cam, 0.5, (g) => {
    g.fillStyle = '#e8a0a8'; g.fillRect(-E.W * 0.5, GY - 560, E.W * 2, 560); g.fillStyle = '#c07a88'; g.fillRect(-E.W * 0.5, GY - 580, E.W * 2, 30);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) { g.fillStyle = '#fff4f0'; g.fillRect(-E.W * 0.45 + i * 230, GY - 520 + j * 200, 150, 130); g.fillStyle = '#9ad0f0'; g.fillRect(-E.W * 0.45 + i * 230 + 10, GY - 510 + j * 200, 130, 110); }
    rr(g, E.W * 0.42, GY - 680, 260, 80, 14); g.fillStyle = '#7a3a58'; g.fill(); g.fillStyle = '#fff'; g.font = '900 40px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ESCUELA', E.W * 0.42 + 130, GY - 640);
  });
  layer(g, cam, 0.85, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, ['#d8b8a0', '#a08070']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); for (const x of [-200, E.W * 0.08, E.W * 0.95, E.W * 1.2]) FX.tree(g, x, GY, 2.2, '#6a9a6a'); });
  return { GY };
}
export function bench(g, x, GY, s = 1) { g.fillStyle = '#8a5a40'; g.fillRect(x - 130 * s, GY - 80 * s, 260 * s, 16 * s); g.fillRect(x - 130 * s, GY - 140 * s, 260 * s, 12 * s); g.fillStyle = '#4a3a3a'; g.fillRect(x - 110 * s, GY - 70 * s, 10 * s, 70 * s); g.fillRect(x + 100 * s, GY - 70 * s, 10 * s, 70 * s); }

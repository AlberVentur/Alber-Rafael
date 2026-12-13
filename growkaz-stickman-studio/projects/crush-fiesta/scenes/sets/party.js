// party.js — living room party (lights, disco ball, DJ, sofa, snacks) and the backyard with string lights.
import { E, layer, rr, seg, circle, poly, linGrad, radGrad, glow, alpha, shade, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const PGY = () => E.H * 0.84;
export const PCOL = ['#ff4d8d', '#4ad0ff', '#b06aff', '#ffd040', '#40e0a0'];

// o.lights: 0 = house lights (music stopped) .. 1 = full party. o.spot: x of a spotlight (or null)
export function party(g, t, cam = {}, o = {}) {
  const GY = PGY(), L = o.lights ?? 1, frozen = o.frozen ? 0 : 1, tt = o.frozen ? o.frozenT ?? 0 : t;
  layer(g, cam, 0.75, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, [shade('#1a0c2a', 0.25 * (1 - L)), shade('#2a1440', 0.25 * (1 - L)), shade('#3a1a4a', 0.25 * (1 - L))]); g.fillRect(-E.W, -E.H, E.W * 4, GY + E.H);
    // windows + garland
    for (let i = 0; i < 3; i++) FX.windowFrame(g, { x: E.W * (0.1 + i * 0.32), y: GY - 680, w: 240, h: 260, cols: 2, frame: '#150a20', bar: 8 }, (g, x, y, w, h) => { g.fillStyle = '#0c0820'; g.fillRect(x, y, w, h); FX.stars(g, t, { area: [x, y, w, h], count: 14, seed: i + 3 }); });
    for (let i = 0; i < 40; i++) { const x = -E.W * 0.2 + i * 70, y = GY - 760 + 30 * Math.sin(i * 0.6) ** 2, c = PCOL[i % 5]; circle(g, x, y, 7, c); glow(g, x, y, 34, c, 0.3 + 0.2 * Math.sin(t * 4 + i)); }
    // banner
    rr(g, E.W * 0.2, GY - 800, 560, 80, 12); g.fillStyle = '#ff4d8d'; g.fill(); g.fillStyle = '#fff'; g.font = '900 46px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('¡FIESTA!', E.W * 0.2 + 280, GY - 758);
    // DJ booth right
    const dx = E.W * 0.82; for (const sx of [dx - 260, dx + 260]) { rr(g, sx - 70, GY - 360, 140, 360, 10); g.fillStyle = '#100818'; g.fill(); const b = frozen * L * Math.pow(Math.abs(Math.sin(tt * 4.2)), 4); circle(g, sx, GY - 120, 46 + b * 6, '#2a2034'); circle(g, sx, GY - 120, 18, '#3a3048'); circle(g, sx, GY - 270, 28, '#2a2034'); }
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, ['#2a1638', '#0e0614']); g.fillRect(-E.W, GY, E.W * 4, E.H * 2);
    if (L > 0) for (let i = 0; i < 6; i++) { const x = E.W * 0.5 + Math.sin(tt * 0.9 + i * 1.7) * E.W * 0.55; FX.pool(g, x, GY + 70, 220, 40, PCOL[i % 5], 0.35 * L); } });
  layer(g, cam, 1, (g) => {
    // sofa left
    const sx = -E.W * 0.05; rr(g, sx, GY - 230, 520, 130, 30); g.fillStyle = '#3a2058'; g.fill(); rr(g, sx - 20, GY - 150, 560, 150, 30); g.fillStyle = '#4a2a68'; g.fill();
    // snack table
    const tx = E.W * 0.3; if (o.table !== false) { g.fillStyle = '#5a3048'; g.fillRect(tx - 160, GY - 140, 320, 16); seg(g, [[tx - 140, GY - 124], [tx - 140, GY]], 10, '#3a1a30'); seg(g, [[tx + 140, GY - 124], [tx + 140, GY]], 10, '#3a1a30'); g.fillStyle = '#ffd890'; g.beginPath(); g.ellipse(tx - 60, GY - 150, 70, 20, 0, Math.PI, 0); g.fill(); for (let i = 0; i < 6; i++) circle(g, tx - 100 + i * 16, GY - 160 - (i % 2) * 8, 9, '#f0b040'); for (let i = 0; i < 3; i++) { g.fillStyle = PCOL[i]; g.fillRect(tx + 40 + i * 34, GY - 190, 22, 50); } }
    // DJ table
    const dx = E.W * 0.82; g.fillStyle = '#1a1024'; g.fillRect(dx - 170, GY - 190, 340, 190); g.fillStyle = '#2a1a38'; g.fillRect(dx - 180, GY - 200, 360, 20); for (const k of [-90, 90]) { circle(g, dx + k, GY - 206, 44, '#0a0610'); circle(g, dx + k, GY - 206, 12, '#ff4d8d'); }
    for (let i = 0; i < 8; i++) { g.fillStyle = alpha(PCOL[i % 5], 0.7 * L); g.fillRect(dx - 150 + i * 38, GY - 120, 24, 10); }
  });
  // beams + disco ball (screen-ish, on top)
  layer(g, cam, 0.8, (g) => {
    const bx = E.W * 0.66, by = 110; seg(g, [[bx, -200], [bx, by - 50]], 3, '#888');
    if (L > 0) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + Math.sin(tt * (0.7 + i * 0.13) + i) * 0.9, c = PCOL[i % 5]; g.fillStyle = linGrad(g, bx, by, bx + Math.cos(a) * 1200, by + Math.sin(a) * 1200, [alpha(c, 0.28 * L), alpha(c, 0)]); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a - 0.08) * 1400, by + Math.sin(a - 0.08) * 1400); g.lineTo(bx + Math.cos(a + 0.08) * 1400, by + Math.sin(a + 0.08) * 1400); g.closePath(); g.fill(); } g.restore(); }
    circle(g, bx, by, 50, '#c8c8e0'); const r = rng(4); for (let i = 0; i < 24; i++) { const a = r() * 6.28, d = r() * 42; g.fillStyle = (Math.floor(tt * 6) + i) % 3 ? '#8a8aa8' : '#ffffff'; g.fillRect(bx + Math.cos(a) * d - 5, by + Math.sin(a) * d - 5, 9, 9); }
    if (L > 0) for (let i = 0; i < 6; i++) { const r2 = rng(i + 9); FX.sparkle(g, bx + (r2() - 0.5) * 1600, by + r2() * 700, 18, '#ffffff', L * (0.5 + 0.5 * Math.sin(tt * 5 + i))); }
  });
  if (o.spot != null) { g.save(); g.globalCompositeOperation = 'lighter'; const sx = o.spot; g.fillStyle = linGrad(g, 0, 0, 0, GY, [alpha('#fff4e0', 0.0), alpha('#fff4e0', 0.28)]); g.beginPath(); g.moveTo(sx - 60, -50); g.lineTo(sx + 60, -50); g.lineTo(sx + 260, GY + 60); g.lineTo(sx - 260, GY + 60); g.closePath(); g.fill(); g.restore(); }
  if (L < 1) { g.save(); g.globalCompositeOperation = 'source-over'; g.fillStyle = alpha('#fff0e0', 0.08 * (1 - L)); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore(); }
  return { GY, djX: E.W * 0.82, tableX: E.W * 0.3, sofaX: E.W * 0.15 };
}

// backyard at night: string lights, the party house glowing behind, a bench
export function yard(g, t, cam = {}, o = {}) {
  const GY = E.H * 0.84;
  layer(g, cam, 0.1, (g) => { g.fillStyle = linGrad(g, 0, 0, 0, E.H, ['#080520', '#1a1040', '#3a2050']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); FX.stars(g, t, { count: 160, area: [-E.W * 0.2, 0, E.W * 1.4, E.H * 0.6], seed: 8 }); FX.moon(g, E.W * 0.2, E.H * 0.14, 28); });
  layer(g, cam, 0.4, (g) => {
    // house back wall with colored windows
    g.fillStyle = '#24163a'; g.fillRect(E.W * 0.45, GY - 560, E.W * 0.8, 560); poly(g, [[E.W * 0.42, GY - 560], [E.W * 0.85, GY - 760], [E.W * 1.3, GY - 560]], '#1a1030');
    for (let i = 0; i < 4; i++) { const c = PCOL[(Math.floor(t * 2.5) + i) % 5], x = E.W * 0.52 + i * 240; rr(g, x, GY - 460, 150, 140, 6); g.fillStyle = c; g.fill(); glow(g, x + 75, GY - 390, 260, c, 0.45); }
    for (let i = 0; i < 8; i++) FX.pine(g, -E.W * 0.1 + i * 120, GY - 10, 0.8 + (i % 3) * 0.2, '#120a20');
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, ['#1a2a28', '#0a1010']); g.fillRect(-E.W, GY, E.W * 4, E.H * 2); });
  layer(g, cam, 1, (g) => {
    const pts = Array.from({ length: 30 }, (_, i) => [-E.W * 0.1 + i * 80, E.H * 0.1 + 60 * Math.sin((i % 10) / 10 * Math.PI)]);
    seg(g, pts, 2, 'rgba(20,10,20,.8)'); pts.forEach(([x, y], i) => { circle(g, x, y + 8, 8, '#ffe0a0'); glow(g, x, y + 8, 50, '#ffd080', 0.45 + 0.1 * Math.sin(t * 3 + i)); });
    // bench
    const bx = E.W * 0.42; g.fillStyle = '#5a3a30'; g.fillRect(bx - 260, GY - 110, 520, 18); g.fillRect(bx - 260, GY - 190, 520, 14); g.fillStyle = '#3a2420'; g.fillRect(bx - 230, GY - 92, 14, 92); g.fillRect(bx + 216, GY - 92, 14, 92);
  });
  return { GY, benchX: E.W * 0.42 };
}

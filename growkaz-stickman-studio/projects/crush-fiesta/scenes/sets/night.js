// night.js — hallway at home, her house outside, her dark house inside, her roof under the stars.
import { E, layer, backdrop, rr, seg, circle, poly, linGrad, radGrad, glow, alpha, shade, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

const GYH = () => E.H * 0.84;

// meteor streaks across a region. n = how many active streams, rate = per second
export function meteors(g, t, o = {}) {
  const { area = [0, 0, E.W, E.H * 0.55], rate = 1.2, seed = 7, a = 1, from = 0 } = o;
  if (a <= 0) return;
  const r = rng(seed), N = 60;
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < N; i++) {
    const t0 = from + i / rate + r() * 0.5, life = 0.7 + r() * 0.5, x0 = area[0] + r() * area[2], y0 = area[1] + r() * area[3] * 0.6, len = 260 + r() * 260, ang = 0.45 + r() * 0.25;
    const k = (t - t0) / life; if (k < 0 || k > 1) continue;
    const hx = x0 + Math.cos(ang) * len * 2 * k, hy = y0 + Math.sin(ang) * len * 2 * k, fade = Math.sin(k * Math.PI) * a;
    const tx = hx - Math.cos(ang) * len, ty = hy - Math.sin(ang) * len;
    g.strokeStyle = linGrad(g, tx, ty, hx, hy, [alpha('#ffffff', 0), alpha('#cfe4ff', 0.5 * fade), alpha('#ffffff', fade)]); g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(tx, ty); g.lineTo(hx, hy); g.stroke(); glow(g, hx, hy, 40, '#e8f0ff', 0.7 * fade);
  }
  g.restore();
}

export const deepSky = (g, t, area = [-E.W, -E.H, E.W * 3, E.H * 3]) => {
  g.fillStyle = linGrad(g, 0, 0, 0, E.H, ['#060418', '#141036', '#2a1a4a', '#4a2a5a']); g.fillRect(...area);
  FX.stars(g, t, { count: 260, area: [-E.W * 0.5, 0, E.W * 2, E.H * 0.75], seed: 11 });
  // milky band
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(E.W * 0.5, E.H * 0.3); g.rotate(-0.35);
  g.fillStyle = radGrad(g, 0, 0, 0, E.W * 0.7, [alpha('#8a7ad8', 0.16), alpha('#5a4aa8', 0.06), alpha('#000', 0)]); g.scale(1, 0.18); g.beginPath(); g.arc(0, 0, E.W * 0.7, 0, 7); g.fill(); g.restore();
  FX.stars(g, t, { count: 90, area: [E.W * 0.1, E.H * 0.1, E.W * 0.8, E.H * 0.35], seed: 21, color: '#e0d8ff' });
};

// your house hallway at night: parents' door, cat, front door at the end
export function hall(g, t, cam = {}, o = {}) {
  const GY = GYH();
  layer(g, cam, 0.8, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, ['#140c20', '#21142e', '#2a1838']); g.fillRect(-E.W, -E.H, E.W * 4, GY + E.H);
    for (let i = -1; i < 6; i++) { rr(g, i * 520 + 120, GY - 640, 150, 110, 6); g.fillStyle = alpha('#5a4070', 0.5); g.fill(); }
    // parents' door
    const px = E.W * 0.42; g.fillStyle = '#3a2440'; g.fillRect(px, GY - 470, 220, 470); g.fillStyle = '#2a1a30'; g.fillRect(px + 14, GY - 456, 192, 456);
    circle(g, px + 180, GY - 240, 9, '#c8a060'); g.fillStyle = alpha('#ffd8a0', o.lamp ? 0.5 : 0.15); g.fillRect(px + 14, GY - 6, 192, 6);
    rr(g, px + 50, GY - 420, 120, 50, 8); g.fillStyle = '#c8a8d8'; g.fill(); g.fillStyle = '#3a2440'; g.font = '800 22px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PAPÁS', px + 110, GY - 394);
    // front door far right
    const fx = E.W * 1.25; g.fillStyle = '#4a2c3a'; g.fillRect(fx, GY - 500, 240, 500); g.fillStyle = '#5a3646'; g.fillRect(fx + 16, GY - 484, 208, 484); circle(g, fx + 200, GY - 250, 10, '#e0c070');
    glow(g, fx + 120, GY - 520, 200, '#8fa8ff', 0.12);
    // night light
    circle(g, E.W * 0.1, GY - 200, 14, '#ffe8a0'); glow(g, E.W * 0.1, GY - 200, 160, '#ffd890', 0.35);
  });
  layer(g, cam, 0.95, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, ['#2a1830', '#100812']); g.fillRect(-E.W, GY, E.W * 4, E.H * 2); FX.floorLines(g, GY, GY + 400, 'rgba(0,0,0,.3)', 0.08); g.fillStyle = alpha('#6a3a5a', 0.5); g.fillRect(-E.W, GY + 40, E.W * 4, 60); });
  return { GY, parentsX: E.W * 0.42 + 110, doorX: E.W * 1.25 + 120 };
}

// a little two-storey house at night. lit: which window glows. o.door 0..1 open
export function house(g, t, cam = {}, o = {}) {
  const GY = E.H * 0.82, hx = E.W * 0.5, w = 760, h = 520;
  layer(g, cam, 0.1, (g) => { deepSky(g, t); FX.moon(g, E.W * 0.85, E.H * 0.14, 30); if (o.meteors) meteors(g, t, { rate: 0.8 }); });
  layer(g, cam, 0.4, (g) => { FX.hills(g, { y: GY - 60, h: 120, color: '#1a1030', seed: 3 }); for (let i = -2; i < 8; i++) FX.pine(g, i * 300 + 80, GY - 20, 0.9 + (i % 3) * 0.2, '#160c22'); });
  layer(g, cam, 1, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, E.H * 1.2, ['#24162e', '#0c0610']); g.fillRect(-E.W, GY, E.W * 4, E.H);
    // house body
    g.fillStyle = '#3a2848'; g.fillRect(hx - w / 2, GY - h, w, h);
    poly(g, [[hx - w / 2 - 60, GY - h], [hx, GY - h - 260], [hx + w / 2 + 60, GY - h]], '#2a1a34');
    for (let i = 0; i < 9; i++) seg(g, [[hx - w / 2 - 50 + i * 4, GY - h - 4 - i * 28], [hx + w / 2 + 50 - i * 4, GY - h - 4 - i * 28]], 2, alpha('#000', 0.25));
    const PC = ['#ff4d8d', '#4ad0ff', '#b06aff', '#ffd040']; let wi = 0; const win = (x, y, lit) => { const pc = o.party ? PC[(Math.floor(t * 2.5) + wi++) % 4] : null; if (o.party) lit = true; rr(g, x, y, 150, 130, 6); g.fillStyle = pc || (lit ? '#ffd890' : '#1a1024'); g.fill(); if (lit) glow(g, x + 75, y + 65, o.party ? 300 : 220, pc || '#ffc870', 0.5); g.fillStyle = '#2a1a34'; g.fillRect(x + 72, y, 6, 130); g.fillRect(x, y + 62, 150, 6); };
    win(hx - 300, GY - h + 70, o.lit === 'up1'); win(hx + 150, GY - h + 70, o.lit === 'up2' || o.lit === 'both'); win(hx - 300, GY - 260, o.lit === 'down' || o.lit === 'both'); win(hx + 150, GY - 260, false);
    // door + porch
    FX.door(g, { x: hx - 60, y: GY, w: 120, h: 250, color: '#5a3046', open: o.door || 0, light: '#ffe0a8' });
    g.fillStyle = '#2a1a2a'; g.fillRect(hx - 120, GY - 10, 240, 16); circle(g, hx + 80, GY - 300, 10, '#ffd890'); glow(g, hx + 80, GY - 300, 120, '#ffd890', o.porch ? 0.6 : 0.15);
    // fence + bush
    for (let i = -14; i < 18; i++) { const x = i * 70; if (Math.abs(x - hx) < 140) continue; seg(g, [[x, GY + 40], [x, GY - 50]], 10, '#4a3450'); } seg(g, [[-E.W, GY - 20], [hx - 140, GY - 20]], 6, '#4a3450'); seg(g, [[hx + 140, GY - 20], [E.W * 3, GY - 20]], 6, '#4a3450');
    for (const bx of [hx - 480, hx + 470]) for (let k = 0; k < 5; k++) circle(g, bx + (k - 2) * 45, GY - 40 - (k % 2) * 30, 60, k % 2 ? '#1e3a2e' : '#24442f');
  });
  return { GY, doorX: hx, roofY: GY - h };
}

// her house inside, dark, furniture silhouettes; flashlight drawn by the template
export function darkHouse(g, t, cam = {}, o = {}) {
  const GY = GYH();
  layer(g, cam, 0.8, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, ['#0a0612', '#120a1c', '#1a0f24']); g.fillRect(-E.W, -E.H, E.W * 5, GY + E.H);
    // frames on wall, window with moonlight
    for (let i = 0; i < 6; i++) { rr(g, i * 380 + 60, GY - 620, 140, 110, 4); g.fillStyle = '#20142a'; g.fill(); }
    FX.windowFrame(g, { x: E.W * 0.9, y: GY - 650, w: 260, h: 300, cols: 2, frame: '#0a0610', bar: 10 }, (g, x, y, w, h) => { g.fillStyle = '#1a1840'; g.fillRect(x, y, w, h); FX.stars(g, t, { area: [x, y, w, h], count: 30, seed: 2 }); });
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(140,150,255,.06)'; g.beginPath(); g.moveTo(E.W * 0.9, GY - 650); g.lineTo(E.W * 0.9 + 260, GY - 650); g.lineTo(E.W * 1.05, GY); g.lineTo(E.W * 0.7, GY); g.closePath(); g.fill(); g.restore();
    // stairs at far right
    for (let i = 0; i < 9; i++) { g.fillStyle = '#1e1228'; g.fillRect(E.W * 1.55 + i * 60, GY - (i + 1) * 55, 300, 55); }
  });
  layer(g, cam, 0.95, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, ['#1a1020', '#06030a']); g.fillRect(-E.W, GY, E.W * 5, E.H * 2); });
  layer(g, cam, 1, (g) => {
    // sofa
    const sx = E.W * 0.2; rr(g, sx, GY - 210, 460, 130, 30); g.fillStyle = '#2a1a36'; g.fill(); rr(g, sx - 20, GY - 140, 500, 140, 30); g.fillStyle = '#301e3c'; g.fill();
    // lamp, plant
    seg(g, [[sx + 560, GY], [sx + 560, GY - 330]], 6, '#1a1020'); poly(g, [[sx + 510, GY - 330], [sx + 610, GY - 330], [sx + 590, GY - 400], [sx + 530, GY - 400]], '#2a1c34');
    // kitchen counter
    FX.counter(g, { x: E.W * 0.95, y: GY, w: 560, h: 170, color: '#1e1428', top: '#2a1c34', doors: 5 });
    rr(g, E.W * 1.25, GY - 430, 160, 430, 10); g.fillStyle = '#241830'; g.fill();
  });
  return { GY };
}

// her roof: tiles slope, window she climbs out of, sky with optional meteor shower, town far below
export function roof(g, t, cam = {}, o = {}) {
  const RY = E.H * 0.78;
  layer(g, cam, 0.05, (g) => { deepSky(g, t); FX.moon(g, E.W * 0.12, E.H * 0.12, 26); });
  layer(g, cam, 0.12, (g) => meteors(g, t, { rate: o.rate ?? 1.0, a: o.meteors ?? 0, seed: 7, area: [-E.W * 0.2, -E.H * 0.1, E.W * 1.4, E.H * 0.6] }));
  layer(g, cam, 0.35, (g) => { FX.skyline(g, { x: -E.W, y: RY + 40, w: E.W * 4, minH: 30, maxH: 160, color: '#140a20', windowColor: 'rgba(255,210,150,.55)', lit: 0.2, seed: 6 }); for (let i = -4; i < 14; i++) FX.pine(g, i * 220, RY + 60, 0.7, '#0e0818'); });
  layer(g, cam, 1, (g) => {
    // roof plane
    poly(g, [[-E.W, RY + 30], [E.W * 3, RY - 30], [E.W * 3, E.H * 2], [-E.W, E.H * 2]], '#3a2236');
    for (let i = 0; i < 9; i++) { const y = RY + 20 + i * 44; seg(g, [[-E.W, y + 10], [E.W * 3, y - 50]], 3, alpha('#000', 0.35)); }
    for (let x = -E.W; x < E.W * 3; x += 90) seg(g, [[x, RY + 30 - (x + E.W) * 60 / (E.W * 4)], [x - 30, E.H * 2]], 2, alpha('#000', 0.18));
    seg(g, [[-E.W, RY + 28], [E.W * 3, RY - 32]], 10, '#5a3450');
    // dormer window (lit when o.light)
    const wx = E.W * 0.85, wy = RY + 10;
    poly(g, [[wx - 150, wy], [wx, wy - 150], [wx + 150, wy]], '#2a1828'); g.fillStyle = '#3a2440'; g.fillRect(wx - 120, wy, 240, 220);
    rr(g, wx - 80, wy + 30, 160, 150, 6); g.fillStyle = o.light ? '#ffd890' : '#120a1c'; g.fill(); if (o.light) glow(g, wx, wy + 100, 380 * o.light, '#ffc870', 0.6 * o.light);
    g.fillStyle = '#2a1828'; g.fillRect(wx - 4, wy + 30, 8, 150);
  });
  return { RY, winX: E.W * 0.85, winY: RY + 30 };
}

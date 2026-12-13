// rooms.js — your bedroom at night, her bedroom (seen through the app), a night street.
import { E, mood, layer, backdrop, rr, seg, circle, linGrad, glow, alpha, shade, mix, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const ROOM_GY = () => E.H * 0.84;
const nightSky = (t) => (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#120824', '#3a1a48', '#7a3a6a']); g.fillRect(x, y, w, h); FX.stars(g, t, { area: [x, y, w, h * 0.7], count: 40, seed: 3 }); FX.moon(g, x + w * 0.7, y + h * 0.3, 26); FX.skyline(g, { x, y: y + h, w, minH: 30, maxH: h * 0.35, color: '#1a0c22', windowColor: 'rgba(255,210,160,.6)', lit: 0.2, seed: 4 }); };
const daySky = (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#ffb8c8', '#ffd8c8', '#fff0dc']); g.fillRect(x, y, w, h); FX.clouds(g, { y: y + 20, h: h * 0.4, color: '#ffffff', a: 0.4, count: 4 }); FX.skyline(g, { x, y: y + h, w, minH: 30, maxH: h * 0.3, color: '#d48aa0', windowColor: 'rgba(255,255,255,.3)', lit: 0.1, seed: 5 }); };

// your room: dark, blue screen light. returns {GY}
export function myRoom(g, t, cam = {}, o = {}) {
  const GY = ROOM_GY(), M = mood('night'), day = o.tod === 'day';
  layer(g, cam, 0.7, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, day ? ['#c890b8', '#b07aa8', '#9a6a98'] : ['#1c0f26', '#2a1636', '#341a3e']); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    FX.windowFrame(g, { x: E.W * 0.62, y: GY - 640, w: 360, h: 300, cols: 2, rows: 2, frame: day ? '#f0e0ee' : '#120a18', bar: 10 }, day ? daySky : nightSky(t));
    if (day) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,230,200,.12)'; g.beginPath(); g.moveTo(E.W * 0.62, GY - 640); g.lineTo(E.W * 0.62 + 360, GY - 640); g.lineTo(E.W * 0.5 + 200, GY); g.lineTo(E.W * 0.3, GY); g.closePath(); g.fill(); g.restore(); }
    glow(g, E.W * 0.62 + 180, GY - 490, 420, '#b090ff', 0.12);
    g.fillStyle = alpha('#ffb0d4', 0.12); g.fillRect(E.W * 0.15, GY - 620, 150, 200); g.fillStyle = alpha('#8fd0ff', 0.1); g.fillRect(E.W * 0.15 + 170, GY - 580, 110, 150);
    FX.clock(g, E.W * 0.44, GY - 560, 44, 3 * 3600 + 7 * 60, { face: '#cbbbd8', ink: '#1a0c22' });
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, day ? ['#7a4a6a', '#4a2a40'] : ['#2a1430', '#120814']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); FX.floorLines(g, GY, GY + 400, 'rgba(0,0,0,.25)', 0.08); });
  layer(g, cam, 1, (g) => { FX.bed(g, { x: E.W * 0.3, y: GY, w: 640, color: '#7a64b8', frame: '#3a2a58', pillow: '#e0d4f4' }); glow(g, E.W * 0.3 + 320, GY - 90, 420, '#8fa8ff', 0.12); });
  return { GY, M };
}

// her room. tod: 'day'|'night'. returns {GY, deskX, bedX, mirrorX}
export function herRoom(g, t, cam = {}, o = {}) {
  const GY = ROOM_GY(), day = o.tod === 'day';
  layer(g, cam, 0.7, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, day ? ['#f2c4d4', '#e8a8c0', '#d890b0'] : ['#3a1a38', '#55264a', '#6a3050']); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    FX.windowFrame(g, { x: E.W * 0.08, y: GY - 650, w: 340, h: 300, cols: 2, rows: 1, frame: day ? '#fff2f6' : '#2a1224', bar: 10 }, day ? daySky : nightSky(t));
    // fairy lights
    for (let i = 0; i < 22; i++) { const x = E.W * 0.3 + i * 52, y = GY - 700 + 26 * Math.sin(i * 0.5) ** 2; circle(g, x, y, 6, day ? '#fff6d8' : '#ffd8a0'); if (!day) glow(g, x, y, 40, '#ffc890', 0.35 + 0.15 * Math.sin(t * 3 + i)); }
    seg(g, Array.from({ length: 22 }, (_, i) => [E.W * 0.3 + i * 52, GY - 700 + 26 * Math.sin(i * 0.5) ** 2]), 2, 'rgba(40,20,30,.6)');
    // posters
    rr(g, E.W * 0.42, GY - 610, 150, 210, 6); g.fillStyle = '#ff9ac8'; g.fill(); circle(g, E.W * 0.42 + 75, GY - 520, 40, '#fff0f6');
    rr(g, E.W * 0.52, GY - 580, 120, 160, 6); g.fillStyle = '#9ad0ff'; g.fill();
    // mirror
    rr(g, E.W * 0.82, GY - 520, 170, 420, 80); g.fillStyle = '#d8c8e0'; g.fill(); rr(g, E.W * 0.82 + 12, GY - 508, 146, 396, 70); g.fillStyle = day ? '#f8eef6' : '#8a6a98'; g.fill();
    g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(E.W * 0.82 + 40, GY - 470, 14, 200);
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 300, day ? ['#c88aa0', '#8a5068'] : ['#3a1a32', '#1a0a16']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); circle(g, E.W * 0.5, GY + 90, 0, '#000'); g.fillStyle = alpha('#ffb0d4', 0.25); g.beginPath(); g.ellipse(E.W * 0.45, GY + 60, 360, 50, 0, 0, 7); g.fill(); });
  layer(g, cam, 1, (g) => {
    FX.bed(g, { x: -40, y: GY, w: 520, color: '#ff8ab8', frame: '#4a2038', pillow: '#fff0f6' });
    // desk + lamp
    const dx = E.W * 0.62; g.fillStyle = '#4a2a3a'; g.fillRect(dx, GY - 160, 330, 18); g.fillRect(dx + 10, GY - 150, 14, 150); g.fillRect(dx + 300, GY - 150, 14, 150);
    seg(g, [[dx + 270, GY - 160], [dx + 260, GY - 250], [dx + 230, GY - 270]], 6, '#2a1424'); circle(g, dx + 226, GY - 268, 14, '#ffe8c0'); glow(g, dx + 220, GY - 240, 200, '#ffd8a0', day ? 0.15 : 0.45);
  });
  return { GY, deskX: E.W * 0.62, mirrorX: E.W * 0.82 };
}

export function street(g, t, cam = {}, o = {}) {
  if (o.tod) return dayStreet(g, t, cam, o);
  const GY = E.H * 0.8, M = mood('night');
  layer(g, cam, 0.15, (g) => { backdrop(g, M.sky); FX.stars(g, t, { count: 80 }); FX.moon(g, E.W * 0.8, E.H * 0.18, 34); });
  layer(g, cam, 0.35, (g) => FX.skyline(g, { x: -E.W, y: GY - 120, w: E.W * 4, minH: 120, maxH: 420, color: '#2a1236', windowColor: 'rgba(255,200,160,.55)', lit: 0.25, seed: 9 }));
  layer(g, cam, 0.7, (g) => { for (let i = -2; i < 8; i++) FX.facade(g, { x: i * 420, y: GY, w: 380, h: 300 + (i % 3) * 60, color: '#3a1a40', win: '#ffcfa0', dark: '#20101e', seed: i + 20, lit: 0.5 }); });
  layer(g, cam, 1, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, E.H * 1.2, ['#3a1e3a', '#160a14']); g.fillRect(-E.W, GY, E.W * 6, E.H); for (let i = -2; i < 12; i++) { FX.lampPost(g, i * 520, GY, 360, { color: '#1a0c18', light: '#ffc8a0' }); FX.pool(g, i * 520 + 60, GY + 20, 180, 30, '#ffc8a0', 0.3); } });
  return { GY };
}

const DAY = { day: { sky: ['#8ac8f0', '#c8e4f4', '#ffe8e0'], bld: '#d890a8', far: '#e8b8c8', ground: ['#b88aa0', '#7a5068'], win: '#fff4e0', dark: '#a06a88' },
  sunset: { sky: ['#5a2a6a', '#e07a8a', '#ffc89a'], bld: '#8a4a70', far: '#b06a88', ground: ['#7a4060', '#3a1a30'], win: '#ffd8a0', dark: '#5a2a48' } };
export function dayStreet(g, t, cam = {}, o = {}) {
  const GY = E.H * 0.8, C = DAY[o.tod] || DAY.day;
  layer(g, cam, 0.1, (g) => { backdrop(g, C.sky); FX.sun(g, E.W * 0.78, E.H * (o.tod === 'sunset' ? 0.42 : 0.16), 50, '#fff8e8', o.tod === 'sunset' ? '#ffb070' : '#fff0c0', 4); FX.clouds(g, { y: E.H * 0.1, h: 200, color: '#ffffff', a: 0.3, count: 7 }); });
  layer(g, cam, 0.35, (g) => FX.skyline(g, { x: -E.W, y: GY - 140, w: E.W * 6, minH: 120, maxH: 380, color: C.far, windowColor: 'rgba(255,255,255,.35)', lit: 0.2, seed: 9 }));
  layer(g, cam, 0.7, (g) => { for (let i = -2; i < 10; i++) FX.facade(g, { x: i * 420, y: GY, w: 380, h: 300 + (i % 3) * 60, color: C.bld, win: C.win, dark: C.dark, seed: i + 20, lit: 0.6 }); for (let i = -2; i < 10; i++) FX.tree(g, i * 420 + 400, GY, 1.3, shade(C.bld, -0.35)); });
  layer(g, cam, 1, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, E.H * 1.2, C.ground); g.fillRect(-E.W, GY, E.W * 8, E.H);
    for (let i = -2; i < 14; i++) seg(g, [[i * 520 + 260, GY], [i * 520 + 260, GY - 380]], 12, '#3a2a40'), circle(g, i * 520 + 260, GY - 390, 16, '#3a2a40');
    if (o.shop) { const x = o.shopX ?? E.W * 2.3; g.fillStyle = '#fff0f6'; g.fillRect(x, GY - 420, 520, 420); for (let k = 0; k < 9; k++) { g.fillStyle = k % 2 ? '#ff8ab8' : '#fff'; g.fillRect(x - 20 + k * 62, GY - 470, 62, 60); } rr(g, x + 110, GY - 560, 300, 80, 16); g.fillStyle = '#ff4d8d'; g.fill(); g.fillStyle = '#fff'; g.font = '900 44px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HELADOS', x + 260, GY - 520);
      circle(g, x + 260, GY - 300, 60, '#ffd0e0'); circle(g, x + 260, GY - 360, 50, '#c8f0e0'); g.fillStyle = '#e0a060'; g.beginPath(); g.moveTo(x + 200, GY - 290); g.lineTo(x + 320, GY - 290); g.lineTo(x + 260, GY - 120); g.closePath(); g.fill(); }
  });
  return { GY };
}

// Escenarios en coordenadas de mundo 1920 x 1080 (se dibuja de más por los lados para los zooms).
const rnd = s => { const v = Math.sin(s * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
function gv(y0, y1, st) { const g = x.createLinearGradient(0, y0, 0, y1); st.forEach(([k, c]) => g.addColorStop(k, c)); return g; }
function gh(x0, x1, st) { const g = x.createLinearGradient(x0, 0, x1, 0); st.forEach(([k, c]) => g.addColorStop(k, c)); return g; }
function rr(px, py, w, h, r) { x.beginPath(); x.roundRect(px, py, w, h, r); }
function halo(px, py, r, col, a) { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(px - r, py - r, 2 * r, 2 * r); }
function estrellas(t, n, y1, sem = 1) { for (let i = 0; i < n; i++) { x.globalAlpha = .4 + .4 * Math.sin(t * 1.5 + i); x.fillStyle = '#fff6e0'; x.beginPath(); x.arc(-300 + rnd(i * sem) * 2500, -300 + rnd(i * sem + 50) * (y1 + 300), 1 + rnd(i + 7) * 2, 0, 7); x.fill(); } x.globalAlpha = 1; }
function cortina(cx, top, bot, dir, c1 = '#a3284f', c2 = '#6e1638') {
  const g = x.createLinearGradient(cx - 170, 0, cx + 170, 0); for (let k = 0; k <= 8; k++) g.addColorStop(k / 8, k % 2 ? c1 : c2);
  x.fillStyle = g; x.beginPath(); x.moveTo(cx - 170, top); x.lineTo(cx + 170, top); x.quadraticCurveTo(cx + 150 * dir, (top + bot) / 2, cx + 120 * dir, bot); x.lineTo(cx - 170 * dir, bot); x.closePath(); x.fill();
  x.fillStyle = '#d9a35a'; x.fillRect(cx - 50 * dir - 40, (top + bot) * .55, 80, 22);
}
function alfombraRedonda(cx, cy, r, c = '#8e2438') {
  x.save(); x.translate(cx, cy); x.scale(1, .22);
  x.fillStyle = c; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill();
  x.strokeStyle = '#c45a4a'; x.lineWidth = 18; x.beginPath(); x.arc(0, 0, r * .9, 0, 7); x.stroke();
  x.strokeStyle = '#e0a060'; x.lineWidth = 9; x.setLineDash([26, 24]); x.beginPath(); x.arc(0, 0, r * .78, 0, 7); x.stroke(); x.setLineDash([]);
  x.restore();
}
function planta(px, py, t, s = 1) {
  x.save(); x.translate(px, py); x.scale(s, s);
  x.fillStyle = gv(-100, 0, [[0, '#c9894a'], [1, '#8a5428']]); x.beginPath(); x.moveTo(-70, -110); x.lineTo(70, -110); x.lineTo(55, 0); x.lineTo(-55, 0); x.fill();
  for (let i = 0; i < 9; i++) {
    const a = (i - 4) * .3 + Math.sin(t * 1.1 + i) * .03, L = 260 + rnd(i) * 140;
    x.fillStyle = i % 2 ? '#1d4a3a' : '#2a6650'; x.save(); x.translate(0, -105); x.rotate(a);
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(60, -L / 2, 0, -L); x.quadraticCurveTo(-60, -L / 2, 0, 0); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.08)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -L * .9); x.stroke(); x.restore();
  }
  x.restore();
}
function vela(px, py, t, s = 1) {
  x.save(); x.translate(px, py); x.scale(s, s);
  halo(0, -90, 260, '255,190,110', .35 + .05 * Math.sin(t * 13));
  x.fillStyle = '#f1e6cf'; x.fillRect(-14, -70, 28, 70); x.fillStyle = '#c48a3a'; x.beginPath(); x.ellipse(0, 0, 40, 10, 0, 0, 7); x.fill();
  const f = 1 + .12 * Math.sin(t * 17) + .06 * Math.sin(t * 29);
  x.fillStyle = '#ffd27a'; x.beginPath(); x.ellipse(0, -88, 9, 20 * f, 0, 0, 7); x.fill(); x.fillStyle = '#fff6d8'; x.beginPath(); x.ellipse(0, -84, 4, 9 * f, 0, 0, 7); x.fill();
  x.restore();
}
function antorcha(px, py, t) {
  x.save(); x.translate(px, py);
  halo(0, -40, 420, '255,150,60', .32 + .06 * Math.sin(t * 11));
  x.fillStyle = '#4a3020'; x.fillRect(-10, 0, 20, 110); x.fillStyle = '#6a6a72'; x.fillRect(-26, 0, 52, 16);
  for (let i = 0; i < 3; i++) { const f = 1 + .2 * Math.sin(t * (13 + i * 5) + i); x.fillStyle = ['#ff7a2a', '#ffb347', '#fff0b0'][i]; x.beginPath(); x.ellipse(0, -20 + i * 6, 26 - i * 8, (60 - i * 16) * f, 0, 0, 7); x.fill(); }
  x.restore();
}

const ESCENA = {};
// ---------------- aposento al atardecer (como el ejemplo) ----------------
ESCENA.aposento = (t, v) => {
  const noche = v === 'noche';
  x.fillStyle = gv(0, 1080, noche ? [[0, '#1e0f22'], [1, '#2a1020']] : [[0, '#3b1424'], [.5, '#5a1d2c'], [1, '#3a1220']]); x.fillRect(-600, -400, 3100, 1900);
  const vx = 520, vy = 90, vw = 880, vh = 640;
  x.save(); rr(vx, vy, vw, vh, 6); x.clip();
  x.fillStyle = gv(vy, vy + vh, noche ? [[0, '#141a3a'], [1, '#3a2a5a']] : [[0, '#f0a771'], [.4, '#f6c189'], [.7, '#e89a7a'], [1, '#b46a7a']]); x.fillRect(vx, vy, vw, vh);
  if (noche) { estrellas(t, 60, 700, 3); x.fillStyle = '#fff4d6'; x.beginPath(); x.arc(1200, 250, 45, 0, 7); x.fill(); halo(1200, 250, 200, '255,240,200', .25); }
  else { halo(1160, 470, 300, '255,235,190', .8); x.fillStyle = '#fff1d6'; x.beginPath(); x.arc(1160, 470, 55, 0, 7); x.fill(); }
  x.fillStyle = noche ? '#2d2550' : '#a0607a'; x.beginPath(); x.moveTo(vx, 600); for (let i = 0; i <= 20; i++) x.lineTo(vx + i * vw / 20, 560 - Math.sin(i * .9) * 40 - Math.sin(i * 2.3) * 20); x.lineTo(vx + vw, vy + vh); x.lineTo(vx, vy + vh); x.fill();
  // castillo lejano y ciudad
  x.fillStyle = noche ? '#221c40' : '#6a3a5e';
  for (let i = 0; i < 24; i++) { const bw = 26 + rnd(i) * 34, bh = 50 + rnd(i + 9) * 110, bx = vx + i * 38 - 10, by = vy + vh - bh; x.fillRect(bx, by, bw, bh); x.fillStyle = '#ffcf7a'; for (let yy = by + 10; yy < vy + vh - 8; yy += 18) for (let xx = bx + 5; xx < bx + bw - 6; xx += 11) if (rnd(xx * 3 + yy) > .64) x.fillRect(xx, yy, 5, 7); x.fillStyle = noche ? '#221c40' : '#6a3a5e'; }
  x.restore();
  x.strokeStyle = '#d9a35a'; x.lineWidth = 14; x.strokeRect(vx, vy, vw, vh); x.lineWidth = 9;
  x.beginPath(); x.moveTo(vx + vw / 2, vy); x.lineTo(vx + vw / 2, vy + vh); x.moveTo(vx, vy + vh * .42); x.lineTo(vx + vw, vy + vh * .42); x.stroke();
  x.fillStyle = '#c48c45'; x.fillRect(vx - 30, vy + vh, vw + 60, 22);
  cortina(420, 40, 900, 1); cortina(1500, 40, 900, -1);
  x.fillStyle = '#d9a35a'; x.fillRect(180, 30, 1560, 16);
  // reloj
  x.save(); x.translate(300, 200); x.fillStyle = '#f3eadb'; x.strokeStyle = '#3a2a22'; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, 62, 0, 7); x.fill(); x.stroke();
  x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(-20, -24); const sg = -Math.PI / 2 + t * .7; x.moveTo(0, 0); x.lineTo(Math.cos(sg) * 44, Math.sin(sg) * 44); x.stroke(); x.restore();
  // estantería
  x.fillStyle = '#4a2418'; x.fillRect(1660, 120, 260, 800);
  for (let s = 0; s < 5; s++) { const sy = 140 + s * 155; x.fillStyle = '#2c140d'; x.fillRect(1675, sy, 230, 140); let bx = 1680; const cols = ['#c9523f', '#e0b458', '#5b8fa8', '#8a4a7a', '#d9d1b8', '#4e7a52']; for (let b = 0; bx < 1890; b++) { const bw = 16 + rnd(s * 9 + b) * 16, bh = 90 + rnd(s + b * 3) * 45; x.fillStyle = cols[(s + b) % 6]; x.fillRect(bx, sy + 140 - bh, bw, bh); bx += bw + 3; } x.fillStyle = '#6a3522'; x.fillRect(1660, sy + 140, 260, 12); }
  // lámpara
  x.fillStyle = '#2a1a1a'; x.fillRect(150, 420, 9, 520); x.fillRect(110, 935, 90, 12);
  x.fillStyle = gv(300, 440, [[0, '#f8e3b8'], [1, '#e8c088']]); x.beginPath(); x.moveTo(110, 310); x.lineTo(200, 310); x.lineTo(240, 440); x.lineTo(70, 440); x.fill();
  halo(155, 470, 300, '255,215,150', noche ? .4 : .25);
  // piso, alfombra, sofá
  x.fillStyle = gv(900, 1500, [[0, '#4a1a22'], [1, '#2a0d14']]); x.fillRect(-600, 900, 3100, 700);
  alfombraRedonda(960, 1010, 760);
  x.fillStyle = '#1f2c55'; rr(560, 700, 800, 190, 46); x.fill(); x.fillStyle = '#2a3a6e'; rr(590, 800, 740, 110, 28); x.fill();
  x.fillStyle = '#1a2448'; rr(520, 750, 100, 190, 36); x.fill(); rr(1300, 750, 100, 190, 36); x.fill();
  x.fillStyle = '#e3b04b'; x.save(); x.translate(660, 760); x.rotate(-.18); rr(-70, -60, 150, 120, 26); x.fill(); x.restore();
  if (!noche) halo(1160, 480, 900, '255,180,120', .18);
};
// ---------------- castillo exterior ----------------
ESCENA.castillo = (t, v) => {
  const noche = v !== 'dia';
  x.fillStyle = gv(-300, 1080, noche ? [[0, '#0e1030'], [.6, '#2a2456'], [1, '#5a3a66']] : [[0, '#7ab8e0'], [1, '#f6d6a8']]); x.fillRect(-600, -400, 3100, 1900);
  if (noche) { estrellas(t, 120, 600); x.fillStyle = '#fff4d6'; x.beginPath(); x.arc(1500, 200, 70, 0, 7); x.fill(); halo(1500, 200, 320, '255,240,200', .3); }
  // colinas
  x.fillStyle = noche ? '#1d1a3c' : '#6a9a6a'; x.beginPath(); x.moveTo(-600, 760); for (let i = 0; i <= 30; i++) x.lineTo(-600 + i * 110, 700 - Math.sin(i * .5) * 80); x.lineTo(2500, 1500); x.lineTo(-600, 1500); x.fill();
  // castillo
  x.save(); x.translate(960, 640);
  const piedra = noche ? '#2e2a4e' : '#c9c1d6', sombra = noche ? '#221e3c' : '#a79fb8';
  x.fillStyle = piedra; x.fillRect(-300, -230, 600, 260);
  for (const [tx, th, tw] of [[-330, 420, 110], [220, 420, 110], [-60, 560, 130]]) {
    x.fillStyle = piedra; x.fillRect(tx, -th, tw, th + 30); x.fillStyle = sombra; x.fillRect(tx + tw * .65, -th, tw * .35, th + 30);
    x.fillStyle = noche ? '#6a2a4a' : '#b8465a'; x.beginPath(); x.moveTo(tx - 15, -th); x.lineTo(tx + tw / 2, -th - 150); x.lineTo(tx + tw + 15, -th); x.fill();
    x.strokeStyle = '#6a5a3a'; x.lineWidth = 4; x.beginPath(); x.moveTo(tx + tw / 2, -th - 150); x.lineTo(tx + tw / 2, -th - 210); x.stroke();
    x.fillStyle = '#e2b450'; x.beginPath(); x.moveTo(tx + tw / 2, -th - 210); x.lineTo(tx + tw / 2 + 50 + Math.sin(t * 3) * 6, -th - 195); x.lineTo(tx + tw / 2, -th - 180); x.fill();
    for (let k = 0; k < 3; k++) { x.fillStyle = noche ? '#ffcf6a' : '#3a3050'; rr(tx + tw / 2 - 12, -th + 60 + k * 110, 24, 44, [12, 12, 0, 0]); x.fill(); if (noche) halo(tx + tw / 2, -th + 82 + k * 110, 50, '255,200,100', .4); }
  }
  for (let k = -300; k < 300; k += 50) { x.fillStyle = piedra; x.fillRect(k, -265, 30, 40); }
  x.fillStyle = noche ? '#120f22' : '#5a4a3a'; rr(-60, -120, 120, 150, [60, 60, 0, 0]); x.fill();
  x.restore();
  // pueblo abajo
  for (let i = 0; i < 30; i++) { const hx = -500 + i * 100 + rnd(i) * 40, hh = 60 + rnd(i + 3) * 60, hy = 940; x.fillStyle = noche ? '#17142e' : '#8a6a5a'; x.fillRect(hx, hy - hh, 80, hh + 200); x.fillStyle = noche ? '#3a1f3a' : '#b8564a'; x.beginPath(); x.moveTo(hx - 10, hy - hh); x.lineTo(hx + 40, hy - hh - 45); x.lineTo(hx + 90, hy - hh); x.fill(); if (noche && rnd(i + 11) > .3) { x.fillStyle = '#ffcf6a'; x.fillRect(hx + 28, hy - hh + 20, 18, 22); } }
  x.fillStyle = noche ? '#0f0d20' : '#6a5a4a'; x.fillRect(-600, 1040, 3100, 500);
  if (noche) for (let i = 0; i < 25; i++) { const fx = rnd(i + 70) * 1920, fy = 300 + rnd(i + 90) * 600; x.globalAlpha = .3 + .3 * Math.sin(t * 2 + i); halo(fx + Math.sin(t * .5 + i) * 30, fy, 12, '255,230,150', .8); } x.globalAlpha = 1;
};
// ---------------- cuarto 402 de la pensión ----------------
ESCENA.cuarto = (t, v) => {
  const noche = v !== 'dia';
  x.fillStyle = gh(-600, 2500, [[0, '#3a2a22'], [.5, '#5a4232'], [1, '#33241c']]); x.fillRect(-600, -400, 3100, 1900);
  x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 4; for (let k = -600; k < 2500; k += 90) { x.beginPath(); x.moveTo(k, -400); x.lineTo(k, 930); x.stroke(); }
  // ventanita
  x.save(); rr(300, 180, 330, 280, 10); x.clip(); x.fillStyle = gv(180, 460, noche ? [[0, '#121838'], [1, '#2a2a58']] : [[0, '#9fd0f0'], [1, '#f0e0c0']]); x.fillRect(300, 180, 330, 280);
  if (noche) { estrellas(t, 15, 460, 9); x.fillStyle = '#fff4d6'; x.beginPath(); x.arc(540, 260, 34, 0, 7); x.fill(); } x.restore();
  x.strokeStyle = '#2a1a12'; x.lineWidth = 14; x.strokeRect(300, 180, 330, 280); x.lineWidth = 8; x.beginPath(); x.moveTo(465, 180); x.lineTo(465, 460); x.moveTo(300, 320); x.lineTo(630, 320); x.stroke();
  if (noche) halo(465, 320, 380, '150,170,255', .12);
  // puerta 402
  x.fillStyle = '#4a2c1a'; rr(1380, 180, 300, 720, [12, 12, 0, 0]); x.fill(); x.strokeStyle = '#2a1a10'; x.lineWidth = 8; x.strokeRect(1410, 220, 240, 280); x.strokeRect(1410, 540, 240, 320);
  x.fillStyle = '#d4a548'; x.beginPath(); x.arc(1430, 560, 14, 0, 7); x.fill(); rr(1475, 120, 110, 50, 8); x.fill(); x.fillStyle = '#2a1a10'; x.font = '800 36px P'; x.textAlign = 'center'; x.fillText('402', 1530, 158);
  if (v === 'golpes') { const k = (t * 2) % 1; if (k < .3) { x.save(); x.globalAlpha = 1 - k / .3; x.strokeStyle = '#fff'; x.lineWidth = 5; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(1530, 520, 60 + i * 30 + k * 100, -1, 1); x.stroke(); } x.restore(); } }
  // cama con colcha remendada
  x.fillStyle = '#3a2416'; x.fillRect(700, 620, 40, 300); x.fillRect(1240, 700, 30, 220);
  x.fillStyle = '#e9e1d0'; rr(750, 660, 160, 70, 26); x.fill();
  const cg = gv(700, 900, [[0, '#7a4a8a'], [1, '#4a2a5a']]); x.fillStyle = cg; rr(740, 710, 520, 170, 20); x.fill();
  for (const [px, py, c] of [[820, 760, '#c9523f'], [1000, 800, '#e0b458'], [1130, 740, '#5b8fa8']]) { x.fillStyle = c; x.fillRect(px, py, 70, 60); x.strokeStyle = '#f1e6cf'; x.setLineDash([8, 7]); x.lineWidth = 3; x.strokeRect(px, py, 70, 60); x.setLineDash([]); }
  // mesita con vela y calendario de arriendo
  x.fillStyle = '#4a2c1a'; x.fillRect(320, 720, 220, 30); x.fillRect(340, 750, 20, 170); x.fillRect(500, 750, 20, 170);
  vela(430, 720, t, .9);
  x.fillStyle = '#f3eadb'; rr(840, 300, 170, 210, 6); x.fill(); x.fillStyle = '#c9523f'; x.fillRect(840, 300, 170, 40); x.fillStyle = '#2a2a2a'; x.font = '800 22px P'; x.textAlign = 'center'; x.fillText('ARRIENDO', 925, 328);
  x.strokeStyle = '#c4283d'; x.lineWidth = 6; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(865 + i * 45, 380); x.lineTo(895 + i * 45, 420); x.moveTo(895 + i * 45, 380); x.lineTo(865 + i * 45, 420); x.stroke(); }
  x.fillStyle = gv(900, 1500, [[0, '#4a3020'], [1, '#2a1a10']]); x.fillRect(-600, 900, 3100, 700);
  x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 3; for (let k = 0; k < 8; k++) { x.beginPath(); x.moveTo(-600, 920 + k * 40); x.lineTo(2500, 920 + k * 40); x.stroke(); }
  if (v === 'pagado') { x.save(); x.translate(925, 410); x.rotate(-.2); x.strokeStyle = '#2e9a5e'; x.lineWidth = 8; x.strokeRect(-90, -36, 180, 72); x.fillStyle = '#2e9a5e'; x.font = '800 40px P'; x.fillText('PAGADO', 0, 14); x.restore(); }
};
// ---------------- mercado de día ----------------
ESCENA.mercado = (t, v) => {
  x.fillStyle = gv(-400, 800, [[0, '#6fb0e0'], [.7, '#bfe0f0'], [1, '#f6e2b8']]); x.fillRect(-600, -400, 3100, 1900);
  for (let i = 0; i < 5; i++) { const cx = ((i * 520 + t * 12) % 2900) - 500, cy = 60 + i * 50; x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(cx, cy, 120, 36, 0, 0, 7); x.ellipse(cx + 70, cy - 20, 80, 36, 0, 0, 7); x.ellipse(cx - 70, cy - 10, 70, 28, 0, 0, 7); x.fill(); }
  // castillo al fondo
  x.fillStyle = '#b8b0d0'; x.fillRect(800, 180, 320, 220); x.fillRect(760, 100, 70, 300); x.fillRect(1090, 100, 70, 300); x.fillRect(920, 40, 80, 360);
  x.fillStyle = '#b8465a'; for (const [cx, w, h] of [[795, 70, 100], [1125, 70, 100], [960, 80, 120]]) { x.beginPath(); x.moveTo(cx - w / 2 - 8, h + (cx === 960 ? -60 : 0)); x.lineTo(cx, (cx === 960 ? -100 : 0)); x.lineTo(cx + w / 2 + 8, h + (cx === 960 ? -60 : 0)); x.fill(); }
  // casas
  const cols = ['#e7b38a', '#d98a6a', '#f0d6a0', '#c9a0b8', '#a8c4a0', '#e8c48a'];
  for (let i = 0; i < 12; i++) {
    const hx = -500 + i * 250, hw = 230, hh = 340 + rnd(i) * 140, hy = 820 - hh;
    x.fillStyle = cols[i % 6]; x.fillRect(hx, hy, hw, hh + 200); x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(hx + hw * .7, hy, hw * .3, hh + 200);
    x.fillStyle = '#5a3a2a'; x.strokeStyle = '#5a3a2a'; x.lineWidth = 8; for (let k = 0; k < 3; k++) x.strokeRect(hx, hy + k * 110, hw, 0.1);
    x.fillStyle = '#a8483a'; x.beginPath(); x.moveTo(hx - 20, hy); x.lineTo(hx + hw / 2, hy - 120); x.lineTo(hx + hw + 20, hy); x.fill();
    for (let k = 0; k < 2; k++) { x.fillStyle = '#3a5a7a'; rr(hx + 40 + k * 100, hy + 60, 60, 80, [30, 30, 0, 0]); x.fill(); x.fillStyle = '#7a4a2a'; x.fillRect(hx + 34 + k * 100, hy + 140, 72, 12); x.fillStyle = '#d9523f'; for (let f = 0; f < 4; f++) { x.beginPath(); x.arc(hx + 44 + k * 100 + f * 18, hy + 136, 7, 0, 7); x.fill(); } }
  }
  // banderines
  for (let row = 0; row < 2; row++) { const y0 = 140 + row * 90; x.strokeStyle = '#5a3a2a'; x.lineWidth = 3; x.beginPath(); for (let k = -500; k < 2500; k += 20) x.lineTo(k, y0 + Math.sin(k / 300) * 40); x.stroke(); for (let k = -500; k < 2500; k += 70) { const yy = y0 + Math.sin(k / 300) * 40; x.fillStyle = ['#d9523f', '#e8c048', '#3f8fc0', '#4ea86a'][(k / 70 + row) & 3]; x.beginPath(); x.moveTo(k, yy); x.lineTo(k + 40, yy + 2); x.lineTo(k + 20, yy + 45 + Math.sin(t * 4 + k) * 4); x.fill(); } }
  // suelo empedrado
  x.fillStyle = gv(820, 1500, [[0, '#a89070'], [1, '#6a5640']]); x.fillRect(-600, 820, 3100, 800);
  x.strokeStyle = 'rgba(60,40,20,.25)'; x.lineWidth = 3; for (let r = 0; r < 10; r++) for (let k = -600; k < 2500; k += 70) { x.beginPath(); x.ellipse(k + (r % 2) * 35, 850 + r * 40, 30, 12, 0, 0, 7); x.stroke(); }
  // puestos
  for (const [px, c1, c2, pan_] of [[150, '#d9523f', '#f6e7d0', true], [1520, '#3f8fc0', '#f6e7d0', false]]) {
    x.fillStyle = '#6a4a2a'; x.fillRect(px - 190, 560, 14, 300); x.fillRect(px + 176, 560, 14, 300);
    for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? c1 : c2; x.beginPath(); x.moveTo(px - 210 + k * 52, 520); x.lineTo(px - 158 + k * 52, 520); x.lineTo(px - 158 + k * 52, 590); x.quadraticCurveTo(px - 184 + k * 52, 615, px - 210 + k * 52, 590); x.fill(); }
    x.fillStyle = '#8a5a32'; x.fillRect(px - 210, 700, 420, 40); x.fillStyle = '#6a4224'; x.fillRect(px - 200, 740, 400, 120);
    if (pan_) for (let k = 0; k < 5; k++) pan(px - 150 + k * 75, 690 - (k % 2) * 16, .55);
    else for (let k = 0; k < 9; k++) { x.fillStyle = ['#e04a3a', '#f2b33a', '#7ac04a'][k % 3]; x.beginPath(); x.arc(px - 160 + k * 40, 690, 18, 0, 7); x.fill(); }
  }
  if (v === 'carruaje' || v === 'carruaje_para') carruaje(t, v);
};
function carruaje(t, v) {
  const D = PLAN_TOMA, k = D ? D.k : 1;
  const cx = v === 'carruaje_para' ? 1500 : lerp(-700, 1500, Math.min(1, D.carr ?? 1));
  x.save(); x.translate(cx, 880);
  // ruedas
  for (const wx of [-200, 200]) { x.save(); x.translate(wx, -40); x.rotate((cx / 90)); x.strokeStyle = '#d4a548'; x.lineWidth = 12; x.beginPath(); x.arc(0, 0, 90, 0, 7); x.stroke(); x.lineWidth = 6; for (let s = 0; s < 8; s++) { x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(s * Math.PI / 4) * 88, Math.sin(s * Math.PI / 4) * 88); x.stroke(); } x.fillStyle = '#d4a548'; x.beginPath(); x.arc(0, 0, 18, 0, 7); x.fill(); x.restore(); }
  const g = gh(-280, 280, [[0, '#b07a1e'], [.4, '#ffe08a'], [1, '#a06a14']]);
  x.fillStyle = g; x.beginPath(); x.moveTo(-280, -120); x.quadraticCurveTo(-300, -430, 0, -460); x.quadraticCurveTo(300, -430, 280, -120); x.closePath(); x.fill();
  x.fillStyle = '#7a1f3a'; rr(-90, -390, 180, 230, [80, 80, 10, 10]); x.fill(); x.strokeStyle = '#ffe08a'; x.lineWidth = 6; x.stroke();
  x.fillStyle = '#ffe9b0'; x.beginPath(); x.arc(0, -470, 22, 0, 7); x.fill(); corona(0, -480);
  x.restore();
}
// ---------------- salón del trono ----------------
ESCENA.trono = (t, v) => {
  const noche = v === 'noche';
  x.fillStyle = gv(-400, 1080, noche ? [[0, '#120c1e'], [1, '#22142a']] : [[0, '#4a2a3a'], [1, '#6a3a40']]); x.fillRect(-600, -400, 3100, 1900);
  // ventanales con rayos de luz
  for (const wx of [200, 1720]) { x.fillStyle = noche ? '#1a2040' : '#f6d9a0'; rr(wx - 90, 60, 180, 520, [90, 90, 0, 0]); x.fill(); x.strokeStyle = '#8a6a3a'; x.lineWidth = 10; x.stroke(); x.beginPath(); x.moveTo(wx, 60); x.lineTo(wx, 580); x.moveTo(wx - 90, 300); x.lineTo(wx + 90, 300); x.stroke(); }
  if (!noche) { x.save(); x.globalCompositeOperation = 'lighter'; for (const [wx, d] of [[200, 1], [1720, -1]]) { const g = x.createLinearGradient(wx, 100, wx + d * 500, 1000); g.addColorStop(0, 'rgba(255,220,150,.25)'); g.addColorStop(1, 'rgba(255,220,150,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(wx - 90, 120); x.lineTo(wx + 90, 120); x.lineTo(wx + d * 650 + 200, 1000); x.lineTo(wx + d * 650 - 250, 1000); x.fill(); } x.restore(); }
  // columnas
  for (const cxp of [420, 700, 1220, 1500]) { x.fillStyle = gh(cxp - 50, cxp + 50, [[0, noche ? '#2a2236' : '#8a7a8a'], [.4, noche ? '#4a3e5a' : '#d9cdd6'], [1, noche ? '#1e1828' : '#7a6a7a']]); x.fillRect(cxp - 50, 0, 100, 920); x.fillStyle = noche ? '#3a2e48' : '#c9b9c6'; x.fillRect(cxp - 70, 0, 140, 40); x.fillRect(cxp - 70, 880, 140, 40); }
  // estandartes
  for (const bx of [560, 1360]) { x.fillStyle = '#8c1d2c'; x.beginPath(); x.moveTo(bx - 70, 60); x.lineTo(bx + 70, 60); x.lineTo(bx + 70, 420); x.lineTo(bx, 380); x.lineTo(bx - 70, 420); x.fill(); x.fillStyle = '#e2b450'; estrellaForma(bx, 200, 40); x.fill(); }
  // trono sobre escalones
  x.fillStyle = noche ? '#2a1e2e' : '#7a5a5a'; x.fillRect(660, 760, 600, 60); x.fillRect(720, 700, 480, 60);
  x.save(); x.translate(960, 700);
  x.fillStyle = gh(-170, 170, [[0, '#a06a14'], [.5, '#ffe08a'], [1, '#a06a14']]); x.beginPath(); x.moveTo(-150, 0); x.lineTo(-150, -420); x.quadraticCurveTo(0, -560, 150, -420); x.lineTo(150, 0); x.fill();
  x.fillStyle = '#8c1d2c'; rr(-110, -400, 220, 330, 30); x.fill(); x.fillStyle = '#a82638'; rr(-130, -110, 260, 70, 20); x.fill();
  gema(0, -470, 22); x.restore();
  // alfombra roja
  x.fillStyle = gv(820, 1500, [[0, noche ? '#2a1a1e' : '#6a5a56'], [1, '#2a1e1c']]); x.fillRect(-600, 820, 3100, 800);
  x.fillStyle = '#9a1e30'; x.beginPath(); x.moveTo(800, 820); x.lineTo(1120, 820); x.lineTo(1400, 1500); x.lineTo(520, 1500); x.fill();
  x.strokeStyle = '#e2b450'; x.lineWidth = 6; x.beginPath(); x.moveTo(825, 820); x.lineTo(560, 1500); x.moveTo(1095, 820); x.lineTo(1360, 1500); x.stroke();
  if (noche) { vela(960, 640, t, 1.1); }
};
// ---------------- cocina del castillo ----------------
ESCENA.cocina = (t, v) => {
  x.fillStyle = '#5a4a42'; x.fillRect(-600, -400, 3100, 1900);
  for (let r = 0; r < 18; r++) for (let k = -600; k < 2500; k += 120) { x.fillStyle = rnd(r * 31 + k) > .5 ? '#6a5850' : '#615048'; rr(k + (r % 2) * 60, -300 + r * 70, 114, 64, 8); x.fill(); }
  // horno de ladrillo
  x.fillStyle = '#9a4a32'; x.beginPath(); x.moveTo(1180, 900); x.lineTo(1180, 420); x.quadraticCurveTo(1460, 160, 1740, 420); x.lineTo(1740, 900); x.fill();
  x.fillStyle = '#1a0c08'; rr(1330, 560, 260, 200, [130, 130, 0, 0]); x.fill();
  const f = .5 + .1 * Math.sin(t * 9); for (let i = 0; i < 3; i++) { x.fillStyle = ['#ff6a2a', '#ffb347', '#fff0b0'][i]; x.beginPath(); x.ellipse(1460, 740 - i * 8, 100 - i * 30, (70 - i * 18) * (1 + .15 * Math.sin(t * (11 + i * 4))), 0, Math.PI, 0); x.fill(); }
  halo(1460, 680, 600, '255,140,60', f * .5);
  // ollas colgadas
  for (let i = 0; i < 5; i++) { const px = 200 + i * 150; x.strokeStyle = '#3a2a22'; x.lineWidth = 3; x.beginPath(); x.moveTo(px, 60); x.lineTo(px, 160 + i % 2 * 30); x.stroke(); x.fillStyle = i % 2 ? '#b87333' : '#8a8a92'; x.beginPath(); x.arc(px, 200 + i % 2 * 30, 40, 0, Math.PI); x.fill(); x.fillRect(px - 44, 196 + i % 2 * 30, 88, 8); }
  // mesa con pan y harina
  x.fillStyle = '#8a5a32'; x.fillRect(200, 760, 900, 40); x.fillStyle = '#6a4224'; x.fillRect(230, 800, 30, 120); x.fillRect(1040, 800, 30, 120);
  x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.ellipse(650, 760, 220, 18, 0, 0, 7); x.fill();
  for (let k = 0; k < 4; k++) pan(300 + k * 110, 735, .55);
  x.fillStyle = '#e9dcc0'; rr(960, 640, 110, 130, 30); x.fill(); x.fillStyle = '#7a6a52'; x.font = '800 26px P'; x.textAlign = 'center'; x.fillText('HARINA', 1015, 715);
  x.fillStyle = gv(900, 1500, [[0, '#6a5a50'], [1, '#3a2e28']]); x.fillRect(-600, 900, 3100, 700);
  if (v === 'harina') for (let i = 0; i < 40; i++) { const px = 500 + rnd(i) * 500 + Math.sin(t + i) * 30, py = 300 + ((rnd(i + 5) * 600 + t * 40) % 600); x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.arc(px, py, 3 + rnd(i + 2) * 4, 0, 7); x.fill(); }
};
// ---------------- jardín de noche ----------------
ESCENA.jardin = (t, v) => {
  x.fillStyle = gv(-400, 1000, [[0, '#070a22'], [.6, '#1a1c4a'], [1, '#2a2050']]); x.fillRect(-600, -400, 3100, 1900);
  estrellas(t, 160, 700, 2);
  x.fillStyle = '#fff6dc'; x.beginPath(); x.arc(1550, 180, 80, 0, 7); x.fill(); halo(1550, 180, 420, '255,240,200', .28);
  if (v === 'fugaz') { const k = (t % 4) / 1.2; if (k < 1) { x.strokeStyle = `rgba(255,255,255,${1 - k})`; x.lineWidth = 4; x.beginPath(); x.moveTo(300 + k * 600, 80 + k * 200); x.lineTo(240 + k * 600, 60 + k * 200); x.stroke(); } }
  // castillo en silueta
  x.fillStyle = '#121232'; x.fillRect(-100, 260, 500, 500); x.fillRect(-80, 120, 120, 640); x.fillRect(300, 160, 110, 600);
  x.fillStyle = '#ffcf6a'; for (const [wx, wy] of [[-40, 200], [340, 260], [100, 400], [220, 400]]) { rr(wx, wy, 26, 44, [13, 13, 0, 0]); x.fill(); }
  // setos
  for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#123024' : '#183a2c'; x.beginPath(); x.arc(-500 + i * 200, 760, 150, Math.PI, 0); x.fill(); }
  x.fillStyle = '#183a2c'; x.fillRect(-600, 760, 3100, 140);
  // fuente
  x.save(); x.translate(960, 900);
  x.fillStyle = '#8a8aa8'; x.beginPath(); x.ellipse(0, 0, 300, 60, 0, 0, 7); x.fill(); x.fillStyle = '#3a5a9a'; x.beginPath(); x.ellipse(0, -10, 270, 44, 0, 0, 7); x.fill();
  x.fillStyle = '#9a9ab8'; x.fillRect(-26, -280, 52, 270); x.beginPath(); x.ellipse(0, -280, 120, 26, 0, 0, 7); x.fill();
  x.strokeStyle = 'rgba(180,220,255,.7)'; x.lineWidth = 4; for (let i = 0; i < 6; i++) { const ph = (t * 1.5 + i / 6) % 1; x.beginPath(); x.moveTo(0, -300); x.quadraticCurveTo((i - 2.5) * 50, -420, (i - 2.5) * 80, -280 + ph * 10); x.stroke(); }
  x.restore();
  // farolillos
  for (const lx of [300, 1620]) { x.fillStyle = '#2a2a3a'; x.fillRect(lx - 6, 520, 12, 400); x.fillStyle = '#ffd27a'; rr(lx - 30, 460, 60, 80, 10); x.fill(); halo(lx, 500, 260, '255,200,110', .45); }
  x.fillStyle = gv(900, 1500, [[0, '#2a3a5a'], [1, '#151c30']]); x.fillRect(-600, 920, 3100, 700);
  // luciérnagas
  for (let i = 0; i < 30; i++) { const fx = rnd(i + 3) * 1920 + Math.sin(t * .7 + i) * 60, fy = 400 + rnd(i + 8) * 500 + Math.cos(t * .9 + i) * 40; x.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 1.7 + i)); halo(fx, fy, 16, '230,255,140', .9); } x.globalAlpha = 1;
};
// ---------------- salón de baile ----------------
ESCENA.baile = (t, v) => {
  x.fillStyle = gv(-400, 1000, [[0, '#2a1438'], [1, '#4a2448']]); x.fillRect(-600, -400, 3100, 1900);
  for (let i = 0; i < 7; i++) { const wx = -200 + i * 360; x.fillStyle = '#1a2050'; rr(wx, 160, 200, 520, [100, 100, 0, 0]); x.fill(); x.strokeStyle = '#d4a548'; x.lineWidth = 8; x.stroke(); }
  // candelabros
  for (const cxp of [500, 1420]) {
    x.save(); x.translate(cxp, 120 + Math.sin(t * .8) * 3); x.strokeStyle = '#d4a548'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -200); x.lineTo(0, 0); x.stroke();
    x.fillStyle = '#d4a548'; x.beginPath(); x.ellipse(0, 10, 180, 30, 0, 0, 7); x.fill();
    for (let k = -4; k <= 4; k++) { x.fillStyle = '#fff3c4'; x.beginPath(); x.ellipse(k * 42, -12, 6, 12, 0, 0, 7); x.fill(); halo(k * 42, -14, 40, '255,220,150', .5); }
    for (let k = -5; k <= 5; k++) { x.fillStyle = 'rgba(200,230,255,.8)'; x.beginPath(); x.moveTo(k * 34, 30); x.lineTo(k * 34 + 6, 60); x.lineTo(k * 34, 70); x.lineTo(k * 34 - 6, 60); x.fill(); }
    halo(0, 0, 450, '255,210,140', .25); x.restore();
  }
  // parejas bailando al fondo (siluetas)
  for (let i = 0; i < 6; i++) { const px = 120 + i * 330 + Math.sin(t * 1.2 + i) * 40, py = 800; x.save(); x.translate(px, py); x.rotate(Math.sin(t * 1.2 + i) * .08); x.fillStyle = 'rgba(30,10,40,.75)'; x.beginPath(); x.arc(-30, -300, 40, 0, 7); x.arc(34, -310, 42, 0, 7); x.fill(); x.beginPath(); x.moveTo(-60, -260); x.lineTo(70, -260); x.lineTo(110, 0); x.lineTo(-90, 0); x.fill(); x.restore(); }
  // piso de ajedrez brillante
  x.fillStyle = '#d9cfc0'; x.fillRect(-600, 820, 3100, 800);
  for (let r = 0; r < 10; r++) for (let k = -10; k < 30; k++) if ((r + k) % 2) { const y0 = 820 + r * r * 8 + r * 20, y1 = 820 + (r + 1) * (r + 1) * 8 + (r + 1) * 20, w0 = 110 + r * 8; x.fillStyle = '#3a2a48'; x.beginPath(); x.moveTo(960 + (k - 10) * w0, y0); x.lineTo(960 + (k - 9) * w0, y0); x.lineTo(960 + (k - 9) * (w0 + 8), y1); x.lineTo(960 + (k - 10) * (w0 + 8), y1); x.fill(); }
  x.fillStyle = 'rgba(255,220,160,.12)'; x.fillRect(-600, 820, 3100, 800);
  if (v === 'alarma') { x.fillStyle = `rgba(200,20,40,${.15 + .1 * Math.sin(t * 10)})`; x.fillRect(-600, -400, 3100, 1900); }
};
// ---------------- calabozo ----------------
ESCENA.calabozo = (t, v) => {
  x.fillStyle = '#1c1a22'; x.fillRect(-600, -400, 3100, 1900);
  for (let r = 0; r < 16; r++) for (let k = -600; k < 2500; k += 150) { x.fillStyle = rnd(r * 13 + k) > .5 ? '#2c2a34' : '#26242e'; rr(k + (r % 2) * 75, -300 + r * 80, 144, 74, 10); x.fill(); }
  x.fillStyle = '#3a3428'; x.fillRect(1500, 240, 160, 160); x.fillStyle = '#7a8ab8'; for (let k = 0; k < 4; k++) x.fillRect(1510 + k * 40, 240, 10, 160); halo(1580, 320, 300, '140,160,255', .15);
  antorcha(250, 420, t);
  x.fillStyle = gv(900, 1500, [[0, '#2a2620'], [1, '#14120e']]); x.fillRect(-600, 900, 3100, 700);
  x.fillStyle = '#9a8040'; for (let i = 0; i < 30; i++) { x.save(); x.translate(1100 + rnd(i) * 500, 930 + rnd(i + 1) * 40); x.rotate(rnd(i + 2) * 3); x.fillRect(-30, -2, 60, 4); x.restore(); }
};
function barrotes(t) {   // primer plano: rejas del calabozo
  x.fillStyle = gh(0, 1, [[0, '#333']]);
  for (let k = 380; k < 1600; k += 150) { const g = gh(k - 14, k + 14, [[0, '#1a1a1e'], [.5, '#6a6a74'], [1, '#141418']]); x.fillStyle = g; x.fillRect(k - 14, -200, 28, 1400); }
  x.fillStyle = gv(0, 40, [[0, '#4a4a54'], [1, '#1a1a1e']]); x.fillRect(300, 150, 1400, 34); x.fillRect(300, 840, 1400, 34);
}
// ---------------- balcón de la boda ----------------
ESCENA.balcon = (t, v) => {
  x.fillStyle = gv(-400, 900, [[0, '#f0a0a0'], [.5, '#f8c89a'], [1, '#ffe8c0']]); x.fillRect(-600, -400, 3100, 1900);
  halo(960, 520, 700, '255,240,200', .5);
  // pueblo y multitud abajo
  for (let i = 0; i < 26; i++) { const hx = -500 + i * 115, hh = 80 + rnd(i) * 80; x.fillStyle = '#d9a090'; x.fillRect(hx, 640 - hh, 100, hh + 100); x.fillStyle = '#b8564a'; x.beginPath(); x.moveTo(hx - 8, 640 - hh); x.lineTo(hx + 50, 600 - hh); x.lineTo(hx + 108, 640 - hh); x.fill(); }
  for (let i = 0; i < 70; i++) { const px = -500 + i * 42, py = 760 + (i % 3) * 22 + Math.abs(Math.sin(t * 6 + i)) * -10; x.fillStyle = '#16131c'; x.beginPath(); x.arc(px, py, 22, 0, 7); x.fill(); if (i % 5 === 0) { x.strokeStyle = '#16131c'; x.lineWidth = 6; x.beginPath(); x.moveTo(px + 15, py + 10); x.lineTo(px + 30, py - 40 - Math.abs(Math.sin(t * 6 + i)) * 20); x.stroke(); } }
  // balaustrada
  x.fillStyle = '#efe6dc'; x.fillRect(-600, 820, 3100, 40); for (let k = -600; k < 2500; k += 70) { x.fillStyle = '#e0d4c6'; x.beginPath(); x.ellipse(k + 35, 900, 18, 40, 0, 0, 7); x.fill(); }
  x.fillStyle = '#efe6dc'; x.fillRect(-600, 930, 3100, 30);
  x.fillStyle = gv(960, 1500, [[0, '#c9b9a8'], [1, '#8a7a6a']]); x.fillRect(-600, 960, 3100, 600);
  // pétalos
  for (let i = 0; i < 60; i++) { const px = (rnd(i) * 2400 + t * 40 + Math.sin(t + i) * 40) % 2400 - 240, py = (rnd(i + 3) * 1300 + t * (60 + rnd(i) * 50)) % 1300 - 200; x.save(); x.translate(px, py); x.rotate(t * 2 + i); x.fillStyle = i % 3 ? '#ff9ab8' : '#fff0f4'; x.beginPath(); x.ellipse(0, 0, 10, 6, 0, 0, 7); x.fill(); x.restore(); }
};

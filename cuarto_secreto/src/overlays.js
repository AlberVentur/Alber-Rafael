// Capas 2D a pantalla completa (1280x720): títulos, subtítulos, fotos, dibujos, cuaderno, reloj, cámara nocturna...
const OL = '#1d1630', F = 'InterBlack, sans-serif';
export const c01 = x => Math.max(0, Math.min(1, x));
const ease = t => { t = c01(t); return t * t * (3 - 2 * t); };
const eo = t => 1 - Math.pow(1 - c01(t), 3);
const lerp = (a, b, t) => a + (b - a) * t;
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function oval(c, x, y, rx, ry, fill, lw = 0, col = OL) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), 0, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke(); } }
function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function outlineText(c, txt, x, y, size, fill = '#fff', stroke = '#000', lw = 0.16, align = 'center') {
  c.font = `900 ${size}px ${F}`; c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.lineWidth = size * lw; c.strokeStyle = stroke; c.strokeText(txt, x, y); c.fillStyle = fill; c.fillText(txt, x, y);
}
// trazo de crayón (líneas temblorosas)
function crayon(c, pts, col, w, seed = 1) {
  c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
  for (let pass = 0; pass < 3; pass++) {
    c.globalAlpha = 0.55; c.lineWidth = w * (1 - pass * 0.2); c.beginPath();
    pts.forEach(([x, y], i) => { const jx = (hash(seed + i * 7 + pass * 13) - 0.5) * w * 0.6, jy = (hash(seed + i * 11 + pass * 5) - 0.5) * w * 0.6; i ? c.lineTo(x + jx, y + jy) : c.moveTo(x + jx, y + jy); });
    c.stroke();
  }
  c.globalAlpha = 1;
}
function crayonCircle(c, x, y, r, col, w, seed, fill) {
  const p = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * Math.PI * 2 + 0.2; p.push([x + Math.cos(a) * r * (1 + (hash(seed + i) - 0.5) * 0.08), y + Math.sin(a) * r]); }
  if (fill) { c.globalAlpha = 0.5; c.fillStyle = fill; c.beginPath(); p.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.fill(); c.globalAlpha = 1; }
  crayon(c, p, col, w, seed);
}
function scribbleFill(c, x0, y0, x1, y1, col, seed, dens = 9) {
  c.save(); c.strokeStyle = col; c.globalAlpha = 0.5; c.lineWidth = 5; c.beginPath();
  for (let y = y0; y < y1; y += dens) { c.moveTo(x0 + hash(seed + y) * 6, y); c.lineTo(x1 - hash(seed + y * 3) * 6, y + dens * 0.6); }
  c.stroke(); c.restore();
}
// figura de crayón: mamá / niño
export function crayonPerson(c, x, y, s, kind, seed = 1, col) {
  const k = kind === 'mom';
  const headR = (k ? 26 : 22) * s, top = y - (k ? 210 : 150) * s;
  const skin = '#3b2418';
  crayonCircle(c, x, top + headR, headR, skin, 5 * s, seed, '#5a3a2a');
  if (k) { crayon(c, [[x - headR, top + headR], [x - headR * 1.3, top + headR * 3.2]], '#1a0f0a', 9 * s, seed + 3); crayon(c, [[x + headR, top + headR], [x + headR * 1.3, top + headR * 3.2]], '#1a0f0a', 9 * s, seed + 4); }
  // ojos y sonrisa
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x - headR * 0.35, top + headR * 0.9, 3.5 * s, 0, 7); c.arc(x + headR * 0.35, top + headR * 0.9, 3.5 * s, 0, 7); c.fill();
  crayon(c, [[x - headR * 0.4, top + headR * 1.35], [x, top + headR * 1.55], [x + headR * 0.4, top + headR * 1.35]], '#e8d8c8', 3 * s, seed + 9);
  const by = top + headR * 2;
  if (k) { // vestido
    const p = [[x - 6 * s, by], [x - 45 * s, by + 110 * s], [x + 45 * s, by + 110 * s], [x + 6 * s, by]]; scribbleFill(c, x - 40 * s, by + 10 * s, x + 40 * s, by + 108 * s, col || '#e0569a', seed); crayon(c, [...p, p[0]], col || '#c2387c', 5 * s, seed + 5);
    crayon(c, [[x - 14 * s, by + 110 * s], [x - 16 * s, by + 170 * s]], skin, 5 * s, seed + 6); crayon(c, [[x + 14 * s, by + 110 * s], [x + 16 * s, by + 170 * s]], skin, 5 * s, seed + 7);
    crayon(c, [[x - 10 * s, by + 25 * s], [x - 60 * s, by + 70 * s]], skin, 5 * s, seed + 8); crayon(c, [[x + 10 * s, by + 25 * s], [x + 60 * s, by + 70 * s]], skin, 5 * s, seed + 10);
  } else { // sudadera
    rr(c, x - 28 * s, by, 56 * s, 80 * s, 10 * s); scribbleFill(c, x - 26 * s, by + 4 * s, x + 26 * s, by + 78 * s, col || '#2f5fd6', seed); crayon(c, [[x - 28 * s, by], [x + 28 * s, by], [x + 28 * s, by + 80 * s], [x - 28 * s, by + 80 * s], [x - 28 * s, by]], col || '#1f43a8', 5 * s, seed + 5);
    crayon(c, [[x - 12 * s, by + 80 * s], [x - 14 * s, by + 135 * s]], '#2b3557', 6 * s, seed + 6); crayon(c, [[x + 12 * s, by + 80 * s], [x + 14 * s, by + 135 * s]], '#2b3557', 6 * s, seed + 7);
    crayon(c, [[x - 26 * s, by + 12 * s], [x - 55 * s, by + 55 * s]], col || '#2f5fd6', 6 * s, seed + 8); crayon(c, [[x + 26 * s, by + 12 * s], [x + 55 * s, by + 55 * s]], col || '#2f5fd6', 6 * s, seed + 10);
  }
}
export function crayonHouse(c, x, y, s, seed) {
  scribbleFill(c, x - 120 * s, y - 150 * s, x + 120 * s, y, '#f0b23a', seed, 11);
  crayon(c, [[x - 120 * s, y], [x - 120 * s, y - 150 * s], [x + 120 * s, y - 150 * s], [x + 120 * s, y], [x - 120 * s, y]], '#b86a1a', 6 * s, seed);
  crayon(c, [[x - 140 * s, y - 145 * s], [x, y - 250 * s], [x + 140 * s, y - 145 * s]], '#c0392b', 8 * s, seed + 2);
  crayon(c, [[x - 25 * s, y], [x - 25 * s, y - 70 * s], [x + 25 * s, y - 70 * s], [x + 25 * s, y]], '#6b3a1a', 6 * s, seed + 3);
}
// hoja de dibujo; mode: 'family' | 'split'
export function drawDrawing(c, cx, cy, s, mode, seed, extra = {}) {
  c.save(); c.translate(cx, cy); c.rotate((hash(seed) - 0.5) * 0.08); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-286, -196, 580, 400);
  c.fillStyle = '#fbf6ea'; c.fillRect(-290, -200, 580, 400);
  for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(120,160,220,0.18)'; c.fillRect(-290, -160 + i * 42, 580, 2); }
  if (mode === 'family') {
    c.save(); c.translate(-150, 120); crayonHouse(c, 0, 0, 0.55, seed); c.restore();
    crayonPerson(c, 20, 165, 0.75, 'mom', seed + 20);
    crayonPerson(c, 110, 165, 0.75, 'kid', seed + 40);
    if (extra.second !== false) {
      if (extra.hl) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(extra.t * 8); crayonCircle(c, 200, 110, 70, '#d81b1b', 7, seed + 77); c.restore(); }
      crayonPerson(c, 200, 165, 0.75, 'kid', seed + 60);
    }
    crayonCircle(c, 230, -150, 32, '#f2c230', 6, seed + 90, '#f8d84a');
    if (extra.text) { // texto torcido
      const tx = 'YA CASI ME TOCA', n = Math.floor(tx.length * c01(extra.text));
      c.font = `900 44px ${F}`; c.textAlign = 'left'; c.textBaseline = 'middle';
      let x = -250; for (let i = 0; i < n; i++) { c.save(); c.translate(x, -150 + Math.sin(i * 1.3) * 6); c.rotate((hash(i + 5) - 0.5) * 0.4); c.fillStyle = '#a3121a'; c.globalAlpha = 0.85; c.fillText(tx[i], 0, 0); c.restore(); x += tx[i] === ' ' ? 18 : 30; }
    }
  } else if (mode === 'split') {
    crayon(c, [[-280, 30], [280, 30]], '#5a3a1a', 7, seed); scribbleFill(c, -285, 35, 285, 195, '#6b4a2a', seed + 3, 12);
    c.save(); c.translate(-140, 25); crayonHouse(c, 0, 0, 0.45, seed); c.restore();
    crayonPerson(c, 40, 25, 0.55, 'mom', seed + 20); crayonPerson(c, 110, 25, 0.55, 'kid', seed + 40, extra.upCol);
    const hl = extra.hl || 0;
    if (hl) { c.save(); c.globalAlpha = hl * (0.6 + 0.4 * Math.sin(extra.t * 7)); crayonCircle(c, 60, 130, 62, '#d81b1b', 7, seed + 77); c.restore(); }
    crayonPerson(c, 60, 190, 0.5, 'kid', seed + 60);
    crayon(c, [[-60, 175], [-60, 115], [-10, 115], [-10, 175]], '#3a2a1a', 4, seed + 70); // camita
  }
  c.restore();
}
export function wallCollage(c, w, h, seed) {
  c.fillStyle = '#6a5a48'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1200; i++) { c.fillStyle = `rgba(${hash(seed + i) > 0.5 ? 40 : 120},${80},${60},0.05)`; c.fillRect(hash(seed + i * 3) * w, hash(seed + i * 5) * h, 30, 30); }
  const cols = Math.round(w / 150), rows = Math.round(h / 130);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (hash(seed + i * 31 + j * 17) < 0.12) continue;
    const x = (i + 0.5) * w / cols + (hash(seed + i + j * 9) - 0.5) * 40, y = (j + 0.5) * h / rows + (hash(seed + i * 4 + j) - 0.5) * 30;
    drawDrawing(c, x, y, 0.21 + hash(seed + i * j) * 0.04, hash(seed + i * 7 + j * 3) > 0.25 ? 'family' : 'split', seed + i * 13 + j * 71, { second: true });
    c.fillStyle = '#c94040'; c.beginPath(); c.arc(x, y - 40, 4, 0, 7); c.fill();
  }
}
// ---------- capas ----------
export function subtitles(c, chunk, t) {
  if (!chunk) return;
  const k = c01((t - chunk.s + 0.12) / 0.12), sc = lerp(0.85, 1, eo(k));
  c.save(); c.translate(640, 628); c.scale(sc, sc); c.globalAlpha = c01(k * 2);
  c.font = `900 46px ${F}`; c.textBaseline = 'middle';
  const parts = chunk.words.map(w => w.txt.toUpperCase()); const sp = 14;
  const widths = parts.map(p => c.measureText(p).width); const tot = widths.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
  let x = -tot / 2;
  parts.forEach((p, i) => {
    const w = chunk.words[i], on = t >= w.s - 0.03, cur = on && (i === parts.length - 1 || t < chunk.words[i + 1].s - 0.03);
    c.save(); c.translate(x + widths[i] / 2, 0); if (cur) c.scale(1.08, 1.08);
    c.lineJoin = 'round'; c.lineWidth = 10; c.strokeStyle = '#000'; c.textAlign = 'center'; c.strokeText(p, 0, 0);
    c.fillStyle = cur ? '#ffd23a' : (on ? '#ffffff' : 'rgba(255,255,255,0.92)'); c.fillText(p, 0, 0); c.restore();
    x += widths[i] + sp;
  });
  c.restore();
}
export function introTitle(c, k, t) {
  const a = c01(k / 0.15) * (1 - c01((k - 0.85) / 0.15));
  const fl = (hash(Math.floor(t * 20)) > 0.9 && k > 0.2) ? 0.4 : 1;
  c.save(); c.globalAlpha = a * fl;
  const g = c.createLinearGradient(0, 200, 0, 520); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(0,0,0,0.65)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 160, 1280, 400);
  const sc = lerp(1.08, 1, eo(k / 0.4));
  c.translate(640, 360); c.scale(sc, sc);
  outlineText(c, 'ENCONTRÉ UN CUARTO SECRETO', 0, -42, 70, '#ffffff', '#000', 0.14);
  outlineText(c, 'EN MI CASA…', 0, 42, 70, '#ff3030', '#000', 0.14);
  outlineText(c, '12 AÑOS VIVIENDO AHÍ Y NUNCA LO VI', 0, 115, 30, '#ffd23a', '#000', 0.2);
  c.restore();
}
export function cardText(c, txt, k, sub) {
  const a = c01(k / 0.12) * (1 - c01((k - 0.85) / 0.15));
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, 290, 1280, 140);
  const sc = lerp(1.15, 1, eo(k / 0.3)); c.translate(640, 360); c.scale(sc, sc);
  outlineText(c, txt, 0, sub ? -14 : 0, 72, '#ffffff', '#000', 0.12);
  if (sub) outlineText(c, sub, 0, 46, 28, '#ffd23a', '#000', 0.2);
  c.restore();
}
export function alarmClock(c, k, hh, mm, t) {
  const a = c01(k / 0.08) * (1 - c01((k - 0.9) / 0.1));
  c.save(); c.globalAlpha = a; c.fillStyle = '#000'; c.fillRect(0, 0, 1280, 720);
  const sc = lerp(0.92, 1.04, k); c.translate(640, 380); c.scale(sc, sc);
  rr(c, -330, -150, 660, 300, 60); c.fillStyle = '#141018'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#2a2430'; c.stroke();
  rr(c, -290, -115, 580, 230, 30); c.fillStyle = '#070406'; c.fill();
  const txt = `${hh}:${String(mm).padStart(2, '0')}`;
  c.font = `900 190px ${F}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.shadowColor = '#ff2a2a'; c.shadowBlur = 40; c.fillStyle = (hash(Math.floor(t * 3)) > 0.08) ? '#ff3b30' : '#a01810'; c.fillText(txt, -20, 8); c.shadowBlur = 0;
  c.font = `900 34px ${F}`; c.fillStyle = '#ff3b30'; c.fillText('AM', 240, 70);
  c.restore();
}
export function polaroid(c, k, flip, zoom, t) {
  // flip 0 = frente (bebés), 1 = reverso (texto)
  const a = c01(k / 0.1);
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(0, 0, 1280, 720);
  const z = zoom || { s: 1, x: 0, y: 0 };
  c.translate(640 - z.x * z.s, 360 + lerp(40, 0, eo(k / 0.2)) - z.y * z.s); c.scale(z.s, z.s); c.rotate(-0.04);
  const sx = Math.cos(flip * Math.PI); c.scale(Math.max(0.02, Math.abs(sx)), 1);
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.fillRect(-232, -262, 470, 540);
  c.fillStyle = '#f4efe3'; c.fillRect(-235, -270, 470, 540);
  if (sx >= 0) {
    const g = c.createLinearGradient(0, -230, 0, 170); g.addColorStop(0, '#c8b49a'); g.addColorStop(1, '#a88e70'); c.fillStyle = g; c.fillRect(-205, -240, 410, 400);
    for (const dx of [-95, 95]) { // bebé
      oval(c, dx, 90, 78, 70, '#7aa7e0', 7); oval(c, dx, -20, 72, 70, '#2a1914', 7);
      for (const ex of [-24, 24]) { c.beginPath(); c.arc(dx + ex, -24, 11, 0.2, Math.PI - 0.2); c.lineWidth = 6; c.strokeStyle = '#f0dcd0'; c.stroke(); }
      c.beginPath(); c.arc(dx, 4, 18, 0.25, Math.PI - 0.25); c.stroke();
      oval(c, dx - 42, 10, 12, 7, 'rgba(200,90,100,0.5)'); oval(c, dx + 42, 10, 12, 7, 'rgba(200,90,100,0.5)');
      c.beginPath(); c.moveTo(dx - 4, -88); c.quadraticCurveTo(dx + 14, -112, dx + 22, -92); c.lineWidth = 6; c.strokeStyle = '#140a06'; c.stroke();
    }
    c.fillStyle = 'rgba(255,240,200,0.12)'; c.fillRect(-205, -240, 410, 400);
    c.font = `900 26px ${F}`; c.fillStyle = '#6a5a4a'; c.textAlign = 'center'; c.fillText('1 AÑO', 0, 215);
  } else {
    c.fillStyle = '#efe8d8'; c.fillRect(-235, -270, 470, 540);
    c.font = `italic 700 46px Georgia, serif`; c.fillStyle = '#2a3a8a'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const hl = c01((zoom && zoom.hl) || 0);
    c.save(); c.translate(0, -40); c.rotate(-0.05); c.fillText('Mateo y Samuel', 0, 0);
    if (hl) { c.globalAlpha = hl * (0.6 + 0.4 * Math.sin(t * 7)); c.strokeStyle = '#d81b1b'; c.lineWidth = 6; c.beginPath(); c.ellipse(90, 0, 110, 42, 0, 0, 7); c.stroke(); c.globalAlpha = 1; }
    c.restore();
    c.save(); c.translate(0, 40); c.rotate(-0.04); c.font = `italic 700 34px Georgia, serif`; c.fillText('Primer cumpleaños', 0, 0); c.restore();
  }
  c.restore();
}
export function calendar(c, k, t) {
  const a = c01(k / 0.08) * (1 - c01((k - 0.9) / 0.1));
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, 0, 1280, 720);
  c.translate(640, 370); c.scale(lerp(1.0, 1.12, k), lerp(1.0, 1.12, k)); c.rotate(0.02);
  c.fillStyle = '#efe6d2'; c.fillRect(-300, -270, 600, 540); c.fillStyle = '#b8342c'; c.fillRect(-300, -270, 600, 80);
  outlineText(c, 'AÑO 12', 0, -230, 46, '#fff', '#5a1010', 0.1);
  const n = Math.floor(lerp(4, 35, eo(k * 1.4)));
  for (let i = 0; i < 35; i++) {
    const x = -260 + (i % 7) * 80, y = -160 + Math.floor(i / 7) * 82; c.strokeStyle = '#9a8a70'; c.lineWidth = 2; c.strokeRect(x, y, 80, 82);
    c.font = `900 20px ${F}`; c.fillStyle = '#5a4a3a'; c.textAlign = 'left'; c.fillText(String(i + 1), x + 6, y + 20);
    if (i < n) { c.strokeStyle = '#b01818'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 14, y + 16); c.lineTo(x + 66, y + 70); c.moveTo(x + 66, y + 16); c.lineTo(x + 14, y + 70); c.stroke(); }
  }
  c.restore();
}
export function notebook(c, k, lines, t) {
  // lines: [{txt, p (0..1 reveal), big}]
  const a = c01(k / 0.08);
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(0, 0, 1280, 720);
  c.translate(640, 365); const sc = lerp(1, 1.06, k); c.scale(sc, sc); c.rotate(-0.025);
  c.fillStyle = '#f6f1e2'; c.fillRect(-380, -300, 760, 600);
  for (let i = 0; i < 13; i++) { c.fillStyle = 'rgba(80,120,200,0.35)'; c.fillRect(-380, -230 + i * 44, 760, 2); }
  c.fillStyle = 'rgba(210,60,60,0.5)'; c.fillRect(-300, -300, 3, 600);
  let y = -200;
  for (const L of lines) {
    const n = Math.floor(L.txt.length * c01(L.p)); if (n <= 0) { y += L.big ? 80 : 58; continue; }
    c.font = L.big ? `900 54px ${F}` : `700 38px "Comic Sans MS", "Comic Neue", ${F}`; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillStyle = L.big ? '#a3121a' : '#1e2a5a';
    let x = -270; for (let i = 0; i < n; i++) { c.save(); c.translate(x, y + Math.sin(i * 1.7) * 2.5); c.rotate((hash(i * 3 + y) - 0.5) * (L.big ? 0.25 : 0.12)); c.fillText(L.txt[i], 0, 0); c.restore(); x += c.measureText(L.txt[i]).width + (L.big ? 4 : 1); }
    y += L.big ? 80 : 58;
  }
  c.restore();
}
export function nvHUD(c, clock, t, ff) {
  c.save(); c.strokeStyle = 'rgba(220,255,220,0.85)'; c.lineWidth = 5;
  for (const [x, y, sx, sy] of [[40, 40, 1, 1], [1240, 40, -1, 1], [40, 680, 1, -1], [1240, 680, -1, -1]]) { c.beginPath(); c.moveTo(x, y + sy * 60); c.lineTo(x, y); c.lineTo(x + sx * 60, y); c.stroke(); }
  if (Math.floor(t * 2) % 2 === 0) oval(c, 90, 90, 14, 14, '#ff2a2a');
  outlineText(c, 'REC', 150, 91, 34, '#ffffff', 'rgba(0,0,0,0.5)', 0.1, 'left');
  outlineText(c, clock, 1210, 91, 40, '#ffffff', 'rgba(0,0,0,0.5)', 0.1, 'right');
  outlineText(c, 'CAM 1 · COCINA', 80, 650, 26, '#dfffdf', 'rgba(0,0,0,0.5)', 0.1, 'left');
  if (ff) outlineText(c, '▶▶ x' + ff, 1200, 650, 34, '#ffffff', 'rgba(0,0,0,0.5)', 0.1, 'right');
  c.restore();
}
export function keyhole(c, k, cx = 640, cy = 360, s = 1) {
  c.save(); c.fillStyle = '#000'; c.beginPath(); c.rect(0, 0, 1280, 720);
  const r = 120 * s;
  c.moveTo(cx + r, cy - 60 * s); c.arc(cx, cy - 60 * s, r, 0, Math.PI * 2, true);
  c.moveTo(cx - 55 * s, cy + 20 * s); c.lineTo(cx - 110 * s, cy + 300 * s); c.lineTo(cx + 110 * s, cy + 300 * s); c.lineTo(cx + 55 * s, cy + 20 * s); c.closePath();
  c.fill('evenodd');
  const g = c.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 2.6); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.85)'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
  c.restore();
}
export function thought(c, k, t) {
  const a = c01(k / 0.1) * (1 - c01((k - 0.88) / 0.12));
  c.save(); c.globalAlpha = a; const sc = eo(k / 0.15); c.translate(930, 220); c.scale(sc, sc);
  for (const [x, y, r] of [[-170, 150, 14], [-130, 115, 22]]) oval(c, x, y, r, r, '#fff', 6);
  oval(c, 0, 0, 190, 120, '#fff', 8);
  // tubería
  c.save(); c.translate(-80, 0); c.rotate(-0.1); rr(c, -60, -18, 120, 36, 8); c.fillStyle = '#9aa3ad'; c.fill(); c.lineWidth = 6; c.strokeStyle = OL; c.stroke(); rr(c, 40, -28, 26, 56, 6); c.fill(); c.stroke(); rr(c, -66, -28, 26, 56, 6); c.fill(); c.stroke(); c.restore();
  // ratón
  c.save(); c.translate(80, 15); oval(c, 0, 0, 52, 34, '#a8a0a8', 6); oval(c, 40, -28, 18, 18, '#c8b8c8', 6); oval(c, 52, -8, 5, 5, OL); c.beginPath(); c.moveTo(-50, 5); c.quadraticCurveTo(-90, 40, -70, -30); c.lineWidth = 5; c.strokeStyle = OL; c.stroke(); c.restore();
  c.restore();
}
export function endCard(c, k, t) {
  const a = c01(k / 0.1);
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, 0, 1280, 720);
  c.translate(640, 330);
  outlineText(c, '¿QUIÉN ESTÁ DETRÁS', 0, -120, 64, '#ffffff', '#000', 0.14);
  outlineText(c, 'DE LA SEGUNDA PUERTA?', 0, -48, 64, '#ffffff', '#000', 0.14);
  const p = 1 + 0.05 * Math.sin(t * 6), sc = eo((k - 0.15) / 0.2) * p;
  c.save(); c.translate(0, 110); c.scale(sc, sc); c.rotate(-0.03);
  rr(c, -330, -64, 660, 128, 30); c.fillStyle = '#e81c2e'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#000'; c.stroke();
  outlineText(c, 'COMENTA "PARTE 2"', 0, 4, 66, '#ffffff', '#000', 0.12);
  c.restore();
  c.restore();
}
export function flashText(c, txt, k, col = '#ff3030') {
  const a = c01(k / 0.05) * (1 - c01((k - 0.7) / 0.3)); if (a <= 0) return;
  c.save(); c.globalAlpha = a; c.translate(640, 330); const s = lerp(1.4, 1, eo(k / 0.15)); c.scale(s, s); c.rotate(-0.04);
  outlineText(c, txt, 0, 0, 96, col, '#000', 0.12); c.restore();
}

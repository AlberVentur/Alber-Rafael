// 2D cartoon characters drawn on canvas (thick outline, cel shading)
const OL = '#1d1630';
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const lerp = (a, b, t) => a + (b - a) * t;

function fs(c) {
  const w = c.lineWidth, st = c.strokeStyle;
  c.lineWidth = w + 10; c.strokeStyle = 'rgba(215,165,145,0.55)'; c.stroke();
  c.lineWidth = w; c.strokeStyle = '#060303'; c.stroke(); c.strokeStyle = st;
}
function oval(c, x, y, rx, ry, fill, lw = 0, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (lw) { c.lineWidth = lw; c.strokeStyle = OL; c.stroke(); }
}
function star(c, x, y, r, rot) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = rot + i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.48 : r;
    c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  c.closePath(); c.fillStyle = '#ffd23a'; c.fill(); c.lineWidth = 9; c.strokeStyle = OL; c.lineJoin = 'round'; c.stroke();
  oval(c, x - r * 0.25, y - r * 0.3, r * 0.16, r * 0.12, '#fff8c8');
}
function limb(c, pts, w, col) {
  const path = () => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); if (pts.length === 3) c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); else c.lineTo(pts[1][0], pts[1][1]); };
  c.lineCap = 'round'; c.lineJoin = 'round';
  path(); c.lineWidth = w + 22; c.strokeStyle = OL; c.stroke();
  path(); c.lineWidth = w; c.strokeStyle = col; c.stroke();
}
function hand(c, x, y, r, open = 1, ang = 0) {
  c.save(); c.translate(x, y); c.rotate(ang);
  // fingers
  const n = 4;
  for (let i = 0; i < n; i++) {
    const a = -0.9 + i * 0.6, len = r * (0.55 + 0.55 * open);
    const fx = Math.cos(a - Math.PI / 2) * len, fy = Math.sin(a - Math.PI / 2) * len;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(fx, fy); c.lineCap = 'round';
    c.lineWidth = r * 0.42 + 16; c.strokeStyle = OL; c.stroke();
    c.lineWidth = r * 0.42; c.strokeStyle = '#261611'; c.stroke();
  }
  oval(c, 0, 0, r * 0.78, r * 0.72, '#261611', 9);
  c.restore();
}

// ---------- TOTO ----------
// o: {walk, bob, faceX, expr, blink, arms:{l:[x,y],r:[x,y]}, handOpen, cream, sweat, squash, legs:'stand'|'tip'|'run', mouthOpen}
export function drawToto(c, o) {
  const W = c.canvas.width, H = c.canvas.height;
  c.clearRect(0, 0, W, H);
  c.save(); c.scale(W / 1024, H / 1536);
  const sq = o.squash || 0, bob = o.bob || 0;
  c.translate(512, 1490); c.scale(1 + sq * 0.12, 1 - sq * 0.12); c.translate(-512, -1490);
  const [G, Gd, Gl] = o.col || ['#3aa35f', '#26784a', '#62c784'];
  const by = bob; // body offset
  // legs
  const w = o.walk || 0;
  const legA = Math.sin(w) * (o.legs === 'run' ? 70 : 34), legB = -legA;
  const lift = l => o.legs === 'stand' ? 0 : Math.max(0, Math.sin(l)) * (o.legs === 'run' ? 60 : 30);
  const legs = [[430, legA, lift(w)], [594, legB, lift(w + Math.PI)]];
  for (const [lx, dx, lf] of legs) {
    limb(c, [[lx, 1300 + by], [lx + dx * 0.6, 1460 - lf]], 70, '#2b3557');
    oval(c, lx + dx * 0.6 + (o.faceX || 0) * 0.25, 1478 - lf, 62, 30, '#f2f2f2', 10);
  }
  // body (hoodie)
  const bodyPath = () => {
    c.beginPath();
    c.moveTo(300, 1330 + by);
    c.bezierCurveTo(290, 1080 + by, 300, 760 + by, 512, 740 + by);
    c.bezierCurveTo(724, 760 + by, 734, 1080 + by, 724, 1330 + by);
    c.quadraticCurveTo(512, 1370 + by, 300, 1330 + by); c.closePath();
  };
  bodyPath(); c.fillStyle = G; c.fill();
  c.save(); bodyPath(); c.clip();
  c.fillStyle = Gd; c.beginPath(); c.ellipse(760, 1100 + by, 180, 420, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = Gl; c.beginPath(); c.ellipse(330, 950 + by, 50, 200, 0.1, 0, Math.PI * 2); c.fill();
  // waistband
  c.fillStyle = Gd; c.fillRect(280, 1290 + by, 470, 60);
  c.restore();
  bodyPath(); c.lineWidth = 14; c.strokeStyle = OL; c.stroke();
  // pocket
  c.beginPath(); c.moveTo(380, 1270 + by); c.lineTo(410, 1130 + by); c.lineTo(614, 1130 + by); c.lineTo(644, 1270 + by);
  c.lineWidth = 9; c.strokeStyle = OL; c.stroke();
  c.beginPath(); c.moveTo(300, 1292 + by); c.quadraticCurveTo(512, 1325 + by, 724, 1292 + by); c.lineWidth = 8; c.stroke();
  // hood collar behind head
  oval(c, 512, 790 + by, 210, 70, Gd, 12);
  // drawstrings
  for (const s of [-1, 1]) {
    c.beginPath(); c.moveTo(512 + s * 60, 820 + by); c.quadraticCurveTo(512 + s * 75 + Math.sin(w) * 8, 920 + by, 512 + s * 68, 1000 + by);
    c.lineWidth = 18; c.strokeStyle = OL; c.stroke(); c.lineWidth = 9; c.strokeStyle = '#f4f4f4'; c.stroke();
    oval(c, 512 + s * 68, 1010 + by, 12, 18, '#f4f4f4', 6);
  }
  // arms
  const arms = o.arms || { l: [330, 1180], r: [694, 1180] };
  const sh = { l: [330, 840 + by], r: [694, 840 + by] };
  for (const k of ['l', 'r']) {
    const [hx, hy] = arms[k], [sx, sy] = sh[k];
    const ex = (sx + hx) / 2 + (k === 'l' ? -60 : 60), ey = (sy + hy) / 2 + 30;
    limb(c, [[sx, sy], [ex, ey], [hx, hy]], 92, G);
    c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(ex, ey, hx, hy); c.lineWidth = 30; c.strokeStyle = o.col ? 'rgba(10,25,80,0.3)' : 'rgba(30,90,55,0.35)'; c.stroke();
  }
  // ---- head
  const hx = 512 + (o.headX || 0), hy = 430 + by * 0.8 + (o.headY || 0), R = 300;
  const fx = o.faceX || 0; // face turn offset (-1..1 mapped px)
  c.save(); c.translate(hx, hy); c.rotate(o.tilt || 0); c.translate(-hx, -hy);
  oval(c, hx, hy, R, R * 0.97, '#2a1914');
  c.save(); c.beginPath(); c.ellipse(hx, hy, R, R * 0.97, 0, 0, Math.PI * 2); c.clip();
  { const g = c.createRadialGradient(hx - 90 + fx * 0.3, hy - 110, 60, hx - 40 + fx * 0.3, hy - 40, R * 1.25);
    g.addColorStop(0, 'rgba(80,55,45,0.0)'); g.addColorStop(0.62, 'rgba(20,12,9,0.0)'); g.addColorStop(0.85, 'rgba(14,8,6,0.7)'); g.addColorStop(1, 'rgba(8,4,3,0.9)');
    c.fillStyle = g; c.fillRect(hx - R, hy - R, 2 * R, 2 * R); }
  c.fillStyle = 'rgba(140,110,100,0.45)'; c.beginPath(); c.ellipse(hx - 140, hy - 170, 90, 55, -0.6, 0, Math.PI * 2); c.fill();
  c.restore();
  oval(c, hx, hy, R, R * 0.97, null, 15);
  // ears (side)
  // hair curl
  if (o.curl !== false) {
  c.beginPath(); c.moveTo(hx - 10 + fx * 0.3, hy - R + 8); c.bezierCurveTo(hx - 40 + fx * 0.3, hy - R - 90, hx + 70 + fx * 0.3, hy - R - 110, hx + 50 + fx * 0.3, hy - R - 40);
  c.bezierCurveTo(hx + 35 + fx * 0.3, hy - R - 10, hx + 10, hy - R - 40, hx + 25, hy - R - 60);
  c.lineWidth = 13; c.strokeStyle = OL; c.lineCap = 'round'; c.stroke();
  }
  // blush
  const ex = hx + fx, ey = hy + 10;
  oval(c, ex - 165, ey + 95, 52, 24, 'rgba(170,60,70,0.28)');
  oval(c, ex + 165, ey + 95, 52, 24, 'rgba(170,60,70,0.28)');
  // eyes
  const expr = o.expr || 'normal', bl = o.blink || 0;
  for (const s of [-1, 1]) {
    const x = ex + s * 100, y = ey - 20;
    if (expr === 'stars') { star(c, x, y, 82, (o.t || 0) * 3 * s); continue; }
    if (expr === 'smug' && s > 0) {
      c.beginPath(); c.moveTo(x - 50, y + 5); c.quadraticCurveTo(x, y - 35, x + 50, y + 5);
      c.lineWidth = 26; c.strokeStyle = 'rgba(215,165,145,0.55)'; c.lineCap = 'round'; c.stroke(); c.lineWidth = 15; c.strokeStyle = '#060303'; c.stroke(); continue;
    }
    if (expr === 'strain') {

      c.beginPath(); c.moveTo(x - s * 45, y - 35); c.lineTo(x + s * 35, y); c.lineTo(x - s * 45, y + 35);
      c.lineWidth = 26; c.strokeStyle = 'rgba(215,165,145,0.55)'; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
      c.lineWidth = 16; c.strokeStyle = '#060303'; c.stroke(); continue;
    }
    if (expr === 'dizzy') {
      c.beginPath(); for (let i = 0; i < 60; i++) { const a = i * 0.35 + (o.t || 0) * 8 * s, r = i * 0.85; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
      c.lineWidth = 20; c.strokeStyle = 'rgba(215,165,145,0.55)'; c.stroke(); c.lineWidth = 11; c.strokeStyle = '#ffffff'; c.stroke(); continue;
    }
    if (expr === 'creepy') {
      oval(c, x, y, 60, 70, '#ffffff', 10);
      oval(c, x + (o.lookX || 0) * 14, y + 4, 11, 13, '#0a0612');
      oval(c, x + (o.lookX || 0) * 14 - 4, y - 2, 4, 4, '#ff3b3b');
      continue;
    }
    if (expr === 'cry') {
      c.beginPath(); c.moveTo(x - 48, y + 6); c.quadraticCurveTo(x, y - 30, x + 48, y + 6);
      c.lineWidth = 26; c.strokeStyle = 'rgba(215,165,145,0.55)'; c.lineCap = 'round'; c.stroke(); c.lineWidth = 15; c.strokeStyle = '#060303'; c.stroke();
      const tl = 60 + 140 * (((o.t || 0) * 1.7 + (s > 0 ? 0.4 : 0)) % 1);
      c.beginPath(); c.moveTo(x + s * 20, y + 20); c.quadraticCurveTo(x + s * 34, y + tl * 0.6, x + s * 26, y + tl);
      c.lineWidth = 34; c.strokeStyle = OL; c.stroke(); c.lineWidth = 22; c.strokeStyle = '#8fd8ff'; c.stroke();
      continue;
    }
    if (expr === 'scared') {
      oval(c, x, y, 62, 74, '#ffffff', 10);
      oval(c, x + (o.lookX || 0) * 20, y + 8, 16, 18, OL);
      continue;
    }
    const ry = 62 * (1 - bl * 0.92);
    if (ry > 10) oval(c, x, y, 52, ry + 8, '#ffffff');
    oval(c, x, y, 44, ry, '#1f1b48');
    if (ry > 10) {
      oval(c, x + (o.lookX || 0) * 10, y + ry * 0.25, 30, ry * 0.55, '#5b3fd6');
      oval(c, x - 12, y - ry * 0.35, 14, Math.min(16, ry * 0.3), '#ffffff');
      oval(c, x + 16, y + ry * 0.3, 7, Math.min(8, ry * 0.15), '#ffffff');
    }
    if (expr === 'sneaky' || expr === 'annoyed' || expr === 'angry' || expr === 'smug') { // heavy lids
      c.save(); c.beginPath(); c.ellipse(x, y, 52, 70, 0, 0, Math.PI * 2); c.clip();
      c.fillStyle = '#2a1914'; c.fillRect(x - 60, y - 80, 120, 70); c.restore();
      c.beginPath(); c.moveTo(x - 52, y - 8); c.lineTo(x + 52, y - 8); c.lineWidth = 11; c.strokeStyle = OL; c.lineCap = 'round'; c.stroke();
    }
  }
  // brows
  c.lineCap = 'round'; c.strokeStyle = OL; c.lineWidth = 16;
  for (const s of [-1, 1]) {
    const x = ex + s * 100, y = ey - 120;
    c.beginPath();
    if (expr === 'sneaky') { c.moveTo(x - s * 55, y + 18 * (s > 0 ? 1 : 0.2)); c.lineTo(x + s * 50, y - 6); }
    else if (expr === 'smug') { c.moveTo(x - 45, y + (s < 0 ? 10 : -30)); c.quadraticCurveTo(x, y + (s < 0 ? -5 : -55), x + 45, y + (s < 0 ? 15 : -25)); }
    else if (expr === 'angry') { c.moveTo(x - s * 55, y + 30); c.lineTo(x + s * 50, y - 10); }
    else if (expr === 'annoyed') { c.moveTo(x - 50, y + 5); c.lineTo(x + 50, y + 5); }
    else if (expr === 'strain') { c.moveTo(x - s * 55, y + 25); c.lineTo(x + s * 50, y - 15); }
    else if (expr === 'dizzy') { c.moveTo(x - 45, y - 25); c.quadraticCurveTo(x, y - 50, x + 45, y - 25); }
    else if (expr === 'creepy') { c.moveTo(x - s * 55, y + 10); c.lineTo(x + s * 50, y - 25); }
    else if (expr === 'cry' || expr === 'worried') { c.moveTo(x - s * 50, y - 5); c.quadraticCurveTo(x, y - 30, x + s * 50, y - 40); }
    else if (expr === 'scared') { c.moveTo(x - s * 50, y - 30); c.quadraticCurveTo(x, y - 55, x + s * 50, y - 20); }
    else if (expr === 'stars') { c.moveTo(x - 45, y - 30); c.quadraticCurveTo(x, y - 60, x + 45, y - 30); }
    else { c.moveTo(x - 40, y - 10); c.quadraticCurveTo(x, y - 30, x + 40, y - 10); }
    fs(c);
  }
  // mouth
  const mx = ex, my = ey + 110, mo = o.mouthOpen || 0;
  c.lineWidth = 12;
  if (expr === 'creepy') {
    c.beginPath(); c.moveTo(mx - 120, my - 40); c.quadraticCurveTo(mx, my + 70 + 30 * mo, mx + 120, my - 40); c.quadraticCurveTo(mx, my + 20, mx - 120, my - 40); c.closePath();
    c.fillStyle = '#f4f0e6'; c.fill(); c.lineWidth = 11; fs(c);
    c.beginPath(); for (let i = -4; i <= 4; i++) { const xx = mx + i * 24, yy = my - 5 + 0.0045 * (i * 24) * (i * 24) * -1 + 28; c.moveTo(xx, yy - 18); c.lineTo(xx, yy + 18); } c.lineWidth = 5; c.strokeStyle = OL; c.stroke();
  } else if (expr === 'cry') {
    const h = 40 + 40 * mo;
    c.beginPath(); c.moveTo(mx - 70, my + h * 0.6); c.quadraticCurveTo(mx, my - 30, mx + 70, my + h * 0.6); c.quadraticCurveTo(mx, my + h, mx - 70, my + h * 0.6); c.closePath();
    c.fillStyle = '#5a1f2e'; c.fill(); c.lineWidth = 11; fs(c);
  } else if (expr === 'worried') {
    c.beginPath(); c.moveTo(mx - 45, my + 8); for (let i = 1; i <= 6; i++) c.quadraticCurveTo(mx - 45 + i * 15 - 7, my + (i % 2 ? -8 : 14), mx - 45 + i * 15, my + 4); fs(c);
  } else if (expr === 'smug') {
    const h = 25 + 55 * mo;
    c.beginPath(); c.moveTo(mx - 85, my - 15); c.quadraticCurveTo(mx, my + 10, mx + 85, my - 25); c.quadraticCurveTo(mx + 50, my + h + 20, mx, my + h + 10); c.quadraticCurveTo(mx - 60, my + h, mx - 85, my - 15); c.closePath();
    c.fillStyle = '#5a1f2e'; c.fill(); c.save(); c.clip(); c.fillStyle = '#ffffff'; c.fillRect(mx - 90, my - 30, 180, 32); oval(c, mx, my + h + 10, 40, 24, '#ff6f7d'); c.restore(); c.lineWidth = 11; fs(c);
  } else if (expr === 'strain') {
    c.beginPath(); c.rect(mx - 60, my - 15, 120, 45); c.fillStyle = '#ffffff'; c.fill(); fs(c);
    c.beginPath(); c.moveTo(mx - 60, my + 7); c.lineTo(mx + 60, my + 7); for (const dx of [-30, 0, 30]) { c.moveTo(mx + dx, my - 15); c.lineTo(mx + dx, my + 30); } c.lineWidth = 6; fs(c);
  } else if ((expr === 'angry' || expr === 'annoyed') && mo > 0.05) {
    oval(c, mx, my + 10, 34, 8 + 30 * mo, '#5a1f2e', 11);
  } else if (expr === 'annoyed' || expr === 'angry') {
    c.beginPath(); c.moveTo(mx - 45, my + 12); c.quadraticCurveTo(mx, my - 6, mx + 45, my + 12); fs(c);
  } else if (expr === 'dizzy') {
    c.beginPath(); c.moveTo(mx - 50, my); for (let i = 1; i <= 8; i++) c.quadraticCurveTo(mx - 50 + i * 12.5 - 6, my + (i % 2 ? -14 : 14), mx - 50 + i * 12.5, my); fs(c);
  } else if (expr === 'scared' && mo > 0.05) {
    oval(c, mx, my + 10, 26 + 10 * mo, 10 + 50 * mo, '#5a1f2e', 11);
  } else if (expr === 'stars' || mo > 0.05) {
    const h = 30 + 60 * Math.max(mo, expr === 'stars' ? 0.8 : 0);
    c.beginPath(); c.moveTo(mx - 70, my - 10); c.quadraticCurveTo(mx, my - 20, mx + 70, my - 10);
    c.quadraticCurveTo(mx + 60, my + h, mx, my + h); c.quadraticCurveTo(mx - 60, my + h, mx - 70, my - 10); c.closePath();
    c.fillStyle = '#5a1f2e'; c.fill();
    c.save(); c.clip(); oval(c, mx, my + h, 45, 28, '#ff6f7d'); c.restore();
    c.beginPath(); c.moveTo(mx - 70, my - 10); c.quadraticCurveTo(mx, my - 20, mx + 70, my - 10);
    c.quadraticCurveTo(mx + 60, my + h, mx, my + h); c.quadraticCurveTo(mx - 60, my + h, mx - 70, my - 10); c.closePath(); fs(c);
  } else if (expr === 'sneaky') {
    c.beginPath(); c.moveTo(mx - 50, my + 5); c.quadraticCurveTo(mx + 10, my + 25, mx + 60, my - 18); fs(c);
  } else if (expr === 'scared') {
    c.beginPath(); c.moveTo(mx - 55, my + 10);
    for (let i = 1; i <= 6; i++) c.lineTo(mx - 55 + i * 18.3, my + 10 + (i % 2 ? -12 : 10));
    fs(c);
  } else {
    c.beginPath(); c.moveTo(mx - 45, my); c.quadraticCurveTo(mx, my + 30, mx + 45, my); fs(c);
  }
  // cream smudges
  if (o.cream) {
    const cr = (x, y, r) => { oval(c, x, y, r, r * 0.8, '#fff7f2', 7); oval(c, x - r * 0.3, y - r * 0.3, r * 0.25, r * 0.18, '#ffffff'); };
    cr(mx + 85, my + 15, 30); cr(mx - 95, my + 30, 22); cr(ex + 175, ey + 50, 26);
    oval(c, mx + 100, my - 5, 16, 12, '#ff5d73', 6);
  }
  // sweat
  if (o.sweat) {
    const sx = hx + R * 0.72, sy = hy - R * 0.45 + (o.sweat * 40);
    c.beginPath(); c.moveTo(sx, sy - 60); c.quadraticCurveTo(sx + 38, sy, sx, sy + 22); c.quadraticCurveTo(sx - 38, sy, sx, sy - 60);
    c.fillStyle = '#8fd8ff'; c.fill(); c.lineWidth = 9; c.strokeStyle = OL; c.stroke();
    oval(c, sx - 8, sy - 5, 7, 12, '#ffffff');
  }
  c.restore(); // tilt
  if (o.weight) {
    const wx = 512, wy = 1060 + (o.bob || 0);
    oval(c, wx, wy, 200, 200, '#3a3d48', 14); c.beginPath(); c.arc(wx, wy, 160, 0, 7); c.lineWidth = 10; c.strokeStyle = '#5a5e6c'; c.stroke();
    oval(c, wx, wy, 40, 40, '#1d1630'); c.fillStyle = '#ffffff'; c.font = '900 70px InterBlack, sans-serif'; c.textAlign = 'center'; c.fillText('25 kg', wx, wy + 120);
  }
  // hands last (in front)
  for (const k of ['l', 'r']) hand(c, arms[k][0], arms[k][1], 58, o.handOpen ?? 0.3, k === 'l' ? -0.4 : 0.4);
  c.restore();
}

// ---------- MOM (peeking) ----------
export function drawMom(c, o) {
  const W = c.canvas.width, H = c.canvas.height;
  c.clearRect(0, 0, W, H);
  c.save(); c.scale(W / 1024, H / 1536);
  const hx = 512, hy = 520, R = 290;
  // body (sweater)
  c.beginPath(); c.moveTo(230, 1536); c.bezierCurveTo(240, 1000, 300, 860, 512, 850); c.bezierCurveTo(724, 860, 784, 1000, 794, 1536); c.closePath();
  c.fillStyle = '#c45a8e'; c.fill(); c.lineWidth = 14; c.strokeStyle = OL; c.stroke();
  c.save(); c.clip(); c.fillStyle = '#9c3f6f'; c.beginPath(); c.ellipse(800, 1200, 200, 400, 0, 0, 7); c.fill(); c.restore();
  oval(c, 512, 870, 120, 40, '#a24a77', 10);
  // hair back
  c.beginPath(); c.moveTo(hx - R - 40, hy + 260); c.bezierCurveTo(hx - R - 90, hy - 560, hx + R + 90, hy - 560, hx + R + 40, hy + 260);
  c.quadraticCurveTo(hx, hy + 300, hx - R - 40, hy + 260); c.fillStyle = '#24160f'; c.fill(); c.lineWidth = 14; c.strokeStyle = OL; c.stroke();
  // face
  oval(c, hx, hy + 20, R * 0.9, R * 0.92, '#2a1914', 14);
  c.beginPath(); c.ellipse(hx, hy + 20, R * 0.9 + 9, R * 0.92 + 9, 0, 0, 7); c.lineWidth = 6; c.strokeStyle = 'rgba(200,150,130,0.45)'; c.stroke();
  // bangs
  c.beginPath(); c.moveTo(hx - R + 5, hy + 60); c.bezierCurveTo(hx - R - 20, hy - 500, hx + R + 20, hy - 500, hx + R - 5, hy + 60);
  c.quadraticCurveTo(hx + 200, hy - 120, hx + 30, hy - 100); c.quadraticCurveTo(hx - 170, hy - 70, hx - R + 5, hy + 60);
  c.fillStyle = '#2f1d14'; c.fill(); c.stroke();
  c.beginPath(); c.moveTo(hx - R + 5, hy + 60); c.quadraticCurveTo(hx - 170, hy - 70, hx + 30, hy - 100); c.quadraticCurveTo(hx + 200, hy - 120, hx + R - 5, hy + 60); c.lineWidth = 6; c.strokeStyle = 'rgba(200,150,130,0.5)'; c.stroke();
  c.beginPath(); c.moveTo(hx - 150, hy - 250); c.quadraticCurveTo(hx + 10, hy - 320, hx + 160, hy - 240); c.lineWidth = 18; c.strokeStyle = 'rgba(170,130,115,0.65)'; c.stroke();
  for (const dx of [-215, 215]) { c.beginPath(); c.moveTo(hx + dx * 1.35, hy + 40); c.quadraticCurveTo(hx + dx * 1.3, hy - 120, hx + dx * 0.9, hy - 230); c.lineWidth = 8; c.strokeStyle = 'rgba(150,115,100,0.5)'; c.stroke(); }
  // eyes (suspicious)
  const sus = o.sus ?? 1, ey = hy + 60;
  for (const s of [-1, 1]) {
    if (o.strain) { const x = hx + s * 95; c.beginPath(); c.moveTo(x - s * 42, ey - 30); c.lineTo(x + s * 32, ey); c.lineTo(x - s * 42, ey + 30); c.lineWidth = 15; c.lineCap = 'round'; c.lineJoin = 'round'; fs(c); continue; }
    const x = hx + s * 95 + (o.lookX || 0) * 14;
    if (o.closed) { c.beginPath(); c.moveTo(x - 44, ey + 5); c.quadraticCurveTo(x, ey + 30, x + 44, ey + 5); c.lineWidth = 13; c.lineCap = 'round'; fs(c); continue; }
    if (o.wide) { oval(c, x, ey, 50, 64, '#ffffff'); oval(c, x, ey + 4, 24, 26, '#1f1b48'); oval(c, x - 6, ey - 6, 8, 8, '#fff'); c.beginPath(); c.ellipse(x, ey, 50, 64, 0, 0, 7); c.lineWidth = 11; fs(c); continue; }
    oval(c, x, ey, 48, 62, '#ffffff'); oval(c, x, ey, 40, 54, '#1f1b48'); oval(c, x, ey + 12, 26, 28, '#5b3fd6'); oval(c, x - 10, ey - 14, 12, 12, '#fff');
    c.save(); c.beginPath(); c.ellipse(x, ey, 50, 62, 0, 0, 7); c.clip(); c.fillStyle = '#2a1914';
    c.fillRect(x - 60, ey - 80, 120, 50 + 30 * sus); c.restore();
    c.beginPath(); c.moveTo(x - 46, ey - 28 + 30 * sus); c.lineTo(x + 46, ey - 28 + 30 * sus); c.lineWidth = 11; c.strokeStyle = OL; c.lineCap = 'round'; fs(c);
    // lashes
    c.beginPath(); c.moveTo(x + s * 44, ey - 28 + 30 * sus); c.lineTo(x + s * 62, ey - 40 + 30 * sus); fs(c);
  }
  // brows: one raised
  c.lineWidth = 15;
  if (o.browFlat !== undefined) { const b = o.browFlat; for (const s2 of [-1, 1]) { c.beginPath(); c.moveTo(hx + s2 * 150, ey - 85 - 20 * b); c.lineTo(hx + s2 * 45, ey - 60 + 25 * b * 0 - (o.worry ? 30 : 0)); fs(c); } }
  else {
  c.beginPath(); c.moveTo(hx - 150, ey - 75); c.lineTo(hx - 45, ey - 55); fs(c);
  c.beginPath(); c.moveTo(hx + 45, ey - 95 - 25 * (o.brow || 1)); c.quadraticCurveTo(hx + 100, ey - 120 - 30 * (o.brow || 1), hx + 150, ey - 95); fs(c);
  }
  oval(c, hx - 160, ey + 110, 46, 20, 'rgba(170,60,70,0.26)'); oval(c, hx + 160, ey + 110, 46, 20, 'rgba(170,60,70,0.26)');
  // mouth
  const mo = o.mouthOpen || 0;
  if (o.strain) { c.beginPath(); c.rect(hx - 55, ey + 130, 110, 40); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 10; fs(c); c.beginPath(); c.moveTo(hx - 55, ey + 150); c.lineTo(hx + 55, ey + 150); c.lineWidth = 5; fs(c); }
  else if (o.smile && mo <= 0.05) { c.beginPath(); c.moveTo(hx - 70, ey + 135); c.quadraticCurveTo(hx, ey + 195, hx + 70, ey + 135); c.lineWidth = 13; fs(c); }
  else if (o.smile) { c.beginPath(); c.moveTo(hx - 70, ey + 130); c.quadraticCurveTo(hx, ey + 170 + 50 * mo, hx + 70, ey + 130); c.closePath(); c.fillStyle = '#5a1f2e'; c.fill(); c.lineWidth = 11; fs(c); }
  else if (o.smug) { c.beginPath(); c.moveTo(hx - 70, ey + 130); c.quadraticCurveTo(hx, ey + 200 + 20 * mo, hx + 70, ey + 130); c.closePath(); c.fillStyle = '#5a1f2e'; c.fill(); c.lineWidth = 11; fs(c); }
  else if (mo > 0.05) { oval(c, hx + 10, ey + 150, 30, 12 + 36 * mo, '#5a1f2e', 11); }
  else { c.beginPath(); c.moveTo(hx - 40, ey + 150); c.lineTo(hx + 50, ey + 145); c.lineWidth = 12; c.stroke(); }
  c.restore();
}

export function drawMomHand(c) {
  const W = c.canvas.width, H = c.canvas.height; c.clearRect(0, 0, W, H);
  c.save(); c.scale(W / 256, H / 256);
  for (let i = 0; i < 4; i++) {
    const y = 60 + i * 42;
    c.beginPath(); c.moveTo(60, y); c.lineTo(170, y + 4); c.lineCap = 'round';
    c.lineWidth = 44; c.strokeStyle = OL; c.stroke(); c.lineWidth = 30; c.strokeStyle = '#261611'; c.stroke();
  }
  c.restore();
}

// ---------- POV hands ----------
export function drawPOV(c, o) {
  const W = c.canvas.width, H = c.canvas.height; c.clearRect(0, 0, W, H);
  c.save(); c.scale(W / 1024, H / 1024);
  const reach = o.reach || 0, grab = o.grab || 0;
  const PC = o.col || ['#3aa35f', '#26784a'];
  for (const s of (o.one ? [1] : [-1, 1])) {
    const bx = 512 + s * 520, byy = 1150;
    const hx = 512 + s * lerp(330, 150, reach), hy = lerp(900, 430, reach);
    limb(c, [[bx, byy], [lerp(bx, hx, 0.5) + s * 40, lerp(byy, hy, 0.5) + 40], [hx, hy + 60]], 190, PC[0]);
    c.beginPath(); c.moveTo(bx, byy); c.quadraticCurveTo(lerp(bx, hx, 0.5) + s * 40, lerp(byy, hy, 0.5) + 40, hx, hy + 60);
    c.lineWidth = 60; c.strokeStyle = 'rgba(10,25,80,0.3)'; c.stroke();
    // cuff
    oval(c, hx, hy + 70, 105, 50, PC[1], 12, s * 0.3);
    // hand
    c.save(); c.translate(hx, hy); c.rotate(s * 0.35);
    oval(c, 0, 0, 92, 82, '#261611', 12);
    for (let i = 0; i < 4; i++) {
      const a = -1.0 + i * 0.62 - s * 0.1, len = lerp(150, 70, grab);
      const fx = Math.cos(a - Math.PI / 2) * len, fy = Math.sin(a - Math.PI / 2) * len;
      c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(fx * 0.6, fy * 0.7 - 10, fx, fy + grab * 40); c.lineCap = 'round';
      c.lineWidth = 64; c.strokeStyle = OL; c.stroke(); c.lineWidth = 44; c.strokeStyle = '#261611'; c.stroke();
      if (o.cream && grab > 0.5) oval(c, fx, fy + grab * 40, 22, 16, '#fff7f2', 6);
    }
    // thumb
    c.beginPath(); c.moveTo(-s * 50, 10); c.lineTo(-s * 120, -40 + grab * 20); c.lineWidth = 66; c.strokeStyle = OL; c.stroke(); c.lineWidth = 46; c.strokeStyle = '#261611'; c.stroke();
    oval(c, 0, 0, 92, 82, '#261611', 12);
    c.restore();
  }
  c.restore();
}

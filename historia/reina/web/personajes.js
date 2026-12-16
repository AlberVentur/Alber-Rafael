// Personajes (estilo plano con sombreado suave). Cada uno se dibuja con los pies en (0,0); la cabeza ronda y = -470.
// a = {x, y, s (escala), f (1 mira a la derecha, -1 izquierda), expr, habla, pose, item, camina, t}
const NEGRO = '#0c0b10';
function sombraPiso(w) { x.save(); x.fillStyle = 'rgba(0,0,0,.28)'; x.beginPath(); x.ellipse(0, 4, w, w * .16, 0, 0, 7); x.fill(); x.restore(); }
function mano(px, py, r = 17) { x.fillStyle = NEGRO; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
function brazo(ax, ay, bx, by, curva = 0, ancho = 11) {
  x.strokeStyle = NEGRO; x.lineWidth = ancho; x.lineCap = 'round';
  x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2 + curva, (ay + by) / 2 + Math.abs(curva) * .3, bx, by); x.stroke();
  mano(bx, by);
}
function cabezaNegra(r) {
  const g = x.createRadialGradient(-r * .35, -r * .45, r * .05, 0, 0, r * 1.05);
  g.addColorStop(0, '#45434f'); g.addColorStop(.35, '#16151c'); g.addColorStop(1, '#040406');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,.16)'; x.beginPath(); x.ellipse(-r * .38, -r * .52, r * .24, r * .12, -.6, 0, 7); x.fill();
}
// ojos con expresión
function ojos(r, expr, t, sem, mira = 0, pest = false) {
  const p = (t + sem) % 4.1, parp = p < .13 ? Math.abs(p - .065) / .065 : 1;
  x.save(); x.lineCap = 'round';
  for (const s of [-1, 1]) {
    const ex = s * r * .36 + mira * r * .1, ey = -r * .04, rw = r * .2;
    x.strokeStyle = '#fff'; x.fillStyle = '#fff';
    if (expr === 'feliz' || expr === 'cerrados' || parp < .25 && expr !== 'amor') {            // arcos cerrados
      x.lineWidth = r * .07; x.beginPath();
      if (expr === 'feliz') x.arc(ex, ey + r * .06, rw * .8, Math.PI * 1.1, Math.PI * 1.9); else { x.moveTo(ex - rw, ey); x.lineTo(ex + rw, ey); }
      x.stroke(); continue;
    }
    if (expr === 'amor') {                                               // ojos de corazón
      const k = 1 + .08 * Math.sin(t * 6); x.save(); x.translate(ex, ey); x.scale(k, k); x.fillStyle = '#ff6b9a';
      x.beginPath(); x.moveTo(0, rw * .9); x.bezierCurveTo(-rw * 1.6, -rw * .2, -rw * .7, -rw * 1.3, 0, -rw * .35); x.bezierCurveTo(rw * .7, -rw * 1.3, rw * 1.6, -rw * .2, 0, rw * .9); x.fill(); x.restore();
      continue;
    }
    let rh = rw * .85 * parp, corte = .45, incl = 0;
    if (expr === 'sorpresa') { rh = rw * 1.15 * parp; corte = 0; }
    if (expr === 'enojada') { corte = .55; incl = s * -.3; }
    if (expr === 'triste') { corte = .4; incl = s * .28; }
    if (expr === 'normal') corte = .2;
    x.beginPath(); x.ellipse(ex, ey, rw, rh, 0, 0, 7); x.fill();
    // párpado
    x.fillStyle = NEGRO; x.save(); x.translate(ex, ey); x.rotate(incl); x.fillRect(-rw * 1.4, -rh * 1.6, rw * 2.8, rh * (.6 + corte * 2)); x.restore();
    // pupila
    const pr = expr === 'sorpresa' ? rw * .3 : rw * .5;
    x.beginPath(); x.arc(ex + mira * rw * .35, ey + rh * (corte ? .25 : 0), pr, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.arc(ex + mira * rw * .35 - pr * .35, ey + rh * (corte ? .1 : -.1), pr * .3, 0, 7); x.fill();
    // línea del párpado / pestañas
    x.strokeStyle = '#fff'; x.lineWidth = r * .035;
    x.save(); x.translate(ex, ey); x.rotate(incl);
    const ly = expr === 'sorpresa' ? -rh - r * .08 : -rh * (1 - corte * 2) - 2;
    x.beginPath(); x.moveTo(-rw * 1.1, ly); x.lineTo(rw * 1.1, ly - s * rw * .12); x.stroke();
    if (pest) { x.lineWidth = r * .028; for (let k = 0; k < 3; k++) { const px = s * rw * (.45 + k * .3); x.beginPath(); x.moveTo(px, ly - s * rw * .06 * k); x.lineTo(px + s * r * .06, ly - r * .08 - s * rw * .06 * k); x.stroke(); } }
    x.restore();
  }
  if (expr === 'amor' || expr === 'sonrojo') { x.fillStyle = 'rgba(255,110,150,.45)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(s * r * .55, r * .32, r * .17, r * .08, 0, 0, 7); x.fill(); } }
  if (expr === 'triste' && Math.sin(t * 2) > .3) { x.fillStyle = '#9fd8ff'; x.beginPath(); x.ellipse(r * .4, r * .3 + ((t * 40) % 30), 5, 8, 0, 0, 7); x.fill(); }
  x.restore();
}
// cabeza completa con balanceo al hablar
function cabezaCon(a, r, pest, sem) {
  const bob = a.habla ? Math.abs(Math.sin(a.t * 11)) * 5 + Math.sin(a.t * 4.3) * 2 : 0;
  x.translate(0, -bob); x.rotate(a.habla ? Math.sin(a.t * 3.1) * .03 : Math.sin(a.t * .9) * .015);
  cabezaNegra(r); ojos(r, a.expr || 'picara', a.t, sem, a.mira ?? .3, pest);
}
function piernas(a, sep = 30, largo = 205, y0 = -205) {
  const ca = a.camina ? Math.sin(a.t * 9) * .35 : 0;
  x.strokeStyle = NEGRO; x.lineWidth = 12; x.lineCap = 'round';
  for (const [s, f] of [[-1, ca], [1, -ca]]) {
    const px = s * sep, fx = px + Math.sin(f) * largo, fy = y0 + Math.cos(f) * largo;
    x.beginPath(); x.moveTo(px, y0); x.lineTo(fx, fy); x.stroke();
    x.fillStyle = NEGRO; x.beginPath(); x.ellipse(fx + 14, fy + 2, 26, 12, 0, 0, 7); x.fill();
  }
}
// ---- pan con la estrella
function pan(px, py, s = 1, estrella = true, partido = false) {
  x.save(); x.translate(px, py); x.scale(s, s);
  const g = x.createLinearGradient(0, -40, 0, 40); g.addColorStop(0, '#f2b35c'); g.addColorStop(1, '#a8621f');
  x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, 62, 36, 0, 0, 7); x.fill();
  x.strokeStyle = '#7a4214'; x.lineWidth = 4; for (const k of [-25, 0, 25]) { x.beginPath(); x.moveTo(k - 10, -20); x.lineTo(k + 10, 6); x.stroke(); }
  if (estrella) { x.fillStyle = '#fff3c4'; estrellaForma(28, -12, 11); x.fill(); }
  if (partido) { x.fillStyle = '#fbe6b4'; x.beginPath(); x.ellipse(0, 0, 10, 34, 0, 0, 7); x.fill(); x.fillStyle = '#ffd34d'; x.strokeStyle = '#b98a1a'; x.lineWidth = 4; x.beginPath(); x.arc(0, 4, 13, 0, 7); x.stroke(); x.fillStyle = '#7fe0d4'; x.beginPath(); x.arc(0, -10, 6, 0, 7); x.fill(); }
  x.restore();
}
function estrellaForma(cx, cy, r) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); }
function espada(px, py, ang, largo = 380) {
  x.save(); x.translate(px, py); x.rotate(ang);
  const hg = x.createLinearGradient(0, -11, 0, 11); hg.addColorStop(0, '#f6f8fc'); hg.addColorStop(.5, '#b4bccb'); hg.addColorStop(1, '#6f7788');
  x.fillStyle = hg; x.beginPath(); x.moveTo(28, -11); x.lineTo(largo, -7); x.lineTo(largo + 34, 0); x.lineTo(largo, 7); x.lineTo(28, 11); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2; x.beginPath(); x.moveTo(40, -2); x.lineTo(largo, -1); x.stroke();
  const og = x.createLinearGradient(0, -40, 0, 40); og.addColorStop(0, '#ffe08a'); og.addColorStop(1, '#b07a1e');
  x.fillStyle = og; x.beginPath(); x.roundRect(14, -42, 18, 84, 8); x.fill();
  x.fillStyle = '#2bb5a6'; x.beginPath(); x.moveTo(23, -12); x.lineTo(32, 0); x.lineTo(23, 12); x.lineTo(14, 0); x.fill();
  x.fillStyle = '#6a3e1a'; x.beginPath(); x.roundRect(-50, -9, 64, 18, 6); x.fill();
  x.fillStyle = og; x.beginPath(); x.arc(-56, 0, 13, 0, 7); x.fill();
  x.restore();
}

// ================= TÚ: sudadera naranja =================
function tu(a) {
  x.save(); x.translate(a.x, a.y); x.scale(a.s * (a.f || 1), a.s); sombraPiso(110);
  piernas(a, 28, 200, -200);
  const resp = Math.sin(a.t * 2.2) * 2.5, rev = a.pose === 'reverencia' ? .35 : 0;
  x.save(); x.translate(0, -200); x.rotate(rev); x.translate(0, 200 + resp);
  // capucha detrás del cuello
  x.fillStyle = '#c2441f'; x.beginPath(); x.ellipse(0, -400, 70, 30, 0, 0, 7); x.fill();
  const g = x.createLinearGradient(-110, 0, 110, 0); g.addColorStop(0, '#d9532c'); g.addColorStop(.45, '#f57a46'); g.addColorStop(1, '#c4441f');
  x.fillStyle = g; x.beginPath(); x.roundRect(-105, -405, 210, 220, [55, 55, 24, 24]); x.fill();
  x.fillStyle = 'rgba(0,0,0,.12)'; x.beginPath(); x.roundRect(-105, -220, 210, 35, 14); x.fill();
  x.strokeStyle = '#b8401d'; x.lineWidth = 5; x.beginPath(); x.roundRect(-60, -300, 120, 62, 16); x.stroke();
  x.strokeStyle = '#f6e7d8'; x.lineWidth = 4; x.beginPath(); x.moveTo(-18, -398); x.lineTo(-22, -330); x.moveTo(18, -398); x.lineTo(22, -330); x.stroke();
  x.fillStyle = '#f6e7d8'; x.beginPath(); x.arc(-22, -328, 5, 0, 7); x.arc(22, -328, 5, 0, 7); x.fill();
  if (a.harina) { x.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(-80 + (i * 37) % 160, -380 + (i * 53) % 180, 4 + i % 4, 0, 7); x.fill(); } }
  poseBrazos(a, -100, -385, 100, -385, 'tu');
  // cuello + cabeza
  x.fillStyle = NEGRO; x.fillRect(-10, -440, 20, 45);
  x.save(); x.translate(0, -505); cabezaCon(a, 82, false, .7); x.restore();
  if (a.corona) { x.save(); x.translate(0, -590); x.scale(.65, .65); corona(0, 0); x.restore(); }
  if (a.gorro) { x.save(); x.translate(0, -590); x.fillStyle = '#f7f4ee'; x.beginPath(); x.ellipse(0, -30, 70, 50, 0, 0, 7); x.fill(); x.fillRect(-50, -20, 100, 40); x.restore(); }
  x.restore(); x.restore();
}
// brazos según pose (coordenadas locales). Dibuja también el objeto que sostiene.
function poseBrazos(a, lx, ly, rx, ry, quien) {
  const p = a.pose || 'reposo', t = a.t, osc = Math.sin(t * 2) * 4;
  const caminar = a.camina ? Math.sin(a.t * 9) * 30 : 0;
  if (p === 'ofrece') { brazo(lx, ly, -125, -230 + osc, -20); brazo(rx, ry, 190, -330, 30); if (a.item === 'pan') pan(215, -360, .9); }
  else if (p === 'amasa') { const k = Math.sin(t * 6) * 18; brazo(lx, ly, -40, -250 + k, -30); brazo(rx, ry, 60, -250 - k, 30); }
  else if (p === 'brazos_arriba') { brazo(lx, ly, -170, -560 + osc, -20); brazo(rx, ry, 170, -560 - osc, 20); }
  else if (p === 'saluda') { brazo(lx, ly, -125, -230, -20); brazo(rx, ry, 180, -560 + Math.sin(t * 9) * 25, 20); }
  else if (p === 'espada') { brazo(lx, ly, -130, -240 + osc, -25); brazo(rx, ry, 150, -250, 20); espada(150, -250, 1.05 + Math.sin(t * 1.3) * .02, quien === 'reina' ? 340 : 300); mano(150, -250); }
  else if (p === 'apunta') { brazo(lx, ly, -130, -240, -25); brazo(rx, ry, 215, -370, 10); espada(215, -370, -.12 + Math.sin(t * 2) * .02, 360); mano(215, -370); }
  else if (p === 'sostiene') { brazo(lx, ly, -40, -300, -40); brazo(rx, ry, 60, -300, 40); if (a.item === 'pan') pan(10, -320, .9, a.estrella !== false, a.partido); if (a.item === 'bandeja') { x.fillStyle = '#c9c4bd'; x.beginPath(); x.ellipse(10, -310, 120, 20, 0, 0, 7); x.fill(); pan(-30, -340, .6); pan(50, -345, .6); } if (a.item === 'regalo') { x.fillStyle = '#d4485a'; x.fillRect(-50, -380, 110, 90); x.fillStyle = '#ffd34d'; x.fillRect(-5, -380, 20, 90); x.fillRect(-50, -342, 110, 16); } }
  else if (p === 'pregunta') { brazo(lx, ly, -170, -330 + osc, -30); brazo(rx, ry, 170, -330 - osc, 30); }
  else if (p === 'agarrado') { brazo(lx, ly, -90, -200, -10); brazo(rx, ry, 90, -200, 10); }
  else if (p === 'baila') { brazo(lx, ly, -140, -420, -10); brazo(rx, ry, 160, -330, 20); }
  else if (p === 'mano_corazon') { brazo(lx, ly, -125, -230 + osc, -20); brazo(rx, ry, 20, -330, 40); }
  else if (p === 'lanza') { brazo(lx, ly, -125, -230 + osc, -20); brazo(rx, ry, 140, -300, 20); lanza(140, -300); }
  else if (p === 'senala') { brazo(lx, ly, -125, -230 + osc, -20); brazo(rx, ry, 230, -420, 10); }
  else { brazo(lx, ly, -125 - caminar * .3, -225 + osc, -22); brazo(rx, ry, 125 + caminar * .3, -225 - osc, 22); if (a.item === 'pan') pan(140, -215, .8); }
}
function lanza(px, py) {
  x.save(); x.strokeStyle = '#6b4423'; x.lineWidth = 9; x.beginPath(); x.moveTo(px, py + 230); x.lineTo(px, py - 330); x.stroke();
  x.fillStyle = '#d7dce5'; x.beginPath(); x.moveTo(px, py - 400); x.lineTo(px + 18, py - 335); x.lineTo(px - 18, py - 335); x.fill(); x.restore();
}

// ================= REINA =================
function reina(a) {
  x.save(); x.translate(a.x, a.y); x.scale(a.s * (a.f || 1), a.s); sombraPiso(190);
  const t = a.t, resp = Math.sin(t * 2 + 1) * 2.5, r = 80, hy = -515 + resp;
  if (a.capa) { capa(a, hy); x.restore(); return; }
  // cabello de atrás (mechones en varios tonos)
  pelo(t, hy, r, 'atras');
  // vestido
  x.save(); x.translate(0, resp);
  const vg = x.createLinearGradient(-230, 0, 230, 0); vg.addColorStop(0, '#0d4643'); vg.addColorStop(.3, '#1a7570'); vg.addColorStop(.55, '#238a83'); vg.addColorStop(1, '#0c3f3c');
  x.fillStyle = vg; x.beginPath(); x.moveTo(-70, -395); x.lineTo(70, -395); x.lineTo(80, -250);
  x.bezierCurveTo(150, -170, 215, -80, 235, 0); x.lineTo(-235, 0); x.bezierCurveTo(-215, -80, -150, -170, -80, -250); x.closePath(); x.fill();
  // panel central crema iluminado
  const pg = x.createLinearGradient(0, -250, 0, 0); pg.addColorStop(0, '#fff6dc'); pg.addColorStop(1, '#e8c98a');
  x.fillStyle = pg; x.beginPath(); x.moveTo(-34, -250); x.lineTo(34, -250); x.bezierCurveTo(60, -150, 90, -60, 105, 0); x.lineTo(-105, 0); x.bezierCurveTo(-90, -60, -60, -150, -34, -250); x.fill();
  // bordes dorados y florecitas
  x.strokeStyle = '#e2b450'; x.lineWidth = 5;
  for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * 34, -250); x.bezierCurveTo(s * 60, -150, s * 90, -60, s * 105, 0); x.stroke(); x.beginPath(); x.moveTo(s * 58, -250); x.bezierCurveTo(s * 100, -150, s * 150, -70, s * 170, 0); x.stroke(); }
  for (let i = 0; i < 5; i++) { const yy = -215 + i * 45; flor(0, yy, 9, '#c9692a'); for (const s of [-1, 1]) flor(s * (46 + i * 13), yy - 6, 8, '#f0c05a'); }
  x.fillStyle = '#e2b450'; x.fillRect(-236, -14, 472, 14); x.fillStyle = '#fff6dc'; for (let k = -220; k <= 220; k += 22) { x.beginPath(); x.arc(k, -7, 4, 0, 7); x.fill(); }
  // corpiño, mangas abullonadas, cinturón
  const cg = x.createLinearGradient(-75, 0, 75, 0); cg.addColorStop(0, '#11524e'); cg.addColorStop(.5, '#1f8079'); cg.addColorStop(1, '#0f4744');
  x.fillStyle = cg; x.beginPath(); x.roundRect(-72, -400, 144, 160, [40, 40, 10, 10]); x.fill();
  for (const s of [-1, 1]) { const mg = x.createRadialGradient(s * 82, -392, 5, s * 82, -380, 50); mg.addColorStop(0, '#3fb3a8'); mg.addColorStop(1, '#0f4a46'); x.fillStyle = mg; x.beginPath(); x.ellipse(s * 82, -378, 42, 46, 0, 0, 7); x.fill(); }
  x.fillStyle = '#f3ead6'; x.beginPath(); x.moveTo(-46, -398); x.quadraticCurveTo(0, -360, 46, -398); x.quadraticCurveTo(0, -375, -46, -398); x.fill();
  x.strokeStyle = '#e2b450'; x.lineWidth = 5; x.beginPath(); x.moveTo(-48, -394); x.lineTo(0, -320); x.lineTo(48, -394); x.stroke();
  gema(0, -330, 13);
  const bg = x.createLinearGradient(0, -262, 0, -238); bg.addColorStop(0, '#ffe08a'); bg.addColorStop(1, '#b07a1e');
  x.fillStyle = bg; x.beginPath(); x.roundRect(-80, -262, 160, 24, 10); x.fill(); gema(0, -250, 13);
  poseBrazos(a, -95, -370, 95, -370, 'reina');
  x.restore();
  // cuello y cabeza
  x.fillStyle = NEGRO; x.fillRect(-9, hy + 60, 18, 70);
  x.save(); x.translate(0, hy); cabezaCon(a, r, true, 1.9);
  for (const s of [-1, 1]) { x.fillStyle = '#e2b450'; x.beginPath(); x.arc(s * r * .97, 26, 6, 0, 7); x.fill(); x.fillStyle = '#f3ead6'; x.beginPath(); x.ellipse(s * r * .97, 44, 6, 11, 0, 0, 7); x.fill(); }
  pelo(t, 0, r, 'frente');
  if (!a.sinCorona) corona(0, -r * 1.02, a.harina);
  if (a.harina) { x.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(-50 + (i * 29) % 100, -60 + (i * 41) % 70, 3 + i % 4, 0, 7); x.fill(); } }
  x.restore();
  x.restore();
}
function flor(px, py, r, col) { x.fillStyle = col; for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3; x.beginPath(); x.ellipse(px + Math.cos(an) * r * .6, py + Math.sin(an) * r * .6, r * .45, r * .25, an, 0, 7); x.fill(); } x.fillStyle = '#fff3c4'; x.beginPath(); x.arc(px, py, r * .25, 0, 7); x.fill(); }
function gema(px, py, r) {
  x.fillStyle = '#2bb5a6'; x.beginPath(); x.moveTo(px, py - r); x.lineTo(px + r * .8, py); x.lineTo(px, py + r); x.lineTo(px - r * .8, py); x.fill();
  x.fillStyle = '#9ff0e4'; x.beginPath(); x.moveTo(px, py - r); x.lineTo(px + r * .8, py); x.lineTo(px, py); x.fill();
  x.strokeStyle = '#e2b450'; x.lineWidth = 3; x.beginPath(); x.moveTo(px, py - r - 2); x.lineTo(px + r * .8 + 2, py); x.lineTo(px, py + r + 2); x.lineTo(px - r * .8 - 2, py); x.closePath(); x.stroke();
}
function corona(px, py, harina) {
  x.save(); x.translate(px, py);
  const cg = x.createLinearGradient(0, -70, 0, 10); cg.addColorStop(0, '#ffe58a'); cg.addColorStop(1, '#c48a22');
  x.fillStyle = cg; x.shadowColor = 'rgba(255,200,80,.6)'; x.shadowBlur = 14;
  x.beginPath(); x.moveTo(-72, 8); x.lineTo(-80, -42); x.lineTo(-45, -16); x.lineTo(-22, -62); x.lineTo(0, -24); x.lineTo(22, -62); x.lineTo(45, -16); x.lineTo(80, -42); x.lineTo(72, 8); x.closePath(); x.fill();
  x.shadowBlur = 0; x.fillStyle = '#ffe58a'; for (const [cx, cy] of [[-80, -42], [-22, -62], [22, -62], [80, -42]]) { x.beginPath(); x.arc(cx, cy, 7, 0, 7); x.fill(); }
  gema(0, -16, 16);
  if (harina) { x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(-30, -20, 24, 10, .2, 0, 7); x.ellipse(36, -8, 18, 8, -.3, 0, 7); x.fill(); }
  x.restore();
}
function pelo(t, hy, r, capa) {
  const tonos = ['#9c3416', '#b9461f', '#cf5a28', '#e0703a'];
  if (capa === 'atras') {
    x.save(); x.translate(0, hy);
    x.fillStyle = tonos[0];
    x.beginPath(); x.moveTo(-r * 1.2, -r * .4);
    for (let i = 0; i <= 14; i++) { const k = i / 14; x.lineTo(-r * 1.3 - Math.sin(k * 8 + t * 1.4) * 12 - k * 40, k * 330); }
    x.lineTo(r * 1.3 + 40, 330);
    for (let i = 14; i >= 0; i--) { const k = i / 14; x.lineTo(r * 1.3 + Math.sin(k * 8 + t * 1.4 + 1) * 12 + k * 40, k * 330); }
    x.closePath(); x.fill();
    x.lineCap = 'round';
    for (let m = 0; m < 16; m++) {
      const s = m < 8 ? -1 : 1, i = m % 8, bx = s * (r * .9 + i * 9);
      x.strokeStyle = tonos[1 + (m % 3)]; x.lineWidth = 9;
      x.beginPath(); x.moveTo(bx, -r * .3);
      for (let k = 0; k <= 1.001; k += .1) x.lineTo(bx + s * (k * 40 + Math.sin(k * 7 + i + t * 1.4) * 10), -r * .3 + k * (300 + i * 6));
      x.stroke();
    }
    x.restore(); return;
  }
  // frente: flequillo con raya y mechones a los lados de la cara
  x.fillStyle = tonos[2];
  x.beginPath(); x.moveTo(-r * 1.05, r * .1); x.quadraticCurveTo(-r * 1.15, -r * 1.22, 0, -r * 1.06); x.quadraticCurveTo(r * 1.15, -r * 1.22, r * 1.05, r * .1);
  x.quadraticCurveTo(r * .75, -r * .85, r * .15, -r * .6); x.quadraticCurveTo(-r * .5, -r * .95, -r * 1.05, r * .1); x.fill();
  x.strokeStyle = tonos[3]; x.lineWidth = 4; x.lineCap = 'round';
  for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(i * 20, -r * 1.02); x.quadraticCurveTo(i * 28, -r * .9, i * 34, -r * .7); x.stroke(); }
  for (const s of [-1, 1]) {
    x.fillStyle = tonos[1]; x.beginPath(); x.moveTo(s * r * .85, 0);
    for (let k = 0; k <= 1.001; k += .1) x.lineTo(s * (r * .95 + Math.sin(k * 7 + t * 1.5 + s) * 10 + k * 22), k * 260);
    x.lineTo(s * (r * 1.32), 260); x.quadraticCurveTo(s * r * 1.45, 100, s * r * 1.1, -10); x.fill();
    x.strokeStyle = tonos[3]; x.lineWidth = 3;
    for (let j = 0; j < 3; j++) { x.beginPath(); x.moveTo(s * (r * 1.0 + j * 8), 10); for (let k = 0; k <= 1.001; k += .1) x.lineTo(s * (r * 1.02 + j * 8 + Math.sin(k * 7 + t * 1.5 + s + j) * 9 + k * 22), 10 + k * 230); x.stroke(); }
  }
}
function capa(a, hy) {           // reina de incógnito: capa oscura con capucha
  const g = x.createLinearGradient(-200, 0, 200, 0); g.addColorStop(0, '#1b1530'); g.addColorStop(.5, '#3a2c5c'); g.addColorStop(1, '#17122a');
  x.fillStyle = g; x.beginPath(); x.moveTo(-95, hy - 40); x.quadraticCurveTo(0, hy - 150, 95, hy - 40); x.lineTo(110, hy + 120); x.bezierCurveTo(180, -200, 220, -60, 220, 0); x.lineTo(-220, 0); x.bezierCurveTo(-220, -60, -180, -200, -110, hy + 120); x.closePath(); x.fill();
  x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(0, hy, 92, 98, 0, 0, 7); x.fill();
  x.save(); x.translate(0, hy); cabezaCon(a, 74, true, 1.9);
  x.fillStyle = '#cf5a28'; x.beginPath(); x.moveTo(-70, -10); x.quadraticCurveTo(0, -95, 70, -10); x.quadraticCurveTo(10, -60, -70, -10); x.fill();
  x.restore();
  x.strokeStyle = '#e2b450'; x.lineWidth = 4; x.beginPath(); x.moveTo(-40, hy + 95); x.lineTo(40, hy + 95); x.stroke(); gema(0, hy + 95, 10);
}

// ================= MALVAR, el consejero =================
function malvar(a) {
  x.save(); x.translate(a.x, a.y); x.scale(a.s * (a.f || 1), a.s); sombraPiso(150);
  const resp = Math.sin(a.t * 1.8) * 2;
  x.translate(0, resp);
  const g = x.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#2d1240'); g.addColorStop(.5, '#5b2a7a'); g.addColorStop(1, '#25103a');
  x.fillStyle = g; x.beginPath(); x.moveTo(-80, -420); x.lineTo(80, -420); x.lineTo(150, 0); x.lineTo(-150, 0); x.closePath(); x.fill();
  x.strokeStyle = '#d4a548'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, -410); x.lineTo(0, 0); x.stroke();
  x.fillStyle = '#d4a548'; x.fillRect(-150, -14, 300, 14);
  for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(0, -360 + i * 70, 7, 0, 7); x.fill(); }
  // cuello alto
  x.fillStyle = '#3c1a55'; x.beginPath(); x.moveTo(-90, -420); x.lineTo(-120, -540); x.lineTo(-40, -440); x.lineTo(40, -440); x.lineTo(120, -540); x.lineTo(90, -420); x.fill();
  x.strokeStyle = '#d4a548'; x.lineWidth = 4; x.stroke();
  poseBrazos(a, -85, -395, 85, -395, 'malvar');
  x.fillStyle = NEGRO; x.fillRect(-9, -460, 18, 50);
  x.save(); x.translate(0, -520); cabezaCon(a, 74, false, 2.6);
  // monóculo
  x.strokeStyle = '#e2b450'; x.lineWidth = 4; x.beginPath(); x.arc(26, -4, 22, 0, 7); x.stroke(); x.beginPath(); x.moveTo(26, 18); x.quadraticCurveTo(40, 70, 20, 110); x.stroke();
  // gorro alto
  const hg = x.createLinearGradient(0, -170, 0, -50); hg.addColorStop(0, '#6c3290'); hg.addColorStop(1, '#2d1240');
  x.fillStyle = hg; x.beginPath(); x.moveTo(-58, -50); x.lineTo(-40, -165); x.lineTo(40, -165); x.lineTo(58, -50); x.fill();
  x.fillStyle = '#d4a548'; x.fillRect(-60, -70, 120, 14);
  x.restore();
  x.restore();
}
// ================= Príncipe Edmundo =================
function principe(a) {
  x.save(); x.translate(a.x, a.y); x.scale(a.s * (a.f || 1), a.s); sombraPiso(110);
  x.strokeStyle = '#f2efe8'; piernasColor(a, '#f2efe8');
  const g = x.createLinearGradient(-110, 0, 110, 0); g.addColorStop(0, '#1d3f8a'); g.addColorStop(.5, '#3366c4'); g.addColorStop(1, '#183474');
  x.fillStyle = g; x.beginPath(); x.roundRect(-100, -410, 200, 220, [40, 40, 16, 16]); x.fill();
  x.fillStyle = '#c8344a'; x.beginPath(); x.moveTo(-95, -400); x.lineTo(-60, -400); x.lineTo(95, -230); x.lineTo(60, -200); x.fill();
  x.fillStyle = '#e2b450'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(s * 92, -400, 38, 16, 0, 0, 7); x.fill(); for (let k = -2; k <= 2; k++) x.fillRect(s * 92 + k * 12 - 2, -392, 4, 22); }
  x.fillStyle = '#e2b450'; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(-30, -370 + i * 40, 6, 0, 7); x.fill(); }
  poseBrazos(a, -95, -385, 95, -385, 'principe');
  x.fillStyle = NEGRO; x.fillRect(-9, -440, 18, 45);
  x.save(); x.translate(0, -505); cabezaCon(a, 80, false, 3.3);
  x.fillStyle = '#f2c94c'; x.beginPath(); x.moveTo(-82, -10); x.quadraticCurveTo(-90, -100, 0, -96); x.quadraticCurveTo(100, -100, 84, -10); x.quadraticCurveTo(60, -70, 20, -62); x.quadraticCurveTo(-30, -90, -82, -10); x.fill();
  x.strokeStyle = '#ffe08a'; x.lineWidth = 3; for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(i * 22, -94); x.quadraticCurveTo(i * 30, -80, i * 36, -62); x.stroke(); }
  x.save(); x.scale(.6, .6); corona(0, -165); x.restore();
  x.restore();
  x.restore();
}
function piernasColor(a, col) { piernas(a, 30, 200, -200); x.strokeStyle = col; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(-30, -200); x.lineTo(-30, -120); x.moveTo(30, -200); x.lineTo(30, -120); x.stroke(); }
// ================= Guardia =================
function guardia(a) {
  x.save(); x.translate(a.x, a.y); x.scale(a.s * (a.f || 1), a.s); sombraPiso(100);
  piernas(a, 28, 200, -200);
  const g = x.createLinearGradient(-100, 0, 100, 0); g.addColorStop(0, '#7d8594'); g.addColorStop(.45, '#e3e7ee'); g.addColorStop(1, '#6a7180');
  x.fillStyle = '#8c1d2c'; x.beginPath(); x.roundRect(-100, -300, 200, 110, 20); x.fill();
  x.fillStyle = g; x.beginPath(); x.roundRect(-95, -410, 190, 140, [50, 50, 20, 20]); x.fill();
  x.strokeStyle = '#5a6170'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -400); x.lineTo(0, -280); x.stroke();
  x.fillStyle = '#d4a548'; estrellaForma(0, -350, 18); x.fill();
  poseBrazos(a, -90, -390, 90, -390, 'guardia');
  x.fillStyle = NEGRO; x.fillRect(-9, -440, 18, 40);
  x.save(); x.translate(0, -500); cabezaCon(a, 76, false, 4.1);
  x.fillStyle = g; x.beginPath(); x.arc(0, -10, 84, Math.PI * 1.02, Math.PI * 1.98); x.lineTo(84, 6); x.lineTo(-84, 6); x.fill();
  x.fillStyle = '#c4283d'; x.beginPath(); x.moveTo(0, -92); x.quadraticCurveTo(70, -160, 110, -90); x.quadraticCurveTo(60, -120, 0, -80); x.fill();
  x.restore();
  x.restore();
}
// ================= Aldeanos y niño =================
function aldeano(a) {
  x.save(); x.translate(a.x, a.y); x.scale(a.s * (a.f || 1), a.s); sombraPiso(100);
  piernas(a, 26, 190, -190);
  if (a.pose === 'reverencia') { x.translate(0, -190); x.rotate(.35); x.translate(0, 190); }
  const c = a.color || '#6b8f5e', g = x.createLinearGradient(-100, 0, 100, 0); g.addColorStop(0, mezcla(c, '#000', .25)); g.addColorStop(.5, c); g.addColorStop(1, mezcla(c, '#000', .35));
  x.fillStyle = g;
  if (a.falda) { x.beginPath(); x.moveTo(-70, -400); x.lineTo(70, -400); x.lineTo(130, -60); x.lineTo(-130, -60); x.fill(); x.fillStyle = '#f1e6cf'; x.fillRect(-50, -260, 100, 170); }
  else { x.beginPath(); x.roundRect(-95, -400, 190, 210, [40, 40, 14, 14]); x.fill(); }
  if (a.delantal) { x.fillStyle = '#f7f4ee'; x.beginPath(); x.roundRect(-70, -330, 140, 160, 10); x.fill(); }
  poseBrazos(a, -88, -380, 88, -380, 'aldeano');
  x.fillStyle = NEGRO; x.fillRect(-9, -430, 18, 40);
  x.save(); x.translate(0, -490); cabezaCon(a, 74, !!a.falda, a.sem || 5);
  if (a.sombrero === 'paja') { x.fillStyle = '#d9b566'; x.beginPath(); x.ellipse(0, -55, 110, 22, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(0, -80, 60, 40, 0, Math.PI, 0); x.fill(); }
  if (a.sombrero === 'pañuelo') { x.fillStyle = a.color2 || '#c9523f'; x.beginPath(); x.arc(0, -10, 80, Math.PI, 0); x.fill(); }
  if (a.sombrero === 'chef') { x.fillStyle = '#f7f4ee'; x.beginPath(); x.ellipse(0, -110, 70, 55, 0, 0, 7); x.fill(); x.fillRect(-48, -100, 96, 45); }
  x.restore();
  x.restore();
}
function nino(a) { const b = { ...a, s: a.s * .62 }; aldeano(b); if (a.pelota) { x.save(); x.translate(a.pelota[0], a.pelota[1]); x.rotate(a.t * 6); const g = x.createRadialGradient(-8, -8, 2, 0, 0, 26); g.addColorStop(0, '#fff'); g.addColorStop(1, '#e0453a'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 26, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.arc(0, 0, 26, -.5, .9); x.stroke(); x.restore(); } }
function mezcla(a, b, k) {
  const h = s => s.length === 4 ? s.replace(/./g, (c, i) => i ? c + c : c) : s;
  const A = parseInt(h(a).slice(1), 16), B = parseInt(h(b).slice(1), 16), m = sh => Math.round((A >> sh & 255) * (1 - k) + (B >> sh & 255) * k);
  return '#' + ((m(16) << 16) | (m(8) << 8) | m(0)).toString(16).padStart(6, '0');
}
const DIBUJA = { tu, reina, malvar, principe, guardia, aldeano, nino };

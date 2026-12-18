// Reto 11: ¿qué vaso se llena primero?
(() => {
  const AG = '#3fc3ff';
  const VASOS = [[220, 1330, 1560], [540, 1330, 1560], [860, 990, 1200]];   // x, arriba, abajo
  const TUBOS = {
    tronco: [[540, 700], [540, 790]],
    izq: [[540, 790], [220, 790], [220, 1320]],
    der: [[540, 790], [860, 790], [860, 980]],
    dren: [[860, 1200], [860, 1265], [540, 1265], [540, 1320]],
  };
  const TAPON = [220, 960];
  const largo = P => P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
  function trazo(P, k, col, w) {
    let rest = largo(P) * clamp(k); if (rest <= 0) return;
    x.save(); x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.shadowColor = col; x.shadowBlur = col === AG ? 20 : 0;
    x.beginPath(); x.moveTo(...P[0]);
    for (let i = 1; i < P.length && rest > 0; i++) {
      const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), f = Math.min(1, rest / d);
      x.lineTo(lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)); rest -= d;
    }
    x.stroke(); x.restore();
  }
  function vaso(i, nivel, t) {
    const [cx, y0, y1] = VASOS[i], w = 190;
    if (nivel > 0) { x.save(); x.beginPath(); x.rect(cx - w / 2 + 8, y0, w - 16, y1 - y0 - 6); x.clip();
      const hy = lerp(y1, y0 + 10, nivel), g = x.createLinearGradient(0, hy, 0, y1); g.addColorStop(0, '#7fe0ff'); g.addColorStop(1, '#1f7fd6');
      x.fillStyle = g; x.beginPath(); x.moveTo(cx - w / 2, y1);
      for (let s = 0; s <= 1.001; s += .05) x.lineTo(cx - w / 2 + s * w, hy + Math.sin(s * 9 + t * 8) * 5 * (nivel < 1 ? 1 : .3));
      x.lineTo(cx + w / 2, y1); x.fill(); x.restore(); }
    x.save(); x.strokeStyle = 'rgba(220,240,255,.9)'; x.lineWidth = 7; x.shadowColor = CIAN; x.shadowBlur = 18; x.lineCap = 'round';
    x.beginPath(); x.moveTo(cx - w / 2, y0); x.lineTo(cx - w / 2 + 8, y1); x.lineTo(cx + w / 2 - 8, y1); x.lineTo(cx + w / 2, y0); x.stroke(); x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const ap = clamp((t - .1) / .5), r = t - D.t0, rev = t >= D.t0;
      x.save(); x.globalAlpha = ap;
      // repisa del vaso 3
      x.fillStyle = '#3a3660'; redondo(740, 1210, 240, 24, 10); x.fill(); x.fillRect(950, 1210, 16, 300);
      // tubos vacíos
      for (const P of Object.values(TUBOS)) { trazo(P, 1, '#2c2a55', 46); trazo(P, 1, '#6d68a8', 30); trazo(P, 1, '#1a1840', 18); }
      // agua
      if (rev) {
        trazo(TUBOS.tronco, r / .3, AG, 18);
        trazo(TUBOS.izq, clamp((r - .3) / .7) * (largo([[540, 790], [220, 790], [220, TAPON[1]]]) / largo(TUBOS.izq)), AG, 18);
        trazo(TUBOS.der, (r - .3) / .6, AG, 18);
        trazo(TUBOS.dren, (r - 1.05) / .6, AG, 18);
      }
      const n3 = rev ? clamp((r - .9) / .3) * .12 : 0, n2 = rev ? clamp((r - 1.65) / 1.5) : 0;
      vaso(0, 0, t); vaso(1, n2, t); vaso(2, n3, t);
      // tapón
      const sac = rev && r > .9 && r < 1.6 ? Math.sin(r * 60) * 5 : 0;
      x.save(); x.translate(TAPON[0] + sac, TAPON[1]);
      x.fillStyle = ROJO; x.shadowColor = ROJO; x.shadowBlur = 20; redondo(-36, -26, 72, 52, 12); x.fill(); x.shadowBlur = 0;
      x.strokeStyle = '#fff'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(-14, -12); x.lineTo(14, 12); x.moveTo(14, -12); x.lineTo(-14, 12); x.stroke(); x.restore();
      // grifo y embudo
      emoji('🚰', 470, 560, 150);
      x.fillStyle = '#6d68a8'; x.beginPath(); x.moveTo(470, 630); x.lineTo(610, 630); x.lineTo(560, 705); x.lineTo(520, 705); x.closePath(); x.fill();
      const gota = (t * 1.2) % 1; if (!rev) emoji('💧', 505, 610 + gota * 40, 40, 1 - gota); else trazo([[505, 600], [520, 690]], 1, AG, 14);
      x.restore();
      // números
      VASOS.forEach(([cx, , y1], i) => {
        const marca = M['n' + (i + 1)], vivo = (t >= marca && t < marca + .9) || (t >= M.revela && i === D.correcta);
        x.save(); x.globalAlpha = ap * (t >= M.revela + 1.5 && i !== D.correcta ? .4 : 1); x.fillStyle = vivo ? VERDE : '#fff';
        const bx = i === 2 ? cx + 150 : cx, by = i === 2 ? (VASOS[2][1] + y1) / 2 : y1 + 75;
        x.beginPath(); x.arc(bx, by, 46, 0, 7); x.fill(); x.fillStyle = '#14112b'; x.font = '800 58px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(i + 1, bx, by + 4); x.restore();
      });
      if (t >= M.explica) {
        const a = clamp((t - M.explica) / .3);
        x.save(); x.globalAlpha = a; etiqueta('TAPADO', TAPON[0] + 150, TAPON[1], ROJO, '#fff', 40, 1, -.04);
        etiqueta('SE VACÍA ➜ 2', 700, 1320, AMARILLO, '#14112b', 36, 1, .03); x.restore();
      }
      if (n2 >= 1) { estallido(540, 1440, (r - 3.15) / .9, AG); eraEsta(540, 1250, t + (M.revela + .25 - (D.t0 + 3.15)), '¡EL 2!'); }
    }
  };
})();

// Reto 13: ¿qué engranaje gira igual que el rojo?
(() => {
  const R = 84, DI = 14;
  function rueda(px, py, ang, col, n, brillo_) {
    const N = D.dientes;
    x.save(); x.translate(px, py); x.rotate(ang);
    x.beginPath();
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, w = Math.PI / N;
      x.lineTo(Math.cos(a - w * .95) * R, Math.sin(a - w * .95) * R);
      x.lineTo(Math.cos(a - w * .5) * (R + DI), Math.sin(a - w * .5) * (R + DI));
      x.lineTo(Math.cos(a + w * .5) * (R + DI), Math.sin(a + w * .5) * (R + DI));
      x.lineTo(Math.cos(a + w * .95) * R, Math.sin(a + w * .95) * R);
    }
    x.closePath();
    const g = x.createRadialGradient(-20, -25, 10, 0, 0, R + DI);
    g.addColorStop(0, mezclaColor(col, '#ffffff', .35)); g.addColorStop(1, mezclaColor(col, '#000000', .45));
    x.fillStyle = g; x.shadowColor = col; x.shadowBlur = 18 + 30 * brillo_; x.fill(); x.shadowBlur = 0;
    x.strokeStyle = mezclaColor(col, '#000000', .6); x.lineWidth = 3; x.stroke();
    x.fillStyle = 'rgba(0,0,0,.25)'; for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(Math.cos(k * Math.PI / 2) * R * .55, Math.sin(k * Math.PI / 2) * R * .55, 13, 0, 7); x.fill(); }
    x.fillStyle = '#14112b'; x.beginPath(); x.arc(0, 0, 40, 0, 7); x.fill();
    x.restore();
    if (n) { x.save(); x.font = '800 56px P'; x.fillStyle = brillo_ > .5 ? VERDE : '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, px, py + 4); x.restore(); }
  }
  // flecha curva de giro (dir 1 = horario)
  function giro(px, py, dir, col, k = 1) {
    if (k <= 0) return;
    x.save(); x.translate(px, py); x.globalAlpha *= k; x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 10; x.lineCap = 'round';
    x.shadowColor = col; x.shadowBlur = 16; const r = R + 40, a0 = -2.4, a1 = -.7;
    x.beginPath(); x.arc(0, 0, r, dir > 0 ? a0 : a1, dir > 0 ? a1 : a0, false); x.stroke();
    const ae = dir > 0 ? a1 : a0, ex = Math.cos(ae) * r, ey = Math.sin(ae) * r, tg = ae + dir * Math.PI / 2;
    x.beginPath(); x.moveTo(ex + Math.cos(tg) * 26, ey + Math.sin(tg) * 26);
    x.lineTo(ex + Math.cos(tg + 2.3) * 22, ey + Math.sin(tg + 2.3) * 22); x.lineTo(ex + Math.cos(tg - 2.3) * 22, ey + Math.sin(tg - 2.3) * 22); x.fill();
    x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      x.save(); x.translate(540, 1130); x.scale(1.22, 1.22); x.translate(-530, -1070);
      const rev = t >= M.revela, kv = clamp((t - M.revela) / .6);
      const vel = rev ? 1.6 * suave(kv) : 0, girado = rev ? 1.6 * ((t - M.revela) - .3 * suave(kv)) : 0;
      const tem = t >= M.mira && t < M.ya ? Math.sin(t * 30) * .03 : 0;  // el rojo "intenta" girar
      D.pos.forEach(([px, py], i) => {
        const e = salto(clamp((t - .2 - i * .08) / .4)); if (e <= 0) return;
        const dir = i % 2 ? -1 : 1, n = D.etiquetas[i];
        const marca = n ? M['n' + n] : undefined, vivo = (marca !== undefined && t >= marca && t < marca + .9) || (rev && n === 2);
        const col = i === 0 ? ROJO : n ? (vivo ? VERDE : ['#3fd4ff', '#ffc83d', '#ff5fd2'][n - 1]) : '#8a84b8';
        x.save(); x.globalAlpha = rev && n && n !== 2 ? .55 : 1;
        x.translate(px, py); x.scale(e, e); x.translate(-px, -py);
        rueda(px, py, D.fases[i] + dir * (girado + (i === 0 ? tem : 0)), col, n, vivo ? 1 : 0);
        x.restore();
      });
      giro(D.pos[0][0], D.pos[0][1], 1, ROJO, clamp((t - M.mira) / .4));
      if (rev) giro(D.pos[4][0], D.pos[4][1], 1, VERDE, clamp((t - M.revela - .4) / .3));
      // texto "EL ROJO GIRA ↻"
      if (t >= M.mira) { x.save(); x.globalAlpha = clamp((t - M.mira) / .4); etiqueta('↻  GIRA A LA DERECHA', 300, 760, ROJO, '#fff', 34); x.restore(); }
      if (rev) { const [px, py] = D.pos[4]; estallido(px, py, (t - M.revela - .2) / .9, VERDE); }
      x.restore();
      if (rev) eraEsta(540, 1660, t, '¡EL 2 GIRA IGUAL!');
      if (t >= M.r1 && t < M.r1_fin) {
        const k = clamp((t - M.r1) / (M.r1_fin - M.r1)), y = 1640;
        x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
        x.font = '800 44px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.ceil(M.r1_fin - t - .001) + ' s', W / 2, y + 70);
      }
    }
  };
})();

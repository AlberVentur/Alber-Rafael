// Reto 17: ¿qué número sigue? (2, 6, 12, 20, 30, ?)
(() => {
  const POS = [[250, 820], [540, 820], [830, 820], [250, 1200], [540, 1200], [830, 1200]], CW = 230, CH = 270;
  function carta(px, py, txt, col, e, brillo = 0) {
    x.save(); x.translate(px, py); x.scale(e, e);
    x.fillStyle = hexA(col, .14); x.strokeStyle = col; x.lineWidth = 6; x.shadowColor = col; x.shadowBlur = 18 + brillo * 30;
    redondo(-CW / 2, -CH / 2, CW, CH, 34); x.fill(); x.stroke(); x.shadowBlur = 0;
    x.fillStyle = '#fff'; x.font = '800 120px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 0, 8);
    x.restore();
  }
  function temporizador(t, y) {
    if (t < M.r1 || t >= M.r1_fin) return;
    const k = clamp((t - M.r1) / (M.r1_fin - M.r1));
    x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
    x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
    x.font = '800 44px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.ceil(M.r1_fin - t - .001) + ' s', W / 2, y + 70);
  }
  window.JUEGO = {
    dibujar(t) {
      const rev = t >= M.revela;
      D.tiempos.forEach((ti, i) => {
        const e = salto(clamp((t - ti + .05) / .35)); if (e <= 0) return;
        carta(POS[i][0], POS[i][1], D.nums[i], PALETA[i % PALETA.length], e);
      });
      // la sexta carta: "?" que late, y al revelar el 42
      const e6 = salto(clamp((t - M.ya) / .4));
      if (e6 > 0) {
        if (!rev) carta(POS[5][0], POS[5][1], '?', ROJO, e6 * (1 + .05 * Math.sin(t * 8)), .5 + .5 * Math.sin(t * 8));
        else {
          const k = salto(clamp((t - M.revela) / .4));
          carta(POS[5][0], POS[5][1], '42', VERDE, .7 + .3 * k, 1);
          estallido(POS[5][0], POS[5][1], (t - M.revela - .1) / .9, VERDE);
        }
      }
      // diferencias +4 +6 +8 +10 +12
      if (M.x && t >= M.x) {
        for (let i = 0; i < 5; i++) {
          const k = salto(clamp((t - M.x - i * .55) / .3)); if (k <= 0) continue;
          const [ax, ay] = POS[i], [bx, by] = POS[i + 1];
          const mx = (ax + bx) / 2, my = i === 2 ? (ay + by) / 2 : i < 2 ? ay - CH / 2 - 50 : ay + CH / 2 + 50;
          x.save(); x.globalAlpha = clamp(k); x.translate(mx, my); x.scale(k, k);
          etiqueta('+' + (D.nums[i + 1] - D.nums[i]), 0, 0, i === 4 ? VERDE : AMARILLO, '#14112b', 44); x.restore();
        }
      }
      opciones(t, D.opciones, [[290, 1640], [540, 1640], [790, 1640]], D.correcta, 110);
      temporizador(t, 1520);
      if (rev && t < (M.x || 1e9)) eraEsta(540, 1800, t - 1.9, '¡ERA EL 42!');
    }
  };
})();

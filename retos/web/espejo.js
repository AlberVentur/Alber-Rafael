// Reto 18: ¿qué hora se ve en el espejo? (3:30 -> 8:30)
(() => {
  const R = 185, Y = 1010, XR = 285, XE = 795;
  function reloj(cx, cy, h, m, e = 1) {
    x.save(); x.translate(cx, cy); x.scale(e, e);
    const g = x.createRadialGradient(-40, -60, 20, 0, 0, R);
    g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#d9d4f5');
    x.fillStyle = g; x.shadowColor = CIAN; x.shadowBlur = 30; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill(); x.shadowBlur = 0;
    x.strokeStyle = '#3a3470'; x.lineWidth = 14; x.beginPath(); x.arc(0, 0, R, 0, 7); x.stroke();
    for (let i = 0; i < 60; i++) {
      const a = i / 60 * Math.PI * 2, l = i % 5 ? 8 : 18;
      x.strokeStyle = '#14112b'; x.lineWidth = i % 5 ? 2 : 5;
      x.beginPath(); x.moveTo(Math.cos(a) * (R - 14), Math.sin(a) * (R - 14)); x.lineTo(Math.cos(a) * (R - 14 - l), Math.sin(a) * (R - 14 - l)); x.stroke();
    }
    x.fillStyle = '#14112b'; x.font = '800 38px P'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let n = 1; n <= 12; n++) { const a = n / 12 * Math.PI * 2 - Math.PI / 2; x.fillText(n, Math.cos(a) * (R - 58), Math.sin(a) * (R - 58) + 2); }
    const mano = (fr, l, w, col) => { const a = fr * Math.PI * 2 - Math.PI / 2; x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round';
      x.beginPath(); x.moveTo(-Math.cos(a) * 18, -Math.sin(a) * 18); x.lineTo(Math.cos(a) * l, Math.sin(a) * l); x.stroke(); };
    mano(((h % 12) + m / 60) / 12, R * .5, 14, '#14112b');
    mano(m / 60, R * .78, 8, ROJO);
    x.fillStyle = ROJO; x.beginPath(); x.arc(0, 0, 13, 0, 7); x.fill();
    x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const ap = salto(clamp((t - .15) / .45)), ap2 = salto(clamp((t - .45) / .45)), rev = t >= M.revela;
      // marco del espejo
      x.save(); x.translate(XE, Y); x.scale(ap2, ap2);
      const gm = x.createLinearGradient(-230, -300, 230, 300); gm.addColorStop(0, '#2b3d6b'); gm.addColorStop(.5, '#4b6aa8'); gm.addColorStop(1, '#223159');
      x.fillStyle = '#c9c3e8'; x.shadowColor = '#c9c3e8'; x.shadowBlur = 25; redondo(-240, -300, 480, 600, 220); x.fill(); x.shadowBlur = 0;
      x.fillStyle = gm; redondo(-222, -282, 444, 564, 205); x.fill();
      x.save(); redondo(-222, -282, 444, 564, 205); x.clip();
      x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(-222, -100); x.lineTo(-60, -282); x.lineTo(10, -282); x.lineTo(-222, -20); x.fill();
      x.restore(); x.restore();
      // reloj real
      reloj(XR, Y, D.h, D.m, ap);
      x.save(); x.globalAlpha = ap; etiqueta('RELOJ', XR, Y - 265, CIAN, '#14112b', 42); x.restore();
      x.save(); x.globalAlpha = ap2; etiqueta('ESPEJO', XE, Y - 345, MORADO, '#14112b', 42); x.restore();
      // dentro del espejo: "?" hasta revelar, luego el reloj volteándose
      if (!rev) {
        if (ap2 > 0) { x.save(); x.globalAlpha = ap2; x.fillStyle = '#fff'; x.font = '800 200px P'; x.textAlign = 'center'; x.textBaseline = 'middle';
          x.shadowColor = '#fff'; x.shadowBlur = 30; const p = 1 + .06 * Math.sin(t * 6); x.translate(XE, Y + 10); x.scale(p, p); x.fillText('?', 0, 0); x.restore(); }
      } else {
        const k = suave(clamp((t - M.revela) / .7)), sx = Math.cos(Math.PI * k);
        x.save(); x.translate(XE, Y); x.scale(sx || .001, 1); x.globalAlpha = .95; reloj(0, 0, D.h, D.m, .92); x.restore();
        if (k >= 1) estallido(XE, Y, (t - M.revela - .7) / .9, VERDE);
      }
      // explicación: la aguja corta entre el 8 y el 9
      if (M.explica && t >= M.explica) {
        const k = clamp((t - M.explica - 2.4) / .4);
        if (k > 0) {
          const a0 = (8 / 12) * Math.PI * 2 - Math.PI / 2, a1 = (9 / 12) * Math.PI * 2 - Math.PI / 2;
          x.save(); x.globalAlpha = k; x.strokeStyle = AMARILLO; x.lineWidth = 16; x.shadowColor = AMARILLO; x.shadowBlur = 30; x.lineCap = 'round';
          x.beginPath(); x.arc(XE, Y, R * .92 + 20, a0, a1); x.stroke(); x.restore();
        }
      }
      opciones(t, D.opciones, [[230, 1640], [540, 1640], [850, 1640]], D.correcta, 100);
      if (t >= M.r1 && t < M.r1_fin) {
        const k = clamp((t - M.r1) / (M.r1_fin - M.r1)), y = 1450;
        x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
        x.font = '800 44px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.ceil(M.r1_fin - t - .001) + ' s', W / 2, y + 70);
      }
      if (rev && t < M.explica + 4) eraEsta(540, 1800, t - 1.9, '¡8:30!');
    }
  };
})();

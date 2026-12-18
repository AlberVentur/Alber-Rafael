// Reto 7: ¿cuántos cuadrados ves?
(() => {
  const CY = 1000, COL = ['#3fd4ff', '#ff5fd2', '#ffe14d', '#4ef08a', '#ffae42', '#6f8bff'];
  function rejilla(n, lado, t0, t, alfa = 1) {
    const x0 = W / 2 - lado / 2, y0 = CY - lado / 2, c = lado / n;
    x.save(); x.globalAlpha = alfa; x.strokeStyle = '#ffffff'; x.lineWidth = 12; x.lineCap = 'round'; x.shadowColor = CIAN; x.shadowBlur = 25;
    // se dibuja línea a línea
    const lineas = [];
    for (let i = 0; i <= n; i++) { lineas.push([x0, y0 + i * c, x0 + lado, y0 + i * c]); lineas.push([x0 + i * c, y0, x0 + i * c, y0 + lado]); }
    lineas.forEach((l, i) => {
      const k = suave(clamp((t - t0 - i * .07) / .3)); if (k <= 0) return;
      x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(lerp(l[0], l[2], k), lerp(l[1], l[3], k)); x.stroke();
    });
    x.restore();
    return { x0, y0, c };
  }
  function marcar(g, q, k, col, i) {
    const [f, cc, s] = q, pad = 14 + 10 * (i % 3);
    const px = g.x0 + cc * g.c + pad, py = g.y0 + f * g.c + pad, l = s * g.c - 2 * pad;
    x.save(); x.globalAlpha = k; x.fillStyle = hexA(col, .22); x.strokeStyle = col; x.lineWidth = 10; x.shadowColor = col; x.shadowBlur = 25;
    redondo(px, py, l, l, 14); x.fill(); x.stroke(); x.restore();
  }
  function contador(n, col, y = 1540) {
    x.save(); x.translate(W / 2, y); x.fillStyle = 'rgba(16,14,44,.92)'; x.strokeStyle = col; x.lineWidth = 5;
    redondo(-150, -70, 300, 140, 40); x.fill(); x.stroke();
    x.fillStyle = '#fff'; x.font = '800 96px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, 0, 6); x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      if (t < M.ya - .1) {                      // calentamiento 2×2
        const g = rejilla(2, 560, .2, t, clamp((M.ya - .1 - t) / .3));
        let n = 0;
        D.pre.forEach((r, i) => {
          if (t < r.t) return; n++;
          const vivo = i === D.pre.length - 1 || t < D.pre.at(-1).t;
          marcar(g, r.q, vivo ? clamp((t - r.t) / .15) * clamp((M.ya - .1 - t) / .3) : .25, COL[i], i);
        });
        if (n) contador(n, VERDE);
        if (t > M.a1 - .1 && t < M.a1 + .9) { x.save(); x.globalAlpha = clamp((M.a1 + .9 - t) / .3); etiqueta('¡5!', W / 2, 600, VERDE, '#14112b', 70); x.restore(); }
        return;
      }
      const tw = t >= M.r2 && t < M.pregunta ? Math.sin((t - M.r2) * 1.3) * .035 : 0;   // leve giro para despistar
      x.translate(W / 2, CY); x.rotate(tw); x.translate(-W / 2, -CY);
      const g = rejilla(3, 780, M.ya - .1, t);
      x.setTransform(1, 0, 0, 1, 0, 0);
      opciones(t, D.opciones, [[290, 1640], [540, 1640], [790, 1640]], D.correcta, 110);
      if (t >= M.revela) {
        let n = 0;
        D.rep.forEach((r, i) => {
          if (t < r.t) return; n++;
          const sigT = (D.rep[i + 1] || { t: 1e9 }).t, ultimo = t < sigT || i === D.rep.length - 1;
          const grupo = i < 9 ? 0 : i < 13 ? 1 : 2, gAct = n <= 9 ? 0 : n <= 13 ? 1 : 2;
          marcar(g, r.q, grupo === gAct ? (ultimo ? 1 : .55) : .12, ['#3fd4ff', '#ffe14d', VERDE][grupo], i);
        });
        if (n) contador(n, n === 14 ? VERDE : AMARILLO, 1475);
        if (n === 14) estallido(W / 2, CY, (t - D.rep.at(-1).t) / .9, VERDE);
      }
    }
  };
})();

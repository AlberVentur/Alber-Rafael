// Reto 1: ¿cuántas pelotas quedaron en la caja?
(() => {
  const CX = W / 2, TOP = 1010, BW = 600, BH = 400, R = 46;
  const LX = CX - BW / 2, RX = CX + BW / 2;

  // posición de una pelota en vuelo (k de 0 a 1)
  function vuelo(ev, b, k) {
    const bx = CX + b.dx, dentro = [bx, TOP + 90];
    if (ev.a) {                                   // sale disparada hacia arriba
      const s = suave(k);
      return [bx + ev.l * 120 * s, lerp(dentro[1], -120, s)];
    }
    const fuera = [ev.l > 0 ? W + 120 : -120, 1560];
    const [p0, p1] = ev.e ? [fuera, dentro] : [dentro, fuera];
    return [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k) - 760 * 4 * k * (1 - k)];
  }
  function trazo(ev, b, k) {
    x.save();
    for (let i = 1; i <= 6; i++) {
      const kk = k - i * .03; if (kk < 0) break;
      const [px, py] = vuelo(ev, b, kk); x.globalAlpha = .18 * (1 - i / 7);
      x.fillStyle = b.c; x.beginPath(); x.arc(px, py, R * (1 - i * .08), 0, 7); x.fill();
    }
    x.restore();
  }

  function caja(t, opaco, temblor) {
    const sx = temblor * Math.sin(t * 60) * 6;
    x.save(); x.translate(sx, 0);
    // pared de atrás (se ve por la boca de la caja)
    x.fillStyle = '#120f33'; x.beginPath();
    x.moveTo(LX + 40, TOP - 60); x.lineTo(RX - 40, TOP - 60); x.lineTo(RX, TOP); x.lineTo(LX, TOP); x.closePath(); x.fill();
    x.strokeStyle = hexA(CIAN, .55); x.lineWidth = 4; x.stroke();
    x.restore();
    return sx;
  }
  function frente(t, opaco, sx) {
    x.save(); x.translate(sx, 0);
    x.globalAlpha = opaco;
    const g = x.createLinearGradient(0, TOP, 0, TOP + BH);
    g.addColorStop(0, '#2b2178'); g.addColorStop(1, '#17123f');
    x.fillStyle = g; redondo(LX, TOP, BW, BH, 26); x.fill();
    // franjas de cartón neón
    x.strokeStyle = hexA(MORADO, .35); x.lineWidth = 3;
    for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(LX + 30, TOP + i * BH / 4); x.lineTo(RX - 30, TOP + i * BH / 4); x.stroke(); }
    x.font = '800 190px P'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = hexA('#ffffff', .9); x.shadowColor = CIAN; x.shadowBlur = 30; x.fillText('?', CX, TOP + BH / 2 + 10);
    x.restore();
    // borde neón (siempre visible)
    x.save(); x.translate(sx, 0);
    x.strokeStyle = CIAN; x.shadowColor = CIAN; x.shadowBlur = 30; x.lineWidth = 7;
    redondo(LX, TOP, BW, BH, 26); x.stroke();
    x.beginPath(); x.moveTo(LX, TOP); x.lineTo(LX + 40, TOP - 60); x.lineTo(RX - 40, TOP - 60); x.lineTo(RX, TOP); x.stroke();
    x.restore();
  }

  window.JUEGO = {
    dibujar(t, dif) {
      // entrada de la caja
      const ap = salto(clamp((t - .1) / .6));
      x.translate(CX, TOP + BH / 2); x.scale(ap, ap); x.translate(-CX, -(TOP + BH / 2));
      // antes de empezar el frente es transparente (se ve vacía); al revelar se vuelve a abrir
      const opaco = Math.min(t < M.ya ? clamp((t - M.reglas - 1.2) / .4) * .0 + clamp((t - M.ya + .4) / .4) : 1,
                             1 - clamp((t - M.revela) / .35));
      const ultimo = D.eventos.findLast(e => t >= e.t && t < e.t + e.d + .4);
      const temblor = ultimo && ultimo.e && t > ultimo.t + ultimo.d && t < ultimo.t + ultimo.d + .25 ? 1 : 0;
      const sx = caja(t, opaco, temblor);

      // pelotas que quedaron (visibles al revelar)
      if (t >= M.revela - .1) {
        D.colores.forEach((col, i) => {
          const px = CX - 200 + i * 133, py = TOP + BH - 80;
          bola(px + sx, py, R + 6, col);
          const k = salto(clamp((t - M.revela - .35 - i * .18) / .3));
          if (k > 0) { x.save(); x.translate(px, py - 108); x.scale(k, k); etiqueta(String(i + 1), 0, 0, '#fff', '#14112b', 44); x.restore(); }
        });
      }
      // pelotas en vuelo detrás del frente
      for (const ev of D.eventos) for (const b of ev.b) {
        const k = (t - ev.t - b.r) / ev.d; if (k <= 0 || k >= 1) continue;
        trazo(ev, b, k); const [px, py] = vuelo(ev, b, k); bola(px, py, R, b.c);
      }
      frente(t, opaco, sx);
      // pelotas saliendo hacia arriba: por delante del frente
      for (const ev of D.eventos) if (ev.a) for (const b of ev.b) {
        const k = (t - ev.t - b.r) / ev.d; if (k <= 0 || k >= 1) continue;
        const [px, py] = vuelo(ev, b, k); if (py < TOP) { trazo(ev, b, k); bola(px, py, R, b.c); }
      }
      x.setTransform(1, 0, 0, 1, 0, 0);

      // flechas "entra / sale" de las reglas
      if (t > M.reglas && t < M.ya + .3) {
        const a = clamp((t - M.reglas) / .3) * clamp((M.ya + .3 - t) / .3);
        x.save(); x.globalAlpha = a;
        etiqueta('ENTRA  +1', 270, 1520, VERDE, '#14112b', 46); etiqueta('SALE  −1', 810, 1520, ROJO, '#fff', 46);
        x.restore();
      }
      opciones(t, D.opciones, [[300, 1590], [540, 1590], [780, 1590]], D.correcta, 120);
      if (t >= M.revela) { eraEsta(540, 1460, t, '¡ERAN 4!'); estallido(CX, TOP + BH - 80, (t - M.revela) / .9, VERDE); }
    }
  };
})();

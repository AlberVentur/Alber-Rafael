// Reto 3: encuentra el intruso
(() => {
  const CY = 1070, ANCHO = 960, ALTO = 900;
  const geo = r => {
    const s = Math.min(ANCHO / r.c, ALTO / r.f), x0 = W / 2 - s * r.c / 2, y0 = CY - s * r.f / 2;
    return { s, x0, y0, celda: k => [x0 + (k % r.c + .5) * s, y0 + (Math.floor(k / r.c) + .5) * s] };
  };
  window.JUEGO = {
    dibujar(t) {
      const r = D.rondas.findLast(q => t >= q.ini); if (!r) return;
      if (r.fin && t > r.fin + .3) return;
      const g = geo(r), n = r.c * r.f, sale = r.fin ? clamp((r.fin + .3 - t) / .3) : 1;
      const res = t >= r.th, kr = clamp((t - r.th) / .4);
      // panel
      x.save(); x.globalAlpha = sale;
      x.fillStyle = 'rgba(255,255,255,.05)'; x.strokeStyle = hexA(CIAN, .4); x.lineWidth = 3;
      redondo(g.x0 - 24, g.y0 - 24, g.s * r.c + 48, g.s * r.f + 48, 30); x.fill(); x.stroke();
      for (let k = 0; k < n; k++) {
        const [px, py] = g.celda(k), d = ((k % r.c) + Math.floor(k / r.c)) * .018;
        const e = salto(clamp((t - r.ini - d) / .3)); if (e <= 0) continue;
        const es = k === r.i, bob = r.cols || r.c > 8 ? Math.sin(t * 3 + k * 1.7) * 3 : 0;
        const tam = g.s * .78 * e * (es && res ? 1 + .35 * salto(kr) : 1);
        emoji(es ? r.x : r.e, px, py + bob, tam, res && !es ? 1 - .7 * kr : 1);
      }
      x.restore();
      // columnas 1-2-3 en la última ronda
      if (r === D.rondas[2]) {
        const gc = r.c / 3;
        for (let j = 0; j < 3; j++) {
          const cx = g.x0 + (j + .5) * gc * g.s, marca = M['n' + (j + 1)];
          const vivo = (t >= marca && t < marca + .9) || (res && j === D.columna);
          const a = clamp((t - M.pregunta + .2) / .3) * (res && j !== D.columna ? .3 : 1);
          if (j > 0) { x.save(); x.globalAlpha = clamp((t - r.ini) / .4); x.strokeStyle = hexA(AMARILLO, .7); x.lineWidth = 5; x.setLineDash([16, 12]);
            x.beginPath(); x.moveTo(g.x0 + j * gc * g.s, g.y0 - 30); x.lineTo(g.x0 + j * gc * g.s, g.y0 + r.f * g.s + 30); x.stroke(); x.restore(); }
          if (a > 0) {
            x.save(); x.globalAlpha = a; const e = vivo ? 1.15 : 1;
            x.translate(cx, g.y0 - 80); x.scale(e, e);
            x.fillStyle = vivo ? VERDE : AMARILLO; x.shadowColor = x.fillStyle; x.shadowBlur = vivo ? 30 : 10;
            x.beginPath(); x.arc(0, 0, 46, 0, 7); x.fill(); x.shadowBlur = 0;
            x.fillStyle = '#14112b'; x.font = '800 56px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(j + 1, 0, 3);
            x.restore();
          }
        }
        if (res) { x.save(); x.globalAlpha = kr; x.strokeStyle = VERDE; x.lineWidth = 6; x.shadowColor = VERDE; x.shadowBlur = 25;
          redondo(g.x0 - 10, g.y0 - 10, gc * g.s + 20, r.f * g.s + 20, 20); x.stroke(); x.restore(); }
      }
      // barra de 5 segundos mientras se busca
      const fb = Math.min(r.th, M.pregunta);
      if (t >= r.ini + .3 && t < fb) {
        const k = clamp((t - r.ini - .3) / (fb - r.ini - .3)), y = g.y0 + r.f * g.s + 60;
        x.save(); x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.restore();
      }
      // círculo sobre el intruso
      if (res) {
        const [px, py] = g.celda(r.i), rr = g.s * .75;
        x.save(); x.globalAlpha = sale; x.strokeStyle = VERDE; x.lineWidth = 8; x.shadowColor = VERDE; x.shadowBlur = 30;
        x.beginPath(); x.arc(px, py, rr * (1.6 - .6 * salto(kr)), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(kr * 1.5)); x.stroke(); x.restore();
        estallido(px, py, (t - r.th) / .9, VERDE);
        eraEsta(px, py - rr - 60, t + (r === D.rondas[2] ? 0 : M.revela - r.th), r === D.rondas[2] ? '¡COLUMNA 1!' : '¡AQUÍ!');
      }
    }
  };
})();

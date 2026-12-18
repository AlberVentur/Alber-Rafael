// Reto 10: ¿quién gana la carrera? (foto finish)
(() => {
  const YS = [820, 1030, 1240, 1450], X0 = 150, X1 = 930, H2 = 95;
  function avance(c, t) {
    const u = clamp((t - D.T0) / (D.T1 - D.T0)), k = c.k;
    for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return lerp(k[i - 1][1], k[i][1], suave((u - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
    return k.at(-1)[1];
  }
  window.JUEGO = {
    dibujar(t) {
      const ap = clamp((t - .1) / .5), rev = t >= M.revela, quieto = t >= D.T1;
      // pistas
      YS.forEach((y, i) => {
        const marcaK = M['k' + (i + 1)], marcaN = M['n' + (i + 1)];
        const vivo = (t >= marcaK && t < marcaK + .9) || (t >= marcaN && t < marcaN + .9) || (rev && i === D.orden[0]);
        x.save(); x.globalAlpha = ap;
        x.fillStyle = vivo ? hexA(rev ? VERDE : AMARILLO, .2) : 'rgba(255,255,255,.05)'; x.strokeStyle = vivo ? (rev ? VERDE : AMARILLO) : hexA(MORADO, .5); x.lineWidth = vivo ? 6 : 3;
        redondo(60, y - H2, 960, 2 * H2 - 14, 30); x.fill(); x.stroke(); x.restore();
      });
      // salida y meta (cuadros)
      x.save(); x.globalAlpha = ap; x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 6; x.beginPath(); x.moveTo(X0 + 60, YS[0] - H2); x.lineTo(X0 + 60, YS[3] + H2 - 14); x.stroke();
      for (let r = 0; r < 34; r++) for (let c = 0; c < 2; c++) { x.fillStyle = (r + c) % 2 ? '#fff' : '#111'; x.fillRect(X1 + 60 + c * 22, YS[0] - H2 + r * 22, 22, 22); }
      x.restore();
      // corredores (miran hacia la meta)
      D.corr.forEach((c, i) => {
        const p = avance(c, t), px = lerp(X0, X1, p), y = YS[i];
        const corre = t > D.T0 && !quieto && !(c.duerme && t > c.duerme[0] && t < c.duerme[1]);
        const bote = corre ? -Math.abs(Math.sin(t * 14 + i)) * 22 : 0, e = salto(clamp((t - .3 - i * .12) / .4));
        x.save(); x.translate(px, y - 10 + bote); x.scale(-e, e); emoji(c.e, 0, 0, 140); x.restore();
        if (c.duerme && t > c.duerme[0] && t < c.duerme[1]) emoji('💤', px + 40, y - 110 - ((t * 40) % 30), 70);
        // nombre al presentarlo
        const mk = M['k' + (i + 1)];
        if (t >= mk && t < M.ya + .3) { x.save(); x.globalAlpha = clamp((t - mk) / .2) * clamp((M.ya + .3 - t) / .3); etiqueta(c.n, 560, y, '#fff', '#14112b', 46); x.restore(); }
        // puesto final
        if (rev) {
          const pos = D.orden.indexOf(i), k = salto(clamp((t - M.revela - .3 - pos * .25) / .3));
          if (k > 0) { x.save(); x.translate(px - 170, y - 10); x.scale(k, k);
            if (pos === 0) emoji('🥇', 0, 0, 100); else etiqueta(pos + 1 + '°', 0, 0, '#3a3660', '#fff', 50); x.restore(); }
        }
      });
      // foto finish: flash y marco
      if (quieto && t < M.revela + .4) {
        const f = clamp(1 - (t - D.T1) / .35); if (f > 0) { x.fillStyle = `rgba(255,255,255,${f})`; x.fillRect(0, 0, W, H); }
        x.save(); x.globalAlpha = clamp((t - D.T1) / .3) * clamp((M.revela + .4 - t) / .3);
        etiqueta('📸 FOTO FINISH', 540, 640, ROJO, '#fff', 56, 1, -.03);
        x.strokeStyle = hexA('#ffffff', .8); x.lineWidth = 6; x.setLineDash([20, 14]); redondo(X1 - 180, YS[0] - 120, 340, YS[3] - YS[0] + 230, 30); x.stroke();
        x.restore();
      }
      if (rev) estallido(lerp(X0, X1, avance(D.corr[3], t)), YS[3], (t - M.revela) / .9, VERDE);
    }
  };
})();

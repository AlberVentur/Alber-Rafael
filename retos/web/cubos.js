// Reto 16: ¿cuántos cubos hay? (escalera con cubos escondidos)
(() => {
  const S = 140, CX = 540, Y0 = 1340, CO = .866;
  function cubo(px, py, col, a = 1, num) {
    const w = S * CO, h = S * .5;
    x.save(); x.globalAlpha *= a; x.lineJoin = 'round'; x.strokeStyle = '#0d0b26'; x.lineWidth = 4;
    const cara = (pts, c) => { x.beginPath(); pts.forEach(([u, v], i) => i ? x.lineTo(px + u, py + v) : x.moveTo(px + u, py + v)); x.closePath(); x.fillStyle = c; x.fill(); x.stroke(); };
    cara([[0, -S], [w, -S - h], [0, -S - 2 * h], [-w, -S - h]], mezclaColor(col, '#ffffff', .35));   // arriba
    cara([[-w, -S - h], [0, -S], [0, 0], [-w, -h]], col);                                          // izquierda (+fila)
    cara([[0, -S], [w, -S - h], [w, -h], [0, 0]], mezclaColor(col, '#000000', .35));             // derecha (+columna)
    if (num) { x.fillStyle = '#fff'; x.font = '800 44px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#000'; x.shadowBlur = 8; x.fillText(num, 0 + px, py - S - h + 4); }
    x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const rev = t >= M.revela, ex = rev ? suave(clamp((t - M.revela - .1) / .7)) : 0;
      const lista = [];
      D.alturas.forEach((fila, r) => fila.forEach((h, c) => { for (let z = 0; z < h; z++) lista.push([r, c, z]); }));
      lista.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]) || a[2] - b[2]);
      const orden = [...lista].sort((a, b) => a[2] - b[2] || (a[0] + a[1]) - (b[0] + b[1]));
      const gap = 1 + ex * .6, zg = 1 + ex * .3, nums = [];
      lista.forEach(([r, c, z], i) => {
        const e = salto(clamp((t - .2 - (r + c + z) * .08) / .4)); if (e <= 0) return;
        const oc = D.ocultos.some(o => o[0] === r && o[1] === c && o[2] === z);
        const px = CX + (c - r) * S * CO * gap, py = Y0 + (c + r - 2) * S * .5 * gap - z * S * zg + (1 - e) * 80;
        const k = orden.findIndex(o => o[0] === r && o[1] === c && o[2] === z);
        const vis = rev && t >= M.revela + .9 + k * .09;
        const col = rev && oc ? mezclaColor(CIAN, AMARILLO, ex) : CIAN;
        x.save(); x.shadowColor = rev && oc ? AMARILLO : 'transparent'; x.shadowBlur = rev && oc ? 30 * ex : 0;
        cubo(px, py, col, clamp(e * 1.5)); x.restore();
        if (vis) nums.push([px, py - S * .55, k + 1, oc]);
      });
      for (const [px, py, n, oc] of nums) {
        x.save(); x.fillStyle = oc ? AMARILLO : '#14112b'; x.strokeStyle = '#fff'; x.lineWidth = 4;
        x.beginPath(); x.arc(px, py, 30, 0, 7); x.fill(); x.stroke();
        x.fillStyle = oc ? '#14112b' : '#fff'; x.font = '800 34px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, px, py + 2); x.restore();
      }
      opciones(t, D.opciones, [[290, 1640], [540, 1640], [790, 1640]], D.correcta, 110);
      if (t >= M.r1 && t < M.r1_fin) {
        const k = clamp((t - M.r1) / (M.r1_fin - M.r1)), y = 1560;
        x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
        x.font = '800 44px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.ceil(M.r1_fin - t - .001) + ' s', W / 2, y + 70);
      }
      if (rev && t < M.explica) eraEsta(540, 1800, t - 1.9, '¡10 CUBOS!');
      if (M.explica && t >= M.explica) { x.save(); x.globalAlpha = clamp((t - M.explica) / .3); etiqueta('4 ESCONDIDOS', 540, 1800, AMARILLO, '#14112b', 50); x.restore(); }
    }
  };
})();

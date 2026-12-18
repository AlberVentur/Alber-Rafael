// Reto 19: ¿cuántas palabras están escritas en su propio color? (efecto Stroop)
(() => {
  const TINTA = { ROJO: '#ff3b4f', AZUL: '#3f7bff', VERDE: '#3ee07a', AMARILLO: '#ffd23d', MORADO: '#b06bff', NARANJA: '#ff9a3c', ROSA: '#ff6fd8' };
  const XS = [195, 540, 885], YS = [800, 1010, 1220], CW = 320, CH = 160;
  window.JUEGO = {
    dibujar(t) {
      const rev = t >= M.revela, kr = suave(clamp((t - M.revela - .2) / .5));
      D.pal.forEach(([p, c], i) => {
        const px = XS[i % 3], py = YS[Math.floor(i / 3)];
        const e = salto(clamp((t - .25 - i * .09) / .35)); if (e <= 0) return;
        const buena = D.buenas.includes(i), kb = D.buenas.indexOf(i);
        const marca = kb >= 0 ? M[D.marcas[kb]] : null, nombrada = marca != null && t >= marca;
        x.save(); x.translate(px, py); x.scale(e, e);
        x.globalAlpha = rev && !buena ? 1 - .65 * kr : 1;
        x.fillStyle = 'rgba(20,17,43,.85)'; x.strokeStyle = rev && buena ? VERDE : 'rgba(255,255,255,.18)'; x.lineWidth = rev && buena ? 7 : 3;
        x.shadowColor = VERDE; x.shadowBlur = rev && buena ? 30 * kr : 0;
        redondo(-CW / 2, -CH / 2, CW, CH, 30); x.fill(); x.stroke(); x.shadowBlur = 0;
        const pul = nombrada ? 1 + .15 * Math.exp(-(t - marca) * 4) : 1;
        x.scale(pul, pul);
        x.fillStyle = TINTA[c]; x.font = `800 ${p.length > 6 ? 56 : 66}px P`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(p, 0, 4);
        x.restore();
        if (rev) {
          const k = salto(clamp((t - M.revela - .4 - i * .05) / .3)); if (k <= 0) return;
          x.save(); x.translate(px + CW / 2 - 18, py - CH / 2 + 14); x.scale(k, k);
          x.fillStyle = buena ? VERDE : ROJO; x.beginPath(); x.arc(0, 0, 28, 0, 7); x.fill();
          x.fillStyle = '#14112b'; x.font = '800 34px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(buena ? '✓' : '✗', 0, 2); x.restore();
        }
      });
      opciones(t, D.opciones, [[290, 1640], [540, 1640], [790, 1640]], D.correcta, 110);
      if (t >= M.r1 && t < M.r1_fin) {
        const k = clamp((t - M.r1) / (M.r1_fin - M.r1)), y = 1440;
        x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
        x.font = '800 44px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.ceil(M.r1_fin - t - .001) + ' s', W / 2, y + 70);
      }
      if (rev) eraEsta(540, 1800, t - 1.9, '¡SOLO 3!');
    }
  };
})();

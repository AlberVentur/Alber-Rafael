// Reto 6: ¿cuál es su sombra?
(() => {
  const XS = [210, 540, 870], YS = 1330, TAM = 230;
  function silueta(s, px, py, tam) {
    x.save(); x.translate(px, py); x.rotate(s.rot || 0); x.scale(s.fx * s.sx, s.sy);
    x.filter = 'brightness(0)'; emoji(s.e, 0, 0, tam); x.filter = 'none'; x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const R = D.rondas, i = R.findLastIndex(q => t >= q.ini); if (i < 0) return;
      const r = R[i], sig = R[i + 1], sale = sig ? clamp((sig.ini - t) / .25) : 1;
      const e = salto(clamp((t - r.ini) / .4)), res = t >= r.th, kr = clamp((t - r.th) / .4);
      x.save(); x.globalAlpha = sale;
      // objeto a color con foco
      brillo(540, 800, 330, '#ffffff', .18 * e);
      x.save(); x.translate(540, 800); x.scale(e, e); x.translate(-540, -800);
      x.fillStyle = 'rgba(255,255,255,.06)'; x.strokeStyle = hexA(CIAN, .6); x.lineWidth = 4; redondo(540 - 210, 800 - 210, 420, 420, 60); x.fill(); x.stroke();
      emoji(r.obj, 540, 800, 300); x.restore();
      x.fillStyle = hexA('#ffffff', .5 * e); x.font = '800 70px P'; x.textAlign = 'center'; x.fillText('▼', 540, 1100);
      // sombras
      r.s.forEach((s, k) => {
        const px = XS[k], d = salto(clamp((t - r.ini - .25 - k * .12) / .35)); if (d <= 0) return;
        const ok = k === r.ok, apaga = res && !ok ? 1 - .65 * kr : 1;
        const marca = M['n' + (k + 1)], vivo = r.final && t >= marca && t < marca + .9;
        x.save(); x.globalAlpha *= apaga; x.translate(px, YS); x.scale(d * (res && ok ? 1 + .1 * salto(kr) : 1), d);
        x.fillStyle = '#d9d3ff'; x.strokeStyle = res && ok ? VERDE : vivo ? AMARILLO : hexA(MORADO, .9); x.lineWidth = res && ok || vivo ? 9 : 4;
        x.shadowColor = x.strokeStyle; x.shadowBlur = res && ok || vivo ? 30 : 0;
        redondo(-145, -145, 290, 290, 36); x.fill(); x.stroke(); x.shadowBlur = 0;
        silueta(s, 0, 0, TAM);
        // número
        x.fillStyle = res && ok ? VERDE : vivo ? AMARILLO : '#fff'; x.beginPath(); x.arc(0, 200, 44, 0, 7); x.fill();
        x.fillStyle = '#14112b'; x.font = '800 54px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(k + 1, 0, 203);
        x.restore();
        if (res && ok) { estallido(px, YS, (t - r.th) / .9, VERDE); eraEsta(px, YS - 210, t + (r.final ? 0 : M.revela - r.th), r.final ? '¡LA 2!' : '¡ESTA!'); }
      });
      // tiempo para elegir
      if (t >= r.b[0] && t < r.b[1]) {
        const k = clamp((t - r.b[0]) / (r.b[1] - r.b[0])), y = 1640;
        x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
      }
      // en la final: explicar por qué las otras no
      if (r.final && t > M.revela + .8) {
        const a = clamp((t - M.revela - .8) / .3);
        x.globalAlpha = a * sale; etiqueta('AL REVÉS', XS[0], YS - 190, ROJO, '#fff', 34, 1, -.05); etiqueta('ESTIRADA', XS[2], YS - 190, ROJO, '#fff', 34, 1, .05);
      }
      x.restore();
    }
  };
})();

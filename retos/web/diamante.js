// Reto 9: ¿en qué caja quedó el diamante?
(() => {
  const XS = [180, 420, 660, 900], Y = 1080, B = 190;
  // lugar (x, y) de cada caja en el tiempo t: los cambios intercambian dos lugares con un arco
  function posiciones(t) {
    const lugar = [0, 1, 2, 3], pos = lugar.map(l => [XS[l], Y]);
    for (const s of D.cambios) {
      if (t < s.t) break;
      const k = suave(clamp((t - s.t) / s.d));
      const ca = lugar.indexOf(s.a), cb = lugar.indexOf(s.b);
      if (k < 1) {
        const arco = Math.sin(k * Math.PI) * 170;
        pos[ca] = [lerp(XS[s.a], XS[s.b], k), Y - arco];
        pos[cb] = [lerp(XS[s.b], XS[s.a], k), Y + arco * .6];
        return { pos, lugar, mueve: true };
      }
      lugar[ca] = s.b; lugar[cb] = s.a;
      pos[ca] = [XS[s.b], Y]; pos[cb] = [XS[s.a], Y];
    }
    return { pos, lugar, mueve: false };
  }
  function caja(px, py, tapa, brillo_) {
    x.save(); x.translate(px, py);
    const g = x.createLinearGradient(0, -B / 2, 0, B / 2); g.addColorStop(0, '#3b2ea8'); g.addColorStop(1, '#1d1660');
    x.fillStyle = g; x.strokeStyle = CIAN; x.lineWidth = 6; x.shadowColor = CIAN; x.shadowBlur = 25 + 25 * brillo_;
    redondo(-B / 2, -B / 2 + 20, B, B - 20, 22); x.fill(); x.stroke();
    // tapa (se levanta)
    x.save(); x.translate(0, -B / 2 + 20 - tapa * 150); x.rotate(-tapa * .25);
    x.fillStyle = '#4b3bc4'; redondo(-B / 2 - 12, -34, B + 24, 40, 14); x.fill(); x.stroke(); x.restore();
    x.shadowBlur = 0; x.fillStyle = hexA('#ffffff', .85); x.font = '800 90px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 0, 18);
    x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const ap = salto(clamp((t - .15) / .5)), { pos } = posiciones(t);
      // tapas: abiertas al presentar, cerradas al empezar, abiertas al revelar
      const abre = t < M.ya ? 1 - clamp((t - M.ya + .5) / .35) : clamp((t - M.revela - .1) / .35);
      const tieneD = D.inicio;
      // diamante: cae en su caja al presentar, aparece al revelar
      const [dx, dy] = pos[tieneD];
      if (t >= M.mira && t < M.ya) {
        const k = clamp((t - M.mira) / .9), yy = lerp(500, dy - 20, suave(k));
        brillo(dx, yy, 160, '#7fe8ff', .6); emoji('💎', dx, yy, 120);
      }
      for (let i = 0; i < 4; i++) {
        const [px, py] = pos[i], res = t >= M.revela && i === tieneD;
        x.save(); x.translate(px, py); x.scale(ap, ap); x.translate(-px, -py);
        x.globalAlpha = t >= M.revela && !res ? 1 - .55 * clamp((t - M.revela) / .4) : 1;
        caja(px, py, abre, res ? 1 : 0); x.restore();
      }
      // flecha que señala la caja al presentar
      if (t >= M.mira + .9 && t < M.ya + .2) {
        const a = clamp((M.ya + .2 - t) / .3); x.save(); x.globalAlpha = a; etiqueta('¡AQUÍ!', dx, dy - 300 + Math.sin(t * 8) * 8, VERDE, '#14112b', 46); x.restore();
      }
      if (t >= M.revela) { const k = salto(clamp((t - M.revela - .2) / .4)); brillo(dx, dy - 170, 220, '#7fe8ff', .8 * k); emoji('💎', dx, dy - 190 - 30 * k, 140 * k); }
      // números de los lugares
      XS.forEach((px, i) => {
        const marca = M['n' + (i + 1)], vivo = (t >= marca && t < marca + .9) || (t >= M.revela && i === D.final);
        x.save(); x.globalAlpha = ap * (t >= M.revela && i !== D.final ? .35 : 1);
        x.fillStyle = vivo ? VERDE : '#fff'; x.beginPath(); x.arc(px, Y + 190, 48, 0, 7); x.fill();
        x.fillStyle = '#14112b'; x.font = '800 60px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(i + 1, px, Y + 194);
        x.restore();
      });
      if (t >= M.revela) { estallido(dx, dy - 150, (t - M.revela - .2) / .9, CIAN); eraEsta(dx, dy - 290, t, '¡LA 3!'); }
    }
  };
})();

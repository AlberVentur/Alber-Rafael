// Reto 2: ¿qué cambió? (memoria)
(() => {
  const CY = 1060, ANCHO = 920, ALTO = 860;
  const geo = r => {
    const s = Math.min(ANCHO / r.c, ALTO / r.f), x0 = W / 2 - s * r.c / 2, y0 = CY - s * r.f / 2;
    return { s, celda: k => [x0 + (k % r.c + .5) * s, y0 + (Math.floor(k / r.c) + .5) * s] };
  };
  // cara que se ve y escala horizontal del giro: 'X' = reverso
  function cara(r, k, t) {
    const d = k * .025, giros = [[r.ini, 'X', 'X'], [r.ta, 'X', 'A'], [r.tc, 'A', 'X'], [r.tb, 'X', 'B']];
    let cara = 'X', esc = 1;
    for (const [tg, de, a] of giros) {
      const u = (t - tg - d) / .3; if (u < 0) break;
      if (u < .5) { cara = de; esc = 1 - u * 2; } else if (u < 1) { cara = a; esc = (u - .5) * 2; } else { cara = a; esc = 1; }
    }
    return [cara, esc];
  }
  function tarjeta(px, py, s, c, esc, item, resalta) {
    const m = s * .88;
    x.save(); x.translate(px, py); x.scale(Math.max(.02, esc), 1);
    if (c === 'X') {
      const g = x.createLinearGradient(0, -m / 2, 0, m / 2); g.addColorStop(0, '#4b3bc4'); g.addColorStop(1, '#2a1f7a');
      x.fillStyle = g; redondo(-m / 2, -m / 2, m, m, m * .16); x.fill();
      x.strokeStyle = hexA(MORADO, .9); x.lineWidth = 4; x.stroke();
      x.fillStyle = hexA('#ffffff', .85); x.font = `800 ${m * .5}px P`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 0, m * .04);
    } else {
      x.fillStyle = resalta ? hexA(VERDE, .25) : 'rgba(255,255,255,.07)'; redondo(-m / 2, -m / 2, m, m, m * .16); x.fill();
      x.strokeStyle = resalta ? VERDE : hexA(CIAN, .45); x.lineWidth = resalta ? 8 : 3;
      if (resalta) { x.shadowColor = VERDE; x.shadowBlur = 30; }
      x.stroke(); x.shadowBlur = 0;
      emoji(item, 0, 0, m * .62);
    }
    x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const R = D.rondas, r = R.findLast(q => t >= q.ini); if (!r) return;
      const g = geo(r), ap = salto(clamp((t - r.ini) / .35));
      const n = r.c * r.f;
      for (let k = 0; k < n; k++) {
        const [px, py] = g.celda(k), [c, esc] = cara(r, k, t);
        const res = k === r.i && t >= r.th;
        const pul = res ? 1 + .08 * Math.sin((t - r.th) * 10) * Math.exp(-(t - r.th) * 2) : 1;
        x.save(); x.translate(px, py); x.scale(ap * pul, ap * pul); x.translate(-px, -py);
        tarjeta(px, py, g.s, c, esc, c === 'A' ? r.A[k] : r.B[k], res);
        x.restore();
      }
      // barra de tiempo para memorizar
      if (t >= r.ta && t < r.tc + .3) {
        const k = clamp((t - r.ta) / (r.tc - r.ta)), y = CY + g.s * r.f / 2 + 50, a = clamp((r.tc + .3 - t) / .3);
        x.save(); x.globalAlpha = a; x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill();
        x.shadowBlur = 0; x.font = '800 44px P'; x.fillStyle = '#fff'; x.textAlign = 'center';
        x.fillText('MEMORIZA ' + Math.ceil((r.tc - t) - .001) + ' s', W / 2, y - 18 + 80);
        x.restore();
      }
      // candidatos 1-2-3 en la última ronda
      if (r.cand && t >= M.pregunta) r.cand.forEach((k, i) => {
        const [px, py] = g.celda(k), e = salto(clamp((t - M.pregunta - i * .12) / .3));
        const marca = M['n' + (i + 1)], vivo = (t >= marca && t < marca + .9) || (t >= M.revela && k === r.i);
        const apaga = t >= M.revela && k !== r.i ? .35 : 1;
        x.save(); x.globalAlpha = apaga; x.translate(px - g.s * .36, py - g.s * .36); x.scale(e * (vivo ? 1.15 : 1), e * (vivo ? 1.15 : 1));
        x.fillStyle = vivo ? VERDE : AMARILLO; x.shadowColor = x.fillStyle; x.shadowBlur = 20; x.beginPath(); x.arc(0, 0, 40, 0, 7); x.fill();
        x.shadowBlur = 0; x.fillStyle = '#14112b'; x.font = '800 50px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(i + 1, 0, 3);
        x.restore();
        if (!(t >= M.revela)) { x.save(); x.strokeStyle = hexA(AMARILLO, .9); x.lineWidth = 5; x.setLineDash([14, 10]);
          const m = g.s * .9; redondo(px - m / 2, py - m / 2, m, m, m * .16); x.globalAlpha = e; x.stroke(); x.restore(); }
      });
      // "antes → ahora" al resolver cada ronda
      if (t >= r.th) {
        const [px, py] = g.celda(r.i), k = salto(clamp((t - r.th - .15) / .3));
        const ty = CY + g.s * r.f / 2 + 120;
        x.save(); x.translate(W / 2, ty); x.scale(k, k);
        x.fillStyle = 'rgba(16,14,44,.92)'; x.strokeStyle = VERDE; x.lineWidth = 4; redondo(-230, -70, 460, 140, 36); x.fill(); x.stroke();
        emoji(r.A[r.i], -120, 0, 84); emoji(r.B[r.i], 120, 0, 84);
        x.fillStyle = '#fff'; x.font = '800 70px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('→', 0, 0);
        x.restore();
        estallido(px, py, (t - r.th) / .9, VERDE);
        if (r.cand) eraEsta(px, py - g.s * .75, t, '¡ERA EL 3!');
      }
    }
  };
})();

// Reto 8: ecuaciones con emojis
(() => {
  const YS = [700, 900, 1100, 1330], E = 120, OP = 96, ESP = 22;
  function ancho(tok) { x.font = `800 ${OP}px P`; return tok.length <= 2 && /\p{Extended_Pictographic}/u.test(tok) ? E * 1.05 : x.measureText(tok).width; }
  window.JUEGO = {
    dibujar(t) {
      const rev = t >= M.revela;
      if (t < M.ya + .3) {                       // portada: frutas que rebotan + "1%"
        const a = clamp((M.ya + .3 - t) / .3);
        x.save(); x.globalAlpha = a;
        ['🍎', '🍌', '🥥'].forEach((f, i) => { const e = salto(clamp((t - .2 - i * .15) / .4));
          emoji(f, 270 + i * 270, 900 - Math.abs(Math.sin(t * 4 + i)) * 60, 190 * e); });
        const e = salto(clamp((t - .9) / .4)); x.translate(540, 1200); x.scale(e, e); x.rotate(-.05);
        etiqueta('SOLO EL 1%', 0, 0, ROJO, '#fff', 80); x.restore();
        if (t < M.ya) return;
      }
      D.filas.forEach((f, fi) => {
        const e = salto(clamp((t - f.t) / .35)); if (e <= 0) return;
        const toks = [...f.k, '=', f.final && t >= M.s ? '43' : f.r];
        const anchos = toks.map(ancho), tot = anchos.reduce((a, b) => a + b, 0) + ESP * (toks.length - 1);
        const y = YS[fi];
        x.save(); x.translate(540, y); x.scale(e, e); x.translate(-540, -y);
        // fondo de la fila
        if (f.final) {
          x.fillStyle = hexA(ROJO, .14); x.strokeStyle = hexA(ROJO, .8); x.lineWidth = 5; x.shadowColor = ROJO; x.shadowBlur = 25;
          redondo(540 - tot / 2 - 40, y - 95, tot + 80, 190, 40); x.fill(); x.stroke(); x.shadowBlur = 0;
        } else { x.fillStyle = 'rgba(255,255,255,.05)'; redondo(540 - tot / 2 - 40, y - 85, tot + 80, 170, 36); x.fill(); }
        // resaltar "🍎 × 🍌" al explicar
        let px = 540 - tot / 2;
        const cajas = [];
        toks.forEach((tok, i) => { cajas.push([px, anchos[i]]); px += anchos[i] + ESP; });
        if (f.final && t >= M.x) {
          const [a] = cajas[2], [b, wb] = cajas[4], k = clamp((t - M.x) / .25);
          x.save(); x.globalAlpha = k; x.strokeStyle = AMARILLO; x.lineWidth = 7; x.shadowColor = AMARILLO; x.shadowBlur = 25;
          redondo(a - 14, y - 78, b + wb - a + 28, 156, 30); x.stroke(); x.restore();
          if (t < M.s + .2 || true) { x.save(); x.globalAlpha = k; etiqueta('= 40', (a + b + wb) / 2, y - 130, AMARILLO, '#14112b', 46); x.restore(); }
        }
        toks.forEach((tok, i) => {
          const [cx, w] = cajas[i], mid = cx + w / 2;
          if (ancho(tok) === E * 1.05) {
            emoji(tok, mid, y, E);
            // valor de cada fruta al revelar
            if (rev) {
              const k = salto(clamp((t - M.revela - .5 - Object.keys(D.valores).indexOf(tok) * .15) / .3));
              if (k > 0) { x.save(); x.translate(mid + 45, y + 55); x.scale(k, k); x.fillStyle = VERDE; x.beginPath(); x.arc(0, 0, 34, 0, 7); x.fill();
                x.fillStyle = '#14112b'; x.font = '800 36px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(D.valores[tok], 0, 3); x.restore(); }
            }
          } else {
            const final = f.final && i === toks.length - 1;
            x.font = `800 ${OP}px P`; x.textAlign = 'center'; x.textBaseline = 'middle';
            x.fillStyle = final ? (t >= M.s ? VERDE : ROJO) : (i === toks.length - 1 ? AMARILLO : '#fff');
            x.shadowColor = x.fillStyle; x.shadowBlur = final ? 25 : 0;
            const pul = final && !rev ? 1 + .08 * Math.sin(t * 8) : 1;
            x.save(); x.translate(mid, y + 6); x.scale(pul, pul); x.fillText(tok, 0, 0); x.restore(); x.shadowBlur = 0;
          }
        });
        x.restore();
        if (f.final && t >= M.s) { estallido(540 + tot / 2 - anchos.at(-1) / 2, y, (t - M.s) / .9, VERDE); }
      });
      opciones(t, D.opciones, [[290, 1620], [540, 1620], [790, 1620]], D.correcta, 104);
      if (rev && t > M.s + .3) { x.save(); x.globalAlpha = clamp((t - M.s - .3) / .3); etiqueta('3 + 40 = 43', 540, 1500, '#fff', '#14112b', 50); x.restore(); }
    }
  };
})();

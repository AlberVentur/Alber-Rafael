// Reto 14: ¿hacia dónde se inclina la balanza? (4 kg a 3 rayas = 6 kg a 2 rayas)
(() => {
  const CX = 540, PY = 1180, PASO = 105;
  function pesa(px, py, kg, col) {
    const w = 90 + kg * 18, h = 80 + kg * 16;
    x.save(); x.translate(px, py);
    const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, mezclaColor(col, '#ffffff', .3)); g.addColorStop(1, mezclaColor(col, '#000000', .4));
    x.fillStyle = g; x.shadowColor = col; x.shadowBlur = 20;
    x.beginPath(); x.moveTo(-w / 2, 0); x.lineTo(w / 2, 0); x.lineTo(w / 2 - 14, -h); x.lineTo(-w / 2 + 14, -h); x.closePath(); x.fill();
    x.shadowBlur = 0; x.strokeStyle = '#14112b'; x.lineWidth = 8; x.beginPath(); x.arc(0, -h - 14, 18, Math.PI, 0); x.stroke();
    x.fillStyle = '#14112b'; x.font = `800 ${40 + kg * 4}px P`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(kg + ' kg', 0, -h / 2 + 3);
    x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const ap = salto(clamp((t - .1) / .5)), rev = t >= M.revela, kr = t - M.revela;
      const quita = rev ? suave(clamp(kr / .45)) : 0;
      const ang = rev ? .035 * Math.sin(kr * 9) * Math.exp(-kr * 2.2) * clamp(kr / .3) : 0;
      x.save(); x.globalAlpha = ap;
      // soporte central
      x.fillStyle = '#c9c3e8'; x.shadowColor = CIAN; x.shadowBlur = 20;
      x.beginPath(); x.moveTo(CX, PY + 8); x.lineTo(CX - 90, PY + 230); x.lineTo(CX + 90, PY + 230); x.closePath(); x.fill(); x.shadowBlur = 0;
      x.fillStyle = '#3a3470'; redondo(CX - 300, PY + 228, 600, 24, 12); x.fill();
      // calzas de los extremos (se retiran al revelar)
      for (const s of [-1, 1]) {
        const bx = CX + s * (420 + quita * 160);
        x.save(); x.globalAlpha *= 1 - quita * .8; x.fillStyle = '#8a5a2b'; x.strokeStyle = '#5a3a18'; x.lineWidth = 4;
        redondo(bx - 40, PY + 18, 80, 210, 8); x.fill(); x.stroke();
        x.strokeStyle = 'rgba(0,0,0,.25)'; for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(bx - 40, PY + 18 + k * 42); x.lineTo(bx + 40, PY + 18 + k * 42); x.stroke(); }
        x.restore();
      }
      // tablón
      x.save(); x.translate(CX, PY); x.rotate(ang);
      x.fillStyle = '#e0a55a'; x.shadowColor = AMARILLO; x.shadowBlur = 18; redondo(-470, -12, 940, 26, 10); x.fill(); x.shadowBlur = 0;
      for (let d = -4; d <= 4; d++) {
        if (!d) continue;
        x.fillStyle = '#14112b'; x.fillRect(d * PASO - 3, -12, 6, 26);
        x.fillStyle = '#c9c5f0'; x.font = '800 42px P'; x.textAlign = 'center'; x.fillText(Math.abs(d), d * PASO, 66);
      }
      const ei = salto(clamp((t - .6) / .4)), ed = salto(clamp((t - .8) / .4));
      x.save(); x.translate(-D.izq[1] * PASO, -12); x.scale(ei, ei); pesa(0, 0, D.izq[0], CIAN); x.restore();
      x.save(); x.translate(D.der[1] * PASO, -12); x.scale(ed, ed); pesa(0, 0, D.der[0], '#ff5fd2'); x.restore();
      x.restore();
      x.restore();
      // rayas: "cuenta las rayas"
      if (t >= M.mira && t < M.pregunta) {
        const k = clamp((t - M.mira) / .4);
        x.save(); x.globalAlpha = k; x.strokeStyle = '#fff'; x.setLineDash([12, 10]); x.lineWidth = 6;
        for (const [d, y] of [[-D.izq[1], 1310], [D.der[1], 1310]]) { x.beginPath(); x.moveTo(CX, y); x.lineTo(CX + d * PASO, y); x.stroke(); }
        x.setLineDash([]);
        etiqueta('LEJOS: 3', CX - 1.5 * PASO - 20, 1440, CIAN, '#14112b', 34); etiqueta('CERCA: 2', CX + 1.5 * PASO + 20, 1440, '#ff5fd2', '#14112b', 34);
        x.restore();
      }
      // opciones
      opciones(t, D.opciones, [[250, 1620], [830, 1620], [540, 1740]], D.correcta, 58);
      if (t >= M.r1 && t < M.r1_fin) {
        const k = clamp((t - M.r1) / (M.r1_fin - M.r1)), y = 1580;
        x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
        x.font = '800 44px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.ceil(M.r1_fin - t - .001) + ' s', W / 2, y + 70);
      }
      if (rev) { estallido(CX, PY - 100, (kr - .5) / .9, VERDE); eraEsta(CX, 760, t - .5, '¡EQUILIBRIO!'); }
      if (M.explica && t >= M.explica) {
        const k = clamp((t - M.explica) / .3), k2 = clamp((t - M.explica - 1.4) / .3);
        x.save(); x.globalAlpha = k; etiqueta('4 × 3 = 12', 250, 900, CIAN, '#14112b', 44); x.globalAlpha = k2; etiqueta('6 × 2 = 12', 830, 900, '#ff5fd2', '#14112b', 44); x.restore();
      }
    }
  };
})();

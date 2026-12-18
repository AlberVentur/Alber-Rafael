// Reto 12: ¿qué llave abre el candado?
(() => {
  const LY = 930, KY = [1330, 1500, 1670], DIENTE = 70, PASO = 22;
  // hoja de llave con dientes (alturas 1-4) que cuelgan hacia abajo
  function hoja(px, py, dientes, col, relleno) {
    x.save(); x.translate(px, py);
    x.beginPath(); x.moveTo(0, -24); x.lineTo(5 * DIENTE + 40, -24); x.lineTo(5 * DIENTE + 60, 0); x.lineTo(5 * DIENTE + 40, 24);
    for (let i = 4; i >= 0; i--) { const h = 24 + dientes[i] * PASO, a = i * DIENTE + 8, b = (i + 1) * DIENTE - 8;
      x.lineTo(b + 4, 24); x.lineTo(b - 6, h); x.lineTo(a + 6, h); x.lineTo(a - 4, 24); }
    x.lineTo(0, 24); x.closePath();
    x.fillStyle = relleno; x.fill(); x.strokeStyle = col; x.lineWidth = 5; x.shadowColor = col; x.shadowBlur = 18; x.stroke();
    x.restore();
  }
  function llave(px, py, dientes, n, col, vivo) {
    x.save(); x.translate(px, py);
    x.strokeStyle = col; x.lineWidth = 10; x.shadowColor = col; x.shadowBlur = 25; x.fillStyle = '#1d1a4a';
    x.beginPath(); x.arc(0, 0, 70, 0, 7); x.fill(); x.stroke();
    x.shadowBlur = 0; x.fillStyle = vivo ? VERDE : '#fff'; x.font = '800 70px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, 0, 6);
    x.restore();
    hoja(px + 70, py, dientes, col, mezclaColor('#ffd27a', '#b8862b', .3));
  }
  window.JUEGO = {
    dibujar(t) {
      const ap = salto(clamp((t - .1) / .5)), rev = t >= M.revela;
      const kv = clamp((t - M.revela - .1) / .8), abre = clamp((t - M.revela - .95) / .3);
      // candado
      x.save(); x.translate(540, LY); x.scale(ap, ap);
      x.strokeStyle = '#c9c3e8'; x.lineWidth = 40; x.lineCap = 'butt'; x.shadowColor = CIAN; x.shadowBlur = 20;
      x.beginPath(); x.moveTo(-130, -150 - abre * 90); x.lineTo(-130, -260 - abre * 90); x.arc(0, -260 - abre * 90, 130, Math.PI, 0); x.lineTo(130, -150 + (abre > 0 ? -abre * 90 : 0)); x.stroke();
      const g = x.createLinearGradient(0, -160, 0, 200); g.addColorStop(0, '#ffcf5a'); g.addColorStop(1, '#c47a12');
      x.fillStyle = g; x.shadowColor = AMARILLO; x.shadowBlur = 40 + 40 * abre; redondo(-260, -170, 520, 360, 50); x.fill(); x.shadowBlur = 0;
      // la cerradura: la forma de los dientes, en hueco oscuro
      x.restore();
      x.save(); x.globalAlpha = ap;
      hoja(540 - 210, LY + 20, D.cerr, kv >= 1 ? VERDE : '#3a2a0a', '#2a1b05');
      x.font = '800 30px P'; x.fillStyle = '#5a3a08'; x.textAlign = 'center'; x.fillText('CERRADURA', 540, LY - 100);
      x.restore();
      // llaves
      D.llaves.forEach((d, i) => {
        const marca = M['n' + (i + 1)], vivo = (t >= marca && t < marca + .9) || (rev && i === D.correcta);
        const e = salto(clamp((t - .5 - i * .15) / .4)); if (e <= 0) return;
        let px = 260, py = KY[i];
        if (rev && i === D.correcta) { px = lerp(260, 540 - 280, suave(kv)); py = lerp(KY[i], LY + 20, suave(kv)); }
        x.save(); x.globalAlpha = rev && i !== D.correcta ? .3 : 1;
        x.translate(px, py); x.scale(e, e); x.translate(-px, -py);
        llave(px, py, d, i + 1, vivo ? VERDE : i === 0 ? CIAN : i === 1 ? '#ff5fd2' : AMARILLO, vivo);
        x.restore();
      });
      // tiempo
      if (t >= M.r1 && t < M.r1_fin) {
        const k = clamp((t - M.r1) / (M.r1_fin - M.r1)), y = 1800;
        x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
        x.font = '800 44px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.ceil(M.r1_fin - t - .001) + ' s', W / 2, y + 70);
      }
      if (abre > 0) { emoji('🔓', 860, LY - 260, 120 * salto(abre)); estallido(540, LY, (t - M.revela - .95) / .9, AMARILLO); eraEsta(540, LY + 260, t - .9, '¡LA 3!'); }
    }
  };
})();

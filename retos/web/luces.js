// Reto 4: ¿cuántas veces se encendió la luz roja?
(() => {
  const LUG = [[260, 900], [540, 900], [820, 900], [260, 1230], [540, 1230], [820, 1230]], RB = 100;
  function lugares(t) {
    let prev = [0, 1, 2, 3, 4, 5].map(i => LUG[i]);
    let cur = prev;
    for (const c of D.cambios) {
      if (t < c.t) break;
      const dest = c.l.map(i => LUG[i]), k = suave(clamp((t - c.t) / c.d));
      cur = prev.map((p, i) => {
        const q = dest[i], arco = Math.sin(k * Math.PI) * (i % 2 ? 90 : -90);
        return [lerp(p[0], q[0], k), lerp(p[1], q[1], k) + arco];
      });
      prev = dest;
    }
    return cur;
  }
  function bombilla(px, py, col, on) {
    x.save();
    // casquillo
    x.fillStyle = '#3b3a55'; redondo(px - 34, py + RB * .78, 68, 46, 10); x.fill();
    x.strokeStyle = '#5c5a80'; x.lineWidth = 4; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(px - 32, py + RB * .78 + 10 + i * 12); x.lineTo(px + 32, py + RB * .78 + 10 + i * 12); x.stroke(); }
    if (on > 0) { brillo(px, py, RB * 3, col, .55 * on); }
    x.beginPath(); x.arc(px, py, RB, 0, 7);
    x.fillStyle = mezclaColor(mezclaColor(col, '#000000', .72), col, on); x.shadowColor = col; x.shadowBlur = 60 * on; x.fill();
    x.shadowBlur = 0; x.lineWidth = 6; x.strokeStyle = hexA(col, .5 + .5 * on); x.stroke();
    if (on > 0) { const g = x.createRadialGradient(px - 30, py - 35, 5, px, py, RB); g.addColorStop(0, hexA('#ffffff', .95 * on)); g.addColorStop(.5, hexA('#ffffff', .15 * on)); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fill(); }
    // filamento
    x.strokeStyle = on > .3 ? '#fff' : hexA('#ffffff', .25); x.lineWidth = 4;
    x.beginPath(); x.moveTo(px - 26, py + 20); x.lineTo(px - 13, py - 12); x.lineTo(px, py + 12); x.lineTo(px + 13, py - 12); x.lineTo(px + 26, py + 20); x.stroke();
    x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const ap = salto(clamp((t - .1) / .5)), pos = lugares(t);
      const on = [0, 0, 0, 0, 0, 0];
      for (const f of D.flashes) if (t >= f.t && t < f.t + f.d + .12) on[f.b] = Math.max(on[f.b], t < f.t + f.d ? 1 : 1 - (t - f.t - f.d) / .12);
      // al presentar: la roja parpadea para enseñarla
      if (t > M.hook + 1.6 && t < M.ya) on[0] = Math.max(on[0], .5 + .5 * Math.sin(t * 8));
      // repaso rápido al revelar
      let cuenta = 0;
      if (t >= M.revela) { const r = t - M.revela - .4; cuenta = clamp(Math.floor(r / .17) + 1, 0, 8); if (r > 0 && r < 8 * .17 && (r % .17) < .1) on[0] = 1; }
      const apaga = t >= M.revela ? .3 : 1;
      for (let i = 5; i >= 0; i--) {
        const [px, py] = pos[i];
        x.save(); x.translate(px, py); x.scale(ap, ap); x.translate(-px, -py);
        x.globalAlpha = i === 0 ? 1 : apaga; bombilla(px, py, D.colores[i], on[i]); x.restore();
      }
      if (t > M.reglas && t < M.ya + .4) {
        const a = clamp((t - M.reglas) / .3) * clamp((M.ya + .4 - t) / .3), [px, py] = pos[0];
        x.save(); x.globalAlpha = a; etiqueta('¡ESTA SÍ CUENTA!', px + 130, py - 150, ROJO, '#fff', 40, 1, -.05); x.restore();
      }
      opciones(t, D.opciones, [[300, 1590], [540, 1590], [780, 1590]], D.correcta, 120);
      if (t >= M.revela) {
        const [px, py] = pos[0];
        x.save(); x.translate(540, 1420); const e = salto(clamp((t - M.revela - .3) / .3)); x.scale(e, e);
        x.fillStyle = 'rgba(16,14,44,.92)'; x.strokeStyle = ROJO; x.lineWidth = 5; redondo(-170, -70, 340, 140, 40); x.fill(); x.stroke();
        emoji('🔴', -70, 0, 80); x.fillStyle = '#fff'; x.font = '800 90px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('×' + cuenta, 60, 6);
        x.restore();
        if (t > M.revela + .4 + 8 * .17) estallido(px, py, (t - M.revela - .4 - 8 * .17) / .9, ROJO);
      }
    }
  };
})();

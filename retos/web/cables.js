// Reto 5: ¿qué cable enciende el foco?
(() => {
  const VIAJE = 1.2;
  function fase(t) {               // fase acumulada: más rápido a partir de "rapido"
    return 1.7 * Math.min(t, M.rapido) + 3.6 * Math.max(0, t - M.rapido);
  }
  function amp(t) {
    let a = 0;
    if (t > M.mueven) a = 70 * clamp((t - M.mueven) / .6);
    if (t > M.rapido) a = lerp(70, 115, clamp((t - M.rapido) / .6));
    if (t > M.pregunta) a = lerp(a, 45, clamp((t - M.pregunta) / .8));
    if (t > M.revela) a *= 1 - clamp((t - M.revela) / .3);
    return a;
  }
  function puntos(c, t) {
    const A = amp(t), f = fase(t);
    return c.map((p, j) => j === 0 || j === c.length - 1 ? [p[0], p[1]] : [p[0] + A * Math.sin(f + p[2]), p[1] + A * .35 * Math.cos(f * .8 + p[2])]);
  }
  // Catmull-Rom -> lista densa de puntos
  function curva(P) {
    const out = [];
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
      for (let s = 0; s < 1; s += 1 / 24) {
        const s2 = s * s, s3 = s2 * s;
        out.push([0, 1].map(k => .5 * (2 * p1[k] + (-p0[k] + p2[k]) * s + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * s2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * s3)));
      }
    }
    out.push(P.at(-1)); return out;
  }
  function trazo(pts, col, ancho, glow, hasta = 1) {
    const n = Math.max(2, Math.floor(pts.length * hasta));
    x.save(); x.strokeStyle = col; x.lineWidth = ancho; x.lineCap = 'round'; x.lineJoin = 'round'; x.shadowColor = col; x.shadowBlur = glow;
    x.beginPath(); pts.slice(0, n).forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.restore();
  }
  window.JUEGO = {
    dibujar(t) {
      const ap = clamp((t - .1) / .6), iguales = clamp((t - M.iguales) / .8), rev = t >= M.revela;
      const kv = clamp((t - M.revela - .25) / VIAJE);
      // enchufes arriba
      const curvas = D.cables.map(c => curva(puntos(c, t)));
      curvas.forEach((pts, i) => {
        const col = mezclaColor(D.colores[i], '#b8b0ff', iguales);
        x.save(); x.globalAlpha = ap * (rev && i !== D.correcta ? .25 : 1);
        trazo(pts, '#0b0a1f', 26, 0, ap); trazo(pts, col, 14, 18, ap);
        x.restore();
      });
      if (rev) {                                 // corriente que recorre el cable correcto
        const pts = curvas[D.correcta];
        trazo(pts, VERDE, 16, 30, kv);
        if (kv > 0 && kv < 1) { const [a, b] = pts[Math.floor(kv * (pts.length - 1))]; brillo(a, b, 90, '#ffffff', .9); bola(a, b, 16, '#ffffff', 1.5); }
      }
      [240, 540, 840].forEach((px, i) => {
        const marca = M['n' + (i + 1)], vivo = (t >= marca && t < marca + .9) || (rev && i === D.correcta);
        x.save(); x.globalAlpha = rev && i !== D.correcta ? .4 : 1;
        x.fillStyle = '#1d1a4a'; x.strokeStyle = vivo ? VERDE : mezclaColor(D.colores[i], '#b8b0ff', iguales); x.lineWidth = 6; x.shadowColor = x.strokeStyle; x.shadowBlur = 20;
        redondo(px - 62, 560, 124, 110, 26); x.fill(); x.stroke(); x.shadowBlur = 0;
        x.fillStyle = vivo ? VERDE : '#fff'; x.font = '800 74px P'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.save(); x.translate(px, 612); const e = vivo && !rev ? 1.18 : 1; x.scale(e, e); x.fillText(i + 1, 0, 4); x.restore();
        x.restore();
      });
      // abajo: el foco y dos puntas muertas
      [240, 540, 840].forEach((px, j) => {
        const py = 1520;
        if (j === D.foco) {
          const luz = rev ? clamp((t - M.revela - .25 - VIAJE) / .2) : 0;
          if (luz > 0) { brillo(px, py, 380, AMARILLO, .7 * luz); estallido(px, py, (t - M.revela - .25 - VIAJE) / .9, AMARILLO); }
          x.save(); x.globalAlpha = .35 + .65 * Math.max(luz, ap * .0 + (rev ? luz : 0)) || .35; emoji('💡', px, py, 170, 1); x.restore();
          if (!luz) { x.save(); x.globalAlpha = .55; x.fillStyle = '#05050f'; x.beginPath(); x.arc(px, py - 20, 70, 0, 7); x.fill(); x.restore(); }
        } else {
          x.save(); x.fillStyle = '#1d1a4a'; x.strokeStyle = hexA('#ffffff', .4); x.lineWidth = 5;
          x.beginPath(); x.arc(px, py, 58, 0, 7); x.fill(); x.stroke();
          x.strokeStyle = ROJO; x.lineWidth = 10; x.lineCap = 'round';
          x.beginPath(); x.moveTo(px - 22, py - 22); x.lineTo(px + 22, py + 22); x.moveTo(px + 22, py - 22); x.lineTo(px - 22, py + 22); x.stroke(); x.restore();
        }
      });
      if (rev) eraEsta(240, 450, t, '¡EL 1!');
    }
  };
})();

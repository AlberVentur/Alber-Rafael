// Reto 15: ¿dónde cae la segunda bola? (cada flecha cambia al pasar una bola)
(() => {
  const SEP = 250, Y0 = 920, DY = 200, YB = 1520;
  const nodo = (r, c) => [540 + (c - r / 2) * SEP, Y0 + r * DY];
  const cub = b => 540 + (b - 1.5) * SEP;
  // estado de flechas en el tiempo t: [r][c] -> {d, k} (k: avance del giro 0..1)
  function estado(t) {
    const f = D.flechas.map(r => r.map(d => ({ d, giro: 0, desde: d })));
    D.caminos.forEach((cam, bi) => {
      const [a, b] = D.tiempos[bi];
      for (let r = 0; r < 3; r++) {
        const tp = a + (b - a) * (r + 1) / 4.2;          // cuando la bola pasa el nodo
        const n = f[r][cam[r][1]];
        if (t >= tp) { const k = clamp((t - tp) / .25); n.desde = n.d; n.d = -n.d; n.giro = k; if (k >= 1) n.desde = n.d; }
      }
    });
    return f;
  }
  // demostración en "mira": la flecha de arriba gira y vuelve
  function demo(t) { if (!M.mira || t < M.mira + .6 || t > M.ya) return 0; const k = (t - M.mira - .6) / 1.2; return k < 0 || k > 1 ? 0 : Math.sin(k * Math.PI); }
  function flecha(px, py, ang, col) {
    x.save(); x.translate(px, py);
    x.fillStyle = '#1d1a4a'; x.strokeStyle = col; x.lineWidth = 6; x.shadowColor = col; x.shadowBlur = 18;
    x.beginPath(); x.arc(0, 0, 50, 0, 7); x.fill(); x.stroke(); x.shadowBlur = 0;
    x.rotate(ang); x.fillStyle = col;
    x.beginPath(); x.moveTo(34, 0); x.lineTo(6, -24); x.lineTo(6, -9); x.lineTo(-30, -9); x.lineTo(-30, 9); x.lineTo(6, 9); x.lineTo(6, 24); x.closePath(); x.fill();
    x.restore();
  }
  function posBola(cam, k) {
    const pts = [[540, Y0 - 190], ...cam.slice(0, 3).map(([r, c]) => nodo(r, c)), [cub(cam[3][1]), YB + 70]];
    const s = k * 4, i = Math.min(3, Math.floor(s)), f = s - i, e = f * f * (2 - f);
    return [lerp(pts[i][0], pts[i + 1][0], e), lerp(pts[i][1], pts[i + 1][1], f) - Math.sin(f * Math.PI) * 30];
  }
  window.JUEGO = {
    dibujar(t) {
      const rev = t >= M.revela, f = estado(t), dm = demo(t);
      const ap = clamp((t - .1) / .4);
      x.save(); x.globalAlpha = ap;
      // canales
      x.strokeStyle = 'rgba(160,150,255,.22)'; x.lineWidth = 6; x.setLineDash([12, 12]);
      x.beginPath(); x.moveTo(540, Y0 - 190); x.lineTo(540, Y0); x.stroke();
      for (let r = 0; r < 3; r++) for (let c = 0; c <= r; c++) {
        const [a, b] = nodo(r, c);
        for (const d of [0, 1]) { const [p, q] = r < 2 ? nodo(r + 1, c + d) : [cub(c + d), YB]; x.beginPath(); x.moveTo(a, b); x.lineTo(p, q); x.stroke(); }
      }
      x.setLineDash([]);
      // embudo
      x.fillStyle = '#3a3470'; x.beginPath(); x.moveTo(470, Y0 - 250); x.lineTo(610, Y0 - 250); x.lineTo(565, Y0 - 190); x.lineTo(515, Y0 - 190); x.fill();
      // cubetas
      for (let b = 0; b < 4; b++) {
        const n = b + 1, marca = M['n' + n], vivo = (marca !== undefined && t >= marca && t < marca + .9) || (rev && b === D.caminos[1][3][1]);
        const col = vivo ? VERDE : '#8a84b8', bx = cub(b);
        x.save(); x.globalAlpha *= rev && !vivo ? .45 : 1;
        x.strokeStyle = col; x.lineWidth = 8; x.shadowColor = col; x.shadowBlur = vivo ? 25 : 8;
        x.beginPath(); x.moveTo(bx - 85, YB); x.lineTo(bx - 70, YB + 140); x.lineTo(bx + 70, YB + 140); x.lineTo(bx + 85, YB); x.stroke();
        x.shadowBlur = 0; x.font = '800 70px P'; x.fillStyle = vivo ? VERDE : '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, bx, YB + 215);
        x.restore();
      }
      // flechas
      for (let r = 0; r < 3; r++) for (let c = 0; c <= r; c++) {
        const n = f[r][c], [px, py] = nodo(r, c);
        const ad = d => d > 0 ? Math.atan2(DY, SEP / 2) : Math.atan2(DY, -SEP / 2);
        let ang = n.giro > 0 && n.giro < 1 ? lerp(ad(n.desde), ad(n.d), suave(n.giro)) : ad(n.d);
        if (r === 0 && dm > 0) ang = lerp(ad(n.d), ad(-n.d), dm);
        flecha(px, py, ang, n.d > 0 ? AMARILLO : CIAN);
      }
      x.restore();
      // bolas
      D.caminos.forEach((cam, bi) => {
        const [a, b] = D.tiempos[bi];
        const k = clamp((t - a) / (b - a)), col = bi ? ROJO : '#ffffff';
        let px, py;
        if (t < a) { px = 540 + (bi ? 80 : -80); py = Y0 - 300; }
        else [px, py] = posBola(cam, k);
        if (t >= b) { px = cub(cam[3][1]) + (bi ? 25 : -25); py = YB + 105; }
        bola(px, py, 34, col, t >= b && bi ? 1.6 : 1);
        if (t < a + .1) { x.font = '800 30px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(bi ? '2.ª' : '1.ª', px, py - 52); }
      });
      if (t >= M.mira && t < M.r1) { x.save(); x.globalAlpha = clamp((t - M.mira) / .4) * clamp((M.r1 - t) / .3); etiqueta('LA FLECHA CAMBIA AL PASAR', 540, 1850, ROJO, '#fff', 34); x.restore(); }
      if (t >= M.r1 && t < M.r1_fin) {
        const k = clamp((t - M.r1) / (M.r1_fin - M.r1)), y = 1800;
        x.fillStyle = 'rgba(255,255,255,.12)'; redondo(W / 2 - 300, y, 600, 16, 8); x.fill();
        x.fillStyle = k > .7 ? ROJO : CIAN; x.shadowColor = x.fillStyle; x.shadowBlur = 16; redondo(W / 2 - 300, y, Math.max(16, 600 * (1 - k)), 16, 8); x.fill(); x.shadowBlur = 0;
        x.font = '800 40px P'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.ceil(M.r1_fin - t - .001) + ' s', W / 2, y + 58);
      }
      if (rev) { const bx = cub(D.caminos[1][3][1]); estallido(bx, YB + 80, (t - M.revela - .1) / .9, VERDE); eraEsta(bx, YB - 90, t, '¡LA 2!'); }
    }
  };
})();

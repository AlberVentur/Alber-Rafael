// Batalla de Súper Chat: ¿quién gana? (resultado en el próximo video)
(() => {
  const FOTOS = {}, PY = 880, R = 205;
  const lados = () => [[D.a, 275, -1], [D.b, 805, 1]];
  function foto(img, px, py, r, col, brillo_) {
    x.save(); x.shadowColor = col; x.shadowBlur = 40 + 40 * brillo_;
    x.fillStyle = col; x.beginPath(); x.arc(px, py, r + 12, 0, 7); x.fill(); x.shadowBlur = 0;
    x.beginPath(); x.arc(px, py, r, 0, 7); x.clip();
    // la captura ya viene recortada en círculo: se toma el centro
    const s = Math.min(img.width, img.height) * .9, sx = (img.width - s) / 2, sy = (img.height - s) / 2;
    x.drawImage(img, sx, sy, s, s, px - r, py - r, 2 * r, 2 * r);
    x.restore();
  }
  function mensaje(px, py, user, monto, txt, col, e) {
    x.save(); x.translate(px, py); x.scale(e, e);
    x.fillStyle = 'rgba(16,14,44,.94)'; x.strokeStyle = col; x.lineWidth = 4; redondo(-440, -58, 880, 116, 30); x.fill(); x.stroke();
    x.fillStyle = '#3a3660'; x.beginPath(); x.arc(-385, 0, 36, 0, 7); x.fill(); emoji('🙂', -385, 0, 44);
    x.fillStyle = '#c8c6e0'; x.font = '600 32px P'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(user, -330, -22);
    insignia(-330 + 95, 24, monto, .55);
    x.fillStyle = '#fff'; x.font = '800 50px P'; x.textAlign = 'right'; x.fillText(txt, 410, 4);
    x.restore();
  }
  window.JUEGO = {
    async preparar() {
      await Promise.all(['a', 'b'].map(k => new Promise((ok, mal) => { const i = new Image(); i.onload = () => { FOTOS[k] = i; ok(); }; i.onerror = mal; i.src = D[k].foto; })));
      await document.fonts.load(`40px ${EMO}`, '🔥⚡🏆🙂⏰🪙🔒');
    },
    dibujar(t) {
      const rev = t >= M.revela;
      // título
      const et = salto(clamp((t - .2) / .5)) * (1 - clamp((t - M.comenta + .2) / .3));
      x.save(); x.translate(540, 520); x.scale(et, et); x.rotate(-.03);
      etiqueta('BATALLA DE SÚPER CHAT', 0, 0, '#ff2d55', '#fff', 60, 1 + .03 * Math.sin(t * 6));
      emoji('🔥', -420, -10, 80); emoji('🔥', 420, -10, 80);
      x.restore();
      // fotos que entran desde los lados
      lados().forEach(([L, px, dir], i) => {
        const k = salto(clamp((t - .3 - i * .1) / .55)), ox = (1 - k) * dir * 700;
        const marca = i ? M.s2 : M.s1, vivo = t >= marca && t < marca + 1.1;
        const pul = vivo ? 1 + .08 * Math.sin((t - marca) * 14) * Math.exp(-(t - marca) * 2) + .05 : 1;
        const golpe = rev ? 0 : Math.sin(t * 2.2 + i * Math.PI) * 6;
        x.save(); x.translate(px + ox, PY + golpe); x.scale(pul, pul);
        foto(FOTOS[i ? 'b' : 'a'], 0, 0, R, L.c, vivo ? 1 : .3 + .2 * Math.sin(t * 3 + i * 3));
        x.restore();
        // nombre
        x.save(); x.globalAlpha = k; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
        x.shadowColor = L.c; x.shadowBlur = 25;
        L.n.forEach((ln, j) => { x.font = `800 ${L.n.length > 1 ? 50 : 62}px P`; x.fillText(ln, px + ox, PY + R + 70 + j * 56); });
        x.restore();
      });
      // VS / trofeo
      const ev = salto(clamp((t - .7) / .4));
      x.save(); x.translate(540, PY); x.scale(ev, ev);
      if (!rev) {
        x.rotate(Math.sin(t * 20) * .04);
        x.font = '800 150px P'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.lineWidth = 14; x.strokeStyle = '#14112b'; x.strokeText('VS', 0, 8);
        x.fillStyle = AMARILLO; x.shadowColor = AMARILLO; x.shadowBlur = 40; x.fillText('VS', 0, 8);
        emoji('⚡', -10, -120, 80, .6 + .4 * Math.abs(Math.sin(t * 7)));
      } else {
        const k = salto(clamp((t - M.revela) / .4));
        x.scale(k, k); brillo(0, 0, 260, AMARILLO, .5); emoji('🏆', 0, 0, 190);
        x.font = '800 120px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
        x.lineWidth = 12; x.strokeStyle = '#14112b'; x.strokeText('?', 0, 10); x.fillText('?', 0, 10);
      }
      x.restore();
      // zona de abajo, cambia según lo que dice la voz
      const zona = (a, b) => clamp((t - a) / .3) * clamp((b - t) / .3);
      // 1) cómo votar
      let a = zona(M.ya, M.puntos);
      if (a > 0) {
        x.save(); x.globalAlpha = a;
        insignia(540, 1340, 'Súper Gracias', salto(clamp((t - M.ya) / .4)));
        mensaje(540, 1480, D.a.u || '@fan_supremo', 'US$5', D.a.msj, D.a.c, salto(clamp((t - M.ya - .8) / .35)));
        mensaje(540, 1620, D.b.u || '@fan_carlos', 'US$10', D.b.msj, D.b.c, salto(clamp((t - M.ya - 1.3) / .35)));
        x.restore();
      }
      // 2) cada dólar es un voto: barra de fuerzas
      a = zona(M.puntos, M.pregunta);
      if (a > 0) {
        const bx = 120, bw = 840, by = 1430, bh = 90, p = .5 + .12 * Math.sin((t - M.puntos) * 3.1) * Math.cos((t - M.puntos) * 1.3);
        x.save(); x.globalAlpha = a;
        x.fillStyle = 'rgba(255,255,255,.1)'; redondo(bx, by, bw, bh, 45); x.fill();
        x.save(); redondo(bx, by, bw, bh, 45); x.clip();
        x.fillStyle = D.a.c; x.fillRect(bx, by, bw * p, bh); x.fillStyle = D.b.c; x.fillRect(bx + bw * p, by, bw * (1 - p), bh); x.restore();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(bx + bw * p, by + bh / 2, 58, 0, 7); x.fill();
        x.fillStyle = '#14112b'; x.font = '800 64px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', bx + bw * p, by + bh / 2 + 4);
        x.font = '800 40px P'; x.fillStyle = '#fff'; x.fillText('1 DÓLAR = 1 VOTO', 540, 1360);
        x.restore();
        // monedas que vuelan a cada lado
        for (let i = 0; i < 10; i++) {
          const q = ((t - M.puntos) * 1.4 + i * .23) % 1, lado = i % 2 ? 805 : 275;
          emoji('🪙', lerp(540 + (i % 3 - 1) * 200, lado, suave(q)), lerp(1700, PY, suave(q)), 60, a * (1 - q) * clamp((t - M.puntos - i * .1) * 3));
        }
      }
      // 3) 24 horas
      a = zona(M.pregunta, M.revela + .2);
      if (a > 0) {
        const r = Math.max(0, 24 * 3600 - (t - M.pregunta) * 9871), hh = Math.floor(r / 3600), mm = Math.floor(r / 60) % 60, ss = Math.floor(r) % 60;
        const txt = [hh, mm, ss].map(v => String(v).padStart(2, '0')).join(':');
        x.save(); x.globalAlpha = a; x.translate(540, 1470); const e = salto(clamp((t - M.pregunta) / .35)); x.scale(e, e);
        x.fillStyle = 'rgba(16,14,44,.94)'; x.strokeStyle = ROJO; x.lineWidth = 6; x.shadowColor = ROJO; x.shadowBlur = 30; redondo(-400, -110, 800, 220, 50); x.fill(); x.stroke(); x.shadowBlur = 0;
        emoji('⏰', -300, 0, 110);
        x.fillStyle = '#fff'; x.font = '800 110px P'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 70, 8);
        x.restore();
      }
      // 4) resultado en el próximo video
      a = zona(M.revela, 1e9);
      if (a > 0) {
        x.save(); x.globalAlpha = a; x.translate(540, 1460); const e = salto(clamp((t - M.revela - .2) / .4)); x.scale(e, e); x.rotate(-.03);
        etiqueta('RESULTADO EN EL PRÓXIMO VIDEO', 0, 0, VERDE, '#14112b', 50);
        x.restore();
        x.save(); x.globalAlpha = a * clamp((t - M.revela - .6) / .3); x.font = '700 40px P'; x.fillStyle = '#c8c6e0'; x.textAlign = 'center';
        x.fillText('⏳ en 24 horas', 540, 1580); x.restore();
        estallido(540, PY, (t - M.revela) / .9, AMARILLO);
      }
    }
  };
})();

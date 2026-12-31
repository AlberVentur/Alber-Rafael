// Todos los sonidos se generan aquí mismo, sin archivos de audio.
let c, sal, ruido, eco, viento, lluviaG, vientoF, listo = false; export let volumen = .8;
export function iniciarSonido() {
  if (listo) { c.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  c = new A(); sal = c.createGain(); sal.gain.value = volumen; const comp = c.createDynamicsCompressor(); sal.connect(comp).connect(c.destination);
  const n = c.sampleRate * 3; ruido = c.createBuffer(1, n, c.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const ir = c.createBuffer(2, c.sampleRate * 2.4, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.4); }
  eco = c.createConvolver(); eco.buffer = ir; const eg = c.createGain(); eg.gain.value = .5; eco.connect(eg).connect(sal);
  const lazo = (tipo, f, q) => { const s = c.createBufferSource(); s.buffer = ruido; s.loop = true; const b = c.createBiquadFilter(); b.type = tipo; b.frequency.value = f; b.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(b).connect(g).connect(sal); s.start(0, Math.random() * 2); return [g, b]; };
  [viento, vientoF] = lazo("bandpass", 320, .8); [lluviaG] = lazo("highpass", 1400, .3); listo = true;
}
export function ponerVolumen(v) { volumen = v; if (listo) sal.gain.value = v; }
export function ambiente(t, lluvia, vel, techo) { if (!listo) return; const k = c.currentTime, r = .5 + Math.sin(t * .31) * .25 + Math.sin(t * .83) * .16; viento.gain.setTargetAtTime((.05 + r * .09 + vel * .006) * (techo ? .35 : 1), k, .4); vientoF.frequency.setTargetAtTime(230 + r * 330 + vel * 12, k, .4); lluviaG.gain.setTargetAtTime(lluvia * (techo ? .09 : .17), k, .5); }
const golpe = (tipo, f0, f1, dur, vol, { q = .8, eq = 0, ini = 0, dst } = {}) => { const t = c.currentTime + ini, s = c.createBufferSource(); s.buffer = ruido; const b = c.createBiquadFilter(); b.type = tipo; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + dur); const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(b).connect(g); g.connect(dst || sal); if (eq) { const e = c.createGain(); e.gain.value = eq; g.connect(e).connect(eco); } s.start(t, Math.random() * 2, dur + .05); };
const tono = (tipo, f0, f1, dur, vol, ini = 0, eq = 0, sube = .004) => { const t = c.currentTime + ini, o = c.createOscillator(), g = c.createGain(); o.type = tipo; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + sube); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(sal); if (eq) { const e = c.createGain(); e.gain.value = eq; g.connect(e).connect(eco); } o.start(t); o.stop(t + dur + .05); };
export const suena = {
  disparo([v, f, d], dist = 0) { if (!listo) return; const a = v * .75 / (1 + dist * .035), l = dist > 60; if (!l) golpe("highpass", 2600, 900, .05, a * .8); golpe("lowpass", l ? 1300 : 5200, 180, d, a, { eq: .55 }); tono("sine", f, 38, d * .7, a * .9); },
  paso(corre, mojado) { if (!listo) return; golpe("bandpass", mojado ? 1500 : 900 + Math.random() * 300, mojado ? 500 : 420, corre ? .11 : .15, corre ? .13 : .075, { q: .6 }); },
  casco(v) { if (!listo) return; golpe("lowpass", 700, 120, .09, .3 * v); tono("sine", 105 + Math.random() * 20, 48, .08, .3 * v); },
  trueno(d) { if (!listo) return; golpe("lowpass", 420, 45, 3.4, .75, { ini: d, eq: .8 }); golpe("lowpass", 1600, 90, .8, .3, { ini: d }); },
  moneda() { if (!listo) return; for (let i = 0; i < 6; i++) tono("triangle", 1900 + Math.random() * 1500, 1700 + Math.random() * 900, .22, .09, i * .06, .2); },
  cofre() { if (!listo) return; golpe("bandpass", 500, 1500, .5, .12, { q: 6 }); golpe("lowpass", 500, 80, .18, .4, { ini: .42 }); },
  puerta(ab) { if (!listo) return; golpe("bandpass", ab ? 380 : 620, ab ? 760 : 330, .5, .16, { q: 9 }); golpe("lowpass", 420, 70, .16, ab ? .15 : .55, { ini: ab ? 0 : .3 }); },
  seguro() { if (!listo) return; golpe("bandpass", 2100, 900, .06, .4, { q: 3 }); golpe("lowpass", 600, 90, .12, .5, { ini: .11 }); },
  comer() { if (!listo) return; for (let i = 0; i < 4; i++) golpe("bandpass", 1300, 500, .08, .2, { q: 1.4, ini: i * .17 }); },
  dano() { if (!listo) return; golpe("lowpass", 900, 120, .16, .5); tono("sawtooth", 170, 90, .18, .12); },
  aullido(v = .1) { if (!listo) return; tono("sine", 330, 620, .7, v, 0, .9, .3); tono("sine", 620, 400, 1.7, v, .6, .9, .15); },
  relincho() { if (!listo) return; for (let i = 0; i < 9; i++) tono("sawtooth", 1150 - i * 75, 950 - i * 70, .1, .045, i * .085, .4, .02); },
  silbido() { if (!listo) return; tono("sine", 1500, 2500, .22, .16, 0, .4, .03); tono("sine", 2300, 1500, .4, .16, .26, .4, .03); },
  clic() { if (!listo) return; tono("triangle", 700, 500, .05, .08); },
  no() { if (!listo) return; tono("square", 190, 140, .16, .05); },
  avion(v) { if (!listo) return; golpe("lowpass", 260, 170, 1.1, v, { q: 3 }); tono("sawtooth", 88, 84, 1.1, v * .35, 0, .3, .3); }
};

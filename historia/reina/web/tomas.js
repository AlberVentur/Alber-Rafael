// Puesta en escena de cada toma. tt = segundos dentro de la toma, d = duración, h = ayudas (eventos de voz).
// Devuelve {esc, v, cam: [[t, cx, cy, zoom, 'suave'|'golpe'], ...], actores: [...], frente: fn}
const S = (tt, pares) => { let v = pares[0][1]; for (const [t, val] of pares) if (tt >= t) v = val; return v; };
const M = (tt, t0, t1, a, b) => lerp(a, b, suave(clamp((tt - t0) / (t1 - t0))));
const TOMA = {};
const PISO = 960;
const T_ = o => ({ tipo: 'tu', voz: 'T', y: PISO, s: 1, ...o });
const R_ = o => ({ tipo: 'reina', voz: 'R', y: PISO, s: 1, ...o });
const C_ = o => ({ tipo: 'malvar', voz: 'C', y: PISO, s: 1, ...o });
const P_ = o => ({ tipo: 'principe', voz: 'P', y: PISO, s: 1, ...o });
const G_ = o => ({ tipo: 'guardia', y: PISO, s: 1, pose: 'lanza', ...o });
const A_ = o => ({ tipo: 'aldeano', y: PISO, s: .9, ...o });

TOMA.titulo = (tt, d) => ({ esc: 'aposento', cam: [[0, 960, 420, 2.4], [d, 960, 470, 1.9]],
  actores: [R_({ x: 960, y: 1010, s: 1.05, f: 1, expr: S(tt, [[0, 'picara'], [d * .55, 'enojada'], [d * .8, 'picara']]), pose: 'espada', mira: -.2 })], titulo: true });
TOMA.reino = (tt, d) => ({ esc: 'castillo', cam: [[0, 960, 500, 1.35], [d, 960, 430, 1.08]], actores: [] });
TOMA.tu_cama = (tt, d) => ({ esc: 'cuarto', v: 'dia', cam: [[0, 1000, 560, 1.25], [d, 900, 560, 1.4]],
  actores: [T_({ x: 1000, s: .95, expr: S(tt, [[0, 'normal'], [d * .55, 'triste'], [d * .8, 'feliz']]), pose: S(tt, [[0, 'reposo'], [d * .8, 'sostiene']]), item: 'pan', mira: S(tt, [[0, -.4], [d * .4, .6]]) })] });
TOMA.puesto = (tt, d) => ({ esc: 'mercado', cam: [[0, 600, 560, 1.2], [d * .55, 300, 620, 1.9], [d, 280, 640, 2.2]],
  actores: [T_({ x: 170, y: 990, s: .85, pose: S(tt, [[0, 'amasa'], [d * .45, 'sostiene']]), item: 'pan', expr: 'feliz' }),
    A_({ x: 620, color: '#6b8f5e', sombrero: 'paja', camina: true, x2: 1 }), A_({ x: 1300, color: '#b8564a', falda: true, f: -1, sem: 7 }), A_({ x: 1750, color: '#5b7fa8', delantal: true, f: -1, sem: 9 })] });
TOMA.carruaje_llega = (tt, d, h) => {
  PLAN_TOMA.carr = clamp((tt - d * .25) / (d * .6));
  const inclina = tt > d * .35 ? 'reverencia' : 'reposo', nx = M(tt, d * .6, d, 1150, 820);
  return { esc: 'mercado', v: 'carruaje', cam: [[0, 960, 560, 1.0], [d * .6, 960, 560, 1.05], [d * .85, 900, 640, 1.5], [d, 860, 660, 1.7]],
    actores: [A_({ x: 380, color: '#6b8f5e', sombrero: 'paja', pose: inclina, expr: 'cerrados' }), A_({ x: 1700, color: '#b8564a', falda: true, f: -1, pose: inclina, sem: 7 }),
      T_({ x: 170, y: 990, s: .85, pose: inclina, expr: tt > d * .6 ? 'sorpresa' : 'normal' }),
      { tipo: 'nino', x: nx, y: 1000, s: .9, f: -1, camina: tt > d * .6, color: '#e0b458', expr: 'feliz', pelota: [nx - 90 + Math.sin(tt * 6) * 10, 975 - Math.abs(Math.sin(tt * 6)) * 60] }] };
};
TOMA.salvas_nino = (tt, d) => {
  const sal = clamp((tt - .4) / .8), tx = lerp(170, 780, ease(sal)), nx = M(tt, .9, 1.6, 820, 520);
  PLAN_TOMA.carr = 1 - .06 * Math.exp(-Math.max(0, tt - 1.5) * 4) * clamp((tt - 1.2) * 4);
  return { esc: 'mercado', v: 'carruaje', cam: [[0, 800, 600, 1.4], [1.2, 800, 600, 1.4], [1.5, 900, 520, 1.9, 'golpe'], [d, 880, 520, 2.0]],
    actores: [{ tipo: 'nino', x: nx, y: 1000, s: .9, f: -1, color: '#e0b458', expr: tt < 1 ? 'feliz' : 'sorpresa' }, T_({ x: tx, y: 990, s: .95, f: 1, camina: sal > 0 && sal < 1, expr: tt > 1.4 ? 'sorpresa' : 'enojada', pose: tt > 1.3 ? 'brazos_arriba' : 'reposo' })] };
};
TOMA.reina_baja = (tt, d, h) => {
  const r0 = h.at('R', 0) ?? d - 2;
  return { esc: 'mercado', v: 'carruaje_para', cam: [[0, 1300, 560, 1.25], [d * .5, 1250, 520, 1.45], [r0 - .1, 1250, 520, 1.45], [r0 + .2, 1180, 420, 2.3, 'golpe'], [d, 1180, 420, 2.4]],
    actores: [T_({ x: 820, y: 990, s: .95, expr: 'sorpresa' }), R_({ x: M(tt, 0, 1.5, 1500, 1250), y: 990, s: 1, f: -1, camina: tt < 1.5, pose: 'espada', expr: 'enojada', mira: -.6 })] };
};
TOMA.ofreces_pan = (tt, d) => ({ esc: 'mercado', v: 'carruaje_para', cam: [[0, 860, 470, 2.0], [d, 880, 470, 2.2]],
  actores: [T_({ x: 820, y: 990, s: .95, expr: 'picara', pose: 'ofrece', item: 'pan', mira: .8 }), R_({ x: 1250, y: 990, f: -1, pose: 'espada', expr: 'enojada' })] });
TOMA.reina_duda = (tt, d) => ({ esc: 'mercado', v: 'carruaje_para', cam: [[0, 1050, 560, 1.3], [d * .4, 1050, 560, 1.35], [d * .7, 1230, 430, 2.2, 'golpe'], [d, 1230, 430, 2.35]],
  actores: [A_({ x: 380, color: '#6b8f5e', sombrero: 'paja', expr: 'sorpresa' }), A_({ x: 1700, color: '#b8564a', falda: true, f: -1, expr: 'sorpresa', sem: 7 }),
    T_({ x: 820, y: 990, s: .95, pose: 'ofrece', item: 'pan', expr: 'normal' }), R_({ x: 1250, y: 990, f: -1, pose: 'espada', expr: S(tt, [[0, 'enojada'], [d * .45, 'normal'], [d * .75, 'sorpresa']]), mira: S(tt, [[0, -.9], [d * .35, -.2], [d * .55, -.9]]) })] });
TOMA.reina_se_va = (tt, d) => {
  const rx = M(tt, d * .25, d * .55, 1250, 1500), sale = tt > d * .55;
  PLAN_TOMA.carr = 1 + Math.max(0, tt - d * .6) / (d * .3) * .6;
  return { esc: 'mercado', v: 'carruaje', cam: [[0, 1000, 560, 1.2], [d * .6, 1100, 560, 1.15], [d * .75, 850, 520, 1.9, 'golpe'], [d, 830, 520, 2.1]],
    actores: [T_({ x: 820, y: 990, s: .95, pose: tt < d * .2 ? 'ofrece' : 'reposo', item: tt < d * .2 ? 'pan' : null, expr: tt > d * .7 ? 'triste' : 'sorpresa' }),
      ...(sale ? [] : [R_({ x: rx, y: 990, f: tt > d * .25 ? 1 : -1, camina: tt > d * .25, pose: 'reposo', item: 'pan', expr: 'picara' })])] };
};
TOMA.guardias_puerta = (tt, d) => ({ esc: 'cuarto', v: tt < d * .45 ? 'golpes' : 'noche', cam: [[0, 1300, 560, 1.4], [d * .4, 1300, 560, 1.5], [d * .5, 1100, 560, 1.1, 'golpe'], [d, 1050, 560, 1.2]],
  actores: [T_({ x: 950, s: .95, expr: tt < d * .45 ? 'sorpresa' : 'triste', camina: tt > d * .75, f: tt > d * .5 ? 1 : -1 }),
    ...(tt > d * .45 ? [G_({ x: 1450, f: -1, expr: 'enojada' }), G_({ x: 1680, f: -1, expr: 'enojada' })] : [])] });
TOMA.ante_trono = (tt, d, h) => {
  const c0 = h.at('C', 0) ?? d, r0 = h.at('R', 0) ?? d;
  return { esc: 'trono', cam: [[0, 960, 500, 1.0], [c0 - .2, 960, 520, 1.15], [c0 + .1, 760, 430, 1.9, 'golpe'], [r0 - .1, 780, 430, 2.0], [r0 + .1, 1000, 400, 2.0, 'golpe'], [d, 1000, 400, 2.1]],
    actores: [R_({ x: 1000, y: 800, s: .95, pose: 'espada', expr: tt > r0 ? 'enojada' : 'picara' }), C_({ x: 700, y: 840, f: 1, expr: 'picara', pose: tt > c0 && tt < r0 ? 'senala' : 'reposo' }),
      T_({ x: 1250, y: 1060, s: 1.05, f: -1, expr: 'sorpresa', pose: 'agarrado' }), G_({ x: 1450, y: 1060, f: -1 }), G_({ x: 1050, y: 1080, f: 1 })] };
};
TOMA.reina_decreta = (tt, d) => ({ esc: 'trono', cam: [[0, 1000, 430, 2.0], [d * .55, 1000, 430, 2.2], [d * .65, 1150, 560, 1.4, 'golpe'], [d, 1150, 560, 1.5]],
  actores: [R_({ x: 1000, y: 800, s: .95, pose: 'reposo', expr: S(tt, [[0, 'normal'], [d * .5, 'picara']]), mira: .5 }), C_({ x: 700, y: 840, expr: tt > d * .6 ? 'enojada' : 'picara' }),
    T_({ x: 1250, y: 1060, s: 1.05, f: -1, expr: tt > d * .65 ? 'feliz' : 'sorpresa', pose: tt > d * .65 ? 'brazos_arriba' : 'reposo' })] });
TOMA.malvar_mira = (tt, d) => ({ esc: 'trono', cam: [[0, 1200, 520, 1.5], [d * .5, 1200, 520, 1.6], [d * .6, 700, 420, 2.3, 'golpe'], [d, 700, 420, 2.45]],
  actores: [C_({ x: 700, y: 840, expr: 'enojada', mira: .9 }), T_({ x: 1250, y: 1060, s: 1.05, f: -1, expr: 'feliz', pose: 'saluda' })] });
TOMA.nuevo_cuarto = (tt, d) => ({ esc: 'aposento', v: 'noche', cam: [[0, 960, 540, 1.1], [d, 960, 600, 1.35]],
  actores: [T_({ x: 960, y: 1000, s: .95, expr: S(tt, [[0, 'sorpresa'], [d * .5, 'feliz'], [d * .8, 'triste']]), pose: S(tt, [[0, 'brazos_arriba'], [d * .5, 'reposo']]) })] });
TOMA.hornear = (tt, d) => ({ esc: 'cocina', cam: [[0, 800, 560, 1.15], [d * .5, 900, 540, 1.3], [d, 1000, 480, 1.6]],
  actores: [T_({ x: 620, y: 990, s: .95, pose: S(tt, [[0, 'amasa'], [d * .3, 'sostiene']]), item: 'bandeja', expr: 'feliz', gorro: true }),
    R_({ x: M(tt, d * .25, d * .5, 1500, 1050), y: 990, f: -1, camina: tt > d * .25 && tt < d * .5, pose: 'reposo', expr: S(tt, [[0, 'picara'], [d * .55, 'normal']]), mira: -.6 })] });
TOMA.harina = (tt, d, h) => {
  const r0 = h.at('R', 0) ?? d;
  return { esc: 'cocina', v: 'harina', cam: [[0, 820, 560, 1.3], [d * .3, 820, 560, 1.35], [d * .35, 950, 420, 2.1, 'golpe'], [r0, 950, 430, 2.2], [d, 900, 520, 1.6]],
    actores: [T_({ x: 620, y: 990, s: .95, pose: 'amasa', expr: 'feliz', gorro: true, harina: tt > d * .3 }), R_({ x: 950, y: 990, f: -1, pose: tt < d * .3 ? 'amasa' : 'mano_corazon', harina: tt > d * .3, expr: tt > d * .3 ? 'feliz' : 'normal' }),
      A_({ x: 1500, color: '#e9e4d8', sombrero: 'chef', f: -1, expr: tt > d * .4 ? 'sorpresa' : 'normal', pose: tt > d * .4 ? 'brazos_arriba' : 'reposo' })] };
};
TOMA.ventana = (tt, d, h) => {
  const r0 = h.at('R', 0) ?? d;
  return { esc: 'aposento', cam: [[0, 960, 540, 1.05], [r0 - .3, 960, 560, 1.2], [r0, 1060, 470, 1.9, 'golpe'], [d, 1060, 480, 2.05]],
    actores: [R_({ x: 1060, y: 1000, f: -1, pose: 'reposo', sinCorona: false, expr: tt > r0 ? 'triste' : 'normal', mira: -.5 }), T_({ x: 780, y: 1000, s: .95, expr: tt > r0 ? 'triste' : 'normal', mira: .6 })] };
};
TOMA.paseo = (tt, d) => {
  const lec = tt > d * .25 && tt < d * .55, est = tt >= d * .55;
  return { esc: 'jardin', v: est ? 'fugaz' : '', cam: [[0, 960, 560, 1.1], [d * .25, 960, 560, 1.2], [d * .3, 820, 520, 1.6, 'golpe'], [d * .55, 820, 520, 1.6], [d * .6, 960, 560, 1.15], [d, 960, 560, 1.25]],
    actores: [R_({ x: est ? 1100 : M(tt, 0, d * .25, 1350, 1050), y: 1000, f: -1, camina: tt < d * .25, pose: lec ? 'apunta' : 'reposo', expr: lec ? 'feliz' : 'picara', mira: est ? .2 : -.3 }),
      T_({ x: est ? 800 : M(tt, 0, d * .25, 450, 700), y: 1000, s: .95, camina: tt < d * .25, pose: lec ? 'brazos_arriba' : est ? 'senala' : 'reposo', expr: lec ? 'sorpresa' : est ? 'feliz' : 'normal', mira: est ? -.4 : .5 })] };
};
TOMA.enamorada = (tt, d) => ({ esc: 'jardin', cam: [[0, 1100, 430, 2.1], [d * .5, 1100, 430, 2.3], [d * .55, 800, 440, 2.1, 'golpe'], [d, 800, 440, 2.25]],
  actores: [R_({ x: 1100, y: 1000, f: -1, expr: 'amor', pose: 'mano_corazon' }), T_({ x: 800, y: 1000, s: .95, expr: tt > d * .55 ? 'amor' : 'normal', mira: .5 })] });
TOMA.malvar_trama = (tt, d) => ({ esc: 'trono', v: 'noche', cam: [[0, 960, 520, 1.0], [d * .5, 900, 470, 1.5], [d, 880, 420, 2.2]],
  actores: [C_({ x: 880, y: 900, expr: 'picara', mira: S(tt, [[0, -.8], [d * .3, .8], [d * .6, 0]]), pose: tt > d * .6 ? 'pregunta' : 'reposo' })] });
TOMA.llega_principe = (tt, d, h) => {
  const p0 = h.at('P', 0) ?? d;
  return { esc: 'baile', cam: [[0, 960, 560, 1.05], [p0 - .1, 1000, 540, 1.2], [p0 + .1, 760, 430, 2.0, 'golpe'], [d, 760, 430, 2.1]],
    actores: [R_({ x: 1150, y: 1000, f: -1, pose: 'reposo', expr: 'normal' }), P_({ x: M(tt, 0, d * .4, 200, 760), y: 1000, camina: tt < d * .4, pose: tt > d * .4 ? 'sostiene' : 'reposo', item: 'regalo', expr: 'feliz' }),
      C_({ x: 1500, y: 980, f: -1, expr: 'picara' })] };
};
TOMA.bailan = (tt, d) => {
  const g = tt * 1.4, px = 960 + Math.cos(g) * 140, rx = 960 - Math.cos(g) * 140;
  return { esc: 'baile', cam: [[0, 960, 560, 1.15], [d * .55, 960, 560, 1.2], [d * .6, 1650, 520, 1.6, 'golpe'], [d, 1650, 520, 1.7]],
    actores: [P_({ x: px, y: 1000 + Math.sin(g) * 30, f: px < rx ? 1 : -1, pose: 'baila', expr: 'feliz' }), R_({ x: rx, y: 1000 - Math.sin(g) * 30, f: rx < px ? 1 : -1, pose: 'baila', expr: 'normal', mira: 1 }),
      T_({ x: 1700, y: 1000, s: .9, f: -1, pose: 'sostiene', item: 'bandeja', expr: 'triste' })] };
};
TOMA.anillo = (tt, d, h) => {
  const c0 = h.at('C', 0) ?? d;
  return { esc: 'baile', v: tt > .5 ? 'alarma' : '', cam: [[0, 960, 540, 1.1], [d * .3, 1100, 480, 1.6, 'golpe'], [c0 - .1, 1100, 500, 1.6], [c0 + .1, 900, 430, 2.0, 'golpe'], [d, 900, 430, 2.1]],
    actores: [C_({ x: 900, y: 1000, f: 1, pose: tt > d * .3 ? 'senala' : 'brazos_arriba', expr: 'enojada' }), T_({ x: 1350, y: 1000, s: .95, f: -1, expr: 'sorpresa', pose: tt > d * .5 ? 'agarrado' : 'sostiene', item: 'pan', partido: true }),
      ...(tt > d * .5 ? [G_({ x: 1180, y: 1010, f: 1 }), G_({ x: 1540, y: 1010, f: -1 })] : []), R_({ x: 600, y: 990, f: 1, expr: 'sorpresa', pose: 'reposo' })] };
};
TOMA.preso = (tt, d) => ({ esc: 'calabozo', cam: [[0, 960, 560, 1.15], [d, 960, 600, 1.5]],
  actores: [T_({ x: 1000, y: 980, s: .95, expr: 'triste', pose: 'reposo', mira: -.3 })], frente: barrotes });
TOMA.visita = (tt, d, h) => {
  const r0 = h.at('R', 0) ?? d * .4, n2 = h.at('N', 1) ?? d * .8, rx = tt < n2 ? M(tt, 0, r0 - .3, 1900, 1300) : M(tt, n2 + .3, d, 1300, 2100);
  return { esc: 'calabozo', cam: [[0, 1150, 560, 1.3], [r0 - .1, 1150, 560, 1.35], [r0 + .1, 1250, 440, 2.0, 'golpe'], [n2, 1250, 440, 2.0], [n2 + .2, 1150, 560, 1.3], [d, 1150, 560, 1.3]],
    actores: [T_({ x: 1000, y: 980, s: .95, f: 1, expr: tt > r0 ? 'sorpresa' : 'triste' }), R_({ x: rx, y: 990, f: -1, capa: true, camina: tt < r0 - .3 || tt > n2 + .3, expr: 'triste' })], frente: barrotes };
};
TOMA.juicio = (tt, d, h) => {
  const c0 = h.at('C', 0) ?? d;
  return { esc: 'trono', cam: [[0, 960, 540, 1.0], [d * .45, 960, 520, 1.1], [d * .5, 640, 470, 1.9, 'golpe'], [d, 640, 470, 2.0]],
    actores: [R_({ x: 1000, y: 800, s: .95, pose: 'espada', expr: 'normal' }), C_({ x: 640, y: 960, f: 1, pose: tt > d * .4 ? 'sostiene' : 'reposo', item: 'pan', partido: true, estrella: false, expr: 'picara' }),
      T_({ x: 1300, y: 1060, s: 1.05, f: -1, pose: 'agarrado', expr: 'triste' }), G_({ x: 1480, y: 1060, f: -1 }), G_({ x: 1120, y: 1080, f: 1 }),
      A_({ x: 200, y: 1080, color: '#6b8f5e', sombrero: 'paja' }), A_({ x: 1750, y: 1080, color: '#b8564a', falda: true, f: -1, sem: 7 })] };
};
TOMA.examina_pan = (tt, d, h) => {
  const r0 = h.at('R', 0) ?? d - 1.5;
  return { esc: 'trono', cam: [[0, 1000, 420, 2.1], [r0 - .3, 1000, 400, 2.4], [r0, 1000, 380, 2.8, 'golpe'], [d, 1000, 380, 2.9]],
    actores: [R_({ x: 1000, y: 800, s: .95, pose: 'sostiene', item: 'pan', partido: true, estrella: false, expr: tt > r0 - .8 ? 'picara' : 'normal', mira: Math.sin(tt * 2) * .5 })] };
};
TOMA.espada = (tt, d, h) => {
  const r0 = h.at('R', 0) ?? d - 2;
  return { esc: 'trono', cam: [[0, 960, 540, 1.05], [r0 - .1, 960, 540, 1.1], [r0 + .1, 820, 470, 1.6, 'golpe'], [d, 820, 470, 1.7]],
    actores: [R_({ x: tt > r0 - .3 ? 900 : 1000, y: tt > r0 - .3 ? 960 : 800, s: .95, f: -1, pose: tt > r0 - .3 ? 'apunta' : 'espada', expr: tt > r0 - .3 ? 'enojada' : 'picara' }),
      C_({ x: tt > r0 - .3 ? 560 : 640, y: 960, f: 1, expr: tt > r0 - .3 ? 'sorpresa' : 'picara', pose: tt > r0 - .3 ? 'brazos_arriba' : 'sostiene', item: 'pan', partido: true, estrella: false }),
      T_({ x: 1350, y: 1060, s: 1.05, f: -1, pose: 'reposo', expr: tt > d * .35 ? 'feliz' : 'sorpresa' }), A_({ x: 1750, y: 1080, color: '#b8564a', falda: true, f: -1, expr: 'sorpresa', sem: 7 })] };
};
TOMA.se_llevan = (tt, d, h) => {
  const p0 = h.at('P', 0) ?? d - 2, mx = M(tt, 0, d * .5, 640, -400);
  return { esc: 'trono', cam: [[0, 700, 540, 1.2], [p0 - .1, 800, 540, 1.2], [p0 + .1, 1350, 470, 1.8, 'golpe'], [d, 1350, 470, 1.9]],
    actores: [C_({ x: mx, y: 980, f: 1, camina: true, expr: 'triste', pose: 'brazos_arriba' }), G_({ x: mx - 160, y: 990, f: -1, camina: true }), G_({ x: mx + 170, y: 990, f: -1, camina: true }),
      P_({ x: tt > p0 + 1 ? M(tt, p0 + 1, d, 1350, 2200) : 1350, y: 1000, f: tt > p0 + 1 ? 1 : -1, camina: tt > p0 + 1, pose: 'sostiene', item: 'regalo', expr: 'triste' })] };
};
TOMA.te_elige = (tt, d, h) => {
  const r0 = h.at('R', 0) ?? d - 3, rx = M(tt, .3, r0 - .5, 1000, 1180), ry = M(tt, .3, r0 - .5, 800, 1050);
  return { esc: 'trono', cam: [[0, 1100, 560, 1.1], [r0 - .3, 1250, 600, 1.3], [r0 + 1.4, 1250, 520, 1.75], [d - 1, 1330, 470, 2.05], [d, 1330, 470, 2.1]],
    actores: [R_({ x: rx, y: ry, s: lerp(.95, 1.05, clamp((tt - .3) / (r0 - .8))), f: 1, camina: tt > .3 && tt < r0 - .5, pose: tt > r0 ? 'mano_corazon' : 'reposo', expr: tt > r0 + 1.5 ? 'amor' : 'normal' }),
      T_({ x: 1450, y: 1060, s: 1.05, f: -1, expr: tt > r0 + 2 ? 'amor' : 'sorpresa' }), A_({ x: 250, y: 1080, color: '#6b8f5e', sombrero: 'paja', expr: 'sorpresa' }), A_({ x: 1800, y: 1080, color: '#5b7fa8', delantal: true, f: -1, expr: 'feliz', sem: 9 })] };
};
TOMA.boda = (tt, d) => ({ esc: 'balcon', cam: [[0, 960, 600, 1.0], [d, 960, 520, 1.35]],
  actores: [R_({ x: 1060, y: 1000, f: -1, expr: 'feliz', pose: 'saluda' }), T_({ x: 820, y: 1000, s: .95, expr: 'feliz', pose: 'sostiene', item: 'pan', corona: true })] });
TOMA.arriendo = (tt, d) => ({ esc: 'cuarto', v: tt > d * .5 ? 'pagado' : 'dia', cam: [[0, 925, 420, 2.2], [d * .5, 925, 420, 2.3], [d * .55, 925, 420, 2.6, 'golpe'], [d, 925, 430, 2.6]], actores: [] });
TOMA.final = (tt, d) => ({ esc: 'aposento', cam: [[0, 960, 560, 1.15], [d, 960, 600, 1.3]],
  actores: [T_({ x: 780, y: 1000, s: .95, expr: 'feliz', mira: .6 }), R_({ x: 1100, y: 1000, f: -1, expr: 'amor', pose: 'mano_corazon' })], cierre: true });

// «Elige un número»: Short vertical de 30 s. Ruleta de 10 números que gira y se detiene en el 7.
// Voz por partes (Edge TTS es-ES-AlvaroNeural): p0 0,3 s · p1 7,3 s · p2 13,0 s · p3 20,0 s.
export const FPS = 30;
export const TOTAL = 900;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const smoother = (x: number) => { const u = clamp01(x); return u * u * u * (u * (6 * u - 15) + 10); };

export const WHEEL = { x: 0, y: 2.7, z: -1, r: 2.0 };
export const WIN = 7;                       // número ganador
export const SPIN = { a: 210, b: 570, turns: 6 };
/** ángulo (grados, sentido horario visto de frente) de la ruleta en el cuadro f */
export const wheelDeg = (f: number) => {
  const final = 360 * SPIN.turns + ((360 - (WIN - 1) * 36) % 360);
  const u = clamp01((f - SPIN.a) / (SPIN.b - SPIN.a));
  const back = f < SPIN.a ? -8 * smooth((f - (SPIN.a - 20)) / 20) : 0;       // pequeño impulso hacia atrás antes de girar
  const e = u < 0.06 ? (u / 0.06) ** 2 * 0.06 * 0.5 : 0.03 + 0.97 * (1 - (1 - (u - 0.06) / 0.94) ** 3);
  return back + final * (f < SPIN.a ? 0 : e);
};

type Key = { f: number; pos: V3; look: V3; fov: number; glide?: boolean };
const K = (f: number, pos: V3, look: V3, fov: number, glide = true): Key => ({ f, pos, look, fov, glide });
export const KEYS: Key[] = [
  K(0, [0.4, 2.3, 10.5], [0.3, 2.6, -1], 44, false),
  K(200, [0.3, 2.5, 8.6], [0.2, 2.7, -1], 42),
  K(330, [0.5, 2.8, 7.4], [0, 2.9, -1], 40),
  K(540, [0.2, 3.0, 6.6], [0, 3.0, -1], 40),
  K(600, [0, 3.6, 5.0], [0, 3.4, -1], 38),       // el número ganador bajo la flecha
  K(760, [0.2, 3.4, 5.6], [0, 3.2, -1], 40),
  K(900, [0.9, 2.4, 9.2], [0.8, 2.4, -1], 44),   // el presentador celebra
];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const camAt = (f: number) => {
  const k = KEYS;
  let r = { pos: k[0].pos, look: k[0].look, fov: k[0].fov };
  for (let i = 1; i < k.length; i++) if (f <= k[i].f) { const u = (f - k[i - 1].f) / (k[i].f - k[i - 1].f), t = k[i].glide ? smoother(u) : u; r = { pos: lerp3(k[i - 1].pos, k[i].pos, t), look: lerp3(k[i - 1].look, k[i].look, t), fov: lerp(k[i - 1].fov, k[i].fov, t) }; return r; }
  const l = k[k.length - 1]; return { pos: l.pos, look: l.look, fov: l.fov };
};
export const dofAt = (f: number) => ({ cInf: f < 560 ? 9 : 11, focus: [WHEEL.x, WHEEL.y, WHEEL.z] as V3 });

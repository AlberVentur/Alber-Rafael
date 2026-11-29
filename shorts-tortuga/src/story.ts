// «Vivo en un pueblo sobre una tortuga gigante»: 10 s vertical, estilo de bloques (vóxel) propio.
// Ritmo medido en la referencia del usuario: un corte cada ~1,2-1,7 s, cámara siempre en movimiento con zoom.
export const FPS = 30;
export const TOTAL = 300;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const smoother = (x: number) => { const u = clamp01(x); return u * u * u * (u * (6 * u - 15) + 10); };

/** avance de la tortuga (z) */
export const turtleZ = (f: number) => (f < 132 ? 0 : (f - 132) * 0.09);
/** paso de las patas, 0..1 por ciclo */
export const stepPh = (f: number) => (f < 132 ? 0 : ((f - 132) / 26) % 1);
/** temblor del suelo del pueblo cuando camina */
export const quake = (f: number) => (f < 128 ? 0 : 0.12 * Math.sin(f * 1.7) * (0.6 + 0.4 * Math.sin(f * 0.37)));
/** párpado: 1 cerrado, 0 abierto */
export const lid = (f: number) => 1 - smooth((f - 104) / 10);

type Key = { f: number; pos: V3; look: V3; fov: number; glide?: boolean; rel?: boolean };
export type Shot = { id: number; a: number; b: number; keys: Key[] };
const K = (f: number, pos: V3, look: V3, fov: number, glide = true): Key => ({ f, pos, look, fov, glide });
// el pueblo vive en lo alto del caparazón (y = 14); las coordenadas de las tomas 1, 4a y 5b van pegadas a la tortuga
export const TOWN_Y = 14;
export const SHOTS: Shot[] = [
  { id: 1, a: 0, b: 40, keys: [K(0, [0.6, TOWN_Y + 1.5, 6.6], [0, TOWN_Y + 1.3, 2], 46, false), K(40, [1.2, TOWN_Y + 1.8, 9.5], [0, TOWN_Y + 1.4, 2], 52)] },
  { id: 2, a: 40, b: 95, keys: [K(40, [6, TOWN_Y + 6, 22], [0, TOWN_Y, 2], 50, false), K(95, [46, 30, 70], [0, 6, 0], 46)] },
  { id: 3, a: 95, b: 126, keys: [K(95, [7, 9.5, 54], [0, 7.6, 29], 34, false), K(126, [5, 9.0, 47], [0, 7.8, 29], 30)] },
  { id: 4, a: 126, b: 152, keys: [K(126, [-0.5, TOWN_Y + 1.6, 7.0], [0, TOWN_Y + 1.2, 2], 48, false), K(152, [-1.0, TOWN_Y + 1.4, 6.0], [0, TOWN_Y + 1.2, 2], 44)] },
  { id: 5, a: 152, b: 177, keys: [K(152, [34, 2.4, 36], [12, 5, 10], 50, false), K(177, [32, 2.0, 40], [12, 5, 13], 52)] },
  { id: 6, a: 177, b: 224, keys: [K(177, [-50, 45, -30], [0, 4, 25], 46, false), K(224, [-38, 38, -6], [0, 4, 40], 46)] },
  { id: 7, a: 224, b: 256, keys: [K(224, [0.4, TOWN_Y + 1.5, 5.6], [0, TOWN_Y + 1.4, 2], 40, false), K(256, [0.2, TOWN_Y + 1.5, 4.4], [0, TOWN_Y + 1.5, 2], 34)] },
  { id: 8, a: 256, b: TOTAL, keys: [K(256, [20, 5, 64], [0, 5.5, 30], 42, false), K(TOTAL, [15, 4.5, 57], [0, 5.5, 31], 40)] },
];
/** tomas cuya cámara viaja montada en la tortuga */
export const RIDE = new Set([1, 4, 5, 7, 3, 8]);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const camAt = (f: number) => {
  const s = shotAt(f), k = s.keys;
  let r = { pos: k[0].pos, look: k[0].look, fov: k[0].fov };
  for (let i = 1; i < k.length; i++) if (f <= k[i].f) { const u = (f - k[i - 1].f) / (k[i].f - k[i - 1].f), t = k[i].glide ? smoother(u) : u; r = { pos: lerp3(k[i - 1].pos, k[i].pos, t), look: lerp3(k[i - 1].look, k[i].look, t), fov: lerp(k[i - 1].fov, k[i].fov, t) }; break; }
  const dz = RIDE.has(s.id) ? turtleZ(f) : 0, q = RIDE.has(s.id) && s.id !== 3 && s.id !== 8 ? quake(f) : 0;
  // zoom continuo hacia dentro en cada toma + golpe de zoom en cada palabra clave + sacudida en cada pisada
  const creep = 1 - 0.14 * smooth((f - s.a) / (s.b - s.a));
  let punch = 0; for (const p of PUNCH) { const d = f - p; if (d >= 0 && d < 14) punch = Math.max(punch, d < 3 ? d / 3 : 1 - smooth((d - 3) / 11)); }
  const st = stepPh(f), stomp = f >= 132 && s.id !== 6 ? Math.max(0, 1 - (((st * 2) % 1) / 0.18)) : 0;
  const sh = 0.25 * stomp * (Math.floor(f) % 2 ? 1 : -1) * (s.id === 5 || s.id === 4 || s.id === 7 ? 1 : 0.4);
  return { pos: [r.pos[0] + q * 0.6 + sh * 0.3, r.pos[1] + q + sh * 0.5, r.pos[2] + dz] as V3, look: [r.look[0] + sh * 0.2, r.look[1] + q * 0.5 + sh, r.look[2] + dz] as V3, fov: r.fov * creep * (1 - 0.22 * punch), roll: 0.04 * punch * (Math.floor(f / 7) % 2 ? 1 : -1) + 0.02 * sh };
};
/** subtítulos: palabras clave en rojo */
export const RED = new Set(["tortuga", "gigante", "despierta", "caminar", "mar", "hunde", "sed"]);
/** cuadros de las palabras clave (golpe de zoom) */
export const PUNCH = [49, 59, 112, 140, 192, 227, 283];

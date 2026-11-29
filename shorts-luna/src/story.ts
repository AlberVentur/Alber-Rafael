// «Vivo en un pueblo donde la luna baja a dormir en la plaza»: 40 s vertical, estilo de bloques propio, de noche.
// Voz: luna/voz (Edge TTS es-ES-AlvaroNeural +26 %), termina a los 39,6 s. Cortes cada 1,5-3 s, zoom continuo,
// golpes de zoom en las palabras clave y sacudidas con los ronquidos.
export const FPS = 30;
export const TOTAL = 1200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const smoother = (x: number) => { const u = clamp01(x); return u * u * u * (u * (6 * u - 15) + 10); };

export const MOON = { x: 0, y: 12, z: 0, r: 12 };
export const HERO: V3 = [3, 0, 21];
export const BRO: V3 = [4.4, 0, 21.4];
export const SIGN: V3 = [1.3, 0, 20.3];
export const DOG: V3 = [-6, 0, 24];
export const HEN: V3 = [9, 0, 25];
export const WINDOW_HOUSE = { x: -15, z: 14 };

type Key = { f: number; pos: V3; look: V3; fov: number; glide?: boolean };
export type Shot = { id: number; a: number; b: number; keys: Key[]; dark?: boolean; angry?: boolean };
const K = (f: number, pos: V3, look: V3, fov: number, glide = true): Key => ({ f, pos, look, fov, glide });
export const SHOTS: Shot[] = [
  { id: 1, a: 0, b: 60, keys: [K(0, [3.4, 1.6, 25.6], [3, 1.5, 21], 44, false), K(60, [3.8, 1.9, 27.5], [3, 1.6, 21], 50)] },
  { id: 2, a: 60, b: 122, keys: [K(60, [4, 1.8, 33], [0, 34, 0], 62, false), K(122, [4.5, 1.9, 33.5], [0, 15, 0], 58)] },
  { id: 3, a: 122, b: 165, keys: [K(122, [30, 26, 46], [0, 8, 0], 46, false), K(165, [38, 34, 58], [0, 8, 0], 48)] },
  { id: 4, a: 165, b: 200, keys: [K(165, [1, 13, 64], [0, 13, 12], 40, false), K(200, [0.5, 13, 56], [0, 13, 12], 38)] },
  { id: 5, a: 200, b: 242, keys: [K(200, [-9.8, 3.4, 11.6], [-11.9, 3.25, 13.56], 58, false), K(242, [-10.3, 3.35, 12.1], [-11.9, 3.25, 13.56], 50)] },
  { id: 6, a: 242, b: 327, keys: [K(242, [2.2, 1.8, 28], [2.15, 1.6, 20.6], 52, false), K(290, [2.2, 1.75, 27], [2.15, 1.6, 20.6], 50), K(327, [2.2, 1.75, 26.4], [2.15, 1.65, 20.6], 48)] },
  { id: 7, a: 327, b: 382, angry: true, keys: [K(327, [1.5, 13, 64], [0, 13, 12], 42, false), K(382, [0.8, 13, 55], [0, 13, 12], 38)] },
  { id: 8, a: 382, b: 427, keys: [K(382, [6, 2, 33], [0, 20, 0], 56, false), K(427, [8, 1.5, 34], [0, 45, 0], 58)] },
  { id: 9, a: 427, b: 484, dark: true, keys: [K(427, [6, 2.4, 34], [0, 1.6, 22], 46, false), K(484, [5, 2.0, 30], [0, 1.4, 22], 42)] },
  { id: 10, a: 484, b: 584, keys: [K(484, [-1, 1.1, 34.2], [-1, 1.0, 30.5], 50, false), K(584, [2.5, 1.2, 34.4], [2.5, 1.05, 30.5], 46)] },
  { id: 11, a: 584, b: 636, keys: [K(584, [-4.8, 1.0, 27.8], [-6, 0.6, 24], 40, false), K(636, [-5.2, 0.9, 26.6], [-6, 0.6, 24], 34)] },
  { id: 12, a: 636, b: 702, keys: [K(636, [10.4, 1.0, 29.4], [9, 0.7, 25], 40, false), K(702, [9.8, 0.9, 27.6], [9, 0.7, 25], 34)] },
  { id: 13, a: 702, b: 773, keys: [K(702, [4.2, 1.3, 24.6], [4.4, 1.0, 21.4], 42, false), K(773, [4.3, 1.2, 23.6], [4.4, 1.0, 21.4], 36)] },
  { id: 14, a: 773, b: 826, keys: [K(773, [1.2, 15, 58], [0.6, 15, 13], 42, false), K(826, [1.0, 15, 52], [0.6, 15, 13], 38)] },
  { id: 15, a: 826, b: 882, keys: [K(826, [0, 13, 64], [0, 13.5, 12], 42, false), K(882, [0, 13.5, 54], [0, 14, 12], 38)] },
  { id: 16, a: 882, b: 946, keys: [K(882, [3.6, 1.5, 24.2], [3.8, 1.3, 21.2], 42, false), K(946, [3.7, 1.4, 23.4], [3.8, 1.3, 21.2], 36)] },
  { id: 17, a: 946, b: 1042, keys: [K(946, [0, 10, 46], [0, 11, 0], 50, false), K(1042, [8, 8, 40], [0, 11, 0], 46)] },
  { id: 18, a: 1042, b: 1125, keys: [K(1042, [3.5, 1.5, 25.2], [3.6, 1.4, 21.2], 44, false), K(1125, [3.6, 1.6, 24.2], [3.6, 1.45, 21.2], 40)] },
  { id: 19, a: 1125, b: TOTAL, keys: [K(1125, [4, 2.0, 29], [3.6, 1.6, 21], 46, false), K(TOTAL, [4, 2.8, 32], [3.4, 2.2, 21], 50)] },
];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** cuadros de las palabras clave (golpe de zoom) */
export const PUNCH = [64, 90, 143, 167, 193, 261, 289, 384, 448, 549, 606, 663, 745, 797, 853, 900, 958, 1099, 1129, 1151];
/** ronquidos: sacudida de la cámara cerca de la luna */
export const snore = (f: number) => (f >= 165 && f < 242 ? Math.max(0, Math.sin(((f - 165) / 34) * Math.PI * 2)) : 0);
export const camAt = (f: number) => {
  const s = shotAt(f), k = s.keys;
  let r = { pos: k[0].pos, look: k[0].look, fov: k[0].fov };
  for (let i = 1; i < k.length; i++) if (f <= k[i].f) { const u = (f - k[i - 1].f) / (k[i].f - k[i - 1].f), t = k[i].glide ? smoother(u) : u; r = { pos: lerp3(k[i - 1].pos, k[i].pos, t), look: lerp3(k[i - 1].look, k[i].look, t), fov: lerp(k[i - 1].fov, k[i].fov, t) }; break; }
  const creep = 1 - 0.14 * smooth((f - s.a) / (s.b - s.a));
  let punch = 0; for (const p of PUNCH) { const d = f - p; if (d >= 0 && d < 14) punch = Math.max(punch, d < 3 ? d / 3 : 1 - smooth((d - 3) / 11)); }
  const sh = 0.18 * snore(f) * (Math.floor(f) % 2 ? 1 : -1) + (s.id === 15 && f > 846 && f < 860 ? 0.15 * (f % 2 ? 1 : -1) : 0);
  return { pos: [r.pos[0] + sh * 0.3, r.pos[1] + sh * 0.5, r.pos[2]] as V3, look: [r.look[0] + sh * 0.2, r.look[1] + sh, r.look[2]] as V3, fov: r.fov * creep * (1 - 0.2 * punch), roll: 0.035 * punch * (Math.floor(f / 7) % 2 ? 1 : -1) + 0.02 * sh };
};
/** la luna: altura (baja en la toma 2; se va en la 8), ojos (0 cerrados..1 abiertos), boca (0..1 bostezo), giro */
export const moonY = (f: number) => (f < 60 ? 60 : f < 118 ? 60 - 48 * smooth((f - 60) / 58) : 12);
export const moonEyes = (f: number, id: number): [number, number] => {
  if (id === 7) return [1, 1];
  if (f < 790) return [0, 0];
  if (f < 840) return [0, smooth((f - 790) / 6)];
  if (f < 960) return [smooth((f - 846) / 5), 1];
  return [1 - smooth((f - 990) / 10), 1 - smooth((f - 990) / 10)];
};
export const moonYawn = (f: number) => (f < 955 ? 0 : smooth((f - 955) / 14) * (1 - smooth((f - 985) / 12)));
export const moonTurn = (f: number) => smooth((f - 980) / 30) * 0.5;
/** hipo del hermanito: cuadros de cada «¡hip!» */
export const HIPS = [742, 768, 820, 1060, 1100];

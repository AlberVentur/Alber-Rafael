import {motor, mov, Tinte} from './gl';
import {bola} from './mallas';
import {dibuja, Rig} from './cuerpo';
import type {Ficha} from '../personajes/Persona';
import type {Pelo} from '../personajes/Cabeza';
import type {Emo} from '../Rostro';
/** Público del estadio: figuras 3D dibujadas una sola vez y guardadas como imagen. */
export type Animo = 'risa' | 'serio' | 'sorpresa' | 'ovacion';
const PEL: Pelo[] = ['amigo1', 'nino', 'sara', 'amigo2', 'papa', 'nina', 'copete', 'amigo3', 'mama', 'bruno', 'senora', 'nada'], ROPA: [string, string][] = [['#ff8a5c', '#c95a30'], ['#4fb8c9', '#2d8796'], ['#ffc93c', '#cf9410'], ['#8a63d2', '#5f3ea1'], ['#6cc36b', '#418f46'], ['#ff7fa8', '#d1507c'], ['#3f8fe0', '#2562a8'], ['#e8423f', '#a8242a']];
export const VARIOS = 24, ESC = 0.285, CAJA: [number, number, number, number] = [-215, -430, 430, 560];
const hechos = new Map<string, HTMLCanvasElement>();
export const fan = (i: number, a: Animo) => {
  const k = `${i}${a}`; let c = hechos.get(k); if (c) return c; const [c1, c2] = ROPA[(i * 5) % 8], br = a === 'ovacion';
  const f: Ficha = {pelo: PEL[i % 12], ropa: i % 3 ? 'camiseta' : 'sudadera', corta: i % 3 > 0, c: c1, c2, pan: '#3a4f86', pan2: '#26345f', pierna: 300, torso: 220, brazo: 240, ancho: 88, g: 1.05, cab: 1, semilla: i}, e: Emo = a === 'risa' ? (i % 4 ? 'risa' : 'feliz') : br ? 'risa' : a === 'sorpresa' ? 'sorpresa' : (['neutro', 'serio', 'duda', 'preocupa'] as const)[i % 4];
  const brazo = (l: number) => { const h: [number, number] = [l * 82, 38]; return br ? {h, k: [l * 150, -40] as [number, number], e: [l * 130, -170] as [number, number], mano: [l * 128, -186] as [number, number], rot: -90 - l * 6, tipo: 'abierta' as const} : {h, k: [l * 108, 160] as [number, number], e: [l * 60, 250] as [number, number], mano: [l * 50, 262] as [number, number], rot: l > 0 ? 140 : 40, tipo: 'abierta' as const}; };
  const R: Rig = {f, q: `fan${i}`, t: 1.5, c: [0, 230], n: [0, 0], cb: [0, 6], incl: 0, giroC: (i % 5 - 2) * 3, yaw: (i % 3 - 1) * 8, piernas: [], brazos: [brazo(-1), brazo(1)], cara: {e, gira: (i % 5 - 2) * 0.22, mira: [((i * 3) % 5 - 2) * 0.2, 0.5], ojos: 1}, rizo: 0, brillo: 0, sinPiernas: true};
  const cv = document.createElement('canvas'); dibuja(R, cv, CAJA, ESC * 1.5, null); c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d')!; x.filter = 'blur(1.1px) saturate(.86)'; x.drawImage(cv, 0, 0); hechos.set(k, c); return c;
};
/** Nube blanda. */
const nubes = new Map<string, HTMLCanvasElement>();
export const nube = (c = '#ffffff', s = '#b9c4ee') => { const k = c + s; let o = nubes.get(k); if (o) return o; const g = motor(), t: Tinte = {c, s, l: c, borde: 0.2}; g.empieza(480, 260, -30, -60, 240, 130); for (const [x, y, r] of [[20, 30, 26], [52, 12, 38], [96, 4, 46], [140, 18, 36], [168, 34, 24], [70, 34, 32], [118, 34, 34]]) g.pinta(bola([r, r * 0.92, r]), t, {en: mov(x, y, r * 0.4), linea: 0}); g.gl.finish(); o = document.createElement('canvas'); o.width = 480; o.height = 260; const x = o.getContext('2d')!; x.filter = 'blur(3px)'; x.drawImage(g.cv, 0, 0, 480, 260, 0, 0, 480, 260); nubes.set(k, o); return o; };

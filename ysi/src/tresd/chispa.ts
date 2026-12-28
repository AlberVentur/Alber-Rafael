import {ap, esc, ID, Malla, Mat, motor, mov, mul, rx, ry, rz, Tinte, V3} from './gl';
import {bola, infla, torno, tubo} from './mallas';
import type {Emo} from '../Rostro';
/** Chispa, el perrito dragón. Cuerpo 3D completo: x hacia el hocico, y hacia abajo (0 = suelo), z hacia la cámara. Mide unas 300 unidades de alto. */
export type PoseC = {
  /** 0 = cachorro, 1 = dragón: cuernos, púas y cola con punta. */ d?: number; /** Alas abiertas de 0 a 1 (sin valor = no se ven). */ alas?: number; aleteo?: number;
  /** Giro: 0 = de perfil hacia la derecha, -90 = de frente. */ yaw?: number; pose?: 'pie' | 'sienta' | 'echado' | 'vuela'; anda?: number;
  e?: Emo; mira?: [number, number]; cab?: [number, number, number]; boca?: number; lengua?: boolean; ojos?: number; orejas?: number; cola?: number; /** Frío: color apagado. */ frio?: number; /** Resplandor del pecho. */ brasa?: number; /** Versión de gato naranja. */ gato?: boolean; incl?: number; sueter?: boolean; rubor?: number};
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), un = (v: number[]) => '#' + v.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
const mzc = (a: string, b: string, k: number) => { const x = hx(a), y = hx(b); return un(x.map((v, i) => v + (y[i] - v) * k)); };
const cache = new Map<string, unknown>(); const memo = <A,>(k: string, f: () => A): A => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k) as A; };
const T0 = '#1f0c50', LADO = 512;
const tin = (c: string, s: string, l: string, frio: number, tela = 0.05, brillo = 0): Tinte => ({c: mzc(c, '#8f93b8', frio * 0.62), s: mzc(s, '#4a4a86', frio * 0.7), l: mzc(l, '#c3c8e4', frio * 0.6), tela, borde: 0.4, brillo});
const lienzo = () => memo('cv', () => { const c = document.createElement('canvas'); c.width = c.height = LADO; return c; });
const CE: Record<string, [number, number]> = {neutro: [0, -4], feliz: [6, -5], risa: [8, -2], triste: [0, -15], preocupa: [4, -14], sorpresa: [16, -4], enojo: [-6, 15], serio: [-3, 8], esfuerzo: [-6, 13], dormido: [0, -3], picaro: [0, 8], duda: [4, -4], mastica: [4, 0]};
/** Ojos y cejas sobre la esfera de la cabeza (radio 112). */
const cara = (p: PoseC, t: number) => {
  const x = lienzo().getContext('2d')!, e = p.e ?? 'feliz', [mx, my] = p.mira ?? [0, 0], f = (t + 0.7) % 3.7, ab = p.ojos ?? Math.min(1, Math.abs(f - 0.12) / 0.1), [al, inc] = CE[e] ?? [0, 0];
  const ov = (cx: number, cy: number, rx: number, ry: number, c: string) => { x.beginPath(); x.ellipse(cx, cy, rx, Math.max(0.1, ry), 0, 0, 7); x.fillStyle = c; x.fill(); }, li = (d: string, g: number) => { x.strokeStyle = T0; x.lineWidth = g; x.stroke(new Path2D(d)); };
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, LADO, LADO); x.setTransform(2, 0, 0, 2, 256, 256); x.lineCap = x.lineJoin = 'round';
  x.globalAlpha = 0.35 + (p.rubor ?? 0) * 0.45; for (const s of [-1, 1]) ov(s * 76, 34, 17, 10, '#ff6a5c'); x.globalAlpha = 1;
  for (const s of [-1, 1]) { x.save(); x.translate(s * 45, -8);
    if (e === 'esfuerzo') li(`M${s * 20}-14L${-s * 14} 2L${s * 20} 16`, 10); else if (e === 'risa') li('M-20 8C-14-15 14-15 20 8', 10); else if (e === 'dormido' || ab < 0.15) li('M-20 2C-8 13 8 13 20 2', 9);
    else { x.save(); x.translate(mx * 8, my * 7); const b = e === 'sorpresa' ? 1.16 : 1; x.scale(b, b * ab); if (e === 'enojo' || e === 'serio' || e === 'picaro') { const q = e === 'enojo' ? 10 : 5; x.beginPath(); x.moveTo(-40, -20 - s * q); x.lineTo(40, -20 + s * q); x.lineTo(40, 44); x.lineTo(-40, 44); x.clip(); } ov(0, 0, 22, 31, T0); ov(0, 14, 13.5, 11, '#6a2a90'); ov(0, 19, 7.5, 5.5, '#ff8a3c'); ov(-5 + mx * 3, -11, 8.5, 10.5, '#fff'); ov(8, 11, 3.6, 4, '#fff'); x.restore(); }
    li(`M${-s * 18} ${-48 + inc - al}C${-s * 6} ${-56 + inc * 0.3 - al} ${s * 10} ${-57 - inc * 0.4 - al} ${s * 20} ${-50 - inc * 0.6 - al}`, 9); x.restore(); }
  return lienzo();
};
const ALA = 'M0 0C-14-70 6-130 70-168C84-150 92-128 96-108C116-124 140-126 160-118C156-98 150-80 140-64C158-66 176-58 186-44C150-20 90 14 40 22C20 22 4 14 0 0Z';
const pata = (g: ReturnType<typeof motor>, a: V3, pie: V3, r: number, t: Tinte, uñas: Tinte, B: Mat, L: number, atras: boolean) => {
  const k: V3 = [(a[0] + pie[0]) / 2 + (atras ? -10 : 8), (a[1] + pie[1]) / 2, (a[2] + pie[2]) / 2];
  g.pinta(tubo([a, k, [pie[0], pie[1] - 20, pie[2]]], [r * 1.25, r, r * 0.82], {n: 16, m: 18}), t, {en: B, linea: L});
  g.pinta(memo('zarpa', () => bola([31, 20, 26], [9, -17, 0], 16, 24)), t, {en: mul(B, mov(pie[0], pie[1], pie[2])), linea: L, fija: true});
  for (const z of [-11, 0, 11]) g.pinta(memo('uña' + z, () => bola([6, 5, 4.5], [36, -13, z], 8, 10)), uñas, {en: mul(B, mov(pie[0], pie[1], pie[2])), linea: 2, fija: true});
};
/** Alto del lomo, para sentar a alguien encima. */
export const LOMO: [number, number] = [20, -238];
export const dibujaChispa = (p: PoseC, t: number, cv: HTMLCanvasElement, caja: [number, number, number, number], es: number) => {
  const g = motor(), [x0, y0, w, h] = caja, W = Math.max(1, Math.round(w * es)), H = Math.max(1, Math.round(h * es)), d = p.d ?? 0, fr = p.frio ?? 0, L = 5.2, br = p.brasa ?? 0;
  const PEL = tin(mzc('#ff9a3d', '#ff7a2e', d), mzc('#c9531f', '#a5321d', d), '#ffc46b', fr, 0.05), CRE = tin(mzc('#fff0d2', '#ffd257', br), mzc('#d9a982', '#ff8a2a', br), '#fffaf0', fr), OSC = tin('#d8572a', '#8a2a22', '#f08a4a', fr), CUE = tin('#fff1cf', '#c59a78', '#ffffff', fr, 0, 0.35), NAR: Tinte = {c: '#2a1546', s: '#150a2c', l: '#5a3f88', brillo: 0.7}, MEM = tin('#ffd257', '#e0762c', '#ffeaa0', fr), UÑ = CUE;
  cv.width = W; cv.height = H; g.empieza(W, H, x0, y0, W / es, H / es);
  const yaw = p.yaw ?? -28, po = p.pose ?? 'pie', an = p.anda ?? 0, f = t * 11, resp = Math.sin(t * 3) * 1.5, bote = Math.abs(Math.sin(f)) * 9 * an, vu = po === 'vuela';
  const R = mul(mul(mov(0, 0), rz(p.incl ?? 0)), ry(yaw)), B = mul(R, mov(0, -bote + (po === 'echado' ? 62 : 0))), sen = po === 'sienta';
  // cuerpo: cadera, pecho y cuello
  const cad: V3 = sen ? [-62, -74, 0] : [-84, -138, 0], pec: V3 = sen ? [22, -146, 0] : [62, -146, 0], cu: V3 = sen ? [44, -206, 0] : vu ? [118, -172, 0] : [92, -196, 0];
  const med: V3 = [(cad[0] + pec[0]) / 2, (cad[1] + pec[1]) / 2 + (sen ? 4 : -4), 0], gor = 1 + d * 0.06;
  g.pinta(tubo([cad, med, pec, cu], [66 * gor, (64 + resp) * gor, (68 + resp) * gor, 50], {n: 26, m: 30}), PEL, {en: B, linea: L});
  g.pinta(tubo(sen ? [[34, -92, 0], [58, -138, 0], [68, -190, 0]] : [[-40, -112, 0], [40, -108, 0], [92, -140, 0], [vu ? 134 : 112, -184, 0]], sen ? [44, 48, 38] : [42, 48, 46, 34], {n: 18, m: 24}), CRE, {en: B, linea: 0});
  if (p.sueter) { g.pinta(tubo([[med[0] - 34, med[1], 0], [med[0] + 20, med[1], 0], [pec[0] + 12, pec[1] - 6, 0]], [75 * gor, 77 * gor, 77 * gor], {n: 18, m: 30, romo: 0.12, onda: (_, a) => Math.sin(a * 22) * 1.8}), tin('#7a5ad0', '#4a2f96', '#a58cf0', 0, 0.2), {en: B, linea: L}); for (const u of [-24, 8, 40]) g.pinta(tubo([[med[0] + u, med[1] - 1, 0], [med[0] + u + 10, med[1] - 1, 0]], [79.5 * gor, 79.5 * gor], {n: 4, m: 30, romo: 0.05}), tin('#fff2d8', '#c9b0a8', '#ffffff', 0, 0.2), {en: B, linea: 0}); }
  // patas
  const s = (i: number) => Math.sin(f + i * Math.PI) * 34 * an, up = (i: number) => Math.max(0, Math.cos(f + i * Math.PI)) * 22 * an, y = 0;
  const PT: [V3, V3, boolean][] = po === 'echado' ? [[[pec[0], -96, 44], [118, -62, 46], false], [[pec[0], -96, -44], [118, -62, -46], false], [[cad[0], -100, 46], [-34, -62, 62], true], [[cad[0], -100, -46], [-34, -62, -62], true]]
    : sen ? [[[42, -120, 40], [62, y, 38], false], [[42, -120, -40], [62, y, -38], false], [[-54, -56, 50], [2, y, 66], true], [[-54, -56, -50], [2, y, -66], true]]
    : vu ? [[[66, -120, 42], [128 + Math.sin(t * 4) * 8, -84, 44], false], [[66, -120, -42], [120, -78 + Math.sin(t * 4) * 8, -44], false], [[-86, -116, 44], [-168, -72 + Math.sin(t * 4) * 8, 46], true], [[-86, -116, -44], [-160, -66, -46], true]]
    : [[[68, -118, 42], [74 + s(0), y - up(0), 44], false], [[68, -118, -42], [74 + s(1), y - up(1), -44], false], [[-86, -114, 44], [-88 + s(1), y - up(1), 46], true], [[-86, -114, -44], [-88 + s(0), y - up(0), -46], true]];
  PT.forEach(([a, b, at]) => pata(g, a, b, at ? 32 : 28, PEL, UÑ, B, L, at)); if (sen) for (const z of [-1, 1]) g.pinta(memo('muslo' + z, () => bola([52, 48, 30], [-44, -54, z * 48], 18, 28)), PEL, {en: B, linea: L, fija: true});
  // cola
  const m = Math.sin(t * (p.cola ?? 1) * 13) * 34 * Math.min(1, p.cola ?? 1), cy = cad[1] - 22, baja = (p.cola ?? 1) < 0.1, lar = 1 + d * 0.55, q: V3[] = baja ? [[cad[0] - 40, cy, 0], [cad[0] - 88 * lar, cy + 44, 6], [cad[0] - 100 * lar, cy + 90, 14]] : [[cad[0] - 40, cy, 0], [cad[0] - 96 * lar, cy - 14, m * 0.4], [cad[0] - 128 * lar, cy - 66, m], [cad[0] - 104 * lar, cy - 122, m * 1.5]];
  g.pinta(tubo(q, p.gato ? [18, 16, 15, 14] : [26, 24, 19, d > 0.3 ? 8 : 15], {n: 24, m: 18}), PEL, {en: B, linea: L}); const fin = q[q.length - 1];
  if (d < 0.5) { if (!p.gato) g.pinta(bola([19, 24, 18], [fin[0], fin[1], fin[2]], 14, 20), CRE, {en: B, linea: L}); } else g.pinta(memo('punta', () => infla('M0 14C-34 4-38-30 0-66C38-30 34 4 0 14Z', 12)), MEM, {en: mul(mul(B, mov(...fin)), mul(rz(baja ? 200 : 20), esc(0.6 + d * 0.5))), linea: L, fija: true});
  // púas del lomo
  if (d > 0.08) { const lom: V3[] = [[cu[0] - 40, cu[1] - 30, 0], [pec[0] - 28, pec[1] - 66, 0], [med[0], med[1] - 64, 0], [cad[0] + 6, cad[1] - 64, 0], [cad[0] - 52, cy - 24, 0]]; lom.forEach((v, i) => g.pinta(memo('pua', () => tubo([[0, 10, 0], [-8, -24, 0], [-22, -58, 0]], [24, 17, 3], {n: 10, m: 14, plano: 0.5})), MEM, {en: mul(mul(B, mov(...v)), mul(rz(-8 - i * 8), esc(d * (1.1 - i * 0.1)))), linea: L * 0.9, fija: true})); }
  // alas
  if (p.alas !== undefined) for (const z of [-1, 1]) { const ab = p.alas, bat = (p.aleteo ?? 0) * Math.sin(t * 13), k = 0.4 + ab * (0.85 + d * 0.55), M = mul(mul(B, mov(pec[0] - 38, pec[1] - 48, z * 44)), mul(mul(rz(z > 0 ? 8 + (1 - ab) * -58 + bat * 24 : 44 + (1 - ab) * -78 + bat * 24), ry(z * 12)), {r: [-k * (0.55 + 0.45 * ab), 0, 0, 0, k * (1 - 0.14 * Math.abs(bat)), 0, 0, 0, k], t: [0, 0, 0]}));
    g.pinta(memo('ala', () => infla(ALA, 7, {paso: 5})), MEM, {en: M, linea: L * 0.8, fija: true}); for (const [a, b] of [[[0, 0], [70, -168]], [[4, 0], [160, -118]], [[6, 4], [186, -44]]]) g.pinta(memo('hueso' + b[0], () => tubo([[a[0], a[1], 4], [b[0] * 0.5 - 10, b[1] * 0.55 - 8, 5], [b[0], b[1], 2]], [12, 9, 5], {n: 14, m: 12})), PEL, {en: M, linea: L * 0.8, fija: true}); }
  // cabeza (de frente a la cámara según su propio giro)
  const [ci, cx, cyy] = p.cab ?? [0, 0, 0], HC = mul(R, mov(cu[0] + 22, cu[1] - 62 - bote + (po === 'echado' ? 62 : 0), 0)), gi = Math.max(-1, Math.min(1, (p.mira?.[0] ?? 0))) * 10;
  const C = mul(mul(mul(mul(mov(HC.t[0] + cx, HC.t[1] + cyy, HC.t[2] + 60), rz(ci + (p.incl ?? 0) * 0.5 + Math.sin(t * 1.7) * 1.5)), ry(yaw * 0.32 + 32 + gi)), rx((p.mira?.[1] ?? 0) * 10 + 3)), esc(0.92 - d * 0.06)); // la cara siempre queda hacia el público
  g.textura(cara(p, t)); g.pinta(memo('craneo', () => bola([112, 104, 104], [0, 0, 0], 34, 52)), PEL, {en: C, linea: L, tex: true, fija: true});
  g.pinta(memo('hocico', () => bola([47, 33, 34], [0, 42, 88], 22, 34)), CRE, {en: C, linea: L * 0.8, fija: true}); g.pinta(memo('nariz', () => bola([17, 12, 11], [0, 24, 120], 14, 22)), p.gato ? tin('#ff7f9a', '#c24a78', '#ffc0cc', fr, 0, 0.5) : NAR, {en: C, linea: 3, fija: true});
  const bo = p.boca ?? 0; if (bo > 0.05) { g.pinta(bola([26, 6 + bo * 22, 14], [0, 58 + bo * 10, 106], 14, 22), {c: '#5a1238', s: '#2a0a2c', l: '#7a2048'}, {en: C, linea: 4}); g.pinta(bola([16, 5 + bo * 9, 9], [0, 64 + bo * 20, 113], 10, 16), {c: '#ff7f9a', s: '#c24a78', l: '#ffb0c0'}, {en: C, linea: 0}); } else { const c = p.e === 'triste' || p.e === 'preocupa' || p.e === 'enojo' ? -7 : 8; for (const z of [-1, 1]) g.pinta(memo('labio' + z + c, () => tubo([[0, 48, 121], [z * 13, 48 + c, 117], [z * 26, 47 + (c > 0 ? 0 : -3), 107]], [3.6, 3.6], {n: 10, m: 8})), NAR, {en: C, linea: 0, fija: true}); if (p.lengua) g.pinta(tubo([[4, 54, 118], [7, 70, 122], [10, 86 + Math.sin(t * 14) * 4, 118]], [11, 13, 9], {n: 10, m: 14, plano: 0.6}), {c: '#ff7f9a', s: '#c24a78', l: '#ffb0c0', brillo: 0.3}, {en: C, linea: L * 0.7}); }
  // orejas
  const oj = (p.orejas ?? 0) + Math.sin(t * 2.1) * 0.04 + an * Math.sin(f * 2) * 0.12; for (const z of [-1, 1]) if (p.gato) { g.pinta(memo('og' + z, () => tubo([[z * 58, -66, 0], [z * 74, -104, 0], [z * 84, -140, -4]], [36, 25, 5], {n: 12, m: 20, plano: 0.6})), PEL, {en: C, linea: L, fija: true}); for (const u of [-1, 0, 1]) g.pinta(memo('bi' + z + u, () => tubo([[z * 40, 42 + u * 8, 104], [z * 74, 38 + u * 14, 96], [z * 108, 36 + u * 20, 84]], [2.6, 1.6], {n: 8, m: 6})), CUE, {en: C, linea: 1.6, fija: true}); }
    else g.pinta(tubo([[z * 70, -70, 0], [z * (112 + oj * 34), -66 - oj * 74, 6], [z * (128 + oj * 40), -14 - oj * 96, 12], [z * (122 + oj * 40), 34 - oj * 110, 16]], [22, 32, 35, 20], {n: 20, m: 20, plano: 0.62}), OSC, {en: C, linea: L});
  if (!p.gato) for (const [a, b] of [[-16, -12], [0, 0], [16, 12]]) g.pinta(memo('tupe' + a, () => tubo([[a * 0.7, -92, 20], [a, -116, 24], [b * 2, -134 + Math.abs(a) * 0.7, 30]], [15, 12, 3], {n: 12, m: 14})), PEL, {en: C, linea: L * 0.8, fija: true});
  if (d > 0.05) for (const z of [-1, 1]) g.pinta(memo('cuerno' + z, () => tubo([[z * 40, -84, -10], [z * 58, -122, -14], [z * 62, -160, -34], [z * 50, -190, -62]], [21, 17, 11, 3], {n: 18, m: 18})), CUE, {en: mul(mul(C, mov(z * 40, -84, -10)), mul(esc(0.25 + d * 0.8), mov(-z * 40, 84, 10))), linea: L, fija: true});
  g.gl.finish(); const x = cv.getContext('2d')!; x.drawImage(g.cv, 0, 0, W, H, 0, 0, W, H); void ap; void ID; void torno; void (0 as unknown as Malla);
};

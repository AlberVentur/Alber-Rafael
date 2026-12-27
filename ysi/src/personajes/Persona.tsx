import React from 'react';
import {giro, ik, Mano, mezcla, Miembro, NEGRO, P, Puno, Zapato, angulo} from '../geometria';
import {Cara} from '../Rostro';
import {Cabeza, PeloAtras, Pelo} from './Cabeza';
const L = {stroke: NEGRO, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type Ropa = 'sudadera' | 'chaqueta' | 'uniforme' | 'camisa' | 'blusa' | 'bata' | 'traje' | 'camiseta' | 'chaleco' | 'vestido';
type Ficha = {pelo: Pelo; ropa: Ropa; c: string; c2: string; pan: string; pan2: string; falda?: boolean; corta?: boolean; pierna: number; torso: number; brazo: number; ancho: number; g: number; cab: number; negro?: boolean; semilla: number; cordon?: string; franja?: string; zap?: string};
const LIMA = {pelo: 'ysi' as const, ropa: 'sudadera' as const, c: '#a4f411', c2: '#6fb800', pan: '#3b3746', pan2: '#25222e', negro: true, semilla: 1};
export const FICHAS = {
  ysi6: {...LIMA, pierna: 108, torso: 122, brazo: 124, ancho: 52, g: 0.7, cab: 0.92},
  ysi9: {...LIMA, pierna: 146, torso: 152, brazo: 148, ancho: 60, g: 0.76, cab: 0.98},
  ysi12: {...LIMA, pierna: 184, torso: 184, brazo: 172, ancho: 68, g: 0.84, cab: 1.04},
  ysi16: {...LIMA, pierna: 224, torso: 214, brazo: 200, ancho: 78, g: 0.94, cab: 1.1},
  bruno: {pelo: 'bruno', ropa: 'chaqueta', c: '#cf1b34', c2: '#93102a', pan: '#3a4f86', pan2: '#26345f', pierna: 340, torso: 236, brazo: 268, ancho: 92, g: 1.08, cab: 1, semilla: 2},
  brunoC: {pelo: 'bruno', ropa: 'camiseta', c: '#4a4658', c2: '#2f2c3a', pan: '#3a4f86', pan2: '#26345f', corta: true, pierna: 340, torso: 236, brazo: 268, ancho: 92, g: 1.08, cab: 1, semilla: 2},
  sara: {pelo: 'sara', ropa: 'uniforme', c: '#2f55b8', c2: '#1d367f', pan: '#2f55b8', pan2: '#1d367f', falda: true, corta: true, pierna: 262, torso: 190, brazo: 205, ancho: 62, g: 0.72, cab: 0.94, negro: true, semilla: 3},
  sara12: {pelo: 'sara', ropa: 'uniforme', c: '#2f55b8', c2: '#1d367f', pan: '#2f55b8', pan2: '#1d367f', falda: true, corta: true, pierna: 192, torso: 162, brazo: 168, ancho: 56, g: 0.66, cab: 0.9, negro: true, semilla: 3},
  papa: {pelo: 'papa', ropa: 'camisa', c: '#ead2a0', c2: '#c4a469', pan: '#5a4636', pan2: '#3c2d22', pierna: 344, torso: 256, brazo: 284, ancho: 104, g: 1.2, cab: 1.06, negro: true, semilla: 4},
  mama: {pelo: 'mama', ropa: 'blusa', c: '#ff8fb8', c2: '#d95c8d', pan: '#33407a', pan2: '#222b57', pierna: 318, torso: 214, brazo: 244, ancho: 72, g: 0.86, cab: 0.98, negro: true, semilla: 5},
  profe: {pelo: 'profe', ropa: 'bata', c: '#eef2fb', c2: '#c2cbe2', pan: '#4a5568', pan2: '#2f3847', pierna: 316, torso: 236, brazo: 258, ancho: 84, g: 0.95, cab: 1, negro: true, semilla: 6},
  director: {pelo: 'director', ropa: 'traje', c: '#5b6078', c2: '#3b3f54', pan: '#5b6078', pan2: '#3b3f54', pierna: 300, torso: 250, brazo: 256, ancho: 106, g: 1.2, cab: 1.04, negro: true, semilla: 7},
  senora: {pelo: 'senora', ropa: 'vestido', c: '#9c6ad6', c2: '#6f43a6', pan: '#9c6ad6', pan2: '#6f43a6', falda: true, pierna: 232, torso: 196, brazo: 214, ancho: 78, g: 0.9, cab: 0.96, negro: true, semilla: 8},
  abuelo: {pelo: 'abuelo', ropa: 'camisa', c: '#8fb3a0', c2: '#5f8472', pan: '#5a4636', pan2: '#3c2d22', pierna: 340, torso: 250, brazo: 284, ancho: 106, g: 1.2, cab: 1.04, negro: true, semilla: 9},
  papaJoven: {pelo: 'papa', ropa: 'chaleco', c: '#ff8a1f', c2: '#c95f00', pan: '#33407a', pan2: '#222b57', pierna: 344, torso: 256, brazo: 284, ancho: 106, g: 1.2, cab: 1.06, negro: true, semilla: 4},
  azul: {pelo: 'nada', ropa: 'sudadera', c: '#125de9', c2: '#0c3fae', pan: '#262a5c', pan2: '#171a40', pierna: 224, torso: 214, brazo: 212, ancho: 78, g: 0.94, cab: 1.1, semilla: 1, cordon: '#60dfef'},
  rival: {pelo: 'copete', ropa: 'chaqueta', c: '#b8481f', c2: '#8a3012', pan: '#3a3550', pan2: '#252136', pierna: 262, torso: 228, brazo: 250, ancho: 98, g: 1.08, cab: 1.08, semilla: 3, franja: '#f6e7c4'},
  entrenador: {pelo: 'amigo3', ropa: 'camiseta', c: '#e8423f', c2: '#a8242a', pan: '#33407a', pan2: '#222b57', corta: true, pierna: 300, torso: 244, brazo: 262, ancho: 100, g: 1.12, cab: 1.02, negro: true, semilla: 6},
  vendedor: {pelo: 'director', ropa: 'camisa', c: '#ffb3d4', c2: '#e07fab', pan: '#4a5568', pan2: '#2f3847', pierna: 296, torso: 240, brazo: 256, ancho: 98, g: 1.1, cab: 1.0, negro: true, semilla: 9},
  rescate: {pelo: 'casco', ropa: 'chaleco', c: '#ff8a1f', c2: '#c95f00', pan: '#33407a', pan2: '#222b57', pierna: 330, torso: 240, brazo: 270, ancho: 94, g: 1.05, cab: 1, negro: true, semilla: 10},
  amigo1: {pelo: 'amigo1', ropa: 'camiseta', c: '#ffb52e', c2: '#cf8410', pan: '#4a5568', pan2: '#2f3847', corta: true, pierna: 326, torso: 228, brazo: 262, ancho: 84, g: 0.98, cab: 0.98, semilla: 11},
  amigo2: {pelo: 'amigo2', ropa: 'sudadera', c: '#4fb8c9', c2: '#2d8796', pan: '#3b3746', pan2: '#25222e', pierna: 310, torso: 230, brazo: 258, ancho: 90, g: 1.04, cab: 1, semilla: 12},
  amigo3: {pelo: 'amigo3', ropa: 'camiseta', c: '#8a63d2', c2: '#5f3ea1', pan: '#3a4f86', pan2: '#26345f', corta: true, pierna: 330, torso: 226, brazo: 264, ancho: 82, g: 0.96, cab: 0.98, semilla: 13},
  nino: {pelo: 'nino', ropa: 'camiseta', c: '#ff9d3c', c2: '#cc6f16', pan: '#3a4f86', pan2: '#26345f', corta: true, pierna: 112, torso: 118, brazo: 118, ancho: 48, g: 0.62, cab: 0.8, semilla: 14},
  nina: {pelo: 'nina', ropa: 'vestido', c: '#ffd23f', c2: '#d6a214', pan: '#ffd23f', pan2: '#d6a214', falda: true, corta: true, pierna: 116, torso: 116, brazo: 118, ancho: 46, g: 0.6, cab: 0.8, semilla: 15},
} satisfies Record<string, Ficha>;
export type Quien = keyof typeof FICHAS;
export type TipoMano = 'puno' | 'abierta' | 'dedo';
export type Pose = {
  cad?: P; incl?: number; pies?: [P, P]; manos?: [P | null, P | null]; tipo?: [TipoMano, TipoMano]; rotM?: [number | null, number | null]; codo?: [number, number];
  cab?: number; cabD?: P; anda?: number; corre?: number; dir?: 1 | -1; sentado?: boolean; mochila?: 'roja' | 'negra'; lentes?: boolean; atras?: [boolean, boolean]; sinPiernas?: boolean; /** Brazos en alto, en V. */ vivas?: boolean; rizo?: number;
  /** Tobilleras visibles [izquierda, derecha]; brillo 0-1. */ tob?: [boolean, boolean]; brillo?: number; /** Color de pantuflas o calcetines. */ calz?: string;
};
/** El codo se dobla hacia fuera y hacia abajo: así nunca tapa la cara. */
const codoFuera = (h: P, m: P, a: number, b: number, l: number) => { const n = (s: number) => { const [k] = ik(h, m, a, b, s); return l * k[0] + k[1] * 0.9; }; return n(-l) >= n(l) ? -l : l; };
/** Medidas útiles para colocar objetos en las manos. */
export const cuello = (q: Quien): number => { const f = FICHAS[q]; return -(f.pierna + f.torso + 40); };
export const alto = (q: Quien): number => { const f = FICHAS[q]; return f.pierna + f.torso + 40 + 220 * f.cab; };

const Meñique: React.FC<{en: P; e: number; f: number}> = ({en, e, f}) => (
  <g transform={`translate(${en[0]} ${en[1]}) scale(${e * f} ${e})`}><path d="M-24-4C-30-34 20-40 26-14C30 6 24 26 0 28C-20 28-24 14-24-4Z" fill="#fff" {...L} strokeWidth={6} /><path d="M12-24C10-48 14-70 24-70S38-48 32-18" fill="#fff" {...L} strokeWidth={6} /><path d="M-10-2V14M4-2V14" {...L} strokeWidth={4} /></g>
);
const Torso: React.FC<{f: Ficha; w: number; h: number; mochila?: 'roja' | 'negra'}> = ({f, w, h, mochila}) => {
  const k = {transform: `scale(${w / 92} ${h / 236})`}, V = {vectorEffect: 'none' as const};
  const base = 'M-44 2C-90 4-122 20-118 60C-106 120-94 180-84 244C-40 262 40 262 84 244C94 180 106 120 118 60C122 20 90 4 44 2Z', luz = 'M-40 8C-84 12-108 26-104 62C-94 120-82 180-72 236C-30 248 10 248 34 244C52 160 66 90 34 8Z';
  return (
    <g {...k} {...V}>
      <path d={base} fill={f.c2} {...L} /><path d={luz} fill={f.c} />
      {f.ropa === 'sudadera' && <g><path d="M-56 236L-40 172H40L56 236Z" fill={f.c} {...L} strokeWidth={6} /><path d="M-98 26C-114-26 114-26 98 26C70 54 30 60 0 88C-30 60-70 54-98 26Z" fill={f.c} {...L} /><path d="M-26 62V116M26 62V116" stroke={NEGRO} strokeWidth={13} strokeLinecap="round" /><path d="M-26 64V112M26 64V112" stroke={f.cordon ?? '#fff'} strokeWidth={5} strokeLinecap="round" /></g>}
      {f.ropa === 'chaqueta' && <g><path d="M-40 2H40L30 250H-30Z" fill="#4a4658" {...L} /><path d="M-40 0C-92 2-124 20-122 62C-106 120-96 190-90 246L-34 256C-34 160-40 60-40 0Z" fill={f.c} {...L} /><path d="M40 0C92 2 124 20 122 62C106 120 96 190 90 246L34 256C34 160 40 60 40 0Z" fill={f.c2} {...L} />{f.franja && <g fill={f.franja} {...L} strokeWidth={5}><path d="M-111 104L-39 112V150L-103 142Z" /><path d="M111 104L39 112V150L103 142Z" /></g>}<path d="M-88 240L-38 250M88 240L38 250" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><path d="M-22-8L-62 0L-56 54Z" fill={f.c} {...L} strokeWidth={6} /><path d="M22-8L62 0L56 54Z" fill={f.c} {...L} strokeWidth={6} /></g>}
      {f.ropa === 'uniforme' && <g><path d="M-50-4L0 90L50-4Z" fill="#d5d3e6" {...L} /><path d="M-52-8L-78 38L-10 100L0 82ZM52-8L78 38L10 100L0 82Z" fill="#fff" {...L} /><path d="M0 98L-42 78L-40 126ZM0 98L42 78L40 126Z" fill="#ff5f8f" {...L} strokeWidth={6} /><circle cx={0} cy={101} r={11} fill="#ff5f8f" {...L} strokeWidth={6} /></g>}
      {(f.ropa === 'camisa' || f.ropa === 'blusa') && <g><path d="M-30 0L0 46L30 0Z" fill="#d5d3e6" {...L} strokeWidth={6} /><path d="M-34-8L-62 18L-22 58L0 40ZM34-8L62 18L22 58L0 40Z" fill={f.c} {...L} strokeWidth={6} /><path d="M0 44V246" {...L} strokeWidth={5} /><circle cx={11} cy={90} r={5} fill={NEGRO} /><circle cx={11} cy={140} r={5} fill={NEGRO} /><circle cx={11} cy={190} r={5} fill={NEGRO} />{f.ropa === 'camisa' && <><path d="M36 84H78V126C64 136 50 136 36 126Z" fill={f.c} {...L} strokeWidth={5} /><path d="M-84 240C-40 256 40 256 84 240" stroke="#3a2a1c" strokeWidth={20} fill="none" /><rect x={-14} y={236} width={28} height={22} fill="#ffd75a" {...L} strokeWidth={5} /></>}</g>}
      {f.ropa === 'bata' && <g><path d="M-34 0L0 110L34 0Z" fill="#7fb0e8" {...L} /><path d="M0 10L-10 34L0 100L10 34Z" fill="#d94a4a" {...L} strokeWidth={5} /><path d="M-36-4L-64 20L-40 60L0 116V250M36-4L64 20L40 60L0 116" fill="none" {...L} /><path d="M34 110H80" {...L} /></g>}
      {f.ropa === 'traje' && <g><path d="M-36 0L0 120L36 0Z" fill="#fff" {...L} /><path d="M0 8L-14 30L0 108L14 30Z" fill="#c0392b" {...L} strokeWidth={5} /><path d="M-38-4L-66 40L0 126L66 40L38-4M0 126V250" fill="none" {...L} /></g>}
      {f.ropa === 'chaleco' && <path d="M-104 70L104 70M-94 150L94 150M-50 4V244M50 4V244" stroke="#fff27a" strokeWidth={16} fill="none" />}
      {f.ropa === 'camiseta' && <path d="M-40 4C-24 34 24 34 40 4" fill="#d5d3e6" {...L} strokeWidth={6} />}
      {f.ropa === 'vestido' && <path d="M-40 4C-24 38 24 38 40 4" fill="#fff" {...L} strokeWidth={6} />}
      {mochila && <g>{[-1, 1].map((s) => <path key={s} d={`M${s * 58} 4C${s * 74} 60 ${s * 76} 120 ${s * 84} 176`} stroke={NEGRO} strokeWidth={34} strokeLinecap="round" fill="none" />)}{[-1, 1].map((s) => <path key={'c' + s} d={`M${s * 58} 4C${s * 74} 60 ${s * 76} 120 ${s * 84} 176`} stroke={mochila === 'roja' ? '#c3121f' : '#4b465a'} strokeWidth={20} strokeLinecap="round" fill="none" />)}</g>}
    </g>
  );
};

/** Tobillera negra del abuelo: mil kilos. */
export const Tobillera: React.FC<{x: number; y: number; s?: number; r?: number; luz?: number; abierta?: boolean}> = ({x, y, s = 1, r = 0, luz = 0.5, abierta}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{abierta ? <path d="M-52-24C-20-10 20-10 52-24V24C20 38-20 38-52 24ZM52-24L84-44V2L52 24" fill="#17141f" {...L} /> : <path d="M-50-26C-20-14 20-14 50-26V26C20 40-20 40-50 26Z" fill="#17141f" {...L} />}<path d="M-42-14C-18-5 18-5 42-14" stroke="#5b5670" strokeWidth={6} fill="none" /><circle cy={10} r={11} fill={luz > 0.3 ? '#a4f411' : '#3d5a10'} stroke={NEGRO} strokeWidth={5} />{luz > 0.6 && <circle cy={10} r={24} fill="#a4f411" opacity={0.35 * luz} />}</g>;
export const Persona: React.FC<{q: Quien; x?: number; y?: number; s?: number; t: number; pose?: Pose; cara?: Cara; children?: React.ReactNode; sombra?: boolean; delante?: boolean; tras?: React.ReactNode}> = ({q, x = 0, y = 0, s = 1, t, pose: p = {}, cara = {}, children, sombra = true, delante, tras}) => {
  const f: Ficha = FICHAS[q], g = f.g, dir = p.dir ?? 1, fase = (p.corre ? t * 2.9 : t * 1.7) * Math.PI * 2, amp = p.corre ?? p.anda ?? 0;
  const paso = Math.sin(fase) * amp, bote = Math.abs(Math.cos(fase)) * amp * (p.corre ? 24 : 9) * g;
  const suelo = 40 * g + 0, incl = (p.incl ?? 0) + (p.corre ? 13 * dir * p.corre : (p.anda ?? 0) * 3 * dir);
  const resp = Math.sin(t * 2.6 + f.semilla) * 2;
  const c: P = [p.cad?.[0] ?? 0, p.sentado ? -46 * g + (p.cad?.[1] ?? 0) : -(f.pierna + 40) + 8 + (p.cad?.[1] ?? 0) - bote];
  const n: P = giro([c[0], c[1] - f.torso - resp], incl, c), ha = f.ancho * 0.94;
  const loc = (dx: number, dy: number): P => giro([n[0] + dx, n[1] + dy], incl, n);
  const pie = (i: 0 | 1): P => {
    const l = i ? 1 : -1, b = p.pies?.[i];
    if (b) return b;
    if (p.sentado) return [l * f.pierna * 0.72, 0];
    const fz = i ? paso : -paso, sube = Math.max(0, Math.cos(fase + (i ? 0 : Math.PI))) * amp;
    return [l * f.ancho * (amp ? 0.3 : 0.52) + fz * f.pierna * (p.corre ? 0.62 : 0.34) * dir, -sube * f.pierna * (p.corre ? 0.36 : 0.12)];
  };
  const pierna = (i: 0 | 1) => {
    const l = i ? 1 : -1, a: P = [c[0] + l * f.ancho * 0.44, c[1] + 6], b = pie(i), tob: P = [b[0], b[1] - 40 * g];
    const lado = amp ? (dir as number) : l, [k, e] = ik(a, tob, f.pierna * 0.5, f.pierna * 0.475, lado === 1 ? -1 : 1), piel = f.falda;
    return (
      <g key={i}>
        <Zapato en={[b[0], b[1] - 32 * g]} lado={lado as 1 | -1} escala={g * (p.calz ? 1.16 : 0.94)} negro={f.negro} c={p.calz} rot={amp ? (i ? paso : -paso) * -14 * dir : 0} />
        <Miembro pts={[a, k, e]} radios={piel ? [26 * g, 25 * g, 22 * g] : [49 * g, 39 * g, 31 * g]} color={piel ? '#fff' : f.pan} sombra={piel ? '#d5d3e6' : f.pan2} />
        {piel && f.ropa === 'uniforme' && <Miembro pts={[mezcla(k, e, 0.35), e]} radios={[27 * g, 25 * g]} color={f.c} sombra={f.c2} />}
        {p.tob?.[i] && <Tobillera x={e[0]} y={e[1] - 16 * g} s={g * 0.82} luz={p.brillo} />}
      </g>
    );
  };
  const brazo = (i: 0 | 1) => {
    const l = i ? 1 : -1, h = loc(l * ha, 36 * g), l1 = f.brazo * 0.52, l2 = f.brazo * 0.48;
    const dado = p.manos?.[i];
    const m: P = p.vivas ? [h[0] + l * f.brazo * 0.68, h[1] - f.brazo * (0.7 + Math.sin(t * 9 + i) * 0.06)] : dado ?? (amp ? [h[0] + (i ? -paso : paso) * f.brazo * (p.corre ? 0.62 : 0.4) * dir, h[1] + f.brazo * (p.corre ? 0.55 : 0.88)] : p.sentado ? [l * (f.ancho + 34), -26 * g] : [h[0] + l * 16 * g, h[1] + f.brazo * 0.99]);
    const signo = p.codo?.[i] ?? (amp && !dado ? (dir === 1 ? 1 : -1) : codoFuera(h, m, l1, l2, l)), [k, e] = ik(h, m, l1, l2, signo), mano = mezcla(e, k, -0.1), rot = p.rotM?.[i] ?? angulo(k, e), tipo = p.tipo?.[i] ?? (p.corre ? 'puno' : 'abierta');
    const M = tipo === 'puno' ? Puno : Mano;
    return (
      <g key={'b' + i}>
        {f.corta && <Miembro pts={[h, k, e]} radios={[30 * g, 24 * g, 19 * g]} color="#fff" sombra="#d5d3e6" />}
        {tipo === 'dedo' ? <Meñique en={mano} e={g * 1.15} f={i ? 1 : -1} /> : <M en={mano} rot={rot} color="#fff" sombra="#d5d3e6" espejo={i === 0} escala={g * 1.05} />}
        {f.corta ? <Miembro pts={[h, mezcla(h, k, 0.55)]} radios={[38 * g, 38 * g]} color={f.c} sombra={f.c2} />
          : <g><Miembro pts={[h, k, mezcla(k, e, 0.76)]} radios={[42 * g, 36 * g, 31 * g]} color={f.c} sombra={f.c2} />{(f.ropa === 'chaqueta' || f.ropa === 'sudadera') && <Miembro pts={[mezcla(k, e, 0.74), mezcla(k, e, 0.84)]} radios={[30 * g, 29 * g]} color={f.ropa === 'chaqueta' ? '#2b2733' : f.c} sombra={f.ropa === 'chaqueta' ? '#17141c' : f.c2} />}</g>}
      </g>
    );
  };
  const w = f.ancho, cb: P = [n[0] + (p.cabD?.[0] ?? 0), n[1] + 6 + (p.cabD?.[1] ?? 0)];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {sombra && <ellipse cx={c[0]} cy={2} rx={(p.sentado ? f.pierna * 0.9 : f.ancho * 1.5) + 20} ry={18 * g + 4} fill="#1a2a55" opacity={0.28} />}
      {tras}
      {p.mochila && <g transform={`translate(${n[0] - dir * 6} ${n[1] + 6}) rotate(${incl})`}><path d={`M${-w * 1.32} 40C${-w * 1.4}-14 ${w * 1.4}-14 ${w * 1.32} 40L${w * 1.36} ${f.torso * 0.9}C${w} ${f.torso * 1.04} ${-w} ${f.torso * 1.04} ${-w * 1.36} ${f.torso * 0.9}Z`} fill={p.mochila === 'roja' ? '#d81c2a' : '#2b2733'} {...L} strokeWidth={8} /><path d="M-18-8C-18-34 18-34 18-8" fill="none" {...L} strokeWidth={12} /></g>}
      {p.atras?.[0] && brazo(0)}{p.atras?.[1] && brazo(1)}
      {!p.sinPiernas && <>{pierna(0)}{pierna(1)}</>}
      {f.falda && <g transform={`translate(${c[0]} ${c[1]})`}><path d={`M${-w * 0.86}-14L${w * 0.86}-14L${w * 1.5} ${f.pierna * 0.46}C${w * 0.6} ${f.pierna * 0.52} ${-w * 0.6} ${f.pierna * 0.52} ${-w * 1.5} ${f.pierna * 0.46}Z`} fill={f.c2} {...L} /><path d={`M${-w * 0.74}-10L${w * 0.4}-10L${w * 0.7} ${f.pierna * 0.46}C0 ${f.pierna * 0.5} ${-w * 0.8} ${f.pierna * 0.48} ${-w * 1.36} ${f.pierna * 0.43}Z`} fill={f.c} /></g>}
      <g transform={`translate(${cb[0]} ${cb[1]}) rotate(${(p.cab ?? 0) + incl * 0.35}) scale(${f.cab})`}><PeloAtras pelo={f.pelo} /></g>
      <g transform={`translate(${n[0]} ${n[1]}) rotate(${incl})`}><Torso f={f} w={w} h={f.torso} mochila={p.mochila} /><ellipse cx={0} cy={2} rx={26 * g} ry={20 * g} fill="#d5d3e6" /></g>
      <g transform={`translate(${cb[0]} ${cb[1]}) rotate(${(p.cab ?? 0) + incl * 0.35}) scale(${f.cab})`}><Cabeza pelo={f.pelo} cara={{gira: amp ? dir * 0.7 : 0, ...cara}} t={t} semilla={f.semilla} lentes={p.lentes} rizo={(p.rizo ?? 0) - paso * 6 - (p.corre ? 14 * dir : 0)} /></g>
      {!delante && children}
      {!p.atras?.[0] && brazo(0)}{!p.atras?.[1] && brazo(1)}{delante && children}
    </g>
  );
};

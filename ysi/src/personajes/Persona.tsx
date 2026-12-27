import React, {useLayoutEffect, useRef} from 'react';
import {angulo, giro, Gota, ik, mezcla, NEGRO, P} from '../geometria';
import {Cara} from '../Rostro';
import type {Pelo} from './Cabeza';
import {dibuja, Rig} from '../tresd/cuerpo';
/** Píxeles de dibujo 3D por píxel de pantalla. */
const CALIDAD = 1;
const L = {stroke: NEGRO, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type Ropa = 'sudadera' | 'chaqueta' | 'uniforme' | 'camisa' | 'blusa' | 'bata' | 'traje' | 'camiseta' | 'chaleco' | 'vestido';
export type Ficha = {pelo: Pelo; ropa: Ropa; c: string; c2: string; pan: string; pan2: string; falda?: boolean; corta?: boolean; pierna: number; torso: number; brazo: number; ancho: number; g: number; cab: number; negro?: boolean; semilla: number; cordon?: string; franja?: string; zap?: string};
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
  rival1: {pelo: 'amigo1', ropa: 'camiseta', c: '#d8323a', c2: '#9c1f2b', pan: '#4a5568', pan2: '#2f3847', corta: true, pierna: 326, torso: 228, brazo: 262, ancho: 84, g: 0.98, cab: 0.98, semilla: 41},
  amigo2: {pelo: 'amigo2', ropa: 'sudadera', c: '#4fb8c9', c2: '#2d8796', pan: '#3b3746', pan2: '#25222e', pierna: 310, torso: 230, brazo: 258, ancho: 90, g: 1.04, cab: 1, semilla: 12},
  rival2: {pelo: 'amigo2', ropa: 'sudadera', c: '#d8323a', c2: '#9c1f2b', pan: '#3b3746', pan2: '#25222e', pierna: 310, torso: 230, brazo: 258, ancho: 90, g: 1.04, cab: 1, semilla: 42},
  amigo3: {pelo: 'amigo3', ropa: 'camiseta', c: '#8a63d2', c2: '#5f3ea1', pan: '#3a4f86', pan2: '#26345f', corta: true, pierna: 330, torso: 226, brazo: 264, ancho: 82, g: 0.96, cab: 0.98, semilla: 13},
  rival3: {pelo: 'amigo3', ropa: 'camiseta', c: '#d8323a', c2: '#9c1f2b', pan: '#3a4f86', pan2: '#26345f', corta: true, pierna: 330, torso: 226, brazo: 264, ancho: 82, g: 0.96, cab: 0.98, semilla: 43},
  nino: {pelo: 'nino', ropa: 'camiseta', c: '#ff9d3c', c2: '#cc6f16', pan: '#3a4f86', pan2: '#26345f', corta: true, pierna: 112, torso: 118, brazo: 118, ancho: 48, g: 0.62, cab: 0.8, semilla: 14},
  rival5: {pelo: 'nino', ropa: 'camiseta', c: '#d8323a', c2: '#9c1f2b', pan: '#3a4f86', pan2: '#26345f', corta: true, pierna: 112, torso: 118, brazo: 118, ancho: 48, g: 0.62, cab: 0.8, semilla: 14},
  nina: {pelo: 'nina', ropa: 'vestido', c: '#ffd23f', c2: '#d6a214', pan: '#ffd23f', pan2: '#d6a214', falda: true, corta: true, pierna: 116, torso: 116, brazo: 118, ancho: 46, g: 0.6, cab: 0.8, semilla: 15},
  rival4: {pelo: 'nina', ropa: 'vestido', c: '#d8323a', c2: '#9c1f2b', pan: '#d8323a', pan2: '#9c1f2b', falda: true, corta: true, pierna: 116, torso: 116, brazo: 118, ancho: 46, g: 0.6, cab: 0.8, semilla: 45},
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

/** Tobillera negra del abuelo: mil kilos. */
export const Tobillera: React.FC<{x: number; y: number; s?: number; r?: number; luz?: number; abierta?: boolean}> = ({x, y, s = 1, r = 0, luz = 0.5, abierta}) => <g filter="url(#vol)" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{abierta ? <path d="M-52-24C-20-10 20-10 52-24V24C20 38-20 38-52 24ZM52-24L84-44V2L52 24" fill="#17141f" {...L} /> : <path d="M-50-26C-20-14 20-14 50-26V26C20 40-20 40-50 26Z" fill="#17141f" {...L} />}<path d="M-42-14C-18-5 18-5 42-14" stroke="#5b5670" strokeWidth={6} fill="none" /><circle cy={10} r={11} fill={luz > 0.3 ? '#a4f411' : '#3d5a10'} stroke={NEGRO} strokeWidth={5} />{luz > 0.6 && <circle cy={10} r={24} fill="#a4f411" opacity={0.35 * luz} />}</g>;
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
    const lado = amp ? (dir as number) : l, [k, e] = ik(a, tob, f.pierna * 0.5, f.pierna * 0.475, lado === 1 ? -1 : 1);
    return {a, k, e, b, lado, rot: amp ? (i ? paso : -paso) * -14 * dir : 0, tob: p.tob?.[i]};
  };
  const brazo = (i: 0 | 1) => {
    const l = i ? 1 : -1, h = loc(l * ha, 36 * g), l1 = f.brazo * 0.52, l2 = f.brazo * 0.48;
    const dado = p.manos?.[i];
    const m: P = p.vivas ? [h[0] + l * f.brazo * 0.68, h[1] - f.brazo * (0.7 + Math.sin(t * 9 + i) * 0.06)] : dado ?? (amp ? [h[0] + (i ? -paso : paso) * f.brazo * (p.corre ? 0.62 : 0.4) * dir, h[1] + f.brazo * (p.corre ? 0.55 : 0.88)] : p.sentado ? [l * (f.ancho + 34), -26 * g] : [h[0] + l * (16 + Math.sin(t * 1.7 + f.semilla + i) * 3) * g, h[1] + f.brazo * 0.985]);
    const signo = p.codo?.[i] ?? (amp && !dado ? (dir === 1 ? 1 : -1) : codoFuera(h, m, l1, l2, l)), [k, e] = ik(h, m, l1, l2, signo);
    return {h, k, e, mano: mezcla(e, k, -0.1), rot: p.rotM?.[i] ?? angulo(k, e), tipo: p.tipo?.[i] ?? ((p.corre ? 'puno' : 'abierta') as TipoMano), atras: p.atras?.[i]};
  };
  const cb: P = [n[0] + (p.cabD?.[0] ?? 0), n[1] + 6 + (p.cabD?.[1] ?? 0)], cr: Cara = {gira: amp ? dir * 0.7 : 0, ...cara}, gira = cr.gira ?? 0;
  const R: Rig = {f, q, t, c, n, cb, incl, giroC: (p.cab ?? 0) + incl * 0.35 + Math.sin(t * 1.3 + f.semilla) * 1.2, yaw: amp ? dir * (18 + 14 * Math.min(1, amp)) + paso * 9 : gira * 15 + Math.sin(t * 0.9 + f.semilla) * 2, piernas: [pierna(0), pierna(1)], brazos: [brazo(0), brazo(1)], cara: cr, rizo: (p.rizo ?? 0) - paso * 6 - (p.corre ? 14 * dir : 0), calz: p.calz, mochila: p.mochila, lentes: p.lentes, brillo: p.brillo ?? 0.5, sinPiernas: p.sinPiernas};
  const parte = !delante && children != null, lz = useRef<HTMLCanvasElement>(null), lb = useRef<HTMLCanvasElement>(null), caja = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    const cv = lz.current!, m = caja.current!.getCTM()!, sv = caja.current!.ownerSVGElement!, K = sv.clientWidth ? 1 : 1, es = Math.hypot(m.a, m.b) * K * CALIDAD;
    // límites del dibujo y recorte a lo que se ve en pantalla
    const xs: number[] = [], ys: number[] = [], pon = (q: P, r: number) => { xs.push(q[0] - r, q[0] + r); ys.push(q[1] - r, q[1] + r); }, rad = ((R.giroC - 90) * Math.PI) / 180, hc: P = [cb[0] + Math.cos(rad) * 104 * f.cab, cb[1] + Math.sin(rad) * 104 * f.cab];
    pon(hc, (f.pelo === 'ysi' || f.pelo === 'bruno' ? 226 : 200) * f.cab); pon(c, f.ancho * 1.75); pon(n, f.ancho * 1.9); if (!p.sinPiernas) R.piernas.forEach((q) => { pon(q.k, 60 * g); pon(q.b, 112 * g); }); R.brazos.forEach((q) => { pon(q.h, 60 * g); pon(q.k, 60 * g); pon(q.mano, 95 * g); });
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); const inv = m.inverse(), es4 = [[0, 0], [1920, 0], [0, 1080], [1920, 1080]].map(([a, b]) => [inv.a * a + inv.c * b + inv.e, inv.b * a + inv.d * b + inv.f]);
    x0 = Math.max(x0, Math.min(...es4.map((q) => q[0])) - 4); x1 = Math.min(x1, Math.max(...es4.map((q) => q[0])) + 4); y0 = Math.max(y0, Math.min(...es4.map((q) => q[1])) - 4); y1 = Math.min(y1, Math.max(...es4.map((q) => q[1])) + 4);
    for (const o of [cv, lb.current]) if (o) { const fo = o.parentElement as unknown as SVGForeignObjectElement; const ok = x1 > x0 && y1 > y0 && es > 0.001; fo.style.display = ok ? '' : 'none'; if (!ok) continue; fo.setAttribute('x', `${x0}`); fo.setAttribute('y', `${y0}`); fo.setAttribute('width', `${x1 - x0}`); fo.setAttribute('height', `${y1 - y0}`); o.style.width = `${x1 - x0}px`; o.style.height = `${y1 - y0}px`; }
    if (x1 > x0 && y1 > y0 && es > 0.001) dibuja(R, cv, [x0, y0, x1 - x0, y1 - y0], es, parte ? lb.current : null);
  });
  const lienzo = (r: React.RefObject<HTMLCanvasElement | null>) => <foreignObject width={10} height={10}><canvas ref={r} style={{display: 'block'}} /></foreignObject>;
  return (
    <g ref={caja} transform={`translate(${x} ${y}) scale(${s})`}>
      {sombra && <ellipse cx={c[0]} cy={2} rx={(p.sentado ? f.pierna * 0.9 : f.ancho * 1.5) + 44} ry={20 * g + 10} fill="url(#sombraPiso)" />}
      {tras}
      {lienzo(lz)}
      {cara.sudor ? <g transform={`translate(${cb[0]} ${cb[1]}) rotate(${R.giroC}) scale(${f.cab})`} opacity={cara.sudor}><Gota en={[92, -150]} r={10} /><Gota en={[104, -84 + ((t * 40) % 34)]} r={11} /><Gota en={[-96, -136 + ((t * 50) % 50)]} r={10} /></g> : null}
      {!delante && children}
      {parte && lienzo(lb)}{delante && children}
    </g>
  );
};

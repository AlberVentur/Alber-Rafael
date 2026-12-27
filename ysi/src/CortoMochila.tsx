import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {giro, NEGRO, P, Puno} from './geometria';
import {io, mz, r, sale, tem} from './guion/base';
import {PasilloCalido} from './PasilloCalido';
import {Mochila} from './personajes/Mochila';
import {Persona} from './personajes/Persona';
import T from './tiempos_mochila.json';
/** «Todos se ríen de tu mochila… hasta que empieza a sonar». Una sola acción continua; la cámara corta encima. */
const L = {stroke: NEGRO, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const PISO = 985, BX = 1190, BS = 1.12, MESA = 850, MY = MESA - 4, MS = 0.74;
/** Auricular de teléfono antiguo; el origen es el centro del mango y el eje x va de la bocina al micrófono. */
const Auricular: React.FC<{en: P; rot: number; s?: number}> = ({en, rot, s = 1}) => (
  <g transform={`translate(${en[0]} ${en[1]}) rotate(${rot}) scale(${s} ${-s})`}>
    <path d="M-92 34C-104-2-88-38-50-38H50C88-38 104-2 92 34C90 48 36 48 34 34C34 14 26 4 12 4H-12C-26 4-34 14-34 34C-36 48-90 48-92 34Z" fill="#1fa39a" {...L} /><path d="M-82 18C-86-8-74-27-48-27H34C10-20-30-24-50-12C-60-4-62 14-66 34C-76 36-82 32-82 18Z" fill="#5fe0cf" /><path d="M-86 37H-40M40 37H86" {...L} strokeWidth={5} />
  </g>
);
/** Cable rizado entre dos puntos. */
const Cable: React.FC<{a: P; b: P; cae: number}> = ({a, b, cae}) => {
  const n = 150, v = 17, d: string[] = [];
  for (let i = 0; i <= n; i++) { const u = i / n, w = u * v * Math.PI * 2, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * cae; d.push(`${(x + Math.cos(w) * 9).toFixed(1)} ${(y + Math.sin(w) * 9).toFixed(1)}`); }
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={'M' + d.join('L')} stroke={NEGRO} strokeWidth={9} /><path d={'M' + d.join('L')} stroke="#35c4b5" strokeWidth={4.5} /></g>;
};
const Ondas: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <g fill="none" stroke="#fff6c8" strokeLinecap="round">{[0, 1, 2].map((i) => { const k = (t * 2.2 + i / 3) % 1; return [-1, 1].map((l) => <path key={`${i}${l}`} d={`M${x + l * (105 + k * 95)} ${y - 60 - k * 34}Q${x + l * (135 + k * 120)} ${y} ${x + l * (105 + k * 95)} ${y + 60 + k * 34}`} strokeWidth={11 * (1 - k) + 2} opacity={1 - k} />); })}</g>;
const Banca = () => <g><path d={`M860 ${MESA + 34}V${PISO + 44}H896V${MESA + 34}M1484 ${MESA + 34}V${PISO + 44}H1520V${MESA + 34}`} fill="#5a2350" {...L} /><rect x={820} y={MESA - 6} width={740} height={44} rx={12} fill="#c8743f" {...L} /><path d={`M836 ${MESA + 6}H1540`} stroke="#f2a566" strokeWidth={9} strokeLinecap="round" /></g>;

type Cam = [number, number, number];
const parpadea = (t: number, ...m: number[]) => { let v = 1; for (const a of m) { const f = (t - a) * 30; if (f >= 0 && f < 5) v = Math.min(v, f < 2 ? 1 - f / 2 : (f - 2) / 3); } return v; };

const Mundo: React.FC<{t: number; f: number}> = ({t, f}) => {
  const {suena: S, mano: M, contesta: C, miras: R, dialogo: D, fin: E} = T, h = T.boca[f] as unknown as number ?? 0;
  const ring = t >= S && t < C + 0.05 && (t - S) % 1.05 < 0.72, vib = ring ? tem(t, 1) : 0;
  // --- Chico: mirada → cabeza → torso → mano
  const mete = r(t, M, M + 0.24, 0, 1, io), saca = r(t, M + 0.34, C + 0.12, 0, 1, sale), pasa = r(t, D - 0.16, D + 0.16, 0, 1, sale), asienta = Math.sin(Math.max(0, t - D - 0.16) * 18) * Math.exp(-Math.max(0, t - D - 0.16) * 9);
  const reposo: P = [-92, -196], dentro: P = [-6, -262], oreja: P = [-150, -548], ofrece: P = [-272, -452];
  let m = mz(mz(reposo, dentro, mete), oreja, saca); m = [m[0] - Math.sin(saca * Math.PI) * 78, m[1] - Math.sin(mete * Math.PI) * (saca ? 0 : 70)];
  m = mz(m, ofrece, pasa); m = [m[0] + asienta * 6 + r(t, D - 0.28, D - 0.16) * (1 - pasa) * 10, m[1] + Math.sin(pasa * Math.PI) * -30];
  const rotA = r(t, M + 0.34, C + 0.12, 150, 98, io) - pasa * 74 + asienta * 4, tiene = t > M + 0.3;
  const bajo = r(t, S + 0.12, S + 0.3) * (1 - r(t, C - 0.12, C + 0.06)), mirada = r(t, R - 0.06, R + 0.04), giraC = r(t, R + 0.02, R + 0.24);
  const triste = t < S, seguro = t > R + 0.12;
  const cara = {
    e: triste ? 'triste' as const : t < M ? (t < S + 0.75 ? 'sorpresa' as const : 'duda' as const) : seguro ? (t > E + 0.1 ? 'picaro' as const : 'serio' as const) : 'neutro' as const,
    mira: [triste ? r(t, 0.5, 0.62, 0, -0.9) + r(t, 1.3, 1.42, 0, 0.9) : t < R ? -0.25 * bajo : -mirada, triste ? r(t, 1.3, 1.42, 0.2, 1) : bajo] as P,
    gira: t < R ? -0.05 : -0.05 - 0.5 * giraC, habla: h, ojos: parpadea(t, 1.28, S + 0.95, C + 0.45, R - 0.1, E + 0.42)};
  const incl = r(t, M - 0.1, M + 0.2, 0, 4) * (1 - saca) - giraC * 2 - pasa * 5, cab = (triste ? r(t, 0.54, 0.8, 2, -4) + r(t, 1.36, 1.6, 0, 9) : 5 * bajo * (1 - mete * 0.3)) + saca * -5 * (1 - pasa) + giraC * -3;
  const enM = (p: P): P => [BX + p[0] * BS, PISO + p[1] * BS], boca: P = [BX - 2, MY - 262 * MS];
  // --- Rival: se burla, se congela, se señala, traga saliva
  const risa = t < S ? 1 : 0, hs = risa * Math.sin(t * 25) , susto = r(t, S + 0.1, S + 0.24, 0, 1, sale), miedo = r(t, D + 0.12, D + 0.34, 0, 1, sale);
  const senala: P = [322, -452 + hs * 6], caida: P = [150, -226], pecho: P = [40, -372];
  const mr = mz(mz(senala, caida, r(t, S + 0.26, S + 0.6)), pecho, miedo), RX = 590 - miedo * 34 - susto * 10;
  const caraR = {e: risa ? 'risa' as const : t < S + 1.3 ? "sorpresa" as const : t < D + 0.1 ? 'duda' as const : t < E + 0.25 ? 'sorpresa' as const : 'preocupa' as const, mira: [t < S + 0.95 ? 0.9 : 1, t < C && !risa ? 0.7 : -0.1] as P, gira: 0.45, parpado: t > S + 1.3 && t < D + 0.1, sudor: miedo, ojos: parpadea(t, S + 0.7, C + 0.7, E + 0.5, E + 0.75)};
  const extra = (q: 'amigo1' | 'amigo3' | 'sara', x: number, y: number, s: number, k: number, lado: 1 | -1) => {
    const rz = t < S + k * 0.05 ? 1 : 0, b = rz * Math.abs(Math.sin(t * 11 + k * 1.7)) * 9, sus = t > S + k * 0.05;
    return <Persona q={q} x={x} y={y} s={s} t={t + k} pose={{cad: [0, -b * 0.3], cab: rz * (Math.sin(t * 11 + k) * 5 - 5 * lado), manos: [lado > 0 && rz ? [-40, -300 + b] : null, lado < 0 && rz ? [40, -300 + b] : null]}} cara={{e: rz ? 'risa' : sus && t < M ? 'sorpresa' : 'duda', gira: lado * 0.4, mira: [lado * 0.9, t < C && !rz ? 0.5 : 0]}} />;
  };
  return (
    <g>
      <PasilloCalido />
      {extra('sara', 1480, 850, 0.84, 1, -1)}{extra('amigo3', 1690, 890, 0.88, 2, -1)}{extra('amigo1', 270, 900, 0.9, 3, 1)}
      <Persona q="rival" x={RX} y={PISO + 6} s={1.14} t={t} pose={{cad: [susto * -8, Math.abs(hs) * -5 * risa + miedo * 6], incl: risa * (4 + hs * 1.2) - susto * 4 - miedo * 4, cab: risa * (-5 + hs * 2.5) + susto * 3, manos: [risa ? [-150, -330] : mz([-150, -330], [-128, -226], r(t, S + 0.3, S + 0.6)), mr], tipo: ['puno', 'abierta'], rotM: [risa ? -20 : null, risa ? 4 : miedo > 0.5 ? 200 : null]}} cara={caraR} />
      <Persona q="azul" x={BX} y={PISO} s={BS} t={t} sombra={false} pose={{incl, cab, cabD: [0, bajo * 5], manos: [m, [96, -190 + (ring ? vib : 0)]], tipo: ['puno', 'puno'], rotM: [null, 60]}} cara={cara}>
        <ellipse cx={(boca[0] - BX) / BS} cy={(boca[1] - PISO) / BS} rx={62} ry={19} fill="#4a0a1c" {...L} />
      </Persona>
      {tiene && <Cable a={boca} b={enM(giro([m[0] + 74, m[1] - 34], rotA, m))} cae={34 + 40 * (1 - pasa) * saca} />}
      {tiene && <g><Auricular en={enM(m)} rot={rotA} s={0.98} /><Puno en={enM([m[0] - 8 * (1 - pasa), m[1] + 6])} rot={rotA - 98 - 12} color="#fff" sombra="#d5d3e6" escala={1.1} espejo={false} /></g>}
      <Banca />
      <g transform={`translate(${BX + vib * 7} ${MY - Math.abs(vib) * 5}) rotate(${vib * 2.4}) scale(${MS})`}><Mochila asa={[118, -236]} tension={0} vibra={ring ? 1 : 0} />
        <g {...L} strokeWidth={5}><rect x={-112} y={-150} width={58} height={52} rx={6} transform="rotate(-9 -84 -124)" fill="#f2b84b" /><path d="M-116-146l8 8M-98-152l5 10M-60-104l-9-8M-72-94l-5-10" fill="none" stroke="#fff3dc" /></g></g>
      {ring && <Ondas x={BX} y={MY - 150} t={t} />}
    </g>
  );
};
/** Cámara: [centro x, centro y, zoom] de entrada y salida de cada plano. */
const planos = (): [number, Cam, Cam][] => [
  [0, [960, 530, 1.03], [985, 530, 1.08]],
  [T.suena - 0.03, [1190, 745, 2.3], [1190, 735, 2.4]],
  [T.suena + 0.85, [600, 420, 1.42], [600, 420, 1.47]],
  [T.mano - 0.12, [1110, 560, 1.42], [1100, 510, 1.48]],
  [T.miras - 0.12, [1120, 372, 1.95], [1105, 372, 2.04]],
  [T.dialogo - 0.2, [900, 520, 1.14], [890, 515, 1.18]],
];
export const CortoMochila: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, p = planos(), i = p.reduce((a, q, k) => (f >= Math.round(q[0] * 30) ? k : a), 0), [a, u, v] = p[i], b = p[i + 1]?.[0] ?? T.dur;
  const k = r(t, a, b), z = u[2] + (v[2] - u[2]) * k, x = Math.max(960 / z - 60, Math.min(1980 - 960 / z, u[0] + (v[0] - u[0]) * k)), y = Math.max(540 / z - 40, Math.min(1110 - 540 / z, u[1] + (v[1] - u[1]) * k));
  return <AbsoluteFill style={{backgroundColor: '#f3c39c', '--linea': '#1e0648', '--ojo': '#220058'} as React.CSSProperties}><svg viewBox="0 0 1920 1080" width={1920} height={1080}><g transform={`translate(960 540) scale(${z}) translate(${-x} ${-y})`}><Mundo t={t} f={f} /></g></svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 42%, transparent 62%, rgba(60,10,70,.26) 100%)'}} /><Audio src={staticFile('corto_mochila.wav')} /></AbsoluteFill>;
};

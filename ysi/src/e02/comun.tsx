import React from 'react';
import {P} from '../geometria';
import * as M from '../Mundo2';
import {NEGRO} from '../geometria';
import {Cara} from '../Rostro';
import {Persona, Pose, Quien} from '../personajes/Persona';
import {S} from '../guion/base';
type Mas = {sombra?: boolean; delante?: boolean; tras?: React.ReactNode; t?: number};
/** Dibuja un personaje: G(s, quién, x, y, escala, pose, cara, objeto, opciones). */
export const G = (s: S, q: Quien, x: number, y: number, k: number, pose: Pose = {}, cara: Cara = {}, ch: React.ReactNode = null, mas: Mas = {}) => <Persona key={`${q}${Math.round(k * 1000)}${mas.t ?? ''}`} q={q} x={x} y={y} s={k} t={mas.t ?? s.T} pose={pose} cara={cara} sombra={mas.sombra ?? true} delante={mas.delante} tras={mas.tras}>{ch}</Persona>;
/** Boca según la voz, solo entre dos palabras. */
export const habla = (s: S, a: string, b?: string, na = 0, nb = 0) => (s.t >= s.p(a, na) - 0.05 && (!b || s.t < s.p(b, nb) + 0.45) ? s.h : 0);
export const ABU = {calz: '#a8483a'};
export const Aula: React.FC = () => <g><rect x={-300} y={-300} width={2600} height={1100} fill="#ffe3b3" /><rect x={-300} y={760} width={2600} height={600} fill="#d99a5b" /><rect x={-300} y={740} width={2600} height={24} fill="#fff" stroke="#3a2f5c" strokeWidth={4} /><rect x={420} y={110} width={1000} height={440} rx={12} fill="#2f6b55" stroke="#8a5a2f" strokeWidth={22} /><text x={920} y={300} fontSize={110} textAnchor="middle" fontFamily="Letra" fill="#eafff4">BUENOS DÍAS</text><path d="M520 430h300M520 480h220" stroke="#bfe5d4" strokeWidth={8} strokeLinecap="round" /><rect x={1540} y={150} width={300} height={280} fill="#aee4ff" stroke="#3a2f5c" strokeWidth={8} /><path d="M1690 150V430M1540 290H1840" stroke="#3a2f5c" strokeWidth={8} /></g>;
export const Pupitre: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><path d="M-130 20V170M130 20V170" stroke={NEGRO} strokeWidth={24} /><path d="M-170-14H170V26H-170Z" fill="#e8a65c" stroke={NEGRO} strokeWidth={8} strokeLinejoin="round" /></g>;
export const Lagrimas: React.FC<{t: number; x?: number; y: number}> = ({t, x = 0, y}) => <g>{[0, 1, 2, 3].map((i) => { const k = (t * 0.9 + i / 4) % 1; return <path key={i} d="M0-16C10-2 12 4 0 12C-12 4-10-2 0-16Z" transform={`translate(${x + (i % 2 ? 1 : -1) * (44 + k * 26)} ${y + k * 130})`} fill="#7fd0ff" stroke={NEGRO} strokeWidth={4} opacity={1 - k * 0.7} />; })}</g>;
export const Cuerda: React.FC<{a: P; b: P; cae?: number}> = ({a, b, cae = 0}) => { const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2 + cae} ${(a[1] + b[1]) / 2 + Math.abs(cae) * 0.4} ${b[0]} ${b[1]}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={NEGRO} strokeWidth={13} /><path d={d} stroke="#f2d9a0" strokeWidth={6} /></g>; };
export {M, NEGRO};

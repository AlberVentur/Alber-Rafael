import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Defs3D} from './Defs';
import {FICHAS, Persona, Quien, Pose} from '../personajes/Persona';
import type {Emo} from '../Rostro';
/** Hoja de prueba: todo el elenco con poses y gestos. */
const Q = Object.keys(FICHAS) as Quien[], EM: Emo[] = ['neutro', 'feliz', 'risa', 'triste', 'sorpresa', 'enojo', 'esfuerzo', 'dormido', 'picaro', 'preocupa', 'serio', 'duda', 'mastica'];
const PO: Pose[] = [{}, {manos: [null, [150, -420]], tipo: ['puno', 'abierta']}, {corre: 1}, {manos: [[-60, -300], [60, -300]], tipo: ['puno', 'puno']}, {manos: [null, [110, -480]], tipo: ['abierta', 'dedo']}, {vivas: true}, {anda: 1}, {cad: [0, 110], tob: [true, true], brillo: 1}];
export const Elenco: React.FC = () => { const f = useCurrentFrame(), n = f * 4; return <AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs3D /><rect width={1920} height={1080} fill="#d9b98a" />{[0, 1, 2, 3].map((i) => { const q = Q[(n + i) % Q.length]; return <g key={i}><Persona q={q} x={260 + i * 470} y={1000} s={1.02} t={0.7 + i * 0.37} pose={PO[(n + i) % 8]} cara={{e: EM[(n + i) % 13], gira: [0, 0.6, undefined, -0.6][i], mira: [0.4 * (i - 1.5), 0]}} /><text x={260 + i * 470} y={1060} textAnchor="middle" fontSize={34}>{q}</text></g>; })}</svg></AbsoluteFill>; };

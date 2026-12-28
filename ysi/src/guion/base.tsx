import React from 'react';
import {Easing, interpolate} from 'remotion';
import {P} from '../geometria';
import {En} from '../Objetos';
import {Mochila} from '../personajes/Mochila';
import {CX, escalaEn, pisoEn} from '../Pasillo';
import {Pasillo3D} from '../tresd/Fondos';
export const io = Easing.inOut(Easing.cubic), sale = Easing.out(Easing.cubic), rebota = Easing.out(Easing.back(1.8)), lin = Easing.linear, entra = Easing.in(Easing.quad);
export const r = (t: number, a: number, b: number, x = 0, y = 1, e: (n: number) => number = io) => interpolate(t, [a, Math.max(b, a + 0.001)], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const mz = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
export const tem = (t: number, k = 0) => Math.sin(t * 71 + k) * 0.6 + Math.sin(t * 113 + k * 2.3) * 0.4;
/** t: segundos desde el corte. T: tiempo del episodio. p(palabra): cuándo suena, relativo al corte. h: apertura de boca según la voz. */
export type S = {t: number; d: number; T: number; p: (palabra: string, n?: number) => number; h: number};
export type Cam = [number, number, number, number, number, number];
export type Efecto = [number | string, 'paso' | 'golpe' | 'tela' | 'zas' | 'pop' | 'tin' | 'crujido' | 'pato' | 'pitido' | 'splash' | 'choque' | 'mordida' | 'lapiz' | 'silbido' | 'cierre' | 'carrera' | 'metal' | 'pajaros' | 'grillos' | 'clic' | 'boom' | 'disparo' | 'viento' | 'veloz' | 'frena' | 'alarma' | 'ovacion' | 'martillo' | 'risas' | 'timbre' | 'descuelga' | 'fuf' | 'fuego' | 'guau' | 'achis' | 'vapor' | 'ronroneo' | 'lluvia' | 'magia' | 'miau' | 'alas' | 'truenito', number?];
export type Plano = {c: string; cam?: Cam; f: (s: S) => React.ReactNode; s?: Efecto[]; tr?: 'circulo' | 'fundido'; rapida?: boolean; fijo?: boolean};
export const Moc: React.FC<{x: number; y: number; s?: number; r?: number; asa?: P; tension?: number; vibra?: number}> = ({x, y, s = 0.7, r: g = 0, asa = [0, -318], tension = 0, vibra}) => <En x={x} y={y} s={s} r={g}><Mochila asa={asa} tension={tension} vibra={vibra} /></En>;
/** Mochila colgada: el punto (x,y) es la mano que sostiene la agarradera. */
export const Colgada: React.FC<{x: number; y: number; s?: number; r?: number; negra?: React.ReactNode}> = ({x, y, s = 0.7, r: g = 0, negra}) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${s}) translate(0 346)`}>{negra ?? <g><clipPath id="sinpiso"><rect x={-260} y={-420} width={520} height={426} /></clipPath><g clipPath="url(#sinpiso)"><Mochila asa={[0, -346]} tension={0.6} /></g></g>}</g>;
/** Coloca algo en el pasillo a cierta profundidad. */
export const EnPas: React.FC<{x: number; z?: number; children: React.ReactNode}> = ({x, z = 1100, children}) => <g transform={`translate(${CX + x * escalaEn(z)} ${pisoEn(z)}) scale(${escalaEn(z)})`}>{children}</g>;
export const Pas: React.FC<{b?: number}> = ({b = 0}) => <g style={b ? {filter: `blur(${b}px)`} : undefined}><Pasillo3D /></g>;
export const Borroso: React.FC<{b: number; children: React.ReactNode}> = ({b, children}) => <g style={{filter: `blur(${b}px)`}}>{children}</g>;

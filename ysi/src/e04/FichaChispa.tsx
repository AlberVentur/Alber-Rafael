import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Defs3D} from '../tresd/Defs';
import {Chispa} from '../personajes/Chispa';
import {PoseC} from '../tresd/chispa';
/** Hoja de prueba de Chispa: formas, posturas y gestos. */
const V: PoseC[] = [{e: 'feliz', lengua: true}, {pose: 'sienta', e: 'neutro'}, {pose: 'echado', e: 'dormido', cola: 0}, {anda: 1, e: 'risa'}, {d: 0.5, alas: 0.3, pose: 'sienta', e: 'triste', orejas: -0.3}, {d: 1, alas: 1, e: 'enojo', boca: 1},
  {d: 1, alas: 1, pose: 'vuela', aleteo: 1, e: 'risa', lengua: true}, {frio: 1, pose: 'echado', e: 'dormido', cola: 0}, {gato: true, pose: 'sienta', e: 'feliz'}, {d: 0.7, sueter: true, e: 'picaro'}, {yaw: -80, pose: 'sienta', e: 'sorpresa', boca: 0.6}, {d: 1, yaw: -60, alas: 0.6, pose: 'sienta', e: 'esfuerzo', brasa: 1}];
export const FichaChispa: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#8fb8dc'}}><svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs3D />{V.map((p, i) => <Chispa key={i} t={1.2 + f * 0.31} x={210 + (i % 6) * 305} y={480 + Math.floor(i / 6) * 520} s={0.62} {...p} />)}</svg></AbsoluteFill>; };

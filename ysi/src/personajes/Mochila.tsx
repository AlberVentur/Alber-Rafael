import React from 'react';
import {NEGRO, P} from '../geometria';
const L = {stroke: NEGRO, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const Tirador: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <circle r={7} fill="#e9ecf2" stroke={NEGRO} strokeWidth={4} />
    <path d="M-8 6H8L10 38C10 45-10 45-10 38Z" fill="#cfd5df" stroke={NEGRO} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M0 18V32" stroke={NEGRO} strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** Origen: centro de la base. La base nunca se mueve; solo cede la tela superior y la agarradera. */
export const Mochila: React.FC<{asa: P; tension: number; vibra?: number}> = ({asa, tension: t, vibra = 0}) => {
  const e = t * 9, v = vibra;
  const cinta = `M-50 ${-282 - e}C-52 ${-300 - e} ${asa[0] - 78} ${asa[1] + 8 - t * 4} ${asa[0] - 62} ${asa[1]}L${asa[0] + 62} ${asa[1]}C${asa[0] + 78} ${asa[1] + 8 - t * 4} 52 ${-300 - e} 50 ${-282 - e}`;
  return (
    <g>
      <ellipse cx={0} cy={4} rx={215} ry={24} fill="#1a2a55" opacity={0.42} />
      {/* correas de hombro sueltas en el piso */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`} fill="none" strokeLinecap="round">
          <path d="M132-205C205-190 212-60 178-18C168-4 146-4 134-14" stroke={NEGRO} strokeWidth={38} />
          <path d="M132-205C205-190 212-60 178-18C168-4 146-4 134-14" stroke="#2b2733" strokeWidth={23} />
          <path d="M150-196C198-172 202-80 176-34" stroke="#56505f" strokeWidth={5} />
        </g>
      ))}
      {/* agarradera */}
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={cinta} stroke={NEGRO} strokeWidth={35 - t * 4} />
        <path d={cinta} stroke="#c3121f" strokeWidth={21 - t * 4} />
        <path d={cinta} stroke="#ff7b74" strokeWidth={3} strokeDasharray="9 8" />
      </g>
      {/* cuerpo */}
      <path d={`M-132-6C-160-20-164-120-150-190C-140-250-96-${276 + e * 0.6}-50-${284 + e}C-20-${290 + e} 20-${290 + e} 50-${284 + e}C96-${276 + e * 0.6} 140-250 150-190C164-120 160-20 132-6C80 4-80 4-132-6Z`} fill="#b30f1e" {...L} />
      <path d={`M-126-16C-150-40-150-124-138-188C-128-240-90-262-48-${270 + e}C-16-${276 + e} 18-${276 + e} 46-${270 + e}C88-260 116-236 122-190C130-126 128-46 110-16C60-8-76-8-126-16Z`} fill="#e8242f" />
      <path d={`M-116-196C-104-236-70-250-36-${256 + e}C-70-236-88-216-96-176C-104-150-120-166-116-196Z`} fill="#ff6660" />
      {/* pliegues que aparecen con la tensión */}
      <g stroke="#8c0a17" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.35 + t * 0.65}>
        <path d={`M-48-${266 + e}C-58-240-78-226-96-214`} /><path d={`M48-${266 + e}C58-240 80-228 98-214`} />
        <path d={`M-30-${264 + e}C-34-246-40-238-48-228`} /><path d={`M30-${264 + e}C34-246 40-238 48-228`} />
      </g>
      {/* cremallera principal */}
      <path d="M-140-150C-130-214-70-226 0-226S130-214 140-150" fill="none" stroke={NEGRO} strokeWidth={15} strokeLinecap="round" />
      <path d="M-140-150C-130-214-70-226 0-226S130-214 140-150" fill="none" stroke="#8f96a3" strokeWidth={4} strokeDasharray="4 6" />
      <Tirador x={-122} y={-186} r={12 + v * 9} />
      {/* bolsillo grande */}
      <path d="M-104-18C-112-60-112-112-100-136C-60-150 60-150 100-136C112-112 112-60 104-18C60-10-60-10-104-18Z" fill="#b30f1e" {...L} />
      <path d="M-96-24C-102-62-102-106-92-128C-56-140 50-140 86-130C92-104 90-60 82-24C50-18-56-18-96-24Z" fill="#f0353c" />
      <path d="M-90-112C-50-120 50-120 90-112" fill="none" stroke={NEGRO} strokeWidth={11} strokeLinecap="round" />
      <Tirador x={72} y={-110} r={-6 - v * 12} />
      {/* bolsillo pequeño: ahí vive la piedra */}
      <path d="M-66-26C-70-50-68-70-62-80C-40-86 10-86 30-80C36-68 38-48 34-26C10-20-44-20-66-26Z" fill="#d61b28" stroke={NEGRO} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-56-66C-36-70 6-70 24-66" fill="none" stroke={NEGRO} strokeWidth={7} strokeLinecap="round" />
      <path d="M-46-34C-36-44-18-46-6-40" fill="none" stroke="#8c0a17" strokeWidth={5} strokeLinecap="round" />
      <path d="M-134-8C-80 2 80 2 134-8C142-22 144-36 144-44" fill="none" stroke="#5c0610" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

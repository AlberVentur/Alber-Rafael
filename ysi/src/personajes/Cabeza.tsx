import React from 'react';
import {NEGRO} from '../geometria';
import {Cara, Rostro} from '../Rostro';
const L = {stroke: NEGRO, strokeWidth: 7.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export type Pelo = 'ysi' | 'bruno' | 'sara' | 'papa' | 'mama' | 'profe' | 'director' | 'senora' | 'abuelo' | 'amigo1' | 'amigo2' | 'amigo3' | 'nino' | 'nina' | 'casco' | 'nada' | 'copete';
const G: React.FC<{x?: number; y?: number; sx?: number; sy?: number; children: React.ReactNode}> = ({x = 0, y = 0, sx = 1, sy = 1, children}) => <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>{children}</g>;
const Punta: React.FC<{c: string; c2: string; d: string; l: string}> = ({c, c2, d, l}) => <><path d={d} fill={c2} {...L} /><path d={l} fill={c} /></>;
const Lentes: React.FC<{c: string}> = ({c}) => <g fill="#bfeaff" fillOpacity={0.12} stroke={c} strokeWidth={7}><rect x={-80} y={-134} width={74} height={70} rx={24} /><rect x={6} y={-134} width={74} height={70} rx={24} /><path d="M-6-104C-2-108 2-108 6-104M-80-108L-106-114M80-108L106-114" fill="none" /></g>;
const CORTO = 'M-112-120C-122-190-84-232-20-238C56-244 118-206 114-122C104-134 98-150 94-166C40-150-40-156-90-170C-96-150-102-132-112-120Z', CORTO_L = 'M-102-150C-104-196-70-222-18-227C40-232 88-206 96-176C40-162-36-166-92-182Z';
const rizos = (n: number, r: number, y0: number, a0: number, a1: number) => Array.from({length: n}, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180; return [Math.cos(a) * r, y0 + Math.sin(a) * r] as const; });
/** Pelo que va detrás de la cabeza. */
const atras = (p: Pelo) => {
  if (p === 'sara') return <path d="M-114-160C-128-60-128 40-134 100C-104 124-70 112-46 90L50 90C78 116 112 122 136 98C126 30 126-60 114-160Z" fill="#4f2817" {...L} />;
  if (p === 'mama') return <g><circle cx={0} cy={-246} r={42} fill="#4a2a5e" {...L} /><path d="M-20-262C-8-274 10-274 22-262" stroke="#7d4f97" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
  if (p === 'senora') return <circle cx={0} cy={-240} r={46} fill="#b7b9c9" {...L} />;
  if (p === 'nina') return <g>{[-1, 1].map((s) => <path key={s} d={`M${s * 96}-140C${s * 160}-160 ${s * 168}-80 ${s * 142}-40C${s * 120}-60 ${s * 104}-90 ${s * 96}-140Z`} fill="#c65a1e" {...L} />)}</g>;
  return null;
};
export const PeloAtras: React.FC<{pelo: Pelo}> = ({pelo}) => atras(pelo);
const delante = (p: Pelo) => {
  switch (p) {
    case 'bruno': return <G y={-30} sx={1.22}><Punta c="#f4b52e" c2="#c9811b" d="M-90-122C-104-162-98-190-84-204C-92-214-92-226-88-232C-70-226-62-226-54-232C-50-246-42-254-34-256C-28-242-20-240-8-246C4-256 18-260 28-258C28-246 34-240 48-240C62-242 74-238 80-230C74-222 78-214 90-206C102-190 102-156 90-122C84-134 80-144 78-156C66-150 56-156 50-166C36-150 18-150 6-164C-8-150-26-150-36-164C-46-152-60-150-72-156C-78-146-84-134-90-122Z" l="M-86-150C-90-180-82-196-66-206C-40-222 28-232 62-216C74-206 76-190 72-172C62-164 56-172 50-182C36-164 18-164 6-178C-8-164-26-164-36-178C-50-164-64-164-76-172Z" /><path d="M-60-196C-46-208-30-212-16-212" fill="none" stroke="#ffe08a" strokeWidth={8} strokeLinecap="round" /></G>;
    case 'sara': return <g><Punta c="#7a4528" c2="#4f2817" d="M-112-92C-134-180-90-242 0-244S134-180 112-92C100-112 94-136 90-158C76-150 64-156 54-172C40-152 24-150 10-170C-6-150-24-146-38-168C-50-152-70-150-88-162C-94-138-100-114-112-92Z" l="M-106-126C-108-198-64-233-2-233C54-233 90-212 100-172C82-166 66-176 54-188C42-168 24-166 10-186C-8-168-24-164-38-184C-54-168-74-168-92-176Z" /><path d="M-72-204C-48-220-16-224 8-222" fill="none" stroke="#b97546" strokeWidth={9} strokeLinecap="round" /></g>;
    case 'papa': return <g>{rizos(9, 104, -112, 186, 354).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={33} fill="#1d1a26" {...L} />)}<path d="M-100-138C-90-200-40-216 0-216S92-200 100-138C60-168-60-168-100-138Z" fill="#1d1a26" />{rizos(5, 92, -116, 210, 320).map(([x, y], i) => <path key={i} d={`M${x - 14} ${y + 2}q12-16 26-2`} stroke="#4c4760" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>;
    case 'mama': return <Punta c="#6b3f85" c2="#4a2a5e" d="M-112-96C-130-186-84-228 0-230S130-186 112-96C98-124 72-156 20-176C-20-150-80-140-112-96Z" l="M-104-126C-108-186-66-218 0-219C40-219 74-206 92-180C60-188 30-190 14-192C-20-168-70-160-104-126Z" />;
    case 'profe': return <g>{[-1, 1].map((s) => <path key={s} d={`M${s * 100}-60C${s * 146}-70 ${s * 150}-116 ${s * 128}-136C${s * 146}-160 ${s * 116}-190 ${s * 92}-176C${s * 100}-140 ${s * 104}-100 ${s * 100}-60Z`} fill="#d9dbe8" {...L} />)}<path d="M-46-210C-30-236-8-226 0-240C10-226 34-236 44-208" fill="#d9dbe8" {...L} /></g>;
    case 'director': return <g>{[-1, 1].map((s) => <path key={s} d={`M${s * 104}-56C${s * 128}-80 ${s * 128}-128 ${s * 106}-150C${s * 100}-120 ${s * 102}-90 ${s * 104}-56Z`} fill="#6b4a33" {...L} />)}<path d="M-30-204C-6-212 20-210 40-198" stroke="#e9e7f5" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
    case 'senora': return <Punta c="#d3d5e2" c2="#a3a6bb" d="M-112-96C-130-186-84-226 0-228S130-186 112-96C96-140 60-166 0-168S-96-140-112-96Z" l="M-104-126C-104-186-60-216 0-217S88-196 98-150C70-176 40-184 0-184S-80-170-104-126Z" />;
    case 'abuelo': return <g><Punta c="#8a6b45" c2="#60482c" d="M-108-150C-108-226-60-250 0-250S108-226 108-150Z" l="M-98-156C-96-216-52-240 0-240S80-226 84-156Z" /><path d="M-134-148C-60-172 60-172 134-148C120-130 60-140 0-140S-120-130-134-148Z" fill="#60482c" {...L} /></g>;
    case 'amigo1': return <Punta c="#3d3550" c2="#231d33" d={CORTO} l={CORTO_L} />;
    case 'amigo2': return <Punta c="#e0672e" c2="#a8421a" d="M-112-110C-126-180-96-226-60-232C-60-250-34-262-20-250C0-268 30-262 36-246C66-252 96-226 104-196C122-170 120-136 112-110C100-130 96-146 92-160C60-140 30-168 0-156C-30-144-60-172-92-160C-98-140-104-124-112-110Z" l="M-102-150C-100-200-70-222-30-226C20-234 80-222 98-176C60-156 30-182 0-170C-30-158-60-186-92-174Z" />;
    case 'amigo3': return <g><path d="M-116-140C-120-214-66-242 0-242S120-214 116-140C60-158-60-158-116-140Z" fill="#1f8f6b" {...L} /><path d="M-118-142C-60-160 60-160 118-142L166-128C140-112 60-132-116-124Z" fill="#166b50" {...L} /></g>;
    case 'nino': return <Punta c="#7b5230" c2="#4e321b" d={CORTO} l={CORTO_L} />;
    case 'nina': return <Punta c="#ea7a33" c2="#c65a1e" d={CORTO} l={CORTO_L} />;
    case 'casco': return <g transform="translate(0 -22)"><path d="M-116-134C-116-216-64-244 0-244S116-216 116-134Z" fill="#ff9d1f" {...L} /><path d="M-132-134H132V-118H-132Z" fill="#e07a00" {...L} /><circle cx={0} cy={-190} r={20} fill="#fff3b0" {...L} /></g>;
    case 'copete': return <g><Punta c="#2b2440" c2="#14101f" d="M-112-106C-126-150-122-196-88-214C-96-262-30-292 34-280C92-270 128-236 116-196C108-214 92-222 78-220C104-204 116-160 112-106C102-124 98-146 92-164C40-146-20-160-52-178C-66-166-90-150-96-136Z" l="M-102-140C-108-180-96-202-72-208C-78-250-26-274 30-266C66-260 94-246 100-226C60-240 40-214 66-200C80-190 88-180 88-174C40-160-20-172-52-190C-70-176-92-160-102-140Z" /><path d="M-52-236C-30-256 4-260 36-254M-34-216C-14-230 8-232 28-228" stroke="#8f84b8" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
    default: return null;
  }
};
export const RIZO = 'M625 388C600 402 562 365 566 315C570 265 610 240 645 205C672 178 684 160 682 138C678 105 650 90 612 90C568 90 530 118 531 150C532 178 545 186 562 180C560 195 540 203 518 202C482 200 460 172 461 135C463 65 535 15 625 15C720 15 784 65 783 135C782 190 745 225 700 250C655 275 612 300 614 340C615 362 626 372 625 388Z';
export const Cabeza: React.FC<{pelo: Pelo; cara: Cara; t: number; semilla?: number; lentes?: boolean; rizo?: number}> = ({pelo, cara, t, semilla = 0, lentes, rizo = 0}) => {
  const logo = pelo === 'ysi' && cara.e === 'picaro' && !cara.habla, pest = pelo === 'sara' || pelo === 'mama' || pelo === 'nina' || cara.pest;
  const cj: Partial<Record<Pelo, string>> = {profe: '#8d90a6', senora: '#8d90a6', abuelo: '#6f6f80'};
  return (
    <g>
      <circle cx={0} cy={-104} r={112} fill="#d5d3e6" {...L} strokeWidth={8.5} />
      <path d="M-107-104C-107-168-60-211 0-211C54-211 94-172 98-122C100-52 56-4 8 3C-58 6-107-44-107-104Z" fill="#fff" />
      {logo ? <g transform={`translate(${(cara.gira ?? 0) * 22} -104) scale(.3128) translate(-615 -620)`}>
        <g transform={`translate(${(cara.mira?.[0] ?? 0) * 20} ${(cara.mira?.[1] ?? 0) * 14})`}><g transform="translate(479 650)"><path d="M-60-78L66-48C80 0 66 104-4 104C-76 104-84 0-60-78Z" fill={NEGRO} /><ellipse cx={36} cy={-26} rx={18} ry={27} fill="#fff" /></g><g transform="translate(747 606) rotate(5)"><ellipse rx={65} ry={112} fill={NEGRO} /><ellipse cx={16} cy={-50} rx={21} ry={37} fill="#fff" /></g></g>
        <path d="M352 541L578 592C590 592 594 570 586 552M645 518C690 414 740 386 780 384C812 392 828 420 834 440" fill="none" stroke={NEGRO} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M575 805C690 785 800 740 856 684C864 790 800 850 720 852C650 852 600 830 575 805Z" fill="#fff" stroke={NEGRO} strokeWidth={22} strokeLinejoin="round" /><path d="M722 782L734 850M800 742L812 808M842 680C850 672 864 674 862 690" fill="none" stroke={NEGRO} strokeWidth={14} strokeLinecap="round" />
      </g> : <Rostro {...cara} pest={pest} t={t} semilla={semilla} ceja={cj[pelo]} />}
      {pelo === 'papa' && <path transform={`translate(${(cara.gira ?? 0) * 26} 0)`} d="M0-62C-16-72-44-66-54-46C-38-44-16-44 0-52C16-44 38-44 54-46C44-66 16-72 0-62Z" fill="#1d1a26" {...L} strokeWidth={4} />}
      {pelo === 'abuelo' && <path d="M0-62C-20-74-52-62-58-38C-36-40-16-42 0-50C16-42 36-40 58-38C52-62 20-74 0-62Z" fill="#d9dbe8" {...L} strokeWidth={5} />}
      {(lentes || pelo === 'profe') && <g transform={`translate(${(cara.gira ?? 0) * 24} 0)`}>{lentes !== false && <Lentes c={pelo === 'profe' ? '#2b2733' : '#5b3bb0'} />}</g>}
      {delante(pelo)}
      {pelo === 'ysi' && <g transform={`translate(0 -104) scale(.3128) translate(-615 -620) rotate(${rizo + Math.sin(t * 2.1) * 2} 612 370)`}><path d={RIZO} fill={NEGRO} /></g>}
    </g>
  );
};

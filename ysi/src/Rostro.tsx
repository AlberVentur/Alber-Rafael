import React from 'react';
import {Gota, NEGRO, P} from './geometria';
const L = {stroke: NEGRO, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const, fill: 'none'};
const LP = {stroke: NEGRO, strokeLinejoin: 'round' as const};
export type Emo = 'neutro' | 'feliz' | 'risa' | 'triste' | 'sorpresa' | 'enojo' | 'esfuerzo' | 'dormido' | 'picaro' | 'preocupa' | 'serio' | 'duda' | 'mastica';
export type Cara = {e?: Emo; mira?: P; habla?: number; gira?: number; sudor?: number; rubor?: number; pest?: boolean; ojos?: number; parpado?: boolean};
const CEJAS: Record<Emo, [number, number, number]> = { // [altura, inclinación (+ enojo, - pena), diferencia derecha]
  neutro: [2, -6, 0], feliz: [8, -7, 0], risa: [12, -3, 0], triste: [4, -15, 0], sorpresa: [20, -5, 0], enojo: [-6, 15, 0], esfuerzo: [-6, 15, 0], dormido: [2, -3, 0], picaro: [0, 9, 20], preocupa: [8, -13, 0], serio: [-3, 5, 0], duda: [0, 3, 20], mastica: [6, 0, 0],
};
const boca = (e: Emo, h: number) => {
  if (h > 0.08) { const a = 5 + h * 19, w = 23 - h * 3; return <g><path d={`M${-w}-40C${-w / 2}-46 ${w / 2}-46 ${w}-40C${w + 2} ${-40 + a} ${w / 2} ${-38 + a * 1.35} 0 ${-38 + a * 1.35}C${-w / 2} ${-38 + a * 1.35} ${-w - 2} ${-40 + a} ${-w}-40Z`} {...LP} fill="#7d1626" strokeWidth={6} />{h > 0.35 && <ellipse cx={0} cy={-41 + a * 1.1} rx={w * 0.5} ry={a * 0.24} fill="#f0707c" />}</g>; }
  switch (e) {
    case 'feliz': return <path d="M-30-42C-14-22 16-22 32-44" {...L} />;
    case 'risa': return <g><path d="M-36-48C-14-42 16-42 38-48C36-16 16-6 0-6S-34-18-36-48Z" {...L} fill="#7d1626" /><path d="M-31-43C-12-38 14-38 33-43L30-34C12-30-10-30-28-34Z" fill="#fff" /><path d="M-18-14C-8-24 12-24 20-14C10-8-8-8-18-14Z" fill="#f0707c" /></g>;
    case 'triste': return <path d="M-26-26C-12-42 14-42 28-26" {...L} />;
    case 'preocupa': return <path d="M-26-32C-16-42-8-26 2-34S20-40 28-30" {...L} />;
    case 'sorpresa': return <ellipse cx={0} cy={-30} rx={15} ry={19} {...L} fill="#7d1626" strokeWidth={7} />;
    case 'enojo': return <path d="M-26-28C-10-38 12-38 28-28" {...L} />;
    case 'esfuerzo': return <g><path d="M-42-44C-20-54 20-54 42-44C46-24 32-14 24-16C8-22-8-22-24-16C-34-14-46-26-42-44Z" {...L} fill="#fff" /><path d="M-40-33C-18-39 18-39 40-33M-20-49V-19M0-52V-22M20-49V-19" {...L} strokeWidth={3.5} /></g>;
    case 'dormido': return <ellipse cx={4} cy={-32} rx={9} ry={7} {...L} fill="#7d1626" strokeWidth={6} />;
    case 'picaro': return <g><path d="M-22-34C6-36 34-44 50-60C52-34 30-16 6-18C-8-19-16-26-22-34Z" {...L} fill="#fff" strokeWidth={7} /><path d="M14-39L17-20M34-48L37-28" {...L} strokeWidth={4} /></g>;
    case 'duda': return <path d="M-18-28C-4-32 14-34 28-42" {...L} />;
    case 'mastica': return <path d="M-22-34C-10-28 0-40 10-34S24-32 28-36" {...L} />;
    default: return <path d="M-22-34C-8-31 10-31 24-34" {...L} />;
  }
};
/** Rostro común: ojos negros ovalados con brillo. Cabeza de radio 112 centrada en (0,-104). */
export const Rostro: React.FC<Cara & {t: number; semilla?: number; ceja?: string}> = ({e = 'neutro', mira = [0, 0], habla = 0, gira = 0, sudor = 0, rubor = 0, pest, ojos, parpado, t, semilla = 0, ceja = NEGRO}) => {
  const [alt, inc, dif] = CEJAS[e], ciclo = 3.1 + (semilla % 5) * 0.43, f = (t + semilla * 1.37) % ciclo;
  const ab = ojos ?? Math.min(1, Math.abs(f - 0.1) / 0.08), gx = gira * 26;
  return (
    <g transform={`translate(${gx} 0)`}>
      {(rubor > 0 || pest) && <g fill="#ff7f7f" opacity={Math.max(rubor, pest ? 0.7 : 0) * 0.6}><ellipse cx={-66} cy={-56} rx={19} ry={11} /><ellipse cx={66} cy={-56} rx={19} ry={11} /></g>}
      {[-1, 1].map((s) => {
        const x = s * 40 * (1 - Math.abs(gira) * 0.12), big = e === 'sorpresa' ? 1.16 : 1;
        return (
          <g key={s} transform={`translate(${x} -98)`}>
            {e === 'esfuerzo' ? <path d={`M${s * 20}-17L${-s * 14} 0L${s * 20} 14`} {...L} strokeWidth={10} />
              : e === 'risa' ? <path d="M-21 8C-14-16 14-16 21 8" {...L} strokeWidth={9} />
              : e === 'dormido' || ab < 0.15 ? <path d="M-20 2C-8 13 8 13 20 2" {...L} />
              : <g transform={`translate(${mira[0] * 9} ${mira[1] * 8}) scale(${big} ${big * ab})`}><ellipse rx={19} ry={30} fill="var(--ojo, #15121c)" /><ellipse cx={5 + mira[0] * 3} cy={-12} rx={6.5} ry={10.5} fill="#fff" />{parpado && <g><path d="M-25-36H25V-11H-25Z" fill="#fff" /><path d="M-23-11H23" {...L} /></g>}{pest && <path d={`M${s * 15}-21l${s * 13}-8M${s * 19}-10l${s * 12}-3`} {...L} strokeWidth={5} />}</g>}
            <path d={`M${-s * 26} ${-40 + inc - alt * 0.8 - (s > 0 ? dif * 0.5 : 0)}C${-s * 8} ${-52 + inc * 0.2 - alt - (s > 0 ? dif : 0)} ${s * 14} ${-54 - alt - (s > 0 ? dif : 0)} ${s * 28} ${-43 - inc * 0.6 - alt * 0.8 - (s > 0 ? dif * 0.4 : 0)}`} {...L} stroke={ceja} strokeWidth={11} />
          </g>
        );
      })}
      {boca(e, habla)}
      {sudor > 0 && <g opacity={sudor}><Gota en={[84 - gx, -146]} r={9} /><Gota en={[96 - gx, -76 + ((t * 40) % 30)]} r={10} /><Gota en={[-76 - gx, -130 + ((t * 50) % 50)]} r={9} /></g>}
    </g>
  );
};

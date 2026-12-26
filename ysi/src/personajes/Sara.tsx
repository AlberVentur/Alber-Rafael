import React from 'react';
import {ik, Mano, Miembro, NEGRO, P, Zapato, angulo, mezcla} from '../geometria';
const L = {stroke: NEGRO, strokeWidth: 6.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const PIEL = '#ffffff', PIEL2 = '#d5d3e6', PELO = '#7a4528', PELO2 = '#4f2817', AZUL = '#2f55b8', AZUL2 = '#1d367f';
/** ceja: 0 normal, 1 levantada. */
export const Sara: React.FC<{ceja: number; ojos: number; mirada: P; ladeo: number; resp?: number; mechon?: number; boca?: number}> = ({ceja, ojos, mirada, ladeo, resp = 0, mechon = 0, boca = 0}) => {
  const y = -resp * 3;
  const brazo = (s: 1 | -1, m: P, signo: number, rot?: number) => {
    const h: P = [s * 62, -478 + y], [k, f] = ik(h, m, 112, 108, signo);
    return <g><Miembro pts={[h, k, f]} radios={[24, 20, 16]} color={PIEL} sombra={PIEL2} borde={6} /><Mano en={mezcla(f, k, -0.1)} rot={rot ?? angulo(k, f)} color={PIEL} sombra={PIEL2} espejo={s === 1} escala={0.72} /><Miembro pts={[h, mezcla(h, k, 0.55)]} radios={[33, 32]} color={AZUL} sombra={AZUL2} borde={6} /></g>;
  };
  return (
    <g>
      <ellipse cx={0} cy={2} rx={120} ry={18} fill="#1a2a55" opacity={0.3} />
      {/* pelo trasero */}
      <g transform={`rotate(${ladeo} 0 -520) scale(1.12 1)`}><path d={`M-96-660C-112-560-${110 - mechon} -460-${120 - mechon}-400C-90-380-60-392-40-410L44-410C70-388 ${100 + mechon}-380 ${122 + mechon}-404C112-470 112-570 96-660Z`} fill={PELO2} {...L} /></g>
      {[-1, 1].map((s) => (
        <g key={s}><Miembro pts={[[s * 30, -230], [s * 32, -46]]} radios={[27, 19]} color={PIEL} sombra={PIEL2} borde={6} /><Miembro pts={[[s * 31, -110], [s * 32, -46]]} radios={[22, 20]} color={AZUL} sombra={AZUL2} borde={6} /><Zapato en={[s * 32, -28]} lado={s as 1 | -1} escala={0.74} negro /></g>
      ))}
      {/* uniforme azul */}
      <path d="M-62-332L62-332L104-196C60-178-60-178-104-196Z" fill={AZUL2} {...L} /><path d="M-54-326L30-326L46-190C0-184-60-184-94-200Z" fill={AZUL} /><path d="M-34-320L-54-192M4-320L2-186M38-320L56-190" stroke={NEGRO} strokeWidth={4.5} strokeLinecap="round" />
      <path d={`M-34 ${-520 + y}C-70 ${-514 + y}-86 ${-500 + y}-82 ${-470 + y}L-62-326C-20-314 20-314 62-326L82 ${-470 + y}C86 ${-500 + y} 70 ${-514 + y} 34 ${-520 + y}Z`} fill={AZUL2} {...L} />
      <path d={`M-34 ${-514 + y}C-68 ${-508 + y}-78 ${-496 + y}-74 ${-468 + y}L-56-330C-30-324 0-322 24-324L46 ${-470 + y}L28 ${-514 + y}Z`} fill={AZUL} />
      <path d={`M-40 ${-524 + y}L0 ${-446 + y}L40 ${-524 + y}Z`} fill={PIEL2} {...L} />
      <path d={`M-42 ${-528 + y}L-62 ${-488 + y}L-8 ${-438 + y}L0 ${-452 + y}ZM42 ${-528 + y}L62 ${-488 + y}L8 ${-438 + y}L0 ${-452 + y}Z`} fill="#fff" {...L} />
      <path d={`M0 ${-440 + y}L-34 ${-456 + y}L-32 ${-418 + y}ZM0 ${-440 + y}L34 ${-456 + y}L32 ${-418 + y}Z`} fill="#ff5f8f" {...L} strokeWidth={5} /><circle cx={0} cy={-438 + y} r={9} fill="#ff5f8f" stroke={NEGRO} strokeWidth={5} />
      {/* brazos cruzados */}
      {brazo(1, [-46, -398 + y], -1, 190)}{brazo(-1, [50, -376 + y], 1, -12)}
      <path d={`M-20 ${-530 + y}V${-506 + y}C-10 ${-496 + y} 10 ${-496 + y} 20 ${-506 + y}V${-530 + y}Z`} fill={PIEL2} />
      {/* cabeza */}
      <g transform={`rotate(${ladeo} 0 -520) translate(0 ${y})`}>
        <circle cx={0} cy={-612} r={101} fill={PIEL2} {...L} strokeWidth={7.5} />
        <path d="M-97-612C-97-670-54-708 0-708C50-708 85-672 88-628C90-566 50-520 8-515C-52-512-97-556-97-612Z" fill={PIEL} />
        <ellipse cx={-62} cy={-566} rx={16} ry={9} fill="#ff8c8c" opacity={0.55} /><ellipse cx={62} cy={-566} rx={16} ry={9} fill="#ff8c8c" opacity={0.55} />
        {[-1, 1].map((s) => {
          const ab = ojos * (s === 1 ? 1 + ceja * 0.12 : 1 - ceja * 0.32);
          return (
            <g key={s} transform={`translate(${s * 36} -604)`}>
              {ojos < 0.15 ? <path d="M-20 4C-8 12 8 12 20 4" fill="none" {...L} /> : <g>
                <clipPath id={`oj${s}`}><rect x={-40} y={-27 * ab} width={80} height={27 * ab + 40} /></clipPath>
                <g clipPath={`url(#oj${s})`}><g transform={`translate(${mirada[0] * 9} ${mirada[1] * 7})`}><ellipse rx={17} ry={28} fill={NEGRO} /><ellipse cx={5} cy={-6} rx={6} ry={9} fill="#fff" /></g></g>
                <path d={`M${-22 + mirada[0] * 9} ${-24 * ab + 3}C${-12 + mirada[0] * 9} ${-31 * ab} ${12 + mirada[0] * 9} ${-31 * ab} ${22 + mirada[0] * 9} ${-24 * ab + 3}M${s * 21 + mirada[0] * 9} ${-24 * ab + 3}l${s * 9} -7`} fill="none" {...L} strokeWidth={6} />
              </g>}
            </g>
          );
        })}
        <path d={`M${-17 - boca * 2} ${-540 + boca * 2}C-6 ${-543 - boca * 3} 8 ${-543 - boca * 3} ${18 + boca * 3} ${-541 - boca * 7}`} fill="none" {...L} />
        {/* flequillo */}
        <g transform="translate(0 -756) scale(1.14 .8) translate(0 752)">
        <path d="M-94-590C-112-700-70-752 0-752S112-700 94-590C86-606 80-628 76-650C64-640 54-646 46-664C38-642 22-636 8-662C-4-640-22-634-32-660C-42-642-60-640-74-652C-80-630-84-606-94-590Z" fill={PELO2} {...L} />
        <path d="M-88-630C-92-706-54-740-2-740C44-740 76-718 84-672C70-664 56-676 46-690C36-664 20-662 8-686C-6-664-20-660-32-684C-46-664-62-664-76-672Z" fill={PELO} />
        <path d="M-60-706C-40-724-14-726 6-724" fill="none" stroke="#b97546" strokeWidth={9} strokeLinecap="round" />
        </g>
        {/* cejas por encima del flequillo */}
        <path d="M-58-634C-48-641-34-642-20-635" fill="none" stroke={NEGRO} strokeWidth={7.5} strokeLinecap="round" transform={`translate(0 ${ceja * 7}) rotate(${ceja * 6} -40 -638)`} />
        <path d={`M18 ${-638 - ceja * 12}C30 ${-647 - ceja * 27} 48 ${-647 - ceja * 27} 64 ${-636 - ceja * 13}`} fill="none" stroke={NEGRO} strokeWidth={7.5 + ceja * 1.5} strokeLinecap="round" />
      </g>
    </g>
  );
};

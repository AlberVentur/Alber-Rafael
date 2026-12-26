import React from 'react';
import {ik, Miembro, NEGRO, P, Puno, Zapato, angulo, mezcla} from '../geometria';
const L = {stroke: NEGRO, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const LIMA = '#a4f411', LIMA2 = '#6fb800';
/** Rostro redibujado sobre las coordenadas del logo (1254 px). */
export const CabezaYsi: React.FC<{ojos: number; mirada?: P; boca: 'logo' | 'mastica' | 'muerde' | 'media'; mastica?: number; rizo?: number; ceja?: number}> = ({ojos, mirada = [0, 0], boca, mastica = 0, rizo = 0, ceja = 1}) => {
  const m = mastica;
  return (
    <g>
      <circle cx={615} cy={620} r={358} fill="#d5d3e6" stroke={NEGRO} strokeWidth={30} />
      <path d="M272 620C272 425 425 277 615 277C790 277 925 400 940 560C945 790 800 930 640 948C430 962 272 800 272 620Z" fill="#fff" />
      <g transform={`translate(${mirada[0] * 26} ${mirada[1] * 20})`}>
        {ojos < 0.15 ? <path d="M415 660C450 690 510 690 545 655M690 625C720 655 780 655 810 620" fill="none" stroke={NEGRO} strokeWidth={26} strokeLinecap="round" /> : <>
          <g transform={`translate(479 ${650}) scale(1 ${ojos})`}><path d="M-60-78L66-48C80 0 66 104-4 104C-76 104-84 0-60-78Z" fill={NEGRO} /><ellipse cx={36} cy={-26} rx={18} ry={27} fill="#fff" /></g>
          <g transform={`translate(747 606) scale(1 ${ojos}) rotate(5)`}><ellipse rx={65} ry={112} fill={NEGRO} /><ellipse cx={16} cy={-50} rx={21} ry={37} fill="#fff" /></g>
        </>}
      </g>
      <path d={`M352 ${541 + (1 - ceja) * -20}L578 592C590 592 594 570 586 552`} fill="none" stroke={NEGRO} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M645 ${524 - ceja * 6}C690 ${440 - ceja * 26} 740 ${412 - ceja * 26} 780 ${410 - ceja * 26}C812 ${412 - ceja * 20} 828 ${430 - ceja * 10} 834 ${450 - ceja * 10}`} fill="none" stroke={NEGRO} strokeWidth={24} strokeLinecap="round" />
      {boca === 'logo' && <g><path d="M575 805C690 785 800 740 856 684C864 790 800 850 720 852C650 852 600 830 575 805Z" fill="#fff" stroke={NEGRO} strokeWidth={22} strokeLinejoin="round" /><path d="M722 782L734 850M800 742L812 808M842 680C850 672 864 674 862 690" fill="none" stroke={NEGRO} strokeWidth={14} strokeLinecap="round" /></g>}
      {boca === 'media' && <path d="M590 800C680 806 780 776 838 712" fill="none" stroke={NEGRO} strokeWidth={24} strokeLinecap="round" />}
      {boca === 'mastica' && <g><path d={`M${800 + m * 8} 720C${880 + m * 24} 716 ${892 + m * 20} 800 ${812 + m * 10} 822`} fill="#fff" stroke={NEGRO} strokeWidth={16} strokeLinecap="round" /><path d={`M600 ${792 + m * 14}C650 ${776 + m * 26} 700 ${806 - m * 22} 770 ${778 + m * 10}`} fill="none" stroke={NEGRO} strokeWidth={24} strokeLinecap="round" /></g>}
      {boca === 'muerde' && <path d="M560 770C620 730 760 720 812 750C826 850 760 900 690 900C610 900 560 850 560 770Z" fill="#7d1626" stroke={NEGRO} strokeWidth={22} />}
      <g transform={`rotate(${rizo} 612 370)`}><path d="M625 388C600 402 562 365 566 315C570 265 610 240 645 205C672 178 684 160 682 138C678 105 650 90 612 90C568 90 530 118 531 150C532 178 545 186 562 180C560 195 540 203 518 202C482 200 460 172 461 135C463 65 535 15 625 15C720 15 784 65 783 135C782 190 745 225 700 250C655 275 612 300 614 340C615 362 626 372 625 388Z" fill={NEGRO} /></g>
    </g>
  );
};
const Sandwich: React.FC<{en: P; rot: number}> = ({en, rot}) => (
  <g transform={`translate(${en[0]} ${en[1]}) rotate(${rot}) scale(1.25)`}>
    <path d="M-62 20C-66 34-50 40-40 32C-28 44-12 42-2 32C10 44 28 42 38 32C50 40 66 34 62 20Z" fill="#56c43a" {...L} strokeWidth={6} />
    <path d="M-58 8H58V24H-58Z" fill="#ffcf3f" {...L} strokeWidth={6} /><path d="M-60 26H60C64 44 54 50 44 50H-44C-56 50-64 44-60 26Z" fill="#eab36b" {...L} />
    <path d="M-60 8C-66-28-34-42 0-42S66-28 60 8Z" fill="#f4c582" {...L} /><path d="M-44-8C-40-24-20-30 0-30" stroke="#fff0cf" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
export const Ysi: React.FC<{paso?: number; anda: number; alza: number; cara: React.ComponentProps<typeof CabezaYsi>; ladeo: number; rebote?: number}> = ({paso = 0, anda, alza, cara, ladeo, rebote = 0}) => {
  const sw = Math.sin(paso * Math.PI * 2) * anda, b = Math.abs(Math.cos(paso * Math.PI * 2)) * anda * 12 + rebote;
  const c: P = [0, -238 - b], n: P = [0, -452 - b];
  const pie = (s: 1 | -1) => {
    const f = s * sw, p: P = [s * 46, -34 - Math.max(0, f) * 44], [k, t] = ik([s * 34, c[1] + 6], [p[0], p[1] - 14], 95, 92, s === 1 ? -1 : 1);
    return <g key={s}><Zapato en={p} lado={s} escala={0.94 + f * 0.08} negro /><Miembro pts={[[s * 34, c[1]], k, t]} radios={[42, 35, 30]} color="#3b3746" sombra="#25222e" borde={8} /></g>;
  };
  // Mano con el sándwich: de la cintura a la boca
  const manoS: P = mezcla([-66, -372 - b], [-22, -470 - b], alza);
  const brazo = (s: 1 | -1, m: P, sg: number) => {
    const h: P = [s * 80, n[1] + 40], [k, f] = ik(h, m, 98, 92, sg);
    return <g><Puno en={mezcla(f, k, -0.12)} rot={s === -1 ? -40 : angulo(k, f)} color="#fff" sombra="#cfcde2" espejo={s === -1} escala={0.95} /><Miembro pts={[h, k, mezcla(k, f, 0.8)]} radios={[42, 38, 33]} color={LIMA} sombra={LIMA2} borde={8} /><Miembro pts={[mezcla(k, f, 0.78), mezcla(k, f, 0.92)]} radios={[31, 30]} color={LIMA} sombra={LIMA2} borde={7} /></g>;
  };
  return (
    <g>
      <ellipse cx={0} cy={2} rx={130} ry={20} fill="#1a2a55" opacity={0.3} />
      {pie(-1)}{pie(1)}
      <path d={`M-60 ${n[1]}C-104 ${n[1] + 10}-112 ${n[1] + 60}-104 ${n[1] + 110}L-96 ${c[1] + 24}C-40 ${c[1] + 40} 40 ${c[1] + 40} 96 ${c[1] + 24}L104 ${n[1] + 110}C112 ${n[1] + 60} 104 ${n[1] + 10} 60 ${n[1]}Z`} fill={LIMA2} {...L} />
      <path d={`M-58 ${n[1] + 8}C-94 ${n[1] + 18}-100 ${n[1] + 60}-94 ${n[1] + 110}L-86 ${c[1] + 18}C-50 ${c[1] + 26} 10 ${c[1] + 28} 50 ${c[1] + 24}C76 ${n[1] + 120} 76 ${n[1] + 50} 50 ${n[1] + 8}Z`} fill={LIMA} />
      <path d={`M-56 ${c[1] - 12}L-40 ${c[1] - 66}H40L56 ${c[1] - 12}Z`} fill={LIMA} {...L} strokeWidth={6} />
      {brazo(1, [98 - sw * 10, -292 - b + sw * 12], -1)}
      <path d={`M-98 ${n[1] + 14}C-114 ${n[1] - 34} 114 ${n[1] - 34} 98 ${n[1] + 14}C70 ${n[1] + 40} 30 ${n[1] + 46} 0 ${n[1] + 72}C-30 ${n[1] + 46}-70 ${n[1] + 40}-98 ${n[1] + 14}Z`} fill={LIMA} {...L} />
      <path d={`M-26 ${n[1] + 48}V${n[1] + 100}M26 ${n[1] + 48}V${n[1] + 100}`} stroke={NEGRO} strokeWidth={13} strokeLinecap="round" /><path d={`M-26 ${n[1] + 50}V${n[1] + 96}M26 ${n[1] + 50}V${n[1] + 96}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <g transform={`translate(0 ${n[1] + 18}) rotate(${ladeo}) scale(0.345) translate(-615 -985)`}><CabezaYsi {...cara} /></g>
      <Sandwich en={[manoS[0] + 20, manoS[1] - 38]} rot={-14 + alza * 6} />
      {brazo(-1, manoS, 1)}
    </g>
  );
};

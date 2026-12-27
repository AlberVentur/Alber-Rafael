import React from 'react';
import {NEGRO} from './geometria';
import {Libreta} from './Objetos';
import {Arbol3D, Calle3D, Cocina3D, Cuarto3D, Entrada3D, Madera3D, Plano3D, Sala3D, Taller3D} from './tresd/Fondos';
const R: React.FC<{x: number; y: number; w: number; h: number; f: string; s?: string; k?: number; r?: number; o?: number}> = ({x, y, w, h, f, s, k = 5, r = 0, o}) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={s} strokeWidth={s ? k : 0} opacity={o} />;
const B = '#3a2f5c';
/** Todos los lugares llenan 2300 x 1300 para dejar margen a la cámara. Piso visible desde y=760. */
const Base: React.FC<{pared: string; pared2?: string; piso: string; linea: string; zocalo: string; tablas?: boolean}> = ({pared, pared2, piso, linea, zocalo, tablas = true}) => (
  <g><R x={-200} y={-120} w={2320} h={890} f={pared} />{pared2 && Array.from({length: 15}, (_, i) => <R key={i} x={-200 + i * 160} y={-120} w={80} h={890} f={pared2} />)}<R x={-200} y={760} w={2320} h={440} f={piso} />
    {tablas && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-200 ${800 + i * i * 14 + i * 34}H2120`} stroke={linea} strokeWidth={3 + i} />)}{tablas && Array.from({length: 13}, (_, i) => <path key={'v' + i} d={`M${960 + (i - 6) * 150} 764L${960 + (i - 6) * 300} 1200`} stroke={linea} strokeWidth={3} />)}
    <R x={-200} y={736} w={2320} h={30} f={zocalo} s={B} k={4} /></g>
);
const Ventana: React.FC<{x: number; y: number; w?: number; h?: number; noche?: boolean; cort?: string}> = ({x, y, w = 300, h = 280, noche, cort = '#ff9d5c'}) => (
  <g transform={`translate(${x} ${y})`}><R x={0} y={0} w={w} h={h} f={noche ? '#1b2457' : '#aee4ff'} s={B} k={7} />{noche ? <><circle cx={w * 0.72} cy={h * 0.3} r={30} fill="#fff6cf" /><circle cx={w * 0.72 + 14} cy={h * 0.3 - 8} r={26} fill="#1b2457" />{[[40, 50], [90, 120], [130, 40], [60, 200], [230, 190]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.5} fill="#fff" />)}</> : <><path d={`M10 ${h - 40}Q${w * 0.3} ${h - 110} ${w * 0.55} ${h - 50}T${w - 8} ${h - 70}V${h - 6}H8Z`} fill="#7fd06b" /><path d="M50 80C50 58 84 54 92 70C112 60 128 78 118 92H56C46 92 44 84 50 80Z" fill="#fff" /></>}<path d={`M${w / 2} 0V${h}M0 ${h / 2}H${w}`} stroke="#fff" strokeWidth={12} /><path d={`M-26-22H${w + 26}`} stroke="#7a4a2a" strokeWidth={14} strokeLinecap="round" /><path d={`M-20-16H60C56 ${h * 0.5} 30 ${h * 0.7}-20 ${h + 20}ZM${w + 20}-16H${w - 60}C${w - 56} ${h * 0.5} ${w - 30} ${h * 0.7} ${w + 20} ${h + 20}Z`} fill={cort} stroke={B} strokeWidth={5} strokeLinejoin="round" /></g>
);
const Noche: React.FC<{o?: number}> = ({o = 0.42}) => <R x={-300} y={-200} w={2600} h={1500} f="#141a55" o={o} />;
const M: React.FC<{n?: boolean; children: React.ReactNode}> = ({n, children}) => <g>{children}{n && <Noche />}</g>;

export const Cuarto: React.FC<{noche?: boolean; cama?: React.ReactNode}> = ({noche, cama}) => <M n={noche}><Cuarto3D />{cama}</M>;
export const Cocina: React.FC<{noche?: boolean; temblor?: number}> = ({noche}) => <M n={noche}><Cocina3D /></M>;
export const Mesa: React.FC<{x?: number; y?: number; w?: number}> = ({x = 960, y = 700, w = 760}) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 60} 30L${-w / 2 + 40} 330M${w / 2 - 60} 30L${w / 2 - 40} 330`} stroke={NEGRO} strokeWidth={38} strokeLinecap="round" /><path d={`M${-w / 2 + 60} 30L${-w / 2 + 40} 328M${w / 2 - 60} 30L${w / 2 - 40} 328`} stroke="#8a5a2f" strokeWidth={24} strokeLinecap="round" /><path d={`M${-w / 2 + 40}-26H${w / 2 - 40}L${w / 2} 20H${-w / 2}Z`} fill="#d99a5b" stroke={NEGRO} strokeWidth={7} strokeLinejoin="round" /><R x={-w / 2} y={20} w={w} h={34} f="#a86c39" s={NEGRO} k={7} r={6} /></g>;
export const Sala: React.FC<{noche?: boolean}> = ({noche}) => <M n={noche}><Sala3D /></M>;
export const Sofa: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={NEGRO} strokeWidth={8} strokeLinejoin="round"><path d="M-310-20V20M310-20V20" strokeWidth={26} /><path d="M-300-300C-300-350 300-350 300-300V-60H-300Z" fill="#2f9c8f" /><path d="M-280-296C-280-330 200-334 230-300V-180H-280Z" fill="#46bcae" stroke="none" /><path d="M-300-170H300V-20H-300Z" fill="#46bcae" /><path d="M0-168V-24M-300-96H300" fill="none" strokeWidth={6} /><path d="M-380-200C-380-250-290-250-290-200V-10H-380ZM380-200C380-250 290-250 290-200V-10H380Z" fill="#2f9c8f" /></g>;
export const CasaNoche: React.FC<{abierta: number}> = ({abierta: a}) => (
  <g><Base pared="#3c4691" pared2="#424d9c" piso="#5a4a86" linea="#473a70" zocalo="#7f8ad0" /><g><R x={280} y={220} w={170} h={130} f="#5a66b8" s={B} k={7} /><R x={520} y={260} w={130} h={170} f="#5a66b8" s={B} k={7} /></g>
    <R x={1230} y={120} w={430} h={650} f="#26305f" s={B} k={9} /><R x={1256} y={146} w={378} h={620} f="#ffe9a8" />
    <path d={`M1256 146L${1634 - a * 270} ${146 - a * 40}V${766 + a * 60}L1256 766Z`} fill="#8a5a8c" stroke={B} strokeWidth={7} strokeLinejoin="round" /><circle cx={1600 - a * 262} cy={470} r={15} fill="#ffd75a" stroke={B} strokeWidth={4} />
    <path d={`M${1620 - a * 300} 770H1640L${1700 + a * 200} 1200H${1200 - a * 640}Z`} fill="#ffe9a8" opacity={0.12 + a * 0.4} /></g>
);
export const Arbol = Arbol3D;
export const Calle = Calle3D;
export const Cancha: React.FC<{red?: number}> = ({red = 0}) => (
  <g><R x={-300} y={-200} w={2600} h={900} f="#9adcff" /><path d="M200 90C200 50 260 40 276 70C320 50 350 90 324 120H210C186 118 186 94 200 90Z" fill="#fff" /><g stroke={B} strokeWidth={7}><path d="M1150 60H2200V700H1150Z" fill="#f0a868" /><path d="M1110 20H2240V80H1110Z" fill="#c0563a" /><path d="M1700 170H1960V330H1700Z" fill="#3b3560" /><path d="M1700 170L1640 150V350L1700 330M1960 170L2020 150V350L1960 330" fill="#bfeaff" /><path d="M1280 170H1540V330H1280Z" fill="#bfeaff" /></g>
    <R x={-300} y={640} w={2600} h={70} f="#4fae58" /><R x={-300} y={700} w={2600} h={600} f="#74cf6a" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-300 + i * 560} 700H${-20 + i * 560}L${-160 + i * 620} 1300H${-520 + i * 620}Z`} fill="#67c25f" />)}<path d="M-300 860H2300" stroke="#fff" strokeWidth={9} />
    <g><g stroke="#fff" strokeWidth={4} opacity={0.9}>{Array.from({length: 13}, (_, i) => <path key={i} d={`M${1160 + i * 50} 400Q${1160 + i * 50 + red * 70} 540 ${1160 + i * 50} 716`} fill="none" />)}{Array.from({length: 7}, (_, i) => <path key={'h' + i} d={`M1160 ${420 + i * 46}Q1460 ${420 + i * 46 - red * 40} 1760 ${420 + i * 46}`} fill="none" />)}</g><path d="M1150 720V390H1770V720" stroke={NEGRO} strokeWidth={32} fill="none" strokeLinejoin="round" /><path d="M1150 720V390H1770V720" stroke="#fff" strokeWidth={18} fill="none" strokeLinejoin="round" />{red > 0.9 && <path d="M1540 500L1580 470L1620 505L1650 540L1610 580L1560 570L1530 540Z" fill="#c0874f" stroke="#fff" strokeWidth={5} />}</g></g>
);
export const Taller: React.FC = () => <Taller3D />;
export const Sotano: React.FC<{luz?: number}> = ({luz = 1}) => (
  <g><Base pared="#6e6284" piso="#5a5068" linea="#4b425a" zocalo="#4b425a" tablas={false} />{[0, 1, 2, 3, 4, 5].map((r) => Array.from({length: 12}, (_, i) => <R key={r + '' + i} x={-200 + i * 210 - (r % 2) * 100} y={-100 + r * 140} w={200} h={130} r={18} f={(i + r) % 3 ? '#7a6d92' : '#83769b'} />))}
    <path d="M960-100V60" stroke={NEGRO} strokeWidth={7} /><circle cx={960} cy={90} r={34} fill="#fff6bf" stroke={NEGRO} strokeWidth={6} /><path d="M960 90L260 1250H1660Z" fill="#fff2a8" opacity={0.13 * luz} /><g stroke={B} strokeWidth={7}><path d="M-60 560H260V800H-60Z" fill="#a8743f" /><path d="M-60 680H260M100 560V680" fill="none" /><path d="M1700 520H1980V800H1700Z" fill="#96683a" /><path d="M1700 640H1980" /></g></g>
);
export const Entrada: React.FC<{cae?: number; camion?: React.ReactNode; sinTecho?: boolean}> = ({camion}) => <g><Entrada3D />{camion}</g>;
export const Escaleras: React.FC = () => <g><Base pared="#8fd0c4" pared2="#99d8cc" piso="#d99a5b" linea="#b97a3e" zocalo="#fff" />{Array.from({length: 9}, (_, i) => <g key={i}><R x={420 + i * 170} y={900 - i * 84} w={1800} h={84} f={i % 2 ? '#c98a54' : '#d99a5b'} s={B} k={6} /><R x={410 + i * 170} y={892 - i * 84} w={190} h={20} f="#f2bd6b" s={B} k={5} /></g>)}<path d="M430 640L1800-40" stroke={B} strokeWidth={30} strokeLinecap="round" /><path d="M430 640L1800-40" stroke="#8a5a2f" strokeWidth={17} strokeLinecap="round" /></g>;
export const Plano = Plano3D;
export const Madera: React.FC = () => <Madera3D />;
export {Libreta};

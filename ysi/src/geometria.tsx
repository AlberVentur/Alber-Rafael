import React from 'react';
export type P = [number, number];
/** Color de línea. Cada serie puede cambiarlo con la variable CSS --linea. */
export const NEGRO = 'var(--linea, #15121c)';

export const mezcla = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const giro = (p: P, grados: number, c: P = [0, 0]): P => {
  const r = (grados * Math.PI) / 180, x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)];
};

/** Articulación de dos huesos. signo decide hacia dónde dobla el codo o la rodilla. */
export const ik = (a: P, b: P, l1: number, l2: number, signo: number): [P, P] => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const real = Math.hypot(dx, dy) || 1, d = Math.min(real, l1 + l2 - 0.5);
  const fin: P = [a[0] + (dx / real) * d, a[1] + (dy / real) * d];
  const cos = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)));
  const ang = Math.atan2(dy, dx) + signo * Math.acos(cos);
  return [[a[0] + l1 * Math.cos(ang), a[1] + l1 * Math.sin(ang)], fin];
};

/** Contorno que envuelve dos círculos: da miembros con grosor variable. */
export const casco = (a: P, ra: number, b: P, rb: number) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (d <= Math.abs(ra - rb) + 0.01) {
    const [c, r] = ra > rb ? [a, ra] : [b, rb];
    return `M${c[0] - r} ${c[1]}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  }
  const g = Math.atan2(b[1] - a[1], b[0] - a[0]), h = Math.acos((ra - rb) / d);
  const p = (c: P, r: number, t: number) => `${(c[0] + r * Math.cos(t)).toFixed(2)} ${(c[1] + r * Math.sin(t)).toFixed(2)}`;
  const largo = h > Math.PI / 2 ? 1 : 0;
  return `M${p(a, ra, g + h)}L${p(b, rb, g + h)}A${rb} ${rb} 0 ${largo} 0 ${p(b, rb, g - h)}L${p(a, ra, g - h)}A${ra} ${ra} 0 ${1 - largo} 0 ${p(a, ra, g + h)}Z`;
};

export const Miembro: React.FC<{pts: P[]; radios: number[]; color: string; sombra: string; borde?: number}> = ({pts, radios, color, sombra, borde = 7}) => {
  const tramos = pts.slice(1).map((_, i) => i);
  const luz = (p: P, r: number): P => [p[0] - r * 0.2, p[1] - r * 0.1];
  return (
    <g>
      {tramos.map((i) => <path key={'b' + i} d={casco(pts[i], radios[i] + borde, pts[i + 1], radios[i + 1] + borde)} fill={NEGRO} />)}
      {tramos.map((i) => <path key={'s' + i} d={casco(pts[i], radios[i], pts[i + 1], radios[i + 1])} fill={sombra} />)}
      {tramos.map((i) => <path key={'c' + i} d={casco(luz(pts[i], radios[i]), radios[i] * 0.78, luz(pts[i + 1], radios[i + 1]), radios[i + 1] * 0.78)} fill={color} />)}
    </g>
  );
};

export const angulo = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const L = {stroke: NEGRO, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** Puño cerrado; el eje x apunta hacia los dedos. */
export const Puno: React.FC<{en: P; rot: number; color: string; sombra: string; espejo?: boolean; escala?: number}> = ({en, rot, color, sombra, espejo, escala = 1}) => (
  <g transform={`translate(${en[0]} ${en[1]}) rotate(${rot}) scale(${escala} ${espejo ? -escala : escala})`}>
    <path d="M-16-22C0-30 26-30 36-18C44-6 43 16 34 25C20 33-6 31-17 21Z" fill={color} {...L} />
    <path d="M-12 14C0 22 22 25 33 18C28 28 0 30-15 20Z" fill={sombra} />
    <path d="M14-9H37M15 4H40M14 16H36" fill="none" {...L} strokeWidth={4} />
    <path d="M-8-20C4-30 22-26 20-15C18-6 4-9-2-4" fill={color} {...L} strokeWidth={5} />
  </g>
);

/** Mano abierta con cuatro dedos. */
export const Mano: React.FC<{en: P; rot: number; color: string; sombra: string; espejo?: boolean; escala?: number}> = ({en, rot, color, sombra, espejo, escala = 1}) => (
  <g transform={`translate(${en[0]} ${en[1]}) rotate(${rot}) scale(${escala} ${espejo ? -escala : escala})`}>
    <path d="M-14-17C-4-24 6-24 12-28C16-38 28-44 33-37C36-30 26-22 25-16C36-20 60-22 63-14C64-7 54-6 48-5C58-5 69-3 68 5C66 11 56 9 48 9C56 11 62 14 59 20C54 26 38 22 28 23C10 26-6 24-15 17Z" fill={color} {...L} />
    <path d="M-12 14C0 21 14 21 26 19C12 25-4 24-14 17Z" fill={sombra} />
    <path d="M30-5H48M30 9H48" fill="none" {...L} strokeWidth={4} />
  </g>
);

export const Zapato: React.FC<{en: P; rot?: number; lado: 1 | -1; escala?: number; negro?: boolean; c?: string}> = ({en, rot = 0, lado, escala = 1, negro, c}) => (
  <g transform={`translate(${en[0]} ${en[1]}) rotate(${rot}) scale(${lado * escala} ${escala})`}>
    <path d="M-30-16C-32 4-30 22-28 34H74C84 30 80 6 62-2C46-8 36-18 28-30H-26Z" fill={c ?? (negro ? '#26232e' : '#f4f4f8')} {...L} strokeWidth={7} />
    <path d="M42-4C62-2 72 8 74 20H36C34 10 36 2 42-4Z" fill={c ? (c === '#a8483a' ? '#e0a24e' : '#d9dbe8') : negro ? '#4b465a' : '#c9ccdb'} />
    <path d="M-30 20H78C82 34 78 38 70 38H-24C-32 38-31 28-30 20Z" fill={c === '#a8483a' ? '#6b2a22' : c ?? '#fff'} {...L} strokeWidth={6} />
    <path opacity={c ? 0 : 1} d="M12-16L28-22M20-6L38-12" {...L} stroke={negro ? '#fff' : NEGRO} strokeWidth={5} />
  </g>
);

export const Gota: React.FC<{en: P; r?: number; rot?: number; op?: number}> = ({en, r = 10, rot = 0, op = 1}) => (
  <g transform={`translate(${en[0]} ${en[1]}) rotate(${rot}) scale(${r / 10})`} opacity={op}>
    <path d="M0-19C6-8 10-3 10 4C10 10 5 13 0 13S-10 10-10 4C-10-3-6-8 0-19Z" fill="#5cc7f5" stroke={NEGRO} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-5 4C-5 1-3-2-2-4" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" fill="none" />
  </g>
);

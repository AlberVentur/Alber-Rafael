import React from 'react';
import {Gota, ik, Mano, Miembro, NEGRO, P, Puno, Zapato, angulo, mezcla} from '../geometria';
const L = {stroke: NEGRO, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const PIEL = '#ffffff', PIEL2 = '#d5d3e6', CAMISETA = '#4a4658', CAMISETA2 = '#2f2c3a', PUNO = '#2b2733', ROJO = '#cf1b34', ROJO2 = '#93102a', JEAN = '#3a4f86', JEAN2 = '#26345f', PELO = '#f4b52e', PELO2 = '#c9811b';

export type CaraBruno = {
  ojos: number; // 1 abiertos, 0 cerrados
  apretados?: number; // 1 = ojos de esfuerzo
  mirada?: P; cejas?: number; enojo?: number;
  boca: 'dientes' | 'sonrisa' | 'neutra' | 'o'; temblor?: number;
  rubor?: number; gota?: number | null; lentes?: P; sudor?: number;
};

export const CabezaBruno: React.FC<{cara: CaraBruno}> = ({cara: c}) => {
  const [mx, my] = c.mirada ?? [0, 0], q = c.apretados ?? 0, enojo = c.enojo ?? 0, ce = c.cejas ?? 0, tb = c.temblor ?? 0;
  const [lx, ly] = c.lentes ?? [0, 0];
  return (
    <g>
      {/* cabeza redonda, de la misma familia que YSI */}
      <circle cx={0} cy={-104} r={112} fill={PIEL2} {...L} strokeWidth={8} />
      <path d="M-107-104C-107-168-60-211 0-211C54-211 94-172 98-122C100-52 56-4 8 3C-58 6-107-44-107-104Z" fill={PIEL} />
      {(c.rubor ?? 0) > 0 && <g fill="#ff5a4d" opacity={0.4 * c.rubor!}><ellipse cx={-72} cy={-54} rx={24} ry={15} /><ellipse cx={72} cy={-54} rx={24} ry={15} /></g>}
      {/* ojos negros ovalados con brillo */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 40 + (q > 0.5 ? 0 : mx * 9)} ${-98 + (q > 0.5 ? 0 : my * 7)})`}>
          {q > 0.5 ? <path d={`M${s * 20}-17L${-s * 14} 0L${s * 20} 14`} fill="none" {...L} strokeWidth={10} /> : c.ojos < 0.15 ? <path d="M-20 2C-8 12 8 12 20 2" fill="none" {...L} strokeWidth={8} /> : (
            <g transform={`scale(1 ${c.ojos})`}><ellipse rx={19} ry={30} fill={NEGRO} /><ellipse cx={5 + mx * 3} cy={-12} rx={6.5} ry={10.5} fill="#fff" /></g>
          )}
        </g>
      ))}
      {[-1, 1].map((s) => <path key={'c' + s} d={`M${s * 14} ${-138 + enojo * 13 - ce * 8}C${s * 32} ${-150 + enojo * 3 - ce * 12} ${s * 56} ${-153 - ce * 10} ${s * 70} ${-141 - enojo * 6 - ce * 6}`} fill="none" stroke={NEGRO} strokeWidth={12} strokeLinecap="round" />)}
      {/* lentes que no necesita */}
      <g transform={`translate(${lx} ${ly}) rotate(${lx * 0.6} 0 -98)`} fill="#bfeaff" fillOpacity={0.1} stroke="#5b3bb0" strokeWidth={7}>
        <rect x={-80} y={-134} width={74} height={70} rx={24} /><rect x={6} y={-134} width={74} height={70} rx={24} /><path d="M-6-104C-2-108 2-108 6-104M-80-108L-106-114M80-108L106-114" fill="none" />
      </g>
      {/* boca */}
      <g transform="translate(0 -4) scale(1.12 1)">
      {c.boca === 'dientes' && <g transform={`translate(${tb * 2} ${tb})`}><path d="M-40-38C-20-48 20-48 40-38C44-20 32-10 24-12C8-18-8-18-24-12C-34-10-44-22-40-38Z" fill="#fff" {...L} /><path d="M-38-27C-18-33 18-33 38-27M-20-44V-14M0-46V-17M20-44V-14" fill="none" stroke={NEGRO} strokeWidth={3.5} /></g>}
      {c.boca === 'sonrisa' && <g><path d="M-26-36C0-28 26-34 40-48C42-26 22-12 4-12C-12-12-24-22-26-36Z" fill="#fff" {...L} strokeWidth={6} /><path d="M40-52C44-50 47-46 47-42" fill="none" {...L} strokeWidth={5} /></g>}
      {c.boca === 'neutra' && <path d="M-22-28C-8-34 10-34 26-27" fill="none" {...L} />}
      {c.boca === 'o' && <ellipse cx={2} cy={-28} rx={12} ry={10} fill="#6b1420" {...L} strokeWidth={6} />}
      </g>
      {/* pelo */}
      <g transform="translate(0 -30) scale(1.22 1)">
      <path d="M-90-122C-104-162-98-190-84-204C-92-214-92-226-88-232C-70-226-62-226-54-232C-50-246-42-254-34-256C-28-242-20-240-8-246C4-256 18-260 28-258C28-246 34-240 48-240C62-242 74-238 80-230C74-222 78-214 90-206C102-190 102-156 90-122C84-134 80-144 78-156C66-150 56-156 50-166C36-150 18-150 6-164C-8-150-26-150-36-164C-46-152-60-150-72-156C-78-146-84-134-90-122Z" fill={PELO2} {...L} />
      <path d="M-86-150C-90-180-82-196-66-206C-40-222 28-232 62-216C74-206 76-190 72-172C62-164 56-172 50-182C36-164 18-164 6-178C-8-164-26-164-36-178C-50-164-64-164-76-172Z" fill={PELO} />
      <path d="M-60-196C-46-208-30-212-16-212M8-216C20-216 30-214 38-210" fill="none" stroke="#ffe08a" strokeWidth={8} strokeLinecap="round" />
      </g>
      {/* sudor */}
      {c.gota != null && <Gota en={[-56 - c.gota * 34, -164 + c.gota * 112]} r={15} rot={6 + c.gota * 6} />}
      {(c.sudor ?? 0) > 0 && <g opacity={c.sudor}><Gota en={[84, -146]} r={8} /><Gota en={[96, -78]} r={9} /><Gota en={[-14, -168]} r={6} /></g>}
    </g>
  );
};

export type PoseBruno = {
  cadera: P; cuello: P; pieI: P; pieD: P; rotPieI?: number; rotPieD?: number;
  manoI: P; manoD: P; codoI?: number; codoD?: number; rotManoI?: number; rotManoD?: number; manos: 'puno' | 'abiertas';
  cabeza: P; rotCabeza: number; cara: CaraBruno; chaqueta: number; agarre?: number; abre?: number; tiembla?: number;
};

/** Origen: punto medio entre los pies, a ras del piso. Izquierda y derecha son de pantalla. */
export const Bruno: React.FC<{p: PoseBruno; children?: React.ReactNode}> = ({p, children}) => {
  const {cadera: c, cuello: n} = p, conChaqueta = p.chaqueta > 0.5, ab = p.abre ?? 0;
  const dir = Math.atan2(n[1] - c[1], n[0] - c[0]) + Math.PI / 2, ax: P = [Math.cos(dir), Math.sin(dir)];
  const en = (o: P, d: number, y = 0): P => [o[0] + ax[0] * d - ax[1] * y, o[1] + ax[1] * d + ax[0] * y];
  const pierna = (s: 1 | -1, pie: P) => {
    const a = en(c, s * 44, 6), tob: P = [pie[0], pie[1] - 44], [rod, fin] = ik(a, tob, 186, 176, s === 1 ? -1 : 1);
    return (
      <g key={s}>
        <Zapato en={[pie[0], pie[1] - 34]} lado={s} rot={s === 1 ? p.rotPieD ?? 0 : p.rotPieI ?? 0} />
        <Miembro pts={[a, rod, fin]} radios={[53, 41, 31]} color={JEAN} sombra={JEAN2} />
        <path d={`M${rod[0] - 18} ${rod[1] + 6}q14 10 32 2M${fin[0] - 28} ${fin[1] + 12}h56`} fill="none" stroke={NEGRO} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  };
  const hI = en(n, -92, 34), hD = en(n, 92, 34), bI = en(c, -66, 8), bD = en(c, 66, 8), cI = mezcla(hI, bI, 0.55), cD = mezcla(hD, bD, 0.55);
  const torso = `M${en(n, -44, 2)}C${en(n, -90, 4)} ${en(n, -122, 20)} ${en(n, -118, 60)}C${en(cI, -14)} ${en(cI, -4)} ${bI}C${en(c, -30, 26)} ${en(c, 30, 26)} ${bD}C${en(cD, 4)} ${en(cD, 14)} ${en(n, 118, 60)}C${en(n, 122, 20)} ${en(n, 90, 4)} ${en(n, 44, 2)}Z`;
  const brazo = (s: 1 | -1) => {
    const h = s === 1 ? hD : hI, m = s === 1 ? p.manoD : p.manoI;
    const [codo, fin] = ik(h, m, 140, 132, (s === 1 ? p.codoD : p.codoI) ?? (s === 1 ? -1 : 1));
    const agarra = p.agarre ?? 0, rot = (s === 1 ? p.rotManoD : p.rotManoI) ?? angulo(codo, fin), mano = mezcla(fin, codo, -0.1);
    const H = p.manos === 'puno' ? Puno : Mano;
    return (
      <g key={'br' + s}>
        {conChaqueta ? null : <Miembro pts={[h, codo, fin]} radios={[35, 27, 20]} color={PIEL} sombra={PIEL2} />}
        {conChaqueta ? (
          <g>
            <Miembro pts={[h, codo, mezcla(codo, fin, 0.7)]} radios={[45, 38, 32]} color={ROJO} sombra={ROJO2} />
            <Miembro pts={[mezcla(codo, fin, 0.7), mezcla(codo, fin, 0.8)]} radios={[30, 29]} color={PUNO} sombra="#17141c" />
            <path d={`M${codo[0] - 16} ${codo[1] - 12}q16 12 34 4M${codo[0] - 12} ${codo[1] + 10}q12 8 26 0`} fill="none" stroke={ROJO2} strokeWidth={6} strokeLinecap="round" />
          </g>
        ) : <Miembro pts={[h, mezcla(h, codo, 0.5)]} radios={[40, 41]} color={CAMISETA} sombra={CAMISETA2} />}
        <H en={mano} rot={rot} color={PIEL} sombra={PIEL2} espejo={s === -1} escala={1.05 + agarra * 0.2} />
      </g>
    );
  };
  const panel = (s: 1 | -1) => {
    const o = s * ab * 46, b = s === 1 ? bD : bI, k = s === 1 ? cD : cI;
    return (
      <g key={'pa' + s}>
        <path d={`M${en(n, s * 40, 0)}C${en(n, s * 92 + o, 2)} ${en(n, s * 124 + o, 20)} ${en(n, s * 122 + o, 62)}C${en(k, s * 18 + o)} ${en(k, s * 10 + o)} ${en(b, s * 10 + o, 6)}L${en(b, s * -34 + o * 1.4, 14)}C${en(k, s * -46 + o)} ${en(n, s * 40 + o, 90)} ${en(n, s * 40, 0)}Z`} fill={s === 1 ? ROJO2 : ROJO} {...L} />
        <path d={`M${en(b, s * 10 + o, 8)}L${en(b, s * -34 + o * 1.4, 16)}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" />
        <path d={`M${en(n, s * 22, -10)}L${en(n, s * 62, 0)}L${en(n, s * 56 + o * 0.3, 52)}Z`} fill={ROJO} {...L} strokeWidth={6} />
      </g>
    );
  };
  return (
    <g>
      <ellipse cx={0} cy={2} rx={Math.abs(p.pieD[0] - p.pieI[0]) / 2 + 120} ry={26} fill="#1a2a55" opacity={0.3} />
      {pierna(-1, p.pieI)}{pierna(1, p.pieD)}
      <path d={torso} fill={CAMISETA2} {...L} />
      <path d={`M${en(n, -40, 8)}C${en(n, -88, 12)} ${en(n, -108, 26)} ${en(n, -104, 62)}C${en(cI, -2)} ${en(cI, 6)} ${en(c, -56, 10)}C${en(c, -30, 16)} ${en(c, 10, 16)} ${en(c, 30, 12)}C${en(n, 40, 120)} ${en(n, 66, 60)} ${en(n, 34, 8)}Z`} fill={CAMISETA} />
      {conChaqueta && <>{panel(-1)}{panel(1)}</>}
      <Miembro pts={[en(n, 0, 14), mezcla(n, p.cabeza, 0.6)]} radios={[36, 32]} color={PIEL2} sombra={PIEL2} />
      <g transform={`translate(${p.cabeza[0]} ${p.cabeza[1]}) rotate(${p.rotCabeza})`}><CabezaBruno cara={p.cara} /></g>
      {children}
      {brazo(-1)}{brazo(1)}
    </g>
  );
};

/** Chaqueta suelta, ya fuera del cuerpo. */
export const ChaquetaSuelta: React.FC<{en: P; rot: number; sx?: number}> = ({en, rot, sx = 1}) => (
  <g transform={`translate(${en[0]} ${en[1]}) rotate(${rot}) scale(${sx} 1)`}>
    <path d="M-20-20C-60-60-150-50-190 10C-200 40-170 60-150 46C-120 24-90 20-66 34C-84 90-80 140-60 176C-20 190 60 184 92 164C96 120 86 70 78 34C110 26 134 60 142 96C154 118 184 104 180 78C166 10 110-44 50-36C30-46 0-44-20-20Z" fill={ROJO2} {...L} strokeWidth={8} />
    <path d="M-30-10C-70-42-140-34-172 12C-120-4-80 0-50 26C-66 90-62 130-50 160C-20 168 10 168 30 164C10 110 30 60 24 0C10-20-16-24-30-10Z" fill={ROJO} />
    <path d="M-58 172C-20 186 60 180 90 160" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" /><path d="M-186 14L-156 44M146 92L178 76" stroke="#2b2733" strokeWidth={13} strokeLinecap="round" />
    <path d="M14-24C20 40 0 110 26 170M-40 60C-30 90-34 110-30 130M56 40C50 70 58 100 60 130" stroke={NEGRO} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

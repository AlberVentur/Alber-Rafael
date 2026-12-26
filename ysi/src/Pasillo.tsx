import React from 'react';
/** Pasillo escolar en perspectiva de un punto. Mundo: piso y=0, cámara a 580 de alto. */
export const CX = 960, CY = 400, F = 1000, ALTO = 580, TECHO = 1230, ANCHO = 1040;
export const escalaEn = (z: number) => F / z;
export const pisoEn = (z: number) => CY + (ALTO * F) / z;
const pr = (x: number, y: number, z: number) => `${(CX + (x * F) / z).toFixed(1)} ${(CY + ((ALTO - y) * F) / z).toFixed(1)}`;
const Q: React.FC<{p: [number, number, number][]; f: string; s?: string; w?: number; o?: number}> = ({p, f, s, w = 0, o}) => (
  <path d={'M' + p.map((q) => pr(...q)).join('L') + 'Z'} fill={f} stroke={s} strokeWidth={w} strokeLinejoin="round" opacity={o} />
);
const Z0 = 520, Z1 = 6200, LINEA = '#123a86';

export const Pasillo: React.FC = React.memo(() => {
  const partes: React.ReactNode[] = [];
  const pared = (lado: 1 | -1, z0: number, z1: number, y0: number, y1: number, f: string, s?: string, w?: number, k?: string, dentro = 0) =>
    partes.push(<Q key={k ?? `${lado}${z0}${y0}${f}`} p={[[lado * (ANCHO - dentro), y0, z0], [lado * (ANCHO - dentro), y0, z1], [lado * (ANCHO - dentro), y1, z1], [lado * (ANCHO - dentro), y1, z0]]} f={f} s={s} w={w} />);
  // Piso con losas y reflejos
  partes.push(<Q key="piso" p={[[-ANCHO, 0, Z0], [ANCHO, 0, Z0], [ANCHO, 0, Z1], [-ANCHO, 0, Z1]]} f="url(#gPiso)" />);
  for (let i = -3; i <= 3; i++) partes.push(<path key={'lx' + i} d={`M${pr(i * 300, 0, Z0)}L${pr(i * 300, 0, Z1)}`} stroke="#86b4df" strokeWidth={2.5} />);
  for (let z = 700; z < Z1; z += 300) partes.push(<path key={'lz' + z} d={`M${pr(-ANCHO, 0, z)}L${pr(ANCHO, 0, z)}`} stroke="#86b4df" strokeWidth={Math.max(1, 2800 / z)} />);
  // Techo con lámparas
  partes.push(<Q key="techo" p={[[-ANCHO, TECHO, Z0], [ANCHO, TECHO, Z0], [ANCHO, TECHO, Z1], [-ANCHO, TECHO, Z1]]} f="url(#gTecho)" />);
  for (let i = -2; i <= 2; i++) partes.push(<path key={'tx' + i} d={`M${pr(i * 400, TECHO, Z0)}L${pr(i * 400, TECHO, Z1)}`} stroke="#8fb5dc" strokeWidth={2} />);
  for (let z = 900; z < Z1; z += 700) {
    partes.push(<Q key={'lam' + z} p={[[-330, TECHO, z], [330, TECHO, z], [330, TECHO, z + 260], [-330, TECHO, z + 260]]} f="#fffef2" s="#7ea6d4" w={3} />);
    partes.push(<Q key={'ref' + z} p={[[-300, 0, z], [300, 0, z], [250, 0, z + 330], [-250, 0, z + 330]]} f="#fff" o={0.32} />);
  }
  // Paredes
  for (const l of [-1, 1] as const) {
    pared(l, Z0, Z1, 0, TECHO, l < 0 ? '#a9d0f3' : '#bfe0fa', undefined, 0, 'pared' + l);
    pared(l, Z0, Z1, 0, 60, '#1c4797', LINEA, 2, 'zoc' + l);
    // Ventanas altas
    for (let z = 560; z < Z1 - 200; z += 640) {
      pared(l, z, z + 520, 930, 1170, '#e9f8ff', '#3d73bd', 5, `v${l}${z}`);
      pared(l, z + 40, z + 230, 960, 1140, l < 0 ? '#8fd3fb' : '#fff3c4', undefined, 0, `v2${l}${z}`);
      pared(l, z + 290, z + 480, 960, 1140, l < 0 ? '#a7dffd' : '#ffeeb0', undefined, 0, `v3${l}${z}`);
    }
    // Casilleros
    let n = 0;
    for (let z = Z1 - 230; z >= Z0; z -= 230, n++) {
      const z1 = z + 230, tono = l < 0 ? ['#2f86e6', '#2a7bd8'][n % 2] : ['#3f97ef', '#378ce5'][n % 2];
      if (l > 0 && z > 2300 && z < 2950) continue;
      const g = Math.max(1.2, 4600 / z);
      for (const [a, b] of [[60, 455], [455, 850]]) {
        const k = `${l}${z}${a}`;
        pared(l, z, z1, a, b, tono, LINEA, g, 'c' + k);
        pared(l, z + 18, z + 34, a + 20, b - 20, '#6db4fb', undefined, 0, 'b' + k);
        for (let r = 0; r < 4; r++) pared(l, z + 70, z + 165, b - 60 - r * 24, b - 50 - r * 24, '#17519f', undefined, 0, `r${r}${k}`);
        pared(l, z + 172, z + 200, a + 170, a + 240, '#dfe8f4', LINEA, g * 0.6, 'm' + k);
        pared(l, z + 180, z + 192, a + 182, a + 204, '#4a5b78', undefined, 0, 'n' + k);
      }
      pared(l, z, z1, 850, 880, '#5aa5f2', LINEA, g, `tapa${l}${z}`);
    }
  }
  // Puerta de aula a la derecha
  pared(1, 2330, 2920, 0, 860, '#d98f45', '#5b3314', 3, 'puerta'); pared(1, 2440, 2810, 470, 760, '#dff3ff', '#5b3314', 2, 'pv'); pared(1, 2400, 2440, 380, 420, '#ffd75a', '#5b3314', 1.5, 'pp');
  // Fondo con puertas
  partes.push(<Q key="fondo" p={[[-ANCHO, 0, Z1], [ANCHO, 0, Z1], [ANCHO, TECHO, Z1], [-ANCHO, TECHO, Z1]]} f="#d4ecfc" s="#5d93cf" w={2} />);
  for (const l of [-1, 1]) {
    partes.push(<Q key={'pf' + l} p={[[0, 0, Z1], [l * 420, 0, Z1], [l * 420, 900, Z1], [0, 900, Z1]]} f="#4d8ed8" s={LINEA} w={2} />);
    partes.push(<Q key={'pg' + l} p={[[l * 80, 300, Z1], [l * 340, 300, Z1], [l * 340, 800, Z1], [l * 80, 800, Z1]]} f="#fffbe0" s={LINEA} w={1.5} />);
  }
  return (
    <g>
      <defs>
        <linearGradient id="gPiso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e4f3ff" /><stop offset="1" stopColor="#a9cdee" /></linearGradient>
        <linearGradient id="gTecho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b4d3f0" /><stop offset="1" stopColor="#eef8ff" /></linearGradient>
      </defs>
      {partes}
    </g>
  );
});

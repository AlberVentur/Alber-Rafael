import React from 'react';
/** Pasillo de la serie del chico de azul: casilleros ciruela y coral a la izquierda, ventanales y luz cálida a la derecha. */
const CX = 1010, CY = 430, F = 1000, ALTO = 580, TECHO = 1180, A = 1120, Z0 = 480, Z1 = 5200, LIN = '#1e0648';
type V = [number, number, number];
const pr = ([x, y, z]: V) => `${(CX + (x * F) / z).toFixed(1)} ${(CY + ((ALTO - y) * F) / z).toFixed(1)}`;
const Q: React.FC<{p: V[]; f: string; w?: number; o?: number}> = ({p, f, w = 0, o}) => <path d={'M' + p.map(pr).join('L') + 'Z'} fill={f} stroke={w ? LIN : 'none'} strokeWidth={w} strokeLinejoin="round" opacity={o} />;
const pared = (x: number, a: number, b: number, y0: number, y1: number): V[] => [[x, y0, a], [x, y0, b], [x, y1, b], [x, y1, a]];
export const PasilloCalido: React.FC = React.memo(() => {
  const n: React.ReactNode[] = []; let k = 0; const q = (p: V[], f: string, w = 0, o?: number) => n.push(<Q key={k++} p={p} f={f} w={w} o={o} />);
  q([[-A, 0, Z0], [A, 0, Z0], [A, 0, Z1], [-A, 0, Z1]], 'url(#pcPiso)');
  for (let x = -840; x <= 840; x += 280) n.push(<path key={k++} d={`M${pr([x, 0, Z0])}L${pr([x, 0, Z1])}`} stroke="#d99a74" strokeWidth={2.5} />);
  for (let z = 620; z < Z1; z += 280) n.push(<path key={k++} d={`M${pr([-A, 0, z])}L${pr([A, 0, z])}`} stroke="#d99a74" strokeWidth={Math.max(1, 2600 / z)} />);
  q([[-A, TECHO, Z0], [A, TECHO, Z0], [A, TECHO, Z1], [-A, TECHO, Z1]], 'url(#pcTecho)');
  for (let z = 700; z < Z1; z += 640) q([[-A, TECHO, z], [A, TECHO, z], [A, TECHO, z + 110], [-A, TECHO, z + 110]], '#b96a55');
  // izquierda: pared y casilleros
  q(pared(-A, Z0, Z1, 0, TECHO), '#f3c39c'); q(pared(-A, Z0, Z1, 900, 930), '#5a2350', 2);
  let i = 0; for (let z = Z1 - 260; z >= Z0 - 200; z -= 260, i++) {
    const a = Math.max(Z0, z), b = z + 260, c = i % 2 ? ['#7a2f63', '#93407a', '#4f1a44'] : ['#ee6f5c', '#ff927b', '#b9453a'], w = Math.max(1.2, 4600 / b);
    for (const [y0, y1] of [[50, 470], [470, 900]]) {
      q(pared(-A, a, b, y0, y1), c[0], w); if (a > z) continue;
      q(pared(-A, z + 22, z + 50, y0 + 24, y1 - 24), c[1]);
      for (let r = 0; r < 4; r++) q(pared(-A, z + 85, z + 195, y1 - 64 - r * 28, y1 - 52 - r * 28), c[2]);
      q(pared(-A, z + 200, z + 228, y0 + 170, y0 + 245), '#ffe3b8', w * 0.6);
    }
  }
  // derecha: ventanales con cielo, árboles y edificios
  q(pared(A, Z0, Z1, 0, TECHO), '#f7cfa4'); q(pared(A, Z0, Z1, 300, 330), '#a4513f', 2);
  for (let z = Z0; z < Z1 - 300; z += 620) {
    const b = z + 520; q(pared(A, z, b, 330, 1080), '#9adcf5', 5);
    q(pared(A, z + 30, z + 250, 335, 720 + ((z / 20) % 60)), '#f3a27c'); q(pared(A, z + 270, b - 20, 335, 640), '#e9828a');
    q(pared(A, z + 60, z + 330, 335, 520), '#74c069'); q(pared(A, z + 300, b - 40, 335, 470), '#5aa85a');
    q(pared(A, z + 40, z + 150, 340, 1070), '#fff', 0, 0.25); q(pared(A, z + 252, z + 268, 330, 1080), '#fff3dc', 2); q(pared(A, z, b, 800, 816), '#fff3dc', 2);
    q([[A, 0, z + 40], [A, 0, b - 20], [A - 1250, 0, b - 160], [A - 1250, 0, z - 100 < Z0 ? Z0 : z - 100]], '#fff2b8', 0, 0.42);
  }
  q([[-A, 0, Z1], [A, 0, Z1], [A, TECHO, Z1], [-A, TECHO, Z1]], '#ffdcae', 2); q([[-330, 0, Z1], [330, 0, Z1], [330, 820, Z1], [-330, 820, Z1]], '#a4513f', 2); q([[-270, 300, Z1], [-30, 300, Z1], [-30, 740, Z1], [-270, 740, Z1]], '#ffe9a8', 1.5); q([[30, 300, Z1], [270, 300, Z1], [270, 740, Z1], [30, 740, Z1]], '#ffe9a8', 1.5);
  return <g><defs><linearGradient id="pcPiso" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8a884" /><stop offset="1" stopColor="#ffd9a6" /></linearGradient><linearGradient id="pcTecho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dd9170" /><stop offset="1" stopColor="#ffd2a0" /></linearGradient><linearGradient id="pcLuz" x1="1" y1="0" x2="0" y2="0.7"><stop offset="0" stopColor="#fff0b0" stopOpacity={0.38} /><stop offset="0.6" stopColor="#fff0b0" stopOpacity={0} /></linearGradient></defs>{n}<rect x={-200} y={-200} width={2320} height={1500} fill="url(#pcLuz)" /></g>;
});

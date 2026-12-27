import type {Cara, Emo} from '../Rostro';
/** Rostro pintado sobre la esfera de la cabeza. Coordenadas: centro de la cabeza (0,-104), radio 112. */
const T = '#1f0c50';
const CEJAS: Record<Emo, [number, number, number]> = {neutro: [2, -6, 0], feliz: [8, -7, 0], risa: [12, -3, 0], triste: [4, -15, 0], sorpresa: [20, -5, 0], enojo: [-6, 15, 0], esfuerzo: [-6, 15, 0], dormido: [2, -3, 0], picaro: [0, 9, 20], preocupa: [8, -13, 0], serio: [-3, 5, 0], duda: [0, 3, 20], mastica: [6, 0, 0]};
type X = CanvasRenderingContext2D;
const camino = (x: X, d: string, f?: string, g = 0, c = T) => { const p = new Path2D(d); if (f) { x.fillStyle = f; x.fill(p); } if (g) { x.strokeStyle = c; x.lineWidth = g; x.stroke(p); } };
const ova = (x: X, cx: number, cy: number, rx: number, ry: number, f: string) => { x.beginPath(); x.ellipse(cx, cy, rx, Math.max(0.1, ry), 0, 0, 7); x.fillStyle = f; x.fill(); };
const boca = (x: X, e: Emo, h: number) => {
  if (h > 0.08) { const a = 6 + h * 24, w = 26 - h * 3, d = `M${-w}-42C${-w / 2}-47 ${w / 2}-47 ${w}-42C${w + 2} ${-42 + a} ${w / 2} ${-40 + a * 1.35} 0 ${-40 + a * 1.35}C${-w / 2} ${-40 + a * 1.35} ${-w - 2} ${-42 + a} ${-w}-42Z`; camino(x, d, T, 5); if (h > 0.25) { x.save(); x.clip(new Path2D(d)); ova(x, 0, -40 + a * 1.25, w * 0.55, a * 0.42, '#f2708c'); x.restore(); } return; }
  switch (e) {
    case 'feliz': return camino(x, 'M-30-42C-14-22 16-22 32-44', undefined, 8.5);
    case 'risa': { const d = 'M-38-50C-14-43 16-43 40-50C38-14 16-2 0-2S-36-14-38-50Z'; camino(x, d, T, 6); x.save(); x.clip(new Path2D(d)); camino(x, 'M-34-52H36L32-36C12-31-10-31-30-36Z', '#fff'); ova(x, 2, -3, 23, 12, '#f2708c'); x.restore(); return; }
    case 'triste': return camino(x, 'M-26-26C-12-42 14-42 28-26', undefined, 8);
    case 'preocupa': return camino(x, 'M-26-32C-16-42-8-26 2-34S20-40 28-30', undefined, 8);
    case 'sorpresa': ova(x, 0, -30, 18, 22, T); return ova(x, 0, -18, 10, 7, '#f2708c');
    case 'enojo': return camino(x, 'M-26-28C-10-38 12-38 28-28', undefined, 8);
    case 'esfuerzo': camino(x, 'M-42-44C-20-54 20-54 42-44C46-24 32-14 24-16C8-22-8-22-24-16C-34-14-46-26-42-44Z', '#fff', 8); return camino(x, 'M-40-33C-18-39 18-39 40-33M-20-49V-19M0-52V-22M20-49V-19', undefined, 3.5);
    case 'dormido': return ova(x, 4, -32, 11, 9, T);
    case 'picaro': camino(x, 'M-24-34C6-34 34-42 48-60C52-34 30-16 6-18C-10-19-18-26-24-34Z', '#fff', 7); return camino(x, 'M12-36L15-20M32-45L36-27', undefined, 3.5);
    case 'duda': return camino(x, 'M-18-28C-4-32 14-34 28-42', undefined, 8);
    case 'mastica': return camino(x, 'M-22-34C-10-28 0-40 10-34S24-32 28-36', undefined, 8);
    default: return camino(x, 'M-24-37C-10-29 12-29 26-38', undefined, 8);
  }
};
export const LADO = 512;
export const pintaCara = (x: X, c: Cara, t: number, semilla: number, o: {ceja?: string; bigote?: string; lentes?: string; pest?: boolean}) => {
  const {e = 'neutro', mira = [0, 0], habla = 0, rubor = 0, ojos, parpado} = c, [alt, inc, dif] = CEJAS[e], ciclo = 3.1 + (semilla % 5) * 0.43, f = (t + semilla * 1.37) % ciclo, ab = ojos ?? Math.min(1, Math.abs(f - 0.12) / 0.1);
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, LADO, LADO); x.setTransform(2, 0, 0, 2, 256, 256 + 208); x.lineJoin = x.lineCap = 'round';
  x.globalAlpha = 0.34 + rubor * 0.4; for (const s of [-1, 1]) ova(x, s * 70, -58, 17, 10, '#ff8f7f'); x.globalAlpha = 1;
  for (const s of [-1, 1]) { x.save(); x.translate(s * 40, -98);
    if (e === 'esfuerzo') camino(x, `M${s * 20}-17L${-s * 14} 0L${s * 20} 14`, undefined, 10); else if (e === 'risa') camino(x, 'M-21 8C-14-16 14-16 21 8', undefined, 10); else if (e === 'dormido' || ab < 0.15) camino(x, 'M-20 2C-8 13 8 13 20 2', undefined, 8.5);
    else { const b = e === 'sorpresa' ? 1.16 : 1; x.save(); x.translate(mira[0] * 9, mira[1] * 8); x.scale(b, b * ab); if (e === 'picaro' || e === 'serio' || e === 'enojo') { x.beginPath(); const q = e === 'enojo' ? 9 : e === 'picaro' ? (s > 0 ? 7 : 3) : 4; x.moveTo(-40, -22 - s * q); x.lineTo(40, -22 + s * -q * -1); x.lineTo(40, 40); x.lineTo(-40, 40); x.clip(); } ova(x, 0, 0, 19, 30, T); ova(x, 0, 14, 11.5, 10.5, '#4a2aa0'); ova(x, 0, 18, 6.5, 5, '#6d49c8'); ova(x, -4 + mira[0] * 3, -11, 7.5, 9.5, '#fff'); ova(x, 7, 11, 3.2, 3.6, '#fff'); x.restore(); if (parpado) { x.fillStyle = '#f7ebe4'; x.fillRect(-25, -36, 50, 25); camino(x, 'M-23-11H23', undefined, 8); }
      if (o.pest) camino(x, `M${s * 15 + mira[0] * 9} ${-21 + mira[1] * 8}l${s * 13}-8M${s * 19 + mira[0] * 9} ${-10 + mira[1] * 8}l${s * 12}-3`, undefined, 5); }
    const d = s > 0 ? dif : 0; camino(x, `M${-s * 26} ${-40 + inc - alt * 0.8 - d * 0.5}C${-s * 8} ${-52 + inc * 0.2 - alt - d} ${s * 14} ${-54 - alt - d} ${s * 28} ${-43 - inc * 0.6 - alt * 0.8 - d * 0.4}`, undefined, 11, o.ceja ?? T); x.restore(); }
  boca(x, e, habla);
  if (o.lentes) { x.fillStyle = 'rgba(191,234,255,.18)'; x.strokeStyle = o.lentes; x.lineWidth = 7; for (const q of [-80, 6]) { x.beginPath(); x.roundRect(q, -134, 74, 70, 24); x.fill(); x.stroke(); } camino(x, 'M-6-104C-2-108 2-108 6-104M-80-108L-108-114M80-108L108-114', undefined, 7, o.lentes); }
};

import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Cam, Plano, r, rebota, S} from './guion/base';
import {RIZO} from './personajes/Cabeza';
import {cargaFondos} from './tresd/Fondos';
import {Defs3D} from './tresd/Defs';
export const FPS = 30, TOTAL = 18000;
const norma = (x: string) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
export type Corte = Plano & {a: number; b: number; i: number};
type Tiempos = {palabras: {palabra: string; inicio: number; fin: number}[]; boca: number[]};
const Logo: React.FC<{t: number}> = ({t}) => { // el rizo dibuja la interrogación y aparece el logo original
  const k = r(t, 0.05, 0.7), c = r(t, 0.66, 0.86), z = 1080 / 1254 * (1 + 0.05 * (1 - r(t, 0.66, 1.1, 0, 1, rebota)));
  return <g><rect width={1920} height={1080} fill="#20028a" /><g transform={`translate(960 1080) scale(${z}) translate(-627 -1254)`}>
    <defs><mask id="trazo"><path d="M560 190C470 200 470 60 620 52C760 50 770 170 690 215C620 260 590 300 600 350L625 395" fill="none" stroke="#fff" strokeWidth={150} strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 2`} /></mask>
      <linearGradient id="orilla"><stop offset="0" stopColor="#000" /><stop offset=".12" stopColor="#fff" /><stop offset=".88" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id="borde"><rect width={1254} height={1254} fill="url(#orilla)" /></mask></defs>
    <path d={RIZO} fill="#a4f411" mask="url(#trazo)" /><g opacity={c}><Img2 /></g>
  </g></g>;
};
const Img2 = () => <image href={staticFile('logo.png')} width={1254} height={1254} mask="url(#borde)" />;
const CLIP: Record<string, number> = {paso: 0.35, golpe: 0.5, tela: 0.35, zas: 0.3, pop: 0.35, tin: 0.3, crujido: 0.4, pato: 0.35, pitido: 0.25, splash: 0.5, choque: 0.6, mordida: 0.35, lapiz: 0.35, silbido: 0.22, cierre: 0.4, carrera: 0.35, metal: 0.35, pajaros: 0.16, grillos: 0.14, clic: 0.6, boom: 0.75, disparo: 0.5, viento: 0.3, veloz: 0.45, frena: 0.22, alarma: 0.16, ovacion: 0.3, martillo: 0.3, risas: 0.3, timbre: 0.25, descuelga: 0.4, fuf: 0.7, fuego: 0.6, guau: 0.9, achis: 0.7, vapor: 0.35, ronroneo: 0.5, lluvia: 0.3, magia: 0.45, miau: 0.35, alas: 0.4, truenito: 0.5};
/** Une guion visual, tiempos de la voz y sonido en un episodio (FIN: segundo en que entra el logo; dura 2 s más). */
export const crearEpisodio = (partes: Plano[], tiempos: Tiempos, voz: string, musica?: string, FIN = 598) => {
const W = tiempos.palabras.map((w) => ({n: norma(w.palabra), a: w.inicio, b: w.fin}));
/** Cada plano empieza cuando la voz dice su frase clave. */
const PLANOS: Corte[] = (() => {
  let desde = 0;
  const v = partes.map((p) => {
    const c = p.c.split(' ').map(norma).filter(Boolean); let i = desde;
    while (i < W.length && !c.every((x, k) => W[i + k]?.n === x)) i++;
    if (i >= W.length) throw new Error('No encuentro en la narración: ' + p.c);
    desde = i + 1; return {...p, i, a: Math.max(0, Math.round((W[i].a - 0.1) * FPS)), b: 0};
  });
  v[0].a = 0; v.forEach((p, k) => { p.b = k + 1 < v.length ? v[k + 1].a : FIN * FPS; }); return v;
})();
const busca = (c: Corte, sig: number) => (palabra: string, n = 0) => {
  const q = norma(palabra); let k = 0;
  for (let i = c.i; i < sig + 3 && i < W.length; i++) if (W[i].n === q && k++ === n) return W[i].a - c.a / FPS;
  throw new Error(`«${palabra}» no aparece en el plano «${c.c}»`);
};
const Vista: React.FC<{c: Corte; f: number}> = ({c, f}) => {
  const t = (f - c.a) / FPS, d = (c.b - c.a) / FPS, sig = PLANOS[PLANOS.indexOf(c) + 1]?.i ?? W.length;
  const s: S = {t, d, T: f / FPS, p: busca(c, sig), h: tiempos.boca[f] ?? 0}, m: Cam = c.cam ?? [960, 540, 1, 960, 540, 1.06], k = r(t, 0, d), acerca = !c.fijo && d > 6 && t > d * 0.56 ? 1.17 : 1; // los planos largos se parten en dos encuadres
  const x = m[0] + (m[3] - m[0]) * k, y = m[1] + (m[4] - m[1]) * k, z = (m[2] + (m[5] - m[2]) * k) * acerca;
  // La cámara nunca enseña más allá del decorado
  const X = Math.max(-200 + 960 / z, Math.min(2120 - 960 / z, x)), Y = Math.max(-100 + 540 / z, Math.min(1190 - 540 / z, y));
  return <g transform={`translate(960 540) scale(${z}) translate(${-X} ${-Y})`}>{c.f(s)}</g>;
};
/** Solo la pista de sonido: sirve para mezclarla aparte sin dibujar. */
const Sonido: React.FC = () => <>
      <Audio src={staticFile(voz)} />{musica && <Audio src={staticFile(musica)} />}
      {PLANOS.flatMap((p, k) => (p.s ?? []).map(([q, e, g = 1], j) => { const t = typeof q === 'number' ? q : busca(p, PLANOS[k + 1]?.i ?? W.length)(q); return <Sequence key={`${k}-${j}`} from={p.a + Math.max(0, Math.round(t * FPS))} durationInFrames={e === 'lluvia' || e === 'viento' || e === 'ronroneo' ? 180 : 110} layout="none"><Audio src={staticFile(`efectos/${e}.wav`)} volume={Math.min(1, CLIP[e] * g)} /></Sequence>; }))}
      <Sequence from={FIN * FPS} layout="none"><Audio src={staticFile('efectos/logo.wav')} volume={0.5} /></Sequence>
</>;
const Episodio: React.FC = () => {
  const f = useCurrentFrame(), [h] = useState(() => delayRender('letra')), [ok, listo] = useState(false);
  useEffect(() => { const l = new FontFace('Letra', `url(${staticFile('letra.woff2')})`); Promise.all([l.load(), cargaFondos()]).then(() => { document.fonts.add(l); listo(true); }).catch((e) => { throw e; }); }, [h]);
  useEffect(() => { if (ok) continueRender(h); }, [ok, h]);
  const i = f >= FIN * FPS ? -1 : PLANOS.findIndex((p) => f >= p.a && f < p.b), c = PLANOS[i], ant = PLANOS[i - 1], n = c ? f - c.a : 99;
  if (!ok) return null;
  return (
    <AbsoluteFill style={{backgroundColor: '#22007f'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs3D />
        {c?.tr && n < 12 && ant && <Vista c={ant} f={c.a - 1} />}
        {c ? <g clipPath={c.tr === 'circulo' && n < 12 ? 'url(#iris)' : undefined} opacity={c.tr === 'fundido' ? Math.min(1, (n + 1) / 12) : 1}><Vista c={c} f={f} /></g> : <Logo t={f / FPS - FIN} />}
        {c?.tr === 'circulo' && n < 12 && <><clipPath id="iris"><circle cx={960} cy={540} r={r(n, 0, 11, 30, 1130)} /></clipPath><circle cx={960} cy={540} r={r(n, 0, 11, 30, 1130)} fill="none" stroke="#a4f411" strokeWidth={26} /></>}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(27,13,66,.3) 100%)'}} />
      <Sonido />
    </AbsoluteFill>
  );
};
/** Hoja de revisión: dos fotogramas por plano (al 35 % y al 88 %). */
const Revision: React.FC = () => {
  const n = useCurrentFrame(), c = PLANOS[n >> 1], [h] = useState(() => delayRender('letra')), [ok, listo] = useState(false);
  useEffect(() => { const l = new FontFace('Letra', `url(${staticFile('letra.woff2')})`); Promise.all([l.load(), cargaFondos()]).then(() => { document.fonts.add(l); listo(true); }); }, [h]);
  useEffect(() => { if (ok) continueRender(h); }, [ok, h]);
  if (!ok) return null;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs3D /><Vista c={c} f={Math.round(c.a + (c.b - c.a) * (n % 2 ? 0.88 : 0.35))} /></svg><div style={{position: 'absolute', font: '700 60px Arial', background: '#fff'}}>{n >> 1} {c.c}</div></AbsoluteFill>;
};
return {Episodio, Revision, PLANOS, Sonido};
};

import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Tobillera, Persona} from '../personajes/Persona';
import {Defs3D} from '../tresd/Defs';
import {cargaFondos} from '../tresd/Fondos';
import {M, NEGRO} from './comun';
/** Miniatura de YouTube del episodio 2. */
export const Miniatura02: React.FC = () => {
  const [h] = useState(() => delayRender()), [ok, listo] = useState(false);
  useEffect(() => { Promise.all([new FontFace('Letra', `url(${staticFile('letra.woff2')})`).load(), cargaFondos()]).then(([l]) => { document.fonts.add(l); listo(true); }); }, [h]);
  useEffect(() => { if (ok) continueRender(h); }, [ok, h]);
  if (!ok) return null;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080"><Defs3D /><g transform="translate(-250 -120) scale(1.25)"><M.Estadio t={1} a="risa" /></g><rect width={1920} height={1080} fill="#1d1440" opacity={0.28} />
  <M.Grieta x={960} y={1010} s={2.2} /><M.Grieta x={1130} y={1000} s={-2} />
  <Persona q="ysi16" x={1030} y={1030} s={1.22} t={1} pose={{incl: 10, manos: [[-170, -290], [150, -350]], tipo: ['puno', 'puno'], pies: [[-90, 0], [90, 0]]}} cara={{e: 'esfuerzo', sudor: 1, rubor: 1, gira: 0.4}} />
  <Tobillera x={920} y={955} s={1.85} luz={1} /><Tobillera x={1142} y={955} s={1.85} luz={1} />
  <M.Tortuga x={1570} y={1010} s={1.75} t={0.4} />
  <g fontFamily="Letra" strokeLinejoin="round" paintOrder="stroke" stroke={NEGRO}><g transform="rotate(-5 420 300)"><text x={60} y={330} fontSize={300} strokeWidth={44} fill="#fff27a">1.000</text><text x={60} y={570} fontSize={270} strokeWidth={44} fill="#ff4d5a">KILOS</text></g><text x={70} y={760} fontSize={118} strokeWidth={30} fill="#fff">EN CADA PIERNA</text></g>
  <path d="M560 830Q700 960 830 940M830 940l-60-34M830 940l-58 40" fill="none" stroke={NEGRO} strokeWidth={44} strokeLinecap="round" /><path d="M560 830Q700 960 830 940M830 940l-60-34M830 940l-58 40" fill="none" stroke="#a4f411" strokeWidth={22} strokeLinecap="round" /></svg></AbsoluteFill>;
};

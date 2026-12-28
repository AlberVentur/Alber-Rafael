import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {S} from '../guion/base';
import {Persona} from '../personajes/Persona';
import {Defs3D} from '../tresd/Defs';
import {cargaFondos} from '../tresd/Fondos';
import {NEGRO} from '../e02/comun';
import {Brillo, Caja, Ch, CocinaRota, Fuego} from './cosas';
/** Miniatura de YouTube del episodio 4. */
export const Miniatura04: React.FC = () => {
  const [h] = useState(() => delayRender()), [ok, listo] = useState(false);
  useEffect(() => { Promise.all([new FontFace('Letra', `url(${staticFile('letra.woff2')})`).load(), cargaFondos()]).then(([l]) => { document.fonts.add(l); listo(true); }); }, [h]);
  useEffect(() => { if (ok) continueRender(h); }, [ok, h]);
  if (!ok) return null;
  const s = {t: 1, d: 3, T: 1, h: 0, p: () => 0} as unknown as S;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080"><Defs3D /><g transform="translate(-520 -120) scale(1.25)"><CocinaRota t={1} /></g><rect width={1920} height={1080} fill="#1d1440" opacity={0.42} /><Brillo x={1250} y={520} R={900} c="#ff8a2e" o={0.75} />
  {Ch(s, 1290, 1130, 2.15, {d: 1, dir: -1, alas: 1, e: 'feliz', boca: 1, cola: 1, yaw: -34})}
  <Fuego t={1.3} x={990} y={728} largo={1010} ancho={235} k={1} r={190} />
  <Persona q="ysi16" x={1700} y={1150} s={1.12} t={1} pose={{manos: [[-150, -600], [150, -600]], codo: [-1, 1]}} cara={{e: 'sorpresa', gira: -0.4, mira: [-0.7, -0.1], sudor: 1}} />
  <Caja x={250} y={1040} s={0.62}>{Ch(s, 0, 10, 0.72, {pose: 'sienta', yaw: -76, e: 'feliz', cola: 0, sombra: false})}</Caja>
  <g fontFamily="Letra" strokeLinejoin="round" paintOrder="stroke" stroke={NEGRO}><g transform="rotate(-4 420 200)"><text x={46} y={210} fontSize={190} strokeWidth={42} fill="#fff">¿UN PERRO?</text></g><text x={480} y={1010} fontSize={210} strokeWidth={46} fill="#fff27a">¡DRAGÓN!</text></g></svg></AbsoluteFill>;
};

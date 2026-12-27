import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Persona} from '../personajes/Persona';
import {Defs3D} from '../tresd/Defs';
import {Cocina3D, cargaFondos} from '../tresd/Fondos';
import {NEGRO} from '../e02/comun';
import {Almohada, Melon, Tostada, Vaso} from './cosas';
/** Miniatura de YouTube del episodio 3. */
export const Miniatura03: React.FC = () => {
  const [h] = useState(() => delayRender()), [ok, listo] = useState(false);
  useEffect(() => { Promise.all([new FontFace('Letra', `url(${staticFile('letra.woff2')})`).load(), cargaFondos()]).then(([l]) => { document.fonts.add(l); listo(true); }); }, [h]);
  useEffect(() => { if (ok) continueRender(h); }, [ok, h]);
  if (!ok) return null;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080"><Defs3D /><g transform="translate(-300 -160) scale(1.3)"><Cocina3D /></g><rect width={1920} height={1080} fill="#1d1440" opacity={0.36} />
  <Persona q="papa" x={1610} y={1120} s={1.3} t={1} pose={{incl: -6, manos: [[-230, -560], [190, -470]], tipo: ['abierta', 'abierta']}} cara={{e: 'picaro', gira: -0.5, mira: [-0.8, 0]}} />
  <Persona q="ysi16" x={1010} y={1180} s={1.55} t={1} pose={{incl: -4, manos: [[-190, -430], [200, -430]], tipo: ['abierta', 'abierta']}} cara={{e: 'sorpresa', gira: -0.2, mira: [-0.5, -0.4], sudor: 1}} />
  <Melon x={1330} y={230} s={1.35} r={-24} /><Tostada x={820} y={200} s={1.5} r={-22} /><Vaso x={1230} y={650} s={1.4} r={24} /><Almohada x={1690} y={150} s={0.9} r={14} />
  <g fontFamily="Letra" strokeLinejoin="round" paintOrder="stroke" stroke={NEGRO}><g transform="rotate(-5 420 300)"><text x={50} y={330} fontSize={320} strokeWidth={46} fill="#fff27a">10</text><text x={50} y={580} fontSize={270} strokeWidth={46} fill="#fff27a">AÑOS</text></g><text x={50} y={790} fontSize={150} strokeWidth={36} fill="#fff">EN</text><text x={50} y={980} fontSize={190} strokeWidth={42} fill="#ff4d5a">SECRETO</text></g></svg></AbsoluteFill>;
};

import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import * as U from './Lugares';
import * as O from './Objetos';
import {FICHAS, Persona, Quien} from './personajes/Persona';
import {Emo} from './Rostro';
/** Lámina de revisión: reparto, escenarios y objetos. */
export const Ficha: React.FC = () => {
  const f = useCurrentFrame(), qs = Object.keys(FICHAS) as Quien[], es: Emo[] = ['neutro', 'feliz', 'risa', 'triste', 'sorpresa', 'enojo', 'esfuerzo', 'picaro', 'preocupa', 'serio', 'duda'];
  const V = [<U.Cuarto />, <U.Cocina />, <U.Sala />, <U.CasaNoche abierta={0.8} />, <U.Calle d={100} />, <U.Cancha red={1} />, <U.Taller />, <U.Sotano />, <U.Entrada cae={0.6} camion={<O.Camion x={1700} y={960} />} />, <U.Escaleras />, <U.Cuarto noche />];
  return <AbsoluteFill style={{background: '#cfe0ff'}}><svg viewBox="0 0 1920 1080">
    {f === 0 && qs.map((q, i) => <Persona key={q} q={q} x={110 + (i % 11) * 170} y={480 + Math.floor(i / 11) * 540} s={0.5} t={1.5} cara={{e: es[i % 11], habla: i === 13 ? 0.7 : 0}} pose={{mochila: i === 3 ? 'roja' : undefined, anda: i === 2 ? 1 : 0, corre: i === 5 ? 1 : 0, lentes: q === 'bruno', sentado: i === 0}} />)}
    {f === 1 && V.map((v, i) => <svg key={i} x={(i % 4) * 480} y={Math.floor(i / 4) * 360} width={480} height={270} viewBox="0 0 1920 1080">{v}{i === 1 && <U.Mesa />}{i === 2 && <U.Sofa x={960} y={860} />}</svg>)}
    {f === 2 && <g><O.Piedra x={100} y={120} /><O.Placa x={330} y={120} luz={1} /><O.Pato x={560} y={180} /><O.Huevo x={720} y={120} /><O.Huevo x={860} y={120} roto={1} /><O.Taza x={1000} y={120} t={1} /><O.Sandwich x={1140} y={120} /><O.Plato x={1340} y={130} que="tortilla" /><O.Plato x={1640} y={130} que="espagueti" /><O.Plato x={200} y={400} que="panqueque" /><O.Galleta x={400} y={380} /><O.Lapiz x={500} y={380} /><O.Balon x={600} y={380} /><O.Reloj x={740} y={400} t={1} /><O.Dibujo x={980} y={400} que="vaca" /><O.Dibujo x={1340} y={400} que="pollito" /><O.Perro x={1640} y={440} t={0.3} /><O.Balanza x={300} y={1040} n={500} s={0.6} /><O.Libreta x={760} y={820} lineas={['12 de marzo', 'Siguiente nivel']} s={0.8} subraya={1} /><O.Auto x={1180} y={760} s={0.6} /><O.Camion x={1240} y={1040} s={0.6} /><O.Etiqueta x={1640} y={640} l={['Fase diez.', '500 kilos']} s={0.8} /><O.MochilaNegra x={1700} y={1040} s={0.8} /><O.Golpe x={1500} y={900} s={0.6} /></g>}
  </svg></AbsoluteFill>;
};

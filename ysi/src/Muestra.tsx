import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Gota, mezcla, NEGRO, P} from './geometria';
import {CX, escalaEn, Pasillo, pisoEn} from './Pasillo';
import {Bruno, CaraBruno, ChaquetaSuelta, PoseBruno} from './personajes/Bruno';
import {Mochila} from './personajes/Mochila';
import {Sara} from './personajes/Sara';
import {Ysi} from './personajes/Ysi';
import tiempos from './tiempos.json';

/** Tiempos reales de la locución: los cortes y las acciones salen de aquí. */
const w = (p: string) => {
  const x = tiempos.palabras.find((q) => q.palabra.toLowerCase().replace(/[^a-záéíóúñ]/g, '') === p);
  if (!x) throw new Error('Palabra no encontrada: ' + p);
  return x;
};
const CORTE = {manos: w('treinta').inicio, cara: w('intentando').inicio, sara: w('mochila').inicio - 0.06, chaqueta: w('ya').inicio - 0.08};

const io = Easing.inOut(Easing.cubic), sale = Easing.out(Easing.cubic), rebota = Easing.out(Easing.back(1.8));
const r = (t: number, a: number, b: number, x = 0, y = 1, e: (n: number) => number = io) =>
  interpolate(t, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
/** Temblor orgánico y repetible, sin azar. */
const tiembla = (t: number, k = 0) => Math.sin(t * 71 + k) * 0.6 + Math.sin(t * 113 + k * 2.3) * 0.4;
const parpadeo = (t: number, ...cuando: number[]) => Math.min(1, ...cuando.map((c) => Math.min(1, Math.abs(t - c) / 0.075)));

const MOCH_Y = 40;

const posicionTirar = (t: number): {pose: PoseBruno; asa: P; tension: number} => {
  const planta = r(t, 0.12, 0.34, 0, 1, io), agacha = r(t, 0.3, 0.72), agarra = r(t, 0.45, 0.78);
  const tira = r(t, 0.86, 1.15, 0, 1, sale);
  const pulso = tira * (0.5 + 0.5 * Math.sin((t - 1.15) * 4.6));
  const v = tira * tiembla(t), v2 = tira * tiembla(t, 2);
  const tension = tira * (0.8 + 0.2 * pulso);
  const asa: P = [v * 2.4, -312 - tension * 52];
  const hip: P = [r(t, 0, 0.34, 22, 0) + v * 1.5, -386 + agacha * 92 - tira * (14 + pulso * 18)];
  const cuello: P = [hip[0] * 0.6 + v * 2.5, hip[1] - 238 + agacha * 26 - tira * pulso * 5];
  const suelta = (s: number): P => [s * 150, -400 - Math.sin(t * 5) * 6], garra = (s: number): P => [asa[0] + s * 33, asa[1] + MOCH_Y - 2];
  const alzaPie = Math.sin(Math.PI * planta) * 42;
  return {
    tension, asa,
    pose: {
      cadera: hip, cuello, pieI: [-158, 0], pieD: [r(planta, 0, 1, 90, 158), -alzaPie], rotPieD: -alzaPie * 0.35,
      manoI: mezcla(suelta(-1), garra(-1), agarra), manoD: mezcla(suelta(1), garra(1), agarra), manos: agarra > 0.7 ? 'puno' : 'abiertas',
      rotManoI: agarra > 0.7 ? 78 : undefined, rotManoD: agarra > 0.7 ? 102 : undefined,
      cabeza: [cuello[0] + v2 * 2, cuello[1] + 6 + agacha * 8], rotCabeza: r(t, 0.86, 1.2, 0, -5) + v * 1.6 + Math.sin(t * 2.3) * 2 * tira, chaqueta: 1, agarre: agarra,
      cara: {
        ojos: parpadeo(t, 0.5), apretados: tira > 0.4 ? 1 : 0, mirada: [0, 0.8], enojo: r(t, 0.3, 0.9, 0.3, 1), cejas: 0, boca: t < 0.55 ? 'neutra' : 'dientes',
        temblor: v, rubor: r(t, 0.9, 3.4), lentes: [r(t, 1.2, 3.6, 0, 5), r(t, 1.2, 3.8, 0, 11) + v * 1.5], sudor: r(t, 1.7, 2.5),
      },
    },
  };
};

const posicionChaqueta = (t: number): {pose: PoseBruno; vuelo: {en: P; rot: number; sx: number} | null} => {
  const q = w('quitó').inicio, fuera = q + 0.2, soltar = q + 0.5, seca = w('secó').inicio - 0.2;
  const sube = r(t, CORTE.chaqueta, q - 0.28, 0.25, 1, rebota), prep = r(t, q - 0.3, q - 0.05), tiron = r(t, q - 0.05, fuera, 0, 1, sale);
  const lanza = r(t, fuera, soltar, 0, 1, sale), baja = r(t, soltar + 0.08, seca, 0, 1), aSecar = r(t, seca - 0.02, seca + 0.2);
  const fin = w('manos').fin - 0.24, aCadera = r(t, fin, fin + 0.26, 0, 1, rebota);
  const roce = Math.sin((t - seca) * 21) * aSecar * (1 - aCadera), resp = Math.sin(t * 3) * 2;
  const hip: P = [-prep * 6 + tiron * 10 - lanza * 14 + baja * 10, -388 + prep * 16 - tiron * 16 + Math.abs(roce) * 5];
  const cu: P = [hip[0] - prep * 6 + lanza * 26 * (1 - baja), hip[1] - 236 * (0.86 + 0.14 * sube) + prep * 10 + resp];
  let I: P = mezcla([-60, -420], [-36, cu[1] + 86], r(t, CORTE.chaqueta, q - 0.3)), D: P = mezcla([60, -420], [36, cu[1] + 86], r(t, CORTE.chaqueta, q - 0.3));
  I = mezcla(I, [-262, -470], tiron); D = mezcla(D, [262, -470], tiron);
  I = mezcla(I, [-190, -420], lanza);
  D = mezcla(mezcla(D, [150, -800], r(t, fuera, fuera + 0.16, 0, 1, sale)), [268, -640], r(t, fuera + 0.16, soltar, 0, 1, sale));
  if (t < fuera) D = mezcla([mezcla([60, -420], [36, cu[1] + 86], r(t, CORTE.chaqueta, q - 0.3))[0], cu[1] + 86], [262, -470], tiron);
  I = mezcla(I, [-165, -400], baja); D = mezcla(D, [165, -400], baja);
  // Se seca las palmas contra la camiseta, alternando
  I = mezcla(I, [-46, -478 + roce * 46], aSecar); D = mezcla(D, [46, -478 - roce * 46], aSecar);
  I = mezcla(I, [-104, -418 + resp], aCadera); D = mezcla(D, [104, -418 + resp], aCadera);
  const agarrando = t < soltar || aCadera > 0.6;
  const v = r(t, soltar, soltar + 0.42, 0, 1, Easing.linear);
  const mano: P = [D[0] + 90, D[1] - 30];
  const vuelo = t >= fuera && v < 1 ? {en: v > 0 ? ([358 + v * 1150, -670 - Math.sin(v * 2.2) * 190] as P) : mano, rot: v > 0 ? 40 + v * 330 : r(t, fuera, soltar, 120, 40), sx: 0.95} : null;
  const mira: P = t < soltar + 0.1 ? [0, 0.2] : t < seca ? [0.7, -0.1] : t < fin + 0.1 ? [0, 0.9] : [0, 0.1];
  const cara: CaraBruno = {
    ojos: parpadeo(t, CORTE.chaqueta + 0.2, soltar + 0.16, fin + 0.02), apretados: t > q - 0.06 && t < fuera + 0.06 ? 1 : 0, mirada: mira, enojo: t < soltar ? 0.7 : 0.35, cejas: r(t, fin, fin + 0.2, 0, 0.75),
    boca: t < q - 0.3 ? 'o' : t < soltar ? 'dientes' : 'sonrisa', rubor: 0.55, lentes: [4 - 4 * r(t, fin, fin + 0.15), 9 - 9 * r(t, fin, fin + 0.15)], sudor: r(t, seca, seca + 0.5, 1, 0.35),
  };
  return {vuelo, pose: {
    cadera: hip, cuello: cu, pieI: [-112, 0], pieD: [112, 0], manoI: I, manoD: D, manos: agarrando ? 'puno' : 'abiertas',
    rotManoI: aSecar > 0.5 && aCadera < 0.6 ? -28 : aCadera > 0.6 ? 40 : undefined, rotManoD: aSecar > 0.5 && aCadera < 0.6 ? 208 : aCadera > 0.6 ? 140 : undefined,
    cabeza: [cu[0], cu[1] + 4 + prep * 8], rotCabeza: -prep * 6 + tiron * 9 * (1 - baja) + aCadera * -5 + roce * 1.5, cara, chaqueta: t < fuera ? 1 : 0, abre: tiron * 1.5,
  }};
};

type Cam = {x: number; y: number; z: number};
const EnMundo: React.FC<{x: number; z: number; dy?: number; children: React.ReactNode; blur?: number}> = ({x, z, dy = 0, children, blur}) => (
  <g transform={`translate(${CX + x * escalaEn(z)} ${pisoEn(z) + dy}) scale(${escalaEn(z)})`} style={blur ? {filter: `blur(${blur}px)`} : undefined}>{children}</g>
);
const Lineas: React.FC<{en: P; lado: number; f: number; op: number}> = ({en, lado, f, op}) => (
  <g transform={`translate(${en[0] + (f % 4 < 2 ? 0 : 5 * lado)} ${en[1]}) scale(${lado} 1)`} opacity={op} fill="none" stroke={NEGRO} strokeWidth={6} strokeLinecap="round"><path d="M0-44Q20 0 0 44M24-28Q38 0 24 28" /></g>
);

export const Muestra: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig(), t = f / fps;
  const plano = t < CORTE.manos ? 1 : t < CORTE.cara ? 2 : t < CORTE.sara ? 3 : t < CORTE.chaqueta ? 4 : 5;
  const tirando = posicionTirar(t), quita = plano === 5 ? posicionChaqueta(t) : null;
  const pose = quita?.pose ?? tirando.pose;
  const tension = quita ? 0 : tirando.tension, asa: P = quita ? [0, -318] : tirando.asa;
  const sacude = quita ? 0 : tension > 0.5 ? tiembla(t, 5) : 0;

  let cam: Cam = {x: 960, y: 540, z: 1};
  if (plano === 1) cam = {x: 960, y: r(t, 0, 2.4, 540, 585), z: r(t, 0, 2.6, 1.02, 1.2)};
  if (plano === 2) cam = {x: 960 + sacude, y: r(t, CORTE.manos, CORTE.cara, 800, 735) + sacude, z: r(t, CORTE.manos, CORTE.cara, 1.8, 2.45)};
  if (plano === 3) {
    pose.cara = {...pose.cara, gota: r(t, CORTE.cara + 0.25, CORTE.sara - 0.12, 0, 1, Easing.in(Easing.quad))};
    cam = {x: 960 + sacude * 1.5, y: 448 + sacude, z: r(t, CORTE.cara, CORTE.sara, 1.75, 1.92, sale)};
  }
  if (plano === 4) cam = {x: 1420, y: 425, z: r(t, CORTE.sara, CORTE.chaqueta, 2.45, 2.62, sale)};
  if (plano === 5) {
    const a = r(t, w('chaqueta').fin, w('manos').inicio);
    cam = {x: 960 - a * 110, y: 540 + a * 22, z: 1.02 + a * 0.02};
  }

  const cejaT = CORTE.sara + 0.34, ceja = plano === 4 ? r(t, cejaT, cejaT + 0.2, 0, 1, rebota) : plano === 5 ? 0.7 : 0;
  const saraMira: P = plano === 5 && quita?.vuelo ? [0.4, -0.7] : [-0.95, plano === 4 ? 0.25 : 0.1];
  const llega = w('chaqueta').fin + 0.1, ysiZ = r(t, CORTE.chaqueta, llega, 2150, 1400, Easing.linear), anda = r(t, llega - 0.12, llega + 0.1, 1, 0);
  const muerde = w('secó').inicio, fin = w('manos').fin - 0.05;
  const alza = r(t, muerde - 0.35, muerde - 0.08) * (1 - r(t, muerde + 0.14, muerde + 0.4));
  const mast = t > muerde + 0.14 && t < fin ? 0.5 + 0.5 * Math.sin((t - muerde) * 24) : 0;
  const manchas = plano === 1 ? 0 : plano === 5 ? 1.2 : 3.2;

  return (
    <AbsoluteFill style={{backgroundColor: '#bfe0fa'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <g style={manchas ? {filter: `blur(${manchas}px)`} : undefined}><Pasillo /></g>
          {plano === 5 && <EnMundo x={r(t, CORTE.chaqueta, llega, -860, -610)} z={ysiZ}>
            <Ysi paso={(t - CORTE.chaqueta) * 1.9} anda={anda} alza={alza} ladeo={Math.sin(t * 11) * 2 * anda + r(t, fin, fin + 0.2, 0, 7, rebota)} rebote={mast * 3}
              cara={{ojos: parpadeo(t, 7.1, fin), mirada: t < fin ? [0.7, 0.15] : [0.1, 0], boca: t > muerde - 0.2 && t < muerde + 0.12 ? 'muerde' : t < muerde ? 'media' : t < fin + 0.05 ? 'mastica' : 'logo', mastica: mast, rizo: Math.sin(t * 11 - 1) * 5 * anda + r(t, fin, fin + 0.16, 0, 1) * Math.sin((t - fin) * 22) * 9 * Math.exp(-(t - fin) * 4), ceja: r(t, fin, fin + 0.2, 0.3, 1.2, rebota)}} />
          </EnMundo>}
          {(plano === 1 || plano >= 4) && <EnMundo x={620} z={1500}>
            <Sara ceja={ceja} ojos={parpadeo(t, 1.5, CORTE.sara + 0.22, 7.9)} mirada={saraMira} ladeo={r(t, cejaT, cejaT + 0.25, 0, -5)} resp={Math.sin(t * 3.2)} mechon={Math.sin(t * 2) * 4} boca={ceja} />
          </EnMundo>}
          <EnMundo x={0} z={1000} blur={plano === 4 ? 5 : undefined}>
            <Bruno p={pose}><g transform={`translate(0 ${MOCH_Y})`}><Mochila asa={asa} tension={tension} vibra={sacude * tension} /></g></Bruno>
            {!quita && tension > 0.6 && <><Lineas en={[-262, -430]} lado={-1} f={f} op={plano === 4 ? 0 : 0.9} /><Lineas en={[262, -430]} lado={1} f={f + 2} op={plano === 4 ? 0 : 0.9} /></>}
            {plano === 1 && tension > 0.6 && [0, 1, 2].map((i) => { const k = ((t * 1.5 + i / 3) % 1), s = i % 2 ? 1 : -1; return <Gota key={i} en={[s * (110 + k * 90), -660 - Math.sin(k * 2.6) * 70 + i * 14]} rot={s * (50 + k * 60)} r={10} op={1 - k * k} />; })}
            {quita?.vuelo && <ChaquetaSuelta {...quita.vuelo} />}
            {quita && t > w('secó').inicio - 0.1 && t < w('manos').fin - 0.2 && [0, 1, 2, 3].map((i) => { const k = ((t * 2.6 + i / 4) % 1), s = i % 2 ? 1 : -1; return <Gota key={i} en={[s * (70 + k * 110), -480 + k * k * 130 - 20 * i]} rot={s * 70} r={7} op={1 - k} />; })}
          </EnMundo>
        </g>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 62%, rgba(14,18,60,.26) 100%)'}} />
      <Audio src={staticFile('voz.wav')} /><Audio src={staticFile('efectos.wav')} />
    </AbsoluteFill>
  );
};

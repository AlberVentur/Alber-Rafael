// «¿Qué prefieres?» (videos 1-3, prop v = A/B/C), vertical 1080x1920, 30 s; ronda final contra «Suscribirte». Pantalla dividida naranja/rojo con cuenta 3-2-1 y
// porcentajes. Las imágenes son fotos 3D propias (public/cartas, motor de la skill). Voz añadida con ffmpeg.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, delayRender, continueRender, getInputProps } from "remotion";
import { VOZ_A } from "./voz_A";
import { VOZ_B } from "./voz_B";
import { VOZ_C } from "./voz_C";
import { VOZ_D } from "./voz_D";
import { VOZ_E } from "./voz_E";
import { VOZ_F } from "./voz_F";
import { VOZ_G } from "./voz_G";
import { VOZ_H } from "./voz_H";
import { VOZ_I } from "./voz_I";
import { VOZ_J } from "./voz_J";
import { VOZ_K } from "./voz_K";
import { VOZ_L } from "./voz_L";
import { VOZ_M } from "./voz_M";
import { VOZ_N } from "./voz_N";
import { VOZ_O } from "./voz_O";
import { VOZ_P } from "./voz_P";
import { VOZ_Q } from "./voz_Q";
import { VOZ_R } from "./voz_R";
import { VOZ_S } from "./voz_S";
import { VOZ_T } from "./voz_T";
import { VOZ_U } from "./voz_U";
import { VOZ_V } from "./voz_V";
import { VOZ_W } from "./voz_W";
import { VOZ_X } from "./voz_X";
import { VOZ_Y } from "./voz_Y";
import { VOZ_Z } from "./voz_Z";
import { VOZ_AA } from "./voz_AA";
import { VOZ_AB } from "./voz_AB";
import { VOZ_AC } from "./voz_AC";
import { VOZ_AD } from "./voz_AD";
import { VOZ_AE } from "./voz_AE";
import { VOZ_AF } from "./voz_AF";
import { VOZ_AG } from "./voz_AG";
import { VOZ_AH } from "./voz_AH";
import { VOZ_AI } from "./voz_AI";

export const TOTAL2 = 900;
const VIDEOS = {
  A: { voz: VOZ_A, rondas: [
    { a: "invisible", ta: "SER INVISIBLE", b: "volar", tb: "PODER VOLAR", pct: [41, 59] },
    { a: "respirar", ta: "RESPIRAR BAJO EL AGUA", b: "teletransporte", tb: "TELETRANSPORTARTE", pct: [63, 37] },
    { a: "brocoli", ta: "BAÑARTE EN GELATINA DE BRÓCOLI", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  B: { voz: VOZ_B, rondas: [
    { a: "pizzavida", ta: "COMER PIZZA TODA LA VIDA", b: "helado", tb: "COMER HELADO TODA LA VIDA", pct: [52, 48] },
    { a: "playa", ta: "VIVIR EN LA PLAYA", b: "montana", tb: "VIVIR EN LA MONTAÑA", pct: [61, 39] },
    { a: "cactus", ta: "DORMIR EN UNA CAMA DE CACTUS", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  C: { voz: VOZ_C, rondas: [
    { a: "espacio", ta: "VIAJAR AL ESPACIO", b: "fondomar", tb: "VIAJAR AL FONDO DEL MAR", pct: [58, 42] },
    { a: "unicornio", ta: "TENER UN UNICORNIO", b: "dinosaurio", tb: "TENER UN DINOSAURIO", pct: [44, 56] },
    { a: "calcetines", ta: "USAR CALCETINES MOJADOS TODO UN AÑO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  D: { voz: VOZ_D, rondas: [
    { a: "videojuego", ta: "VIVIR DENTRO DE UN VIDEOJUEGO", b: "bateria", tb: "UN TELÉFONO QUE NUNCA SE DESCARGA", pct: [64, 36] },
    { a: "perrohabla", ta: "TENER UN PERRO QUE HABLA", b: "gatovuela", tb: "TENER UN GATO QUE VUELA", pct: [47, 53] },
    { a: "jabon", ta: "COMER UN SÁNDWICH DE JABÓN", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  E: { voz: VOZ_E, rondas: [
    { a: "gigante", ta: "SER UN GIGANTE", b: "hormiga", tb: "SER DEL TAMAÑO DE UNA HORMIGA", pct: [66, 34] },
    { a: "castillo", ta: "VIVIR EN UN CASTILLO", b: "nave", tb: "VIVIR EN UNA NAVE ESPACIAL", pct: [42, 58] },
    { a: "gusanos", ta: "COMER GUSANOS EN EL DESAYUNO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  F: { voz: VOZ_F, rondas: [
    { a: "futbol", ta: "SER FUTBOLISTA FAMOSO", b: "cantante", tb: "SER CANTANTE FAMOSO", pct: [55, 45] },
    { a: "sintareas", ta: "NO TENER TAREAS NUNCA MÁS", b: "vacaciones", tb: "VACACIONES EL DOBLE DE LARGAS", pct: [49, 51] },
    { a: "pescado", ta: "OLER A PESCADO TODA UNA SEMANA", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  G: { voz: VOZ_G, rondas: [
    { a: "pinguino", ta: "UN PINGÜINO DE MASCOTA", b: "mono", tb: "UN MONO DE MASCOTA", pct: [62, 38] },
    { a: "dulces", ta: "COMER SOLO DULCES", b: "hamburguesas", tb: "COMER SOLO HAMBURGUESAS", pct: [46, 54] },
    { a: "aguahelada", ta: "BAÑARTE CON AGUA HELADA TODO UN AÑO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  H: { voz: VOZ_H, rondas: [
    { a: "varita", ta: "TENER UNA VARITA MÁGICA", b: "alfombra", tb: "TENER UNA ALFOMBRA VOLADORA", pct: [57, 43] },
    { a: "casaarbol", ta: "VIVIR EN UNA CASA EN EL ÁRBOL", b: "casaagua", tb: "VIVIR EN UNA CASA BAJO EL AGUA", pct: [48, 52] },
    { a: "cebolla", ta: "COMER UN HELADO DE CEBOLLA", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  I: { voz: VOZ_I, rondas: [
    { a: "dia", ta: "QUE SIEMPRE SEA DE DÍA", b: "noche", tb: "QUE SIEMPRE SEA DE NOCHE", pct: [61, 39] },
    { a: "tobogan", ta: "UN TOBOGÁN GIGANTE EN CASA", b: "piscinacuarto", tb: "UNA PISCINA EN TU CUARTO", pct: [53, 47] },
    { a: "espaguetis", ta: "DORMIR EN UNA BAÑERA DE ESPAGUETIS FRÍOS", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  J: { voz: VOZ_J, rondas: [
    { a: "cochevolador", ta: "TENER UN COCHE VOLADOR", b: "barcopirata", tb: "TENER UN BARCO PIRATA", pct: [68, 32] },
    { a: "pasado", ta: "VIAJAR AL PASADO", b: "futuro", tb: "VIAJAR AL FUTURO", pct: [41, 59] },
    { a: "mostaza", ta: "LAVARTE LOS DIENTES CON MOSTAZA", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  K: { voz: VOZ_K, rondas: [
    { a: "rapido", ta: "SER EL MÁS RÁPIDO DEL MUNDO", b: "fuerte", tb: "SER EL MÁS FUERTE DEL MUNDO", pct: [54, 46] },
    { a: "parque", ta: "UN PARQUE DE DIVERSIONES EN CASA", b: "zoo", tb: "UN ZOOLÓGICO EN CASA", pct: [63, 37] },
    { a: "lodo", ta: "COMER UN PASTEL DE LODO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  L: { voz: VOZ_L, rondas: [
    { a: "isla", ta: "VIVIR EN UNA ISLA DESIERTA", b: "ciudadgigante", tb: "VIVIR EN UNA CIUDAD GIGANTE", pct: [45, 55] },
    { a: "tiburon", ta: "MONTAR UN TIBURÓN", b: "aguila", tb: "MONTAR UN ÁGUILA GIGANTE", pct: [36, 64] },
    { a: "arena", ta: "COMER UN SÁNDWICH DE ARENA", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  M: { voz: VOZ_M, rondas: [
    { a: "laser", ta: "TENER LÁSER EN LOS OJOS", b: "congelar", tb: "PODER CONGELAR TODO", pct: [52, 48] },
    { a: "helicoptero", ta: "TENER UN HELICÓPTERO", b: "montanarusa", tb: "UNA MONTAÑA RUSA EN CASA", pct: [43, 57] },
    { a: "tomate", ta: "DUCHARTE CON JUGO DE TOMATE", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] } ] },
  N: { voz: VOZ_N, rondas: [
    { a: "chocolate", ta: "QUE TODO SEPA A CHOCOLATE", b: "pizzatodo", tb: "QUE TODO SEPA A PIZZA", pct: [57, 43] },
    { a: "chefrobot", ta: "TENER UN CHEF ROBOT", b: "nevera", tb: "UNA NEVERA QUE NUNCA SE VACÍA", pct: [38, 62] },
    { a: "lecheagria", ta: "BEBER LECHE AGRIA TODA UNA SEMANA", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  O: { voz: VOZ_O, rondas: [
    { a: "peces", ta: "HABLAR CON LOS PECES", b: "pajaros", tb: "HABLAR CON LOS PÁJAROS", pct: [41, 59] },
    { a: "tortugagigante", ta: "TENER UNA TORTUGA GIGANTE", b: "conejogigante", tb: "UN CONEJO GIGANTE", pct: [46, 54] },
    { a: "zorrillo", ta: "DORMIR CON UN ZORRILLO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  P: { voz: VOZ_P, rondas: [
    { a: "maestro", ta: "SER EL MAESTRO POR UN DÍA", b: "director", tb: "SER EL DIRECTOR POR UN DÍA", pct: [44, 56] },
    { a: "recreo", ta: "RECREO DE 3 HORAS", b: "salirtemprano", tb: "SALIR DE CLASE A LAS 10", pct: [52, 48] },
    { a: "tareasfinde", ta: "TAREAS TODOS LOS FINES DE SEMANA", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  Q: { voz: VOZ_Q, rondas: [
    { a: "hada", ta: "TENER UN HADA", b: "genio", tb: "TENER UN GENIO DE LA LÁMPARA", pct: [27, 73] },
    { a: "nubes", ta: "VIVIR EN LAS NUBES", b: "volcan", tb: "VIVIR EN UN VOLCÁN", pct: [84, 16] },
    { a: "sapo", ta: "BESAR UN SAPO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  R: { voz: VOZ_R, rondas: [
    { a: "mundial", ta: "JUGAR UN MUNDIAL DE FÚTBOL", b: "olimpiadas", tb: "GANAR UNAS OLIMPIADAS", pct: [63, 37] },
    { a: "patinescohete", ta: "PATINES CON COHETE", b: "resortes", tb: "ZAPATILLAS CON RESORTES", pct: [55, 45] },
    { a: "legos", ta: "CAMINAR DESCALZO SOBRE LEGOS", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  S: { voz: VOZ_S, rondas: [
    { a: "marte", ta: "VIVIR EN MARTE", b: "luna", tb: "VIVIR EN LA LUNA", pct: [47, 53] },
    { a: "alien", ta: "UN AMIGO EXTRATERRESTRE", b: "perrorobot", tb: "UN PERRO ROBOT", pct: [58, 42] },
    { a: "cucarachas", ta: "COMER SOPA DE CUCARACHAS", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  T: { voz: VOZ_T, rondas: [
    { a: "navidad", ta: "NAVIDAD TODOS LOS DÍAS", b: "cumpleanos", tb: "TU CUMPLEAÑOS TODOS LOS DÍAS", pct: [61, 39] },
    { a: "muneconieve", ta: "UN MUÑECO DE NIEVE GIGANTE", b: "bolasnieve", tb: "UNA GUERRA DE BOLAS DE NIEVE", pct: [36, 64] },
    { a: "carbon", ta: "RECIBIR CARBÓN DE REGALO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  U: { voz: VOZ_U, rondas: [
    { a: "alas", ta: "TENER ALAS", b: "sirena", tb: "TENER COLA DE SIRENA", pct: [71, 29] },
    { a: "plantas", ta: "HABLAR CON LAS PLANTAS", b: "clima", tb: "CONTROLAR EL CLIMA", pct: [24, 76] },
    { a: "pastelsardinas", ta: "COMER PASTEL DE SARDINAS", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  V: { voz: VOZ_V, rondas: [
    { a: "juguetes", ta: "UN CUARTO LLENO DE JUGUETES", b: "cuartodulces", tb: "UN CUARTO LLENO DE DULCES", pct: [48, 52] },
    { a: "camaelastica", ta: "UNA CAMA ELÁSTICA EN CASA", b: "cine", tb: "UN CINE EN CASA", pct: [42, 58] },
    { a: "arana", ta: "COMPARTIR CUARTO CON UNA ARAÑA GIGANTE", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  W: { voz: VOZ_W, rondas: [
    { a: "campamento", ta: "IR DE CAMPAMENTO", b: "hotel", tb: "IR A UN HOTEL DE LUJO", pct: [39, 61] },
    { a: "globo", ta: "VIAJAR EN GLOBO", b: "submarino", tb: "VIAJAR EN SUBMARINO", pct: [54, 46] },
    { a: "vacatareas", ta: "VACACIONES HACIENDO TAREAS", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  X: { voz: VOZ_X, rondas: [
    { a: "elefante", ta: "MONTAR UN ELEFANTE", b: "jirafa", tb: "MONTAR UNA JIRAFA", pct: [56, 44] },
    { a: "pulpo", ta: "UN PULPO DE MASCOTA", b: "loro", tb: "UN LORO QUE HABLA", pct: [33, 67] },
    { a: "serpiente", ta: "DORMIR CON UNA SERPIENTE", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  Y: { voz: VOZ_Y, rondas: [
    { a: "dron", ta: "TENER UN DRON", b: "gafasvr", tb: "GAFAS DE REALIDAD VIRTUAL", pct: [46, 54] },
    { a: "patinetavoladora", ta: "UNA PATINETA VOLADORA", b: "mochilacohete", tb: "UNA MOCHILA COHETE", pct: [52, 48] },
    { a: "sininternet", ta: "UN AÑO SIN INTERNET", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  Z: { voz: VOZ_Z, rondas: [
    { a: "vampiro", ta: "SER UN VAMPIRO", b: "lobo", tb: "SER UN HOMBRE LOBO", pct: [44, 56] },
    { a: "casaembrujada", ta: "DORMIR EN UNA CASA EMBRUJADA", b: "barcofantasma", tb: "DORMIR EN UN BARCO FANTASMA", pct: [62, 38] },
    { a: "babas", ta: "BAÑARTE EN UNA BAÑERA DE BABAS", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AA: { voz: VOZ_AA, rondas: [
    { a: "pirata", ta: "SER UN PIRATA", b: "crucero", tb: "SER CAPITÁN DE UN CRUCERO", pct: [68, 32] },
    { a: "tesoro", ta: "ENCONTRAR UN TESORO", b: "islasecreta", tb: "ENCONTRAR UNA ISLA SECRETA", pct: [57, 43] },
    { a: "algas", ta: "COMER ALGAS CON KÉTCHUP", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AB: { voz: VOZ_AB, rondas: [
    { a: "tocarbateria", ta: "TOCAR LA BATERÍA", b: "guitarra", tb: "TOCAR LA GUITARRA", pct: [53, 47] },
    { a: "estadio", ta: "CANTAR EN UN ESTADIO LLENO", b: "baile", tb: "BAILAR EN LA TELE", pct: [41, 59] },
    { a: "mismacancion", ta: "LA MISMA CANCIÓN PARA SIEMPRE", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AC: { voz: VOZ_AC, rondas: [
    { a: "restaurante", ta: "TU PROPIO RESTAURANTE", b: "heladeria", tb: "TU PROPIA HELADERÍA", pct: [35, 65] },
    { a: "palillos", ta: "COMER SIEMPRE CON PALILLOS", b: "manos", tb: "COMER SIEMPRE CON LAS MANOS", pct: [58, 42] },
    { a: "calcetinfrito", ta: "COMER UN CALCETÍN FRITO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AD: { voz: VOZ_AD, rondas: [
    { a: "vaca", ta: "TENER UNA VACA", b: "caballo", tb: "TENER UN CABALLO", pct: [29, 71] },
    { a: "sandias", ta: "COSECHAR SANDÍAS GIGANTES", b: "huevosoro", tb: "GALLINA DE HUEVOS DE ORO", pct: [22, 78] },
    { a: "cerdos", ta: "LIMPIAR EL CORRAL DE LOS CERDOS", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AE: { voz: VOZ_AE, rondas: [
    { a: "bombero", ta: "SER BOMBERO", b: "doctor", tb: "SER DOCTOR", pct: [55, 45] },
    { a: "chef", ta: "SER CHEF", b: "piloto", tb: "SER PILOTO DE AVIÓN", pct: [37, 63] },
    { a: "banos", ta: "LIMPIAR BAÑOS TODO EL DÍA", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AF: { voz: VOZ_AF, rondas: [
    { a: "verano", ta: "SIEMPRE VERANO", b: "invierno", tb: "SIEMPRE INVIERNO", pct: [74, 26] },
    { a: "delfines", ta: "NADAR CON DELFINES", b: "surf", tb: "SURFEAR OLAS GIGANTES", pct: [61, 39] },
    { a: "mayonesa", ta: "MAYONESA COMO PROTECTOR SOLAR", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AG: { voz: VOZ_AG, rondas: [
    { a: "trexbebe", ta: "UN T-REX BEBÉ", b: "pterodactilo", tb: "UN PTERODÁCTILO DE MASCOTA", pct: [64, 36] },
    { a: "epocadinos", ta: "VIVIR CON LOS DINOSAURIOS", b: "fosiles", tb: "ENCONTRAR FÓSILES GIGANTES", pct: [47, 53] },
    { a: "huevopodrido", ta: "COMER UN HUEVO DE DINO PODRIDO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AH: { voz: VOZ_AH, rondas: [
    { a: "esquiar", ta: "ESQUIAR EN LA MONTAÑA", b: "patinar", tb: "PATINAR SOBRE HIELO", pct: [58, 42] },
    { a: "trineo", ta: "UN TRINEO CON PERROS", b: "motonieve", tb: "UNA MOTO DE NIEVE", pct: [45, 55] },
    { a: "poste", ta: "LAMER UN POSTE CONGELADO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
  AI: { voz: VOZ_AI, rondas: [
    { a: "mariposa", ta: "UNA MARIPOSA GIGANTE", b: "mariquita", tb: "UNA MARIQUITA GIGANTE", pct: [51, 49] },
    { a: "abeja", ta: "VOLAR COMO UNA ABEJA", b: "saltamontes", tb: "SALTAR COMO UN SALTAMONTES", pct: [69, 31] },
    { a: "hormiguero", ta: "DORMIR EN UN HORMIGUERO", b: "suscribirte", tb: "SUSCRIBIRTE AL CANAL", pct: [1, 99] }] },
};
const sel = () => VIDEOS[((getInputProps() as { v?: "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M" | "N" | "O" | "P" | "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z" | "AA" | "AB" | "AC" | "AD" | "AE" | "AF" | "AG" | "AH" | "AI" }).v ?? "A")];

const FONT = "Luckiest Guy, Arial Black, sans-serif";
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const back = (x: number) => { const u = clamp01(x), c = 1.6; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
const tiempos = (r: number) => {
  const VOZ = sel().voz;
  const pa = VOZ[1 + 3 * r], pb = VOZ[2 + 3 * r], pc = VOZ[3 + 3 * r];
  return { inA: pa.inicio - 0.15, inB: pb.inicio - 0.15, nums: pc.palabras.map((w) => pc.inicio + w.t0), res: pc.inicio + pc.palabras[pc.palabras.length - 1].t1 + 0.05, fin: r < 2 ? VOZ[1 + 3 * (r + 1)].inicio - 0.35 : 99 };
};
const useFonts = () => {
  const [h] = useState(() => delayRender("fuentes"));
  useEffect(() => {
    const fs = [new FontFace("Luckiest Guy", `url(${staticFile("fonts/luckiest.woff2")})`)];
    Promise.all(fs.map((f) => f.load().then((l) => (document.fonts as unknown as { add: (x: FontFace) => void }).add(l)))).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
};
const W = 900, H = Math.round(900 / 1.536);
const Card: React.FC<{ src: string; t: number; t0: number; dim: number }> = ({ src, t, t0, dim }) => {
  const k = 1.04 + 0.06 * clamp01((t - t0) / 6);
  return (
    <div style={{ width: W, height: H, borderRadius: 30, overflow: "hidden", border: "9px solid #ffffff", boxShadow: "0 14px 0 rgba(0,0,0,0.28), 0 0 0 4px rgba(0,0,0,0.15)", position: "relative", background: "#000" }}>
      <Img src={staticFile(`cartas/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k})` }} />
      <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.45 * dim})` }} />
    </div>
  );
};
const Label: React.FC<{ txt: string; top: number; op: number }> = ({ txt, top, op }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: "center", opacity: op, fontFamily: FONT, fontSize: txt.length > 28 ? 52 : 62, color: "#ffffff", letterSpacing: 1, lineHeight: 1.05, WebkitTextStroke: "10px #1a0f1c", paintOrder: "stroke fill", textShadow: "0 7px 0 #1a0f1c" }}>{txt}</div>
);
const Rays: React.FC<{ t: number; col: string; cy: number }> = ({ t, col, cy }) => (
  <svg width={1080} height={960} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform={`translate(540,${cy}) rotate(${t * 8})`} opacity={0.18}>
      {Array.from({ length: 18 }, (_, i) => <path key={i} d="M0,0 L1600,-140 L1600,140 Z" fill={col} transform={`rotate(${i * 20})`} />)}
    </g>
  </svg>
);
const Pct: React.FC<{ v: number; win: boolean; top: number; p: number }> = ({ v, win, top, p }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", transform: `scale(${0.5 + 0.5 * back(p)})`, fontFamily: FONT, fontSize: 150, color: win ? "#4cff3a" : "#ff2a2a", WebkitTextStroke: "14px #ffffff", paintOrder: "stroke fill", textShadow: "0 10px 0 #1a0f1c" }}>{Math.round(v * smooth(p * 1.4))}%</div>
);

export const Prefieres2Short: React.FC = () => {
  useFonts();
  const f = useCurrentFrame(), t = f / 30;
  const RONDAS = sel().rondas;
  const r = t < tiempos(1).inA - 0.3 ? 0 : t < tiempos(2).inA - 0.3 ? 1 : 2, R = RONDAS[r], T = tiempos(r);
  const inA = back((t - T.inA) / 0.45), inB = back((t - T.inB) / 0.45), out = smooth((t - T.fin) / 0.3);
  const res = clamp01((t - T.res) / 0.5);
  let num = 0, ring = 0; for (let i = 0; i < 3; i++) if (t >= T.nums[i]) { num = 3 - i; ring = clamp01((t - T.nums[i]) / 0.55); }
  if (t >= T.res) num = 0;
  const numPop = num > 0 ? back((t - T.nums[3 - num]) / 0.2) : 0;
  const title = smooth(t / 0.25) * (1 - smooth((t - 1.25) / 0.2));
  const [pa, pb] = R.pct, winA = pa > pb;
  const topA = 115 - (1 - inA) * 900 - out * 900, topB = 1145 + (1 - inB) * 900 + out * 900;
  const sig = smooth((t - (T.res + 0.5)) / 0.3), sPulse = 1 + 0.06 * Math.sin(t * 9);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #ffc64a, #f09a14 70%)" }}>
      <Rays t={t} col="#ffffff" cy={420} />
      <AbsoluteFill style={{ top: 960, background: "radial-gradient(circle at 50% 30%, #f0303a, #b8060f 75%)", overflow: "hidden" }}><Rays t={-t} col="#ffffff" cy={460} /></AbsoluteFill>
      {/* opción A */}
      <div style={{ position: "absolute", left: 90, top: topA }}><Card src={R.a} t={t} t0={T.inA} dim={res > 0 && !winA ? smooth(res * 2) : 0} /></div>
      <Label txt={R.ta} top={topA + H + 14} op={inA > 0 ? 1 : 0} />
      {/* opción B */}
      <Label txt={R.tb} top={topB - (R.tb.length > 28 ? 130 : 84)} op={inB > 0 ? 1 : 0} />
      <div style={{ position: "absolute", left: 90, top: topB }}><Card src={R.b} t={t} t0={T.inB} dim={res > 0 && winA ? smooth(res * 2) : 0} /></div>
      {/* línea central y círculo */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 950, height: 20, background: "#140a16", boxShadow: "0 0 0 4px rgba(255,255,255,0.25)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={540} cy={960} r={84} fill="#140a16" stroke="#ffffff" strokeWidth={6} />
        {num > 0 && <circle cx={540} cy={960} r={66} fill="none" stroke="#ffe14a" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 66 * (1 - ring)} 999`} transform="rotate(-90 540 960)" />}
        {num > 0 && <text x={540} y={990} textAnchor="middle" fontFamily={FONT} fontSize={88} fill="#ffffff" transform={`translate(540 960) scale(${numPop}) translate(-540 -960)`}>{num}</text>}
        {num === 0 && res === 0 && <text x={540} y={984} textAnchor="middle" fontFamily={FONT} fontSize={54} fill="#ffffff">VS</text>}
        {res > 0 && <text x={540} y={984} textAnchor="middle" fontFamily={FONT} fontSize={54} fill="#ffe14a">✓</text>}
      </svg>
      {title > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", transform: `scale(${0.6 + 0.4 * back(title)})`, opacity: title }}>
          <span style={{ display: "inline-block", padding: "26px 60px 14px", borderRadius: 90, background: "#140a16", border: "8px solid #ffffff", fontFamily: FONT, fontSize: 104, color: "#ffe14a" }}>¿QUÉ PREFIERES?</span>
        </div>
      )}
      {r === 2 && t > T.inA && t < T.res && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", opacity: smooth((t - T.inA) / 0.3) }}>
          <span style={{ display: "inline-block", padding: "12px 40px 4px", borderRadius: 50, background: "#140a16", fontFamily: FONT, fontSize: 48, color: "#ffe14a" }}>RONDA FINAL</span>
        </div>
      )}
      {r < 2 && t > T.inA && t < T.res && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", opacity: smooth((t - T.inA) / 0.3) * (1 - out) }}>
          <span style={{ display: "inline-block", padding: "12px 40px 4px", borderRadius: 50, background: "#140a16", fontFamily: FONT, fontSize: 44, color: "#ffffff" }}>RONDA {r + 1}</span>
        </div>
      )}
      {res > 0 && <Pct v={pa} win={winA} top={topA + H - 130} p={res} />}
      {res > 0 && <Pct v={pb} win={!winA} top={topB + 10} p={res} />}
      {r === 2 && t > T.res + 0.5 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1745, textAlign: "center", opacity: sig, transform: `scale(${(0.7 + 0.3 * sig) * sPulse})` }}>
          <span style={{ display: "inline-block", padding: "22px 70px 10px", borderRadius: 90, background: "#ffffff", border: "9px solid #140a16", fontFamily: FONT, fontSize: 84, color: "#e8202a", boxShadow: "0 10px 0 #140a16" }}>¡SUSCRÍBETE!</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

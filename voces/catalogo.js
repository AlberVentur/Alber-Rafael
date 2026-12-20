// Catálogo de voces (modelos Piper de código abierto, alojados en huggingface.co/rhasspy/piper-voices).
// genero: "mujer" | "hombre" | "por confirmar" (medido por tono; escúchala y corrígelo aquí).
// Solo se incluyen voces cuya licencia permite usarlas en videos comerciales. calidad: alta > media > baja (más calidad = más pesada y más lenta).
// hablante: número de voz dentro del modelo (algunos modelos traen voz de hombre y de mujer).
const HF = "https://huggingface.co/rhasspy/piper-voices/resolve/main/";
const v = (id, nombre, genero, idioma, pais, calidad, mb, extra = {}) => {
  const [loc, voz, q] = id.split("-"), lang = loc.split("_")[0];
  return {
    id: id + (extra.hablante != null ? "#" + extra.hablante : ""), nombre, genero, idioma, pais, calidad, mb,
    archivo: `${HF}${lang}/${loc}/${voz}/${q}/${id}.onnx`,
    licencia: `${HF}${lang}/${loc}/${voz}/${q}/MODEL_CARD`,
    hablante: extra.hablante ?? 0, nota: extra.nota || "",
    ejemplo: extra.ejemplo || ""
  };
};

const ES = "Hola, esta es mi voz. Puedo narrar tus videos, cuentos y anuncios de forma clara y natural.";
const EN = "Hello, this is my voice. I can narrate your videos, stories and ads in a clear and natural way.";
const PT = "Olá, esta é a minha voz. Posso narrar os seus vídeos, histórias e anúncios de forma clara e natural.";
const FR = "Bonjour, voici ma voix. Je peux raconter vos vidéos, vos histoires et vos publicités de façon claire et naturelle.";
const IT = "Ciao, questa è la mia voce. Posso narrare i tuoi video, racconti e pubblicità in modo chiaro e naturale.";
const DE = "Hallo, das ist meine Stimme. Ich kann deine Videos, Geschichten und Werbungen klar und natürlich sprechen.";

export const VOCES = [
  // ---------- Español ----------
  v("es_MX-claude-high", "Claude", "por confirmar", "Español", "México", "alta", 63, { ejemplo: ES, nota: "Latina, tono medio" }),
  v("es_ES-sharvard-medium", "Sara", "mujer", "Español", "España", "media", 77, { hablante: 1, ejemplo: ES }),
  v("es_ES-sharvard-medium", "Sergio", "hombre", "Español", "España", "media", 77, { hablante: 0, ejemplo: ES }),
  v("es_ES-davefx-medium", "David", "hombre", "Español", "España", "media", 63, { ejemplo: ES, nota: "Grave, ideal para narrar" }),
  v("es_MX-ald-medium", "Aldo", "hombre", "Español", "México", "media", 63, { ejemplo: ES, nota: "Latino" }),
  v("es_ES-carlfm-x_low", "Carlos", "hombre", "Español", "España", "baja", 28, { ejemplo: ES, nota: "Ligera y rápida" }),
  // ---------- Inglés ----------
  v("en_US-ljspeech-high", "Linda", "mujer", "Inglés", "Estados Unidos", "alta", 114, { ejemplo: EN, nota: "Estilo audiolibro" }),
  v("en_US-kristin-medium", "Kristin", "mujer", "Inglés", "Estados Unidos", "media", 63, { ejemplo: EN }),
  v("en_GB-cori-high", "Cori", "mujer", "Inglés", "Reino Unido", "alta", 114, { ejemplo: EN }),
  v("en_GB-alba-medium", "Alba", "mujer", "Inglés", "Escocia", "media", 63, { ejemplo: EN }),
  v("en_US-joe-medium", "Joe", "hombre", "Inglés", "Estados Unidos", "media", 63, { ejemplo: EN }),
  v("en_US-john-medium", "John", "hombre", "Inglés", "Estados Unidos", "media", 63, { ejemplo: EN }),
  v("en_US-bryce-medium", "Bryce", "hombre", "Inglés", "Estados Unidos", "media", 63, { ejemplo: EN }),
  v("en_US-norman-medium", "Norman", "hombre", "Inglés", "Estados Unidos", "media", 63, { ejemplo: EN, nota: "Narrador, voz madura" }),
  v("en_GB-northern_english_male-medium", "Oliver", "hombre", "Inglés", "Reino Unido", "media", 63, { ejemplo: EN }),
  // ---------- Portugués ----------
  v("pt_BR-faber-medium", "Fábio", "hombre", "Portugués", "Brasil", "media", 63, { ejemplo: PT }),
  v("pt_PT-tugão-medium", "Tiago", "hombre", "Portugués", "Portugal", "media", 63, { ejemplo: PT }),
  // ---------- Francés ----------
  v("fr_FR-siwis-medium", "Siwis", "mujer", "Francés", "Francia", "media", 63, { ejemplo: FR }),
  // ---------- Italiano ----------
  v("it_IT-paola-medium", "Paola", "mujer", "Italiano", "Italia", "media", 63, { ejemplo: IT }),
  // ---------- Alemán ----------
  v("de_DE-thorsten-high", "Thorsten", "hombre", "Alemán", "Alemania", "alta", 114, { ejemplo: DE }),
  v("de_DE-kerstin-low", "Kerstin", "mujer", "Alemán", "Alemania", "baja", 63, { ejemplo: DE })
];

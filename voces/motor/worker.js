// Motor de voz: corre en un Web Worker para no congelar la página.
// Usa modelos Piper (código abierto) con ONNX Runtime en WebAssembly.
// Todo se calcula en el dispositivo de la persona: sin servidor, sin créditos, sin límite.
import * as ort from "./ort.wasm.min.js";
import { createPiperPhonemize } from "./piper_phonemize.js";

const BASE = new URL("./", import.meta.url).href;
ort.env.wasm.wasmPaths = BASE;
ort.env.wasm.numThreads = 1; // GitHub Pages no permite hilos múltiples

const CACHE = "voces-modelos-v1";
let sesion = null, config = null, vozActual = null;

// ---------- fonemas (texto -> sonidos) ----------
let fonemizador = null, salida = null;
async function fonemas(texto, idioma) {
  // Se crea una vez; si falla al reutilizarlo, se crea de nuevo.
  for (let intento = 0; intento < 2; intento++) {
    if (!fonemizador) {
      fonemizador = await createPiperPhonemize({
        print: d => salida && salida.ok(d),
        printErr: m => salida && salida.err(m),
        locateFile: u => u.endsWith(".wasm") ? BASE + "piper_phonemize.wasm" : u.endsWith(".data") ? BASE + "piper_phonemize.data" : u
      });
    }
    try {
      const r = await new Promise((ok, err) => {
        salida = { ok, err: m => /warning/i.test(m) ? 0 : err(new Error(m)) };
        fonemizador.callMain(["-l", idioma, "--input", JSON.stringify([{ text: texto }]), "--espeak_data", "/espeak-ng-data"]);
      });
      salida = null;
      return JSON.parse(r).phoneme_ids;
    } catch (e) { salida = null; fonemizador = null; if (intento) throw e; }
  }
}

// ---------- descarga del modelo con progreso y caché ----------
async function bajar(url, avance) {
  let cache = null;
  try { cache = await caches.open(CACHE); const r = await cache.match(url); if (r) return await r.arrayBuffer(); } catch (e) { }
  const res = await fetch(url);
  if (!res.ok) throw new Error("No se pudo descargar la voz (" + res.status + ")");
  const total = Number(res.headers.get("content-length")) || 0;
  const lector = res.body.getReader(), partes = []; let recibido = 0;
  for (;;) {
    const { done, value } = await lector.read(); if (done) break;
    partes.push(value); recibido += value.length; avance && avance(recibido, total);
  }
  const buf = new Uint8Array(recibido); let p = 0; for (const c of partes) { buf.set(c, p); p += c.length; }
  try { await cache?.put(url, new Response(buf, { headers: { "content-type": "application/octet-stream" } })); } catch (e) { }
  return buf.buffer;
}

async function cargar(voz) {
  if (vozActual === voz.archivo && sesion) return;
  sesion = null; config = null;
  const cfgBuf = await bajar(voz.archivo + ".json");
  config = JSON.parse(new TextDecoder().decode(cfgBuf));
  const modelo = await bajar(voz.archivo, (r, t) => postMessage({ tipo: "descarga", recibido: r, total: t || voz.mb * 1e6 }));
  postMessage({ tipo: "preparando" });
  sesion = await ort.InferenceSession.create(modelo, { executionProviders: ["wasm"] });
  vozActual = voz.archivo;
}

// ---------- dividir el texto en frases ----------
function frases(texto) {
  const out = [];
  texto.replace(/\r/g, "").split(/\n\s*\n+/).forEach((parrafo, pi) => {
    const lista = parrafo.replace(/\s+/g, " ").trim().match(/[^.!?…;:]+[.!?…;:]*["»”')\]]*\s*/g) || [];
    lista.forEach((f, i) => {
      f = f.trim(); if (!f) return;
      // frases muy largas: partir por comas para no saturar el modelo
      if (f.length > 300) {
        let actual = "";
        for (const trozo of f.split(/(?<=,)\s+/)) {
          if ((actual + " " + trozo).length > 300 && actual) { out.push({ t: actual.trim(), fin: "coma" }); actual = trozo; }
          else actual = actual ? actual + " " + trozo : trozo;
        }
        if (actual) out.push({ t: actual.trim(), fin: i === lista.length - 1 ? "parrafo" : "frase" });
      } else out.push({ t: f, fin: i === lista.length - 1 ? "parrafo" : "frase" });
    });
  });
  return out;
}

async function hablar({ texto, hablante, velocidad, expresion, pausa }) {
  const sr = config.audio.sample_rate, inf = config.inference || {};
  const multi = Object.keys(config.speaker_id_map || {}).length > 0;
  const lista = frases(texto);
  if (!lista.length) throw new Error("Escribe un texto.");
  const silencio = { coma: 0.18, frase: 0.42, parrafo: 0.8 };
  for (let i = 0; i < lista.length; i++) {
    const ids = await fonemas(lista[i].t, config.espeak.voice);
    const feeds = {
      input: new ort.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
      input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(ids.length)]), [1]),
      scales: new ort.Tensor("float32", Float32Array.from([
        (inf.noise_scale ?? 0.667) * expresion,
        (inf.length_scale ?? 1) / velocidad,
        inf.noise_w ?? 0.8
      ]), [3])
    };
    if (multi) feeds.sid = new ort.Tensor("int64", BigInt64Array.from([BigInt(hablante || 0)]), [1]);
    const { output } = await sesion.run(feeds);
    const pcm = suavizar(new Float32Array(output.data), sr);
    const pausaSeg = i === lista.length - 1 ? 0.25 : silencio[lista[i].fin] * pausa;
    postMessage({ tipo: "trozo", pcm, sr, pausa: pausaSeg, i, total: lista.length }, [pcm.buffer]);
  }
  postMessage({ tipo: "listo" });
}

// Recorta silencios del modelo al principio y al final y suaviza los bordes,
// para que al unir frases no se oigan cortes ni chasquidos.
function suavizar(x, sr) {
  const umbral = 0.01; let a = 0, b = x.length - 1;
  while (a < b && Math.abs(x[a]) < umbral) a++;
  while (b > a && Math.abs(x[b]) < umbral) b--;
  a = Math.max(0, a - Math.round(sr * 0.02)); b = Math.min(x.length - 1, b + Math.round(sr * 0.06));
  const y = x.slice(a, b + 1), f = Math.min(Math.round(sr * 0.008), y.length >> 1);
  for (let i = 0; i < f; i++) { const g = i / f; y[i] *= g; y[y.length - 1 - i] *= g; }
  return y;
}

onmessage = async ({ data }) => {
  try {
    if (data.tipo === "cargar") { await cargar(data.voz); postMessage({ tipo: "cargada" }); }
    else if (data.tipo === "hablar") { await cargar(data.voz); await hablar(data); }
    else if (data.tipo === "borrarCache") { await caches.delete(CACHE); sesion = null; vozActual = null; postMessage({ tipo: "cacheBorrada" }); }
  } catch (e) { postMessage({ tipo: "error", mensaje: String(e?.message || e) }); }
};

// Batalla entre dos teléfonos sin servidor propio: cada quien publica SU ahorro, cifrado con el código,
// en relés Nostr públicos que lo guardan. El amigo no tiene que estar conectado a la vez.
import { finalizeEvent, getPublicKey, verifyEvent } from "./lib/nostr.js";
const RELES = ["wss://nos.lol", "wss://relay.damus.io", "wss://relay.primal.net"], TIPO = 30078, LETRAS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const hex = b => [...b].map(x => x.toString(16).padStart(2, "0")).join(""), deHex = h => new Uint8Array(h.match(/../g).map(x => parseInt(x, 16)));
const b64 = u => { let s = ""; for (const x of u) s += String.fromCharCode(x); return btoa(s); }, deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const nuevaLlave = () => hex(crypto.getRandomValues(new Uint8Array(32)));
export const publica = sk => getPublicKey(deHex(sk));
export const nuevoCodigo = () => { let s = ""; while (s.length < 8) { const x = crypto.getRandomValues(new Uint8Array(1))[0]; if (x < 248) s += LETRAS[x % 31]; } return s; };
export const limpiaCodigo = s => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
export async function claves(codigo) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(codigo), "PBKDF2", false, ["deriveBits"]);
  const b = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode("cuadre-batalla-v1"), iterations: 310000 }, k, 384)); return { tema: hex(b.slice(0, 16)), clave: hex(b.slice(16)) };
}
const aes = h => crypto.subtle.importKey("raw", deHex(h), "AES-GCM", false, ["encrypt", "decrypt"]);
export async function firmar(sk, b, datos) {
  const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aes(b.clave), new TextEncoder().encode(JSON.stringify({ ...datos, pk: publica(sk) })))), t = new Uint8Array(12 + c.length); t.set(iv); t.set(c, 12);
  return finalizeEvent({ kind: TIPO, created_at: Math.max(Math.floor(Date.now() / 1000), (b.ev?.created_at || 0) + 1), tags: [["d", b.tema]], content: b64(t) }, deHex(sk));
}
export class Red {
  constructor({ llega, estado, recibido }) { Object.assign(this, { llega, estado, recibido, ws: new Map(), temas: new Map(), espera: 2e3, activa: false, vistos: new Set() }); }
  // temas: Map(tema → {clave, ev})
  poner(temas) { this.temas = temas; if (!temas.size) return this.parar(); this.activa = true; for (const u of RELES) this.ws.has(u) ? this.pedir(this.ws.get(u)) : this.conectar(u); }
  parar() { this.activa = false; for (const w of this.ws.values()) w.close(); this.ws.clear(); this.estado(0); }
  abiertos() { return [...this.ws.values()].filter(w => w.readyState === 1).length; }
  conectar(u) {
    let w; try { w = new WebSocket(u); } catch (e) { return; } this.ws.set(u, w);
    w.onopen = () => { this.espera = 2e3; this.estado(this.abiertos()); this.pedir(w); };
    w.onmessage = e => { try { const d = JSON.parse(e.data); if (d[0] === "EVENT") this.evento(d[2]); else if (d[0] === "OK") this.recibido(d[1], d[2], d[3]); else if (d[0] === "EOSE") w.listo = true; } catch (x) { } };
    w.onclose = () => { if (this.ws.get(u) !== w) return; this.ws.delete(u); this.estado(this.abiertos()); if (this.activa) setTimeout(() => { if (this.activa && !this.ws.has(u)) this.conectar(u); }, this.espera = Math.min(this.espera * 1.6, 6e4)); };
  }
  pedir(w) { if (w.readyState !== 1) return; w.listo = false; w.send(JSON.stringify(["REQ", "b", { kinds: [TIPO], "#d": [...this.temas.keys()] }])); for (const t of this.temas.values()) if (t.ev) w.send(JSON.stringify(["EVENT", t.ev])); }
  publicar(ev) { const s = JSON.stringify(["EVENT", ev]); for (const w of this.ws.values()) if (w.readyState === 1) w.send(s); }
  async evento(ev) {
    const tema = ev?.tags?.find(t => t[0] === "d")?.[1], t = this.temas.get(tema); if (!t || ev.kind !== TIPO || this.vistos.has(ev.id) || ev.content.length > 2e5) return; if (!verifyEvent(ev)) return; this.vistos.add(ev.id);
    try { const u = deB64(ev.content), d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, await aes(t.clave), u.slice(12)))); if (d.pk === ev.pubkey) this.llega(tema, ev.pubkey, d, ev.created_at); } catch (e) { }
  }
  // Busca quién está en un código. Devuelve null si no hubo conexión.
  async buscar(tema, clave) {
    const halla = [], antes = this.llega, temas = new Map(this.temas); this.vistos.clear(); temas.set(tema, { clave }); this.llega = (t, pk, d, c) => { if (t === tema) halla.push({ pk, d, c }); else antes(t, pk, d, c); };
    this.poner(temas); const t0 = Date.now(); let ok = false;
    while (Date.now() - t0 < 9e3) { await new Promise(r => setTimeout(r, 200)); const L = [...this.ws.values()].filter(w => w.readyState === 1 && w.listo); ok = ok || L.length > 0; if (halla.some(x => x.d.rol === "crea") || L.length >= 2 && Date.now() - t0 > 2500) break; }
    this.llega = antes; return ok || halla.length ? halla : null;
  }
}

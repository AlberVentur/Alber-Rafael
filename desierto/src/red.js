// Partidas con código. Los jugadores se encuentran por relés públicos (Nostr) con mensajes cifrados con el código,
// y después se conectan directo entre ellos (WebRTC). Si la red no deja conectar directo, el juego sigue por los relés.
import { finalizeEvent, generateSecretKey } from "../lib/nostr.js";
const RELES = ["wss://relay.damus.io", "wss://nos.lol", "wss://relay.primal.net"], TIPO = 24913, MAX = 4;
const ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
const ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", b64 = u => btoa(String.fromCharCode(...u)), un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const nuevoCodigo = () => [...crypto.getRandomValues(new Uint8Array(6))].map(b => ABC[b % ABC.length]).join("");
export const limpiarCodigo = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);

export class Sala {
  constructor(codigo, anfitrion, { forzarRele = false } = {}) {
    Object.assign(this, { codigo, anfitrion, forzarRele, yo: b64(crypto.getRandomValues(new Uint8Array(6))), pares: new Map(), vistos: new Set(), ws: [], cola: [], cerrada: false, al: {} });
    this.sk = generateSecretKey();
  }
  on(ev, f) { this.al[ev] = f; return this; }
  emitir(ev, ...a) { this.al[ev]?.(...a); }
  async abrir() {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(this.codigo), "PBKDF2", false, ["deriveBits"]);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode("arenal-sala-v1"), iterations: 200000 }, base, 384));
    this.tema = [...bits.slice(0, 16)].map(x => x.toString(16).padStart(2, "0")).join(""); this.clave = await crypto.subtle.importKey("raw", bits.slice(16), "AES-GCM", false, ["encrypt", "decrypt"]);
    if (this.cerrada) return; RELES.forEach(u => this.conectar(u));
    this.latido = setInterval(() => this.pulso(), 1000); this.lotes = setInterval(() => this.vaciar(), 360);
  }
  conectar(u) {
    if (this.cerrada) return; let w; try { w = new WebSocket(u); } catch (e) { return; }
    w.onopen = () => { w.send(JSON.stringify(["REQ", "a", { kinds: [TIPO], "#t": [this.tema], since: Math.floor(Date.now() / 1000) - 20 }])); this.emitir("rele", this.reles()); };
    w.onmessage = m => { try { const d = JSON.parse(m.data); if (d[0] === "EVENT") this.llega(d[2]); } catch (e) { } };
    w.onclose = () => { this.ws = this.ws.filter(x => x !== w); if (!this.cerrada) setTimeout(() => this.conectar(u), 4000); }; w.onerror = () => { }; this.ws.push(w);
  }
  reles() { return this.ws.filter(w => w.readyState === 1).length; }
  async publicar(o) {
    if (this.cerrada || !this.clave) return; const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, this.clave, new TextEncoder().encode(JSON.stringify({ ...o, de: this.yo }))));
    let s = ""; for (let i = 0; i < c.length; i += 8192) s += String.fromCharCode(...c.subarray(i, i + 8192));
    const ev = finalizeEvent({ kind: TIPO, created_at: Math.floor(Date.now() / 1000), tags: [["t", this.tema]], content: b64(iv) + "." + btoa(s) }, this.sk), t = JSON.stringify(["EVENT", ev]);
    for (const w of this.ws) if (w.readyState === 1) w.send(t);
  }
  async llega(ev) {
    if (!ev || this.vistos.has(ev.id)) return; this.vistos.add(ev.id); if (this.vistos.size > 3000) this.vistos = new Set([...this.vistos].slice(-1000));
    let o; try { const [a, b] = ev.content.split("."); o = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: un64(a) }, this.clave, un64(b)))); } catch (e) { return; }
    if (o.de === this.yo || (o.a && o.a !== this.yo) || this.cerrada) return; const p = this.pares.get(o.de);
    if (o.k === "hola" && this.anfitrion) { if (!p && this.pares.size >= MAX - 1) return this.publicar({ k: "llena", a: o.de }); this.publicar({ k: "hay", a: o.de }); }
    else if (o.k === "llena" && !this.anfitrion) this.emitir("error", "La partida ya tiene 4 jugadores.");
    else if (o.k === "hay" && !this.anfitrion && !this.pares.size) { clearInterval(this.busca); this.llamar(o.de); }
    else if (o.k === "oferta" && this.anfitrion) { if (!p && this.pares.size >= MAX - 1) return; this.contestar(o.de, o.sdp); }
    else if (o.k === "resp" && p?.pc && p.pc.signalingState === "have-local-offer") p.pc.setRemoteDescription({ type: "answer", sdp: o.sdp }).catch(() => { });
    else if (o.k === "rele" && this.anfitrion) { const q = p || this.par(o.de); if (!q.dc || q.dc.readyState !== "open") this.listo(q, "rele"); }
    else if (o.k === "datos" && p) { p.visto = Date.now(); for (const m of o.m) this.recibir(p, m); }
    else if (o.k === "adios" && p) this.quitar(p);
  }
  par(id) { const p = { id, via: null, visto: Date.now(), naci: Date.now() }; this.pares.set(id, p); return p; }
  async juntarHielo(pc) { if (pc.iceGatheringState === "complete") return; await new Promise(r => { const t = setTimeout(r, 1800); pc.addEventListener("icegatheringstatechange", () => { if (pc.iceGatheringState === "complete") { clearTimeout(t); r(); } }); }); }
  canal(p, dc) { p.dc = dc; dc.onopen = () => this.listo(p, "directo"); dc.onmessage = m => { p.visto = Date.now(); try { this.recibir(p, JSON.parse(m.data)); } catch (e) { } }; dc.onclose = () => { if (this.pares.get(p.id) === p && p.via === "directo" && !this.cerrada) this.listo(p, "rele", true); }; }
  unirse() { const f = () => this.publicar({ k: "hola" }); this.busca = setInterval(f, 1500); setTimeout(f, 700); this.limite = setTimeout(() => { if (!this.pares.size) this.emitir("error", this.reles() ? "No hay ninguna partida abierta con ese código. Revisa que tu compañero la tenga abierta." : "No se pudo conectar. Revisa tu internet."); }, 16000); }
  async llamar(id) {
    clearTimeout(this.limite); const p = this.par(id); this.emitir("estado", "Partida encontrada, conectando…"); const aRele = () => { if (!p.via && !this.cerrada) { this.publicar({ k: "rele", a: id }); this.listo(p, "rele"); } };
    if (this.forzarRele || !window.RTCPeerConnection) return aRele(); setTimeout(aRele, 9000);
    try { const pc = p.pc = new RTCPeerConnection({ iceServers: ICE }); this.canal(p, pc.createDataChannel("juego")); await pc.setLocalDescription(await pc.createOffer()); await this.juntarHielo(pc); this.publicar({ k: "oferta", a: id, sdp: pc.localDescription.sdp }); } catch (e) { aRele(); }
  }
  async contestar(id, sdp) { let p = this.pares.get(id); if (p?.pc) return; p ||= this.par(id); try { const pc = p.pc = new RTCPeerConnection({ iceServers: ICE }); pc.ondatachannel = e => this.canal(p, e.channel); await pc.setRemoteDescription({ type: "offer", sdp }); await pc.setLocalDescription(await pc.createAnswer()); await this.juntarHielo(pc); this.publicar({ k: "resp", a: id, sdp: pc.localDescription.sdp }); } catch (e) { } }
  listo(p, via, cambio) { if (p.via === via || (p.via === "directo" && !cambio)) return; const nuevo = !p.via; p.via = via; p.visto = Date.now(); if (cambio && !this.anfitrion) this.publicar({ k: "rele", a: p.id }); if (nuevo) this.emitir("entra", p); this.emitir("via", p); }
  recibir(p, m) { if (m && typeof m === "object" && m.t !== "vivo") this.emitir("mensaje", p, m); }
  // m.t === "e" son estados que se reemplazan; lo demás son avisos que no se pueden perder
  enviar(m, a) { for (const p of a ? [a] : this.pares.values()) { if (!p.via) continue; if (p.via === "directo" && p.dc?.readyState === "open") { if (m.t !== "e" || p.dc.bufferedAmount < 60000) p.dc.send(JSON.stringify(m)); } else { if (m.t === "e") this.cola = this.cola.filter(q => !(q.p === p && q.m.t === "e")); this.cola.push({ p, m }); } } }
  vaciar() { if (!this.cola.length) return; const c = this.cola; this.cola = []; for (const p of new Set(c.map(q => q.p))) this.publicar({ k: "datos", a: p.id, m: c.filter(q => q.p === p).map(q => q.m) }); }
  pulso() { this.enviar({ t: "vivo" }); for (const p of [...this.pares.values()]) if (Date.now() - p.visto > (p.via ? 20000 : 25000)) this.quitar(p); }
  quitar(p) { if (this.pares.get(p.id) !== p) return; this.pares.delete(p.id); try { p.pc?.close(); } catch (e) { } if (p.via || !this.anfitrion) this.emitir("sale", p); }
  async cerrar() { if (this.cerrada) return; clearInterval(this.busca); clearInterval(this.latido); clearInterval(this.lotes); clearTimeout(this.limite); if (this.clave) await this.publicar({ k: "adios" }); this.cerrada = true; for (const p of this.pares.values()) try { p.pc?.close(); } catch (e) { } this.pares.clear(); setTimeout(() => this.ws.forEach(w => w.close()), 300); }
}

// Hablix: chat y llamadas con número propio de la app.
// Red: relays Nostr públicos (sin cuentas). Mensajes cifrados de extremo a extremo (NIP-44).
// Llamadas: WebRTC (voz y video) con señalización cifrada por eventos efímeros.
import { generateSecretKey, getPublicKey, finalizeEvent, verifyEvent } from "nostr-tools/pure";
import { SimplePool } from "nostr-tools/pool";
import * as nip44 from "nostr-tools/nip44";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, hexToBytes, utf8ToBytes } from "@noble/hashes/utils.js";

const RELAYS = (window.HX_RELAYS || ["wss://relay.damus.io", "wss://nos.lol", "wss://relay.primal.net"]);
const K_MSG = 4, K_SIG = 25050, K_PROFILE = 0;
const ICE = [
  { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
  { urls: ["turn:openrelay.metered.ca:80", "turn:openrelay.metered.ca:443", "turn:openrelay.metered.ca:443?transport=tcp"], username: "openrelayproject", credential: "openrelayproject" },
];
const Cap = window.Capacitor;
const plug = (n) => Cap && Cap.Plugins && Cap.Plugins[n];

// ---------- utilidades ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const now = () => Math.floor(Date.now() / 1000);
const uid = () => bytesToHex(crypto.getRandomValues(new Uint8Array(8)));
const digitsOf = (pub) => (BigInt("0x" + bytesToHex(sha256(utf8ToBytes(pub)))) % 10000000000n).toString().padStart(10, "0");
const fmtNum = (d) => `+00 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
const cleanNum = (s) => String(s).replace(/\D/g, "").replace(/^00(?=\d{10}$)/, "").slice(-10);
const hhmm = (t) => new Date(t * 1000).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });
const dayLabel = (t) => { const d = new Date(t * 1000), n = new Date(); const y = new Date(); y.setDate(n.getDate() - 1);
  if (d.toDateString() === n.toDateString()) return "Hoy"; if (d.toDateString() === y.toDateString()) return "Ayer";
  return d.toLocaleDateString("es", { day: "numeric", month: "long" }); };
const when = (t) => { const d = new Date(t * 1000); return d.toDateString() === new Date().toDateString() ? hhmm(t) : d.toLocaleDateString("es", { day: "2-digit", month: "2-digit" }); };
const initial = (n) => (n || "?").trim().charAt(0).toUpperCase();
const avatar = (c) => c && c.photo ? `<div class="av"><img src="${esc(c.photo)}" alt=""></div>` : `<div class="av">${esc(initial(c && c.name))}</div>`;
let toastT; const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600); };
const I = {
  back: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  phone: '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.2 15.2 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  video: '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11z"/></svg>',
  send: '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4l17.5-7.5a1 1 0 000-1.8L3.4 3.6a1 1 0 00-1.4 1.1L4 11l9 1-9 1-2 6.3a1 1 0 001.4 1.1z"/></svg>',
  plus: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  img: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.8"/><path d="M21 15l-5-5L5 21"/></svg>',
  mic: '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.9V21h2v-3.1A7 7 0 0019 11z"/></svg>',
  micOff: '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M19 11h-2c0 .7-.2 1.4-.5 2l1.5 1.5c.6-1 1-2.2 1-3.5zM15 11V5a3 3 0 00-5.9-.7L15 10.2zM4.3 3L3 4.3l6 6V11a3 3 0 004.5 2.6l1.6 1.6A5 5 0 017 11H5a7 7 0 006 6.9V21h2v-3.1c.9-.1 1.8-.4 2.6-.9l4.1 4.1 1.3-1.3z"/></svg>',
  cam: '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11z"/></svg>',
  spk: '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0014 8v8a4.5 4.5 0 002.5-4zM14 3.2v2.1a7 7 0 010 13.4v2.1a9 9 0 000-17.6z"/></svg>',
  hang: '<svg class="i" viewBox="0 0 24 24" fill="currentColor" style="transform:rotate(135deg)"><path d="M6.6 10.8a15.2 15.2 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  share: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
  inc: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M17 7L7 17M7 9v8h8"/></svg>',
  out: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M7 17L17 7M9 7h8v8"/></svg>',
};

// ---------- estado ----------
const KEY = "hablix.v1";
let S = load();
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
let saveT; function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn(e); } }, 150); }
S.contacts ||= {}; S.msgs ||= {}; S.calls ||= []; S.unread ||= {};
const sk = () => hexToBytes(S.sk);
const me = () => S.pub;
const ckCache = {};
const ck = (pub) => (ckCache[pub] ||= nip44.getConversationKey(sk(), pub));

// ---------- red ----------
const pool = new SimplePool();
let subs = [];
async function publish(ev) {
  const res = await Promise.allSettled(pool.publish(RELAYS, ev));
  return res.some((r) => r.status === "fulfilled");
}
function sign(kind, content, tags = []) { return finalizeEvent({ kind, created_at: now(), tags, content }, sk()); }
async function publishProfile() {
  const d = digitsOf(me());
  const ev = sign(K_PROFILE, JSON.stringify({ name: S.name, picture: S.photo || "", about: "Hablix " + fmtNum(d) }), [["t", "hablix"], ["t", "hx" + d]]);
  return publish(ev);
}
async function findByNumber(num) {
  const d = cleanNum(num); if (d.length !== 10) return null;
  const evs = await pool.querySync(RELAYS, { kinds: [K_PROFILE], "#t": ["hx" + d], limit: 10 }, { maxWait: 6000 });
  const ok = evs.filter((e) => digitsOf(e.pubkey) === d && verifyEvent(e)).sort((a, b) => b.created_at - a.created_at)[0];
  if (!ok) return null;
  let p = {}; try { p = JSON.parse(ok.content); } catch {}
  return { pub: ok.pubkey, name: p.name || "Sin nombre", photo: p.picture || "", num: d };
}
async function refreshProfile(pub) {
  const evs = await pool.querySync(RELAYS, { kinds: [K_PROFILE], authors: [pub], limit: 3 }, { maxWait: 5000 });
  const ev = evs.sort((a, b) => b.created_at - a.created_at)[0]; if (!ev) return;
  let p = {}; try { p = JSON.parse(ev.content); } catch {}
  const c = S.contacts[pub] ||= { num: digitsOf(pub) };
  c.name = p.name || c.name || "Sin nombre"; c.photo = p.picture || c.photo || ""; save(); render();
}
function connect() {
  subs.forEach((s) => s.close()); subs = [];
  const since = Math.max(0, (S.since || now()) - 120);
  subs.push(pool.subscribeMany(RELAYS, { kinds: [K_MSG], "#p": [me()], since }, { onevent: onMessage }));
  subs.push(pool.subscribeMany(RELAYS, { kinds: [K_SIG], "#p": [me()], since: now() - 30 }, { onevent: onSignal }));
}
const seen = new Set();
function onMessage(ev) {
  if (seen.has(ev.id)) return; seen.add(ev.id);
  if (!ev.tags.some((t) => t[0] === "t" && t[1] === "hablix")) return;
  let m; try { m = JSON.parse(nip44.decrypt(ev.content, ck(ev.pubkey))); } catch { return; }
  const pub = ev.pubkey, list = S.msgs[pub] ||= [];
  if (list.some((x) => x.id === m.i)) return;
  if (!S.contacts[pub]) { S.contacts[pub] = { num: digitsOf(pub), name: "Nuevo contacto", photo: "" }; refreshProfile(pub); }
  list.push({ id: m.i, from: "them", k: m.k, b: m.b, ts: ev.created_at });
  list.sort((a, b) => a.ts - b.ts);
  S.since = Math.max(S.since || 0, ev.created_at);
  const open = view.name === "chat" && view.pub === pub && document.visibilityState === "visible";
  if (!open) S.unread[pub] = (S.unread[pub] || 0) + 1;
  signal(pub, { k: open ? "read" : "ack", ids: [m.i] });
  save(); render(); if (!open) notify(S.contacts[pub].name, m.k === "img" ? "📷 Foto" : m.b);
}
async function sendMessage(pub, k, b) {
  const m = { i: uid(), k, b };
  const item = { id: m.i, from: "me", k, b, ts: now(), st: "wait" };
  (S.msgs[pub] ||= []).push(item); save(); render();
  try {
    const ev = sign(K_MSG, nip44.encrypt(JSON.stringify(m), ck(pub)), [["p", pub], ["t", "hablix"]]);
    item.st = (await publish(ev)) ? "sent" : "fail";
  } catch (e) { item.st = "fail"; }
  save(); render();
}
function signal(pub, data) {
  try { const ev = sign(K_SIG, nip44.encrypt(JSON.stringify(data), ck(pub)), [["p", pub]]); return publish(ev); } catch (e) { console.warn(e); }
}
function onSignal(ev) {
  if (seen.has(ev.id)) return; seen.add(ev.id);
  if (now() - ev.created_at > 60) return;
  let d; try { d = JSON.parse(nip44.decrypt(ev.content, ck(ev.pubkey))); } catch { return; }
  const pub = ev.pubkey;
  if (d.k === "ack" || d.k === "read") {
    const list = S.msgs[pub] || []; let ch = false;
    for (const x of list) if (x.from === "me" && (d.ids.includes(x.id) || d.k === "read")) { const st = d.k === "read" ? "read" : (x.st === "read" ? "read" : "recv"); if (x.st !== st) { x.st = st; ch = true; } }
    if (ch) { save(); render(); }
    return;
  }
  callSignal(pub, d);
}

// ---------- notificaciones locales (si la app está abierta en segundo plano) ----------
let notifId = 1;
async function notify(title, body) {
  if (document.visibilityState === "visible") { beep(); return; }
  const ln = plug("LocalNotifications");
  try { if (ln) await ln.schedule({ notifications: [{ id: notifId++, title, body: String(body).slice(0, 120) }] }); } catch {}
}
let actx; function ac() { return (actx ||= new (window.AudioContext || window.webkitAudioContext)()); }
function tone(f, t0, d, v = 0.08) { const a = ac(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + d); }
function beep() { try { tone(880, 0, 0.08); tone(1320, 0.09, 0.1); } catch {} }
let ringT; function ring(on, incoming) { clearInterval(ringT); if (!on) return; const f = () => { try { if (incoming) { tone(660, 0, 0.35, 0.12); tone(880, 0.4, 0.35, 0.12); } else tone(440, 0, 1.0, 0.05); } catch {} }; f(); ringT = setInterval(f, incoming ? 1600 : 3000); }

// ---------- llamadas ----------
let call = null; // {pub, id, video, dir, pc, local, remote, state, t0, timer, muted, camOff}
async function getMedia(video) {
  return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: video ? { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } } : false });
}
function newPC() {
  const pc = new RTCPeerConnection({ iceServers: ICE });
  pc.ontrack = (e) => { call.remote = e.streams[0]; attachMedia(); };
  pc.onconnectionstatechange = () => {
    if (!call) return;
    if (pc.connectionState === "connected" && call.state !== "live") { call.state = "live"; call.t0 = Date.now(); ring(false); tick(); renderCall(); }
    if (["failed", "closed"].includes(pc.connectionState)) endCall(pc.connectionState === "failed" ? "No se pudo conectar" : null, true);
  };
  return pc;
}
function gathered(pc, ms = 2500) {
  return new Promise((res) => { if (pc.iceGatheringState === "complete") return res(); const t = setTimeout(res, ms); pc.onicegatheringstatechange = () => { if (pc.iceGatheringState === "complete") { clearTimeout(t); res(); } }; });
}
async function startCall(pub, video) {
  if (call) return;
  if (!navigator.onLine) { toast("Sin internet: usa la llamada normal"); return; }
  call = { pub, id: uid(), video, dir: "out", state: "calling" }; renderCall(); ring(true, false);
  try {
    call.local = await getMedia(video); attachMedia();
    call.pc = newPC(); call.local.getTracks().forEach((t) => call.pc.addTrack(t, call.local));
    await call.pc.setLocalDescription(await call.pc.createOffer());
    await gathered(call.pc);
    if (!call) return;
    await signal(pub, { k: "offer", id: call.id, video, sdp: call.pc.localDescription.sdp });
    call.noAnswer = setTimeout(() => { if (call && call.state === "calling") { signal(pub, { k: "bye", id: call.id }); endCall("No contestó"); } }, 45000);
  } catch (e) { console.warn(e); endCall("No se pudo usar el micrófono o la cámara"); }
}
async function callSignal(pub, d) {
  if (d.k === "offer") {
    if (call) { signal(pub, { k: "busy", id: d.id }); logCall(pub, "in", d.video, 0, true); return; }
    call = { pub, id: d.id, video: d.video, dir: "in", state: "incoming", offer: d.sdp };
    if (!S.contacts[pub]) { S.contacts[pub] = { num: digitsOf(pub), name: "Nuevo contacto", photo: "" }; refreshProfile(pub); }
    ring(true, true); renderCall(); notify(S.contacts[pub].name, d.video ? "Videollamada entrante" : "Llamada entrante");
    call.noAnswer = setTimeout(() => { if (call && call.state === "incoming") endCall(null); }, 45000);
    return;
  }
  if (!call || call.pub !== pub || call.id !== d.id) return;
  if (d.k === "answer" && call.dir === "out") { clearTimeout(call.noAnswer); call.state = "connecting"; ring(false); renderCall(); await call.pc.setRemoteDescription({ type: "answer", sdp: d.sdp }); }
  else if (d.k === "reject") endCall("Llamada rechazada");
  else if (d.k === "busy") endCall("Ocupado");
  else if (d.k === "bye") endCall("Llamada terminada", true);
}
async function acceptCall() {
  if (!call || call.state !== "incoming") return;
  clearTimeout(call.noAnswer); ring(false); call.state = "connecting"; renderCall();
  try {
    call.local = await getMedia(call.video); attachMedia();
    call.pc = newPC(); call.local.getTracks().forEach((t) => call.pc.addTrack(t, call.local));
    await call.pc.setRemoteDescription({ type: "offer", sdp: call.offer });
    await call.pc.setLocalDescription(await call.pc.createAnswer());
    await gathered(call.pc);
    await signal(call.pub, { k: "answer", id: call.id, sdp: call.pc.localDescription.sdp });
  } catch (e) { console.warn(e); signal(call.pub, { k: "reject", id: call.id }); endCall("No se pudo usar el micrófono o la cámara"); }
}
function rejectCall() { if (!call) return; signal(call.pub, { k: "reject", id: call.id }); endCall(null); }
function hangup() { if (!call) return; signal(call.pub, { k: "bye", id: call.id }); endCall(null); }
function endCall(msg, remote) {
  if (!call) return;
  const c = call; call = null; ring(false); clearTimeout(c.noAnswer); clearInterval(c.timer);
  try { c.pc && c.pc.close(); } catch {}
  c.local && c.local.getTracks().forEach((t) => t.stop());
  $("#remoteAudio").srcObject = null;
  const dur = c.t0 ? Math.round((Date.now() - c.t0) / 1000) : 0;
  logCall(c.pub, c.dir, c.video, dur, !c.t0 && c.dir === "in");
  const el = $(".call"); if (el) el.remove();
  if (msg) toast(msg);
}
function logCall(pub, dir, video, dur, missed) { S.calls.unshift({ pub, dir, video, dur, missed, ts: now() }); S.calls = S.calls.slice(0, 200); save(); render(); }
function tick() { clearInterval(call.timer); call.timer = setInterval(() => { const s = $(".call .st"); if (s && call && call.t0) { const t = Math.floor((Date.now() - call.t0) / 1000); s.textContent = `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; } }, 1000); }
function attachMedia() {
  if (!call) return;
  const rv = $(".call video.remote"), lv = $(".call video.local");
  if (call.remote) { if (call.video && rv) rv.srcObject = call.remote; $("#remoteAudio").srcObject = call.remote; }
  if (lv && call.local && call.video) lv.srcObject = call.local;
}
function renderCall() {
  if (!call) return;
  const c = S.contacts[call.pub] || { name: "Contacto" };
  let el = $(".call"); if (!el) { el = document.createElement("div"); document.body.appendChild(el); }
  const st = { calling: "Llamando…", incoming: call.video ? "Videollamada entrante" : "Llamada entrante", connecting: "Conectando…", live: "00:00" }[call.state];
  el.className = "call" + (["calling", "incoming"].includes(call.state) ? " ringing" : "") + (call.video && call.state === "live" ? " has-video" : "");
  el.innerHTML = `
    ${call.video ? `<video class="remote ${call.state === "live" ? "" : "hidden"}" autoplay playsinline></video><video class="local" autoplay playsinline muted></video>` : ""}
    <div class="who">${avatar(c)}<h2>${esc(c.name)}</h2><div class="st">${st}</div></div>
    <div class="ctrls">${call.state === "incoming"
      ? `<button class="cbtn red" data-a="reject" aria-label="Rechazar">${I.hang}</button><button class="cbtn green" data-a="accept" aria-label="Contestar">${call.video ? I.video : I.phone}</button>`
      : `<button class="cbtn ${call.muted ? "on" : ""}" data-a="mute" aria-label="Silenciar">${call.muted ? I.micOff : I.mic}</button>
         ${call.video ? `<button class="cbtn ${call.camOff ? "on" : ""}" data-a="cam" aria-label="Cámara">${I.cam}</button>` : ""}
         <button class="cbtn red" data-a="hang" aria-label="Colgar">${I.hang}</button>`}</div>`;
  el.onclick = (e) => {
    const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
    if (a === "accept") acceptCall(); if (a === "reject") rejectCall(); if (a === "hang") hangup();
    if (a === "mute" && call) { call.muted = !call.muted; call.local?.getAudioTracks().forEach((t) => (t.enabled = !call.muted)); renderCall(); }
    if (a === "cam" && call) { call.camOff = !call.camOff; call.local?.getVideoTracks().forEach((t) => (t.enabled = !call.camOff)); renderCall(); }
  };
  attachMedia(); if (call.state === "live") tick();
}

// ---------- imágenes ----------
function pickImage() { return new Promise((res) => { const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.onchange = () => res(i.files[0]); i.click(); }); }
async function shrink(file, max, limit) {
  const url = URL.createObjectURL(file); const img = new Image(); img.src = url; await img.decode();
  let s = Math.min(1, max / Math.max(img.width, img.height)), q = 0.75, out;
  for (let k = 0; k < 8; k++) {
    const c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); out = c.toDataURL("image/jpeg", q);
    if (out.length <= limit) break; if (q > 0.45) q -= 0.1; else s *= 0.8;
  }
  URL.revokeObjectURL(url); return out;
}

// ---------- vistas ----------
let view = { name: "home", tab: "chats" };
const go = (v) => { view = v; if (v.name === "chat") { S.unread[v.pub] = 0; markRead(v.pub); save(); } render(); if (v.name === "chat") scrollEnd(); };
function markRead(pub) { const ids = (S.msgs[pub] || []).filter((m) => m.from === "them").slice(-30).map((m) => m.id); if (ids.length) signal(pub, { k: "read", ids }); }
const scrollEnd = () => requestAnimationFrame(() => { const m = $(".msgs"); if (m) m.scrollTop = m.scrollHeight; });

function render() {
  const app = $("#app");
  if (!S.sk) return renderWelcome(app);
  if (!S.name) return renderSetup(app);
  if (view.name === "chat") return renderChat(app);
  renderHome(app);
}
function renderWelcome(app) {
  app.innerHTML = `<div class="screen welcome">
    <img class="logo" src="logo.svg" alt="Hablix">
    <h1>Hablix</h1>
    <p>Chatea y llama gratis con tu propio número. Compártelo y quien lo agregue podrá hablar contigo.</p>
    <div class="number-card hidden" id="nc"><small>Tu número Hablix</small><div class="number" id="numTxt">+00 000 000 0000</div></div>
    <button class="big-btn" id="gen">Generar mi número</button>
    <button class="big-btn hidden" id="next">Continuar</button></div>`;
  $("#gen").onclick = () => {
    const key = generateSecretKey(), pub = getPublicKey(key), d = digitsOf(pub);
    $("#nc").classList.remove("hidden"); $("#gen").disabled = true;
    let n = 0; const t = setInterval(() => {
      $("#numTxt").textContent = fmtNum(String(Math.floor(Math.random() * 1e10)).padStart(10, "0"));
      if (++n > 16) { clearInterval(t); $("#numTxt").textContent = fmtNum(d); S.sk = bytesToHex(key); S.pub = pub; S.num = d; save();
        $("#gen").classList.add("hidden"); $("#next").classList.remove("hidden"); }
    }, 60);
  };
  $("#next").onclick = () => render();
}
function renderSetup(app) {
  app.innerHTML = `<div class="screen setup">
    <h2>Tu perfil</h2><div class="num-pill">${fmtNum(S.num)}</div>
    <button class="avatar-pick" id="pic">${S.photoTmp ? `<img src="${S.photoTmp}">` : "<span>Toca para poner tu foto</span>"}</button>
    <input class="field" id="nm" maxlength="40" placeholder="Tu nombre" autocomplete="off">
    <p class="hint">Tu nombre y tu foto los verán las personas que agreguen tu número.</p>
    <button class="big-btn primary" id="go" disabled>Empezar</button></div>`;
  const nm = $("#nm"); nm.oninput = () => ($("#go").disabled = !nm.value.trim());
  $("#pic").onclick = async () => { const f = await pickImage(); if (!f) return; S.photoTmp = await shrink(f, 200, 14000); $("#pic").innerHTML = `<img src="${S.photoTmp}">`; };
  $("#go").onclick = async () => { S.name = nm.value.trim(); S.photo = S.photoTmp || ""; delete S.photoTmp; S.since = now(); save(); start(); render(); publishProfile().then((ok) => toast(ok ? "¡Listo! Ya puedes compartir tu número" : "Sin conexión: tu perfil se publicará luego")); };
}
function lastOf(pub) { const l = S.msgs[pub]; return l && l[l.length - 1]; }
function renderHome(app) {
  const tab = view.tab;
  const contacts = Object.entries(S.contacts).sort((a, b) => (lastOf(b[0])?.ts || b[1].added || 0) - (lastOf(a[0])?.ts || a[1].added || 0));
  let body = "";
  if (tab === "chats") {
    body = contacts.length ? contacts.map(([pub, c]) => { const l = lastOf(pub), u = S.unread[pub];
      const sub = l ? (l.from === "me" ? "Tú: " : "") + (l.k === "img" ? "📷 Foto" : l.b) : fmtNum(c.num);
      return `<button class="row" data-chat="${pub}">${avatar(c)}<div class="mid"><div class="name"><span>${esc(c.alias || c.name)}</span>${l ? `<time>${when(l.ts)}</time>` : ""}</div>
        <div class="sub">${esc(sub)}${u ? `<span class="badge">${u}</span>` : ""}</div></div></button>`; }).join("")
      : `<div class="empty"><b>Aún no tienes chats</b>Toca el botón + y escribe el número Hablix de alguien, o comparte el tuyo desde la pestaña «Yo».</div>`;
  } else if (tab === "calls") {
    body = S.calls.length ? S.calls.map((k) => { const c = S.contacts[k.pub] || { name: "Contacto" };
      const d = k.dur ? ` · ${Math.floor(k.dur / 60)}:${String(k.dur % 60).padStart(2, "0")}` : "";
      return `<div class="row">${avatar(c)}<div class="mid"><div class="name"><span class="${k.missed ? "missed" : ""}">${esc(c.alias || c.name)}</span><time>${when(k.ts)}</time></div>
        <div class="sub ${k.missed ? "missed" : ""}">${k.dir === "in" ? I.inc : I.out} ${k.missed ? "Perdida" : k.dir === "in" ? "Entrante" : "Saliente"}${k.video ? " · video" : ""}${d}</div></div>
        <button class="icon-btn" data-call="${k.pub}" data-video="${k.video ? 1 : ""}" style="color:var(--p)">${k.video ? I.video : I.phone}</button></div>`; }).join("")
      : `<div class="empty"><b>Sin llamadas</b>Abre un chat y toca el teléfono o la cámara para llamar.</div>`;
  } else {
    body = `<div class="me-card">${avatar({ name: S.name, photo: S.photo })}<h2 style="margin:4px 0 0">${esc(S.name)}</h2>
      <div class="number">${fmtNum(S.num)}</div>
      <div class="pill-btns"><button class="pill" id="share">${I.share} Compartir mi número</button><button class="pill" id="copy">Copiar</button></div>
      <div class="pill-btns"><button class="pill" id="editPic">Cambiar foto</button><button class="pill" id="editName">Cambiar nombre</button></div></div>
      <p class="info">🔒 Tus mensajes y llamadas van cifrados de extremo a extremo. Tu nombre, tu foto y tu número son públicos para que te puedan encontrar.<br><br>
      📶 Hablix funciona con internet (Wi-Fi o datos). Si no tienes internet, en cada chat verás la opción de llamar o mandar SMS por tu línea normal, si guardaste el teléfono real del contacto.</p>`;
  }
  app.innerHTML = `<div class="screen">
    <div class="top"><h1>Hablix</h1></div>
    <div class="tabs"><button data-tab="chats" class="${tab === "chats" ? "on" : ""}">Chats</button><button data-tab="calls" class="${tab === "calls" ? "on" : ""}">Llamadas</button><button data-tab="me" class="${tab === "me" ? "on" : ""}">Yo</button></div>
    ${navigator.onLine ? "" : `<div class="net">Sin internet · los mensajes se enviarán al volver la conexión</div>`}
    <div class="list">${body}</div>
    ${tab !== "me" ? `<button class="fab" id="add" aria-label="Agregar contacto">${I.plus}</button>` : ""}</div>`;
  app.onclick = async (e) => {
    const t = e.target.closest("[data-tab],[data-chat],[data-call],#add,#share,#copy,#editPic,#editName"); if (!t) return;
    if (t.dataset.tab) return go({ name: "home", tab: t.dataset.tab });
    if (t.dataset.chat) return go({ name: "chat", pub: t.dataset.chat });
    if (t.dataset.call) return startCall(t.dataset.call, !!t.dataset.video);
    if (t.id === "add") return addContactSheet();
    if (t.id === "share") return shareNumber();
    if (t.id === "copy") { copy(fmtNum(S.num)); return; }
    if (t.id === "editPic") { const f = await pickImage(); if (!f) return; S.photo = await shrink(f, 200, 14000); save(); render(); publishProfile(); }
    if (t.id === "editName") { const n = prompt("Tu nombre", S.name); if (n && n.trim()) { S.name = n.trim().slice(0, 40); save(); render(); publishProfile(); } }
  };
}
async function copy(txt) { try { await navigator.clipboard.writeText(txt); toast("Número copiado"); } catch { prompt("Copia tu número:", txt); } }
async function shareNumber() {
  const text = `¡Hablemos por Hablix! Mi número es ${fmtNum(S.num)}`;
  const sh = plug("Share");
  try { if (sh) return await sh.share({ title: "Mi número Hablix", text, dialogTitle: "Compartir mi número" }); if (navigator.share) return await navigator.share({ text }); } catch { return; }
  copy(fmtNum(S.num));
}
function addContactSheet() {
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = `<div class="sheet"><h3>Agregar contacto</h3>
    <input class="field" id="an" inputmode="tel" placeholder="Número Hablix: +00 123 456 7890">
    <div id="res"></div>
    <input class="field hidden" id="ap" inputmode="tel" placeholder="Teléfono real (opcional, para llamar sin internet)">
    <div class="row-btns"><button class="btn-ghost" id="cx">Cancelar</button><button class="btn-main" id="ok">Buscar</button></div></div>`;
  document.body.appendChild(m);
  let found = null;
  const close = () => m.remove();
  m.onclick = (e) => { if (e.target === m) close(); };
  $("#cx", m).onclick = close; $("#an", m).focus();
  $("#ok", m).onclick = async () => {
    if (found) { const c = S.contacts[found.pub] ||= {}; Object.assign(c, { name: found.name, photo: found.photo, num: found.num, added: now() }); const ph = $("#ap", m).value.trim(); if (ph) c.phone = ph; save(); close(); go({ name: "chat", pub: found.pub }); return; }
    const d = cleanNum($("#an", m).value);
    if (d.length !== 10) { $("#res", m).innerHTML = `<p class="hint">Escribe los 10 dígitos del número.</p>`; return; }
    if (d === S.num) { $("#res", m).innerHTML = `<p class="hint">Ese es tu propio número 🙂</p>`; return; }
    $("#ok", m).disabled = true; $("#ok", m).textContent = "Buscando…";
    found = await findByNumber(d).catch(() => null);
    $("#ok", m).disabled = false;
    if (!found) { $("#ok", m).textContent = "Buscar"; $("#res", m).innerHTML = `<p class="hint">No encontramos ese número. Revisa que esté bien escrito y que la otra persona ya haya abierto Hablix.</p>`; return; }
    $("#res", m).innerHTML = `<div class="found">${avatar(found)}<div><b>${esc(found.name)}</b><div class="hint" style="text-align:left">${fmtNum(found.num)}</div></div></div>`;
    $("#ap", m).classList.remove("hidden"); $("#ok", m).textContent = "Agregar";
  };
}
function renderChat(app) {
  const pub = view.pub, c = S.contacts[pub] || { name: "Contacto", num: digitsOf(pub) }, list = S.msgs[pub] || [];
  let lastDay = "", html = "";
  for (const m of list) {
    const d = dayLabel(m.ts); if (d !== lastDay) { html += `<div class="day">${d}</div>`; lastDay = d; }
    const tick = m.from === "me" ? `<span class="ticks ${m.st === "read" ? "read" : ""}">${{ wait: "🕓", fail: "⚠️", sent: "✓", recv: "✓✓", read: "✓✓" }[m.st] || "✓"}</span>` : "";
    html += `<div class="bub ${m.from === "me" ? "me" : "them"}">${m.k === "img" ? `<img src="${esc(m.b)}" alt="foto">` : esc(m.b)}<div class="meta">${hhmm(m.ts)} ${tick}</div></div>`;
  }
  if (!list.length) html = `<div class="sys">🔒 Los mensajes y llamadas están cifrados de extremo a extremo.</div>`;
  const off = !navigator.onLine;
  const draft = $("#tx")?.value || "";
  app.innerHTML = `<div class="screen">
    <div class="top chat-top"><button class="icon-btn" id="bk" aria-label="Atrás">${I.back}</button>${avatar(c)}
      <div class="who"><b>${esc(c.alias || c.name)}</b><small>${fmtNum(c.num || digitsOf(pub))}</small></div>
      <button class="icon-btn" id="cv" aria-label="Videollamada">${I.video}</button><button class="icon-btn" id="ca" aria-label="Llamar">${I.phone}</button></div>
    ${off ? `<div class="planb"><b>Sin internet</b>${c.phone ? `Puedes comunicarte por tu línea normal (se cobra según tu plan):<div class="pill-btns"><a class="pill" href="tel:${esc(c.phone)}">📞 Llamada normal</a><a class="pill" href="sms:${esc(c.phone)}">💬 SMS</a></div>` : `Guarda el teléfono real de este contacto para poder llamarle o enviarle SMS sin internet.<div class="pill-btns"><button class="pill" id="setPhone">Guardar teléfono real</button></div>`}</div>` : ""}
    <div class="msgs">${html}</div>
    <div class="composer"><div class="box"><textarea id="tx" rows="1" placeholder="Mensaje"></textarea><button class="att" id="at" aria-label="Enviar foto">${I.img}</button></div>
      <button class="send" id="sd" aria-label="Enviar">${I.send}</button></div></div>`;
  const tx = $("#tx"); tx.value = draft;
  tx.oninput = () => { tx.style.height = "auto"; tx.style.height = Math.min(tx.scrollHeight, 120) + "px"; };
  $("#bk").onclick = () => go({ name: "home", tab: "chats" });
  $("#ca").onclick = () => startCall(pub, false); $("#cv").onclick = () => startCall(pub, true);
  $("#sd").onclick = () => { const v = tx.value.trim(); if (!v) return; tx.value = ""; sendMessage(pub, "txt", v); scrollEnd(); };
  $("#at").onclick = async () => { const f = await pickImage(); if (!f) return; const d = await shrink(f, 640, 42000); sendMessage(pub, "img", d); scrollEnd(); };
  const sp = $("#setPhone"); if (sp) sp.onclick = () => { const p = prompt("Teléfono real del contacto (con código de país)", c.phone || ""); if (p) { c.phone = p.trim(); save(); render(); } };
  app.onclick = null; scrollEnd();
}

// ---------- arranque ----------
function start() { connect(); }
window.addEventListener("online", () => { render(); if (S.sk && S.name) { connect(); retryFailed(); } });
window.addEventListener("offline", render);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && view.name === "chat") { S.unread[view.pub] = 0; markRead(view.pub); save(); render(); } });
async function retryFailed() {
  for (const [pub, list] of Object.entries(S.msgs)) for (const m of list) if (m.from === "me" && (m.st === "fail" || m.st === "wait")) {
    try { const ev = sign(K_MSG, nip44.encrypt(JSON.stringify({ i: m.id, k: m.k, b: m.b }), ck(pub)), [["p", pub], ["t", "hablix"]]); m.st = (await publish(ev)) ? "sent" : "fail"; } catch {}
  }
  save(); render();
}
const App = plug("App");
if (App) App.addListener("backButton", () => { if (call) return; if ($(".modal")) return $(".modal").remove(); if (view.name === "chat") go({ name: "home", tab: "chats" }); else App.exitApp(); });
const LN = plug("LocalNotifications"); if (LN) LN.requestPermissions().catch(() => {});
render();
if (S.sk && S.name) { start(); setTimeout(() => { publishProfile(); retryFailed(); Object.keys(S.contacts).forEach((p) => refreshProfile(p)); }, 1500); }
window.__hx = { S, digitsOf, fmtNum };

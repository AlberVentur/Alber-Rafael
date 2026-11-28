// Vertical 9:16 explainer: "Cómo hacer videos virales con Claude" (40 s). Voice on top, face cuts, animated step cards,
// word-by-word captions. All timing from ../claude-viral.json (aligned voice).
import React from "react";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import D from "../claude-viral.json";

const FPS = 30;
// Sequences make useCurrentFrame relative; AbsOffset restores absolute time for children.
const AbsCtx = React.createContext(0);
const F = "'Montserrat', sans-serif";
const C = { bg: "#0c0e13", card: "#171a22", line: "rgba(255,255,255,0.08)", text: "#f5f3ee", soft: "rgba(245,243,238,0.65)", acc: "#ffc83d", red: "#ff3b30", green: "#34c759" };
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const W = D.words;
const wt = (i: number) => W[i].t;
export const CV_DUR = D.dur;

// segment boundaries (seconds): cut ~0.1 s before the first word of the next part
const SEG = { f1: [0, 6.04], s1: [6.04, 10.67], s2: [10.67, 17.69], s3: [17.69, 23.9], f2: [23.9, 26.85], s5: [26.85, 35.3], f3: [35.3, D.dur] } as const;
const CUTS = [6.04, 10.67, 17.69, 23.9, 26.85, 29.52, 30.19, 31.11, 32.35, 35.3];

const useS = () => { const off = React.useContext(AbsCtx); const f = useCurrentFrame() + Math.round(off * FPS); return { f, s: f / FPS }; };
const pop = (f: number, at: number, cfg = { damping: 12, stiffness: 180, mass: 0.7 }) => f < at * FPS ? 0 : spring({ frame: f - Math.round(at * FPS), fps: FPS, config: cfg });

// ---------------- background for card scenes ----------------
const Bg: React.FC = () => {
  const { s } = useS();
  return <AbsoluteFill style={{ background: C.bg }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${30 + Math.sin(s * 0.5) * 12}% ${25 + Math.cos(s * 0.4) * 8}%, rgba(255,200,61,0.16), rgba(0,0,0,0) 45%)` }} />
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${75 + Math.cos(s * 0.45) * 10}% ${78 + Math.sin(s * 0.35) * 8}%, rgba(255,120,80,0.12), rgba(0,0,0,0) 50%)` }} />
    <AbsoluteFill style={{ backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`, backgroundSize: "90px 90px", opacity: 0.35 }} />
  </AbsoluteFill>;
};

// "PASO N" pill + title (absolute time t)
const StepHead: React.FC<{ n: number; title: string; t: number }> = ({ n, title, t }) => {
  const { f } = useS(); const p = pop(f, t), q = pop(f, t + 0.12);
  return <div style={{ position: "absolute", top: 210, left: 0, width: 1080, textAlign: "center" }}>
    <div style={{ display: "inline-block", transform: `scale(${p})`, background: C.acc, color: "#111", fontFamily: F, fontWeight: 900, fontSize: 46, letterSpacing: "0.12em", padding: "14px 38px", borderRadius: 60 }}>PASO {n}</div>
    <div style={{ marginTop: 28, opacity: q, transform: `translateY(${(1 - q) * 40}px)`, color: C.text, fontFamily: F, fontWeight: 900, fontSize: 84, lineHeight: 1.05, padding: "0 60px" }}>{title}</div>
  </div>;
};

const Card: React.FC<{ x: number; y: number; w: number; t: number; children: React.ReactNode; h?: number; style?: React.CSSProperties }> = ({ x, y, w, h, t, children, style }) => {
  const { f } = useS(); const p = pop(f, t, { damping: 14, stiffness: 160, mass: 0.8 });
  if (p <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: C.card, border: `2px solid ${C.line}`, borderRadius: 34, boxShadow: "0 30px 80px rgba(0,0,0,0.55)", opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 80}px) scale(${0.94 + 0.06 * p})`, boxSizing: "border-box", padding: 36, ...style }}>{children}</div>;
};
const Typed: React.FC<{ text: string; t: number; cps: number; style?: React.CSSProperties }> = ({ text, t, cps, style }) => {
  const { s } = useS(); if (s < t) return null; const n = Math.min(text.length, Math.floor((s - t) * cps));
  return <span style={style}>{text.slice(0, n)}<span style={{ opacity: n < text.length || Math.floor(s * 3) % 2 ? 1 : 0, color: C.acc }}>|</span></span>;
};

// ---------------- STEP 1: ideas list ----------------
const IDEAS = ["El asalto al tren de Kakori", "¿Quién mató a Liaquat Ali Khan?", "La Guerra del Fútbol", "D. B. Cooper: el gran misterio", "Los primeros gigantes del mundo"];
const Step1: React.FC = () => {
  const { s, f } = useS(); const pick = wt(28); // "eliges"
  return <AbsoluteFill><Bg />
    <StepHead n={1} title="10 ideas con gancho" t={6.1} />
    <Card x={90} y={560} w={900} t={wt(20) - 0.1} style={{ padding: "26px 34px", borderRadius: 30, background: "#232733" }}>
      <div style={{ fontFamily: F, fontWeight: 600, fontSize: 38, color: C.soft }}>Tú:</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: C.text }}><Typed text="Dame 10 ideas de temas con gancho" t={wt(20)} cps={32} /></div>
    </Card>
    {IDEAS.map((idea, i) => {
      const at = wt(22) + i * 0.32; const p = pop(f, at); const chosen = i === 4 && s >= pick;
      const hl = interpolate(s, [pick, pick + 0.25], [0, 1], cl);
      return p > 0 ? <div key={i} style={{ position: "absolute", left: 90, top: 820 + i * 128, width: 900, height: 108, borderRadius: 24, boxSizing: "border-box", padding: "0 30px", display: "flex", alignItems: "center", gap: 24,
        background: chosen ? `rgba(255,200,61,${0.15 + 0.85 * hl})` : C.card, border: `2px solid ${chosen ? C.acc : C.line}`, transform: `translateX(${(1 - p) * -120}px) scale(${chosen ? 1 + 0.05 * hl : 1})`, opacity: Math.min(1, p * 1.4) * (s >= pick && !chosen ? 0.45 : 1) }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 40, color: chosen ? "#111" : C.acc, width: 50 }}>{i + 1}</div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 38, color: chosen ? "#111" : C.text }}>{idea}</div>
        {chosen ? <div style={{ marginLeft: "auto", width: 62, height: 62, borderRadius: 31, background: "#111", color: C.acc, fontSize: 40, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, pick + 0.1)})` }}>✓</div> : null}
      </div> : null;
    })}
  </AbsoluteFill>;
};

// ---------------- STEP 2: research + script ----------------
const SOURCES = ["Smithsonian", "Guinness", "History.com", "Nature"];
const Step2: React.FC = () => {
  const { s, f } = useS(); const g = wt(43); // "gancho"
  const sec = Math.min(3, Math.max(0, Math.floor((s - wt(47)) * 3) + 1));
  return <AbsoluteFill><Bg />
    <StepHead n={2} title="Investiga y escribe el guion" t={10.75} />
    <div style={{ position: "absolute", top: 600, left: 0, width: 1080, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18, padding: "0 70px", boxSizing: "border-box" }}>
      {SOURCES.map((src, i) => { const p = pop(f, wt(34) + i * 0.18); return <div key={src} style={{ transform: `scale(${p})`, background: "#232733", border: `2px solid ${C.line}`, color: C.text, fontFamily: F, fontWeight: 800, fontSize: 34, padding: "14px 26px", borderRadius: 40 }}>
        <span style={{ color: C.green }}>● </span>{src}</div>; })}
    </div>
    <Card x={90} y={800} w={900} h={560} t={wt(38) - 0.15}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 30, letterSpacing: "0.14em", color: C.soft, marginBottom: 18 }}>GUION.TXT</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, lineHeight: 1.3, color: C.text, position: "relative" }}>
        <span style={{ background: s >= g ? `rgba(255,200,61,${interpolate(s, [g, g + 0.3], [0, 0.9], cl)})` : "transparent", color: s >= g + 0.15 ? "#111" : C.text, borderRadius: 10, padding: "0 6px" }}>
          <Typed text="Octubre de 1869. Dos hombres cavan un pozo…" t={wt(38)} cps={30} /></span>
        {s >= wt(39) + 0.9 ? <div style={{ color: C.soft, fontWeight: 600, fontSize: 38, marginTop: 18 }}>A un metro de profundidad, la pala golpea algo duro.</div> : null}
      </div>
    </Card>
    {s >= g ? <div style={{ position: "absolute", left: 640, top: 1290, transform: `scale(${pop(f, g)}) rotate(-6deg)`, background: C.acc, color: "#111", fontFamily: F, fontWeight: 900, fontSize: 40, padding: "16px 28px", borderRadius: 20, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
      GANCHO {s >= wt(47) ? `0-${sec}s` : ""}</div> : null}
  </AbsoluteFill>;
};

// ---------------- STEP 3: images + prompts ----------------
const IMGS = ["14_granja_pozo", "03_botica_cajones", "10_gigante_cardiff", "05_goliat_grabado", "07_patagones_grabado", "13_robert_wadlow"];
const Step3: React.FC = () => {
  const { s, f } = useS();
  return <AbsoluteFill><Bg />
    <StepHead n={3} title="Imágenes y prompts" t={17.75} />
    {IMGS.map((im, i) => { const p = pop(f, wt(54) - 0.1 + i * 0.13); const col = i % 3, row = Math.floor(i / 3);
      return p > 0 ? <Img key={im} src={staticFile(`claude-viral/${im}.jpg`)} style={{ position: "absolute", left: 90 + col * 306, top: 560 + row * 250, width: 288, height: 230, objectFit: "cover", borderRadius: 22, border: `3px solid ${C.line}`, transform: `scale(${p}) rotate(${(i % 2 ? 1 : -1) * 2 * (1 - p)}deg)`, boxShadow: "0 18px 40px rgba(0,0,0,0.5)" }} /> : null; })}
    <Card x={90} y={1100} w={900} h={360} t={wt(60) - 0.15}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 30, letterSpacing: "0.14em", color: C.soft, marginBottom: 14 }}>PROMPT</div>
      <div style={{ fontFamily: F, fontWeight: 600, fontSize: 36, lineHeight: 1.35, color: C.text }}>
        <Typed text="Foto de prensa de 1930 en blanco y negro, botica antigua con cajones de madera, grano de película…" t={wt(60)} cps={34} /></div>
    </Card>
    {s >= wt(64) ? <div style={{ position: "absolute", left: 760, top: 1060, transform: `scale(${pop(f, wt(64))}) rotate(8deg)`, background: C.acc, color: "#111", fontFamily: F, fontWeight: 900, fontSize: 42, padding: "12px 26px", borderRadius: 18 }}>IA</div> : null}
  </AbsoluteFill>;
};

// ---------------- STEP 5: real footage from the giants video ----------------
const CHIPS = [{ t: wt(81), x: "MAPAS" }, { t: wt(82), x: "ANIMACIONES" }, { t: wt(83), x: "EFECTOS DE SONIDO" }, { t: wt(86), x: "SINCRONIZADO" }];
const G = [[26.85, 29.52], [29.52, 30.19], [30.19, 31.11], [31.11, 32.35], [32.35, 35.3]];
const Step5: React.FC = () => {
  const { s, f } = useS();
  const k = G.findIndex(([a, b]) => s >= a && s < b);
  const enter = pop(f, 26.9, { damping: 15, stiffness: 140, mass: 0.8 });
  const zoom = 1 + (s - 26.85) * 0.006;
  return <AbsoluteFill><Bg />
    <StepHead n={5} title="Claude monta todo" t={26.95} />
    <div style={{ position: "absolute", left: 40, top: 640, width: 1000, height: 563, borderRadius: 30, overflow: "hidden", border: `4px solid ${C.acc}`, boxShadow: "0 40px 100px rgba(0,0,0,0.7)", transform: `scale(${(0.85 + 0.15 * enter) * zoom})`, opacity: enter }}>
      {G.map(([a, b], i) => <Sequence key={i} from={Math.round((a - SEG.s5[0]) * FPS)} durationInFrames={Math.round((b - a) * FPS)} layout="none">
        <OffthreadVideo src={staticFile(`claude-viral/g${i}.mp4`)} muted style={{ width: 1000, height: 563, objectFit: "cover" }} />
      </Sequence>)}
      {k >= 0 ? <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: interpolate(s, [G[k][0], G[k][0] + 0.12], [0.35, 0], cl) }} /> : null}
    </div>
    <div style={{ position: "absolute", top: 1250, left: 0, width: 1080, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, padding: "0 60px", boxSizing: "border-box" }}>
      {CHIPS.map((c) => { const p = pop(f, c.t); return p > 0 ? <div key={c.x} style={{ transform: `scale(${p})`, background: "#232733", border: `2px solid ${C.acc}`, color: C.text, fontFamily: F, fontWeight: 900, fontSize: 36, padding: "14px 26px", borderRadius: 40 }}>✓ {c.x}</div> : null; })}
    </div>
  </AbsoluteFill>;
};

// ---------------- face segments ----------------
const Face: React.FC<{ a: number; b: number; src0: number; punch?: number[] }> = ({ a, b, src0, punch = [] }) => {
  const { s } = useS();
  let z = 1.0 + ((s - a) / (b - a)) * 0.07;
  for (const p of punch) z += interpolate(s, [p - 0.05, p + 0.1, p + 0.8], [0, 0.08, 0.06], cl);
  return <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 35%" }}>
      <OffthreadVideo src={staticFile("claude-viral/face.mp4")} startFrom={Math.round(src0 * FPS)} muted style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 65% at 50% 40%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)" }} />
  </AbsoluteFill>;
};
const Step4Badge: React.FC = () => {
  const { f } = useS(); const p = pop(f, 23.95), q = pop(f, wt(68));
  return <>
    <div style={{ position: "absolute", top: 200, left: 0, width: 1080, textAlign: "center" }}>
      <div style={{ display: "inline-block", transform: `scale(${p})`, background: C.acc, color: "#111", fontFamily: F, fontWeight: 900, fontSize: 46, letterSpacing: "0.12em", padding: "14px 38px", borderRadius: 60 }}>PASO 4</div>
    </div>
    <div style={{ position: "absolute", left: 790, top: 1020, transform: `scale(${q})`, width: 170, height: 170, borderRadius: 85, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
      <svg width={80} height={100} viewBox="0 0 80 100"><rect x={24} y={6} width={32} height={56} rx={16} fill="#fff" /><path d="M12,44 Q12,76 40,76 Q68,76 68,44" stroke="#fff" strokeWidth={7} fill="none" /><line x1={40} y1={76} x2={40} y2={94} stroke="#fff" strokeWidth={7} /></svg>
    </div>
  </>;
};
const CTA: React.FC = () => {
  const { s, f } = useS(); const sub = wt(101), com = wt(102);
  const p = pop(f, sub - 0.35), click = interpolate(s, [sub, sub + 0.08, sub + 0.2], [1, 0.9, 1], cl), done = s >= sub + 0.1;
  const cur = interpolate(s, [sub - 0.35, sub], [1, 0], { ...cl, easing: Easing.out(Easing.cubic) });
  const q = pop(f, com);
  return <>
    {p > 0 ? <div style={{ position: "absolute", left: 540, top: 1180, transform: `translateX(-50%) scale(${p * click})`, background: done ? "#2b2b2b" : C.red, color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 54, padding: "26px 56px", borderRadius: 70, boxShadow: "0 24px 60px rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>
      {done ? "✓ SUSCRITO" : "SUSCRÍBETE"}</div> : null}
    {p > 0 && s < sub + 0.6 ? <svg width={90} height={110} style={{ position: "absolute", left: 650 + cur * 160, top: 1250 + cur * 200 }} viewBox="0 0 90 110"><path d="M10,6 L10,86 L30,68 L44,100 L58,94 L44,62 L72,62 Z" fill="#fff" stroke="#111" strokeWidth={5} strokeLinejoin="round" /></svg> : null}
    {q > 0 ? <div style={{ position: "absolute", left: 120, top: 1000, transform: `scale(${q}) rotate(-4deg)`, transformOrigin: "0% 100%", background: "#fff", color: "#111", fontFamily: F, fontWeight: 900, fontSize: 46, padding: "22px 34px", borderRadius: "36px 36px 36px 6px", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>COMENTA</div> : null}
  </>;
};

// ---------------- captions (word-by-word, 3-word groups) ----------------
const Captions: React.FC = () => {
  const { s } = useS();
  const gi = D.groups.findIndex((g) => s >= W[g[0]].t - 0.05 && s < (D.groups[D.groups.indexOf(g) + 1] ? W[D.groups[D.groups.indexOf(g) + 1][0]].t - 0.05 : W[g[g.length - 1]].e + 0.4));
  if (gi < 0) return null; const g = D.groups[gi];
  const onCard = (s >= SEG.s1[0] && s < SEG.s3[1]) || (s >= SEG.s5[0] && s < SEG.s5[1]);
  const inP = interpolate(s, [W[g[0]].t - 0.05, W[g[0]].t + 0.08], [0.85, 1], cl);
  return <div style={{ position: "absolute", left: 60, right: 60, top: onCard ? 1560 : 1420, textAlign: "center", transform: `scale(${inP})` }}>
    {g.map((i) => { const on = s >= W[i].t - 0.03; const cur = on && (i === g[g.length - 1] || s < W[i + 1].t - 0.03);
      const bump = cur ? interpolate(s, [W[i].t - 0.03, W[i].t + 0.07], [1.18, 1.08], cl) : 1;
      return <span key={i} style={{ display: "inline-block", margin: "0 20px", fontFamily: F, fontWeight: 900, fontSize: 92, lineHeight: 1.1, color: cur ? C.acc : "#fff", opacity: on ? 1 : 0.55, transform: `scale(${bump})`,
        WebkitTextStroke: "3px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.85), 0 10px 30px rgba(0,0,0,0.6)" }}>{W[i].w}</span>; })}
  </div>;
};

// ---------------- transitions + progress bar ----------------
const Transition: React.FC = () => {
  const { s } = useS(); let fl = 0;
  for (const c of CUTS) fl = Math.max(fl, interpolate(s, [c - 0.04, c, c + 0.16], [0, 0.5, 0], cl));
  return fl > 0 ? <AbsoluteFill style={{ background: "#fff", opacity: fl * 0.5 }} /> : null;
};
const Punch: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { s } = useS(); let z = 1, bl = 0;
  for (const c of CUTS) { const k = interpolate(s, [c, c + 0.22], [1, 0], { ...cl, easing: Easing.out(Easing.cubic) }); if (s >= c && k > 0) { z += 0.06 * k; bl = Math.max(bl, 6 * k); } }
  return <AbsoluteFill style={{ transform: `scale(${z})`, filter: bl > 0.3 ? `blur(${bl.toFixed(1)}px)` : undefined }}>{children}</AbsoluteFill>;
};
const Progress: React.FC = () => { const { s } = useS(); return <div style={{ position: "absolute", left: 0, top: 0, height: 10, width: `${(s / D.dur) * 100}%`, background: C.acc }} />; };

const seq = (a: number, b: number) => ({ from: Math.round(a * FPS), durationInFrames: Math.round((b - a) * FPS) });
export const ClaudeViral: React.FC = () => {
  return <AbsoluteFill style={{ background: C.bg }}>
    <Punch>
      <Sequence {...seq(SEG.f1[0], SEG.f1[1])}><AbsOffset a={SEG.f1[0]}><Face a={SEG.f1[0]} b={SEG.f1[1]} src0={0.2} punch={[wt(14)]} /></AbsOffset></Sequence>
      <Sequence {...seq(SEG.s1[0], SEG.s1[1])}><AbsOffset a={SEG.s1[0]}><Step1 /></AbsOffset></Sequence>
      <Sequence {...seq(SEG.s2[0], SEG.s2[1])}><AbsOffset a={SEG.s2[0]}><Step2 /></AbsOffset></Sequence>
      <Sequence {...seq(SEG.s3[0], SEG.s3[1])}><AbsOffset a={SEG.s3[0]}><Step3 /></AbsOffset></Sequence>
      <Sequence {...seq(SEG.f2[0], SEG.f2[1])}><AbsOffset a={SEG.f2[0]}><Face a={SEG.f2[0]} b={SEG.f2[1]} src0={9.0} /><Step4Badge /></AbsOffset></Sequence>
      <Sequence {...seq(SEG.s5[0], SEG.s5[1])}><AbsOffset a={SEG.s5[0]}><Step5 /></AbsOffset></Sequence>
      <Sequence {...seq(SEG.f3[0], SEG.f3[1])}><AbsOffset a={SEG.f3[0]}><Face a={SEG.f3[0]} b={SEG.f3[1]} src0={19.0} punch={[wt(101)]} /><CTA /></AbsOffset></Sequence>
    </Punch>
    <Captions />
    <Transition />
    <Progress />
    <Audio src={staticFile("claude-viral/mix.wav")} />
  </AbsoluteFill>;
};

const AbsOffset: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => <AbsCtx.Provider value={a}>{children}</AbsCtx.Provider>;

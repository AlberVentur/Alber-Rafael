// Ilustraciones propias de las 6 opciones, dibujadas en Canvas con el sistema de personajes de la skill
// (Pen + bodyFront: cabeza de frijol, contorno ciruela, sombreado pintado). Lienzo 860 x 560.
import { Pen, bodyFront, Outfit, SKINS } from "../zanzibar/toon";

export const CW = 860, CH = 560;
const KID: Outfit = { jacket: "#2fb3b8", pants: "#3a4a8a", boots: "#3a2a1a", hat: "cap", cap: "#ff8a1a", skin: SKINS[0] };
const KID2: Outfit = { jacket: "#e8323a", pants: "#2a2a34", boots: "#3a2a1a", hat: "hair", hair: "#5a3b2a", skin: SKINS[1] };
const INK = "#241726";

/** dibuja a un personaje de 600x1000 en (x, y=pies) con escala s */
const kid = (p: Pen, o: Outfit, x: number, y: number, s: number, opts: Parameters<typeof bodyFront>[2]) => {
  const g = p.g; g.save(); g.translate(x - 300 * s, y - 975 * s); g.scale(s, s); bodyFront(new Pen(g), o, { light: -2.1, seed: 3, ...opts }); g.restore();
};
const bg = (g: CanvasRenderingContext2D, top: string, bot: string, horizon = 0.62) => {
  const gr = g.createLinearGradient(0, 0, 0, CH * horizon); gr.addColorStop(0, top); gr.addColorStop(1, "#ffffff"); g.fillStyle = gr; g.fillRect(0, 0, CW, CH * horizon);
  g.fillStyle = bot; g.fillRect(0, CH * horizon, CW, CH);
};
const bubble = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, txt: string, size = 40, tail: [number, number] | null = null) => {
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 26); g.fill(); g.stroke();
  if (tail) { g.beginPath(); g.moveTo(x - 14, y + h / 2 - 3); g.lineTo(tail[0], tail[1]); g.lineTo(x + 14, y + h / 2 - 3); g.closePath(); g.fill(); g.stroke(); g.fillRect(x - 12, y + h / 2 - 8, 24, 8); }
  g.fillStyle = INK; g.font = `bold ${size}px Arial Rounded MT Bold, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, x, y + 2);
};
const cloud = (g: CanvasRenderingContext2D, x: number, y: number, s: number) => { g.fillStyle = "#ffffff"; for (const [dx, dy, r] of [[0, 0, 34], [36, -14, 40], [76, 0, 32], [38, 10, 34]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 6.3); g.fill(); } };

/** perro de caricatura de perfil */
const dog = (g: CanvasRenderingContext2D, x: number, y: number, s: number) => {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = "#c88a4a";
  g.beginPath(); g.ellipse(0, -70, 90, 52, 0, 0, 6.3); g.fill(); g.stroke();
  for (const lx of [-60, -30, 40, 70]) { g.beginPath(); g.roundRect(lx - 12, -40, 24, 50, 10); g.fill(); g.stroke(); }
  g.beginPath(); g.ellipse(95, -125, 52, 46, 0, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = "#7a4a2a"; g.beginPath(); g.ellipse(70, -150, 18, 40, -0.4, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(112, -132, 7, 0, 6.3); g.fill(); g.beginPath(); g.arc(146, -118, 11, 0, 6.3); g.fill();
  g.lineWidth = 5; g.beginPath(); g.arc(118, -100, 14, 0.2, 2.6); g.stroke();
  g.strokeStyle = "#c88a4a"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(-88, -86); g.quadraticCurveTo(-130, -130, -118, -160); g.stroke();
  g.restore();
};
const bird = (g: CanvasRenderingContext2D, x: number, y: number, s: number) => {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 6; g.strokeStyle = INK; g.fillStyle = "#3f6fd8";
  g.beginPath(); g.ellipse(0, 0, 40, 30, 0, 0, 6.3); g.fill(); g.stroke(); g.beginPath(); g.arc(34, -22, 20, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = "#f2a72e"; g.beginPath(); g.moveTo(52, -26); g.lineTo(72, -20); g.lineTo(52, -14); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(38, -26, 4, 0, 6.3); g.fill();
  g.fillStyle = "#2a52b0"; g.beginPath(); g.ellipse(-8, -6, 26, 14, -0.5, 0, 6.3); g.fill(); g.stroke(); g.restore();
};
const dragon = (g: CanvasRenderingContext2D, x: number, y: number, s: number) => {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 7; g.strokeStyle = INK;
  g.fillStyle = "#7ac24a"; // alas
  for (const d of [-1, 1]) { g.beginPath(); g.moveTo(0, -120); g.lineTo(d * 150, -230); g.lineTo(d * 120, -150); g.lineTo(d * 160, -130); g.lineTo(d * 40, -90); g.closePath(); g.fillStyle = "#5aa83a"; g.fill(); g.stroke(); }
  g.fillStyle = "#7ac24a"; g.beginPath(); g.ellipse(0, -80, 80, 90, 0, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = "#f4e08a"; g.beginPath(); g.ellipse(0, -60, 46, 60, 0, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = "#7ac24a"; g.beginPath(); g.ellipse(0, -200, 64, 54, 0, 0, 6.3); g.fill(); g.stroke();
  for (const d of [-1, 1]) { g.fillStyle = "#f4e08a"; g.beginPath(); g.moveTo(d * 30, -246); g.lineTo(d * 44, -290); g.lineTo(d * 54, -238); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(d * 24, -210, 16, 18, 0, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(d * 26, -206, 7, 0, 6.3); g.fill(); }
  g.lineWidth = 5; g.beginPath(); g.arc(0, -184, 22, 0.3, 2.8); g.stroke();
  g.fillStyle = "#ff7a1a"; g.beginPath(); g.moveTo(60, -186); g.quadraticCurveTo(110, -210, 130, -180); g.quadraticCurveTo(110, -170, 120, -150); g.quadraticCurveTo(90, -170, 60, -176); g.fill(); // llamita
  g.fillStyle = "#7ac24a"; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(d * 50, 0, 30, 18, 0, 0, 6.3); g.fill(); g.stroke(); }
  g.restore();
};
const robot = (g: CanvasRenderingContext2D, x: number, y: number, s: number, t: number) => {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 7; g.strokeStyle = INK;
  g.fillStyle = "#9aa8b8"; g.beginPath(); g.roundRect(-70, -260, 140, 110, 20); g.fill(); g.stroke();
  g.fillStyle = "#2fb3b8"; for (const d of [-1, 1]) { g.beginPath(); g.arc(d * 32, -210, 18, 0, 6.3); g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(0, -260); g.lineTo(0, -300); g.stroke(); g.fillStyle = "#e8323a"; g.beginPath(); g.arc(0, -305, 12, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = "#b8c4d0"; g.beginPath(); g.roundRect(-80, -150, 160, 140, 20); g.fill(); g.stroke();
  g.fillStyle = "#f2a72e"; g.beginPath(); g.arc(0, -80, 22, 0, 6.3); g.fill(); g.stroke();
  for (const d of [-1, 1]) { g.beginPath(); g.roundRect(d * 40 - 18, -10, 36, 10, 6); g.stroke(); g.beginPath(); g.moveTo(d * 40, -10); g.lineTo(d * 40, 0); g.stroke(); }
  g.lineWidth = 18; g.strokeStyle = "#9aa8b8"; g.lineCap = "round"; g.beginPath(); g.moveTo(-80, -130); g.lineTo(-150, -60 + 10 * Math.sin(t * 6)); g.stroke(); g.beginPath(); g.moveTo(80, -130); g.lineTo(150, -190); g.stroke();
  g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = "#c8904e"; g.beginPath(); g.moveTo(-150, -60); g.lineTo(-150, 10); g.stroke(); g.fillStyle = "#f2c230"; g.beginPath(); g.moveTo(-180, 10); g.lineTo(-120, 10); g.lineTo(-110, 40); g.lineTo(-190, 40); g.closePath(); g.fill(); g.stroke(); // escoba
  g.fillStyle = "#e8323a"; g.fillRect(130, -240, 60, 16); g.strokeRect(130, -240, 60, 16); g.fillStyle = "#3f6fd8"; g.fillRect(126, -224, 66, 16); g.strokeRect(126, -224, 66, 16); g.fillStyle = "#4caf50"; g.fillRect(132, -208, 56, 16); g.strokeRect(132, -208, 56, 16); // libros
  g.restore();
};
const sock = (g: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => {
  g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-14, -40); g.lineTo(14, -40); g.lineTo(14, 8); g.quadraticCurveTo(40, 10, 40, 26); g.quadraticCurveTo(40, 40, 14, 40); g.lineTo(-14, 40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillRect(-14, -40, 28, 12); g.strokeRect(-14, -40, 28, 12); g.restore();
};

export type Opcion = { id: string; texto: string; draw: (g: CanvasRenderingContext2D, t: number) => void };
export const OPCIONES: Record<string, Opcion> = {
  animales: { id: "animales", texto: "HABLAR CON LOS ANIMALES", draw: (g, t) => {
    bg(g, "#8fd0ff", "#7ac24a"); cloud(g, 80, 80, 0.9); cloud(g, 620, 60, 0.7);
    kid(new Pen(g), KID, 250, 520, 0.46, { mode: "stand", expr: "grin", wave: (Math.sin(t * 6) + 1) / 2 });
    dog(g, 560, 520, 0.95); bird(g, 700, 170, 1.0);
    bubble(g, 640, 250, 160, 70, "¡GUAU!", 36, [610, 300]); bubble(g, 330, 110, 170, 70, "¡Hola!", 38, [290, 150]);
  } },
  idiomas: { id: "idiomas", texto: "HABLAR TODOS LOS IDIOMAS", draw: (g, t) => {
    bg(g, "#ffd28a", "#e8c45a"); kid(new Pen(g), KID2, 430, 540, 0.48, { mode: "stand", expr: "laugh" });
    const words = ["Hola", "Hello", "Bonjour", "Ciao", "Olá", "Hallo", "Привет", "你好"];
    words.forEach((w, i) => { const a = (i / words.length) * Math.PI * 2 + t * 0.3, x = 430 + Math.cos(a) * 320, y = 260 + Math.sin(a) * 170; bubble(g, x, y, 40 + w.length * 26, 66, w, 34); });
  } },
  dragon: { id: "dragon", texto: "UN DRAGÓN DE MASCOTA", draw: (g, t) => {
    bg(g, "#9fd8ff", "#8a5a3a", 0.75); cloud(g, 60, 90, 1); cloud(g, 640, 120, 0.8);
    dragon(g, 560, 470 + 8 * Math.sin(t * 4), 1.15); kid(new Pen(g), KID, 230, 540, 0.46, { mode: "stand", expr: "grin", wave: (Math.sin(t * 6) + 1) / 2 });
  } },
  robot: { id: "robot", texto: "UN ROBOT QUE HAGA TUS TAREAS", draw: (g, t) => {
    bg(g, "#e8dcc0", "#c8904e", 0.72); g.fillStyle = "#3f6fd8"; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(80, 380, 320, 110, 30); g.fill(); g.stroke(); // sofá
    kid(new Pen(g), KID2, 240, 520, 0.42, { mode: "sit", expr: "smile_closed" }); robot(g, 600, 520, 1.15, t);
    bubble(g, 260, 120, 150, 64, "Zzz…", 36, [250, 170]);
  } },
  pizza: { id: "pizza", texto: "COMER UNA PIZZA DE CALCETINES SUCIOS", draw: (g, t) => {
    bg(g, "#d8f0b0", "#8a5a3a", 0.7);
    const cx = 560, cy = 360; g.fillStyle = "#e8b04a"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, 190, 0, 6.3); g.fill(); g.stroke();
    g.fillStyle = "#e85a3a"; g.beginPath(); g.arc(cx, cy, 160, 0, 6.3); g.fill(); g.fillStyle = "#f6e08a"; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(cx + Math.cos(k * 2.4) * 100, cy + Math.sin(k * 1.7) * 90, 30, 0, 6.3); g.fill(); }
    ["#f4f2ec", "#9aa8b8", "#d84aa8", "#4caf50", "#f2a72e"].forEach((c, k) => sock(g, cx + Math.cos(k * 1.26) * 95, cy + Math.sin(k * 1.26) * 85, k, c));
    g.strokeStyle = "#5a8a2a"; g.lineWidth = 8; g.lineCap = "round"; for (let k = 0; k < 4; k++) { g.beginPath(); const x0 = cx - 120 + k * 80, y0 = 150 - 10 * Math.sin(t * 5 + k); g.moveTo(x0, y0); g.bezierCurveTo(x0 - 20, y0 - 30, x0 + 20, y0 - 50, x0, y0 - 90); g.stroke(); } // ¡qué olor!
    kid(new Pen(g), KID, 200, 540, 0.44, { mode: "stand", expr: "pained" });
  } },
  seguirme: { id: "seguirme", texto: "SEGUIRME AHORA MISMO", draw: (g, t) => {
    bg(g, "#ffd8e8", "#f6b0c8", 0.7);
    for (let k = 0; k < 7; k++) { const x = 100 + k * 110, y = 120 + 30 * Math.sin(t * 3 + k); g.fillStyle = "#e8323a"; g.beginPath(); g.moveTo(x, y + 18); g.bezierCurveTo(x - 30, y - 6, x - 14, y - 30, x, y - 12); g.bezierCurveTo(x + 14, y - 30, x + 30, y - 6, x, y + 18); g.fill(); }
    const pulse = 1 + 0.05 * Math.sin(t * 8);
    g.save(); g.translate(560, 330); g.scale(pulse, pulse); g.fillStyle = "#e8323a"; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(-190, -70, 380, 140, 70); g.fill(); g.stroke();
    g.fillStyle = "#ffffff"; g.font = "bold 70px Arial Rounded MT Bold, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("SEGUIR", 0, 4); g.restore();
    g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(640, 380); g.lineTo(640, 450); g.lineTo(656, 434); g.lineTo(670, 464); g.lineTo(682, 458); g.lineTo(668, 428); g.lineTo(692, 428); g.closePath(); g.fill(); g.stroke();
    kid(new Pen(g), KID2, 200, 540, 0.46, { mode: "stand", expr: "laugh", wave: (Math.sin(t * 7) + 1) / 2 });
  } },
};

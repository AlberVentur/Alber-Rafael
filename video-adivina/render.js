// Renderiza el Short cuadro por cuadro en Chromium y lo manda a FFmpeg.
// Uso: node render.js                      -> salida/video.mp4
//      node render.js --prueba 3 12.5      -> salida/prueba_3.png, ...
//      node render.js --procesos 4         -> reparte el trabajo en 4 partes
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');

const args = process.argv.slice(2);
const plan = JSON.parse(fs.readFileSync('salida/plan.json', 'utf8'));
const FPS = plan.fps, N = Math.round(plan.dur * FPS);

async function pagina() {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve('web/index.html'));
  await p.evaluate(pl => window.cargar(pl), plan);
  return { b, p };
}
const cuadro = (p, t, tipo = 'jpeg') => p.evaluate(t => window.renderAt(t), t)
  .then(() => p.screenshot({ type: tipo, quality: tipo === 'jpeg' ? 92 : undefined, clip: { x: 0, y: 0, width: 1080, height: 1920 } }));

async function parte(a, b, salida) {
  const { b: nav, p } = await pagina();
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', salida], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = a; i < b; i++) {
    const img = await cuadro(p, i / FPS);
    if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
    if ((i - a) % 150 === 0) console.log(`  ${salida}: ${i - a}/${b - a} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await nav.close();
}

(async () => {
  if (args[0] === '--prueba') {
    const { b, p } = await pagina();
    for (const s of args.slice(1)) fs.writeFileSync(`salida/prueba_${s}.png`, await cuadro(p, +s, 'png'));
    await b.close(); return;
  }
  if (args[0] === '--rango') return parte(+args[1], +args[2], args[3]);
  const n = args[0] === '--procesos' ? +args[1] : 1;
  const cortes = Array.from({ length: n + 1 }, (_, k) => Math.round(N * k / n));
  const partes = cortes.slice(0, -1).map((_, k) => path.resolve(`salida/_parte${k}.mp4`));
  await Promise.all(partes.map((s, k) => new Promise((ok, mal) => {
    const h = spawn(process.execPath, [__filename, '--rango', cortes[k], cortes[k + 1], s], { stdio: 'inherit' });
    h.on('close', c => c ? mal(new Error('parte ' + k)) : ok());
  })));
  fs.writeFileSync('salida/_partes.txt', partes.map(p => `file '${p}'\n`).join(''));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'salida/_partes.txt', '-i', 'salida/audio.wav',
    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'salida/video.mp4']);
  partes.forEach(p => fs.unlinkSync(p)); fs.unlinkSync('salida/_partes.txt');
  console.log('Listo: salida/video.mp4');
})();

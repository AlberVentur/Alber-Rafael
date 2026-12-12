// Renderiza la escena 3D (three.js) en Chromium sin ventana y manda cada fotograma a FFmpeg.
// Uso: node motor/render3d.js plan.json salida.mp4 voces.wav
//      node motor/render3d.js plan.json carpeta --prueba 1.5 8 20   (solo PNG)
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const { once } = require('events');
const { chromium } = require('playwright');

//      node motor/render3d.js plan.json parte.mp4 - --rango 0 900   (solo imagen, fotogramas 0..899)
const args = process.argv.slice(2);
const [planRuta, salida, wav] = args;
const plan = JSON.parse(fs.readFileSync(planRuta, 'utf8'));
const iP = args.indexOf('--prueba'), iR = args.indexOf('--rango');
const prueba = iP >= 0 ? args.slice(iP + 1).map(Number) : null;
const rango = iR >= 0 ? [Number(args[iR + 1]), Number(args[iR + 2])] : null;
const WEB = path.join(__dirname, 'web');
const THREE = path.dirname(require.resolve('three'));
const ADDONS = path.join(THREE, '..', 'examples', 'jsm');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript' };

const servidor = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const f = url.startsWith('/three/') ? path.join(THREE, url.slice(7)) : url.startsWith('/addons/') ? path.join(ADDONS, url.slice(8))
    : path.join(WEB, url === '/' ? 'index.html' : url);
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' }); res.end(d);
  });
});

(async () => {
  await new Promise(r => servidor.listen(0, '127.0.0.1', r));
  const navegador = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await navegador.newPage({ viewport: { width: plan.W, height: plan.H } });
  page.on('pageerror', e => console.error('Error en la escena:', e.message));
  page.on('console', m => m.type() === 'error' && console.error('consola:', m.text()));
  await page.goto(`http://127.0.0.1:${servidor.address().port}/?lugar=${encodeURIComponent(plan.lugar || 'autobus')}`);
  await page.waitForFunction(() => window.listo === true);
  await page.evaluate(p => window.iniciar(p), plan);
  await page.evaluate(() => document.fonts.ready);

  const foto = async (t, tipo) => {
    await page.evaluate(t => window.renderAt(t), t);
    return page.screenshot(tipo === 'png' ? { type: 'png' } : { type: 'jpeg', quality: 93 });
  };

  if (prueba) {
    for (const t of prueba) fs.writeFileSync(path.join(salida, `prueba3d_${t}.png`), await foto(t, 'png'));
  } else {
    const entrada = ['-nostdin', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(plan.fps), '-c:v', 'mjpeg', '-i', '-'];
    const video = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(plan.fps)];
    const ff = spawn('ffmpeg', rango
      ? [...entrada, ...video, salida]
      : [...entrada, '-i', wav, '-map', '0:v', '-map', '1:a', ...video, '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', salida],
      { stdio: ['pipe', 'inherit', 'inherit'] });
    const n = Math.round(plan.duracion * plan.fps), t0 = Date.now();
    const [a, b] = rango || [0, n];
    for (let i = a; i < Math.min(b, n); i++) {
      if (!ff.stdin.write(await foto(i / plan.fps))) await once(ff.stdin, 'drain');
      if ((i - a) % (plan.fps * 5) === 0) console.log(`    ${rango ? `[parte ${a}-${b}] ` : ''}${(i / plan.fps).toFixed(1)}/${plan.duracion.toFixed(1)} s  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    }
    ff.stdin.end();
    const [codigo] = await once(ff, 'close');
    if (codigo !== 0) { console.error('FFmpeg falló'); process.exitCode = 1; }
  }
  await navegador.close(); servidor.close();
})().catch(e => { console.error(e); process.exit(1); });

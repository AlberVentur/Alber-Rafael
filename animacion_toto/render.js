const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname;
const [, , mode = 'test', a = '0', b = '240'] = process.argv;
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); return res.end(); }
    const ext = p.split('.').pop().toLowerCase(); const ct = { js: 'text/javascript', json: 'application/json', gltf: 'model/gltf+json', glb: 'model/gltf-binary', bin: 'application/octet-stream', png: 'image/png', jpg: 'image/jpeg', html: 'text/html' }[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': ct }); res.end(d); });
}).listen(+(process.env.PORT || 8765), async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: +(process.env.VW || 720), height: +(process.env.VH || 1280) } });
  page.on('console', m => console.log('page:', m.text())); page.on('pageerror', e => console.log('ERR', e.message));
  await page.goto('http://localhost:' + (process.env.PORT || 8765) + '/' + (process.env.PAGE || 'index.html'));
  await page.waitForFunction('window.ready === true', null, { timeout: 60000 });
  const outDir = path.join(root, mode === 'test' ? 'test' : (process.env.OUT || 'frames')); fs.mkdirSync(outDir, { recursive: true });
  const times = mode === 'test' ? (process.env.TIMES ? process.env.TIMES.split(',').map(Number) : [1]) : null;
  const list = times ? times.map((t, i) => [t, `t_${t}.jpg`]) : Array.from({ length: +b - +a }, (_, i) => [(+a + i) / (+(process.env.FPS || 24)), `f_${String(+a + i).padStart(4, '0')}.jpg`]);
  for (const [t, name] of list) {
    const st = Date.now();
    const url = await page.evaluate(t => window.renderAt(t), t);
    fs.writeFileSync(path.join(outDir, name), Buffer.from(url.split(',')[1], 'base64'));
    if (times || (+name.slice(2, 6)) % 30 === 0) console.log(name, Date.now() - st, 'ms');
  }
  await browser.close(); server.close();
});

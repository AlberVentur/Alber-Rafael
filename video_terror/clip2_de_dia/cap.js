const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const frames = process.argv[2] === 'test' ? [60, 100, 130, 150, 200, 230, 270, 290] : [...Array(300).keys()];
  fs.mkdirSync('fr', { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('console', m => console.log('page:', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8765/escena.html'); await p.waitForFunction('window.READY', null, { timeout: 120000 });
  await p.evaluate(a => window.AMP = a, JSON.parse(fs.readFileSync('amp.json')));
  for (const i of frames) {
    const d = await p.evaluate(t => { renderAt(t); return document.querySelector('canvas').toDataURL('image/png'); }, i / 30);
    fs.writeFileSync(`fr/${String(i).padStart(4, '0')}.png`, Buffer.from(d.split(',')[1], 'base64'));
    if (i % 30 == 0) console.log('frame', i);
  }
  await b.close();
})();

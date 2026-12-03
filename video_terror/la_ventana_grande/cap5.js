// uso: node cap5.js test | node cap5.js <desde> <hasta> (cuadros)
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const TL = JSON.parse(fs.readFileSync('timeline.json')); const FPS = 24;
  let frames;
  if (process.argv[2] === 'test') frames = TL.shots.map(s => Math.round((s.start + s.dur * (s.id.includes('turn') || s.id==='cctv_emerge' ? 0.92 : 0.6)) * FPS));
  else { const a = +process.argv[2], b = +process.argv[3]; frames = []; for (let i = a; i < b; i++) frames.push(i); }
  const dir = process.argv[2] === 'test' ? 'test' : 'fr'; fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8766/motor.html'); await p.waitForFunction('window.READY', null, { timeout: 180000 });
  await p.evaluate(([tl, amp]) => { window.TL = tl; window.AMP = amp; }, [TL, JSON.parse(fs.readFileSync('amp.json'))]);
  for (const i of frames) {
    const f = `${dir}/${String(i).padStart(5, '0')}.jpg`;
    if (dir === 'fr' && fs.existsSync(f)) continue;
    const d = await p.evaluate(t => { const id = renderAt(t); if (id === 'skip') return null; return document.querySelector('canvas').toDataURL('image/jpeg', 0.92); }, i / FPS);
    if (d) fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
    if (i % 240 === 0) console.log('frame', i);
  }
  await b.close();
})();

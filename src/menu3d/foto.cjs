// Foto de la portada (assets/portada-ruina.webp): se ve mientras carga el 3D y lo sustituye si el equipo no puede.
// Uso, con el servidor local en marcha: node src/menu3d/foto.cjs && python build.py
const { chromium } = require('../../tests/node_modules/playwright-core'),
  fs = require('fs'),
  path = require('path');
(async () => {
  const b = await chromium.launch({
      channel: 'msedge',
      headless: false,
      args: ['--use-angle=d3d11', '--force_high_performance_gpu', '--ignore-gpu-blocklist', '--window-position=-2400,0'],
    }),
    p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('http://localhost:8123/?menu=alta');
  await p.waitForFunction('window.M3&&M3.ok');
  const d = await p.evaluate(() => {
    M3.stop = 1;
    M3.run(330);
    M3.draw();
    return document.querySelector('#tart canvas').toDataURL('image/webp', 0.62);
  });
  const o = path.join(__dirname, '../../assets/portada-ruina.webp');
  fs.writeFileSync(o, Buffer.from(d.split(',')[1], 'base64'));
  console.log('portada-ruina.webp', (fs.statSync(o).size / 1e3).toFixed(0), 'KB');
  await b.close();
})();

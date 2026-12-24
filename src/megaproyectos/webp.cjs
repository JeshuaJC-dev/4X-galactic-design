// Recorta las cuatro etapas de cada megaproyecto con el mismo marco y las guarda en assets: node src/megaproyectos/webp.cjs carpeta [claves] [lado]
const { chromium } = require('../../tests/node_modules/playwright-core'),
  fs = require('fs'),
  path = require('path');
(async () => {
  const b = await chromium.launch({ channel: process.env.CANAL || 'msedge' }),
    p = await b.newPage(),
    d = process.argv[2],
    N = +process.argv[4] || 480;
  let tot = 0;
  for (const k of (process.argv[3] || 'matriz,megaast,recolector,puente,corona,archivo').split(',')) {
    const u = [1, 2, 3, 4].map(e => 'data:image/png;base64,' + fs.readFileSync(path.join(d, `mega-${k}-${e}.png`)).toString('base64'));
    const r = await p.evaluate(
      async ([u, N]) => {
        const im = [];
        let x0 = 1e9,
          y0 = 1e9,
          x1 = 0,
          y1 = 0;
        for (const s of u) {
          const i = new Image();
          i.src = s;
          await i.decode();
          im.push(i);
          const c = document.createElement('canvas');
          c.width = i.width;
          c.height = i.height;
          const x = c.getContext('2d');
          x.drawImage(i, 0, 0);
          const a = x.getImageData(0, 0, c.width, c.height).data;
          for (let y = 0; y < c.height; y++)
            for (let q = 0; q < c.width; q++)
              if (a[(y * c.width + q) * 4 + 3] > 8) {
                x0 = Math.min(x0, q);
                x1 = Math.max(x1, q);
                y0 = Math.min(y0, y);
                y1 = Math.max(y1, y);
              }
        }
        const w = x1 - x0 + 1,
          h = y1 - y0 + 1,
          s = (N - 4) / Math.max(w, h);
        return im.map(i => {
          const o = document.createElement('canvas');
          o.width = o.height = N;
          const z = o.getContext('2d');
          z.imageSmoothingQuality = 'high';
          z.drawImage(i, x0, y0, w, h, N / 2 - (w * s) / 2, N / 2 - (h * s) / 2, w * s, h * s);
          return o.toDataURL('image/webp', 0.8);
        });
      },
      [u, N],
    );
    r.forEach((x, i) => {
      const f = path.join(__dirname, `../../assets/mega-${k}-${i + 1}.webp`);
      fs.writeFileSync(f, Buffer.from(x.split(',')[1], 'base64'));
      tot += fs.statSync(f).size;
    });
  }
  console.log('total', tot >> 10, 'KB');
  await b.close();
})();

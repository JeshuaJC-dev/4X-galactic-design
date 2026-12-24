// Recorta las imágenes a su contorno y las guarda en assets: node src/precursores/webp.cjs carpeta [arq,cor,jar,vig] [prefijo]
const { chromium } = require('../../tests/node_modules/playwright-core'),
  fs = require('fs'),
  path = require('path');
(async () => {
  const b = await chromium.launch({ channel: process.env.CANAL || 'msedge' }),
    p = await b.newPage(),
    d = process.argv[2];
  for (const k of (process.argv[3] || 'arq,cor,jar,vig').split(',')) {
    const u = 'data:image/png;base64,' + fs.readFileSync(path.join(d, (process.argv[4] || 'precursor-') + k + '.png')).toString('base64');
    const r = await p.evaluate(async u => {
      const i = new Image();
      i.src = u;
      await i.decode();
      const c = document.createElement('canvas');
      c.width = i.width;
      c.height = i.height;
      const x = c.getContext('2d');
      x.drawImage(i, 0, 0);
      const a = x.getImageData(0, 0, c.width, c.height).data;
      let x0 = 1e9,
        y0 = 1e9,
        x1 = 0,
        y1 = 0;
      for (let y = 0; y < c.height; y++)
        for (let q = 0; q < c.width; q++)
          if (a[(y * c.width + q) * 4 + 3] > 8) {
            x0 = Math.min(x0, q);
            x1 = Math.max(x1, q);
            y0 = Math.min(y0, y);
            y1 = Math.max(y1, y);
          }
      const w = x1 - x0 + 1,
        h = y1 - y0 + 1,
        m = Math.max(w, h),
        o = document.createElement('canvas');
      o.width = o.height = 640;
      const s = 636 / m,
        z = o.getContext('2d');
      z.imageSmoothingQuality = 'high';
      z.drawImage(i, x0, y0, w, h, 320 - (w * s) / 2, 320 - (h * s) / 2, w * s, h * s);
      return o.toDataURL('image/webp', 0.82);
    }, u);
    const f = path.join(__dirname, '../../assets/' + (process.argv[4] || 'precursor-') + k + '.webp');
    fs.writeFileSync(f, Buffer.from(r.split(',')[1], 'base64'));
    console.log(k, fs.statSync(f).size >> 10, 'KB');
  }
  await b.close();
})();

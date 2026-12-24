// Convierte las imágenes PNG de assets/ a WebP optimizadas para incrustar en index.html.
// Uso: node tests/optimizar-assets.js
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const ASSETS = path.join(__dirname, '..', 'assets');

function specFor(name) {
  if (name === 'portada' || name === 'victoria' || name === 'derrota') return { w: 1600, h: 900, q: 0.82 };
  if (name.startsWith('fondo-')) return { w: 1600, h: 1000, q: 0.78 };
  if (name.startsWith('recurso-')) return { w: 64, h: 64, q: 0.88 };
  if (name.startsWith('planeta-') || name === 'luna') return { w: 256, h: 256, q: 0.85 };
  if (name.startsWith('nave-') && name.endsWith('-arte')) return { w: 512, h: 342, q: 0.84 };
  if (name.startsWith('nave-')) return { w: 128, h: 128, q: 0.88 };
  if (name.startsWith('especie-') || name.startsWith('lider-')) return { w: 512, h: 512, q: 0.82 };
  if (name.startsWith('evento-')) return { w: 768, h: 432, q: 0.82 };
  if (name.startsWith('edificio-')) return { w: 192, h: 192, q: 0.85 };
  if (name.startsWith('ciencia-')) return { w: 480, h: 270, q: 0.84 };
  return { w: 512, h: 512, q: 0.84 };
}

(async () => {
  const pngs = fs
    .readdirSync(ASSETS)
    .filter(f => f.endsWith('.png') && (!process.argv[2] || f.startsWith(process.argv[2])))
    .sort(); // un argumento limita a los que empiezan así
  if (!pngs.length) {
    console.log('No hay PNG en assets/');
    return;
  }
  const browser = await chromium.launch({ channel: process.env.CANAL || 'msedge' });
  const page = await browser.newPage();
  let totalIn = 0,
    totalOut = 0;

  for (const file of pngs) {
    const stem = file.slice(0, -4);
    const inPath = path.join(ASSETS, file);
    const outPath = path.join(ASSETS, stem + '.webp');
    const raw = fs.readFileSync(inPath);
    const dataUrl = 'data:image/png;base64,' + raw.toString('base64');
    const sp = specFor(stem);

    const res = await page.evaluate(
      async ({ dataUrl, sp, isPlanet }) => {
        const img = new Image();
        img.src = dataUrl;
        await img.decode();
        // Calcular proporción real de ocupación si es planeta (para alinear radio exacto)
        let fill = null;
        if (isPlanet) {
          const tc = document.createElement('canvas');
          tc.width = img.width;
          tc.height = img.height;
          const tctx = tc.getContext('2d');
          tctx.drawImage(img, 0, 0);
          const d = tctx.getImageData(0, 0, tc.width, tc.height).data;
          let x0 = tc.width,
            y0 = tc.height,
            x1 = 0,
            y1 = 0;
          for (let y = 0; y < tc.height; y++) {
            for (let x = 0; x < tc.width; x++) {
              if (d[(y * tc.width + x) * 4 + 3] > 20) {
                if (x < x0) x0 = x;
                if (x > x1) x1 = x;
                if (y < y0) y0 = y;
                if (y > y1) y1 = y;
              }
            }
          }
          fill = +(((x1 - x0 + 1) / tc.width + (y1 - y0 + 1) / tc.height) / 2).toFixed(3);
        }
        const w = Math.min(sp.w, img.width);
        const h = Math.round((w * img.height) / img.width);
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, w, h);
        const out = c.toDataURL('image/webp', sp.q);
        return { w, h, b64: out.split(',')[1], fill };
      },
      { dataUrl, sp, isPlanet: stem.startsWith('planeta-') },
    );

    const buf = Buffer.from(res.b64, 'base64');
    fs.writeFileSync(outPath, buf);
    totalIn += raw.length;
    totalOut += buf.length;
    const kb = n => (n / 1024).toFixed(1) + ' KB';
    console.log(
      `${stem.padEnd(24)} ${res.w}x${res.h}  ${kb(raw.length).padStart(9)} -> ${kb(buf.length).padStart(7)}${res.fill ? '  fill=' + res.fill : ''}`,
    );
  }

  console.log(
    `\nTotal: ${(totalIn / 1024).toFixed(0)} KB -> ${(totalOut / 1024).toFixed(0)} KB (${((100 * totalOut) / totalIn).toFixed(1)} %)`,
  );
  await browser.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});

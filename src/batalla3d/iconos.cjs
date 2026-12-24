// node iconos.cjs catalogo salida.png [especies] | node iconos.cjs iconos carpeta   (DEPS=carpeta con three y esbuild)
const fs = require('fs'),
  path = require('path'),
  root = path.join(__dirname, '../..'),
  DM = path.join(process.env.DEPS, 'node_modules'),
  { chromium } = require(path.join(root, 'tests/node_modules/playwright-core'));
const COL = {
    a: '#4fd8ef',
    b: '#ff6b5b',
    vey: '#a68bff',
    sol: '#f4c14e',
    lum: '#ff8fd0',
    tha: '#6fe08a',
    jes: '#efe6cf',
    ond: '#4a7dff',
    gra: '#c8894a',
    syl: '#b6e340',
    var: '#2ec4a6',
    myr: '#c93a5a',
  },
  NOM = {
    a: 'Humanos',
    b: 'Kessari',
    vey: 'Vey',
    sol: 'Solanos',
    lum: 'Lumini',
    tha: 'Tharn',
    jes: 'Jesuitas',
    ond: 'Ondari',
    gra: 'Grakk',
    syl: 'Syllar',
    var: 'Varuun',
    myr: 'Myrr',
  },
  T = { fr: 'fragata', cr: 'crucero', de: 'destructor', bb: 'acorazado' };
(async () => {
  const [modo, out, l] = process.argv.slice(2),
    K = l ? l.split(',') : Object.keys(COL),
    js = require(path.join(DM, 'esbuild')).buildSync({
      nodePaths: [DM],
      entryPoints: [path.join(__dirname, 'iconos.js')],
      bundle: true,
      write: false,
      format: 'iife',
      loader: { '.bin': 'binary', '.webp': 'dataurl' },
    }).outputFiles[0].text;
  const b = await chromium.launch({ channel: process.env.CANAL || 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] }),
    p = await b.newPage({ viewport: { width: 1640, height: 900 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  p.on('console', m => m.type() === 'error' && console.log(m.text().slice(0, 300)));
  await p.setContent('<body>');
  await p.addScriptTag({ content: js });
  for (const k of K) if (k.length > 1) await p.addScriptTag({ path: path.join(root, 'naves3d', k + '.js') });
  const foto = (k, c, o) => p.evaluate(([k, c, o]) => FOTO(k, c, o), [k, c, o]);
  if (modo === 'catalogo') {
    let h = '';
    for (const k of K) {
      h += `<div class=r><b style="color:${COL[k]}">${NOM[k]}</b>`;
      for (const c of ['fr', 'cr', 'de', 'bb'])
        h += `<img src="${await foto(k, c, { w: 640, h: 400, top: !!process.env.CENITAL, color: COL[k] })}">`;
      h += '</div>';
    }
    await p.setContent(
      `<body style="margin:0;background:#070b14;font:700 20px sans-serif"><style>.r{display:flex;align-items:center;border-bottom:1px solid #1b2a40}.r b{width:110px;padding-left:10px}.r img{width:380px}</style>${h}`,
    );
    await p.screenshot({ path: out, fullPage: true });
  } else
    for (const k of K)
      for (const c in T) {
        const u = await p.evaluate(
          async ([k, c]) => {
            const i = new Image();
            i.src = await FOTO(k, c, { w: 512, h: 512 });
            await i.decode();
            const v = document.createElement('canvas');
            v.width = v.height = 128;
            const g = v.getContext('2d');
            g.imageSmoothingQuality = 'high';
            g.drawImage(i, 0, 0, 128, 128);
            return v.toDataURL('image/webp', 0.82);
          },
          [k, c],
        );
        fs.writeFileSync(path.join(out, `flota-${k}-${T[c]}.webp`), Buffer.from(u.split(',')[1], 'base64'));
      }
  await b.close();
})();

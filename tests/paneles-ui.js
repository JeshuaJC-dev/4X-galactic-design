// Comprueba que los paneles son compactos, no tapan la columna derecha ni los avisos y se pueden ampliar
const { abre, continua } = require('./comun');
const path = require('path');
const ok = (c, m) => {
  if (!c) throw Error(m);
  console.log('  ✓', m);
};
async function size(b, W, H) {
  const p = await b.newPage({ viewport: { width: W, height: H } }),
    er = [];
  p.on('pageerror', e => er.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.goto('file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/'));
  await p.evaluate(() => {
    newGame(0, { seed: 'UI1', rivals: 4 });
    save();
  });
  await continua(p);
  const mob = W <= 760,
    st = () =>
      p.evaluate(() => {
        const c = document.querySelector('#cmd'),
          q = c.getBoundingClientRect(),
          hit = [...document.querySelectorAll('#al,#br,#rcol>*')]
            .filter(e => {
              const z = e.getBoundingClientRect();
              return z.width && z.left < q.right && z.right > q.left && z.top < q.bottom && z.bottom > q.top;
            })
            .map(e => e.id);
        return { w: q.width, area: (q.width * q.height) / innerWidth / innerHeight, hit };
      });
  console.log(`${W}x${H}`);
  for (const v of ['emp', 'doc', 'dip', 'mkt', 'flt', 'log', 'vic', 'sci', 'dsg']) {
    if (mob) {
      await p.evaluate(() => document.querySelector('#cmdx').click());
      await p
        .locator(`#res [data-v="${v}"]`)
        .first()
        .evaluate(e => e.click())
        .catch(() => {});
      continue;
    }
    await p.click(`#rail [data-nav="${v}"]`);
    await p.evaluate(() => document.querySelector('#cmdb').click());
    if (!(await p.locator('#cmd').isVisible())) throw Error(`${v} se cierra al pulsar dentro`);
    const s = await st();
    if (s.hit.length) throw Error(`${v} tapa ${s.hit}`);
    if (!['sci', 'dsg'].includes(v) && s.w > 521) throw Error(`${v} mide ${s.w}`);
  }
  if (!mob) {
    ok(true, 'ningún panel tapa la lista, el minimapa, los avisos ni el fin de turno');
    await p.click('#rail [data-nav="emp"]');
    const a = await st();
    await p.click('#cmdw');
    const w = await st();
    ok(w.w > a.w, 'el botón amplía el panel');
    await continua(p);
    await p.click('#rail [data-nav="emp"]');
    ok((await st()).w === w.w, 'recuerda el ancho al recargar');
    await p.click('#cmdw');
    ok((await st()).w === a.w, 'y lo vuelve a reducir');
    await p.click('#rail [data-nav="vic"]');
    ok((await p.locator('#cmdb .mis').count()) > 0, 'los objetivos están en Victoria y objetivos');
    await p.click('#rail [data-nav="doc"]');
    await p.click('[data-doctab="gov"]');
    const h = p.locator('#cmdb .cf0').first(),
      k = await h.getAttribute('data-cf');
    await h.click();
    ok((await p.locator(`#cmdb [data-cf="${k}"]:not(.cf0)`).count()) === 1, `el apartado «${k}» se despliega`);
    const len = () =>
      p.evaluate(() => {
        const b = document.querySelector('#lens [aria-pressed="true"]');
        return b.dataset.lens + (b.classList.contains('au') ? '*' : '');
      });
    await p.click('#rail [data-nav="dip"]');
    ok((await len()) === 'dip*', 'Diplomacia activa sola su modo de mapa');
    await p.click('#lens [data-lens="dip"]');
    ok((await len()) === 'pol', 'y se puede apagar');
    await p.click('#ol [data-ss]:has-text("COL")');
    ok((await len()) === 'hab*', 'un colonizador activa el clima');
    await p.click('#lens [data-lens="res"]');
    await p.click('#rail [data-nav="mkt"]');
    ok((await len()) === 'res', 'el modo elegido a mano se mantiene');
    await p.click('#lens [data-lens="pol"]');
    ok((await len()) === 'pol', 'y vuelve al normal');
    await p.click('#ol [data-sp]');
    ok(
      await p.evaluate(() => document.querySelector('#side').getBoundingClientRect().right < innerWidth / 2),
      'el planeta seleccionado se abre a la izquierda',
    );
  } else ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'el móvil no se desborda');
  if (er.length) throw Error(er.join('\n'));
  await p.close();
}
(async () => {
  const b = await abre();
  try {
    await Promise.all(
      [
        [1440, 900],
        [1280, 720],
        [390, 844],
      ].map(([w, h]) => size(b, w, h)),
    );
    console.log('Paneles correctos.');
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});

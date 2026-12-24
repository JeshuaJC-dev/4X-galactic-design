// Creador de imperio propio: elegir, cambiar y quitar la mecánica única y fundar la partida con ella.
const { abre } = require('./comun');
const path = require('path'),
  assert = require('node:assert/strict');
(async () => {
  const b = await abre(),
    errs = [];
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/'));
    await p.evaluate(() => openSetup());
    await p.click('[data-r="custom"]');
    const pts = () => p.locator('#customb .th span b').innerText();
    assert.equal(await p.locator('[data-cu]').count(), 12);
    assert.equal(await pts(), '0');
    await p.click('[data-cu="flota"]');
    assert.equal(await pts(), '-2');
    assert(await p.locator('#bfound').isDisabled());
    await p.click('[data-cu="cri"]');
    assert.equal(await pts(), '-1');
    assert.equal(await p.locator('[data-cu][aria-pressed="true"]').count(), 1);
    await p.click('[data-ct="conf"]');
    assert.equal(await pts(), '0');
    assert(!(await p.locator('#bfound').isDisabled()));
    await p.locator('[data-cu="cri"]').scrollIntoViewIfNeeded();
    if (process.env.FOTO) await p.screenshot({ path: process.env.FOTO });
    // dos rasgos sobre lo mismo se sustituyen y no caben más de cinco
    await p.click('[data-ct="docl"]');
    assert.equal(await p.locator('[data-ct="beli"][aria-pressed="true"]').count(), 0);
    await p.click('[data-ct="beli"]');
    assert.equal(await p.locator('[data-ct="docl"][aria-pressed="true"]').count(), 0);
    for (const k of ['lent', 'efim', 'revo', 'tosc']) await p.click(`[data-ct="${k}"]`);
    assert.equal(await p.locator('[data-ct][aria-pressed="true"]').count(), 5);
    for (const k of ['efim', 'revo'])
      if (await p.locator(`[data-ct="${k}"][aria-pressed="true"]`).count()) await p.click(`[data-ct="${k}"]`);
    if (await p.locator('[data-ct="tosc"][aria-pressed="true"]').count()) await p.click('[data-ct="tosc"]');
    await p.click('[data-ct="noma"]');
    await p.click('[data-cu="cri"]');
    assert.equal(await pts(), '1');
    await p.click('[data-cu="cri"]');
    await p.click('#bfound');
    assert.equal(
      await p.evaluate(
        () =>
          loadGame &&
          JSON.parse(
            localStorage.getItem(
              Object.keys(localStorage).find(k => /^imperios-vacio-v2/.test(k) && /"custom"/.test(localStorage.getItem(k))),
            ),
          ).custom.u,
      ),
      'cri',
    );
    assert.deepEqual(errs, []);
    console.log('OK imperio propio: mecánica única');
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e);
  process.exit(1);
});

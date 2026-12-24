const { abre } = require('./comun');
const recargar = require('./recargar.js');
const assert = require('node:assert/strict'),
  path = require('node:path');
(async () => {
  const browser = await abre();
  try {
    for (const [lang, mobile] of [
      ['es', false],
      ['es', true],
      ['en', false],
      ['pt', false],
      ['fr', false],
      ['de', false],
    ]) {
      const context = await browser.newContext({
          viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
          isMobile: mobile,
          hasTouch: mobile,
        }),
        page = await context.newPage(),
        errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
      await page.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
      await page.evaluate(lang => localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang })), lang);
      await page.reload();
      await page.click('#tnew');
      await page.locator('#bnext').waitFor();
      await page.click('#bnext');
      await page.fill('#seedi', 'GOBUI');
      await page.click('#bnext');
      assert(await page.locator('#bnext').isHidden());
      assert.equal(await page.locator('#identity-setup [data-eth]').count(), 8);
      if (lang === 'es') {
        assert((await page.locator('#identity-setup .pol-summary').innerText()).includes('+10 % ingresos de comercio'));
        await page.locator('.pol-catalog summary').first().click();
        assert((await page.locator('[data-civic="arsenales"]').innerText()).includes('Requiere la convicción Belicista'));
        assert(await page.locator('[data-civic="arsenales"]').isDisabled());
        await page.click('[data-eth="xen"]');
        assert((await page.locator('[data-eth="xen"] strong').innerText()).includes('+8 % ingresos de comercio'));
        assert((await page.locator('.pol-status').innerText()).includes('Reparte exactamente tres puntos'));
        await page.click('[data-govreset]');
        await page.locator('.pol-catalog summary').first().click();
        assert(await page.locator('[data-civic="arsenales"]').isVisible());
        await page.locator('#identity-setup h3').first().scrollIntoViewIfNeeded();
        await page.screenshot({ path: path.join(__dirname, 'identidad-ayuda-' + (mobile ? 'movil' : 'escritorio') + '.png') });
      }

      await page.locator('[data-eth="igu"]').click();
      assert(await page.locator('#bfound').isDisabled());
      await page.click('[data-govreset]');
      assert(await page.locator('#bfound').isEnabled());
      if (mobile) {
        await page.click('[data-gestalt="hive"]');
        await page.click('[data-gestalt="individual"]');
        assert.equal(await page.locator('[data-gestalt="individual"]').getAttribute('aria-pressed'), 'true');
        await page.click('[data-govreset]');
        await page.click('[data-gestalt="machine"]');
        await page.click('[data-civic="simbiosis"]');
        await page.click('[data-civic="redundancia"]');
        assert(await page.locator('#bfound').isEnabled());
      }
      if (lang === 'de') await page.click('[data-authority="corp"]');
      await page.click('#bfound');
      if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
      await page.keyboard.press('t');
      await page.click('[data-doctab="gov"]');
      for (const h of await page.locator('.cf0').evaluateAll(l => l.map(e => e.dataset.cf)))
        await page.locator(`.cf0[data-cf="${h}"]`).click();
      assert.equal(await page.locator('[data-a="govrecruit"]').count(), 4);
      await page.locator('[data-a="govrecruit"][data-k="fis"]').click();
      assert.equal(await page.locator('[data-a="govdismiss"]').count(), 1);
      await page.selectOption('[data-leaderassign]', 'ing');
      const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('imperios-vacio-v2')).f[0].gov);
      assert.equal(saved.leaders.length, 1);
      assert.equal(saved.leaders[0].target, 'ing');
      if (mobile) assert.equal(saved.gestalt, 'machine');
      await page.locator('#cmdb').evaluate(e => (e.scrollTop = 0));
      await page.screenshot({ path: path.join(__dirname, 'gobierno-' + lang + '-' + (mobile ? 'movil' : 'escritorio') + '.png') });
      await recargar(page);
      const loaded = await page.evaluate(() => JSON.parse(localStorage.getItem('imperios-vacio-v2')).f[0].gov);
      assert.deepEqual(loaded, saved);
      assert.deepEqual(errors, []);
      assert.equal(await page.evaluate(() => document.documentElement.lang), lang);
      if (lang === 'de') {
        await page.evaluate(() => {
          const g = loadGame();
          g.f[0].cr = 1000;
          g.dip[1].met = true;
          g.dip[1].trade = true;
          g.dip[1].state = 'paz';
          applyLoaded(g);
        });
        await page.keyboard.press('t');
        await page.click('[data-doctab="gov"]');
        for (const h of await page.locator('.cf0').evaluateAll(l => l.map(e => e.dataset.cf)))
          await page.locator(`.cf0[data-cf="${h}"]`).click();
        await page.click('[data-a="govbranch"][data-k="1"]');
        const branches = await page.evaluate(() => JSON.parse(localStorage.getItem('imperios-vacio-v2')).f[0].gov.branches);
        assert(branches.includes(1));
      }
      console.log('OK gobierno UI', lang, mobile ? 'móvil' : 'escritorio');
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});

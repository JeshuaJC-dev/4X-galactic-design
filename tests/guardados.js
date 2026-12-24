const { abre } = require('./comun');
const path = require('path');
(async () => {
  const browser = await abre();
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await page.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
    await page.click('#tnew');
    await page.click('#bfound');
    const result = await page.evaluate(() => {
      const key = 'imperios-vacio-v2';
      const original = localStorage.getItem(key);
      const valid = validSave(JSON.parse(original));
      const rejects = !validSave({ planets: [], ships: [], f: [{ tech: {} }] });
      save();
      const backup = !!localStorage.getItem(key + '-backup');
      localStorage.setItem(key + '-backup', original);
      localStorage.setItem(key, '{');
      const recovered = !!loadGame();
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = () => {
        throw new Error('quota');
      };
      let warning;
      try {
        save();
        warning = !!document.querySelector('#save-warning[role=alert]');
      } finally {
        Storage.prototype.setItem = set;
      }
      save();
      return { valid, rejects, backup, recovered, warning, cleared: !document.querySelector('#save-warning') };
    });
    // Una segunda pestaña modifica el guardado tras llenar la caché en memoria.
    const other = await page.context().newPage();
    await other.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await other.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
    const external = await other.evaluate(() => {
      const key = 'imperios-vacio-v2';
      const game = JSON.parse(localStorage.getItem(key));
      game.turn += 77;
      const json = JSON.stringify(game);
      localStorage.setItem(key, json);
      return json;
    });
    result.externalBackup = await page.evaluate(json => {
      save();
      return localStorage.getItem('imperios-vacio-v2-backup') === json;
    }, external);
    await other.evaluate(() => localStorage.setItem('imperios-vacio-v2', '{'));
    result.invalidExternalPreserved = await page.evaluate(json => {
      save();
      return localStorage.getItem('imperios-vacio-v2-backup') === json;
    }, external);
    await other.close();
    console.log(result);
    if (Object.values(result).some(v => !v)) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});

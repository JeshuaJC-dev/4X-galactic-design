const { chromium } = require('playwright-core');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const allowed = new Set(['index.html','sw.js','manifest.webmanifest','iconos/icono-192.png','iconos/icono-512.png','iconos/icono-maskable-512.png','iconos/apple-touch-icon.png']);
const server = http.createServer((req,res) => {
  const name = new URL(req.url,'http://localhost').pathname.slice(1) || 'index.html';
  if (!allowed.has(name)) { res.writeHead(404); res.end(); return; }
  const type = name.endsWith('.js') ? 'text/javascript' : name.endsWith('.html') ? 'text/html' : name.endsWith('.png') ? 'image/png' : 'application/manifest+json';
  res.setHeader('Content-Type', type);
  fs.createReadStream(path.join(root,name)).pipe(res);
});
(async () => {
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser = await chromium.launch({channel: process.env.CANAL || 'msedge'});
    const ctx = await browser.newContext(), page = await ctx.newPage();
    await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await page.goto('http://127.0.0.1:'+server.address().port+'/');
    await page.evaluate(async () => {
      await caches.open('otra-aplicacion');
      await caches.open('imperios-antigua');
      await navigator.serviceWorker.register('/sw.js');
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
    });
    const retained = await page.evaluate(() => caches.has('otra-aplicacion'));
    const cleaned = await page.evaluate(async () => !(await caches.has('imperios-antigua')));
    await ctx.setOffline(true);
    await page.reload();
    const offline = await page.locator('#tnew').isVisible();
    console.log({retained,cleaned,offline});
    if (!retained || !cleaned || !offline) process.exitCode = 1;
  } finally { if(browser) await browser.close(); server.close(); }
})().catch(e => { console.error(e); server.close(); process.exitCode=1; });

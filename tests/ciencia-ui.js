// Selección, persistencia, catálogo, traducciones y diseño de ciencia en escritorio/móvil.
const recargar=require('./recargar.js');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const path = require('node:path');
(async () => {
 const browser = await chromium.launch({channel:process.env.CANAL||'msedge'});
 try {
  for(const [lang,mobile] of [['es',false],['es',true],['en',false],['pt',false],['fr',false],['de',false]]) {
   const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:900},isMobile:mobile,hasTouch:mobile});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
   await page.goto('file:///'+path.resolve(__dirname,'..','index.html').replace(/\\/g,'/'));
   await page.evaluate(lang=>localStorage.setItem('imperios-vacio-opciones',JSON.stringify({lang})),lang);
   await page.reload();await page.click('#tnew');await page.click('[data-nstep="2"]');await page.fill('#seedi','CIENCIAUI');await page.click('#bfound');
   if(await page.locator('#help').isVisible())await page.click('#help [data-close]');
   await page.locator('#res [data-v="sci"]').click();
   assert.equal(await page.locator('.science-branch').count(),3);
   assert.equal(await page.locator('.science-entry').count(),75);
   if(lang==='es')await page.screenshot({path:path.join(__dirname,`ciencia-ofertas-${mobile?'movil':'escritorio'}.png`)});
   // Elegir las dos ramas que no estaban activas al comenzar.
   for(const branch of ['fis','bio'])await page.locator(`.science-branch [data-a="res"][data-k^="${branch}_"]`).first().click();
   assert.equal(await page.locator('.science-branch .tech.on').count(),3);
   const snapshot=await page.evaluate(()=>JSON.parse(localStorage.getItem('imperios-vacio-v2')).f[0].science);
   await page.locator('#cmdb').evaluate(e=>e.scrollTop=0);
   await page.screenshot({path:path.join(__dirname,`ciencia-${lang}-${mobile?'movil':'escritorio'}.png`)});
   const layout=await page.locator('.science-branches').evaluate(e=>({width:e.clientWidth,scroll:e.scrollWidth,columns:getComputedStyle(e).gridTemplateColumns.split(' ').length}));
   assert(layout.scroll<=layout.width+1,JSON.stringify(layout));assert.equal(layout.columns,mobile?1:3);
   if(lang!=='es'){
    const texts=await page.locator('.science-branches').innerText();
    assert(!texts.includes('Siguiente nivel'));assert(!texts.includes('en reserva'));
   }
   await recargar(page);
   const loaded=await page.evaluate(()=>JSON.parse(localStorage.getItem('imperios-vacio-v2')).f[0].science);
   assert.deepEqual(loaded,snapshot);
   if(lang==='es'&&!mobile){
    await page.evaluate(()=>{const game=loadGame();for(const k of ['fis','ing','bio'])game.f[0].science.bank[k]=10000;applyLoaded(game)});
    await page.click('#endb');
    const done=await page.evaluate(()=>JSON.parse(localStorage.getItem('imperios-vacio-v2')).f[0].science.done.length);
    assert.equal(done,3);
   }
   assert.deepEqual(errors,[]);
   console.log('OK ciencia UI',lang,mobile?'móvil':'escritorio');
   await context.close();
  }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

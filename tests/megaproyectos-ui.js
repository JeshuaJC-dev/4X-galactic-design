// Megaproyectos en el navegador: empezar una obra, decidir en el suceso y en el planeta, tarjetas del Diario, sabotaje, mapa e idiomas. FOTOS=carpeta guarda capturas; SOLO=es un idioma.
const { abre, cambia } = require('./comun');
const path = require('path'),
  fs = require('fs'),
  assert = require('node:assert/strict'),
  D = process.env.FOTOS;
const html = cambia(
  fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8'),
  'function tutoTick(){',
  'window.__x=s=>eval(s);function tutoTick(){',
);
async function one(b, lang, W, H, k) {
  const cx = await b.newContext({ viewport: { width: W, height: H } }),
    p = await cx.newPage(),
    er = [];
  p.setDefaultTimeout(12000);
  p.on('pageerror', e => er.push(e.message));
  await p.route('**/*', r =>
    /^http:\/\/juego\.test\/(\?.*)?$/.test(r.request().url()) ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort(),
  );
  await p.addInitScript(l => {
    localStorage.setItem('imperios-vacio-tutorial', '1');
    localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l }));
  }, lang);
  await p.goto('http://juego.test/?menu=fija');
  const X = s =>
      p.evaluate(s => {
        const r = window.__x(s);
        return r && typeof r === 'object' ? JSON.parse(JSON.stringify(r)) : r;
      }, s),
    foto = async n => {
      if (D) {
        await p.waitForTimeout(600);
        await p.screenshot({ path: path.join(D, `mega-${lang}-${n}.png`) });
      }
    };
  const limpio = async sel => {
    await p.waitForTimeout(80);
    if (lang === 'es' || lang === 'pt') return;
    const t = await p.locator(sel).innerText(),
      l = t
        .split('\n')
        .filter(x =>
          /[ñ¿¡]|\b(las|una|con|naves?|turnos?|créditos|planetas?|obras?|hasta|para|tus|imperio|galaxia|fase|resto|sistema)\b/i.test(x),
        );
    assert.deepEqual(l, [], 'sin traducir');
  };
  const dentro = () =>
    p.evaluate(() => {
      const R = document.querySelector('#cmd').getBoundingClientRect().right + 1;
      return [...document.querySelectorAll('#cmdb *')].filter(e => {
        const r = e.getBoundingClientRect();
        return r.width && !e.closest('svg') && r.right > R;
      }).length;
    });
  const turno = () =>
    X(
      "G.turn++;for(let i=0;i<1;i++){const r=Math.random;Math.random=()=>.99;megaStep();Math.random=r}G.events=G.events.filter(e=>/^mega/.test(e.k||''));showEvent();render()",
    );
  await X(
    `document.querySelectorAll('.ov').forEach(o=>o.hidden=true);newGame(0,{seed:'MEGA7',rivals:3,size:'m',crisis:'off'});G.events=[];checkMissions=()=>false;for(const i of [1,2,3])Object.assign(G.dip[i],{met:true,state:'paz',op:i*15-10});for(const q of G.f)Object.assign(q,{cr:9000,gas:500,mo:500,coh:300,tech:{fis:8,ing:8,bio:8}});for(const q of G.planets){G.known[q.id]={t:G.turn,o:q.owner,pop:q.pop,def:q.def};if(q.owner>=0)Object.assign(q,{yard:true,ore:9000,pop:90})}window.C0=capitalOf(0);startCam(C0);sel={k:'p',id:C0.id};view='sel';plTab='mas';render()`,
  );
  // catálogo: tres propias y tres únicas, con su ilustración
  assert.equal(await p.locator('.mgc').count(), 6);
  assert(
    (await p
      .locator('.mgc img')
      .first()
      .evaluate(async i => {
        await i.decode();
        return i.naturalWidth;
      })) > 400,
  );
  await limpio('#cmdb');
  assert.equal(await dentro(), 0, 'nada se sale');
  await p.locator('.mgc').first().scrollIntoViewIfNeeded();
  await foto('catalogo');
  const cr = await X('G.f[0].cr');
  await p.locator(`.mgc [data-k="${k}"]`).click();
  const c = await X(`megCost('${k}').cr`);
  assert.equal(await X('G.f[0].cr'), cr - c);
  assert.equal(await p.locator('.sitc.meg.big').count(), 1);
  await limpio('#cmdb');
  for (let i = 0; i < 4; i++) await turno();
  // la decisión llega como suceso; se puede dejar para luego y tomarla desde el planeta
  await p.locator('#evart .pre img').waitFor();
  assert.equal(await p.locator('#evo .opt').count(), 4);
  await limpio('#evc');
  await foto('suceso');
  await p.locator('#evo .opt').last().click();
  await p.locator('#evo [data-ev="next"]').click();
  assert(await X('C0.mega.wait'));
  await X("view='sel';render()");
  await limpio('#cmdb');
  await p.locator('.meg [data-a="megdo"][data-k="dob"]').click();
  assert.equal(await X('C0.mega.f'), 1);
  assert(await X('C0.mega.dob'));
  for (let i = 0; i < 3; i++) await turno();
  await p.locator('#evo .opt').nth(0).waitFor();
  await limpio('#evc');
  await foto('uso');
  await p
    .locator('#evo .opt')
    .nth(k === 'puente' ? 1 : 0)
    .click();
  await limpio('#evo');
  await p.locator('#evo [data-ev="next"]').click();
  assert.equal(await X('C0.mega.v'), k === 'puente' ? 'b' : 'a');
  // rivales: tarjetas del Diario, sabotaje y socio
  await X(
    `window.R1=capitalOf(1);window.R3=capitalOf(3);startMega(R1,'${k}');Object.assign(R1.mega,{f:1,left:3,t:4});startMega(R3,'archivo');view='log';logTab='sit';render()`,
  );
  assert.equal(await p.locator('#cmdb .sitc.meg').count(), 3);
  await limpio('#cmdb');
  assert.equal(await dentro(), 0);
  await foto('diario');
  await p.locator(`#cmdb [data-sit="meg:${await X('R3.id')}"] [data-k="coop"]`).click();
  assert.deepEqual(await X('R3.mega.ms'), [0]);
  const c2 = await X('G.f[0].cr');
  await p.locator(`#cmdb [data-sit="meg:${await X('R1.id')}"] [data-k="sab"]`).click();
  assert.equal(await X('G.f[0].cr'), c2 - 150);
  await limpio('#cmdb');
  // sucesos de sabotaje, propuesta y carrera perdida
  for (const [e, n] of [
    ["{k:'mega_sab',p:C0.id,o:1}", 3],
    ["{k:'mega_late',p:C0.id,cr:300,ore:200,mk:'corona'}", 2],
  ]) {
    await X(`G.events=[${e}];showEvent()`);
    assert.equal(await p.locator('#evo .opt').count(), n);
    await limpio('#evc');
    await p.locator('#evo .opt').last().click();
    await p.locator('#evo [data-ev="next"]').click();
  }
  // mapa: en la galaxia y en el sistema, en obras y terminadas
  const pint = async () =>
    p.evaluate(() => {
      const c = document.querySelector('#map') || document.querySelector('canvas'),
        x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      let n = 0;
      for (let i = 0; i < x.length; i += 16) if (x[i] + x[i + 1] + x[i + 2] > 150) n++;
      return n;
    });
  await X('view=null;sel=null;leaveSys();center(C0);cam.z=.85;render()');
  await p.waitForTimeout(500);
  await foto('galaxia');
  const a = await pint();
  await X('window.gm=C0.mega;C0.mega=null;render()');
  await p.waitForTimeout(500);
  const z = await pint();
  assert(a > z, 'se ve en la galaxia ' + a + ' ' + z);
  await X('C0.mega=gm;Object.assign(C0.mega,{f:3,left:1,wait:false,hold:0})');
  await turno();
  for (let j = 0; j < 4 && (await p.locator('#evc').isVisible()); j++) await p.locator('#evo button:not(:disabled)').last().click();
  assert.equal(await X('C0.megaDone'), k);
  await X("openSys(C0.sys);sel={k:'p',id:C0.id};view='sel';plTab='mas';render()");
  await p.waitForTimeout(700);
  await limpio('#cmdb');
  await foto('sistema');
  assert.equal(await dentro(), 0);
  // guardar y cargar
  await X('save()');
  assert(await X("JSON.parse(localStorage.getItem('imperios-vacio-v2')).planets.some(p=>p.megaDone==='" + k + "')"));
  for (let i = 0; i < 5; i++) {
    await X("G.events=[];showEvent();document.querySelector('#endb').click()");
    await p.waitForTimeout(400);
  }
  assert.deepEqual(
    er.filter(x => !/menu3d|Failed to fetch/i.test(x)),
    [],
  );
  console.log(`  ✓ ${lang} ${W}×${H} ${k}`);
  await cx.close();
}
(async () => {
  const b = await abre();
  try {
    const L = [
      ['es', 1440, 860, 'corona'],
      ['de', 1280, 720, 'puente'],
      ['en', 1280, 720, 'corona'],
      ['fr', 1920, 1080, 'puente'],
    ].filter(x => !process.env.SOLO || x[0] === process.env.SOLO);
    for (let i = 0; i < L.length; i += 2)
      await Promise.all(
        L.slice(i, i + 2).map(a =>
          one(b, ...a).catch(e => {
            e.message = a.join(' ') + ': ' + e.message.slice(0, 900);
            throw e;
          }),
        ),
      );
    console.log('Megaproyectos correctos.');
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.message, (e.stack.match(/megaproyectos-ui.js:\d+:\d+/) || [])[0]);
  process.exit(1);
});

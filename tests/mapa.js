// Capa fija de la galaxia: al arrastrar no se repinta el mapa, y lo que se ve es idéntico a dibujarlo entero. También que se renueve cuando cambia algo.
// Uso: node tests/mapa.js   (los fps se miden con rendimiento.js)
const { abre } = require('./comun');
const fs = require('fs'),
  os = require('os'),
  path = require('path'),
  assert = require('assert');
const hook = `
{const st=galStatic;let n=0;galStatic=()=>{n++;st()};const px=()=>ctx0.getImageData(0,0,cv.width,cv.height).data;
 const dif=(a,b)=>{let d=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>24)d++;return d};
 window.__M={ini(opt){newGame(0,Object.assign({},window.__opt||{},{size:'m',rivals:3,shape:'espiral',lanes:'rutas',crisis:'on',diff:'normal',limit:999,seed:'MAPA',vic:{conq:true,score:false}}));startCam(home());for(let i=0;i<12;i++){ai(0);endTurn()}G.events=[];evActive=null;document.querySelectorAll('.ov').forEach(x=>x.hidden=true);Object.assign(UOPT,{fx:'baja',incl:false},opt);glide=null;fxList.length=0;sel=null;hov=null;view=null;SYSM=null;cam.z=.7;cam.x=W/2;cam.y=H/2;render();draw();draw()},
  // la misma vista, con la capa deslizada y recién pintada
  igual(dx,dy){draw();n=0;cam.x+=dx/cam.z;cam.y+=dy/cam.z;draw();const k=n,a=px();galV++;draw();return{pintadas:k,distintos:dif(a,px()),total:a.length/4}},
  // un cambio debe verse sin repintar a mano
  cambia(f){draw();draw();const a=px();n=0;f();draw();const b=px(),k=n;galV++;draw();return{pintadas:k,cambio:dif(a,b),viejo:dif(b,px())}},
  casos(){const S=G.sys.find(s=>sysKnown(s.id)&&s.id!==SY(home().sys).id&&G.planets.some(p=>p.sys===s.id&&p.owner!==0)),o={};
   o['bajo el ratón']=this.cambia(()=>{hov={k:'sys',id:S.id}});o['ratón fuera']=this.cambia(()=>{hov=null});o['otro modo de mapa']=this.cambia(()=>{pickLens('hab')});pickLens('hab');render();
   o['todas las etiquetas']=this.cambia(()=>{UOPT.labels=UOPT.labels==='todas'?'mias':'todas'});o['cambio de dueño']=this.cambia(()=>{const p=G.planets.find(p=>p.owner!==0&&p.sys===S.id);p.owner=0;p.pop=50;OWNV++;render()});
   o['acercar']=this.cambia(()=>{cam.z=.9});o['perspectiva']=this.cambia(()=>{UOPT.incl=true;render()});return o},
  // arrastre con avisos de ratón muy seguidos: un dibujo por fotograma como mucho
  async arrastra(){UOPT.fx='alta';render();draw();const b=cv.getBoundingClientRect(),X=b.left+b.width/2,Y=b.top+b.height/2,ev=(t,x)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:1,pointerType:'mouse',button:0,buttons:1,clientX:x,clientY:Y,bubbles:true}));cv.setPointerCapture=()=>{};
   let d=0,f=0;const dr=draw;draw=()=>{d++;dr()};n=0;const x0=cam.x;ev('pointerdown',X);for(let i=1;i<=30;i++){for(let j=0;j<8;j++)ev('pointermove',X-i*5-j*.5);await new Promise(requestAnimationFrame);f++}await new Promise(requestAnimationFrame);ev('pointercancel',X);draw=dr;return{dibujos:d,fotogramas:f,pintadas:n,movido:Math.round((cam.x-x0)*cam.z)}}}}
`;
(async () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8'),
    i = src.lastIndexOf('}', src.lastIndexOf('</script>')),
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'iv-mapa-')),
    file = path.join(dir, 'index.html');
  fs.writeFileSync(file, src.slice(0, i) + hook + src.slice(i));
  const browser = await abre(),
    errors = [];
  try {
    for (const [dsf, incl] of [
      [1, false],
      [1.5, true],
    ]) {
      const page = await (
        await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: dsf, locale: 'es-ES' })
      ).newPage();
      page.on('pageerror', e => errors.push(e.message));
      await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
      await page.goto('file:///' + file.replace(/\\/g, '/') + '?menu=fija');
      await page.waitForTimeout(500);
      await page.evaluate(o => __M.ini(o), { incl });
      for (const [x, y] of [
        [37, 0],
        [-120, 45],
        [83.4, -61.7],
      ]) {
        const r = await page.evaluate(([x, y]) => __M.igual(x, y), [x, y]);
        assert.strictEqual(r.pintadas, 0, 'arrastrar no debe repintar');
        assert(r.distintos < r.total * 0.004, 'la capa deslizada no coincide: ' + JSON.stringify(r));
      }
      const lejos = await page.evaluate(() => __M.igual(700, 0));
      assert.strictEqual(lejos.pintadas, 1, 'al salirse de la capa se repinta una vez');
      if (!incl)
        for (const [k, r] of Object.entries(await page.evaluate(() => __M.casos()))) {
          assert(r.cambio > 0, k + ': no se nota');
          assert(r.viejo < 4000, k + ': la capa se quedó antigua ' + JSON.stringify(r));
        }
      const a = await page.evaluate(() => __M.arrastra());
      assert(a.dibujos <= a.fotogramas + 2, 'más de un dibujo por fotograma: ' + JSON.stringify(a));
      assert(a.pintadas <= 2 && Math.abs(a.movido) > 120, JSON.stringify(a));
      console.log(`Escala ${dsf}:`, JSON.stringify(a));
    }
    assert.deepStrictEqual(errors, []);
    console.log('Mapa correcto.');
  } finally {
    await browser.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
})().catch(e => {
  console.error(e);
  process.exit(1);
});

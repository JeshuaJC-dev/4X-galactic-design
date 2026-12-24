// Rendimiento: juega una partida grande con la IA llevando también al jugador y mide el turno, el mapa y los paneles.
// Uso: node tests/rendimiento.js [turnos] [opciones JSON]   (PERFIL=1 lista las funciones más costosas)
const { abre } = require('./comun');
const fs = require('fs'),
  os = require('os'),
  path = require('path');
const N = +(process.argv[2] || 200),
  opts = JSON.parse(process.argv[3] || '{"size":"l","rivals":5}');
// se mide una copia temporal de index.html con acceso a las variables internas del juego
const hook = `
{const o={end:endTurn,save,render,draw,mini:drawMini},T={};window.__T=T;
 const w=(k,f)=>function(...a){const t=performance.now();try{return f.apply(this,a)}finally{T[k]=(T[k]||0)+performance.now()-t}};
 endTurn=w('end',()=>{o.end();G.events=[]});save=w('save',o.save);render=w('render',o.render);draw=w('draw',o.draw);drawMini=w('mini',o.mini);
 const med=(f,n=15)=>{const a=[];for(let i=0;i<n;i++){const t=performance.now();f();a.push(performance.now()-t)}a.sort((x,y)=>x-y);return +a[n>>1].toFixed(2)};
 const fps=async(ms,move)=>{let p=performance.now(),t0=p;const a=[];while(p-t0<ms){await new Promise(requestAnimationFrame);const n=performance.now();a.push(n-p);p=n;if(move){move(p-t0);draw();drawMini()}}a.sort((x,y)=>x-y);
  return{fps:+(1000*a.length/a.reduce((x,y)=>x+y,0)).toFixed(1),p95ms:+a[Math.floor(a.length*.95)].toFixed(1),peor:+a.at(-1).toFixed(1)}};
 // azar fijo: así dos versiones con las mismas reglas juegan la misma partida
 let sd=12345;Math.random=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 window.__P={start(opt){newGame(0,Object.assign({},window.__opt||{},{shape:'espiral',lanes:'rutas',crisis:'on',diff:'normal',limit:999,seed:'RENDIMIENTO',vic:{conq:true,score:false}},opt));startCam(home());document.querySelectorAll('.ov').forEach(x=>x.hidden=true);G.events=[]},
  async turn(){if(G.over){G.over=null;G.end=null}G.events=[];evActive=null;document.querySelectorAll(".ov").forEach(x=>x.hidden=true);if(G.f[0].alive)ai(0);for(const k in T)delete T[k];const t=performance.now();nextTurn();const tot=performance.now()-t,r={...T};await new Promise(requestAnimationFrame);
   return{t:G.turn,tot,end:r.end-(r.save||0)-(r.render||0),save:r.save||0,render:(r.render||0)-(r.draw||0)-(r.mini||0),draw:r.draw||0,mini:r.mini||0}},
  info:()=>({turno:G.turn,planetas:G.planets.length,sistemas:G.sys.length,naves:G.ships.length,propios:G.f.map(f=>G.planets.filter(p=>p.owner===f.id).length),guardadoKB:Math.round(JSON.stringify(G).length/1024),vivos:G.f.filter(f=>f.alive).length}),
  gpu(){const g=document.createElement('canvas').getContext('webgl2');const e=g&&g.getExtension('WEBGL_debug_renderer_info');return g?g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER):'sin WebGL2'},
  async map(){const out={},h=home();SYSM=null;const z=ZGAL;for(const fx of ['alta','baja']){UOPT.fx=fx;for(const [n,s] of [['galaxia lejos',.5],['galaxia cerca',1]]){cam.x=G.W/2;cam.y=G.H/2;cam.z=z*s;draw();out[n+' · '+fx]={dibujoMs:med(draw),...await fps(2500,t=>{cam.x=G.W/2+Math.sin(t/400)*200})}}
    openSys(h.sys,true);render();out['sistema · '+fx]={dibujoMs:med(draw),...await fps(2500,()=>{})};leaveSys();await new Promise(r=>setTimeout(r,900))}UOPT.fx='alta';return out},
  // qué pesa en el mapa: fps en la vista de galaxia completa al quitar cada pieza
  async pieces(){const out={},se=ensureSens,no=NEON.on,dg=drawGal,eb=lens;leaveSys();SYSM=null;UOPT.fx='alta';cam.z=ZGAL*.5;const m=async n=>{galV++;await fps(400,()=>{});out[n]={dibujoMs:med(draw),...await fps(2000,t=>{cam.x=G.W/2+Math.sin(t/400)*200;cam.y=G.H/2})}};
   await m('completo');ensureSens=()=>{};const b0=senB;senB=[0,0,0,0];await m('sin sensores');ensureSens=se;senB=b0;NEON.on=()=>false;await m('sin neón');NEON.on=no;lens='dip';await m('sin territorio');lens=eb;drawGal=()=>{};await m('sin sistemas');drawGal=dg;
   const sh=G.ships;G.ships=[];await m('sin naves');G.ships=sh;await m('completo (repetido)');return{out,sensores:sensors(0).length,naves:G.f.map(f=>G.ships.filter(s=>s.owner===f.id).length)}},
  panels(){const out={};SYSM=null;const v0=view;for(const v of ['emp','sci','doc','dip','mkt','dsg','log','vic']){view=v;try{const d0=med(draw,5)+med(drawMini,5);out[v]=+(med(render,7)-d0).toFixed(1)}catch(e){out[v]='error '+e.message}}view=v0;render();return out}}}
`;
(async () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8'),
    i = src.lastIndexOf('}', src.lastIndexOf('</script>'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'iv-perf-')),
    file = path.join(dir, 'index.html');
  fs.writeFileSync(file, src.slice(0, i) + hook + src.slice(i));
  const browser = await abre({ args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } }),
      errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await page.goto('file:///' + file.replace(/\\/g, '/'));
    console.log('Gráfica:', await page.evaluate(() => __P.gpu()));
    await page.evaluate(o => __P.start(o), opts);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Profiler.enable');
    const prof = async (name, f) => {
      if (!process.env.PERFIL) return f();
      await cdp.send('Profiler.start');
      const r = await f(),
        { profile: p } = await cdp.send('Profiler.stop');
      const n = {},
        s = {};
      let t = 0;
      p.nodes.forEach(x => (n[x.id] = x));
      p.samples.forEach((id, k) => {
        const c = n[id].callFrame,
          q = c.functionName || '(anónima):' + c.lineNumber,
          d = p.timeDeltas[k];
        if (/^\((idle|program|root)\)$/.test(q)) return;
        s[q] = (s[q] || 0) + d;
        t += d;
      });
      console.log(
        `\nMás costoso en ${name} (% propio):`,
        Object.entries(s)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 14)
          .map(([k, v]) => `${k} ${((100 * v) / t).toFixed(1)}`)
          .join(' · '),
      );
      return r;
    };
    const turns = n =>
      page.evaluate(async n => {
        const r = [];
        for (let i = 0; i < n; i++) r.push(await __P.turn());
        return r;
      }, n);
    const all = [],
      rows = {};
    const step = 25;
    for (let k = 0; k < N; k += step) {
      const last = k + step >= N,
        r = last ? await prof('los últimos turnos', () => turns(step)) : await turns(step);
      all.push(...r);
      const a = q => +(r.reduce((x, y) => x + y[q], 0) / r.length).toFixed(1);
      rows[`${r[0].t}-${r.at(-1).t}`] = {
        total: a('tot'),
        peor: +Math.max(...r.map(x => x.tot)).toFixed(1),
        reglas: a('end'),
        guardar: a('save'),
        paneles: a('render'),
        mapa: a('draw'),
        mini: a('mini'),
      };
    }
    console.log('\nTurno completo (ms de media)');
    console.table(rows);
    console.log(JSON.stringify(await page.evaluate(() => __P.info())));
    console.log('\nMapa (dibujo = CPU; fps con el mapa en movimiento)');
    console.table(await prof('el mapa', () => page.evaluate(() => __P.map())));
    const pz = await page.evaluate(() => __P.pieces());
    console.log('Qué pesa en la galaxia completa');
    console.table(pz.out);
    console.log('Círculos de sensores:', pz.sensores, '· naves por imperio:', pz.naves.join(', '));
    console.log(
      'Refresco de la interfaz con cada panel abierto, sin el mapa (ms):',
      JSON.stringify(await page.evaluate(() => __P.panels())),
    );
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const slow = await turns(8);
    console.log('Con la CPU 4 veces más lenta, turno medio:', Math.round(slow.reduce((a, x) => a + x.tot, 0) / slow.length), 'ms');
    console.table(await page.evaluate(() => __P.map()));
    console.log('Errores:', JSON.stringify([...new Set(errors)]));
  } finally {
    await browser.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
})().catch(e => {
  console.error('FALLO', e.message);
  process.exit(1);
});

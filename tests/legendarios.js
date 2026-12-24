// Mundos y cadenas legendarias: todas las opciones funcionan, los nombres antiguos se convierten y no falta ninguna traducción.
// Uso: node tests/legendarios.js   (LISTA=1 enseña los textos en español que recorre)
const { src } = require('./comun');
const assert = require('node:assert/strict');
const load = lang =>
  new Function(
    'document',
    'localStorage',
    'LG',
    [
      'i18n.js',
      'logic',
      'meta',
      'sucesos.js',
      'federaciones.js',
      'flotas.js',
      'precursores.js',
      'situaciones.js',
      'companias.js',
      'deudas.js',
      'megaproyectos.js',
    ]
      .map(src)
      .join('\n') +
      `
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}
const TX_=new Set();save=()=>{};log=m=>TX_.add(m);moment=m=>TX_.add(m);showEnd=()=>{};
return function(assert){
 const add=x=>{assert(typeof x==='string'&&x&&!/[{}]|undefined|NaN/.test(x),String(x));TX_.add(x)},val=(x,c)=>typeof x==='function'?x(c):x;
 const keys=Object.keys(EV).filter(k=>LEG_ANOMK.includes(k)||LEG_CHAINS.some(([c])=>k.startsWith('ch_'+c+'_')));assert.equal(keys.length,20);
 for(const k of keys)for(let i=0;i<EV[k].o.length;i++)for(const mode of ['libre','propio','tope']){
  const keep=new Set(TX_);newGame(0,{seed:'L'+k,rivals:3,size:'m',crisis:'off',legend:'on'});const f=G.f[0];Object.assign(f,{cr:3000,cry:300,coh:100});
  const p=mode==='libre'?G.planets.find(p=>p.owner<0&&!isGas(p)):capitalOf(0),m=k.match(/^ch_(.+)_(\\d)$/);p.name='Zeta';
  if(mode==='tope')for(const b in f.tech)while(TL(0,b)<MAXL)grantScienceLevel(0,b);
  if(m)G.chains={active:{k:m[1],step:+m[2],nextTurn:G.turn,p:p.id,queued:true},done:{}};
  const E=EV[k],c={e:{k,p:p.id},p},o=E.o[i];TX_.clear();add(val(E.t,c));add(val(E.d,c));for(const q of E.o){add(val(q.l,c));add(val(q.h,c))}assert(!o.ok||o.ok(c),k);add(o.f(c));
  JSON.parse(JSON.stringify(G));for(const t of keep)TX_.add(t)}
 for(const k of LEG_FEATS){add(PFEATS[k].n);add(PFEATS[k].d)}for(const k in T)if(T[k].special)add(T[k].n);
 if(LG==='es'){if(LISTA)console.log([...TX_].join('\\n'));
  newGame(0,{seed:'M',rivals:1});const h=capitalOf(0),s=addShip(0,'kyb',h);for(const n in LEG_REN){s.name=n;h.name=n;s.adm={n,t:'ofe',v:1};initMeta();assert(s.name!==n&&h.name!==n&&s.adm.n!==n,n)}h.name='Vega';initMeta();assert.equal(h.name,'Vega');return}
 const part=x=>x.split(' · ').filter(t=>{t=t.trim();return !/^[−+]?[\\d,]+ (cr|ciencia)$/.test(t)&&!TRD[LG].has(t)&&!TRP[LG].some(([rx])=>rx.test(t))});
 const bad=[...TX_].filter(x=>!TRD[LG].has(x)&&(x.length>300||part(x).length));assert.deepEqual(bad,[],LG+': faltan '+bad.length);
 // lo traducido no conserva palabras del español ni huecos vacíos
 for(const x of TX_){const t=tr(x);assert(!/[{}]/.test(t),t);if(LG!=='pt')assert(!/ñ|¿|¡|(?<!\\p{L})(del|los|las|una|con|para|tus|ciencia|planeta)(?!\\p{L})/u.test(t),LG+': '+t);assert.equal((t.match(/Zeta/g)||[]).length,(x.match(/Zeta/g)||[]).length,t)}}
`.replace('LISTA', process.env.LISTA ? 'true' : 'false'),
  )(
    { documentElement: {} },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {}, removeItem() {} },
    lang,
  );
for (const l of process.env.LISTA ? ['es'] : ['es', 'en', 'pt', 'fr', 'de']) load(l)(assert);
if (!process.env.LISTA) console.log('OK legendarios: opciones, nombres antiguos y traducciones');

// Sucesos de meta/ y federaciones.js: recorre todas las opciones con buena y mala suerte y comprueba que no falta ninguna traducción.
// Uso: node tests/textos-sucesos.js   (LISTA=1 enseña los textos en español sin traducir al inglés)
const { src } = require('./comun');
const assert = require('node:assert/strict');
// los logros están en la interfaz: se leen sus textos fijos
const ach = [...src('ventanas').matchAll(/\{\s*(?:k:\s*'\w+',\s*)?n:\s*'([^']+)',\s*d:\s*'([^']+)'(?:,\s*c:|,\s*o:|,?\s*\},)/g)].flatMap(
  m => [m[1], m[2]],
);
assert(ach.length >= 52);
const load = lang =>
  new Function(
    'document',
    'localStorage',
    'LG',
    'LISTA',
    'ACHT',
    'assert',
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
const TX_=new Map(),RND=Math.random;let K_='';save=()=>{};log=()=>{};showEnd=()=>{};
const add=x=>{assert(typeof x==='string'&&!/[{}]|undefined|NaN/.test(x),K_+': '+x);if(x)TX_.set(x,K_)},val=(x,c)=>typeof x==='function'?x(c):x;moment=m=>add(m);
const keys=Object.keys(EV).filter(k=>!SUC[k]&&!EV[k].prec&&!EV[k].mid&&!/^mega_/.test(k)&&!['sit_deu','pre_socio','pide','opa','impago'].includes(k));assert(keys.length>60);
for(const k of keys)for(let i=0;i<(k==='eleccion'?5:EV[k].o.length);i++)for(const [suerte,modo] of [[.01,'libre'],[.99,'libre'],[.01,'propio'],[.99,'tope']])for(const foe of k==='contact'||k==='war'?[0,1,2,3,4,5,6,7,8,9,10,11]:[1,3]){
 K_='';Math.random=RND;moment=()=>{};newGame(0,{seed:'T'+k,rivals:3,size:'m',crisis:'on'});moment=m=>add(m);K_=k;const f=G.f[0];Object.assign(f,{cr:5000,cry:300,coh:300});f.wx=100;G.crisis=G.crisis||{};if(/^crisis/.test(k))G.crisis.k=Object.keys(CRISIS_TYPES)[i%Object.keys(CRISIS_TYPES).length];
 for(const j of [1,2,3])Object.assign(G.dip[j],{met:true,state:k==='agot'||k==='peaceoffer'?'war':'paz',op:modo==='propio'?-60:10,since:1});
 const o=foe>3||k==='contact'||k==='war'?1:foe;if(k==='contact'||k==='war')G.f[1].race=foe;
 const own=G.planets.find(p=>p.owner===0),p=modo==='libre'&&(ANOMK.includes(k)||LEG_ANOMK.includes(k)||k==='piratas'||k==='ch_prec_2')?G.planets.find(p=>p.owner<0&&!isGas(p)):own,m=k.match(/^ch_(.+)_(\\d)$/);if(k!=='refug')p.name='Zeta';
 if(modo==='tope'){for(const b in f.tech)while(TL(0,b)<MAXL)grantScienceLevel(0,b);f.rtech=Object.keys(RTECH);for(const s of G.ships)if(s.owner===0)s.adm={n:'X',t:'ofe',v:1}}else if(k==='heroe')addShip(0,'cru',own).name='Alba';
 if(m)G.chains={active:{k:m[1],step:+m[2],nextTurn:G.turn,p:p.id,queued:true},done:{}};
 const e={k,p:p.id,o,n:40,foe:o===1?2:1,cb:Object.keys(CB)[(foe+i)%Object.keys(CB).length],from:'Vega',src:2,sp:'3',mx:{3:1}};
 if(k==='refugiados'&&suerte>.5)delete e.sp;if(k==='eleccion'){f.gov.authority='dem';e.c=electionCands(0);while(e.c.length<3)e.c.push({...e.c[0],n:'Ada Vance'})}
 if(k==='fedvote'||k==='fedinv')continue;
 const sh=addShip(0,'fra',p);sh.name='Alba';const c={e,o,p,s:sh},E=EV[k];Math.random=()=>suerte;
 add(val(E.t,c));add(val(E.d,c));for(const q of E.o){add(val(q.l,c));add(val(q.h,c))}const q=E.o[i];if(!q.ok||q.ok(c))add(q.f(c))}
Math.random=RND;moment=()=>{};
// las votaciones de federación salen ya traducidas: se comprueba el resultado, no el texto en español
const FED_=[];newGame(0,{seed:'FED',rivals:3,size:'m'});for(const j of [1,2,3])Object.assign(G.dip[j],{met:true,state:'paz',op:40});
for(const v of [{k:'law',arg:'guerra:'+Object.keys(FEDL.guerra.o)[0]},{k:'add',arg:3},{k:'kick',arg:2},{k:'war',arg:3}])for(let i=0;i<3;i++){G.feds=[];const fd=fedNew('mar',[1,0,2],'Vega');if(!G.feds.includes(fd))G.feds.push(fd);fd.vote={...v,by:1,votes:{1:'yes',2:i?'no':'abs'}};
 const c={e:{k:'fedvote',o:1,fed:fd.id},o:1},E=EV.fedvote;FED_.push(E.t,E.d(c),val(E.o[i].l,c),val(E.o[i].h,c),E.o[i].f(c))}
for(let i=0;i<2;i++){G.feds=[];const fd=fedNew('mar',[1,2],'Vega');if(!G.feds.includes(fd))G.feds.push(fd);const c={e:{k:'fedinv',o:1,fed:fd.id},o:1},E=EV.fedinv;FED_.push(E.t(c),E.d(c),E.o[i].l,E.o[i].h,E.o[i].f(c))}
moment=m=>add(m);K_='logro';ACHT.forEach(add);for(const k in VIC){add(VIC[k].v);add(VIC[k].d.replace(/ (Siempre activa|Los rivales).*$/,''))}
const L=LISTA?'en':LG,part=x=>x.split(' · ').filter(t=>{t=t.trim();return !TRD[L].has(t)&&!TRP[L].some(([rx])=>rx.test(t))});
if(L!=='es'){const bad=[...TX_].filter(([x])=>!TRD[L].has(x)&&!TRP[L].some(([rx])=>rx.test(x))&&(x.length>300||part(x).length));
 if(LISTA)console.log(TX_.size,bad.length+'\\n'+bad.map(([x,k])=>k+'\\t'+x).join('\\n'));else assert.deepEqual(bad,[],L+': faltan '+bad.length)
 if(!LISTA)for(const [x,k] of [...TX_,...FED_.map(x=>[x,'federación'])]){const t=tr(x);assert(!/[{}]/.test(t),t);if(L!=="pt")assert(!/ñ|¿|¡|(?<!\\p{L})(del|los|las|una|con|para|tus|ciencia|planeta|imperio|mercader|agresivo|científico|expansionista|diplomático)(?!\\p{L})/u.test(t.replace(/«[^»]*»/g,'')),L+' '+k+': '+t)}}
return TX_.size`,
  )(
    { documentElement: {} },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {}, removeItem() {} },
    lang,
    !!process.env.LISTA,
    ach,
    assert,
  );
if (process.env.LISTA) load('es');
else {
  const n = ['es', 'en', 'pt', 'fr', 'de'].map(load);
  console.log('OK textos de sucesos y logros:', n[0], 'textos en 5 idiomas');
}

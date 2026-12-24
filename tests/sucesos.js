// Sucesos con condiciones: datos correctos, todas las opciones, consecuencias, frecuencia y traducciones.
const { src } = require('./comun');
const assert = require('node:assert/strict');
const load = lang =>
  new Function(
    'document',
    'localStorage',
    'LG',
    src('i18n.js') +
      '\n' +
      src('logic') +
      '\n' +
      src('meta') +
      '\n' +
      src('sucesos.js') +
      `
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}
save=()=>{};log=()=>{};moment=()=>{};showEnd=()=>{};
return function(assert){
 const ctx=e=>({e,o:e.o,p:e.p!=null?P(e.p):null}),setup=(race,seed)=>{newGame(race,{seed,rivals:3});G.turn=40;G.events=[];const f=G.f[0];f.cr=5000;f.coh=500;const cap=capitalOf(0),k=spKey(1);
  for(const j of [1,2,3]){const d=G.dip[j];d.met=true;d.state='paz';d.op=0;d.vas=false}
  const q=G.planets.filter(p=>p.owner===-1&&!isGas(p)).slice(0,5);for(const p of q)Object.assign(p,{owner:0,pop:120,mines:20,fac:20,labs:10,def:5,dCry:300,tax:10});OWNV++;q[0].mix={[k]:.6,[spKey(0)]:.4};q[1].yard=true;return{f,cap,k,q}};
 // datos: referencias, efectos y textos válidos
 const isT=new Set();for(const s of Object.values(SUC))for(const o of s.o)if(o.th)isT.add(o.th[0]);
 for(const k in SUC){const s=SUC[k];assert(s.o.length>=2,k);assert(s.q||isT.has(k),k+' no puede salir nunca');
  for(const o of s.o){const F=[o.fx,...(o.fx.rnd?[o.fx.rnd[1],o.fx.rnd[2]]:[])];for(const fx of F)for(const x in fx)assert(x==='rnd'||FX[x],k+' '+x);assert(Object.keys(o.fx).length,k);if(o.th){assert(SUC[o.th[0]],k);assert(o.th[1]<=o.th[2]&&o.th[3]<=1)}}
}
 // siempre queda una opción disponible sin dinero ni cohesión
 {const {f}=setup(0,'S0');f.cr=0;f.coh=0;for(const k in SUC)assert(EV[k].o.some(o=>o.ok({})),k+' sin salida')}
 // todas las opciones de todos los sucesos se aplican sin romper nada
 const T=[];for(const k in SUC)for(let i=0;i<SUC[k].o.length;i++)for(const win of [0,.999]){const {f,q,k:sp}=setup(0,'S1');f.gov.ethics={igu:1,mat:2};if(/juicio|presos|carta/.test(k)){G.dip[1].state='war';warOf(1)}
  const c=ctx({k,p:q[0].id,o:1,sp}),R=Math.random;T.push(EV[k].t(c),EV[k].d(c),EV[k].o[i].l,EV[k].o[i].h);Math.random=()=>win;const r=EV[k].o[i].f(c);Math.random=R;T.push(r);
  assert(!/[{}]|undefined|NaN/.test(T.slice(-5).join()),T.slice(-5).join());for(const p of G.planets){assert(Number.isFinite(p.pop)&&p.pop>=0&&p.fac>=0&&p.def>=0);if(p.mix)assert(Math.abs(Object.values(p.mix).reduce((a,v)=>a+v,0)-1)<1e-6)}
  assert(Number.isFinite(stab(q[0]))&&Number.isFinite(stabMult(q[0])));JSON.parse(JSON.stringify(G));for(let n=0;n<2;n++)endTurn()}
 if(LG!=='es'){const bad=[...new Set(T)].filter(t=>t.split(' · ').some(x=>!TRD[LG].has(x)&&!TRP[LG].some(([rx])=>rx.test(x))));assert.deepEqual(bad,[],LG);return}
 // condiciones: especie, guerra, derechos y convicciones
 {const {f,q,k}=setup(1,'S2');assert(SUC.s_guer.q()&&!SUC.s_dipl.q());f.wx=0;assert(!SUC.s_madres.q());G.dip[1].state='war';warOf(1).k=0;assert(!SUC.s_presos.q());warOf(1).k=300;f.wx=50;assert.equal(SUC.s_presos.q().o,1);assert(SUC.s_madres.q());assert(!SUC.s_veteranos.q());
  f.gov.ethics={mil:2,aut:1};f.rights={[k]:'ser'};assert(SUC.s_fuga.q());assert(!SUC.s_marcha.q()&&!SUC.s_festival.q());f.rights={};assert(SUC.s_marcha.q());
  f.gov.ethics={ais:2,mil:1};assert(!SUC.s_marcha.q(),'un Xenófobo no puede dar la ciudadanía');q[2].occ={f:1,t:G.turn};assert.equal(SUC.s_resist.q().p,q[2].id)}
 // consecuencia diferida: llega a su turno y se descarta si ya no tiene sentido
 {const {f,q,k}=setup(0,'S3'),c=ctx({k:'s_marcha',p:q[0].id,sp:k});f.gov.ethics={igu:1,mat:2};EV.s_marcha.o[1].f(c);assert.equal(G.evq.length,1);const e=G.evq[0];assert(e.t>=G.turn+10&&e.t<=G.turn+15);
  stepSucesos();assert.equal(G.events.length,0);const t0=G.turn;G.turn=e.t;stepSucesos();assert.equal(G.events[0].k,'s_promesa');assert.equal(G.evq.length,0);
  EV.s_promesa.o[0].f(ctx(G.events[0]));assert.equal(rightOf(0,k),'ciu');G.events=[];G.evq=[{k:'s_promesa',t:G.turn,p:q[0].id,sp:k}];stepSucesos();assert.equal(G.events.length,0,'ya son ciudadanos');
  G.evq=[{k:'s_red',t:G.turn,p:q[0].id,sp:k}];q[0].owner=1;stepSucesos();assert.equal(G.events.length,0,'el planeta ya no es tuyo')}
 // los efectos temporales caducan
 {const {q}=setup(0,'S4'),p=q[1],s=stab(p),m=stabMult(p);p.tax=10;FX.st.a([-20,3],{p});FX.pr.a([-20,3],{p});assert(stab(p)===Math.max(0,s-20));assert(stabMult(p)<m);G.turn+=3;stepSucesos();assert.equal(p.tm,null);assert.equal(stab(p),s)}
 // frecuencia: ni avalancha ni silencio, y sin repetir enseguida
 {let n=0;const seen={},last={};for(let g=0;g<6;g++){const {f}=setup(g,'F'+g);G.evh={};for(let i=0;i<200;i++){G.turn++;stepSucesos();pickSuceso(G.planets.filter(p=>p.owner===0));for(const e of G.events){n++;seen[e.k]=1;const u=g+e.k;if(SUC[e.k]?.q){assert(!(G.turn-last[u]<SUC_CD),e.k+' repetido');last[u]=G.turn}}G.events=[]}}
  const per=1200/n;assert(per>7&&per<16,'un suceso cada '+per.toFixed(1)+' turnos');assert(Object.keys(seen).length>=18,Object.keys(seen).join())}
}`,
  )(
    { documentElement: {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {}, removeItem() {} },
    lang,
  );
for (const l of ['es', 'en', 'pt', 'fr', 'de']) load(l)(assert);
console.log('OK sucesos: datos, opciones, condiciones, consecuencias, frecuencia y traducciones');

// Precursores: las cuatro historias de principio a fin, los tres finales, el arma, el socio, partidas antiguas y traducciones.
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
const TX_=[];save=()=>{};log=m=>TX_.push(m);moment=m=>TX_.push(m);showEnd=()=>{};
return function(assert){
 const ctx=e=>({e,o:e.o,p:e.p!=null?P(e.p):null}),EVT=[],txt=x=>{TX_.push(x);EVT.push(x);assert(!/[{}]|undefined|NaN/.test(x),x);return x},val=(x,c)=>typeof x==='function'?x(c):x;
 const start=(seed,k)=>{newGame(0,{seed,rivals:3,size:'m',crisis:'off'});G.events=[];G.f[0].cr=3000;G.f[0].coh=300;const pr=precOf();if(k)pr.k=k;return pr};
 const resolve=pick=>{while(G.events.length){const e=G.events.shift(),E=EV[e.k];if(!E||!/^pre_/.test(e.k))continue;const c=ctx(e);txt(val(E.t,c));txt(val(E.d,c));for(const o of E.o){txt(val(o.l,c));txt(val(o.h,c))}const i=pick(e.k,E.o.length),o=E.o[i];assert(!o.ok||o.ok(c),e.k+' '+i);txt(o.f(c))}};
 const jump=pid=>{let s=G.ships.find(s=>s.owner===0&&s.type==='exp')||addShip(0,'exp',capitalOf(0));const p=P(pid);Object.assign(s,{at:pid,x:p.x,y:p.y,sys:p.sys,dest:null,goal:null,auto:false})};
 // recorre la historia: devuelve el turno de cada pista
 const play=(seed,k,fin,op=0)=>{const pr=start(seed,k),when=[];let n=0;for(let i=0;i<160&&!pr.out;i++){G.turn++;precStep();resolve((e,l)=>e==='pre_final'?fin:e==='pre_sitio'?0:Math.min(op,l-1));if(pr.n>n){n=pr.n;when.push(G.turn)}
   if(pr.at!=null)jump(pr.at);if(pr.site!=null)jump(pr.site)}
  assert(pr.out,'la historia termina '+seed);assert.equal(pr.n,4);assert.equal(pr.pl.length,4);return{pr,when}};
 for(const k in PREC)for(let fin=0;fin<3;fin++)for(const op of [0,1]){const {pr}=play('P'+k+fin,k,fin,op),f=G.f[0];assert.equal(pr.out,['est','arm','sel'][fin]);
  assert.equal(hasRelic(0,PREC[k].rel),fin===0);assert.equal(hasRelic(0,'sello'),fin===2);JSON.parse(JSON.stringify(G))}
 // cada reliquia mejora lo que dice
 for(const [k,fn] of [['plano',()=>-B(0,'ship')],['plano',()=>B(0,'fac')],['voz',()=>cohRate(0)],['voz',()=>stab(Object.assign(capitalOf(0),{tax:20}))],['semillero',()=>growth(capitalOf(0))],['semillero',()=>maxPop(capitalOf(0),0)],['ojo',()=>st('exp',0).scan],['ojo',()=>B(0,'def')],['sello',()=>stab(Object.assign(capitalOf(0),{tax:20}))]]){start('R');const a=fn();grantRelic(0,k);assert(fn()>a,k+' '+a+' '+fn())}
 // el arma: solo en guerra, cobra cohesión, se recarga y ofende
 for(const k in PREC){const {pr}=play('A'+k,k,1),foe=G.planets.find(p=>p.owner===1);Object.assign(foe,{def:12,fac:20,pop:200,gar:50});seen(foe);const S=foe.sys;for(const i of [1,2,3]){G.dip[i].met=true;G.dip[i].op=0;G.dip[i].state='paz'}
  pr.cd=0;G.f[0].coh=200;assert.equal(preFire(S),false,'en paz no');G.dip[1].state='war';warOf(1);assert(preTargets().some(t=>t.s===S));const sh=addShip(1,'cru',foe),hp=sh.hp,ore=capitalOf(0).ore;assert(preFire(S));
  assert(k==='arq'?foe.def===0&&foe.fac===10&&capitalOf(0).ore>ore:k==='cor'?foe.riot===G.turn+8&&foe.gar===20:k==='jar'?foe.pop===130:foe.def===3&&sh.hp<hp*.5,k);
  assert.equal(G.f[0].coh,200-PRE_COH);assert(G.dip[1].op<G.dip[2].op&&G.dip[2].op<0);txt(preFireWhy());assert.equal(preFire(S),false,'recarga');G.turn+=PRE_CD;assert.equal(preFireWhy(),'');G.f[0].coh=0;txt(preFireWhy())}
 // el socio: comparte la reliquia si se estudia y se enfada si se convierte en arma
 for(const fin of [0,1]){const pr=start('S'+fin,'vig');for(const i of [1,2,3])Object.assign(G.dip[i],{met:true,state:'paz',op:20});let who=null;for(let i=0;i<200&&!pr.out;i++){G.turn++;precStep();if(G.events.some(e=>e.k==='pre_socio'))who=G.events.find(e=>e.k==='pre_socio').o;resolve(e=>e==='pre_final'?fin:0);if(pr.at!=null)jump(pr.at);if(pr.site!=null&&who!=null)jump(pr.site)}
  assert.equal(pr.sh,who);assert(who!=null);if(!fin)assert.equal((G.f[who].relics||[]).length,1);else assert(G.dip[who].op<20)}
 // la expedición espera sin nave en órbita y sigue cuando vuelve
 {const pr=start('E','jar');Object.assign(pr,{n:4,site:prePick(4),seen:true});jump(pr.site);assert(preSend());assert.equal(preSend(),false);G.ships=G.ships.filter(s=>s.owner!==0);G.turn++;precStep();precStep();assert.equal(pr.left,PRE_T);jump(pr.site);for(let i=0;i<PRE_T;i++)precStep();assert.equal(G.events.filter(e=>e.k==='pre_final').length,1);precStep();assert.equal(G.events.filter(e=>e.k==='pre_final').length,1,'no se repite')}
 // excavar da pista; sin explorar llega sola; tutorial, IA y guardados antiguos
 {const pr=start('X');const p=capitalOf(0);assert(precDig(p));assert.equal(pr.n,1);const q=start('X2');G.turn=PRE_FIRST;precStep();assert.equal(q.n,1);delete G.prec;precStep();assert(G.prec);const a=precOf().k;delete G.prec;assert.equal(precOf().k,a,'la misma semilla da la misma civilización');G.f[0].bot=true;assert.equal(precOf(),null);newTutorial();precStep();assert.equal(precOf(),null)}
 {const ks={};for(let i=0;i<60;i++)ks[start('K'+i).k]=1;assert.equal(Object.keys(ks).length,4)}
 for(const r of Object.values(RELICS))if(r.b){TX_.push(r.n,r.d)}for(const C of Object.values(PREC))TX_.push(C.n,C.s,C.arm.n,C.arm.d);
 if(LG==='es'){
  // ritmo real: un explorador en automático y turnos completos
  const R=[];for(let g=0;g<8;g++){const pr=start('J'+g);addShip(0,'exp',capitalOf(0));for(const s of G.ships)if(s.owner===0&&s.type==='exp')s.auto=true;const t=[];for(let i=0;i<160&&pr.site==null;i++){for(const j of [1,2,3])Object.assign(G.dip[j],{state:'paz',since:G.turn,op:20});capitalOf(0).def=60;{/* sin explorador, o con el suyo encerrado tras fronteras ajenas, el jugador manda otro */const ex=G.ships.filter(s=>s.owner===0&&s.type==='exp'),to=pr.at??pr.site;if(!ex.length||to!=null&&!ex.some(s=>s.at==null||s.at===to||canReach(s,to)))addShip(0,'exp',capitalOf(0))}for(const s of G.ships)if(s.owner===0&&s.type==='exp')s.auto=true;endTurn();G.events=G.events.filter(e=>/^pre_/.test(e.k));const n=pr.n;resolve(()=>1);while(t.length<pr.n)t.push(G.turn);if(G.over)break}if(pr.site!=null)t.push(G.turn);R.push(t)}
  const done=R.filter(t=>t.length===5);console.log('con un explorador en automático, turnos de cada pista y de la ruina:',R.map(t=>t.join('-')).join(' | '));assert(done.length===8,'la historia avanza sola explorando');
  const w=[];for(let i=0;i<12;i++)w.push(play('W'+i,null,0).when);const m=j=>w.reduce((a,x)=>a+x[j],0)/w.length;assert(m(3)>35&&m(3)<75,'ritmo '+m(3));console.log('pistas en los turnos',[0,1,2,3].map(j=>m(j).toFixed(0)).join(', '),'como pronto (con la nave ya en el sitio)')}
 else{const mine=TX_.filter(t=>/precurs|ruina|símbol|expedici/i.test(t)||Object.values(PREC).some(C=>[C.n,C.s,C.arm.n,C.arm.d].includes(t))||Object.values(RELICS).some(r=>r.b&&(r.n===t||r.d===t))),bad=mine.concat(EVT.filter(t=>!t.startsWith(tr('Reliquia')+':')));
  const vals=new Set(TRD[LG].values()),ok=x=>{x=x.trim();return !x||TRD[LG].has(x)||vals.has(x)||TRP[LG].some(([rx])=>rx.test(x))};assert.deepEqual([...new Set(bad)].filter(t=>!t.split(' · ').every(ok)),[],LG)}
}`,
  )(
    { documentElement: {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {}, removeItem() {} },
    lang,
  );
for (const l of ['es', 'en', 'pt', 'fr', 'de']) load(l)(assert);
console.log('OK precursores: historias, finales, arma, socio, expedición y traducciones');

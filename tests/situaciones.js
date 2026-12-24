// Situaciones con barra y crisis de media partida: las dos amenazas, todas las salidas, rebelión, impago, primer contacto, partidas antiguas y traducciones.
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
const TX_=new Set(),RND=Math.random;let rec=true;save=()=>{};showEnd=()=>{};
return function(assert){
 const txt=x=>{assert(typeof x==='string'&&!/[{}]|undefined|NaN/.test(x),String(x));if(x&&rec)TX_.add(x);return x},val=(x,c)=>typeof x==='function'?x(c):x;
 log=m=>txt(m);moment=m=>txt(m);
 const start0=newGame;newGame=(...a)=>{const r=rec;rec=false;start0(...a);rec=r};
 const met=(op=20)=>{for(const i of [1,2,3]){delete G.dip[i].ct;Object.assign(G.dip[i],{met:true,state:'paz',op,trust:0})}};
 const start=(seed,k)=>{newGame(0,{seed,rivals:3,size:'m',crisis:'on'});G.events=[];Object.assign(G.f[0],{cr:3000,coh:300});capitalOf(0).ore=3000;if(k){met();const m=midOf();m.k=k;G.turn=50;assert(midStart());assert(midOn());rec=false}return G.mid};
 const go=n=>{for(let i=0;i<n;i++){G.turn++;sitStep()}};
 // lo que se ve en el Diario
 const cards=()=>{rec=true;for(const x of situations()){assert(x.v>=0&&x.v<=100&&x.id&&x.c,x.id);[x.n,x.d,x.e,x.b,...(x.why||[])].filter(Boolean).forEach(txt)}rec=false;return situations()};
 const card=id=>cards().find(x=>x.id===id);
 // cada suceso con todas sus opciones
 const ask=(k,i)=>{const e=G.events.find(e=>e.k===k);assert(e,'falta '+k);G.events=G.events.filter(x=>x!==e);const c={e,o:e.o,p:e.p!=null?P(e.p):null},E=EV[k];rec=true;txt(val(E.t,c));txt(val(E.d,c));for(const o of E.o){txt(val(o.l,c));txt(val(o.h,c))}const o=E.o[i];if(o.ok&&!o.ok(c)){rec=false;return false}txt(o.f(c));rec=false;return true};
 for(const k of ['cau','maq']){const C=MIDC[k];rec=true;[C.n,C.bar,C.d,C.end,C.pay.l,C.under.l,C.aim.l].forEach(txt);
  // empieza: nave principal, suceso y tarjeta
  let m=start('A'+k,k);assert.equal(midShip().type,C.ship);assert(P(m.p).owner<0);assert.notEqual(P(m.p).sys,capitalOf(0).sys);assert.equal(card('mid').v,m.v);JSON.parse(JSON.stringify(G));
  // pagar da tregua, sube el precio y vuelven a pedir
  const cr=G.f[0].cr,ore=capitalOf(0).ore,n0=midPayN();G.pirates.truce=0;assert(hostile(C.o,0));rec=true;assert(ask('mid_'+k+'_1',0));assert.equal(k==='cau'?cr-G.f[0].cr:ore-capitalOf(0).ore,n0);assert(!hostile(C.o,0),'tregua');assert(hostile(C.o,1));assert(midPayN()>n0);rec=true;txt(midWhy('pay'));rec=false;assert.equal(midAct('pay'),false);
  go(MID_PAY-1);assert(ask('mid_'+k+'_t',0));assert(midTruce()>=MID_PAY-1);go(midTruce()-1);assert(ask('mid_'+k+'_t',1));go(3);assert(hostile(C.o,0));assert(!G.events.some(e=>e.k==='mid_'+k+'_t'),'no insiste');
  // sin dinero no se puede, y lo dice
  Object.assign(G.f[0],{cr:0,coh:0});capitalOf(0).ore=0;rec=true;for(const a of ['pay','under','coal','aim']){assert(txt(midWhy(a)));assert.equal(midAct(a,1),false)}rec=false;
  // trabajo en la sombra: cinco veces y se acaba sin batalla
  m=start('B'+k,k);G.events=[];G.f[0].cr=5000;for(let i=0;i<5;i++){rec=true;assert(midAct('under'));if(i<4){assert(txt(midWhy('under')).startsWith('Espera'));m.uT=G.turn}rec=false}assert.equal(m.out,'sub');assert(!midOn());assert(!G.ships.some(s=>s.owner===MAQ||s.type==='cau'||s.type==='pbase'));
  for(let i=0;i<3;i++){const cp=structuredClone(G);assert(ask('mid_'+k+'_fin',i));G=cp}
  rec=true;txt(midWhy('pay'));rec=false;
  // señalar a un rival: descubierto y sin descubrir
  for(const r of [.1,.9]){m=start('C'+k,k);const v=G.dip[2].op;Math.random=()=>r;rec=true;assert(midAct('aim',2));rec=false;Math.random=RND;assert.equal(midAim(),2);assert.equal(G.dip[2].op<v,r<.35);rec=true;txt(midWhy('aim'));rec=false;m.aim.t=G.turn;assert.equal(midAim(),null)}
  // frente común: solo entra quien te aprecia, y sus flotas van a por la nave
  m=start('D'+k,k);met(-60);rec=true;assert(midAct('coal'));assert.equal(m.coal,null);assert(txt(midWhy('coal')).startsWith('Espera'));m.cT=0;met(30);assert(midAct('coal'));txt(midWhy('coal'));rec=false;assert.deepEqual(m.coal.m,[1,2,3]);assert.equal(midFoe(1),midShip());m.coal.t=G.turn;assert.equal(midFoe(1),null);
  // batalla: gana el jugador, su frente o un tercero
  for(const [os,coal,out] of [[[0,C.o],0,'win'],[[1,C.o],1,'win'],[[1,C.o],0,'ia']]){m=start('E'+k,k);G.events=[];if(coal)midAct('coal');const s=midShip();G.ships=G.ships.filter(x=>x!==s);rec=true;midKill([s],null,os[0],os);rec=false;assert.equal(m.out,out);assert.equal(G.events.some(e=>e.k==='mid_'+k+'_fin'),out==='win');
   if(out==='win')for(let i=0;i<3;i++){const cp=structuredClone(G);assert(ask('mid_'+k+'_fin',i));G=cp}go(3);assert(!midOn())}
  for(const o of [1,2]){m=start('F'+k+o,k);rec=true;midEnd('ia',o);m.on=true;midEnd('ia');m.on=true;midEnd('fin');rec=false}
  // se apaga sola, y sin el jugador los demás acaban uniéndose
  m=start('G'+k,k);G.events=[];rec=true;for(let i=0;i<MID_LEN+2&&midOn();i++){go(1);if(i===45)assert(m.coal&&m.coal.ia)}rec=false;assert(!midOn());assert(['fin','ia'].includes(m.out));
  // texto con la capital ajena como objetivo y mapa sin crisis
  start('H'+k,k);G.opt.crisis='off';delete G.mid;G.turn=100;go(5);assert(!midOn(),'con la crisis apagada no llega')}
 // caudillo: cada corsario caído le quita poder; a 100 lanza el gran saqueo
 {let m=start('I','cau');m.v=50;midKill([{type:'pir'},{type:'pir'}],null,0,[0]);assert.equal(m.v,46);midRob();assert.equal(m.v,48);assert(pirMax()>4&&pirLoot()>25);
  for(const o of [0,1]){m=start('J'+o,'cau');G.pirates.truce=0;for(const f of G.f)f.cr=f.id===o?9999:0;m.v=100;rec=true;go(1);rec=false;const c=capitalOf(o);assert.equal(m.v,55);assert(G.ships.filter(s=>s.type==='pir'&&(s.goal===c.id||s.dest===c.id)).length>=6,'saqueo '+o)}}
 // Relojeros: toman sistemas, paran planetas (la capital nunca) y dan la hora
 {let m=start('K','maq'),mx=0;for(let i=0;i<30&&midOn();i++){endTurn();G.events=[];mx=Math.max(mx,maqSys().size)}assert(mx>=2,'sistemas tomados '+mx);assert(m.v>0);m=start('K2','maq');for(let i=0;i<8;i++)endTurn();G.events=[];assert(maqSys().size>=1);
  const p=G.planets.find(q=>q.owner<0&&q.sys!==capitalOf(0).sys&&!isGas(q));Object.assign(p,{owner:0,pop:50,def:0,fac:10});OWNV++;G.ships=G.ships.filter(s=>s.at!==p.id);midRel(p);const w=stab(p);go(2);assert(p.clk>0);rec=true;go(6);rec=false;assert.equal(p.owner,-1);assert.equal(p.pop,0);
  const c=capitalOf(0);c.def=0;G.ships=G.ships.filter(s=>s.at!==c.id);for(let i=0;i<4;i++)midRel(c);go(12);assert.equal(c.owner,0,'la capital aguanta');
  m=start('L','maq');for(const q of G.planets.filter(q=>q.owner<0).filter((q,i,a)=>a.findIndex(z=>z.sys===q.sys)===i).slice(0,maqNeed()))midRel(q);const s=addShip(0,'cru',capitalOf(0)),hp=s.hp;rec=true;go(3);rec=false;assert.equal(m.v,100);assert(s.hp<hp,'pulso')}
 // turno de inicio y reparto entre las dos amenazas
 {const ks={};for(let i=0;i<60;i++){newGame(0,{seed:'Z'+i,rivals:3,size:'m'});const m=midOf();ks[m.k]=(ks[m.k]||0)+1;assert(m.at>=42&&m.at<=74,'turno '+m.at);const a=JSON.stringify(m);delete G.mid;assert.equal(JSON.stringify(midOf()),a)}assert(ks.cau>15&&ks.maq>15,JSON.stringify(ks))}
 // rebelión: sube sola con mala estabilidad, y las tres formas de frenarla
 {const col=seed=>{start(seed);const p=G.planets.find(q=>q.owner<0&&!isGas(q)&&q.sys!==capitalOf(0).sys);Object.assign(p,{owner:0,pop:60,tax:30,occ:null});OWNV++;p.tm=[{s:-60,t:999}];return p};
  let p=col('R1');rec=true;G.f[0].wx=70;G.f[0].cr=500;assert(rbRate(p)>0);go(1);assert(p.rb>0);p.rb=48;go(1);const x=card('reb:'+p.id);assert(x.bad&&x.why.length);txt(rbWhy(p,'rep'));assert.equal(rbAct(p,'rep'),false);
  const a=p.rb;rec=true;assert(rbAct(p,'conc'));assert.equal(p.rb,a-25);assert(txt(rbWhy(p,'conc')).startsWith('Espera'));p.rbT=0;addShip(0,'fra',p);assert(rbAct(p,'rep'));assert(p.pop<60);assert(rbAct(p,'tax'));assert.equal(p.tax,5);txt(rbWhy(p,'tax'));
  p.tax=30;p.tm=[{s:-60,t:999}];p.rb=99.5;go(1);assert.notEqual(p.owner,0,'se independiza');
  const c=(start('R2'),capitalOf(0));c.tm=[{s:-90,t:999}];c.tax=30;c.rb=99;rec=true;go(1);assert.equal(c.owner,0);assert(c.riot>G.turn);card('reb:'+c.id);
  p=col('R3');p.tm=[];p.tax=5;p.rb=40;const r=rbRate(p);go(1);assert(r<0?p.rb<40:p.rb>=40);
  // causas
  p=col('R4');p.occ={f:1,t:G.turn};p.subj={m:'som',t:1};G.f[0].wx=90;met();G.dip[1].state='war';rec=true;const seen_=new Set();for(const d of [{},{occ:null,subj:null},{tm:[],tax:5},{mix:{0:.4,3:.6}},{temp:0}]){Object.assign(p,d);rbCause(p).forEach(z=>{seen_.add(z);txt(z)})}assert(seen_.size>=4,[...seen_].join());
  ['impuestos altos','guerra','convivencia entre especies','planeta sometido','ocupación','desgaste de la guerra','mal clima','opresión','sucesos recientes','edicto de sobrecarga'].forEach(txt);rec=false}
 // impago: avisa antes, sube, la flota se deteriora desde 40, préstamo y elección a 100
 {start('M');const f=G.f[0];f.cr=20;for(let i=0;i<60;i++)addShip(0,'aco',capitalOf(0));assert(netCr()<0);rec=true;assert(card('deu'),'avisa antes de quedarse a cero');f.cr=0;assert.equal(dbtPay(false),false);dbtPay(false);assert.equal(dbtPay(false),true);card('deu');f.dbt=100;sitStep();rec=true;
  for(let i=0;i<3;i++){const cp=structuredClone(G);assert(ask('sit_deu',i));assert(G.f[0].dbt<=25);if(i===0){assert(G.f[0].loan);const cr=G.f[0].cr=1000;assert.equal(takeLoan(),false);rec=true;for(let j=0;j<LOAN.t;j++)dbtStep();assert.equal(G.f[0].loan,null);assert.equal(cr-G.f[0].cr,LOAN.n*LOAN.t)}if(i===1)assert.equal(G.ships.filter(s=>s.type==='aco').length,40);G=cp}
  G.ships=G.ships.filter(s=>s.type!=='aco');G.f[0].cr=900;G.f[0].dbt=30;rec=true;assert(netCr()>0);assert.equal(card('deu').r,-15);dbtPay(true);dbtPay(true);assert.equal(G.f[0].dbt,0);assert(!card('deu'))}
 // primer contacto: tarda, se puede acelerar o alargar para espiar
 {start('N');for(const i of [1,2,3])Object.assign(G.dip[i],{met:false});rec=true;assert(ctSee(1));assert.equal(G.dip[1].met,false);card('con:1');const a=ctRate(1);assert(ctAct(1,'go'));assert.equal(G.dip[1].ct,25);txt(ctWhy(1));assert.equal(ctAct(1,'go'),false);assert(ctAct(1,'mode'));assert(ctRate(1)<a);card('con:1');for(let i=0;i<12&&!G.dip[1].met;i++)go(1);assert(G.dip[1].met);assert(G.dip[1].spy>G.turn+10);assert(!card('con:1'));ctSee(2);G.f[2].alive=false;go(1);assert.equal(G.dip[2].ct,undefined);
  G.f[0].wx=55;card('wx');rec=false}
 // tutorial, IA y partidas antiguas
 {newTutorial();sitStep();assert.equal(midOf(),null);assert.deepEqual(situations(),[]);start('O');G.f[0].bot=true;sitStep();assert.deepEqual(situations(),[]);start('Q');delete G.mid;G.turn=150;sitStep();assert(G.mid&&G.mid.at>150,'una partida avanzada recibe unos turnos de margen')}
 // turnos completos con cada amenaza, sin errores y guardando
 if(LG==='es')for(const k of ['cau','maq'])for(let g=0;g<2;g++){rec=false;start('T'+k+g,k);for(let i=0;i<30&&!G.over;i++){endTurn();G.events=[];if(i%10===0){G=JSON.parse(JSON.stringify(G));situations()}}}
 rec=true;['Pedir un frente común','Hacer concesiones','Bajar impuestos al 5 %','Mejora la estabilidad','Enviar tropas a la calle','−45 · −6 % de población','Pedir un préstamo','devuelves 35 × 14 t','Ya debes 35 × 3 t','Vender en el mercado','Mineral y cristal','Revisar las flotas','Mantenimiento: 20 por turno','Enviar lingüistas','40 créditos · +25','Saludar abiertamente','Observar en silencio','Más rápido','Más lento · 15 t de espionaje','Negociar la paz','Capitanes sobornados','Mecanismo descifrado','Sistemas tomados: 3 de 5','Corsarios en activo: 4','Tregua contigo: 3 t','Apunta a','Frente común','estable','por turno','llega a 100 en 4 t','se resuelve en 4 t','más máquinas en 3 t','Gran Reloj','120 créditos · 12 t','200 de mineral · 12 t','El gran saqueo','El mecanismo está completo','Señales desconocidas','Malestar en Zeta',RELICS.hora.n,RELICS.hora.d].forEach(txt);for(const n of CAUN)txt(n);for(const t of ['cau','rel','rel_n'])txt(T[t].n);
 if(LG!=='es'){const vals=new Set(TRD[LG].values()),ok=x=>{x=x.trim();return !x||/^[+−\\d%  t.,]+$/.test(x)||TRD[LG].has(x)||vals.has(x)||TRP[LG].some(([rx])=>rx.test(x))},bad=[...TX_].filter(t=>!ok(t)&&!t.split(' · ').every(ok));assert.deepEqual(bad,[],LG+' '+bad.length)}
 return TX_.size}`,
  )(
    { documentElement: {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {}, removeItem() {} },
    lang,
  );
let n;
for (const l of ['es', 'en', 'pt', 'fr', 'de']) n = load(l)(assert);
console.log('OK situaciones: caudillo, Relojeros, rebelión, impago, primer contacto y', n, 'textos en 5 idiomas');

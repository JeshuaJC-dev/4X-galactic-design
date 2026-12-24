// Préstamos entre imperios, impagos, concesiones, compra de acciones a rivales, nacionalizaciones y traducciones. FALTAN=1 lista lo que no está traducido.
const { src } = require('./comun');
const assert = require('node:assert/strict');
const T = new Function(
  'document',
  'localStorage',
  'LG',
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
const TX_=new Set(),RND=Math.random;let rec=true;save=()=>{};showEnd=()=>{};
const txt=x=>{assert(typeof x==='string'&&!/[{}]|undefined|NaN|null/.test(x),String(x));if(x&&rec)TX_.add(x);return x},val=(x,c)=>typeof x==='function'?x(c):x;
log=m=>txt(m);moment=m=>txt(m);const near=(a,b,e=.02)=>assert(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),a+' ≠ '+b);
const start=(seed,op=30)=>{rec=false;newGame(0,{seed,rivals:3,size:'m'});OWNV++;for(const i of rivals()){delete G.dip[i].ct;Object.assign(G.dip[i],{met:true,state:'paz',op,trust:0})}G.turn=20;corpOf().at=20;corpStep();G.events=[];G.askT=1e9;for(const f of G.f)Object.assign(f,{cr:4000,coh:500});rec=true;return corpAll()};
// da el dinero, lo cobra cada turno con intereses y acaba bien
{start('A');G.f[1].cr=10;const a=debSize(1,2),c0=G.f[0].cr;assert.equal(debWhy(0,1,a),'');assert(debLend(1,a));assert.equal(G.f[0].cr,c0-a);assert.equal(G.f[1].cr,10+a);assert.equal(debLend(1,a),false);assert.equal(txt(debWhy(0,1,a)),'Ya te debe dinero');assert.equal(debCr(0),debQ(a));
 const op=G.dip[1].op;G.f[1].cr=1e5;for(let i=0;i<DEB_T;i++){G.turn++;assert.equal(debStep(),debQ(a))}assert.equal(debL().length,0);near(G.f[0].cr,c0-a+debQ(a)*DEB_T);assert(G.f[0].cr>c0);assert(G.dip[1].op>op)}
// pedir: hay que caerle bien, que le sobre y no deber de más; saldar antes sale más barato que esperar
{start('B',0);const a=debSize(0,2);txt(debWhy(1,0,a));G.dip[1].op=30;G.f[1].cr=10;txt(debWhy(1,0,a));G.f[1].cr=1e4;G.dip[1].state='war';txt(debWhy(1,0,a));G.dip[1].state='paz';assert.equal(debWhy(1,0,a),'');const c0=G.f[0].cr;assert(debAsk(1,a));assert.equal(G.f[0].cr,c0+a);txt(debWhy(1,0,a));
 G.f[2].cr=1e5;G.dip[2].op=30;txt(debWhy(2,0,1e6));const x=debL()[0];G.turn++;debStep();assert(debPayN(x)<debLeft(x));assert(debPay(x.id));assert.equal(debL().length,0);assert(debAsk(1,a));for(let i=0;i<DEB_T;i++)debStep();assert.equal(debL().length,0);
 G.f[1].cr=1e6;txt(debWhy(0,1,a));G.f[1].cr=0;G.dip[1].op=-50;txt(debWhy(0,1,a));G.dip[1].op=20;G.f[0].cr=0;txt(debWhy(0,1,a));txt(debWhy(0,1,1e6))}
// si no pagas: avisa, se lleva acciones, se corre la voz y, si no bastan, explota tus minas
{const L=start('C');debAsk(1,debSize(0,4));L[0].sh={0:5};G.f[0].cr=0;const op=G.dip[2].op;for(let i=0;i<DEB_MISS;i++){assert.equal(debL().length,1);debStep()}assert.equal(debL().length,0);assert.equal(corpHas(L[0],1),5);assert(G.dip[1].op<=0&&G.dip[2].op<op);assert(G.f[0].credT>G.turn);G.f[1].cr=1e5;G.dip[1].op=50;txt(debWhy(1,0,50));
 assert.equal(conL().length,1);const a=capitalOf(0),b=capitalOf(1);a.ore=500;const o=b.ore;debStep();assert(a.ore<500&&b.ore>o);G.turn+=CON_T;debStep();assert.equal(conL().length,0)}
// la guerra rompe el trato: si te atacan no quedas mal, y si atacas tú, sí
{for(const by of [1,0]){start('D'+by);debAsk(1,debSize(0,2));Object.assign(G.dip[1],{state:'war',war:{by,cb:'sin',t:20,k:0,l:0}});debStep();assert.equal(debL().length,0);assert.equal((G.f[0].credT||0)>G.turn,by===0)}
 start('D2');G.f[1].cr=10;debLend(1,debSize(1,2));Object.assign(G.dip[1],{state:'war',war:{by:1,cb:'sin',t:20,k:0,l:0}});debStep();const e=G.events.find(e=>e.k==='impago');assert(e&&e.w)}
// todos los sucesos, opción por opción
const ev=(e,i)=>{const E=EV[e.k],c={e,o:e.o};txt(val(E.t,c));txt(val(E.d,c));for(const o of E.o){txt(val(o.l,c));txt(val(o.h,c))}const q=E.o[i];if(q.ok&&!q.ok(c))return false;txt(q.f(c));return true};
for(let i=0;i<3;i++){start('E');G.f[1].cr=10;const c0=G.f[1].cr;assert(ev({k:'pide',o:1,v:200},i));assert.equal(debL().length,i===0?1:0);assert.equal(G.f[1].cr>c0,i<2)}
for(let i=0;i<2;i++){const c=start('F')[0];c.sh={0:30,1:30};assert(ev({k:'opa',o:1,c:c.id,n:21,v:300},i));assert.equal(corpHas(c,1),i?30:51);assert.equal(corpCtl(c),i?null:1);c.sh={1:51};corpCalc();assert.equal(ev({k:'opa',o:1,c:c.id,n:21,v:300},0),false)}
for(const w of [false,true])for(let i=0;i<4;i++){const c=start('G')[0];c.sh={1:40};for(const s of G.ships)if(s.owner===1)s.hp=1;G.ships=G.ships.filter(s=>s.owner!==1);G.planets.filter(p=>p.owner===1).forEach(p=>p.def=0);const v=1e4,ok=ev({k:'impago',o:1,v,w},i);if(w&&(i===1||i===2))assert(!ok);if(i===0)assert.equal(corpHas(c,0),40);if(!w&&i===1)assert(conL().some(x=>x.l===0));if(!w&&i===2)assert.equal(ok,isVas(1))}
{const c=start('G2');for(const x of c)x.sh={};assert.equal(ev({k:'impago',o:1,v:500},0),false)}
// la IA pide dinero y hace ofertas, sin repetirse
{start('H');Math.random=()=>0;G.askT=0;G.f[1].cr=10;G.f[0].cr=1e5;debIA();assert.deepEqual(G.events.map(e=>e.k),['pide']);debIA();assert.equal(G.events.length,1);const c=start('H2')[0];c.sh={0:30,1:30};G.f[1].cr=1e4;G.askT=0;debIA();assert.deepEqual(G.events.map(e=>e.k),['opa']);Math.random=RND}
// no reparte el control de más de CORP_MON compañías ni al cobrar deudas
{const L=start('I');L[0].sh={0:51};L[1].sh={0:51};L[2].sh={1:90};debSeize(1,0,1e6);assert.equal(corpHas(L[2],0),CORP_CTL-1)}
// comprar a otro imperio: motivos, precio con prima y control
{const L=start('J'),c=L[0];c.sh={1:30};G.dip[1].op=-20;txt(corpAskWhy(c,1));G.dip[1].op=10;const n=corpAskN(c,1),v=corpAskV(c,1,n);assert.equal(n,30);assert(v>c.px*n*1.3);assert(corpAsk(c.id,1));assert.equal(corpHas(c,0),30);c.sh={1:60,0:10};txt(corpAskWhy(c,1));G.dip[1].op=40;assert.equal(corpAskN(c,1),41);assert(corpAsk(c.id,1));assert.equal(corpCtl(c),0);c.sh={1:5};G.f[0].cr=1;txt(corpAskWhy(c,1));G.dip[1].state='war';txt(corpAskWhy(c,1));c.sh={};txt(corpAskWhy(c,1))}
// nacionalizar: rinde lo mismo, espanta a otras, asusta a las nuevas y muda la sede si era esa
{const L=start('K'),h=capitalOf(0).sys,c=L[0],mine=G.sys.filter(S=>sysOwnS(S.id)<0).slice(0,5);for(const S of mine)P(S.pl[0]).owner=0;OWNV++;c.s=[{i:h,t:0},{i:capitalOf(1).sys,t:0}];c.hq=h;L[1].s=mine.map(S=>({i:S.id,t:0}));L[1].s.push({i:capitalOf(2).sys,t:0});L[1].hq=capitalOf(2).sys;for(const q of L.slice(2)){q.s=[{i:capitalOf(3).sys,t:0}];q.hq=q.s[0].i}corpCalc();c.sh={1:60};
 const y=corpYield(c,c.s[0]),n=corpIn(L[1],0);G.f[0].coh=1;txt(natWhy(c,h));assert.equal(corpNat(c.id,h),false);G.f[0].coh=100;const op=G.dip[1].op;assert(corpNat(c.id,h));near(natYield(0,G.f[0].nat[0]).v,y.v);assert.equal(corpIn(L[1],0),n-Math.floor(n/2));assert.equal(c.hq,capitalOf(1).sys);assert(G.dip[1].op<op);assert.equal(G.f[0].coh,100-NAT_COH);assert(natCost(0)>NAT_COH);
 c.cut=[];c.cash=1e6;for(let i=0;i<30;i++){const q=corpWhere(c);if(q==null)break;assert.notEqual(sysOwnS(q),0);c.s.push({i:q,t:0});corpCalc()}const m0=mktPrice('ore',false,0);G.f[0].natT=0;assert(m0>=mktPrice('ore',false,0)*1.15);
 G.planets.filter(p=>p.sys===h).forEach(p=>p.owner=1);OWNV++;corpStep();assert.equal(G.f[0].nat.length,0,'se pierde con el sistema')}
{const L=start('K2'),c=L.find(q=>q.s.some(x=>x.o===0))||L[0],h=capitalOf(0).sys;c.s=[{i:h,t:0}];c.hq=h;for(const q of L)if(q!==c)q.s=[{i:q.hq=capitalOf(1).sys,t:0}];corpCalc();c.sh={0:60};txt(natWhy(c,h));c.sh={0:9};assert(corpNat(c.id,h));assert(c.off,'sin filiales quiebra');c.sh={};txt(natWhy(c,h))}
// una IA con el suministro cortado acaba nacionalizando, y avisa si tenías acciones
{const c=start('L')[0];c.s=[{i:capitalOf(0).sys,t:0},{i:capitalOf(1).sys,t:0}];c.hq=c.s[0].i;c.sh={0:60};corpCalc();assert(corpOrder(c.id,'cut',1));for(let i=0;i<12&&!G.f[1].nat?.length;i++){G.turn++;c.cash=0;corpStep()}assert.equal(G.f[1].nat?.length,1)}
// partidas antiguas, guardado y tutorial
{start('M');delete G.loans;delete G.cons;assert.equal(debCr(0),0);debStep();debLend(1,50);G=JSON.parse(JSON.stringify(G));debStep();G.opt.tuto=true;assert.equal(debCr(0),0);assert.equal(debStep(),0);delete G.opt.tuto}
// un acreedor que cae perdona la deuda; un deudor que cae se la lleva
{start('N');G.f[1].cr=10;debLend(1,50);debAsk(2,50);G.f[1].alive=G.f[2].alive=false;debStep();assert.equal(debL().length,0)}
rec=false;{const c=start('O');assert.equal(alDel('Prestas 5 a el Gremio Solano de el Micelio'),'Prestas 5 al Gremio Solano del Micelio');assert.equal(debWhy(1,0,debOffer(1,4)),'')}
// partida entera prestando y pidiendo siempre que se puede
rec=false;for(const s of ['P1','P2']){newGame(+s[1],{seed:s,rivals:4,size:'m'});let n=0,f=0;while(!G.over&&G.turn<150){for(const i of rivals()){if(debLend(i,debSize(i,2)))n++;if(debAsk(i,debOffer(i,2)))n++}for(const e of G.events)if(EV[e.k]&&['pide','opa','impago'].includes(e.k)){f++;const E=EV[e.k],c={e,o:e.o},q=E.o.find(q=>!q.ok||q.ok(c));txt(val(E.d,c));q.f(c)}G.events=[];G.f[0].bot=true;ai(0);delete G.f[0].bot;endTurn();for(const f of G.f)assert(Number.isFinite(f.cr)&&f.cr>=0)}assert(n>0);console.log('  ✓ partida '+s+' (turno '+G.turn+', '+n+' préstamos, '+f+' sucesos)')}
return [...TX_]`,
)({ querySelector: () => null }, { getItem: k => (k === 'imperios-vacio-opciones' ? '{"lang":"es"}' : null), setItem() {} }, null, assert);
const tr = lang =>
  new Function('document', 'localStorage', src('i18n.js') + '\nreturn tr')(
    { querySelector: () => null },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {} },
  );
// y los textos de las pantallas
const D = src('ui-deudas.js') + src('ui-companias.js'),
  U = [...D.matchAll(/'([^'\\`]*)'/g)].map(m => m[1]).filter(x => /^[A-ZÁÉÍÓÚ][^<>=;(]{2,}$/.test(x) && !/^M\d/.test(x)); // sin los dibujos de los iconos
assert(U.length > 30, 'no se leen los textos de las pantallas');
T.push(...U);
const IGUAL = ['Cada turno', 'Vender todas', 'Cortar a']; // en portugués se escriben igual
for (const l of ['en', 'pt', 'fr', 'de']) {
  const f = tr(l),
    bad = [...new Set(T)].filter(x => f(x) === x && / /.test(x) && !(l === 'pt' && IGUAL.includes(x)) && !/ \d+ t$/.test(x));
  if (process.env.FALTAN) {
    console.log(bad.join('\n'));
    process.exit();
  }
  assert.deepEqual(bad, [], 'sin traducir en ' + l);
}
console.log(`Préstamos y nacionalizaciones correctos (${new Set(T).size} textos revisados).`);

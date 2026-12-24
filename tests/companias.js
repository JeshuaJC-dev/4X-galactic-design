// Compañías: fundación, bolsa, expansión, bloqueos, control, embargos, herencia, quiebra, partidas antiguas, IA y traducciones.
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
const TX_=new Set();let rec=false;save=()=>{};showEnd=()=>{};
return function(assert){
 const txt=x=>{assert(typeof x==='string'&&!/[{}]|undefined|NaN/.test(x),String(x));if(x&&rec)TX_.add(x);return x},val=(x,c)=>typeof x==='function'?x(c):x;
 log=m=>txt(m);moment=m=>txt(m);const near=(a,b,e=.02)=>assert(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),a+' ≠ '+b);
 const met=()=>{for(const i of rivals()){delete G.dip[i].ct;Object.assign(G.dip[i],{met:true,state:'paz',op:30,trust:0})}};
 // abre la bolsa sin jugar turnos enteros
 const start=(seed,size='m',rv=3)=>{newGame(0,{seed,rivals:rv,size});OWNV++;met();G.events=[];G.turn=20;corpOf().at=20;for(const f of G.f)f.cr=0;rec=true;corpStep();rec=false;G.f[0].cr=20000;return corpAll()};
 const ok=c=>{assert(c.px>0&&Number.isFinite(c.px)&&Number.isFinite(c.cash)&&c.cash>=0);const n=Object.values(c.sh);assert(n.every(x=>Number.isInteger(x)&&x>0));assert(corpFree(c)>=0&&corpFree(c)<=CORP_N);assert(c.s.length<=CORP_MAX);assert.equal(new Set(c.s.map(x=>x.i)).size,c.s.length);assert(c.s.some(x=>x.i===c.hq)||c.off)};
 // fundación: cuántas, sedes repartidas y suceso
 for(const [z,n] of [['s',4],['m',6],['l',8]]){const L=start('F'+z,z);assert.equal(L.length,n);assert.equal(new Set(L.map(c=>c.n)).size,n);L.forEach(ok);const per=G.f.map(f=>L.filter(c=>sysOwnS(c.hq)===f.id).length);assert(Math.max(...per)-Math.min(...per)<=1,'sedes repartidas '+per)}
 {const e=G.events.find(e=>e.k==='corp_ini'),E=EV.corp_ini;assert(e);rec=true;[val(E.t),val(E.d)].forEach(txt);for(const o of E.o){txt(o.l);txt(o.h);txt(o.f())}
  for(const k in SECT){txt(SECT[k].n);txt(SECT[k].cut)}rec=false}
 // bolsa: comprar y vender en el acto siempre pierde dinero, y el precio vuelve a su sitio
 let L=start('B'),c=L[0],cr=G.f[0].cr,px=c.px;assert(corpBuy(c.id,40));assert(c.px>px*1.2);assert.equal(corpHas(c,0),40);assert.equal(corpFree(c),60);assert(corpSell(c.id,40));assert(G.f[0].cr<cr);near(c.px,px,.001);assert.equal(corpHas(c,0),0);
 for(const [n,why] of [[0,'No disponible'],[101,'No quedan tantas a la venta']])assert.equal(corpBuyWhy(c,n),why);G.f[0].cr=1;rec=true;txt(corpBuyWhy(c,5));txt(corpBuyWhy(c,0));txt(corpBuyWhy(c,101));rec=false;assert.equal(corpBuy(c.id,5),false);assert.equal(corpSell(c.id,1),false);assert.equal(corpMax(c,1),0);G.f[0].cr=20000;
 {const n=corpMax(c,300);assert(corpCost(c,n)<=300&&corpCost(c,n+1)>300)}
 // dividendos: se cobran de verdad en el turno
 {corpBuy(c.id,30);const t=corpTot(0),a=G.f[0].cr;assert(t.div>0);const inc=corpStep();near(inc,t.cr+t.div,.001);near(G.f[0].cr-a,inc,.01)}
 // control: 51 mandan, con órdenes, y las filiales propias rinden un 50 % más
 rec=true;txt(corpWhy(c,'cut',1));rec=false;assert.equal(corpOrder(c.id,'fav'),false);{const x=c.s.find(q=>q.o===0)||(c.s.push({i:capitalOf(0).sys,t:0,o:0}),corpCalc(),c.s.at(-1)),y=corpYield(c,x).v;rec=true;assert(corpBuy(c.id,21));rec=false;assert.equal(corpCtl(c),0);near(corpYield(c,x).v,y*1.5,.001)}
 assert(corpOrder(c.id,'fav')&&c.fav);
 // embargo: exige que tenga filiales allí, quita producción y opinión, y tiene espera
 c.s=c.s.filter(x=>x.o!==1);corpCalc();rec=true;txt(corpWhy(c,'cut',1));rec=false;c.s.push({i:capitalOf(1).sys,t:0});if(!c.s.some(x=>x.i===c.hq))c.hq=c.s[0].i;corpCalc();c.k='min';{const op=G.dip[1].op,b=corpTot(1).ore,p=c.px;rec=true;assert(corpOrder(c.id,'cut',1));rec=false;assert(G.dip[1].op<op);assert(corpTot(1).ore<b);assert(corpTot(1).ore<0,'pierde producción propia');assert(c.px<p);assert.equal(c.s.at(-1).st,'emb');assert.equal(c.s.at(-1).pr,0)}
 c.s.push({i:capitalOf(2).sys,t:0});corpCalc();rec=true;txt(corpWhy(c,'cut',2));assert.equal(corpOrder(c.id,'cut',2),false);assert(corpOrder(c.id,'cut',1));rec=false;assert.deepEqual(c.cut,[]);assert(corpPen(1,'min')===0);
 // el tope del embargo se respeta aunque haya muchas filiales
 {const q=G.sys.slice(0,8);for(const S of q)P(S.pl[0]).owner=1;OWNV++;c.s=q.map(S=>({i:S.id,t:0}));c.hq=c.s[0].i;c.cT=0;corpCalc();assert(corpOrder(c.id,'cut',1));assert.equal(corpPen(1,'min'),CORP_CUTM)}
 // al perder el control se borran las órdenes
 rec=true;corpSell(c.id,10);rec=false;assert.equal(corpCtl(c),null);assert(!c.fav&&!c.cut.length);
 // bloqueo y ruta cortada
 L=start('Q');c=L.find(x=>sysOwnS(x.hq)===0);{const h=capitalOf(0),x=c.s[0];assert.equal(x.st,'ok');G.ships=G.ships.filter(s=>s.at!==h.id);G.dip[1].state='war';addShip(1,'cru',h);corpCalc();assert.equal(x.st,'blo');assert.equal(x.pr,0);assert(!corpYield(c,x).v);G.dip[1].state='paz';corpCalc();assert.equal(x.st,'ok')}
 {const far=G.sys.find(S=>{const p=corpPath(c,{i:S.id});return p&&p.length>3});if(far){P(far.pl[0]).owner=2;OWNV++;c.s.push({i:far.id,t:0});corpCalc();const x=c.s.at(-1),a=x.pr;assert.equal(x.st,'ok');const mid=corpPath(c,x)[1];addNeut(PIR,'pir',P(SY(mid).pl[0]),{fis:1,ing:1});corpCalc();assert.equal(x.st,'cor');near(x.pr,a/2,.01)}}
 // astilleros: abaratan las naves de quien los aloja
 {const a=L.find(x=>x.k==='ast');a.s=[{i:capitalOf(0).sys,t:0}];a.hq=a.s[0].i;const h=capitalOf(0);G.f[0].cship=1;const x=shipCost(h,'cru').cr;corpCalc();assert(G.f[0].cship<1);assert(shipCost(h,'cru').cr<=x)}
 // nadie compra el control de más de dos
 {const s=L.map(x=>x.sh);L.forEach((x,i)=>x.sh=i<2?{0:51}:{});const q=L[2];G.f[0].cr=1e6;assert.equal(corpRoom(q,0),50);rec=true;txt(corpBuyWhy(q,51));rec=false;assert.equal(corpBuy(q.id,51),false);assert(corpBuy(q.id,50));assert.equal(corpBuy(q.id,1),false);assert(corpBuy(L[0].id,10),'la que ya controla sí');L.forEach((x,i)=>x.sh=s[i]);corpCalc()}
 // expansión: respeta el cierre, no repite sistema y obedece a quien manda
 {const n=L[0];n.cash=9999;G.f[0].cdoor=true;for(let i=0;i<60;i++){G.turn++;const q=corpWhere(n);if(q==null)break;assert.notEqual(sysOwnS(q),0,'cerrado');corpOpen(n,q);corpCalc()}corpDoor();assert(!G.f[0].cdoor);n.sh={0:60};n.s=n.s.filter(x=>x.o!==0);n.s.push({i:n.hq,t:0,o:0});n.fav=true;rec=true;corpOpen(n,capitalOf(0).sys);rec=false;
  for(const S of G.sys.slice(0,3))if(S.id!==capitalOf(0).sys&&!n.s.some(x=>x.i===S.id)){for(const i of S.pl)Object.assign(P(i),{owner:0,dOre:900});OWNV++;assert.equal(sysOwnS(corpWhere(n)),0,'favor al que manda');break}}
 // un imperio que cae deja sus acciones a quien lo venció
 L=start('H');c=L[1];c.sh={2:40,0:20};G.f[2].alive=false;G.f[2].hit={o:0,t:G.turn-2};rec=true;corpStep();rec=false;assert.equal(corpHas(c,0),60);assert.equal(corpHas(c,2),0);assert.equal(corpCtl(c),0);G.f[1].alive=true;c.sh={1:30};G.f[1].alive=false;G.f[1].hit=null;corpStep();assert.equal(corpFree(c),100);G.f[1].alive=G.f[2].alive=true;
 // sin territorio cierra filiales, muda la sede y, si no queda nada, quiebra y vuelve a nacer
 L=start('Z');c=L[0];c.sh={0:10};{const S=G.sys.find(S=>sysOwnS(S.id)<0);c.s.push({i:capitalOf(3).sys,t:0});const o0=G.planets.filter(p=>p.sys===c.hq).map(p=>[p,p.owner]),hq=c.hq;if(hq!==capitalOf(3).sys){for(const [p] of o0)p.owner=-1;OWNV++;const p0=c.px;corpStep();assert.notEqual(c.hq,hq);assert(c.px<p0*1.05);for(const [p,o] of o0)p.owner=o}
  OWNV++;c.s=[{i:S.id,t:0}];c.hq=S.id;rec=true;corpStep();rec=false;assert(c.off);assert.equal(corpId(c.id),null);assert.equal(corpBuy(c.id,1),false);G.turn+=15;corpStep();const n=corpId(c.id);assert(n&&corpFree(n)===100);ok(n)}
 // IA: solo invierte lo que le sobra y corta el suministro a sus enemigos
 L=start('I');G.f[1].cr=160;for(let i=0;i<8;i++){G.turn++;corpAI(1)}assert(L.every(c=>!corpHas(c,1)));G.f[1].cr=4000;for(let i=0;i<40;i++){G.turn++;corpAI(1)}assert(L.some(c=>corpHas(c,1)>=20)&&G.f[1].cr>=160);L.forEach(ok);
 c=L[2];c.sh={1:60};c.s.push({i:capitalOf(0).sys,t:0});corpCalc();G.dip[1].state='war';rec=true;corpBotCut(c,1);corpTurned({...c,sh:{1:60}},null);corpTurned({...c,sh:{2:60}},null);corpTurned({...c,sh:{}},0);corpBotCut({...c,cut:[]},3);assert(c.cut.includes(0));G.dip[1].state='paz';corpBotCut(c,1);rec=false;assert(!c.cut.includes(0));
 G.f[1].cr=10;for(let i=0;i<4;i++){G.turn++;corpAI(1)}assert(corpHas(c,1)<60,'vende si se arruina');
 // partida guardada y partida antigua sin compañías
 {const a=JSON.stringify(G);G=JSON.parse(a);corpCalc();assert.equal(corpAll().length,6);delete G.corp;assert.equal(corpCr(0),0);assert.deepEqual(corpAll(),[]);corpStep();for(let i=0;i<4;i++){G.turn++;corpStep()}assert.equal(corpAll().length,6)}
 // tutorial: no existen
 G.opt.tuto=true;assert.equal(corpStep(),0);assert.deepEqual(corpAll(),[]);delete G.opt.tuto;
 // partidas enteras: nada se rompe y siguen vivas
 for(const [r,o] of [[0,{seed:'P1',rivals:3,size:'m'}],[6,{seed:'P2',rivals:5,size:'l'}],[9,{seed:'P3',rivals:2,size:'s',lanes:'libre'}]]){newGame(r,o);G.f[0].bot=true;let ctl=0,mx=0;while(!G.over&&G.turn<150){ai(0);G.events=[];endTurn();for(const c of corpAll()){ok(c);if(corpCtl(c)!=null)ctl++;mx=Math.max(mx,c.s.length)}for(const f of G.f)assert(Number.isFinite(f.cr)&&f.cr>=0&&(f.cry||0)>=0&&(f.gas||0)>=0)}
  assert(corpAll().length>=3);assert(mx>=3,'crecen');assert(G.over||ctl>0,'alguien controla alguna');console.log('  ✓ partida '+o.seed+' (turno '+G.turn+')')}
 return [...TX_]}`,
  )({ querySelector: () => null }, { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {} });
const T = load('es')(assert);
// todo lo que ve el jugador está en los otros cuatro idiomas
const tr = lang =>
  new Function('document', 'localStorage', src('i18n.js') + '\nreturn tr')(
    { querySelector: () => null },
    { getItem: k => (k === 'imperios-vacio-opciones' ? JSON.stringify({ lang }) : null), setItem() {} },
  );
for (const l of ['en', 'pt', 'fr', 'de']) {
  const f = tr(l),
    bad = T.filter(x => f(x) === x && / /.test(x) && !/^Espera \d+ t$/.test(x));
  assert.deepEqual(bad, [], 'sin traducir en ' + l);
}
console.log(`Compañías correctas (${T.length} textos revisados).`);

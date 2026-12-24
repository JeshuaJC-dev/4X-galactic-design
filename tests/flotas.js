// Gestor de flotas: composición, encargos a los astilleros, reunión, dividir, unir, bajas, refuerzo automático y guardados.
const { src } = require('./comun');
const assert = require('node:assert/strict');
let sd = +process.env.SD || 7;
Math.random = () => {
  sd = (sd + 0x6d2b79f5) | 0;
  let t = Math.imul(sd ^ (sd >>> 15), 1 | sd);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}; // azar repetible
const run = new Function(
  'document',
  'localStorage',
  'CRISIS_TIPS',
  ['logic', 'meta', 'sucesos.js', 'federaciones.js', 'flotas.js'].map(src).join('\n') +
    `
if(typeof tr==='undefined')globalThis.tr=t=>t;
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}showEnd=()=>{};
save=()=>{};const LOGS=[];log=t=>LOGS.push(t);
return function(assert){
 const setup=seed=>{newGame(0,{seed,rivals:3,crisis:'off'});const f=G.f[0];Object.assign(f,{cr:20000,cry:9000,gas:3000,mo:1000});f.tech={fis:5,ing:4,bio:2};G.ships=G.ships.filter(s=>s.owner!==0);const h=G.planets.find(p=>p.owner===0);
  const q=SY(h.sys).pl.map(P).find(p=>p!==h&&!isGas(p))||G.planets.find(p=>p.owner<0&&!isGas(p));Object.assign(q,{owner:0,pop:80,ore:9000,yard:true,queue:[],def:5});OWNV++;h.yard=true;h.ore=9000;h.queue=[];h.built=0;q.built=0;return[f,h,q]};
 const mk=(t,p,n)=>Array.from({length:n},()=>addShip(0,t,p)),K=f=>fltCount(fltShips(f));
 // crear, cuenta y nombre por defecto
 let [f,h,q]=setup('FLT-1');const a=fltNew([...mk('fra',h,4),...mk('cru',h,2),...mk('tro',h,1),...mk('exp',h,1)]);
 assert.deepEqual(a.want,{fra:4,cru:2,tro:1},'los exploradores no entran');assert.equal(a.n,'1.ª Flota');assert.equal(fltCore(a).length,7);assert.deepEqual(fltMiss(a),{});
 // composición y encargos: se reparten, se pagan al construir y llevan la flota apuntada
 for(let i=0;i<4;i++)fltWant(a,'cru',1);assert.deepEqual(fltMiss(a),{cru:4});const pl=fltPlan(a);assert.equal(pl.length,4);assert.equal(new Set(pl.map(x=>x[0].id)).size,2,'usa los dos astilleros');
 const c0=f.cr,r=fltReinf(a);assert.equal(r.now+r.q,4);assert(r.now>=1&&f.cr<c0);assert.deepEqual(fltMiss(a),{},'lo encargado no se pide dos veces');assert.equal(fltPlan(a).length,0);
 for(const p of [h,q])for(const k of p.queue){assert.equal(kFlt(k),a.id);assert.equal(kType(k),'cru');assert.equal(kName(0,k),'Crucero');assert(shipCost(p,k).cr>0)}
 assert(!String(h.lastShip).includes('#')&&!String(q.lastShip).includes('#'));
 for(let i=0;i<8;i++)endTurn();assert.equal(fltSum(K(a)),11);assert.equal(fltCore(a).length,11,'los refuerzos se reúnen solos');assert(fltShips(a).every(s=>!s.jn));
 // bajar la composición retira lo que sobra de la cola; no toca las naves
 fltWant(a,'fra',1);fltWant(a,'fra',1);h.built=q.built=9;fltReinf(a);assert.equal(fltSum(fltQueued(a)),2);fltWant(a,'fra',-1);assert.equal(fltSum(fltQueued(a)),1);fltCancel(a);assert.equal(fltSum(fltQueued(a)),0);fltWant(a,'fra',-1);
 // dividir y unir
 assert.equal(fltSplit(a,{fra:4,cru:6,tro:1}),null,'no se puede separar la flota entera');const b=fltSplit(a,{fra:2,cru:1});assert.equal(b.n,'2.ª Flota');assert.deepEqual(b.want,{fra:2,cru:1});assert.deepEqual(a.want,{fra:2,cru:5,tro:1});assert.equal(fltShips(a).length,8);
 for(const s of fltCore(b)){s.at=s.sys=null;s.at=q.id;s.sys=q.sys;s.x=q.x;s.y=q.y}
 b.want.fra=3;fltWant(b,'aco',1);h.built=q.built=9;fltReinf(b);const bq=fltSum(fltQueued(b));assert(bq===2);fltMerge(a,b);assert.equal(G.flts.length,1);assert.equal(fltSum(fltQueued(a)),2,'hereda los encargos');assert.deepEqual(a.want,{fra:5,cru:6,tro:1,aco:1});
 for(let i=0;i<8;i++)endTurn();assert.equal(fltCore(a).length,13,'la otra flota llega y se junta');
 // si la flota se va, los refuerzos la siguen; si está en un sistema enemigo, esperan
 const far=G.planets.filter(p=>p.sys!==h.sys&&p.owner<0&&canReach(fltCore(a)[0],p.id)&&fltSafe(p)).sort((x,y)=>Math.hypot(x.x-h.x,x.y-h.y)-Math.hypot(y.x-h.x,y.y-h.y))[0];
 for(const s of fltShips(a)){s.at=far.id;s.sys=far.sys;s.x=far.x;s.y=far.y}const n=addShip(0,'fra',h);fltAdd(a,[n]);assert.equal(n.dest,far.id,'va hacia la flota');
 const en=addShip(1,'cru',far);G.dip[1].state='war';G.dip[1].met=true;if(typeof visS!=='undefined')visS.add(en.id);assert(!fltSafe(far));fltJoin();assert.equal(n.dest,null,'no entra con enemigos allí');G.ships=G.ships.filter(s=>s!==en);fltJoin();assert.equal(n.dest,far.id);
 for(let i=0;i<30&&n.jn;i++){G.dip[1].state='paz';endTurn()}assert(!n.jn&&n.at===fltCore(a)[0].at,'acaba llegando');
 // una nave suelta de la flota se puede reagrupar
 const st=fltShips(a)[0];st.at=h.id;st.sys=h.sys;st.x=h.x;st.y=h.y;assert.equal(fltStray(a).length,1);fltRally(a);assert.equal(fltStray(a).length,0);assert(st.jn);
 // salir de la flota baja la composición; la IA no entra nunca
 const w=a.want.fra;const one=fltShips(a).find(s=>s.type==='fra');fltLeave(one);assert.equal(a.want.fra,w-1);assert(one.fl==null);assert(!fltCan(G.ships.find(s=>s.owner>0)));
 // bajas: avisa, y el refuerzo automático las repone sin gastar lo comprometido
 [f,h,q]=setup('FLT-2');const d=fltNew(mk('fra',h,6));d.auto=true;const pre=fltPre();G.ships=G.ships.filter(s=>s!==fltShips(d)[0]);fltPost();assert(LOGS.some(t=>/1\\.ª Flota: 1 nave perdida/.test(t)));assert.equal(fltSum(fltMiss(d)),0,'repuesta');
 f.cr=5;G.ships=G.ships.filter(s=>s!==fltShips(d)[0]);h.built=q.built=0;fltPost();assert.equal(fltSum(fltMiss(d)),1,'sin dinero no encarga');assert.equal(fltSum(fltQueued(d)),0);
 // destruida: se conserva la composición para rehacerla, y deja de gastar sola
 f.cr=20000;fltPre();G.ships=G.ships.filter(s=>s.fl!==d.id);fltPost();assert.equal(d.auto,false);assert.equal(fltSum(d.want),6);assert(G.flts.includes(d));h.built=q.built=0;fltReinf(d);for(let i=0;i<10;i++)endTurn();assert.equal(fltCore(d).length,6,'se rehace entera');
 // reparar: planeta propio con astillero
 for(const s of fltShips(d))s.hp=s.mhp*.3;assert(fltHull(fltShips(d))<.31);assert(fltDock(d).yard);
 // plantillas: borrar una pasa la composición a la nave estándar
 const t=saveTpl(0,{h:'fra',n:'Lince',w:['laser'],d:[],a:[]});const e=fltNew([]);G.flts.push(e);fltWant(e,'fra@'+t.id,1);fltWant(e,'fra@'+t.id,1);h.built=q.built=9;fltReinf(e);assert.equal(fltQueued(e)['fra@'+t.id],2);delTpl(0,t.id);assert.deepEqual(e.want,{fra:2});assert.equal(fltSum(fltQueued(e)),0);
 // disolver no toca las naves ni deja encargos colgados
 const cnt=G.ships.filter(s=>s.owner===0).length;fltReinf(e);fltDrop(e);fltDrop(d);assert.equal(G.flts.length,0);assert.equal(G.ships.filter(s=>s.owner===0).length,cnt);assert(G.ships.every(s=>s.fl==null&&!s.jn));assert(G.planets.every(p=>(p.queue||[]).every(k=>!k.includes('#'))));
 // tope de flotas y guardados anteriores
 for(let i=0;i<FLT_MAX+3;i++){const x=fltNew(mk('fra',h,1));assert.equal(!!x,i<FLT_MAX)}delete G.flts;for(const s of G.ships)delete s.fl;initMeta();assert.deepEqual(G.flts,[]);endTurn();
 // partida larga con flotas automáticas: nada se pierde ni se duplica
 [f,h,q]=setup('FLT-3');const z=fltNew([...mk('fra',h,5),...mk('cru',h,3)]);z.auto=true;let mx=0;
 for(let i=0;i<60&&G.f[0].alive&&!G.over;i++){f.cr+=300;G.events=[];if(i%9===4){const p=G.planets.filter(p=>p.sys!==h.sys&&canReach(fltCore(z)[0]||addShip(0,'fra',h),p.id))[i%7];if(p&&fltCore(z).length)for(const s of fltCore(z)){s.dest=s.goal=p.id}}endTurn();
  for(const x of G.flts)for(const k in x.want){const tot=(fltCount(fltShips(x))[k]||0)+(fltQueued(x)[k]||0);assert(tot<=x.want[k],'no encarga de más');mx=Math.max(mx,tot)}for(const s of G.ships)if(s.fl!=null)assert(s.owner===0&&fltOf(s.fl))}
 assert(mx>=5);
}`,
)({}, { getItem: () => null, setItem() {} }, []);
run(assert);
console.log('Reglas de flotas correctas.');

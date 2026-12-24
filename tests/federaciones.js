// Federaciones: fundación, ventajas, votaciones, leyes, guerra y paz en bloque, presidencia, flota común, IA y guardados antiguos.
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
  src('logic') +
    '\n' +
    src('meta') +
    '\n' +
    src('sucesos.js') +
    '\n' +
    src('federaciones.js') +
    `
if(typeof tr==='undefined')globalThis.tr=t=>t;
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}showEnd=()=>{};
save=()=>{};const LOGS=[];log=t=>LOGS.push(t);
return function(assert){
 const setup=(seed,n=5)=>{newGame(0,{seed,rivals:n,crisis:'off'});G.turn=30;G.f[0].coh=500;G.f[0].cr=5000;for(let i=1;i<=n;i++){Object.assign(G.dip[i],{met:true,state:'paz',op:60,trust:0,truce:0,ally:false,vas:false});for(let j=i+1;j<=n;j++)Object.assign(getAid(i,j),{state:'paz',op:40,truce:0,since:0})}G.events=[];return G.f[0]};
 // fundar: requisitos y alianza inmediata
 let f=setup('FED-1');G.dip[1].op=0;assert(fedWhy(1));assert(!fedFound('sci',1));G.dip[1].op=60;const r0=research(G.planets.find(p=>p.owner===0));f.coh=10;assert(!fedFound('sci',1));f.coh=500;
 const fd=fedFound('sci',1);assert(fd);assert.equal(f.coh,440);assert(allied(0,1)&&sameFed(0,1)&&!sameFed(0,2));assert(!fedFound('uni',2),'solo una federación');
 // ventajas por nivel
 const r1=research(G.planets.find(p=>p.owner===0));assert(Math.abs(r1/r0-1.03)<1e-9);fd.lv=5;assert(Math.abs(research(G.planets.find(p=>p.owner===0))/r0-1.15)<1e-9);
 for(const k in FEDT){fd.t=k;for(const b in FEDT[k].b)assert(fedB(0,b)>0);assert(fedB(2,'sci')===0)}fd.t='sci';fd.lv=1;
 assert.deepEqual([0,79,80,220,420,700,9999].map(fedLvOf),[1,1,2,3,4,5,5]);
 // votar: leyes y nuevos miembros
 fd.uni=80;fd.lead=0;assert(!fedPropose(fd,'law','entrada:may',0),'ya es así');assert(!fedPropose(fd,'law','nada:x',0));
 for(const [o,k] of [[2,5],[3,5]])for(const m of fd.m)if(m)getAid(m,o).op=60;assert(fedPropose(fd,'add',2,0));assert.deepEqual(fd.m,[0,1,2]);assert(allied(1,2)&&allied(0,2));
 assert(fedPropose(fd,'add',3,0));assert.equal(fd.m.length,4);assert.equal(fedMax(),4);assert(!fedPropose(fd,'add',4,0),'tope de miembros');
 fd.laws.guerra='una';const T1={k:'war',arg:4,votes:{0:'yes',1:'yes',2:'yes',3:'no'}};assert(!fedTally(fd,T1).ok);fd.laws.guerra='may';assert(fedTally(fd,T1).ok);
 const c0=f.coh;fd.lead=1;fedPropose(fd,'law','cuota:no',0);assert.equal(f.coh,c0-15,'proponer sin presidir cuesta cohesión');fd.laws.cuota='baja';
 // no hay guerra entre miembros
 assert.equal(playerDeclareWar(1,'sin'),false);assert.equal(G.dip[1].state,'paz');
 // guerra del jugador: se vota y entran todos
 for(const o of [1,2,3])getAid(o,4).op=-80;getAid(4,5).state='paz';assert(playerDeclareWar(4,'sin'));assert.equal(G.dip[4].state,'war');for(const o of [1,2,3])assert.equal(getAid(o,4).state,'war');
 // paz: la firma quien preside para todos
 fd.lead=0;makePeace(4);for(const o of [1,2,3])assert.equal(getAid(o,4).state,'paz');
 // rechazo: nadie va a la guerra
 for(const o of [1,2,3])getAid(o,5).op=90;assert(!playerDeclareWar(5,'sin'));assert.equal(G.dip[5].state,'paz');
 // ley libre: solo entra quien la declara
 fd.laws.guerra='lib';assert(playerDeclareWar(5,'sin'));assert.equal(G.dip[5].state,'war');for(const o of [1,2,3])assert.notEqual(getAid(o,5).state,'war');makePeace(5);
 // atacan al jugador: acude el bloque
 declare(4);FH.war(4,0);for(const o of [1,2,3])assert.equal(getAid(o,4).state,'war');
 // un miembro sin presidencia que firma solo baja la unidad y los demás siguen
 fd.lead=1;fd.uni=80;makePeace(4);assert(fd.uni<70);assert.equal(getAid(1,4).state,'war');for(const o of [1,2,3])getAid(o,4).state='paz';
 // atacan a un miembro IA: al jugador le toca decidir
 getAid(2,4).state='war';FH.war(4,2);assert.equal(getAid(1,4).state,'war');assert.equal(G.dip[4].state,'paz');FH.join(2,4);assert.equal(G.dip[4].state,'war');makePeace(4);for(const o of [1,2,3])getAid(o,4).state='paz';
 // flota común: cuota, bote, sin mantenimiento y cambio de manos
 fd.lead=0;fd.xp=250;fd.lv=3;fd.bank=99999;fd.next=9999;fd.laws.cuota='baja';const up=upkeep(0),cr=G.f[1].cr=1000;FH.step();const fl=fedFleet(fd);assert.equal(fl.length,1);assert.equal(fl[0].owner,0);assert(Math.abs(upkeep(0)-up)<1e-9);assert(fd.in>0&&G.f[1].cr<cr);
 for(let i=0;i<9;i++){fd.bank=99999;FH.step()}assert.equal(fedFleet(fd).length,FED_FLEET(fd.lv));
 fedLead(fd,2);assert(fedFleet(fd).every(s=>s.owner===2));fd.laws.lider='rot';fd.next=G.turn;FH.step();assert.notEqual(fd.lead,2);
 // salir y disolver
 fedLead(fd,0);assert(fedLeave(0));assert(!fedOf(0)&&fd.m.length===3);assert(!allied(0,1));assert(fedFleet(fd).every(s=>s.owner===fd.lead&&s.owner!==0));fedLeave(1);const left=fd.m[0];fedLeave(left);assert(!G.feds.includes(fd));assert(!G.ships.some(s=>s.fed===fd.id));
 // peticiones de entrada y votaciones que llegan como suceso
 f=setup('FED-2');const g=fedNew('mar',[1,2],'Prueba');for(const o of [1,2])G.dip[o].op=-20;assert(!fedAsk(g));assert(fedAskWhy(g));g.ask=0;for(const o of [1,2])G.dip[o].op=50;assert(fedAsk(g));assert(sameFed(0,1));
 for(const [k,arg] of [['war',4],['law','cuota:no'],['kick',2]]){g.lead=1;G.events=[];for(const o of [1,2])getAid(o,4).op=-90;assert(fedPropose(g,k,arg,1));const e=G.events.find(e=>e.k==='fedvote'),c={e,o:e.o};assert(EV.fedvote.d(c).length>20);EV.fedvote.o.forEach(o=>typeof o.h==='function'&&o.h(c));assert(EV.fedvote.o[0].f(c));assert.equal(g.vote,null)}
 assert.equal(G.dip[4].state,'war');
 const h=fedNew('com',[4,5],'Otra');G.events=[{k:'fedinv',o:4,fed:h.id}];const ci={e:G.events[0],o:4};assert(EV.fedinv.d(ci));EV.fedinv.o[1].f(ci);
 // bloque contra bloque
 const e=setup('FED-3');const A=fedNew('mar',[1,2],'A'),C=fedNew('uni',[3,4],'C');A.laws.guerra='may';fedHost(1,3);FH.war(1,3);for(const a of [1,2])for(const b of [3,4])assert.equal(getAid(a,b).state,'war');A.lead=1;C.lead=3;FH.peace(1,3);getAid(1,3).state='paz';assert.equal(getAid(2,4).state,'paz');
 // guardados antiguos
 delete G.feds;initMeta();assert.deepEqual(G.feds,[]);
 // liga: solo aparece si el jugador domina; hace las paces entre sus miembros y se defiende unida
 {setup('LIGA',4);G.turn=60;G.feds=[];Object.assign(getAid(1,2),{state:'war',op:-60});stepLiga();assert(!ligaFd(),'sin dominio no hay liga');for(let i=0;i<40;i++)addShip(0,'cru',G.planets.find(p=>p.owner===0));assert(ligaShare()>.5);G.dip[4].vas=true;stepLiga();
  const L=ligaFd();assert(L&&L.m.length===3&&!L.m.includes(0)&&!L.m.includes(4));assert(!hostile(1,2)&&allied(1,2));assert.equal(G.events.filter(e=>e.k==='liga').length,1);stepLiga();assert.equal(G.feds.length,1);
  const c={e:{k:'liga',o:L.lead},o:L.lead};G.f[0].coh=10;assert(!EV.liga.o[1].ok(c));G.f[0].coh=100;const op=G.dip[1].op;EV.liga.o[1].f(c);assert(G.dip[1].truce===80&&G.dip[1].op>op&&G.f[0].coh===60);
  playerDeclareWar(L.m[1],'sin',true);assert(L.m.every(i=>hostile(0,i)),'atacar a uno es atacar a todos');for(let i=0;i<30&&!G.over;i++){endTurn();G.events=[]}}
 // la IA las funda y la partida sigue siendo coherente
 let made=0,wars=0,lv=0,big=0;for(let s=0;s<6;s++){newGame(s,{seed:'FEDIA'+s,rivals:5,crisis:'off',size:'m'});for(let t=0;t<130&&!G.over;t++){endTurn();
   for(const e of G.events){const c={e,o:e.o,p:e.p!=null?P(e.p):null,s:e.s!=null?G.ships.find(x=>x.id===e.s)||null:null};if(e.k==='fedvote'||e.k==='fedinv')EV[e.k].o[0].f(c)}G.events=[];
   for(const x of G.feds){assert(x.m.length>=2&&x.m.includes(x.lead)&&new Set(x.m).size===x.m.length);assert(Number.isFinite(x.uni)&&Number.isFinite(x.xp)&&Number.isFinite(x.bank));for(const a of x.m)for(const b of x.m)if(a!==b)assert(!hostile(a,b),'miembros en guerra');for(const o of x.m)assert.equal(G.feds.filter(y=>y.m.includes(o)).length,1);lv=Math.max(lv,x.lv);big=Math.max(big,x.m.length)}
   if(G.feds.some(x=>G.f.some(q=>q.alive&&!x.m.includes(q.id)&&x.m.every(o=>hostile(o,q.id)))))wars++}made+=G.fedN||0;if(process.env.VER)console.log(LOGS.filter(x=>/«/.test(x)).splice(-14).join(' | '));LOGS.length=0;const ops=[];for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)if(G.f[i].alive&&G.f[j].alive)ops.push(Math.round(getAid(i,j).op)+getAid(i,j).state[0]);if(process.env.VER)console.log(s,G.turn,G.fedN||0,ops.join(' '))}
 console.log('IA: federaciones',made,'en 6 partidas · nivel máximo',lv,'· miembros máx.',big,'· turnos con guerra de bloque',wars);assert(made>0);
}`,
)(
  { getElementById: () => null, querySelector: () => null, addEventListener() {} },
  { getItem: () => null, setItem() {}, removeItem() {} },
  {},
);
run(assert);
console.log('OK federaciones: fundar, ventajas, votar, leyes, guerra y paz en bloque, presidencia, flota común e IA');

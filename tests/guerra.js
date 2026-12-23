// Guerra: motivos, reclamaciones, ocupación, desgaste, marcador, tratados de paz y guardados antiguos.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..','src',f),'utf8');
const run=new Function('document','localStorage',src('logic.js')+'\n'+src('meta.js')+`
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}showEnd=()=>{};
save=()=>{};const LOGS=[];log=t=>LOGS.push(t);moment=()=>{};
return function(assert){
 const near=(a,b,e=1e-6)=>assert(Math.abs(a-b)<=e,a+' ≈ '+b),own=o=>G.planets.filter(p=>p.owner===o);
 newGame(RACES.findIndex(r=>r.n==='Humanos'),{seed:'GUERRA',rivals:3});const f=G.f[0],d=G.dip[1];G.turn=30;f.coh=500;f.cr=5000;
 for(const j of [1,2,3]){G.dip[j].met=true;G.dip[j].op=20;G.dip[j].trust=0;G.dip[j].truce=0}
 const free=G.planets.filter(p=>p.owner===-1&&!isGas(p)).slice(0,5);for(const p of free){p.owner=1;p.pop=60;p.feats=[]}OWNV++;for(const p of own(1))G.known[p.id]={o:1,t:30,pop:60,def:0};
 // reclamaciones: coste creciente y máximo
 assert(!canCB(1,'rec'));assert(claimEnemy(1,free[0].id));assert.equal(f.coh,480);assert(claimEnemy(1));assert.equal(f.coh,450);assert(!claimEnemy(1,free[0].id));assert(canCB(1,'rec')&&!canCB(1,'ame'));
 claimEnemy(1);claimEnemy(1);assert(!claimEnemy(1));assert.equal(d.clms.length,CLAIM_MAX);
 // motivos
 d.claim=own(0)[0].id;assert(canCB(1,'ame'));d.claim=null;f.gov.ethics={mil:1,mat:2};G.f[1].gov.ethics={pac:1,mat:2};assert(canCB(1,'ide'));G.f[1].gov.ethics={mil:1,mat:2};assert(!canCB(1,'ide'));
 assert(!canCB(1,'lib'));free[4].mix={[spKey(0)]:.5,[spKey(1)]:.5};G.f[1].rights={[spKey(0)]:'ser'};assert(canCB(1,'lib'));G.f[1].rights=null;
 // sin motivo cuesta reputación; con reclamación, menos
 f.wx=0;const o2=G.dip[2].op,o3=G.dip[3].op;for(const j of [2,3])getAid(1,j).state='paz';playerDeclareWar(1,'rec');assert.equal(d.war.cb,'rec');near(G.dip[2].op,o2-4);assert.equal(f.wx,0);
 const e2=G.dip[2].op;playerDeclareWar(3,'lib');assert.equal(G.dip[3].war.cb,'sin','sin motivo válido cae a «sin»');assert(G.dip[2].op<e2-14);assert.equal(f.wx,10);
 // desgaste: sube en guerra, más sin motivo; baja en paz
 stepWar();assert(f.wx>10);const w1=G.f[1].wx;assert(w1>0);near(wxMult(1,[0]),.7*.85);G.f[2].wx=20;for(const j of [1,3])getAid(2,j).state='paz';stepWar();near(G.f[2].wx,18);
 const s0=stab(own(0)[0]);f.wx=100;assert(stab(own(0)[0])<=s0);f.wx=0;
 // ocupación, marcador y tratado con fronteras actuales
 near(warScore(1),0);const A=free[0],B=free[1];conquerPlanet(A,0);assert.equal(A.occ.f,1);assert(warScore(1)>5);assert(stabMult(A)<1);
 conquerPlanet(A,1);assert.equal(A.occ,null,'recuperar lo propio no es ocupar');conquerPlanet(A,0);conquerPlanet(B,0);
 const t={base:'quo',ask:[],rep:'',vas:false};d.since=G.turn;assert(peaceWhy(1,t));d.since=1;
 assert(peaceCost(1,{...t,base:'bla'})<peaceCost(1,t));assert(peaceCost(1,{...t,ask:[free[2].id]})>peaceCost(1,t));assert(peaceCost(1,{...t,rep:'win'})>peaceCost(1,t));assert(peaceCost(1,{...t,rep:'pay'})<peaceCost(1,t));
 const pw=peaceWill(1);G.f[1].wx=80;assert(peaceWill(1)>pw);d.war.k=2000;assert(peaceWill(1)>pw+40);
 const C=P(d.clms.find(id=>P(id).owner===1)),cr=f.cr;d.ask=0;const n0=own(0).length;assert(offerPeace(1,{...t,ask:[C.id],rep:'win'}),peaceWhy(1,{...t,ask:[C.id],rep:'win'}));
 assert.equal(d.state,'paz');assert.equal(own(0).length,n0+1);assert.equal(C.owner,0);assert(!A.occ&&A.owner===0);assert(f.cr>cr);assert.equal(d.war,null);assert(!d.clms.includes(C.id));
 // paz blanca: todo vuelve a su dueño
 d.state='war';d.since=1;startWar(1,1,'sin');const X=own(1).find(p=>free.includes(p));conquerPlanet(X,0);const H=A;conquerPlanet(H,1);assert.equal(H.occ.f,0);makePeace(1,{base:'bla'});assert.equal(X.owner,1);assert.equal(H.owner,0);assert(!H.occ);
 // un rechazo obliga a esperar
 d.state='war';d.since=1;startWar(1,1,'sin');G.f[1].wx=0;f.wx=100;d.op=-90;d.ask=0;assert(!offerPeace(1,{...t,vas:true}));assert.equal(d.ask,G.turn+3);
 // agotamiento: suceso y sus salidas
 G.events=[];stepWar();const ev=G.events.find(e=>e.k==='agot');assert(ev);stepWar();assert.equal(G.events.filter(e=>e.k==='agot').length,1);f.coh=100;EV.agot.o[1].f({o:ev.o});assert.equal(f.wx,75);assert.equal(f.coh,60);
 EV.agot.o[0].f({o:ev.o});assert.equal(G.dip[ev.o].state,'paz');
 // la ocupación caduca sin guerra y a los 30 turnos
 A.owner=0;A.occ={f:1,t:G.turn};d.state='paz';stepWar();assert(!A.occ);d.state='war';A.occ={f:1,t:G.turn-OCC_T};stepWar();assert(!A.occ);
 // guardado antiguo: una sola reclamación y guerra sin datos
 delete d.clms;d.war=undefined;d.myClaim=X.id;d.state='war';initMeta();assert.deepEqual(d.clms,[X.id]);assert(!('myClaim' in d)&&d.war);
 // vasallaje: hay que haberlos vencido, y cada vasallo encarece el siguiente
 {newGame(0,{seed:'REN',rivals:3});const V={base:'quo',ask:[],rep:'',vas:true},g=G.f[1],e=G.dip[1],fl=n=>{for(let i=0;i<n;i++)addShip(0,'cru',capitalOf(0))};G.turn=60;for(const j of [1,2,3]){G.dip[j].met=true;G.dip[j].truce=0}
  Object.assign(e,{state:'war',since:20,war:{by:0,cb:'sub',t:20,k:0,l:0}});fl(2);G.f[1].wx=100;assert.equal(peaceWhy(1,V),'antes tienes que derrotarlos');const c0=peaceCost(1,V),k0=vasCoh();G.dip[2].vas=true;assert.equal(peaceCost(1,V),c0+10);assert(vasCoh()>k0);G.dip[2].vas=false;
  // rendición: solo tras perder más de la mitad ante alguien mucho más fuerte
  const l=G.planets.filter(p=>p.owner<0&&!isGas(p)).slice(0,6);for(const p of l){p.owner=1;p.pop=120}OWNV++;G.events=[];stepRend();assert.equal(rendTo(1),-1);fl(30);assert(!G.events.length);
  for(const p of l.slice(0,5))conquerPlanet(p,0,true);assert.equal(rendTo(1),0);stepRend();stepRend();assert.equal(G.events.filter(x=>x.k==='rend').length,1,'un solo aviso');
  const sv=JSON.stringify(G),R=EV.rend.o,cx={o:1,e:{k:'rend',o:1}};assert(R[0].ok(cx));R[0].f(cx);assert(isVas(1)&&l.slice(0,5).every(p=>p.owner===0&&!p.occ));
  G=JSON.parse(sv);R[1].f(cx);assert(!G.f[1].alive&&!own(1).length&&!G.ships.some(s=>s.owner===1));assert(stab(P(l[5].id))<stab(P(l[5].id))+13&&P(l[5].id).tm);assert(!R[0].ok(cx),'no vale dos veces');for(let i=0;i<4;i++){endTurn();G.events=[]}
  // entre IAs, el vencedor se queda con todo; a un vasallo tuyo no le pasa
  G=JSON.parse(sv);G.events=[];Object.assign(e,{});G.f[1].hit={o:2,t:G.turn};getAid(1,2).state='war';for(let i=0;i<40;i++)addShip(2,'cru',capitalOf(2));G.dip[1].vas=true;stepRend();assert(G.f[1].alive);G.dip[1].vas=false;const n2=own(2).length,n1=own(1).length;stepRend();assert(!G.f[1].alive);assert.equal(own(2).length,n2+n1)}
 // partidas largas sin errores
 for(const s of ['A','B']){newGame(0,{seed:s,rivals:4});for(let i=0;i<120&&!G.over;i++){endTurn();G.events=[]}for(const x of G.f)assert(!(x.wx<0||x.wx>100)&&!Number.isNaN(x.wx||0))}
}`);
const doc={documentElement:{},getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[]};
run(doc,{getItem:()=>null,setItem(){},removeItem(){}})(assert);console.log('OK guerra: motivos, reclamaciones, ocupación, desgaste, tratados y guardados');

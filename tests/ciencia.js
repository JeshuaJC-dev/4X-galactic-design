// Árbol de ciencia: caminos, cruces que se excluyen, metas, desbloqueos, accidentes, migración de partidas antiguas y progresión de jugador e IA.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const src = f => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
const run = new Function('document', 'localStorage', src('logic.js') + '\n' + src('meta.js') + `
save=()=>{};log=()=>{};moment=()=>{};
return function(assert){
 const K=Object.keys(TECH),nuevo=()=>{newGame(0,{seed:'CIENCIA',size:'m',rivals:5});return G.f[0]},rico=f=>{for(const k of K)f.science.bank[k]=1e6};
 let f=nuevo();
 // forma del árbol
 const C=Object.values(SCI_CARDS);assert.equal(C.length,75);assert.equal(C.filter(c=>c.x).length,12);
 for(const c of C){for(const q of [...c.req,...c.any]){const d=SCI_CARDS[q];assert(d&&d.branch===c.branch&&d.era===c.era-1,c.id+' depende de '+q)}
  assert(c.era===1?!c.req.length&&!c.any.length:c.req.length+c.any.length>0,c.id);if(c.x){assert.equal(SCI_CARDS[c.x].x,c.id);assert.equal(SCI_CARDS[c.x].era,c.era);assert.equal(Math.abs(SCI_CARDS[c.x].row-c.row),1,'las dos del cruce van juntas')}
  for(const k in c.b)assert(k==='admin'||k==='coh'||BL[k],'bono sin nombre '+k)}
 // cada desbloqueo existe y vuelve a su tecnología, y al revés
 const D={ub:UBLD,cp:COMP,mod:STAMOD,ed:EDICTS};for(const c of C)if(c.u&&!c.u.ru){const [t,k]=Object.entries(c.u)[0];assert.equal(D[t][k]?.tec,c.id,c.id)}
 let n=0;for(const t in D)for(const k in D[t])if(D[t][k].tec){n++;assert.equal(SCI_CARDS[D[t][k].tec].u?.[t],k,k)}assert(n>=20,'desbloqueos '+n);
 // empezar: solo la primera era y tres investigaciones a la vez
 assert.equal(chooseScience(0,'fis_24'),false);for(const k of K){assert(scienceOpen(0,k).every(c=>c.era<=1||scienceCount(0,k)>0));if(!f.science.active[k])assert(chooseScience(0,scienceOpen(0,k)[0].id))}
 assert.equal(Object.values(f.science.active).filter(Boolean).length,3);assert.equal(chooseScience(0,f.science.active.fis),false);
 assert(Math.abs(Object.values(scienceProduction(0)).reduce((a,b)=>a+b,0)-rpOf(0))<1e-8);
 f.rp=300;const b0={...f.science.bank};stepScience(f);for(const k of K)assert(f.science.bank[k]>=b0[k]+100-1e-8||scienceCount(0,k)>0);
 const sp=empireSprawl(0),pl=G.planets.find(p=>p.owner===-1);pl.owner=0;pl.pop=1000;assert(empireSprawl(0).mult>sp.mult);
 // un cruce cierra la otra tecnología y lo que cuelga solo de ella, pero la quinta era sigue abierta por el otro lado
 f=nuevo();const da=(...l)=>{for(const id of l)f.science.done.push(id)};da('fis_1','fis_3','fis_0','fis_2','fis_6','fis_8','fis_5');f.science.active.fis=null;
 assert(scienceClosed(0,'fis_7'));assert(!scienceClosed(0,'fis_12'));assert(scienceEligible(0,SCI_CARDS.fis_11)&&scienceEligible(0,SCI_CARDS.fis_13));da('fis_11');
 for(const id of ['fis_13','fis_18'])assert(scienceClosed(0,id)&&!scienceEligible(0,SCI_CARDS[id])&&!setScienceGoal(0,id),id);assert(!scienceClosed(0,'fis_21')&&!scienceClosed(0,'fis_23'));
 // meta: investiga sola todo el camino hasta la quinta era, sin pasar por el lado cerrado
 assert(setScienceGoal(0,'fis_21'));let t=0;while(f.science.goal&&t++<60){rico(f);stepScience(f)}assert(hasSci(0,'fis_21')&&hasSci(0,'fis_16')&&!hasSci(0,'fis_13'));assert.equal(f.science.goal,null);assert(!f.science.active.bio&&!hasSci(0,'bio_0'),'la meta no toca otras ramas');
 // desbloqueos
 const h=G.planets.find(p=>p.owner===0);Object.assign(f,{cr:9e4,cry:900,gas:900,mo:900,coh:900});h.ore=9e4;h.pop=200;
 assert(ubReqOk(0,'observa')&&!ubReqOk(0,'refineria')&&!canUb(h,'refineria'));const sci=research(h);assert(buildUb(h,'observa')&&research(h)>sci);
 assert(compOk(0,'singular')&&!compOk(0,'fase'));const tp=saveTpl(0,{n:'X',h:'cru',w:['singular','foton','laser'],d:['escudo','escudo'],a:['reactor']}),m=dsgMods(tp);assert(m.atk>1.35&&m.spd>1);
 assert(!toggleEdict(0,'salto'));const atk=st('cru',0).atk;assert(toggleEdict(0,'asalto')&&st('cru',0).atk>atk);toggleEdict(0,'asalto');
 const lim=buildLim(h);da('ing_18');assert.equal(buildLim(h),lim+1);da('ing_23');assert.equal(rankOf(addShip(0,'fra',h)),1);
 // peligrosas: menos estabilidad y accidentes
 const s0=stab(h),al=Math.random;h.tax=10;const s1=stab(h);da('fis_15');assert.equal(stab(h),s1-2);h.labs=50;Math.random=()=>0;scienceRisk(f);Math.random=al;assert.equal(h.labs,40);
 da('ing_15','ing_20','bio_15','bio_20','fis_20');for(let i=0;i<3000;i++)scienceRisk(f);assert(G.planets.every(p=>p.owner!==0||(p.pop>=5&&Number.isFinite(p.labs)&&p.mines>=0)));
 // guardado antiguo por niveles y guardado de la versión 2, que podía tener los dos lados de un cruce
 f=nuevo();delete f.science;f.tech={fis:4,ing:2,bio:1};f.rp=321;f.res='bio';initScience(f);
 assert.equal(scienceCount(0,'fis'),12);assert.equal(scienceCount(0,'ing'),6);assert.equal(scienceCount(0,'bio'),3);assert.equal(f.rp,321);assert(f.science.active.bio);
 assert(!f.science.done.some(id=>SCI_CARDS[id].x||SCI_CARDS[id].rarity==='danger'),'la migración no decide cruces');
 const snap=JSON.stringify(f.science);initScience(f);assert.equal(JSON.stringify(f.science),snap);grantScienceLevel(0,'bio');assert.equal(f.tech.bio,2);assert.equal(scienceCount(0,'bio'),6);
 f.science={v:2,done:['fis_0','fis_1','fis_2','fis_5','fis_7','fis_6','fis_11'],active:{fis:'fis_10',ing:null,bio:'bio_2'},bank:{fis:40,ing:7,bio:1},offers:{fis:['fis_10']},draw:{fis:7},auto:true};f.tech={fis:2,ing:0,bio:0};initScience(f);
 assert(hasSci(0,'fis_5')&&hasSci(0,'fis_7'));assert.equal(f.science.active.fis,'fis_10');assert.equal(f.science.bank.fis,40);assert(f.science.auto&&!f.science.offers&&f.science.v===3);
 // completar el árbol: la IA lo decide todo; el jugador con automática se detiene en los cruces y las peligrosas
 const llena=(o,a)=>{const g=G.f[o];for(let i=0;i<120;i++){rico(g);stepScience(g);if(a)for(const k of K)if(!g.science.active[k]){const c=scienceOpen(o,k)[0];if(c)chooseScience(o,c.id)}}return g};
 f=nuevo();const ia=llena(1);for(const k of K)assert(!scienceOpen(1,k).length&&!ia.science.active[k]);assert.deepEqual(ia.tech,{fis:8,ing:8,bio:8});assert(!C.some(c=>c.x&&hasSci(1,c.id)&&hasSci(1,c.x)));assert(ia.tpls?.length===4);
 f.science.auto=true;llena(0);assert(!f.science.done.some(id=>SCI_CARDS[id].x||SCI_CARDS[id].rarity==='danger'));assert(scienceIdle(0));
 f.science.auto=false;llena(0,true);assert.deepEqual(f.tech,{fis:8,ing:8,bio:8});assert(!scienceIdle(0));assert(C.every(c=>hasSci(0,c.id)||scienceClosed(0,c.id)));
 const bank={...f.science.bank};G.planets.forEach(p=>{});f.science.done=f.science.done.filter(id=>SCI_CARDS[id].rarity!=='danger');stepScience(f);for(const k of K)assert(f.science.bank[k]>=bank[k]);
 // subir niveles por sucesos hasta el tope no decide cruces
 f=nuevo();for(const k of K)while(TL(0,k)<MAXL)grantScienceLevel(0,k);assert(!f.science.done.some(id=>SCI_CARDS[id].x));assert(K.every(k=>scienceOpen(0,k).length));
 console.log('OK ciencia: 75 tecnologías, 6 cruces, '+n+' desbloqueos, metas, accidentes, migración y progresión completa');
};`)({querySelector:()=>null},{getItem:()=>null,setItem(){}});
run(assert);

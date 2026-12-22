// Poblaciones mixtas: conquista, rasgos y clima por especie, embarque, colonias, terraformación, reparto y guardados.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..','src',f),'utf8');
const run=new Function('document','localStorage',src('logic.js')+'\n'+src('meta.js')+`
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}
save=()=>{};const LOGS=[];log=t=>LOGS.push(t);moment=()=>{};
return function(assert){
 const ix=n=>RACES.findIndex(r=>r.n===n),sum=m=>Object.values(m).reduce((a,v)=>a+v,0),near=(a,b,e=1e-6)=>assert(Math.abs(a-b)<=e,a+' ≈ '+b);
 newGame(ix('Humanos'),{seed:'POBLACIONES',rivals:3});const f=G.f[0],home=G.planets.find(p=>p.owner===0),H=spKey(0);
 // sin mezcla todo sigue igual que antes
 assert(!home.mix&&alienShare(home)===0&&domR(home)===RC(0)&&BP(home,'sci')===B(0,'sci'));assert.equal(maxPop(home),maxPopR(home,0,RC(0)));
 // conquista: los habitantes y sus rasgos se quedan
 G.f[1].race=ix('Lumini');const L=spKey(1),foe=G.planets.find(p=>p.owner===1);foe.temp=RACES[ix('Lumini')].temp;foe.feats=[];foe.pop=200;
 conquerPlanet(foe,0);assert.deepEqual(foe.mix,{[L]:1});assert.equal(domR(foe).n,'Lumini');near(alienShare(foe),1);assert(LOGS.some(t=>/conserva a sus habitantes: Lumini 100 %/.test(t)));
 near(BP(foe,'sci')/B(0,'sci'),TRAITS.erud.b.sci/(RC(0).b.sci||1));assert(hab(foe,0)>habR(foe,0,RC(0)));assert(maxPop(foe)>maxPopR(foe,0,RC(0)));
 // la convivencia resta estabilidad
 {const m=foe.mix;foe.def=0;foe.tax=40;const s=stab(foe);foe.mix={[H]:.5,[L]:.5};const s2=stab(foe);assert(s2>=s);foe.mix=m;foe.tax=10}
 // reparto: la especie del clima gana peso y ninguna comunidad desaparece sola
 foe.mix={[H]:.5,[L]:.5};for(let i=0;i<400;i++)stepMix(foe);near(sum(foe.mix),1);assert(foe.mix[L]>.9);assert(foe.mix[H]>=MIX_FLOOR*.9);
 // embarque: automático, elegido y limitado a los que hay
 foe.pop=100;foe.mix={[H]:.2,[L]:.8};const sh=addShip(0,'col',foe);sh.cargo.pop=0;sh.cargo.ore=0;
 assert.equal(take(sh,foe,'pop',10),10);assert(!sh.cargo.mix);near(foe.pop,90);near(foe.mix[L]*foe.pop,80);
 assert.equal(unload(sh,foe,10,0),true);near(foe.mix[H]*foe.pop,20);near(foe.pop,100);
 foe.emb=H;assert.equal(take(sh,foe,'pop',60),20);unload(sh,foe,20,0);foe.mix={[H]:.2,[L]:.8};
 foe.emb=L;assert.equal(take(sh,foe,'pop',30),30);assert.deepEqual(sh.cargo.mix,{[L]:1});near(foe.mix[H]*foe.pop,20);
 // fundar con otra especie: la colonia es suya y usa su clima
 const free=G.planets.find(p=>p.owner<0&&!isGas(p)&&sysOwner(p)<0);assert(unload(sh,free,20,0));assert.deepEqual(free.mix,{[L]:1});assert.equal(sh.cargo.pop,10);assert.deepEqual(sh.cargo.mix,{[L]:1});
 near(hab(free,0),habR(free,0,SPR(L)));
 // mezclar en un mundo propio y devolver conserva el total por especie
 const h0=home.pop;setCargo(sh,home,'pop',0);assert.equal(sh.cargo.pop,0);assert.equal(sh.cargo.mix,null);near(home.pop,h0+10);near(home.mix[L]*home.pop,10);
 assert.deepEqual(empSpecies(0).map(x=>x.r.n).sort(),['Humanos','Lumini']);
 // terraformar lleva el planeta al clima de la mayoría
 free.temp=RACES[ix('Lumini')].temp;free.feats=[];assert(!needsTerra(free,0));free.temp+=20;assert(needsTerra(free,0));
 // recuperar un mundo de tu especie no lo somete; el de otra, sí
 f.gov.ethics={mil:2,aut:1};assert(setAuthority(0,'sup'));const q=G.planets.find(p=>p.owner===2);q.mix={[H]:1};conquerPlanet(q,0,true);assert.equal(q.mix,null);assert.equal(q.subj,null);
 const q3=G.planets.find(p=>p.owner===3);conquerPlanet(q3,0,true);assert(q3.subj&&q3.mix);
 // perder un planeta: tu especie sigue allí bajo el nuevo dueño
 conquerPlanet(q,2,true);assert.deepEqual(q.mix,{[H]:1});near(alienShare(q),1);
 // derechos: por defecto residencia; coste, espera, convicciones y efectos
 {const X=G.planets.find(p=>p.owner===0&&p!==home&&!p.subj)||free;X.mix={[H]:.4,[L]:.6};X.pop=100;X.riot=0;setAuthority(0,'rep');f.gov.ethics={mil:1,mat:2};f.rights=undefined;f.rightsT=undefined;f.coh=500;
  assert.equal(rightOf(0,L),'res');assert.equal(rightOf(0,H),null);near(mixUnrest(X),.6*MIX_UNREST);
  const mine=BP(X,'mine'),sci=BP(X,'sci'),tax=BP(X,'tax');G.dip[1].met=true;G.f[1].alive=true;G.dip[1].op=0;assert(setRight(0,L,'ser'));assert.equal(f.coh,475);assert.equal(G.dip[1].op,-25);
  assert(BP(X,'mine')>mine&&BP(X,'sci')<sci);near(mixUnrest(X),1.2*MIX_UNREST);assert(!setRight(0,L,'ciu'),'hay que esperar');G.turn+=RIGHT_CD;assert(setRight(0,L,'ciu'));near(mixUnrest(X),.15*MIX_UNREST);assert(BP(X,'tax')<tax);
  f.gov.ethics={xen:2,mat:1};assert(!canRight(0,'ser')&&canRight(0,'ciu'));near(xenoMult(0),.4);f.rights[L]='ser';assert.equal(rightOf(0,L),'res','una convicción incompatible anula el derecho');
  f.gov.ethics={ais:2,mil:1};assert(!canRight(0,'ciu')&&canRight(0,'ser'));near(xenoMult(0),1.5);
  // disturbios de los siervos
  f.rights={[L]:'ser'};X.tax=60;X.def=0;const R=Math.random;Math.random=()=>0;assert(stab(X)<40);stepRights(f);assert(X.riot>G.turn);Math.random=R;X.riot=0;X.tax=10;
  // migración: de un mundo lleno a otro con sitio; los siervos y la migración cerrada no se mueven
  const A=X,Q=G.planets.find(p=>p.owner===-1&&!isGas(p));Q.owner=0;OWNV++;Q.temp=RACES[ix('Lumini')].temp;Q.feats=[];Q.obs=[];Q.pop=20;Q.mix={[L]:1};A.mix={[L]:1};A.temp=Q.temp;A.pop=maxPop(A);
  for(const p of G.planets)if(p.owner===0&&p!==A&&p!==Q)p.pop=Math.min(p.pop,25);G.ships=G.ships.filter(s=>s.owner===0);
  const step=()=>{G.turn+=(MIG_EVERY-G.turn%MIG_EVERY)%MIG_EVERY||MIG_EVERY;const a=A.pop,q=Q.pop;stepMigration(f);return[a-A.pop,Q.pop-q]};
  assert.deepEqual(step(),[0,0],'los siervos no migran');f.rights={};f.mig=false;assert.deepEqual(step(),[0,0]);f.mig=true;const m=step();assert(m[0]>0&&m[0]<=3);near(m[0],m[1],1e-6);near(Q.mg,m[1],1e-6);
  // refugiados: suceso para el jugador, con su especie
  G.events=[];G.stats.refT=0;Math.random=()=>.99;const fall=G.planets.find(p=>p.owner===1)||Object.assign(G.planets.find(p=>p.owner===-1&&!isGas(p)),{owner:1});G.f[1].alive=true;for(const i of [2,3])for(const p of G.planets)if(p.owner===i)p.owner=-1;OWNV++;G.dip[1].state='paz';f.gov.ethics={xen:2,mat:1};
  sendRefugees(fall,3,1,{[L]:1},200);Math.random=R;const ev=G.events.find(e=>e.k==='refug');assert(ev&&ev.n===24&&ev.sp===L);const at=P(ev.p),n0=at.pop;f.cr=500;G.dip[1].op=0;
  assert(EV.refug.o[1].ok({e:ev,p:at}));EV.refug.o[1].f({e:ev,p:at});near(at.pop,n0+24);assert.equal(rightOf(0,L),'ciu');assert(G.dip[1].op>=18);f.coh=100;EV.refug.o[2].f({e:ev,p:at});assert.equal(f.coh,85);
  // la IA fija los derechos según sus convicciones
  const g1=G.f[2];g1.alive=true;const w=G.planets.find(p=>p.owner===-1&&!isGas(p));w.owner=2;w.pop=80;w.mix={[H]:1};g1.gov.ethics={ais:2,mil:1};g1.gov.gestalt=null;g1.coh=200;g1.rights=null;G.turn+=(12-G.turn%10)%10;rightsAI(2);assert.equal(rightOf(2,H),'ser')}
 // un planeta vacío no guarda mezcla
 q3.emb=L;revolt(q3);assert(q3.mix===null&&q3.emb===null&&q3.owner===-1);
 // especie propia: clave 'x', y sobrevive al guardado
 G.custom={...RACES[0],n:'Aurelianos',t:['erud'],b:mixTraits(['erud'])};home.mix=null;assert.equal(spKey(0),'x');const old=JSON.parse(JSON.stringify(G));
 conquerPlanet(home,2,true);assert.deepEqual(home.mix,{x:1});assert.equal(domR(home).n,'Aurelianos');assert(old.planets[free.id].mix[L]===1);
 // partidas antiguas: sin campos nuevos
 for(const p of G.planets){delete p.mix;delete p.emb}for(const s of G.ships)delete s.cargo.mix;
 for(let t=0;t<30;t++)endTurn();
 for(const p of G.planets){assert(Number.isFinite(p.pop)&&p.pop>=0);if(p.mix){near(sum(p.mix),1,1e-6);assert(Object.values(p.mix).every(v=>v>0))}}
};`)({querySelector:()=>null},{getItem:()=>null,setItem(){}});
run(assert);console.log('OK poblaciones: conquista, clima, rasgos, embarque, colonias y guardados');

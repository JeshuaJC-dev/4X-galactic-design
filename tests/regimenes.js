// Regímenes: elecciones, Dictadura (opresión, disturbios, rebelión), Supremacía (sometidos) y golpe de Estado.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..','src',f),'utf8');
const run=new Function('document','localStorage',src('logic.js')+'\n'+src('meta.js')+`
save=()=>{};log=()=>{};moment=()=>{};
return function(assert){
 newGame(0,{seed:'REGIMENES',rivals:3});
 const f=G.f[0],g=()=>f.gov,mine=()=>G.planets.filter(p=>p.owner===0);
 for(const k of ['rep','dic','sup','jun'])assert(AUTHORITIES[k]);
 // identidades válidas e incompatibilidades
 for(let r=0;r<RACES.length;r++)assert(validIdentity(defaultIdentity(r)),'perfil '+r);
 assert(!validIdentity({...defaultIdentity(0),authority:'sup',ethics:{xen:1,igu:2},civics:['colonos','cartografia']}));
 assert(validIdentity({...defaultIdentity(0),authority:'dic',ethics:{mil:2,aut:1},civics:['colonos','cartografia']}));
 // elecciones en la República
 f.gov=defaultIdentity(0);setAuthority(0,'rep');assert.equal(g().authority,'rep');assert(validIdentity(g(),g().civics.length));
 G.events=[];g().next=G.turn;stepGovernment();
 const ev=G.events.find(e=>e.k==='eleccion');assert(ev&&ev.c.length>=1&&ev.c.length<=3);
 assert(Math.abs(ev.c.reduce((a,x)=>a+x.v,0)-100)<=3);
 f.cr=500;const res=EV.eleccion.o[0].f({e:ev});assert.equal(f.cr,400);assert(/gana las elecciones/.test(res));
 const r=g().ruler;assert(r&&ETHICS[r.k]);
 assert(governmentBonus(0,ETHICS[r.k].effect)>=(ETHICS[r.k].effect==='stab'?5:RULER_B));
 G.turn+=1;stepGovernment();assert.equal(g().ruler.d,1);
 // suspender las elecciones lleva a la Dictadura
 EV.eleccion.o[4].f({e:ev});assert.equal(g().authority,'dic');assert.equal(g().opp,30);assert.equal(factionReport(0).length,0);
 assert(validIdentity(g(),g().civics.length));
 const p=mine()[0],s0=stab(p);g().pol=true;assert.equal(stab(p),s0+10);g().pol=false;
 f.coh=100;assert(regimeAction(0,'prop'));assert.equal(g().opp,15);assert.equal(f.coh,40);
 assert(governmentBonus(0,'mine')>=.12&&AUTHORITIES.dic.fx.grow<0);
 const pop=p.pop;assert(regimeAction(0,'purge'));assert(p.pop<pop);assert(!regimeAction(0,'purge'));
 // disturbios: con mucha opresión y poca estabilidad
 g().opp=100;g().purge=0;p.tax=30;const R=Math.random;Math.random=()=>0;
 const extra=G.planets.find(q=>q.owner===-1&&!q.pop);extra.owner=0;extra.pop=20;extra.tax=60;OWNV++;assert(stab(extra)<20);
 stepGovernment();assert(extra.riot>G.turn||extra.owner===-1);
 extra.riot=0;stepGovernment();assert.equal(extra.owner,-1,'el planeta inestable se subleva');
 assert.equal(p.owner,0,'la capital no se subleva');
 Math.random=R;p.tax=10;
 g().opp=20;f.coh=200;assert(canDemo(0));assert(regimeAction(0,'demo'));assert.equal(g().authority,'rep');assert.equal(g().opp,0);
 // golpe de Estado
 G.events=[];g().unrest=COUP_T;Math.random=()=>0;for(const q of mine())q.tax=90;stepGovernment();Math.random=R;
 assert(G.events.some(e=>e.k==='golpe'));EV.golpe.o[0].f({});assert.equal(g().authority,'jun');assert(validIdentity(g(),g().civics.length));
 assert(!canJunElec(0));G.turn+=JUN_MIN;f.coh=100;assert(canJunElec(0));assert(regimeAction(0,'junelec'));assert.equal(g().authority,'rep');
 for(const q of mine())q.tax=10;
 // Supremacía: los planetas conquistados a otras especies quedan sometidos
 assert(!setAuthority(0,'sup'),'Xenófilo impide la Supremacía');g().ethics={mil:2,aut:1};assert(setAuthority(0,'sup'));assert.equal(g().authority,'sup');assert(validIdentity(g(),g().civics.length));
 const foe=G.planets.find(q=>q.owner>0&&G.f[q.owner].race!==f.race);conquerPlanet(foe,0,true);
 assert.deepEqual(foe.subj,{m:'som',t:G.turn});const st=stab(foe);
 assert(regimeAction(0,'subj',foe.id));assert.equal(foe.subj.m,'asi');assert(stab(foe)>st);
 G.turn+=25;stepGovernment();assert.equal(foe.subj,null,'asimilado');
 setAuthority(0,'rep');conquerPlanet(G.planets.find(q=>q.owner>0),0,true);assert(!mine().some(q=>q.subj));
 // la IA gestiona sus regímenes sin errores
 for(let t=0;t<120;t++){G.turn++;stepGovernment();for(const x of G.f)if(x.alive&&x.id)governmentAI(x.id)}
 for(const x of G.f)assert(validIdentity(x.gov,x.gov.civics.length),'identidad de '+x.id);
 console.log('OK regímenes: elecciones, dictadura, disturbios, rebelión, golpe, junta y supremacía');
};`)({querySelector:()=>null},{getItem:()=>null,setItem(){}});
run(assert);

// Mecánicas únicas de las especies (RACES[i].u): cada una se prueba cambiando la especie del imperio 0.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..','src',f),'utf8');
const run=new Function('document','localStorage',src('logic.js')+'\n'+src('meta.js')+`
save=()=>{};log=()=>{};moment=()=>{};
return function(assert){
 newGame(0,{seed:'ESPECIES',rivals:3});
 const f=G.f[0],R=n=>{f.race=RACES.findIndex(r=>r.n===n);if(typeof clearCaches==='function')clearCaches();OWNV++},home=G.planets.find(p=>p.owner===0);
 for(const r of RACES)assert(r.u&&UNIQ[r.u],'mecánica de '+r.n);
 // rasgos con nombre: válidos, sin efectos repetidos y con algún defecto (salvo los Humanos)
 for(const r of RACES){assert(r.t.length>=2&&r.t.length<=5&&r.t.every(x=>TRAITS[x]),'rasgos de '+r.n);const ks=r.t.flatMap(x=>Object.keys(TRAITS[x].b));assert.equal(new Set(ks).size,ks.length,'efectos repetidos en '+r.n);
  assert(r.lvl||r.t.some(x=>TRAITS[x].c<0),'defecto de '+r.n);assert(traits(r).includes(TRAITS[r.t[0]].n))}
 for(const t of Object.values(TRAITS))for(const [k,v] of Object.entries(t.b)){assert(BL[k],k);assert.equal(goodB(k,v),t.c>0,t.n)}
 assert(traits({b:{atk:1.18,def:.85}}).includes('+18 % ataque'));
 assert.equal(new Set(RACES.map(r=>r.u)).size,RACES.length);
 // Humanos: comercio con socios rinde el doble y +20 al primer contacto
 R('Humanos');assert.equal(RU(0),'dipl');
 // Kessari: experiencia doble y botín
 R('Kessari');const foe=G.planets.find(p=>p.owner===1);const cr0=f.cr,pop=foe.pop;conquerPlanet(foe,0,true);assert(f.cr>=cr0+Math.round(pop*2.5));
 // Jesuitas: planetas conquistados más estables
 R('Jesuitas');const foe2=G.planets.find(p=>p.owner===2);conquerPlanet(foe2,0,true);assert(foe2.mis>G.turn);foe2.tax=40;const s1=stab(foe2);foe2.mis=0;assert.equal(stab(foe2),s1-15);
 // Solanos: mercado
 R('Humanos');const b0=mktPrice('ore',false,0),v0=mktPrice('ore',true,0);R('Solanos');assert(mktPrice('ore',false,0)<b0&&mktPrice('ore',true,0)>v0);
 // Ondari: más población en mundos oceánicos
 const oc=G.planets.find(p=>p.ptype==='oceanico'&&p.owner<0);R('Ondari');const ond=RC(0);ond.u=null;const m0=maxPop(oc,0);ond.u='flo';assert(maxPop(oc,0)>=m0*1.14||m0<=20);
 // Grakk: mundos rocosos habitables
 const ar=G.planets.find(p=>['arido','volcanico','yermo'].includes(p.ptype)&&p.owner<0);R('Grakk');assert(hab(ar,0)>=.45);
 // Lumini: cristal doble y cristal sobrante a investigación
 R('Lumini');f.cry=100;f.rp=0;stepRaces();assert.equal(f.cry,96);assert.equal(f.rp,16);
 // Varuun: colonizadores a mitad de precio
 R('Humanos');const c0=shipCost(home,'col').cr;R('Varuun');assert(shipCost(home,'col').cr<=Math.ceil(c0*.5)+1);
 // Syllar: conocen a todos los imperios
 R('Syllar');for(let i=1;i<G.f.length;i++)G.dip[i].met=false;stepRaces();assert(G.dip.slice(1).every(d=>d.met));
 // Vey: colonos extra al fundar
 R('Vey');const free=G.planets.find(p=>p.owner<0&&!isGas(p)&&sysOwner(p)<0);const sh=addShip(0,'col',home);sh.cargo.pop=20;assert(unload(sh,free,20,0));assert.equal(free.pop,30);
 // Myrr: el micelio se extiende dentro del sistema
 R('Myrr');const sys=SY(home.sys);const tgt=sys.pl.map(P).find(x=>x.owner<0&&!isGas(x));
 if(tgt){tgt.temp=G.planets[home.id].temp;home.pop=200;let ok=false;for(let t=0;t<60&&!ok;t++){G.turn++;stepRaces();ok=tgt.owner===0}assert(ok,'el micelio no se extendió')}
 // Tharn: los pecios rinden el doble
 R('Humanos');const y0=obYield(0,'pec').ore;R('Tharn');assert.equal(obYield(0,'pec').ore,+(y0*2).toFixed(1));
 // Tharn de la IA: botín una sola vez por mundo libre
 const f1=G.f[1],r1=f1.race;f1.race=RACES.findIndex(r=>r.n==='Tharn');const w=G.planets.find(p=>p.owner<0),sc=addShip(1,'col',w),rnd0=Math.random;Math.random=()=>.1;
 const k0=f1.cr;arriveAt(sc,w);assert.equal(f1.cr,k0+15);arriveAt(sc,w);assert.equal(f1.cr,k0+15);Math.random=rnd0;
 // contacto telepático con unos Humanos: también +20 de opinión
 f1.race=RACES.findIndex(r=>r.n==='Humanos');R('Syllar');G.dip[1].met=false;G.dip[1].op=0;stepRaces();assert.equal(G.dip[1].op,20);f1.race=r1;
 // Myrr: no se extiende por un sistema ajeno
 R('Myrr');const own=G.planets.find(p=>p.owner===3),mate=SY(own.sys).pl.map(P).find(x=>x!==own&&!isGas(x)&&x.owner<0);
 if(mate){mate.owner=0;mate.pop=60;own.pop=900;OWNV++;const n0=SY(own.sys).pl.filter(i=>P(i).owner===0).length;for(let t=0;t<60;t++){G.turn++;OWNV++;stepRaces()}assert.equal(SY(own.sys).pl.filter(i=>P(i).owner===0).length,n0)}
 // imperio propio: usa la mecánica elegida
 G.custom={...RACES[0],u:'flota'};assert.equal(RU(0),'flota');G.custom={...RACES[0],u:null};assert.equal(RU(0),null);G.custom=null;
 for(const k in UNIQ)assert(UNIQ[k].c>=1&&UNIQ[k].c<=2);
 return 'ok'}`);
const r=run({},{getItem:()=>null,setItem:()=>{},removeItem:()=>{}})(assert);
console.log('OK especies: las 12 mecánicas únicas');

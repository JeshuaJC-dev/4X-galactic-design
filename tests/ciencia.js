// Progresión completa, paralelismo, migración, reservas y selección reproducible.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const src = f => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
const run = new Function('document', 'localStorage', src('logic.js') + '\n' + src('meta.js') + `
save=()=>{};log=()=>{};moment=()=>{};
return function(assert){
 newGame(0,{seed:'CIENCIA',size:'m',rivals:5});
 const f=G.f[0];
 assert.equal(Object.keys(SCI_CARDS).length,75);
 const start=JSON.stringify(f.science.offers);
 initScience(f);assert.equal(JSON.stringify(f.science.offers),start);
 assert.equal(chooseScience(0,'fis_24'),false);
 for(const k of Object.keys(TECH))if(!f.science.active[k])assert(chooseScience(0,scienceOffers(0,k)[0]));
 assert.equal(Object.values(f.science.active).filter(Boolean).length,3);
 assert.equal(chooseScience(0,f.science.active.fis),false);
 const rates=scienceProduction(0);
 assert(Math.abs(Object.values(rates).reduce((a,b)=>a+b,0)-rpOf(0))<1e-8);
 stepScience(f);
 for(const k of Object.keys(TECH))assert(f.science.bank[k]>0);
 f.rp=300;const before={...f.science.bank};stepScience(f);
 for(const k of Object.keys(TECH))assert(f.science.bank[k]>=before[k]+100-1e-8||scienceCount(0,k)>0);
 // Reiniciar con un guardado antiguo que ya tenía niveles y puntos acumulados.
 delete f.science;f.tech={fis:4,ing:2,bio:1};f.rp=321;f.res='bio';initScience(f);
 assert.equal(scienceCount(0,'fis'),12);assert.equal(scienceCount(0,'ing'),6);assert.equal(scienceCount(0,'bio'),3);
 assert.equal(f.rp,321);assert(f.science.active.bio);
 const snapshot=JSON.stringify(f.science);initScience(f);assert.equal(JSON.stringify(f.science),snapshot);
 grantScienceLevel(0,'bio');assert.equal(f.tech.bio,2);assert.equal(scienceCount(0,'bio'),6);
 const sp=empireSprawl(0);const p=G.planets.find(p=>p.owner===-1);p.owner=0;p.pop=1000;
 assert(empireSprawl(0).mult>sp.mult);
 // La IA puede completar las 75 tecnologías sin atascar los prerrequisitos.
 const aiF=G.f[1];
 for(let i=0;i<100&&aiF.science.done.length<75;i++){for(const k of Object.keys(TECH))aiF.science.bank[k]=1e6;stepScience(aiF)}
 assert.equal(aiF.science.done.length,75);assert.deepEqual(aiF.tech,{fis:8,ing:8,bio:8});
 assert.equal(new Set(aiF.science.done).size,75);
 aiF.tech={fis:0,ing:0,bio:0};initScience(aiF);assert.deepEqual(aiF.tech,{fis:8,ing:8,bio:8});
 // La automatización del jugador deja las decisiones peligrosas en sus manos.
 f.science.auto=true;
 for(let i=0;i<100;i++){for(const k of Object.keys(TECH))f.science.bank[k]=1e6;stepScience(f)}
 assert(!f.science.done.some(id=>SCI_CARDS[id].rarity==='danger'&&!snapshot.includes(id)));
 assert(scienceIdle(0));
 for(let i=0;i<100&&f.science.done.length<75;i++){
  for(const k of Object.keys(TECH)){if(!f.science.active[k]){const id=scienceOffers(0,k)[0];if(id)chooseScience(0,id)}f.science.bank[k]=1e6}
  stepScience(f);
 }
 assert.equal(f.science.done.length,75);assert.deepEqual(f.tech,{fis:8,ing:8,bio:8});
 const maxBank={...f.science.bank};stepScience(f);for(const k of Object.keys(TECH))assert(f.science.bank[k]>=maxBank[k]);
 console.log('OK ciencia: 75 cartas, tres ramas, migración, reservas, dispersión y progresión completa de jugador e IA');
};`)({querySelector:()=>null},{getItem:()=>null,setItem(){}});
run(assert);

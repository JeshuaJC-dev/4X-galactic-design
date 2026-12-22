// Mundos especiales: requisitos, costes, fases, transformación, cancelación, consumo, IA y guardados.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..','src',f),'utf8');
new Function('assert',src('logic.js')+'\n'+src('meta.js')+`
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}
save=()=>{};log=()=>{};moment=()=>{};showEnd=()=>{};
const setup=(seed='M1',rivals=3)=>{newGame(0,{seed,rivals});const f=G.f[0],p=capitalOf(0);Object.assign(f,{cr:9000,cry:500,gas:500,mo:100});f.tech={fis:0,ing:0,bio:0};p.ore=5000;return{f,p}};
const step=n=>{for(let i=0;i<n;i++)stepWorlds()};
// requisitos y transformación en Mundo Ciudad
{const {f,p}=setup();assert(/Ingenier/.test(wcWhy(p,'ciudad',0)));f.tech.ing=5;p.pop=100;assert(/población/.test(wcWhy(p,'ciudad',0)));p.pop=200;f.cr=10;assert.equal(wcWhy(p,'ciudad',0),'Faltan recursos');f.cr=9000;assert.equal(wcWhy(p,'ciudad',0),'');
 const mx=maxPop(p),mi=mineRate(p),cr=f.cr,ore=oreAvail(p);assert(startWorld(p,'ciudad',0));assert.equal(f.cr,cr-900);assert.equal(f.cry,475);assert(Math.abs(oreAvail(p)-(ore-500))<1);assert(!startWorld(p,'vergel',0));
 assert.equal(phaseOf(p.wk),0);step(3);assert.equal(phaseOf(p.wk),1);step(8);assert.equal(phaseOf(p.wk),3);assert.equal(p.wc,undefined);step(1);assert.equal(p.wc,'ciudad');assert.equal(p.wk,null);
 assert(maxPop(p)>mx*1.25,maxPop(p)+' '+mx);assert(mineRate(p)<mi*.4);const o0=p.ore;step(1);assert.equal(p.ore,o0-12);const s=stab(p);for(const q of G.planets)if(q.owner===0)q.ore=0;step(1);assert(p.hun&&stab(p)<=s-15+0.01||stab(p)===0);
 const q=G.planets.find(q=>q.owner<0&&!isGas(q));Object.assign(q,{owner:0,pop:200,ore:3000});OWNV++;assert.equal(wcCost(q,'ciudad',0).cr,(q.feats||[]).includes('urbe')?675:1350)}
// Vergel: clima ideal para todos y solo tras terraformar
{const {f,p}=setup('M2');f.tech.bio=6;p.temp=RC(0).temp+15;assert(/terraformación/.test(wcWhy(p,'vergel',0)));p.temp=RC(0).temp;assert.equal(wcWhy(p,'vergel',0),'');startWorld(p,'vergel',0);step(12);assert.equal(p.wc,'vergel');for(const r of RACES)assert.equal(habR(p,0,r),1);p.temp=0;assert.equal(hab(p,0),1);assert(!needsTerra(p,0));
 // la obra terminada se conserva al conquistar y la obra en curso se cancela
 p.wk={k:'ciudad',left:5,t:12,o:0};conquerPlanet(p,1);assert.equal(p.wc,'vergel');step(1);assert.equal(p.wk,null)}
// Hábitat: coloniza un gigante gaseoso de tu sistema
{const {f,p}=setup('M3');f.tech.ing=4;const g=SY(p.sys).pl.map(P).find(q=>q!==p)||null;assert(g,'el sistema natal tiene otro planeta');Object.assign(g,{ptype:'gaseoso',dOre:0,dCry:1500,dGas:1600});assert(isGas(g)&&hab(g,0)===0);assert.equal(wcWhy(g,'habitat',0),'');assert.notEqual(wcWhy(p,'habitat',0),'');
 const pop=p.pop;assert(startWorld(g,'habitat',0));step(9);assert.equal(g.owner,-1);step(1);assert.equal(g.owner,0);assert(!isGas(g)&&gasBody(g));assert.equal(p.pop,pop-20);assert.equal(g.pop,20);const m=maxPop(g);assert(m>90&&m<190,'pob. '+m);const c=f.cry;for(let i=0;i<30;i++)endTurn(),G.events=[];assert(g.pop>20&&g.owner===0,'crece '+g.pop);assert(f.cry>c);
 G=JSON.parse(JSON.stringify(G));initMeta();assert(!isGas(P(g.id))&&P(g.id).wc==='habitat')}
// el hábitat se cancela si pierdes el sistema
{const {f,p}=setup('M4');f.tech.ing=4;const g=SY(p.sys).pl.map(P).find(q=>q!==p);g.ptype='gaseoso';assert(startWorld(g,'habitat',0));p.owner=1;OWNV++;step(1);assert.equal(g.wk,null);assert.equal(g.owner,-1)}
// ruinas: deterministas, ocultas y con el coste a la mitad
{const find=()=>G.planets.filter(p=>p.feats.includes('urbe')||p.feats.includes('eden')).map(p=>p.id+p.feats.join());setup('M5');const a=find();assert.equal(a.length,2);setup('M5');assert.deepEqual(find(),a);const u=G.planets.find(p=>p.feats.includes('urbe'));assert(u.owner<0&&hiddenFeats(u).includes('urbe'));assert.equal(wcCost(u,'ciudad',0).cr,450)}
// la IA los construye en partidas largas y todo sigue siendo válido
{let n={ciudad:0,vergel:0,habitat:0};for(let g=0;g<3;g++){newGame(g*3,{seed:'IA'+g,rivals:5});G.opt.limit=999;for(let i=0;i<220;i++){ai(0);endTurn();G.over=null;G.events=[]}for(const p of G.planets){assert(Number.isFinite(p.pop)&&p.pop>=0&&Number.isFinite(p.ore));if(p.wc)n[p.wc]++}for(const f of G.f)for(const k of ['cr','cry','gas'])assert(Number.isFinite(f[k]),k)}
 console.log('mundos de la IA',JSON.stringify(n));assert(n.ciudad+n.vergel+n.habitat>=3)}
console.log('OK mundos: requisitos, fases, ciudad, vergel, hábitat, ruinas, IA y guardados')`)(assert);

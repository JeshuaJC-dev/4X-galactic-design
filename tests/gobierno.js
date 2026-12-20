// Reglas políticas, migración, facciones, líderes y sucursales.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..','src',f),'utf8');
const run=new Function('document','localStorage',src('logic.js')+'\n'+src('meta.js')+`
save=()=>{};log=()=>{};moment=()=>{};
return function(assert){
 newGame(0,{seed:'GOBIERNO',rivals:5});
 for(let r=0;r<RACES.length;r++)assert(validIdentity(defaultIdentity(r)));
 assert.equal(Object.keys(CIVICS).length,16);
 assert(!validIdentity({...defaultIdentity(0),ethics:{mil:2,pac:1}}));
 assert(!validIdentity({...defaultIdentity(0),ethics:{mat:3}}));
 assert(!validIdentity({...defaultIdentity(0),authority:'ges'}));
 const f=G.f[0],home=G.planets.find(p=>p.owner===0),before=JSON.stringify(f.gov);
 initGovernment(f);assert.equal(JSON.stringify(f.gov),before);
 delete f.gov;initGovernment(f);assert(validIdentity(f.gov));
 f.cr=2000;const rp=scienceProduction(0).fis;
 assert(recruitCivil(0,'sci','fis'));assert(scienceProduction(0).fis>rp);
 assert(!recruitCivil(0,'sci','fis'));assert(!recruitCivil(0,'gov',G.planets.find(p=>p.owner===1).id));
 assert(recruitCivil(0,'gov',home.id));assert(governorBonus(home,'stab')>0);
 const l=civilLeader(0,'gov',home.id);for(let n=0;n<100;n++)stepGovernment();assert(leaderLevel(l)>1);
 const report=factionReport(0);assert(Math.abs(report.reduce((a,x)=>a+x.support,0)-1)<1e-8);
 home.tax=20;assert(!factionReport(0).find(x=>x.k==='igu').met);home.tax=8;assert(factionReport(0).find(x=>x.k==='igu').met);
 f.tech={fis:5,ing:5,bio:5};f.coh=1000;assert.equal(civicSlots(0),3);
 const extra=Object.keys(CIVICS).find(id=>civicCompatible(id,f.gov)&&!f.gov.civics.includes(id));
 assert(reformCivics(0,[...f.gov.civics,extra]));assert.equal(f.gov.civics.length,3);assert(!reformCivics(0,f.gov.civics));
 assert(assignCivil(0,l.id,''));assert.equal(l.target,null);assert(assignCivil(0,l.id,home.id));assert.equal(l.target,home.id);assert(dismissCivil(0,l.id));assert(!civilLeader(0,'gov',home.id));
 G.turn=20;f.gov.leaders=[];f.cr=2000;governmentAI(0);assert(civilLeader(0,'sci','fis'));
 f.gov=defaultIdentity(3);assert.equal(f.gov.authority,'corp');G.dip[1].state='paz';G.dip[1].trade=true;
 f.cr=2000;assert(openBranch(0,1));assert(!openBranch(0,1));assert(branchIncome(0)>0);assert(branchIncome(1)>0);
 G.dip[1].state='war';assert.equal(branchIncome(0),0);assert.equal(branchIncome(1),0);
 f.gov=defaultIdentity(2);assert.equal(factionReport(0).length,0);assert(validIdentity(f.gov));
 f.cr=0;stepGovernment();assert(f.cr>=0);
 console.log('OK gobierno: identidades, 16 cívicos, migración, líderes, facciones y sucursales');
};`)({querySelector:()=>null},{getItem:()=>null,setItem(){}});
run(assert);

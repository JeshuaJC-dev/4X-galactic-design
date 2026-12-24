function battle(p){
 let here=G.ships.filter(s=>s.at===p.id);const esc=new Set();
 // las naves evasivas se retiran si el enemigo es claramente más fuerte
 for(const o of [...new Set(here.map(s=>s.owner))]){if(o<0)continue;const ev=here.filter(s=>s.owner===o&&s.post==='eva');if(!ev.length)continue;
  const mineA=here.filter(s=>s.owner===o).reduce((a,s)=>a+shSt(s).atk,0)+(p.owner===o?p.def*2:0);
  const foeA=here.filter(s=>hostile(o,s.owner)).reduce((a,s)=>a+shSt(s).atk,0)+(p.owner>=0&&hostile(o,p.owner)?p.def*2:0);
  if(foeA>0&&foeA>mineA*1.3){const safe=nearest(p,G.planets.filter(q=>q.owner===o&&q.id!==p.id&&(!isLanes()||findPath(p.id,q.id,o))));
   for(const s of ev){esc.add(s.id);s.goal=null;s.dest=null;if(safe){const nx=isLanes()?findPath(p.id,safe.id,o):[safe.id];if(nx&&nx.length){s.dest=nx[0];s.goal=safe.id}}}
   here=here.filter(s=>!esc.has(s.id));if(o===0)log(`${ev.length>1?ev.length+' naves evasivas se retiran':ev[0].name+' se retira'} de ${p.name} ante un enemigo superior.`,'',p.id)}}
 const os=[...new Set(here.map(s=>s.owner))];
 if(p.owner>=0&&!os.includes(p.owner))os.push(p.owner);
 if(os.length<2)return;
 const defM=o=>(hasDoc(o,'sup3')?1.25:1)*(hasLaw('defensa')?1.25:1)*(hasEdict(o,'marcial')?1.2:1);
 const adm={};for(const s of here)if(s.adm&&!adm[s.owner])adm[s.owner]=s.adm;
 const so=sysOwner(p),telO=RU(so)==='tel'?so:null;
 const atkOf=o=>(here.filter(s=>s.owner===o&&s.hp>0).reduce((a,s)=>a+shipAtk(s,adm[o]),0)+(p.owner===o?p.def*2*(1+.12*TL(o,'ing'))*pm(p,'def')*defM(o):0))*(o===telO?1.1:1);
 if(!os.some(a=>atkOf(a)>0&&os.some(b=>hostile(a,b))))return;
 const pin=os.includes(0)&&os.some(x=>hostile(0,x)),rec=pin||inR.has(p.id);
 const cntBy=arr=>{const m={};for(const s of arr)m[s.type]=(m[s.type]||0)+1;return m};
 const initDef=p.owner>=0?p.def:0;
 const start=rec?os.map(o=>{const ss=here.filter(s=>s.owner===o);return{o,ships:cntBy(ss),tot:ss.length,def:p.owner===o?Math.ceil(p.def):0,atk:Math.round(atkOf(o)),lo:loadoutOf(o)}}):null;
 const wmx={},dmx={};for(const o of os){const ss=here.filter(s=>s.owner===o);wmx[o]=mixOf(ss,o,'w',p.owner===o?p.def*2:0);dmx[o]=mixOf(ss,o,'d',p.owner===o?p.def*8:0)}
 // para el visor 3D: casco inicial, bandos enfrentados y reparto de armas y defensas
 const hp0={};if(rec)for(const s of here)hp0[s.owner]=(hp0[s.owner]||0)+Math.max(0,s.hp);
 // bandos para el visor: 0 y 1; -1 si solo pasaba por allí y no tiene enemigos en la batalla
 const foes=o=>os.filter(q=>hostile(o,q)),lead=os.includes(0)&&foes(0).length?0:os.find(o=>foes(o).length)??os[0],team={[lead]:0};for(const o of foes(lead))team[o]=1;for(const o of os)if(team[o]==null)team[o]=!foes(o).length?-1:foes(o).some(q=>team[q]===1)?0:1;
 const mx2=m=>Object.fromEntries(Object.entries(m).map(([k,v])=>[k,+v.toFixed(2)]));
 const view=rec?{pt:p.ptype,pp:p.pop>0?1:0,po:p.owner,team,wm:Object.fromEntries(os.map(o=>[o,mx2(wmx[o])])),dm:Object.fromEntries(os.map(o=>[o,mx2(dmx[o])]))}:null;
 const rounds=[];
 for(let r=0;r<10;r++){
  const live=os.filter(o=>here.some(s=>s.owner===o&&s.hp>0)||(p.owner===o&&p.def>0));
  const dmg={};live.forEach(o=>dmg[o]=0);let any=false;
  for(const o of live){const a=atkOf(o),en=live.filter(x=>hostile(o,x));if(!a||!en.length)continue;any=true;for(const e of en)dmg[e]+=a*(o<0||e<0?matchupMult(o,e):mixMult(wmx[o],dmx[e]))*rnd(.8,1.2)/en.length}
  if(!any)break;
  const bAlive=rec?Object.fromEntries(live.map(o=>[o,here.filter(s=>s.owner===o&&s.hp>0).length])):null,bUp=rec?here.filter(s=>s.hp>0):null;
  const bDef=p.def;
  for(const o of live){let d=dmg[o];const arm=p.owner===o?8*(1+.12*TL(o,'ing'))*pm(p,'def')*defM(o):8;while(d>0){const tg=here.filter(s=>s.owner===o&&s.hp>0),hd=p.owner===o&&p.def>0,n=tg.length+(hd?1:0);if(!n)break;const k=Math.random()*n|0,c=Math.min(d,6);if(k<tg.length)tg[k].hp-=c*dmgTaken(tg[k],adm[o]);else p.def=Math.max(0,p.def-c/arm);d-=c}}
  if(rec){const rDmg={},rLost={},rDef={};for(const o of live){rDmg[o]=Math.round(dmg[o]);rLost[o]=bAlive[o]-here.filter(s=>s.owner===o&&s.hp>0).length;if(p.owner===o&&bDef>p.def)rDef[o]=Math.max(0,Math.ceil(bDef)-Math.ceil(p.def))}const kt={},hf={};for(const s of bUp)if(s.hp<=0){const k=kt[s.owner]||(kt[s.owner]={});k[s.type]=(k[s.type]||0)+1}for(const o of os)if(hp0[o])hf[o]=+(here.reduce((a,s)=>a+(s.owner===o?Math.max(0,s.hp):0),0)/hp0[o]).toFixed(3);rounds.push({r:r+1,dmg:rDmg,lost:rLost,def:rDef,kt,hf})}
 }
 const deadPbase=here.filter(s=>s.type==='pbase'&&s.hp<=0);
 const deadMon=here.filter(s=>s.type==='mon'&&s.hp<=0);
 const deadCri=here.filter(s=>s.type==='cri_q'&&s.hp<=0);
 const deadCars=here.filter(s=>s.type==='car'&&s.hp<=0&&s.cargo&&s.cargo.ore>0);
 // amenazas abatidas (naves de la Crisis y leviatanes): puntúan para quien luchaba contra ellas
 {const nk=here.filter(s=>s.hp<=0&&(s.owner===CRI||s.owner===MON||s.owner===MAQ||s.type==='cau')).length;if(nk)for(const o of os)if(o>=0&&G.f[o])G.f[o].thr=(G.f[o].thr||0)+nk}
 {const lostBy={};for(const s of here)if(s.hp<=0)lostBy[s.owner]=(lostBy[s.owner]||0)+1;const defHit=initDef>p.def;
  for(const s of here){if(s.hp<=0){if(s.adm&&s.owner===0){log(`El almirante ${s.adm.n} cae con ${s.name} en ${p.name}.`,'r',p.id);moment(`Muere el almirante ${s.adm.n} en ${p.name}.`,'r')}continue}
   if(!(T[s.type].atk>0)||s.owner<0)continue;
   const hit=os.some(x=>hostile(s.owner,x)&&(lostBy[x]||(x===p.owner&&defHit)));
   if(hit){const r0=rankOf(s);s.xp=(s.xp||0)+(RU(s.owner)==='guer'?2:1);if(s.adm)s.adm.v=(s.adm.v||0)+1;const r1=rankOf(s);if(r1>r0&&s.owner===0)log(`${s.name} asciende a ${RANKS[r1].n.toLowerCase()}.`,'g',p.id)}}}
 // bajas de cada bando: alimentan el desgaste y el marcador de la guerra
 {const lv={};for(const s of here)if(s.hp<=0&&s.owner>=0)lv[s.owner]=(lv[s.owner]||0)+(T[s.type].cr||0);
  for(const k in lv){const o=+k,left=G.ships.reduce((a,s)=>a+(s.owner===o&&s.hp>0?T[s.type].cr||0:0),0),foes=os.filter(x=>x>=0&&hostile(o,x));if(!foes.length)continue;addWx(o,9*lv[k]/Math.max(1,lv[k]+left+200));
   if(o===0)for(const i of foes)warOf(i).l+=lv[k];else if(foes.includes(0))warOf(o).k+=lv[k]}}
 G.ships=G.ships.filter(s=>s.hp>0);
 const rem=G.ships.filter(s=>s.at===p.id&&!esc.has(s.id));
 if(deadCars.length){const lootWin=rem.find(s=>s.owner!==deadCars[0].owner&&hostile(deadCars[0].owner,s.owner));const winO=lootWin?lootWin.owner:(p.owner>=0&&hostile(deadCars[0].owner,p.owner)?p.owner:null);
  for(const dc of deadCars){const loot=Math.round(dc.cargo.ore*.6);if(winO!=null&&winO>=0&&G.f[winO]){if(p.owner===winO)p.ore+=loot;else G.f[winO].cr+=loot*2}
   if(dc.owner===0)log(`Convoy ${dc.name} destruido en ${p.name}: saquean ${loot} de mineral.`,'r',p.id);
   else if(winO===0)log(`Saqueas ${loot} de mineral del carguero ${dc.name} en ${p.name}.`,'g',p.id)}}
 if(deadCri.length){const winO=pin?0:(rem.find(s=>s.owner>=0)||{}).owner;
  G.ships=G.ships.filter(s=>s.owner!==CRI);
  if(G.crisis){G.crisis.active=false;G.crisis.defeated=true;G.crisis.p=null;if(!G.crisis.after)G.events.push({k:'crisis_after'})}
  if(winO===0){G.f[0].cr+=800;G.f[0].rp+=300;G.f[0].coh=(G.f[0].coh||0)+250;grantRelic(0,'nucleo');
   moment(`Destruyes el Nexo de la Crisis en ${p.name} y salvas la galaxia.`,'g');
   log(`¡VICTORIA SOBRE LA CRISIS! Destruyes el Nexo en ${p.name}: +800 cr, +300 ciencia, +250 cohesión y Reliquia «Núcleo de la Crisis».`,'g',p.id)}
  else if(winO>0){G.f[winO].cr+=600;grantRelic(winO,'nucleo');moment(`${NameOf(winO)} ${vb(winO,'destruye','destruyen')} el Nexo de la Crisis en ${p.name}.`,'g');log(`${NameOf(winO)} ${vb(winO,'destruye','destruyen')} el Nexo de la Crisis en ${p.name}.`,'g',p.id)}
  else log(`El Nexo de la Crisis ha caído en ${p.name}. La galaxia respira de nuevo.`,'g',p.id)}
 if(deadPbase.length){const winO=pin?0:(rem.find(s=>s.owner>=0)||{}).owner;
  if(G.pirates){G.pirates.base=null;G.pirates.slain=(G.pirates.slain||0)+1}
  if(winO===0){G.f[0].cr+=400;G.f[0].rp+=100;moment(`Destruyes la base pirata de ${p.name}.`,'g');log(`¡Base pirata destruida en ${p.name}! Botín: +400 cr y +100 de investigación.`,'g',p.id)}
  else if(winO>0){G.f[winO].cr+=300;if(inR.has(p.id))log(`${NameOf(winO)} ${vb(winO,'destruye','destruyen')} la base pirata en ${p.name}.`,'',p.id)}}
 {const dm=here.filter(s=>s.hp<=0&&(s.owner===PIR||s.owner===MAQ));if(dm.length&&typeof midKill==='function')midKill(dm,p,pin?0:(rem.find(s=>s.owner>=0)||{}).owner,os.filter(o=>o>=0))}
 if(deadMon.length){const winO=pin?0:(rem.find(s=>s.owner>=0)||{}).owner;
  if(winO===0){G.f[0].cr+=300;G.f[0].rp+=140;moment(`Abates un Leviatán del vacío en ${p.name}.`,'g');log(`¡Leviatán abatido en ${p.name}! Botín: +300 cr y +140 de investigación.`,'g',p.id)}
  else if(winO>0){G.f[winO].cr+=250;G.f[winO].rp+=80;if(inR.has(p.id))log(`${NameOf(winO)} ${vb(winO,'abate','abaten')} un Leviatán en ${p.name}.`,'',p.id)}}
 let conq=null;
 if(p.owner>=0&&p.def<=0&&!rem.some(s=>s.owner===p.owner)){
  if(rem.some(s=>s.owner===CRI)){const old=p.owner;
   Object.assign(p,{owner:-1,pop:0,mines:Math.floor(p.mines*.4),fac:Math.floor(p.fac*.4),labs:Math.floor(p.labs*.4),def:0,tax:10,spec:null,terra:false,exc:null,mega:null,queue:[],lastShip:null});
   if(old===0){moment(`La Crisis Galáctica arrasa ${p.name}.`,'r');log(`¡La Crisis Galáctica ha purgado ${p.name}!`,'r',p.id)}
   else if(inR.has(p.id))log(`La Crisis Galáctica arrasa ${p.name} (era de ${emp(old)}).`,'r',p.id)}
  else{const att=[...new Set(rem.filter(s=>s.owner>=0&&T[s.type].atk>0&&hostile(s.owner,p.owner)).map(s=>s.owner))];
   const w=att.length?att.sort((a,b)=>atkOf(b)-atkOf(a))[0]:null,need=w==null?0:troopsNeed(p,w);
   if(w===0&&need&&!p.gb&&(!p.trw||G.turn-p.trw>=5)){p.trw=G.turn;log(`Las defensas orbitales de ${p.name} han caído. Para conquistarlo, lleva transportes de tropas y ordena el desembarco desde el panel del planeta (guarnición ${garOf(p)}: necesitas unos ${need}).`,'r',p.id)}
   if(w!=null&&!need)conq=conquerPlanet(p,w,true)}}
 let bid=null;
 if(rec&&rounds.length){
  if(!G.battles)G.battles=[];
  const sides=start.map(st0=>{const o=st0.o,leftS=here.filter(s=>s.owner===o&&s.hp>0),lostS=here.filter(s=>s.owner===o&&s.hp<=0);
   const defLeft=conq&&conq.from===o?0:(p.owner===o?Math.ceil(p.def):0);
   const defLost=st0.def>0?Math.max(0,st0.def-defLeft):0;
   return{o,start:st0,lost:{ships:cntBy(lostS),tot:lostS.length,def:defLost},left:{ships:cntBy(leftS),tot:leftS.length,def:defLeft}}});
  const mineL=here.filter(s=>s.owner===0&&s.hp<=0).length,enL=here.filter(s=>hostile(0,s.owner)&&s.hp<=0).length;
  const rep={id:G.nid++,t:G.turn,p:p.id,pn:p.name,pin,sides,rounds,view,conq,unseen:pin,win:pin?(conq?conq.to===0:enL>=mineL):null};
  G.battles.unshift(rep);if(G.battles.length>25)G.battles.length=25;bid=rep.id;
  if(typeof addFx==='function')addFx('bat',p.x,p.y,col(os[0]),col(os[1]??os[0]));
  if(pin){pushNotif('war','warn','Combate en '+p.name,rep.win?'Victoria':'Derrota',{bat:bid});if(typeof playSfx==='function')playSfx('bat')}}
 if(pin){const mine=here.filter(s=>s.owner===0&&s.hp<=0).length,theirs=here.filter(s=>hostile(0,s.owner)&&s.hp<=0).length;G.stats.kills+=theirs;if(mine||theirs||p.owner===0||conq)log(`Batalla en ${p.name}: pierdes ${mine} nave(s) y destruyes ${theirs}.`,conq?(conq.to===0?'g':'r'):theirs>=mine?'g':'r',p.id,bid);
  if(theirs>=3&&(G.stats.heroTurn||0)<=G.turn&&!isTuto()){G.stats.heroTurn=G.turn+12;G.events.push({k:'heroe',p:p.id})}}
 else if(inR.has(p.id)&&here.some(s=>s.hp<=0))log(`Combate entre rivales en ${p.name}.`,'',p.id,bid);
 if(conq&&(conq.to===0||conq.from===0||inR.has(p.id)))log(`${NameOf(conq.to)} ${vb(conq.to,'conquista','conquistan')} ${p.name}, que era de ${nameOf(conq.from)}.`,conq.to===0?'g':conq.from===0?'r':'',p.id,bid);
}

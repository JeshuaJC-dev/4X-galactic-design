/* ---------- diplomacy ---------- */
const PERS={
 diplomatico:{n:'Diplomático',base:20,war:-50,ratio:1.5,trade:.05,sci:.03,dem:0},
 mercader:{n:'Mercader',base:10,war:-40,ratio:1.5,trade:.08,sci:.02,dem:.01},
 cientifico:{n:'Científico',base:5,war:-40,ratio:1.3,trade:.03,sci:.08,dem:.01},
 expansionista:{n:'Expansionista',base:-10,war:-10,ratio:1.1,trade:.02,sci:.01,dem:.04},
 agresivo:{n:'Agresivo',base:-20,war:10,ratio:.9,trade:.01,sci:.01,dem:.06}};
[['Presidente Elías Varga','diplomatico','Saludos, vecinos. La galaxia es grande: hay sitio para todos si sabemos hablar.','Nos habéis dejado sin alternativa.'],
 ['Señor de la guerra Sszar','agresivo','Huelo vuestro miedo a través del vacío. Interesante.','Vuestros mundos arderán bajo nuestras garras.'],
 ['Reina Ktik-Ah','expansionista','La Colmena crece. La Colmena observa. La Colmena decidirá.','La Colmena necesita vuestros mundos.'],
 ['Gran Mercader Oruno','mercader','¡Clientes nuevos! Seguro que podemos hacer grandes negocios juntos.','Lamentablemente, la guerra también es un negocio.'],
 ['El Coro de Ilith','cientifico','Vuestra señal es nueva para nosotros. Queremos comprenderla.','Hemos calculado que vuestra existencia es un riesgo.'],
 ['Kan Durgo','agresivo','Los clanes no se arrodillan. Veremos si vosotros sí.','¡A la caza, clanes!'],
 ['Padre General Tomás de Lira','diplomatico','La paz sea con vosotros. Llevamos siglos fundando colegios entre las estrellas: quizá podamos aprender juntos.','Hemos agotado la vía de la razón. Que el cielo juzgue lo que viene.'],
 ['Marea Alta Sheluun','mercader','Las corrientes nos traen hasta vosotros. Fluyamos juntos y prosperaremos.','Hasta el mar más tranquilo conoce la tormenta.'],
 ['Gran Roca Durmak','agresivo','Vuestros planetas parecen… nutritivos.','Os masticaremos como a la piedra.'],
 ['La Voz Única','cientifico','Ya sabíamos que vendríais. Os escuchamos desde hace tiempo.','Vuestros pensamientos se han vuelto hostiles. Respondemos igual.'],
 ['Capitán Ysran Vel','agresivo','No tenemos hogar, solo rumbo. ¿Qué rumbo tomáis vosotros?','La Armada nunca retrocede.'],
 ['El Primer Esporo','expansionista','Crecemos despacio. Crecemos siempre.','Os cubriremos como cubrimos la roca.']].forEach((x,i)=>{const r=RACES[i];r.lead=x[0];r.pers=x[1];r.hi=x[2];r.wq=x[3]});
// enganches de las federaciones: federaciones.js los sustituye; sin él, no hacen nada
const FH={go:()=>true,war(){},join(){},peace(){},canPeace:()=>true,ask:()=>false,step(){}};
const aidKey=(a,b)=>a<b?a+'-'+b:b+'-'+a;
const getAid=(a,b)=>G.aidip&&G.aidip[aidKey(a,b)];
const hostile=(a,b)=>a!==b&&a!==-1&&b!==-1&&(a<-1||b<-1?((a===PIR&&b===0)||(b===PIR&&a===0)?!(G.pirates&&G.pirates.truce>G.turn):(a===MAQ&&b===0)||(b===MAQ&&a===0)?!(G.mid&&G.mid.truce>G.turn):true):a===0||b===0?G.dip[a||b].state==='war':(getAid(a,b)?getAid(a,b).state==='war':true));
const power=o=>G.ships.filter(s=>s.owner===o).reduce((a,s)=>a+shSt(s).atk+s.hp*.15,0)+G.planets.filter(p=>p.owner===o).reduce((a,p)=>a+8+p.def*2,0);
const ratio=o=>power(o)/Math.max(1,power(0));
const opTxt=v=>v>=50?'Amistosa':v>=15?'Cordial':v>-15?'Neutral':v>-50?'Fría':'Hostil';
const trustTxt=v=>v>=25?'Alta':v>=10?'Buena':v>-10?'Neutra':v>-25?'Baja':'Rota';
function addMem(i,m,v=0,tr=0){const d=G.dip&&G.dip[i];if(!d)return;
 if(!Array.isArray(d.mem))d.mem=[];
 d.mem.unshift({t:G.turn,m,v});if(d.mem.length>6)d.mem.length=6;if(typeof remNote==='function')remNote(i,m);
 if(v)d.op=Math.max(-100,Math.min(100,d.op+v));
 if(tr)d.trust=Math.max(-50,Math.min(50,(d.trust||0)+tr))}
// lo que un líder te guarda (lideres.js); sin ese archivo, nada
const gr=i=>typeof grudge==='function'?grudge(i):0;
function globalTrust(tr,m){for(const j of rivals())if(G.f[j].alive&&G.dip[j]&&G.dip[j].met)addMem(j,m,Math.round(tr*.6),tr)}
function initMeta(){
 if(typeof clearCaches==='function')clearCaches();
 if(typeof clearUndo==='function')clearUndo();
 if(!G.opt)G.opt=Object.assign({},DEFOPT,{rivals:G.f.length-1});if(!G.opt.lanes)G.opt.lanes='libre';if(!G.opt.crisis)G.opt.crisis='on';if(!G.opt.legend)G.opt.legend='off';if(!G.W){G.W=1400;G.H=1000}W=G.W;H=G.H;convertSys();
 if(!Array.isArray(G.flts))G.flts=[];if(!Array.isArray(G.lanes))G.lanes=[];if(!Array.isArray(G.nebs))G.nebs=[];if(!Array.isArray(G.worms))G.worms=[];
 genPrims();legRename();
 for(const f of G.f){if(f.cry==null)f.cry=0;if(f.coh==null)f.coh=0;if(!Array.isArray(f.doc))f.doc=[];if(f.asc===undefined)f.asc=null;if(!Array.isArray(f.edicts))f.edicts=[];if(!Array.isArray(f.relics))f.relics=[];if(!f.loadout)f.loadout={w:['laser','cinetica','misil'][f.race%3],d:['escudo','blindaje','punto'][f.race%3]};
  if(f.tech&&(f.tech.fis==null||f.tech.ing==null)){const t=f.tech,mp={prop:'fis',arm:'fis',def:'ing',ind:'ing',bio:'bio'};f.tech={fis:Math.min(MAXL,Math.round(((t.arm||0)+(t.prop||0))*.65)),ing:Math.min(MAXL,Math.round(((t.ind||0)+(t.def||0))*.65)),bio:Math.min(MAXL,Math.round((t.bio||0)*1.3))};if(f.res&&!TECH[f.res])f.res=mp[f.res]||'ing';if(Array.isArray(f.rq))f.rq=[...new Set(f.rq.map(k=>mp[k]).filter(Boolean))]}}
 for(const f of G.f){initScience(f);initGovernment(f)}
 if(!G.council)G.council={founded:false,laws:[],vote:null,next:20};
 if(!G.crisis)G.crisis={active:false,defeated:false,k:null,p:null,nextWave:0};
 if(!G.dip)G.dip=[null,...rivals().map(i=>({met:false,state:'paz',op:PERS[RC(i).pers].base,trade:false,open:false,def:false,guar:false,emb:false,ally:false,trust:0,mem:[],claim:null,clms:[],triCd:0,spy:0,spyCd:0,since:0,truce:0,fear:0,ask:0}))];
 for(let i=1;i<G.dip.length;i++)if(G.dip[i]){const d=G.dip[i];if(d.ally===undefined)d.ally=false;if(d.open===undefined)d.open=false;if(d.def===undefined)d.def=false;if(d.guar===undefined)d.guar=false;if(d.emb===undefined)d.emb=false;if(d.trust===undefined)d.trust=0;if(!Array.isArray(d.mem))d.mem=[];if(d.claim===undefined)d.claim=null;if(!Array.isArray(d.clms))d.clms=d.myClaim!=null?[d.myClaim]:[];delete d.myClaim;if(d.state==='war')warOf(i);if(d.triCd===undefined)d.triCd=0;if(d.spy===undefined)d.spy=0;if(d.spyCd===undefined)d.spyCd=0}
 if(!G.market)G.market={offer:null,next:18,oreP:ORE_P,cryP:CRY_P};
 if(G.market.oreP==null)G.market.oreP=ORE_P;if(G.market.cryP==null)G.market.cryP=CRY_P;
 if(!G.aidip)G.aidip={};if(!Array.isArray(G.feds))G.feds=[];
 for(let i=1;i<G.f.length;i++)for(let j=i+1;j<G.f.length;j++){const k=aidKey(i,j);if(!G.aidip[k])G.aidip[k]={state:'paz',op:Math.round((PERS[RC(i).pers].base+PERS[RC(j).pers].base)/2),since:G.turn,truce:0}}
 if(!G.pirates)G.pirates={base:null,nextRaid:0,truce:0,slain:0,spawned:false};
 if(!G.chains)G.chains={active:null,done:{}};
 if(!G.opt.vic){G.opt.vic=Object.assign({},DEFVIC);G.opt.limit=Math.max(200,Math.ceil((G.turn+50)/50)*50)}
 // 0.9.3: solo quedan conquista y puntos; la Puerta Estelar a medio construir devuelve sus créditos
 G.opt.vic=normVic(G.opt.vic);for(const f of G.f)if(f.gate){f.cr+=3900;f.gate=null}
 if(!G.vic)G.vic={dip:0};
 if(!G.stats)G.stats={kills:0,conq:0,ev:0,mis:0};
 if(!G.missions){G.missions=[];fillMissions()}
 if(!G.moments)G.moments=[];if(G.stats.maxPl==null)G.stats.maxPl=Math.max(1,G.planets.filter(p=>p.owner===0).length);
 if(!G.battles)G.battles=[];if(!Array.isArray(G.notifs))G.notifs=[];
 if(G.f[0]){if(G.f[0].govRes==null)G.f[0].govRes=300;if(G.f[0].govNew==null)G.f[0].govNew=false;ensureMktAuto(G.f[0])}
 for(const f of G.f)if(f.logUsed==null)f.logUsed=0;
 for(const p of G.planets){if(!p.ptype)p.ptype=tempType(p.temp,p.id);if(p.dCry===undefined){const h=((p.id+1)*2654435761>>>0)%100;p.dCry=isGas(p)?1500:h<28?300+(h*17%600):0}if(p.dGas===undefined){const h=((p.id+7)*2654435761>>>0)%100;p.dGas=isGas(p)?1600:h<22?200+(h*19%450):0}if(p.dMo===undefined){const h=((p.id+13)*2654435761>>>0)%100;p.dMo=!isGas(p)&&h<12?120+(h*23%300):0}if(!Array.isArray(p.feats))p.feats=[];if(p.spec===undefined)p.spec=null;if(p.gov===undefined)p.gov=false;if(p.terra===undefined)p.terra=false;if(p.exc===undefined)p.exc=null;if(p.excDone===undefined)p.excDone=false;if(p.mega===undefined)p.mega=null;if(p.megaDone===undefined)p.megaDone=null;if(!Array.isArray(p.queue))p.queue=[];if(p.lastShip===undefined)p.lastShip=null;if(p.bio===undefined)genSurface(p,p.owner>=0?()=>1:seeded(G.opt.seed+'|sup|'+p.id))}
 for(const s of G.ships)if(!s.lv||s.lv.fis==null)s.lv={fis:s.lv?Math.max(s.lv.arm||0,s.lv.prop||0):TL(s.owner,'fis'),ing:s.lv?(s.lv.def||0):TL(s.owner,'ing')};
 genObs();
 if(typeof megaInit==='function')megaInit();
 if(!G.hist||G.hist.d.length!==G.f.length){G.hist={t:[],d:G.f.map(()=>({sc:[],pl:[],pop:[],fl:[],sci:[]}))};record()}}
function record(){const h=G.hist;if(h.t[h.t.length-1]===G.turn)return;h.t.push(G.turn);
 G.f.forEach((f,o)=>{const d=h.d[o];if(!f.alive){for(const k in d)d[k].push(null);return}const ps=G.planets.filter(p=>p.owner===o);
  d.sc.push(score(o).tot);d.pl.push(ps.length);d.pop.push(Math.round(ps.reduce((a,p)=>a+p.pop,0)));d.fl.push(Math.round(G.ships.filter(s=>s.owner===o).reduce((a,s)=>a+shSt(s).atk+s.mhp*.1,0)));d.sci.push(techSum(o))})}
/* ---------- vasallaje: imperios súbditos del jugador ---------- */
// un vasallo paga tributo, entra en tus guerras, comparte sensores y fronteras y no puede atacarte; si deja de temerte y te guarda rencor, se independiza
const VAS_TRIB=.2,VAS_COH=40,VAS_SC=.25;
const isVas=i=>!!(i>0&&G.dip&&G.dip[i]&&G.dip[i].vas);
const vassals=()=>rivals().filter(i=>G.f[i].alive&&isVas(i));
// cada vasallo que ya tienes hace que los demás se resistan más a someterse
const vasHard=()=>1+.35*vassals().length,vasCoh=()=>VAS_COH+25*vassals().length;
const vasAccept=i=>{const d=G.dip[i],r=ratio(i)*vasHard();return r<=.2||(r<=.35&&(d.op+(d.trust||0)*.5)>=-10)};
const vasDemandOk=i=>{const d=G.dip[i];return !!(d&&d.met&&G.f[i].alive&&d.state==='paz'&&!d.vas&&!d.emb&&!sameFed(0,i)&&(G.f[0].coh||0)>=vasCoh())};
const vasTrib=i=>Math.max(0,Math.round(G.planets.filter(p=>p.owner===i).reduce((a,p)=>a+income(p),0)*VAS_TRIB));
// el vasallo acompaña tus guerras y firma la paz cuando tú la firmas
function vasWars(i){for(const j of rivals()){if(j===i||!G.f[j].alive)continue;const ad=getAid(i,j);if(!ad)continue;
 if(G.dip[j].state==='war'&&!isVas(j)){if(ad.state!=='war'){ad.state='war';ad.since=G.turn;ad.vw=1;ad.op=Math.min(ad.op,-30)}}
 else if(ad.vw&&ad.state==='war'){ad.state='paz';ad.vw=0;ad.since=G.turn;ad.truce=G.turn+10;expelBorder(i,j)}}}
function makeVassal(i,how){const d=G.dip[i];
 Object.assign(d,{vas:true,state:'paz',trade:true,open:true,def:false,ally:false,guar:false,emb:false,claim:null,clms:[],war:null});d.since=G.turn;d.truce=G.turn+15;
 vasWars(i);OWNV++;
 addMem(i,how==='peace'?'Vasallaje impuesto en la paz':how==='offer'?'Se ofrecieron como vasallos':'Juraron vasallaje',how==='offer'?8:-10,0);
 log(`${EmpA(i)} ${vb(i,'pasa','pasan')} a ser tu estado vasallo: te ${vb(i,'pagará','pagarán')} el ${Math.round(VAS_TRIB*100)} % de sus ingresos y ${vb(i,'luchará','lucharán')} en tus guerras.`,'g');
 moment(`${EmpA(i)} ${vb(i,'jura','juran')} vasallaje a tu imperio.`,'g');G.stats.vas=(G.stats.vas||0)+1}
function demandVassal(i){if(!vasDemandOk(i))return false;const d=G.dip[i];G.f[0].coh-=vasCoh();d.ask=G.turn+5;
 if(vasAccept(i)){makeVassal(i,'demand');return true}
 addMem(i,'Exigiste su vasallaje',-20,-8);log(`${EmpA(i)} ${vb(i,'rechaza','rechazan')} someterse a tu imperio.`,'r');return false}
function releaseVassal(i){const d=G.dip[i];if(!d||!d.vas)return false;d.vas=false;d.truce=G.turn+20;
 addMem(i,'Les concediste la independencia',25,12);OWNV++;
 for(const j of rivals()){const ad=getAid(i,j);if(ad&&ad.vw){ad.vw=0;if(ad.state==='war'){ad.state='paz';ad.since=G.turn;ad.truce=G.turn+10}}}
 log(`Concedes la independencia a ${emp(i)}.`,'g');moment(`${EmpA(i)} ${vb(i,'recupera','recuperan')} su independencia por tu decisión.`,'g');return true}
function stepVassal(i){const d=G.dip[i],f=G.f[i],pe=PERS[RC(i).pers];
 d.state='paz';d.trade=true;d.open=true;d.emb=false;
 d.op=Math.max(-100,Math.min(100,d.op+(pe.base+gr(i)-d.op)*.03+(d.trust||0)*.02-.25));
 const t=Math.min(vasTrib(i),Math.floor(f.cr));d.vtr=t;if(t>0){f.cr-=t;G.f[0].cr+=t}
 vasWars(i);
 // independencia: si ya no te teme y te guarda rencor, rompe el vínculo
 const r=ratio(i);
 if(r>.75&&d.op<0&&Math.random()<.12){d.vas=false;d.truce=G.turn+5;OWNV++;addMem(i,'Rompieron el vasallaje',-15,-10);
  for(const j of rivals()){const ad=getAid(i,j);if(ad&&ad.vw){ad.vw=0;if(ad.state==='war'){ad.state='paz';ad.since=G.turn;ad.truce=G.turn+10}}}
  log(`${EmpA(i)} ${vb(i,'rompe','rompen')} el vasallaje y ${vb(i,'recupera','recuperan')} su independencia.`,'r');moment(`${EmpA(i)} se ${vb(i,'independiza','independizan')} de tu imperio.`,'r');
  if(d.op<-40&&r>1)declare(i)}}
function diplo(){for(let i=1;i<G.f.length;i++){const d=G.dip[i],f=G.f[i];if(!f.alive||!d.met)continue;if(d.vas){stepVassal(i);continue}const pe=PERS[RC(i).pers];
 const myPs=G.planets.filter(p=>p.owner===0),hisPs=G.planets.filter(p=>p.owner===i);
 const border=myPs.some(p=>hisPs.some(q=>dst(p,q)<220));
 if(d.claim!=null&&P(d.claim).owner!==0)d.claim=null;
 if(d.clms&&d.clms.length)d.clms=d.clms.filter(id=>{const p=P(id);return p.owner===i||(p.owner===0&&p.occ&&p.occ.f===i)});
 d.op+=(G.f[0].rights&&rightOf(0,spKey(i))==='ser'?-1:0)+(pe.base+gr(i)-d.op)*.05+(d.trust||0)*.02+(d.trade&&d.state==='paz'?1.5:0)+(d.open&&d.state==='paz'?.4:0)+(d.def&&d.state==='paz'?.8:0)+(d.guar&&d.state==='paz'?.6:0)+(d.ally&&d.state==='paz'?1.5:0)+(RU(0)==='mis'||RU(i)==='mis'?.5:0)-(d.emb?1.2:0)-(d.claim!=null?.6:0)-(border?(pe.base<0?1.5:.8):0);d.op=Math.max(-100,Math.min(100,d.op));
 if(d.state==='paz'&&(d.trade||d.def||d.ally||d.open))d.trust=Math.min(50,(d.trust||0)+.15);
 if(d.trade&&d.state==='paz'&&!d.emb){const tc=hasLaw('librecom')?25:15;G.f[0].cr+=tc*(RU(0)==='dipl'?2:1);f.cr+=tc*(RU(i)==='dipl'?2:1)}
 if(d.emb&&d.state==='paz')f.cr=Math.max(0,f.cr-15);
 if(d.ally&&d.state==='paz'){G.f[0].cr+=15;f.cr+=15;if(d.op<20&&!sameFed(0,i)){d.ally=false;addMem(i,'Alianza disuelta por desconfianza',0,-8);expelBorder(0,i);log(`Se disuelve tu alianza con ${emp(i)} por pérdida de confianza.`,'r')}}
 if(d.def&&d.state==='paz'&&d.op<0){d.def=false;expelBorder(0,i);log(`Se disuelve el pacto defensivo con ${emp(i)}.`,'r')}
 if(d.open&&d.state==='paz'&&d.op<-10){d.open=false;expelBorder(0,i);log(`${EmpA(i)} ${vb(i,'cierra','cierran')} sus fronteras contigo.`,'r')}
 // reclamación territorial en fronteras tensas
 if(d.state==='paz'&&border&&d.claim==null&&d.op<-10&&Math.random()<(pe.base<0?.1:.04)){
  const bp=myPs.slice().sort((a,b)=>Math.min(...hisPs.map(q=>dst(a,q)))-Math.min(...hisPs.map(q=>dst(b,q))))[0];
  if(bp){d.claim=bp.id;addMem(i,`Reclama tu sistema ${bp.name}`,-8,0);log(`${EmpA(i)} ${vb(i,'presenta','presentan')} una reclamación territorial sobre ${bp.name}.`,'r',bp.id)}}
 const r=ratio(i);
 if(d.state==='paz'){
  if(sameFed(0,i))continue;
  if(G.turn>d.truce&&G.turn-d.since>=5&&d.op<pe.war+(d.claim!=null?10:0)&&r>pe.ratio&&FH.go(i,0)){declare(i);FH.war(i,0);continue}
  // dilema triangular: comercio simultáneo con dos rivales en guerra
  if(d.trade&&!d.emb&&d.op<65&&(d.triCd||0)<G.turn&&Math.random()<.08){
   const foe=rivals().find(j=>j!==i&&G.f[j].alive&&G.dip[j]&&G.dip[j].met&&G.dip[j].state==='paz'&&G.dip[j].trade&&getAid(i,j)&&getAid(i,j).state==='war');
   if(foe){d.triCd=G.turn+25;G.dip[foe].triCd=G.turn+25;G.events.push({k:'tri_trade',o:i,foe});continue}}
  // un imperio muy débil que te aprecia puede ofrecerse como vasallo
  if(r<.3&&d.op>=25&&G.turn-d.since>=10&&(d.vasCd||0)<G.turn&&Math.random()<.05){d.vasCd=G.turn+30;G.events.push({k:'vasoffer',o:i});continue}
  if(d.fear<G.turn&&r>1.2&&Math.random()<pe.dem){G.events.push({k:'demand',o:i,n:Math.round(60+G.turn*3)});continue}
  if(!d.trade&&!d.emb&&d.op>0&&Math.random()<pe.trade){G.events.push({k:'tradeoffer',o:i});continue}
  if(!d.emb&&d.op>0&&Math.random()<pe.sci)G.events.push({k:'scioffer',o:i});
 }else if(G.turn-d.since>=10&&!G.events.some(e=>e.k==='peaceoffer'&&e.o===i)&&((f.wx||0)>=100||(peaceWill(i)>=28&&Math.random()<.15)))G.events.push({k:'peaceoffer',o:i})}
 // Diplomacia entre IAs: guerras, paces y alianzas
 for(let i=1;i<G.f.length;i++){if(!G.f[i].alive)continue;for(let j=i+1;j<G.f.length;j++){if(!G.f[j].alive)continue;
  const d=getAid(i,j);if(!d)continue;if(d.vw||(isVas(i)&&isVas(j)))continue;const pe1=PERS[RC(i).pers],pe2=PERS[RC(j).pers];
  const brd=G.planets.some(p=>p.owner===i&&G.planets.some(q=>q.owner===j&&dst(p,q)<240));
  const nat=(pe1.base+pe2.base)/2;
  d.op+=(nat-d.op)*.04+(d.state==='ali'?1.2:0)-(brd?1.2:0)-(d.state==='war'?1.2:0);
  d.op=Math.max(-100,Math.min(100,d.op));
  const knows=G.dip&&(G.dip[i].met||G.dip[j].met);
  if(d.state==='ali'){G.f[i].cr+=10;G.f[j].cr+=10;
   if(d.op<5&&!sameFed(i,j)){d.state='paz';d.since=G.turn;expelBorder(i,j);if(knows)log(`Se disuelve la alianza entre ${emp(i)} y ${emp(j)}.`)}}
  else if(d.state==='paz'){
   const pwR=power(i)/Math.max(1,power(j));
   if(G.turn>d.truce&&G.turn-d.since>=10&&(d.op<(pe1.war+pe2.war)/2+15||(Math.max(pwR,1/pwR)>1.5&&d.op<5&&Math.random()<.08))&&FH.go(pwR>=1?i:j,pwR>=1?j:i)){
    d.state='war';d.since=G.turn;if(knows){log(`${emp(i)} y ${emp(j)} entran en guerra.`,'');moment(`${EmpA(i)} y ${empA(j)} entran en guerra.`)}
    // llamada defensiva al jugador si protege a alguno de los dos
    for(const [vic,atk] of [[i,j],[j,i]]){const dv=G.dip[vic],da=G.dip[atk];
     if(dv&&da&&dv.met&&da.met&&da.state==='paz'&&(dv.def||dv.guar||dv.ally||dv.vas)&&!G.events.some(e=>e.k==='def_call'&&e.o===vic&&e.foe===atk)){
      G.events.push({k:'def_call',o:vic,foe:atk})}}
    FH.war(pwR>=1?i:j,pwR>=1?j:i)}
   else if(d.op>=28&&G.turn-d.since>=12&&Math.random()<.08){
    d.state='ali';d.since=G.turn;if(knows){log(`${emp(i)} y ${emp(j)} firman una alianza.`,'');moment(`${EmpA(i)} y ${empA(j)} forman una alianza.`)}}
  }else if(d.state==='war'&&G.turn-d.since>=18&&FH.canPeace(i,j)&&Math.random()<(Math.max(G.f[i].wx||0,G.f[j].wx||0)>=100?1:.05+.0015*((G.f[i].wx||0)+(G.f[j].wx||0)))*(Math.max(power(i)/Math.max(1,power(j)),power(j)/Math.max(1,power(i)))>=REND_P?.35:1)){settleOcc(i,j);
   d.state='paz';d.since=G.turn;d.truce=G.turn+15;d.op=Math.max(d.op,-15);expelBorder(i,j);
   if(knows)log(`${emp(i)} y ${emp(j)} firman la paz.`,'');FH.peace(i,j)}}}}
function stepThreats(){
 if(!G.pirates)G.pirates={base:null,nextRaid:0,truce:0,slain:0,spawned:false};
 const hp=homeP();
 if(!G.pirates.spawned&&G.turn>=24&&Math.random()<.22){
  const cands=G.planets.filter(p=>p.owner<0&&!isGas(p)&&!G.ships.some(s=>s.at===p.id)).sort((a,b)=>Math.min(...G.planets.filter(q=>q.owner>=0).map(q=>dst(b,q)))-Math.min(...G.planets.filter(q=>q.owner>=0).map(q=>dst(a,q))));
  const bp=cands[0];
  if(bp){const lv={fis:Math.min(4,G.turn/22|0),ing:Math.min(4,G.turn/22|0)};
   addNeut(PIR,'pbase',bp,lv);addNeut(PIR,'pir',bp,lv);addNeut(PIR,'pir',bp,lv);
   G.pirates.spawned=true;G.pirates.base=bp.id;G.pirates.nextRaid=G.turn+6;
   seen(bp);G.events.push({k:'piratas',p:bp.id});
   log(`Piratas del Vacío establecen una base oculta en ${bp.name}.`,'r',bp.id);
   moment(`Los Piratas del Vacío establecen una base en ${bp.name}.`,'r')}}
 const baseShip=G.ships.find(s=>s.type==='pbase');
 if(baseShip&&baseShip.at!=null){
  const bp=P(baseShip.at),pirs=G.ships.filter(s=>s.type==='pir');
  if(G.turn>=G.pirates.nextRaid){G.pirates.nextRaid=G.turn+7;
   const lv={fis:Math.min(5,G.turn/22|0),ing:Math.min(5,G.turn/22|0)};
   const mx=typeof pirMax==='function'?pirMax():4;for(let k=0;k<2&&pirs.length+k<mx;k++)addNeut(PIR,'pir',bp,lv)}
 }
 for(const s of G.ships){
  if(s.type==='pir'&&s.dest==null&&s.at!=null){
   const cur=P(s.at);
   if(cur.owner>=0&&hostile(PIR,cur.owner)){
    const steal=Math.min(typeof pirLoot==='function'?pirLoot():25,Math.floor(G.f[cur.owner].cr));
    if(steal>0){G.f[cur.owner].cr-=steal;if(typeof midRob==='function')midRob();if(cur.owner===0)log(`Corsarios piratas saquean ${steal} créditos en ${cur.name}.`,'r',cur.id)}
    if(baseShip&&baseShip.at!=null&&sendShipPath(s,baseShip.at))continue}
   const aim=typeof midAim==='function'?midAim():null;
   const tgs=G.planets.filter(p=>p.id!==s.at&&p.owner>=0&&(aim==null||p.owner===aim)&&hostile(PIR,p.owner)&&(!isLanes()||findPath(s.at,p.id,PIR)));
   if(tgs.length){const tg=nearest(s,tgs,p=>p.def*10-(p.owner===0&&G.dip.some(d=>d&&d.trade)?60:0));if(tg)sendShipPath(s,tg.id)}
   else if(baseShip&&baseShip.at!=null&&s.at!==baseShip.at)sendShipPath(s,baseShip.at);
  }
  if(s.type==='mon'&&G.turn%4===0&&s.dest==null&&s.at!=null&&Math.random()<.35){
   const pool=isLanes()?laneNeighbors(s.at).map(P):G.planets.filter(q=>q.id!==s.at&&dst(s,q)<220);
   const near=pool.filter(q=>sysOwner(q)<0&&!G.ships.some(x=>x.at===q.id));
   if(near.length){const tg=near[Math.random()*near.length|0];s.dest=tg.id;s.goal=tg.id}}
 }}
const CRISIS_TYPES={
 enjambre:{n:'Enjambre del Abismo',w:'misil',d:'blindaje',tip:'Usa Misiles y Blindaje: contrarréstalo con Láser y Punto de defensa.'},
 maquinas:{n:'Flota Autónoma Antigua',w:'laser',d:'escudo',tip:'Usa Láser y Escudos: contrarréstala con Cinética y Escudos.'}};
function stepCrisis(){
 if(!G.crisis)G.crisis={active:false,defeated:false,k:null,p:null,nextWave:0};
 if(G.opt.crisis==='off'||G.crisis.defeated)return;
 const trig=G.opt.scen==='bastion'?12:Math.max(85,Math.min(130,Math.round((G.opt.limit||200)*.62)));
 if(!G.crisis.active){
  if(G.turn>=trig&&(G.opt.scen==='bastion'||Math.random()<.22)){
   const k=G.mid&&G.mid.t0&&G.mid.k==='maq'?'enjambre':Math.random()<.5?'enjambre':'maquinas',hp=homeP()||G.ships.find(s=>s.owner===0)||G.planets[0];
   const cands=G.planets.filter(p=>!isGas(p)&&p.owner!==0).sort((a,b)=>(a.owner<0?-200:0)-(b.owner<0?-200:0)+dst(b,hp)-dst(a,hp));
   const bp=cands[0];if(!bp)return;
   if(bp.owner>=0){bp.owner=-1;bp.pop=0;bp.mix=null;bp.emb=null;bp.def=0;bp.spec=null;bp.terra=false;bp.exc=null;bp.mega=null;bp.queue=[]}
   const lv={fis:4,ing:4};
   addNeut(CRI,'cri_q',bp,lv);for(let i=0;i<(hasRelic(0,'sello')?1:3);i++)addNeut(CRI,'cri_s',bp,lv);
   G.crisis={active:true,defeated:false,k,p:bp.id,nextWave:G.turn+5};
   seen(bp);
   for(const i of rivals())if(G.f[i].alive&&G.dip[i])G.dip[i].op=Math.min(100,G.dip[i].op+25);
   G.events.push({k:'crisis',p:bp.id});
   log(`¡CRISIS GALÁCTICA! ${CRISIS_TYPES[k].n} irrumpe en ${bp.name}. Destruye el Nexo para detener la invasión.`,'r',bp.id);
   moment(`Estalla la Crisis Galáctica: ${CRISIS_TYPES[k].n} en ${bp.name}.`,'r')}
  return}
 const nex=G.ships.find(s=>s.type==='cri_q');
 if(!nex){G.crisis.active=false;G.crisis.defeated=true;G.crisis.p=null;
  if(!G.crisis.after)G.events.push({k:'crisis_after'});return}
 const bp=P(nex.at);G.crisis.p=bp.id;
 const vangs=G.ships.filter(s=>s.type==='cri_s');
 if(G.turn>=G.crisis.nextWave){G.crisis.nextWave=G.turn+(hasRelic(0,'sello')?9:5);
  const lv={fis:5,ing:4};
  for(let i=0;i<2&&vangs.length+i<6;i++)addNeut(CRI,'cri_s',bp,lv)}
 for(const s of G.ships)if(s.type==='cri_s'&&s.dest==null&&s.at!=null){
  const tgs=G.planets.filter(q=>q.owner>=0&&q.id!==s.at&&(!isLanes()||findPath(s.at,q.id,CRI)));
  if(tgs.length){const tg=nearest(s,tgs);sendShipPath(s,tg.id)}}}
const LAWS={
 desarme:{n:'Tratado de Desarme',d:'Los cruceros, destructores y acorazados cuestan +30 % más.',fav:['diplomatico','mercader','cientifico'],opp:['agresivo','expansionista']},
 ciencia:{n:'Red Científica Común',d:'+15 % investigación para imperios en paz con la mayoría.',fav:['cientifico','diplomatico'],opp:['agresivo']},
 librecom:{n:'Libre Comercio Galáctico',d:'Los acuerdos comerciales dan +25 cr/turno y +10 % ingresos globales.',fav:['mercader','diplomatico'],opp:['agresivo']},
 ecologia:{n:'Protección Planetaria',d:'Terraformación −30 % más barata y +10 % crecimiento en toda la galaxia.',fav:['diplomatico','expansionista'],opp:['agresivo']},
 defensa:{n:'Pacto de Defensa Mutua',d:'+25 % fuerza a las defensas planetarias en toda la galaxia.',fav:['diplomatico','mercader','cientifico'],opp:['agresivo']},
 carrera:{n:'Movilización Galáctica',d:'−15 % coste de naves de guerra y +10 % ataque, pero −10 % ingresos.',fav:['agresivo','expansionista'],opp:['diplomatico','mercader']}};
function dipWeight(o){if(o<0||!G.f[o]||!G.f[o].alive)return 0;const s=score(o);return Math.max(1,Math.round((s.pl*1.2+s.pop+s.sci*1.1+s.fl*1.3+G.f[o].cr/120)*(hasRelic(o,'corona')?1.25:1)))}
function councilTally(v){const r={yes:0,no:0,abs:0};for(const f of G.f){if(!f.alive)continue;const ch=isVas(f.id)&&v.votes[0]!=null?v.votes[0]:v.votes[f.id];if(ch==='yes')r.yes+=dipWeight(f.id);else if(ch==='no')r.no+=dipWeight(f.id);else r.abs+=dipWeight(f.id)}return r}
function voteCouncil(ch){const v=G.council&&G.council.vote;if(!v)return false;v.votes[0]=ch;return true}
function stepCouncil(){if(!G.council)G.council={founded:false,laws:[],vote:null,next:20};
 const aliveRiv=rivals().filter(i=>G.f[i].alive),metRiv=aliveRiv.filter(i=>G.dip&&G.dip[i]&&G.dip[i].met);
 if(!G.council.founded){
  if(aliveRiv.length>=1&&(metRiv.length>=Math.min(2,aliveRiv.length)||(G.turn>=18&&metRiv.length>=1))){
   G.council.founded=true;G.council.next=G.turn+4;
   log('Se funda el Consejo Galáctico: pronto comenzarán las votaciones de leyes comunes.','g');
   moment('Se funda el Consejo Galáctico.','g')}
  return}
 const c=G.council;
 if(c.vote){
  if(--c.vote.left<=0){const v=c.vote,t=councilTally(v),pass=t.yes>t.no,L=LAWS[v.law];
   if(pass){if(v.repeal)c.laws=c.laws.filter(x=>x!==v.law);else if(!c.laws.includes(v.law))c.laws.push(v.law);
    const msg=v.repeal?`El Consejo Galáctico deroga «${L.n}» (${t.yes} vs ${t.no}).`:`El Consejo Galáctico aprueba «${L.n}» (${t.yes} vs ${t.no}).`;
    log(msg,v.votes[0]==='no'?'r':'g');moment(msg,v.votes[0]==='no'?'r':'g')}
   else log(`El Consejo Galáctico rechaza ${v.repeal?'derogar ':''}«${L.n}» (${t.yes} vs ${t.no}).`);
   c.vote=null;c.next=G.turn+14}
  return}
 if(G.turn>=c.next&&aliveRiv.length>=1){
  const ks=Object.keys(LAWS),inact=ks.filter(k=>!c.laws.includes(k));
  let law,repeal=false;
  if(c.laws.length>=2&&(!inact.length||Math.random()<.28)){law=c.laws[Math.random()*c.laws.length|0];repeal=true}
  else if(inact.length){law=inact[Math.random()*inact.length|0]}else return;
  const L=LAWS[law],votes={0:null};
  for(const i of aliveRiv){const pe=RC(i).pers;let ch=L.fav.includes(pe)?'yes':L.opp.includes(pe)?'no':(Math.random()<.5?'yes':'abs');
   if(repeal)ch=ch==='yes'?'no':ch==='no'?'yes':'abs';votes[i]=ch}
  c.vote={law,repeal,left:4,votes};
  pushNotif('dip','flag','Sesión del Consejo',`${repeal?'Derogar':'Aprobar'} «${L.n}» · ${c.vote.left} t`,{v:'dip',dtab:'con'});
  log(`Consejo Galáctico: se vota ${repeal?'derogar ':''}«${L.n}» (${c.vote.left} turnos para votar).`,'g')}}
/* ---------- guerra: motivos, marcador, desgaste y tratados de paz ---------- */
// op: opinión que pierdes con los demás; coh: cohesión que cuesta; wx: desgaste inicial; m: ritmo del desgaste
const CB={rec:{n:'Reclamación territorial',d:'Exiges los sistemas que reclamas. Pedirlos en la paz es más fácil.',op:-4,coh:0,wx:0,m:1},
 ame:{n:'Amenaza en la frontera',d:'Reclaman un sistema tuyo y te adelantas.',op:-2,coh:0,wx:0,m:.85},
 lib:{n:'Liberación',d:'Tienen sometida a gente de tu especie.',op:0,coh:0,wx:0,m:.8},
 ide:{n:'Guerra ideológica',d:'Sus convicciones son contrarias a las tuyas.',op:-5,coh:0,wx:0,m:.9},
 sub:{n:'Subyugación',d:'Quieres convertirlos en tu estado vasallo. Es más fácil imponerlo en la paz.',op:-8,coh:40,wx:0,m:1.1},
 sin:{n:'Sin motivo',d:'Nadie lo entenderá: pierdes reputación y tu pueblo se cansa antes.',op:-14,tr:-5,coh:0,wx:10,m:1.3},
 def:{n:'Guerra defensiva',d:'Te han atacado: tu pueblo aguanta más.',op:0,coh:0,wx:0,m:.7}};
const CLAIM_MAX=4,OCC_T=30;
const claimCost=i=>20+10*(G.dip[i].clms||[]).length;
const ethClash=(a,b)=>{const x=G.f[a].gov?.ethics||{},y=G.f[b].gov?.ethics||{};return Object.keys(x).some(k=>x[k]&&y[ETHICS[k].opp])};
const oppressed=(o,by)=>{const k=spKey(o);return G.planets.some(p=>p.owner===by&&((p.occ&&p.occ.f===o)||((mixP(p)[k]||0)>.1&&(rightOf(by,k)==='ser'||p.subj))))};
function canCB(i,k){const d=G.dip[i];if(!d||!CB[k]||(G.f[0].coh||0)<CB[k].coh)return false;
 return k==='rec'?(d.clms||[]).length>0:k==='ame'?d.claim!=null:k==='lib'?oppressed(0,i):k==='ide'?ethClash(0,i):k==='sub'?ratio(i)<.7:k==='sin'}
const aiCB=i=>G.dip[i].claim!=null?'rec':oppressed(i,0)?'lib':ethClash(i,0)?'ide':'sin';
const startWar=(i,by,cb)=>{G.dip[i].war={by,cb,t:G.turn,k:0,l:0};G.f[by].wx=Math.min(100,(G.f[by].wx||0)+CB[cb].wx)};
const warOf=i=>{const d=G.dip[i];return d.war||(d.war={by:i,cb:'sin',t:d.since||G.turn,k:0,l:0})};
const warsOf=o=>G.f.filter(f=>f.alive&&f.id!==o&&hostile(o,f.id)&&(o===0||f.id===0||!getAid(o,f.id)?.vw)).map(f=>f.id);
const wxMult=(o,wars)=>{let m=0;for(const j of wars){if(o!==0&&j!==0){m=Math.max(m,1);continue}const w=warOf(o||j);m=Math.max(m,w.by===o?CB[w.cb].m:CB.def.m)}
 const g=G.f[o].gov,e=g?.ethics||{};return m*(1-.15*(e.mil||0)+.15*(e.pac||0))*(g?.authority==='jun'?.85:1)};
function addWx(o,n){const f=G.f[o];if(f)f.wx=Math.max(0,Math.min(100,(f.wx||0)+n))}
// planetas de b que ocupa a en la guerra actual
const occBy=(a,b)=>G.planets.filter(p=>p.owner===a&&p.occ&&p.occ.f===b);
const plVal=p=>10+p.pop*.15+(p.fac+p.mines+p.labs)*.1;
// marcador de la guerra con i, de -100 (te ganan) a 100 (ganas)
function warScore(i){const w=warOf(i),sum=l=>l.reduce((a,p)=>a+plVal(p),0),m=sum(occBy(0,i)),h=sum(occBy(i,0)),
 a=sum(G.planets.filter(p=>p.owner===i))-h+m,b=sum(G.planets.filter(p=>p.owner===0))-m+h;
 return Math.max(-100,Math.min(100,Math.round(110*m/Math.max(1,a)-110*h/Math.max(1,b)+25*(w.k-w.l)/(w.k+w.l+400))))}
// disposición de i a ceder en la paz: va perdiendo, está cansado, eres más fuerte...
function peaceWill(i){const d=G.dip[i];return Math.round(warScore(i)+(G.f[i].wx||0)*.5-(G.f[0].wx||0)*.25+Math.max(-35,Math.min(40,(1-ratio(i))*45))+Math.min(12,(G.turn-d.since)*.8)+(d.op>-30?8:0))}
const claimable=i=>{const d=G.dip[i],my=G.planets.filter(p=>p.owner===0);return G.planets.filter(p=>p.owner===i&&G.known?.[p.id]?.o===i&&!(d.clms||[]).includes(p.id)).map(p=>({p,x:Math.min(...my.map(q=>dst(p,q)))})).sort((a,b)=>a.x-b.x).map(x=>x.p)};
function claimEnemy(i,pid){const d=G.dip[i];if(!d||d.vas)return false;d.clms=d.clms||[];const c=claimCost(i),tg=pid!=null?P(pid):claimable(i)[0];
 if(!tg||tg.owner!==i||d.clms.includes(tg.id)||d.clms.length>=CLAIM_MAX||(G.f[0].coh||0)<c)return false;
 G.f[0].coh-=c;d.clms.push(tg.id);addMem(i,`Reclamaste su sistema ${tg.name}`,-12,-3);
 log(`Reclamas ${tg.name}, de ${emp(i)}: es motivo de guerra y podrás exigirlo en la paz.`,'g',tg.id);return true}
/* tratado t: base 'bla' (cada uno devuelve lo ocupado) o 'quo' (cada uno se lo queda), ask[] sistemas reclamados que exiges,
   rep 'win' (cobras) o 'pay' (pagas) y vas (vasallaje) */
const peaceRepCr=i=>Math.round(140+G.turn*2);
const askable=i=>(G.dip[i].clms||[]).map(P).filter(p=>p&&p.owner===i);
function peaceCost(i,t){const cb=warOf(i).by===0?warOf(i).cb:'def',mine=occBy(0,i),his=occBy(i,0),cl=G.dip[i].clms||[],all=G.planets.filter(p=>p.owner===i),tot=all.reduce((a,p)=>a+plVal(p),0)||1;
 let c=12;if(t.base==='bla'||t.vas)c+=his.length*10-(t.vas?0:mine.length*8);else for(const p of mine)c+=cl.includes(p.id)?1:cb==='sin'?6:3;
 if(t.base!=='bla'&&!t.vas)c-=his.length*4;
 if(!t.vas)for(const id of t.ask||[]){const p=P(id);if(p&&p.owner===i&&!(t.base==='bla'&&p.occ&&p.occ.f===0))c+=(18+60*plVal(p)/tot)*(cb==='rec'?.7:1)}
 if(t.vas)c+=(cb==='sub'?22:36)+10*vassals().length;if(t.rep==='win')c+=14;if(t.rep==='pay')c-=18;return Math.round(c)}
// solo se somete quien ha perdido la guerra (marcador) o no tiene nada que hacer contra tu flota
const PEACE_T=4,VAS_WS=30,vasBeat=i=>warScore(i)>=VAS_WS||ratio(i)<=.15;
function peaceWhy(i,t){const d=G.dip[i];if(d.state!=='war')return 'no hay guerra';if(G.turn-d.since<(t.vas?6:PEACE_T))return 'la guerra acaba de empezar';
 if(t.rep==='pay'&&G.f[0].cr<peaceRepCr(i))return 'te faltan créditos';if((t.ask||[]).length>=G.planets.filter(p=>p.owner===i).length&&!t.vas)return 'no entregarán todos sus sistemas';
 if(t.vas&&!vasBeat(i))return 'antes tienes que derrotarlos';
 return peaceWill(i)>=peaceCost(i,t)?null:'piden mejores condiciones'}
function givePlanet(p,to){if(to>0&&p.owner===0&&G.dip[to]?.rem?.mundo?.p===p.name)delete G.dip[to].rem.mundo;const was=mixP(p);Object.assign(p,{owner:to,def:0,spec:null,terra:false,exc:null,mega:typeof megaLoot==='function'?megaLoot(p,to):null,queue:[],lastShip:null,gb:null,occ:null,subj:null,riot:0,gov:false,emb:null,mix:p.pop>0?normMix(was,to):null});
 OWNV++;p.gar=garMax(p)*.5;const sa=staAt(p);if(sa&&sa.owner>=0)sa.owner=to}
function settleOcc(a,b,back){for(const p of G.planets)if(p.occ&&((p.owner===a&&p.occ.f===b)||(p.owner===b&&p.occ.f===a))){if(back&&G.f[p.occ.f].alive){const to=p.occ.f;givePlanet(p,to);if(to===0)log(`Recuperas ${p.name} por el tratado de paz.`,'g',p.id);else if(a===0)log(`Devuelves ${p.name} a ${emp(to)}.`,'',p.id)}else p.occ=null}}
function makePeace(i,t={base:'quo'}){const d=G.dip[i],kept=t.base==='quo'&&!t.vas?occBy(0,i).length:0;let extra='';
 d.state='paz';d.since=G.turn;d.truce=G.turn+15;d.op=Math.max(d.op,-20);d.war=null;
 settleOcc(0,i,t.base==='bla'||t.vas);if(kept)extra+=` Conservas ${kept} ${kept>1?'planetas ocupados':'planeta ocupado'}.`;
 if(!t.vas)for(const id of t.ask||[]){const p=P(id);if(!p||p.owner!==i)continue;givePlanet(p,0);addMem(i,`Cedieron ${p.name} en la paz`,-15,0);extra+=` Te ceden ${p.name}.`;moment(`Obtienes ${p.name} en el tratado de paz con ${empA(i)}.`,'g')}
 if(t.rep==='win'){const cr=Math.min(peaceRepCr(i),Math.floor(G.f[i].cr+80));G.f[i].cr=Math.max(0,G.f[i].cr-cr);G.f[0].cr+=cr;G.f[0].cry=(G.f[0].cry||0)+12;addMem(i,`Paz con reparaciones (${cr} cr)`,-5,2);extra+=` Cobras ${cr} cr y 12 cristal en reparaciones.`}
 if(t.rep==='pay'){const cr=Math.min(G.f[0].cr,peaceRepCr(i));G.f[0].cr-=cr;G.f[i].cr+=cr;addMem(i,`Pagaste reparaciones de paz (${cr} cr)`,10,5);extra+=` Pagas ${cr} cr de indemnización.`}
 if(t.vas){makeVassal(i,'peace');extra+=' Se convierte en tu estado vasallo.'}
 else if(!(t.ask||[]).length&&t.rep!=='win')addMem(i,'Tratado de paz firmado',5,4);
 d.clms=(d.clms||[]).filter(id=>P(id).owner===i);
 expelBorder(0,i);G.stats.peace=(G.stats.peace||0)+1;log(`Paz firmada con ${emp(i)}.${extra}`,'g');moment(`Firmas la paz con ${empA(i)}.`,'g');FH.peace(0,i)}
// liga de los imperios libres contra el jugador (la forma federaciones.js)
const ligaFd=()=>(G.feds||[]).find(fd=>fd.liga),ligaM=()=>{const fd=ligaFd();return fd?fd.m.filter(i=>i):[]},ligaName=()=>{const fd=ligaFd();return fd?tr(FEDT[fd.t].n+' de {0}').replace('{0}',fd.s):tr('Liga de los libres')};
const rendOk=i=>G.f[i].alive&&G.dip[i].state==='war'&&!isVas(i);
function offerPeace(i,t){const d=G.dip[i];if(d.ask>G.turn)return false;if(peaceWhy(i,t)){d.ask=G.turn+3;log(`${EmpA(i)} ${vb(i,'rechaza','rechazan')} tus condiciones de paz.`,'r');return false}makePeace(i,t);return true}
/* rendición: un imperio que ha perdido casi todo a manos de otro mucho más fuerte deja de luchar.
   f.pk es lo máximo que llegó a valer y f.pn sus planetas entonces, f.hit quién le quitó el último planeta y cuándo, y f.rendT el turno desde el que puede volver a ofrecérselo al jugador */
const REND_F=.45,REND_P=2.5,empVal=o=>G.planets.reduce((a,p)=>a+(p.owner===o?plVal(p):0),0);
function annexEmp(i,w){const ps=G.planets.filter(p=>p.owner===i);for(const p of ps){givePlanet(p,w);p.tm=(p.tm||[]).concat({s:-12,t:G.turn+15})}
 G.ships=G.ships.filter(s=>s.owner!==i||s.fed||isSta(s));for(const s of G.ships)if(s.owner===i&&isSta(s))s.owner=w;G.f[i].alive=false;G.f[i].war=null;OWNV++}
function rendTo(i){const f=G.f[i],v=empVal(i),pk=f.pk||0,n=G.planets.filter(p=>p.owner===i).length;if(!v||pk<110||(v>=pk*REND_F&&n>f.pn*REND_F))return -1;
 const h=f.hit;return h&&G.turn-h.t<=25&&G.f[h.o]?.alive&&hostile(h.o,i)&&power(h.o)>=REND_P*power(i)?h.o:-1}
function stepRend(){for(const f of G.f){if(!f.alive)continue;f.pk=Math.max(f.pk||0,empVal(f.id));f.pn=Math.max(f.pn||0,G.planets.filter(p=>p.owner===f.id).length);if(!isBot(f.id)||isVas(f.id))continue;
 const w=rendTo(f.id);if(w<0)continue;
 if(!isBot(w)){if((f.rendT||0)<=G.turn&&!G.events.some(e=>e.k==='rend'&&e.o===f.id)){f.rendT=G.turn+12;G.events.push({k:'rend',o:f.id})}continue}
 const kn=f.id===0||w===0||G.dip[f.id]?.met||G.dip[w]?.met;annexEmp(f.id,w);if(kn){log(`${EmpA(f.id)} se ${vb(f.id,'rinde','rinden')} ante ${empA(w)}, que se ${vb(w,'queda','quedan')} con todos sus mundos.`,'r');moment(`${EmpA(f.id)} se ${vb(f.id,'rinde','rinden')} ante ${empA(w)}.`,'r')}}}
// desgaste de cada imperio: sube en guerra y baja en paz; al llegar a 100 hay que buscar la paz
function stepWar(){stepRend();for(const p of G.planets)if(p.occ&&(p.owner<0||!G.f[p.occ.f]?.alive||!hostile(p.owner,p.occ.f)||G.turn-p.occ.t>=OCC_T))p.occ=null;
 for(const f of G.f){if(!f.alive)continue;const w=warsOf(f.id);if(!w.length){addWx(f.id,-2);continue}
  addWx(f.id,(.5+.15*(w.length-1))*wxMult(f.id,w));
  if(f.id===0&&f.wx>=100&&!G.events.some(e=>e.k==='agot')){const i=w.filter(j=>!isVas(j)&&G.dip[j]?.met).sort((a,b)=>warScore(a)-warScore(b))[0];if(i!=null)G.events.push({k:'agot',o:i})}}}
function declare(i){const d=G.dip[i],cb=aiCB(i);d.state='war';d.trade=false;d.open=false;d.def=false;d.guar=false;d.ally=false;d.since=G.turn;startWar(i,i,cb);G.events.push({k:'war',o:i,cb});log(`${EmpA(i)} te ${vb(i,'ha','han')} declarado la guerra.`,'r');moment(`${EmpA(i)} te ${vb(i,'declara','declaran')} la guerra.`,'r');
 // aliados y pactos defensivos acuden en tu defensa
 for(const j of rivals()){if(j===i||!G.f[j].alive)continue;const dj=G.dip[j],ad=getAid(j,i);
  if(dj&&(dj.ally||dj.def)&&dj.state==='paz'&&ad&&ad.state!=='war'){ad.state='war';ad.since=G.turn;ad.op=-50;addMem(j,`Acudió a tu defensa contra ${RC(i).n}`,10,10);log(`${EmpA(j)} ${vb(j,'cumple','cumplen')} su pacto y ${vb(j,'declara','declaran')} la guerra a ${emp(i)} para defenderte.`,'g')}}}
function playerDeclareWar(i,cb='sin',voted){const d=G.dip[i];if(sameFed(0,i))return false;{const fd=fedOf(0);if(fd&&fd.laws.guerra!=='lib'&&!voted)return FH.ask(i,cb)}if(!canCB(i,cb))cb='sin';const C=CB[cb];
 if(d.truce>G.turn){globalTrust(-15,`Rompiste la tregua con ${RC(i).n}`);d.op=Math.max(-100,d.op-20)}
 if(d.ally||d.def)globalTrust(-12,`Traicionaste tu pacto con ${RC(i).n}`);
 d.state='war';d.trade=false;d.open=false;d.def=false;d.guar=false;d.ally=false;d.since=G.turn;
 addMem(i,'Les declaraste la guerra',-30,-15);startWar(i,0,cb);G.f[0].coh-=C.coh;if(C.tr)globalTrust(C.tr,`Atacaste sin motivo a ${RC(i).n}`);
 for(let j=1;j<G.f.length;j++)if(j!==i&&G.dip[j]&&G.dip[j].met)G.dip[j].op=Math.max(-100,G.dip[j].op+C.op);
 log(`Declaras la guerra a ${emp(i)}. Motivo: ${C.n}.`,'r');moment(`Declaras la guerra a ${empA(i)}.`,'r');
 // coalición defensiva: aliados de la IA atacada pueden intervenir
 for(const j of rivals()){if(j===i||!G.f[j].alive)continue;const ad=getAid(i,j),dj=G.dip[j];
  if(ad&&ad.state==='ali'&&dj&&dj.met&&dj.state==='paz'&&!dj.ally&&!dj.def){declare(j);log(`${EmpA(j)} ${vb(j,'entra','entran')} en guerra para defender a su aliado ${emp(i)}.`,'r')}}
 FH.war(0,i,cb);return true}
const tradeOk=i=>!G.dip[i].emb&&(G.dip[i].op+(G.dip[i].trust||0)*.4)>=15;
const openOk=i=>{const d=G.dip[i];return d&&d.met&&d.state==='paz'&&!d.open&&!d.emb&&(d.op+(d.trust||0)*.4)>=18};
const defOk=i=>{const d=G.dip[i];return d&&d.met&&d.state==='paz'&&!d.ally&&!d.def&&!d.emb&&(d.op+(d.trust||0)*.5)>=32};
const tribOk=i=>ratio(i)<=.66;
const allyOk=i=>{const d=G.dip[i];return d&&d.met&&d.state==='paz'&&!d.ally&&!d.emb&&(d.op+(d.trust||0)*.5)>=60};
function toggleOpen(i){const d=G.dip[i];if(!d||d.state!=='paz')return false;
 if(d.open){d.open=false;addMem(i,'Cerraste tus fronteras',-8,-4);expelBorder(0,i);log(`Cierras fronteras con ${emp(i)}.`);return true}
 if(!openOk(i)){d.ask=G.turn+3;log(`${EmpA(i)} ${vb(i,'rechaza','rechazan')} abrir fronteras.`,'r');return false}
 d.open=true;addMem(i,'Fronteras abiertas acordadas',5,4);log(`Acuerdo de fronteras abiertas con ${emp(i)}.`,'g');return true}
function toggleDef(i){const d=G.dip[i];if(!d||d.state!=='paz')return false;
 if(d.def){d.def=false;addMem(i,'Rompiste el pacto defensivo',-18,-12);expelBorder(0,i);log(`Rompes el pacto defensivo con ${emp(i)}.`,'r');return true}
 if(!defOk(i)){d.ask=G.turn+3;log(`${EmpA(i)} ${vb(i,'rechaza','rechazan')} el pacto defensivo.`,'r');return false}
 d.def=true;d.open=true;addMem(i,'Pacto defensivo firmado',10,8);log(`Pacto defensivo firmado con ${emp(i)}: os defenderéis mutuamente y compartís paso por fronteras.`,'g');moment(`Firmas un pacto defensivo con ${empA(i)}.`,'g');return true}
function toggleGuar(i){const d=G.dip[i];if(!d||d.state!=='paz')return false;
 if(d.guar){d.guar=false;addMem(i,'Retiraste la garantía de independencia',-12,-8);log(`Retiras la garantía de independencia a ${emp(i)}.`,'r');return true}
 if(ratio(i)>=1.15){log(`${emp(i)} es demasiado fuerte para necesitar tu garantía.`,'r');return false}
 d.guar=true;addMem(i,'Garantizaste su independencia',12,6);log(`Garantizas la independencia de ${emp(i)} (+12 opinión).`,'g');return true}
function toggleEmb(i){const d=G.dip[i];if(!d||d.state!=='paz')return false;
 if(d.emb){d.emb=false;addMem(i,'Embargo comercial levantado',10,4);log(`Levantas el embargo comercial contra ${emp(i)}.`,'g');return true}
 d.emb=true;d.trade=false;d.open=false;d.def=false;d.ally=false;expelBorder(0,i);
 addMem(i,'Impuesto embargo comercial',-20,-8);
 for(const j of rivals())if(j!==i&&G.f[j].alive&&G.dip[j]&&G.dip[j].met&&getAid(i,j)&&getAid(i,j).state==='war')addMem(j,`Sancionaste a su enemigo ${RC(i).n}`,8,3);
 log(`Impones un embargo comercial a ${emp(i)} (−15 cr/t a su economía).`,'r');return true}
function makeAlly(i){if(!allyOk(i))return false;const d=G.dip[i];d.ally=true;d.trade=true;d.open=true;d.def=false;addMem(i,'Alianza militar firmada',10,12);log(`Alianza militar firmada con ${emp(i)}: compartís sensores, fronteras (+15 cr/t) y defensa mutua.`,'g');moment(`Formas una alianza militar con ${empA(i)}.`,'g');return true}
function callAlly(i,foe){const d=G.dip[i],ad=getAid(i,foe);if(!d||!d.ally||!ad||ad.state==='war'||(G.f[0].coh||0)<30)return false;
 G.f[0].coh-=30;ad.state='war';ad.since=G.turn;ad.op=-50;
 log(`${EmpA(i)} ${vb(i,'responde','responden')} a tu llamada y ${vb(i,'declara','declaran')} la guerra a ${emp(foe)}.`,'g');
 moment(`${EmpA(i)} ${vb(i,'entra','entran')} en guerra contra ${empA(foe)} a tu lado.`,'g');return true}
/* ---------- espionaje e inteligencia ---------- */
function tradeOreBuy(i){const d=G.dip[i],hp=homeP();if(!d||d.state!=='paz'||d.emb||d.op<10||(d.trdCd||0)>G.turn||!hp||G.f[0].cr<360)return false;
 G.f[0].cr-=360;G.f[i].cr+=360;hp.ore+=150;d.trdCd=G.turn+4;addMem(i,'Compra bilateral de mineral',4,2);log(`Compras 150 de mineral a ${emp(i)} por 360 cr (entregado en ${hp.name}).`,'g',hp.id);return true}
function tradeOreSell(i){const d=G.dip[i],hp=G.planets.filter(p=>p.owner===0&&p.ore>=150).sort((a,b)=>b.ore-a.ore)[0];if(!d||d.state!=='paz'||d.emb||d.op<10||(d.trdCd||0)>G.turn||!hp||G.f[i].cr<300)return false;
 hp.ore-=150;G.f[0].cr+=300;G.f[i].cr-=300;d.trdCd=G.turn+4;addMem(i,'Venta bilateral de mineral',4,2);log(`Vendes 150 de mineral de ${hp.name} a ${emp(i)} por 300 cr.`,'g',hp.id);return true}
const canBuySci=i=>{const d=G.dip[i];return !!(d&&d.state==='paz'&&!d.emb&&d.op>=25&&(d.sciCd||0)<=G.turn&&G.f[0].cr>=260&&(G.f[0].coh||0)>=20&&Object.keys(TECH).some(k=>TL(i,k)>TL(0,k)))};
function tradeSciBuy(i){if(!canBuySci(i))return false;const d=G.dip[i];G.f[0].cr-=260;G.f[0].coh-=20;G.f[i].cr+=260;G.f[0].rp+=160;d.sciCd=G.turn+8;addMem(i,'Intercambio científico',6,3);log(`Acuerdo científico con ${emp(i)}: +160 de investigación.`,'g');return true}
const SPY_OPS={
 red:{n:'Red de espías',cr:120,coh:25,d:'Revela todos sus planetas y flotas durante 12 turnos.'},
 robo:{n:'Robar ciencia',cr:160,coh:35,d:'Obtiene 120–240 de investigación (más si va por delante). 25 % riesgo de ser descubierto.'},
 sabo:{n:'Sabotear defensas',cr:180,coh:40,d:'Destruye el 40 % de las defensas de su planeta más fortificado. 35 % riesgo.'},
 disc:{n:'Sembrar discordia',cr:150,coh:35,d:'Resta 35 de opinión entre este rival y otro imperio (puede romper alianzas o provocar guerras).'}};
function canSpy(i,k){const op=SPY_OPS[k],d=G.dip[i];return !!(op&&d&&d.met&&G.f[i].alive&&G.f[0].cr>=op.cr&&(G.f[0].coh||0)>=op.coh&&(d.spyCd||0)<=G.turn)}
function runSpyOp(i,k){if(!canSpy(i,k))return null;const op=SPY_OPS[k],d=G.dip[i];
 G.f[0].cr-=op.cr;G.f[0].coh-=op.coh;d.spyCd=G.turn+5;
 if(k==='red'){d.spy=Math.max(d.spy||0,G.turn+12);updVis();const msg=`Red de espías activa sobre ${emp(i)} durante 12 turnos.`;log(msg,'g');return msg}
 if(k==='robo'){const diff=Math.max(0,techSum(i)-techSum(0)),gain=120+Math.min(120,diff*25);G.f[0].rp+=gain;
  const caught=Math.random()<.25;if(caught)addMem(i,'Pillaron a tus espías',-20);
  const msg=`Espías roban +${gain} de investigación a ${emp(i)}${caught?' (descubiertos: −20 opinión)':''}.`;log(msg,caught?'r':'g');return msg}
 if(k==='sabo'){const ps=G.planets.filter(p=>p.owner===i);
  const tg=ps.sort((a,b)=>b.def-a.def)[0];
  if(!tg){const msg=`Sin objetivos que sabotear en ${emp(i)}.`;log(msg);return msg}
  const lost=Math.max(1,Math.ceil(tg.def*.4));tg.def=Math.max(0,tg.def-lost);
  const caught=Math.random()<.35;if(caught)addMem(i,'Pillaron a tus espías',-25);
  const msg=`Sabotaje en ${tg.name}: −${lost} defensas${caught?' (descubiertos: −25 opinión)':''}.`;log(msg,caught?'r':'g',tg.id);return msg}
 if(k==='disc'){const others=rivals().filter(j=>j!==i&&G.f[j].alive);
  if(!others.length){const msg='No hay otros imperios rivales entre los que sembrar discordia.';log(msg);return msg}
  const j=others.sort((a,b)=>((getAid(i,b)?.op)||0)-((getAid(i,a)?.op)||0))[0],ad=getAid(i,j);
  if(ad){ad.op=Math.max(-100,ad.op-35);if(ad.state==='ali'&&ad.op<20){ad.state='paz';ad.since=G.turn}}
  const msg=`Agentes siembran discordia entre ${emp(i)} y ${emp(j)} (−35 opinión).`;log(msg,'g');return msg}
 return null}
/* ---------- mercado galáctico y mercenarios ---------- */
function stepMarket(){const m=mktEnsure();
 m.oreP=+(m.oreP+(ORE_P-m.oreP)*.08).toFixed(3);
 m.cryP=+(m.cryP+(CRY_P-m.cryP)*.08).toFixed(3);
 m.gasP=+(m.gasP+(GAS_P-m.gasP)*.08).toFixed(3);
 m.moP=+(m.moP+(MO_P-m.moP)*.08).toFixed(3);
 if(!m.h)m.h={o:[],c:[],g:[],m:[]};m.h.o.push(m.oreP);m.h.c.push(m.cryP);(m.h.g=m.h.g||[]).push(m.gasP);(m.h.m=m.h.m||[]).push(m.moP);if(m.h.o.length>40){m.h.o.shift();m.h.c.shift();if(m.h.g.length>40)m.h.g.shift();if(m.h.m.length>40)m.h.m.shift()}
 if(m.offer){if(--m.offer.left<=0){m.offer=null;m.next=G.turn+18}return}
 if(G.turn<m.next)return;
 const pool=['merc','cry','adm'];
 if(['orbe','forja','corazon','baliza','corona'].some(k=>!(G.f[0].relics||[]).includes(k)))pool.push('rel');
 const k=pool[Math.random()*pool.length|0];
 const defs={
  merc:{k:'merc',n:'Flota mercenaria',cr:480,left:6,d:'Contrata 2 cruceros veteranos y 1 destructor en tu mundo natal al instante.'},
  cry:{k:'cry',n:'Subasta de cristal exótico',cr:480,left:6,d:'Compra 80 unidades de cristal a precio reducido (6 cr/u en lugar de 10).'},
  rel:{k:'rel',n:'Reliquia en subasta',cr:650,left:6,d:'Adquiere una Reliquia ancestral que aún no posees.'},
  adm:{k:'adm',n:'Comandante mercenario',cr:420,left:6,d:'Contrata un Destructor de élite capitaneado por un almirante veterano.'}};
 m.offer=Object.assign({},defs[k]);
 const h0=homeP();if(h0&&typeof addFx==='function')addFx('pulse',h0.x,h0.y,'#f4c14e');
 pushNotif('mkt','mkt','Subasta: '+m.offer.n,`${m.offer.cr} cr · ${m.offer.left} t`,{v:'mkt'});
 log(`Mercado galáctico: nueva oferta disponible — ${m.offer.n} (${m.offer.cr} cr · ${m.offer.left} t).`,'g')}
function buyMarket(){const o=G.market&&G.market.offer;if(!o||G.f[0].cr<o.cr)return false;
 const h=homeP();if(!h)return false;
 G.f[0].cr-=o.cr;G.market.offer=null;G.market.next=G.turn+20;
 if(o.k==='merc'){addLegendShip('cru',h,'Corsario Mercenario I',null,null,4);addLegendShip('cru',h,'Corsario Mercenario II',null,null,4);addLegendShip('des',h,'Destructor Mercenario',null,null,4);log(`Flota mercenaria desplegada en ${h.name} (2 cruceros y 1 destructor).`,'g',h.id)}
 else if(o.k==='cry'){G.f[0].cry=(G.f[0].cry||0)+80;log('Subasta ganada: +80 de cristal añadidos a tu reserva.','g')}
 else if(o.k==='rel'){const rk=grantRelic(0);if(rk){log(`Subasta ganada: obtienes la Reliquia «${RELICS[rk].n}».`,'g');moment(`Adquieres la reliquia ${RELICS[rk].n} en el mercado galáctico.`,'g')}else{G.f[0].rp+=250;log('Ya tenías todas las reliquias: obtienes +250 ciencia.','g')}}
 else if(o.k==='adm'){const ns=['Vex Korr','Sable Norn','Jarek Voss','Lyra Thane'];const nm=ns[Math.random()*ns.length|0];addLegendShip('des',h,'Buque de '+nm,nm,Math.random()<.5?'ofe':'ten',8);log(`${nm} se incorpora con su Destructor de élite en ${h.name}.`,'g',h.id)}
 return true}

/* ---------- events with decisions ---------- */
const randTech=pre=>{const ks=Object.keys(TECH).filter(k=>TL(0,k)<MAXL);if(!ks.length){G.f[0].rp+=100;return pre+' +100 de investigación.'}const k=ks[Math.random()*ks.length|0];grantScienceLevel(0,k);return `${pre} ${TECH[k].n} sube al nivel ${TL(0,k)}.`};
const hurt=(s,f)=>{if(s)s.hp=Math.max(1,s.hp-s.mhp*f)};
function electTxt(w){if(!w)return 'Las elecciones se anulan.';const t=`${w.n} (${ETHICS[w.k].n}) gana las elecciones con el ${w.p} % de los votos.`;if(G.f[0].gov.ruler)moment(w.re?`${w.n} renueva su mandato.`:`${w.n} gana las elecciones.`,'g');return w.re?t+' Renueva su mandato.':t}
const homeP=()=>G.planets.filter(p=>p.owner===0).sort((a,b)=>b.pop-a.pop)[0];
const metAI=()=>rivals().filter(i=>G.dip[i].met&&G.f[i].alive);
const armed=c=>c.s&&T[c.s.type].atk>0;
const anomRp=n=>{const v=Math.round(n*(hasDoc(0,'dis3')?1.35:1));G.f[0].rp+=v;return v};
const addFeat=(p,k)=>{if(p&&PFEATS[k]&&!(p.feats||[]).includes(k)){if(!p.feats)p.feats=[];p.feats.push(k)}};
const LEG_FEATS=new Set(['viltrum','nightcity','paradis','arrakis','vegeta','cadia','pandora','ciudadela']);
// partidas anteriores a la 0.9.15: los nombres guardados en naves, almirantes y planetas pasan a los propios
const LEG_REN={'Escuadra Caelita':'Escuadra Viltrumita','Corvan Drae':'Omni-Man','Caelis':'Viltrum','Escuadrón Kade Ruptor':'Escuadrón Adam Smasher','Kade Ruptor':'Adam Smasher','Escuadrón Nyx Calder':'Escuadrón Weak Kingsley','Nyx Calder':'Weak Kingsley','Puerto Neón':'Night City','Flota de Colosos':'Flota de Titanes','Ilan Rhode':'Eren Jaeger','Vanguardia de Ostren':'Cuerpo de Exploración','Sera Kolt':'Capitán Levi','Ostren':'Paradis','Cápsula Kharun':'Cápsula Saiyajin','Rhazek':'Vegeta','Luna Prisma':'Estrella Kyber','Oberon Krast':'Gran Moff Tarkin','Bram Ivar':'Jefe Maestro','Guardia de Korvath I':'Guardia de Cadia I','Guardia de Korvath II':'Guardia de Cadia II','Odran Vesk':'Castellan Creed','Korvath':'Cadia','Sahrim':'Arrakis','Lumbria':'Pandora','El Ágora':'La Ciudadela','Gravón':'Vegeta','Escuadrón Cromo':'Escuadrón Ciberpunk'};
function legRename(){const ks=Object.keys(LEG_REN).sort((a,b)=>b.length-a.length),re=new RegExp(ks.join('|'),'g'),q=t=>typeof t==='string'?t.replace(re,k=>LEG_REN[k]):t;
 for(const s of G.ships){if(Object.hasOwn(LEG_REN,s.name))s.name=LEG_REN[s.name];if(s.adm&&Object.hasOwn(LEG_REN,s.adm.n))s.adm.n=LEG_REN[s.adm.n]}
 for(const p of G.planets)if(Object.hasOwn(LEG_REN,p.name))p.name=LEG_REN[p.name];for(const l of [...(G.log||[]),...(G.moments||[])])l.m=q(l.m)}
const renameLeg=(p,n)=>{if(p&&n&&!G.planets.some(q=>q!==p&&q.name===n))p.name=n;if(p&&typeof addFx==='function')addFx('pulse',p.x,p.y,'#f4c14e')};
function addLegendShip(type,p,name,admN,admT,xp=3){const tg=p||homeP();if(!tg)return null;const s=addShip(0,type,tg);if(name)s.name=name;if(admN)s.adm={n:admN,t:admT||'ofe',v:xp};s.xp=xp;return s}
const EV={
 ruinas:{t:'Ruinas precursoras',d:c=>`Bajo el polvo de ${c.p.name} yacen las ruinas de una civilización extinta. En su centro, una cámara sellada emite un zumbido grave.`,o:[
  {l:'Estudiarlas con calma',h:'+50 de investigación',f:()=>{const v=anomRp(50);return `Tus arqueólogos catalogan cientos de inscripciones. +${v} de investigación.`}},
  {l:'Forzar la cámara sellada',h:'Arriesgado: puede darte una tecnología rara o dañar tu nave',f:c=>{if(Math.random()<.55){const rt=grantRareTech(0);if(rt){moment(`Tecnología rara en ${c.p.name}: ${RTECH[rt].n}.`,'g');return `Dentro hay un archivo intacto. ¡Descubres la tecnología rara «${RTECH[rt].n}» (${RTECH[rt].d})!`}return randTech('Dentro hay un archivo intacto.')}hurt(c.s,.6);G.f[0].rp+=10;return 'Un sistema de defensa se activa y daña tu nave. Solo recuperas fragmentos: +10 de investigación.'}}]},
 pecio:{t:'Pecio a la deriva',d:c=>`Un viejo buque de guerra sin tripulación orbita ${c.p.name}. El casco parece casi entero.`,o:[
  {l:'Desguazarlo',h:'+130 créditos',f:()=>{G.f[0].cr+=130;return 'Vendes las piezas por 130 créditos.'}},
  {l:'Intentar repararlo',h:'70 %: consigues una fragata gratis',f:c=>{if(Math.random()<.7){const s=addShip(0,'fra',c.p);s.name='Fragata rescatada '+s.id;return 'Tus ingenieros reactivan el reactor. ¡Una fragata se une a tu flota!'}hurt(c.s,.5);return 'El reactor estalla durante la reparación y daña tu nave.'}}]},
 veta:{t:'Veta colosal',d:c=>`El núcleo de ${c.p.name} es extraordinariamente rico en metales pesados.`,o:[
  {l:'Registrarla para una futura colonia',h:'+1.500 de mineral en la veta',f:c=>{c.p.dOre+=1500;c.p.ore+=100;return `La veta de ${c.p.name} crece en 1.500 de mineral. Colonízalo para explotarla.`}},
  {l:'Vender los derechos de extracción',h:'+200 créditos',f:()=>{G.f[0].cr+=200;return 'Un consorcio minero paga 200 créditos por los derechos.'}}]},
 deuterio:{t:'Océano de deuterio',d:c=>`Bajo la corteza de ${c.p.name} se extiende un mar de deuterio, muy codiciado por la industria.`,o:[
  {l:'Cartografiar el yacimiento',h:'+600 de mineral en la veta',f:c=>{c.p.dOre+=600;return 'El yacimiento queda registrado para el futuro.'}},
  {l:'Vender los derechos de extracción',h:'+150 créditos',f:()=>{G.f[0].cr+=150;return 'Una compañía minera paga 150 créditos por los derechos.'}}]},
 biosfera:{t:'Biosfera singular',d:c=>`La vida microbiana de ${c.p.name} sintetiza proteínas que nadie había visto.`,o:[
  {l:'Tomar muestras',h:'+45 de investigación',f:()=>{G.f[0].rp+=45;return 'Las muestras llegan intactas al laboratorio. +45 de investigación.'}},
  {l:'Llevar los microbios a tu mundo natal',h:'60 %: gran avance biológico · 40 %: una plaga',f:()=>{const h=homeP();if(Math.random()<.6){if(TL(0,'bio')<MAXL){grantScienceLevel(0,'bio');return `Los microbios mejoran tus cultivos. Biología sube al nivel ${TL(0,'bio')}.`}G.f[0].rp+=100;return '+100 de investigación.'}if(h)h.pop*=.85;return `Una plaga se extiende por ${h?h.name:'tu mundo'}: pierdes el 15 % de la población.`}}]},
 baliza:{t:'Baliza silenciosa',d:c=>`Una baliza antigua en ${c.p.name} emite un mapa estelar y, de fondo, una señal que se repite.`,o:[
  {l:'Descifrar el mapa',h:'Revela los planetas cercanos',f:c=>{let n=0;for(const q of G.planets)if(dst(q,c.p)<320&&!G.known[q.id]){seen(q);n++}return `${n} planeta(s) cartografiado(s).`}},
  {l:'Responder a la señal',h:'50 %: revela toda la galaxia',f:()=>{if(Math.random()<.5){for(const q of G.planets)if(!G.known[q.id])seen(q);return 'La red de balizas te devuelve un mapa completo de la galaxia.'}return 'La baliza se apaga. Nadie responde.'}}]},
 cristales:{t:'Cristales resonantes',d:c=>`Los cristales de ${c.p.name} vibran en una frecuencia que tus físicos no esperaban.`,o:[
  {l:'Estudiarlos',h:'+1 nivel en una rama al azar',f:()=>randTech('Los cristales revelan una nueva física.')},
  {l:'Venderlos a coleccionistas',h:'+220 créditos',f:()=>{G.f[0].cr+=220;return 'Los coleccionistas pagan 220 créditos.'}}]},
 criatura:{t:'Criatura del vacío',d:c=>`Una criatura colosal duerme en la órbita de ${c.p.name}. Su piel brilla con minerales incrustados.`,o:[
  {l:'Observarla',h:'+60 de investigación',f:()=>{G.f[0].rp+=60;return 'Registras su ciclo de sueño. +60 de investigación.'}},
  {l:'Atacarla',h:'Requiere nave armada · 50 %: botín de 180 créditos · 50 %: pierdes la nave',ok:armed,f:c=>{if(Math.random()<.5){G.f[0].cr+=180;return 'La criatura huye herida y deja atrás minerales por valor de 180 créditos.'}if(c.s)c.s.hp=0;G.ships=G.ships.filter(s=>s.hp>0);return 'La criatura despierta y destruye tu nave.'}},
  {l:'Alejarse en silencio',h:'Sin riesgos',f:()=>'Tu nave se aleja sin despertarla.'}]},
 colonia:{t:'Colonia perdida',d:c=>`Descendientes de una antigua nave colonia sobreviven en ${c.p.name}. Piden protección.`,o:[
  {l:'Incorporarlos a tu imperio',h:`El planeta pasa a ser tuyo con 25k habitantes`,f:c=>{if(c.p.owner>=0||isGas(c.p))return 'Otro imperio se te ha adelantado.';Object.assign(c.p,{owner:0,pop:25,tax:10,spec:null,terra:false});return `${c.p.name} se une a tu imperio.`}},
  {l:'Llevarlos a tu mundo natal',h:'+25k de población',f:()=>{const h=homeP();if(h)h.pop+=25;return 'Los colonos se instalan en tu mundo natal.'}}]},
 jardin:{t:'Mundo jardín',d:c=>`El clima de ${c.p.name} responde a sus visitantes: unas máquinas antiguas regulan la atmósfera.`,o:[
  {l:'Ajustarlo a tu especie',h:'El planeta pasa a tener tu temperatura ideal',f:c=>{c.p.temp=RC(0).temp;syncType(c.p);return `${c.p.name} pasa a ${c.p.temp}° (${PTYPES[c.p.ptype].n.toLowerCase()}): habitabilidad perfecta para tu especie.`}},
  {l:'Estudiar las máquinas',h:'+70 de investigación',f:()=>{G.f[0].rp+=70;return '+70 de investigación.'}}]},
 socorro:{t:'Señal de socorro',d:c=>`Una nave civil averiada pide ayuda cerca de ${c.p.name}.`,o:[
  {l:'Ayudarla',h:'Cuesta 50 créditos',ok:()=>G.f[0].cr>=50,f:()=>{G.f[0].cr-=50;const m=metAI();if(m.length){const i=m[Math.random()*m.length|0];G.dip[i].op+=15;return `Era una nave de ${emp(i)}. Te lo agradecen: su opinión de ti mejora.`}G.f[0].rp+=80;return 'Los supervivientes comparten sus datos de navegación. +80 de investigación.'}},
  {l:'Ignorarla',h:'Sin coste',f:()=>'La señal se apaga poco después.'}]},
 /* empire events */
 huelga:{t:'Huelga minera',d:c=>`Los mineros de ${c.p.name} se niegan a trabajar por los bajos salarios.`,o:[
  {l:'Subir los salarios',h:'Cuesta 60 créditos',ok:()=>G.f[0].cr>=60,f:()=>{G.f[0].cr-=60;return 'La producción vuelve a la normalidad.'}},
  {l:'Reprimir la huelga',h:'Pierdes 3 minas y algo de población',f:c=>{c.p.mines=Math.max(0,c.p.mines-3);c.p.pop*=.95;return 'La huelga termina, pero con daños.'}}]},
 academia:{t:'Avance académico',d:c=>`Un equipo de ${c.p.name} está cerca de un descubrimiento, pero necesita fondos.`,o:[
  {l:'Financiarlo',h:'80 créditos → +130 de investigación',ok:()=>G.f[0].cr>=80,f:()=>{G.f[0].cr-=80;G.f[0].rp+=130;return 'El descubrimiento se confirma. +130 de investigación.'}},
  {l:'Archivar el proyecto',h:'Sin coste',f:()=>'El equipo vuelve a sus tareas.'}]},
 refugiados:{t:'Refugiados',d:c=>c.e?.sp!=null?`Una flota de refugiados de un mundo arrasado pide asilo en ${c.p.name}. Son ${SPR(c.e.sp).n}.`:`Una flota de refugiados de un mundo arrasado pide asilo en ${c.p.name}.`,o:[
  {l:'Acogerlos',h:'+30k de población · cuesta 20 créditos',ok:()=>G.f[0].cr>=20,f:c=>{G.f[0].cr-=20;addPop(c.p,{[c.e?.sp??spKey(0)]:1},30);return `30.000 refugiados se instalan en ${c.p.name}.`}},
  {l:'Rechazarlos',h:'Sin coste',f:()=>'La flota sigue su camino.'}]},
 refug:{t:'Refugiados de guerra',d:c=>`${c.e.from} ha caído y ${c.e.n}k de sus habitantes huyen de la guerra. Piden asilo en ${c.p.name}. La mayoría son ${SPR(c.e.sp).n}.`,o:[
  {l:'Acogerlos',h:c=>`+${c.e.n}k de población en ${c.p.name} · cuesta 20 créditos`,ok:()=>G.f[0].cr>=20,f:c=>{G.f[0].cr-=20;addPop(c.p,c.e.mx,c.e.n);if(G.f[c.e.src]?.alive)addMem(c.e.src,'Acogiste a sus refugiados',10);return `${c.e.n}k refugiados se instalan en ${c.p.name}.`}},
  {l:'Acogerlos como ciudadanos',h:'Cuesta 40 créditos · su especie recibe la ciudadanía y mejora más la opinión de su imperio',ok:c=>G.f[0].cr>=40&&c.e.sp!==spKey(0)&&canRight(0,'ciu'),f:c=>{G.f[0].cr-=40;addPop(c.p,c.e.mx,c.e.n);setRight(0,c.e.sp,'ciu',true);if(G.f[c.e.src]?.alive)addMem(c.e.src,'Diste un hogar a sus refugiados',18);return `${c.e.n}k refugiados empiezan una nueva vida en ${c.p.name}.`}},
  {l:'Cerrarles la puerta',h:c=>G.f[0].gov?.ethics?.xen?'Tus Xenófilos protestan: −15 de cohesión':'Sin coste',f:()=>{if(G.f[0].gov?.ethics?.xen)G.f[0].coh=Math.max(0,G.f[0].coh-15);return 'La flota sigue su camino.'}}]},
 meteorito:{t:'Meteorito en ruta',d:c=>`Un asteroide va a impactar en ${c.p.name}.`,o:[
  {l:'Desviarlo',h:'Cuesta 50 créditos',ok:()=>G.f[0].cr>=50,f:()=>{G.f[0].cr-=50;return 'Tus defensas desvían el asteroide.'}},
  {l:'Dejar que impacte',h:'50 %: destrozos · 50 %: 250 de mineral',f:c=>{if(Math.random()<.5){c.p.ore+=250;return 'El impacto cae en una zona deshabitada y deja 250 de mineral.'}c.p.pop*=.85;c.p.mines=Math.max(0,c.p.mines-2);return 'El impacto causa graves daños.'}}]},
 boom:{t:'Edad de oro',d:c=>`La cultura florece en ${c.p.name}. Los ciudadanos quieren invertir su entusiasmo.`,o:[
  {l:'En industria',h:'+5 fábricas',f:c=>{c.p.fac+=5;return '+5 fábricas.'}},
  {l:'En ciencia',h:'+5 laboratorios',f:c=>{c.p.labs+=5;return '+5 laboratorios.'}}]},
 contrabando:{t:'Red de contrabando',d:c=>`Descubres contrabandistas operando desde ${c.p.name}.`,o:[
  {l:'Cobrarles un impuesto',h:'+120 créditos',f:()=>{G.f[0].cr+=120;return 'Los contrabandistas pagan y siguen a lo suyo.'}},
  {l:'Desmantelar la red',h:'Cuesta 30 créditos · +40 de investigación',ok:()=>G.f[0].cr>=30,f:()=>{G.f[0].cr-=30;G.f[0].rp+=40;return 'Requisas su tecnología. +40 de investigación.'}}]},
 revuelta:{t:'Revuelta colonial',d:c=>`La inestabilidad en ${c.p.name} estalla en protestas masivas. Los líderes locales exigen bajar los impuestos y concesiones inmediatas.`,o:[
  {l:'Conceder reformas y bajar impuestos',h:'Cuesta 80 cr · impuestos al 6 % en el planeta y +25 cohesión',ok:()=>G.f[0].cr>=80,f:c=>{G.f[0].cr-=80;c.p.tax=6;G.f[0].coh=(G.f[0].coh||0)+25;return `Bajas los impuestos de ${c.p.name} al 6 % y recuperas la calma (+25 cohesión).`}},
  {l:'Reprimir la revuelta',h:'−18 % población y −2 defensas · +100 cr en requisas',f:c=>{c.p.pop=Math.max(10,c.p.pop*.82);c.p.def=Math.max(0,c.p.def-2);G.f[0].cr+=100;return `El orden se impone por la fuerza en ${c.p.name}, pero con duras pérdidas.`}}]},
 heroe:{t:'Héroe de guerra',d:c=>`Tras la gran victoria en ${c.p.name}, una oficial destacada se gana la admiración de toda la flota.`,o:[
  {l:'Ascenderla a almirante',h:'Asigna gratis un almirante Ofensivo/Tenaz a una nave de guerra sin mando (o +100 cohesión)',f:c=>{const sh=G.ships.filter(s=>s.owner===0&&T[s.type].atk>0&&!T[s.type].fixed&&!s.adm).sort((a,b)=>(b.at===c.p.id?1:0)-(a.at===c.p.id?1:0)||T[b.type].hp-T[a.type].hp)[0];
   if(sh){const used=new Set(G.ships.filter(x=>x.adm).map(x=>x.adm.n)),nm=ADMN.find(x=>!used.has(x))||'Comandante '+G.nid,tr=Math.random()<.5?'ofe':'ten';sh.adm={n:nm,t:tr,v:3};sh.xp=Math.max(sh.xp||0,3);moment(`${nm} asciende a almirante tras la batalla de ${c.p.name}.`,'g');return `${nm} (${ADMT[tr].n}) toma el mando a bordo de ${sh.name}.`}
   G.f[0].coh=(G.f[0].coh||0)+100;return 'Toda tu flota ya tiene almirantes: su ejemplo suma +100 cohesión.'}},
  {l:'Celebrar un desfile imperial',h:'+80 cohesión y +120 créditos',f:()=>{G.f[0].coh=(G.f[0].coh||0)+80;G.f[0].cr+=120;return 'La moral del imperio se dispara: +80 cohesión y +120 créditos.'}}]},
 desertores:{art:'dip',t:c=>`Desertores de ${emp(c.o)}`,d:c=>`Un grupo de oficiales disidentes de ${emp(c.o)} ofrece entregarte sus claves de sensores y rutas de flota a cambio de asilo.`,o:[
  {l:'Aceptar las claves',h:'Cuesta 90 cr · revela sus planetas y flotas durante 10 turnos',ok:()=>G.f[0].cr>=90,f:c=>{G.f[0].cr-=90;G.dip[c.o].spy=Math.max(G.dip[c.o].spy||0,G.turn+10);updVis();return `Consigues acceso a las redes de ${emp(c.o)} durante 10 turnos.`}},
  {l:'Rechazar la oferta',h:'+35 cohesión',f:()=>{G.f[0].coh=(G.f[0].coh||0)+35;return 'No confías en traidores: refuerzas tu contrainteligencia (+35 cohesión).'}}]},
 /* diplomacy events */
 contact:{art:'dip',t:c=>`Primer contacto: ${emp(c.o)}`,d:c=>`${RC(c.o).lead} (${RC(c.o).n}, ${PERS[RC(c.o).pers].n.toLowerCase()}) aparece en tus pantallas: «${RC(c.o).hi}»`,o:[
  {l:'Saludo cordial',h:'Mejora su opinión de ti',f:c=>{G.dip[c.o].op+=15;return 'El primer contacto es amistoso.'}},
  {l:'Mostrar fuerza',h:'Empeora su opinión, pero no te exigirán tributos en un tiempo',f:c=>{G.dip[c.o].op-=10;G.dip[c.o].fear=G.turn+25;return 'Toman nota de tu determinación.'}},
  {l:'No responder',h:'Sin efecto',f:()=>'Cortas la comunicación.'}]},
 demand:{art:'dip',t:c=>`Exigencia de ${emp(c.o)}`,d:c=>`${RC(c.o).lead}: «Vuestro imperio es débil. Entregadnos ${c.e.n} créditos o lo pagaréis caro.»`,o:[
  {l:'Pagar',h:c=>`Cuesta ${c.e.n} créditos`,ok:c=>G.f[0].cr>=c.e.n,f:c=>{G.f[0].cr-=c.e.n;G.f[c.o].cr+=c.e.n;G.dip[c.o].op+=5;G.dip[c.o].fear=G.turn+15;return 'Se dan por satisfechos. Por ahora.'}},
  {l:'Negarse',h:'Empeora mucho su opinión; pueden declararte la guerra',f:c=>{const d=G.dip[c.o];d.op-=25;if(PERS[RC(c.o).pers].base<0&&ratio(c.o)>1){declare(c.o);G.events.splice(G.events.findIndex(e=>e.k==='war'&&e.o===c.o),1);return `${EmpA(c.o)} ${vb(c.o,'responde','responden')} con la guerra.`}return 'Se retiran entre amenazas.'}}]},
 tradeoffer:{art:'dip',t:c=>`Propuesta de ${emp(c.o)}`,d:c=>`${RC(c.o).lead} propone un acuerdo comercial: ambos imperios ganaríais 15 créditos por turno.`,o:[
  {l:'Aceptar',h:'+15 créditos por turno y mejora su opinión',f:c=>{G.dip[c.o].trade=true;G.dip[c.o].op+=5;G.stats.trades=(G.stats.trades||0)+1;return 'Acuerdo comercial firmado.'}},
  {l:'Rechazar',h:'Empeora un poco su opinión',f:c=>{G.dip[c.o].op-=5;return 'Rechazas la oferta.'}}]},
 vasoffer:{art:'dip',t:c=>`Juramento de ${emp(c.o)}`,d:c=>`${RC(c.o).lead}: «Vuestro poder no tiene rival en esta región. Os ofrecemos nuestra lealtad a cambio de vuestra protección.»`,o:[
  {l:'Aceptar el vasallaje',h:c=>`Te pagarán el ${Math.round(VAS_TRIB*100)} % de sus ingresos (unos ${vasTrib(c.o)} cr/t) y lucharán en tus guerras`,f:c=>{if(!G.f[c.o].alive||G.dip[c.o].state!=='paz')return 'La oferta ya no es válida.';makeVassal(c.o,'offer');return 'Un nuevo estado vasallo se une a tu imperio.'}},
  {l:'Rechazar',h:'Mejora un poco su opinión',f:c=>{G.dip[c.o].op+=5;return 'Les aseguras que su independencia está a salvo.'}}]},
 liga:{art:'dip',t:'Una liga contra ti',d:c=>`Con más de la mitad del poder de la galaxia en tus manos, los imperios libres han olvidado sus disputas y se han unido en «${ligaName()}». Si atacas a uno, lucharás contra todos.`,o:[
  {l:'Aceptar el desafío',h:'+25 de cohesión · −10 de opinión con sus miembros',f:()=>{G.f[0].coh+=25;for(const i of ligaM())addMem(i,'Te burlaste de su liga',-10,-4);return 'Que vengan. Tu pueblo cierra filas.'}},
  {l:'Ofrecer garantías',h:'Cuesta 40 de cohesión · tregua de 20 turnos y +12 de opinión con los miembros que estén en paz contigo',ok:()=>(G.f[0].coh||0)>=40,f:()=>{G.f[0].coh-=40;for(const i of ligaM())if(G.dip[i].state==='paz'){G.dip[i].truce=Math.max(G.dip[i].truce||0,G.turn+20);addMem(i,'Diste garantías a su liga',12,6)}return 'Aceptan tu palabra. De momento.'}}]},
 rend:{art:'dip',t:c=>`Rendición de ${emp(c.o)}`,d:c=>`${RC(c.o).lead}: «Hemos perdido casi todos nuestros mundos y ya no podemos defender los que quedan. Decidid qué será de nuestro pueblo.»`,o:[
  {l:'Convertirlos en vasallos',h:c=>`Conservas lo que ocupas · te pagarán el ${Math.round(VAS_TRIB*100)} % de sus ingresos y lucharán en tus guerras`,ok:c=>rendOk(c.o),f:c=>{for(const p of occBy(0,c.o))p.occ=null;makeVassal(c.o,'peace');expelBorder(0,c.o);return 'Su líder jura lealtad ante tus almirantes.'}},
  {l:'Anexionar sus mundos',h:c=>`Planetas que ganas: ${G.planets.filter(p=>p.owner===c.o).length} · −12 de estabilidad en ellos durante 15 turnos · −12 de opinión con los demás imperios`,ok:c=>rendOk(c.o),f:c=>{annexEmp(c.o,0);G.dip[c.o].state='paz';for(const i of rivals())if(i!==c.o&&G.f[i].alive&&G.dip[i].met)addMem(i,'Te anexionaste un imperio entero',-12,-4);moment(`${EmpA(c.o)} se ${vb(c.o,'rinde','rinden')} y anexionas todos sus mundos.`,'g');return 'Sus últimos mundos pasan a ser tuyos.'}},
  {l:'Rechazar la rendición',h:'La guerra continúa',f:()=>'La guerra continúa.'}]},
 scioffer:{art:'dip',t:c=>`Propuesta de ${emp(c.o)}`,d:c=>`${RC(c.o).lead} propone intercambiar datos científicos: ambos imperios ganaríais 80 de investigación.`,o:[
  {l:'Aceptar',h:'+80 de investigación para ambos',f:c=>{G.f[0].rp+=80;G.f[c.o].rp+=80;G.dip[c.o].op+=5;return 'Intercambio completado. +80 de investigación.'}},
  {l:'Rechazar',h:'Ellos no ganan nada',f:()=>'Rechazas la oferta.'}]},
 eleccion:{art:'dip',t:'Elecciones generales',d:c=>`Tus ciudadanos eligen gobernante para los próximos 20 turnos. Cada candidato representa a una facción y, si gana, su prioridad recibe un bono mientras gobierne. Si cumples su demanda, su partido tendrá más fácil la reelección.`,o:[
  ...[0,1,2].map(i=>({l:c=>c.e.c[i]?`Apoyar a ${c.e.c[i].n}`:'Sin candidato',h:c=>c.e.c[i]?`${ETHICS[c.e.c[i].k].n} · ${c.e.c[i].v} % en las encuestas · campaña de 100 cr, +20 puntos en las urnas`:'',ok:c=>!!c.e.c[i]&&G.f[0].cr>=100,f:c=>{G.f[0].cr-=100;return electTxt(electRuler(0,c.e.c,i))}})),
  {l:'Dejar que el pueblo decida',h:'Sin coste',f:c=>electTxt(electRuler(0,c.e.c,-1))},
  {l:'Suspender las elecciones',h:'Pasas a Dictadura con 30 de opresión: sin facciones ni elecciones, pero con disturbios si la opresión crece',f:()=>{setAuthority(0,'dic');moment('Suspendes las elecciones y gobiernas por decreto.','r');return 'Las urnas se cierran. Ahora gobiernas por decreto.'}}]},
 golpe:{art:'dip',t:'Golpe de Estado',d:'La inestabilidad se ha prolongado demasiado. Un grupo de almirantes rodea la sede del gobierno y exige el poder.',o:[
  {l:'Aceptar la Junta militar',h:'Gobierna una Junta militar: +8 % ataque y +3 % defensas, −5 % impuestos y sin elecciones durante al menos 30 turnos',f:()=>{setAuthority(0,'jun');moment('Una Junta militar toma el poder.','r');return 'Los almirantes asumen el gobierno.'}},
  {l:'Resistir',h:'Cuesta 100 de cohesión y −10 de estabilidad durante 10 turnos',ok:()=>G.f[0].coh>=100,f:()=>{G.f[0].coh-=100;G.f[0].gov.resist=G.turn+10;G.f[0].gov.unrest=0;return 'Las tropas leales sofocan el golpe, pero el país queda herido.'}}]},
 war:{art:'dip',t:c=>`${EmpA(c.o)} te ${vb(c.o,'declara','declaran')} la guerra`,d:c=>`${RC(c.o).lead}: «${RC(c.o).wq}» Sus naves de guerra atacarán tus planetas. Motivo: ${CB[c.e.cb||'sin'].n}.`,o:[
  {l:'Preparar las defensas',h:'Refuerza tus planetas fronterizos y busca aliados en el panel de diplomacia',f:()=>'Tu imperio entra en guerra.'}]},
 peaceoffer:{art:'dip',t:c=>`${EmpA(c.o)} ${vb(c.o,'pide','piden')} la paz`,d:c=>`${RC(c.o).lead}: «Esta guerra no nos conviene a ninguno. Propongo un alto el fuego.»`,o:[
  {l:'Aceptar la paz',h:'Tregua de 15 turnos. Cada uno conserva lo que ocupa.',f:c=>{makePeace(c.o);return 'Las armas callan.'}},
  {l:'Rechazar',h:'La guerra continúa',f:c=>{G.dip[c.o].op-=10;return 'La guerra continúa.'}}]},
 agot:{art:'dip',t:'Tu pueblo está agotado',d:c=>`La guerra ha durado demasiado: tu desgaste ha llegado al máximo y las calles piden la paz con ${emp(c.o)}.`,o:[
  {l:'Firmar un alto el fuego',h:'Paz inmediata. Cada uno conserva lo que ocupa.',f:c=>{if(G.dip[c.o].state==='war')makePeace(c.o);G.f[0].wx=Math.min(G.f[0].wx||0,60);return 'Las armas callan y la gente sale a celebrarlo.'}},
  {l:'Pedir un último esfuerzo',h:'Cuesta 40 de cohesión · el desgaste baja a 75',ok:()=>(G.f[0].coh||0)>=40,f:()=>{G.f[0].coh-=40;G.f[0].wx=75;return 'Tu discurso convence, por ahora.'}},
  {l:'Ignorar las protestas',h:'Disturbios en hasta 3 planetas · el desgaste baja a 85',f:()=>{G.f[0].wx=85;for(const p of G.planets.filter(p=>p.owner===0&&p!==capitalOf(0)).sort((a,b)=>stab(a)-stab(b)).slice(0,3))p.riot=G.turn+5;return 'Las protestas se convierten en disturbios.'}}]},
 tri_trade:{art:'dip',t:c=>`Presión comercial de ${emp(c.o)}`,d:c=>`${RC(c.o).lead} protesta por tu comercio con su enemigo ${emp(c.e.foe)}: «No puedes financiar a quienes combaten contra nosotros y seguir llamándote socio.»`,o:[
  {l:'Mantener neutralidad comercial',h:c=>`−15 opinión con ${RC(c.o).n} · +8 opinión con ${RC(c.e.foe).n}`,f:c=>{const f=c.e.foe;addMem(c.o,`Mantuviste comercio con su enemigo ${RC(f).n}`,-15,-4);addMem(f,'Respetaste el comercio en guerra',8,4);return 'Mantienes ambos acuerdos. La tensión diplomática aumenta.'}},
  {l:c=>`Romper comercio con ${RC(c.e.foe).n}`,h:c=>`+18 opinión y +8 confianza con ${RC(c.o).n} · −25 opinión y −10 confianza con ${RC(c.e.foe).n}`,f:c=>{const f=c.e.foe;G.dip[f].trade=false;addMem(c.o,`Cortaste comercio con ${RC(f).n}`,18,8);addMem(f,`Rompiste comercio por presión de ${RC(c.o).n}`,-25,-10);return `Cortas el comercio con ${emp(f)}. ${EmpA(c.o)} lo ${vb(c.o,'celebra','celebran')}.`}},
  {l:c=>`Imponer embargo a ${RC(c.o).n}`,h:c=>`Embargo contra ${RC(c.o).n} · +20 opinión con ${RC(c.e.foe).n}`,f:c=>{toggleEmb(c.o);addMem(c.e.foe,`Embargaste a su enemigo ${RC(c.o).n}`,20,8);return `Impones un embargo comercial a ${emp(c.o)} en apoyo a ${emp(c.e.foe)}.`}}]},
 def_call:{art:'dip',t:c=>`Llamada defensiva de ${emp(c.o)}`,d:c=>`${NameOf(c.e.foe)} ${vb(c.e.foe,'ha','han')} atacado a ${empA(c.o)}. ${RC(c.o).lead} invoca vuestro pacto y pide que entres en guerra a su lado.`,o:[
  {l:c=>`Cumplir el pacto y declarar guerra a ${RC(c.e.foe).n}`,h:c=>`Entras en guerra contra ${RC(c.e.foe).n} · +25 opinión y +15 confianza con ${RC(c.o).n}`,f:c=>{const f=c.e.foe;G.dip[f].state='war';G.dip[f].trade=false;G.dip[f].open=false;G.dip[f].def=false;G.dip[f].ally=false;G.dip[f].since=G.turn;addMem(f,`Entraste en guerra por ${RC(c.o).n}`,-30,-5);addMem(c.o,'Cumpliste el pacto defensivo',25,15);FH.join(c.o,f);moment(`Cumples tu pacto con ${empA(c.o)} y entras en guerra contra ${empA(f)}.`,'g');return `Honras tu palabra y entras en guerra contra ${emp(f)}.`}},
  {l:'Abandonar el pacto',h:'Rompes el acuerdo · −35 opinión, −20 confianza y −10 confianza global',f:c=>{const d=G.dip[c.o];if(sameFed(0,c.o))fedLeave(0);d.def=false;d.guar=false;d.ally=false;expelBorder(0,c.o);addMem(c.o,'Nos abandonaste ante una invasión',-35,-20);globalTrust(-10,`Abandonaste a ${RC(c.o).n}`);return `Te niegas a intervenir. Tu reputación diplomática se resiente en toda la galaxia.`}}]},
 /* piratas */
 piratas:{t:'Piratas en la frontera',d:c=>`Corsarios sin bandera han levantado una base armada en ${c.p.name}. Asaltan rutas comerciales y colonias poco defendidas.`,o:[
  {l:'Pagar peaje pirata',h:'120 créditos · 15 turnos de tregua con los piratas',ok:()=>G.f[0].cr>=120,f:()=>{G.f[0].cr-=120;G.pirates.truce=G.turn+15;return 'Los corsarios aceptan el soborno y dejarán en paz tus mundos durante 15 turnos.'}},
  {l:'Declarar caza libre',h:'Destruye su base para cobrar un botín de 400 cr y 100 ciencia',f:c=>`Localizas su guarida en ${c.p.name}. Envía una flota de guerra para arrasar la base pirata.`}] },
 /* cadenas de sucesos (3 pasos cada una) */
 ch_prec_1:{t:'Señal precursora (I/III)',d:c=>`Los sensores de ${c.p.name} captan un pulso armónico en tres frecuencias idénticas a las ruinas más antiguas de la galaxia.`,o:[
  {l:'Decodificar la señal',h:'La investigación tardará unos turnos (continúa la cadena)',f:()=>{advChain(2,5);return 'Tus criptógrafos aíslan la frecuencia portadora. Esperan triangular el origen en unos turnos.'}},
  {l:'Vender la grabación',h:'+100 créditos · cierra la investigación',f:()=>{G.f[0].cr+=100;endChain('prec');return 'Un consorcio académico paga 100 créditos por los datos.'}}]},
 ch_prec_2:{t:'Señal precursora (II/III)',d:c=>`La triangulación apunta a una bóveda cuántica sellada en ${c.p.name}. Todavía emite energía.`,o:[
  {l:'Financiar una expedición',h:'Cuesta 80 créditos · abre la bóveda en unos turnos',ok:()=>G.f[0].cr>=80,f:c=>{G.f[0].cr-=80;seen(c.p);advChain(3,5,c.p.id);return `El equipo zarpa hacia ${c.p.name}. En pocos turnos intentarán abrir la bóveda.`}},
  {l:'Recoger solo datos orbitales',h:'+90 de investigación · cierra la cadena',f:()=>{G.f[0].rp+=90;endChain('prec');return 'Obtienes 90 de investigación sin arriesgar recursos.'}}]},
 ch_prec_3:{t:'La bóveda precursora (III/III)',d:c=>`Las puertas cuánticas de ${c.p.name} ceden al fin. Dentro aguardan tres reliquias intactas, pero el núcleo solo mantendrá energía para recuperar una.`,o:[
  {l:'Archivo tecnológico',h:'+2 niveles de ciencia al azar',f:()=>{endChain('prec');moment('Abres la bóveda precursora y recuperas su archivo científico.','g');return randTech('Primer hallazgo:')+' '+randTech('Segundo hallazgo:')}},
  {l:'Astillero oculto',h:'Ganas un Crucero precursor en tu mundo natal',f:()=>{endChain('prec');const h=homeP();if(h){const lv={fis:Math.min(MAXL,TL(0,'fis')+2),ing:Math.min(MAXL,TL(0,'ing')+2)},m=st('cru',0,lv).hp;const s={id:G.nid++,owner:0,type:'cru',lv,x:h.x,y:h.y,at:h.id,dest:null,hp:m,mhp:m,cargo:{pop:0,ore:0},name:'Crucero precursor'};G.ships.push(s)}moment('Reactivas un Crucero precursor de la bóveda.','g');return 'Un Crucero de tecnología avanzada se incorpora a tu flota en tu mundo natal.'}},
  {l:'Núcleo de riqueza',h:'+500 créditos y +500 mineral en tu mundo natal',f:()=>{endChain('prec');G.f[0].cr+=500;const h=homeP();if(h)h.ore+=500;moment('Recuperas el tesoro mineral de la bóveda precursora.','g');return '+500 créditos y +500 de mineral almacenados en tu mundo natal.'}}]},
 ch_merc_1:{t:'Flotilla errante (I/III)',d:c=>`Mercaderes nómadas sin bandera piden permiso para atracar en ${c.p.name} y abrir un mercado temporal.`,o:[
  {l:'Conceder puerto franco',h:'Podría abrir una gran ruta comercial (continúa la cadena)',f:()=>{advChain(2,6);return 'La flotilla atraca y promete regresar con una propuesta mayor.'}},
  {l:'Cobrar arancel de paso',h:'+110 créditos · cierra la cadena',f:()=>{G.f[0].cr+=110;endChain('merc');return 'Recaudas 110 créditos y los mercaderes siguen su viaje.'}}]},
 ch_merc_2:{t:'El mercado oculto (II/III)',d:c=>`Los mercaderes regresan a ${c.p.name}: proponen financiar un convoy hacia un enclave libre de impuestos.`,o:[
  {l:'Invertir en el convoy',h:'Cuesta 120 créditos · gran recompensa en unos turnos',ok:()=>G.f[0].cr>=120,f:()=>{G.f[0].cr-=120;advChain(3,6);return 'El convoy parte cargado de manufacturas. Pronto llegarán noticias.'}},
  {l:'Comprar sus cartas estelares',h:'Revela planetas cercanos y +60 créditos · cierra la cadena',f:()=>{let n=0;for(const q of G.planets)if(!G.known[q.id]&&n<10){seen(q);n++}G.f[0].cr+=60;endChain('merc');return `Recibes 60 créditos y cartas de ${n} planeta(s).`}}]},
 ch_merc_3:{t:'Éxito del convoy (III/III)',d:c=>`El convoy comercial vuelve triunfante a ${c.p.name} con las bodegas llenas y escolta armada.`,o:[
  {l:'Cobrar dividendos e industria',h:'+480 créditos y +5 fábricas en tu mundo natal',f:()=>{endChain('merc');G.f[0].cr+=480;const h=homeP();if(h)h.fac+=5;moment('Tu ruta comercial secreta genera una fortuna galáctica.','g');return '+480 créditos y +5 fábricas en tu mundo natal.'}},
  {l:'Contratar su escolta',h:'+2 fragatas modernizadas en tu mundo natal',f:()=>{endChain('merc');const h=homeP();if(h){addShip(0,'fra',h);addShip(0,'fra',h)}moment('Contratas a la escolta veterana de la flotilla mercante.','g');return 'Dos fragatas con tu tecnología actual se unen a tu flota.'}}]},
 ch_eco_1:{t:'Ecos de la colmena (I/III)',d:c=>`Una sonda biológica dormida aparece en órbita de ${c.p.name} con embriones de ecosistemas extintos.`,o:[
  {l:'Despertar el archivo en cuarentena',h:'Avance biológico en preparación (continúa la cadena)',f:()=>{advChain(2,6);return 'Tus biólogos inician el cultivo controlado en órbita.'}},
  {l:'Desmantelarla por seguridad',h:'+70 de investigación · cierra la cadena',f:()=>{G.f[0].rp+=70;endChain('eco');return 'Analizas su estructura sin riesgos. +70 de investigación.'}}]},
 ch_eco_2:{t:'Mutación adaptativa (II/III)',d:c=>`Los ecosistemas de la sonda de ${c.p.name} sintetizan simbiontes capaces de adaptar colonias a climas hostiles.`,o:[
  {l:'Completar el ensayo clínico',h:'Cuesta 60 créditos · gran avance biológico',ok:()=>G.f[0].cr>=60,f:()=>{G.f[0].cr-=60;advChain(3,5);return 'Los ensayos avanzan a gran ritmo en tus laboratorios.'}},
  {l:'Compartir el hallazgo con un rival',h:'+20 de opinión con un imperio conocido · cierra la cadena',f:()=>{endChain('eco');const m=metAI();if(m.length){const i=m[Math.random()*m.length|0];G.dip[i].op=Math.min(100,G.dip[i].op+20);return `${EmpA(i)} ${vb(i,'agradece','agradecen')} el gesto: su opinión sobre ti mejora mucho.`}G.f[0].rp+=80;return 'Sin rivales conocidos, guardas el avance: +80 de investigación.'}}]},
 ch_eco_3:{t:'Salto bioingeniero (III/III)',d:c=>`Los simbiontes de ${c.p.name} son totalmente estables. Tus científicos pueden aplicar el descubrimiento de dos formas.`,o:[
  {l:'Salto evolutivo',h:'+1 nivel de Biología y +40k de población en tu mundo natal',f:()=>{endChain('eco');if(TL(0,'bio')<MAXL)grantScienceLevel(0,'bio');else G.f[0].rp+=180;const h=homeP();if(h)h.pop+=40;moment('Culminas el salto bioingeniero de los ecos perdidos.','g');return `Biología alcanza el nivel ${TL(0,'bio')} y tu mundo natal gana 40k habitantes.`}},
  {l:'Terraformación instantánea',h:'Un planeta tuyo pasa a tu clima ideal y se purifica',f:()=>{endChain('eco');const tg=G.planets.filter(p=>p.owner===0&&needsTerra(p,0)).sort((a,b)=>Math.abs(b.temp-RC(0).temp)-Math.abs(a.temp-RC(0).temp))[0];
   if(tg){tg.temp=RC(0).temp;syncType(tg);tg.feats=(tg.feats||[]).filter(k=>k!=='toxica');tg.terra=false;moment(`Terraformación bioingeniera instantánea en ${tg.name}.`,'g');return `${tg.name} alcanza tu clima ideal (${tg.temp}°) al instante.`}
   G.f[0].rp+=160;return 'Todas tus colonias ya son ideales: obtienes +160 de investigación.'}}]},
 crisis:{t:()=>`¡Crisis Galáctica: ${(CRISIS_TYPES[G.crisis&&G.crisis.k]||CRISIS_TYPES.enjambre).n}!`,d:c=>{const ct=CRISIS_TYPES[G.crisis&&G.crisis.k]||CRISIS_TYPES.enjambre;return `Una fuerza apocalíptica —${ct.n}— ha irrumpido en ${c.p.name} y purgará cualquier mundo a su paso hasta que caiga su Nexo. ${ct.tip} Todos los imperios aparcan sus rencillas (+25 opinión).`},o:[
  {l:'Llamamiento a la unión galáctica',h:'+100 cohesión y +15 opinión adicional con imperios conocidos',f:()=>{G.f[0].coh=(G.f[0].coh||0)+100;for(const i of metAI())G.dip[i].op=Math.min(100,G.dip[i].op+15);return 'La galaxia cierra filas ante la amenaza. +100 cohesión y +15 opinión.'}},
  {l:'Protocolo de defensa de emergencia',h:'+200 créditos y +3 defensas en tu mundo natal',f:()=>{G.f[0].cr+=200;const h=homeP();if(h)h.def+=3;return 'Refuerzas tu capital y liberas fondos bélicos: +200 créditos y +3 defensas.'}}]},
 crisis_after:{art:'cristales',t:'Secuelas de la Crisis Galáctica',d:'Con la destrucción del Nexo, la galaxia respira aliviada, pero el vacío de poder y los restos tecnológicos marcarán la nueva era. ¿Cómo liderará tu imperio el futuro?',o:[
  {l:'Era de Reconstrucción',h:'Secuela permanente: +15 % ingresos y +15 opinión con todos los imperios',f:()=>{G.crisis.after='paz';for(const i of rivals())if(G.f[i].alive&&G.dip[i])G.dip[i].op=Math.min(100,G.dip[i].op+15);moment('Inauguras la Era de Reconstrucción tras la Crisis.','g');return 'Impulsas tratados de reconstrucción galáctica: +15 % ingresos permanentes y +15 opinión con todos.'}},
  {l:'Hegemonía Bélica',h:'Secuela permanente: +12 % ataque naval y −10 % coste de naves',f:()=>{G.crisis.after='guerra';moment('Instauras una Hegemonía Bélica con la tecnología de la Crisis.','g');return 'Militarizas los restos del Nexo: +12 % ataque naval y −10 % coste de naves para el resto de la partida.'}}]},
 /* mundos legendarios: anomalías únicas */
 arrakis:{t:'Arrakis: el mundo de la Especia',d:c=>`Los sensores en ${c.p.name} detectan un desierto infinito recorrido por gusanos colosales y vetas de una especia que potencia la navegación y el comercio.`,o:[
  {l:'Reclamar Arrakis',h:'Añade «Dunas de Especia» (+35 % ingresos, +20 % minería), +30 cristal y fauna peligrosa',f:c=>{addFeat(c.p,'arrakis');addFeat(c.p,'fauna');renameLeg(c.p,'Arrakis');G.f[0].cry=(G.f[0].cry||0)+30;moment(`Descubres las Dunas de Especia en ${c.p.name}.`,'g');return `${c.p.name} queda marcado como mundo de Especia (+30 cristal). Los gusanos protegen el desierto.`}},
  {l:'Comerciar con los Fremen',h:'+280 créditos y +120 de investigación',f:()=>{G.f[0].cr+=280;G.f[0].rp+=120;return 'Los habitantes del desierto intercambian especia y cartas estelares: +280 créditos y +120 ciencia.'}}]},
 vegeta:{t:'Planeta Vegeta: gravedad ×10',d:c=>`En ${c.p.name} la gravedad multiplica por diez la estándar. Una casta de guerreros de élite entrena entre cráteres y ofrece unirse al imperio más fuerte.`,o:[
  {l:'Reclutar una Cápsula Saiyajin',h:'Nave única «Cápsula Saiyajin» con Vegeta (Ofensivo) y rasgo «Gravedad ×10»',f:c=>{addFeat(c.p,'vegeta');renameLeg(c.p,'Vegeta');addLegendShip('sai',homeP(),'Cápsula Saiyajin','Vegeta','ofe',4);moment(`Reclutas una Cápsula Saiyajin liderada por Vegeta en ${c.p.name}.`,'g');return 'Una Cápsula Saiyajin ultrarrápida bajo el mando de Vegeta se incorpora en tu mundo natal.'}},
  {l:'Destruir su arsenal orbital',h:'+500 mineral en tu mundo natal y +220 créditos',f:()=>{G.f[0].cr+=220;const h=homeP();if(h)h.ore+=500;return 'Desmantelas sus plataformas antes de que se vuelvan una amenaza: +500 mineral y +220 créditos.'}}]},
 cadia:{t:'Bastión de Cadia',d:c=>`Una fortaleza planetaria milenaria resiste en ${c.p.name} frente a las tormentas del vacío. Sus regimientos buscan un estandarte al que jurar lealtad.`,o:[
  {l:'Mantener la línea en Cadia',h:'Rasgo «Bastión de Cadia» (+60 % defensas); si está libre, se une con 30k pob. y +8 defensas',f:c=>{addFeat(c.p,'cadia');renameLeg(c.p,'Cadia');if(c.p.owner<0&&!isGas(c.p)){Object.assign(c.p,{owner:0,pop:30,def:8,tax:10,spec:null,terra:false});moment('Cadia jura lealtad a tu imperio.','g');return `El planeta se rompió antes que la Guardia: ${c.p.name} se une a tu imperio con 8 defensas.`}const h=homeP();if(h)h.def+=6;return `Fortificas el sector con doctrina cadiana: +6 defensas en ${h?h.name:'tu capital'}.`}},
  {l:'Evacuar a la Guardia',h:'+2 fragatas veteranas con Lord Castellan Creed en tu mundo natal',f:()=>{const h=homeP();if(h){addLegendShip('fra',h,'Guardia de Cadia I','Castellan Creed','ten',4);addLegendShip('fra',h,'Guardia de Cadia II',null,null,3)}return 'Dos fragatas veteranas al mando de Castellan Creed refuerzan tu capital.'}}]},
 pandora:{t:'Pandora: la red de Eywa',d:c=>`La selva bioluminiscente de ${c.p.name} forma una red neuronal planetaria sobre un yacimiento colosal de cristal puro.`,o:[
  {l:'Integrarse con Eywa',h:'Rasgo «Red de Eywa» (+25 % ciencia, +20 % crecimiento), +140 ciencia y +40 cohesión',f:c=>{addFeat(c.p,'pandora');renameLeg(c.p,'Pandora');G.f[0].rp+=140;G.f[0].coh=(G.f[0].coh||0)+40;moment(`Estableces vínculo con Eywa en ${c.p.name}.`,'g');return `${c.p.name} florece en simbiosis con tu imperio: +140 ciencia y +40 cohesión.`}},
  {l:'Explotación minera total',h:'+75 cristal y +450 mineral en tu mundo natal',f:()=>{G.f[0].cry=(G.f[0].cry||0)+75;const h=homeP();if(h)h.ore+=450;return 'Arrasas el subsuelo y extraes un botín inmenso: +75 cristal y +450 mineral.'}}]},
 ciudadela:{t:'La Ciudadela',d:c=>`En órbita de ${c.p.name} flota una estación ancestral diseñada para reunir a las grandes especies de la galaxia.`,o:[
  {l:'Establecer la sede diplomática',h:'Rasgo «Enclave de la Ciudadela», +25 opinión con todos los rivales y +60 cohesión',f:c=>{addFeat(c.p,'ciudadela');renameLeg(c.p,'La Ciudadela');G.f[0].coh=(G.f[0].coh||0)+60;for(const i of metAI())G.dip[i].op=Math.min(100,G.dip[i].op+25);moment('Reabres la Ciudadela para toda la galaxia.','g');return 'La galaxia reconoce tu liderazgo diplomático: +25 opinión general y +60 cohesión.'}},
  {l:'Saquear las bóvedas protheanas',h:'+1 nivel de ciencia al azar y +300 créditos',f:()=>{G.f[0].cr+=300;return randTech('Extraes archivos secretos y +300 créditos.')}}]},
 /* cadenas legendarias de 3 pasos */
 ch_viltrum_1:{t:'Ecos de Viltrum (I/III)',d:c=>`Las comunicaciones de ${c.p.name} captan a guerreros capaces de surcar el vacío sin nave espacial. Dicen pertenecer al Imperio Viltrumita.`,o:[
  {l:'Enviar una delegación oficial',h:'Inicia el contacto con Viltrum (continúa la cadena)',f:()=>{advChain(2,5);return 'Tus enviados acuerdan un encuentro orbital con el emisario viltrumita.'}},
  {l:'Mantener silencio de radio',h:'+90 de investigación · cierra la cadena',f:()=>{G.f[0].rp+=90;endChain('viltrum');return 'Estudias sus lecturas desde la distancia sin llamar su atención: +90 ciencia.'}}]},
 ch_viltrum_2:{t:'El emisario viltrumita (II/III)',d:c=>`Un único guerrero viltrumita desciende sobre ${c.p.name} sin escolta. Exige demostrar si tu imperio merece su alianza… o su conquista.`,o:[
  {l:'Aceptar la prueba de fuerza',h:'Cuesta 100 créditos · continúa hacia la alianza militar',ok:()=>G.f[0].cr>=100,f:()=>{G.f[0].cr-=100;advChain(3,5);return 'Despliegas maniobras navales de fuego real. El emisario sonríe: volverá con los suyos.'}},
  {l:'Recoger muestras biológicas en secreto',h:'+130 ciencia · cierra la cadena',f:()=>{G.f[0].rp+=130;endChain('viltrum');return 'Tus médicos analizan su fisiología antes de que parta: +130 de investigación.'}}]},
 ch_viltrum_3:{t:'Legado de Viltrum (III/III)',d:c=>`La vanguardia viltrumita llega a ${c.p.name}. Reconocen el poder de tu imperio y te ofrecen un pacto definitivo.`,o:[
  {l:'Incorporar la Escuadra Viltrumita',h:'Nave única «Escuadra Viltrumita» con Omni-Man (Ofensivo) y rasgo «Legado Viltrumita»',f:c=>{endChain('viltrum');addFeat(c.p,'viltrum');renameLeg(c.p,'Viltrum');addLegendShip('vil',c.p,'Escuadra Viltrumita','Omni-Man','ofe',5);moment(`La Escuadra Viltrumita de Omni-Man se une a tu flota en ${c.p.name}.`,'g');return `Omni-Man y la Escuadra Viltrumita entran en servicio en ${c.p.name}.`}},
  {l:'Secuenciar su genoma',h:'+2 niveles de ciencia al azar y +40k población',f:c=>{endChain('viltrum');if(c.p)c.p.pop+=40;return randTech('Primer avance:')+' '+randTech('Segundo avance:')}},
  {l:'Sellar el pacto comercial',h:'+420 créditos y +80 cohesión',f:()=>{endChain('viltrum');G.f[0].cr+=420;G.f[0].coh=(G.f[0].coh||0)+80;return 'Aseguras la frontera sin ceder mando militar: +420 créditos y +80 cohesión.'}}]},
 ch_cyber_1:{t:'Luces de Night City (I/III)',d:c=>`Megacorporaciones tecnológicas han levantado torres de neón y clínicas de ciberimplantes en ${c.p.name}. La productividad se dispara, pero las calles arden.`,o:[
  {l:'Permitir la zona franca corporativa',h:'Rasgo «Metrópoli Cyberpunk» en el planeta (continúa la cadena)',f:c=>{addFeat(c.p,'nightcity');renameLeg(c.p,'Night City');advChain(2,5);return `${c.p.name} se transforma en una metrópoli cyberpunk de neón y cromo.`}},
  {l:'Imponer control estatal inmediato',h:'+120 créditos · cierra la cadena',f:()=>{G.f[0].cr+=120;endChain('cyber');return 'Frenas la expansión corporativa y recaudas 120 créditos en sanciones.'}}]},
 ch_cyber_2:{t:'Guerra en la Red (II/III)',d:c=>`Las megacorporaciones de ${c.p.name} chocan con bandas de netrunners y mercenarios aumentados. Te ofrecen acceso a su proyecto militar más letal.`,o:[
  {l:'Financiar el programa de mercenarios de élite',h:'Cuesta 140 créditos · desbloquea a Adam Smasher o Weak Kingsley',ok:()=>G.f[0].cr>=140,f:()=>{G.f[0].cr-=140;advChain(3,5);return 'Los laboratorios cibernéticos ensamblan implantes militares de grado orbital.'}},
  {l:'Comprar los datos de los netrunners',h:'+150 ciencia · cierra la cadena',f:()=>{G.f[0].rp+=150;endChain('cyber');return 'Obtienes algoritmos robados de las megacorps: +150 ciencia.'}}]},
 ch_cyber_3:{t:'Leyendas de Night City (III/III)',d:c=>`El escuadrón de asalto ciberpunk de ${c.p.name} está listo para desplegarse como tropa armada capaz de combatir y tomar planetas. Elige quién lo lidera.`,o:[
  {l:'Contratar a Adam Smasher',h:'«Escuadrón Ciberpunk» (tropa armada) liderado por Adam Smasher (Ofensivo, Élite)',f:c=>{endChain('cyber');addLegendShip('cyb',c.p,'Escuadrón Adam Smasher','Adam Smasher','ofe',8);moment(`Adam Smasher lidera tu Escuadrón Ciberpunk desde ${c.p.name}.`,'g');return `Adam Smasher entra en servicio en ${c.p.name}: combate en órbita y asalta planetas.`}},
  {l:'Reclutar a Weak Kingsley',h:'«Escuadrón Ciberpunk» (tropa armada) con Weak Kingsley (Tenaz) y +150 ciencia',f:c=>{endChain('cyber');G.f[0].rp+=150;addLegendShip('cyb',c.p,'Escuadrón Weak Kingsley','Weak Kingsley','ten',8);moment(`Weak Kingsley se une a tu flota ciberpunk en ${c.p.name}.`,'g');return `Weak Kingsley toma el mando del escuadrón en ${c.p.name} y aporta +150 ciencia.`}},
  {l:'Nacionalizar las megacorps',h:'+650 créditos y +8 fábricas en el planeta',f:c=>{endChain('cyber');G.f[0].cr+=650;if(c.p)c.p.fac+=8;return `Incautas las corporaciones de ${c.p.name}: +650 créditos y +8 fábricas.`}}]},
 ch_aot_1:{t:'Las Murallas de Paradis (I/III)',d:c=>`En ${c.p.name} conviven una isla rodeada de murallas colosales y el imperio militar de Marley. Ambos bandos observan tus naves en el cielo.`,o:[
  {l:'Establecer contacto con la isla y Marley',h:'Rasgo «Murallas de Paradis» (+50 % defensas) · continúa la cadena',f:c=>{addFeat(c.p,'paradis');renameLeg(c.p,'Paradis');advChain(2,5);return `Las murallas de ${c.p.name} refuerzan el planeta mientras negocian contigo.`}},
  {l:'Mantener solo una base de observación',h:'+100 ciencia · cierra la cadena',f:()=>{G.f[0].rp+=100;endChain('aot');return 'Catalogas su historia desde órbita sin intervenir: +100 ciencia.'}}]},
 ch_aot_2:{t:'El dilema de Marley (II/III)',d:c=>`Los generales marleyanos de ${c.p.name} ofrecen sus divisiones de choque si les entregas armamento orbital, mientras bajo las murallas despierta un poder titánico.`,o:[
  {l:'Intervenir en el conflicto',h:'Cuesta 120 créditos · decide el destino de Paradis y Marley',ok:()=>G.f[0].cr>=120,f:()=>{G.f[0].cr-=120;advChain(3,5);return 'Tus asesores bajan a la superficie. El equilibrio del planeta está en tus manos.'}},
  {l:'Vender suministros a ambos bandos',h:'+240 créditos · cierra la cadena',f:()=>{G.f[0].cr+=240;endChain('aot');return 'Sacas beneficio comercial de la tregua armada: +240 créditos.'}}]},
 ch_aot_3:{t:'El Retumbar (III/III)',d:c=>`Llega la hora decisiva en ${c.p.name}. Puedes liberar la fuerza de los Titanes hacia las estrellas, aliarte con la élite táctica o sellar la paz.`,o:[
  {l:'Despertar el Retumbar',h:'«Flota de Titanes» (tropa armada colosal) con Eren Jaeger · −15 opinión con rivales',f:c=>{endChain('aot');addLegendShip('tit',c.p,'Flota de Titanes','Eren Jaeger','ofe',8);for(const i of metAI())G.dip[i].op=Math.max(-100,G.dip[i].op-15);moment(`Despiertas la Flota de Titanes en ${c.p.name}.`,'g');return `La Flota de Titanes marcha bajo tus órdenes desde ${c.p.name}. La galaxia tiembla (−15 opinión).`}},
  {l:'Alianza táctica con Marley y la Legión',h:'Crucero de élite con Capitán Levi, +2 transportes de tropas y +250 mineral',f:c=>{endChain('aot');addLegendShip('cru',c.p,'Cuerpo de Exploración','Capitán Levi','ofe',8);addShip(0,'tro',c.p);addShip(0,'tro',c.p);c.p.ore+=250;moment(`El Capitán Levi y las tropas de Marley se suman a tu armada en ${c.p.name}.`,'g');return `El Capitán Levi lidera tu nuevo crucero junto a 2 transportes de tropas y +250 mineral.`}},
  {l:'Pacto de paz tras las murallas',h:'+140 cohesión y +180 ciencia',f:()=>{endChain('aot');G.f[0].coh=(G.f[0].coh||0)+140;G.f[0].rp+=180;return 'Pones fin a siglos de guerra en el planeta: +140 cohesión y +180 ciencia.'}}]},
 ch_kyber_1:{t:'Proyecto Estrella Kyber (I/III)',d:c=>`Tus ingenieros en ${c.p.name} hallan planos antiguos de una superarma esférica alimentada por una matriz de cristales resonantes.`,o:[
  {l:'Autorizar el proyecto secreto',h:'Inicia el desarrollo del reactor Kyber (continúa la cadena)',f:()=>{advChain(2,6);return 'Un astillero oculto comienza a calibrar las lentes de cristal.'}},
  {l:'Destruir los planos',h:'+120 cohesión · cierra la cadena',f:()=>{G.f[0].coh=(G.f[0].coh||0)+120;endChain('kyber');return 'Descartas un arma demasiado peligrosa y refuerzas la unidad imperial: +120 cohesión.'}}]},
 ch_kyber_2:{t:'Núcleo de Cristal (II/III)',d:c=>`La lente de cristal en ${c.p.name} supera las pruebas de potencia. Falta ensamblar el casco orbital definitivo.`,o:[
  {l:'Aprobar la fase final',h:'Cuesta 150 créditos y 20 cristal · prepara la botadura',ok:()=>G.f[0].cr>=150&&(G.f[0].cry||0)>=20,f:()=>{G.f[0].cr-=150;G.f[0].cry-=20;advChain(3,6);return 'El casco esférico toma forma sobre el planeta.'}},
  {l:'Aprovechar la investigación civil',h:'+180 ciencia · cierra la cadena',f:()=>{G.f[0].rp+=180;endChain('kyber');return 'Conviertes las lentes en telescopios y reactores: +180 ciencia.'}}]},
 ch_kyber_3:{t:'La Estrella Kyber está operativa (III/III)',d:c=>`La estación de combate más colosal jamás construida orbita ${c.p.name}. Solo falta la orden de activación.`,o:[
  {l:'Botar la Estrella Kyber',h:'Cuesta 400 cr y 35 cristal · nave colosal «Estrella Kyber» (850 casco, 125 ataque)',ok:()=>G.f[0].cr>=400&&(G.f[0].cry||0)>=35,f:c=>{endChain('kyber');G.f[0].cr-=400;G.f[0].cry-=35;addLegendShip('kyb',c.p,'Estrella Kyber','Gran Moff Tarkin','ofe',8);moment(`Botas la Estrella Kyber en ${c.p.name}.`,'g');return `La Estrella Kyber entra en servicio en ${c.p.name}. Ninguna defensa planetaria está a salvo.`}},
  {l:'Reconvertirla en generador estelar',h:'+600 créditos, +8 fábricas y +60 cristal',f:c=>{endChain('kyber');G.f[0].cr+=600;G.f[0].cry=(G.f[0].cry||0)+60;if(c.p)c.p.fac+=8;return 'Desmontas el superláser y multiplicas tu industria: +600 cr, +8 fábricas y +60 cristal.'}}]},
 ch_halo_1:{t:'El Anillo Sagrado (I/III)',d:c=>`Un anillo artificial de miles de kilómetros gira en silencio junto a ${c.p.name}, con atmósfera propia y torres de contención.`,o:[
  {l:'Enviar equipo de reconocimiento',h:'Explora la sala de control del Anillo (continúa la cadena)',f:()=>{advChain(2,5);return 'Tus sondas aterrizan en la cara interior del Anillo.'}},
  {l:'Declararlo zona prohibida',h:'+90 ciencia y +40 cohesión · cierra la cadena',f:()=>{G.f[0].rp+=90;G.f[0].coh=(G.f[0].coh||0)+40;endChain('halo');return 'Analizas el Anillo desde fuera sin correr riesgos: +90 ciencia y +40 cohesión.'}}]},
 ch_halo_2:{t:'Contención del Anillo (II/III)',d:c=>`El monitor del Anillo en ${c.p.name} advierte de una brecha en una cámara biológica sellada hace milenios.`,o:[
  {l:'Reforzar el sellado y tomar el control',h:'Cuesta 110 créditos · accede a la armería del Anillo',ok:()=>G.f[0].cr>=110,f:()=>{G.f[0].cr-=110;advChain(3,5);return 'Tus tropas contienen la brecha y obtienen credenciales del Monitor.'}},
  {l:'Volar la cámara desde órbita',h:'+140 ciencia · cierra la cadena',f:()=>{G.f[0].rp+=140;endChain('halo');return 'Aseguras la zona y recuperas registros parciales: +140 ciencia.'}}]},
 ch_halo_3:{t:'Herencia del Anillo (III/III)',d:c=>`La sala de control del Anillo sobre ${c.p.name} responde por fin a tus comandos.`,o:[
  {l:'Activar al Centinela del Anillo',h:'Nave única «Centinela del Anillo» con Jefe Maestro (Ofensivo) y +150 ciencia',f:c=>{endChain('halo');G.f[0].rp+=150;addLegendShip('halo',c.p,'Centinela del Anillo','Jefe Maestro','ofe',8);moment(`Activas al Centinela del Anillo en ${c.p.name}.`,'g');return `El Centinela del Anillo al mando del Jefe Maestro se une a tu flota en ${c.p.name} (+150 ciencia).`}},
  {l:'Descargar el Archivo Forerunner',h:'+2 niveles de ciencia al azar',f:()=>{endChain('halo');return randTech('Archivo I:')+' '+randTech('Archivo II:')}},
  {l:'Desmantelar sus reactores',h:'+450 créditos y +40 cristal',f:()=>{endChain('halo');G.f[0].cr+=450;G.f[0].cry=(G.f[0].cry||0)+40;return 'Recuperas materiales exóticos del Anillo: +450 créditos y +40 cristal.'}}]}};
const ANOMK=['ruinas','pecio','veta','deuterio','biosfera','baliza','cristales','criatura','colonia','jardin','socorro'];
const LEG_ANOMK=['arrakis','vegeta','cadia','pandora','ciudadela'];
const EMPK=['huelga','academia','refugiados','meteorito','boom','contrabando'];
function arrive(p,s){if(G.visited[p.id])return;
 const rev=(p.feats||[]).filter(k=>PFEATS[k]&&PFEATS[k].hid);
 G.visited[p.id]=1;
 if(s.owner===0&&rev.length)log(`Rasgo descubierto en ${p.name}: ${rev.map(k=>PFEATS[k].n).join(', ')}.`,rev.every(k=>PFEATS[k].bad)?'r':'g',p.id);
 if(s.owner===0&&typeof precArrive==='function'&&precArrive(p))return;
 if(p.owner>=0||Math.random()>(RU(s.owner)==='saq'?.75:.45)||isTuto())return;
 const legOn=G.opt.legend!=='off',done=(G.chains&&G.chains.done)||{};
 const legPool=legOn&&!isGas(p)?LEG_ANOMK.filter(k=>!done[k]):[];
 const basePool=isGas(p)?ANOMK.filter(k=>k!=='colonia'&&k!=='jardin'&&k!=='veta'):ANOMK;
 const k=legPool.length&&Math.random()<.35?legPool[Math.random()*legPool.length|0]:basePool[Math.random()*basePool.length|0];
 if(LEG_ANOMK.includes(k)){if(!G.chains)G.chains={active:null,done:{}};G.chains.done[k]=1}
 G.events.push({k,p:p.id,s:s.id});log(`Anomalía en ${p.name}: ${EV[k].t}.`,'g',p.id)}
const CHAINS=[['prec',8],['merc',12],['eco',18]];
const LEG_CHAINS=[['viltrum',10],['cyber',14],['aot',18],['halo',24],['kyber',30]];
function advChain(step,delay,pId){if(!G.chains.active)return;G.chains.active.step=step;G.chains.active.nextTurn=G.turn+delay;G.chains.active.queued=false;if(pId!=null)G.chains.active.p=pId}
function endChain(k){if(!G.chains)G.chains={active:null,done:{}};G.chains.done[k]=1;G.chains.active=null}
function stepChains(){const ch=G.chains&&G.chains.active;if(!ch||ch.queued||G.turn<ch.nextTurn)return;
 const mp=G.planets.filter(p=>p.owner===0);if(!mp.length)return;
 let pid=ch.p;
 if(ch.k==='prec'&&ch.step===2){const un=G.planets.filter(p=>p.owner<0&&!isGas(p));pid=un.length?un[Math.random()*un.length|0].id:mp[0].id;ch.p=pid}
 else if(pid==null||P(pid)==null)pid=mp[0].id;
 ch.queued=true;G.events.push({k:`ch_${ch.k}_${ch.step}`,p:pid})}
function empireEvent(){if(typeof stepSucesos==='function')stepSucesos();if(G.turn<6)return;const mp=G.planets.filter(p=>p.owner===0);if(!mp.length)return;
 const rev=mp.find(p=>stab(p)<25&&p.pop>20&&(p.revT||0)<=G.turn);
 if(rev&&!(typeof sitOn==='function'&&sitOn())&&Math.random()<.35){rev.revT=G.turn+10;G.events.push({k:'revuelta',p:rev.id});return}
 const warFoes=metAI().filter(i=>G.dip[i].state==='war');
 if(warFoes.length&&(G.stats.desTurn||0)<=G.turn&&Math.random()<.1){G.stats.desTurn=G.turn+14;G.events.push({k:'desertores',o:warFoes[Math.random()*warFoes.length|0]});return}
 if(G.chains&&!G.chains.active&&Math.random()<.16){
  // la antigua «Señal precursora» solo queda para las pruebas sin precursores.js y las partidas que ya la tenían a medias
  const base=typeof precOf==='function'?CHAINS.filter(c=>c[0]!=='prec'):CHAINS,allCh=G.opt.legend==='off'?base:[...base,...LEG_CHAINS];
  const avail=allCh.filter(([k,t])=>G.turn>=t&&!G.chains.done[k]);
  if(avail.length){const [k]=avail[Math.random()*avail.length|0];G.chains.active={k,step:1,nextTurn:G.turn,p:mp[Math.random()*mp.length|0].id,queued:false};stepChains();return}}
 if(typeof pickSuceso==='function'){pickSuceso(mp);return}
 if(Math.random()>.08)return;
 const ev={k:EMPK[Math.random()*EMPK.length|0],p:mp[Math.random()*mp.length|0].id};if(ev.k==='refugiados'){const l=metAI().map(spKey);ev.sp=l.length?l[Math.random()*l.length|0]:String(Math.random()*RACES.length|0)}
 G.events.push(ev)}

/* ---------- missions ---------- */
const MIS={
 col:{t:n=>`Coloniza ${n} planeta${n>1?'s':''} más`,m:()=>G.planets.filter(p=>p.owner===0).length,d:()=>1+(Math.random()<.5),r:()=>({cr:120})},
 exp:{t:n=>`Visita ${n} planetas nuevos`,m:()=>Object.keys(G.visited).length,d:()=>3,r:()=>({rp:60})},
 tech:{t:n=>`Completa ${n} niveles de investigación`,m:()=>Object.values(G.f[0].tech).reduce((a,b)=>a+b,0),d:()=>2,r:()=>({cr:100})},
 war:{t:n=>`Bota ${n} naves de guerra nuevas`,m:()=>G.ships.filter(s=>s.owner===0&&T[s.type].atk>0).length,d:()=>2,r:()=>({ore:150})},
 pop:{t:n=>`Aumenta tu población en ${n}k`,m:()=>Math.floor(G.planets.filter(p=>p.owner===0).reduce((a,p)=>a+p.pop,0)),d:()=>60,r:()=>({rp:80})},
 yard:{t:()=>'Construye un astillero más',m:()=>G.planets.filter(p=>p.owner===0&&p.yard).length,d:()=>1,need:()=>G.planets.filter(p=>p.owner===0).length>1,r:()=>({cr:150})},
 kill:{t:n=>`Destruye ${n} naves enemigas`,m:()=>G.stats.kills,d:()=>3,need:()=>G.dip.some(d=>d&&d.state==='war'),r:()=>({cr:200})},
 conq:{t:()=>'Conquista un planeta enemigo',m:()=>G.stats.conq,d:()=>1,need:()=>G.dip.some(d=>d&&d.state==='war'),r:()=>({cr:250,rp:80})},
 labs:{t:n=>`Construye ${n} laboratorios`,m:()=>G.planets.filter(p=>p.owner===0).reduce((a,p)=>a+p.labs,0),d:()=>8,r:()=>({rp:70})},
 met:{t:()=>'Contacta con otro imperio',m:()=>G.dip.filter(d=>d&&d.met).length,d:()=>1,need:()=>G.dip.some(d=>d&&!d.met),r:()=>({rp:50})},
 trade:{t:()=>'Firma un acuerdo comercial',m:()=>G.stats.trades||0,d:()=>1,need:()=>G.dip.some(d=>d&&d.met&&d.state==='paz'&&!d.trade),r:()=>({cr:120})},
 anom:{t:n=>`Resuelve ${n} sucesos`,m:()=>G.stats.ev,d:()=>2,r:()=>({cr:80,rp:40})}};
const rTxt=r=>[r.cr&&`+${r.cr} cr`,r.rp&&`+${r.rp} ciencia`,r.ore&&`+${r.ore} mineral`].filter(Boolean).join(' · ');
function fillMissions(){let tries=0;while(G.missions.length<3&&tries++<40){const ks=Object.keys(MIS).filter(k=>!G.missions.some(m=>m.k===k)&&(!MIS[k].need||MIS[k].need()));if(!ks.length)break;const k=ks[Math.random()*ks.length|0],M=MIS[k],n=M.d(),b=M.m();G.missions.push({k,base:b,n,goal:b+n,r:M.r()})}}
function checkMissions(){if(!G.missions)return;let done=false;
 G.missions=G.missions.filter(m=>{if(MIS[m.k].m()<m.goal)return true;const r=m.r,h=homeP();G.f[0].cr+=r.cr||0;G.f[0].rp+=r.rp||0;G.f[0].coh=(G.f[0].coh||0)+25;if(r.ore&&h)h.ore+=r.ore;G.stats.mis=(G.stats.mis||0)+1;log(`Objetivo cumplido: ${MIS[m.k].t(m.n)} (${rTxt(r)} · +25 cohesión).`,'g');done=true;return false});
 fillMissions();return done}

/* ---------- victorias y puntuación ---------- */
const VIC={
 conq:{n:'Conquista',v:'Victoria por conquista',d:'Elimina o somete como vasallos a todos los imperios rivales. Siempre activa.'},
 score:{n:'Por puntos',v:'Victoria por puntos',d:'Ten la mejor puntuación de la galaxia al llegar al límite de turnos.'}};
const techSum=o=>Object.values(G.f[o].tech).reduce((a,b)=>a+b,0);
const nameOf=o=>o===0||o<-1||(G.dip[o]&&G.dip[o].met)?empA(o):'un imperio desconocido';
const NameOf=o=>{const s=nameOf(o);return s[0].toUpperCase()+s.slice(1)};
// socios: imperios con acuerdo comercial en paz (con el jugador) o alianza (entre IAs)
function partnersOf(o){const out=[];if(o===0){for(let i=1;i<G.f.length;i++)if(G.f[i].alive&&G.dip[i]&&G.dip[i].trade&&G.dip[i].state==='paz'&&!G.dip[i].vas)out.push(i);return out}
 if(isVas(o))return out;
 if(G.f[0].alive&&G.dip[o]&&G.dip[o].trade&&G.dip[o].state==='paz')out.push(0);
 for(const x of G.f)if(x.id&&x.id!==o&&x.alive&&getAid(o,x.id)&&getAid(o,x.id).state==='ali')out.push(x.id);return out}
function baseScore(o){const f=G.f[o],ps=G.planets.filter(p=>p.owner===o);
 const r={pl:ps.length*10,pop:Math.round(ps.reduce((a,p)=>a+p.pop,0)/10),sci:techSum(o)*18,fl:Math.round(G.ships.filter(s=>s.owner===o).reduce((a,s)=>a+shSt(s).atk+s.mhp*.1,0)/4),
  eco:Math.round((ps.reduce((a,p)=>a+income(p),0)+(f.trd||0))/2),rel:(f.relics||[]).length*40,meg:ps.reduce((a,p)=>a+(p.megaDone?MEGAS[p.megaDone].uni?80:30:0),0),thr:(f.thr||0)*10,mis:o?0:(G.stats.mis||0)*5};
 r.base=r.pl+r.pop+r.sci+r.fl+r.eco+r.rel+r.meg+r.thr+r.mis;return r}
function score(o){const r=baseScore(o);r.soc=Math.round(partnersOf(o).reduce((a,i)=>a+baseScore(i).base,0)*.1);r.vas=o===0?Math.round(vassals().reduce((a,i)=>a+baseScore(i).base,0)*VAS_SC):0;r.tot=r.base+r.soc+r.vas;return r}
const ranking=()=>G.f.filter(f=>f.alive).map(f=>({o:f.id,s:score(f.id).tot})).sort((a,b)=>b.s-a.s);
function endGame(win,k,o){G.over=win?'win':'lose';G.end={k,o,t:G.turn};moment(win?(VIC[k]?VIC[k].v:'Victoria')+'.':k==='fall'?'Tu imperio cae.':`Derrota: ${nameOf(o)} ${vb(o,'gana','ganan')} la partida.`,win?'g':'r');log(win?`${VIC[k]?VIC[k].v:'Victoria'}: ${empA(0)} ${vb(0,'triunfa','triunfan')}.`:k==='fall'?'Tu imperio ha caído.':`Derrota: ${nameOf(o)} ${vb(o,'gana','ganan')} la partida.`,win?'g':'r')}
function checkVictory(){const V=G.opt.vic;
 if(!G.f[0].alive)return endGame(false,'fall',-1);
 if(G.endless)return; // tras ganar, el jugador sigue sin más condiciones de victoria
 if(G.f.slice(1).every(f=>!f.alive||isVas(f.id)))return endGame(true,'conq',0);
 if(V.score&&G.turn>G.opt.limit){const r=ranking();return endGame(r[0].o===0,'score',r[0].o)}}
const endKind=()=>(G.end||{}).k||(G.over==='win'?'conq':'fall');
function endText(){const w=G.over==='win',e=G.end||{},o=e.o,t=e.t||G.turn,me=empA(0),Me=EmpA(0);
 const nameOf=x=>empA(x),NameOf=x=>EmpA(x);
 switch(endKind()){
  case 'conq':return `${Me} ${vb(0,'ha','han')} ${G.f.slice(1).some(f=>f.alive)?'sometido':'eliminado'} a ${G.f.length>2?'todos sus rivales':'su único rival'} en ${t} turnos. La galaxia entera responde ahora ante ti.`;
  case 'dom':return w?`${Me} ${vb(0,'controla','controlan')} ${G.planets.filter(p=>p.owner===0).length} de los ${G.planets.filter(p=>!isGas(p)).length} planetas habitables en el turno ${t}. Ningún imperio puede desafiar ya tu hegemonía.`:`${NameOf(o)} ${vb(o,'controla','controlan',1)} el 50 % de los planetas habitables en el turno ${t}. Tu imperio sobrevive, pero ya no decide su destino.`;
  case 'sci':return w?`La Puerta Estelar se abre en el turno ${t}. ${Me} ${vb(0,'da','dan')} el salto a otras galaxias y ${vb(0,'deja','dejan')} atrás a sus rivales.`:`${NameOf(o)} ${vb(o,'ha','han',1)} abierto su Puerta Estelar en el turno ${t} y ${vb(o,'ha','han',1)} dado el salto a otras galaxias. Tu imperio queda atrás.`;
  case 'dip':return `Tras 20 turnos de paz, comercio y amistad, los imperios de la galaxia reconocen a ${me} como guía de una nueva federación.`;
  case 'eco':return `${Me} ${vb(0,'reúne','reúnen')} ${fmt(G.f[0].cr)} créditos en el turno ${t}. Su riqueza compra la lealtad de la galaxia entera.`;
  case 'score':{const r=ranking(),mine=(r.find(x=>x.o===0)||{s:0}).s;return w?`Al llegar el turno ${G.opt.limit}, ${me} ${vb(0,'tiene','tienen')} la mejor puntuación de la galaxia: ${fmt(mine)} puntos.`:`Al llegar el turno ${G.opt.limit}, ${nameOf(o)} te ${vb(o,'supera','superan',1)} en puntuación: ${fmt(r[0].s)} puntos contra tus ${fmt(mine)}.`}
  default:return `${Me} ${vb(0,'ha','han')} caído en el turno ${t}. Sus últimos mundos están en manos enemigas.`}}

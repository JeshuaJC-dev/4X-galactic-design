/* ---------- alerts, toasts, context menu ---------- */
function getAlerts(){const f=G.f[0],a=[];
 const ub=(G.battles||[]).filter(b=>b.unseen);
 if(ub.length)a.push({k:'bat',t:`Informe de batalla: ${ub[0].pn}${ub.length>1?' (+'+(ub.length-1)+')':''}`,c:ub[0].win===false?'b':'r',i:'warn',list:ub});
 const thr=myP().filter(p=>G.ships.some(s=>s.owner!==0&&hostile(0,s.owner)&&T[s.type].atk&&visS.has(s.id)&&Math.hypot(s.x-p.x,s.y-p.y)<=130));
 const tcut=tradeNet(0).cut;if(tcut)a.push({k:'trade',t:`${tcut} ruta${tcut>1?'s':''} comercial${tcut>1?'es':''} cortada${tcut>1?'s':''}`,c:'r',i:'warn'});
 if(thr.length)a.push({k:'thr',t:`Naves enemigas cerca de ${thr[0].name}${thr.length>1?' y '+(thr.length-1)+' más':''}`,c:'b',list:thr});
 if(scienceIdle(0))a.push({k:'res',t:'Elige una investigación',c:'r',i:'sci'});
 if(canAscend(0))a.push({k:'doc',t:'Elige tu Senda de Ascensión',c:'r',i:'doc'});
 else if(canUnlockDoc(0))a.push({k:'doc',t:'Doctrina disponible',c:'r',i:'doc'});
 if(G.council&&G.council.vote&&G.council.vote.votes[0]==null)a.push({k:'con',t:`Votación del Consejo (${G.council.vote.left} t)`,c:'r',i:'flag'});
 if(G.market&&G.market.offer)a.push({k:'mkt',t:`Mercado: ${G.market.offer.n} (${G.market.offer.left} t)`,c:'r',i:'star'});
 const col_=myS().filter(s=>s.at!=null&&s.cargo.pop>0&&P(s.at).owner<0&&!isGas(P(s.at)));if(col_.length)a.push({k:'col',t:`Puedes colonizar ${P(col_[0].at).name}`,c:'r',i:'pl',list:col_});
 const id=idleList();if(id.length)a.push({k:'idle',t:`${id.length} nave${id.length>1?'s':''} sin órdenes`,i:'ship',list:id});
 if(G.crisis&&G.crisis.active&&G.crisis.p!=null)a.unshift({k:'cri',t:`CRISIS activa: Nexo en ${P(G.crisis.p).name}`,c:'b',i:'warn',list:[P(G.crisis.p)]});
 {const x=sitAlert();if(x)a.unshift(x)}
 const uns=myP().filter(p=>stab(p)<30&&(p.rb||0)<10);if(uns.length)a.push({k:'stab',t:`Inestabilidad en ${uns[0].name}${uns.length>1?' y '+(uns.length-1)+' más':''}`,c:'b',i:'warn',list:uns});
 const y=myP().filter(p=>canBuildHere(p)&&!(p.queue&&p.queue.length)&&(!p.gov||p.spec==='astillero')&&canAfford(p,shipCost(p,'exp')));if(y.length)a.push({k:'yard',t:`${y.length} astillero${y.length>1?'s':''} libre${y.length>1?'s':''}`,i:'flag',list:y});
 return a}
function renderAlerts(){const al=getAlerts();$('#al').innerHTML=G.over?'':al.map(x=>`<button class="al ${x.c||''}${autoHot===x.k?' hot':''}" data-al="${x.k}">${ico(x.i||'warn')}${x.t}</button>`).join('');
 const eb=$('#endb');if(eb)eb.classList.toggle('ready',!G.over&&!al.some(x=>x.k==='idle'||x.k==='res'||x.k==='col'));
 const br=$('#br'),sd=$('#side');if(br&&sd)sd.style.bottom=mobile()?br.offsetHeight+10+'px':''}
function alertAct(k){if(autoHot===k)autoHot=null;const a=getAlerts().find(x=>x.k===k);if(!a)return;
 if(k==='bat'){openBattle(a.list[0].id);return}
 if(k==='res'){view='sci';render();return}
 if(k==='trade'){lensU='trade';render();return}
 if(k==='sit'){view='log';logTab='sit';render();return}
 if(k==='doc'){view='doc';render();return}
 if(k==='con'){view='dip';dipTab='con';render();return}
 if(k==='mkt'){view='mkt';render();return}
 const i=alIdx[k]=((alIdx[k]??-1)+1)%a.list.length,o=a.list[i];
 sel=k==='idle'||k==='col'?{k:'s',id:o.id}:{k:'p',id:o.id};view='sel';center(o);render()}
let toastT=[];
function toasts(list){const box=$('#toasts');toastT.forEach(clearTimeout);toastT=[];box.innerHTML='';
 const rank=l=>l.c==='r'?0:l.c==='g'?1:2;
 const filt=list.filter(l=>auto.on?l.c==='r':(l.c||l.p!=null));
 const seen=new Map();for(const l of filt){const k=l.m+'|'+l.c;if(seen.has(k))seen.get(k).n++;else seen.set(k,{l,n:1})}
 [...seen.values()].sort((a,b)=>rank(a.l)-rank(b.l)).slice(0,4).forEach(({l,n},i)=>{const b=document.createElement('button');b.className='toast '+l.c;b.textContent=l.m+(n>1?` (×${n})`:'')+(l.b!=null?' · ver informe':'');if(l.b!=null)b.dataset.bat=l.b;else if(l.p!=null)b.dataset.p=l.p;box.appendChild(b);toastT.push(setTimeout(()=>b.remove(),6500+i*600))})}
function openCtxSys(x,y,sid){const ss=movers(),S=SY(sid),c=$('#ctx');
 if(!sysKnown(sid)){const pb=primaryBody(sid),tr=trip(ss,P(pb));
  c.innerHTML=`<button data-a="ctxmove" data-id="${pb}">Enviar ${ss.length>1?'flota':'nave'} a sistema sin explorar <small class="${tr.ok?'':'bad'}">${tripTxt(tr)}</small></button>`;
 }else{
  c.innerHTML=S.pl.map(id=>{const p=P(id),tr=trip(ss,p),k=G.known[id],o=p.owner===0?0:k?k.o:-1;return `<button data-a="ctxmove" data-id="${id}">${dot(o)}${p.name}${isGas(p)?' (gas)':''} <small class="${tr.ok?'':'bad'}">${tripTxt(tr)}</small></button>`}).join('')+`<button data-a="entersys" data-id="${sid}">Ver el sistema ${S.name}</button>`}
 c.hidden=false;const w=c.offsetWidth,h=c.offsetHeight;c.style.left=Math.max(6,Math.min(cw-w-6,x+10))+'px';c.style.top=Math.max(6,Math.min(ch-h-6,y+10))+'px'}
function openCtx(x,y,pid){const ss=movers(),p=P(pid),tr=trip(ss,p),c=$('#ctx');
 c.innerHTML=`<button data-a="ctxmove" data-id="${pid}">Mover ${ss.length>1?'flota':'nave'} aquí <small class="${tr.ok?'':'bad'}">${tripTxt(tr)}</small></button><button data-sp="${pid}">Ver ${p.name}</button>`;
 c.hidden=false;const w=c.offsetWidth,h=c.offsetHeight;c.style.left=Math.max(6,Math.min(cw-w-6,x+10))+'px';c.style.top=Math.max(6,Math.min(ch-h-6,y+10))+'px'}
function closeCtx(){const c=$('#ctx');if(c)c.hidden=true}

/* ---------- actions ---------- */
// acciones a las que responde el líder: se mira cómo cambia la relación
const LACT=new Set('dgift dtrade dcancel doreb dores dscib dopen ddef dguar demb dtrib dvas dfree dally dcall dwarcb pzsign spy'.split(' '));
function act(d){OWNV++;const was=LACT.has(d.a)&&d.id!=null?leadSnap(+d.id):null;const mv=movers(),p=sel&&sel.k==='p'?P(sel.id):null,s=mv.length===1?mv[0]:null;
 if(String(d.a).startsWith('flt')&&fltAct(d,mv)){save();render();return}
 switch(d.a){
  case 'entersys':openSys(+d.id);return;
  case 'galaxy':leaveSys();return;
  case 'close':view=null;break;
  case 'cmdwide':UOPT.wide={...UOPT.wide,[view]:!cmdWide(view)};saveOpts();playSfx('click');break;
  case 'zin':zoomAt(cw/2,ch/2,1.3);return;
  case 'zout':zoomAt(cw/2,ch/2,1/1.3);return;
  case 'home':center(home());draw();drawMini();return;
  case 'b':if(p&&p.owner===0&&buildStr(p,d.k,+d.n))playSfx('build');break;
  case 'ship':if(p&&p.owner===0){const q=p.queue||[];
   if(canBuildHere(p)&&!q.length&&canAfford(p,shipCost(p,d.id))){const sh=buildShip(p,d.id);if(sh){playSfx('build');log(`${sh.name} sale del astillero de ${p.name}.`,'g',p.id)}}
   else if(queueShip(p,d.id)){playSfx('click');log(`${kName(0,d.id)} añadida a la cola de ${p.name}.`,'',p.id)}}break;
  case 'qrep':if(p&&p.owner===0&&p.lastShip){const id=p.lastShip,q=p.queue||[];
   if(canBuildHere(p)&&!q.length&&canAfford(p,shipCost(p,id))){const sh=buildShip(p,id);if(sh){playSfx('build');log(`${sh.name} sale del astillero de ${p.name}.`,'g',p.id)}}
   else if(queueShip(p,id)){playSfx('click');log(`${kName(0,id)} añadida a la cola de ${p.name}.`,'',p.id)}}break;
  case 'reinf':{const k=d.k,ref=mv[0]||home(),ys=myP().filter(q=>q.yard&&((q.queue||[]).length<8||canBuildHere(q)));
   const y=nearest(ref,ys);if(!y||!unl(0,k))break;
   if(canBuildHere(y)&&!(y.queue&&y.queue.length)&&canAfford(y,shipCost(y,k))){const sh=buildShip(y,k);if(sh){playSfx('build');log(`Refuerzo inmediato: ${sh.name} sale de ${y.name}.`,'g',y.id)}}
   else if(queueShip(y,k)){playSfx('click');log(`Refuerzo en cola: +1 ${kName(0,k)} en el astillero de ${y.name}.`,'g',y.id)}break}
  case 'find':openFind();return;
  case 'exc':if(p&&p.owner===0&&startExc(p)){playSfx('build');log(`Excavación arqueológica iniciada en ${p.name} (${EXC_TURNS} turnos).`,'g',p.id)}break;
  case 'wcls':if(p&&startWorld(p,d.k,0)){playSfx('col');log(`Empieza la obra de ${p.name}: ${WCLS[d.k].n} (${WCLS[d.k].t} t).`,'g',p.id)}break;
  case 'mega':if(p&&p.owner===0&&startMega(p,d.k)){playSfx('col');log(`Comienza el megaproyecto ${MEGAS[d.k].n} en ${p.name} (${MEGAS[d.k].t} t).`,'g',p.id);moment(`Inicias el megaproyecto ${MEGAS[d.k].n} en ${p.name}.`,'g')}break;
  case 'govpick':{const g=G.f[0].gov;if(!civicDraft)civicDraft=[...g.civics];if(civicCompatible(d.k,g))civicDraft=civicDraft.includes(d.k)?civicDraft.filter(x=>x!==d.k):[...civicDraft,d.k];break}
  case 'govreform':if(reformCivics(0,civicDraft||[]))civicDraft=null;break;
  case 'govrecruit':recruitCivil(0,d.role,d.k);break;
  case 'govdismiss':dismissCivil(0,+d.k);break;
  case 'govbranch':openBranch(0,+d.k);break;
  case 'regpol':regimeAction(0,'pol');break;
  case 'regprop':regimeAction(0,'prop');break;
  case 'regpurge':if(regimeAction(0,'purge'))moment('Ordenas una purga de disidentes.','r');break;
  case 'regdemo':if(regimeAction(0,'demo')){moment('La Dictadura da paso a la República.','g');log('Transición democrática: tu imperio vuelve a celebrar elecciones.','g')}break;
  case 'regelec':if(regimeAction(0,'junelec')){moment('La Junta militar convoca elecciones.','g');log('Los militares devuelven el poder: tu imperio pasa a ser una República.','g')}break;
  case 'right':if(setRight(0,d.k,d.r)){log(`${SPR(d.k).n}: ${tr(RIGHTS[d.r].n)}.`,d.r==='ser'?'r':'g');playSfx('click')}break;
  case 'goright':view='doc';docTab='gov';cfold['Especies y derechos']=false;cfold[tr('Especies y derechos')]=false;playSfx('click');setTimeout(()=>document.querySelector('.rgt')?.scrollIntoView({block:'center'}),60);break;
  case 'mig':G.f[0].mig=G.f[0].mig===false;playSfx('click');break;
  case 'regsubj':regimeAction(0,'subj',d.k);break;
  case 'edict':if(toggleEdict(0,d.k)){playSfx('click');const on=hasEdict(0,d.k);log(`Edicto ${on?'activado':'desactivado'}: ${EDICTS[d.k].n}.`,on?'g':'')}break;
  case 'low':if(LOAD_W[d.k]){if(!G.f[0].loadout)G.f[0].loadout={w:'laser',d:'escudo'};G.f[0].loadout.w=d.k;playSfx('click')}break;
  case 'lod':if(LOAD_D[d.k]){if(!G.f[0].loadout)G.f[0].loadout={w:'laser',d:'escudo'};G.f[0].loadout.d=d.k;playSfx('click')}break;
  case 'qdel':if(p&&p.owner===0&&p.queue)p.queue.splice(+d.i,1);break;
  case 'qclr':if(p&&p.owner===0)p.queue=[];break;
  case 'buyore':if(p&&p.owner===0&&buyOre(p,ORE_LOT)){playSfx('build');log(`Importas ${ORE_LOT} de mineral a ${p.name}.`,'g',p.id)}break;
  case 'yard':if(p&&p.owner===0&&buildYard(p)){playSfx('build');log('Nuevo astillero en '+p.name+'.','g',p.id)}break;
  case 'spec':if(p&&p.owner===0){p.spec=d.k||null;playSfx('click')}break;
  case 'gov':{const pl=d.id!=null?P(+d.id):p;if(pl&&pl.owner===0){pl.gov=!pl.gov;pl.govLast=pl.gov?'Gobernador al mando':'';playSfx('click')}break}
  case 'govres':{const v=+d.val;if(GOV_RES.includes(v)){G.f[0].govRes=v;playSfx('click')}break}
  case 'govnew':G.f[0].govNew=!G.f[0].govNew;playSfx('click');break;
  case 'govall':{const on=!!+d.val;for(const q of myP()){q.gov=on;q.govLast=on?(q.govLast||'Gobernador al mando'):''}playSfx('click');break}
  case 'mkadir':{const ma=ensureMktAuto(G.f[0]);if(ma[d.k]){ma[d.k].dir=d.val||'';ma[d.k].st='';playSfx('click')}break}
  case 'digclose':if(typeof clearDigest==='function')clearDigest();return;
  case 'digemp':if(typeof clearDigest==='function')clearDigest();view='emp';break;
  case 'diglog':if(typeof clearDigest==='function')clearDigest();view='log';break;
  case 'ub':if(p&&p.owner===0&&buildUb(p,d.k)){playSfx('build');log(`${UBLD[d.k].n} construido en ${p.name}.`,'g',p.id);if(typeof addFx==='function')addFx('pulse',p.x,p.y,UBLD[d.k].col)}break;
  case 'ubdel':if(p&&p.owner===0&&demolishUb(p,d.k)){playSfx('click');log(`${UBLD[d.k].n} demolido en ${p.name}.`,'',p.id)}break;
  case 'stahere':{const q=P(+d.id);if(q&&buildSta(q,0)){playSfx('build');log(`Puesto avanzado establecido en ${q.name}: el sistema es tuyo.`,'g',q.id);if(typeof addFx==='function')addFx('pulse',q.x,q.y,col(0))}}break;
  case 'sta':if(p&&buildSta(p,0)){playSfx('build');log(`Estación orbital construida en ${p.name}.`,'g',p.id);if(typeof addFx==='function')addFx('pulse',p.x,p.y,col(0))}break;
  case 'staup':{const sa=p&&staAt(p);if(sa&&sa.owner===0&&upSta(sa)){playSfx('build');log(`Estación de ${p.name} mejorada a nivel ${sa.slv}.`,'g',p.id)}}break;
  case 'stamod':{const sa=p&&staAt(p);if(sa&&sa.owner===0&&addMod(sa,d.k)){playSfx('build');log(`Módulo ${STAMOD[d.k].n} instalado en la estación de ${p.name}.`,'g',p.id)}}break;
  case 'clr':if(p&&p.owner===0&&startClear(p,d.k)){playSfx('build');log(`Empiezas a despejar ${OBST[d.k].n.toLowerCase()} en ${p.name}.`,'',p.id)}break;
  case 'prim':if(p&&p.owner===0&&primAct(p,d.k)){playSfx('col');log(`Decisión con los ${p.prim.n} en ${p.name}: ${PRIM_ST[p.prim.st]}.`,d.k==='exp'?'r':'g',p.id)}break;
  case 'bio':if(p&&p.owner===0){const n=BIOS[p.bio]&&BIOS[p.bio].n;if(bioAct(p,d.k)){playSfx('build');if(d.k==='est')log(`Empieza el estudio de ${n.toLowerCase()} en ${p.name}.`,'',p.id);else if(d.k==='apr')log(`Aprovechas ${n.toLowerCase()} en ${p.name}: sus ventajas se duplican.`,'g',p.id)}}break;
  case 'terra':if(p&&p.owner===0&&buildTerra(p)){playSfx('build');log('Comienza la terraformación en '+p.name+'.','g',p.id)}break;
  case 'upg':if(s&&s.at!=null&&upgradeShip(s,P(s.at))){playSfx('build');log(`${s.name} modernizada en ${P(s.at).name}.`,'g',s.at)}break;
  case 'upgall':{const pl=d.id!=null?P(+d.id):(mv.length&&mv[0].at!=null?P(mv[0].at):null);if(!pl||pl.owner!==0||!pl.yard)break;
   const list=(d.id!=null?G.ships.filter(x=>x.at===pl.id&&x.owner===0):mv).filter(x=>x.at===pl.id&&upgradeDiff(x)>0);
   let n=0;for(const x of list)if(upgradeShip(x,pl))n++;if(n){playSfx('build');log(`${n} nave${n>1?'s':''} modernizada${n>1?'s':''} en ${pl.name}.`,'g',pl.id)}break}
  case 'res':case 'sciauto':case 'scisel':case 'scitab':case 'scibr':case 'scigoal':sciDo(d);break;

  case 'perk':if(unlockPerk(0,d.tr,+d.i)){playSfx('col');log(`Doctrina adoptada: ${DOCTRINES[d.tr].perks[+d.i].n}.`,'g')}break;
  case 'asc':if(pickAsc(0,d.k)){playSfx('col');log(`Senda de Ascensión elegida: ${ASCENSIONS[d.k].n}.`,'g');moment(`Tu imperio abraza la ${ASCENSIONS[d.k].n}.`,'g')}break;
  case 'cvote':if(voteCouncil(d.k)){playSfx('click');log('Voto registrado en el Consejo Galáctico.');}break;
  case 'gocon':view='dip';dipTab='con';break;
  case 'stats':openStats();return;
  case 'find':openFind();return;
  case 'ctxmove':closeCtx();if(mv.length){orderMove(mv,+d.id);playSfx('click')}break;
  case 'cancel':for(const x of mv){x.auto=false;x.route=null;x.goal=null;x.dest=null;x.cap=null}break;
  case 'undomove':undoMove();return;
  case 'froute':if(s&&s.type==='car'){const a=+$('#fra')?.value,b=+$('#frb')?.value;if(a===b){log('El origen y el destino de la ruta deben ser planetas distintos.','r');break}if(setFreightRoute(s,a,b)){playSfx('build');log(`Ruta de mineral activada para ${s.name}: ${P(a).name} → ${P(b).name}.`,'g',a)}}break;
  case 'fswap':if(s&&s.route){setFreightRoute(s,s.route.b,s.route.a);playSfx('click')}break;
  case 'fstop':if(s&&s.route){s.route=null;s.dest=null;s.goal=null;s.cap=null;playSfx('click')}break;
  case 'post':if(POSTS[d.k]){for(const x of mv)if(T[x.type].atk>0){if(d.k==='agr')delete x.post;else x.post=d.k}playSfx('click')}break;
  case 'adm':{const w=mv.filter(x=>T[x.type].atk>0&&!x.adm).sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];if(w&&!mv.some(x=>x.adm)&&recruitAdm(w,d.k)){playSfx('col');log(`${w.adm.n} toma el mando a bordo de ${w.name} (almirante ${ADMT[d.k].n.toLowerCase()}).`,'g');moment(`Nombras al almirante ${w.adm.n}.`,'g')}break}
  case 'hold':{const on=!mv.every(x=>x.hold);for(const x of mv){x.hold=on;x.auto=false;if(on){x.route=null;x.goal=null;x.dest=null;x.cap=null}}break}
  case 'autoexp':if(s&&s.type==='exp'){s.auto=!s.auto;if(s.auto){s.hold=false;if(s.at!=null){s.dest=null;s.cap=null}autoExplore(s)}}break;
  case 'autocol':if(s&&s.type==='col'){s.auto=!s.auto;if(s.auto){s.hold=false;if(s.at!=null){s.dest=null;s.cap=null}autoColonize(s)}}break;
  case 'autocar':if(s&&s.type==='car'){s.auto=!s.auto;if(s.auto){s.route=null;s.hold=false;if(s.at!=null){s.dest=null;s.cap=null}autoFreighter(s)}}break;
  case 'mergeorb':{const g=G.gid=(G.gid||0)+1,ss=G.ships.filter(x=>x.at===+d.id&&x.owner===0&&!isSta(x)&&x.fl==null);for(const x of ss)x.grp=g;if(ss.length)sel={k:'g',ids:ss.map(x=>x.id)};view='sel';playSfx('click');break}
  case 'selall':{const ids=G.ships.filter(x=>x.at===+d.id&&x.owner===0).map(x=>x.id);if(ids.length)sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids};view='sel';break}
  case 'war':{const ids=mv.filter(x=>T[x.type].atk>0).map(x=>x.id);if(ids.length)sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids};break}
  case 'lp':if(s&&s.at!=null)take(s,P(s.at),'pop',+d.n);break;
  case 'lo':if(s&&s.at!=null)take(s,P(s.at),'ore',+d.n);break;
  case 'un':if(s&&s.at!=null){const x=xf(s);if(unload(s,P(s.at),x.col,x.coo))delete XF[s.id]}break;
  case 'buycry':if(buyCry(0,10))playSfx('click');break;
  case 'emb':if(s&&s.at!=null){P(s.at).emb=d.k||null;delete xf(s).pop}break;
  case 'xset':if(s&&s.at!=null){const pl=P(s.at),x=xf(s),f=+d.f;if(d.k==='col'){const [mn,mx]=xfCol(s);x.col=mn+Math.round((mx-mn)*f)}else if(d.k==='coo')x.coo=Math.round(s.cargo.ore*f);else x[d.k]=Math.round(xfMax(s,pl,d.k)*f)}break;
  case 'xfer':if(s&&s.at!=null){const pl=P(s.at),x=xf(s);for(const k of ['pop','ore'])if(x[k]!=null)setCargo(s,pl,k,x[k]);delete XF[s.id];playSfx('click')}break;
  case 'lead':dipSel=+d.id;confirmWar=0;playSfx('click');break;
  case 'dgift':{const i=+d.id;if(G.f[0].cr>=100){G.f[0].cr-=100;G.f[i].cr+=100;addMem(i,'Regalo diplomático',12,3);log(`Regalas 100 créditos a ${emp(i)}.`)}break}
  case 'dtrade':{const i=+d.id;if(tradeOk(i)){G.dip[i].trade=true;addMem(i,'Acuerdo comercial firmado',5,4);G.stats.trades=(G.stats.trades||0)+1;log(`Acuerdo comercial con ${emp(i)}: +15 cr por turno.`,'g')}else{G.dip[i].ask=G.turn+3;log(`${EmpA(i)} ${vb(i,'rechaza','rechazan')} el acuerdo comercial.`,'r')}break}
  case 'dcancel':{const i=+d.id;G.dip[i].trade=false;addMem(i,'Cancelaste el comercio',-12,-6);log(`Cancelas el comercio con ${emp(i)}.`);break}
  case 'doreb':{if(tradeOreBuy(+d.id))playSfx('build');break}
  case 'dores':{if(tradeOreSell(+d.id))playSfx('build');break}
  case 'dscib':{if(tradeSciBuy(+d.id))playSfx('col');break}
  case 'dopen':{if(toggleOpen(+d.id))playSfx('click');break}
  case 'ddef':{if(toggleDef(+d.id))playSfx('col');break}
  case 'dguar':{if(toggleGuar(+d.id))playSfx('click');break}
  case 'demb':{if(toggleEmb(+d.id))playSfx('alert');break}
  case 'dclaim':{if(claimEnemy(+d.id,d.k!=null?+d.k:null))playSfx('click');break}
  case 'dtrib':{const i=+d.id,dd=G.dip[i];dd.ask=G.turn+5;if(tribOk(i)){const n=100+G.turn*2,pay=Math.min(n,Math.floor(G.f[i].cr));G.f[i].cr-=pay;G.f[0].cr+=pay;addMem(i,'Tributo exigido',-20,-6);log(`${EmpA(i)} ${vb(i,'paga','pagan')} un tributo de ${pay} créditos.`,'g')}else{addMem(i,'Intento de extorsión',-15,-4);log(`${EmpA(i)} se ${vb(i,'niega','niegan')} a pagar tributo.`,'r')}break}
  case 'dwar':{const i=+d.id;confirmWar=confirmWar===i?0:i;render();return}
  case 'dwarcb':{const i=+d.id;if(!canCB(i,d.k))break;const fw=fedOf(0),ok=playerDeclareWar(i,d.k);if(!ok&&fw&&fw.laws.guerra!=='lib'){dipTab='fed';playSfx('alert')}confirmWar=0;delete PZ[i];fillMissions();break}
  case 'pz':{const i=+d.id,t=pzOf(i),k=d.k;if(k==='quo'||k==='bla'){t.base=k;t.vas=false}else if(k==='vas')t.vas=!t.vas;else if(k==='win'||k==='pay')t.rep=t.rep===k?'':k;else{const p=+k.slice(1);t.ask=t.ask.includes(p)?t.ask.filter(x=>x!==p):[...t.ask,p]}playSfx('click');render();return}
  case 'pzsign':{const i=+d.id;if(offerPeace(i,pzOf(i))){delete PZ[i];playSfx('col')}break}
  case 'dvas':{if(demandVassal(+d.id))playSfx('col');break}
  case 'dfree':{if(releaseVassal(+d.id))playSfx('click');break}
  case 'dsgslot':{const n=$('[data-dsn]');if(DSG&&n)DSG.n=n.value;DSGS=d.k;break}
  case 'dsgpick':if(DSG){const n=$('[data-dsn]');if(n)DSG.n=n.value;const k=DSGS[0],i=+DSGS.slice(2);if(d.k===''||(COMP[d.k]&&COMP[d.k].s===k&&compOk(0,d.k))){DSG[k][i]=d.k||null;const L=DSG[k].length;if(i+1<L)DSGS=k+':'+(i+1)}}break;
  case 'dsgnew':if(unl(0,d.k)){DSG=null;DSGS='w:0';dsgHull(d.k);DSG.n=T[d.k].n+' '+((G.f[0].tplN||0)+1)}break;
  case 'dsghull':if(DSG&&unl(0,d.k)){const n=$('[data-dsn]');if(n)DSG.n=n.value;dsgHull(d.k)}break;
  case 'dsgedit':{const t=tplOf(0,+d.id);if(t){dsgEdit(t);DSGS='w:0'}break}
  case 'dsgdup':{const t=tplOf(0,+d.id);if(t){dsgEdit(t);DSG.id=undefined;DSG.n=(t.n+' (copia)').slice(0,28)}break}
  case 'dsgdel':{const t=tplOf(0,+d.id);if(t&&confirm(`¿Borrar la plantilla «${t.n}»? Las naves ya construidas la conservan; se quitará de las colas de los astilleros.`)){delTpl(0,t.id);if(DSG&&DSG.id===t.id)DSG=null;log(`Plantilla «${t.n}» borrada.`)}break}
  case 'dsgsave':if(DSG){const n=$('[data-dsn]');if(n)DSG.n=n.value;const t=saveTpl(0,DSG);if(t){playSfx('build');log(`Plantilla «${t.n}» guardada.`+(G.ships.some(s=>s.owner===0&&s.ds&&s.ds.tid===t.id&&dsOld(s))?' Moderniza sus naves en un astillero para aplicar los cambios.':''),'g');DSG=null}}break;
  case 'dsgcancel':DSG=null;break;
  case 'obuild':{const id=+d.id,S=SY(Math.floor(id/10));if(buildOb(0,S.id,id%10)){playSfx('build');log(`Estación de extracción construida en el ${SOBJ[S.ob[id%10].k].n.toLowerCase()} de ${S.name}: ${yTxt(obYield(0,S.ob[id%10].k))} por turno.`,'g')}break}
  case 'land':{const pl=P(+d.id);if(pl&&landTroops(pl,0)){playSfx('bat');if(typeof addFx==='function')addFx('bat',pl.x,pl.y,col(0),col(pl.owner))}break}
  case 'landgo':openDes(+d.id);break;
  case 'legdown':{const s=G.ships.find(x=>x.id===+d.id);if(s&&s.owner===0){s.noland=s.noland?0:1;playSfx('click')}break}
  case 'garinf':{const pl=P(+d.id);if(pl&&reinforce(pl))playSfx('build');break}
  case 'dally':{const i=+d.id;if(makeAlly(i))playSfx('col');break}
  case 'fedtype':FEDK=d.k;break;
  case 'fedfound':{if(fedFound(FEDK,+d.id))playSfx('col');break}
  case 'fedask':{const fd=G.feds.find(f=>f.id===+d.id);playSfx(fedAsk(fd)?'col':'alert');break}
  case 'fedopen':fedOpen=fedOpen===d.k?null:d.k;break;
  case 'fedlaw':case 'fedadd':case 'fedkick':{fedOpen=null;playSfx(fedPropose(fedOf(0),d.a.slice(3),d.a==='fedlaw'?d.k:+d.k,0)?'col':'alert');break}
  case 'fedsup':{const fd=fedOf(0);if(fd)fd.end=+d.id;break}
  case 'fedgo':{const l=fedFleet(fedOf(0));if(l.length){sel=l.length>1?{k:'g',ids:l.map(s=>s.id)}:{k:'s',id:l[0].id};view='sel';center(l[0])}break}
  case 'fedleave':if(fedOut!==G.turn)fedOut=G.turn;else{fedOut=0;fedLeave(0);playSfx('alert')}break;
  case 'dcall':{if(callAlly(+d.id,+d.k))playSfx('alert');break}
  case 'spy':{if(runSpyOp(+d.id,d.k))playSfx('click');break}
  case 'buymkt':{if(buyMarket())playSfx('col');break}
  case 'mktbuy':{const n=+d.n;if(mktBuy(d.k,n,d.k==='ore'?mktPid:null)){playSfx('build');log(`Mercado galáctico: compras ${n} de ${d.k==='cry'?'cristal':'mineral'}.`,'g')}break}
  case 'mktsell':{const n=+d.n,g=mktSell(d.k,n,d.k==='ore'?mktPid:null);if(g){playSfx('click');log(`Mercado galáctico: vendes ${n} de ${d.k==='cry'?'cristal':'mineral'} por +${g} cr.`,'g')}break}
  case 'renp':{const pl=P(+d.id);if(pl&&pl.owner===0){const n=prompt('Nuevo nombre del planeta:',pl.name);if(n&&n.trim())pl.name=n.trim().slice(0,24)}break}
  case 'rens':{const sh=G.ships.find(x=>x.id===+d.id);if(sh&&sh.owner===0){const n=prompt('Nuevo nombre de la nave:',sh.name);if(n&&n.trim())sh.name=n.trim().slice(0,24)}break}
  case 'presend':if(preSend())playSfx('click');break;
  case 'prefire':if(preFire(+d.id))playSfx('alert');break;
  case 'sitaim':case 'sitmid':case 'sitreb':case 'sitloan':case 'sitcon':case 'sitgo':if(sitDo(d))playSfx('click');break;
  case 'megdo':case 'megact':if(megDo(d))playSfx('click');break;
  case 'prgo':case 'prsize':case 'prask':case 'prlend':case 'prtake':case 'prpay':case 'prstop':if(loanDo(d))playSfx('click');break;
  case 'cotab':case 'cosel':case 'cobuy':case 'cosell':case 'cofav':case 'cocut':case 'codoor':case 'cogo':case 'coask':case 'conatq':case 'conat':if(corpDo(d))playSfx(d.a==='cobuy'?'build':'click');break;
  case 'ptruce':if(G.f[0].cr>=120&&G.pirates){G.f[0].cr-=120;G.pirates.truce=G.turn+15;log('Pagas 120 créditos de peaje a los piratas: tregua de 15 turnos.','g')}break;
  default:return}
 if(was)leadReact(+d.id,was);
 if(!String(d.a).startsWith('dwar'))confirmWar=0;checkMissions();
 save();render()}


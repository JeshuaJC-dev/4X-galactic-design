/* ---------- render ---------- */
const CMD_VIEWS=new Set(['emp','sci','doc','dip','mkt','flt','dsg','log','vic']);
const NCAT={sci:'#4fd8ef',col:'#4fe896',gov:'#2ec4a6',dip:'#f0b44c',mkt:'#ff9f43',war:'#ff645a'};
function render(){senDirty=true;syncLens();
 document.documentElement.style.setProperty('--ac',col(0));
 renderTop();renderRail();renderOutl();renderSide();renderNotifs();if(typeof renderDigest==='function')renderDigest();renderAlerts();renderLens();draw();drawMini();
 renderAuto();tutoTick();checkAch();$('#endb').disabled=!!G.over;$('#endt2').textContent='Turno '+G.turn+(G.over?' · partida terminada':'');
}
function navItems(){const f=G.f[0],noRes=scienceIdle(0);
 const docOk=canUnlockDoc(0)||canAscend(0);
 const wars=G.dip.filter(d=>d&&d.state==='war').length,cv=G.council&&G.council.vote&&G.council.vote.votes[0]==null;
 const cri=(G.crisis&&G.crisis.active)||midOn(),bat=(G.battles||[]).some(b=>b.t>=G.turn-1&&!b.seen);
 return [
  ['emp','pl','Imperio y sectores','Imperio y colonias (tecla '+kn('emp')+')',''],
  ['sci','sci','Ciencia','Ciencia y doctrina táctica (tecla '+kn('sci')+')',noRes?'r':''],
  ['doc','doc','Doctrinas','Doctrinas, Edictos y Reliquias (tecla '+kn('doc')+')',docOk?'c':''],
  ['dip','flag','Diplomacia','Diplomacia y Consejo Galáctico (tecla '+kn('dip')+')',wars?'r':cv?'w':''],
  ['mkt','mkt','Mercado','Mercado galáctico y comercio mensual (tecla '+kn('mkt')+')',G.market&&G.market.offer?'w':''],
  ['flt','flt','Flotas','Gestor de flotas (tecla '+kn('flt')+')',''],
  ['dsg','ship','Diseñador','Diseñador de naves: plantillas de naves de guerra (tecla '+kn('dsg')+')',''],
  ['log','turn','Diario','Diario de situaciones y registro (tecla '+kn('log')+')',cri?'r':bat?'w':''],
  ['vic','star','Victoria y objetivos','Victoria, objetivos y gráficas (tecla '+kn('vic')+')','']];}
function renderRail(){const r=$('#rail');if(!r)return;
 r.innerHTML=navItems().map(([k,ic,,ti,dt])=>`<button data-nav="${k}" class="${view===k?'on':''}" title="${ti}" aria-label="${ti}">${sico(ic)}${dt?`<span class="rdot${dt==='c'?'':' '+dt}"></span>`:''}</button>`).join('')+
  `<span class="rsep"></span><button data-a="find" title="Buscador galáctico (Ctrl+F)" aria-label="Buscador galáctico">${sico('find')}</button>`;
}
function renderNotifs(){const box=$('#notifs');if(!box)return;
 const list=(G&&Array.isArray(G.notifs))?G.notifs.filter(n=>G.turn<n.exp):[];
 box.innerHTML=list.map(n=>`<div class="npill" style="--nc:${NCAT[n.cat]||'var(--ac)'}"><button class="ngo" data-nf="${n.id}" title="${escH(n.title+(n.sub?' · '+n.sub:''))}"><span class="nic">${sico(n.ic||'star')}</span><span class="ntx"><b>${escH(n.title)}${n.cnt>1?' ×'+n.cnt:''}</b><small>${escH(n.sub||('T'+n.t))}</small></span></button><button class="nx" data-nfx="${n.id}" aria-label="Descartar aviso">×</button></div>`).join('')}
function renderTop(){const f=G.f[0],mp=myP(),rp=rpOf(0),sum=k=>mp.reduce((a,p)=>a+p[k],0);
 const tc=$('#tcrest');if(tc){tc.innerHTML=emblem(f.race,20);tc.style.borderColor=col(0);tc.title=RC(0).emp+' · Imperio (tecla '+kn('emp')+')'}
 const ot=$('#oturn');if(ot)ot.textContent=(isIron()?'⛨ HIERRO · ':'')+'T'+G.turn;
 const inc=mp.reduce((a,p)=>a+income(p),0)+tradeNet(0).tot,upk=upkeep(0),mka=estMktAuto(0),net=inc-upk+mka+branchIncome(0)+corpCr(0)+debCr(0)-civilUpkeep(0),oreR=mp.reduce((a,p)=>a+oreProd(p),0);
 const sciRates=scienceProduction(0),rs=Object.keys(TECH).map(k=>`<span style="color:${TC[k]}">${sico(k)}${fmt(sciRates[k])}</span>`).join(' · ');
 $('#res').innerHTML=
 `<button class="chip${view==='emp'?' on':''}" data-v="emp" data-tt="cr">${ico('cr')}<b>${fmt(f.cr)}</b><em${net<0?' class="bad"':''}>${net<0?'−':'+'}${fmt(Math.abs(net))}</em></button>`+
 `<button class="chip${view==='sci'?' on':''}" data-v="sci" data-tt="sci">${ico('sci')}<b>+${fmt(rp)}</b><span>${rs}</span></button>`+
 (()=>{const r=ranking(),i=r.findIndex(x=>x.o===0);return `<button class="chip${view==='vic'?' on':''}" data-v="vic" data-tt="score">${ico('star')}<b>${fmt(i>=0?r[i].s:0)}</b><span>${i+1}.º/${r.length}</span></button>`})()+
 `<button class="chip" data-v="emp" data-tt="pop">${ico('pop')}<b>${fmt(sum('pop'))}k</b></button>`+
 `<button class="chip" data-v="emp" data-tt="ore">${ico('ore')}<b>${fmt(sum('ore'))}</b><em>+${fmt(oreR)}</em></button>`+
 `<button class="chip" data-v="emp" data-tt="cry">${ico('cry')}<b>${fmt(f.cry||0)}</b><em>+${fmt(cryRate(0))}</em></button>`+
 `<button class="chip" data-v="emp" data-tt="gas">${ico('gas')}<b>${fmt(f.gas||0)}</b><em>+${fmt(gasRate(0))}</em></button>`+
 `<button class="chip" data-v="emp" data-tt="mo">${ico('mo')}<b>${fmt(f.mo||0)}</b><em>+${fmt(moRate(0))}</em></button>`+
 `<button class="chip" data-v="emp" data-tt="fleet">${ico('pl')}<b>${mp.length}</b>${ico('ship')}<b${myS().length>navCap(0)?' class="bad"':''}>${myS().length}/${navCap(0)}</b></button>`+
 `<button class="chip${view==='doc'?' on':''}" data-v="doc" data-tt="coh">${ico('doc')}<b>${fmt(f.coh||0)}</b>${canAscend(0)||canUnlockDoc(0)?'<em title="Disponible">●</em>':''}</button>`+
 `<button class="chip${view==='dip'?' on':''}" data-v="dip" title="Relaciones con otros imperios y Consejo Galáctico" aria-label="Diplomacia">${ico('flag')}<b class="lbl">Diplomacia</b>${(()=>{const w=G.dip.filter(d=>d&&d.state==='war').length,cv=G.council&&G.council.vote&&G.council.vote.votes[0]==null;return w?`<em class="n">${w} guerra${w>1?'s':''}</em>`:cv?'<em>voto</em>':''})()}</button>`+
 `<button class="chip${view==='mkt'?' on':''}" data-v="mkt" title="Mercado galáctico, precios y red comercial" aria-label="Mercado">${ico('mkt')}<b class="lbl">Mercado</b>${G.market&&G.market.offer?'<em>oferta</em>':''}</button>`+
 `<button class="chip${view==='log'?' on':''}" data-v="log" title="Diario de situaciones y registro" aria-label="Registro">${ico('turn')}<b class="lbl">Registro</b></button>`;
}
function renderOutl(){$('#outl').hidden=!outl;if(!outl)return;
 const ps=myP().sort((a,b)=>b.pop-a.pop),ss=myS(),ids=selIds();
 const oh=(k,t,r)=>`<button class="oh" data-fold="${k}" aria-expanded="${!fold[k]}"><span><span class="chv">${fold[k]?'▸':'▾'}</span>${t}</span><span>${r}</span></button>`;
 const pr_=p=>{const upg=p.yard&&ss.some(s=>s.at===p.id&&upgradeDiff(s)>0),st_=stab(p);
  const bdg=(p.gov?'<span style="color:var(--ac)" title="Gobernador activo">⚙</span>':'')+(st_<40?'<span class="bad" title="Estabilidad baja">!</span>':'')+(p.exc||p.mega?'<span style="color:#f4c14e" title="Proyecto en curso">★</span>':'')+(p.terra?'<span class="good" title="Terraformando">✦</span>':'')+(upg?'<span class="good" title="Naves listas para modernizar">↑</span>':'')+(p.yard&&(p.queue&&p.queue.length)?`<span style="color:var(--ac)" title="En cola: ${p.queue.length}">Q${p.queue.length}</span>`:canBuildHere(p)?'<em title="Astillero libre">'+ico('ship')+'</em>':'');
  return `<button class="ol${sel&&sel.k==='p'&&sel.id===p.id?' on':''}" data-sp="${p.id}"><span class="nm">${dot(0)}${p.name}${p.spec?`<span class="sdot" style="background:${SPECS[p.spec].col}" title="Enfoque: ${SPECS[p.spec].n}"></span>`:''}</span><span class="mt">${bdg}${fmt(p.pop)}k</span></button>`};
 const sr=s=>`<button class="ol${ids.includes(s.id)?' on':''}" data-ss="${s.id}"><span class="nm">${shipSvg(s.type,col(0),18)}${ctag(s.type)}${s.name}</span><span class="mt">${s.dest!=null?(s.auto||s.route?'<span style="color:var(--ac)">auto</span> · ':'')+'→ '+P(s.dest).name+' · '+etaS(s)+'t':s.route?'<span style="color:var(--ac)">ruta auto</span>':s.auto?`<span style="color:var(--ac)">${s.type==='col'?'colonizando':'explorando'}</span>`:onGuard(s)?'en guardia':'<em>sin órdenes</em>'}</span></button>`;
 // Civiles en filas individuales; naves de guerra agrupadas por órbita o destino
 const civ=ss.filter(s=>!T[s.type].atk&&s.fl==null).sort((a,b)=>(a.dest==null&&!onGuard(a)&&!a.auto&&!a.route?0:1)-(b.dest==null&&!onGuard(b)&&!b.auto&&!b.route?0:1));
 const wMap=new Map();
 for(const s of ss.filter(x=>T[x.type].atk&&x.fl==null)){const k=s.at!=null?'p'+s.at+'|'+(s.dest??''):'d'+(s.dest??'x');if(!wMap.has(k))wMap.set(k,[]);wMap.get(k).push(s)}
 const warRows=[...wMap.values()].sort((a,b)=>(a.some(s=>s.dest==null&&!onGuard(s))?0:1)-(b.some(s=>s.dest==null&&!onGuard(s))?0:1)||b.length-a.length).map(arr=>{
  if(arr.length===1)return sr(arr[0]);
  const best=arr.slice().sort((a,b)=>T[b.type].hp-T[a.type].hp)[0],gids=arr.map(s=>s.id),on=ids.length===gids.length&&gids.every(i=>ids.includes(i));
  const s0=arr[0],idN=arr.filter(s=>s.dest==null&&!onGuard(s)).length,dsh=arr.find(s=>s.dest!=null);
  const stTxt=dsh?'→ '+P(dsh.dest).name+' · '+etaS(dsh)+'t':idN?`<em>${idN} sin órd.</em>`:'en guardia';
  const loc=s0.at!=null?' · '+P(s0.at).name:'';
  return `<button class="ol${on?' on':''}" data-sg="${gids.join(',')}"><span class="nm">${shipSvg(best.type,col(0),18)}Flota (${arr.length})${compTags(arr,2)}<small style="color:var(--dim)">${loc}</small></span><span class="mt">${stTxt}</span></button>`});
 const plBody=fold.pl?'':ps.map(pr_).join('');
 const flBody=fold.fl?'':(fltRows(ids)+civ.map(sr).join('')+warRows.join('')||'<p class="note" style="padding:0 8px">Sin naves.</p>');
 $('#ol').innerHTML=`<button class="ofind" data-a="find"><span>Buscar planeta o flota…</span><kbd>Ctrl+F</kbd></button>`+oh('pl','Planetas',ps.length)+plBody+oh('fl','Flotas y naves',ss.length)+flBody}
const viewKey=()=>view+(view==='sel'&&sel?sel.k+(sel.k==='g'?sel.ids.join():sel.id)+(sel.k==='p'?plTab:''):view==='dip'?dipTab:view==='doc'?docTab:view==='log'?logTab:view==='mkt'?mktTab:'');
// ancho de cada sección: compacto por defecto, salvo las que comparan muchas cosas; se recuerda en las opciones
const cmdWide=v=>UOPT.wide?.[v]??(v==='sci'||v==='dsg');
// apartados plegables de Gobierno: en el panel compacto solo empieza abierta la identidad
const cfold={};
function foldGov(cb){let i=0;for(const h of cb.querySelectorAll('h3')){const k=h.textContent.replace(/[·\d/].*/,'').trim(),first=!i++;h.classList.add('cfh');h.dataset.cf=k;h.tabIndex=0;h.setAttribute('role','button');
 const c=cfold[k]??(!first&&!cmdWide('doc')&&!mobile());h.classList.toggle('cf0',c);h.setAttribute('aria-expanded',!c);
 for(let n=h.nextElementSibling;n&&n.tagName!=='H3'&&!n.querySelector('h3');n=n.nextElementSibling)n.classList.toggle('cfx',c)}}
function renderSide(){const cmd=$('#cmd'),side=$('#side');
 if(view==='sel'){if(cmd)cmd.hidden=true;let h='';
  if(sel&&sel.k==='o'){const S=SY(Math.floor(sel.id/10));h=S&&S.ob&&S.ob[sel.id%10]?obHTML(S,sel.id%10):''}else if(sel&&sel.k==='p')h=planetHTML(P(sel.id));else{const ss=selShips();h=ss.length===1?shipHTML(ss[0]):ss.length?groupHTML(ss):''}
  if(!h){view=null;side.hidden=true;return}
  side.hidden=false;const pane=$('#pane'),k=viewKey(),keep=pane.dataset.k===k?pane.scrollTop:0;pane.innerHTML=h;pane.scrollTop=keep;pane.dataset.k=k;return}
 side.hidden=true;
 if(!view||!CMD_VIEWS.has(view)){if(cmd)cmd.hidden=true;return}
 let h='';
 if(view==='emp')h=empHTML();else if(view==='sci')h=sciHTML();else if(view==='doc')h=docHTML();else if(view==='log')h=logHTML();else if(view==='dip')h=dipHTML();else if(view==='mkt')h=marketHTML();else if(view==='flt')h=fltHTML();else if(view==='dsg')h=dsgHTML();else if(view==='vic')h=vicHTML();
 if(!cmd)return;cmd.hidden=false;
 $('#cmdnav').innerHTML=navItems().map(([k,ic,lb,ti,dt])=>`<button data-nav="${k}" class="${view===k?'on':''}" title="${ti}">${sico(ic)}<span>${lb}</span>${dt?`<i class="cdot${dt==='c'?'':' '+dt}"></i>`:''}</button>`).join('');
 const ni=navItems().find(x=>x[0]===view),w=cmdWide(view),bw=$('#cmdw');cmd.classList.toggle('wide',w);$('#cmdt').innerHTML=ni?sico(ni[1])+`<span>${ni[2]}</span>`:'';
 bw.innerHTML=`<svg class="i" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${w?'M13 3v10M10 8H3M6 5L3 8l3 3':'M3 3v10M6 8h7M10 5l3 3-3 3'}"/></svg>`;bw.title=w?'Reducir panel':'Ampliar panel';bw.setAttribute('aria-label',bw.title);
 const cb=$('#cmdb'),k=viewKey(),keep=cb.dataset.k===k?cb.scrollTop:0;cb.dataset.view=view;cb.innerHTML=h;if(view==='doc'&&docTab==='gov')foldGov(cb);cb.scrollTop=keep;cb.dataset.k=k}
const RESC={ore:'#e8c37a',fuel:'#6fd0ff'};
const swc=c=>`<i style="background:${c}"></i>`;
/* modos del mapa: el jugador puede fijar uno (lensU); si no, el mapa elige el que ayuda a lo que está haciendo (lensAuto) */
let lensU=null,lensCtx='',lensMute=false;
const LENS=[['pol','Mapa','Fronteras de cada imperio'],['hab','Clima','Dónde puede vivir tu especie'],['res','Recursos','Vetas de mineral'],['dip','Diplomacia','Amigos, enemigos y amenazas'],['feat','Rasgos','Hallazgos, peligros y agujeros de gusano'],['trade','Comercio','Rutas comerciales']];
function lensAuto(){if(UOPT.alens===false)return null;if(view==='dip')return 'dip';if(view==='mkt')return 'trade';
 if(view==='sel'&&sel&&(sel.k==='s'||sel.k==='g')){const l=selShips();if(l.length&&l.every(s=>s.type==='col'))return 'hab';if(l.length&&l.every(s=>s.type==='car'))return 'res'}return null}
function syncLens(){const a=lensAuto(),c=a||'';if(c!==lensCtx){lensCtx=c;lensMute=false}lens=lensU||(a&&!lensMute?a:'pol')}
// pulsar el modo activo lo apaga; pulsar otro lo deja fijo
function pickLens(k){if(k===lens||k==='pol'){lensU=null;lensMute=true}else lensU=k;render()}
function renderLens(){const au=!lensU&&lens!=='pol',cur=LENS.find(x=>x[0]===lens);
 $('#lens').innerHTML=LENS.map(([k,n,d],i)=>`<button data-lens="${k}" class="${au&&lens===k?'au':''}" aria-pressed="${lens===k}" aria-label="${tr(n)}" title="${tr(n)}: ${tr(d)} (${kn('l'+(i+1))})">${sico('l'+k)}<span>${n}</span></button>`).join('');
 const lg=$('#lleg');lg.hidden=lens==='pol';
 lg.innerHTML=(lens==='pol'?'':`<b class="lgt">${sico('l'+lens)}<span>${cur[1]}</span>${au?`<em>${tr('automático')}</em>`:''}</b>`)+(lens==='res'?`<span style="color:${RESC.ore}">${ico('ore')}Mineral</span><small>Veta de mineral de cada planeta</small>`
  :lens==='hab'?`<span>${swc('#7be08f')}Buena</span><span>${swc('#f4c14e')}Media</span><span>${swc('#ff7b6b')}Mala</span><small>Habitabilidad para tu especie</small>`
  :lens==='dip'?`<span>${swc(col(0))}Tuyo</span><span>${swc('#7be08f')}Paz</span>${fedOf(0)?`<span>${swc('#7fa8ff')}Federación</span>`:''}<span>${swc('#ff6b5b')}Guerra</span><span>${swc('#ff9340')}Piratas</span><span>${swc('#d95bff')}Bestias</span><small>Relaciones diplomáticas y amenazas</small>`
  :lens==='trade'&&view==='mkt'&&mktTab==='co'?`<small>${tr('Rutas de las compañías entre sus filiales y su sede.')}</small>`
  :lens==='trade'?(()=>{const tn=tradeNet(0),lu=G.f[0].logUsed||0,lc=logCap(0);return `<span>${swc(col(0))}Ruta</span><span>${swc('#ff6b5b')}Cortada</span><span>${swc('#f4c14e')}Centro</span><small>+${fmt(tn.tot)} cr/turno${tn.mult>1?` (×${tn.mult.toFixed(1)})`:''}${tn.cut?` · ${tn.cut} cortada${tn.cut>1?'s':''}`:''}. Red logística: ${Math.round(lu)}/${lc} min/t. Alcance ${TRADE_R}.</small>`})()
  :lens==='feat'?`<span>${swc('#7be08f')}Benéfico</span><span>${swc('#ff7b6b')}Hostil</span><span>${swc('#f4c14e')}Oculto</span><span>${swc('#b68cff')}Gusano</span><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#7be08f;margin-right:4px"></i>Biosfera</span><span><i style="display:inline-block;width:7px;height:7px;background:#ff7b6b;margin-right:4px"></i>Obstáculo</span><small>Rasgos planetarios, nebulosas y agujeros de gusano</small>`:'')}

function yields(p){return `<div class="yl"><span title="Créditos por turno">${ico('cr')}+${income(p).toFixed(0)}</span><span title="Investigación por turno">${ico('sci')}+${research(p).toFixed(0)}</span><span title="Mineral por turno${p.dOre<=0&&p.mines>0?' (extracción profunda 30 %)':''}">${ico('ore')}+${oreProd(p).toFixed(0)}</span></div>`}
function featBadges(p){const pt=PTYPES[p.ptype],kf=knownFeats(p),hf=hiddenFeats(p),wp=wormPair(p.id);
 let b=`<div class="badges"><span class="bdg" title="${pt.d}"><b>${pt.n}</b> <small>${p.wc==='habitat'?'rico en cristal':pt.d}</small></span>`;
 if(p.wc)b+=`<span class="bdg" style="border-color:${WCLS[p.wc].col}88;color:${WCLS[p.wc].col}" title="${WCLS[p.wc].d}"><b>${WCLS[p.wc].n}</b></span>`;
 for(const k of kf){const f=PFEATS[k];b+=`<span class="bdg ${f.bad?'bad':'good'}" title="${f.d}"><b>${f.n}</b> <small>${f.d}</small></span>`}
 if(wp!=null)b+=`<span class="bdg" style="border-color:rgba(182,140,255,.55);color:#cfaeff"><b>Agujero de gusano</b> <small>→ ${P(wp).name} (salto en 1 t)</small></span>`;
 if(p.prim&&(p.owner===0||G.visited[p.id]))b+=`<span class="bdg" style="border-color:#7be08f;color:#7be08f"><b>Nativos: ${p.prim.n}</b> <small>${p.prim.era} · ${PRIM_ST[p.prim.st]}</small></span>`;
 if(surfKnown(p)){if(p.bio)b+=`<span class="bdg" style="border-color:${BIOS[p.bio].col}88;color:${BIOS[p.bio].col}" title="${BIOS[p.bio].d}"><b>${BIOS[p.bio].n}</b> <small>${bioFx(p)}</small></span>`;
  for(const k of p.obs||[])b+=`<span class="bdg bad" title="${OBST[k].d}"><b>${OBST[k].n}</b> <small>obstáculo · −${OBS_POP*100} % pob. máx. · −${OBS_CAP*100} % edificios</small></span>`}
 if(hf.length)b+=`<span class="bdg hid">? ${hf.length} rasgo${hf.length>1?'s':''} sin estudiar</span>`;
 return b+'</div>'}
const FXN={mine:'minería',grow:'crecimiento',tax:'ingresos',def:'defensas',sci:'ciencia',pop:'pob. máx.',fac:'fábricas',fuel:'combustible'};
function bioFx(p,k=p.bio,st=p.bioSt){const bi=BIOS[k],q={bio:k,bioSt:st};const out=Object.keys(bi.b).map(x=>{const v=Math.round((bioMult(q,x)-1)*100);return `${v>0?'+':'−'}${Math.abs(v)} % ${FXN[x]}`});
 const s=bioMult(q,'st');if(s)out.push(`${s>0?'+':'−'}${Math.abs(s)} estabilidad`);return out.join(' · ')}
function tradeLine(p){const tn=tradeNet(0),r=tn.routes.find(x=>x.src===p),hb=tn.hubs.find(h=>h.p===p);if(!r)return '';
 const t=hb?`Centro comercial: recoge <b>+${fmt(hb.v)} cr/turno</b> de ${tn.routes.filter(x=>x.hub===hb&&!x.cut).length} planeta(s).`:r.cut?`<span class="bad">Ruta comercial cortada</span> hacia ${r.hub.p.name}: hay naves hostiles en el camino (${r.v.toFixed(1)} cr/turno perdidos).`:r.hub?`Comercio: +${r.v.toFixed(1)} cr/turno hacia ${r.hub.p.name}.`:`Sin red comercial: está a más de ${TRADE_R} de tu capital y de cualquier Lonja.`;
 return `<p class="note" style="margin:8px 0 0">${t} <button class="lnk" data-lens="trade">Ver lente Comercio</button></p>`}
function staHTML(p){const sa=staAt(p),cst=c=>costH(c,p);
 if(sa&&sa.owner!==0){if(!visS.has(sa.id)&&!inR.has(p.id))return '';const x=shSt(sa);
  return `<h3>Estación orbital</h3><div class="tile sta"><b>${dot(sa.owner)}Estación de ${emp(sa.owner)} · nivel ${sa.slv}</b><small>Casco ${Math.ceil(sa.hp)}/${sa.mhp} · ataque ${x.atk}${sa.mods.length?' · '+sa.mods.map(k=>STAMOD[k].n).join(', '):''}${p.owner<0?' · reclama el sistema: nadie más puede colonizarlo':''}</small></div>`}
 if(sa){const x=shSt(sa),L=sa.slv,nx=STA_UP[L+1],uw=staUpWhy(sa);
  let h=`<h3>Estación orbital · nivel ${L}</h3><div class="tile sta"><div class="kv"><div><small>Casco</small><b>${Math.ceil(sa.hp)}/${sa.mhp}</b></div><div><small>Ataque</small><b>${x.atk}</b></div><div><small>Sensores</small><b>${Math.round(x.scan)}</b></div><div><small>Módulos</small><b>${sa.mods.length}/${L}</b></div></div>`;
  if(sa.mods.length)h+=`<div class="mods">${sa.mods.map(k=>`<span class="bdg good" title="${STAMOD[k].d}"><b>${STAMOD[k].n}</b> <small>${STAMOD[k].d}</small></span>`).join('')}</div>`;
  const free=Object.keys(STAMOD).filter(k=>!sa.mods.includes(k));
  if(free.length&&sa.mods.length<L)h+=`<small>Añade un módulo (${cst(staPay(p,0,STA_MOD))}):</small><div class="btns">${free.map(k=>{const w=modWhy(sa,k);return `<button data-a="stamod" data-k="${k}" ${w?'disabled':''} title="${w||STAMOD[k].d}">${STAMOD[k].n}</button>`}).join('')}</div>`;
  if(nx)h+=`<div class="btns"><button data-a="staup" ${uw?'disabled':''}>${uw&&uw!=='Faltan recursos'?uw:`Mejorar a nivel ${L+1} · ${cst(staPay(p,0,nx))}`}</button></div><small class="note">Cada nivel suma casco, ataque y un hueco de módulo.</small>`;
  return h+'</div>'}
 if(!(p.owner===0||(p.owner<0&&G.ships.some(s=>s.at===p.id&&s.owner===0&&!isSta(s)))))return '';
 const w=staWhy(p,0),c=staPay(p,0,STA_UP[1]);
 return `<h3>Estación orbital</h3><div class="tile sta"><b>Construir estación orbital</b><small>${p.owner===0?'Es una base fija en órbita: dispara a los enemigos que ataquen el planeta (casco 180, ataque 10 en nivel 1), amplía tus sensores, y admite módulos: Baterías (más daño y casco), Muelle (repara naves), Radar o Lonja (comercio). Paga mantenimiento cada turno y no puede moverse.':'Puesto avanzado: reclama el sistema (nadie más podrá colonizarlo), amplía tus sensores y admite módulos. Sin mineral local, se paga en créditos.'} Tienes ${staCount(0)} de ${maxSta(0)} (una más por cada 4 planetas).</small><div class="btns"><button data-a="sta" ${w?'disabled':''}>${w&&w!=='Faltan recursos'?w:'Construir · '+cst(c)}</button></div></div>`}
function surfHTML(p){const f=G.f[0],bi=p.bio&&BIOS[p.bio];if(!p.prim&&!bi&&!(p.obs||[]).length&&!(p.errT>G.turn))return '';
 let h0='';
 if(p.prim){const pr=p.prim;
  h0=`<h3>Especie nativa primitiva</h3><div class="tile bio" style="border-left:3px solid #7be08f"><b>${pr.n} · ${pr.era} · ${PRIM_ST[pr.st]}</b><small>${pr.st==='pro'?'Reserva protegida: +5 ciencia/t y +5 % estabilidad.':pr.st==='int'?`Integrando en tu sociedad: faltan ${pr.t} turno(s).`:pr.st==='done'?'Integrados en la colonia: +10 % crecimiento y +6 % estabilidad.':pr.st==='exp'?'Explotación forzada: +25 % minería y fábricas, −10 % estabilidad.':'Civilización preespacial local. Decide su futuro.'}</small>${pr.st!=='done'&&pr.st!=='int'?`<div class="btns" style="margin-top:4px">${pr.st!=='pro'?`<button data-a="prim" data-k="pro" ${f.cr>=60?'':'disabled'}>Proteger (60 cr)</button>`:''}<button class="pri" data-a="prim" data-k="int" ${f.cr>=140?'':'disabled'}>Integrar (140 cr · 4 t)</button>${pr.st!=='exp'?`<button class="danger" data-a="prim" data-k="exp" ${f.cr>=40?'':'disabled'}>Explotar (40 cr)</button>`:''}</div>`:''}</div>`}
 if(!bi&&!(p.obs||[]).length&&!(p.errT>G.turn))return h0;
 const cst=c=>costH(c,p);let h=h0+'<h3>Superficie</h3>';
 if(bi){const st=p.bioSt,bt=(a,lbl,c,why)=>{const ok=canBio(p,a);return `<button data-a="bio" data-k="${a}" ${ok?'':'disabled'} title="${ok?'':why||'Faltan recursos'}">${lbl} · ${cst(c)}</button>`};
  h+=`<div class="tile bio" style="border-color:${bi.col}66"><b style="color:${bi.col}">${bi.n}<span style="color:var(--dim);font-weight:400;font-size:13px"> · ${BIO_ST[st]}</span></b><small>${bi.d}</small><small><b style="color:var(--tx)">${bioFx(p)}</b>${st==='con'?` · si la aprovechas: ${bioFx(p,p.bio,'apr')}`:''}</small>`+
   (st==='est'?`<p class="note" style="margin:4px 0 0">Estudio en curso: faltan ${p.bioT} turno${p.bioT>1?'s':''}.</p>`:
   `<div class="btns">${st==='nat'?bt('est',`Estudiar (${BIO_COST.est.t} t)`,BIO_COST.est):''}${st==='con'?bt('apr','Aprovechar',BIO_COST.apr):''}${st!=='apr'?bt('err','Erradicar',BIO_COST.err,TL(0,'bio')<1?'Requiere Sociedad 1':''):''}</div>`)+
   `<small class="note">Estudiarla da ciencia y permite aprovecharla (dobla sus ventajas). Erradicarla quita todo su efecto y baja la estabilidad 15 puntos durante 10 turnos.</small></div>`}
 if(p.errT>G.turn)h+=`<p class="note bad">Pesar por la vida erradicada: −15 estabilidad durante ${p.errT-G.turn} turno${p.errT-G.turn>1?'s':''} más.</p>`;
 for(const k of p.obs||[]){const o=OBST[k],rq=TL(0,o.req[0])>=o.req[1],run=p.clr&&p.clr.k===k,ok=canClear(p,k);
  const rw=Object.entries(o.rw).map(([r,v])=>`+${v} ${({cr:'cr',rp:'ciencia',ore:'mineral',fuel:'combustible'})[r]}`).join(', ');
  h+=`<div class="tile obs"><b>${o.n}</b><small>−${OBS_POP*100} % pob. máx. · −${OBS_CAP*100} % límite de edificios · ${o.d} Al despejarlo: ${rw}.</small>`+
   (run?`<p class="note" style="margin:4px 0 0">Despejando: faltan ${p.clr.left} turno${p.clr.left>1?'s':''}.</p>`:`<div class="btns"><button data-a="clr" data-k="${k}" ${ok?'':'disabled'}>${rq?`Despejar · ${cst(o)} · ${o.tn} t`:`Requiere ${TECH[o.req[0]].n} ${o.req[1]}`}</button></div>${p.clr&&rq?'<small class="note">Solo se despeja un obstáculo a la vez.</small>':''}`)+'</div>'}
 return h}
function specHTML(p){const cur=p.spec,sp=cur&&SPECS[cur];
 return `<h3>Especialización${sp?' · '+sp.n:''}</h3><div class="specs"><button data-a="spec" data-k="" aria-pressed="${!cur}">Equilibrado</button>${Object.entries(SPECS).map(([k,v])=>`<button data-a="spec" data-k="${k}" aria-pressed="${cur===k}" style="--sc:${v.col}" title="${v.d}"><span class="sdot" style="background:${v.col}"></span>${v.n}</button>`).join('')}</div><p class="note" style="margin:2px 0 0">${sp?sp.d:'Sin bonos ni penalizaciones específicas.'}</p>`}
function ubHTML(p){const cur=p.ub||[],mx=ubMax(p),full=cur.length>=mx;
 const note=mx===1?'1 ranura (2 a 80k pob., 3 a 180k).':mx===2?'2 ranuras (3 a 180k pob.).':'Máximo de 3 ranuras desbloqueado.';
 return `<h3>Edificios únicos · ${cur.length}/${mx}</h3><p class="note" style="margin:-2px 0 8px">${note}</p><div class="ubl">${Object.entries(UBLD).map(([k,u])=>{
  const on=cur.includes(k),rq=ubReqOk(0,k),c=ubCost(0,k),ok=canUb(p,k);
  const foot=on?`<span class="good" style="font-size:12px;font-weight:600">Construido</span><button data-a="ubdel" data-k="${k}" title="Demoler para liberar la ranura">Demoler</button>`
   :`<span>${costH(c,p)}</span><button data-a="ub" data-k="${k}" class="${ok?'pri':''}" ${ok?'':'disabled'}>${!rq?'Requiere '+ubReqTxt(k):full?'Sin ranuras':'Construir'}</button>`;
  return `<div class="tile ub${on?' on':''}" style="--uc:${u.col}"><div class="ubh"><b><span class="sdot" style="background:${u.col}"></span>${u.n}</b></div><small>${u.d}</small><div class="ubf">${foot}</div></div>`}).join('')}</div>`}
function excHTML(p){
 if(p.exc)return `<h3>Excavación arqueológica</h3><p class="res">En curso en ${p.name}: faltan ${p.exc.left} turno${p.exc.left>1?'s':''} para descubrir una Reliquia.</p>`;
 if(p.excDone||!((p.feats||[]).includes('ruinas')||(p.feats||[]).includes('hogar')))return '';
 const ok=canExc(p);
 return `<h3>Excavación arqueológica</h3><div class="tile"><b>Excavar restos antiguos</b><small>${EXC_COST.cr} cr · ${EXC_TURNS} turnos · otorga una Reliquia permanente del imperio</small><div class="btns"><button class="${ok?'pri':''}" data-a="exc" ${ok?'':'disabled'}>Iniciar excavación</button></div></div>`}
// obras de mundos especiales: la actual, la terminada o las que se pueden empezar aquí
function phaseBar(w,names,col){const f=phaseOf(w);return `<div class="phb" style="--pc:${col}">${names.map((n,i)=>`<i class="${i<f?'on':i===f?'cur':''}"><span>${n}</span></i>`).join('')}</div>`}
function worldHTML(p){
 if(p.wc){const c=WCLS[p.wc];return `<h3>Mundo especial</h3><div class="tech on" style="border-color:${c.col}"><div class="th"><b style="color:${c.col}">${c.n}</b><span class="${p.hun?'bad':'good'}">${p.hun?'Sin mineral':'Activo'}</span></div><p class="note" style="margin:4px 0 0">${c.d}</p></div>`}
 if(p.wk){const c=WCLS[p.wk.k];return p.wk.o!==0?'':`<h3>Mundo especial</h3><div class="tile"><b style="color:${c.col}">${c.n}</b><small>Faltan ${p.wk.left} turnos</small>${phaseBar(p.wk,c.ph,c.col)}</div>`}
 const l=Object.keys(WCLS).filter(k=>wcFits(p,k)&&(k!=='habitat'||sysOwnS(p.sys)===0));if(!l.length)return '';
 return `<h3>Mundos especiales</h3>`+l.map(k=>{const c=WCLS[k],w=wcWhy(p,k,0),y=wcPay(p,k,0);return `<div class="tile" style="margin-bottom:6px"><b style="color:${c.col}">${c.n}</b><small>${c.d}</small><small>${costH(wcCost(p,k,0),y)} · ${c.t} t</small><div class="btns"><button class="${w?'':'pri'}" data-a="wcls" data-k="${k}" ${w?'disabled':''}>${w||'Empezar la obra'}</button></div></div>`}).join('')}
function megaHTML(p){
 if(p.megaDone){const m=MEGAS[p.megaDone];return `<h3>Megaproyecto</h3><div class="tech on" style="border-color:${m.col}"><div class="th"><b style="color:${m.col}">${m.n}</b><span class="good">Activo</span></div><p class="note" style="margin:4px 0 0">${m.d}</p></div>`}
 if(p.mega){const m=MEGAS[p.mega.k];return `<h3>Megaproyecto</h3><p class="res">Construyendo <b>${m.n}</b>: faltan ${p.mega.left} turno${p.mega.left>1?'s':''}.</p>${phaseBar({...p.mega,t:m.t},MEGA_PH,m.col)}`}
 if(!p.yard)return '';
 const lv=techSum(0);
 if(lv<MEGA_REQ)return `<h3>Megaproyectos</h3><p class="note">Se desbloquean al alcanzar ${MEGA_REQ} niveles totales de ciencia (${lv}/${MEGA_REQ}).</p>`;
 const avail=Object.entries(MEGAS).filter(([k])=>!hasMega(0,k)&&!G.planets.some(q=>q.owner===0&&q.mega&&q.mega.k===k));
 if(!avail.length)return '';
 return `<h3>Megaproyectos</h3>`+avail.map(([k,m])=>{const ok=canMega(p,k);return `<div class="tile" style="margin-bottom:6px"><b style="color:${m.col}">${m.n}</b><small>${m.d} · ${costH(m,p)} · ${m.t} t</small><div class="btns"><button class="${ok?'pri':''}" data-a="mega" data-k="${k}" ${ok?'':'disabled'}>Construir</button></div></div>`}).join('')}
function terraHTML(p){if(isGas(p))return '';const rate=hasAsc(0,'biologica')?10:5,tc=terraCost(0);
 if(p.terra){const trg=domR(p).temp,left=Math.max(1,Math.ceil(Math.abs(trg-p.temp)/rate)),tx=(p.feats||[]).includes('toxica');
  return `<h3>Terraformación</h3><p class="res">En curso: ${p.temp}° → ${trg}° (${rate}°/turno · ~${left} t)${tx?' · purificará la atmósfera tóxica':''}</p>`}
 if(!needsTerra(p,0))return '';
 const hasBio=TL(0,'bio')>=TERRA_REQ,ok=canTerra(p),tx=(p.feats||[]).includes('toxica');
 return `<h3>Terraformación</h3><div class="tile"><b>Proyecto de terraformación</b><small>Mueve la temperatura ${rate}° por turno hacia ${p.mix?'el ideal de la mayoría':'tu ideal'} (${domR(p).temp}°)${tx?' y purifica la atmósfera tóxica':''} · ${costH(tc,p)}</small><div class="btns"><button data-a="terra" ${ok?'':'disabled'}>${hasBio?'Iniciar terraformación':'Requiere Biología '+TERRA_REQ}</button></div></div>`}
// habitantes de un planeta por especie: barra de reparto y una línea por cada una
const spFace=(x,z)=>portrait(x.k==='x'?G.f[0].race:+x.k,z);
const mixBar=l=>`<div class="mixb">${l.map(x=>`<i style="width:${(x.s*100).toFixed(1)}%;background:${x.r.col}"></i>`).join('')}</div>`;
// solo los rasgos que cuentan en un planeta (no los de naves o líderes)
const PLK=['tax','sci','grow','mine','fac','trade','def','pop','stab','tol'];
const plTraits=r=>r.t?`<span class="trs">${r.t.map(id=>TRAITS[id]).filter(t=>Object.keys(t.b).some(k=>PLK.includes(k))).map(t=>`<span class="trt ${t.c>0?'good':'bad'}" title="${bTxt(t.b)}"><b>${t.n}</b></span>`).join('')}</span>`:'';
function mixHTML(p){if(!p.mix)return '';const l=popsOf(p),al=Math.round(mixUnrest(p)),mg=p.mg||0;
 return `<h3>Habitantes</h3>${mixBar(l)}<div class="mixl">${l.map(x=>{const h=Math.round(habR(p,p.owner,x.r)*100);
  return `<div class="mixr">${spFace(x,38)}<div><b style="color:${x.r.col}">${x.r.n}</b><small>${fmt(x.n)}k · ${Math.max(1,Math.round(x.s*100))} %${(r=>r?` · <span style="color:${RIGHT_COL[r]}">${RIGHTS[r].n}</span>`:'')(rightOf(p.owner,x.k))}</small></div><span class="${h>=60?'good':h<25?'bad':'warn'}">Clima ${h} %</span>${plTraits(x.r)}</div>`}).join('')}</div>
 <p class="note" style="margin:6px 0 0">La producción, el crecimiento y la defensa usan los rasgos de quienes viven aquí. La especie que mejor soporta el clima va ganando peso.</p>${al>0?`<p class="note" style="margin:4px 0 0">Convivencia: −${al} de estabilidad.</p>`:''}${Math.abs(mg)>=.1?`<p class="note" style="margin:4px 0 0">Migración reciente: ${mg>0?'+':'−'}${Math.abs(mg).toFixed(1)}k</p>`:''}<div class="acts" style="margin-top:6px"><button data-a="goright">Derechos de las especies</button></div>`}
// otras especies de tu imperio que vivirían en un mundo libre mejor que la tuya
function bestSpHTML(p){const me=spKey(0),mx=maxPop(p,0),l=empSpecies(0).filter(x=>x.k!==me&&x.n>=COL_MIN).map(x=>({...x,m:maxPopR(p,0,x.r)})).filter(x=>x.m>mx).sort((a,b)=>b.m-a.m).slice(0,3);
 return l.length?`<p class="note good" style="margin:6px 0 0">${l.map(x=>`<b>${x.r.n}</b>: hasta ${x.m}k`).join(' · ')}</p><p class="note" style="margin:2px 0 0">Estas especies de tu imperio vivirían mejor aquí. Embárcalas desde un planeta donde habiten.</p>`:''}
function tempBar(p){const mx=p.mix&&p.owner===0,r=mx?domR(p):RC(0),t=tolOf(r)+empTol(0),lo=Math.max(0,r.temp-t),hi=Math.min(100,r.temp+t),h=Math.round(hab(p,0)*100);
 return `<h3>Temperatura ${p.temp}° · ${mx?'habitabilidad media':'habitabilidad para ti'} <span class="${h>=60?'good':h<25?'bad':'warn'}">${h} %</span></h3><div class="tbar"><div class="tz" style="left:${lo}%;width:${hi-lo}%"></div><div class="tp" style="left:${p.temp}%"></div></div><div class="ml"><span>0°</span><span>${mx?'rango de la mayoría':'tu rango'} ${lo}°–${hi}°</span><span>100°</span></div>`}
function taxNote(p){const g=growth(p)*100;return `≈ +${income(p).toFixed(0)} cr por turno · crecimiento ${g>0?'+':''}${g.toFixed(1)} %`}
function tile(p,k,n,d){const c=strCost(p.owner,k),lim=k==='def'?capDef(p):cap(p),cur=k==='def'?Math.ceil(p.def):p[k],f=G.f[0],full=cur>=lim,crOk=f.cr>=c.cr,oreOk=oreAvail(p)>=c.ore,ok=!full&&crOk&&oreOk;
 const fn={mines:mineRate,fac:income,labs:research}[k],unit={mines:'mineral',fac:'cr',labs:'ciencia'}[k],gain=fn?fn(Object.assign({},p,{[k]:p[k]+1}))-fn(p):0;
 const why=full?`Límite alcanzado (${lim}). Crece con la población del planeta.`:!crOk&&!oreOk?'Faltan créditos y mineral':!crOk?'Faltan créditos':!oreOk?'Faltan minerales disponibles':'';
 const tot=m=>`${c.cr*m} créditos${c.ore?' y '+c.ore*m+' de mineral':''}`;
 const mx=full?0:Math.max(0,Math.min(lim-cur,c.cr>0?Math.floor(f.cr/c.cr):99,c.ore>0?Math.floor(oreAvail(p)/c.ore):99));
 return `<div class="tile bld"><span class="cnt">${cur}/${lim}</span><b>${n}</b><small>${d}${gain>0?` · cada una <b class="good" style="display:inline">+${gain.toFixed(1)} ${unit}</b>/turno`:''}</small><div class="meter"><i style="width:${Math.min(100,cur/lim*100)}%"></i></div><small class="bc">Coste: <span class="rc rc-cr ${crOk?'':'bad'}">${ico('cr')}${c.cr}</span>${c.ore?`<span class="rc rc-ore ${oreOk?'':'bad'}">${ico('ore')}${c.ore}</span>`:''}${why?`<br><span class="bad">${why}</span>`:''}</small><div class="btns"><button data-a="b" data-k="${k}" data-n="1" ${ok?'':'disabled'} title="Construir 1 por ${tot(1)}">+1</button><button data-a="b" data-k="${k}" data-n="5" ${ok?'':'disabled'} title="Construir hasta 5 (hasta ${tot(5)}, según lo que puedas pagar)">+5</button><button data-a="b" data-k="${k}" data-n="${mx}" ${mx>0?'':'disabled'} title="Construir todas las que puedas pagar y quepan: ${mx} por ${tot(mx)}">Máx</button></div></div>`}
const lrow=s=>`<button class="lr" data-ss="${s.id}"><span style="display:flex;align-items:center;gap:8px">${shipSvg(s.type,col(s.owner),20,s.owner)}${ctag(s.type)}${s.owner===0?s.name:T[s.type].n+' · '+(s.owner<0?NEUT[s.owner].n:RC(s.owner).n)}</span><small>${s.owner!==0?'':(s.adm?'★ ':'')+(rankOf(s)?RANKS[rankOf(s)].n.toLowerCase()+' · ':'')+(s.dest!=null?'→ '+P(s.dest).name:onGuard(s)?'en guardia':'sin órdenes')}</small></button>`;
function orbitHTML(p){const ss=G.ships.filter(s=>s.at===p.id&&visS.has(s.id));if(!ss.length)return '';const mine=ss.filter(s=>s.owner===0);
 const upg=p.owner===0&&p.yard?mine.filter(s=>upgradeDiff(s)>0):[];
 const upgCost=upg.reduce((a,s)=>{const c=upgradeCost(s,p);return{cr:a.cr+c.cr,ore:a.ore+c.ore}},{cr:0,ore:0});
 const canAny=upg.some(s=>canAfford(p,upgradeCost(s,p)));
 return `<h3>En órbita</h3>${mine.length>1||upg.length?`<div class="acts" style="margin:0 0 6px">${mine.length>1?`<button data-a="selall" data-id="${p.id}">Seleccionar mis ${mine.length} naves</button>`:''}${new Set(mine.filter(s=>!isSta(s)&&s.fl==null).map(s=>s.grp||0)).size>1?`<button data-a="mergeorb" data-id="${p.id}" title="Junta en un solo grupo del mapa tus naves en órbita que no tienen flota">Juntar grupos (${new Set(mine.filter(s=>!isSta(s)&&s.fl==null).map(s=>s.grp||0)).size})</button>`:''}${upg.length?`<button data-a="upgall" data-id="${p.id}" ${canAny?'':'disabled'}>Mejorar ${upg.length} nave${upg.length>1?'s':''} <small>${costH(upgCost,p)}</small></button>`:''}</div>`:''}<div class="list">${ss.map(lrow).join('')}</div>`}
function sendHTML(p){const mv=movers();if(!mv.length||mv.every(s=>s.at===p.id))return '';const tr=trip(mv,p);return `<div class="acts"><button class="pri" data-a="ctxmove" data-id="${p.id}">Enviar ${mv.length>1?'la flota':mv[0].name} aquí · ${tr.n} t</button></div>${!tr.ok?'<p class="note bad">Alguna nave no tiene ruta hasta aquí.</p>':''}`}
const SHIPD={exp:'Explora y revela planetas. Sin armas: huye del combate.',col:'Lleva colonos para fundar colonias en mundos libres.',car:'Transporta colonos o mineral entre planetas.',tro:'Lleva un ejército de asalto: desembárcalo en un planeta enemigo sin defensas orbitales para invadirlo, o úsalo para reforzar la guarnición de uno tuyo. Sin armas.',fra:'Guerra ligera: barata y rápida. Escolta y caza piratas.',cru:'Guerra media: buen equilibrio de casco y ataque.',des:'Guerra pesada: mucho daño y bastante velocidad.',aco:'Buque insignia: casco y daño enormes, pero lento y muy caro.'};
function shipCard(p,key,q,qFull){const id=kType(key),tp=kTpl(0,key),t=T[id],s=st(id,0,null,tp),c=shipCost(p,key),u=unl(0,key),f=G.f[0],upk=upkOf({type:id,owner:0}),oa=oreAvail(p);
 const now=u&&canBuildHere(p)&&!q.length&&canAfford(p,c),canQ=u&&!now&&!qFull,why=!u?(unl(0,id)?'Algún componente aún no está investigado':'Requiere '+reqTxt(id)):!canBuildHere(p)?'Límite de naves de este turno: se pondrá en cola':f.cr<c.cr&&oa<c.ore?'Faltan créditos y mineral':f.cr<c.cr?'Faltan créditos':oa<c.ore?'Faltan minerales':(f.cry||0)<(c.cry||0)?'Faltan cristales':(f.gas||0)<(c.gas||0)?'Falta gas exótico':(f.mo||0)<(c.mo||0)?'Falta materia oscura':'';
 const act=now?'Construir ahora':canQ?(why||'Poner en cola'):'Cola llena';
 return `<button class="shc${u?'':' lock'}" data-a="ship" data-id="${key}" ${now||canQ?'':'disabled'}><span class="shi">${shipSvg(id,u?col(0):'#56607a',34)}</span><span class="shb"><b>${tp?escH(tp.n):t.n} ${ctag(id)}</b><small>${tp?T[id].n+' · '+dsTxt(tp):SHIPD[id]||''}</small>`+
  (u?`<span class="shs"><span title="Daño por ronda de combate (hasta 10 rondas por batalla)">${t.atk?'⚔ Daño <b>'+s.atk+'</b>':'⚔ Sin armas'}</span><span title="Puntos de casco">♥ Casco <b>${s.hp}</b></span><span title="Alcance por turno">➤ Vel. <b>${s.spd}</b></span>${t.cargo?`<span>▣ Bodega <b>${t.cargo}</b></span>`:`<span>◎ Sensores <b>${s.scan}</b></span>`}</span>
  <span class="shp"><span class="rcost rcost-cr ${f.cr>=c.cr?'':'bad'}">${ico('cr')}${c.cr}</span><span class="rcost rcost-ore ${oa>=c.ore?'':'bad'}">${ico('ore')}${c.ore}</span>${c.cry?`<span class="rcost rcost-cry ${(f.cry||0)>=c.cry?'':'bad'}">${ico('cry')}${c.cry}</span>`:''}${c.gas?`<span class="rcost rcost-gas ${(f.gas||0)>=c.gas?'':'bad'}">${ico('gas')}${c.gas}</span>`:''}${c.mo?`<span class="rcost rcost-mo ${(f.mo||0)>=c.mo?'':'bad'}">${ico('mo')}${c.mo}</span>`:''}<small>mant. ${upk.toFixed(1)} cr/t</small><em>${act}</em></span>`:`<span class="shp"><small>${why}</small></span>`)+`</span></button>`}
// invasión: guarnición, desembarco y combate terrestre en el panel del planeta
function invHTML(p){if(p.owner<0||isGas(p))return '';const o=p.owner,vis=o===0||inR.has(p.id)||(p.gb&&p.gb.o===0);if(!vis&&!G.known[p.id])return '';
 const gar=garOf(p),mx=garMax(p);
 if(p.gb){const g=p.gb,mine=g.o===0,tot=Math.max(1,g.str+p.gar),odds=invOdds(g.str,p.gar*GAR_FORT);
  return `<div class="tech warb" style="margin-top:10px"><div class="th"><b>Combate terrestre · turno ${g.r+1}</b><span class="${(mine?odds==='desfavorable':odds!=='desfavorable')?'bad':'good'}">${mine?odds:o===0?'te invaden':odds}</span></div>
   <div class="gbar"><i style="width:${g.str/tot*100}%;background:${col(g.o)}"></i><i style="background:${col(o)}"></i></div>
   <div class="ml"><span>${mine?'Tus tropas':'Invasores ('+RC(g.o).n+')'} <b>${Math.round(g.str)}</b> <small>/ ${Math.round(g.a0)}</small></span><span>Guarnición <b>${Math.round(p.gar)}</b>${o===0?'':' ('+RC(o).n+')'}</span></div>
   <p class="note" style="margin:4px 0 0">${mine?'Los combates siguen cada turno hasta que caiga la guarnición o tus tropas. Desembarcar más transportes refuerza el asalto. La población sufre bajas mientras dura.':'Tu guarnición resiste con ventaja de atrincheramiento. Trae transportes de tropas a la órbita para reforzarla.'}</p>
   ${(()=>{const ts=troopsAt(p,0);if(!ts.length)return '';return mine?`<div class="acts"><button class="pri" data-a="land" data-id="${p.id}" ${landWhy(p,0)?'disabled':''}>Reforzar el asalto <small>+${ts.length*armyStr(0)}</small></button></div>`:o===0?`<div class="acts"><button class="pri" data-a="garinf" data-id="${p.id}">Reforzar la guarnición <small>+${ts.length*armyStr(0)}</small></button></div>`:''})()}</div>`}
 if(p.pop<25)return '';
 if(o===0){const ts=troopsAt(p,0);
  return `<div class="tech" style="margin-top:10px"><div class="th"><b>Guarnición</b><span>${gar} / ${mx}</span></div><div class="meter"><i style="width:${Math.min(100,gar/Math.max(1,mx)*100)}%"></i></div>
   <p class="note" style="margin:4px 0 0">Las tropas que defienden el planeta de una invasión. Crecen con la población, las defensas y la Ingeniería, y se recuperan un 10 % por turno; un asedio enemigo las desgasta.</p>
   ${ts.length?`<div class="acts"><button data-a="garinf" data-id="${p.id}">Reforzar con ${ts.length} transporte${ts.length>1?'s':''} <small>+${ts.length*armyStr(0)}</small></button></div>`:''}</div>`}
 if(!hostile(0,o))return `<div class="kv" style="margin-top:8px"><div><small>Guarnición</small><b>${gar}</b></div></div>`;
 const ts=troopsAt(p,0),str=ts.length*armyStr(0),why=landWhy(p,0),need=troopsNeed(p,0);
 const msg={def:`Destruye primero sus defensas orbitales (quedan ${Math.ceil(p.def)}).`,flota:'Hay naves de guerra enemigas en órbita: derrótalas primero.',tropas:`Trae transportes de tropas a la órbita: cada uno aporta ${armyStr(0)} de fuerza y necesitas unos ${need}.`,otro:'Otro imperio ya combate en su superficie.'}[why]||'';
 return `<div class="tech warb" style="margin-top:10px"><div class="th"><b>Invasión</b><span>Guarnición ${gar}${besieged(p)?' · bombardeada':''}</span></div>
  <div class="kv"><div><small>Tus tropas en órbita</small><b>${ts.length?ts.length+' · fuerza '+str:'ninguna'}</b></div><div><small>Pronóstico</small><b class="${!str?'':invOdds(str,gar*GAR_FORT)==='desfavorable'?'bad':invOdds(str,gar*GAR_FORT)==='igualada'?'':'good'}">${str?invOdds(str,gar*GAR_FORT):'—'}</b></div></div>
  ${msg?`<p class="note" style="margin:6px 0 0">${msg}</p>`:''}
  <p class="note" style="margin:4px 0 0">Pon tus naves de guerra en postura de asedio para bombardear la guarnición antes de desembarcar.</p>
  <div class="acts">${canDes()&&!p.gb?`<button class="pri" data-a="landgo" data-id="${p.id}" ${desWhy(p)?'disabled':''} title="${tr('Tú das las órdenes en la superficie, turno a turno.')}">${tr('Dirigir el desembarco')}</button>`:''}<button class="${canDes()&&!p.gb?'':'pri'}" data-a="land" data-id="${p.id}" ${why?'disabled':''} title="${tr('Tus tropas combaten solas durante varios turnos.')}">${tr(canDes()&&!p.gb?'Desembarco automático':'Desembarcar tropas')}${str?` <small>${str} vs ${gar}</small>`:''}</button></div></div>`}
function planetHTML(p){
 const own=p.owner===0,k=G.known[p.id],o=own?0:k?k.o:null,pt=PTYPES[p.ptype]||PTYPES.continental;
 if(!own&&!k){const sk=sysKnown(p.sys);
  return `<div class="hd">${planetSvg(p,60)}<div><h2>${sk?p.name:'Sistema sin explorar'}</h2><p class="sub">${dot(-1)}${sk?'Planeta sin explorar':'Fuera del alcance de tus sensores'}</p></div></div>${sysNavHTML(p)}${sendHTML(p)}
  <div class="tech" style="margin-top:12px"><b>Datos desconocidos</b><p class="note" style="margin:4px 0 0">El tipo de mundo, su habitabilidad, su veta de mineral y posibles rasgos permanecen ocultos hasta que entre en el alcance de tus sensores.</p><p class="note" style="margin:6px 0 0">Envía un <b>Explorador</b> (o activa su <i>Exploración automática</i>) para cartografiar este sector.</p></div>${orbitHTML(p)}`}
 if(!own){const ownerTxt=isGas(p)?'Gigante gaseoso · no habitable':o<0?'Sin colonizar':emp(o)+' · '+RC(o).n;
  return `<div class="hd">${planetSvg(p,60)}<div><h2>${p.name}</h2><p class="sub">${dot(o)}${ownerTxt}</p></div></div>${sysNavHTML(p)}${sendHTML(p)}${featBadges(p)}${isGas(p)?worldHTML(p):''}${isGas(p)?`<div class="kv" style="margin-top:8px"><div><small>Habitabilidad</small><b class="bad">No habitable</b></div></div><p class="note">${tr('No se puede colonizar, pero sí reclamar con una estación orbital.')}${G.visited[p.id]&&p.dCry>0?tr(` Rico en cristal (${fmt(p.dCry)}): una estación con módulo Colector extrae +${CRY_COL} por turno.`):''}${!G.visited[p.id]?tr(' Sin visitar: puede esconder una anomalía.'):''}</p>`:`${tempBar(p)}
  <div class="kv" style="margin-top:12px"><div><small>Población máx. para ti</small><b>${maxPop(p,0)}k</b></div><div><small>Veta de mineral</small><b>${fmt(p.dOre)}</b></div>${G.visited[p.id]&&p.dCry>0?`<div><small>Veta de cristal</small><b>${fmt(p.dCry)}</b></div>`:''}${G.visited[p.id]&&p.dGas>0?`<div><small>Veta de gas exótico</small><b>${fmt(p.dGas)}</b></div>`:''}${G.visited[p.id]&&p.dMo>0?`<div><small>Veta de materia oscura</small><b>${fmt(p.dMo)}</b></div>`:''}${k&&k.o>=0?`<div><small>Población</small><b>${k.pop}k</b></div><div><small>Defensas</small><b>${k.def}</b></div>`:''}</div>${o<0?bestSpHTML(p):''}${k&&k.mix?`<h3>Habitantes</h3>${(l=>mixBar(l)+`<p class="note" style="margin:4px 0 0">${l.map(x=>x.r.n+' '+Math.round(x.s*100)+' %').join(' · ')}</p>`)(Object.entries(k.mix).map(([q,s])=>({r:SPR(q),s})).sort((a,b)=>b.s-a.s))}`:''}${k&&k.o>=0?invHTML(p):''}${besieged(p)&&inR.has(p.id)?'<p class="note bad">Bajo asedio: produce la mitad y pierde población.</p>':''}
  <p class="note">${tr(inR.has(p.id)?'Bajo la vigilancia de tus sensores.':'Datos del turno '+k.t+'.')}${!G.visited[p.id]&&k.o<0?tr(' Sin visitar: puede esconder rasgos o anomalías.'):''}${k.o<0?tr(' Lleva un colonizador con colonos para fundar una colonia.'):''}</p>`}${o>0&&G.dip[o].met&&!G.dip[o].vas?((G.dip[o].clms||[]).includes(p.id)?`<p class="note good">${tr('Reclamas este sistema.')}</p>`:`<div class="acts">${claimBtn(o,p.id)}</div>`):''}${staHTML(p)}${orbitHTML(p)}`}
 const g=growth(p)*100,mp=maxPop(p),st_=stab(p),stLbl=st_>=75?'Próspero (+10 % prod.)':st_>=40?'Estable':st_>=25?'Inestable (−20 % prod.)':'¡Disturbios! (−20 % prod.)',stCls=st_>=75?'good':st_<40?'bad':'';
 const head=(tl=>tl.length?`<p class="note" style="margin:0 0 8px"><b>${tr('Efectos recientes')}:</b> ${tl.map(([m,e])=>tr(m.s?`${sg(m.s)} de estabilidad${e?' en todo el imperio':''} durante ${m.t-G.turn} turnos`:`${sg(m.m*100)} % de producción durante ${m.t-G.turn} turnos`)).join(' · ')}</p>`:'')([...(p.tm||[]).map(m=>[m,0]),...(G.f[0].tm||[]).map(m=>[m,1])].filter(([m])=>m.t>G.turn))+(p.occ?`<p class="note" style="margin:0 0 8px">${tr('Planeta ocupado: produce un 15 % menos y tiene −5 de estabilidad hasta que firmes la paz o pasen 30 turnos.')}</p>`:'')+(besieged(p)?'<p class="note bad" style="margin:0 0 8px">⚠ Bajo asedio: produce la mitad, pierde población y edificios. Envía naves de guerra para romperlo.</p>':'')+`<div class="hd">${planetSvg(p,60)}<div><h2>${p.name}<button class="renb" data-a="renp" data-id="${p.id}" title="Renombrar planeta">✎</button></h2><p class="sub">${pt.n}${p.spec?' · '+SPECS[p.spec].n.toLowerCase():''}${p.yard&&p.spec!=='astillero'?' · astillero':''}${p.terra?' · terraformando':''}</p></div></div>${sysNavHTML(p)}${sendHTML(p)}`;
 const govBar=`<div class="govstrip"><div><b>⚙ Gobernador ${p.gov?'activo':'inactivo'} · ${p.spec?SPECS[p.spec].n:'Equilibrado'}</b><small>${p.gov?(p.govLast||`Gestiona según enfoque · reserva ${G.f[0].govRes??300} cr`):'Construcción manual · actívalo para delegar edificios y superficie'}</small></div><button class="${p.gov?'pri':''}" data-a="gov" data-id="${p.id}" aria-pressed="${!!p.gov}">${p.gov?'En mando':'Asignar'}</button></div>`;
 const ubBdg=(p.ub&&p.ub.length)?`<div class="badges">${p.ub.map(k=>UBLD[k]?`<span class="bdg" style="border-color:${UBLD[k].col}" title="${UBLD[k].d}"><span class="sdot" style="background:${UBLD[k].col}"></span>${UBLD[k].n}</span>`:'').join('')}</div>`:'';
 const resumen=`${govBar}${yields(p)}${featBadges(p)}${ubBdg}${invHTML(p)}
 <div class="ml"><span>Población ${fmt(p.pop)}k de ${mp}k</span><span>${g>0?'+':''}${g.toFixed(1)} % por turno</span></div><div class="meter"><i style="width:${Math.min(100,p.pop/mp*100)}%"></i></div>
 <div class="ml" style="margin-top:8px"><span>Estabilidad <b>${st_} %</b></span><span class="${stCls}">${stLbl}</span></div><div class="meter"><i style="width:${st_}%;background:${st_>=75?'var(--ok)':st_<40?'var(--bad)':'var(--warn)'}"></i></div>
 ${mixHTML(p)}
 ${tempBar(p)}
 <h3 id="taxh">Impuestos ${p.tax} %</h3><input type="range" min="0" max="30" value="${p.tax}" data-a="tax" aria-label="Impuestos"><p class="note" id="taxn" style="margin-top:2px">${taxNote(p)}</p>
 <div class="kv" style="margin-top:12px"><div><small>Mineral local</small><b>${fmt(p.ore)}</b></div><div><small>Disponible en red</small><b class="${inLogNet(p)?'good':'bad'}">${inLogNet(p)?fmt(oreAvail(p)):'Aislado'}</b></div><div><small>Veta restante</small><b>${p.dOre>0?fmt(p.dOre):'Agotada (30 %)'}</b></div></div>
 ${inLogNet(p)?`<p class="note" style="margin:4px 0 0">En red logística (ancho restante: <b>${Math.round(logRem(0))}/${logCap(0)}</b> min/t).</p>`:'<p class="note bad" style="margin:4px 0 0">Aislado de la red logística: solo puedes usar mineral local hasta conectar una Lonja o liberar la ruta.</p>'}
 ${p.dOre<=0&&p.mines>0?'<p class="note" style="margin:6px 0 0">Veta superficial agotada: tus minas siguen produciendo al <b>30 %</b> por extracción profunda y reciclaje.</p>':''}
 ${(()=>{const op=mktPrice('ore',false),cp=mktPrice('cry',false),oc=Math.round(ORE_LOT*op),cc=Math.round(10*cp);return `<div class="acts imp" style="margin-top:6px"><button data-a="buyore" title="Comprar en el mercado galáctico (${op} cr/u)" ${G.f[0].cr>=oc?'':'disabled'}>Importar ${rc('ore',ORE_LOT)}<small>${rc('cr',oc)}</small></button><button data-a="buycry" title="Comprar cristal en el mercado galáctico (${cp} cr/u)" ${G.f[0].cr>=cc?'':'disabled'}>Importar ${rc('cry',10)}<small>${rc('cr',cc)}</small></button></div>`})()}${p.dCry>0?`<p class="note" style="margin:6px 0 0">Veta de cristal: <b>${fmt(p.dCry)}</b>. Tus minas extraen un ${Math.round(CRY_MINE*100)} % de su producción en cristal.</p>`:''}${p.dGas>0?`<p class="note" style="margin:4px 0 0">Veta de gas exótico: <b>${fmt(p.dGas)}</b>. Tus minas extraen un ${Math.round(GAS_MINE*100)} % en gas exótico.</p>`:''}${p.dMo>0?`<p class="note" style="margin:4px 0 0">Veta de materia oscura: <b>${fmt(p.dMo)}</b>. Tus minas extraen un ${(MO_MINE*100).toFixed(1)} % en materia oscura.</p>`:''}
 ${tradeLine(p)}${orbitHTML(p)}`;
 const edif=`${govBar}${specHTML(p)}<h3>Edificios</h3><div class="tiles">${tile(p,'mines','Minas','Extraen mineral')}${tile(p,'fac','Fábricas','Producen créditos')}${tile(p,'labs','Laboratorios','+1 de ciencia')}${tile(p,'def','Defensas','Protegen el planeta')}</div>${ubHTML(p)}${staHTML(p)}`;
 let ast=`<h3>Astillero${p.yard&&!canBuildHere(p)?` · límite alcanzado (${p.built|0}/${buildLim(p)} este turno)`:p.yard&&buildLim(p)>1?` · Megaastillero (${p.built|0}/2 este turno)`:''}</h3>`;
 if(!p.yard)ast+=`<div class="tile"><b>Construir astillero</b><small>Permite botar una nave por turno. Sin astillero no puedes construir ni mejorar naves aquí. · ${costH(COST.yard,p)}</small><div class="btns"><button data-a="yard" ${canAfford(p,COST.yard)?'':'disabled'}>Construir</button></div></div>`;
 else{const q=p.queue||[],qFull=q.length>=8,fcr=G.f[0].cr;
  ast+=`<p class="note" style="margin:0 0 8px">Tienes <b>${rc('cr',fmt(fcr))}</b> y <b>${rc('ore',fmt(oreAvail(p)))}</b> disponibles (${fmt(p.ore)} locales). El mantenimiento solo se paga por las naves que superen tu capacidad naval (${navCap(0)}); las estaciones pagan siempre.</p>${(()=>{const tp=(G.f[0].tpls||[]);return `<h3>Tus plantillas</h3>${tp.length?`<div class="shl">${tp.map(t=>shipCard(p,t.h+'@'+t.id,q,qFull)).join('')}</div>`:'<p class="note">Aún no tienes plantillas de naves de guerra.</p>'}<div class="acts" style="margin:6px 0 4px"><button data-v="dsg">Abrir el diseñador de naves (${kn('dsg')})</button></div><h3>Diseños estándar</h3>`})()}<div class="shl">${BUILDABLE.map(id=>shipCard(p,id,q,qFull)).join('')}</div>`;
  if(p.lastShip&&unl(0,p.lastShip))ast+=`<div class="acts" style="margin-top:8px"><button data-a="qrep" ${qFull&&(!canBuildHere(p)||!canAfford(p,shipCost(p,p.lastShip)))?'disabled':''}>Repetir último (${escH(kName(0,p.lastShip))})</button>${q.length>1?'<button data-a="qclr">Vaciar cola</button>':''}</div>`;
  if(q.length)ast+=`<h3>Cola de construcción (${q.length}/8)</h3><div class="qlist">${q.map((k,i)=>{const c=shipCost(p,k);return `<div class="qi"><span><small style="color:var(--dim)">#${i+1}</small>${shipSvg(kType(k),col(0),18)}<b>${escH(kName(0,k))}</b>${fltOf(kFlt(k))?` <small style="color:var(--ac)">→ <span data-notr>${escH(tr(fltOf(kFlt(k)).n))}</span></small>`:''} <small style="color:var(--dim)">${rc('cr',c.cr)}${rc('ore',c.ore)}${c.cry?rc('cry',c.cry):''}${c.gas?rc('gas',c.gas):''}${c.mo?rc('mo',c.mo):''}</small></span><button data-a="qdel" data-i="${i}" aria-label="Quitar de la cola">×</button></div>`}).join('')}</div>`}
 const mas=surfHTML(p)+excHTML(p)+terraHTML(p)+worldHTML(p)+megaHTML(p);
 const tabs=[['res','Resumen',resumen],['edi','Edificios',edif],['ast','Astillero'+(p.queue&&p.queue.length?' ('+p.queue.length+')':''),ast],['mas','Más'+(mas?'':''),mas||'<p class="note">Este planeta no tiene superficie especial, ruinas ni proyectos disponibles ahora mismo. Los megaproyectos aparecen cuando tienes astillero y suficiente ciencia.</p>']];
 if(!tabs.some(t=>t[0]===plTab))plTab='res';
 return head+`<div class="tabs ptabs">${tabs.map(([k,n])=>`<button data-ptab="${k}" aria-pressed="${plTab===k}">${n}</button>`).join('')}</div>`+tabs.find(t=>t[0]===plTab)[2]}
const escH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// clase y función de cada nave: etiqueta corta y color por función (guerra, tropas, civil)
const SHAB={exp:'EXP',col:'COL',car:'CAR',tro:'TRO',fra:'FRA',cru:'CRU',des:'DES',aco:'ACO',est:'EST'};
const roleOf=t=>T[t].troop&&!T[t].atk?'tro':T[t].atk?'war':'civ';
const ROLEN={war:'Nave de guerra',tro:'Tropas de invasión',civ:'Nave civil'},ROLEC={war:'#ff8a70',tro:'#ffb347',civ:'#8fb8dc'};
const shAb=t=>SHAB[t]||(T[t].special?'ESP':'···');
const ctag=(t,n)=>`<span class="ctag r-${roleOf(t)}" title="${T[t].n} · ${ROLEN[roleOf(t)].toLowerCase()}">${n>1?n+' ':''}${shAb(t)}</span>`;
function compTags(arr,max=3){const m={};for(const s of arr)m[s.type]=(m[s.type]||0)+1;const e=Object.entries(m).sort((a,b)=>T[b[0]].hp-T[a[0]].hp);
 return e.slice(0,max).map(([k,n])=>ctag(k,n)).join('')+(e.length>max?'<span class="ctag">+'+(e.length-max)+'</span>':'')}
function compTxt(arr,max=2){const m={};for(const s of arr)m[s.type]=(m[s.type]||0)+1;const e=Object.entries(m).sort((a,b)=>T[b[0]].hp-T[a[0]].hp);
 return{t:e.slice(0,max).map(([k,n])=>(n>1?n+' ':'')+shAb(k)).join(' · ')+(e.length>max?' +':''),r:roleOf(e[0][0])}}
// resumen de los componentes de un diseño
function dsTxt(ds){if(!ds)return '';const cnt=a=>{const m={};for(const k of a)if(k)m[k]=(m[k]||0)+1;return Object.entries(m).map(([k,n])=>COMP[k].n+(n>1?' ×'+n:''))};
 return [...cnt(ds.w),...cnt(ds.d),...cnt(ds.a||[])].join(' · ')}
const reqC=k=>Object.entries(COMP[k].req||{}).map(([b,l])=>TECH[b].n+' '+l).join(' y ');
/* ---------- diseñador de naves ---------- */
let DSG=null;
function dsgEdit(t){DSG=JSON.parse(JSON.stringify(t))}
function dsgHull(h){const H=HULLS[h],lo=loadoutOf(0),old=DSG||{};const keep=(arr,n,def)=>Array.from({length:n},(_,i)=>arr&&arr[i]!==undefined?arr[i]:def);
 const nm=!old.n||Object.values(T).some(t=>old.n===t.n||old.n===t.n+' estándar')?T[h].n:old.n;
 DSG={id:old.id,n:nm,h,w:keep(old.w,H.w,lo.w),d:keep(old.d,H.d,lo.d),a:keep(old.a,H.a,null)}}
// iconos de componentes (trazo, caja de 16)
const CICO={laser:'<path d="M2 8h9"/><path d="M11 5.5 14 8l-3 2.5"/><circle cx="2.5" cy="8" r="1.2"/>',cinetica:'<rect x="2" y="6" width="8" height="4" rx="1"/><path d="M10 6.5c3 0 4 1.5 4 1.5s-1 1.5-4 1.5"/><path d="M4 4v1.5M4 10.5V12"/>',
 misil:'<path d="M3 11 10 4l2 0 0 2-7 7z"/><path d="M3 11l-1 3 3-1M6 6 4 5.5M10 10l.5 2"/>',lanza:'<path d="M9 1.5 4 9h4l-1 5.5L12 7H8z"/>',
 escudo:'<path d="M8 1.8 13.5 4v3.6c0 3.3-2.4 5.4-5.5 6.6C4.9 13 2.5 10.9 2.5 7.6V4z"/>',blindaje:'<rect x="2.5" y="2.5" width="11" height="11" rx="1"/><path d="M2.5 6.2h11M2.5 9.8h11M6.2 2.5v3.7M9.8 6.2v3.6M6.2 9.8v3.7"/>',
 punto:'<circle cx="8" cy="8" r="4.5"/><path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3"/><circle cx="8" cy="8" r=".9"/>',placas:'<path d="M2 5.5 8 3l6 2.5-6 2.5z"/><path d="M2 8.2 8 10.7l6-2.5"/><path d="M2 10.9 8 13.4l6-2.5"/>',
 motor:'<path d="M5 3h6v6l-3 2-3-2z"/><path d="M6.5 12.5 8 15l1.5-2.5"/>',sensor:'<path d="M3 13a7 7 0 0 1 0-10"/><path d="M5.5 10.5a3.5 3.5 0 0 1 0-5"/><circle cx="9" cy="8" r="1.4"/><path d="M9 8l5-4"/>',
 tiro:'<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2.2"/><path d="M8 1v3M8 12v3M1 8h3M12 8h3"/>',nano:'<path d="M10.5 2.5a3 3 0 0 0-3.6 3.9L2.5 10.8l2.7 2.7 4.4-4.4a3 3 0 0 0 3.9-3.6l-1.9 1.9-1.6-.4-.4-1.6z"/>'};
const cico=(k,s=16)=>`<svg width="${s}" height="${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CICO[k]||'<circle cx="8" cy="8" r="2" />'}</svg>`;
const SLOTN={w:'Arma',d:'Defensa',a:'Auxiliar'},SHORTC={laser:'Láser',cinetica:'Cinético',misil:'Misiles',lanza:'Lanza',escudo:'Escudos',blindaje:'Blindaje',punto:'P. defensa',placas:'Placas',motor:'Motor',sensor:'Sensores',tiro:'Tiro',nano:'Nanorrep.'};
let DSGS='w:0';
const cCost=k=>{const c=COMP[k].c;if(!c)return 'sin coste extra';return ['cr','ore','cry','gas','mo'].filter(x=>c[x]).map(x=>'+'+c[x]+' '+({cr:'cr',ore:'min',cry:'cristal',gas:'gas',mo:'m. oscura'})[x]).join(' · ')+' por ranura'};
// barra de estadística con marca del diseño estándar
function sBar(lbl,v,b,mx,ic){const pct=Math.min(100,v/mx*100),bp=Math.min(100,b/mx*100),dv=v-b;
 return `<div class="sbar"><div class="sl"><span>${ic} ${lbl}</span><b>${v}${dv?` <small class="${dv>0?'good':'bad'}">${dv>0?'+':''}${dv}</small>`:''}</b></div><div class="st"><i style="width:${pct}%"></i><em style="left:${bp}%" title="Estándar: ${b}"></em></div></div>`}
function dsgHTML(){const f=G.f[0],tp=f.tpls||[],hp=homeP()||myP()[0],hulls=Object.keys(HULLS);
 let h=`<div class="dsgh"><div><h2>Diseñador de naves</h2><p class="sub">Plantillas de naves de guerra · ${tp.length}/${DSG_MAX}</p></div></div>`;
 if(!DSG){
  h+=`<p class="note" style="margin:0 0 12px">Elige un casco y equipa sus ranuras: las <b class="kw">armas</b> deciden el daño y su tipo, las <b class="kd">defensas</b> el casco y qué armas resisten, y los <b class="ka">auxiliares</b> dan ventajas especiales. Tus plantillas aparecen en el Astillero de cada planeta.</p>`;
  h+=`<div class="cmd3">${tp.map(t=>{const s=st(t.h,0,null,t),ok=unl(0,t.h+'@'+t.id);
   return `<div class="tplc${ok?'':' lock'}"><div class="tpa">${shipSvg(t.h,ok?col(0):'#56607a',62)}</div><b>${escH(t.n)}</b><span class="tps">${ctag(t.h)}${T[t.h].n}</span>
    <div class="tpl3">${[...t.w,...t.d,...t.a.filter(Boolean)].map(k=>`<span class="cpi k${COMP[k].s}" title="${COMP[k].n}">${cico(k,12)}</span>`).join('')}</div>
    <small>⚔ ${s.atk} · ♥ ${s.hp} · ➤ ${s.spd}</small>${ok?'':`<small class="bad">${unl(0,t.h)?'Componente sin investigar':'Requiere '+reqTxt(t.h)}</small>`}
    <div class="tpb"><button data-a="dsgedit" data-id="${t.id}">Editar</button><button data-a="dsgdup" data-id="${t.id}" title="Duplicar" ${tp.length>=DSG_MAX?'disabled':''}>⧉</button><button data-a="dsgdel" data-id="${t.id}" title="Borrar plantilla" aria-label="Borrar">×</button></div></div>`}).join('')}
   ${hulls.map(k=>{const u=unl(0,k),H=HULLS[k];return `<button class="tplc tnew${u?'':' lock'}" data-a="dsgnew" data-k="${k}" ${u&&tp.length<DSG_MAX?'':'disabled'}><div class="tpa">${shipSvg(k,u?col(0):'#56607a',54)}</div><b>+ Nuevo ${T[k].n.toLowerCase()}</b><small>${u?`${H.w} armas · ${H.d} defensas · ${H.a} aux.`:'Requiere '+reqTxt(k)}</small></button>`}).join('')}</div>`;
  if(tp.length>=DSG_MAX)h+=`<p class="note">Has llegado al máximo de ${DSG_MAX} plantillas: borra alguna para crear otra.</p>`;
  return h}
 const d=DSG,H=HULLS[d.h],s=st(d.h,0,null,d),s0=st(d.h,0),c=hp?shipCostD(hp,d.h,d):{cr:0,ore:0,cry:0},c0=hp?shipCostD(hp,d.h,null):c;
 if(!/^[wda]:\d+$/.test(DSGS)||!d[DSGS[0]]||+DSGS.slice(2)>=d[DSGS[0]].length)DSGS='w:0';
 const [sk,si]=[DSGS[0],+DSGS.slice(2)],cur=d[sk][si];
 const sock=(k,i)=>{const v=d[k][i],on=DSGS===k+':'+i;return `<button class="sock k${k}${on?' on':''}${v?'':' empty'}" data-a="dsgslot" data-k="${k}:${i}" title="${SLOTN[k]} ${i+1}: ${v?COMP[v].n:'vacía'}">${v?cico(v,18):'<span>+</span>'}<small>${v?SHORTC[v]:'Vacía'}</small></button>`};
 const mxS={atk:st('aco',0).atk*1.6,hp:st('aco',0).hp*1.5,spd:Math.max(...hulls.map(k=>st(k,0).spd))*1.25,scan:st('aco',0).scan*1.6};
 const wm=mixOf([{type:d.h,owner:0,lv:null,ds:d,hp:1}],0,'w');
 h+=`<div class="cmd2w">
  <div class="dsge">
   <input class="dsgn" type="text" maxlength="28" value="${escH(d.n)}" data-dsn="1" aria-label="Nombre de la plantilla" placeholder="Nombre de la plantilla">
   <div class="hullt">${hulls.map(k=>`<button data-a="dsghull" data-k="${k}" aria-pressed="${d.h===k}" ${unl(0,k)?'':'disabled'} title="${unl(0,k)?T[k].n:'Requiere '+reqTxt(k)}">${shipSvg(k,d.h===k?col(0):unl(0,k)?'#8fb0c4':'#56607a',26)}<small>${T[k].n}</small></button>`).join('')}</div>
   <div class="bp"><div class="bpr"><span class="bpl kw">Armas</span>${d.w.map((_,i)=>sock('w',i)).join('')}</div>
    <div class="bps">${shipSvg(d.h,col(0),d.h==='aco'?150:d.h==='des'?138:d.h==='cru'?126:104)}<div class="bpa"><span class="bpl ka">Aux.</span>${d.a.map((_,i)=>sock('a',i)).join('')}</div></div>
    <div class="bpr"><span class="bpl kd">Defensas</span>${d.d.map((_,i)=>sock('d',i)).join('')}</div></div>
   <div class="dstat">${sBar('Daño',s.atk,s0.atk,mxS.atk,'⚔')}${sBar('Casco',s.hp,s0.hp,mxS.hp,'♥')}${sBar('Velocidad',s.spd,s0.spd,mxS.spd,'➤')}${sBar('Sensores',s.scan,s0.scan,mxS.scan,'◎')}</div>
   <div class="affr"><small>Contra</small>${['escudo','blindaje','punto','placas'].map(x=>{const m=mixMult(wm,{[x]:1}),p=Math.round((m-1)*100);return `<span class="aff ${p>3?'good':p<-3?'bad':''}">${cico(x,13)}${COMP[x].n.split(' ')[0]} <b>${p>0?'+':''}${p} %</b></span>`}).join('')}</div>
  </div>
  <div class="dsge">
   <div class="cpk"><div class="cph"><b>${SLOTN[sk]} ${si+1}</b><small>elige un componente</small></div><div class="cpg">
    ${sk==='a'?`<button class="cpc${!cur?' on':''}" data-a="dsgpick" data-k=""><span class="cpi ka">∅</span><b>Vacía</b><small>Sin efecto ni coste.</small></button>`:''}
    ${Object.entries(COMP).filter(([,x])=>x.s===sk).map(([k,x])=>{const ok=compOk(0,k);return `<button class="cpc${cur===k?' on':''}" data-a="dsgpick" data-k="${k}" ${ok?'':'disabled'}><span class="cpi k${sk}">${cico(k,18)}</span><b>${x.n}</b><small>${ok?x.d:'Requiere '+reqC(k)}</small><em>${cCost(k)}</em></button>`}).join('')}</div></div>
   <div class="dcost"><span><small>Coste</small><b>${rc('cr',c.cr)}${rc('ore',c.ore)}${c.cry?rc('cry',c.cry):''}</b></span><span><small>Frente al estándar</small><b class="${c.cr>c0.cr?'warn':''}">${c.cr-c0.cr>0?rc('cr','+'+(c.cr-c0.cr)):'igual'}${c.ore-c0.ore>0?rc('ore','+'+(c.ore-c0.ore)):''}${c.cry-c0.cry>0?rc('cry','+'+(c.cry-c0.cry)):''}</b></span>${(d.a||[]).includes('nano')?'<span><small>Especial</small><b class="good">Se repara sola</b></span>':''}</div>
   <div class="acts"><button class="pri" data-a="dsgsave">${d.id!=null?'Guardar cambios':'Crear plantilla'}</button><button data-a="dsgcancel">Cancelar</button></div>
  </div></div>`;
 return h}
function shipHead(type,c,title,sub,tags,o=0){return `<div class="hd"><div style="width:56px;height:56px;display:grid;place-items:center;background:var(--pan2);border-radius:12px;flex:none">${shipSvg(type,c,44,o)}</div><div><h2>${title}</h2><p class="sub">${sub}</p><p class="rolel">${tags!=null?tags:`${ctag(type)}<span style="color:${ROLEC[roleOf(type)]}">${ROLEN[roleOf(type)]} · ${T[type].n}</span>`}</p></div></div>`}
function upgGains(s){const x=shSt(s),nd=dsOld(s)?tplOf(s.owner,s.ds.tid):s.ds,nx=st(s.type,s.owner,null,nd),g=[];if(dsOld(s))g.push('nuevo diseño «'+escH(nd.n)+'»');
 if(nx.hp>s.mhp)g.push(`casco ${s.mhp}→${nx.hp}`);
 if(T[s.type].atk&&nx.atk>x.atk)g.push(`ataque ${x.atk}→${nx.atk}`);
 if(nx.spd>x.spd)g.push(`vel. ${x.spd}→${nx.spd}`);
 return g.join(' · ')||'motores más eficientes'}
/* transferencia nave ⇄ planeta: tú eliges cuánto cargas, cuánto descargas y con cuántos colonos fundas una colonia */
const XF={},xf=s=>XF[s.id]||(XF[s.id]={});
const xfMax=(s,p,k)=>{const c=s.cargo,o=k==='pop'?c.ore:c.pop;return Math.floor(Math.max(c[k],Math.min(T[s.type].cargo-o,c[k]+(k==='pop'?Math.min(Math.max(0,p.pop-5),p.mix&&p.emb?Math.floor((p.mix[p.emb]||0)*p.pop):1e9):p.ore))))};
const xfCol=s=>{const mx=s.cargo.pop;return[Math.min(COL_MIN,mx),mx]};
function xvText(k,v,s,p){const c=s.cargo;
 if(k==='col')return `Desembarcan <b>${v}k</b> · quedan a bordo ${c.pop-v}k`;
 if(k==='coo')return `Desembarcan <b>${v}</b> de mineral`;
 const u=k==='pop'?'k':'',pl=Math.floor(k==='pop'?p.pop:p.ore);return `Nave <b>${v}${u}</b> · Planeta ${Math.floor(pl-(v-c[k]))}${u}`}
function xferHTML(s,p){const c=s.cargo,x=xf(s),pre=(k,lbl)=>`<div class="xp">${[[lbl,0],['25 %',.25],['50 %',.5],['Todo',1]].map(([n,f])=>`<button data-a="xset" data-k="${k}" data-f="${f}">${n}</button>`).join('')}</div>`;
 if(isGas(p))return '<p class="note">Gigante gaseoso: no habitable.</p>';
 if(p.owner===0){let h='<h3>Transferencia nave ⇄ planeta</h3><div class="xfer">';
  if(p.mix)h+=`<div class="xr"><b>Quién embarca</b></div><div class="acts embs">${[['','Automático'],...popsOf(p).filter(q=>q.n>=1).map(q=>[q.k,q.r.n+' ('+fmt(q.n)+'k)'])].map(([q,n])=>`<button data-a="emb" data-k="${q}" class="${(p.emb||'')===q?'pri':''}" aria-pressed="${(p.emb||'')===q}">${n}</button>`).join('')}</div>`;
  for(const k of ['pop','ore']){const M=xfMax(s,p,k),v=Math.min(M,x[k]!=null?x[k]:c[k]);
   h+=`<div class="xr"><b>${k==='pop'?'Colonos':'Mineral'} a bordo</b><span id="xv-${k}">${xvText(k,v,s,p)}</span></div><input type="range" min="0" max="${M}" value="${v}" data-xf="${k}" aria-label="${k==='pop'?'Colonos':'Mineral'} a bordo">${pre(k,'Vaciar')}`}
  return h+'<div class="acts"><button class="pri" data-a="xfer">Aplicar transferencia</button></div><small class="note">El deslizador es la cantidad que quedará a bordo. Un planeta conserva siempre 5k de población.</small></div>'}
 if(p.owner<0){const [mn,mx]=xfCol(s),v=Math.max(mn,Math.min(mx,x.col!=null?x.col:mx)),vo=Math.min(c.ore,x.coo!=null?x.coo:c.ore),ok=c.pop>0;
  let h=`<h3>Fundar colonia en ${p.name}</h3><div class="xfer">`;
  if(!ok)return h+'<p class="note">Necesitas colonos a bordo para fundar una colonia.</p></div>';
  h+=`<div class="xr"><b>Colonos</b><span id="xv-col">${xvText('col',v,s,p)}</span></div><input type="range" min="${mn}" max="${mx}" value="${v}" data-xf="col" aria-label="Colonos que desembarcan">${pre('col','Mín.')}`;
  if(c.ore)h+=`<div class="xr"><b>Mineral</b><span id="xv-coo">${xvText('coo',vo,s,p)}</span></div><input type="range" min="0" max="${c.ore}" value="${vo}" data-xf="coo" aria-label="Mineral que desembarca">${pre('coo','Nada')}`;
  return h+`<div class="acts"><button class="pri" data-a="un">Colonizar con ${v}k</button></div><small class="note">Mínimo ${COL_MIN}k para fundar. Los colonos que no desembarques siguen a bordo para otra colonia. Habitabilidad aquí: ${Math.round(habM(p,0,cargoMix(s))*100)} % (máx. ${maxPopM(p,0,cargoMix(s))}k).</small></div>`}
 return '<p class="note">Este mundo pertenece a otro imperio.</p>'}
function shipHTML(s){
 const t=T[s.type],x=shSt(s),here=s.at!=null?P(s.at):null,sy=shSys(s),where=here?'en órbita de '+here.name:sy!=null?'en el sistema '+SY(sy).name:'en el hiperespacio'+(s.hop!=null?' hacia '+SY(s.hop).name:'');
 if(s.owner!==0)return shipHead(s.type,col(s.owner),t.n,`${emp(s.owner)} · ${where}`,'',s.owner)+`<div class="kv"><div><small>Casco</small><b>${Math.ceil(s.hp)}/${s.mhp}</b></div><div><small>Ataque</small><b>${x.atk}</b></div><div><small>Velocidad</small><b>${x.spd}</b></div></div>`;
 let h=shipHead(s.type,col(0),`${s.name}<button class="renb" data-a="rens" data-id="${s.id}" title="Renombrar nave">✎</button>`,`${t.n}${t.atk?' · '+RANKS[rankOf(s)].n.toLowerCase():''} · ${where}`)+`<div class="kv"><div><small>Casco</small><b>${Math.ceil(s.hp)}/${s.mhp}</b></div><div><small>Velocidad</small><b>${x.spd} al/turno</b></div><div><small>${t.atk?'Ataque':'Sensores'}</small><b>${t.atk?x.atk:x.scan}</b></div></div>`;
 if(s.dest!=null){const d=P(s.dest);h+=`<p class="res" style="margin-top:12px">${s.route?'Ruta de mineral · ':s.auto?(s.type==='col'?'Colonización automática · ':s.type==='car'?'Logística automática · ':'Exploración automática · '):''}Rumbo a ${d.name} · llega en ${etaS(s)} turno(s)</p>`}
 else h+=`<p class="note">${s.route?'Ruta automática activa: espera mineral en el origen para partir.':s.auto?(s.type==='col'?'Colonización automática activa: busca mundos habitables libres para colonizar.':s.type==='car'?'Logística automática activa: abastece tus astilleros/colonias (+140 ancho de banda y bonus comercial).':'Exploración automática activa: busca planetas sin visitar de forma autónoma.'):s.hold?'En guardia: no aparece en los avisos. ':'Toca un planeta en el mapa para enviarla'+(matchMedia('(pointer:fine)').matches?' o haz clic derecho sobre él':'')+'.'}</p>`;
 if(isWarHull(s.type))h+=`<p class="note dsl">${s.ds?`Diseño <b>${escH(s.ds.n)}</b>${dsOld(s)?' <span class="good">(hay una versión nueva: modernízala en un astillero)</span>':''}: ${dsTxt(s.ds)}`:`Diseño estándar: ${dsTxt(stdDesign(0,s.type))} (sigue tu doctrina táctica)`}. <button class="lnk" data-v="dsg">Diseñador</button></p>`;
 if(s.type==='tro')h+='<p class="note dsl">Transporte de tropas: no combate. Llévalo a un planeta enemigo sin defensas orbitales y pulsa «Desembarcar tropas» en su panel.</p>';
 h+=fltLine([s]);
 if(t.atk)h+=fleetCtl([s]);
 const hasY=myP().some(p=>p.yard);
 h+=`<div class="acts">${s.dest!=null?'<button data-a="cancel">Detener</button>':''}${canUndoMove()?'<button data-a="undomove" title="Deshacer el último movimiento de este turno (Ctrl+Z)">Deshacer mov.</button>':''}${s.type==='exp'?`<button data-a="autoexp" class="${s.auto?'pri':''}">${s.auto?'Detener exploración':'Exploración automática'}</button>`:''}${s.type==='col'?`<button data-a="autocol" class="${s.auto?'pri':''}">${s.auto?'Detener colonización':'Colonización automática'}</button>`:''}${s.type==='car'?`<button data-a="autocar" class="${s.auto?'pri':''}">${s.auto?'Detener logística':'Logística automática'}</button>`:''}<button data-a="hold">${s.hold?'Quitar guardia':'Mantener posición'}</button>${t.atk&&hasY&&s.fl==null?`<button data-a="reinf" data-k="${shKey(s)}" title="Encarga una nave igual en tu astillero más cercano">Reforzar (+1 ${escH(kName(0,shKey(s)))})</button>`:''}</div>`;
 if(s.type==='car')h+=frouteHTML(s);
 if(upgradeDiff(s)>0){const gains=upgGains(s);
  if(here&&here.owner===0&&here.yard){const uc=upgradeCost(s,here);h+=`<h3>Modernización</h3><div class="tile"><b>Mejorar en el astillero de ${here.name}</b><small>${gains} · ${costH(uc)}</small><div class="btns"><button class="pri" data-a="upg" ${canAfford(here,uc)?'':'disabled'}>Mejorar nave</button></div></div>`}
  else h+=`<p class="note">Mejora disponible (${gains}): llévala a un astillero propio para modernizarla.</p>`}
 if(t.cargo){const tot=s.cargo.pop+s.cargo.ore;h+=`<h3>Bodega ${tot}/${t.cargo} · colonos ${s.cargo.pop}k · mineral ${s.cargo.ore}</h3><div class="meter"><i style="width:${tot/t.cargo*100}%"></i></div>${s.cargo.mix?`<p class="note">Colonos: ${Object.entries(s.cargo.mix).sort((a,b)=>b[1]-a[1]).map(([q,v])=>SPR(q).n+' '+Math.round(v*100)+' %').join(' · ')}</p>`:''}`+(here?xferHTML(s,here):'<p class="note">Carga y descarga en órbita de un planeta.</p>')}
 return h+outpostHTML(s.at)}
// postura, veteranía y almirante de una nave o flota propia
// botón de puesto avanzado cuando tus naves orbitan un sistema libre sin estación
function frouteHTML(s){const ps=myP().sort((a,b)=>b.ore-a.ore);if(ps.length<2)return '';
 if(s.route){const pa=P(s.route.a),pb=P(s.route.b);
  return `<h3>Ruta automática de mineral</h3><div class="tile froute"><b>${pa?pa.name:'?'} → ${pb?pb.name:'?'}</b><small>Carga mineral en ${pa?pa.name:'?'} y lo descarga en ${pb?pb.name:'?'} de forma repetitiva.</small><div class="btns"><button data-a="fswap">Invertir</button><button data-a="fstop">Cancelar ruta</button></div></div>`}
 const defA=(s.at!=null&&P(s.at).owner===0)?s.at:ps[0].id;
 const defB=(ps.find(p=>p.id!==defA&&p.yard)||ps.find(p=>p.id!==defA)).id;
 const opts=(selId)=>ps.map(p=>`<option value="${p.id}"${p.id===selId?' selected':''}>${escH(p.name)} (${fmt(p.ore)} min${p.yard?' · ast.':''})</option>`).join('');
 return `<h3>Ruta automática de mineral</h3><div class="tile froute"><small>Lleva mineral de un planeta propio a otro cada viaje sin dar órdenes manuales.</small><div class="frsel"><label>Origen<select id="fra">${opts(defA)}</select></label><label>Destino<select id="frb">${opts(defB)}</select></label></div><div class="btns"><button class="pri" data-a="froute">Activar ruta</button></div></div>`}
function outpostHTML(at){if(at==null)return '';const p=P(at);if(p.owner>=0||staAt(p))return '';const w=staWhy(p,0),c=staPay(p,0,STA_UP[1]);
 return `<h3>Puesto avanzado</h3><div class="tile sta"><small>Construye una estación orbital en ${p.name}: reclama el sistema (nadie más podrá colonizarlo), amplía tus sensores y admite módulos.</small><div class="btns"><button data-a="stahere" data-id="${p.id}" ${w?'disabled':''}>${w&&w!=='Faltan recursos'?w:'Construir · '+c.cr+' cr'}</button></div></div>`}
function fleetCtl(ss){const war=ss.filter(s=>T[s.type].atk>0);if(!war.length)return '';
 const cur=war.every(s=>(s.post||'agr')===(war[0].post||'agr'))?(war[0].post||'agr'):null;
 const rk=[0,0,0];for(const s of war)rk[rankOf(s)]++;
 const ad=war.find(s=>s.adm),cand=war.slice().sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];
 let h=`<h3>Postura${cur?'':' · mixta'}</h3><div class="seg post">${Object.entries(POSTS).map(([k,v])=>`<button data-a="post" data-k="${k}" aria-pressed="${cur===k}" title="${v.d}">${v.n}</button>`).join('')}</div><p class="note">${cur?POSTS[cur].d:'Las naves tienen posturas distintas.'}</p>`;
 h+=`<p class="note" style="margin-top:6px">Veteranía: ${rk.map((n,i)=>n?`${n} ${RANKS[i].n.toLowerCase()}${n>1?'s':''}`:'').filter(Boolean).join(' · ')}. Ganan experiencia al sobrevivir a combates; veteranas +10 % de ataque y élite +20 %.</p>`;
 if(ad)h+=`<div class="tile adm"><b>★ Almirante ${ad.adm.n} · ${ADMT[ad.adm.t].n}</b><small>${ADMT[ad.adm.t].d} Va a bordo de ${ad.name}${ad.adm.v?` · ${ad.adm.v} combate${ad.adm.v>1?'s':''}`:''}.</small></div>`;
 else{const ok=canAdm(cand),full=admCount(0)>=maxAdm(0);
  h+=`<h3>Almirante</h3><p class="note">${full?`Tienes ${admCount(0)} de ${maxAdm(0)} almirantes (uno más por cada 6 planetas).`:`Nombra un almirante para esta ${ss.length>1?'flota':'nave'} (${ADMCOST} cr). Si su nave cae, se pierde.`}</p><div class="acts">${Object.entries(ADMT).map(([k,v])=>`<button data-a="adm" data-k="${k}" ${ok?'':'disabled'} title="${v.d}">${v.n}</button>`).join('')}</div>`}
 return h}
function groupHTML(ss){const o=ss[0].owner,own=o===0,best=ss.slice().sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];
 const spd=Math.min(...ss.map(s=>shSt(s).spd)),atk=ss.reduce((a,s)=>a+shSt(s).atk,0),hp=ss.reduce((a,s)=>a+Math.ceil(s.hp),0),mhp=ss.reduce((a,s)=>a+s.mhp,0);
 const sameAt=ss.every(s=>s.at!=null&&s.at===ss[0].at)?P(ss[0].at):null;
 const at=sameAt?'en órbita de '+sameAt.name:'en el espacio';
 const comp=Object.entries(ss.reduce((m,s)=>(m[s.type]=(m[s.type]||0)+1,m),{})).sort((a,b)=>T[b[0]].hp-T[a[0]].hp).map(([k,n])=>`<span class="cmp">${shipSvg(k,col(o),16,o)}${ctag(k)}${n}× ${T[k].n}</span>`).join('');
 let h=shipHead(best.type,col(o),own&&ss[0].fl!=null&&ss.every(s=>s.fl===ss[0].fl)&&fltOf(ss[0].fl)?`<span data-notr>${escH(tr(fltOf(ss[0].fl).n))}</span>`:`Flota de ${ss.length} naves`,(own?'':emp(o)+' · ')+at,'',o)+`<div class="cmps">${comp}</div>`+`<div class="kv"><div><small>Velocidad de flota</small><b>${spd} al/turno</b></div><div><small>Ataque total</small><b>${atk}</b></div><div><small>Casco</small><b>${hp}/${mhp}</b></div>${own?`<div><small>Mantenimiento si superas la capacidad</small><b>${fmt(ss.reduce((a,s)=>a+upkOf(s),0))} cr/t</b></div>`:''}</div>`;
 if(own){const mixed=ss.some(s=>T[s.type].atk)&&ss.some(s=>!T[s.type].atk);
  const upg=sameAt&&sameAt.owner===0&&sameAt.yard?ss.filter(s=>upgradeDiff(s)>0):[];
  const uc=upg.reduce((a,s)=>{const c=upgradeCost(s,sameAt);return{cr:a.cr+c.cr,ore:a.ore+c.ore}},{cr:0,ore:0});
  const canAny=upg.some(s=>canAfford(sameAt,upgradeCost(s,sameAt)));
  const wClasses=[...new Set(ss.filter(s=>T[s.type].atk&&unl(0,shKey(s))).map(shKey))];
  const hasY=myP().some(p=>p.yard);
  h+=fltLine(ss)+fleetCtl(ss)+`<p class="note">Toca un planeta para mover la flota: viajan juntas a la velocidad de la más lenta.</p><div class="acts">${ss.some(s=>s.dest!=null)?'<button data-a="cancel">Detener</button>':''}${canUndoMove()?'<button data-a="undomove" title="Deshacer el último movimiento de este turno (Ctrl+Z)">Deshacer mov.</button>':''}<button data-a="hold">${ss.every(s=>s.hold)?'Quitar guardia':'Mantener posición'}</button>${mixed?'<button data-a="war">Solo naves de guerra</button>':''}${upg.length?`<button class="pri" data-a="upgall" ${canAny?'':'disabled'}>Mejorar ${upg.length} nave${upg.length>1?'s':''} <small>${costH(uc)}</small></button>`:''}</div>`;
  if(hasY&&wClasses.length&&!ss.some(s=>s.fl!=null))h+=`<div class="acts" style="margin-top:6px">${wClasses.map(k=>`<button data-a="reinf" data-k="${k}" title="Pone en cola en el astillero más cercano">Reforzar +1 ${escH(kName(0,k))}</button>`).join('')}</div>`}
 return h+(own&&ss.every(x=>x.at===ss[0].at)?outpostHTML(ss[0].at):'')+`<h3>Naves</h3><div class="list">${ss.map(lrow).join('')}</div>`}
let plSort={k:'pop',dir:-1};
const PLCOLS=[['pop','Pob.'],['hab','Hab.'],['inc','Cr'],['sci','Ciencia'],['mine','Min.'],['name','Nombre']];
function sortPlanets(list){const k=plSort.k,d=plSort.dir;
 const val=p=>k==='pop'?p.pop:k==='hab'?hab(p,0):k==='inc'?income(p):k==='sci'?research(p):k==='mine'?mineRate(p):p.name;
 return list.slice().sort((a,b)=>{const va=val(a),vb=val(b);return typeof va==='string'?va.localeCompare(vb,'es')*d:(va-vb)*d})}
function empHTML(){const f=G.f[0],mine=myP(),tot=k=>mine.reduce((a,p)=>a+p[k],0),r=RC(0),sorted=sortPlanets(mine);
 const gRes=f.govRes??300,gCnt=mine.filter(p=>p.gov).length;
 return `<div class="cmd2w"><div>
  <div class="hd">${portrait(f.race,68)}<div><h2>${r.emp}</h2><p class="sub">${r.n} · clima ideal ${r.temp}° (±${tolr(0)}°) · ${gCnt}/${mine.length} colonias con gobernador</p><p class="note" style="margin:4px 0 0">${traits(r)}</p>${uniqHTML(r)}</div></div>
  ${(l=>l.length>1?`<h3>Especies del imperio</h3>${mixBar(l.map(x=>({r:x.r,s:x.n/l.reduce((a,y)=>a+y.n,0)})))}<div class="mixl row">${l.map(x=>`<div class="mixr">${spFace(x,38)}<div><b style="color:${x.r.col}">${x.r.n}</b><small>${fmt(x.n)}k</small></div></div>`).join('')}</div>`:'')(empSpecies(0))}
 </div><div>
  <div class="kv" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div><small>Población</small><b>${fmt(tot('pop'))}k</b></div><div><small>Ingresos</small><b>+${fmt(mine.reduce((a,p)=>a+income(p),0))} cr</b></div><div><small>Ciencia</small><b>+${fmt(rpOf(0))}/t</b></div><div><small>Armada</small><b>${myS().length}/${navCap(0)}</b></div></div>
  <p class="note" style="margin:6px 0 0">Galaxia ${(SIZES[G.opt.size]||SIZES.m).n.toLowerCase()} · ${(SHAPES[G.opt.shape]||'Disco').toLowerCase()} · ${G.planets.length} planetas · dificultad ${DF().n.toLowerCase()}${G.opt.seed?` · semilla <b>${G.opt.seed}</b>`:''}</p>
 </div></div>
 <div class="govbar">
  <div class="ggrp"><small>Reserva protegida:</small>${GOV_RES.map(v=>`<button data-a="govres" data-val="${v}" aria-pressed="${gRes===v}" title="Ni los gobernadores ni las compras mensuales bajarán tus créditos de esta cifra">${fmt(v)} cr</button>`).join('')}</div>
  <div class="ggrp"><button data-a="govnew" aria-pressed="${!!f.govNew}" title="Asigna gobernador y enfoque automático al fundar o conquistar una colonia">Nuevas colonias: ${f.govNew?'Auto':'Manual'}</button><button data-a="govall" data-val="1" class="${gCnt<mine.length?'pri':''}">Gobernar todas</button>${gCnt?`<button data-a="govall" data-val="0">Pausar todos</button>`:''}</div>
 </div>
 <div class="cmd2w"><div>
  <div class="th" style="margin-bottom:6px"><h3 style="margin:0;border:0;padding:0">Planetas y sectores (${mine.length})</h3>
   <div class="sortb" style="margin:0">${PLCOLS.map(([k,n])=>`<button data-sort="${k}" aria-pressed="${plSort.k===k}">${n}${plSort.k===k?(plSort.dir<0?' ↓':' ↑'):''}</button>`).join('')}</div></div>
  <div class="govlist">${sorted.map(p=>{const hb=Math.round(hab(p,0)*100),st_=stab(p);
   return `<div class="govc${p.gov?' gon':''}">
    <button class="gpl" data-sp="${p.id}">${planetSvg(p,38)}<div><b>${p.name}</b><small>${PTYPES[p.ptype].n} · <span class="${hb>=60?'good':hb<25?'bad':'warn'}">${hb} % hab.</span> · est. <span class="${st_>=75?'good':st_<40?'bad':''}">${st_} %</span>${p.yard?' · ast.':''}${p.terra?' · terr.':''}</small></div></button>
    <div class="gmet"><span><b>${fmt(p.pop)}</b>/${maxPop(p)}k</span>${rc('cr','+'+income(p).toFixed(0))}${rc('sci','+'+research(p).toFixed(0))}${rc('ore','+'+mineRate(p).toFixed(0))}<span title="Minas / Fábricas / Laboratorios / Defensas">M${p.mines}·F${p.fac}·L${p.labs}·D${Math.ceil(p.def)}</span>${p.gov&&p.govLast?`<small style="color:var(--ac);flex-basis:100%">⚙ ${escH(p.govLast)}</small>`:''}</div>
    <div class="gctl"><select data-gspec="${p.id}" aria-label="Enfoque"><option value=""${!p.spec?' selected':''}>Equilibrado</option>${Object.entries(SPECS).map(([k,v])=>`<option value="${k}"${p.spec===k?' selected':''}>${v.n}</option>`).join('')}</select><button class="${p.gov?'pri':''}" data-a="gov" data-id="${p.id}" aria-pressed="${!!p.gov}">${p.gov?'⚙ Activo':'Manual'}</button></div>
   </div>`}).join('')}</div>
 </div><div>
  <h3 style="margin-top:0">Censo galáctico · planetas por imperio</h3>
  <div class="tech">${G.f.map(fc=>{const n=G.planets.filter(p=>p.owner===fc.id).length,known=fc.id===0||(G.dip[fc.id]&&G.dip[fc.id].met);return `<div class="bar"><span>${dot(known?fc.id:-1)}${known?emp(fc.id):'Imperio desconocido'}</span><span class="track"><i style="width:${n/G.planets.length*100}%;background:${known?col(fc.id):'#56607a'}"></i></span><b>${n}</b></div>`}).join('')}</div>
  <h3>Guía de gobernadores</h3>
  <div class="tech"><p class="note" style="margin:0">Un <b>Gobernador planetario</b> construye minas, fábricas, laboratorios, defensas y edificios únicos siguiendo la <b>especialización</b> de la colonia, despeja obstáculos, estudia biosferas provechosas e inicia excavaciones o terraformaciones cuando el tesoro supera tu <b>reserva protegida (${fmt(gRes)} cr)</b>.</p></div>
 </div></div>`}
// objetivos en curso, con su progreso y su recompensa
const misHTML=()=>G.missions.map(m=>{const M=MIS[m.k],v=Math.max(0,Math.min(m.n,M.m()-m.base));return `<div class="mis"><span>${M.t(m.n)}</span><small>${v}/${m.n} · ${rTxt(m.r)}</small><div class="meter"><i style="width:${v/m.n*100}%"></i></div></div>`}).join('');
function vicHTML(){const V=G.opt.vic,r=ranking(),max=Math.max(1,...r.map(x=>x.s)),me=score(0),riv=rivals().filter(i=>G.f[i].alive);
 const meter=(v,g)=>`<div class="meter"><i style="width:${Math.min(100,v/g*100)}%"></i></div>`;
 const bestBy=fn=>riv.map(i=>({i,v:fn(i)})).sort((a,b)=>b.v-a.v)[0];
 let left=`<div class="th" style="align-items:baseline"><div><h2>Victoria</h2><p class="sub">${V.score?`Turno ${G.turn} de ${G.opt.limit} · quedan ${Math.max(0,G.opt.limit-G.turn+1)}`:`Turno ${G.turn} · sin límite de turnos`}</p></div><button data-a="stats">Gráficas de la partida</button></div>
 <h3>Puntuación de la galaxia</h3><div class="tech">${r.map(x=>`<div class="bar scb"><span>${dot(x.o===0||G.dip[x.o].met?x.o:-1)}${x.o===0?'<b>Tú</b>':G.dip[x.o].met?RC(x.o).emp:'Imperio desconocido'}</span><span class="track"><i style="width:${x.s/max*100}%;background:${x.o===0||G.dip[x.o].met?col(x.o):'#56607a'}"></i></span><b>${fmt(x.s)}</b></div>`).join('')}</div>
 <div class="kv" style="margin-top:10px;grid-template-columns:repeat(auto-fill,minmax(92px,1fr))">${[['Planetas',me.pl],['Población',me.pop],['Ciencia',me.sci],['Flota',me.fl],['Economía',me.eco],['Reliquias',me.rel],['Amenazas',me.thr],['Socios',me.soc],['Vasallos',me.vas||0],['Objetivos',me.mis]].map(([n,v])=>`<div><small>${n}</small><b>${fmt(v)}</b></div>`).join('')}</div>
 <p class="note">10 por planeta, 1 por cada 10k habitantes, 18 por nivel de ciencia, la fuerza de tu flota, la mitad de tus ingresos por turno, 40 por reliquia, 10 por nave de la Crisis o leviatán abatido, el 10 % de la puntuación de tus socios, el 25 % de la de tus vasallos y 5 por objetivo cumplido.</p>`;
 const cards=[];
 const card=(k,body)=>`<div class="tech"><div class="th"><b>${VIC[k].n}</b></div><p class="note" style="margin:2px 0 8px">${VIC[k].d}</p>${body}</div>`;
 if(V.conq){const n=G.f.length-1,el=n-riv.filter(i=>!isVas(i)).length;cards.push(card('conq',`<div class="ml"><span>${tr('Rivales eliminados o sometidos')}</span><span>${el} de ${n}</span></div>${meter(el,n)}`))}
 if(V.score){const i=r.findIndex(x=>x.o===0);cards.push(card('score',`<div class="ml"><span>Tu puesto</span><span>${i+1}.º de ${r.length}</span></div>${meter(G.turn,G.opt.limit)}<p class="note">${i===0?'Vas en cabeza.':`Te faltan ${fmt(r[0].s-r[i].s)} puntos para alcanzar a ${nameOf(r[0].o)}.`}</p>`))}
 return `<div class="cmd2w"><div>${left}</div><div><h3 style="margin-top:0">Objetivos</h3><p class="note">${tr('{0} cumplidos').replace('{0}',G.stats.mis||0)} · ${tr('Cada uno da una recompensa y 5 puntos.')}</p><div class="tech">${misHTML()}</div><h3>Formas de ganar</h3><div style="display:grid;gap:8px">${cards.join('')}</div></div></div>`}
function scienceEffect(c){return c.effect==='admin'?`+${Math.round(c.bonus*200)} ${tr('Capacidad administrativa')}`:`${c.effect==='ship'?'−':'+'}${Math.round(c.bonus*100)} % ${tr(BL[c.effect]||c.effect)}`}
function scienceIcon(c){const n=c.track+3;return `<svg class="sci-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" opacity=".4"/><path d="${Array.from({length:n},(_,i)=>{const a=i*Math.PI*2/n;return(i?'L':'M')+(24+15*Math.cos(a)).toFixed(2)+' '+(24+15*Math.sin(a)).toFixed(2)}).join(' ')}Z" fill="none" stroke="currentColor" stroke-width="2"/><g transform="translate(16 14)" fill="none" stroke="currentColor" stroke-width="1.3">${ICON[c.branch]}</g><rect x="31" y="30" width="13" height="14" rx="3" fill="#071725"/><text x="37" y="41" text-anchor="middle" fill="currentColor" font-size="11">${c.era}</text></svg>`}
function sciHTML(){const f=G.f[0],s=f.science,rates=scienceProduction(0),sp=empireSprawl(0);
 let h=`<h2>Ciencia y doctrina naval</h2><p class="sub">${tr('Tres disciplinas investigan simultáneamente. Los puntos se reservan por rama.')}</p><div class="tech"><div class="th"><b>${tr('Dispersión del Imperio')}</b><span>${fmt(sp.size)} / ${fmt(sp.capacity)}</span></div><p class="note">${tr('Coste de investigación')} +${Math.round((sp.mult-1)*100)} % · ${tr('Capacidad administrativa')} ${fmt(sp.capacity)}</p><p class="note">${tr('Cada colonia, sistema y población aumenta la dispersión. La administración amplía la capacidad.')}</p><button data-a="sciauto" aria-pressed="${s.auto}">${tr('Investigación automática segura')}</button><p class="note">${tr('La automatización evita tecnologías peligrosas. Cada tecnología peligrosa reduce la estabilidad en 2 puntos.')}</p></div><div class="science-branches">`;
 for(const [k,t] of Object.entries(TECH)){
  const id=s.active[k],c=SCI_CARDS[id],cost=c?scienceCost(0,id):0,count=scienceCount(0,k);
  h+=`<section class="science-branch" style="--tc:${TC[k]}"><h3>${sico(k)} ${t.n}</h3><p class="note">${t.d}</p><p class="note">+${fmt(rates[k])} / ${tr('turno')} · ${fmt(s.bank[k])} ${tr('en reserva')} · ${count}/25</p><p class="note">${tr('Nivel')} ${f.tech[k]}/${MAXL} · ${tr('Siguiente nivel')} ${count}/${SCI_LEVELS[Math.min(MAXL,f.tech[k]+1)]}</p>`;
  if(c)h+=`<article class="tech on science-card" style="--rarity:${SCI_RARITY[c.rarity].col}"><div class="th">${scienceIcon(c)}<span>${tr(SCI_RARITY[c.rarity].n)} · ${tr('Era')} ${c.era}</span></div><b>${tr(c.n)}</b><p class="note">${scienceEffect(c)}</p><div class="meter"><i style="width:${Math.min(100,s.bank[k]/cost*100)}%"></i></div><small>${fmt(cost)} ${tr('puntos')} · ${Math.max(1,Math.ceil((cost-s.bank[k])/Math.max(.001,rates[k])))} ${tr('turnos')}</small></article>`;
  else if(count===25)h+=`<p class="good">${tr('Rama completada.')}</p>`;
  else h+=`<p class="note warn">${tr('Elige una carta tecnológica')}</p>`;
  if(!c)for(const cid of scienceOffers(0,k)){const card=SCI_CARDS[cid],r=SCI_RARITY[card.rarity];h+=`<article class="tech science-card" style="--rarity:${r.col}"><div class="th">${scienceIcon(card)}<span>${tr(r.n)} · ${tr('Era')} ${card.era}</span></div><b>${tr(card.n)}</b><p class="note">${scienceEffect(card)}</p>${card.rarity==='danger'?`<p class="bad">${tr('Estabilidad')} −2</p>`:''}<div class="th"><small>${fmt(scienceCost(0,cid))} ${tr('puntos')}</small><button data-a="res" data-k="${cid}">${tr('Investigar ya')}</button></div></article>`}
  h+='</section>';
 }
 h+='</div><h3>'+tr('Catálogo y prerrequisitos')+'</h3><p class="note">'+tr('Cada era requiere cuatro descubrimientos por era anterior y la tecnología precedente de su línea.')+'</p>';
 for(const [k,t] of Object.entries(TECH))h+=`<details class="tech"><summary>${t.n} · ${scienceCount(0,k)}/25</summary><div class="science-catalog">${Object.values(SCI_CARDS).filter(c=>c.branch===k).map(c=>`<article class="science-entry" style="--rarity:${SCI_RARITY[c.rarity].col}"><b>${scienceIcon(c)}${tr(c.n)}</b><small>${tr('Era')} ${c.era} · ${tr(SCI_RARITY[c.rarity].n)} · ${scienceEffect(c)}</small><small>${tr('Requiere')} ${c.req.map(id=>tr(SCI_CARDS[id].n)).join(', ')||'—'}</small><small class="${s.done.includes(c.id)?'good':''}">${tr(s.done.includes(c.id)?'Descubierta':scienceEligible(0,c)?'Disponible':'Bloqueada')}</small></article>`).join('')}</div></details>`;
 const lo=loadoutOf(0),rts=f.rtech||[];
 h+=`<div class="cmd2" style="margin-top:10px"><div><h3>Doctrina táctica de flotas</h3><div class="tech"><p class="note" style="margin:0 0 8px">Adapta el armamento y la defensa de tus flotas estándar para contrarrestar a tus rivales o a la Crisis.</p>
 <div class="ml"><span>Armamento principal</span><span style="color:var(--ac)">${LOAD_W[lo.w].n}</span></div>
 <div class="seg tac" style="margin:4px 0 6px">${Object.entries(LOAD_W).map(([k,v])=>`<button data-a="low" data-k="${k}" aria-pressed="${lo.w===k}">${v.n}</button>`).join('')}</div>
 <p class="note" style="margin:0 0 10px">${LOAD_W[lo.w].d}</p>
 <div class="ml"><span>Defensa principal</span><span style="color:var(--ac)">${LOAD_D[lo.d].n}</span></div>
 <div class="seg tac" style="margin:4px 0 6px">${Object.entries(LOAD_D).map(([k,v])=>`<button data-a="lod" data-k="${k}" aria-pressed="${lo.d===k}">${v.n}</button>`).join('')}</div>
 <p class="note" style="margin:0">${LOAD_D[lo.d].d}</p></div></div>
 <div><h3>Tecnologías raras · ${rts.length}/${Object.keys(RTECH).length}</h3>`+
 (rts.length?rts.map(k=>RTECH[k]?`<div class="tech on" style="border-color:${RTECH[k].col}"><div class="th"><b style="color:${RTECH[k].col}">✦ ${RTECH[k].n}</b><span class="good">Descubierta</span></div><p class="note" style="margin:4px 0 0">${RTECH[k].d}</p></div>`:'').join(''):'<p class="note">Solo se descubren en anomalías espaciales y excavaciones de ruinas antiguas.</p>')+
 `<h3>Diseños de nave</h3><div class="list">${BUILDABLE.map(k=>{const t=T[k],s=st(k,0),u=unl(0,k);return `<div class="lr" style="border-bottom:1px solid var(--line)"><span style="display:flex;align-items:center;gap:8px">${shipSvg(k,u?col(0):'#56607a',22)}<b>${t.n}</b></span><small>${u?`vel. ${s.spd} · casco ${s.hp}${t.atk?' · ataque '+s.atk:''}`:'Requiere '+reqTxt(k)}</small></div>`}).join('')}</div></div></div>`;
 return h}
const TC={fis:'#4fb8ff',ing:'#ff9340',bio:'#7be08f'};
let plTab='res',confirmWar=0,PZ={},dipTab='emp',logTab='sit',logFilt='all',logQ='',docTab='doc';


// Textos de ayuda de presentación. Las reglas permanecen en logic.js.
/* emblemas de la identidad política: iconos en trazo y color de cada opción */
const POL_IC={
 individual:'<circle cx="12" cy="7" r="3"/><path d="M6 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="4" cy="10" r="2"/><circle cx="20" cy="10" r="2"/><path d="M1 18c0-2 1.3-3.4 3-3.4M23 18c0-2-1.3-3.4-3-3.4"/>',
 hive:'<path d="M12 2.5l3.5 2v4l-3.5 2-3.5-2v-4z"/><path d="M7.5 10.5l3.5 2v4l-3.5 2-3.5-2v-4z"/><path d="M16.5 10.5l3.5 2v4l-3.5 2-3.5-2v-4z"/><circle cx="12" cy="20.5" r="1"/>',
 machine:'<rect x="7" y="7" width="10" height="10" rx="1.5"/><circle cx="12" cy="12" r="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
 mil:'<path d="M3 3l10 10M11 15l4-4M13 13l4 4M21 3L11 13M9 11l4 4M11 13l-4 4"/>',
 pac:'<path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19l9-9M10 14h4M13 11V7"/>',
 xen:'<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-22 12 12)"/>',
 ais:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M12 7v10M8 11h8"/>',
 mat:'<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(120 12 12)"/>',
 esp:'<path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M12 1.5v2M12 20.5v2M4.5 4.5l1.4 1.4M19.5 4.5l-1.4 1.4"/>',
 igu:'<circle cx="12" cy="6.5" r="3"/><circle cx="6" cy="16.5" r="3"/><circle cx="18" cy="16.5" r="3"/><path d="M10.4 9l-2.6 4.6M13.6 9l2.6 4.6M9 16.5h6"/>',
 aut:'<path d="M12 3l9.5 17h-19z"/><path d="M7.6 12h8.8M5.1 16.5h13.8"/>',
 dem:'<path d="M3 9l9-5.5L21 9z"/><path d="M5.5 9v9M10 9v9M14 9v9M18.5 9v9M3 20.5h18"/>',
 oli:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
 imp:'<path d="M3 8l4.5 4.5L12 5l4.5 7.5L21 8l-2 11H5z"/><path d="M5 15.5h14"/><circle cx="12" cy="3" r="1"/>',
 corp:'<path d="M3 20.5h18"/><path d="M5 20V13h3v7M10.5 20V9h3v11M16 20V5h3v15"/><path d="M4 9l5-4 4 2 7-5"/>',
 ges:'<circle cx="12" cy="12" r="2.6"/><circle cx="4" cy="5.5" r="1.8"/><circle cx="20" cy="5.5" r="1.8"/><circle cx="4" cy="18.5" r="1.8"/><circle cx="20" cy="18.5" r="1.8"/><path d="M5.6 6.8l4.3 3.5M18.4 6.8l-4.3 3.5M5.6 17.2l4.3-3.5M18.4 17.2l-4.3-3.5M5.8 5.5h12.4M5.8 18.5h12.4"/>',
 trade:'<path d="M3 8h15M14 4l4 4-4 4M21 16H6M10 12l-4 4 4 4"/>',
 stab:'<path d="M12 3v17M7 20.5h10M4 7h16M12 3l-1.5 2h3z"/><path d="M4 7l-2.5 6h5zM20 7l-2.5 6h5z"/>',
 fac:'<path d="M2.5 20.5V11l5 3v-3l5 3v-3l5 3V4h4v16.5z"/><path d="M6 17.5h2M11 17.5h2"/>',
 mine:'<path d="M12 2.5l6.5 7L12 21.5 5.5 9.5z"/><path d="M5.5 9.5h13M9 9.5l3 12 3-12M9 9.5l3-7 3 7"/>',
 scan:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12l6.4-6.4"/><circle cx="16" cy="15" r="1"/>',
 spd:'<path d="M3 6l6 6-6 6M10 6l6 6-6 6M17 6l4 6-4 6"/>',
 grow:'<path d="M12 21.5V11"/><path d="M12 12C12 7 8.5 4.5 3.5 4.5c0 4.5 3.5 7.5 8.5 7.5zM12 15c0-4.3 3-6.5 8.5-6.5 0 4.3-3.2 6.5-8.5 6.5z"/>',
 ship:'<path d="M12 2l3.5 8v8L12 21l-3.5-3v-8z"/><path d="M8.5 12l-5 4.5v2.5l5-1.5M15.5 12l5 4.5v2.5l-5-1.5M12 7v4"/>',
 admin:'<rect x="5" y="2.5" width="14" height="19" rx="1.5"/><path d="M8.5 7.5h7M8.5 11.5h7M8.5 15.5h4"/>',
 tax:'<circle cx="12" cy="12" r="9"/><path d="M15 8.6c-.8-1-1.9-1.6-3.2-1.6-1.8 0-3.2 1-3.2 2.4s1.4 2 3.4 2.5 3.4 1.1 3.4 2.6-1.5 2.5-3.4 2.5c-1.4 0-2.6-.6-3.4-1.6M12 4.5V7M12 17v2.5"/>',
 hp:'<path d="M12 2.5l8.5 5v9L12 21.5l-8.5-5v-9z"/><path d="M12 7.5l4.3 2.5v4.5L12 17l-4.3-2.5V10z"/>',
 def:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
 sci:'<path d="M9 2.5h6M10 2.5v6L4.5 19a1.6 1.6 0 001.4 2.5h12.2a1.6 1.6 0 001.4-2.5L14 8.5v-6"/><path d="M7 15h10"/>',
 coh:'<path d="M12 2.5l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7L12 16.8l-5.9 3.7 1.7-6.7-5.3-4.4 6.9-.5z"/>',
 atk:'<path d="M3 3l10 10M11 15l4-4M13 13l4 4M21 3L11 13M9 11l4 4M11 13l-4 4"/>',
 rep:'<rect x="4" y="10" width="16" height="11" rx="1"/><path d="M9 10V3.5h6V10M10.5 6h3M4 14.5h16"/>',
 dic:'<rect x="2.5" y="8.5" width="10" height="7" rx="3.5"/><rect x="11.5" y="8.5" width="10" height="7" rx="3.5"/><path d="M12 3v3M12 18v3"/>',
 sup:'<path d="M5 21.5V2.5"/><path d="M5 3.5h14l-3.2 4.5L19 12.5H5"/><path d="M11 5.6l.8 1.5 1.6.2-1.2 1.1.3 1.6-1.5-.8-1.5.8.3-1.6-1.2-1.1 1.6-.2z"/>',
 jun:'<path d="M12 2.5l2.4 5 5.4.6-4 3.7 1.1 5.3L12 14.4l-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z"/><path d="M5.5 19.5l6.5 2.5 6.5-2.5"/>'};
const POL_COL={individual:'#4fd8ef',hive:'#9be15d',machine:'#7fa8ff',mil:'#ff6b5b',pac:'#7be08f',xen:'#4fd8ef',ais:'#f4c14e',mat:'#7fa8ff',esp:'#b48cff',igu:'#5fe3b0',aut:'#ff9340',
 dem:'#6fd3ff',oli:'#7fa8ff',imp:'#f4c14e',corp:'#ffb347',ges:'#b48cff',rep:'#5fe3b0',dic:'#ff5d73',sup:'#ff9340',jun:'#d4b072',atk:'#ff6b5b',stab:'#7be08f',trade:'#4fd8ef',def:'#f4c14e',sci:'#7fa8ff',coh:'#b48cff',grow:'#5fe3b0',mine:'#ff9340',fac:'#ff9340',scan:'#4fd8ef',spd:'#4fd8ef',ship:'#c9d6e2',admin:'#f4c14e',tax:'#f4c14e',hp:'#c9d6e2'};
/* emblema hexagonal grande (tarjetas) o icono simple (fichas del resumen) */
function polEmb(k,big){const c=POL_COL[k]||'var(--ac)',p=POL_IC[k]||POL_IC.coh;
 return big?`<svg class="pol-emb" viewBox="0 0 48 48" style="--pc:${c}" aria-hidden="true"><polygon points="24,2 43,13 43,35 24,46 5,35 5,13" class="pol-hex"/><polygon points="24,6 39.5,15 39.5,33 24,42 8.5,33 8.5,15" class="pol-hex2"/><g transform="translate(12 12)">${p}</g></svg>`
 :`<svg class="pol-ic" viewBox="0 0 24 24" style="--pc:${c}" aria-hidden="true">${p}</svg>`}
const POL_EFFECT_LABELS={"atk": "ataque de naves", "sci": "ciencia de todas las ramas", "fac": "ingresos de fábricas", "grow": "crecimiento de población", "mine": "mineral de minas", "tax": "ingresos por impuestos", "trade": "ingresos de comercio", "ship": "coste y mantenimiento de naves", "scan": "alcance de sensores", "spd": "velocidad de naves", "stab": "puntos de estabilidad", "coh": "producción de cohesión"};
const POL_ETH={"mil": "Prioriza la fuerza militar y mejora el ataque de tus naves.", "pac": "Rechaza la guerra y busca la estabilidad interna, que mantiene productivas las colonias.", "xen": "Abierto a otras especies: favorece el intercambio y aumenta los ingresos de comercio.", "ais": "Desconfía de las demás especies: protege su territorio y refuerza las defensas planetarias.", "mat": "Separa el Estado de la fe, da prioridad a la ciencia y aumenta su producción.", "esp": "La fe une al pueblo y refuerza la cohesión, que permite adoptar doctrinas y mantener edictos.", "igu": "Defiende la igualdad entre ciudadanos y acelera el crecimiento de población.", "aut": "Gobierna con mano dura, impone el orden y aumenta el mineral producido por las minas."},POL_AUTH={"dem": "Gobierno representativo. Aumenta la cohesión, celebra elecciones cada 20 turnos y es incompatible con la convicción Autoritario.", "oli": "Gobierno de especialistas. Aumenta la producción de ciencia.", "imp": "Poder dinástico. Refuerza las defensas planetarias y es incompatible con la convicción Igualitario.", "corp": "Gobierno comercial. Mejora el comercio y permite abrir sucursales con socios en paz.", "ges": "Una conciencia compartida gobierna el imperio. Solo está disponible para Coro o Núcleo sintético.", "rep": "Gobierno elegido. Cada 20 turnos hay elecciones entre las facciones con más apoyo y el ganador da un bono a su prioridad mientras gobierna.", "dic": "Poder absoluto sin elecciones ni facciones. Los trabajos forzados aumentan la producción, pero la opresión crece y provoca disturbios y rebeliones.", "sup": "Tu especie por encima de las demás. Más cohesión en guerra; los planetas conquistados a otras especies quedan sometidos y los demás imperios desconfían de ti. Incompatible con la convicción Xenófilo.", "jun": "Los militares gobiernan tras un golpe de Estado, sin elecciones. Solo se llega a ella por un golpe."},POL_MODE={"individual": "Ciudadanos independientes. Reparte tres puntos de convicción y atiende a sus facciones políticas.", "hive": "Una conciencia orgánica compartida. Sustituye las convicciones, usa Mente unida y no tiene facciones políticas. Aporta un 6 % de crecimiento en total.", "machine": "Una conciencia artificial compartida. Sustituye las convicciones y no tiene facciones políticas. Aporta un 6 % de casco de naves. Su penalización de crecimiento compensa el bono de Mente unida."};
function politicalEffect(key,value){const amount=Math.round(Math.abs(value)*(key==='stab'||key==='admin'?1:100)),negative=key==='ship'?value>0:value<0;
 const name=POL_EFFECT_LABELS[key]||(key==='admin'?'Capacidad administrativa':BL[key]||key);
 return `${negative?'−':'+'}${amount}${key==='stab'||key==='admin'?'':' %'} ${tr(name)}`;
}
/* efectos de una autoridad: el bono base más los propios de su régimen */
function authFx(k){const A=AUTHORITIES[k],b={[A.effect]:.03};for(const [e,v] of Object.entries(A.fx||{}))b[e]=(b[e]||0)+v;return Object.entries(b).map(([e,v])=>politicalEffect(e,v)).join(' · ')}
function pillarRequirement(id){const c=CIVICS[id];return c.eth?tr('Requiere la convicción')+' '+tr(ETHICS[c.eth].n):c.auth?tr('Requiere la autoridad')+' '+tr(AUTHORITIES[c.auth].n):tr('Sin requisitos adicionales')}
function identitySummary(g){const bonuses={},add=(k,v)=>bonuses[k]=(bonuses[k]||0)+v;
 for(const [k,v] of Object.entries(g.ethics))if(ETHICS[k])add(ETHICS[k].effect,v*(ETHICS[k].effect==='stab'?3:.04));
 add(AUTHORITIES[g.authority].effect,.03);for(const [e,v] of Object.entries(AUTHORITIES[g.authority].fx||{}))add(e,v);
 if(g.gestalt==='hive')add('grow',.03);if(g.gestalt==='machine'){add('grow',-.03);add('hp',.06)}
 for(const id of g.civics){const c=CIVICS[id];if(c)add(c.effect,c.effect==='stab'?5:c.effect==='admin'?15:.06)}
 return `<aside class="pol-summary"><h4>${tr('Efectos totales de esta identidad')}</h4><ul>${Object.entries(bonuses).filter(([,v])=>Math.abs(v)>.00001).map(([k,v])=>`<li style="--pc:${POL_COL[k]||'var(--ac)'}">${polEmb(k)}${politicalEffect(k,v)}</li>`).join('')}</ul><p class="note">${tr('Estos bonos reúnen conciencia, convicciones, autoridad y pilares. Se combinan con los rasgos de especie, las tecnologías y las condiciones de cada colonia.')}</p></aside>`;
}
function identityIssues(g){const issues=[];
 if(!g.gestalt&&Object.values(g.ethics).reduce((a,b)=>a+b,0)!==3)issues.push('Reparte exactamente tres puntos de convicción.');
 const no=AUTHORITIES[g.authority]?.no;if(no&&g.ethics[no])issues.push({dem:'La Asamblea no admite la convicción Autoritario.',imp:'La Dinastía no admite la convicción Igualitario.',sup:'La Supremacía no admite la convicción Xenófilo.'}[g.authority]);
 if(g.civics.length!==2||g.civics.some(id=>!civicCompatible(id,g)))issues.push('Elige exactamente dos pilares compatibles.');return issues;
}
function identityPillars(g,selected,slots,setup){const draw=([id,c])=>{
 const compatible=civicCompatible(id,g),on=selected.includes(id),full=!on&&selected.length>=slots;
 return `<button class="pol-card pol-tile${compatible&&full?' pol-wait':''}" style="--pc:${POL_COL[c.effect]}" ${setup?`data-civic="${id}"`:`data-a="govpick" data-k="${id}"`} aria-pressed="${on}" ${!compatible||full?'disabled':''}>${polEmb(c.effect,1)}<div class="pol-tx"><b>${tr(c.n)}</b><strong>${politicalEffect(c.effect,c.effect==='stab'?5:c.effect==='admin'?15:.06)}</strong><small>${pillarRequirement(id)}</small>${c.effect==='admin'?`<small>${tr('Amplía la capacidad administrativa y reduce el exceso de tamaño que encarece la investigación.')}</small>`:''}${compatible&&full?`<small class="pol-full">${tr('Desmarca un pilar antes de elegir otro.')}</small>`:''}</div>${on?'<i class="pol-chk">✓</i>':''}</button>`};const list=Object.entries(CIVICS),available=list.filter(([id])=>civicCompatible(id,g)),locked=list.filter(([id])=>!civicCompatible(id,g));return `<div class="pol-grid pol-tiles">${available.map(draw).join('')}</div>${locked.length?`<details class="pol-catalog"><summary>${tr('Ver pilares con otros requisitos')} (${locked.length})</summary><div class="pol-grid pol-tiles">${locked.map(draw).join('')}</div></details>`:''}`}

let civicDraft=null;
function governmentEffect(key,value){return key==='admin'?`+15 ${tr('Capacidad administrativa')}`:key==='stab'?`+5 ${tr('Estabilidad')}`:`${key==='ship'?'−':'+'}${Math.round(value*100)} % ${tr(key==='coh'?'Cohesión':BL[key]||key)}`}
function governmentHTML(){const f=G.f[0],g=f.gov,slots=civicSlots(0),factions=factionReport(0);
 if(!civicDraft)civicDraft=[...g.civics];
 let h=`<h3>${tr('Identidad política')}</h3><p class="note">${tr('La conciencia define quién forma tu imperio. Las convicciones marcan sus prioridades, la autoridad organiza el poder y los pilares añaden especializaciones.')}</p><div class="pol-grid"><article class="pol-card pol-tile" aria-pressed="true" style="--pc:${POL_COL[g.gestalt||'individual']}">${polEmb(g.gestalt||'individual',1)}<div class="pol-tx"><b>${tr(g.gestalt==='hive'?'Coro':g.gestalt==='machine'?'Núcleo sintético':'Individual')}</b><p>${tr(POL_MODE[g.gestalt||'individual'])}</p></div></article><article class="pol-card pol-tile" aria-pressed="true" style="--pc:${POL_COL[g.authority]}">${polEmb(g.authority,1)}<div class="pol-tx"><b>${tr(AUTHORITIES[g.authority].n)}</b><p>${tr(POL_AUTH[g.authority])}</p><strong>${authFx(g.authority)}</strong></div></article></div>${g.gestalt?'':`<div class="pol-grid">${Object.entries(g.ethics).filter(([,v])=>v>0).map(([k,v])=>`<article class="pol-card pol-tile" aria-pressed="true" style="--pc:${POL_COL[k]}">${polEmb(k,1)}<div class="pol-tx"><b>${v===2?tr('Ferviente')+' ':''}${tr(ETHICS[k].n)} · ${v}/2</b><p>${tr(POL_ETH[k])}</p><strong>${politicalEffect(ETHICS[k].effect,v*(ETHICS[k].effect==='stab'?3:.04))}</strong></div></article>`).join('')}</div>`}${identitySummary(g)}<h3>${tr('Pilares')} ${g.civics.length}/${slots}</h3><p class="note">${tr('Los pilares especializan tu imperio. Sus bonos se suman a los de convicciones y autoridad.')}</p><p class="note">${tr('Elige dos pilares compatibles. El tercer espacio requiere 15 niveles tecnológicos.')}</p><p><b>${tr('Pilares vigentes')}</b> · ${g.civics.map(id=>tr(CIVICS[id].n)).join(' · ')}</p><p class="note">${tr('La selección prepara una reforma. Los bonos del resumen cambian al aplicarla.')}</p>${identityPillars(g,civicDraft,slots,false)}<p class="note">${tr('Reformar cuesta 100 de cohesión y tiene una espera de 20 turnos.')}</p><p class="note">${tr('Cohesión necesaria')} ${fmt(f.coh)}/100 · ${tr('Espera restante')} ${Math.max(0,20-(G.turn-g.reform))} ${tr('turnos')}</p><button data-a="govreform" ${validIdentity({...g,civics:civicDraft},slots)&&civicDraft.some(id=>!g.civics.includes(id))&&f.coh>=100&&G.turn-g.reform>=20?'':'disabled'}>${tr('Reformar pilares')}</button><h3>${tr('Facciones internas')}</h3><p class="note">${tr('Apoyo es la proporción de población representada. Aprobación indica si cumples la demanda de esa corriente. Juntos determinan su efecto sobre cohesión y estabilidad.')}</p><p class="note">${tr('La cohesión se gasta en doctrinas, edictos y reformas. La estabilidad influye en la producción de cada colonia.')}</p><div class="pol-summary">${tr('Cohesión política')} ${factionCohesion(0).toFixed(1)} / ${tr('turno')} · ${tr('Estabilidad')} ${factionStability(0).toFixed(1)} · ${tr('Mantenimiento civil')} ${civilUpkeep(0)}</div>`;
 h+=g.gestalt?`<p class="note">${tr('La Mente unida utiliza los tres puntos y no tiene facciones políticas.')}</p>`:`<div class="cmd2">${factions.map(x=>`<article class="tech"><div class="th"><b>${tr(ETHICS[x.k].n)}</b><span>${tr('Apoyo')} ${(x.support*100).toFixed(1)} %</span></div><p class="${x.met?'good':'bad'}">${tr('Aprobación')} ${x.approval} % · ${tr(x.demand)} ${x.met?'✓':'×'}</p></article>`).join('')}</div>`;
 h+=regimeHTML(f)+rightsHTML(f);
 h+=`<h3>${tr('Consejo de líderes')} ${g.leaders.length}/12</h3><p class="note">${tr('Reclutar cuesta 80 créditos. Cada líder mantiene 2 créditos por turno y gana experiencia al ejercer.')}</p><div class="cmd3">`;
 for(const [k,t] of Object.entries(TECH)){const l=civilLeader(0,'sci',k);h+=`<article class="tech"><b>${tr('Científico')} · ${t.n}</b>${l?leaderHTML(l):`<p>${tr('Sin asignar')}</p><button data-a="govrecruit" data-role="sci" data-k="${k}" ${f.cr>=80&&g.leaders.length<12?'':'disabled'}>${tr('Reclutar')}</button>`}</article>`}
 h+='</div><div class="cmd2">';
 for(const p of myP()){const l=civilLeader(0,'gov',p.id);h+=`<article class="tech"><b>${tr('Gobernador civil')} · ${escH(p.name)}</b>${l?leaderHTML(l):`<button data-a="govrecruit" data-role="gov" data-k="${p.id}" ${f.cr>=80&&g.leaders.length<12?'':'disabled'}>${tr('Reclutar')}</button>`}</article>`}
 h+='</div>';
 h+=`<h3>${tr('Almirantes')}</h3><div class="cmd2">${myS().filter(s=>s.adm).map(s=>`<article class="tech"><b>${escH(s.adm.n)}</b><p>${tr(ADMT[s.adm.t].n)} · ${escH(s.name)}</p><small>${tr(ADMT[s.adm.t].d)}</small></article>`).join('')}</div>`;
 for(const l of g.leaders.filter(l=>l.target===null))h+=`<article class="tech"><b>${tr('Sin asignar')}</b>${leaderHTML(l)}</article>`;
 if(g.authority==='corp')h+=`<h3>${tr('Sucursales comerciales')}</h3><p class="note">${tr('Una sucursal cuesta 180 créditos y requiere comercio y paz. Cada socio aporta un 5 % de sus ingresos y recibe un 2 % adicional, sin perder ingresos.')}</p>${rivals().filter(o=>G.f[o].alive&&G.dip[o]?.met).map(o=>`<div class="tech"><b>${escH(emp(o))}</b><button data-a="govbranch" data-k="${o}" ${canOpenBranch(0,o)?'':'disabled'}>${tr(g.branches.includes(o)?'Activa':'Abrir sucursal')}</button></div>`).join('')}`;
 return h;
}
/* régimen: elecciones, opresión, sometidos y riesgo de golpe */
const RIGHT_COL={ciu:'#5fe3b0',res:'#4fd8ef',ser:'#ff5d73'};
const rightFx=r=>[...Object.entries(RIGHTS[r].b).map(([k,v])=>`${v>1?'+':'−'}${Math.round(Math.abs(v-1)*100)} % ${tr(BL[k])}`),RIGHTS[r].unr<1?tr('convivencia fácil'):RIGHTS[r].unr>1?tr('doble tensión'):tr('tensión normal')].join(' · ');
// derechos de cada especie del imperio y permiso para migrar
function rightsHTML(f){const me=spKey(0),l=empSpecies(0).filter(x=>x.k!==me),op=f.mig!==false,e=f.gov?.ethics||{};
 let h=`<h3 class="pol-h">${tr('Especies y derechos')}</h3><div class="pol-acts"><button data-a="mig" aria-pressed="${op}">${tr(op?'Migración abierta':'Migración cerrada')}<small>${tr(op?'La gente se muda sola de los mundos llenos o de mal clima a otros con sitio':'Nadie cambia de planeta por su cuenta')}</small></button></div>`;
 if(!l.length)return h+`<p class="note">${tr('Todos tus habitantes son de tu especie. Si conquistas planetas o acoges refugiados, aquí decidirás sus derechos.')}</p>`;
 h+=`<p class="note">${tr('Cambiar los derechos de una especie cuesta 25 de cohesión y no se puede repetir en 10 turnos.')}${e.xen?' '+tr('Tu imperio Xenófilo lleva mejor la convivencia.'):e.ais?' '+tr('Tu imperio Xenófobo lleva peor la convivencia.'):''}</p>`;
 return h+l.map(x=>{const cur=rightOf(0,x.k),cd=rightCd(0,x.k);return `<div class="rgt" style="--pc:${x.r.col}">${spFace(x,46)}<div class="rgn"><b style="color:${x.r.col}">${x.r.n}</b><small>${fmt(x.n)}k${cd?` · ${tr('se puede cambiar en')} ${cd} ${tr('turnos')}`:''}</small></div><div class="rgb">${Object.entries(RIGHTS).map(([r,d])=>{const on=r===cur,al=canRight(0,r);
  return `<button data-a="right" data-k="${x.k}" data-r="${r}" style="--rc:${RIGHT_COL[r]}" aria-pressed="${on}" title="${escH(tr(d.d))}" ${on||(al&&!cd&&f.coh>=RIGHT_COH)?'':'disabled'}><b>${tr(d.n)}</b><small>${al?rightFx(r):tr('Incompatible con')+' '+tr(ETHICS[d.no.find(q=>e[q])].n)}</small></button>`}).join('')}</div></div>`}).join('')}
function regimeHTML(f){const g=f.gov,A=AUTHORITIES[g.authority];if(g.gestalt||!A)return '';
 const bar=(v,c)=>`<div class="pol-bar"><i style="width:${Math.max(0,Math.min(100,v))}%;background:${c}"></i></div>`;
 let h=`<h3 class="pol-h">${tr('Régimen')} · ${tr(A.n)}</h3><div class="pol-reg" style="--pc:${POL_COL[g.authority]}">${polEmb(g.authority,1)}<div class="pol-tx"><b>${tr(A.n)}</b><span class="pol-d">${tr(POL_AUTH[g.authority])}</span><strong>${authFx(g.authority)}</strong></div></div>`;
 if(A.elec){const r=g.ruler,m=r&&factionReport(0).find(x=>x.k===r.k);
  h+=`<div class="pol-reg" style="--pc:${r?POL_COL[r.k]:'var(--ac)'}">${r?`${polEmb(r.k,1)}<div class="pol-tx"><b>${tr('Gobernante')} · ${escH(r.n)} · ${tr(ETHICS[r.k].n)}</b><strong>${politicalEffect(ETHICS[r.k].effect,ETHICS[r.k].effect==='stab'?5:RULER_B)}</strong><small>${tr('Programa')}: ${tr(m?.demand||'')} · <span class="${m?.met?'good':'bad'}">${tr(m?.met?'Cumplido':'Sin cumplir')}</span> · ${tr('Turnos cumplidos')} ${r.ok}/${r.d}</small></div>`:`<div class="pol-tx"><b>${tr('Sin gobernante electo')}</b><small>${tr('Las primeras elecciones darán el poder a una facción.')}</small></div>`}</div>
  <p class="note">${tr('Próximas elecciones en')} ${Math.max(0,(g.next??G.turn)-G.turn)} ${tr('turnos')}. ${tr('Cada candidato representa a una facción. Si cumples la demanda del gobernante, su partido tiene más fácil la reelección.')}</p>`}
 if(g.authority==='dic'){const o=g.opp||0,riot=myP().filter(p=>p.riot>G.turn);
  h+=`<div class="pol-reg" style="--pc:${o>70?'#ff5d73':o>40?'#f4c14e':'#4fd8ef'}"><div class="pol-tx"><b>${tr('Opresión')} ${Math.round(o)}/100</b>${bar(o,'var(--pc)')}<small>${tr('Sube cada turno. Por encima de 40 provoca disturbios en planetas inestables; por encima de 70 pueden sublevarse e independizarse.')}</small>${riot.length?`<small class="bad">${tr('Disturbios')}: ${riot.map(p=>escH(p.name)).join(', ')}</small>`:''}</div></div>
  <div class="pol-acts"><button data-a="regpol" aria-pressed="${!!g.pol}">${tr(g.pol?'Disolver la policía secreta':'Crear policía secreta')}<small>${tr('+10 estabilidad · 1 cr por planeta y turno · la opresión sube más rápido')}</small></button><button data-a="regprop" ${f.coh>=60&&o>0?'':'disabled'}>${tr('Propaganda')}<small>${tr('60 de cohesión · −15 opresión')}</small></button><button data-a="regpurge" ${g.purge>G.turn?'disabled':''}>${tr('Purga')}<small>${tr('+12 estabilidad 10 turnos · +20 opresión · −5 % población')}</small></button><button data-a="regdemo" ${canDemo(0)?'':'disabled'}>${tr('Transición a la República')}<small>${tr('150 de cohesión · opresión de 30 o menos')}</small></button></div><p class="note">${tr('La Dictadura suprime las facciones políticas.')}</p>`}
 if(g.authority==='jun'){const t=G.turn-(g.since||0);h+=`<p class="note">${tr('Turnos en el poder')} ${t}. ${tr('Tras 30 turnos puedes devolver el poder a los civiles por 100 de cohesión.')}</p><div class="pol-acts"><button data-a="regelec" ${canJunElec(0)?'':'disabled'}>${tr('Convocar elecciones')}<small>${tr('Pasas a República · 100 de cohesión')}</small></button></div>`}
 if(g.authority==='sup'){const sp=myP().filter(p=>p.subj);
  h+=`<p class="note">${tr('Sometido: +25 % producción y −20 estabilidad; puede sublevarse. Asimilando: −25 % producción y −5 estabilidad durante 25 turnos; después se integra en tu pueblo.')}</p>${sp.length?`<div class="pol-grid pol-tiles">${sp.map(p=>{const som=p.subj.m==='som';return `<div class="pol-card pol-tile" style="--pc:${som?'#ff5d73':'#5fe3b0'}">${polEmb(som?'dic':'igu',1)}<div class="pol-tx"><b>${escH(p.name)}</b><strong>${tr(som?'Sometido':'Asimilando')}${som?'':` · ${Math.min(25,G.turn-p.subj.t)}/25`}</strong><small>${tr('Estabilidad')} ${stab(p)}${p.riot>G.turn?' · '+tr('Disturbios'):''}</small><button data-a="regsubj" data-k="${p.id}">${tr(som?'Asimilar':'Someter')}</button></div></div>`}).join('')}</div>`:`<p class="note">${tr('No tienes planetas conquistados a otras especies.')}</p>`}`}
 if(!['dic','jun','sup'].includes(g.authority)&&g.unrest>0)h+=`<div class="pol-reg" style="--pc:#f4c14e"><div class="pol-tx"><b>${tr('Descontento militar')} ${g.unrest}/${COUP_T}</b>${bar(g.unrest/COUP_T*100,'var(--pc)')}<small>${tr('Si la estabilidad media sigue por debajo de 35, el ejército puede dar un golpe de Estado.')}</small></div></div>`;
 if(g.resist>G.turn)h+=`<p class="note bad">${tr('Golpe sofocado: −10 estabilidad durante')} ${g.resist-G.turn} ${tr('turnos')}.</p>`;
 return h}
function leaderHTML(l){const names={analitico:'Analítico',organizador:'Organizador',mediador:'Mediador'};return `<p>${escH(l.n)} · ${tr('Nivel')} ${leaderLevel(l)} · ${tr(names[l.trait])}</p><p class="note">${l.role==='sci'?(l.target===null?tr('Sin asignar'):'+'+Math.round((scientistMult(0,l.target)-1)*100)+' % '+tr('Investigación')):'+'+(l.trait==='mediador'?leaderLevel(l)*2:leaderLevel(l))+' '+tr('Estabilidad')+(l.trait==='organizador'?' · +'+leaderLevel(l)*2+' % '+tr(BL.fac):'')}</p><small>${fmt(l.xp)} XP${l.trait==='organizador'?' · +20 % XP':''}</small><select data-leaderassign="${l.id}" aria-label="${tr('Asignación')}"><option value="">${tr('Sin asignar')}</option>${(l.role==='sci'?Object.entries(TECH).map(([k,t])=>[k,t.n]):myP().map(p=>[p.id,p.name])).map(([k,n])=>`<option value="${k}" ${String(l.target)===String(k)?'selected':''} ${civilLeader(0,l.role,k)&&civilLeader(0,l.role,k)!==l?'disabled':''}>${escH(tr(n))}</option>`).join('')}</select><button data-a="govdismiss" data-k="${l.id}">${tr('Destituir')}</button>`}

function docHTML(){const f=G.f[0],ds=f.doc||[],n=ds.length,cost=docCost(n),cr=cohRate(0),eds=f.edicts||[],rels=f.relics||[];
 let h=`<h2>Doctrinas y gobierno</h2><p class="sub">Cohesión: <b>${fmt(f.coh||0)}</b> (${cr>=0?'+':''}${cr.toFixed(1)}/t) · ${n}/12 rasgos</p>
 <div class="tabs"><button data-doctab="gov" aria-pressed="${docTab==='gov'}">${tr('Gobierno')}</button><button data-doctab="doc" aria-pressed="${docTab==='doc'}">Doctrinas</button><button data-doctab="ed" aria-pressed="${docTab==='ed'}">Edictos${eds.length?' ('+eds.length+')':''}</button><button data-doctab="rel" aria-pressed="${docTab==='rel'}">Reliquias${rels.length?' ('+rels.length+')':''}</button></div>`;
 if(docTab==='gov')return h+governmentHTML();
 if(docTab==='ed'){
  h+=`<p class="note" style="margin:0 0 10px">Activar un edicto cuesta <b>${EDICT_ACT} cohesión</b> y mantiene un coste por turno. Si tu cohesión llega a 0, los edictos se suspenden.</p><div class="cmd2">`;
  return h+Object.entries(EDICTS).map(([k,e])=>{const on=eds.includes(k),ok=on||(f.coh||0)>=EDICT_ACT;
   return `<div class="tech${on?' on':''}"><div class="th"><b>${e.n}</b><button class="${on?'danger':'pri'}" data-a="edict" data-k="${k}" ${ok?'':'disabled'}>${on?'Desactivar':'Activar ('+EDICT_ACT+')'}</button></div><p class="note" style="margin:4px 0 0">${e.d}</p></div>`}).join('')+'</div>'}
 if(docTab==='rel'){
  if(!rels.length)return h+`<div class="tech"><b>Sin reliquias todavía</b><p class="note" style="margin:4px 0 0">Excava planetas propios con <b>Ruinas antiguas</b> o <b>Mundo hogar abandonado</b> (o derrota a la Crisis Galáctica) para conseguir Reliquias permanentes.</p></div>`;
  return h+`<div class="cmd2">`+rels.map(k=>{const r=RELICS[k];return `<div class="tech on" style="border-color:${r.col}"><div class="th"><b style="color:${r.col}">${r.n}</b><span class="good">Pasiva</span></div><p class="note" style="margin:4px 0 0">${r.d}</p></div>`}).join('')+'</div>'}
 if(n<12)h+=`<div class="ml" style="margin-top:4px"><span>Siguiente rasgo: ${fmt(cost)} cohesión</span><span>${Math.min(100,Math.round((f.coh||0)/cost*100))} %</span></div><div class="meter"><i style="width:${Math.min(100,(f.coh||0)/cost*100)}%"></i></div>`;
 h+=`<h3>Senda de Ascensión</h3>`;
 if(f.asc){const a=ASCENSIONS[f.asc];h+=`<div class="tech on" style="border-color:${a.col}"><div class="th"><b style="color:${a.col}">${a.n}</b><span class="good">Activa</span></div><p class="note" style="margin:4px 0 0">${a.d}</p></div>`}
 else if(canAscend(0)){h+=`<p class="note good" style="margin:0 0 8px">¡Elige una Senda de Ascensión permanente para tu imperio!</p><div class="cmd3">`+Object.entries(ASCENSIONS).map(([k,a])=>`<div class="tech" style="border-color:${a.col}"><div class="th"><b style="color:${a.col}">${a.n}</b><button class="pri" data-a="asc" data-k="${k}">Elegir</button></div><p class="note" style="margin:4px 0 0">${a.d}</p></div>`).join('')+'</div>'}
 else h+=`<p class="note" style="margin:0 0 10px">Adopta ${ASC_NEED} rasgos de doctrina (${n}/${ASC_NEED}) para desbloquear una Senda de Ascensión única.</p>`;
 h+=`<h3>Árboles de doctrina</h3><div class="cmd2">`+Object.entries(DOCTRINES).map(([tr,D])=>`<div class="tech"><div class="th"><b style="color:${D.col}">${D.n}</b><span>${D.perks.filter(x=>ds.includes(x.k)).length}/3</span></div>${D.perks.map((pk,i)=>{const got=ds.includes(pk.k),ok=canPickPerk(0,tr,i);return `<div class="perk${got?' got':''}"><div><b>${pk.n}</b><small>${pk.d}</small></div>${got?'<span class="good">✓</span>':`<button class="${ok?'pri':''}" data-a="perk" data-tr="${tr}" data-i="${i}" ${ok?'':'disabled'}>${ok?'Adoptar':fmt(cost)}</button>`}</div>`}).join('')}</div>`).join('')+'</div>';
 return h}
function councilHTML(){const c=G.council||{founded:false,laws:[],vote:null,next:20};
 if(!c.founded)return `<div class="tech"><b>Consejo Galáctico aún no fundado</b><p class="note">Se constituirá automáticamente en cuanto establezcas contacto diplomático con otros imperios.</p></div>`;
 const ws=G.f.filter(f=>f.alive).map(f=>({o:f.id,w:dipWeight(f.id)})).sort((a,b)=>b.w-a.w),mx=Math.max(1,...ws.map(x=>x.w));
 let left=`<div class="kv" style="margin-bottom:10px"><div><small>Tu peso diplomático</small><b>${fmt(dipWeight(0))}</b></div><div><small>Leyes vigentes</small><b>${c.laws.length} de ${Object.keys(LAWS).length}</b></div></div>`;
 if(c.vote){const v=c.vote,L=LAWS[v.law],t=councilTally(v),mv=v.votes[0];
  left+=`<div class="tech on"><div class="th"><b>${v.repeal?'Derogar':'Aprobar'}: ${L.n}</b><span class="warn">${v.left} t</span></div><p class="note" style="margin:4px 0 8px">${L.d}</p>
  <div class="ml"><span class="good">A favor: ${fmt(t.yes)}</span><span class="bad">En contra: ${fmt(t.no)}</span><span>Abst.: ${fmt(t.abs)}</span></div>
  <div class="meter"><i style="width:${t.yes+t.no?t.yes/(t.yes+t.no)*100:50}%;background:${t.yes>t.no?'var(--ok)':'var(--bad)'}"></i></div>
  <div class="acts"><button data-a="cvote" data-k="yes" class="${mv==='yes'?'pri':''}">A favor</button><button data-a="cvote" data-k="no" class="${mv==='no'?'danger':''}">En contra</button><button data-a="cvote" data-k="abs" aria-pressed="${mv==='abs'}">Abstenerse</button></div></div>`}
 else left+=`<p class="note" style="margin:0 0 10px">Próxima sesión del Consejo en ${Math.max(1,c.next-G.turn)} turno(s).</p>`;
 left+=`<h3>Leyes galácticas activas</h3>`+(c.laws.length?c.laws.map(k=>`<div class="tech"><div class="th"><b>${LAWS[k].n}</b><span class="good">Vigente</span></div><p class="note" style="margin:4px 0 0">${LAWS[k].d}</p></div>`).join(''):'<p class="note">Ninguna ley aprobada todavía.</p>');
 const right=`<h3 style="margin-top:0">Hemiciclo · peso diplomático</h3><div class="tech">`+ws.map(x=>`<div class="bar scb"><span>${dot(x.o===0||G.dip[x.o].met?x.o:-1)}${x.o===0?'<b>Tú</b>':G.dip[x.o].met?RC(x.o).emp:'Desconocido'}</span><span class="track"><i style="width:${x.w/mx*100}%;background:${x.o===0||G.dip[x.o].met?col(x.o):'#56607a'}"></i></span><b>${fmt(x.w)}</b></div>`).join('')+'</div>';
 return `<div class="cmd2w"><div>${left}</div><div>${right}</div></div>`}
let mktPid=null;
function sparkSvg(arr,base,c){if(!arr||arr.length<2)return '<p class="note" style="margin:2px 0 6px">Aún no hay historial de precios.</p>';
 const w=240,h=46,mn=Math.min(base*.6,...arr),mx=Math.max(base*1.4,...arr),y=v=>h-3-(v-mn)/(mx-mn)*(h-6),x=i=>i/(arr.length-1)*w;
 return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:46px;display:block;margin:2px 0 8px" aria-label="Historial de precios"><line x1="0" x2="${w}" y1="${y(base)}" y2="${y(base)}" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="3 3"/><polyline fill="none" stroke="${c}" stroke-width="1.6" points="${arr.map((v,i)=>x(i).toFixed(1)+','+y(v).toFixed(1)).join(' ')}"/></svg>`}
function mktAutoHTML(){const f=G.f[0],ma=ensureMktAuto(f),net=estMktAuto(0),gRes=f.govRes??300;
 const stTxt=(a)=>{if(!a.dir)return '<small style="color:var(--dim)">Inactiva</small>';
  if(a.st==='precio')return '<small class="warn">En pausa (precio fuera de límite)</small>';
  if(a.st==='tope')return '<small style="color:var(--dim)">En pausa (tope de almacén)</small>';
  if(a.st==='reserva')return '<small class="warn">En pausa (reserva protegida)</small>';
  if(a.last>0)return `<small class="${a.cr>=0?'good':'warn'}">Último turno: ${a.dir==='buy'?'+':'−'}${a.last} (${a.cr>=0?'+':'−'}${Math.abs(a.cr)} cr)</small>`;
  return `<small class="good">Activa</small>`};
 return `<h3 style="margin-top:0">Comercio mensual automático <span style="float:right;color:${net>0?'var(--ok)':net<0?'var(--warn)':'var(--dim)'}">${net===0?'0 cr/t':(net>0?'+':'−')+fmt(Math.abs(net))+' cr/t est.'}</span></h3>
  <p class="note" style="margin:0 0 8px">Programa compras o ventas por turno con precio límite y tope de almacén. Las compras respetan tu reserva protegida (<b>${fmt(gRes)} cr</b>) y los imperios de la IA también mueven los precios del mercado.</p>
  <div class="mkar">${Object.entries(MKT_RES).map(([k,info])=>{const a=ma[k],buyP=mktPrice(k,false),sellP=mktPrice(k,true);
   const optSel=(field,arr,suf)=>arr.map(v=>`<option value="${v}"${Math.abs(a[field]-v)<.01?' selected':''}>${v}${suf}</option>`).join('');
   return `<div class="mkac${a.dir?' on':''}">
    <div class="mkah"><b>${ico(k)} ${info.n} <small style="color:var(--dim);font-weight:400">(${buyP} / ${sellP} cr)</small></b>${stTxt(a)}</div>
    <div class="seg" style="gap:4px">${[['','Inactivo'],['buy','Comprar /t'],['sell','Vender /t']].map(([v,l])=>`<button data-a="mkadir" data-k="${k}" data-val="${v}" aria-pressed="${a.dir===v}" style="min-height:27px;font-size:11.5px;padding:0 8px">${l}</button>`).join('')}</div>
    ${a.dir?`<div class="mkaf">
     <label>Cant./t <select data-mka="${k}:qty">${optSel('qty',info.qs,'')}</select></label>
     <label>${a.dir==='buy'?'Precio máx.':'Pago mín.'} <select data-mka="${k}:lim">${optSel('lim',info.ls,' cr')}</select></label>
     <label>${a.dir==='buy'?'Hasta tener':'Conservar'} <select data-mka="${k}:stk">${optSel('stk',[0,...info.ss],'')}</select></label>
    </div>`:''}
   </div>`}).join('')}</div>`}
function marketHTML(){if(mktTab==='pr')return `<h2>Mercado galáctico</h2>${mktTabs()}${loanHTML()}`;if(mktTab==='co')return `<h2>Mercado galáctico</h2>${mktTabs()}${corpHTML()}`;
 const m=mktEnsure(),o=m.offer,f=G.f[0],mp=myP(),tn=tradeNet(0),H=m.h||{o:[],c:[],g:[],m:[]};
 if(mktPid==null||!mp.some(x=>x.id===mktPid))mktPid=mp[0]?mp[0].id:null;
 const tp=mktPid!=null?P(mktPid):null;
 const cb=mktPrice('cry',false),cs=mktPrice('cry',true),gb=mktPrice('gas',false),gs=mktPrice('gas',true),mb=mktPrice('mo',false),ms=mktPrice('mo',true),ob=mktPrice('ore',false),os=mktPrice('ore',true);
 const trend=(v,b)=>v>b*1.05?'<span class="bad">▲ caro</span>':v<b*.95?'<span class="good">▼ barato</span>':'<span>estable</span>';
 const bb=(k,n,pr)=>`<button data-a="mktbuy" data-k="${k}" data-n="${n}" ${n>0&&f.cr>=Math.round(n*pr)?'':'disabled'}>Comprar ${n} <small>${Math.round(n*pr)} cr</small></button>`;
 const sb=(k,n,have,pr,lbl)=>`<button data-a="mktsell" data-k="${k}" data-n="${n}" ${n>0&&have>=n?'':'disabled'}>${lbl||'Vender '+n} <small>+${Math.round(n*pr)} cr</small></button>`;
 const cMax=Math.min(MKT_MAX.cry,Math.floor(f.cr/cb)),cSell=Math.min(MKT_MAX.cry,Math.floor(f.cry||0));
 const gMax=Math.min(MKT_MAX.gas,Math.floor(f.cr/gb)),gSell=Math.min(MKT_MAX.gas,Math.floor(f.gas||0));
 const mMax=Math.min(MKT_MAX.mo,Math.floor(f.cr/mb)),mSell=Math.min(MKT_MAX.mo,Math.floor(f.mo||0));
 const totOre=mp.reduce((a,p)=>a+p.ore,0),oreR=mp.reduce((a,p)=>a+oreProd(p),0);
 let spot=`<div class="cmd2">
  <div class="tech"><div class="th"><b>${ico('cry')} Cristal raro</b><span>${cb} cr/u · ${trend(cb,CRY_P)}</span></div>
   ${sparkSvg(H.c,CRY_P,'#9fd8ff')}
   <p class="note" style="margin:0 0 8px">Reserva: <b>${fmt(f.cry||0)}</b> · Venta: <b>${cs} cr/u</b></p>
   <div class="acts">${bb('cry',10,cb)}${bb('cry',50,cb)}<button data-a="mktbuy" data-k="cry" data-n="${cMax}" ${cMax>0?'':'disabled'}>Máx (${cMax}) <small>${Math.round(cMax*cb)} cr</small></button>
    ${sb('cry',10,f.cry||0,cs)}${sb('cry',cSell,f.cry||0,cs,`Todo (${cSell})`)}</div></div>
  <div class="tech"><div class="th"><b>${ico('gas')} Gas exótico</b><span>${gb} cr/u · ${trend(gb,GAS_P)}</span></div>
   ${sparkSvg(H.g||[],GAS_P,'#5fd6b0')}
   <p class="note" style="margin:0 0 8px">Reserva: <b>${fmt(f.gas||0)}</b> · Venta: <b>${gs} cr/u</b></p>
   <div class="acts">${bb('gas',10,gb)}${bb('gas',40,gb)}<button data-a="mktbuy" data-k="gas" data-n="${gMax}" ${gMax>0?'':'disabled'}>Máx (${gMax}) <small>${Math.round(gMax*gb)} cr</small></button>
    ${sb('gas',10,f.gas||0,gs)}${sb('gas',gSell,f.gas||0,gs,`Todo (${gSell})`)}</div></div>
  <div class="tech"><div class="th"><b>${ico('mo')} Materia oscura</b><span>${mb} cr/u · ${trend(mb,MO_P)}</span></div>
   ${sparkSvg(H.m||[],MO_P,'#d08cff')}
   <p class="note" style="margin:0 0 8px">Reserva: <b>${fmt(f.mo||0)}</b> · Venta: <b>${ms} cr/u</b></p>
   <div class="acts">${bb('mo',5,mb)}${bb('mo',25,mb)}<button data-a="mktbuy" data-k="mo" data-n="${mMax}" ${mMax>0?'':'disabled'}>Máx (${mMax}) <small>${Math.round(mMax*mb)} cr</small></button>
    ${sb('mo',5,f.mo||0,ms)}${sb('mo',mSell,f.mo||0,ms,`Todo (${mSell})`)}</div></div>`;
 if(tp){const oMax=Math.min(MKT_MAX.ore,Math.floor(f.cr/ob)),oSell=Math.min(MKT_MAX.ore,Math.floor(tp.ore));
  spot+=`<div class="tech"><div class="th"><b>${ico('ore')} Mineral</b><span>${ob} cr/u · ${trend(ob,ORE_P)}</span></div>
   ${sparkSvg(H.o,ORE_P,'#f4c14e')}
   <p class="note" style="margin:0 0 8px"><select data-a="mktp" style="background:var(--pan2);color:inherit;border:1px solid var(--line2);border-radius:4px;padding:2px 6px">${mp.map(x=>`<option value="${x.id}"${x.id===tp.id?' selected':''}>${x.name} (${fmt(x.ore)} min)</option>`).join('')}</select> · Venta: <b>${os} cr/u</b></p>
   <div class="acts">${bb('ore',50,ob)}${bb('ore',100,ob)}<button data-a="mktbuy" data-k="ore" data-n="${oMax}" ${oMax>0?'':'disabled'}>Máx (${oMax}) <small>${Math.round(oMax*ob)} cr</small></button>
    ${sb('ore',50,tp.ore,os)}${sb('ore',oSell,tp.ore,os,`Todo (${oSell})`)}</div></div>`}
 spot+=`</div>`;
 const rs=tn.routes.filter(r=>r.hub).sort((a,b)=>b.v-a.v),far=tn.routes.filter(r=>!r.hub).length;
 const auc=!o?`<div class="tech"><b>Sin subastas activas</b><p class="note" style="margin:4px 0 0">Próxima oportunidad en unos ${Math.max(1,m.next-G.turn)} turno(s).</p></div>`
  :`<div class="tech on"><div class="th"><b>${o.n}</b><span class="warn">${o.left} t</span></div><p class="note" style="margin:4px 0 10px">${o.d}</p><div class="acts"><button class="pri" data-a="buymkt" ${f.cr>=o.cr?'':'disabled'}>Adquirir <small>${o.cr} cr</small></button></div></div>`;
 const logBox=`<h3>Red comercial y logística</h3><p class="note" style="margin:0 0 8px">Ancho de banda usado: <b>${Math.round(f.logUsed||0)}/${logCap(0)}</b> min/t · Comercio ×${tn.mult.toFixed(1)}.${tn.cut?` <span class="bad">${tn.cut} ruta(s) cortada(s).</span>`:''}${far?` ${far} fuera de red.`:''} <button class="lnk" data-lens="trade">Ver lente Comercio</button></p>`+
  (rs.length?`<div class="tech">${rs.slice(0,8).map(r=>`<div class="ml"><span>${r.src.name} → ${r.hub.p.name}</span><span class="${r.cut?'bad':'good'}">${r.cut?'cortada':'+'+r.v.toFixed(1)+' cr'}</span></div>`).join('')}</div>`:'<p class="note">Aún no tienes rutas comerciales.</p>');
 return `<h2>Mercado galáctico</h2>${mktTabs()}<p class="sub" style="margin-bottom:10px">Oferta y demanda galáctica en tiempo real: tus operaciones y las de los imperios rivales mueven los precios; cada turno tienden un 8 % hacia su valor base.</p>
  <div class="kv" style="grid-template-columns:repeat(6,minmax(0,1fr));margin-bottom:14px"><div><small>Créditos</small><b>${fmt(f.cr)}</b></div><div><small>Cristal</small><b>${fmt(f.cry||0)} <span class="good" style="font-size:.8em">+${fmt(cryRate(0))}</span></b></div><div><small>Gas exótico</small><b>${fmt(f.gas||0)} <span class="good" style="font-size:.8em">+${fmt(gasRate(0))}</span></b></div><div><small>Materia oscura</small><b>${fmt(f.mo||0)} <span class="good" style="font-size:.8em">+${fmt(moRate(0))}</span></b></div><div><small>Mineral</small><b>${fmt(totOre)} <span class="good" style="font-size:.8em">+${fmt(oreR)}</span></b></div><div><small>Comercio</small><b>+${fmt(tn.tot)} cr</b></div></div>
  <div class="cmd2w"><div><h3 style="margin-top:0">Operaciones al contado</h3>${spot}<h3>Subastas y mercenarios</h3>${auc}</div><div>${mktAutoHTML()}${logBox}</div></div>`}
// botón para reclamar el sistema enemigo más cercano
function claimBtn(i,pid){const d=G.dip[i],tg=pid!=null?claimable(i).find(p=>p.id===pid):claimable(i)[0],n=(d.clms||[]).length,c=claimCost(i);if(!tg||n>=CLAIM_MAX)return '';
 return `<button data-a="dclaim" data-id="${i}" ${(G.f[0].coh||0)>=c?'':'disabled'} ${pid!=null?`data-k="${pid}"`:''} title="Una reclamación es motivo de guerra y permite exigir ese sistema en la paz. Máximo 4 por imperio.">Reclamar ${tg.name} <small>${c} coh</small></button>`}
// motivos para declarar la guerra
function cbHTML(i){return `</div><div class="cbs"><h4>${tr('Elige el motivo de la guerra')}</h4>${(fd=>fd&&fd.laws.guerra!=='lib'?(f=>`<p class="note fdw"><b class="${f.ok?'good':'bad'}">${tr(f.ok?'Tu federación votaría a favor':'Tu federación votaría en contra')}</b> ${fedDots(fd,f.v)} ${fd.lead===0?'':`· ${FED_PROP} ${tr('cohesión')}`}</p>`)(fedVt(fd,'war',i)):'')(fedOf(0))}${fedOf(i)?`<p class="note bad fdw">${tr('Entrarán en guerra contigo')}: <span data-notr>${fedOf(i).m.map(o=>tr(RC(o).emp)).join(', ')}</span></p>`:''}${Object.entries(CB).filter(([k])=>k!=='def').map(([k,c])=>{const ok=canCB(i,k),fx=[`${c.op} ${tr('opinión de los demás')}`];if(c.coh)fx.push(`${c.coh} ${tr('cohesión')}`);if(c.wx)fx.push(`+${c.wx} ${tr('desgaste')}`);if(c.m!==1)fx.push(`${tr('desgaste')} ×${c.m}`);
 return `<button data-a="dwarcb" data-id="${i}" data-k="${k}" class="${k==='sin'?'danger':''}" ${ok?'':'disabled'}><b>${tr(c.n)}</b><small>${tr(c.d)}</small><small>${ok?fx.join(' · '):tr({rec:'Antes reclama uno de sus sistemas',ame:'No reclaman nada tuyo',lib:'No oprimen a tu especie',ide:'Vuestras convicciones no chocan',sub:'Necesitas ser claramente más fuerte y 40 de cohesión'}[k]||'')}</small></button>`}).join('')}</div><div class="acts">`}
const wxBar=(n,v)=>`<div class="ml"><span>${n}</span><span class="${v>=70?'bad':''}">${Math.round(v)} %</span></div><div class="meter"><i style="width:${Math.min(100,v)}%;background:${v>=70?'var(--bad)':v>=40?'var(--warn)':'var(--ok)'}"></i></div>`;
const pzOf=i=>PZ[i]||(PZ[i]={base:occBy(0,i).length>=occBy(i,0).length?'quo':'bla',ask:[],rep:'',vas:false});
// marcador, desgaste y negociación de la paz con un imperio en guerra
function warHTML(i,wait){const w=warOf(i),s=warScore(i),me=occBy(0,i),he=occBy(i,0),nm=l=>l.map(p=>p.name).join(', '),t=pzOf(i);t.ask=t.ask.filter(id=>askable(i).some(p=>p.id===id));
 const will=peaceWill(i),cost=peaceCost(i,t),why=peaceWhy(i,t),B=(k,on,l,sm,dis)=>`<button data-a="pz" data-id="${i}" data-k="${k}" aria-pressed="${!!on}" ${dis?'disabled':''}>${l}${sm?`<small>${sm}</small>`:''}</button>`;
 return `<div class="warx"><div class="ml"><span>${tr('Marcador de la guerra')}</span><b class="${s>0?'good':s<0?'bad':''}">${s>0?'+':''}${s}</b></div><div class="opbar"><i style="left:${(s+100)/2}%"></i></div>
 <p class="note">${tr(w.by===0?'La declaraste tú':'La declararon ellos')} · ${tr('Motivo')}: <b>${tr(CB[w.cb].n)}</b> · ${G.turn-w.t} ${tr('turnos')}</p>
 <div class="cmd2">${`<div>${wxBar(tr('Tu desgaste'),G.f[0].wx||0)}</div><div>${wxBar(tr('Su desgaste'),G.f[i].wx||0)}</div>`}</div>
 ${me.length?`<p class="note good">${tr('Ocupas')}: <b data-notr>${nm(me)}</b></p>`:''}${he.length?`<p class="note bad">${tr('Te ocupan')}: <b data-notr>${nm(he)}</b></p>`:''}
 <h4>${tr('Condiciones de paz')}</h4><div class="pzo">${B('quo',t.base==='quo'&&!t.vas,tr('Fronteras actuales'),tr('Cada uno conserva lo que ocupa'))}${B('bla',t.base==='bla'&&!t.vas,tr('Paz blanca'),tr('Se devuelve todo lo ocupado'))}${B('vas',t.vas,tr('Vasallaje'),tr('Pasan a ser tu estado vasallo'))}
 ${t.vas?'':askable(i).map(p=>B('a'+p.id,t.ask.includes(p.id),`<b>${tr('Exigir')} <span data-notr>${p.name}</span></b>`,tr('Sistema reclamado'))).join('')}
 ${B('win',t.rep==='win',tr('Cobrar reparaciones'),`+${peaceRepCr(i)} cr · +12 ${tr('cristal')}`)}${B('pay',t.rep==='pay',tr('Pagar indemnización'),`−${peaceRepCr(i)} cr`,G.f[0].cr<peaceRepCr(i))}</div>
 <div class="pzr"><div><div class="ml"><span>${tr('Disposición a firmar')}</span><b class="${why?'bad':'good'}">${will} / ${cost}</b></div><div class="meter"><i style="width:${Math.max(0,Math.min(100,100*will/Math.max(1,cost)))}%;background:${why?'var(--bad)':'var(--ok)'}"></i></div><small class="${why?'bad':'good'}">${tr(why?'Se negarían':'Aceptarían')}${why?': '+tr(why):''}</small></div><button data-a="pzsign" data-id="${i}" class="pri" ${wait?'disabled':''}>${tr('Proponer la paz')}</button></div></div>`}
/* federaciones: la tuya (nivel, miembros, leyes y flota) o fundar una, y las de los demás */
let FEDK='uni',fedOut=0,fedOpen=null;
const FED_IC={uni:'xen',mar:'atk',com:'trade',sci:'mat'},FED_BL={coh:'cohesión',stab:'estabilidad',atk:'ataque de naves',ship:'coste de naves',cr:'ingresos de planetas',sci:'ciencia'};
const fedFx=(t,l)=>Object.entries(FEDT[t].b).map(([k,v])=>`${k==='ship'?'−':'+'}${Math.round(v*l*(k==='stab'?1:1000))/(k==='stab'?1:10)}${k==='stab'?'':' %'} ${tr(FED_BL[k])}`).join(' · ');
const fedEmb=t=>`<span class="fde" style="--pc:${FEDT[t].col}">${polEmb(FED_IC[t],true).replace(/--pc:[^"]*/,'--pc:'+FEDT[t].col)}</span>`;
const fedVt=(fd,k,arg)=>{const v=fedVotes(fd,k,arg,0),r=fedTally(fd,v);return {v,r,ok:r.ok}};
const fedDots=(fd,v)=>`<span class="fdv" data-notr>${fd.m.map(o=>{const x=v.votes[o]||'abs';return `<i class="${x}" title="${o===0?tr('Tú'):tr(RC(o).emp)}: ${tr({yes:'A favor',no:'En contra',abs:'Se abstienen'}[x])}" style="--c:${col(o)}">${x==='yes'?'✓':x==='no'?'✕':'–'}</i>`}).join('')}</span>`;
function fedBtn(fd,a,k,arg,txt,sub,cls=''){const f=fedVt(fd,k,arg),coh=fd.lead===0?0:FED_PROP,no=(G.f[0].coh||0)<coh||(k==='law'&&(fd.lawT||0)>G.turn);
 return `<button data-a="${a}" data-id="${fd.id}" data-k="${arg}" class="${cls}" ${no?'disabled':''} title="${tr(f.ok?'Se aprobaría':'Se rechazaría')}${coh?` · ${coh} ${tr('cohesión')}`:''}"><b>${txt}</b>${sub?`<small>${sub}</small>`:''}<span class="fdr ${f.ok?'good':'bad'}">${fedDots(fd,f.v)}${tr(f.ok?'Se aprobaría':'Se rechazaría')}</span></button>`}
function fedCard(fd){const mine=fd.m.includes(0),why=fedAskWhy(fd),kn=fd.m.filter(o=>o===0||G.dip[o]?.met),w=fd.m.some(o=>atWar(o,0)),r=mine?null:fedWant(fd);
 return `<div class="tech fdc${w?' warb':''}" style="--pc:${FEDT[fd.t].col}"><div class="fdh">${fedEmb(fd.t)}<div><b data-notr>${fedName(fd)}</b><small>${tr('Nivel')} ${fd.lv} · ${tr('Unidad')} ${Math.round(fd.uni)}</small></div></div>
 <div class="fdm">${fd.m.map(o=>kn.includes(o)?`<span style="--c:${col(o)}">${dot(o)}<span data-notr>${tr(RC(o).emp)}</span>${fd.lead===o?`<small>★ ${tr('preside')}</small>`:''}</span>`:`<span>${tr('Desconocido')}</span>`).join('')}</div>
 ${w?`<p class="note bad">${tr('Estás en guerra con este bloque.')}</p>`:''}${fedOf(0)?'':`<div class="acts"><button data-a="fedask" data-id="${fd.id}" ${why?'disabled':''} class="${!why&&r.ok?'pri':''}">${tr('Pedir la entrada')} <small>${why?tr(why):tr(r.ok?'· aceptarían':'· se negarían')}</small></button></div>`}</div>`}
function fedHTML(){const fd=fedOf(0),others=(G.feds||[]).filter(f=>f!==fd&&fedKnown(f)),oth=others.length?`<h3>${tr('Otras federaciones')}</h3>${others.map(fedCard).join('')}`:'';
 if(!fd){const cand=rivals().filter(i=>G.f[i].alive&&G.dip[i].met);
  return `<p class="sub">${tr('Un bloque de imperios con leyes propias: alianza entre todos, ventajas que crecen con el tiempo y una flota común. A cambio, la guerra ya no la decides solo.')}</p>
  <h3>${tr('Elige qué tipo quieres fundar')}</h3><div class="fdt">${Object.entries(FEDT).map(([k,t])=>`<button data-a="fedtype" data-k="${k}" aria-pressed="${FEDK===k}" style="--pc:${t.col}">${fedEmb(k)}<b>${tr(t.n)}</b><small>${tr(t.d)}</small><small class="good">${fedFx(k,1)}<br>${tr('Nivel')} 5: ${fedFx(k,5)}</small></button>`).join('')}</div>
  <h3>${tr('Con quién')}</h3>${cand.length?`<div class="fdl">${cand.map(i=>{const w=fedWhy(i),no=w||(G.f[0].coh||0)<FED_COH;return `<div class="fdp">${portrait(G.f[i].race,44)}<div><b data-notr style="color:${col(i)}">${tr(RC(i).emp)}</b><small>${tr('Opinión sobre ti')}: <b class="${G.dip[i].op>=FED_OP?'good':'bad'}">${Math.round(G.dip[i].op)}</b> / ${FED_OP}${w?` · <span class="bad">${tr(w)}</span>`:''}</small></div><button data-a="fedfound" data-id="${i}" class="${no?'':'pri'}" ${no?'disabled':''}>${tr('Fundar')} <small>${FED_COH} ${tr('cohesión')}</small></button></div>`}).join('')}</div>`:`<p class="note">${tr('Aún no conoces a ningún imperio.')}</p>`}${oth}`}
 const t=FEDT[fd.t],nx=FED_XP[fd.lv],pv=FED_XP[fd.lv-1],un=fedUni(fd),du=Object.values(un).reduce((a,b)=>a+b,.2),fl=fedFleet(fd),sh=fedShip(fd),mx=FED_FLEET(fd.lv),lead=fd.lead===0;
 const cand=fd.m.length<fedMax()?rivals().filter(i=>G.f[i].alive&&G.dip[i].met&&!isVas(i)&&!fedOf(i)&&!fd.m.some(o=>atWar(o,i))):[];
 let h=`<div class="fdhero" style="--pc:${t.col}">${fedEmb(fd.t)}<div><b class="fdn" data-notr>${fedName(fd)}</b><small>${tr(t.d)}</small><div class="good">${fedFx(fd.t,fd.lv)}</div></div></div>
 <div class="fdlv" style="--pc:${t.col}">${[1,2,3,4,5].map(l=>`<div class="${fd.lv>=l?'on':''}" title="${tr('Nivel')} ${l}: ${fedFx(fd.t,l)}${l>=2?` · ${tr('Flota común')}: ${FED_FLEET(l)}`:''}"><i style="width:${fd.lv>l?100:fd.lv===l?(nx?Math.min(100,(fd.xp-pv)/(nx-pv)*100):100):0}%"></i><span>${l}</span></div>`).join('')}</div>
 <div class="kv"><div><small>${tr('Unidad')}</small><b class="${fd.uni<25?'bad':fd.uni>=60?'good':''}">${Math.round(fd.uni)} <small>(${du>=0?'+':'−'}${Math.abs(du).toFixed(1)}/t)</small></b></div><div><small>${tr('Presidencia')}</small><b data-notr>${lead?tr('Tú'):tr(RC(fd.lead).emp)} <small>· ${tr('relevo en')} ${Math.max(0,fd.next-G.turn)} t</small></b></div></div>
 <p class="note">${tr('La unidad sube si los miembros se aprecian o comparten enemigo. Cuanto mayor es, antes sube de nivel; si cae a cero, alguien se marcha.')}</p>
 ${fd.last?`<p class="note fdlast"><b class="${fd.last.ok?'good':'bad'}">${tr(fd.last.ok?'Aprobado':'Rechazado')}</b> <span data-notr>${fedVoteTxt(fd.last)}</span> · ${tr('turno')} ${fd.last.t} ${fedDots(fd,fd.last)}</p>`:''}
 <h3>${tr('Miembros')} · ${fd.m.length} / ${fedMax()}</h3><div class="fdl">${fd.m.map(o=>`<div class="fdp${fd.lead===o?' lead':''}">${portrait(G.f[o].race,44)}<div><b data-notr style="color:${col(o)}">${o===0?tr('Tú'):tr(RC(o).emp)}${fd.lead===o?` ★`:''}</b><small>${o===0?tr('Tu imperio'):`${tr('Opinión sobre ti')}: ${Math.round(G.dip[o].op)}`}</small></div>${o===0||fd.m.length<3?'':fedOpen==='k'+o?fedBtn(fd,'fedkick','kick',o,tr('Expulsar'),'','danger'):`<button data-a="fedopen" data-k="k${o}">${tr('Expulsar')}…</button>`}</div>`).join('')}</div>
 ${cand.length?`<h4>${tr('Proponer un nuevo miembro')}</h4><div class="fdo">${cand.map(i=>fedBtn(fd,'fedadd','add',i,`<span data-notr>${tr(RC(i).emp)}</span>`)).join('')}</div>`:''}
 <h3>${tr('Leyes')}</h3><p class="note">${tr('Pulsa una opción para someterla a votación.')} ${lead?tr('Como presides, proponer es gratis.'):`${tr('Proponer sin presidir cuesta cohesión')}: ${FED_PROP}.`}</p>
 ${(fd.lawT||0)>G.turn?`<p class="note warn">${tr('Turnos hasta poder cambiar otra ley')}: ${fd.lawT-G.turn}</p>`:''}
 ${Object.entries(FEDL).map(([l,L])=>`<h4>${tr(L.n)}</h4><div class="fdo">${Object.entries(L.o).map(([x,o])=>fd.laws[l]===x?`<button class="cur" aria-pressed="true" disabled><b>${tr(o[0])}</b><small>${tr(o[1])}</small><span class="fdr">${tr('Vigente')}</span></button>`:fedBtn(fd,'fedlaw','law',l+':'+x,tr(o[0]),tr(o[1]))).join('')}</div>${l==='lider'&&fd.laws.lider==='ele'?`<div class="acts"><span class="note">${tr('Tu voto para presidir')}:</span>${fd.m.map(o=>`<button data-a="fedsup" data-id="${o}" aria-pressed="${fd.end===o}" data-notr>${o===0?tr('Tú'):tr(RC(o).emp)}</button>`).join('')}</div>`:''}`).join('')}
 <h3>${tr('Flota común')} · ${fl.length} / ${mx}</h3>${fd.lv<2?`<p class="note">${tr('Se desbloquea en el nivel 2. La manda quien preside y no paga mantenimiento.')}</p>`:`<div class="ml"><span>${tr('Próxima nave')}: ${tr(T[sh.t].n)}</span><span>${Math.round(fd.bank)} / ${sh.cr} cr (+${fd.in||0}/t)</span></div><div class="meter"><i style="width:${Math.min(100,fd.bank/sh.cr*100)}%"></i></div><p class="note">${tr(lead?'La mandas tú mientras presidas: la tienes en el mapa como una flota más.':'La manda quien preside y no paga mantenimiento.')}</p>${lead&&fl.length?`<div class="acts"><button data-a="fedgo" class="pri">${tr('Ver la flota común')}</button></div>`:''}`}
 <div class="acts"><button data-a="fedleave" class="danger">${tr(fedOut===G.turn?'Confirmar: abandonar la federación':'Abandonar la federación')}</button></div>${fedOut===G.turn?`<p class="note bad">${tr('Pierdes la alianza con todos y sus ventajas, y su opinión de ti baja 15.')}</p>`:''}`;
 return h+oth}
function dipHTML(){const hasV=G.council&&G.council.vote&&G.council.vote.votes[0]==null;if(dipTab==='mkt')dipTab='emp';for(const i in PZ)if(G.dip[i]?.state!=='war')delete PZ[i];
 let h=`<h2>Diplomacia y Consejo Galáctico</h2><div class="tabs"><button data-dtab="emp" aria-pressed="${dipTab==='emp'}">Imperios</button><button data-dtab="con" aria-pressed="${dipTab==='con'}">Consejo Galáctico${hasV?' · ●':''}</button><button data-dtab="fed" aria-pressed="${dipTab==='fed'}">Federación</button></div>`;
 if(dipTab==='con')return h+councilHTML();if(dipTab==='fed')return h+fedHTML();
 h+=`<p class="sub" style="margin-bottom:12px">Sala de embajadas: firma comercio o alianzas militares, exige vasallaje, coordina guerras o lanza operaciones de espionaje.</p><div class="cmd2">`;
 for(let i=1;i<G.f.length;i++){const d=G.dip[i],r=RC(i),f=G.f[i];
  if(!d.met){h+=`<div class="tech"><div class="th"><b>Imperio desconocido</b><span>sin contacto</span></div><p class="note">Encuentra sus naves o planetas para establecer contacto.</p></div>`;continue}
  const op=Math.round(d.op),rt=ratio(i),pw=rt>1.3?'<span class="bad">Más fuerte que tú</span>':rt<.77?'<span class="good">Más débil que tú</span>':'Parecido al tuyo',wait=d.ask>G.turn;
  h+=`<div class="tech${d.state==='war'?' warb':''}"><div class="hd" style="margin-bottom:10px">${portrait(f.race,60)}<div><b style="font:700 18px/1.1 Oxanium,sans-serif;color:${r.col}">${r.emp}</b><p class="sub" style="margin:2px 0 0">${r.lead} · ${PERS[r.pers].n.toLowerCase()}</p></div></div>`;
  if(!f.alive){h+='<p class="note">Este imperio ha sido eliminado.</p></div>';continue}
  const rels=[];
  for(let j=1;j<G.f.length;j++){if(j===i||!G.f[j].alive||!G.dip[j].met)continue;const ad=getAid(i,j);if(!ad)continue;
   if(ad.state==='war')rels.push(`<span class="bad">En guerra con ${RC(j).n}</span>`);
   else if(ad.state==='ali')rels.push(`<span class="good">Aliado con ${RC(j).n}</span>`)}
  const lo=loadoutOf(i),spyL=(d.spy||0)>G.turn?d.spy-G.turn:0,spyCd=(d.spyCd||0)>G.turn?d.spyCd-G.turn:0,trv=Math.round(d.trust||0);
  const tags=[];
  if(d.state==='war')tags.push('En guerra');
  else if(d.vas)tags.push('Estado vasallo');
  else{tags.push(d.ally?'Aliado':'En paz');if(d.def&&!d.ally)tags.push('pacto def.');if(d.open&&!d.ally&&!d.def)tags.push('fronteras ab.');if(d.trade&&!d.ally)tags.push('comercio');if(d.guar)tags.push('garantizado');if(d.emb)tags.push('embargo')}
  h+=`<div class="kv"><div><small>Estado</small><b class="${d.state==='war'||d.emb?'bad':'good'}">${tags.join(' · ')}</b></div><div><small>Poder militar</small><b>${pw}</b></div></div>
  <p class="note" style="margin:6px 0 0">Doctrina táctica: <b>${LOAD_W[lo.w].n}</b> · <b>${LOAD_D[lo.d].n}</b> · Confianza: <b class="${trv>=10?'good':trv<=-10?'bad':''}">${trustTxt(trv)} (${trv>0?'+':''}${trv})</b>${spyL?` · <span class="good">Espías activos (${spyL} t)</span>`:''}</p>
  ${d.vas?`<p class="note good" style="margin:4px 0 0">Te paga <b>${d.vtr??vasTrib(i)} cr/t</b> de tributo, lucha en tus guerras y comparte sensores y fronteras.${ratio(i)>.6?' <span class="bad">Se está haciendo fuerte: si te guarda rencor, se independizará.</span>':''}</p>`:''}
  ${d.claim!=null?`<p class="note bad" style="margin:4px 0 0">Reclaman tu sistema <b>${P(d.claim).name}</b>.</p>`:''}
  ${(d.clms||[]).length?`<p class="note good" style="margin:4px 0 0">${tr('Reclamas:')} <b data-notr>${d.clms.map(id=>P(id).name).join(', ')}</b></p>`:''}
  ${fedOf(i)?`<p class="note fdin" style="--pc:${FEDT[fedOf(i).t].col}"><button data-dtab="fed" data-notr>${fedName(fedOf(i))}</button> ${tr(sameFed(0,i)?'· federado contigo':'· atacarle es enfrentarte a todo el bloque')}</p>`:''}
  ${rels.length?`<p class="note" style="margin:6px 0 0">${rels.join(' · ')}</p>`:''}
  <div class="ml" style="margin-top:10px"><span>Opinión sobre ti</span><span>${opTxt(op)} (${op>0?'+':''}${op})</span></div><div class="opbar"><i style="left:${(op+100)/2}%"></i></div>
  ${d.mem&&d.mem.length?`<p class="note" style="margin:6px 0 0">Memoria: ${d.mem.slice(0,3).map(m=>`${m.m} <small class="${m.v>0?'good':m.v<0?'bad':''}">(${m.v>0?'+':''}${m.v})</small>`).join(' · ')}</p>`:''}
  ${d.state==='war'?warHTML(i,wait):''}${d.truce>G.turn&&d.state==='paz'?`<p class="note">Tregua: ${d.truce-G.turn} turnos (romperla daña tu confianza global).</p>`:''}<div class="acts">`;
  if(d.vas){
   h+=`<button data-a="dgift" data-id="${i}" ${G.f[0].cr>=100?'':'disabled'}>Regalar 100 cr</button>`;
   h+=`<button data-a="dfree" data-id="${i}" title="Dejan de pagarte tributo y de luchar en tus guerras (+25 opinión).">Conceder la independencia</button>`;if(corpOn())h+=`<button data-a="prgo">Préstamos</button>`;
  }else if(d.state==='paz'){
   h+=`<button data-a="dgift" data-id="${i}" ${G.f[0].cr>=100?'':'disabled'}>Regalar 100 cr</button>`;
   h+=`<button data-a="dvas" data-id="${i}" class="${vasDemandOk(i)&&vasAccept(i)&&!wait?'pri':''}" ${vasDemandOk(i)&&!wait?'':'disabled'} title="Pasa a ser tu estado vasallo: te paga el ${Math.round(VAS_TRIB*100)} % de sus ingresos, lucha en tus guerras y no puede atacarte. Solo acepta si eres mucho más fuerte, y cada vasallo que ya tienes lo pone más difícil.">Exigir vasallaje <small>${vasAccept(i)?'· aceptarían':'· se negarían'} · ${vasCoh()} coh</small></button>`;
   if(corpOn()&&!d.emb)h+=`<button data-a="prgo">Préstamos</button>`;
   if(!d.emb)h+=d.trade?`<button data-a="dcancel" data-id="${i}">Cancelar comercio</button>`:`<button data-a="dtrade" data-id="${i}">Proponer comercio <small>${tradeOk(i)?'· aceptarían':'· rechazarían'}</small></button>`;
   if(!d.emb&&d.op>=10){const cd=(d.trdCd||0)>G.turn,hp0=myP().some(x=>x.ore>=150);
    h+=`<button data-a="doreb" data-id="${i}" ${!cd&&G.f[0].cr>=360?'':'disabled'} title="Compra 150 de mineral a este imperio (+4 opinión)">Comprar 150 min <small>360 cr</small></button>`;
    h+=`<button data-a="dores" data-id="${i}" ${!cd&&hp0&&G.f[i].cr>=300?'':'disabled'} title="Vende 150 de mineral a este imperio (+4 opinión)">Vender 150 min <small>+300 cr</small></button>`}
   if(!d.emb&&d.op>=25&&Object.keys(TECH).some(k=>TL(i,k)>TL(0,k)))h+=`<button data-a="dscib" data-id="${i}" ${canBuySci(i)?'':'disabled'} title="Compra +160 de investigación aprovechando su ventaja tecnológica">Intercambio científico <small>260 cr · 20 coh</small></button>`;
   if(!d.ally&&!d.def&&!d.emb)h+=`<button data-a="dopen" data-id="${i}" title="Permite cruzar sus sistemas en rutas estelares sin alianza.">${d.open?'Cerrar fronteras':'Fronteras abiertas <small>'+(openOk(i)?'· aceptarían':'· op. ≥ 18')+'</small>'}</button>`;
   if(!d.ally&&!d.emb)h+=`<button data-a="ddef" data-id="${i}" title="Os defendéis mutuamente si un tercero ataca y compartís fronteras.">${d.def?'Romper pacto def.':'Pacto defensivo <small>'+(defOk(i)?'· disponible':'· op. ≥ 32')+'</small>'}</button>`;
   if(!d.ally&&!d.emb&&(d.guar||rt<1.15))h+=`<button data-a="dguar" data-id="${i}" title="Proteges a un imperio más débil (+12 opinión).">${d.guar?'Retirar garantía':'Garantizar indep.'}</button>`;
   if(!d.ally&&!d.emb)h+=`<button data-a="dally" data-id="${i}" class="${allyOk(i)?'pri':''}" ${allyOk(i)?'':'disabled'} title="Requiere opinión ≥ 60. Comparte sensores, fronteras, +15 cr/t y defensa mutua.">Alianza militar <small>${allyOk(i)?'· disponible':'· op. ≥ 60'}</small></button>`;
   else if(d.ally){const foes=rivals().filter(j=>j!==i&&G.f[j].alive&&G.dip[j].state==='war'&&getAid(i,j)&&getAid(i,j).state!=='war');
    for(const fj of foes)h+=`<button data-a="dcall" data-id="${i}" data-k="${fj}" class="pri" ${(G.f[0].coh||0)>=30?'':'disabled'}>Llamar vs ${RC(fj).n} <small>30 coh</small></button>`}
   if(!sameFed(0,i)){h+=claimBtn(i);
   h+=`<button data-a="demb" data-id="${i}" class="${d.emb?'':'danger'}" title="Corta acuerdos y resta 15 cr/t a su economía (+8 opinión con sus enemigos en guerra).">${d.emb?'Levantar embargo':'Imponer embargo'}</button>`;
   h+=`<button data-a="dtrib" data-id="${i}" ${wait?'disabled':''}>Exigir tributo <small>${tribOk(i)?'· pagarían':'· se negarían'}</small></button>`;
   h+=`<button data-a="dwar" data-id="${i}" class="${confirmWar===i?'danger':''}">${confirmWar===i?'Cancelar':'Declarar la guerra'}</button>`;if(confirmWar===i)h+=cbHTML(i)}
  }else{
   h+=claimBtn(i);
   h+=`<button data-a="dgift" data-id="${i}" ${G.f[0].cr>=100?'':'disabled'}>Regalar 100 cr</button>`}
  h+=`</div>${wait?'<p class="note">Esperan unos turnos antes de volver a negociar.</p>':''}
  <div class="spybox"><h4>Espionaje${spyCd?` · espera ${spyCd} t`:''}</h4><div class="acts">${Object.entries(SPY_OPS).map(([sk,so])=>`<button data-a="spy" data-id="${i}" data-k="${sk}" ${canSpy(i,sk)?'':'disabled'} title="${so.d}">${so.n} <small>${so.cr} cr · ${so.coh} coh</small></button>`).join('')}</div></div></div>`}
 const pbase=G.ships.find(s=>s.type==='pbase');
 if(midOn())h+=`<div class="tech warb" style="border-color:${midC().col}"><div class="th"><b style="color:${midC().col}">${G.mid.k==='cau'?G.mid.n:MIDC.maq.n}</b><span>${Math.round(G.mid.v)} %</span></div><p class="note" style="margin:4px 0 8px">${midC().d}</p><div class="acts"><button data-a="sitgo" data-k="log">Ver en el Diario</button></div></div>`;
 if(pbase&&pbase.at!=null&&!midIs('cau')){const bp=P(pbase.at),tr=G.pirates&&G.pirates.truce>G.turn?G.pirates.truce-G.turn:0;
  h+=`<div class="tech warb"><div class="th"><b style="color:${col(PIR)}">Piratas del Vacío</b><span>${tr?`tregua ${tr} t`:'hostiles'}</span></div><p class="note" style="margin:4px 0 8px">Base activa en <b>${bp.name}</b>. Destruirla otorga 400 cr y 100 ciencia.</p><div class="acts"><button data-p="${bp.id}">Ver ${bp.name}</button>${!tr?`<button data-a="ptruce" ${G.f[0].cr>=120?'':'disabled'}>Pagar peaje (120 cr · 15 t)</button>`:''}</div></div>`}
 if(G.crisis&&G.crisis.active&&G.crisis.p!=null){const ct=CRISIS_TYPES[G.crisis.k]||CRISIS_TYPES.enjambre,cp=P(G.crisis.p);
  h+=`<div class="tech warb" style="border-color:${col(CRI)}"><div class="th"><b style="color:${col(CRI)}">${ct.n}</b><span class="bad">CRISIS</span></div><p class="note" style="margin:4px 0 8px">Nexo activo en <b>${cp.name}</b>. ${ct.tip}</p><div class="acts"><button class="pri" data-p="${cp.id}">Ver ${cp.name}</button></div></div>`}
 return h+'</div>'}
function logHTML(){const bs=(G.battles||[]).slice(0,6);
 let h=`<h2>Diario y registro</h2><div class="tabs"><button data-ltab="sit" aria-pressed="${logTab==='sit'}">Situaciones</button><button data-ltab="pre" aria-pressed="${logTab==='pre'}">Precursores</button><button data-ltab="all" aria-pressed="${logTab==='all'}">Historial</button></div>`;
 if(logTab==='pre')return h+preHTML();
 if(logTab==='sit'){
  const sits=[];
  {const x=sitHTML();if(x)sits.push(x)}
  {const x=preSit();if(x)sits.push(x)}
  if(G.crisis&&G.crisis.active&&G.crisis.p!=null){const ct=CRISIS_TYPES[G.crisis.k]||CRISIS_TYPES.enjambre;
   sits.push(`<div class="sit" style="border-color:${col(CRI)}"><div><b style="color:${col(CRI)}">CRISIS: ${ct.n}</b><small>Nexo en ${P(G.crisis.p).name} · ${ct.tip}</small></div><button class="pri" data-p="${G.crisis.p}">Ver</button></div>`)}
  const ch=G.chains&&G.chains.active;
  if(ch){const cn={prec:'Señal precursora',merc:'Flotilla errante',eco:'Ecos de la colmena',viltrum:'Legado de Caelis',cyber:'Puerto Neón',aot:'Ostren y Karvia',kyber:'Luna Prisma',halo:'El Anillo Durmiente'}[ch.k]||ch.k;
   sits.push(`<div class="sit"><div><b>Cadena: ${cn} (${ch.step}/3)</b><small>${ch.queued?'Suceso pendiente':'Siguiente fase en '+Math.max(1,ch.nextTurn-G.turn)+' t'}</small></div>${ch.p!=null?`<button data-p="${ch.p}">Ver</button>`:''}</div>`)}
  if(G.council&&G.council.vote){const v=G.council.vote;sits.push(`<div class="sit"><div><b>Consejo: ${v.repeal?'Derogar':'Aprobar'} ${LAWS[v.law].n}</b><small>Quedan ${v.left} t · tu voto: ${v.votes[0]?({yes:'a favor',no:'en contra',abs:'abstención'}[v.votes[0]]):'pendiente'}</small></div><button data-a="gocon">Votar</button></div>`)}
  for(const p of myP().filter(x=>x.exc))sits.push(`<div class="sit"><div><b style="color:#f4c14e">Excavación en ${p.name}</b><small>Faltan ${p.exc.left} t para descubrir una Reliquia</small>${sitBar(100-p.exc.left/EXC_TURNS*100,'#f4c14e')}</div><button data-sp="${p.id}">Ver</button></div>`);
  for(const p of G.planets.filter(x=>x.wk&&x.wk.o===0))sits.push(`<div class="sit"><div><b style="color:${WCLS[p.wk.k].col}">${WCLS[p.wk.k].n} (${p.name})</b><small>Faltan ${p.wk.left} t para completar</small>${sitBar(100-p.wk.left/p.wk.t*100,WCLS[p.wk.k].col)}</div><button data-sp="${p.id}">Ver</button></div>`);
  for(const p of myP().filter(x=>x.mega))sits.push(`<div class="sit"><div><b style="color:${MEGAS[p.mega.k].col}">${MEGAS[p.mega.k].n} (${p.name})</b><small>Faltan ${p.mega.left} t para completar</small>${sitBar(100-p.mega.left/MEGAS[p.mega.k].t*100,MEGAS[p.mega.k].col)}</div><button data-sp="${p.id}">Ver</button></div>`);
  for(const p of myP().filter(x=>stab(x)<40&&(x.rb||0)<10))sits.push(`<div class="sit"><div><b class="bad">Estabilidad baja en ${p.name} (${stab(p)} %)</b><small>Baja impuestos, refuerza defensas o activa Ley Marcial</small></div><button data-sp="${p.id}">Ver</button></div>`);
  for(const p of myP().filter(x=>x.terra)){const rate=hasAsc(0,'biologica')?10:5;sits.push(`<div class="sit"><div><b>Terraformando ${p.name}</b><small>${p.temp}° → ${domR(p).temp}° (~${Math.max(1,Math.ceil(Math.abs(domR(p).temp-p.temp)/rate))} t)</small></div><button data-sp="${p.id}">Ver</button></div>`)}
  const pb=G.ships.find(s=>s.type==='pbase');
  if(pb&&pb.at!=null&&!midIs('cau'))sits.push(`<div class="sit"><div><b style="color:${col(PIR)}">Base pirata en ${P(pb.at).name}</b><small>Botín al destruirla: 400 cr y 100 ciencia</small></div><button data-p="${pb.at}">Ver</button></div>`);
  const mons=G.ships.filter(s=>s.type==='mon');
  if(mons.length)sits.push(`<div class="sit"><div><b style="color:${col(MON)}">${mons.length>1?`${mons.length} Leviatanes`:'1 Leviatán'} del vacío</b><small>Protegen planetas ricos en la galaxia</small></div></div>`);
  const batBox=bs.length?`<div class="list">${bs.map(b=>`<button class="lr" data-bat="${b.id}"><span>${dot(b.conq?b.conq.to:b.pin?0:b.sides[0].o)}<b>${b.pn}</b> <small>T${b.t} · ${b.rounds.length} ronda${b.rounds.length>1?'s':''}</small></span><small class="${b.win===true?'good':b.win===false?'bad':''}">${b.conq?(b.conq.to===0?'Conquista':b.conq.from===0?'Perdido':'Conquista'):b.win===true?'Victoria':b.win===false?'Derrota':'Combate'}</small></button>`).join('')}</div>`:'<p class="note">Sin combates recientes.</p>';
  return h+`<div class="cmd2w"><div><h3 style="margin-top:0">Situaciones activas</h3>${sits.join('')||'<p class="note">Sin proyectos ni amenazas activas en este momento.</p>'}</div><div><h3 style="margin-top:0">Informes de batalla</h3>${batBox}</div></div>`}
 const matchLog=l=>{
  if(logFilt==='imp'&&!l.c&&l.b==null)return false;
  if(logFilt==='bat'&&l.b==null&&!/combate|batalla|asedio|invasión|guarnición|derrota|victoria|aniquilad|destruid|pirata|crisis|leviatán|guerra/i.test(l.m))return false;
  if(logFilt==='dip'&&!/contacto|comercio|alianza|pacto|tregua|paz|embargo|tributo|vasall|consejo|ley|espía|espías|regalas|reclama|guerra/i.test(l.m))return false;
  if(logFilt==='col'&&!/colonia|terraform|excavación|reliquia|megaproyecto|investigación completada|astillero|construido|demolido|despejado|estudio|ruta|estabilidad|disturbios|puerta/i.test(l.m))return false;
  if(logQ&&!l.m.toLowerCase().includes(logQ.toLowerCase())&&!('t'+l.t).includes(logQ.toLowerCase()))return false;
  return true};
 const fl=G.log.filter(matchLog);
 const fbtns=[['all','Todo'],['imp','Avisos'],['bat','Combate'],['dip','Diplomacia'],['col','Imperio']].map(([k,n])=>`<button data-lfilt="${k}" aria-pressed="${logFilt===k}">${n}</button>`).join('');
 return h+`<div class="logf"><div class="sortb">${fbtns}</div><input type="search" id="logq" data-a="logq" value="${escH(logQ)}" placeholder="Filtrar registro o turno (ej. T12)…" autocomplete="off"></div><div class="log">${fl.length?fl.map(l=>`<button class="${l.c}" ${l.b!=null?`data-bat="${l.b}"`:l.p!=null?`data-p="${l.p}"`:''}><small>T${l.t}</small>${l.m}${l.b!=null?'<span class="btag">Informe</span>':''}</button>`).join(''):'<p class="note">No hay entradas que coincidan con este filtro.</p>'}</div>`}
function openBattle(id){const rep=(G.battles||[]).find(b=>b.id===id);if(!rep)return;
 rep.unseen=false;save();renderAlerts();
 const sName=o=>o===0?'Tu flota ('+emp(0)+')':emp(o);
 const types=Object.keys(T);
 const sideCard=sd=>{const o=sd.o,c=col(o);
  const rows=types.filter(k=>sd.start.ships[k]).map(k=>{const n0=sd.start.ships[k],nl=sd.lost.ships[k]||0,nr=sd.left.ships[k]||0;
   return `<div class="brow"><span>${shipSvg(k,c,18,o)}${T[k].n}</span><span><b>${n0}</b>${nl?` → <b class="bad">−${nl}</b> · ${nr}`:` · intacta${n0>1?'s':''}`}</span></div>`}).join('');
  const defRow=sd.start.def?`<div class="brow"><span>Defensas planetarias</span><span><b>${sd.start.def}</b>${sd.lost.def?` → <b class="bad">−${sd.lost.def}</b> · ${sd.left.def}`:` · intacta${sd.start.def>1?'s':''}`}</span></div>`:'';
  const lo=sd.start.lo;
  return `<div class="bside" style="--c:${c}"><div class="bsh"><span>${dot(o)}<b>${sName(o)}</b></span><small>ataque ${sd.start.atk}${lo?` · ${LOAD_W[lo.w].n}/${LOAD_D[lo.d].n}`:''}</small></div>${rows||'<p class="note" style="margin:0">Solo defensas planetarias.</p>'}${defRow}</div>`};
 const resTxt=rep.conq?`<div class="bconq ${rep.conq.to===0?'g':rep.conq.from===0?'r':''}">${EmpA(rep.conq.to)} ${vb(rep.conq.to,'conquista','conquistan')} ${rep.pn}, que era de ${empA(rep.conq.from)}.</div>`:'';
 const tbl=`<h3>Desarrollo ronda a ronda (${rep.rounds.length} ronda${rep.rounds.length>1?'s':''})</h3><div class="stt"><table><thead><tr><th>Ronda</th>${rep.sides.map(sd=>`<th>${dot(sd.o)}${sd.o===0?'Tú':sd.o<0?NEUT[sd.o].n:RC(sd.o).n}</th>`).join('')}</tr></thead><tbody>${rep.rounds.map(rd=>`<tr><td>R${rd.r}</td>${rep.sides.map(sd=>{const o=sd.o,dm=rd.dmg[o]||0,ls=rd.lost[o]||0,dl=rd.def&&rd.def[o]||0;
  const parts=[];if(dm)parts.push(`−${dm} daño`);if(ls)parts.push(`<span class="bad">−${ls} nave${ls>1?'s':''}</span>`);if(dl)parts.push(`<span class="bad">−${dl} def.</span>`);
  return `<td>${parts.join(' · ')||'—'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
 $('#batb').innerHTML=`<p class="kick" style="margin-bottom:4px">Informe de batalla · turno ${rep.t}</p><h2>Combate en ${rep.pn}</h2>${resTxt}<div class="bsides">${rep.sides.map(sideCard).join('')}</div>${tbl}<div class="btns" style="margin-top:16px">${can3D(rep)?`<button class="pri" data-bat3d="${rep.id}">Ver la batalla en 3D</button>`:''}<button data-close>Cerrar</button><button data-batgo="${rep.p}">Ir a ${rep.pn}</button></div>`;
 $('#batc').hidden=false}


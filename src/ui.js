/* ---------- UI helpers ---------- */
const ICON={play:'<path d="M5 3.2v9.6L12.6 8z"/>',pause:'<path d="M5.5 3.5v9M10.5 3.5v9"/>',tune:'<path d="M2.5 5h11M2.5 11h11"/><circle cx="6" cy="5" r="1.8" fill="#0c1222"/><circle cx="10.5" cy="11" r="1.8" fill="#0c1222"/>',cr:'<circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2.4"/>',sci:'<ellipse cx="8" cy="8" rx="7" ry="2.6"/><ellipse cx="8" cy="8" rx="7" ry="2.6" transform="rotate(60 8 8)"/><ellipse cx="8" cy="8" rx="7" ry="2.6" transform="rotate(-60 8 8)"/>',pop:'<circle cx="8" cy="5" r="2.6"/><path d="M3 14c0-3 2.2-5 5-5s5 2 5 5"/>',ore:'<path d="M8 1.5l5.5 3.2v6.6L8 14.5l-5.5-3.2V4.7z"/>',fuel:'<path d="M8 1.8C5.5 5.5 4 7.7 4 10a4 4 0 0 0 8 0c0-2.3-1.5-4.5-4-8.2z"/>',pl:'<circle cx="8" cy="8" r="4.3"/><ellipse cx="8" cy="8" rx="7.3" ry="2.3" transform="rotate(-20 8 8)"/>',ship:'<path d="M14 8L3 13l2.5-5L3 3z"/>',warn:'<path d="M8 2l6.5 11.5h-13zM8 6.5v3.2M8 11.6v.3"/>',flag:'<path d="M4 14V2M4 3h8l-2 3 2 3H4"/>',star:'<path d="M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z"/>',gate:'<circle cx="8" cy="8" r="5.8"/><circle cx="8" cy="8" r="2.6"/>',turn:'<path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.8h-2.8"/>'};
const ico=k=>`<svg class="i" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const SHIP={exp:'M10 0L-6 4-3 0-6-4Z',col:'M9 0C9 5-5 6-8 3L-6 0-8-3C-5-6 9-5 9 0Z',car:'M10 0L7 5H-8V-5H7Z',fra:'M10 0L-7 6-4 0-7-6Z',cru:'M11 0L2 3-2 8H-8L-6 0-8-8H-2L2-3Z',des:'M12 0L4 2 0 7H-9L-6 2-10 0-6-2-9-7H0L4-2Z',aco:'M12-3V3L5 5 2 10H-10L-8 4-12 0-8-4-10-10H2L5-5Z'};
const shipSvg=(t,c,s=30)=>`<svg width="${s}" height="${s}" viewBox="-13 -13 26 26" aria-hidden="true" style="flex:none"><path d="${SHIP[t]}" fill="${c}" stroke="#04060e" stroke-width="1"/></svg>`;
function planetSvg(p,s){const hue=215-p.temp*1.9,k=G.known[p.id],o=p.owner===0?0:k?k.o:-1;
 return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true" style="flex:none"><defs><radialGradient id="pg${p.id}" cx=".35" cy=".35"><stop offset="0" stop-color="hsl(${hue} 70% 76%)"/><stop offset="1" stop-color="hsl(${hue} 45% 20%)"/></radialGradient></defs><circle cx="32" cy="32" r="25" fill="url(#pg${p.id})"/>${o>=0?`<circle cx="32" cy="32" r="29.5" fill="none" stroke="${col(o)}" stroke-width="3"/>`:''}</svg>`}
const dot=o=>`<span class="dot" style="background:${o>=0?col(o):'#56607a'}"></span>`;
const myP=()=>G.planets.filter(p=>p.owner===0),myS=()=>G.ships.filter(s=>s.owner===0);
const home=()=>myP()[0]||G.planets[0];
const selIds=()=>!sel?[]:sel.k==='s'?[sel.id]:sel.k==='g'?sel.ids:[];
const selShips=()=>selIds().map(id=>G.ships.find(s=>s.id===id)).filter(s=>s&&visS.has(s.id));
const movers=()=>selShips().filter(s=>s.owner===0);
function pruneSel(){if(sel&&sel.k!=='p'){const ids=selShips().map(s=>s.id);if(!ids.length){sel=null;if(view==='sel')view=null}else sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids}}}
const idleList=()=>myS().filter(s=>s.dest==null&&!s.hold);
const groupCap=ss=>ss.length>1?Math.min(...ss.map(s=>st(s.type,s.owner).spd)):1e9;
function trip(ss,p){const cap=groupCap(ss);let n=0,ok=true;for(const s of ss){const x=st(s.type,s.owner),d=Math.hypot(p.x-s.x,p.y-s.y);n=Math.max(n,Math.ceil(d/Math.min(x.spd,cap)));if(s.fuel+.01<d*x.fc)ok=false}return{n,ok}}
const etaS=s=>{const d=P(s.dest);return Math.max(1,Math.ceil(Math.hypot(d.x-s.x,d.y-s.y)/Math.min(st(s.type,s.owner).spd,s.cap||1e9)))};
function orderMove(ss,pid){const cap=ss.length>1?groupCap(ss):null;for(const s of ss){s.hold=false;if(s.at===pid){s.dest=null;s.cap=null}else{s.dest=pid;s.cap=cap}}save()}
const center=o=>{cam.x=o.x;cam.y=o.y};
const mobile=()=>innerWidth<=760;
let outl=!mobile(),alIdx={};

/* ---------- render ---------- */
function render(){
 document.documentElement.style.setProperty('--ac',col(0));
 renderTop();renderOutl();renderSide();renderAlerts();renderLens();draw();drawMini();
 renderAuto();$('#endb').disabled=!!G.over;$('#endt2').textContent='Turno '+G.turn+(G.over?' · partida terminada':'');
}
function renderTop(){const f=G.f[0],mp=myP(),rp=rpOf(0),sum=k=>mp.reduce((a,p)=>a+p[k],0);
 const inc=mp.reduce((a,p)=>a+income(p),0),oreR=mp.reduce((a,p)=>a+Math.min(p.dOre,mineRate(p)*.6),0),fuR=mp.reduce((a,p)=>a+Math.min(p.dFuel,mineRate(p)*.4),0);
 const rs=f.res?`${TECH[f.res].n} ${f.tech[f.res]+1}${rp>0?' · '+Math.max(1,Math.ceil((tcost(f.tech[f.res])-f.rp)/rp))+' t':''}`:'<span class="bad">elige investigación</span>';
 $('#res').innerHTML=
 `<button class="chip${view==='emp'?' on':''}" data-v="emp" title="Créditos del imperio e ingresos por turno">${ico('cr')}<b>${fmt(f.cr)}</b><em>+${fmt(inc)}</em></button>`+
 `<button class="chip${view==='sci'?' on':''}" data-v="sci" title="Investigación por turno y rama en curso">${ico('sci')}<b>+${fmt(rp)}</b><span>${rs}</span></button>`+
 (()=>{const r=ranking(),i=r.findIndex(x=>x.o===0);return `<button class="chip${view==='vic'?' on':''}" data-v="vic" title="Tu puntuación, tu puesto y las formas de ganar">${ico('star')}<b>${fmt(i>=0?r[i].s:0)}</b><span>${i+1}.º de ${r.length}${G.opt.vic.score?' · T'+Math.min(G.turn,G.opt.limit)+'/'+G.opt.limit:''}</span></button>`})()+
 `<button class="chip" data-v="emp" title="Población total">${ico('pop')}<b>${fmt(sum('pop'))}k</b></button>`+
 `<button class="chip" data-v="emp" title="Mineral en tus planetas y extracción por turno">${ico('ore')}<b>${fmt(sum('ore'))}</b><em>+${fmt(oreR)}</em></button>`+
 `<button class="chip" data-v="emp" title="Combustible en tus planetas y extracción por turno">${ico('fuel')}<b>${fmt(sum('fuel'))}</b><em>+${fmt(fuR)}</em></button>`+
 `<button class="chip" data-v="emp" title="Planetas y naves">${ico('pl')}<b>${mp.length}</b>${ico('ship')}<b>${myS().length}</b></button>`+
 `<button class="chip${view==='dip'?' on':''}" data-v="dip" title="Relaciones con los otros imperios">${ico('flag')}<b>Diplomacia</b>${(()=>{const w=G.dip.filter(d=>d&&d.state==='war').length;return w?`<em class="n">${w} en guerra</em>`:''})()}</button>`+
 `<button class="chip${view==='log'?' on':''}" data-v="log" title="Registro de sucesos">${ico('turn')}<b>Registro</b></button>`;
}
function renderOutl(){$('#outl').hidden=!outl;if(!outl)return;
 const ps=myP().sort((a,b)=>b.pop-a.pop),ss=myS().sort((a,b)=>(a.dest==null&&!a.hold?0:1)-(b.dest==null&&!b.hold?0:1)),ids=selIds();
 const pr_=p=>`<button class="ol${sel&&sel.k==='p'&&sel.id===p.id?' on':''}" data-sp="${p.id}"><span class="nm">${dot(0)}${p.name}</span><span class="mt">${p.yard&&!p.built?'<em title="Astillero libre">'+ico('ship')+'</em> ':''}${fmt(p.pop)}k</span></button>`;
 const sr=s=>`<button class="ol${ids.includes(s.id)?' on':''}" data-ss="${s.id}"><span class="nm">${shipSvg(s.type,col(0),18)}${s.name}</span><span class="mt">${s.dest!=null?'→ '+P(s.dest).name+' · '+etaS(s)+'t':s.hold?'en guardia':'<em>sin órdenes</em>'}</span></button>`;
 $('#ol').innerHTML=`<div class="oh"><span>Objetivos</span><span>${G.stats.mis||0} cumplidos</span></div>${G.missions.map(m=>{const M=MIS[m.k],v=Math.max(0,Math.min(m.n,M.m()-m.base));return `<div class="mis"><span>${M.t(m.n)}</span><small>${v}/${m.n} · ${rTxt(m.r)}</small><div class="meter"><i style="width:${v/m.n*100}%"></i></div></div>`}).join('')}<div class="oh"><span>Planetas</span><span>${ps.length}</span></div>${ps.map(pr_).join('')}<div class="oh"><span>Naves</span><span>${ss.length}</span></div>${ss.map(sr).join('')||'<p class="note" style="padding:0 8px">Sin naves.</p>'}`}
const viewKey=()=>view+(view==='sel'&&sel?sel.k+(sel.k==='g'?sel.ids.join():sel.id):'');
function renderSide(){let h='';
 if(view==='sel'){if(sel&&sel.k==='p')h=planetHTML(P(sel.id));else{const ss=selShips();h=ss.length===1?shipHTML(ss[0]):ss.length?groupHTML(ss):''}if(!h)view=null}
 else if(view==='emp')h=empHTML();else if(view==='sci')h=sciHTML();else if(view==='log')h=logHTML();else if(view==='dip')h=dipHTML();else if(view==='vic')h=vicHTML();
 $('#side').hidden=!view;if(!view)return;
 const pane=$('#pane'),k=viewKey(),keep=pane.dataset.k===k?pane.scrollTop:0;pane.innerHTML=h;pane.scrollTop=keep;pane.dataset.k=k}
const RESC={ore:'#e8c37a',fuel:'#6fd0ff'};
const swc=c=>`<i style="background:${c}"></i>`;
function renderLens(){$('#lens').innerHTML=[['pol','Política'],['hab','Clima'],['res','Recursos']].map(([k,n])=>`<button data-lens="${k}" aria-pressed="${lens===k}" title="Vista del mapa: ${n}">${n}</button>`).join('');
 const lg=$('#lleg');lg.hidden=lens==='pol';
 lg.innerHTML=lens==='res'?`<span style="color:${RESC.ore}">${ico('ore')}Mineral</span><span style="color:${RESC.fuel}">${ico('fuel')}Combustible</span><small>Lo que queda en la veta de cada planeta</small>`
  :lens==='hab'?`<span>${swc('#7be08f')}Buena</span><span>${swc('#f4c14e')}Media</span><span>${swc('#ff7b6b')}Mala</span><small>Habitabilidad para tu especie</small>`:''}

function yields(p){const m=mineRate(p);return `<div class="yl"><span title="Créditos por turno">${ico('cr')}+${income(p).toFixed(0)}</span><span title="Investigación por turno">${ico('sci')}+${research(p).toFixed(0)}</span><span title="Mineral por turno">${ico('ore')}+${Math.min(p.dOre,m*.6).toFixed(0)}</span><span title="Combustible por turno">${ico('fuel')}+${Math.min(p.dFuel,m*.4).toFixed(0)}</span></div>`}
function tempBar(p){const r=RC(0),t=tolr(0),lo=Math.max(0,r.temp-t),hi=Math.min(100,r.temp+t),h=Math.round(hab(p,0)*100);
 return `<h3>Temperatura ${p.temp}° · habitabilidad para ti <span class="${h>=60?'good':h<25?'bad':'warn'}">${h} %</span></h3><div class="tbar"><div class="tz" style="left:${lo}%;width:${hi-lo}%"></div><div class="tp" style="left:${p.temp}%"></div></div><div class="ml"><span>0°</span><span>tu rango ${lo}°–${hi}°</span><span>100°</span></div>`}
function taxNote(p){const g=growth(p)*100;return `≈ +${income(p).toFixed(0)} cr por turno · crecimiento ${g>0?'+':''}${g.toFixed(1)} %`}
function tile(p,k,n,d){const c=COST[k],lim=k==='def'?capDef(p):cap(p),cur=k==='def'?Math.ceil(p.def):p[k],ok=cur<lim&&canAfford(p,c);
 return `<div class="tile"><span class="cnt">${cur}/${lim}</span><b>${n}</b><small>${d} · ${c.cr} cr${c.ore?' + '+c.ore+' min':''}</small><div class="btns"><button data-a="b" data-k="${k}" data-n="1" ${ok?'':'disabled'}>+1</button><button data-a="b" data-k="${k}" data-n="5" ${ok?'':'disabled'}>+5</button></div></div>`}
const lrow=s=>`<button class="lr" data-ss="${s.id}"><span style="display:flex;align-items:center;gap:8px">${shipSvg(s.type,col(s.owner),20)}${s.owner===0?s.name:T[s.type].n+' · '+RC(s.owner).n}</span><small>${s.owner!==0?'':s.dest!=null?'→ '+P(s.dest).name:s.hold?'en guardia':'sin órdenes'}</small></button>`;
function orbitHTML(p){const ss=G.ships.filter(s=>s.at===p.id&&visS.has(s.id));if(!ss.length)return '';const mine=ss.filter(s=>s.owner===0);
 return `<h3>En órbita</h3>${mine.length>1?`<div class="acts" style="margin:0 0 6px"><button data-a="selall" data-id="${p.id}">Seleccionar mis ${mine.length} naves</button></div>`:''}<div class="list">${ss.map(lrow).join('')}</div>`}
function sendHTML(p){const mv=movers();if(!mv.length||mv.every(s=>s.at===p.id))return '';const tr=trip(mv,p);return `<div class="acts"><button class="pri" data-a="ctxmove" data-id="${p.id}">Enviar ${mv.length>1?'la flota':mv[0].name} aquí · ${tr.n} t</button></div>${tr.ok?'':'<p class="note bad">Alguna nave no tiene combustible suficiente.</p>'}`}
function planetHTML(p){
 const own=p.owner===0,k=G.known[p.id],o=own?0:k?k.o:null;
 if(!own){const ownerTxt=o==null?'Sin explorar':o<0?'Sin colonizar':emp(o)+' · '+RC(o).n;
  return `<div class="hd">${planetSvg(p,60)}<div><h2>${p.name}</h2><p class="sub">${dot(o==null?-1:o)}${ownerTxt}</p></div></div>${sendHTML(p)}${tempBar(p)}
  <div class="kv" style="margin-top:12px"><div><small>Población máx. para ti</small><b>${maxPop(p,0)}k</b></div><div><small>Veta de mineral</small><b>${fmt(p.dOre)}</b></div>${k&&k.o>=0?`<div><small>Población</small><b>${k.pop}k</b></div><div><small>Defensas</small><b>${k.def}</b></div>`:''}</div>
  <p class="note">${!k?'Nunca observado: acerca una nave para escanearlo.':inR.has(p.id)?'Bajo la vigilancia de tus sensores.':'Datos del turno '+k.t+'.'}${!G.visited[p.id]&&(!k||k.o<0)?' Sin visitar: puede esconder una anomalía.':''}${k&&k.o<0?' Lleva un colonizador con colonos para fundar una colonia.':''}</p>${orbitHTML(p)}`}
 const g=growth(p)*100,mp=maxPop(p);
 let h=`<div class="hd">${planetSvg(p,60)}<div><h2>${p.name}</h2><p class="sub">${climate(p.temp)}${p.yard?' · astillero':''}</p></div></div>${sendHTML(p)}${yields(p)}
 <div class="ml"><span>Población ${fmt(p.pop)}k de ${mp}k</span><span>${g>0?'+':''}${g.toFixed(1)} % por turno</span></div><div class="meter"><i style="width:${Math.min(100,p.pop/mp*100)}%"></i></div>
 ${tempBar(p)}
 <h3 id="taxh">Impuestos ${p.tax} %</h3><input type="range" min="0" max="30" value="${p.tax}" data-a="tax" aria-label="Impuestos"><p class="note" id="taxn" style="margin-top:2px">${taxNote(p)}</p>
 <div class="kv" style="margin-top:12px"><div><small>Mineral · veta ${fmt(p.dOre)}</small><b>${fmt(p.ore)}</b></div><div><small>Combustible · veta ${fmt(p.dFuel)}</small><b>${fmt(p.fuel)}</b></div></div>
 <h3>Construcción</h3><div class="tiles">${tile(p,'mines','Minas','Mineral y combustible')}${tile(p,'fac','Fábricas','Producen créditos')}${tile(p,'labs','Laboratorios','+1 de ciencia')}${tile(p,'def','Defensas','Protegen el planeta')}</div>
 <h3>Astillero${p.yard&&p.built?' · ya se botó una nave este turno':''}</h3>`;
 if(!p.yard)h+=`<div class="tile"><b>Construir astillero</b><small>Permite botar una nave por turno · ${COST.yard.cr} cr + ${COST.yard.ore} min</small><div class="btns"><button data-a="yard" ${canAfford(p,COST.yard)?'':'disabled'}>Construir</button></div></div>`;
 else h+=`<div class="scards">${Object.entries(T).map(([id,t])=>{const s=st(id,0),u=unl(0,id),ok=u&&!p.built&&canAfford(p,t);return `<button class="sc" data-a="ship" data-id="${id}" ${ok?'':'disabled'}>${shipSvg(id,u?col(0):'#56607a',30)}<b>${t.n}</b><small>${u?`${t.cr} cr · ${t.ore} min<br>${t.atk?'ataque '+s.atk:t.cargo?'bodega '+t.cargo:'sensores '+s.scan} · vel. ${s.spd}`:'Requiere '+reqTxt(id)}</small></button>`}).join('')}</div>`;
 return h+gateHTML(p)+orbitHTML(p)}
function shipHead(type,c,title,sub){return `<div class="hd"><div style="width:56px;height:56px;display:grid;place-items:center;background:var(--pan2);border-radius:12px;flex:none">${shipSvg(type,c,44)}</div><div><h2>${title}</h2><p class="sub">${sub}</p></div></div>`}
function shipHTML(s){
 const t=T[s.type],x=st(s.type,s.owner),here=s.at!=null?P(s.at):null,where=here?'en órbita de '+here.name:'en el espacio profundo';
 if(s.owner!==0)return shipHead(s.type,col(s.owner),t.n,`${emp(s.owner)} · ${where}`)+`<div class="kv"><div><small>Casco</small><b>${Math.ceil(s.hp)}/${s.mhp}</b></div><div><small>Ataque</small><b>${x.atk}</b></div><div><small>Velocidad</small><b>${x.spd}</b></div></div>`;
 let h=shipHead(s.type,col(0),s.name,`${t.n} · ${where}`)+`<div class="kv"><div><small>Casco</small><b>${Math.ceil(s.hp)}/${s.mhp}</b></div><div><small>Combustible</small><b>${Math.floor(s.fuel)}/${t.tank}</b></div><div><small>Velocidad</small><b>${x.spd} al/turno</b></div><div><small>${t.atk?'Ataque':'Sensores'}</small><b>${t.atk?x.atk:x.scan}</b></div></div>`;
 if(s.dest!=null){const d=P(s.dest),need=Math.ceil(Math.hypot(d.x-s.x,d.y-s.y)*x.fc);h+=`<p class="res" style="margin-top:12px">Rumbo a ${d.name} · llega en ${etaS(s)} turno(s)${need>s.fuel?' · <span class="bad">sin combustible suficiente</span>':''}</p>`}
 else h+=`<p class="note">${s.hold?'En guardia: no aparece en los avisos. ':''}Toca un planeta en el mapa para enviarla${matchMedia('(pointer:fine)').matches?' o haz clic derecho sobre él':''}.</p>`;
 h+=`<div class="acts">${s.dest!=null?'<button data-a="cancel">Detener</button>':''}<button data-a="hold">${s.hold?'Quitar guardia':'Mantener posición'}</button></div>`;
 if(t.cargo){h+=`<h3>Bodega ${s.cargo.pop+s.cargo.ore}/${t.cargo} · colonos ${s.cargo.pop}k · mineral ${s.cargo.ore}</h3><div class="meter"><i style="width:${(s.cargo.pop+s.cargo.ore)/t.cargo*100}%"></i></div>`;
  if(here){
   if(here.owner===0)h+=`<div class="acts"><button data-a="lp" data-n="20">+20k colonos</button><button data-a="lp" data-n="9999">Llenar de colonos</button><button data-a="lo" data-n="50">+50 mineral</button><button data-a="lo" data-n="9999">Llenar de mineral</button></div>`;
   const ok=(here.owner===0&&(s.cargo.pop||s.cargo.ore))||(here.owner<0&&s.cargo.pop>0);
   if(here.owner<=0)h+=`<div class="acts"><button class="${here.owner<0&&ok?'pri':''}" ${ok?'':'disabled'} data-a="un">${here.owner<0?'Colonizar '+here.name:'Descargar todo'}</button></div>`;
   if(here.owner<0)h+=`<p class="note">${s.cargo.pop?'':'Necesitas colonos a bordo para fundar una colonia. '}Habitabilidad aquí: ${Math.round(hab(here,0)*100)} % (máx. ${maxPop(here,0)}k).</p>`;
  }else h+=`<p class="note">Carga y descarga en órbita de un planeta.</p>`}
 return h}
function groupHTML(ss){const o=ss[0].owner,own=o===0,best=ss.slice().sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];
 const spd=Math.min(...ss.map(s=>st(s.type,o).spd)),atk=ss.reduce((a,s)=>a+st(s.type,o).atk,0),hp=ss.reduce((a,s)=>a+Math.ceil(s.hp),0),mhp=ss.reduce((a,s)=>a+s.mhp,0);
 const at=ss.every(s=>s.at!=null&&s.at===ss[0].at)?'en órbita de '+P(ss[0].at).name:'en el espacio';
 let h=shipHead(best.type,col(o),`Flota de ${ss.length} naves`,(own?'':emp(o)+' · ')+at)+`<div class="kv"><div><small>Velocidad de flota</small><b>${spd} al/turno</b></div><div><small>Ataque total</small><b>${atk}</b></div><div><small>Casco</small><b>${hp}/${mhp}</b></div>${own?`<div><small>Combustible mínimo</small><b>${Math.floor(Math.min(...ss.map(s=>s.fuel)))}</b></div>`:''}</div>`;
 if(own){const mixed=ss.some(s=>T[s.type].atk)&&ss.some(s=>!T[s.type].atk);
  h+=`<p class="note">Toca un planeta para mover la flota: viajan juntas a la velocidad de la más lenta.</p><div class="acts">${ss.some(s=>s.dest!=null)?'<button data-a="cancel">Detener</button>':''}<button data-a="hold">${ss.every(s=>s.hold)?'Quitar guardia':'Mantener posición'}</button>${mixed?'<button data-a="war">Solo naves de guerra</button>':''}</div>`}
 return h+`<h3>Naves</h3><div class="list">${ss.map(lrow).join('')}</div>`}
function empHTML(){const mine=myP(),tot=k=>mine.reduce((a,p)=>a+p[k],0),r=RC(0);
 return `<div class="hd">${emblem(G.f[0].race,52)}<div><h2>${r.emp}</h2><p class="sub">${r.n} · clima ideal ${r.temp}° (±${tolr(0)}°)</p></div></div><p class="note" style="margin:0 0 12px">${traits(r)}</p>
 <div class="kv"><div><small>Población</small><b>${fmt(tot('pop'))}k</b></div><div><small>Ingresos</small><b>${fmt(mine.reduce((a,p)=>a+income(p),0))} cr/turno</b></div><div><small>Investigación</small><b>${fmt(rpOf(0))}/turno</b></div><div><small>Naves</small><b>${myS().length}</b></div></div>
 <p class="note">Galaxia ${(SIZES[G.opt.size]||SIZES.m).n.toLowerCase()} · ${(SHAPES[G.opt.shape]||'Disco').toLowerCase()} · ${G.planets.length} planetas · dificultad ${DF().n.toLowerCase()}${G.opt.seed?` · semilla <b>${G.opt.seed}</b>`:''}</p>
 <h3>Censo galáctico · planetas por imperio</h3>${G.f.map(f=>{const n=G.planets.filter(p=>p.owner===f.id).length;return `<div class="bar"><span>${dot(f.id)}${emp(f.id)}</span><span class="track"><i style="width:${n/G.planets.length*100}%;background:${col(f.id)}"></i></span><b>${n}</b></div>`}).join('')}
 <h3>Tus planetas</h3><div class="list">${mine.map(p=>`<button class="lr" data-sp="${p.id}"><span>${p.name}${p.yard?' · astillero':''}</span><small>${fmt(p.pop)}k · +${income(p).toFixed(0)} cr · +${research(p).toFixed(0)} ciencia</small></button>`).join('')}</div>`}
function gateHTML(p){if(!G.opt.vic.sci||!p.yard)return '';const f=G.f[0];
 if(f.gate)return f.gate.p===p.id?`<h3>Puerta Estelar</h3><p class="res">En construcción: se abrirá en ${f.gate.left} turno${f.gate.left>1?'s':''}. Si pierdes ${p.name}, se pierde el proyecto.</p>`:'';
 const lv=techSum(0),ok=lv>=5*MAXL;
 return `<h3>Puerta Estelar · victoria científica</h3><div class="tile"><b>Megaproyecto: Puerta Estelar</b><small>${ok?`${fmt(GATE.cr)} cr + ${GATE.ore} min · ${GATE.t} turnos. Al terminarla ganas la partida, pero los rivales lo sabrán.`:`Requiere completar las cinco ramas de ciencia (${lv}/${5*MAXL} niveles).`}</small><div class="btns"><button data-a="gate" ${ok&&canAfford(p,GATE)?'':'disabled'}>Iniciar la construcción</button></div></div>`}
function vicHTML(){const V=G.opt.vic,r=ranking(),max=Math.max(1,...r.map(x=>x.s)),me=score(0),riv=rivals().filter(i=>G.f[i].alive);
 const meter=(v,g)=>`<div class="meter"><i style="width:${Math.min(100,v/g*100)}%"></i></div>`;
 const bestBy=fn=>riv.map(i=>({i,v:fn(i)})).sort((a,b)=>b.v-a.v)[0];
 let h=`<h2>Victoria</h2><p class="sub" style="margin-bottom:6px">${V.score?`Turno ${G.turn} de ${G.opt.limit} · quedan ${Math.max(0,G.opt.limit-G.turn+1)}`:`Turno ${G.turn} · sin límite de turnos`}</p>
 <div class="acts" style="margin:8px 0 2px"><button data-a="stats">Gráficas de la partida</button></div>
 <h3>Puntuación de la galaxia</h3>${r.map(x=>`<div class="bar scb"><span>${dot(x.o===0||G.dip[x.o].met?x.o:-1)}${x.o===0?'<b>Tú</b>':G.dip[x.o].met?RC(x.o).emp:'Imperio desconocido'}</span><span class="track"><i style="width:${x.s/max*100}%;background:${x.o===0||G.dip[x.o].met?col(x.o):'#56607a'}"></i></span><b>${fmt(x.s)}</b></div>`).join('')}
 <div class="kv" style="margin-top:10px;grid-template-columns:repeat(5,minmax(0,1fr))">${[['Planetas',me.pl],['Población',me.pop],['Ciencia',me.sci],['Flota',me.fl],['Objetivos',me.mis]].map(([n,v])=>`<div><small>${n}</small><b>${fmt(v)}</b></div>`).join('')}</div>
 <p class="note">10 por planeta, 1 por cada 10k habitantes, 15 por nivel de ciencia, la fuerza de tu flota y 5 por objetivo cumplido.</p>
 <h3>Formas de ganar activas</h3>`;
 const card=(k,body)=>`<div class="tech"><div class="th"><b>${VIC[k].n}</b></div><p class="note" style="margin:2px 0 8px">${VIC[k].d}</p>${body}</div>`;
 if(V.conq){const n=G.f.length-1,el=n-riv.length;h+=card('conq',`<div class="ml"><span>Rivales eliminados</span><span>${el} de ${n}</span></div>${meter(el,n)}`)}
 if(V.dom){const need=domNeed(),pc=o=>G.planets.filter(p=>p.owner===o).length,mine=pc(0),b=bestBy(pc);h+=card('dom',`<div class="ml"><span>Tus planetas</span><span>${mine} de ${need}</span></div>${meter(mine,need)}${b?`<p class="note${b.v>=need*.75?' bad':''}">Rival más extendido: ${nameOf(b.i)}, con ${b.v} planetas.</p>`:''}`)}
 if(V.sci){const f=G.f[0],lv=techSum(0),b=bestBy(techSum),rg=riv.filter(i=>G.f[i].gate);
  h+=card('sci',`${f.gate?`<p class="res">Tu Puerta Estelar en ${P(f.gate.p).name} se abrirá en ${f.gate.left} turno${f.gate.left>1?'s':''}.</p>`:`<div class="ml"><span>Niveles de ciencia</span><span>${lv} de ${5*MAXL}</span></div>${meter(lv,5*MAXL)}${lv>=5*MAXL?'<p class="note good">Ya puedes iniciar la Puerta Estelar en cualquiera de tus astilleros.</p>':''}`}
  ${rg.map(i=>`<p class="note bad">${NameOf(i)} construye una Puerta Estelar en ${P(G.f[i].gate.p).name}: se abrirá en ${G.f[i].gate.left} turnos.</p>`).join('')}${b&&!rg.length?`<p class="note">Rival más avanzado: ${nameOf(b.i)}, con ${b.v} niveles.</p>`:''}`)}
 if(V.dip){const yes=(c,t)=>`<span class="${c?'good':'bad'}">${c?'✓':'✗'} ${t}</span>`;
  h+=card('dip',`<div class="ml"><span>Turnos de armonía</span><span>${G.vic.dip} de ${DIPT}</span></div>${meter(G.vic.dip,DIPT)}<p class="note">La opinión tiende a volver a su nivel natural: el comercio y los regalos la mantienen alta.</p><div class="list" style="margin-top:8px">${riv.map(i=>{const c=dipCond(i);return `<div class="dipc"><b>${G.dip[i].met?RC(i).emp:'Imperio desconocido'}</b><small>${yes(c.met,'contacto')} ${yes(c.paz,'paz')} ${yes(c.trade,'comercio')} ${yes(c.op,'opinión amistosa')}</small></div>`}).join('')}</div>`)}
 if(V.eco){const g=ecoGoal(),c=G.f[0].cr;h+=card('eco',`<div class="ml"><span>Créditos acumulados</span><span>${fmt(c)} de ${fmt(g)}</span></div>${meter(c,g)}`)}
 if(V.score){const i=r.findIndex(x=>x.o===0);h+=card('score',`<div class="ml"><span>Tu puesto</span><span>${i+1}.º de ${r.length}</span></div>${meter(G.turn,G.opt.limit)}<p class="note">${i===0?'Vas en cabeza.':`Te faltan ${fmt(r[0].s-r[i].s)} puntos para alcanzar a ${nameOf(r[0].o)}.`}</p>`)}
 return h}
function sciHTML(){const f=G.f[0],rp=rpOf(0);
 let h=`<h2>Ciencia</h2><p class="sub">+${fmt(rp)} puntos por turno · ${fmt(f.rp)} en reserva</p>${f.res?'':'<p class="note bad">No hay ninguna investigación en curso: elige una rama.</p>'}<div style="height:12px"></div>`;
 h+=Object.entries(TECH).map(([k,t])=>{const l=f.tech[k],c=tcost(l),cur=f.res===k;
  return `<div class="tech${cur?' on':''}"><div class="th"><b>${t.n}</b><span>nivel ${l} de ${MAXL}</span></div><div class="pips">${Array.from({length:MAXL},(_,i)=>`<i class="${i<l?'f':''}"></i>`).join('')}</div><p class="note" style="margin:0 0 8px">${t.d}</p>${l>=MAXL?'<p class="note good">Rama completada.</p>':`${cur?`<div class="meter"><i style="width:${Math.min(100,f.rp/c*100)}%"></i></div>`:''}<div class="th"><small style="color:var(--dim)">Nivel ${l+1}: ${c} puntos${rp>0?' · '+Math.max(1,Math.ceil((c-f.rp)/rp))+' turno(s)':''}</small><button data-a="res" data-k="${k}" class="${cur?'':'pri'}" ${cur?'disabled':''}>${cur?'En curso':'Investigar'}</button></div>`}</div>`}).join('');
 return h+`<h3>Diseños de nave</h3><div class="list">${Object.entries(T).map(([k,t])=>{const s=st(k,0),u=unl(0,k);return `<div class="lr" style="border-bottom:1px solid var(--line)"><span style="display:flex;align-items:center;gap:8px">${shipSvg(k,u?col(0):'#56607a',22)}<b>${t.n}</b></span><small>${u?`vel. ${s.spd} · casco ${s.hp}${t.atk?' · ataque '+s.atk:''}`:'Requiere '+reqTxt(k)}</small></div>`}).join('')}</div>`}
let confirmWar=0;
function dipHTML(){let h=`<h2>Diplomacia</h2><p class="sub" style="margin-bottom:12px">Con quien estés en paz no habrá combates. Los rivales luchan entre sí.</p>`;
 for(let i=1;i<G.f.length;i++){const d=G.dip[i],r=RC(i),f=G.f[i];
  if(!d.met){h+=`<div class="tech"><div class="th"><b>Imperio desconocido</b><span>sin contacto</span></div><p class="note">Encuentra sus naves o planetas para establecer contacto.</p></div>`;continue}
  const op=Math.round(d.op),rt=ratio(i),pw=rt>1.3?'<span class="bad">Más fuerte que tú</span>':rt<.77?'<span class="good">Más débil que tú</span>':'Parecido al tuyo',wait=d.ask>G.turn;
  h+=`<div class="tech${d.state==='war'?' warb':''}"><div class="hd" style="margin-bottom:10px">${emblem(f.race,44)}<div><b style="font:700 18px/1.1 Oxanium,sans-serif;color:${r.col}">${r.emp}</b><p class="sub" style="margin:2px 0 0">${r.lead} · ${PERS[r.pers].n.toLowerCase()}</p></div></div>`;
  if(!f.alive){h+='<p class="note">Este imperio ha sido eliminado.</p></div>';continue}
  h+=`<div class="kv"><div><small>Estado</small><b class="${d.state==='war'?'bad':'good'}">${d.state==='war'?'En guerra':'En paz'}${d.trade?' · comercio':''}</b></div><div><small>Poder militar</small><b>${pw}</b></div></div>
  <div class="ml" style="margin-top:10px"><span>Opinión sobre ti</span><span>${opTxt(op)} (${op>0?'+':''}${op})</span></div><div class="opbar"><i style="left:${(op+100)/2}%"></i></div>
  ${d.truce>G.turn&&d.state==='paz'?`<p class="note">Tregua: ${d.truce-G.turn} turnos.</p>`:''}<div class="acts">`;
  if(d.state==='paz'){
   h+=`<button data-a="dgift" data-id="${i}" ${G.f[0].cr>=100?'':'disabled'}>Regalar 100 cr</button>`;
   h+=d.trade?`<button data-a="dcancel" data-id="${i}">Cancelar comercio</button>`:`<button data-a="dtrade" data-id="${i}">Proponer comercio <small>${tradeOk(i)?'· aceptarían':'· rechazarían'}</small></button>`;
   h+=`<button data-a="dtrib" data-id="${i}" ${wait?'disabled':''}>Exigir tributo <small>${tribOk(i)?'· pagarían':'· se negarían'}</small></button>`;
   h+=`<button data-a="dwar" data-id="${i}" class="${confirmWar===i?'danger':''}">${confirmWar===i?'¿Seguro? Confirmar guerra':'Declarar la guerra'}</button>`;
  }else{
   h+=`<button data-a="dpeace" data-id="${i}" class="pri" ${wait?'disabled':''}>Proponer la paz <small>${peaceOk(i)?'· aceptarían':'· rechazarían'}</small></button><button data-a="dgift" data-id="${i}" ${G.f[0].cr>=100?'':'disabled'}>Regalar 100 cr</button>`}
  h+=`</div>${wait?'<p class="note">Esperan unos turnos antes de volver a negociar.</p>':''}</div>`}
 return h}
const logHTML=()=>`<h2>Registro</h2><p class="sub" style="margin-bottom:10px">Toca un suceso para ir al lugar.</p><div class="log">${G.log.map(l=>`<button class="${l.c}" ${l.p!=null?`data-p="${l.p}"`:''}><small>T${l.t}</small>${l.m}</button>`).join('')}</div>`;

/* ---------- alerts, toasts, context menu ---------- */
function getAlerts(){const f=G.f[0],a=[];
 const thr=myP().filter(p=>G.ships.some(s=>s.owner!==0&&T[s.type].atk&&visS.has(s.id)&&Math.hypot(s.x-p.x,s.y-p.y)<=130));
 if(thr.length)a.push({k:'thr',t:`Naves enemigas cerca de ${thr[0].name}${thr.length>1?' y '+(thr.length-1)+' más':''}`,c:'b',list:thr});
 if(!f.res&&Object.keys(TECH).some(k=>f.tech[k]<MAXL))a.push({k:'res',t:'Elige una investigación',c:'r',i:'sci'});
 const col_=myS().filter(s=>s.at!=null&&s.cargo.pop>0&&P(s.at).owner<0);if(col_.length)a.push({k:'col',t:`Puedes colonizar ${P(col_[0].at).name}`,c:'r',i:'pl',list:col_});
 const id=idleList();if(id.length)a.push({k:'idle',t:`${id.length} nave${id.length>1?'s':''} sin órdenes`,i:'ship',list:id});
 const rg=G.f.filter(x=>x.id&&x.alive&&x.gate);if(rg.length)a.unshift({k:'gate',t:`Puerta Estelar rival: se abre en ${Math.min(...rg.map(x=>x.gate.left))} t`,c:'b',i:'gate',list:rg.map(x=>P(x.gate.p))});
 if(f.gate)a.push({k:'mygate',t:`Tu Puerta Estelar: ${f.gate.left} t`,c:'r',i:'gate',list:[P(f.gate.p)]});
 const y=myP().filter(p=>p.yard&&!p.built&&f.cr>=T.exp.cr&&p.ore>=T.exp.ore);if(y.length)a.push({k:'yard',t:`${y.length} astillero${y.length>1?'s':''} libre${y.length>1?'s':''}`,i:'flag',list:y});
 return a}
function renderAlerts(){$('#al').innerHTML=G.over?'':getAlerts().map(x=>`<button class="al ${x.c||''}${autoHot===x.k?' hot':''}" data-al="${x.k}">${ico(x.i||'warn')}${x.t}</button>`).join('')}
function alertAct(k){if(autoHot===k)autoHot=null;const a=getAlerts().find(x=>x.k===k);if(!a)return;
 if(k==='res'){view='sci';render();return}
 const i=alIdx[k]=((alIdx[k]??-1)+1)%a.list.length,o=a.list[i];
 sel=k==='idle'||k==='col'?{k:'s',id:o.id}:{k:'p',id:o.id};view='sel';center(o);render()}
let toastT=[];
function toasts(list){const box=$('#toasts');toastT.forEach(clearTimeout);toastT=[];box.innerHTML='';
 const rank=l=>l.c==='r'?0:l.c==='g'?1:2;
 list.filter(l=>l.c||l.p!=null).sort((a,b)=>rank(a)-rank(b)).slice(0,4).forEach((l,i)=>{const b=document.createElement('button');b.className='toast '+l.c;b.textContent=l.m;if(l.p!=null)b.dataset.p=l.p;box.appendChild(b);toastT.push(setTimeout(()=>b.remove(),6500+i*600))})}
function openCtx(x,y,pid){const ss=movers(),p=P(pid),tr=trip(ss,p),c=$('#ctx');
 c.innerHTML=`<button data-a="ctxmove" data-id="${pid}">Mover ${ss.length>1?'flota':'nave'} aquí <small class="${tr.ok?'':'bad'}">${tr.n} turno${tr.n>1?'s':''}${tr.ok?'':' · falta combustible'}</small></button><button data-sp="${pid}">Ver ${p.name}</button>`;
 c.hidden=false;const w=c.offsetWidth,h=c.offsetHeight;c.style.left=Math.max(6,Math.min(cw-w-6,x+10))+'px';c.style.top=Math.max(6,Math.min(ch-h-6,y+10))+'px'}
function closeCtx(){const c=$('#ctx');if(c)c.hidden=true}

/* ---------- actions ---------- */
function act(d){const mv=movers(),p=sel&&sel.k==='p'?P(sel.id):null,s=mv.length===1?mv[0]:null;
 switch(d.a){
  case 'close':view=null;break;
  case 'zin':zoomAt(cw/2,ch/2,1.3);return;
  case 'zout':zoomAt(cw/2,ch/2,1/1.3);return;
  case 'home':center(home());draw();drawMini();return;
  case 'b':if(p&&p.owner===0)buildStr(p,d.k,+d.n);break;
  case 'ship':if(p&&p.owner===0){const sh=buildShip(p,d.id);if(sh)log(`${sh.name} sale del astillero de ${p.name}.`,'g',p.id)}break;
  case 'yard':if(p&&p.owner===0&&buildYard(p))log('Nuevo astillero en '+p.name+'.','g',p.id);break;
  case 'res':G.f[0].res=d.k;break;
  case 'stats':openStats();return;
  case 'gate':if(p&&p.owner===0&&startGate(0,p))fillMissions();break;
  case 'ctxmove':closeCtx();if(mv.length)orderMove(mv,+d.id);break;
  case 'cancel':for(const x of mv){x.dest=null;x.cap=null}break;
  case 'hold':{const on=!mv.every(x=>x.hold);for(const x of mv){x.hold=on;if(on){x.dest=null;x.cap=null}}break}
  case 'selall':{const ids=G.ships.filter(x=>x.at===+d.id&&x.owner===0).map(x=>x.id);if(ids.length)sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids};view='sel';break}
  case 'war':{const ids=mv.filter(x=>T[x.type].atk>0).map(x=>x.id);if(ids.length)sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids};break}
  case 'lp':if(s&&s.at!=null)take(s,P(s.at),'pop',+d.n);break;
  case 'lo':if(s&&s.at!=null)take(s,P(s.at),'ore',+d.n);break;
  case 'un':if(s&&s.at!=null)unload(s,P(s.at));break;
  case 'dgift':{const i=+d.id;if(G.f[0].cr>=100){G.f[0].cr-=100;G.f[i].cr+=100;G.dip[i].op+=12;log(`Regalas 100 créditos a ${emp(i)}.`)}break}
  case 'dtrade':{const i=+d.id;if(tradeOk(i)){G.dip[i].trade=true;G.dip[i].op+=5;G.stats.trades=(G.stats.trades||0)+1;log(`Acuerdo comercial con ${emp(i)}: +15 cr por turno.`,'g')}else{G.dip[i].ask=G.turn+3;log(`${emp(i)} rechaza el acuerdo comercial.`,'r')}break}
  case 'dcancel':{const i=+d.id;G.dip[i].trade=false;G.dip[i].op-=10;log(`Cancelas el comercio con ${emp(i)}.`);break}
  case 'dtrib':{const i=+d.id,dd=G.dip[i];dd.ask=G.turn+5;if(tribOk(i)){const n=100+G.turn*2,pay=Math.min(n,Math.floor(G.f[i].cr));G.f[i].cr-=pay;G.f[0].cr+=pay;dd.op-=20;log(`${emp(i)} paga un tributo de ${pay} créditos.`,'g')}else{dd.op-=15;log(`${emp(i)} se niega a pagar tributo.`,'r')}break}
  case 'dwar':{const i=+d.id;if(confirmWar!==i){confirmWar=i;render();return}confirmWar=0;const dd=G.dip[i];dd.state='war';dd.trade=false;dd.since=G.turn;dd.op-=30;for(let j=1;j<G.f.length;j++)if(j!==i&&G.dip[j].met)G.dip[j].op-=5;log(`Declaras la guerra a ${emp(i)}.`,'r');moment(`Declaras la guerra a ${empA(i)}.`,'r');fillMissions();break}
  case 'dpeace':{const i=+d.id;if(peaceOk(i))makePeace(i);else{G.dip[i].ask=G.turn+3;log(`${emp(i)} rechaza la paz.`,'r')}break}
  default:return}
 if(!String(d.a).startsWith('dwar'))confirmWar=0;checkMissions();
 save();render()}

/* ---------- map ---------- */
const wrap=$('#wrap'),cv=$('#map'),ctx=cv.getContext('2d');let cw=0,ch=0,dpr=1,stacks=[],hov=null;
const SP={};for(const k in SHIP)SP[k]=new Path2D(SHIP[k]);
let stars=[],neb=[];
function genBg(){const kx=W/1400,ky=H/1000;stars=Array.from({length:Math.round(650*kx*ky)},()=>({x:rnd(-500,W+500),y:rnd(-500,H+500),r:Math.random()*1.3+.3,a:Math.random()*.55+.2}));
 neb=[[300,720,400,'90,60,170'],[1000,300,430,'30,110,160'],[760,520,300,'160,50,100'],[1260,860,330,'40,80,180'],[140,140,270,'50,130,140']].map(([x,y,r,c])=>[x*kx,y*ky,r*Math.max(kx,ky),c])}
const w2s=(x,y)=>[(x-cam.x)*cam.z+cw/2,(y-cam.y)*cam.z+ch/2];
const pr=p=>Math.max(3,p.size*Math.sqrt(cam.z));
const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
const habCol=h=>h>=.6?'#7be08f':h>=.3?'#f4c14e':'#ff7b6b';
const ICP={};for(const k of ['ore','fuel'])ICP[k]=new Path2D(ICON[k].match(/d="([^"]+)"/)[1]);
const fk=v=>v>=1000?(v/1000).toFixed(1).replace('.',',')+'k':String(Math.round(v));
// fila de recursos bajo el nombre del planeta: icono con su color y cantidad
function resRow(cx,y,items){ctx.font='600 11px "IBM Plex Sans",sans-serif';const ts=items.map(([k,v])=>fk(v)),ws=ts.map(t=>ctx.measureText(t).width),gap=9,iw=13;
 let x=cx-(ws.reduce((a,w)=>a+w+iw+3,0)+gap*(items.length-1))/2;ctx.textAlign='left';
 items.forEach(([k],i)=>{ctx.save();ctx.translate(x,y-10);ctx.scale(.8,.8);ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(4,6,14,.9)';ctx.stroke(ICP[k]);ctx.fillStyle=rgba(RESC[k],.35);ctx.fill(ICP[k]);ctx.lineWidth=1.8;ctx.strokeStyle=RESC[k];ctx.stroke(ICP[k]);ctx.restore();
  label(ts[i],x+iw+3,y,RESC[k]);x+=iw+3+ws[i]+gap});ctx.textAlign='center'}
function label(t,x,y,c){ctx.lineWidth=3;ctx.strokeStyle='rgba(4,6,14,.85)';ctx.strokeText(t,x,y);ctx.fillStyle=c;ctx.fillText(t,x,y)}
function draw(){if(!G||!cw)return;const me=col(0),ids=new Set(selIds());
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#04060e';ctx.fillRect(0,0,cw,ch);
 for(const [x,y,r,c] of neb){const [sx,sy]=w2s(x,y),R=r*cam.z,g=ctx.createRadialGradient(sx,sy,0,sx,sy,R);g.addColorStop(0,`rgba(${c},.24)`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.fillRect(sx-R,sy-R,2*R,2*R)}
 for(const s of stars){const x=(s.x-cam.x)*cam.z*.5+cw/2,y=(s.y-cam.y)*cam.z*.5+ch/2;if(x<0||y<0||x>cw||y>ch)continue;ctx.fillStyle=`rgba(220,230,255,${s.a})`;ctx.fillRect(x,y,s.r,s.r)}
 ctx.strokeStyle='rgba(120,150,210,.07)';ctx.lineWidth=1;ctx.beginPath();
 for(let gx=0;gx<=W;gx+=100){const [a,b]=w2s(gx,0),[,d]=w2s(gx,H);ctx.moveTo(a,b);ctx.lineTo(a,d)}
 for(let gy=0;gy<=H;gy+=100){const [a,b]=w2s(0,gy),[c]=w2s(W,gy);ctx.moveTo(a,b);ctx.lineTo(c,b)}ctx.stroke();
 ctx.fillStyle=rgba(me,.05);for(const [x,y,r] of sensors(0)){const [sx,sy]=w2s(x,y);ctx.beginPath();ctx.arc(sx,sy,r*cam.z,0,7);ctx.fill()}
 ctx.font='600 12px "IBM Plex Sans",sans-serif';ctx.textAlign='center';
 // routes with per-turn ticks
 for(const s of G.ships){if(s.owner!==0||s.dest==null)continue;const d=P(s.dest),on=ids.has(s.id),[a,b]=w2s(...gw(s)),[c,e]=w2s(d.x,d.y),dd=Math.hypot(d.x-s.x,d.y-s.y),sp=Math.min(st(s.type,0).spd,s.cap||1e9);
  ctx.setLineDash([5,5]);ctx.lineWidth=on?2:1.3;ctx.strokeStyle=rgba(me,on?.95:.38);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,e);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle=rgba(me,on?1:.5);for(let k=1;k*sp<dd;k++){const f=k*sp/dd;ctx.beginPath();ctx.arc(a+(c-a)*f,b+(e-b)*f,on?3:2,0,7);ctx.fill()}
  if(on)label(etaS(s)+' t',c,e-pr(d)-10,'#fff')}
 // move preview
 const mv=movers();
 if(mv.length&&hov&&hov.k==='p'&&!mv.every(s=>s.at===hov.id)){const p=P(hov.id),tr=trip(mv,p),[c,e]=w2s(p.x,p.y);ctx.strokeStyle=tr.ok?'rgba(255,255,255,.9)':'rgba(255,123,107,.95)';ctx.lineWidth=1.6;ctx.setLineDash([2,4]);
  for(const s of mv){const [a,b]=w2s(s.x,s.y);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,e);ctx.stroke()}ctx.setLineDash([]);label(tr.n+' t'+(tr.ok?'':' · sin combustible'),c,e-pr(p)-12,tr.ok?'#fff':'#ff7b6b')}
 // planets
 for(const p of G.planets){const [x,y]=w2s(p.x,p.y),r=pr(p);if(x<-60||y<-60||x>cw+60||y>ch+60)continue;
  const k=G.known[p.id],o=p.owner===0?0:k?k.o:-2,hue=215-p.temp*1.9,hb=hab(p,0);
  const g=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,`hsl(${hue} 70% 76%)`);g.addColorStop(1,`hsl(${hue} 45% 24%)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  let lc=o>=0?col(o):hb>=.6?'#9fe6b0':'rgba(185,195,220,.8)',lt=p.name;
  if(lens==='pol'){if(o>=0){ctx.strokeStyle=col(o);ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke();if(p.yard&&(o===0||(k&&k.yard))){ctx.fillStyle=col(o);ctx.fillRect(x-r-9,y-r-9,5,5)}}}
  else if(lens==='hab'){ctx.strokeStyle=habCol(hb);ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke();lc=habCol(hb);lt+=' · '+Math.round(hb*100)+'%'}
  else{for(const [k,v,a0] of [['ore',p.dOre,Math.PI/2],['fuel',p.dFuel,-Math.PI/2]]){const w=1+Math.min(6,v/350);ctx.strokeStyle=RESC[k];ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,r+3+w/2,a0+.12,a0+Math.PI-.12);ctx.stroke()}lc='rgba(220,228,245,.85)'}
  const gt=G.f.find(f=>f.gate&&f.gate.p===p.id);if(gt&&(gt.id===0||G.known[p.id])){ctx.strokeStyle='#f4c14e';ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.beginPath();ctx.arc(x,y,r+15,0,7);ctx.stroke();ctx.setLineDash([]);ctx.font='700 11px "IBM Plex Sans",sans-serif';label('Puerta Estelar · '+gt.gate.left+' t',x,y-r-20,'#f4c14e')}
  const isSel=sel&&sel.k==='p'&&sel.id===p.id,isHov=hov&&hov.k==='p'&&hov.id===p.id;
  if(isSel||isHov){ctx.strokeStyle=isSel?'#fff':'rgba(255,255,255,.5)';ctx.lineWidth=1.5;ctx.setLineDash([3,3]);ctx.beginPath();ctx.arc(x,y,r+10,0,7);ctx.stroke();ctx.setLineDash([])}
  if(cam.z>.5||o===0||isSel||isHov||lens!=='pol'){ctx.font=(isSel?'600 ':'')+'12px "IBM Plex Sans",sans-serif';label(lt,x,y+r+18,lc);if(lens==='res')resRow(x,y+r+33,[['ore',p.dOre],['fuel',p.dFuel]])}}
 // fleets as stacks
 stacks=[];lastPos.clear();const gk=glideK(),gm=new Map();
 for(const s of G.ships){if(!visS.has(s.id))continue;const key=(s.at!=null?'p'+s.at:Math.round(s.x)+','+Math.round(s.y))+'|'+s.owner;if(!gm.has(key))gm.set(key,[]);gm.get(key).push(s)}
 const oi={},sc=Math.min(1.15,Math.max(.62,.45+cam.z*.45));ctx.font='700 10px "IBM Plex Sans",sans-serif';
 for(const arr of gm.values()){const s0=arr[0],best=arr.slice().sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];let x,y,a=0;
  if(s0.at!=null){const p=P(s0.at),i=oi[p.id]=(oi[p.id]??-1)+1,[px,py]=w2s(p.x,p.y),rr=pr(p)+11*sc+5,an=-Math.PI/4+i*1.15;x=px+Math.cos(an)*rr;y=py+Math.sin(an)*rr}
  else[x,y]=w2s(s0.x,s0.y);
  const wx=(x-cw/2)/cam.z+cam.x,wy=(y-ch/2)/cam.z+cam.y;for(const s of arr)lastPos.set(s.id,[wx,wy]);
  const fr=gk<1&&glide.from.get(s0.id);if(fr){const [fx,fy]=w2s(fr[0],fr[1]);x=fx+(x-fx)*gk;y=fy+(y-fy)*gk}
  const dsh=arr.find(s=>s.dest!=null);if(dsh){const d=P(dsh.dest);a=Math.atan2(d.y-dsh.y,d.x-dsh.x)}
  const on=arr.some(s=>ids.has(s.id));
  ctx.save();ctx.translate(x,y);
  if(on){ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,14*sc,0,7);ctx.stroke()}
  ctx.rotate(a);ctx.scale(sc,sc);ctx.fillStyle=col(s0.owner);ctx.fill(SP[best.type]);ctx.lineWidth=1.3/sc;ctx.strokeStyle='rgba(4,6,14,.95)';ctx.stroke(SP[best.type]);ctx.restore();
  if(arr.length>1){const bx=x+11*sc,by=y-10*sc;ctx.fillStyle='#04060e';ctx.beginPath();ctx.arc(bx,by,7.5,0,7);ctx.fill();ctx.strokeStyle=col(s0.owner);ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(arr.length,bx,by+.5);ctx.textBaseline='alphabetic'}
  stacks.push({x,y,ids:arr.map(s=>s.id),owner:s0.owner})}
}
function hit(sx,sy){let b=null,bd=15;for(const t of stacks){const d=Math.hypot(t.x-sx,t.y-sy);if(d<bd){bd=d;b={k:'st',t}}}if(b)return b;bd=20;
 for(const p of G.planets){const [x,y]=w2s(p.x,p.y),d=Math.hypot(x-sx,y-sy)-pr(p);if(d<bd){bd=d;b={k:'p',id:p.id}}}return b}
function selectHit(h){view='sel';if(h.k==='p'){sel={k:'p',id:h.id};return}
 const ids=h.t.ids,cur=selIds(),same=cur.length===ids.length&&ids.every(i=>cur.includes(i));
 if(ids.length>1&&same&&sel.k==='g')sel={k:'s',id:ids[0]};
 else if(ids.length>1&&sel&&sel.k==='s'&&ids.includes(sel.id)){const n=ids.indexOf(sel.id)+1;sel=n<ids.length?{k:'s',id:ids[n]}:{k:'g',ids}}
 else sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids}}
function tap(x,y,btn){closeCtx();const h=hit(x,y),mv=movers();
 if(h&&h.k==='p'&&mv.length&&!mv.every(s=>s.at===h.id)){if(btn===2){orderMove(mv,h.id);render()}else openCtx(x,y,h.id);return}
 if(btn===2)return;
 if(!h){sel=null;if(view==='sel')view=null;render();return}
 selectHit(h);if(mobile())outl=false;render()}
function tipFor(h){if(!h)return '';
 if(h.k==='st'){const ss=h.t.ids.map(id=>G.ships.find(s=>s.id===id)).filter(Boolean),o=h.t.owner;return `<b>${ss.length>1?'Flota de '+ss.length+' naves':o===0?ss[0].name:T[ss[0].type].n}</b><br>${dot(o)}${o===0?'Tuya':emp(o)}<br><span style="color:var(--dim)">${[...new Set(ss.map(s=>T[s.type].n))].join(', ')}</span>`}
 const p=P(h.id),k=G.known[p.id],o=p.owner===0?0:k?k.o:null,hb=Math.round(hab(p,0)*100);
 let t=`<b>${p.name}</b><br>${dot(o==null?-1:o)}${o==null?'Sin explorar':o<0?'Libre':emp(o)}<br>${p.temp}° · habitable para ti <span class="${hb>=60?'good':hb<25?'bad':'warn'}">${hb} %</span>${k&&k.o>=0?'<br>'+k.pop+'k habitantes · defensas '+k.def:''}`;
 const mv=movers();if(mv.length&&!mv.every(s=>s.at===p.id)){const tr=trip(mv,p);t+=`<br><span class="${tr.ok?'good':'bad'}">Clic derecho: mover · ${tr.n} turno${tr.n>1?'s':''}${tr.ok?'':' · sin combustible'}</span>`}
 return t}
function showTip(x,y){const t=$('#tip');const html=tipFor(hov);if(!html||!$('#ctx').hidden){t.hidden=true;return}t.innerHTML=html;t.hidden=false;const w=t.offsetWidth,h=t.offsetHeight;t.style.left=Math.min(cw-w-8,x+16)+'px';t.style.top=Math.min(ch-h-8,y+16)+'px'}
function zoomAt(sx,sy,f){const wx=(sx-cw/2)/cam.z+cam.x,wy=(sy-ch/2)/cam.z+cam.y;cam.z=Math.min(3,Math.max(.3,cam.z*f));cam.x=wx-(sx-cw/2)/cam.z;cam.y=wy-(sy-ch/2)/cam.z;closeCtx();draw();drawMini()}
const ptr=new Map();let drag=null,pinch=null;
const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const pd=()=>{const [a,b]=[...ptr.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y)||1,x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
cv.addEventListener('pointerdown',e=>{if(!G)return;cv.setPointerCapture(e.pointerId);const q=pos(e);ptr.set(e.pointerId,q);$('#tip').hidden=true;
 if(ptr.size===1)drag={x:q.x,y:q.y,cx:cam.x,cy:cam.y,moved:false,btn:e.button};else{drag=null;pinch=pd()}});
cv.addEventListener('pointermove',e=>{if(!G)return;const q=pos(e);
 if(!ptr.has(e.pointerId)){if(e.pointerType==='mouse'){const h=hit(q.x,q.y),ch_=JSON.stringify(h&&(h.k==='p'?h.id:h.t.ids))!==JSON.stringify(hov&&(hov.k==='p'?hov.id:hov.t.ids));hov=h;if(ch_)draw();showTip(q.x,q.y)}return}
 ptr.set(e.pointerId,q);
 if(ptr.size===2&&pinch){const n=pd();zoomAt(n.x,n.y,n.d/pinch.d);pinch=n;return}
 if(drag&&drag.btn===0){const dx=q.x-drag.x,dy=q.y-drag.y;if(Math.hypot(dx,dy)>6&&!drag.moved){drag.moved=true;closeCtx();cv.style.cursor='grabbing'}if(drag.moved){cam.x=drag.cx-dx/cam.z;cam.y=drag.cy-dy/cam.z;draw();drawMini()}}});
const up=e=>{if(!ptr.has(e.pointerId))return;const q=pos(e);if(e.type==='pointerup'&&drag&&!drag.moved&&ptr.size===1)tap(q.x,q.y,e.button);ptr.delete(e.pointerId);if(ptr.size<2)pinch=null;drag=null;cv.style.cursor=''};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('pointerleave',()=>{if(hov){hov=null;draw()}$('#tip').hidden=true});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();const q=pos(e);zoomAt(q.x,q.y,Math.exp(-e.deltaY*.0015))},{passive:false});
const ro=new ResizeObserver(()=>{const r=wrap.getBoundingClientRect();cw=r.width;ch=r.height;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);draw();drawMini()});ro.observe(wrap);

/* ---------- minimap ---------- */
const mini=$('#mini'),mctx=mini.getContext('2d');
function drawMini(){if(!G||mini.offsetParent===null)return;const w=mini.clientWidth,h=mini.clientHeight;if(!w)return;
 if(mini.width!==Math.round(w*dpr)){mini.width=Math.round(w*dpr);mini.height=Math.round(h*dpr)}
 mctx.setTransform(dpr,0,0,dpr,0,0);const k=w/W;mctx.fillStyle='#050811';mctx.fillRect(0,0,w,h);
 mctx.fillStyle=rgba(col(0),.08);for(const [x,y,r] of sensors(0)){mctx.beginPath();mctx.arc(x*k,y*k,r*k,0,7);mctx.fill()}
 for(const p of G.planets){const kn=G.known[p.id],o=p.owner===0?0:kn?kn.o:-2;mctx.fillStyle=o>=0?col(o):kn?'#8d97b0':'#3a4460';mctx.beginPath();mctx.arc(p.x*k,p.y*k,o>=0?2.8:1.7,0,7);mctx.fill()}
 const vw=cw/cam.z*k,vh=ch/cam.z*k;mctx.strokeStyle='rgba(255,255,255,.75)';mctx.lineWidth=1;mctx.strokeRect(cam.x*k-vw/2,cam.y*k-vh/2,vw,vh)}
let mdrag=false;const mjump=e=>{const r=mini.getBoundingClientRect();cam.x=(e.clientX-r.left)/r.width*W;cam.y=(e.clientY-r.top)/r.height*H;closeCtx();draw();drawMini()};
mini.addEventListener('pointerdown',e=>{if(!G)return;mdrag=true;mini.setPointerCapture(e.pointerId);mjump(e)});
mini.addEventListener('pointermove',e=>{if(mdrag)mjump(e)});
mini.addEventListener('pointerup',()=>mdrag=false);mini.addEventListener('pointercancel',()=>mdrag=false);

/* ---------- estadísticas y gráficas ---------- */
const STM=[['sc','Puntuación'],['pl','Planetas'],['pop','Población (k)'],['fl','Poder militar'],['sci','Niveles de ciencia']];
const DASH=['','7 4','2 4','10 4 2 4','4 3','1 3'];
let stK='sc',stFin=false;
const stIds=()=>G.f.filter(f=>stFin||f.id===0||G.dip[f.id].met).map(f=>f.id);
const stName=o=>o===0?'Tú':RC(o).n;
const lastV=(o,k)=>{const a=G.hist.d[o][k];for(let i=a.length-1;i>=0;i--)if(a[i]!=null)return a[i];return 0};
const deadT=o=>{const a=G.hist.d[o].sc;if(a[a.length-1]!=null)return null;for(let i=a.length-1;i>=0;i--)if(a[i]!=null)return G.hist.t[i+1]||G.turn;return G.hist.t[0]};
const swatch=o=>`<svg width="26" height="10" aria-hidden="true" style="flex:none"><line x1="1" y1="5" x2="25" y2="5" stroke="${col(o)}" stroke-width="${o===0?3:2}" stroke-dasharray="${DASH[o]}" stroke-linecap="round"/></svg>`;
function statsHTML(){const ids=stIds().sort((a,b)=>lastV(b,'sc')-lastV(a,'sc')),S=G.stats;
 const sum=[['Turnos',G.turn-1],['Naves enemigas destruidas',S.kills||0],['Planetas conquistados',S.conq||0],['Sucesos resueltos',S.ev||0],['Objetivos cumplidos',S.mis||0],['Paces firmadas',S.peace||0]];
 return `<div class="kv sumk">${sum.map(([n,v])=>`<div><small>${n}</small><b>${fmt(v)}</b></div>`).join('')}</div>
 <h3>Clasificación${stFin?' final':''}</h3><div class="stt"><table><thead><tr><th>Imperio</th>${STM.map(([,n])=>`<th>${n}</th>`).join('')}</tr></thead><tbody>${ids.map(o=>{const dt=deadT(o);return `<tr${o===0?' class="me"':''}><td><span class="stn">${swatch(o)}<span>${o===0?'<b>'+emp(0)+'</b>':emp(o)}${dt?`<small>eliminado en el turno ${dt}</small>`:''}</span></span></td>${STM.map(([k])=>`<td>${fmt(lastV(o,k))}</td>`).join('')}</tr>`}).join('')}</tbody></table></div>
 ${stFin?'':'<p class="note">Solo aparecen los imperios con los que has contactado.</p>'}
 <h3>Evolución turno a turno</h3><div class="seg sttab" role="tablist">${STM.map(([k,n])=>`<button role="tab" data-st="${k}" aria-pressed="${stK===k}">${n}</button>`).join('')}</div>
 <div class="stlg">${ids.map(o=>`<span>${swatch(o)}${stName(o)}</span>`).join('')}</div>
 <div class="stch" aria-label="Gráfica de la partida"></div>
 <h3>Momentos clave</h3><ol class="moms">${(G.moments||[]).slice().reverse().map(m=>`<li class="${m.c}"><small>T${m.t}</small>${m.m}</li>`).join('')||'<li>Aún no ha pasado nada destacable.</li>'}</ol>`}
function niceMax(v){const raw=v/4,p=10**Math.floor(Math.log10(raw)),st=[1,2,2.5,5,10].map(x=>x*p).find(x=>x>=raw);return{step:st,max:Math.ceil(v/st)*st}}
function drawStat(){const box=document.querySelector('.ov:not([hidden]) .stch');if(!box||!G.hist)return;
 const w=Math.max(280,box.clientWidth),hh=w<520?230:290,m={l:46,r:w<520?64:84,t:14,b:28},iw=w-m.l-m.r,ih=hh-m.t-m.b,Hs=G.hist,n=Hs.t.length,ids=stIds().sort((a,b)=>(a===0)-(b===0));
 let mx=1;for(const o of ids)for(const v of Hs.d[o][stK])if(v!=null&&v>mx)mx=v;const nm=niceMax(mx);
 const X=i=>m.l+(n<2?iw/2:i/(n-1)*iw),Y=v=>m.t+ih-v/nm.max*ih;
 let g='';for(let v=0;v<=nm.max+1e-9;v+=nm.step){const y=Y(v);g+=`<line x1="${m.l}" x2="${m.l+iw}" y1="${y}" y2="${y}" class="${v?'gl':'bl'}"/><text x="${m.l-8}" y="${y+4}" text-anchor="end">${fmt(v)}</text>`}
 const xs=Math.max(1,Math.ceil((n-1)/(w<520?4:7)));for(let i=0;i<n;i+=xs)g+=`<text x="${X(i)}" y="${hh-8}" text-anchor="middle">T${Hs.t[i]}</text>`;
 let ln='';const ends=[];
 for(const o of ids){const a=Hs.d[o][stK];let d='',pen=false,li=-1;a.forEach((v,i)=>{if(v==null){pen=false;return}d+=(pen?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1);pen=true;li=i});
  if(!d)continue;ln+=`<path d="${d}" fill="none" stroke="${col(o)}" stroke-width="${o===0?2.75:2}" stroke-dasharray="${DASH[o]}" stroke-linejoin="round" stroke-linecap="round"/>`;
  ends.push({o,x:X(li),y:Y(a[li]),dead:li<n-1})}
 ends.sort((a,b)=>a.y-b.y);for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<14)ends[i].y=ends[i-1].y+14;
 const ov=ends.length?ends[ends.length-1].y-(m.t+ih):0;if(ov>0)for(const e of ends)e.y-=ov;
 const lb=ends.map(e=>`<circle cx="${e.x}" cy="${Y(lastV(e.o,stK))}" r="${e.dead?3:3.5}" fill="${e.dead?'#0c1222':col(e.o)}" stroke="${e.dead?col(e.o):'#0c1222'}" stroke-width="2"/>${e.dead?'':`<text x="${m.l+iw+8}" y="${e.y+4}" class="el">${stName(e.o)}</text>`}`).join('');
 box.innerHTML=`<svg width="${w}" height="${hh}" role="img" aria-label="${STM.find(x=>x[0]===stK)[1]} de cada imperio por turno">${g}${ln}${lb}<g class="xh" visibility="hidden"><line y1="${m.t}" y2="${m.t+ih}"/></g><rect x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/></svg><div class="sttip glass" hidden></div>`;
 const svg=box.querySelector('svg'),xh=svg.querySelector('.xh'),tip=box.querySelector('.sttip');
 const hide=()=>{xh.setAttribute('visibility','hidden');tip.hidden=true};
 svg.addEventListener('pointermove',e=>{const r=svg.getBoundingClientRect(),px=e.clientX-r.left;if(px<m.l-6||px>m.l+iw+6||n<1)return hide();
  const i=Math.max(0,Math.min(n-1,Math.round((px-m.l)/iw*(n-1)))),x=X(i),vals=ids.map(o=>({o,v:Hs.d[o][stK][i]})).filter(q=>q.v!=null).sort((a,b)=>b.v-a.v);
  xh.setAttribute('visibility','visible');xh.innerHTML=`<line x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t+ih}"/>`+vals.map(q=>`<circle cx="${x}" cy="${Y(q.v)}" r="4" fill="${col(q.o)}" stroke="#0c1222" stroke-width="2"/>`).join('');
  tip.innerHTML=`<b>Turno ${Hs.t[i]}</b>`+vals.map(q=>`<div>${swatch(q.o)}<span>${stName(q.o)}</span><b>${fmt(q.v)}</b></div>`).join('');tip.hidden=false;
  const tw=tip.offsetWidth;tip.style.left=(x+14+tw>w?x-14-tw:x+14)+'px';tip.style.top=m.t+'px'});
 svg.addEventListener('pointerleave',hide)}
function openStats(){stFin=!!G.over;$('#statb').innerHTML=statsHTML();$('#statc').hidden=false;drawStat()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;stK=b.dataset.st;b.parentNode.querySelectorAll('[data-st]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawStat()});
addEventListener('resize',()=>{if(G)drawStat()});

/* ---------- inicio y nueva partida ---------- */
let opt=(()=>{try{return Object.assign({},DEFOPT,JSON.parse(localStorage.getItem(OPTKEY))||{})}catch(e){return Object.assign({},DEFOPT)}})();opt.seed='';
const OPTS=[['size','Tamaño de la galaxia',Object.entries(SIZES).map(([k,v])=>[k,v.n,v.pl+' planetas'])],
 ['shape','Forma',Object.entries(SHAPES).map(([k,v])=>[k,v])],
 ['rivals','Imperios rivales',[1,2,3,4,5].map(n=>[n,String(n)])],
 ['diff','Dificultad',Object.entries(DIFF).map(([k,v])=>[k,v.n])]];
opt.vic=Object.assign({},DEFVIC,opt.vic,{conq:true});opt.limit=+opt.limit||200;
function renderRaces(){$('#races').innerHTML=RACES.map((r,i)=>`<button class="rc" data-r="${i}" aria-pressed="${i===pickRace}" style="border-color:${i===pickRace?r.col:'var(--line)'}">${emblem(i)}<b style="color:${r.col}">${r.n}</b><small>${r.emp} · clima ideal ${r.temp}° (±${r.tol}°)</small><small>${r.d}<br><span style="color:var(--ink)">${traits(r)}</span></small></button>`).join('')}
function renderSetup(){renderRaces();
 $('#opts').innerHTML=OPTS.map(([k,n,vs])=>`<div class="og"><h3>${n}</h3><div class="seg" role="group" aria-label="${n}">${vs.map(([v,l,sub])=>`<button data-o="${k}" data-v="${v}" aria-pressed="${String(opt[k])===String(v)}">${l}${sub?`<small>${sub}</small>`:''}</button>`).join('')}</div>${k==='diff'?`<p class="note">${DIFF[opt.diff].d}</p>`:''}</div>`).join('');
 $('#vics').innerHTML=Object.entries(VIC).map(([k,v])=>`<button class="vt" data-vic="${k}" aria-pressed="${!!opt.vic[k]}" ${k==='conq'?'disabled':''}><b>${v.n}</b><small>${k==='eco'?`Acumula ${fmt(({s:8000,m:12000,l:16000})[opt.size])} créditos (según el tamaño de la galaxia).`:v.d}</small></button>`).join('')+
  (opt.vic.score?`<div class="og"><h3>Límite de turnos</h3><div class="seg" role="group" aria-label="Límite de turnos">${[100,200,300].map(n=>`<button data-o="limit" data-v="${n}" aria-pressed="${opt.limit===n}">${n} turnos</button>`).join('')}</div></div>`:'');
 $('#setwarn').hidden=!(G&&!G.over)}
function openSetup(){$('#seedi').value='';renderSetup();document.querySelectorAll('.ov').forEach(o=>o.hidden=true);$('#racec').hidden=false;$('#racec .card').scrollTop=0;$('#bfound').focus({preventScroll:true})}
$('#races').addEventListener('click',e=>{const b=e.target.closest('.rc');if(!b)return;pickRace=+b.dataset.r;renderRaces()});
$('#opts').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;const k=b.dataset.o;opt[k]=k==='rivals'?+b.dataset.v:b.dataset.v;renderSetup()});
$('#vics').addEventListener('click',e=>{const b=e.target.closest('[data-vic]');if(b){opt.vic[b.dataset.vic]=!opt.vic[b.dataset.vic];renderSetup();return}const l=e.target.closest('[data-o=limit]');if(l){opt.limit=+l.dataset.v;renderSetup()}});
$('#seedr').onclick=()=>{$('#seedi').value=newSeed()};
$('#bfound').onclick=()=>{const first=!G;opt.seed=$('#seedi').value.trim().toUpperCase().slice(0,16);try{localStorage.setItem(OPTKEY,JSON.stringify(Object.assign({},opt,{seed:''})))}catch(e){}
 newGame(pickRace,opt);opt.seed='';genBg();document.querySelectorAll('.ov').forEach(o=>o.hidden=true);outl=!mobile();$('#toasts').innerHTML='';render();if(first)openHelp()};
$('#rcancel').onclick=showTitle;
function titleArt(){const b=$('#tart');if(b.dataset.ok)return;b.dataset.ok=1;let st='';
 for(let i=0;i<300;i++)st+=`<circle cx="${Math.random()*1700|0}" cy="${Math.random()*900|0}" r="${(Math.random()*1.3+.2).toFixed(2)}" opacity="${(Math.random()*.6+.25).toFixed(2)}"/>`;
 const fl=[['aco',930,560,3.4],['des',1060,470,2.3],['cru',1010,660,2.1],['fra',1150,560,1.6],['fra',1120,720,1.4],['exp',1240,640,1.2]].map(([t,x,y,k])=>`<g transform="translate(${x} ${y}) rotate(196) scale(${k})"><path d="M-9 0H-26" stroke="#9fe9ff" stroke-width="${(3/k).toFixed(2)}" opacity=".5" stroke-linecap="round"/><path d="${SHIP[t]}" fill="#c9d6ec" stroke="#04060e" stroke-width="${(1.2/k).toFixed(2)}"/></g>`).join('');
 b.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMid slice"><defs>
 <radialGradient id="tn1"><stop offset="0" stop-color="#5a3cb0" stop-opacity=".55"/><stop offset="1" stop-color="#5a3cb0" stop-opacity="0"/></radialGradient>
 <radialGradient id="tn2"><stop offset="0" stop-color="#1e7fa0" stop-opacity=".5"/><stop offset="1" stop-color="#1e7fa0" stop-opacity="0"/></radialGradient>
 <radialGradient id="tn3"><stop offset="0" stop-color="#a0326e" stop-opacity=".35"/><stop offset="1" stop-color="#a0326e" stop-opacity="0"/></radialGradient>
 <radialGradient id="tpl" cx=".32" cy=".3" r=".8"><stop offset="0" stop-color="#9fe3d8"/><stop offset=".45" stop-color="#2f7c8c"/><stop offset="1" stop-color="#0b1a33"/></radialGradient>
 <linearGradient id="tsh" x1="0" y1="0" x2="1" y2="1"><stop offset=".35" stop-color="#03050c" stop-opacity="0"/><stop offset=".85" stop-color="#03050c" stop-opacity=".92"/></linearGradient>
 <radialGradient id="tat" r=".5"><stop offset=".86" stop-color="#7fe6ff" stop-opacity="0"/><stop offset=".93" stop-color="#7fe6ff" stop-opacity=".35"/><stop offset="1" stop-color="#7fe6ff" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="1150" cy="260" rx="620" ry="380" fill="url(#tn1)"/><ellipse cx="620" cy="760" rx="700" ry="330" fill="url(#tn2)"/><ellipse cx="1450" cy="760" rx="420" ry="300" fill="url(#tn3)"/>
 <g class="tstars" fill="#e4ecff">${st}</g>
 <circle cx="1290" cy="300" r="300" fill="url(#tat)"/>
 <ellipse cx="1290" cy="300" rx="420" ry="70" fill="none" stroke="#bcd7e6" stroke-opacity=".22" stroke-width="16" transform="rotate(-14 1290 300)"/>
 <circle cx="1290" cy="300" r="250" fill="url(#tpl)"/><circle cx="1290" cy="300" r="250" fill="url(#tsh)"/>
 <path d="M870 300a420 70 0 0 0 840 0" fill="none" stroke="#bcd7e6" stroke-opacity=".32" stroke-width="16" transform="rotate(-14 1290 300)"/>
 <circle cx="880" cy="150" r="26" fill="#6d7690"/><circle cx="888" cy="158" r="26" fill="#03050c" opacity=".55"/>
 <g class="tfleet">${fl}</g></svg>`}
function showTitle(){setAuto(false);document.querySelectorAll('.ov').forEach(o=>o.hidden=true);titleArt();$('#tcont').hidden=!G;
 if(G)$('#tcontd').textContent=`${emp(0)} · turno ${G.turn}${G.over?' · partida terminada':''}`;$('#titlec').hidden=false;(G?$('#tcont'):$('#tnew')).focus()}
function openHelp(){const V=G?G.opt.vic:opt.vic;$('#helpi').textContent=(G?`${G.f.length>2?(G.f.length-1)+' imperios rivales compiten':'Un imperio rival compite'} contigo por ${G.planets.length} planetas.`:'Varios imperios rivales compiten contigo por los planetas de la galaxia.')+` Formas de ganar: ${Object.keys(VIC).filter(k=>V[k]).map(k=>VIC[k].n.toLowerCase()).join(', ')}. Consulta tu progreso en la puntuación de la barra superior.`;$('#help').hidden=false}
$('#tcont').onclick=()=>{$('#titlec').hidden=true;render();if(G.over)showEnd();else showEvent()};
$('#tnew').onclick=openSetup;$('#thelp').onclick=openHelp;$('#tcred').onclick=()=>{$('#cred').hidden=false};
$('#endb').onclick=()=>{if(G)nextTurn()};

/* ---------- avance automático ---------- */
const AUTOKEY='imperios-vacio-auto',ASPD=[[2000,'1×'],[1000,'2×'],[500,'4×']];
const APAUSE={comb:['Combates en los que participas',1],thr:['Naves enemigas cerca de tus planetas',1],idle:['Naves que se quedan sin órdenes',1],col:['Un planeta listo para colonizar',1],res:['Hay que elegir investigación',1],gate:['Puertas Estelares',1],yard:['Astilleros libres',0]};
const auto={on:false,spd:0,p:{}};
try{const d=JSON.parse(localStorage.getItem(AUTOKEY));if(d){auto.spd=d.spd|0;auto.p=d.p||{}}}catch(e){}
auto.spd=Math.min(ASPD.length-1,Math.max(0,auto.spd));for(const k in APAUSE)if(typeof auto.p[k]!=='boolean')auto.p[k]=!!APAUSE[k][1];
const saveAuto=()=>{try{localStorage.setItem(AUTOKEY,JSON.stringify({spd:auto.spd,p:auto.p}))}catch(e){}};
let autoT=null,autoSnap=null,autoHot=null,autoWhy='';
// avisos activos con los elementos de cada uno, para detectar los nuevos
const alertSnap=()=>{const m={};for(const a of getAlerts())m[a.k]=new Set((a.list||['*']).map(o=>o&&o.id!=null?o.id:o));return m};
function renderAuto(){const b=$('#autob');if(!b)return;const off=!G||!!G.over;
 b.innerHTML=ico(auto.on?'pause':'play')+`<span>${auto.on?'Pausa':'Auto'}</span>`;b.setAttribute('aria-pressed',auto.on);b.setAttribute('aria-label',auto.on?'Pausar el avance automático':'Avance automático');
 b.title=auto.on?'Pausar el avance automático (Espacio)':(autoWhy?`Detenido: ${autoWhy}. `:'')+'Avanzar turnos solo (Espacio)';
 const sp=$('#autos');sp.textContent=ASPD[auto.spd][1];sp.title=`Velocidad: un turno cada ${String(ASPD[auto.spd][0]/1000).replace('.',',')} s`;sp.setAttribute('aria-label',sp.title);
 b.disabled=sp.disabled=off;$('#endw').classList.toggle('run',auto.on)}
function setAuto(on,why,hot){auto.on=!!on&&!!G&&!G.over;clearTimeout(autoT);autoT=null;
 if(auto.on){autoWhy='';autoHot=null;autoSnap=alertSnap();schedule()}else{autoWhy=why||'';if(hot)autoHot=hot}
 if(G)renderAlerts();renderAuto()}
const schedule=()=>{clearTimeout(autoT);autoT=setTimeout(autoTick,ASPD[auto.spd][0])};
function autoTick(){if(!auto.on)return;
 if(!G||G.over||!$('#titlec').hidden||!$('#racec').hidden||!$('#endc').hidden){setAuto(false);return}
 // con otra ventana abierta, el menú contextual o la pestaña oculta, espera sin avanzar
 if([...document.querySelectorAll('.ov')].some(o=>!o.hidden)||!$('#ctx').hidden||document.hidden){schedule();return}
 nextTurn()}
function nextTurn(){if(!G||G.over)return;const from=new Map(lastPos),mark=G.log[0];
 endTurn();startGlide(from);if(!auto.on)return;
 if(G.over){setAuto(false);return}
 if(!$('#evc').hidden){setAuto(false,'un suceso espera tu decisión');return}
 const mi=mark?G.log.indexOf(mark):-1,fresh=mi<0?G.log:G.log.slice(0,mi);
 const fight=auto.p.comb&&fresh.find(l=>/^Batalla en /.test(l.m));
 if(fight){setAuto(false,fight.m.replace(/\.$/,''));return}
 const now=alertSnap(),al=getAlerts();
 for(const k in now){const pk=k==='mygate'?'gate':k;if(!auto.p[pk])continue;const old=autoSnap[k];
  if(!old||[...now[k]].some(x=>!old.has(x))){setAuto(false,al.find(a=>a.k===k).t,k);return}}
 autoSnap=now;schedule()}
$('#autob').onclick=()=>setAuto(!auto.on);
$('#autos').onclick=()=>{auto.spd=(auto.spd+1)%ASPD.length;saveAuto();renderAuto();if(auto.on)schedule()};
function renderAutoOpts(){$('#autol').innerHTML=Object.entries(APAUSE).map(([k,[n]])=>`<button class="vt" data-ap="${k}" aria-pressed="${auto.p[k]}"><b>${n}</b></button>`).join('');
 $('#autov').innerHTML=ASPD.map(([ms,n],i)=>`<button data-as="${i}" aria-pressed="${auto.spd===i}">${n} <small>${String(ms/1000).replace('.',',')} s</small></button>`).join('')}
$('#autoo').onclick=()=>{renderAutoOpts();$('#autoc').hidden=false};
$('#autoc').addEventListener('click',e=>{const b=e.target.closest('[data-ap]');if(b){auto.p[b.dataset.ap]=!auto.p[b.dataset.ap];saveAuto();renderAutoOpts();return}
 const s=e.target.closest('[data-as]');if(s){auto.spd=+s.dataset.as;saveAuto();renderAutoOpts();renderAuto();if(auto.on)schedule()}});
// las naves se deslizan desde donde estaban hasta su nueva posición
const lastPos=new Map();let glide=null;
const glideK=()=>{if(!glide)return 1;const t=Math.min(1,(performance.now()-glide.t0)/glide.dur);return t*t*(3-2*t)};
function gw(s){const k=glideK(),f=k<1&&glide.from.get(s.id);return f?[f[0]+(s.x-f[0])*k,f[1]+(s.y-f[1])*k]:[s.x,s.y]}
function startGlide(from){if(!from.size||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 glide={t0:performance.now(),dur:auto.on?Math.min(600,ASPD[auto.spd][0]*.55):450,from};
 const step=()=>{if(!glide)return;if(performance.now()-glide.t0>=glide.dur)glide=null;draw();if(glide)requestAnimationFrame(step)};requestAnimationFrame(step)}
$('#bhelp').onclick=openHelp;$('#bmenu').onclick=showTitle;$('#bnew2').onclick=openSetup;$('#bmenu2').onclick=showTitle;
$('#mtog').onclick=()=>{outl=!outl;render()};
const ANOMART=`<svg class="evart" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="eg" cx=".35" cy=".35"><stop offset="0" stop-color="#cfe9ff"/><stop offset="1" stop-color="#26304e"/></radialGradient></defs><circle cx="60" cy="60" r="56" fill="none" stroke="var(--ac)" stroke-dasharray="3 6" opacity=".6"/><circle cx="60" cy="60" r="32" fill="url(#eg)"/><ellipse cx="60" cy="60" rx="50" ry="12" fill="none" stroke="var(--ac)" stroke-width="2" transform="rotate(-18 60 60)"/><circle cx="102" cy="44" r="4" fill="var(--ac)"/></svg>`;
const evCtx=e=>({e,o:e.o,p:e.p!=null?P(e.p):null,s:e.s!=null?G.ships.find(x=>x.id===e.s)||null:null});
function showEvent(){const box=$('#evc');let e=G.events[0];
 while(e&&e.k&&(!EV[e.k]||(e.o!=null&&!G.f[e.o].alive))){G.events.shift();e=G.events[0]}
 if(!e){box.hidden=true;return}
 if(!e.k){$('#evart').innerHTML=ANOMART;$('#evt').textContent=e.t;$('#evd').textContent=e.d;$('#evo').innerHTML=`<p class="res"></p><button class="pri" data-ev="old">Continuar</button>`;$('#evo .res').textContent=e.r;box.hidden=false;return}
 const E=EV[e.k],c=evCtx(e);
 $('#evart').innerHTML=E.art==='dip'?`<div class="evp" style="--c:${col(e.o)}">${emblem(G.f[e.o].race,92)}</div>`:c.p?`<div class="evp">${planetSvg(c.p,104)}</div>`:ANOMART;
 $('#evt').textContent=typeof E.t==='function'?E.t(c):E.t;$('#evd').textContent=E.d(c);
 $('#evo').innerHTML=E.o.map((o,i)=>{const ok=!o.ok||o.ok(c),h=typeof o.h==='function'?o.h(c):o.h;return `<button class="opt" data-ev="${i}" ${ok?'':'disabled'}><b>${o.l}</b>${h?`<small>${h}</small>`:''}</button>`}).join('');
 box.hidden=false;$('#evo button:not(:disabled)')?.focus()}
$('#evo').addEventListener('click',ev=>{const b=ev.target.closest('[data-ev]');if(!b||b.disabled)return;const v=b.dataset.ev;
 if(v==='old'){G.events.shift();save();showEvent();render();return}
 if(v==='next'){showEvent();render();return}
 const e=G.events[0];if(!e)return;const c=evCtx(e),res=EV[e.k].o[+v].f(c);G.events.shift();G.stats.ev++;checkMissions();pruneSel();save();
 $('#evo').innerHTML=`<p class="res"></p><button class="pri" data-ev="next">Continuar</button>`;$('#evo .res').textContent=res;$('#evo button').focus();render()});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{b.closest('.ov').hidden=true});
document.addEventListener('click',e=>{if(!G)return;if(!e.target.closest('#ctx')&&e.target!==cv)closeCtx();
 const t=e.target.closest('[data-a],[data-sp],[data-ss],[data-v],[data-al],[data-p],[data-lens]');if(!t||t.disabled||t.tagName==='INPUT'||t.closest('.ov'))return;const d=t.dataset;
 if(d.sp!=null){closeCtx();sel={k:'p',id:+d.sp};view='sel';if(t.closest('#outl,.list'))center(P(+d.sp));if(mobile()&&t.closest('#outl'))outl=false;render()}
 else if(d.ss!=null){sel={k:'s',id:+d.ss};view='sel';const s=selShips()[0];if(s&&t.closest('#outl,.list'))center(s);if(mobile()&&t.closest('#outl'))outl=false;render()}
 else if(d.v){view=view===d.v?null:d.v;render()}
 else if(d.al)alertAct(d.al);
 else if(d.p!=null){const p=P(+d.p);center(p);sel={k:'p',id:p.id};view='sel';t.classList.contains('toast')&&t.remove();render()}
 else if(d.lens){lens=d.lens;render()}
 else act(d)});
const pane=$('#pane');
pane.addEventListener('input',e=>{if(e.target.dataset.a!=='tax'||!sel)return;const p=P(sel.id);p.tax=+e.target.value;$('#taxh').textContent=`Impuestos ${p.tax} %`;$('#taxn').textContent=taxNote(p)});
pane.addEventListener('change',e=>{if(e.target.dataset.a==='tax'){save();render()}});
document.addEventListener('keydown',e=>{if(!G)return;const open=[...document.querySelectorAll('.ov')].filter(o=>!o.hidden);
 if(e.key==='Escape'){if(open.length){open.forEach(o=>{if(o.id!=='evc'&&o.id!=='racec'&&o.id!=='titlec')o.hidden=true})}else{closeCtx();sel=null;view=null;render()}return}
 if(open.length||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;
 const k=e.key.toLowerCase(),step=80/cam.z,ae=document.activeElement;
 if(k==='enter'){if(ae===document.body||ae===cv||ae===$('#endb')){e.preventDefault();nextTurn()}return}
 if(k===' '){if(ae===document.body||ae===cv){e.preventDefault();setAuto(!auto.on)}return}
 if(k==='tab'){e.preventDefault();alertAct('idle');return}
 const pan={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]}[k];
 if(pan){e.preventDefault();cam.x+=pan[0]*step;cam.y+=pan[1]*step;closeCtx();draw();drawMini();return}
 if(k==='+'||k==='=')zoomAt(cw/2,ch/2,1.25);else if(k==='-')zoomAt(cw/2,ch/2,.8);
 else if(k==='h'){center(home());draw();drawMini()}
 else if(k==='g'){if(movers().length)act({a:'hold'})}
 else if(k==='c'||k==='i'||k==='l'||k==='p'||k==='v'){const v={c:'sci',i:'emp',l:'log',p:'dip',v:'vic'}[k];view=view===v?null:v;render()}
 else if(k==='1'||k==='2'||k==='3'){lens=['pol','hab','res'][+k-1];render()}});
addEventListener('resize',()=>{if(G){if(!mobile()&&!outl)outl=true;render()}});

G=loadGame();
if(G){initMeta();for(const s of G.ships){if(s.cap===undefined)s.cap=null}genBg();center(home());cam.z=.9;updVis();render()}
showTitle();

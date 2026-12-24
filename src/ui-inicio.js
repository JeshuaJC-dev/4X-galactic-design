/* ---------- inicio y nueva partida ---------- */
let setupStep=1;
let opt=(()=>{try{return Object.assign({},DEFOPT,JSON.parse(localStorage.getItem(OPTKEY))||{})}catch(e){return Object.assign({},DEFOPT)}})();opt.seed='';
const OPTS=[['size','Tamaño de la galaxia',Object.entries(SIZES).map(([k,v])=>[k,v.n,v.pl+' planetas'])],
 ['shape','Forma',Object.entries(SHAPES).map(([k,v])=>[k,v])],
 ['crisis','Crisis final',Object.entries(CRISIS_OPT).map(([k,v])=>[k,v])],
 ['legend','Mundos y naves legendarios',Object.entries(LEGEND_OPT).map(([k,v])=>[k,v])],
 ['iron','Guardado',Object.entries(IRON_OPT).map(([k,v])=>[k,v,k==='on'?'un solo guardado, sin deshacer':''])],
 ['rivals','Imperios rivales',[1,2,3,4,5,6,7].map(n=>[n,String(n)])],
 ['diff','Dificultad',Object.entries(DIFF).map(([k,v])=>[k,v.n])]];
opt.vic=normVic(opt.vic);opt.limit=+opt.limit||200;
const CUST_COLS=['#4fd8ef','#ff6b5b','#f4c14e','#7be08f','#a68bff','#ff8fd0','#ff9340','#efe6cf'];
const CUST_MAX=5;
let cust={n:'Aurelianos',emp:'Mancomunidad Aureliana',col:'#4fd8ef',temp:50,tol:40,ts:['beli','noma','este'],u:null,sh:'a'};
const custPts=()=>2-cust.ts.reduce((a,id)=>a+TRAITS[id].c,0)-(cust.u?UNIQ[cust.u].c:0);
function buildCustomRace(){const b=mixTraits(cust.ts);
 return{n:(cust.n||'Personalizada').trim().slice(0,20),emp:(cust.emp||'Imperio Estelar').trim().slice(0,28),col:cust.col,temp:cust.temp,tol:cust.tol,t:[...cust.ts],b,u:cust.u,sh:cust.sh,d:'Especie personalizada.',art:'el',lead:'Comandante Supremo',pers:'diplomatico'}}
function renderCustom(){const box=$('#customb');box.hidden=pickRace!=='custom';if(box.hidden)return;
 const pts=custPts();
 box.innerHTML=`<div class="th" style="margin-bottom:10px"><b style="color:var(--gold)">Creador de imperio propio</b><span class="${pts<0?'bad':'good'}">Puntos disponibles: <b>${pts}</b></span></div>
 <div class="cgrid"><div><label>Nombre de la especie</label><input id="cn" type="text" maxlength="20" value="${escH(cust.n)}"></div>
 <div><label>Nombre del imperio</label><input id="ce" type="text" maxlength="28" value="${escH(cust.emp)}"></div>
 <div><label>Color del imperio</label><div class="sws">${CUST_COLS.map(c=>`<button data-cc="${c}" style="background:${c}" aria-pressed="${cust.col===c}" aria-label="${c}"></button>`).join('')}</div></div>
 <div><label>Clima ideal: <b id="ctempl">${cust.temp}° (${climate(cust.temp)})</b> · Tolerancia ±${tolOf({tol:cust.tol,b:mixTraits(cust.ts)})}°</label><input id="ctemp" type="range" min="10" max="90" step="5" value="${cust.temp}"><div class="seg" style="margin-top:6px">${[30,40,50].map(v=>`<button data-ctol="${v}" aria-pressed="${cust.tol===v}">±${v}°</button>`).join('')}</div></div></div>
 ${[['Ventajas',1],['Defectos (devuelven puntos)',-1]].map(([h,sg])=>`<label>${h}</label><div class="ctraits">${Object.entries(TRAITS).filter(([,t])=>t.c*sg>0).map(([id,t])=>{const on=cust.ts.includes(id),n=Math.abs(t.c);return `<button data-ct="${id}" aria-pressed="${on}" class="${on?(sg<0?'danger':'pri'):''}"><b>${t.n}</b> <span>${sg<0?'(+1 pt)':n>1?'(2 pts)':'(1 pt)'}</span><small>${bTxt(t.b)}</small></button>`}).join('')}</div>`).join('')}<small class="note">Máximo 5 rasgos. Dos rasgos sobre lo mismo se sustituyen.</small>
 <label>Mecánica única (opcional, elige una)</label>
 <div class="ctraits">${Object.entries(UNIQ).map(([k,u])=>`<button data-cu="${k}" aria-pressed="${cust.u===k}" class="${cust.u===k?'pri':''}" title="${u.d}"><span>${u.n}</span> <span>${u.c>1?'(2 pts)':'(1 pt)'}</span></button>`).join('')}</div>${uniqHTML(cust)}
 <label>Estilo de las naves</label>
 <div class="cships">${SHIPK.map((k,i)=>`<button data-csh="${k}" aria-pressed="${cust.sh===k}">${shipSvg('cru',cust.col,46,k)}<span>${RACES[i].n}</span></button>`).join('')}</div>${fleetHTML(cust.sh,cust.col)}`;
 $('#bfound').disabled=pts<0||(identityDraft&&!validIdentity(identityDraft))}
function renderRaces(){$('#races').innerHTML=RACES.map((r,i)=>`<button class="rc" data-r="${i}" aria-pressed="${i===pickRace}" style="border-color:${i===pickRace?r.col:'var(--line)'}">${portrait(i,68)}<b style="color:${r.col}">${r.n}${r.lvl?' <span class="good" style="font-size:11px;font-weight:600">★ Sencilla</span>':''}</b><small>${r.emp} · clima ideal ${r.temp}° (±${tolOf(r)}°)</small><small>${r.d}<br><span style="color:var(--ink)">${traits(r)}</span></small>${uniqHTML(r)}${fleetHTML(SHIPK[i],r.col)}</button>`).join('')+
 `<button class="rc" data-r="custom" aria-pressed="${pickRace==='custom'}" style="border-color:${pickRace==='custom'?'var(--gold)':'var(--line)'}"><div class="port" style="width:68px;height:68px;--c:var(--gold);display:grid;place-items:center;font:700 28px Oxanium,sans-serif;color:var(--gold)">✦</div><b style="color:var(--gold)">Imperio propio</b><small>Crea tu propia especie y elige sus rasgos</small><small>Nombre, color, clima ideal y sistema de puntos equilibrado.</small></button>`;
 if(pickRace!=='custom')$('#bfound').disabled=false;renderCustom();renderSteps()}
function renderSetup(){renderRaces();renderIdentitySetup();
 $('#scens').innerHTML=`<button class="scen" data-scen="" aria-pressed="${!opt.scen}" style="--sc:var(--ac)"><b>Partida libre</b><small>Configura la galaxia, los rivales y las reglas a tu gusto desde el turno 1.</small></button>`+
  Object.entries(SCENARIOS).map(([k,v])=>`<button class="scen" data-scen="${k}" aria-pressed="${opt.scen===k}" style="--sc:${v.col}"><b>${v.n}</b><small>${v.d}</small></button>`).join('');
 $('#opts').innerHTML=OPTS.map(([k,n,vs])=>`<div class="og"><h3>${n}</h3><div class="seg" role="group" aria-label="${n}">${vs.map(([v,l,sub])=>`<button data-o="${k}" data-v="${v}" aria-pressed="${String(opt[k])===String(v)}">${l}${sub?`<small>${sub}</small>`:''}</button>`).join('')}</div>${k==='diff'?`<p class="note">${DIFF[opt.diff].d}</p>`:''}</div>`).join('');
 $('#vics').innerHTML=`<p class="note vfull">${tr('Ganas por conquista al eliminar o someter a todos los rivales. Si hay límite de turnos, al llegar a él gana el imperio con más puntos.')}</p><div class="og"><h3>Límite de turnos</h3><div class="seg" role="group" aria-label="Límite de turnos">${[100,200,300,400].map(n=>`<button data-o="limit" data-v="${n}" aria-pressed="${opt.vic.score&&opt.limit===n}">${n} turnos</button>`).join('')}<button data-o="limit" data-v="0" aria-pressed="${!opt.vic.score}">Sin límite<small>solo conquista</small></button></div></div>`;
 $('#setwarn').hidden=!(G&&!G.over);renderSteps()}

let identityDraft=null;
function renderIdentitySetup(){
 if(!identityDraft)identityDraft=defaultIdentity(typeof pickRace==='number'?pickRace:0);
 const g=identityDraft,valid=validIdentity(g);
 const used=Object.values(g.ethics).reduce((a,b)=>a+b,0),pts=g.gestalt?3:used,MN={individual:'Individual',hive:'Coro',machine:'Núcleo sintético'};
 const eth=(k,r)=>{const e=ETHICS[k],v=g.ethics[k]||0;return `<button class="pol-card pol-eth${r?' pol-r':''}${v===2?' fer':''}" style="--pc:${POL_COL[k]}" data-eth="${k}" aria-pressed="${v>0}" title="${tr('Convicción opuesta')} · ${tr(ETHICS[e.opp].n)}" ${g.gestalt?'disabled':''}>${polEmb(k,1)}<div class="pol-tx"><b>${tr(e.n)}</b><span class="pol-pips">${[1,2].map(i=>`<i class="${i<=v?'on':''}"></i>`).join('')}${v===2?`<em>${tr('Ferviente')}</em>`:''}</span><span class="pol-d">${tr(POL_ETH[k])}</span><strong>${tr(v?'Bono elegido':'Bono por punto')} · ${politicalEffect(e.effect,(v||1)*(e.effect==='stab'?3:.04))}</strong></div></button>`};
 const crest=[g.gestalt||'individual',...(g.gestalt?[]:Object.entries(g.ethics).filter(([,v])=>v>0).map(([k])=>k)),g.authority,...g.civics.filter(id=>CIVICS[id]).map(id=>CIVICS[id].effect)].map(k=>polEmb(k,1)).join('');
 $('#identity-setup').innerHTML=`<div class="pol-intro"><h3>${tr('Cómo funciona tu identidad')}</h3><p>${tr('La conciencia define quién forma tu imperio. Las convicciones marcan sus prioridades, la autoridad organiza el poder y los pilares añaden especializaciones.')}</p></div>`
 +`<h3 class="pol-h">${tr('1. Conciencia')}</h3><div class="pol-grid pol-modes">${['individual','hive','machine'].map(k=>`<button class="pol-card pol-mode" style="--pc:${POL_COL[k]}" data-gestalt="${k}" aria-pressed="${k==='individual'?!g.gestalt:g.gestalt===k}">${polEmb(k,1)}<div class="pol-tx"><b>${tr(MN[k])}</b><span class="pol-d">${tr(POL_MODE[k])}</span></div></button>`).join('')}</div>`
 +`<h3 class="pol-h">${tr('2. Convicciones')}<span class="pol-meter">${[0,1,2].map(i=>`<i class="${i<pts?'on':''}"></i>`).join('')}${tr('Puntos usados')} ${pts}/3</span></h3>${g.gestalt?`<p class="pol-note">${tr('La Mente unida utiliza los tres puntos y no tiene facciones políticas.')}</p>`:`<p class="pol-note">${tr('Cada clic recorre 0, 1 y 2 puntos. Dos puntos hacen la convicción Ferviente y duplican su bono. Elegir una convicción retira su opuesta.')}</p>`}<div class="pol-axes" ${g.gestalt?'hidden':''}>${[['mil','pac'],['xen','ais'],['mat','esp'],['igu','aut']].map(([a,b])=>`<div class="pol-pair">${eth(a)}<span class="pol-vs" aria-hidden="true"></span>${eth(b,1)}</div>`).join('')}</div>`
 +`<h3 class="pol-h">${tr('3. Autoridad')}</h3><div class="pol-grid pol-auths">${Object.entries(AUTHORITIES).filter(([,a])=>!a.coup).map(([k,a])=>`<button class="pol-card pol-auth" style="--pc:${POL_COL[k]}" data-authority="${k}" aria-pressed="${g.authority===k}" ${g.gestalt?k!=='ges'?'disabled':'':k==='ges'?'disabled':''}>${polEmb(k,1)}<b>${tr(a.n)}</b><strong>${authFx(k)}</strong><span class="pol-d">${tr(POL_AUTH[k])}</span></button>`).join('')}</div>`
 +`<h3 class="pol-h">${tr('4. Pilares')}<span class="pol-meter">${[0,1].map(i=>`<i class="${i<g.civics.length?'on':''}"></i>`).join('')}${g.civics.length}/2</span></h3><p class="pol-note">${tr('Los pilares especializan tu imperio. Sus bonos se suman a los de convicciones y autoridad.')} ${tr('Cambiar convicciones o autoridad retira los pilares que dejen de ser compatibles.')}</p>${identityPillars(g,g.civics,2,true)}${identitySummary(g)}<div class="pol-foot"><div class="pol-status ${valid?'good':'bad'}" role="status" aria-live="polite"><span class="pol-crest">${crest}</span><span>${valid?tr('Identidad lista para fundar el imperio.'):identityIssues(g).map(tr).join('<br>')}</span></div><button data-govreset>${tr('Restablecer identidad')}</button></div>`;

 $('#bfound').disabled=!valid||(pickRace==='custom'&&custPts()<0);renderSteps();
}
$('#racec').addEventListener('click',e=>{
 const b=e.target.closest('[data-eth],[data-gestalt],[data-authority],[data-civic],[data-govreset],[data-r]');if(!b)return;
 if(b.hasAttribute('data-r'))identityDraft=defaultIdentity(b.dataset.r==='custom'?0:+b.dataset.r);
 const g=identityDraft;
 if(b.dataset.eth){const k=b.dataset.eth;g.ethics[k]=((g.ethics[k]||0)+1)%3;if(g.ethics[k])delete g.ethics[ETHICS[k].opp]}
 if(b.dataset.gestalt){const type=b.dataset.gestalt;g.gestalt=type==='individual'?null:type;g.ethics=type==='individual'?{xen:1,igu:2}:{};g.authority=type==='individual'?'dem':'ges'}
 if(b.dataset.authority)g.authority=b.dataset.authority;
 if(b.hasAttribute('data-govreset'))identityDraft=defaultIdentity(typeof pickRace==='number'?pickRace:0);
 if(b.dataset.civic){const id=b.dataset.civic;g.civics=g.civics.includes(id)?g.civics.filter(x=>x!==id):[...g.civics,id]}
 identityDraft.civics=identityDraft.civics.filter(id=>civicCompatible(id,identityDraft));renderIdentitySetup();
});

/* asistente de nueva partida: 1 imperio, 2 galaxia, 3 identidad */
function renderSteps(){const nav=$('#nsteps');if(!nav)return;const g=identityDraft,ok=g&&validIdentity(g);
 const r=pickRace==='custom'?{n:cust.n||tr('Imperio propio'),emp:cust.emp,col:cust.col}:RACES[pickRace]||RACES[0];
 const S=[[tr('Imperio'),`<span style="color:${r.col}">${escH(r.n)}</span> · ${escH(r.emp||'')}`],
  [tr('Galaxia'),`${tr(SIZES[opt.size]?.n||'')} · ${tr('Imperios rivales')} ${opt.rivals} · ${tr(DIFF[opt.diff]?.n||'')}`],
  [tr('Identidad política'),ok?`${tr(g.gestalt==='hive'?'Coro':g.gestalt==='machine'?'Núcleo sintético':'Individual')} · ${tr(AUTHORITIES[g.authority].n)}`:`<span class="bad">${tr('Identidad incompleta o incompatible')}</span>`]];
 nav.innerHTML=S.map(([t,d],i)=>{const n=i+1,st=n===setupStep?'cur':n<setupStep?'done':'';return `<button class="nst ${st}" data-nstep="${n}" ${n===setupStep?'aria-current="step"':''}><svg viewBox="0 0 40 40" aria-hidden="true"><polygon points="20,2 36,11 36,29 20,38 4,29 4,11"/><text x="20" y="25.5" text-anchor="middle">${n<setupStep?'✓':n}</text></svg><span><b>${t}</b><small>${d}</small></span></button>`}).join('');
 $('#bprev').hidden=setupStep===1;$('#bnext').hidden=setupStep===3;$('#bfound').classList.toggle('pri',setupStep===3)}
function goStep(n){setupStep=Math.max(1,Math.min(3,n));document.querySelectorAll('#racec .nstep').forEach(x=>x.hidden=+x.dataset.step!==setupStep);$('#nbody').scrollTop=0;renderSteps()}
$('#nsteps').addEventListener('click',e=>{const b=e.target.closest('[data-nstep]');if(b)goStep(+b.dataset.nstep)});
$('#bprev').onclick=()=>goStep(setupStep-1);$('#bnext').onclick=()=>goStep(setupStep+1);
function openSetup(){$('#seedi').value='';renderSetup();document.querySelectorAll('.ov').forEach(o=>o.hidden=true);$('#racec').hidden=false;goStep(1);$('#bnext').focus({preventScroll:true})}
$('#races').addEventListener('click',e=>{const b=e.target.closest('.rc');if(!b)return;pickRace=b.dataset.r==='custom'?'custom':+b.dataset.r;renderRaces()});
$('#customb').addEventListener('click',e=>{const cc=e.target.closest('[data-cc]');if(cc){cust.col=cc.dataset.cc;renderCustom();return}
 const tl=e.target.closest('[data-ctol]');if(tl){cust.tol=+tl.dataset.ctol;renderCustom();return}
 const sh=e.target.closest('[data-csh]');if(sh){cust.sh=sh.dataset.csh;renderCustom();return}
 const cu=e.target.closest('[data-cu]');if(cu){cust.u=cust.u===cu.dataset.cu?null:cu.dataset.cu;renderCustom();return}
 const ct=e.target.closest('[data-ct]');if(ct){const id=ct.dataset.ct,ks=Object.keys(TRAITS[id].b);if(cust.ts.includes(id))cust.ts=cust.ts.filter(x=>x!==id);else{const rest=cust.ts.filter(x=>!Object.keys(TRAITS[x].b).some(k=>ks.includes(k)));if(rest.length>=CUST_MAX)return;cust.ts=[...rest,id]}renderCustom()}});
$('#customb').addEventListener('input',e=>{if(e.target.id==='cn')cust.n=e.target.value;else if(e.target.id==='ce')cust.emp=e.target.value;else if(e.target.id==='ctemp'){cust.temp=+e.target.value;const el=$('#ctempl');if(el)el.textContent=`${cust.temp}° (${climate(cust.temp)})`}});
$('#scens').addEventListener('click',e=>{const b=e.target.closest('[data-scen]');if(!b)return;const k=b.dataset.scen;opt.scen=k;
 if(k&&SCENARIOS[k]){const so=SCENARIOS[k].o;Object.assign(opt,so);opt.vic=normVic(so.vic)}renderSetup()});
$('#opts').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;const k=b.dataset.o;opt[k]=k==='rivals'?+b.dataset.v:b.dataset.v;renderSetup()});
$('#vics').addEventListener('click',e=>{const l=e.target.closest('[data-o=limit]');if(l){const n=+l.dataset.v;opt.vic.score=n>0;if(n)opt.limit=n;renderSetup()}});
$('#seedr').onclick=()=>{$('#seedi').value=newSeed()};
$('#bfound').onclick=()=>{const first=!G;if(pickRace==='custom'&&custPts()<0)return;opt.seed=$('#seedi').value.trim().toUpperCase().slice(0,16);try{localStorage.setItem(OPTKEY,JSON.stringify(Object.assign({},opt,{seed:''})))}catch(e){}
 const runOpt=pickRace==='custom'?Object.assign({},opt,{custom:buildCustomRace()}):opt;
 if(!validIdentity(identityDraft))return;
 runOpt.identity=JSON.parse(JSON.stringify(identityDraft));
 civicDraft=null;newGame(pickRace==='custom'?0:pickRace,runOpt);startCam(home());opt.seed='';genBg();document.querySelectorAll('.ov').forEach(o=>o.hidden=true);outl=!mobile();$('#toasts').innerHTML='';render();if(first)openHelp()};
$('#rcancel').onclick=showTitle;
function titleArt(){const b=$('#tart');if(b.dataset.ok)return;b.dataset.ok=1;
 const im=ART['portada-ruina']||ART.portada;if(im){b.innerHTML=`<img class="tcover" src="${im}" alt="">`;return}
 let st='';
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
function showTitle(){setAuto(false);clearDigest();evActive=false;evFold=false;$('#evdock').hidden=true;document.querySelectorAll('.ov').forEach(o=>o.hidden=true);titleArt();$('#tcont').hidden=!G;
 if(G)$('#tcontd').textContent=`${emp(0)} · turno ${G.turn}${G.over?' · partida terminada':''}`;const wk=weekly(),got=achGot();$('#tweekd').textContent=wk.r.n+(wk.rec&&wk.rec.best?` · tu mejor: ${wk.rec.best} pts`:'');$('#tachd').textContent=`${ACH.filter(a=>got[a.k]).length} / ${ACH.length}`;$('#tnew').classList.toggle('pri',!G);$('#titlec').hidden=false;(G?$('#tcont'):$('#tnew')).focus()}
function helpKeys(){$('#helpk').innerHTML=KACT.filter(k=>k.length>2).map(([a,l])=>`<span><kbd>${kn(a)}</kbd><i>${l}</i></span>`).join('')}
const HELP=[
 ['find','Explorar','Los sistemas lejanos empiezan sin explorar. Envía exploradores, o ponlos en automático, para descubrir planetas, rasgos y anomalías. Pulsa una estrella para abrir su mapa y Esc para volver a la galaxia.'],
 ['pl','Colonizar','Un colonizador con colonos funda una colonia donde el clima lo permita. Cada mundo tiene su tipo, sus rasgos y su especialización. Más adelante puedes terraformarlo o convertirlo en un mundo especial.'],
 ['cr','Economía','Los impuestos, las fábricas y el comercio dan créditos; las minas, mineral y cristal. Las naves que superan tu capacidad naval cuestan mantenimiento cada turno. Si no puedes pagarlo, la flota se deteriora.'],
 ['mkt','Compañías','Empresas independientes abren filiales en los sistemas de todos. Compra sus acciones en Mercado para cobrar dividendos. Con 51 de las 100 mandas en ella, y puedes cortar el suministro a un rival.'],
 ['mkt','Préstamos','Los rivales también se mueven por dinero. En Mercado › Préstamos prestas y pides. Si alguien no te paga, te quedas con sus acciones o sus minas. También puedes nacionalizar una filial, pero otras se marcharán.'],
 ['sci','Ciencia','Las tres ramas investigan a la vez. Elige en el árbol cualquier tecnología abierta o marca una lejana como meta. Algunas son peligrosas: avisan de su riesgo antes de empezar.'],
 ['doc','Gobierno','La cohesión sirve para adoptar doctrinas, activar edictos y elegir una senda de ascensión. Tu identidad política decide qué te piden las facciones, y cada especie de tus mundos tiene sus propios derechos.'],
 ['star','Megaproyectos','Junta créditos, mineral y materia oscura. Se levantan en cuatro fases, y entre una y otra decides quién ayuda, para qué servirán y cómo se inauguran. Hay tres obras únicas en la galaxia: puedes asociarte con un rival, sabotearle o quitarle el planeta con la obra dentro.'],
 ['turn','Situaciones','Lo que puede salir mal tiene una barra en el Diario: una rebelión, la falta de dinero o una gran amenaza. Allí ves cuánto avanza cada turno, por qué, y qué puedes hacer para frenarla.'],
 ['flag','Diplomacia','Cuando encuentras a otro imperio, primero hay que entenderse. Después puedes comerciar, aliarte, fundar una federación, exigir vasallaje, reclamar planetas o votar leyes en el Consejo Galáctico. Cada líder recuerda lo que le haces: se le ve en la cara y cambia lo que opina de ti.'],
 ['ship','Guerra','Para conquistar un mundo poblado, destruye sus defensas, echa a sus naves y desembarca transportes de tropas. Puedes dirigir tú el combate en la superficie o dejarlo en automático. La postura de cada flota decide si ataca, defiende, se retira o asedia.'],
 ['flt','Flotas','Crea tus modelos en el Diseñador y agrupa las naves en el gestor de flotas, que repone las bajas. Cada arma es buena contra una defensa y mala contra otra. Las batallas se pueden ver en 3D.'],
 ['warn','Amenazas','Hay piratas y leviatanes desde el principio. A media partida despierta una amenaza distinta en cada galaxia, y más tarde puede llegar la Crisis Galáctica. No tienes por qué vencerlas en solitario.'],
 ['star','Victoria','Ganas por conquista si eliminas o conviertes en vasallos a todos los rivales, o por puntos si tienes la mejor puntuación en el último turno. Si reúnes más de la mitad del poder de la galaxia, los demás se unirán contra ti.'],
 ['play','Avisos y turnos','Abajo a la derecha aparece lo que necesita tu atención. El botón Auto pasa los turnos solo y se detiene cuando ocurre algo importante.']];
function openHelp(){helpKeys();$('#helpg').innerHTML=HELP.map(([i,t,d])=>`<section><h3>${ico(i)}<span>${t}</span></h3><p>${d}</p></section>`).join('');$('#helpi').textContent=G?G.f.length>2?`${G.f.length-1} imperios rivales compiten contigo por ${G.planets.length} planetas.`:`Un imperio rival compite contigo por ${G.planets.length} planetas.`:'Varios imperios rivales compiten contigo por los planetas de la galaxia.';$('#help').hidden=false}
$('#tcont').onclick=()=>{$('#titlec').hidden=true;render();if(G.over)showEnd();else showEvent()};
$('#tnew').onclick=()=>p3Enter(openSetup);$('#tweek').onclick=startWeekly;$('#tach').onclick=openAch;$('#tsaves').onclick=()=>openSaves();$('#thelp').onclick=openHelp;$('#tcred').onclick=()=>{$('#cred').hidden=false};
$('#bsave').onclick=()=>openSaves();
function applyLoaded(g){civicDraft=null;G=g;initMeta();for(const s of G.ships)if(s.cap===undefined)s.cap=null;
 save();genBg();const h=home();startCam(h);sel={k:'p',id:h.id};view='sel';outl=!mobile();clearDigest();
 document.querySelectorAll('.ov').forEach(o=>o.hidden=true);evActive=false;evFold=false;$('#evdock').hidden=true;$('#toasts').innerHTML='';updVis();render();if(G.over)showEnd();else showEvent()}
function openSaves(msg,cls){setAuto(false);
 const fmtD=ts=>ts?new Date(ts).toLocaleString('es-ES',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
 const iron=isIron();
 const slots=[1,2,3].map(i=>{const info=slotInfo(i),r=info&&RACES[info.race];
  return `<div class="slot"><div class="si"><b>Ranura ${i}${r?` · <span style="color:${r.col}">${r.emp}</span>`:' · vacía'}</b><small>${info?`Turno ${info.t} · ${info.pl} planeta${info.pl===1?'':'s'}${info.over?' · terminada':''}${info.at?' · '+fmtD(info.at):''}`:'Sin partida guardada'}</small></div><div class="btns">${G&&!iron?`<button data-ssave="${i}">Guardar</button>`:''}${info?`<button class="pri" data-sload="${i}">Cargar</button><button data-sdel="${i}">Borrar</button>`:''}</div></div>`}).join('');
 $('#saveb').innerHTML=`<h2>Partidas guardadas</h2>${iron?'<p class="res" style="margin-bottom:10px">⛨ Modo hierro activo: un solo guardado automático por turno, sin ranuras, exportación ni deshacer.</p>':'<p>Tu partida actual se guarda sola en cada turno. Usa las ranuras locales o guarda un archivo <b>.json</b> en tu nube (Drive, OneDrive, iCloud…).</p>'}
 ${msg?`<p class="res ${cls||''}" style="margin-bottom:10px">${msg}</p>`:''}
 <div class="slots">${slots}</div>
 <h3 style="margin-top:4px">Archivo JSON (copia en la nube)</h3>
 <p class="note" style="margin:0 0 8px">Descarga tu partida como archivo <code>.json</code> para guardarla en Google Drive, OneDrive, iCloud o llevarla a otro dispositivo, y cárgala de nuevo cuando quieras.</p>
 <div class="btns" style="margin-bottom:12px">${G&&!iron?'<button class="pri" data-sjson>Descargar .json</button>':''}<button data-sfile>Cargar archivo .json</button><input type="file" id="savefile" accept=".json,application/json,.txt" hidden></div>
 <h3 style="margin-top:4px">Texto rápido (portapapeles)</h3>
 <textarea class="savetx" id="savetx" placeholder="${iron?'Pega aquí un código IV2: o JSON para importar otra partida (exportación desactivada en Modo hierro).':'Pulsa «Generar texto» para exportar la partida actual, o pega aquí un código IV2: o JSON para importarlo.'}" spellcheck="false"></textarea>
 <div class="btns">${G&&!iron?'<button data-sexp>Generar y copiar texto</button>':''}<button data-simp>Importar texto</button><button data-close>Cerrar</button></div>`;
 $('#savec').hidden=false}
$('#savec').addEventListener('click',e=>{const c=e.target.closest('[data-close]');if(c){$('#savec').hidden=true;return}
 const sv=e.target.closest('[data-ssave]');if(sv){const i=+sv.dataset.ssave;if(saveSlot(i))openSaves(`Partida guardada en la ranura ${i}.`,'good');else openSaves('No se pudo guardar (almacenamiento lleno).','bad');return}
 const ld=e.target.closest('[data-sload]');if(ld){const g=loadSlot(+ld.dataset.sload);if(g)applyLoaded(g);else openSaves('No se pudo cargar esa ranura.','bad');return}
 const dl=e.target.closest('[data-sdel]');if(dl){const i=+dl.dataset.sdel;delSlot(i);openSaves(`Ranura ${i} borrada.`);return}
 if(e.target.closest('[data-sjson]')){const json=exportJson();if(!json)return;
  const seed=(G.opt&&G.opt.seed||'GAL').replace(/[^A-Za-z0-9_-]/g,'');
  const fname=`imperios-vacio-T${G.turn}-${seed}.json`;
  const blob=new Blob([json],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=fname;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  openSaves(`Archivo ${fname} descargado: ya puedes subirlo a tu nube.`,'good');return}
 if(e.target.closest('[data-sfile]')){const fi=$('#savefile');if(fi){fi.value='';fi.click()}return}
 if(e.target.closest('[data-sexp]')){const txt=exportSave(),ta=$('#savetx');ta.value=txt;ta.focus();ta.select();
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).catch(()=>{});
  const note=$('#saveb .res');if(note){note.className='res good';note.textContent='Texto generado y copiado al portapapeles.'}else{const p=document.createElement('p');p.className='res good';p.style.marginBottom='10px';p.textContent='Texto generado y copiado al portapapeles.';$('#saveb .slots').before(p)}return}
 if(e.target.closest('[data-simp]')){const g=importSave($('#savetx').value);if(g)applyLoaded(g);else openSaves('El texto no corresponde a una partida válida.','bad')}});
$('#savec').addEventListener('change',e=>{if(e.target.id!=='savefile')return;const f=e.target.files&&e.target.files[0];if(!f)return;
 const rd=new FileReader();rd.onload=()=>{const g=importSave(rd.result);if(g)applyLoaded(g);else openSaves('El archivo seleccionado no es una partida válida de Imperios del Vacío.','bad')};
 rd.onerror=()=>openSaves('No se pudo leer el archivo seleccionado.','bad');rd.readAsText(f)});
$('#endb').onclick=()=>{if(G)nextTurn()};

/* ---------- logros ---------- */
const ACHKEY='imperios-vacio-logros',WEEKKEY='imperios-vacio-semanal';
const achGot=()=>{try{return JSON.parse(localStorage.getItem(ACHKEY))||{}}catch(e){return {}}};
const won=k=>G.over==='win'&&(!k||G.end.k===k);
const ACH=[
 {k:'tuto',n:'Cadete',d:'Completa el tutorial.'},
 {k:'col',n:'Primeros pasos',d:'Funda tu primera colonia.',c:()=>myP().length>=2},
 {k:'imp10',n:'Imperio en ciernes',d:'Gobierna 10 planetas a la vez.',c:()=>myP().length>=10},
 {k:'imp25',n:'Señor de las estrellas',d:'Gobierna 25 planetas a la vez.',c:()=>myP().length>=25},
 {k:'pop',n:'Multitudes',d:'Alcanza 3.000k de población.',c:()=>myP().reduce((a,p)=>a+p.pop,0)>=3000},
 {k:'sci',n:'Mente brillante',d:'Lleva una rama de ciencia al nivel máximo.',c:()=>Object.values(G.f[0].tech).some(v=>v>=MAXL)},
 {k:'kill',n:'Bautismo de fuego',d:'Destruye tu primera nave enemiga.',c:()=>G.stats.kills>=1},
 {k:'kill50',n:'Azote del vacío',d:'Destruye 50 naves enemigas.',c:()=>G.stats.kills>=50},
 {k:'conq',n:'Desembarco',d:'Ocupa un planeta enemigo con tus tropas.',c:()=>G.stats.conq>=1},
 {k:'adm',n:'Al mando',d:'Nombra a tu primer almirante.',c:()=>G.ships.some(s=>s.owner===0&&s.adm)},
 {k:'elite',n:'Tripulación de élite',d:'Consigue una nave de élite.',c:()=>G.ships.some(s=>s.owner===0&&rankOf(s)===2)},
 {k:'peace',n:'Rama de olivo',d:'Firma la paz con un imperio.',c:()=>(G.stats.peace||0)>=1},
 {k:'trade',n:'Rutas comerciales',d:'Comercia con tres imperios a la vez.',c:()=>G.dip.filter(d=>d&&d.trade).length>=3},
 {k:'relic',n:'Arqueología estelar',d:'Consigue una reliquia.',c:()=>(G.f[0].relics||[]).length>0},
 {k:'mundo',n:'Arquitecto de mundos',d:'Termina un mundo especial.',c:()=>G.planets.some(p=>p.owner===0&&p.wc)},
 {k:'mega',n:'Obra titánica',d:'Termina un megaproyecto.',c:()=>G.planets.some(p=>p.owner===0&&p.megaDone)},
 {k:'crisis',n:'Amanecer',d:'Sigue en pie cuando la Crisis Galáctica sea derrotada.',c:()=>!!(G.crisis&&G.crisis.defeated)&&G.f[0].alive},
 {k:'t200',n:'Larga vida',d:'Llega al turno 200.',c:()=>G.turn>=200},
 ...Object.keys(VIC).map(k=>({k:'v'+k,n:VIC[k].v,d:VIC[k].d.replace(/ (Siempre activa|Los rivales).*$/,''),c:()=>won(k)})),
 {k:'hard',n:'Contra todo pronóstico',d:'Gana en dificultad Difícil o Brutal.',c:()=>won()&&['dificil','brutal'].includes(G.opt.diff)},
 {k:'week',n:'Desafío aceptado',d:'Gana un desafío semanal.',c:()=>won()&&!!G.opt.weekly}];
let achQ=[],achT=0;
function unlockAch(k){const got=achGot();if(got[k])return;got[k]=Date.now();try{localStorage.setItem(ACHKEY,JSON.stringify(got))}catch(e){}
 const a=ACH.find(x=>x.k===k);if(a){achQ.push(a);showAchNote()}}
function showAchNote(){const el=$('#achn');if(!el||achT||!achQ.length)return;const a=achQ.shift();
 el.innerHTML=`<small>Logro desbloqueado</small><b>${a.n}</b><span>${a.d}</span>`;el.hidden=false;playSfx('col');
 achT=setTimeout(()=>{el.hidden=true;achT=0;showAchNote()},4200)}
function checkAch(){if(!G||!G.f[0])return;const got=achGot();for(const a of ACH)if(a.c&&!got[a.k]&&a.c())unlockAch(a.k);if(G.over)weeklyEnd()}
/* ---------- desafío semanal: misma semilla y regla para todos durante una semana ---------- */
const WEEKLY=[
 {n:'Gran galaxia',d:'Galaxia grande con cinco rivales.',o:{size:'l',rivals:5}},
 {n:'Rutas estrechas',d:'Rutas estelares y tres rivales difíciles.',o:{lanes:'rutas',diff:'dificil',rivals:3}},
 {n:'Arcas vacías',d:'Empiezas con la mitad de créditos y cuatro rivales.',o:{rivals:4},fx:()=>{G.f[0].cr=Math.round(G.f[0].cr/2)}},
 {n:'Anillo de fuego',d:'Galaxia en anillo con dos rivales brutales.',o:{shape:'anillo',diff:'brutal',rivals:2}},
 {n:'Tiempos de hierro',d:'Sin Crisis y con cuatro rivales.',o:{crisis:'off',rivals:4}},
 {n:'Contrarreloj',d:'La partida termina en el turno 120.',o:{limit:120,rivals:4}},
 {n:'Cúmulos',d:'Galaxia en cúmulos con rutas estelares.',o:{shape:'cumulos',lanes:'rutas',rivals:4}}];
function isoWeek(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())),day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);
 const y=t.getUTCFullYear(),w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);return {y,w,key:y+'-S'+String(w).padStart(2,'0')}}
function weekly(){const wk=isoWeek();let rec=null;try{rec=JSON.parse(localStorage.getItem(WEEKKEY))}catch(e){}
 return Object.assign(wk,{r:WEEKLY[(wk.y*53+wk.w)%WEEKLY.length],race:(wk.y+wk.w*5)%RACES.length,seed:'SEMANA'+wk.y+'S'+wk.w,rec:rec&&rec.key===wk.key?rec:null})}
function startWeekly(){const wk=weekly();setAuto(false);
 newGame(wk.race,Object.assign({},DEFOPT,{seed:wk.seed,vic:Object.assign({},DEFVIC)},wk.r.o,{weekly:wk.key}));startCam(home());if(wk.r.fx)wk.r.fx();save();
 try{localStorage.setItem(WEEKKEY,JSON.stringify(Object.assign({key:wk.key,best:0,won:false},wk.rec,{played:(wk.rec&&wk.rec.played||0)+1})))}catch(e){}
 genBg();document.querySelectorAll('.ov').forEach(o=>o.hidden=true);outl=!mobile();$('#toasts').innerHTML='';render();
 log(`Desafío semanal «${wk.r.n}»: ${wk.r.d}`,'g');render()}
function weeklyEnd(){if(!G.opt.weekly||G.weeklyRec)return;G.weeklyRec=true;const wk=weekly();if(wk.key!==G.opt.weekly)return;
 const sc=score(0).tot,rec=Object.assign({key:wk.key,best:0,won:false,played:1},wk.rec);rec.best=Math.max(rec.best,sc);rec.won=rec.won||G.over==='win';
 try{localStorage.setItem(WEEKKEY,JSON.stringify(rec))}catch(e){}save()}
function openAch(){const got=achGot(),wk=weekly(),r=RACES[wk.race],n=ACH.filter(a=>got[a.k]).length;
 const fmtD=ts=>new Date(ts).toLocaleDateString(LANG==='es'?'es-ES':LANG,{day:'numeric',month:'short',year:'numeric'});
 $('#achb').innerHTML=`<div class="wkly"><div><small>Desafío de la semana ${wk.w} · cambia cada lunes</small><b>${wk.r.n}</b><p><span>${wk.r.d}</span> <span>Juegas con</span> <span style="color:${r.col}">${r.emp}</span>; <span>la galaxia es la misma para todos esta semana.</span></p>
  <p class="note">${wk.rec?`Partidas: ${wk.rec.played||0} · mejor puntuación: ${wk.rec.best||'—'}${wk.rec.won?' · ¡ganado!':''}`:'Aún no lo has jugado.'}</p></div><button class="pri" id="achw">Jugar el desafío</button></div>
  <h3>Logros · ${n} de ${ACH.length} conseguidos</h3><div class="achl">${ACH.map(a=>`<div class="ach${got[a.k]?' on':''}"><b><i>${got[a.k]?'★':'☆'}</i> <span>${a.n}</span></b><span>${a.d}</span>${got[a.k]?`<small>${fmtD(got[a.k])}</small>`:''}</div>`).join('')}</div>`;
 $('#achw').onclick=startWeekly;document.querySelectorAll('.ov').forEach(o=>{if(o.id!=='titlec')o.hidden=true});$('#achc').hidden=false}

/* ---------- tutorial guiado ---------- */
const TUTOKEY='imperios-vacio-tutorial';
const tutoDone=()=>{try{return localStorage.getItem(TUTOKEY)==='1'}catch(e){return true}};
let tuto=null;

const myType=k=>myS().find(s=>s.type===k);
// cada paso: texto, elementos a resaltar (el primero visible) y condición para avanzar solo (sin ella, botón Siguiente)
const tgP=()=>G&&G.tuto?P(G.tuto.target):null;
const TUTO=[
 {t:'Bienvenida',d:()=>`Esta es una galaxia de práctica: pequeña, sin piratas ni sorpresas. Diriges ${empA(0)} desde ${homeP()?homeP().name:'tu mundo natal'}. Empiezas viendo el interior de tu sistema estelar: tu planeta, sus vecinos y los objetos que lo rodean. Tu partida real queda guardada aparte y no se toca.`,hl:[]},
 {t:'Tu mundo natal',d:()=>`Selecciona ${homeP().name} en la lista o tocándolo en el mapa.`,hl:()=>[`#ol [data-sp="${homeP().id}"]`,'#mtog'],ok:()=>sel&&sel.k==='p'&&sel.id===homeP().id},
 {t:'El panel del planeta',d:()=>'Se divide en pestañas: Resumen (población, impuestos, mineral), Edificios, Astillero y Más (superficie y proyectos). Pasa el ratón por cualquier cifra o botón para ver su detalle y su coste.',hl:['#pane .ptabs'],tab:'res'},
 {t:'Construye',d:()=>'Las minas dan mineral, las fábricas créditos y los laboratorios ciencia. Cada tarjeta muestra cuánto gana la siguiente y su coste con el icono de cada recurso (en rojo, lo que te falta). Construye dos edificios cualesquiera.',hl:['#pane .tiles'],tab:'edi',start:()=>({n:homeP().mines+homeP().fac+homeP().labs}),ok:s=>homeP().mines+homeP().fac+homeP().labs>=s.n+2},
 {t:'Astillero',d:()=>`En la pestaña Astillero cada nave indica para qué sirve, su daño, casco, velocidad, coste y mantenimiento. Más adelante podrás crear tus propias naves de guerra con el Diseñador (tecla ${kn('dsg')}). Construye un Explorador.`,hl:['#pane .shl'],tab:'ast',start:()=>({n:myS().length}),ok:s=>myS().length>s.n},
 {t:'La barra superior',d:()=>'Pasa el ratón sobre tus créditos: verás de dónde vienen y en qué se gastan. Lo mismo con ciencia, mineral, población y flota.',hl:['#res [data-tt="cr"]','#res']},
 {t:'Investiga',d:()=>'Abre la ciencia en la barra superior y elige una tecnología abierta en cada rama. Las tres investigan a la vez. Si quieres llegar a una lejana, púlsala y elige «Investigar hasta aquí».',hl:['#res [data-v="sci"]'],ok:()=>view==='sci'},
 {t:'Coloniza',d:()=>`Selecciona el colonizador (ya lleva colonos) y haz clic derecho sobre ${tgP()?tgP().name:'el planeta marcado'}, el mundo templado de tu sistema, para enviarlo (en el móvil, tócalo y elige «Mover nave aquí»). La vista Clima del mapa muestra la habitabilidad.`,hl:()=>{const c=myType('col');return c?[`#ol [data-ss="${c.id}"]`,'#mtog','#lens [data-lens="hab"]']:[]},ok:()=>{const c=myType('col');return !c||c.dest!=null||myP().length>1}},
 {t:'Fin del turno',d:()=>`Cuando hayas dado tus órdenes, pasa el turno (también con la tecla ${kn('end')}). Tus naves se mueven y verás cuántos turnos les faltan.`,hl:['#endb'],start:()=>({t:G.turn}),ok:s=>G.turn>s.t},
 {t:'Funda la colonia',d:()=>`Pasa turnos hasta que el colonizador llegue a ${tgP()?tgP().name:'su destino'}. Entonces selecciónalo y usa «Colonizar»: tú eliges cuántos colonos dejas; el resto sigue a bordo para otra colonia.`,hl:['#pane .xfer','#pane [data-a="un"]','#endb'],ok:()=>myP().length>1},
 {t:'Explora',d:()=>'Selecciona el explorador y activa su exploración automática: descubrirá planetas y anomalías por su cuenta.',hl:()=>{const e=myType('exp');return e?[`#pane [data-a="autoexp"]`,`#ol [data-ss="${e.id}"]`,'#mtog']:[]},ok:()=>{const e=myType('exp');return !e||e.auto||e.dest!=null}},
 {t:'La galaxia',d:()=>`Pulsa «Vista galáctica» (o la tecla ${kn('map')}) para ver la galaxia entera. Allí, haz clic en una estrella para entrar en su sistema; ${kn('map')} o Esc te devuelven fuera. Tu explorador irá revelando los sistemas cercanos.`,hl:['#sysbar [data-a="galaxy"]'],ok:()=>SYSM==null},
 {t:'Avisos',d:()=>'Aquí aparece lo que necesita tu atención: naves sin órdenes, enemigos cerca, astilleros libres… Tócalos para ir directamente.',hl:['#al']},
 {t:'Avance automático',d:()=>'Con Auto los turnos pasan solos hasta que ocurre algo importante. Con el botón de ajustes eliges la velocidad y qué lo detiene.',hl:['#autow']},
 {t:'Diplomacia y victoria',d:()=>'En Diplomacia tratas con los imperios que conozcas; en la puntuación ves tu puesto y cómo ganar. En Opciones puedes cambiar el idioma y las teclas, y en Ayuda tienes el resumen de todas las reglas. ¡Suerte, comandante!',hl:['#res [data-v="dip"]','#res [data-v="vic"]']}];
function startTuto(){tuto={i:0,s:null};document.querySelectorAll('.ov').forEach(o=>{if(o.id==='help')o.hidden=true});enterTuto();render()}
function enterTuto(){const st=TUTO[tuto.i];tuto.s=st.start?st.start():null;tuto.sc=false;
 if(st.tab&&view==='sel'&&sel&&sel.k==='p'&&plTab!==st.tab){plTab=st.tab;setTimeout(render,0)}}
function endTuto(done){tuto=null;if(done)unlockAch('tuto');try{localStorage.setItem(TUTOKEY,'1')}catch(e){}$('#tuto').hidden=true;$('#tuhl').hidden=true;if(done)playSfx('col')}
function finTuto(){unlockAch('tuto');try{localStorage.setItem(TUTOKEY,'1')}catch(e){}playSfx('col');if(isTuto()){tuto.fin=true;tutoTick()}else endTuto(true)}
function tutoTick(){const box=$('#tuto'),hl=$('#tuhl');if(!box)return;if(!tuto||!G||G.over){box.hidden=true;hl.hidden=true;return}
 if(tuto.fin){box.hidden=false;hl.hidden=true;box.innerHTML=`<b>¡Tutorial completado!</b><p>Ya sabes construir, investigar, colonizar y moverte por la galaxia. Puedes seguir jugando aquí para practicar o volver al menú y empezar tu partida.</p><div class="btns"><button data-tu="stay">Seguir practicando</button><button class="pri" data-tu="exit">Volver al menú</button></div>`;return}
 let st=TUTO[tuto.i];
 while(st.ok&&st.ok(tuto.s||{})){if(++tuto.i>=TUTO.length){finTuto();return}enterTuto();st=TUTO[tuto.i]}
 box.hidden=false;
 box.innerHTML=`<div class="tuh"><small>Tutorial · ${tuto.i+1}/${TUTO.length}</small><button data-tu="skip">${isTuto()?'Salir':'Saltar'}</button></div><b>${st.t}</b><p>${st.d()}</p>${st.ok?'<p class="note">Se avanza solo cuando lo hagas.</p>':''}<div class="btns">${tuto.i?'<button data-tu="prev">Atrás</button>':''}${st.ok?'':`<button class="pri" data-tu="next">${tuto.i===TUTO.length-1?'Terminar':'Siguiente'}</button>`}</div>`;
 placeTuto()}
function placeTuto(){const hl=$('#tuhl');if(!tuto){hl.hidden=true;return}const st=TUTO[tuto.i],sels=typeof st.hl==='function'?st.hl():st.hl;
 // el primer elemento visible y no tapado por otro (en el móvil el panel cubre la lista)
 const box=$('#tuto'),seen=e=>{if(!e||e.offsetParent===null||!e.getClientRects().length)return false;
  if(!tuto.sc&&e.closest('#side,#cmd,#ol')){e.scrollIntoView({block:'nearest'});}
  const r=e.getBoundingClientRect(),x=Math.min(innerWidth-2,Math.max(1,r.left+r.width/2)),y=Math.min(innerHeight-2,Math.max(1,r.top+Math.min(r.height/2,20)));
  box.style.pointerEvents='none';const t=document.elementFromPoint(x,y);box.style.pointerEvents='';return !!t&&(e.contains(t)||t.contains(e))};
 const el=sels.map(s=>document.querySelector(s)).find(seen);tuto.sc=true;
 if(!el){hl.hidden=true;return}const r=el.getBoundingClientRect(),cl=el.closest('#side,#cmd,#outl'),c=cl?cl.getBoundingClientRect():{top:0,bottom:innerHeight,left:0,right:innerWidth};
 const t=Math.max(r.top,c.top)-5,b=Math.min(r.bottom,c.bottom)+5,l=Math.max(r.left,c.left)-5,rt=Math.min(r.right,c.right)+5;
 if(b-t<12){hl.hidden=true;return}
 Object.assign(hl.style,{left:l+'px',top:t+'px',width:rt-l+'px',height:b-t+'px'});hl.hidden=false}
$('#tuto').addEventListener('click',e=>{const b=e.target.closest('[data-tu]');if(!b||!tuto)return;const k=b.dataset.tu;
 if(k==='exit'){endTuto(false);leaveTutorial();return}
 if(k==='stay'){endTuto(false);render();return}
 if(k==='skip'){if(isTuto()){endTuto(false);leaveTutorial()}else endTuto(false)}
 else if(k==='prev'){tuto.i=Math.max(0,tuto.i-1);enterTuto()}
 else if(k==='next'){if(++tuto.i>=TUTO.length){finTuto();return}enterTuto()}
 playSfx('click');tutoTick()});
addEventListener('resize',()=>tuto&&placeTuto());document.addEventListener('scroll',()=>tuto&&placeTuto(),true);
// el tutorial usa su propia partida: la tuya queda intacta en su ranura
function startTutorial(){if(G&&!isTuto())save();setAuto(false);tuto=null;newTutorial();startCam(home());plTab='res';genBg();document.querySelectorAll('.ov').forEach(o=>o.hidden=true);outl=!mobile();$('#toasts').innerHTML='';startTuto()}
function leaveTutorial(){tuto=null;$('#tuto').hidden=true;$('#tuhl').hidden=true;G=loadGame();if(G){initMeta();for(const x of G.ships){if(x.cap===undefined)x.cap=null}genBg();startCam(home());updVis();render()}showTitle()}
$('#ttut').onclick=startTutorial;$('#ttuto').onclick=()=>{$('#help').hidden=true;startTutorial()};

/* ---------- avance automático ---------- */
const AUTOKEY='imperios-vacio-auto',ASPD=[[2000,'1×'],[1000,'2×'],[500,'4×']];
const APAUSE={comb:['Combates en los que participas',1],thr:['Naves enemigas cerca de tus planetas',1],idle:['Naves que se quedan sin órdenes',1],col:['Un planeta listo para colonizar',1],res:['Hay que elegir investigación',1],yard:['Astilleros libres',0]};
const auto={on:false,spd:0,p:{}};
try{const d=JSON.parse(localStorage.getItem(AUTOKEY));if(d){auto.spd=d.spd|0;auto.p=d.p||{}}}catch(e){}
auto.spd=Math.min(ASPD.length-1,Math.max(0,auto.spd));for(const k in APAUSE)if(typeof auto.p[k]!=='boolean')auto.p[k]=!!APAUSE[k][1];
const saveAuto=()=>{try{localStorage.setItem(AUTOKEY,JSON.stringify({spd:auto.spd,p:auto.p}))}catch(e){}};
let autoT=null,autoSnap=null,autoHot=null,autoWhy='',autoSes=null,digestInfo=null;
function clearDigest(){digestInfo=null;renderDigest()}
function renderDigest(){const box=$('#digest');if(!box)return;if(!digestInfo||auto.on||!G||G.over){box.hidden=true;return}
 const d=digestInfo,sg=v=>(v>=0?'+':'−')+fmt(Math.abs(v));
 box.hidden=false;
 box.innerHTML=`<h4><span>Informe de mando · T${d.t0} → T${d.t1}</span><button class="nx" data-a="digclose" aria-label="Cerrar">×</button></h4>
  <p class="dsub">${escH(d.why)}</p>
  <div class="kv"><div><small>Tesoro</small><b class="${d.dCr>=0?'good':'bad'}">${sg(d.dCr)} cr</b></div><div><small>Población</small><b class="${d.dPop>=0?'good':''}">${sg(d.dPop)}k</b></div><div><small>Colonias</small><b>${d.dPl>=0?'+'+d.dPl:d.dPl}</b></div><div><small>Ciencia</small><b>+${d.dSci} nv.</b></div></div>
  <p class="note" style="margin:7px 0 8px">Gobernadores: <b>${d.govBld}</b> edificio(s)${d.govPrj?` y <b>${d.govPrj}</b> proyecto(s)`:''} · Mercado auto: <b>${sg(d.mktCr)} cr</b>.</p>
  <div class="btns"><button class="pri" data-a="digclose">Entendido</button><button data-a="digemp">Sectores</button><button data-a="diglog">Diario</button></div>`}
// avisos activos con los elementos de cada uno, para detectar los nuevos
const alertSnap=()=>{const m={};for(const a of getAlerts())m[a.k]=new Set((a.list||['*']).map(o=>o&&o.id!=null?o.id:o));return m};
function renderAuto(){const b=$('#autob');if(!b)return;const off=!G||!!G.over;
 b.innerHTML=ico(auto.on?'pause':'play')+`<span>${auto.on?'Pausa':'Auto'}</span>`;b.setAttribute('aria-pressed',auto.on);b.setAttribute('aria-label',auto.on?'Pausar el avance automático':'Avance automático');
 b.title=auto.on?'Pausar el avance automático (Intro)':(autoWhy?`Detenido: ${autoWhy}. `:'')+'Avanzar turnos solo (Intro)';
 const sp=$('#autos');sp.textContent=ASPD[auto.spd][1];sp.title=`Velocidad: un turno cada ${String(ASPD[auto.spd][0]/1000).replace('.',',')} s`;sp.setAttribute('aria-label',sp.title);
 b.disabled=sp.disabled=off;$('#endw').classList.toggle('run',auto.on)}
function setAuto(on,why,hot){const was=auto.on;auto.on=!!on&&!!G&&!G.over;clearTimeout(autoT);autoT=null;
 if(auto.on){autoWhy='';autoHot=null;digestInfo=null;autoSnap=alertSnap();
  autoSes={t0:G.turn,cr0:G.f[0].cr,pop0:myP().reduce((a,p)=>a+p.pop,0),pl0:myP().length,sci0:techSum(0),govBld:0,govPrj:0,mktCr:0};
  schedule()}
 else{autoWhy=why||'';if(hot)autoHot=hot;
  if(was&&autoSes&&G&&!G.over&&G.turn-autoSes.t0>=4){
   digestInfo={t0:autoSes.t0,t1:G.turn,why:why||'Pausa manual',dCr:Math.round(G.f[0].cr-autoSes.cr0),dPop:Math.round(myP().reduce((a,p)=>a+p.pop,0)-autoSes.pop0),dPl:myP().length-autoSes.pl0,dSci:techSum(0)-autoSes.sci0,govBld:autoSes.govBld,govPrj:autoSes.govPrj,mktCr:Math.round(autoSes.mktCr)}}
  autoSes=null}
 if(G){renderAlerts();renderDigest()}renderAuto()}
const schedule=()=>{clearTimeout(autoT);autoT=setTimeout(autoTick,ASPD[auto.spd][0])};
function autoTick(){if(!auto.on)return;
 if(!G||G.over||!$('#titlec').hidden||!$('#racec').hidden||!$('#endc').hidden){setAuto(false);return}
 if(evActive){setAuto(false,'un suceso espera tu decisión');return}
 // con otra ventana abierta o el menú contextual espera sin avanzar (en segunda pantalla sigue aunque cambies de pestaña)
 if([...document.querySelectorAll('.ov')].some(o=>!o.hidden)||!$('#ctx').hidden){schedule();return}
 nextTurn()}
function nextTurn(){if(!G||G.over)return;if(evActive){setEvFold(false);return}const from=new Map(lastPos),mark=G.log[0];
 playSfx('turn');fxHold=performance.now()+(auto.on?Math.min(480,ASPD[auto.spd][0]*.45):GLIDE_T*.85);endTurn();fxHold=0;
 if(autoSes){if(G.govTurn){autoSes.govBld+=G.govTurn.bld||0;autoSes.govPrj+=G.govTurn.prj||0}autoSes.mktCr+=(G.f[0].mktAutoCr||0)}
 startGlide(from);if(!auto.on)return;
 if(G.over){setAuto(false);return}
 if(evActive||!$('#evc').hidden){setAuto(false,'un suceso espera tu decisión');return}
 const mi=mark?G.log.indexOf(mark):-1,fresh=mi<0?G.log:G.log.slice(0,mi);
 const fight=auto.p.comb&&fresh.find(l=>/^Batalla en /.test(l.m));
 if(fight){setAuto(false,fight.m.replace(/\.$/,''));return}
 const now=alertSnap(),al=getAlerts();
 for(const k in now){const pk=k;if(!auto.p[pk])continue;const old=autoSnap[k];
  if(!old||[...now[k]].some(x=>!old.has(x))){setAuto(false,al.find(a=>a.k===k).t,k);return}}
 autoSnap=now;schedule()}
$('#autob').onclick=()=>setAuto(!auto.on);
$('#autos').onclick=()=>{auto.spd=(auto.spd+1)%ASPD.length;saveAuto();renderAuto();if(auto.on)schedule()};
function renderAutoOpts(){const isWork=!auto.p.idle&&!auto.p.col&&!auto.p.yard&&auto.p.res&&auto.p.comb;
 $('#autol').innerHTML=`<div class="seg" style="margin-bottom:8px"><button data-apreset="work" aria-pressed="${isWork}">Modo segunda pantalla<small>solo decisiones clave y amenazas</small></button><button data-apreset="all" aria-pressed="${!isWork&&auto.p.idle&&auto.p.col}">Atención completa<small>pausa también en naves libres</small></button></div>`+
  Object.entries(APAUSE).map(([k,[n]])=>`<button class="vt" data-ap="${k}" aria-pressed="${auto.p[k]}"><b>${n}</b></button>`).join('');
 $('#autov').innerHTML=ASPD.map(([ms,n],i)=>`<button data-as="${i}" aria-pressed="${auto.spd===i}">${n} <small>${String(ms/1000).replace('.',',')} s</small></button>`).join('')}
$('#autoo').onclick=()=>{renderAutoOpts();$('#autoc').hidden=false};
$('#autoc').addEventListener('click',e=>{const pr=e.target.closest('[data-apreset]');
 if(pr){const w=pr.dataset.apreset==='work';Object.assign(auto.p,{comb:true,thr:true,res:true,idle:!w,col:!w,yard:false});saveAuto();renderAutoOpts();return}
 const b=e.target.closest('[data-ap]');if(b){auto.p[b.dataset.ap]=!auto.p[b.dataset.ap];saveAuto();renderAutoOpts();return}
 const s=e.target.closest('[data-as]');if(s){auto.spd=+s.dataset.as;saveAuto();renderAutoOpts();renderAuto();if(auto.on)schedule()}});
// las naves se deslizan desde donde estaban hasta su nueva posición
const lastPos=new Map();let GLIDE_T=1100;let glide=null;
const glideK=()=>{if(!glide)return 1;const t=Math.min(1,(performance.now()-glide.t0)/glide.dur);return t*t*(3-2*t)};
function gw(s){const k=glideK(),f=k<1&&glide.from.get(s.id);return f?[f[0]+(s.x-f[0])*k,f[1]+(s.y-f[1])*k]:[s.x,s.y]}
function startGlide(from){if(!from.size||!GLIDE_T||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 glide={t0:performance.now(),dur:auto.on?Math.min(600,ASPD[auto.spd][0]*.55):GLIDE_T,from};
 const step=()=>{if(!glide)return;if(performance.now()-glide.t0>=glide.dur)glide=null;draw();if(glide)requestAnimationFrame(step)};requestAnimationFrame(step)}
$('#bhelp').onclick=openHelp;$('#bmenu').onclick=showTitle;$('#bnew2').onclick=openSetup;$('#bcont2').onclick=()=>{if(G.over!=='win')return;G.over=null;G.endless=true;$('#endc').hidden=true;log('Sigues jugando tras la victoria: ya no hay más condiciones de victoria, pero tu imperio aún puede caer.','g');save();render()};$('#bmenu2').onclick=showTitle;
$('#mtog').onclick=()=>{outl=!outl;render()};
const ANOMART=`<svg class="evart" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="eg" cx=".35" cy=".35"><stop offset="0" stop-color="#cfe9ff"/><stop offset="1" stop-color="#26304e"/></radialGradient></defs><circle cx="60" cy="60" r="56" fill="none" stroke="var(--ac)" stroke-dasharray="3 6" opacity=".6"/><circle cx="60" cy="60" r="32" fill="url(#eg)"/><ellipse cx="60" cy="60" rx="50" ry="12" fill="none" stroke="var(--ac)" stroke-width="2" transform="rotate(-18 60 60)"/><circle cx="102" cy="44" r="4" fill="var(--ac)"/></svg>`;
const evCtx=e=>({e,o:e.o,p:e.p!=null?P(e.p):null,s:e.s!=null?G.ships.find(x=>x.id===e.s)||null:null});
let evActive=false,evFold=false,evPid=null;
function setEvFold(on){if(!evActive){$('#evc').hidden=true;$('#evdock').hidden=true;evFold=false;return}
 evFold=!!on;$('#evc').hidden=evFold;$('#evdock').hidden=!evFold;
 if(!evFold)$('#evo button:not(:disabled)')?.focus()}
function focusEvPlanet(){if(evPid==null)return;const pl=P(evPid);if(!pl)return;setEvFold(true);center(pl);sel={k:'p',id:pl.id};view='sel';playSfx('click');render()}
function syncEvBar(title,p,isDip){evPid=p?p.id:null;
 $('#evtag').textContent=p?`Suceso · ${p.name}`:isDip?'Comunicación':'Suceso';
 const bGo=$('#evgo'),dGo=$('#evdk-go');bGo.hidden=!p;dGo.hidden=!p;
 if(p){bGo.textContent=`Ir a ${p.name}`;dGo.textContent=p.name}
 $('#evdk-t').textContent=title;$('#evdk-s').textContent=p?`Planeta ${p.name} · haz clic para responder`:'Suceso pendiente · haz clic para responder'}
function showEvent(){const box=$('#evc');let e=G.events[0];
 while(e&&e.k&&(!EV[e.k]||(e.o!=null&&!G.f[e.o].alive)||(e.foe!=null&&!G.f[e.foe].alive))){G.events.shift();e=G.events[0]}
 if(!e){evActive=false;evFold=false;evPid=null;box.hidden=true;$('#evdock').hidden=true;return}
 const wasOpen=evActive;evActive=true;evFold=false;$('#evdock').hidden=true;
 if(!e.k){$('#evart').innerHTML=ANOMART;$('#evt').textContent=e.t;$('#evd').textContent=e.d;$('#evo').innerHTML=`<p class="res"></p><button class="pri" data-ev="old">Continuar</button>`;$('#evo .res').textContent=e.r;syncEvBar(e.t,e.p!=null?P(e.p):null,false);box.hidden=false;return}
 const E=EV[e.k],c=evCtx(e),eak=(typeof SUC!=='undefined'&&SUC[e.k]?.img)||EVART[e.k],title=typeof E.t==='function'?E.t(c):E.t;
 $('#evart').innerHTML=E.art==='dip'&&e.o>0?leadEv(e):E.art==='dip'?`<div class="evdip" style="--c:${col(e.o)}">${portrait(G.f[e.o].race,92)}<div class="evdn"><b>${RC(e.o).emp}</b><small>${RC(e.o).lead} · ${PERS[RC(e.o).pers].n}</small></div></div>`:E.corp?coArt():E.prec?preArt():E.mid?sitArt(E.mid):E.meg?megEvArt(c):eak&&hasArt(eak)?`<div class="evban"><img src="${ART[eak]}" alt=""></div>`:c.p?`<div class="evp">${planetSvg(c.p,104)}</div>`:ANOMART;
 $('#evt').textContent=title;$('#evd').textContent=typeof E.d==='function'?E.d(c):E.d;
 syncEvBar(title,c.p,E.art==='dip');
 $('#evo').innerHTML=E.o.map((o,i)=>{const ok=!o.ok||o.ok(c),l=typeof o.l==='function'?o.l(c):o.l,h=typeof o.h==='function'?o.h(c):o.h;return `<button class="opt" data-ev="${i}" ${ok?'':'disabled'}><b>${l}</b>${h?`<small>${h}</small>`:''}</button>`}).join('');
 if(!wasOpen)playSfx('alert');
 box.hidden=false;leadSync();$('#evo button:not(:disabled)')?.focus()}
$('#evmin').onclick=()=>{playSfx('click');setEvFold(true)};
$('#evgo').onclick=focusEvPlanet;
$('#evdk-go').onclick=focusEvPlanet;
$('#evdk-open').onclick=()=>{playSfx('click');setEvFold(false)};
$('#evdt').onclick=()=>{playSfx('click');setEvFold(false)};
$('#evo').addEventListener('click',ev=>{const b=ev.target.closest('[data-ev]');if(!b||b.disabled)return;const v=b.dataset.ev;
 if(v==='old'){G.events.shift();save();showEvent();render();return}
 if(v==='next'){showEvent();render();return}
 const e=G.events[0];if(!e)return;const c=evCtx(e),was=e.o>0?leadSnap(e.o):null,res=EV[e.k].o[+v].f(c);if(was)leadEvEnd(e.o,was);G.events.shift();G.stats.ev++;checkMissions();pruneSel();save();
 $('#evo').innerHTML=`<p class="res"></p><button class="pri" data-ev="next">Continuar</button>`;$('#evo .res').textContent=res;$('#evo button').focus();render()});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{b.closest('.ov').hidden=true});
$('#batc').addEventListener('click',e=>{const v=e.target.closest('[data-bat3d]');if(v){open3D(+v.dataset.bat3d);return}const c=e.target.closest('[data-close]');if(c){$('#batc').hidden=true;return}
 const g=e.target.closest('[data-batgo]');if(g){$('#batc').hidden=true;const pl=P(+g.dataset.batgo);center(pl);sel={k:'p',id:pl.id};view='sel';render()}});
let findFilter='all';
function openFind(){if(!G)return;setAuto(false);findFilter='all';$('#findc').hidden=false;const inp=$('#findi');inp.value='';
 document.querySelectorAll('#findf button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ff==='all'));renderFind('');inp.focus()}
function renderFind(q){const s=String(q||'').trim().toLowerCase(),res=[];
 if(findFilter!=='ship')for(const p of G.planets){const kn=p.owner===0||!!G.known[p.id];if(!kn&&!sysKnown(p.sys))continue;
  const isLeg=kn&&typeof LEG_FEATS!=='undefined'&&(p.feats||[]).some(fk=>LEG_FEATS.has(fk));
  if(findFilter==='leg'&&!isLeg)continue;
  if(findFilter==='my'&&p.owner!==0)continue;
  const tags=[p.name,kn?PTYPES[p.ptype].n:'sin explorar',kn?knownFeats(p).map(k=>PFEATS[k].n).join(' '):'',isLeg?'legendario':'',p.owner===0&&p.spec?SPECS[p.spec].n:'',p.megaDone?MEGAS[p.megaDone].n:'',kn&&p.wc?WCLS[p.wc].n:''].join(' ').toLowerCase();
  if(!s||tags.includes(s)){const sub=(isLeg?'★ Legendario · ':'')+(!kn?'Sin explorar':p.owner===0?`${PTYPES[p.ptype].n} · tuyo · ${fmt(p.pop)}k`:p.owner>0?`${PTYPES[p.ptype].n} · ${emp(p.owner)}`:`${PTYPES[p.ptype].n} · ${isGas(p)?'gas':Math.round(hab(p,0)*100)+'% hab.'}`);
   res.push({k:'p',id:p.id,o:kn?p.owner:-1,name:p.name,sub,pri:isLeg?-.5:p.owner===0?0:kn?1:2})}}
 if(findFilter==='all'||findFilter==='ship')for(const sh of myS()){const tags=(sh.name+' '+T[sh.type].n+(sh.at!=null?' '+P(sh.at).name:'')).toLowerCase();
  if(!s||tags.includes(s))res.push({k:'s',id:sh.id,o:0,type:sh.type,name:sh.name,sub:`${T[sh.type].n} · ${sh.at!=null?P(sh.at).name:'en vuelo'}`,pri:0.5})}
 res.sort((a,b)=>a.pri-b.pri||a.name.localeCompare(b.name,'es'));
 $('#findl').innerHTML=res.slice(0,24).map(x=>`<button class="lr" data-fgo="${x.k}:${x.id}"><span style="display:flex;align-items:center;gap:8px">${x.k==='s'?shipSvg(x.type,col(0),18):dot(x.o)}<b>${x.name}</b></span><small>${x.sub}</small></button>`).join('')||'<p class="note">Sin resultados.</p>'}
$('#findi').addEventListener('input',e=>renderFind(e.target.value));
$('#findc').addEventListener('click',e=>{const ff=e.target.closest('[data-ff]');if(ff){findFilter=ff.dataset.ff;document.querySelectorAll('#findf button').forEach(b=>b.setAttribute('aria-pressed',b===ff));renderFind($('#findi').value);return}
 const g=e.target.closest('[data-fgo]');if(!g)return;
 const [k,id]=g.dataset.fgo.split(':');$('#findc').hidden=true;
 if(k==='p'){const pl=P(+id);center(pl);sel={k:'p',id:pl.id};view='sel'}
 else{const sh=G.ships.find(x=>x.id===+id);if(sh){center(sh);sel={k:'s',id:sh.id};view='sel'}}
 playSfx('click');render()});
document.addEventListener('contextmenu',e=>{const pill=e.target.closest&&e.target.closest('.npill');if(!pill||!G)return;
 e.preventDefault();const bx=pill.querySelector('[data-nfx]');if(bx){G.notifs=(G.notifs||[]).filter(n=>n.id!==+bx.dataset.nfx);save();renderNotifs()}});
document.addEventListener('click',e=>{if(!G)return;if(!e.target.closest('#ctx')&&e.target!==cv)closeCtx();
 const t=e.target.closest('[data-a],[data-sp],[data-ss],[data-sg],[data-fold],[data-cf],[data-v],[data-nav],[data-al],[data-p],[data-bat],[data-lens],[data-sort],[data-dtab],[data-ptab],[data-ltab],[data-lfilt],[data-doctab],[data-ob],[data-nf],[data-nfx]');if(!t||t.disabled||t.tagName==='INPUT'||t.tagName==='SELECT'||t.closest('.ov'))return;const d=t.dataset;
 if(d.nfx!=null){G.notifs=(G.notifs||[]).filter(n=>n.id!==+d.nfx);playSfx('click');save();renderNotifs();return}
 if(d.nf!=null){const n=(G.notifs||[]).find(x=>x.id===+d.nf);G.notifs=(G.notifs||[]).filter(x=>x.id!==+d.nf);
  if(n&&n.tg){const g=n.tg;if(g.bat!=null){save();renderNotifs();openBattle(g.bat);return}if(g.p!=null){const pl=P(g.p);if(pl){center(pl);sel={k:'p',id:pl.id};view='sel'}}else if(g.v){view=g.v;if(g.dtab)dipTab=g.dtab;if(g.flt!=null)fltOpen(g.flt)}}
  playSfx('click');save();render();return}
 if(d.sp!=null){closeCtx();sel={k:'p',id:+d.sp};view='sel';if(t.closest('#outl,.list,.govlist'))center(P(+d.sp));if(t.closest('.sysnav')&&sysV())center(P(+d.sp));if(mobile()&&t.closest('#outl'))outl=false;playSfx('click');render()}
 else if(d.ss!=null){sel={k:'s',id:+d.ss};view='sel';const s=selShips()[0];if(s&&t.closest('#outl,.list'))center(s);if(mobile()&&t.closest('#outl'))outl=false;playSfx('click');render()}
 else if(d.sg!=null){const gids=d.sg.split(',').map(Number).filter(id=>G.ships.some(x=>x.id===id));if(gids.length){sel=gids.length===1?{k:'s',id:gids[0]}:{k:'g',ids:gids};view='sel';const s=selShips()[0];if(s)center(s);if(mobile()&&t.closest('#outl'))outl=false;playSfx('click');render()}}
 else if(d.ob!=null){sel={k:'o',id:+d.ob};view='sel';const S=SY(Math.floor(+d.ob/10));if(S&&SYSM!==S.id)openSys(S.id);playSfx('click');render()}
 else if(d.cf){cfold[d.cf]=!t.classList.contains('cf0');playSfx('click');renderSide()}
 else if(d.fold){fold[d.fold]=!fold[d.fold];playSfx('click');renderOutl()}
 else if(d.dtab){dipTab=d.dtab;playSfx('click');render()}
 else if(d.ptab){plTab=d.ptab;playSfx('click');render()}
 else if(d.ltab){logTab=d.ltab;playSfx('click');render()}
 else if(d.lfilt){logFilt=d.lfilt;playSfx('click');render()}
 else if(d.doctab){docTab=d.doctab;playSfx('click');render()}
 else if(!d.a&&(d.v||d.nav)){const nv=d.v||d.nav;view=view===nv?null:nv;playSfx('click');render()}
 else if(d.al){playSfx('click');alertAct(d.al)}
 else if(d.bat!=null){t.classList.contains('toast')&&t.remove();playSfx('click');openBattle(+d.bat)}
 else if(d.p!=null){const p=P(+d.p);center(p);sel={k:'p',id:p.id};view='sel';t.classList.contains('toast')&&t.remove();playSfx('click');render()}
 else if(d.lens){playSfx('click');pickLens(d.lens)}
 else if(d.sort){if(plSort.k===d.sort)plSort.dir*=-1;else{plSort.k=d.sort;plSort.dir=d.sort==='name'?1:-1}playSfx('click');render()}
 else act(d)});
const pane=$('#pane'),wrapEl=$('#wrap');
wrapEl.addEventListener('input',e=>{if(e.target.dataset.a==='logq'){logQ=e.target.value;const pos=e.target.selectionStart;renderSide();const inp=$('#logq');if(inp){inp.focus();inp.setSelectionRange(pos,pos)}return}const k=e.target.dataset.xf;if(k){const ss=selShips(),sh=ss.length===1?ss[0]:null;if(!sh||sh.at==null)return;const x=xf(sh);x[k]=+e.target.value;const lb=$('#xv-'+k);if(lb)lb.innerHTML=xvText(k,+e.target.value,sh,P(sh.at));const b=pane.querySelector('[data-a="un"]');if(b&&k==='col')b.textContent='Colonizar con '+e.target.value+'k';return}if(e.target.dataset.a!=='tax'||!sel)return;const p=P(sel.id);p.tax=+e.target.value;$('#taxh').textContent=`Impuestos ${p.tax} %`;$('#taxn').textContent=taxNote(p)});
wrapEl.addEventListener('change',e=>{const ds=e.target.dataset.dslot;if(ds&&DSG){const [k,i]=ds.split(':');DSG[k][+i]=e.target.value||null;const n=$('[data-dsn]');if(n)DSG.n=n.value;renderSide();return}
 if(e.target.dataset.leaderassign!=null){if(assignCivil(0,+e.target.dataset.leaderassign,e.target.value)){save();render()}return}
 if(e.target.dataset.gspec!=null){const pl=P(+e.target.dataset.gspec);if(pl&&pl.owner===0){pl.spec=e.target.value||null;playSfx('click');save();render()}return}
 if(e.target.dataset.mka){const [mk,mf]=e.target.dataset.mka.split(':'),ma=ensureMktAuto(G.f[0]);if(ma[mk]){ma[mk][mf]=+e.target.value;ma[mk].st='';playSfx('click');save();render()}return}
 if(e.target.dataset.a==='tax'){save();render()}else if(e.target.dataset.a==='mktp'){mktPid=+e.target.value;render()}else if(e.target.dataset.a==='codoor')act({a:'codoor'})});
// tecla normalizada: la reasignación usa e.key en minúsculas
const normK=e=>e.key===' '||e.key==='Spacebar'?' ':e.key.toLowerCase();
document.addEventListener('keydown',e=>{
 if(keyCap){e.preventDefault();e.stopPropagation();const k=normK(e);
  if(k==='escape'){keyCap=null;renderOpts();return}
  if(['shift','control','alt','meta','capslock','contextmenu'].includes(k))return;
  const prev=keyAct(k);if(prev&&prev!==keyCap)KEYS[prev]=KEYS[keyCap];KEYS[keyCap]=k;keyCap=null;saveKeys();renderOpts();if(G)render();return}
 if(!G)return;const open=[...document.querySelectorAll('.ov')].filter(o=>!o.hidden);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){if(!open.length||open[0].id==='findc'){e.preventDefault();openFind()}return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.shiftKey){if(!open.length&&e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA'&&canUndoMove()){e.preventDefault();undoMove()}return}
 if(e.key==='Escape'){if(open.length){if(open.some(o=>o.id==='evc')){setEvFold(true);return}open.forEach(o=>{if(o.id!=='racec'&&o.id!=='titlec')o.hidden=true})}else{closeCtx();if(!sel&&SYSM!=null){leaveSys();return}sel=null;view=null;render()}return}
 if(open.length||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||e.target.tagName==='SELECT'||e.ctrlKey||e.metaKey||e.altKey)return;
 const k=normK(e),step=80/cam.z,ae=document.activeElement,free=ae===document.body||ae===cv;
 const a=keyAct(k)||{arrowleft:'left',arrowright:'right',arrowup:'up',arrowdown:'down'}[k]||(k==='='&&KEYS.zin==='+'?'zin':null);if(!a)return;
 const PAN={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[a];
 if(PAN){e.preventDefault();cam.x+=PAN[0]*step;cam.y+=PAN[1]*step;clampSys();closeCtx();draw();drawMini();return}
 if(a==='end'){if(free||ae===$('#endb')){e.preventDefault();nextTurn()}return}
 if(a==='auto'){if(free){e.preventDefault();setAuto(!auto.on)}return}
 if(k==='tab'||k===' '||k==='enter'){if(!free)return;e.preventDefault()}
 if(a==='find'){e.preventDefault();openFind()}
 else if(a==='idle'){e.preventDefault();alertAct('idle')}
 else if(a==='map')toggleMap();
 else if(a==='zin')zoomAt(cw/2,ch/2,1.25);else if(a==='zout')zoomAt(cw/2,ch/2,.8);
 else if(a==='home'){center(home());draw();drawMini()}
 else if(a==='hold'){if(movers().length)act({a:'hold'})}
 else if(a==='opt')openOpts();
 else if(['sci','emp','log','dip','vic','doc','mkt','flt','dsg'].includes(a)){view=view===a?null:a;render()}
 else if(a[0]==='l'&&a.length===2)pickLens(LENS[+a[1]-1][0])});
// M: de un sistema a la galaxia y de la galaxia al sistema bajo el ratón, al seleccionado o al último abierto
function toggleMap(){if(SYSM!=null){leaveSys();return}
 const sid=hov&&hov.k==='sys'&&sysKnown(hov.id)?hov.id:sel&&sel.k==='p'&&sysKnown(P(sel.id).sys)?P(sel.id).sys:lastSys!=null?lastSys:home().sys;openSys(sid)}
/* ---------- panel de opciones ---------- */
let optTab='juego';
function openOpts(){keyCap=null;optTab=optTab||'juego';renderOpts();$('#optc').hidden=false}
function renderOpts(){const b=$('#optb');if(!b)return;
 $('#optt').innerHTML=[['juego','Juego'],['graf','Gráficos'],['acc','Accesibilidad'],['son','Sonido'],['ctl','Controles']].map(([k,n])=>`<button data-otab="${k}" aria-pressed="${optTab===k}">${n}</button>`).join('');
 const seg=(key,list)=>`<div class="seg">${list.map(([v,n,d])=>`<button data-oset="${key}" data-v="${v}" aria-pressed="${UOPT[key]===v}">${n}${d?`<small>${d}</small>`:''}</button>`).join('')}</div>`;
 const rng=(key,n)=>`<label class="orng"><span>${n}</span><input type="range" min="0" max="100" step="5" value="${Math.round(UOPT[key]*100)}" data-orng="${key}"><b>${Math.round(UOPT[key]*100)} %</b></label>`;
 let h='';
 if(optTab==='juego')h=`<h3 class="sub">Idioma del juego</h3><div class="seg langs" data-notr>${Object.entries(LANGS).map(([k,n])=>`<button data-lang="${k}" aria-pressed="${LANG===k}">${n}</button>`).join('')}</div>${LANG!=='es'?`<p class="note">La interfaz está traducida; algunos sucesos y textos largos siguen en español por ahora.</p>`:''}
  <h3 class="sub">Animación del fin del turno</h3>${seg('anim',[['rapida','Rápida','0,5 s'],['normal','Normal','1 s'],['lenta','Lenta','1,8 s'],['off','Sin animación','']])}
  <h3 class="sub">Desplazar el mapa con el borde de la pantalla</h3>${seg('edge',[[false,'No',''],[true,'Sí','al llevar el ratón al borde']])}
  <p class="note">El avance automático tiene su propia velocidad en el botón de ajustes junto a «Auto».</p>`;
 else if(optTab==='graf')h=`<h3 class="sub">Efectos visuales</h3>${seg('fx',[['alta','Altos','galaxia pintada, brillos y rutas animadas'],['baja','Bajos','más rápido en equipos modestos']])}
  <h3 class="sub">Modo del mapa automático</h3>${seg('alens',[[true,'Sí','cambia según lo que haces'],[false,'No','']])}
  <h3 class="sub">Minimapa</h3>${seg('mini',[[false,'No',''],[true,'Sí','la galaxia en pequeño, a la derecha']])}
  <h3 class="sub">Perspectiva del mapa</h3>${seg('incl',[[false,'Cenital','vista desde arriba'],[true,'Inclinada','la galaxia y los sistemas se ven en ángulo']])}
  <h3 class="sub">Nombres en el mapa galáctico</h3>${seg('labels',[['todas','Todos los sistemas explorados',''],['importantes','Solo los habitados','']])}`;
 else if(optTab==='acc')h=`<h3 class="sub">Tamaño del texto</h3>${seg('txt',[['normal','Normal','predeterminado'],['grande','Grande','+15 % más legible'],['xl','Muy grande','+30 % en paneles y botones']])}
  <h3 class="sub">Modo de alto contraste</h3>${seg('hc',[[false,'No',''],[true,'Sí','fondos más opacos, bordes y textos más claros']])}
  <h3 class="sub">Colores para daltónicos</h3>${seg('cb',[[false,'No','colores originales de cada especie'],[true,'Sí','paleta Okabe-Ito de alta distinción entre imperios']])}
  <p class="note">Los cambios se aplican al instante en el mapa, las gráficas y los paneles.</p>`;
 else if(optTab==='son')h=`<h3 class="sub">Volumen</h3>${rng('sfxV','Efectos')}${rng('musV','Música')}<p class="note">Los botones de la barra superior activan o silencian la música y los efectos.</p>`;
 else{h=`<p class="note">Pulsa una tecla para cambiarla y luego la nueva. <kbd>Esc</kbd> cancela. Si la tecla ya estaba en uso, las dos se intercambian. Las flechas siempre mueven el mapa.</p><div class="klist">`;
  for(const [a,n] of KACT){if(a==='g'){h+=`<h3 class="sub">${n}</h3>`;continue}
   h+=`<div class="krow"><span>${n}</span><button data-kb="${a}" class="${keyCap===a?'on':''}">${keyCap===a?'Pulsa una tecla…':keyLabel(KEYS[a])}</button></div>`}
  h+=`</div><button data-kreset>Restablecer teclas</button>`}
 b.innerHTML=h}
function applyOpts(){if(!(UOPT.anim in ANIMT))UOPT.anim='normal';GLIDE_T=ANIMT[UOPT.anim];
 document.documentElement.dataset.txt=UOPT.txt||'normal';
 document.documentElement.dataset.hc=UOPT.hc?'1':'';
 document.documentElement.dataset.mini=UOPT.mini?'1':'';
 for(const k in SHIPC)delete SHIPC[k];
 if(G){tKey='';render();draw();drawMini()}}
$('#optc').addEventListener('click',e=>{const t=e.target.closest('button,input');if(!t)return;
 if(t.dataset.otab){optTab=t.dataset.otab;keyCap=null;renderOpts();return}
 if(t.dataset.lang){if(t.dataset.lang===LANG)return;UOPT.lang=t.dataset.lang;saveOpts();if(G)save();try{sessionStorage.setItem('imperios-vacio-reabrir',G&&!$('#titlec').hidden?'':'opt')}catch(e){}location.reload();return}
 if(t.dataset.oset){const k=t.dataset.oset,v=t.dataset.v;UOPT[k]=v==='true'?true:v==='false'?false:v;saveOpts();applyOpts();renderOpts();playSfx('click');return}
 if(t.dataset.kb){keyCap=keyCap===t.dataset.kb?null:t.dataset.kb;renderOpts();return}
 if(t.hasAttribute('data-kreset')){KEYS=Object.assign({},KDEF);saveKeys();keyCap=null;renderOpts();if(G)render()}});
$('#optc').addEventListener('input',e=>{const k=e.target.dataset.orng;if(!k)return;UOPT[k]=+e.target.value/100;e.target.nextElementSibling.textContent=e.target.value+' %';saveOpts();if(k==='musV'&&musOn)startMusic()});
$('#optc').addEventListener('change',e=>{if(e.target.dataset.orng==='sfxV')playSfx('click')});
$('#bopt').innerHTML=ico('tune')+'<span>Opciones</span>';$('#bopt').onclick=openOpts;$('#bopt').title='Opciones (tecla '+kn('opt')+')';$('#topt').onclick=openOpts;applyOpts();
// desplazar con el borde de la pantalla
let edgeV=null,edgeRaf=0;
cv.addEventListener('pointermove',e=>{if(!UOPT.edge||e.pointerType!=='mouse'||!G)return;const q=pos(e),m=18,vx=q.x<m?-1:q.x>cw-m?1:0,vy=q.y<m?-1:q.y>ch-m?1:0;edgeV=vx||vy?[vx,vy]:null;
 if(edgeV&&!edgeRaf){const st=()=>{if(!edgeV||!UOPT.edge){edgeRaf=0;return}cam.x+=edgeV[0]*9/cam.z;cam.y+=edgeV[1]*9/cam.z;clampSys();draw();drawMini();edgeRaf=requestAnimationFrame(st)};edgeRaf=requestAnimationFrame(st)}});
cv.addEventListener('pointerleave',()=>{edgeV=null});
addEventListener('resize',()=>{if(G){if(!mobile()&&!outl)outl=true;render()}});

G=loadGame();
if(G){initMeta();for(const s of G.ships){if(s.cap===undefined)s.cap=null}genBg();startCam(home());updVis();render()}
/* ---------- web instalable: solo cuando se sirve por http(s), no al abrir el archivo directamente ---------- */
if(/^https?:$/.test(location.protocol)){
 for(const [rel,href] of [['manifest','manifest.webmanifest'],['apple-touch-icon','iconos/apple-touch-icon.png'],['icon','iconos/icono-192.png']]){const l=document.createElement('link');l.rel=rel;l.href=href;document.head.appendChild(l)}
 if('serviceWorker' in navigator&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
/* ---------- notas de parche ---------- */
const PATKEY='imperios-vacio-parche';
const patTx=o=>o[LANG]||o.es;
function fmtDate(d){try{return new Date(d+'T12:00:00').toLocaleDateString(LANG,{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}}
function openPatches(){$('#patb').innerHTML=PATCHES.map((p,i)=>`<div class="patv${i?'':' cur'}"><h3>${tr('Versión {0}').replace('{0}',p.v)} · ${escH(patTx(p.t))}</h3><p class="pd">${fmtDate(p.d)}</p><ul>${p.i.map(x=>`<li>${escH(patTx(x))}</li>`).join('')}</ul></div>`).join('');
 $('#patb').setAttribute('data-notr','');$('#patc').hidden=false;try{localStorage.setItem(PATKEY,PATCHES[0].v)}catch(e){}patBadge()}
function patBadge(){let seen='';try{seen=localStorage.getItem(PATKEY)||''}catch(e){}const d=$('#tpatchd');if(!d)return;const nv=seen!==PATCHES[0].v;
 d.textContent=nv?tr('Versión {0}').replace('{0}',PATCHES[0].v)+' · ★':tr('Versión {0}').replace('{0}',PATCHES[0].v);d.className=nv?'new':''}
$('#tpatch').onclick=openPatches;patBadge();
startI18n();
showTitle();
try{if(sessionStorage.getItem('imperios-vacio-reabrir')!=null){sessionStorage.removeItem('imperios-vacio-reabrir');openOpts()}}catch(e){}

/* ---------- tooltips enriquecidos: convierten cualquier title en un cuadro propio y muestran desgloses ---------- */
{const TT=$('#tt');let cur=null;
 const row=(a,b,c)=>`<div class="ttr"><span>${a}</span><b${c?` class="${c}"`:''}>${b}</b></div>`,sg=v=>(v<0?'−':'+')+fmt(Math.abs(v));
 const top=(arr,fn,f2,n=6)=>arr.map(p=>({p,v:fn(p)})).sort((a,b)=>b.v-a.v).slice(0,n).filter(x=>x.v>0).map(x=>row(x.p.name,f2(x.v))).join('');
 function ttTop(k){const f=G.f[0],mp=myP();
  if(k==='cr'){const pl=mp.reduce((a,p)=>a+income(p),0),tr=tradeNet(0).tot,mka=estMktAuto(0),gCnt=mp.filter(p=>p.gov).length;let st=0,sh=0,n=0;for(const x of G.ships){if(x.owner!==0)continue;if(isSta(x))st+=upkOf(x);else{sh+=upkOf(x);n++}}
   const cap=navCap(0),over=n>cap?sh*(n-cap)/n:0,net=pl+tr-st-over+mka+branchIncome(0)+corpCr(0)+debCr(0)-civilUpkeep(0);
   return `<h4>Créditos por turno</h4>${row('Impuestos y fábricas ('+mp.length+' planetas)',sg(pl))}${row('Comercio',sg(tr))}${row(tr('Sucursales comerciales'),sg(branchIncome(0)))}${corpAll().length?row(tr('Compañías'),sg(corpCr(0))):''}${debCr(0)?row(tr('Préstamos'),sg(debCr(0)),debCr(0)<0?'bad':'good'):''}${row(tr('Mantenimiento civil'),sg(-civilUpkeep(0)))}${mka?row('Comercio mensual auto.',sg(mka),mka>0?'good':'warn'):''}${row('Estaciones orbitales',sg(-st))}${row(`Flota sobre la capacidad (${n}/${cap})`,sg(-over),over>0?'bad':'')}<div class="ttr tot"><span>Neto</span><b class="${net<0?'bad':'good'}">${sg(net)}</b></div>${gCnt?row(`Reserva protegida (${gCnt} gob.)`,fmt(f.govRes??300)+' cr'):''}<h5>Mayores ingresos</h5>${top(mp,income,v=>sg(v))}<p class="ttn">Clic para abrir Imperio y sectores.</p>`}
  if(k==='sci'){const rates=scienceProduction(0),sp=empireSprawl(0);return `<h4>Investigación por turno</h4>${Object.keys(TECH).map(k=>row(TECH[k].n,sg(rates[k])+' · '+fmt(f.science.bank[k])+' '+tr('en reserva'))).join('')}${row(tr('Dispersión del Imperio'),fmt(sp.size))}${row(tr('Coste de investigación'),'+'+Math.round((sp.mult-1)*100)+' %')}<h5>Mayores laboratorios</h5>${top(mp,research,v=>sg(v))}`}

  if(k==='ore'){const ex=mp.reduce((a,p)=>a+oreProd(p),0);
   return `<h4>Mineral</h4>${row('Almacenado en tus planetas',fmt(mp.reduce((a,p)=>a+p.ore,0)))}${row('Extracción por turno',sg(ex))}${row('Ancho de banda logístico',`${Math.round(f.logUsed||0)}/${logCap(0)} min/t`)}${row('Veta restante total',fmt(mp.reduce((a,p)=>a+p.dOre,0)))}<h5>Mayores minas</h5>${top(mp,oreProd,v=>sg(v))}<p class="ttn">Los planetas conectados a tu red comercial comparten mineral automáticamente dentro de tu ancho de banda. Los cargueros en Logística automática amplían la red.</p>`}
  if(k==='cry'){const ds=mp.filter(p=>p.dCry>0);return `<h4>Cristal</h4>${row('En reserva',fmt(f.cry||0))}${row('Extracción por turno',sg(cryRate(0)))}${row('Precio actual en mercado',mktPrice('cry',false)+' cr/u')}${row('Veta restante en tus planetas',fmt(ds.reduce((a,p)=>a+p.dCry,0)))}<h5>Vetas propias</h5>${top(ds,p=>p.dCry,v=>fmt(v))||'<p class="ttn">Ninguno de tus planetas tiene veta.</p>'}<p class="ttn">Mineral estratégico para cruceros, destructores, acorazados y estaciones de nivel 3. Se extrae en planetas con veta, con Colectores en gigantes gaseosos, o en Diplomacia → Mercado.</p>`}
  if(k==='gas'){const ds=mp.filter(p=>p.dGas>0);return `<h4>Gas exótico</h4>${row('En reserva',fmt(f.gas||0))}${row('Extracción por turno',sg(gasRate(0)))}${row('Precio actual en mercado',mktPrice('gas',false)+' cr/u')}${row('Veta restante en tus planetas',fmt(ds.reduce((a,p)=>a+p.dGas,0)))}<h5>Vetas propias</h5>${top(ds,p=>p.dGas,v=>fmt(v))||'<p class="ttn">Ninguno de tus planetas tiene veta.</p>'}<p class="ttn">Recurso estratégico para destructores, acorazados, arcologías y megaproyectos. Se extrae en gigantes gaseosos, planetas con veta, nubes de deuterio o en Mercado.</p>`}
  if(k==='mo'){const ds=mp.filter(p=>p.dMo>0);return `<h4>Materia oscura</h4>${row('En reserva',fmt(f.mo||0))}${row('Extracción por turno',sg(moRate(0)))}${row('Precio actual en mercado',mktPrice('mo',false)+' cr/u')}${row('Veta restante en tus planetas',fmt(ds.reduce((a,p)=>a+p.dMo,0)))}<h5>Vetas propias</h5>${top(ds,p=>p.dMo,v=>fmt(v))||'<p class="ttn">Ninguno de tus planetas tiene veta.</p>'}<p class="ttn">Recurso muy raro para acorazados y megaproyectos avanzados. Se extrae en planetas con veta, microagujeros negros o en Mercado.</p>`}
  if(k==='pop')return `<h4>Población</h4>${row('Total',fmt(mp.reduce((a,p)=>a+p.pop,0))+'k')}${row('Capacidad máxima',fmt(mp.reduce((a,p)=>a+maxPop(p),0))+'k')}<h5>Mayores colonias</h5>${top(mp,p=>p.pop,v=>fmt(v)+'k')}`;
  if(k==='fleet'){const sh=myS().filter(x=>!isSta(x)),cap=navCap(0),by={};for(const x of sh)by[x.type]=(by[x.type]||0)+1;
   return `<h4>Planetas y flota</h4>${row('Planetas',mp.length)}${row('Naves',`${sh.length} de ${cap} libres`,sh.length>cap?'bad':'')}<h5>Composición</h5>${Object.entries(by).map(([t,n])=>row(T[t].n,'×'+n)).join('')||'<p class="ttn">Sin naves.</p>'}<p class="ttn">Capacidad naval = 4 + 1 por planeta. Las naves por encima pagan un 3 % de su precio por turno; las estaciones pagan siempre.</p>`}
  if(k==='coh'){const n=(f.doc||[]).length;return `<h4>Cohesión</h4>${row('Acumulada',fmt(f.coh||0))}${row('Por turno',(cohRate(0)>=0?'+':'')+cohRate(0).toFixed(1))}${n<12?row('Siguiente rasgo',fmt(docCost(n))):''}${row('Rasgos adoptados',n+'/12')}<p class="ttn">Se gasta en Doctrinas y Edictos. Clic para abrir.</p>`}
  if(k==='score'){const r=ranking(),i=r.findIndex(x=>x.o===0),m=score(0);
   return `<h4>Puntuación · puesto ${i+1}.º de ${r.length}</h4>${[['Planetas',m.pl],['Población',m.pop],['Ciencia',m.sci],['Flota',m.fl],['Economía',m.eco],['Reliquias',m.rel],['Megaproyectos',m.meg],['Amenazas',m.thr],['Socios',m.soc],['Vasallos',m.vas||0],['Objetivos',m.mis]].map(([a,b])=>row(a,fmt(b))).join('')}<div class="ttr tot"><span>Total</span><b>${fmt(m.tot)}</b></div>${G.opt.vic.score?`<p class="ttn">Turno ${G.turn} de ${G.opt.limit}.</p>`:''}`}
  return ''}
 function hide(){TT.hidden=true;cur=null}
 function place(el){const r=el.getBoundingClientRect(),w=TT.offsetWidth,h=TT.offsetHeight,vw=innerWidth,vh=innerHeight;
  let x=Math.min(vw-w-8,Math.max(8,r.left)),y=r.bottom+6;if(y+h>vh-8||(el.closest('#lens')&&!mobile()))y=Math.max(8,r.top-h-6);TT.style.left=x+'px';TT.style.top=y+'px'}
 document.addEventListener('pointerover',e=>{if(!G||e.pointerType!=='mouse')return;const el=e.target.closest&&e.target.closest('[data-tt],[title],[data-title]');
  if(!el||el===cur||el.closest('#tt'))return;if(!el)return hide();
  let html='';if(el.dataset.tt)html=ttTop(el.dataset.tt);else{if(el.hasAttribute('title')){el.dataset.title=el.getAttribute('title');el.removeAttribute('title')}const t=el.dataset.title;if(t)html=`<p>${t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c])}</p>`}
  if(!html)return hide();cur=el;TT.innerHTML=html;TT.hidden=false;place(el)});
 document.addEventListener('pointerout',e=>{if(cur&&(!e.relatedTarget||!cur.contains(e.relatedTarget)))hide()});
 document.addEventListener('pointerdown',hide);
 document.addEventListener('keydown',hide);
 new MutationObserver(()=>{if(cur&&!document.body.contains(cur))hide()}).observe(document.body,{childList:true,subtree:true});
}
